// Run from repo root: node --test
// Track Sole developer di perusahaan non-tech (soledev/): aturan ADR 0003 untuk setiap bank soal
// soledev/assets/questions/NNNN.js, dan setiap lesson yang ditandai tersedia di soledev/index.html ada, memuat komponen
// bersama dari ../../assets/, memuat bank soalnya sendiri (kecuali review), bernavigasi ke lesson sebelum/sesudahnya,
// dan tidak menautkan track lain maupun star/. Lesson yang masih "segera" belum dicek sampai ditautkan di index.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { ROOT, forTrack, assertEqualOptionWords, assertAnswerPositionsVary, assertOralFormat } = require("../helpers.js");

const TRACK = "soledev";
const sd = forTrack(TRACK);
const read = sd.read;
const listDir = (...p) => fs.readdirSync(path.join(ROOT, TRACK, ...p));
const questionNums = listDir("assets", "questions").filter(f => /^\d{4}\.js$/.test(f)).map(f => f.slice(0, 4)).sort();
const index = read("index.html");
const lessons = [...index.matchAll(/<li class="tersedia[^"]*"><span class="num">(\d{4})<\/span><a class="title" href="(lessons\/[\w-]+\.html)">/g)]
  .map(m => ({ num: m[1], href: m[2] }));
const nums = [...index.matchAll(/<span class="num">(\d{4})<\/span>/g)].map(m => m[1]);
const LAST = nums[nums.length - 1];
const SEAMS = ["0019", "0025", "0032", "0038"];
const TRANSCRIPT_MOCK = "0039";
const PRACTICE_MOCK = "0040";
const indexLi = num => (index.match(new RegExp(`<li [^>]*><span class="num">${num}</span>.*</li>`)) || [])[0] || "";

test("soledev index lists lessons 0001–0040 in order, with the four delayed reviews as seams", () => {
  assert.deepEqual(nums, Array.from({ length: 40 }, (_, i) => String(i + 1).padStart(4, "0")));
  const seams = [...index.matchAll(/<li class="[a-z]+ seam"><span class="num">(\d{4})<\/span>/g)].map(m => m[1]);
  assert.deepEqual(seams, SEAMS);
});

test("soledev index and ROADMAP mark the 0039/0040 duration exceptions (±30 menit, ±45 menit opsional)", () => {
  assert.match(indexLi(TRANSCRIPT_MOCK), /±30 menit/);
  assert.match(indexLi(TRANSCRIPT_MOCK), /pengecualian durasi/);
  assert.match(indexLi(PRACTICE_MOCK), /±45 menit/);
  assert.match(indexLi(PRACTICE_MOCK), /opsional/);
  assert.match(indexLi(PRACTICE_MOCK), /pengecualian durasi/);
  const roadmap = read("ROADMAP.md");
  [TRANSCRIPT_MOCK, PRACTICE_MOCK].forEach(n => {
    const row = (roadmap.match(new RegExp(`^\\|.*\\b${n}\\b.*\\|$`, "m")) || [])[0] || "";
    assert.match(row, /pengecualian durasi/, `ROADMAP: baris ${n} belum bertanda pengecualian durasi`);
  });
});

test("soledev track is self-paced: no deadline or clock slots", () => {
  ["index.html", "MISSION.md", "ROADMAP.md"].forEach(f =>
    assert.doesNotMatch(read(f), /\b\d hari\b|malam sebelum interview|\b\d{2}\.\d{2}–\d{2}\.\d{2}\b/, `${f} menyebut deadline`));
});

test("soledev GLOSSARY introduces the four CV Maju Bersama personas", () => {
  const glossary = read("GLOSSARY.md");
  ["CV Maju Bersama", "Pak Hendra", "Bu Rina", "Dodi", "Bu Sari"].forEach(p => assert.ok(glossary.includes(p), `GLOSSARY belum memuat ${p}`));
});

test("soledev is linked from the root index, the glossary map, and CLAUDE.md", () => {
  assert.match(fs.readFileSync(path.join(ROOT, "index.html"), "utf8"), /href="soledev\/index\.html"/);
  assert.match(fs.readFileSync(path.join(ROOT, "GLOSSARY-MAP.md"), "utf8"), /soledev\/GLOSSARY\.md/);
  const claude = fs.readFileSync(path.join(ROOT, "CLAUDE.md"), "utf8");
  assert.match(claude, /soledev\/GLOSSARY\.md/);
  assert.match(claude, /tests\/soledev\//);
});

test("shared style.css defines the .transcript component, with print rules and a documented example", () => {
  const css = fs.readFileSync(path.join(ROOT, "assets", "style.css"), "utf8");
  [".transcript", ".transcript .line", ".transcript .speaker", ".transcript .line.dev", ".transcript .line.persona", ".transcript-note"]
    .forEach(sel => assert.ok(css.includes(sel), `style.css belum punya ${sel}`));
  const print = (css.match(/@media print \{([\s\S]*)\}\s*$/) || [])[1] || "";
  assert.match(print, /\.transcript/, "aturan cetak .transcript belum ada");
  assert.match(fs.readFileSync(path.join(ROOT, "assets", "README.md"), "utf8"), /`\.transcript`[\s\S]*transcript-example\.html/);
  const example = fs.readFileSync(path.join(ROOT, "assets", "examples", "transcript-example.html"), "utf8");
  assert.match(example, /<div class="transcript">/);
  assert.match(example, /<p class="line dev"><span class="speaker">/);
  assert.match(example, /<p class="line persona"><span class="speaker">/);
  assert.match(example, /<p class="transcript-note">/);
});

test("all soledev question files run together as browser scripts", () => {
  sd.runAsBrowserScripts(questionNums);
});

test("soledev: every tersedia non-review lesson has its own question bank, and no review has one", () => {
  lessons.filter(l => !SEAMS.includes(l.num)).forEach(({ num }) => assert.ok(questionNums.includes(num), `bank soal ${num} belum ada`));
  SEAMS.forEach(n => assert.ok(!questionNums.includes(n), `review ${n} tidak punya bank soal sendiri`));
});

questionNums.forEach(num => {
  test(`soledev ${num}: questions follow the ADR 0003 rules`, () => {
    const { bank, qs, mc, oral } = sd.lessonQuestions(num);
    assert.ok(mc.length >= 4, "butuh >= 4 soal kuis");
    assert.ok(oral.length >= 1, "butuh >= 1 soal lisan");
    qs.forEach(q => {
      assert.match(q.id, new RegExp(`^${num}-`));
      assert.equal(q.lesson, num);
      assert.ok(bank.labels()[q.topic], `topik ${q.topic} belum diberi label`);
    });
    assertEqualOptionWords(mc);
    assertAnswerPositionsVary(mc);
    assertOralFormat(oral);
  });
});

lessons.forEach(({ num, href }) => {
  test(`soledev ${num}: lesson page exists, loads shared assets, links its neighbours, stays self-contained`, () => {
    const html = read(href);
    assert.match(html, /href="\.\.\/\.\.\/assets\/style\.css"/);
    const kicker = (html.match(/<div class="kicker">([^<]*)</) || [])[1] || "";
    assert.match(kicker, /^Lesson \d{4} · Sole Dev · .+ · ±\d+ menit/, `${href}: format kicker`);
    assert.ok(kicker.startsWith(`Lesson ${num} `), `${href}: nomor di kicker`);
    if (num === TRANSCRIPT_MOCK) assert.match(kicker, /±30 menit.*pengecualian durasi/, `${href}: pengecualian durasi`);
    if (num === PRACTICE_MOCK) assert.match(kicker, /±45 menit.*opsional.*pengecualian durasi/, `${href}: mock opsional`);
    const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
    scripts.filter(s => !s.startsWith("../assets/questions/")).forEach(s =>
      assert.match(s, /^\.\.\/\.\.\/assets\/[\w-]+\.js$/, `${s}: komponen bersama harus dari ../../assets/`));
    scripts.filter(s => s.startsWith("../assets/questions/")).forEach(s =>
      assert.ok(fs.existsSync(path.join(ROOT, TRACK, "lessons", s)), `${s} tidak ada`));
    if (!SEAMS.includes(num)) assert.ok(scripts.includes(`../assets/questions/${num}.js`), `lesson belum memuat bank soal ${num}`);
    const nav = (html.match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
    const prev = nums[nums.indexOf(num) - 1];
    const next = nums[nums.indexOf(num) + 1];
    if (num !== "0001") assert.match(nav, new RegExp(`href="${prev}-[\\w-]+\\.html"`), `nav belum menautkan ${prev}`);
    if (num !== LAST) assert.match(nav, new RegExp(`href="${next}-[\\w-]+\\.html"`), `nav belum menautkan ${next}`);
    if (num === "0001" || num === LAST) assert.match(nav, /href="\.\.\/index\.html"/, `nav ${num} harus menautkan indeks`);
  });
});

// Track mandiri: tidak ada tautan ke track lain maupun ke star/ (teks biasa boleh, mis. Out of scope di MISSION).
const references = listDir("reference").filter(f => f.endsWith(".html")).map(f => `reference/${f}`);
["index.html", ...lessons.map(l => l.href), ...references].forEach(page => {
  test(`soledev ${page}: links no other track and not star/`, () => {
    const hrefs = [...read(page).matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    hrefs.forEach(h => assert.doesNotMatch(h, /(^|\/)(dotnet|fhir|sysdesign|nodejs|star)\//, `${page}: ${h} menautkan track lain atau star/`));
  });
});

test("soledev markdown docs link no other track and not star/", () => {
  ["MISSION.md", "ROADMAP.md", "NOTES.md", "RESOURCES.md", "GLOSSARY.md"].forEach(f => {
    const links = [...read(f).matchAll(/\]\(([^)]+)\)/g)].map(m => m[1]);
    links.forEach(l => assert.doesNotMatch(l, /(^|\/)(dotnet|fhir|sysdesign|nodejs|star)\//, `${f}: ${l}`));
  });
});

// Sitasi hanya ke sumber primer (peraturan, standar, lembaga resmi, dokumentasi vendor), bukan blog atau buku.
const NOT_PRIMARY = /medium\.com|dev\.to|stackoverflow\.com|martinfowler\.com|wikipedia\.org|youtube\.com|udemy\.com|amazon\.|goodreads\.com|momtestbook\.com|basecamp\.com\/shapeup/;
[...lessons.map(l => l.href), ...references].forEach(page => {
  test(`soledev ${page}: cites and Sumber list point at primary sources only`, () => {
    const html = read(page);
    const urls = [...html.matchAll(/<sup class="cite"><a href="([^"]+)"/g), ...html.matchAll(/<a href="([^"]+)">\[\d+\] /g)].map(m => m[1]);
    urls.forEach(u => assert.doesNotMatch(u, NOT_PRIMARY, `${page}: ${u} bukan sumber primer`));
  });
});
