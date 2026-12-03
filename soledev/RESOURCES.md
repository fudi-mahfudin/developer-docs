# Sole Dev Interview Resources

Sumber untuk `<sup class="cite">` harus primer (ADR 0003): peraturan, standar, panduan lembaga resmi, dan dokumentasi resmi vendor. Cite hanya untuk klaim yang bisa diverifikasi; teknik wawancara dan komunikasi diajarkan sebagai praktik tanpa cite. Agent lesson menambahkan halaman spesifik (bukan halaman depan) beserta "Use for" ke subbagian modulnya saat fakta dipakai, dan memverifikasi URL saat itu. Buku hanya dicantumkan di bagian "Bacaan" di bawah, tidak untuk `.cite`.

## Knowledge

### Requirement

- [ISO/IEC/IEEE 29148:2018 — Systems and software engineering — Life cycle processes — Requirements engineering](https://www.iso.org/standard/72089.html)
  Use for: halaman resmi standar; dasar klaim bahwa standar memuat karakteristik requirement yang baik (lesson 0011, cite [1]). Isi standar berbayar; lesson hanya memakai karakteristik yang umum dikenal (necessary, unambiguous, singular, complete, feasible, verifiable), tanpa mengutip nomor klausul.
- [IEEE/ISO/IEC 29148-2018 (IEEE Standards Association)](https://standards.ieee.org/ieee/29148/6937/)
  Use for: halaman resmi IEEE untuk standar yang sama; status Active, menggantikan edisi 2011, abstraknya menyebut atribut dan karakteristik requirement (lesson 0011, cite [2]). Diverifikasi 2026-12-03.

### Keputusan teknis

- [WhatsApp Help Center — Cara Menggunakan Klik yang Mengarahkan ke Chat](https://faq.whatsapp.com/5913398998672934)
  Use for: format tautan click-to-chat `https://wa.me/<nomor>?text=<pesan>` (nomor format internasional tanpa nol, tanda kurung, atau tanda hubung; pesan terisi otomatis di kolom chat) (lesson 0023, cite [1]). Diverifikasi 2026-12-03.
- [Meta for Developers — Pricing on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing)
  Use for: biaya per pesan terkirim; di luar jendela layanan pelanggan 24 jam bisnis hanya bisa memulai percakapan dengan template message (kategori marketing, utility, authentication) (lesson 0023, cite [2]). Lesson tidak menyebut tarif. Diverifikasi 2026-12-03.

### Delivery & operasional

- [CISA](https://www.cisa.gov/)
  Use for: panduan backup dan keamanan dasar untuk organisasi kecil (lesson 0027, 0029). Cari halaman spesifik saat dipakai.
- [NIST Computer Security Resource Center](https://csrc.nist.gov/)
  Use for: definisi dan panduan resmi (MFA, least privilege, backup). Cari publikasi spesifik saat dipakai.
- [BSSN (Badan Siber dan Sandi Negara)](https://www.bssn.go.id/)
  Use for: panduan keamanan siber dari lembaga resmi Indonesia (lesson 0029, 0031).
- [UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (JDIH / peraturan.go.id)](https://peraturan.go.id/)
  Use for: dasar pemrosesan, hak subjek data, retensi, pemberitahuan kebocoran (lesson 0030). Tautkan halaman undang-undangnya langsung dan sebut pasal.

## Bacaan (bukan untuk cite)

- *The Mom Test* (Rob Fitzpatrick)
  Use for: bertanya tentang kejadian nyata, bukan opini atau janji di masa depan (modul Menggali kebutuhan). Disarankan sebagai bacaan lanjutan di lesson 0001 (bab 1: pendapat dan permintaan fitur bukan bukti masalah) dan 0003 (pertanyaan untuk babak gali kebutuhan).
- *Just Enough Requirements Management* (Alan M. Davis)
  Use for: requirement secukupnya dan triage scope (modul Menggali kebutuhan; lesson 0013, 0015).
- *Contextual Design* (Hugh Beyer, Karen Holtzblatt)
  Use for: mengamati orang di tempat kerjanya dengan sikap murid, bukan auditor (lesson 0007).
- *Domain-Driven Design* (Eric Evans)
  Use for: bab ubiquitous language, gagasan di balik glosarium bersama (lesson 0009). Bagian lain buku ini di luar cakupan track.
- *Paper Prototyping* (Carolyn Snyder)
  Use for: menguji layar dari kertas dengan pemakai sebenarnya (lesson 0010).
- *Shape Up* (Ryan Singer)
  Use for: appetite, membentuk scope sebelum dikerjakan, memotong scope (lesson 0014, 0016), dan pitch berisi masalah, solusi kasar, dan yang tidak termasuk sebagai model one-pager (lesson 0018).
- *Software Estimation: Demystifying the Black Art* (Steve McConnell)
  Use for: estimasi rentang dan cone of uncertainty (lesson 0017). Lesson tidak mengutip angka kelipatan dari buku ini.
- *User Stories Applied* (Mike Cohn)
  Use for: user story dan acceptance test (lesson 0012).
- *User Story Mapping* (Jeff Patton)
  Use for: memotong rilis menjadi irisan alur end-to-end, bukan per modul (lesson 0014).
- *Choose Boring Technology* (Dan McKinley, esai)
  Use for: membatasi teknologi baru per proyek dan memilih yang sudah dikuasai (lesson 0021).
- *Documenting Architecture Decisions* (Michael Nygard, esai)
  Use for: asal format architecture decision record; lesson 0024 memakai versi ringannya.
