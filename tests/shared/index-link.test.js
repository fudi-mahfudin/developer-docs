// Run from repo root: node --test
// Setiap lesson dan reference di semua track punya jalan pulang ke indeks track (ADR 0003, bagian Navigasi):
// crumb "← Indeks" tepat setelah <main>, dan lesson-nav tiga slot [← prev] [← Indeks] [next →].
// Indeks track sendiri dibuka dengan crumb "← Semua track" ke root index.html.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");
const TRACKS = ["dotnet", "fhir", "sysdesign", "nodejs", "soledev"];
const CRUMB = '<main>\n<nav class="crumb"><a href="../index.html">← Indeks</a></nav>\n';

const pages = (track, sub) => {
  const dir = path.join(ROOT, track, sub);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith(".html")).map(f => ({
    page: `${track}/${sub}/${f}`,
    html: fs.readFileSync(path.join(dir, f), "utf8"),
  }));
};

TRACKS.forEach(track => {
  test(`${track}/index.html opens with the crumb back to the root index of all tracks`, () => {
    const html = fs.readFileSync(path.join(ROOT, track, "index.html"), "utf8");
    assert.ok(html.includes('<main>\n<nav class="crumb"><a href="../index.html">← Semua track</a></nav>\n'),
      `${track}/index.html: crumb "← Semua track" harus tepat setelah <main>`);
  });

  const lessons = pages(track, "lessons");
  const references = pages(track, "reference");

  test(`${track}: every lesson and reference opens with the crumb back to the track index`, () => {
    assert.ok(lessons.length > 0, `${track}: tidak ada lesson`);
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
