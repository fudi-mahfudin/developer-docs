// Soal lesson 0048 (track Odoo, modul Kasus nyata): sequence per cabang (cabang = res.company dengan parent_id,
// next_by_code memilih sequence company aktif atau tanpa company, with_company di sale.order.create, prefix
// %(range_year)s + use_date_range, sudo karena ACL ir.sequence group_system, kode unik, nomor lama tidak berubah) dan
// penomoran dokumen di Odoo (sale.order lewat ir.sequence, transfer per gudang lewat tipe operasi, invoice lewat
// sequence.mixin per journal, merakit nomor sendiri = race condition).
// Sumber: addons/sale/models/sale_order.py, sale/data/ir_sequence_data.xml, odoo/addons/base/models/ir_sequence.py,
// res_company.py, base/security/ir.model.access.csv, addons/stock/models/stock_warehouse.py,
// addons/account/models/account_move.py 19.0; docs 19.0 applications/general/companies.rst.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "kasus-sequence-cabang": "Kasus nyata: sequence nomor sales order per cabang",
  "kasus-penomoran-dokumen": "Kasus nyata: penomoran dokumen di Odoo",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0048-01", lesson: "0048", topic: "kasus-sequence-cabang", type: "mc",
    prompt: "Cabang Surabaya punya sequence <code>sale.order</code> sendiri. Kenapa order Surabaya memakainya tanpa override <code>sale.order.create</code>?",
    options: {
      a: "Karena sequence cabang memakai prefix yang berisi nama perusahaan cabang",
      b: "Karena create memanggil next_by_code dengan company order sebagai company aktif",
      c: "Karena Odoo membuat sequence baru untuk setiap cabang secara otomatis",
      d: "Karena sale.order membaca kode cabang dari field milik partner order",
    },
    answer: "b",
    explain: "sale_order.py 19.0 create: ir.sequence.with_company(vals.get('company_id')).next_by_code('sale.order', ...). next_by_code mencari sequence milik company aktif atau tanpa company; yang milik company dipakai (docstring ir_sequence.py). Sequence per cabang tidak dibuat otomatis oleh Odoo; addon kasus yang membuatnya." },
  { id: "0048-02", lesson: "0048", topic: "kasus-penomoran-dokumen", type: "mc",
    prompt: "Klien juga ingin nomor <strong>invoice</strong> per cabang. Kenapa addon sequence <code>sale.order</code> tidak cukup?",
    options: {
      a: "Nomor invoice berasal dari sequence.mixin per journal, bukan dari ir.sequence",
      b: "Nomor invoice selalu diambil dari nomor sales order yang terkait",
      c: "Nomor invoice hanya bisa diubah lewat migration script di produksi",
      d: "Nomor invoice di Odoo Community tidak pernah bisa diberi prefix",
    },
    answer: "a",
    explain: "account_move.py 19.0: account.move mewarisi sequence.mixin, dan _get_last_sequence_domain menyaring per journal_id. Penomoran invoice per cabang adalah urusan journal per cabang di akuntansi, permintaan yang berbeda." },
  { id: "0048-03", lesson: "0048", topic: "kasus-sequence-cabang", type: "mc",
    prompt: "Prefix <code>SO/SBY/%(range_year)s/</code> dipakai bersama <code>use_date_range=True</code>. Apa efeknya?",
    options: {
      a: "Nomor tidak pernah kembali ke satu, tahun hanya hiasan prefix",
      b: "Nomor memakai tahun saat sequence dibuat, bukan tahun dari order",
      c: "Nomor memakai tahun date range dan mulai lagi setiap tahun",
      d: "Nomor kembali ke satu tiap bulan karena range dibuat bulanan",
    },
    answer: "c",
    explain: "ir_sequence.py 19.0: _next dengan use_date_range mencari/membuat ir.sequence.date_range per tahun (_create_date_range_seq) untuk tanggal order dan mengisi range_year dari date range itu; setiap range punya nomor sendiri." },
  { id: "0048-04", lesson: "0048", topic: "kasus-penomoran-dokumen", type: "mc",
    prompt: "Kenapa override <code>create</code> yang mengisi <code>name</code> dengan jumlah order + 1 berbahaya?",
    options: {
      a: "Karena create tidak boleh menulis field name pada model sale.order",
      b: "Karena jumlah order selalu dihitung dari semua company di database",
      c: "Karena field name di sale.order bertipe angka, bukan tipe teks",
      d: "Karena dua user bersamaan bisa membaca jumlah sama, nomor ganda",
    },
    answer: "d",
    explain: "Hitung + 1 adalah race condition. ir.sequence memakai nextval PostgreSQL (atau FOR UPDATE NOWAIT untuk no-gap, ir_sequence.py _select_nextval/_update_nogap), plus padding, interpolasi tanggal, dan reset per date range." },
  { id: "0048-oral-1", lesson: "0048", topic: "kasus-sequence-cabang", type: "oral",
    prompt: "\"Tulis kode: <code>res.company</code> sudah punya Char <code>sinar_doc_code</code>. Saat kode diisi atau diubah, pastikan cabang itu punya sequence <code>sale.order</code> sendiri dengan nomor seperti <code>SO/SBY/2026/0001</code> yang mulai dari 1 setiap tahun.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "def write(self, vals):\n    res = super().write(vals)\n    if 'sinar_doc_code' in vals:\n        self._sinar_sync_sale_sequence()\n    return res\n\ndef _sinar_sync_sale_sequence(self):\n    Sequence = self.env['ir.sequence'].sudo()\n    for company in self.filtered('sinar_doc_code'):\n        prefix = 'SO/%s/%%(range_year)s/' % company.sinar_doc_code\n        seq = Sequence.search([('code', '=', 'sale.order'), ('company_id', '=', company.id)], limit=1)\n        if seq:\n            seq.prefix = prefix\n        else:\n            Sequence.create({'name': 'Sales Order %s' % company.sinar_doc_code, 'code': 'sale.order',\n                             'company_id': company.id, 'prefix': prefix, 'padding': 4, 'use_date_range': True})\n\nTidak override sale.order.create: next_by_code sudah memilih sequence milik company order. sudo karena hak tulis ir.sequence hanya group_system; akses company sudah dicek super().write.",
    checklist: [
      "tidak override sale.order.create; next_by_code sudah memilih per company",
      "sequence code sale.order dengan company_id cabang",
      "prefix dengan %(range_year)s + use_date_range untuk reset tahunan",
      "cari dulu, perbarui prefix kalau sudah ada (tidak membuat ganda)",
      "dipicu dari write/create company sesudah super()",
      "sudo() dengan alasan (ACL ir.sequence hanya group_system)",
    ] },
  { id: "0048-oral-2", lesson: "0048", topic: "kasus-penomoran-dokumen", type: "oral",
    prompt: "\"Rekan Anda mengusulkan override <code>sale.order.create</code> yang menulis <code>name = 'SO/' + kode + '/' + str(jumlah_order + 1)</code>. Jelaskan risikonya dan apa yang Anda usulkan sebagai gantinya.\" (90 detik)",
    sample: "Hitung + 1 tidak aman saat dua user membuat order bersamaan: keduanya bisa membaca jumlah yang sama dan bernomor ganda. ir.sequence menangani itu (nextval PostgreSQL, atau FOR UPDATE NOWAIT untuk no-gap), juga padding, interpolasi tanggal, dan reset tahunan lewat use_date_range, serta menghormati sequence yang diatur admin. next_by_code sudah memilih sequence milik company order, dan cabang di 19.0 adalah res.company dengan parent_id, jadi cukup satu sequence sale.order per cabang dengan prefix SO/SBY/%(range_year)s/, dibuat otomatis dari field kode cabang. Kalau cabang bukan company (mis. hanya gudang), baru override create dibahas, tetap mengambil nomor dari ir.sequence.",
    checklist: [
      "hitung + 1 menghasilkan nomor ganda saat bersamaan (race condition)",
      "ir.sequence menangani penguncian, padding, dan interpolasi tanggal",
      "reset tahunan lewat use_date_range",
      "next_by_code memilih sequence milik company aktif/company order",
      "cabang = res.company dengan parent_id, jadi cukup satu sequence per cabang",
      "kalau cabang bukan company, override tetap mengambil nomor dari ir.sequence",
    ] },
]);
