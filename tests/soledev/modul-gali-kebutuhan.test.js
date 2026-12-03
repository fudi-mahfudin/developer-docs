// Run from repo root: node --test
// Track Sole Dev, modul Menggali kebutuhan (0004–0011): cakupan topik, pola lesson inti (contoh lengkap .transcript →
// "Kenapa ini bekerja" dengan transkrip jangan vs lakukan → bank soal), benang merah CV Maju Bersama, peta stakeholder,
// glosarium bersama, catatan kebutuhan + playback, order.js alur wawancara, dan .cite ISO/IEC/IEEE 29148 di 0011.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, tautan) diuji track.test.js.
//
// Pemeriksaan bersama modul (topik, kata kunci, pola lesson inti, kicker, GLOSSARY, nav) ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const { sd, moduleTests, table } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Menggali kebutuhan";
const GLOSSARY_SECTION = "## Menggali kebutuhan";
const PREFIX = "gali-";
const LESSONS = {
  "0004": { file: "0004-masalah-bukan-fitur.html", topics: ["gali-masalah-di-balik", "gali-pertanyaan-pembuka"] },
  "0005": { file: "0005-tanya-kejadian-nyata.html", topics: ["gali-kejadian-nyata", "gali-opini-dan-hipotetis"] },
  "0006": { file: "0006-akar-masalah.html", topics: ["gali-5-whys", "gali-gejala-vs-akar"] },
  "0007": { file: "0007-observasi-kerja.html", topics: ["gali-shadowing", "gali-data-asli"] },
  "0008": { file: "0008-banyak-stakeholder.html", topics: ["gali-kebutuhan-bertentangan", "gali-pengambil-keputusan"] },
  "0009": { file: "0009-bahasa-bisnis.html", topics: ["gali-terjemah-jargon", "gali-hitung-jam-rupiah"] },
  "0010": { file: "0010-validasi-dengan-sketsa.html", topics: ["gali-alat-sketsa", "gali-validasi-sebelum-kode"] },
  "0011": { file: "0011-catatan-kebutuhan.html", topics: ["gali-catatan-kebutuhan", "gali-playback"] },
};
const PREV_FILE = "0003-ronde-role-play.html";
const NEXT_FILE = "0012-user-story-dan-kriteria.html";
const CITED = ["0011"];
const KEYWORDS = ["bikin aplikasi stok", "masalah di balik", "kejadian terakhir", "opini", "kalau nanti", "5 whys", "gejala",
  "akar masalah", "kapan berhenti", "shadowing", "workaround", "contoh data asli", "stakeholder", "peta stakeholder",
  "pengambil keputusan", "jargon", "glosarium bersama", "jam", "rupiah", "prototype kertas", "mockup", "spreadsheet",
  "catatan kebutuhan", "playback", "jadi yang saya tangkap", "29148", "Pak Hendra", "Bu Rina", "Dodi", "Bu Sari"];
// -----------------------------------------------------------------------------------------------------------------

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, CITED, KEYWORDS });

// --- Test khusus lesson modul ini ---------------------------------------------------------------------------------

test('0004 turns "bikin aplikasi stok" into the problem behind it, with Pak Hendra', () => {
  const html = sd.readLesson("0004");
  assert.match(html, /<p class="line persona"><span class="speaker">Pak Hendra<\/span>/, "0004: transkrip dengan Pak Hendra");
  ["bikin aplikasi stok", "masalah di balik"].forEach(k => assert.ok(html.includes(k), `0004 belum membahas "${k}"`));
});

test("0005 contrasts bad vs good questions with Bu Rina: last real event, not opinions or hypotheticals", () => {
  const html = sd.readLesson("0005");
  const jangan = (html.match(/<div class="transcript jangan">[\s\S]*?<\/div>/) || [])[0] || "";
  const lakukan = (html.match(/<div class="transcript lakukan">[\s\S]*?<\/div>/) || [])[0] || "";
  [jangan, lakukan].forEach(t => assert.match(t, /<span class="speaker">Bu Rina<\/span>/, "0005: buruk vs baik dengan Bu Rina"));
  ["kejadian terakhir", "opini", "kalau nanti"].forEach(k => assert.ok(html.includes(k), `0005 belum membahas "${k}"`));
});

test("0006 teaches 5 whys, symptom vs root cause, and when to stop asking", () => {
  const html = sd.readLesson("0006");
  ["5 whys", "gejala", "akar", "kapan berhenti"].forEach(k => assert.ok(html.includes(k), `0006 belum membahas "${k}"`));
});

test("0007 covers shadowing the warehouse, workarounds, and collecting real data samples", () => {
  const html = sd.readLesson("0007");
  ["shadowing", "gudang", "workaround", "contoh data asli"].forEach(k => assert.ok(html.includes(k), `0007 belum membahas "${k}"`));
});

test("0008 has a stakeholder map naming the owner as decision maker", () => {
  const html = sd.readLesson("0008");
  const map = table(html, "Pak Hendra", "Dodi", "Bu Sari");
  assert.ok(map, "0008 butuh tabel peta stakeholder dengan Pak Hendra, Dodi, Bu Sari");
  assert.match(html, /peta stakeholder/i);
  assert.ok(html.includes("pengambil keputusan"), "0008 belum menyebut pengambil keputusan");
});

test("0009 has a jargon ↔ business-term table and computes a problem in hours and rupiah", () => {
  const html = sd.readLesson("0009");
  assert.ok(html.includes("glosarium bersama"), "0009 belum membahas glosarium bersama");
  assert.match(html, /<table>[\s\S]*?Jargon[\s\S]*?<\/table>/, "0009 butuh tabel jargon ↔ istilah bisnis");
  assert.match(html, /jam[\s\S]*Rp\s?\d/, "0009 butuh hitungan jam dan rupiah");
});

test("0010 validates with paper prototype, mockup, and spreadsheet before code", () => {
  const html = sd.readLesson("0010");
  ["prototype kertas", "mockup", "spreadsheet", "sebelum kode"].forEach(k => assert.ok(html.includes(k), `0010 belum membahas "${k}"`));
});

test("0011 shows a one-page requirements note, playback, an interview-flow order exercise, and cites ISO/IEC/IEEE 29148", () => {
  const html = sd.readLesson("0011");
  assert.ok(html.includes("catatan kebutuhan"), "0011 belum memuat catatan kebutuhan");
  assert.ok(html.includes("jadi yang saya tangkap"), "0011 belum mencontohkan playback");
  assert.match(html, /<div class="order">/, "0011 butuh latihan urutan alur wawancara");
  assert.match(html, /<script src="\.\.\/\.\.\/assets\/order\.js"><\/script>/, "0011 harus memuat order.js");
  const steps = ((html.match(/<div class="order">\s*<ol>([\s\S]*?)<\/ol>/) || [])[1] || "").match(/<li>/g) || [];
  assert.ok(steps.length >= 5, "0011: alur wawancara minimal 5 langkah");
  assert.match(html, /<a href="https:\/\/www\.iso\.org\/standard\/72089\.html">\[\d+\] [^<]*29148/, "0011: Sumber ISO/IEC/IEEE 29148");
});
