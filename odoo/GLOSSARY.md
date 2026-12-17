# Odoo — Glossary

Kosakata bersama untuk track Odoo development dengan Python (Odoo 19.0). Ini istilah inti awal; agent yang membuat lesson menambahkan istilah per modul di bawah, beserta nomor lesson tempat istilah dijelaskan.

## Istilah inti

**Addon / module**:
Satu folder berisi `__manifest__.py` dan `__init__.py` yang menambah atau mengubah fitur Odoo (model, view, data, security). Dipasang dengan `-i` dan diperbarui dengan `-u`. Dokumentasi Odoo memakai kedua kata untuk hal yang sama.
_Avoid_: "app" (app adalah addon yang tampil di menu Apps sebagai aplikasi utama, mis. Sales)

**Model**:
Kelas Python turunan `models.Model` dengan `_name` (mis. `sinar.service.request`) yang dipetakan ORM ke satu tabel PostgreSQL. Field kelas menjadi kolom.

**Recordset**:
Kumpulan terurut record dari satu model, hasil `search`, `browse`, atau relasi. Method dan field diakses pada recordset, bukan pada satu baris; recordset kosong tetap valid.
_Avoid_: "record" (untuk kumpulan lebih dari satu)

**Environment (`env`)**:
Objek yang membawa cursor database, user, context, dan company aktif. Akses model lewat `self.env["nama.model"]`.

**Domain**:
Kondisi pencarian berupa list tuple `(field, operator, value)` atau objek `Domain`, dipakai di `search`, record rule, dan filter view.

**View**:
Definisi tampilan dalam XML (form, list, search, kanban) yang disimpan di `ir.ui.view` dan bisa di-extend addon lain lewat view inheritance.

**Action**:
Record yang menentukan apa yang terjadi saat menu atau tombol diklik, paling sering `ir.actions.act_window` (membuka model dengan view tertentu).

**ACL (access control list)**:
Hak baca, tulis, buat, dan hapus per model per group, ditulis di `security/ir.model.access.csv` (model `ir.model.access`).

**Record rule**:
Filter berbasis domain di `ir.rule` yang membatasi record mana dari suatu model yang boleh diakses group tertentu. Bekerja setelah ACL lolos.
_Avoid_: "ACL" (ACL per model, record rule per record)

**Wizard**:
Dialog sementara berbasis `models.TransientModel` yang datanya dibersihkan otomatis, dipakai untuk input sekali pakai (mis. alasan penolakan).
