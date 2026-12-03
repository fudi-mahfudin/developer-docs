# 02: Modul Data lanjutan, bagian Kysely (0036–0038)

Status: resolved

**Blocked by:** 01

**What to build:** Lesson 0036–0038 sesuai tabel di `../spec.md`:
- HTML di `nodejs/lessons/`, mengikuti format lesson track (kicker `Lesson NNNN · Node.js · Data lanjutan · ±20 menit`, satu `win`, cite bernomor, `lesson-nav`)
- Bank soal `nodejs/assets/questions/NNNN.js` (≥ 4 mc dengan posisi jawaban bervariasi, ≥ 1 oral "tulis kode"; slug `kysely-`)
- Bagian Kysely di `tests/nodejs/modul-data-lanjutan.test.js` (file baru)

Verifikasi setiap API di kysely.dev / API reference Kysely 0.29, jangan dari ingatan. Contoh memakai PostgreSQL (`PostgresDialect` + `pg` `Pool`). Integrasi Nest di 0038 memakai custom provider buatan sendiri (token `KYSELY`, `useFactory`, `db.destroy()` di `onModuleDestroy`), tanpa paket komunitas. Perbandingan Kysely vs Prisma hanya ada di 0038. Blok kode ≤ 20 baris.

Saran soal oral "tulis kode":
- 0036: query `selectFrom` + `where` + `executeTakeFirst`
- 0037: transaksi yang memindahkan saldo
- 0038: `DatabaseModule` + repository

Catatan dari prefactor:
- Ubah `<li class="segera">` menjadi `tersedia` di `nodejs/index.html` untuk lesson yang selesai.
- Review 0035 diuji `allBanks`: setiap bank baru harus ditambahkan sebagai `<script>` di 0035, sebelum `review.js`.
- Nav diuji ke lesson tersedia sebelum/sesudahnya: perbarui nav 0035 dan 0041 saat lesson di sebelahnya muncul.

- [x] 0036, 0037, 0038 + bank soal; nav 0035 → 0036 diperbarui
- [x] Istilah di `GLOSSARY.md`, sumber di `RESOURCES.md`, status "tersedia" di index
- [x] Test modul; seluruh `tests/` lulus

## Comments

- 2026-12-03: Selesai. API diverifikasi di kysely.dev / apidoc (lihat sumber di tiap lesson). Temuan penting: sejak 0.29 `Migrator` diimpor dari `'kysely/migration'`, Kysely 0.29 ESM-only (dibahas di 0038 lewat `require(esm)`), dan tipe hasil `kysely-codegen` bernama `DB`. Untuk sementara nav 0038 → 0041 dan 0041 ← 0038, dan kalimat "Berikutnya" di 0038 belum ditautkan (0039 belum ada). Bank 0036–0038 sudah dimuat di 0035. Test: `tests/nodejs/modul-data-lanjutan.test.js`.
