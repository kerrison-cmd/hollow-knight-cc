(() => {
  const png = (w, h, fn) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    fn(c.getContext('2d'));
    return c.toDataURL('image/png');
  };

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

  // --- Hollow Knight Procedural Web Audio SFX ---
  let audioCtx = null;
  const getCtx = () => {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  };

  const playNailSlash = (vol) => {
    const ctx = getCtx(), now = ctx.currentTime;
    const pitchMod = 0.92 + Math.random() * 0.16;

    // Air whoosh (filtered white noise)
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.11, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2200 * pitchMod, now);
    filter.frequency.exponentialRampToValueAtTime(550 * pitchMod, now + 0.1);
    filter.Q.value = 1.8;

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.45 * vol, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    noise.connect(filter); filter.connect(nGain); nGain.connect(ctx.destination);
    noise.start(now);

    // Metallic nail ring
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(980 * pitchMod, now);
    osc.frequency.exponentialRampToValueAtTime(320 * pitchMod, now + 0.08);
    const oGain = ctx.createGain();
    oGain.gain.setValueAtTime(0.22 * vol, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(oGain); oGain.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.085);
  };

  const playGeoChime = (vol) => {
    const ctx = getCtx(), now = ctx.currentTime;
    [1318.5, 1975.5].forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.35 * vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t); osc.stop(t + 0.36);
    });
  };

  const playSoulFocus = (vol) => {
    const ctx = getCtx(), now = ctx.currentTime;
    [440, 659.25].forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.15, now + 0.18);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.21);
    });
  };

  const hookSounds = () => {
    if (typeof PlaySound === 'function' && !PlaySound._hkHooked) {
      const origPlaySound = PlaySound;
      window.PlaySound = function(url, vol, pitchVar) {
        const masterVol = (Game.volume / 100) * (vol !== undefined ? vol : 1);
if (masterVol > 0) {
if (url.includes('clickb')) {
playNailSlash(masterVol);
return;
}
if (url.includes('shimmerClick')) {
playGeoChime(masterVol);
return;
}
if (url.includes('buy') || url.includes('upgrade')) {
playSoulFocus(masterVol);
return;
}
}
return origPlaySound.apply(this, arguments);
};
window.PlaySound._hkHooked = true;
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
Object.keys(urls).forEach((k) => {
const asset = Game.Loader.assets[k];
if (asset && asset.src !== urls[k]) {
asset.onload = () => {
if (k.startsWith('bg') && Game.DrawBackground) Game.DrawBackground();
};
asset.src = urls[k];
}
});
if (!document.getElementById('hkCustomCSS')) {
const st = document.createElement('style');
st.id = 'hkCustomCSS';
st.textContent = .shimmer { background-image: url("${ZOTE}") !important; background-size: contain !important; background-repeat: no-repeat !important; background-position: center !important; } #backgroundLeftCanvas, #backgroundCanvas, #game { background-image: url("${CROSSROADS}") !important; background-repeat: repeat !important; } #milk { filter: hue-rotate(175deg) brightness(1.3) saturate(1.3) !important; };
document.head.appendChild(st);
}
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
Game.Notify('Hallownest Skin Pack Active', 'Visuals & Hollow Knight SFX loaded!', [16, 5]);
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
