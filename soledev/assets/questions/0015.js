// Soal lesson 0015 (track Sole Dev, modul Scope & estimasi): MoSCoW, dampak vs usaha, menyajikan trade-off sehingga
// owner yang memutuskan. Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "scope-moscow": "Scope: MoSCoW (Must, Should, Could, Won't kali ini)",
  "scope-dampak-vs-usaha": "Scope: dampak vs usaha dan menyajikan trade-off ke owner",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0015-01", lesson: "0015", topic: "scope-moscow", type: "mc",
    prompt: "Apa arti <strong>Won't</strong> dalam MoSCoW?",
    options: {
      a: "Kebutuhan yang ditolak untuk selamanya oleh developernya",
      b: "Disepakati tidak dikerjakan di periode ini saja",
      c: "Kebutuhan yang terlalu sulit dibangun secara teknis",
      d: "Kebutuhan yang dikerjakan diam-diam di waktu luang",
    },
    answer: "b",
    explain: "Won't berarti \"tidak kali ini\", disepakati terang-terangan untuk satu periode. Ditulis supaya tidak muncul diam-diam, dan bisa dibahas lagi di periode berikutnya.",
  },
  {
    id: "0015-02", lesson: "0015", topic: "scope-dampak-vs-usaha", type: "mc",
    prompt: "Pak Hendra: \"Semuanya penting, kerjakan semua.\" Respons dev mana yang paling tepat?",
    options: {
      a: "Mengurutkan sendiri secara diam-diam berdasarkan tingkat kesulitan teknisnya",
      b: "Menolak bekerja sampai owner mau memilih satu prioritas",
      c: "Mengerjakan semuanya secara bersamaan supaya owner tetap senang",
      d: "Menyajikan pilihan urutan dengan dampak, usaha, dan rekomendasi",
    },
    answer: "d",
    explain: "\"Semua penting\" muncul karena owner belum melihat konsekuensinya. Pilihan dengan dampak dalam rupiah, usaha dalam minggu, dan rekomendasi membuat owner bisa memutuskan.",
  },
  {
    id: "0015-03", lesson: "0015", topic: "scope-moscow", type: "mc",
    prompt: "Pertanyaan mana yang paling berguna untuk menguji apakah sebuah kebutuhan benar-benar <strong>Must</strong>?",
    options: {
      a: "\"Tanpa ini, apakah kita tetap memakai yang lain?\"",
      b: "\"Apakah fitur ini ada di aplikasi milik kompetitor?\"",
      c: "\"Apakah fitur ini paling sulit dibangun secara teknis?\"",
      d: "\"Apakah owner menyebutnya paling awal di wawancara pertama?\"",
    },
    answer: "a",
    explain: "Must berarti tanpanya periode ini gagal. Kalau yang lain tetap mau dipakai tanpanya, itu Should atau Could. Pertanyaan ini memisahkan tanpa berdebat.",
  },
  {
    id: "0015-04", lesson: "0015", topic: "scope-dampak-vs-usaha", type: "mc",
    prompt: "Rekap piutang usahanya turun drastis setelah irisan pertama berjalan. Konsep apa yang ditunjukkan?",
    options: {
      a: "Scope creep yang harus segera ditolak oleh developernya",
      b: "Cone of uncertainty yang menyempit seiring waktu berjalan",
      c: "Ketergantungan: data order rapi membuat piutang lebih murah",
      d: "MoSCoW yang menaruh piutang di kelompok Won't selamanya",
    },
    answer: "c",
    explain: "Sebagian pekerjaan jauh lebih murah setelah pekerjaan lain selesai. Dev menunjukkan ketergantungan ini saat menyajikan urutan, karena owner tidak bisa melihatnya sendiri.",
  },
  {
    id: "0015-05", lesson: "0015", topic: "scope-moscow", type: "mc",
    prompt: "Kenapa \"aplikasi untuk pelanggan seperti Toko Sumber Jaya\" ditulis sebagai <strong>Won't (kali ini)</strong>, bukan dihapus?",
    options: {
      a: "Supaya daftar kebutuhannya terlihat lebih panjang dan lengkap",
      b: "Supaya keinginan owner tercatat dan tidak muncul diam-diam",
      c: "Karena dev berencana membangunnya di waktu luang nanti",
      d: "Karena Toko Sumber Jaya pasti akan menutup aplikasinya",
    },
    answer: "b",
    explain: "Menulis Won't membuat keinginan owner diakui dan disepakati untuk ditunda. Kalau dihapus, ia akan muncul lagi tanpa pembahasan.",
  },
  {
    id: "0015-06", lesson: "0015", topic: "scope-dampak-vs-usaha", type: "mc",
    prompt: "Item dengan <strong>dampak kecil dan usaha besar</strong> sebaiknya diperlakukan bagaimana?",
    options: {
      a: "Dikerjakan pertama karena paling menantang bagi developernya sendiri",
      b: "Dipecah menjadi irisan kecil lalu dikerjakan minggu ini",
      c: "Dikerjakan kalau owner sudah menyebutnya lebih dari sekali",
      d: "Tidak dikerjakan, kecuali muncul alasan bisnis yang baru",
    },
    answer: "d",
    explain: "Dampak kecil dengan usaha besar adalah kuadran \"jangan\". Ia dibahas ulang hanya kalau ada alasan baru, misalnya keluhan pelanggan yang nyata.",
  },
  {
    id: "0015-oral-1", lesson: "0015", topic: "scope-dampak-vs-usaha", type: "oral",
    prompt: "\"Pak Hendra: Piutang, invoice otomatis, notifikasi WA ke pelanggan, semuanya penting. Kerjakan saja semuanya.\" (90 detik)",
    sample: "Semuanya memang berguna, Pak, dan saya catat semuanya. Karena saya mengerjakan sendiri, saya perlu tahu urutannya, dan itu keputusan Bapak. Supaya mudah, saya sajikan dampak dan usahanya. Piutang: ada sekitar Rp180 juta yang lewat jatuh tempo dan Bu Sari lembur tiap akhir bulan; usahanya sekitar dua sampai tiga minggu setelah order rapi. Invoice otomatis: sekitar dua minggu, menghemat sisa pekerjaan Bu Sari. Notifikasi WA: satu sampai dua minggu plus biaya layanan, tapi belum ada keluhan pelanggan soal itu. Saya merekomendasikan piutang dulu, invoice sesudahnya, notifikasi kalau ada waktu. Kalau Bapak memilih urutan lain, saya ikuti. Keputusannya saya tulis dan kirim ke Bapak.",
    checklist: [
      "Tidak menolak, tetapi menjelaskan perlunya urutan karena dev bekerja sendiri",
      "Menyebut dampak tiap pilihan dalam rupiah atau jam staf",
      "Menyebut usaha tiap pilihan dalam minggu",
      "Memberi rekomendasi beserta alasan bisnisnya",
      "Menegaskan bahwa owner yang memutuskan",
      "Berjanji mencatat keputusan dan mengirimkannya ke owner",
    ],
  },
]);
