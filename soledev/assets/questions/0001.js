// Soal lesson 0001 (track Sole Dev, modul Peran sole dev): empat peran rangkap sole developer, apa yang dinilai
// interviewer non-teknis, dan prinsip inti track. Praktik, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "peran-peran-rangkap": "Peran: empat peran rangkap dan apa yang dinilai interviewer",
  "peran-prinsip-inti": "Peran: prinsip inti (masalah bisnis, solusi termurah, sanggup dirawat sendiri)",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0001-01", lesson: "0001", topic: "peran-peran-rangkap", type: "mc",
    prompt: "Bu Rina mengeluh stok di Excel sering selisih. Anda duduk di gudang seharian untuk melihat cara ia mencatat. Anda sedang memakai topi apa?",
    options: {
      a: "Developer, karena akan menulis kode",
      b: "Analyst, karena menggali masalah sebenarnya",
      c: "Ops, karena menjaga sistem hidup",
      d: "Support, karena menjawab keluhan user",
    },
    answer: "b",
    explain: "Melihat langsung cara kerja untuk memahami masalah adalah pekerjaan analyst. Sole developer memakai topi ini sebelum menulis kode apa pun.",
  },
  {
    id: "0001-02", lesson: "0001", topic: "peran-prinsip-inti", type: "mc",
    prompt: "Pak Hendra berkata: \"Saya mau aplikasi seperti punya kompetitor.\" Menurut prinsip inti track, apa langkah <strong>pertama</strong> Anda?",
    options: {
      a: "Memilih framework mobile yang paling populer sekarang",
      b: "Menghitung berapa lama membangun semua fitur kompetitor",
      c: "Mencari aplikasi siap pakai yang paling mirip",
      d: "Menanyakan masalah bisnis yang ingin diselesaikan owner",
    },
    answer: "d",
    explain: "Masalah bisnis dulu. \"Aplikasi seperti kompetitor\" adalah usulan solusi. Framework, estimasi, dan opsi beli baru masuk akal setelah masalahnya jelas.",
  },
  {
    id: "0001-03", lesson: "0001", topic: "peran-peran-rangkap", type: "mc",
    prompt: "Interviewer Anda adalah owner yang tidak bisa membaca kode. Apa yang paling mungkin ia nilai?",
    options: {
      a: "Apakah Anda paham bisnisnya dan bicara tanpa jargon",
      b: "Apakah kode Anda mengikuti design pattern yang tepat",
      c: "Apakah Anda hafal banyak framework dan library terbaru",
      d: "Apakah Anda pernah bekerja di perusahaan teknologi besar",
    },
    answer: "a",
    explain: "Interviewer non-teknis menilai yang bisa ia lihat: apakah Anda paham bisnisnya, bisa dimengerti, tahu batas satu orang, dan membuat sistemnya aman saat rusak.",
  },
  {
    id: "0001-04", lesson: "0001", topic: "peran-prinsip-inti", type: "mc",
    prompt: "Dua solusi sama-sama menyelesaikan masalah stok CV Maju Bersama. Mana yang paling sesuai prinsip inti?",
    options: {
      a: "Arsitektur microservices yang siap dipakai seribu cabang",
      b: "Aplikasi custom dengan teknologi yang ingin dipelajari",
      c: "Yang termurah total dan sanggup dirawat sendiri",
      d: "Fiturnya paling lengkap walau jarang dipakai staf",
    },
    answer: "c",
    explain: "Solusi termurah yang menyelesaikan masalah, dan hanya yang sanggup kamu rawat sendiri. Murah dihitung total: uang, waktu Anda, dan waktu staf belajar.",
  },
  {
    id: "0001-05", lesson: "0001", topic: "peran-peran-rangkap", type: "mc",
    prompt: "Sistem order baru sudah jalan tiga bulan. Tidak ada yang mengecek backup, dan staf mulai kembali ke Excel diam-diam. Peran mana yang diabaikan?",
    options: {
      a: "Analyst dan developer",
      b: "Ops dan support",
      c: "Developer dan ops",
      d: "Analyst dan support",
    },
    answer: "b",
    explain: "Backup adalah pekerjaan ops, dan staf yang kembali ke Excel adalah tanda support (pelatihan, menjawab keluhan) diabaikan. Sole developer tidak bisa melepas topi mana pun.",
  },
  {
    id: "0001-06", lesson: "0001", topic: "peran-prinsip-inti", type: "mc",
    prompt: "Kenapa \"hanya yang sanggup kamu rawat sendiri\" penting bagi <strong>sole</strong> developer?",
    options: {
      a: "Karena owner melarang memakai layanan dari vendor luar",
      b: "Karena teknologi baru selalu lebih lambat dan mahal",
      c: "Karena perusahaan kecil tidak butuh sistem yang andal",
      d: "Karena tidak ada rekan yang memperbaiki saat rusak",
    },
    answer: "d",
    explain: "Setiap server, library, dan integrasi harus Anda perbaiki sendiri saat rusak, tanpa rekan untuk ditanya. Sistem tetap harus jalan kalau Anda sakit seminggu.",
  },
  {
    id: "0001-oral-1", lesson: "0001", topic: "peran-prinsip-inti", type: "oral",
    prompt: "\"Pak Hendra: Saya sudah lihat aplikasi kasir dan stok yang dipakai toko lain. Kamu bisa bikin yang sama untuk kita? Berapa lama?\" (60 detik)",
    sample: "Bisa saya pelajari, Pak. Sebelum menyebut waktu, saya ingin tahu dulu masalah apa yang paling merugikan sekarang. Kapan terakhir urusan stok atau kasir bikin repot, dan apa yang terjadi? Kalau masalahnya misalnya stok yang dilihat sales tidak sama dengan gudang, langkah pertama saya mungkin jauh lebih kecil dari aplikasi toko itu. Saya juga akan cek dulu apakah ada aplikasi siap pakai yang cukup, karena semua yang saya bangun harus saya rawat sendiri, termasuk backup dan saat ada yang rusak. Setelah tahu masalahnya, saya bawa pilihan beserta perkiraan biaya dan waktu dalam rentang.",
    checklist: [
      "Tidak langsung menyebut lama pengerjaan atau teknologi",
      "Menanyakan masalah yang paling merugikan sekarang",
      "Meminta kejadian nyata terakhir, bukan pendapat umum",
      "Menawarkan langkah pertama yang lebih kecil dari \"aplikasi seperti toko lain\"",
      "Menyebut opsi beli atau layanan siap pakai sebelum membangun sendiri",
      "Menyinggung biaya merawat sendiri (backup, perbaikan) tanpa jargon",
    ],
  },
]);
