// Run from repo root: node --test
// Cek murah tanpa Odoo (spec, bagian Verifikasi): semua .py di odoo/lab/ lolos py_compile dan semua .xml bisa di-parse.
// Kode lab tidak pernah dijalankan di Odoo; ini hanya cek sintaks. Di-skip kalau python3 tidak ada.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");

const LAB = path.join(ROOT, "odoo", "lab");
const files = ext => {
  const out = [];
  const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const abs = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== "__pycache__") walk(abs); }
    else if (e.name.endsWith(ext)) out.push(abs);
  });
  if (fs.existsSync(LAB)) walk(LAB);
  return out;
};

// Bytecode ditulis ke folder sementara, supaya test tidak meninggalkan __pycache__ di odoo/lab/.
const CHECK = `
import sys, os, tempfile, py_compile, xml.etree.ElementTree as ET
errors = []
out = tempfile.mkdtemp()
for i, f in enumerate(sys.argv[1:]):
    try:
        if f.endswith(".py"):
            py_compile.compile(f, cfile=os.path.join(out, "%d.pyc" % i), doraise=True)
        else:
            ET.parse(f)
    except Exception as e:
        errors.append("%s: %s" % (os.path.relpath(f), e))
print("\\n".join(errors))
sys.exit(1 if errors else 0)
`;

const hasPython = !spawnSync("python3", ["--version"]).error;

test("odoo lab: every .py compiles and every .xml parses", { skip: !hasPython && "python3 tidak ada" }, () => {
  const all = [...files(".py"), ...files(".xml")];
  const r = spawnSync("python3", ["-I", "-c", CHECK, ...all], { cwd: ROOT, encoding: "utf8" });
  assert.equal(r.status, 0, `sintaks lab rusak:\n${r.stdout}${r.stderr}`);
});

// Modul JS addon (static/src, lesson 0045) adalah modul ES native: cek sintaksnya dengan `node --check` atas salinan
// .mjs (supaya import/export dibaca sebagai modul). Hanya parse; impor @web/... tidak di-resolve.
const os = require("node:os");
test("odoo lab: every .js parses as an ES module", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "odoo-lab-js-"));
  try {
    files(".js").forEach((f, i) => {
      const copy = path.join(tmp, `${i}.mjs`);
      fs.copyFileSync(f, copy);
      const r = spawnSync(process.execPath, ["--check", copy], { encoding: "utf8" });
      assert.equal(r.status, 0, `${path.relative(ROOT, f)}:\n${r.stderr}`);
    });
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
