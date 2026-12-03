// Soal lesson 0028 (track Sole Dev, modul Delivery & operasional): uptime check, alert error, pemeriksaan bisnis (nol order,
// backup tadi malam), aturan alert untuk satu orang, log secukupnya tanpa rahasia dan data pelanggan.
// Perusahaan dan angka fiktif; monitoring diajarkan sebagai praktik. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "ops-uptime-alert": "Delivery & operasional: uptime check, alert, pemeriksaan bisnis",
  "ops-log-error": "Delivery & operasional: log dan error",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0028-01", lesson: "0028", topic: "ops-uptime-alert", type: "mc",
    prompt: "Apa yang dilakukan <strong>uptime check</strong>?",
    options: {
      a: "Menghitung berapa jam dev bekerja dalam setiap minggu",
      b: "Membuka aplikasi dari internet berkala, lalu memberi alert",
      c: "Mencatat semua aksi user ke dalam satu file",
      d: "Memastikan backup tadi malam tersimpan di tempat lain",
    },
    answer: "b",
    explain: "Layanan di luar server membuka halaman aplikasi setiap beberapa menit, dari tempat user melihat, dan mengirim alert kalau gagal beberapa kali berturut-turut.",
  },
  {
    id: "0028-02", lesson: "0028", topic: "ops-log-error", type: "mc",
    prompt: "Apa yang <strong>tidak boleh</strong> dicatat di log aplikasi order–stok?",
    options: {
      a: "Password user dan harga nego pelanggan",
      b: "Waktu kejadian dan nomor order terkait",
      c: "Akun yang melakukan aksi dan halamannya",
      d: "Pesan error dan bagian yang gagal",
    },
    answer: "a",
    explain: "Log sering dibaca lebih banyak orang dan dijaga lebih longgar. Catat cukup untuk menelusuri masalah, tanpa rahasia dan tanpa menyalin data pelanggan yang tidak perlu.",
  },
  {
    id: "0028-03", lesson: "0028", topic: "ops-uptime-alert", type: "mc",
    prompt: "Uptime check hijau dan tidak ada error, tetapi sampai pukul sembilan hari kerja belum ada order masuk. Apa artinya?",
    options: {
      a: "Semua normal, sales mungkin sedang libur bersama",
      b: "Uptime check sedang rusak dan perlu diganti",
      c: "Tidak perlu apa-apa sampai ada yang mengeluh",
      d: "Tanda kegagalan diam yang perlu dicek sendiri",
    },
    answer: "d",
    explain: "Pemeriksaan bisnis menangkap kegagalan yang tidak terlihat sebagai error. Biasanya sudah belasan order sebelum jam sembilan; nol order berarti ada yang salah.",
  },
  {
    id: "0028-04", lesson: "0028", topic: "ops-log-error", type: "mc",
    prompt: "Alert error berbunyi: lonjakan error dalam sepuluh menit. Langkah pertama yang paling berguna?",
    options: {
      a: "Mematikan seluruh aplikasi sampai penyebabnya benar-benar sudah ketemu",
      b: "Menunggu apakah ada user yang menelepon untuk mengeluh",
      c: "Membuka log dan mencari pola user atau halaman",
      d: "Langsung menulis ulang bagian aplikasi yang paling lama",
    },
    answer: "c",
    explain: "Alert memberi tahu ada masalah; log membantu mencari apa masalahnya. Pola (satu user, satu halaman, atau semua) menentukan seberapa luas dampaknya.",
  },
  {
    id: "0028-05", lesson: "0028", topic: "ops-uptime-alert", type: "mc",
    prompt: "Kenapa dev membatasi alert hanya pada hal yang <strong>menuntut tindakan</strong>?",
    options: {
      a: "Supaya alert tetap dibaca, tidak diabaikan karena terlalu sering",
      b: "Supaya Pak Hendra tidak tahu ada masalah apa pun",
      c: "Supaya biaya layanan monitoring bulanan tetap paling murah sekali",
      d: "Supaya log aplikasi tidak perlu lagi disimpan sama sekali",
    },
    answer: "a",
    explain: "Alert yang berbunyi tanpa alasan lama-lama diabaikan. Yang tidak menuntut tindakan dipindah ke laporan mingguan.",
  },
  {
    id: "0028-06", lesson: "0028", topic: "ops-log-error", type: "mc",
    prompt: "Berapa lama log sebaiknya disimpan untuk aplikasi kecil seperti di CV Maju Bersama?",
    options: {
      a: "Selamanya, karena siapa tahu suatu hari diperlukan lagi",
      b: "Secukupnya untuk menelusuri masalah, lalu dihapus secara otomatis",
      c: "Tidak disimpan, cukup dilihat saat aplikasi sedang berjalan",
      d: "Sampai penyimpanan database penuh, lalu dihapus semuanya sekaligus",
    },
    answer: "b",
    explain: "Log disimpan terbatas (misalnya 30 hari) lalu dihapus otomatis: cukup untuk menelusuri masalah, tanpa menumpuk data yang tidak perlu.",
  },
  {
    id: "0028-oral-1", lesson: "0028", topic: "ops-uptime-alert", type: "oral",
    prompt: "\"Pak Hendra: Kamu kan cuma sendiri. Kalau aplikasinya bermasalah waktu kamu lagi ngerjain yang lain, atau malam-malam, siapa yang tahu?\" (90 detik)",
    sample: "Saya yang tahu duluan, Pak, bukan dari telepon Dodi. Ada layanan yang tiap lima menit membuka aplikasi dari internet; kalau gagal dua kali, HP saya bunyi. Aplikasinya juga melapor kalau error tiba-tiba banyak. Yang paling saya waspadai adalah aplikasi hidup tapi order tidak masuk, jadi hari kerja kalau sampai jam sembilan belum ada order sama sekali, saya cek sendiri. Backup tadi malam juga dicek tiap pagi. Saya tidak memasang banyak alarm, hanya yang memang harus saya tindak, supaya tidak saya abaikan. Kalau ada gangguan, saya kabari grup staf dalam sepuluh menit: pakai WA dulu, kabar berikutnya jam berapa. Untuk Bapak, satu email kalau tagihan hosting mau jatuh tempo, dan satu baris tiap bulan berapa lama aplikasi sempat tidak bisa dibuka.",
    checklist: [
      "Menyebut pemeriksaan otomatis dari luar (uptime check)",
      "Menyebut alert error atau lonjakan error",
      "Menyebut pemeriksaan bisnis untuk kegagalan yang tidak terlihat sebagai error",
      "Menyebut bahwa alert dibatasi pada yang menuntut tindakan",
      "Menyebut mengabari staf lebih dulu beserta cara kerja sementara",
      "Menjelaskan dalam bahasa owner, tanpa jargon yang tidak dijelaskan",
    ],
  },
]);
