// Run from repo root: node --test
// Track Odoo, modul View & UI (0018–0021): cakupan topik per lesson, sitasi, Lab (baca), dan snapshot
// odoo/lab/m05-view/ (sinar_service dengan form, list, search, kanban, action, menu, tombol status, ACL minimal, dan
// view turunan res.partner dengan tab Servis). Odoo tidak dijalankan: XML lab dibaca dengan ElementTree dan model
// dengan ast Python (tanpa import odoo), lalu dicocokkan dengan aturan validasi view 19.0 yang disitasi di lesson.
// Aturan umum diuji track.test.js; pemeriksaan bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");
const { od, moduleTests } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "View & UI";
const GLOSSARY_SECTION = "## View & UI";
const PREFIX = "view-";
const LESSONS = {
  "0018": { file: "0018-form-dan-list-view.html", topics: ["view-form-list", "view-widget"] },
  "0019": { file: "0019-search-view-dan-kanban.html", topics: ["view-search", "view-kanban"] },
  "0020": { file: "0020-action-menu-dan-button.html", topics: ["view-action-menu", "view-button-expr"] },
  "0021": { file: "0021-view-inheritance.html", topics: ["view-inherit-xpath", "view-priority-mode"] },
};
// 0018 datang dari Review 2 (0017); 0021 lanjut ke 0022 (modul Security).
const PREV_FILE = "0017-review-setup-orm.html";
const NEXT_FILE = "0022-groups-dan-acl.html";
// Kata kunci dicari di HTML mentah, jadi tag XML ditulis ter-escape (&lt;form).
const KEYWORDS = {
  "0018": ["ir.ui.view", "&lt;form", "&lt;sheet&gt;", "&lt;group&gt;", "&lt;notebook&gt;", "&lt;page", "&lt;list", "optional=", "decoration-",
    "widget=", "many2many_tags", "color_field", "priority", "badge", "statusbar", "options=", "no_create",
    "ir.model.access.csv", "'data'", "_get_default_form_view", "tree", "-u sinar_service"],
  "0019": ["&lt;search&gt;", "&lt;filter", "domain=", "group_by", "&lt;separator/&gt;", "filter_domain", "search_default_", "is_overdue",
    "&lt;kanban", "t-name=\"card\"", "default_group_by", "group_expand", "records_draggable", "kanban-box"],
  "0020": ["ir.actions.act_window", "res_model", "view_mode", "&lt;menuitem", "parent=", "action=", "type=\"object\"",
    "type=\"action\"", "%(", "is private and cannot be called from a button", "is not a valid action on",
    "invisible=", "readonly=", "required=", "attrs", "states", "return True", "_add_missing_fields"],
  "0021": ["inherit_id", "base.view_partner_form", "&lt;xpath", "expr=", "position=\"inside\"", "position=\"after\"",
    "position=\"before\"", "position=\"replace\"", "position=\"attributes\"", "position=\"move\"", "$0", "priority",
    "mode", "primary", "extension", "View inheritance may not use attribute", "cannot be located in parent view",
    "_inherit = 'res.partner'", "statinfo", "oe_stat_button", "button_box", "hasclass"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const LAB = path.join(ROOT, "odoo", "lab");
const SNAP = path.join(LAB, "m05-view");
const ADDON = path.join(SNAP, "sinar_service");
const hasPython = !spawnSync("python3", ["--version"]).error;
const skip = !hasPython && "python3 tidak ada";

// Baca addon tanpa Odoo:
// - manifest (ast.literal_eval, seperti Odoo);
// - model di models/*.py: _name/_inherit, field { type, args, kwargs }, method { decorators, src, returns_true };
// - setiap file data XML/CSV sesuai urutan 'data' manifest: record (id, model, field), menuitem, dan ref yang dipakai.
const PARSE = `
import ast, csv, json, sys, pathlib
import xml.etree.ElementTree as ET
addon = pathlib.Path(sys.argv[1])
def lit(x):
    try: return ast.literal_eval(x)
    except Exception: return "<expr>"
manifest = ast.literal_eval((addon / "__manifest__.py").read_text())
models = {}
for f in sorted((addon / "models").glob("*.py")):
    src = f.read_text()
    for node in ast.parse(src).body:
        if not isinstance(node, ast.ClassDef):
            continue
        attrs, flds, methods = {}, {}, {}
        for st in node.body:
            if isinstance(st, ast.FunctionDef):
                rets = [n for n in ast.walk(st) if isinstance(n, ast.Return)]
                methods[st.name] = {
                    "decorators": [ast.unparse(d) for d in st.decorator_list],
                    "args": [a.arg for a in st.args.args],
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
        attrs.update(fields=flds, methods=methods, file=f.name)
        models[attrs.get("_name") or attrs.get("_inherit")] = attrs
data = []
for rel in manifest.get("data", []):
    p = addon / rel
    entry = {"file": rel, "exists": p.exists()}
    if p.exists() and rel.endswith(".csv"):
        with p.open(newline="") as fh:
            rows = list(csv.reader(fh))
        entry.update(header=rows[0], rows=rows[1:])
    elif p.exists() and rel.endswith(".xml"):
        root = ET.parse(p).getroot()
        records, menus, events = [], [], []
        def refs_of(el):
            for e in el.iter():
                if e.tag in ("field", "menuitem"):
                    for attr in ("ref", "parent", "action"):
                        if e.get(attr):
                            events.append(["ref", e.get(attr)])
        for el in root:
            if el.tag == "record":
                refs_of(el)
                fields_ = {}
                for fld in el.findall("field"):
                    if fld.get("type") == "xml":
                        fields_[fld.get("name")] = "".join(ET.tostring(c, encoding="unicode") for c in fld)
                    else:
                        fields_[fld.get("name")] = fld.get("ref") or fld.get("eval") or (fld.text or "").strip()
                records.append({"id": el.get("id"), "model": el.get("model"), "fields": fields_})
                events.append(["def", el.get("id")])
            elif el.tag == "menuitem":
                def walk(m, parent):
                    for attr in ("parent", "action"):
                        if m.get(attr):
                            events.append(["ref", m.get(attr)])
                    menus.append({"id": m.get("id"), "parent": m.get("parent") or parent, "action": m.get("action"),
                                  "name": m.get("name"), "sequence": m.get("sequence")})
                    events.append(["def", m.get("id")])
                    for c in m.findall("menuitem"):
                        walk(c, m.get("id"))
                walk(el, None)
        entry.update(records=records, menus=menus, events=events)
    data.append(entry)
print(json.dumps({"manifest": manifest, "models": models, "data": data}))
`;
let cache;
const addon = () => {
  if (!cache) {
    const r = spawnSync("python3", ["-I", "-c", PARSE, ADDON], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    cache = JSON.parse(r.stdout);
  }
  return cache;
};
const records = () => addon().data.flatMap(d => (d.records || []).map(r => ({ ...r, file: d.file })));
const views = () => records().filter(r => r.model === "ir.ui.view");
const view = id => views().find(v => v.id === id);
const arch = id => {
  const v = view(id);
  assert.ok(v, `view ${id} belum ada`);
  return v.fields.arch;
};
const req = () => addon().models["sinar.service.request"];

// Elemen <field name="..."> di arch beserta model tempatnya, mengikuti sub-view field relasional (mis. list di dalam
// One2many service_request_ids). Hanya field di luar template QWeb dan di luar sub-view tanpa comodel yang dikenal.
const FIELDS_IN_ARCH = `
import json, sys
import xml.etree.ElementTree as ET
spec = json.loads(sys.stdin.read())
models, root_model = spec["models"], spec["model"]
out = []
def comodel(model, name):
    f = models.get(model, {}).get("fields", {}).get(name)
    return f and f["args"] and f["type"] in ("Many2one", "One2many", "Many2many") and f["args"][0]
def walk(el, model):
    for c in el:
        if c.tag == "field" and c.get("name"):
            out.append([model, c.get("name")])
            sub = comodel(model, c.get("name"))
            if len(c):
                walk(c, sub) if sub else None
            continue
        walk(c, model)
root = ET.fromstring("<data>" + spec["arch"] + "</data>")  # arch view turunan bisa punya banyak elemen akar
walk(root, root_model)
print(json.dumps(out))
`;
const fieldsInArch = (archXml, model) => {
  const r = spawnSync("python3", ["-I", "-c", FIELDS_IN_ARCH], {
    input: JSON.stringify({ arch: archXml, model, models: addon().models }), encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
};

// Spec, struktur lab: snapshot = salinan snapshot sebelumnya + perubahan modul ini, berisi semua addon.
test("m05-view snapshot holds sinar_service with every model file imported", () => {
  assert.deepEqual(fs.readdirSync(SNAP).filter(f => !f.startsWith(".")), ["sinar_service"], "m05-view berisi satu addon");
  assert.match(fs.readFileSync(path.join(ADDON, "__init__.py"), "utf8"), /^from \. import models$/m);
  const init = fs.readFileSync(path.join(ADDON, "models", "__init__.py"), "utf8");
  fs.readdirSync(path.join(ADDON, "models")).filter(f => f.endsWith(".py") && f !== "__init__.py")
    .forEach(f => assert.match(init, new RegExp(`^from \\. import ${f.slice(0, -3)}$`, "m"), `models/__init__.py belum mengimpor ${f}`));
});

// Lesson 0018: file data dimuat berurutan; ACL dulu (tanpa ACL menu tidak tampil untuk user biasa), menu terakhir.
test("m05 manifest bumps the version, loads ACL first and menus last, and every data file exists", { skip }, () => {
  const code = "import ast, sys; print(ast.literal_eval(open(sys.argv[1]).read())['version'])";
  const r = spawnSync("python3", ["-I", "-c", code, path.join(LAB, "m04-logic-orm", "sinar_service", "__manifest__.py")], { encoding: "utf8" });
  const v = s => s.trim().split(".").map(Number);
  const cmp = (a, b) => a.reduce((acc, x, i) => acc || x - b[i], 0);
  const { manifest, data } = addon();
  assert.ok(cmp(v(manifest.version), v(r.stdout)) > 0, `versi m05 ${manifest.version} harus > ${r.stdout.trim()}`);
  assert.deepEqual(manifest.depends, ["base", "product"]);
  data.forEach(d => assert.ok(d.exists, `${d.file} ada di 'data' tapi file-nya tidak ada`));
  assert.equal(manifest.data[0], "security/ir.model.access.csv");
  assert.match(manifest.data[manifest.data.length - 1], /^views\/.*menus\.xml$/);
});

test("m05 ACL grants internal users access to every model of the addon (minimal, explained in modul Security)", { skip }, () => {
  const csv = addon().data.find(d => d.file === "security/ir.model.access.csv");
  assert.deepEqual(csv.header, ["id", "name", "model_id:id", "group_id:id", "perm_read", "perm_write", "perm_create", "perm_unlink"]);
  const own = Object.values(addon().models).filter(m => m._name).map(m => `model_${m._name.replace(/\./g, "_")}`).sort();
  assert.deepEqual(csv.rows.map(r => r[2]).sort(), own, "satu baris ACL per model addon");
  csv.rows.forEach(r => assert.equal(r[3], "base.group_user"));
});

// convert.py: ref/parent/action tanpa titik dicari di modul ini, dan record-nya harus sudah dimuat (urutan 'data').
test("m05 data files only reference records defined earlier in load order (or in another module)", { skip }, () => {
  const seen = new Set();
  addon().data.forEach(d => (d.events || []).forEach(([kind, id]) => {
    if (kind === "def") seen.add(id);
    else if (!id.includes(".")) assert.ok(seen.has(id), `${d.file}: ref ${id} dipakai sebelum didefinisikan`);
  }));
});

// Lesson 0018: form dan list; semua <field> yang dipakai view ada di model (validasi view 19.0 menolak field tak dikenal).
test("m05 form and list views of the request use only existing fields, list root is <list>, no attrs/states", { skip }, () => {
  const form = arch("sinar_service_request_view_form");
  const list = arch("sinar_service_request_view_list");
  assert.match(form, /<form[\s>]/);
  ["<header>", "<sheet>", "<notebook>", "<page "].forEach(t => assert.ok(form.includes(t), `form belum memakai ${t}`));
  assert.match(list, /<list[\s>]/);
  views().forEach(v => {
    assert.doesNotMatch(v.fields.arch, /<tree[\s>]/, `${v.id}: <tree> sudah diganti <list>`);
    assert.doesNotMatch(v.fields.arch, /\s(attrs|states)=/, `${v.id}: attrs/states ditolak sejak 17.0`);
  });
  const models = addon().models;
  views().filter(v => v.fields.model !== "res.partner").forEach(v =>
    fieldsInArch(v.fields.arch, v.fields.model).forEach(([model, name]) => {
      if (!models[model]) return;   // comodel di luar addon (res.partner, product.product, ...)
      assert.ok(models[model].fields[name] || ["id", "display_name", "create_date"].includes(name),
        `${v.id}: field ${model}.${name} tidak ada di model`);
    }));
});

test("m05 views use the widgets taught in 0018", { skip }, () => {
  const form = arch("sinar_service_request_view_form");
  assert.match(form, /<field name="state" widget="statusbar"/);
  assert.match(form, /<field name="tag_ids" widget="many2many_tags" options="\{'color_field': 'color'\}"/);
  assert.match(form, /<field name="priority" widget="priority"/);
  const list = arch("sinar_service_request_view_list");
  assert.match(list, /widget="badge"/);
  assert.match(list, /optional="(show|hide)"/);
  assert.match(list, /decoration-\w+="/);
});

// Lesson 0019: search view (filter berbasis domain, group by lewat context) dan kanban berkelompok status.
test("m05 search view has field, domain filters (incl. searchable compute is_overdue), separator and group-by", { skip }, () => {
  const s = arch("sinar_service_request_view_search");
  assert.match(s, /<search[\s>]/);
  assert.match(s, /<field name="partner_id"/);
  assert.match(s, /filter_domain="/);
  assert.match(s, /<filter [^>]*name="overdue"[^>]*domain="\[\('is_overdue', '=', True\)\]"/);
  assert.ok(req().methods[req().fields.is_overdue.kwargs.search], "is_overdue harus punya method search agar bisa difilter");
  assert.match(s, /<separator ?\/>/);
  assert.match(s, /context="\{'group_by': 'state'\}"/);
});

test("m05 kanban groups by state with a card template, every state column shown via group_expand", { skip }, () => {
  const k = arch("sinar_service_request_view_kanban");
  assert.match(k, /<kanban [^>]*default_group_by="state"/);
  assert.match(k, /<t t-name="card">/);
  assert.doesNotMatch(k, /kanban-box/);
  // Drag antar kolom = write({'state': ...}) langsung, melewati aturan action_done (Di lapangan 0019).
  assert.match(k, /records_draggable="(0|false|False)"/);
  assert.equal(req().fields.state.kwargs.group_expand, true);
});

// Lesson 0020: action window + menu + tombol status type="object".
test("m05 window action opens kanban/list/form with a default filter that exists in the search view", { skip }, () => {
  const act = records().find(r => r.id === "sinar_service_request_action");
  assert.ok(act, "action sinar_service_request_action belum ada");
  assert.equal(act.model, "ir.actions.act_window");
  assert.equal(act.fields.res_model, "sinar.service.request");
  assert.equal(act.fields.view_mode, "kanban,list,form");
  assert.doesNotMatch(act.fields.view_mode, / /, "ir_actions.py: tanpa spasi di view_mode");
  const key = (act.fields.context.match(/'search_default_(\w+)'/) || [])[1];
  assert.ok(key, "context action butuh search_default_<filter>");
  assert.match(arch("sinar_service_request_view_search"), new RegExp(`<filter [^>]*name="${key}"`));
});

test("m05 menus: root app menu, first level, then action menus", { skip }, () => {
  const menus = addon().data[addon().data.length - 1].menus;
  const root = menus.filter(m => !m.parent);
  assert.equal(root.length, 1, "satu menu root (app)");
  const actions = menus.filter(m => m.action);
  assert.ok(actions.some(m => m.action === "sinar_service_request_action"));
  actions.forEach(m => {
    const parent = menus.find(p => p.id === m.parent);
    assert.ok(parent && parent.parent === root[0].id, `${m.id}: menu action ada di level ketiga (root → level 1 → action)`);
  });
});

// ir_ui_view.py _validate_tag_button: type="object" harus method yang ada, tidak diawali "_", tanpa parameter.
test("m05 object buttons call public, parameterless methods that exist and return a value", { skip }, () => {
  const all = addon().models;
  views().forEach(v => {
    const model = all[v.fields.model];
    [...v.fields.arch.matchAll(/<button [^>]*>/g)].map(m => m[0]).filter(b => /type="object"/.test(b)).forEach(b => {
      const name = b.match(/name="([^"]+)"/)[1];
      assert.ok(!name.startsWith("_"), `${v.id}: ${name} private`);
      const meth = model && model.methods[name];
      assert.ok(meth, `${v.id}: method ${name} tidak ada di ${v.fields.model}`);
      assert.deepEqual(meth.args, ["self"], `${v.id}: ${name} tanpa parameter`);
      assert.ok(meth.returns.length && meth.returns.every(r => r !== null), `${name}: method publik sebaiknya mengembalikan nilai (return True / action)`);
    });
  });
  ["action_start", "action_done", "action_cancel", "action_draft"].forEach(n =>
    assert.ok(arch("sinar_service_request_view_form").includes(`name="${n}"`), `form belum punya tombol ${n}`));
});

test("m05 form uses conditional invisible/readonly/required expressions on state", { skip }, () => {
  const form = arch("sinar_service_request_view_form");
  assert.match(form, /invisible="state != 'draft'"/);
  assert.match(form, /readonly="state in \('done', 'cancel'\)"/);
  assert.match(form, /required="under_warranty"/);
});

// Lesson 0021: view inheritance res.partner (tab Servis + smart button), model res.partner di-extend dengan _inherit.
test("m05 extends res.partner: _inherit without _name, One2many to requests and a stored-less count", { skip }, () => {
  const p = addon().models["res.partner"];
  assert.ok(p, "models/res_partner.py dengan _inherit = 'res.partner' belum ada");
  assert.equal(p._inherit, "res.partner");
  assert.equal(p._name, undefined);
  assert.deepEqual(p.fields.service_request_ids.args, ["sinar.service.request", "partner_id"]);
  const count = p.fields.service_request_count;
  assert.equal(count.type, "Integer");
  assert.ok(p.methods[count.kwargs.compute], "count butuh method compute");
  assert.ok(p.methods.action_view_service_requests, "method tombol smart button belum ada");
  assert.match(p.methods.action_view_service_requests.src, /'ir\.actions\.act_window'/);
});

test("m05 partner form inheritance: inherit_id base.view_partner_form, page before internal_notes, stat button in button_box", { skip }, () => {
  const v = view("view_partner_form_inherit_sinar_service");
  assert.ok(v, "view turunan partner belum ada");
  assert.equal(v.fields.model, "res.partner");
  assert.equal(v.fields.inherit_id, "base.view_partner_form");
  const a = v.fields.arch;
  assert.match(a, /<xpath expr="\/\/page\[@name='internal_notes'\]" position="before">/);
  assert.match(a, /<div name="button_box" position="inside">/);
  assert.match(a, /class="oe_stat_button"/);
  assert.match(a, /widget="statinfo"/);
  // ir_ui_view.py _valid_inheritance: atribut terjemahan (string, help, ...) tidak boleh jadi selector.
  assert.doesNotMatch(a, /expr="[^"]*@(string|help|placeholder)\b/);
  fieldsInArch(a, "res.partner").filter(([m]) => m === "res.partner").forEach(([, name]) =>
    assert.ok(addon().models["res.partner"].fields[name], `field res.partner.${name} ditambahkan di models/res_partner.py`));
});

// Lesson-lesson modul ini.
test("0017 now links forward to 0018", () => {
  const nav = (od.readLesson("0017").match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, new RegExp(`<a href="${LESSONS["0018"].file}" rel="next">`));
});

const cites = (n, quote, file) => assert.match(od.readLesson(n),
  new RegExp(`${quote}[\\s\\S]{0,500}<sup class="cite"><a href="https://github\\.com/odoo/odoo/blob/19\\.0/${file}#L\\d+`),
  `${n}: kutipan "${quote}" butuh sitasi ke ${file}`);

test("0020 quotes the 19.0 button validation messages with a cite to ir_ui_view.py", () => {
  cites("0020", "is private and cannot be called from a button", "odoo/addons/base/models/ir_ui_view\\.py");
  cites("0020", "is not a valid action on", "odoo/addons/base/models/ir_ui_view\\.py");
});

test("0020 has a Di versi ≤ 17 box about attrs/states", () => {
  assert.match(od.readLesson("0020"), /<strong>Di versi ≤ 17[^<]*<\/strong>[\s\S]{0,900}attrs[\s\S]{0,400}ir_ui_view\.py/);
});

test("0021 quotes the inheritance errors with cites to the 19.0 source", () => {
  cites("0021", "View inheritance may not use attribute", "odoo/addons/base/models/ir_ui_view\\.py");
  cites("0021", "cannot be located in parent view", "odoo/tools/template_inheritance\\.py");
});

test("0018 and 0019 have Di versi ≤ 17 boxes (tree → list, kanban-box → card)", () => {
  assert.match(od.readLesson("0018"), /<strong>Di versi ≤ 17[^<]*<\/strong>[\s\S]{0,700}&lt;tree&gt;/);
  assert.match(od.readLesson("0019"), /<strong>Di versi ≤ 17[^<]*<\/strong>[\s\S]{0,700}kanban-box/);
});

test("module lessons link the m05 view files they discuss", () => {
  const has = (n, f) => assert.ok(od.readLesson(n).includes(`href="../lab/m05-view/sinar_service/${f}"`), `${n} belum menautkan ${f}`);
  has("0018", "views/service_request_views.xml");
  has("0018", "security/ir.model.access.csv");
  has("0019", "views/service_request_views.xml");
  has("0020", "views/sinar_service_menus.xml");
  has("0020", "models/service_request.py");
  has("0021", "views/res_partner_views.xml");
  has("0021", "models/res_partner.py");
});
