# Snapshot akhir modul 11 (lesson 0043-0045). Kode lab belum dijalankan di Odoo.
# controllers: route HTTP (lesson 0038); wizard: TransientModel "tutup servis" (lesson 0035);
# report: nilai render tanda terima servis (lesson 0039). tests/ TIDAK diimpor di sini: test runner Odoo mencari
# subpaket tests sendiri (docs 19.0 testing.rst). migrations/ juga tidak diimpor: loader memuat skripnya per file
# saat -u (odoo/modules/migration.py).
from . import controllers, models, report, wizard
