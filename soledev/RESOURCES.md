# Sole Dev Interview Resources

Sumber untuk `<sup class="cite">` harus primer (ADR 0003): peraturan, standar, panduan lembaga resmi, dan dokumentasi resmi vendor. Cite hanya untuk klaim yang bisa diverifikasi; teknik wawancara dan komunikasi diajarkan sebagai praktik tanpa cite. Bagian Knowledge hanya memuat halaman spesifik yang benar-benar dicite lesson atau reference (diuji `tests/soledev/reference.test.js`), masing-masing dengan "Use for" dan tanggal verifikasi. Lesson baru menambahkan halaman ke subbagian modulnya saat fakta dipakai. Buku hanya dicantumkan di bagian "Bacaan" di bawah, tidak untuk `.cite`.

## Knowledge

### Requirement

- [ISO/IEC/IEEE 29148:2018 — Systems and software engineering — Life cycle processes — Requirements engineering](https://www.iso.org/standard/72089.html)
  Use for: halaman resmi standar; dasar klaim bahwa standar memuat karakteristik requirement yang baik (lesson 0011 cite [1]; reference template-one-pager cite [1]). Isi standar berbayar; lesson hanya memakai karakteristik yang umum dikenal (necessary, unambiguous, singular, complete, feasible, verifiable), tanpa mengutip nomor klausul.
- [IEEE/ISO/IEC 29148-2018 (IEEE Standards Association)](https://standards.ieee.org/ieee/29148/6937/)
  Use for: halaman resmi IEEE untuk standar yang sama; status Active, menggantikan edisi 2011, abstraknya menyebut atribut dan karakteristik requirement (lesson 0011 cite [2]; reference template-one-pager cite [2]). Diverifikasi 2026-12-03.

### Keputusan teknis

- [WhatsApp Help Center — Cara Menggunakan Klik yang Mengarahkan ke Chat](https://faq.whatsapp.com/5913398998672934)
  Use for: format tautan click-to-chat `https://wa.me/<nomor>?text=<pesan>` (nomor format internasional tanpa nol, tanda kurung, atau tanda hubung; pesan terisi otomatis di kolom chat) (lesson 0023, cite [1]). Diverifikasi 2026-12-03.
- [Meta for Developers — Pricing on the WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/pricing)
  Use for: biaya per pesan terkirim; di luar jendela layanan pelanggan 24 jam bisnis hanya bisa memulai percakapan dengan template message (kategori marketing, utility, authentication) (lesson 0023, cite [2]). Lesson tidak menyebut tarif. Diverifikasi 2026-12-03.

### Delivery & operasional

- [US-CERT/CISA — Data Backup Options (2012, PDF)](https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf)
  Use for: aturan 3-2-1: simpan 3 salinan file penting (1 utama, 2 backup), di 2 jenis media berbeda, 1 salinan offsite (lesson 0027 cite [1]; reference rubrik-role-play cite [1]). Disusun Carnegie Mellon University untuk US-CERT. Diverifikasi 2026-12-03.
- [CISA — #StopRansomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide)
  Use for: simpan backup data penting offline dan terenkripsi; banyak ransomware mencari lalu menghapus atau mengenkripsi backup yang bisa dijangkau; uji ketersediaan dan keutuhan backup secara berkala (lesson 0027 cite [2]; reference rubrik-role-play cite [2]). Diverifikasi 2026-12-03.
- [NIST CSRC Glossary — least privilege](https://csrc.nist.gov/glossary/term/least_privilege)
  Use for: definisi least privilege: hak akses user dibatasi pada yang minimum diperlukan untuk tugasnya (sumber CNSSI 4009, NIST SP 800-12 Rev. 1, SP 800-53 Rev. 5) (lesson 0029 cite [1]; reference rubrik-role-play cite [3]). Diverifikasi 2026-12-03.
- [CISA — More than a Password (MFA)](https://www.cisa.gov/MFA)
  Use for: MFA sebagai pendekatan berlapis untuk mengamankan akun; pengguna yang mengaktifkan MFA jauh lebih kecil kemungkinannya dibobol; faktor kedua tetap menghalangi kalau password bocor (lesson 0029 cite [2]; reference rubrik-role-play cite [4]). Diverifikasi 2026-12-03.
- [CISA — Use Strong Passwords](https://www.cisa.gov/secure-our-world/use-strong-passwords)
  Use for: password berbeda dan kuat untuk setiap akun; password manager membuat, menyimpan, dan mengisi password, cukup mengingat satu password kuat (lesson 0029 cite [3]; reference rubrik-role-play cite [5]). Diverifikasi 2026-12-03.
- [Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (peraturan.go.id)](https://peraturan.go.id/id/uu-no-27-tahun-2022)
  Use for: lesson 0030 cite [1]; reference rubrik-role-play cite [6]. Halaman metadata (status Berlaku, diundangkan 17 Oktober 2022, LN 2022 No. 196) dengan tautan salinan resmi PDF (hasil pindaian; teks pasal dicek lewat OCR pada 2026-12-03). Pasal yang dipakai: Pasal 1 angka 1, 4, 5, 6 (definisi Data Pribadi, Pengendali, Prosesor, Subjek); Pasal 7 (hak akses dan salinan); Pasal 16 ayat (2) huruf a, b, e, g (prinsip: terbatas dan spesifik, sesuai tujuan, keamanan, retensi); Pasal 20 ayat (1)–(2) (dasar pemrosesan, huruf a–f); Pasal 32 ayat (2) (akses paling lambat 3 x 24 jam); Pasal 46 ayat (1)–(3) (pemberitahuan tertulis kegagalan pelindungan paling lambat 3 x 24 jam ke subjek dan lembaga, isi minimal); Pasal 51 ayat (3) (pemrosesan prosesor tanggung jawab pengendali); Pasal 58 (lembaga ditetapkan Presiden); Pasal 74 (penyesuaian paling lama 2 tahun). Salinan yang sama juga ada di JDIH BPK: https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022.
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
- *Making Work Visible* (Dominica DeGrandis)
  Use for: membuat pekerjaan dan interupsi terlihat supaya prioritas bisa diputuskan; dasar gagasan satu pintu dan daftar permintaan (lesson 0035).
- *How to Measure Anything* (Douglas W. Hubbard)
  Use for: mengukur hal yang terasa tidak terukur dengan rentang, asumsi, dan baseline (lesson 0037). Lesson tidak mengutip metode statistiknya.
