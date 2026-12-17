# Test kasus 0046. DITULIS, TIDAK DIJALANKAN oleh penulis materi: API dicek ke source 19.0
# (addons/sale/tests/common.py SaleCommon, addons/sales_team/tests/common.py SalesTeamCommon: sale_user, sale_manager,
# sale_team; odoo/tests/common.py).
# Jalankan: docker compose run --rm odoo -- -d kasus_test -i sinar_discount_approval --test-tags /sinar_discount_approval --stop-after-init
from odoo.addons.sale.tests.common import SaleCommon
from odoo.exceptions import AccessError, UserError
from odoo.fields import Command
from odoo.tests import tagged


@tagged('post_install', '-at_install')
class TestDiscountApproval(SaleCommon):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.env.company.sinar_discount_limit = 10.0
        cls.sale_team.user_id = cls.sale_manager

    def _order(self, discount):
        return self.env['sale.order'].create({
            'partner_id': self.partner.id,
            'team_id': self.sale_team.id,
            # Salesman "own documents only" hanya melihat order miliknya (record rule sale).
            'user_id': self.sale_user.id,
            'order_line': [Command.create({'product_id': self.product.id, 'discount': discount})],
        })

    def test_discount_within_limit_confirms_without_approval(self):
        order = self._order(10.0)
        self.assertEqual(order.sinar_discount_state, 'not_needed')
        order.action_confirm()
        self.assertEqual(order.state, 'sale')

    def test_discount_above_limit_blocks_confirmation(self):
        order = self._order(15.0)
        self.assertEqual(order.sinar_discount_state, 'to_approve')
        with self.assertRaises(UserError):
            order.action_confirm()
        self.assertEqual(order.state, 'draft')

    def test_request_schedules_an_activity_for_the_team_leader(self):
        order = self._order(15.0)
        order.with_user(self.sale_user).action_sinar_request_approval()
        activity = order.activity_ids
        self.assertEqual(len(activity), 1)
        self.assertEqual(activity.user_id, self.sale_manager)

    def test_salesman_cannot_approve_nor_write_the_approval_fields(self):
        order = self._order(15.0)
        with self.assertRaises(AccessError):
            order.with_user(self.sale_user).action_sinar_approve_discount()
        with self.assertRaises(AccessError):
            order.with_user(self.sale_user).write({'sinar_approved_by_id': self.sale_user.id,
                                                   'sinar_approved_discount': 100.0})

    def test_manager_approval_allows_confirmation_and_closes_the_activity(self):
        order = self._order(15.0)
        order.with_user(self.sale_user).action_sinar_request_approval()
        order.with_user(self.sale_manager).action_sinar_approve_discount()
        self.assertEqual(order.sinar_discount_state, 'approved')
        self.assertEqual(order.sinar_approved_by_id, self.sale_manager)
        self.assertFalse(order.activity_ids)
        order.action_confirm()
        self.assertEqual(order.state, 'sale')

    def test_raising_the_discount_after_approval_needs_a_new_approval(self):
        order = self._order(15.0)
        order.with_user(self.sale_manager).action_sinar_approve_discount()
        order.order_line.discount = 25.0
        self.assertEqual(order.sinar_discount_state, 'to_approve')
        with self.assertRaises(UserError):
            order.action_confirm()

    def test_duplicated_quotation_does_not_carry_the_approval(self):
        order = self._order(15.0)
        order.with_user(self.sale_manager).action_sinar_approve_discount()
        copy = order.copy()
        self.assertFalse(copy.sinar_approved_by_id)
        self.assertEqual(copy.sinar_discount_state, 'to_approve')
