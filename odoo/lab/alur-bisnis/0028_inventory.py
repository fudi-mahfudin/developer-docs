# Lab 0028 (baca): lokasi, picking, stock.move, quant, adjustment, dan rule di odoo shell, atas data demo stock.
# Bukan kode addon. Opsional, dari folder odoo/lab/ (DB "alur" dibuat dengan --with-demo, lihat README.md di folder ini):
#   docker compose exec -T odoo odoo shell -d alur < alur-bisnis/0028_inventory.py
# Shell menjalankan skrip sebagai superuser lalu me-rollback transaksi, jadi data contoh ini tidak tersimpan.
from odoo.fields import Command

wh = env.ref('stock.warehouse0')               # gudang demo, kode WH
stock_loc = wh.lot_stock_id                    # WH/Stock
customers = env.ref('stock.stock_location_customers')
box = env.ref('product.product_product_7')     # Storage Box, stok demo 18
Quant = env['stock.quant']

# 1. Lokasi dan gudang
print(wh.code, stock_loc.complete_name, stock_loc.usage, customers.usage)
print(wh.delivery_steps, wh.out_type_id.name)
print(Quant._get_available_quantity(box, stock_loc))

# 2. Picking keluar dengan satu stock.move
picking = env['stock.picking'].create({
    'picking_type_id': wh.out_type_id.id,
    'location_id': stock_loc.id,
    'location_dest_id': customers.id,
    'move_ids': [Command.create({'product_id': box.id, 'product_uom_qty': 5})],
})
move = picking.move_ids
print(picking.state, move.state)
picking.action_confirm()
print(picking.state, move.state)
picking.action_assign()
print(picking.state, move.state, move.quantity, len(move.move_line_ids))
print(Quant._get_available_quantity(box, stock_loc))
picking.button_validate()
print(picking.state, move.state, move.picked)
print(Quant._get_available_quantity(box, stock_loc))

# 3. Inventory adjustment lewat quant
quant = Quant.search([('product_id', '=', box.id), ('location_id', '=', stock_loc.id)])
quant.inventory_quantity = 20
print(quant.quantity, quant.inventory_diff_quantity)
quant.action_apply_inventory()
adj = env['stock.move'].search([('product_id', '=', box.id), ('is_inventory', '=', True)], order='id desc', limit=1)
print(quant.quantity, adj.location_id.usage, adj.location_dest_id.complete_name)

# 4. Rule dan reordering rule
rule = env['stock.rule']._get_rule(box, customers, {'warehouse_id': wh})
print(rule.route_id.name, rule.action, rule.procure_method, rule.location_src_id.complete_name)
op = env['stock.warehouse.orderpoint'].create({
    'product_id': box.id, 'location_id': stock_loc.id, 'warehouse_id': wh.id,
    'product_min_qty': 25, 'product_max_qty': 40,
})
print(op.trigger, op.qty_forecast, op.qty_to_order)
