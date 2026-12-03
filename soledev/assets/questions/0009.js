// Soal lesson 0009 (track Sole Dev, modul Menggali kebutuhan): menerjemahkan jargon ↔ istilah bisnis, glosarium bersama,
// menghitung masalah dalam jam dan rupiah. Perusahaan dan angka fiktif, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "gali-terjemah-jargon": "Gali kebutuhan: jargon ↔ istilah bisnis dan glosarium bersama",
  "gali-hitung-jam-rupiah": "Gali kebutuhan: menghitung masalah dalam jam dan rupiah",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0009-01", lesson: "0009", topic: "gali-terjemah-jargon", type: "mc",
    prompt: "Bagaimana menjelaskan \"real-time\" kepada Pak Hendra?",
    options: {
      a: "\"Data dikirim lewat API dengan latensi rendah\"",
      b: "\"Server langsung memproses event begitu request masuk\"",
      c: "\"Angka stok berubah saat barang keluar gudang\"",
      d: "\"Database menyinkronkan data secara otomatis setiap saat\"",
    },
    answer: "c",
    explain: "Terjemahkan jargon menjadi akibat yang dirasakan owner. Opsi lain hanya mengganti satu jargon dengan jargon lain.",
  },
  {
    id: "0009-02", lesson: "0009", topic: "gali-hitung-jam-rupiah", type: "mc",
    prompt: "Janji stok salah menghilangkan ±Rp15 juta omzet sebulan, margin kotor ±10%. Kalimat mana yang jujur?",
    options: {
      a: "\"Kita rugi Rp15 juta sebulan karena stok salah.\"",
      b: "\"Laba hilang ±Rp1,5 juta, plus risiko pelanggan pindah.\"",
      c: "\"Kerugiannya tidak bisa dihitung, Pak, karena terlalu rumit.\"",
      d: "\"Kira-kira puluhan juta sebulan kalau semuanya ikut dihitung.\"",
    },
    answer: "b",
    explain: "Omzet bukan laba. Yang hilang dari kantong owner adalah marginnya, dan pelanggan yang pindah disebut terpisah. Angka yang dibesar-besarkan akan dikoreksi owner dan merusak kepercayaan.",
  },
  {
    id: "0009-03", lesson: "0009", topic: "gali-terjemah-jargon", type: "mc",
    prompt: "Di CV Maju Bersama, \"stok\" berarti angka Excel bagi admin, barang di rak bagi Bu Rina, dan \"yang bisa dijual\" bagi Dodi. Apa langkah yang tepat?",
    options: {
      a: "Sepakati arti tiap istilah di glosarium bersama",
      b: "Pakai arti versi owner karena ia membayar",
      c: "Ganti semua istilah staf dengan istilah teknis",
      d: "Biarkan saja, karena semua orang sudah terbiasa",
    },
    answer: "a",
    explain: "Satu kata dengan tiga arti adalah sumber janji stok yang salah. Glosarium bersama menyepakati \"stok fisik\", \"titipan\", dan \"stok bebas\", lalu dipakai persis di layar sistem.",
  },
  {
    id: "0009-04", lesson: "0009", topic: "gali-hitung-jam-rupiah", type: "mc",
    prompt: "Bu Sari menghabiskan ±3 jam per hari untuk mencocokkan order. Bagaimana menyampaikan manfaat menghilangkan pekerjaan ini?",
    options: {
      a: "\"Gaji Bu Sari bisa dihemat penuh setiap bulan.\"",
      b: "\"Bu Sari bisa diberhentikan setelah sistemnya mulai jalan.\"",
      c: "\"Efisiensi bagian keuangan akan naik secara signifikan, Pak.\"",
      d: "\"±66 jam sebulan bisa dipakai untuk menagih piutang.\"",
    },
    answer: "d",
    explain: "Jam hemat bukan gaji hemat. Sebut jamnya (3 jam × 22 hari ≈ 66 jam) dan untuk apa jam itu bisa dipakai, tanpa menyiratkan orang diberhentikan.",
  },
  {
    id: "0009-05", lesson: "0009", topic: "gali-terjemah-jargon", type: "mc",
    prompt: "Bu Rina menyebut \"titipan\". Apa artinya untuk sistem stok?",
    options: {
      a: "Barang retur dari pelanggan yang menunggu dicek",
      b: "Barang lunas menunggu diambil, bukan stok bebas",
      c: "Barang milik supplier yang belum dibayar perusahaan",
      d: "Barang rusak yang disisihkan dari rak penjualan",
    },
    answer: "b",
    explain: "Istilah staf menyimpan aturan bisnis. Titipan sudah dimiliki pelanggan, jadi harus dikurangkan dari stok yang boleh dijanjikan.",
  },
  {
    id: "0009-06", lesson: "0009", topic: "gali-hitung-jam-rupiah", type: "mc",
    prompt: "Apa tiga sifat hitungan masalah yang baik untuk disampaikan ke owner?",
    options: {
      a: "Data asli, asumsi disebut, dalam rentang",
      b: "Dari internet, angka bulat, terdengar besar",
      c: "Dari tebakan, satu angka, tanpa asumsi",
      d: "Dari kompetitor, angka pasti, tanpa rentang",
    },
    answer: "a",
    explain: "Hitungan dari data asli, dengan asumsi yang disebut dan dalam rentang, bisa diperiksa dan dikoreksi owner, sehingga menjadi angka miliknya.",
  },
  {
    id: "0009-oral-1", lesson: "0009", topic: "gali-hitung-jam-rupiah", type: "oral",
    prompt: "\"Pak Hendra: Jadi kalau pakai sistem ini, saya untung apa? Jangan pakai bahasa komputer.\" (60 detik)",
    sample: "Dua hal, Pak. Pertama, sales hanya menjanjikan stok yang benar-benar bebas, jadi tidak ada lagi pelanggan yang dijanjikan barang kosong. Bulan ini itu terjadi dua kali dan satu pelanggan pindah. Dari omzet yang hilang ±Rp15 juta, kalau margin semen sekitar 10%, laba yang hilang ±Rp1,5 juta sebulan, belum termasuk pelanggan yang pindah. Margin itu Bapak yang tahu pastinya. Kedua, Bu Sari tidak lagi mencocokkan order dengan surat jalan ±3 jam sehari. Itu ±66 jam sebulan, kira-kira Rp2,5 juta dari waktu kerjanya, yang bisa dipakai untuk menagih piutang lebih cepat.",
    checklist: [
      "Tidak memakai jargon (database, real-time, sinkronisasi) tanpa penjelasan",
      "Menyebut akibat yang dirasakan owner (janji stok benar, pelanggan tidak pindah)",
      "Menghitung masalah dalam jam dan rupiah",
      "Membedakan omzet dan laba, tidak membesar-besarkan angka",
      "Menyebut asumsi dan meminta owner memeriksa angkanya",
      "Menyebut manfaat jam hemat tanpa menyiratkan orang diberhentikan",
    ],
  },
]);
