// Soal lesson 0026 (track Sole Dev, modul Delivery & operasional): rilis bertahap (uji internal, pilot, berjalan paralel dengan
// Excel, kriteria lanjut) dan cutover (urutan, Excel dibekukan, stok awal dari hitung fisik, go/no-go owner, rencana kembali).
// Perusahaan dan angka fiktif; rilis bertahap diajarkan sebagai praktik. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "ops-rilis-bertahap": "Delivery & operasional: pilot dan berjalan paralel",
  "ops-cutover": "Delivery & operasional: cutover dan rencana kembali",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0026-01", lesson: "0026", topic: "ops-rilis-bertahap", type: "mc",
    prompt: "Irisan pertama CV Maju Bersama sudah lulus uji internal. Langkah rilis berikutnya yang paling aman?",
    options: {
      a: "Semua sales memakainya Senin depan, Excel langsung dihapus",
      b: "Menunggu sampai semua modul lain ikut selesai dibuat",
      c: "Pilot dua sales dua minggu, Excel tetap berjalan",
      d: "Meminta Pak Hendra mencobanya sendiri selama satu hari",
    },
    answer: "c",
    explain: "Pilot dengan sedikit user sungguhan, berjalan paralel dengan Excel dalam waktu terbatas, memperkecil dampak kesalahan dan menangkapnya sebelum pelanggan dirugikan.",
  },
  {
    id: "0026-02", lesson: "0026", topic: "ops-cutover", type: "mc",
    prompt: "Dalam alur cutover, kenapa Excel stok <strong>dibekukan sebelum</strong> hitung fisik?",
    options: {
      a: "Supaya angka stok awal hanya punya satu sumber",
      b: "Supaya Bu Rina tidak perlu datang hari Minggu",
      c: "Supaya file Excel bisa langsung dihapus setelah itu",
      d: "Supaya sales tidak bisa melihat harga beli barang",
    },
    answer: "a",
    explain: "Kalau Excel masih diubah di antara hitung fisik dan hari pertama, barang keluar bisa tercatat di tempat yang salah. Dibekukan hanya-baca, bukan dihapus.",
  },
  {
    id: "0026-03", lesson: "0026", topic: "ops-rilis-bertahap", type: "mc",
    prompt: "Apa fungsi <strong>berjalan paralel</strong> dengan Excel selama pilot?",
    options: {
      a: "Membuat Bu Rina mencatat dua kali selamanya",
      b: "Membandingkan kecepatan Excel dan aplikasi setiap hari",
      c: "Menyimpan data cadangan kalau server aplikasi dicuri",
      d: "Menangkap kesalahan aplikasi lewat pencocokan setiap sore",
    },
    answer: "d",
    explain: "Pencocokan sore mengubah kesalahan aplikasi menjadi selisih yang ketahuan hari itu juga. Karena ada biaya kerja dobel, paralel dibatasi waktu dan cakupannya.",
  },
  {
    id: "0026-04", lesson: "0026", topic: "ops-cutover", type: "mc",
    prompt: "Hari pertama setelah cutover, aplikasi tidak bisa dibuka. Apa isi <strong>rencana kembali</strong> yang disepakati?",
    options: {
      a: "Semua staf menunggu sampai dev selesai memperbaiki aplikasi",
      b: "Sales ke WA, gudang ke buku catatan keluar",
      c: "Excel lama dibuka lagi dan diperbarui semua orang",
      d: "Pak Hendra menunda semua pengiriman hari itu juga",
    },
    answer: "b",
    explain: "Rencana kembali memakai cara kerja yang staf sudah kuasai; admin order memasukkan order WA dan catatan keluar ke aplikasi setelah pulih, sesuai K12.",
  },
  {
    id: "0026-05", lesson: "0026", topic: "ops-rilis-bertahap", type: "mc",
    prompt: "Apa contoh <strong>kriteria lanjut</strong> yang baik untuk mengakhiri pilot?",
    options: {
      a: "Nol janji kosong dan semua selisih bisa dijelaskan",
      b: "Dodi bilang aplikasinya sudah enak dipakai setiap hari",
      c: "Dev merasa kodenya sudah cukup rapi untuk dirilis",
      d: "Pilot sudah berjalan tanpa ada keluhan yang masuk",
    },
    answer: "a",
    explain: "Kriteria lanjut bisa diperiksa dan ditulis sebelum tahap dimulai, diambil dari definisi selesai di one-pager. Perasaan dan \"tidak ada keluhan\" bukan bukti.",
  },
  {
    id: "0026-06", lesson: "0026", topic: "ops-cutover", type: "mc",
    prompt: "Siapa yang memutuskan <strong>go/no-go</strong> cutover, dan kapan?",
    options: {
      a: "Dev, segera setelah kode terakhir selesai dirilis",
      b: "Sales pilot, pada akhir minggu pertama pilot",
      c: "Bu Rina, sebelum Excel stok mulai dibekukan",
      d: "Pak Hendra, setelah rekonsiliasi stok awal selesai",
    },
    answer: "d",
    explain: "Owner memutuskan dengan bukti yang sama dengan dev. Setelah rekonsiliasi adalah saat terakhir kembali ke cara lama masih murah.",
  },
  {
    id: "0026-oral-1", lesson: "0026", topic: "ops-cutover", type: "oral",
    prompt: "\"Pak Hendra: Aplikasinya sudah jadi, kan? Ngapain pilot-pilot segala. Senin semua sales langsung pakai, Excel-nya dibuang saja biar tidak bingung.\" (90 detik)",
    sample: "Sudah jadi dan sudah lulus uji saya dengan Bu Rina, Pak. Yang belum teruji adalah pemakaian sungguhan: sinyal di lapangan, muat sebagian, kebiasaan tiap sales. Kalau salahnya ketahuan dengan enam sales sekaligus, pagi itu bisa enam janji barang kosong, dan saya sendirian memperbaikinya. Usul saya dua minggu dengan Dodi dan satu sales lain. Selama itu Excel tetap jalan untuk tiga puluh barang, dan tiap sore Bu Rina cocokkan angkanya. Kalau dua minggu nol janji kosong dan semua selisih bisa dijelaskan, Bapak yang menentukan tanggal pindah semua. Excel-nya tidak dibuang, hanya dikunci supaya tidak diubah, untuk pegangan. Dan kalau di hari pindah aplikasinya mati, sales kembali ke WA, Bu Rina pakai buku catatan keluar, order dimasukkan setelah pulih.",
    checklist: [
      "Menjelaskan risiko big bang dengan kejadian bisnis (janji barang kosong), bukan istilah teknis",
      "Mengusulkan pilot dengan sedikit user dan waktu yang jelas",
      "Menyebut berjalan paralel dengan Excel beserta batas waktunya",
      "Menyebut kriteria lanjut yang bisa diperiksa",
      "Menyerahkan keputusan tanggal pindah ke Pak Hendra",
      "Menyebut rencana kembali dan tidak membuang Excel",
    ],
  },
]);
