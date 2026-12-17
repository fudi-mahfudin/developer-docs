// Run from repo root: node --test
// Track Odoo, modul Kustomisasi app standar (0030–0033): _inherit/_inherits, override method bisnis Sales dengan
// super(), extend view standar dengan XPath, dan hook Inventory. Snapshot odoo/lab/m08-kustomisasi/ = sinar_service
// dari m06-security (tidak berubah; modul 7 tidak punya snapshot) + dua addon baru:
//   sinar_sale  : field di sale.order/account.move/product.template/sinar.service.request, override action_confirm,
//                 _action_confirm, _prepare_invoice, _get_invoice_grouping_keys, XPath ke form sale/invoice/produk.
//   sinar_stock : link module sale_stock + sinar_sale; _get_new_picking_values (stock.move) dan _action_done
//                 (stock.picking), XPath ke form picking.
// Odoo tidak dijalankan: model dibaca dengan ast Python dan XML dengan ElementTree (tanpa import odoo), lalu
// dicocokkan dengan nama method, signature, dan anchor view 19.0 yang dicek ke source saat menulis (tiket 09) dan
// disitasi di lesson. Aturan umum diuji track.test.js; pemeriksaan bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");
const { od, moduleTests } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Kustomisasi app standar";
const GLOSSARY_SECTION = "## Kustomisasi app standar";
const PREFIX = "cust-";
const LESSONS = {
  "0030": { file: "0030-inherit-dan-inherits.html", topics: ["cust-inherit-extend", "cust-inherits-delegation"] },
  "0031": { file: "0031-override-method-sales.html", topics: ["cust-override-super", "cust-sale-hooks"] },
  "0032": { file: "0032-extend-view-standar.html", topics: ["cust-view-xpath", "cust-view-robust"] },
  "0033": { file: "0033-hook-inventory.html", topics: ["cust-stock-prepare", "cust-stock-done"] },
};
// 0030 datang dari 0029 (akhir modul Alur bisnis); 0033 lanjut ke Review 4 (0034).
const PREV_FILE = "0029-accounting-sisi-developer.html";
const NEXT_FILE = "0034-review-security-alur.html";
// Kata kunci dicari di HTML mentah, jadi tag XML ditulis ter-escape (&lt;xpath).
const KEYWORDS = {
  "0030": ["_inherit", "_name", "_inherits", "delegate", "product.template", "product.product", "product_tmpl_id",
    "res.users", "res.partner", "sale.order", "depends", "add_to_registry", "Classical", "Extension", "Delegation",
    "has one", "related", "ondelete", "link module", "-u", "sinar_sale"],
  "0031": ["super()", "action_confirm", "_action_confirm", "_confirmation_error_message", "_prepare_confirmation_values",
    "_prepare_invoice", "_get_invoice_grouping_keys", "_create_invoices", "_create_account_invoices", "default_user_id",
    "with_context", "sudo()", "UserError", "MRO", "return", "should be extended", "may be overridden"],
  "0032": ["inherit_id", "sale.view_order_form", "&lt;xpath", "expr=", "position=", "button_box", "order_details",
    "position=\"attributes\"", "position=\"after\"", "position=\"inside\"", "stock.view_picking_form",
    "account.view_move_form", "sale_info_group", "date_order", "@name", "hasclass", "--dev", "cannot be located",
    "priority"],
  "0033": ["stock.picking", "stock.move", "_action_done", "_get_new_picking_values", "_assign_picking",
    "button_validate", "picking_type_code", "'outgoing'", "date_done", "sale_id", "sale_line_id", "backorder",
    "_create_backorder_picking", "copy", "context_today", "sudo()", "_prepare_procurement_values",
    "_prepare_move_line_vals", "link module", "sale_stock"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const LAB = path.join(ROOT, "odoo", "lab");
const SNAP = path.join(LAB, "m08-kustomisasi");
const hasPython = !spawnSync("python3", ["--version"]).error;
const skip = !hasPython && "python3 tidak ada";

// Baca satu addon tanpa Odoo: manifest, kelas model (bisa beberapa kelas per _inherit), method, dan record XML.
const PARSE = `
import ast, json, sys, pathlib
import xml.etree.ElementTree as ET
addon = pathlib.Path(sys.argv[1])
def lit(x):
    try: return ast.literal_eval(x)
    except Exception: return "<expr>"
manifest = ast.literal_eval((addon / "__manifest__.py").read_text())
classes = []
for f in sorted((addon / "models").glob("*.py")):
    src = f.read_text()
    for node in ast.parse(src).body:
        if not isinstance(node, ast.ClassDef):
            continue
        attrs, flds, methods = {}, {}, {}
        for st in node.body:
            if isinstance(st, ast.FunctionDef):
                calls = [ast.unparse(n.func) for n in ast.walk(st) if isinstance(n, ast.Call)]
                rets = [n for n in ast.walk(st) if isinstance(n, ast.Return)]
                methods[st.name] = {
                    "args": [a.arg for a in st.args.args],
                    "decorators": [ast.unparse(d) for d in st.decorator_list],
                    "calls": calls,
                    "returns": [ast.unparse(r.value) if r.value is not None else None for r in rets],
                    "src": ast.get_source_segment(src, st),
                }
            elif isinstance(st, ast.Assign) and len(st.targets) == 1 and isinstance(st.targets[0], ast.Name):
                name, v = st.targets[0].id, st.value
                if isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "fields":
                    flds[name] = {"type": v.func.attr, "args": [lit(a) for a in v.args],
                                  "kwargs": {k.arg: lit(k.value) for k in v.keywords}}
                elif name.startswith("_"):
                    attrs[name] = lit(v)
        attrs.update(fields=flds, methods=methods, file=f.name, cls=node.name)
        classes.append(attrs)
views = []
for rel in manifest.get("data", []):
    p = addon / rel
    if not (p.exists() and rel.endswith(".xml")):
        views.append({"file": rel, "exists": p.exists()})
        continue
    root = ET.parse(p).getroot()
    for el in root.iter("record"):
        fields_ = {}
        for fld in el.findall("field"):
            if fld.get("type") == "xml":
                fields_[fld.get("name")] = "".join(ET.tostring(c, encoding="unicode") for c in fld)
            else:
                fields_[fld.get("name")] = fld.get("ref") or fld.get("eval") or (fld.text or "").strip()
        views.append({"file": rel, "exists": True, "id": el.get("id"), "model": el.get("model"), "fields": fields_})
print(json.dumps({"manifest": manifest, "classes": classes, "views": views}))
`;
const cache = {};
const addon = name => {
  if (!cache[name]) {
    const r = spawnSync("python3", ["-I", "-c", PARSE, path.join(SNAP, name)], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    cache[name] = JSON.parse(r.stdout);
  }
  return cache[name];
};
// Kelas yang meng-extend model standar: _inherit tanpa _name (docs ORM 19.0, "Extension").
const ext = (name, model) => {
  const found = addon(name).classes.filter(c => !c._name && (c._inherit === model || (Array.isArray(c._inherit) && c._inherit.length === 1 && c._inherit[0] === model)));
  assert.equal(found.length, 1, `${name}: butuh tepat satu kelas _inherit = '${model}' tanpa _name`);
  return found[0];
};
const view = (name, id) => {
  const v = addon(name).views.find(x => x.id === id);
  assert.ok(v, `${name}: view ${id} belum ada`);
  return v;
};
const files = dir => {
  const out = [];
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    if (e.name === "__pycache__" || e.name.startsWith(".")) return;
    const abs = path.join(d, e.name);
    e.isDirectory() ? walk(abs) : out.push(path.relative(dir, abs));
  });
  walk(dir);
  return out.sort();
};

// Spec, struktur lab: snapshot berisi semua addon pada akhir modul. Modul 7 tanpa snapshot, jadi m08 lanjut dari m06.
test("m08-kustomisasi holds sinar_service unchanged from m06 plus the new sinar_sale and sinar_stock addons", () => {
  assert.deepEqual(fs.readdirSync(SNAP).filter(f => !f.startsWith(".")).sort(), ["sinar_sale", "sinar_service", "sinar_stock"]);
  const m06 = path.join(LAB, "m06-security", "sinar_service");
  const m08 = path.join(SNAP, "sinar_service");
  assert.deepEqual(files(m08), files(m06), "sinar_service m08 = salinan m06");
  files(m06).forEach(f => assert.equal(fs.readFileSync(path.join(m08, f), "utf8"), fs.readFileSync(path.join(m06, f), "utf8"),
    `sinar_service/${f} berubah; kustomisasi app standar masuk addon terpisah`));
  ["sinar_sale", "sinar_stock"].forEach(a => {
    const init = fs.readFileSync(path.join(SNAP, a, "models", "__init__.py"), "utf8");
    fs.readdirSync(path.join(SNAP, a, "models")).filter(f => f.endsWith(".py") && f !== "__init__.py")
      .forEach(f => assert.match(init, new RegExp(`^from \\. import ${f.slice(0, -3)}$`, "m"), `${a}: models/__init__.py belum mengimpor ${f}`));
    assert.match(fs.readFileSync(path.join(SNAP, a, "__init__.py"), "utf8"), /^from \. import models$/m);
  });
});

// Lesson 0030: depends menentukan urutan muat; addon yang di-extend (model atau view) harus ada di depends.
test("manifests: sinar_sale depends on sale and sinar_service, sinar_stock is a link module of sale_stock and sinar_sale", { skip }, () => {
  const sale = addon("sinar_sale").manifest;
  const stock = addon("sinar_stock").manifest;
  assert.deepEqual([...sale.depends].sort(), ["sale", "sinar_service"]);
  assert.deepEqual([...stock.depends].sort(), ["sale_stock", "sinar_sale"]);
  [sale, stock].forEach(m => {
    assert.match(m.version, /^19\.0\.\d+\.\d+\.\d+$/);
    assert.equal(m.license, "LGPL-3");
    assert.notEqual(m.application, true, "addon kustomisasi bukan aplikasi baru");
  });
  [addon("sinar_sale"), addon("sinar_stock")].forEach(a => a.views.forEach(v => assert.ok(v.exists, `${v.file} ada di 'data' tapi file-nya tidak ada`)));
  // Tidak ada model baru (_name), jadi tidak ada ACL baru.
  ["sinar_sale", "sinar_stock"].forEach(a => assert.ok(addon(a).classes.every(c => !c._name), `${a}: hanya extend, tanpa model baru`));
});

// Lesson 0030: _inherit tanpa _name menambah field ke model yang sama (tabel sama), satu file per model.
test("sinar_sale extends sale.order, account.move, product.template and sinar.service.request in place", { skip }, () => {
  const so = ext("sinar_sale", "sale.order");
  assert.equal(so.file, "sale_order.py");
  assert.equal(so.fields.sinar_needs_installation.type, "Boolean");
  assert.equal(so.fields.sinar_project_name.type, "Char");
  assert.equal(so.fields.sinar_project_name.kwargs.copy, undefined, "Char ikut disalin saat duplikat quotation (default copy=True)");
  const o2m = so.fields.sinar_service_request_ids;
  assert.equal(o2m.type, "One2many");
  assert.deepEqual(o2m.args.slice(0, 2), ["sinar.service.request", "sale_order_id"]);
  // Hanya grup Servis yang punya ACL atas sinar.service.request (m06): tanpa groups=, salesperson kena AccessError.
  assert.equal(o2m.kwargs.groups, "sinar_service.group_sinar_service_technician");
  assert.equal(so.fields.sinar_service_request_count.kwargs.groups, "sinar_service.group_sinar_service_technician");

  const req = ext("sinar_sale", "sinar.service.request");
  const link = req.fields.sale_order_id;
  assert.equal(link.type, "Many2one");
  assert.deepEqual(link.args.slice(0, 1), ["sale.order"]);
  assert.equal(link.kwargs.check_company, true, "sinar.service.request memakai _check_company_auto (m06)");
  assert.equal(link.kwargs.copy, false);

  assert.equal(ext("sinar_sale", "account.move").fields.sinar_project_name.type, "Char");
  const tmpl = ext("sinar_sale", "product.template").fields.sinar_warranty_months;
  assert.equal(tmpl.type, "Integer");
  assert.equal(tmpl.kwargs.default, 12);
  // Lesson 0030 (_inherits): field di product.template terbaca dari product.product lewat delegasi; jangan dobel.
  assert.ok(!addon("sinar_sale").classes.some(c => c._inherit === "product.product"), "field garansi cukup di template");
});

// Lesson 0031: override = nama dan signature persis sama dengan 19.0, memanggil super(), dan mengembalikan hasilnya.
// Signature dicek ke addons/sale/models/sale_order.py dan addons/stock/models/{stock_move,stock_picking}.py 19.0.
const OVERRIDES = [
  ["sinar_sale", "sale.order", "action_confirm", ["self"]],
  ["sinar_sale", "sale.order", "_action_confirm", ["self"]],
  ["sinar_sale", "sale.order", "_prepare_invoice", ["self"]],
  ["sinar_sale", "sale.order", "_get_invoice_grouping_keys", ["self"]],
  ["sinar_stock", "stock.move", "_get_new_picking_values", ["self"]],
  ["sinar_stock", "stock.picking", "_action_done", ["self"]],
];
test("every override keeps the 19.0 name and signature, calls super() and returns what it built on", { skip }, () => {
  OVERRIDES.forEach(([a, model, name, args]) => {
    const m = ext(a, model).methods[name];
    assert.ok(m, `${a}: ${model}.${name} belum di-override`);
    assert.deepEqual(m.args, args, `${model}.${name}: signature`);
    const sup = m.calls.filter(c => c === `super().${name}`);
    assert.equal(sup.length, 1, `${model}.${name}: panggil super().${name}() tepat sekali`);
    assert.ok(m.returns.length >= 1 && m.returns.every(r => r !== null), `${model}.${name}: kembalikan nilai (jangan putus rantai)`);
  });
});

test("action_confirm validates before super(); documents are created in the _action_confirm hook with sudo()", { skip }, () => {
  const m = ext("sinar_sale", "sale.order").methods;
  const confirm = m.action_confirm.src;
  assert.ok(confirm.indexOf("raise UserError") > 0, "action_confirm: tolak konfirmasi tanpa nama proyek");
  assert.ok(confirm.indexOf("raise UserError") < confirm.indexOf("super().action_confirm()"), "validasi sebelum super()");
  assert.doesNotMatch(confirm, /sinar\.service\.request/, "dokumen tambahan dibuat di _action_confirm (docstring: should be extended)");
  const hook = m._action_confirm.src;
  assert.ok(hook.indexOf("super()._action_confirm()") >= 0);
  const helper = Object.entries(m).find(([n, x]) => n.startsWith("_sinar") && /sinar\.service\.request'\]\.sudo\(\)\.create\(/.test(x.src));
  assert.ok(helper, "pembuatan permintaan pemasangan lewat sudo().create di method privat _sinar_*");
  assert.ok(hook.includes(`${helper[0]}()`), "_action_confirm memanggil helper itu");
  assert.match(helper[1].src, /'company_id': order\.company_id\.id/, "company eksplisit, karena sudo() tidak memeriksa company");
  assert.match(helper[1].src, /'sale_order_id': order\.id/);
});

test("_prepare_invoice adds a key that exists as a field on account.move; grouping keys keep projects apart", { skip }, () => {
  const so = ext("sinar_sale", "sale.order").methods;
  const keys = [...so._prepare_invoice.src.matchAll(/vals\['(\w+)'\] =/g)].map(x => x[1]);
  assert.deepEqual(keys, ["sinar_project_name"]);
  keys.forEach(k => assert.ok(ext("sinar_sale", "account.move").fields[k], `account.move belum punya field ${k}`));
  assert.match(so._get_invoice_grouping_keys.src, /super\(\)\._get_invoice_grouping_keys\(\) \+ \['sinar_project_name'\]/);
});

// Lesson 0033: prepare hook menambah kunci ke dict picking baru; hook done hanya untuk delivery, sesudah super().
test("sinar_stock: picking values carry the project, _action_done stamps delivery date on installation requests", { skip }, () => {
  const pick = ext("sinar_stock", "stock.picking");
  assert.equal(pick.fields.sinar_project_name.type, "Char");
  assert.equal(pick.fields.sinar_project_name.kwargs.readonly, true);
  const prep = ext("sinar_stock", "stock.move").methods._get_new_picking_values.src;
  assert.match(prep, /self\.sale_line_id\.order_id/);
  assert.match(prep, /vals\['sinar_project_name'\] =/);
  const done = pick.methods._action_done.src;
  const sup = done.indexOf("super()._action_done()");
  assert.ok(sup > 0 && done.indexOf("picking_type_code == 'outgoing'") > sup, "saring delivery sesudah super()");
  assert.match(done, /fields\.Date\.context_today\(picking, picking\.date_done\)/, "tanggal kirim di zona waktu user");
  assert.match(done, /env\['sinar\.service\.request'\]\.sudo\(\)\.search\(/);
  assert.match(done, /\('purchase_date', '=', False\)/, "backorder: hanya pengiriman pertama yang mengisi tanggal");
  // _check_purchase_date (m06): purchase_date tidak boleh sesudah date_request, jadi keduanya ditulis bersama.
  assert.match(done, /'purchase_date': delivered, 'date_request': delivered/);
});

// Lesson 0032: view turunan ke view standar. Anchor dicek ke XML 19.0 saat menulis; yang dicek di sini: induk dan
// XPath persis yang terverifikasi, selector memakai @name/@id (bukan @string), dan setiap field ada di model.
const INHERITS = {
  sinar_sale: {
    view_order_form_inherit_sinar_sale: ["sale.view_order_form", "sale.order",
      ["//div[@name='button_box']", "//group[@name='order_details']/field[@name='payment_term_id']", "//field[@name='commitment_date']"]],
    view_move_form_inherit_sinar_sale: ["account.view_move_form", "account.move",
      ["//group[@name='sale_info_group']/field[@name='invoice_user_id']"]],
    product_template_form_view_inherit_sinar_sale: ["product.product_template_form_view", "product.template",
      ["//group[@name='extra_info']"]],
    sinar_service_request_view_form_inherit_sinar_sale: ["sinar_service.sinar_service_request_view_form", "sinar.service.request",
      ["//field[@name='partner_id']"]],
  },
  sinar_stock: {
    view_picking_form_inherit_sinar_stock: ["stock.view_picking_form", "stock.picking",
      ["//field[@name='origin']"]],
  },
};
test("inherited views target the verified 19.0 parents with @name XPaths, and add only fields the addon defines", { skip }, () => {
  Object.entries(INHERITS).forEach(([a, views]) => {
    const own = new Set(addon(a).classes.flatMap(c => Object.keys(c.fields)));
    Object.entries(views).forEach(([id, [parent, model, exprs]]) => {
      const v = view(a, id);
      assert.equal(v.model, "ir.ui.view");
      assert.equal(v.fields.inherit_id, parent, `${id}: inherit_id`);
      assert.equal(v.fields.model, model, `${id}: model`);
      const arch = v.fields.arch;
      assert.deepEqual([...arch.matchAll(/<xpath expr="([^"]+)"/g)].map(x => x[1].replace(/&apos;|&#39;/g, "'")), exprs, `${id}: XPath`);
      assert.doesNotMatch(arch, /@string/, `${id}: atribut terjemahan tidak boleh jadi selector`);
      const added = [...arch.matchAll(/<field name="(\w+)"(?![^>]*position=)/g)].map(x => x[1]);
      assert.ok(added.length >= 1, `${id}: tidak menambah field`);
      added.forEach(f => assert.ok(own.has(f), `${id}: field ${f} tidak didefinisikan ${a}`));
    });
  });
  const so = view("sinar_sale", "view_order_form_inherit_sinar_sale").fields.arch;
  assert.match(so, /position="attributes"[\s\S]*?<attribute name="required"/, "commitment_date wajib saat perlu pemasangan");
  assert.match(so, /groups="sinar_service\.group_sinar_service_technician"/, "smart button servis hanya untuk grup Servis");
});

// Lesson-lesson modul ini.
test("0029 now links forward to 0030", () => {
  const nav = (od.readLesson("0029").match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, new RegExp(`<a href="${LESSONS["0030"].file}" rel="next">`));
  assert.doesNotMatch(od.readLesson("0029"), /0030 \(modul Kustomisasi app standar, segera\)/);
});

const cites = (n, quote, file) => assert.match(od.readLesson(n),
  new RegExp(`${quote}[\\s\\S]{0,600}<sup class="cite"><a href="https://github\\.com/odoo/${file}#L\\d+`),
  `${n}: "${quote}" butuh sitasi ke ${file}`);

test("modul Kustomisasi quotes 19.0 docstrings and docs warnings with cites", () => {
  cites("0030", "more or less implemented", "documentation/blob/19\\.0/content/developer/reference/backend/orm\\.rst");
  cites("0031", "should be extended", "odoo/blob/19\\.0/addons/sale/models/sale_order\\.py");
  cites("0031", "may be\\s+overridden", "odoo/blob/19\\.0/addons/sale/models/sale_order\\.py");
  cites("0032", "cannot be located in parent view", "odoo/blob/19\\.0/odoo/tools/template_inheritance\\.py");
  cites("0033", "_get_new_picking_values", "odoo/blob/19\\.0/addons/stock/models/stock_move\\.py");
});

test("module lessons link the m08 files they discuss", () => {
  const has = (n, f) => assert.ok(od.readLesson(n).includes(`href="../lab/m08-kustomisasi/${f}"`), `${n} belum menautkan ${f}`);
  has("0030", "sinar_sale/__manifest__.py");
  has("0030", "sinar_sale/models/sale_order.py");
  has("0030", "sinar_sale/models/product_template.py");
  has("0031", "sinar_sale/models/sale_order.py");
  has("0032", "sinar_sale/views/sale_order_views.xml");
  has("0032", "sinar_stock/views/stock_picking_views.xml");
  has("0033", "sinar_stock/models/stock_picking.py");
  has("0033", "sinar_stock/models/stock_move.py");
});

// Ticket 08 → 09: reference titik-override boleh menambah tautan ke lesson modul 8; heading 1–4 tetap.
test("reference titik-override links the module 8 lessons where the overrides are written", () => {
  const html = od.read("reference/titik-override.html");
  ["0031", "0033"].forEach(n => assert.ok(html.includes(`href="../lessons/${LESSONS[n].file}"`), `titik-override belum menautkan ${n}`));
});
