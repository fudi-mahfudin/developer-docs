// Soal lesson 0030 (track Odoo, modul Kustomisasi app standar): tiga mekanisme pewarisan, _inherit tanpa _name
// (extension), depends, field incremental, dan _inherits (product.product → product.template, res.users → res.partner).
// Sumber: docs 19.0 ORM API "Inheritance and extension", Module Manifests; odoo/orm/model_classes.py, odoo/orm/models.py,
// addons/product/models/product_product.py 19.0. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "cust-inherit-extend": "Kustomisasi: _inherit menambah atau mengubah field model standar",
  "cust-inherits-delegation": "Kustomisasi: _inherits (delegasi) dan letak field",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0030-01", lesson: "0030", topic: "cust-inherit-extend", type: "mc",
    prompt: "Kelas <code>class SaleOrder(models.Model): _inherit = 'sale.order'</code> (tanpa <code>_name</code>) menambah satu field <code>Char</code>. Apa yang terjadi di database setelah <code>-u</code>?",
    options: {
      a: "Kolom baru ditambahkan ke tabel sale_order yang sudah ada",
      b: "Tabel baru dibuat untuk model turunan dengan salinan kolom",
      c: "Field disimpan di tabel ir_model_fields saja, bukan tabel model",
      d: "Tidak ada perubahan, karena field hanya hidup di memori",
    },
    answer: "a",
    explain: "Docs ORM 19.0, Extension: _inherit tanpa _name memperluas model yang sama di tempat; model_classes.py add_to_registry menambah definisi ke kelas model yang sama, dan field tersimpan menjadi kolom tabel model itu." },
  { id: "0030-02", lesson: "0030", topic: "cust-inherits-delegation", type: "mc",
    prompt: "Field <code>sinar_warranty_months</code> ditambahkan ke <code>product.template</code>. Apa hasil <code>variant.sinar_warranty_months = 24</code> pada satu varian?",
    options: {
      a: "Error, karena varian sama sekali tidak mengenal field template",
      b: "Hanya varian itu yang berubah, varian lain tetap 12",
      c: "Template berubah, jadi semua varian produk itu ikut 24",
      d: "Nilai tersimpan dua kali, di varian dan di template",
    },
    answer: "c",
    explain: "product.product memakai _inherits = {'product.template': 'product_tmpl_id'}; model_classes.py _add_inherited_fields membuat field template sebagai related lewat product_tmpl_id, jadi nilainya tersimpan di template dan dibagi semua varian." },
  { id: "0030-03", lesson: "0030", topic: "cust-inherit-extend", type: "mc",
    prompt: "Addon <code>sinar_sale</code> meng-extend <code>sale.order</code>, tapi <code>'depends'</code> hanya berisi <code>['base']</code>. Apa risikonya?",
    options: {
      a: "Tidak ada, Odoo selalu memuat semua addon sebelum addon kustom",
      b: "Model sale.order bisa belum ada di registry saat kelas dimuat",
      c: "Field baru otomatis selalu dibuat sebagai field kustom berawalan x_",
      d: "Odoo memasang sale secara diam-diam tanpa memberi pesan apa pun",
    },
    answer: "b",
    explain: "Docs Module Manifests: depends = addon yang harus dimuat lebih dulu karena addon ini memakai atau mengubah resource-nya. model_classes.py add_to_registry: TypeError 'Model %r does not exist in registry.' kalau model induk belum ada." },
  { id: "0030-04", lesson: "0030", topic: "cust-inherits-delegation", type: "mc",
    prompt: "Pernyataan mana yang benar tentang <code>_inherits</code> di Odoo 19.0?",
    options: {
      a: "Method model induk ikut diwarisi persis seperti pada _inherit biasa",
      b: "Field induk disalin ke tabel anak supaya pencarian lebih cepat",
      c: "Many2one penghubungnya boleh opsional dengan ondelete set null biasa saja",
      d: "Hanya field yang didelegasikan, dan Many2one-nya wajib dengan ondelete cascade/restrict",
    },
    answer: "d",
    explain: "Docs ORM 19.0, Delegation: 'methods are not inherited, only fields'. model_classes.py _check_inherits: Many2one harus ada, required, ondelete cascade atau restrict; field induk menjadi related, tidak disimpan di anak." },
  { id: "0030-oral-1", lesson: "0030", topic: "cust-inherit-extend", type: "oral",
    prompt: "\"Tulis kode: addon <code>sinar_partner</code> yang menambah field <code>sinar_region</code> (pilihan Jabodetabek/Jawa Barat/Lainnya) ke <code>res.partner</code> dan mengubah label <code>ref</code> menjadi 'Kode pelanggan'. Tulis <code>__manifest__.py</code> (cukup kunci penting) dan model-nya.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "# __manifest__.py\n{'name': \"Sinar Partner\", 'version': '19.0.1.0.0', 'license': 'LGPL-3',\n 'depends': ['base'], 'data': []}\n\n# models/res_partner.py\nfrom odoo import fields, models\n\nclass ResPartner(models.Model):\n    _inherit = 'res.partner'\n\n    sinar_region = fields.Selection(\n        [('jabodetabek', \"Jabodetabek\"), ('jabar', \"Jawa Barat\"), ('other', \"Lainnya\")],\n        string=\"Wilayah\")\n    ref = fields.Char(string=\"Kode pelanggan\")\n\nres.partner milik base, jadi depends cukup base. _inherit tanpa _name: model dan tabel tetap res.partner; sinar_region jadi kolom baru saat -i/-u. ref ditulis ulang dengan tipe sama, hanya string; atribut lain tetap. Prefiks addon pada field baru; tidak ada model baru, jadi tanpa ACL.",
    checklist: [
      "depends memuat addon pemilik model (base)",
      "_inherit = 'res.partner' tanpa _name",
      "field baru = kolom baru di tabel yang sama, dibuat saat -i/-u",
      "ubah field yang ada dengan tipe sama, hanya atribut yang berubah",
      "prefiks nama addon pada field baru",
      "tidak ada model baru, jadi tidak perlu ACL baru",
    ] },
  { id: "0030-oral-2", lesson: "0030", topic: "cust-inherits-delegation", type: "oral",
    prompt: "\"Klien minta field 'masa garansi' per produk, dan produknya punya varian warna. Di model mana Anda menaruh field-nya, dan apa yang terjadi kalau field itu dibaca atau ditulis dari varian? Jelaskan mekanisme di baliknya.\" (90 detik)",
    sample: "Di product.template lewat _inherit. product.product memakai _inherits ke template lewat product_tmpl_id, jadi field template muncul di varian sebagai field related yang tidak disimpan di tabel varian. Baca dari varian = nilai template; tulis dari varian = tulis template, semua varian ikut berubah. Field di product.product berarti nilai per varian dan tidak tampil di form template. Method template tidak ikut ke varian, hanya field.",
    checklist: [
      "field di product.template",
      "product.product _inherits template lewat product_tmpl_id",
      "field induk muncul sebagai related, tidak disimpan di anak",
      "tulis dari varian = tulis template, semua varian berubah",
      "field di varian = nilai per varian (bukan yang diminta)",
      "method tidak diwarisi lewat _inherits, hanya field",
    ] },
]);
