# Kendaraan armada (brief K2). Kendaraan yang dijual diarsipkan (active=False), tidak dihapus, supaya trip lama tetap
# menunjuk kendaraannya. Constraint SQL ditulis sebagai models.Constraint (19.0; _sql_constraints sebelum 18.1).
# Docs 19.0: orm changelog (models.Constraint), field `active` (archiving) di ORM API reference.
# Kode lab belum dijalankan di Odoo.
from odoo import fields, models


class SinarDeliveryVehicle(models.Model):
    _name = 'sinar.delivery.vehicle'
    _description = "Kendaraan armada"
    _order = 'name'

    name = fields.Char(string="Nama", required=True)
    license_plate = fields.Char(string="Nomor polisi", required=True)
    # Satuan sama dengan field weight produk (product.product.weight), yaitu satuan berat default database.
    capacity_kg = fields.Float(string="Kapasitas (kg)", required=True)
    company_id = fields.Many2one(
        'res.company', string="Perusahaan", required=True, index=True,
        default=lambda self: self.env.company,
    )
    active = fields.Boolean(default=True)

    _license_plate_uniq = models.Constraint(
        'UNIQUE(license_plate, company_id)',
        "Nomor polisi ini sudah terdaftar di perusahaan yang sama.",
    )
