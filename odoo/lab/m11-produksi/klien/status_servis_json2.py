"""Klien eksternal JSON-2: permintaan servis yang masih terbuka (lesson 0038).

API eksternal baru sejak 19.0: POST /json/2/<model>/<method>, autentikasi header "Authorization: bearer <API key>",
satu panggilan = satu transaksi. Hanya pustaka standar (urllib). Kode lab belum dijalankan terhadap Odoo.
Docs 19.0: developer/reference/external_api.rst. Source: addons/rpc/controllers/json2.py.

    export ODOO_URL=http://localhost:8069 ODOO_DB=sinar ODOO_API_KEY=...
    python3 status_servis_json2.py
"""
import json
import os
import urllib.request

URL = os.environ.get("ODOO_URL", "http://localhost:8069")
DB = os.environ.get("ODOO_DB")          # perlu kalau satu server melayani beberapa database
SECRET = os.environ["ODOO_API_KEY"]     # user ditentukan dari API key; login tidak dikirim


def call(model, method, **params):
    """Satu panggilan JSON-2. params = argumen method (keyword), plus ids/context kalau perlu."""
    headers = {
        "Content-Type": "application/json; charset=utf-8",
        "Authorization": f"bearer {SECRET}",
        "User-Agent": "sinar-klien-status/1.0",
    }
    if DB:
        headers["X-Odoo-Database"] = DB
    req = urllib.request.Request(
        f"{URL}/json/2/{model}/{method}", data=json.dumps(params).encode(), headers=headers, method="POST")
    # Status 4xx/5xx → urllib.error.HTTPError; body-nya JSON berisi name, message, arguments, debug.
    with urllib.request.urlopen(req) as resp:
        return json.load(resp)


def main():
    domain = [["state", "in", ["draft", "progress"]]]
    rows = call("sinar.service.request", "search_read", domain=domain,
                fields=["name", "subject", "state", "date_deadline"], order="date_deadline", limit=20)
    for r in rows:
        print(f"{r['name']:<16} {r['state']:<9} {r['date_deadline'] or '-':<10} {r['subject']}")


if __name__ == "__main__":
    main()
