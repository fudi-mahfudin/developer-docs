// Shared checks for the soledev module tests (tests/soledev/modul-*.test.js). Not a test file: the name does not
// match Node's default `node --test` globs. Each module test calls moduleTests(config) once, then adds its own
// lesson-specific tests below it.
const test = require("node:test");
const assert = require("node:assert/strict");
const { forTrack, assertCitesNumbered } = require("../helpers.js");

const sd = forTrack("soledev");

// HTML-escape a module name as it appears in the kicker ("Scope & estimasi" → "Scope &amp; estimasi").
const escapeHtml = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const tables = html => html.match(/<table>[\s\S]*?<\/table>/g) || [];
// First <table> containing every given word.
const table = (html, ...words) => tables(html).find(t => words.every(w => t.includes(w)));

// Default kicker of a core lesson: "Lesson NNNN · Sole Dev · Modul <MODULE> · ±20 menit".
const coreKicker = (module, n) => `<div class="kicker">Lesson ${n} · Sole Dev · Modul ${escapeHtml(module)} · ±20 menit</div>`;

// Core lesson pattern: CV Maju Bersama → full example .transcript → "Kenapa ini bekerja" with a jangan vs lakukan
// transcript pair → bank.
function assertCoreLessonPattern(html, n) {
  assert.ok(html.includes("CV Maju Bersama"), `${n}: benang merah CV Maju Bersama`);
  assert.match(html, /<div class="transcript[ "]/, `${n}: butuh contoh lengkap .transcript`);
  assert.match(html, /<p class="line persona"><span class="speaker">/, `${n}: transkrip butuh ucapan persona`);
  assert.match(html, /<p class="line dev"><span class="speaker">Dev<\/span>/, `${n}: transkrip butuh ucapan Dev`);
  assert.match(html, /<h2>[^<]*Kenapa ini bekerja[^<]*<\/h2>/, `${n}: butuh <h2> "Kenapa ini bekerja"`);
  assertJanganLakukan(html, n);
  const why = html.indexOf("Kenapa ini bekerja");
  assert.ok(html.indexOf('class="transcript') < why, `${n}: contoh lengkap muncul sebelum analisis`);
  assert.ok(why < html.indexOf('class="quiz"'), `${n}: analisis muncul sebelum bank soal`);
}

function assertJanganLakukan(html, n) {
  assert.match(html, /<div class="transcript jangan">\s*<p class="transcript-title">Jangan/, `${n}: butuh transkrip versi buruk`);
  assert.match(html, /<div class="transcript lakukan">\s*<p class="transcript-title">Lakukan/, `${n}: butuh transkrip versi baik`);
}

// config: { MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, CITED = [], KEYWORDS = [],
//           kicker = n => coreKicker(MODULE, n), core = true }
// core: false skips the core lesson pattern (modul Mock tests its own structure).
function moduleTests(config) {
  const { MODULE, GLOSSARY_SECTION, PREFIX, LESSONS, PREV_FILE, NEXT_FILE, CITED = [], KEYWORDS = [], core = true } = config;
  const kicker = config.kicker || (n => coreKicker(MODULE, n));
  const NUMS = Object.keys(LESSONS);

  test(`modul ${MODULE}: topics, prefix ${PREFIX}, >=2 mc per topic, >=1 oral per lesson`, () => {
    sd.assertModuleTopics(LESSONS, PREFIX);
  });

  test(`modul ${MODULE}: lessons are listed as tersedia in the index`, () => {
    sd.assertListedAsTersedia(LESSONS);
  });

  if (KEYWORDS.length) {
    test(`modul ${MODULE} covers the spec keywords`, () => {
      const html = NUMS.map(sd.readLesson).join("\n");
      KEYWORDS.forEach(k => assert.ok(html.includes(k), `belum membahas ${k}`));
    });
  }

  test(`modul ${MODULE}: kicker, one win, cites, quizzes and static orals match the bank${core ? "; core lesson pattern" : ""}`, () => {
    NUMS.forEach(n => {
      const html = sd.readLesson(n);
      assert.match(html, new RegExp(escapeRegExp(kicker(n))), `${n}: kicker`);
      assert.equal((html.match(/<div class="win">/g) || []).length, 1, `${n}: harus tepat satu target`);
      if (core) assertCoreLessonPattern(html, n);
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
      assert.deepEqual([...nav.matchAll(/<a href="([^"]+)"/g)].map(m => m[1]), [files[i], files[i + 2]].filter(f => f !== "../index.html"), `${n}: nav`);
    });
  });

  return NUMS;
}

module.exports = { sd, moduleTests, assertJanganLakukan, tables, table, escapeHtml };
