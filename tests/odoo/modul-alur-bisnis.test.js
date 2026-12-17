// Run from repo root: node --test
// Track Odoo, modul Alur bisnis (0026–0029): quote-to-cash, procure-to-pay, inventory, accounting dari sisi developer.
// Setiap lesson: alur sisi pengguna → model dan method di balik layar → titik yang biasa di-override, dengan diagram.
// Lab (baca) modul ini bukan addon baru: transkrip sesi `odoo shell` atas data demo (sale_management, purchase, stock,
// account), disimpan sebagai skrip di odoo/lab/alur-bisnis/ (bisa disalurkan ke `odoo shell` lewat stdin). Odoo tidak
// dijalankan: yang dicek adalah bentuk lesson, keterkaitan transkrip di lesson dengan skripnya, dan reference
// titik-override.html. Aturan umum diuji track.test.js; pemeriksaan bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, assertCitesNumbered } = require("../helpers.js");
const { od, moduleTests, labLinks, decode } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Alur bisnis";
const GLOSSARY_SECTION = "## Alur bisnis";
const PREFIX = "flow-";
const LESSONS = {
  "0026": { file: "0026-quote-to-cash.html", topics: ["flow-sale-confirm", "flow-sale-invoice"] },
  "0027": { file: "0027-procure-to-pay.html", topics: ["flow-purchase-confirm", "flow-purchase-bill"] },
  "0028": { file: "0028-inventory-picking-dan-move.html", topics: ["flow-stock-move", "flow-stock-replenish"] },
  "0029": { file: "0029-accounting-sisi-developer.html", topics: ["flow-account-move", "flow-account-payment"] },
};
// 0026 datang dari Review 3 (0025); 0030 (modul Kustomisasi app standar) belum ada, jadi 0029 memakai slot disabled.
const PREV_FILE = "0025-review-logic-view.html";
const NEXT_FILE = null;
const KEYWORDS = {
  "0026": ["sale.order", "sale.order.line", "action_confirm", "_action_confirm", "_confirmation_error_message",
    "_prepare_confirmation_values", "state", "'draft'", "'sent'", "'sale'", "locked", "_action_launch_stock_rule",
    "stock.rule", "invoice_policy", "qty_delivered", "qty_to_invoice", "invoice_status", "_create_invoices",
    "_prepare_invoice", "_prepare_invoice_line", "_get_invoiceable_lines", "_create_account_invoices",
    "sale.advance.payment.inv", "super()"],
  "0027": ["purchase.order", "purchase.order.line", "button_confirm", "button_approve", "_approval_allowed",
    "po_double_validation", "'to approve'", "'purchase'", "_add_supplier_to_product", "_create_picking",
    "_prepare_picking", "_create_stock_moves", "_prepare_stock_moves", "qty_received", "purchase_method",
    "qty_invoiced", "action_create_invoice", "_prepare_account_move_line", "in_invoice", "purchase_line_id",
    "_run_buy", "3-way"],
  "0028": ["stock.location", "usage", "stock.warehouse", "lot_stock_id", "stock.picking", "stock.move",
    "stock.move.line", "stock.quant", "action_confirm", "action_assign", "button_validate", "_action_confirm",
    "_action_assign", "_action_done", "picked", "stock.rule", "stock.route", "procure_method", "make_to_order",
    "stock.warehouse.orderpoint", "product_min_qty", "product_max_qty", "_procure_orderpoint_confirm",
    "inventory_quantity", "action_apply_inventory", "procurement.group", "stock.reference"],
  "0029": ["account.move", "account.move.line", "move_type", "out_invoice", "in_invoice", "entry", "journal_id",
    "account.journal", "debit", "credit", "balance", "display_type", "'tax'", "'payment_term'", "tax_ids",
    "account.tax", "price_include", "action_post", "_post", "The entry is not balanced.", "account.payment",
    "account.payment.register", "reconcile", "payment_state", "amount_residual", "_get_invoice_in_payment_state",
    "full_reconcile_id"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const NUMS = Object.keys(LESSONS);
const SHELL_DIR = path.join(ROOT, "odoo", "lab", "alur-bisnis");
const LESSONS_DIR = path.join(ROOT, "odoo", "lessons");
const withoutPre = html => html.replace(/<pre[\s\S]*?<\/pre>/g, "");
const labSection = html => html.slice(html.search(/<h2>Lab \(baca\)/));
const shellScripts = n => labLinks(od.readLesson(n)).filter(l => /^\.\.\/lab\/alur-bisnis\/[^/]+\.py$/.test(l));

// Spec: "Setiap lesson: alur sisi pengguna → model & method di balik layar → titik yang biasa di-override".
test("modul Alur bisnis: every lesson walks user flow → models and methods → override points, in that order", () => {
  NUMS.forEach(n => {
    const html = od.readLesson(n);
    const heads = ["<h2>1. Alur sisi pengguna", "<h2>2. Model dan method di balik layar", "<h2>3. Titik yang biasa di-override"]
      .map(h => html.indexOf(h));
    heads.forEach((i, k) => assert.ok(i > 0, `${n}: butuh bagian ${k + 1} (alur pengguna / model dan method / titik override)`));
    assert.ok(heads[0] < heads[1] && heads[1] < heads[2], `${n}: urutan bagian harus alur pengguna → model → override`);
  });
});

// Ticket: "Diagram .flow/svg.diagram per alur" — diagram alur ada di bagian alur sisi pengguna.
test("modul Alur bisnis: every lesson draws its flow as .flow or svg.diagram in the user-flow section", () => {
  NUMS.forEach(n => {
    const html = od.readLesson(n);
    const part = html.slice(html.indexOf("<h2>1. Alur sisi pengguna"), html.indexOf("<h2>2. Model dan method di balik layar"));
    assert.match(part, /<div class="flow">|<svg class="diagram"/, `${n}: alur pengguna butuh diagram`);
  });
});

// Ticket: lab = transkrip odoo shell atas data demo, tanpa kode addon baru.
test("lab alur-bisnis holds shell scripts only, no addon code", () => {
  assert.ok(fs.existsSync(path.join(SHELL_DIR, "README.md")), "odoo/lab/alur-bisnis/README.md belum ada");
  const entries = fs.readdirSync(SHELL_DIR, { withFileTypes: true });
  assert.ok(entries.every(e => e.isFile()), "alur-bisnis/ tidak boleh berisi folder (addon)");
  assert.ok(!entries.some(e => e.name === "__manifest__.py"), "alur-bisnis/ bukan addon");
});

test("every module lesson links exactly one shell script in odoo/lab/alur-bisnis/ named after the lesson", () => {
  NUMS.forEach(n => {
    const scripts = [...new Set(shellScripts(n))];
    assert.equal(scripts.length, 1, `${n}: butuh tepat satu skrip ../lab/alur-bisnis/*.py, ada ${scripts}`);
    assert.match(path.basename(scripts[0]), new RegExp(`^${n}_\\w+\\.py$`), `${n}: nama skrip diawali ${n}_`);
  });
});

// Skrip transkrip hanya memakai data demo addon standar dan tidak meng-commit (shell me-rollback di akhir sesi).
test("shell scripts use demo records of standard addons and never commit", () => {
  const STANDARD = /^(base|product|sale|sales_team|purchase|stock|account|uom)\./;
  NUMS.forEach(n => {
    const src = fs.readFileSync(path.join(LESSONS_DIR, shellScripts(n)[0]), "utf8");
    const refs = [...src.matchAll(/env\.ref\('([^']+)'\)/g)].map(m => m[1]);
    assert.ok(refs.length >= 1, `${n}: skrip butuh minimal satu env.ref ke data demo`);
    refs.forEach(r => assert.match(r, STANDARD, `${n}: ${r} bukan data addon standar`));
    assert.doesNotMatch(src, /\.commit\(\)/, `${n}: skrip transkrip tidak boleh commit`);
    assert.doesNotMatch(src, /sinar_/, `${n}: modul ini memakai data demo, bukan addon lab`);
  });
});

// Transkrip di lesson adalah potongan skrip: setiap baris kode di blok Lab (baca) ada di skripnya.
test("every code line in a Lab (baca) transcript appears in the linked shell script", () => {
  NUMS.forEach(n => {
    const src = fs.readFileSync(path.join(LESSONS_DIR, shellScripts(n)[0]), "utf8").split("\n").map(l => l.trim());
    const blocks = [...labSection(od.readLesson(n)).matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)].map(m => decode(m[1]));
    assert.ok(blocks.length >= 2, `${n}: Lab (baca) butuh minimal dua potongan transkrip`);
    blocks.join("\n").split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("$ ") && !l.startsWith("#"))
      .forEach(l => assert.ok(src.includes(l), `${n}: baris transkrip "${l}" tidak ada di skrip`));
  });
});

// Ticket: "penjelasan per baris" — setiap method/atribut yang dipanggil skrip dijelaskan di teks lesson (di luar <pre>).
test("every method the shell script calls is explained in the lesson prose", () => {
  NUMS.forEach(n => {
    const src = fs.readFileSync(path.join(LESSONS_DIR, shellScripts(n)[0]), "utf8").replace(/#.*$/gm, "");
    const prose = withoutPre(od.readLesson(n));
    const called = [...new Set([...src.matchAll(/\.(\w+)\(/g)].map(m => m[1]))];
    called.forEach(m => assert.ok(prose.includes(m), `${n}: ${m}() dipanggil skrip tetapi tidak dijelaskan di teks`));
  });
});

test("0025 now links forward to 0026", () => {
  const html = od.readLesson("0025");
  const nav = (html.match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, new RegExp(`<a href="${LESSONS["0026"].file}" rel="next">`));
  assert.doesNotMatch(nav, /\(segera\)/);
});

test("0029 marks 0030 as coming soon in the nav", () => {
  const nav = (od.readLesson("0029").match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, /<span class="disabled">0030 · [^<]+\(segera\) →<\/span>/);
});

const cites = (n, quote, file) => assert.match(od.readLesson(n),
  new RegExp(`${quote}[\\s\\S]{0,500}<sup class="cite"><a href="https://github\\.com/odoo/odoo/blob/19\\.0/${file}#L\\d+`),
  `${n}: "${quote}" butuh sitasi ke ${file}`);

test("19.0 changes are cited to the source: stock.rule.run replaces procurement.group, Community skips in_payment", () => {
  cites("0028", "stock\\.reference", "addons/stock/models/stock_reference\\.py");
  cites("0029", "_get_invoice_in_payment_state", "addons/account/models/account_move\\.py");
  cites("0029", "The entry is not balanced\\.", "addons/account/models/account_move\\.py");
  assert.match(od.readLesson("0028"), /<strong>Di versi ≤ 18[^<]*<\/strong>/, "0028: butuh kotak Di versi ≤ 18 (procurement.group)");
});

// --- Reference titik-override.html (spec, bagian Reference) -------------------------------------------------------
const REF = "reference/titik-override.html";
const SECTIONS = ["<h2>1. Sales", "<h2>2. Purchase", "<h2>3. Inventory", "<h2>4. Accounting"];

test("reference titik-override: page shape, kicker, sources, links back to the module lessons", () => {
  const html = od.read(REF);
  assert.match(html, /href="\.\.\/\.\.\/assets\/style\.css"/);
  assert.match(html, /<body class="reference">/);
  assert.ok(html.includes('<main>\n<nav class="crumb"><a href="../index.html">← Indeks</a></nav>\n'), "crumb");
  assert.match(html, /<div class="kicker">Reference · Odoo · /);
  assert.doesNotMatch(html, /lesson-nav/);
  assert.ok(html.trimEnd().endsWith('<script src="../../assets/reader.js"></script>\n</body>\n</html>'), "reader.js sebelum </body>");
  assertCitesNumbered(html, REF);
  Object.values(LESSONS).forEach(l => assert.ok(html.includes(`href="../lessons/${l.file}"`), `${REF}: belum menautkan ${l.file}`));
});

// Spec: "peta method yang biasa di-override per alur (Sales, Purchase, Inventory, Accounting)".
test("reference titik-override maps override points per flow, each row cited to 19.0 addon source", () => {
  const html = od.read(REF);
  const at = SECTIONS.map(h => html.indexOf(h));
  at.forEach((i, k) => assert.ok(i > 0, `${REF}: belum ada bagian ${SECTIONS[k]}`));
  const parts = at.map((i, k) => html.slice(i, at[k + 1] > 0 ? at[k + 1] : undefined));
  const expect = [
    ["_action_confirm", "_prepare_invoice", "_prepare_invoice_line", "_create_invoices", "_prepare_procurement_values"],
    ["button_confirm", "_approval_allowed", "_prepare_picking", "_prepare_stock_moves", "_prepare_account_move_line"],
    ["_action_done", "_action_assign", "_get_new_picking_values", "_prepare_move_line_vals", "_get_stock_move_values"],
    ["_post", "_get_invoice_in_payment_state", "_create_payments", "_reconcile_plan"],
  ];
  parts.forEach((p, k) => {
    expect[k].forEach(m => assert.ok(p.includes(`<code>${m}`), `${SECTIONS[k]}: belum memuat ${m}`));
    const rows = [...p.matchAll(/<tr><td><code>[\s\S]*?<\/tr>/g)].map(r => r[0]);
    assert.ok(rows.length >= expect[k].length, `${SECTIONS[k]}: kurang baris`);
    rows.forEach(r => assert.match(r, /<sup class="cite"><a href="https:\/\/github\.com\/odoo\/odoo\/blob\/19\.0\/addons\//,
      `${SECTIONS[k]}: baris tanpa sitasi source 19.0: ${r.slice(0, 80)}`));
  });
});

test("reference titik-override is linked from the index, ROADMAP and every module lesson", () => {
  assert.ok(od.read("index.html").includes('href="reference/titik-override.html"'), "index belum menautkan titik-override");
  assert.ok(od.read("ROADMAP.md").includes("(reference/titik-override.html)"), "ROADMAP belum menautkan titik-override");
  NUMS.forEach(n => assert.ok(od.readLesson(n).includes('href="../reference/titik-override.html"'), `${n}: belum menautkan titik-override`));
});
