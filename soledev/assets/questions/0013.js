// Soal lesson 0013 (track Sole Dev, modul Scope & estimasi): functional vs non-functional, menggali kebutuhan
// non-fungsional dalam bahasa bisnis, dan siapa boleh lihat apa. Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "scope-non-fungsional": "Scope: functional vs non-functional dalam bahasa bisnis",
  "scope-hak-akses": "Scope: siapa boleh lihat apa dan akun per orang",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0013-01", lesson: "0013", topic: "scope-non-fungsional", type: "mc",
    prompt: "Kebutuhan mana yang <strong>non-functional</strong>?",
    options: {
      a: "Sales mengirim order berisi barang dan jumlah",
      b: "Bu Rina mencatat barang keluar saat dimuat",
      c: "Bu Sari melihat harga nego di order",
      d: "Order bisa diisi walaupun tidak ada sinyal",
    },
    answer: "d",
    explain: "Functional menjawab apa yang dilakukan sistem. Non-functional menjawab dalam kondisi apa dan seberapa baik ia bekerja: tanpa sinyal, untuk berapa orang, seberapa lama boleh mati.",
  },
  {
    id: "0013-02", lesson: "0013", topic: "scope-hak-akses", type: "mc",
    prompt: "Pak Hendra: \"Harga beli jangan sampai dilihat sales.\" Apa konsekuensi teknis paling langsung?",
    options: {
      a: "Setiap orang perlu akun sendiri, bukan akun bersama",
      b: "Harga beli harus disimpan di file Excel terpisah",
      c: "Aplikasi harus dibuat ulang memakai bahasa pemrograman lain",
      d: "Sales tidak boleh memakai aplikasi dari HP pribadinya",
    },
    answer: "a",
    explain: "\"Siapa boleh lihat apa\" hanya bisa dijalankan kalau sistem tahu siapa yang sedang membuka. Satu akun bersama membuat aturan itu mustahil.",
  },
  {
    id: "0013-03", lesson: "0013", topic: "scope-non-fungsional", type: "mc",
    prompt: "Pertanyaan mana yang paling tepat untuk menggali ketersediaan sistem dari owner non-teknis?",
    options: {
      a: "\"Target uptime sistemnya nanti berapa persen, Pak?\"",
      b: "\"Perlu server cadangan di kota lain, Pak?\"",
      c: "\"Kalau mati setengah jam, apa yang terjadi?\"",
      d: "\"Bapak mau memakai cloud yang mana, Pak?\"",
    },
    answer: "c",
    explain: "Owner tahu akibat, bukan istilah. Pertanyaan tentang kejadian dan akibat menghasilkan jawaban nyata (\"sales kembali ke WA\"), yang lalu Anda terjemahkan sendiri.",
  },
  {
    id: "0013-04", lesson: "0013", topic: "scope-hak-akses", type: "mc",
    prompt: "Bagaimana dev menemukan bahwa <strong>harga nego</strong> juga perlu dibatasi?",
    options: {
      a: "Dengan menyalin daftar hak akses aplikasi milik kompetitor",
      b: "Dengan bertanya angka mana yang tidak boleh dilihat",
      c: "Dengan memakai pengaturan bawaan dari framework yang dipilih",
      d: "Dengan menunggu ada kebocoran setelah aplikasinya mulai dipakai",
    },
    answer: "b",
    explain: "Pertanyaan konkret tentang angka memancing kejadian nyata: pelanggan protes karena tahu temannya mendapat harga lebih murah. Hasilnya kebutuhan K11.",
  },
  {
    id: "0013-05", lesson: "0013", topic: "scope-non-fungsional", type: "mc",
    prompt: "Pak Hendra: \"Mati setengah jam masih bisa, tapi order yang masuk tidak boleh hilang.\" Apa artinya bagi scope?",
    options: {
      a: "Wajib server cadangan yang selalu menyala setiap saat",
      b: "Tidak perlu memikirkan backup karena data tidak penting",
      c: "Aplikasi harus dibuat bisa dipakai tanpa internet sepenuhnya",
      d: "Wajib backup harian, tidak perlu server cadangan mahal",
    },
    answer: "d",
    explain: "Berapa lama boleh mati dan berapa data boleh hilang adalah dua hal berbeda. Setengah jam mati bisa diterima, jadi tidak perlu server cadangan; data tidak boleh hilang, jadi backup harian wajib.",
  },
  {
    id: "0013-06", lesson: "0013", topic: "scope-hak-akses", type: "mc",
    prompt: "Owner menjawab \"semua orang bisa akses semuanya saja, biar gampang\". Apa langkah dev yang tepat?",
    options: {
      a: "Menerimanya saja karena owner adalah pengambil keputusan akhir",
      b: "Menolak dengan tegas karena itu melanggar praktik keamanan",
      c: "Menanyakan angka konkret seperti harga beli dan nego",
      d: "Diam-diam tetap membuat hak akses yang sangat rumit",
    },
    answer: "c",
    explain: "Jawaban \"semua boleh\" sering muncul karena pertanyaannya abstrak. Menanyakan angka konkret memunculkan alasan bisnis yang sebenarnya, dan owner tetap yang memutuskan.",
  },
  {
    id: "0013-oral-1", lesson: "0013", topic: "scope-non-fungsional", type: "oral",
    prompt: "\"Pak Hendra: Fiturnya sudah jelas kan? Order, stok, harga nego. Apa lagi yang perlu kamu tanyakan sebelum mulai?\" (90 detik)",
    sample: "Fiturnya sudah jelas, Pak. Yang belum saya tahu adalah kondisi pemakaiannya, karena itu yang menentukan jenis aplikasinya dan biayanya. Pertama, siapa saja yang akan membukanya dan berapa orang bersamaan di jam ramai. Kedua, jam berapa paling awal dan paling malam order dikirim. Ketiga, saya sudah tahu sinyal di lokasi proyek buruk; saya mau cek juga di gudang. Keempat, ada angka yang tidak boleh dilihat semua orang, misalnya harga beli atau harga nego? Kelima, kalau suatu pagi aplikasinya tidak bisa dibuka setengah jam, apa yang terjadi, dan apakah ada data yang sama sekali tidak boleh hilang? Jawaban Bapak akan saya tulis sebagai kebutuhan tambahan, lalu saya sampaikan dampaknya ke biaya.",
    checklist: [
      "Menjelaskan bahwa kondisi pemakaian menentukan solusi dan biaya",
      "Menanyakan jumlah user atau jam ramai",
      "Menanyakan jam operasional atau sinyal",
      "Menanyakan siapa boleh lihat apa (harga beli, harga nego)",
      "Menanyakan akibat kalau sistem mati dan data mana yang tidak boleh hilang",
      "Memakai bahasa bisnis tanpa istilah seperti uptime atau concurrent users",
    ],
  },
]);
