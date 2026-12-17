// Soal lesson 0035 (track Odoo, modul Workflow & integrasi): wizard TransientModel (tabel biasa + autovacuum,
// transient_age_limit, ACL wajib, arah relasi), membuka wizard (act_window target new, binding_model_id/
// binding_view_types, button type="action" %(xmlid)d, active_model/active_ids, act_window_close), logika di model.
// Sumber: odoo/orm/models_transient.py, odoo/tools/config.py, odoo/orm/fields_relational.py,
// addons/sale/wizard/sale_make_invoice_advance*.py/xml, docs 19.0 actions.rst dan view_architectures. Lihat
// assets/README.md di root.
QuestionBank.labelTopics({
  "wf-wizard-model": "Workflow: wizard TransientModel",
  "wf-wizard-action": "Workflow: membuka wizard (action, tombol, active_ids)",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0035-01", lesson: "0035", topic: "wf-wizard-model", type: "mc",
    prompt: "Di mana record <code>TransientModel</code> disimpan, dan apa yang terjadi padanya?",
    options: {
      a: "Hanya di memori proses worker, hilang saat dialog ditutup",
      b: "Di tabel PostgreSQL biasa, lalu dihapus berkala oleh autovacuum",
      c: "Di sesi browser, lalu dikirim ulang setiap tombol ditekan",
      d: "Di cache ORM tanpa tabel, jadi tidak butuh ACL",
    },
    answer: "b",
    explain: "models_transient.py 19.0: _auto = True (tabel dibuat), docstring 'temporarily persistent, and regularly vacuum-cleaned'; _transient_vacuum (@api.autovacuum) menghapus baris yang lebih tua dari transient_age_limit (default 1 jam). Baris yang disentuh 5 menit terakhir tidak dihapus." },
  { id: "0035-02", lesson: "0035", topic: "wf-wizard-action", type: "mc",
    prompt: "Action window wizard harus terbuka sebagai dialog dan muncul di menu Action pada list <code>sinar.service.request</code>. Kombinasi field mana yang tepat?",
    options: {
      a: "view_mode list, target current, binding_type report saja",
      b: "view_mode form, target main, groups pada menuitem",
      c: "view_mode kanban, target fullscreen, context active_test False",
      d: "view_mode form, target new, binding_model_id ke model",
    },
    answer: "d",
    explain: "Docs 19.0 actions.rst: target new = dialog/popup; Bindings: binding_model_id menempelkan action ke menu Action model, binding_view_types membatasi view (lab: list). binding_type report = menu Print." },
  { id: "0035-03", lesson: "0035", topic: "wf-wizard-model", type: "mc",
    prompt: "Addon baru berisi wizard <code>TransientModel</code> tanpa baris di <code>ir.model.access.csv</code>. Apa akibatnya untuk user internal biasa?",
    options: {
      a: "Wizard tidak bisa dipakai, install mencatat peringatan tanpa ACL",
      b: "Wizard tetap bisa dipakai karena transient tidak memeriksa ACL",
      c: "Wizard bisa dipakai, tetapi record rule otomatis membatasi pembuatnya",
      d: "Install gagal karena ACL transient wajib ditulis di XML",
    },
    answer: "a",
    explain: "models_transient.py 19.0: 'A TransientModel uses the same access rights mechanisms as a regular Model, through access control lists and record rules.' loading.py mencatat warning 'have no access rules' untuk model konkret tanpa ACL (warning, bukan gagal)." },
  { id: "0035-04", lesson: "0035", topic: "wf-wizard-action", type: "mc",
    prompt: "Wizard dibuka dari tombol di form <code>sale.order</code>, padahal default <code>request_ids</code>-nya hanya <code>self.env.context.get('active_ids')</code>. Apa risikonya?",
    options: {
      a: "Odoo menolak membuka dialog karena active_ids tidak pernah dikirim dari form",
      b: "Web client otomatis mengubah id pesanan menjadi id permintaan yang terkait",
      c: "Id sale.order dipakai sebagai id permintaan servis, tanpa error apa pun",
      d: "Default diabaikan dan field selalu kosong karena modelnya berbeda sama sekali",
    },
    answer: "c",
    explain: "Tombol type=\"action\" memperluas context dengan active_model dan active_id/active_ids record asal (docs 19.0 button type). Id hanyalah angka: browse dengan id pesanan menghasilkan permintaan servis ber-id sama. Cek active_model sebelum memakai active_ids." },
  { id: "0035-oral-1", lesson: "0035", topic: "wf-wizard-action", type: "oral",
    prompt: "\"Tulis kode: wizard <code>sinar.service.assign.wizard</code> untuk mengganti teknisi beberapa permintaan sekaligus dari list. Tulis kelas Python-nya dan sebutkan record XML serta baris ACL yang dibutuhkan.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "class ServiceAssignWizard(models.TransientModel):\n    _name = 'sinar.service.assign.wizard'\n    _description = \"Wizard Ganti Teknisi\"\n\n    request_ids = fields.Many2many(\n        'sinar.service.request',\n        default=lambda self: self.env.context.get('active_ids')\n        if self.env.context.get('active_model') == 'sinar.service.request' else False)\n    user_id = fields.Many2one('res.users', string=\"Teknisi baru\", required=True)\n\n    def action_assign(self):\n        self.ensure_one()\n        self.request_ids._assign_technician(self.user_id)\n        return {'type': 'ir.actions.act_window_close'}\n\nXML: form dengan footer (tombol type=object action_assign + special=cancel) dan ir.actions.act_window target new, binding_model_id ke model permintaan, binding_view_types list. ACL: satu baris untuk model wizard.",
    checklist: [
      "models.TransientModel dengan _name dan _description",
      "Many2many permintaan dengan default dari active_ids (dan cek active_model)",
      "method tombol publik yang memanggil method privat di model permintaan",
      "mengembalikan ir.actions.act_window_close (atau action lain)",
      "action window target new + binding_model_id/binding_view_types",
      "baris ACL untuk model wizard",
    ] },
  { id: "0035-oral-2", lesson: "0035", topic: "wf-wizard-model", type: "oral",
    prompt: "\"Rekan Anda menulis wizard tutup servis yang langsung melakukan <code>self.request_ids.sudo().write({'state': 'done', ...})</code>. Jelaskan apa yang salah dan bagaimana memperbaikinya.\" (90 detik)",
    sample: "Method wizard publik, jadi bisa dipanggil lewat RPC oleh siapa pun yang punya ACL wizard dengan request_ids apa pun. sudo() langsung melewati record rule teknisi dan syarat proses (teknisi wajib, status Dikerjakan). Perbaikan: wizard hanya mengumpulkan input dan memanggil method privat di model permintaan yang memeriksa akses (check_access lewat action_done) sebelum sudo(). Cron/controller bisa memakai method yang sama. Record wizard dihapus autovacuum, jadi hasil harus ditulis ke model biasa.",
    checklist: [
      "method wizard publik, bisa dipanggil lewat RPC",
      "sudo() langsung melewati record rule dan ACL",
      "syarat proses (status, teknisi) ikut terlewati",
      "logika dipindah ke method privat di model utama",
      "cek akses (check_access) sebelum sudo()",
      "data wizard sementara (autovacuum), hasil ditulis ke model biasa",
    ] },
]);
