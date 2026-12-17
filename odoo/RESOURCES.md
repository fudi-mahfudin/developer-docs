# Odoo Development Resources

Sumber untuk `<sup class="cite">` harus primer (ADR 0001 aturan 9): dokumentasi resmi Odoo 19.0 (`odoo.com/documentation/19.0/`) atau baris source di `github.com/odoo/odoo/blob/19.0/…`. Agent lesson menambahkan halaman spesifik (bukan halaman depan) beserta "Use for" ke subbagian modulnya saat fakta dipakai, dan memverifikasi URL saat itu. Buku, kursus, blog, dan forum hanya dicantumkan di bagian "Bacaan" di bawah, tidak untuk `.cite`.

## Knowledge

### Dokumentasi resmi Odoo 19.0

- [Developer tutorials 19.0](https://www.odoo.com/documentation/19.0/developer/tutorials.html)
  Use for: alur resmi membuat addon dari nol (server framework 101), urutan topik model → security → view → relasi → compute → action → inheritance.
- [ORM API reference 19.0](https://www.odoo.com/documentation/19.0/developer/reference/backend/orm.html)
  Use for: `models.Model`, field, recordset, `env`, domain, decorator `api`, `create`/`write`/`unlink`, context, `sudo`.
- [ORM changelog 19.0 (source dokumentasi)](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/backend/orm/changelog.rst)
  Use for: perubahan API antar-versi untuk kotak "Di versi ≤ 17" (mis. `models.Constraint` sejak 18.1, `_read_group` sejak 18.2, `record._cr/_context/_uid` deprecated di 19).
- [Developer reference 19.0](https://www.odoo.com/documentation/19.0/developer/reference.html)
  Use for: view (`backend/views`), security (`backend/security`), data file, action, QWeb report, testing, HTTP controller, module manifest, upgrade script.
- [Source Odoo branch 19.0](https://github.com/odoo/odoo/tree/19.0)
  Use for: perilaku yang tidak tertulis di dokumentasi (method `sale.order`, `stock.picking`, `account.move`). Sitasi ke baris spesifik.
- [odoo/release.py di branch 19.0](https://github.com/odoo/odoo/blob/19.0/odoo/release.py)
  Use for: versi Python dan PostgreSQL yang didukung (dicek 2026-12-17).
- [Standard and extended support (source dokumentasi)](https://github.com/odoo/documentation/blob/20.0/content/administration/standard_extended_support.rst)
  Use for: tanggal rilis dan akhir support per versi (dicek 2026-12-17).
- [Opsi CLI `odoo-bin` 19.0 (source dokumentasi)](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/cli.rst)
  Use for: `-i`, `-u`, `--dev`, `--with-demo`, `--test-tags`, `--stop-after-init` di perintah lab.

### Image Docker resmi

- [Docker Hub `odoo`](https://hub.docker.com/_/odoo)
  Use for: daftar tag (termasuk tag bertanggal `19.0-<tanggal>`), arsitektur yang didukung, variabel environment `HOST`/`USER`/`PASSWORD`.
- [odoo/docker: Dockerfile 19.0](https://github.com/odoo/docker/blob/master/19.0/Dockerfile), [entrypoint.sh](https://github.com/odoo/docker/blob/master/19.0/entrypoint.sh), [odoo.conf](https://github.com/odoo/docker/blob/master/19.0/odoo.conf)
  Use for: base image Ubuntu noble, path `/mnt/extra-addons`, `/var/lib/odoo`, `/etc/odoo/odoo.conf`, port 8069, cara entrypoint meneruskan argumen sesudah `--` (dicek 2026-12-17).
- [Docker Hub `postgres`](https://hub.docker.com/_/postgres)
  Use for: `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, volume data.

### Docker Compose dan debugging (modul Setup)

- [Docker Docs: Compose file reference, container spec](https://docs.docker.com/reference/compose-file/container-spec/)
  Use for: `command` menimpa `CMD` image, short syntax `volumes` (bind mount vs named volume).
- [Docker Docs: `docker compose run`](https://docs.docker.com/reference/cli/docker/compose/run/), [`exec`](https://docs.docker.com/reference/cli/docker/compose/exec/), [`logs`](https://docs.docker.com/reference/cli/docker/compose/logs/), [`down`](https://docs.docker.com/reference/cli/docker/compose/down/)
  Use for: container sekali pakai tanpa port service, perintah di container yang sedang jalan (tanpa entrypoint), mengikuti log, volume yang bertahan.
- [Odoo 19.0 docs: Developer mode](https://github.com/odoo/documentation/blob/19.0/content/applications/general/developer_mode.rst) dan [Module Manifests](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/backend/module.rst)
  Use for: `?debug=1`, kunci `__manifest__.py` (dicek 2026-12-17).
- [debugpy README](https://github.com/microsoft/debugpy/blob/main/README.md), [VS Code: Python debugging](https://code.visualstudio.com/docs/python/debugging), [paket `python3-debugpy` Ubuntu noble](https://packages.ubuntu.com/noble/python3-debugpy)
  Use for: kotak opsional debugpy di 0007 (`--listen 0.0.0.0:5678`, attach + `pathMappings`).

### Produksi (modul Produksi)

- [Odoo 19.0 docs: System configuration (source dokumentasi)](https://github.com/odoo/documentation/blob/19.0/content/administration/on_premise/deploy.rst)
  Use for: server multi-thread vs prefork, rumus jumlah worker dan RAM, `proxy_mode`, contoh nginx (HTTPS, `/websocket`), `dbfilter`, `list_db`, keamanan database manager, backup harian (dicek 2026-12-17).
- [Odoo 19.0 docs: Upgrade scripts (source dokumentasi)](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/upgrades/upgrade_scripts.rst) dan [odoo/modules/migration.py](https://github.com/odoo/odoo/blob/19.0/odoo/modules/migration.py)
  Use for: `migrations/<versi>/{pre,post,end}-*.py`, `migrate(cr, version)`, kapan skrip dijalankan.
- [odoo/cli/db.py](https://github.com/odoo/odoo/blob/19.0/odoo/cli/db.py), [odoo/service/db.py](https://github.com/odoo/odoo/blob/19.0/odoo/service/db.py), [odoo/cli/neutralize.py](https://github.com/odoo/odoo/blob/19.0/odoo/cli/neutralize.py)
  Use for: `odoo db dump/load`, isi zip backup (`dump.sql`, `filestore`, `manifest.json`), neutralize.
- [Odoo 19.0 docs: Assets](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/frontend/assets.rst), [Patching code](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/frontend/patching_code.rst), [Owl components](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/frontend/owl_components.rst), [Javascript modules](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/frontend/javascript_modules.rst), [Registries](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/frontend/registries.rst)
  Use for: kunci `'assets'`, `web.assets_backend`, modul native `@addon/path`, `patch` + `super`, registry `fields`.
- [Docker Docs: Use Compose in production](https://docs.docker.com/compose/how-tos/production/), [Secrets in Compose](https://docs.docker.com/compose/how-tos/use-secrets/), [Interpolation](https://docs.docker.com/reference/compose-file/interpolation/)
  Use for: beda file Compose dev dan produksi, secret di `/run/secrets`, `${SNAPSHOT:-m02-setup}`.
- [nginx: ngx_http_core_module](https://nginx.org/en/docs/http/ngx_http_core_module.html) dan [PostgreSQL 16: pg_dump](https://www.postgresql.org/docs/16/app-pgdump.html)
  Use for: `client_max_body_size` (default 1m), format dump custom `-Fc`.

### Komunitas (OCA)

- [Odoo Community Association (OCA) di GitHub](https://github.com/OCA)
  Use for: contoh addon nyata, status port ke 19.0, konvensi kode komunitas.
- [OCA maintainer-tools](https://github.com/OCA/maintainer-tools)
  Use for: panduan gaya dan struktur addon OCA (`CONTRIBUTING.md`).
- [OCA stock-logistics-workflow 19.0: `stock_no_negative`](https://github.com/OCA/stock-logistics-workflow/tree/19.0/stock_no_negative)
  Use for: pembanding kasus 0047 (larangan stok negatif lewat constraint di `stock.quant`, aturan per produk/kategori/lokasi). Baca aturannya sebelum memilih antara modul OCA dan addon sendiri.

## Bacaan

- [Forum Odoo](https://www.odoo.com/forum/help-1) dan issue [odoo/odoo](https://github.com/odoo/odoo/issues): boleh ditautkan sebagai bacaan dari lesson kalau cocok dengan 19.0, tidak untuk `.cite`.

## Bacaan lanjutan (di luar cakupan)

- **OWL lanjutan**: komponen, hook, service, dan registry di luar patch widget sederhana. [Frontend reference 19.0](https://www.odoo.com/documentation/19.0/developer/reference/frontend.html).
- **Odoo Enterprise dan Odoo.sh**: app berlisensi dan platform hosting resmi. Track ini memakai Community dan server sendiri.
- **Migrasi addon antar-versi major** (mis. 18.0 → 19.0): track ini hanya membahas upgrade di versi yang sama. Mulai dari ORM changelog dan [OCA OpenUpgrade](https://github.com/OCA/OpenUpgrade).
- **Tuning performa skala besar**: tuning PostgreSQL, cache, dan worker untuk ribuan pengguna, di luar profiling dasar di lesson 0041.
- **MRP (Manufacturing)**: bill of materials dan manufacturing order; mengonsumsi komponen dan menghasilkan produk jadi lewat `stock.move` yang sama dengan Inventory.
- **POS (Point of Sale)**: aplikasi kasir berbasis frontend OWL yang bisa berjalan offline lalu menyinkronkan order ke backend.
- **HR dan Payroll**: data karyawan, cuti, dan absensi ada di Community; Payroll (slip gaji) adalah app Enterprise.
- **Project**: task, stage, dan timesheet; sering dipakai bersama Sales untuk menagih jasa per jam.
