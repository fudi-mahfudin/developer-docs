// Run from repo root: node --test
// Track Sole Dev, modul Mock (0039–0040): dua lesson dengan pengecualian durasi.
// - 0039 (±30 menit baca): transkrip mock 45 menit yang utuh, interviewer memerankan Pak Hendra, lima babak dari lesson 0003
//   (Pembuka 5, Gali kebutuhan 20, Scope + estimasi 10, Solusi + risiko 7, Penutup 3); setiap .transcript-note merujuk butir
//   rubrik 0003 dengan namanya; ringkasan skor contoh di akhir; konsisten dengan fakta CV Maju Bersama (capstone).
// - 0040 (±45 menit, opsional): brief persona baru di luar CV Maju Bersama, info rahasia di balik <details>, rubrik yang sama,
//   timer.js 5 segmen, instruksi berlatih sendiri (rekaman) atau dengan agent sebagai pemeran persona, laporan hasil ke
//   soledev/learning-records/.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, tautan) diuji track.test.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const { forTrack, assertCitesNumbered } = require("../helpers.js");

const sd = forTrack("soledev");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const GLOSSARY_SECTION = "## Mock";
const PREFIX = "mock-";
const LESSONS = {
  "0039": { file: "0039-mock-transkrip.html", topics: ["mock-babak-gali", "mock-babak-scope-solusi"] },
  "0040": { file: "0040-mock-latihan.html", topics: ["mock-persona-baru", "mock-menilai-diri"] },
};
const PREV_FILE = "0038-review-ops-komunikasi.html";
const NEXT_FILE = "../index.html";
const KICKERS = {
  "0039": "Lesson 0039 · Sole Dev · Modul Mock · ±30 menit · pengecualian durasi",
  "0040": "Lesson 0040 · Sole Dev · Modul Mock · ±45 menit · opsional, pengecualian durasi",
};
// Babak dan rubrik ditetapkan di lesson 0003; 0039 dan 0040 memakai yang sama.
const BABAK = ["Pembuka", "Gali kebutuhan", "Scope + estimasi", "Solusi + risiko", "Penutup"];
const MENIT = [5, 20, 10, 7, 3];
const RUBRIK = ["menggali masalah", "bahasa bisnis", "scope dan trade-off", "solusi yang bisa dirawat", "kejujuran dan kendali"];
const TIMER = '<div class="timer" data-segments="Pembuka:5,Gali kebutuhan:20,Scope+estimasi:10,Solusi+risiko:7,Penutup:3"></div>';
const PERSONAS = ["Pak Hendra", "Bu Rina", "Dodi", "Bu Sari"];
// -----------------------------------------------------------------------------------------------------------------

const NUMS = Object.keys(LESSONS);
const lower = s => s.toLowerCase();
const tables = html => html.match(/<table>[\s\S]*?<\/table>/g) || [];
const table = (html, ...words) => tables(html).find(t => words.every(w => t.includes(w)));

test(`modul Mock: topics, prefix ${PREFIX}, >=2 mc per topic, >=1 oral per lesson`, () => {
  sd.assertModuleTopics(LESSONS, PREFIX);
});

test("modul Mock: lessons are listed as tersedia in the index", () => {
  sd.assertListedAsTersedia(LESSONS);
});

test("modul Mock: kicker marks the duration exceptions; one win; quizzes and static orals match the bank", () => {
  NUMS.forEach(n => {
    const html = sd.readLesson(n);
    assert.ok(html.includes(`<div class="kicker">${KICKERS[n]}</div>`), `${n}: kicker`);
    assert.equal((html.match(/<div class="win">/g) || []).length, 1, `${n}: harus tepat satu target`);
    if (html.includes('class="cite"')) assertCitesNumbered(html, n);
    LESSONS[n].topics.forEach(t =>
      assert.match(html, new RegExp(`data-bank-lesson="${n}" data-bank-topic="${t}"`), `${n}: kuis ${t} belum dirender`));
    const blocks = (html.match(/Lulus (jika|kalau) minimal 4 dari 6\./g) || []).length;
    assert.equal(blocks, sd.lessonQuestions(n).oral.length, `${n}: blok lisan statis = soal lisan bank`);
  });
});

test("modul Mock: GLOSSARY section lists every topic slug of the module", () => {
  const section = sd.section("GLOSSARY.md", GLOSSARY_SECTION);
  NUMS.forEach(n => LESSONS[n].topics.forEach(t => assert.ok(section.includes(`\`${t}\` (${n})`), `GLOSSARY: slug ${t} (${n})`)));
});

test(`modul Mock nav: ${PREV_FILE} → 0039 → 0040 → ${NEXT_FILE}`, () => {
  const files = [PREV_FILE, ...NUMS.map(n => LESSONS[n].file), NEXT_FILE];
  NUMS.forEach((n, i) => {
    const nav = (sd.readLesson(n).match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
    assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m => m[1]), [files[i], files[i + 2]], `${n}: nav`);
  });
});

// --- 0039: transkrip mock lengkap ----------------------------------------------------------------------------------

test("0039 is a full 45-minute transcript with Pak Hendra, split into the five babak of lesson 0003 in order", () => {
  const html = sd.readLesson("0039");
  assert.ok(html.includes("CV Maju Bersama"));
  const heads = BABAK.map((b, i) => {
    const m = html.match(new RegExp(`<h2>Babak ${i + 1} · ${b.replace("+", "\\+")} \\(±${MENIT[i]} menit\\)</h2>`));
    assert.ok(m, `0039: babak ${b} (±${MENIT[i]} menit) belum ada`);
    return m.index;
  });
  heads.reduce((a, b) => (assert.ok(a < b, "0039: babak harus berurutan"), b));
  const parts = heads.map((h, i) => html.slice(h, heads[i + 1] || html.indexOf("Ringkasan skor")));
  parts.forEach((p, i) => {
    assert.match(p, /<div class="transcript">/, `babak ${BABAK[i]}: butuh .transcript`);
    assert.match(p, /<p class="line persona"><span class="speaker">Pak Hendra<\/span>/, `babak ${BABAK[i]}: Pak Hendra bicara`);
    assert.match(p, /<p class="line dev"><span class="speaker">Dev<\/span>/, `babak ${BABAK[i]}: Dev bicara`);
    assert.match(p, /<p class="transcript-note">/, `babak ${BABAK[i]}: butuh titik penilaian`);
  });
  // Babak gali kebutuhan adalah yang terpanjang (20 menit), seperti di ronde sungguhan.
  const lines = parts.map(p => (p.match(/<p class="line /g) || []).length);
  assert.equal(Math.max(...lines), lines[1], "0039: babak gali kebutuhan harus punya ucapan terbanyak");
});

test("0039 annotates every assessment point with a rubric item from lesson 0003, and cites all five", () => {
  const html = sd.readLesson("0039");
  const notes = [...html.matchAll(/<p class="transcript-note">([\s\S]*?)<\/p>/g)].map(m => lower(m[1]));
  assert.ok(notes.length >= 15, `0039: titik penilaian terlalu sedikit (${notes.length})`);
  notes.forEach(n => assert.ok(RUBRIK.some(r => n.includes(`"${r}"`)), `0039: catatan tanpa butir rubrik: ${n.slice(0, 80)}`));
  RUBRIK.forEach(r => assert.ok(notes.some(n => n.includes(`"${r}"`)), `0039: rubrik "${r}" belum dirujuk`));
});

test("0039 ends with a sample score summary over the five rubric items", () => {
  const html = sd.readLesson("0039");
  assert.match(html, /<h2>[^<]*Ringkasan skor contoh[^<]*<\/h2>/);
  const score = table(html, "Dimensi rubrik", "Skor");
  assert.ok(score, "0039: butuh tabel ringkasan skor");
  RUBRIK.forEach(r => assert.ok(lower(score).includes(r), `ringkasan skor belum memuat "${r}"`));
  assert.match(score, /Total/);
});

test("0039 is the capstone: it reuses the CV Maju Bersama facts and the techniques of earlier modules", () => {
  const html = sd.readLesson("0039");
  // Fakta tetap dari 0002–0022 (janji kosong, Toko Sumber Jaya, jam Bu Sari, harga nego, estimasi irisan, biaya masalah).
  ["Toko Sumber Jaya", "Rp15 juta", "66 jam", "18 order", "4–7 minggu", "Rp4 juta"].forEach(k =>
    assert.ok(html.includes(k), `0039: fakta "${k}" dari lesson sebelumnya`));
  ["Bu Rina", "Dodi", "Bu Sari", "admin order"].forEach(k => assert.ok(html.includes(k), `0039: ${k} disebut`));
  // Teknik dari modul sebelumnya.
  ["kejadian terakhir", "Jadi yang saya tangkap", "irisan pertama", "tidak termasuk", "asumsi", "spreadsheet",
    "uji restore", "password manager", "update mingguan", "pendekatan saya", "langkah berikutnya"].forEach(k =>
    assert.ok(lower(html).includes(lower(k)), `0039: teknik "${k}" belum dipakai`));
  assert.match(html, /<h2>[^<]*Kenapa ini bekerja[^<]*<\/h2>/);
  assert.match(html, /<div class="transcript jangan">\s*<p class="transcript-title">Jangan/);
  assert.match(html, /<div class="transcript lakukan">\s*<p class="transcript-title">Lakukan/);
});

// --- 0040: mock latihan dengan persona baru -------------------------------------------------------------------------

test("0040 has a brief for a new persona outside CV Maju Bersama and hides the persona's secrets in <details>", () => {
  const html = sd.readLesson("0040");
  assert.match(html, /<h2>[^<]*Brief[^<]*<\/h2>/, "0040: butuh brief persona");
  assert.ok(html.includes("di luar CV Maju Bersama"), "0040: persona baru harus di luar CV Maju Bersama");
  const secret = (html.match(/<details class="rahasia">([\s\S]*?)<\/details>/) || [])[1] || "";
  assert.ok(secret, "0040: info rahasia persona di balik <details class=\"rahasia\">");
  assert.match(secret, /<summary>[^<]*rahasia[^<]*<\/summary>/i);
  const persona = (html.match(/<p class="line persona"><span class="speaker">([^<]+)<\/span>/) || [])[1];
  assert.ok(persona, "0040: kalimat pembuka persona baru sebagai .transcript");
  assert.ok(!PERSONAS.includes(persona), `0040: ${persona} adalah persona CV Maju Bersama`);
  assert.ok(secret.includes(persona.split(" ").pop()), "info rahasia untuk persona yang sama");
});

test("0040 reuses the rubric of 0003 and the five-segment timer", () => {
  const html = sd.readLesson("0040");
  assert.ok(html.includes(TIMER), "0040: timer 5 segmen dari spec");
  assert.ok(html.includes('<script src="../../assets/timer.js"></script>'), "0040: memuat timer.js");
  const rubric = table(html, "Dimensi rubrik", "Skor");
  assert.ok(rubric, "0040: butuh tabel rubrik dengan skor");
  RUBRIK.forEach(r => assert.ok(lower(rubric).includes(r), `rubrik 0040 belum memuat "${r}"`));
});

test("0040 explains solo practice (recording), practice with an agent playing the persona, and reporting results", () => {
  const html = sd.readLesson("0040");
  ["rekam", "agent", "perankan", "soledev/learning-records/", "soledev/NOTES.md", "Hasil Mock 0040"].forEach(k =>
    assert.ok(html.includes(k), `0040: instruksi "${k}" belum ada`));
});
