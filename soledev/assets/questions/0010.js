// Soal lesson 0010 (track Sole Dev, modul Menggali kebutuhan): prototype kertas, mockup, spreadsheet sebagai alat validasi;
// cara menguji sketsa sebelum kode. Perusahaan dan angka fiktif, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "gali-alat-sketsa": "Gali kebutuhan: memilih prototype kertas, mockup, atau spreadsheet",
  "gali-validasi-sebelum-kode": "Gali kebutuhan: menguji sketsa dengan pemakai sebelum kode",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0010-01", lesson: "0010", topic: "gali-alat-sketsa", type: "mc",
    prompt: "Dev ingin tahu isian apa saja yang dibutuhkan form order dan urutannya. Alat mana yang paling tepat?",
    options: {
      a: "Mockup rapi dengan logo dan warna kantor",
      b: "Aplikasi web sederhana yang sudah langsung dideploy",
      c: "Spreadsheet online yang dipakai sales selama sebulan",
      d: "Prototype kertas, satu lembar untuk tiap layar",
    },
    answer: "d",
    explain: "Prototype kertas menjawab pertanyaan alur dan isian dalam hitungan menit, dan bisa dicoret di tempat. Mockup rapi justru mengundang komentar soal warna.",
  },
  {
    id: "0010-02", lesson: "0010", topic: "gali-validasi-sebelum-kode", type: "mc",
    prompt: "Cara mana yang paling tepat untuk menguji sketsa form order dengan Dodi?",
    options: {
      a: "Tanya \"Bagus, kan?\" setelah menjelaskan setiap isian",
      b: "Beri tugas order nyata, amati tanpa membantu",
      c: "Kirim gambar ke grup WA, tunggu komentar",
      d: "Minta Pak Hendra menilai atas nama sales",
    },
    answer: "b",
    explain: "Tugas dari kejadian nyata memperlihatkan perilaku (berhenti di daftar pelanggan), bukan pendapat sopan. Pengujinya pemakai sebenarnya, bukan owner.",
  },
  {
    id: "0010-03", lesson: "0010", topic: "gali-alat-sketsa", type: "mc",
    prompt: "Dev ingin tahu apakah sales <strong>benar-benar memakai</strong> form order selama seminggu. Alat mana yang tepat?",
    options: {
      a: "Spreadsheet online dengan daftar pilihan dan rumus",
      b: "Prototype kertas yang dibawa ke lokasi proyek",
      c: "Mockup layar yang dikirim ke email owner",
      d: "Dokumen spesifikasi lengkap untuk dibaca para sales",
    },
    answer: "a",
    explain: "Kebiasaan sehari-hari hanya terlihat kalau alatnya dipakai sungguhan. Spreadsheet bisa dipakai seminggu dan menghasilkan angka (37 dari 41 order).",
  },
  {
    id: "0010-04", lesson: "0010", topic: "gali-validasi-sebelum-kode", type: "mc",
    prompt: "Saat menguji kertas, Dodi bingung di bagian pilih pelanggan. Apa yang sebaiknya dev lakukan?",
    options: {
      a: "Menjelaskan cara memakainya sampai Dodi benar-benar paham",
      b: "Mengabaikannya karena Dodi nanti juga akan terbiasa",
      c: "Mencatat, tanya caranya sekarang, ubah di tempat",
      d: "Meminta sales lain yang lebih paham teknologi",
    },
    answer: "c",
    explain: "Penjelasan dev tidak ikut terpasang di aplikasi. Catat di mana ia bingung, tanyakan cara yang sudah ia pakai (ketik tiga huruf), ubah kertasnya, dan uji lagi.",
  },
  {
    id: "0010-05", lesson: "0010", topic: "gali-alat-sketsa", type: "mc",
    prompt: "Uji coba spreadsheet seminggu ternyata menyelesaikan masalah satuan dan harga. Bagaimana sebaiknya hasil ini dipandang?",
    options: {
      a: "Gagal, karena belum ada aplikasi yang dibangun",
      b: "Kemungkinan solusi termurah yang bisa dirawat sendiri",
      c: "Sia-sia, karena spreadsheet itu akan dibuang juga",
      d: "Tanda bahwa sales tidak butuh dev lagi",
    },
    answer: "b",
    explain: "Validasi kadang berakhir dengan spreadsheet yang dirapikan sebagai solusi. Itu sesuai prinsip inti: solusi termurah yang menyelesaikan masalah dan sanggup dirawat sendiri.",
  },
  {
    id: "0010-06", lesson: "0010", topic: "gali-validasi-sebelum-kode", type: "mc",
    prompt: "Kenapa validasi sebelum kode sangat penting untuk <strong>sole developer</strong>?",
    options: {
      a: "Karena owner selalu meminta bukti tertulis",
      b: "Karena menulis kode dilarang sebelum kontrak",
      c: "Karena staf tidak bisa membaca kode",
      d: "Karena setiap salah paham dibayar sendiri",
    },
    answer: "d",
    explain: "Tanpa QA atau desainer, setiap salah paham yang lolos ke kode dibayar sole developer sendiri: membangun, membongkar, membangun lagi, sambil merawat sistem lain.",
  },
  {
    id: "0010-oral-1", lesson: "0010", topic: "gali-validasi-sebelum-kode", type: "oral",
    prompt: "\"Pak Hendra: Kenapa harus pakai kertas dan Excel dulu? Langsung bikin aplikasinya saja, biar cepat.\" (60 detik)",
    sample: "Justru supaya cepat, Pak. Kalau saya langsung bikin aplikasinya lalu ternyata Dodi tidak bisa memakainya di proyek, saya harus membongkar dan membangun ulang, dan itu bisa makan berminggu-minggu. Dengan kertas, kesalahan seperti itu ketahuan dalam satu pagi: kemarin saja ketahuan Dodi butuh tanggal kirim dan cara cepat mencari pelanggan. Lalu seminggu pakai spreadsheet untuk membuktikan sales benar-benar memakainya dan satuan tidak salah lagi. Biayanya hampir nol. Setelah itu saya bawa hasilnya ke Bapak, dan kalau spreadsheet ternyata sudah cukup, Bapak malah hemat.",
    checklist: [
      "Menghormati keinginan owner untuk cepat, tanpa membantah",
      "Menjelaskan biaya salah paham yang lolos ke kode dalam waktu",
      "Memberi contoh konkret temuan dari sketsa (tanggal kirim, cari pelanggan)",
      "Menyebut alat yang sesuai pertanyaan (kertas untuk alur, spreadsheet untuk pemakaian)",
      "Menyebut bahwa pengujian dilakukan oleh pemakai sebenarnya",
      "Menjanjikan hasil terukur dan membuka kemungkinan solusi termurah",
    ],
  },
]);
