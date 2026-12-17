# Kustomisasi Sales untuk CV Sinar Teknik (modul 8, lesson 0030-0032). Satu kebutuhan, satu addon: sinar_service
# tetap bisa dipasang tanpa Sales, dan addon ini hanya aktif kalau keduanya ada.
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal. Kunci: docs 19.0 "Module Manifests".
# Kode lab belum dijalankan di Odoo.
{
    'name': "Sinar Sale",
    'version': '19.0.1.0.0',
    'summary': "Proyek dan permintaan pemasangan di sales order CV Sinar Teknik",
    'category': 'Sales/Sales',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # sale: model sale.order, view sale.view_order_form; sale sendiri depends account_payment (-> account),
    # jadi account.move dan account.view_move_form juga tersedia, begitu pula product (lesson 0030).
    # sinar_service: model sinar.service.request dan form-nya, yang di-extend dari sini.
    'depends': ['sale', 'sinar_service'],
    # Hanya view turunan. Tidak ada model baru (_name), jadi tidak ada ACL baru.
    'data': [
        'views/product_template_views.xml',
        'views/sale_order_views.xml',
        'views/account_move_views.xml',
        'views/service_request_views.xml',
    ],
    'installable': True,
}
