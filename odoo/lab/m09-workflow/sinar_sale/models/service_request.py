# Lesson 0030: _inherit juga berlaku untuk model addon sendiri. Relasi ke sale.order ditaruh di sinar_sale, bukan
# di sinar_service, supaya sinar_service tidak perlu depends 'sale'. Kode lab belum dijalankan di Odoo.
from odoo import fields, models


class ServiceRequest(models.Model):
    _inherit = 'sinar.service.request'

    # check_company=True: model ini memakai _check_company_auto (m06, lesson 0023), jadi sales order harus milik
    # company yang sama dengan permintaan.
    sale_order_id = fields.Many2one('sale.order', string="Sales order", ondelete='set null', index='btree_not_null',
                                    readonly=True, copy=False, check_company=True)
