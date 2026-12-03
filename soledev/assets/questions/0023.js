// Soal lesson 0023 (track Sole Dev, modul Keputusan teknis): migrasi data Excel yang kotor (profil, pemetaan bersama pemilik
// data, rekonsiliasi, stok awal dari hitung fisik) dan integrasi dengan WhatsApp/akuntansi berdasarkan sumber kebenaran.
// Perusahaan dan angka fiktif; fitur WhatsApp mengikuti dokumentasi resmi yang di-cite di lesson. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "putus-migrasi-data": "Keputusan teknis: migrasi dan membersihkan data lama",
  "putus-integrasi": "Keputusan teknis: integrasi dan sumber kebenaran",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0023-01", lesson: "0023", topic: "putus-migrasi-data", type: "mc",
    prompt: "Excel stok CV Maju Bersama menulis semen 120 sak, padahal fisiknya 85. Dari mana <strong>stok awal</strong> aplikasi sebaiknya diambil?",
    options: {
      a: "Dari Excel, karena itu data resmi perusahaan",
      b: "Dari Excel dikurangi sepuluh, seperti kebiasaan gudang",
      c: "Dari hitung fisik yang ditandatangani Bu Rina",
      d: "Dari rata-rata stok Excel tiga bulan terakhir",
    },
    answer: "c",
    explain: "Angka yang sudah diketahui salah tidak menjadi benar karena pindah ke aplikasi. Stok awal diambil dari sumber yang dipercaya: hitung fisik yang ditandatangani pemilik data.",
  },
  {
    id: "0023-02", lesson: "0023", topic: "putus-integrasi", type: "mc",
    prompt: "Apa arti <strong>sumber kebenaran</strong> dalam integrasi?",
    options: {
      a: "Satu sistem pemegang versi resmi tiap jenis data",
      b: "Sistem yang paling mahal di antara semua sistem",
      c: "Sistem yang datanya disalin dua arah setiap jam",
      d: "Orang yang paling lama bekerja di perusahaan itu",
    },
    answer: "a",
    explain: "Untuk tiap jenis data, satu sistem memegang versi resmi; sistem lain hanya menerima salinan. Sinkronisasi dua arah adalah tempat data berbeda paling sering muncul.",
  },
  {
    id: "0023-03", lesson: "0023", topic: "putus-migrasi-data", type: "mc",
    prompt: "Enam baris semen memakai satuan \"dus\" dan \"bks\". Apa yang dilakukan dev?",
    options: {
      a: "Menghapus keenam baris itu dari seluruh data migrasi",
      b: "Mengubah semuanya menjadi sak tanpa bertanya siapa pun",
      c: "Membiarkannya apa adanya supaya data lama tetap asli",
      d: "Menanyakan Bu Rina, lalu mencatat di tabel pemetaan",
    },
    answer: "d",
    explain: "Pemilik data tahu aturan yang tidak tertulis (di sini: salah ketik dari pesan sales). Aturannya ditulis di tabel pemetaan beserta dasarnya, supaya bisa diulang dan diperiksa.",
  },
  {
    id: "0023-04", lesson: "0023", topic: "putus-integrasi", type: "mc",
    prompt: "Admin order ingin memberi tahu pelanggan bahwa barang sudah dimuat. Tingkat integrasi WA mana yang <strong>pertama</strong> disarankan setelah irisan berjalan?",
    options: {
      a: "API pesan otomatis yang dibayar per pesan",
      b: "Tautan click-to-chat dengan pesan yang sudah terisi",
      c: "Aplikasi WA buatan sendiri khusus untuk pelanggan",
      d: "Sinkronisasi dua arah antara WA dan aplikasi",
    },
    answer: "b",
    explain: "Tautan click-to-chat membuka WA dengan nomor dan pesan terisi; admin tinggal menekan kirim, tanpa API dan biaya tambahan. API baru dipertimbangkan kalau jumlah pesan membuat admin kewalahan.",
  },
  {
    id: "0023-05", lesson: "0023", topic: "putus-migrasi-data", type: "mc",
    prompt: "Apa tujuan <strong>rekonsiliasi</strong> setelah migrasi uji?",
    options: {
      a: "Membuktikan jumlah dan total cocok dengan sumber terpercaya",
      b: "Mempercepat proses impor data ke dalam aplikasi baru",
      c: "Menghapus data lama supaya tidak ada yang bingung",
      d: "Membuat laporan penjualan yang pertama untuk Pak Hendra",
    },
    answer: "a",
    explain: "Rekonsiliasi mencocokkan jumlah barang, stok per barang, titipan, dan harga dengan sumber yang dipercaya. Selisih dijelaskan sebelum aplikasi dipakai.",
  },
  {
    id: "0023-06", lesson: "0023", topic: "putus-integrasi", type: "mc",
    prompt: "Bu Sari ingin order masuk otomatis ke software akuntansi. Kenapa dev mengusulkan <strong>impor file sekali sehari</strong> dulu?",
    options: {
      a: "Software akuntansi tidak pernah punya fitur sambungan otomatis",
      b: "Supaya Bu Sari tetap punya pekerjaan setiap harinya",
      c: "Supaya dev tidak perlu belajar teknologi apa pun",
      d: "Gagalnya terlihat, sedangkan sambungan otomatis perlu dirawat dev",
    },
    answer: "d",
    explain: "Kalau impor lupa, Bu Sari langsung tahu; sambungan otomatis bisa putus diam-diam dan hanya dev yang menjaganya. Otomatis dipertimbangkan kalau impor manual ternyata merepotkan.",
  },
  {
    id: "0023-oral-1", lesson: "0023", topic: "putus-migrasi-data", type: "oral",
    prompt: "\"Pak Hendra: Data stok kami bertahun-tahun di Excel, berantakan. Nanti dipindah semua ke aplikasi, kan? Kapan bisa langsung dipakai?\" (90 detik)",
    sample: "Tidak semua sekaligus, Pak. Untuk versi pertama, yang dipindah hanya tiga puluh barang paling laku dan pelanggan dua sales pilot. Excel aslinya tidak saya ubah, saya simpan sebagai pegangan. Saya hitung dulu seberapa berantakan, lalu aturan merapikannya saya sepakati dengan Bu Rina, karena dia yang tahu, misalnya, bahwa 'dus' pada semen itu salah ketik. Angka stoknya tidak saya ambil dari Excel, karena Bu Rina sendiri tidak mempercayainya; hari Minggu kami hitung fisik dan Bu Rina tanda tangani. Setelah dipindah, saya cocokkan jumlahnya dengan lembar hitungan itu, dan selisihnya dijelaskan sebelum sales memakai aplikasinya. Sisa barang dirapikan saat perluasan.",
    checklist: [
      "Membatasi migrasi ke data yang dibutuhkan versi pertama",
      "Menyimpan data asli tanpa diubah",
      "Mengukur dulu seberapa kotor datanya sebelum membersihkan",
      "Menyepakati aturan pembersihan dengan pemilik data (Bu Rina)",
      "Tidak memindahkan angka yang sudah diketahui salah (stok dari hitung fisik)",
      "Menyebut rekonsiliasi sebelum aplikasi dipakai",
    ],
  },
]);
