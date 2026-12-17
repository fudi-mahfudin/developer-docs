// Run from repo root: node --test
// Track Odoo: enam review tertunda (0008, 0017, 0025, 0034, 0042, 0050). Review setelah modul N menguji modul N−1
// (ADR 0001 aturan 5): satu kuis per topik modul yang diuji, dicampur 3 soal lisan. Topik lemah diteruskan ke
// data-topics review berikutnya, jadi review itu juga memuat bank asal topik tersebut. Pola: tests/nodejs/review.test.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { draw, seededRandom } = require("../../assets/bank.js");
const { ROOT, forTrack } = require("../helpers.js");

const TRACK = "odoo";
const od = forTrack(TRACK);
const lessonRange = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i).padStart(4, "0"));
const BANKS = fs.readdirSync(path.join(ROOT, TRACK, "assets", "questions")).filter(f => /^\d{4}\.js$/.test(f)).map(f => f.slice(0, 4)).sort();
const lessonFile = num => fs.readdirSync(path.join(ROOT, TRACK, "lessons")).find(f => f.startsWith(`${num}-`));

// Satu entri per review. Ticket review lain: tambahkan baris review Anda di slotnya saja (baris kosong di antaranya
// sengaja dipertahankan supaya branch paralel tidak bentrok saat merge). `next` = review yang menerima topik lemah.
const REVIEWS = [
  { num: "0008", title: "Review 1", sources: lessonRange(1, 4), prefixes: ["python-"], prev: "0007", next: "Review 2 (0017)" },
  { num: "0017", title: "Review 2", sources: [...lessonRange(5, 7), ...lessonRange(9, 12)], prefixes: ["setup-", "orm-"], prev: "0016", next: "Review 3 (0025)" },
  { num: "0025", title: "Review 3", sources: [...lessonRange(13, 16), ...lessonRange(18, 21)], prefixes: ["logic-", "view-"], prev: "0024", next: "Review 4 (0034)" },
  { num: "0034", title: "Review 4", sources: [...lessonRange(22, 24), ...lessonRange(26, 29)], prefixes: ["sec-", "flow-"], prev: "0033", next: "Review 5 (0042)" },

  { num: "0042", title: "Review 5", sources: [...lessonRange(30, 33), ...lessonRange(35, 38)], prefixes: ["cust-", "wf-"], prev: "0041", next: "Review 6 (0050)" },

  // Review terakhir: tidak ada review sesudahnya, topik lemah dilatih ulang sebelum capstone 0051 (tiket 13).
  { num: "0050", title: "Review 6", sources: [...lessonRange(39, 41), ...lessonRange(43, 45)], prefixes: ["rt-", "prod-"], prev: "0049", next: null },
];

REVIEWS.forEach(({ num, title, sources, prefixes, prev, next }) => {
  const file = lessonFile(num);
  const html = file ? fs.readFileSync(path.join(ROOT, TRACK, "lessons", file), "utf8") : "";
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  const loaded = scripts.map(s => (s.match(/^\.\.\/assets\/questions\/(\d{4})\.js$/) || [])[1]).filter(Boolean);
  const attrs = () => {
    const tags = html.match(/<div class="review"[^>]*>/g) || [];
    assert.equal(tags.length, 1, `${num} harus punya tepat satu <div class="review">`);
    const attr = name => (tags[0].match(new RegExp(`data-${name}="([^"]*)"`)) || [])[1];
    const list = s => (s || "").split(",").map(x => x.trim()).filter(Boolean);
    return { lessons: list(attr("lessons")), topics: list(attr("topics")), mc: Number(attr("mc")), oral: Number(attr("oral")) };
  };

  test(`odoo review ${num} sources the right module and loads its banks between bank.js and review.js`, () => {
    assert.ok(file, `lesson ${num} belum ada`);
    const { lessons, topics } = attrs();
    assert.deepEqual(lessons, sources);
    // Bank yang dimuat = lesson sumber + lesson asal topik di data-topics (topik lemah review sebelumnya).
    const all = od.loadLesson(...BANKS).select({ lessons: BANKS });
    const origin = topics.map(t => {
      const q = all.find(x => x.topic === t);
      assert.ok(q, `data-topics: topik ${t} tidak ada di bank mana pun`);
      return q.lesson;
    });
    assert.deepEqual(loaded, [...new Set([...sources, ...origin])].sort());
    const at = src => scripts.indexOf(src);
    assert.ok(at("../../assets/review.js") >= 0, "review.js belum dimuat");
    assert.ok(at("../../assets/reader.js") > at("../../assets/review.js"), "reader.js sesudah review.js");
    loaded.forEach(n => {
      assert.ok(at(`../assets/questions/${n}.js`) > at("../../assets/bank.js"));
      assert.ok(at(`../assets/questions/${n}.js`) < at("../../assets/review.js"));
    });
  });

  test(`odoo review ${num} draws exactly one quiz per topic plus three oral questions`, () => {
    const { lessons, topics, mc, oral } = attrs();
    const pool = od.loadLesson(...loaded).select({ lessons, topics });
    pool.forEach(q => assert.ok(topics.includes(q.topic) || prefixes.some(p => q.topic.startsWith(p)), `${q.id}: topik ${q.topic} di luar modul`));
    const mcTopics = new Set(pool.filter(q => q.type === "mc").map(q => q.topic));
    assert.equal(mc, mcTopics.size, "data-mc harus sama dengan jumlah topik kuis di pool");
    assert.equal(oral, 3);
    assert.ok(pool.filter(q => q.type === "oral").length >= oral, "soal lisan di pool kurang dari data-oral");
    for (let seed = 1; seed <= 10; seed++) {
      const got = draw(pool, { mc, oral }, seededRandom(seed));
      const drawn = got.filter(q => q.type === "mc").map(q => q.topic);
      assert.deepEqual([...new Set(drawn)].sort(), [...mcTopics].sort(), `seed ${seed}: ada topik tanpa kuis atau topik ganda`);
      assert.equal(drawn.length, mcTopics.size);
    }
  });

  test(`odoo review ${num} states the per-topic pass rule, how to report, and where weak topics go next`, () => {
    assert.match(html, new RegExp(`<div class="kicker">Lesson ${num} · Odoo · Review · ±\\d+ menit · seam penguasaan</div>`));
    assert.match(html, new RegExp(`<h1>${title}: `));
    assert.match(html, /minimal 2\/3 poin checklist/);
    assert.match(html, /Kuis lulus, lisan belum diuji/);
    assert.match(html, /laporkan hasilnya ke agent/);
    assert.match(html, /learning record/);
    assert.match(html, /odoo\/learning-records\//);
    assert.match(html, /odoo\/NOTES\.md/);
    assert.match(html, new RegExp(`Topik lemah Odoo ${num}`));
    if (next) assert.ok(html.includes(`data-topics</code> ${next}`), `topik lemah diteruskan ke data-topics ${next}`);
    else {
      assert.match(html, /review terakhir/, "review terakhir menyebut dirinya review terakhir");
      assert.match(html, /capstone 0051/, "topik lemah review terakhir dilatih ulang sebelum capstone 0051");
    }
    assert.doesNotMatch(html, /<h2>Lab \(baca\)/, "review tidak punya lab");
  });

  test(`odoo review ${num} nav links back to ${prev}`, () => {
    const nav = (html.match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
    assert.match(nav, new RegExp(`<a href="${prev}-[\\w-]+\\.html" rel="prev">`));
  });
});

// ADR 0001 aturan 5 + tiket 05: Review 2 juga menarik ulang topik Review 1 (lemah, atau acak kalau belum ada hasil)
// lewat data-topics, dan menjelaskan pilihan itu di halaman.
test("odoo review 0017 carries Review 1 topics in data-topics and explains why", () => {
  const html = fs.readFileSync(path.join(ROOT, TRACK, "lessons", lessonFile("0017")), "utf8");
  const topics = ((html.match(/<div class="review"[^>]*data-topics="([^"]*)"/) || [])[1] || "").split(",").filter(Boolean);
  assert.ok(topics.length >= 2 && topics.every(t => t.startsWith("python-")), `data-topics 0017: ${topics}`);
  assert.match(html, /Topik lemah Odoo 0008/);
});

// Tiket 07: Review 3 menarik ulang topik Review 2 (lemah, atau acak setup-/orm- kalau belum ada hasil) lewat data-topics.
test("odoo review 0025 carries Review 2 topics in data-topics and explains why", () => {
  const html = fs.readFileSync(path.join(ROOT, TRACK, "lessons", lessonFile("0025")), "utf8");
  const topics = ((html.match(/<div class="review"[^>]*data-topics="([^"]*)"/) || [])[1] || "").split(",").filter(Boolean);
  assert.ok(topics.length >= 2 && topics.every(t => /^(setup|orm)-/.test(t)), `data-topics 0025: ${topics}`);
  assert.match(html, /Topik lemah Odoo 0017/);
});

// Tiket 09: Review 4 menarik ulang topik Review 3 (lemah, atau acak logic-/view- kalau belum ada hasil) lewat data-topics.
test("odoo review 0034 carries Review 3 topics in data-topics and explains why", () => {
  const html = fs.readFileSync(path.join(ROOT, TRACK, "lessons", lessonFile("0034")), "utf8");
  const topics = ((html.match(/<div class="review"[^>]*data-topics="([^"]*)"/) || [])[1] || "").split(",").filter(Boolean);
  assert.ok(topics.length >= 2 && topics.every(t => /^(logic|view)-/.test(t)), `data-topics 0034: ${topics}`);
  assert.match(html, /Topik lemah Odoo 0025/);
});

// Tiket 11: Review 5 menarik ulang topik Review 4 (lemah, atau acak sec-/flow- kalau belum ada hasil) lewat data-topics.
test("odoo review 0042 carries Review 4 topics in data-topics and explains why", () => {
  const html = fs.readFileSync(path.join(ROOT, TRACK, "lessons", lessonFile("0042")), "utf8");
  const topics = ((html.match(/<div class="review"[^>]*data-topics="([^"]*)"/) || [])[1] || "").split(",").filter(Boolean);
  assert.ok(topics.length >= 2 && topics.every(t => /^(sec|flow)-/.test(t)), `data-topics 0042: ${topics}`);
  assert.match(html, /Topik lemah Odoo 0034/);
});

// Tiket 13: Review 6 menarik ulang topik Review 5 (lemah, atau acak cust-/wf- kalau belum ada hasil) lewat data-topics.
test("odoo review 0050 carries Review 5 topics in data-topics and explains why", () => {
  const html = fs.readFileSync(path.join(ROOT, TRACK, "lessons", lessonFile("0050")), "utf8");
  const topics = ((html.match(/<div class="review"[^>]*data-topics="([^"]*)"/) || [])[1] || "").split(",").filter(Boolean);
  assert.ok(topics.length >= 2 && topics.every(t => /^(cust|wf)-/.test(t)), `data-topics 0050: ${topics}`);
  assert.match(html, /Topik lemah Odoo 0042/);
});
