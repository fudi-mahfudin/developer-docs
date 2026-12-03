// Soal lesson 0039 (track Sole Dev, modul Mock): transkrip mock 45 menit dengan Pak Hendra, lima babak dan rubrik lesson 0003.
// Babak gali kebutuhan (kejadian terakhir, akar, jam dan rupiah, stakeholder, playback) serta scope, estimasi, solusi, risiko,
// dan penutup dalam satu ronde. Perusahaan dan angka fiktif, konsisten dengan lesson 0004–0037. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "mock-babak-gali": "Mock: babak gali kebutuhan dalam ronde penuh",
  "mock-babak-scope-solusi": "Mock: scope, estimasi, solusi, risiko, dan penutup dalam ronde penuh",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0039-01", lesson: "0039", topic: "mock-babak-gali", type: "mc",
    prompt: "Pak Hendra membuka: \"Saya mau aplikasi stok seperti punya Toko Sumber Jaya.\" Apa <strong>pertanyaan pertama</strong> Dev di transkrip?",
    options: {
      a: "Fitur apa saja yang Bapak inginkan di aplikasinya?",
      b: "Aplikasinya mau dibuat untuk HP Android atau iPhone?",
      c: "Kapan terakhir Bapak merasa ketinggalan, dan apa kejadiannya?",
      d: "Berapa anggaran yang sudah Bapak siapkan untuk proyek?",
    },
    answer: "c",
    explain: "Kejadian terakhir membuka masalah nyata (dua janji semen kosong, satu pelanggan pindah) dan memberi ukuran selesai. Rubrik \"menggali masalah\".",
  },
  {
    id: "0039-02", lesson: "0039", topic: "mock-babak-scope-solusi", type: "mc",
    prompt: "Pak Hendra menekan: \"Semuanya, sebulan bisa, kan?\" Respons mana yang mendapat skor tertinggi untuk <strong>scope dan trade-off</strong>?",
    options: {
      a: "Irisan satu alur, rentang dengan asumsi, potongan scope beserta risikonya",
      b: "Bisa, asal saya diberi kebebasan memilih framework yang paling cepat",
      c: "Tidak bisa, Pak, minimal tiga bulan untuk semua modul itu",
      d: "Saya kerjakan semuanya paralel supaya ketiga modul nanti selesai bersamaan",
    },
    answer: "a",
    explain: "Owner mendapat pilihan dengan harga jelas: irisan pertama, 4–7 minggu dengan asumsi, dan apa yang dipotong kalau harus sebulan. Keputusan tetap di tangannya.",
  },
  {
    id: "0039-03", lesson: "0039", topic: "mock-babak-gali", type: "mc",
    prompt: "Pak Hendra tidak hafal angka Excel vs fisik di gudang. Apa yang dilakukan Dev, dan rubrik apa yang <strong>disentuh</strong>?",
    options: {
      a: "Menebak selisihnya supaya percakapan tetap lancar: rubrik bahasa bisnis",
      b: "Mendesak owner menjawab saat itu juga: rubrik menggali masalah",
      c: "Melewati topik gudang dan pindah ke solusi: rubrik scope",
      d: "Mencatatnya dan mengusulkan observasi gudang: rubrik kejujuran dan kendali",
    },
    answer: "d",
    explain: "Mengaku belum tahu lalu menyebut cara mencari tahu (observasi kerja, lesson 0007) adalah sinyal kuat \"kejujuran dan kendali\". Menebak adalah sinyal lemah.",
  },
  {
    id: "0039-04", lesson: "0039", topic: "mock-babak-scope-solusi", type: "mc",
    prompt: "Keponakan Pak Hendra menyarankan microservices dan aplikasi Android. Bagaimana Dev <strong>menanggapinya</strong>?",
    options: {
      a: "Setuju, karena owner sendiri yang mengusulkan lewat keponakannya",
      b: "Menolak, dengan alasan siapa perawatnya dan berapa pemakainya",
      c: "Menjelaskan arsitektur microservices secara rinci agar owner paham",
      d: "Mengatakan keponakan Bapak kurang paham kebutuhan perusahaan kecil",
    },
    answer: "b",
    explain: "Rubrik \"solusi yang bisa dirawat\": satu developer, ±10 pemakai, jadi satu aplikasi web di browser HP. Istilah dijelaskan, keponakan tidak direndahkan.",
  },
  {
    id: "0039-05", lesson: "0039", topic: "mock-babak-gali", type: "mc",
    prompt: "Kenapa Dev tetap melakukan <strong>playback</strong> walau babak gali kebutuhan sudah lewat dua menit?",
    options: {
      a: "Playback memberi owner kesempatan mengoreksi, dan memunculkan info titipan",
      b: "Playback wajib dibacakan karena interviewer menghitung jumlah kalimat Dev",
      c: "Playback mengulur waktu supaya babak scope tidak perlu dikerjakan",
      d: "Playback dipakai untuk memperkenalkan stack yang akan dipakai nanti",
    },
    answer: "a",
    explain: "Info titipan baru keluar setelah rangkuman. Lebih aman memotong satu pertanyaan daripada melewatkan playback; selip waktu hanya mengurangi sedikit skor.",
  },
  {
    id: "0039-06", lesson: "0039", topic: "mock-babak-scope-solusi", type: "mc",
    prompt: "Apa isi <strong>penutup</strong> Dev di menit terakhir ronde?",
    options: {
      a: "Ucapan terima kasih dan janji akan mengabari secepatnya",
      b: "Daftar teknologi yang akan dipakai beserta semua alasannya",
      c: "Pertanyaan soal gaji, jam kerja, dan fasilitas kantor",
      d: "Langkah berikutnya, update mingguan, dan pertanyaan ukuran berhasil",
    },
    answer: "d",
    explain: "Rangkuman langkah berikutnya, cara berkomunikasi (update mingguan, kabar buruk tidak menunggu Jumat), dan pertanyaan yang menyiapkan baseline before/after.",
  },
  {
    id: "0039-oral-1", lesson: "0039", topic: "mock-babak-scope-solusi", type: "oral",
    prompt: "\"Pak Hendra: Kamu sudah paham masalahnya. Jadi bisa dibuatkan semuanya, stok, order, piutang? Sebulan bisa, kan? Toko Sumber Jaya katanya sebulan.\" (90 detik)",
    sample: "Saya usul tidak membuat semuanya sekaligus, Pak, supaya tidak ada bagian setengah jadi. Irisan pertama satu alur dari ujung ke ujung: order dari HP sales sampai barang dimuat, dengan dua sales dan tiga puluh barang paling laku dulu. Invoice, piutang, dan aplikasi pelanggan tidak termasuk irisan ini. Perkiraan saya 4–7 minggu, dengan asumsi saya empat hari seminggu di proyek ini, Bu Rina bisa mencoba dua jam seminggu, dan data barangnya tidak terlalu kotor; di akhir minggu kedua saya kabari angka yang lebih sempit. Kalau harus sebulan, yang bisa dipotong adalah pencatatan titipan, Bu Rina mencatatnya manual dulu, dengan risiko janji kosong untuk barang titipan belum hilang sepenuhnya. Piutang bisa langsung sesudahnya, sekitar dua sampai tiga minggu. Bapak yang memutuskan mana yang didahulukan.",
    checklist: [
      "Tidak menyanggupi semuanya dalam sebulan",
      "Mengusulkan irisan pertama berupa satu alur end-to-end",
      "Menyebut yang tidak termasuk irisan pertama",
      "Memberi estimasi dalam rentang beserta asumsinya",
      "Menawarkan potongan scope beserta risikonya kalau waktu harus lebih pendek",
      "Menyerahkan keputusan urutan (piutang) ke Pak Hendra",
    ],
  },
]);
