// Run from repo root: node --test
// Track Sole Dev, modul Scope & estimasi (0012–0018): cakupan topik, pola lesson inti (contoh lengkap .transcript/artefak →
// "Kenapa ini bekerja" dengan transkrip jangan vs lakukan → bank soal), benang merah CV Maju Bersama dan K1–K8 dari 0011,
// user story + acceptance criteria, non-fungsional, MVP irisan, MoSCoW, change request, estimasi rentang + asumsi, one-pager.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, tautan) diuji track.test.js.
//
// Disalin dari template modul-peran.test.js (via modul-gali-kebutuhan.test.js); hanya blok KONFIGURASI MODUL dan test khusus yang berubah.
const test = require("node:test");
const assert = require("node:assert/strict");
const { forTrack, assertCitesNumbered } = require("../helpers.js");

const sd = forTrack("soledev");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Scope & estimasi";                 // di HTML kicker ditulis "Scope &amp; estimasi"
const GLOSSARY_SECTION = "## Scope & estimasi";
const PREFIX = "scope-";
const LESSONS = {
  "0012": { file: "0012-user-story-dan-kriteria.html", topics: ["scope-user-story", "scope-acceptance-criteria"] },
  "0013": { file: "0013-kebutuhan-non-fungsional.html", topics: ["scope-non-fungsional", "scope-hak-akses"] },
  "0014": { file: "0014-mvp-irisan-pertama.html", topics: ["scope-mvp-irisan", "scope-memotong-scope"] },
  "0015": { file: "0015-prioritisasi.html", topics: ["scope-moscow", "scope-dampak-vs-usaha"] },
  "0016": { file: "0016-belum-sekarang.html", topics: ["scope-belum-sekarang", "scope-change-request"] },
  "0017": { file: "0017-estimasi-rentang.html", topics: ["scope-estimasi-rentang", "scope-cone-of-uncertainty"] },
  "0018": { file: "0018-kesepakatan-tertulis.html", topics: ["scope-one-pager", "scope-definisi-selesai"] },
};
const PREV_FILE = "0011-catatan-kebutuhan.html";
const NEXT_FILE = "0019-review-peran-gali.html";
const CITED = [];
const KEYWORDS = ["user story", "acceptance criteria", "bahasa owner", "functional", "non-functional", "jumlah user",
  "jam operasional", "sinyal", "siapa boleh lihat", "MVP", "irisan", "end-to-end", "setengah jadi", "MoSCoW", "dampak",
  "usaha", "trade-off", "Pak Hendra yang memutuskan", "scope creep", "belum sekarang", "change request", "rentang", "asumsi",
  "cone of uncertainty", "ketidakpastian", "one-pager", "jadwal", "definisi selesai", "tidak termasuk", "take-home",
  "K1", "K8", "piutang", "Pak Hendra", "Bu Rina", "Dodi", "Bu Sari"];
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

test("0012 turns K1–K8 into light user stories with acceptance criteria in the owner's language", () => {
  const html = sd.readLesson("0012");
  assert.match(html, /Sebagai [^,<]+, saya ingin [^<]+ supaya /, "0012 butuh user story lengkap (Sebagai…, saya ingin… supaya…)");
  assert.match(html, /<table>[\s\S]*?Kriteria[\s\S]*?<\/table>/, "0012 butuh tabel acceptance criteria");
  ["K3", "acceptance criteria", "bahasa owner"].forEach(k => assert.ok(html.includes(k), `0012 belum membahas "${k}"`));
});

test("0013 has a non-functional question table: users, operating hours, signal, who may see what", () => {
  const html = sd.readLesson("0013");
  const table = (html.match(/<table>[\s\S]*?<\/table>/g) || []).find(t => ["jumlah user", "jam operasional", "sinyal", "siapa boleh lihat"].every(k => t.includes(k)));
  assert.ok(table, "0013 butuh tabel pertanyaan non-fungsional (jumlah user, jam operasional, sinyal, siapa boleh lihat)");
  ["functional", "non-functional"].forEach(k => assert.ok(html.includes(k), `0013 belum membahas "${k}"`));
});

test("0014 shows the MVP as one end-to-end slice (a flow), not every module half-built", () => {
  const html = sd.readLesson("0014");
  assert.match(html, /<div class="flow">/, "0014 butuh .flow irisan end-to-end");
  ["MVP", "irisan", "end-to-end", "setengah jadi"].forEach(k => assert.ok(html.includes(k), `0014 belum membahas "${k}"`));
});

test("0015 has a MoSCoW table over K1–K8 + piutang and an impact vs effort view; the owner decides", () => {
  const html = sd.readLesson("0015");
  const moscow = (html.match(/<table>[\s\S]*?<\/table>/g) || []).find(t => ["Must", "Should", "Could", "Won't", "piutang"].every(k => t.includes(k)));
  assert.ok(moscow, "0015 butuh tabel MoSCoW yang memuat piutang");
  ["dampak", "usaha", "trade-off", "Pak Hendra yang memutuskan"].forEach(k => assert.ok(html.includes(k), `0015 belum membahas "${k}"`));
});

test('0016 says "belum sekarang" and shows a filled light change request', () => {
  const html = sd.readLesson("0016");
  const cr = (html.match(/<table>[\s\S]*?<\/table>/g) || []).find(t => t.includes("Change request") && t.includes("Dampak") && t.includes("Keputusan"));
  assert.ok(cr, "0016 butuh artefak change request terisi (Dampak, Keputusan)");
  ["belum sekarang", "scope creep"].forEach(k => assert.ok(html.includes(k), `0016 belum membahas "${k}"`));
});

test("0017 shows an estimate as a range with written assumptions and the cone of uncertainty", () => {
  const html = sd.readLesson("0017");
  assert.match(html, /\d+–\d+ minggu/, "0017 butuh estimasi dalam rentang minggu");
  assert.match(html, /<h3>Asumsi[\s\S]*?<ol>[\s\S]*?<\/ol>/, "0017 butuh daftar asumsi tertulis");
  ["cone of uncertainty", "ketidakpastian"].forEach(k => assert.ok(html.includes(k), `0017 belum membahas "${k}"`));
});

test("0018 contains a complete filled one-pager (take-home format) for CV Maju Bersama", () => {
  const html = sd.readLesson("0018");
  const onePager = (html.match(/<table>[\s\S]*?<\/table>/g) || []).find(t => t.includes("One-pager"));
  assert.ok(onePager, "0018 butuh tabel one-pager terisi");
  ["Masalah", "Scope", "Tidak termasuk", "Jadwal", "Estimasi", "Asumsi", "Risiko", "Definisi selesai", "Persetujuan"].forEach(k =>
    assert.ok(onePager.includes(k), `one-pager 0018 belum memuat bagian "${k}"`));
  assert.match(onePager, /\d+–\d+ minggu/, "one-pager memuat estimasi rentang");
  assert.ok(html.includes("take-home"), "0018 belum membahas format take-home");
});
