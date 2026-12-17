// Soal lesson 0038 (track Odoo, modul Workflow & integrasi): controller (http.Controller, @http.route type/auth/
// methods/csrf, request.env, make_json_response), endpoint publik dengan sudo(), route jsonrpc (dulu json), klien
// eksternal XML-RPC (authenticate, execute_kw, get_public_method, deprecated → Odoo 22) dan JSON-2 (bearer API
// key, satu panggilan satu transaksi). Sumber: odoo/http.py, odoo/service/model.py, addons/rpc/controllers/*.py,
// docs 19.0 http.rst, external_rpc_api.rst, external_api.rst. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "wf-controller": "Workflow: controller HTTP dan route",
  "wf-external-rpc": "Workflow: API eksternal (XML-RPC, JSON-2)",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0038-01", lesson: "0038", topic: "wf-controller", type: "mc",
    prompt: "Route <code>@http.route('/x', type='http', auth='public')</code> tanpa <code>methods</code> dipanggil dengan <code>POST</code> dari situs lain tanpa token. Apa yang terjadi?",
    options: {
      a: "Diterima, karena auth='public' mematikan semua pemeriksaan keamanan pada request itu",
      b: "Diterima, karena CSRF hanya diperiksa untuk route yang memakai auth='user'",
      c: "Ditolak dengan 405, karena route http default hanya menerima GET",
      d: "Ditolak dengan 400, karena CSRF aktif default untuk route http",
    },
    answer: "d",
    explain: "http.py 19.0: docstring route, csrf 'Enabled by default for http-type requests'; HttpDispatcher memeriksa token untuk verb di luar SAFE_HTTP_METHODS dan melempar BadRequest 'Session expired (invalid CSRF token)'. Tanpa methods, semua verb diterima." },
  { id: "0038-02", lesson: "0038", topic: "wf-external-rpc", type: "mc",
    prompt: "Klien XML-RPC memanggil <code>execute_kw(db, uid, key, 'sinar.service.request', '_close_with_resolution', [[7], 'ok', '2026-12-17'])</code>. Apa hasilnya?",
    options: {
      a: "Ditolak, karena method berawalan garis bawah tidak bisa dipanggil remote",
      b: "Berhasil, karena API key memberi akses ke semua method model",
      c: "Berhasil, asalkan user punya ACL write atas model permintaan servis",
      d: "Ditolak, karena execute_kw hanya menerima method CRUD bawaan ORM saja",
    },
    answer: "a",
    explain: "service/model.py 19.0 get_public_method: nama berawalan '_' (dan method @api.private) → AccessError 'Private methods ... cannot be called remotely.' Method publik apa pun (mis. action_start, search_read) boleh, dengan hak user itu." },
  { id: "0038-03", lesson: "0038", topic: "wf-controller", type: "mc",
    prompt: "Endpoint <code>auth='public'</code> memakai <code>sudo().search([('name', '=', number)])</code> dan mengembalikan nama pelanggan. Apa masalah utamanya?",
    options: {
      a: "sudo() tidak bisa dipakai di controller dengan auth='public' sama sekali",
      b: "Nomor berurutan bisa ditebak, jadi data semua pelanggan bisa dikumpulkan",
      c: "make_json_response tidak bisa men-serialize nama pelanggan ke format string JSON",
      d: "Route publik selalu berjalan sebagai superuser, jadi sudo() tidak berguna",
    },
    answer: "b",
    explain: "User Public tidak punya ACL, jadi sudo() memindahkan kontrol akses ke kode. Nomor dari ir.sequence berurutan; satu kunci yang mudah ditebak + field sensitif = kebocoran. Pakai kunci kedua yang hanya diketahui pemilik (nomor seri), limit=1, dan field minimal." },
  { id: "0038-04", lesson: "0038", topic: "wf-external-rpc", type: "mc",
    prompt: "Integrasi baru di Odoo 19.0 perlu membaca dan memperbarui permintaan servis dari luar. Pilihan mana yang sesuai docs 19.0?",
    options: {
      a: "XML-RPC dengan password admin, karena API itu dijamin stabil selamanya",
      b: "Route jsonrpc auth='none' di addon, karena tidak perlu database lagi",
      c: "JSON-2 dengan API key; XML-RPC dan JSON-RPC dihapus Odoo 22",
      d: "Akses langsung PostgreSQL, karena ORM terlalu lambat untuk integrasi luar",
    },
    answer: "c",
    explain: "addons/rpc/controllers/__init__.py 19.0: '/xmlrpc, /xmlrpc/2 and /jsonrpc endpoints are deprecated in Odoo 19 and scheduled for removal in Odoo 22'. Docs external_api.rst: JSON-2, POST /json/2/<model>/<method>, Authorization bearer <API key>." },
  { id: "0038-oral-1", lesson: "0038", topic: "wf-controller", type: "oral",
    prompt: "\"Tulis kode: aplikasi teknisi (sudah login ke Odoo) memanggil <code>/sinar_service/start</code> dengan <code>request_id</code> untuk memulai pekerjaan. Tulis route-nya, dan jelaskan pilihan <code>type</code>, <code>auth</code>, dan kenapa Anda tidak memakai <code>sudo()</code>.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "class SinarServiceController(http.Controller):\n\n    @http.route('/sinar_service/start', type='jsonrpc', auth='user')\n    def start(self, request_id):\n        rec = request.env['sinar.service.request'].browse(int(request_id)).exists()\n        if not rec:\n            raise request.not_found()\n        rec.action_start()          # cek akses + aturan status di model\n        return {'number': rec.name, 'state': rec.state}\n\ntype='jsonrpc': JSON masuk/keluar, CSRF mati default, sesi login tetap perlu. auth='user': hak user, ACL dan record rule berlaku. Tanpa sudo(): action_start sudah check_access lalu sudo().write. Controller tipis, logika di model. exists() → 404 untuk id yang tidak ada.",
    checklist: [
      "kelas http.Controller + @http.route dengan path",
      "type='jsonrpc' (atau 'http' dengan alasan dan CSRF dipikirkan)",
      "auth='user': hak user, ACL dan record rule berlaku",
      "tanpa sudo(); pemeriksaan ada di method model",
      "logika di model, controller tipis",
      "id tidak ada/tidak boleh dibaca ditangani (404/AccessError)",
    ] },
  { id: "0038-oral-2", lesson: "0038", topic: "wf-external-rpc", type: "oral",
    prompt: "\"Vendor call center minta akses admin Odoo lewat XML-RPC untuk membaca dan memperbarui permintaan servis. Jelaskan apa yang Anda tawarkan sebagai gantinya dan kenapa.\" (90 detik)",
    sample: "User integrasi khusus dengan group sekecil mungkin, bukan admin (RPC memakai hak user itu). API key, bukan password, dengan masa berlaku dan rotasi. JSON-2, karena XML-RPC/JSON-RPC deprecated di 19 dan dijadwalkan dihapus di Odoo 22. Setiap panggilan = satu transaksi, jadi operasi berlangkah disediakan sebagai satu method publik di model. Method privat tidak bisa dipanggil dari luar.",
    checklist: [
      "user integrasi khusus, bukan admin (hak user berlaku)",
      "API key, bukan password; masa berlaku/rotasi",
      "JSON-2 karena XML-RPC/JSON-RPC deprecated, dihapus di Odoo 22",
      "satu panggilan = satu transaksi",
      "operasi berlangkah sebagai satu method publik di model",
      "hanya method publik yang bisa dipanggil (_ privat)",
    ] },
]);
