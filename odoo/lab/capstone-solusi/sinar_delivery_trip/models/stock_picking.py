# Kustomisasi Inventory (brief K1, K3, K4).
# Source 19.0: addons/stock/models/stock_picking.py (picking_type_code related L624-L626; _action_done L1293-L1320,
# dipanggil button_validate L1470-L1480; _create_backorder_picking = copy L1619-L1627),
# addons/sale_stock/models/stock.py (stock.picking.sale_id compute store L184-L195).
# Kode lab belum dijalankan di Odoo.
from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError


class StockPicking(models.Model):
    _inherit = 'stock.picking'

    # copy=False: backorder dibuat dengan copy(); sisa barang tidak boleh otomatis ikut trip yang sudah berangkat.
    trip_id = fields.Many2one(
        'sinar.delivery.trip', string="Trip armada", copy=False, index='btree_not_null', check_company=True,
    )
    # Disalin dari sales order (K1). store=True supaya bisa difilter di list dan dipakai di domain.
    sinar_delivery_method = fields.Selection(related='sale_id.sinar_delivery_method', store=True)

    @api.constrains('trip_id')
    def _check_trip_id(self):
        for picking in self.filtered('trip_id'):
            if picking.picking_type_code != 'outgoing' or picking.sinar_delivery_method != 'fleet':
                raise ValidationError(_("Hanya delivery order armada yang bisa dimasukkan ke trip (%s).", picking.name))
            if picking.trip_id.state != 'draft':
                raise ValidationError(_("Trip %s sudah berangkat; buat trip baru.", picking.trip_id.name))
        self.trip_id._check_capacity()

    def _action_done(self):
        # Cek SEBELUM super: kalau ditolak, belum ada stok yang berpindah. _action_done dipakai semua jalur
        # validasi (tombol Validate, wizard backorder), jadi cukup satu titik.
        for picking in self:
            if (picking.picking_type_code == 'outgoing' and picking.sinar_delivery_method == 'fleet'
                    and picking.trip_id.state != 'departed'):
                raise UserError(_(
                    "%s dikirim dengan armada: masukkan ke trip dan berangkatkan tripnya dulu.", picking.name))
        return super()._action_done()
