// Run from repo root: node --test
// Track Sole Dev, penutup: tiga cheat sheet di soledev/reference/ (spec bagian Reference) yang merangkum lesson yang sudah ada,
// ditautkan dari index, ROADMAP, GLOSSARY (bagian Mock), dan lesson 0040; plus konsistensi dokumen track:
// - pertanyaan-penggali.html: pertanyaan per tahap alur wawancara 0011 (urutan sama), masing-masing dengan versi buruknya (0004–0011).
// - template-one-pager.html: template catatan kebutuhan (0011) + one-pager scope (0018) + estimasi (0017), dengan contoh CV Maju Bersama.
// - rubrik-role-play.html: babak 0003, rubrik lima dimensi dengan skor 1–4 (0039/0040), daftar periksa operasional 0027–0031.
// - 0003 menyebut skala skor yang sama; setiap URL cite di lesson dan reference tercatat di RESOURCES.md, dan sebaliknya.
// Aturan umum (tanpa tautan ke track lain, cite hanya sumber primer) diuji track.test.js untuk semua file di reference/.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, forTrack, assertCitesNumbered } = require("../helpers.js");

const sd = forTrack("soledev");
const read = sd.read;
const lessonFile = num => fs.readdirSync(path.join(ROOT, "soledev", "lessons")).find(f => f.startsWith(`${num}-`));
const text = html => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const inOrder = (html, keys, label) => {
  const idx = keys.map(k => { const i = html.indexOf(k); assert.ok(i >= 0, `${label}: belum ada ${k}`); return i; });
  assert.deepEqual(idx, [...idx].sort((a, b) => a - b), `${label}: urutan ${keys.join(" → ")}`);
};

const REFS = {
  "pertanyaan-penggali.html": {
    lessons: ["0004", "0005", "0006", "0007", "0008", "0009", "0010", "0011"],
    facts: ["Kapan terakhir", "Lalu apa yang Ibu lakukan?", "Kalau masalah ini beres", "Apa yang saya lewatkan atau salah tangkap",
      "Menurut Ibu", "Kalau nanti", "Betul, kan", "Fiturnya apa saja", "jadi yang saya tangkap"],
    cites: false,
  },
  "template-one-pager.html": {
    lessons: ["0011", "0012", "0014", "0015", "0016", "0017", "0018"],
    facts: ["K1.", "K8.", "Tidak termasuk", "Definisi selesai", "Titik pembaruan", "16–28 hari kerja", "4–7 minggu", "Rekap piutang",
      "Necessary", "Unambiguous", "Singular", "Complete", "Feasible", "Verifiable", "Asumsi:"],
    cites: true,
  },
  "rubrik-role-play.html": {
    lessons: ["0003", "0027", "0028", "0029", "0030", "0031", "0039", "0040"],
    facts: ["1–4", "≥ 15", "dimensi bernilai 1", "3-2-1", "uji restore", "least privilege", "MFA", "password manager", "offboarding",
      "uptime", "3 x 24 jam", "rollback", "postmortem", "bukan nasihat hukum"],
    cites: true,
  },
};
const FILES = Object.keys(REFS);

Object.entries(REFS).forEach(([file, { lessons, facts, cites }]) => {
  test(`reference ${file}: shared style, kicker, links back to its lessons and the index, summarises their facts`, () => {
    const html = read(`reference/${file}`);
    assert.match(html, /href="\.\.\/\.\.\/assets\/style\.css"/);
    assert.match(html, /<body class="reference">/);
    assert.match(html, /<div class="kicker">Reference · Sole Dev · /);
    lessons.forEach(n => assert.ok(html.includes(`href="../lessons/${lessonFile(n)}"`), `${file}: belum menautkan lesson ${n}`));
    [...html.matchAll(/href="\.\.\/lessons\/([\w-]+\.html)"/g)].forEach(m =>
      assert.ok(fs.existsSync(path.join(ROOT, "soledev", "lessons", m[1])), `${file}: ${m[1]} tidak ada`));
    assert.ok(html.includes('href="../index.html"'), `${file}: belum menautkan indeks`);
    FILES.filter(f => f !== file).forEach(f => assert.ok(html.includes(`href="${f}"`), `${file}: belum menautkan cheat sheet ${f}`));
    const t = text(html);
    facts.forEach(k => assert.ok(t.includes(k), `${file}: belum memuat ${k}`));
    if (cites) assertCitesNumbered(html, file);
  });
});

test("pertanyaan-penggali follows the 0011 interview flow, and every stage has a good and a bad version", () => {
  const html = read("reference/pertanyaan-penggali.html");
  const STAGES = ["Pembuka", "Kejadian nyata", "Akar masalah", "Dampak", "Stakeholder", "Playback", "Langkah berikutnya"];
  const heads = [...html.matchAll(/<h2>(\d+)\. ([^<]+)<\/h2>/g)].map(m => m[2]);
  STAGES.forEach((s, i) => assert.ok((heads[i] || "").startsWith(s), `tahap ${i + 1} harus ${s}, ada ${heads[i]}`));
  const parts = html.split(/<h2>\d+\. /).slice(1, STAGES.length + 1);
  parts.forEach((p, i) => {
    assert.match(p, /<th>Lakukan<\/th>/, `${STAGES[i]}: kolom Lakukan`);
    assert.match(p, /<th>Jangan<\/th>/, `${STAGES[i]}: kolom Jangan (versi buruk)`);
    assert.ok((p.match(/<tr><td>/g) || []).length >= 2, `${STAGES[i]}: minimal dua pertanyaan`);
  });
});

test("template-one-pager has the blank templates before the filled CV Maju Bersama examples", () => {
  const html = read("reference/template-one-pager.html");
  inOrder(html, ["<h2>1. Template catatan kebutuhan", "<h2>2. Contoh terisi: catatan kebutuhan", "<h2>3. Template one-pager",
    "<h2>4. Contoh terisi: one-pager"], "template-one-pager");
  const t = text(html);
  ["Masalah", "Akar", "Terdampak / memutuskan", "Kebutuhan", "Batasan", "Bukti", "Terbuka"].forEach(k => assert.ok(t.includes(k), `catatan: ${k}`));
  ["Tujuan", "Scope", "Jadwal", "Estimasi", "Asumsi", "Risiko", "Pertanyaan terbuka", "Persetujuan"].forEach(k => assert.ok(t.includes(k), `one-pager: ${k}`));
  assert.ok(t.includes("CV Maju Bersama") && t.includes("Pak Hendra"), "contoh terisi CV Maju Bersama");
});

test("rubrik-role-play: babak of 0003, the five rubric items with the 1–4 scale, then the ops checklist in lesson order", () => {
  const html = read("reference/rubrik-role-play.html");
  const t = text(html);
  ["Pembuka", "Gali kebutuhan", "Scope + estimasi", "Solusi + risiko", "Penutup"].forEach(b => assert.ok(t.includes(b), `babak ${b}`));
  ["Menggali masalah", "Bahasa bisnis", "Scope dan trade-off", "Solusi yang bisa dirawat", "Kejujuran dan kendali"]
    .forEach(r => assert.match(html, new RegExp(`<tr><td>${r}</td>`), `baris rubrik ${r}`));
  inOrder(html, ["<h2>1. Babak", "<h2>2. Rubrik", "<h2>3. Daftar periksa operasional", "<h3>Backup", "<h3>Monitoring",
    "<h3>Akun dan akses", "<h3>Data pribadi", "<h3>Insiden"], "rubrik-role-play");
});

test("0003 introduces the same 1–4 score scale in its rubric section", () => {
  const html = sd.readLesson("0003");
  const section = html.slice(html.indexOf("<h2>2. Rubrik penilaian</h2>"), html.indexOf("<h2>3. "));
  const t = text(section);
  ["1–4", "≥ 15", "bernilai 1"].forEach(k => assert.ok(t.includes(k), `0003 rubrik belum menyebut ${k}`));
});

test("the three references are linked from the index, ROADMAP, GLOSSARY Mock section, and lesson 0040", () => {
  const index = read("index.html");
  const roadmap = read("ROADMAP.md");
  const glossary = sd.section("GLOSSARY.md", "## Mock");
  const mock = sd.readLesson("0040");
  assert.doesNotMatch(index, /Cheat sheet \(segera\)/);
  FILES.forEach(f => {
    assert.ok(index.includes(`href="reference/${f}"`), `index belum menautkan ${f}`);
    assert.ok(roadmap.includes(`(reference/${f})`), `ROADMAP belum menautkan ${f}`);
    assert.ok(glossary.includes(`reference/${f}`), `GLOSSARY Mock belum menyebut ${f}`);
    assert.ok(mock.includes(`href="../reference/${f}"`), `0040 belum menautkan ${f}`);
  });
});

test("RESOURCES Knowledge lists exactly the pages cited by lessons and references", () => {
  const resources = read("RESOURCES.md");
  const knowledge = resources.slice(resources.indexOf("## Knowledge"), resources.indexOf("## Bacaan"));
  const listed = new Set([...knowledge.matchAll(/^- \[[^\]]+\]\((https?:[^)]+)\)/gm)].map(m => m[1]));
  const pages = [...fs.readdirSync(path.join(ROOT, "soledev", "lessons")).map(f => `lessons/${f}`), ...FILES.map(f => `reference/${f}`)];
  const cited = new Set(pages.flatMap(p => [...read(p).matchAll(/<sup class="cite"><a href="([^"]+)"/g)].map(m => m[1])));
  cited.forEach(u => assert.ok(listed.has(u), `RESOURCES belum mencantumkan ${u}`));
  listed.forEach(u => assert.ok(cited.has(u), `RESOURCES mencantumkan ${u}, tetapi tidak dicite lesson atau reference mana pun`));
});
