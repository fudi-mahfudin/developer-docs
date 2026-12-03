// Run from repo root: node --test
// Track Sole Dev, modul Peran sole dev (0001–0003): cakupan topik, pola lesson inti (contoh lengkap .transcript →
// "Kenapa ini bekerja" dengan jangan vs lakukan → bank soal), benang merah CV Maju Bersama, prinsip inti, diagram
// alur kerja, dan menjawab "ceritakan saat…" tanpa STAR.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, tautan) diuji track.test.js.
//
// TEMPLATE untuk modul lain: salin file ini, ganti blok KONFIGURASI MODUL, lalu ganti test khusus lesson di bagian bawah.
const test = require("node:test");
const assert = require("node:assert/strict");
const { forTrack, assertCitesNumbered } = require("../helpers.js");

const sd = forTrack("soledev");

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

const NUMS = Object.keys(LESSONS);

test(`modul ${MODULE}: topics, prefix ${PREFIX}, >=2 mc per topic, >=1 oral per lesson`, () => {
  sd.assertModuleTopics(LESSONS, PREFIX);
});

test(`modul ${MODULE}: lessons are listed as tersedia in the index`, () => {
  sd.assertListedAsTersedia(LESSONS);
});

test(`modul ${MODULE} covers the spec keywords`, () => {
  const html = NUMS.map(sd.readLesson).join("\n");
  KEYWORDS.forEach(k => assert.ok(html.includes(k), `belum membahas ${k}`));
});

test(`modul ${MODULE}: each core lesson follows concept → full example → "Kenapa ini bekerja" → bank`, () => {
  NUMS.forEach(n => {
    const html = sd.readLesson(n);
    assert.equal((html.match(/<div class="win">/g) || []).length, 1, `${n}: harus tepat satu target`);
    assert.match(html, new RegExp(`<div class="kicker">Lesson ${n} · Sole Dev · Modul ${MODULE} · ±20 menit</div>`), `${n}: kicker`);
    assert.ok(html.includes("CV Maju Bersama"), `${n}: benang merah CV Maju Bersama`);
    assert.match(html, /<div class="transcript[ "]/, `${n}: butuh contoh lengkap .transcript`);
    assert.match(html, /<p class="line persona"><span class="speaker">/, `${n}: transkrip butuh ucapan persona`);
    assert.match(html, /<p class="line dev"><span class="speaker">Dev<\/span>/, `${n}: transkrip butuh ucapan Dev`);
    assert.match(html, /<h2>[^<]*Kenapa ini bekerja[^<]*<\/h2>/, `${n}: butuh <h2> "Kenapa ini bekerja"`);
    assert.match(html, /Jangan/, `${n}: analisis butuh contoh "jangan"`);
    assert.match(html, /Lakukan/, `${n}: analisis butuh contoh "lakukan"`);
    const why = html.indexOf("Kenapa ini bekerja");
    assert.ok(html.indexOf('class="transcript') < why, `${n}: contoh lengkap muncul sebelum analisis`);
    assert.ok(why < html.indexOf('class="quiz"'), `${n}: analisis muncul sebelum bank soal`);
    if (CITED.includes(n) || html.includes('class="cite"')) assertCitesNumbered(html, n);
    LESSONS[n].topics.forEach(t =>
      assert.match(html, new RegExp(`data-bank-lesson="${n}" data-bank-topic="${t}"`), `${n}: kuis ${t} belum dirender`));
    const blocks = (html.match(/Lulus (jika|kalau) minimal 4 dari 6\./g) || []).length;
    assert.equal(blocks, sd.lessonQuestions(n).oral.length, `${n}: blok lisan statis = soal lisan bank`);
  });
});

test(`modul ${MODULE}: GLOSSARY section lists every topic slug of the module`, () => {
  const section = sd.section("GLOSSARY.md", GLOSSARY_SECTION);
  NUMS.forEach(n => LESSONS[n].topics.forEach(t => assert.ok(section.includes(`\`${t}\` (${n})`), `GLOSSARY: slug ${t} (${n})`)));
});

test(`modul ${MODULE} nav: ${PREV_FILE} → ${NUMS.join(" → ")} → ${NEXT_FILE}`, () => {
  const files = [PREV_FILE, ...NUMS.map(n => LESSONS[n].file), NEXT_FILE];
  NUMS.forEach((n, i) => {
    const nav = (sd.readLesson(n).match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
    assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m => m[1]), [files[i], files[i + 2]], `${n}: nav`);
  });
});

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
