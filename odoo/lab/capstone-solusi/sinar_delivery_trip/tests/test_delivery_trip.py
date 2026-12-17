# Test capstone 0051 (rencana test di walkthrough). DITULIS, TIDAK DIJALANKAN oleh penulis materi: API dicek ke
# source 19.0 (odoo/tests/common.py new_test_user L195 dan TransactionCase L990; stock_quant.py
# _update_available_quantity; stock_picking.py action_assign/button_validate; ir_actions_report.py
# _render_qweb_html L1115). Kalau hasil di mesin Anda berbeda, source yang benar.
# Jalankan: docker compose run --rm odoo -- -d capstone_test -i sinar_delivery_trip --test-tags /sinar_delivery_trip --stop-after-init
from odoo.exceptions import AccessError, UserError, ValidationError
from odoo.fields import Command
from odoo.tests import TransactionCase, new_test_user


class TestDeliveryTrip(TransactionCase):

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.warehouse = cls.env['stock.warehouse'].search([('company_id', '=', cls.env.company.id)], limit=1)
        cls.partner = cls.env['res.partner'].create({'name': "PT Uji Armada", 'street': "Jl. Uji 1"})
        cls.driver = cls.env['res.partner'].create({'name': "Pak Sopir Uji"})
        # 50 kg per unit; stok 10 unit di gudang utama.
        cls.panel = cls.env['product.product'].create({
            'name': "Panel Listrik Uji", 'type': 'consu', 'is_storable': True, 'weight': 50.0,
        })
        cls.env['stock.quant']._update_available_quantity(cls.panel, cls.warehouse.lot_stock_id, 10)
        # Kabel tanpa stok: delivery-nya tidak bisa direservasi (tetap Waiting).
        cls.cable = cls.env['product.product'].create({
            'name': "Kabel Uji", 'type': 'consu', 'is_storable': True, 'weight': 1.0,
        })
        cls.pickup = cls.env['sinar.delivery.vehicle'].create({
            'name': "Pikap Uji", 'license_plate': "L 1234 UJ", 'capacity_kg': 200.0,
        })
        cls.dispatcher = new_test_user(cls.env, login='uji_dispatcher', groups='sinar_delivery_trip.group_sinar_dispatcher')
        cls.stock_user = new_test_user(cls.env, login='uji_gudang', groups='stock.group_stock_user')

    def _delivery(self, qty, method='fleet', product=None):
        order = self.env['sale.order'].create({
            'partner_id': self.partner.id,
            'warehouse_id': self.warehouse.id,
            'sinar_delivery_method': method,
            'order_line': [Command.create({'product_id': (product or self.panel).id, 'product_uom_qty': qty})],
        })
        order.action_confirm()
        picking = order.picking_ids
        picking.action_assign()
        return picking

    def _trip(self):
        return self.env['sinar.delivery.trip'].create({'vehicle_id': self.pickup.id, 'driver_id': self.driver.id})

    def _validate(self, picking):
        picking.move_ids.write({'quantity': picking.move_ids.product_uom_qty, 'picked': True})
        return picking.button_validate()

    def test_delivery_method_follows_the_sales_order(self):
        picking = self._delivery(1)
        self.assertEqual(picking.sinar_delivery_method, 'fleet')
        self.assertTrue(self._trip().name.startswith('TRIP/'))

    def test_trip_refuses_load_above_vehicle_capacity(self):
        trip = self._trip()
        picking = self._delivery(5)               # 5 x 50 kg = 250 kg > 200 kg
        with self.assertRaises(ValidationError):
            picking.trip_id = trip

    def test_trip_departs_only_when_all_deliveries_are_ready(self):
        trip = self._trip()
        ready = self._delivery(2)
        waiting = self._delivery(1, product=self.cable)
        (ready | waiting).trip_id = trip          # 2 x 50 + 1 x 1 = 101 kg, masih di bawah 200 kg
        self.assertNotEqual(waiting.state, 'assigned')
        with self.assertRaises(UserError):
            trip.action_depart()
        self.assertEqual(trip.state, 'draft')

    def test_fleet_delivery_cannot_leave_before_its_trip_departs(self):
        trip = self._trip()
        picking = self._delivery(2)
        picking.trip_id = trip
        with self.assertRaises(UserError):
            self._validate(picking)
        trip.action_depart()
        self._validate(picking)
        self.assertEqual(picking.state, 'done')

    def test_trip_is_done_only_after_all_deliveries_are_done(self):
        trip = self._trip()
        first, second = self._delivery(1), self._delivery(1)
        (first | second).trip_id = trip
        trip.action_depart()
        self._validate(first)
        with self.assertRaises(UserError):
            trip.action_done()
        self._validate(second)
        trip.action_done()
        self.assertEqual(trip.state, 'done')

    def test_customer_pickup_is_not_blocked(self):
        picking = self._delivery(1, method='customer')
        self._validate(picking)
        self.assertEqual(picking.state, 'done')

    def test_stock_user_reads_trips_but_only_the_dispatcher_creates_them(self):
        trip = self._trip()
        self.assertEqual(trip.with_user(self.stock_user).name, trip.name)
        with self.assertRaises(AccessError):
            self.env['sinar.delivery.trip'].with_user(self.stock_user).create({'vehicle_id': self.pickup.id})
        created = self.env['sinar.delivery.trip'].with_user(self.dispatcher).create({'vehicle_id': self.pickup.id})
        self.assertEqual(created.state, 'draft')

    def test_delivery_slip_lists_the_deliveries(self):
        trip = self._trip()
        picking = self._delivery(1)
        picking.trip_id = trip
        html, _format = self.env['ir.actions.report']._render_qweb_html(
            'sinar_delivery_trip.action_report_delivery_trip', trip.ids)
        self.assertIn(picking.name, str(html))
        self.assertIn(self.pickup.license_plate, str(html))
