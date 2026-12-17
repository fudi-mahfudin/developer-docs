# Route HTTP sinar_service (lesson 0038). Kode lab belum dijalankan di Odoo.
# API: odoo/http.py (Controller, route, request.make_json_response) 19.0; docs 19.0 backend/http.rst.
from odoo import http
from odoo.http import request

OPEN_STATES = ('draft', 'progress')


class SinarServiceController(http.Controller):

    # Cek status untuk pelanggan tanpa login (mis. tautan di nota servis):
    #   GET /sinar_service/status?number=SRV/2026/00001&serial=GS-2026-0042
    # auth='public': tanpa sesi, request dijalankan sebagai user Public, yang tidak punya ACL atas model ini,
    # jadi pencarian memakai sudo(). Penggantinya kontrol di kode: dua kunci wajib cocok (nomor DAN nomor seri),
    # satu record, dan hanya field yang aman ditampilkan (tanpa pelanggan, biaya, catatan).
    # GET: tidak mengubah data dan tidak butuh token CSRF (odoo/http.py SAFE_HTTP_METHODS).
    @http.route('/sinar_service/status', type='http', auth='public', methods=['GET'], readonly=True)
    def service_status(self, number='', serial=''):
        number, serial = number.strip(), serial.strip().upper()
        if not (number and serial):
            return request.make_json_response({'error': "number dan serial wajib diisi"}, status=400)
        rec = request.env['sinar.service.request'].sudo().search(
            [('name', '=', number), ('serial_number', '=', serial)], limit=1)
        if not rec:
            return request.make_json_response({'error': "tidak ditemukan"}, status=404)
        return request.make_json_response({
            'number': rec.name,
            'state': rec.state,
            'state_label': dict(rec._fields['state'].selection)[rec.state],
            'date_deadline': rec.date_deadline,     # date → "YYYY-MM-DD" oleh json_default
            'date_closed': rec.date_closed,
        })

    # Ringkasan untuk aplikasi internal yang sudah login (sesi web atau JSON-RPC dari halaman Odoo):
    #   POST /sinar_service/my_summary  {"jsonrpc": "2.0", "method": "call", "params": {}}
    # auth='user': request dijalankan dengan hak user itu, jadi ACL dan record rule berlaku (teknisi hanya
    # menghitung tugasnya). Tanpa sudo(). type='jsonrpc' (dulu 'json'): body JSON-RPC 2, CSRF mati secara default.
    @http.route('/sinar_service/my_summary', type='jsonrpc', auth='user')
    def my_summary(self):
        groups = request.env['sinar.service.request']._read_group(
            [('state', 'in', OPEN_STATES)], ['state'], ['__count'])
        return {state: count for state, count in groups}
