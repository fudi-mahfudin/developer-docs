// Soal lesson 0005 (track Sole Dev, modul Menggali kebutuhan): bertanya kejadian terakhir; mengenali opini, pertanyaan
// "kalau nanti", menggiring, dan daftar keinginan. Perusahaan dan angka fiktif, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "gali-kejadian-nyata": "Gali kebutuhan: bertanya kejadian terakhir dan menggalinya",
  "gali-opini-dan-hipotetis": "Gali kebutuhan: mengenali opini, \"kalau nanti\", dan pertanyaan menggiring",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0005-01", lesson: "0005", topic: "gali-kejadian-nyata", type: "mc",
    prompt: "Pertanyaan pembuka mana yang paling mungkin menghasilkan fakta dari Bu Rina?",
    options: {
      a: "\"Menurut Ibu, Excel stok yang sekarang sudah bagus?\"",
      b: "\"Kapan terakhir angka stok tidak cocok dengan gudang?\"",
      c: "\"Kalau nanti ada aplikasi stok, Ibu mau memakainya?\"",
      d: "\"Fitur apa saja yang Ibu butuhkan untuk gudang?\"",
    },
    answer: "b",
    explain: "Kejadian terakhir masih segar, punya urutan langkah dan angka. Opsi lain meminta opini, janji di masa depan, atau daftar keinginan.",
  },
  {
    id: "0005-02", lesson: "0005", topic: "gali-opini-dan-hipotetis", type: "mc",
    prompt: "Dev bertanya \"Kalau nanti ada aplikasi, Ibu pakai tiap hari?\" dan Bu Rina menjawab \"Mau.\" Apa nilai jawaban itu?",
    options: {
      a: "Lemah: janji masa depan gratis dan tidak mengikat",
      b: "Kuat: Bu Rina sudah setuju memakai aplikasinya nanti",
      c: "Kuat: cukup untuk mulai menyusun daftar fitur aplikasi",
      d: "Lemah: karena Bu Rina tidak suka memakai teknologi",
    },
    answer: "a",
    explain: "Pertanyaan hipotetis hampir selalu dijawab \"iya\". Yang bisa diuji adalah kebiasaan dan kejadian yang sudah terjadi, bukan niat baik di masa depan.",
  },
  {
    id: "0005-03", lesson: "0005", topic: "gali-kejadian-nyata", type: "mc",
    prompt: "Bu Rina sudah menceritakan selisih semen Senin kemarin. Kapan sebaiknya dev menanyakan <strong>frekuensi</strong>?",
    options: {
      a: "Sebelum kejadian apa pun, sebagai pertanyaan pembuka",
      b: "Tidak perlu, karena frekuensi hanya urusan owner",
      c: "Setelah kejadian konkret itu selesai ia ceritakan",
      d: "Hanya kalau Bu Rina menyebut kata sering",
    },
    answer: "c",
    explain: "Frekuensi ditanyakan setelah ada satu kejadian konkret (\"bulan ini sudah berapa kali seperti itu?\"), supaya angkanya merujuk ke masalah yang sama, bukan kesan umum.",
  },
  {
    id: "0005-04", lesson: "0005", topic: "gali-opini-dan-hipotetis", type: "mc",
    prompt: "\"Pasti repot ya kalau file-nya terkunci orang lain?\" Apa masalah pertanyaan ini?",
    options: {
      a: "Terlalu teknis untuk dipahami oleh staf gudang",
      b: "Terlalu panjang sehingga persona lupa pada pertanyaannya",
      c: "Tidak sopan karena menyinggung rekan kerja persona",
      d: "Menggiring: persona tinggal setuju dengan tebakan dev",
    },
    answer: "d",
    explain: "Pertanyaan menggiring sudah menyediakan jawabannya. Di contoh lesson, tebakan \"file terkunci\" hanya separuh cerita; pencatatan yang ditunda sampai sore baru muncul lewat pertanyaan terbuka.",
  },
  {
    id: "0005-05", lesson: "0005", topic: "gali-kejadian-nyata", type: "mc",
    prompt: "Bagaimana workaround \"buku catatan keluar\" Bu Rina ditemukan di contoh lesson?",
    options: {
      a: "Dev bertanya langsung apakah ada workaround di gudang",
      b: "Bu Rina menyebutnya saat menceritakan langkah demi langkah",
      c: "Pak Hendra memberi tahu dev sebelum ke gudang",
      d: "Dev menemukannya sendiri di folder bersama milik kantor",
    },
    answer: "b",
    explain: "Workaround sering dianggap tidak penting oleh pemakainya, jadi tidak disebut kalau ditanya umum. Ia muncul saat persona menceritakan kejadian langkah demi langkah (\"lalu apa yang Ibu lakukan?\").",
  },
  {
    id: "0005-06", lesson: "0005", topic: "gali-opini-dan-hipotetis", type: "mc",
    prompt: "Bu Rina menjawab dengan pendapat: \"Pokoknya kacau terus, Mas.\" Respons mana yang tepat?",
    options: {
      a: "\"Ah, masa sih, Bu? Kelihatannya rapi kok.\"",
      b: "\"Berarti kita butuh aplikasi baru ya, Bu?\"",
      c: "\"Yang terakhir kacau itu hari apa, Bu?\"",
      d: "\"Pasti kacaunya karena file terkunci ya, Bu?\"",
    },
    answer: "c",
    explain: "Pendapat tidak dibantah, tetapi ditarik kembali ke kejadian nyata. Opsi lain membantah, melompat ke solusi, atau menggiring dengan tebakan.",
  },
  {
    id: "0005-oral-1", lesson: "0005", topic: "gali-kejadian-nyata", type: "oral",
    prompt: "\"Bu Rina: Nanti kalau ada aplikasinya, saya pasti pakai tiap hari kok, Mas. Bikin yang lengkap saja fiturnya.\" (60 detik)",
    sample: "Terima kasih, Bu, itu membantu. Supaya yang saya buat benar-benar Ibu pakai, boleh saya mulai dari yang sudah terjadi dulu? Kapan terakhir angka stok di Excel tidak cocok dengan barang di gudang? Waktu itu selisihnya berapa, dan Ibu tahunya dari mana? Lalu apa yang Ibu lakukan untuk membereskannya? Bulan ini sudah berapa kali seperti itu? Sekarang, supaya tidak terulang, ada catatan lain yang Ibu pakai selain Excel? Kalau masih ada, boleh saya lihat atau foto contohnya?",
    checklist: [
      "Tidak menerima janji \"pasti pakai\" sebagai bukti kebutuhan",
      "Tidak meminta atau mencatat daftar fitur",
      "Menanyakan kejadian terakhir angka stok tidak cocok",
      "Menggali urutan langkah dan angka dari kejadian itu",
      "Menanyakan frekuensi setelah ada satu kejadian konkret",
      "Menanyakan workaround dan meminta melihat bukti atau catatannya",
    ],
  },
]);
