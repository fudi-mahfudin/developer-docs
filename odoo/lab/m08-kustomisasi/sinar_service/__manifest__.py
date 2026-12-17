# Snapshot akhir modul 6 (lesson 0022-0024): group Teknisi/Manajer Servis, ACL per group, record rule
# (teknisi hanya melihat tugasnya, multi-company), field groups, dan tombol status yang memeriksa akses.
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal (dict, str, list, bool), tanpa import atau variabel.
# Kunci yang dipakai: docs 19.0 "Module Manifests" (content/developer/reference/backend/module.rst).
{
    'name': "Sinar Service",
    # Naik dari 19.0.1.3.0: group, ACL, record rule, dan field baru company_id/manager_note (perlu -u).
    'version': '19.0.1.4.0',
    'summary': "Permintaan servis dan garansi CV Sinar Teknik",
    'category': 'Services',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # product: model product.product (relasi produk yang diservis, lesson 0010).
    'depends': ['base', 'product'],
    # Urutan = urutan file dimuat (lesson 0018, 0020, 0022). Group dulu, karena ACL (CSV) dan view/menu
    # mereferensikannya; action didefinisikan sebelum menu yang memakainya, jadi file menu paling akhir.
    'data': [
        'security/sinar_service_security.xml',
        'security/ir.model.access.csv',
        'views/service_tag_views.xml',
        'views/service_request_views.xml',
        'views/res_partner_views.xml',
        'views/sinar_service_menus.xml',
    ],
    'installable': True,
    'application': True,
}
