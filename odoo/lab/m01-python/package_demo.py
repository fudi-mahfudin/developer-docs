"""Lesson 0004: package, __init__.py, dan relative import, dengan susunan folder seperti addon.

sinar_demo/ disusun seperti addon Odoo: __init__.py di akar mengimpor subpaket models,
dan models/__init__.py mengimpor modul-modulnya dengan relative import.
Tanpa Odoo; jalankan dari folder ini dengan: python3 package_demo.py
"""
import logging
import sys

logging.basicConfig(stream=sys.stdout, level=logging.INFO, format="%(levelname)s %(name)s: %(message)s")

import sinar_demo  # noqa: E402  (setelah basicConfig supaya log saat import ikut tampil)

print("paket:", sinar_demo.__name__)
print("subpaket:", sinar_demo.models.__name__)
print("kelas:", sinar_demo.models.service_request.ServiceRequest.__qualname__)
print("terdaftar:", sinar_demo.models.REGISTRY)
