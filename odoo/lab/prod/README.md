# Lab produksi (baca): compose.prod.yaml

Folder ini melengkapi `../compose.prod.yaml` (lesson 0043). **Untuk dibaca.** Penulis materi tidak menjalankannya, dan menjalankannya tidak diperlukan untuk mengikuti lesson. Kalau Anda mencobanya, lakukan di mesin uji, bukan server klien.

| File | Isi |
|---|---|
| `Dockerfile` | image resmi `odoo:19.0-20261215` + tiga addon dari `../m11-produksi/` di `/opt/sinar-addons` |
| `odoo.conf` | config produksi: `workers`, `proxy_mode`, batas memori/waktu, satu database, database manager mati, tanpa koneksi database (diisi entrypoint) |
| `nginx.conf` | reverse proxy: HTTP → HTTPS, `/websocket` ke port 8072, header `X-Forwarded-*`, batas ukuran unggahan |
| `initdb/10-odoo-role.sh` | skrip init PostgreSQL: role `odoo` (`NOSUPERUSER NOCREATEDB`) untuk Odoo dan database `sinar` milik superuser `postgres` |
| `secrets/pg_password.txt` | password role `odoo`; **Anda buat sendiri**, tidak di-commit (`.gitignore`) |
| `secrets/pg_admin_password.txt` | password superuser `postgres`, hanya untuk service `db`; **Anda buat sendiri**, tidak di-commit |
| `certs/fullchain.pem`, `certs/privkey.pem` | **Anda sediakan sendiri** (sertifikat domain), tidak di-commit |

## Menyiapkan secret dan sertifikat

Dari folder `odoo/lab/`:

```sh
mkdir -p prod/secrets prod/certs
python3 -c 'import base64, os; print(base64.b64encode(os.urandom(24)).decode())' > prod/secrets/pg_password.txt
python3 -c 'import base64, os; print(base64.b64encode(os.urandom(24)).decode())' > prod/secrets/pg_admin_password.txt
chmod 644 prod/secrets/*.txt   # dibaca user odoo/postgres di container (secret file = bind mount, izin file host berlaku)
# Sertifikat: salin fullchain.pem dan privkey.pem dari penyedia sertifikat Anda ke prod/certs/.
```

## Role database: Odoo bukan superuser

Docs Odoo 19.0: "Make sure the PostgreSQL user (`--db_user`) is *not* a super-user, and that your databases are owned by a different user" ([deploy.rst#L588-L590](https://github.com/odoo/documentation/blob/19.0/content/administration/on_premise/deploy.rst#L588-L590)); supaya database manager sama sekali tidak berfungsi, user itu juga dibuat `no-createdb` dan database dimiliki user lain ([deploy.rst#L137-L142](https://github.com/odoo/documentation/blob/19.0/content/administration/on_premise/deploy.rst#L137-L142)).

Image `postgres` selalu membuat `POSTGRES_USER` sebagai superuser ([postgres content.md#L55-L63](https://github.com/docker-library/docs/blob/master/postgres/content.md#L55-L63)), jadi superuser itu di sini `postgres`, bukan role Odoo. Saat volume `db-data` masih kosong, image menjalankan skrip di `/docker-entrypoint-initdb.d` ([postgres content.md#L117-L136](https://github.com/docker-library/docs/blob/master/postgres/content.md#L117-L136)). `initdb/10-odoo-role.sh`:

- membuat role `odoo` dengan `LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE` dan password dari `pg_password.txt`;
- membuat database `sinar` dimiliki `postgres`, dengan opsi yang sama seperti saat Odoo membuatnya sendiri (`ENCODING 'unicode' LC_COLLATE 'C' TEMPLATE template0`, [odoo/service/db.py#L130-L150](https://github.com/odoo/odoo/blob/19.0/odoo/service/db.py#L130-L150)), lalu memasang `pg_trgm` (Odoo hanya memasangnya kalau ia yang membuat database, [L151-L167](https://github.com/odoo/odoo/blob/19.0/odoo/service/db.py#L151-L167));
- memberi role `odoo` hak `CONNECT` ke database dan `USAGE, CREATE` di schema `public` (cukup untuk membuat dan memiliki tabel Odoo).

Perintah `run --rm odoo -- -d sinar -i …` di bawah melihat database sudah ada (Odoo melewati pembuatannya, [odoo/cli/server.py#L101-L113](https://github.com/odoo/odoo/blob/19.0/odoo/cli/server.py#L101-L113)) lalu menginisialisasinya karena ada `-i`. Akibatnya Odoo tidak bisa membuat atau menghapus database lain, walaupun database manager entah bagaimana terbuka.

Password dibaca beberapa kali: oleh image `postgres` (`POSTGRES_PASSWORD_FILE` untuk superuser, skrip init untuk role `odoo`) saat volume `db-data` pertama kali dibuat, dan oleh `entrypoint.sh` image Odoo (`PASSWORD_FILE`) setiap container start. Mengganti isi file sesudah database dibuat **tidak** mengganti password di PostgreSQL; ganti dengan `ALTER ROLE odoo PASSWORD …` sebagai `postgres`.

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

- Menerbitkan dan memperbarui sertifikat otomatis, firewall, pemantauan, dan backup terjadwal ke server lain (lesson 0044 membahas cara backup, bukan penjadwalannya).
