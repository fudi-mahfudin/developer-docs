# Kasus 0049 (fiktif): nomor kontrak wajib di invoice pelanggan kontrak, dan tercetak di PDF.
# Wajib diperiksa saat POSTING (_post), bukan saat simpan: draft boleh belum lengkap, seperti field standar yang
# hanya wajib saat posting (docstring _post). Source 19.0: addons/account/models/account_move.py (_post L5616,
# is_sale_document L6646, _reverse_moves L5536). Kode lab belum dijalankan di Odoo.
from odoo import _, fields, models
from odoo.exceptions import UserError


class AccountMove(models.Model):
    _inherit = 'account.move'

    # copy default (True): credit note dari _reverse_moves (copy_data) membawa nomor kontrak yang sama.
    sinar_contract_ref = fields.Char(string="No. kontrak", tracking=True)
    sinar_contract_required = fields.Boolean(related='commercial_partner_id.sinar_contract_required')

    def _post(self, soft=True):
        missing = self.filtered(lambda m: m.is_sale_document() and m.sinar_contract_required
                                and not m.sinar_contract_ref)
        if missing:
            raise UserError(_(
                "Isi No. kontrak sebelum memposting: %s",
                ", ".join(missing.mapped(lambda m: m.partner_id.display_name)),
            ))
        return super()._post(soft)
