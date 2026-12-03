// Soal lesson 0036 (track Sole Dev, modul Komunikasi berkelanjutan): runbook untuk staf dan owner (ditulis untuk pembacanya,
// diuji dengan dijalankan orang lain) dan bus factor (akun atas nama perusahaan, akses darurat lewat password manager,
// dev cadangan, catatan untuk dev berikutnya, handover). Perusahaan dan kejadian fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "kom-runbook": "Komunikasi berkelanjutan: runbook untuk staf dan owner",
  "kom-bus-factor": "Komunikasi berkelanjutan: bus factor, akses darurat, handover",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0036-01", lesson: "0036", topic: "kom-runbook", type: "mc",
    prompt: "Runbook \"HP sales hilang\" ditulis untuk Pak Hendra. Seperti apa isinya?",
    options: {
      a: "Langkah bernomor memakai tombol di HP miliknya",
      b: "Perintah terminal untuk menghapus sesi di server",
      c: "Penjelasan cara kerja login dan token aplikasi",
      d: "Nomor dev yang harus ditelepon kapan pun",
    },
    answer: "a",
    explain: "Runbook ditulis untuk orang yang menjalankannya: bahasa dan layar Pak Hendra, dengan tanda berhasil di setiap langkah. Runbook teknis untuk dev berikutnya disimpan terpisah di repo.",
  },
  {
    id: "0036-02", lesson: "0036", topic: "kom-bus-factor", type: "mc",
    prompt: "Apa arti <strong>bus factor</strong> sama dengan satu di CV Maju Bersama?",
    options: {
      a: "Hanya satu server yang menjalankan seluruh aplikasi",
      b: "Aplikasi hanya boleh dipakai satu orang sekaligus",
      c: "Kehilangan satu orang cukup membuat aplikasi terbengkalai",
      d: "Perusahaan hanya punya satu kendaraan untuk pengiriman",
    },
    answer: "c",
    explain: "Bus factor adalah jumlah orang yang harus hilang sebelum sistem tidak bisa dirawat. Untuk sole dev angkanya satu; tujuannya membuat ketergantungan itu tidak mematikan.",
  },
  {
    id: "0036-03", lesson: "0036", topic: "kom-runbook", type: "mc",
    prompt: "Bagaimana dev tahu runbook untuk Pak Hendra <strong>benar-benar bisa dipakai</strong>?",
    options: {
      a: "Dev membacanya ulang dengan teliti sampai beberapa kali",
      b: "Pak Hendra menjalankannya sendiri sekali di depan dev",
      c: "Runbook disimpan di repo bersama seluruh kode aplikasinya",
      d: "Runbook ditulis sepanjang mungkin agar tidak ada celah",
    },
    answer: "b",
    explain: "Runbook yang belum dijalankan orang lain sama dengan backup yang belum di-restore. Setiap tempat Pak Hendra ragu (tombol \"Akhiri sesi\") adalah celah yang diperbaiki.",
  },
  {
    id: "0036-04", lesson: "0036", topic: "kom-bus-factor", type: "mc",
    prompt: "Apa isi daftar <strong>akses darurat</strong> yang benar?",
    options: {
      a: "Semua password layanan, dicetak dan disimpan di lemari",
      b: "Password dev, dikirim ke Pak Hendra lewat WA",
      c: "Nama layanan saja, kredensialnya cukup diingat oleh dev",
      d: "Layanan, atas nama siapa, letak kredensial, pemegang akses",
    },
    answer: "d",
    explain: "Password tidak pernah ditulis di daftar; kredensial ada di password manager perusahaan, dan Pak Hendra memegang akses daruratnya.",
  },
  {
    id: "0036-05", lesson: "0036", topic: "kom-runbook", type: "mc",
    prompt: "Pak Hendra bingung: angka titipan aneh saat dev sakit. Apa yang ditambahkan dev ke runbook?",
    options: {
      a: "Larangan mengubah apa pun sampai dev kembali bekerja",
      b: "Nomor HP dev yang aktif di rumah sakit",
      c: "Aturan kapan menunggu dev, kapan memanggil dev cadangan",
      d: "Akses penuh Bu Rina untuk memperbaiki angka titipan",
    },
    answer: "c",
    explain: "Kalau order masih bisa jalan, tunggu dev; kalau tidak bisa kirim order lebih dari setengah hari, panggil dev cadangan. Owner tidak perlu menebak.",
  },
  {
    id: "0036-06", lesson: "0036", topic: "kom-bus-factor", type: "mc",
    prompt: "Dev resign dengan pemberitahuan satu bulan. Kapan aksesnya <strong>dicabut</strong>?",
    options: {
      a: "Di minggu terakhir, oleh Pak Hendra, pakai offboarding",
      b: "Di hari pertama pemberitahuan, supaya aman sejak awal",
      c: "Tidak perlu dicabut karena dev mungkin dibutuhkan lagi",
      d: "Setelah penerus selesai belajar, tanpa batas waktu jelas",
    },
    answer: "a",
    explain: "Dev masih perlu akses untuk serah terima (penerus didampingi deploy, rollback, restore). Di minggu terakhir Pak Hendra mencabutnya dengan checklist offboarding lesson 0029, dan password bersama diganti.",
  },
  {
    id: "0036-oral-1", lesson: "0036", topic: "kom-bus-factor", type: "oral",
    prompt: "\"Pak Hendra: Terus terang, saya takut. Kalau aplikasinya kamu yang bikin, terus kamu sakit lama atau pindah kerja, saya pegang apa?\" (90 detik)",
    sample: "Itu pertanyaan yang wajar, Pak, karena memang saya satu-satunya. Jadi sejak awal semua akun, hosting, domain, backup, dan kodenya atas nama perusahaan, dan passwordnya di password manager perusahaan dengan akses darurat untuk Bapak; tidak ada password yang hanya saya tahu. Untuk kejadian saat saya tidak ada, misalnya HP sales hilang atau tagihan hosting, ada runbook langkah demi langkah untuk Bapak, dan saya minta Bapak mencobanya sekali di depan saya. Kalau saya sakit lebih dari beberapa hari, ada developer lepas yang sudah pernah menjalankan aplikasinya dari catatan saya, dan aturan kapan memanggilnya. Kalau saya resign, ada serah terima sebulan: dokumen diperbarui, penerusnya saya dampingi deploy dan restore, dan akses saya Bapak cabut di hari terakhir.",
    checklist: [
      "Mengakui bus factor satu tanpa defensif atau janji setia",
      "Menyebut akun dan layanan atas nama perusahaan",
      "Menyebut password manager dengan akses darurat owner, tanpa password tertulis",
      "Menyebut runbook untuk owner yang sudah dicoba sendiri",
      "Menyebut dev cadangan dan kapan dipanggil",
      "Menyebut handover dengan pencabutan akses di akhir",
    ],
  },
]);
