// Run from repo root: node --test
// Track Odoo, modul Kasus nyata (0046–0049): satu kasus klien fiktif per lesson dengan format tetap
// permintaan klien → analisis → pilihan desain (alasan menolak alternatif) → solusi → "Di lapangan", dan satu addon
// kecil per kasus di odoo/lab/kasus/<addon>/ beserta test-nya (ditulis, tidak dijalankan). Semua addon kasus hanya
// bergantung pada addon standar, jadi SNAPSHOT=kasus cukup untuk me-mount semuanya (keputusan tiket 13).
// Odoo tidak dijalankan: Python dibaca dengan ast, XML dengan ElementTree, dan isinya dicocokkan dengan perilaku 19.0
// yang dicek ke source saat menulis (tiket 13) dan disitasi di lesson.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");
const { od, moduleTests, labLinks } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Kasus nyata";
const GLOSSARY_SECTION = "## Kasus nyata";
const PREFIX = "kasus-";
const LESSONS = {
  "0046": { file: "0046-kasus-approval-diskon.html", topics: ["kasus-approval-diskon", "kasus-hook-konfirmasi"], addon: "sinar_discount_approval" },
  "0047": { file: "0047-kasus-stok-negatif-per-gudang.html", topics: ["kasus-stok-negatif", "kasus-constraint-quant"], addon: "sinar_stock_no_negative" },
  "0048": { file: "0048-kasus-nomor-dokumen-per-cabang.html", topics: ["kasus-sequence-cabang", "kasus-penomoran-dokumen"], addon: "sinar_branch_sequence" },
  "0049": { file: "0049-kasus-field-wajib-pdf-invoice.html", topics: ["kasus-field-invoice", "kasus-pdf-invoice"], addon: "sinar_invoice_contract" },
};
// 0046 datang dari 0045 (modul Produksi); sesudah 0049 adalah Review 6 (0050).
const PREV_FILE = "0045-owl-asset-dan-patch.html";
const NEXT_FILE = "0050-review-report-testing-produksi.html";
// Kata kunci dicari di HTML mentah.
const KEYWORDS = {
  "0046": ["fiktif", "discount", "_confirmation_error_message", "action_confirm", "_validate_order", "UserError",
    "AccessError", "has_group", "sales_team.group_sale_manager", "activity_schedule", "mail.activity.type",
    "res.company", "@api.depends", "store=True", "write", "selection_add", "groups=", "team_id.user_id",
    "SNAPSHOT=kasus", "-i sinar_discount_approval", "--test-tags"],
  "0047": ["fiktif", "stock.quant", "_update_available_quantity", "_synchronize_quant", "is_storable", "_action_done",
    "button_validate", "_apply_inventory", "do_scrap", "@api.constrains", "ValidationError", "sudo", "warehouse_id",
    "usage", "internal", "compare", "stock_no_negative", "test_enable", "rollback", "lot", "-i sinar_stock_no_negative"],
  "0048": ["fiktif", "ir.sequence", "next_by_code", "with_company", "company_id", "parent_id", "Branches",
    "%(range_year)s", "use_date_range", "padding", "sale.order", "sequence.mixin", "journal", "WH/OUT", "sudo",
    "models.Constraint", "_(\"New\")", "noupdate", "-i sinar_branch_sequence"],
  "0049": ["fiktif", "account.move", "_post", "is_sale_document", "commercial_partner_id", "UserError",
    "account.report_invoice_document", "inherit_id", "//div[@name='reference']", "t-field", "t-if",
    "id=\"informations\"", "invoice_date", "account.account_invoices", "invoice_pdf_report_file", "button_draft",
    "_get_fields_to_detach", "invoice_template_pdf_report_id", "_get_name_invoice_report", "copy=", "_reverse_moves",
    "readonly=\"state != 'draft'\"", "_render_qweb_html", "-i sinar_invoice_contract"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const NUMS = Object.keys(LESSONS);
const KASUS = path.join(ROOT, "odoo", "lab", "kasus");
const hasPython = !spawnSync("python3", ["--version"]).error;
const skip = !hasPython && "python3 tidak ada";
const read = (...p) => fs.readFileSync(path.join(...p), "utf8");
const between = (html, from, to) => {
  const a = html.indexOf(from);
  const b = to ? html.indexOf(to, a + 1) : html.length;
  return a < 0 || b < 0 ? "" : html.slice(a, b);
};

// Spec, modul 12: format permintaan klien → analisis → pilihan desain (dengan alasan menolak alternatif) → solusi →
// "Di lapangan". Kasus fiktif tapi representatif, dan ditandai fiktif.
test("kasus: every lesson follows permintaan → analisis → pilihan desain → solusi → Di lapangan", () => {
  const heads = ["<h2>1. Permintaan klien", "<h2>2. Analisis", "<h2>3. Pilihan desain", "<h2>4. Solusi", "<h2>5. Di lapangan"];
  NUMS.forEach(n => {
    const html = od.readLesson(n);
    const at = heads.map(h => html.indexOf(h));
    at.forEach((i, k) => assert.ok(i > 0, `${n}: butuh ${heads[k]}`));
    assert.deepEqual([...at].sort((a, b) => a - b), at, `${n}: urutan bagian harus ${heads.join(" → ")}`);
    assert.ok(at[4] < html.search(/<section class="exercise">/), `${n}: lima bagian kasus sebelum latihan`);
    assert.match(between(html, heads[0], heads[1]), /fiktif/, `${n}: permintaan klien ditandai fiktif`);
    const design = between(html, heads[2], heads[3]);
    assert.ok((design.match(/<strong>Ditolak:/g) || []).length >= 2, `${n}: pilihan desain menolak >= 2 alternatif dengan alasan`);
    assert.match(design, /<strong>Dipilih:/, `${n}: pilihan desain menyebut yang dipilih`);
    assert.match(between(html, heads[4], '<section class="exercise">'), /<strong>Di lapangan/, `${n}: bagian 5 berisi kotak Di lapangan`);
  });
});

test("kasus: each lesson links its own addon under ../lab/kasus/", () => {
  NUMS.forEach(n => {
    const links = labLinks(od.readLesson(n));
    assert.ok(links.some(l => l.startsWith(`../lab/kasus/${LESSONS[n].addon}/`)), `${n}: tautan ke lab/kasus/${LESSONS[n].addon}/`);
  });
});

// Baca addon tanpa Odoo: manifest, kelas Python di semua folder (field, method dengan decorator/panggilan/source),
// record dan <template> XML (arch sebagai string, tanda kutip dikembalikan), dan tests/__init__.py.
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
                    "decorators": [ast.unparse(d) for d in st.decorator_list],
                    "calls": [ast.unparse(n.func) for n in ast.walk(st) if isinstance(n, ast.Call)],
                    "src": ast.get_source_segment(src, st),
                }
            elif isinstance(st, ast.Assign) and len(st.targets) == 1 and isinstance(st.targets[0], ast.Name):
                name, v = st.targets[0].id, st.value
                if isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "fields":
                    flds[name] = {"type": v.func.attr, "args": [lit(a) for a in v.args],
                                  "kwargs": {k.arg: lit(k.value) for k in v.keywords}}
                elif isinstance(v, ast.Call) and isinstance(v.func, ast.Attribute) and getattr(v.func.value, "id", "") == "models":
                    attrs[name] = {"call": v.func.attr, "args": [lit(a) for a in v.args]}
                elif name.startswith("_"):
                    attrs[name] = lit(v)
        attrs.update(fields=flds, methods=methods, file=str(f.relative_to(addon)), cls=node.name,
                     bases=[ast.unparse(b) for b in node.bases],
                     decorators=[ast.unparse(d) for d in node.decorator_list])
        classes.append(attrs)
data = []
for rel in manifest.get("data", []):
    p = addon / rel
    entry = {"file": rel, "exists": p.exists()}
    if p.exists() and rel.endswith(".xml"):
        root = ET.parse(p).getroot()
        recs, tpls = [], []
        for el in root.iter("record"):
            fields_ = {}
            for fld in el.findall("field"):
                if fld.get("name") == "arch":
                    fields_["arch"] = "".join(ET.tostring(c, encoding="unicode") for c in fld)
                else:
                    fields_[fld.get("name")] = fld.get("ref") or fld.get("eval") or (fld.text or "").strip()
            recs.append({"id": el.get("id"), "model": el.get("model"), "fields": fields_})
        for el in root.iter("template"):
            tpls.append({"id": el.get("id"), "inherit_id": el.get("inherit_id"),
                         "arch": "".join(ET.tostring(c, encoding="unicode") for c in el)})
        entry.update(records=recs, templates=tpls, noupdate=root.get("noupdate"))
    data.append(entry)
tests_init = addon / "tests" / "__init__.py"
tests = sorted(p.name for p in (addon / "tests").glob("test_*.py")) if (addon / "tests").exists() else []
print(json.dumps({"manifest": manifest, "classes": classes, "data": data, "tests": tests,
                  "tests_init": tests_init.read_text() if tests_init.exists() else None}))
`;
const cache = {};
const addon = name => {
  if (!cache[name]) {
    const r = spawnSync("python3", ["-I", "-c", PARSE, path.join(KASUS, name)], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    cache[name] = JSON.parse(r.stdout);
  }
  return cache[name];
};
const byName = (a, name, file) => {
  const c = addon(a).classes.find(x => (x._name === name || x._inherit === name) && (!file || x.file === file));
  assert.ok(c, `${a}: kelas ${name} belum ada`);
  return c;
};
const unquote = s => s.replace(/&quot;/g, '"').replace(/&apos;/g, "'");
const records = a => addon(a).data.flatMap(d => (d.records || []).map(r => ({ ...r, file: d.file, noupdate: d.noupdate })));
const rec = (a, id) => { const r = records(a).find(x => x.id === id); assert.ok(r, `${a}: record ${id} belum ada`); return { ...r, arch: unquote(r.fields.arch || "") }; };
const tpl = (a, id) => {
  const t = addon(a).data.flatMap(d => d.templates || []).find(x => x.id === id);
  assert.ok(t, `${a}: template ${id} belum ada`);
  return { ...t, arch: unquote(t.arch) };
};
const testSrc = a => addon(a).classes.filter(c => c.file.startsWith("tests/"));

// Spec, struktur lab + keputusan tiket 13: satu addon per kasus di kasus/, hanya bergantung pada addon standar
// (tanpa sinar_*), supaya SNAPSHOT=kasus di compose.yaml lab cukup untuk me-mount semuanya.
test("kasus/: one addon per case, each depending only on standard addons", { skip }, () => {
  assert.deepEqual(fs.readdirSync(KASUS).filter(f => !f.startsWith(".")).sort(),
    [...new Set(NUMS.map(n => LESSONS[n].addon))].sort());
  NUMS.forEach(n => {
    const { manifest, data } = addon(LESSONS[n].addon);
    assert.equal(manifest.version, "19.0.1.0.0", `${LESSONS[n].addon}: versi awal`);
    assert.equal(manifest.license, "LGPL-3");
    assert.ok(manifest.depends.length >= 1);
    manifest.depends.forEach(d => assert.doesNotMatch(d, /^sinar_/, `${LESSONS[n].addon}: depends ${d} bukan addon standar`));
    data.forEach(d => assert.ok(d.exists, `${LESSONS[n].addon}: ${d.file} ada di manifest tapi file-nya tidak ada`));
  });
});

// Spec: setiap addon kasus punya file test (ditulis, tidak dijalankan). Pola tiket 11: cek struktur saja.
test("kasus/: every addon has tests imported from tests/__init__.py, without commit or rollback", { skip }, () => {
  NUMS.forEach(n => {
    const a = LESSONS[n].addon;
    const { tests, tests_init } = addon(a);
    assert.ok(tests.length >= 1, `${a}: butuh tests/test_*.py`);
    tests.forEach(t => assert.match(tests_init || "", new RegExp(`from \\. import ${t.replace(/\.py$/, "")}\\b`), `${a}: tests/__init__.py belum mengimpor ${t}`));
    const classes = testSrc(a);
    assert.ok(classes.length >= 1, `${a}: tidak ada kelas test`);
    classes.forEach(c => {
      assert.ok(c.bases.some(b => /TransactionCase|Common$/.test(b)), `${a}: ${c.cls} harus turunan TransactionCase/…Common`);
      const tests_ = Object.keys(c.methods).filter(m => m.startsWith("test_"));
      assert.ok(tests_.length >= 3, `${a}: ${c.cls} butuh >= 3 test`);
      Object.values(c.methods).forEach(m => assert.doesNotMatch(m.src, /\.commit\(|\.rollback\(/, `${a}: test tidak boleh commit/rollback`));
    });
  });
});

test("lab README documents kasus/ and SNAPSHOT=kasus with every case addon", () => {
  const readme = read(ROOT, "odoo", "lab", "README.md");
  const row = readme.split("\n").find(l => l.startsWith("| `kasus/"));
  assert.ok(row, "README: baris tabel kasus/");
  assert.match(row, /SNAPSHOT=kasus/);
  NUMS.forEach(n => assert.ok(row.includes(LESSONS[n].addon), `README kasus/: ${LESSONS[n].addon}`));
});

// --- 0046: approval diskon ----------------------------------------------------------------------------------------
const DISC = "sinar_discount_approval";

test("0046 sinar_discount_approval: limit on res.company, approval state computed and stored on sale.order", { skip }, () => {
  assert.deepEqual(addon(DISC).manifest.depends, ["sale"]);
  const company = byName(DISC, "res.company");
  assert.equal(company.fields.sinar_discount_limit.type, "Float");
  assert.ok("default" in company.fields.sinar_discount_limit.kwargs, "batas punya default");
  const so = byName(DISC, "sale.order");
  const st = so.fields.sinar_discount_state;
  assert.equal(st.type, "Selection");
  assert.equal(st.kwargs.store, true, "state disimpan supaya bisa difilter dan dilacak");
  const compute = so.methods[st.kwargs.compute];
  assert.ok(compute, "compute state ada");
  const dep = compute.decorators.find(d => d.startsWith("api.depends"));
  ["order_line.discount", "company_id.sinar_discount_limit", "sinar_approved_discount"].forEach(f =>
    assert.ok(dep.includes(`'${f}'`), `depends ${f}`));
  ["sinar_approved_by_id", "sinar_approved_discount"].forEach(f => {
    assert.ok(so.fields[f], `field ${f}`);
    assert.equal(so.fields[f].kwargs.copy, false, `${f}: copy=False (duplikat penawaran tidak membawa approval)`);
    assert.equal(so.fields[f].kwargs.readonly, true);
  });
  assert.ok(!("selection_add" in (so.fields.state || { kwargs: {} }).kwargs), "tidak menambah state sale.order (ditolak di lesson)");
});

test("0046 sinar_discount_approval: confirmation is blocked through _confirmation_error_message, not the button", { skip }, () => {
  const so = byName(DISC, "sale.order");
  const m = so.methods._confirmation_error_message;
  assert.ok(m, "override _confirmation_error_message");
  assert.match(m.src, /super\(\)\._confirmation_error_message\(\)/);
  assert.match(m.src, /'to_approve'/);
  assert.ok(!so.methods.action_confirm, "action_confirm tidak di-override: hook error message dipakai semua jalur");
});

test("0046 sinar_discount_approval: approving checks the manager group server-side and approval fields cannot be written by others", { skip }, () => {
  const so = byName(DISC, "sale.order");
  const approve = so.methods.action_sinar_approve_discount;
  assert.ok(approve);
  assert.match(approve.src, /has_group\('sales_team\.group_sale_manager'\)/);
  assert.match(approve.src, /raise AccessError/);
  assert.match(approve.src, /activity_feedback\(\[/);
  const request = so.methods.action_sinar_request_approval;
  assert.ok(request);
  assert.match(request.src, /activity_schedule\(\s*'sinar_discount_approval\.mail_activity_type_discount_approval'/);
  assert.match(request.src, /team_id\.user_id/);
  const write = so.methods.write;
  assert.ok(write, "write di-override untuk melindungi field approval dari RPC");
  assert.match(write.src, /self\.env\.su/);
  assert.match(write.src, /has_group\('sales_team\.group_sale_manager'\)/);
  assert.match(write.src, /super\(\)\.write\(vals\)/);
  const type = rec(DISC, "mail_activity_type_discount_approval");
  assert.equal(type.model, "mail.activity.type");
  assert.equal(type.fields.res_model, "sale.order");
});

// XPath yang dicek ke source 19.0 (addons/sale/views/sale_order_views.xml, odoo/addons/base/views/res_company_views.xml).
test("0046 sinar_discount_approval: views extend the sale order and company forms at verified anchors", { skip }, () => {
  const v = rec(DISC, "view_order_form_discount_approval");
  assert.equal(v.fields.inherit_id, "sale.view_order_form");
  assert.match(v.arch, /<xpath expr="\/\/header\/field\[@name='state'\]" position="before">/);
  assert.match(v.arch, /name="action_sinar_approve_discount"[^>]*groups="sales_team\.group_sale_manager"/);
  assert.match(v.arch, /name="action_sinar_request_approval"/);
  assert.match(v.arch, /<xpath expr="\/\/group\[@name='order_details'\]" position="inside">/);
  const c = rec(DISC, "view_company_form_discount_limit");
  assert.equal(c.fields.inherit_id, "base.view_company_form");
  assert.match(c.arch, /<xpath expr="\/\/field\[@name='currency_id'\]" position="after">/);
  assert.match(c.arch, /<field name="sinar_discount_limit"/);
});

test("0046 sinar_discount_approval: tests cover block, approve, salesman refused, re-approval after raising the discount", { skip }, () => {
  const src = testSrc(DISC).map(c => Object.values(c.methods).map(m => m.src).join("\n")).join("\n");
  assert.match(src, /assertRaises\(UserError\)[\s\S]*action_confirm\(\)/);
  assert.match(src, /assertRaises\(AccessError\)/);
  assert.match(src, /with_user\(/);
  assert.match(src, /action_sinar_approve_discount\(\)/);
  assert.match(src, /'to_approve'/);
});

// --- 0047: larangan stok negatif per gudang ----------------------------------------------------------------------
const NEG = "sinar_stock_no_negative";

test("0047 sinar_stock_no_negative: opt-in flag per warehouse, constraint on stock.quant quantity", { skip }, () => {
  assert.deepEqual(addon(NEG).manifest.depends, ["stock"]);
  const wh = byName(NEG, "stock.warehouse");
  assert.equal(wh.fields.sinar_block_negative.type, "Boolean");
  assert.ok(!wh.fields.sinar_block_negative.kwargs.default, "default False: gudang lain dan test addon lain tidak terpengaruh");
  const quant = byName(NEG, "stock.quant");
  const checks = Object.values(quant.methods).filter(m => m.decorators.some(d => d.startsWith("api.constrains")));
  assert.equal(checks.length, 1, "satu method @api.constrains di stock.quant");
  const c = checks[0];
  assert.ok(c.decorators[0].includes("'quantity'"), "constraint dipicu oleh quantity");
  assert.match(c.src, /usage == 'internal'/);
  assert.match(c.src, /warehouse_id\.sinar_block_negative/);
  assert.match(c.src, /product_uom_id\.compare\(quant\.quantity, 0\) < 0/, "pembulatan satuan produk, bukan < 0 mentah");
  assert.match(c.src, /raise ValidationError/);
  ["button_validate", "_action_done"].forEach(m => assert.ok(!Object.values(addon(NEG).classes).some(k => k.methods[m]), `${m} tidak di-override`));
});

// XPath dicek ke addons/stock/views/stock_warehouse_views.xml 19.0 (partner_id muncul sekali di form gudang).
test("0047 sinar_stock_no_negative: warehouse form shows the flag after partner_id", { skip }, () => {
  const v = rec(NEG, "view_warehouse_block_negative");
  assert.equal(v.fields.inherit_id, "stock.view_warehouse");
  assert.match(v.arch, /<xpath expr="\/\/field\[@name='partner_id'\]" position="after">/);
  assert.match(v.arch, /<field name="sinar_block_negative"/);
});

test("0047 sinar_stock_no_negative: tests cover the blocked warehouse, another warehouse, and a validated delivery", { skip }, () => {
  const src = testSrc(NEG).map(c => Object.values(c.methods).map(m => m.src).join("\n")).join("\n");
  assert.match(src, /assertRaises\(ValidationError\)/);
  assert.match(src, /_update_available_quantity\(/);
  assert.match(src, /button_validate\(\)/);
  assert.match(src, /'is_storable': True/);
  assert.match(src, /sinar_block_negative/);
});

// --- 0048: nomor dokumen per cabang ------------------------------------------------------------------------------
const SEQ = "sinar_branch_sequence";

test("0048 sinar_branch_sequence: branch code on res.company, unique, syncing an ir.sequence for sale.order", { skip }, () => {
  assert.deepEqual(addon(SEQ).manifest.depends, ["sale"]);
  const company = byName(SEQ, "res.company");
  assert.equal(company.fields.sinar_doc_code.type, "Char");
  const unique = Object.values(company).find(v => v && v.call === "Constraint");
  assert.ok(unique, "models.Constraint untuk kode unik");
  assert.match(unique.args[0], /^UNIQUE\(sinar_doc_code\)$/);
  const sync = company.methods._sinar_sync_sale_sequence;
  assert.ok(sync, "method _sinar_sync_sale_sequence");
  assert.match(sync.src, /\['ir\.sequence'\]\.sudo\(\)/);
  assert.match(sync.src, /'code', '=', 'sale\.order'/);
  assert.match(sync.src, /'company_id', '=', company\.id/);
  assert.match(sync.src, /%\(range_year\)s/);
  assert.match(sync.src, /'use_date_range': True/);
  assert.ok(company.methods.create && company.methods.create.decorators.includes("api.model_create_multi"));
  assert.match(company.methods.create.src, /_sinar_sync_sale_sequence\(\)/);
  assert.match(company.methods.write.src, /'sinar_doc_code' in vals/);
  assert.ok(!addon(SEQ).classes.some(c => c._inherit === "sale.order"), "sale.order.create tidak di-override: next_by_code sudah memilih sequence per company");
});

// XPath dicek ke odoo/addons/base/views/res_company_views.xml 19.0 (vat muncul sekali di form perusahaan).
test("0048 sinar_branch_sequence: company form shows the code after vat", { skip }, () => {
  const v = rec(SEQ, "view_company_form_doc_code");
  assert.equal(v.fields.inherit_id, "base.view_company_form");
  assert.match(v.arch, /<xpath expr="\/\/field\[@name='vat'\]" position="after">/);
  assert.match(v.arch, /<field name="sinar_doc_code"/);
});

test("0048 sinar_branch_sequence: tests cover the branch number, prefix update, fallback and uniqueness", { skip }, () => {
  const src = testSrc(SEQ).map(c => Object.values(c.methods).map(m => m.src).join("\n")).join("\n");
  assert.match(src, /'parent_id'/);
  assert.match(src, /with_company\(/);
  assert.match(src, /SO\/SBY\/2026\/0001/);
  assert.match(src, /assertRaises\(IntegrityError\)/);
  assert.match(src, /mute_logger\('odoo\.sql_db'\)/);
});

// --- 0049: field wajib di PDF invoice ----------------------------------------------------------------------------
const INV = "sinar_invoice_contract";

test("0049 sinar_invoice_contract: contract ref on account.move, required per customer at posting time", { skip }, () => {
  assert.deepEqual(addon(INV).manifest.depends, ["account"]);
  const partner = byName(INV, "res.partner");
  assert.equal(partner.fields.sinar_contract_required.type, "Boolean");
  const move = byName(INV, "account.move");
  const ref = move.fields.sinar_contract_ref;
  assert.equal(ref.type, "Char");
  assert.notEqual(ref.kwargs.copy, false, "ikut disalin ke credit note (_reverse_moves memakai copy_data)");
  assert.equal(move.fields.sinar_contract_required.kwargs.related, "commercial_partner_id.sinar_contract_required");
  const post = move.methods._post;
  assert.ok(post, "override _post");
  assert.match(post.src, /def _post\(self, soft=True\)/);
  assert.match(post.src, /is_sale_document\(\)/);
  assert.match(post.src, /raise UserError/);
  assert.match(post.src, /return super\(\)\._post\(soft\)/);
  assert.ok(post.src.indexOf("raise UserError") < post.src.indexOf("super()._post"), "cek sebelum super: belum ada nomor yang terpakai");
  assert.ok(!move.methods.action_post, "action_post tidak di-override: _post dipakai semua jalur posting");
  assert.ok(!Object.values(move.fields).some(f => f.kwargs.required === true), "tidak required di ORM: draft tanpa nomor kontrak tetap boleh disimpan");
});

// Anchor dicek ke source 19.0: account/views/report_invoice.xml (div name="reference" di #informations),
// account/views/account_move_views.xml (div name="due_date" sekali di view_move_form),
// account/views/partner_view.xml (property_account_position_id sekali di view_partner_property_form).
test("0049 sinar_invoice_contract: report and form extensions sit at verified anchors", { skip }, () => {
  const t = tpl(INV, "report_invoice_document");
  assert.equal(t.inherit_id, "account.report_invoice_document");
  assert.match(t.arch, /<xpath expr="\/\/div\[@name='reference'\]" position="after">/);
  assert.match(t.arch, /t-if="o\.sinar_contract_ref"/);
  assert.match(t.arch, /t-field="o\.sinar_contract_ref"/);
  assert.doesNotMatch(t.arch, /t-raw|t-esc/);
  const f = rec(INV, "view_move_form_contract");
  assert.equal(f.fields.inherit_id, "account.view_move_form");
  assert.match(f.arch, /<xpath expr="\/\/div\[@name='due_date'\]" position="after">/);
  assert.match(f.arch, /<field name="sinar_contract_ref"[^>]*readonly="state != 'draft'"/);
  const p = rec(INV, "view_partner_property_form_contract");
  assert.equal(p.fields.inherit_id, "account.view_partner_property_form");
  assert.match(p.arch, /<xpath expr="\/\/field\[@name='property_account_position_id'\]" position="after">/);
});

test("0049 sinar_invoice_contract: tests cover blocked posting, vendor bills, credit notes and the rendered report", { skip }, () => {
  const classes = testSrc(INV);
  assert.ok(classes.some(c => c.bases.includes("AccountTestInvoicingCommon")));
  const src = classes.map(c => Object.values(c.methods).map(m => m.src).join("\n")).join("\n");
  assert.match(src, /assertRaises\(UserError\)[\s\S]*action_post\(\)/);
  assert.match(src, /'in_invoice'/);
  assert.match(src, /_reverse_moves\(/);
  assert.match(src, /_render_qweb_html\(\s*'account\.account_invoices'/);
});
