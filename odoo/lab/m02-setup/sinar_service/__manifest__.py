# Snapshot akhir modul 2 (lesson 0005-0007): addon terinstal, masih kosong. Kode lab belum dijalankan di Odoo.
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal (dict, str, list, bool), tanpa import atau variabel.
# Kunci yang dipakai: docs 19.0 "Module Manifests" (content/developer/reference/backend/module.rst).
{
    'name': "Sinar Service",
    # "1.0.0" diubah Odoo menjadi "19.0.1.0.0" (adapt_version di odoo/modules/module.py); ditulis lengkap supaya jelas.
    'version': '19.0.1.0.0',
    'summary': "Permintaan servis dan garansi CV Sinar Teknik",
    'category': 'Services',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # base selalu terpasang, tetapi tetap ditulis supaya addon ini ikut di-update saat base di-update.
    'depends': ['base'],
    # Modul 5 (views/) dan modul 6 (security/) menambah file di sini; urutannya = urutan file dimuat.
    'data': [],
    'installable': True,
    'application': True,
}
