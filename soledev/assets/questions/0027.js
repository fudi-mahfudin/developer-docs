// Soal lesson 0027 (track Sole Dev, modul Delivery & operasional): apa yang di-backup, aturan 3-2-1 (cite panduan US-CERT/CISA),
// salinan offline terenkripsi, uji restore berkala (cite CISA #StopRansomware Guide), menjelaskan data hilang dan lama pulih ke owner.
// Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "ops-aturan-3-2-1": "Delivery & operasional: aturan 3-2-1 dan apa yang di-backup",
  "ops-uji-restore": "Delivery & operasional: uji restore dan bahasa owner",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0027-01", lesson: "0027", topic: "ops-aturan-3-2-1", type: "mc",
    prompt: "Apa isi <strong>aturan 3-2-1</strong> untuk backup?",
    options: {
      a: "3 server, 2 database, 1 aplikasi cadangan",
      b: "3 salinan, 2 jenis media, 1 offsite",
      c: "3 kali backup sehari, 2 hari disimpan",
      d: "3 pemegang kunci, 2 laptop, 1 kantor",
    },
    answer: "b",
    explain: "Tiga salinan file penting (satu utama, dua backup), di dua jenis media berbeda, dan satu salinan di luar lokasi, menurut panduan backup US-CERT/CISA.",
  },
  {
    id: "0027-02", lesson: "0027", topic: "ops-uji-restore", type: "mc",
    prompt: "Apa yang dimaksud <strong>uji restore</strong>?",
    options: {
      a: "Mengecek bahwa file backup terbaru ada di penyimpanan",
      b: "Membaca dokumentasi penyedia tentang fitur backup otomatis mereka",
      c: "Memulihkan backup ke tempat terpisah lalu memeriksa datanya",
      d: "Menyalin database utama ke laptop dev setiap minggu",
    },
    answer: "c",
    explain: "Uji restore memulihkan backup sungguhan ke tempat terpisah, lalu mencocokkan data (jumlah order, stok) dan mencatat lama pemulihan. Melihat file backup ada belum membuktikan apa-apa.",
  },
  {
    id: "0027-03", lesson: "0027", topic: "ops-aturan-3-2-1", type: "mc",
    prompt: "Backup otomatis layanan database ada di penyedia dan akun yang sama. Kegagalan apa yang <strong>tidak</strong> ia lindungi?",
    options: {
      a: "Akun penyedia utama terkunci karena tagihan gagal",
      b: "Dev tidak sengaja menghapus satu tabel order",
      c: "Bu Rina salah memasukkan stok semen tadi",
      d: "Satu order Dodi terhapus saat aplikasi diperbarui",
    },
    answer: "a",
    explain: "Kalau akun utama tidak bisa diakses, backup di akun yang sama ikut tidak terjangkau. Karena itu ada salinan di penyedia lain atas nama perusahaan dan salinan offline.",
  },
  {
    id: "0027-04", lesson: "0027", topic: "ops-uji-restore", type: "mc",
    prompt: "Uji restore pertama menemukan kunci enkripsi backup hanya ada di laptop dev. Tindakan yang tepat?",
    options: {
      a: "Membuang enkripsi supaya backup mudah dibuka semua",
      b: "Mencetak kunci dan menempelkannya di dinding kantor",
      c: "Membiarkannya, karena dev selalu membawa laptop itu",
      d: "Memindahkan ke password manager dengan akses darurat",
    },
    answer: "d",
    explain: "Kunci dan langkah pemulihan tidak boleh hanya ada pada satu orang. Password manager perusahaan dengan akses darurat untuk owner menjaga backup tetap terenkripsi tetapi bisa dibuka.",
  },
  {
    id: "0027-05", lesson: "0027", topic: "ops-aturan-3-2-1", type: "mc",
    prompt: "Kenapa panduan CISA menyarankan sebagian backup disimpan <strong>offline</strong>?",
    options: {
      a: "Karena penyimpanan offline selalu lebih murah dari cloud",
      b: "Karena data offline tidak perlu dienkripsi sama sekali",
      c: "Karena ransomware bisa mencari dan merusak backup terjangkau",
      d: "Karena sales butuh salinan data saat sinyal hilang",
    },
    answer: "c",
    explain: "Banyak ransomware mencari lalu menghapus atau mengenkripsi backup yang bisa dijangkau. Salinan yang tidak tersambung (hard disk di lemari kantor) tetap selamat.",
  },
  {
    id: "0027-06", lesson: "0027", topic: "ops-uji-restore", type: "mc",
    prompt: "Pak Hendra bertanya \"datanya aman?\". Jawaban mana yang paling berguna untuknya?",
    options: {
      a: "Aman, Pak, penyedia sudah punya snapshot otomatis setiap hari",
      b: "Paling banyak hilang order sejak semalam, pulih ±50 menit",
      c: "Aman, Pak, RPO kita dua puluh empat jam sekarang",
      d: "Tidak bisa dijamin, Pak, server bisa rusak kapan saja",
    },
    answer: "b",
    explain: "Owner butuh dua angka dalam bahasanya: berapa data yang paling banyak bisa hilang dan berapa lama sampai pulih, didukung hasil uji restore terakhir.",
  },
  {
    id: "0027-oral-1", lesson: "0027", topic: "ops-uji-restore", type: "oral",
    prompt: "\"Pak Hendra: Kalau server aplikasinya rusak atau kena virus, data order kami bagaimana? Bisa hilang semua?\" (90 detik)",
    sample: "Tidak hilang semua, Pak. Datanya disalin ke beberapa tempat: backup otomatis di penyedia database, salinan tiap malam ke penyedia lain atas nama perusahaan, dan seminggu sekali ke hard disk di lemari kantor yang tidak tersambung internet, jadi kalau kena virus pun yang itu aman. Paling banyak yang bisa hilang adalah order sejak salinan tadi malam, dan order itu masih ada di HP sales untuk dikirim ulang. Saya tidak hanya percaya backup-nya jalan: tiap bulan saya coba pulihkan ke tempat terpisah, saya cocokkan jumlah order dan stoknya, dan saya catat berapa lama. Uji terakhir lima puluh menit; target kita setengah jam, jadi langkahnya saya perbaiki. Kunci untuk membuka backup ada di password manager perusahaan, Bapak punya akses darurat.",
    checklist: [
      "Menyebut lebih dari satu salinan di tempat yang berbeda (3-2-1)",
      "Menyebut salinan offsite atau offline yang tidak ikut rusak",
      "Menyebut jujur berapa data yang paling banyak bisa hilang",
      "Menyebut uji restore berkala, bukan hanya \"backup-nya jalan\"",
      "Menyebut lama pemulihan dibanding yang disepakati",
      "Memastikan kunci dan langkah pemulihan tidak hanya ada pada dev",
    ],
  },
]);
