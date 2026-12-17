# Flag per gudang (lesson 0047). Default False: gudang lain, dan test addon lain yang membuat stok negatif, tidak
# terpengaruh sampai admin menyalakannya.
from odoo import fields, models


class StockWarehouse(models.Model):
    _inherit = 'stock.warehouse'

    sinar_block_negative = fields.Boolean(
        string="Larang stok negatif",
        help="Validasi transfer, penyesuaian, atau scrap yang membuat stok produk di lokasi internal gudang ini "
             "menjadi negatif akan ditolak.",
    )
