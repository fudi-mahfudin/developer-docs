// Run from repo root: node --test
// Track Odoo, modul Produksi (0043–0045): compose dev vs produksi (--workers, proxy_mode, volume, secret, reverse
// proxy), versi manifest + migration script + upgrade + backup/restore, mengenal OWL (asset bundle, patch widget).
// Lab: odoo/lab/compose.prod.yaml + odoo/lab/prod/ (untuk dibaca, tidak dijalankan) dan snapshot
// odoo/lab/m11-produksi/ = salinan m10 (sinar_sale, sinar_stock, klien/ tidak berubah; latihan/ modul 10 tidak ikut)
// + sinar_service 19.0.1.7.0 (field closed_by_id, migration post yang mengisinya, patch CharField di
// web.assets_backend). Odoo tidak dijalankan: Python dibaca dengan ast, YAML/nginx/conf dengan regex, dan isinya
// dicocokkan dengan perilaku 19.0 yang dicek ke source saat menulis (tiket 12) dan disitasi di lesson.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { ROOT } = require("../helpers.js");
const { od, moduleTests } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Produksi";
const GLOSSARY_SECTION = "## Produksi";
const PREFIX = "prod-";
const LESSONS = {
  "0043": { file: "0043-compose-dev-vs-produksi.html", topics: ["prod-compose-prod", "prod-proxy-workers"] },
  "0044": { file: "0044-migration-upgrade-backup.html", topics: ["prod-migration", "prod-backup-restore"] },
  "0045": { file: "0045-owl-asset-dan-patch.html", topics: ["prod-asset-bundle", "prod-owl-patch"] },
};
// 0043 datang dari Review 5 (0042); 0045 berlanjut ke 0046 (modul Kasus nyata, tiket 13).
const PREV_FILE = "0042-review-kustomisasi-workflow.html";
const NEXT_FILE = "0046-kasus-approval-diskon.html";
// Kata kunci dicari di HTML mentah.
const KEYWORDS = {
  "0043": ["compose.prod.yaml", "--workers", "workers = ", "proxy_mode", "X-Forwarded-Host", "X-Forwarded-For",
    "/websocket", "8072", "gevent", "max_cron_threads", "limit_memory_hard", "limit_time_real", "(#CPU * 2) + 1",
    "list_db", "dbfilter", "admin_passwd", "PASSWORD_FILE", "/run/secrets/", "POSTGRES_PASSWORD_FILE", "secrets:",
    "nginx", "restart: unless-stopped", "ports", "0.0.0.0", "client_max_body_size", "build", "--dev",
    "${SNAPSHOT:-m02-setup}", ".env", "docker compose -f compose.prod.yaml", "run --rm"],
  "0044": ["'version'", "19.0.1.7.0", "adapt_version", "latest_version", "migrations/", "upgrades/", "pre-", "post-",
    "end-", "migrate(cr, version)", "_init_column", "-u sinar_service", "--stop-after-init", "Running upgrade",
    "cr.execute", "cr.rowcount", "pg_dump", "filestore", "odoo db dump", "odoo db load", "dump.sql", "manifest.json",
    "neutralize", "list_db"],
  "0045": ["OWL", "'assets'", "web.assets_backend", "static/src", "@web/core/utils/patch", "patch(",
    "CharField.prototype", "super.parse", "registry", "@odoo/owl", "?debug=assets", "resModel", "setup()",
    "subclass", "widget="],
};
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS });

const LAB = path.join(ROOT, "odoo", "lab");
const SNAP = path.join(LAB, "m11-produksi");
const PREV = path.join(LAB, "m10-report-testing");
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

// Spec, struktur lab: snapshot berisi semua addon pada akhir modul (m11 dimulai sebagai salinan m10).
test("m11-produksi holds every m10 addon; sinar_sale, sinar_stock and klien/ are unchanged", () => {
  assert.deepEqual(fs.readdirSync(SNAP).filter(f => !f.startsWith(".")).sort(),
    ["klien", "sinar_sale", "sinar_service", "sinar_stock"]);
  ["sinar_sale", "sinar_stock", "klien"].forEach(a => {
    assert.deepEqual(files(path.join(SNAP, a)), files(path.join(PREV, a)), `${a} m11 = salinan m10`);
    files(path.join(PREV, a)).forEach(f => assert.equal(read(SNAP, a, f), read(PREV, a, f), `${a}/${f} berubah`));
  });
  files(path.join(PREV, "sinar_service")).forEach(f =>
    assert.ok(fs.existsSync(path.join(SNAP, "sinar_service", f)), `sinar_service/${f} hilang dari m11`));
});

// Baca sinar_service tanpa Odoo: manifest, field dan method model permintaan, fungsi migrate di migrations/.
const PARSE = `
import ast, json, sys, pathlib
addon = pathlib.Path(sys.argv[1])
def lit(x):
    try: return ast.literal_eval(x)
    except Exception: return "<expr>"
manifest = ast.literal_eval((addon / "__manifest__.py").read_text())
src = (addon / "models" / "service_request.py").read_text()
fields_, methods = {}, {}
for node in ast.parse(src).body:
    if isinstance(node, ast.ClassDef):
        for st in node.body:
            if isinstance(st, ast.Assign) and isinstance(st.value, ast.Call) and getattr(st.value.func, "attr", "") and getattr(st.value.func.value, "id", "") == "fields":
                fields_[st.targets[0].id] = {"type": st.value.func.attr, "args": [lit(a) for a in st.value.args],
                                             "kwargs": {k.arg: lit(k.value) for k in st.value.keywords}}
            elif isinstance(st, ast.FunctionDef):
                methods[st.name] = ast.get_source_segment(src, st)
migrations = []
for f in sorted((addon / "migrations").rglob("*.py")) if (addon / "migrations").exists() else []:
    msrc = f.read_text()
    funcs = {n.name: {"args": [a.arg for a in n.args.args], "src": ast.get_source_segment(msrc, n)}
             for n in ast.parse(msrc).body if isinstance(n, ast.FunctionDef)}
    imports = [ast.unparse(n) for n in ast.parse(msrc).body if isinstance(n, (ast.Import, ast.ImportFrom))]
    migrations.append({"file": str(f.relative_to(addon)), "funcs": funcs, "imports": imports})
print(json.dumps({"manifest": manifest, "fields": fields_, "methods": methods, "migrations": migrations}))
`;
let parsed;
const service = () => {
  if (!parsed) {
    const r = spawnSync("python3", ["-I", "-c", PARSE, path.join(SNAP, "sinar_service")], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    parsed = JSON.parse(r.stdout);
  }
  return parsed;
};

// Lesson 0044: versi manifest naik → -u menjalankan skrip di migrations/<versi>/ (odoo/modules/migration.py 19.0).
test("sinar_service: version bump to 19.0.1.7.0 with a stored closed_by_id set when a request is done", { skip }, () => {
  const { manifest, fields, methods } = service();
  assert.equal(manifest.version, "19.0.1.7.0");
  const f = fields.closed_by_id;
  assert.ok(f, "field closed_by_id belum ada");
  assert.equal(f.type, "Many2one");
  assert.equal(f.args[0], "res.users");
  assert.equal(f.kwargs.copy, false);
  assert.equal(f.kwargs.readonly, true);
  assert.ok(!("compute" in f.kwargs) && !("default" in f.kwargs),
    "tanpa compute/default: baris lama tidak terisi otomatis, itu tugas migration script");
  assert.match(methods.action_done, /'closed_by_id': self\.env\.uid/);
  const view = read(SNAP, "sinar_service", "views", "service_request_views.xml");
  assert.match(view, /<field name="closed_by_id"\/>/, "form menampilkan closed_by_id");
});

test("sinar_service: post migration fills closed_by_id for old done requests with plain SQL", { skip }, () => {
  const { migrations } = service();
  assert.deepEqual(migrations.map(m => m.file), ["migrations/19.0.1.7.0/post-fill_closed_by.py"]);
  const m = migrations[0];
  // exec_script menerima tepat (cr, version) atau (_cr, _version), migration.py VALID_MIGRATE_PARAMS 19.0.
  assert.deepEqual(m.funcs.migrate.args, ["cr", "version"]);
  const src = m.funcs.migrate.src;
  assert.match(src, /cr\.execute\(/);
  assert.match(src, /UPDATE sinar_service_request/);
  assert.match(src, /SET closed_by_id = COALESCE\(user_id, write_uid\)/);
  assert.match(src, /WHERE state = 'done' AND closed_by_id IS NULL/, "idempoten: hanya baris yang belum terisi");
  assert.match(src, /cr\.rowcount/);
  assert.doesNotMatch(src, /\.commit\(\)/, "loader yang commit, bukan skrip");
  assert.ok(!m.imports.some(i => /odoo\.upgrade/.test(i)), "tanpa odoo.upgrade.util (paket terpisah, tidak ada di image)");
});

// Lesson 0045: asset bundle di manifest + patch komponen OWL. Path impor dicek ke source 19.0 saat menulis:
// addons/web/static/src/core/utils/patch.js (export function patch(objToPatch, extension)) dan
// addons/web/static/src/views/fields/char/char_field.js (export class CharField, method parse(value)).
test("sinar_service: web.assets_backend loads static/src and the addon depends on web", { skip }, () => {
  const { manifest } = service();
  assert.ok(manifest.depends.includes("web"), "memakai bundle dan modul JS addon web → depends web");
  assert.deepEqual(manifest.assets, { "web.assets_backend": ["sinar_service/static/src/**/*"] });
  assert.deepEqual(files(path.join(SNAP, "sinar_service", "static")), ["src/serial_number_field_patch.js"]);
});

test("serial_number_field_patch.js patches CharField.prototype.parse, scoped to the serial number field", () => {
  const js = read(SNAP, "sinar_service", "static", "src", "serial_number_field_patch.js");
  assert.match(js, /^import \{ patch \} from "@web\/core\/utils\/patch";$/m);
  assert.match(js, /^import \{ CharField \} from "@web\/views\/fields\/char\/char_field";$/m);
  assert.match(js, /patch\(CharField\.prototype, \{/, "patch prototype, bukan kelas (docs patching_code.rst)");
  assert.match(js, /parse\(value\) \{\s*\n\s*const parsed = super\.parse\(value\);/, "method biasa + super");
  assert.match(js, /this\.props\.record\.resModel === "sinar\.service\.request"/);
  assert.match(js, /this\.props\.name === "serial_number"/);
  assert.match(js, /toUpperCase\(\)/);
  assert.doesNotMatch(js, /@odoo-module/, "file di static/src otomatis jadi modul (19.0)");
  assert.doesNotMatch(js, /_super|patch\([^,]+, "/, "bukan API patch ≤ 16");
});

test("sinar_service tests cover closed_by_id", { skip }, () => {
  const src = read(SNAP, "sinar_service", "tests", "test_service_request.py");
  assert.match(src, /def test_\w*closed_by\w*\(self\):[\s\S]*?closed_by_id/);
});

// Lesson 0043: compose produksi (dibaca, tidak dijalankan). Atribut dicek ke docs Compose dan image resmi:
// secrets → /run/secrets/<nama> (docs.docker.com use-secrets), PASSWORD_FILE (odoo/docker 19.0 entrypoint.sh L5-L7),
// POSTGRES_PASSWORD_FILE (docker-library postgres "Docker Secrets"), ports tanpa host IP = 0.0.0.0 (workload-spec).
const block = (yaml, svc) => (yaml.match(new RegExp(`^  ${svc}:\\n((?:    .*\\n|\\n)*)`, "m")) || [])[1] || "";

test("compose.prod.yaml: own project name, built image without code bind mount, secrets, no published Odoo port", () => {
  const y = read(LAB, "compose.prod.yaml");
  assert.match(y, /^name: sinar-prod$/m, "nama project sendiri: volume dan container tidak tercampur dengan lab dev");
  const odoo = block(y, "odoo");
  assert.match(odoo, /build:\n\s+context: \.\n\s+dockerfile: prod\/Dockerfile/);
  assert.match(odoo, /restart: unless-stopped/);
  assert.doesNotMatch(odoo, /ports:/, "Odoo tidak dipublikasikan; hanya lewat nginx");
  assert.doesNotMatch(odoo, /m\d\d-|extra-addons|--dev/, "tanpa bind mount kode dan tanpa --dev");
  assert.match(odoo, /PASSWORD_FILE: \/run\/secrets\/pg_password/);
  assert.match(odoo, /secrets:\n\s+- pg_password/);
  assert.match(odoo, /- \.\/prod\/odoo\.conf:\/etc\/odoo\/odoo\.conf:ro/);
  assert.match(odoo, /- odoo-data:\/var\/lib\/odoo/);
  const db = block(y, "db");
  assert.match(db, /image: postgres:16/);
  assert.match(db, /POSTGRES_PASSWORD_FILE: \/run\/secrets\/pg_password/);
  assert.doesNotMatch(db, /POSTGRES_PASSWORD:/);
  assert.doesNotMatch(db, /ports:/);
  const nginx = block(y, "nginx");
  assert.match(nginx, /image: nginx:1\.30/);
  assert.match(nginx, /- "80:80"/);
  assert.match(nginx, /- "443:443"/);
  assert.match(nginx, /- \.\/prod\/nginx\.conf:\/etc\/nginx\/conf\.d\/default\.conf:ro/);
  assert.match(y, /^secrets:\n  pg_password:\n    file: \.\/prod\/secrets\/pg_password\.txt$/m);
});

test("prod/Dockerfile copies the m11 addons into the image (not into the VOLUME path)", () => {
  const d = read(LAB, "prod", "Dockerfile");
  assert.match(d, /^FROM odoo:19\.0-20261215$/m);
  ["sinar_service", "sinar_sale", "sinar_stock"].forEach(a =>
    assert.match(d, new RegExp(`^COPY m11-produksi/${a} /opt/sinar-addons/${a}$`, "m"), `COPY ${a}`));
  const instructions = d.split("\n").filter(l => !l.startsWith("#")).join("\n");
  assert.doesNotMatch(instructions, /extra-addons|klien/);
});

test("prod/odoo.conf: workers, proxy_mode, limits, one database, no database manager, no db_password", () => {
  const c = read(LAB, "prod", "odoo.conf");
  [/^addons_path = \/opt\/sinar-addons$/m, /^data_dir = \/var\/lib\/odoo$/m, /^proxy_mode = True$/m,
    /^workers = [1-9]\d*$/m, /^max_cron_threads = 1$/m, /^limit_memory_hard = \d+$/m, /^limit_memory_soft = \d+$/m,
    /^limit_time_cpu = \d+$/m, /^limit_time_real = \d+$/m, /^limit_request = \d+$/m, /^db_name = sinar$/m,
    /^dbfilter = \^sinar\$$/m, /^list_db = False$/m, /^admin_passwd =$/m]
    .forEach(re => assert.match(c, re));
  // entrypoint.sh hanya meneruskan --db_password (dari PASSWORD_FILE) kalau opsi itu tidak ada di $ODOO_RC.
  assert.doesNotMatch(c, /^\s*db_(password|host|user|port)\s*=/m);
  assert.doesNotMatch(c, /dev_mode|^\s*dev\s*=/m);
});

// Contoh nginx dari docs 19.0 deploy.rst (HTTPS, Configuration sample), upstream diarahkan ke service odoo.
test("prod/nginx.conf: HTTPS redirect, /websocket to the gevent port, forwarded headers, larger upload limit", () => {
  const n = read(LAB, "prod", "nginx.conf");
  assert.match(n, /upstream odoo \{\s*server odoo:8069;\s*\}/);
  assert.match(n, /upstream odoochat \{\s*server odoo:8072;\s*\}/);
  assert.match(n, /listen 80;[\s\S]*?rewrite \^\(\.\*\) https:\/\/\$host\$1 permanent;/);
  assert.match(n, /listen 443 ssl;/);
  assert.match(n, /location \/websocket \{[\s\S]*?proxy_pass http:\/\/odoochat;[\s\S]*?proxy_set_header Upgrade \$http_upgrade;/);
  const root = (n.match(/location \/ \{([\s\S]*?)\}/) || [])[1] || "";
  ["X-Forwarded-Host $http_host", "X-Forwarded-For $proxy_add_x_forwarded_for", "X-Forwarded-Proto $scheme"]
    .forEach(h => assert.ok(root.includes(`proxy_set_header ${h};`), `location / belum meneruskan ${h}`));
  assert.match(root, /proxy_pass http:\/\/odoo;/);
  assert.match(n, /client_max_body_size \d+m;/);
});

test("prod/README.md explains the secret file, certificates and the commands; secrets are not committed", () => {
  const r = read(LAB, "prod", "README.md");
  ["pg_password.txt", "certs/", "docker compose -f compose.prod.yaml", "run --rm odoo --", "-u sinar_service"]
    .forEach(s => assert.ok(r.includes(s), `prod/README.md: ${s}`));
  assert.ok(!fs.existsSync(path.join(LAB, "prod", "secrets", "pg_password.txt")), "secret tidak di-commit");
  assert.match(read(LAB, "prod", ".gitignore"), /^secrets\/$/m);
});

// Lesson 0043: compose.yaml dev memakai interpolasi supaya pembaca bisa memilih snapshot tanpa mengedit file.
test("compose.yaml picks the snapshot via ${SNAPSHOT:-m02-setup}; README explains it", () => {
  assert.match(read(LAB, "compose.yaml"), /- \.\/\$\{SNAPSHOT:-m02-setup\}:\/mnt\/extra-addons/);
  const readme = read(LAB, "README.md");
  assert.ok(readme.includes("SNAPSHOT=m11-produksi docker compose up -d"), "README: contoh SNAPSHOT=…");
  assert.ok(readme.includes("`m11-produksi/`"), "README: baris snapshot m11");
  assert.ok(readme.includes("`compose.prod.yaml`"), "README: baris compose.prod.yaml");
});

// Lesson-lesson modul ini.
test("0042 now links forward to 0043", () => {
  const html = od.readLesson("0042");
  const nav = (html.match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, new RegExp(`<a href="${LESSONS["0043"].file}" rel="next">`));
  assert.doesNotMatch(html, /\(segera\)/);
});

const cites = (n, quote, file) => assert.match(od.readLesson(n),
  new RegExp(`${quote}[\\s\\S]{0,700}<sup class="cite"><a href="https://github\\.com/${file}#L\\d+`),
  `${n}: "${quote}" butuh sitasi ke ${file}`);

test("modul Produksi quotes 19.0 sources with cites", () => {
  cites("0043", "\\(#CPU \\* 2\\) \\+ 1", "odoo/documentation/blob/19\\.0/content/administration/on_premise/deploy\\.rst");
  cites("0043", "PASSWORD_FILE", "odoo/docker/blob/master/19\\.0/entrypoint\\.sh");
  cites("0043", "proxy_mode", "odoo/odoo/blob/19\\.0/odoo/http\\.py");
  cites("0044", "Running upgrade", "odoo/odoo/blob/19\\.0/odoo/modules/migration\\.py");
  cites("0044", "_init_column", "odoo/odoo/blob/19\\.0/odoo/orm/models\\.py");
  cites("0044", "dump\\.sql", "odoo/odoo/blob/19\\.0/odoo/service/db\\.py");
  cites("0045", "@web/core/utils/patch", "odoo/documentation/blob/19\\.0/content/developer/reference/frontend/patching_code\\.rst");
  cites("0045", "web\\.assets_backend", "odoo/documentation/blob/19\\.0/content/developer/reference/frontend/assets\\.rst");
});

test("module lessons link the lab files they discuss", () => {
  const has = (n, f) => assert.ok(od.readLesson(n).includes(`href="../lab/${f}"`), `${n} belum menautkan ${f}`);
  ["compose.prod.yaml", "compose.yaml", "prod/Dockerfile", "prod/odoo.conf", "prod/nginx.conf", "prod/README.md"]
    .forEach(f => has("0043", f));
  has("0044", "m11-produksi/sinar_service/__manifest__.py");
  has("0044", "m11-produksi/sinar_service/migrations/19.0.1.7.0/post-fill_closed_by.py");
  has("0044", "m11-produksi/sinar_service/models/service_request.py");
  has("0045", "m11-produksi/sinar_service/__manifest__.py");
  has("0045", "m11-produksi/sinar_service/static/src/serial_number_field_patch.js");
});
