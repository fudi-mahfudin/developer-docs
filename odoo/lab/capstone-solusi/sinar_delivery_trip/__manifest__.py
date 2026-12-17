# Contoh solusi capstone 0051 (fiktif): jadwal armada pengiriman CV Sinar Teknik. Brief: ../../capstone-brief.md.
# Hanya bergantung pada addon standar, jadi bisa dipasang dengan SNAPSHOT=capstone-solusi (README lab).
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal. Kunci: docs 19.0 "Module Manifests".
# Kode lab belum dijalankan di Odoo.
{
    'name': "Sinar Delivery Trip",
    'version': '19.0.1.0.0',
    'summary': "Capstone fiktif CV Sinar Teknik: trip armada, kapasitas kendaraan, dan surat jalan",
    'category': 'Inventory/Inventory',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # sale_stock = link module sale + stock: memberi stock.picking.sale_id dan sale.order.picking_ids.
    'depends': ['sale_stock'],
    # Urutan penting: group dibuat sebelum ACL yang mereferensikannya; action dibuat sebelum menu.
    'data': [
        'security/sinar_delivery_trip_security.xml',
        'security/ir.model.access.csv',
        'data/ir_sequence_data.xml',
        'views/delivery_vehicle_views.xml',
        'views/delivery_trip_views.xml',
        'views/stock_picking_views.xml',
        'views/sale_order_views.xml',
        'report/delivery_trip_reports.xml',
        'report/delivery_trip_templates.xml',
    ],
    'installable': True,
}
