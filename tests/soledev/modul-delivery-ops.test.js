// Run from repo root: node --test
// Track Sole Dev, modul Delivery & operasional (0026–0031): cakupan topik, pola lesson inti (contoh lengkap .transcript/artefak →
// "Kenapa ini bekerja" dengan transkrip jangan vs lakukan → bank soal), benang merah CV Maju Bersama setelah irisan pertama,
// rilis bertahap + cutover (order.js), backup 3-2-1 + uji restore (cite CISA), monitoring sederhana, keamanan dasar (cite CISA/NIST),
// data pribadi pelanggan dan UU PDP (cite UU No. 27 Tahun 2022 per pasal), insiden seorang diri + postmortem ringan (order.js).
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, tautan) diuji track.test.js.
//
// Disalin dari template modul-peran.test.js (via modul-keputusan-teknis.test.js); hanya blok KONFIGURASI MODUL dan test khusus yang berubah.
const test = require("node:test");
const assert = require("node:assert/strict");
const { forTrack, assertCitesNumbered } = require("../helpers.js");

const sd = forTrack("soledev");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Delivery & operasional";
const GLOSSARY_SECTION = "## Delivery & operasional";
const PREFIX = "ops-";
const LESSONS = {
  "0026": { file: "0026-rilis-bertahap.html", topics: ["ops-rilis-bertahap", "ops-cutover"] },
  "0027": { file: "0027-backup-dan-restore.html", topics: ["ops-aturan-3-2-1", "ops-uji-restore"] },
  "0028": { file: "0028-monitoring-sederhana.html", topics: ["ops-uptime-alert", "ops-log-error"] },
  "0029": { file: "0029-keamanan-dasar.html", topics: ["ops-akun-dan-akses", "ops-mfa-password"] },
  "0030": { file: "0030-data-pribadi.html", topics: ["ops-data-pribadi", "ops-kebocoran-data"] },
  "0031": { file: "0031-insiden-seorang-diri.html", topics: ["ops-triage-insiden", "ops-postmortem"] },
};
const PREV_FILE = "0025-review-scope.html";
const NEXT_FILE = "0032-review-keputusan-teknis.html";
const CITED = ["0027", "0029", "0030"];
const KEYWORDS = ["pilot", "berjalan paralel", "cutover", "kriteria lanjut", "rencana kembali", "aturan 3-2-1", "uji restore",
  "offsite", "offline", "uptime check", "alert", "log", "tahu lebih dulu", "akun per orang", "MFA", "least privilege",
  "offboarding", "password manager", "UU PDP", "dasar pemrosesan", "retensi", "kebocoran", "Subjek Data Pribadi",
  "Pengendali Data Pribadi", "triage", "postmortem", "tanpa menyalahkan", "irisan pertama", "Pak Hendra", "Bu Rina",
  "Dodi", "Bu Sari"];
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
const orderItems = html => {
  const block = (html.match(/<div class="order">([\s\S]*?)<\/div>/) || [])[1] || "";
  return [...block.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m => m[1]);
};
const ORDER_SCRIPT = '<script src="../../assets/order.js"></script>';

test("0026 has a staged release plan with exit criteria and an order.js cutover flow with a way back", () => {
  const html = sd.readLesson("0026");
  const plan = tables(html).find(t => t.includes("Tahap") && t.includes("Kriteria lanjut"));
  assert.ok(plan, "0026 butuh tabel rencana rilis per tahap dengan kriteria lanjut");
  ["Pilot", "Berjalan paralel", "Cutover"].forEach(k => assert.ok(plan.includes(k), `rencana rilis 0026 belum memuat "${k}"`));
  const steps = orderItems(html);
  assert.ok(steps.length >= 5, "0026 butuh latihan order.js alur cutover (>= 5 langkah)");
  assert.match(steps.join(" "), /[Hh]itung fisik/, "alur cutover memuat hitung fisik stok awal");
  assert.match(steps.join(" "), /hanya-baca/, "alur cutover membekukan Excel (hanya-baca), bukan menghapusnya");
  assert.ok(html.includes(ORDER_SCRIPT), "0026 memuat order.js");
  assert.ok(html.includes("buku catatan keluar"), "0026: rencana kembali memakai buku catatan keluar");
});

test("0027 applies 3-2-1 to CV Maju Bersama, cites CISA, and shows a filled restore-test record", () => {
  const html = sd.readLesson("0027");
  assert.ok(tables(html).find(t => t.includes("Salinan") && t.includes("Offsite")), "0027 butuh tabel salinan 3-2-1 CV Maju Bersama");
  const record = tables(html).find(t => t.includes("Catatan uji restore"));
  assert.ok(record, "0027 butuh catatan uji restore terisi");
  ["Lama pemulihan", "Dicek", "Masalah ditemukan"].forEach(k => assert.ok(record.includes(k), `catatan uji restore belum memuat "${k}"`));
  assert.match(html, /<sup class="cite"><a href="https:\/\/www\.cisa\.gov\//, "0027: aturan backup di-cite ke CISA");
});

test("0028 has a monitoring list where every check names who is told and what to do", () => {
  const html = sd.readLesson("0028");
  const list = tables(html).find(t => t.includes("Yang dicek") && t.includes("Tindakan"));
  assert.ok(list, "0028 butuh daftar monitoring (yang dicek, tindakan)");
  ["uptime", "backup", "order"].forEach(k => assert.ok(list.toLowerCase().includes(k), `daftar monitoring 0028 belum memuat "${k}"`));
});

test("0029 has an access matrix (K9–K11), an offboarding checklist, and cites CISA/NIST", () => {
  const html = sd.readLesson("0029");
  const matrix = tables(html).find(t => t.includes("Harga beli") && t.includes("Harga nego"));
  assert.ok(matrix, "0029 butuh matriks hak akses per peran");
  ["Sales", "Bu Rina", "Bu Sari", "Pak Hendra"].forEach(k => assert.ok(matrix.includes(k), `matriks akses 0029 belum memuat "${k}"`));
  assert.ok(tables(html).find(t => t.includes("Offboarding")), "0029 butuh checklist offboarding");
  assert.match(html, /<sup class="cite"><a href="https:\/\/www\.cisa\.gov\//, "0029: MFA/password manager di-cite ke CISA");
  assert.match(html, /<sup class="cite"><a href="https:\/\/csrc\.nist\.gov\//, "0029: least privilege di-cite ke NIST");
});

test("0030 inventories customer personal data and cites specific articles of UU No. 27 Tahun 2022", () => {
  const html = sd.readLesson("0030");
  const inv = tables(html).find(t => t.includes("Dasar pemrosesan") && t.includes("Retensi"));
  assert.ok(inv, "0030 butuh inventaris data pribadi (dasar pemrosesan, retensi)");
  assert.match(html, /<sup class="cite"><a href="https:\/\/peraturan\.go\.id\//, "0030: UU PDP di-cite ke peraturan.go.id");
  ["Pasal 20", "Pasal 16", "Pasal 46", "3 x 24"].forEach(k => assert.ok(html.includes(k), `0030 belum menyebut "${k}"`));
  assert.ok(html.includes("bukan nasihat hukum"), "0030: batas peran dev (bukan nasihat hukum)");
});

test("0031 has an order.js incident flow, filled messages to staff and owner, and a blameless postmortem", () => {
  const html = sd.readLesson("0031");
  const steps = orderItems(html);
  assert.ok(steps.length >= 5, "0031 butuh latihan order.js alur insiden (>= 5 langkah)");
  assert.match(steps[0], /dampak/, "alur insiden dimulai dari memastikan dampak");
  assert.match(steps[steps.length - 1], /[Pp]ostmortem|tindak lanjut/, "alur insiden ditutup postmortem/tindak lanjut");
  assert.ok(html.includes(ORDER_SCRIPT), "0031 memuat order.js");
  const pm = tables(html).find(t => t.includes("Postmortem"));
  assert.ok(pm, "0031 butuh postmortem ringan terisi");
  ["Dampak", "Kronologi", "Penyebab", "Tindakan"].forEach(k => assert.ok(pm.includes(k), `postmortem 0031 belum memuat "${k}"`));
});
