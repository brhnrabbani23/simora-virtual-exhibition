# Daftar Aset SIMORA Virtual Gallery (`ASSETS_CHECKLIST.md`)

Seluruh aset pada proyek ini berasal dari sumber asli di workspace (`03_SIMORA_SOURCE_CODE`, `05_PROMOTION_MATERIALS`, `06_EXHIBITION_DOCUMENTATION`, `08_REPORT_WORKSPACE`). Tidak ada screenshot buatan/mockup konseptual, statistik fiktif, atau foto anggota tanpa izin yang digunakan.

---

## 1. Aset Asli yang Sudah Tersedia & Terpasang

| Kategori | File di `public/assets/` | Sumber Asli di Workspace | Status |
|---|---|---|---|
| **Identitas Brand** | `brand/logo-ubsi.png`, `brand/logo-simora.png` | Diekstrak dari `05_PROMOTION_MATERIALS/Flyer/Desain Flyer.jpg` & `Poster/Desain Poster.png` | **Terpasang** |
| **Screenshot Aktual Aplikasi (10 Layar)** | `screenshots/01-dashboard.jpg` s.d. `10-pengaturan.jpg` | Tangkapan layar langsung dari rekaman aplikasi nyata (`05_PROMOTION_MATERIALS/Video/VIDEO PROMOSI.mp4` pada `simoraku.my.id`); nama & NIS siswa asli telah disamarkan (*blur*) untuk privasi | **Terpasang** |
| **Media Promosi (3 Item)** | `promo/flyer.jpg`, `promo/poster.jpg`, `promo/x-banner.jpg` | `05_PROMOTION_MATERIALS/Flyer/`, `Poster/`, `X_Banner/` | **Terpasang** |
| **Dokumentasi Pameran (6 Foto)** | `exhibition/01-booth-persiapan.jpg` s.d. `06-foto-bersama-tim.jpg` | `06_EXHIBITION_DOCUMENTATION/Photos/` & `Attendance/` (14 Desember 2026, SMKN 20 Jakarta) | **Terpasang** |
| **Tautan & Embed Eksternal** | YouTube `youtu.be/iNPH_-QnQVo`, Live App `simoraku.my.id`, Instagram `@besimora.project` | Dikonfirmasi langsung oleh tim proyek | **Terpasang** |

---

## 2. Daftar Aset Opsional yang Masih Perlu Dilengkapi Tim

| No. | Aset | Status Saat Ini di Galeri | Cara Melengkapi |
|---|---|---|---|
| 1 | **Foto Potret Individual 6 Anggota Tim** (`Burhanudin`, `Sulthan`, `Yasyfi`, `Christofer`, `Syifa`, `Adrian`) | Menggunakan **placeholder monogram berbingkai emas** pada Zona E (3D & 2D) karena belum ada foto potret individual dengan persetujuan publikasi di workspace. | Setelah memperoleh izin masing-masing anggota, simpan foto rasio `1:1` (mis. `512×512 px`) di `public/assets/team/<nama>.jpg` lalu isi properti `photo` pada `src/data/galleryData.js` dan aktifkan elemen `<img>` pada kartu tim. |
| 2 | **Screenshot Terpisah Halaman Login & Input Penilaian** *(Opsional)* | Fitur Login dan Input Penilaian dijelaskan dalam narasi & video demo; belum ada tangkapan layar terpisah di folder `screenshots/`. | Ambil tangkapan layar asli halaman `/login` dan `/penilaian` (menggunakan data uji dummy), simpan ke `public/assets/screenshots/`, dan tambahkan ke `EXTRA_SCREENSHOTS` pada `src/data/galleryData.js`. |
| 3 | **File Logo Vector (SVG/PNG Transparan HD) UBSI & SIMORA** *(Opsional)* | Saat ini menggunakan ekstraksi bersih dari Flyer/Poster resmi (`96×98 px` untuk UBSI dan `256×256 px` untuk SIMORA). | Jika tim memiliki berkas logo UBSI/SIMORA resolusi tinggi berlatar transparan, cukup timpa `public/assets/brand/logo-ubsi.png` dan `public/assets/brand/logo-simora.png` lalu jalankan `npm run build`. |
| 4 | **Tautan Publikasi Setelah Deploy** | Proyek siap di-deploy ke Vercel / Netlify / Cloudflare Pages / GitHub Pages. | Setelah diunggah ke hosting statis, salin URL publik SIMORA Virtual Gallery ke **Lampiran 3** dan **Tabel 8** laporan akhir Digital Kreatif! |
