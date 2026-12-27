import * as THREE from 'three';

/**
 * Procedural texture generators for the Modern Islamic Digital Exhibition Pavilion.
 * Uses pure HTML5 Canvas so textures are razor-sharp, zero external network dependencies,
 * and fast to load on mid-range laptops & smartphones.
 */

export function createIslamicFloorTexture() {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  // Bright alabaster marble base
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, size, size);

  // Subtle tile border
  ctx.strokeStyle = 'rgba(191, 219, 254, 0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, size - 2, size - 2);

  // Delicate 8-pointed Rub el Hizb geometric star (Islamic architectural motif)
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.28;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = 'rgba(30, 58, 138, 0.11)';
  ctx.lineWidth = 2;

  for (let rot = 0; rot < 2; rot++) {
    ctx.save();
    ctx.rotate((rot * Math.PI) / 4);
    ctx.strokeRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  }

  // Subtle gold center diamond
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.18)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
  ctx.stroke();

  // Corner quarter-arcs connecting adjacent tiles
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.09)';
  const corners = [
    [-cx, -cy],
    [cx, -cy],
    [cx, cy],
    [-cx, cy],
  ];
  corners.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, size * 0.18, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGeometricWallTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  // Ultra-subtle geometric diamond lattice
  ctx.strokeStyle = 'rgba(191, 219, 254, 0.35)';
  ctx.lineWidth = 1.2;
  const step = 64;
  for (let y = 0; y <= size; y += step) {
    for (let x = 0; x <= size; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + step / 2, y);
      ctx.lineTo(x + step, y + step / 2);
      ctx.lineTo(x + step / 2, y + step);
      ctx.lineTo(x, y + step / 2);
      ctx.closePath();
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineH;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, curY);
  return curY + lineH;
}

export function createInfoBoardTexture({ badge, title, bullets = [], footer = '', dark = false }) {
  const W = 768;
  const H = 560;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  // Background
  if (dark) {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#0f275c');
    grad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = '#ffffff';
  }
  ctx.fillRect(0, 0, W, H);

  // Subtle top accent bar (Navy -> Blue -> Gold)
  const bar = ctx.createLinearGradient(0, 0, W, 0);
  bar.addColorStop(0, '#1e3a8a');
  bar.addColorStop(0.65, '#2563eb');
  bar.addColorStop(1, '#f59e0b');
  ctx.fillStyle = bar;
  ctx.fillRect(0, 0, W, 12);

  // Border frame
  ctx.strokeStyle = dark ? 'rgba(245, 158, 11, 0.55)' : '#bfdbfe';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 24, W - 28, H - 38);

  // Badge pill
  ctx.fillStyle = dark ? 'rgba(245, 158, 11, 0.2)' : '#fef3c7';
  ctx.beginPath();
  ctx.roundRect(44, 48, 220, 36, 18);
  ctx.fill();
  ctx.fillStyle = dark ? '#fbbf24' : '#b45309';
  ctx.font = '700 18px "Segoe UI", sans-serif';
  ctx.fillText(badge.toUpperCase(), 62, 72);

  // Title
  ctx.fillStyle = dark ? '#ffffff' : '#0f275c';
  ctx.font = '800 32px "Segoe UI", sans-serif';
  let y = wrapText(ctx, title, 44, 128, W - 88, 40);

  // Thin gold divider
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(44, y - 14, 96, 4);
  y += 16;

  // Bullet points
  ctx.font = '500 22px "Segoe UI", sans-serif';
  ctx.fillStyle = dark ? '#dbeafe' : '#334155';
  bullets.forEach((b) => {
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('◆', 44, y);
    ctx.fillStyle = dark ? '#e2e8f0' : '#334155';
    y = wrapText(ctx, b, 74, y, W - 118, 30) + 8;
  });

  if (footer) {
    ctx.fillStyle = dark ? '#93c5fd' : '#2563eb';
    ctx.font = '700 19px "Segoe UI", sans-serif';
    ctx.fillText(footer, 44, H - 36);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createTeamPlaqueTexture(member) {
  const W = 440;
  const H = 560;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  // Crisp white museum card
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  // Top navy arch header
  const grad = ctx.createLinearGradient(0, 0, W, 220);
  grad.addColorStop(0, '#0f275c');
  grad.addColorStop(1, '#2563eb');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 195);

  // Subtle gold trim
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 195, W, 5);

  // Monogram circle avatar
  ctx.save();
  ctx.beginPath();
  ctx.arc(W / 2, 185, 72, 0, Math.PI * 2);
  ctx.fillStyle = '#1e3a8a';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#f59e0b';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 44px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(member.initials, W / 2, 187);
  ctx.restore();

  // Member name
  ctx.textAlign = 'center';
  ctx.fillStyle = '#0f275c';
  ctx.font = '800 26px "Segoe UI", sans-serif';
  let y = wrapText(ctx, member.name, W / 2, 298, W - 48, 34);

  // Role pill
  ctx.fillStyle = '#eff6ff';
  ctx.beginPath();
  ctx.roundRect(38, y + 4, W - 76, 44, 22);
  ctx.fill();
  ctx.strokeStyle = '#bfdbfe';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#1e3a8a';
  ctx.font = '700 18px "Segoe UI", sans-serif';
  ctx.fillText(member.role, W / 2, y + 32);

  // Phase badge
  ctx.fillStyle = '#b45309';
  ctx.font = '700 16px "Segoe UI", sans-serif';
  ctx.fillText(member.phase, W / 2, y + 82);

  // Honest placeholder note
  ctx.fillStyle = '#64748b';
  ctx.font = 'italic 15px "Segoe UI", sans-serif';
  ctx.fillText('Klik untuk lihat detail kontribusi', W / 2, H - 34);

  ctx.strokeStyle = '#bfdbfe';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, W - 16, H - 16);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createZoneSignTexture(code, title) {
  const W = 640;
  const H = 128;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0f275c';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 5;
  ctx.strokeRect(6, 6, W - 12, H - 12);

  ctx.fillStyle = '#f59e0b';
  ctx.font = '800 26px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`ZONA ${code}`, W / 2, 46);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 36px "Segoe UI", sans-serif';
  ctx.fillText(title.toUpperCase(), W / 2, 94);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createTheaterScreenTexture() {
  const W = 1024;
  const H = 576;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#09183a');
  grad.addColorStop(0.55, '#1e3a8a');
  grad.addColorStop(1, '#0f275c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle geometric rings
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.24)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 210, 0, Math.PI * 2);
  ctx.stroke();

  // Play circle button
  ctx.beginPath();
  ctx.arc(W / 2, H / 2 - 20, 68, 0, Math.PI * 2);
  ctx.fillStyle = '#f59e0b';
  ctx.fill();
  ctx.fillStyle = '#09183a';
  ctx.beginPath();
  ctx.moveTo(W / 2 - 18, H / 2 - 48);
  ctx.lineTo(W / 2 + 34, H / 2 - 20);
  ctx.lineTo(W / 2 - 18, H / 2 + 8);
  ctx.closePath();
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 38px "Segoe UI", sans-serif';
  ctx.fillText('LIVE DEMONSTRATION — VIDEO SIMORA', W / 2, H / 2 + 104);

  ctx.fillStyle = '#bfdbfe';
  ctx.font = '600 24px "Segoe UI", sans-serif';
  ctx.fillText('Klik layar untuk menonton video YouTube & akses simoraku.my.id', W / 2, H / 2 + 150);

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, W - 28, H - 28);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
