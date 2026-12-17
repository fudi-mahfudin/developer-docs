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

## Python untuk Odoo

Slug topik bank soal modul ini: `python-kelas-vs-instance` (0001), `python-dunder` (0001), `python-mro-super` (0002), `python-mixin` (0002), `python-dekorator-closure` (0003), `python-property-classmethod` (0003), `python-idiom-data` (0004), `python-error-log-package` (0004).

**Atribut kelas / atribut instance**:
Atribut kelas ditulis di badan `class` dan disimpan sekali di objek kelas (di model Odoo: `_name`, `_order`, field). Atribut instance ditulis lewat `self.x = …` dan disimpan per objek. Lookup: instance, lalu kelas, lalu induk (lesson 0001).

**Dunder (double underscore method)**:
Method `__xxx__` yang dipanggil Python sendiri untuk sintaks bawaan: `__len__` untuk `len()`, `__bool__` untuk `if`, `__iter__` untuk `for`, `__eq__` untuk `==`, `__repr__` untuk tampilan di REPL. Recordset Odoo mengimplementasikannya (lesson 0001).

**Singleton**:
Recordset berisi tepat satu record, hasil iterasi `for rec in self` (lesson 0001).
_Avoid_: "record" saja (untuk recordset yang belum pasti berisi satu)

**MRO (method resolution order)**:
Urutan linear kelas yang diikuti Python saat mencari atribut dan method, dihitung dengan algoritma C3; terlihat di `Kelas.__mro__`. Odoo menyusun kelas-kelas addon yang meng-extend satu model menjadi satu MRO (lesson 0002).

**`super()` kooperatif**:
`super().method()` memanggil method yang sama di kelas *berikutnya* dalam MRO, bukan induk langsung. Setiap override di Odoo memanggilnya agar addon lain dan kode standar tetap jalan (lesson 0002).

**Mixin**:
Kelas kecil yang menambah satu kemampuan dan tidak dipakai berdiri sendiri. Di Odoo berupa `models.AbstractModel` (mis. `mail.thread`) yang dimasukkan ke `_inherit` (lesson 0002).

**Extension vs classical inheritance**:
`_inherit` tanpa `_name` baru mengubah model yang ada di tempat (extension); `_name` baru plus `_inherit` membuat model baru dari model dasar (classical) (lesson 0002).

**Decorator**:
Fungsi yang menerima fungsi dan mengembalikan penggantinya; `@d def f` setara dengan `f = d(f)`. Decorator penanda (mis. `@api.depends`) hanya menempelkan atribut; decorator pembungkus mengembalikan fungsi baru (pakai `functools.wraps`) (lesson 0003).

**Closure**:
Fungsi dalam yang tetap memakai variabel fungsi luarnya setelah fungsi luar selesai. Menulis ke variabel luar butuh `nonlocal` (lesson 0003).

**Descriptor**:
Objek di atribut kelas yang punya `__get__` (dan/atau `__set__`), sehingga akses `obj.attr` memanggil method. `@property` dan `fields.Field` Odoo adalah descriptor (lesson 0003).

**Comprehension**:
Ekspresi ringkas pembuat list (`[…]`), dict (`{k: v …}`), atau set (`{…}`) dari iterable dengan filter `if` opsional (lesson 0004).

**Datetime naive dalam UTC**:
Field `Datetime` Odoo disimpan sebagai `timestamp without timezone` dalam UTC; konversi ke zona waktu pengguna dilakukan klien atau lewat `fields.Datetime.context_timestamp` (lesson 0004).

**`UserError` / `ValidationError`**:
Exception Odoo (`odoo.exceptions`) yang pesannya tampil ke pengguna. `ValidationError` adalah turunan `UserError` untuk pelanggaran constraint (lesson 0004).

**Package / relative import**:
Folder dengan `__init__.py` adalah package; `from . import x` mengimpor modul `x` di package yang sama. Addon Odoo adalah package: `__init__.py` akar mengimpor `models`, dan `models/__init__.py` mengimpor setiap file model (lesson 0004).
