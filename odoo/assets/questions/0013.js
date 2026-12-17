// Soal lesson 0013 (track Odoo, modul Logic ORM): compute, @api.depends, store, inverse, search pada field compute.
// Sumber: docs 19.0 ORM API (Computed Fields), Server framework 101 ch. 8; odoo/orm/fields.py, decorators.py 19.0.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "logic-compute-depends": "Logic ORM: compute dan @api.depends",
  "logic-store-inverse-search": "Logic ORM: store, inverse, dan search pada compute",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0013-01", lesson: "0013", topic: "logic-compute-depends", type: "mc",
    prompt: "<code>parts_cost</code> menjumlahkan <code>price_subtotal</code> semua baris. Dependensi mana yang membuatnya ikut berubah saat harga di baris yang sudah ada diubah?",
    options: {
      a: "<code>@api.depends('line_ids')</code> saja, tanpa field di baris",
      b: "<code>@api.depends('parts_cost')</code> yaitu bergantung pada dirinya sendiri",
      c: "<code>@api.depends('line_ids.price_subtotal')</code> dengan dot path ke baris",
      d: "Tanpa dependensi karena ORM mendeteksi sendiri",
    },
    answer: "c",
    explain: "Dependensi boleh berupa dot path (docs 19.0, Computed Fields). 'line_ids' saja hanya berubah saat baris ditambah atau dihapus; mengubah harga di baris lama tidak mengubah field line_ids." },
  { id: "0013-02", lesson: "0013", topic: "logic-store-inverse-search", type: "mc",
    prompt: "Field compute ditulis tanpa <code>store</code>, <code>readonly</code>, dan <code>inverse</code>. Apa default yang dipasang ORM 19.0?",
    options: {
      a: "Tidak disimpan, readonly, dan tidak disalin <code>copy()</code>",
      b: "Disimpan, bisa ditulis, dan ikut disalin <code>copy()</code>",
      c: "Disimpan, readonly, dan dihitung ulang setiap malam",
      d: "Tidak disimpan, bisa ditulis, dan wajib diisi",
    },
    answer: "a",
    explain: "Field._get_attrs (odoo/orm/fields.py): store default False, compute_sudo = store, copy False kecuali tersimpan dan tidak readonly, readonly = not inverse." },
  { id: "0013-03", lesson: "0013", topic: "logic-compute-depends", type: "mc",
    prompt: "Compute tak tersimpan menulis nilai hanya untuk record berstatus <code>done</code>. Apa yang terjadi saat field itu dibaca pada record <code>draft</code>?",
    options: {
      a: "Nilainya diambil dari record <code>done</code> pertama",
      b: "ORM melewatinya dan mengembalikan None saja",
      c: "Field dibaca langsung dari kolom database",
      d: "<code>ValueError</code>: Compute method failed to assign",
    },
    answer: "d",
    explain: "fields.py 19.0: kalau compute tidak mengisi sebagian record dan field readonly serta tidak tersimpan, ORM melempar ValueError(f\"Compute method failed to assign {missing_recs}.{self.name}\"). Isi semua cabang." },
  { id: "0013-04", lesson: "0013", topic: "logic-store-inverse-search", type: "mc",
    prompt: "Method <code>search</code> milik field Boolean compute <code>is_overdue</code> menerima operator apa di 19.0 untuk domain <code>[('is_overdue', '=', True)]</code>?",
    options: {
      a: "<code>'='</code> dengan value <code>True</code> apa adanya",
      b: "<code>'in'</code> dengan value <code>[True]</code> setelah optimasi",
      c: "<code>'=='</code> dengan value <code>1</code> dari SQL",
      d: "Tidak ada; Boolean tidak bisa dicari",
    },
    answer: "b",
    explain: "Parameter search (odoo/orm/fields.py 19.0): optimasi domain dijalankan dulu; '=' menjadi 'in', dan kondisi Boolean menjadi 'in'/'not in' dengan value [True]. Operator yang tidak didukung → return NotImplemented." },
  { id: "0013-oral-1", lesson: "0013", topic: "logic-compute-depends", type: "oral",
    prompt: "\"Tulis kode: <code>sinar.service.line</code> punya field <code>hours</code> (Float). Tambahkan di <code>sinar.service.request</code> field <code>total_hours</code> yang menjumlahkan jam semua baris, bisa dipakai di <code>_read_group</code>, dan selalu benar saat jam di baris diubah.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "total_hours = fields.Float(compute='_compute_total_hours', store=True)\n\n@api.depends('line_ids.hours')\ndef _compute_total_hours(self):\n    for rec in self:\n        rec.total_hours = sum(rec.line_ids.mapped('hours'))\n\nstore=True karena akan dikelompokkan di _read_group. Dependensinya dot path line_ids.hours, bukan hanya line_ids, supaya mengubah jam di baris yang ada juga memicu hitung ulang. Method loop atas self karena dipanggil dalam batch, dan setiap record diberi nilai; permintaan tanpa baris mendapat 0. Field ini readonly karena tidak ada inverse.",
    checklist: [
      "compute= menunjuk method compute",
      "store=True supaya bisa dicari/dikelompokkan",
      "@api.depends('line_ids.hours') dengan dot path",
      "loop for rec in self",
      "setiap record diberi nilai (termasuk 0)",
      "field readonly karena tanpa inverse",
    ] },
  { id: "0013-oral-2", lesson: "0013", topic: "logic-store-inverse-search", type: "oral",
    prompt: "\"Jelaskan kenapa <code>date_deadline</code> di lab disimpan dan punya inverse, sedangkan <code>is_overdue</code> tidak disimpan tapi punya method search.\" (90 detik)",
    sample: "date_deadline hanya berubah kalau date_request atau sla_days berubah, jadi aman disimpan dan bisa dicari langsung. Inverse dipasang supaya admin bisa mengetik tenggat; inverse menghitung balik sla_days saat disimpan. is_overdue bergantung pada tanggal hari ini, yang tidak memicu hitung ulang, jadi nilai tersimpan akan basi. Karena tidak punya kolom, ia butuh search yang menerjemahkan kondisi menjadi domain atas field tersimpan (state, date_deadline), dan mengembalikan NotImplemented untuk operator yang tidak didukung.",
    checklist: [
      "dependensi date_deadline jelas, jadi aman disimpan",
      "inverse membuat compute bisa ditulis dan menghitung balik sla_days",
      "inverse jalan saat simpan, compute saat dependensi berubah",
      "is_overdue bergantung pada hari ini, jadi nilai tersimpan basi",
      "compute tak tersimpan butuh search untuk dipakai di domain",
      "method search mengembalikan domain atau NotImplemented",
    ] },
]);
