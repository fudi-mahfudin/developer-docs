# Kasus 0048 (fiktif): nomor sales order per cabang.
# Odoo sudah memilih sequence per company: sale.order.create memanggil
# ir.sequence.with_company(company_id).next_by_code('sale.order'), dan next_by_code mencari sequence dengan code itu
# milik company aktif atau tanpa company (yang milik company didahulukan). Cabang di Odoo 19.0 adalah res.company
# dengan parent_id. Jadi yang dibutuhkan hanya satu ir.sequence per cabang; addon ini membuatnya otomatis dari kode
# cabang supaya tidak ada typo code/company dan cabang baru tidak terlupa.
# Source 19.0: addons/sale/models/sale_order.py (create L1009-L1019), odoo/addons/base/models/ir_sequence.py
# (next_by_code L285-L299, _get_prefix_suffix L214-L245, _next L268-L278), res_company.py (parent_id L51).
# Kode lab belum dijalankan di Odoo.
from odoo import api, fields, models


class ResCompany(models.Model):
    _inherit = 'res.company'

    sinar_doc_code = fields.Char(
        string="Kode cabang (nomor dokumen)",
        help="Dipakai di nomor sales order cabang ini, mis. SBY menghasilkan SO/SBY/2026/0001. Kosong: nomor standar.",
    )

    _sinar_doc_code_unique = models.Constraint(
        'UNIQUE(sinar_doc_code)',
        "Kode cabang sudah dipakai cabang lain.",
    )

    @api.model_create_multi
    def create(self, vals_list):
        companies = super().create(vals_list)
        companies._sinar_sync_sale_sequence()
        return companies

    def write(self, vals):
        res = super().write(vals)
        if 'sinar_doc_code' in vals:
            self._sinar_sync_sale_sequence()
        return res

    def _sinar_sync_sale_sequence(self):
        # sudo: user dengan hak tulis res.company (sudah dicek oleh super) belum tentu punya hak tulis ir.sequence
        # (ACL base: group_user hanya baca). Hanya sequence 'sale.order' milik company ini yang disentuh.
        Sequence = self.env['ir.sequence'].sudo()
        for company in self.filtered('sinar_doc_code'):
            prefix = 'SO/%s/%%(range_year)s/' % company.sinar_doc_code
            sequence = Sequence.search([('code', '=', 'sale.order'), ('company_id', '=', company.id)], limit=1)
            if sequence:
                sequence.prefix = prefix
            else:
                Sequence.create({
                    'name': "Sales Order %s" % company.sinar_doc_code,
                    'code': 'sale.order',
                    'company_id': company.id,
                    'prefix': prefix,
                    'padding': 4,
                    # Subsequence per tahun: nomor kembali ke 0001 setiap Januari, tahun diambil dari tanggal order.
                    'use_date_range': True,
                })
