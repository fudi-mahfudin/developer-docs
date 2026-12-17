# Kasus 0049 (fiktif): nomor kontrak pelanggan wajib diisi dan wajib tercetak di PDF invoice.
# Hanya bergantung pada addon standar, jadi bisa dipasang dengan SNAPSHOT=kasus (README lab).
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal. Kunci: docs 19.0 "Module Manifests".
# Kode lab belum dijalankan di Odoo.
{
    'name': "Sinar Invoice Contract",
    'version': '19.0.1.0.0',
    'summary': "Kasus fiktif CV Sinar Teknik: nomor kontrak wajib di invoice dan PDF-nya",
    'category': 'Accounting/Accounting',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # account: account.move, view_move_form, view_partner_property_form, template report_invoice_document.
    'depends': ['account'],
    # Tidak ada model baru (_name), jadi tidak ada ACL baru.
    'data': [
        'views/res_partner_views.xml',
        'views/account_move_views.xml',
        'report/report_invoice.xml',
    ],
    'installable': True,
}
