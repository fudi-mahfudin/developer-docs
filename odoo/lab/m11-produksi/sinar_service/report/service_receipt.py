# Nilai render report tanda terima servis (lesson 0039, custom report; lesson 0041, menghindari N+1).
# Kode lab belum dijalankan di Odoo.
# Kalau ada model bernama 'report.' + report_name, ir.actions.report memanggil _get_report_values() model itu dan
# TIDAK lagi mengisi docs/doc_ids/doc_model sendiri (odoo/addons/base/models/ir_actions_report.py
# _get_rendering_context, 19.0; docs 19.0 reports.rst "Custom Reports"). Jadi ketiganya diisi di sini.
# Pola: addons/account/report/account_hash_integrity_templates.py (AbstractModel, tanpa tabel dan tanpa ACL).
from odoo import api, models


class ServiceReceiptReport(models.AbstractModel):
    _name = 'report.sinar_service.report_service_receipt'
    _description = "Report Tanda Terima Servis"

    @api.model
    def _get_report_values(self, docids, data=None):
        # browse() dengan env user yang mencetak: ACL dan record rule tetap berlaku saat field dibaca template.
        docs = self.env['sinar.service.request'].browse(docids)
        return {
            'doc_ids': docids,
            'doc_model': 'sinar.service.request',
            'docs': docs,
            # Satu query untuk semua dokumen yang dicetak sekaligus (lesson 0041). Versi naif, search_count per
            # dokumen di dalam template, menjalankan satu query per tanda terima.
            'unit_history': docs._get_unit_history_counts(),
        }
