# Kasus 0046 (fiktif): diskon di atas batas butuh approval manajer sales sebelum penawaran dikonfirmasi.
# Hanya bergantung pada addon standar, jadi bisa dipasang dengan SNAPSHOT=kasus (README lab).
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal. Kunci: docs 19.0 "Module Manifests".
# Kode lab belum dijalankan di Odoo.
{
    'name': "Sinar Discount Approval",
    'version': '19.0.1.0.0',
    'summary': "Kasus fiktif CV Sinar Teknik: approval manajer untuk diskon di atas batas",
    'category': 'Sales/Sales',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # sale membawa sales_team (grup group_sale_manager, crm.team.user_id) dan mail (activity) lewat depends-nya.
    'depends': ['sale'],
    # Tidak ada model baru (_name), jadi tidak ada ACL baru. Tipe activity dibuat sekali (noupdate).
    'data': [
        'data/mail_activity_type_data.xml',
        'views/res_company_views.xml',
        'views/sale_order_views.xml',
    ],
    'installable': True,
}
