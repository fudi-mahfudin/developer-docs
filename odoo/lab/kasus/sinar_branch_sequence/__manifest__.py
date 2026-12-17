# Kasus 0048 (fiktif): nomor sales order per cabang, mis. SO/SBY/2026/0001.
# Hanya bergantung pada addon standar, jadi bisa dipasang dengan SNAPSHOT=kasus (README lab).
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal. Kunci: docs 19.0 "Module Manifests".
# Kode lab belum dijalankan di Odoo.
{
    'name': "Sinar Branch Sequence",
    'version': '19.0.1.0.0',
    'summary': "Kasus fiktif CV Sinar Teknik: nomor sales order per cabang",
    'category': 'Sales/Sales',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # sale: sequence 'sale.order' dan sale.order.create yang memanggil next_by_code per company.
    'depends': ['sale'],
    # Tidak ada model baru dan tidak ada data sequence: sequence per cabang dibuat saat kode cabang diisi,
    # karena cabang adalah data database, bukan data addon.
    'data': [
        'views/res_company_views.xml',
    ],
    'installable': True,
}
