// Soal lesson 0022 (track Sole Dev, modul Keputusan teknis): biaya total kepemilikan tiga tahun (langganan, hosting,
// waktu dev, biaya keluar), vendor lock-in, dan menyajikannya ke owner. Angka rupiah adalah contoh ilustratif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "putus-biaya-total": "Keputusan teknis: biaya total kepemilikan dan menyajikannya ke owner",
  "putus-vendor-lock-in": "Keputusan teknis: vendor lock-in dan cara menguranginya",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0022-01", lesson: "0022", topic: "putus-biaya-total", type: "mc",
    prompt: "SaaS ditawarkan Rp250 ribu per user per bulan (contoh ilustratif). Bagaimana sebaiknya angka ini <strong>disajikan</strong> ke owner?",
    options: {
      a: "Apa adanya, karena itu harga resmi dari vendor",
      b: "Dibulatkan menjadi harga satu bulan untuk seluruh kantor",
      c: "Dibandingkan langsung dengan gaji bulanan dev sekarang ini",
      d: "Dijadikan total tiga tahun untuk jumlah user sebenarnya",
    },
    answer: "d",
    explain: "Harga per user per bulan terdengar kecil. Total tiga tahun untuk sepuluh user (contoh: Rp90 juta) baru bisa dibandingkan dengan biaya membangun sekali dan merawat.",
  },
  {
    id: "0022-02", lesson: "0022", topic: "putus-vendor-lock-in", type: "mc",
    prompt: "Apa arti <strong>vendor lock-in</strong>?",
    options: {
      a: "Vendor mengunci akun kalau tagihan terlambat dibayar",
      b: "Pindah dari produk menjadi sangat mahal dilakukan",
      c: "Kontrak yang melarang perusahaan memakai produk lain",
      d: "Fitur keamanan yang mengunci data dari peretas",
    },
    answer: "b",
    explain: "Lock-in terjadi saat data, logika, kebiasaan, atau orang membuat pindah sangat mahal, sehingga perusahaan terpaksa menerima kenaikan harga atau perubahan produk.",
  },
  {
    id: "0022-03", lesson: "0022", topic: "putus-biaya-total", type: "mc",
    prompt: "Bu Sari: \"Waktu kamu kan sudah digaji, kenapa dihitung sebagai biaya?\" Jawaban mana yang tepat?",
    options: {
      a: "\"Supaya pilihan build terlihat lebih mahal dari SaaS.\"",
      b: "\"Karena saya akan meminta tambahan gaji untuk proyek.\"",
      c: "\"Hari itu tidak bisa dipakai untuk rekap piutang.\"",
      d: "\"Karena aturan akuntansi mewajibkan semua jam kerja dicatat.\"",
    },
    answer: "c",
    explain: "Waktu dev adalah biaya kesempatan: hari yang dipakai merawat satu solusi tidak bisa dipakai untuk pekerjaan berikutnya yang ditunggu perusahaan.",
  },
  {
    id: "0022-04", lesson: "0022", topic: "putus-vendor-lock-in", type: "mc",
    prompt: "Langkah mana yang paling mengurangi lock-in <strong>sebelum</strong> memilih SaaS?",
    options: {
      a: "Periksa dokumentasi ekspor, lalu coba ekspor sungguhan",
      b: "Pilih vendor dengan jumlah pelanggan paling banyak",
      c: "Minta vendor berjanji tidak menaikkan harga lisan",
      d: "Daftarkan akun atas nama pribadi dev saja",
    },
    answer: "a",
    explain: "Kemampuan membawa data keluar harus dicek di dokumentasi resmi dan dibuktikan di masa coba. Akun harus atas nama perusahaan, bukan pribadi dev.",
  },
  {
    id: "0022-05", lesson: "0022", topic: "putus-biaya-total", type: "mc",
    prompt: "Selain membandingkan pilihan, angka apa yang membuat owner bisa menilai <strong>layak atau tidak</strong>?",
    options: {
      a: "Harga yang dibayar kompetitor untuk aplikasinya",
      b: "Jumlah fitur yang ditawarkan setiap pilihan",
      c: "Lama dev bekerja di perusahaan sebelumnya",
      d: "Biaya masalahnya sekarang dalam rupiah setahun",
    },
    answer: "d",
    explain: "Di CV Maju Bersama, laba hilang ±Rp1,5 juta/bulan dan waktu Bu Sari ±Rp2,5 juta/bulan. Diletakkan di samping biaya solusi, owner bisa menilai apakah investasinya sepadan.",
  },
  {
    id: "0022-06", lesson: "0022", topic: "putus-vendor-lock-in", type: "mc",
    prompt: "Untuk pilihan <strong>build</strong>, lock-in bentuk apa yang paling perlu dikurangi?",
    options: {
      a: "Ketergantungan pada vendor framework yang dipakai",
      b: "Ketergantungan pada satu orang dev saja",
      c: "Ketergantungan pada harga langganan per user",
      d: "Ketergantungan pada format ekspor milik vendor",
    },
    answer: "b",
    explain: "Untuk build, \"vendor\"-nya adalah dev. Stack umum, database standar, akun atas nama perusahaan, dan catatan keputusan membuat penerus tidak mulai dari nol.",
  },
  {
    id: "0022-oral-1", lesson: "0022", topic: "putus-biaya-total", type: "oral",
    prompt: "\"Pak Hendra: Aplikasi jadi cuma dua ratus lima puluh ribu sebulan. Kamu bilang bikin sendiri lebih masuk akal. Coba jelaskan biayanya ke saya.\" (90 detik)",
    sample: "Dua ratus lima puluh ribu itu per orang per bulan, Pak, untuk paket yang bisa menyembunyikan harga nego. Untuk sepuluh orang selama tiga tahun, kira-kira sembilan puluh juta, ditambah waktu saya mengaturnya. Kalau bikin sendiri, ada hosting sekitar lima ratus ribu sebulan dan waktu saya membangun serta merawat; walaupun saya sudah digaji, hari itu tidak bisa dipakai untuk rekap piutang. Totalnya sekitar dua puluh dua sampai dua puluh empat juta per tahun, dibanding tiga puluh lima. Ini perkiraan, dan selisihnya tidak besar; alasan utamanya tetap karena aplikasi jadi tidak bisa mencatat muat sebagian. Risikonya, kalau saya keluar, penerus perlu waktu, jadi akun atas nama perusahaan dan keputusan saya catat. Sebagai pembanding, masalahnya sekarang memakan sekitar empat juta sebulan.",
    checklist: [
      "Mengubah harga per user per bulan menjadi total untuk jumlah user dan periode yang sama",
      "Menghitung waktu dev membangun dan merawat sebagai biaya",
      "Menyebut angka sebagai perkiraan atau rentang, bukan pasti",
      "Tidak menjadikan biaya satu-satunya alasan (kembali ke kriteria yang gagal)",
      "Menyebut lock-in atau risiko dev keluar beserta mitigasinya",
      "Membandingkan dengan biaya masalahnya sekarang",
    ],
  },
]);
