# Extend sale.order (modul 8). Kebutuhan CV Sinar Teknik (fiktif): pesanan yang "perlu pemasangan" wajib punya
# nama proyek; saat dikonfirmasi, otomatis lahir permintaan pemasangan di aplikasi Servis; nama proyek ikut ke invoice.
# Lesson: 0030 field baru lewat _inherit, 0031 override action_confirm / _action_confirm / _prepare_invoice /
# _get_invoice_grouping_keys dengan super().
# Method dan signature dicek ke addons/sale/models/sale_order.py 19.0. Kode lab belum dijalankan di Odoo.
from odoo import _, api, fields, models
from odoo.exceptions import UserError


class SaleOrder(models.Model):
    _inherit = 'sale.order'

    # --- field baru (lesson 0030): kolom baru di tabel sale_order, dibuat saat -u sinar_sale ---
    sinar_needs_installation = fields.Boolean(string="Perlu pemasangan")
    # Char: copy=True bawaan, jadi nama proyek ikut saat quotation diduplikasi (biasanya memang diinginkan).
    sinar_project_name = fields.Char(string="Nama proyek")
    # Sisi balik sale_order_id yang ditambahkan sinar_sale ke sinar.service.request. groups=: sejak m06 hanya grup
    # Servis yang punya ACL atas permintaan servis; tanpa groups=, salesperson kena AccessError saat membuka form.
    sinar_service_request_ids = fields.One2many('sinar.service.request', 'sale_order_id', string="Permintaan pemasangan",
                                                groups='sinar_service.group_sinar_service_technician')
    sinar_service_request_count = fields.Integer(string="Pemasangan", compute='_compute_sinar_service_request_count',
                                                 groups='sinar_service.group_sinar_service_technician')

    @api.depends('sinar_service_request_ids')
    def _compute_sinar_service_request_count(self):
        for order in self:
            order.sinar_service_request_count = len(order.sinar_service_request_ids)

    def action_view_sinar_service_requests(self):
        # Smart button type="object" (pola lesson 0020/0021): kembalikan dict action.
        self.ensure_one()
        return {
            'type': 'ir.actions.act_window',
            'name': _("Permintaan pemasangan"),
            'res_model': 'sinar.service.request',
            'view_mode': 'list,form',
            'domain': [('sale_order_id', '=', self.id)],
        }

    # --- override (lesson 0031) ---
    def action_confirm(self):
        # SEBELUM super(): validasi. Gagal di sini = belum ada yang ditulis (raise membatalkan transaksi).
        for order in self:
            if order.sinar_needs_installation and not order.sinar_project_name:
                raise UserError(_("Pesanan %(order)s perlu pemasangan: isi dulu nama proyeknya.", order=order.name))
        # super() = versi berikutnya di MRO, sampai ke sale: tulis state 'sale', panggil _action_confirm (tempat
        # sale_stock membuat delivery dan sinar_sale membuat permintaan pemasangan). Kembalikan hasilnya apa adanya.
        return super().action_confirm()

    def _action_confirm(self):
        # Hook resmi untuk dokumen tambahan (docstring sale 19.0: "should be extended when the confirmation should
        # generated other documents"). Di sini order sudah 'sale', dan action_confirm sudah membuang
        # default_name/default_user_id dari context, jadi create() di bawah tidak ikut menerima default itu.
        res = super()._action_confirm()
        self._sinar_create_installation_requests()
        return res

    def _sinar_create_installation_requests(self):
        # Privat (awalan _ dan prefiks addon): tidak bisa dipanggil lewat RPC dan tidak bentrok dengan addon lain.
        # Lewati pesanan yang sudah punya permintaan (konfirmasi ulang setelah dibatalkan lalu dijadikan draft).
        # sudo() karena field itu ber-groups (Field.__get__ melewati cek field groups kalau env.su).
        todo = self.filtered(lambda o: o.sinar_needs_installation and not o.sudo().sinar_service_request_ids)
        vals_list = []
        for order in todo:
            months = order.order_line.product_id.mapped('sinar_warranty_months')
            vals_list.append({
                'subject': _("Pemasangan %(project)s", project=order.sinar_project_name),
                'partner_id': order.partner_shipping_id.id,
                'sale_order_id': order.id,
                # sudo() melewati rule multi-company, jadi company diisi eksplisit dari pesanan (lesson 0024).
                'company_id': order.company_id.id,
                'warranty_months': max(months) if months else 12,
            })
        # Salesperson tidak punya ACL create atas sinar.service.request (hanya grup Servis): buat dengan sudo(),
        # sesempit mungkin, nilai diambil dari pesanan yang memang sedang ia konfirmasi.
        return self.env['sinar.service.request'].sudo().create(vals_list)

    def _prepare_invoice(self):
        # Docstring sale 19.0: "may be overridden ... making sure to call super()". Ubah dict dari super(), jangan
        # susun ulang: addon lain (pembayaran, fiscal position, ...) juga menambah kuncinya di sini.
        vals = super()._prepare_invoice()
        # '' (bukan False) untuk pesanan tanpa proyek: kunci ini juga grouping key, dan _create_invoices mengurutkan
        # daftar nilai grouping key; Python tidak bisa membandingkan False dengan str (TypeError).
        vals['sinar_project_name'] = self.sinar_project_name or ''
        return vals

    def _get_invoice_grouping_keys(self):
        # _create_invoices (grouped=False) menggabungkan pesanan dengan kunci sama ke satu invoice dan hanya
        # menggabungkan ref/invoice_origin/payment_reference; kunci lain diambil dari pesanan pertama. Dengan kunci
        # ini, pesanan beda proyek tidak pernah digabung ke satu invoice.
        return super()._get_invoice_grouping_keys() + ['sinar_project_name']
