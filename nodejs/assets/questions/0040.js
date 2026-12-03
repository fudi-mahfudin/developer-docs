// Soal lesson 0040 (track Node.js, modul Data lanjutan) · Keputusan desain CRUD. Format: assets/README.md.
// Sumber: https://www.postgresql.org/docs/current/queries-limit.html · https://www.rfc-editor.org/rfc/rfc9110 · https://www.rfc-editor.org/rfc/rfc5789
// https://docs.nestjs.com/application/validation#mapped-types · https://www.postgresql.org/docs/current/indexes-partial.html
// https://www.postgresql.org/docs/current/errcodes-appendix.html · https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/
QuestionBank.labelTopics({
  "crud-pagination-update": "Data lanjutan: offset vs cursor, whitelist sort, PUT vs PATCH dan update parsial",
  "crud-delete-konflik": "Data lanjutan: soft delete, 23505 → 409, optimistic concurrency (409/412), cek pemilik",
});

QuestionBank.register([
  {
    id: "0040-01", lesson: "0040", topic: "crud-pagination-update", type: "mc",
    prompt: "<code>GET /posts?page=5000</code> menjalankan <code>LIMIT 20 OFFSET 99980</code> dan lambat, padahal <code>id</code> ber-index. Kenapa?",
    options: {
      a: "Index tidak bisa dipakai bersama klausa LIMIT",
      b: "Baris yang dilewati OFFSET tetap dihitung server",
      c: "PostgreSQL mengunci tabel untuk setiap query OFFSET",
      d: "Kysely memuat semua baris, lalu dipotong Node",
    },
    answer: "b",
    explain: "Dokumentasi PostgreSQL: baris yang dilewati <code>OFFSET</code> \"still have to be computed inside the server\", jadi biayanya naik seiring nomor halaman. Cursor (<code>where id &lt; cursor</code>) langsung melompat lewat index.",
  },
  {
    id: "0040-02", lesson: "0040", topic: "crud-pagination-update", type: "mc",
    prompt: "Klien mengirim <code>?sort=title</code>. Cara paling aman memakai nilai ini untuk mengurutkan query Kysely?",
    options: {
      a: "orderBy(sql.raw(sort)), karena nama kolom tidak bisa diparameterkan",
      b: "orderBy(sql`${sort}`), supaya nilainya menjadi parameter yang terikat",
      c: "Escape tanda kutip, lalu sisipkan ke SQL",
      d: "Whitelist dengan @IsIn, lalu oper ke orderBy",
    },
    answer: "d",
    explain: "Nama kolom tidak bisa dikirim sebagai parameter, jadi batasi pilihannya: <code>@IsIn(SORTABLE)</code> di DTO, dan tipe <code>(typeof SORTABLE)[number]</code> membuat <code>orderBy</code> tetap diperiksa TypeScript. <code>sql.raw</code> membuka SQL injection; <code>sql`${sort}`</code> mengurutkan berdasarkan konstanta, bukan kolom.",
  },
  {
    id: "0040-03", lesson: "0040", topic: "crud-pagination-update", type: "mc",
    prompt: "<code>PATCH /posts/7</code> dengan body <code>{ \"title\": \"Baru\" }</code>. <code>UpdatePostDto</code> = <code>PartialType(CreatePostDto)</code> dan repository memanggil <code>set(dto)</code>. Apa yang terjadi pada <code>slug</code>?",
    options: {
      a: "Tidak berubah, karena Kysely mengabaikan field undefined",
      b: "Menjadi null, karena tidak ikut dikirim klien",
      c: "Request ditolak 400, karena slug wajib diisi",
      d: "Diisi ulang dengan nilai default kolom database",
    },
    answer: "a",
    explain: "<code>PartialType</code> membuat semua field opsional, dan Kysely membuang properti <code>undefined</code> dari <code>set()</code>. Itulah semantik <code>PATCH</code> (RFC 5789): terapkan perubahan yang dikirim saja. <code>PUT</code> mengganti seluruh state resource.",
  },
  {
    id: "0040-04", lesson: "0040", topic: "crud-delete-konflik", type: "mc",
    prompt: "Insert post dengan slug yang sudah ada gagal dengan error <code>pg</code> ber-<code>code</code> <code>23505</code>. Response yang tepat?",
    options: {
      a: "500, karena error itu berasal dari database",
      b: "400, karena body request dianggap tidak valid",
      c: "409 Conflict, lewat ConflictException yang dilempar service",
      d: "404, karena slug lama tidak bisa ditemukan",
    },
    answer: "c",
    explain: "<code>23505</code> adalah <code>unique_violation</code>. Request-nya valid, tetapi bertentangan dengan state resource saat ini, jadi 409 Conflict (RFC 9110). Error lain tetap dilempar ulang dan menjadi 500.",
  },
  {
    id: "0040-05", lesson: "0040", topic: "crud-delete-konflik", type: "mc",
    prompt: "<code>update posts … where id = 7 and version = 3</code> mengubah 0 baris, padahal post 7 masih ada. Apa artinya, dan response-nya?",
    options: {
      a: "Post sudah terhapus, balas 404 Not Found",
      b: "Versi berubah, balas 409 (412 lewat If-Match)",
      c: "Query salah, ulangi update tanpa syarat version",
      d: "Transaksi gagal, balas 500 lalu coba lagi",
    },
    answer: "b",
    explain: "Orang lain sudah menyimpan lebih dulu dan menaikkan <code>version</code>. Menimpa tanpa syarat justru menghasilkan lost update. Lewat body balas 409; kalau versi dikirim sebagai ETag di <code>If-Match</code>, kondisi yang gagal dibalas 412 Precondition Failed.",
  },
  {
    id: "0040-06", lesson: "0040", topic: "crud-delete-konflik", type: "mc",
    prompt: "<code>RolesGuard</code> memastikan user ber-role <code>author</code>. User A memanggil <code>DELETE /posts/9</code> milik user B. Apa yang seharusnya mencegah penghapusan?",
    options: {
      a: "RolesGuard, karena role author sudah dicek",
      b: "ValidationPipe, karena id bukan milik user",
      c: "Foreign key author_id di tabel posts",
      d: "Filter author_id = user.id saat delete",
    },
    answer: "d",
    explain: "Guard role menjawab \"boleh memanggil endpoint?\", bukan \"boleh mengubah resource <em>ini</em>?\". Cek pemilik butuh data resource, jadi taruh di query (<code>where author_id = user.id</code>) dan balas 404 (atau 403) kalau 0 baris terhapus.",
  },
  {
    id: "0040-oral-1", lesson: "0040", topic: "crud-pagination-update", type: "oral",
    prompt: "Tulis kode (di kertas, 5 menit): <code>listPosts(limit, cursor?)</code> dengan Kysely untuk <code>GET /posts</code>: cursor pagination berdasarkan <code>id</code> menurun, tanpa post yang sudah di-soft-delete, dan kembalikan <code>{ items, nextCursor }</code> dengan <code>nextCursor = null</code> di halaman terakhir. Lalu jelaskan kenapa tidak memakai <code>OFFSET</code>.",
    sample: "<pre><code>async function listPosts(limit: number, cursor?: number) {\n  const rows = await db.selectFrom('posts')\n    .select(['id', 'slug', 'title', 'created_at'])\n    .where('deleted_at', 'is', null)\n    .$if(cursor !== undefined, (qb) =&gt; qb.where('id', '&lt;', cursor!))\n    .orderBy('id', 'desc')\n    .limit(limit + 1)\n    .execute();\n  const items = rows.slice(0, limit);\n  const nextCursor = rows.length &gt; limit ? items[items.length - 1].id : null;\n  return { items, nextCursor };\n}</code></pre>",
    checklist: [
      "where('id', '&lt;', cursor) hanya kalau cursor ada ($if atau assign ulang)",
      "orderBy('id', 'desc') konsisten dengan arah cursor",
      "limit + 1 (atau cara lain) untuk tahu ada halaman berikutnya",
      "where('deleted_at', 'is', null) disertakan",
      "nextCursor = id item terakhir, atau null di halaman terakhir",
      "alasan bukan OFFSET: baris yang dilewati tetap dihitung, hasil bisa dobel saat ada insert",
    ],
  },
]);
