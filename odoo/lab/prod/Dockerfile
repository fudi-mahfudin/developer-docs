# Image produksi CV Sinar Teknik (lesson 0043): image resmi + addon dari snapshot m11-produksi. Tidak dijalankan
# oleh penulis materi. Dibangun oleh compose.prod.yaml dengan context = odoo/lab (folder di atas folder ini).
# Kode ikut image: versi addon terkunci bersama image, dan tidak bisa berubah dari host (docs Docker Compose
# "Use Compose in production": hapus bind mount kode aplikasi).
FROM odoo:19.0-20261215

# Bukan /mnt/extra-addons: image resmi mendeklarasikannya sebagai VOLUME, dan perubahan isi path VOLUME di build
# berikutnya hanya dipertahankan BuildKit (builder lama membuangnya). Path sendiri menghindari perbedaan itu.
# prod/odoo.conf: addons_path = /opt/sinar-addons. klien/ (skrip eksternal) tidak ikut.
COPY m11-produksi/sinar_service /opt/sinar-addons/sinar_service
COPY m11-produksi/sinar_sale /opt/sinar-addons/sinar_sale
COPY m11-produksi/sinar_stock /opt/sinar-addons/sinar_stock
