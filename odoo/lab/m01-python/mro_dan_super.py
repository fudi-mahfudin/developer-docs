"""Lesson 0002: inheritance, MRO, super() kooperatif, dan mixin.

Meniru cara Odoo menyusun model dari beberapa addon: setiap addon menambah satu kelas
di depan rantai, dan setiap override memanggil super() supaya kelas lain tetap jalan.
Tanpa Odoo; jalankan dengan: python3 mro_dan_super.py
"""


class Base:                       # peran 'base' di Odoo: induk semua model
    def create(self, vals):
        print("  Base.create: simpan", vals)
        return vals


class TrackingMixin(Base):        # mixin: satu kemampuan, dipakai banyak model
    def create(self, vals):
        print("  TrackingMixin.create: catat di chatter")
        return super().create(vals)


class ServiceRequest(TrackingMixin, Base):   # addon sinar_service
    def create(self, vals):
        vals = dict(vals, state=vals.get("state", "baru"))
        print("  ServiceRequest.create: isi default state")
        return super().create(vals)


class ServiceRequestSeq(ServiceRequest):     # addon kedua meng-extend model yang sama
    def create(self, vals):
        print("  ServiceRequestSeq.create: beri nomor SRV/0001")
        return super().create(dict(vals, name="SRV/0001"))


print("MRO:", [c.__name__ for c in ServiceRequestSeq.__mro__])
print("create() kooperatif:")
hasil = ServiceRequestSeq().create({"customer": "PT Terang"})
print("hasil:", hasil)


class Lupa(ServiceRequest):
    def create(self, vals):       # override TANPA super(): rantai putus
        print("  Lupa.create: validasi saja")
        return vals


print("override tanpa super():")
print("hasil:", Lupa().create({"customer": "PT Terang"}))


# C3 menolak urutan basis yang saling bertentangan.
try:
    class Kacau(Base, TrackingMixin):   # Base ditulis sebelum anaknya
        pass
except TypeError:
    print("Kacau: TypeError, MRO tidak konsisten")
