// Soal lesson 0034 (track Sole Dev, modul Komunikasi berkelanjutan): melatih staf per bagian dan per tugas di HP sendiri
// (mode latihan, tidak merebut HP), panduan singkat bergambar satu halaman per tugas, dan champion user per bagian.
// Perusahaan dan kejadian fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "kom-pelatihan-user": "Komunikasi berkelanjutan: training user dan panduan singkat",
  "kom-champion-user": "Komunikasi berkelanjutan: champion user per bagian",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0034-01", lesson: "0034", topic: "kom-pelatihan-user", type: "mc",
    prompt: "Bentuk training mana yang paling cocok untuk enam sales CV Maju Bersama?",
    options: {
      a: "Demo semua fitur satu jam di ruang rapat",
      b: "Video rekaman panjang yang dikirim ke grup WA",
      c: "Sesi 30 menit per bagian di HP sendiri",
      d: "Manual lengkap tiga puluh halaman untuk dibaca sendiri",
    },
    answer: "c",
    explain: "Orang belajar dengan mengerjakan tugasnya sendiri. Sesi kecil per bagian, satu atau dua tugas, di HP masing-masing dengan mode latihan.",
  },
  {
    id: "0034-02", lesson: "0034", topic: "kom-champion-user", type: "mc",
    prompt: "Apa tugas <strong>champion user</strong> di bagiannya?",
    options: {
      a: "Tempat bertanya pertama, meneruskan error ke dev",
      b: "Mengganti dev saat ada error di aplikasi",
      c: "Mengawasi rekan yang tidak mau memakai aplikasi",
      d: "Memutuskan fitur mana yang dikerjakan dev berikutnya",
    },
    answer: "a",
    explain: "Champion menjawab pertanyaan cara pakai dan meneruskan yang bukan cara pakai (error, permintaan baru) ke dev. Ia bukan pengganti dev atau pengawas.",
  },
  {
    id: "0034-03", lesson: "0034", topic: "kom-pelatihan-user", type: "mc",
    prompt: "Saat sales ragu mencari tanggal kirim, apa yang dilakukan dev di sesi training?",
    options: {
      a: "Mengambil HP-nya dan menekan tombol untuknya",
      b: "Meminta sales lain yang mengerjakan untuknya",
      c: "Melanjutkan materi supaya waktu tidak habis",
      d: "Menunjuk layar, lalu mencatat titik ragunya",
    },
    answer: "d",
    explain: "Yang menekan harus user, supaya ia yang belajar. Titik ragu adalah temuan: masuk panduan, dan kadang tanda tampilan perlu diperbaiki.",
  },
  {
    id: "0034-04", lesson: "0034", topic: "kom-champion-user", type: "mc",
    prompt: "Apa yang dibutuhkan champion supaya perannya <strong>tidak menjadi beban gratis</strong>?",
    options: {
      a: "Gelar khusus di dalam struktur organisasi perusahaan",
      b: "Waktu diakui owner dan akses lebih dulu",
      c: "Akses admin penuh ke semua data aplikasi",
      d: "Kewajiban menjawab pertanyaan di luar jam kerja",
    },
    answer: "b",
    explain: "Pak Hendra menyetujui ±1 jam per minggu, ada 15 menit per minggu dengan dev, dan champion tahu perubahan lebih dulu. Hak akses tetap least privilege (lesson 0029).",
  },
  {
    id: "0034-05", lesson: "0034", topic: "kom-pelatihan-user", type: "mc",
    prompt: "Seperti apa <strong>panduan singkat</strong> yang ditinggalkan setelah training?",
    options: {
      a: "Satu halaman per tugas, gambar layar bernomor",
      b: "Daftar lengkap semua menu dan pengaturan aplikasi",
      c: "Penjelasan teknis cara kerja aplikasi di server",
      d: "Rekaman layar dev saat demo di rapat",
    },
    answer: "a",
    explain: "Panduan berjudul tugas user (\"Kirim order dari HP\"), paling banyak enam langkah, satu baris \"kalau ragu\"; dicetak di gudang dan ada di grup WA.",
  },
  {
    id: "0034-06", lesson: "0034", topic: "kom-champion-user", type: "mc",
    prompt: "Minggu pertama, lima dari 23 pertanyaan soal tanggal kirim. Apa tindak lanjut yang tepat?",
    options: {
      a: "Mengulang training satu jam untuk semua sales",
      b: "Meminta Dodi menjawab saja setiap kali ditanya",
      c: "Menambah langkah di panduan dan memperbaiki tampilan",
      d: "Menganggap wajar karena sales memang belum terbiasa",
    },
    answer: "c",
    explain: "Pertanyaan berulang yang dicatat champion adalah data: panduan versi 2 menambah langkah tanggal kirim, dan pilihan tanggal dipindah ke atas isian harga.",
  },
  {
    id: "0034-oral-1", lesson: "0034", topic: "kom-pelatihan-user", type: "oral",
    prompt: "\"Pak Hendra: Sales saya itu banyak yang sudah umur, HP saja baru bisa WA. Aplikasimu nanti gimana caranya supaya benar-benar dipakai, bukan cuma bagus pas demo?\" (90 detik)",
    sample: "Saya tidak akan demo di ruang rapat, Pak. Saya latih per bagian, paling banyak tiga orang, tiga puluh menit setelah jam ramai, dan hanya tugas mereka: sales cuma kirim order dan cek stok. Mereka yang menekan sendiri, di HP masing-masing, pakai data latihan supaya tidak takut salah; saya cuma menunjuk. Setelah itu saya tinggalkan panduan satu halaman bergambar per tugas, dilaminasi di gudang dan ada di grup WA. Di tiap bagian ada satu orang tempat bertanya pertama, misalnya Dodi untuk sales karena dia sudah pakai waktu pilot; saya minta Bapak mengizinkan sekitar satu jam seminggu untuk itu. Minggu pertama saya catat semua pertanyaan; yang berulang saya perbaiki di panduan atau di tampilannya.",
    checklist: [
      "Menolak demo besar dan memilih sesi kecil per bagian",
      "Membatasi materi ke tugas bagian itu saja",
      "Membuat user mengerjakan sendiri di HP mereka, dengan data latihan",
      "Meninggalkan panduan singkat bergambar per tugas",
      "Menunjuk champion user per bagian dengan waktu yang diakui owner",
      "Mencatat pertanyaan setelah training untuk memperbaiki panduan atau tampilan",
    ],
  },
]);
