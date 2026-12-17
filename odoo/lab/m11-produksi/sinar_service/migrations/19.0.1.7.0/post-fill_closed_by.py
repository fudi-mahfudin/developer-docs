# Migration script sinar_service 19.0.1.7.0, fase post (lesson 0044). Kode lab belum dijalankan di Odoo.
#
# Kapan jalan (odoo/modules/migration.py dan odoo/modules/loading.py, 19.0):
# - hanya saat -u sinar_service, kalau versi terpasang < 19.0.1.7.0 <= versi di manifest; tidak saat -i (install baru);
# - fase "post" = sesudah model sinar_service dimuat, kolom baru closed_by_id dibuat, dan file data dimuat;
# - loader memanggil migrate(cr, version) dengan version = versi yang terpasang SEBELUM upgrade, lalu commit sendiri
#   setelah addon selesai di-upgrade. Skrip tidak boleh commit.
#
# Kenapa perlu: kolom baru tanpa default dibiarkan NULL untuk baris lama (models.py _init_column). Untuk permintaan
# yang selesai sebelum upgrade, tidak ada catatan siapa yang menutupnya; pendekatan terbaik adalah teknisinya, atau
# user terakhir yang mengubah record kalau teknisi kosong. Keputusan ini dibicarakan dengan klien (fiktif).
#
# SQL langsung, bukan ORM: satu UPDATE untuk semua baris, tidak memicu compute/tracking/chatter, dan tidak bergantung
# pada kode model yang mungkin berubah di versi berikutnya. Docs 19.0: developer/reference/upgrades/upgrade_scripts.rst.
import logging

_logger = logging.getLogger(__name__)


def migrate(cr, version):
    # Idempoten: hanya baris yang belum terisi. Kalau skrip dijalankan ulang (mis. setelah restore), hasilnya sama.
    cr.execute("""
        UPDATE sinar_service_request
           SET closed_by_id = COALESCE(user_id, write_uid)
         WHERE state = 'done' AND closed_by_id IS NULL
    """)
    _logger.info("sinar_service %s -> 19.0.1.7.0: closed_by_id diisi untuk %s permintaan selesai", version, cr.rowcount)
