// Soal lesson 0012 (track Odoo, modul ORM dasar): domain list dan objek Domain, dot path, any, search_count, _read_group.
// Sumber: docs 19.0 ORM API (Search domains) dan ORM changelog; odoo/orm/domains.py, odoo/orm/models.py 19.0.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "orm-domain": "ORM: domain dan objek Domain",
  "orm-count-read-group": "ORM: search_count dan _read_group",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0012-01", lesson: "0012", topic: "orm-domain", type: "mc",
    prompt: "Apa arti <code>['|', ('under_warranty', '=', True), ('cost', '=', 0), ('state', '!=', 'cancel')]</code>?",
    options: {
      a: "(bergaransi ATAU biaya 0) DAN bukan batal",
      b: "bergaransi ATAU (biaya 0 DAN bukan batal)",
      c: "bergaransi ATAU biaya 0 ATAU bukan batal",
      d: "bergaransi DAN biaya 0 DAN bukan batal",
    },
    answer: "a",
    explain: "Notasi prefiks: '|' mengikat tepat dua kondisi sesudahnya; kondisi sisanya digabung AND secara implisit (docs 19.0, Search domains)." },
  { id: "0012-02", lesson: "0012", topic: "orm-count-read-group", type: "mc",
    prompt: "<code>Req._read_group([], groupby=['user_id'], aggregates=['__count', 'cost:sum'])</code> mengembalikan apa?",
    options: {
      a: "List dict dengan kunci <code>user_id_count</code> dan <code>cost</code>",
      b: "Recordset teknisi yang sudah diurutkan menurut jumlah",
      c: "List tuple <code>(teknisi, jumlah, total)</code> per grup",
      d: "Satu angka: jumlah semua permintaan di database",
    },
    answer: "c",
    explain: "_read_group (odoo/orm/models.py) mengembalikan list tuple: nilai groupby lalu agregat sesuai urutan. user_id dikembalikan sebagai recordset res.users. List dict dengan user_id_count adalah format read_group lama." },
  { id: "0012-03", lesson: "0012", topic: "orm-domain", type: "mc",
    prompt: "Anda ingin permintaan yang <em>minimal satu</em> baris suku cadangnya bernama seal. Domain mana yang tepat?",
    options: {
      a: "<code>Domain('line_ids', '=', 'seal')</code> perbandingan langsung",
      b: "<code>Domain('line_ids', 'any', Domain('product_id.name', 'ilike', 'seal'))</code>",
      c: "<code>Domain('product_id.name', 'ilike', 'seal')</code> pada produk",
      d: "<code>Domain('line_ids.name', 'in', 'seal')</code> lewat titik",
    },
    answer: "b",
    explain: "Operator any (docs 19.0) cocok kalau minimal satu record di relasi (termasuk One2many) memenuhi sub-domain. product_id di permintaan adalah produk yang diservis, bukan suku cadang." },
  { id: "0012-04", lesson: "0012", topic: "orm-count-read-group", type: "mc",
    prompt: "Kenapa <code>Req.search_count(domain)</code> lebih tepat daripada <code>len(Req.search(domain))</code> untuk sekadar menghitung?",
    options: {
      a: "Karena search tidak boleh dipanggil dengan domain kosong",
      b: "Karena len pada recordset selalu melempar error singleton",
      c: "Karena search_count juga menghitung record yang sudah dihapus",
      d: "Karena search_count langsung mengembalikan int tanpa membuat recordset",
    },
    answer: "d",
    explain: "search_count menjalankan _search lalu mengembalikan len(query), sebuah int, tanpa membangun recordset (odoo/orm/models.py). len(recordset) sah, hanya kurang efisien untuk sekadar menghitung." },
  { id: "0012-oral-1", lesson: "0012", topic: "orm-count-read-group", type: "oral",
    prompt: "\"Tulis kode: hitung, per teknisi, jumlah permintaan dan total biaya untuk permintaan yang belum batal dan pelanggannya di Surabaya. Pakai objek <code>Domain</code> dan <code>_read_group</code>, lalu jelaskan bentuk hasilnya.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "from odoo.fields import Domain\n\ndomain = Domain('state', '!=', 'cancel') & Domain('partner_id.city', '=', 'Surabaya')\nrows = env['sinar.service.request']._read_group(\n    domain, groupby=['user_id'], aggregates=['__count', 'cost:sum'])\nfor user, count, total in rows:\n    print(user.name or \"-\", count, total)\n\nDua kondisi digabung dengan &; kota pelanggan lewat dot path partner_id.city. _read_group mengelompokkan di database. Hasilnya list tuple: groupby dulu lalu agregat. user_id dikembalikan sebagai record res.users, kosong untuk permintaan tanpa teknisi. __count = jumlah baris, cost:sum = total biaya.",
    checklist: [
      "from odoo.fields import Domain dan penggabungan dengan &",
      "dot path partner_id.city",
      "_read_group dengan groupby=['user_id']",
      "agregat __count dan cost:sum",
      "hasil = list tuple (groupby lalu agregat), di-unpack di loop",
      "nilai Many2one = recordset, kosong kalau NULL",
    ] },
  { id: "0012-oral-2", lesson: "0012", topic: "orm-domain", type: "oral",
    prompt: "\"Jelaskan arti <code>['|', ('under_warranty', '=', True), ('cost', '=', 0), ('state', '!=', 'cancel')]</code>, tulis ulang dengan objek <code>Domain</code>, dan sebutkan kapan memakai <code>search_count</code> alih-alih <code>len(search(...))</code>.\" (90 detik)",
    sample: "Kondisi dalam list digabung AND kecuali diberi operator prefiks. '|' mengikat tepat dua kondisi sesudahnya, jadi artinya (bergaransi ATAU biaya 0) DAN bukan batal. Dengan objek: (Domain('under_warranty', '=', True) | Domain('cost', '=', 0)) & Domain('state', '!=', 'cancel'); tanda kurungnya eksplisit. list(domain) kembali ke bentuk prefiks. Kalau hanya butuh jumlah, search_count mengembalikan int langsung tanpa membuat recordset.",
    checklist: [
      "kondisi dalam list digabung AND secara implisit",
      "'|' prefiks mengikat dua kondisi sesudahnya",
      "arti akhirnya (A ATAU B) DAN C",
      "versi Domain dengan | dan &",
      "list(domain) untuk kembali ke bentuk list",
      "search_count mengembalikan int tanpa membuat recordset",
    ] },
]);
