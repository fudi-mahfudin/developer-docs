// Run from repo root: node --test
// Track Sole Dev, modul Scope & estimasi (0012–0018): cakupan topik, pola lesson inti (contoh lengkap .transcript/artefak →
// "Kenapa ini bekerja" dengan transkrip jangan vs lakukan → bank soal), benang merah CV Maju Bersama dan K1–K8 dari 0011,
// user story + acceptance criteria, non-fungsional, MVP irisan, MoSCoW, change request, estimasi rentang + asumsi, one-pager.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker track, nav ke tetangga, tautan) diuji track.test.js.
//
// Pemeriksaan bersama modul (topik, kata kunci, pola lesson inti, kicker, GLOSSARY, nav) ada di _module.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const { sd, moduleTests, table } = require("./_module.js");

// --- KONFIGURASI MODUL -------------------------------------------------------------------------------------------
const MODULE = "Scope & estimasi";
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

moduleTests({ MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, CITED, KEYWORDS });

// --- Test khusus lesson modul ini ---------------------------------------------------------------------------------

test("0012 turns K1–K8 into light user stories with acceptance criteria in the owner's language", () => {
  const html = sd.readLesson("0012");
  assert.match(html, /Sebagai [^,<]+, saya ingin [^<]+ supaya /, "0012 butuh user story lengkap (Sebagai…, saya ingin… supaya…)");
  assert.match(html, /<table>[\s\S]*?Kriteria[\s\S]*?<\/table>/, "0012 butuh tabel acceptance criteria");
  ["K3", "acceptance criteria", "bahasa owner"].forEach(k => assert.ok(html.includes(k), `0012 belum membahas "${k}"`));
});

test("0013 has a non-functional question table: users, operating hours, signal, who may see what", () => {
  const html = sd.readLesson("0013");
  const questions = table(html, "jumlah user", "jam operasional", "sinyal", "siapa boleh lihat");
  assert.ok(questions, "0013 butuh tabel pertanyaan non-fungsional (jumlah user, jam operasional, sinyal, siapa boleh lihat)");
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
