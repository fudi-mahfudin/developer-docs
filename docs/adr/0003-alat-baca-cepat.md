# 0003 · Alat baca cepat: garis bantu vertikal + TTS per blok

Status: diterima (2026-12-07)

## Konteks

Lesson berisi ±1.000+ kata materi teknis. Pembaca ingin membaca pertama kali lebih cepat tanpa kehilangan pemahaman, dan belajar tanpa menatap layar. Skimming untuk review bukan tujuan. Situs harus tetap statis, jalan dari `file://`, dan bisa offline (ADR 0002).

## Keputusan

- **Satu file `assets/reader.js`** + CSS di `assets/style.css`, dimuat dengan `<script>` manual tepat sebelum `</body>` di semua lesson dan reference ketiga track (bukan disuntik saat build, supaya jalan dari `file://`). Halaman indeks tidak.
- **Garis bantu = pacer vertikal + garis fiksasi**, dua lapisan terpisah, default keduanya aktif. Pacer menyapu baris asli dari kiri ke kanan dengan kecepatan WPM (default 300, 150–800, langkah 25) dan berhenti di blok non-prosa (kode, tabel, diagram, kuis, `details` tertutup). Garis fiksasi membagi kolom teks menjadi 2–4 bagian (default 3, otomatis 2 di layar < 600px).
- **TTS hanya `speechSynthesis` bawaan perangkat**, bahasa `id-ID`, satu utterance per blok, kecepatan default 1,5× (0,75–2×). Posisi ditandai per blok, bukan per kata. Tanpa suara `id-ID`, kontrol TTS disembunyikan dan diganti keterangan. TTS diputar menjeda pacer.
- **UI:** tombol "Aa" di kanan bawah membuka panel; bar mini di bawah layar untuk mode yang aktif (Suara atau Pacer). Semua UI disembunyikan saat dicetak.
- **Pintasan:** `G` garis bantu, `P` pacer, `D` fiksasi, `K` suara, `J`/`L` blok suara, `[`/`]` kecepatan (TTS saat TTS aktif, selain itu WPM), `←`/`→` lesson. Diabaikan dengan modifier atau fokus di input; `←`/`→` juga diabaikan di elemen yang bisa digulir horizontal. Spasi tidak dipakai.
- **Navigasi lesson** dari `nav.lesson-nav a[rel="prev"|"next"]`. Halaman reference tidak punya `lesson-nav`, jadi tidak aktif di sana.
- **Preferensi global di `localStorage`** (garis bantu, fiksasi, jumlah titik, WPM, kecepatan TTS, suara), dinormalisasi dan dijepit ke rentang. Tanpa `localStorage` tetap jalan dengan nilai default.
- `prefers-reduced-motion: reduce`: gulir otomatis tanpa smooth, transisi sorotan mati.

## Ditolak

- Garis, pita, atau masker horizontal: pengguna membayangkan garis vertikal, dan masker menutupi konteks.
- Penanda paragraf sebagai garis bantu: dipakai ulang hanya untuk sorotan TTS.
- RSVP dan bionic reading: bukti ilmiah lemah, pemahaman materi teknis bisa turun.
- TTS cloud: butuh server/API key, bertentangan dengan situs statis yang bisa offline.
- Penanda per kata: event `boundary` tidak konsisten di Android/iOS.
- Mode pacer "lompat antar-titik fiksasi": bisa ditambahkan nanti.
- Swipe kiri/kanan antar-lesson: mudah terpicu saat menggulir kode/tabel.
- Menyimpan posisi baca per halaman: bisa jadi fitur terpisah.

## Konsekuensi

- Lesson dan reference baru wajib memuat `reader.js` dan memberi `rel="prev"`/`rel="next"` pada tautan `lesson-nav`; `tests/shared/reader-pages.test.js` memeriksanya.
- `reader.js` ikut di-precache otomatis (ADR 0002).
- Logic murni diuji dengan `node --test` (`tests/shared/reader*.test.js`); perilaku di browser (sapuan, suara) dicek manual.
