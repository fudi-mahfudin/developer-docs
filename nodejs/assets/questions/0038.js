// Soal lesson 0038 (track Node.js, modul Data lanjutan) · Kysely di NestJS. Format: assets/README.md.
// Sumber: https://docs.nestjs.com/fundamentals/custom-providers · https://docs.nestjs.com/fundamentals/lifecycle-events
// https://kysely-org.github.io/kysely-apidoc/classes/Transaction.html · https://kysely.dev/docs/recipes/relations · https://kysely.dev/docs/generating-types
QuestionBank.labelTopics({
  "kysely-nest-provider": "Data lanjutan: token KYSELY + useFactory, destroy di onModuleDestroy, repository, oper trx",
  "kysely-vs-prisma": "Data lanjutan: Kysely vs Prisma (tipe, relasi, migrasi, query rumit), kapan memilih",
});

QuestionBank.register([
  {
    id: "0038-01", lesson: "0038", topic: "kysely-nest-provider", type: "mc",
    prompt: "Kenapa instance Kysely didaftarkan di NestJS dengan <code>provide: KYSELY</code> + <code>useFactory</code>, lalu di-inject dengan <code>@Inject(KYSELY)</code>?",
    options: {
      a: "Karena Kysely mewajibkan scope REQUEST di NestJS",
      b: "Supaya setiap service mendapat pool koneksi sendiri",
      c: "Bukan class milik aplikasi, jadi butuh token",
      d: "Karena useClass tidak bisa dipakai untuk generic",
    },
    answer: "c",
    explain: "Instance <code>Kysely&lt;Database&gt;</code> dibuat dengan konfigurasi (dialect, pool), bukan class <code>@Injectable()</code> milik Anda. Custom provider dengan token + <code>useFactory</code> membuatnya sekali (singleton) dan memberinya kunci untuk di-inject. Pool justru dibagi bersama, bukan satu per service.",
  },
  {
    id: "0038-02", lesson: "0038", topic: "kysely-nest-provider", type: "mc",
    prompt: "<code>SignupService</code> membuka <code>db.transaction()</code>, lalu memanggil <code>users.create(data)</code> dan <code>profiles.create(data, trx)</code>. Insert profile gagal. Apa yang terjadi dengan user?",
    options: {
      a: "User tetap tersimpan, dibuat di luar transaksi",
      b: "User ikut di-rollback karena masih satu request",
      c: "NestJS otomatis mengoper trx ke semua repository",
      d: "Compile error karena create membutuhkan argumen trx",
    },
    answer: "a",
    explain: "Tanpa <code>trx</code>, <code>users.create</code> memakai default <code>conn = this.db</code>: koneksi lain dari pool, di luar transaksi. Rollback hanya membatalkan query yang berjalan lewat <code>trx</code>. Nest tidak mengoper transaksi otomatis, dan parameter default membuat kode tetap lolos compile.",
  },
  {
    id: "0038-03", lesson: "0038", topic: "kysely-vs-prisma", type: "mc",
    prompt: "Tim harus menulis endpoint laporan dengan CTE dan window function di database PostgreSQL lama yang skemanya dikelola tim lain. Pilihan mana yang paling masuk akal?",
    options: {
      a: "Prisma, karena relasi include menangani CTE secara otomatis",
      b: "TypeORM, karena entity class bisa memetakan window function",
      c: "Raw SQL tanpa tipe, karena builder tidak mampu",
      d: "Kysely, query berbentuk SQL dengan tipe dari codegen",
    },
    answer: "d",
    explain: "Query rumit dan skema yang bukan milik aplikasi adalah kasus kuat untuk query builder: SQL tetap terlihat, tipe bisa di-generate dari database yang ada (<code>kysely-codegen</code>), dan bagian khusus bisa memakai template <code>sql</code>. <code>include</code> Prisma untuk relasi, bukan CTE.",
  },
  {
    id: "0038-04", lesson: "0038", topic: "kysely-vs-prisma", type: "mc",
    prompt: "Pernyataan mana yang <em>benar</em> tentang Kysely dibanding Prisma?",
    options: {
      a: "Kysely men-generate migrasi otomatis dari perubahan interface Database aplikasi",
      b: "Kysely tidak punya relasi, data terkait diambil lewat join",
      c: "Kysely selalu lebih cepat karena berjalan tanpa query engine",
      d: "Kysely tidak bisa dipakai bersama Prisma di satu proyek",
    },
    answer: "b",
    explain: "Dokumentasi Kysely: \"Kysely DOES NOT have the concept of relations\"; data terkait diambil dengan join atau <code>jsonArrayFrom</code>. Migrasi Kysely ditulis tangan, klaim \"selalu lebih cepat\" tidak berdasar, dan keduanya bisa dipakai bersama (mis. generator <code>prisma-kysely</code>).",
  },
  {
    id: "0038-oral-1", lesson: "0038", topic: "kysely-nest-provider", type: "oral",
    prompt: "Tulis kode (di kertas, 6 menit): <code>DatabaseModule</code> NestJS yang menyediakan instance Kysely untuk PostgreSQL lewat token, menutup pool saat aplikasi berhenti, lalu <code>UsersRepository.findByEmail(email)</code> yang meng-inject instance itu dan mengembalikan <code>id</code>, <code>email</code>, <code>name</code> atau <code>undefined</code>.",
    sample: "<pre><code>export const KYSELY = Symbol('KYSELY');\n\n@Module({\n  providers: [{\n    provide: KYSELY,\n    useFactory: () =&gt; new Kysely&lt;Database&gt;({\n      dialect: new PostgresDialect({ pool: new Pool({ connectionString: process.env.DATABASE_URL }) }),\n    }),\n  }, UsersRepository],\n  exports: [KYSELY, UsersRepository],\n})\nexport class DatabaseModule implements OnModuleDestroy {\n  constructor(@Inject(KYSELY) private readonly db: Kysely&lt;Database&gt;) {}\n  onModuleDestroy() { return this.db.destroy(); }\n}</code></pre><pre><code>@Injectable()\nexport class UsersRepository {\n  constructor(@Inject(KYSELY) private readonly db: Kysely&lt;Database&gt;) {}\n  findByEmail(email: string) {\n    return this.db.selectFrom('users').select(['id', 'email', 'name'])\n      .where('email', '=', email).executeTakeFirst();\n  }\n}</code></pre>",
    checklist: [
      "token (Symbol atau string) didaftarkan dengan provide + useFactory",
      "Kysely&lt;Database&gt; dibuat dengan PostgresDialect + Pool di dalam factory",
      "token (dan/atau repository) di-exports supaya module lain bisa memakainya",
      "destroy() dipanggil di onModuleDestroy (dan enableShutdownHooks disebut)",
      "repository meng-inject dengan @Inject(KYSELY) di constructor",
      "kolom dipilih eksplisit dan executeTakeFirst dipakai",
    ],
  },
]);
