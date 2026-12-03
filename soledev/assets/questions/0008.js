// Soal lesson 0008 (track Sole Dev, modul Menggali kebutuhan): kebutuhan yang bertentangan, peta stakeholder,
// pengambil keputusan. Perusahaan dan angka fiktif, tanpa cite. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "gali-kebutuhan-bertentangan": "Gali kebutuhan: mendamaikan kebutuhan yang bertentangan",
  "gali-pengambil-keputusan": "Gali kebutuhan: peta stakeholder dan pengambil keputusan",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0008-01", lesson: "0008", topic: "gali-kebutuhan-bertentangan", type: "mc",
    prompt: "Dodi minta form order \"isiannya sedikit\", Bu Sari minta \"semua kolom wajib\". Apa langkah pertama yang tepat?",
    options: {
      a: "Ikuti Bu Sari, data keuangan lebih penting",
      b: "Ikuti Dodi, pemakai utama form order itu",
      c: "Bawa keduanya mentah-mentah ke Pak Hendra sekarang",
      d: "Pisahkan yang diminta dari yang sebenarnya dibutuhkan",
    },
    answer: "d",
    explain: "Bu Sari butuh harga, satuan, dan pelanggan yang benar, dan itu tidak harus diketik Dodi. Sebagian besar konflik hilang setelah keinginan dipisahkan dari kebutuhan.",
  },
  {
    id: "0008-02", lesson: "0008", topic: "gali-pengambil-keputusan", type: "mc",
    prompt: "Kapan sebaiknya dev menanyakan siapa pengambil keputusan kalau kebutuhan staf berbeda?",
    options: {
      a: "Di awal, sebelum ada konflik yang muncul",
      b: "Setelah konflik ramai di grup WA kantor",
      c: "Setelah sistemnya selesai dibangun dan mulai dipakai",
      d: "Tidak perlu, karena dev yang paling paham",
    },
    answer: "a",
    explain: "Ditanyakan di awal dengan kalimat netral, peran jadi jelas sebelum ada pihak yang merasa dikalahkan: dev menyajikan trade-off, owner memutuskan.",
  },
  {
    id: "0008-03", lesson: "0008", topic: "gali-kebutuhan-bertentangan", type: "mc",
    prompt: "Konflik yang tersisa adalah harga nego. Bentuk mana yang paling tepat dibawa ke Pak Hendra?",
    options: {
      a: "\"Dodi mau begini, Bu Sari mau begitu.\"",
      b: "\"Dua pilihan, masing-masing dengan menit dan dampaknya.\"",
      c: "\"Saya sudah putuskan, Pak, tinggal Bapak setujui.\"",
      d: "\"Terserah Bapak, saya ikut yang mana pun.\"",
    },
    answer: "b",
    explain: "Owner memutuskan lebih cepat dari pilihan terukur daripada dari keluhan. Dev boleh merekomendasikan, tetapi tidak memutuskan sendiri dan tidak lepas tangan.",
  },
  {
    id: "0008-04", lesson: "0008", topic: "gali-pengambil-keputusan", type: "mc",
    prompt: "Kolom mana di peta stakeholder yang paling penting diisi dari hasil wawancara dan observasi?",
    options: {
      a: "Jabatan resmi setiap orang di struktur organisasi",
      b: "Nomor HP setiap orang supaya mudah dihubungi",
      c: "Yang ia butuhkan, bukan yang ia minta",
      d: "Lama setiap orang sudah bekerja di perusahaan",
    },
    answer: "c",
    explain: "\"Yang ia minta\" sering bertentangan; \"yang ia butuhkan\" adalah bahan untuk mencari cara yang memenuhi beberapa pihak sekaligus.",
  },
  {
    id: "0008-05", lesson: "0008", topic: "gali-kebutuhan-bertentangan", type: "mc",
    prompt: "Pak Hendra bertanya \"Kalau menurut kamu?\" saat memilih aturan harga nego. Respons mana yang tepat?",
    options: {
      a: "Menolak berpendapat karena itu bukan wewenang dev",
      b: "Langsung memutuskan dan memberi tahu tim sales",
      c: "Memilih yang paling sedikit pekerjaan untuk dev",
      d: "Memberi rekomendasi beralasan, keputusan tetap di owner",
    },
    answer: "d",
    explain: "Dev boleh punya rekomendasi dan alasannya, tetapi aturan kerja sales adalah keputusan owner dan sebaiknya disampaikan owner sendiri.",
  },
  {
    id: "0008-06", lesson: "0008", topic: "gali-pengambil-keputusan", type: "mc",
    prompt: "Siapa stakeholder di CV Maju Bersama yang paling mudah terlupa di peta stakeholder?",
    options: {
      a: "Admin order yang menjawab WA para sales",
      b: "Pak Hendra yang memutuskan anggaran dan scope",
      c: "Bu Sari yang membuat invoice dari order",
      d: "Dodi yang mengirim order dari lokasi proyek",
    },
    answer: "a",
    explain: "Orang tanpa suara (admin order, sopir) terdampak sistem tetapi jarang ditanya. Peta stakeholder membuat mereka terlihat.",
  },
  {
    id: "0008-oral-1", lesson: "0008", topic: "gali-kebutuhan-bertentangan", type: "oral",
    prompt: "\"Dodi: Pokoknya form order jangan banyak isian, Mas. Bu Sari minta macam-macam, saya di lapangan tidak sempat.\" (60 detik)",
    sample: "Saya catat, Dod, cepat dari HP itu memang penting. Boleh cerita order terakhir yang kamu kirim dari proyek: berapa lama, dan bagian mana yang paling repot? Yang Bu Sari butuhkan sebenarnya harga, satuan, dan pelanggan yang benar. Sebagian besar bisa dipilih dari daftar dan terisi otomatis, jadi kamu tidak perlu mengetiknya. Kalau masih ada yang bertabrakan, misalnya harga nego, saya tidak akan memutuskan sendiri: saya bawa dua pilihannya ke Pak Hendra, termasuk berapa menit tambahannya buat kamu, dan beliau yang memutuskan. Hasilnya saya kabari ke kamu dan Bu Sari.",
    checklist: [
      "Tidak langsung menjanjikan \"isian sedikit\" kepada Dodi",
      "Tidak menyalahkan Bu Sari atau memihak salah satu",
      "Menanyakan kejadian nyata (order terakhir) untuk mengukur kebutuhan Dodi",
      "Memisahkan yang diminta dari yang dibutuhkan, mencari cara memenuhi keduanya",
      "Menyebut pengambil keputusan (Pak Hendra) untuk konflik yang tersisa",
      "Berjanji membawa pilihan dengan konsekuensi dan mengabari kedua pihak",
    ],
  },
]);
