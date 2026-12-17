# Snapshot akhir modul 11 (lesson 0043-0045): field closed_by_id + migration script yang mengisinya untuk data lama
# (migrations/19.0.1.7.0/, tidak didaftarkan di manifest: loader menemukannya sendiri saat -u), dan patch widget OWL
# di bundle web.assets_backend (static/src/). Modul 10: report PDF tanda terima servis dan test (tests/). Modul 9: wizard tutup servis, nomor ir.sequence, cron pengingat garansi
# habis, chatter (mail.thread + activity), dan route HTTP status servis.
# Manifest dibaca Odoo dengan ast.literal_eval: hanya literal (dict, str, list, bool), tanpa import atau variabel.
# Kunci yang dipakai: docs 19.0 "Module Manifests" (content/developer/reference/backend/module.rst).
{
    'name': "Sinar Service",
    # Naik dari 19.0.1.6.0 (lesson 0044): field baru closed_by_id. Versi ini juga nama folder migrations/19.0.1.7.0/:
    # skrip di sana dijalankan sekali, saat -u membawa versi terpasang (< 19.0.1.7.0) ke versi ini.
    # Modul 10 (19.0.1.6.0): report + template QWeb. Modul 9 (19.0.1.5.0): mixin mail, wizard, sequence, cron.
    'version': '19.0.1.7.0',
    'summary': "Permintaan servis dan garansi CV Sinar Teknik",
    'category': 'Services',
    'author': "CV Sinar Teknik",
    'license': 'LGPL-3',
    # product: relasi produk yang diservis (lesson 0010).
    # mail: mail.thread, mail.activity.mixin, tipe aktivitas To-Do, subtype catatan (lesson 0037). product sudah
    # bergantung pada mail, tapi addon yang memakai model/xmlid sebuah addon wajib menyebutnya sendiri di depends.
    # web (lesson 0045): bundle web.assets_backend dan modul JS @web/... yang di-patch. mail sudah bergantung pada web,
    # tapi aturan yang sama berlaku: yang dipakai langsung, disebut sendiri.
    'depends': ['base', 'product', 'mail', 'web'],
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
    # Asset bundle (lesson 0045, docs 19.0 frontend/assets.rst): file JS di static/src ditambahkan ke bundle web client.
    # File di static/src otomatis diproses sebagai modul JS native (import/export), tanpa header @odoo-module.
    'assets': {
        'web.assets_backend': [
            'sinar_service/static/src/**/*',
        ],
    },
    'installable': True,
    'application': True,
}
