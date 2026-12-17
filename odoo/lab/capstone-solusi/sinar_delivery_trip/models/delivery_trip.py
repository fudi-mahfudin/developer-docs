# Trip armada (brief K3-K5): satu kendaraan, satu sopir, satu tanggal, beberapa delivery order.
# Source 19.0: odoo/orm/decorators.py (constrains L92-L126: hanya terpicu kalau field-nya ada di create/write;
# ondelete L130; model_create_multi L357), odoo/addons/base/models/ir_sequence.py (next_by_code),
# addons/stock/models/stock_picking.py (state L574-L586: 'assigned' = Ready), addons/stock/models/stock_move.py
# (product_qty L54-L57, dalam satuan produk), addons/product/models/product_product.py (weight L80).
# Kode lab belum dijalankan di Odoo.
from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError


class SinarDeliveryTrip(models.Model):
    _name = 'sinar.delivery.trip'
    _description = "Trip armada pengiriman"
    _order = 'date desc, id desc'
    _check_company_auto = True

    name = fields.Char(string="Nomor", required=True, readonly=True, copy=False, default=lambda self: _("New"))
    date = fields.Date(string="Tanggal", required=True, default=fields.Date.context_today)
    vehicle_id = fields.Many2one('sinar.delivery.vehicle', string="Kendaraan", required=True, check_company=True)
    # Sopir tidak punya login Odoo: disimpan sebagai kontak, bukan res.users (lihat walkthrough 0051).
    driver_id = fields.Many2one('res.partner', string="Sopir")
    company_id = fields.Many2one(
        'res.company', string="Perusahaan", required=True, index=True,
        default=lambda self: self.env.company,
    )
    # Relasi disimpan di sisi picking (stock.picking.trip_id); di sini hanya kebalikannya.
    picking_ids = fields.One2many('stock.picking', 'trip_id', string="Delivery order")
    state = fields.Selection(
        [('draft', "Draft"), ('departed', "Berangkat"), ('done', "Selesai")],
        string="Status", required=True, default='draft', copy=False,
    )
    total_weight = fields.Float(string="Total berat (kg)", compute='_compute_total_weight')
    capacity_kg = fields.Float(related='vehicle_id.capacity_kg')

    @api.model_create_multi
    def create(self, vals_list):
        for vals in vals_list:
            if vals.get('name', _("New")) == _("New"):
                company = self.env['res.company'].browse(vals.get('company_id')) or self.env.company
                vals['name'] = self.env['ir.sequence'].with_company(company).next_by_code('sinar.delivery.trip') or _("New")
        return super().create(vals_list)

    @api.depends('picking_ids.move_ids.product_qty', 'picking_ids.move_ids.product_id.weight')
    def _compute_total_weight(self):
        for trip in self:
            moves = trip.picking_ids.move_ids.filtered(lambda m: m.state != 'cancel')
            trip.total_weight = sum(m.product_qty * m.product_id.weight for m in moves)

    # Hanya terpicu kalau vehicle_id/picking_ids ditulis lewat trip. Picking yang dimasukkan dari sisi picking
    # (trip_id) memanggil _check_capacity dari constraint-nya sendiri (models/stock_picking.py).
    @api.constrains('vehicle_id', 'picking_ids')
    def _check_capacity(self):
        for trip in self:
            if trip.total_weight > trip.vehicle_id.capacity_kg:
                raise ValidationError(_(
                    "Muatan trip %(trip)s %(weight)s kg melebihi kapasitas %(vehicle)s (%(cap)s kg).",
                    trip=trip.name, weight=trip.total_weight, vehicle=trip.vehicle_id.name,
                    cap=trip.vehicle_id.capacity_kg,
                ))

    @api.ondelete(at_uninstall=False)
    def _unlink_except_not_draft(self):
        if any(trip.state != 'draft' for trip in self):
            raise UserError(_("Hanya trip draft yang boleh dihapus."))

    def action_depart(self):
        for trip in self:
            if trip.state != 'draft':
                raise UserError(_("Trip %s sudah berangkat.", trip.name))
            if not trip.picking_ids:
                raise UserError(_("Trip %s belum berisi delivery order.", trip.name))
            not_ready = trip.picking_ids.filtered(lambda p: p.state != 'assigned')
            if not_ready:
                raise UserError(_(
                    "Delivery order berikut belum siap (Ready): %s", ", ".join(not_ready.mapped('name'))))
        # Berat bisa berubah sesudah picking dimasukkan (jumlah di move diedit): cek ulang sebelum berangkat.
        self._check_capacity()
        self.write({'state': 'departed'})
        return True

    def action_done(self):
        for trip in self:
            if trip.state != 'departed':
                raise UserError(_("Trip %s belum berangkat.", trip.name))
            open_pickings = trip.picking_ids.filtered(lambda p: p.state != 'done')
            if open_pickings:
                raise UserError(_(
                    "Delivery order berikut belum selesai (Done): %s", ", ".join(open_pickings.mapped('name'))))
        self.write({'state': 'done'})
        return True
