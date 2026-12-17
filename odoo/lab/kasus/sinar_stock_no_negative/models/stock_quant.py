# Kasus 0047 (fiktif): larangan stok negatif per gudang lewat constraint di stock.quant.
# Semua jalur yang mengubah stok (transfer, penyesuaian inventaris, scrap, addon lain) berakhir di
# stock.quant._update_available_quantity, yang menulis atau membuat quant. Constraint di sini terpicu oleh write
# atau create itu, apa pun jalurnya. Source 19.0: addons/stock/models/stock_quant.py (_update_available_quantity
# L1046-L1113, warehouse_id L61), stock_move_line.py (_synchronize_quant L743-L763), odoo/orm/models.py
# (_validate_fields menjalankan constraint dalam sudo, L1253-L1268). Kode lab belum dijalankan di Odoo.
from odoo import _, api, models
from odoo.exceptions import ValidationError


class StockQuant(models.Model):
    _inherit = 'stock.quant'

    @api.constrains('quantity', 'location_id')
    def _check_sinar_negative_stock(self):
        for quant in self:
            if (quant.location_id.usage == 'internal'
                    and quant.warehouse_id.sinar_block_negative
                    and quant.product_uom_id.compare(quant.quantity, 0) < 0):
                raise ValidationError(_(
                    "Stok %(product)s di %(location)s akan menjadi %(qty)s. Gudang %(warehouse)s tidak mengizinkan "
                    "stok negatif.",
                    product=quant.product_id.display_name, location=quant.location_id.complete_name,
                    qty=quant.quantity, warehouse=quant.warehouse_id.name,
                ))
