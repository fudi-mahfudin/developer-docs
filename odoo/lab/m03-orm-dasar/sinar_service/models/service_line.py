# Baris suku cadang per permintaan servis: sisi Many2one dari One2many line_ids (lesson 0010).
from odoo import fields, models


class ServiceLine(models.Model):
    _name = 'sinar.service.line'
    _description = "Suku Cadang Servis"
    _order = 'request_id, id'

    # Wajib + 'cascade': baris ikut terhapus saat permintaannya dihapus (pola sale.order.line.order_id).
    request_id = fields.Many2one(
        'sinar.service.request', string="Permintaan", required=True, ondelete='cascade', index=True)
    product_id = fields.Many2one('product.product', string="Suku cadang", required=True, ondelete='restrict')
    quantity = fields.Float(string="Jumlah", default=1.0)
    price_unit = fields.Float(string="Harga satuan")
