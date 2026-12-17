"""Lesson 0001: atribut kelas vs instance, self, dan dunder dasar.

Model mini yang meniru cara Odoo memakai class: deskripsi model (_name, field) ada di
ATRIBUT KELAS, sedangkan data per objek (id record) ada di ATRIBUT INSTANCE. Tanpa Odoo;
jalankan dengan: python3 kelas_dan_self.py
"""


class ServiceRequests:
    """Kumpulan permintaan servis, mirip recordset Odoo (nol, satu, atau banyak record)."""

    _name = "sinar.service.request"   # atribut kelas: sama untuk semua objek
    _fields = ["name", "state"]        # atribut kelas (list): dibagi semua objek!

    def __init__(self, ids):
        self._ids = tuple(ids)         # atribut instance: milik objek ini saja

    def __repr__(self):                # dipakai repr() dan REPL
        return f"{self._name}{self._ids!r}"

    def __len__(self):                 # len(rs)
        return len(self._ids)

    def __bool__(self):                # if rs: ... (kosong = False)
        return bool(self._ids)

    def __iter__(self):                # for rec in rs: ... menghasilkan kumpulan berisi satu id
        for id_ in self._ids:
            yield type(self)([id_])

    def __eq__(self, other):           # rs1 == rs2
        return type(self) is type(other) and set(self._ids) == set(other._ids)


rs = ServiceRequests([7, 3])
kosong = ServiceRequests([])
print("repr:", repr(rs))
print("len:", len(rs), "| bool kosong:", bool(kosong))
print("iterasi:", [r for r in rs])
print("sama:", ServiceRequests([3, 7]) == rs)

# Atribut kelas dibaca lewat instance, tetapi DISIMPAN di kelas.
print("_name lewat instance:", rs._name, "| ada di __dict__ instance?", "_name" in vars(rs))

# Menulis lewat instance membuat atribut instance baru (kelas tidak berubah).
rs._name = "lain"
print("setelah assign:", rs._name, "| kelas:", ServiceRequests._name)

# Jebakan: MUTASI atribut kelas yang mutable terlihat di semua objek.
kosong._fields.append("teknisi")
print("_fields objek lain:", rs._fields)
