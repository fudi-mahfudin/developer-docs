# Kustomisasi Sales (brief K1, K6).
# Source 19.0: addons/sale_stock/models/sale_order.py (picking_ids L31, delivery_count L32 + action_view_delivery).
# Kode lab belum dijalankan di Odoo.
from odoo import api, fields, models


class SaleOrder(models.Model):
    _inherit = 'sale.order'

    # Default 'customer' (netral): alur pengiriman yang sudah ada dan test addon lain tidak berubah. Sales memilih
    # 'fleet' secara sadar di penawaran.
    sinar_delivery_method = fields.Selection(
        [('customer', "Diambil/diatur pelanggan"), ('fleet', "Armada CV Sinar Teknik")],
        string="Cara kirim", required=True, default='customer',
    )
    sinar_trip_ids = fields.Many2many('sinar.delivery.trip', compute='_compute_sinar_trip_ids', string="Trip armada")
    sinar_trip_count = fields.Integer(compute='_compute_sinar_trip_ids')

    @api.depends('picking_ids.trip_id')
    def _compute_sinar_trip_ids(self):
        for order in self:
            order.sinar_trip_ids = order.picking_ids.trip_id
            order.sinar_trip_count = len(order.sinar_trip_ids)

    def action_view_sinar_trips(self):
        self.ensure_one()
        return {
            'type': 'ir.actions.act_window',
            'name': "Trip armada",
            'res_model': 'sinar.delivery.trip',
            'view_mode': 'list,form',
            'domain': [('id', 'in', self.sinar_trip_ids.ids)],
        }
