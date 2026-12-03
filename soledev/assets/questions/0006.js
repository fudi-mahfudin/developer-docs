// Soal lesson 0006 (track Sole Dev, modul Menggali kebutuhan): 5 whys, gejala vs akar masalah, kapan berhenti bertanya.
// Perusahaan dan angka fiktif, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "gali-5-whys": "Gali kebutuhan: 5 whys dari satu kejadian nyata",
  "gali-gejala-vs-akar": "Gali kebutuhan: gejala vs akar masalah, kapan berhenti bertanya",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0006-01", lesson: "0006", topic: "gali-5-whys", type: "mc",
    prompt: "Dari mana sebaiknya rantai 5 whys dimulai?",
    options: {
      a: "Dari keluhan umum seperti \"stok sering salah\"",
      b: "Dari solusi yang sudah diminta oleh owner",
      c: "Dari daftar fitur aplikasi milik toko kompetitor",
      d: "Dari satu kejadian nyata yang bisa dicek",
    },
    answer: "d",
    explain: "Kejadian nyata (\"Senin, 120 di Excel, 85 di gudang\") membuat setiap \"kenapa\" dijawab dengan fakta yang bisa dicek, bukan kesan umum atau tebakan.",
  },
  {
    id: "0006-02", lesson: "0006", topic: "gali-gejala-vs-akar", type: "mc",
    prompt: "Uji mana yang membedakan gejala dari akar masalah?",
    options: {
      a: "Kalau hal ini hilang, apakah keluhannya ikut berhenti?",
      b: "Apakah hal ini paling sering dikeluhkan oleh staf?",
      c: "Apakah owner yang pertama kali menyebut hal ini?",
      d: "Apakah hal ini bisa diselesaikan dengan aplikasi baru?",
    },
    answer: "a",
    explain: "Akar adalah sebab yang, kalau dihilangkan, menghentikan gejala. Seberapa sering dikeluhkan atau siapa yang menyebut tidak menentukan apakah itu akar.",
  },
  {
    id: "0006-03", lesson: "0006", topic: "gali-5-whys", type: "mc",
    prompt: "Kenapa dev di contoh lesson mengganti \"Kenapa?\" dengan \"Biasanya apa yang membuat…?\"",
    options: {
      a: "Supaya percakapannya terdengar lebih teknis lagi",
      b: "Supaya tidak terdengar seperti menyalahkan persona",
      c: "Supaya jawabannya bisa lebih panjang lagi",
      d: "Supaya persona cepat menyebut fitur aplikasi",
    },
    answer: "b",
    explain: "\"Kenapa?\" berulang terdengar seperti interogasi dan membuat persona defensif. Kalimat ramah menanyakan hal yang sama tanpa menuduh.",
  },
  {
    id: "0006-04", lesson: "0006", topic: "gali-gejala-vs-akar", type: "mc",
    prompt: "Rantai 5 whys sampai di \"karena Bu Rina ceroboh\". Apa langkah yang tepat?",
    options: {
      a: "Berhenti di situ, karena akar masalahnya sudah ditemukan",
      b: "Usulkan sistem yang mencatat siapa yang salah input",
      c: "Tanya apa yang membuat orang teliti tetap salah",
      d: "Minta Pak Hendra memberi teguran kepada Bu Rina",
    },
    answer: "c",
    explain: "Menyalahkan orang menutup pertanyaan; orang teliti di proses yang sama akan membuat kesalahan yang sama. Pertanyaan dalam bentuk lain membawa rantai kembali ke proses.",
  },
  {
    id: "0006-05", lesson: "0006", topic: "gali-5-whys", type: "mc",
    prompt: "Rantai bercabang: selisih stok juga disebabkan barang titipan yang sudah dibayar tetapi belum diambil. Apa yang sebaiknya dilakukan?",
    options: {
      a: "Ikuti cabang kejadian ini, catat cabang lain",
      b: "Hentikan wawancara karena masalahnya terlalu rumit sekarang",
      c: "Abaikan cabang kedua karena tidak disebut owner",
      d: "Kejar kedua cabang sekaligus sampai persona kelelahan",
    },
    answer: "a",
    explain: "Rantai bisa bercabang. Fokus pada cabang yang menjelaskan kejadian yang sedang dibahas, dan catat cabang lain untuk diperiksa nanti (misalnya saat observasi).",
  },
  {
    id: "0006-06", lesson: "0006", topic: "gali-gejala-vs-akar", type: "mc",
    prompt: "Kapan dev boleh berhenti bertanya \"kenapa\"?",
    options: {
      a: "Tepat setelah lima kali, sesuai nama tekniknya",
      b: "Saat persona menyebut fitur yang mereka inginkan",
      c: "Saat jawabannya menyangkut hal di luar kendali",
      d: "Saat jawabannya bisa diubah dan menghentikan gejala",
    },
    answer: "d",
    explain: "Dua syarat berhenti: bisa diubah perusahaan, dan kalau diubah gejalanya berhenti. Angka lima hanya patokan; hal di luar kendali (sinyal) adalah batasan, bukan akar.",
  },
  {
    id: "0006-oral-1", lesson: "0006", topic: "gali-gejala-vs-akar", type: "oral",
    prompt: "\"Pak Hendra: Masalahnya jelas, staf gudang ceroboh. Bikin saja sistem yang bisa mengawasi mereka.\" (60 detik)",
    sample: "Bisa jadi, Pak. Sebelum saya bikin sistem pengawasnya, boleh saya pastikan dulu dari satu kejadian? Kapan terakhir stoknya salah, dan berapa selisihnya? Dari kejadian itu saya mau tahu apa yang membuat pencatatannya meleset: apakah barang keluar bisa langsung dicatat saat itu, atau harus menunggu? Kalau orang yang paling teliti di posisi itu pun bisa salah, berarti yang perlu dibereskan caranya, bukan orangnya, dan itu biasanya jauh lebih murah. Saya akan tanya dan lihat langsung di gudang, lalu saya laporkan ke Bapak apa sebabnya dan apa yang bisa diubah.",
    checklist: [
      "Tidak langsung menyanggupi sistem pengawas atau menyetujui bahwa orangnya yang salah",
      "Tidak membantah owner secara frontal",
      "Meminta satu kejadian nyata sebagai titik awal",
      "Menanyakan sebab berlapis (apa yang membuat pencatatan meleset)",
      "Menggeser fokus dari orang ke proses (\"orang teliti pun bisa salah\")",
      "Menjanjikan laporan akar masalah yang bisa diubah sebelum memilih solusi",
    ],
  },
]);
