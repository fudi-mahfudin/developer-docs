// Soal lesson 0011 (track Sole Dev, modul Menggali kebutuhan): catatan kebutuhan satu halaman, karakteristik requirement
// yang baik (ISO/IEC/IEEE 29148, lihat Sumber di lesson), playback. Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "gali-catatan-kebutuhan": "Gali kebutuhan: catatan kebutuhan satu halaman dan karakteristik requirement",
  "gali-playback": "Gali kebutuhan: playback \"jadi yang saya tangkap…\"",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0011-01", lesson: "0011", topic: "gali-catatan-kebutuhan", type: "mc",
    prompt: "Kebutuhan mana yang paling <strong>bisa diperiksa</strong> (verifiable)?",
    options: {
      a: "\"Order mudah diisi oleh semua sales\"",
      b: "\"Aplikasi order terasa cepat dan nyaman\"",
      c: "\"Order terkirim ±1 menit dari HP\"",
      d: "\"Form order dibuat sesederhana mungkin saja\"",
    },
    answer: "c",
    explain: "Requirement yang bisa diperiksa punya cara mengecek apakah sudah terpenuhi. \"Mudah\", \"cepat\", dan \"sederhana\" akan diperdebatkan; \"±1 menit dari HP\" bisa diukur.",
  },
  {
    id: "0011-02", lesson: "0011", topic: "gali-playback", type: "mc",
    prompt: "Kalimat penutup playback mana yang paling tepat?",
    options: {
      a: "\"Apa yang saya lewatkan atau salah tangkap?\"",
      b: "\"Betul, kan, Pak? Kita sepakat ya sekarang?\"",
      c: "\"Kalau tidak ada pertanyaan, saya mulai coding.\"",
      d: "\"Saya rasa sudah jelas semua, Pak, ya?\"",
    },
    answer: "a",
    explain: "Pertanyaan terbuka mengundang koreksi. \"Betul, kan?\" hanya mengundang \"betul\", dan langsung coding melewatkan kesempatan menemukan kebutuhan terakhir.",
  },
  {
    id: "0011-03", lesson: "0011", topic: "gali-catatan-kebutuhan", type: "mc",
    prompt: "\"Form order cepat dan bisa offline dan cetak invoice.\" Karakteristik mana yang dilanggar kebutuhan ini?",
    options: {
      a: "Feasible: mustahil dibangun dengan biaya yang ada",
      b: "Necessary: tidak ada masalah yang diselesaikan olehnya",
      c: "Correct: isinya bertentangan dengan permintaan dari owner",
      d: "Singular: tiga kebutuhan digabung dalam satu baris",
    },
    answer: "d",
    explain: "Satu kebutuhan per baris. Tiga hal dalam satu kalimat tidak bisa diprioritaskan, diestimasi, atau diperiksa secara terpisah.",
  },
  {
    id: "0011-04", lesson: "0011", topic: "gali-playback", type: "mc",
    prompt: "Saat playback, Pak Hendra menambahkan \"saya juga mau lihat piutang\". Respons mana yang tepat?",
    options: {
      a: "Menolak karena sesi wawancaranya sudah selesai",
      b: "Mencatat terpisah dan membawanya ke prioritisasi",
      c: "Diam-diam memasukkannya ke scope yang sekarang",
      d: "Mengulang seluruh wawancara dari awal lagi",
    },
    answer: "b",
    explain: "Permintaan baru di akhir itu biasa. Ia tidak ditolak dan tidak diselipkan diam-diam ke scope; ia dicatat di bagian \"Terbuka\" dan dibawa ke prioritisasi.",
  },
  {
    id: "0011-05", lesson: "0011", topic: "gali-catatan-kebutuhan", type: "mc",
    prompt: "Kenapa sole developer menulis catatan kebutuhan <strong>satu halaman</strong>, bukan dokumen spesifikasi tebal?",
    options: {
      a: "Cukup pendek dibaca owner, cukup lengkap untuk scope",
      b: "Standar ISO melarang dokumen lebih dari satu halaman",
      c: "Owner memang tidak boleh tahu detail kebutuhan teknisnya",
      d: "Dokumen tebal hanya untuk perusahaan dengan tim IT",
    },
    answer: "a",
    explain: "Dokumen tebal tidak dibaca dan harus Anda perbarui sendiri; tanpa catatan, kesepakatan hilang. Satu halaman dibaca owner dan menjadi bahan scope dan estimasi.",
  },
  {
    id: "0011-06", lesson: "0011", topic: "gali-playback", type: "mc",
    prompt: "Apa yang <strong>sebaiknya</strong> ada dalam playback di akhir babak gali kebutuhan?",
    options: {
      a: "Seluruh isi catatan kebutuhan, dibacakan baris demi baris",
      b: "Usulan stack teknologi beserta alasan pemilihan dan harganya",
      c: "Masalah dengan angka, akar, terdampak, yang belum diketahui",
      d: "Daftar fitur aplikasi milik kompetitor sebagai bahan pembanding",
    },
    answer: "c",
    explain: "Playback singkat: masalah dengan angka, akar, siapa terdampak, dan yang belum diketahui, dalam bahasa persona. Bukan membacakan seluruh catatan atau melompat ke teknologi.",
  },
  {
    id: "0011-oral-1", lesson: "0011", topic: "gali-playback", type: "oral",
    prompt: "\"Pak Hendra: Oke, sudah banyak yang kamu tanyakan. Jadi apa kesimpulanmu?\" (90 detik)",
    sample: "Jadi yang saya tangkap, Pak: masalah utamanya sales menjanjikan stok yang ternyata tidak ada, bulan ini dua kali, dan satu pelanggan pindah ke Toko Sumber Jaya. Akarnya, barang keluar baru dicatat sore karena file stok terkunci, titipan tidak tercatat, dan order lewat WA tidak seragam. Yang paling terdampak Dodi, Bu Rina, dan Bu Sari, yang menghabiskan sekitar tiga jam sehari untuk mencocokkan order. Keputusan akhirnya di Bapak. Yang belum saya tahu: apakah spreadsheet yang dirapikan sudah cukup, atau perlu aplikasi; itu yang mau saya uji dulu. Apa yang saya lewatkan atau salah tangkap, Pak? Setelah itu saya kirim catatan satu halamannya ke Bapak.",
    checklist: [
      "Membuka dengan \"jadi yang saya tangkap…\", bukan langsung solusi",
      "Menyebut masalah dengan angka atau kejadian nyata",
      "Menyebut akar masalah, bukan hanya gejala",
      "Menyebut siapa terdampak dan siapa pengambil keputusan",
      "Menyebut apa yang belum diketahui",
      "Menutup dengan pertanyaan terbuka untuk koreksi dan janji catatan tertulis",
    ],
  },
]);
