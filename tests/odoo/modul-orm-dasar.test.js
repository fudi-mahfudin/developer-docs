// Run from repo root: node --test
// Track Odoo, modul ORM dasar (0009–0012): cakupan topik per lesson, sitasi, Lab (baca), dan snapshot
// odoo/lab/m03-orm-dasar/ (sinar_service dengan model sinar.service.request + relasi ke res.partner, product.product,
// dan teknisi res.users). Odoo tidak dijalankan: model lab dibaca dengan ast Python (tanpa import odoo) dan dicocokkan
// dengan spec dan lesson. Aturan umum diuji track.test.js; pemeriksaan bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");
const { od, moduleTests } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "ORM dasar";
const GLOSSARY_SECTION = "## ORM dasar";
const PREFIX = "orm-";
const LESSONS = {
  "0009": { file: "0009-model-dan-field-dasar.html", topics: ["orm-model-atribut", "orm-field-dasar"] },
  "0010": { file: "0010-relasi-dan-ondelete.html", topics: ["orm-relasi", "orm-ondelete"] },
  "0011": { file: "0011-recordset-dan-crud.html", topics: ["orm-crud-env", "orm-recordset-ops"] },
  "0012": { file: "0012-domain-dan-read-group.html", topics: ["orm-domain", "orm-count-read-group"] },
};
// 0009 datang dari Review 1 (0008); 0013 (modul Logic ORM) belum ada, jadi 0012 memakai slot disabled.
const PREV_FILE = "0008-review-python.html";
const NEXT_FILE = null;
const KEYWORDS = {
  "0009": ["models.Model", "_name", "_description", "_order", "_rec_name", "_table", "fields.Char", "fields.Text",
    "fields.Selection", "fields.Date", "fields.Boolean", "fields.Float", "fields.Integer", "required", "string",
    "create_date", "display_name", "from . import models", "-u sinar_service", "have no access rules"],
  "0010": ["fields.Many2one", "fields.One2many", "fields.Many2many", "res.partner", "product.product", "res.users",
    "ondelete", "'restrict'", "'cascade'", "'set null'", "inverse_name", "sinar_service_request_sinar_service_tag_rel",
    "Command.link", "Command.set", "_id", "_ids"],
  "0011": ["self.env", "env.user", "env.ref", "create(", "search(", "browse(", "write(", "unlink(", "mapped(",
    "filtered(", "sorted(", "ensure_one", "Expected singleton", "exists()", "env.cr.commit()", "recordset"],
  "0012": ["Domain(", "Domain.AND", "Domain.OR", "ilike", "partner_id.city", "'any'", "search_count(", "_read_group(",
    "__count", "read_group", "formatted_read_group", "from odoo.fields import Domain", "list(domain)"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const LAB = path.join(ROOT, "odoo", "lab");
const SNAP = path.join(LAB, "m03-orm-dasar");
const ADDON = path.join(SNAP, "sinar_service");
const hasPython = !spawnSync("python3", ["--version"]).error;

// Baca setiap kelas model di models/*.py dengan ast (tanpa menjalankan kode): atribut _xxx berupa literal, dan
// setiap field `nama = fields.Tipe(arg, ..., kw=literal)` → { type, args, kwargs }. Argumen non-literal dilewati.
const PARSE = `
import ast, json, sys, pathlib
out = {}
for f in sorted(pathlib.Path(sys.argv[1]).glob("*.py")):
    for node in ast.parse(f.read_text()).body:
        if not isinstance(node, ast.ClassDef):
            continue
        attrs, flds = {}, {}
        for st in node.body:
            if not (isinstance(st, ast.Assign) and len(st.targets) == 1 and isinstance(st.targets[0], ast.Name)):
                continue
            name, v = st.targets[0].id, st.value
            if name.startswith("_"):
                try: attrs[name] = ast.literal_eval(v)
                except ValueError: pass
            elif isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "fields":
                lit = lambda x: ast.literal_eval(x) if not isinstance(x, ast.Lambda) else "<lambda>"
                flds[name] = {"type": v.func.attr, "args": [lit(a) for a in v.args],
                              "kwargs": {k.arg: lit(k.value) for k in v.keywords}}
        attrs["fields"] = flds
        attrs["file"] = f.name
        out[attrs.get("_name", node.name)] = attrs
print(json.dumps(out))
`;
const models = () => {
  const r = spawnSync("python3", ["-I", "-c", PARSE, path.join(ADDON, "models")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
};
const comodel = f => f.kwargs.comodel_name || f.args[0];

// Spec, struktur lab: setiap snapshot berisi semua addon pada akhir modul, salinan snapshot sebelumnya + perubahan.
test("m03-orm-dasar snapshot holds sinar_service with manifest, init importing models, and a models package", () => {
  assert.deepEqual(fs.readdirSync(SNAP).filter(f => !f.startsWith(".")), ["sinar_service"], "m03-orm-dasar berisi satu addon");
  assert.match(fs.readFileSync(path.join(ADDON, "__init__.py"), "utf8"), /^from \. import models$/m);
  const init = fs.readFileSync(path.join(ADDON, "models", "__init__.py"), "utf8");
  const files = fs.readdirSync(path.join(ADDON, "models")).filter(f => f.endsWith(".py") && f !== "__init__.py");
  assert.ok(files.length >= 2, "models/ butuh file model");
  files.forEach(f => assert.match(init, new RegExp(`^from \\. import ${f.slice(0, -3)}$`, "m"), `models/__init__.py belum mengimpor ${f}`));
});

test("m03 manifest depends on product (for product.product), keeps a 19.0 version, and still loads no data files",
  { skip: !hasPython && "python3 tidak ada" }, () => {
    const code = "import ast, json, sys; print(json.dumps(ast.literal_eval(open(sys.argv[1]).read())))";
    const r = spawnSync("python3", ["-I", "-c", code, path.join(ADDON, "__manifest__.py")], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    const m = JSON.parse(r.stdout);
    assert.deepEqual(m.depends, ["base", "product"]);
    assert.match(m.version, /^19\.0\.\d+\.\d+\.\d+$/);
    assert.equal(m.license, "LGPL-3");
    // View (modul 5) dan security (modul 6) belum ada; lab modul ini dibaca lewat odoo shell.
    assert.deepEqual(m.data, []);
  });

test("sinar.service.request: model attributes and basic fields from lesson 0009",
  { skip: !hasPython && "python3 tidak ada" }, () => {
    const req = models()["sinar.service.request"];
    assert.ok(req, "model sinar.service.request belum ada");
    assert.equal(typeof req._description, "string");
    assert.equal(req._rec_name, "subject");
    assert.equal(req._order, "priority desc, id desc");
    const f = req.fields;
    assert.equal(f.subject.type, "Char");
    assert.equal(f.subject.kwargs.required, true);
    assert.equal(f.description.type, "Text");
    assert.equal(f.serial_number.type, "Char");
    assert.equal(f.date_request.type, "Date");
    assert.equal(f.under_warranty.type, "Boolean");
    assert.equal(f.cost.type, "Float");
    assert.equal(f.state.type, "Selection");
    assert.deepEqual(f.state.args[0].map(([v]) => v), ["draft", "progress", "done", "cancel"]);
    assert.equal(f.state.kwargs.default, "draft");
    assert.equal(f.priority.type, "Selection");
  });

// Spec tiket 04: relasi ke res.partner, product.product, dan teknisi (res.users); lesson 0010: One2many + Many2many.
test("sinar.service.request relations: partner, product, technician, lines (One2many) and tags (Many2many)",
  { skip: !hasPython && "python3 tidak ada" }, () => {
    const all = models();
    const f = all["sinar.service.request"].fields;
    assert.equal(f.partner_id.type, "Many2one");
    assert.equal(comodel(f.partner_id), "res.partner");
    assert.equal(f.partner_id.kwargs.required, true);
    assert.equal(f.partner_id.kwargs.ondelete, "restrict");
    assert.equal(f.product_id.type, "Many2one");
    assert.equal(comodel(f.product_id), "product.product");
    assert.equal(f.product_id.kwargs.ondelete, "restrict");
    assert.equal(f.user_id.type, "Many2one");
    assert.equal(comodel(f.user_id), "res.users");
    assert.equal(f.user_id.kwargs.ondelete, undefined, "teknisi: biarkan default (set null untuk field opsional)");
    assert.equal(f.line_ids.type, "One2many");
    const lineModel = comodel(f.line_ids);
    const inverse = f.line_ids.kwargs.inverse_name || f.line_ids.args[1];
    const back = all[lineModel] && all[lineModel].fields[inverse];
    assert.ok(back, `${lineModel}.${inverse} (inverse One2many) belum ada`);
    assert.equal(back.type, "Many2one");
    assert.equal(comodel(back), "sinar.service.request");
    assert.equal(back.kwargs.ondelete, "cascade");
    assert.equal(back.kwargs.required, true);
    assert.equal(comodel(all[lineModel].fields.product_id), "product.product");
    assert.equal(f.tag_ids.type, "Many2many");
    assert.equal(comodel(f.tag_ids), "sinar.service.tag");
    assert.ok(all["sinar.service.tag"], "model sinar.service.tag belum ada");
  });

// Daftar ekspor odoo/fields/__init__.py 19.0 (disalin dari source): setiap field lab memakai tipe yang memang ada,
// dan setiap Many2one yang required tidak memakai ondelete='set null' (ValueError di fields_relational.py).
const FIELD_TYPES_19 = ["Id", "Json", "Boolean", "Integer", "Float", "Monetary", "Char", "Text", "Html", "Selection",
  "Date", "Datetime", "Many2one", "Many2many", "One2many", "Many2oneReference", "Reference", "Properties",
  "PropertiesDefinition", "Binary", "Image"];
test("every lab field uses a field class exported by odoo.fields 19.0, and no required Many2one is set null",
  { skip: !hasPython && "python3 tidak ada" }, () => {
    Object.entries(models()).forEach(([model, m]) => Object.entries(m.fields).forEach(([name, f]) => {
      assert.ok(FIELD_TYPES_19.includes(f.type), `${model}.${name}: fields.${f.type} tidak ada di 19.0`);
      if (f.type === "Many2one" && f.kwargs.required) assert.notEqual(f.kwargs.ondelete, "set null", `${model}.${name}`);
    }));
  });

test("every model in the snapshot has a dotted _name and a _description, and lessons link its file",
  { skip: !hasPython && "python3 tidak ada" }, () => {
    const all = models();
    const html = Object.keys(LESSONS).map(n => od.readLesson(n)).join("\n");
    Object.entries(all).forEach(([name, m]) => {
      assert.match(name, /^sinar\.service(\.[a-z_]+)+$/, `${name}: _name`);
      assert.equal(typeof m._description, "string", `${name}: _description`);
      assert.ok(html.includes(`href="../lab/m03-orm-dasar/sinar_service/models/${m.file}"`), `lesson belum menautkan ${m.file}`);
    });
  });

// Tiket 03 meninggalkan slot disabled di 0008; sekarang 0009 ada.
test("Review 1 (0008) now links forward to 0009", () => {
  const nav = (od.readLesson("0008").match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, new RegExp(`<a href="${LESSONS["0009"].file}" rel="next">`));
});

// Spec, bagian Verifikasi: pesan log hanya ditulis persis dengan sitasi ke source 19.0.
test("0009 quotes the missing access rules warning with a cite to odoo/modules/loading.py", () => {
  const html = od.readLesson("0009");
  assert.match(html, /have no access rules[\s\S]{0,600}<sup class="cite"><a href="https:\/\/github\.com\/odoo\/odoo\/blob\/19\.0\/odoo\/modules\/loading\.py#L\d+/);
});

// Kotak versi lama (NOTES): read_group → _read_group/formatted_read_group sejak 18.2.
test("0012 has a Di versi ≤ 17 box about read_group", () => {
  const html = od.readLesson("0012");
  assert.match(html, /<strong>Di versi ≤ 17[^<]*<\/strong>[\s\S]{0,800}read_group/);
});
