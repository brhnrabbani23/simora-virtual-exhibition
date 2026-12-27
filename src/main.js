import './styles/gallery.css';
import { ZONES } from './data/galleryData.js';
import { PavilionScene } from './scene/PavilionScene.js';
import { ExhibitModal } from './ui/modalLightbox.js';
import { renderDrawerZone, renderGallery2D } from './ui/zonePanels.js';

function detectWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

class SimoraGalleryApp {
  constructor() {
    this.webglSupported = detectWebGL();
    this.mode = this.webglSupported ? '3d' : '2d';
    this.activeZoneId = 'welcome';
    this.scene = null;

    // DOM Elements
    this.canvas = document.getElementById('pavilion-canvas');
    this.tooltip = document.getElementById('hover-tooltip');
    this.welcomeOverlay = document.getElementById('welcome-overlay');
    this.zoneDrawer = document.getElementById('zone-drawer');
    this.drawerBadge = document.getElementById('drawer-zone-badge');
    this.drawerTitle = document.getElementById('drawer-zone-title');
    this.drawerSub = document.getElementById('drawer-zone-sub');
    this.drawerBody = document.getElementById('drawer-body');
    this.zoneDock = document.getElementById('zone-dock');
    this.miniCompass = document.getElementById('mini-compass');
    this.compassRing = document.getElementById('compass-ring');
    this.gallery2D = document.getElementById('gallery-2d');
    this.btnToggleMode = document.getElementById('btn-toggle-mode');
    this.modeToggleLabel = document.getElementById('mode-toggle-label');
    this.btnCollapseDrawer = document.getElementById('btn-collapse-drawer');

    this.modal = new ExhibitModal();

    this._buildCompassNodes();
    this._bindUI();

    // Render 2D gallery content upfront so switching is instantaneous
    renderGallery2D(this.gallery2D, {
      onOpenModal: (p) => this.modal.open(p),
      onSwitchTo3D: () => this.setMode('3d'),
      webglSupported: this.webglSupported,
    });

    if (this.webglSupported) {
      this._init3D();
    } else {
      // Automatic fallback to 2D on devices without WebGL
      this.setMode('2d');
      this.welcomeOverlay.hidden = true;
      document.body.classList.remove('welcome-open');
    }
  }

  _init3D() {
    if (this.scene) return;
    try {
      this.scene = new PavilionScene(this.canvas, {
        onHover: (info) => {
          if (!info || !this.welcomeOverlay.hidden) {
            this.tooltip.hidden = true;
            return;
          }
          this.tooltip.textContent = info.text;
          this.tooltip.style.left = `${info.x}px`;
          this.tooltip.style.top = `${info.y}px`;
          this.tooltip.hidden = false;
        },
        onSelectExhibit: (payload) => {
          if (!this.welcomeOverlay.hidden) return;
          this.modal.open(payload);
        },
      });
    } catch (err) {
      console.warn('WebGL fallback triggered:', err);
      this.webglSupported = false;
      this.setMode('2d');
    }
  }

  _buildCompassNodes() {
    this.compassRing.innerHTML = '<div class="compass-center" title="Atrium Tengah"></div>';
    ZONES.forEach((z) => {
      const rad = ((z.angleDeg - 90) * Math.PI) / 180;
      const r = 46;
      const x = 56 + r * Math.cos(rad);
      const y = 56 + r * Math.sin(rad);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `compass-node${z.id === this.activeZoneId ? ' active' : ''}`;
      btn.dataset.zone = z.id;
      btn.style.left = `${x}px`;
      btn.style.top = `${y}px`;
      btn.title = `Zona ${z.code}: ${z.name}`;
      btn.textContent = z.code;
      btn.addEventListener('click', () => this.selectZone(z.id));
      this.compassRing.appendChild(btn);
    });
  }

  _bindUI() {
    document.getElementById('btn-start-3d').addEventListener('click', () => {
      this.enter3DExperience('about');
    });

    document.getElementById('btn-start-2d').addEventListener('click', () => {
      this.welcomeOverlay.hidden = true;
      document.body.classList.remove('welcome-open');
      this.setMode('2d');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('btn-back-welcome').addEventListener('click', () => {
      this.openWelcomeOverlay();
    });

    this.btnToggleMode.addEventListener('click', () => {
      if (this.mode === '3d') {
        this.welcomeOverlay.hidden = true;
        document.body.classList.remove('welcome-open');
        this.setMode('2d');
      } else if (this.webglSupported) {
        this.enter3DExperience(this.activeZoneId);
      }
    });

    this.zoneDock.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.selectZone(btn.dataset.zone));
    });

    document.getElementById('btn-prev-zone').addEventListener('click', () => this.stepZone(-1));
    document.getElementById('btn-next-zone').addEventListener('click', () => this.stepZone(1));

    this.btnCollapseDrawer.addEventListener('click', () => {
      const collapsed = this.zoneDrawer.classList.toggle('collapsed');
      this.btnCollapseDrawer.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  enter3DExperience(initialZone = 'about') {
    this.welcomeOverlay.classList.add('closing');
    setTimeout(() => {
      this.welcomeOverlay.hidden = true;
      this.welcomeOverlay.classList.remove('closing');
    }, 320);
    document.body.classList.remove('welcome-open');
    this.setMode('3d');
    this.selectZone(initialZone);
  }

  openWelcomeOverlay() {
    if (this.mode === '2d') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    this.welcomeOverlay.hidden = false;
    document.body.classList.add('welcome-open');
    this.zoneDrawer.hidden = true;
    this.zoneDock.hidden = true;
    this.miniCompass.hidden = true;
    this.tooltip.hidden = true;
    this.scene?.focusZone('welcome');
  }

  setMode(nextMode) {
    this.mode = nextMode;
    const is3D = nextMode === '3d' && this.webglSupported;
    document.body.classList.toggle('mode-3d', is3D);
    document.body.classList.toggle('mode-2d', !is3D);
    this.gallery2D.hidden = is3D;

    const showHud = is3D && this.welcomeOverlay.hidden;
    this.zoneDrawer.hidden = !showHud;
    this.zoneDock.hidden = !showHud;
    this.miniCompass.hidden = !showHud;

    if (!this.webglSupported) {
      this.btnToggleMode.hidden = true;
    } else {
      this.btnToggleMode.hidden = false;
      this.btnToggleMode.setAttribute('aria-pressed', String(!is3D));
      this.modeToggleLabel.textContent = is3D ? 'Mode 2D Ringan' : 'Masuk Ruang 3D';
    }

    if (is3D) {
      this._init3D();
    }
  }

  selectZone(zoneId) {
    const zone = ZONES.find((z) => z.id === zoneId) || ZONES[0];
    this.activeZoneId = zone.id;

    // Update dock active state
    this.zoneDock.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.zone === zone.id);
    });
    // Update compass active state
    this.compassRing.querySelectorAll('.compass-node').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.zone === zone.id);
    });

    // Update drawer header & content
    this.drawerBadge.textContent = `ZONA ${zone.code}`;
    this.drawerTitle.textContent = zone.name;
    this.drawerSub.textContent = zone.subtitle;
    this.zoneDrawer.classList.remove('collapsed');
    this.btnCollapseDrawer.setAttribute('aria-expanded', 'true');

    renderDrawerZone(zone.id, this.drawerBody, {
      onOpenModal: (p) => this.modal.open(p),
      onNavigateZone: (id) => this.selectZone(id),
      onOpenWelcome: () => this.openWelcomeOverlay(),
    });

    if (this.mode === '3d') {
      this.zoneDrawer.hidden = false;
      this.zoneDock.hidden = false;
      this.miniCompass.hidden = false;
      this.scene?.focusZone(zone.id);
    }
  }

  stepZone(dir) {
    const idx = ZONES.findIndex((z) => z.id === this.activeZoneId);
    const nextIdx = (idx + dir + ZONES.length) % ZONES.length;
    this.selectZone(ZONES[nextIdx].id);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new SimoraGalleryApp();
});
