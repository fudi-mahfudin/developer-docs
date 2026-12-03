// Soal lesson 0024 (track Sole Dev, modul Keputusan teknis): catatan keputusan ringan (konteks, pilihan, alasan,
// konsekuensi, tinjau ulang, siapa yang memutuskan) untuk diri sendiri dan penerus, dan menjelaskan keputusan ke owner.
// Perusahaan fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "putus-catatan-keputusan": "Keputusan teknis: catatan keputusan ringan untuk diri sendiri dan penerus",
  "putus-menjelaskan-keputusan": "Keputusan teknis: menjelaskan keputusan ke owner",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0024-01", lesson: "0024", topic: "putus-catatan-keputusan", type: "mc",
    prompt: "Keputusan mana yang <strong>paling</strong> perlu dibuatkan catatan keputusan?",
    options: {
      a: "Nama variabel di satu bagian kode",
      b: "Warna tombol kirim di form order",
      c: "Build ringan versus membeli SaaS inventori",
      d: "Jam berapa dev memasang pembaruan kecil",
    },
    answer: "c",
    explain: "Catatan dibuat untuk keputusan yang mahal dibalik atau pasti ditanyakan: build vs buy, stack, tempat data, integrasi, pengecualian keamanan. Pilihan kecil tidak perlu.",
  },
  {
    id: "0024-02", lesson: "0024", topic: "putus-menjelaskan-keputusan", type: "mc",
    prompt: "Pesan WA ke Pak Hendra setelah keputusan diambil sebaiknya berisi apa?",
    options: {
      a: "Salinan lengkap catatan keputusan beserta semua istilah teknisnya",
      b: "Keputusan, alasan, yang dikorbankan, dan kapan dibahas lagi",
      c: "Ucapan terima kasih saja karena keputusan sudah diambil",
      d: "Daftar teknologi yang dipakai beserta nomor versi terbarunya",
    },
    answer: "b",
    explain: "Empat kalimat dalam bahasa owner: apa yang diputuskan, alasannya dalam uang dan waktu, apa yang dikorbankan, dan syarat kapan dibahas lagi.",
  },
  {
    id: "0024-03", lesson: "0024", topic: "putus-catatan-keputusan", type: "mc",
    prompt: "Keputusan KT-001 berubah karena ada SaaS yang sekarang bisa muat sebagian. Apa yang dilakukan pada catatannya?",
    options: {
      a: "Tulis catatan baru; yang lama berstatus \"Diganti oleh\"",
      b: "Edit isi KT-001 supaya sesuai keputusan yang baru",
      c: "Hapus KT-001 karena sudah tidak berlaku sama sekali",
      d: "Biarkan saja, keputusan baru cukup diingat oleh dev",
    },
    answer: "a",
    explain: "Catatan lama tidak diedit. Catatan baru ditulis dan yang lama ditandai \"Diganti oleh KT-00x\", supaya riwayat alasan tetap terbaca oleh penerus.",
  },
  {
    id: "0024-04", lesson: "0024", topic: "putus-menjelaskan-keputusan", type: "mc",
    prompt: "Delapan bulan kemudian Pak Hendra bertanya \"kenapa dulu kita bikin sendiri?\". Respons mana yang tepat?",
    options: {
      a: "\"Karena lebih fleksibel, Pak, saya sudah lupa detailnya.\"",
      b: "\"Itu sudah diputuskan, Pak, tidak perlu dibahas lagi.\"",
      c: "\"Kalau Bapak mau ganti, saya ikut saja, Pak.\"",
      d: "\"Saya buka catatannya, lalu cek syarat tinjau ulang.\"",
    },
    answer: "d",
    explain: "Jawaban dari catatan menyebut pilihan yang dicoba, kriteria yang gagal, dan siapa yang memutuskan. Syarat tinjau ulang mengubah pertanyaan menjadi langkah yang jelas.",
  },
  {
    id: "0024-05", lesson: "0024", topic: "putus-catatan-keputusan", type: "mc",
    prompt: "Bagian <strong>\"Tinjau ulang kalau\"</strong> di catatan keputusan berguna terutama untuk siapa dan apa?",
    options: {
      a: "Untuk vendor, agar tahu kapan menawarkan produk baru",
      b: "Untuk penerus, agar tahu kapan boleh mengganti keputusan",
      c: "Untuk auditor pajak, agar laporan keuangan tetap lengkap",
      d: "Untuk dev, agar bisa menunda pekerjaan yang sulit",
    },
    answer: "b",
    explain: "Syarat tinjau ulang mengubah keputusan menjadi hipotesis: penerus tidak takut mengubah dan tidak mengubah tanpa alasan, owner tahu kapan pertanyaannya layak dibuka.",
  },
  {
    id: "0024-06", lesson: "0024", topic: "putus-menjelaskan-keputusan", type: "mc",
    prompt: "Kenapa catatan keputusan CV Maju Bersama menulis <strong>\"Diputuskan oleh: Pak Hendra\"</strong>?",
    options: {
      a: "Supaya dev bisa menyalahkan owner kalau keputusan salah",
      b: "Karena template dari internet memang mewajibkan kolom tersebut",
      c: "Menunjukkan peran: dev yang menyajikan, owner yang memutuskan",
      d: "Supaya Pak Hendra wajib membaca semua catatan teknis",
    },
    answer: "c",
    explain: "Dev menyajikan pilihan dan trade-off, owner memutuskan karena owner menanggung biaya dan risikonya. Catatan menjaga kejelasan peran itu bertahun-tahun kemudian.",
  },
  {
    id: "0024-oral-1", lesson: "0024", topic: "putus-menjelaskan-keputusan", type: "oral",
    prompt: "\"Pak Hendra: Teman saya pakai aplikasi jadi dan katanya murah. Kenapa dulu kamu bikin sendiri? Jangan-jangan cuma karena kamu senang ngoding.\" (90 detik)",
    sample: "Pertanyaan wajar, Pak. Saya buka catatan keputusannya. Waktu itu kita mencoba spreadsheet dan dua aplikasi jadi. Spreadsheet membuat harga nego terlihat semua sales; aplikasi jadi tidak bisa mencatat truk yang muat sebagian, dan menyembunyikan harga nego hanya di paket termahal. Biaya tiga tahunnya juga lebih rendah kalau dibuat sendiri, walaupun selisihnya tidak besar. Bapak yang memutuskan waktu itu, dan saya tulis juga yang kita korbankan: saya perlu sekitar dua hari sebulan merawatnya. Salah satu syarat untuk meninjau ulang memang kalau ada aplikasi jadi yang sudah bisa muat sebagian. Minggu ini saya cek aplikasi teman Bapak dengan kasus yang sama, lalu saya laporkan, termasuk biaya pindahnya.",
    checklist: [
      "Tidak defensif dan menerima pertanyaan sebagai wajar",
      "Menjawab dari catatan, bukan ingatan atau kesan",
      "Menyebut pilihan yang dulu dicoba dan kriteria yang gagal",
      "Menyebut siapa yang memutuskan dan apa yang dikorbankan",
      "Menghubungkan pertanyaan owner dengan syarat tinjau ulang",
      "Menawarkan langkah konkret (cek dengan kasus yang sama, hitung biaya pindah)",
    ],
  },
]);
