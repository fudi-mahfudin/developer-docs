// Soal lesson 0047 (track Odoo, modul Kasus nyata): larangan stok negatif per gudang (Odoo mengizinkan quant negatif,
// flag opt-in per gudang, lokasi internal, quant negatif lama memblokir penerimaan, modul OCA stock_no_negative) dan
// constraint di stock.quant (semua jalur → _action_done → _synchronize_quant → _update_available_quantity → write/create
// quant; constraint jalan dalam sudo; ValidationError = rollback; compare dengan satuan produk; lot).
// Sumber: addons/stock/models/stock_quant.py, stock_move_line.py, stock_move.py, stock_picking.py, stock_scrap.py,
// stock_location.py, odoo/orm/models.py, decorators.py, sql_db.py 19.0; OCA stock-logistics-workflow 19.0.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "kasus-stok-negatif": "Kasus nyata: larangan stok negatif per gudang",
  "kasus-constraint-quant": "Kasus nyata: constraint di stock.quant",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0047-01", lesson: "0047", topic: "kasus-constraint-quant", type: "mc",
    prompt: "Kenapa larangan stok negatif dipasang sebagai <code>@api.constrains</code> di <code>stock.quant</code>, bukan override <code>button_validate</code>?",
    options: {
      a: "Karena button_validate tidak bisa di-override dari addon yang lain",
      b: "Karena constraint di quant juga memeriksa reservasi sebelum validasi",
      c: "Karena button_validate berjalan dalam sudo sehingga override selalu diabaikan",
      d: "Karena penyesuaian, scrap, dan addon lain juga menulis quant",
    },
    answer: "d",
    explain: "Transfer, penyesuaian inventaris (_apply_inventory), dan scrap (do_scrap) semuanya memanggil stock.move._action_done → move line _synchronize_quant → stock.quant._update_available_quantity, yang menulis atau membuat quant. button_validate hanya satu jalur." },
  { id: "0047-02", lesson: "0047", topic: "kasus-stok-negatif", type: "mc",
    prompt: "Flag dinyalakan di gudang yang punya quant -5. Admin memvalidasi penerimaan 3 unit. Apa yang terjadi?",
    options: {
      a: "Ditolak, karena quant menjadi -2 dan nilainya masih negatif",
      b: "Lolos, karena penerimaan selalu menambah stok di gudang itu",
      c: "Lolos, karena constraint hanya memeriksa pengiriman keluar ke pelanggan",
      d: "Ditolak, karena flag melarang semua transaksi sampai stok nol",
    },
    answer: "a",
    explain: "Constraint hanya melihat nilai akhir quant (-5 + 3 = -2), bukan arah perubahan. Karena itu quant negatif lama harus dirapikan dengan penyesuaian inventaris sebelum flag dinyalakan." },
  { id: "0047-03", lesson: "0047", topic: "kasus-constraint-quant", type: "mc",
    prompt: "<code>_update_available_quantity</code> bekerja sebagai <code>self.sudo()</code>. Apakah constraint addon tetap berjalan?",
    options: {
      a: "Tidak, sudo melewati semua constraint Python di model itu",
      b: "Ya, karena _validate_fields selalu menjalankan constraint, juga dalam sudo",
      c: "Tidak, kecuali constraint diberi parameter khusus untuk mode sudo",
      d: "Ya, tetapi hanya untuk user yang punya grup Inventory",
    },
    answer: "b",
    explain: "odoo/orm/models.py 19.0, _validate_fields: constraint dijalankan pada records.sudo() (\"run constrains just as sudoed computed-stored fields\"), dipanggil dari create dan write apa pun env-nya." },
  { id: "0047-04", lesson: "0047", topic: "kasus-stok-negatif", type: "mc",
    prompt: "Kenapa klien tidak langsung diberi modul OCA <code>stock_no_negative</code>?",
    options: {
      a: "Karena modul OCA itu belum tersedia untuk versi 19.0",
      b: "Karena modul itu tidak memakai constraint di model stock.quant",
      c: "Karena aturannya melarang negatif di semua lokasi kecuali diizinkan",
      d: "Karena modul OCA tidak boleh dipasang di Odoo Community",
    },
    answer: "c",
    explain: "stock_no_negative 19.0 memeriksa quant di lokasi internal/transit dan menolak negatif kecuali produk, kategori, atau lokasi diberi izin. Aturan default-nya mengubah gudang Jakarta, padahal klien meminta opt-in per gudang." },
  { id: "0047-oral-1", lesson: "0047", topic: "kasus-constraint-quant", type: "oral",
    prompt: "\"Tulis kode: <code>stock.warehouse</code> sudah punya Boolean <code>sinar_block_negative</code>. Tolak setiap perubahan stok yang membuat stok produk di lokasi internal gudang itu negatif, dari jalur mana pun.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "from odoo import _, api, models\nfrom odoo.exceptions import ValidationError\n\n\nclass StockQuant(models.Model):\n    _inherit = 'stock.quant'\n\n    @api.constrains('quantity', 'location_id')\n    def _check_sinar_negative_stock(self):\n        for quant in self:\n            if (quant.location_id.usage == 'internal'\n                    and quant.warehouse_id.sinar_block_negative\n                    and quant.product_uom_id.compare(quant.quantity, 0) < 0):\n                raise ValidationError(_(\"Stok %s di %s akan negatif.\", quant.product_id.display_name, quant.location_id.complete_name))\n\nSemua jalur (transfer, penyesuaian, scrap, addon lain) berakhir di _update_available_quantity yang menulis/membuat quant; constraint jalan dalam sudo; ValidationError membatalkan seluruh transaksi.",
    checklist: [
      "_inherit = 'stock.quant', bukan picking atau move",
      "@api.constrains dengan quantity",
      "syarat lokasi internal dan flag di warehouse_id",
      "perbandingan lewat product_uom_id.compare (pembulatan)",
      "raise ValidationError membatalkan seluruh transaksi",
      "alasan: semua jalur bertemu di quant (transfer, penyesuaian, scrap, addon lain)",
    ] },
  { id: "0047-oral-2", lesson: "0047", topic: "kasus-stok-negatif", type: "oral",
    prompt: "\"Klien ingin flag larangan stok negatif dinyalakan besok pagi di gudang yang sudah berjalan setahun. Jelaskan apa yang Anda periksa dan lakukan sebelum dan sesudah menyalakannya.\" (90 detik)",
    sample: "Constraint memeriksa nilai akhir quant, bukan arah perubahan: quant negatif lama membuat penerimaan pun ditolak. Sebelum go-live: cari quant negatif di lokasi internal gudang itu dan rapikan dengan penyesuaian inventaris bersama tim gudang. Uji di salinan database yang di-neutralize: pengiriman melebihi stok ditolak, transaksi normal lolos, skenario lot diuji khusus (kompensasi lot bisa memicu constraint terlalu cepat). Gudang lain aman karena flag default mati. Sesudah go-live: pantau error hari pertama dan jelaskan ke admin bahwa penerimaan harus dicatat dulu.",
    checklist: [
      "constraint melihat nilai akhir, jadi quant negatif lama memblokir penerimaan",
      "cari dan rapikan quant negatif dengan penyesuaian inventaris sebelum flag dinyalakan",
      "uji di salinan database (neutralize) sebelum produksi",
      "skenario lot diuji khusus",
      "gudang lain aman karena flag opt-in (default mati)",
      "pantau sesudah go-live dan jelaskan alur yang benar ke admin",
    ] },
]);
