# Label permintaan servis (mis. "Pompa", "Panel"), dipakai lewat Many2many tag_ids (lesson 0010).
from odoo import fields, models


class ServiceTag(models.Model):
    _name = 'sinar.service.tag'
    _description = "Label Servis"
    _order = 'name'

    name = fields.Char(string="Nama", required=True)   # ada field name: _rec_name tidak perlu ditulis
    color = fields.Integer(string="Warna")
