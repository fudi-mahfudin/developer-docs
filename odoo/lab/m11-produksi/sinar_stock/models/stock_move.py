# Lesson 0033: method "prepare" = method yang mengembalikan dict nilai untuk create(). stock.move
# _get_new_picking_values (addons/stock/models/stock_move.py 19.0) menyusun nilai picking baru untuk sekelompok move;
# _assign_picking memanggilnya lalu Picking.create(...). Kode lab belum dijalankan di Odoo.
from odoo import models


class StockMove(models.Model):
    _inherit = 'stock.move'

    def _get_new_picking_values(self):
        vals = super()._get_new_picking_values()
        # self = move yang akan masuk satu picking. sale_line_id ditambahkan sale_stock ke stock.move.
        orders = self.sale_line_id.order_id
        # Satu pesanan dengan nama proyek → salin. Lebih dari satu pesanan (jarang) → biarkan kosong.
        if len(orders) == 1 and orders.sinar_project_name:
            vals['sinar_project_name'] = orders.sinar_project_name
        return vals
