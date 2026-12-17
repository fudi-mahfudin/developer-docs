# Lab 0027 (baca): procure-to-pay di odoo shell, atas data demo purchase + stock + account.
# Bukan kode addon. Opsional, dari folder odoo/lab/ (DB "alur" dibuat dengan --with-demo, lihat README.md di folder ini):
#   docker compose exec -T odoo odoo shell -d alur < alur-bisnis/0027_procure_to_pay.py
# Shell menjalankan skrip sebagai superuser lalu me-rollback transaksi, jadi data contoh ini tidak tersimpan.
from odoo import fields
from odoo.fields import Command

vendor = env.ref('base.res_partner_1')         # Wood Corner (demo base)
box = env.ref('product.product_product_7')     # Storage Box

# 1. RFQ
po = env['purchase.order'].create({
    'partner_id': vendor.id,
    'order_line': [Command.create({'product_id': box.id, 'product_qty': 10})],
})
line = po.order_line
print(po.name, po.state, line.price_unit)
print(po.company_id.po_double_validation, po._approval_allowed())

# 2. Konfirmasi: RFQ menjadi purchase order, receipt dibuat
po.button_confirm()
receipt = po.picking_ids
print(po.state, receipt.name, receipt.location_id.usage, receipt.state)
print(line.product_id.purchase_method, line.qty_received_method, line.qty_to_invoice)

# 3. Penerimaan barang
receipt.button_validate()
print(receipt.state, line.qty_received, line.qty_to_invoice, po.invoice_status)

# 4. Vendor bill
po.action_create_invoice()
bill = po.invoice_ids
print(bill.move_type, bill.state, bill.invoice_line_ids.purchase_line_id == line)
bill.invoice_date = fields.Date.today()        # wajib untuk bill sebelum posting
bill.action_post()
print(bill.state, line.qty_invoiced, po.invoice_status)
