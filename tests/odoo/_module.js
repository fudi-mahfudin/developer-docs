// Shared checks for the odoo module tests (tests/odoo/modul-*.test.js). Not a test file: the name does not match
// Node's default `node --test` globs. Each module test calls moduleTests(config) once, then adds its own
// lesson-specific tests below it. Pola: tests/soledev/_module.js, disesuaikan dengan pengecualian track odoo
// (Lab (baca) di akhir lesson, contoh output berlabel, tautan ke file lab yang ada).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, forTrack, assertCitesNumbered } = require("../helpers.js");

const od = forTrack("odoo");
const LESSONS_DIR = path.join(ROOT, "odoo", "lessons");

// HTML-escape a module name as it appears in the kicker ("View & UI" → "View &amp; UI").
const escapeHtml = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const decode = s => s.replace(/<[^>]+>/g, "")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

// Kicker lesson teknis (NOTES, pengecualian 1): "Lesson NNNN · Odoo · Modul <MODULE> · ±20 menit + lab baca".
const techKicker = (module, n) => `<div class="kicker">Lesson ${n} · Odoo · Modul ${escapeHtml(module)} · ±20 menit + lab baca</div>`;

// Contoh output: <p class="output-label">…</p> langsung diikuti <pre class="output"><code>…</code></pre>.
// Label wajib menyebut "ilustrasi" (Odoo tidak dijalankan) atau "hasil sungguhan" (skrip yang memang dijalankan).
const outputBlocks = html => [...html.matchAll(/<pre class="output"><code>([\s\S]*?)<\/code><\/pre>/g)].map(m => {
  const before = html.slice(0, m.index);
  const label = (before.match(/<p class="output-label">((?:(?!<\/p>)[\s\S])*)<\/p>\s*$/) || [])[1];
  return { label, text: decode(m[1]) };
});

// Tautan relatif lesson ke odoo/lab/ (mis. href="../lab/m01-python/x.py").
const labLinks = html => [...html.matchAll(/href="(\.\.\/lab\/[^"#]+)"/g)].map(m => m[1]);

// config: { MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS = {} }
// PREV_FILE/NEXT_FILE: file lesson tetangga di luar modul, atau null kalau belum ada (nav memakai slot disabled).
// KEYWORDS: { NNNN: ["kata kunci", ...] } dicek per lesson.
function moduleTests(config) {
  const { MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, KEYWORDS = {} } = config;
  const NUMS = Object.keys(LESSONS);

  test(`modul ${MODULE}: topics, prefix ${PREFIX}, >=2 mc per topic, >=1 oral per lesson`, () => {
    od.assertModuleTopics(LESSONS, PREFIX);
  });

  test(`modul ${MODULE}: lessons are listed as tersedia in the index`, () => {
    od.assertListedAsTersedia(LESSONS);
  });

  test(`modul ${MODULE} covers the spec keywords per lesson`, () => {
    Object.entries(KEYWORDS).forEach(([n, words]) => {
      const html = od.readLesson(n);
      words.forEach(k => assert.ok(html.includes(k), `${n} belum membahas ${k}`));
    });
  });

  test(`modul ${MODULE}: kicker, one win, cites, code or diagram, quizzes and static orals match the bank`, () => {
    NUMS.forEach(n => {
      const html = od.readLesson(n);
      assert.ok(html.includes(techKicker(MODULE, n)), `${n}: kicker harus ${techKicker(MODULE, n)}`);
      assert.equal((html.match(/<div class="win">/g) || []).length, 1, `${n}: harus tepat satu target`);
      assertCitesNumbered(html, n);
      assert.match(html, /<svg class="diagram"|<div class="flow">|<pre><code>/, `${n}: butuh diagram atau blok kode`);
      LESSONS[n].topics.forEach(t =>
        assert.match(html, new RegExp(`data-bank-lesson="${n}" data-bank-topic="${t}"`), `${n}: kuis ${t} belum dirender`));
      const blocks = (html.match(/Lulus (jika|kalau) minimal 4 dari 6\./g) || []).length;
      assert.equal(blocks, od.lessonQuestions(n).oral.length, `${n}: blok lisan statis = soal lisan bank`);
    });
  });

  // Spec, pengecualian 1: bagian "Lab (baca)" di akhir lesson teknis, sesudah semua latihan.
  test(`modul ${MODULE}: every lesson ends with a Lab (baca) section after the exercises`, () => {
    NUMS.forEach(n => {
      const html = od.readLesson(n);
      const lab = html.search(/<h2>Lab \(baca\)/);
      assert.ok(lab > 0, `${n}: butuh <h2>Lab (baca)…`);
      assert.ok(html.lastIndexOf('<section class="exercise">') < lab, `${n}: Lab (baca) harus sesudah latihan`);
    });
  });

  // Spec, bagian Verifikasi: contoh output diberi label, dan lesson menautkan file lab lengkap yang memang ada.
  test(`modul ${MODULE}: every sample output is labelled ilustrasi or hasil sungguhan`, () => {
    NUMS.forEach(n => outputBlocks(od.readLesson(n)).forEach(({ label }, i) =>
      assert.match(label || "", /ilustrasi|hasil sungguhan/, `${n}: output #${i + 1} butuh <p class="output-label"> ilustrasi/hasil sungguhan`)));
  });

  test(`modul ${MODULE}: lessons link full lab files that exist`, () => {
    NUMS.forEach(n => {
      const links = labLinks(od.readLesson(n));
      assert.ok(links.length >= 1, `${n}: butuh tautan ke file lengkap di ../lab/`);
      links.forEach(l => assert.ok(fs.existsSync(path.join(LESSONS_DIR, l)), `${n}: ${l} tidak ada`));
    });
  });

  test(`modul ${MODULE}: at least one "Di lapangan" box`, () => {
    assert.ok(NUMS.some(n => /<strong>Di lapangan/.test(od.readLesson(n))), "modul butuh minimal satu kotak Di lapangan");
  });

  // ADR 0001 aturan 7: setiap modul teknis punya >= 1 soal oral "tulis kode" (sample = kode).
  test(`modul ${MODULE}: at least one oral asks to write code`, () => {
    const orals = NUMS.flatMap(n => od.lessonQuestions(n).oral);
    assert.ok(orals.some(q => /Tulis kode/.test(q.prompt) && q.sample.includes("\n")), "butuh soal lisan tulis kode");
  });

  test(`modul ${MODULE}: GLOSSARY section lists every topic slug of the module`, () => {
    const section = od.section("GLOSSARY.md", GLOSSARY_SECTION);
    NUMS.forEach(n => LESSONS[n].topics.forEach(t => assert.ok(section.includes(`\`${t}\` (${n})`), `GLOSSARY: slug ${t} (${n})`)));
  });

  test(`modul ${MODULE} nav: ${PREV_FILE} → ${NUMS.join(" → ")} → ${NEXT_FILE}`, () => {
    const files = [PREV_FILE, ...NUMS.map(n => LESSONS[n].file), NEXT_FILE];
    NUMS.forEach((n, i) => {
      const nav = (od.readLesson(n).match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
      assert.deepEqual([...nav.matchAll(/<a href="([^"]+)"/g)].map(m => m[1]), [files[i], files[i + 2]].filter(Boolean), `${n}: nav`);
    });
  });

  return NUMS;
}

module.exports = { od, moduleTests, outputBlocks, labLinks, decode, escapeHtml };
