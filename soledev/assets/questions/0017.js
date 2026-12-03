// Soal lesson 0017 (track Sole Dev, modul Scope & estimasi): estimasi dalam rentang dengan asumsi tertulis, cone of
// uncertainty, dan menyampaikan ketidakpastian ke owner. Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "scope-estimasi-rentang": "Scope: estimasi dalam rentang dengan asumsi tertulis",
  "scope-cone-of-uncertainty": "Scope: cone of uncertainty dan menyampaikan ketidakpastian",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0017-01", lesson: "0017", topic: "scope-estimasi-rentang", type: "mc",
    prompt: "Pak Hendra bertanya \"berapa lama?\" di tengah rapat. Respons mana yang paling tepat?",
    options: {
      a: "\"Sebulan, Pak.\" lalu dihitung belakangan saja",
      b: "\"Tergantung, Pak, susah untuk dijawab sekarang.\"",
      c: "\"Beri saya sampai besok untuk menghitungnya.\"",
      d: "\"Secepatnya, Pak, saya akan lembur terus.\"",
    },
    answer: "c",
    explain: "Angka yang dikarang di tempat menjadi janji yang meleset; \"tergantung\" tanpa tindak lanjut tidak berguna. Meminta waktu untuk memecah dan menghitung lebih profesional.",
  },
  {
    id: "0017-02", lesson: "0017", topic: "scope-cone-of-uncertainty", type: "mc",
    prompt: "Apa inti <strong>cone of uncertainty</strong>?",
    options: {
      a: "Estimasi selalu dua kali lipat dari perkiraan pertama",
      b: "Ketidakpastian terbesar di awal, menyempit seiring keputusan dibuat",
      c: "Estimasi tidak perlu diperbarui setelah disampaikan ke owner",
      d: "Proyek kecil sama sekali tidak punya ketidakpastian estimasi",
    },
    answer: "b",
    explain: "Di awal banyak hal belum diketahui, jadi rentangnya lebar. Rentang menyempit seiring keputusan dibuat dan pekerjaan berjalan, sehingga estimasi perlu diperbarui di titik tertentu.",
  },
  {
    id: "0017-03", lesson: "0017", topic: "scope-estimasi-rentang", type: "mc",
    prompt: "Kenapa estimasi dev CV Maju Bersama menulis <strong>\"4 hari proyek per minggu\"</strong>?",
    options: {
      a: "Sole developer juga mengurus dukungan harian di kantor",
      b: "Supaya estimasinya terlihat lebih panjang dan lebih aman",
      c: "Owner melarang dev bekerja lebih dari empat hari",
      d: "Karena aturan perusahaan mewajibkan satu hari untuk rapat",
    },
    answer: "a",
    explain: "Estimasi harus memakai waktu dev yang sebenarnya. Sole developer juga mengurus printer, WA, Excel, dan akun; kalau tidak dihitung, estimasinya pasti meleset.",
  },
  {
    id: "0017-04", lesson: "0017", topic: "scope-cone-of-uncertainty", type: "mc",
    prompt: "Pak Hendra: \"Jadi empat minggu, ya.\" padahal estimasinya 4–7 minggu. Respons mana yang tepat?",
    options: {
      a: "\"Iya, Pak, empat minggu.\" supaya owner tetap senang",
      b: "\"Tidak bisa dipastikan, Pak, tunggu saja kabarnya nanti.\"",
      c: "\"Kalau begitu saya ubah saja menjadi tiga minggu.\"",
      d: "\"Untuk rencana, pakai tujuh; minggu kedua saya perbarui.\"",
    },
    answer: "d",
    explain: "Owner cenderung mendengar angka terkecil. Dev menyarankan batas atas untuk perencanaan dan menjanjikan titik pembaruan, sehingga ketidakpastian bisa diterima tanpa kejutan.",
  },
  {
    id: "0017-05", lesson: "0017", topic: "scope-estimasi-rentang", type: "mc",
    prompt: "Apa fungsi <strong>asumsi tertulis</strong> dalam estimasi?",
    options: {
      a: "Melindungi dev dari tanggung jawab kalau proyek terlambat",
      b: "Membuat estimasi terlihat lebih teknis di depan owner",
      c: "Menyebut syarat agar rentang berlaku dan kapan diperbarui",
      d: "Menggantikan kebutuhan untuk memecah pekerjaan menjadi potongan kecil",
    },
    answer: "c",
    explain: "Asumsi adalah hal yang dianggap benar supaya rentang berlaku. Saat asumsi berubah (change request masuk, Bu Rina tidak tersedia), estimasi diperbarui secara terbuka.",
  },
  {
    id: "0017-06", lesson: "0017", topic: "scope-cone-of-uncertainty", type: "mc",
    prompt: "Di hari pertama, Pak Hendra hanya bilang \"bikin aplikasi stok seperti kompetitor\". Apa yang sebaiknya dilakukan soal estimasi?",
    options: {
      a: "Tidak menyebut angka; gali masalahnya lebih dulu",
      b: "Langsung menyebut tiga bulan supaya terlihat yakin",
      c: "Menyebut angka proyek kompetitor sebagai estimasi proyek",
      d: "Menyebut satu minggu supaya owner langsung setuju",
    },
    answer: "a",
    explain: "Di ujung lebar kerucut, rentangnya terlalu lebar untuk berguna. Gali masalah dan sepakati irisan dulu; estimasi baru bermakna setelah itu.",
  },
  {
    id: "0017-oral-1", lesson: "0017", topic: "scope-estimasi-rentang", type: "oral",
    prompt: "\"Pak Hendra: Oke, saya paham masalahnya. Jadi kapan aplikasinya jadi? Saya perlu tanggal.\" (90 detik)",
    sample: "Saya mau memberi angka yang bisa Bapak pakai, Pak, jadi saya tidak mau menebak sekarang. Beri saya waktu sampai besok untuk menghitung per bagian. Dari yang sudah kita sepakati, perkiraan kasar saya untuk versi pertama sekitar empat sampai tujuh minggu. Empat kalau semuanya lancar, tujuh kalau ada hal wajar yang meleset, misalnya data barang lebih berantakan. Syaratnya: saya empat hari seminggu di proyek ini, Bu Rina bisa membantu sekitar dua jam seminggu, dan tidak ada tambahan fitur di tengah jalan. Untuk rencana Bapak, pakai tujuh minggu. Akhir minggu kedua saya kabari rentang yang lebih sempit, dan kalau ada yang bergeser, Bapak tahu saat itu juga.",
    checklist: [
      "Tidak memberi satu angka atau tanggal yang dikarang di tempat",
      "Memberi estimasi dalam rentang",
      "Menyebut minimal dua asumsi (waktu dev, bantuan user, tanpa tambahan fitur)",
      "Menyarankan batas atas untuk rencana owner",
      "Menjanjikan titik pembaruan estimasi",
      "Berjanji memberi kabar lebih awal kalau ada yang bergeser",
    ],
  },
]);
