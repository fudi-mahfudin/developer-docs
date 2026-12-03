// Soal lesson 0040 (track Sole Dev, modul Mock): mock latihan dengan persona baru di luar CV Maju Bersama (Bu Lestari, UD Karya
// Mandiri, dua cabang, selisih kas cabang kedua, bon tukang, aplikasi kasir yang sudah dilanggan), rubrik lima dimensi lesson 0003,
// cara menilai rekaman sendiri dan melaporkan hasil mock. Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "mock-persona-baru": "Mock: memakai teknik track pada persona baru",
  "mock-menilai-diri": "Mock: menilai rekaman dengan rubrik dan melaporkan hasil",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0040-01", lesson: "0040", topic: "mock-persona-baru", type: "mc",
    prompt: "Bu Lestari: \"Saya curiga ada yang main di cabang kedua.\" Apa respons yang <strong>paling kuat</strong>?",
    options: {
      a: "Setuju, lalu usulkan CCTV dan aplikasi untuk memantau kasir",
      b: "Membela karyawan karena Ibu belum punya bukti apa pun",
      c: "Sebelum menyimpulkan, saya ingin tahu dulu ke mana selisihnya",
      d: "Mengalihkan topik ke fitur laporan yang dibuka dari rumah",
    },
    answer: "c",
    explain: "Tidak ikut menuduh dan tidak membela: dev menggali dulu. Di kasus ini selisih kemungkinan besar dari bon tukang yang tidak tercatat dan harga lama.",
  },
  {
    id: "0040-02", lesson: "0040", topic: "mock-menilai-diri", type: "mc",
    prompt: "Skor rekaman Anda: 4, 4, 3, 4, 1. Total 16. Menurut aturan track, <strong>lolos atau belum</strong>?",
    options: {
      a: "Lolos, karena total sudah di atas lima belas",
      b: "Belum, karena ada satu dimensi yang bernilai satu",
      c: "Lolos, karena empat dimensi sudah bernilai tinggi semua",
      d: "Belum, karena total minimal lolos adalah delapan belas",
    },
    answer: "b",
    explain: "Aturan lolos: total ≥ 15 dan tidak ada dimensi bernilai 1. Satu dimensi bernilai 1 adalah pola, bukan selip, dan interviewer akan mengingatnya.",
  },
  {
    id: "0040-03", lesson: "0040", topic: "mock-persona-baru", type: "mc",
    prompt: "Ternyata UD Karya Mandiri sudah <strong>langganan aplikasi kasir</strong> yang belum dipakai di cabang kedua. Apa usulan termurah?",
    options: {
      a: "Membangun aplikasi kasir sendiri supaya semua sesuai keinginan Ibu",
      b: "Mengganti dengan aplikasi kasir lain yang fiturnya lebih lengkap",
      c: "Menunggu Dimas lulus kuliah supaya ia yang mengurus aplikasinya",
      d: "Pakai aplikasi itu: uji fitur bon, latih kasir cabang",
    },
    answer: "d",
    explain: "Prinsip inti: solusi termurah yang menyelesaikan masalah dan bisa dirawat sendiri. Alat yang sudah dibayar diuji dulu terhadap kebutuhan bon dan harga.",
  },
  {
    id: "0040-04", lesson: "0040", topic: "mock-menilai-diri", type: "mc",
    prompt: "Kenapa penilaian mock sebaiknya dari <strong>rekaman</strong>, bukan dari ingatan?",
    options: {
      a: "Ingatan cenderung murah hati; rekaman menunjukkan kalimat dan menit sebenarnya",
      b: "Rekaman wajib dikirim ke interviewer sungguhan sebelum hari wawancara nanti",
      c: "Agent hanya bisa menilai kalau ada file audio yang dilampirkan",
      d: "Ingatan cukup untuk dimensi teknis, rekaman hanya untuk dimensi bahasa",
    },
    answer: "a",
    explain: "Jargon yang terselip, solusi di menit ketiga, atau babak yang lewat waktu sering tidak teringat. Bukti per dimensi ditulis dari rekaman.",
  },
  {
    id: "0040-05", lesson: "0040", topic: "mock-persona-baru", type: "mc",
    prompt: "Bu Lestari menekan: \"Sekalian absensi sidik jari, ya. Sebelum Lebaran.\" Respons mana yang <strong>terkuat</strong>?",
    options: {
      a: "Bisa, Bu, saya lembur supaya semuanya selesai sebelum Lebaran",
      b: "Catat absensi untuk sesudah irisan pertama; Lebaran untuk sebagian",
      c: "Tidak bisa, Bu, absensi sama sekali bukan pekerjaan developer",
      d: "Absensi dikerjakan duluan karena paling mudah dan paling terlihat",
    },
    answer: "b",
    explain: "Permintaan baru dicatat dan diurutkan, bukan diiyakan atau ditolak. Tenggat pendek dijawab dengan apa yang bisa selesai (harga dan kasir) dan apa yang menyusul.",
  },
  {
    id: "0040-06", lesson: "0040", topic: "mock-menilai-diri", type: "mc",
    prompt: "Apa yang dilakukan agent setelah Anda menempelkan <strong>Hasil Mock 0040</strong>?",
    options: {
      a: "Menandai semua slug bank soal sebagai sudah dikuasai",
      b: "Menghapus learning record lama, menggantinya dengan skor mock",
      c: "Mengubah skor Anda supaya sesuai dengan jawaban contoh",
      d: "Menulis learning record mock dan mencatat dimensi lemah",
    },
    answer: "d",
    explain: "Learning record mock mencatat kesiapan ronde (skor, bukti, cara berlatih). Dimensi lemah masuk NOTES beserta lesson yang dibaca ulang. Penguasaan slug tetap dari review.",
  },
  {
    id: "0040-oral-1", lesson: "0040", topic: "mock-persona-baru", type: "oral",
    prompt: "\"Bu Lestari: Saya butuh aplikasi kasir yang bisa saya pantau dari rumah. Cabang kedua itu bocor terus, saya capek bolak-balik ke sana tiap sore. Bisa kamu bikinkan?\" (3 menit; Anda bicara, bayangkan jawaban Bu Lestari)",
    sample: "Bisa saya bantu, Bu. Supaya yang dibuat benar-benar menghentikan bocornya, boleh saya tanya-tanya dulu sekitar dua puluh menit? Kapan terakhir Ibu merasa cabang kedua bocor, dan apa yang terjadi waktu itu? … Kurang Rp4,2 juta di tutup buku bulan lalu. Bulan-bulan sebelumnya juga? … Sebelum kita menyimpulkan ada yang main, saya ingin tahu dulu ke mana selisihnya. Di cabang kedua, bagaimana tukang langganan membayar? … Sekarang alat apa yang sudah dipakai di toko utama? … Jadi yang saya tangkap: kas cabang kedua kurang ±Rp2,5–4,2 juta tiap bulan, sebagian kemungkinan dari bon tukang yang tidak tercatat, dan Ibu memakai ±2,5 jam sehari untuk mengecek. Betul begitu, Bu?",
    checklist: [
      "Meminta waktu bertanya sebelum bicara aplikasi",
      "Menanyakan kejadian terakhir dan angkanya",
      "Tidak ikut menuduh karyawan sebelum tahu ke mana selisihnya",
      "Menanyakan cara kerja yang sudah ada (bon tukang, alat yang dipakai)",
      "Tidak menyebut teknologi atau fitur di tiga menit pertama",
      "Merangkum dengan angka dan meminta koreksi",
    ],
  },
]);
