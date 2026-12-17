# Klien eksternal (lesson 0038)

Skrip Python biasa yang memanggil Odoo dari luar, **bukan addon** (tidak di-mount ke `/mnt/extra-addons` dan tidak punya `__manifest__.py`). Hanya pustaka standar Python. Kode belum dijalankan terhadap Odoo sungguhan.

| File | API | Autentikasi |
|---|---|---|
| `status_servis_xmlrpc.py` | XML-RPC `/xmlrpc/2/common` + `/xmlrpc/2/object` (`execute_kw`) | login + password atau API key, ditukar menjadi `uid` |
| `status_servis_json2.py` | JSON-2 `/json/2/<model>/<method>` (baru di 19.0) | header `Authorization: bearer <API key>` |

XML-RPC dan JSON-RPC (`/xmlrpc`, `/xmlrpc/2`, `/jsonrpc`) deprecated sejak 19.0 dan dijadwalkan dihapus di Odoo 22; setiap panggilan mencatat peringatan di log server. Untuk integrasi baru, pakai JSON-2.

Membuat API key: avatar → Preferences → Account Security → New API Key (masa berlaku maksimal tiga bulan). Simpan di environment variable, jangan di skrip:

```sh
export ODOO_URL=http://localhost:8069 ODOO_DB=sinar ODOO_LOGIN=admin ODOO_API_KEY=...
python3 status_servis_xmlrpc.py
python3 status_servis_json2.py
```

User yang dipakai sebaiknya user integrasi khusus dengan group sekecil mungkin (mis. Teknisi), bukan admin: semua ACL dan record rule user itu berlaku.
