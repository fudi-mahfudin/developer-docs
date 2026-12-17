// Soal lesson 0021 (track Odoo, modul View & UI): view inheritance (inherit_id, locator xpath/field/elemen, position
// inside/after/before/replace/attributes/move), priority, mode extension vs primary. Sumber: docs 19.0 View records
// (Inheritance), Server framework 101 ch. 12; odoo/tools/template_inheritance.py, odoo/addons/base/models/ir_ui_view.py,
// odoo/addons/base/views/res_partner_views.xml 19.0. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "view-inherit-xpath": "View & UI: view turunan, locator XPath, position",
  "view-priority-mode": "View & UI: priority dan mode view (extension/primary)",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0021-01", lesson: "0021", topic: "view-inherit-xpath", type: "mc",
    prompt: "View turunan memakai <code>&lt;xpath expr=\"//page[@string='Notes']\" position=\"before\"&gt;</code>. Apa yang terjadi saat upgrade?",
    options: {
      a: "Berjalan normal selama bahasa user adalah bahasa Inggris",
      b: "Tab disisipkan di setiap page yang berjudul Notes",
      c: "Odoo otomatis mengganti <code>@string</code> dengan <code>@name</code> yang cocok",
      d: "Ditolak, karena atribut terjemahan tidak boleh menjadi selector",
    },
    answer: "d",
    explain: "ir_ui_view.py 19.0 (_valid_inheritance): XPath yang memakai atribut di TRANSLATED_ATTRS (string, help, placeholder, ...) ditolak dengan 'View inheritance may not use attribute %r as a selector.' Pakai @name." },
  { id: "0021-02", lesson: "0021", topic: "view-priority-mode", type: "mc",
    prompt: "Dua view turunan meng-extend form yang sama: A (priority 16) dan B (priority 20). Mana yang diterapkan lebih dulu?",
    options: {
      a: "B, karena priority lebih besar diterapkan lebih dulu",
      b: "A, karena turunan diurutkan menurut priority lalu id",
      c: "Acak, karena Odoo tidak menjamin urutan view turunan",
      d: "Yang addonnya dipasang terakhir, apa pun nilai priority-nya",
    },
    answer: "b",
    explain: "_get_inheriting_views (ir_ui_view.py 19.0) mengurutkan ORDER BY priority, id; docs View records: 'If several view records inherit the same view, the order is determined by the priority'." },
  { id: "0021-03", lesson: "0021", topic: "view-inherit-xpath", type: "mc",
    prompt: "Kenapa <code>&lt;field name=\"company_id\" position=\"after\"&gt;</code> pada form kontak 19.0 bisa menaruh field baru di tempat yang tidak diharapkan?",
    options: {
      a: "Karena locator field selalu memilih kemunculan terakhir di dalam view",
      b: "Karena position after menaruh isi di dalam elemen, bukan sesudahnya",
      c: "Karena locator field memilih kemunculan pertama, termasuk di dalam sub-view",
      d: "Karena field company_id tidak ada sama sekali di form kontak",
    },
    answer: "c",
    explain: "template_inheritance.py 19.0 (locate_node): locator field mengembalikan field pertama bernama itu dari arch.iter('field'). Di res_partner_views.xml, company_id pertama ada di sub-view form child_ids, sebelum tab Sales & Purchase." },
  { id: "0021-04", lesson: "0021", topic: "view-priority-mode", type: "mc",
    prompt: "Kapan view turunan diberi <code>mode</code> <code>primary</code>?",
    options: {
      a: "Saat butuh view dasar baru, tanpa mengubah view induk",
      b: "Saat ingin perubahan diterapkan ke semua view model tersebut",
      c: "Saat view tidak punya <code>inherit_id</code> dan harus jadi default",
      d: "Saat priority view harus lebih kecil daripada view induknya",
    },
    answer: "a",
    explain: "View records 19.0 (mode): primary menyelesaikan induk penuh, menerapkan spec, dan memakai hasilnya sebagai arch view itu sendiri; extension (default kalau inherit_id diisi) mengubah view induk saat diminta." },
  { id: "0021-oral-1", lesson: "0021", topic: "view-inherit-xpath", type: "oral",
    prompt: "\"Tulis kode: view turunan list kontak <code>base.view_partner_tree</code> yang menambah kolom <code>service_request_count</code> (bisa disembunyikan) sesudah kolom email, dan menyembunyikan kolom <code>user_id</code>.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "<record id=\"view_partner_tree_inherit_sinar_service\" model=\"ir.ui.view\">\n    <field name=\"name\">res.partner.list.inherit.sinar_service</field>\n    <field name=\"model\">res.partner</field>\n    <field name=\"inherit_id\" ref=\"base.view_partner_tree\"/>\n    <field name=\"arch\" type=\"xml\">\n        <field name=\"email\" position=\"after\">\n            <field name=\"service_request_count\" optional=\"show\"/>\n        </field>\n        <field name=\"user_id\" position=\"attributes\">\n            <attribute name=\"column_invisible\">True</attribute>\n        </field>\n    </field>\n</record>\n\nView turunan punya model sama dan inherit_id ke view induk lengkap dengan nama addon; mode otomatis extension. Locator field memilih field pertama bernama email, dan position=\"after\" menaruh kolom baru sebagai saudaranya. position=\"attributes\" menyetel column_invisible pada user_id, tanpa menghapus field yang mungkin dipakai addon lain. Field service_request_count harus sudah ada di model lewat _inherit.",
    checklist: [
      "inherit_id ref=\"base.view_partner_tree\" (dengan nama addon)",
      "model = res.partner",
      "locator field name=\"email\" dengan position=\"after\"",
      "optional=\"show\" pada kolom baru",
      "position=\"attributes\" + column_invisible (bukan replace)",
      "field baru harus ada di model (_inherit)",
    ] },
  { id: "0021-oral-2", lesson: "0021", topic: "view-priority-mode", type: "oral",
    prompt: "\"Dua addon sama-sama meng-extend <code>base.view_partner_form</code>, dan XPath addon B mencari tab yang ditambahkan addon A, tapi kadang gagal. Jelaskan bagaimana Odoo menyusun view akhir dan dua cara memperbaikinya. Kapan Anda memakai <code>mode</code> <code>primary</code>?\" (90 detik)",
    sample: "Odoo mengambil arch induk, lalu menerapkan view turunan extension depth-first, berurutan menurut priority lalu id. Kalau B diterapkan sebelum A, tab A belum ada dan locator B gagal: 'cannot be located in parent view'. Perbaikan: tambahkan A ke depends B sehingga A dipasang lebih dulu dan id view-nya lebih kecil, dan/atau beri view B priority lebih besar supaya digabung sesudah A. mode primary dipakai kalau saya butuh view dasar baru turunan view lain, mis. form khusus satu action, tanpa mengubah form standar.",
    checklist: [
      "induk dulu, lalu turunan extension diterapkan",
      "urutan menurut priority lalu id",
      "locator gagal = \"cannot be located in parent view\"",
      "tambahkan addon A ke depends",
      "priority lebih besar untuk view B",
      "mode primary = view dasar baru, induk tidak berubah",
    ] },
]);
