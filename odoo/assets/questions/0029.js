// Soal lesson 0029 (track Odoo, modul Alur bisnis): accounting dari sisi developer. account.move dan barisnya
// (move_type, journal, debit/credit/balance, display_type, pajak, _check_balanced, _post) dan payment/rekonsiliasi
// (account.payment.register, reconcile, payment_state, _get_invoice_in_payment_state). Sumber: addons/account 19.0;
// docs 19.0 Accounting. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "flow-account-move": "Alur bisnis: account.move, baris jurnal, journal, pajak",
  "flow-account-payment": "Alur bisnis: payment dan rekonsiliasi",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0029-01", lesson: "0029", topic: "flow-account-move", type: "mc",
    prompt: "Customer invoice draft dibuat dari kode dengan satu baris produk di <code>invoice_line_ids</code>, produknya kena satu pajak. Berapa baris di <code>line_ids</code>?",
    options: {
      a: "Satu, hanya baris produk yang ditulis kode",
      b: "Dua, baris produk dan baris piutang saja",
      c: "Tiga, tetapi baru dibuat saat invoice di-posting",
      d: "Tiga: produk, pajak, dan piutang (<code>payment_term</code>)",
    },
    answer: "d",
    explain: "invoice_line_ids hanya subset line_ids; _sync_dynamic_lines membuat baris display_type 'tax' dan 'payment_term' saat baris produk dibuat atau diubah, sudah di draft." },
  { id: "0029-02", lesson: "0029", topic: "flow-account-payment", type: "mc",
    prompt: "Di Odoo 19.0 Community tanpa modul accountant, invoice dibayar penuh lewat Register Payment, belum dicocokkan dengan bank statement. Apa <code>payment_state</code>-nya?",
    options: {
      a: "<code>'in_payment'</code>, menunggu pencocokan dengan bank statement dari bank",
      b: "<code>'partial'</code>, karena bank statement belum diimpor sama sekali",
      c: "<code>'paid'</code>, karena <code>_get_invoice_in_payment_state</code> di Community selalu mengembalikan paid",
      d: "<code>'not_paid'</code>, karena payment belum di-posting oleh akuntan perusahaan",
    },
    answer: "c",
    explain: "account_move.py 19.0 _compute_payment_state: sisa nol + pembayaran belum dicocokkan → invoice._get_invoice_in_payment_state(); di account method itu return 'paid' (komentar: modul accountant meng-override-nya agar in_payment muncul)." },
  { id: "0029-03", lesson: "0029", topic: "flow-account-move", type: "mc",
    prompt: "Addon ingin menjalankan logika setiap kali invoice di-posting, termasuk dari auto-post dan payment. Titik override mana yang tepat?",
    options: {
      a: "<code>_post</code>, lalu memakai move yang dikembalikan <code>super()</code>",
      b: "<code>action_post</code>, karena tombol Confirm di form memanggilnya",
      c: "<code>write</code>, dengan memeriksa kunci <code>state</code> di vals",
      d: "<code>create</code>, karena invoice selalu dibuat sebelum posting",
    },
    answer: "a",
    explain: "action_post hanya jalur tombol dan memanggil _post(soft=False); jalur lain (reverse, payment, auto-post) memanggil _post langsung. _post mengembalikan to_post, move yang benar-benar di-posting (soft=True menunda move bertanggal masa depan)." },
  { id: "0029-04", lesson: "0029", topic: "flow-account-payment", type: "mc",
    prompt: "Cara yang benar menandai invoice lunas setelah gateway mengabarkan pembayaran masuk?",
    options: {
      a: "Tulis <code>payment_state = 'paid'</code> langsung di invoice itu",
      b: "Buat payment lalu rekonsiliasi dengan baris piutang invoice",
      c: "Ubah <code>state</code> invoice menjadi <code>'cancel'</code> agar tidak ditagih",
      d: "Hapus baris piutang invoice supaya sisa tagihan nol",
    },
    answer: "b",
    explain: "payment_state adalah compute tersimpan dari rekonsiliasi (_compute_payment_state); account.payment.register._create_payments membuat payment dan _reconcile_payments memanggil reconcile() pada baris piutang." },
  { id: "0029-oral-1", lesson: "0029", topic: "flow-account-move", type: "oral",
    prompt: "\"Tulis kode: setiap kali customer invoice di-posting dari mana pun (tombol, payment, kode lain), isi field kustom <code>x_posted_by</code> (Many2one ke <code>res.users</code>) dengan user saat ini. Di mana dan bagaimana?\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "class AccountMove(models.Model):\n    _inherit = 'account.move'\n\n    x_posted_by = fields.Many2one('res.users', readonly=True, copy=False)\n\n    def _post(self, soft=True):\n        posted = super()._post(soft=soft)\n        posted.filtered(lambda m: m.move_type == 'out_invoice').write({\n            'x_posted_by': self.env.user.id,\n        })\n        return posted\n\nTitiknya _post, bukan action_post, karena jalur lain memanggil _post langsung. super() dulu dan pakai nilai kembaliannya: dengan soft=True, move bertanggal masa depan dijadwalkan, tidak di-posting. Hanya customer invoice, nilai dari self.env.user, field copy=False.",
    checklist: [
      "titiknya _post, bukan action_post",
      "_post dipanggil juga dari jalur selain tombol",
      "memanggil super() dan memakai move yang dikembalikan",
      "soft=True bisa menunda posting move bertanggal masa depan",
      "filter move_type == 'out_invoice'",
      "field copy=False, nilai dari self.env.user",
    ] },
  { id: "0029-oral-2", lesson: "0029", topic: "flow-account-payment", type: "oral",
    prompt: "\"Jelaskan record apa saja yang lahir dan berubah sejak staf menekan Register Payment pada invoice yang sudah posted sampai invoice berstatus Paid.\" (90 detik)",
    sample: "Tombol membuka wizard account.payment.register. _create_payments membuat account.payment dan mem-posting-nya; saat in_process, payment mendapat journal entry: baris outstanding dan baris piutang. _reconcile_payments memanggil reconcile() pada baris piutang invoice dan payment, membuat account.partial.reconcile dan, karena sisa nol, account.full.reconcile. amount_residual invoice nol, compute payment_state memberi in_payment atau, di Community lewat _get_invoice_in_payment_state, paid. Tidak ada yang menulis payment_state langsung.",
    checklist: [
      "wizard account.payment.register → _create_payments",
      "account.payment dengan journal entry sendiri",
      "reconcile() pada baris piutang invoice dan payment",
      "account.partial.reconcile lalu account.full.reconcile",
      "amount_residual nol",
      "payment_state compute, in_payment vs paid (Community)",
    ] },
]);
