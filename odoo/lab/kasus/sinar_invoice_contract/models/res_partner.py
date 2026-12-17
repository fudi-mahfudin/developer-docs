# Penanda per pelanggan (lesson 0049): hanya pelanggan kontrak yang wajib nomor kontrak di invoice.
from odoo import fields, models


class ResPartner(models.Model):
    _inherit = 'res.partner'

    sinar_contract_required = fields.Boolean(
        string="Wajib nomor kontrak di invoice",
        help="Invoice dan credit note untuk pelanggan ini tidak bisa diposting tanpa nomor kontrak.",
    )
