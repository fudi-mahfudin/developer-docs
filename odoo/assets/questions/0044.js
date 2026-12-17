// Soal lesson 0044 (track Odoo, modul Produksi): versi manifest (adapt_version, latest_version vs installed_version,
// -u wajib), migration script (migrations/<versi>/{pre,post,end}-*.py, migrate(cr, version), kapan jalan, fase,
// _init_column, kolom lama tidak dihapus, SQL vs ORM, idempoten), backup/restore (odoo db dump/load, dump.sql +
// filestore + manifest.json, pg_dump + filestore, neutralize, database manager di produksi).
// Sumber: docs 19.0 developer/reference/upgrades/upgrade_scripts.rst, administration/on_premise/deploy.rst;
// odoo/modules/migration.py, loading.py, module.py, odoo/orm/models.py, fields.py, odoo/service/db.py, odoo/cli/db.py,
// odoo/cli/neutralize.py, odoo/addons/base/models/ir_module.py, odoo/addons/base/data/neutralize.sql 19.0.
// Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "prod-migration": "Produksi: versi manifest, migration script, upgrade",
  "prod-backup-restore": "Produksi: backup, restore, neutralize",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0044-01", lesson: "0044", topic: "prod-migration", type: "mc",
    prompt: "<code>sinar_service</code> terpasang di versi <code>19.0.1.6.0</code>. Manifest baru berversi <code>19.0.1.7.0</code> dan ada file <code>migrations/19.0.1.7.0/post-fill_closed_by.py</code>. Kapan <code>migrate()</code> di file itu dijalankan?",
    options: {
      a: "Saat server restart, begitu Odoo melihat versi manifest berubah",
      b: "Saat Update Apps List, karena daftar modul membaca manifest",
      c: "Saat -i sinar_service di database baru, sesudah tabel dibuat",
      d: "Saat -u sinar_service, sesudah model dimuat dan kolom dibuat",
    },
    answer: "d",
    explain: "odoo/modules/migration.py 19.0: skrip hanya untuk addon berstatus 'to upgrade' (L133-L135, L149-L152) dan versi folder harus > versi terpasang dan <= versi manifest (compare, L196-L209). loading.py: fase post dipanggil sesudah init_models dan load_data (L232). Update Apps List hanya menghitung modul yang bisa di-upgrade (ir_module.py L820), restart tidak meng-upgrade apa pun." },
  { id: "0044-02", lesson: "0044", topic: "prod-backup-restore", type: "mc",
    prompt: "Backup produksi hanya berisi <code>pg_dump</code> database <code>sinar</code>. Setelah di-restore ke server baru, apa yang hilang?",
    options: {
      a: "Lampiran dan gambar, karena isinya ada di filestore, bukan di database",
      b: "Semua user dan password, karena keduanya disimpan di file odoo.conf lokal",
      c: "Semua addon terpasang, karena daftar modul disimpan di dalam folder image",
      d: "Tidak ada, karena pg_dump juga ikut menyalin seluruh isi volume /var/lib/odoo",
    },
    answer: "a",
    explain: "Isi lampiran disimpan di filestore data_dir/filestore/<db> (config.py filestore). Backup database manager dan `odoo db dump` format zip berisi dump.sql + folder filestore + manifest.json (odoo/service/db.py dump_db L284-L309). Docs deploy.rst: backup harian database dan filestore." },
  { id: "0044-03", lesson: "0044", topic: "prod-migration", type: "mc",
    prompt: "Versi 19.0.1.7.0 menambah <code>closed_by_id = fields.Many2one('res.users', readonly=True, copy=False)</code>, tanpa compute dan tanpa default. Setelah <code>-u</code> tanpa migration script, apa isi kolom itu untuk 500 permintaan lama?",
    options: {
      a: "Diisi user admin, karena Odoo memakai SUPERUSER_ID sebagai nilai awal",
      b: "Dihitung ulang dari user_id, karena Odoo menebak dari field sejenis",
      c: "NULL semua, karena _init_column hanya mengisi nilai default milik field",
      d: "Error saat upgrade, karena kolom baru wajib punya nilai default",
    },
    answer: "c",
    explain: "fields.py 19.0 update_db_notnull: kolom baru di tabel berisi → model._init_column (L1149-L1159). models.py _init_column (L3143-L3166) memakai field.default; tanpa default, nilainya None dan UPDATE tidak dijalankan. Field compute tersimpan yang baru memang dihitung untuk semua record (_auto_init L3228-L3245), field biasa tidak." },
  { id: "0044-04", lesson: "0044", topic: "prod-backup-restore", type: "mc",
    prompt: "Anda me-restore backup produksi ke database <code>sinar_staging</code> untuk menguji upgrade. Apa risiko utama kalau langkah <code>neutralize</code> dilewati?",
    options: {
      a: "Database staging menolak login karena UUID-nya sama persis dengan produksi",
      b: "Cron dan server email aktif, staging bisa mengirim email pelanggan",
      c: "Filestore staging langsung terhapus karena nama database berbeda dari aslinya",
      d: "Upgrade di staging otomatis ikut diterapkan ke database produksi asli",
    },
    answer: "b",
    explain: "odoo/addons/base/data/neutralize.sql 19.0: menonaktifkan server email (dan menambah server dummy), menonaktifkan semua cron kecuali autovacuum, menandai database.is_neutralized, mematikan webhook. Addon lain (mis. mail) menambah neutralize.sql sendiri. Jalankan dengan `odoo neutralize -d <db>` atau `odoo db load -n`." },
  { id: "0044-oral-1", lesson: "0044", topic: "prod-migration", type: "oral",
    prompt: "\"Tulis kode: sinar_service 19.0.1.8.0 mengganti nama field <code>manager_note</code> menjadi <code>internal_note</code>. Tulis migration script yang menjaga isinya, sebutkan path file dan fase yang Anda pilih, dan jelaskan kenapa bukan fase lain.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "# sinar_service/migrations/19.0.1.8.0/pre-rename_manager_note.py\nimport logging\n\n_logger = logging.getLogger(__name__)\n\n\ndef migrate(cr, version):\n    cr.execute(\"\"\"\n        ALTER TABLE sinar_service_request\n        RENAME COLUMN manager_note TO internal_note\n    \"\"\")\n    _logger.info(\"manager_note -> internal_note (dari %s)\", version)\n\n# Fase pre: jalan SEBELUM model versi baru dimuat. Kalau ditunda ke post, Odoo sudah membuat kolom\n# internal_note kosong, dan kolom manager_note lama tidak dihapus: datanya tertinggal di kolom yatim.\n# Manifest dinaikkan ke 19.0.1.8.0 (nama folder = versi), lalu -u sinar_service. Backup dulu.",
    checklist: [
      "path migrations/19.0.1.8.0/ (versi lengkap, sama dengan manifest)?",
      "nama file berawalan pre-?",
      "fungsi migrate(cr, version) dengan cr.execute SQL?",
      "ALTER TABLE ... RENAME COLUMN (bukan ORM)?",
      "alasan pre: kolom baru belum dibuat; kolom lama tidak dihapus Odoo?",
      "naikkan versi manifest, -u, dan backup sebelum upgrade?",
    ] },
  { id: "0044-oral-2", lesson: "0044", topic: "prod-backup-restore", type: "oral",
    prompt: "\"Jelaskan prosedur Anda untuk meng-upgrade addon di server produksi klien, dari backup sampai server kembali melayani user, termasuk cara menguji restore.\" (90 detik)",
    sample: "Pertama backup: database dan filestore, karena lampiran ada di filestore. Di lab bisa satu perintah, odoo db dump, yang membuat zip berisi dump.sql, filestore, dan manifest.json. Di produksi, database manager dimatikan (list_db = False), jadi saya pakai pg_dump dari container db dan menyalin folder filestore/sinar. Backup disalin ke tempat lain. Lalu saya uji restore ke database staging, misalnya dengan odoo db load -n, yang sekaligus menjalankan neutralize supaya cron dan email mati, dan menjalankan -u di staging dulu. Kalau aman, di produksi: build image baru, stop service odoo supaya tidak ada user yang menulis, jalankan -u sinar_service dengan --stop-after-init lewat docker compose run, cek log baris Running upgrade dan error, lalu up -d lagi. Kalau gagal, restore backup dan jalankan image lama.",
    checklist: [
      "backup database DAN filestore?",
      "alat: odoo db dump (zip) atau pg_dump + salin filestore?",
      "uji restore ke staging lebih dulu?",
      "neutralize di staging (cron/email mati)?",
      "stop odoo, run -u ... --stop-after-init, lalu up lagi?",
      "cek log upgrade dan rencana rollback (restore + image lama)?",
    ] },
]);
