# Lab 0029 (baca): account.move, baris jurnal, posting, payment, dan rekonsiliasi di odoo shell, atas data demo account.
# Bukan kode addon. Opsional, dari folder odoo/lab/ (DB "alur" dibuat dengan --with-demo, lihat README.md di folder ini):
#   docker compose exec -T odoo odoo shell -d alur < alur-bisnis/0029_accounting.py
# Shell menjalankan skrip sebagai superuser lalu me-rollback transaksi, jadi data contoh ini tidak tersimpan.
from odoo.fields import Command

partner = env.ref('base.res_partner_12')       # Azure Interior
box = env.ref('product.product_product_7')     # Storage Box

# 1. Customer invoice (draft)
inv = env['account.move'].create({
    'move_type': 'out_invoice',
    'partner_id': partner.id,
    'invoice_line_ids': [Command.create({'product_id': box.id, 'quantity': 3, 'price_unit': 100.0})],
})
print(inv.journal_id.type, inv.state, inv.amount_untaxed, inv.amount_tax, inv.amount_total)
for aml in inv.line_ids:
    print(aml.display_type, aml.account_id.account_type, aml.debit, aml.credit, aml.tax_ids.mapped('name'))
print(sum(inv.line_ids.mapped('balance')))

# 2. Posting
inv.action_post()
print(inv.name, inv.state, inv.payment_state, inv.amount_residual)

# 3. Payment lewat wizard Register Payment
wizard = env['account.payment.register'].with_context(active_model='account.move', active_ids=inv.ids).create({})
payment = wizard._create_payments()
print(payment.payment_type, payment.amount, payment.state)

# 4. Rekonsiliasi
receivable = inv.line_ids.filtered(lambda aml: aml.display_type == 'payment_term')
print(receivable.reconciled, receivable.amount_residual, bool(receivable.full_reconcile_id))
print(inv.payment_state, inv.amount_residual)

# 5. Entri yang tidak seimbang ditolak
try:
    env['account.move'].create({'move_type': 'entry', 'line_ids': [
        Command.create({'account_id': receivable.account_id.id, 'partner_id': partner.id, 'debit': 10.0}),
    ]})
except Exception as e:
    print(type(e).__name__, e)
