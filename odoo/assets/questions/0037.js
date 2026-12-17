// Soal lesson 0037 (track Odoo, modul Workflow & integrasi): mail.thread (mixin, <chatter/>, follower otomatis,
// context key), tracking (atribut tracking, precommit/flush, user_id auto-follow), message_post (subtype mt_note/
// mt_comment), _mail_post_access, mail.activity.mixin dan activity_schedule. Sumber: addons/mail/models/
// mail_thread.py, models.py, mail_activity_mixin.py, mail_activity.py, odoo/sql_db.py, docs 19.0 mixins.rst.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "wf-mail-tracking": "Workflow: mail.thread, tracking, dan message_post",
  "wf-activity": "Workflow: activity dan hak posting",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0037-01", lesson: "0037", topic: "wf-mail-tracking", type: "mc",
    prompt: "Di <code>odoo shell</code>, Anda menulis <code>req.state = 'progress'</code> pada model ber-<code>tracking</code>, lalu langsung membaca <code>req.message_ids</code>. Pesan tracking belum ada. Kenapa?",
    options: {
      a: "Tracking hanya bekerja dari web client, tidak dari kode Python",
      b: "Tracking butuh tugas cron terpisah yang berjalan setiap lima menit",
      c: "Pesan dibuat di hook precommit, jalan saat flush atau commit",
      d: "Shell berjalan sebagai superuser, dan perubahan superuser tidak pernah dilacak",
    },
    answer: "c",
    explain: "mail_thread.py 19.0: write → _track_prepare menyimpan nilai lama dan mendaftarkan _track_finalize ke cr.precommit; sql_db.py Cursor.flush menjalankan precommit (commit memanggil flush). Panggil env.cr.flush() untuk melihat pesannya." },
  { id: "0037-02", lesson: "0037", topic: "wf-activity", type: "mc",
    prompt: "Teknisi punya ACL baca saja atas <code>sinar.service.request</code> dan tidak bisa menulis catatan di chatter tugasnya. Perbaikan mana yang paling sempit?",
    options: {
      a: "Set _mail_post_access = 'read' pada model permintaan servis itu",
      b: "Beri grup Teknisi ACL write atas model permintaan servis",
      c: "Panggil message_post dengan sudo() dari setiap tombol di form",
      d: "Hapus record rule teknisi agar ia bisa membaca semuanya",
    },
    answer: "a",
    explain: "mail_thread.py 19.0: _mail_post_access default 'write'; 'A common customization is to set it to 'read', allowing people with read access to discuss.' ACL write membuka hak mengubah semua field; sudo() menghapus pemeriksaan; menghapus record rule membuka data orang lain." },
  { id: "0037-03", lesson: "0037", topic: "wf-mail-tracking", type: "mc",
    prompt: "Field <code>user_id = fields.Many2one('res.users', tracking=True)</code> di model <code>mail.thread</code> diisi teknisi baru. Selain pesan tracking, apa yang dilakukan mail.thread?",
    options: {
      a: "Mengirim email ke semua follower lama dengan salinan record itu",
      b: "Menjadikan teknisi baru follower dan mengirim notifikasi penugasan kepadanya langsung",
      c: "Menghapus teknisi lama dari daftar follower dan mengunci record untuknya",
      d: "Membuat activity To-Do otomatis untuk teknisi baru tenggat hari ini",
    },
    answer: "b",
    explain: "mail_thread.py 19.0 _message_auto_subscribe_followers: field relasional ke res.users dengan tracking dianggap penanggung jawab; user baru di-subscribe dan diberi notifikasi. Activity tidak dibuat otomatis." },
  { id: "0037-04", lesson: "0037", topic: "wf-activity", type: "mc",
    prompt: "Cron memanggil <code>rec.activity_schedule('mail.mail_activity_data_todo', summary=..., user_id=rec.user_id.id)</code>. Pernyataan mana yang benar menurut source 19.0?",
    options: {
      a: "Butuh mail.thread di model; activity_schedule tidak ada di mixin lain",
      b: "Tenggat wajib diisi, kalau tidak method langsung melempar error ValueError",
      c: "Tipe activity harus berupa record, xmlid string tidak pernah diterima",
      d: "Activity dibuat per record, tenggat default hari ini, bertanda automated",
    },
    answer: "d",
    explain: "mail_activity_mixin.py 19.0 activity_schedule: date_deadline default fields.Date.context_today, act_type_xmlid diterjemahkan lewat ir.model.data, satu create_vals per record dengan 'automated': True; act_values (user_id) diteruskan. Activity berasal dari mail.activity.mixin, bukan mail.thread." },
  { id: "0037-oral-1", lesson: "0037", topic: "wf-mail-tracking", type: "oral",
    prompt: "\"Tulis kode: model baru <code>sinar.service.contract</code> (kontrak servis tahunan: pelanggan, tanggal berakhir, status) harus punya chatter dan activity, dengan riwayat perubahan status dan tanggal berakhir. Saat kontrak diperpanjang lewat method <code>action_renew</code>, catat catatan internal. Tulis model, method, dan bagian form-nya.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "class ServiceContract(models.Model):\n    _name = 'sinar.service.contract'\n    _inherit = ['mail.thread', 'mail.activity.mixin']\n    _description = \"Kontrak Servis\"\n\n    partner_id = fields.Many2one('res.partner', required=True, tracking=True)\n    date_end = fields.Date(required=True, tracking=True)\n    state = fields.Selection([('active', \"Aktif\"), ('expired', \"Habis\")],\n                             default='active', tracking=True)\n\n    def action_renew(self):\n        for rec in self:\n            rec.date_end = fields.Date.add(rec.date_end, years=1)\n            rec.message_post(body=_(\"Kontrak diperpanjang sampai %(d)s\", d=rec.date_end),\n                             subtype_xmlid='mail.mt_note')\n        return True\n\nForm: ... </sheet> <chatter/> </form>; manifest depends 'mail'; ACL untuk model baru.",
    checklist: [
      "_inherit = ['mail.thread', 'mail.activity.mixin'] dengan _name sendiri",
      "tracking=True pada field yang perlu riwayat",
      "message_post dengan subtype_xmlid='mail.mt_note' (catatan internal)",
      "<chatter/> di form sesudah </sheet>",
      "mail di depends manifest",
      "ACL untuk model baru / siapa yang boleh posting (_mail_post_access)",
    ] },
  { id: "0037-oral-2", lesson: "0037", topic: "wf-activity", type: "oral",
    prompt: "\"Di <code>odoo shell</code> Anda menulis <code>req.user_id = budi</code>, lalu langsung membaca <code>req.message_ids</code>, dan pesan tracking-nya tidak ada. Jelaskan kenapa, dan apa saja yang terjadi saat transaksi di-flush.\" (90 detik)",
    sample: "write mail.thread hanya menyimpan nilai lama field ber-tracking dan mendaftarkan _track_finalize ke cr.precommit. Pesan dibuat saat precommit jalan: env.cr.flush() atau commit. Hasilnya satu pesan, perubahan dari nilai awal ke nilai akhir transaksi. Karena user_id ke res.users di-tracking, Budi otomatis jadi follower dan diberi notifikasi. Context mail_notrack atau tracking_disable mematikan tracking.",
    checklist: [
      "write menyimpan nilai lama, belum membuat pesan",
      "pesan dibuat di hook precommit (_track_finalize)",
      "precommit jalan saat cr.flush()/commit",
      "satu pesan, nilai awal ke nilai akhir transaksi",
      "user_id ber-tracking: auto-follower + notifikasi",
      "mail_notrack/tracking_disable mematikan tracking",
    ] },
]);
