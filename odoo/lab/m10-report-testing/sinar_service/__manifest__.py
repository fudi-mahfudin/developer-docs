# Snapshot akhir modul 10 (lesson 0039-0041): report PDF tanda terima servis dan test (tests/, tidak didaftarkan di
# manifest: test runner menemukannya sendiri). Modul 9: wizard tutup servis, nomor ir.sequence, cron pengingat garansi
# habis, chatter (mail.thread + activity), dan route HTTP status servis.
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal (dict, str, list, bool), tanpa import atau variabel.
# Kunci yang dipakai: docs 19.0 "Module Manifests" (content/developer/reference/backend/module.rst).
{
    'name': "Sinar Service",
    # Naik dari 19.0.1.5.0: report action + template QWeb baru (perlu -u). Modul 9 (19.0.1.5.0): mixin mail, wizard,
    # data sequence dan cron.
    'version': '19.0.1.6.0',
    'summary': "Permintaan servis dan garansi CV Sinar Teknik",
    'category': 'Services',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # product: relasi produk yang diservis (lesson 0010).
    # mail: mail.thread, mail.activity.mixin, tipe aktivitas To-Do, subtype catatan (lesson 0037). product sudah
    # bergantung pada mail, tapi addon yang memakai model/xmlid sebuah addon wajib menyebutnya sendiri di depends.
    'depends': ['base', 'product', 'mail'],
    # Urutan = urutan file dimuat (lesson 0018, 0020, 0022, 0036). Group → ACL → data → report → wizard → view → menu.
    # Report (lesson 0039): action + template; model report.* adalah AbstractModel (tanpa tabel), jadi tanpa ACL.
    # Wizard sebelum view permintaan: tombol form memakai %(sinar_service.sinar_service_close_wizard_action)d,
    # yang dicari saat file view dimuat.
    'data': [
        'security/sinar_service_security.xml',
        'security/ir.model.access.csv',
        'data/ir_sequence_data.xml',
        'data/ir_cron_data.xml',
        'report/service_request_reports.xml',
        'report/service_request_templates.xml',
        'wizard/service_close_wizard_views.xml',
        'views/service_tag_views.xml',
        'views/service_request_views.xml',
        'views/res_partner_views.xml',
        'views/sinar_service_menus.xml',
    ],
    # Demo (lesson 0036): hanya dimuat di database dengan data demo (sejak 18.3 tidak default; --with-demo).
    # Loader memuat file demo dengan noupdate=True (odoo/modules/loading.py load_data).
    'demo': [
        'demo/sinar_service_demo.xml',
    ],
    'installable': True,
    'application': True,
}
