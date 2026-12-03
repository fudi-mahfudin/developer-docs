// Soal lesson 0002 (track Sole Dev, modul Peran sole dev): CV Maju Bersama, empat persona, alur kerja Excel + WhatsApp
// dan titik sakitnya. Perusahaan dan angka fiktif, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "peran-persona": "Peran: empat persona CV Maju Bersama dan yang mereka pedulikan",
  "peran-titik-sakit": "Peran: alur kerja Excel + WhatsApp dan titik sakitnya",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0002-01", lesson: "0002", topic: "peran-persona", type: "mc",
    prompt: "Siapa di CV Maju Bersama yang lembur tiap akhir bulan karena invoice dan rekap piutang dibuat manual?",
    options: {
      a: "Pak Hendra",
      b: "Bu Rina",
      c: "Bu Sari",
      d: "Sopir truk",
    },
    answer: "c",
    explain: "Bu Sari adalah akuntan. Pak Hendra owner, Bu Rina admin gudang, Dodi sales lapangan; sopir truk bukan salah satu persona.",
  },
  {
    id: "0002-02", lesson: "0002", topic: "peran-titik-sakit", type: "mc",
    prompt: "Bu Sari butuh setengah jam untuk invoice yang order dan surat jalannya tidak cocok. Di mana <strong>akar</strong> titik sakit ini?",
    options: {
      a: "Order via WA yang tidak terstruktur",
      b: "Excel invoice yang kurang canggih dipakai",
      c: "Bu Sari yang kurang cepat mengetik",
      d: "Mutasi bank yang terlambat masuk sistem",
    },
    answer: "a",
    explain: "Lemburnya karena mencocokkan data yang sudah salah sejak order masuk (\"10 dus\" vs 10 sak), bukan karena mengetik. Titik sakit di ujung alur sering berakar di hulu.",
  },
  {
    id: "0002-03", lesson: "0002", topic: "peran-persona", type: "mc",
    prompt: "Anda bicara dengan Dodi, sales lapangan. Usulan mana yang paling menyentuh hal yang ia pedulikan?",
    options: {
      a: "Laporan piutang per pelanggan setiap akhir bulan",
      b: "Dashboard omzet harian untuk owner setiap pagi",
      c: "Riwayat perubahan stok lengkap di gudang pusat",
      d: "Cek stok dan kirim order dari HP",
    },
    answer: "d",
    explain: "Dodi peduli cepat, bisa dari HP, dan tidak ribet, karena ia bekerja di lokasi proyek dengan sinyal buruk dan tidak tahu stok saat menawarkan.",
  },
  {
    id: "0002-04", lesson: "0002", topic: "peran-titik-sakit", type: "mc",
    prompt: "Kenapa Excel + WhatsApp di CV Maju Bersama sebaiknya dipandang sebagai \"sistem lama yang harus dikalahkan\"?",
    options: {
      a: "Karena owner sudah membayar mahal untuk lisensinya",
      b: "Karena gratis, dikuasai staf, dan menyimpan workaround",
      c: "Karena Excel tidak pernah bisa dipakai bersamaan",
      d: "Karena aturan perusahaan melarang mengganti alat kerja",
    },
    answer: "b",
    explain: "Excel dan WhatsApp sudah membawa perusahaan sampai sini: gratis, dikuasai semua staf, jalan di HP murah, dan menyimpan aturan bisnis dalam workaround. Solusi baru harus lebih baik untuk pemakainya.",
  },
  {
    id: "0002-05", lesson: "0002", topic: "peran-persona", type: "mc",
    prompt: "Bu Rina berkata: \"Pokoknya jangan sampai saya disalahkan lagi kalau stok selisih.\" Apa yang sebenarnya ia pedulikan?",
    options: {
      a: "Mendapat aplikasi stok dengan tampilan modern",
      b: "Gaji naik karena pekerjaannya makin banyak",
      c: "Angka stok yang jelas asal-usul perubahannya",
      d: "Pindah dari gudang ke bagian keuangan",
    },
    answer: "c",
    explain: "Bu Rina tidak minta aplikasi; ia ingin tidak disalahkan. Itu berarti setiap perubahan stok harus jelas siapa dan kapan, bahasa yang tepat untuk membuka percakapan dengannya.",
  },
  {
    id: "0002-06", lesson: "0002", topic: "peran-titik-sakit", type: "mc",
    prompt: "Mana cara menyampaikan titik sakit yang paling mudah dimengerti Pak Hendra?",
    options: {
      a: "\"Data stok belum dinormalisasi dan sering kena konflik\"",
      b: "\"Excel bersama tidak punya locking per baris data\"",
      c: "\"Alur order belum punya single source of truth\"",
      d: "\"Janji stok salah, omzet ±Rp15 juta sebulan hilang\"",
    },
    answer: "d",
    explain: "Owner bicara soal uang dan waktu. Titik sakit diterjemahkan ke jam, rupiah, atau pelanggan yang hilang; jargon teknis disimpan untuk diri sendiri.",
  },
  {
    id: "0002-oral-1", lesson: "0002", topic: "peran-titik-sakit", type: "oral",
    prompt: "\"Bu Rina: Pokoknya Excel stok ini kacau terus, Mas. Bisa tolong dibuatkan aplikasi saja?\" (60 detik)",
    sample: "Bisa saya bantu, Bu. Supaya tidak salah bikin, boleh saya tahu kapan terakhir Excel stoknya kacau dan apa yang terjadi waktu itu? Misalnya kemarin, angka di Excel beda dengan barang di gudang, atau file-nya tidak bisa dibuka karena dipakai orang lain? Kalau boleh, besok pagi saya ikut duduk di gudang sebentar untuk melihat cara Ibu mencatat barang masuk dan keluar, termasuk catatan tambahan yang Ibu pakai di luar Excel. Lalu saya foto satu contoh hari yang angkanya tidak cocok. Setelah itu saya ceritakan ke Ibu dulu apa yang saya tangkap, sebelum bicara aplikasi.",
    checklist: [
      "Tidak langsung menyanggupi \"aplikasi\" atau menyebut teknologi",
      "Menanyakan kejadian terakhir Excel stok kacau",
      "Membedakan jenis masalah (selisih dengan fisik vs file bentrok)",
      "Meminta melihat langsung cara kerja di gudang",
      "Menanyakan atau menghargai workaround di luar Excel",
      "Meminta contoh data asli dan berjanji memutar balik pemahaman sebelum solusi",
    ],
  },
]);
