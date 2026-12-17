// Soal lesson 0020 (track Odoo, modul View & UI): ir.actions.act_window, menuitem dan urutan file data, tombol
// type="object"/"action", ekspresi invisible/readonly/required. Sumber: docs 19.0 Actions, Data files, View
// architectures, Server framework 101 ch. 5, 9, 11; odoo/addons/base/models/ir_ui_view.py, odoo/tools/convert.py,
// odoo/service/model.py 19.0. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "view-action-menu": "View & UI: action window dan menu",
  "view-button-expr": "View & UI: tombol type=object dan ekspresi invisible/readonly/required",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0020-01", lesson: "0020", topic: "view-action-menu", type: "mc",
    prompt: "Manifest memuat <code>views/menus.xml</code> sebelum <code>views/service_request_views.xml</code>, padahal menu memakai action dari file kedua. Apa yang terjadi saat <code>-u</code>?",
    options: {
      a: "Menu dibuat tanpa action lalu disambungkan otomatis setelah semua file dimuat",
      b: "Odoo mengurutkan ulang file data sehingga action selalu dimuat paling dulu",
      c: "Menu dimuat dan action diabaikan, jadi menu tampil kosong untuk user",
      d: "Upgrade gagal karena external ID action belum ada saat menu dimuat",
    },
    answer: "d",
    explain: "convert.py 19.0 (_tag_menuitem) memanggil env.ref(action) saat elemen menu dimuat; file data dimuat berurutan sesuai 'data' manifest, jadi external ID yang belum dimuat membuat upgrade gagal." },
  { id: "0020-02", lesson: "0020", topic: "view-button-expr", type: "mc",
    prompt: "Form punya <code>&lt;button name=\"_action_start\" type=\"object\"/&gt;</code>. Apa yang terjadi saat addon di-upgrade?",
    options: {
      a: "Validasi view menolak tombol karena method privat tidak boleh dipanggil",
      b: "Tombol tampil, tetapi diam saja tanpa pesan saat diklik user",
      c: "Odoo diam-diam memanggil <code>action_start</code> yang tanpa garis bawah sebagai gantinya",
      d: "Tombol berjalan normal karena kode server boleh memanggil method privat",
    },
    answer: "a",
    explain: "ir_ui_view.py 19.0 (_validate_tag_button): nama berawalan '_' atau method @api.private ditolak dengan '%(method)s on %(model)s is private and cannot be called from a button'." },
  { id: "0020-03", lesson: "0020", topic: "view-action-menu", type: "mc",
    prompt: "Action punya <code>view_mode</code> <code>kanban,list,form</code> dan context <code>{'search_default_open': 1}</code>. Apa yang dilihat user saat menu diklik?",
    options: {
      a: "List lebih dulu, karena list selalu menjadi tampilan pertama",
      b: "Kanban dengan filter <code>open</code> dari search view sudah aktif",
      c: "Form record baru, karena action tanpa <code>res_id</code> membuat record",
      d: "Kanban kosong, karena context mematikan semua record selain baru",
    },
    answer: "b",
    explain: "Actions 19.0: tipe pertama di view_mode dibuka lebih dulu. View architectures 19.0 (Search defaults): kunci search_default_<name> di context action mengaktifkan filter bernama itu." },
  { id: "0020-04", lesson: "0020", topic: "view-button-expr", type: "mc",
    prompt: "Field <code>serial_number</code> diberi <code>required=\"under_warranty\"</code> di form. Apa yang dijamin oleh atribut ini?",
    options: {
      a: "Import CSV menolak baris garansi tanpa nomor seri yang diisi",
      b: "Database membuat constraint NOT NULL bersyarat pada kolom tabel tersebut",
      c: "Hanya form di browser yang menolak simpan tanpa nomor seri",
      d: "Semua RPC <code>write</code> dari luar juga ikut diperiksa oleh server",
    },
    answer: "c",
    explain: "Ekspresi readonly/required di view dievaluasi di web client. Tutorial 19.0 ch. 11: tidak ada pemeriksaan di server, jadi RPC dan import tetap bisa menulis; aturan wajib ditaruh di model." },
  { id: "0020-oral-1", lesson: "0020", topic: "view-button-expr", type: "oral",
    prompt: "\"Tulis kode: tombol 'Tolak garansi' di header form yang hanya terlihat saat permintaan masih Baru dan <code>under_warranty</code> benar, plus method-nya yang mematikan <code>under_warranty</code>.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "<button name=\"action_reject_warranty\" type=\"object\" string=\"Tolak garansi\"\n        invisible=\"state != 'draft' or not under_warranty\"/>\n\ndef action_reject_warranty(self):\n    self.write({'under_warranty': False})\n    return True\n\nTombol type=\"object\" memanggil method bernama sama pada record saat ini. Method harus publik (tanpa _), kalau tidak validasi view menolaknya; tanpa parameter selain self; bekerja untuk banyak record; dan mengembalikan nilai. invisible adalah ekspresi Python atas field di view: sembunyikan kalau bukan draft atau bukan garansi. Ini hanya UI; kalau aturan wajib, cek juga di method.",
    checklist: [
      "type=\"object\" dengan name = nama method",
      "method publik tanpa awalan _",
      "ekspresi invisible dengan or atas state dan under_warranty",
      "method bekerja untuk semua record di self",
      "return True",
      "invisible hanya UI, aturan wajib dicek di server",
    ] },
  { id: "0020-oral-2", lesson: "0020", topic: "view-action-menu", type: "oral",
    prompt: "\"Jelaskan apa yang terjadi dari user mengklik menu 'Permintaan servis' sampai papan kanban tampil, dan kenapa file menu dimuat terakhir.\" (90 detik)",
    sample: "Menu (ir.ui.menu) menyimpan referensi ke action. Klik menu menjalankan ir.actions.act_window dengan res_model sinar.service.request dan view_mode kanban,list,form; tipe pertama, kanban, dibuka dengan view default model, bersama search view. Context action search_default_open mengaktifkan filter Terbuka. Menu baru tampil kalau user punya hak baca model. Saat addon dimuat, menuitem mencari action dengan env.ref, jadi action harus sudah ada; karena itu file menu paling akhir di 'data'.",
    checklist: [
      "menu menunjuk action",
      "res_model dan view_mode (tipe pertama dibuka)",
      "view default model dipakai kalau tidak ada view_id",
      "search_default_ di context action",
      "menu butuh hak baca model (ACL)",
      "action harus dimuat sebelum menu (env.ref)",
    ] },
]);
