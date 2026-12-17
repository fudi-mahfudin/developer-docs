# Wizard "tutup servis" (lesson 0035). Kode lab belum dijalankan di Odoo.
# TransientModel: record disimpan di tabel biasa, lalu dihapus otomatis oleh autovacuum (_transient_vacuum,
# default transient_age_limit 1 jam). ACL tetap wajib (security/ir.model.access.csv).
# API: odoo/orm/models_transient.py, fields_relational.py, odoo/addons/base/models/ir_actions.py (19.0).
# Pola: addons/sale/wizard/sale_make_invoice_advance.py (sale.advance.payment.inv) 19.0.
from odoo import _, fields, models
from odoo.exceptions import UserError


class ServiceCloseWizard(models.TransientModel):
    _name = 'sinar.service.close.wizard'
    _description = "Wizard Tutup Servis"

    # Many2many dari wizard ke model biasa diizinkan (Many2one dari Model ke TransientModel yang dilarang).
    # Tombol type="action" dan menu Action di list mengirim id record terpilih lewat context active_ids.
    # active_model dicek: id dari model lain (mis. wizard dibuka dari sales order) bukan id permintaan servis.
    request_ids = fields.Many2many(
        'sinar.service.request', string="Permintaan",
        default=lambda self: self.env.context.get('active_ids')
        if self.env.context.get('active_model') == 'sinar.service.request' else False)
    resolution = fields.Text(string="Hasil pekerjaan", required=True)
    date_closed = fields.Date(string="Tanggal selesai", required=True, default=fields.Date.context_today)

    def action_close(self):
        # Method publik (tombol type="object" di footer). Satu wizard = satu record.
        self.ensure_one()
        if not self.request_ids:
            raise UserError(_("Pilih minimal satu permintaan servis."))
        not_open = self.request_ids.filtered(lambda r: r.state != 'progress')
        if not_open:
            raise UserError(_("Hanya permintaan berstatus Dikerjakan yang bisa ditutup: %(names)s",
                              names=", ".join(not_open.mapped('name'))))
        # Logika bisnis tetap di model permintaan; wizard hanya mengumpulkan input.
        self.request_ids._close_with_resolution(self.resolution, self.date_closed)
        # Tutup dialog. Mengembalikan action lain (dict act_window) juga boleh.
        return {'type': 'ir.actions.act_window_close'}
