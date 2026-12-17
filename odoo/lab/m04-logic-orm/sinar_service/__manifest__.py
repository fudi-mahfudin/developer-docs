# Snapshot akhir modul 4 (lesson 0013-0016): logika model (compute, constraint, override CRUD).
# Belum ada view (modul 5) dan ACL (modul 6).
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal (dict, str, list, bool), tanpa import atau variabel.
# Kunci yang dipakai: docs 19.0 "Module Manifests" (content/developer/reference/backend/module.rst).
{
    'name': "Sinar Service",
    # Naik dari 19.0.1.1.0: field baru, compute tersimpan, constraint SQL (skema berubah, perlu -u).
    'version': '19.0.1.2.0',
    'summary': "Permintaan servis dan garansi CV Sinar Teknik",
    'category': 'Services',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # product: model product.product (relasi produk yang diservis, lesson 0010).
    'depends': ['base', 'product'],
    # Masih kosong: views/ menyusul di modul 5, security/ di modul 6. Urutan daftar = urutan file dimuat.
    'data': [],
    'installable': True,
    'application': True,
}
