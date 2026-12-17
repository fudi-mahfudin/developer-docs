// Run from repo root: node --test
// Track Odoo, modul Python untuk Odoo (0001–0004): cakupan topik per lesson, sitasi, Lab (baca), dan skrip lab
// odoo/lab/m01-python/ yang memang dijalankan: output "hasil sungguhan" di lesson harus sama dengan stdout python3.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, blok <= 20 baris) diuji
// track.test.js; pemeriksaan bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");
const { od, moduleTests, outputBlocks } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Python untuk Odoo";
const GLOSSARY_SECTION = "## Python untuk Odoo";
const PREFIX = "python-";
const LESSONS = {
  "0001": { file: "0001-kelas-dan-self.html", topics: ["python-kelas-vs-instance", "python-dunder"] },
  "0002": { file: "0002-inheritance-mro-super.html", topics: ["python-mro-super", "python-mixin"] },
  "0003": { file: "0003-decorator-dan-closure.html", topics: ["python-dekorator-closure", "python-property-classmethod"] },
  "0004": { file: "0004-idiom-python-harian.html", topics: ["python-idiom-data", "python-error-log-package"] },
};
// 0001 lesson pertama. 0005 belum ditulis (tiket 03): nav 0004 memakai slot disabled sampai 0005 tersedia.
const PREV_FILE = null;
const NEXT_FILE = null;
const KEYWORDS = {
  "0001": ["atribut kelas", "atribut instance", "self", "__init__", "__repr__", "__eq__", "__len__", "__bool__",
    "__iter__", "recordset", "fields.Char", "_name"],
  "0002": ["MRO", "__mro__", "C3", "super()", "kooperatif", "mixin", "_inherit", "mail.thread", "create"],
  "0003": ["decorator", "closure", "nonlocal", "functools.wraps", "@property", "@classmethod", "@staticmethod",
    "@api.depends", "@api.model", "descriptor"],
  "0004": ["comprehension", "unpacking", "dict", "set", "datetime", "timedelta", "UTC", "UserError", "ValidationError",
    "logging.getLogger(__name__)", "__init__.py", "from . import", "relative import"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

// --- Skrip lab modul ini -------------------------------------------------------------------------------------------

const LAB = path.join(ROOT, "odoo", "lab", "m01-python");
const SCRIPTS = fs.existsSync(LAB) ? fs.readdirSync(LAB).filter(f => f.endsWith(".py")).sort() : [];
const hasPython = !spawnSync("python3", ["--version"]).error;

// Label output sungguhan: <p class="output-label">Output (hasil sungguhan): <code>python3 m01-python/NAMA.py</code></p>
const realOutputs = () => Object.keys(LESSONS).flatMap(n => outputBlocks(od.readLesson(n))
  .filter(b => /hasil sungguhan/.test(b.label || ""))
  .map(b => ({ n, ...b, script: ((b.label.match(/python3 m01-python\/([\w-]+\.py)/) || [])[1]) })));

test("modul Python: every lesson shows the real output of a lab script, and every lab script is shown", () => {
  const outs = realOutputs();
  Object.keys(LESSONS).forEach(n => assert.ok(outs.some(o => o.n === n), `${n}: butuh output hasil sungguhan skrip lab`));
  outs.forEach(o => assert.ok(o.script && SCRIPTS.includes(o.script), `${o.n}: label hasil sungguhan harus menyebut skrip m01-python yang ada`));
  assert.ok(SCRIPTS.length >= 4, "butuh >= 4 skrip di m01-python/");
  SCRIPTS.forEach(s => assert.ok(outs.some(o => o.script === s), `${s}: output-nya belum ditampilkan di lesson`));
});

// -B: jangan tulis __pycache__ ke odoo/lab/. Tidak memakai -I karena skrip paket mengimpor folder di sebelahnya.
test("modul Python: the hasil sungguhan output equals what python3 prints", { skip: !hasPython && "python3 tidak ada" }, () => {
  realOutputs().forEach(o => {
    const r = spawnSync("python3", ["-B", "-E", "-s", path.join(LAB, o.script)], { cwd: LAB, encoding: "utf8" });
    assert.equal(r.status, 0, `${o.script} gagal:\n${r.stderr}`);
    assert.equal(o.text.trim(), r.stdout.trim(), `${o.n}: output ${o.script} di lesson berbeda dengan hasil python3`);
  });
});

test("0002 shows a Di lapangan box about forgetting super() in an override", () => {
  const html = od.readLesson("0002");
  assert.match(html, /<strong>Di lapangan[^<]*<\/strong>[\s\S]{0,600}super\(\)/, "0002: Di lapangan tentang lupa super()");
});

test("0004 package demo uses relative imports like an Odoo addon", () => {
  const init = path.join(LAB, "sinar_demo", "__init__.py");
  assert.ok(fs.existsSync(init), "m01-python/sinar_demo/__init__.py belum ada");
  assert.match(fs.readFileSync(init, "utf8"), /^from \. import models$/m);
});
