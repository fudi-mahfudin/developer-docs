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

## Setup & anatomi addon

Slug topik bank soal modul ini: `setup-compose-image` (0005), `setup-conf-mount` (0005), `setup-manifest` (0006), `setup-install-upgrade` (0006), `setup-shell` (0007), `setup-log-debug` (0007).

**Docker Compose**:
Alat yang menjalankan beberapa container dari satu file `compose.yaml`. Lab memakai dua service: `odoo` (image resmi bertanggal) dan `db` (`postgres:16`); service saling memanggil dengan nama service sebagai hostname (lesson 0005).

**Bind mount / named volume**:
Bind mount memasang folder host ke dalam container (`./m02-setup:/mnt/extra-addons`), jadi perubahan file di host langsung terlihat. Named volume (`odoo-data:/var/lib/odoo`) adalah penyimpanan yang dikelola Docker dan bertahan saat container dihapus (lesson 0005).

**`odoo.conf`**:
File konfigurasi server, bagian `[options]`, berisi nama opsi CLI tanpa `--` (mis. `addons_path`, `db_host`, `workers`). Di image resmi ada di `/etc/odoo/odoo.conf` (env `ODOO_RC`) (lesson 0005).
_Avoid_: "config database" (koneksi database hanya sebagian isinya)

**`--dev`**:
Fitur pengembangan, mis. `--dev=all` = `access,qweb,reload,xml`: restart saat file Python berubah dan membaca view dari file. Hanya untuk development (lesson 0005).

**`__manifest__.py`**:
Satu dict literal yang menjadikan package Python sebuah addon dan mendeskripsikannya: `name`, `version`, `depends`, `data`, `author`, `license`, `application` (lesson 0006).

**`addons_path`**:
Daftar folder yang dipindai untuk mencari addon. Folder hanya diterima kalau berisi minimal satu sub-folder dengan `__init__.py` dan `__manifest__.py`. Nama sub-folder = nama teknis addon (lesson 0006).

**Install / upgrade (`-i` / `-u`)**:
`-i` memasang addon dan `-u` meng-upgrade addon terpasang di database `-d`. Keduanya memperbarui daftar modul dulu. Perubahan field, XML, data, dan security butuh `-u`; perubahan logika Python cukup restart (lesson 0006).
_Avoid_: "update" untuk restart biasa

**Mode developer**:
Mode UI (`?debug=1`) yang membuka menu teknis dan alat developer (ikon bug). Berbeda dengan `--dev`, yang berlaku di server (lesson 0007).

**`odoo shell`**:
REPL Python dengan `env` (superuser) siap pakai, dijalankan lewat `docker compose exec odoo odoo shell -d <db>`. Berjalan dalam transaksi: perubahan di-rollback saat keluar kecuali `env.cr.commit()` (lesson 0007).

**debugpy**:
Debug adapter Python. Opsional di lab: image turunan menjalankan Odoo di bawah `python3 -m debugpy --listen`, lalu VS Code attach dengan `pathMappings` folder host ↔ `/mnt/extra-addons` (lesson 0007).

## ORM dasar

Slug topik bank soal modul ini: `orm-model-atribut` (0009), `orm-field-dasar` (0009), `orm-relasi` (0010), `orm-ondelete` (0010), `orm-crud-env` (0011), `orm-recordset-ops` (0011), `orm-domain` (0012), `orm-count-read-group` (0012).

**`_name` / `_table`**:
`_name` adalah nama model bertitik (mis. `sinar.service.request`), wajib untuk model baru. Tabel PostgreSQL-nya `_table`, diturunkan dengan mengganti titik menjadi garis bawah (`sinar_service_request`) (lesson 0009).

**`_order` / `_rec_name`**:
`_order` adalah urutan default `search` (default `'id'`), mis. `'priority desc, id desc'`. `_rec_name` adalah field yang menjadi label record (`display_name`); default field `name` kalau ada (lesson 0009).

**Field otomatis (log akses)**:
`id`, `display_name`, `create_date`, `create_uid`, `write_date`, `write_uid`, ditambahkan ORM ke setiap model (log akses selama `_log_access` aktif) (lesson 0009).

**Many2one / One2many / Many2many**:
Tiga field relasional. Many2one (`_id`) = kolom integer + foreign key ke satu record. One2many (`_ids`) = sisi balik virtual dari Many2one di comodel (`inverse_name`), tanpa kolom. Many2many (`_ids`) = tabel relasi ketiga, otomatis `tabelA_tabelB_rel` kalau `relation` tidak ditulis (lesson 0010).

**Comodel**:
Model di ujung lain sebuah field relasional (parameter pertama, `comodel_name`), mis. `res.partner` untuk `partner_id` (lesson 0010).

**`ondelete`**:
Aturan foreign key Many2one saat record yang dirujuk dihapus: `'set null'` (kosongkan), `'restrict'` (tolak hapus), `'cascade'` (ikut hapus). Default: `restrict` kalau `required`, `set null` kalau opsional. Many2many hanya `cascade`/`restrict` (lesson 0010).
_Avoid_: "cascade" sebagai pilihan aman (menghapus data tanpa peringatan)

**`Command`**:
Perintah untuk mengisi One2many/Many2many dari kode: `Command.create(vals)`, `Command.link(id)`, `Command.set(ids)`, `Command.unlink(id)`, dan lainnya. Diimpor `from odoo.fields import Command` (lesson 0010).

**CRUD ORM**:
`create(vals_list)` (list dict → record baru), `search(domain, offset, limit, order)`, `browse(ids)` (bungkus id tanpa query; cek dengan `exists()`), `write(vals)` (semua record sekaligus), `unlink()` (lesson 0011).

**Expected singleton**:
`ValueError` dari `ensure_one()` saat field non-relasional dibaca pada recordset berisi lebih dari satu record. Hindari dengan `for rec in self` atau `mapped` (lesson 0011).

**`mapped` / `filtered` / `sorted`**:
Operasi recordset yang mempertahankan tipe recordset bila mungkin: `mapped` (list nilai atau recordset gabungan unik), `filtered` (fungsi, nama field, atau `Domain`), `sorted` (key atau string order). Ditambah operator himpunan `|`, `&`, `-` (lesson 0011).

**Objek `Domain`**:
API domain sejak 18.1 (`from odoo.fields import Domain`): `Domain(field, op, value)`, digabung dengan `&`, `|`, `~`, atau `Domain.AND/OR`; `list(domain)` menserialisasi ke bentuk list prefiks (lesson 0012).

**Dot path / `any`**:
`field_expr` bertitik menelusuri Many2one (`'partner_id.city'`). Operator `any` cocok kalau minimal satu record di relasi (termasuk One2many/Many2many) memenuhi sub-domain (lesson 0012).

**`search_count` / `_read_group`**:
`search_count(domain)` mengembalikan `int`. `_read_group(domain, groupby, aggregates)` mengelompokkan di database dan mengembalikan list tuple (groupby lalu agregat, mis. `'__count'`, `'cost:sum'`); pengganti `read_group` yang deprecated sejak 18.2 (lesson 0012).

## Logic ORM

Slug topik bank soal modul ini: `logic-compute-depends` (0013), `logic-store-inverse-search` (0013), `logic-default` (0014), `logic-onchange-vs-compute` (0014), `logic-constraint-sql` (0015), `logic-constrains-errors` (0015), `logic-override-crud` (0016), `logic-context-env` (0016).

**Field compute / `@api.depends`**:
Field yang nilainya dihitung method (`compute='_compute_x'`), bukan diisi dari luar. Method wajib mengisi nilai untuk setiap record di `self` (loop `for rec in self`), dan setiap field yang dibacanya didaftarkan di `@api.depends`, boleh dot path (`'line_ids.price_subtotal'`) (lesson 0013).

**`store=True` (compute tersimpan)**:
Compute yang nilainya disimpan di kolom sehingga bisa dicari dan dikelompokkan; dihitung ulang saat dependensi berubah. Default compute: tidak disimpan, readonly, tidak disalin `copy()` (lesson 0013).

**`inverse`**:
Method yang membuat field compute bisa ditulis: menurunkan kembali nilai dependensinya dari nilai yang ditulis (mis. tenggat → `sla_days`). Dipanggil saat record disimpan (lesson 0013).

**`search` (pada field compute)**:
Method `(operator, value)` yang menerjemahkan kondisi atas compute tak tersimpan menjadi domain atas field tersimpan. Mengembalikan `NotImplemented` untuk operator yang tidak didukung (lesson 0013).

**Default / `default_get`**:
Nilai awal field saat `create` tidak mengisinya: nilai statis atau fungsi yang dipanggil dengan record (`default=fields.Date.context_today`, `default=lambda self: self.env.user`). `default_get` mencari berurutan: context `default_<field>`, `ir.default`, lalu `default` field (lesson 0014).
_Avoid_: `default=fields.Date.today()` dengan tanda kurung (dievaluasi sekali saat server start)

**`@api.onchange`**:
Method yang dipanggil form view saat field tertentu diubah, atas pseudo-record yang belum disimpan; boleh mengubah field lain atau mengembalikan `{'warning': …}`. Tidak jalan untuk `create()` dari kode, import, atau RPC (lesson 0014).
_Avoid_: onchange untuk logika bisnis (pakai compute atau constraint)

**Compute yang bisa ditimpa (`store=True, readonly=False`)**:
Compute tersimpan yang boleh diubah user; nilainya dihitung ulang saat dependensi berubah. Pengganti onchange "isi otomatis tapi bisa dikoreksi", sering dengan `precompute=True` di addon resmi (lesson 0014).

**`models.Constraint` / `models.UniqueIndex`**:
Constraint dan index SQL sebagai atribut model (sejak 18.1), nama atribut diawali `_`, nama di database `{_table}_{nama}`. `Constraint('CHECK(...)', pesan)` menjadi `ADD CONSTRAINT`; `UniqueIndex('(a, b) WHERE ...', pesan)` menjadi `CREATE UNIQUE INDEX`, termasuk index parsial (lesson 0015).
_Avoid_: `_sql_constraints` (diabaikan di 19.0, hanya warning)

**`@api.constrains`**:
Decorator constraint Python: method dipanggil setelah `create`/`write` yang menyentuh field yang disebut, loop atas `self`, dan melempar `ValidationError` kalau aturan dilanggar. Nama bertitik tidak didukung (lesson 0015).

**`ValidationError` vs `UserError`**:
`ValidationError` (turunan `UserError`) untuk data yang melanggar invarian, biasanya dari `@api.constrains`; `UserError` untuk aksi yang tidak masuk akal pada keadaan record sekarang (tombol, `write`, `unlink`). Kegagalan constraint SQL di jalur RPC juga tampil sebagai `ValidationError` "The operation cannot be completed: …" (lesson 0015).

**Override CRUD / `@api.model_create_multi`**:
Method `create(self, vals_list)` (list dict, decorator `@api.model_create_multi`), `write(self, vals)`, atau penjaga hapus yang memanggil `super()` supaya kode standar dan addon lain tetap jalan. `create`: ubah dict sebelum `super()`, kerjakan record sesudahnya, lalu `return` record (lesson 0016).

**`@api.ondelete`**:
Decorator method penjaga hapus, dipanggil `unlink()` sebelum menghapus; dengan `at_uninstall=False` dilewati saat addon di-uninstall. Konvensi nama `_unlink_if_*` / `_unlink_except_*` (lesson 0016).
_Avoid_: override `unlink()` hanya untuk menolak hapus

**Context / `with_context`**:
`env.context` adalah `frozendict` metadata (mis. `lang`, `tz`, `default_<field>`, `allowed_company_ids`). `with_context(**kunci)` mengembalikan recordset baru dengan context gabungan; recordset asal tidak berubah (lesson 0016).

**`sudo` / `with_user` / `with_company`**:
`sudo()` = mode superuser (`env.su`), melewati hak akses tanpa mengganti user dan bisa menembus record rule. `with_user(user)` = jalan sebagai user lain tanpa superuser. `with_company(company)` = company di depan `allowed_company_ids`, sehingga `env.company` berganti (lesson 0016).

## View & UI

Slug topik bank soal modul ini: `view-form-list` (0018), `view-widget` (0018), `view-search` (0019), `view-kanban` (0019), `view-action-menu` (0020), `view-button-expr` (0020), `view-inherit-xpath` (0021), `view-priority-mode` (0021).

**`ir.ui.view` / arch**:
Record yang menyimpan satu view: `model`, `arch` (XML dengan akar `form`, `list`, `search`, `kanban`, …), dan `priority` (default 16). Untuk model dan tipe tertentu, view primary dengan priority terkecil menjadi default; tanpa view sama sekali, Odoo membuat view darurat (lesson 0018).

**Form view (`header`, `sheet`, `group`, `notebook`)**:
View satu record. `header` untuk tombol alur dan `statusbar`, `sheet` untuk isi, `group` membagi dua kolom dan memberi label otomatis, `notebook`/`page` untuk tab (lesson 0018).

**List view (`<list>`)**:
View banyak record, satu `field` per kolom; atribut `optional`, `decoration-*`, `sum`, `editable`. Di versi ≤ 17 bernama `<tree>` (lesson 0018).
_Avoid_: "tree view" untuk 19.0

**Widget / `options`**:
Atribut `widget` mengganti tampilan bawaan tipe field (mis. `statusbar`, `priority`, `badge`, `many2many_tags`, `statinfo`); `options` adalah dict Python yang mengatur widget (mis. `{'color_field': 'color'}`, `{'no_create': True}`) (lesson 0018).

**Search view / filter**:
View yang menyaring view lain: `field` (pencarian, `filter_domain`), `filter` (domain siap pakai atau `context="{'group_by': ...}"`), `separator`. Filter berurutan tanpa pemisah digabung OR; antar kelompok AND. `search_default_<name>` di context action mengaktifkan filter (lesson 0019).

**Kanban view**:
Record sebagai kartu, template QWeb `card` di dalam `templates`, biasanya dikelompokkan (`default_group_by`). `group_expand` menampilkan kolom kosong; `records_draggable` mengatur drag antar kolom, yang menulis field pengelompokan langsung (lesson 0019).

**Window action (`ir.actions.act_window`)**:
Action yang membuka model (`res_model`) dengan daftar tipe view (`view_mode`, tanpa spasi, tipe pertama dibuka), plus `context`, `domain`, `view_id`, `target`. Bisa didefinisikan di XML atau dikembalikan method sebagai dict (lesson 0020).

**`menuitem`**:
Jalan pintas XML untuk `ir.ui.menu`: root (pengalih aplikasi), tingkat pertama, menu action. `action` di-resolve dengan `env.ref` saat dimuat, jadi file menu dimuat sesudah action. Menu disembunyikan kalau user tidak punya hak baca model action-nya (lesson 0020).

**Tombol `type="object"` / `type="action"`**:
`object` memanggil method publik model (tanpa awalan `_`, tanpa parameter, sebaiknya `return True` atau dict action); `action` menjalankan action lewat external ID (`%(xml_id)d`). Validasi view menolak method yang tidak ada atau privat (lesson 0020).

**Ekspresi `invisible` / `readonly` / `required`**:
Ekspresi Python atas field di view (plus `context`, `uid`, `today`, `parent`) yang dievaluasi di web client. Hanya UI: tidak ada pemeriksaan server (lesson 0020).
_Avoid_: `attrs`/`states` (ditolak sejak 17.0)

**View inheritance / `inherit_id`**:
View turunan yang berisi spec (locator + isi) dan diterapkan di atas view induk tanpa menyalinnya. Locator: `xpath`, `field`, atau elemen dengan atribut identik, selalu cocok dengan elemen pertama. Atribut terjemahan (`string`, `help`, …) tidak boleh jadi selector (lesson 0021).

**`position`**:
Operasi spec: `inside` (default), `after`, `before`, `replace` (`$0` = elemen asli), `attributes` (`<attribute name=…>`, `add`/`remove`/`separator`), dan `move` (lesson 0021).

**`mode` (`extension` / `primary`) dan priority view turunan**:
`extension` (default kalau ada `inherit_id`) mengubah view induk saat diminta; `primary` membuat view dasar baru dari induk. Turunan dari induk yang sama diterapkan berurutan menurut `priority`, lalu id (lesson 0021).

## Security

Slug topik bank soal modul ini: `sec-groups` (0022), `sec-acl` (0022), `sec-record-rule` (0023), `sec-multi-company` (0023), `sec-sudo` (0024), `sec-field-groups-check` (0024).

**Group (`res.groups`)**:
Peran user. Field penting di 19.0: `user_ids` (anggota langsung), `implied_ids` (group lain yang ikut dimiliki anggota), dan `privilege_id` ke `res.groups.privilege` (pengelompokan per aplikasi di form user). Di 18.0 masih `users` dan `category_id` (lesson 0022).

**ACL (`ir.model.access.csv`)**:
Baris `ir.model.access` yang memberi satu group hak `perm_read/write/create/unlink` atas satu model. Additive: hak user = gabungan semua barisnya, tidak ada baris yang mencabut hak. `group_id` kosong = semua user, termasuk portal/public; model tanpa ACL hanya bisa diakses superuser (lesson 0022).
_Avoid_: baris ACL tanpa group "sementara"

**Record rule (`ir.rule`)**:
Domain (`domain_force`, dengan variabel `user`, `company_id`, `company_ids`) yang harus dipenuhi record agar operasi diizinkan, dievaluasi sesudah ACL. Rule global (tanpa `groups`) di-AND; rule group di-OR, lalu di-AND dengan rule global. `search` menyaring diam-diam; akses langsung ke record terlarang melempar `AccessError` (lesson 0023).

**Multi-company (`company_id`, `_check_company_auto`, `check_company`)**:
Model milik satu company punya `company_id` wajib (default `self.env.company`), rule global `[('company_id', 'in', company_ids)]`, dan `_check_company_auto = True` + `check_company=True` pada field relasional supaya `create`/`write` menolak relasi lintas company. `company_ids` = company yang diaktifkan user (`allowed_company_ids`) (lesson 0023).

**`sudo()` / `env.su`**:
Mode superuser: ACL, record rule, dan field `groups` dilewati, user tetap sama. Menembus batas company, menular lewat recordset, dan melewati pemeriksaan `env.company`. Pakai sesempit mungkin dan hanya sesudah memeriksa akses sendiri (lesson 0024).

**Field `groups` vs `groups` di view/menu**:
`groups=` pada field Python adalah keamanan: field dihapus dari view dan `fields_get`, akses eksplisit melempar `AccessError`. `groups` pada elemen view, menu, atau action hanya visibilitas (lesson 0024).

**Cek akses di method (`check_access`, `has_group`)**:
Method publik bisa dipanggil lewat RPC dengan id apa pun. Sebelum `sudo()` atau efek samping lain, periksa `self.env.user.has_group(...)` dan/atau `records.check_access(operation)` (ACL + rule; `has_access` dan `_filtered_access` versi boolean dan subset). Pengganti `check_access_rights`/`check_access_rule` sejak 18.0 (lesson 0024).

## Alur bisnis

Slug topik bank soal modul ini: `flow-sale-confirm` (0026), `flow-sale-invoice` (0026), `flow-purchase-confirm` (0027), `flow-purchase-bill` (0027), `flow-stock-move` (0028), `flow-stock-replenish` (0028), `flow-account-move` (0029), `flow-account-payment` (0029).

**Quote-to-cash**:
Alur penjualan quotation (`draft`/`sent`) → sales order (`sale`, lewat `action_confirm`) → delivery (dibuat `sale_stock` di hook `_action_confirm`) → invoice (`_create_invoices`) → payment. Di 19.0 "terkunci" adalah field `locked`, bukan status (lesson 0026).

**Invoicing policy (`invoice_policy`) / control policy (`purchase_method`)**:
Kapan baris boleh ditagih: jumlah dipesan (`order` / `purchase`) atau jumlah terkirim/diterima (`delivery` / `receive`). Menentukan `qty_to_invoice` dan `invoice_status` (lesson 0026, 0027).

**Procure-to-pay**:
Alur pembelian RFQ → purchase order (`button_confirm` → `button_approve`, atau `to approve` kalau `_approval_allowed` gagal) → receipt (`_create_picking` dari `purchase_stock`) → vendor bill (`action_create_invoice`, `in_invoice`) (lesson 0027).

**Titik override**:
Method yang memang disediakan untuk di-extend: hook kosong (`_action_confirm`), method `_prepare_*` yang mengembalikan dict (`_prepare_invoice`, `_prepare_picking`), dan method yang docstring-nya menyebut "should be extended" / "may be overridden". Panggil `super()`, ubah hasilnya, kembalikan (lesson 0026–0029, `reference/titik-override.html`).
_Avoid_: menyusun ulang dict dari nol; meng-override tombol (`action_*`) kalau ada method privat yang dipanggil dari semua jalur

**Picking, move, move line, quant**:
`stock.picking` = dokumen transfer; `stock.move` = permintaan satu produk antar lokasi (`draft` → `confirmed` → `assigned` → `done`); `stock.move.line` = reservasi/hasil nyata per lokasi, lot, package; `stock.quant` = stok yang ada (`quantity`, `reserved_quantity`). Stok hanya berubah lewat move yang selesai (`_action_done`) (lesson 0028).

**Lokasi (`usage`) dan gudang**:
`stock.location.usage`: `internal`, `transit` (dihitung sebagai stok), `supplier`, `customer`, `inventory`, `production`, `view`. `stock.warehouse` mengikat lokasi (`lot_stock_id` = WH/Stock), tipe operasi, dan jumlah langkah terima/kirim (lesson 0028).

**Procurement, rule, route**:
Procurement = "butuh produk X di lokasi L". `stock.rule.run` memilih rule (`_get_rule`) dan memanggil `_run_pull`/`_run_push`/`_run_buy`; `procure_method` = `make_to_stock`, `make_to_order`, `mts_else_mto`. `stock.route` = kumpulan rule. Di ≤ 18.0 `run` ada di `procurement.group` (lesson 0028).

**Reordering rule (`stock.warehouse.orderpoint`) dan inventory adjustment**:
Orderpoint memesan sampai `product_max_qty` kalau prakiraan di bawah `product_min_qty`, lewat `_procure_orderpoint_confirm`. Adjustment = isi `inventory_quantity` quant lalu `action_apply_inventory`, yang membuat move `is_inventory` dari/ke lokasi Inventory Loss (lesson 0028).

**Journal entry (`account.move`) dan baris jurnal**:
Satu model untuk invoice, bill, refund, dan jurnal umum (`move_type`); `state` `draft`/`posted`/`cancel`; satu `journal_id`. Baris (`account.move.line`) ber-`debit`/`credit`/`balance` harus seimbang (`_check_balanced`); baris pajak dan `payment_term` dibuat otomatis dari baris produk (lesson 0029).

**Payment, rekonsiliasi, `payment_state`**:
`account.payment` (lewat wizard `account.payment.register`) punya journal entry sendiri; `reconcile()` membuat `account.partial.reconcile` dan, kalau sisa nol, `account.full.reconcile`. `payment_state` invoice adalah compute tersimpan dari rekonsiliasi; di Community `_get_invoice_in_payment_state` memberi `paid`, modul accountant memberi `in_payment` (lesson 0029).
_Avoid_: menulis `payment_state` langsung

## Kustomisasi app standar

Slug topik bank soal modul ini: `cust-inherit-extend` (0030), `cust-inherits-delegation` (0030), `cust-override-super` (0031), `cust-sale-hooks` (0031), `cust-view-xpath` (0032), `cust-view-robust` (0032), `cust-stock-prepare` (0033), `cust-stock-done` (0033).

**Extension (`_inherit` tanpa `_name`)**:
Memperluas model yang sudah ada di tempat: field, method, atau constraint baru masuk ke model dan tabel yang sama. Definisi terbaru diletakkan paling depan di MRO, jadi `super()` memanggil versi addon sebelumnya. Addon pemilik model wajib ada di `depends` (lesson 0030).
_Avoid_: menyalin model standar; menambah field yang sudah ada dengan nama lain (cek `client_order_ref` dkk. dulu)

**Classical inheritance (`_name` + `_inherit`)**:
Model baru dengan tabel sendiri yang mewarisi field dan method induk; induk tidak berubah. Bentuk yang paling sering ditemui adalah mixin (`_inherit = ['mail.thread', ...]`) (lesson 0030).

**Delegation (`_inherits`)**:
Model "punya satu" record induk lewat Many2one wajib (`ondelete` `cascade`/`restrict`, otomatis `delegate`); field induk tampil sebagai field `related`, method tidak diwarisi. Contoh: `product.product` → `product.template`, `res.users` → `res.partner`. Field per produk ditaruh di template (lesson 0030).

**Field incremental definition**:
Mendefinisikan ulang field yang ada (nama dan tipe sama) di kelas `_inherit` untuk mengubah sebagian atributnya, mis. `string` atau `help` (lesson 0030).

**Link module**:
Addon yang menghubungkan dua app dan hanya bermakna kalau keduanya terpasang, mis. `sale_stock`, `sinar_sale` (Sales + Servis), `sinar_stock` (`sale_stock` + `sinar_sale`) (lesson 0030, 0033).

**Override dengan `super()`**:
Method bernama dan bersignature sama di kelas `_inherit`; kode sebelum `super()` melihat keadaan lama (tempat validasi), kode sesudahnya melihat hasil semua addon. Selalu panggil `super()` dan kembalikan nilai yang konsisten dengan induk (lesson 0031).
_Avoid_: menyusun ulang dict hasil method prepare tanpa `super()`; lupa `return`

**Method prepare**:
Method yang mengembalikan dict nilai untuk `create`, mis. `_prepare_invoice`, `_prepare_confirmation_values`, `_get_new_picking_values`, `_prepare_procurement_values`, `_prepare_move_line_vals`. Override: ambil dict dari `super()`, tambah kunci, kembalikan; setiap kunci harus field model tujuan (lesson 0031, 0033).

**Invoice grouping keys**:
`_get_invoice_grouping_keys` menentukan pesanan mana yang digabung ke satu invoice; saat digabung, kunci selain `ref`/`invoice_origin`/`payment_reference` diambil dari pesanan pertama. Kunci baru di `_prepare_invoice` yang harus terpisah per invoice ditambahkan ke daftar ini (lesson 0031).

**Anchor view**:
Elemen view induk yang ditempeli XPath. Pilih elemen ber-`name`/`id` yang unik (`button_box`, `order_details`, `sale_info_group`), bukan `@string` atau posisi; locator memilih kecocokan pertama, dan anchor yang hilang memecah upgrade ("cannot be located in parent view") (lesson 0032).

**Hook sesudah aksi (`_action_done`)**:
Method yang dijalankan setelah transisi status selesai, mis. `stock.picking._action_done` (move sudah `done`, `date_done` terisi). Kode setelah `super()`, saring jenis transfer (`picking_type_code`), dan buat idempoten karena backorder memanggilnya lagi (lesson 0033).
_Avoid_: override `button_validate` untuk aturan "sesudah barang keluar" (bisa berhenti di wizard backorder)

## Workflow & integrasi

Slug topik bank soal modul ini: `wf-wizard-model` (0035), `wf-wizard-action` (0035), `wf-data-noupdate` (0036), `wf-sequence-cron` (0036), `wf-mail-tracking` (0037), `wf-activity` (0037), `wf-controller` (0038), `wf-external-rpc` (0038).

**Wizard (`TransientModel`)**:
Model sementara untuk dialog: record disimpan di tabel biasa lalu dihapus autovacuum (`_transient_vacuum`, default `transient_age_limit` 1 jam). ACL tetap wajib. Boleh Many2one/Many2many ke model biasa, tidak sebaliknya. Wizard mengumpulkan input; logika bisnis tetap di method (privat) model utama (lesson 0035).
_Avoid_: menyimpan data yang harus bertahan di wizard; `sudo().write` langsung dari method wizard

**`active_model` / `active_ids`**:
Kunci context yang dibawa tombol `type="action"` dan menu Action: model dan id record asal. Default field wizard membacanya; periksa `active_model` dulu, karena id dari model lain hanyalah angka (lesson 0035).

**Binding action**:
`binding_model_id` + `binding_view_types` pada action menempelkannya ke menu Action (atau Print untuk report) model tertentu, mis. wizard yang bisa dijalankan atas banyak record terpilih di list (lesson 0035).

**`noupdate`**:
Bendera file/blok data XML (`<odoo noupdate="1">`, `<data noupdate="1">`): record dibuat saat install, dilewati saat `-u` kalau xmlid-nya ada, dibuat lagi kalau dihapus (kecuali `forcecreate="0"`). Untuk record yang boleh diubah admin: sequence, cron, record rule (lesson 0036).
_Avoid_: noupdate pada view/action/menu/ACL; berharap perubahan XML record noupdate sampai lewat `-u`

**Data demo**:
File di kunci `demo` manifest, dimuat dengan noupdate hanya di database yang memasang demo (sejak 18.3 tidak default; `--with-demo`) (lesson 0036).

**`ir.sequence`**:
Penomoran dokumen (`code`, `prefix`/`suffix` dengan `%(year)s` dsb., `padding`, `company_id`, `implementation` `standard`/`no_gap`). Diambil di `create` sebelum `super()` dengan `with_company(...).next_by_code(code)` (lesson 0036).

**Cron (`ir.cron`)**:
Server action terjadwal (`model_id`, `code` `model._method()`, `user_id`, `interval_number`/`interval_type`), biasanya di data noupdate dan dijalankan sebagai `base.user_root`. Method-nya memproses satu batch lalu melapor lewat `env['ir.cron']._commit_progress(done, remaining=...)`; framework memanggil lagi selama ada sisa. Dijalankan manual dengan `method_direct_trigger`, bukan dipanggil langsung (lesson 0036).

**`mail.thread`**:
Mixin pesan/follower/tracking; dipakai lewat `_inherit = ['mail.thread', ...]` + `<chatter/>` di form, addon `mail` di `depends`. `create` mencatat pesan pembuatan dan menjadikan pembuat follower (lesson 0037).

**Tracking**:
Atribut field `tracking=True` (atau angka urutan): perubahan dicatat sebagai pesan di chatter. Pesan dibuat di hook precommit (saat `cr.flush()`/commit), satu per transaksi. `user_id` ke `res.users` ber-tracking menjadikan user baru follower (lesson 0037).

**`_mail_post_access`**:
Hak atas dokumen yang dibutuhkan untuk posting pesan atau membuat activity; default `'write'`, sering diubah ke `'read'` supaya user yang hanya bisa membaca tetap bisa berdiskusi (lesson 0037).
_Avoid_: memberi ACL write hanya supaya user bisa menulis catatan

**Activity (`mail.activity.mixin`)**:
Tugas bertenggat di record (tipe, ringkasan, penanggung jawab), terpisah dari `mail.thread`. Dibuat dari kode dengan `activity_schedule('mail.mail_activity_data_todo', date_deadline=..., summary=..., user_id=...)` (lesson 0037).

**Controller (`http.Controller`, `@http.route`)**:
Kelas yang menyediakan URL. `type` `'http'`/`'jsonrpc'` (dulu `'json'`), `auth` `'user'`/`'bearer'`/`'public'`/`'none'`, `methods`, `csrf` (default aktif untuk `http`). Di route `auth='public'`, `sudo()` memindahkan kontrol akses ke kode: kunci yang sulit ditebak, `limit`, field minimal (lesson 0038).

**XML-RPC / JSON-RPC eksternal**:
API klasik: `/xmlrpc/2/common` (`authenticate` → uid) dan `/xmlrpc/2/object` (`execute_kw(db, uid, password, model, method, args, kwargs)`); hanya method publik. Deprecated sejak 19.0, dijadwalkan dihapus di Odoo 22 (lesson 0038).

**JSON-2**:
API eksternal baru di 19.0: `POST /json/2/<model>/<method>`, header `Authorization: bearer <API key>` (opsional `X-Odoo-Database`), satu panggilan satu transaksi; operasi berlangkah disediakan sebagai satu method publik (lesson 0038).

## Report & testing

Slug topik bank soal modul ini: `rt-qweb-report` (0039), `rt-report-inherit` (0039), `rt-transaction-case` (0040), `rt-run-tests` (0040), `rt-sql-log-profiler` (0041), `rt-n-plus-one` (0041).

**Report action (`ir.actions.report`)**:
Record yang mendaftarkan report: `model`, `report_type` (`qweb-pdf`/`qweb-html`/`qweb-text`), `report_name` (xmlid template), `print_report_name` (nama file, variabel `object`), `binding_model_id` (menu Print), `group_ids`, `paperformat_id`. PDF dibuat wkhtmltopdf dari HTML hasil QWeb (lesson 0039).

**Template report QWeb**:
`<template>` berisi `web.html_container` → loop `docs` → template dokumen (dipanggil dengan `t-lang` bahasa pelanggan) → `web.external_layout` (kop company) → `<div class="page">`. Nilai field dicetak dengan `t-field` (diformat sesuai tipe, `t-options` untuk widget) atau `t-out` (ekspresi, di-escape); `t-raw` deprecated (lesson 0039).
_Avoid_: mencetak field ber-`groups` di report yang dicetak user tanpa grup itu; query (`search`, `search_count`) di dalam template

**Model `report.<report_name>`**:
`AbstractModel` dengan `_get_report_values(docids, data)` yang menyiapkan nilai render tambahan. Kalau ada, `docs`/`doc_ids`/`doc_model` tidak diisi otomatis lagi (lesson 0039).

**Extend report standar**:
`<template inherit_id="modul.template_dokumen">` + XPath ke anchor ber-`id`/`name` (mis. `//div[@id='informations']` di `sale.report_saleorder_document`). Target template dokumen, bukan template utama, supaya semua varian report ikut (lesson 0039).

**`report.url`**:
System parameter alamat server yang dipakai wkhtmltopdf untuk mengunduh CSS report; diisi (mis. `http://localhost:8069`) kalau `web.base.url` tidak terjangkau dari server, gejalanya PDF tanpa style (lesson 0039).

**`TransactionCase`**:
Kelas test: semua method dalam satu transaksi, setiap method di savepoint yang di-rollback, tanpa commit; data bersama di `setUpClass`; `self.env` superuser. Test di subpaket `tests/`, modul `test_*.py` diimpor dari `tests/__init__.py`, method `test_*` (lesson 0040).
_Avoid_: `cr.commit()` di test; nilai harapan yang dihitung ulang dengan rumus yang sama dengan kode

**`Form` (`odoo.tests.Form`)**:
Simulasi form view di server: onchange dijalankan saat field diisi, `required`/`readonly`/`invisible` dari view dicek (AssertionError), x2many lewat sub-form `line_ids.new()`. Dipakai untuk menguji perilaku yang hanya ada di view (lesson 0040).

**Tag test (`at_install`, `post_install`, `@tagged`)**:
Test otomatis bertag `standard` + `at_install` (jalan tepat sesudah addon-nya dipasang). `@tagged('post_install', '-at_install')` (decorator kelas) untuk test yang butuh semua addon, mis. turunan `TestSaleCommon` (lesson 0040).

**`--test-tags`**:
Filter test `[-][tag][/module][:class][.method]`, menyiratkan `--test-enable` dan `--stop-after-init`; test hanya untuk addon terpasang (`-i`/`-u`). Di lab: `docker compose run --rm odoo -- -d sinar_test -i sinar_service --test-tags /sinar_service --stop-after-init` (lesson 0040).

**`--log-sql` / `sql_log_count`**:
`--log-sql` = `--log-handler=odoo.sql_db:DEBUG`, mencatat setiap query. `env.cr.sql_log_count` selalu menghitung query, untuk membandingkan dua versi kode; di test, `assertQueryCount` + `@warmup` (lesson 0041).

**Profiler**:
`odoo.tools.profiler.Profiler` (atau Enable profiling di mode developer, `self.profile()` di test) merekam query dan stack trace (collector `sql`, `traces_async`, `qweb`); hasil di `ir.profile`, dibuka dengan speedscope. `db=None` = tidak disimpan (lesson 0041).

**N+1**:
Satu query per record karena query dijalankan di dalam loop: `search_count`/`search` per record, `create` per record, `browse(id)` satu per satu. Perbaikan: satu `_read_group` lalu dict, `create(list)`, `browse(ids)` (lesson 0041).

**Prefetch**:
Membaca field pada satu record mengambil field itu (dan field sederhana tersimpan lain) untuk seluruh recordset asal record, maksimal `PREFETCH_MAX` = 1000; record relasi juga di-prefetch per model. Tidak membantu untuk query eksplisit di dalam loop (lesson 0041).

## Produksi

Slug topik bank soal modul ini: `prod-compose-prod` (0043), `prod-proxy-workers` (0043), `prod-migration` (0044), `prod-backup-restore` (0044), `prod-asset-bundle` (0045), `prod-owl-patch` (0045).

**Compose produksi**:
`compose.prod.yaml` lab: kode addon disalin ke image (Dockerfile), tanpa bind mount kode dan tanpa `--dev`, password dari secret, hanya nginx yang mempublikasikan port, `restart: unless-stopped`, nama project sendiri. Dibandingkan dengan `compose.yaml` dev yang memilih snapshot lewat `${SNAPSHOT:-m02-setup}` (lesson 0043).
_Avoid_: menjalankan `compose.yaml` lab (bind mount, `--dev=all`, `admin_passwd = admin`) di server klien

**Secret Compose (`PASSWORD_FILE`)**:
File yang dipasang di `/run/secrets/<nama>` hanya di service yang memintanya. Image Odoo membaca password database dari `PASSWORD_FILE` dan meneruskannya sebagai `--db_password` hanya kalau `db_password` tidak ada di `odoo.conf`; image postgres memakai `POSTGRES_PASSWORD_FILE` (lesson 0043).

**`exec` vs `run` di produksi**:
`docker compose exec` menjalankan perintah di container yang hidup tanpa entrypoint, jadi tidak mendapat argumen koneksi database; `docker compose run --rm odoo -- …` lewat entrypoint. Di produksi (tanpa koneksi di `odoo.conf`) shell dan `-u` memakai `run` (lesson 0043).

**Workers (prefork)**:
`workers` > 0 memilih server multi-proses: worker HTTP, worker cron (`max_cron_threads`), dan satu proses gevent untuk `/websocket` di `gevent_port` (8072). Patokan docs: `(#CPU * 2) + 1` sebagai batas atas, 1 worker ≈ 6 user bersamaan; batas `limit_memory_*`, `limit_time_*`, `limit_request`. Default 0 = multi-thread (lesson 0043).

**`proxy_mode`**:
Opsi yang membuat Odoo memakai header `X-Forwarded-Host/-For/-Proto` dari reverse proxy (werkzeug `ProxyFix`): URL https dengan domain asli dan IP klien yang benar. Hanya di belakang proxy tepercaya (lesson 0043).

**Reverse proxy (nginx)**:
Lapisan di depan Odoo yang memegang sertifikat HTTPS, mengalihkan HTTP, meneruskan `/websocket` ke 8072 dan sisanya ke 8069, dan membatasi ukuran request (`client_max_body_size`, default 1m) (lesson 0043).

**`list_db` / `dbfilter` / `admin_passwd`**:
`list_db = False` mematikan pemilih database dan database manager; `dbfilter` (regex, `%h`/`%d`) memilih database per hostname; `admin_passwd` = master password database manager (kosong = semua operasi ditolak) (lesson 0043).

**Versi addon**:
`'version'` manifest, dinormalkan `adapt_version` ke bentuk `19.0.x.y.z`. `ir.module.module.latest_version` = versi terpasang di database, `installed_version` = versi di disk (namanya terbalik). Menaikkan versi tidak meng-upgrade apa pun; `-u` yang meng-upgrade (lesson 0044).

**Migration script (upgrade script)**:
`<addon>/migrations/<versi lengkap>/{pre,post,end}-*.py` (atau `upgrades/`) berisi `migrate(cr, version)`. Jalan hanya saat `-u` kalau versi terpasang < versi folder ≤ versi manifest. `pre` sebelum addon dimuat (mis. rename kolom), `post` sesudah model dimuat dan kolom dibuat (mis. isi field baru), `end` sesudah semua addon (lesson 0044).
_Avoid_: `commit()` di skrip; skrip yang tidak idempoten; ORM model versi baru untuk data yang belum dimigrasi

**`_init_column`**:
Saat `-u` menambah kolom di tabel berisi, baris lama diisi default field; tanpa default tetap NULL. Field compute tersimpan baru dihitung ulang; kolom field yang dihapus tidak di-drop (lesson 0044).

**Backup Odoo (database + filestore)**:
Database PostgreSQL + filestore (`data_dir/filestore/<db>`, isi lampiran). Zip Odoo (database manager, `odoo db dump`) = `dump.sql` + `filestore/` + `manifest.json`; `odoo db load` me-restore (`-n` = neutralize). Di produksi tanpa database manager: `pg_dump -Fc` dari container db + salin filestore (lesson 0044).

**Neutralize**:
`odoo neutralize -d <db>` (atau `odoo db load -n`) menjalankan `data/neutralize.sql` setiap addon: server email dimatikan, cron dimatikan (kecuali autovacuum), webhook dimatikan, `database.is_neutralized`. Wajib untuk salinan produksi yang dipakai menguji (lesson 0044).

**OWL**:
Framework komponen web client Odoo: komponen = kelas turunan `Component` (`@odoo/owl`) dengan template QWeb dan `setup()` (bukan constructor). Field di view digambar komponen dari registry `fields` (mis. `CharField`), `widget="..."` memilih kunci lain (lesson 0045).

**Asset bundle**:
Kumpulan file JS/CSS/XML yang dimuat bersama, didefinisikan di kunci `'assets'` manifest (`'web.assets_backend': ['addon/static/src/**/*']`). File di `static/src` otomatis jadi modul `@addon/path`; bundle di-minify dan digabung kecuali `?debug=assets` (lesson 0045).

**`patch`**:
`patch(objToPatch, extension)` dari `@web/core/utils/patch` mengubah objek/kelas di tempat; method ekstensi memanggil aslinya dengan `super`. Method instance → patch `Kelas.prototype`. Berlaku global, jadi batasi dengan syarat; kalau view milik sendiri, subclass + entri registry + `widget=` lebih sempit. ≤ 16: `patch(obj, "nama", {...})` + `this._super` (lesson 0045).

## Kasus nyata

Slug topik bank soal modul ini: `kasus-approval-diskon` (0046), `kasus-hook-konfirmasi` (0046), `kasus-stok-negatif` (0047), `kasus-constraint-quant` (0047), `kasus-sequence-cabang` (0048), `kasus-penomoran-dokumen` (0048), `kasus-field-invoice` (0049), `kasus-pdf-invoice` (0049).

**Format kasus**:
Setiap lesson modul ini: permintaan klien (fiktif) → analisis (pertanyaan yang dijawab dari source) → pilihan desain (yang dipilih + alternatif yang ditolak beserta alasannya) → solusi (satu addon kecil di `odoo/lab/kasus/<addon>/`) → "Di lapangan". Addon kasus hanya bergantung pada addon standar, jadi bisa di-mount dengan `SNAPSHOT=kasus` (lesson 0046).

**`_confirmation_error_message`**:
Hook `sale.order` yang dipanggil `action_confirm` untuk setiap order sebelum menulis apa pun; kalau mengembalikan pesan, `action_confirm` menaikkan `UserError`. Semua jalur konfirmasi (tombol, RPC, portal lewat `_validate_order`) melewatinya, jadi ini tempat aturan "belum boleh dikonfirmasi" (lesson 0046).
_Avoid_: state baru lewat `selection_add` di `sale.order.state`; menyembunyikan tombol Confirm dengan `groups=` sebagai satu-satunya pengaman

**Approval diskon**:
Status compute tersimpan (`not_needed`/`to_approve`/`approved`) dari diskon baris tertinggi, batas di `res.company`, dan diskon yang terakhir disetujui. Approval = siapa + diskon yang disetujui (`copy=False`); kenaikan diskon membuat status kembali `to_approve`. Hak approval diperiksa di server (`has_group`), dan `write` menjaga field approval karena `readonly` hanya berlaku di UI (lesson 0046).

**Quant negatif**:
`stock.quant` boleh bernilai negatif di Odoo standar: `_update_available_quantity` menjumlahkan perubahan tanpa memeriksa tanda. Semua jalur perubahan stok (transfer, penyesuaian inventaris, scrap, addon lain) berakhir di `stock.move._action_done` → `_synchronize_quant` move line → `_update_available_quantity` → `write`/`create` quant (lesson 0047).

**Constraint di `stock.quant`**:
`@api.constrains('quantity', ...)` di quant menangkap semua jalur itu sekaligus; constraint dijalankan `_validate_fields` dalam sudo, dan `ValidationError` membatalkan seluruh transaksi. Aturan opt-in per gudang lewat `quant.warehouse_id` dan `location_id.usage == 'internal'`. Constraint melihat nilai akhir, jadi quant negatif lama harus dirapikan sebelum aturan dinyalakan (lesson 0047).
_Avoid_: override `button_validate` sebagai satu-satunya pengaman stok

**Cabang (branch)**:
`res.company` dengan `parent_id` (tab Branches di form perusahaan). Konfigurasi selain akuntansi diatur per cabang. Dokumen cabang punya `company_id` cabang itu, jadi mekanisme per company (mis. `next_by_code`) otomatis berlaku per cabang (lesson 0048).

**Sequence per company (`next_by_code`)**:
`ir.sequence.next_by_code(code)` memilih sequence dengan code itu milik company aktif atau tanpa company; milik company didahulukan. `sale.order.create` memanggilnya dengan `with_company(company order)`. Nomor per cabang = satu sequence `sale.order` per cabang, prefix mis. `SO/SBY/%(range_year)s/` + `use_date_range` untuk reset tahunan (lesson 0048).
_Avoid_: override `create` yang merakit nomor dari hitungan + 1 (nomor ganda saat bersamaan)

**Penomoran dokumen**:
Sales order: `ir.sequence` code `sale.order`. Transfer: sequence tipe operasi per gudang (prefix kode gudang, mis. `WH/OUT/`). Invoice: `sequence.mixin` per journal, bukan `ir.sequence` (lesson 0048).

**Wajib saat posting (`_post`)**:
Field yang hanya wajib untuk dokumen resmi diperiksa di override `account.move._post(soft=True)` sebelum `super()` (belum ada nomor terpakai), bukan dengan `required=True` (yang juga menolak draft otomatis). `action_post` dan posting otomatis berakhir di `_post` (lesson 0049).

**PDF invoice tersimpan**:
Saat invoice dikirim, PDF dirender sekali dan disimpan di `invoice_pdf_report_file`; unduhan PDF portal untuk invoice terposting memakai lampiran itu. `button_draft` melepasnya (`_get_fields_to_detach`), jadi perbaikan = reset ke draft, perbaiki, posting, kirim ulang. Field yang tercetak sebaiknya readonly sesudah draft (lesson 0049).

**`account.report_invoice_document`**:
Dokumen invoice standar yang dipanggil `account.report_invoice` kalau `_get_name_invoice_report()` mengembalikan nama itu (lokalisasi bisa menggantinya). Template turunan menambah kolom di `div#informations`, mis. sesudah `//div[@name='reference']`. Template PDF kustom per pelanggan/journal (`invoice_template_pdf_report_id`) bisa melewatinya (lesson 0049).

## Capstone

Lesson 0051 tidak punya bank soal sendiri; bagian 6-nya menguji slug `kasus-` di atas.

**Capstone**:
Lesson penutup (±60 menit, pengecualian durasi) yang menggantikan mock interview: brief klien fiktif (`odoo/lab/capstone-brief.md`, kebutuhan K1–K9) → latihan desain di kertas (model, field, method yang di-override, view, security, rencana test) → checklist penilaian 12 poin (lulus 8/12 dan setiap bagian ≥ 1) → walkthrough solusi. Contoh solusi: addon `sinar_delivery_trip` di `odoo/lab/capstone-solusi/` (lesson 0051).

**Trip armada (`sinar.delivery.trip`)**:
Satu kendaraan, satu sopir, satu tanggal, beberapa delivery order armada (`stock.picking.trip_id`). Status draft → berangkat → selesai; berangkat hanya kalau semua picking Ready (`'assigned'`), selesai hanya kalau semua Done. Berat = compute `product_qty` move × `weight` produk, dibatasi kapasitas kendaraan (lesson 0051).
_Avoid_: Many2many trip ↔ picking (satu DO bisa masuk dua trip)

**Constraint dua sisi**:
`@api.constrains` hanya terpicu kalau field yang disebut ditulis di model itu. Relasi yang bisa diisi dari dua sisi (One2many di trip, Many2one di picking) butuh pemeriksaan di kedua model, atau pemeriksaan ulang di method status (`action_depart`) (lesson 0051).
