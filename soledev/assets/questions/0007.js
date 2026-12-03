// Soal lesson 0007 (track Sole Dev, modul Menggali kebutuhan): shadowing, mencatat workaround, mengumpulkan contoh data
// asli dengan izin dan menjaga data pelanggan. Perusahaan dan angka fiktif, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "gali-shadowing": "Gali kebutuhan: shadowing dan mencatat workaround",
  "gali-data-asli": "Gali kebutuhan: mengumpulkan contoh data asli",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0007-01", lesson: "0007", topic: "gali-shadowing", type: "mc",
    prompt: "Kenapa shadowing menemukan hal yang tidak muncul di wawancara?",
    options: {
      a: "Karena staf lebih jujur kalau diawasi atasan",
      b: "Karena kebiasaan rutin tidak terasa sebagai informasi",
      c: "Karena wawancara di gudang selalu terlalu bising",
      d: "Karena developer bisa langsung memperbaiki di tempat",
    },
    answer: "b",
    explain: "Orang hanya menceritakan hal yang mereka anggap penting. Kebiasaan yang dilakukan ratusan kali (\"aman 70\", kertas TITIPAN) baru terlihat kalau Anda ada di sana.",
  },
  {
    id: "0007-02", lesson: "0007", topic: "gali-data-asli", type: "mc",
    prompt: "Kenapa desain form order sebaiknya diuji dengan contoh data asli, bukan data karangan?",
    options: {
      a: "Data asli memperlihatkan cara orang benar-benar menulis",
      b: "Data karangan dilarang dipakai oleh aturan perusahaan",
      c: "Data asli selalu lebih rapi daripada karangan",
      d: "Data karangan membuat aplikasi berjalan lebih lambat",
    },
    answer: "a",
    explain: "Data karangan selalu rapi. Data asli memperlihatkan satuan yang ditulis lima cara dan nama barang yang disingkat, hal yang harus ditangani desain sejak awal.",
  },
  {
    id: "0007-03", lesson: "0007", topic: "gali-shadowing", type: "mc",
    prompt: "Bu Rina sedang melayani telepon admin order. Kapan dev sebaiknya bertanya soal jawaban \"aman 70\"?",
    options: {
      a: "Langsung saat itu juga, sebelum dev lupa",
      b: "Lewat WA ke Pak Hendra setelah selesai",
      c: "Tidak perlu, karena itu urusan admin order",
      d: "Di jeda, setelah Bu Rina selesai melayani",
    },
    answer: "d",
    explain: "Pertanyaan di tengah pekerjaan mengubah cara orang bekerja. Simpan pertanyaan untuk jeda, misalnya setelah truk berangkat.",
  },
  {
    id: "0007-04", lesson: "0007", topic: "gali-data-asli", type: "mc",
    prompt: "Dev ingin menyalin satu minggu pesan order di grup WA. Mana cara yang tepat?",
    options: {
      a: "Ekspor semua chat grup diam-diam supaya lengkap",
      b: "Minta staf mengetik ulang contohnya dengan rapi",
      c: "Minta izin, ambil secukupnya, samarkan data pelanggan",
      d: "Pakai screenshot saja tanpa perlu meminta izin",
    },
    answer: "c",
    explain: "Data asli sering memuat data pribadi pelanggan. Minta izin pemiliknya, ambil secukupnya, tutup nama dan nomor, simpan di tempat terbatas. Ketikan ulang bukan lagi data asli.",
  },
  {
    id: "0007-05", lesson: "0007", topic: "gali-shadowing", type: "mc",
    prompt: "Dev melihat kertas tempel \"TITIPAN – sudah lunas\" di palet semen. Bagaimana sebaiknya workaround ini diperlakukan?",
    options: {
      a: "Sebagai aturan bisnis yang belum tertulis, dicatat",
      b: "Sebagai bukti Bu Rina kurang teliti mencatat",
      c: "Sebagai kebiasaan buruk yang harus segera dilarang",
      d: "Sebagai hal kecil yang tidak perlu dicatat",
    },
    answer: "a",
    explain: "Workaround menyimpan aturan bisnis: ada stok yang sudah dimiliki pelanggan. Sistem yang menghapusnya tanpa menggantinya membuat janji stok makin salah.",
  },
  {
    id: "0007-06", lesson: "0007", topic: "gali-data-asli", type: "mc",
    prompt: "Dari satu minggu pesan WA, satuan semen ditulis lima cara (\"sak\", \"zak\", \"sack\", \"dus\", \"bks\"). Apa implikasinya untuk desain?",
    options: {
      a: "Staf perlu dilatih mengetik satuan dengan benar",
      b: "Satuan sebaiknya dipilih dari daftar, bukan diketik",
      c: "Kolom satuan sebaiknya dihapus dari form order",
      d: "Semua pesan WA perlu diperiksa ulang owner",
    },
    answer: "b",
    explain: "Contoh data asli menguji desain sebelum desain dibuat. Lima cara menulis \"sak\" adalah alasan kuat bahwa satuan harus dipilih dari pilihan tetap.",
  },
  {
    id: "0007-oral-1", lesson: "0007", topic: "gali-shadowing", type: "oral",
    prompt: "\"Bu Rina: Saya sibuk, Mas. Tanya saja apa yang perlu, tidak usah lama-lama di gudang.\" (60 detik)",
    sample: "Saya mengerti, Bu, pagi memang paling ramai. Justru karena itu saya ingin melihat langsung, karena banyak hal yang tidak kelihatan kalau cuma ditanya. Saya tidak akan mengganggu: saya ikut satu jam besok pagi, Ibu kerja seperti biasa, saya hanya mencatat. Pertanyaannya saya simpan untuk jeda setelah truk berangkat. Kalau boleh, saya juga foto buku catatan keluar minggu ini dan beberapa surat jalan; nama dan nomor pelanggannya saya tutup. Saya tidak sedang menilai cara kerja Ibu, saya mau memastikan sistem nanti tidak membuang cara yang sudah jalan.",
    checklist: [
      "Menghargai kesibukan persona tanpa memaksa",
      "Menjelaskan kenapa melihat langsung berbeda dengan ditanya",
      "Mengusulkan sesi singkat di waktu yang paling relevan (pagi sibuk)",
      "Berjanji tidak mengganggu dan menyimpan pertanyaan untuk jeda",
      "Meminta contoh data asli dengan izin dan menjaga data pelanggan",
      "Meyakinkan bahwa Anda tidak menilai atau menyalahkan cara kerjanya",
    ],
  },
]);
