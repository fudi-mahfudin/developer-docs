# Test kasus 0048. DITULIS, TIDAK DIJALANKAN oleh penulis materi: API dicek ke source 19.0
# (odoo/addons/base/models/res_company.py create: company baru di-link ke user aktif; ir_sequence.py next_by_code dan
# _next per date range; addons/sale/models/sale_order.py create; odoo/tests/common.py).
# Jalankan: docker compose run --rm odoo -- -d kasus_test -i sinar_branch_sequence --test-tags /sinar_branch_sequence --stop-after-init
from psycopg2 import IntegrityError

from odoo.tests import TransactionCase
from odoo.tools import mute_logger


class TestBranchSequence(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.main = cls.env.company
        # Cabang = res.company dengan parent_id. create() me-link company baru ke user aktif (res_company.py).
        cls.branch = cls.env['res.company'].create({
            'name': "Sinar Teknik Surabaya", 'parent_id': cls.main.id, 'sinar_doc_code': 'SBY',
        })
        cls.partner = cls.env['res.partner'].create({'name': "PT Pelanggan Uji"})

    def _sequence(self, company):
        return self.env['ir.sequence'].search([('code', '=', 'sale.order'), ('company_id', '=', company.id)])

    def _order(self, company):
        return self.env['sale.order'].with_company(company).create({
            'partner_id': self.partner.id,
            'company_id': company.id,
            'date_order': '2026-03-02 10:00:00',
        })

    def test_setting_a_code_creates_one_sequence_for_the_branch(self):
        sequence = self._sequence(self.branch)
        self.assertEqual(len(sequence), 1)
        self.assertEqual(sequence.prefix, 'SO/SBY/%(range_year)s/')
        self.assertTrue(sequence.use_date_range)

    def test_orders_of_the_branch_use_the_branch_number(self):
        self.assertEqual(self._order(self.branch).name, 'SO/SBY/2026/0001')
        self.assertEqual(self._order(self.branch).name, 'SO/SBY/2026/0002')

    def test_changing_the_code_updates_the_prefix_of_the_same_sequence(self):
        sequence = self._sequence(self.branch)
        self.branch.sinar_doc_code = 'SUB'
        self.assertEqual(self._sequence(self.branch), sequence)
        self.assertEqual(sequence.prefix, 'SO/SUB/%(range_year)s/')

    def test_company_without_code_keeps_its_previous_numbering(self):
        before = self._sequence(self.main)
        name = self._order(self.main).name
        self.assertEqual(self._sequence(self.main), before)
        self.assertFalse(name.startswith('SO/SBY/'))

    def test_code_is_unique(self):
        with self.assertRaises(IntegrityError), mute_logger('odoo.sql_db'):
            self.env['res.company'].create({
                'name': "Sinar Teknik Sidoarjo", 'parent_id': self.main.id, 'sinar_doc_code': 'SBY',
            })
