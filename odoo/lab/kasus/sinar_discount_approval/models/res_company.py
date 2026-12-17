# Batas diskon per perusahaan (multi-company: setiap cabang/perusahaan bisa punya batas sendiri). Lesson 0046.
from odoo import fields, models


class ResCompany(models.Model):
    _inherit = 'res.company'

    sinar_discount_limit = fields.Float(
        string="Batas diskon tanpa approval (%)",
        default=10.0,
        help="Penawaran dengan diskon baris di atas angka ini harus disetujui manajer sales sebelum dikonfirmasi.",
    )
