// Soal lesson 0031 (track Sole Dev, modul Delivery & operasional): triage insiden seorang diri (tingkat keparahan, kabari staf
// sebelum memperbaiki, pesan owner dalam bahasa bisnis, pulihkan dulu/rollback, pastikan dari sisi user) dan postmortem ringan
// tanpa menyalahkan. Perusahaan dan kejadian fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "ops-triage-insiden": "Delivery & operasional: triage dan memulihkan insiden",
  "ops-postmortem": "Delivery & operasional: postmortem ringan tanpa menyalahkan",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0031-01", lesson: "0031", topic: "ops-triage-insiden", type: "mc",
    prompt: "Alert error berbunyi Senin pukul 08.04. Apa yang dilakukan dev <strong>pertama kali</strong>?",
    options: {
      a: "Langsung membuka kode dan mulai menambal",
      b: "Memastikan dampak: siapa, sejak kapan, apa",
      c: "Menelepon Pak Hendra untuk minta maaf",
      d: "Menunggu apakah ada sales yang mengeluh",
    },
    answer: "b",
    explain: "Dampak menentukan tingkat keparahan, dan tingkat keparahan menentukan langkah berikutnya. Beberapa menit dari alert dan log cukup.",
  },
  {
    id: "0031-02", lesson: "0031", topic: "ops-postmortem", type: "mc",
    prompt: "Apa arti postmortem <strong>tanpa menyalahkan</strong>?",
    options: {
      a: "Tidak ada yang boleh tahu siapa perilisnya",
      b: "Postmortem hanya ditulis kalau bukan salah dev",
      c: "Masalah dianggap selesai tanpa perlu dibahas lagi",
      d: "Bertanya kenapa proses meloloskan, bukan siapa salah",
    },
    answer: "d",
    explain: "Postmortem mencari celah proses (tidak ada daftar HP sales, rilis Jumat sore) supaya tidak terulang siapa pun yang merilis. Berlaku juga saat kesalahannya milik dev sendiri.",
  },
  {
    id: "0031-03", lesson: "0031", topic: "ops-triage-insiden", type: "mc",
    prompt: "Kenapa pesan ke grup staf dikirim <strong>sebelum</strong> dev mulai memperbaiki?",
    options: {
      a: "Supaya staf tahu cara sementara dan berhenti menelepon",
      b: "Supaya Pak Hendra melihat dev sedang sangat sibuk",
      c: "Supaya ada bukti tertulis kalau nanti ada masalah",
      d: "Supaya sales bisa ikut membantu mencari penyebab masalahnya",
    },
    answer: "a",
    explain: "Seorang diri, dev tidak bisa memperbaiki sambil menjawab telepon. Pesan berisi cara kerja sementara (WA ke admin order) dan jam kabar berikutnya membeli waktu untuk memulihkan.",
  },
  {
    id: "0031-04", lesson: "0031", topic: "ops-postmortem", type: "mc",
    prompt: "Bagian mana yang membuat postmortem benar-benar <strong>mencegah insiden terulang</strong>?",
    options: {
      a: "Kronologi yang ditulis selengkap mungkin per menit",
      b: "Permintaan maaf panjang kepada semua staf gudang",
      c: "Tindakan dengan penanggung jawab dan tanggal jelas",
      d: "Penjelasan teknis rinci tentang fitur browser itu",
    },
    answer: "c",
    explain: "Tanpa tindakan yang punya penanggung jawab dan tanggal (daftar HP sales, jadwal rilis, langkah rollback tertulis), postmortem hanya cerita.",
  },
  {
    id: "0031-05", lesson: "0031", topic: "ops-triage-insiden", type: "mc",
    prompt: "Masalah muncul setelah perubahan yang dirilis Jumat. Cara <strong>pulih</strong> yang disarankan di jam ramai?",
    options: {
      a: "Menambal langsung di aplikasi sambil sales menunggu",
      b: "Mematikan aplikasi sampai akar masalahnya benar-benar ditemukan",
      c: "Meminta sales memakai HP lain milik keluarga",
      d: "Kembali ke versi sebelumnya, akar dicari sesudahnya",
    },
    answer: "d",
    explain: "Pulihkan dulu, akar belakangan. Rollback ke versi yang terbukti jalan lebih cepat dan lebih aman daripada menambal saat panik.",
  },
  {
    id: "0031-06", lesson: "0031", topic: "ops-postmortem", type: "mc",
    prompt: "Kapan dev boleh <strong>mengumumkan</strong> insiden selesai?",
    options: {
      a: "Saat versi lama aktif menurut laptop dev",
      b: "Setelah dicek dari HP user, data dicocokkan",
      c: "Saat alert error berhenti berbunyi beberapa menit",
      d: "Setelah postmortem selesai ditulis dan dikirim owner",
    },
    answer: "b",
    explain: "Pulih dibuktikan dari sisi user (Dodi berhasil kirim order) dan data dicocokkan (order WA dimasukkan, stok dicek Bu Rina), baru diumumkan. Postmortem menyusul setelah tenang.",
  },
  {
    id: "0031-oral-1", lesson: "0031", topic: "ops-triage-insiden", type: "oral",
    prompt: "\"Pak Hendra: Misalnya Senin pagi jam delapan, aplikasinya tidak bisa dipakai, sales semua menunggu. Kamu sendirian. Apa yang kamu lakukan, urut?\" (90 detik)",
    sample: "Pertama, saya pastikan apa yang tidak bisa dan siapa yang terdampak: semua sales atau sebagian, sejak kapan. Itu dua-tiga menit dari alert dan log. Lalu sebelum memperbaiki apa pun, saya kirim pesan ke grup staf: kirim order lewat WA ke admin order seperti dulu, tidak ada order yang hilang, kabar berikutnya jam sekian. Bapak juga saya kabari singkat: apa yang terganggu, dampaknya ke order, dan kapan target pulih. Setelah itu saya pulihkan dulu. Kalau masalahnya muncul setelah perubahan saya, saya kembalikan ke versi sebelumnya; penyebabnya saya cari setelah sales bisa kerja lagi. Pulihnya saya pastikan dari HP sales, order WA dimasukkan, dan Bu Rina cek stoknya cocok. Baru saya umumkan selesai. Hari itu juga saya kirim catatan satu halaman ke Bapak: dampak, kronologi, penyebab, dan apa yang saya ubah supaya tidak terulang, tanpa menyalahkan siapa pun.",
    checklist: [
      "Mulai dari memastikan dampak (siapa, sejak kapan, apa)",
      "Mengabari staf sebelum memperbaiki, dengan cara kerja sementara",
      "Mengabari owner dalam bahasa bisnis dengan target waktu",
      "Memulihkan dulu (misalnya rollback) sebelum mencari akar",
      "Memastikan pulih dari sisi user dan mencocokkan data",
      "Menutup dengan postmortem ringan tanpa menyalahkan dan tindakan",
    ],
  },
]);
