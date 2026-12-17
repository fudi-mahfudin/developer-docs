# Mission: Siap mengerjakan proyek Odoo nyata dengan Python

## Why
Dasar Python sudah ada (datang dari JS/TS), tetapi proyek Odoo menuntut lebih dari sintaks: memahami ORM, view, security, dan alur bisnis standar (Sales, Purchase, Inventory, Accounting), lalu tahu di titik mana kode boleh dikustomisasi tanpa merusak app standar. Tujuan track ini adalah **siap mengerjakan proyek Odoo untuk klien**: membuat addon baru dan mengkustomisasi app standar. Ini bukan persiapan interview.

## Success looks like
Semua perilaku di bawah bisa dicek **tanpa menjalankan Odoo**: di kertas, lisan, atau lewat review dan capstone.
- Bisa menulis di kertas model + field + view + ACL + test untuk kebutuhan klien tertentu (mis. permintaan servis dengan status dan teknisi), dengan nama file dan isi yang masuk akal untuk addon 19.0
- Bisa menunjuk method app standar yang di-override untuk kebutuhan klien (mis. konfirmasi sales order, validasi picking) beserta alasannya, dan menjelaskan kenapa memanggil `super()` lebih aman daripada menyalin kode standar
- Bisa menulis XPath untuk meng-extend view standar dan menjelaskan kenapa `position` dan `priority` tertentu dipilih
- Bisa menjelaskan beda group, ACL (`ir.model.access.csv`), dan record rule, termasuk multi-company, dan memilih yang tepat untuk satu kebutuhan akses
- Bisa menyebut model dan method yang terlibat di alur quote-to-cash, procure-to-pay, inventory, dan accounting, serta titik yang biasa di-override
- Bisa membaca addon di `odoo/lab/` dan menjelaskan fungsi setiap file, termasuk wizard, data XML (`ir.sequence`, cron), chatter (`mail.thread`), controller HTTP, dan QWeb report
- Bisa menulis rencana migration script `pre`/`post` untuk perubahan field di database yang sudah berisi data
- Bisa menyelesaikan latihan desain capstone (brief klien fiktif) di kertas tanpa panduan langkah dan lolos checklist penilaiannya

## Constraints
- Self-paced, tanpa deadline; lesson ±20 menit baca per modul tematik (ADR 0001). Target tempo opsional: ±1 lesson per sesi
- Versi (dicek 2026-12-17 dari sumber primer):
  - **Odoo 19.0 Community** lewat **image Docker resmi** `odoo:19.0-20261215` (tag bertanggal terbaru per 2026-12-17, tersedia untuk amd64 dan arm64v8, jadi juga jalan di Mac Apple Silicon). Image dibangun dari Ubuntu 24.04 (noble) dan memasang Odoo dari paket `.deb` nightly. Sumber: [Dockerfile 19.0](https://github.com/odoo/docker/blob/master/19.0/Dockerfile), [entrypoint.sh](https://github.com/odoo/docker/blob/master/19.0/entrypoint.sh), [Docker Hub `odoo`](https://hub.docker.com/_/odoo)
  - **Python 3.12**: Python bawaan image, yaitu `python3` Ubuntu noble (3.12.3). Dockerfile tidak menulis versinya, jadi sumbernya [daftar paket Ubuntu noble](https://packages.ubuntu.com/noble/python3)
  - **PostgreSQL 16** lewat image resmi `postgres:16`. Sumber: [Docker Hub `postgres`](https://hub.docker.com/_/postgres)
  - Odoo 19.0 rilis Sep 2025, support standar sampai Sep 2028 (rencana); 18.0 sampai Sep 2027; 20.0 rilis Sep 2026. Sumber: [standard_extended_support.rst](https://github.com/odoo/documentation/blob/20.0/content/administration/standard_extended_support.rst)
  - Odoo 19.0 mendukung Python 3.10–3.14 dan PostgreSQL ≥ 13. Sumber: [odoo/release.py di branch 19.0](https://github.com/odoo/odoo/blob/19.0/odoo/release.py)
  - Kombinasi Python 3.12 + PostgreSQL 16 juga memenuhi syarat Odoo 20 (Python 3.12–3.14, PostgreSQL ≥ 16)
  - Port modul OCA ke 19.0 sudah ±35–70% dari 18.0 (perkiraan dari hitungan folder di beberapa repo OCA); 20.0 baru mulai
- Kenapa bukan Odoo 20: baru rilis, modul OCA-nya masih sedikit, dan perubahannya besar (Binary → `BinaryValue`, ACL + record rule → `ir.access`, `request` dilarang di kode model, `_table_query` dihapus, HTTP server baru). Perbedaan yang relevan ditulis di kotak "Di Odoo 20" dan "Di versi ≤ 17" di lesson. Sumber perubahan API: [ORM changelog 19.0](https://github.com/odoo/documentation/blob/19.0/content/developer/reference/backend/orm/changelog.rst)
- Klaim perilaku diberi sitasi ke `odoo.com/documentation/19.0/` atau baris source `github.com/odoo/odoo/blob/19.0/…`, bukan dari ingatan
- **Kode tidak dijalankan.** Penulis materi tidak menjalankan Odoo. Ketepatan dijaga lewat sitasi untuk setiap API yang dipakai; contoh output diberi label "ilustrasi" (detail di NOTES, bagian Verifikasi)
- **Pengecualian ADR 0001** (aturan 11, juga dicatat di NOTES):
  - **Bagian "Lab (baca)"** di akhir lesson teknis: walkthrough langkah demi langkah (file, kode, perintah) dengan contoh hasil yang diharapkan. **Hanya untuk dibaca**; mencobanya di Docker boleh, tidak wajib. Durasinya **tidak dihitung** dalam batas 10–25 menit, dan kicker diberi tanda "+ lab baca"
  - **Folder `odoo/lab/` berisi addon lengkap** (satu snapshot per modul teknis, satu addon per kasus nyata) untuk dibaca utuh dan ditautkan dari lesson. Batas ≤ 20 baris per blok kode tetap berlaku untuk teks lesson
  - **Mock interview diganti capstone versi baca** (0051): latihan desain di kertas lalu walkthrough solusi. Pengecualian durasi (±60 menit), ditandai di kicker dan ROADMAP. Modul Kasus nyata diuji di capstone (pengganti review modul itu)
  - Kuis, review berjarak dua putaran, bank soal (≥ 3 `mc` + ≥ 2 `oral`), soal "tulis kode" per modul, learning record, dan aturan penguasaan tetap berlaku
- Track mandiri: tidak merujuk track lain; konsep di luar Odoo dijelaskan singkat di tempat
- Bahasa Indonesia, istilah teknis tetap bahasa Inggris

## Out of scope
- Dasar Python pemula (sintaks, tipe data dasar, `pip install`)
- OWL lanjutan, Odoo Enterprise dan Odoo.sh, migrasi addon antar-versi major, tuning performa skala besar
- App MRP, POS, HR/Payroll, dan Project (cukup satu paragraf pengenalan di RESOURCES)
- Persiapan interview dan mock interview
- Install Odoo dari source + virtualenv dan Dev Container; lab yang wajib dijalankan dan diverifikasi di Odoo sungguhan
