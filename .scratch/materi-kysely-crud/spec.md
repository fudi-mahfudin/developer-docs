Status: ready-for-agent

# Spec: Modul "Data lanjutan: Kysely & CRUD" di track Node.js

Hasil grilling 2026-12-03. Konvensi umum ada di `docs/adr/0003-konvensi-materi-baru.md`, dan konvensi track Node.js ada di `.scratch/materi-nodejs/spec.md` (format lesson, slug, kicker, test). Spec ini hanya mencatat tambahan dan pengecualiannya.

## Problem Statement

Track `nodejs/` memakai Prisma sebagai satu-satunya contoh akses data (TypeORM hanya sebagai perbandingan). Belum ada materi tentang **Kysely**, type-safe SQL query builder yang makin sering dipakai di codebase TypeScript. Track ini juga belum punya jawaban terstruktur untuk pertanyaan interview yang sangat umum: **"jelaskan tahapan Anda membuat fitur CRUD"**. Saat ini CRUD hanya disinggung di 0019 (controller) dan 0036 (mock).

## Solution

Modul baru **"Data lanjutan: Kysely & CRUD"** berisi lima lesson ±20 menit (0036–0040), ditaruh setelah Review 4 (0035). Mock interview dipindah dari 0036 ke **0041** dan tetap jadi penutup track. Nomor lesson lain tidak berubah. Ada satu reference cheat-sheet CRUD baru yang dibuka dengan **versi jawaban 2 menit**.

## Keputusan

- **Letak:** modul baru dipasang di akhir, dan mock interview menjadi 0041. Hanya mock yang dinomori ulang: file, bank (`lesson` dan prefix `id`), test, tautan, dan nav.
- **Tanpa review terpisah (pengecualian ADR 0003):** modul sebelumnya (Testing & produksi) sudah diuji di 0035, jadi review tertunda satu modul tidak bisa diterapkan. Mock 0041 berfungsi sebagai pengujian modul ini. Pengecualian ini dicatat di ROADMAP.
- **Kysely sebagai alternatif, bukan pengganti Prisma.** Prisma tetap jadi ORM utama di track. Kysely diajarkan sebagai query builder, dengan perbandingan kapan memilih masing-masing di 0038.
- **Versi:** Kysely 0.29 (npm `kysely` 0.29.9, dicek 2026-12-03). Kicker dan MISSION menyebut "Kysely 0.29", ditambah catatan bahwa Kysely masih 0.x sehingga API bisa berubah antar-minor. Agent lesson memverifikasi API di kysely.dev / dokumentasi API resmi, tidak mengandalkan ingatan.
- **Database contoh:** PostgreSQL (`PostgresDialect` + `Pool` dari `pg`).
- **Integrasi NestJS** dibuat sendiri dengan custom provider (token `KYSELY`, `useFactory`) di `DatabaseModule`. Paket komunitas tidak dipakai, supaya sekaligus mengulang DI 0017–0018.
- **Lesson CRUD tidak terikat ORM:** tahapannya berlaku umum, dan potongan kodenya memakai **Kysely saja**, **tanpa** padanan Prisma.
- **Versi jawaban 2 menit** (±250–300 kata lisan): tahapan berurutan dengan satu kalimat "kenapa" per langkah. Muncul di tiga tempat dengan isi yang sama:
  1. kotak penutup lesson 0039
  2. bagian paling atas `nodejs/reference/tahapan-crud.html`
  3. `sample` soal oral di bank 0039
- **Slug topik** memakai prefix baru: `kysely-` (0036–0038) dan `crud-` (0039–0040).
- **Sumber primer** untuk `.cite`: kysely.dev (docs + API reference `kysely-org.github.io/kysely-apidoc`), README `kysely-codegen`, dokumentasi `node-postgres` (`node-postgres.com`), dokumentasi PostgreSQL (unique violation `23505`, `LIMIT/OFFSET`), docs.nestjs.com (custom provider), RFC 9110 (semantik `PUT`/`PATCH` tidak ada di 9110 → RFC 5789 untuk `PATCH`, status 404/409/412), dan draft IETF `Idempotency-Key` hanya bila disebut.
- Aturan umum tetap berlaku: blok kode ≤ 20 baris, ≥ 4 mc (posisi jawaban bervariasi) + ≥ 1 oral per bank, minimal satu soal oral "tulis kode" per lesson 0036–0040, satu `win` per lesson, dan track tidak merujuk track lain.

## Urutan lesson

| # | File | Modul | Isi | ±menit |
|---|---|---|---|---|
| 0036 | `0036-kysely-dasar.html` | Data lanjutan | Query builder vs ORM vs raw SQL; interface `Database` (tabel → tipe kolom, `Generated<>`, `Selectable`/`Insertable`/`Updateable`); `new Kysely<DB>({ dialect: new PostgresDialect({ pool }) })`; `selectFrom`/`insertInto`/`updateTable`/`deleteFrom`, `returning`, `execute` vs `executeTakeFirst` vs `executeTakeFirstOrThrow` | 20 |
| 0037 | `0037-kysely-lanjutan.html` | Data lanjutan | Join dan inferensi tipe hasil; `where` dinamis untuk filter opsional (`$if` atau query bertahap); template `sql` untuk raw SQL yang tetap terparameter; `db.transaction().execute(async trx => …)`; migrasi dengan `Migrator` + `FileMigrationProvider` (`up`/`down`); tipe dari `kysely-codegen` vs ditulis manual | 20 |
| 0038 | `0038-kysely-di-nestjs.html` | Data lanjutan | `DatabaseModule` dengan provider token `KYSELY` (`useFactory` membaca config), `@Inject(KYSELY)`, `db.destroy()` di `onModuleDestroy`; repository yang membungkus query; transaksi lintas repository (oper `trx`); Kysely vs Prisma: kapan memilih masing-masing | 20 |
| 0039 | `0039-tahapan-crud.html` | Data lanjutan | Tahapan: requirement & kontrak API → skema & migrasi → tipe → repository (query) → service (aturan bisnis) → DTO & validasi → controller & status code → error mapping → test. Kode Kysely per langkah. Ditutup kotak **versi jawaban 2 menit** | 20 |
| 0040 | `0040-keputusan-desain-crud.html` | Data lanjutan | Pagination offset vs cursor + whitelist kolom sort/filter; `PUT` vs `PATCH` dan update parsial; soft vs hard delete; unique violation → `409`, tidak ditemukan → `404`; optimistic concurrency (kolom `version`, `412`/`409`); idempotency `POST` (sebut saja); otorisasi per resource (cek pemilik) | 20 |
| 0041 | `0041-mock-interview.html` | Penutup | Mock lama 0036, dinomori ulang dan diperluas (lihat bawah); **opsional, ±45 menit, pengecualian durasi** | 45 |

## Perubahan mock (0041)

- Timer tetap 3 segmen `Konsep Node:15,Konsep NestJS:15,Live coding:15`.
- Babak 2 (Konsep NestJS) ditambah pertanyaan "jelaskan tahapan membuat fitur CRUD". Jawaban contohnya adalah versi 2 menit, dengan tautan ke `reference/tahapan-crud.html`.
- Babak 3 (Live coding) berubah menjadi "service dengan **Prisma atau Kysely** (pilih salah satu)". Jawaban contoh di `<details>` memuat dua varian service, dan setiap varian tetap ≤ 20 baris atau tetap masuk pengecualian jawaban model.
- Nav: sebelumnya → `0040-keputusan-desain-crud.html`, lalu `../index.html`. Nav "berikutnya" di 0035 menjadi 0036 Kysely.

## Reference

`nodejs/reference/tahapan-crud.html` berisi:
1. versi jawaban 2 menit (paling atas)
2. tabel tahapan (langkah → artefak → pertanyaan yang harus dijawab)
3. tabel keputusan desain dari 0040 (pilihan → kapan → status code)
4. checklist sebelum merge

Tautkan dari index, ROADMAP (daftar "baca ulang menjelang interview"), 0039, 0040, dan 0041.

## Dokumen track

- **MISSION:**
  - Success: ubah "service dengan Prisma" menjadi "service dengan Prisma atau Kysely".
  - Success, tambah: "Bisa menulis query Kysely yang type-safe (CRUD, join, filter dinamis, transaksi) dan menjelaskan kapan memilihnya dibanding Prisma".
  - Success, tambah: "Bisa menjelaskan tahapan membuat fitur CRUD dalam ±2 menit, beserta keputusan desainnya".
  - Constraints: tambah Kysely 0.29 dan catatan 0.x.
- **ROADMAP:** baris modul baru, mock → 0041, jumlah lesson 41, catatan pengecualian review, daftar "baca ulang" ditambah `tahapan-crud.html`.
- **GLOSSARY:** istilah baru (query builder, `Kysely<DB>`, dialect, `Migrator`, `kysely-codegen`, cursor pagination, soft delete, optimistic concurrency, dan seterusnya) dan slug `kysely-`/`crud-`.
- **RESOURCES:** sumber primer di atas.
- **`index.html`:** modul baru, mock 0041, dan reference baru.

## Testing

- `tests/nodejs/track.test.js`: lesson 0001–0041, mock = `0041`, seams tetap empat (0012, 0020, 0029, 0035), dan pengecualian blok kode > 20 baris pindah ke 0041.
- `tests/nodejs/modul-penutup.test.js`: nomor 0041, nav (0040 → index), tautan ke tiga reference, pertanyaan tahapan CRUD di babak 2, dan "Prisma atau Kysely" di babak 3.
- `tests/nodejs/modul-data-lanjutan.test.js` (baru):
  - kata kunci cakupan per lesson (tabel di atas)
  - `.cite` dan `<pre><code>` per lesson
  - slug `kysely-`/`crud-`
  - satu oral "tulis kode" per lesson
  - lesson 0039 tidak memuat `prisma`
  - versi 2 menit ada di 0039, di reference, dan di sample oral bank 0039
- `tests/nodejs/review.test.js`: tidak berubah (Review 4 tidak menarik dari modul baru).

## Out of scope

Kysely sebagai pengganti Prisma di lesson lama, padanan Prisma di lesson CRUD, review terpisah untuk modul ini, dialect selain PostgreSQL (cukup disebut), paket integrasi Nest komunitas, lab yang dijalankan, dan perubahan track lain.
