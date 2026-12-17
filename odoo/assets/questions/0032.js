// Soal lesson 0032 (track Odoo, modul Kustomisasi app standar): view turunan ke form standar Sales, invoice, produk,
// dan transfer (anchor bernama, position inside/after/attributes, kecocokan pertama), dan XPath yang tahan upgrade
// (@name bukan @string, anchor hilang, depends, groups di arch, --dev xml). Sumber: docs 19.0 View records;
// odoo/tools/template_inheritance.py, odoo/addons/base/models/ir_ui_view.py, addons/sale|account|product|stock/views 19.0.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "cust-view-xpath": "Kustomisasi: XPath ke view standar",
  "cust-view-robust": "Kustomisasi: XPath yang tahan upgrade",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0032-01", lesson: "0032", topic: "cust-view-xpath", type: "mc",
    prompt: "Form <code>sale.view_order_form</code> 19.0 punya dua <code>&lt;field name=\"date_order\"&gt;</code> di grup <code>order_details</code>. Apa yang dipilih <code>&lt;field name=\"date_order\" position=\"after\"&gt;</code>?",
    options: {
      a: "Kedua field, sehingga field baru muncul dua kali di form",
      b: "Field yang terakhir, karena spec diterapkan dari bawah ke atas",
      c: "Field pertama dalam urutan dokumen, yang di form biasanya tersembunyi",
      d: "Tidak ada, Odoo menolak locator yang cocok dengan dua elemen",
    },
    answer: "c",
    explain: "template_inheritance.py 19.0 locate_node: locator field mengambil field pertama dengan nama itu (arch.iter('field')), XPath mengambil nodes[0]. date_order pertama adalah 'Quotation Date' yang hanya tampil di mode developer sebelum konfirmasi." },
  { id: "0032-02", lesson: "0032", topic: "cust-view-robust", type: "mc",
    prompt: "Selector mana yang paling aman untuk tab Other Info di form sales order?",
    options: {
      a: "<code>//page[@name='other_information']</code>, memakai nama teknis elemen yang dibuat stabil",
      b: "<code>//page[@string='Other Info']</code>, memakai label yang terlihat oleh user",
      c: "<code>//notebook/page[3]</code>, memakai posisi urutan tab ketiga di form",
      d: "<code>//page[last()]</code>, memakai tab terakhir yang ada di notebook",
    },
    answer: "a",
    explain: "ir_ui_view.py 19.0 _valid_inheritance menolak atribut terjemahan (string) sebagai selector. Posisi (page[3], last()) bergeser saat addon lain atau versi baru menambah tab; name dibuat sebagai kait yang stabil." },
  { id: "0032-03", lesson: "0032", topic: "cust-view-xpath", type: "mc",
    prompt: "Anda ingin <code>commitment_date</code> wajib diisi saat <code>sinar_needs_installation</code> dicentang, tanpa menyalin field-nya. <code>position</code> mana yang tepat?",
    options: {
      a: "<code>replace</code>, lalu tulis ulang field dengan atribut required",
      b: "<code>after</code>, lalu tambahkan field kedua yang sudah required",
      c: "<code>inside</code>, lalu taruh atribut required di dalam field",
      d: "<code>attributes</code>, lalu setel atribut required berisi sebuah ekspresi",
    },
    answer: "d",
    explain: "Docs View records 19.0, position attributes: isi berupa <attribute name=...>; mengubah atribut elemen tanpa menggantinya, sehingga atribut dan view turunan lain atas field itu tetap utuh." },
  { id: "0032-04", lesson: "0032", topic: "cust-view-robust", type: "mc",
    prompt: "Addon hanya <code>depends: ['product']</code> dan menaruh field di grup <code>extra_info</code> tab Sales form produk. Di database tanpa app Sales, apa yang terjadi?",
    options: {
      a: "Upgrade gagal, karena grup extra_info tidak ada tanpa addon sale",
      b: "Field tidak terlihat, karena tab Sales tetap disembunyikan addon product",
      c: "Field tampil normal, karena tab Sales selalu terlihat di database",
      d: "Odoo otomatis memasang addon sale untuk memenuhi kebutuhan view itu",
    },
    answer: "b",
    explain: "product_views.xml 19.0: page sales invisible=\"1 or not sale_ok\" (grup extra_info tetap ada di arch). addons/sale/views/product_views.xml menghapus '1' lewat position attributes remove. Tanpa sale, tidak ada error, tapi tab tetap tersembunyi." },
  { id: "0032-oral-1", lesson: "0032", topic: "cust-view-xpath", type: "oral",
    prompt: "\"Tulis kode: view turunan <code>stock.view_picking_form</code> yang menaruh field <code>sinar_project_name</code> sesudah Source Document (hanya tampil kalau terisi), dan membuat <code>origin</code> tidak bisa diubah setelah transfer bukan draft lagi.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "<record id=\"view_picking_form_inherit_sinar_stock\" model=\"ir.ui.view\">\n    <field name=\"name\">stock.picking.form.inherit.sinar_stock</field>\n    <field name=\"model\">stock.picking</field>\n    <field name=\"inherit_id\" ref=\"stock.view_picking_form\"/>\n    <field name=\"arch\" type=\"xml\">\n        <xpath expr=\"//field[@name='origin']\" position=\"after\">\n            <field name=\"sinar_project_name\" invisible=\"not sinar_project_name\"/>\n        </xpath>\n        <xpath expr=\"//field[@name='origin']\" position=\"attributes\">\n            <attribute name=\"readonly\" add=\"state != 'draft'\" separator=\"or\"/>\n        </xpath>\n    </field>\n</record>\n\nInduk stock.view_picking_form dengan nama addon; origin hanya muncul sekali di form itu, jadi XPath @name cukup. Field baru dengan position after; readonly yang sudah ada ditambah syarat dengan add + separator or, bukan ditimpa. depends pada addon pemilik view, field harus ada di model.",
    checklist: [
      "inherit_id ref=\"stock.view_picking_form\"",
      "XPath ke @name (bukan @string), dicek unik di view induk",
      "position=\"after\" untuk field baru",
      "position=\"attributes\" dengan add + separator=\"or\" (tidak menimpa ekspresi lama)",
      "field harus ada di model, addon pemilik view di depends",
      "invisible/readonly di view hanya aturan form, bukan keamanan",
    ] },
  { id: "0032-oral-2", lesson: "0032", topic: "cust-view-robust", type: "oral",
    prompt: "\"Setelah <code>-u</code>, field baru Anda tidak terlihat di form sales order, padahal tidak ada error. Sebutkan langkah memeriksanya dan tiga penyebab yang mungkin.\" (90 detik)",
    sample: "Buka form dengan mode developer atau get_view di shell untuk melihat arch gabungan: apakah view turunan terpasang dan di mana field mendarat. Penyebab: locator memilih kecocokan pertama yang tersembunyi (date_order versi mode developer); anchor di tab/grup yang disembunyikan karena addon yang memunculkannya tidak terpasang (kurang depends); elemen atau field ber-groups yang tidak dimiliki user, dihapus dari arch; ekspresi invisible sendiri bernilai benar. Perbaikan: anchor bernama unik dan jalur lengkap, depends benar, cek groups/invisible.",
    checklist: [
      "periksa arch gabungan (mode developer atau get_view)",
      "locator memilih kecocokan pertama (yang tersembunyi)",
      "anchor di elemen yang disembunyikan karena addon lain tidak terpasang / kurang depends",
      "groups menghapus elemen dari arch untuk user di luar grup",
      "ekspresi invisible sendiri",
      "perbaikan: anchor bernama unik / jalur lengkap",
    ] },
]);
