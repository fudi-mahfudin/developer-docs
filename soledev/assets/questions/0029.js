// Soal lesson 0029 (track Sole Dev, modul Delivery & operasional): akun per orang (K9), least privilege dan matriks akses
// (K10, K11; definisi NIST), offboarding sales, MFA di akun penting (CISA), password manager perusahaan (CISA).
// Perusahaan dan kejadian fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "ops-akun-dan-akses": "Delivery & operasional: akun per orang, least privilege, offboarding",
  "ops-mfa-password": "Delivery & operasional: MFA dan password manager",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0029-01", lesson: "0029", topic: "ops-akun-dan-akses", type: "mc",
    prompt: "Pak Hendra ingin satu akun \"sales\" untuk semua sales. Alasan bisnis terkuat untuk <strong>akun per orang</strong>?",
    options: {
      a: "Aplikasi modern memang selalu mewajibkan akun per orang",
      b: "Supaya dev punya lebih banyak pekerjaan untuk dikerjakan",
      c: "Supaya jumlah lisensi yang dibayar perusahaan makin bertambah",
      d: "Harga nego tidak bocor dan pembuat order ketahuan",
    },
    answer: "d",
    explain: "Akun per orang membuat hak bisa diatur per orang (K11, harga nego), perubahan tercatat atas nama pembuatnya, dan saat seseorang berhenti cukup satu akun yang ditutup.",
  },
  {
    id: "0029-02", lesson: "0029", topic: "ops-mfa-password", type: "mc",
    prompt: "Di mana <strong>MFA</strong> paling dulu diwajibkan untuk CV Maju Bersama?",
    options: {
      a: "Akun layanan seperti hosting, domain, dan email perusahaan",
      b: "Akun semua sales sebelum mereka boleh mengirim order",
      c: "Akun tamu yang dipakai pelanggan untuk melihat katalog",
      d: "Tidak di mana pun, password panjang sudah cukup",
    },
    answer: "a",
    explain: "Mulai dari akun yang kalau dibobol merusak semuanya: akun layanan, password manager, dan akun yang melihat harga beli. Sales tidak dibebani tanpa alasan.",
  },
  {
    id: "0029-03", lesson: "0029", topic: "ops-akun-dan-akses", type: "mc",
    prompt: "Apa arti <strong>least privilege</strong> untuk Bu Rina di gudang?",
    options: {
      a: "Bu Rina boleh melihat semua data karena karyawan lama",
      b: "Bu Rina mengubah stok dan muat, tanpa harga nego",
      c: "Bu Rina sama sekali tidak boleh memakai aplikasi ini",
      d: "Bu Rina memakai akun admin supaya tidak ada hambatan",
    },
    answer: "b",
    explain: "Hak akses dibatasi pada yang minimum diperlukan untuk tugasnya: Bu Rina butuh stok dan catat muat, bukan harga nego atau harga beli.",
  },
  {
    id: "0029-04", lesson: "0029", topic: "ops-mfa-password", type: "mc",
    prompt: "Kenapa kunci dan password akun layanan disimpan di <strong>password manager perusahaan</strong> dengan akses darurat owner?",
    options: {
      a: "Supaya dev tidak perlu lagi memakai MFA",
      b: "Supaya semua staf bisa melihat password itu",
      c: "Supaya perusahaan tetap bisa masuk tanpa dev",
      d: "Supaya password boleh sama di semua akun",
    },
    answer: "c",
    explain: "Kalau dev tidak ada, perusahaan tetap memegang semua kuncinya. Password manager juga memudahkan password yang berbeda dan kuat untuk setiap akun.",
  },
  {
    id: "0029-05", lesson: "0029", topic: "ops-akun-dan-akses", type: "mc",
    prompt: "Seorang sales berhenti hari ini. Apa yang dilakukan pada <strong>akunnya</strong>?",
    options: {
      a: "Dihapus beserta semua order supaya data rapi",
      b: "Dibiarkan aktif sampai ada sales baru masuk",
      c: "Password-nya diberikan ke sales baru yang menggantikannya",
      d: "Dinonaktifkan sore itu, sesi di HP dikeluarkan",
    },
    answer: "d",
    explain: "Nonaktif, bukan hapus: riwayat order tetap atas namanya. Sesi di HP pribadinya dikeluarkan dari jauh, dan order yang berjalan dipindah ke sales pengganti.",
  },
  {
    id: "0029-06", lesson: "0029", topic: "ops-mfa-password", type: "mc",
    prompt: "Password Bu Sari bocor, tetapi akunnya memakai MFA. Apa yang terjadi?",
    options: {
      a: "Penyerang langsung bisa masuk karena password sudah diketahui",
      b: "Faktor kedua di HP Bu Sari tetap menghalangi",
      c: "Semua akun lain di aplikasi ikut terkunci otomatis",
      d: "Aplikasi berhenti berjalan sampai password diganti oleh dev",
    },
    answer: "b",
    explain: "MFA meminta bukti kedua selain password; kalau password bocor, faktor kedua tetap menghalangi. Password tetap diganti setelahnya.",
  },
  {
    id: "0029-oral-1", lesson: "0029", topic: "ops-akun-dan-akses", type: "oral",
    prompt: "\"Pak Hendra: Bikin satu akun 'sales' saja buat semua sales, password-nya gampang. Kenapa harus ribet satu-satu?\" (90 detik)",
    sample: "Saya paham, Pak, satu akun lebih cepat di awal. Tapi ingat pelanggan yang protes karena tahu harga nego temannya? Dengan satu akun, semua sales melihat semua harga nego, dan masalah itu kembali. Kalau ada order salah, kita juga tidak tahu siapa yang memasukkan. Dan kalau satu sales berhenti, password harus diganti untuk semua, sementara dia masih bisa masuk. Dengan akun per orang, tiap sales hanya melihat order dan harga nego miliknya, dan di hari terakhir saya tutup satu akun itu saja. Untuk sales tetap sederhana: password sendiri, HP tetap login. Kode tambahan di HP hanya untuk Bapak, Bu Sari, dan saya, karena akun kita bisa melihat harga beli. Siapa boleh lihat apa, saya tuliskan dalam satu tabel untuk Bapak setujui.",
    checklist: [
      "Mengakui alasan owner (lebih cepat, lebih mudah)",
      "Menghubungkan dengan kejadian nyata (harga nego bocor, K11)",
      "Menyebut jejak siapa melakukan apa",
      "Menyebut menutup akun saat karyawan berhenti (offboarding)",
      "Menempatkan MFA di akun penting tanpa membebani semua sales",
      "Meminta owner menyetujui siapa boleh melihat apa",
    ],
  },
]);
