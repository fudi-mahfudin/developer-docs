// Soal lesson 0003 (track Sole Dev, modul Peran sole dev): format ronde role-play, rubrik, kesalahan umum, dan menjawab
// "ceritakan saat…" dengan pendekatan berbasis skenario tanpa STAR. Praktik, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "peran-format-ronde": "Peran: format ronde role-play, rubrik, dan kesalahan umum",
  "peran-ceritakan-saat": "Peran: menjawab \"ceritakan saat…\" berbasis skenario tanpa STAR",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0003-01", lesson: "0003", topic: "peran-format-ronde", type: "mc",
    prompt: "Dalam ronde role-play 45 menit, babak mana yang mendapat porsi waktu <strong>terbesar</strong>?",
    options: {
      a: "Solusi dan risiko",
      b: "Scope dan estimasi",
      c: "Pembuka dan perkenalan",
      d: "Menggali kebutuhan user",
    },
    answer: "d",
    explain: "Gali kebutuhan ±20 dari 45 menit. Kandidat yang bicara solusi di menit ketiga kehilangan babak dengan bobot terbesar.",
  },
  {
    id: "0003-02", lesson: "0003", topic: "peran-ceritakan-saat", type: "mc",
    prompt: "Interviewer: \"Ceritakan saat Anda harus menolak permintaan user.\" Anda belum pernah persis mengalaminya. Pembuka mana yang paling tepat?",
    options: {
      a: "\"Di tim sebelumnya PM yang memutuskan, jadi ini pendekatan saya…\"",
      b: "\"Pada dasarnya saya selalu berusaha berkomunikasi baik dengan semua user…\"",
      c: "\"Pernah sekali, di proyek besar yang tidak bisa saya sebutkan…\"",
      d: "\"Situation-nya begini, lalu task saya adalah menolak permintaan user itu…\"",
    },
    answer: "a",
    explain: "Jujur soal konteks dalam satu kalimat, lalu \"pendekatan saya…\" dengan skenario CV Maju Bersama. Jawaban umum tidak bisa dinilai, dan cerita yang dikarang runtuh saat ditanya detail.",
  },
  {
    id: "0003-03", lesson: "0003", topic: "peran-format-ronde", type: "mc",
    prompt: "Kandidat bertanya dua puluh pertanyaan beruntun ke Pak Hendra tanpa pernah merangkum. Kesalahan umum mana ini?",
    options: {
      a: "Langsung ke solusi",
      b: "Memakai jargon teknis",
      c: "Interogasi tanpa playback",
      d: "Menjanjikan semua fitur",
    },
    answer: "c",
    explain: "Tanpa \"jadi yang saya tangkap…\", persona merasa diperiksa, bukan didengar, dan interviewer tidak melihat Anda memegang kendali percakapan.",
  },
  {
    id: "0003-04", lesson: "0003", topic: "peran-ceritakan-saat", type: "mc",
    prompt: "Kenapa track ini menjawab \"ceritakan saat…\" dengan skenario, <strong>tanpa STAR</strong>?",
    options: {
      a: "Karena STAR dilarang dipakai di semua interview perusahaan",
      b: "Karena skenario menunjukkan cara berpikir yang bisa diuji",
      c: "Karena interviewer non-teknis tidak suka cerita yang panjang",
      d: "Karena pengalaman kerja sebelumnya tidak pernah ditanyakan sama",
    },
    answer: "b",
    explain: "Pengalaman Anda mungkin belum persis sama dengan posisi sole developer. Skenario menjelaskan cara berpikir; saat interviewer bertanya \"kalau Dodi menolak?\", Anda tetap bisa menjawab.",
  },
  {
    id: "0003-05", lesson: "0003", topic: "peran-format-ronde", type: "mc",
    prompt: "Menurut rubrik, mana <strong>sinyal kuat</strong> di dimensi \"scope dan trade-off\"?",
    options: {
      a: "Estimasi satu angka pasti supaya owner tenang",
      b: "Menyanggupi semua fitur yang disebut oleh persona",
      c: "Stack favorit yang sudah dikuasai dengan baik",
      d: "Irisan pertama kecil, sebut yang tidak termasuk",
    },
    answer: "d",
    explain: "Scope yang kuat berupa irisan pertama yang kecil dan menyebut apa yang tidak termasuk. Satu angka pasti dan menyanggupi semua masuk sinyal lemah.",
  },
  {
    id: "0003-06", lesson: "0003", topic: "peran-ceritakan-saat", type: "mc",
    prompt: "Bagian mana yang <strong>menutup</strong> jawaban \"pendekatan saya…\" yang baik?",
    options: {
      a: "Daftar teknologi yang akan dipakai untuk solusinya",
      b: "Permintaan maaf karena belum punya pengalaman serupa",
      c: "Cara tahu berhasil yang bisa dilihat, diukur",
      d: "Ringkasan ulang semua pertanyaan dari interviewer tadi",
    },
    answer: "c",
    explain: "Pola: jujur soal konteks, \"pendekatan saya…\" dengan skenario, langkah berurutan, lalu cara tahu berhasil (misalnya sengketa penerimaan barang tercatat dengan foto).",
  },
  {
    id: "0003-oral-1", lesson: "0003", topic: "peran-ceritakan-saat", type: "oral",
    prompt: "\"Pak Hendra: Ceritakan saat kamu harus menghadapi user yang minta perubahan mendadak di tengah pengerjaan.\" (90 detik)",
    sample: "Di tim saya sebelumnya perubahan masuk lewat PM, jadi saya ceritakan pendekatan saya di posisi seperti ini. Misalnya laporan piutang untuk Bu Sari hampir selesai, lalu Bu Sari minta laporan itu juga dikirim otomatis ke WA pelanggan. Pertama, saya tanya apa yang memicunya: ternyata bulan lalu tiga pelanggan telat bayar karena lupa jumlah tagihannya. Kedua, saya perkirakan biayanya: kira-kira satu minggu tambahan, dan laporan utama mundur. Ketiga, saya bawa dua pilihan ke Pak Hendra: selesaikan laporan dulu dan kirim pengingat manual dari template sementara, atau tunda laporan. Saya tahu berhasil kalau laporan dipakai Bu Sari di akhir bulan dan jumlah pelanggan telat bayar turun.",
    checklist: [
      "Jujur soal konteks pengalaman tanpa mengarang cerita",
      "Memakai \"pendekatan saya…\" dengan skenario CV Maju Bersama dan persona",
      "Menanyakan kejadian yang memicu permintaan perubahan",
      "Menyebut dampak perubahan pada waktu atau pekerjaan lain",
      "Membawa pilihan ke pengambil keputusan (owner), bukan memutuskan sendiri",
      "Menutup dengan cara tahu berhasil yang bisa dilihat atau diukur",
    ],
  },
]);
