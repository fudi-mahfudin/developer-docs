// Soal lesson 0004 (track Sole Dev, modul Menggali kebutuhan): permintaan fitur vs masalah di baliknya, tiga pertanyaan
// pembuka (pemicu, yang terdampak, ukuran selesai). Perusahaan dan angka fiktif, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "gali-masalah-di-balik": "Gali kebutuhan: permintaan fitur vs masalah di baliknya",
  "gali-pertanyaan-pembuka": "Gali kebutuhan: tiga pertanyaan pembuka (pemicu, yang terdampak, ukuran selesai)",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0004-01", lesson: "0004", topic: "gali-masalah-di-balik", type: "mc",
    prompt: "Pak Hendra berkata \"bikin aplikasi stok\". Bagaimana sebaiknya permintaan ini diperlakukan?",
    options: {
      a: "Sebagai spesifikasi yang langsung dikerjakan apa adanya",
      b: "Sebagai permintaan yang sebaiknya ditolak dengan sopan",
      c: "Sebagai tebakan obat; masalahnya dicari lebih dulu",
      d: "Sebagai daftar fitur yang perlu dilengkapi segera",
    },
    answer: "c",
    explain: "Owner menyampaikan obat yang ia tebak, bukan penyakitnya. Permintaan tidak ditolak, tetapi ditunda sampai Anda berdua sepakat masalah apa yang mau diobati.",
  },
  {
    id: "0004-02", lesson: "0004", topic: "gali-pertanyaan-pembuka", type: "mc",
    prompt: "Pertanyaan mana yang membuka <strong>pemicu</strong> permintaan aplikasi stok?",
    options: {
      a: "\"Apa yang terjadi belakangan ini sampai Bapak memikirkannya?\"",
      b: "\"Bapak mau aplikasinya berbasis web atau aplikasi Android?\"",
      c: "\"Fitur apa saja yang wajib ada di aplikasinya?\"",
      d: "\"Berapa anggaran yang sudah Bapak siapkan untuk ini?\"",
    },
    answer: "a",
    explain: "Pertanyaan pemicu menggiring owner menceritakan kejadian nyata (janji semen kosong), bukan daftar fitur, platform, atau anggaran yang belum bisa dinilai.",
  },
  {
    id: "0004-03", lesson: "0004", topic: "gali-masalah-di-balik", type: "mc",
    prompt: "Apa risiko terbesar langsung membangun \"aplikasi stok\" persis seperti yang diminta?",
    options: {
      a: "Owner akan meminta laporan yang terlalu banyak",
      b: "Staf gudang enggan memakai HP saat bekerja",
      c: "Biaya server bulanan menjadi sulit untuk diprediksi",
      d: "Aplikasinya jadi, tetapi janji stok tetap salah",
    },
    answer: "d",
    explain: "Kalau masalahnya ada di pencatatan barang keluar, aplikasi stok yang baru tetap menampilkan angka salah. Obat yang tidak menyentuh penyakit adalah risiko utama.",
  },
  {
    id: "0004-04", lesson: "0004", topic: "gali-pertanyaan-pembuka", type: "mc",
    prompt: "\"Kalau masalah ini beres, apa yang Bapak lihat berbeda?\" Apa yang dibuka pertanyaan ini?",
    options: {
      a: "Daftar fitur yang dibangun pada tahap pertama",
      b: "Ukuran selesai dalam bahasa owner, bukan fitur",
      c: "Anggaran maksimal yang mau dikeluarkan oleh owner",
      d: "Nama kompetitor yang aplikasinya ingin ditiru owner",
    },
    answer: "b",
    explain: "Pertanyaan ukuran selesai menanyakan hasil yang ingin dilihat owner (\"tidak ada janji barang kosong\"), sehingga proyek punya akhir yang bisa dicek.",
  },
  {
    id: "0004-05", lesson: "0004", topic: "gali-masalah-di-balik", type: "mc",
    prompt: "Pak Hendra: \"Saya mau dashboard.\" Masalah mana yang paling mungkin ada di baliknya?",
    options: {
      a: "Ia harus menelepon beberapa orang untuk tahu angka",
      b: "Ia ingin kantornya terlihat lebih modern bagi tamu",
      c: "Ia sedang membandingkan harga beberapa merek laptop baru",
      d: "Ia ingin staf gudang belajar teknologi yang baru",
    },
    answer: "a",
    explain: "Permintaan dashboard biasanya menyembunyikan masalah \"angka sulit didapat\": owner menelepon gudang, sales, dan akuntan. Kemungkinan ini lalu diuji dengan menanyakan angka terakhir yang ia cari.",
  },
  {
    id: "0004-06", lesson: "0004", topic: "gali-pertanyaan-pembuka", type: "mc",
    prompt: "Owner tetap ingin \"sales bisa cek stok dari HP\" setelah masalah utamanya ternyata angka stok yang salah. Respons mana yang tepat?",
    options: {
      a: "\"Tidak perlu, Pak, masalahnya bukan di HP.\"",
      b: "\"Baik, Pak, minggu ini juga saya buatkan.\"",
      c: "\"Itu urusan nanti, kita jangan bahas sekarang.\"",
      d: "\"Saya catat; itu berguna setelah angkanya benar.\"",
    },
    answer: "d",
    explain: "Permintaan owner tidak dibuang dan tidak diterima mentah. Ia dicatat lalu diurutkan setelah masalah yang membuatnya berguna, dengan alasan dalam bahasa owner.",
  },
  {
    id: "0004-oral-1", lesson: "0004", topic: "gali-pertanyaan-pembuka", type: "oral",
    prompt: "\"Pak Hendra: Saya mau aplikasi stok seperti punya Toko Sumber Jaya. Berapa lama bisa jadi?\" (60 detik)",
    sample: "Saya bisa kasih perkiraan waktunya, Pak, tapi supaya perkiraannya untuk hal yang benar, boleh saya tanya dulu beberapa hal? Apa yang terjadi belakangan ini yang membuat Bapak memikirkan aplikasi stok? Misalnya ada pelanggan yang dijanjikan barang ternyata kosong? Siapa yang paling repot kalau itu terjadi, dan apa yang mereka lakukan sekarang untuk menambalnya? Lalu, kalau masalahnya beres, apa yang Bapak lihat berbeda? Setelah itu saya rangkum yang saya tangkap, dan perkiraan waktunya saya berikan dalam rentang setelah saya lihat langsung di gudang.",
    checklist: [
      "Tidak langsung menyebut angka waktu atau daftar fitur",
      "Meminta izin bertanya dengan alasan yang berpihak pada owner",
      "Menanyakan pemicu: kejadian yang membuat owner ingin aplikasi",
      "Menanyakan siapa yang terdampak dan workaround mereka sekarang",
      "Menanyakan ukuran selesai dalam bahasa owner",
      "Menjanjikan rangkuman dan estimasi setelah masalahnya jelas, tanpa menolak permintaan",
    ],
  },
]);
