// Soal lesson 0036 (track Node.js, modul Data lanjutan) · Kysely dasar. Format: assets/README.md.
// Sumber: https://kysely.dev/docs/getting-started · https://kysely.dev/docs/recipes/relations
// https://kysely-org.github.io/kysely-apidoc/interfaces/SelectQueryBuilder.html · https://kysely-org.github.io/kysely-apidoc/classes/InsertResult.html
QuestionBank.labelTopics({
  "kysely-dasar-tipe": "Data lanjutan: query builder vs ORM, interface Database, Generated/Selectable/Insertable, PostgresDialect",
  "kysely-query-crud": "Data lanjutan: insert/select/update/delete Kysely, returning, execute vs executeTakeFirst(OrThrow)",
});

QuestionBank.register([
  {
    id: "0036-01", lesson: "0036", topic: "kysely-dasar-tipe", type: "mc",
    prompt: "Dari mana Kysely tahu bahwa tabel <code>users</code> punya kolom <code>email</code> bertipe <code>string</code>?",
    options: {
      a: "Membaca skema database saat aplikasi start",
      b: "Dari interface Database yang Anda tulis",
      c: "Dari file schema.prisma yang di-generate otomatis",
      d: "Dari decorator @Column di class entity",
    },
    answer: "b",
    explain: "Kysely tidak membaca database saat compile maupun start. Tipe berasal dari interface yang Anda berikan sebagai parameter <code>Kysely&lt;Database&gt;</code>; interface itu bisa ditulis manual atau di-generate (mis. <code>kysely-codegen</code>). <code>schema.prisma</code> milik Prisma, <code>@Column</code> milik TypeORM.",
  },
  {
    id: "0036-02", lesson: "0036", topic: "kysely-dasar-tipe", type: "mc",
    prompt: "Kolom <code>id</code> diisi otomatis oleh PostgreSQL (<code>serial</code>). Bagaimana menulisnya di interface tabel agar <code>insertInto('users').values({ email })</code> lolos compile?",
    options: {
      a: "<code>id?: number</code>, properti opsional biasa",
      b: "<code>id: number | null</code>, nullable",
      c: "<code>id: any</code>, karena diisi database",
      d: "<code>id: Generated&lt;number&gt;</code>, opsional saat insert",
    },
    answer: "d",
    explain: "<code>Generated&lt;T&gt;</code> membuat kolom opsional saat insert dan update, tetapi tetap <code>number</code> saat dibaca. Dokumentasi Kysely melarang properti opsional di interface tabel, dan <code>number | null</code> berarti kolomnya nullable, yang tidak benar untuk primary key.",
  },
  {
    id: "0036-03", lesson: "0036", topic: "kysely-query-crud", type: "mc",
    prompt: "<code>GET /users/:id</code> harus mengembalikan 404 kalau user tidak ada. Method eksekusi mana yang paling cocok, lalu service mengecek hasilnya?",
    options: {
      a: "executeTakeFirst, hasilnya undefined bila baris kosong",
      b: "execute, lalu ambil indeks nol array",
      c: "executeTakeFirstOrThrow, biarkan error naik ke klien",
      d: "returningAll, supaya baris selalu dikembalikan database",
    },
    answer: "a",
    explain: "<code>executeTakeFirst()</code> mengembalikan baris pertama atau <code>undefined</code>, jadi service bisa melempar <code>NotFoundException</code> dengan pesan yang jelas. <code>executeTakeFirstOrThrow()</code> melempar <code>NoResultError</code> yang, tanpa dipetakan, menjadi 500. <code>returningAll</code> hanya untuk query tulis.",
  },
  {
    id: "0036-04", lesson: "0036", topic: "kysely-query-crud", type: "mc",
    prompt: "Di PostgreSQL, bagaimana cara mendapatkan <code>id</code> user yang baru saja di-insert dengan Kysely?",
    options: {
      a: "Baca result.insertId dari hasil execute insert",
      b: "Jalankan select max(id) tepat setelah insert",
      c: "Tambahkan returning(['id']) pada query insert itu",
      d: "Panggil db.lastInsertId() setelah query insert selesai",
    },
    answer: "c",
    explain: "Di PostgreSQL <code>InsertResult.insertId</code> selalu <code>undefined</code>; id diambil dengan <code>returning</code> (atau <code>returningAll</code>) dalam query yang sama. <code>select max(id)</code> salah saat ada insert bersamaan, dan <code>lastInsertId</code> tidak ada di Kysely.",
  },
  {
    id: "0036-oral-1", lesson: "0036", topic: "kysely-query-crud", type: "oral",
    prompt: "Tulis kode (di kertas, 5 menit): interface tabel <code>posts</code> (id auto increment, <code>title</code>, <code>author_id</code>, <code>published_at</code> yang boleh kosong), interface <code>Database</code>, lalu fungsi <code>publish(id)</code> yang mengisi <code>published_at</code> dengan waktu sekarang dan mengembalikan <code>id</code> + <code>published_at</code>, atau <code>undefined</code> kalau post tidak ada.",
    sample: "<pre><code>interface PostsTable {\n  id: Generated&lt;number&gt;;\n  title: string;\n  author_id: number;\n  published_at: Date | null;\n}\ninterface Database { posts: PostsTable; }\n\nconst db = new Kysely&lt;Database&gt;({\n  dialect: new PostgresDialect({ pool: new Pool({ connectionString: process.env.DATABASE_URL }) }),\n});\n\nfunction publish(id: number) {\n  return db\n    .updateTable('posts')\n    .set({ published_at: new Date() })\n    .where('id', '=', id)\n    .returning(['id', 'published_at'])\n    .executeTakeFirst();\n}</code></pre>",
    checklist: [
      "id ditulis sebagai Generated&lt;number&gt;",
      "kolom nullable ditulis Date | null, bukan properti opsional",
      "Kysely&lt;Database&gt; dibuat dengan PostgresDialect + Pool",
      "updateTable + set + where dengan nama tabel/kolom yang benar",
      "returning dipakai untuk mengambil hasil dalam query yang sama",
      "executeTakeFirst (bukan OrThrow) karena 'tidak ada' adalah hasil yang sah",
    ],
  },
]);
