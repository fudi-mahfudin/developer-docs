// Soal lesson 0030 (track Sole Dev, modul Delivery & operasional): data pribadi pelanggan menurut UU No. 27 Tahun 2022 (definisi
// Pasal 1, dasar pemrosesan Pasal 20, prinsip Pasal 16 ayat (2), akses Pasal 7/32) dan kebocoran (pemberitahuan tertulis
// 3 x 24 jam, Pasal 46). Perusahaan dan kejadian fiktif; bukan nasihat hukum. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "ops-data-pribadi": "Delivery & operasional: data pribadi pelanggan dan dasar pemrosesan",
  "ops-kebocoran-data": "Delivery & operasional: kebocoran data dan pemberitahuan",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0030-01", lesson: "0030", topic: "ops-data-pribadi", type: "mc",
    prompt: "Dalam UU PDP, siapa <strong>Pengendali Data Pribadi</strong> untuk data pelanggan di aplikasi order–stok?",
    options: {
      a: "Dev, karena dia yang membuat aplikasi itu",
      b: "Penyedia hosting, karena datanya ada di servernya",
      c: "CV Maju Bersama, yang menentukan tujuan pemrosesan",
      d: "Pelanggan, karena data itu milik mereka sendiri",
    },
    answer: "c",
    explain: "Pengendali adalah pihak yang menentukan tujuan dan melakukan kendali pemrosesan (Pasal 1 angka 4). Pelanggan adalah Subjek Data Pribadi; penyedia layanan yang memproses atas nama perusahaan adalah prosesor.",
  },
  {
    id: "0030-02", lesson: "0030", topic: "ops-kebocoran-data", type: "mc",
    prompt: "Menurut Pasal 46 ayat (1) UU PDP, kapan pemberitahuan tertulis atas kegagalan pelindungan data paling lambat disampaikan?",
    options: {
      a: "3 x 24 jam, ke subjek dan lembaga",
      b: "Akhir bulan, bersama dengan laporan keuangan bulanan perusahaan",
      c: "Hanya kalau sudah ada pelanggan yang mengeluh dulu",
      d: "30 hari, hanya kepada pemilik perusahaan itu saja",
    },
    answer: "a",
    explain: "Pemberitahuan tertulis paling lambat 3 x 24 jam kepada Subjek Data Pribadi dan lembaga; isinya minimal data yang terungkap, kapan dan bagaimana, serta upaya penanganan dan pemulihan (ayat (2)).",
  },
  {
    id: "0030-03", lesson: "0030", topic: "ops-data-pribadi", type: "mc",
    prompt: "Pak Hendra meminta daftar nomor HP kontraktor diekspor untuk promo supplier. Tanggapan dev yang tepat?",
    options: {
      a: "Langsung mengekspor semuanya, karena owner yang meminta",
      b: "Menolak tegas dan melaporkan owner ke lembaga",
      c: "Mengekspor semua data, termasuk alamat proyek pelanggan",
      d: "Menanyakan dasar pemrosesan, mengusulkan minta persetujuan pelanggan",
    },
    answer: "d",
    explain: "Data dikumpulkan untuk mengirim barang; promosi oleh pihak lain adalah tujuan berbeda dan butuh dasar pemrosesan (Pasal 20). Dev memberi pilihan aman, owner memutuskan, sebaiknya dengan konsultan hukum.",
  },
  {
    id: "0030-04", lesson: "0030", topic: "ops-kebocoran-data", type: "mc",
    prompt: "File ekspor pelanggan terkirim ke grup WA yang ada orang luarnya. Langkah <strong>pertama</strong> dev?",
    options: {
      a: "Menunggu dulu apakah ada pelanggan yang merasa dirugikan",
      b: "Menghentikan penyebaran, lalu mengabari Pak Hendra hari itu",
      c: "Menghapus log supaya tidak ada jejak kejadian ini",
      d: "Langsung mengirim pengumuman sendiri ke semua pelanggan perusahaan",
    },
    answer: "b",
    explain: "Hentikan penyebaran (tarik pesan, minta hapus), lalu kabari pengambil keputusan dengan fakta. Pemberitahuan resmi diputuskan owner; dev menyiapkan isinya dari inventaris dan log.",
  },
  {
    id: "0030-05", lesson: "0030", topic: "ops-data-pribadi", type: "mc",
    prompt: "Prinsip Pasal 16 ayat (2) UU PDP mana yang paling langsung mengarahkan dev <strong>tidak menambah kolom</strong> \"siapa tahu perlu\"?",
    options: {
      a: "Pengumpulan data dilakukan secara terbatas dan spesifik",
      b: "Pemrosesan dilakukan secara bertanggung jawab dan jelas",
      c: "Pemrosesan juga memberitahukan kegagalan pelindungan data pribadi",
      d: "Data diperbaiki kalau ada permintaan dari subjek",
    },
    answer: "a",
    explain: "Huruf a: pengumpulan dilakukan secara terbatas dan spesifik, sah secara hukum, dan transparan. Data yang tidak dikumpulkan tidak bisa bocor.",
  },
  {
    id: "0030-06", lesson: "0030", topic: "ops-kebocoran-data", type: "mc",
    prompt: "Kenapa inventaris data dan log harus ada <strong>sebelum</strong> kebocoran terjadi?",
    options: {
      a: "Karena lembaga memeriksa inventaris itu setiap bulan",
      b: "Karena tanpa itu aplikasi tidak bisa dijalankan",
      c: "Karena pemberitahuan butuh data apa, kapan, bagaimana",
      d: "Karena pelanggan meminta salinannya setiap ada order",
    },
    answer: "c",
    explain: "Pasal 46 ayat (2) meminta isi minimal: data yang terungkap, kapan dan bagaimana, dan upaya penanganan. Dalam 3 x 24 jam itu hanya bisa dijawab kalau inventaris dan log sudah ada.",
  },
  {
    id: "0030-oral-1", lesson: "0030", topic: "ops-data-pribadi", type: "oral",
    prompt: "\"Pak Hendra: Supplier semen minta daftar kontraktor kita sama nomor HP-nya, buat promo. Tolong ekspor dari aplikasi ya, hari ini.\" (90 detik)",
    sample: "Bisa secara teknis, Pak, tapi ada yang perlu Bapak putuskan dulu. Nomor HP itu kita kumpulkan untuk mengirim barang. Memberikannya ke perusahaan lain untuk promosi adalah tujuan yang berbeda, dan Undang-Undang Pelindungan Data Pribadi mewajibkan perusahaan punya dasar untuk setiap pemrosesan. Saya bukan ahli hukum, jadi saya tidak mau memutuskannya. Yang aman: admin order tanya dulu lewat WA ke tiap kontraktor, boleh tidak nomornya diberikan ke supplier. Yang setuju saja yang kita berikan, persetujuannya saya catat, dan yang dikirim hanya nama dan nomor, tanpa alamat proyek atau riwayat order. Kalau Bapak ingin lebih pasti, tanyakan ke konsultan hukum. Hari ini saya bisa siapkan template pesannya.",
    checklist: [
      "Memisahkan \"bisa secara teknis\" dari \"boleh\"",
      "Menyebut bahwa tujuan baru butuh dasar pemrosesan (UU PDP)",
      "Mengembalikan keputusan ke owner dan menyarankan konsultan hukum",
      "Menawarkan jalan yang aman (persetujuan pelanggan, dicatat)",
      "Membatasi data yang dikirim seminimal mungkin",
      "Menutup dengan langkah konkret yang bisa dikerjakan hari itu",
    ],
  },
]);
