# Opsional (lesson 0007): image turunan yang menambah debugpy. Kode lab belum dijalankan di Odoo.
# Dipakai oleh ../compose.debug.yaml; tag sama dengan compose.yaml.
FROM odoo:19.0-20261215
USER root
# python3-debugpy ada di repositori universe Ubuntu noble (packages.ubuntu.com/noble/python3-debugpy). Image resmi
# sudah memasang paket universe lain (python3-watchdog), jadi apt bisa menemukannya tanpa pip.
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3-debugpy \
    && rm -rf /var/lib/apt/lists/*
USER odoo
