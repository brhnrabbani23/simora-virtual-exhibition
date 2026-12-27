/**
 * Verified exhibition data for SIMORA VIRTUAL GALLERY.
 * Every single fact, metric, screenshot, promotional item, and team role
 * is traced directly to verified workspace sources — zero fabricated claims.
 */

export const PROJECT_META = {
  galleryTitle: 'SIMORA Virtual Gallery',
  shortName: 'SIMORA',
  fullName: 'Sistem Informasi Manajemen Organisasi ROHIS',
  tagline: 'Platform Pengelolaan Organisasi & Monitoring Absensi Sholat Berbasis Web',
  partner: 'SMP Negeri 87 Jakarta',
  exhibitionLocation: 'SMKN 20 Jakarta',
  exhibitionDate: 'Senin, 14 Desember 2026',
  institution: 'Universitas Bina Sarana Informatika',
  program: 'Program Studi Sistem Informasi',
  course: 'Mata Kuliah Digital Kreatif',
  academicYear: '2026/2027',
  teamGroup: 'Team Bejo',
  links: {
    app: 'https://simoraku.my.id',
    youtube: 'https://youtu.be/iNPH_-QnQVo',
    youtubeEmbed: 'https://www.youtube.com/embed/iNPH_-QnQVo?rel=0',
    instagram: 'https://www.instagram.com/besimora.project/',
    instagramHandle: '@besimora.project',
  },
  logos: {
    ubsi: './assets/brand/logo-ubsi.png',
    simora: './assets/brand/logo-simora.png',
  },
};

export const ZONES = [
  {
    id: 'welcome',
    code: 'A',
    name: 'Welcome Area',
    shortLabel: 'Welcome',
    subtitle: 'Gerbang Pameran Digital Kreatif SIMORA',
    angleDeg: 0, // North (-Z)
    description:
      'Selamat datang di ruang pameran virtual interaktif SIMORA — karya proyek akhir Digital Kreatif Program Studi Sistem Informasi UBSI 2026/2027.',
  },
  {
    id: 'about',
    code: 'B',
    name: 'About SIMORA',
    shortLabel: 'About',
    subtitle: 'Latar Belakang, Permasalahan, Tujuan & Solusi',
    angleDeg: 60, // North-East
    description:
      'Pelajari permasalahan nyata manajemen ROHIS SMP Negeri 87 Jakarta, evolusi dari purwarupa Semester 6 menjadi platform Laravel 12 di Semester 7, serta solusi terpadu yang dihadirkan.',
  },
  {
    id: 'showcase',
    code: 'C',
    name: 'Product Showcase',
    shortLabel: 'Showcase',
    subtitle: 'Eksplorasi Fitur & Tangkapan Layar Aktual SIMORA',
    angleDeg: 120, // South-East
    description:
      'Telusuri seluruh modul utama SIMORA melalui tangkapan layar asli aplikasi yang berjalan: Dashboard, Manajemen Anggota, SPK Profile Matching, Rekomendasi Divisi, Absensi QR Code, dan Rekap Kehadiran.',
  },
  {
    id: 'demo',
    code: 'D',
    name: 'Live Demonstration',
    shortLabel: 'Live Demo',
    subtitle: 'Video Demonstrasi YouTube & Akses Aplikasi Langsung',
    angleDeg: 180, // South
    description:
      'Saksikan video demonstrasi resmi SIMORA, pelajari alur penggunaan lintas peran (Pengurus, Pembina, Siswa, dan Publik), serta kunjungi aplikasi langsung di simoraku.my.id.',
  },
  {
    id: 'team',
    code: 'E',
    name: 'Our Team',
    shortLabel: 'Our Team',
    subtitle: 'Enam Anggota Pengembang Tim SIMORA (Team Bejo)',
    angleDeg: 240, // South-West
    description:
      'Kenali enam mahasiswa Program Studi Sistem Informasi UBSI di balik perancangan, pengembangan, pengujian kualitas, media promosi, dan pameran SIMORA.',
  },
  {
    id: 'media',
    code: 'F',
    name: 'Documentation & Media',
    shortLabel: 'Media',
    subtitle: 'Flyer, Poster, X-Banner, Dokumentasi & Kanal Publikasi',
    angleDeg: 300, // North-West
    description:
      'Lihat aset promosi resmi (Flyer, Poster, Standing X-Banner), dokumentasi nyata pelaksanaan Pameran Digital Kreatif di SMKN 20 Jakarta, hasil survei 43 responden, dan tautan publikasi.',
  },
];

export const ABOUT_CONTENT = {
  background:
    'Organisasi Kerohanian Islam (ROHIS) SMP Negeri 87 Jakarta membina karakter religius peserta didik melalui 9 divisi/peminatan (Syiar, PSDM, Sosial, Takmir Musholla, Tilawah, Tahfidz, Da\'i, Seni/Kaligrafi, dan CCI) serta kegiatan pembinaan ibadah harian seperti Salat Zuhur dan Salat Jumat berjamaah lintas kelas VII hingga IX.',
  evolution:
    'SIMORA merupakan pengembangan lanjutan dari purwarupa Semester 6 (ROHIS-MATCH berbasis Python/Streamlit yang dibangun oleh 3 mahasiswa awal). Pada Semester 7 Mata Kuliah Digital Kreatif, tim diperluas menjadi 6 mahasiswa dan membangun ulang sistem secara menyeluruh menggunakan Laravel 12 dan MySQL/MariaDB dengan penambahan modul Absensi Sholat QR Code, impor Excel, manajemen akun pengurus, serta penguatan keamanan.',
  problems: [
    {
      title: 'Pencatatan Masih Manual',
      detail: 'Pendataan anggota dan catatan penilaian sebelumnya masih berbasis kertas sehingga rawan terselip, hilang, dan sulit direkapitulasi cepat.',
    },
    {
      title: 'Penempatan Divisi Subjektif',
      detail: 'Penentuan divisi anggota kerap bergantung pada ingatan/pengamatan tanpa pemetaan kompetensi matematis yang terukur.',
    },
    {
      title: 'Pemantauan Delegasi Lomba Lambat',
      detail: 'Pembina kesulitan mengakses daftar peringkat kompetensi siswa secara instan saat dibutuhkan mendadak untuk delegasi lomba atau evaluasi.',
    },
    {
      title: 'Ketimpangan Distribusi & Rekap Ibadah',
      detail: 'Terjadi penumpukan anggota di divisi tertentu serta belum tersedianya sistem monitoring absensi salat berjamaah berbasis digital.',
    },
  ],
  objectives: [
    'Menyediakan manajemen data anggota terpusat (kelas 7.1–9.6) lengkap dengan impor dan templat Excel.',
    'Menghasilkan rekomendasi penempatan divisi objektif dengan metode Profile Matching (5 kriteria, 9 divisi, presisi DECIMAL 8,4).',
    'Menghadirkan monitoring absensi salat berjamaah berbasis QR Code per sesi dengan pemindaian publik tanpa login siswa.',
    'Menyediakan rekap kehadiran harian/bulanan serta ekspor laporan PDF dan Excel secara instan.',
    'Menerapkan pemisahan hak akses ketat (RBAC), hashing Bcrypt, proteksi sesi per tab, dan pencatatan log aktivitas.',
  ],
  solutions: [
    {
      badge: 'Pilar 1',
      title: 'Manajemen Organisasi & Anggota',
      detail: 'CRUD anggota, validasi NIS unik, dukungan 18 rombel (7.1–9.6), impor massal `.xlsx/.xls/.csv`, dan manajemen akun pengurus.',
    },
    {
      badge: 'Pilar 2',
      title: 'SPK Profile Matching',
      detail: 'Perhitungan GAP, pembobotan 5,0–0,0, NCF (60%) & NSF (40%), penanganan skor seri multi-divisi, dan auto-sync klasemen.',
    },
    {
      badge: 'Pilar 3',
      title: 'Absensi Sholat QR Code',
      detail: 'Generator QR proyektor, regenerasi token, scan kamera/gambar/kode tanpa login siswa, verifikasi NIS+Nama, anti-titip absen, dan live polling 5 detik.',
    },
  ],
};

export const SHOWCASE_FEATURES = [
  {
    id: 'dashboard',
    title: 'Dashboard & Visualisasi Data',
    category: 'Publik · Pengurus · Pembina',
    image: './assets/screenshots/01-dashboard.jpg',
    secondaryImage: './assets/screenshots/02-dashboard-grafik.jpg',
    summary:
      'Menampilkan ringkasan 4 indikator utama (Total Anggota, Total Divisi, Kriteria Penilaian, Sudah Diranking), grafik batang sebaran anggota per divisi berbasis Chart.js v4.4.6, serta peringkat Top 5 Anggota.',
    highlights: [
      'Akses terbuka bagi publik untuk transparansi informasi organisasi',
      'Grafik interaktif sebaran rekomendasi pada 9 divisi/peminatan ROHIS',
      'Panel Aktivitas Terbaru tampil khusus untuk Pengurus & Pembina terautentikasi',
      'Penyelarasan Tahun Ajaran dan jam real-time WIB otomatis',
    ],
    routeRef: 'GET / · DashboardController',
  },
  {
    id: 'anggota',
    title: 'Manajemen Data Anggota & Impor Excel',
    category: 'Khusus Pengurus (role: pengurus)',
    image: './assets/screenshots/06-manajemen-anggota.jpg',
    summary:
      'Pengelolaan data siswa/anggota SMPN 87 Jakarta (NIS unik, Nama, dan 18 rombongan belajar kelas 7.1–9.6) lengkap dengan impor massal Excel (`.xlsx/.xls/.csv`) dan unduh templat resmi.',
    highlights: [
      'Operasi CRUD lengkap dalam transaksi basis data yang aman (cascade delete)',
      'Deteksi kolom otomatis saat impor Excel & pembuatan NIS otomatis bila kosong',
      'Validasi ketat anti-duplikasi NIS dan sanitasi karakter anti-XSS/formula injection',
      'Catatan privasi: nama & NIS siswa asli disamarkan (blur) pada tampilan pameran',
    ],
    routeRef: 'GET /anggota · AnggotaController',
  },
  {
    id: 'profile-matching',
    title: 'SPK Profile Matching — Cek Hasil Individu',
    category: 'Kalkulasi Pembina · Tampilan Publik',
    image: './assets/screenshots/04-profile-matching.jpg',
    summary:
      'Mesin Sistem Pendukung Keputusan menghitung selisih GAP 5 kriteria (Kemampuan Tilawah, Hafalan Surat, Syiar/Public Speaking, Bakat Seni Islami, Kedisiplinan/Komitmen) terhadap profil ideal 9 divisi.',
    highlights: [
      'Konversi bobot GAP (0 → 5,0 hingga ≤ -5 → 0,0) dengan NCF 60% dan NSF 40%',
      'Presisi skor ditingkatkan ke DECIMAL(8,4) pada basis data Laravel 12',
      'Menampilkan persentase kecocokan, nilai karakter (NCF), dan alasan rekomendasi',
      'Sinkronisasi klasemen otomatis saat Pembina memperbarui nilai kriteria',
    ],
    routeRef: 'ProfileMatchingService · PenilaianController',
  },
  {
    id: 'rekomendasi',
    title: 'Rekomendasi Divisi, Klasemen & Ekspor',
    category: 'Tampilan Publik · Ekspor Pembina & Pengurus',
    image: './assets/screenshots/05-klasemen-divisi.jpg',
    summary:
      'Menyajikan tabel klasemen keseluruhan maupun tersaring untuk masing-masing 9 divisi/peminatan, dilengkapi penanganan skor seri multi-divisi serta ekspor laporan PDF dan Excel.',
    highlights: [
      'Filter dinamis per divisi (Syiar, PSDM, Sosial, Takmir, Tilawah, Tahfidz, Da\'i, Kaligrafi, CCI)',
      'Ekspor laporan PDF A4 lanskap (DomPDF v3.1.2) dan Excel (PhpSpreadsheet v5.10.0)',
      'Tombol ekspor dibatasi hanya untuk akun Pengurus dan Pembina',
      'Mendukung identifikasi cepat kandidat delegasi lomba antarsekolah',
    ],
    routeRef: 'GET /hasil-ranking · RankingController',
  },
  {
    id: 'absensi-qr',
    title: 'Monitoring Absensi Sholat Berbasis QR Code',
    category: 'Kelola Pengurus · Scan Publik Siswa',
    image: './assets/screenshots/07-absensi-qr-petugas.jpg',
    secondaryImage: './assets/screenshots/03-scan-qr-publik.jpg',
    summary:
      'Modul presensi Salat Zuhur & Salat Jumat Berjamaah berbasis QR Code per sesi kelas. Pengurus menampilkan QR layar penuh proyektor dan meregenerasi token, sedangkan siswa memindai tanpa perlu login.',
    highlights: [
      'Siswa scan QR via kamera (html5-qrcode), unggah gambar QR, atau input kode token',
      'Verifikasi identitas 2 langkah (NIS + Nama Lengkap + Konfirmasi) dengan validasi kelas',
      'Proteksi anti-duplikasi (UNIQUE id_sesi + kd_siswa) dan anti-titip absen per sesi perangkat',
      'Validasi tanggal tidak boleh lewat & regenerasi token QR (RM-XXXXXXXXXX) sekali klik',
    ],
    routeRef: 'GET /absensi · GET /absen · AbsensiController',
  },
  {
    id: 'rekap-kehadiran',
    title: 'Rekap Kehadiran Live, Harian & Bulanan',
    category: 'Khusus Pengurus (role: pengurus)',
    image: './assets/screenshots/08-rekap-kehadiran.jpg',
    summary:
      'Memantau daftar kehadiran siswa secara real-time (polling JSON 5 detik), pencatatan manual/udzur syar\'i (Hadir, Izin, Sakit, Pengecualian/Haid, Tidak Hadir), serta ekspor rekap sesi dan bulanan.',
    highlights: [
      'Pembaruan metrik hadir, izin/sakit, pengecualian, dan belum hadir otomatis tiap 5 detik',
      'Dukungan status Pengecualian/Udzur Syar\'i yang diperhitungkan adil dalam persentase bulanan',
      'Unduh rekap sesi dalam format PDF dan Excel, serta rekap bulanan Excel per kelas',
      'Terintegrasi dengan modul Kelola Akun Pengurus & Pengaturan Profil (foto GD re-encode)',
    ],
    routeRef: 'GET /absensi/sesi/{id}/live · Export PDF/XLSX',
  },
];

export const EXTRA_SCREENSHOTS = [
  {
    id: 'scan-publik',
    title: 'Antarmuka Scan QR Publik Siswa (Tanpa Login)',
    image: './assets/screenshots/03-scan-qr-publik.jpg',
    caption: 'Siswa dapat memindai QR Code lewat kamera ponsel, mengunggah foto QR, atau memasukkan token manual.',
  },
  {
    id: 'akun-pengurus',
    title: 'Kelola Akun Pengurus (Khusus Pembina)',
    image: './assets/screenshots/09-akun-pengurus.jpg',
    caption: 'Pembina berwenang menambah dan menghapus akun operator pengurus dengan kebijakan sandi Bcrypt minimal 8 karakter.',
  },
  {
    id: 'pengaturan',
    title: 'Pengaturan Profil, Foto & Kredensial',
    image: './assets/screenshots/10-pengaturan.jpg',
    caption: 'Pembaruan profil akun, unggah foto profil (re-encoding GD anti-EXIF), ubah username, dan ganti kata sandi.',
  },
];

export const DEMO_FLOW = [
  {
    step: '01',
    actor: 'Pengurus ROHIS',
    action: 'Kelola Anggota & Buat Sesi Absensi QR',
    detail: 'Login sebagai Pengurus → tambah/impor data siswa via Excel → buat sesi Salat Zuhur/Jumat per kelas → tampilkan QR Code layar penuh dan pantau kehadiran secara live.',
  },
  {
    step: '02',
    actor: 'Siswa SMPN 87 Jakarta',
    action: 'Scan QR Code Tanpa Perlu Login',
    detail: 'Buka menu Scan QR atau pindai langsung QR sesi → masukkan NIS & Nama Lengkap → periksa layar konfirmasi data → kehadiran tercatat instan tanpa duplikasi.',
  },
  {
    step: '03',
    actor: 'Pembina ROHIS',
    action: 'Input Penilaian & Simpan Profile Matching',
    detail: 'Login sebagai Pembina → nilai 5 kriteria siswa (skala 1–5) → tinjau matriks GAP, NCF/NSF & persentase kecocokan 9 divisi → simpan rekomendasi ke klasemen.',
  },
  {
    step: '04',
    actor: 'Publik & Pengelola',
    action: 'Pantau Dashboard, Klasemen & Ekspor Laporan',
    detail: 'Pengunjung publik dapat melihat Dashboard dan Hasil Ranking (read-only), sementara Pembina dan Pengurus dapat mengekspor rekap klasemen dan absensi ke PDF & Excel.',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'burhanudin',
    name: 'Burhanudin Rabbani',
    initials: 'BR',
    role: 'Project Manager',
    phase: 'Tim Semester 6 & 7',
    focus: 'Koordinasi tim, integrasi pekerjaan, penyusunan timeline & rundown pameran, dokumentasi, penyusunan laporan akhir, serta presenter utama.',
    photo: null, // Placeholder: belum tersedia foto potret individual berizin
  },
  {
    id: 'sulthan',
    name: 'Sulthan Adly',
    initials: 'SA',
    role: 'Frontend Developer',
    phase: 'Tim Semester 6 & 7',
    focus: 'Pengembangan tampilan antarmuka web SIMORA, komponen interaktif, responsivitas layar, serta demonstrasi alur presensi QR sisi siswa saat pameran.',
    photo: null,
  },
  {
    id: 'yasyfi',
    name: 'Yasyfi Farhan Yudisthira',
    initials: 'YF',
    role: 'QA & System Optimization',
    phase: 'Tim Semester 6 & 7',
    focus: 'Optimasi & finalisasi sistem, evaluasi skema basis data, pengembangan web, pengujian otomatis & QA, serta penjelasan logika Profile Matching.',
    photo: null,
  },
  {
    id: 'christofer',
    name: 'Christofer Andrew',
    initials: 'CA',
    role: 'Developer dan System Integration',
    phase: 'Bergabung Semester 7',
    focus: 'Pengembangan dan integrasi antarmodul sistem SIMORA serta demonstrasi alur proses organisasi dan Profile Matching pada pameran.',
    photo: null,
  },
  {
    id: 'syifa',
    name: 'Syifa Nur Fadhilah',
    initials: 'SN',
    role: 'Promotional Media Specialist',
    phase: 'Bergabung Semester 7',
    focus: 'Identitas visual SIMORA, desain Flyer, Poster (@besimora.project), Standing X-Banner, produksi video promosi, dokumentasi foto/video, dan publikasi media.',
    photo: null,
  },
  {
    id: 'adrian',
    name: 'Adrian Maulana',
    initials: 'AM',
    role: 'Backend Developer',
    phase: 'Bergabung Semester 7',
    focus: 'Pengembangan logika backend, controller, model, dan validasi data SIMORA serta demonstrasi dashboard dan manajemen anggota sisi admin.',
    photo: null,
  },
];

export const PROMO_MATERIALS = [
  {
    id: 'flyer',
    type: 'Flyer Promosi',
    title: 'Desain Flyer Pameran Karya Digital Kreatif SIMORA',
    image: './assets/promo/flyer.jpg',
    meta: 'Senin, 14 Desember 2026 · 08.00–Selesai · SMKN 20 Jakarta',
  },
  {
    id: 'poster',
    type: 'Poster Digital',
    title: 'Desain Poster Resmi SIMORA (@besimora.project)',
    image: './assets/promo/poster.jpg',
    meta: 'Dipublikasikan untuk sosialisasi media sosial Instagram',
  },
  {
    id: 'xbanner',
    type: 'Standing X-Banner',
    title: 'Desain Standing X-Banner SIMORA (Team Bejo)',
    image: './assets/promo/x-banner.jpg',
    meta: 'Menampilkan fitur unggulan, tangkapan layar dashboard, QR akses & 6 anggota tim',
  },
];

export const EXHIBITION_PHOTOS = [
  {
    id: 'ex-1',
    title: 'Persiapan Area Pameran & Standing X-Banner',
    image: './assets/exhibition/01-booth-persiapan.jpg',
    meta: 'SMKN 20 Jakarta · 14 Desember 2026, 08:28 WIB',
  },
  {
    id: 'ex-2',
    title: 'Audiens Siswa Kelas X & XII SMKN 20 Jakarta',
    image: './assets/exhibition/02-audiens-smkn20.jpg',
    meta: 'Auditorium SMKN 20 Jakarta · 14 Desember 2026, 08:24 WIB',
  },
  {
    id: 'ex-3',
    title: 'Presentasi Latar Belakang Masalah & Solusi',
    image: './assets/exhibition/03-presentasi-materi.jpg',
    meta: 'Sesi Pemaparan Materi · 14 Desember 2026, 08:36 WIB',
  },
  {
    id: 'ex-4',
    title: 'Demonstrasi Langsung (Live Demo) Aplikasi SIMORA',
    image: './assets/exhibition/04-live-demo-simora.jpg',
    meta: 'Live Demo pada Layar Proyektor · 14 Desember 2026, 08:49 WIB',
  },
  {
    id: 'ex-5',
    title: 'Sesi Interaksi & Tanya Jawab bersama Pengunjung',
    image: './assets/exhibition/05-interaksi-siswa.jpg',
    meta: 'Pendampingan & Uji Coba · 14 Desember 2026, 08:54 WIB',
  },
  {
    id: 'ex-6',
    title: 'Foto Bersama Tim SIMORA, Perwakilan Sekolah & Audiens',
    image: './assets/exhibition/06-foto-bersama-tim.jpg',
    meta: 'Penutupan Pameran Digital Kreatif · 14 Desember 2026',
  },
];

// Verified metrics strictly from workspace CSV & confirmed analytics (20 Dec 2026)
export const VERIFIED_METRICS = [
  { label: 'Responden Survei Aktual', value: '43', note: 'Google Form anonim (14–15 Des 2026)' },
  { label: 'Skor Rata-Rata Survei', value: '4,04 / 5', note: 'Indeks penerimaan 80,75% (Q02 n=42)' },
  { label: 'Dukungan Keberlanjutan', value: '93,0%', note: 'Sangat mendukung & mendukung positif' },
  { label: 'Pengujian Otomatis Lulus', value: '62 / 62', note: 'PHPUnit & Vitest (QA 29 Nov 2026)' },
];
