// Soal lesson 0012 (track Sole Dev, modul Scope & estimasi): user story ringan dari catatan kebutuhan K1–K8 dan
// acceptance criteria dalam bahasa owner. Perusahaan dan angka fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "scope-user-story": "Scope: user story ringan \"Sebagai…, saya ingin…, supaya…\"",
  "scope-acceptance-criteria": "Scope: acceptance criteria dalam bahasa owner",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0012-01", lesson: "0012", topic: "scope-user-story", type: "mc",
    prompt: "User story mana yang paling baik untuk K3 (sales melihat stok bebas dari HP)?",
    options: {
      a: "\"Sebagai user, saya ingin modul stok yang lengkap, bagus, dan mudah dipakai\"",
      b: "\"Sebagai developer, saya ingin tabel stok tersinkron real-time di server cloud kita\"",
      c: "\"Sebagai sales, saya ingin melihat stok bebas, supaya tidak menjanjikan barang habis\"",
      d: "\"Sistem menampilkan stok di HP untuk semua orang di kantor dan gudang\"",
    },
    answer: "c",
    explain: "Story yang baik menyebut orang nyata (sales), apa yang bisa ia lakukan dengan istilah glosarium bersama (stok bebas), dan manfaat bisnisnya (tidak menjanjikan barang habis).",
  },
  {
    id: "0012-02", lesson: "0012", topic: "scope-acceptance-criteria", type: "mc",
    prompt: "Acceptance criteria mana yang ditulis <strong>dalam bahasa owner</strong>?",
    options: {
      a: "\"Kalau stok 145, titipan 60, dijanjikan 20, Dodi melihat 65 sak\"",
      b: "\"Endpoint stok mengembalikan JSON dengan kolom qty_free dalam waktu 200 ms\"",
      c: "\"Fitur stok bebas berfungsi dengan baik dan stabil di semua perangkat\"",
      d: "\"Unit test untuk perhitungan stok bebas lulus seratus persen tanpa error\"",
    },
    answer: "a",
    explain: "Criteria dalam bahasa owner memakai angka dan istilah bisnis yang bisa dicek Pak Hendra dari HP. Endpoint dan unit test hanya bisa diperiksa dev; \"berfungsi dengan baik\" tidak bisa diperiksa siapa pun.",
  },
  {
    id: "0012-03", lesson: "0012", topic: "scope-user-story", type: "mc",
    prompt: "Anda tidak bisa mengisi bagian <strong>\"supaya…\"</strong> pada sebuah story. Apa artinya?",
    options: {
      a: "Bagian itu memang opsional dan boleh dikosongkan saja",
      b: "Story harus ditulis ulang memakai istilah teknis saja",
      c: "Story itu perlu dipecah menjadi tiga story kecil",
      d: "Kebutuhannya mungkin tidak perlu; tanyakan lagi sebelum dibangun",
    },
    answer: "d",
    explain: "Bagian \"supaya\" menghubungkan pekerjaan dengan masalah. Kalau tidak bisa diisi, kebutuhannya mungkin tidak necessary: gali lagi dengan orangnya, jangan langsung dibangun.",
  },
  {
    id: "0012-04", lesson: "0012", topic: "scope-acceptance-criteria", type: "mc",
    prompt: "Saat membacakan criteria pencatatan barang keluar ke Bu Rina, pertanyaan mana yang paling berguna?",
    options: {
      a: "\"Sudah betul semua kan, Bu, kalimatnya?\"",
      b: "\"Ada kejadian gudang yang tidak cocok?\"",
      c: "\"Ibu mau warnanya biru atau hijau?\"",
      d: "\"Ibu setuju saya mulai coding besok?\"",
    },
    answer: "b",
    explain: "Meminta kasus yang membuat criteria gagal menemukan kebutuhan yang terlewat, seperti truk penuh dan muat sebagian. \"Sudah betul kan\" hanya mengundang \"betul\".",
  },
  {
    id: "0012-05", lesson: "0012", topic: "scope-user-story", type: "mc",
    prompt: "Apa arti user story yang <strong>ringan</strong> bagi sole developer?",
    options: {
      a: "Satu kalimat yang menjanjikan percakapan lanjutan dengan user nantinya",
      b: "Dokumen lengkap berisi desain layar dan struktur tabel database",
      c: "Daftar tugas teknis yang hanya perlu dipahami oleh developernya",
      d: "Ringkasan rapat yang dikirim ke owner setelah aplikasi jadi",
    },
    answer: "a",
    explain: "Story ringan adalah satu kalimat dan janji untuk bercakap dengan orangnya saat mulai dikerjakan. Detail ditemukan lewat percakapan dan acceptance criteria, bukan dokumen tebal.",
  },
  {
    id: "0012-06", lesson: "0012", topic: "scope-acceptance-criteria", type: "mc",
    prompt: "Kenapa acceptance criteria sebaiknya memuat <strong>kasus yang tidak mulus</strong> (stok habis, truk penuh)?",
    options: {
      a: "Supaya daftar criteria terlihat lebih panjang dan lebih profesional",
      b: "Karena owner hanya peduli pada kasus yang jarang terjadi",
      c: "Di kasus itulah sistem paling sering gagal dipakai sungguhan",
      d: "Supaya estimasi waktunya bisa dibuat jauh lebih besar lagi",
    },
    answer: "c",
    explain: "Alur mulus jarang bermasalah. Sistem biasanya gagal di kasus seperti stok habis, sinyal hilang, atau muat sebagian, dan kasus itu yang paling diketahui user.",
  },
  {
    id: "0012-oral-1", lesson: "0012", topic: "scope-acceptance-criteria", type: "oral",
    prompt: "\"Pak Hendra: Kamu bilang sales nanti bisa lihat stok dari HP. Bagaimana saya tahu fitur itu sudah benar-benar jadi?\" (90 detik)",
    sample: "Sebelum saya membangun, Pak, saya tulis dulu beberapa kalimat yang bisa Bapak cek sendiri dari HP. Misalnya: kalau stok semen 145 sak, titipan 60, dan sudah dijanjikan 20, Dodi harus melihat 65 sak. Kalau Dodi mengirim order 30 sak, sales lain melihat angkanya turun dalam sekitar satu menit. Kalau stoknya habis, tampil 'habis', bukan angka minus. Kalimat-kalimat ini saya cocokkan dulu dengan Bu Rina dan Dodi, karena mereka tahu kasus yang tidak mulus, seperti truk yang penuh. Saat versinya siap, Bapak atau Bu Rina yang mencoba dan mencentang. Kalau ada satu yang tidak sesuai, berarti belum jadi. Boleh saya kirim daftarnya ke Bapak besok untuk dibaca?",
    checklist: [
      "Menjawab dengan kriteria yang bisa diperiksa, bukan \"nanti saya tes\"",
      "Memakai contoh dengan angka atau barang asli CV Maju Bersama",
      "Memakai istilah bisnis (stok bebas, titipan), bukan jargon teknis",
      "Menyertakan minimal satu kasus yang tidak mulus",
      "Melibatkan user (Bu Rina, Dodi) untuk mencocokkan kriteria",
      "Menyebut bahwa owner atau user yang memeriksa dan mencentang",
    ],
  },
]);
