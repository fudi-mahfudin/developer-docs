// Soal lesson 0016 (track Sole Dev, modul Scope & estimasi): scope creep, "belum sekarang" tanpa merusak hubungan,
// dan change request ringan. Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "scope-belum-sekarang": "Scope: \"belum sekarang\" dan mengenali scope creep",
  "scope-change-request": "Scope: change request ringan yang diputuskan owner",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0016-01", lesson: "0016", topic: "scope-belum-sekarang", type: "mc",
    prompt: "Pak Hendra: \"Sekalian dong, WA otomatis ke pelanggan. Gampang kan?\" Respons <strong>pertama</strong> mana yang tepat?",
    options: {
      a: "\"Oke, Pak, gampang, nanti saya kerjakan malam ini.\"",
      b: "\"Tidak bisa, Pak, itu di luar scope kita.\"",
      c: "\"Terima kasih, Pak. Ada kejadian apa di baliknya?\"",
      d: "\"Harus lewat rapat resmi dulu dengan semua staf.\"",
    },
    answer: "c",
    explain: "Langkah pertama: terima dan pahami. Permintaan baru juga punya masalah di baliknya, dan kadang bisa diselesaikan lebih murah daripada fiturnya.",
  },
  {
    id: "0016-02", lesson: "0016", topic: "scope-change-request", type: "mc",
    prompt: "Bagian mana yang <strong>wajib</strong> ada di change request ringan supaya owner bisa memutuskan?",
    options: {
      a: "Dampak ke jadwal, pilihan, dan keputusan owner",
      b: "Diagram arsitektur dan daftar tabel database baru",
      c: "Tanda tangan basah semua staf yang terdampak",
      d: "Daftar bahasa pemrograman yang akan dipakai dev",
    },
    answer: "a",
    explain: "Change request ringan berisi siapa meminta, apa, kejadian di baliknya, dampak ke jadwal, pilihan, dan keputusan. Detail teknis tidak membantu owner memutuskan.",
  },
  {
    id: "0016-03", lesson: "0016", topic: "scope-belum-sekarang", type: "mc",
    prompt: "Saat pilot, stok bebas tampil negatif padahal acceptance criteria menyebut \"tampil habis\". Ini termasuk apa?",
    options: {
      a: "Scope creep yang harus dicatat sebagai change request",
      b: "Permintaan baru yang harus menunggu sampai periode berikutnya",
      c: "Keputusan owner yang perlu dibahas ulang minggu depan",
      d: "Bug terhadap criteria yang disepakati, diperbaiki dalam scope",
    },
    answer: "d",
    explain: "Scope creep adalah hal baru di luar kesepakatan. Sistem yang tidak memenuhi acceptance criteria yang sudah disepakati adalah bug, dan diperbaiki dalam scope.",
  },
  {
    id: "0016-04", lesson: "0016", topic: "scope-change-request", type: "mc",
    prompt: "Kenapa change request dikirim ke owner, walaupun ia sudah setuju secara lisan?",
    options: {
      a: "Supaya dev punya bukti untuk menyalahkan owner nanti",
      b: "Supaya totalnya terlihat dan keputusannya tidak mudah terlupa",
      c: "Karena aturan hukum mewajibkan semua permintaan harus tertulis",
      d: "Supaya owner tidak berani meminta hal baru lagi",
    },
    answer: "b",
    explain: "Catatan membuat jumlah perubahan terlihat, sehingga owner paham kenapa jadwal berubah atau tidak. Tujuannya kesepakatan bersama, bukan menyalahkan atau menakut-nakuti.",
  },
  {
    id: "0016-05", lesson: "0016", topic: "scope-belum-sekarang", type: "mc",
    prompt: "Dampak mana yang paling tepat disebut ke Pak Hendra saat menahan sebuah permintaan?",
    options: {
      a: "\"Kodenya jadi rumit dan saya harus refactor banyak.\"",
      b: "\"Saya sudah terlalu capek untuk menambah fitur lagi.\"",
      c: "\"Sales mulai memakai aplikasi dua minggu lebih lambat.\"",
      d: "\"Framework yang saya pakai tidak mendukung fitur itu.\"",
    },
    answer: "c",
    explain: "Dampak disebut dalam hal yang dipedulikan owner: masalah utama yang tertunda dan berapa minggu. Alasan teknis atau pribadi tidak membantu owner menimbang.",
  },
  {
    id: "0016-06", lesson: "0016", topic: "scope-change-request", type: "mc",
    prompt: "Pilihan mana yang menyelesaikan keluhan kontraktor <strong>hari ini</strong> tanpa menggeser irisan pertama?",
    options: {
      a: "Membangun WA otomatis malam ini dengan cara lembur",
      b: "Menolak permintaan itu karena di luar scope proyek",
      c: "Menunggu sampai seluruh aplikasi selesai dibangun dan dipakai",
      d: "Admin order mengirim WA dari template saat muat",
    },
    answer: "d",
    explain: "Cara sementara tanpa kode menyelesaikan kejadian nyatanya sekarang. Fitur otomatisnya tetap tercatat dan dibahas sesudah irisan pertama berjalan.",
  },
  {
    id: "0016-oral-1", lesson: "0016", topic: "scope-belum-sekarang", type: "oral",
    prompt: "\"Pak Hendra: Oh iya, sekalian tambahkan rekap piutang ya di versi pertama. Tidak lama kan?\" (90 detik)",
    sample: "Terima kasih, Pak, piutang memang penting. Ada kejadian apa minggu ini yang membuat Bapak ingin mempercepatnya? … Saya paham. Kalau saya masukkan ke versi pertama, butuh sekitar dua sampai tiga minggu lagi, jadi Dodi dan sales lain mulai memakai aplikasi selambat itu, dan janji barang kosong berjalan lebih lama. Pilihannya: dimasukkan sekarang dan versi pertama mundur; atau tetap sesudah versi pertama seperti urutan yang kita sepakati, saat data order sudah rapi dan pekerjaannya lebih cepat. Sambil menunggu, saya bisa bantu Bu Sari membuat daftar piutang lewat jatuh tempo dari Excel yang sekarang, sekali seminggu. Jadi bukan tidak, Pak, tapi belum sekarang, kecuali Bapak memilih lain. Keputusannya saya catat dan kirim ke Bapak.",
    checklist: [
      "Menerima permintaan dengan hormat, tidak langsung menolak atau mengiyakan",
      "Menanyakan kejadian atau alasan di balik permintaan",
      "Menyebut dampak ke jadwal dalam minggu dan masalah yang tertunda",
      "Menawarkan pilihan (sekarang dan mundur, nanti, atau tukar)",
      "Menawarkan cara sementara yang murah",
      "Menyerahkan keputusan ke owner dan mencatatnya",
    ],
  },
]);
