# Snapshot akhir modul 5 (lesson 0018-0021): view, action, menu, dan view turunan res.partner.
# ACL di security/ masih minimal (satu baris per model untuk user internal); modul 6 membahasnya lengkap.
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal (dict, str, list, bool), tanpa import atau variabel.
# Kunci yang dipakai: docs 19.0 "Module Manifests" (content/developer/reference/backend/module.rst).
{
    'name': "Sinar Service",
    # Naik dari 19.0.1.2.0: file data baru (view, action, menu, ACL) dan field baru di res.partner (perlu -u).
    'version': '19.0.1.3.0',
    'summary': "Permintaan servis dan garansi CV Sinar Teknik",
    'category': 'Services',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # product: model product.product (relasi produk yang diservis, lesson 0010).
    'depends': ['base', 'product'],
    # Urutan = urutan file dimuat (lesson 0018, 0020). ACL dulu; action didefinisikan sebelum menu yang
    # memakainya, jadi file menu paling akhir.
    'data': [
        'security/ir.model.access.csv',
        'views/service_tag_views.xml',
        'views/service_request_views.xml',
        'views/res_partner_views.xml',
        'views/sinar_service_menus.xml',
    ],
    'installable': True,
    'application': True,
}
