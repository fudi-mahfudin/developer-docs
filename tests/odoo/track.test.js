// Run from repo root: node --test
// Track Odoo development dengan Python (odoo/): index 0001–0051 dengan enam review sebagai seam, setiap lesson
// `tersedia` punya bank soal (kecuali review dan capstone), memuat komponen bersama dari ../../assets/,
// bernavigasi ke lesson tersedia sebelum/sesudahnya, dan tidak merujuk track lain. Lulus juga saat belum ada lesson tersedia.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, forTrack } = require("../helpers.js");

const TRACK = "odoo";
const od = forTrack(TRACK);
const read = od.read;
const index = read("index.html");
const nums = [...index.matchAll(/<span class="num">(\d{4})<\/span>/g)].map(m => m[1]);
const SEAMS = ["0008", "0017", "0025", "0034", "0042", "0050"];

test("odoo index lists lessons 0001–0051 in order, with the six delayed reviews as seams", () => {
  assert.deepEqual(nums, Array.from({ length: 51 }, (_, i) => String(i + 1).padStart(4, "0")));
  const seams = [...index.matchAll(/<li class="[a-z]+ seam"><span class="num">(\d{4})<\/span>/g)].map(m => m[1]);
  assert.deepEqual(seams, SEAMS);
});

const CAPSTONE = "0051";
const listDir = (...p) => {
  const dir = path.join(ROOT, TRACK, ...p);
  return fs.existsSync(dir) ? fs.readdirSync(dir) : [];
};
const questionNums = listDir("assets", "questions").filter(f => /^\d{4}\.js$/.test(f)).map(f => f.slice(0, 4)).sort();
const lessons = [...index.matchAll(/<li class="tersedia[^"]*"><span class="num">(\d{4})<\/span><a class="title" href="(lessons\/[\w-]+\.html)">/g)]
  .map(m => ({ num: m[1], href: m[2] }));
const needsBank = n => !SEAMS.includes(n) && n !== CAPSTONE;

test("odoo: every tersedia lesson except reviews and the capstone has its own question bank, and no bank is orphaned", () => {
  assert.deepEqual(questionNums, lessons.map(l => l.num).filter(needsBank), "bank soal per lesson tersedia non-review");
});

test("odoo track is self-paced: no deadline or clock slots", () => {
  ["index.html", "MISSION.md", "ROADMAP.md"].forEach(f =>
    assert.doesNotMatch(read(f), /\b\d hari\b|malam sebelum|\b\d{2}\.\d{2}–\d{2}\.\d{2}\b/, `${f} menyebut deadline`));
});

test("odoo MISSION records Odoo 19.0 via the official Docker image, Python 3.12, and PostgreSQL 16 in Constraints", () => {
  const constraints = (read("MISSION.md").match(/## Constraints\n([\s\S]*?)(\n## |$)/) || [])[1] || "";
  assert.match(constraints, /Odoo 19\.0/);
  assert.match(constraints, /image Docker resmi/);
  assert.match(constraints, /Python 3\.12/);
  assert.match(constraints, /PostgreSQL 16/);
});

// Spec, bagian Verifikasi: Odoo tidak dijalankan penulis materi, dan NOTES mengatakannya terus terang.
test("odoo NOTES states that the lab code has not been run and sample output is labelled ilustrasi", () => {
  const notes = read("NOTES.md");
  assert.match(notes, /kode lab (belum|tidak) dijalankan/i);
  assert.match(notes, /ilustrasi/);
});

test("odoo RESOURCES lists out-of-scope topics as further reading", () => {
  const extra = (read("RESOURCES.md").match(/## Bacaan lanjutan \(di luar cakupan\)\n([\s\S]*?)(\n## |$)/) || [])[1] || "";
  [/OWL/, /Enterprise/, /Odoo\.sh/, /migrasi/i, /performa/i, /MRP/, /POS/, /Payroll/, /Project/].forEach(re => assert.match(extra, re));
});

// Track mandiri (ADR 0001 aturan 2): dokumen, index, dan lesson tidak menautkan folder track lain.
const OTHER_TRACK = /(href="|\]\()[^")]*\b(sysdesign|nodejs|soledev)\//;
test("odoo track does not link to other tracks", () => {
  ["index.html", "MISSION.md", "ROADMAP.md", "NOTES.md", "RESOURCES.md", "GLOSSARY.md", "lab/README.md",
    ...listDir("lessons").map(f => `lessons/${f}`), ...listDir("reference").map(f => `reference/${f}`)]
    .forEach(f => assert.doesNotMatch(read(f), OTHER_TRACK, `${f}: track mandiri, jangan menautkan track lain`));
});

test("odoo is linked from the root index, the glossary map, and CLAUDE.md", () => {
  assert.match(fs.readFileSync(path.join(ROOT, "index.html"), "utf8"), /href="odoo\/index\.html"/);
  assert.match(fs.readFileSync(path.join(ROOT, "GLOSSARY-MAP.md"), "utf8"), /odoo\/GLOSSARY\.md/);
  const claude = fs.readFileSync(path.join(ROOT, "CLAUDE.md"), "utf8");
  assert.match(claude, /odoo\/GLOSSARY\.md/);
  assert.match(claude, /tests\/\{[^}]*\bodoo\b[^}]*\}\//);
});

test("odoo has the track folders and the lab setup files", () => {
  ["lessons", "reference", "learning-records", "assets/questions", "lab"].forEach(d =>
    assert.ok(fs.statSync(path.join(ROOT, TRACK, d)).isDirectory(), `${d}/ belum ada`));
  ["lab/README.md", "lab/compose.yaml", "lab/odoo.conf"].forEach(f =>
    assert.ok(fs.existsSync(path.join(ROOT, TRACK, f)), `${f} belum ada`));
});

test("all odoo question files run together as browser scripts", () => {
  od.runAsBrowserScripts(questionNums);
});

lessons.forEach(({ num, href }, i) => {
  test(`odoo ${num}: lesson page exists, loads shared assets and its question bank, links its neighbours`, () => {
    const html = read(href);
    assert.match(html, /href="\.\.\/\.\.\/assets\/style\.css"/);
    const kicker = (html.match(/<div class="kicker">([^<]*)</) || [])[1] || "";
    assert.match(kicker, /^Lesson \d{4} · Odoo · /, `${href}: format kicker`);
    assert.ok(kicker.startsWith(`Lesson ${num} `), `${href}: nomor di kicker`);
    if (num === CAPSTONE) assert.match(kicker, /pengecualian durasi/, `${href}: capstone ditandai pengecualian durasi`);
    const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
    scripts.filter(s => !s.startsWith("../assets/questions/")).forEach(s =>
      assert.match(s, /^\.\.\/\.\.\/assets\/[\w-]+\.js$/, `${s}: komponen bersama harus dari ../../assets/`));
    scripts.filter(s => s.startsWith("../assets/questions/")).forEach(s =>
      assert.ok(fs.existsSync(path.join(ROOT, TRACK, "lessons", s)), `${s} tidak ada`));
    if (needsBank(num)) assert.ok(scripts.includes(`../assets/questions/${num}.js`), `lesson belum memuat bank soal ${num}`);
    const nav = (html.match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
    const prev = (lessons[i - 1] || {}).num;
    const next = (lessons[i + 1] || {}).num;
    if (prev) assert.match(nav, new RegExp(`href="${prev}-[\\w-]+\\.html"`), `nav belum menautkan ${prev}`);
    if (next) assert.match(nav, new RegExp(`href="${next}-[\\w-]+\\.html"`), `nav belum menautkan ${next}`);
  });
});

// Spec: contoh kode di teks lesson maksimal 20 baris per blok <pre>; kode lengkap ada di odoo/lab/.
test("odoo lessons keep every code block at 20 lines or fewer", () => {
  lessons.forEach(({ href }) => {
    const html = read(href);
    [...html.matchAll(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g)].forEach(m => {
      const lines = m[1].replace(/\n$/, "").split("\n").length;
      const at = html.slice(0, m.index).split("\n").length;
      assert.ok(lines <= 20, `${href}:${at}: blok kode ${lines} baris`);
    });
  });
});
