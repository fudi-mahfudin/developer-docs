# 0001 · Konvensi track

Status: diterima (2026-12-07)

## Konteks

Repo ini berisi beberapa track persiapan interview yang dipelajari sendiri. Setiap track baru butuh aturan yang sama supaya tidak diperdebatkan ulang.

## Keputusan

1. **Struktur:** satu folder `<track>/` berisi `index.html`, `MISSION.md`, `ROADMAP.md`, `NOTES.md`, `RESOURCES.md`, `GLOSSARY.md`, `lessons/`, `reference/`, `learning-records/`, dan `assets/questions/`. Ditambah `tests/<track>/`, satu baris di `GLOSSARY-MAP.md`, dan satu tautan di root `index.html`. Komponen bersama ada di `assets/` root.
2. **Mandiri:** track bisa dibaca dari nol tanpa track lain dan tidak menautkannya. Istilah di luar topik track dijelaskan 1–2 kalimat di tempat munculnya.
3. **Self-paced:** tanpa tanggal, hari, atau jam. MISSION boleh mencantumkan target tempo opsional (mis. "±2 lesson/hari").
4. **Lesson ±20 menit** (rentang 10–25), dikelompokkan per modul tematik, dinomori berurutan `0001`, `0002`, dan seterusnya. Pengecualian durasi ditandai di kicker lesson dan di ROADMAP.
5. **Review berjarak dua putaran:** review setelah modul N menguji modul N−1. Topik lemah dan beberapa topik lulus (dipilih acak) dari review sebelumnya ikut lagi lewat `data-topics` di review berikutnya. Tidak ada review kumulatif terpisah.
6. **Bank soal per lesson** di `<track>/assets/questions/NNNN.js`: ≥ 3 soal `mc` (posisi jawaban bervariasi) dan ≥ 2 soal `oral` dengan checklist.
7. **Tulis kode:** setiap modul teknis punya minimal satu soal `oral` "tulis kode" (`sample` berisi kode, `checklist` berisi poin penilaian). Tanpa lab; contoh kode di lesson pendek (≤ 20 baris per blok) untuk dibaca.
8. **Penguasaan:** slug topik adalah identitasnya; ID soal dan nomor lesson hanya alamat. Learning record ditulis hanya dari hasil review. Topik lulus jika semua kuisnya benar **dan** satu soal lisan lulus (≥ 2/3 checklist).
9. **Sumber primer:** klaim angka atau perilaku diberi `<sup class="cite">` ke dokumentasi resmi, spesifikasi/RFC, atau paper asli. Buku dan kursus hanya sebagai bacaan di `RESOURCES.md`.
10. **Bahasa:** Bahasa Indonesia, istilah teknis tetap bahasa Inggris.
11. **Kekhususan track** (mis. mock interview 45 menit) dicatat di MISSION dan NOTES track itu.

## Konsekuensi

- Aturan teknis halaman (diagram, navigasi, format soal) ada di `assets/README.md`, bukan di sini.
- Aturan 3, 5, 6, dan 7 versi ini belum diterapkan ke track yang sudah ada. `track.test.js` masih memeriksa ≥ 4 `mc` + ≥ 1 `oral` sampai bank soal diperbarui.
