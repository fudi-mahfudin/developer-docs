// Soal lesson 0010 (track Odoo, modul ORM dasar): Many2one, One2many, Many2many, Command, ondelete.
// Sumber: docs 19.0 Server framework 101 Chapter 7; odoo/orm/fields_relational.py, commands.py 19.0;
// addons/sale/models/sale_order.py dan sale_order_line.py 19.0. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "orm-relasi": "ORM: Many2one, One2many, Many2many",
  "orm-ondelete": "ORM: ondelete pada relasi",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0010-01", lesson: "0010", topic: "orm-relasi", type: "mc",
    prompt: "Anda menulis <code>line_ids = fields.One2many('sinar.service.line', 'request_id')</code>. Apa syarat agar field ini valid?",
    options: {
      a: "Tabel <code>_rel</code> dibuat lebih dulu",
      b: "Kolom <code>line_ids</code> integer di permintaan",
      c: "Model <code>sinar.service.line</code> punya Many2one <code>request_id</code>",
      d: "Parameter <code>relation</code> wajib ditulis eksplisit",
    },
    answer: "c",
    explain: "One2many virtual: parameter kedua (inverse_name) adalah Many2one di comodel yang wajib ada (Chapter 7; One2many.setup_nonrelated melempar ValueError kalau tidak ada)." },
  { id: "0010-02", lesson: "0010", topic: "orm-ondelete", type: "mc",
    prompt: "<code>request_id = fields.Many2one('sinar.service.request', required=True)</code> tanpa <code>ondelete</code>. Nilai apa yang dipilih Odoo 19.0?",
    options: {
      a: "<code>'restrict'</code>, karena field ini wajib diisi",
      b: "<code>'set null'</code>, default untuk semua Many2one",
      c: "<code>'cascade'</code>, karena comodel adalah model induk",
      d: "Tidak ada, foreign key tidak dibuat",
    },
    answer: "a",
    explain: "Many2one.setup_nonrelated (fields_relational.py): tanpa ondelete, 'restrict' kalau required, 'set null' kalau tidak (untuk model biasa). Untuk baris yang harus ikut terhapus, tulis ondelete='cascade' sendiri." },
  { id: "0010-03", lesson: "0010", topic: "orm-relasi", type: "mc",
    prompt: "<code>tag_ids = fields.Many2many('sinar.service.tag')</code> di <code>sinar.service.request</code>, tanpa <code>relation</code>. Di mana datanya disimpan?",
    options: {
      a: "Kolom <code>tag_ids</code> di tabel permintaan",
      b: "Kolom <code>request_id</code> di tabel label",
      c: "Field JSON di <code>ir_model_fields</code> saja",
      d: "Tabel ketiga <code>sinar_service_request_sinar_service_tag_rel</code> yang otomatis",
    },
    answer: "d",
    explain: "Many2many._setup_relation: tanpa relation, nama tabel = dua nama tabel diurutkan alfabetis + '_rel', kolomnya sinar_service_request_id dan sinar_service_tag_id." },
  { id: "0010-04", lesson: "0010", topic: "orm-ondelete", type: "mc",
    prompt: "Permintaan servis harus tetap ada walaupun kontak pelanggannya dibersihkan oleh admin. <code>ondelete</code> mana untuk <code>partner_id</code>?",
    options: {
      a: "<code>'cascade'</code>: permintaan ikut terhapus bersama kontaknya",
      b: "<code>'restrict'</code>: menolak menghapus kontak yang dirujuk",
      c: "<code>'set null'</code> sambil tetap memakai required=True",
      d: "<code>'no action'</code>: biarkan PostgreSQL memutuskan nanti",
    },
    answer: "b",
    explain: "restrict menolak penghapusan record yang masih dirujuk. cascade justru menghapus riwayat servis. required + 'set null' ditolak Odoo dengan ValueError, dan 'no action' bukan nilai ondelete Odoo." },
  { id: "0010-oral-1", lesson: "0010", topic: "orm-relasi", type: "oral",
    prompt: "\"Tulis kode: tambahkan suku cadang ke <code>sinar.service.request</code> sebagai One2many <code>line_ids</code> ke model <code>sinar.service.line</code>. Tulis kedua sisi relasi dan pilih <code>ondelete</code>-nya.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "# service_request.py\n    line_ids = fields.One2many('sinar.service.line', 'request_id', string=\"Suku cadang\")\n\n# service_line.py\nclass ServiceLine(models.Model):\n    _name = 'sinar.service.line'\n    _description = \"Suku Cadang Servis\"\n\n    request_id = fields.Many2one(\n        'sinar.service.request', required=True, ondelete='cascade', index=True)\n    product_id = fields.Many2one('product.product', required=True, ondelete='restrict')\n    quantity = fields.Float(default=1.0)\n\nOne2many butuh Many2one balik di comodel (request_id), yaitu parameter kedua. Datanya hanya kolom request_id di tabel baris. request_id wajib dan cascade karena baris tidak berarti tanpa permintaannya (seperti sale.order.line.order_id). Produk restrict.",
    checklist: [
      "fields.One2many(comodel, inverse_name) dengan sufiks _ids",
      "Many2one balik request_id di comodel (wajib ada)",
      "tidak ada kolom untuk One2many; datanya kolom Many2one di tabel baris",
      "required=True, ondelete='cascade' untuk request_id, dengan alasan",
      "product_id ke product.product dengan restrict",
      "file model baru diimpor di models/__init__.py dan -u",
    ] },
  { id: "0010-oral-2", lesson: "0010", topic: "orm-ondelete", type: "oral",
    prompt: "\"Jelaskan apa yang dibuat di database untuk Many2one, One2many, dan Many2many, lalu kapan memakai <code>'restrict'</code>, <code>'cascade'</code>, dan <code>'set null'</code>.\" (90 detik)",
    sample: "Many2one adalah kolom integer dengan foreign key ke tabel comodel. One2many tidak punya kolom; ia membaca Many2one balik di comodel. Many2many memakai tabel relasi ketiga, otomatis tabelA_tabelB_rel kalau tidak ditulis. ondelete Many2one diteruskan ke foreign key: restrict untuk data yang harus dipertahankan (pelanggan dengan riwayat servis), cascade untuk anak yang tidak berarti tanpa induknya (baris), set null untuk tautan opsional (teknisi). Default restrict kalau required, set null kalau tidak; required + set null ditolak.",
    checklist: [
      "Many2one = kolom integer + foreign key",
      "One2many virtual, butuh Many2one balik",
      "Many2many = tabel relasi (otomatis ..._rel)",
      "restrict untuk data yang harus dipertahankan, dengan contoh",
      "cascade untuk anak yang ikut induk, set null untuk tautan opsional",
      "default: required → restrict, opsional → set null; required + set null ditolak",
    ] },
]);
