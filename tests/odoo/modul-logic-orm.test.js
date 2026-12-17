// Run from repo root: node --test
// Track Odoo, modul Logic ORM (0013–0016): cakupan topik per lesson, sitasi, Lab (baca), dan snapshot
// odoo/lab/m04-logic-orm/ (sinar_service dengan compute biaya, status garansi, constraint nomor seri, dan override
// create untuk nomor urut sementara). Odoo tidak dijalankan: kode lab dibaca dengan ast Python (tanpa import odoo)
// dan dicocokkan dengan spec dan lesson. Aturan umum diuji track.test.js; pemeriksaan bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT, assertCitesNumbered } = require("../helpers.js");
const { od, moduleTests, labLinks } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Logic ORM";
const GLOSSARY_SECTION = "## Logic ORM";
const PREFIX = "logic-";
const LESSONS = {
  "0013": { file: "0013-compute-field.html", topics: ["logic-compute-depends", "logic-store-inverse-search"] },
  "0014": { file: "0014-default-dan-onchange.html", topics: ["logic-default", "logic-onchange-vs-compute"] },
  "0015": { file: "0015-constraint-dan-error.html", topics: ["logic-constraint-sql", "logic-constrains-errors"] },
  "0016": { file: "0016-override-crud-dan-context.html", topics: ["logic-override-crud", "logic-context-env"] },
};
// 0013 datang dari 0012 (modul ORM dasar); 0016 lanjut ke Review 2 (0017).
const PREV_FILE = "0012-domain-dan-read-group.html";
const NEXT_FILE = "0017-review-setup-orm.html";
const KEYWORDS = {
  "0013": ["compute=", "@api.depends", "store=True", "inverse=", "search=", "line_ids.price_subtotal",
    "readonly", "compute_sudo", "NotImplemented", "Compute method failed to assign", "for rec in self", "-u sinar_service"],
  "0014": ["default=", "fields.Date.context_today", "lambda self", "default_get", "default_", "ir.default",
    "@api.onchange", "'warning'", "readonly=False", "precompute", "Never ever use an onchange", "Form"],
  "0015": ["models.Constraint", "models.UniqueIndex", "CHECK", "WHERE", "_sql_constraints", "@api.constrains",
    "ValidationError", "UserError", "The operation cannot be completed", "IntegrityError", "env.cr.rollback()",
    "sinar_service_request_serial_open_uniq", "-u sinar_service"],
  "0016": ["@api.model_create_multi", "vals_list", "super().create(vals_list)", "super().write(vals)", "@api.ondelete",
    "at_uninstall=False", "self.env.context", "frozendict", "with_context(", "sudo()", "env.su", "with_user(",
    "with_company(", "allowed_company_ids", "force_company", "_context", "SRV/"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const LAB = path.join(ROOT, "odoo", "lab");
const SNAP = path.join(LAB, "m04-logic-orm");
const ADDON = path.join(SNAP, "sinar_service");
const hasPython = !spawnSync("python3", ["--version"]).error;
const skip = !hasPython && "python3 tidak ada";

// Baca setiap kelas model di models/*.py dengan ast (tanpa menjalankan kode):
// - atribut _xxx: literal, atau panggilan models.Constraint/Index/UniqueIndex → { call, args };
// - field `nama = fields.Tipe(...)` → { type, args, kwargs } (lambda/nama non-literal → "<expr>");
// - method → { decorators: ["api.depends('a', 'b')", ...], calls_super, raises: [nama exception], src }.
const PARSE = `
import ast, json, sys, pathlib
def lit(x):
    try: return ast.literal_eval(x)
    except Exception: return "<expr>"
out = {}
for f in sorted(pathlib.Path(sys.argv[1]).glob("*.py")):
    src = f.read_text()
    for node in ast.parse(src).body:
        if not isinstance(node, ast.ClassDef):
            continue
        attrs, flds, methods = {}, {}, {}
        for st in node.body:
            if isinstance(st, ast.FunctionDef):
                methods[st.name] = {
                    "decorators": [ast.unparse(d) for d in st.decorator_list],
                    "calls_super": any(isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)
                                       and isinstance(n.func.value, ast.Call) and getattr(n.func.value.func, "id", "") == "super"
                                       for n in ast.walk(st)),
                    "raises": sorted({ast.unparse(n.exc.func) for n in ast.walk(st)
                                      if isinstance(n, ast.Raise) and isinstance(n.exc, ast.Call)}),
                    "src": ast.get_source_segment(src, st),
                }
                continue
            if not (isinstance(st, ast.Assign) and len(st.targets) == 1 and isinstance(st.targets[0], ast.Name)):
                continue
            name, v = st.targets[0].id, st.value
            if isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "models":
                attrs[name] = {"call": v.func.attr, "args": [lit(a) for a in v.args]}
            elif name.startswith("_"):
                val = lit(v)
                if val != "<expr>": attrs[name] = val
            elif isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "fields":
                flds[name] = {"type": v.func.attr, "args": [lit(a) for a in v.args],
                              "kwargs": {k.arg: lit(k.value) for k in v.keywords}}
        attrs["fields"], attrs["methods"], attrs["file"] = flds, methods, f.name
        out[attrs.get("_name", node.name)] = attrs
print(json.dumps(out))
`;
const models = () => {
  const r = spawnSync("python3", ["-I", "-c", PARSE, path.join(ADDON, "models")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
};
const req = () => models()["sinar.service.request"];
// Nama field di @api.depends/@api.constrains/@api.onchange('a', 'b.c') → ["a", "b.c"].
const decoArgs = (m, deco) => {
  const d = m.decorators.find(x => x.startsWith(`api.${deco}(`));
  return d ? [...d.matchAll(/'([^']+)'/g)].map(x => x[1]) : null;
};

// Spec, struktur lab: snapshot = salinan snapshot sebelumnya + perubahan modul ini, berisi semua addon.
test("m04-logic-orm snapshot holds sinar_service with every model file imported", () => {
  assert.deepEqual(fs.readdirSync(SNAP).filter(f => !f.startsWith(".")), ["sinar_service"], "m04-logic-orm berisi satu addon");
  assert.match(fs.readFileSync(path.join(ADDON, "__init__.py"), "utf8"), /^from \. import models$/m);
  const init = fs.readFileSync(path.join(ADDON, "models", "__init__.py"), "utf8");
  fs.readdirSync(path.join(ADDON, "models")).filter(f => f.endsWith(".py") && f !== "__init__.py")
    .forEach(f => assert.match(init, new RegExp(`^from \\. import ${f.slice(0, -3)}$`, "m"), `models/__init__.py belum mengimpor ${f}`));
});

test("m04 manifest bumps the version above m03 and still loads no data files", { skip }, () => {
  const code = "import ast, json, sys; print(json.dumps([ast.literal_eval(open(p).read()) for p in sys.argv[1:]]))";
  const r = spawnSync("python3", ["-I", "-c", code, path.join(LAB, "m03-orm-dasar", "sinar_service", "__manifest__.py"),
    path.join(ADDON, "__manifest__.py")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const [m03, m04] = JSON.parse(r.stdout);
  const v = s => s.split(".").map(Number);
  const cmp = (a, b) => a.reduce((acc, x, i) => acc || x - b[i], 0);
  assert.ok(cmp(v(m04.version), v(m03.version)) > 0, `versi m04 ${m04.version} harus > ${m03.version}`);
  assert.deepEqual(m04.depends, ["base", "product"]);
  assert.deepEqual(m04.data, [], "view (modul 5) dan security (modul 6) belum ada");
});

// Lesson 0013: biaya dihitung dari baris suku cadang + jasa, nol kalau bergaransi (compute tersimpan).
test("0013 lab: line subtotal and request cost are stored computes with the right dependencies", { skip }, () => {
  const all = models();
  const line = all["sinar.service.line"];
  const sub = line.fields.price_subtotal;
  assert.equal(sub.kwargs.store, true);
  const lineCompute = line.methods[sub.kwargs.compute];
  assert.ok(lineCompute, `method ${sub.kwargs.compute} belum ada`);
  assert.deepEqual(decoArgs(lineCompute, "depends").sort(), ["price_unit", "quantity"]);
  const r = all["sinar.service.request"];
  const parts = r.fields.parts_cost;
  assert.equal(parts.kwargs.store, true);
  assert.deepEqual(decoArgs(r.methods[parts.kwargs.compute], "depends"), ["line_ids.price_subtotal"]);
  const cost = r.fields.cost;
  assert.equal(cost.kwargs.store, true);
  assert.deepEqual(decoArgs(r.methods[cost.kwargs.compute], "depends").sort(), ["labor_cost", "parts_cost", "under_warranty"]);
  assert.equal(r.fields.labor_cost.type, "Float");
  // Setiap compute menulis nilai untuk setiap record (docs: "It must assign the computed value to the field").
  [lineCompute, r.methods[parts.kwargs.compute], r.methods[cost.kwargs.compute]]
    .forEach(m => assert.match(m.src, /for \w+ in self:/, "compute harus loop atas self"));
});

test("0013 lab: deadline is a stored compute with an inverse, and is_overdue is searchable via a search method", { skip }, () => {
  const r = req();
  const dl = r.fields.date_deadline;
  assert.equal(dl.type, "Date");
  assert.equal(dl.kwargs.store, true);
  assert.ok(r.methods[dl.kwargs.compute] && r.methods[dl.kwargs.inverse], "date_deadline butuh compute dan inverse");
  assert.deepEqual(decoArgs(r.methods[dl.kwargs.compute], "depends").sort(), ["date_request", "sla_days"]);
  assert.match(r.methods[dl.kwargs.inverse].src, /sla_days\s*=/, "inverse menulis balik ke sla_days");
  const od_ = r.fields.is_overdue;
  assert.equal(od_.type, "Boolean");
  assert.notEqual(od_.kwargs.store, true, "is_overdue sengaja tidak disimpan (bergantung pada hari ini)");
  const search = r.methods[od_.kwargs.search];
  assert.ok(search, "is_overdue butuh method search");
  // fields.py 19.0: Boolean dioptimasi menjadi operator 'in'/'not in' dengan value [True]; operator lain → NotImplemented.
  assert.match(search.src, /'in'/);
  assert.match(search.src, /return NotImplemented/);
  assert.match(search.src, /Domain\(/);
});

// Lesson 0014: default fungsi untuk tanggal masuk; status garansi = compute tersimpan yang bisa diubah user;
// onchange hanya untuk peringatan UI (aturan kerasnya constraint 0015).
test("0014 lab: date_request defaults to Date.context_today, warranty is an editable stored compute", { skip }, () => {
  const r = req();
  assert.equal(r.fields.date_request.kwargs.default, "<expr>");
  assert.match(fs.readFileSync(path.join(ADDON, "models", "service_request.py"), "utf8"),
    /date_request = fields\.Date\([^)]*default=fields\.Date\.context_today\)/, "default=fields.Date.context_today (tanpa tanda kurung)");
  assert.equal(r.fields.warranty_months.kwargs.default, 12);
  const end = r.fields.warranty_end;
  assert.equal(end.kwargs.store, true);
  assert.deepEqual(decoArgs(r.methods[end.kwargs.compute], "depends").sort(), ["purchase_date", "warranty_months"]);
  const uw = r.fields.under_warranty;
  assert.equal(uw.type, "Boolean");
  assert.equal(uw.kwargs.store, true);
  assert.equal(uw.kwargs.readonly, false, "under_warranty: compute yang boleh diubah user (readonly=False)");
  assert.deepEqual(decoArgs(r.methods[uw.kwargs.compute], "depends").sort(), ["date_request", "warranty_end"]);
});

test("0014 lab: the onchange only returns a warning and never calls CRUD on the pseudo-record", { skip }, () => {
  const ons = Object.values(req().methods).filter(m => decoArgs(m, "onchange"));
  assert.equal(ons.length, 1, "tepat satu @api.onchange di lab");
  assert.deepEqual(decoArgs(ons[0], "onchange"), ["purchase_date"]);
  assert.match(ons[0].src, /'warning':/);
  // decorators.py 19.0: memanggil create/read/write/unlink pada pseudo-record onchange = undefined behaviour.
  assert.doesNotMatch(ons[0].src, /\.(create|write|unlink|search)\(/);
});

// Lesson 0015: constraint SQL sebagai atribut model (18.1+), constraint Python, dan dua jenis error.
test("0015 lab: SQL objects are models.Constraint / models.UniqueIndex attributes, not _sql_constraints", { skip }, () => {
  const r = req();
  assert.equal(r._sql_constraints, undefined, "_sql_constraints diabaikan di 19.0 (hanya warning)");
  const check = r._labor_cost_positive;
  assert.equal(check.call, "Constraint");
  assert.match(check.args[0], /^CHECK\s*\(labor_cost >= 0\)$/);
  assert.equal(typeof check.args[1], "string");
  // Nomor seri unik: satu permintaan terbuka per unit (produk + nomor seri), lewat unique index parsial.
  const uniq = r._serial_open_uniq;
  assert.equal(uniq.call, "UniqueIndex");
  assert.match(uniq.args[0], /^\(product_id, serial_number\) WHERE state IN \('draft', 'progress'\)$/);
  assert.equal(typeof uniq.args[1], "string");
  // table_objects.py: nama atribut SQL object wajib diawali "_".
  Object.entries(r).filter(([, v]) => v && v.call).forEach(([k]) => assert.match(k, /^_/));
});

test("0015 lab: python constraint raises ValidationError, the process rule raises UserError", { skip }, () => {
  const r = req();
  const checks = Object.values(r.methods).filter(m => decoArgs(m, "constrains"));
  assert.equal(checks.length, 1);
  assert.deepEqual(decoArgs(checks[0], "constrains").sort(), ["date_request", "purchase_date"]);
  assert.deepEqual(checks[0].raises, ["ValidationError"]);
  assert.match(checks[0].src, /for \w+ in self:/);
  assert.deepEqual(r.methods.action_done.raises, ["UserError"]);
  const src = fs.readFileSync(path.join(ADDON, "models", "service_request.py"), "utf8");
  assert.match(src, /^from odoo\.exceptions import UserError, ValidationError$/m);
});

test("0015 quotes the 19.0 RPC wrapper message with a cite to odoo/service/model.py", () => {
  assert.match(od.readLesson("0015"),
    /The operation cannot be completed: %s[\s\S]{0,400}<sup class="cite"><a href="https:\/\/github\.com\/odoo\/odoo\/blob\/19\.0\/odoo\/service\/model\.py#L\d+/);
});

test("0015 has a Di versi ≤ 17 box about _sql_constraints", () => {
  assert.match(od.readLesson("0015"), /<strong>Di versi ≤ 17[^<]*<\/strong>[\s\S]{0,800}_sql_constraints/);
});

// Lesson 0016: override CRUD memanggil super(); unlink dijaga lewat @api.ondelete; nomor urut sementara dari create.
test("0016 lab: create is model_create_multi, edits vals before super() and numbers records after it", { skip }, () => {
  const c = req().methods.create;
  assert.ok(c, "override create belum ada");
  assert.deepEqual(c.decorators, ["api.model_create_multi"]);
  assert.match(c.src, /def create\(self, vals_list\):/);
  assert.ok(c.calls_super);
  const sup = c.src.indexOf("super().create(vals_list)");
  assert.ok(sup > 0 && c.src.indexOf("for vals in vals_list") < sup, "ubah vals sebelum super()");
  assert.ok(c.src.indexOf("rec.name =") > sup, "nomor diisi sesudah super() (record sudah punya id)");
  assert.match(c.src, /return records/);
  assert.equal(req().fields.name.kwargs.copy, false, "nomor tidak ikut disalin copy()");
});

test("0016 lab: write calls super() and blocks a process rule with UserError; deletion uses @api.ondelete", { skip }, () => {
  const r = req();
  assert.ok(r.methods.write.calls_super);
  assert.match(r.methods.write.src, /return super\(\)\.write\(vals\)/);
  assert.deepEqual(r.methods.write.raises, ["UserError"]);
  assert.equal(r.methods.unlink, undefined, "pakai @api.ondelete, bukan override unlink()");
  const guards = Object.entries(r.methods).filter(([, m]) => m.decorators.includes("api.ondelete(at_uninstall=False)"));
  assert.equal(guards.length, 1);
  assert.match(guards[0][0], /^_unlink_(if|except)_/, "konvensi nama decorators.py: _unlink_if_* / _unlink_except_*");
  assert.deepEqual(guards[0][1].raises, ["UserError"]);
});

test("0016 has a Di versi ≤ 17 box about record._context and force_company", () => {
  assert.match(od.readLesson("0016"), /<strong>Di versi ≤ 17[^<]*<\/strong>[\s\S]{0,900}_context[\s\S]{0,900}force_company/);
});

test("0013 links the m04 model files it discusses", () => {
  ["service_request.py", "service_line.py"].forEach(f =>
    assert.ok(od.readLesson("0013").includes(`href="../lab/m04-logic-orm/sinar_service/models/${f}"`), `0013 belum menautkan ${f}`));
});

// Tiket 04 meninggalkan slot disabled di 0012; sekarang 0013 ada.
test("0012 now links forward to 0013", () => {
  const nav = (od.readLesson("0012").match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, new RegExp(`<a href="${LESSONS["0013"].file}" rel="next">`));
  assert.doesNotMatch(od.readLesson("0012"), /lesson 0013 \(modul Logic ORM, segera\)/);
});

// --- Reference orm-cheatsheet.html (spec, bagian Reference; versi awal, dilengkapi modul berikutnya) ---------------
const REF = "reference/orm-cheatsheet.html";

test("reference orm-cheatsheet: page shape, kicker, sources, links back to the ORM lessons and lab files", () => {
  const html = od.read(REF);
  assert.match(html, /href="\.\.\/\.\.\/assets\/style\.css"/);
  assert.match(html, /<body class="reference">/);
  assert.ok(html.includes('<main>\n<nav class="crumb"><a href="../index.html">← Indeks</a></nav>\n'), "crumb");
  assert.match(html, /<div class="kicker">Reference · Odoo · /);
  assert.doesNotMatch(html, /lesson-nav/);
  assert.ok(html.trimEnd().endsWith('<script src="../../assets/reader.js"></script>\n</body>\n</html>'), "reader.js sebelum </body>");
  assertCitesNumbered(html, REF);
  ["0011-recordset-dan-crud.html", "0012-domain-dan-read-group.html", ...Object.values(LESSONS).map(l => l.file)]
    .forEach(f => assert.ok(html.includes(`href="../lessons/${f}"`), `${REF}: belum menautkan ${f}`));
  const links = labLinks(html);
  assert.ok(links.includes("../lab/m04-logic-orm/sinar_service/models/service_request.py"), `${REF}: belum menautkan model m04`);
  links.forEach(l => assert.ok(fs.existsSync(path.join(ROOT, "odoo", "reference", l)), `${REF}: ${l} tidak ada`));
});

// Spec: "recordset, domain, decorator api, context".
test("reference orm-cheatsheet covers recordset, domain, api decorators, and context", () => {
  const html = od.read(REF);
  ["<h2>1. Recordset", "<h2>2. Domain", "<h2>3. Decorator <code>api</code>", "<h2>4. Context dan environment"]
    .forEach(h => assert.ok(html.includes(h), `${REF}: belum ada bagian ${h}`));
  ["browse(", "search(", "mapped(", "filtered(", "sorted(", "ensure_one", "Command.", "Domain(", "_read_group(",
    "@api.depends", "@api.onchange", "@api.constrains", "@api.model_create_multi", "@api.ondelete", "@api.model",
    "models.Constraint", "with_context(", "sudo()", "with_user(", "with_company(", "env.context"]
    .forEach(k => assert.ok(html.includes(k), `${REF}: belum memuat ${k}`));
});

test("reference orm-cheatsheet is linked from the index, ROADMAP and every Logic ORM lesson", () => {
  assert.ok(od.read("index.html").includes('href="reference/orm-cheatsheet.html"'), "index belum menautkan orm-cheatsheet");
  assert.ok(od.read("ROADMAP.md").includes("(reference/orm-cheatsheet.html)"), "ROADMAP belum menautkan orm-cheatsheet");
  Object.keys(LESSONS).forEach(n => assert.ok(od.readLesson(n).includes('href="../reference/orm-cheatsheet.html"'), `${n}: belum menautkan cheatsheet`));
});
