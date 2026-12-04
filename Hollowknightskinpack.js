(() => {
  const png = (w, h, fn) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    fn(c.getContext('2d'));
    return c.toDataURL('image/png');
  };

  // --- Core Sprites ---
  const KNIGHT = png(256, 256, (c) => {
    c.lineJoin = 'round'; c.lineCap = 'round'; c.fillStyle = '#f8fafc'; c.strokeStyle = '#090b10'; c.lineWidth = 4.5;
    c.beginPath(); c.moveTo(86, 114); c.quadraticCurveTo(128, 111, 170, 114);
    c.bezierCurveTo(192, 98, 192, 54, 162, 36); c.lineTo(173, 32); c.lineTo(156, 24);
    c.bezierCurveTo(182, 22, 218, 52, 218, 98); c.bezierCurveTo(218, 122, 202, 136, 194, 146);
    c.bezierCurveTo(197, 184, 192, 224, 128, 224); c.bezierCurveTo(64, 224, 59, 184, 62, 146);
    c.bezierCurveTo(54, 136, 38, 122, 38, 98); c.bezierCurveTo(38, 52, 74, 22, 100, 24);
    c.lineTo(83, 32); c.lineTo(94, 36); c.bezierCurveTo(64, 54, 64, 98, 86, 114);
    c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#050608';
    c.beginPath(); c.ellipse(93, 176, 17.5, 20, -0.05, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(163, 176, 17.5, 20, 0.05, 0, Math.PI * 2); c.fill();
  });

  const ZOTE = png(96, 96, (c) => {
    c.lineJoin = 'round'; c.lineCap = 'round';
    const a = c.createRadialGradient(48, 48, 8, 48, 48, 46);
    a.addColorStop(0, 'rgba(254,240,138,0.95)'); a.addColorStop(0.55, 'rgba(245,158,11,0.5)'); a.addColorStop(1, 'rgba(245,158,11,0)');
    c.fillStyle = a; c.beginPath(); c.arc(48, 48, 46, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#451a03'; c.lineWidth = 2; c.fillStyle = '#d97706';
    c.beginPath(); c.moveTo(22, 54); c.lineTo(74, 80); c.lineTo(70, 84); c.lineTo(19, 58); c.closePath(); c.fill(); c.stroke();
    const cg = c.createLinearGradient(30, 54, 66, 88); cg.addColorStop(0, '#f59e0b'); cg.addColorStop(1, '#b45309');
    c.fillStyle = cg; c.beginPath(); c.moveTo(34, 56); c.lineTo(62, 56); c.lineTo(68, 84); c.lineTo(58, 80); c.lineTo(48, 86); c.lineTo(38, 80); c.lineTo(28, 84); c.closePath(); c.fill(); c.stroke();
    const gg = c.createLinearGradient(28, 12, 68, 60); gg.addColorStop(0, '#fef9c3'); gg.addColorStop(0.45, '#facc15'); gg.addColorStop(1, '#ca8a04');
    c.fillStyle = gg; c.beginPath(); c.moveTo(32, 30); c.bezierCurveTo(22, 22, 24, 10, 34, 8); c.bezierCurveTo(30, 16, 33, 22, 38, 25);
    c.lineTo(43, 15); c.lineTo(48, 23); c.lineTo(53, 15); c.lineTo(58, 25);
    c.bezierCurveTo(63, 22, 66, 16, 62, 8); c.bezierCurveTo(72, 10, 74, 22, 64, 30); c.lineTo(64, 52); c.quadraticCurveTo(48, 62, 32, 52); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#451a03'; c.beginPath(); c.ellipse(40, 41, 4.5, 2.5, 0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(56, 41, 4.5, 2.5, -0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(43, 50); c.quadraticCurveTo(48, 47, 53, 50); c.stroke();
  });

  const moss = (shiny) => png(100, 200, (c) => {
    c.lineJoin = 'round'; c.lineCap = 'round';
    const [m, md, dk, tp] = shiny ? ['#fde047', '#eab308', '#a16207', '#fef9c3'] : ['#22c55e', '#15803d', '#14532d', '#86efac'];
    c.strokeStyle = '#050608'; c.lineWidth = 3.5;
    [48, 76, 104, 132, 160].forEach(y => { c.beginPath(); c.moveTo(24, y); c.lineTo(10, y + 8); c.moveTo(76, y); c.lineTo(90, y + 8); c.stroke(); });
    [[168, 24, 22], [140, 30, 24], [110, 34, 26], [78, 36, 28], [44, 34, 30]].forEach(([y, rx, ry], i) => {
      const g = c.createRadialGradient(44, y - 6, 4, 50, y, rx); g.addColorStop(0, tp); g.addColorStop(0.45, m); g.addColorStop(0.85, md); g.addColorStop(1, dk);
      c.fillStyle = g; c.strokeStyle = '#052e16'; c.lineWidth = 2.5;
      c.beginPath(); c.ellipse(50, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = i % 2 === 0 ? m : md;
      c.beginPath(); c.moveTo(54 - rx, y - 6); c.lineTo(40 - rx, y + 6); c.lineTo(58 - rx, y + 10); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(46 + rx, y - 6); c.lineTo(60 + rx, y + 6); c.lineTo(42 + rx, y + 10); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = tp; c.beginPath(); c.moveTo(50, y - 16); c.lineTo(44, y + 4); c.lineTo(56, y + 4); c.closePath(); c.fill();
    });
    c.fillStyle = '#050608'; c.beginPath(); c.ellipse(50, 22, 20, 12, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = shiny ? '#fff' : '#fef08a';
    c.beginPath(); c.ellipse(40, 20, 4.5, 3.5, -0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(60, 20, 4.5, 3.5, 0.2, 0, Math.PI * 2); c.fill();
  });

  const CROSSROADS = png(512, 512, (c) => {
    const bg = c.createLinearGradient(0, 0, 0, 512);
    bg.addColorStop(0, '#0a0e1a'); bg.addColorStop(0.5, '#131b31'); bg.addColorStop(1, '#080b14');
    c.fillStyle = bg; c.fillRect(0, 0, 512, 512);
    c.fillStyle = '#0c1222'; c.fillRect(36, 0, 44, 512); c.fillRect(432, 0, 44, 512);
    c.beginPath(); c.moveTo(36, 140); c.quadraticCurveTo(256, 20, 476, 140); c.lineTo(476, 0); c.lineTo(36, 0); c.closePath(); c.fill();
    c.strokeStyle = '#1b2642'; c.lineWidth = 2;
    for (let y = 32; y < 512; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(512, y); c.stroke(); }
    for (let x = 64; x < 512; x += 128) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 512); c.stroke(); }
    [[58, 190], [454, 240]].forEach(([lx, ly]) => {
      c.strokeStyle = '#334155'; c.lineWidth = 2; c.beginPath(); c.moveTo(lx, ly - 55); c.lineTo(lx, ly); c.stroke();
      const glow = c.createRadialGradient(lx, ly + 10, 2, lx, ly + 10, 46);
      glow.addColorStop(0, 'rgba(224,242,254,0.85)'); glow.addColorStop(0.4, 'rgba(56,189,248,0.28)'); glow.addColorStop(1, 'rgba(56,189,248,0)');
      c.fillStyle = glow; c.beginPath(); c.arc(lx, ly + 10, 46, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#e0f2fe'; c.strokeStyle = '#0f172a'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(lx, ly + 10, 7, 11, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    });
  });

  const NAIL = png(32, 32, (c) => {
    c.lineJoin = 'round'; c.fillStyle = '#e2e8f0'; c.strokeStyle = '#0f172a'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(16, 2); c.lineTo(21, 22); c.lineTo(11, 22); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#64748b'; c.fillRect(9, 22, 14, 3); c.strokeRect(9, 22, 14, 3);
    c.fillStyle = '#475569'; c.fillRect(14, 25, 4, 5.5); c.strokeRect(14, 25, 4, 5.5);
  });

  const SOUL = png(64, 64, (c) => {
    const g = c.createRadialGradient(32, 32, 4, 32, 32, 30); g.addColorStop(0, '#fff'); g.addColorStop(0.5, '#bae6fd'); g.addColorStop(1, 'rgba(56,189,248,0)');
    c.fillStyle = g; c.beginPath(); c.arc(32, 32, 30, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(32, 32, 12, 0, Math.PI * 2); c.fill();
  });

  const VOID = png(256, 256, (c) => {
    const g = c.createRadialGradient(128, 128, 20, 128, 128, 124); g.addColorStop(0, 'rgba(0,0,0,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(128, 128, 124, 0, Math.PI * 2); c.fill();
  });

  // --- Custom 64x64 Building & Upgrade Icons ---
  const icon = (bg1, bg2, drawFn) => png(64, 64, (c) => {
    c.lineJoin = 'round'; c.lineCap = 'round';
    const bg = c.createRadialGradient(32, 28, 4, 32, 32, 32);
    bg.addColorStop(0, bg1); bg.addColorStop(1, bg2);
    c.fillStyle = bg; c.fillRect(0, 0, 64, 64);
    c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 2; c.strokeRect(1, 1, 62, 62);
    drawFn(c);
  });

  const ICONS = {
    'Cursor': icon('#334155', '#0f172a', (c) => { // Nail
      c.fillStyle = '#f1f5f9'; c.strokeStyle = '#020617'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(46, 10); c.lineTo(24, 42); c.lineTo(18, 36); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#64748b'; c.beginPath(); c.moveTo(14, 34); c.lineTo(28, 48); c.lineTo(25, 51); c.lineTo(11, 37); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#475569'; c.beginPath(); c.moveTo(18, 44); c.lineTo(11, 51); c.lineTo(14, 54); c.lineTo(21, 47); c.closePath(); c.fill(); c.stroke();
    }),
    'Grandma': icon('#1e293b', '#090d16', (c) => { // Elderbug
      c.fillStyle = '#475569'; c.strokeStyle = '#020617'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(16, 56); c.quadraticCurveTo(32, 34, 48, 56); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#f8fafc';
      c.beginPath(); c.moveTo(22, 36); c.quadraticCurveTo(18, 16, 26, 12); c.lineTo(28, 22); c.lineTo(36, 22); c.lineTo(38, 12); c.quadraticCurveTo(46, 16, 42, 36); c.quadraticCurveTo(32, 42, 22, 36); c.fill(); c.stroke();
      c.fillStyle = '#020617';
      c.beginPath(); c.ellipse(27, 30, 3, 4, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(37, 30, 3, 4, 0, 0, Math.PI * 2); c.fill();
    }),
    'Farm': icon('#14532d', '#052e16', (c) => { // Queen's Gardens
      c.strokeStyle = '#4ade80'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(32, 54); c.quadraticCurveTo(26, 36, 32, 20); c.stroke();
      c.fillStyle = '#86efac';
      c.beginPath(); c.ellipse(22, 40, 8, 4, -0.4, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(42, 34, 8, 4, 0.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f8fafc'; c.strokeStyle = '#bbf7d0'; c.lineWidth = 1.5;
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        c.beginPath(); c.ellipse(32 + Math.cos(a) * 8, 18 + Math.sin(a) * 8, 5, 3, a, 0, Math.PI * 2); c.fill(); c.stroke();
      }
      c.fillStyle = '#fef08a'; c.beginPath(); c.arc(32, 18, 3.5, 0, Math.PI * 2); c.fill();
    }),
    'Mine': icon('#701a75', '#2e1065', (c) => { // Crystal Peak
      const drawCrystal = (x, y, w, h, ang, col) => {
        c.save(); c.translate(x, y); c.rotate(ang);
        c.fillStyle = col; c.strokeStyle = '#fdf4ff'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(0, -h); c.lineTo(w, -h * 0.3); c.lineTo(w * 0.7, 0); c.lineTo(-w * 0.7, 0); c.lineTo(-w, -h * 0.3); c.closePath(); c.fill(); c.stroke();
        c.restore();
      };
      drawCrystal(22, 52, 7, 28, -0.25, '#e879f9');
      drawCrystal(42, 52, 7, 30, 0.25, '#d946ef');
drawCrystal(32, 54, 9, 38, 0, '#f5d0fe');
}),
'Factory': icon('#1e3a8a', '#0f172a', (c) => { // Soul Sanctum
c.strokeStyle = '#7dd3fc'; c.lineWidth = 2.5;
c.strokeRect(18, 14, 28, 36);
const g = c.createRadialGradient(32, 32, 2, 32, 32, 14);
g.addColorStop(0, '#fff'); g.addColorStop(0.6, '#38bdf8'); g.addColorStop(1, 'rgba(56,189,248,0)');
c.fillStyle = g; c.beginPath(); c.arc(32, 32, 14, 0, Math.PI * 2); c.fill();
c.fillStyle = '#fff'; c.beginPath(); c.arc(32, 32, 6, 0, Math.PI * 2); c.fill();
}),
'Bank': icon('#78350f', '#271300', (c) => { // Sly's Geo Vault
const geo = (x, y, s) => {
c.fillStyle = '#e2e8f0'; c.strokeStyle = '#0f172a'; c.lineWidth = 2;
c.beginPath(); c.moveTo(x, y - s); c.lineTo(x + s * 0.8, y); c.lineTo(x, y + s); c.lineTo(x - s * 0.8, y); c.closePath(); c.fill(); c.stroke();
c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(x, y, s * 0.25, 0, Math.PI * 2); c.fill();
};
geo(22, 38, 12); geo(42, 38, 12); geo(32, 24, 15);
}),
'Temple': icon('#18181b', '#000000', (c) => { // Abyss Shrine
c.fillStyle = '#09090b'; c.strokeStyle = '#e4e4e7'; c.lineWidth = 2.5;
c.beginPath(); c.arc(32, 34, 14, 0, Math.PI * 2); c.fill(); c.stroke();
c.beginPath(); c.moveTo(22, 24); c.quadraticCurveTo(14, 12, 26, 10); c.stroke();
c.beginPath(); c.moveTo(42, 24); c.quadraticCurveTo(50, 12, 38, 10); c.stroke();
c.fillStyle = '#fff';
c.beginPath(); c.ellipse(27, 34, 2.5, 4, 0, 0, Math.PI * 2); c.fill();
c.beginPath(); c.ellipse(37, 34, 2.5, 4, 0, 0, Math.PI * 2); c.fill();
}),
'Wizard tower': icon('#312e81', '#0f172a', (c) => { // Snail Shaman
c.strokeStyle = '#e0f2fe'; c.lineWidth = 3;
c.beginPath();
for (let t = 0; t < 18; t += 0.3) {
const r = t * 1.1;
const x = 32 + Math.cos(t) * r, y = 32 + Math.sin(t) * r;
if (t === 0) c.moveTo(x, y); else c.lineTo(x, y);
}
c.stroke();
}),
'Shipment': icon('#3f2e21', '#1c140d', (c) => { // Stag Station
c.fillStyle = '#d97706'; c.strokeStyle = '#fef3c7'; c.lineWidth = 2;
c.beginPath(); c.moveTo(20, 44); c.quadraticCurveTo(20, 18, 32, 18); c.quadraticCurveTo(44, 18, 44, 44); c.closePath(); c.fill(); c.stroke();
c.fillStyle = '#fef08a'; c.beginPath(); c.arc(32, 46, 4, 0, Math.PI * 2); c.fill();
}),
'Alchemy lab': icon('#a16207', '#422006', (c) => { // Hive Honeyworks
c.fillStyle = '#facc15'; c.strokeStyle = '#713f12'; c.lineWidth = 2;
const hex = (cx, cy, r) => {
c.beginPath();
for (let i = 0; i < 6; i++) {
const a = (Math.PI / 3) * i;
const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
}
c.closePath(); c.fill(); c.stroke();
};
hex(25, 25, 10); hex(40, 25, 10); hex(32, 38, 10);
}),
'Portal': icon('#831843', '#3b0764', (c) => { // Dream Nail Rift
c.strokeStyle = '#f472b6'; c.lineWidth = 3;
c.beginPath(); c.arc(32, 32, 16, 0, Math.PI * 2); c.stroke();
c.strokeStyle = '#fbcfe8'; c.lineWidth = 1.5;
c.beginPath(); c.arc(32, 32, 10, 0, Math.PI * 2); c.stroke();
c.beginPath(); c.moveTo(32, 10); c.lineTo(32, 54); c.moveTo(10, 32); c.lineTo(54, 32); c.stroke();
}),
'Time machine': icon('#e2e8f0', '#64748b', (c) => { // White Palace
c.fillStyle = '#ffffff'; c.strokeStyle = '#0f172a'; c.lineWidth = 2;
c.beginPath(); c.moveTo(16, 48); c.lineTo(14, 16); c.lineTo(24, 30); c.lineTo(32, 12); c.lineTo(40, 30); c.lineTo(50, 16); c.lineTo(48, 48); c.closePath(); c.fill(); c.stroke();
}),
'Antimatter condenser': icon('#09090b', '#18181b', (c) => { // Void Heart
c.strokeStyle = '#fff'; c.lineWidth = 2;
for (let i = 0; i < 8; i++) {
const a = (i * Math.PI) / 4;
c.beginPath(); c.moveTo(32, 32); c.lineTo(32 + Math.cos(a) * 22, 32 + Math.sin(a) * 22); c.stroke();
}
c.fillStyle = '#000'; c.beginPath(); c.arc(32, 32, 10, 0, Math.PI * 2); c.fill(); c.stroke();
}),
'Prism': icon('#f59e0b', '#78350f', (c) => { // Radiance Beacon
c.fillStyle = '#fef9c3';
for (let i = 0; i < 12; i++) {
const a = (i * Math.PI) / 6;
c.beginPath(); c.moveTo(32, 32); c.lineTo(32 + Math.cos(a - 0.1) * 24, 32 + Math.sin(a - 0.1) * 24); c.lineTo(32 + Math.cos(a + 0.1) * 24, 32 + Math.sin(a + 0.1) * 24); c.closePath(); c.fill();
}
c.fillStyle = '#fff'; c.beginPath(); c.arc(32, 32, 9, 0, Math.PI * 2); c.fill();
}),
'Chancemaker': icon('#991b1b', '#450a0a', (c) => { // Grimm Troupe
c.fillStyle = '#ef4444'; c.strokeStyle = '#fecaca'; c.lineWidth = 1.5;
c.beginPath(); c.moveTo(32, 10); c.quadraticCurveTo(48, 28, 40, 48); c.quadraticCurveTo(32, 54, 24, 48); c.quadraticCurveTo(16, 28, 32, 10); c.fill(); c.stroke();
c.fillStyle = '#fef2f2'; c.beginPath(); c.ellipse(27, 36, 2, 4, 0, 0, Math.PI * 2); c.fill();
c.beginPath(); c.ellipse(37, 36, 2, 4, 0, 0, Math.PI * 2); c.fill();
}),
'Fractal engine': icon('#475569', '#0f172a', (c) => { // Path of Pain Buzzsaw
c.fillStyle = '#cbd5e1'; c.strokeStyle = '#020617'; c.lineWidth = 1.5;
c.beginPath();
for (let i = 0; i < 16; i++) {
const a = (i * Math.PI * 2) / 16;
const r = i % 2 === 0 ? 22 : 14;
const x = 32 + Math.cos(a) * r, y = 32 + Math.sin(a) * r;
if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
}
c.closePath(); c.fill(); c.stroke();
c.fillStyle = '#0f172a'; c.beginPath(); c.arc(32, 32, 5, 0, Math.PI * 2); c.fill();
}),
'Javascript console': icon('#cbd5e1', '#334155', (c) => { // King's Brand
c.strokeStyle = '#fff'; c.lineWidth = 3;
c.beginPath(); c.moveTo(20, 14); c.lineTo(24, 38); c.lineTo(32, 50); c.lineTo(40, 38); c.lineTo(44, 14); c.stroke();
c.beginPath(); c.moveTo(24, 26); c.lineTo(32, 34); c.lineTo(40, 26); c.stroke();
}),
'Idleverse': icon('#ca8a04', '#422006', (c) => { // Godhome Pantheon
c.strokeStyle = '#fef08a'; c.lineWidth = 3;
c.beginPath(); c.moveTo(22, 14); c.lineTo(22, 34); c.quadraticCurveTo(22, 42, 32, 42); c.quadraticCurveTo(42, 42, 42, 34); c.lineTo(42, 14); c.stroke();
c.beginPath(); c.moveTo(32, 42); c.lineTo(32, 54); c.stroke();
}),
'Cortex baker': icon('#0284c7', '#0c4a6e', (c) => { // Wyrm's Foresight
c.fillStyle = '#f8fafc'; c.strokeStyle = '#0f172a'; c.lineWidth = 2;
c.beginPath(); c.moveTo(12, 32); c.quadraticCurveTo(32, 14, 52, 32); c.quadraticCurveTo(32, 50, 12, 32); c.fill(); c.stroke();
c.fillStyle = '#020617'; c.beginPath(); c.ellipse(32, 32, 4, 10, 0, 0, Math.PI * 2); c.fill();
}),
'You': icon('#f8fafc', '#1e293b', (c) => { // The Hollow Knight
c.fillStyle = '#fff'; c.strokeStyle = '#020617'; c.lineWidth = 2;
c.beginPath(); c.moveTo(22, 38); c.quadraticCurveTo(18, 16, 26, 10); c.lineTo(28, 22); c.lineTo(36, 22); c.lineTo(38, 10); c.quadraticCurveTo(46, 16, 42, 38); c.quadraticCurveTo(32, 48, 22, 38); c.fill(); c.stroke();
c.fillStyle = '#020617';
c.beginPath(); c.ellipse(27, 32, 3, 4.5, -0.1, 0, Math.PI * 2); c.fill();
c.beginPath(); c.ellipse(37, 32, 3, 4.5, 0.1, 0, Math.PI * 2); c.fill();
})
};
const BUILDING_MAP = {
'Cursor': ['Nail', 'Nails', 'Forges sharper strikes against the Knight.'],
'Grandma': ['Elderbug', 'Elderbugs', 'Offers quiet wisdom from Dirtmouth.'],
'Farm': ["Queen's Gardens", "Queen's Gardens", 'Cultivates thorny blooms and White Lady spores.'],
'Mine': ['Crystal Peak', 'Crystal Peaks', 'Excavates humming pink crystals from the heights.'],
'Factory': ['Soul Sanctum', 'Soul Sanctums', 'Distills pure Soul energy in arcane vessels.'],
'Bank': ["Sly's Geo Vault", "Sly's Geo Vaults", 'Hoards gleaming Geo beneath Dirtmouth.'],
'Temple': ['Abyss Shrine', 'Abyss Shrines', 'Channels ancient Void from beneath the world.'],
'Wizard tower': ['Snail Shaman', 'Snail Shamans', 'Weaves swirling Soul spells in overgrown mounds.'],
'Shipment': ['Stag Station', 'Stag Stations', 'Rings the station bell to summon the Last Stag.'],
'Alchemy lab': ['Hive Honeyworks', 'Hive Honeyworks', 'Synthesizes golden Hiveblood inside the Kingdom.'],
'Portal': ['Dream Nail Rift', 'Dream Nail Rifts', 'Cuts open the veil into the Dream Realm.'],
'Time machine': ['White Palace', 'White Palaces', 'Pulls Pale King relics out of vanished memory.'],
'Antimatter condenser': ['Void Heart', 'Void Hearts', 'Unifies the Void under the bearer’s will.'],
'Prism': ['Radiance Beacon', 'Radiance Beacons', 'Refracts blinding light from the forgotten sun.'],
'Chancemaker': ['Grimm Troupe', 'Grimm Troupes', 'Harvests scarlet nightmare flames across kingdoms.'],
'Fractal engine': ['Path of Pain', 'Paths of Pain', 'Spinning buzzsaws forged in endless recursion.'],
'Javascript console': ["Pale King's Seal", "Pale King's Seals", 'Rewrites Hallownest’s eternal laws directly.'],
'Idleverse': ['Godhome Pantheon', 'Godhome Pantheons', 'Attunes to gods across parallel dream realms.'],
'Cortex baker': ["Wyrm's Foresight", "Wyrm's Foresights", 'Dreams entire kingdoms into existence.'],
'You': ['The Hollow Knight', 'The Hollow Knights', 'Sealed within the Black Egg to contain the light.']
};
const UPGRADE_RENAMES = {
'Reinforced index finger': ['Sharpened Nail', 'The Nailsmith has honed your blade.'],
'Carpal tunnel prevention cream': ['Channeled Nail', 'Pale Ore strengthens your strike.'],
'Ambidextrous': ['Coiled Nail', 'Intricate coils hum with Soul.'],
'Thousand fingers': ['Pure Nail', 'The ultimate form of the Nail.'],
'Million fingers': ["Nailmaster's Glory", 'Sheo, Oro, and Mato approve.'],
'Forwards from grandma': ["Elderbug's Tales", 'Stories of Hallownest before the infection.'],
'Steel-plated rolling pins': ['Dirtmouth Bench', 'Rest here to map your surroundings.'],
'Lubricated dentures': ['Delicate Flower', 'Fragile, radiant, and carried from Grey Mourner.']
};
// --- Hollow Knight Procedural Web Audio SFX ---
let audioCtx = null;
const getCtx = () => {
if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
if (audioCtx.state === 'suspended') audioCtx.resume();
return audioCtx;
};
const getVol = () => (typeof Game !== 'undefined' && Game.volume ? Game.volume / 100 : 0.75);
const playNailSlash = () => {
const vol = getVol();
if (vol <= 0) return;
const ctx = getCtx(), now = ctx.currentTime;
const pitchMod = 0.92 + Math.random() * 0.16;
const buf = ctx.createBuffer(1, ctx.sampleRate * 0.11, ctx.sampleRate);
const data = buf.getChannelData(0);
for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
const noise = ctx.createBufferSource(); noise.buffer = buf;
const filter = ctx.createBiquadFilter(); filter.type = 'bandpass';
filter.frequency.setValueAtTime(2200 * pitchMod, now);
filter.frequency.exponentialRampToValueAtTime(550 * pitchMod, now + 0.1);
filter.Q.value = 1.8;
const nGain = ctx.createGain();
nGain.gain.setValueAtTime(0.55 * vol, now);
nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
noise.connect(filter); filter.connect(nGain); nGain.connect(ctx.destination);
noise.start(now);
const osc = ctx.createOscillator(); osc.type = 'triangle';
osc.frequency.setValueAtTime(980 * pitchMod, now);
osc.frequency.exponentialRampToValueAtTime(320 * pitchMod, now + 0.08);
const oGain = ctx.createGain();
oGain.gain.setValueAtTime(0.3 * vol, now);
oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
osc.connect(oGain); oGain.connect(ctx.destination);
osc.start(now); osc.stop(now + 0.085);
};
const playGeoChime = () => {
const vol = getVol();
if (vol <= 0) return;
const ctx = getCtx(), now = ctx.currentTime;
[1318.5, 1975.5].forEach((freq, idx) => {
const t = now + idx * 0.055;
const osc = ctx.createOscillator(); osc.type = 'sine';
osc.frequency.setValueAtTime(freq, t);
const gain = ctx.createGain();
gain.gain.setValueAtTime(0.45 * vol, t);
gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
osc.connect(gain); gain.connect(ctx.destination);
osc.start(t); osc.stop(t + 0.36);
});
};
const playSoulFocus = () => {
const vol = getVol();
if (vol <= 0) return;
const ctx = getCtx(), now = ctx.currentTime;
[440, 659.25].forEach((freq) => {
const osc = ctx.createOscillator(); osc.type = 'sine';
osc.frequency.setValueAtTime(freq, now);
osc.frequency.exponentialRampToValueAtTime(freq * 1.15, now + 0.18);
const gain = ctx.createGain();
gain.gain.setValueAtTime(0.28 * vol, now);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
osc.connect(gain); gain.connect(ctx.destination);
osc.start(now); osc.stop(now + 0.21);
});
};
const hookSounds = () => {
if (typeof Sounds !== 'undefined') {
for (let i = 1; i <= 7; i++) {
if (Sounds['snd/clickb' + i + '.mp3']) Sounds['snd/clickb' + i + '.mp3'].volume = 0;
if (Sounds['snd/click' + i + '.mp3']) Sounds['snd/click' + i + '.mp3'].volume = 0;
}
if (Sounds['snd/shimmerClick.mp3']) Sounds['snd/shimmerClick.mp3'].volume = 0;
}
if (!document._hkSoundListener) {
document.addEventListener('pointerdown', (e) => {
if (e.target.closest('#bigCookie')) playNailSlash();
else if (e.target.closest('.shimmer')) playGeoChime();
else if (e.target.closest('.product.unlocked.enabled, .crate.upgrade.enabled')) playSoulFocus();
}, true);
document._hkSoundListener = true;
}
};
const urls = {
'perfectCookie.png': KNIGHT,
'goldCookie.png': ZOTE,
'wrinkler.png': moss(false),
'shinyWrinkler.png': moss(true),
'winterWrinkler.png': moss(false),
'cursor.png': NAIL,
'cookieShadow.png': VOID,
'bgBlue.jpg': CROSSROADS,
'bgBW.jpg': CROSSROADS,
'cookieShine.png': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='
};
const sImg = new Image();
sImg.src = SOUL;
const applySkin = () => {
if (!Game || !Game.Loader || !Game.Loader.assets) return;
hookSounds();
// 1. Replace core graphics
Object.keys(urls).forEach((k) => {
const asset = Game.Loader.assets[k];
if (asset && asset.src !== urls[k]) {
asset.onload = () => {
if (k.startsWith('bg') && Game.DrawBackground) Game.DrawBackground();
};
asset.src = urls[k];
}
});
// 2. Rename Buildings & Apply Custom Icons
let iconCSS = '';
if (Game.Objects) {
Object.keys(BUILDING_MAP).forEach((origName) => {
const obj = Game.Objects[origName];
if (obj) {
const [sing, plur, desc] = BUILDING_MAP[origName];
if (obj.dname !== sing) {
obj.dname = sing;
obj.single = sing;
obj.plural = plur;
obj.desc = desc;
const titleEl = document.querySelector(#productName${obj.id});
if (titleEl) titleEl.textContent = sing;
}
if (ICONS[origName]) {
iconCSS += #productIcon${obj.id}, #productIconOff${obj.id} { background-image: url("${ICONS[origName]}") !important; background-position: 0 0 !important; background-size: 64px 64px !important; }\n;
}
}
});
}
// 3. Rename Key Upgrades & Apply Tiered Nail Icons
if (Game.Upgrades) {
Object.keys(UPGRADE_RENAMES).forEach((uName) => {
const upg = Game.Upgrades[uName];
if (upg && upg.dname !== UPGRADE_RENAMES[uName][0]) {
upg.dname = UPGRADE_RENAMES[uName][0];
upg.ddesc = UPGRADE_RENAMES[uName][1] + '
' + upg.ddesc;
}
});
Object.values(Game.Upgrades).forEach((upg) => {
if (upg.buildingTie && ICONS[upg.buildingTie.name]) {
iconCSS += .crate.upgrade[data-id="${upg.id}"] .icon, #upgrade${upg.id} { background-image: url("${ICONS[upg.buildingTie.name]}") !important; background-position: 0 0 !important; background-size: 48px 48px !important; }\n;
}
});
}
if (!document.getElementById('hkCustomCSS')) {
const st = document.createElement('style');
st.id = 'hkCustomCSS';
st.textContent = .shimmer { background-image: url("${ZOTE}") !important; background-size: contain !important; background-repeat: no-repeat !important; background-position: center !important; } #backgroundLeftCanvas, #backgroundCanvas, #game { background-image: url("${CROSSROADS}") !important; background-repeat: repeat !important; } #milk { filter: hue-rotate(175deg) brightness(1.3) saturate(1.3) !important; } ${iconCSS};
document.head.appendChild(st);
}
// 4. Soul click particles
if (Game.particlesDraw && !Game.particlesDraw._hkHooked) {
Game.particlesDraw = function(z) {
const ctx = Game.LeftBackground; ctx.fillStyle = '#e0f2fe'; ctx.font = '20px Merriweather'; ctx.textAlign = 'center'; ctx.save();
for (let i = 0; i < Game.particlesN; i++) {
const me = Game.particles[i];
if (me.z == z && me.life != -1) {
ctx.globalAlpha = Math.pow(1 - (me.life / (Game.fps * me.dur)), 0.5);
if (me.text) ctx.fillText(me.text, me.x, me.y);
else { ctx.translate(me.x, me.y); ctx.rotate((me.r / 360) * Math.PI * 2); const s = 44 * me.size; ctx.drawImage(sImg, -s / 2, -s / 2, s, s); ctx.rotate(-(me.r / 360) * Math.PI * 2); ctx.translate(-me.x, -me.y); }
}
}
ctx.restore();
};
Game.particlesDraw._hkHooked = true;
}
};
const modObj = {
init: function() {
applySkin();
setInterval(applySkin, 1000);
if (Game.BuildStore) Game.BuildStore();
if (Game.RebuildUpgrades) Game.RebuildUpgrades();
Game.Notify('Hallownest Skin Pack v3', 'Buildings, Icons, Lore & SFX loaded!', [16, 5]);
}
};
if (typeof Game !== 'undefined' && Game.ready) {
Game.registerMod('hallownestSkinPack', modObj);
} else {
const wait = setInterval(() => {
if (typeof Game !== 'undefined' && Game.ready) {
clearInterval(wait);
Game.registerMod('hallownestSkinPack', modObj);
}
}, 250);
}
})();
