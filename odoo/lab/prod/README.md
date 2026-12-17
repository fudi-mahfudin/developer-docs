# Lab produksi (baca): compose.prod.yaml

Folder ini melengkapi `../compose.prod.yaml` (lesson 0043). **Untuk dibaca.** Penulis materi tidak menjalankannya, dan menjalankannya tidak diperlukan untuk mengikuti lesson. Kalau Anda mencobanya, lakukan di mesin uji, bukan server klien.

| File | Isi |
|---|---|
| `Dockerfile` | image resmi `odoo:19.0-20261215` + tiga addon dari `../m11-produksi/` di `/opt/sinar-addons` |
| `odoo.conf` | config produksi: `workers`, `proxy_mode`, batas memori/waktu, satu database, database manager mati, tanpa koneksi database (diisi entrypoint) |
| `nginx.conf` | reverse proxy: HTTP → HTTPS, `/websocket` ke port 8072, header `X-Forwarded-*`, batas ukuran unggahan |
| `secrets/pg_password.txt` | **Anda buat sendiri**, tidak di-commit (`.gitignore`) |
| `certs/fullchain.pem`, `certs/privkey.pem` | **Anda sediakan sendiri** (sertifikat domain), tidak di-commit |

## Menyiapkan secret dan sertifikat

Dari folder `odoo/lab/`:

```sh
mkdir -p prod/secrets prod/certs
python3 -c 'import base64, os; print(base64.b64encode(os.urandom(24)).decode())' > prod/secrets/pg_password.txt
chmod 644 prod/secrets/pg_password.txt   # dibaca user odoo di container (secret file = bind mount, izin file host berlaku)
# Sertifikat: salin fullchain.pem dan privkey.pem dari penyedia sertifikat Anda ke prod/certs/.
```

Password database dibaca dua kali: oleh image `postgres` (`POSTGRES_PASSWORD_FILE`) saat volume `db-data` pertama kali dibuat, dan oleh `entrypoint.sh` image Odoo (`PASSWORD_FILE`) setiap container start. Mengganti isi file sesudah database dibuat **tidak** mengganti password role `odoo` di PostgreSQL.

## Perintah

Semua dari folder `odoo/lab/`. `-f compose.prod.yaml` wajib di setiap perintah (tanpa itu Compose memakai `compose.yaml` dev).

| Perintah | Kegunaan |
|---|---|
| `docker compose -f compose.prod.yaml build odoo` | bangun image dengan addon terbaru |
| `docker compose -f compose.prod.yaml run --rm odoo -- -d sinar -i sinar_service,sinar_sale,sinar_stock --without-demo --stop-after-init` | buat database `sinar` dan pasang addon (sekali, di awal) |
| `docker compose -f compose.prod.yaml up -d` | jalankan semua service |
| `docker compose -f compose.prod.yaml logs -f odoo` | ikuti log (worker HTTP, cron, gevent) |
| `docker compose -f compose.prod.yaml run --rm odoo -- shell -d sinar` | `odoo shell` lewat entrypoint (`exec` tidak tahu password database) |
| `docker compose -f compose.prod.yaml stop odoo` lalu `docker compose -f compose.prod.yaml run --rm odoo -- -d sinar -u sinar_service --stop-after-init` lalu `docker compose -f compose.prod.yaml up -d odoo` | upgrade addon (lesson 0044); backup dulu |

`run --rm odoo -- …` melewati `entrypoint.sh`, yang menambahkan argumen database dari environment dan secret. `exec` langsung menjalankan perintah di container yang sudah hidup tanpa entrypoint, sehingga hanya melihat `odoo.conf` (yang di sini sengaja tanpa koneksi database).

## Yang belum dibahas (sengaja)

- Role PostgreSQL `odoo` di sini adalah superuser (dibuat dari `POSTGRES_USER`). Docs Odoo menyarankan `db_user` **bukan** superuser dan database dimiliki user lain. Itu butuh skrip inisialisasi PostgreSQL sendiri, di luar cakupan track ini.
- Menerbitkan dan memperbarui sertifikat otomatis, firewall, pemantauan, dan backup terjadwal ke server lain (lesson 0044 membahas cara backup, bukan penjadwalannya).
