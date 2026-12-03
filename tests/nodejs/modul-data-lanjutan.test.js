// Run from repo root: node --test
// Track Node.js, modul Data lanjutan: Kysely & CRUD (0036–0040, spec .scratch/materi-kysely-crud/spec.md).
// Bagian Kysely (0036–0038): cakupan topik, sitasi primer, blok kode, soal "tulis kode", label versi Kysely 0.29,
// impor migrasi dari 'kysely/migration', dan Prisma hanya muncul di perbandingan 0038.
// Aturan umum (kata opsi, posisi jawaban, format lisan, kicker, nav ke tetangga) diuji track.test.js.
const test = require("node:test");
const assert = require("node:assert/strict");
const { forTrack, assertCitesNumbered } = require("../helpers.js");

const nj = forTrack("nodejs");
const LESSONS = {
  "0036": { file: "0036-kysely-dasar.html", topics: ["kysely-dasar-tipe", "kysely-query-crud"],
    keywords: ["query builder", "ORM", "Generated&lt;", "ColumnType", "Selectable", "Insertable", "Updateable", "PostgresDialect", "Pool",
      "selectFrom", "insertInto", "updateTable", "deleteFrom", "returning", "executeTakeFirst", "executeTakeFirstOrThrow", "NoResultError", "destroy()"],
    cites: [/kysely\.dev\/docs\/getting-started/, /kysely-apidoc\//, /github\.com\/kysely-org\/kysely\/releases/] },
  "0037": { file: "0037-kysely-lanjutan.html", topics: ["kysely-join-filter", "kysely-transaksi-migrasi"],
    keywords: ["innerJoin", "leftJoin", "jsonArrayFrom", "$if", "eb.or", "sql.raw", "sql.ref", "db.transaction()", "trx", "rollback",
      "setIsolationLevel", "Migrator", "FileMigrationProvider", "kysely/migration", "Kysely&lt;any&gt;", "kysely-codegen"],
    cites: [/kysely\.dev\/docs\/recipes\/raw-sql/, /kysely\.dev\/docs\/examples\/transactions\//, /kysely\.dev\/docs\/migrations/, /kysely\.dev\/docs\/generating-types/] },
  "0038": { file: "0038-kysely-di-nestjs.html", topics: ["kysely-nest-provider", "kysely-vs-prisma"],
    keywords: ["KYSELY", "useFactory", "@Inject(KYSELY)", "onModuleDestroy", "enableShutdownHooks", "repository", "Transaction&lt;DB&gt;", "trx", "Prisma", "require(esm)"],
    cites: [/docs\.nestjs\.com\/fundamentals\/custom-providers/, /kysely\.dev\/docs\/recipes\/relations/] },
};
const NUMS = Object.keys(LESSONS);
const MODULE = "Data lanjutan";

test("modul Data lanjutan (Kysely): own topics with kysely- prefix, >= 2 mc per topic, >= 1 oral per lesson", () => {
  nj.assertModuleTopics(LESSONS, "kysely-");
});

test("modul Data lanjutan topic slugs are recorded in the glossary", () => {
  const section = nj.section("GLOSSARY.md", "## Data lanjutan: Kysely & CRUD");
  NUMS.flatMap(n => LESSONS[n].topics).forEach(t => assert.ok(section.includes(`\`${t}\``), `GLOSSARY belum mencatat ${t}`));
});

test("modul Data lanjutan sources are listed in RESOURCES", () => {
  const section = nj.section("RESOURCES.md", "### Data lanjutan: Kysely & CRUD (0036–0040)");
  [/kysely\.dev\/docs\/getting-started/, /kysely\.dev\/docs\/migrations/, /docs\.nestjs\.com\/fundamentals\/custom-providers/]
    .forEach(re => assert.match(section, re));
});

test("each Kysely lesson covers the spec keywords", () => {
  NUMS.forEach(n => {
    const html = nj.readLesson(n);
    LESSONS[n].keywords.forEach(k => assert.ok(html.includes(k), `${n}: belum membahas ${k}`));
  });
});

test("each Kysely lesson cites its required primary sources", () => {
  NUMS.forEach(n => {
    const cited = [...nj.readLesson(n).matchAll(/<sup class="cite"><a href="([^"]+)"/g)].map(m => m[1]);
    LESSONS[n].cites.forEach(re => assert.ok(cited.some(u => re.test(u)), `${n}: belum ada .cite ke ${re}`));
  });
});

test("each Kysely lesson: one win, module kicker, cite numbering, code block, quiz per topic, oral blocks, no lab", () => {
  NUMS.forEach(n => {
    const html = nj.readLesson(n);
    assert.equal((html.match(/<div class="win">/g) || []).length, 1, `${n}: harus tepat satu win`);
    assert.match(html, new RegExp(`<div class="kicker">Lesson ${n} · Node\\.js · Modul ${MODULE} · ±\\d+ menit</div>`));
    assertCitesNumbered(html, n);
    assert.match(html, /<pre><code>/, `${n}: wajib punya blok <pre><code>`);
    LESSONS[n].topics.forEach(t =>
      assert.match(html, new RegExp(`data-bank-lesson="${n}" data-bank-topic="[^"]*${t}`), `${n}: belum ada kuis ${t}`));
    const blocks = (html.match(/Lulus (jika|kalau) minimal 4 dari 6\./g) || []).length;
    assert.equal(blocks, nj.lessonQuestions(n).oral.length, `${n}: blok lisan statis = soal lisan bank`);
    assert.doesNotMatch(html, /hands-on\.js|class="script"|sql-exercise/, `${n}: tanpa lab`);
  });
});

test("each Kysely lesson has a 'tulis kode' oral question", () => {
  NUMS.forEach(n => {
    const { oral } = nj.lessonQuestions(n);
    assert.ok(oral.some(q => /^Tulis kode/.test(q.prompt) && /<pre><code>/.test(q.sample)), `${n}: butuh soal oral tulis kode`);
  });
});

test("Kysely is version-labelled 0.29, migrations import from kysely/migration, Prisma only compared in 0038", () => {
  assert.match(nj.readLesson("0036"), /Kysely 0\.29/);
  const l37 = nj.readLesson("0037");
  assert.match(l37, /from 'kysely\/migration'/);
  assert.doesNotMatch(l37, /import \{[^}]*Migrator[^}]*\} from 'kysely';/, "0037: Migrator bukan dari 'kysely' sejak 0.29");
  assert.doesNotMatch(l37, /Prisma(Service|Client)/, "0037: tanpa kode Prisma");
  assert.match(nj.readLesson("0038"), /<th>Prisma<\/th><th>Kysely<\/th>/, "0038: tabel perbandingan Prisma vs Kysely");
  assert.match(nj.read("MISSION.md"), /Kysely 0\.29/);
});

test("Kysely lessons are listed as tersedia, and review 0035 opens the module", () => {
  nj.assertListedAsTersedia(LESSONS);
  const nav = (nj.readLesson("0035").match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, /href="0036-kysely-dasar\.html"/);
});
