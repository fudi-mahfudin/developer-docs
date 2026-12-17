// Soal lesson 0022 (track Odoo, modul Security): res.groups (privilege_id, implied_ids, user_ids) dan
// ir.model.access.csv (kolom, additive, group kosong, model tanpa ACL, urutan file). Sumber: docs 19.0 Security in
// Odoo, Restrict access to data, Server framework 101 ch. 4; odoo/addons/base/models/res_groups.py, ir_model.py,
// odoo/modules/loading.py 19.0. Lihat assets/README.md di root.
QuestionBank.labelTopics({
  "sec-groups": "Security: res.groups, privilege, implied_ids",
  "sec-acl": "Security: ir.model.access.csv (ACL)",
});
// Urutan registrasi diselang-seling antar topik; posisi jawaban bervariasi dan tidak berulang berturut-turut.
QuestionBank.register([
  { id: "0022-01", lesson: "0022", topic: "sec-acl", type: "mc",
    prompt: "User ada di group A (ACL model X: 1,0,1,0) dan group B (ACL model X: 0,1,0,0). Hak apa yang ia punya atas model X?",
    options: {
      a: "Hanya hak dari group yang dibuat paling akhir",
      b: "Tidak ada hak, karena kedua baris saling bertentangan",
      c: "Baca, tulis, dan buat: gabungan semua baris ACL",
      d: "Hanya baca, karena hak paling sempit yang menang",
    },
    answer: "c",
    explain: "Docs 19.0 Security in Odoo, Access Rights: 'Access rights are additive, a user's accesses are the union of the accesses they get through all their groups.'" },
  { id: "0022-02", lesson: "0022", topic: "sec-groups", type: "mc",
    prompt: "Group Manajer Servis punya <code>implied_ids</code> ke group Teknisi. Apa akibatnya bagi user yang dimasukkan ke Manajer Servis?",
    options: {
      a: "Ia juga anggota Teknisi dan memperoleh semua haknya",
      b: "Ia kehilangan hak Teknisi supaya perannya tidak tumpang-tindih",
      c: "Ia harus dimasukkan manual ke Teknisi oleh administrator",
      d: "Ia hanya mendapat menu Teknisi, tanpa hak model",
    },
    answer: "a",
    explain: "res_groups.py 19.0: implied_ids = 'Users of this group are also implicitly part of those groups'; all_group_ids user (yang dipakai has_group dan ACL) memuat group yang di-imply." },
  { id: "0022-03", lesson: "0022", topic: "sec-acl", type: "mc",
    prompt: "Sebuah baris <code>ir.model.access.csv</code> ditulis dengan kolom <code>group_id:id</code> kosong. Siapa yang mendapat hak dari baris itu?",
    options: {
      a: "Tidak ada, baris tanpa group diabaikan saat dimuat",
      b: "Hanya superuser, karena group kosong berarti akses teknis",
      c: "Hanya user internal, karena portal selalu butuh group",
      d: "Setiap user, termasuk portal dan public, tanpa kecuali",
    },
    answer: "d",
    explain: "Docs 19.0: 'an empty group_id means the ACL is granted to every user (non-employees e.g. portal or public users)'; _get_allowed_models memakai a.group_id IS NULL OR a.group_id IN (...)." },
  { id: "0022-04", lesson: "0022", topic: "sec-groups", type: "mc",
    prompt: "Kode lama dari Odoo 18 menulis <code>&lt;field name=\"users\" .../&gt;</code> dan <code>category_id</code> pada record <code>res.groups</code>. Apa padanannya di 19.0?",
    options: {
      a: "Tetap sama seperti di 18.0",
      b: "<code>user_ids</code> dan <code>privilege_id</code> ke <code>res.groups.privilege</code>",
      c: "<code>group_ids</code> dan <code>category_id</code> ke <code>ir.module.category</code>",
      d: "<code>member_ids</code> dan <code>app_id</code> ke <code>ir.module.module</code>",
    },
    answer: "b",
    explain: "res_groups.py 19.0: user_ids (Many2many ke res.users) dan privilege_id (Many2one ke res.groups.privilege, yang punya category_id). Di 18.0 res.groups masih punya users dan category_id." },
  { id: "0022-oral-1", lesson: "0022", topic: "sec-acl", type: "oral",
    prompt: "\"Tulis kode: addon menambah model <code>sinar.service.visit</code> (jadwal kunjungan). Teknisi boleh membaca dan mengubah, tidak boleh membuat atau menghapus; Manajer Servis boleh semuanya. Tulis baris <code>ir.model.access.csv</code>-nya dan sebutkan di mana file itu ditaruh di manifest.\" (tulis di kertas, lalu jelaskan 90 detik)",
    sample: "id,name,model_id:id,group_id:id,perm_read,perm_write,perm_create,perm_unlink\naccess_sinar_service_visit_technician,sinar.service.visit.technician,model_sinar_service_visit,group_sinar_service_technician,1,1,0,0\naccess_sinar_service_visit_manager,sinar.service.visit.manager,model_sinar_service_visit,group_sinar_service_manager,1,1,1,1\n\nHeader CSV mengikuti field ir.model.access. model_id:id = model_sinar_service_visit: titik di _name jadi garis bawah. Group addon sendiri ditulis tanpa prefiks. Teknisi 1,1,0,0; manajer 1,1,1,1. Tidak ada baris tanpa group. File ada di security/, didaftarkan di 'data' sesudah file XML group, lalu -u.",
    checklist: [
      "header delapan kolom dengan model_id:id dan group_id:id",
      "model_sinar_service_visit (titik jadi garis bawah)",
      "teknisi 1,1,0,0 dan manajer 1,1,1,1",
      "setiap baris punya group (kosong = semua user)",
      "file di 'data' sesudah file yang mendefinisikan group",
      "perlu -u supaya CSV dimuat",
    ] },
  { id: "0022-oral-2", lesson: "0022", topic: "sec-groups", type: "oral",
    prompt: "\"Manajer ingin seorang teknisi senior tidak bisa menghapus baris suku cadang, padahal grup Teknisi punya hak unlink. Bisakah Anda menambah group baru yang mencabut hak itu? Jelaskan cara kerja ACL, <code>implied_ids</code>, dan apa yang sebaiknya dilakukan.\" (90 detik)",
    sample: "Tidak bisa. ACL additive: hak user adalah gabungan semua baris dari semua group-nya, termasuk group yang di-imply, dan tidak ada baris yang mencabut hak. Selama si teknisi ada di group Teknisi yang punya unlink, ia bisa menghapus. Pilihannya: pecah hak, mis. group Teknisi tanpa unlink dan group lain yang memberi unlink ke yang memang perlu; atau batasi per record dengan record rule untuk operasi unlink. Superuser dan sudo() melewati semuanya.",
    checklist: [
      "tidak bisa mencabut hak lewat group baru",
      "hak = union semua baris dari semua group",
      "group yang di-imply (implied_ids) ikut dihitung",
      "solusi: pecah group sehingga hak unlink hanya di group tertentu",
      "alternatif: record rule per operasi",
      "superuser / sudo() melewati ACL",
    ] },
]);
