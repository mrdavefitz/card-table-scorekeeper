/*
  The Arcade games for the scorekeeper's "Play on this phone": Rock Splitter, Pop-up Aliens,
  Star Bricks and Comet Dodge. Built from House Rules' public/arcade/*.js by a script, so a wave
  plays exactly the same in both apps. Exposes window.ArcadeGames = { ENGINES, playWave }.
*/
(function () {
  'use strict';
// Shared bits for the Arcade games (Rock Splitter, Pop-up Aliens, Star Bricks, Comet Dodge).
// Each game is one file in public/arcade/ that the server and the phones both run, so a move
// is judged with the same code the player saw. The scorekeeper gets a bundled copy.
//
// A game file exports a default object:
//   id, W, H, seconds          sky size (portrait units) and wave length
//   lives                      shields/balls per wave (0 = none)
//   create(seed, wave, speed)  plain-JSON wave state for one player
//   apply(ws, action, t)       a move t seconds in; returns { pts, fx } or throws Error('...')
//   advance(ws, t)             time-based events (a rock reaching the ship); returns true if changed
//   finished(ws, t)            true when this player's wave is over early (cleared, no lives)
//   bonus(ws, t)               end-of-wave bonus { pts, label }
//   bot(seed, wave, speed, level) → { score, hits, shots } for a bot's wave
//   draw(ctx, ws, t, calm)     paints the wave (phones only)
//   input                      'tap' (taps become actions) or 'play' (step() runs the physics)
//   step(ws, local, dt, t, pointer) → actions to send (games with input 'play')

function seeded(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
const SPEEDS = { gentle: 0.75, normal: 1, fast: 1.3 };
/** ×2 from 3 hits in a row, ×3 from 6, ×4 from 10: the same in every arcade game. */
const multiplier = (streak) => (streak >= 10 ? 4 : streak >= 6 ? 3 : streak >= 3 ? 2 : 1);
const BOT_SKILL = { easy: 0.35, medium: 0.55, hard: 0.78 };
const round3 = (n) => Math.round(n * 1000) / 1000;

/** A fresh scoring record every wave state carries. */
const scoreFields = () => ({ score: 0, streak: 0, hits: 0, shots: 0, best: 0 });
/** Count a hit worth base points with the streak multiplier; returns the points. */
function scoreHit(ws, base) {
  ws.hits++; ws.streak++; ws.best = Math.max(ws.best, ws.streak);
  const pts = base * multiplier(ws.streak);
  ws.score += pts;
  return pts;
}
function scoreMiss(ws) { ws.streak = 0; }

// ---------- drawing helpers (phones only) ----------
function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
function starShape(c, x, y, R, r, col) {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, d = i % 2 ? r : R; c.lineTo(x + d * Math.cos(a), y + d * Math.sin(a)); }
  c.fill();
}
/** The "hits left" ring every multi-hit thing wears: n arcs, lit for each one left. */
function hitRing(c, x, y, r, n, left, color = '#f2cf6b', width = 6) {
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n + 0.12, a1 = a0 + (2 * Math.PI) / n - 0.24;
    c.strokeStyle = i < left ? color : 'rgba(244,244,241,.18)'; c.lineWidth = width;
    c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke();
  }
}
/** Night sky with stars, the same in every arcade game. */
const STARS = (() => { const R = seeded(9); return Array.from({ length: 90 }, () => ({ x: R(), y: R(), big: R() < 0.15 })); })();
function nightSky(c, W, H, color = '#22283a') {
  c.fillStyle = color; c.fillRect(0, 0, W, H);
  c.fillStyle = '#f4f4f1'; c.globalAlpha = 0.5;
  for (const s of STARS) c.fillRect(s.x * W, s.y * H, s.big ? 2 : 1, s.big ? 2 : 1);
  c.globalAlpha = 1;
}
/** Hit effects shared by the games: pop (burst + points), ding (ring), bad (coral), miss (small ring). */
function drawFx(c, list, now, calm) {
  const life = calm ? 450 : 700;
  for (const f of list) {
    const a = (now - f.at) / life;
    if (a > 1) continue;
    c.save();
    if (f.kind === 'miss') { c.strokeStyle = 'rgba(244,244,241,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(f.x, f.y, calm ? 10 : 6 + a * 10, 0, 7); c.stroke(); c.restore(); continue; }
    const col = f.kind === 'bad' ? '#e8735f' : f.kind === 'ding' ? '#f4f4f1' : '#f2cf6b';
    if (!calm && f.kind === 'pop') for (let i = 0; i < 8; i++) { const ang = (i * Math.PI) / 4; c.fillStyle = f.color || col; c.globalAlpha = 1 - a; ell(c, f.x + Math.cos(ang) * a * 44, f.y + Math.sin(ang) * a * 44, 4, 4); }
    if (f.kind === 'ding' && !calm) { c.strokeStyle = col; c.globalAlpha = 1 - a; c.lineWidth = 4; c.beginPath(); c.arc(f.x, f.y, 40 + a * 30, 0, 7); c.stroke(); }
    if (calm && f.kind !== 'miss') { c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(f.x, f.y, 34, 0, 7); c.stroke(); }
    if (f.txt) { c.globalAlpha = calm ? 1 : 1 - a * 0.6; c.fillStyle = col; c.font = '600 32px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.fillText(f.txt, f.x, f.y - 50 - (calm ? 0 : a * 30)); }
    c.restore();
  }
}

  const ENGINES = {};
  ENGINES['rock-splitter'] = (function () {
// Rock Splitter: your ship sits in the middle; tap a rock to fire at it. Big rocks split into
// two medium, medium into two small. An iron rock takes 3 hits. A rock that reaches the ship
// knocks out one of its 3 shields. Splits are seeded by the rock's id, so the server and every
// phone agree where the pieces go.


const W = 600, H = 900, SECONDS = 45;
const SHIP = { x: 300, y: 470, r: 30 };
const SIZES = { 3: { r: 64, pts: 20 }, 2: { r: 40, pts: 50 }, 1: { r: 22, pts: 100 } };
const IRON_PTS = 150, CRYSTAL_PTS = 200;

const radius = (g) => (g.crystal ? 24 : SIZES[g.size].r);
const posAt = (g, t) => ({ x: g.x0 + g.vx * (t - g.t0), y: g.y0 + g.vy * (t - g.t0) });
/** When this rock's straight path first touches the ship, or Infinity. */
function shipHitTime(g) {
  if (g.crystal) return Infinity;
  const dx = g.x0 - SHIP.x, dy = g.y0 - SHIP.y, a = g.vx * g.vx + g.vy * g.vy, b = 2 * (dx * g.vx + dy * g.vy);
  const rr = radius(g) + SHIP.r, c = dx * dx + dy * dy - rr * rr, d = b * b - 4 * a * c;
  if (d < 0) return Infinity;
  const s = (-b - Math.sqrt(d)) / (2 * a);
  return s >= 0 ? g.t0 + s : (c < 0 ? g.t0 : Infinity);
}
function inView(g, t) { const p = posAt(g, t), r = radius(g); return p.x > -r - 90 && p.x < W + r + 90 && p.y > -r - 90 && p.y < H + r + 90; }
function children(g, t) {
  const p = posAt(g, t), R = seeded(hashStr(g.id) + g.seed), sp = Math.hypot(g.vx, g.vy) * 1.35, base = Math.atan2(g.vy, g.vx);
  return [-1, 1].map((s, k) => {
    const a = base + s * (0.45 + R() * 0.4);
    return { id: g.id + (k ? 'b' : 'a'), size: g.size - 1, x0: round3(p.x), y0: round3(p.y), vx: round3(Math.cos(a) * sp), vy: round3(Math.sin(a) * sp), t0: round3(t), seed: Math.floor(R() * 1e9) };
  });
}
function baseRocks(seed, w, speed) {
  const R = seeded(seed * 7919 + w * 104729), f = (1 + 0.12 * (w - 1)) * (SPEEDS[speed] || 1), out = [];
  const n = 4 + w;
  for (let i = 0; i < n; i++) {
    const t0 = 0.6 + i * (4.2 / f) + R() * 1.5, side = Math.floor(R() * 4);
    const x = side === 0 ? R() * W : side === 1 ? W + 70 : side === 2 ? R() * W : -70;
    const y = side === 0 ? -70 : side === 1 ? R() * H * 0.8 : side === 2 ? H + 70 : R() * H * 0.8;
    const ang = Math.atan2(SHIP.y - y, SHIP.x - x) + (R() - 0.5) * 0.7, sp = (42 + R() * 22) * f;
    out.push({ id: `r${i}`, size: 3, iron: R() < 0.18, x0: round3(x), y0: round3(y), vx: round3(Math.cos(ang) * sp), vy: round3(Math.sin(ang) * sp), t0: round3(t0), seed: Math.floor(R() * 1e9) });
  }
  out.push({ id: 'c0', size: 0, crystal: true, x0: -60, y0: round3(150 + R() * 300), vx: round3(120 * f), vy: round3((R() - 0.5) * 40), t0: round3(14 + R() * 10), seed: 1 });
  return out;
}
const live = (ws, t) => ws.rocks.filter((g) => !ws.gone[g.id] && !ws.shipHit[g.id] && t >= g.t0 && t < shipHitTime(g) && inView(g, t));

const game = {
  id: 'rock-splitter', W, H, seconds: SECONDS, lives: 3, input: 'tap',
  create(seed, w, speed) {
    return { ...scoreFields(), rocks: baseRocks(seed, w, speed), gone: {}, hp: {}, shipHit: {}, lives: 3, ang: -Math.PI / 2, clearAt: null };
  },
  advance(ws, t) {
    let changed = false;
    // Rocks that reach the ship in time order, before anything shot after them.
    const hits = ws.rocks.filter((g) => !ws.gone[g.id] && !ws.shipHit[g.id] && shipHitTime(g) <= t).sort((a, b) => shipHitTime(a) - shipHitTime(b));
    for (const g of hits) { if (ws.lives <= 0) break; ws.shipHit[g.id] = round3(shipHitTime(g)); ws.lives--; scoreMiss(ws); changed = true; }
    if (ws.clearAt == null && t > 1 && ws.rocks.every((g) => g.crystal || ws.gone[g.id] || ws.shipHit[g.id] || (t >= g.t0 && !inView(g, t)))) { ws.clearAt = round3(t); changed = true; }
    return changed;
  },
  apply(ws, action, t) {
    if (action.type !== 'tap') throw new Error('Unknown move.');
    this.advance(ws, t);
    if (ws.lives <= 0) throw new Error('Your shields are gone for this wave.');
    const x = Number(action.x), y = Number(action.y);
    ws.ang = round3(Math.atan2(y - SHIP.y, x - SHIP.x));
    ws.shots++;
    let best = null, bd = Infinity;
    for (const g of live(ws, t)) { const p = posAt(g, t), d = Math.hypot(p.x - x, p.y - y); if (d < radius(g) + 10 && d < bd) { bd = d; best = { g, p }; } }
    if (!best) { scoreMiss(ws); return { fx: { kind: 'miss', x, y } }; }
    const g = best.g;
    if (g.iron && (ws.hp[g.id] ?? 3) > 1) { ws.hp[g.id] = (ws.hp[g.id] ?? 3) - 1; ws.hits++; return { fx: { kind: 'ding', x: best.p.x, y: best.p.y } }; }
    ws.hp[g.id] = 0;
    ws.gone[g.id] = round3(t);
    const pts = scoreHit(ws, g.crystal ? CRYSTAL_PTS : g.iron ? IRON_PTS : SIZES[g.size].pts);
    if (g.size > 1) ws.rocks.push(...children(g, t));
    return { pts, fx: { kind: 'pop', x: best.p.x, y: best.p.y, txt: `+${pts}`, color: g.crystal ? '#f2cf6b' : '#a39586' } };
  },
  finished(ws, t) { this.advance(ws, t); return ws.lives <= 0 || ws.clearAt != null; },
  bonus(ws) {
    if (ws.lives > 0 && ws.clearAt != null) { const left = Math.max(0, Math.floor(SECONDS - ws.clearAt)); return { pts: left * 5, label: `${left} s left × 5` }; }
    return { pts: 0, label: '' };
  },
  bot(seed, w, speed, level) {
    const R = seeded(seed + w * 31 + level.length * 7), skill = BOT_SKILL[level] || 0.55;
    const rocks = baseRocks(seed, w, speed).filter((g) => !g.crystal);
    let score = 0, hits = 0, shots = 0;
    for (const g of rocks) {
      const perRock = (g.iron ? IRON_PTS : SIZES[3].pts) + 2 * SIZES[2].pts + 4 * SIZES[1].pts;
      const got = R() < skill ? perRock * (0.5 + 0.5 * R()) : perRock * 0.2 * R();
      score += got * (1 + skill); hits += Math.round(7 * skill); shots += 8;
    }
    return { score: Math.round(score / 10) * 10, hits, shots };
  },
  draw(c, ws, t, calm) {
    nightSky(c, W, H);
    c.fillStyle = 'rgba(191,176,227,.25)'; ell(c, 90, 780, 60, 60);
    for (const g of live(ws, t)) { const p = posAt(g, t); drawRock(c, g, p.x, p.y, calm ? 0 : t, ws.hp[g.id] ?? 3); }
    drawShip(c, ws.ang, ws.lives);
  },
  icon(c, kind) { drawRock(c, kind === 'iron' ? { id: 'k4', size: 3, iron: true } : kind === 'crystal' ? { id: 'k5', crystal: true } : { id: `k${kind}`, size: Number(kind) }, 0, 0, 0.3, 3); },
  ship: SHIP,
  /** For automated checks: the first rock in view. */
  aim(ws, t) { const g = ws && live(ws, t).find((r) => { const p = posAt(r, t); return p.x > 30 && p.x < W - 30 && p.y > 30 && p.y < H - 30; }); return g ? posAt(g, t) : null; },
};


// ---------- art ----------
const shapes = {};
function rockShape(id) { const R = seeded(hashStr(id) + 7), pts = []; for (let i = 0; i < 11; i++) { const a = (i / 11) * 6.283, d = 0.78 + R() * 0.3; pts.push([Math.cos(a) * d, Math.sin(a) * d]); } return pts; }
function drawRock(c, g, x, y, t, hp) {
  const r = radius(g);
  c.save(); c.translate(x, y);
  if (g.crystal) {
    c.rotate(t * 1.5); c.fillStyle = '#f2cf6b'; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * 0.7, 0); c.lineTo(0, r); c.lineTo(-r * 0.7, 0); c.fill();
    c.fillStyle = '#fff3c4'; c.beginPath(); c.moveTo(0, -r); c.lineTo(r * 0.25, 0); c.lineTo(0, r * 0.4); c.lineTo(-r * 0.25, 0); c.fill(); c.restore(); return;
  }
  if (g.iron) hitRing(c, 0, 0, r + 14, 3, hp);
  c.rotate((((hashStr(g.id) % 7) - 3) * 0.15) * t);
  const pts = shapes[g.id] || (shapes[g.id] = rockShape(g.id));
  const path = (k, dx, dy) => { c.beginPath(); pts.forEach(([px, py], i) => (i ? c.lineTo(px * r * k + dx, py * r * k + dy) : c.moveTo(px * r * k + dx, py * r * k + dy))); };
  c.fillStyle = g.iron ? '#7f8da3' : '#a39586'; path(1, 0, 0); c.fill();
  c.fillStyle = g.iron ? '#68768c' : '#8a7d70'; c.globalAlpha = 0.55; path(0.92, r * 0.06, r * 0.08); c.fill(); c.globalAlpha = 1;
  c.fillStyle = g.iron ? '#566278' : '#776b5f'; ell(c, -r * 0.3, -r * 0.2, r * 0.16, r * 0.13); ell(c, r * 0.25, r * 0.25, r * 0.12, r * 0.1); ell(c, r * 0.3, -r * 0.35, r * 0.08, r * 0.07);
  if (g.iron) {
    c.fillStyle = '#c9d2de'; for (const [a, b] of [[-0.5, 0.4], [0.45, -0.1], [-0.1, -0.55]]) ell(c, a * r, b * r, 3, 3);
    c.strokeStyle = '#17181a'; c.lineWidth = 2.5; c.lineCap = 'round';
    if (hp < 3) { c.beginPath(); c.moveTo(-r * 0.6, 0); c.lineTo(-r * 0.3, r * 0.15); c.lineTo(-r * 0.4, r * 0.4); c.stroke(); }
    if (hp < 2) { c.beginPath(); c.moveTo(r * 0.5, -r * 0.4); c.lineTo(r * 0.2, -r * 0.1); c.lineTo(r * 0.45, r * 0.2); c.stroke(); }
  }
  c.restore();
}
function drawShip(c, ang, shields) {
  c.save(); c.translate(SHIP.x, SHIP.y);
  hitRing(c, 0, 0, 48, 3, shields, '#86c9bb', 5);
  c.rotate(ang + Math.PI / 2);
  c.fillStyle = '#ecedee'; c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(18, -6, 16, 20); c.lineTo(-16, 20); c.quadraticCurveTo(-18, -6, 0, -30); c.fill();
  c.fillStyle = '#9dbbe8'; ell(c, 0, -8, 7, 9);
  c.fillStyle = '#e8735f'; c.beginPath(); c.moveTo(-16, 10); c.lineTo(-24, 24); c.lineTo(-12, 20); c.fill(); c.beginPath(); c.moveTo(16, 10); c.lineTo(24, 24); c.lineTo(12, 20); c.fill();
  c.restore();
}


  return game;
  })();
  ENGINES['pop-up-aliens'] = (function () {
// Pop-up Aliens: aliens pop out of nine craters for a moment; tap them before they duck back
// down. Gold ones are quick and worth more, helmet aliens take 2 taps, and the friendly robot
// must not be tapped.


const W = 600, H = 900, SECONDS = 30;
const CELLS = Array.from({ length: 9 }, (_, i) => ({ x: 120 + (i % 3) * 180, y: 330 + Math.floor(i / 3) * 190 }));
const KINDS = {
  green: { pts: 10, hp: 1, up: 1.6 },
  gold: { pts: 30, hp: 1, up: 0.9 },
  helmet: { pts: 40, hp: 2, up: 2.0 },
  robot: { pts: -20, hp: 1, up: 1.6, friend: true },
};
const HIT_R = 84;

function pops(seed, w, speed) {
  const R = seeded(seed * 7919 + w * 104729), f = (1 + 0.12 * (w - 1)) * (SPEEDS[speed] || 1);
  const free = Array(9).fill(0), out = [];
  let t = 0.6, id = 0;
  while (t < SECONDS - 1) {
    const x = R();
    const k = x < 0.55 ? 'green' : x < 0.7 ? 'gold' : x < 0.85 ? 'helmet' : 'robot';
    const up = round3(KINDS[k].up / f);
    const open = CELLS.map((_, i) => i).filter((i) => free[i] <= t);
    if (open.length) {
      const cell = open[Math.floor(R() * open.length)];
      out.push({ id: `p${id++}`, k, cell, t0: round3(t), up });
      free[cell] = t + up + 0.3;
    }
    t += (0.35 + R() * 0.55) / f;
  }
  return out;
}
const upAt = (p, t) => t >= p.t0 && t < p.t0 + p.up;
/** How far out of its crater an alien is, 0 to 1 (a short rise and duck; instant when calm). */
function rise(p, t, calm) {
  if (calm) return upAt(p, t) ? 1 : 0;
  const a = (t - p.t0) / 0.15, b = (p.t0 + p.up - t) / 0.15;
  return Math.max(0, Math.min(1, a, b));
}

const game = {
  id: 'pop-up-aliens', W, H, seconds: SECONDS, lives: 0, input: 'tap',
  create(seed, w, speed) { return { ...scoreFields(), pops: pops(seed, w, speed), gone: {}, hp: {} }; },
  apply(ws, action, t) {
    if (action.type !== 'tap') throw new Error('Unknown move.');
    const x = Number(action.x), y = Number(action.y);
    ws.shots++;
    let cell = -1, bd = Infinity;
    CELLS.forEach((c, i) => { const d = Math.hypot(c.x - x, c.y - 40 - y); if (d < HIT_R && d < bd) { bd = d; cell = i; } });
    const p = cell >= 0 ? ws.pops.find((q) => q.cell === cell && !ws.gone[q.id] && upAt(q, t)) : null;
    if (!p) { scoreMiss(ws); return { fx: { kind: 'miss', x, y } }; }
    const k = KINDS[p.k], c = CELLS[p.cell];
    if (k.friend) { ws.score = Math.max(0, ws.score + k.pts); scoreMiss(ws); ws.gone[p.id] = round3(t); return { fx: { kind: 'bad', x: c.x, y: c.y - 60, txt: `${k.pts}` } }; }
    ws.hp[p.id] = (ws.hp[p.id] ?? k.hp) - 1;
    if (ws.hp[p.id] > 0) { ws.hits++; return { fx: { kind: 'ding', x: c.x, y: c.y - 60 } }; }
    ws.gone[p.id] = round3(t);
    const pts = scoreHit(ws, k.pts);
    return { pts, fx: { kind: 'pop', x: c.x, y: c.y - 60, txt: `+${pts}`, color: p.k === 'gold' ? '#f2cf6b' : '#86c9bb' } };
  },
  advance(ws, t) {
    // An alien that ducks back down untouched breaks the streak.
    let changed = false;
    for (const p of ws.pops) {
      if (ws.gone[p.id] || ws.missed?.[p.id] || KINDS[p.k].friend || t < p.t0 + p.up) continue;
      (ws.missed ||= {})[p.id] = 1; if (ws.streak) { scoreMiss(ws); changed = true; }
    }
    return changed;
  },
  finished() { return false; },
  bonus(ws) { const acc = ws.shots ? ws.hits / ws.shots : 0; return ws.hits >= 5 ? { pts: Math.round(acc * 50), label: 'Sharpshooter' } : { pts: 0, label: '' }; },
  bot(seed, w, speed, level) {
    const R = seeded(seed + w * 31 + level.length * 7), skill = BOT_SKILL[level] || 0.55;
    let score = 0, streak = 0, hits = 0, shots = 0;
    for (const p of pops(seed, w, speed)) {
      if (KINDS[p.k].friend) continue;
      shots++;
      if (R() < skill * (p.k === 'gold' ? 0.7 : 1)) { streak++; hits++; score += KINDS[p.k].pts * (streak >= 10 ? 4 : streak >= 6 ? 3 : streak >= 3 ? 2 : 1); } else streak = 0;
    }
    return { score, hits, shots };
  },
  draw(c, ws, t, calm) {
    nightSky(c, W, H);
    c.fillStyle = '#3a3550'; c.beginPath(); c.moveTo(0, 220); c.quadraticCurveTo(300, 170, W, 220); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    c.fillStyle = '#433d5c'; ell(c, 80, 820, 40, 12); ell(c, 520, 860, 30, 9); ell(c, 300, 250, 24, 7);
    CELLS.forEach((cell, i) => {
      c.fillStyle = '#2a2640'; ell(c, cell.x, cell.y, 74, 26);
      const p = t >= 0 ? ws.pops.find((q) => q.cell === i && !ws.gone[q.id] && upAt(q, t)) : null;
      if (p) {
        const r = rise(p, t, calm);
        c.save(); c.beginPath(); c.rect(cell.x - 90, cell.y - 200, 180, 200); c.clip();
        drawAlien(c, p.k, cell.x, cell.y + 70 - r * 100, ws.hp[p.id] ?? KINDS[p.k].hp, calm ? 0 : t);
        c.restore();
      }
      c.fillStyle = '#4c4668'; c.beginPath(); c.ellipse(cell.x, cell.y + 4, 78, 28, 0, 0, Math.PI); c.fill();
    });
  },
  icon(c, kind) { drawAlien(c, kind, 0, 10, KINDS[kind]?.hp || 1, 0); },
  aim(ws, t) { const p = ws && ws.pops.find((q) => !ws.gone[q.id] && upAt(q, t) && t < q.t0 + q.up - 0.2 && !KINDS[q.k].friend); return p ? { x: CELLS[p.cell].x, y: CELLS[p.cell].y - 30 } : null; },
};


function drawAlien(c, k, x, y, hp, t) {
  c.save(); c.translate(x, y);
  if (k === 'robot') {
    c.fillStyle = '#c9d2de'; c.fillRect(-34, -44, 68, 60); c.fillStyle = '#9dbbe8'; c.fillRect(-24, -32, 48, 22);
    c.fillStyle = '#17181a'; ell(c, -10, -21, 5, 5); ell(c, 10, -21, 5, 5);
    c.fillStyle = '#e6b3c8'; c.beginPath(); c.moveTo(0, 8); c.bezierCurveTo(-14, -4, -8, -12, 0, -4); c.bezierCurveTo(8, -12, 14, -4, 0, 8); c.fill();
    c.strokeStyle = '#c9d2de'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -60); c.stroke(); c.fillStyle = '#e8735f'; ell(c, 0, -62, 6, 6);
    c.restore(); return;
  }
  const body = k === 'gold' ? '#f2cf6b' : '#86c9bb';
  c.fillStyle = body; ell(c, 0, 0, 40, 46);
  c.fillStyle = '#17181a'; ell(c, -14, -6, 10, 14); ell(c, 14, -6, 10, 14);
  c.fillStyle = '#f4f4f1'; ell(c, -11, -11, 3, 4); ell(c, 17, -11, 3, 4);
  c.strokeStyle = '#17181a'; c.lineWidth = 3; c.beginPath(); c.arc(0, 18, 10, 0.2, Math.PI - 0.2); c.stroke();
  c.strokeStyle = body; c.lineWidth = 4; c.beginPath(); c.moveTo(-14, -40); c.lineTo(-22, -62); c.moveTo(14, -40); c.lineTo(22, -62); c.stroke();
  c.fillStyle = k === 'gold' ? '#fff3c4' : '#d8ef5f'; ell(c, -22, -62, 6, 6); ell(c, 22, -62, 6, 6);
  if (k === 'gold') starShape(c, 0, -26, 10, 4, '#fff3c4');
  if (k === 'helmet') {
    c.fillStyle = hp > 1 ? 'rgba(201,210,222,.55)' : 'rgba(201,210,222,.25)'; ell(c, 0, -4, 52, 56);
    c.strokeStyle = 'rgba(244,244,241,.7)'; c.lineWidth = 3; c.beginPath(); c.arc(0, -4, 48, 3.6, 4.6); c.stroke();
    if (hp < 2) { c.strokeStyle = '#17181a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-30, -40); c.lineTo(-14, -26); c.lineTo(-22, -10); c.stroke(); }
    hitRing(c, 0, -4, 66, 2, hp);
  }
  c.restore();
}

  return game;
  })();
  ENGINES['star-bricks'] = (function () {
// Star Bricks: slide the paddle with your finger to bounce the ball into the bricks. Tough
// bricks show their hits left as dots and crack; steel takes 3. Three balls a wave. The ball
// flies on the phone; the phone tells the server which brick it broke, and the server checks
// each brick exists and still stands.


const W = 600, H = 900, SECONDS = 60;
const COLS = 8, BW = 66, BH = 28, GAP = 6, TOP = 150, LEFT = (W - (COLS * BW + (COLS - 1) * GAP)) / 2;
const PADDLE_Y = 820, BALL_R = 11;
const TYPES = {
  plain: { hp: 1, pts: 10, color: ['#9dbbe8', '#86c9bb', '#bfb0e3', '#d6c3a0'] },
  tough: { hp: 2, pts: 25, color: ['#f0a15b'] },
  steel: { hp: 3, pts: 50, color: ['#7f8da3'] },
  star: { hp: 1, pts: 40, color: ['#f2cf6b'] },
};

function layout(seed, w) {
  const R = seeded(seed * 7919 + w * 104729), rows = Math.min(8, 4 + w), out = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < COLS; c++) {
    if (R() < 0.12) continue; // a few gaps make every wave look different
    const x = R();
    const k = x < 0.62 ? 'plain' : x < 0.82 ? 'tough' : x < 0.93 ? 'steel' : 'star';
    out.push({ id: `b${r}_${c}`, k, x: round3(LEFT + c * (BW + GAP)), y: TOP + r * (BH + GAP), tint: r % TYPES[k].color.length });
  }
  return out;
}
const standing = (ws) => ws.bricks.filter((b) => (ws.hp[b.id] ?? TYPES[b.k].hp) > 0);

const game = {
  id: 'star-bricks', W, H, seconds: SECONDS, lives: 3, input: 'play',
  create(seed, w, speed) {
    const f = (1 + 0.08 * (w - 1)) * (SPEEDS[speed] || 1);
    return { ...scoreFields(), bricks: layout(seed, w), hp: {}, lives: 3, speed: round3(430 * f), paddle: speed === 'gentle' ? 150 : 120, clearAt: null, outAt: null, broke: false };
  },
  apply(ws, action, t) {
    if (action.type === 'bounce') { if (!ws.broke) scoreMiss(ws); ws.broke = false; ws.shots++; return null; }
    if (action.type === 'lost') {
      if (ws.lives <= 0) throw new Error('No balls left.');
      ws.lives--; scoreMiss(ws); ws.broke = false;
      if (ws.lives <= 0) ws.outAt = round3(t);
      return { fx: { kind: 'bad', x: W / 2, y: PADDLE_Y - 60, txt: 'Ball lost' } };
    }
    if (action.type !== 'brick') throw new Error('Unknown move.');
    if (ws.lives <= 0) throw new Error('No balls left.');
    const b = ws.bricks.find((x) => x.id === action.id);
    if (!b) throw new Error('No such brick.');
    const left = ws.hp[b.id] ?? TYPES[b.k].hp;
    if (left <= 0) throw new Error('That brick is already gone.');
    ws.hp[b.id] = left - 1;
    const cx = b.x + BW / 2, cy = b.y + BH / 2;
    if (left > 1) { ws.hits++; return { fx: { kind: 'ding', x: cx, y: cy } }; }
    ws.broke = true;
    const pts = scoreHit(ws, TYPES[b.k].pts);
    if (!standing(ws).length) ws.clearAt = round3(t);
    return { pts, fx: { kind: 'pop', x: cx, y: cy, txt: `+${pts}`, color: TYPES[b.k].color[b.tint] } };
  },
  finished(ws) { return ws.lives <= 0 || ws.clearAt != null; },
  bonus(ws) {
    if (ws.clearAt != null) { const left = Math.max(0, Math.floor(SECONDS - ws.clearAt)); return { pts: left * 5 + ws.lives * 50, label: 'Cleared' }; }
    return { pts: 0, label: '' };
  },
  bot(seed, w, speed, level) {
    const R = seeded(seed + w * 31 + level.length * 7), skill = BOT_SKILL[level] || 0.55;
    const all = layout(seed, w).reduce((s, b) => s + TYPES[b.k].pts, 0);
    const share = Math.min(1, skill * (0.7 + 0.5 * R()));
    return { score: Math.round((all * share * (1 + skill)) / 10) * 10, hits: 0, shots: 0 };
  },
  // ---------- the ball, on the phone ----------
  startPlay(ws) { return { px: W / 2, bx: W / 2, by: PADDLE_Y - BALL_R - 10, vx: 0, vy: 0, held: 1 }; },
  step(ws, ph, dt, t, pointer) {
    const out = [];
    if (ws.lives <= 0 || ws.clearAt != null) return out;
    const half = ws.paddle / 2;
    if (pointer) ph.px = Math.max(half, Math.min(W - half, pointer.x));
    if (ph.held > 0) {
      ph.held -= dt; ph.bx = ph.px; ph.by = PADDLE_Y - BALL_R - 10;
      if (ph.held <= 0) { const a = -Math.PI / 2 + 0.35; ph.vx = Math.cos(a) * ws.speed; ph.vy = Math.sin(a) * ws.speed; }
      return out;
    }
    const steps = Math.ceil((ws.speed * dt) / 6);
    for (let i = 0; i < steps; i++) {
      const h = dt / steps;
      ph.bx += ph.vx * h; ph.by += ph.vy * h;
      if (ph.bx < BALL_R) { ph.bx = BALL_R; ph.vx = Math.abs(ph.vx); }
      if (ph.bx > W - BALL_R) { ph.bx = W - BALL_R; ph.vx = -Math.abs(ph.vx); }
      if (ph.by < 70 + BALL_R) { ph.by = 70 + BALL_R; ph.vy = Math.abs(ph.vy); }
      // Paddle: where it lands sets the angle out, like a real one.
      if (ph.vy > 0 && ph.by + BALL_R >= PADDLE_Y && ph.by + BALL_R <= PADDLE_Y + 20 && Math.abs(ph.bx - ph.px) <= half + BALL_R) {
        const off = Math.max(-1, Math.min(1, (ph.bx - ph.px) / half)), a = -Math.PI / 2 + off * 1.05;
        ph.vx = Math.cos(a) * ws.speed; ph.vy = Math.sin(a) * ws.speed; ph.by = PADDLE_Y - BALL_R;
        out.push({ type: 'bounce' });
      }
      if (ph.by > H + 30) { out.push({ type: 'lost' }); ph.held = 1; ph.vx = ph.vy = 0; return out; }
      for (const b of standing(ws)) {
        const nx = Math.max(b.x, Math.min(ph.bx, b.x + BW)), ny = Math.max(b.y, Math.min(ph.by, b.y + BH));
        const dx = ph.bx - nx, dy = ph.by - ny;
        if (dx * dx + dy * dy > BALL_R * BALL_R) continue;
        if (Math.abs(dx) > Math.abs(dy)) ph.vx = Math.sign(dx || -ph.vx) * Math.abs(ph.vx); else ph.vy = Math.sign(dy || -ph.vy) * Math.abs(ph.vy);
        out.push({ type: 'brick', id: b.id });
        return out;
      }
    }
    return out;
  },
  draw(c, ws, t, calm, ph) {
    nightSky(c, W, H, '#1f2433');
    for (const b of standing(ws)) drawBrick(c, b, ws.hp[b.id] ?? TYPES[b.k].hp);
    const px = ph ? ph.px : W / 2, half = (ws.paddle || 120) / 2;
    c.fillStyle = '#ecedee'; c.beginPath(); if (c.roundRect) c.roundRect(px - half, PADDLE_Y, half * 2, 16, 8); else c.rect(px - half, PADDLE_Y, half * 2, 16); c.fill();
    c.fillStyle = '#9dbbe8'; c.fillRect(px - half + 12, PADDLE_Y + 6, half * 2 - 24, 4);
    if (t >= 0 && ws.lives > 0) { c.fillStyle = '#f4f4f1'; ell(c, ph ? ph.bx : px, ph ? ph.by : PADDLE_Y - BALL_R - 10, BALL_R, BALL_R); }
  },
  icon(c, kind) { drawBrick(c, { k: kind, x: -BW / 2, y: -BH / 2, tint: 0 }, TYPES[kind].hp); },
  aim(ws, t, ph) { return ph ? { x: ph.bx, y: PADDLE_Y } : null; },
};


function drawBrick(c, b, hp) {
  const T = TYPES[b.k];
  c.fillStyle = T.color[b.tint % T.color.length];
  c.beginPath(); if (c.roundRect) c.roundRect(b.x, b.y, BW, BH, 6); else c.rect(b.x, b.y, BW, BH); c.fill();
  c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(b.x + 6, b.y + 4, BW - 12, 4);
  if (b.k === 'star') { c.fillStyle = '#fff3c4'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, d = i % 2 ? 4 : 10; c.lineTo(b.x + BW / 2 + d * Math.cos(a), b.y + BH / 2 + d * Math.sin(a)); } c.fill(); }
  if (T.hp > 1) {
    // Hits left as dots on the brick, and a crack once it has been hit.
    for (let i = 0; i < T.hp; i++) { c.fillStyle = i < hp ? '#17181a' : 'rgba(23,24,26,.2)'; ell(c, b.x + BW / 2 + (i - (T.hp - 1) / 2) * 14, b.y + BH / 2 + 3, 4, 4); }
    if (hp < T.hp) { c.strokeStyle = '#17181a'; c.lineWidth = 2; c.beginPath(); c.moveTo(b.x + 8, b.y + 6); c.lineTo(b.x + 18, b.y + 14); c.lineTo(b.x + 12, b.y + 22); c.stroke(); }
  }
}

  return game;
  })();
  ENGINES['comet-dodge'] = (function () {
// Comet Dodge: slide your rocket left and right to dodge falling comets and catch stars.
// Stars in a row build the streak; a star that falls past breaks it. Three shields a wave.
// The rocket flies on the phone; the phone reports each catch and crash, and the server
// checks the star or comet really was crossing the rocket's line at that moment.


const W = 600, H = 900, SECONDS = 40, ROCKET_Y = 780;
const KINDS = { star: { r: 22, pts: 10 }, comet: { r: 30 }, big: { r: 52 } };

function objects(seed, w, speed) {
  const R = seeded(seed * 7919 + w * 104729), f = (1 + 0.12 * (w - 1)) * (SPEEDS[speed] || 1), out = [];
  let t = 0.5, id = 0;
  while (t < SECONDS - 1.5) {
    const x = R(), k = x < 0.4 ? 'star' : x < 0.85 ? 'comet' : 'big';
    out.push({ id: `o${id++}`, k, x: Math.round(50 + R() * (W - 100)), t0: round3(t), vy: round3((300 + R() * 160) * f) });
    t += (0.32 + R() * 0.5) / f;
  }
  return out;
}
const yAt = (o, t) => -60 + o.vy * (t - o.t0);
/** When the object's centre crosses the rocket's line. */
const crossAt = (o) => o.t0 + (ROCKET_Y + 60) / o.vy;

const game = {
  id: 'comet-dodge', W, H, seconds: SECONDS, lives: 3, input: 'play',
  create(seed, w, speed) { return { ...scoreFields(), objs: objects(seed, w, speed), got: {}, missed: {}, lives: 3, outAt: null }; },
  apply(ws, action, t) {
    if (action.type !== 'grab' && action.type !== 'crash') throw new Error('Unknown move.');
    if (ws.lives <= 0) throw new Error('Your shields are gone for this wave.');
    const o = ws.objs.find((x) => x.id === action.id);
    if (!o || ws.got[o.id]) throw new Error('Nothing there.');
    if (Math.abs(t - crossAt(o)) > 0.6) throw new Error('That was not near your rocket.');
    const y = ROCKET_Y;
    if (action.type === 'grab') {
      if (o.k !== 'star') throw new Error('That is not a star.');
      ws.got[o.id] = round3(t); ws.shots++;
      const pts = scoreHit(ws, KINDS.star.pts);
      return { pts, fx: { kind: 'pop', x: o.x, y, txt: `+${pts}` } };
    }
    if (o.k === 'star') throw new Error('Stars are good.');
    ws.got[o.id] = round3(t);
    ws.lives--; scoreMiss(ws);
    if (ws.lives <= 0) ws.outAt = round3(t);
    return { fx: { kind: 'bad', x: o.x, y: y - 40, txt: 'Bump!' } };
  },
  advance(ws, t) {
    let changed = false;
    for (const o of ws.objs) {
      if (o.k !== 'star' || ws.got[o.id] || ws.missed[o.id] || t < crossAt(o) + 0.6) continue;
      ws.missed[o.id] = 1; ws.shots++; if (ws.streak) { scoreMiss(ws); changed = true; }
    }
    return changed;
  },
  finished(ws) { return ws.lives <= 0; },
  bonus(ws) { const s = Math.floor(ws.outAt ?? SECONDS); return { pts: s * 3, label: `${s} s flown × 3` }; },
  bot(seed, w, speed, level) {
    const R = seeded(seed + w * 31 + level.length * 7), skill = BOT_SKILL[level] || 0.55;
    let score = 0, streak = 0;
    for (const o of objects(seed, w, speed)) if (o.k === 'star') { if (R() < skill) { streak++; score += 10 * (streak >= 10 ? 4 : streak >= 6 ? 3 : streak >= 3 ? 2 : 1); } else streak = 0; }
    const survived = R() < skill + 0.2 ? SECONDS : Math.floor(SECONDS * (0.4 + 0.5 * R()));
    return { score: score + survived * 3, hits: 0, shots: 0 };
  },
  startPlay() { return { rx: W / 2 }; },
  step(ws, ph, dt, t, pointer) {
    const out = [];
    if (ws.lives <= 0) return out;
    if (pointer) { const want = Math.max(40, Math.min(W - 40, pointer.x)), max = 900 * dt; ph.rx += Math.max(-max, Math.min(max, want - ph.rx)); }
    // Checked over the whole stretch since the last frame, so a slow frame can't let a comet or star slip through.
    const before = Math.min(ph.lt ?? t, t); ph.lt = t;
    for (const o of ws.objs) {
      if (ws.got[o.id] || ws.missed[o.id] || t < o.t0) continue;
      const y = yAt(o, t), y0 = yAt(o, Math.max(o.t0, before)), reach = KINDS[o.k].r + 30;
      if (y < ROCKET_Y - reach || y0 > ROCKET_Y + reach) continue;
      if (Math.abs(o.x - ph.rx) < KINDS[o.k].r + (o.k === 'star' ? 34 : 22)) out.push({ type: o.k === 'star' ? 'grab' : 'crash', id: o.id });
    }
    return out;
  },
  draw(c, ws, t, calm, ph) {
    nightSky(c, W, H);
    if (t >= 0) for (const o of ws.objs) {
      if (ws.got[o.id] || t < o.t0) continue;
      const y = yAt(o, t);
      if (y < -80 || y > H + 80) continue;
      drawObj(c, o.k, o.x, y, calm ? 0 : t);
    }
    drawRocket(c, ph ? ph.rx : W / 2, ws.lives, calm ? 0 : t);
  },
  icon(c, kind) { if (kind === 'rocket') drawRocket(c, 0, 3, 0, -ROCKET_Y); else drawObj(c, kind, 0, 0, 0); },
  aim(ws, t, ph) {
    // For automated checks: steer toward the next star, away from comets.
    const next = ws && ws.objs.filter((o) => o.k === 'star' && !ws.got[o.id] && crossAt(o) > t).sort((a, b) => crossAt(a) - crossAt(b))[0];
    return next ? { x: next.x, y: ROCKET_Y } : null;
  },
};


function drawObj(c, k, x, y, t) {
  if (k === 'star') { c.save(); c.translate(x, y); c.rotate(t * 2); starShape(c, 0, 0, 22, 10, '#f2cf6b'); c.restore(); return; }
  const r = KINDS[k].r;
  c.fillStyle = 'rgba(240,161,91,.35)'; c.beginPath(); c.moveTo(x - r * 0.7, y - r * 0.4); c.lineTo(x, y - r * 3.2); c.lineTo(x + r * 0.7, y - r * 0.4); c.fill();
  c.fillStyle = '#a39586'; ell(c, x, y, r, r);
  c.fillStyle = '#776b5f'; ell(c, x - r * 0.3, y - r * 0.2, r * 0.25, r * 0.2); ell(c, x + r * 0.3, y + r * 0.3, r * 0.18, r * 0.15);
}
function drawRocket(c, x, lives, t, dy = 0) {
  c.save(); c.translate(x, ROCKET_Y + dy);
  hitRing(c, 0, 0, 46, 3, lives, '#86c9bb', 5);
  c.fillStyle = '#ecedee'; c.beginPath(); c.moveTo(0, -34); c.quadraticCurveTo(20, -8, 16, 22); c.lineTo(-16, 22); c.quadraticCurveTo(-20, -8, 0, -34); c.fill();
  c.fillStyle = '#9dbbe8'; ell(c, 0, -10, 7, 9);
  c.fillStyle = '#e8735f'; c.beginPath(); c.moveTo(-16, 10); c.lineTo(-26, 26); c.lineTo(-12, 22); c.fill(); c.beginPath(); c.moveTo(16, 10); c.lineTo(26, 26); c.lineTo(12, 22); c.fill();
  c.fillStyle = (Math.floor(t * 12) % 2) ? '#f2cf6b' : '#f0a15b'; c.beginPath(); c.moveTo(-8, 24); c.lineTo(0, 40); c.lineTo(8, 24); c.fill();
  c.restore();
}

  return game;
  })();
  const reduceMotion = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  /** Plays one wave of game id on this phone. options: { seed, wave, speed, onDone({ score, bonus, total, hits, shots }) } */
  function playWave(container, id, options) {
    const E = ENGINES[id];
    const ws = E.create(options.seed, options.wave, options.speed || 'normal');
    let phys = E.startPlay ? E.startPlay(ws) : null, pointer = null, fx = [], lasers = [], finished = false, last = 0;
    container.textContent = '';
    const box = document.createElement('div');
    box.className = 'saucer-sky';
    box.innerHTML = '<canvas aria-label="The game"></canvas><div class="saucer-hud"><div class="saucer-row"><span class="saucer-score">0</span><span class="arcade-lives"></span><span class="saucer-dots"></span><b class="saucer-mult">×1</b></div><div class="saucer-time"><i></i></div><div class="saucer-count"></div></div>';
    container.appendChild(box);
    const cv = box.querySelector('canvas'), c = cv.getContext('2d');
    let startAt = performance.now() + 3000;
    const time = function () { return ((hiddenAt || performance.now()) - startAt) / 1000; };
    // The wave clock stops while the app is in the background (a call, a text), so the turn isn't lost.
    let hiddenAt = 0;
    const onHide = function () {
      if (!box.isConnected) { document.removeEventListener('visibilitychange', onHide); return; }
      if (document.hidden) { if (!hiddenAt) { hiddenAt = performance.now(); } return; }
      if (hiddenAt) { startAt += performance.now() - hiddenAt; hiddenAt = 0; }
    };
    document.addEventListener('visibilitychange', onHide);
    function toSky(e) { const b = cv.getBoundingClientRect(), s = Math.min(b.width / E.W, b.height / E.H); return { x: (e.clientX - b.left - (b.width - E.W * s) / 2) / s, y: (e.clientY - b.top - (b.height - E.H * s) / 2) / s }; }
    function move(a, t) { try { const r = E.apply(ws, a, t); if (r && r.fx) { fx.push(Object.assign({}, r.fx, { at: performance.now() })); } } catch (err) { /* not a legal move */ } }
    cv.addEventListener('pointerdown', function (e) {
      e.preventDefault(); pointer = toSky(e);
      const t = time();
      if (E.input !== 'tap' || finished || t < 0 || t > E.seconds) { return; }
      if (E.ship) { lasers.push({ x: pointer.x, y: pointer.y, at: performance.now() }); }
      move({ type: 'tap', x: pointer.x, y: pointer.y }, t);
    });
    cv.addEventListener('pointermove', function (e) { if (E.input === 'play') { pointer = toSky(e); } });
    function hud(t) {
      box.querySelector('.saucer-score').textContent = ws.score;
      box.querySelector('.saucer-dots').innerHTML = Array.from({ length: 10 }, function (_, i) { return '<i class="' + (i < ws.streak ? 'on' : '') + '"></i>'; }).join('');
      box.querySelector('.arcade-lives').innerHTML = E.lives ? Array.from({ length: E.lives }, function (_, i) { return '<i class="' + (i < ws.lives ? 'on' : '') + '"></i>'; }).join('') : '';
      const m = multiplier(ws.streak), mult = box.querySelector('.saucer-mult');
      mult.textContent = '×' + m; mult.className = 'saucer-mult' + (m > 1 ? ' lit' : '');
      box.querySelector('.saucer-time i').style.width = (t < 0 ? 100 : Math.max(0, 100 - (t / E.seconds) * 100)) + '%';
      box.querySelector('.saucer-count').textContent = t < 0 ? String(Math.ceil(-t)) : '';
    }
    function frame(now) {
      if (!box.isConnected) { return; }
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now;
      const t = time();
      if (t >= 0 && t <= E.seconds && !finished) {
        if (E.advance) { E.advance(ws, t); }
        if (E.input === 'play') { (E.step(ws, phys, dt, t, pointer) || []).forEach(function (a) { move(a, t); }); }
      }
      const b = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      if (cv.width !== Math.round(b.width * dpr) || cv.height !== Math.round(b.height * dpr)) { cv.width = Math.round(b.width * dpr); cv.height = Math.round(b.height * dpr); }
      const s = Math.min(b.width / E.W, b.height / E.H) * dpr, calm = reduceMotion();
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#22283a'; c.fillRect(0, 0, cv.width, cv.height);
      c.setTransform(s, 0, 0, s, (cv.width - E.W * s) / 2, (cv.height - E.H * s) / 2);
      E.draw(c, ws, t >= 0 ? Math.min(t, E.seconds) : -1, calm, phys);
      const n = performance.now();
      lasers = lasers.filter(function (q) { return n - q.at < 160; });
      lasers.forEach(function (q) { c.strokeStyle = '#d8ef5f'; c.globalAlpha = 1 - (n - q.at) / 160; c.lineWidth = 4; c.beginPath(); c.moveTo(E.ship.x, E.ship.y); c.lineTo(q.x, q.y); c.stroke(); c.globalAlpha = 1; });
      fx = fx.filter(function (f) { return n - f.at < 700; });
      drawFx(c, fx, n, calm);
      hud(t);
      if (!finished && (t > E.seconds || (t >= 0 && E.finished(ws, t)))) {
        finished = true;
        if (E.advance) { E.advance(ws, E.seconds); }
        const bonus = E.bonus(ws, E.seconds).pts;
        options.onDone({ score: ws.score, bonus: bonus, total: ws.score + bonus, hits: ws.hits, shots: ws.shots });
        return;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  window.ArcadeGames = { ENGINES: ENGINES, playWave: playWave };

})();
