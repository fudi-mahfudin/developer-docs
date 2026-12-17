# Brief capstone: jadwal armada pengiriman CV Sinar Teknik

**Kasus fiktif.** CV Sinar Teknik dan semua orang di bawah ini rekaan, tetapi bentuk permintaannya umum di distributor yang mengirim barang dengan armada sendiri. Brief ini juga dirender di lesson 0051. Contoh solusinya ada terpisah di `capstone-solusi/`: buka setelah Anda selesai mendesain di kertas.

## Situasi

CV Sinar Teknik punya tiga kendaraan: dua pikap dan satu truk engkel. Setiap sore admin gudang menyusun rute besok di grup chat sopir. Masalah yang terulang tiap minggu:

- Pikap pernah berangkat dengan muatan di atas kapasitasnya, karena tidak ada yang menjumlahkan berat barang.
- Barang sudah divalidasi keluar gudang di Odoo, padahal belum naik kendaraan mana pun. Stok di sistem dan di gudang jadi tidak cocok.
- Sales tidak tahu barang pelanggannya ikut trip yang mana dan kapan berangkat.
- Sopir membawa surat jalan tulisan tangan yang sering tidak lengkap.

Perusahaan sudah memakai Odoo 19.0 Community dengan app Sales dan Inventory, dan punya dua cabang (dua company).

## Kebutuhan

- **K1.** Di penawaran, sales memilih cara kirim: armada CV Sinar Teknik atau diambil/diatur pelanggan. Delivery order dari sales order itu mengikuti pilihan tersebut.
- **K2.** Data kendaraan berisi nama, nomor polisi, dan kapasitas muatan dalam kg. Kendaraan yang sudah dijual diarsipkan, tidak dihapus.
- **K3.** Dispatcher menyusun trip: tanggal, kendaraan, sopir, dan daftar delivery order armada. Total berat delivery order dalam satu trip tidak boleh melebihi kapasitas kendaraannya.
- **K4.** Trip baru boleh berangkat kalau semua delivery order di dalamnya sudah siap (Ready). Delivery order armada tidak boleh divalidasi keluar gudang sebelum tripnya berangkat.
- **K5.** Trip baru boleh ditandai selesai kalau semua delivery order di dalamnya sudah Done.
- **K6.** Dari sales order, sales bisa membuka trip yang membawa barang pesanan itu.
- **K7.** Hak akses: hanya dispatcher yang membuat dan mengubah trip, user gudang dan sales hanya membaca, dan hanya manajer gudang yang mengelola kendaraan. Setiap cabang hanya melihat trip dan kendaraannya sendiri.
- **K8.** Surat jalan PDF per trip: nomor trip, tanggal, kendaraan dan nomor polisinya, sopir, lalu untuk setiap delivery order: pelanggan, alamat, produk, jumlah, dan kolom tanda tangan penerima.
- **K9.** Ada test otomatis untuk aturan K3, K4, K5 dan hak akses K7, supaya upgrade Odoo berikutnya bisa dicek cepat.

## Di luar brief

Rute dan peta, biaya BBM, aplikasi untuk sopir, integrasi kurir pihak ketiga (`stock_delivery`), nomor seri, dan kaitan dengan addon `sinar_service`. Sopir tidak punya login Odoo.
