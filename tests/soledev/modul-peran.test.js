// Run from repo root: node --test
// Track Sole Dev, modul Peran sole dev (0001–0003): cakupan topik, pola lesson inti (contoh lengkap .transcript →
// "Kenapa ini bekerja" dengan jangan vs lakukan → bank soal), benang merah CV Maju Bersama, prinsip inti, diagram
// alur kerja, dan menjawab "ceritakan saat…" tanpa STAR.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, tautan) diuji track.test.js.
//
// Pemeriksaan bersama modul (topik, kata kunci, pola lesson inti, kicker, GLOSSARY, nav) ada di _module.js;
// modul baru: blok KONFIGURASI MODUL + moduleTests(...) + test khusus lesson.
const test = require("node:test");
const assert = require("node:assert/strict");
const { sd, moduleTests } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Peran sole dev";                  // nama modul di kicker: "Lesson NNNN · Sole Dev · Modul <MODULE> · ±N menit"
const GLOSSARY_SECTION = "## Peran sole dev";      // heading GLOSSARY.md modul ini
const PREFIX = "peran-";
const LESSONS = {
  "0001": { file: "0001-apa-itu-sole-developer.html", topics: ["peran-peran-rangkap", "peran-prinsip-inti"] },
  "0002": { file: "0002-cv-maju-bersama.html", topics: ["peran-persona", "peran-titik-sakit"] },
  "0003": { file: "0003-ronde-role-play.html", topics: ["peran-format-ronde", "peran-ceritakan-saat"] },
};
const PREV_FILE = "../index.html";                 // lesson sebelum modul (0001: indeks)
const NEXT_FILE = "0004-masalah-bukan-fitur.html"; // lesson pertama modul berikutnya (nama file dari tabel spec)
const CITED = [];                                  // lesson yang wajib punya .cite (0011, 0027, 0029, 0030)
const KEYWORDS = ["analyst", "ops", "support", "masalah bisnis", "termurah", "sanggup kamu rawat sendiri",
  "CV Maju Bersama", "Pak Hendra", "Bu Rina", "Dodi", "Bu Sari", "Excel", "WhatsApp", "titik sakit",
  "role-play", "rubrik", "jargon", "langsung ke solusi", "ceritakan saat", "STAR", "pendekatan saya"];
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, CITED, KEYWORDS });

// --- Test khusus lesson modul ini ---------------------------------------------------------------------------------

test("0001 introduces the four hats and the core principle of the track", () => {
  const html = sd.readLesson("0001");
  ["analyst", "developer", "ops", "support"].forEach(k => assert.ok(html.includes(k), `0001 belum menyebut peran ${k}`));
  ["masalah bisnis dulu", "solusi termurah", "sanggup kamu rawat sendiri"].forEach(k => assert.ok(html.includes(k), `0001 belum menyebut "${k}"`));
});

test("0002 introduces all four personas and diagrams the current Excel + WhatsApp workflow", () => {
  const html = sd.readLesson("0002");
  ["Pak Hendra", "Bu Rina", "Dodi", "Bu Sari"].forEach(p => assert.ok(html.includes(p), `0002 belum memperkenalkan ${p}`));
  assert.match(html, /<svg class="diagram"|<div class="flow">/, "0002 butuh diagram alur kerja");
  const diagram = (html.match(/<svg class="diagram"[\s\S]*?<\/svg>|<div class="flow">[\s\S]*?<\/div>/) || [])[0] || "";
  assert.match(diagram, /Excel/, "diagram belum memuat Excel");
  assert.match(diagram, /WA|WhatsApp/, "diagram belum memuat WhatsApp");
});

test('0003 teaches the role-play rubric and scenario-based "ceritakan saat…" answers without STAR', () => {
  const html = sd.readLesson("0003");
  assert.match(html, /<table>[\s\S]*rubrik|rubrik[\s\S]*<table>/i, "0003 butuh tabel rubrik");
  assert.ok(html.includes("ceritakan saat"), '0003 belum membahas "ceritakan saat…"');
  assert.ok(html.includes("pendekatan saya"), '0003 belum mencontohkan "pendekatan saya…"');
  assert.match(html, /tanpa STAR/, "0003 harus menegaskan jawaban tanpa STAR");
  assert.doesNotMatch(html, /draf-star/, "0003 tidak merujuk draf STAR");
});
