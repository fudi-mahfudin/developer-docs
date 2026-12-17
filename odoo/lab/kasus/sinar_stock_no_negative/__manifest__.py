# Kasus 0047 (fiktif): gudang tertentu tidak boleh punya stok negatif.
# Hanya bergantung pada addon standar, jadi bisa dipasang dengan SNAPSHOT=kasus (README lab).
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal. Kunci: docs 19.0 "Module Manifests".
# Kode lab belum dijalankan di Odoo.
{
    'name': "Sinar Stock No Negative",
    'version': '19.0.1.0.0',
    'summary': "Kasus fiktif CV Sinar Teknik: larangan stok negatif per gudang",
    'category': 'Inventory/Inventory',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    'depends': ['stock'],
    # Tidak ada model baru (_name), jadi tidak ada ACL baru.
    'data': [
        'views/stock_warehouse_views.xml',
    ],
    'installable': True,
}
