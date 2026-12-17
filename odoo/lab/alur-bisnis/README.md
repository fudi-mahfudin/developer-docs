# Lab modul 7 (Alur bisnis): transkrip `odoo shell`

Folder ini **bukan snapshot addon**. Modul Alur bisnis (lesson 0026–0029) tidak menambah kode ke `sinar_service`; snapshot terakhir tetap `m06-security/`, dan modul 8 melanjutkan dari sana. Isinya empat skrip yang dipotong menjadi transkrip di bagian **Lab (baca)** setiap lesson:

| Skrip | Lesson | Alur |
|---|---|---|
| `0026_quote_to_cash.py` | 0026 | quotation → sales order → delivery → invoice |
| `0027_procure_to_pay.py` | 0027 | RFQ → purchase order → receipt → vendor bill |
| `0028_inventory.py` | 0028 | lokasi, picking, `stock.move`, quant, inventory adjustment, rule, reordering rule |
| `0029_accounting.py` | 0029 | `account.move` dan barisnya, posting, payment, rekonsiliasi |

Skrip ini **belum dijalankan** di Odoo sungguhan oleh penulis materi; contoh hasil di lesson berlabel "ilustrasi". Nomor dokumen, jumlah, dan nama akun di mesin Anda akan berbeda.

## Opsional: menjalankannya

Skrip memakai data demo `sale_management`, `purchase`, `stock`, dan `account`, bukan addon lab. Data demo hanya dimuat saat database **baru** dibuat dengan `--with-demo` (sejak 18.3 tidak lagi default). Dari folder `odoo/lab/`:

```
docker compose run --rm odoo -- -d alur --with-demo -i sale_management,purchase,stock,account --stop-after-init
docker compose exec -T odoo odoo shell -d alur < alur-bisnis/0026_quote_to_cash.py
```

`-T` mematikan TTY, sehingga `odoo shell` membaca stdin sebagai skrip dan menjalankannya dengan `exec` alih-alih membuka REPL (`odoo/cli/shell.py`, `console`). Environment shell memakai user superuser, dan transaksinya di-rollback di akhir sesi: setiap skrip berdiri sendiri dan tidak meninggalkan data. Untuk mencoba baris per baris, buka REPL (`docker compose exec odoo odoo shell -d alur`) lalu tempel bagian yang ingin dicoba.
