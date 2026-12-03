# 01: Prefactor: kerangka track, index, CSS transcript, aturan test

Status: ready-for-agent

**What to build:** Kerangka folder `soledev/` sesuai ADR 0001 dan ADR 0003 (`index.html`, `MISSION/ROADMAP/NOTES/RESOURCES/GLOSSARY.md`, `lessons/`, `reference/`, `learning-records/`, `assets/questions/`). MISSION diambil dari `../spec.md`. ROADMAP berisi tabel modul dan lesson, termasuk pengecualian durasi 0039/0040. `index.html` mendaftar 40 lesson per modul (review berkelas `seam`, 0039/0040 diberi tanda pengecualian). Selain itu: baris baru di `GLOSSARY-MAP.md`, tautan di root `index.html`, dan penyebutan track `soledev/` di bagian Domain docs `CLAUDE.md`. GLOSSARY memuat empat persona CV Maju Bersama. Kelas CSS `.transcript` (baris ucapan, label pembicara, pembeda dev vs persona, `.transcript-note` untuk anotasi, aturan cetak) ditambahkan di `assets/style.css`, didokumentasikan di `assets/README.md`, dengan contoh `assets/examples/transcript-example.html`. Buat juga `tests/soledev/track.test.js` sesuai bagian Testing di spec, dan `forTrack("soledev")` di `tests/helpers.js`.

- [ ] Folder dan dokumen track (MISSION, ROADMAP, NOTES, RESOURCES, kerangka GLOSSARY + persona)
- [ ] `soledev/index.html`, root `index.html`, `GLOSSARY-MAP.md`, `CLAUDE.md`
- [ ] CSS `.transcript` + README + contoh
- [ ] `tests/soledev/track.test.js` (lulus untuk lesson yang sudah ada; lesson yang belum ada tidak dicek sampai ditautkan di index)
