// Soal lesson 0039 (track Node.js, modul Data lanjutan) · Tahapan membuat fitur CRUD. Format: assets/README.md.
// Sumber: https://www.rfc-editor.org/rfc/rfc9110#name-status-codes · https://kysely.dev/docs/migrations · https://docs.nestjs.com/application/validation
// https://docs.nestjs.com/controllers · https://docs.nestjs.com/exception-filters · https://docs.nestjs.com/fundamentals/testing
// Sample soal 0039-oral-2 = versi jawaban 2 menit, identik dengan kotak di lesson 0039 dan reference/tahapan-crud.html.
QuestionBank.labelTopics({
  "crud-tahapan": "Data lanjutan: urutan tahapan CRUD, kontrak API dulu, constraint di migrasi, versi jawaban 2 menit",
  "crud-lapisan": "Data lanjutan: repository vs service vs controller, status 201/200/204/404, jenis test per lapis",
});

const TWO_MINUTE_ANSWER = "<p>\"Saya mulai dari kontrak, bukan dari kode. <strong>Satu, requirement dan kontrak API:</strong> endpoint, bentuk request dan response, status code, dan aturan tiap field, karena kontrak itu yang disepakati dengan klien dan menjadi dasar test. <strong>Dua, skema dan migrasi:</strong> tabel dengan NOT NULL, unique, dan foreign key di file migrasi yang bisa di-review dan di-rollback, karena database adalah penjaga integritas terakhir. <strong>Tiga, tipe:</strong> interface tabel untuk Kysely, ditulis atau di-generate dengan kysely-codegen, supaya salah nama kolom gagal saat compile. <strong>Empat, repository:</strong> semua query Kysely tabel itu, kolom dipilih eksplisit dan memakai returning, supaya query terkumpul di satu tempat dan bisa diuji ke database sungguhan. <strong>Lima, service:</strong> aturan bisnis, misalnya author diambil dari token, bukan dari body, dan keputusan kalau data tidak ada, karena aturan tidak boleh tersebar di controller. <strong>Enam, DTO dan validasi:</strong> class dengan class-validator dan ValidationPipe whitelist, supaya input buruk ditolak 400 sebelum menyentuh service. <strong>Tujuh, controller:</strong> tipis, hanya routing, ParseIntPipe untuk id, dan status yang tepat: 201 untuk create, 200 untuk baca dan update, 204 untuk delete. <strong>Delapan, error mapping:</strong> tidak ditemukan jadi 404, unique violation jadi 409, sisanya 500 tanpa membocorkan detail database, karena klien butuh error yang konsisten. <strong>Sembilan, test:</strong> unit test service dengan repository di-mock, integration test repository ke PostgreSQL, dan e2e untuk status code, karena tiap lapis gagal dengan cara berbeda. Setelah fondasi itu, ada keputusan yang bergantung konteks: pagination offset atau cursor, PUT atau PATCH, soft atau hard delete, dan optimistic locking kalau ada update bersamaan. Saya bisa masuk ke salah satunya kalau Anda mau.\"</p>";

QuestionBank.register([
  {
    id: "0039-01", lesson: "0039", topic: "crud-tahapan", type: "mc",
    prompt: "Interviewer bertanya tahapan membuat fitur CRUD. Langkah mana yang paling tepat dikerjakan <em>pertama</em>?",
    options: {
      a: "Menulis controller dulu, lalu menyesuaikan tabel database",
      b: "Membuat tabel langsung lewat GUI database produksi",
      c: "Menyepakati kontrak API: endpoint, status, aturan field",
      d: "Menulis unit test service sebelum ada skema",
    },
    answer: "c",
    explain: "Kontrak API (endpoint, bentuk request/response, status code, aturan field) disepakati dengan klien dan menjadi dasar skema, validasi, serta daftar test. Tanpa kontrak, setiap lapis menebak sendiri.",
  },
  {
    id: "0039-02", lesson: "0039", topic: "crud-tahapan", type: "mc",
    prompt: "Service sudah mengecek \"slug belum dipakai\" sebelum insert. Kenapa kolom <code>slug</code> tetap diberi constraint <code>unique</code> di migrasi?",
    options: {
      a: "Dua request bersamaan bisa lolos pengecekan yang sama",
      b: "Kysely menolak insert ke kolom yang tidak unique",
      c: "Constraint unique membuat pengecekan di service lebih cepat",
      d: "Supaya ValidationPipe bisa membaca aturan langsung dari database",
    },
    answer: "a",
    explain: "Cek-lalu-insert punya celah race condition: dua request bisa sama-sama melihat slug kosong lalu sama-sama insert. Hanya constraint database yang menjamin keunikan. Pelanggarannya dipetakan ke 409 (lesson 0040).",
  },
  {
    id: "0039-03", lesson: "0039", topic: "crud-lapisan", type: "mc",
    prompt: "<code>repo.update(id, data)</code> memakai <code>returning</code> + <code>executeTakeFirst()</code> dan mengembalikan <code>undefined</code> kalau id tidak ada. Di mana <code>NotFoundException</code> sebaiknya dilempar?",
    options: {
      a: "Di repository, tepat setelah executeTakeFirst mengembalikan undefined",
      b: "Di controller, dengan membungkus setiap pemanggilan service",
      c: "Di exception filter global untuk semua undefined",
      d: "Di service, karena itu keputusan aturan bisnis",
    },
    answer: "d",
    explain: "Repository hanya berurusan dengan query dan tidak tahu HTTP. Service memutuskan arti \"tidak ada\" (404, atau mungkin membuat baru), dan controller tetap tipis. Unit test service cukup me-mock repository yang mengembalikan <code>undefined</code>.",
  },
  {
    id: "0039-04", lesson: "0039", topic: "crud-lapisan", type: "mc",
    prompt: "Handler <code>@Delete(':id') remove()</code> tidak mengembalikan body. Tanpa decorator tambahan, status apa yang dikirim Nest, dan apa perbaikannya?",
    options: {
      a: "204 otomatis karena handler tidak mengembalikan nilai apa-apa",
      b: "200; tambahkan @HttpCode(204) untuk respons sukses tanpa body",
      c: "201 karena Nest memakai Created untuk semua mutasi",
      d: "202 karena delete selalu dianggap diproses secara asinkron",
    },
    answer: "b",
    explain: "Dokumentasi Nest: status default selalu 200, kecuali <code>POST</code> yang 201. <code>@HttpCode(204)</code> mengubahnya menjadi No Content, status yang sesuai untuk sukses tanpa body (RFC 9110).",
  },
  {
    id: "0039-oral-1", lesson: "0039", topic: "crud-lapisan", type: "oral",
    prompt: "Tulis kode (di kertas, 6 menit): anggap <code>CreatePostDto</code>, <code>PostsTable</code>, dan token <code>KYSELY</code> sudah ada. Tulis endpoint <code>PATCH /posts/:id</code>: <code>UpdatePostDto</code>, method repository <code>update</code> dengan Kysely yang mengembalikan post terbaru atau <code>undefined</code>, service yang menghasilkan 404, dan handler controller.",
    sample: "<pre><code>export class UpdatePostDto extends PartialType(CreatePostDto) {}\n\n// posts.repository.ts\nupdate(id: number, data: PostUpdate) {\n  return this.db.updateTable('posts').set(data)\n    .where('id', '=', id)\n    .returning(['id', 'slug', 'title'])\n    .executeTakeFirst();\n}</code></pre><pre><code>// posts.service.ts\nasync update(id: number, dto: UpdatePostDto) {\n  const post = await this.posts.update(id, dto);\n  if (!post) throw new NotFoundException(`Post ${id} tidak ditemukan`);\n  return post;\n}\n\n// posts.controller.ts\n@Patch(':id')\nupdate(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePostDto) {\n  return this.posts.update(id, dto);\n}</code></pre>",
    checklist: [
      "UpdatePostDto memakai PartialType(CreatePostDto) atau semua field @IsOptional",
      "repository: updateTable('posts').set(data).where('id', '=', id)",
      "returning + executeTakeFirst, tanpa select terpisah",
      "NotFoundException dilempar di service, bukan di repository atau controller",
      "@Patch(':id') dengan ParseIntPipe dan @Body() dto: UpdatePostDto",
      "status disebut: 200 sukses, 400 input tidak valid, 404 tidak ada",
    ],
  },
  {
    id: "0039-oral-2", lesson: "0039", topic: "crud-tahapan", type: "oral",
    prompt: "Jelaskan tahapan Anda membuat fitur CRUD yang ideal, dari requirement sampai siap di-merge (jawab dalam 2 menit).",
    sample: TWO_MINUTE_ANSWER,
    checklist: [
      "mulai dari kontrak API (endpoint, status code, aturan field), bukan dari kode",
      "migrasi dengan constraint (unique, foreign key) sebelum repository",
      "repository (query), service (aturan bisnis), dan controller (routing) dipisah",
      "validasi DTO dengan ValidationPipe dan status 201/200/204 yang tepat",
      "error dipetakan: tidak ada → 404, unique violation → 409, sisanya 500 tanpa detail",
      "tiga jenis test (unit, integration ke database, e2e) dan satu kalimat \"kenapa\" per langkah",
    ],
  },
]);
