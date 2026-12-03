// Soal lesson 0037 (track Node.js, modul Data lanjutan) · Kysely lanjutan. Format: assets/README.md.
// Sumber: https://kysely.dev/docs/recipes/expressions · https://kysely.dev/docs/recipes/raw-sql · https://kysely.dev/docs/recipes/relations
// https://kysely.dev/docs/examples/transactions/simple-transaction · https://kysely.dev/docs/migrations · https://kysely.dev/docs/generating-types
QuestionBank.labelTopics({
  "kysely-join-filter": "Data lanjutan: join dan tipe hasil, where dinamis, $if, template sql vs sql.raw",
  "kysely-transaksi-migrasi": "Data lanjutan: db.transaction(), numUpdatedRows, Migrator, Kysely<any>, kysely-codegen",
});

QuestionBank.register([
  {
    id: "0037-01", lesson: "0037", topic: "kysely-join-filter", type: "mc",
    prompt: "Query: <code>.where(sql`title ilike ${q}`)</code> dengan <code>q</code> dari query string. Apakah ini rentan SQL injection?",
    options: {
      a: "Ya, karena template literal selalu menggabungkan string",
      b: "Ya, kecuali q di-escape manual terlebih dahulu",
      c: "Tidak, nilai interpolasi dikirim sebagai parameter terikat",
      d: "Tidak, karena Kysely menolak karakter kutip tunggal",
    },
    answer: "c",
    explain: "Tagged template <code>sql</code> mengubah setiap <code>${…}</code> menjadi parameter terikat (<code>$1</code>), bukan teks SQL. Yang berbahaya adalah <code>sql.raw</code>, yang menyisipkan teks apa adanya.",
  },
  {
    id: "0037-02", lesson: "0037", topic: "kysely-join-filter", type: "mc",
    prompt: "<code>let q = db.selectFrom('users').selectAll(); if (role) q.where('role', '=', role); return q.execute();</code> Kenapa filter <code>role</code> tidak pernah diterapkan?",
    options: {
      a: "Builder immutable, hasil where harus di-assign ulang",
      b: "where harus dipanggil sebelum selectAll, bukan sesudahnya",
      c: "Filter opsional hanya bisa ditulis memakai $if",
      d: "execute mengabaikan where yang ditambahkan lewat variabel",
    },
    answer: "a",
    explain: "Setiap method Kysely mengembalikan builder <em>baru</em>. <code>q.where(...)</code> tanpa <code>q = </code> membuang hasilnya. Assign ulang aman untuk <code>where</code>/<code>orderBy</code>; <code>$if</code> dibutuhkan untuk bagian yang mengubah tipe seperti <code>select</code>.",
  },
  {
    id: "0037-03", lesson: "0037", topic: "kysely-transaksi-migrasi", type: "mc",
    prompt: "Di dalam <code>db.transaction().execute(async (trx) =&gt; { … })</code>, satu query ditulis memakai <code>db</code> alih-alih <code>trx</code>. Apa akibatnya?",
    options: {
      a: "Compile error, db dilarang di dalam callback",
      b: "Kysely otomatis mengalihkan query itu ke trx",
      c: "Seluruh transaksi langsung di-rollback saat itu juga",
      d: "Query berjalan di luar transaksi, tanpa rollback",
    },
    answer: "d",
    explain: "<code>db</code> mengambil koneksi lain dari pool, jadi query itu berjalan di luar transaksi: tidak ikut di-rollback, dan bisa menunggu lock yang dipegang transaksi itu sendiri. Semua query di callback harus memakai <code>trx</code>.",
  },
  {
    id: "0037-04", lesson: "0037", topic: "kysely-transaksi-migrasi", type: "mc",
    prompt: "Kenapa file migrasi Kysely memakai <code>Kysely&lt;any&gt;</code>, bukan <code>Kysely&lt;Database&gt;</code> milik aplikasi?",
    options: {
      a: "<code>Kysely&lt;Database&gt;</code> tidak punya method schema untuk menulis DDL",
      b: "Migrasi harus tetap valid walau interface aplikasi berubah",
      c: "Supaya migrasi bisa dijalankan tanpa koneksi ke database",
      d: "Karena Migrator hanya menerima instance tanpa tipe tabel",
    },
    answer: "b",
    explain: "Dokumentasi Kysely: migrasi harus \"frozen in time\". Interface <code>Database</code> mengikuti skema <em>terbaru</em>; migrasi lama yang memakainya bisa berhenti compile saat tabel diganti nama atau dihapus.",
  },
  {
    id: "0037-oral-1", lesson: "0037", topic: "kysely-transaksi-migrasi", type: "oral",
    prompt: "Tulis kode (di kertas, 5 menit): tabel <code>accounts</code> punya kolom <code>id</code> dan <code>balance</code>. Tulis <code>transfer(fromId, toId, amount)</code> dengan Kysely: kurangi saldo pengirim hanya kalau cukup, tambah saldo penerima, dan pastikan keduanya terjadi atau tidak sama sekali. Gagal kalau saldo kurang atau penerima tidak ada.",
    sample: "<pre><code>function transfer(fromId: number, toId: number, amount: number) {\n  return db.transaction().execute(async (trx) =&gt; {\n    const debit = await trx\n      .updateTable('accounts')\n      .set((eb) =&gt; ({ balance: eb('balance', '-', amount) }))\n      .where('id', '=', fromId)\n      .where('balance', '&gt;=', amount)\n      .executeTakeFirst();\n    if (debit.numUpdatedRows === 0n) throw new Error('Saldo tidak cukup');\n\n    const credit = await trx\n      .updateTable('accounts')\n      .set((eb) =&gt; ({ balance: eb('balance', '+', amount) }))\n      .where('id', '=', toId)\n      .executeTakeFirst();\n    if (credit.numUpdatedRows === 0n) throw new Error('Penerima tidak ada');\n  });\n}</code></pre>",
    checklist: [
      "kedua update dibungkus db.transaction().execute(async (trx) =&gt; …)",
      "semua query di callback memakai trx, bukan db",
      "syarat balance &gt;= amount ada di where, bukan select lalu cek di JavaScript",
      "saldo diubah relatif (eb('balance', '-', amount)), bukan nilai hasil hitungan di Node",
      "numUpdatedRows dicek untuk kedua update",
      "error dilempar untuk memicu rollback, bukan sekadar return",
    ],
  },
]);
