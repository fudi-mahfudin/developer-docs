// Soal lesson 0037 (track Sole Dev, modul Komunikasi berkelanjutan): baseline dan before/after terhadap masalah yang digali
// (bukan angka pemakaian aplikasi), atribusi jujur, jam hemat bukan gaji hemat, dan laporan dampak satu halaman ke owner
// (rentang, asumsi, yang belum berhasil, keputusan berikutnya). Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "kom-before-after": "Komunikasi berkelanjutan: baseline dan before/after",
  "kom-laporan-dampak": "Komunikasi berkelanjutan: laporan dampak ke owner",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0037-01", lesson: "0037", topic: "kom-before-after", type: "mc",
    prompt: "Tiga bulan setelah cutover, angka mana yang paling tepat untuk <strong>mengukur dampak</strong>?",
    options: {
      a: "Jumlah order yang masuk lewat aplikasi",
      b: "Jumlah fitur yang sudah selesai dibangun",
      c: "Janji barang kosong per bulan, sebelum-sesudah",
      d: "Jumlah user yang login setiap harinya",
    },
    answer: "c",
    explain: "Dampak diukur terhadap masalah yang digali (janji kosong, jam Bu Sari, telepon harga nego), bukan terhadap pemakaian aplikasi.",
  },
  {
    id: "0037-02", lesson: "0037", topic: "kom-laporan-dampak", type: "mc",
    prompt: "Jam Bu Sari turun dari ±66 menjadi ±22 jam per bulan. Bagaimana menuliskannya <strong>dalam rupiah</strong>?",
    options: {
      a: "±Rp1,65 juta nilai waktu, bukan uang kas",
      b: "Perusahaan hemat Rp1,65 juta gaji setiap bulan",
      c: "Gaji Bu Sari dipotong mulai bulan depan",
      d: "Tidak dirupiahkan karena owner hanya peduli jam",
    },
    answer: "a",
    explain: "44 jam × Rp37.500 ≈ Rp1,65 juta adalah nilai waktu. Jam hemat bukan gaji hemat; katakan jam itu dipakai untuk apa (menagih piutang).",
  },
  {
    id: "0037-03", lesson: "0037", topic: "kom-before-after", type: "mc",
    prompt: "Apa yang membuat angka <strong>baseline</strong> bisa dipercaya?",
    options: {
      a: "Diperkirakan dev setelah aplikasi selesai dipakai oleh semua",
      b: "Diambil dari bulan tersibuk supaya selisihnya terlihat besar",
      c: "Ditanyakan ke Pak Hendra di akhir masa proyek",
      d: "Dicatat sebelum cutover dengan cara yang bisa diulang",
    },
    answer: "d",
    explain: "Baseline dicatat sebelum perubahan (catatan waktu Bu Sari seminggu sebelum cutover), lalu diukur ulang dengan cara dan periode yang sebanding.",
  },
  {
    id: "0037-04", lesson: "0037", topic: "kom-laporan-dampak", type: "mc",
    prompt: "Kenapa laporan dampak memuat baris <strong>belum berhasil</strong> (kontraktor belum kembali)?",
    options: {
      a: "Supaya Pak Hendra merasa kasihan dan menambah anggaran",
      b: "Membuat baris lain lebih dipercaya dan memandu prioritas",
      c: "Karena template laporan memang mewajibkan minimal satu kegagalan",
      d: "Supaya kesalahan bisa dilimpahkan ke bagian sales saja",
    },
    answer: "b",
    explain: "Laporan yang hanya berisi keberhasilan terdengar seperti promosi. Baris belum berhasil dan belum diukur juga menjadi alasan pekerjaan berikutnya (rekap piutang).",
  },
  {
    id: "0037-05", lesson: "0037", topic: "kom-before-after", type: "mc",
    prompt: "Jam Bu Sari turun karena aplikasi <strong>dan</strong> software akuntansi. Apa yang ditulis dev?",
    options: {
      a: "Keduanya disebut sebagai penyebab, dan keduanya memang dibutuhkan",
      b: "Seluruh penurunan diklaim sebagai hasil aplikasi buatan dev",
      c: "Baris itu dihapus karena penyebabnya tidak bisa dipisahkan",
      d: "Software akuntansi disebut sebagai satu-satunya penyebab penurunan jam",
    },
    answer: "a",
    explain: "Atribusi jujur: klaim penuh akan ketahuan, dan sesudah itu semua angka dev diragukan. Menyebut keduanya tetap menunjukkan nilai keputusan build/beli (lesson 0020).",
  },
  {
    id: "0037-06", lesson: "0037", topic: "kom-laporan-dampak", type: "mc",
    prompt: "Bagaimana laporan dampak satu halaman untuk Pak Hendra <strong>ditutup</strong>?",
    options: {
      a: "Ucapan terima kasih kepada semua staf terlibat",
      b: "Daftar teknologi yang dipakai untuk membangun aplikasinya",
      c: "Pernyataan bahwa proyek sudah sukses dan selesai",
      d: "Perbandingan dengan biaya, lalu keputusan yang berikutnya",
    },
    answer: "d",
    explain: "Nilai yang kembali (±Rp3,0–3,3 juta/bulan) dibandingkan dengan biaya aplikasi dan biaya masalah (±Rp4 juta), lalu keputusan yang dibutuhkan dan janji ukur ulang.",
  },
  {
    id: "0037-oral-1", lesson: "0037", topic: "kom-laporan-dampak", type: "oral",
    prompt: "\"Pak Hendra: Misalnya aplikasimu sudah jalan tiga bulan. Gimana saya tahu uang yang saya keluarkan untuk kamu itu kembali atau tidak?\" (90 detik)",
    sample: "Saya ukur terhadap masalah yang kita sepakati di awal, Pak, bukan jumlah order di aplikasi. Sebelum aplikasi dipakai, saya catat angka sebelumnya: berapa kali janji barang kosong sebulan, berapa jam Bu Sari mencocokkan order, berapa kali harga nego ditelepon. Tiga bulan kemudian saya ukur lagi dengan cara yang sama, di bulan yang sebanding. Lalu saya terjemahkan ke rupiah dengan asumsi yang Bapak setujui, misalnya margin semen, dan saya pisahkan waktu staf yang kembali dari uang yang benar-benar masuk. Kalau ada yang berubah karena hal lain, seperti software akuntansi, saya sebut. Yang belum berhasil juga saya tulis. Hasilnya satu halaman, saya bandingkan dengan biaya aplikasinya, dan ditutup dengan apa yang perlu Bapak putuskan berikutnya.",
    checklist: [
      "Mengukur terhadap masalah awal, bukan angka pemakaian aplikasi",
      "Menyebut baseline yang dicatat sebelum perubahan",
      "Membandingkan dengan ukuran dan periode yang sebanding",
      "Menerjemahkan ke rupiah dengan asumsi, memisahkan nilai waktu dari uang kas",
      "Menyebut atribusi jujur dan yang belum berhasil",
      "Membandingkan dengan biaya dan menutup dengan keputusan berikutnya",
    ],
  },
]);
