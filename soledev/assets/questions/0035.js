// Soal lesson 0035 (track Sole Dev, modul Komunikasi berkelanjutan): satu pintu permintaan (daftar permintaan yang terlihat
// semua orang, jalur lain dimasukkan ke daftar, owner lewat pintu yang sama) dan jenis permintaan dengan batas respons
// (darurat, gangguan, pertanyaan, permintaan baru; rapat prioritas Jumat). Perusahaan dan kejadian fiktif. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "kom-satu-pintu": "Komunikasi berkelanjutan: satu pintu permintaan",
  "kom-batas-respons": "Komunikasi berkelanjutan: jenis permintaan dan batas respons",
});

// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  {
    id: "0035-01", lesson: "0035", topic: "kom-satu-pintu", type: "mc",
    prompt: "31 permintaan dalam dua minggu lewat empat jalur. Apa akibat <strong>paling merugikan</strong> kalau dibiarkan?",
    options: {
      a: "Dev harus membeli HP kedua khusus kerja",
      b: "Grup WA staf menjadi ramai setiap hari",
      c: "Pak Hendra tidak tahu nomor HP dev",
      d: "Yang paling keras didahulukan, ada yang terlupa",
    },
    answer: "d",
    explain: "Tanpa satu pintu, prioritas ditentukan oleh siapa yang menghubungi lebih dulu atau paling keras, dev terus terputus, dan permintaan terlupa (tiga dalam dua minggu).",
  },
  {
    id: "0035-02", lesson: "0035", topic: "kom-batas-respons", type: "mc",
    prompt: "Apa arti <strong>batas respons</strong> satu hari kerja untuk permintaan baru?",
    options: {
      a: "Permintaan baru harus selesai dalam satu hari",
      b: "Peminta mendapat jawaban: diterima, dan dibahas kapan",
      c: "Dev hanya menerima satu permintaan per hari",
      d: "Permintaan yang lewat sehari otomatis dianggap batal",
    },
    answer: "b",
    explain: "Batas respons adalah janji kapan orang mendapat jawaban, bukan kapan selesai. \"Diterima, P-013, dibahas Jumat\" sudah memenuhi batas respons.",
  },
  {
    id: "0035-03", lesson: "0035", topic: "kom-satu-pintu", type: "mc",
    prompt: "Bu Sari mengirim permintaan lewat WA pribadi pukul 21.10. Apa yang dilakukan dev?",
    options: {
      a: "Membalas malam itu juga dan mengerjakannya besok pagi",
      b: "Menolak karena tidak lewat menu Lapor / Minta",
      c: "Besok pagi memasukkannya ke daftar, lalu membalas nomornya",
      d: "Meneruskannya ke Pak Hendra untuk ditegur besok pagi",
    },
    answer: "c",
    explain: "Bukan darurat, jadi dibalas di jam kerja. Jalur lain tetap diterima, tetapi dev yang memasukkannya ke daftar dan membalas dengan nomor; pintu dibangun dengan kebiasaan, bukan penolakan.",
  },
  {
    id: "0035-04", lesson: "0035", topic: "kom-batas-respons", type: "mc",
    prompt: "Permintaan mana yang masuk jenis <strong>darurat</strong> (telepon, respons 15 menit)?",
    options: {
      a: "Tidak ada sales yang bisa kirim order",
      b: "Bu Sari butuh laporan penjualan per sales",
      c: "Tanda terima titipan belum bisa dicetak sendiri",
      d: "Satu sales lupa letak pilihan tanggal kirim",
    },
    answer: "a",
    explain: "Darurat: pekerjaan berhenti atau data terancam (order tidak bisa dikirim, stok bebas salah, data bocor), lalu masuk alur insiden lesson 0031. Sisanya punya jalur dan batas lain.",
  },
  {
    id: "0035-05", lesson: "0035", topic: "kom-satu-pintu", type: "mc",
    prompt: "Pak Hendra di lorong: \"Tambahin laporan omzet per sales ya.\" Respons dev yang tepat?",
    options: {
      a: "Langsung mengerjakan karena permintaan owner selalu paling didahulukan",
      b: "Masuk daftar yang sama, dibahas Jumat bersama lainnya",
      c: "Menolak sopan karena aplikasi sudah selesai sesuai scope",
      d: "Meminta Pak Hendra mengisi formulir sendiri lewat aplikasinya",
    },
    answer: "b",
    explain: "Owner lewat pintu yang sama; kalau owner boleh melompati antrean, staf belajar bahwa jalur sebenarnya adalah lewat owner. Dev memasukkannya sendiri (digabung dengan P-013).",
  },
  {
    id: "0035-06", lesson: "0035", topic: "kom-batas-respons", type: "mc",
    prompt: "Bu Sari dan Bu Rina sama-sama minta fitur baru. <strong>Siapa</strong> yang menentukan urutannya?",
    options: {
      a: "Dev sendiri, karena paling tahu besar usahanya",
      b: "Siapa pun yang mengisi daftar lebih dulu",
      c: "Champion user dari masing-masing bagian yang meminta",
      d: "Pak Hendra di rapat prioritas, dibantu dev",
    },
    answer: "d",
    explain: "Dev membawa daftar, perkiraan usaha, dan saran (dampak vs usaha, MoSCoW, lesson 0015); owner memutuskan. Dev tidak menjadi wasit antarbagian.",
  },
  {
    id: "0035-oral-1", lesson: "0035", topic: "kom-satu-pintu", type: "oral",
    prompt: "\"Pak Hendra: Nanti kalau aplikasinya sudah jalan, semua orang pasti minta macam-macam ke kamu, lewat WA, telepon, malam-malam juga. Kamu atur gimana?\" (90 detik)",
    sample: "Saya buat satu pintu, Pak: menu lapor atau minta di aplikasi yang masuk ke satu daftar, dan semua orang bisa melihat statusnya. Yang lewat WA atau di lorong tetap saya terima, tapi saya masukkan ke daftar dan saya balas dengan nomornya. Jenisnya saya bedakan. Darurat, misalnya tidak ada yang bisa kirim order, lewat telepon dan saya respons dalam lima belas menit di jam kerja. Gangguan yang masih ada jalan lain, saya jawab hari itu juga. Pertanyaan cara pakai ke champion bagiannya dulu. Permintaan baru saya jawab dalam satu hari kerja, lalu kita bahas tiap Jumat tiga puluh menit: saya bawa perkiraan usaha dan saran, Bapak yang memutuskan urutannya. Permintaan Bapak sendiri juga masuk daftar yang sama, supaya semua orang lihat antreannya adil.",
    checklist: [
      "Menyebut satu pintu yang statusnya terlihat semua orang",
      "Tetap menerima jalur lain tetapi memasukkannya ke daftar",
      "Membedakan darurat dari permintaan biasa, dengan jalur telepon untuk darurat",
      "Menyebut batas respons per jenis, dan bahwa respons bukan berarti selesai",
      "Menyerahkan prioritas permintaan baru ke owner dalam waktu tetap",
      "Berlaku sama untuk permintaan owner sendiri",
    ],
  },
]);
