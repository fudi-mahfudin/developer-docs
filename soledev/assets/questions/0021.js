// Soal lesson 0021 (track Sole Dev, modul Keputusan teknis): stack membosankan yang sanggup dirawat sendiri, kartu stack,
// menghindari resume-driven development, dan managed service beserta trade-off-nya. Perusahaan fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "putus-stack-membosankan": "Keputusan teknis: stack membosankan dan resume-driven development",
  "putus-managed-service": "Keputusan teknis: managed service dan trade-off-nya",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0021-01", lesson: "0021", topic: "putus-stack-membosankan", type: "mc",
    prompt: "Apa arti <strong>resume-driven development</strong>?",
    options: {
      a: "Menulis kode sambil memperbarui CV setiap minggu",
      b: "Memilih teknologi demi CV dev, bukan masalahnya",
      c: "Melanjutkan kode lama yang ditinggalkan dev sebelumnya",
      d: "Memilih teknologi yang paling murah untuk owner",
    },
    answer: "b",
    explain: "Resume-driven development memilih teknologi karena menarik untuk karier developer. Untuk sepuluh pengguna dan satu developer, itu menambah hal yang bisa rusak tanpa manfaat bagi pengguna.",
  },
  {
    id: "0021-02", lesson: "0021", topic: "putus-managed-service", type: "mc",
    prompt: "Apa keuntungan utama <strong>managed service</strong> bagi sole developer?",
    options: {
      a: "Biaya bulanannya selalu paling murah di pasaran",
      b: "Backup tidak perlu diuji lagi oleh dev",
      c: "Aplikasi otomatis bebas dari semua bug kode",
      d: "Tambalan server tetap jalan walau dev sakit",
    },
    answer: "d",
    explain: "Penyedia merawat server: pembaruan sistem dan tambalan keamanan. Biaya bulanannya biasanya lebih mahal, dan backup tetap harus diuji dipulihkan.",
  },
  {
    id: "0021-03", lesson: "0021", topic: "putus-stack-membosankan", type: "mc",
    prompt: "Pertanyaan penguji mana yang paling tepat untuk memilih teknologi sebagai sole developer?",
    options: {
      a: "Bisakah saya memperbaikinya sendirian pukul tujuh pagi?",
      b: "Apakah teknologi ini sedang ramai dibicarakan developer?",
      c: "Apakah kompetitor memakai teknologi yang sama persis?",
      d: "Apakah teknologi ini menambah nilai CV saya?",
    },
    answer: "a",
    explain: "Sole developer tidak punya rekan untuk bergiliran. Teknologi yang dipilih harus bisa diperbaiki sendirian dan cepat, saat pengguna sedang menunggu.",
  },
  {
    id: "0021-04", lesson: "0021", topic: "putus-managed-service", type: "mc",
    prompt: "Dev CV Maju Bersama memakai database managed yang menyediakan backup otomatis. Apa yang <strong>tetap</strong> menjadi tugas dev?",
    options: {
      a: "Menambal sistem operasi server database setiap bulan",
      b: "Membeli server cadangan untuk berjaga di kantor",
      c: "Menguji bahwa backup itu benar-benar bisa dipulihkan",
      d: "Tidak ada, semua sudah ditangani oleh penyedianya",
    },
    answer: "c",
    explain: "Managed tidak berarti lepas tangan. Backup yang belum pernah diuji dipulihkan belum terbukti ada; akun layanan juga harus atas nama perusahaan.",
  },
  {
    id: "0021-05", lesson: "0021", topic: "putus-stack-membosankan", type: "mc",
    prompt: "Kenapa kartu stack CV Maju Bersama punya baris <strong>\"Tidak dipakai\"</strong>?",
    options: {
      a: "Supaya owner tahu teknologi yang tidak dikuasai dev",
      b: "Menghentikan godaan berulang dengan syarat tinjau ulang tertulis",
      c: "Supaya vendor tidak lagi menawarkan produk tambahan apa-apa",
      d: "Karena template kartu stack memang mewajibkan baris itu",
    },
    answer: "b",
    explain: "Saat ada saran baru (microservices, aplikasi native), dev menunjuk syarat tinjau ulang yang sudah ditulis, misalnya lebih dari ±50 pengguna atau cabang kedua, bukan berdebat dari nol.",
  },
  {
    id: "0021-06", lesson: "0021", topic: "putus-managed-service", type: "mc",
    prompt: "Pak Hendra: \"Server sewaan biasa lebih murah per bulan, kenapa pilih yang managed?\" Jawaban mana yang tepat?",
    options: {
      a: "\"Selisihnya lebih kecil daripada jam saya menambal server.\"",
      b: "\"Yang managed pasti lebih cepat untuk semua aplikasi.\"",
      c: "\"Semua perusahaan besar sekarang sudah memakai yang managed.\"",
      d: "\"Server sewaan biasa tidak bisa dipakai untuk web.\"",
    },
    answer: "a",
    explain: "Bandingkan selisih biaya bulanan dengan jam dev untuk tambalan, pembaruan, dan backup, termasuk saat dev sakit. Itu alasan dalam bahasa uang dan waktu.",
  },
  {
    id: "0021-oral-1", lesson: "0021", topic: "putus-stack-membosankan", type: "oral",
    prompt: "\"Pak Hendra: Keponakan saya bilang aplikasinya harus pakai microservices dan dibuat aplikasi Android, biar seperti startup. Kenapa kamu tidak mau?\" (90 detik)",
    sample: "Itu cocok untuk startup dengan banyak developer dan ribuan pengguna, Pak. Kita sepuluh orang dan developernya satu, jadi setiap bagian tambahan adalah satu hal lagi yang bisa rusak dan hanya saya yang memperbaikinya. Yang dibutuhkan Dodi adalah melihat stok bebas dan mengirim order dari HP, walaupun sinyal putus; web di browser HP bisa itu tanpa harus install dan update di HP enam sales. Saya pakai teknologi yang sudah saya kuasai dan banyak dikuasai developer lain di kota ini, jadi kalau saya sakit atau keluar ada yang bisa meneruskan. Servernya dirawat penyedia supaya tambalan keamanan tetap jalan. Kalau nanti pengguna jauh bertambah atau ada cabang kedua, kita tinjau ulang. Setelah pilot, kita tanya Dodi apakah ada yang kurang.",
    checklist: [
      "Tidak meremehkan saran, tetapi menjelaskan konteks yang berbeda (skala, jumlah developer)",
      "Kembali ke kebutuhan pengguna (stok bebas, order dari HP, sinyal)",
      "Menyebut biaya merawat setiap bagian tambahan untuk satu developer",
      "Menyebut kemudahan mencari penerus untuk teknologi yang dipilih",
      "Menyebut managed service atau siapa yang merawat server",
      "Menyebut syarat kapan pilihan ini ditinjau ulang",
    ],
  },
]);
