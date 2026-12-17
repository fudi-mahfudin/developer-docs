// Run from repo root: node --test
// Track Odoo, modul Workflow & integrasi (0035–0038): wizard (TransientModel), data XML + noupdate + demo +
// ir.sequence + cron, mail.thread + tracking + activity + chatter, controller HTTP/jsonrpc + klien RPC eksternal.
// Snapshot odoo/lab/m09-workflow/ = sinar_sale dan sinar_stock dari m08 (tidak berubah) + sinar_service yang kini
// punya wizard "tutup servis", sequence nomor servis, cron pengingat garansi habis, chatter, dan endpoint status,
// plus klien/ (skrip Python di luar Odoo: XML-RPC dan JSON-2).
// Odoo tidak dijalankan: Python dibaca dengan ast dan XML/CSV dengan ElementTree/csv (tanpa import odoo), lalu
// dicocokkan dengan API 19.0 yang dicek ke source saat menulis (tiket 10) dan disitasi di lesson. Aturan umum diuji
// track.test.js; pemeriksaan bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");
const { od, moduleTests } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Workflow & integrasi";
const GLOSSARY_SECTION = "## Workflow & integrasi";
const PREFIX = "wf-";
const LESSONS = {
  "0035": { file: "0035-wizard-transientmodel.html", topics: ["wf-wizard-model", "wf-wizard-action"] },
  "0036": { file: "0036-data-xml-sequence-cron.html", topics: ["wf-data-noupdate", "wf-sequence-cron"] },
  "0037": { file: "0037-mail-thread-dan-chatter.html", topics: ["wf-mail-tracking", "wf-activity"] },
  "0038": { file: "0038-controller-dan-rpc-eksternal.html", topics: ["wf-controller", "wf-external-rpc"] },
};
// 0035 datang dari Review 4 (0034); 0038 lanjut ke 0039 (modul Report & testing) yang belum ada.
const PREV_FILE = "0034-review-security-alur.html";
const NEXT_FILE = null;
// Kata kunci dicari di HTML mentah, jadi tag XML ditulis ter-escape (&lt;chatter).
const KEYWORDS = {
  "0035": ["TransientModel", "_transient_vacuum", "transient_age_limit", "target", "new", "active_ids",
    "active_model", 'type="action"', "%(", "binding_model_id", "binding_view_types", "special=\"cancel\"",
    "ir.actions.act_window_close", "&lt;footer", "ir.model.access.csv", "Many2many", "sale.advance.payment.inv",
    "ensure_one", "sudo()"],
  "0036": ["noupdate", "&lt;data noupdate=\"1\"", "-u", "forcecreate", "demo", "--with-demo", "&lt;function",
    "ir.sequence", "next_by_code", "prefix", "padding", "%(year)s", "no_gap", "with_company", "ir.cron",
    "interval_type", "model_id", "base.user_root", "_commit_progress", "method_direct_trigger", "nextcall",
    "You should not call cron functions directly"],
  "0037": ["mail.thread", "mail.activity.mixin", "tracking=True", "message_post", "&lt;chatter", "_mail_post_access",
    "'read'", "subtype_xmlid", "mail.mt_note", "activity_schedule", "mail.mail_activity_data_todo", "follower",
    "user_id", "precommit", "mail_notrack", "tracking_disable", "_message_log", "depends"],
  "0038": ["http.Controller", "@http.route", "type='http'", "type='jsonrpc'", "auth='public'", "auth='user'",
    "auth='bearer'", "csrf", "request.env", "make_json_response", "sudo()", "xmlrpc.client", "/xmlrpc/2/common",
    "/xmlrpc/2/object", "authenticate", "execute_kw", "search_read", "/json/2/", "API key", "Odoo 22",
    "get_public_method", "type='json'", "X-Odoo-Database"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const LAB = path.join(ROOT, "odoo", "lab");
const SNAP = path.join(LAB, "m09-workflow");
const ADDON = path.join(SNAP, "sinar_service");
const hasPython = !spawnSync("python3", ["--version"]).error;
const skip = !hasPython && "python3 tidak ada";

// Baca sinar_service tanpa Odoo: manifest, kelas Python di models/, wizard/, controllers/ (atribut, field, method
// dengan decorator, panggilan, dan source), record XML (juga di dalam <data>), dan baris CSV ACL.
const PARSE = `
import ast, csv, json, sys, pathlib
import xml.etree.ElementTree as ET
addon = pathlib.Path(sys.argv[1])
def lit(x):
    try: return ast.literal_eval(x)
    except Exception: return "<expr>"
manifest = ast.literal_eval((addon / "__manifest__.py").read_text())
classes = []
for folder in ("models", "wizard", "controllers"):
    for f in sorted((addon / folder).glob("*.py")):
        src = f.read_text()
        for node in ast.parse(src).body:
            if not isinstance(node, ast.ClassDef):
                continue
            attrs, flds, methods = {}, {}, {}
            for st in node.body:
                if isinstance(st, ast.FunctionDef):
                    methods[st.name] = {
                        "args": [a.arg for a in st.args.args],
                        "decorators": [ast.unparse(d) for d in st.decorator_list],
                        "calls": [ast.unparse(n.func) for n in ast.walk(st) if isinstance(n, ast.Call)],
                        "src": ast.get_source_segment(src, st),
                    }
                elif isinstance(st, ast.Assign) and len(st.targets) == 1 and isinstance(st.targets[0], ast.Name):
                    name, v = st.targets[0].id, st.value
                    if isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "fields":
                        flds[name] = {"type": v.func.attr, "args": [lit(a) for a in v.args],
                                      "kwargs": {k.arg: (lit(k.value) if not isinstance(k.value, ast.Lambda) else ast.unparse(k.value)) for k in v.keywords}}
                    elif name.startswith("_"):
                        attrs[name] = lit(v)
            attrs.update(fields=flds, methods=methods, folder=folder, file=f.name, cls=node.name,
                         bases=[ast.unparse(b) for b in node.bases])
            classes.append(attrs)
data = []
for kind in ("data", "demo"):
    for rel in manifest.get(kind, []):
        p = addon / rel
        entry = {"kind": kind, "file": rel, "exists": p.exists()}
        if p.exists() and rel.endswith(".xml"):
            root = ET.parse(p).getroot()
            entry["noupdate"] = root.get("noupdate")
            recs = []
            for el in root.iter("record"):
                fields_ = {}
                for fld in el.findall("field"):
                    if fld.get("type") == "xml":
                        fields_[fld.get("name")] = "".join(ET.tostring(c, encoding="unicode") for c in fld)
                    else:
                        fields_[fld.get("name")] = fld.get("ref") or fld.get("eval") or (fld.text or "").strip()
                recs.append({"id": el.get("id"), "model": el.get("model"), "fields": fields_})
            entry["records"] = recs
        elif p.exists() and rel.endswith(".csv"):
            entry["rows"] = list(csv.DictReader(p.open()))
        data.append(entry)
print(json.dumps({"manifest": manifest, "classes": classes, "data": data}))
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
const cls = name => {
  const c = addon().classes.find(x => x._name === name);
  assert.ok(c, `kelas _name = '${name}' belum ada`);
  return c;
};
const records = () => addon().data.flatMap(d => (d.records || []).map(r => ({ ...r, file: d.file, kind: d.kind, noupdate: d.noupdate })));
const rec = id => {
  const r = records().find(x => x.id === id);
  assert.ok(r, `record ${id} belum ada`);
  return r;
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
const REQ = "sinar.service.request";
const WIZ = "sinar.service.close.wizard";

// Spec, struktur lab: snapshot berisi semua addon pada akhir modul. Kustomisasi Sales/Inventory tidak berubah.
test("m09-workflow holds sinar_sale and sinar_stock unchanged from m08, the updated sinar_service, and the RPC clients", () => {
  assert.deepEqual(fs.readdirSync(SNAP).filter(f => !f.startsWith(".")).sort(), ["klien", "sinar_sale", "sinar_service", "sinar_stock"]);
  ["sinar_sale", "sinar_stock"].forEach(a => {
    const m08 = path.join(LAB, "m08-kustomisasi", a);
    const m09 = path.join(SNAP, a);
    assert.deepEqual(files(m09), files(m08), `${a} m09 = salinan m08`);
    files(m08).forEach(f => assert.equal(fs.readFileSync(path.join(m09, f), "utf8"), fs.readFileSync(path.join(m08, f), "utf8"), `${a}/${f} berubah`));
  });
  const init = fs.readFileSync(path.join(ADDON, "__init__.py"), "utf8");
  ["controllers", "models", "wizard"].forEach(p => assert.match(init, new RegExp(`^from \\. import .*\\b${p}\\b`, "m"), `__init__.py belum mengimpor ${p}`));
  ["models", "wizard", "controllers"].forEach(dir => {
    const sub = fs.readFileSync(path.join(ADDON, dir, "__init__.py"), "utf8");
    fs.readdirSync(path.join(ADDON, dir)).filter(f => f.endsWith(".py") && f !== "__init__.py")
      .forEach(f => assert.match(sub, new RegExp(`^from \\. import ${f.slice(0, -3)}$`, "m"), `${dir}/__init__.py belum mengimpor ${f}`));
  });
});

// Lesson 0036/0037: mail masuk depends; urutan data: group → ACL → data (sequence, cron) → wizard → view → menu.
test("manifest: version bump, depends on mail, data in load order, demo file separate", { skip }, () => {
  const m = addon().manifest;
  assert.equal(m.version, "19.0.1.5.0");
  assert.deepEqual([...m.depends].sort(), ["base", "mail", "product"]);
  const d = m.data;
  const at = f => { const i = d.indexOf(f); assert.ok(i >= 0, `data belum memuat ${f}`); return i; };
  assert.ok(at("security/sinar_service_security.xml") < at("security/ir.model.access.csv"));
  assert.ok(at("security/ir.model.access.csv") < at("data/ir_sequence_data.xml"));
  assert.ok(at("data/ir_cron_data.xml") > at("security/ir.model.access.csv"));
  // Tombol form memakai %(sinar_service.sinar_service_close_wizard_action)d: action harus dimuat lebih dulu.
  assert.ok(at("wizard/service_close_wizard_views.xml") < at("views/service_request_views.xml"));
  assert.equal(d[d.length - 1], "views/sinar_service_menus.xml");
  assert.deepEqual(m.demo, ["demo/sinar_service_demo.xml"]);
  addon().data.forEach(x => assert.ok(x.exists, `${x.file} ada di manifest tapi file-nya tidak ada`));
});

// Lesson 0035: wizard = TransientModel, ACL tetap wajib, request dibaca dari active_ids, aksi mengembalikan penutup.
test("close wizard: TransientModel with ACL, defaults from active_ids, closes through a private request method", { skip }, () => {
  const w = cls(WIZ);
  assert.equal(w.folder, "wizard");
  assert.deepEqual(w.bases, ["models.TransientModel"]);
  assert.equal(w.fields.request_ids.type, "Many2many");
  assert.equal(w.fields.request_ids.args[0], REQ);
  assert.match(w.fields.request_ids.kwargs.default, /context\.get\('active_ids'\)/);
  assert.equal(w.fields.resolution.kwargs.required, true);
  const close = w.methods.action_close;
  assert.ok(close, "wizard butuh method publik action_close (tombol type=object)");
  assert.deepEqual(close.args, ["self"]);
  assert.ok(close.calls.includes("self.ensure_one"));
  assert.match(close.src, /'type': 'ir\.actions\.act_window_close'/);
  const helper = close.calls.find(c => /^self\.request_ids\._\w+$/.test(c));
  assert.ok(helper, "wizard memanggil method privat permintaan, bukan menulis field permintaan langsung");
  const name = helper.split(".").pop();
  const m = cls(REQ).methods[name];
  assert.ok(m, `${REQ}.${name} belum ada`);
  assert.ok(m.calls.includes("self.action_done"), `${name}: lewat action_done (cek akses + teknisi)`);
  assert.ok(m.calls.some(c => /\.message_post$/.test(c)), `${name}: catat di chatter`);
  const acl = addon().data.find(x => x.file === "security/ir.model.access.csv").rows;
  ["technician", "manager"].forEach(g => assert.ok(acl.some(r => r["model_id:id"] === "model_sinar_service_close_wizard"
    && r["group_id:id"] === `group_sinar_service_${g}` && r.perm_create === "1"), `ACL wizard untuk ${g}`));
});

test("wizard action opens in a dialog, is bound to the list Action menu, and the form button calls it by xmlid", { skip }, () => {
  const a = rec("sinar_service_close_wizard_action");
  assert.equal(a.model, "ir.actions.act_window");
  assert.equal(a.fields.res_model, WIZ);
  assert.equal(a.fields.target, "new");
  assert.equal(a.fields.view_mode, "form");
  assert.equal(a.fields.binding_model_id, "model_sinar_service_request");
  assert.equal(a.fields.binding_view_types, "list");
  const view = rec("sinar_service_close_wizard_view_form").fields.arch;
  assert.match(view, /<footer>[\s\S]*name="action_close" type="object"[\s\S]*special="cancel"[\s\S]*<\/footer>/);
  const form = rec("sinar_service_request_view_form").fields.arch;
  assert.match(form, /name="%\(sinar_service\.sinar_service_close_wizard_action\)d" type="action"/);
  assert.doesNotMatch(form, /name="action_done"/, "tombol Selesai diganti wizard tutup servis");
});

// Lesson 0036: sequence dan cron di file data noupdate; kode create memakai kode sequence yang sama.
test("sequence: noupdate data record, used by create() through next_by_code with the record company", { skip }, () => {
  const s = rec("seq_sinar_service_request");
  assert.equal(s.model, "ir.sequence");
  assert.equal(s.noupdate, "1", "nomor berjalan tidak boleh di-reset oleh -u");
  assert.equal(s.fields.code, REQ);
  assert.match(s.fields.prefix, /^SRV\/%\(year\)s\/$/);
  assert.equal(s.fields.padding, "5");
  const create = cls(REQ).methods.create.src;
  assert.match(create, /self\.env\['ir\.sequence'\]\.with_company\(vals\.get\('company_id'\)\)\.next_by_code\(\s*'sinar\.service\.request'\)/);
  assert.ok(create.indexOf("next_by_code") < create.indexOf("super().create"), "nomor diisi sebelum super(), di dict nilai");
  assert.doesNotMatch(create, /SRV\/%05d/, "nomor sementara dari id sudah diganti");
});

test("cron: noupdate ir.cron calls a private batch method that schedules activities and reports progress", { skip }, () => {
  const c = rec("ir_cron_sinar_service_warranty_reminder");
  assert.equal(c.model, "ir.cron");
  assert.equal(c.noupdate, "1");
  assert.equal(c.fields.model_id, "model_sinar_service_request");
  assert.equal(c.fields.state, "code");
  assert.equal(c.fields.user_id, "base.user_root");
  assert.equal(c.fields.interval_type, "days");
  const name = (c.fields.code.match(/^model\.(_\w+)\(\)$/) || [])[1];
  assert.ok(name, "code = model._method() (method privat)");
  const m = cls(REQ).methods[name];
  assert.ok(m, `${REQ}.${name} belum ada`);
  assert.ok(m.decorators.includes("api.model"));
  assert.ok(m.args.includes("batch_size"), "batch dibatasi (docs: satu batch beberapa detik)");
  assert.match(m.src, /\.search\([^)]*limit=batch_size\)/);
  assert.match(m.src, /activity_schedule\(\s*'mail\.mail_activity_data_todo'/);
  assert.match(m.src, /self\.env\['ir\.cron'\]\._commit_progress\(len\(\w+\), remaining=/);
  assert.match(m.src, /warranty_reminder_date/, "tandai yang sudah diingatkan supaya batch berikutnya tidak mengulang");
  assert.equal(cls(REQ).fields.warranty_reminder_date.kwargs.copy, false);
});

test("demo data is a separate noupdate file that references only addons in depends", { skip }, () => {
  const demo = addon().data.filter(x => x.kind === "demo");
  assert.equal(demo.length, 1);
  assert.equal(demo[0].noupdate, "1", "demo dimuat noupdate oleh loader; tulis eksplisit supaya jelas");
  // xmlid berbentuk modul.nama harus milik addon ini atau addon di depends (data demo product dimuat lebih dulu).
  demo[0].records.forEach(r => Object.entries(r.fields).forEach(([f, v]) => {
    const m = typeof v === "string" && v.match(/^(\w+)\.\w+$/);
    if (m) assert.ok(["base", "product", "sinar_service"].includes(m[1]), `demo ${r.id}.${f}: ${v} di luar depends`);
  }));
  assert.ok(demo[0].records.some(r => r.model === REQ), "demo memuat minimal satu permintaan servis");
});

// Lesson 0037: mixin mail, tracking, post access read (teknisi hanya punya ACL baca), chatter di form.
test("sinar.service.request inherits mail.thread and mail.activity.mixin, tracks key fields, lets readers post", { skip }, () => {
  const r = cls(REQ);
  assert.deepEqual(r._inherit, ["mail.thread", "mail.activity.mixin"]);
  ["state", "user_id", "partner_id", "priority"].forEach(f => assert.equal(r.fields[f].kwargs.tracking, true, `${f}: tracking=True`));
  assert.equal(r._mail_post_access, "read");
  assert.equal(r.fields.resolution.type, "Text");
  const form = rec("sinar_service_request_view_form").fields.arch;
  assert.match(form, /<\/sheet>\s*<chatter\s*\/>\s*<\/form>/, "chatter sesudah sheet");
});

// Lesson 0038: dua route, satu publik (sudo dengan dua kunci) dan satu jsonrpc untuk user login (tanpa sudo).
test("controller: public http status route needs number and serial; jsonrpc summary runs with the user's rights", { skip }, () => {
  const ctrl = addon().classes.find(c => c.folder === "controllers");
  assert.ok(ctrl, "controllers/ belum punya kelas");
  assert.deepEqual(ctrl.bases, ["http.Controller"]);
  const routes = Object.values(ctrl.methods).filter(m => m.decorators.some(d => d.startsWith("http.route(")));
  assert.equal(routes.length, 2);
  const pub = routes.find(m => m.decorators.some(d => /auth='public'/.test(d)));
  const usr = routes.find(m => m.decorators.some(d => /auth='user'/.test(d)));
  assert.ok(pub && usr);
  assert.match(pub.decorators.join(), /type='http'/);
  assert.match(pub.decorators.join(), /methods=\['GET'\]/, "GET: tidak butuh token CSRF dan tidak mengubah data");
  assert.match(pub.src, /\.sudo\(\)\.search\(/);
  assert.match(pub.src, /\('name', '=', number\)[\s\S]*\('serial_number', '=', serial\)/, "dua kunci: nomor dan nomor seri");
  assert.match(pub.src, /limit=1/);
  assert.match(pub.src, /request\.make_json_response\(/);
  assert.doesNotMatch(pub.src, /'(partner_id|cost|labor_cost|manager_note|description)'/, "endpoint publik tidak membocorkan data pelanggan/biaya");
  assert.match(usr.decorators.join(), /type='jsonrpc'/);
  assert.doesNotMatch(usr.src, /sudo\(\)/, "jsonrpc user: ACL dan record rule user berlaku");
  assert.match(usr.src, /_read_group\(/);
});

test("RPC clients: XML-RPC and JSON-2 scripts read credentials from the environment and call one method per step", () => {
  const x = fs.readFileSync(path.join(SNAP, "klien", "status_servis_xmlrpc.py"), "utf8");
  ["import xmlrpc.client", "/xmlrpc/2/common", "/xmlrpc/2/object", ".authenticate(", ".execute_kw(", "search_read", "os.environ"]
    .forEach(k => assert.ok(x.includes(k), `xmlrpc: ${k}`));
  const j = fs.readFileSync(path.join(SNAP, "klien", "status_servis_json2.py"), "utf8");
  ["urllib.request", "/json/2/", "bearer", "X-Odoo-Database", "search_read", "os.environ"].forEach(k => assert.ok(j.includes(k), `json2: ${k}`));
  [x, j].forEach(s => assert.doesNotMatch(s, /(password|api_key|API_KEY)\s*=\s*['"][^'"]+['"]/i, "jangan menulis rahasia di skrip"));
  assert.ok(fs.existsSync(path.join(SNAP, "klien", "README.md")));
});

// Lesson-lesson modul ini.
test("0034 now links forward to 0035", () => {
  const html = od.readLesson("0034");
  const nav = (html.match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, new RegExp(`<a href="${LESSONS["0035"].file}" rel="next">`));
  assert.doesNotMatch(html, /0035 · Wizard dengan TransientModel \(segera\)/);
});

test("0038 marks 0039 as coming soon in the nav", () => {
  const nav = (od.readLesson("0038").match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, /<span class="disabled">0039 · [^<]+\(segera\) →<\/span>/);
});

const cites = (n, quote, file) => assert.match(od.readLesson(n),
  new RegExp(`${quote}[\\s\\S]{0,600}<sup class="cite"><a href="https://github\\.com/odoo/${file}#L\\d+`),
  `${n}: "${quote}" butuh sitasi ke ${file}`);

test("modul Workflow quotes 19.0 docstrings and docs with cites", () => {
  cites("0035", "temporarily\\s+persistent", "odoo/blob/19\\.0/odoo/orm/models_transient\\.py");
  cites("0036", "You should not call cron functions directly", "documentation/blob/19\\.0/content/developer/reference/backend/actions\\.rst");
  cites("0036", "next_by_code", "odoo/blob/19\\.0/odoo/addons/base/models/ir_sequence\\.py");
  cites("0037", "allowing people with read access to discuss", "odoo/blob/19\\.0/addons/mail/models/mail_thread\\.py");
  cites("0038", "scheduled for removal in Odoo 22", "(odoo/blob/19\\.0/addons/rpc/controllers/__init__\\.py|documentation/blob/19\\.0/content/developer/reference/external_rpc_api\\.rst)");
});

test("module lessons link the m09 files they discuss", () => {
  const has = (n, f) => assert.ok(od.readLesson(n).includes(`href="../lab/m09-workflow/${f}"`), `${n} belum menautkan ${f}`);
  has("0035", "sinar_service/wizard/service_close_wizard.py");
  has("0035", "sinar_service/wizard/service_close_wizard_views.xml");
  has("0036", "sinar_service/data/ir_sequence_data.xml");
  has("0036", "sinar_service/data/ir_cron_data.xml");
  has("0036", "sinar_service/demo/sinar_service_demo.xml");
  has("0037", "sinar_service/models/service_request.py");
  has("0038", "sinar_service/controllers/main.py");
  has("0038", "klien/status_servis_xmlrpc.py");
  has("0038", "klien/status_servis_json2.py");
});
