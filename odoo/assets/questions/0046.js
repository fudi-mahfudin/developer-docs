// Soal lesson 0046 (track Odoo, modul Kasus nyata): approval diskon (status compute tersimpan, batas per perusahaan,
// approval = siapa + diskon yang disetujui, copy=False, cek has_group di server, write dijaga karena readonly hanya UI,
// activity type sendiri) dan hook konfirmasi (_confirmation_error_message dipanggil action_confirm untuk semua jalur:
// tombol, RPC, portal _validate_order; state baru lewat selection_add ditolak; groups di tombol hanya UI).
// Sumber: addons/sale/models/sale_order.py, sale_order_line.py, controllers/portal.py, addons/sales_team/security/
// sales_team_security.xml, addons/mail/models/mail_activity_mixin.py, odoo/orm/fields.py, ir_ui_view.py 19.0.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "kasus-approval-diskon": "Kasus nyata: approval diskon",
  "kasus-hook-konfirmasi": "Kasus nyata: hook konfirmasi sales order",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0046-01", lesson: "0046", topic: "kasus-hook-konfirmasi", type: "mc",
    prompt: "Pelanggan menandatangani penawaran di portal, lalu Odoo mengonfirmasinya. Kenapa override <code>_confirmation_error_message</code> ikut memblokir jalur ini?",
    options: {
      a: "Portal memanggil _validate_order, dan method itu memanggil action_confirm juga",
      b: "Portal menjalankan ulang semua tombol yang ada di form",
      c: "Portal hanya menulis state lewat write tanpa method lain",
      d: "Portal memeriksa atribut groups di setiap tombol header form",
    },
    answer: "a",
    explain: "addons/sale/controllers/portal.py 19.0: portal_quote_accept memanggil order_sudo._validate_order(), dan _validate_order memanggil action_confirm (sale_order.py L1313-L1318). action_confirm memanggil _confirmation_error_message untuk setiap order sebelum menulis apa pun." },
  { id: "0046-02", lesson: "0046", topic: "kasus-approval-diskon", type: "mc",
    prompt: "Field <code>sinar_approved_by_id</code> diberi <code>readonly=True</code>. Apakah salesman masih bisa mengisinya sendiri?",
    options: {
      a: "Tidak, readonly membuat ORM menolak semua write dari user",
      b: "Tidak, readonly menyembunyikan field dari semua user non manajer",
      c: "Ya, readonly hanya berpengaruh di UI, write RPC lolos",
      d: "Ya, tetapi hanya kalau field itu juga memakai copy=False",
    },
    answer: "c",
    explain: "odoo/orm/fields.py 19.0, parameter readonly: \"This only has an impact on the UI. Any field assignation in code will work\". Karena itu addon menjaga field approval di override write (cek env.su dan has_group manajer)." },
  { id: "0046-03", lesson: "0046", topic: "kasus-hook-konfirmasi", type: "mc",
    prompt: "Kenapa addon tidak menambah state <code>to_approve</code> ke <code>sale.order.state</code> dengan <code>selection_add</code>?",
    options: {
      a: "Karena selection_add tidak didukung lagi di Odoo versi 19.0",
      b: "Karena kode standar memeriksa state draft/sent, order baru lolos",
      c: "Karena field state di sale.order tidak tersimpan di database",
      d: "Karena selection_add hanya bisa dipakai di model yang baru",
    },
    answer: "b",
    explain: "sale_order.py 19.0: _confirmation_error_message dan _has_to_be_signed (portal) memeriksa state draft/sent. Order dengan state baru tidak bisa dikonfirmasi atau ditandatangani tanpa menambal banyak tempat. selection_add sendiri masih didukung (fields_selection.py)." },
  { id: "0046-04", lesson: "0046", topic: "kasus-approval-diskon", type: "mc",
    prompt: "Setelah manajer menyetujui diskon 15%, sales menaikkan diskon menjadi 25%. Apa yang membuat status kembali <code>to_approve</code>?",
    options: {
      a: "Override write menghapus approval setiap kali baris order diubah",
      b: "Cron harian membandingkan diskon dengan batas dan membatalkan approval",
      c: "Field approval memakai copy=False sehingga nilainya selalu terhapus otomatis",
      d: "Compute membandingkan diskon tertinggi dengan diskon yang disetujui manajer",
    },
    answer: "d",
    explain: "Compute tersimpan bergantung pada order_line.discount dan sinar_approved_discount: kalau diskon tertinggi melebihi diskon yang disetujui, statusnya to_approve lagi. copy=False hanya berlaku saat duplikasi." },
  { id: "0046-oral-1", lesson: "0046", topic: "kasus-hook-konfirmasi", type: "oral",
    prompt: "\"Tulis kode: <code>sale.order</code> sudah punya field compute tersimpan <code>sinar_discount_state</code>. Blokir konfirmasi order yang statusnya <code>to_approve</code> dari semua jalur (tombol, portal, RPC) dengan pesan yang jelas.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "from odoo import _, models\n\n\nclass SaleOrder(models.Model):\n    _inherit = 'sale.order'\n\n    def _confirmation_error_message(self):\n        error = super()._confirmation_error_message()\n        if not error and self.sinar_discount_state == 'to_approve':\n            return _(\"Diskon %(discount)s%% di atas batas %(limit)s%%. Minta approval manajer.\",\n                     discount=self.sinar_max_discount,\n                     limit=self.company_id.sinar_discount_limit)\n        return error\n\nHook dipanggil action_confirm untuk setiap order sebelum menulis; tombol, RPC, dan portal (_validate_order) semuanya lewat action_confirm. Kembalikan pesan, action_confirm yang menaikkan UserError.",
    checklist: [
      "_inherit = 'sale.order' dan override _confirmation_error_message",
      "memanggil super() dan mempertahankan pesan standar",
      "mengembalikan pesan (bukan raise) karena action_confirm yang menaikkan UserError",
      "syarat sinar_discount_state == 'to_approve'",
      "semua jalur lewat action_confirm (tombol, RPC, portal _validate_order)",
      "pesan memakai _() dengan angka diskon dan batas",
    ] },
  { id: "0046-oral-2", lesson: "0046", topic: "kasus-approval-diskon", type: "oral",
    prompt: "\"Developer lain mengusulkan state baru 'Menunggu approval' di sales order karena lebih kelihatan di statusbar. Jelaskan kenapa Anda memilih field status terpisah dan hook konfirmasi, dan bagaimana approval tetap aman dari salesman.\" (90 detik)",
    sample: "State sale order dipakai banyak kode standar: konfirmasi hanya menerima draft/sent, portal hanya meminta tanda tangan untuk dua state itu, filter dan addon lain membacanya. State baru lewat selection_add lolos dari pemeriksaan itu dan butuh banyak tambalan. Field status tersimpan tidak mengubah alur, tampil sebagai badge, dan bisa difilter. Blokir di _confirmation_error_message mengenai semua jalur. Approval = siapa yang menyetujui + diskon yang disetujui; kalau diskon naik, status kembali menunggu. Keamanan di server: method approve memeriksa has_group manajer, write menolak perubahan field approval dari non-manajer karena readonly hanya UI; groups di tombol hanya kenyamanan.",
    checklist: [
      "kode standar memeriksa state in ('draft', 'sent') (konfirmasi, portal)",
      "state baru (selection_add) lolos dari pemeriksaan itu dan butuh banyak tambalan",
      "field status tersimpan: terlihat, bisa difilter, tidak mengubah alur",
      "blokir di _confirmation_error_message untuk semua jalur",
      "approval = siapa + diskon yang disetujui, kenaikan diskon butuh approval ulang",
      "cek has_group di server dan write dijaga (readonly/groups hanya UI)",
    ] },
]);
