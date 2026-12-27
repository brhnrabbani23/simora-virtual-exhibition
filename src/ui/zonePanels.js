import {
  ABOUT_CONTENT,
  DEMO_FLOW,
  EXHIBITION_PHOTOS,
  EXTRA_SCREENSHOTS,
  PROJECT_META,
  PROMO_MATERIALS,
  SHOWCASE_FEATURES,
  TEAM_MEMBERS,
  VERIFIED_METRICS,
  ZONES,
} from '../data/galleryData.js';

/**
 * Renders interactive structured content inside the floating 3D Zone Drawer
 * AND renders the complete responsive 2D Interactive Gallery fallback mode.
 */

export function renderDrawerZone(zoneId, containerEl, { onOpenModal, onNavigateZone, onOpenWelcome }) {
  if (zoneId === 'welcome') {
    containerEl.innerHTML = `
      <p style="margin-top:0;">
        Anda berada di <strong>Atrium Utama SIMORA Virtual Gallery</strong>.
        Geser layar untuk melihat sekeliling arsitektur paviliun, atau pilih salah satu dari 6 zona pameran di bawah.
      </p>
      <div class="mini-card-list">
        <div class="mini-card">
          <span class="badge-gold">Identitas Karya</span>
          <h4>${PROJECT_META.shortName} — ${PROJECT_META.fullName}</h4>
          <p>Mitra: <strong>${PROJECT_META.partner}</strong> · Pameran: <strong>${PROJECT_META.exhibitionLocation}</strong> (${PROJECT_META.exhibitionDate}).</p>
        </div>
        <div class="mini-card">
          <span class="badge-blue">Panduan Cepat</span>
          <p>• Klik karya/panel pada dinding 3D untuk memperbesar detail.<br/>
             • Gunakan <strong>Mode 2D Ringan</strong> di pojok kanan atas kapan saja.</p>
        </div>
      </div>
      <div class="action-stack">
        <button type="button" class="btn-action-navy" data-goto="about">Lanjut ke Zona B: About SIMORA →</button>
        <button type="button" class="btn-action-outline" id="btn-drawer-welcome">Kembali ke Layar Pembuka</button>
      </div>
    `;
    containerEl.querySelector('[data-goto]')?.addEventListener('click', (e) => {
      onNavigateZone(e.currentTarget.dataset.goto);
    });
    containerEl.querySelector('#btn-drawer-welcome')?.addEventListener('click', onOpenWelcome);
    return;
  }

  if (zoneId === 'about') {
    containerEl.innerHTML = `
      <div class="mini-card-list">
        <div class="mini-card">
          <span class="badge-gold">Latar Belakang & Evolusi</span>
          <h4>Semester 6 (ROHIS-MATCH) → Semester 7 (SIMORA)</h4>
          <p>${ABOUT_CONTENT.evolution}</p>
        </div>
        <div class="mini-card">
          <span class="badge-blue">Permasalahan Mitra (${PROJECT_META.partner})</span>
          <ul style="margin:6px 0 0;padding-left:18px;font-size:12.5px;">
            ${ABOUT_CONTENT.problems.map((p) => `<li><strong>${p.title}:</strong> ${p.detail}</li>`).join('')}
          </ul>
        </div>
        <div class="mini-card">
          <span class="badge-gold">Solusi Terpadu SIMORA</span>
          <ul style="margin:6px 0 0;padding-left:18px;font-size:12.5px;">
            ${ABOUT_CONTENT.solutions.map((s) => `<li><strong>${s.title}:</strong> ${s.detail}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="action-stack">
        <button type="button" class="btn-action-outline" id="btn-about-full">Baca Selengkapnya (Latar Belakang & Tujuan)</button>
      </div>
    `;
    containerEl.querySelector('#btn-about-full')?.addEventListener('click', () => {
      onOpenModal({ type: 'about' });
    });
    return;
  }

  if (zoneId === 'showcase') {
    containerEl.innerHTML = `
      <p style="margin-top:0;">
        Klik salah satu fitur di bawah atau klik langsung tangkapan layar aktual pada dinding 3D untuk melihat detail teknis dan tampilan penuh.
      </p>
      <div class="exhibit-thumb-grid">
        ${SHOWCASE_FEATURES.map((f, idx) => `
          <button type="button" class="exhibit-thumb-btn" data-feature="${idx}">
            <img src="${f.image}" alt="${f.title}" loading="lazy" />
            <span>${idx + 1}. ${f.title}</span>
          </button>
        `).join('')}
      </div>
      <p style="font-size:11.5px;color:#64748b;margin:10px 0 0;">
        *Seluruh gambar merupakan tangkapan layar aktual aplikasi Laravel 12 (data siswa disamarkan untuk privasi).
      </p>
    `;
    containerEl.querySelectorAll('[data-feature]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onOpenModal({ type: 'feature', index: Number(btn.dataset.feature) });
      });
    });
    return;
  }

  if (zoneId === 'demo') {
    containerEl.innerHTML = `
      <div class="video-frame-wrap">
        <iframe src="${PROJECT_META.links.youtubeEmbed}" title="Video Demonstrasi SIMORA" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div class="action-stack">
        <a href="${PROJECT_META.links.app}" target="_blank" rel="noopener noreferrer" class="btn-action-navy">
          Buka Aplikasi SIMORA (simoraku.my.id) ↗
        </a>
        <a href="${PROJECT_META.links.youtube}" target="_blank" rel="noopener noreferrer" class="btn-action-gold">
          Tonton Video di YouTube ↗
        </a>
      </div>
      <div class="mini-card-list">
        ${DEMO_FLOW.map((st) => `
          <div class="mini-card">
            <span class="badge-blue">Langkah ${st.step} · ${st.actor}</span>
            <h4>${st.action}</h4>
            <p>${st.detail}</p>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  if (zoneId === 'team') {
    containerEl.innerHTML = `
      <p style="margin-top:0;">
        Tim pengembang <strong>SIMORA (${PROJECT_META.teamGroup})</strong> terdiri dari 6 mahasiswa Program Studi Sistem Informasi UBSI. Klik nama anggota untuk detail kontribusi.
      </p>
      <div class="mini-card-list">
        ${TEAM_MEMBERS.map((m, idx) => `
          <button type="button" class="team-mini-item" data-team="${idx}">
            <div class="avatar-monogram">${m.initials}</div>
            <div>
              <div style="font-weight:800;color:#0f275c;font-size:13.5px;">${m.name}</div>
              <div style="font-size:12px;color:#2563eb;font-weight:600;">${m.role}</div>
              <div style="font-size:11px;color:#64748b;">${m.phase}</div>
            </div>
          </button>
        `).join('')}
      </div>
      <p style="font-size:11.5px;color:#64748b;margin:10px 0 0;">
        *Monogram digunakan sebagai placeholder resmi karena foto potret individual berizin belum tersedia di workspace.
      </p>
    `;
    containerEl.querySelectorAll('[data-team]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onOpenModal({ type: 'team', index: Number(btn.dataset.team) });
      });
    });
    return;
  }

  if (zoneId === 'media') {
    containerEl.innerHTML = `
      <p style="margin-top:0;">
        Aset promosi cetak/digital dan dokumentasi nyata Pameran Karya Digital Kreatif di <strong>${PROJECT_META.exhibitionLocation}</strong> (${PROJECT_META.exhibitionDate}).
      </p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <a href="${PROJECT_META.links.instagram}" target="_blank" rel="noopener noreferrer" class="btn-action-navy" style="flex:1;padding:9px 10px;font-size:12px;">
          Instagram ${PROJECT_META.links.instagramHandle} ↗
        </a>
        <a href="${PROJECT_META.links.youtube}" target="_blank" rel="noopener noreferrer" class="btn-action-gold" style="flex:1;padding:9px 10px;font-size:12px;">
          Video YouTube ↗
        </a>
      </div>
      <div style="font-size:12px;font-weight:800;color:#0f275c;margin:8px 0 4px;">Media Promosi Resmi</div>
      <div class="exhibit-thumb-grid" style="grid-template-columns:repeat(3,1fr);">
        ${PROMO_MATERIALS.map((p, idx) => `
          <button type="button" class="exhibit-thumb-btn" data-promo="${idx}">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
            <span>${p.type}</span>
          </button>
        `).join('')}
      </div>
      <div style="font-size:12px;font-weight:800;color:#0f275c;margin:12px 0 4px;">Dokumentasi Pameran (14 Des 2026)</div>
      <div class="exhibit-thumb-grid">
        ${EXHIBITION_PHOTOS.map((ph, idx) => `
          <button type="button" class="exhibit-thumb-btn" data-photo="${idx}">
            <img src="${ph.image}" alt="${ph.title}" loading="lazy" />
            <span>${ph.title}</span>
          </button>
        `).join('')}
      </div>
    `;
    containerEl.querySelectorAll('[data-promo]').forEach((btn) => {
      btn.addEventListener('click', () => onOpenModal({ type: 'promo', index: Number(btn.dataset.promo) }));
    });
    containerEl.querySelectorAll('[data-photo]').forEach((btn) => {
      btn.addEventListener('click', () => onOpenModal({ type: 'photo', index: Number(btn.dataset.photo) }));
    });
  }
}

/**
 * Renders the complete, responsive 2D Interactive Exhibition Mode (fallback & light mode).
 */
export function renderGallery2D(containerEl, { onOpenModal, onSwitchTo3D, webglSupported }) {
  containerEl.innerHTML = `
    <nav class="g2d-subnav" aria-label="Navigasi Zona Mode 2D">
      ${ZONES.map((z) => `<a href="#zone-${z.id}" class="g2d-nav-pill"><strong>${z.code}.</strong> ${z.shortLabel}</a>`).join('')}
    </nav>

    <!-- ZONA A: WELCOME AREA -->
    <section id="zone-welcome" class="g2d-hero">
      <div class="g2d-hero-inner">
        <div class="welcome-logos" style="margin-bottom:18px;">
          <div class="logo-chip">
            <img src="${PROJECT_META.logos.ubsi}" alt="Logo Resmi UBSI" />
            <span>${PROJECT_META.institution}</span>
          </div>
          <span class="logo-divider"></span>
          <div class="logo-chip">
            <img src="${PROJECT_META.logos.simora}" alt="Logo Resmi SIMORA" />
            <span>SIMORA · ${PROJECT_META.partner}</span>
          </div>
        </div>
        <p class="welcome-eyebrow" style="color:#fbbf24;">ZONA A · WELCOME AREA · PAMERAN DIGITAL KREATIF ${PROJECT_META.academicYear}</p>
        <h1>${PROJECT_META.galleryTitle}</h1>
        <p>
          <strong>${PROJECT_META.shortName} (${PROJECT_META.fullName})</strong> — ${PROJECT_META.tagline}
          di ${PROJECT_META.partner}. Mode Galeri 2D Interaktif ini menyajikan seluruh enam zona pameran secara ringan dan responsif untuk segala perangkat.
        </p>
        <div class="welcome-cta-row">
          <a href="#zone-about" class="btn-action-gold">Start Exploring ↓</a>
          ${webglSupported ? '<button type="button" class="btn-start-2d" id="btn-2d-to-3d">Masuk ke Ruang Paviliun 3D</button>' : ''}
          <a href="${PROJECT_META.links.app}" target="_blank" rel="noopener noreferrer" class="btn-start-2d">Buka Aplikasi SIMORA ↗</a>
        </div>
      </div>
    </section>

    <!-- ZONA B: ABOUT SIMORA -->
    <section id="zone-about" class="g2d-section">
      <div class="g2d-section-header">
        <span class="drawer-badge">ZONA B · ABOUT SIMORA</span>
        <h2>Latar Belakang, Permasalahan, Tujuan & Solusi</h2>
        <p>${ABOUT_CONTENT.background}</p>
      </div>
      <div class="g2d-card" style="margin-bottom:22px;background:linear-gradient(135deg,#eff6ff,#ffffff);">
        <span class="badge-gold">Evolusi Proyek Semester 6 → Semester 7</span>
        <h3>Transformasi dari ROHIS-MATCH ke SIMORA (Laravel 12)</h3>
        <p>${ABOUT_CONTENT.evolution}</p>
      </div>
      <div class="g2d-grid-2" style="margin-bottom:22px;">
        <div class="g2d-card">
          <span class="badge-blue">Permasalahan Nyata Mitra</span>
          <h3>Empat Kendala Operasional di ${PROJECT_META.partner}</h3>
          <ul class="modal-highlights">
            ${ABOUT_CONTENT.problems.map((p) => `<li><strong>${p.title}:</strong> ${p.detail}</li>`).join('')}
          </ul>
        </div>
        <div class="g2d-card">
          <span class="badge-gold">Tujuan Pengembangan</span>
          <h3>Sasaran Utama Pengembangan SIMORA</h3>
          <ul class="modal-highlights">
            ${ABOUT_CONTENT.objectives.map((o) => `<li>${o}</li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="g2d-grid-3">
        ${ABOUT_CONTENT.solutions.map((s) => `
          <div class="g2d-card">
            <span class="badge-gold">${s.badge}</span>
            <h3>${s.title}</h3>
            <p>${s.detail}</p>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- ZONA C: PRODUCT SHOWCASE -->
    <section id="zone-showcase" class="g2d-section">
      <div class="g2d-section-header">
        <span class="drawer-badge">ZONA C · PRODUCT SHOWCASE</span>
        <h2>Fitur Utama & Tangkapan Layar Aktual SIMORA</h2>
        <p>Seluruh tangkapan layar berasal dari implementasi aktual Laravel 12 (data nama & NIS siswa asli disamarkan untuk privasi). Klik gambar mana pun untuk inspeksi layar penuh.</p>
      </div>
      <div class="g2d-grid-3">
        ${SHOWCASE_FEATURES.map((f, idx) => `
          <article class="showcase-card">
            <div class="showcase-card-img" data-2d-feature="${idx}" role="button" tabindex="0" aria-label="Perbesar ${f.title}">
              <img src="${f.image}" alt="${f.title}" loading="lazy" />
            </div>
            <div class="showcase-card-body">
              <span class="badge-blue">${f.category}</span>
              <h3>${f.title}</h3>
              <p>${f.summary}</p>
              <button type="button" class="btn-action-outline" data-2d-feature="${idx}" style="margin-top:6px;">
                Lihat Detail & Tangkapan Layar
              </button>
            </div>
          </article>
        `).join('')}
      </div>
      <div style="margin-top:26px;">
        <h3 style="text-align:center;color:#0f275c;margin:0 0 14px;font-size:17px;">Tangkapan Layar Modul Pendukung</h3>
        <div class="g2d-grid-3">
          ${EXTRA_SCREENSHOTS.map((ex, i) => `
            <article class="showcase-card">
              <div class="showcase-card-img" data-2d-extra="${i}" role="button" tabindex="0">
                <img src="${ex.image}" alt="${ex.title}" loading="lazy" />
              </div>
              <div class="showcase-card-body">
                <h3>${ex.title}</h3>
                <p>${ex.caption}</p>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ZONA D: LIVE DEMONSTRATION -->
    <section id="zone-demo" class="g2d-section">
      <div class="g2d-section-header">
        <span class="drawer-badge">ZONA D · LIVE DEMONSTRATION</span>
        <h2>Video Demonstrasi & Akses Langsung Aplikasi</h2>
        <p>Tonton demonstrasi alur lengkap SIMORA atau langsung jelajahi aplikasi web melalui tautan resmi di bawah ini.</p>
      </div>
      <div class="g2d-grid-2" style="align-items:start;">
        <div>
          <div class="video-frame-wrap" style="margin-top:0;">
            <iframe src="${PROJECT_META.links.youtubeEmbed}" title="Video Demonstrasi SIMORA" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
            <a href="${PROJECT_META.links.app}" target="_blank" rel="noopener noreferrer" class="btn-action-navy" style="flex:1;">
              Buka Aplikasi SIMORA (simoraku.my.id) ↗
            </a>
            <a href="${PROJECT_META.links.youtube}" target="_blank" rel="noopener noreferrer" class="btn-action-gold" style="flex:1;">
              Buka Video di YouTube ↗
            </a>
          </div>
        </div>
        <div class="mini-card-list">
          ${DEMO_FLOW.map((st) => `
            <div class="g2d-card" style="padding:16px 18px;">
              <span class="badge-gold">Langkah ${st.step} · ${st.actor}</span>
              <h3 style="font-size:15.5px;margin:4px 0 6px;">${st.action}</h3>
              <p style="font-size:13.5px;">${st.detail}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- ZONA E: OUR TEAM -->
    <section id="zone-team" class="g2d-section">
      <div class="g2d-section-header">
        <span class="drawer-badge">ZONA E · OUR TEAM</span>
        <h2>Tim Pengembang SIMORA (${PROJECT_META.teamGroup})</h2>
        <p>Enam mahasiswa Program Studi Sistem Informasi ${PROJECT_META.institution} Tahun Akademik ${PROJECT_META.academicYear}.</p>
      </div>
      <div class="g2d-grid-3">
        ${TEAM_MEMBERS.map((m, idx) => `
          <div class="team-card-2d">
            <div class="avatar-monogram">${m.initials}</div>
            <span class="badge-gold">${m.phase}</span>
            <h3 style="margin:2px 0 0;color:#0f275c;font-size:17px;">${m.name}</h3>
            <div style="color:#2563eb;font-weight:700;font-size:13.5px;">${m.role}</div>
            <p style="margin:4px 0 6px;font-size:13px;color:#475569;line-height:1.55;">${m.focus}</p>
            <span class="team-placeholder-note">Foto potret opsional belum ditambahkan</span>
            <button type="button" class="btn-ghost-sm" style="margin-top:6px;width:100%;" data-2d-team="${idx}">Detail Profil</button>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- ZONA F: DOCUMENTATION & MEDIA -->
    <section id="zone-media" class="g2d-section">
      <div class="g2d-section-header">
        <span class="drawer-badge">ZONA F · DOCUMENTATION & MEDIA</span>
        <h2>Media Promosi, Dokumentasi Pameran & Capaian</h2>
        <p>Rangkaian materi promosi dan dokumentasi pelaksanaan Pameran Karya Digital Kreatif pada ${PROJECT_META.exhibitionDate} di ${PROJECT_META.exhibitionLocation}.</p>
      </div>

      <div class="metric-strip">
        ${VERIFIED_METRICS.map((mt) => `
          <div class="metric-tile">
            <div class="metric-val">${mt.value}</div>
            <div class="metric-lbl">${mt.label}</div>
            <div class="metric-note">${mt.note}</div>
          </div>
        `).join('')}
      </div>

      <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:30px;">
        <a href="${PROJECT_META.links.instagram}" target="_blank" rel="noopener noreferrer" class="btn-action-navy">
          Kunjungi Instagram ${PROJECT_META.links.instagramHandle} ↗
        </a>
        <a href="${PROJECT_META.links.youtube}" target="_blank" rel="noopener noreferrer" class="btn-action-gold">
          Tonton Video Promosi YouTube ↗
        </a>
        <a href="${PROJECT_META.links.app}" target="_blank" rel="noopener noreferrer" class="btn-action-outline">
          Buka Aplikasi SIMORA ↗
        </a>
      </div>

      <h3 style="color:#0f275c;margin:0 0 14px;font-size:18px;">Materi Promosi Resmi (Flyer, Poster & Standing X-Banner)</h3>
      <div class="g2d-grid-3" style="margin-bottom:32px;">
        ${PROMO_MATERIALS.map((p, idx) => `
          <article class="showcase-card">
            <div class="showcase-card-img" data-2d-promo="${idx}" role="button" tabindex="0">
              <img src="${p.image}" alt="${p.title}" style="height:260px;object-fit:contain;background:#f1f5f9;" loading="lazy" />
            </div>
            <div class="showcase-card-body">
              <span class="badge-gold">${p.type}</span>
              <h3>${p.title}</h3>
              <p>${p.meta}</p>
            </div>
          </article>
        `).join('')}
      </div>

      <h3 style="color:#0f275c;margin:0 0 14px;font-size:18px;">Dokumentasi Kegiatan Pameran (${PROJECT_META.exhibitionLocation})</h3>
      <div class="g2d-grid-3">
        ${EXHIBITION_PHOTOS.map((ph, idx) => `
          <article class="showcase-card">
            <div class="showcase-card-img" data-2d-photo="${idx}" role="button" tabindex="0">
              <img src="${ph.image}" alt="${ph.title}" loading="lazy" />
            </div>
            <div class="showcase-card-body">
              <h3>${ph.title}</h3>
              <p>${ph.meta}</p>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <footer class="g2d-footer">
      <p style="margin:0 0 6px;"><strong>${PROJECT_META.galleryTitle}</strong> — ${PROJECT_META.fullName}</p>
      <p style="margin:0 0 10px;">${PROJECT_META.program} · ${PROJECT_META.institution} · Tahun Akademik ${PROJECT_META.academicYear}</p>
      <p style="margin:0;">
        <a href="${PROJECT_META.links.app}" target="_blank" rel="noopener noreferrer">simoraku.my.id</a> ·
        <a href="${PROJECT_META.links.instagram}" target="_blank" rel="noopener noreferrer">Instagram ${PROJECT_META.links.instagramHandle}</a> ·
        <a href="${PROJECT_META.links.youtube}" target="_blank" rel="noopener noreferrer">YouTube Demo</a>
      </p>
    </footer>
  `;

  // Bind 2D interactive modals
  containerEl.querySelector('#btn-2d-to-3d')?.addEventListener('click', onSwitchTo3D);
  containerEl.querySelectorAll('[data-2d-feature]').forEach((el) => {
    el.addEventListener('click', () => onOpenModal({ type: 'feature', index: Number(el.dataset['2dFeature']) }));
  });
  containerEl.querySelectorAll('[data-2d-extra]').forEach((el) => {
    const item = EXTRA_SCREENSHOTS[Number(el.dataset['2dExtra'])];
    el.addEventListener('click', () => onOpenModal({
      type: 'image',
      eyebrow: 'ZONA C · MODUL PENDUKUNG SIMORA',
      title: item.title,
      image: item.image,
      caption: item.caption,
    }));
  });
  containerEl.querySelectorAll('[data-2d-team]').forEach((el) => {
    el.addEventListener('click', () => onOpenModal({ type: 'team', index: Number(el.dataset['2dTeam']) }));
  });
  containerEl.querySelectorAll('[data-2d-promo]').forEach((el) => {
    el.addEventListener('click', () => onOpenModal({ type: 'promo', index: Number(el.dataset['2dPromo']) }));
  });
  containerEl.querySelectorAll('[data-2d-photo]').forEach((el) => {
    el.addEventListener('click', () => onOpenModal({ type: 'photo', index: Number(el.dataset['2dPhoto']) }));
  });
}
