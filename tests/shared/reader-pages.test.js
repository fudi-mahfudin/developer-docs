// Run from repo root: node --test
// Every lesson and reference loads the reading tool (assets/reader.js, ADR 0003), and every lesson-nav marks its
// prev/next links with rel so ←/→ can find them (assets/README.md, bagian Navigasi).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");
const TRACKS = ["sysdesign", "nodejs", "soledev"];
const READER_TAG = '<script src="../../assets/reader.js"></script>\n</body>';

const pages = (track, sub) => {
  const dir = path.join(ROOT, track, sub);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith(".html")).map(f => ({
    page: `${track}/${sub}/${f}`,
    html: fs.readFileSync(path.join(dir, f), "utf8"),
  }));
};

TRACKS.forEach(track => {
  const lessons = pages(track, "lessons");
  const references = pages(track, "reference");

  test(`${track}: every lesson and reference loads reader.js right before </body>`, () => {
    assert.ok(lessons.length > 0, `${track}: tidak ada lesson`);
    [...lessons, ...references].forEach(({ page, html }) => {
      assert.ok(html.includes(READER_TAG), `${page}: <script src="../../assets/reader.js"></script> harus tepat sebelum </body>`);
      assert.equal(html.split("assets/reader.js").length - 1, 1, `${page}: reader.js dimuat lebih dari sekali`);
    });
  });

  test(`${track}: lesson-nav links carry rel="prev" and rel="next"`, () => {
    lessons.forEach(({ page, html }) => {
      const nav = (html.match(/<nav class="lesson-nav">\n([\s\S]*?)<\/nav>/) || [])[1];
      assert.ok(nav, `${page}: belum ada lesson-nav`);
      const [prev, index, next] = nav.split("\n").map(s => s.trim()).filter(Boolean);
      const check = (slot, rel, label) => {
        if (slot.startsWith("<span")) return assert.match(slot, /^<span class="disabled">/, `${page}: slot ${label} kosong pakai span.disabled`);
        assert.match(slot, new RegExp(`^<a [^>]*\\brel="${rel}"`), `${page}: tautan ${label} harus rel="${rel}"`);
      };
      check(prev, "prev", "sebelumnya");
      check(next, "next", "berikutnya");
      assert.doesNotMatch(index, /\brel=/, `${page}: tautan indeks tidak memakai rel`);
    });
  });
});
