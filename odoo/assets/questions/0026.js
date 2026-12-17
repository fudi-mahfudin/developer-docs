// Soal lesson 0026 (track Odoo, modul Alur bisnis): quote-to-cash. Konfirmasi pesanan (action_confirm,
// _prepare_confirmation_values, hook _action_confirm, sale_stock → stock.rule.run) dan dari pesanan ke invoice
// (invoice_policy, qty_to_invoice, invoice_status, _create_invoices, _prepare_invoice/_prepare_invoice_line).
// Sumber: addons/sale, addons/sale_stock 19.0; docs 19.0 Sales Invoicing policies. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "flow-sale-confirm": "Alur bisnis: konfirmasi sales order",
  "flow-sale-invoice": "Alur bisnis: dari sales order ke invoice",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0026-01", lesson: "0026", topic: "flow-sale-confirm", type: "mc",
    prompt: "Di dalam <code>_action_confirm</code> sebuah <code>sale.order</code> 19.0, apa nilai <code>state</code> pesanan itu?",
    options: {
      a: "Masih <code>'draft'</code>, status ditulis sesudah hook selesai",
      b: "Sudah <code>'done'</code>, karena pesanan terkunci setelah konfirmasi",
      c: "Sudah <code>'sale'</code>, karena status ditulis sebelum hook",
      d: "Masih <code>'sent'</code>, karena email konfirmasi belum terkirim",
    },
    answer: "c",
    explain: "sale_order.py 19.0 action_confirm: self.write(self._prepare_confirmation_values()) (state 'sale') lalu self._action_confirm(). Docstring _action_confirm: 'In this method, the SO are in sale state'. Status 'done' tidak ada lagi di 19.0 (ada field locked)." },
  { id: "0026-02", lesson: "0026", topic: "flow-sale-invoice", type: "mc",
    prompt: "Produk ber-<code>invoice_policy = 'delivery'</code> dipesan 5, terkirim 3, belum ada invoice. Berapa <code>qty_to_invoice</code> barisnya?",
    options: {
      a: "3, yaitu jumlah terkirim dikurangi jumlah yang sudah ditagih",
      b: "5, yaitu jumlah dipesan dikurangi jumlah yang sudah ditagih",
      c: "2, yaitu jumlah dipesan dikurangi jumlah yang sudah terkirim",
      d: "0, karena invoice baru bisa dibuat setelah semua terkirim",
    },
    answer: "a",
    explain: "sale_order_line.py 19.0 _compute_qty_to_invoice: policy 'order' → product_uom_qty - qty_invoiced; selain itu → qty_delivered - qty_invoiced." },
  { id: "0026-03", lesson: "0026", topic: "flow-sale-confirm", type: "mc",
    prompt: "Dengan Sales dan Inventory terpasang, siapa yang membuat delivery order saat quotation dikonfirmasi?",
    options: {
      a: "Addon <code>sale</code> langsung membuat <code>stock.picking</code> di <code>action_confirm</code>",
      b: "Cron scheduler stok yang membaca pesanan baru",
      c: "Wizard <code>sale.advance.payment.inv</code> saat tombol Create Invoice ditekan",
      d: "Addon <code>sale_stock</code> meng-override <code>_action_confirm</code> lalu memanggil <code>stock.rule.run</code>",
    },
    answer: "d",
    explain: "sale_stock/models/sale_order.py 19.0: _action_confirm → self.order_line._action_launch_stock_rule() lalu super(); sale_order_line.py: procurement per baris → self.env['stock.rule'].run(procurements). Di addon sale, _action_confirm kosong." },
  { id: "0026-04", lesson: "0026", topic: "flow-sale-invoice", type: "mc",
    prompt: "Kenapa <code>_create_account_invoices</code> membuat <code>account.move</code> dengan <code>sudo()</code>?",
    options: {
      a: "Supaya invoice selalu langsung berstatus posted tanpa perlu ditinjau",
      b: "Supaya salesperson tanpa hak billing tetap bisa menagih pesanannya",
      c: "Supaya invoice bisa dibuat untuk pesanan milik company lain",
      d: "Supaya pajak dihitung ulang memakai akun milik superuser teknis",
    },
    answer: "b",
    explain: "Komentar di sale_order.py 19.0 _create_account_invoices: salesperson harus bisa membuat invoice dari sales order tanpa hak billing, tetapi tidak boleh membuat invoice dari nol. _create_invoices memeriksa has_access('create') atau check_access('write') atas pesanan dulu." },
  { id: "0026-oral-1", lesson: "0026", topic: "flow-sale-invoice", type: "oral",
    prompt: "\"Tulis kode: klien ingin setiap baris invoice dari sales order memuat nomor PO pelanggan (<code>client_order_ref</code>) di depan deskripsinya, mis. <code>[PO-881] Storage Box</code>. Method apa yang Anda override, dan bagaimana?\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "class SaleOrderLine(models.Model):\n    _inherit = 'sale.order.line'\n\n    def _prepare_invoice_line(self, **optional_values):\n        vals = super()._prepare_invoice_line(**optional_values)\n        ref = self.order_id.client_order_ref\n        if ref and not self.display_type:\n            vals['name'] = f\"[{ref}] {vals.get('name') or ''}\"\n        return vals\n\nYang diubah isi baris invoice, jadi titiknya _prepare_invoice_line di sale.order.line, bukan _create_invoices. Saya memanggil super() dulu supaya nilai dari addon lain tetap ada, lalu hanya mengubah kunci name. Baris section/note saya lewati. Method ini dipanggil per baris dari _create_invoices, jadi berlaku juga lewat wizard.",
    checklist: [
      "titiknya _prepare_invoice_line di sale.order.line",
      "_inherit = 'sale.order.line' tanpa _name",
      "memanggil super() dengan **optional_values dan memakai hasilnya",
      "hanya mengubah kunci name, tidak menyusun dict baru",
      "melewati baris section/note (display_type)",
      "dipanggil per baris dari _create_invoices, termasuk lewat wizard",
    ] },
  { id: "0026-oral-2", lesson: "0026", topic: "flow-sale-confirm", type: "oral",
    prompt: "\"Jelaskan apa yang terjadi di server sejak staf menekan Confirm pada quotation sampai delivery order muncul. Sebutkan method dan record yang terlibat.\" (90 detik)",
    sample: "Tombol memanggil action_confirm. Ia menolak pesanan yang bukan draft/sent atau punya baris tanpa produk lewat _confirmation_error_message, lalu menulis _prepare_confirmation_values: state jadi sale dan date_order jadi waktu konfirmasi. Sesudah itu _action_confirm, hook yang di sale kosong; sale_stock meng-override-nya dengan _action_launch_stock_rule pada baris. Setiap baris produk fisik menjadi procurement, dan stock.rule.run memilih rule dan membuat stock.move di picking delivery. Move menyimpan sale_line_id, dan dari move yang done itulah qty_delivered dihitung.",
    checklist: [
      "action_confirm dan pemeriksaan _confirmation_error_message",
      "state sale dan date_order ditulis sebelum hook",
      "_action_confirm sebagai hook yang di-extend addon lain",
      "sale_stock → _action_launch_stock_rule per baris",
      "procurement diserahkan ke stock.rule.run, yang membuat move/picking",
      "sale_line_id di move, dipakai untuk qty_delivered",
    ] },
]);
