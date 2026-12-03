// Run from repo root: node --test
// Track Node.js, modul Data lanjutan: Kysely & CRUD (0036–0040, spec .scratch/materi-kysely-crud/spec.md).
// Bagian Kysely (0036–0038): cakupan topik, sitasi primer, blok kode, soal "tulis kode", label versi Kysely 0.29,
// impor migrasi dari 'kysely/migration', dan Prisma hanya muncul di perbandingan 0038.
// Bagian CRUD (0039–0040): slug crud-, tanpa Prisma di 0039, versi jawaban 2 menit identik di tiga tempat
// (kotak 0039, bagian atas reference/tahapan-crud.html, sample oral bank 0039), dan reference tahapan CRUD.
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
  "0039": { file: "0039-tahapan-crud.html", topics: ["crud-tahapan", "crud-lapisan"],
    keywords: ["kontrak API", "migrasi", "createTable", "Insertable", "Updateable", "repository", "service", "DTO", "class-validator",
      "ValidationPipe", "ParseIntPipe", "201", "204", "404", "NotFoundException", "integration test", "versi jawaban 2 menit"],
    cites: [/kysely\.dev\/docs\/migrations/, /docs\.nestjs\.com\/application\/validation/, /docs\.nestjs\.com\/fundamentals\/testing/, /rfc-editor\.org\/rfc\/rfc9110/] },
  "0040": { file: "0040-keputusan-desain-crud.html", topics: ["crud-pagination-update", "crud-delete-konflik"],
    keywords: ["OFFSET", "cursor", "whitelist", "PUT", "PATCH", "PartialType", "soft delete", "deleted_at", "23505", "409", "ConflictException",
      "version", "412", "If-Match", "Idempotency-Key", "author_id", "403"],
    cites: [/postgresql\.org\/docs\/current\/errcodes-appendix/, /postgresql\.org\/docs\/current\/queries-limit/, /rfc-editor\.org\/rfc\/rfc5789/, /rfc-editor\.org\/rfc\/rfc9110/] },
};
const NUMS = Object.keys(LESSONS);
const pick = nums => Object.fromEntries(nums.map(n => [n, LESSONS[n]]));
const KYSELY = pick(["0036", "0037", "0038"]);
const CRUD = pick(["0039", "0040"]);
const MODULE = "Data lanjutan";

test("modul Data lanjutan (Kysely): own topics with kysely- prefix, >= 2 mc per topic, >= 1 oral per lesson", () => {
  nj.assertModuleTopics(KYSELY, "kysely-");
});

test("modul Data lanjutan (CRUD): own topics with crud- prefix, >= 2 mc per topic, >= 1 oral per lesson", () => {
  nj.assertModuleTopics(CRUD, "crud-");
});

test("modul Data lanjutan topic slugs are recorded in the glossary", () => {
  const section = nj.section("GLOSSARY.md", "## Data lanjutan: Kysely & CRUD");
  NUMS.flatMap(n => LESSONS[n].topics).forEach(t => assert.ok(section.includes(`\`${t}\``), `GLOSSARY belum mencatat ${t}`));
});

test("modul Data lanjutan sources are listed in RESOURCES", () => {
  const section = nj.section("RESOURCES.md", "### Data lanjutan: Kysely & CRUD (0036–0040)");
  [/kysely\.dev\/docs\/getting-started/, /kysely\.dev\/docs\/migrations/, /docs\.nestjs\.com\/fundamentals\/custom-providers/,
    /errcodes-appendix/, /queries-limit/, /rfc5789/, /rfc9110/]
    .forEach(re => assert.match(section, re));
});

test("each Data lanjutan lesson covers the spec keywords", () => {
  NUMS.forEach(n => {
    const html = nj.readLesson(n);
    LESSONS[n].keywords.forEach(k => assert.ok(html.includes(k), `${n}: belum membahas ${k}`));
  });
});

test("each Data lanjutan lesson cites its required primary sources", () => {
  NUMS.forEach(n => {
    const cited = [...nj.readLesson(n).matchAll(/<sup class="cite"><a href="([^"]+)"/g)].map(m => m[1]);
    LESSONS[n].cites.forEach(re => assert.ok(cited.some(u => re.test(u)), `${n}: belum ada .cite ke ${re}`));
  });
});

test("each Data lanjutan lesson: one win, module kicker, cite numbering, code block, quiz per topic, oral blocks, no lab", () => {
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

test("each Data lanjutan lesson has a 'tulis kode' oral question", () => {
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

test("Data lanjutan lessons are listed as tersedia, and review 0035 opens the module", () => {
  nj.assertListedAsTersedia(LESSONS);
  const nav = (nj.readLesson("0035").match(/<nav class="lesson-nav">([\s\S]*?)<\/nav>/) || [])[1] || "";
  assert.match(nav, /href="0036-kysely-dasar\.html"/);
});

test("0039 teaches CRUD with Kysely only: no Prisma in the lesson or its bank", () => {
  assert.doesNotMatch(nj.readLesson("0039"), /prisma/i);
  assert.doesNotMatch(nj.read("assets/questions/0039.js"), /prisma/i);
});

// Versi jawaban 2 menit: <blockquote class="jawaban-2-menit"> di 0039 dan reference, sama persis dengan sample oral "Jelaskan" bank 0039.
const twoMinute = (html, label) => {
  const m = html.match(/<blockquote class="jawaban-2-menit">([\s\S]*?)<\/blockquote>/);
  assert.ok(m, `${label}: belum ada kotak jawaban-2-menit`);
  return m[1].replace(/\s+/g, " ").trim();
};
const plainWords = html => html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;

test("the 2-minute answer is identical in lesson 0039, the tahapan-crud reference, and the 0039 bank oral sample", () => {
  const lesson = twoMinute(nj.readLesson("0039"), "0039");
  const ref = twoMinute(nj.read("reference/tahapan-crud.html"), "reference");
  const oral = nj.lessonQuestions("0039").oral.find(q => /^Jelaskan/.test(q.prompt));
  assert.ok(oral, "0039: butuh soal oral 'Jelaskan tahapan…'");
  assert.equal(lesson, ref, "versi 2 menit: lesson vs reference");
  assert.equal(oral.sample.replace(/\s+/g, " ").trim(), lesson, "versi 2 menit: bank vs lesson");
  const n = plainWords(lesson);
  assert.ok(n >= 250 && n <= 300, `versi 2 menit ${n} kata, target 250–300`);
});

test("reference tahapan-crud: 2-minute answer on top, step/design tables, pre-merge checklist, backlinks, cites", () => {
  const html = nj.read("reference/tahapan-crud.html");
  assert.match(html, /href="\.\.\/\.\.\/assets\/style\.css"/);
  assert.match(html, /<body class="reference">/);
  assert.match(html, /<div class="kicker">Reference · Node\.js · /);
  const order = ['class="jawaban-2-menit"', "<h2>Tahapan", "<h2>Keputusan desain", "<h2>Checklist sebelum merge"]
    .map(k => { const i = html.indexOf(k); assert.ok(i >= 0, `reference: belum ada ${k}`); return i; });
  assert.deepEqual(order, [...order].sort((a, b) => a - b), "urutan bagian reference");
  ["0039-tahapan-crud.html", "0040-keputusan-desain-crud.html"].forEach(l => assert.ok(html.includes(`href="../lessons/${l}"`), `belum menautkan ${l}`));
  ["404", "409", "412", "201", "204", "23505", "cursor", "PATCH", "deleted_at"].forEach(k => assert.ok(html.includes(k), `reference belum memuat ${k}`));
  assertCitesNumbered(html, "tahapan-crud");
});

test("reference tahapan-crud is linked from 0039, 0040, index, and ROADMAP; 0038 leads into 0039", () => {
  ["0039", "0040"].forEach(n => assert.ok(nj.readLesson(n).includes('href="../reference/tahapan-crud.html"'), `${n} belum menautkan reference`));
  assert.ok(nj.read("index.html").includes('href="reference/tahapan-crud.html"'), "index belum menautkan reference");
  assert.ok(nj.read("ROADMAP.md").includes("(reference/tahapan-crud.html)"), "ROADMAP belum menautkan reference");
  assert.match(nj.readLesson("0038"), /<a href="0039-tahapan-crud\.html">lesson 0039<\/a>/);
  assert.doesNotMatch(nj.readLesson("0038"), /\(segera\)/);
});
