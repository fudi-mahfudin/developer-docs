# Test kasus 0049. DITULIS, TIDAK DIJALANKAN oleh penulis materi: API dicek ke source 19.0
# (addons/account/tests/common.py AccountTestInvoicingCommon: partner_a/partner_b, _create_invoice;
# addons/account/models/account_move.py _post/_reverse_moves; odoo/addons/base/models/ir_actions_report.py
# _render_qweb_html; account/views/account_report.xml account_invoices).
# Jalankan: docker compose run --rm odoo -- -d kasus_test -i sinar_invoice_contract --test-tags /sinar_invoice_contract --stop-after-init
from odoo.addons.account.tests.common import AccountTestInvoicingCommon
from odoo.exceptions import UserError
from odoo.tests import tagged


# post_install + -at_install seperti test account: AccountTestInvoicingCommon menyiapkan company dengan chart of accounts.
@tagged('post_install', '-at_install')
class TestInvoiceContract(AccountTestInvoicingCommon):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.partner_a.sinar_contract_required = True

    def test_posting_without_contract_ref_is_blocked(self):
        invoice = self._create_invoice(partner_id=self.partner_a)
        with self.assertRaises(UserError):
            invoice.action_post()
        self.assertEqual(invoice.state, 'draft')

    def test_posting_with_contract_ref_works(self):
        invoice = self._create_invoice(partner_id=self.partner_a, sinar_contract_ref='K-2026-001', post=True)
        self.assertEqual(invoice.state, 'posted')

    def test_customer_without_requirement_is_not_checked(self):
        invoice = self._create_invoice(partner_id=self.partner_b, post=True)
        self.assertEqual(invoice.state, 'posted')

    def test_vendor_bill_is_not_checked(self):
        bill = self._create_invoice(move_type='in_invoice', partner_id=self.partner_a, post=True)
        self.assertEqual(bill.state, 'posted')

    def test_credit_note_carries_the_contract_ref_and_can_be_posted(self):
        invoice = self._create_invoice(partner_id=self.partner_a, sinar_contract_ref='K-2026-001', post=True)
        refund = invoice._reverse_moves()
        self.assertEqual(refund.sinar_contract_ref, 'K-2026-001')
        refund.action_post()
        self.assertEqual(refund.state, 'posted')

    def test_contract_ref_is_printed_on_the_invoice(self):
        invoice = self._create_invoice(partner_id=self.partner_a, sinar_contract_ref='K-2026-001', post=True)
        html, _report_type = self.env['ir.actions.report']._render_qweb_html(
            'account.account_invoices', invoice.ids)
        self.assertIn('No. Kontrak', str(html))
        self.assertIn('K-2026-001', str(html))
