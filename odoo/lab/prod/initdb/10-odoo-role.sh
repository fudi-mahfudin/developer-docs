#!/bin/sh
set -e
# Skrip init PostgreSQL produksi (lesson 0043), di-mount ke /docker-entrypoint-initdb.d oleh compose.prod.yaml. Tidak
# dijalankan oleh penulis materi. Image postgres menjalankannya SEKALI, saat volume db-data masih kosong, sebagai
# superuser POSTGRES_USER (docker-library/docs postgres/content.md, "Initialization scripts").
#
# Docs Odoo 19.0 (administration/on_premise/deploy.rst, Security dan Database): db_user jangan superuser, database
# dimiliki user lain (mis. superuser postgres), dan tanpa hak membuat database supaya database manager benar-benar
# tidak berfungsi. Jadi:
# - role odoo (db_user Odoo) dibuat tanpa superuser dan tanpa hak membuat database atau role;
# - database sinar dibuat di sini, dimiliki postgres, dengan opsi yang sama dengan _create_empty_database Odoo
#   (odoo/service/db.py 19.0); Odoo melihat database sudah ada dan langsung menginisialisasinya saat -i;
# - pg_trgm dipasang di sini karena Odoo hanya memasangnya saat ia sendiri yang membuat database;
# - role odoo boleh membuat tabel di schema public (sejak PostgreSQL 15 hak itu tidak lagi diberikan ke semua user).
# Password role odoo = isi secret pg_password, sama dengan yang dibaca entrypoint image Odoo (PASSWORD_FILE).
pw="$(cat /run/secrets/pg_password)"
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" -v pw="$pw" <<'SQL'
CREATE ROLE odoo LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE PASSWORD :'pw';
CREATE DATABASE sinar OWNER postgres ENCODING 'unicode' LC_COLLATE 'C' TEMPLATE template0;
GRANT CONNECT, TEMPORARY ON DATABASE sinar TO odoo;
\connect sinar
CREATE EXTENSION IF NOT EXISTS pg_trgm;
GRANT USAGE, CREATE ON SCHEMA public TO odoo;
SQL
