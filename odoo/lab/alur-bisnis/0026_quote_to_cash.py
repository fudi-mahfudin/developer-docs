# Lab 0026 (baca): quote-to-cash di odoo shell, atas data demo sale_management + stock + account.
# Bukan kode addon. Opsional, dari folder odoo/lab/ (DB "alur" dibuat dengan --with-demo, lihat README.md di folder ini):
#   docker compose exec -T odoo odoo shell -d alur < alur-bisnis/0026_quote_to_cash.py
# Shell menjalankan skrip sebagai superuser lalu me-rollback transaksi, jadi data contoh ini tidak tersimpan.
from odoo.fields import Command

partner = env.ref('base.res_partner_12')       # Azure Interior (demo base)
box = env.ref('product.product_product_7')     # Storage Box: storable, stok demo 18 di WH/Stock

# 1. Quotation
so = env['sale.order'].create({
    'partner_id': partner.id,
    'order_line': [Command.create({'product_id': box.id, 'product_uom_qty': 3})],
})
line = so.order_line
print(so.name, so.state, so.amount_untaxed)
print(line.product_id.invoice_policy, line.qty_delivered_method)

# 2. Konfirmasi: quotation menjadi sales order, procurement membuat delivery
so.action_confirm()
print(so.state, so.picking_ids.mapped('name'), so.picking_ids.state)
print(so.invoice_status, line.qty_to_invoice)

# 3. Pengiriman
picking = so.picking_ids
picking.action_assign()
print(picking.state, picking.move_ids.sale_line_id == line, picking.move_ids.quantity)
picking.button_validate()
print(picking.state, line.qty_delivered, line.qty_to_invoice, so.invoice_status)

# 4. Invoice
invoice = so._create_invoices()
print(invoice.move_type, invoice.state, invoice.invoice_line_ids.sale_line_ids == line)
invoice.action_post()
print(invoice.name, invoice.state, line.qty_invoiced, so.invoice_status)
