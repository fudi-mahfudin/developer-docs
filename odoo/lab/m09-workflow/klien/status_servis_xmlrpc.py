"""Klien eksternal XML-RPC: daftar permintaan servis yang masih terbuka (lesson 0038).

Dijalankan di luar Odoo dengan Python biasa (hanya pustaka standar). Kode lab belum dijalankan terhadap Odoo.
XML-RPC (/xmlrpc, /xmlrpc/2) dan JSON-RPC (/jsonrpc) deprecated sejak 19.0 dan dijadwalkan dihapus di Odoo 22;
penggantinya JSON-2, lihat status_servis_json2.py. Docs 19.0: developer/reference/external_rpc_api.rst.

    export ODOO_URL=http://localhost:8069 ODOO_DB=sinar ODOO_LOGIN=admin ODOO_API_KEY=...
    python3 status_servis_xmlrpc.py
"""
import os
import xmlrpc.client

URL = os.environ.get("ODOO_URL", "http://localhost:8069")
DB = os.environ["ODOO_DB"]
LOGIN = os.environ["ODOO_LOGIN"]
# API key (Preferences > Account Security) dipakai di tempat password; jangan ditulis di skrip.
SECRET = os.environ["ODOO_API_KEY"]


def main():
    # 1. Layanan common: tanpa login (version) dan login (authenticate → uid, atau False kalau gagal).
    common = xmlrpc.client.ServerProxy(f"{URL}/xmlrpc/2/common")
    print("server:", common.version()["server_version"])
    uid = common.authenticate(DB, LOGIN, SECRET, {})
    if not uid:
        raise SystemExit("login gagal: periksa ODOO_DB, ODOO_LOGIN, ODOO_API_KEY")

    # 2. Layanan object: execute_kw(db, uid, password, model, method, args, kwargs).
    #    Hak akses = hak user itu (ACL, record rule); hanya method publik (tanpa awalan "_").
    models = xmlrpc.client.ServerProxy(f"{URL}/xmlrpc/2/object")
    domain = [("state", "in", ["draft", "progress"])]
    count = models.execute_kw(DB, uid, SECRET, "sinar.service.request", "search_count", [domain])
    rows = models.execute_kw(
        DB, uid, SECRET, "sinar.service.request", "search_read", [domain],
        {"fields": ["name", "subject", "state", "user_id", "date_deadline"], "order": "date_deadline", "limit": 20},
    )
    print(f"{count} permintaan terbuka")
    for r in rows:
        # Many2one dibaca sebagai [id, nama] atau False.
        teknisi = r["user_id"][1] if r["user_id"] else "-"
        print(f"{r['name']:<16} {r['state']:<9} {r['date_deadline'] or '-':<10} {teknisi:<20} {r['subject']}")


if __name__ == "__main__":
    main()
