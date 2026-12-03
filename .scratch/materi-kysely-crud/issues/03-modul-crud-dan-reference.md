# 03: Modul Data lanjutan, bagian CRUD (0039–0040) + reference tahapan-crud

Status: ready-for-agent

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

- [ ] 0039, 0040 + bank soal
- [ ] `reference/tahapan-crud.html` + tautan
- [ ] Tautkan lagi "Berikutnya, lesson 0039" di 0038 (sekarang teks biasa) dan nav 0038 → 0039
- [ ] Hapus `PENDING_OK` / izin `segera` dari `tests/nodejs/track.test.js` setelah 0040 tersedia
- [ ] GLOSSARY, RESOURCES, index; seluruh `tests/` lulus
