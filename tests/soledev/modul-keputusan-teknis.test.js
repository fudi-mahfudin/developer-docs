// Run from repo root: node --test
// Track Sole Dev, modul Keputusan teknis (0020–0024): cakupan topik, pola lesson inti (contoh lengkap .transcript/artefak →
// "Kenapa ini bekerja" dengan transkrip jangan vs lakukan → bank soal), benang merah CV Maju Bersama dan irisan pertama dari
// modul Scope, build vs buy + kriteria, stack membosankan + managed service, biaya total + vendor lock-in (angka ilustratif),
// migrasi data Excel + integrasi WA/akuntansi (cite dokumentasi resmi vendor), catatan keputusan ringan.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, tautan) diuji track.test.js.
//
// Disalin dari template modul-peran.test.js (via modul-gali-kebutuhan.test.js dan modul-scope.test.js); hanya blok KONFIGURASI MODUL dan test khusus yang berubah.
const test = require("node:test");
const assert = require("node:assert/strict");
const { forTrack, assertCitesNumbered } = require("../helpers.js");

const sd = forTrack("soledev");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Keputusan teknis";
const GLOSSARY_SECTION = "## Keputusan teknis";
const PREFIX = "putus-";
const LESSONS = {
  "0020": { file: "0020-build-vs-buy.html", topics: ["putus-build-vs-buy", "putus-kriteria-memilih"] },
  "0021": { file: "0021-stack-membosankan.html", topics: ["putus-stack-membosankan", "putus-managed-service"] },
  "0022": { file: "0022-biaya-total.html", topics: ["putus-biaya-total", "putus-vendor-lock-in"] },
  "0023": { file: "0023-data-lama-dan-integrasi.html", topics: ["putus-migrasi-data", "putus-integrasi"] },
  "0024": { file: "0024-mencatat-keputusan.html", topics: ["putus-catatan-keputusan", "putus-menjelaskan-keputusan"] },
};
const PREV_FILE = "0019-review-peran-gali.html";
const NEXT_FILE = "0025-review-scope.html";
const CITED = ["0023"];
const KEYWORDS = ["build vs buy", "SaaS", "no-code", "spreadsheet saja", "kriteria", "masalah bisnis dulu",
  "sanggup kamu rawat sendiri", "stack membosankan", "managed service", "resume-driven development", "biaya total",
  "langganan", "hosting", "waktu dev", "vendor lock-in", "contoh ilustratif", "migrasi", "data kotor", "rekonsiliasi",
  "integrasi", "WhatsApp", "akuntansi", "sumber kebenaran", "catatan keputusan", "penerus", "tinjau ulang",
  "irisan pertama", "Pak Hendra", "Bu Rina", "Dodi", "Bu Sari"];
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
    assert.match(html, new RegExp(`<div class="kicker">Lesson ${n} · Sole Dev · Modul ${MODULE.replace("&", "&amp;")} · ±20 menit</div>`), `${n}: kicker`);
    assert.ok(html.includes("CV Maju Bersama"), `${n}: benang merah CV Maju Bersama`);
    assert.match(html, /<div class="transcript[ "]/, `${n}: butuh contoh lengkap .transcript`);
    assert.match(html, /<p class="line persona"><span class="speaker">/, `${n}: transkrip butuh ucapan persona`);
    assert.match(html, /<p class="line dev"><span class="speaker">Dev<\/span>/, `${n}: transkrip butuh ucapan Dev`);
    assert.match(html, /<h2>[^<]*Kenapa ini bekerja[^<]*<\/h2>/, `${n}: butuh <h2> "Kenapa ini bekerja"`);
    assert.match(html, /<div class="transcript jangan">\s*<p class="transcript-title">Jangan/, `${n}: butuh transkrip versi buruk`);
    assert.match(html, /<div class="transcript lakukan">\s*<p class="transcript-title">Lakukan/, `${n}: butuh transkrip versi baik`);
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

const tables = html => html.match(/<table>[\s\S]*?<\/table>/g) || [];

test("0020 compares build, SaaS, no-code, and spreadsheet against written criteria tied to K1–K12", () => {
  const html = sd.readLesson("0020");
  const matrix = tables(html).find(t => ["Spreadsheet", "SaaS", "No-code", "Build"].every(k => t.includes(k)) && t.includes("Kriteria"));
  assert.ok(matrix, "0020 butuh tabel perbandingan empat pilihan per kriteria");
  ["K11", "Sanggup dirawat", "Data bisa dibawa keluar"].forEach(k => assert.ok(matrix.includes(k), `matriks 0020 belum memuat "${k}"`));
  assert.ok(html.includes("Pak Hendra yang memutuskan"), "0020: owner yang memutuskan");
});

test("0021 has a filled stack card that names what is deliberately not used", () => {
  const html = sd.readLesson("0021");
  const card = tables(html).find(t => t.includes("Kartu stack") && t.includes("Tidak dipakai"));
  assert.ok(card, "0021 butuh kartu stack terisi dengan baris Tidak dipakai");
  ["database", "backup", "microservices"].forEach(k => assert.ok(card.includes(k), `kartu stack 0021 belum memuat "${k}"`));
});

test("0022 shows a 3-year total cost table with illustrative figures and the cost of the problem", () => {
  const html = sd.readLesson("0022");
  const tco = tables(html).find(t => t.includes("3 tahun") && ["Langganan", "Hosting", "Waktu dev", "Biaya keluar"].every(k => t.includes(k)));
  assert.ok(tco, "0022 butuh tabel biaya total 3 tahun (langganan, hosting, waktu dev, biaya keluar)");
  assert.match(html, /contoh ilustratif/, "0022: angka biaya ditandai sebagai contoh ilustratif");
  assert.ok(html.includes("±Rp1,5 juta"), "0022 membandingkan dengan biaya masalah dari modul gali (laba hilang ±Rp1,5 juta/bulan)");
});

test("0023 shows a cleaning map, reconciliation, and an integration plan with a source of truth per data", () => {
  const html = sd.readLesson("0023");
  assert.ok(tables(html).find(t => t.includes("Nilai lama") && t.includes("Nilai baru") && t.includes("zak")), "0023 butuh tabel pemetaan nilai lama → nilai baru (satuan)");
  assert.ok(tables(html).find(t => t.includes("Sumber kebenaran") && t.includes("Bu Sari")), "0023 butuh tabel sumber kebenaran per data");
  assert.match(html, /wa\.me/, "0023 menyebut tautan click-to-chat WhatsApp (di-cite)");
  assert.match(html, /<sup class="cite"><a href="https:\/\/faq\.whatsapp\.com\//, "0023: fitur WhatsApp di-cite ke dokumentasi resmi");
});

test("0024 contains a filled light decision record and the owner-facing version of the same decision", () => {
  const html = sd.readLesson("0024");
  const record = tables(html).find(t => t.includes("Catatan keputusan"));
  assert.ok(record, "0024 butuh catatan keputusan terisi");
  ["Konteks", "Pilihan", "Keputusan", "Alasan", "Konsekuensi", "Tinjau ulang", "Diputuskan oleh"].forEach(k =>
    assert.ok(record.includes(k), `catatan keputusan 0024 belum memuat "${k}"`));
  assert.ok(html.includes("penerus"), "0024: catatan untuk penerus");
});
