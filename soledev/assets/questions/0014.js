// Soal lesson 0014 (track Sole Dev, modul Scope & estimasi): MVP sebagai irisan tipis satu alur end-to-end dan cara
// memotong scope tanpa memutus alur. Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "scope-mvp-irisan": "Scope: MVP sebagai irisan satu alur end-to-end",
  "scope-memotong-scope": "Scope: menipiskan irisan tanpa memutus alur",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0014-01", lesson: "0014", topic: "scope-mvp-irisan", type: "mc",
    prompt: "Mana yang paling tepat disebut <strong>MVP</strong> untuk CV Maju Bersama?",
    options: {
      a: "Modul stok, order, dan invoice yang masing-masing setengah jadi",
      b: "Modul stok yang lengkap dulu, modul lain menyusul belakangan",
      c: "Desain semua layar aplikasi yang disetujui owner sebelum coding",
      d: "Sales pilot kirim order, stok turun, gudang catat muat",
    },
    answer: "d",
    explain: "MVP di track ini adalah irisan tipis satu alur end-to-end yang dipakai orang sungguhan dan menyerang masalah utama. Modul setengah jadi atau satu modul lengkap belum bisa dipakai untuk alur nyata.",
  },
  {
    id: "0014-02", lesson: "0014", topic: "scope-memotong-scope", type: "mc",
    prompt: "Irisan pertama masih terlalu besar. Cara memotong mana yang <strong>merusak</strong> irisan?",
    options: {
      a: "Membuang pencatatan muat oleh gudang sampai versi yang berikutnya",
      b: "Pilot dengan dua sales saja dulu, bukan enam sales",
      c: "Mulai dengan 30 barang paling laku dari data WA",
      d: "Daftar pelanggan dimasukkan sekali secara manual dari file Excel",
    },
    answer: "a",
    explain: "Membuang satu langkah alur memutus irisan: stok bebas tidak lagi benar tanpa pencatatan muat. Menipiskan lebar (user, barang, langkah manual di belakang) tetap menjaga alurnya utuh.",
  },
  {
    id: "0014-03", lesson: "0014", topic: "scope-mvp-irisan", type: "mc",
    prompt: "Kenapa irisan end-to-end <strong>sangat penting bagi sole developer</strong>?",
    options: {
      a: "Karena owner biasanya tidak peduli pada urutan pembangunan aplikasi",
      b: "Kalau waktu habis, tetap ada satu alur yang berguna",
      c: "Karena irisan membuat kode tidak perlu dites sama sekali",
      d: "Karena cara itu membuat estimasinya selalu jauh lebih kecil",
    },
    answer: "b",
    explain: "Prioritas berubah, dev bisa sakit atau dipindah. Semua modul setengah jadi adalah utang; satu irisan yang jalan adalah aset yang tetap dipakai.",
  },
  {
    id: "0014-04", lesson: "0014", topic: "scope-memotong-scope", type: "mc",
    prompt: "Versi sederhana mana dari K7 (bisa diisi tanpa sinyal) yang cocok untuk irisan pertama?",
    options: {
      a: "Sinkronisasi offline penuh untuk semua data stok di HP",
      b: "K7 dibuang seluruhnya karena sinyal bukan urusan aplikasi kita",
      c: "Isian tidak hilang saat sinyal putus, bisa dikirim ulang",
      d: "Sales diminta pindah ke lokasi bersinyal sebelum mengisi order",
    },
    answer: "c",
    explain: "Menipiskan kebutuhan berarti memilih versi sederhana yang tetap menyelesaikan masalahnya: order tidak hilang dan bisa dikirim saat sinyal kembali. Sinkronisasi penuh bisa menyusul.",
  },
  {
    id: "0014-05", lesson: "0014", topic: "scope-mvp-irisan", type: "mc",
    prompt: "Di minggu keenam, laporan mana yang paling meyakinkan untuk Pak Hendra?",
    options: {
      a: "\"Dua sales pilot memakai, belum ada janji barang kosong.\"",
      b: "\"Modul stok 60%, order 50%, dan invoice sudah 40%.\"",
      c: "\"Arsitekturnya sudah siap untuk ribuan pengguna sekaligus nanti, Pak.\"",
      d: "\"Desain database sudah selesai dan sudah saya review sendiri.\"",
    },
    answer: "a",
    explain: "Owner bisa memeriksa siapa yang sudah memakai dan masalah apa yang berkurang. Persentase modul dan arsitektur tidak bisa ia periksa dan tidak menunjukkan masalah yang selesai.",
  },
  {
    id: "0014-06", lesson: "0014", topic: "scope-memotong-scope", type: "mc",
    prompt: "Pak Hendra bertanya soal piutang, yang tidak masuk irisan pertama. Respons mana yang tepat?",
    options: {
      a: "\"Piutang tidak penting dibanding stok, Pak, jadi dibatalkan.\"",
      b: "\"Baik, Pak, saya selipkan saja ke irisan pertama.\"",
      c: "\"Nanti saja kita pikirkan setelah semuanya selesai, Pak.\"",
      d: "\"Tidak masuk irisan pertama; urutannya diputuskan minggu ini.\"",
    },
    answer: "d",
    explain: "Yang ditinggal disebut terang-terangan dan dibawa ke prioritisasi bersama owner. Membatalkan sepihak atau menyelipkan diam-diam sama-sama merusak scope dan kepercayaan.",
  },
  {
    id: "0014-oral-1", lesson: "0014", topic: "scope-mvp-irisan", type: "oral",
    prompt: "\"Pak Hendra: Saya mau aplikasinya langsung lengkap: stok, order, invoice, piutang. Kenapa harus sedikit-sedikit?\" (90 detik)",
    sample: "Bapak tetap akan mendapat semuanya, Pak; yang saya usulkan adalah urutannya. Kalau saya bangun semua modul sekaligus, bulan depan semuanya setengah jadi dan belum ada satu order pun yang lewat sistem. Saya usulkan yang pertama satu alur utuh: Dodi dan satu sales mengirim order, stok bebas langsung terlihat, Bu Rina mencatat saat muat, dan Bu Sari menerima order yang rapi. Itu langsung menyerang masalah terbesar, janji barang kosong. Mulai dengan 30 barang paling laku yang mencakup sekitar 80% order. Kalau ada yang salah dari pemahaman saya, ketahuannya di dua orang, bukan seluruh kantor. Invoice dan piutang tidak hilang; urutannya kita putuskan bersama minggu ini.",
    checklist: [
      "Tidak menolak keinginan owner, tetapi membahas urutan",
      "Membandingkan semua modul setengah jadi dengan satu alur yang dipakai",
      "Menyebut irisan yang end-to-end melewati beberapa persona",
      "Mengaitkan irisan ke masalah terbesar (janji barang kosong)",
      "Menjelaskan cara menipiskan (sedikit sales, 30 barang) dan alasannya (risiko)",
      "Menyebut bahwa yang ditinggal akan diputuskan urutannya bersama owner",
    ],
  },
]);
