# Link module (tutorial Server framework 101, ch. 13 "Link Module") antara sale_stock dan sinar_sale (modul 8,
# lesson 0032-0033): nama proyek ikut ke delivery, dan validasi delivery mengisi tanggal mulai garansi permintaan
# pemasangan. Toko yang memakai sinar_sale tanpa Inventory tidak perlu addon ini.
# Kode lab belum dijalankan di Odoo.
{
    'name': "Sinar Stock",
    'version': '19.0.1.0.0',
    'summary': "Proyek di delivery dan tanggal kirim untuk garansi pemasangan CV Sinar Teknik",
    'category': 'Inventory/Inventory',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # sale_stock: stock.move.sale_line_id, stock.picking.sale_id (dan lewat depends-nya: stock, view_picking_form).
    # sinar_sale: sale.order.sinar_project_name dan sinar.service.request.sale_order_id.
    'depends': ['sale_stock', 'sinar_sale'],
    'data': [
        'views/stock_picking_views.xml',
    ],
    'installable': True,
    # Opsional: pasang otomatis kalau semua depends terpasang (pola sale_stock). Di lab dipasang manual dengan -i.
    'auto_install': False,
}
