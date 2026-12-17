# Lesson 0033: hook sesudah transfer selesai. stock.picking._action_done (addons/stock/models/stock_picking.py 19.0)
# dipanggil button_validate sesudah wizard (backorder, dst.) selesai; ia menjalankan move._action_done, mengisi
# date_done, lalu mengembalikan True. sale_stock meng-override method yang sama dengan pola yang sama.
# Kode lab belum dijalankan di Odoo.
from odoo import fields, models


class StockPicking(models.Model):
    _inherit = 'stock.picking'

    # Diisi saat picking dibuat (stock_move.py, _get_new_picking_values). Char ikut disalin (copy=True bawaan),
    # jadi backorder (_create_backorder_picking = self.copy(...)) membawa nama proyek yang sama.
    sinar_project_name = fields.Char(string="Proyek", readonly=True)

    def _action_done(self):
        res = super()._action_done()
        # SESUDAH super(): move sudah done dan date_done terisi. Hanya pengiriman ke pelanggan; receipt/retur
        # (incoming) dan transfer internal dilewati.
        deliveries = self.filtered(lambda p: p.picking_type_code == 'outgoing' and p.sale_id and p.state == 'done')
        for picking in deliveries:
            # date_done = Datetime UTC; tanggal kirim dihitung di zona waktu user (fields_temporal.py, context_today).
            delivered = fields.Date.context_today(picking, picking.date_done)
            # User gudang tidak punya ACL atas sinar.service.request (m06): baca/tulis dengan sudo(), dibatasi ke
            # pesanan picking ini. Hanya permintaan yang belum punya tanggal: backorder tidak menggeser garansi.
            requests = self.env['sinar.service.request'].sudo().search([
                ('sale_order_id', '=', picking.sale_id.id),
                ('purchase_date', '=', False),
            ])
            # _check_purchase_date (m06) menolak purchase_date sesudah date_request, jadi keduanya ditulis bersama:
            # garansi dan SLA pemasangan sama-sama dihitung dari tanggal kirim.
            requests.write({'purchase_date': delivered, 'date_request': delivered})
        return res
