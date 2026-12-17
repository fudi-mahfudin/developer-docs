"""Lesson 0004: comprehension, unpacking, dict/set, datetime/timedelta, exception, logging.

Data mentah berbentuk list of dict, seperti vals_list yang diterima create() di Odoo.
Tanpa Odoo; jalankan dengan: python3 idiom_harian.py
"""
import logging
import sys
from datetime import date, datetime, timedelta, timezone

logging.basicConfig(stream=sys.stdout, level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")
_logger = logging.getLogger("sinar_service.models.service_request")


class UserError(Exception):            # tiruan odoo.exceptions.UserError
    pass


class ValidationError(UserError):      # di Odoo juga turunan UserError
    pass


vals_list = [
    {"name": "SRV/0001", "customer": "PT Terang", "state": "baru", "cost": 150_000},
    {"name": "SRV/0002", "customer": "CV Kilat", "state": "selesai", "cost": 0},
    {"name": "SRV/0003", "customer": "PT Terang", "state": "proses", "cost": 275_000},
]

names = [v["name"] for v in vals_list if v["state"] != "selesai"]
cost_by_name = {v["name"]: v["cost"] for v in vals_list}
customers = {v["customer"] for v in vals_list}
print("aktif:", names)
print("biaya:", cost_by_name)
print("pelanggan unik:", sorted(customers))

first, *rest = vals_list
print("pertama:", first["name"], "| sisanya:", len(rest))
for idx, (name, cost) in enumerate(cost_by_name.items(), start=1):
    print(f"  {idx}. {name} = {cost:,}")

defaults = {"state": "baru", "priority": "0"}
print("gabung dict:", {**defaults, "priority": "1"})

received = date(2026, 12, 17)
print("batas garansi servis:", received + timedelta(days=30))
naive = datetime(2026, 12, 17, 2, 30)           # Odoo menyimpan Datetime naive dalam UTC
local = naive.replace(tzinfo=timezone.utc).astimezone(timezone(timedelta(hours=7)))
print("UTC naive -> WIB:", naive.isoformat(), "->", local.isoformat())


def check_cost(vals):
    if vals["cost"] < 0:
        raise ValidationError(f"Biaya {vals['name']} tidak boleh negatif")


for vals in [*vals_list, {"name": "SRV/0004", "cost": -1}]:
    try:
        check_cost(vals)
    except ValidationError as e:                 # tangkap yang spesifik saja
        _logger.warning("ditolak: %s", e)
print("ValidationError turunan UserError:", issubclass(ValidationError, UserError))
