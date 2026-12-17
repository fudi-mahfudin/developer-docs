// Soal lesson 0015 (track Odoo, modul Logic ORM): models.Constraint/UniqueIndex, @api.constrains, ValidationError vs UserError.
// Sumber: docs 19.0 ORM API (Constraints and indexes), ORM changelog 18.1, Server framework 101 ch. 10;
// odoo/orm/table_objects.py, model_classes.py, decorators.py, odoo/exceptions.py, odoo/service/model.py 19.0.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "logic-constraint-sql": "Logic ORM: models.Constraint dan models.UniqueIndex",
  "logic-constrains-errors": "Logic ORM: @api.constrains, ValidationError vs UserError",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0015-01", lesson: "0015", topic: "logic-constraint-sql", type: "mc",
    prompt: "Addon yang di-port dari 17.0 masih memakai <code>_sql_constraints = [('serial_uniq', 'unique(serial_number)', '...')]</code>. Apa yang terjadi di 19.0?",
    options: {
      a: "Constraint tetap dibuat seperti di versi lama",
      b: "Addon gagal di-install dengan error saat upgrade",
      c: "Atribut diabaikan, hanya muncul warning di log",
      d: "Constraint otomatis diubah menjadi aturan <code>@api.constrains</code> Python",
    },
    answer: "c",
    explain: "model_classes.py 19.0: \"Model attribute '_sql_constraints' is no longer supported, please define models.Constraint on the model.\" Hanya _logger.warning; constraint tidak dibuat." },
  { id: "0015-02", lesson: "0015", topic: "logic-constrains-errors", type: "mc",
    prompt: "<code>@api.constrains('partner_id.city')</code> ditulis untuk memastikan pelanggan punya kota. Kenapa tidak pernah jalan?",
    options: {
      a: "Karena nama bertitik tidak didukung dan diabaikan",
      b: "Karena constraint Python hanya jalan saat unlink",
      c: "Karena Many2one tidak boleh dipakai di constraint",
      d: "Karena method constraint harus mengembalikan True dulu",
    },
    answer: "a",
    explain: "Docstring api.constrains (decorators.py 19.0): dotted names tidak didukung dan diabaikan; constraint juga hanya dipicu kalau field yang disebut ada di create/write." },
  { id: "0015-03", lesson: "0015", topic: "logic-constraint-sql", type: "mc",
    prompt: "Aturan: satu unit (produk + nomor seri) hanya boleh punya satu permintaan <em>terbuka</em>, tapi boleh diservis berkali-kali. Deklarasi mana yang tepat?",
    options: {
      a: "<code>models.Constraint('UNIQUE(serial_number)')</code> berlaku untuk semua permintaan tanpa kecuali",
      b: "<code>models.Index('(serial_number)')</code> biasa tanpa syarat unik apa pun",
      c: "<code>_sql_constraints</code> dengan unique pada product dan serial",
      d: "<code>models.UniqueIndex</code> produk+serial dengan syarat <code>WHERE</code> status terbuka",
    },
    answer: "d",
    explain: "UniqueIndex (table_objects.py 19.0) membuat CREATE UNIQUE INDEX dengan definisi bebas, termasuk WHERE (index parsial). UNIQUE biasa melarang servis ulang; Index biasa tidak unik; _sql_constraints diabaikan di 19.0." },
  { id: "0015-04", lesson: "0015", topic: "logic-constrains-errors", type: "mc",
    prompt: "Tombol \"Selesai\" harus ditolak kalau permintaan belum punya teknisi. Exception mana yang paling tepat?",
    options: {
      a: "<code>ValidationError</code> dari method <code>@api.constrains('user_id')</code> di model",
      b: "<code>UserError</code> di method aksi tombol itu",
      c: "<code>ValueError</code> bawaan Python dengan pesan teknis",
      d: "<code>AccessError</code> karena user tidak berhak menekan",
    },
    answer: "b",
    explain: "UserError (odoo/exceptions.py) untuk aksi yang tidak masuk akal pada keadaan record sekarang. Permintaan draft tanpa teknisi itu sah, jadi bukan invarian data untuk ValidationError." },
  { id: "0015-oral-1", lesson: "0015", topic: "logic-constraint-sql", type: "oral",
    prompt: "\"Tulis kode: <code>sla_days</code> harus antara 1 dan 30, dan permintaan mendesak (<code>priority = '1'</code>) tidak boleh punya SLA lebih dari 2 hari. Pilih bentuk constraint untuk masing-masing dan jelaskan alasannya.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "_sla_days_range = models.Constraint(\n    'CHECK(sla_days BETWEEN 1 AND 30)',\n    \"SLA harus 1 sampai 30 hari.\",\n)\n\n@api.constrains('priority', 'sla_days')\ndef _check_urgent_sla(self):\n    for rec in self:\n        if rec.priority == '1' and rec.sla_days > 2:\n            raise ValidationError(_(\"Permintaan mendesak maksimal SLA 2 hari.\"))\n\nRentang angka cukup satu kolom, jadi CHECK di database: cepat dan tidak bisa dilewati. Aturan kedua juga bisa ditulis sebagai CHECK, tapi saya tulis di Python supaya pesannya jelas dan mudah dikembangkan; @api.constrains menyebut kedua field supaya dicek saat salah satunya berubah, loop atas self, dan melempar ValidationError. Nama atribut constraint diawali garis bawah.",
    checklist: [
      "models.Constraint dengan CHECK untuk rentang",
      "nama atribut diawali _",
      "@api.constrains('priority', 'sla_days'), kedua field",
      "loop for rec in self",
      "raise ValidationError",
      "alasan memilih SQL vs Python",
    ] },
  { id: "0015-oral-2", lesson: "0015", topic: "logic-constrains-errors", type: "oral",
    prompt: "\"User melapor: di UI muncul 'The operation cannot be completed: Unit dengan nomor seri ini masih punya permintaan servis yang terbuka.' Di <code>odoo shell</code> rekan Anda melihat error lain. Jelaskan apa yang terjadi di kedua tempat.\" (90 detik)",
    sample: "Unique index parsial _serial_open_uniq ditolak PostgreSQL karena sudah ada permintaan terbuka untuk produk dan nomor seri yang sama. Di UI, jalur RPC menangkap IntegrityError, me-rollback, mencari pesan constraint, lalu melempar ValidationError dengan awalan 'The operation cannot be completed'. Di shell tidak ada pembungkus itu: exception psycopg2 mentah muncul dan transaksi harus di-rollback. Solusinya menutup atau membatalkan permintaan lama dulu.",
    checklist: [
      "yang menolak adalah PostgreSQL (unique index)",
      "aturannya hanya untuk permintaan terbuka (WHERE)",
      "jalur RPC menangkap IntegrityError",
      "diubah menjadi ValidationError dengan pesan constraint",
      "di shell exception mentah dan perlu env.cr.rollback()",
      "solusi: tutup/batalkan permintaan lama",
    ] },
]);
