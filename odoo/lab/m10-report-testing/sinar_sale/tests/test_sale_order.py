# Test logic modul 8: override action_confirm / _action_confirm / _prepare_invoice / _get_invoice_grouping_keys, dan
# report sales order turunan (lesson 0039). Lesson 0040. DITULIS, TIDAK DIJALANKAN oleh penulis materi: API dicek ke
# source 19.0 (addons/sale/tests/common.py, addons/account/tests/common.py, odoo/tests/common.py).
# Jalankan: docker compose run --rm odoo -- -d sinar_test -i sinar_sale --test-tags /sinar_sale --stop-after-init
from odoo.addons.sale.tests.common import TestSaleCommon
from odoo.exceptions import UserError
from odoo.fields import Command
from odoo.tests import tagged


# post_install + -at_install: dijalankan sesudah SEMUA addon terpasang, seperti test Sales sendiri
# (addons/sale/tests/test_sale_to_invoice.py). TestSaleCommon (lewat AccountTestInvoicingCommon) membuat company baru
# dengan chart of accounts hanya untuk test post_install, dan menjalankan test sebagai user "accountman" (grup Sales,
# Accounting, Settings), bukan superuser. User itu TIDAK punya grup Servis: pas untuk menguji jalur sudo().
@tagged('post_install', '-at_install')
class TestSinarSaleOrder(TestSaleCommon):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        # Produk dari company_data (invoice_policy 'order': bisa di-invoice langsung setelah konfirmasi).
        cls.genset = cls.company_data['product_order_no']
        cls.cable = cls.company_data['product_delivery_no']
        cls.genset.sinar_warranty_months = 24          # field product.template, ditulis lewat product.product

    def _order(self, **vals):
        return self.env['sale.order'].create({
            'partner_id': self.partner_a.id,
            'order_line': [Command.create({'product_id': self.genset.id, 'product_uom_qty': 1})],
            **vals,
        })

    def test_confirm_without_project_name_is_blocked(self):
        order = self._order(sinar_needs_installation=True)
        with self.assertRaises(UserError):
            order.action_confirm()
        self.assertEqual(order.state, 'draft')         # validasi sebelum super(): belum ada yang ditulis

    def test_confirm_creates_one_installation_request_even_for_a_sales_user(self):
        self.assertFalse(self.env.user.has_group('sinar_service.group_sinar_service_technician'))
        order = self._order(sinar_needs_installation=True, sinar_project_name="Gudang Cikarang", order_line=[
            Command.create({'product_id': self.genset.id}),
            Command.create({'product_id': self.cable.id}),
        ])
        order.action_confirm()
        self.assertEqual(order.state, 'sale')
        # Field ber-groups (Teknisi): penjual tidak bisa membacanya, jadi test membaca dengan sudo().
        requests = order.sudo().sinar_service_request_ids
        self.assertRecordValues(requests, [{
            'partner_id': order.partner_shipping_id.id,
            'company_id': order.company_id.id,
            'warranty_months': 24,                     # maksimum masa garansi produk di pesanan (24 vs 12)
        }])
        order._sinar_create_installation_requests()   # konfirmasi ulang tidak membuat permintaan kedua
        self.assertEqual(len(order.sudo().sinar_service_request_ids), 1)

    def test_order_without_installation_creates_no_request(self):
        order = self._order()
        order.action_confirm()
        self.assertFalse(order.sudo().sinar_service_request_ids)

    def test_invoices_are_split_per_project_and_carry_its_name(self):
        orders = self._order(sinar_project_name="Gudang Cikarang") | self._order(sinar_project_name="Ruko Bekasi")
        orders.action_confirm()
        invoices = orders._create_invoices()
        self.assertEqual(len(invoices), 2)            # grouping key sinar_project_name memisahkan invoice
        self.assertEqual(sorted(invoices.mapped('sinar_project_name')), ["Gudang Cikarang", "Ruko Bekasi"])

    def test_orders_of_the_same_project_share_one_invoice(self):
        orders = self._order(sinar_project_name="Gudang Cikarang") | self._order(sinar_project_name="Gudang Cikarang")
        orders.action_confirm()
        invoices = orders._create_invoices()
        self.assertEqual(len(invoices), 1)
        self.assertEqual(invoices.sinar_project_name, "Gudang Cikarang")

    def test_sale_order_report_prints_the_project_name(self):
        order = self._order(sinar_project_name="Gudang Cikarang")
        # Di mode test, report PDF dirender sebagai HTML; _render_qweb_html langsung juga tidak butuh wkhtmltopdf.
        html, _report_type = self.env['ir.actions.report']._render_qweb_html('sale.action_report_saleorder', order.ids)
        self.assertIn(b"Gudang Cikarang", html)
        plain, _report_type = self.env['ir.actions.report']._render_qweb_html('sale.action_report_saleorder', self._order().ids)
        self.assertNotIn(b"informations_sinar_project", plain)    # t-if: kolom tidak muncul tanpa proyek
