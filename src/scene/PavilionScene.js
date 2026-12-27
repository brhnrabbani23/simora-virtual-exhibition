import * as THREE from 'three';
import {
  ABOUT_CONTENT,
  EXHIBITION_PHOTOS,
  PROJECT_META,
  PROMO_MATERIALS,
  SHOWCASE_FEATURES,
  TEAM_MEMBERS,
  ZONES,
} from '../data/galleryData.js';
import {
  createGeometricWallTexture,
  createInfoBoardTexture,
  createIslamicFloorTexture,
  createTeamPlaqueTexture,
  createTheaterScreenTexture,
  createZoneSignTexture,
} from './textureFactory.js';

/**
 * Grand Modern Islamic Digital Exhibition Pavilion (Three.js)
 * Hexagonal sunlit rotunda with dome skylight, 6 pointed Islamic arch bays (Zones A-F),
 * real textured SIMORA exhibits, clickable raycasted frames, smooth camera transitions,
 * drag-look, WASD movement, and performance tuning for laptops & smartphones.
 */
export class PavilionScene {
  constructor(canvas, { onHover, onSelectExhibit, onZoneChange }) {
    this.canvas = canvas;
    this.onHover = onHover;
    this.onSelectExhibit = onSelectExhibit;
    this.onZoneChange = onZoneChange;

    this.disposed = false;
    this.rafId = null;
    this.clock = new THREE.Clock();
    this.interactables = [];
    this.hotspots = [];
    this.hoveredMesh = null;

    // Camera navigation state
    this.camPos = new THREE.Vector3(0, 2.25, 3.8);
    this.lookTarget = new THREE.Vector3(0, 2.55, -12.0);
    this.yaw = 0;
    this.pitch = 0.02;
    this.fov = 56;

    // Smooth transition animation state
    this.anim = null;
    this.isDragging = false;
    this.dragMoved = false;
    this.lastPointer = { x: 0, y: 0 };
    this.keys = new Set();

    // Raycasting
    this.raycaster = new THREE.Raycaster();
    this.pointerNDC = new THREE.Vector2(-99, -99);

    this.textureLoader = new THREE.TextureLoader();

    this._initRenderer();
    this._initSceneAndLights();
    this._buildArchitecture();
    this._populateAllSixZones();
    this._bindEvents();

    // Start facing Welcome Area (Zone A) from center atrium
    this.focusZone('welcome', true);
    this._animate();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
  }

  _initSceneAndLights() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xeef5ff);
    this.scene.fog = new THREE.Fog(0xeef5ff, 20, 44);

    this.camera = new THREE.PerspectiveCamera(
      this.fov,
      window.innerWidth / window.innerHeight,
      0.1,
      90
    );

    // Bright serene museum daylight
    const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.15);
    hemi.position.set(0, 14, 0);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbeb, 0.9);
    sun.position.set(6, 14, 5);
    this.scene.add(sun);

    const fill = new THREE.DirectionalLight(0xdbeafe, 0.55);
    fill.position.set(-8, 8, -6);
    this.scene.add(fill);

    // Subtle warm dome glow at pavilion center
    const domeLight = new THREE.PointLight(0xfef3c7, 1.2, 24, 1.5);
    domeLight.position.set(0, 8.2, 0);
    this.scene.add(domeLight);
  }

  _buildArchitecture() {
    const RADIUS = 15.2;
    const WALL_H = 6.2;

    // Materials
    this.matNavy = new THREE.MeshStandardMaterial({ color: 0x0f275c, roughness: 0.45, metalness: 0.15 });
    this.matRoyal = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.42, metalness: 0.18 });
    this.matGold = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.28, metalness: 0.72 });
    this.matGoldGlow = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.65,
    });
    this.matWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65, metalness: 0.04 });
    this.matSoftBlue = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.55, metalness: 0.05 });

    // 1. Islamic Geometric Alabaster Floor
    const floorTex = createIslamicFloorTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.36,
      metalness: 0.06,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(RADIUS + 1.5, 48), floorMat);
    floor.rotation.x = -Math.PI / 2;
    this.scene.add(floor);

    // Subtle navy-gold concentric floor rings marking central atrium
    const ringOuter = new THREE.Mesh(new THREE.RingGeometry(4.4, 4.62, 48), this.matNavy);
    ringOuter.rotation.x = -Math.PI / 2;
    ringOuter.position.y = 0.01;
    this.scene.add(ringOuter);

    const ringGold = new THREE.Mesh(new THREE.RingGeometry(4.28, 4.38, 48), this.matGold);
    ringGold.rotation.x = -Math.PI / 2;
    ringGold.position.y = 0.012;
    this.scene.add(ringGold);

    // Low central atrium medallion pedestal (keeps sightlines open!)
    const centerBase = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.65, 0.22, 8), this.matNavy);
    centerBase.position.y = 0.11;
    this.scene.add(centerBase);

    const centerTrim = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.045, 10, 48), this.matGold);
    centerTrim.rotation.x = Math.PI / 2;
    centerTrim.position.y = 0.23;
    this.scene.add(centerTrim);

    // Floating geometric crescent-dome sculpture above center pedestal (subtle height)
    const crestRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.035, 10, 32), this.matGoldGlow);
    crestRing.position.set(0, 0.95, 0);
    this.scene.add(crestRing);
    this.centerSculpture = crestRing;

    // 2. Hexagonal Gallery Walls + 6 Pointed Islamic Arch Bays
    const wallTex = createGeometricWallTexture();
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      color: 0xffffff,
      roughness: 0.72,
      metalness: 0.02,
    });

    const sideLen = 2 * RADIUS * Math.tan(Math.PI / 6); // width of each hexagonal bay (~17.55m)

    ZONES.forEach((zone) => {
      const theta = THREE.MathUtils.degToRad(zone.angleDeg);
      const bayGroup = new THREE.Group();
      bayGroup.rotation.y = -theta; // 0 = -Z (North), 60 = NE, etc.
      this.scene.add(bayGroup);

      // Back wall of bay
      const backWall = new THREE.Mesh(new THREE.PlaneGeometry(sideLen + 0.3, WALL_H), wallMat);
      backWall.position.set(0, WALL_H / 2, -RADIUS);
      bayGroup.add(backWall);

      // Lower navy architectural wainscoting baseboard
      const wainscot = new THREE.Mesh(new THREE.BoxGeometry(sideLen + 0.2, 0.52, 0.22), this.matNavy);
      wainscot.position.set(0, 0.26, -RADIUS + 0.11);
      bayGroup.add(wainscot);

      const trimLine = new THREE.Mesh(new THREE.BoxGeometry(sideLen + 0.2, 0.05, 0.25), this.matGold);
      trimLine.position.set(0, 0.54, -RADIUS + 0.11);
      bayGroup.add(trimLine);

      // Upper cornice frieze
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(sideLen + 0.3, 0.45, 0.36), this.matNavy);
      cornice.position.set(0, WALL_H - 0.22, -RADIUS + 0.16);
      bayGroup.add(cornice);

      const corniceGold = new THREE.Mesh(new THREE.BoxGeometry(sideLen + 0.3, 0.06, 0.38), this.matGold);
      corniceGold.position.set(0, WALL_H - 0.46, -RADIUS + 0.17);
      bayGroup.add(corniceGold);

      // Pointed Islamic Arch Frame framing the bay opening
      const archShape = new THREE.Shape();
      const hw = sideLen * 0.44;
      archShape.moveTo(-hw - 0.55, 0);
      archShape.lineTo(-hw - 0.55, WALL_H - 0.45);
      archShape.lineTo(hw + 0.55, WALL_H - 0.45);
      archShape.lineTo(hw + 0.55, 0);
      archShape.lineTo(hw, 0);
      archShape.lineTo(hw, 3.6);
      // Pointed ogee/Islamic arch curve meeting at crown
      archShape.quadraticCurveTo(hw * 0.72, 5.1, 0, 5.65);
      archShape.quadraticCurveTo(-hw * 0.72, 5.1, -hw, 3.6);
      archShape.lineTo(-hw, 0);
      archShape.closePath();

      const archGeo = new THREE.ExtrudeGeometry(archShape, { depth: 0.32, bevelEnabled: false });
      const archMesh = new THREE.Mesh(archGeo, this.matSoftBlue);
      archMesh.position.set(0, 0, -RADIUS + 0.22);
      bayGroup.add(archMesh);

      // Corner colonnade pillar between bays
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, WALL_H, 12), this.matWhite);
      pillar.position.set(sideLen / 2, WALL_H / 2, -RADIUS + 0.35);
      bayGroup.add(pillar);

      const pCap = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.44, 0.35, 12), this.matNavy);
      pCap.position.set(sideLen / 2, WALL_H - 0.58, -RADIUS + 0.35);
      bayGroup.add(pCap);

      const pRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 8, 24), this.matGold);
      pRing.rotation.x = Math.PI / 2;
      pRing.position.set(sideLen / 2, WALL_H - 0.76, -RADIUS + 0.35);
      bayGroup.add(pRing);

      // Zone overhead title plaque
      const signTex = createZoneSignTexture(zone.code, zone.name);
      const signMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 0.76),
        new THREE.MeshBasicMaterial({ map: signTex })
      );
      signMesh.position.set(0, WALL_H - 0.66, -RADIUS + 0.62);
      bayGroup.add(signMesh);

      // Subtle floor aisle guide strip pointing toward the bay
      const runner = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 7.6), this.matSoftBlue);
      runner.rotation.x = -Math.PI / 2;
      runner.position.set(0, 0.008, -9.2);
      bayGroup.add(runner);
    });

    // 3. Vaulted Islamic Dome Skylight Overhead
    const domeGeo = new THREE.SphereGeometry(RADIUS + 0.6, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.46);
    const domeMat = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      roughness: 0.4,
      metalness: 0.05,
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.9,
    });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.position.y = WALL_H - 0.4;
    dome.scale.set(1, 0.42, 1);
    this.scene.add(dome);

    // 12 decorative navy/gold architectural dome ribs meeting at skylight oculus
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const pts = [];
      for (let t = 0; t <= 12; t++) {
        const phi = (t / 12) * (Math.PI * 0.42);
        const r = (RADIUS + 0.2) * Math.cos(phi);
        const y = WALL_H - 0.35 + (RADIUS * 0.41) * Math.sin(phi);
        pts.push(new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const rib = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.08, 6, false), i % 2 === 0 ? this.matNavy : this.matGold);
      this.scene.add(rib);
    }

    // Golden skylight oculus ring at top of dome
    const oculus = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.12, 10, 48), this.matGoldGlow);
    oculus.rotation.x = Math.PI / 2;
    oculus.position.y = WALL_H + 5.65;
    this.scene.add(oculus);
  }

  _loadImgTexture(url) {
    const tex = this.textureLoader.load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
    return tex;
  }

  _addFramedExhibit(parentGroup, { x, y, z, w, h, texture, tooltip, onClick, frameColor = 'navy', addHotspot = true }) {
    const grp = new THREE.Group();
    grp.position.set(x, y, z);

    // Backing frame
    const frameMat = (frameColor === 'gold' ? this.matGold : this.matNavy).clone();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.1), frameMat);
    grp.add(frame);

    // Thin gold inner fillet
    const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, h + 0.05, 0.115), this.matGold);
    grp.add(trim);

    // Display artwork plane
    const artMat = new THREE.MeshBasicMaterial({ map: texture });
    const art = new THREE.Mesh(new THREE.PlaneGeometry(w, h), artMat);
    art.position.z = 0.065;
    art.userData = { interactive: true, tooltip, onClick, frameMat };
    grp.add(art);
    this.interactables.push(art);

    // Glowing interactive hotspot orb at bottom-right of exhibit
    if (addHotspot) {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), this.matGoldGlow);
      orb.position.set(w / 2 - 0.14, -h / 2 + 0.14, 0.15);
      orb.userData = { interactive: true, tooltip, onClick, frameMat, baseY: -h / 2 + 0.14, phase: Math.random() * 6.28 };
      grp.add(orb);
      this.interactables.push(orb);
      this.hotspots.push(orb);
    }

    parentGroup.add(grp);
    return grp;
  }

  _createZoneGroup(angleDeg) {
    const g = new THREE.Group();
    g.rotation.y = -THREE.MathUtils.degToRad(angleDeg);
    this.scene.add(g);
    return g;
  }

  _populateAllSixZones() {
    const Z_WALL = -14.55;

    // -----------------------------------------------------------------------
    // ZONA A (0°): WELCOME AREA — Official UBSI Logo, SIMORA Logo & Welcome Plaque
    // -----------------------------------------------------------------------
    const gA = this._createZoneGroup(0);
    const welcomeBoardTex = createInfoBoardTexture({
      badge: 'Pameran Digital Kreatif UBSI 2026/2027',
      title: 'SIMORA Virtual Gallery',
      bullets: [
        'Sistem Informasi Manajemen Organisasi ROHIS — SMP Negeri 87 Jakarta',
        'Integrasi Manajemen Anggota, SPK Profile Matching & Absensi Sholat QR Code',
        'Gunakan navigasi 6 Zona (A–F) atau klik langsung setiap panel karya di ruang pameran',
      ],
      footer: 'Klik papan ini atau pilih Zona B–F untuk mulai menjelajah →',
      dark: true,
    });
    this._addFramedExhibit(gA, {
      x: 0, y: 2.75, z: Z_WALL, w: 5.4, h: 3.3,
      texture: welcomeBoardTex,
      tooltip: 'Zona A — Welcome Area (Klik untuk Ringkasan Pameran)',
      onClick: () => this.onSelectExhibit({ type: 'welcome' }),
      frameColor: 'gold',
    });

    // Flanking Official Logos on Welcome Wall
    this._addFramedExhibit(gA, {
      x: -4.1, y: 2.95, z: Z_WALL, w: 1.75, h: 1.75,
      texture: this._loadImgTexture(PROJECT_META.logos.ubsi),
      tooltip: 'Logo Resmi Universitas Bina Sarana Informatika',
      onClick: () => this.onSelectExhibit({ type: 'welcome' }),
      addHotspot: false,
    });
    this._addFramedExhibit(gA, {
      x: 4.1, y: 2.95, z: Z_WALL, w: 1.75, h: 1.75,
      texture: this._loadImgTexture(PROJECT_META.logos.simora),
      tooltip: 'Logo Resmi SIMORA — Sistem Informasi Manajemen Organisasi ROHIS',
      onClick: () => this.onSelectExhibit({ type: 'welcome' }),
      addHotspot: false,
    });

    // -----------------------------------------------------------------------
    // ZONA B (60°): ABOUT SIMORA — 3 Illuminated Exhibition Info Boards
    // -----------------------------------------------------------------------
    const gB = this._createZoneGroup(60);
    const boardB1 = createInfoBoardTexture({
      badge: 'Latar Belakang & Evolusi',
      title: 'Dari ROHIS-MATCH ke SIMORA',
      bullets: [
        'Mitra: Organisasi ROHIS SMP Negeri 87 Jakarta (9 divisi & ibadah harian kelas VII–IX)',
        'Semester 6: Purwarupa ROHIS-MATCH (Python/Streamlit, 3 mahasiswa)',
        'Semester 7: Dibangun ulang penuh ke Laravel 12 + MySQL oleh tim 6 mahasiswa',
      ],
      footer: 'Klik untuk baca latar belakang lengkap',
    });
    const boardB2 = createInfoBoardTexture({
      badge: '4 Permasalahan Mitra',
      title: 'Tantangan Operasional Sebelumnya',
      bullets: ABOUT_CONTENT.problems.map((p) => `${p.title}: ${p.detail.slice(0, 62)}...`),
      footer: 'Sumber: Analisis Kebutuhan Pembina ROHIS (3 Mei 2026)',
      dark: true,
    });
    const boardB3 = createInfoBoardTexture({
      badge: 'Tujuan & Solusi Terpadu',
      title: '3 Pilar Solusi SIMORA',
      bullets: ABOUT_CONTENT.solutions.map((s) => `${s.title} — ${s.detail.slice(0, 64)}...`),
      footer: 'Klik untuk lihat tujuan lengkap pengembangan',
    });

    this._addFramedExhibit(gB, {
      x: -4.15, y: 2.75, z: Z_WALL, w: 3.7, h: 2.75,
      texture: boardB1,
      tooltip: 'Latar Belakang & Evolusi SIMORA (Klik Detail)',
      onClick: () => this.onSelectExhibit({ type: 'about', section: 'background' }),
    });
    this._addFramedExhibit(gB, {
      x: 0, y: 2.75, z: Z_WALL, w: 3.9, h: 2.9,
      texture: boardB2,
      tooltip: '4 Permasalahan Nyata Mitra SMPN 87 Jakarta (Klik Detail)',
      onClick: () => this.onSelectExhibit({ type: 'about', section: 'problems' }),
      frameColor: 'gold',
    });
    this._addFramedExhibit(gB, {
      x: 4.15, y: 2.75, z: Z_WALL, w: 3.7, h: 2.75,
      texture: boardB3,
      tooltip: 'Tujuan & 3 Pilar Solusi SIMORA (Klik Detail)',
      onClick: () => this.onSelectExhibit({ type: 'about', section: 'solutions' }),
    });

    // -----------------------------------------------------------------------
    // ZONA C (120°): PRODUCT SHOWCASE — 6 Actual SIMORA App Screenshots!
    // -----------------------------------------------------------------------
    const gC = this._createZoneGroup(120);
    const colsX = [-4.15, 0, 4.15];
    const rowsY = [3.75, 1.75];

    SHOWCASE_FEATURES.forEach((feat, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      this._addFramedExhibit(gC, {
        x: colsX[col],
        y: rowsY[row],
        z: Z_WALL,
        w: 3.45,
        h: 1.72,
        texture: this._loadImgTexture(feat.image),
        tooltip: `Fitur ${idx + 1}: ${feat.title} (Klik Perbesar)`,
        onClick: () => this.onSelectExhibit({ type: 'feature', index: idx }),
      });
    });

    // -----------------------------------------------------------------------
    // ZONA D (180°): LIVE DEMONSTRATION — Video Theater + Interactive App Podium
    // -----------------------------------------------------------------------
    const gD = this._createZoneGroup(180);
    this._addFramedExhibit(gD, {
      x: -1.4, y: 2.95, z: Z_WALL, w: 5.8, h: 3.25,
      texture: createTheaterScreenTexture(),
      tooltip: 'Putar Video Demonstrasi YouTube SIMORA (Klik untuk Menonton)',
      onClick: () => this.onSelectExhibit({ type: 'demo-video' }),
      frameColor: 'gold',
    });

    const flowBoardTex = createInfoBoardTexture({
      badge: 'Alur Penggunaan Sistem',
      title: '4 Langkah Operasional',
      bullets: [
        '1. Pengurus: Kelola anggota & buka sesi QR salat',
        '2. Siswa: Scan QR tanpa login (verifikasi NIS + Nama)',
        '3. Pembina: Nilai K1–K5 & simpan Profile Matching',
        '4. Publik & Admin: Pantau Dashboard & ekspor PDF/XLSX',
      ],
      footer: 'Klik untuk buka aplikasi: simoraku.my.id',
    });
    this._addFramedExhibit(gD, {
      x: 3.9, y: 2.95, z: Z_WALL, w: 3.8, h: 3.0,
      texture: flowBoardTex,
      tooltip: 'Alur Penggunaan & Tautan Langsung Aplikasi SIMORA',
      onClick: () => this.onSelectExhibit({ type: 'demo-video' }),
    });

    // Interactive App Launch Podium Stand in front of Theater
    const podium = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.05, 0.72), this.matNavy);
    podium.position.set(0, 0.525, -11.4);
    gD.add(podium);
    const podiumTop = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.08, 0.8), this.matGold);
    podiumTop.position.set(0, 1.08, -11.4);
    podiumTop.userData = {
      interactive: true,
      tooltip: 'Podium Live Demo — Klik untuk Tonton Video & Buka simoraku.my.id',
      onClick: () => this.onSelectExhibit({ type: 'demo-video' }),
      frameMat: this.matGold,
    };
    gD.add(podiumTop);
    this.interactables.push(podiumTop);

    // -----------------------------------------------------------------------
    // ZONA E (240°): OUR TEAM — 6 Dignified Team Plaques (Team Bejo)
    // -----------------------------------------------------------------------
    const gE = this._createZoneGroup(240);
    const teamX = [-4.6, -2.76, -0.92, 0.92, 2.76, 4.6];
    TEAM_MEMBERS.forEach((m, idx) => {
      this._addFramedExhibit(gE, {
        x: teamX[idx],
        y: 2.75,
        z: Z_WALL,
        w: 1.62,
        h: 2.15,
        texture: createTeamPlaqueTexture(m),
        tooltip: `${m.name} — ${m.role} (Klik Profil)`,
        onClick: () => this.onSelectExhibit({ type: 'team', index: idx }),
        frameColor: idx === 0 ? 'gold' : 'navy',
      });
    });

    // -----------------------------------------------------------------------
    // ZONA F (300°): DOCUMENTATION & MEDIA — Flyer, Poster, 3D X-Banner & Photos
    // -----------------------------------------------------------------------
    const gF = this._createZoneGroup(300);

    // Flyer & Poster framed on left side of bay
    this._addFramedExhibit(gF, {
      x: -4.45, y: 2.85, z: Z_WALL, w: 1.9, h: 2.85,
      texture: this._loadImgTexture(PROMO_MATERIALS[0].image),
      tooltip: 'Flyer Promosi Pameran SIMORA (Klik Perbesar)',
      onClick: () => this.onSelectExhibit({ type: 'promo', index: 0 }),
    });
    this._addFramedExhibit(gF, {
      x: -2.25, y: 2.85, z: Z_WALL, w: 1.75, h: 2.85,
      texture: this._loadImgTexture(PROMO_MATERIALS[1].image),
      tooltip: 'Poster Digital @besimora.project (Klik Perbesar)',
      onClick: () => this.onSelectExhibit({ type: 'promo', index: 1 }),
    });

    // Curated 2x2 Real Exhibition Photos on right side of bay
    const photoCoords = [
      { x: 0.75, y: 3.6, idx: 0 },
      { x: 3.55, y: 3.6, idx: 3 },
      { x: 0.75, y: 1.85, idx: 2 },
      { x: 3.55, y: 1.85, idx: 5 },
    ];
    photoCoords.forEach(({ x, y, idx }) => {
      const ph = EXHIBITION_PHOTOS[idx];
      this._addFramedExhibit(gF, {
        x, y, z: Z_WALL, w: 2.55, h: 1.48,
        texture: this._loadImgTexture(ph.image),
        tooltip: `Dokumentasi Pameran: ${ph.title} (Klik Perbesar)`,
        onClick: () => this.onSelectExhibit({ type: 'photo', index: idx }),
      });
    });

    // Physical Free-Standing 3D X-Banner Stand positioned on left foreground of Zone F!
    const xBannerGroup = new THREE.Group();
    xBannerGroup.position.set(-4.35, 0, -11.9);
    xBannerGroup.rotation.y = 0.34;
    const xbStand = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.55), this.matNavy);
    xbStand.position.y = 0.04;
    xBannerGroup.add(xbStand);
    const xbPole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.35, 8), this.matGold);
    xbPole.position.set(0, 1.2, -0.06);
    xBannerGroup.add(xbPole);

    const xbCanvas = new THREE.Mesh(
      new THREE.PlaneGeometry(0.88, 2.32),
      new THREE.MeshBasicMaterial({ map: this._loadImgTexture(PROMO_MATERIALS[2].image), side: THREE.DoubleSide })
    );
    xbCanvas.position.set(0, 1.28, 0);
    xbCanvas.userData = {
      interactive: true,
      tooltip: 'Standing X-Banner SIMORA — Team Bejo (Klik Perbesar)',
      onClick: () => this.onSelectExhibit({ type: 'promo', index: 2 }),
      frameMat: this.matGold,
    };
    xBannerGroup.add(xbCanvas);
    this.interactables.push(xbCanvas);
    gF.add(xBannerGroup);
  }

  /**
   * Smoothly glide the camera to face any of the 6 Exhibition Zones (A–F).
   */
  focusZone(zoneId, instant = false) {
    const zone = ZONES.find((z) => z.id === zoneId) || ZONES[0];
    const theta = THREE.MathUtils.degToRad(zone.angleDeg);

    // Compute camera vantage inside the sunlit pavilion facing the zone wall
    // Slightly offset horizontally so desktop left-side info drawer leaves exhibits clear!
    const distFromCenter = 6.2;
    const isDesktop = window.innerWidth > 900;
    const lateralOffset = isDesktop ? -1.45 : 0; // shift slightly right of wall center

    const forward = new THREE.Vector3(Math.sin(theta), 0, -Math.cos(theta));
    const right = new THREE.Vector3(Math.cos(theta), 0, Math.sin(theta));

    const endPos = forward.clone().multiplyScalar(distFromCenter)
      .add(right.clone().multiplyScalar(lateralOffset * 0.45));
    endPos.y = 2.38;

    const targetPoint = forward.clone().multiplyScalar(14.5)
      .add(right.clone().multiplyScalar(lateralOffset));
    targetPoint.y = 2.65;

    const dir = targetPoint.clone().sub(endPos).normalize();
    const targetYaw = Math.atan2(-dir.x, -dir.z);
    const targetPitch = Math.asin(THREE.MathUtils.clamp(dir.y, -0.6, 0.6));

    if (instant) {
      this.camPos.copy(endPos);
      this.yaw = targetYaw;
      this.pitch = targetPitch;
      this.anim = null;
      this._applyCamera();
      return;
    }

    // Shortest angular interpolation for smooth yaw turn
    let deltaYaw = targetYaw - this.yaw;
    while (deltaYaw > Math.PI) deltaYaw -= Math.PI * 2;
    while (deltaYaw < -Math.PI) deltaYaw += Math.PI * 2;

    this.anim = {
      startTime: performance.now(),
      duration: 950,
      startPos: this.camPos.clone(),
      endPos,
      startYaw: this.yaw,
      endYaw: this.yaw + deltaYaw,
      startPitch: this.pitch,
      endPitch: targetPitch,
    };
  }

  _applyCamera() {
    this.camera.position.copy(this.camPos);
    const euler = new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ');
    this.camera.quaternion.setFromEuler(euler);
  }

  _bindEvents() {
    this._onResize = () => {
      if (this.disposed) return;
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    };

    this._onPointerDown = (e) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.anim = null;
      this.lastPointer = { x: e.clientX, y: e.clientY };
    };

    this._onPointerMove = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (this.isDragging) {
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        if (Math.hypot(dx, dy) > 3) this.dragMoved = true;
        this.yaw += dx * 0.0042;
        this.pitch = THREE.MathUtils.clamp(this.pitch + dy * 0.0032, -0.45, 0.55);
        this.lastPointer = { x: e.clientX, y: e.clientY };
        this._applyCamera();
        this.onHover?.(null);
      } else {
        this._checkHover(e.clientX, e.clientY);
      }
    };

    this._onPointerUp = () => {
      if (this.isDragging && !this.dragMoved) {
        this._handleClick();
      }
      this.isDragging = false;
    };

    this._onWheel = (e) => {
      this.fov = THREE.MathUtils.clamp(this.fov + e.deltaY * 0.025, 38, 68);
      this.camera.fov = this.fov;
      this.camera.updateProjectionMatrix();
    };

    this._onKeyDown = (e) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        this.keys.add(k);
        this.anim = null;
      }
    };

    this._onKeyUp = (e) => {
      this.keys.delete(e.key.toLowerCase());
    };

    window.addEventListener('resize', this._onResize);
    this.canvas.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    this.canvas.addEventListener('wheel', this._onWheel, { passive: true });
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
  }

  _checkHover(clientX, clientY) {
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, false);
    const hit = hits.length ? hits[0].object : null;

    if (hit !== this.hoveredMesh) {
      if (this.hoveredMesh?.userData?.frameMat) {
        this.hoveredMesh.userData.frameMat.emissive?.setHex(0x000000);
      }
      this.hoveredMesh = hit;
      if (hit?.userData?.frameMat && hit.userData.frameMat.emissive) {
        hit.userData.frameMat.emissive.setHex(0x92400e);
      }
      this.canvas.classList.toggle('pointer-hover', Boolean(hit));
    }

    if (hit) {
      this.onHover?.({ text: hit.userData.tooltip, x: clientX, y: clientY });
    } else {
      this.onHover?.(null);
    }
  }

  _handleClick() {
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, false);
    if (hits.length && typeof hits[0].object.userData?.onClick === 'function') {
      hits[0].object.userData.onClick();
    }
  }

  _updateMovement(dt) {
    if (!this.keys.size) return;
    const speed = 5.6 * dt;
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    if (this.keys.has('w') || this.keys.has('arrowup')) this.camPos.addScaledVector(forward, speed);
    if (this.keys.has('s') || this.keys.has('arrowdown')) this.camPos.addScaledVector(forward, -speed);
    if (this.keys.has('d') || this.keys.has('arrowright')) this.camPos.addScaledVector(right, speed);
    if (this.keys.has('a') || this.keys.has('arrowleft')) this.camPos.addScaledVector(right, -speed);

    // Keep visitor safely inside the sunlit pavilion walls (and outside center plinth)
    const radial = Math.hypot(this.camPos.x, this.camPos.z);
    if (radial > 11.6) {
      const scale = 11.6 / radial;
      this.camPos.x *= scale;
      this.camPos.z *= scale;
    } else if (radial < 2.2) {
      const scale = 2.2 / Math.max(radial, 0.01);
      this.camPos.x *= scale;
      this.camPos.z *= scale;
    }
    this._applyCamera();
  }

  _animate() {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(() => this._animate());

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Gentle camera fly-to animation
    if (this.anim) {
      const t = Math.min(1, (performance.now() - this.anim.startTime) / this.anim.duration);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      this.camPos.lerpVectors(this.anim.startPos, this.anim.endPos, ease);
      this.yaw = THREE.MathUtils.lerp(this.anim.startYaw, this.anim.endYaw, ease);
      this.pitch = THREE.MathUtils.lerp(this.anim.startPitch, this.anim.endPitch, ease);
      this._applyCamera();
      if (t >= 1) this.anim = null;
    } else {
      this._updateMovement(dt);
    }

    // Subtle breathing motion on center emblem & interactive hotspot orbs
    if (this.centerSculpture) {
      this.centerSculpture.rotation.y = elapsed * 0.4;
      this.centerSculpture.position.y = 0.95 + Math.sin(elapsed * 1.6) * 0.05;
    }
    for (let i = 0; i < this.hotspots.length; i++) {
      const orb = this.hotspots[i];
      const s = 1 + Math.sin(elapsed * 2.8 + orb.userData.phase) * 0.14;
      orb.scale.setScalar(s);
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    this.canvas.removeEventListener('wheel', this._onWheel);
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    this.renderer.dispose();
  }
}
