// Soal lesson 0033 (track Odoo, modul Kustomisasi app standar): method prepare di Inventory (_get_new_picking_values,
// _assign_picking, _prepare_procurement_values, _get_custom_move_fields, backorder = copy) dan hook sesudah transfer
// selesai (stock.picking._action_done vs button_validate, picking_type_code, date_done, idempoten untuk backorder).
// Sumber: addons/stock/models/stock_move.py, stock_picking.py, stock_rule.py, addons/sale_stock/models/stock.py 19.0.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "cust-stock-prepare": "Kustomisasi: method prepare di Inventory",
  "cust-stock-done": "Kustomisasi: hook sesudah transfer selesai (_action_done)",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0033-01", lesson: "0033", topic: "cust-stock-prepare", type: "mc",
    prompt: "Kapan <code>stock.move._get_new_picking_values</code> dipanggil di Odoo 19.0?",
    options: {
      a: "Setiap kali move ditulis, supaya picking selalu ikut diperbarui",
      b: "Saat picking divalidasi, untuk menyusun nilai dokumen yang selesai",
      c: "Saat sales order dibuat, sebelum pesanan itu sempat dikonfirmasi",
      d: "Saat _assign_picking tidak menemukan picking terbuka yang masih cocok",
    },
    answer: "d",
    explain: "stock_move.py 19.0 _assign_picking: kelompokkan move, cari picking dengan _search_picking_for_assignation; kalau tidak ada, Picking.create(moves._get_new_picking_values()). Kalau ada, _assign_picking_values yang dipakai." },
  { id: "0033-02", lesson: "0033", topic: "cust-stock-done", type: "mc",
    prompt: "Kenapa override <code>button_validate</code> (kode sesudah <code>super()</code>) tidak tepat untuk aturan \"sesudah barang keluar\"?",
    options: {
      a: "Karena button_validate adalah method privat yang tidak boleh di-override",
      b: "Karena button_validate selalu berjalan sebagai superuser, bukan sebagai user",
      c: "Karena tombol bisa mengembalikan wizard backorder sebelum transfer selesai",
      d: "Karena button_validate tidak pernah dipanggil dari tombol Validate transfer",
    },
    answer: "c",
    explain: "stock_picking.py 19.0 button_validate: res = self._pre_action_done_hook(); if res is not True: return res (wizard), dan _action_done baru dipanggil sesudahnya. Kode lain juga bisa memanggil _action_done tanpa lewat tombol." },
  { id: "0033-03", lesson: "0033", topic: "cust-stock-prepare", type: "mc",
    prompt: "Field <code>Char</code> <code>sinar_project_name</code> di picking diisi lewat <code>_get_new_picking_values</code>. Pengiriman sebagian membuat backorder. Apa nilai field itu di backorder?",
    options: {
      a: "Sama dengan picking asal, karena backorder dibuat dengan copy()",
      b: "Kosong, karena backorder tidak pernah lewat _get_new_picking_values sama sekali",
      c: "Diambil ulang dari pesanan terbaru lewat related ke sale_id",
      d: "Error, karena field readonly tidak boleh diisi saat salin",
    },
    answer: "a",
    explain: "stock_picking.py 19.0 _create_backorder_picking: return self.copy({...}); field Char punya copy=True bawaan, jadi nilainya ikut tersalin. readonly hanya berlaku di UI, bukan di copy()." },
  { id: "0033-04", lesson: "0033", topic: "cust-stock-done", type: "mc",
    prompt: "Override <code>stock.picking._action_done</code> mengisi tanggal garansi dari <code>date_done</code>. Saringan mana yang membuatnya aman untuk retur dan backorder?",
    options: {
      a: "Hanya state == 'done', karena retur dan backorder selalu dibatalkan",
      b: "Tipe outgoing saja, dan hanya permintaan yang tanggalnya masih kosong",
      c: "Hanya backorder_id kosong, karena setiap retur selalu punya backorder sendiri",
      d: "Tanpa saringan, karena _action_done hanya dipanggil tepat satu kali saja",
    },
    answer: "b",
    explain: "picking_type_code (related ke kode tipe operasi) 'outgoing' melewatkan receipt, internal, dan retur dari pelanggan. Backorder memanggil _action_done lagi, jadi filter purchase_date = False membuat hook idempoten." },
  { id: "0033-oral-1", lesson: "0033", topic: "cust-stock-done", type: "oral",
    prompt: "\"Tulis kode: setiap delivery ke pelanggan yang selesai mencatat user yang memvalidasinya di field baru <code>sinar_validated_by_id</code> (Many2one <code>res.users</code>) pada picking. Receipt dan transfer internal tidak perlu.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "class StockPicking(models.Model):\n    _inherit = 'stock.picking'\n\n    sinar_validated_by_id = fields.Many2one('res.users', string=\"Divalidasi oleh\",\n                                            readonly=True, copy=False)\n\n    def _action_done(self):\n        res = super()._action_done()\n        self.filtered(lambda p: p.picking_type_code == 'outgoing'\n                      and p.state == 'done').write({'sinar_validated_by_id': self.env.user.id})\n        return res\n\nField di stock.picking lewat _inherit, copy=False supaya backorder tidak membawa nama yang belum memvalidasi. Hook _action_done, bukan button_validate (wizard backorder, validasi bukan lewat tombol). Sesudah super(), saring outgoing dan done, satu write. Kembalikan hasil super(). depends stock.",
    checklist: [
      "field di stock.picking dengan _inherit, copy=False",
      "override _action_done, bukan button_validate (alasan wizard)",
      "kode sesudah super()",
      "saring picking_type_code == 'outgoing' (dan done)",
      "self bisa banyak picking: satu write / loop, bukan ensure_one",
      "kembalikan hasil super()",
    ] },
  { id: "0033-oral-2", lesson: "0033", topic: "cust-stock-prepare", type: "oral",
    prompt: "\"Nama proyek dari sales order harus tampil di delivery. Bandingkan dua cara: field <code>related</code> ke <code>sale_id</code> dan menyalin lewat <code>_get_new_picking_values</code>. Kapan nilai salinan tidak terisi, dan apa yang terjadi pada backorder?\" (90 detik)",
    sample: "related paling sederhana dan selalu sinkron, tapi berubah kalau pesanan diedit setelah barang dikirim, dan butuh sale_id dari sale_stock. Salinan lewat _get_new_picking_values membekukan nilai saat picking dibuat: super(), baca pesanan dari sale_line_id move, tambah kunci, kembalikan dict. Hanya dipanggil _assign_picking untuk picking baru; move yang digabung ke picking lama tidak lewat sini, dan move dari lebih dari satu pesanan dibiarkan kosong. Backorder = copy(), field Char ikut tersalin.",
    checklist: [
      "related: sederhana, selalu ikut nilai pesanan terbaru",
      "salinan: nilai dibekukan saat picking dibuat",
      "override prepare: super(), tambah kunci, kembalikan dict",
      "hanya picking baru (_assign_picking), bukan move yang digabung ke picking lama",
      "self = banyak move, bisa lebih dari satu pesanan",
      "backorder = copy(), field ikut tersalin",
    ] },
]);
