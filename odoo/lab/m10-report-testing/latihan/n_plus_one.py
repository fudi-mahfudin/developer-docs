# Latihan baca kode (lesson 0041): temukan N+1. BUKAN addon dan tidak diimpor Odoo; potongan ini bisa ditempel ke
# `odoo shell` (env sudah ada) untuk dicoba. Kode lab belum dijalankan di Odoo.
# Untuk setiap potongan, jawab: berapa query kira-kira untuk N record, dan bagaimana membuatnya konstan?
# Jawaban dan pembahasan ada di lesson 0041 (bagian Latihan baca kode). Acuan: docs 19.0 performance.rst
# "Batch operations" dan orm.rst "Record cache and prefetching".


# Potongan A: jumlah permintaan servis per pelanggan, untuk laporan rekap.
def recap_per_partner_a(env, partners):
    result = {}
    for partner in partners:
        result[partner.id] = env['sinar.service.request'].search_count([('partner_id', '=', partner.id)])
    return result


# Potongan B: nama pelanggan dari daftar id yang dikirim klien RPC.
def partner_names_b(env, partner_ids):
    names = []
    for partner_id in partner_ids:
        partner = env['res.partner'].browse(partner_id)
        names.append(partner.name)
    return names


# Potongan C: label untuk setiap baris impor.
def import_tags_c(env, labels):
    tags = env['sinar.service.tag']
    for label in labels:
        tags |= env['sinar.service.tag'].create({'name': label})
    return tags


# Potongan D: nama produk dan teknisi untuk setiap permintaan hasil search.
def request_lines_d(env):
    rows = []
    for req in env['sinar.service.request'].search([('state', '=', 'progress')]):
        rows.append((req.name, req.product_id.name, req.user_id.name))
    return rows


# --- Versi yang sudah diperbaiki (buka sesudah menjawab) ---

def recap_per_partner_a_fixed(env, partners):
    # Satu query GROUP BY untuk semua pelanggan (pola _compute_service_request_count di models/res_partner.py).
    groups = env['sinar.service.request']._read_group([('partner_id', 'in', partners.ids)], ['partner_id'], ['__count'])
    counts = dict(groups)
    return {partner.id: counts.get(partner, 0) for partner in partners}


def partner_names_b_fixed(env, partner_ids):
    # Satu recordset: membaca name di record pertama mengambil name semua record sekaligus (prefetch).
    return env['res.partner'].browse(partner_ids).mapped('name')


def import_tags_c_fixed(env, labels):
    # Satu create untuk banyak dict (create menerima list, @api.model_create_multi).
    return env['sinar.service.tag'].create([{'name': label} for label in labels])
