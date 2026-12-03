// Soal lesson 0033 (track Sole Dev, modul Komunikasi berkelanjutan): update mingguan lima baris untuk owner non-teknis
// (status, selesai minggu ini, minggu depan, butuh dari Bapak, risiko) dan kabar buruk lebih awal (dampak, pilihan, saran,
// keputusan yang dibutuhkan; lawan status semangka). Perusahaan dan kejadian fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "kom-update-mingguan": "Komunikasi berkelanjutan: update mingguan untuk owner non-teknis",
  "kom-kabar-buruk": "Komunikasi berkelanjutan: menyampaikan kabar buruk lebih awal",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0033-01", lesson: "0033", topic: "kom-update-mingguan", type: "mc",
    prompt: "Apa yang ditaruh di <strong>baris pertama</strong> update mingguan untuk Pak Hendra?",
    options: {
      a: "Daftar pekerjaan teknis yang sedang dikerjakan",
      b: "Status jujur dan perkiraan tanggal selesai",
      c: "Ucapan terima kasih atas kesabaran Bapak",
      d: "Persentase kode yang sudah selesai ditulis",
    },
    answer: "b",
    explain: "Kalau Pak Hendra hanya membaca satu baris, ia tetap tahu keadaannya: Sesuai jadwal, Bergeser, atau Terhambat, dengan perkiraan selesai.",
  },
  {
    id: "0033-02", lesson: "0033", topic: "kom-kabar-buruk", type: "mc",
    prompt: "Selasa minggu 3, dev tahu titipan bertahap menambah ±1 minggu. <strong>Kapan</strong> Pak Hendra dikabari?",
    options: {
      a: "Di update Jumat, supaya tetap satu pesan",
      b: "Setelah dev yakin tidak bisa mengejar sendiri",
      c: "Menjelang tanggal pilot, kalau memang masih terlambat",
      d: "Hari itu juga, dengan pilihan dan saran",
    },
    answer: "d",
    explain: "Kabar buruk yang datang awal masih membawa pilihan. Menunggu Jumat atau tenggat menghabiskan waktu yang bisa dipakai owner untuk memutuskan.",
  },
  {
    id: "0033-03", lesson: "0033", topic: "kom-update-mingguan", type: "mc",
    prompt: "Mana isi baris <strong>Selesai minggu ini</strong> yang paling berguna bagi owner?",
    options: {
      a: "Dodi sudah bisa kirim order contoh dari HP",
      b: "Backend order sudah delapan puluh persen selesai dikerjakan",
      c: "Schema database dan endpoint order sudah dibuat semua",
      d: "Saya sudah bekerja keras empat hari minggu ini",
    },
    answer: "a",
    explain: "Selesai berarti bisa dicoba orang, ditulis dengan nama orangnya dan istilah glosarium bersama. Persen pekerjaan dan istilah teknis tidak bisa dicek owner.",
  },
  {
    id: "0033-04", lesson: "0033", topic: "kom-kabar-buruk", type: "mc",
    prompt: "Apa yang dimaksud <strong>status semangka</strong>?",
    options: {
      a: "Status yang ditulis dengan warna hijau kuning merah",
      b: "Laporan yang terlalu panjang sehingga tidak pernah dibaca",
      c: "Setiap minggu dilaporkan aman, padahal sebenarnya sudah terlambat",
      d: "Update yang dikirim bergantian lewat WA dan email",
    },
    answer: "c",
    explain: "Hijau di luar, merah di dalam. Masalahnya ketahuan di minggu terakhir, saat owner sudah tidak punya pilihan.",
  },
  {
    id: "0033-05", lesson: "0033", topic: "kom-update-mingguan", type: "mc",
    prompt: "Kenapa update mingguan punya baris <strong>Butuh dari Bapak</strong> dengan batas waktu?",
    options: {
      a: "Supaya Pak Hendra merasa dilibatkan dalam semua hal",
      b: "Supaya tanggung jawab keterlambatan berpindah ke Pak Hendra",
      c: "Supaya update terlihat lengkap walaupun isinya sangat sedikit",
      d: "Supaya keputusan yang menahan pekerjaan tidak sampai terlupa",
    },
    answer: "d",
    explain: "Pekerjaan sole dev sering tertahan menunggu keputusan owner (misalnya memilih sales pilot). Baris ini membuatnya terlihat, dengan tenggat; tulis 'tidak ada' kalau memang tidak ada.",
  },
  {
    id: "0033-06", lesson: "0033", topic: "kom-kabar-buruk", type: "mc",
    prompt: "Pesan kabar buruk dev berisi dua pilihan. Kenapa dev juga menulis <strong>saran saya</strong>?",
    options: {
      a: "Supaya Pak Hendra wajib menyetujui pilihan dev",
      b: "Owner membayar dev untuk berpendapat, bukan melapor",
      c: "Supaya pesannya terlihat lebih panjang dan serius",
      d: "Karena pilihan lain sebenarnya hanya sebagai formalitas",
    },
    answer: "b",
    explain: "Pak Hendra tetap yang memutuskan, tetapi saran dengan alasan (titipan memengaruhi stok bebas) membantunya memilih cepat.",
  },
  {
    id: "0033-oral-1", lesson: "0033", topic: "kom-kabar-buruk", type: "oral",
    prompt: "\"Pak Hendra: Dev sebelumnya selalu bilang aman, aman, terus tiba-tiba mundur dua bulan. Kamu gimana? Kalau proyeknya telat, saya tahunya kapan dan dari mana?\" (90 detik)",
    sample: "Bapak akan dapat pesan dari saya setiap Jumat jam tiga, bentuknya sama: baris pertama statusnya, sesuai jadwal, bergeser, atau terhambat, dengan perkiraan selesai. Lalu apa yang sudah bisa dicoba orang minggu ini, misalnya Dodi sudah bisa kirim order dari HP, apa minggu depan, apa yang saya butuhkan dari Bapak dan kapan, dan risikonya. Kalau di tengah minggu saya tahu ada yang menggeser jadwal, saya tidak menunggu Jumat; hari itu juga saya telepon dan kirim WA: apa yang terjadi, mundur berapa, dua pilihan dengan akibatnya, saran saya, dan kapan saya butuh keputusan Bapak. Jadi kalau telat, Bapak tahu dari saya, saat masih ada pilihan, bukan dari tenggat yang lewat.",
    checklist: [
      "Menjanjikan update di hari dan jam yang tetap",
      "Menaruh status jujur dengan perkiraan selesai di baris pertama",
      "Melaporkan yang sudah bisa dicoba orang, bukan persen pekerjaan",
      "Menyebut baris permintaan keputusan dengan batas waktu",
      "Berjanji menyampaikan kabar buruk hari itu juga, tidak menunggu",
      "Membawa pilihan dan saran saat kabarnya buruk",
    ],
  },
]);
