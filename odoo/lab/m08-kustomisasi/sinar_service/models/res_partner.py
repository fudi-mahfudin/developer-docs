# Extend model standar res.partner (lesson 0021): daftar permintaan servis per pelanggan untuk tab "Servis" dan
# smart button di form kontak. _inherit tanpa _name = menambah ke model yang sama (dibahas lengkap di modul
# Kustomisasi app standar, 0030). Pola: addons/sale/models/res_partner.py 19.0. Kode lab belum dijalankan di Odoo.
# Modul 6 (lesson 0024): kedua field diberi groups= Teknisi. Sejak m06 hanya grup Servis yang punya ACL atas
# sinar.service.request; tanpa groups=, user internal lain (mis. staf Sales) akan kena AccessError saat membuka
# form kontak, karena form membaca kedua field ini. Dengan groups=, field dihapus dari view bagi mereka.
from odoo import fields, models


class ResPartner(models.Model):
    _inherit = 'res.partner'

    # Sisi balik partner_id di sinar.service.request; One2many tidak membuat kolom.
    service_request_ids = fields.One2many('sinar.service.request', 'partner_id', string="Permintaan servis",
                                          groups='sinar_service.group_sinar_service_technician')
    # Tidak disimpan: dihitung saat form dibuka, untuk angka di smart button.
    service_request_count = fields.Integer(string="Servis", compute='_compute_service_request_count',
                                           groups='sinar_service.group_sinar_service_technician')

    def _compute_service_request_count(self):
        # Satu query untuk semua partner di self (_read_group, lesson 0012), bukan len() per record.
        # Compute tak tersimpan jalan sebagai user (compute_sudo=False): _read_group menerapkan record rule,
        # jadi teknisi melihat jumlah tugasnya sendiri untuk pelanggan itu (lesson 0023).
        counts = dict(self.env['sinar.service.request']._read_group(
            [('partner_id', 'in', self.ids)], ['partner_id'], ['__count']))
        for partner in self:
            partner.service_request_count = counts.get(partner, 0)

    def action_view_service_requests(self):
        # Tombol type="object" boleh mengembalikan action (dict) yang lalu dijalankan web client (docs Actions).
        self.ensure_one()
        return {
            'type': 'ir.actions.act_window',
            'name': "Permintaan servis",
            'res_model': 'sinar.service.request',
            'view_mode': 'list,form',
            'domain': [('partner_id', '=', self.id)],
            'context': {'default_partner_id': self.id},
        }
