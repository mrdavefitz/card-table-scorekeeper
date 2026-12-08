/*
  Saucer Shootout for the scorekeeper's "Play on this phone": the same waves as House Rules.
  The engine part below is copied from House Rules (public/saucer-sky.js and the drawing in
  public/saucer-view.js) by a build script, so a wave flies the same paths in both apps.
  Exposes window.SaucerShootout = { KINDS, playWave(container, options) }.
*/
(function () {
  'use strict';
  const SKY = '#22283a';
// Saucer Shootout's sky: which targets fly in a wave and where each one is at any moment.
// The server and every phone run this same file, so a shot is judged on the same paths the
// player saw. Coordinates are a fixed portrait sky, 600 wide and 900 tall; phones scale it.

const SKY_W = 600;
const SKY_H = 900;
const WAVE_SECONDS = 30;
const COUNTDOWN_MS = 3000;

/** The targets, their points and how big a tap counts as a hit (radius in sky units). */
const KINDS = {
  saucer: { pts: 10, r: 42, hp: 1, name: 'Saucer' },
  scout: { pts: 20, r: 30, hp: 1, name: 'Alien scout' },
  mother: { pts: 50, r: 56, hp: 3, name: 'Mothership' },
  comet: { pts: 75, r: 26, hp: 1, name: 'Comet' },
  cow: { pts: -30, r: 38, hp: 1, name: 'Cow', friend: true },
};

const SPEEDS = { gentle: 0.75, normal: 1, fast: 1.3 };

/** A small seeded random source returning 0..1. */
function seeded(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Streak multiplier: ×2 from 3 hits in a row, ×3 from 6, ×4 from 10. */
const multiplier = (streak) => (streak >= 10 ? 4 : streak >= 6 ? 3 : streak >= 3 ? 2 : 1);

/** Sharpshooter bonus for a wave: accuracy × 50, once you hit 5 or more. */
const sharpBonus = (hits, shots) => (hits >= 5 && shots ? Math.round((hits / shots) * 50) : 0);

/** Every target in wave w (1-based). Each wave is 12% faster than the one before. */
function makeWave(seed, w, speed = 'normal') {
  const R = seeded(seed * 7919 + w * 104729);
  const f = (1 + 0.12 * (w - 1)) * (SPEEDS[speed] || 1);
  const list = [];
  let t = 0.8, id = 0;
  while (t < WAVE_SECONDS - 2.5) {
    const x = R();
    const k = x < 0.5 ? 'saucer' : x < 0.74 ? 'scout' : x < 0.84 ? 'cow' : x < 0.93 ? 'mother' : 'comet';
    const base = { saucer: 6, scout: 4.4, mother: 10, comet: 1.8, cow: 5.5 }[k];
    list.push({
      id: id++, k, t0: round(t), life: round(base / f), dir: R() < 0.5 ? 1 : -1,
      y: k === 'mother' ? 150 : k === 'comet' ? 120 : Math.round(220 + R() * 420),
      amp: k === 'scout' ? 70 : k === 'saucer' ? 24 : 0, fq: round(1 + R() * 2), x: Math.round(80 + R() * 440),
    });
    t += (0.55 + R() * 0.9) / f;
  }
  return list;
}
const round = (n) => Math.round(n * 1000) / 1000;

/** Where target g is t seconds into the wave, or null when it isn't in the sky. */
function targetAt(g, t) {
  const u = (t - g.t0) / g.life;
  if (u < 0 || u > 1) return null;
  if (g.k === 'cow') return { x: g.x, y: SKY_H + 40 - u * (SKY_H - 120) };
  if (g.k === 'comet') { const x0 = g.dir > 0 ? -60 : SKY_W + 60; return { x: x0 + g.dir * u * (SKY_W + 120), y: g.y + u * 360 }; }
  const x0 = g.dir > 0 ? -70 : SKY_W + 70;
  return { x: x0 + g.dir * u * (SKY_W + 140), y: g.y + g.amp * Math.sin(u * Math.PI * 2 * g.fq) };
}

/** The live target nearest a tap at (x, y), t seconds in, skipping ones already gone. */
function hitTest(list, gone, x, y, t, slack = 8) {
  let best = null, bestD = Infinity;
  for (const g of list) {
    if (gone[g.id]) continue;
    const p = targetAt(g, t);
    if (!p) continue;
    const d = Math.hypot(p.x - x, p.y - y);
    if (d < KINDS[g.k].r + slack && d < bestD) { bestD = d; best = { g, p }; }
  }
  return best;
}

/** How bots shoot: share of targets they go for, share of those they hit, and how far across the sky they wait. */
const BOT_AIM = {
  easy: { tries: 0.5, hit: 0.45, wait: 0.6 },
  medium: { tries: 0.65, hit: 0.6, wait: 0.45 },
  hard: { tries: 0.8, hit: 0.8, wait: 0.3 },
};

function backdrop(c) {
  c.fillStyle = '#f4f4f1';
  c.globalAlpha = 0.5;
  for (const st of stars) c.fillRect(st.x, st.y, st.big ? 2 : 1, st.big ? 2 : 1);
  c.globalAlpha = 1;
  c.fillStyle = '#e8e4d4'; ell(c, 480, 110, 34, 34); c.fillStyle = SKY; ell(c, 494, 100, 30, 30);
  c.fillStyle = '#1a2030'; c.beginPath(); c.moveTo(0, SKY_H); c.lineTo(0, 780); c.quadraticCurveTo(150, 720, 300, 790); c.quadraticCurveTo(450, 740, SKY_W, 770); c.lineTo(SKY_W, SKY_H); c.fill();
  c.fillStyle = '#151a28'; c.beginPath(); c.moveTo(0, SKY_H); c.lineTo(0, 840); c.quadraticCurveTo(250, 800, SKY_W, 850); c.lineTo(SKY_W, SKY_H); c.fill();
}


/** One target. hp is hits left (the mothership shows it as a ring of three lights and cracks). */
function sprite(c, k, x, y, s, hp, t, dir = 1, icon = false) {
  c.save(); c.translate(x, y); c.scale(s, s);
  if (k === 'saucer') {
    c.fillStyle = '#9dbbe8'; ell(c, 0, -10, 20, 18); c.fillStyle = '#bfc6d4'; ell(c, 0, 4, 42, 13); c.fillStyle = '#6f7a8f'; ell(c, 0, 10, 30, 6);
    for (let i = -2; i <= 2; i++) { c.fillStyle = (Math.floor(t * 6) + i) % 2 ? '#f2cf6b' : '#fff3c4'; ell(c, i * 14, 4, 3.5, 3.5); }
  } else if (k === 'scout') {
    c.fillStyle = 'rgba(157,187,232,.25)'; ell(c, 0, 0, 30, 30); c.fillStyle = '#86c9bb'; ell(c, 0, 4, 16, 18);
    c.fillStyle = '#17181a'; ell(c, -6, 0, 5, 7); ell(c, 6, 0, 5, 7);
    c.strokeStyle = '#86c9bb'; c.lineWidth = 3; c.beginPath(); c.moveTo(-6, -12); c.lineTo(-12, -24); c.moveTo(6, -12); c.lineTo(12, -24); c.stroke();
    c.fillStyle = '#d8ef5f'; ell(c, -12, -24, 3, 3); ell(c, 12, -24, 3, 3);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 29, 3.6, 4.6); c.stroke();
  } else if (k === 'mother') {
    const max = KINDS.mother.hp, left = Math.max(0, hp);
    // Health ring: three arcs round the ship, lit for each hit it still needs.
    for (let i = 0; i < max; i++) {
      const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / max + 0.12, a1 = a0 + (2 * Math.PI) / max - 0.24;
      c.strokeStyle = i < left ? '#f2cf6b' : 'rgba(244,244,241,.18)'; c.lineWidth = 6;
      c.beginPath(); c.arc(0, 0, 70, a0, a1); c.stroke();
    }
    c.fillStyle = left === 1 ? '#a99bd0' : '#bfb0e3'; ell(c, 0, 0, 58, 20); c.fillStyle = '#8f7fbf'; ell(c, 0, 8, 44, 8); c.fillStyle = '#e6e0f6'; ell(c, 0, -14, 22, 10);
    for (let i = 0; i < max; i++) { c.fillStyle = i < left ? '#f2cf6b' : '#4a4560'; ell(c, -16 + i * 16, 1, 5, 5); }
    // Cracks once it has been hit.
    c.strokeStyle = '#17181a'; c.lineWidth = 2.5; c.lineCap = 'round';
    if (left < max) { c.beginPath(); c.moveTo(-40, -6); c.lineTo(-30, 2); c.lineTo(-36, 10); c.stroke(); }
    if (left < max - 1) { c.beginPath(); c.moveTo(34, -10); c.lineTo(26, -2); c.lineTo(36, 6); c.lineTo(30, 14); c.stroke(); }
  } else if (k === 'comet') {
    c.fillStyle = 'rgba(242,207,107,.35)'; c.beginPath(); c.moveTo(0, -9); c.lineTo(-58, -26); c.lineTo(-52, -16); c.lineTo(0, 9); c.fill();
    star(c, 0, 0, 22, 10, '#f2cf6b');
  } else if (k === 'cow') {
    if (!icon) { c.fillStyle = 'rgba(216,239,95,.16)'; c.fillRect(-34, -900, 68, 940); }
    c.fillStyle = '#f4f4f1'; ell(c, 0, 0, 30, 20); c.fillStyle = '#5b4636'; ell(c, -10, -4, 9, 7); ell(c, 12, 6, 7, 6);
    c.fillStyle = '#f4f4f1'; ell(c, 28, -12, 12, 10); c.fillStyle = '#e6b3c8'; ell(c, 34, -8, 6, 4); c.fillStyle = '#17181a'; ell(c, 26, -15, 2, 2);
    c.fillStyle = '#5b4636'; for (const lx of [-18, -6, 8, 20]) c.fillRect(lx - 2, 16, 5, 12);
  }
  c.restore();
}
function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
function star(c, x, y, R, r, col) { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, d = i % 2 ? r : R; c.lineTo(x + d * Math.cos(a), y + d * Math.sin(a)); } c.fill(); }


  const stars = (function makeStars() { let s = 9; const r = function next() { s = (s * 16807) % 2147483647; return s / 2147483647; }; return Array.from({ length: 70 }, function star() { return { x: r() * SKY_W, y: r() * SKY_H * 0.8, big: r() < 0.15 }; }); })();
  const reduce = function reduceMotion() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /**
   * Plays one 30-second wave on this phone for one player.
   * options: { seed, wave, speed, onDone({ score, hits, shots, bonus, total }) }
   */
  function playWave(container, options) {
    const list = makeWave(options.seed, options.wave, options.speed || 'normal');
    const me = { score: 0, streak: 0, hits: 0, shots: 0, best: 0, gone: {}, hp: {} };
    let fx = [];
    container.textContent = '';
    const box = document.createElement('div');
    box.className = 'saucer-sky';
    box.innerHTML = '<canvas aria-label="The sky: tap a target to shoot it"></canvas><div class="saucer-hud"><div class="saucer-row"><span class="saucer-score">0</span><span class="saucer-dots"></span><b class="saucer-mult">×1</b></div><div class="saucer-time"><i></i></div><div class="saucer-count"></div></div>';
    container.appendChild(box);
    const cv = box.querySelector('canvas');
    const c = cv.getContext('2d');
    let startAt = performance.now() + COUNTDOWN_MS;
    let finished = false;
    const time = function waveTime() { return ((hiddenAt || performance.now()) - startAt) / 1000; };
    // The wave clock stops while the app is in the background (a call, a text), so the turn isn't lost.
    let hiddenAt = 0;
    const onHide = function () {
      if (!box.isConnected) { document.removeEventListener('visibilitychange', onHide); return; }
      if (document.hidden) { if (!hiddenAt) { hiddenAt = performance.now(); } return; }
      if (hiddenAt) { startAt += performance.now() - hiddenAt; hiddenAt = 0; }
    };
    document.addEventListener('visibilitychange', onHide);

    cv.addEventListener('pointerdown', function onTap(e) {
      e.preventDefault();
      const t = time();
      if (finished || t < 0 || t > WAVE_SECONDS) { return; }
      const b = cv.getBoundingClientRect();
      const s = Math.min(b.width / SKY_W, b.height / SKY_H);
      const x = (e.clientX - b.left - (b.width - SKY_W * s) / 2) / s;
      const y = (e.clientY - b.top - (b.height - SKY_H * s) / 2) / s;
      me.shots++;
      const hit = hitTest(list, me.gone, x, y, t);
      if (!hit) { me.streak = 0; fx.push({ kind: 'miss', x: x, y: y, txt: '', at: performance.now() }); return; }
      const g = hit.g, k = KINDS[g.k];
      if (k.friend) { me.score = Math.max(0, me.score + k.pts); me.streak = 0; box.querySelector('.saucer-score').textContent = me.score; me.gone[g.id] = 1; fx.push({ kind: 'bad', x: hit.p.x, y: hit.p.y, txt: '−30', at: performance.now() }); return; }
      me.hits++;
      me.hp[g.id] = (me.hp[g.id] === undefined ? k.hp : me.hp[g.id]) - 1;
      if (me.hp[g.id] > 0) { fx.push({ kind: 'ding', x: hit.p.x, y: hit.p.y, txt: '', at: performance.now() }); return; }
      me.streak++;
      me.best = Math.max(me.best, me.streak);
      const pts = k.pts * multiplier(me.streak);
      me.score += pts; me.gone[g.id] = 1;
      fx.push({ kind: 'pop', x: hit.p.x, y: hit.p.y, txt: '+' + pts, at: performance.now() });
    });

    function hud() {
      const t = time();
      box.querySelector('.saucer-score').textContent = me.score;
      box.querySelector('.saucer-dots').innerHTML = Array.from({ length: 10 }, function dot(_, i) { return '<i class="' + (i < me.streak ? 'on' : '') + '"></i>'; }).join('');
      const m = multiplier(me.streak);
      const mult = box.querySelector('.saucer-mult');
      mult.textContent = '×' + m; mult.className = 'saucer-mult' + (m > 1 ? ' lit' : '');
      box.querySelector('.saucer-time i').style.width = (t < 0 ? 100 : Math.max(0, 100 - (t / WAVE_SECONDS) * 100)) + '%';
      box.querySelector('.saucer-count').textContent = t < 0 ? String(Math.ceil(-t)) : '';
    }

    function paint() {
      const b = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      if (cv.width !== Math.round(b.width * dpr) || cv.height !== Math.round(b.height * dpr)) { cv.width = Math.round(b.width * dpr); cv.height = Math.round(b.height * dpr); }
      const s = Math.min(b.width / SKY_W, b.height / SKY_H) * dpr, calm = reduce();
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = SKY; c.fillRect(0, 0, cv.width, cv.height);
      c.setTransform(s, 0, 0, s, (cv.width - SKY_W * s) / 2, (cv.height - SKY_H * s) / 2);
      backdrop(c);
      const t = time();
      if (t >= 0 && t <= WAVE_SECONDS) {
        list.forEach(function drawTarget(g) {
          if (me.gone[g.id]) { return; }
          const p = targetAt(g, t);
          if (!p) { return; }
          const hp = me.hp[g.id] === undefined ? KINDS[g.k].hp : me.hp[g.id];
          if (g.k === 'comet' && !calm) { c.save(); c.translate(p.x, p.y); c.rotate(Math.atan2(360, g.dir * (SKY_W + 120))); sprite(c, 'comet', 0, 0, 1, hp, t); c.restore(); }
          else { sprite(c, g.k, p.x, p.y, 1, hp, calm ? 0 : t, g.dir); }
        });
      }
      const nowMs = performance.now(), life = calm ? 450 : 700;
      fx = fx.filter(function alive(f) { return nowMs - f.at < life; });
      fx.forEach(function drawFx(f) {
        const a = (nowMs - f.at) / life;
        c.save();
        if (f.kind === 'miss') { c.strokeStyle = 'rgba(244,244,241,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(f.x, f.y, calm ? 10 : 6 + a * 10, 0, 7); c.stroke(); }
        else {
          const col = f.kind === 'bad' ? '#e8735f' : f.kind === 'ding' ? '#f4f4f1' : '#f2cf6b';
          if (!calm && f.kind === 'pop') { for (let i = 0; i < 8; i++) { const ang = (i * Math.PI) / 4; c.fillStyle = col; c.globalAlpha = 1 - a; ell(c, f.x + Math.cos(ang) * a * 44, f.y + Math.sin(ang) * a * 44, 4, 4); } }
          if (f.kind === 'ding' && !calm) { c.strokeStyle = col; c.globalAlpha = 1 - a; c.lineWidth = 4; c.beginPath(); c.arc(f.x, f.y, 40 + a * 30, 0, 7); c.stroke(); }
          if (calm) { c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(f.x, f.y, 34, 0, 7); c.stroke(); }
          if (f.txt) { c.globalAlpha = calm ? 1 : 1 - a * 0.6; c.fillStyle = col; c.font = '600 32px system-ui, sans-serif'; c.textAlign = 'center'; c.fillText(f.txt, f.x, f.y - 50 - (calm ? 0 : a * 30)); }
        }
        c.restore();
      });
    }

    function frame() {
      if (!box.isConnected) { return; }
      paint(); hud();
      if (time() > WAVE_SECONDS && !finished) {
        finished = true;
        const bonus = sharpBonus(me.hits, me.shots);
        options.onDone({ score: me.score, hits: me.hits, shots: me.shots, best: me.best, bonus: bonus, total: me.score + bonus });
        return;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  window.SaucerShootout = { KINDS: KINDS, WAVE_SECONDS: WAVE_SECONDS, playWave: playWave, sprite: sprite };

})();
