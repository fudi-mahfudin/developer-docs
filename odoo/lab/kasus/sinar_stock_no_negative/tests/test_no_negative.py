# Test kasus 0047. DITULIS, TIDAK DIJALANKAN oleh penulis materi: API dicek ke source 19.0
# (addons/stock/models/stock_quant.py _update_available_quantity, stock_picking.py button_validate,
# stock_move.py field quantity/picked, addons/stock/tests/common.py untuk pola gudang dan lokasi).
# Jalankan: docker compose run --rm odoo -- -d kasus_test -i sinar_stock_no_negative --test-tags /sinar_stock_no_negative --stop-after-init
from odoo.exceptions import ValidationError
from odoo.fields import Command
from odoo.tests import TransactionCase


class TestNoNegativeStock(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.blocked = cls.env['stock.warehouse'].create({
            'name': "Gudang Surabaya", 'code': 'SBY', 'sinar_block_negative': True,
        })
        cls.free = cls.env['stock.warehouse'].create({'name': "Gudang Jakarta", 'code': 'JKT'})
        cls.product = cls.env['product.product'].create({
            'name': "Genset 5 kVA", 'type': 'consu', 'is_storable': True,
        })
        cls.customers = cls.env.ref('stock.stock_location_customers')
        cls.Quant = cls.env['stock.quant']

    def _qty(self, location):
        return sum(self.Quant.search([('product_id', '=', self.product.id), ('location_id', '=', location.id)]).mapped('quantity'))

    def test_blocked_warehouse_refuses_a_negative_quant(self):
        stock = self.blocked.lot_stock_id
        self.Quant._update_available_quantity(self.product, stock, 5)
        with self.assertRaises(ValidationError):
            self.Quant._update_available_quantity(self.product, stock, -6)

    def test_going_down_to_zero_is_allowed(self):
        stock = self.blocked.lot_stock_id
        self.Quant._update_available_quantity(self.product, stock, 5)
        self.Quant._update_available_quantity(self.product, stock, -5)
        self.assertEqual(self._qty(stock), 0)

    def test_other_warehouse_still_allows_negative_stock(self):
        stock = self.free.lot_stock_id
        self.Quant._update_available_quantity(self.product, stock, -1)
        self.assertEqual(self._qty(stock), -1)

    def test_validating_a_delivery_beyond_stock_is_refused(self):
        stock = self.blocked.lot_stock_id
        self.Quant._update_available_quantity(self.product, stock, 2)
        picking = self.env['stock.picking'].create({
            'picking_type_id': self.blocked.out_type_id.id,
            'location_id': stock.id,
            'location_dest_id': self.customers.id,
            'move_ids': [Command.create({
                'product_id': self.product.id,
                'product_uom_qty': 3,
                'location_id': stock.id,
                'location_dest_id': self.customers.id,
            })],
        })
        picking.action_confirm()
        picking.move_ids.quantity = 3
        picking.move_ids.picked = True
        with self.assertRaises(ValidationError):
            picking.button_validate()
        self.assertEqual(self._qty(stock), 2)
