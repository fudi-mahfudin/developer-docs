// Run from repo root: node --test
// Setiap lesson dan reference di semua track punya jalan pulang ke indeks track (assets/README.md, bagian Navigasi):
// crumb "← Indeks" tepat setelah <main>, dan lesson-nav tiga slot [← prev] [← Indeks] [next →].
// Indeks track sendiri dibuka dengan crumb "← Semua track" ke root index.html.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const { ROOT, TRACKS, pages, tersediaCount } = require("../helpers");
const CRUMB = '<main>\n<nav class="crumb"><a href="../index.html">← Indeks</a></nav>\n';

TRACKS.forEach(track => {
  test(`${track}/index.html opens with the crumb back to the root index of all tracks`, () => {
    const html = fs.readFileSync(path.join(ROOT, track, "index.html"), "utf8");
    assert.ok(html.includes('<main>\n<nav class="crumb"><a href="../index.html">← Semua track</a></nav>\n'),
      `${track}/index.html: crumb "← Semua track" harus tepat setelah <main>`);
  });

  const lessons = pages(track, "lessons");
  const references = pages(track, "reference");

  test(`${track}: every lesson and reference opens with the crumb back to the track index`, () => {
    if (tersediaCount(track) > 0) assert.ok(lessons.length > 0, `${track}: index menandai lesson tersedia tapi tidak ada halaman lesson`);
    [...lessons, ...references].forEach(({ page, html }) =>
      assert.ok(html.includes(CRUMB), `${page}: crumb "← Indeks" harus tepat setelah <main>`));
  });

  test(`${track}: every lesson-nav has three slots with the index link in the middle`, () => {
    lessons.forEach(({ page, html }) => {
      const nav = (html.match(/<nav class="lesson-nav">\n([\s\S]*?)<\/nav>/) || [])[1];
      assert.ok(nav, `${page}: belum ada lesson-nav`);
      const slots = nav.split("\n").map(s => s.trim()).filter(Boolean);
      assert.equal(slots.length, 3, `${page}: lesson-nav harus tiga slot`);
      assert.equal(slots[1], '<a class="nav-index" href="../index.html">← Indeks</a>', `${page}: slot tengah harus indeks`);
      [slots[0], slots[2]].forEach(s =>
        assert.doesNotMatch(s, /href="\.\.\/index\.html"/, `${page}: indeks hanya di slot tengah, slot kosong pakai span.disabled`));
    });
  });
});
