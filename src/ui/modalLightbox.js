import {
  ABOUT_CONTENT,
  DEMO_FLOW,
  EXHIBITION_PHOTOS,
  PROJECT_META,
  PROMO_MATERIALS,
  SHOWCASE_FEATURES,
  TEAM_MEMBERS,
} from '../data/galleryData.js';

/**
 * Shared Exhibit Detail Inspector & Image Lightbox Modal.
 * Supports keyboard Esc, ArrowLeft, ArrowRight navigation.
 */
export class ExhibitModal {
  constructor() {
    this.root = document.getElementById('exhibit-modal');
    this.backdrop = document.getElementById('modal-backdrop');
    this.btnClose = document.getElementById('btn-close-modal');
    this.eyebrow = document.getElementById('modal-eyebrow');
    this.title = document.getElementById('modal-title');
    this.content = document.getElementById('modal-content');
    this.footer = document.getElementById('modal-footer');

    this.currentState = null;

    this.backdrop.addEventListener('click', () => this.close());
    this.btnClose.addEventListener('click', () => this.close());
    window.addEventListener('keydown', (e) => {
      if (this.root.hidden) return;
      if (e.key === 'Escape') this.close();
      if (e.key === 'ArrowRight') this._step(1);
      if (e.key === 'ArrowLeft') this._step(-1);
    });
  }

  open(payload) {
    this.currentState = payload;
    this._render(payload);
    this.root.hidden = false;
    this.btnClose.focus();
  }

  close() {
    this.root.hidden = true;
    // Clear iframe to stop YouTube playback cleanly on close
    this.content.innerHTML = '';
    this.currentState = null;
  }

  _step(dir) {
    if (!this.currentState) return;
    const { type, index } = this.currentState;
    if (type === 'feature') {
      const next = (index + dir + SHOWCASE_FEATURES.length) % SHOWCASE_FEATURES.length;
      this.open({ type: 'feature', index: next });
    } else if (type === 'promo') {
      const next = (index + dir + PROMO_MATERIALS.length) % PROMO_MATERIALS.length;
      this.open({ type: 'promo', index: next });
    } else if (type === 'photo') {
      const next = (index + dir + EXHIBITION_PHOTOS.length) % EXHIBITION_PHOTOS.length;
      this.open({ type: 'photo', index: next });
    } else if (type === 'team') {
      const next = (index + dir + TEAM_MEMBERS.length) % TEAM_MEMBERS.length;
      this.open({ type: 'team', index: next });
    }
  }

  _render(payload) {
    const { type } = payload;

    if (type === 'feature') {
      const f = SHOWCASE_FEATURES[payload.index];
      this.eyebrow.textContent = `ZONA C · PRODUCT SHOWCASE (${payload.index + 1}/${SHOWCASE_FEATURES.length})`;
      this.title.textContent = f.title;
      const secondaryBtn = f.secondaryImage
        ? `<button type="button" class="btn-action-outline" id="btn-swap-shot">Lihat Tangkapan Layar Pendamping</button>`
        : '';
      this.content.innerHTML = `
        <img src="${f.image}" alt="${f.title}" class="modal-hero-img" id="modal-feature-img" />
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <span class="badge-blue">${f.category}</span>
          <span class="badge-gold">${f.routeRef}</span>
        </div>
        <p style="margin:0 0 8px;color:#334155;font-size:14.5px;line-height:1.65;">${f.summary}</p>
        <ul class="modal-highlights">
          ${f.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      `;
      this.footer.innerHTML = `
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-ghost-sm" id="btn-modal-prev">← Fitur Sebelumnya</button>
          <button type="button" class="btn-ghost-sm" id="btn-modal-next">Fitur Berikutnya →</button>
          ${secondaryBtn}
        </div>
        <a href="${PROJECT_META.links.app}" target="_blank" rel="noopener noreferrer" class="btn-primary-sm">Buka SIMORA Live ↗</a>
      `;
      this._wirePrevNext();
      if (f.secondaryImage) {
        let showingAlt = false;
        const swapBtn = document.getElementById('btn-swap-shot');
        const imgEl = document.getElementById('modal-feature-img');
        swapBtn.addEventListener('click', () => {
          showingAlt = !showingAlt;
          imgEl.src = showingAlt ? f.secondaryImage : f.image;
          swapBtn.textContent = showingAlt ? 'Kembali ke Layar Utama' : 'Lihat Tangkapan Layar Pendamping';
        });
      }
      return;
    }

    if (type === 'demo-video') {
      this.eyebrow.textContent = 'ZONA D · LIVE DEMONSTRATION';
      this.title.textContent = 'Video Demonstrasi Resmi & Akses Aplikasi SIMORA';
      this.content.innerHTML = `
        <div class="video-frame-wrap">
          <iframe src="${PROJECT_META.links.youtubeEmbed}" title="Video Demonstrasi SIMORA" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        <p style="margin:0 0 12px;font-size:13.5px;color:#475569;">
          Apabila pemutar video YouTube terhambat jaringan lokal, gunakan tombol <strong>Buka di YouTube</strong> di bawah ini.
        </p>
        <div class="g2d-grid-2">
          ${DEMO_FLOW.map((st) => `
            <div class="mini-card">
              <span class="badge-gold">Langkah ${st.step} · ${st.actor}</span>
              <h4>${st.action}</h4>
              <p>${st.detail}</p>
            </div>
          `).join('')}
        </div>
      `;
      this.footer.innerHTML = `
        <a href="${PROJECT_META.links.youtube}" target="_blank" rel="noopener noreferrer" class="btn-action-outline">Tonton di YouTube ↗</a>
        <a href="${PROJECT_META.links.app}" target="_blank" rel="noopener noreferrer" class="btn-action-navy">Buka Aplikasi SIMORA (simoraku.my.id) ↗</a>
      `;
      return;
    }

    if (type === 'promo' || type === 'photo') {
      const list = type === 'promo' ? PROMO_MATERIALS : EXHIBITION_PHOTOS;
      const item = list[payload.index];
      this.eyebrow.textContent = type === 'promo'
        ? `ZONA F · MEDIA PROMOSI (${payload.index + 1}/${list.length})`
        : `ZONA F · DOKUMENTASI PAMERAN SMKN 20 JAKARTA (${payload.index + 1}/${list.length})`;
      this.title.textContent = item.title;
      this.content.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="modal-hero-img" />
        <p style="margin:0;color:#475569;font-size:14px;"><strong>Keterangan:</strong> ${item.meta}</p>
      `;
      this.footer.innerHTML = `
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-ghost-sm" id="btn-modal-prev">← Sebelumnya</button>
          <button type="button" class="btn-ghost-sm" id="btn-modal-next">Berikutnya →</button>
        </div>
        <a href="${PROJECT_META.links.instagram}" target="_blank" rel="noopener noreferrer" class="btn-primary-sm">Instagram @besimora.project ↗</a>
      `;
      this._wirePrevNext();
      return;
    }

    if (type === 'team') {
      const m = TEAM_MEMBERS[payload.index];
      this.eyebrow.textContent = `ZONA E · OUR TEAM (${payload.index + 1}/${TEAM_MEMBERS.length})`;
      this.title.textContent = m.name;
      this.content.innerHTML = `
        <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:14px;">
          <div class="avatar-monogram" style="width:76px;height:76px;font-size:24px;">${m.initials}</div>
          <div>
            <span class="badge-gold">${m.phase}</span>
            <h4 style="margin:2px 0 4px;font-size:18px;color:#0f275c;">${m.role}</h4>
            <span class="team-placeholder-note">Foto potret individual: placeholder (menunggu izin & unggahan anggota)</span>
          </div>
        </div>
        <div class="mini-card">
          <h4>Kontribusi & Tanggung Jawab</h4>
          <p style="font-size:14px;line-height:1.65;">${m.focus}</p>
        </div>
      `;
      this.footer.innerHTML = `
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-ghost-sm" id="btn-modal-prev">← Anggota Sebelumnya</button>
          <button type="button" class="btn-ghost-sm" id="btn-modal-next">Anggota Berikutnya →</button>
        </div>
        <span class="badge-blue">Tim SIMORA (${PROJECT_META.teamGroup})</span>
      `;
      this._wirePrevNext();
      return;
    }

    if (type === 'about') {
      this.eyebrow.textContent = 'ZONA B · ABOUT SIMORA';
      this.title.textContent = 'Latar Belakang, Permasalahan, Tujuan & Solusi SIMORA';
      this.content.innerHTML = `
        <div class="mini-card-list">
          <div class="mini-card">
            <span class="badge-gold">Latar Belakang & Evolusi</span>
            <h4>ROHIS SMP Negeri 87 Jakarta (Semester 6 → Semester 7)</h4>
            <p style="margin-bottom:8px;">${ABOUT_CONTENT.background}</p>
            <p>${ABOUT_CONTENT.evolution}</p>
          </div>
          <div class="mini-card">
            <span class="badge-blue">4 Permasalahan Terverifikasi Mitra</span>
            <ul class="modal-highlights">
              ${ABOUT_CONTENT.problems.map((p) => `<li><strong>${p.title}:</strong> ${p.detail}</li>`).join('')}
            </ul>
          </div>
          <div class="mini-card">
            <span class="badge-gold">Tujuan Pengembangan</span>
            <ul class="modal-highlights">
              ${ABOUT_CONTENT.objectives.map((o) => `<li>${o}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
      this.footer.innerHTML = `
        <span style="font-size:12.5px;color:#64748b;">Mitra Implementasi: ${PROJECT_META.partner}</span>
        <a href="${PROJECT_META.links.app}" target="_blank" rel="noopener noreferrer" class="btn-primary-sm">Kunjungi Aplikasi SIMORA ↗</a>
      `;
      return;
    }

    // Default / welcome or single custom image
    if (type === 'image') {
      this.eyebrow.textContent = payload.eyebrow || 'GALERI SIMORA';
      this.title.textContent = payload.title || 'Pratinjau Karya';
      this.content.innerHTML = `
        <img src="${payload.image}" alt="${payload.title}" class="modal-hero-img" />
        ${payload.caption ? `<p style="margin:0;color:#475569;font-size:14px;">${payload.caption}</p>` : ''}
      `;
      this.footer.innerHTML = `<button type="button" class="btn-ghost-sm" id="btn-modal-ok">Tutup</button>`;
      document.getElementById('btn-modal-ok')?.addEventListener('click', () => this.close());
      return;
    }

    this.eyebrow.textContent = 'ZONA A · WELCOME AREA';
    this.title.textContent = 'SIMORA Virtual Gallery — UBSI Digital Kreatif 2026/2027';
    this.content.innerHTML = `
      <p style="margin:0 0 12px;font-size:14.5px;line-height:1.65;color:#334155;">
        <strong>${PROJECT_META.shortName} (${PROJECT_META.fullName})</strong> adalah karya proyek akhir Mata Kuliah Digital Kreatif
        Program Studi Sistem Informasi ${PROJECT_META.institution} Tahun Akademik ${PROJECT_META.academicYear} untuk mitra ${PROJECT_META.partner}.
      </p>
      <p style="margin:0;font-size:14px;color:#475569;">
        Gunakan bilah navigasi <strong>Zona A sampai F</strong> di bagian bawah layar, denah kompas di kanan atas,
        atau geser dan klik langsung karya pada dinding paviliun 3D untuk menjelajah.
      </p>
    `;
    this.footer.innerHTML = `
      <a href="${PROJECT_META.links.app}" target="_blank" rel="noopener noreferrer" class="btn-action-navy">Buka Aplikasi SIMORA ↗</a>
    `;
  }

  _wirePrevNext() {
    document.getElementById('btn-modal-prev')?.addEventListener('click', () => this._step(-1));
    document.getElementById('btn-modal-next')?.addEventListener('click', () => this._step(1));
  }
}
