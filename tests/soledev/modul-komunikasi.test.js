// Run from repo root: node --test
// Track Sole Dev, modul Komunikasi berkelanjutan (0033–0037): cakupan topik, pola lesson inti (contoh lengkap .transcript/artefak →
// "Kenapa ini bekerja" dengan transkrip jangan vs lakukan → bank soal), benang merah CV Maju Bersama dari pembangunan irisan pertama
// sampai tiga bulan setelah cutover: update mingguan + kabar buruk lebih awal (pesan jadi untuk Pak Hendra), training user + champion,
// satu pintu permintaan + batas respons, runbook + akses darurat + handover (bus factor), laporan dampak before/after untuk Pak Hendra.
// Teknik komunikasi diajarkan sebagai praktik tanpa cite (spec); angka laporan dampak harus konsisten dengan lesson 0009/0022/0026.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, tautan) diuji track.test.js.
//
// Disalin dari template modul-peran.test.js (via modul-delivery-ops.test.js); hanya blok KONFIGURASI MODUL dan test khusus yang berubah.
const test = require("node:test");
const assert = require("node:assert/strict");
const { forTrack, assertCitesNumbered } = require("../helpers.js");

const sd = forTrack("soledev");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Komunikasi berkelanjutan";
const GLOSSARY_SECTION = "## Komunikasi berkelanjutan";
const PREFIX = "kom-";
const LESSONS = {
  "0033": { file: "0033-update-progres.html", topics: ["kom-update-mingguan", "kom-kabar-buruk"] },
  "0034": { file: "0034-training-user.html", topics: ["kom-pelatihan-user", "kom-champion-user"] },
  "0035": { file: "0035-satu-pintu-permintaan.html", topics: ["kom-satu-pintu", "kom-batas-respons"] },
  "0036": { file: "0036-dokumentasi-dan-bus-factor.html", topics: ["kom-runbook", "kom-bus-factor"] },
  "0037": { file: "0037-mengukur-dampak.html", topics: ["kom-before-after", "kom-laporan-dampak"] },
};
const PREV_FILE = "0032-review-keputusan-teknis.html";
const NEXT_FILE = "0038-review-ops-komunikasi.html";
const CITED = [];
const KEYWORDS = ["update mingguan", "kabar buruk", "titik pembaruan", "pilihan", "panduan singkat", "champion user", "mode latihan",
  "satu pintu", "daftar permintaan", "batas respons", "prioritas", "runbook", "akses darurat", "handover", "bus factor",
  "password manager", "dev cadangan", "before/after", "baseline", "jam hemat", "laporan dampak", "irisan pertama", "cutover",
  "Pak Hendra", "Bu Rina", "Dodi", "Bu Sari", "admin order"];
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
const table = (html, ...words) => tables(html).find(t => words.every(w => t.includes(w)));

test("0033 shows a finished weekly update and an early bad-news message with options for Pak Hendra", () => {
  const html = sd.readLesson("0033");
  const update = table(html, "Update mingguan");
  assert.ok(update, "0033 butuh update mingguan jadi untuk Pak Hendra");
  ["Status", "Selesai minggu ini", "Minggu depan", "Butuh dari Bapak", "Risiko"].forEach(k =>
    assert.ok(update.includes(k), `update mingguan 0033 belum memuat "${k}"`));
  const bad = table(html, "Kabar buruk");
  assert.ok(bad, "0033 butuh pesan kabar buruk jadi");
  ["Pilihan A", "Pilihan B", "Saran saya"].forEach(k => assert.ok(bad.includes(k), `pesan kabar buruk 0033 belum memuat "${k}"`));
});

test("0034 has an illustrated one-page guide and a champion user per bagian", () => {
  const html = sd.readLesson("0034");
  assert.match(html, /<svg class="diagram"/, "0034: panduan singkat bergambar (svg)");
  const guide = table(html, "Panduan singkat", "Langkah");
  assert.ok(guide, "0034 butuh panduan singkat per langkah");
  const champ = table(html, "Champion", "Bagian");
  assert.ok(champ, "0034 butuh tabel champion user per bagian");
  ["Dodi", "Bu Rina", "Admin order"].forEach(k => assert.ok(champ.includes(k), `tabel champion 0034 belum memuat "${k}"`));
});

test("0035 has request categories with response limits and a filled request list", () => {
  const html = sd.readLesson("0035");
  const kinds = table(html, "Jenis permintaan", "Batas respons");
  assert.ok(kinds, "0035 butuh tabel jenis permintaan + batas respons");
  ["Darurat", "Gangguan", "Permintaan baru"].forEach(k => assert.ok(kinds.includes(k), `tabel batas respons 0035 belum memuat "${k}"`));
  const list = table(html, "Daftar permintaan", "Status");
  assert.ok(list, "0035 butuh contoh daftar permintaan terisi");
});

test("0036 has a runbook, an emergency-access list without passwords, and a handover checklist", () => {
  const html = sd.readLesson("0036");
  assert.ok(table(html, "Runbook", "Langkah"), "0036 butuh contoh runbook");
  const access = table(html, "Akses darurat");
  assert.ok(access, "0036 butuh daftar akses darurat");
  assert.ok(access.includes("password manager"), "akses darurat merujuk password manager, bukan menulis password");
  assert.ok(table(html, "Handover"), "0036 butuh checklist handover");
});

test("0037 shows a before/after impact report for Pak Hendra with numbers consistent with earlier lessons", () => {
  const html = sd.readLesson("0037");
  const report = table(html, "Laporan dampak", "Sebelum", "Sesudah");
  assert.ok(report, "0037 butuh laporan dampak sebelum/sesudah");
  // Baseline dari lesson 0009 (jam Bu Sari, tarif per jam), 0022 (biaya masalah), 0008 (telepon harga nego).
  ["66 jam", "Rp37.500", "18 order"].forEach(k => assert.ok(html.includes(k), `0037: baseline "${k}" dari lesson sebelumnya`));
  assert.ok(html.includes("Rp4 juta"), "0037: dibandingkan dengan biaya masalah ±Rp4 juta/bulan (0022)");
  assert.ok(/[Bb]elum/.test(report), "laporan dampak jujur menyebut yang belum berhasil");
});
