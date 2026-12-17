# Model utama sinar_service. Snapshot akhir modul 6 (Security). Kode lab belum dijalankan di Odoo.
# Lesson: 0009 field dasar, 0010 relasi, 0013 compute, 0014 default + onchange, 0015 constraint, 0016 override CRUD,
# 0019 group_expand untuk kolom kanban, 0020 method tombol status (action_*), 0023 multi-company
# (company_id, _check_company_auto, check_company), 0024 field groups dan cek akses sebelum sudo().
# API: odoo/orm/models.py, fields.py, fields_relational.py, fields_selection.py, decorators.py, table_objects.py,
# odoo/exceptions.py (19.0).
from odoo import _, api, fields, models
from odoo.exceptions import AccessError, UserError, ValidationError
from odoo.fields import Domain

OPEN_STATES = ('draft', 'progress')
NEW_NAME = "Baru"   # penanda "belum bernomor"; diganti di create() (lesson 0016)


class ServiceRequest(models.Model):
    _name = 'sinar.service.request'          # tabel: sinar_service_request
    _description = "Permintaan Servis"
    _order = 'priority desc, id desc'        # mendesak dulu, lalu yang terbaru
    _rec_name = 'subject'                    # label record tetap keluhan; nomor ada di field name
    # Multi-company (lesson 0023): create/write memanggil _check_company() untuk field check_company=True.
    _check_company_auto = True

    # --- field dasar (lesson 0009) ---
    # Nomor urut sementara (lesson 0016): diisi create(); ir.sequence menggantikannya di modul Workflow.
    name = fields.Char(string="Nomor", readonly=True, copy=False, default=NEW_NAME)
    subject = fields.Char(string="Keluhan", required=True)
    description = fields.Text(string="Rincian")
    serial_number = fields.Char(string="Nomor seri")
    # Default fungsi (lesson 0014): dipanggil dengan record, tanggal "hari ini" di zona waktu user.
    date_request = fields.Date(string="Tanggal masuk", default=fields.Date.context_today)
    priority = fields.Selection(
        [('0', "Normal"), ('1', "Mendesak")], string="Prioritas", default='0')
    state = fields.Selection(
        [('draft', "Baru"), ('progress', "Dikerjakan"), ('done', "Selesai"), ('cancel', "Batal")],
        string="Status", required=True, default='draft',
        # Kanban dikelompokkan per status (lesson 0019): group_expand=True menampilkan semua kolom status,
        # juga yang belum punya record (fields.py / fields_selection.py 19.0).
        group_expand=True)

    # --- relasi (lesson 0010) ---
    # check_company=True (lesson 0023): record tujuan harus milik company yang sama atau tanpa company.
    partner_id = fields.Many2one('res.partner', string="Pelanggan", required=True, ondelete='restrict',
                                 check_company=True)
    product_id = fields.Many2one('product.product', string="Produk", ondelete='restrict', check_company=True)
    # Untuk res.users, "company yang sama" berarti company record ada di company_ids user (res_users.py 19.0).
    user_id = fields.Many2one('res.users', string="Teknisi", check_company=True)
    line_ids = fields.One2many('sinar.service.line', 'request_id', string="Suku cadang")
    tag_ids = fields.Many2many('sinar.service.tag', string="Label")

    # --- multi-company (lesson 0023) ---
    # Default berupa fungsi: dievaluasi per record, company aktif user saat membuat. Juga dipakai _init_column
    # untuk mengisi baris lama saat -u menambah kolom wajib ini.
    company_id = fields.Many2one('res.company', string="Company", required=True, index=True,
                                 default=lambda self: self.env.company)

    # --- field groups (lesson 0024): keamanan di server, bukan sekadar disembunyikan di view ---
    # User di luar grup tidak bisa membaca/menulis field ini lewat ORM atau RPC (AccessError) dan field
    # dihapus dari view serta fields_get.
    manager_note = fields.Text(string="Catatan manajer", groups='sinar_service.group_sinar_service_manager')

    # --- biaya (lesson 0013): compute tersimpan berantai baris → suku cadang → total ---
    labor_cost = fields.Float(string="Biaya jasa", digits=(16, 2))
    parts_cost = fields.Float(string="Biaya suku cadang", digits=(16, 2),
                              compute='_compute_parts_cost', store=True)
    cost = fields.Float(string="Biaya", digits=(16, 2), compute='_compute_cost', store=True)

    # --- tenggat (lesson 0013): compute + inverse, lalu compute tak tersimpan yang bisa dicari ---
    sla_days = fields.Integer(string="SLA (hari)", default=3)
    date_deadline = fields.Date(string="Tenggat", compute='_compute_date_deadline',
                                inverse='_inverse_date_deadline', store=True)
    is_overdue = fields.Boolean(string="Terlambat", compute='_compute_is_overdue', search='_search_is_overdue')

    # --- garansi (lesson 0014): compute yang boleh diubah user menggantikan onchange ---
    purchase_date = fields.Date(string="Tanggal beli")
    warranty_months = fields.Integer(string="Masa garansi (bulan)", default=12)
    warranty_end = fields.Date(string="Garansi sampai", compute='_compute_warranty_end', store=True)
    under_warranty = fields.Boolean(string="Garansi", compute='_compute_under_warranty',
                                    store=True, readonly=False)

    # --- constraint SQL (lesson 0015): nama atribut wajib diawali "_" ---
    _labor_cost_positive = models.Constraint(
        'CHECK(labor_cost >= 0)',
        "Biaya jasa tidak boleh negatif.",
    )
    # Satu unit (produk + nomor seri) hanya boleh punya satu permintaan terbuka. NULL tidak bentrok di PostgreSQL.
    _serial_open_uniq = models.UniqueIndex(
        "(product_id, serial_number) WHERE state IN ('draft', 'progress')",
        "Unit dengan nomor seri ini masih punya permintaan servis yang terbuka.",
    )

    # === compute (lesson 0013) ===
    @api.depends('line_ids.price_subtotal')
    def _compute_parts_cost(self):
        for rec in self:
            rec.parts_cost = sum(rec.line_ids.mapped('price_subtotal'))

    @api.depends('parts_cost', 'labor_cost', 'under_warranty')
    def _compute_cost(self):
        for rec in self:
            rec.cost = 0.0 if rec.under_warranty else rec.parts_cost + rec.labor_cost

    @api.depends('date_request', 'sla_days')
    def _compute_date_deadline(self):
        for rec in self:
            rec.date_deadline = rec.date_request and fields.Date.add(rec.date_request, days=rec.sla_days)

    def _inverse_date_deadline(self):
        # Dipanggil saat date_deadline ditulis: kembalikan ke dependensinya.
        for rec in self:
            if rec.date_request and rec.date_deadline:
                rec.sla_days = (rec.date_deadline - rec.date_request).days

    @api.depends('state', 'date_deadline')
    def _compute_is_overdue(self):
        today = fields.Date.context_today(self)
        for rec in self:
            rec.is_overdue = bool(rec.state in OPEN_STATES and rec.date_deadline and rec.date_deadline < today)

    def _search_is_overdue(self, operator, value):
        # 19.0: kondisi Boolean sudah dinormalkan ke operator 'in'/'not in' dengan value [True].
        # 'not in' → NotImplemented: ORM mencoba operator positif lalu menegasikannya.
        if operator != 'in':
            return NotImplemented
        today = fields.Date.context_today(self)
        return Domain('state', 'in', OPEN_STATES) & Domain('date_deadline', '<', today)

    # === default, onchange vs compute (lesson 0014) ===
    @api.depends('purchase_date', 'warranty_months')
    def _compute_warranty_end(self):
        for rec in self:
            rec.warranty_end = rec.purchase_date and fields.Date.add(rec.purchase_date, months=rec.warranty_months)

    @api.depends('warranty_end', 'date_request')
    def _compute_under_warranty(self):
        # readonly=False: user boleh mencentang manual (mis. garansi goodwill); nilainya dihitung ulang
        # hanya kalau warranty_end atau date_request berubah.
        for rec in self:
            rec.under_warranty = bool(rec.warranty_end and rec.date_request and rec.date_request <= rec.warranty_end)

    @api.onchange('purchase_date')
    def _onchange_purchase_date(self):
        # Hanya di form (UI): peringatan lunak. Aturan kerasnya ada di _check_purchase_date.
        if self.purchase_date and self.purchase_date > fields.Date.context_today(self):
            return {'warning': {
                'title': _("Cek tanggal beli"),
                'message': _("Tanggal beli ada di masa depan. Periksa nota pembelian pelanggan."),
            }}

    # === constraint Python + error (lesson 0015) ===
    @api.constrains('purchase_date', 'date_request')
    def _check_purchase_date(self):
        for rec in self:
            if rec.purchase_date and rec.date_request and rec.purchase_date > rec.date_request:
                raise ValidationError(_("Tanggal beli tidak boleh sesudah tanggal masuk servis."))

    # === tombol status (lesson 0020, keamanan: lesson 0024) ===
    # Method publik (tanpa awalan "_") bisa dipanggil lewat RPC dengan id record apa pun, bukan hanya dari
    # tombol yang terlihat. Teknisi hanya punya ACL baca (1,0,0,0) atas model ini, jadi perubahan status
    # ditulis dengan sudo(), dan SEBELUM itu akses user diperiksa eksplisit.
    def _check_can_act(self):
        # Privat (awalan "_"): tidak bisa dipanggil lewat RPC (odoo/service/model.py get_public_method).
        # check_access('read') = ACL + record rule: teknisi lolos hanya untuk tugasnya sendiri; manajer
        # lolos untuk semua record company aktif. Gagal → AccessError, transaksi dibatalkan.
        self.check_access('read')

    def action_start(self):
        self._check_can_act()
        for rec in self:
            if rec.state != 'draft':
                raise UserError(_("Hanya permintaan berstatus Baru yang bisa mulai dikerjakan."))
        self.sudo().write({'state': 'progress'})
        return True

    def action_done(self):
        self._check_can_act()
        # Aturan proses, bukan invarian data: UserError saat tombol/aksi tidak masuk akal.
        for rec in self:
            if not rec.user_id:
                raise UserError(_("Permintaan %(subject)s belum punya teknisi.", subject=rec.subject))
        self.sudo().write({'state': 'done'})
        return True

    def action_cancel(self):
        # groups= pada tombol hanya menyembunyikannya; pemeriksaan sesungguhnya di sini.
        if not self.env.user.has_group('sinar_service.group_sinar_service_manager'):
            raise AccessError(_("Hanya Manajer Servis yang boleh membatalkan permintaan."))
        if any(rec.state == 'done' for rec in self):
            raise UserError(_("Permintaan yang sudah selesai tidak bisa dibatalkan."))
        self.write({'state': 'cancel'})
        return True

    def action_draft(self):
        # Buka lagi permintaan yang dibatalkan. Manajer punya ACL write, jadi tanpa sudo().
        if not self.env.user.has_group('sinar_service.group_sinar_service_manager'):
            raise AccessError(_("Hanya Manajer Servis yang boleh membuka lagi permintaan."))
        self.filtered(lambda rec: rec.state == 'cancel').write({'state': 'draft'})
        return True

    # === override CRUD (lesson 0016) ===
    @api.model_create_multi
    def create(self, vals_list):
        for vals in vals_list:                          # sebelum super(): ubah dict nilai
            if vals.get('serial_number'):
                vals['serial_number'] = vals['serial_number'].strip().upper()
        records = super().create(vals_list)
        for rec in records:                             # sesudah super(): record sudah punya id
            if rec.name == NEW_NAME:
                rec.name = "SRV/%05d" % rec.id          # sementara: unik karena id unik, tapi bisa melompat
        return records

    def write(self, vals):
        if vals.get('serial_number'):
            vals = dict(vals, serial_number=vals['serial_number'].strip().upper())
        if 'partner_id' in vals and any(rec.state == 'done' for rec in self):
            raise UserError(_("Pelanggan pada permintaan yang sudah selesai tidak bisa diganti."))
        return super().write(vals)

    @api.ondelete(at_uninstall=False)
    def _unlink_except_done(self):
        # Lebih aman daripada override unlink(): tidak ikut jalan saat addon di-uninstall.
        if any(rec.state == 'done' for rec in self):
            raise UserError(_("Permintaan yang sudah selesai tidak bisa dihapus. Batalkan saja."))
