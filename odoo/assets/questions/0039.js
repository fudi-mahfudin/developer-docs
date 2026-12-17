// Soal lesson 0039 (track Odoo, modul Report & testing): report = ir.actions.report + template QWeb
// (html_container, external_layout, div.page, docs), t-field/t-out/t-options, t-lang, akses saat render, model
// report.<report_name> (_get_report_values), extend report standar dengan <template inherit_id> + XPath.
// Sumber: docs 19.0 reports.rst, actions.rst, qweb.rst, data.rst; odoo/addons/base/models/ir_actions_report.py,
// addons/sale/report/*.xml, addons/sale_stock/report/sale_order_report_templates.xml 19.0. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "rt-qweb-report": "Report & testing: report QWeb (action, template, nilai render)",
  "rt-report-inherit": "Report & testing: extend report standar",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0039-01", lesson: "0039", topic: "rt-qweb-report", type: "mc",
    prompt: "Record <code>ir.actions.report</code> tanda terima sudah ada, tapi tidak muncul di menu Print form permintaan servis. Field apa yang paling mungkin terlupa?",
    options: {
      a: "report_file, karena tanpa path template tidak ditemukan",
      b: "print_report_name, karena menu butuh nama file unduhan",
      c: "paperformat_id, karena report tanpa format kertas disembunyikan",
      d: "binding_model_id, karena binding itulah yang menempelkan report",
    },
    answer: "d",
    explain: "Docs 19.0 actions.rst (Report Actions): report yang didefinisikan dengan <record> perlu binding_model_id supaya tampil di menu Print model itu; binding_type default-nya sudah report. paperformat_id kosong berarti format company dipakai." },
  { id: "0039-02", lesson: "0039", topic: "rt-report-inherit", type: "mc",
    prompt: "Anda ingin nama proyek tampil di PDF quotation, sales order, <strong>dan</strong> pro-forma. Template mana yang di-inherit?",
    options: {
      a: "sale.report_saleorder_document, template dokumen yang dipanggil ketiga report",
      b: "sale.report_saleorder, template utama yang dipakai action Quotation",
      c: "web.external_layout, supaya proyek tampil di kop report",
      d: "sale.report_saleorder_pro_forma, karena template itulah yang paling lengkap",
    },
    answer: "a",
    explain: "addons/sale/report/ir_actions_report_templates.xml 19.0: report_saleorder (lewat report_saleorder_raw) dan report_saleorder_pro_forma sama-sama memanggil sale.report_saleorder_document dengan t-lang. Meng-inherit template dokumen berlaku untuk semuanya; external_layout dipakai semua report di semua app." },
  { id: "0039-03", lesson: "0039", topic: "rt-qweb-report", type: "mc",
    prompt: "Addon Anda punya model <code>report.sinar_service.report_service_receipt</code> yang <code>_get_report_values</code>-nya hanya mengembalikan <code>{'unit_history': ...}</code>. Apa akibatnya di template?",
    options: {
      a: "Tidak ada; Odoo tetap menambah docs dan doc_ids sendiri",
      b: "Upgrade gagal karena model report wajib punya field docs",
      c: "docs tidak ada di konteks, jadi loop docs gagal",
      d: "Template dirender dua kali, sekali untuk setiap sumber nilai",
    },
    answer: "c",
    explain: "Docs 19.0 reports.rst (Custom Reports) dan ir_actions_report.py _get_rendering_context: kalau model report.<report_name> ada, nilai dari _get_report_values yang dipakai dan docs/doc_ids/doc_model tidak diisi otomatis. Isi ketiganya sendiri." },
  { id: "0039-04", lesson: "0039", topic: "rt-report-inherit", type: "mc",
    prompt: "Template turunan memakai <code>&lt;xpath expr=\"//div[@id='informations']\" position=\"inside\"&gt;</code>. Kenapa ini lebih tahan upgrade daripada <code>//div[@class='row mb-4']/div[2]</code>?",
    options: {
      a: "XPath dengan class dilarang di template QWeb sejak Odoo 17",
      b: "id adalah anchor stabil, sedangkan class dan posisi mudah berubah",
      c: "position inside selalu jauh lebih cepat dirender daripada position after",
      d: "Odoo selalu mengabaikan indeks posisi pada XPath di template report",
    },
    answer: "b",
    explain: "Lesson 0032: pilih anchor ber-id/name. Class dan urutan kolom bisa berubah antar versi (atau oleh addon lain), dan anchor yang tidak ditemukan memecah upgrade. inside menaruh elemen di akhir baris tanpa bergantung pada kolom yang tampil." },
  { id: "0039-oral-1", lesson: "0039", topic: "rt-report-inherit", type: "oral",
    prompt: "\"Tulis kode: addon baru <code>sinar_service_extra</code> menambahkan nama teknisi dan tanggal tenggat ke tanda terima servis, tepat sesudah kolom garansi, tanpa mengubah <code>sinar_service</code>. Tulis manifest (bagian yang relevan) dan template-nya, lalu jelaskan pilihan Anda.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "# __manifest__.py\n'depends': ['sinar_service'],\n'data': ['report/service_receipt_templates.xml'],\n\n<template id=\"report_service_receipt_document_inherit_extra\"\n          inherit_id=\"sinar_service.report_service_receipt_document\">\n  <xpath expr=\"//div[@name='informations_warranty']\" position=\"after\">\n    <div class=\"col\" name=\"informations_technician\">\n      <strong>Teknisi</strong> <div t-field=\"doc.user_id\"/>\n    </div>\n    <div class=\"col\" name=\"informations_deadline\" t-if=\"doc.date_deadline\">\n      <strong>Tenggat</strong> <div t-field=\"doc.date_deadline\"/>\n    </div>\n  </xpath>\n</template>\n\nInherit template dokumen (bahasa pelanggan sudah diatur di sana), anchor ber-name, t-field untuk format, t-if untuk nilai kosong. Action report tetap sama; cukup -u.",
    checklist: [
      "depends ke sinar_service dan file template di data",
      "<template inherit_id=\"sinar_service.report_service_receipt_document\"> (template dokumen)",
      "XPath ke anchor ber-name dengan position yang tepat",
      "t-field untuk doc.user_id dan doc.date_deadline",
      "t-if untuk nilai yang bisa kosong / name pada elemen baru",
      "tidak perlu action baru; cukup -u",
    ] },
  { id: "0039-oral-2", lesson: "0039", topic: "rt-qweb-report", type: "oral",
    prompt: "\"Jelaskan apa saja yang terjadi sejak user menekan Print → Tanda Terima Servis sampai PDF terunduh: record dan template apa yang terlibat, dari mana <code>docs</code> berasal, dan aturan akses apa yang berlaku.\" (90 detik)",
    sample: "Menu Print berasal dari ir.actions.report dengan binding_model_id model permintaan servis. report_name = xmlid template QWeb. Kalau model report.<report_name> ada, _get_report_values menyusun docs/doc_ids/doc_model (dan nilai tambahan); kalau tidak, Odoo mem-browse record dari model action. Template dirender menjadi HTML (html_container, loop docs, template dokumen dengan t-lang, external_layout untuk kop company, isi di div.page), lalu wkhtmltopdf mengubahnya menjadi PDF dan mengunduh CSS dari server. Semua dirender sebagai user yang mencetak: ACL, record rule, dan field groups tetap berlaku.",
    checklist: [
      "ir.actions.report + binding_model_id → menu Print",
      "report_name = xmlid template QWeb",
      "docs dari model action, atau dari _get_report_values model report.*",
      "html_container / external_layout / div.page",
      "HTML → PDF oleh wkhtmltopdf (CSS diunduh dari server)",
      "dirender sebagai user: ACL, record rule, field groups",
    ] },
]);
