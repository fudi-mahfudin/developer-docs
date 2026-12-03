Status: ready-for-agent

# Spec: Track sole developer di perusahaan non-tech (lesson ±20 menit, self-paced)

Hasil grilling 2026-12-03. Konvensi umum ada di `docs/adr/0003-konvensi-materi-baru.md`. Spec ini hanya mencatat hal yang khusus untuk track sole developer.

## Problem Statement

Semua track yang ada (dotnet, FHIR, sysdesign, nodejs) melatih skill teknis. Padahal posisi "developer satu-satunya" di perusahaan non-tech punya ronde interview sendiri: interviewer (sering owner atau manajer non-teknis) memerankan user dan menilai apakah kandidat bisa menggali kebutuhan yang kabur, menyepakati scope, memilih solusi yang bisa dirawat sendiri, dan berkomunikasi tanpa jargon. Materi untuk ronde itu belum ada.

## Solution

Track baru `soledev/` berjudul **"Sole developer di perusahaan non-tech"**: 40 lesson ±20 menit dalam 7 modul tematik plus 4 review tertunda, self-paced, untuk level **mid-level**. Fokus utamanya **ronde case/role-play**. Hampir tanpa kode dan netral stack.

## Keputusan

- **Perusahaan fiktif sebagai benang merah:** **CV Maju Bersama**, distributor bahan bangunan dengan ±40 staf. Alur kerjanya sekarang memakai Excel + WhatsApp. Ada empat persona tetap:
  - **Pak Hendra** (owner): bicara soal uang dan waktu, ingin "aplikasi seperti punya kompetitor".
  - **Bu Rina** (admin gudang): stok dicatat di Excel bersama dan sering bentrok.
  - **Dodi** (sales lapangan): order dikirim lewat WhatsApp, sinyal di lapangan buruk.
  - **Bu Sari** (akuntan): invoice dan rekap piutang dibuat manual, tiap akhir bulan lembur.

  Semua lesson memakai perusahaan dan persona ini. Lesson 0002 memperkenalkannya beserta diagram alur kerja saat ini. Persona lain hanya muncul di mock latihan 0040.
- **Gaya lesson: contoh fiktif yang sudah jadi.** Lesson tidak berisi latihan yang menunggu jawaban user di tengah teks. Pola setiap lesson inti:
  1. Konsep singkat.
  2. **Contoh lengkap**, berupa transkrip dialog dev ↔ persona (komponen `.transcript`) dan/atau artefak jadi (catatan kebutuhan, one-pager, estimasi, pesan update).
  3. **Analisis**: kenapa pertanyaan atau langkah itu dipakai, dan apa versi buruknya (contoh "jangan" berdampingan dengan contoh "lakukan").
  4. Bank soal.

  Latihan aktif hanya lewat bank soal dan mock latihan 0040.
- **Prinsip inti track:** *masalah bisnis dulu, solusi termurah yang menyelesaikannya, dan hanya yang sanggup kamu rawat sendiri.* Prinsip ini diperkenalkan di 0001, lalu dipakai sebagai lensa di modul Keputusan teknis dan di rubrik mock.
- **Tanpa STAR.** Track ini tidak memakai format STAR dan tidak merujuk `star/draf-star.md`. Pertanyaan "ceritakan saat…" dijawab dengan pendekatan berbasis skenario CV Maju Bersama ("pendekatan saya…"), bukan klaim pengalaman. Cara menjawab ini diajarkan di 0003.
- **Mandiri:** tanpa rujukan ke track lain. Istilah teknis (SaaS, MFA, uptime, dan sejenisnya) dijelaskan 1–2 kalimat di tempat munculnya.
- **Hampir tanpa kode:** contoh teknis hanya dipakai bila relevan (backup, akses, monitoring) dan ditulis netral stack.
- **Latihan per lesson:** ≥ 4 mc + ≥ 1 oral dengan checklist (ADR 0003). Soal oral berbentuk role-play mini: persona mengucapkan sesuatu, lalu user menjawab dengan suara keras, dan checklist memeriksa poin-poin penting (mis. "bertanya kejadian terakhir", "tidak menawarkan solusi dulu"). `order.js` dipakai bila ada urutan yang perlu dihafal (alur wawancara di 0011, alur cutover di 0026, alur insiden di 0031).
- **Pengecualian durasi** (ditandai di kicker dan ROADMAP):
  - **0039** berisi transkrip mock 45 menit lengkap dengan anotasi rubrik, dengan waktu baca ±30 menit.
  - **0040** adalah mock latihan ±45 menit, opsional, memakai `timer.js` dengan segmen `Pembuka:5,Gali kebutuhan:20,Scope+estimasi:10,Solusi+risiko:7,Penutup:3`.
- **Sumber primer** untuk `.cite` hanya diberikan pada klaim yang bisa diverifikasi:
  - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (JDIH/peraturan.go.id)
  - ISO/IEC/IEEE 29148 untuk istilah dan karakteristik requirement
  - Panduan backup dan keamanan dasar dari lembaga resmi (CISA, NIST, BSSN)
  - Dokumentasi resmi vendor bila menyebut fitur tertentu

  Teknik wawancara dan komunikasi diajarkan sebagai **praktik**, bukan klaim faktual, sehingga tidak perlu cite. Buku (*The Mom Test*, *Just Enough Requirements*, *Shape Up*, dan sejenisnya) hanya dicantumkan di `RESOURCES.md`.
- **Komponen baru:** CSS `.transcript` di `assets/style.css` untuk dialog: satu baris per ucapan, label pembicara, pembeda visual dev vs persona, catatan anotasi `.transcript-note`, dan tampil baik saat dicetak. Tidak ada JS baru.

## Slug topik per modul

| Modul | Prefix slug |
|---|---|
| Peran sole dev | `peran-` |
| Menggali kebutuhan | `gali-` |
| Scope & estimasi | `scope-` |
| Keputusan teknis | `putus-` |
| Delivery & operasional | `ops-` |
| Komunikasi berkelanjutan | `kom-` |
| Mock | `mock-` |

## Urutan lesson

| # | File | Modul | Isi | ±menit |
|---|---|---|---|---|
| 0001 | `0001-apa-itu-sole-developer.html` | Peran | Peran rangkap (analyst, dev, ops, support), apa yang dinilai interviewer, prinsip inti track | 20 |
| 0002 | `0002-cv-maju-bersama.html` | Peran | Perusahaan fiktif, empat persona, alur kerja Excel + WA saat ini (diagram), titik sakitnya | 20 |
| 0003 | `0003-ronde-role-play.html` | Peran | Format ronde case/role-play, rubrik penilaian, kesalahan umum (langsung ke solusi, jargon), menjawab "ceritakan saat…" tanpa STAR | 20 |
| 0004 | `0004-masalah-bukan-fitur.html` | Menggali kebutuhan | "Bikin aplikasi stok" → masalah di baliknya; transkrip dengan Pak Hendra | 20 |
| 0005 | `0005-tanya-kejadian-nyata.html` | Menggali kebutuhan | Tanya kejadian terakhir, bukan opini atau "kalau nanti"; transkrip buruk vs baik dengan Bu Rina | 20 |
| 0006 | `0006-akar-masalah.html` | Menggali kebutuhan | 5 whys, membedakan gejala dan akar, kapan berhenti bertanya | 20 |
| 0007 | `0007-observasi-kerja.html` | Menggali kebutuhan | Shadowing admin gudang, menemukan workaround, mengumpulkan contoh data asli | 20 |
| 0008 | `0008-banyak-stakeholder.html` | Menggali kebutuhan | Kebutuhan yang bertentangan (owner vs sales vs akuntan), siapa pengambil keputusan, peta stakeholder | 20 |
| 0009 | `0009-bahasa-bisnis.html` | Menggali kebutuhan | Menerjemahkan jargon ↔ istilah bisnis, glosarium bersama, menghitung masalah dalam jam dan rupiah | 20 |
| 0010 | `0010-validasi-dengan-sketsa.html` | Menggali kebutuhan | Prototype kertas, mockup, dan spreadsheet sebagai alat validasi sebelum kode | 20 |
| 0011 | `0011-catatan-kebutuhan.html` | Menggali kebutuhan | Catatan kebutuhan satu halaman, playback ("jadi yang saya tangkap…"), karakteristik requirement yang baik (ISO 29148); `order.js` alur wawancara | 20 |
| 0012 | `0012-user-story-dan-kriteria.html` | Scope & estimasi | User story ringan dan acceptance criteria dalam bahasa owner | 20 |
| 0013 | `0013-kebutuhan-non-fungsional.html` | Scope & estimasi | Functional vs non-functional untuk non-teknis: jumlah user, jam operasional, sinyal di gudang/lapangan, siapa boleh lihat apa | 20 |
| 0014 | `0014-mvp-irisan-pertama.html` | Scope & estimasi | MVP sebagai irisan satu alur end-to-end, bukan semua modul setengah jadi | 20 |
| 0015 | `0015-prioritisasi.html` | Scope & estimasi | MoSCoW dan dampak vs usaha; owner yang memutuskan, dev yang menyajikan trade-off | 20 |
| 0016 | `0016-belum-sekarang.html` | Scope & estimasi | Menunda atau menolak scope creep tanpa merusak hubungan, change request ringan | 20 |
| 0017 | `0017-estimasi-rentang.html` | Scope & estimasi | Estimasi dalam rentang + asumsi, cone of uncertainty, menyampaikan ketidakpastian ke owner | 20 |
| 0018 | `0018-kesepakatan-tertulis.html` | Scope & estimasi | One-pager scope + jadwal + definisi selesai + yang tidak termasuk (artefak lengkap, format take-home) | 20 |
| 0019 | `0019-review-peran-gali.html` | Review 1 | Pool 0001–0011 | 20 |
| 0020 | `0020-build-vs-buy.html` | Keputusan teknis | Build vs SaaS vs no-code vs spreadsheet saja; kriteria memilih | 20 |
| 0021 | `0021-stack-membosankan.html` | Keputusan teknis | Teknologi yang bisa dirawat sendiri, managed service, menghindari resume-driven development | 20 |
| 0022 | `0022-biaya-total.html` | Keputusan teknis | Biaya total kepemilikan: langganan, hosting, waktu dev, vendor lock-in; menyajikannya ke owner | 20 |
| 0023 | `0023-data-lama-dan-integrasi.html` | Keputusan teknis | Migrasi dari Excel, membersihkan data kotor, integrasi dengan WA/akuntansi | 20 |
| 0024 | `0024-mencatat-keputusan.html` | Keputusan teknis | Catatan keputusan ringan untuk diri sendiri dan penerus; menjelaskan keputusan ke owner | 20 |
| 0025 | `0025-review-scope.html` | Review 2 | Pool 0012–0018 | 20 |
| 0026 | `0026-rilis-bertahap.html` | Delivery & operasional | Pilot satu user, berjalan paralel dengan Excel, cutover; `order.js` alur cutover | 20 |
| 0027 | `0027-backup-dan-restore.html` | Delivery & operasional | Aturan 3-2-1, uji restore, apa yang di-backup | 20 |
| 0028 | `0028-monitoring-sederhana.html` | Delivery & operasional | Uptime check, alert error, log; tahu lebih dulu sebelum user mengeluh | 20 |
| 0029 | `0029-keamanan-dasar.html` | Delivery & operasional | Akun per orang, MFA, least privilege, offboarding karyawan, password manager | 20 |
| 0030 | `0030-data-pribadi.html` | Delivery & operasional | Data pelanggan dan UU PDP: dasar pemrosesan, akses, retensi, kebocoran | 20 |
| 0031 | `0031-insiden-seorang-diri.html` | Delivery & operasional | Triage saat sistem down, pesan ke owner/staf, postmortem ringan; `order.js` alur insiden | 20 |
| 0032 | `0032-review-keputusan-teknis.html` | Review 3 | Pool 0020–0024 | 20 |
| 0033 | `0033-update-progres.html` | Komunikasi | Format update mingguan untuk non-teknis, menyampaikan kabar buruk lebih awal | 20 |
| 0034 | `0034-training-user.html` | Komunikasi | Melatih staf, panduan singkat bergambar, champion user per bagian | 20 |
| 0035 | `0035-satu-pintu-permintaan.html` | Komunikasi | Dari permintaan WA berantakan ke satu pintu, prioritas, dan batas waktu respons | 20 |
| 0036 | `0036-dokumentasi-dan-bus-factor.html` | Komunikasi | Runbook, akses darurat, handover; perusahaan tetap jalan kalau dev sakit atau resign | 20 |
| 0037 | `0037-mengukur-dampak.html` | Komunikasi | Before/after dalam jam hemat, error berkurang, uang; laporan dampak ke owner | 20 |
| 0038 | `0038-review-ops-komunikasi.html` | Review 4 | Pool 0026–0037 + topik lemah dari review sebelumnya (`data-topics`) | 20 |
| 0039 | `0039-mock-transkrip.html` | Mock | Transkrip mock 45 menit lengkap: interviewer sebagai Pak Hendra, anotasi rubrik di setiap titik penilaian | 30 (pengecualian) |
| 0040 | `0040-mock-latihan.html` | Mock | Brief persona baru (owner toko bangunan lain atau bagian lain), rubrik, `timer.js`, instruksi berlatih sendiri atau dengan agent, laporan hasil | 45 (opsional) |

Review tertunda satu modul (ADR 0003): Review 1 setelah modul Scope menguji modul Peran + Menggali kebutuhan, Review 2 setelah Keputusan teknis menguji Scope, Review 3 setelah Delivery menguji Keputusan teknis, dan Review 4 sebelum Mock menguji Delivery + Komunikasi ditambah topik lemah.

## MISSION (`soledev/MISSION.md`)

**Mission:** Lolos ronde interview untuk posisi developer satu-satunya di perusahaan non-tech, terutama ronde case/role-play dengan interviewer yang berperan sebagai user non-teknis.

**Success looks like:**
- Bisa menggali kebutuhan dari permintaan yang kabur dalam 15–20 menit role-play tanpa menawarkan solusi terlalu dini, lalu memutar balik pemahaman (playback) dengan bahasa bisnis
- Bisa mengubah hasil wawancara menjadi one-pager scope dengan MVP, yang tidak termasuk, dan estimasi dalam rentang beserta asumsinya
- Bisa membenarkan pilihan build vs buy dan stack dengan biaya total dan kemampuan merawatnya seorang diri
- Bisa menjelaskan rencana rilis, backup, keamanan dasar, dan penanganan insiden untuk sistem yang dirawat satu orang
- Bisa menjawab pertanyaan "bagaimana kamu…" dengan pendekatan konkret berbasis skenario, tanpa jargon

**Constraints:** self-paced, lesson ±20 menit (ADR 0003), hampir tanpa kode, Bahasa Indonesia dengan istilah teknis bahasa Inggris.

**Out of scope:** cerita STAR dan `star/draf-star.md`, manajemen tim, kontrak/legal freelance, implementasi kode, rujukan ke track lain.

## Reference (`soledev/reference/`)

Cheat sheet untuk dibaca ulang menjelang interview:
1. `pertanyaan-penggali.html`: daftar pertanyaan per tahap wawancara (pembuka, kejadian nyata, akar masalah, stakeholder, playback), beserta versi buruknya.
2. `template-one-pager.html`: template catatan kebutuhan + one-pager scope dan estimasi, dengan contoh terisi untuk CV Maju Bersama.
3. `rubrik-role-play.html`: rubrik penilaian ronde role-play dan daftar periksa operasional (backup, akses, monitoring, insiden).

## Format lesson

Mengikuti format lesson sysdesign (lihat `sysdesign/lessons/0001-*.html`):
- Kicker: `Lesson NNNN · Sole Dev · Modul <nama> · ±N menit`.
- Satu `<div class="win">` per lesson.
- Lesson inti punya minimal satu blok `.transcript` atau artefak jadi, dan satu `<h2>` analisis berjudul "Kenapa ini bekerja".
- Sitasi `<sup class="cite">` dinomori per lesson, dengan daftar "Sumber" di akhir (hanya bila ada klaim yang di-cite).
- `<nav class="lesson-nav">` ke lesson sebelum/sesudah (0001 dan 0040 juga ke `../index.html`).
- Script: `../../assets/bank.js`, `../assets/questions/NNNN.js`, lalu komponen yang dipakai.
- Review: `review.js`, `data-mc` = jumlah topik kuis di pool, `data-oral="3"`, aturan lulus sama dengan sysdesign.

## Testing

- `tests/soledev/track.test.js` memeriksa:
  - daftar lesson diturunkan dari `soledev/index.html`
  - setiap lesson punya bank dengan ≥ 4 mc dan ≥ 1 oral
  - `lesson` dan prefix `id` cocok dengan nomor file
  - review = 0019, 0025, 0032, 0038
  - format kicker
  - 0039/0040 bertanda pengecualian durasi
  - tidak ada tautan ke track lain maupun ke `star/`
- `tests/soledev/modul-<slug>.test.js` per modul: kata kunci cakupan sesuai tabel di atas, minimal satu `.transcript` atau artefak, dan `<h2>` "Kenapa ini bekerja" di setiap lesson inti. Lesson yang berisi klaim cite (0011, 0027, 0029, 0030) wajib punya `.cite`.
- `tests/soledev/review.test.js`: pool dan `data-mc` setiap review.
- Loader: `forTrack("soledev")` di `tests/helpers.js`.

## Out of scope

Komponen JS baru, perubahan pada track dotnet, FHIR, sysdesign, dan nodejs, perubahan atau penghapusan `star/`, serta rujukan silang ke track lain.
