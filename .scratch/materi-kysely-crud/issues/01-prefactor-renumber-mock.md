# 01: Prefactor: renumber mock 0036 → 0041, dokumen track, aturan test

Status: resolved

**What to build:** Siapkan track `nodejs/` untuk modul "Data lanjutan: Kysely & CRUD" (0036–0040) sesuai `../spec.md`, tanpa menulis isi lesson barunya.

- **Renumber mock** dengan `git mv`:
  - `nodejs/lessons/0036-mock-interview.html` → `0041-mock-interview.html`
  - `nodejs/assets/questions/0036.js` → `0041.js`
  - di bank: `lesson` dan prefix `id` jadi `0041`; di HTML: kicker dan `data-bank-lesson`
- **Tautan lama ke mock:** perbarui semua yang menunjuk mock lama: `nodejs/index.html`, `ROADMAP.md`, `GLOSSARY.md`, dua reference, nav di 0035. Cari dengan `grep -rn 0036 nodejs tests/nodejs`. Untuk sementara nav "berikutnya" di 0035 menunjuk 0041 sampai lesson 0036 Kysely dibuat (issue 02).
- **`index.html`:** tambahkan modul "Data lanjutan: Kysely & CRUD" dengan 0036–0040 sebagai "belum tersedia" (ikuti pola index yang ada), dan mock 0041 tetap ditandai opsional ±45 menit.
- **MISSION, ROADMAP, GLOSSARY (kerangka slug `kysely-`/`crud-`), RESOURCES:** perbarui sesuai bagian "Dokumen track" di spec. Catat pengecualian "tanpa review terpisah" di ROADMAP.
- **Test:**
  - `tests/nodejs/track.test.js`: 0001–0041, `MOCK = "0041"`, pengecualian blok kode pindah ke 0041.
  - `tests/nodejs/modul-penutup.test.js`: nomor 0041 dan nav sementara.

- [x] Mock 0041 (file, bank, kicker, nav) dan semua tautan lama
- [x] index, MISSION, ROADMAP, GLOSSARY, RESOURCES
- [x] Test diperbarui; seluruh `tests/` lulus (`node --test tests/`)

## Comments

- 2026-12-03: Selesai. 0036–0040 dicantumkan di index sebagai `segera`. `track.test.js` sekarang mengizinkan `segera` hanya untuk 0036–0040 (`PENDING_OK`), dan nav diuji ke lesson **tersedia** sebelum/sesudahnya. Untuk sementara 0035 → 0041 dan 0041 → 0035. Review 0035 memuat semua bank (`allBanks`) dan sekarang sudah memuat `0041.js`.
