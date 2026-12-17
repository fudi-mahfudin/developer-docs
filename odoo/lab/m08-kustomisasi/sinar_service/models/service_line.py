# Baris suku cadang per permintaan servis: sisi Many2one dari One2many line_ids (lesson 0010),
# plus subtotal tersimpan (lesson 0013) dan company untuk record rule multi-company (lesson 0023).
# Kode lab belum dijalankan di Odoo.
from odoo import api, fields, models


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
    # Related tersimpan (pola sale.order.line.company_id): rule multi-company baris memakai kolom ini.
    # Related dihitung sebagai superuser secara default, jadi teknisi tetap bisa membuat baris.
    company_id = fields.Many2one(related='request_id.company_id', store=True, index=True)

    # --- compute (lesson 0013) ---
    # store=True: disimpan di kolom, bisa dicari dan dikelompokkan; dihitung ulang saat quantity/price_unit berubah.
    price_subtotal = fields.Float(string="Subtotal", compute='_compute_price_subtotal', store=True)

    @api.depends('quantity', 'price_unit')
    def _compute_price_subtotal(self):
        for line in self:
            line.price_subtotal = line.quantity * line.price_unit
