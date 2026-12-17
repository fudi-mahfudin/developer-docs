# Lab (baca): addon CV Sinar Teknik untuk Odoo 19.0

Folder ini berisi kode lengkap yang dibahas di bagian **Lab (baca)** setiap lesson teknis. Lab **hanya untuk dibaca**: lesson menampilkan potongan kode, dan file utuhnya ada di sini. Menjalankannya di Docker boleh, tetapi tidak wajib, dan durasinya tidak dihitung dalam ±20 menit lesson.

**Kode di folder ini belum dijalankan** di Odoo sungguhan oleh penulis materi. Ketepatannya dijaga lewat sitasi ke dokumentasi dan source Odoo 19.0 di lesson, plus cek sintaks otomatis (`py_compile` untuk `.py`, parse untuk `.xml`). Contoh output di lesson berlabel "ilustrasi". Kalau hasil di mesin Anda berbeda, source 19.0 yang benar; laporkan ke agent.

Benang merahnya **CV Sinar Teknik** (fiktif), distributor peralatan listrik. Addon utamanya `sinar_service` (permintaan servis/garansi); kustomisasi Sales dan Inventory ada di addon terpisah (`sinar_sale`, `sinar_stock`), satu kebutuhan satu addon.

## Isi folder ini

| Path | Isi |
|---|---|
| `compose.yaml` | service `odoo` (`odoo:19.0-20261215`) dan `db` (`postgres:16`), untuk yang ingin mencoba |
| `odoo.conf` | config server, di-mount ke `/etc/odoo/odoo.conf`; memuat koneksi database supaya `docker compose exec` juga tersambung (lesson 0007) |
| `compose.prod.yaml`, `prod/` | versi **produksi** untuk dibaca (lesson 0043): image berisi addon, secret password database, role database Odoo bukan superuser (`prod/initdb/`), `workers`, `proxy_mode`, nginx + HTTPS, database manager mati; petunjuk di `prod/README.md` |
| `compose.debug.yaml`, `debug/` | opsional: Odoo di bawah debugpy + konfigurasi attach VS Code (lesson 0007) |
| `m01-python/` | skrip Python kecil untuk modul 1 (dijalankan dengan `python3` biasa, tanpa Odoo) |
| `m02-setup/` | snapshot akhir modul 2: `sinar_service` terpasang, masih tanpa model |
| `m03-orm-dasar/` | snapshot akhir modul 3: `sinar_service` dengan model `sinar.service.request`, `sinar.service.line`, `sinar.service.tag` (relasi ke `res.partner`, `product.product`, `res.users`); belum ada view dan ACL, jadi dibaca lewat `odoo shell` (lesson 0009–0012) |
| `m04-logic-orm/` | snapshot akhir modul 4: `sinar_service` dengan compute biaya dan tenggat, status garansi, constraint SQL (`models.Constraint`, `models.UniqueIndex` nomor seri) dan Python, override `create`/`write` (nomor urut sementara `SRV/…`) dan `@api.ondelete`; masih tanpa view dan ACL (lesson 0013–0016) |
| `m05-view/` | snapshot akhir modul 5: `sinar_service` dengan form, list, search, kanban, action window, menu, tombol status (`action_start`/`action_done`/`action_cancel`/`action_draft`), ACL minimal di `security/ir.model.access.csv` (dibahas lengkap di modul 6), dan view turunan form kontak (tab Servis + smart button, `_inherit = 'res.partner'`) (lesson 0018–0021) |
| `m06-security/` | snapshot akhir modul 6: `sinar_service` dengan group Teknisi/Manajer Servis (`security/sinar_service_security.xml`), ACL per group, record rule (teknisi hanya melihat tugasnya, multi-company), `company_id` + `check_company`, field `manager_note` ber-`groups`, dan tombol status yang memeriksa akses sebelum `sudo()` (lesson 0022–0024) |
| `alur-bisnis/` | modul 7 (Alur bisnis, lesson 0026–0029) **tidak punya snapshot**: modul itu tidak menambah kode addon. Isinya skrip `odoo shell` atas data demo `sale_management`/`purchase`/`stock`/`account` yang dipotong menjadi transkrip di Lab (baca) |
| `m08-kustomisasi/` | snapshot akhir modul 8: `sinar_service` dari `m06-security/` (tidak berubah) + `sinar_sale` (field di `sale.order`/`account.move`/`product.template`/`sinar.service.request`, override `action_confirm`/`_action_confirm`/`_prepare_invoice`/`_get_invoice_grouping_keys`, view turunan form sales order, invoice, produk) + `sinar_stock` (link module `sale_stock` + `sinar_sale`: `_get_new_picking_values`, `_action_done` picking, view turunan form transfer) (lesson 0030–0033) |
| `m09-workflow/` | snapshot akhir modul 9: `sinar_sale` dan `sinar_stock` dari `m08-kustomisasi/` (tidak berubah) + `sinar_service` dengan wizard "tutup servis" (`wizard/`, `TransientModel`), nomor dari `ir.sequence` dan cron pengingat garansi habis (`data/`, noupdate), data demo (`demo/`), `mail.thread` + activity + `<chatter/>`, dan route HTTP status servis (`controllers/`); folder `klien/` berisi skrip Python eksternal (XML-RPC dan JSON-2), bukan addon (lesson 0035–0038) |
| `m10-report-testing/` | snapshot akhir modul 10: `sinar_stock` dan `klien/` dari `m09-workflow/` (tidak berubah) + `sinar_service` dengan report PDF tanda terima servis (`report/`: `ir.actions.report`, template QWeb, model `report.sinar_service.report_service_receipt`) dan test (`tests/`: `TransactionCase` + `Form` untuk logic modul 4, render report, jumlah query) + `sinar_sale` dengan report sales order turunan (nama proyek) dan test post_install untuk override modul 8; folder `latihan/` berisi potongan kode latihan N+1, bukan addon (lesson 0039–0041). Test ditulis tetapi belum dijalankan; perintahnya ada di lesson 0040 |
| `m11-produksi/` | snapshot akhir modul 11: `sinar_sale`, `sinar_stock`, dan `klien/` dari `m10-report-testing/` (tidak berubah; `latihan/` modul 10 tidak ikut) + `sinar_service` versi `19.0.1.7.0` dengan field `closed_by_id`, migration script `migrations/19.0.1.7.0/post-fill_closed_by.py` yang mengisinya untuk permintaan lama, dan patch widget OWL di `static/src/` (bundle `web.assets_backend`) (lesson 0043–0045) |
| `kasus/<addon>/` | modul 12 (Kasus nyata, lesson 0046–0049) **tidak punya snapshot mNN**: satu addon kecil per kasus fiktif, masing-masing dengan test (ditulis, belum dijalankan): `sinar_discount_approval` (0046, approval diskon), `sinar_stock_no_negative` (0047, larangan stok negatif per gudang), `sinar_branch_sequence` (0048, nomor sales order per cabang), `sinar_invoice_contract` (0049, nomor kontrak wajib di invoice dan PDF-nya). Semua addon kasus hanya bergantung pada addon standar, jadi `SNAPSHOT=kasus` di `.env` cukup untuk me-mount semuanya; pakai database baru (mis. `kasus`) |
| `capstone-brief.md`, `capstone-solusi/` | capstone 0051: brief klien fiktif "jadwal armada pengiriman" (juga dirender di lesson) dan contoh solusinya, addon `sinar_delivery_trip` (trip armada, kendaraan, hook `_action_done` picking, cara kirim di sales order, group Dispatcher, surat jalan PDF, test; ditulis, belum dijalankan). Buka solusi setelah mencoba mendesain sendiri. Hanya bergantung pada `sale_stock`, jadi `SNAPSHOT=capstone-solusi` di `.env` cukup; pakai database baru (mis. `capstone`) |

## Cara membaca snapshot

1. Buka snapshot modul yang sedang dipelajari, mis. `m03-orm-dasar/`. Isinya **keadaan semua addon di akhir modul itu**, bukan hanya file yang berubah.
2. Mulai dari `__manifest__.py` setiap addon: `depends` menunjukkan addon apa yang dibutuhkan, `data` menunjukkan urutan file XML/CSV dimuat.
3. Lanjut ke `__init__.py` lalu `models/`, kemudian `security/`, `views/`, dan `tests/`.
4. Untuk melihat apa yang berubah di satu modul, bandingkan dua snapshot berurutan, mis. `diff -ru m02-setup m03-orm-dasar`.

## Opsional: menjalankannya di Docker

Butuh Docker dengan Compose. Image `odoo:19.0-20261215` tersedia untuk amd64 dan arm64v8 (dicek di Docker Hub 2026-12-17), jadi juga jalan di Mac Apple Silicon. Sumber image: [Docker Hub `odoo`](https://hub.docker.com/_/odoo) dan [Dockerfile 19.0](https://github.com/odoo/docker/blob/master/19.0/Dockerfile).

1. Pilih snapshot dengan variabel `SNAPSHOT` (default `m02-setup`): `SNAPSHOT=m11-produksi docker compose up -d`, atau tulis `SNAPSHOT=m11-produksi` di file `.env` di folder ini supaya berlaku untuk semua perintah `docker compose` berikutnya. `compose.yaml` me-mount `./${SNAPSHOT:-m02-setup}` ke `/mnt/extra-addons` (interpolasi Compose, lesson 0043). Mengedit baris itu langsung juga boleh.
2. Jalankan dari folder ini: `docker compose up -d`, lalu buka `http://localhost:8069` dan buat database lewat database manager (centang "Demo data" kalau lab membutuhkannya; sejak 18.3 data demo tidak dimuat secara default).
3. `command: ["--", "--dev=all"]` meneruskan `--dev=all` ke `odoo`: entrypoint image menjalankan `odoo` dengan argumen sesudah `--` ([entrypoint.sh](https://github.com/odoo/docker/blob/master/19.0/entrypoint.sh)).

| Perintah | Kegunaan |
|---|---|
| `docker compose run --rm odoo -- -d sinar -i sinar_service --with-demo --stop-after-init` | buat DB `sinar` dengan data demo dan pasang addon |
| `docker compose run --rm odoo -- -d sinar -u sinar_service --stop-after-init` | upgrade addon setelah mengubah kode atau XML |
| `docker compose exec odoo odoo shell -d sinar` | REPL Python dengan `env` siap pakai |
| `http://localhost:8069/odoo?debug=1` | buka UI dengan mode developer |

Catatan: `--dev=reload` lewat bind mount di Docker Desktop macOS belum tentu andal mendeteksi perubahan file. Kalau tidak jalan, `docker compose restart odoo`.
