// Soal lesson 0018 (track Sole Dev, modul Scope & estimasi): one-pager scope (format take-home) dan definisi selesai.
// Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "scope-one-pager": "Scope: one-pager scope, tidak termasuk, dan format take-home",
  "scope-definisi-selesai": "Scope: definisi selesai yang bisa diperiksa owner",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0018-01", lesson: "0018", topic: "scope-one-pager", type: "mc",
    prompt: "Kenapa bagian <strong>\"Tidak termasuk\"</strong> sama pentingnya dengan bagian scope?",
    options: {
      a: "Supaya one-pager terlihat lebih panjang dan lebih lengkap",
      b: "Supaya dev bisa menolak semua permintaan baru owner",
      c: "Owner kecewa karena hal yang ia kira termasuk",
      d: "Karena standar ISO mewajibkan bagian itu di dokumen",
    },
    answer: "c",
    explain: "Owner jarang kecewa karena hal yang tertulis tidak termasuk; ia kecewa karena hal yang ia kira termasuk. Menulisnya membuat batas scope disepakati.",
  },
  {
    id: "0018-02", lesson: "0018", topic: "scope-definisi-selesai", type: "mc",
    prompt: "Apa beda <strong>definisi selesai</strong> dengan acceptance criteria?",
    options: {
      a: "Definisi selesai berlaku untuk seluruh irisan beserta hasil bisnis nyatanya",
      b: "Definisi selesai ditulis oleh dev, acceptance criteria ditulis oleh owner",
      c: "Definisi selesai hanya berisi daftar tes otomatis yang harus lulus",
      d: "Tidak ada bedanya; keduanya istilah lain untuk hal yang sama",
    },
    answer: "a",
    explain: "Acceptance criteria menjawab apakah satu story benar. Definisi selesai menjawab apakah irisan sudah memberi hasil bisnis dan aman ditinggal: kriteria dicentang user, pilot berhasil, backup diuji, user terlatih.",
  },
  {
    id: "0018-03", lesson: "0018", topic: "scope-one-pager", type: "mc",
    prompt: "Brief take-home tidak menyebut jumlah sales. Apa yang sebaiknya Anda tulis di one-pager?",
    options: {
      a: "Mengabaikannya karena tidak penting untuk estimasi proyek",
      b: "Menunda pengiriman sampai interviewer menjawab semua pertanyaannya",
      c: "Menebak angka besar supaya estimasinya terlihat aman",
      d: "Asumsi tertulis, misalnya \"±10 user\", beserta alasannya",
    },
    answer: "d",
    explain: "Menulis asumsi untuk informasi yang tidak ada menunjukkan Anda tahu apa yang belum diketahui. Pertanyaan yang akan Anda ajukan ke owner juga ditulis di akhir.",
  },
  {
    id: "0018-04", lesson: "0018", topic: "scope-definisi-selesai", type: "mc",
    prompt: "Mana yang paling tepat masuk <strong>definisi selesai</strong> irisan pertama CV Maju Bersama?",
    options: {
      a: "Semua kode sudah di-commit dan dev merasa yakin",
      b: "Pilot dua minggu tanpa satu pun janji kosong",
      c: "Aplikasi sudah dipasang di server dan bisa dibuka",
      d: "Owner sudah melihat demo singkat di laptop developer",
    },
    answer: "b",
    explain: "Definisi selesai mengikat hasil bisnis yang bisa diperiksa owner: ukuran selesai dari wawancara terpenuhi selama pilot. Kode jadi atau demo belum membuktikan masalahnya selesai.",
  },
  {
    id: "0018-05", lesson: "0018", topic: "scope-one-pager", type: "mc",
    prompt: "Setelah one-pager selesai ditulis, langkah mana yang paling tepat?",
    options: {
      a: "Mengirimnya ke owner lalu langsung mulai membangun",
      b: "Menyimpannya untuk diri sendiri sebagai catatan pribadi",
      c: "Membacanya bersama owner, lalu meminta persetujuan tertulis",
      d: "Menunggu owner membacanya sendiri kapan pun sempat",
    },
    answer: "c",
    explain: "Dokumen yang hanya dikirim jarang dibaca. Membacanya bersama, dimulai dari bagian yang paling mungkin disalahpahami, lalu persetujuan tertulis (cukup balasan WA), menghasilkan kesepakatan sungguhan.",
  },
  {
    id: "0018-06", lesson: "0018", topic: "scope-definisi-selesai", type: "mc",
    prompt: "Kenapa \"backup sudah diuji dipulihkan\" masuk definisi selesai, padahal owner tidak memintanya?",
    options: {
      a: "Supaya jadwal proyek bisa diperpanjang beberapa minggu lagi",
      b: "Karena owner pasti akan memeriksa backup setiap harinya",
      c: "Karena backup adalah fitur yang paling diminta sales",
      d: "Hal operasional itu hanya dipikirkan dev, tetapi wajib",
    },
    answer: "d",
    explain: "Owner meminta order tidak boleh hilang (K12) tanpa tahu caranya. Hal operasional seperti backup yang teruji hanya dipikirkan dev, jadi dev yang memasukkannya ke definisi selesai.",
  },
  {
    id: "0018-oral-1", lesson: "0018", topic: "scope-one-pager", type: "oral",
    prompt: "\"Pak Hendra: Oke, saya setuju dengan rencanamu. Langsung mulai saja besok, ya?\" (90 detik)",
    sample: "Terima kasih, Pak. Sebelum mulai, saya tulis dulu kesepakatan kita dalam satu halaman, malam ini saya kirim. Isinya: masalah yang mau diselesaikan, apa yang dibangun di versi pertama, dan yang tidak termasuk, misalnya piutang dan notifikasi WA, supaya tidak ada yang kecewa belakangan. Lalu jadwal dengan estimasi empat sampai tujuh minggu beserta syaratnya, dan kapan saya memperbarui estimasinya. Yang paling penting, definisi selesai: bukan saat saya bilang jadi, tapi saat Bu Rina dan Dodi sudah mencentang semua kriteria dan pilot dua minggu tidak ada janji barang kosong. Besok sepuluh menit kita baca bersama, lalu Bapak balas setuju di WA. Setelah itu saya mulai, dan kalau ada perubahan, kita catat sebagai change request.",
    checklist: [
      "Meminta kesepakatan tertulis satu halaman sebelum mulai",
      "Menyebut scope dan bagian yang tidak termasuk",
      "Menyebut jadwal dengan estimasi rentang dan asumsi",
      "Menjelaskan definisi selesai yang bisa diperiksa owner atau user",
      "Mengajak owner membaca bersama dan menyetujui secara tertulis",
      "Menyebut cara mengubah kesepakatan (change request)",
    ],
  },
]);
