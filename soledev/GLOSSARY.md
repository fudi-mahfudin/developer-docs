# Sole Dev — Glossary

Kosakata bersama untuk persiapan ronde interview developer satu-satunya di perusahaan non-tech (mid-level). Bagian "Perusahaan dan persona" tetap; istilah lain ditambahkan per lesson oleh agent yang membuat lesson tersebut, dikelompokkan per modul di bawah.

## Perusahaan dan persona

Benang merah semua lesson. Persona lain hanya muncul di mock latihan 0040.

**CV Maju Bersama**:
Perusahaan fiktif: distributor bahan bangunan dengan ±40 staf. Alur kerjanya sekarang memakai Excel bersama dan WhatsApp; developer yang dilamar akan menjadi developer satu-satunya di sana (lesson 0002).
_Avoid_: klien, startup

**Pak Hendra**:
Owner CV Maju Bersama. Bicara soal uang dan waktu, ingin "aplikasi seperti punya kompetitor". Pengambil keputusan akhir soal scope dan anggaran; di mock 0039 interviewer memerankannya (lesson 0002).

**Bu Rina**:
Admin gudang. Stok dicatat di Excel bersama dan sering bentrok saat dua orang mengedit bersamaan (lesson 0002).

**Dodi**:
Sales lapangan. Order dikirim lewat WhatsApp, sinyal di lapangan buruk (lesson 0002).

**Bu Sari**:
Akuntan. Invoice dan rekap piutang dibuat manual, tiap akhir bulan lembur (lesson 0002).

**Prinsip inti track**:
Masalah bisnis dulu, solusi termurah yang menyelesaikannya, dan hanya yang sanggup kamu rawat sendiri (lesson 0001).

## Peran sole dev

Slug topik bank soal modul ini: `peran-peran-rangkap` (0001), `peran-prinsip-inti` (0001), `peran-persona` (0002), `peran-titik-sakit` (0002), `peran-format-ronde` (0003), `peran-ceritakan-saat` (0003).

**Sole developer**:
Developer satu-satunya di perusahaan non-tech. Memegang empat peran rangkap sekaligus, tanpa rekan untuk ditanya saat sistem rusak (lesson 0001).
_Avoid_: one-man army, full-stack (yang hanya menyebut lapisan kode)

**Peran rangkap**:
Empat topi yang dipakai sole developer: analyst (menggali masalah), developer (membangun), ops (backup, monitoring, sistem tetap hidup), dan support (melatih staf, menjawab keluhan). Tidak ada yang boleh "nanti saja" (lesson 0001).

**SaaS**:
Software as a Service: aplikasi siap pakai yang dibayar per bulan dan dijalankan oleh vendornya, misalnya software akuntansi online. Opsi "beli" yang dicek sebelum membangun sendiri (lesson 0001).

**Titik sakit**:
Langkah di alur kerja yang menimbulkan biaya nyata, dinyatakan dalam jam, rupiah, atau pelanggan yang hilang. Sering berakar di hulu alur, bukan di tempat keluhannya terasa (lesson 0002).
_Avoid_: pain point (boleh di catatan pribadi, bukan saat bicara dengan persona)

**Workaround**:
Cara tidak resmi yang dipakai staf untuk menambal kekurangan alat kerja (catatan di luar Excel, telepon konfirmasi). Menyimpan aturan bisnis yang belum tertulis, jadi dipelajari, bukan dihapus (lesson 0002).

**Ronde role-play**:
Ronde interview tempat interviewer memerankan owner atau staf dengan permintaan kabur, lalu menilai cara kandidat menggali, menyepakati scope, dan mengusulkan solusi. Track ini memakai lima babak 45 menit: pembuka, gali kebutuhan, scope + estimasi, solusi + risiko, penutup (lesson 0003).
_Avoid_: case study (yang biasanya berupa soal tertulis)

**Rubrik role-play**:
Lima dimensi penilaian ronde role-play: menggali masalah, bahasa bisnis, scope dan trade-off, solusi yang bisa dirawat, kejujuran dan kendali. Tiap dimensi diberi skor 1–4; lolos kalau total ≥ 15 dari 20 dan tidak ada dimensi bernilai 1 (lesson 0003, 0039, 0040; ringkasannya di `reference/rubrik-role-play.html`).

**Pendekatan berbasis skenario**:
Cara menjawab "ceritakan saat…" tanpa STAR: jujur soal konteks, "pendekatan saya…" dengan skenario CV Maju Bersama, langkah berurutan, dan cara tahu berhasil. Tidak mengklaim pengalaman yang tidak ada (lesson 0003).
_Avoid_: STAR, cerita pengalaman yang dikarang

## Menggali kebutuhan

Slug topik bank soal modul ini: `gali-masalah-di-balik` (0004), `gali-pertanyaan-pembuka` (0004), `gali-kejadian-nyata` (0005), `gali-opini-dan-hipotetis` (0005), `gali-5-whys` (0006), `gali-gejala-vs-akar` (0006), `gali-shadowing` (0007), `gali-data-asli` (0007), `gali-kebutuhan-bertentangan` (0008), `gali-pengambil-keputusan` (0008), `gali-terjemah-jargon` (0009), `gali-hitung-jam-rupiah` (0009), `gali-alat-sketsa` (0010), `gali-validasi-sebelum-kode` (0010), `gali-catatan-kebutuhan` (0011), `gali-playback` (0011).

**Masalah di balik permintaan**:
Penyebab nyata yang membuat persona meminta sebuah fitur ("bikin aplikasi stok" → janji stok yang salah). Permintaan fitur diperlakukan sebagai tebakan obat, bukan spesifikasi (lesson 0004).
_Avoid_: requirement (untuk permintaan yang belum digali)

**Pertanyaan pembuka**:
Tiga pertanyaan menit pertama: pemicu ("apa yang terjadi belakangan ini…?"), yang terdampak ("siapa yang paling repot…?"), dan ukuran selesai ("kalau beres, apa yang terlihat berbeda?"), didahului izin bertanya (lesson 0004).

**Ukuran selesai**:
Hasil yang bisa dicek owner untuk menyatakan masalah beres, misalnya "tidak ada janji barang kosong". Mencegah proyek tanpa ujung seperti "seperti punya kompetitor" (lesson 0004).

**Kejadian terakhir**:
Pertanyaan "kapan terakhir … dan apa yang terjadi?" yang menghasilkan urutan, angka, workaround, dan bukti. Frekuensi ditanyakan sesudahnya (lesson 0005).

**Pertanyaan hipotetis**:
Pertanyaan "kalau nanti…" tentang perilaku di masa depan. Hampir selalu dijawab "iya" dan tidak mengikat; diganti pertanyaan tentang kebiasaan dan kejadian yang sudah terjadi (lesson 0005).
_Avoid_: survei minat, "Ibu mau pakai?"

**Pertanyaan menggiring**:
Pertanyaan yang sudah memuat jawabannya ("pasti repot ya kalau…?"), sehingga persona tinggal setuju dengan tebakan dev (lesson 0005).

**Gejala**:
Hal yang dirasakan dan dikeluhkan (janji stok salah, Bu Rina dimarahi). Uji: kalau hal ini hilang dan keluhannya tetap ada, itu masih gejala (lesson 0006).

**Akar masalah**:
Sebab yang bisa diubah perusahaan dan, kalau diubah, menghentikan gejala. Di CV Maju Bersama: barang keluar tidak bisa dicatat saat terjadi karena file stok terkunci saat dipakai cek stok (lesson 0006).
_Avoid_: "human error", "staf ceroboh"

**5 whys**:
Bertanya "kenapa" berulang dari satu kejadian nyata sampai akar masalah; lima hanya patokan. Ditanyakan dengan kalimat ramah ("biasanya apa yang membuat…?") dan berhenti saat jawabannya bisa diubah dan menghentikan gejala (lesson 0006).

**Shadowing**:
Mengikuti satu orang selama ia bekerja seperti biasa, satu sampai dua jam di waktu tersibuk, mengamati dan mencatat tanpa mengoreksi; pertanyaan disimpan untuk jeda (lesson 0007).
_Avoid_: inspeksi, audit

**Contoh data asli**:
Sampel secukupnya dari data yang benar-benar dipakai (foto buku catatan keluar, salinan Excel, surat jalan, pesan WA), diambil dengan izin, data pelanggan disamarkan. Menguji desain sebelum desain dibuat (lesson 0007).
_Avoid_: data dummy, data karangan

**Stakeholder**:
Setiap orang yang terdampak sistem atau ikut menentukan nasibnya, termasuk yang jarang ditanya seperti admin order dan sopir (lesson 0008).

**Peta stakeholder**:
Tabel siapa yang meminta apa, apa yang sebenarnya ia butuhkan, perannya dalam keputusan, dan cara melibatkannya (lesson 0008).

**Pengambil keputusan**:
Orang yang berhak memutuskan saat kebutuhan stakeholder bertentangan; di CV Maju Bersama, Pak Hendra. Ditanyakan di awal; dev menyajikan trade-off dan boleh merekomendasikan, owner memutuskan (lesson 0008).

**Glosarium bersama**:
Daftar pendek istilah bisnis yang disepakati semua pihak dan dipakai persis di catatan kebutuhan dan layar sistem (lesson 0009).
_Avoid_: kamus teknis

**Stok fisik**:
Barang yang ada di gudang, termasuk titipan (lesson 0009).

**Titipan**:
Barang yang sudah lunas tetapi menunggu diambil pelanggan; di gudang ditandai kertas "TITIPAN", tidak tercatat di Excel stok (lesson 0007, 0009).

**Stok bebas**:
Stok fisik dikurangi titipan dan order yang sudah dijanjikan; satu-satunya angka yang boleh dijanjikan sales (lesson 0009).
_Avoid_: stok (tanpa keterangan), stok aman

**Prototype kertas**:
Sketsa layar dengan pulpen, satu lembar per layar, untuk menguji isian dan urutan dengan pemakai sebenarnya dalam hitungan menit (lesson 0010).

**Mockup**:
Gambar layar yang lebih rapi untuk menguji kata di layar dan persetujuan bentuk; kurang cocok untuk menguji alur karena mengundang pujian (lesson 0010).

**Prototype spreadsheet**:
Spreadsheet online dengan daftar pilihan dan rumus yang dipakai sungguhan beberapa hari untuk menguji kebiasaan dan data; kadang ternyata menjadi solusi termurah (lesson 0010).

**Catatan kebutuhan**:
Satu halaman berisi masalah dengan angka, akar, siapa terdampak dan memutuskan, kebutuhan bernomor, batasan, bukti, keputusan, dan pertanyaan terbuka (lesson 0011).
_Avoid_: SRS, dokumen spesifikasi lengkap

**Karakteristik requirement**:
Daftar periksa tiap kebutuhan dari ISO/IEC/IEEE 29148; yang dipakai di track ini: necessary, unambiguous, singular, complete, feasible, verifiable (lesson 0011).

**Playback**:
Memutar balik pemahaman dengan kata-kata sendiri, dibuka "jadi yang saya tangkap…", berisi masalah, akar, angka, yang terdampak, dan yang belum diketahui, lalu ditutup dengan "apa yang saya lewatkan?" (lesson 0003, 0011).
_Avoid_: "betul, kan?"

**Alur wawancara kebutuhan**:
Pembuka → pemicu dan kejadian terakhir → akar masalah → dampak dalam jam dan rupiah → stakeholder dan pengambil keputusan → playback → langkah berikutnya (lesson 0011).

## Scope & estimasi

Slug topik bank soal modul ini: `scope-user-story` (0012), `scope-acceptance-criteria` (0012), `scope-non-fungsional` (0013), `scope-hak-akses` (0013), `scope-mvp-irisan` (0014), `scope-memotong-scope` (0014), `scope-moscow` (0015), `scope-dampak-vs-usaha` (0015), `scope-belum-sekarang` (0016), `scope-change-request` (0016), `scope-estimasi-rentang` (0017), `scope-cone-of-uncertainty` (0017), `scope-one-pager` (0018), `scope-definisi-selesai` (0018).

**User story**:
Satu kalimat "Sebagai *siapa*, saya ingin *apa*, supaya *manfaat bisnis*", dengan orang nyata dan istilah glosarium bersama. Janji untuk bercakap, bukan spesifikasi; kalau bagian "supaya" tidak bisa diisi, kebutuhannya mungkin tidak perlu (lesson 0012).
_Avoid_: "sebagai user", story teknis ("CRUD stok")

**Acceptance criteria**:
Kondisi "Kalau … maka …" dengan angka dan barang asli, termasuk kasus tidak mulus (stok habis, truk penuh), yang bisa diperiksa dan dicentang owner atau user tanpa membaca kode (lesson 0012).
_Avoid_: "berfungsi dengan baik", kriteria teknis (endpoint, unit test)

**Functional / non-functional requirement**:
Functional: apa yang dilakukan sistem. Non-functional: dalam kondisi apa dan seberapa baik ia bekerja (jumlah user, jam operasional, sinyal, perangkat, siapa boleh lihat apa, kalau sistem mati). Digali dengan pertanyaan tentang kejadian dan akibat, bukan istilah teknis (lesson 0013).
_Avoid_: menanyakan "concurrent users" atau "uptime" ke owner

**Uptime**:
Persentase waktu sistem bisa dipakai. Ke owner ditanyakan sebagai "kalau mati setengah jam, apa yang terjadi?" (lesson 0013).

**Hak akses (siapa boleh lihat apa)**:
Aturan angka mana yang boleh dilihat siapa: harga beli dan margin hanya Pak Hendra dan Bu Sari; harga nego hanya sales pembuat, Bu Sari, Pak Hendra. Mensyaratkan akun per orang (lesson 0013).
_Avoid_: satu akun bersama

**MVP (irisan pertama)**:
Versi terkecil yang menyelesaikan masalah utama untuk orang sungguhan, sebagai irisan tipis satu alur end-to-end (order → stok bebas → muat → Bu Sari), bukan semua modul setengah jadi (lesson 0014).
_Avoid_: "versi jelek dari semuanya", progres dalam persen per modul

**Menipiskan irisan**:
Memotong scope dengan mengurangi lebar (lebih sedikit user, barang, variasi; versi sederhana kebutuhan; langkah manual di belakang) tanpa membuang satu langkah alur (lesson 0014).

**MoSCoW**:
Pengelompokan kebutuhan untuk satu periode: Must (tanpanya periode gagal), Should (penting, ada cara sementara), Could (kalau ada waktu), Won't (disepakati tidak kali ini, bukan tidak pernah) (lesson 0015).

**Dampak vs usaha**:
Menimbang dampak dalam rupiah dan jam staf terhadap usaha dalam minggu kerja dev, termasuk ketergantungan antarpekerjaan. Dev menyajikan pilihan dan rekomendasi; owner yang memutuskan (lesson 0015).
_Avoid_: "mana yang paling penting, Pak?"

**Scope creep**:
Bertambahnya pekerjaan sedikit demi sedikit di tengah jalan tanpa penyesuaian jadwal. Bukan bug terhadap acceptance criteria yang sudah disepakati (lesson 0016).

**"Belum sekarang"**:
Menanggapi permintaan tambahan dengan empat langkah: terima dan tanya kejadiannya, tunjukkan dampak ke jadwal, tawarkan pilihan (sekarang dan mundur, tukar, nanti, cara sementara), owner memutuskan dan dev mencatat (lesson 0016).
_Avoid_: "gampang, Pak" diam-diam; "di luar scope" yang kaku

**Change request**:
Catatan pendek per permintaan baru: dari siapa, apa, kejadian di baliknya, dampak, pilihan, keputusan. Dikirim ke owner dan disimpan di satu tempat (lesson 0016).

**Estimasi rentang**:
Estimasi berbentuk batas bawah–atas ("4–7 minggu") dari potongan pekerjaan kecil, memakai waktu dev yang sebenarnya, disertai asumsi dan risiko tertulis serta titik pembaruan. Untuk rencana owner dipakai batas atas (lesson 0017).
_Avoid_: satu angka yang dikarang di tempat

**Asumsi**:
Hal yang dianggap benar supaya estimasi berlaku (waktu dev, bantuan user, tanpa change request). Kalau asumsi berubah, estimasi diperbarui secara tertulis (lesson 0017, 0018).

**Cone of uncertainty**:
Ketidakpastian estimasi paling besar di awal dan menyempit seiring keputusan dibuat dan pekerjaan berjalan; konsekuensinya, janjikan titik pembaruan, bukan hanya angka (lesson 0017).

**One-pager scope**:
Satu halaman kesepakatan pekerjaan: masalah, tujuan, scope, tidak termasuk, jadwal, estimasi, asumsi, risiko, definisi selesai, pertanyaan terbuka, persetujuan. Dibaca bersama owner dan disetujui tertulis; juga format jawaban take-home (lesson 0018).
_Avoid_: kesepakatan lisan, dokumen spesifikasi tebal

**Definisi selesai**:
Syarat selesai untuk seluruh irisan: acceptance criteria dicentang user, pilot memenuhi ukuran selesai, backup diuji dipulihkan, panduan dan pelatihan siap. Berbeda dari acceptance criteria yang per story (lesson 0018).
_Avoid_: "kode sudah jadi"

**Take-home**:
Tugas interview berupa brief atau transkrip owner yang dijawab dengan one-pager scope dan estimasi; informasi yang hilang ditulis sebagai asumsi, ditutup dengan pertanyaan untuk owner (lesson 0018).

## Keputusan teknis

Slug topik bank soal modul ini: `putus-build-vs-buy` (0020), `putus-kriteria-memilih` (0020), `putus-stack-membosankan` (0021), `putus-managed-service` (0021), `putus-biaya-total` (0022), `putus-vendor-lock-in` (0022), `putus-migrasi-data` (0023), `putus-integrasi` (0023), `putus-catatan-keputusan` (0024), `putus-menjelaskan-keputusan` (0024).

**Build vs buy**:
Memilih antara empat pilihan, dari yang termurah dirawat: spreadsheet saja, SaaS, no-code, build. Mulai dari atas dan turun hanya kalau pilihan di atasnya gagal kriteria. Build untuk bagian yang khas perusahaan, beli untuk yang umum (akuntansi) (lesson 0020).
_Avoid_: build sebagai refleks karena Anda developer

**No-code**:
Alat untuk menyusun form, tabel, dan aturan dengan klik, tanpa menulis kode; biasanya berlangganan per user. Aturan bisnisnya tersimpan di dalam alat, sehingga sulit diuji ulang dan dipindahkan (lesson 0020, 0022).

**Kriteria memilih**:
Syarat yang ditulis sebelum melihat produk, berasal dari kebutuhan yang disepakati (K1–K12, acceptance criteria): masalah utama, aturan khas, biaya total 3 tahun, sanggup dirawat, waktu sampai pilot, data bisa dibawa keluar. Diuji dengan kasus asli di masa coba (lesson 0020).
_Avoid_: menilai dari demo atau brosur

**Stack membosankan**:
Teknologi yang sudah dipakai luas, dikuasai dev, dan mudah dicari penerusnya. Satu aplikasi, satu database, paling banyak satu hal baru per proyek dan hanya untuk masalah nyata. Dicatat di kartu stack beserta yang sengaja tidak dipakai dan syarat tinjau ulangnya (lesson 0021).

**Resume-driven development**:
Memilih teknologi karena bagus untuk CV developer, bukan karena masalahnya membutuhkan (microservices, Kubernetes, aplikasi native untuk sepuluh pengguna) (lesson 0021).
_Avoid_: "biar seperti startup"

**Managed service**:
Layanan yang servernya dirawat penyedia (pembaruan, tambalan keamanan, biasanya backup otomatis). Lebih mahal per bulan daripada server sewaan biasa (VPS), tetapi menghemat jam dev dan tetap ditambal saat dev sakit. Backup-nya tetap harus diuji; akunnya atas nama perusahaan (lesson 0021).

**Biaya total kepemilikan (TCO)**:
Semua biaya solusi selama dipakai, dihitung 3 tahun: langganan, hosting, waktu dev menyiapkan dan merawat (biaya kesempatan walaupun dev sudah digaji), dan biaya keluar. Disajikan per tahun di samping biaya masalahnya (lesson 0022).
_Avoid_: "cuma Rp… sebulan", "gratis, saya yang bikin"

**Vendor lock-in**:
Keadaan ketika pindah dari sebuah produk menjadi sangat mahal (data, logika, kebiasaan, atau orang). Dikurangi dengan memeriksa dan mencoba ekspor, akun atas nama perusahaan, ekspor berkala; untuk build, "vendor"-nya adalah dev (lesson 0022).

**Migrasi data**:
Memindahkan data dari sistem lama: salin tanpa mengubah aslinya, profil dulu, batasi ke irisan, aturan pembersihan disepakati pemilik data, tabel pemetaan, migrasi uji, rekonsiliasi. Angka yang sudah diketahui salah (stok Excel) diganti dari sumber yang dipercaya (hitung fisik) (lesson 0023).

**Data kotor**:
Data lama dengan penulisan ganda, satuan tidak seragam, angka mustahil, dan catatan di sel. Dibersihkan dengan tabel pemetaan nilai lama → nilai baru beserta dasarnya (lesson 0023).

**Rekonsiliasi**:
Mencocokkan jumlah dan total hasil migrasi dengan sumber yang dipercaya (lembar hitung fisik, daftar harga) dan menjelaskan setiap selisih sebelum sistem dipakai (lesson 0023).
_Avoid_: "impornya sukses" sebagai bukti

**Sumber kebenaran**:
Untuk setiap jenis data, satu sistem yang memegang versi resmi; sistem lain hanya menerima salinan. Dasar memilih integrasi; hindari sinkronisasi dua arah (lesson 0023).

**Integrasi**:
Membuat dua sistem bertukar data. Mulai dari tingkat paling sederhana yang cukup: manual, lalu tautan atau impor file, baru API otomatis kalau volume menuntut. Integrasi sederhana gagal dengan terlihat (lesson 0023).

**Catatan keputusan**:
Dokumen pendek per keputusan yang mahal dibalik: tanggal, status, diputuskan oleh, konteks, pilihan yang dipertimbangkan, keputusan, alasan, konsekuensi, tinjau ulang kalau. Disimpan di repositori dan folder perusahaan; saat berubah, tulis catatan baru dan tandai yang lama "Diganti oleh". Versi ringan dari architecture decision record (ADR) (lesson 0024).
_Avoid_: alasan hanya di kepala dev atau di chat WA

**Syarat tinjau ulang**:
Kondisi yang membuat keputusan layak dibuka lagi (misalnya SaaS sudah bisa muat sebagian, ada cabang kedua). Membuat penerus tahu kapan boleh mengganti dan owner tahu kapan pertanyaannya layak dibahas (lesson 0021, 0024).

## Delivery & operasional

Slug topik bank soal modul ini: `ops-rilis-bertahap` (0026), `ops-cutover` (0026), `ops-aturan-3-2-1` (0027), `ops-uji-restore` (0027), `ops-uptime-alert` (0028), `ops-log-error` (0028), `ops-akun-dan-akses` (0029), `ops-mfa-password` (0029), `ops-data-pribadi` (0030), `ops-kebocoran-data` (0030), `ops-triage-insiden` (0031), `ops-postmortem` (0031).

**Rilis bertahap**:
Memindahkan user ke aplikasi baru dalam tahap (uji internal, pilot, cutover), masing-masing dengan kriteria lanjut dan rencana kembali. Lawannya big bang: semua user pindah di hari yang sama (lesson 0026).
_Avoid_: big bang karena "aplikasinya sudah jadi"

**Pilot**:
Tahap ketika sedikit user sungguhan (Dodi dan satu sales pilot) memakai aplikasi untuk pekerjaan sungguhan dalam waktu terbatas, sebelum semua user (lesson 0014, 0026).

**Berjalan paralel**:
Cara lama (Excel stok) tetap dijalankan di samping aplikasi selama pilot, dan angka keduanya dicocokkan setiap sore. Dibatasi waktu dan cakupannya karena ada kerja dobel (lesson 0026).

**Cutover**:
Saat aplikasi menjadi sumber kebenaran untuk semua orang dan cara lama berhenti diperbarui. Excel dibekukan hanya-baca (tidak dihapus), stok awal dari hitung fisik, go/no-go diputuskan owner setelah rekonsiliasi (lesson 0026).

**Kriteria lanjut**:
Syarat yang bisa diperiksa, ditulis sebelum suatu tahap dimulai, untuk memutuskan lanjut ke tahap berikutnya (misalnya nol janji barang kosong selama pilot) (lesson 0026).
_Avoid_: "sepertinya sudah oke"

**Rencana kembali**:
Cara kerja yang disepakati kalau aplikasi tidak bisa dipakai: sales kirim order lewat WA, Bu Rina mencatat di buku catatan keluar, admin order memasukkan setelah pulih (lesson 0026, 0031).

**Aturan 3-2-1**:
Tiga salinan data penting (satu utama, dua backup), di dua jenis media berbeda, satu di luar lokasi (offsite). Ditambah salinan offline terenkripsi untuk melindungi dari ransomware (lesson 0027).

**Uji restore**:
Memulihkan backup sungguhan ke tempat terpisah, mencocokkan datanya, dan mencatat lama pemulihan serta masalah yang ditemukan. Backup yang belum pernah dipulihkan belum terbukti bisa dipakai (lesson 0018, 0027).
_Avoid_: "backup-nya jalan" tanpa bukti

**RPO / RTO**:
Istilah developer untuk berapa banyak data yang paling banyak bisa hilang (recovery point objective) dan berapa lama sampai pulih (recovery time objective). Ke owner disampaikan sebagai dua angka itu, tanpa singkatan (lesson 0027).

**Uptime check**:
Layanan di luar server yang membuka aplikasi dari internet setiap beberapa menit dan mengirim alert kalau gagal. Uptime = persentase waktu aplikasi bisa dibuka (lesson 0028).

**Alert**:
Pemberitahuan otomatis ke dev (atau owner, untuk hal seperti tagihan). Setiap alert harus menuntut tindakan dan punya tindakan tertulis; yang lain masuk laporan berkala (lesson 0028).

**Pemeriksaan bisnis**:
Pemeriksaan otomatis atas hasil kerja, bukan hanya mesin: nol order sampai pukul sembilan di hari kerja, backup tadi malam tidak ada. Menangkap kegagalan diam yang tidak terlihat sebagai error (lesson 0028).

**Log**:
Catatan kejadian aplikasi (waktu, akun, aksi, nomor order, pesan error) untuk menelusuri masalah. Tanpa password dan tanpa menyalin data pelanggan yang tidak perlu, disimpan terbatas (lesson 0028).

**Akun per orang**:
Setiap user punya akun sendiri, tanpa akun bersama per bagian: perubahan tercatat atas nama pembuatnya, hak bisa diatur per orang, dan satu akun bisa ditutup saat orangnya berhenti (K9; lesson 0013, 0029).
_Avoid_: akun "sales" atau "gudang" bersama

**Least privilege**:
Prinsip bahwa hak akses dibatasi pada yang minimum diperlukan untuk tugasnya. Dituangkan dalam matriks hak akses per peran yang disetujui owner (K10, K11; lesson 0029).

**MFA**:
Multi-factor authentication: bukti kedua selain password, misalnya kode dari aplikasi di HP. Wajib dulu di akun layanan dan akun yang melihat harga beli (lesson 0029).

**Password manager**:
Program yang membuat, menyimpan, dan mengisi password unik untuk setiap akun. Password manager perusahaan menyimpan akun layanan dan kunci backup, dengan akses darurat untuk owner (lesson 0027, 0029).

**Offboarding**:
Checklist saat karyawan berhenti: akun dinonaktifkan (bukan dihapus), sesi di HP dikeluarkan, pekerjaan dipindah, password bersama yang ia tahu diganti, dicek ulang seminggu kemudian (lesson 0029).

**UU PDP**:
Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi. Data pribadi = data tentang orang perseorangan yang teridentifikasi atau dapat diidentifikasi (Pasal 1 angka 1) (lesson 0030).

**Subjek Data Pribadi / Pengendali Data Pribadi / Prosesor Data Pribadi**:
Orang yang datanya diproses (pelanggan, karyawan); pihak yang menentukan tujuan dan mengendalikan pemrosesan (CV Maju Bersama); pihak yang memproses atas nama pengendali (Pasal 1 angka 4–6) (lesson 0030).

**Dasar pemrosesan**:
Alasan sah yang wajib dimiliki pengendali untuk memproses data pribadi, misalnya persetujuan eksplisit, pemenuhan perjanjian, atau kewajiban hukum (Pasal 20 UU PDP). Tujuan baru butuh dasar sendiri (lesson 0030).

**Retensi**:
Berapa lama data disimpan; setelah masa retensi berakhir data dihapus atau dimusnahkan, kecuali ditentukan lain oleh peraturan (Pasal 16 ayat (2) huruf g UU PDP). Ditetapkan perusahaan per jenis data (lesson 0030).

**Kebocoran data**:
Kegagalan pelindungan data pribadi. Pengendali wajib memberi tahu subjek dan lembaga secara tertulis paling lambat 3 x 24 jam, minimal memuat data yang terungkap, kapan dan bagaimana, serta upaya penanganan (Pasal 46 UU PDP) (lesson 0030).

**Triage insiden**:
Memilah insiden menurut keparahan (berat, sedang, ringan) dan dampaknya, untuk menentukan apakah semua pekerjaan lain ditinggalkan. Di jam ramai, gangguan pada form order diperlakukan seperti berat (lesson 0031).

**Rollback**:
Mengembalikan aplikasi ke versi sebelumnya yang terbukti jalan. Cara pulih tercepat kalau masalah muncul setelah rilis; akar masalah dicari sesudahnya (lesson 0031).

**Postmortem ringan**:
Catatan satu halaman setelah insiden: dampak, kronologi, penyebab, kenapa lolos, yang berjalan baik, tindakan dengan penanggung jawab dan tanggal. Ditulis tanpa menyalahkan (blameless) (lesson 0031).
_Avoid_: mencari siapa yang salah

## Komunikasi berkelanjutan

Slug topik bank soal modul ini: `kom-update-mingguan` (0033), `kom-kabar-buruk` (0033), `kom-pelatihan-user` (0034), `kom-champion-user` (0034), `kom-satu-pintu` (0035), `kom-batas-respons` (0035), `kom-runbook` (0036), `kom-bus-factor` (0036), `kom-before-after` (0037), `kom-laporan-dampak` (0037).

**Update mingguan**:
Pesan pendek ke owner di hari dan jam yang sama setiap minggu, dengan lima baris tetap: Status, Selesai minggu ini, Minggu depan, Butuh dari Bapak, Risiko. "Selesai" berarti sudah bisa dicoba orang (lesson 0033).
_Avoid_: persen pekerjaan ("backend 80%"), update hanya kalau ditanya

**Kabar buruk lebih awal**:
Menyampaikan hal yang menggeser tanggal, biaya, atau scope hari itu juga, lengkap dengan dampak, dua atau tiga pilihan, saran dev, dan keputusan yang dibutuhkan beserta batas waktunya (lesson 0033).

**Status semangka**:
Hijau di luar, merah di dalam: setiap minggu dilaporkan aman, lalu di akhir ketahuan terlambat jauh, saat owner sudah tidak punya pilihan (lesson 0033).

**Mode latihan**:
Data contoh di aplikasi yang boleh dirusak saat training, tanpa mengubah stok sungguhan (lesson 0034).

**Panduan singkat**:
Satu halaman untuk satu tugas user, berjudul kata kerja ("Kirim order dari HP"), gambar layar asli bernomor, paling banyak enam langkah, satu baris "kalau ragu". Dicetak di tempat kerja dan ada di grup WA (lesson 0034).
_Avoid_: manual lengkap per menu

**Champion user**:
Satu orang per bagian (Dodi untuk sales, Bu Rina untuk gudang, admin order untuk order masuk) yang menjadi tempat bertanya pertama soal cara pakai dan meneruskan error atau permintaan baru ke dev. Waktunya diakui owner (lesson 0034).

**Satu pintu**:
Semua permintaan ke dev berakhir di satu daftar permintaan yang statusnya terlihat semua orang. Permintaan lewat jalur lain tetap diterima, tetapi dev memasukkannya ke daftar; owner lewat pintu yang sama. Darurat tetap lewat telepon (lesson 0035).

**Batas respons**:
Janji kapan peminta mendapat jawaban (bukan kapan selesai), per jenis permintaan: darurat 15 menit di jam kerja, gangguan hari yang sama, permintaan baru 1 hari kerja ("diterima, dibahas Jumat") (lesson 0035).

**Rapat prioritas**:
Pertemuan tetap (Jumat, 30 menit) tempat owner memutuskan urutan permintaan baru dari daftar, dengan perkiraan usaha dan saran dev (lesson 0015, 0035).

**Bus factor**:
Jumlah orang yang harus tiba-tiba hilang (sakit, resign) sebelum sistem tidak bisa lagi dirawat. Untuk sole developer angkanya satu; tugasnya membuat ketergantungan itu tidak mematikan (lesson 0036).

**Runbook**:
Langkah bernomor untuk satu situasi yang bisa terjadi saat dev tidak ada, ditulis untuk orang yang menjalankannya (owner: tombol di HP; dev berikutnya: perintah teknis). Terbukti setelah dijalankan orang lain sekali (lesson 0036).

**Akses darurat**:
Daftar layanan, atas nama siapa, letak kredensial, dan pemegang akses darurat. Password tidak ditulis; semuanya di password manager perusahaan dengan akses darurat owner (lesson 0027, 0036).

**Dev cadangan**:
Developer lepas yang sudah dikenal owner, sudah pernah menjalankan aplikasi dari catatan dev, dan dipanggil menurut aturan di runbook. Aksesnya dibuka owner saat dibutuhkan (lesson 0036).

**Handover**:
Serah terima saat dev resign, selama masa pemberitahuan: dokumen diperbarui, pekerjaan setengah jadi dirapikan, penerus didampingi deploy dan restore, akses dicabut owner dengan checklist offboarding di minggu terakhir (lesson 0036).

**Baseline**:
Angka "sebelum" yang dicatat sebelum perubahan dengan cara yang bisa diulang, misalnya catatan waktu Bu Sari seminggu sebelum cutover (lesson 0037).

**Before/after**:
Perbandingan sebelum dan sesudah dengan ukuran, sumber, dan periode yang sebanding, terhadap masalah yang digali, bukan terhadap pemakaian aplikasi (lesson 0037).
_Avoid_: jumlah order atau user aktif sebagai bukti dampak

**Laporan dampak**:
Satu halaman ke owner: ringkasan tiga baris, tabel sebelum/sesudah dalam jam dan rupiah dengan sumber dan asumsi, atribusi jujur, baris "belum berhasil", perbandingan dengan biaya, dan keputusan berikutnya (lesson 0037).

## Mock

Slug topik bank soal modul ini: `mock-babak-gali` (0039), `mock-babak-scope-solusi` (0039), `mock-persona-baru` (0040), `mock-menilai-diri` (0040).

Cheat sheet penutup track (dibaca ulang menjelang interview): `reference/pertanyaan-penggali.html` (pertanyaan per tahap wawancara 0004–0011 beserta versi buruknya), `reference/template-one-pager.html` (template catatan kebutuhan 0011 dan one-pager scope + estimasi 0017–0018, dengan contoh CV Maju Bersama), `reference/rubrik-role-play.html` (babak dan rubrik 0003 dengan skor 1–4, daftar periksa operasional 0027–0031).

**Titik penilaian**:
Momen di ronde role-play saat interviewer mencatat sinyal kuat atau lemah untuk satu butir rubrik, misalnya pertanyaan pertama, playback, atau saat owner menekan "sebulan bisa, kan?". Di transkrip 0039 setiap titik penilaian diberi catatan yang menyebut butir rubriknya (lesson 0039).

**Skor rubrik**:
Skala 1–4 per dimensi rubrik role-play: 1 sinyal lemah, 2 kuat dan lemah sama banyak, 3 hampir selalu kuat dengan satu-dua selip, 4 kuat konsisten. Total dari 20; lolos kalau total ≥ 15 dan tidak ada dimensi bernilai 1 (lesson 0039, 0040).

**Info rahasia persona**:
Fakta yang dipegang pemeran persona dan hanya keluar kalau kandidat bertanya atau merangkum, beserta aturan pemeran dan tekanan per babak. Kandidat hanya membaca brief (lesson 0040).
_Avoid_: kunci jawaban (info rahasia bukan jawaban, melainkan bahan yang harus digali)

**Mock latihan**:
Ronde 45 menit dengan persona di luar CV Maju Bersama dan timer lima babak, dimainkan dengan agent, teman, atau sendiri dengan rekaman, lalu dinilai dengan rubrik. Hasilnya dicatat sebagai learning record kesiapan ronde, bukan bukti penguasaan topik (lesson 0040).

**Bu Lestari**:
Persona mock latihan: owner UD Karya Mandiri, toko bangunan eceran dengan dua cabang, yang merasa cabang keduanya "bocor". Satu-satunya persona di luar CV Maju Bersama (lesson 0040).
