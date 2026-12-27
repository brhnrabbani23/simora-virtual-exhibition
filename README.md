# SIMORA Virtual Gallery — Immersive Digital Exhibition

Website pameran virtual interaktif (*Modern Islamic Digital Exhibition*) untuk proyek akhir Mata Kuliah **Digital Kreatif** Program Studi Sistem Informasi, **Universitas Bina Sarana Informatika (UBSI)**, Tahun Akademik **2026/2027**.

- **Nama Karya:** SIMORA — Sistem Informasi Manajemen Organisasi ROHIS
- **Mitra Implementasi:** SMP Negeri 87 Jakarta
- **Lokasi Pameran Luring:** SMKN 20 Jakarta (Senin, 14 Desember 2026)
- **Aplikasi Live:** https://simoraku.my.id
- **Video Demonstrasi:** https://youtu.be/iNPH_-QnQVo
- **Instagram Resmi:** https://www.instagram.com/besimora.project/

---

## 1. Fitur Utama Galeri Virtual

1. **Dual-Mode Experience (Ruang Paviliun 3D WebGL + Mode Galeri 2D Ringan)**
   - **Ruang 3D Interaktif (Three.js):** Paviliun arsitektur Islami modern berbentuk rotunda heksagonal dengan kubah skylight berusuk emas-navy, 6 lengkungan gerbang Islami (*Zones A–F*), motif lantai geometris halus, papan informasi & 6 tangkapan layar aktual SIMORA, layar teater YouTube + podium aplikasi, 6 plakat anggota tim, serta Standing X-Banner 3D fisik.
   - **Navigasi Intuitif:** Transisi kamera mulus antar-zona lewat bilah 6 zona bawah, denah kompas mini, tombol Zona Sebelumnya/Berikutnya, geser 360° (mouse/sentuh), zoom scroll, tombol `WASD`/Panah, serta klik langsung setiap karya/frame di ruang 3D.
   - **Mode 2D Interaktif & Fallback Otomatis:** Perangkat tanpa dukungan WebGL secara otomatis masuk ke Mode 2D yang ringan dan responsif; pengunjung juga dapat beralih kapan saja melalui tombol **Mode 2D Ringan** di bilah atas.
2. **Enam Zona Pameran Lengkap:**
   - **Zona A — Welcome Area:** Logo resmi UBSI, logo resmi SIMORA, judul galeri, deskripsi singkat, tombol *Start Exploring (Ruang 3D)* dan *Buka Mode Galeri 2D*.
   - **Zona B — About SIMORA:** Latar belakang ROHIS SMPN 87 Jakarta, evolusi Semester 6 → Semester 7, 4 permasalahan nyata mitra, tujuan pengembangan, dan 3 pilar solusi.
   - **Zona C — Product Showcase:** 6 fitur utama + 3 layar pendukung menggunakan tangkapan layar aktual aplikasi Laravel 12 (data siswa asli disamarkan untuk privasi) dengan inspektor detail dan *lightbox*.
   - **Zona D — Live Demonstration:** Pemutar YouTube tersemat (`youtu.be/iNPH_-QnQVo`), tombol buka aplikasi (`simoraku.my.id`), dan 4 langkah alur penggunaan sistem.
   - **Zona E — Our Team:** Profil 6 anggota **Team Bejo** lengkap dengan peran dan kontribusi masing-masing.
   - **Zona F — Documentation & Media:** Flyer, Poster (`@besimora.project`), Standing X-Banner, 6 foto asli pelaksanaan pameran di SMKN 20 Jakarta, metrik survei terverifikasi (43 responden), serta tautan Instagram & YouTube.

---

## 2. Struktur Proyek

Proyek ini berdiri terpisah dari repositori utama SIMORA (`03_SIMORA_SOURCE_CODE/SIMORA`) sehingga tidak mengubah satu baris pun kode aplikasi utama.

```text
10_SIMORA_VIRTUAL_GALLERY/
├── index.html                   # Kerangka HTML5 & overlay interaktif
├── package.json                 # Dependensi Vite & Three.js
├── vite.config.js               # Konfigurasi build statis (base: './')
├── ASSETS_CHECKLIST.md          # Daftar aset terverifikasi & placeholder opsional
├── README.md                    # Panduan instalasi, build & deployment
├── public/
│   └── assets/
│       ├── brand/               # logo-ubsi.png, logo-simora.png
│       ├── screenshots/         # 10 screenshot aktual SIMORA (teroptimasi web)
│       ├── promo/               # flyer.jpg, poster.jpg, x-banner.jpg
│       ├── exhibition/          # 6 foto asli pameran SMKN 20 Jakarta
│       └── team/                # Slot opsional foto potret anggota berizin
├── src/
│   ├── main.js                  # Orkestrator aplikasi, deteksi WebGL & navigasi
│   ├── data/galleryData.js      # Seluruh data terverifikasi 6 zona pameran
│   ├── scene/
│   │   ├── PavilionScene.js     # Arsitektur Paviliun 3D Islami Three.js
│   │   └── textureFactory.js    # Generator tekstur prosedural kanvas (lantai, papan, plakat)
│   ├── styles/gallery.css       # Sistem desain Modern Islamic Digital Exhibition
│   └── ui/
│       ├── zonePanels.js        # Panel interaktif Zona A–F (3D drawer & Mode 2D)
│       └── modalLightbox.js     # Modal detail karya, lightbox & pemutar video
└── dist/                        # Hasil build statis siap publikasi (setelah npm run build)
```

---

## 3. Cara Menjalankan di Komputer Lokal

### Prasyarat
- Node.js v18+ (teruji pada Node.js v26.13.1 & npm v11.20.0).

### Langkah Menjalankan (Development Mode)
```bash
cd c:\SIMORA_DIGITAL_CREATIVE_2026\10_SIMORA_VIRTUAL_GALLERY
npm install
npm run dev
```
Buka browser ke `http://127.0.0.1:5173`.

---

## 4. Panduan Build & Deployment Publik

### Build Produksi Statis
```bash
npm run build
```
Hasil kompilasi statis tersimpan di folder `dist/`. Anda dapat menguji hasil produksi secara lokal dengan:
```bash
npm run preview
```

### Pilihan Platform Deployment Gratis & Publik

1. **Vercel (Direkomendasikan — Paling Cepat):**
   - Unggah folder `10_SIMORA_VIRTUAL_GALLERY` ke repositori GitHub, atau jalankan `npx vercel --prod`.
   - Framework Preset: **Vite** · Build Command: `npm run build` · Output Directory: `dist`.
2. **Netlify (Drag-and-Drop Tanpa Git):**
   - Jalankan `npm run build`, buka [app.netlify.com/drop](https://app.netlify.com/drop), lalu seret folder `dist/` ke browser. Tautan publik HTTPS aktif seketika.
3. **Cloudflare Pages:**
   - Hubungkan repositori GitHub → Build command: `npm run build` → Build output directory: `dist`.
4. **GitHub Pages:**
   - Karena `vite.config.js` sudah memakai `base: './'`, isi folder `dist/` dapat langsung dipublikasikan ke branch `gh-pages` atau folder `docs/`.
5. **Hosting Web Biasa / Subdomain (mis. `gallery.simoraku.my.id`):**
   - Unggah seluruh isi folder `dist/` ke direktori `public_html` atau subfolder pada cPanel/Nginx/Apache. Tidak memerlukan PHP maupun database.
