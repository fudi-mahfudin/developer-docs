# Model utama sinar_service (lesson 0009 field dasar, 0010 relasi). Kode lab belum dijalankan di Odoo.
# API: odoo/orm/models.py, odoo/orm/fields*.py, odoo/orm/fields_relational.py (19.0).
from odoo import fields, models


class ServiceRequest(models.Model):
    _name = 'sinar.service.request'          # tabel: sinar_service_request
    _description = "Permintaan Servis"
    _order = 'priority desc, id desc'        # mendesak dulu, lalu yang terbaru
    _rec_name = 'subject'                    # tidak ada field "name"; dipakai untuk display_name

    # --- field dasar (lesson 0009) ---
    subject = fields.Char(string="Keluhan", required=True)
    description = fields.Text(string="Rincian")
    serial_number = fields.Char(string="Nomor seri")
    date_request = fields.Date(string="Tanggal masuk")
    under_warranty = fields.Boolean(string="Garansi")
    cost = fields.Float(string="Biaya", digits=(16, 2))
    priority = fields.Selection(
        [('0', "Normal"), ('1', "Mendesak")], string="Prioritas", default='0')
    state = fields.Selection(
        [('draft', "Baru"), ('progress', "Dikerjakan"), ('done', "Selesai"), ('cancel', "Batal")],
        string="Status", required=True, default='draft')

    # --- relasi (lesson 0010) ---
    # Pelanggan wajib; 'restrict': kontak yang masih punya permintaan servis tidak bisa dihapus.
    partner_id = fields.Many2one('res.partner', string="Pelanggan", required=True, ondelete='restrict')
    # Produk yang diservis (varian). 'restrict' seperti sale.order.line.product_id.
    product_id = fields.Many2one('product.product', string="Produk", ondelete='restrict')
    # Teknisi: opsional, jadi default ondelete = 'set null'.
    user_id = fields.Many2one('res.users', string="Teknisi")
    # Suku cadang yang dipakai; virtual, disimpan sebagai request_id di sinar.service.line.
    line_ids = fields.One2many('sinar.service.line', 'request_id', string="Suku cadang")
    # Label bebas; tabel relasi otomatis sinar_service_request_sinar_service_tag_rel.
    tag_ids = fields.Many2many('sinar.service.tag', string="Label")
