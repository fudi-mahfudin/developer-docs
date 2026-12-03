# 03: Modul Data lanjutan, bagian CRUD (0039–0040) + reference tahapan-crud

Status: resolved

**Blocked by:** 02

**What to build:** Lesson 0039–0040 sesuai tabel di `../spec.md`, ditambah `nodejs/reference/tahapan-crud.html`.

- **0039:** tahapan dari requirement sampai test, dengan potongan kode **Kysely saja** (tanpa padanan Prisma; kata `prisma` tidak boleh muncul). Ditutup kotak **versi jawaban 2 menit** (±250–300 kata, satu kalimat "kenapa" per langkah).
- **0040:** keputusan desain CRUD:
  - pagination offset vs cursor + whitelist sort/filter
  - `PUT` vs `PATCH` (RFC 5789)
  - soft vs hard delete
  - unique violation PostgreSQL `23505` → `409`, tidak ditemukan → `404`
  - optimistic concurrency dengan kolom `version`
  - idempotency `POST` (sebut saja)
  - otorisasi per resource
- **Versi 2 menit:** isinya identik di tiga tempat (kotak 0039, bagian atas reference, `sample` oral bank 0039).
- **Reference:** susunannya mengikuti spec. Tautkan dari 0039, 0040, index, dan ROADMAP ("baca ulang menjelang interview").
- **Bank:** slug `crud-`, ≥ 4 mc + ≥ 1 oral "tulis kode" per lesson (mis. 0040: query cursor pagination dengan Kysely).
- **Test:** lengkapi `tests/nodejs/modul-data-lanjutan.test.js` (perbarui juga ekspektasi nav 0041 di `modul-penutup.test.js`, sekarang 0038) untuk 0039–0040, reference, tidak ada `prisma` di 0039, dan versi 2 menit di tiga tempat.

Catatan dari prefactor:
- Ubah `<li class="segera">` menjadi `tersedia` di `nodejs/index.html` untuk lesson yang selesai.
- Review 0035 diuji `allBanks`: setiap bank baru harus ditambahkan sebagai `<script>` di 0035, sebelum `review.js`.
- Nav diuji ke lesson tersedia sebelum/sesudahnya: perbarui nav 0035 dan 0041 saat lesson di sebelahnya muncul.

- [x] 0039, 0040 + bank soal
- [x] `reference/tahapan-crud.html` + tautan
- [x] Tautkan lagi "Berikutnya, lesson 0039" di 0038 (sekarang teks biasa) dan nav 0038 → 0039
- [x] Hapus `PENDING_OK` / izin `segera` dari `tests/nodejs/track.test.js` setelah 0040 tersedia
- [x] GLOSSARY, RESOURCES, index; seluruh `tests/` lulus

## Comments

- 2026-12-03: Selesai. Lesson 0039 (sembilan tahapan, kode Kysely saja, dua soal lisan: tulis kode `PATCH` dan versi jawaban 2 menit) dan 0040 (offset vs cursor, whitelist sort, `PUT` vs `PATCH`, soft delete + partial unique index, `23505` → 409, kolom `version` → 409/412, `Idempotency-Key` disebut, cek pemilik). Versi 2 menit (252 kata) identik di `<blockquote class="jawaban-2-menit">` 0039, reference, dan sample `0039-oral-2`; diuji di `tests/nodejs/modul-data-lanjutan.test.js`. `PENDING_OK` dihapus dari `track.test.js`. Temuan: halaman NestJS Validation pindah ke `/application/validation` (URL lama `/techniques/validation` dialihkan); lesson baru memakai URL baru, lesson lama dibiarkan. Kysely membuang properti `undefined` di `set()` (dicek di `src/parser/update-set-parser.ts`), dasar klaim `PATCH` + `PartialType`. Nav 0041 ← 0040 sudah diperbarui (diuji `modul-penutup.test.js`).
