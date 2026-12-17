// Run from repo root: node --test
// Track Odoo, modul Setup & anatomi addon (0005–0007): cakupan topik per lesson, sitasi, Lab (baca), snapshot
// odoo/lab/m02-setup/ (addon sinar_service terinstal, tanpa model), lingkungan Docker Compose di odoo/lab/, kotak
// opsional debugpy, dan reference setup-lab.html. Odoo tidak dijalankan: yang dicek di sini adalah isi file dan
// kesesuaiannya dengan lesson. Aturan umum diuji track.test.js; pemeriksaan bersama modul ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT, assertCitesNumbered } = require("../helpers.js");
const { od, moduleTests, labLinks } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Setup & anatomi addon";
const GLOSSARY_SECTION = "## Setup & anatomi addon";
const PREFIX = "setup-";
const LESSONS = {
  "0005": { file: "0005-docker-compose-odoo.html", topics: ["setup-compose-image", "setup-conf-mount"] },
  "0006": { file: "0006-anatomi-addon.html", topics: ["setup-manifest", "setup-install-upgrade"] },
  "0007": { file: "0007-mode-developer-shell-log.html", topics: ["setup-shell", "setup-log-debug"] },
};
const PREV_FILE = "0004-idiom-python-harian.html";
const NEXT_FILE = "0008-review-python.html";
const KEYWORDS = {
  "0005": ["docker compose", "odoo:19.0-20261215", "postgres:16", "/mnt/extra-addons", "/etc/odoo/odoo.conf",
    "/var/lib/odoo", "8069", "--dev=all", "entrypoint", "bind mount", "volume", "addons_path", "db_host"],
  "0006": ["__manifest__.py", "__init__.py", "depends", "data", "license", "version", "addons_path", "-i", "-u",
    "--stop-after-init", "--dev", "updating modules list", "models/", "views/", "security/", "invalid module names"],
  "0007": ["?debug=1", "odoo shell", "docker compose exec", "env.cr.commit()", "rollback", "docker compose logs",
    "--log-level", "--log-handler", "debugpy", "pathMappings"],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const LAB = path.join(ROOT, "odoo", "lab");
const ADDON = path.join(LAB, "m02-setup", "sinar_service");
const readLab = f => fs.readFileSync(path.join(LAB, f), "utf8");
const hasPython = !spawnSync("python3", ["--version"]).error;

// Spec: snapshot di AKHIR modul 2 = addon terinstal, masih kosong (manifest + init, tanpa model).
test("m02-setup snapshot holds sinar_service with a manifest and an init, and no models yet", () => {
  assert.ok(fs.existsSync(path.join(ADDON, "__manifest__.py")), "m02-setup/sinar_service/__manifest__.py belum ada");
  assert.ok(fs.existsSync(path.join(ADDON, "__init__.py")), "m02-setup/sinar_service/__init__.py belum ada");
  assert.ok(!fs.existsSync(path.join(ADDON, "models")), "modul 2: sinar_service belum punya models/");
  assert.deepEqual(fs.readdirSync(path.join(LAB, "m02-setup")), ["sinar_service"], "m02-setup berisi satu addon saja");
});

// Manifest dibaca Odoo dengan ast.literal_eval (odoo/modules/module.py), jadi dicek dengan cara yang sama.
test("sinar_service manifest is a literal dict with name, author, license, depends base and a 19.0 version",
  { skip: !hasPython && "python3 tidak ada" }, () => {
    const code = "import ast, json, sys; print(json.dumps(ast.literal_eval(open(sys.argv[1]).read())))";
    const r = spawnSync("python3", ["-I", "-c", code, path.join(ADDON, "__manifest__.py")], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    const m = JSON.parse(r.stdout);
    assert.equal(typeof m.name, "string");
    assert.equal(m.author && typeof m.author, "string", "author: tanpa ini Odoo 19.0 menulis warning");
    assert.equal(m.license, "LGPL-3");
    assert.deepEqual(m.depends, ["base"]);
    assert.match(m.version, /^19\.0\.\d+\.\d+\.\d+$/);
    assert.deepEqual(m.data, [], "modul 2: belum ada file data");
  });

// Spec, bagian Lingkungan. odoo.conf memuat koneksi database supaya `docker compose exec odoo odoo shell` (yang tidak
// lewat entrypoint.sh) tetap tersambung ke service db.
test("lab compose bind-mounts a snapshot (default m02-setup) and odoo.conf, keeps the filestore in a volume, and passes --dev=all", () => {
  const compose = readLab("compose.yaml");
  assert.match(compose, /image: odoo:19\.0-20261215/);
  assert.match(compose, /image: postgres:16/);
  // Snapshot dipilih lewat interpolasi Compose (lesson 0043); default tetap m02-setup.
  assert.match(compose, /- \.\/\$\{SNAPSHOT:-m02-setup\}:\/mnt\/extra-addons/);
  assert.match(compose, /- \.\/odoo\.conf:\/etc\/odoo\/odoo\.conf/);
  assert.match(compose, /- odoo-data:\/var\/lib\/odoo/);
  assert.match(compose, /"8069:8069"/);
  assert.match(compose, /command: \["--", "--dev=all"\]/);
  ["POSTGRES_USER: odoo", "POSTGRES_PASSWORD: odoo", "POSTGRES_DB: postgres"].forEach(s => assert.ok(compose.includes(s), s));
  const conf = readLab("odoo.conf");
  ["addons_path = /mnt/extra-addons", "data_dir = /var/lib/odoo", "db_host = db", "db_port = 5432", "db_user = odoo",
    "db_password = odoo"].forEach(s => assert.ok(conf.includes(s), `odoo.conf: ${s}`));
});

test("0007 explains why docker compose exec needs the database settings in odoo.conf", () => {
  const html = od.readLesson("0007");
  assert.match(html, /entrypoint\.sh/);
  assert.match(html, /<strong>Di lapangan[^<]*<\/strong>[\s\S]{0,900}docker compose exec/, "0007: Di lapangan tentang exec tanpa entrypoint");
});

// Spec: debugpy hanya kotak opsional (image turunan + attach dari VS Code dengan pemetaan path).
test("0007 keeps debugpy in an optional box that links the derived image, the compose override and the launch config", () => {
  const html = od.readLesson("0007");
  const box = (html.match(/<aside class="note optional">([\s\S]*?)<\/aside>/) || [])[1] || "";
  assert.match(box, /opsional/i);
  assert.match(box, /debugpy/);
  ["../lab/debug/Dockerfile", "../lab/compose.debug.yaml", "../lab/debug/launch.json"].forEach(l =>
    assert.ok(box.includes(`href="${l}"`), `kotak debugpy belum menautkan ${l}`));
  assert.match(readLab("debug/Dockerfile"), /^FROM odoo:19\.0-20261215$/m);
  assert.match(readLab("debug/Dockerfile"), /python3-debugpy/);
  assert.match(readLab("compose.debug.yaml"), /debugpy/);
  assert.match(readLab("compose.debug.yaml"), /"5678:5678"/);
  const launch = JSON.parse(readLab("debug/launch.json").replace(/^\s*\/\/.*$/gm, ""));
  const cfg = launch.configurations[0];
  assert.equal(cfg.request, "attach");
  assert.equal(cfg.connect.port, 5678);
  assert.deepEqual(cfg.pathMappings.map(p => p.remoteRoot), ["/mnt/extra-addons"]);
});

// --- Reference setup-lab.html (spec, bagian Reference) -----------------------------------------------------------
const REF = "reference/setup-lab.html";

test("reference setup-lab: page shape, kicker, sources, links back to 0005–0007 and the lab files", () => {
  const html = od.read(REF);
  assert.match(html, /href="\.\.\/\.\.\/assets\/style\.css"/);
  assert.match(html, /<body class="reference">/);
  assert.ok(html.includes('<main>\n<nav class="crumb"><a href="../index.html">← Indeks</a></nav>\n'), "crumb");
  assert.match(html, /<div class="kicker">Reference · Odoo · /);
  assert.doesNotMatch(html, /lesson-nav/);
  assertCitesNumbered(html, REF);
  Object.values(LESSONS).forEach(({ file }) => assert.ok(html.includes(`href="../lessons/${file}"`), `${REF}: belum menautkan ${file}`));
  const links = labLinks(html);
  assert.ok(links.includes("../lab/compose.yaml"), `${REF}: belum menautkan compose.yaml`);
  links.forEach(l => assert.ok(fs.existsSync(path.join(ROOT, "odoo", "reference", l)), `${REF}: ${l} tidak ada`));
});

test("reference setup-lab lists the daily docker compose commands: upgrade, shell, test, log, debug", () => {
  const html = od.read(REF);
  ["docker compose up -d", "docker compose run --rm odoo --", "-u sinar_service --stop-after-init",
    "docker compose exec odoo odoo shell -d sinar", "--test-tags /sinar_service", "docker compose logs -f odoo",
    "docker compose restart odoo", "?debug=1", "compose.debug.yaml", "env.cr.commit()"]
    .forEach(c => assert.ok(html.includes(c), `${REF}: belum memuat ${c}`));
});

test("reference setup-lab is linked from the index, ROADMAP and the three module lessons", () => {
  assert.ok(od.read("index.html").includes('href="reference/setup-lab.html"'), "index belum menautkan setup-lab");
  assert.ok(od.read("ROADMAP.md").includes("(reference/setup-lab.html)"), "ROADMAP belum menautkan setup-lab");
  Object.keys(LESSONS).forEach(n => assert.ok(od.readLesson(n).includes('href="../reference/setup-lab.html"'), `${n}: belum menautkan setup-lab`));
});
