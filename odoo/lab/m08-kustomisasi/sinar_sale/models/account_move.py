# Lesson 0031: kunci yang ditambahkan _prepare_invoice (sale.order) harus ada sebagai field di account.move,
# kalau tidak create() invoice gagal karena field tidak dikenal. Kode lab belum dijalankan di Odoo.
from odoo import fields, models


class AccountMove(models.Model):
    _inherit = 'account.move'

    sinar_project_name = fields.Char(string="Proyek", readonly=True, copy=False)
