# Lesson 0030: _inherit tanpa _name menambah kolom ke tabel product_template.
# Field ditaruh di product.template, bukan product.product: product.product mendelegasikan field template lewat
# _inherits = {'product.template': 'product_tmpl_id'} (addons/product/models/product_product.py 19.0), jadi
# variant.sinar_warranty_months juga terbaca, dan semua varian satu produk berbagi nilai yang sama.
# Kode lab belum dijalankan di Odoo.
from odoo import fields, models


class ProductTemplate(models.Model):
    _inherit = 'product.template'

    sinar_warranty_months = fields.Integer(
        string="Garansi pemasangan (bulan)", default=12,
        help="Masa garansi yang dipakai permintaan pemasangan dari sales order.")
