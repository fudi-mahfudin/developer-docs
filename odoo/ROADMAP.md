# Roadmap — Odoo development dengan Python (Odoo 19.0)

**Profil:** developer yang sudah bisa dasar Python (datang dari JS/TS) dan ingin mengerjakan proyek Odoo nyata: membuat addon baru dan mengkustomisasi app standar untuk klien
**Alokasi:** self-paced, tanpa deadline. 51 lesson ±20 menit baca (kecuali capstone 0051, ±60 menit). Setiap lesson teknis diakhiri bagian **Lab (baca)**: walkthrough langkah demi langkah yang hanya untuk dibaca (mencobanya di Docker opsional). **Lab (baca) tidak dihitung durasinya** dalam ±20 menit (kicker diberi tanda "+ lab baca")
**Versi:** Odoo 19.0 Community lewat image Docker resmi, Python 3.12 bawaan image, PostgreSQL 16 (lihat MISSION). Kode lab tidak dijalankan oleh penulis materi (lihat NOTES)
**Benang merah:** CV Sinar Teknik (fiktif), addon `sinar_service` + `sinar_sale` + `sinar_stock`; addon kasus di `lab/kasus/` dan solusi capstone di `lab/capstone-solusi/`. Kode lengkap per modul di [lab/](./lab/README.md)
**Istilah:** [GLOSSARY.md](./GLOSSARY.md) · **Indeks lesson:** [index.html](./index.html)

Review adalah **seam penguasaan**: hanya hasil review (dan uji Kasus nyata di capstone 0051, pengganti review modul itu) yang dicatat sebagai bukti. Review setelah modul N menguji modul N−1 (ADR 0001 aturan 5).

| Modul | Lesson | Fokus |
|---|---|---|
| Python untuk Odoo | 0001–0004 | Class dan `self`, inheritance + MRO + `super()` kooperatif + mixin, decorator dan closure, comprehension, `datetime`, exception, `logging`, package |
| Setup & anatomi addon | 0005–0007 | Docker Compose (image resmi + PG 16), `odoo.conf`, bind mount, anatomi addon (`__manifest__.py`, `addons_path`, `-i`/`-u`, `--dev`), mode developer, `odoo shell` lewat `docker compose exec`, log, kotak opsional `debugpy`. Lab (baca): `sinar_service` terinstal |
| **Review 1** (seam) | 0008 | Python untuk Odoo |
| ORM dasar | 0009–0012 | `models.Model` dan field dasar, relasi (`Many2one`/`One2many`/`Many2many`), recordset dan CRUD, domain dan `Domain` API, `_read_group` |
| Logic ORM | 0013–0016 | Compute field, default dan `onchange`, `models.Constraint` dan `@api.constrains`, override `create`/`write`/`unlink`, context, `sudo`, `with_company` |
| **Review 2** (seam) | 0017 | Setup & anatomi addon + ORM dasar |
| View & UI | 0018–0021 | Form/list, search view dan kanban, action + menu + button, ekspresi `invisible`/`readonly`/`required`, view inheritance dan XPath |
| Security | 0022–0024 | `res.groups` dan `ir.model.access.csv`, record rule dan multi-company, jebakan `sudo`, field `groups` |
| **Review 3** (seam) | 0025 | Logic ORM + View & UI |
| Alur bisnis Odoo | 0026–0029 | Quote-to-cash, procure-to-pay, inventory, accounting dari sisi developer: alur pengguna → model dan method → titik override. Lab (baca): transkrip sesi `odoo shell` yang menelusuri record di tiap langkah alur dengan data demo |
| Kustomisasi app standar | 0030–0033 | `_inherit` dan `_inherits`, override method Sales dengan `super()`, extend view standar, hook Inventory |
| **Review 4** (seam) | 0034 | Security + Alur bisnis Odoo |
| Workflow & integrasi | 0035–0038 | Wizard (`TransientModel`), data XML + `ir.sequence` + cron, `mail.thread` dan chatter, controller HTTP + XML-RPC/JSON-RPC |
| Report & testing | 0039–0041 | QWeb PDF report, `TransactionCase` + `Form` + `tagged`, debugging dan profiling (log SQL, N+1, prefetch) |
| **Review 5** (seam) | 0042 | Kustomisasi app standar + Workflow & integrasi |
| Produksi | 0043–0045 | Compose dev vs produksi (`--workers`, `proxy_mode`, volume, secret, reverse proxy; `lab/compose.prod.yaml` untuk dibaca), versi manifest, migration script `pre`/`post` dan upgrade, backup/restore + neutralize, mengenal OWL (asset bundle, patch widget). Lab: snapshot `m11-produksi` |
| Kasus nyata | 0046–0049 | Satu addon kecil per kasus fiktif: approval diskon, larangan stok negatif per gudang, nomor dokumen per cabang, field tambahan di PDF invoice. Format: permintaan klien → analisis → pilihan desain → solusi → Di lapangan. Lab: `lab/kasus/` (tanpa snapshot mNN; semua addon kasus hanya bergantung pada addon standar, jadi `SNAPSHOT=kasus`). **Tanpa review terpisah**, diuji lewat capstone 0051 |
| **Review 6** (seam) | 0050 | Report & testing + Produksi |
| Capstone | 0051 | **±60 menit, pengecualian durasi** (timer: brief 5, desain 30, nilai diri 10, walkthrough 15), menggantikan mock interview. Brief klien fiktif "jadwal armada pengiriman" (`lab/capstone-brief.md`: modul baru + kustomisasi Sales/Inventory + security + report + test) → latihan desain di kertas (model, field, method yang di-override, view, security, rencana test) dinilai dengan checklist 12 poin → walkthrough solusi di `<details>`. Kode solusi: addon `sinar_delivery_trip` di `lab/capstone-solusi/` (hanya bergantung pada `sale_stock`, jadi `SNAPSHOT=capstone-solusi`); mengerjakannya sungguhan di Docker opsional. Bagian 6 menguji modul Kasus nyata (blok review atas 0046–0049, seam penguasaan) |

Judul dan jumlah lesson per modul boleh bergeser sedikit saat ditulis, asalkan ROADMAP, `index.html`, dan `tests/odoo/track.test.js` diperbarui bersama.

Reference: [perintah harian lab](reference/setup-lab.html) (`-u`, shell, test, log, debug; dari modul Setup & anatomi addon) · [ORM cheatsheet](reference/orm-cheatsheet.html) (recordset, domain, decorator `api`, context; versi awal dari modul Logic ORM, dilengkapi modul berikutnya) · [titik override per alur bisnis](reference/titik-override.html) (method Sales, Purchase, Inventory, Accounting yang biasa di-override; dari modul Alur bisnis).

Snapshot `lab/mNN-…/` adalah keadaan addon di akhir modul NN, untuk dibaca utuh. Cara membaca dan (opsional) menjalankannya: [lab/README.md](./lab/README.md).
