// Soal lesson 0049 (track Odoo, modul Kasus nyata): field wajib saat posting (override _post sebelum super,
// is_sale_document, commercial_partner_id, bukan required=True, copy untuk credit note dari _reverse_moves, field ref
// standar) dan PDF invoice (template turunan account.report_invoice_document, XPath //div[@name='reference'],
// t-field/t-if, div#informations tampil karena _post mengisi invoice_date, PDF tersimpan di invoice_pdf_report_file
// dan dilepas oleh button_draft, template kustom pelanggan/journal, _get_name_invoice_report lokalisasi).
// Sumber: addons/account/models/account_move.py, account_move_send.py, controllers/portal.py, views/report_invoice.xml,
// views/account_report.xml 19.0; docs 19.0 qweb.rst, data.rst. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "kasus-field-invoice": "Kasus nyata: field wajib saat posting invoice",
  "kasus-pdf-invoice": "Kasus nyata: field tambahan di PDF invoice",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0049-01", lesson: "0049", topic: "kasus-pdf-invoice", type: "mc",
    prompt: "Nomor kontrak diperbaiki pada invoice yang sudah dikirim, tetapi unduhan PDF di portal tetap menampilkan nomor lama. Kenapa?",
    options: {
      a: "Browser pelanggan menyimpan cache PDF lama untuk waktu lama",
      b: "Template report belum di-upgrade dengan -u setelah perubahan kode",
      c: "Portal mengambil lampiran PDF yang disimpan saat invoice dikirim",
      d: "Field nomor kontrak tidak ikut dibaca oleh template report",
    },
    answer: "c",
    explain: "account_move_send.py 19.0 menyimpan PDF di invoice_pdf_report_file saat mengirim; portal (account/controllers/portal.py) mengunduh dokumen resmi dari lampiran itu untuk invoice terposting. Lampiran baru dilepas saat reset ke draft (_get_fields_to_detach)." },
  { id: "0049-02", lesson: "0049", topic: "kasus-field-invoice", type: "mc",
    prompt: "Kenapa nomor kontrak tidak dibuat <code>required=True</code> di field?",
    options: {
      a: "Karena draft otomatis tanpa nomor kontrak akan gagal disimpan",
      b: "Karena field Char tidak pernah boleh diberi atribut required",
      c: "Karena required=True hanya berlaku untuk field di model baru",
      d: "Karena required=True membuat field hilang dari report PDF invoice",
    },
    answer: "a",
    explain: "required=True berlaku saat menyimpan, untuk semua pelanggan. Klien hanya mensyaratkan nomor kontrak untuk invoice pelanggan kontrak yang diposting; karena itu pemeriksaan ada di _post, yang docstring-nya menyebut kelengkapan diperiksa saat posting." },
  { id: "0049-03", lesson: "0049", topic: "kasus-pdf-invoice", type: "mc",
    prompt: "Template turunan sudah menambah kolom sesudah <code>//div[@name='reference']</code>, tetapi PDF untuk satu pelanggan tidak menampilkannya. Apa yang paling mungkin?",
    options: {
      a: "Pelanggan itu belum login ke portal sebelum invoice dikirim",
      b: "Pelanggan itu memakai template PDF kustom tanpa dokumen standar",
      c: "Invoice pelanggan itu belum diberi tanggal jatuh tempo pembayaran",
      d: "Pelanggan itu memakai bahasa lain sehingga XPath tidak cocok",
    },
    answer: "b",
    explain: "_get_default_pdf_report_id (account_move_send.py 19.0) memakai invoice_template_pdf_report_id pelanggan, lalu journal, baru account.account_invoices. Template kustom yang tidak memanggil account.report_invoice_document tidak terkena XPath. Lokalisasi juga bisa mengganti _get_name_invoice_report." },
  { id: "0049-04", lesson: "0049", topic: "kasus-field-invoice", type: "mc",
    prompt: "Kenapa <code>sinar_contract_ref</code> dibiarkan <code>copy</code> (default), berbeda dengan <code>ref</code> standar yang <code>copy=False</code>?",
    options: {
      a: "Karena field Char wajib disalin supaya tracking tetap jalan",
      b: "Karena copy=False membuat field tidak bisa diisi lewat portal",
      c: "Karena field yang disalin otomatis tercetak di semua report",
      d: "Karena credit note dari _reverse_moves dibuat lewat copy juga",
    },
    answer: "d",
    explain: "account_move.py 19.0 _reverse_moves membuat credit note dengan copy(default_values). Kalau copy=False, credit note pelanggan kontrak akan kosong dan ditolak _post. Nomor kontrak berlaku untuk banyak invoice, jadi ikut disalin itu wajar." },
  { id: "0049-oral-1", lesson: "0049", topic: "kasus-pdf-invoice", type: "oral",
    prompt: "\"Tulis kode: <code>account.move</code> sudah punya Char <code>sinar_contract_ref</code>. Cetak nilainya di PDF invoice standar, di baris informasi sesudah kolom Reference, dan hanya kalau terisi.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "<odoo>\n    <template id=\"report_invoice_document\" inherit_id=\"account.report_invoice_document\">\n        <xpath expr=\"//div[@name='reference']\" position=\"after\">\n            <div class=\"col\" t-if=\"o.sinar_contract_ref\" name=\"sinar_contract_ref\">\n                <strong>No. Kontrak</strong>\n                <div t-field=\"o.sinar_contract_ref\"/>\n            </div>\n        </xpath>\n    </template>\n</odoo>\n# __manifest__.py: 'depends': ['account'], 'data': [..., 'report/report_invoice.xml']\n\nTemplate turunan, bukan salinan; variabel dokumen o; t-field memformat dan meng-escape; t-if menyembunyikan kalau kosong. Template kustom pelanggan/journal atau lokalisasi (_get_name_invoice_report) bisa mencetak dokumen lain.",
    checklist: [
      "<template inherit_id=\"account.report_invoice_document\">, bukan salinan template",
      "XPath //div[@name='reference'] dengan position=\"after\"",
      "kolom div class=\"col\" dengan label dan t-field=\"o.sinar_contract_ref\"",
      "t-if supaya kolom hilang kalau kosong",
      "file di data manifest dan depends account",
      "template kustom pelanggan/journal atau lokalisasi bisa mencetak dokumen lain",
    ] },
  { id: "0049-oral-2", lesson: "0049", topic: "kasus-field-invoice", type: "oral",
    prompt: "\"Tim keuangan menelepon: nomor kontrak di invoice yang sudah dikirim salah. Mereka sudah mengganti nilainya, tetapi PDF di portal tetap menampilkan nomor lama. Jelaskan penyebabnya dan prosedur perbaikannya, serta apa yang Anda ubah di addon supaya tidak terulang.\" (90 detik)",
    sample: "Saat dikirim, PDF dirender sekali dan disimpan di invoice_pdf_report_file. Unduhan PDF di portal mengambil lampiran resmi itu, bukan merender ulang. Prosedur: reset ke draft (button_draft melepas lampiran lewat _get_fields_to_detach; lampiran lama tetap ada dengan nama 'detached'), perbaiki nomor, posting ulang, kirim ulang supaya PDF baru dibuat. Di addon: field readonly ketika state bukan draft, aturan wajib tetap di _post sehingga posting ulang juga diperiksa, dan prosedur ditulis di catatan serah terima.",
    checklist: [
      "PDF disimpan sekali saat dikirim (invoice_pdf_report_file)",
      "unduhan portal memakai lampiran tersimpan, bukan render ulang",
      "reset ke draft melepas lampiran (button_draft/_get_fields_to_detach)",
      "perbaiki, posting ulang, kirim ulang untuk PDF baru",
      "field readonly sesudah draft di addon",
      "aturan wajib di _post ikut memeriksa posting ulang, atau catatan serah terima",
    ] },
]);
