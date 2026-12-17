// Run from repo root: node --test
// Track Odoo, modul Report & testing (0039–0041): QWeb PDF report + extend report standar, test TransactionCase/Form
// + tagged + perintah menjalankan test di container, debugging & profiling (log SQL, profiler, N+1, prefetch).
// Snapshot odoo/lab/m10-report-testing/ = salinan m09 (sinar_stock dan klien/ tidak berubah) + report tanda terima
// servis dan test di sinar_service, report sales order turunan dan test di sinar_sale, plus latihan/ (kode N+1).
// Odoo tidak dijalankan (test addon ditulis, tidak dijalankan): Python dibaca dengan ast dan XML dengan ElementTree
// (tanpa import odoo), lalu dicocokkan dengan API 19.0 yang dicek ke source saat menulis (tiket 11) dan disitasi di
// lesson. Aturan umum diuji track.test.js; pemeriksaan bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");
const { od, moduleTests } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Report & testing";
const GLOSSARY_SECTION = "## Report & testing";
const PREFIX = "rt-";
const LESSONS = {
  "0039": { file: "0039-qweb-pdf-report.html", topics: ["rt-qweb-report", "rt-report-inherit"] },
  "0040": { file: "0040-transactioncase-dan-form.html", topics: ["rt-transaction-case", "rt-run-tests"] },
  "0041": { file: "0041-debugging-dan-profiling.html", topics: ["rt-sql-log-profiler", "rt-n-plus-one"] },
};
// 0039 datang dari 0038 (modul Workflow & integrasi); 0041 lanjut ke Review 5 (0042).
const PREV_FILE = "0038-controller-dan-rpc-eksternal.html";
const NEXT_FILE = "0042-review-kustomisasi-workflow.html";
// Kata kunci dicari di HTML mentah, jadi tag XML ditulis ter-escape (&lt;template).
const KEYWORDS = {
  "0039": ["ir.actions.report", "report_name", "qweb-pdf", "print_report_name", "binding_model_id", "group_ids",
    "web.html_container", "web.external_layout", 'class="page"', "docs", "t-field", "t-out", "t-options", "t-lang",
    "t-raw", "wkhtmltopdf", "_get_report_values", "AbstractModel", "&lt;template", "inherit_id",
    "sale.report_saleorder_document", "informations", "report.url", "/report/html/", "auth='user'"],
  "0040": ["TransactionCase", "setUpClass", "savepoint", "Form", "save()", "line_ids.new()", "assertRaises",
    "ValidationError", "IntegrityError", "mute_logger", "@tagged", "at_install", "post_install", "-at_install",
    "standard", "--test-tags", "--test-enable", "--stop-after-init", "/sinar_service", "TestSaleCommon",
    "new_test_user", "with_user", "tests/__init__.py", "test_", "Starting post tests", "when loading database"],
  "0041": ["--log-sql", "odoo.sql_db", "--log-handler", "sql_log_count", "Profiler", "collectors", "assertQueryCount",
    "N+1", "prefetch", "_read_group", "search_count", "browse", "mapped", "PREFETCH_MAX", "with_prefetch", "fetch",
    "create", "_logger", "speedscope"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const LAB = path.join(ROOT, "odoo", "lab");
const SNAP = path.join(LAB, "m10-report-testing");
const PREV = path.join(LAB, "m09-workflow");
const hasPython = !spawnSync("python3", ["--version"]).error;
const skip = !hasPython && "python3 tidak ada";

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
const read = (...p) => fs.readFileSync(path.join(...p), "utf8");

// Spec, struktur lab: snapshot berisi semua addon pada akhir modul (m10 dimulai sebagai salinan m09).
test("m10-report-testing holds every m09 addon; sinar_stock and klien/ are unchanged", () => {
  assert.deepEqual(fs.readdirSync(SNAP).filter(f => !f.startsWith(".")).sort(),
    ["klien", "latihan", "sinar_sale", "sinar_service", "sinar_stock"]);
  ["sinar_stock", "klien"].forEach(a => {
    assert.deepEqual(files(path.join(SNAP, a)), files(path.join(PREV, a)), `${a} m10 = salinan m09`);
    files(path.join(PREV, a)).forEach(f => assert.equal(read(SNAP, a, f), read(PREV, a, f), `${a}/${f} berubah`));
  });
  // Addon yang diubah tetap memuat semua file m09 (hanya bertambah atau diubah, tidak ada yang hilang).
  ["sinar_service", "sinar_sale"].forEach(a => files(path.join(PREV, a)).forEach(f =>
    assert.ok(fs.existsSync(path.join(SNAP, a, f)), `${a}/${f} hilang dari m10`)));
});

// Baca addon tanpa Odoo: manifest, kelas Python di semua folder (atribut, field, method dengan decorator, panggilan,
// dan source; test juga), record dan <template> XML (arch sebagai string), dan file data yang hilang.
const PARSE = `
import ast, json, sys, pathlib
import xml.etree.ElementTree as ET
addon = pathlib.Path(sys.argv[1])
def lit(x):
    try: return ast.literal_eval(x)
    except Exception: return "<expr>"
manifest = ast.literal_eval((addon / "__manifest__.py").read_text())
classes = []
for f in sorted(addon.rglob("*.py")):
    if f.name == "__manifest__.py":
        continue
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
                    "loops": [ast.unparse(n) for n in ast.walk(st) if isinstance(n, (ast.For, ast.comprehension))],
                    "src": ast.get_source_segment(src, st),
                }
            elif isinstance(st, ast.Assign) and len(st.targets) == 1 and isinstance(st.targets[0], ast.Name):
                name, v = st.targets[0].id, st.value
                if isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "fields":
                    flds[name] = {"type": v.func.attr, "args": [lit(a) for a in v.args],
                                  "kwargs": {k.arg: lit(k.value) for k in v.keywords}}
                elif name.startswith("_"):
                    attrs[name] = lit(v)
        attrs.update(fields=flds, methods=methods, file=str(f.relative_to(addon)), cls=node.name,
                     bases=[ast.unparse(b) for b in node.bases],
                     decorators=[ast.unparse(d) for d in node.decorator_list])
        classes.append(attrs)
data = []
for kind in ("data", "demo"):
    for rel in manifest.get(kind, []):
        p = addon / rel
        entry = {"kind": kind, "file": rel, "exists": p.exists()}
        if p.exists() and rel.endswith(".xml"):
            root = ET.parse(p).getroot()
            recs, tpls = [], []
            for el in root.iter("record"):
                fields_ = {}
                for fld in el.findall("field"):
                    fields_[fld.get("name")] = fld.get("ref") or fld.get("eval") or (fld.text or "").strip()
                recs.append({"id": el.get("id"), "model": el.get("model"), "fields": fields_})
            for el in root.iter("template"):
                tpls.append({"id": el.get("id"), "inherit_id": el.get("inherit_id"),
                             "arch": "".join(ET.tostring(c, encoding="unicode") for c in el)})
            entry.update(records=recs, templates=tpls)
        data.append(entry)
tests_init = addon / "tests" / "__init__.py"
print(json.dumps({"manifest": manifest, "classes": classes, "data": data,
                  "tests_init": tests_init.read_text() if tests_init.exists() else None}))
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
const cls = (a, pred, label) => {
  const c = addon(a).classes.find(pred);
  assert.ok(c, `${a}: kelas ${label} belum ada`);
  return c;
};
const byName = (a, name) => cls(a, x => x._name === name || x._inherit === name, name);
const records = a => addon(a).data.flatMap(d => (d.records || []).map(r => ({ ...r, file: d.file })));
// ElementTree menulis tanda kutip di dalam atribut sebagai &quot;; dikembalikan supaya regex bisa membaca t-options.
const templates = a => addon(a).data.flatMap(d => (d.templates || []).map(t => ({ ...t, arch: t.arch.replace(/&quot;/g, '"'), file: d.file })));
const rec = (a, id) => { const r = records(a).find(x => x.id === id); assert.ok(r, `${a}: record ${id} belum ada`); return r; };
const tpl = (a, id) => { const t = templates(a).find(x => x.id === id); assert.ok(t, `${a}: template ${id} belum ada`); return t; };
const REQ = "sinar.service.request";

// Lesson 0039: report action + dua template (utama dan dokumen yang diterjemahkan ke bahasa pelanggan).
test("sinar_service: manifest bump loads the report files after security and before the menus", { skip }, () => {
  const m = addon("sinar_service").manifest;
  assert.equal(m.version, "19.0.1.6.0");
  const d = m.data;
  const at = f => { const i = d.indexOf(f); assert.ok(i >= 0, `data belum memuat ${f}`); return i; };
  assert.ok(at("report/service_request_reports.xml") > at("security/ir.model.access.csv"));
  assert.ok(at("report/service_request_templates.xml") > at("security/ir.model.access.csv"));
  assert.equal(d[d.length - 1], "views/sinar_service_menus.xml");
  addon("sinar_service").data.forEach(x => assert.ok(x.exists, `${x.file} ada di manifest tapi file-nya tidak ada`));
});

test("sinar_service: ir.actions.report prints the receipt template from the Print menu with a readable file name", { skip }, () => {
  const a = rec("sinar_service", "action_report_service_receipt");
  assert.equal(a.model, "ir.actions.report");
  assert.equal(a.fields.model, REQ);
  assert.equal(a.fields.report_type, "qweb-pdf");
  assert.equal(a.fields.report_name, "sinar_service.report_service_receipt");
  assert.equal(a.fields.report_file, "sinar_service.report_service_receipt");
  assert.equal(a.fields.binding_model_id, "model_sinar_service_request");
  assert.equal(a.fields.binding_type, "report");
  assert.match(a.fields.print_report_name, /object\.name/);
});

test("sinar_service: receipt templates follow html_container → t-lang document → external_layout → div.page", { skip }, () => {
  const main = tpl("sinar_service", "report_service_receipt").arch;
  assert.match(main, /t-call="web\.html_container"[\s\S]*t-foreach="docs" t-as="doc"[\s\S]*t-call="sinar_service\.report_service_receipt_document" t-lang="doc\.partner_id\.lang"/);
  const doc = tpl("sinar_service", "report_service_receipt_document").arch;
  assert.match(doc, /^<t t-call="web\.external_layout">/);
  assert.match(doc, /doc\.with_context\(lang=doc\.partner_id\.lang\)/);
  assert.match(doc, /<div class="page">/);
  ["name", "partner_id", "product_id", "serial_number", "date_request", "subject", "warranty_end", "cost"]
    .forEach(f => assert.match(doc, new RegExp(`t-field="doc\\.${f}"`), `tanda terima belum mencetak ${f}`));
  assert.match(doc, /t-if="doc\.under_warranty"/);
  assert.match(doc, /t-foreach="doc\.line_ids" t-as="line"/);
  assert.match(doc, /"widget": "monetary", "display_currency": doc\.company_id\.currency_id/);
  assert.match(doc, /unit_history\.get\(doc\.id\)/, "riwayat unit dari nilai report, bukan query per dokumen");
  assert.doesNotMatch(doc, /manager_note/, "field ber-groups tidak dicetak: user tanpa grup kena AccessError");
  assert.doesNotMatch(doc, /t-raw|search_count|\.search\(/, "tanpa t-raw dan tanpa query di template");
});

// Lesson 0039 (custom report) + 0041 (N+1): nilai tambahan dihitung sekali untuk semua dokumen.
test("sinar_service: report.<report_name> model supplies docs plus unit history computed in one _read_group", { skip }, () => {
  const r = cls("sinar_service", x => x._name === "report.sinar_service.report_service_receipt", "report.sinar_service.report_service_receipt");
  assert.equal(r.file, "report/service_receipt.py");
  assert.deepEqual(r.bases, ["models.AbstractModel"]);
  const values = r.methods._get_report_values;
  assert.ok(values, "_get_report_values belum ada");
  assert.deepEqual(values.args, ["self", "docids", "data"]);
  ["'doc_ids'", "'doc_model'", "'docs'", "'unit_history'"].forEach(k => assert.ok(values.src.includes(k), `nilai report belum memuat ${k}`));
  assert.ok(values.calls.some(c => /\._get_unit_history_counts$/.test(c)));
  const m = byName("sinar_service", REQ).methods._get_unit_history_counts;
  assert.ok(m, `${REQ}._get_unit_history_counts belum ada`);
  assert.ok(m.calls.some(c => /\._read_group$/.test(c)), "satu _read_group untuk semua record");
  assert.ok(!m.calls.some(c => /\.(search|search_count|browse)$/.test(c)), "tanpa search/browse per record");
});

// Lesson 0039: extend report standar. Anchor dicek ke source 19.0 saat menulis (test tidak boleh mengakses jaringan):
// addons/sale/report/ir_actions_report_templates.xml, template report_saleorder_document, <div class="row mb-4"
// id="informations"> (L55). Pola: addons/sale_stock/report/sale_order_report_templates.xml (inherit_id + xpath).
test("sinar_sale: inherits sale.report_saleorder_document to print the project name inside the informations row", { skip }, () => {
  const m = addon("sinar_sale").manifest;
  assert.equal(m.version, "19.0.1.1.0");
  assert.ok(m.data.includes("report/sale_order_report_templates.xml"));
  addon("sinar_sale").data.forEach(x => assert.ok(x.exists, `${x.file} ada di manifest tapi file-nya tidak ada`));
  const t = tpl("sinar_sale", "report_saleorder_document_inherit_sinar_sale");
  assert.equal(t.inherit_id, "sale.report_saleorder_document");
  assert.match(t.arch, /^<xpath expr="\/\/div\[@id='informations'\]" position="inside">/);
  assert.match(t.arch, /t-if="doc\.sinar_project_name"/);
  assert.match(t.arch, /t-field="doc\.sinar_project_name"/);
  assert.match(t.arch, /name="informations_sinar_project"/, "elemen baru diberi name supaya bisa di-xpath addon lain");
});

// Lesson 0040: test addon (ditulis, tidak dijalankan). Docs 19.0 testing.rst: subpaket tests/, modul test_*.py yang
// diimpor dari tests/__init__.py (yang tidak diimpor tidak dijalankan), method test_*.
const testClasses = a => addon(a).classes.filter(c => c.file.startsWith("tests/"));
const testMethods = c => Object.entries(c.methods).filter(([n]) => n.startsWith("test_"));
const allSrc = c => Object.values(c.methods).map(m => m.src).join("\n");

test("both addons: tests/ package imports every test_*.py and is not listed in the manifest", { skip }, () => {
  ["sinar_service", "sinar_sale"].forEach(a => {
    const dir = path.join(SNAP, a, "tests");
    const mods = fs.readdirSync(dir).filter(f => /^test_\w+\.py$/.test(f)).map(f => f.slice(0, -3));
    assert.ok(mods.length >= 1, `${a}: belum ada tests/test_*.py`);
    mods.forEach(m => assert.match(addon(a).tests_init, new RegExp(`^from \\. import ${m}$`, "m"), `${a}: tests/__init__.py belum mengimpor ${m}`));
    const man = addon(a).manifest;
    assert.ok(![...(man.data || []), ...(man.demo || [])].some(f => f.startsWith("tests/")), `${a}: tests/ tidak masuk manifest`);
    assert.doesNotMatch(read(SNAP, a, "__init__.py"), /^from \. import .*\btests\b/m, `${a}: __init__.py tidak mengimpor tests`);
    testClasses(a).forEach(c => {
      assert.ok(testMethods(c).length >= 1, `${a}/${c.file}: ${c.cls} tanpa method test_*`);
      assert.doesNotMatch(allSrc(c), /\.commit\(\)|\.rollback\(\)/, `${a}/${c.file}: test tidak boleh commit/rollback`);
    });
  });
});

// Logic modul 4 (compute, inverse, constraint, override create, ondelete) lewat TransactionCase, dan lewat Form
// (onchange/compute di form, required dari view, baris One2many). Plus report (0039) dan jumlah query (0041).
test("sinar_service tests: TransactionCase covers the module 4 logic, Form drives the form view", { skip }, () => {
  const tc = testClasses("sinar_service").find(c => c.bases.includes("TransactionCase"));
  assert.ok(tc, "butuh kelas turunan TransactionCase");
  assert.equal(tc.file, "tests/test_service_request.py");
  const setup = tc.methods.setUpClass;
  assert.ok(setup && setup.decorators.includes("classmethod"), "data bersama di setUpClass (@classmethod)");
  assert.match(setup.src, /super\(\)\.setUpClass\(\)/);
  const src = read(SNAP, "sinar_service", "tests", "test_service_request.py");
  assert.match(src, /^from odoo\.tests import .*\bForm\b.*\bTransactionCase\b/m);
  const body = allSrc(tc);
  [
    [/\.cost\b/, "compute biaya (_compute_cost)"],
    [/\.sla_days\b/, "inverse tenggat (_inverse_date_deadline)"],
    [/\.warranty_end\b/, "compute garansi (_compute_warranty_end)"],
    [/assertRaises\(ValidationError\)/, "@api.constrains → ValidationError"],
    [/assertRaises\(IntegrityError\)/, "models.Constraint → IntegrityError dari PostgreSQL"],
    [/mute_logger\('odoo\.sql_db'\)/, "redam log 'bad query' saat constraint SQL dilanggar"],
    [/assertRaises\(UserError\)/, "@api.ondelete / aturan proses → UserError"],
    [/serial_number/, "override create menormalkan nomor seri"],
    [/assertRegex\([^)]*SRV/, "nomor dari ir.sequence"],
    [/Form\(self\.env\['sinar\.service\.request'\]\)/, "Form dalam mode create"],
    [/\.line_ids\.new\(\)/, "baris One2many lewat sub-form"],
    [/assertRaises\(AssertionError\)/, "Form.save menolak field required dari view"],
    [/_render_qweb_html\(\s*'sinar_service\.action_report_service_receipt'/, "render report (fallback HTML di mode test)"],
    [/sql_log_count/, "jumlah query tidak bertambah dengan jumlah record (N+1)"],
  ].forEach(([re, what]) => assert.match(body, re, `test sinar_service belum menguji ${what}`));
  assert.ok(testMethods(tc).length >= 8, "minimal 8 method test");
});

// Logic modul 8 (override action_confirm/_action_confirm/_prepare_invoice/_get_invoice_grouping_keys) dan report
// turunan. TestSaleCommon menyiapkan company + chart of accounts dan user penjual tanpa grup Servis.
test("sinar_sale tests: post_install TestSaleCommon case covers the module 8 overrides and the inherited report", { skip }, () => {
  const tc = testClasses("sinar_sale").find(c => c.bases.includes("TestSaleCommon"));
  assert.ok(tc, "butuh kelas turunan TestSaleCommon");
  assert.equal(tc.file, "tests/test_sale_order.py");
  assert.deepEqual(tc.decorators, ["tagged('post_install', '-at_install')"]);
  const src = read(SNAP, "sinar_sale", "tests", "test_sale_order.py");
  assert.match(src, /^from odoo\.addons\.sale\.tests\.common import TestSaleCommon$/m);
  assert.match(src, /^from odoo\.tests import tagged$/m);
  const body = allSrc(tc);
  [
    [/assertRaises\(UserError\)[\s\S]*action_confirm\(\)/, "validasi action_confirm sebelum super()"],
    [/\.state, 'draft'/, "pesanan tetap draft setelah validasi gagal"],
    [/sinar_service_request_ids/, "_action_confirm membuat permintaan pemasangan"],
    [/warranty_months/, "masa garansi = maksimum produk"],
    [/has_group\('sinar_service\.group_sinar_service_technician'\)/, "penjual tanpa grup Servis tetap bisa konfirmasi (sudo)"],
    [/_create_invoices\(\)/, "_prepare_invoice + grouping key lewat _create_invoices"],
    [/sinar_project_name/, "nama proyek ke invoice"],
    [/_render_qweb_html\(\s*'sale\.action_report_saleorder'/, "report sales order turunan"],
  ].forEach(([re, what]) => assert.match(body, re, `test sinar_sale belum menguji ${what}`));
  assert.ok(testMethods(tc).length >= 5, "minimal 5 method test");
});

// Lesson 0041: latihan membaca kode untuk menemukan N+1 (bukan addon; potongan A-D + versi perbaikan).
test("latihan/n_plus_one.py: four snippets to diagnose, three fixed versions, and a README", () => {
  const src = read(SNAP, "latihan", "n_plus_one.py");
  ["A", "B", "C", "D"].forEach(k => assert.match(src, new RegExp(`^# Potongan ${k}:`, "m"), `potongan ${k}`));
  assert.match(src, /for partner in partners:\n\s+result\[partner\.id\] = env\['sinar\.service\.request'\]\.search_count\(/, "A: search_count per record");
  assert.match(src, /for partner_id in partner_ids:\n\s+partner = env\['res\.partner'\]\.browse\(partner_id\)/, "B: browse per id");
  assert.match(src, /for label in labels:\n\s+tags \|= env\['sinar\.service\.tag'\]\.create\(/, "C: create per record");
  assert.match(src, /for req in env\['sinar\.service\.request'\]\.search\(/, "D: iterasi hasil search (prefetch, bukan N+1)");
  ["a", "b", "c"].forEach(k => assert.match(src, new RegExp(`^def \\w+_${k}_fixed\\(`, "m"), `versi perbaikan ${k}`));
  assert.match(src, /_read_group\(/);
  assert.ok(fs.existsSync(path.join(SNAP, "latihan", "README.md")));
});

// Lesson-lesson modul ini.
test("0038 now links forward to 0039", () => {
  const html = od.readLesson("0038");
  const nav = (html.match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, new RegExp(`<a href="${LESSONS["0039"].file}" rel="next">`));
  assert.doesNotMatch(html, /\(segera\)/);
});

const cites = (n, quote, file) => assert.match(od.readLesson(n),
  new RegExp(`${quote}[\\s\\S]{0,700}<sup class="cite"><a href="https://github\\.com/odoo/${file}#L\\d+`),
  `${n}: "${quote}" butuh sitasi ke ${file}`);

test("modul Report & testing quotes 19.0 sources with cites", () => {
  cites("0039", "docs</code>, <code>doc_ids</code>, dan <code>doc_model</code>", "documentation/blob/19\\.0/content/developer/reference/backend/reports\\.rst");
  cites("0039", "You need to start Odoo with at least two workers", "odoo/blob/19\\.0/odoo/addons/base/models/ir_actions_report\\.py");
  cites("0039", "report\\.url", "documentation/blob/19\\.0/content/developer/tutorials/backend\\.rst");
});

test("module lessons link the m10 files they discuss", () => {
  const has = (n, f) => assert.ok(od.readLesson(n).includes(`href="../lab/m10-report-testing/${f}"`), `${n} belum menautkan ${f}`);
  has("0039", "sinar_service/report/service_request_reports.xml");
  has("0039", "sinar_service/report/service_request_templates.xml");
  has("0039", "sinar_service/report/service_receipt.py");
  has("0039", "sinar_sale/report/sale_order_report_templates.xml");
});
