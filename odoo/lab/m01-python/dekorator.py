"""Lesson 0003: decorator, closure, @property, @classmethod, @staticmethod.

depends() di bawah meniru cara kerja @api.depends di Odoo 19: decorator yang hanya
MENEMPELKAN atribut ke fungsi (lihat attrsetter di odoo/orm/decorators.py), lalu
framework membacanya. Tanpa Odoo; jalankan dengan: python3 dekorator.py
"""
import functools
from datetime import date


def depends(*fields):                      # decorator ber-argumen: pabrik decorator
    def setter(method):                    # closure: 'fields' diingat setelah depends() selesai
        method._depends = fields
        return method
    return setter


def logged(func):                          # decorator pembungkus
    @functools.wraps(func)                 # salin __name__/__doc__ dari func
    def wrapper(*args, **kwargs):
        print(f"  -> {func.__name__}{args[1:]}")
        return func(*args, **kwargs)
    return wrapper


def counter():
    count = 0
    def increment():
        nonlocal count                     # tanpa ini: UnboundLocalError
        count += 1
        return count
    return increment


class ServiceRequest:
    _name = "sinar.service.request"

    def __init__(self, cost, parts):
        self.cost, self.parts = cost, parts

    @depends("cost", "parts")
    def _compute_total(self):
        return self.cost + self.parts

    @property                              # dibaca seperti atribut: rec.total
    def total(self):
        return self._compute_total()

    @classmethod                           # menerima kelas, bukan instance
    def model_name(cls):
        return cls._name

    @staticmethod                          # fungsi biasa di dalam namespace kelas
    def today():
        return date(2026, 12, 17)

    @logged
    def assign(self, technician):
        return f"{technician} ditugaskan"


rec = ServiceRequest(150_000, 50_000)
print("_depends:", ServiceRequest._compute_total._depends)
print("total (property):", rec.total)
print("model_name():", ServiceRequest.model_name())
print("today():", ServiceRequest.today())
print("assign:", rec.assign("Budi"))
print("nama fungsi terbungkus:", ServiceRequest.assign.__name__)
tick = counter()
print("closure counter:", tick(), tick(), tick())
