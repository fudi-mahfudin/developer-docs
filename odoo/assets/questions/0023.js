// Soal lesson 0023 (track Odoo, modul Security): record rule (domain_force, global vs group, perm_*, search vs akses
// langsung) dan multi-company (company_id, company_ids, _check_company_auto, check_company). Sumber: docs 19.0
// Security in Odoo, Restrict access to data, Multi-company Guidelines; odoo/addons/base/models/ir_rule.py,
// odoo/orm/models.py, odoo/orm/environments.py 19.0. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "sec-record-rule": "Security: record rule (ir.rule)",
  "sec-multi-company": "Security: multi-company (company_id, check_company)",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0023-01", lesson: "0023", topic: "sec-record-rule", type: "mc",
    prompt: "Model X punya rule global G1, rule global G2, rule group R1 (group A), dan rule group R2 (group B). User anggota A dan B. Record mana yang boleh ia baca?",
    options: {
      a: "Yang memenuhi G1 dan G2, serta R1 atau R2",
      b: "Cukup yang memenuhi salah satu saja dari keempat rule",
      c: "Yang memenuhi G1 atau G2, serta R1 dan R2",
      d: "Hanya yang memenuhi keempat rule itu sekaligus tanpa kecuali",
    },
    answer: "a",
    explain: "ir_rule.py 19.0 _compute_domain: domain rule group digabung Domain.OR, lalu Domain.AND dengan semua domain rule global. Docs: global rules intersect, group rules unify." },
  { id: "0023-02", lesson: "0023", topic: "sec-multi-company", type: "mc",
    prompt: "Di <code>domain_force</code> rule multi-company, variabel <code>company_ids</code> berisi apa?",
    options: {
      a: "Semua company di database, apa pun akses user",
      b: "Hanya company utama user dari field <code>company_id</code> saja",
      c: "Company milik record yang sedang diperiksa oleh rule",
      d: "Company yang sedang diaktifkan user di pemilih company",
    },
    answer: "d",
    explain: "ir_rule.py 19.0 _eval_context: 'company_ids': self.env.companies.ids; env.companies diambil dari context allowed_company_ids (company yang dicentang di pemilih), dengan fallback company_ids user." },
  { id: "0023-03", lesson: "0023", topic: "sec-record-rule", type: "mc",
    prompt: "Teknisi Budi memanggil <code>search([])</code> pada permintaan servis, lalu <code>browse(id_milik_teknisi_lain).subject</code>. Apa yang terjadi?",
    options: {
      a: "Keduanya melempar AccessError karena rule menolak record itu",
      b: "<code>search</code> menyaring diam-diam; baca langsung justru melempar AccessError",
      c: "Keduanya berhasil, karena Teknisi sudah punya ACL baca",
      d: "<code>search</code> melempar AccessError; baca langsung hanya mengembalikan False",
    },
    answer: "b",
    explain: "models.py 19.0: _search menambahkan domain ir.rule ke query (record terlarang tidak muncul); fetch() melempar ir.rule._make_access_error ('Uh-oh! ... top-secret records') untuk record yang tidak bisa dibaca." },
  { id: "0023-04", lesson: "0023", topic: "sec-multi-company", type: "mc",
    prompt: "Model punya <code>_check_company_auto = True</code> dan <code>partner_id</code> dengan <code>check_company=True</code>. Kode membuat record company A dengan partner milik company B. Hasilnya?",
    options: {
      a: "Berhasil; check_company hanya menyaring pilihan di dropdown",
      b: "Berhasil, record otomatis dipindah ke company B",
      c: "<code>create</code> gagal dengan UserError tentang company inconsistencies",
      d: "Gagal dengan AccessError karena rule multi-company menolak",
    },
    answer: "c",
    explain: "models.py 19.0: create memanggil _check_company() kalau _check_company_auto; _check_company melempar UserError 'Uh-oh! You’ve got some company inconsistencies here: ...'. Partner B bukan company A, induknya, atau kosong." },
  { id: "0023-oral-1", lesson: "0023", topic: "sec-record-rule", type: "oral",
    prompt: "\"Tulis kode: model <code>sinar.service.visit</code> punya <code>technician_id</code> (Many2one <code>res.users</code>) dan <code>company_id</code>. Teknisi hanya boleh melihat dan mengubah kunjungan miliknya; Manajer Servis melihat semua; tidak ada yang boleh melihat data company yang tidak aktif. Tulis record rule-nya.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "<data noupdate=\"1\">\n    <record id=\"sinar_service_visit_comp_rule\" model=\"ir.rule\">\n        <field name=\"name\">Kunjungan: multi-company</field>\n        <field name=\"model_id\" ref=\"model_sinar_service_visit\"/>\n        <field name=\"domain_force\">[('company_id', 'in', company_ids)]</field>\n    </record>\n    <record id=\"sinar_service_visit_technician_rule\" model=\"ir.rule\">\n        <field name=\"name\">Kunjungan: milik sendiri</field>\n        <field name=\"model_id\" ref=\"model_sinar_service_visit\"/>\n        <field name=\"domain_force\">[('technician_id', '=', user.id)]</field>\n        <field name=\"groups\" eval=\"[Command.link(ref('group_sinar_service_technician'))]\"/>\n    </record>\n    <record id=\"sinar_service_visit_manager_rule\" model=\"ir.rule\">\n        <field name=\"name\">Kunjungan: semua</field>\n        <field name=\"model_id\" ref=\"model_sinar_service_visit\"/>\n        <field name=\"domain_force\">[(1, '=', 1)]</field>\n        <field name=\"groups\" eval=\"[Command.link(ref('group_sinar_service_manager'))]\"/>\n    </record>\n</data>\n\nRule company global, tanpa groups, sehingga di-AND dengan semua rule lain. Rule teknisi memakai variabel user. Manajer meng-imply teknisi, jadi butuh rule group [(1,'=',1)]; rule group di-OR, hasilnya semua record, tapi tetap dibatasi rule company. Semua di noupdate. ACL tetap harus ada; rule hanya mempersempit.",
    checklist: [
      "rule company tanpa groups (global) dengan company_ids",
      "rule teknisi [('technician_id', '=', user.id)] dengan groups Teknisi",
      "rule manajer [(1, '=', 1)] karena manajer juga Teknisi",
      "global di-AND, group di-OR",
      "noupdate=\"1\"",
      "rule tidak menggantikan ACL (ACL tetap diperlukan)",
    ] },
  { id: "0023-oral-2", lesson: "0023", topic: "sec-multi-company", type: "oral",
    prompt: "\"Admin yang mengaktifkan company Jakarta dan Surabaya sekaligus membuat permintaan servis Jakarta, lalu memilih pelanggan milik Surabaya. Apa yang mencegah ini di lab m06, dan apa yang membuat teknisi Jakarta tidak melihat permintaan Surabaya?\" (90 detik)",
    sample: "Dua mekanisme berbeda. Konsistensi relasi: model punya _check_company_auto = True dan partner_id ber-check_company=True. Dropdown sudah menyaring ke company record atau tanpa company, dan kalau tetap dipaksa, create/write memanggil _check_company yang melempar UserError 'company inconsistencies'. Visibilitas: rule global [('company_id', 'in', company_ids)]; company_ids berasal dari company yang diaktifkan user (allowed_company_ids), jadi teknisi yang hanya punya Jakarta tidak melihat record Surabaya. Default company_id = self.env.company, company pertama yang aktif.",
    checklist: [
      "_check_company_auto = True",
      "check_company=True pada partner_id (dan domain dropdown)",
      "UserError dari _check_company saat create/write",
      "rule global company_id in company_ids",
      "company_ids = company yang diaktifkan (allowed_company_ids)",
      "default company_id dari self.env.company",
    ] },
]);
