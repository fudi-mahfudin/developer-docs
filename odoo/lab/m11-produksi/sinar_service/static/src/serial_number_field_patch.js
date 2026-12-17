// Patch widget OWL sederhana (lesson 0045). Kode lab belum dijalankan di Odoo.
// Dimuat lewat bundle web.assets_backend (kunci 'assets' di __manifest__.py). File di static/src diproses Odoo
// sebagai modul JS native: import/export biasa, nama modul @sinar_service/serial_number_field_patch
// (docs 19.0 frontend/javascript_modules.rst).
//
// Tujuan: nomor seri di form permintaan servis langsung tampil huruf besar setelah diketik, sama dengan normalisasi
// di server (create/write, lesson 0016). Server tetap sumber kebenaran; patch ini hanya kenyamanan di UI.
//
// patch(objek, ekstensi) mengubah objek di tempat; method ekstensi boleh memanggil super (docs 19.0
// frontend/patching_code.rst; addons/web/static/src/core/utils/patch.js). Yang di-patch adalah prototype: patch
// kelas langsung hanya mengubah properti static.
//
// PERHATIAN: CharField dipakai SEMUA field Char/Text di seluruh backend. Karena itu patch dibatasi ke satu model dan
// satu field. Kalau view-nya milik addon sendiri, subclass + widget baru (widget="...") lebih bersih (lesson 0045).
import { patch } from "@web/core/utils/patch";
import { CharField } from "@web/views/fields/char/char_field";

patch(CharField.prototype, {
    // CharField.parse(value) dipanggil useInputField saat input berubah (blur/commit), sebelum record.update.
    parse(value) {
        const parsed = super.parse(value);
        if (this.props.record.resModel === "sinar.service.request" && this.props.name === "serial_number") {
            return parsed.toUpperCase();
        }
        return parsed;
    },
});
