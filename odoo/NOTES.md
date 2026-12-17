# Notes

- Track mandiri (ADR 0001): lesson tidak merujuk atau menautkan track lain. Konsep di luar Odoo (HTTP, SQL, Docker) dijelaskan 1–2 kalimat di tempat. Komponen bersama dipakai dari `../../assets/`; bank soal track ini ada di `odoo/assets/questions/NNNN.js`. Format soal dan aturan halaman ada di `assets/README.md` di root.
- Konvensi umum: `docs/adr/0001-konvensi-track.md`. Spec fitur (kalau ada) di `.scratch/` lokal, tidak di git.
- Versi: Odoo 19.0 Community lewat image Docker resmi `odoo:19.0-<tanggal>`, Python bawaan image (3.12), PostgreSQL 16 (dicek 2026-12-17, lihat MISSION). Perilaku diverifikasi di `odoo.com/documentation/19.0/` atau source `github.com/odoo/odoo/blob/19.0/…`, bukan dari ingatan.
- Tujuan track adalah proyek nyata, bukan interview. Tidak ada mock interview.

## Pengecualian ADR 0001 (aturan 11)

1. **Bagian "Lab (baca)"** di akhir lesson teknis: walkthrough langkah demi langkah (file yang dibuat, kode, perintah) dengan contoh hasil yang diharapkan. **Hanya untuk dibaca**; pembaca boleh mencobanya di Docker, tapi tidak wajib. Durasinya **tidak dihitung** dalam batas 10–25 menit (lesson tetap ±20 menit baca), dan kicker diberi tanda "+ lab baca" (mis. `Lesson 0009 · Odoo · Modul ORM dasar · ±20 menit + lab baca`).
2. **Folder `odoo/lab/` berisi addon lengkap** untuk dibaca utuh: satu snapshot per modul teknis (`m02-setup/`, `m03-orm-dasar/`, …, berisi semua addon pada akhir modul itu), satu addon per kasus nyata di `lab/kasus/<addon>/`, `capstone-brief.md`, dan `capstone-solusi/`. Lesson menampilkan potongan kode (≤ 20 baris per blok) dan menautkan file lab lengkap dengan tautan relatif. `.py/.xml/.csv` ikut dideploy tapi tidak di-precache PWA, dan file berawalan titik tidak dideploy sama sekali (jangan ditautkan).
3. **Mock interview diganti capstone versi baca** (0051): brief klien fiktif → latihan desain di kertas dinilai dengan checklist → walkthrough solusi di `<details>`, kode lengkap di `lab/capstone-solusi/`. Pengecualian durasi, ditandai di kicker dan ROADMAP. Modul Kasus nyata (0046–0049) tidak punya review terpisah dan diuji di capstone.
4. Kuis, review berjarak dua putaran, bank soal (≥ 3 `mc` + ≥ 2 `oral`), soal "tulis kode" per modul teknis, learning record, dan aturan penguasaan **tetap berlaku**.

## Verifikasi (kode tidak dijalankan)

- **Odoo tidak dijalankan** oleh penulis materi, dan **kode lab belum dijalankan** di Odoo sungguhan. Ketepatan dijaga lewat sitasi ke docs atau source `odoo/odoo` 19.0 untuk setiap API yang dipakai. Kalau pembaca menjalankan lab dan hasilnya berbeda, source 19.0 yang benar; laporkan ke agent supaya lesson diperbaiki.
- **Contoh output diberi label "ilustrasi".** Yang bisa diturunkan langsung dari kode boleh ditulis pasti (mis. hasil `mapped()` atas data dari langkah sebelumnya).
- **Teks persis:** pesan error dan format log hanya ditulis persis kalau disalin dari source 19.0 dengan sitasi ke barisnya. Selain itu diparafrasekan.
- **Cek murah tanpa Odoo:** `tests/odoo/lab.test.js` menjalankan `python3` untuk `py_compile` semua `.py` dan mem-parse semua `.xml` di `odoo/lab/`. Test di-skip kalau `python3` tidak ada. Ini hanya cek sintaks, bukan bukti addon terinstal.
- **Test addon juga tidak dijalankan.** Test `TransactionCase`/`Form` di `lab/m10-report-testing/*/tests/` (modul Report & testing) ditulis dengan API yang dicek ke source 19.0, tetapi belum pernah dijalankan; karena itu test jumlah query membandingkan 1 dan N record, bukan angka `assertQueryCount` pasti. Perintah menjalankannya ada di lesson 0040.
- **Addon kasus nyata juga belum dijalankan.** `lab/kasus/<addon>/` (modul Kasus nyata, 0046–0049) masing-masing punya test (`tests/`) yang ditulis dengan API yang dicek ke source 19.0 tetapi belum pernah dijalankan; test repo hanya memeriksa struktur (`ast`, ElementTree) dan anchor XPath yang dicek ke source 19.0. Addon kasus sengaja hanya bergantung pada addon standar (tanpa `sinar_*`), supaya `SNAPSHOT=kasus` cukup untuk me-mount semuanya.
- **Contoh solusi capstone juga belum dijalankan.** `lab/capstone-solusi/sinar_delivery_trip/` (0051) beserta test-nya ditulis dengan API yang dicek ke source 19.0 tetapi belum pernah dijalankan; test repo (`tests/odoo/modul-capstone.test.js`) hanya memeriksa struktur dan anchor XPath. Addon ini hanya bergantung pada `sale_stock`, jadi `SNAPSHOT=capstone-solusi` cukup.
- **Lab produksi hanya untuk dibaca.** `lab/compose.prod.yaml` dan `lab/prod/` (modul Produksi) belum pernah dijalankan; secret dan sertifikat tidak di-commit. Migration script dan patch JS di `lab/m11-produksi/` juga belum dijalankan; test hanya memeriksa struktur (`ast`, regex) dan sintaks (`py_compile`, `node --check`).
- **Tambahan lab di luar struktur spec (disengaja).** Struktur `odoo/lab/` di spec hanya memuat `README.md`, `compose.yaml`, `odoo.conf`, snapshot modul, `kasus/`, dan capstone. Dua pasang file sengaja ditambahkan: `compose.debug.yaml` + `debug/` (debugpy dan konfigurasi attach VS Code untuk kotak opsional di lesson 0007) dan `compose.prod.yaml` + `prod/` (compose produksi, config, nginx, skrip init role PostgreSQL untuk lesson 0043). Statusnya sama dengan bagian lab lain: hanya untuk dibaca, belum pernah dijalankan, dan tidak wajib untuk mengikuti lesson.

## Kotak di lesson

- **"Di lapangan"**: jebakan nyata yang sering muncul di proyek (mis. lupa `-u` setelah mengubah XML, `sudo()` yang membocorkan data antar-company). Minimal satu per modul teknis, hanya di lesson yang relevan. Kasusnya fiktif tapi representatif dan ditandai fiktif; fakta teknisnya wajib bersumber.
- **"Di Odoo 20: …"**: perubahan yang akan ditemui saat pindah ke 20 (mis. ACL + record rule → `ir.access`, Binary → `BinaryValue`, `request` dilarang di kode model). Hanya kalau relevan dengan topik lesson.
- **"Di versi ≤ 17: …"**: API lama yang masih banyak di kode warisan dan tutorial lama (mis. `attrs`/`states` ditolak sejak 17, `name_get` → `display_name`, `_sql_constraints` → `models.Constraint` sejak 18.1, `read_group` → `_read_group`/`formatted_read_group` sejak 18.2, `type='json'` → `jsonrpc`, `record._cr/_context/_uid` deprecated di 19). Sumber: ORM changelog 19.0. Angka di label mengikuti versi terakhir yang masih memakai API lama: `Di versi ≤ 16` untuk `attrs`/`states` (ditolak sejak 17.0), `Di versi ≤ 16.3 (termasuk 16.0)` untuk `name_get` (deprecated sejak 16.4), `Di versi ≤ 17 (dan 18)` untuk `_cr`/`_uid`/`_context` (deprecated sejak 19.0).
- Ketiga kotak memakai sitasi seperti klaim lain.

## Penulisan lesson

- Agent yang membuat lesson wajib mengikuti skill `/teach` (baca `~/.claude/skills/teach/SKILL.md` langsung kalau skill tidak bisa dipanggil) dan mengambil fakta dari sumber primer, bukan dari ingatan model.
- Setiap lesson teknis yang menambah kode ke addon memperbarui snapshot modulnya di `lab/` dan menjaga `tests/odoo/lab.test.js` tetap hijau.
- Tag image di `lab/compose.yaml` bertanggal supaya bisa diulang. Kalau diganti, cek ulang tag terbaru dan dukungan arm64 di Docker Hub, lalu perbarui MISSION dan `lab/README.md` bersama.
- Hanya hasil review 0008, 0017, 0025, 0034, 0042, 0050, ditambah uji Kasus nyata di bagian 6 capstone 0051 (blok `.review` atas 0046–0049, pengganti review modul itu), yang dicatat sebagai bukti penguasaan. Learning record ditulis hanya dari hasil review (ADR 0001 aturan 8). Skor checklist desain capstone dicatat di NOTES saja, bukan learning record.
