// Soal lesson 0020 (track Sole Dev, modul Keputusan teknis): build vs SaaS vs no-code vs spreadsheet saja, kriteria
// memilih yang ditulis sebelum melihat produk dan diuji dengan acceptance criteria. Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "putus-build-vs-buy": "Keputusan teknis: build vs SaaS vs no-code vs spreadsheet",
  "putus-kriteria-memilih": "Keputusan teknis: kriteria memilih dan mengujinya",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0020-01", lesson: "0020", topic: "putus-build-vs-buy", type: "mc",
    prompt: "Menurut prinsip inti track, dari mana sole developer <strong>mulai</strong> memeriksa pilihan solusi?",
    options: {
      a: "Dari build, karena paling fleksibel",
      b: "Dari SaaS yang paling terkenal",
      c: "Dari yang termurah, turun bertahap",
      d: "Dari alat yang paling baru",
    },
    answer: "c",
    explain: "Masalah bisnis dulu, solusi termurah yang menyelesaikannya, dan hanya yang sanggup dirawat sendiri. Build baru dipilih kalau pilihan yang lebih murah terbukti gagal.",
  },
  {
    id: "0020-02", lesson: "0020", topic: "putus-kriteria-memilih", type: "mc",
    prompt: "Kapan kriteria memilih solusi sebaiknya <strong>ditulis</strong>?",
    options: {
      a: "Sebelum melihat produk, dari kebutuhan yang disepakati",
      b: "Setelah melihat demo produk yang paling menarik",
      c: "Setelah owner memilih produk yang ia sukai",
      d: "Tidak perlu ditulis, cukup diingat oleh dev",
    },
    answer: "a",
    explain: "Kriteria yang ditulis setelah demo cenderung mengikuti fitur yang dipamerkan. Kriteria berasal dari K1–K12 dan acceptance criteria yang sudah disepakati.",
  },
  {
    id: "0020-03", lesson: "0020", topic: "putus-build-vs-buy", type: "mc",
    prompt: "Spreadsheet yang dicoba Dodi berjalan baik. Kenapa dev CV Maju Bersama <strong>tidak</strong> berhenti di spreadsheet?",
    options: {
      a: "Spreadsheet terlihat kurang profesional di mata pelanggan",
      b: "Dodi lebih suka memakai aplikasi daripada spreadsheet",
      c: "Pak Hendra ingin aplikasi seperti milik kompetitor",
      d: "Sales bisa melihat harga nego sales lain",
    },
    answer: "d",
    explain: "Spreadsheet gagal di K11: siapa pun yang bisa membuka file melihat harga nego sales lain, dan bulan lalu pelanggan sudah protes soal itu. Alasan lain bukan kriteria masalah.",
  },
  {
    id: "0020-04", lesson: "0020", topic: "putus-kriteria-memilih", type: "mc",
    prompt: "Bagaimana cara paling cepat dan jujur <strong>menguji</strong> sebuah SaaS terhadap kriteria?",
    options: {
      a: "Membaca brosur dan testimoni pelanggan di situsnya",
      b: "Menjalankan acceptance criteria asli di masa coba",
      c: "Meminta demo dari sales vendor yang berpengalaman",
      d: "Bertanya ke kompetitor yang sudah memakai aplikasinya",
    },
    answer: "b",
    explain: "Kasus asli seperti truk yang hanya muat 35 dari 50 sak menunjukkan dalam setengah hari apakah aplikasi gagal di aturan khas perusahaan. Brosur dan demo menunjukkan yang ingin ditunjukkan vendor.",
  },
  {
    id: "0020-05", lesson: "0020", topic: "putus-build-vs-buy", type: "mc",
    prompt: "Untuk invoice dan piutang Bu Sari, dev menyarankan <strong>beli</strong> software akuntansi. Kenapa?",
    options: {
      a: "Akuntansi tidak khas, dan vendor mengikuti aturan pajak",
      b: "Dev sama sekali tidak sanggup mempelajari ilmu akuntansi",
      c: "Bu Sari meminta aplikasi yang dipakai kantor lamanya",
      d: "Software akuntansi selalu lebih murah daripada build sendiri",
    },
    answer: "a",
    explain: "Build untuk bagian yang khas (order, stok, muat sebagian), beli untuk bagian yang umum. Akuntansi sama di banyak perusahaan, dan vendornya menanggung perubahan aturan.",
  },
  {
    id: "0020-06", lesson: "0020", topic: "putus-kriteria-memilih", type: "mc",
    prompt: "Setelah matriks pilihan selesai, <strong>siapa</strong> yang memutuskan?",
    options: {
      a: "Dev, karena paling paham sisi teknisnya",
      b: "Vendor, karena paling tahu produknya sendiri",
      c: "Pak Hendra, setelah dev menyajikan trade-off",
      d: "Sales, karena merekalah pemakai paling banyak",
    },
    answer: "c",
    explain: "Dev menyajikan pilihan, biaya, risiko, dan rekomendasi. Owner yang memutuskan, karena owner yang menanggung biaya dan risikonya.",
  },
  {
    id: "0020-oral-1", lesson: "0020", topic: "putus-build-vs-buy", type: "oral",
    prompt: "\"Pak Hendra: Kompetitor saya pakai aplikasi jadi, bayar bulanan. Kenapa kamu malah mau bikin sendiri?\" (90 detik)",
    sample: "Saya juga mulai dari yang lebih murah, Pak. Spreadsheet sudah dicoba Dodi seminggu dan jalan, tetapi semua sales bisa melihat harga nego temannya. Dua aplikasi jadi sudah saya coba dengan kasus asli dari Bu Rina: truk yang hanya muat 35 dari 50 sak tidak bisa dicatat, dan menyembunyikan harga nego butuh paket paling mahal. Jadi saya sarankan bikin aplikasi kecil hanya untuk order dan stok, karena di situ cara kerja kita berbeda. Untuk akuntansi Bu Sari, saya sarankan beli. Risikonya, kalau saya keluar, harus ada yang meneruskan; karena itu saya pakai teknologi umum, mencatat setiap keputusan, dan akunnya atas nama perusahaan. Perbandingan biaya tiga tahun ada di tabel ini. Keputusannya di Bapak.",
    checklist: [
      "Menyebut pilihan yang lebih murah sudah diperiksa lebih dulu",
      "Menyebut kriteria yang gagal dengan kejadian nyata (harga nego, muat sebagian)",
      "Membatasi build pada bagian yang khas, bukan semuanya",
      "Menyarankan beli untuk bagian yang umum (akuntansi)",
      "Menyebut risiko merawat sendiri beserta mitigasinya",
      "Menyerahkan keputusan ke owner dengan biaya yang bisa dibandingkan",
    ],
  },
]);
