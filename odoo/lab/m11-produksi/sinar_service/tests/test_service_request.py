# Test logic modul 4 (compute, inverse, constraint, override create, ondelete) + report (0039) + N+1 (0041)
# + closed_by_id (0044).
# Lesson 0040. DITULIS, TIDAK DIJALANKAN oleh penulis materi: API dicek ke source 19.0 (odoo/tests/common.py,
# odoo/tests/form.py, odoo/addons/base/models/ir_actions_report.py). Kalau hasil di mesin Anda berbeda, source yang benar.
# Jalankan: docker compose run --rm odoo -- -d sinar_test -i sinar_service --test-tags /sinar_service --stop-after-init
# Tanpa @tagged: kelas turunan TransactionCase otomatis bertag 'standard' dan 'at_install' (dijalankan tepat sesudah
# sinar_service dipasang, sebelum addon lain).
from psycopg2 import IntegrityError

from odoo import fields
from odoo.exceptions import UserError, ValidationError
from odoo.fields import Command
from odoo.tests import Form, TransactionCase
from odoo.tools import mute_logger


class TestServiceRequest(TransactionCase):
    # TransactionCase: setUpClass sekali per kelas; setiap method test berjalan di savepoint yang di-rollback,
    # jadi record yang dibuat satu test tidak terlihat di test lain. env = superuser (api.SUPERUSER_ID).

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        # Data sendiri, bukan data demo: database test di 19.0 dibuat tanpa demo kecuali --with-demo.
        cls.partner = cls.env['res.partner'].create({'name': "PT Uji Servis"})
        cls.genset = cls.env['product.product'].create({'name': "Genset Uji 5 kVA"})
        cls.spark_plug = cls.env['product.product'].create({'name': "Busi Uji"})
        cls.Request = cls.env['sinar.service.request']

    def _request(self, **vals):
        return self.Request.create({
            'subject': "Genset tidak menyala",
            'partner_id': self.partner.id,
            'product_id': self.genset.id,
            'date_request': '2026-03-02',
            **vals,
        })

    # --- compute tersimpan (lesson 0013) ---
    def test_cost_is_parts_plus_labor_outside_warranty(self):
        req = self._request(labor_cost=150000, line_ids=[
            Command.create({'product_id': self.spark_plug.id, 'quantity': 2, 'price_unit': 25000}),
        ])
        self.assertEqual(req.parts_cost, 50000)
        self.assertEqual(req.cost, 200000)

    def test_cost_is_zero_under_warranty(self):
        req = self._request(labor_cost=150000)
        req.under_warranty = True          # compute readonly=False: boleh dicentang manual
        self.assertEqual(req.cost, 0.0)

    # --- compute + inverse (lesson 0013) ---
    def test_deadline_follows_sla_and_inverse_updates_sla_days(self):
        req = self._request(sla_days=3)
        self.assertEqual(req.date_deadline, fields.Date.to_date('2026-03-05'))
        req.date_deadline = '2026-03-12'
        self.assertEqual(req.sla_days, 10)

    # --- compute garansi (lesson 0014) ---
    def test_warranty_covers_requests_until_the_end_date(self):
        req = self._request(purchase_date='2025-03-02', warranty_months=12)
        self.assertEqual(req.warranty_end, fields.Date.to_date('2026-03-02'))
        self.assertTrue(req.under_warranty)
        req.date_request = '2026-03-03'
        self.assertFalse(req.under_warranty)

    # --- constraint (lesson 0015) ---
    def test_purchase_date_after_request_date_is_rejected(self):
        with self.assertRaises(ValidationError):
            self._request(purchase_date='2026-03-10')

    def test_negative_labor_cost_is_rejected_by_the_database(self):
        # models.Constraint = CHECK di PostgreSQL: pelanggarannya IntegrityError dari psycopg2, bukan ValidationError.
        # mute_logger meredam log "bad query" dari odoo.sql_db. assertRaises membungkus savepoint sendiri.
        with mute_logger('odoo.sql_db'), self.assertRaises(IntegrityError):
            self._request(labor_cost=-1)

    # --- override create + ir.sequence (lesson 0016, 0036) ---
    def test_create_normalizes_serial_and_takes_a_sequence_number(self):
        req = self._request(serial_number="  gs-2026-0042 ")
        self.assertEqual(req.serial_number, "GS-2026-0042")
        self.assertRegex(req.name, r'^SRV/\d{4}/\d{5}$')

    # --- @api.ondelete (lesson 0016) ---
    def test_done_request_cannot_be_deleted(self):
        req = self._request(state='done')
        with self.assertRaises(UserError):
            req.unlink()

    # --- closed_by_id (lesson 0044): diisi saat selesai; data lama diisi migration script, bukan oleh test ini ---
    def test_done_sets_closed_by_to_the_current_user(self):
        req = self._request(user_id=self.env.user.id, state='progress')
        self.assertFalse(req.closed_by_id)
        req.action_done()
        self.assertEqual(req.closed_by_id, self.env.user)

    # --- Form: perilaku form view di server (onchange, required dari view, sub-form One2many) ---
    def test_form_purchase_date_marks_warranty_and_requires_serial(self):
        form = Form(self.env['sinar.service.request'])
        form.subject = "Genset bunyi kasar"
        form.partner_id = self.partner
        form.product_id = self.genset
        form.purchase_date = fields.Date.subtract(fields.Date.context_today(self.Request), months=2)
        self.assertTrue(form.under_warranty)        # dihitung lewat onchange, seperti di browser
        with self.assertRaises(AssertionError):     # view: serial_number required="under_warranty"
            form.save()
        form.serial_number = "gs-7788"
        with form.line_ids.new() as line:
            line.product_id = self.spark_plug
            line.quantity = 2
            line.price_unit = 25000
        self.assertEqual(form.parts_cost, 50000)
        req = form.save()
        self.assertEqual(req.serial_number, "GS-7788")
        self.assertEqual(req.cost, 0.0)

    # --- report (lesson 0039): di mode test, PDF diganti HTML (tanpa wkhtmltopdf) ---
    def test_receipt_report_renders_the_request(self):
        self._request(serial_number="GS-1", state='done')       # kunjungan sebelumnya untuk unit yang sama
        req = self._request(serial_number="GS-1", subject="Genset mati total")
        html, report_type = self.env['ir.actions.report']._render_qweb_html(
            'sinar_service.action_report_service_receipt', req.ids)
        self.assertEqual(report_type, 'html')
        self.assertIn(b"Genset mati total", html)
        self.assertIn(b"GS-1", html)
        self.assertIn(b"sudah 1 kali", html)

    # --- N+1 (lesson 0041) ---
    def test_unit_history_counts_other_requests_of_the_same_unit(self):
        done = self._request(serial_number="GS-9", state='done') | self._request(serial_number="GS-9", state='done')
        new = self._request(serial_number="GS-9")
        no_serial = self._request()
        counts = (done | new | no_serial)._get_unit_history_counts()
        self.assertEqual(counts[new.id], 2)
        self.assertEqual(counts[done[0].id], 2)
        self.assertEqual(counts[no_serial.id], 0)

    def test_unit_history_query_count_does_not_grow_with_records(self):
        reqs = self.Request.browse()
        for i in range(5):
            reqs |= self._request(serial_number=f"GS-Q{i}")
        reqs[:1]._get_unit_history_counts()            # pemanasan cache (ormcache, metadata)

        def queries(records):
            self.env.invalidate_all()                  # flush + buang cache: field dibaca ulang dari database
            before = self.cr.sql_log_count
            records._get_unit_history_counts()
            return self.cr.sql_log_count - before

        # Jumlah pasti tidak ditulis (kode tidak dijalankan); yang diuji: 1 record dan 5 record sama banyak.
        self.assertEqual(queries(reqs[:1]), queries(reqs))
