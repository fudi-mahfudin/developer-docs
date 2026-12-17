# Kasus 0046 (fiktif): diskon baris di atas batas perusahaan butuh approval manajer sales.
# Desain (lihat lesson): status approval = compute tersimpan dari diskon tertinggi vs batas vs diskon yang disetujui;
# konfirmasi diblokir lewat hook _confirmation_error_message (dipanggil action_confirm untuk SEMUA jalur: tombol,
# portal/_validate_order, RPC), bukan dengan menambah state baru di sale.order.
# Source 19.0: addons/sale/models/sale_order.py (action_confirm L1181-L1211, _confirmation_error_message L1218-L1231),
# addons/mail/models/mail_activity_mixin.py (activity_schedule L373, activity_feedback L475),
# odoo/addons/base/models/res_users.py (has_group L1082). Kode lab belum dijalankan di Odoo.
from odoo import _, api, fields, models
from odoo.exceptions import AccessError, UserError

APPROVAL_FIELDS = ('sinar_approved_by_id', 'sinar_approved_discount')


class SaleOrder(models.Model):
    _inherit = 'sale.order'

    sinar_max_discount = fields.Float(
        string="Diskon tertinggi (%)", compute='_compute_sinar_discount_state', store=True)
    sinar_discount_state = fields.Selection(
        [('not_needed', "Tidak perlu approval"), ('to_approve', "Menunggu approval"), ('approved', "Disetujui")],
        string="Approval diskon", compute='_compute_sinar_discount_state', store=True, tracking=True)
    # Diskon tertinggi saat disetujui: kalau sales menaikkan diskon sesudahnya, status kembali 'to_approve'.
    sinar_approved_discount = fields.Float(string="Diskon disetujui (%)", readonly=True, copy=False)
    sinar_approved_by_id = fields.Many2one(
        'res.users', string="Disetujui oleh", readonly=True, copy=False, tracking=True)

    @api.depends('order_line.discount', 'company_id.sinar_discount_limit',
                 'sinar_approved_discount', 'sinar_approved_by_id')
    def _compute_sinar_discount_state(self):
        for order in self:
            max_discount = max(order.order_line.mapped('discount'), default=0.0)
            order.sinar_max_discount = max_discount
            if max_discount <= order.company_id.sinar_discount_limit:
                order.sinar_discount_state = 'not_needed'
            elif order.sinar_approved_by_id and max_discount <= order.sinar_approved_discount:
                order.sinar_discount_state = 'approved'
            else:
                order.sinar_discount_state = 'to_approve'

    def _confirmation_error_message(self):
        # Hook bawaan: action_confirm menaikkan UserError dengan pesan ini sebelum menulis apa pun.
        error = super()._confirmation_error_message()
        if not error and self.sinar_discount_state == 'to_approve':
            return _(
                "Diskon %(discount)s%% di atas batas %(limit)s%%. Minta approval manajer sales sebelum konfirmasi.",
                discount=self.sinar_max_discount, limit=self.company_id.sinar_discount_limit,
            )
        return error

    def write(self, vals):
        # readonly di view tidak melindungi RPC: hanya manajer (lewat action_sinar_approve_discount) atau kode sudo
        # yang boleh menulis field approval.
        if (any(f in vals for f in APPROVAL_FIELDS) and not self.env.su
                and not self.env.user.has_group('sales_team.group_sale_manager')):
            raise AccessError(_("Hanya manajer sales yang boleh mengubah approval diskon."))
        return super().write(vals)

    def action_sinar_request_approval(self):
        for order in self.filtered(lambda o: o.sinar_discount_state == 'to_approve'):
            manager = order.team_id.user_id
            if not manager:
                raise UserError(_("Tim sales %s belum punya Team Leader yang bisa menyetujui diskon.",
                                  order.team_id.display_name or "-"))
            order.activity_schedule(
                'sinar_discount_approval.mail_activity_type_discount_approval',
                user_id=manager.id,
                note=_("Diskon tertinggi %s%% (batas %s%%).",
                       order.sinar_max_discount, order.company_id.sinar_discount_limit),
            )
        return True

    def action_sinar_approve_discount(self):
        # Pemeriksaan di server: groups= di tombol hanya menyembunyikan tombol (lesson 0024).
        if not self.env.user.has_group('sales_team.group_sale_manager'):
            raise AccessError(_("Hanya manajer sales yang boleh menyetujui diskon."))
        for order in self:
            order.write({
                'sinar_approved_by_id': self.env.uid,
                'sinar_approved_discount': order.sinar_max_discount,
            })
        self.activity_feedback(['sinar_discount_approval.mail_activity_type_discount_approval'],
                               feedback=_("Diskon disetujui"))
        return True
