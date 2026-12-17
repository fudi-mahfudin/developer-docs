// Run from repo root: node --test
// Track Odoo, modul Security (0022–0024): cakupan topik per lesson, sitasi, Lab (baca), dan snapshot
// odoo/lab/m06-security/ (sinar_service dengan group Teknisi/Manajer Servis, ACL per group, record rule "teknisi hanya
// melihat tugasnya", aturan multi-company, field groups, dan tombol status yang memeriksa akses sebelum sudo()).
// Odoo tidak dijalankan: XML/CSV lab dibaca dengan ElementTree/csv dan model dengan ast Python (tanpa import odoo),
// lalu dicocokkan dengan perilaku security 19.0 yang disitasi di lesson. Aturan umum diuji track.test.js; pemeriksaan
// bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");
const { od, moduleTests } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Security";
const GLOSSARY_SECTION = "## Security";
const PREFIX = "sec-";
const LESSONS = {
  "0022": { file: "0022-groups-dan-acl.html", topics: ["sec-groups", "sec-acl"] },
  "0023": { file: "0023-record-rule-dan-multi-company.html", topics: ["sec-record-rule", "sec-multi-company"] },
  "0024": { file: "0024-sudo-dan-cek-akses.html", topics: ["sec-sudo", "sec-field-groups-check"] },
};
// 0022 datang dari 0021 (akhir modul View & UI); 0024 lanjut ke Review 3 (0025).
const PREV_FILE = "0021-view-inheritance.html";
const NEXT_FILE = "0025-review-logic-view.html";
// Kata kunci dicari di HTML mentah, jadi tag XML ditulis ter-escape (&lt;record).
const KEYWORDS = {
  "0022": ["res.groups", "implied_ids", "privilege_id", "res.groups.privilege", "user_ids", "category_id",
    "ir.model.access.csv", "model_id:id", "group_id:id", "perm_read", "perm_write", "perm_create", "perm_unlink",
    "base.group_user", "additive", "You are not allowed to access", "env.su", "'data'", "ir.access", "Command.link"],
  "0023": ["ir.rule", "domain_force", "user.id", "company_ids", "company_id", "global", "groups", "default-allow",
    "perm_read", "Domain.OR", "Domain.AND", "top-secret", "search", "_check_company_auto", "check_company=True",
    "self.env.company", "allowed_company_ids", "base.group_multi_company", "company inconsistencies", "_read_group"],
  "0024": ["sudo()", "env.su", "with_user", "compute_sudo", "groups=", "has_group", "check_access", "has_access",
    "_filtered_access", "@api.private", "You do not have enough rights to access the field", "fields_get",
    "Unsafe Public Methods", "get_public_method", "Visibility", "AccessError", "self.env.company", "with_company"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const LAB = path.join(ROOT, "odoo", "lab");
const SNAP = path.join(LAB, "m06-security");
const ADDON = path.join(SNAP, "sinar_service");
const hasPython = !spawnSync("python3", ["--version"]).error;
const skip = !hasPython && "python3 tidak ada";
const XMLID = "sinar_service";
const TECH = `${XMLID}.group_sinar_service_technician`;
const MANAGER = `${XMLID}.group_sinar_service_manager`;

// Baca addon tanpa Odoo (sama dengan modul-view.test.js, plus atribut groups pada menuitem).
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
        # Record di dalam <data noupdate="1"> (rule) ikut dibaca.
        flat = [c for el in root for c in (el if el.tag == "data" else [el])]
        for el in flat:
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
                                  "name": m.get("name"), "sequence": m.get("sequence"),
                                  "groups": m.get("groups")})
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
const byModel = m => records().filter(r => r.model === m);
const rec = id => records().find(r => r.id === id);
const arch = id => {
  const v = rec(id);
  assert.ok(v, `view ${id} belum ada`);
  return v.fields.arch;
};
const req = () => addon().models["sinar.service.request"];
const line = () => addon().models["sinar.service.line"];
const acl = () => addon().data.find(d => d.file === "security/ir.model.access.csv");
const local = id => id.startsWith(`${XMLID}.`) ? id.slice(XMLID.length + 1) : id;
// Rule untuk model dan grup tertentu (grup null = rule global).
const rulesFor = model => byModel("ir.rule").filter(r => r.fields.model_id === `model_${model.replace(/\./g, "_")}`);
const groupsOf = r => [...(r.fields.groups || "").matchAll(/ref\('([\w.]+)'\)/g)].map(m => local(m[1]));
const squash = s => (s || "").replace(/\s+/g, "");

// Spec, struktur lab: snapshot = salinan snapshot sebelumnya + perubahan modul ini, berisi semua addon.
test("m06-security snapshot holds sinar_service with every model file imported", () => {
  assert.deepEqual(fs.readdirSync(SNAP).filter(f => !f.startsWith(".")), ["sinar_service"], "m06-security berisi satu addon");
  const init = fs.readFileSync(path.join(ADDON, "models", "__init__.py"), "utf8");
  fs.readdirSync(path.join(ADDON, "models")).filter(f => f.endsWith(".py") && f !== "__init__.py")
    .forEach(f => assert.match(init, new RegExp(`^from \\. import ${f.slice(0, -3)}$`, "m"), `models/__init__.py belum mengimpor ${f}`));
  ["views/service_request_views.xml", "views/res_partner_views.xml", "views/service_tag_views.xml", "views/sinar_service_menus.xml"]
    .forEach(f => assert.ok(fs.existsSync(path.join(ADDON, f)), `${f} hilang dari snapshot`));
});

// Lesson 0022: group didefinisikan sebelum CSV yang mereferensikannya (urutan 'data' = urutan dimuat).
test("m06 manifest bumps the version and loads groups before the ACL that references them", { skip }, () => {
  const code = "import ast, sys; print(ast.literal_eval(open(sys.argv[1]).read())['version'])";
  const r = spawnSync("python3", ["-I", "-c", code, path.join(LAB, "m05-view", "sinar_service", "__manifest__.py")], { encoding: "utf8" });
  const v = s => s.trim().split(".").map(Number);
  const cmp = (a, b) => a.reduce((acc, x, i) => acc || x - b[i], 0);
  const { manifest, data } = addon();
  assert.ok(cmp(v(manifest.version), v(r.stdout)) > 0, `versi m06 ${manifest.version} harus > ${r.stdout.trim()}`);
  data.forEach(d => assert.ok(d.exists, `${d.file} ada di 'data' tapi file-nya tidak ada`));
  const at = f => manifest.data.indexOf(f);
  assert.equal(at("security/sinar_service_security.xml"), 0, "file group paling awal");
  assert.ok(at("security/ir.model.access.csv") > at("security/sinar_service_security.xml"), "CSV sesudah file group");
  assert.match(manifest.data[manifest.data.length - 1], /^views\/.*menus\.xml$/);
});

test("m06 defines a privilege and two groups: Manajer Servis implies Teknisi, Teknisi implies internal user", { skip }, () => {
  const priv = byModel("res.groups.privilege");
  assert.equal(priv.length, 1, "satu res.groups.privilege untuk aplikasi Servis");
  assert.ok(priv[0].fields.category_id, "privilege menunjuk ir.module.category");
  const tech = rec("group_sinar_service_technician");
  const mgr = rec("group_sinar_service_manager");
  assert.ok(tech && mgr, "group Teknisi dan Manajer Servis belum ada");
  [tech, mgr].forEach(g => {
    assert.equal(g.model, "res.groups");
    assert.equal(g.fields.privilege_id, priv[0].id, `${g.id}: privilege_id`);
    assert.equal(g.fields.category_id, undefined, `${g.id}: 19.0 memakai privilege_id, bukan category_id`);
    assert.equal(g.fields.users, undefined, `${g.id}: 19.0 memakai user_ids, bukan users`);
  });
  assert.match(squash(tech.fields.implied_ids), /ref\('base\.group_user'\)/);
  assert.match(squash(mgr.fields.implied_ids), /ref\('group_sinar_service_technician'\)/);
  assert.match(squash(mgr.fields.user_ids), /ref\('base\.user_admin'\)/, "admin langsung jadi Manajer Servis");
});

// Lesson 0022: ACL per group; tidak ada baris tanpa group (= semua user, termasuk portal) dan base.group_user tidak lagi dipakai.
test("m06 ACL: one row per (model, group); technician reads requests only, manager has full CRUD", { skip }, () => {
  const csv = acl();
  assert.deepEqual(csv.header, ["id", "name", "model_id:id", "group_id:id", "perm_read", "perm_write", "perm_create", "perm_unlink"]);
  const own = Object.values(addon().models).filter(m => m._name).map(m => `model_${m._name.replace(/\./g, "_")}`).sort();
  const perms = (model, group) => {
    const rows = csv.rows.filter(r => r[2] === model && local(r[3]) === group);
    assert.equal(rows.length, 1, `ACL ${model} / ${group}: harus tepat satu baris`);
    return rows[0].slice(4).join("");
  };
  csv.rows.forEach(r => assert.ok(r[3], `${r[0]}: group_id kosong = berlaku untuk semua user`));
  csv.rows.forEach(r => assert.notEqual(r[3], "base.group_user", `${r[0]}: ganti ACL minimal m05 dengan group addon`));
  own.forEach(m => assert.equal(perms(m, "group_sinar_service_manager"), "1111", `${m}: manajer CRUD penuh`));
  assert.equal(perms("model_sinar_service_request", "group_sinar_service_technician"), "1000", "teknisi hanya membaca permintaan; status lewat tombol");
  assert.equal(perms("model_sinar_service_line", "group_sinar_service_technician"), "1111", "teknisi mencatat suku cadang");
  assert.equal(perms("model_sinar_service_tag", "group_sinar_service_technician"), "1000");
});

// Lesson 0023: record rule. Grup: teknisi hanya tugasnya, manajer semua. Global: multi-company.
test("m06 record rules: technician sees only own requests and their lines, manager sees all", { skip }, () => {
  const check = (model, techDomain) => {
    const rules = rulesFor(model);
    const tech = rules.filter(r => groupsOf(r).includes("group_sinar_service_technician"));
    const mgr = rules.filter(r => groupsOf(r).includes("group_sinar_service_manager"));
    assert.equal(tech.length, 1, `${model}: satu rule teknisi`);
    assert.equal(squash(tech[0].fields.domain_force), techDomain);
    assert.equal(mgr.length, 1, `${model}: satu rule manajer (group rule di-OR, jadi manajer melihat semua)`);
    assert.equal(squash(mgr[0].fields.domain_force), "[(1,'=',1)]");
  };
  check("sinar.service.request", "[('user_id','=',user.id)]");
  check("sinar.service.line", "[('request_id.user_id','=',user.id)]");
});

test("m06 multi-company: global rules on company_id in company_ids, _check_company_auto and check_company fields", { skip }, () => {
  ["sinar.service.request", "sinar.service.line"].forEach(model => {
    const global = rulesFor(model).filter(r => !groupsOf(r).length);
    assert.equal(global.length, 1, `${model}: satu rule global multi-company`);
    assert.equal(squash(global[0].fields.domain_force), "[('company_id','in',company_ids)]");
  });
  const r = req();
  assert.equal(r._check_company_auto, true);
  const company = r.fields.company_id;
  assert.equal(company.type, "Many2one");
  assert.deepEqual(company.args, ["res.company"]);
  assert.equal(company.kwargs.required, true);
  assert.equal(company.kwargs.check_company, undefined, "docs: company_id sendiri tidak diberi check_company");
  ["partner_id", "product_id", "user_id"].forEach(f => assert.equal(r.fields[f].kwargs.check_company, true, `${f}: check_company=True`));
  assert.equal(line().fields.company_id.kwargs.related, "request_id.company_id");
  assert.equal(line().fields.company_id.kwargs.store, true, "related tersimpan supaya bisa dipakai rule");
});

test("m06 default company comes from self.env.company (a callable, not a value computed at import)", { skip }, () => {
  const src = fs.readFileSync(path.join(ADDON, "models", "service_request.py"), "utf8");
  assert.match(src, /company_id = fields\.Many2one\([\s\S]*?default=lambda self: self\.env\.company/);
});

// Lesson 0024: field groups (keamanan) vs groups di view/menu (visibilitas).
test("m06 manager-only field uses groups= on the Python field", { skip }, () => {
  const note = req().fields.manager_note;
  assert.ok(note, "field manager_note belum ada");
  assert.equal(note.kwargs.groups, MANAGER);
});

test("m06 views: company_id only for multi-company users, manager buttons and config menu carry groups", { skip }, () => {
  const form = arch("sinar_service_request_view_form");
  assert.match(form, /<field name="company_id" groups="base\.group_multi_company"/);
  assert.match(form, /<field name="manager_note"/);
  ["action_cancel", "action_draft"].forEach(n =>
    assert.match(form, new RegExp(`<button name="${n}"[^>]*groups="${MANAGER.replace(/\./g, "\\.")}"`), `tombol ${n} hanya terlihat manajer`));
  const menus = addon().data[addon().data.length - 1].menus;
  assert.equal(menus.find(m => m.id === "sinar_service_menu_root").groups, TECH, "menu app untuk Teknisi (dan manajer lewat implied)");
  assert.equal(menus.find(m => m.id === "sinar_service_menu_config").groups, MANAGER, "menu Konfigurasi hanya manajer");
});

// Lesson 0024: tombol publik = bisa dipanggil lewat RPC dengan id apa pun; periksa akses dulu, baru sudo() untuk write.
test("m06 status buttons check access before writing with sudo(), manager-only ones check the group", { skip }, () => {
  const m = req().methods;
  ["action_start", "action_done"].forEach(n => {
    const src = m[n].src;
    const check = src.indexOf("_check_can_act()");
    const sudo = src.indexOf(".sudo().write(");
    assert.ok(check > 0, `${n}: panggil _check_can_act() dulu`);
    assert.ok(sudo > check, `${n}: sudo().write sesudah cek akses`);
    assert.deepEqual(m[n].returns, ["True"]);
  });
  const guard = m._check_can_act;
  assert.ok(guard, "method privat _check_can_act belum ada");
  assert.match(guard.src, /self\.check_access\('read'\)/);
  ["action_cancel", "action_draft"].forEach(n => {
    assert.match(m[n].src, new RegExp(`has_group\\('${MANAGER.replace(/\./g, "\\.")}'\\)`), `${n}: cek group manajer di server`);
    assert.match(m[n].src, /raise AccessError/);
  });
  assert.match(fs.readFileSync(path.join(ADDON, "models", "service_request.py"), "utf8"), /from odoo\.exceptions import .*AccessError/);
});

test("m06 views still reference only existing fields and records defined earlier in load order", { skip }, () => {
  const seen = new Set();
  addon().data.forEach(d => (d.events || []).forEach(([kind, id]) => {
    if (kind === "def") seen.add(id);
    // model_<nama> dibuat Odoo saat model didaftarkan, sebelum file data dimuat.
    else if (!id.includes(".") && !id.startsWith("model_")) assert.ok(seen.has(id), `${d.file}: ref ${id} dipakai sebelum didefinisikan`);
  }));
  // groups="addon.xmlid" pada view/menu harus menunjuk group yang ada.
  const groupIds = new Set(byModel("res.groups").map(g => `${XMLID}.${g.id}`));
  records().filter(r => r.model === "ir.ui.view").forEach(v =>
    [...(v.fields.arch || "").matchAll(/groups="([^"]+)"/g)].flatMap(m => m[1].split(",")).forEach(g =>
      assert.ok(!g.startsWith(`${XMLID}.`) || groupIds.has(g), `${v.id}: group ${g} tidak ada`)));
  const form = arch("sinar_service_request_view_form");
  [...form.matchAll(/<field name="(\w+)"/g)].map(x => x[1]).filter(n => !["display_name", "id"].includes(n)).forEach(n => {
    const known = req().fields[n] || line().fields[n] || addon().models["sinar.service.tag"].fields[n] || ["name", "price_subtotal"].includes(n);
    assert.ok(known, `form: field ${n} tidak dikenal`);
  });
});

// Lesson-lesson modul ini.
test("0021 now links forward to 0022", () => {
  const nav = (od.readLesson("0021").match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, new RegExp(`<a href="${LESSONS["0022"].file}" rel="next">`));
});

const cites = (n, quote, file) => assert.match(od.readLesson(n),
  new RegExp(`${quote}[\\s\\S]{0,600}<sup class="cite"><a href="https://github\\.com/odoo/odoo/blob/19\\.0/${file}#L\\d+`),
  `${n}: kutipan "${quote}" butuh sitasi ke ${file}`);

test("modul Security quotes 19.0 access errors with cites to the source", () => {
  cites("0022", "You are not allowed to access", "odoo/addons/base/models/ir_model\\.py");
  cites("0023", "top-secret", "odoo/addons/base/models/ir_rule\\.py");
  cites("0023", "company inconsistencies", "odoo/orm/models\\.py");
  cites("0024", "You do not have enough rights to access the field", "odoo/orm/models\\.py");
});

test("0022 has a Di Odoo 20 box on ir.access citing the 20.0 source", () => {
  assert.match(od.readLesson("0022"), /<strong>Di Odoo 20[^<]*<\/strong>[\s\S]{0,900}ir\.access[\s\S]{0,900}github\.com\/odoo\/odoo\/blob\/20\.0\//);
});

test("module lessons link the m06 security files they discuss", () => {
  const has = (n, f) => assert.ok(od.readLesson(n).includes(`href="../lab/m06-security/sinar_service/${f}"`), `${n} belum menautkan ${f}`);
  has("0022", "security/sinar_service_security.xml");
  has("0022", "security/ir.model.access.csv");
  has("0023", "security/sinar_service_security.xml");
  has("0023", "models/service_request.py");
  has("0024", "models/service_request.py");
  has("0024", "views/service_request_views.xml");
});
