/*
  Maze Hunters for the scorekeeper's "Play on this phone": GENERATED from House Rules
  (public/arena/*.js and scripts/scorekeeper-arena/) by house-rules/scripts/scorekeeper-arena/build.mjs.
  Edit those, then rebuild. Exposes window.MazeHunters = { play }.
*/
(function () {
'use strict';
if (!document.getElementById('sk-arena-css')) { const st = document.createElement('style'); st.id = 'sk-arena-css'; st.textContent = ".sk-arena{display:flex;flex-direction:column;gap:8px;flex:1;height:min(86vh,900px);height:min(86dvh,900px);min-height:420px;background:#22283a;color:#f4f4f1;border-radius:16px;padding:8px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:-apple-system,\"Segoe UI\",Inter,Roboto,sans-serif}\n.sk-arena .ska-row{display:flex;justify-content:space-between;gap:16px}\n.sk-arena .ska-row:empty{display:none}\n.sk-arena .ska-box{position:relative;flex:1;min-height:0;touch-action:none}\n.sk-arena canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}\n.sk-arena .ska-ctl{display:flex;align-items:center;gap:16px;touch-action:none}\n.sk-arena .ska-ctl.flip{transform:rotate(180deg)}\n.sk-arena .ska-ctl.swap{flex-direction:row-reverse}\n.sk-arena .ska-swap{margin-top:4px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(244,244,241,.12);color:#f4f4f1;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.sk-arena .ska-swap:active{transform:scale(.97)}\n.sk-arena .ska-row .ska-ctl:only-child{margin:0 auto}\n.sk-arena .ska-pad{width:96px;height:96px;border-radius:50%;background:rgba(244,244,241,.12);position:relative;flex:none;touch-action:none;box-shadow:inset 0 0 0 3px var(--c)}\n.sk-arena .ska-pad span{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px;border-radius:50%;background:var(--c)}\n.sk-arena .ska-name{display:flex;flex-direction:column;align-items:center;font-weight:600;font-size:15px;max-width:96px;overflow-wrap:anywhere;text-align:center}\n.sk-arena .ska-name b{font:500 20px ui-monospace,\"SF Mono\",Menlo,monospace;font-variant-numeric:tabular-nums}\n.sk-arena .ska-ctl.out .ska-name{opacity:.45}\n.sk-arena .ska-fire{width:88px;height:88px;border-radius:50%;border:0;background:#e8735f;color:#17181a;font-weight:700;font-size:18px;flex:none;cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),inset 0 -3px 0 rgba(0,0,0,.3),0 1px 2px rgba(0,0,0,.25),0 8px 20px -8px rgba(232,115,95,.55);transition:transform 160ms cubic-bezier(0.23,1,0.32,1)}\n.sk-arena .ska-fire.on{transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(0,0,0,.4)}\n.sk-arena .ska-mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;pointer-events:none;text-align:center;padding:16px}\n.sk-arena .ska-count{font:300 88px/1 -apple-system,\"Segoe UI\",Inter,sans-serif;font-variant-numeric:tabular-nums}\n.sk-arena .ska-tip,.sk-arena .ska-banner{background:rgba(23,24,26,.82);border-radius:999px;padding:8px 16px;font-weight:600;font-size:15px;max-width:90%;overflow-wrap:break-word}\n.sk-arena .ska-banner{font-size:20px;padding:12px 24px}\n@media (max-width:520px){.sk-arena .ska-pad{width:80px;height:80px}.sk-arena .ska-pad span{width:36px;height:36px;margin:-18px}.sk-arena .ska-fire{width:72px;height:72px;font-size:16px}.sk-arena .ska-ctl{gap:8px}}\n@media (prefers-reduced-motion: reduce){.sk-arena .ska-fire{transition:none}}\n.sk-arena .ska-pad{transition:transform 200ms cubic-bezier(0.23,1,0.32,1)}\n.sk-arena .ska-pad span{transition:transform 160ms cubic-bezier(0.23,1,0.32,1)}\n.sk-arena .ska-pad.held,.sk-arena .ska-pad.held span{transition:none}\n.sk-arena .ska-ctl{-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\n@media (prefers-reduced-motion: reduce){.sk-arena .ska-pad,.sk-arena .ska-pad span{transition:none}}\n.sk-arena .ska-row .ska-ctl{flex:1 1 0;max-width:440px;justify-content:space-between}\n.sk-arena .ska-pad{z-index:1}\n.sk-arena .ska-fire{position:relative;z-index:2}\n.sk-arena .ska-ctl:has(.ska-pad.held) .ska-name{opacity:.3}\n.sk-arena .ska-ctl:has(.ska-pad.held) .ska-swap{pointer-events:none}\n/* Two players side by side on a phone (Dec 9): the pad, the name and the button did not fit across 390 px, so the\n   outer pad and button were cut off. The name moves to its own line above the pad and button, on one line. */\n.sk-arena .ska-n{max-width:100%;min-width:0}\n@media (max-width:520px){.sk-arena{min-width:0;max-width:100%;box-sizing:border-box}.sk-arena .ska-row{gap:8px}.sk-arena .ska-row .ska-ctl{min-width:0}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-ctl{flex-wrap:wrap;gap:4px 8px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-name{order:-1;flex:1 0 100%;flex-direction:row;justify-content:center;gap:8px;max-width:none;min-width:0;font-size:14px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-name b{flex:none}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-swap{margin-top:0;flex:none}}\n@media (max-width:440px){.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-pad{width:72px;height:72px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-pad span{width:34px;height:34px;margin:-17px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-fire{width:64px;height:64px;font-size:15px}}\n@media (max-width:359px){.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-pad{width:64px;height:64px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-pad span{width:30px;height:30px;margin:-15px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-fire{width:60px;height:60px;font-size:14px}}\n"; document.head.appendChild(st); }
// ---- public/arena/core.js
const __m1 = (() => {

// The shared maze arena: one maze that every player drives around in at the same time.
// Maze Hunters uses it now; other maze games (a zombie escape, say) can reuse it.
// It runs on the server (the one true world) and on the phones (drawing, and moving your own
// tank smoothly before the server hears about it). Everything here is plain JSON-friendly data.

/** Size of one maze cell and the wall thickness, in arena units. */
const CELL = 60;
const WALL = 8;

function seeded(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** A random number from a world's own seed (w.rs), so a saved world carries on the same way. */
function rnd(w) {
  w.rs = (w.rs + 0x6d2b79f5) | 0;
  let t = Math.imul(w.rs ^ (w.rs >>> 15), 1 | w.rs);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const angDiff = (a) => { a %= 2 * Math.PI; if (a > Math.PI) a -= 2 * Math.PI; if (a < -Math.PI) a += 2 * Math.PI; return a; };
const r1 = (n) => Math.round(n * 10) / 10;

/**
 * A maze of cols × rows cells. V[y][c] is the wall on the left of cell c in row y (c = cols is the
 * right edge); H[y][c] is the wall on top of cell c in row y (y = rows is the bottom edge).
 * It starts as a perfect maze (one way between any two cells) and then knocks out a share
 * (`open`) of the inside walls so there are loops to hunt around.
 */
function makeMaze(cols, rows, open, seed) {
  const r = seeded(seed), V = [], H = [];
  for (let y = 0; y < rows; y++) V.push(Array(cols + 1).fill(1));
  for (let y = 0; y <= rows; y++) H.push(Array(cols).fill(1));
  const seen = new Set(['0,0']), st = [[0, 0]];
  while (st.length) {
    const [c, y] = st[st.length - 1];
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [c + dx, y + dy, dx, dy])
      .filter(([a, b]) => a >= 0 && b >= 0 && a < cols && b < rows && !seen.has(`${a},${b}`));
    if (!nb.length) { st.pop(); continue; }
    const [a, b, dx] = nb[Math.floor(r() * nb.length)];
    if (dx) V[y][Math.max(c, a)] = 0; else H[Math.max(y, b)][c] = 0;
    seen.add(`${a},${b}`); st.push([a, b]);
  }
  for (let y = 0; y < rows; y++) for (let c = 1; c < cols; c++) if (V[y][c] && r() < open) V[y][c] = 0;
  for (let y = 1; y < rows; y++) for (let c = 0; c < cols; c++) if (H[y][c] && r() < open) H[y][c] = 0;
  return { cols, rows, V, H, ver: 0 };
}

// Wall boxes, worked out once per maze version.
const rectCache = new WeakMap();
function wallRects(m) {
  const hit = rectCache.get(m);
  if (hit && hit.ver === m.ver) return hit.rects;
  const out = [];
  for (let y = 0; y < m.rows; y++) for (let c = 0; c <= m.cols; c++) if (m.V[y][c]) out.push([c * CELL - WALL / 2, y * CELL - WALL / 2, WALL, CELL + WALL]);
  for (let y = 0; y <= m.rows; y++) for (let c = 0; c < m.cols; c++) if (m.H[y][c]) out.push([c * CELL - WALL / 2, y * CELL - WALL / 2, CELL + WALL, WALL]);
  rectCache.set(m, { ver: m.ver, rects: out });
  return out;
}
/** Does a circle at (x, y) with radius rad touch a wall (or leave the arena)? */
function hitWall(m, x, y, rad) {
  // A room whose edges wrap round (m.wrap, open space) has no outside.
  if (!m.wrap && (x < rad || y < rad || x > m.cols * CELL - rad || y > m.rows * CELL - rad)) return true;
  // Only the walls round the nearby cells can touch it (rad is always under half a cell).
  const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL), r2 = rad * rad, hw = WALL / 2;
  const box = (a, b, w, h) => { const nx = x < a ? a : x > a + w ? a + w : x, ny = y < b ? b : y > b + h ? b + h : y; return (x - nx) ** 2 + (y - ny) ** 2 < r2; };
  for (let yy = cy - 1; yy <= cy + 1; yy++) {
    if (yy < 0 || yy >= m.rows) continue;
    for (let cc = cx - 1; cc <= cx + 2; cc++) if (cc >= 0 && cc <= m.cols && m.V[yy][cc] && box(cc * CELL - hw, yy * CELL - hw, WALL, CELL + WALL)) return true;
  }
  for (let yy = cy - 1; yy <= cy + 2; yy++) {
    if (yy < 0 || yy > m.rows) continue;
    for (let cc = cx - 1; cc <= cx + 1; cc++) if (cc >= 0 && cc < m.cols && m.H[yy][cc] && box(cc * CELL - hw, yy * CELL - hw, CELL + WALL, WALL)) return true;
  }
  return false;
}
const cellOf = (m, x, y) => [Math.max(0, Math.min(m.cols - 1, Math.floor(x / CELL))), Math.max(0, Math.min(m.rows - 1, Math.floor(y / CELL)))];
const centre = (c, y) => [c * CELL + CELL / 2, y * CELL + CELL / 2];
function canPass(m, c, y, dx, dy) {
  if (dx > 0) return c + 1 < m.cols && !m.V[y][c + 1];
  if (dx < 0) return c > 0 && !m.V[y][c];
  if (dy > 0) return y + 1 < m.rows && !m.H[y + 1][c];
  return y > 0 && !m.H[y][c];
}
/** The cells on the shortest way from one cell to another (both included), or [] if there's none. */
function findPath(m, from, to) {
  const k = (c, y) => c * 1000 + y, prev = new Map([[k(...from), null]]), q = [from];
  for (let i = 0; i < q.length; i++) {
    const [c, y] = q[i];
    if (c === to[0] && y === to[1]) break;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = c + dx, b = y + dy;
      if (!canPass(m, c, y, dx, dy) || prev.has(k(a, b))) continue;
      prev.set(k(a, b), [c, y]); q.push([a, b]);
    }
  }
  if (!prev.has(k(...to))) return [];
  const out = []; let p = to;
  while (p) { out.unshift(p); p = prev.get(k(...p)); }
  return out;
}

/**
 * Point-and-go driving: the body turns toward the stick direction (ix, iy) and rolls forward.
 * o = { speed, turn (radians a second), grip (how fast it reaches speed; low = ice), rad }.
 * Made to be easy in narrow lanes (Dave, 2026-12-05: "I get stuck on walls easily"):
 * - it starts rolling while still turning (slower the further it has to turn);
 * - pushing along a lane (near level or upright) pulls it gently onto the lane's middle;
 * - blocked by a wall corner, it slides sideways round the corner instead of stopping.
 */
function drive(m, b, ix, iy, dt, o) {
  const mag = Math.min(1, Math.hypot(ix, iy));
  let sp = 0;
  if (mag > 0.2) {
    const want = Math.atan2(iy, ix), d = angDiff(want - b.a);
    b.a = angDiff(b.a + Math.sign(d) * Math.min(Math.abs(d), o.turn * dt));
    const left = Math.abs(angDiff(want - b.a));
    sp = left < 1.6 ? o.speed * mag * Math.max(0.25, Math.cos(left)) : 0;
  }
  const k = Math.min(1, o.grip * dt);
  b.vx = (b.vx || 0) + (Math.cos(b.a) * sp - (b.vx || 0)) * k;
  b.vy = (b.vy || 0) + (Math.sin(b.a) * sp - (b.vy || 0)) * k;
  const lane = (v) => (Math.floor(v / CELL) + 0.5) * CELL;
  const step = o.speed * dt; // most it may slide sideways in one go
  const toward = (v, goal, most) => v + Math.sign(goal - v) * Math.min(Math.abs(goal - v), most);
  const nx = b.x + b.vx * dt;
  if (!hitWall(m, nx, b.y, o.rad)) b.x = nx;
  else if (Math.abs(b.vx) > Math.abs(b.vy) && sp > 0) {
    // Snagged on a corner going sideways: slip up or down toward the lane's middle.
    const ty = toward(b.y, lane(b.y), step);
    if (ty !== b.y && !hitWall(m, b.x, ty, o.rad)) b.y = ty; else b.vx *= -0.3;
  } else b.vx *= -0.3;
  const ny = b.y + b.vy * dt;
  if (!hitWall(m, b.x, ny, o.rad)) b.y = ny;
  else if (Math.abs(b.vy) > Math.abs(b.vx) && sp > 0) {
    const tx = toward(b.x, lane(b.x), step);
    if (tx !== b.x && !hitWall(m, tx, b.y, o.rad)) b.x = tx; else b.vy *= -0.3;
  } else b.vy *= -0.3;
  // Driving along a lane: ease onto its middle so the next turn into a side lane lines up.
  if (sp > 0 && o.grip > 4) {
    const c = Math.cos(b.a), s = Math.sin(b.a), pull = step * 0.35;
    if (Math.abs(c) > 0.94) { const ty = toward(b.y, lane(b.y), pull); if (!hitWall(m, b.x, ty, o.rad)) b.y = ty; }
    else if (Math.abs(s) > 0.94) { const tx = toward(b.x, lane(b.x), pull); if (!hitWall(m, tx, b.y, o.rad)) b.x = tx; }
  }
}

/**
 * Walking on foot, for the maze chase games (Dave, 2026-12-05: players found the old controls
 * clunky). Plays like a modern top-down game rather than a tank:
 * - you move the way you push straight away (no turning on the spot first, no slow-down to turn);
 * - a small dead zone, and full speed from half a push, so a thumb never crawls by accident;
 * - you stop when you let go, and walls stop you without a bounce;
 * - corridor help: push into a wall and it finds the way you mean. Along a lane a slanted push
 *   follows the lane, and a push toward a side lane that opens a little further along walks you
 *   there and turns you in (like an early turn in an arcade maze game), so kids can just hold the
 *   way they want to go.
 * o = { speed, rad }. b gets x, y, a (facing), vx, vy.
 */
function walk(m, b, ix, iy, dt, o) {
  const mag = Math.min(1, Math.hypot(ix, iy));
  const pw = mag < 0.15 ? 0 : Math.min(1, 0.4 + ((mag - 0.15) / 0.35) * 0.6);
  let dx = 0, dy = 0;
  if (pw) [dx, dy] = guide(m, b, ix / Math.hypot(ix, iy), iy / Math.hypot(ix, iy), o.rad);
  const k = Math.min(1, (pw ? 24 : 30) * dt);
  b.vx = (b.vx || 0) + (dx * o.speed * pw - (b.vx || 0)) * k;
  b.vy = (b.vy || 0) + (dy * o.speed * pw - (b.vy || 0)) * k;
  const nx = b.x + b.vx * dt;
  if (!hitWall(m, nx, b.y, o.rad)) b.x = nx; else b.vx = 0;
  const ny = b.y + b.vy * dt;
  if (!hitWall(m, b.x, ny, o.rad)) b.y = ny; else b.vy = 0;
  if (dx || dy) { const d = angDiff(Math.atan2(dy, dx) - b.a); b.a = angDiff(b.a + Math.sign(d) * Math.min(Math.abs(d), 22 * dt)); }
}
/** Which way to really go for a push (dx, dy) (a unit vector), given the walls round you. */
function guide(m, b, dx, dy, rad) {
  if (!hitWall(m, b.x + dx * 4, b.y + dy * 4, rad)) return [dx, dy];
  const [c, r] = cellOf(m, b.x, b.y), [cx, cy] = centre(c, r);
  const horiz = Math.abs(dx) >= Math.abs(dy);
  const D = horiz ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
  const minor = horiz ? dy : dx;
  const S = Math.abs(minor) > 0.2 ? (horiz ? [0, Math.sign(dy)] : [Math.sign(dx), 0]) : null;
  // Go `dir`, easing sideways onto the middle of the lane so corners don't catch you.
  const along = (dir, tx = cx, ty = cy) => {
    if (!hitWall(m, b.x + dir[0] * 4, b.y + dir[1] * 4, rad)) return dir; // clear ahead: slide along at full speed
    const e = dir[0] ? b.y - ty : b.x - tx, fix = Math.abs(e) < 1.5 ? 0 : -Math.sign(e) * Math.min(1, Math.abs(e) / 10);
    const v = dir[0] ? [dir[0], fix] : [fix, dir[1]], n = Math.hypot(v[0], v[1]);
    return [v[0] / n, v[1] / n];
  };
  if (canPass(m, c, r, ...D)) return along(D);
  if (S && canPass(m, c, r, ...S)) return along(S);
  // The way you push is shut here: look a few cells along the lane for where it opens.
  const side = horiz ? [[0, 1], [0, -1]] : [[1, 0], [-1, 0]];
  const pref = S ? (horiz ? Math.sign(dy) : Math.sign(dx)) : Math.sign(horiz ? b.vy || 0 : b.vx || 0);
  let best = null;
  for (const st of side) {
    let cc = c, rr = r;
    for (let n = 1; n <= 3; n++) {
      if (!canPass(m, cc, rr, ...st)) break;
      cc += st[0]; rr += st[1];
      if (canPass(m, cc, rr, ...D)) {
        const sc = n - ((st[0] || st[1]) === pref ? 0.5 : 0);
        if (!best || sc < best.sc) best = { sc, st, cc, rr };
        break;
      }
    }
  }
  if (best) {
    const [tx, ty] = centre(best.cc, best.rr), toGo = best.st[0] ? tx - b.x : ty - b.y;
    return Math.abs(toGo) < 2 ? along(D, tx, ty) : along(best.st[0] ? [Math.sign(toGo), 0] : [0, Math.sign(toGo)]);
  }
  return [dx, dy];
}

// ------------------------------------------------------------------ vehicles and flight (December 2026)
// A game picks one with `mover` (see chase.js); the phone moves your own actor with the same one, so a
// tank feels like a tank before the server hears about it. o = { speed, rad, pace } plus what each takes.

/** A tank: the body swings round toward your push and only rolls the way it faces. */
function tank(m, b, ix, iy, dt, o) {
  drive(m, b, ix, iy, dt, { speed: o.speed, turn: o.turn || 4.4, grip: o.grip || 9, rad: o.rad });
}
/** A kart: quick to turn, slow to grip, so it slides out of a corner. */
function kart(m, b, ix, iy, dt, o) {
  drive(m, b, ix, iy, dt, { speed: o.speed, turn: o.turn || 6.5, grip: o.grip || 2.6, rad: o.rad });
}
/**
 * Flying: a push is thrust, and letting go glides. How long the glide lasts follows the Speed option
 * (o.pace): on Gentle a ship stops almost at once, on Fast it drifts a long way. Walls bounce it softly;
 * in a room that wraps (m.wrap) it comes back in on the other side.
 */
function fly(m, b, ix, iy, dt, o) {
  const mag = Math.min(1, Math.hypot(ix, iy)), pace = o.pace || 1;
  const answer = pace < 0.9 ? 8 : pace > 1.1 ? 2.4 : 3.4, drag = pace < 0.9 ? 6 : pace > 1.1 ? 0.6 : 1.1;
  b.vx = b.vx || 0; b.vy = b.vy || 0;
  if (mag > 0.15) {
    const k = Math.min(1, answer * dt), pw = Math.min(1, mag * 1.6);
    b.vx += ((ix / mag) * o.speed * pw - b.vx) * k; b.vy += ((iy / mag) * o.speed * pw - b.vy) * k;
    const d = angDiff(Math.atan2(iy, ix) - b.a); b.a = angDiff(b.a + Math.sign(d) * Math.min(Math.abs(d), 11 * dt));
  } else { const k = Math.max(0, 1 - drag * dt); b.vx *= k; b.vy *= k; if (Math.hypot(b.vx, b.vy) < 2) b.vx = b.vy = 0; }
  const nx = b.x + b.vx * dt;
  if (!hitWall(m, nx, b.y, o.rad)) b.x = nx; else b.vx *= -0.45;
  const ny = b.y + b.vy * dt;
  if (!hitWall(m, b.x, ny, o.rad)) b.y = ny; else b.vy *= -0.45;
  wrap(m, b);
}
/** In a room that wraps, bring a thing that left one edge back in at the other. */
function wrap(m, b) {
  if (!m.wrap) return b;
  const W = m.cols * CELL, H = m.rows * CELL;
  if (b.x < 0 || b.x >= W) b.x = ((b.x % W) + W) % W;
  if (b.y < 0 || b.y >= H) b.y = ((b.y % H) + H) % H;
  return b;
}
/** The short way from a to b as [dx, dy] (through an edge in a room that wraps). */
function gap(m, ax, ay, bx, by) {
  let dx = bx - ax, dy = by - ay;
  if (m.wrap) {
    const W = m.cols * CELL, H = m.rows * CELL;
    if (dx > W / 2) dx -= W; else if (dx < -W / 2) dx += W;
    if (dy > H / 2) dy -= H; else if (dy < -H / 2) dy += H;
  }
  return [dx, dy];
}

/** Move a bouncing shot along; returns how many walls it bounced off this step. */
function flyShot(m, s, dt, rad) {
  let bounces = 0;
  const n = Math.max(1, Math.ceil((Math.hypot(s.vx, s.vy) * dt) / 4));
  for (let j = 0; j < n; j++) {
    const st = dt / n, nx = s.x + s.vx * st;
    if (hitWall(m, nx, s.y, rad)) { s.vx = -s.vx; bounces++; } else s.x = nx;
    const ny = s.y + s.vy * st;
    if (hitWall(m, s.x, ny, rad)) { s.vy = -s.vy; bounces++; } else s.y = ny;
  }
  return bounces;
}

/**
 * Follow where a shot fired from (x, y) at angle a would go, bouncing up to maxB times.
 * look(x, y, step) is called at each point; return a value to stop and give it back.
 */
function traceShot(m, x, y, a, { rad = 3.5, maxB = 3, steps = 110, stepLen = 6 } = {}, look) {
  const s = { x, y, vx: Math.cos(a) * stepLen, vy: Math.sin(a) * stepLen };
  if (hitWall(m, x, y, rad)) return null;
  let b = 0;
  for (let i = 0; i < steps; i++) {
    b += flyShot(m, s, 1, rad);
    if (b > maxB) return null;
    const r = look(s.x, s.y, i);
    if (r !== undefined && r !== null) return r;
  }
  return null;
}

return { CELL, WALL, seeded, rnd, angDiff, r1, makeMaze, wallRects, hitWall, cellOf, centre, canPass, findPath, drive, walk, guide, tank, kart, fly, wrap, gap, flyShot, traceShot };
})();

// ---- public/arena/stick.js
const __m2 = (() => {

// Touch and controller input shared by the maze games (Maze Hunters, Zombie Escape, Gem Heist,
// Yeti Tag, Flag Raid) in House Rules and the scorekeeper.
// Dave, 2026-12-05: players complained about the controls. Modern phone games use a floating
// stick: put your thumb down anywhere in the stick area and the stick appears under it, and if
// your thumb slides past the edge the stick follows it. The old pad only worked if you hit a
// 112 px circle, and drifting off it stopped you dead.

/**
 * zone: the element you can put a thumb on (buttons inside it keep their own taps).
 * base: the stick's ring (rests where CSS puts it), knob: the dot inside it.
 * flip: the controls are turned upside down (a scorekeeper seat across the table).
 * onMove([x, y]): the push in screen directions, each -1..1, [0, 0] when let go.
 */
function floatStick({ zone, base, knob, flip = false, onMove }) {
  let id = null, off = [0, 0], rest = null, Z = null;
  const put = (el, x, y) => { el.style.transform = x || y ? `translate(${flip ? -x : x}px, ${flip ? -y : y}px)` : ''; };
  const clampOff = (x, y) => [
    Math.max(Z.left - rest.left, Math.min(Z.right - rest.right, x)),
    Math.max(Z.top - rest.top, Math.min(Z.bottom - rest.bottom, y)),
  ];
  const lim = () => rest.width / 2 - 8;
  const track = (e) => {
    const cx = rest.left + rest.width / 2 + off[0], cy = rest.top + rest.height / 2 + off[1];
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const L = lim(), d = Math.hypot(dx, dy);
    if (d > L) {
      // Past the edge: the stick follows your thumb (as far as the area allows).
      off = clampOff(off[0] + (dx - (dx / d) * L), off[1] + (dy - (dy / d) * L));
      put(base, off[0], off[1]);
      dx = e.clientX - (rest.left + rest.width / 2 + off[0]); dy = e.clientY - (rest.top + rest.height / 2 + off[1]);
    }
    const m = Math.hypot(dx, dy), k = m > L ? L / m : 1;
    put(knob, dx * k, dy * k);
    onMove([(dx * k) / L, (dy * k) / L]);
  };
  zone.addEventListener('pointerdown', (e) => {
    // A new thumb always takes the stick (issue 195: a lost "let go" left it held, pushing one way, and
    // every later touch was refused, so kids couldn't move at all).
    if (e.target.closest('button')) return;
    e.preventDefault();
    id = e.pointerId;
    try { zone.setPointerCapture(id); } catch { /* already gone */ }
    base.classList.add('held');
    put(base, 0, 0);
    rest = base.getBoundingClientRect(); Z = zone.getBoundingClientRect();
    off = clampOff(e.clientX - (rest.left + rest.width / 2), e.clientY - (rest.top + rest.height / 2));
    put(base, off[0], off[1]);
    track(e);
  });
  // Moves and the lift are heard on the whole page, not just the stick area: when the game screen
  // redraws, the stick area is put back in the page and loses its hold on the thumb, and a thumb that
  // then slides off the area and lifts must still let go of the stick.
  const end = (e) => {
    if (id == null || (e && e.pointerId !== id)) return;
    id = null; off = [0, 0];
    base.classList.remove('held');
    put(base, 0, 0); put(knob, 0, 0);
    onMove([0, 0]);
  };
  const moved = (e) => { if (e.pointerId === id && zone.isConnected && rest) track(e); };
  addEventListener('pointermove', moved);
  addEventListener('pointerup', end);
  addEventListener('pointercancel', end);
  // An app that goes to the background never hears the lift.
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden) end(); });
  return { reset: () => end() };
}

/**
 * A game controller (Xbox, PlayStation, Switch and most others in a browser): left stick or
 * d-pad to move, A / Cross, a shoulder button or a trigger for the action button.
 * Returns { x, y, act } for controller i, or null when there is none.
 */
function readPad(i = 0) {
  const all = typeof navigator !== 'undefined' && navigator.getGamepads ? navigator.getGamepads() : [];
  const p = [...all].filter(Boolean)[i];
  if (!p) return null;
  const b = (n) => !!p.buttons[n]?.pressed;
  let x = Math.abs(p.axes[0] || 0) > 0.15 ? p.axes[0] : 0, y = Math.abs(p.axes[1] || 0) > 0.15 ? p.axes[1] : 0;
  if (b(14)) x = -1; if (b(15)) x = 1; if (b(12)) y = -1; if (b(13)) y = 1;
  return { x, y, act: b(0) || b(1) || b(5) || b(7) };
}

/** A tiny buzz on phones that have one (Android); quiet everywhere else and under reduced motion. */
function buzz(ms = 12) {
  try { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate?.(ms); } catch { /* not supported */ }
}

return { floatStick, readPad, buzz };
})();

// ---- public/arena/juice.js
const __m3 = (() => {

// The juice pack (December 2026): what a hit, a goal or a point looks and sounds like on a screen.
// Before, every effect from the server was one growing ring and a few dots, in silence, with its own
// copy of the table in House Rules and in the scorekeeper. Now both apps make one of these per game
// screen and feed it the same effect events (chase.js fx(): kind, place, color, size, direction):
//   - particles by kind: sparks, puffs, drops, confetti, stars, and the old ring and dots
//   - a "+1" that floats up off whoever scored (chase.js addPoints sends it)
//   - screen shake by size, a white flash on the spot, and squash and stretch for whoever stands there
//   - a tiny freeze on this screen only when it happens to you (the server never pauses)
//   - a sound for each kind (sound.js), played through whatever the app passes in as sfx
// Reduce motion: no shake, no flash, no freeze, no squash, no flying bits. The ring stays as a still
// circle and the "+1" stays as still text, so nothing is lost. Sound is not motion and still plays.
// Nothing here changes a rule: it only draws and plays what the server already decided.

// kind: [particles, particle type, shake (0 to 3), flash, freeze ms, sound]
const T = (n, p, shake = 0, flash = 0, freeze = 0, snd = '') => ({ n, p, shake, flash, freeze, snd });
const KINDS = {
  // The first thirty games' kinds (they send these already)
  ring: T(0, 'dot'),
  thaw: T(6, 'drop', 0, 0, 0, 'bloop'),
  splat: T(8, 'puff', 1, 0, 0, 'splat'),
  splash: T(14, 'drop', 1, 0, 0, 'splash'),
  pop: T(10, 'puff', 1, 0, 0, 'bloop'),
  bloom: T(22, 'confetti', 2, 1, 70, 'bloop'),
  zap: T(14, 'spark', 2, 1, 70, 'zap'),
  eaten: T(18, 'puff', 2, 0, 60, 'bonk'),
  rise: T(12, 'spark', 0, 0, 0, 'power'),
  caught: T(14, 'puff', 2, 1, 70, 'bonk'),
  bank: T(16, 'confetti', 0, 0, 0, 'ding'),
  freeze: T(14, 'spark', 1, 1, 60, 'crack'),
  score: T(20, 'confetti', 1, 0, 0, 'ding'),
  tag: T(12, 'star', 2, 1, 70, 'bonk'),
  // Round 2: shots and vehicles
  pew: T(4, 'spark', 0, 0, 0, 'pew'),
  toss: T(0, 'none', 0, 0, 0, 'toss'),
  fizz: T(8, 'drop', 0, 0, 0, 'fizz'),
  bounce: T(4, 'spark', 0, 0, 0, 'blip'),
  thud: T(6, 'puff', 0, 0, 0, 'thud'),
  bonk: T(12, 'star', 2, 1, 70, 'bonk'),
  soak: T(22, 'drop', 2, 1, 80, 'splash'),
  boing: T(8, 'spark', 1, 0, 0, 'boing'),
  crack: T(12, 'chip', 1, 0, 0, 'crack'),
  squeak: T(6, 'star', 0, 0, 0, 'squeak'),
  power: T(14, 'spark', 0, 1, 0, 'power'),
  revive: T(16, 'star', 0, 1, 0, 'revive'),
  zip: T(5, 'puff', 0, 0, 0, 'zip'),
  scoop: T(5, 'spark', 0, 0, 0, 'blip'),
  goal: T(30, 'confetti', 3, 1, 90, 'cheer'),
  horn: T(0, 'none', 0, 0, 0, 'horn'),
  stomp: T(18, 'puff', 3, 0, 80, 'stomp'),
  // Maze Hunters (its own screen draws its own bits; from here it takes the shake and the sound)
  boom: T(18, 'spark', 3, 1, 80, 'thud'),
  dent: T(4, 'spark', 1, 0, 0, 'blip'),
  pick: T(10, 'spark', 0, 0, 0, 'power'),
  shield: T(6, 'spark', 1, 0, 0, 'boing'),
  shift: T(0, 'none', 2, 0, 0, 'horn'),
};
const DEFAULT = T(10, 'dot');
const WHITE = '#ffffff';

/**
 * o: { sfx(name, { gap }), sounds: a game's own { kind: sound name or '' }, reduce(): is Reduce motion on,
 *      shared: one screen for everybody (the scorekeeper), so nothing is "mine",
 *      bits: false for a screen that draws its own particles (Maze Hunters) and wants only the shake, freeze and sound }.
 */
function makeJuice(o = {}) {
  const sfx = o.sfx || (() => false), reduce = o.reduce || (() => false), own = o.sounds || {};
  let parts = [], bumps = [], shakeAmp = 0, shakeAt = 0, shakeFor = 0.3, freezeTo = 0, lastFreeze = -1e9;
  const play = (name, gap = 90) => { if (name) sfx(name, { gap }); };

  /** One effect event. f = [n, kind, x, y, color, size, direction]; mine: it happened to (or right beside) this screen's own person. */
  function burst(f, now, mine = false) {
    const k = String(f[1]), x = f[2], y = f[3], col = f[4] || WHITE, size = f[5] || 0, dir = f[6], calm = reduce();
    if (k[0] === '+' || k[0] === '-') {
      // Points: a number that floats up (or just sits there, under Reduce motion). The sound is for your own.
      parts.push({ t: 'text', text: k[0] === '-' ? `−${k.slice(1)}` : k, x, y, vy: calm ? 0 : -34, c: col, life: 0.9, max: 0.9, r: Math.abs(Number(k)) > 2 ? 17 : 14 });
      if (mine || o.shared) play(Math.abs(Number(k)) >= 3 ? 'ding' : 'blip', 120);
      return;
    }
    const K = KINDS[k] || DEFAULT, big = size || 1, snd = k in own ? own[k] : K.snd;
    play(snd);
    const bits = o.bits !== false;
    if (bits && K.p !== 'none') parts.push({ t: 'ring', x, y, r: calm ? 12 + big * 3 : 4, grow: calm ? 0 : 150 + big * 20, c: col, life: 0.45, max: 0.45 });
    if (calm) return;
    const n = bits ? Math.round(K.n * (0.7 + big * 0.3)) : 0;
    for (let j = 0; j < n; j++) parts.push(piece(K.p, x, y, col, j, dir, big));
    if (bits && K.flash) parts.push({ t: 'flash', x, y, r: 16 + big * 6, c: WHITE, life: 0.1, max: 0.1 });
    const shake = Math.max(K.shake, size >= 3 ? 3 : 0);
    if (shake) {
      // Someone else's bump far away barely moves your screen; your own, or a huge one, shakes it properly.
      const amp = [0, 2.5, 5, 9][Math.min(3, shake)] * (mine ? 1 : o.shared ? 0.6 : shake >= 3 ? 0.7 : 0.3);
      if (amp > shakeLeft(now)) { shakeAmp = amp; shakeAt = now; shakeFor = 0.22 + shake * 0.06; }
      bumps.push({ x, y, at: now });
      if (bumps.length > 12) bumps.shift();
    }
    if (K.freeze && (mine || (o.shared && shake >= 3)) && now - lastFreeze > 400) { lastFreeze = now; freezeTo = now + Math.min(90, K.freeze + (big - 1) * 10); }
  }
  const shakeLeft = (now) => { const u = (now - shakeAt) / 1000 / shakeFor; return u >= 1 || u < 0 ? 0 : shakeAmp * (1 - u); };

  return {
    burst,
    get parts() { return parts; },
    /** Move the flying bits on. */
    tick(dt) {
      for (const p of parts) {
        p.life -= dt;
        if (p.t === 'ring') p.r += (p.grow || 0) * dt;
        else if (p.vx != null || p.vy != null) {
          p.x += (p.vx || 0) * dt; p.y += (p.vy || 0) * dt;
          if (p.g) p.vy += p.g * dt;
          if (p.drag) { const k = Math.max(0, 1 - p.drag * dt); p.vx *= k; p.vy *= k; }
          if (p.spin) p.rot = (p.rot || 0) + p.spin * dt;
        }
      }
      parts = parts.filter((p) => p.life > 0);
      if (parts.length > 400) parts.splice(0, parts.length - 400);
    },
    /** How far to nudge the whole picture right now: [dx, dy] in arena units. */
    offset(now) {
      const a = reduce() ? 0 : shakeLeft(now);
      return a ? [Math.sin(now / 13) * a, Math.cos(now / 17) * a] : [0, 0];
    },
    /** Is this screen holding its picture still for a hit? (Your own stick and the server carry on.) */
    frozen(now) { return !reduce() && now < freezeTo; },
    /** Squash and stretch for something standing at (x, y): 0, or up to about 0.3 just after a bump there. */
    squash(x, y, now) {
      if (reduce()) return 0;
      let q = 0;
      for (const b of bumps) { const u = (now - b.at) / 260; if (u >= 0 && u < 1 && Math.hypot(b.x - x, b.y - y) < 30) q = Math.max(q, Math.sin(u * Math.PI) * 0.3 * (1 - u * 0.4)); }
      return q;
    },
    /** The countdown's beeps: n is the number on screen (3, 2, 1), 0 for go. */
    count(n) { play(n > 0 ? 'beep' : 'go', 300); },
    /** A round just ended: a cheer, and confetti over a room W by H (not under Reduce motion). */
    cheer(W, H) {
      play('cheer', 1500);
      if (reduce()) return;
      for (let j = 0; j < 70; j++) parts.push({ t: 'confetti', x: Math.random() * W, y: -10 - Math.random() * H * 0.3, vx: (Math.random() - 0.5) * 60, vy: 90 + Math.random() * 120, g: 60, c: CONFETTI[j % CONFETTI.length], life: 1.6 + Math.random() * 0.8, max: 2.4, r: 3 + Math.random() * 2.5, rot: Math.random() * 7, spin: (Math.random() - 0.5) * 12 });
    },
    /** A one-off sound from the screen itself (a button that charges, say). */
    play,
    clear() { parts = []; bumps = []; shakeAmp = 0; freezeTo = 0; },
  };
}
const CONFETTI = ['#e8735f', '#f2cf6b', '#86c9bb', '#9dbbe8', '#e6b3c8', '#ffffff'];

function piece(type, x, y, col, j, dir, big) {
  // With a direction the bits fan out that way (a shot's sparks fly on, a splash goes up the bank).
  const a = dir ? dir + (Math.random() - 0.5) * 1.6 : Math.random() * 7, v = (50 + Math.random() * 130) * (0.8 + big * 0.2);
  const c = j % 3 ? col : WHITE, life = 0.4 + Math.random() * 0.4;
  const p = { t: type, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c, life, max: life, r: 2.5 + Math.random() * 3 };
  if (type === 'spark') { p.drag = 3; p.r = 1.6 + Math.random() * 1.4; p.life = p.max = 0.22 + Math.random() * 0.25; p.vx *= 1.5; p.vy *= 1.5; }
  else if (type === 'puff') { p.drag = 4; p.r = 4 + Math.random() * 5; p.c = j % 2 ? col : 'rgba(255,255,255,.85)'; }
  else if (type === 'drop') { p.g = 260; p.vy -= 60; p.r = 2 + Math.random() * 2.5; }
  else if (type === 'confetti') { p.g = 220; p.vy -= 90; p.c = j % 2 ? col : CONFETTI[j % CONFETTI.length]; p.rot = Math.random() * 7; p.spin = (Math.random() - 0.5) * 16; p.life = p.max = 0.6 + Math.random() * 0.5; }
  else if (type === 'star') { p.drag = 2.5; p.c = j % 2 ? '#f2cf6b' : WHITE; p.r = 3 + Math.random() * 2.5; p.rot = Math.random() * 7; p.spin = 6; }
  else if (type === 'chip') { p.g = 300; p.vy -= 80; p.rot = Math.random() * 7; p.spin = (Math.random() - 0.5) * 14; p.r = 3 + Math.random() * 3; p.c = col; }
  return p;
}

/** Draw the flying bits (called from chase.js drawFx at the end of every game's draw). */
function drawParts(c, parts) {
  if (!parts) return;
  for (const f of parts) {
    const t = f.t || (f.ring ? 'ring' : 'dot');
    c.globalAlpha = Math.max(0, Math.min(1, f.life * 2.5));
    if (t === 'ring') { c.strokeStyle = f.c; c.lineWidth = 4; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.stroke(); }
    else if (t === 'flash') { c.globalAlpha = Math.max(0, f.life / f.max) * 0.85; c.fillStyle = f.c; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.fill(); }
    else if (t === 'text') {
      c.globalAlpha = Math.max(0, Math.min(1, f.life * 3));
      c.font = `800 ${f.r}px system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineWidth = 3.5; c.strokeStyle = 'rgba(23,24,26,.85)'; c.lineJoin = 'round';
      c.strokeText?.(f.text, f.x, f.y); c.fillStyle = f.c; c.fillText(f.text, f.x, f.y);
    } else if (t === 'spark') {
      c.strokeStyle = f.c; c.lineWidth = f.r; c.lineCap = 'round';
      c.beginPath(); c.moveTo(f.x, f.y); c.lineTo(f.x - f.vx * 0.035, f.y - f.vy * 0.035); c.stroke(); c.lineCap = 'butt';
    } else if (t === 'puff') { c.globalAlpha *= 0.7; c.fillStyle = f.c; c.beginPath(); c.arc(f.x, f.y, f.r * (1.6 - f.life / f.max * 0.8), 0, 7); c.fill(); }
    else if (t === 'confetti' || t === 'chip') {
      c.save(); c.translate(f.x, f.y); c.rotate(f.rot || 0); c.fillStyle = f.c;
      if (t === 'chip') c.fillRect(-f.r, -f.r, f.r * 2, f.r * 2); else c.fillRect(-f.r, -f.r * 0.5, f.r * 2, f.r);
      c.restore();
    } else if (t === 'star') {
      c.fillStyle = f.c; c.beginPath();
      for (let k = 0; k < 10; k++) { const a = (f.rot || 0) + (k * Math.PI) / 5, q = k % 2 ? f.r * 0.45 : f.r; c.lineTo(f.x + Math.cos(a) * q, f.y + Math.sin(a) * q); }
      c.fill();
    } else if (t === 'drop') { c.fillStyle = f.c; c.beginPath(); c.ellipse(f.x, f.y, f.r * 0.8, f.r * 1.2, 0, 0, 7); c.fill(); }
    else { c.fillStyle = f.c; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.fill(); }
  }
  c.globalAlpha = 1;
}

return { KINDS, makeJuice, drawParts };
})();

// ---- public/arena/sound.js
const __m4 = (() => {

// Sounds for the action games (December 2026): short synthesized ones, no audio files. House Rules plays
// them through its own synth (public/fx.js adds these to its list, so the per-phone speaker switch and the
// whole-house switch apply as for every other sound). The scorekeeper bundles this file with the arena
// and plays them with player(), which asks the scorekeeper's own sound switch first.
// A sound is (v, t) => ..., where v.tone(at, o) and v.noise(at, o) are the two voices fx.js has:
//   tone  { f: Hz or [from, to], type, dur, vol, attack }      noise { dur, vol, freq, q, type }
// Names here must not repeat a name in fx.js (tap, pop, coin, whoosh, boom ...).

const ACTION_SOUNDS = {
  // Firing and throwing
  pew: (v, t) => { v.tone(t, { f: [920, 300], type: 'square', dur: 0.09, vol: 0.05 }); v.tone(t, { f: [1400, 500], type: 'sine', dur: 0.07, vol: 0.06 }); },
  bloop: (v, t) => v.tone(t, { f: [300, 620], type: 'sine', dur: 0.09, vol: 0.14 }),
  toss: (v, t) => { v.noise(t, { dur: 0.14, vol: 0.12, freq: 1500, q: 0.7 }); v.tone(t, { f: [260, 520], type: 'sine', dur: 0.14, vol: 0.07 }); },
  fizz: (v, t) => { v.noise(t, { dur: 0.22, vol: 0.16, freq: 5200, q: 0.8 }); v.noise(t + 0.03, { dur: 0.12, vol: 0.1, freq: 3000, q: 1.2 }); },
  // Hits
  bonk: (v, t) => { v.tone(t, { f: [300, 140], type: 'triangle', dur: 0.12, vol: 0.3 }); v.noise(t, { dur: 0.04, vol: 0.2, freq: 900, q: 0.7 }); },
  boing: (v, t) => { v.tone(t, { f: [180, 420], type: 'sine', dur: 0.1, vol: 0.2 }); v.tone(t + 0.09, { f: [420, 260], type: 'sine', dur: 0.14, vol: 0.14 }); },
  thud: (v, t) => { v.tone(t, { f: [150, 70], type: 'sine', dur: 0.12, vol: 0.32 }); v.noise(t, { dur: 0.05, vol: 0.14, freq: 500, q: 0.6, type: 'lowpass' }); },
  blip: (v, t) => v.tone(t, { f: 1250, type: 'triangle', dur: 0.04, vol: 0.07 }),
  zap: (v, t) => { v.tone(t, { f: [1600, 200], type: 'sawtooth', dur: 0.16, vol: 0.06 }); v.noise(t, { dur: 0.1, vol: 0.1, freq: 4200, q: 1.5 }); },
  splash: (v, t) => { v.noise(t, { dur: 0.26, vol: 0.26, freq: 1400, q: 0.5 }); v.noise(t + 0.04, { dur: 0.3, vol: 0.12, freq: 4200, q: 0.7 }); v.tone(t, { f: [240, 90], type: 'sine', dur: 0.16, vol: 0.14 }); },
  splat: (v, t) => { v.noise(t, { dur: 0.12, vol: 0.26, freq: 700, q: 0.6, type: 'lowpass' }); v.tone(t, { f: [200, 90], type: 'sine', dur: 0.1, vol: 0.16 }); },
  crack: (v, t) => { v.noise(t, { dur: 0.05, vol: 0.3, freq: 2400, q: 1.2 }); v.noise(t + 0.05, { dur: 0.09, vol: 0.18, freq: 1100, q: 0.8 }); },
  squeak: (v, t) => { v.tone(t, { f: [900, 1500], type: 'sine', dur: 0.07, vol: 0.1 }); v.tone(t + 0.07, { f: [1500, 1100], type: 'sine', dur: 0.08, vol: 0.08 }); },
  // Moving
  zip: (v, t) => { v.noise(t, { dur: 0.16, vol: 0.12, freq: 2200, q: 0.8 }); v.tone(t, { f: [400, 1000], type: 'sine', dur: 0.14, vol: 0.05 }); },
  // Good things
  ding: (v, t) => { v.tone(t, { f: 1175, type: 'triangle', dur: 0.1, vol: 0.14 }); v.tone(t + 0.07, { f: 1568, type: 'triangle', dur: 0.22, vol: 0.13 }); },
  power: (v, t) => { [523, 659, 784, 1047, 1319].forEach((f, k) => v.tone(t + k * 0.05, { f, type: 'square', dur: 0.09, vol: 0.04 })); v.tone(t + 0.25, { f: 1568, type: 'sine', dur: 0.25, vol: 0.08 }); },
  revive: (v, t) => { v.tone(t, { f: [392, 784], type: 'sine', dur: 0.18, vol: 0.16 }); v.tone(t + 0.16, { f: 1047, type: 'triangle', dur: 0.3, vol: 0.14 }); },
  // The round's own moments
  beep: (v, t) => v.tone(t, { f: 660, type: 'sine', dur: 0.12, vol: 0.16 }),
  go: (v, t) => { v.tone(t, { f: 990, type: 'sine', dur: 0.32, vol: 0.18 }); v.tone(t, { f: 1980, type: 'sine', dur: 0.2, vol: 0.04 }); },
  horn: (v, t) => { v.tone(t, { f: 233, type: 'sawtooth', dur: 0.5, vol: 0.07, attack: 0.04 }); v.tone(t, { f: 349, type: 'sawtooth', dur: 0.5, vol: 0.06, attack: 0.04 }); },
  stomp: (v, t) => { v.tone(t, { f: [110, 40], type: 'sine', dur: 0.4, vol: 0.5 }); v.noise(t, { dur: 0.2, vol: 0.28, freq: 300, q: 0.5, type: 'lowpass' }); },
  cheer: (v, t) => { [523, 659, 784, 1047].forEach((f, k) => v.tone(t + k * 0.09, { f, type: 'triangle', dur: k === 3 ? 0.5 : 0.14, vol: 0.2 })); v.noise(t + 0.27, { dur: 0.4, vol: 0.05, freq: 6500, q: 0.6, type: 'highpass' }); },
};

/** The two voices on an audio context (the same recipe as fx.js). */
function voices(c, master, noiseBuf) {
  return {
    tone(at, { f, type = 'sine', dur = 0.12, vol = 0.5, attack = 0.005 }) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; const [f0, f1] = Array.isArray(f) ? f : [f, f];
      o.frequency.setValueAtTime(f0, at); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, at + dur);
      g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + attack); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g); g.connect(master); o.start(at); o.stop(at + dur + 0.02);
    },
    noise(at, { dur = 0.06, vol = 0.4, freq = 2500, q = 1, type = 'bandpass' }) {
      const s = c.createBufferSource(); s.buffer = noiseBuf; const fl = c.createBiquadFilter(), g = c.createGain();
      fl.type = type; fl.frequency.value = freq; fl.Q.value = q;
      g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      s.connect(fl); fl.connect(g); g.connect(master); s.start(at, Math.random() * 0.3); s.stop(at + dur + 0.02);
    },
  };
}

/**
 * A small player for an app that does not have House Rules' fx.js (the scorekeeper). on() is asked before
 * every sound, so the app's own switch decides. Returns sfx(name, { gap }) like fx.js; every call is
 * logged to window.__sfx (the last 50) so checks can see what played.
 */
function player(on = () => true) {
  let actx = null, v = null;
  const lastAt = {};
  const ctx = () => {
    if (actx) return actx;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    actx = new AC();
    const master = actx.createGain(); master.gain.value = 0.32; master.connect(actx.destination);
    const n = actx.sampleRate * 0.5, buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    v = voices(actx, master, buf);
    return actx;
  };
  return function sfx(name, { gap = 70 } = {}) {
    const now = performance.now();
    if (!ACTION_SOUNDS[name] || now - (lastAt[name] || 0) < gap) return false;
    lastAt[name] = now;
    const ok = on() && !document.hidden;
    const log = (window.__sfx = window.__sfx || []); log.push({ name, at: Math.round(now), played: ok }); if (log.length > 50) log.shift();
    if (!ok) return false;
    const c = ctx();
    if (!c) return false;
    if (c.state !== 'running') { c.resume?.().catch(() => {}); if (c.state !== 'running') return false; }
    try { ACTION_SOUNDS[name](v, c.currentTime + 0.01); } catch { return false; }
    return true;
  };
}

return { ACTION_SOUNDS, voices, player };
})();

// ---- public/arena/maze-hunters.js
const __m5 = (() => {
const { CELL, makeMaze, wallRects, hitWall, cellOf, centre, findPath, drive, flyShot, traceShot, rnd, angDiff, r1 } = __m1;
// Maze Hunters: an original Arcade game. Little tanks in one shared maze; shells bounce off the
// walls; last tank rolling takes the round. Modes: Battle (everyone for themselves), Teams, and
// Hunt (everyone together against hunter tanks, 12 levels).
// The server runs the world (step); phones draw it and move their own tank (drive), which the
// server checks. Built on the shared maze arena in ./core.js.

const R = 15; // tank radius
const WALL_PAD = 6;
const SHELL_R = 3.5;
const TANK_SPEED = 130, TURN = 9, SHELL_SPEED = 250, SHELL_LIFE = 4.2, BOUNCES = 3, MAX_SHOTS = 3, RELOAD = 0.25;
const SPEEDS = { gentle: 0.75, normal: 1, fast: 1.25 };
const COUNT = 3, END = 2.6, ROUND_MAX = 90, PICK_EVERY = 7, SHIFT_EVERY = 8;
const TEAM_ROUNDS = { 5: 3, 10: 5, 15: 7 };
const HUNT_LEVELS = 12;

const LEVELS = [
  { id: 'backyard', name: 'Backyard', open: 0.55, floor: '#5f8f4e', wall: '#ead9b5' },
  { id: 'crossroads', name: 'Crossroads', open: 0.4, floor: '#b89a72', wall: '#f4f4f1' },
  { id: 'hedges', name: 'Hedge maze', open: 0.18, floor: '#e3d6b0', wall: '#3f7a3c' },
  { id: 'ice', name: 'Ice rink', open: 0.45, floor: '#dcecf5', wall: '#7fb0d6', ice: true },
  { id: 'tunnels', name: 'Tunnels', open: 0.2, floor: '#3a332c', wall: '#9c8a72', dark: true },
  { id: 'moving', name: 'Moving walls', open: 0.3, floor: '#3b3456', wall: '#bfb0e3', shift: true },
];
const SEAT_COLOURS = ['#9dbbe8', '#f2cf6b', '#86c9bb', '#bfb0e3', '#e6b3c8', '#b5cf9a'];
const TEAM_COLOURS = ['#9dbbe8', '#f0a15b'];
// Hunter tanks in Hunt mode.
const HUNTERS = {
  scout: { name: 'Scout', colour: '#b5cf9a', think: 1.4, err: 0.45, maxB: 0, speed: 0.75, hp: 1 },
  bouncer: { name: 'Bouncer', colour: '#f2cf6b', think: 1.1, err: 0.3, maxB: 3, speed: 0.85, hp: 1 },
  sniper: { name: 'Sniper', colour: '#9dbbe8', think: 0.9, err: 0.1, maxB: 1, speed: 0.6, hp: 1, still: true },
  boss: { name: 'Boss', colour: '#e8735f', think: 0.9, err: 0.2, maxB: 3, speed: 0.7, hp: 3, big: true },
};
// Bots sitting in a player's seat.
const BOT_BRAIN = {
  easy: { think: 1.5, err: 0.5, maxB: 1, speed: 0.8, hp: 1 },
  medium: { think: 1, err: 0.28, maxB: 2, speed: 0.95, hp: 1 },
  hard: { think: 0.6, err: 0.1, maxB: 3, speed: 1, hp: 1 },
};
const PICKS = ['shield', 'tri', 'fast'];

/** Which hunters a Hunt level has. */
function huntersFor(level) {
  const out = [];
  const n = Math.min(5, 1 + Math.floor((level - 1) / 2));
  for (let i = 0; i < n; i++) {
    let k = 'scout';
    if (level >= 4 && i % 2 === 1) k = 'bouncer';
    if (level >= 7 && i === n - 1) k = 'sniper';
    if (level >= 10 && i === 0) k = 'boss';
    out.push(k);
  }
  return out;
}
const levelOf = (w) => LEVELS[(w.mode === 'hunt' ? w.level - 1 : w.round - 1) % LEVELS.length];
const radOf = (t) => (t.big ? R + 4 : R);

function create(players, options = {}, seed = 1) {
  const o = {
    mode: ['battle', 'teams', 'hunt'].includes(options.mode) ? options.mode : 'battle',
    target: [5, 10, 15].includes(Number(options.target)) ? Number(options.target) : 10,
    speed: SPEEDS[options.speed] ? options.speed : 'normal',
    self: options.self !== false && options.self !== 'off',
    pickups: options.pickups !== false && options.pickups !== 'off',
  };
  // Teams need an even split of at least 4; otherwise everyone plays for themselves.
  if (o.mode === 'teams' && (players.length < 4 || players.length % 2)) o.mode = 'battle';
  const w = {
    mode: o.mode, opts: o, seed: seed | 0, rs: (seed * 7919) | 0, round: 0, level: 1, tries: 3, time: 0,
    phase: 'count', clock: 0, maze: null, cols: 0, rows: 0, tanks: [], shots: [], picks: [], fx: [], fxN: 0, shotN: 0,
    pickT: 3, shiftT: SHIFT_EVERY, banner: null,
    people: players.map((p, i) => ({ id: p.id, name: p.name, seat: i, bot: p.bot || null, team: o.mode === 'teams' ? i % 2 : o.mode === 'hunt' ? 0 : null })),
    points: Object.fromEntries(players.map((p) => [p.id, 0])),
    hits: Object.fromEntries(players.map((p) => [p.id, 0])),
    lasts: Object.fromEntries(players.map((p) => [p.id, 0])),
    teamWins: [0, 0], winners: null, over: false,
  };
  newRound(w);
  return w;
}

function newRound(w) {
  w.round++;
  const L = levelOf(w);
  const hunters = w.mode === 'hunt' ? huntersFor(w.level) : [];
  const n = w.people.length + hunters.length;
  [w.cols, w.rows] = w.mode === 'hunt' || n > 4 ? [8, 12] : n > 2 ? [7, 10] : [6, 9];
  w.maze = makeMaze(w.cols, w.rows, L.open, w.seed + w.round * 97 + w.level * 13);
  const C = w.cols - 1, Rw = w.rows - 1, mid = Math.floor(w.cols / 2);
  const spots = w.mode === 'hunt'
    ? { people: [[0, Rw], [C, Rw], [mid, Rw], [1, Rw - 1], [C - 1, Rw - 1], [mid - 1, Rw]], hunters: [[0, 0], [C, 0], [mid, 0], [1, 2], [C - 1, 2]] }
    : { people: [[0, 0], [C, Rw], [C, 0], [0, Rw], [mid, 0], [mid, Rw]], hunters: [] };
  // Teams: team 0 starts on top, team 1 on the bottom.
  if (w.mode === 'teams') spots.people = [[0, 0], [C, Rw], [C, 0], [0, Rw], [mid, 0], [mid, Rw]];
  w.tanks = w.people.map((p, i) => tank(w, { id: p.id, seat: p.seat, team: p.team, bot: p.bot, at: spots.people[i] }));
  hunters.forEach((k, i) => w.tanks.push(tank(w, { id: `h${i}`, seat: -1, team: 'h', hunter: k, at: spots.hunters[i] })));
  w.shots = []; w.picks = []; w.fx = []; w.banner = null;
  w.phase = 'count'; w.clock = 0; w.pickT = 4; w.shiftT = SHIFT_EVERY;
}

function tank(w, { id, seat, team, bot, hunter, at }) {
  const [x, y] = centre(...at);
  const brain = hunter ? HUNTERS[hunter] : bot ? BOT_BRAIN[bot] || BOT_BRAIN.medium : null;
  return {
    id, seat, team, hunter: hunter || null, bot: bot || null, x, y, a: y < (w.rows * CELL) / 2 ? Math.PI / 2 : -Math.PI / 2, vx: 0, vy: 0,
    alive: 1, hp: brain?.hp || 1, big: !!brain?.big, shield: 0, tri: 0, fast: 0, cd: 0, fix: 0, mt: 0, in: [0, 0],
    br: brain ? { think: 1 + rnd(w) * 0.6, aim: null, aimT: 0, wp: null, still: 0 } : null,
  };
}

const colourOf = (w, t) => (t.hunter ? HUNTERS[t.hunter].colour : w.mode === 'teams' ? TEAM_COLOURS[t.team] : SEAT_COLOURS[t.seat % 6]);
const speedOf = (w, t) => TANK_SPEED * SPEEDS[w.opts.speed] * (t.fast > 0 ? 1.5 : 1) * (t.br && t.hunter ? HUNTERS[t.hunter].speed : t.br ? BOT_BRAIN[t.bot]?.speed || 1 : 1);
/** The driving settings for a tank (the phone uses the same ones for your own tank). */
function driveOpts(w, t) { return { speed: speedOf(w, t), turn: TURN, grip: levelOf(w).ice ? 1.6 : 14, rad: radOf(t) - 2 }; }
/** The same, worked out on a phone from what it was sent (speed setting, level id, speed pickup on). */
function playerDrive(speed, levelId, fast) {
  return { speed: TANK_SPEED * (SPEEDS[speed] || 1) * (fast ? 1.5 : 1), turn: TURN, grip: LEVELS.find((l) => l.id === levelId)?.ice ? 1.6 : 14, rad: R - 2 };
}
const friends = (w, a, b) => a.team != null && a.team === b.team;
const shotsOut = (w, t) => w.shots.filter((s) => s.o === t.id).length;
const fxAdd = (w, k, x, y, c) => { w.fx.push({ n: ++w.fxN, k, x: r1(x), y: r1(y), c, at: w.time }); };

/** Fire from tank t (at angle a if given: where the player sees their barrel). */
function fire(w, t, a = t.a) {
  if (w.phase !== 'play' || !t.alive || t.cd > 0 || shotsOut(w, t) >= MAX_SHOTS) return false;
  const n = t.tri ? 3 : 1;
  const sp = SHELL_SPEED * SPEEDS[w.opts.speed];
  let any = false;
  for (let k = 0; k < n; k++) {
    const aa = a + (k - (n - 1) / 2) * 0.22, x = t.x + Math.cos(aa) * (radOf(t) + 6), y = t.y + Math.sin(aa) * (radOf(t) + 6);
    if (hitWall(w.maze, x, y, SHELL_R)) continue;
    w.shots.push({ n: ++w.shotN, o: t.id, x, y, vx: Math.cos(aa) * sp, vy: Math.sin(aa) * sp, life: SHELL_LIFE, b: 0 });
    any = true;
  }
  if (any) { t.cd = RELOAD; if (t.tri) t.tri--; }
  return any;
}

/**
 * A person's own tank, as their phone moved it. Accepted if it could have got there since the
 * last report and isn't in a wall; otherwise the phone is told to snap back (fix goes up).
 */
function moveTo(w, t, x, y, a, ix = 0, iy = 0) {
  if (!t.alive || w.phase !== 'play') return false;
  if (![x, y, a].every(Number.isFinite)) return false;
  t.a = angDiff(a); t.in = [Math.max(-1, Math.min(1, +ix || 0)), Math.max(-1, Math.min(1, +iy || 0))];
  const since = Math.max(0.05, w.time - t.mt);
  const far = Math.hypot(x - t.x, y - t.y), allowed = speedOf(w, { ...t, fast: 1 }) * 1.3 * since + 24;
  if (far > allowed || hitWall(w.maze, x, y, radOf(t) - 4)) { t.fix++; return false; }
  t.x = x; t.y = y; t.mt = w.time;
  return true;
}

// ---------------------------------------------------------------- bots
function think(w, t, dt) {
  const B = t.hunter ? HUNTERS[t.hunter] : BOT_BRAIN[t.bot] || BOT_BRAIN.medium;
  const foes = w.tanks.filter((o) => o.alive && o !== t && !friends(w, t, o));
  if (!foes.length) return [0, 0];
  let f = foes[0], best = Infinity;
  for (const o of foes) { const d = Math.hypot(o.x - t.x, o.y - t.y); if (d < best) { best = d; f = o; } }
  const br = t.br;
  br.think -= dt;
  if (br.think <= 0 && w.clock > 2.5) {
    br.think = B.think * (0.8 + rnd(w) * 0.4);
    const err = (rnd(w) - 0.5) * 2 * B.err;
    const look = (x, y, i) => {
      for (const o of w.tanks) {
        if (!o.alive) continue;
        const d2 = (o.x - x) ** 2 + (o.y - y) ** 2;
        if (o === t) { if (i > 8 && w.opts.self && d2 < (radOf(o) + 8) ** 2) return 'self'; continue; }
        if (d2 < (radOf(o) + 4) ** 2) return friends(w, t, o) ? 'friend' : 'foe';
      }
      return null;
    };
    const tries = [0, 0.12, -0.12, 0.3, -0.3].map((d) => t.a + d);
    tries.push(Math.atan2(f.y - t.y, f.x - t.x));
    br.aim = null;
    for (const a of tries) {
      if (traceShot(w.maze, t.x + Math.cos(a) * (radOf(t) + 6), t.y + Math.sin(a) * (radOf(t) + 6), a, { maxB: B.maxB }, look) === 'foe') { br.aim = a + err; br.aimT = 0.7; break; }
    }
    const p = findPath(w.maze, cellOf(w.maze, t.x, t.y), cellOf(w.maze, f.x, f.y));
    br.wp = p.length > 2 ? p[1] : null;
    if (B.still) br.still = br.aim == null ? br.still + 1 : 0;
  }
  if (br.aim != null) {
    br.aimT -= dt;
    const d = angDiff(br.aim - t.a);
    t.a = angDiff(t.a + Math.sign(d) * Math.min(Math.abs(d), TURN * 0.8 * dt));
    if (Math.abs(d) < 0.06) { fire(w, t); br.aim = null; }
    if (br.aimT < 0) br.aim = null;
    return [0, 0];
  }
  if (B.still && br.still < 6) return [0, 0]; // snipers wait for a shot before moving on
  const [tx, ty] = br.wp ? centre(...br.wp) : [f.x, f.y];
  const dx = tx - t.x, dy = ty - t.y, dd = Math.hypot(dx, dy) || 1;
  if (!br.wp && dd < CELL * 1.2) return [0, 0];
  return [dx / dd, dy / dd];
}

// ---------------------------------------------------------------- the world clock
/** Run the world on by dt seconds. Returns true when something the scoreboard shows changed. */
function step(w, dt) {
  if (w.over) return false;
  dt = Math.min(0.1, Math.max(0, dt));
  w.time += dt; w.clock += dt;
  w.fx = w.fx.filter((f) => w.time - f.at < 1.5);
  if (w.phase === 'count') {
    if (w.clock >= COUNT) { w.phase = 'play'; w.clock = 0; for (const t of w.tanks) t.mt = w.time; }
    return false;
  }
  if (w.phase === 'end') {
    if (w.clock >= END) { nextRound(w); return true; }
    return false;
  }
  const L = levelOf(w);
  let changed = false;
  if (L.shift && (w.shiftT -= dt) <= 0) { w.shiftT = SHIFT_EVERY; shiftWalls(w); changed = true; }
  if (w.opts.pickups && (w.pickT -= dt) <= 0) { w.pickT = PICK_EVERY; addPick(w); }
  for (const t of w.tanks) {
    if (!t.alive) continue;
    t.cd -= dt; if (t.fast > 0) t.fast = Math.max(0, t.fast - dt);
    if (t.br) { const [ix, iy] = think(w, t, dt); drive(w.maze, t, ix, iy, dt, driveOpts(w, t)); }
    for (const p of w.picks) {
      if (p.gone || Math.hypot(p.x - t.x, p.y - t.y) > radOf(t) + 12) continue;
      p.gone = 1;
      if (p.k === 'shield') t.shield = 1; else if (p.k === 'tri') t.tri = 3; else t.fast = 6;
      fxAdd(w, 'pick', p.x, p.y, '#ffffff');
    }
  }
  w.picks = w.picks.filter((p) => !p.gone);
  for (const s of w.shots) {
    s.life -= dt;
    s.b += flyShot(w.maze, s, dt, SHELL_R);
    if (s.b > BOUNCES) s.life = 0;
    for (const t of w.tanks) {
      if (!t.alive || s.life <= 0) continue;
      if (Math.hypot(t.x - s.x, t.y - s.y) >= radOf(t) + SHELL_R) continue;
      const own = s.o === t.id;
      if (own && (!w.opts.self || s.life > SHELL_LIFE - 0.15)) continue;
      const shooter = w.tanks.find((x) => x.id === s.o);
      if (!own && shooter && friends(w, shooter, t)) continue; // teammates' shells pass through
      s.life = 0;
      if (t.shield) { t.shield = 0; fxAdd(w, 'shield', t.x, t.y, '#86c9bb'); continue; }
      if (--t.hp > 0) { fxAdd(w, 'dent', t.x, t.y, colourOf(w, t)); continue; }
      t.alive = 0;
      fxAdd(w, 'boom', t.x, t.y, colourOf(w, t));
      if (!own && shooter && w.points[shooter.id] != null) { w.points[shooter.id] += t.big ? 3 : 1; w.hits[shooter.id]++; }
      changed = true;
    }
  }
  w.shots = w.shots.filter((s) => s.life > 0);
  if (roundOver(w)) changed = true;
  return changed;
}

function roundOver(w) {
  const alive = w.tanks.filter((t) => t.alive);
  const nameOf = (t) => w.people.find((p) => p.id === t.id)?.name || 'Nobody';
  let done = false;
  if (w.mode === 'hunt') {
    const people = alive.filter((t) => t.team !== 'h'), hunters = alive.filter((t) => t.team === 'h');
    if (!hunters.length) {
      for (const t of people) { w.points[t.id] += 2; w.lasts[t.id]++; }
      w.banner = w.level >= HUNT_LEVELS ? 'Every level cleared!' : `Level ${w.level} cleared`;
      w.cleared = true; done = true;
    } else if (!people.length) {
      w.tries--; w.cleared = false;
      w.banner = w.tries > 0 ? `Caught! ${w.tries} ${w.tries === 1 ? 'try' : 'tries'} left` : 'Caught! Game over';
      done = true;
    } else if (w.clock > ROUND_MAX * 2) { w.cleared = false; w.banner = 'Time up: try the level again'; done = true; }
  } else if (w.mode === 'teams') {
    const teams = new Set(alive.map((t) => t.team));
    if (teams.size <= 1) {
      if (teams.size === 1) {
        const tm = [...teams][0];
        w.teamWins[tm]++;
        for (const t of alive) { w.points[t.id] += 2; w.lasts[t.id]++; }
        w.banner = `${tm === 0 ? 'Blue' : 'Orange'} team wins the round`;
      } else w.banner = 'Nobody left';
      done = true;
    }
  } else if (alive.length <= 1) {
    if (alive[0]) { w.points[alive[0].id] += 2; w.lasts[alive[0].id]++; }
    w.banner = alive[0] ? `${nameOf(alive[0])} wins the round` : 'Nobody left';
    done = true;
  }
  if (!done && w.mode !== 'hunt' && w.clock > ROUND_MAX) { w.banner = "Time's up: no winner"; done = true; }
  if (!done) return false;
  w.phase = 'end'; w.clock = 0;
  // Is the whole game over?
  if (w.mode === 'battle') {
    const top = Math.max(...Object.values(w.points));
    if (top >= w.opts.target) w.winners = w.people.filter((p) => w.points[p.id] === top).map((p) => p.id);
  } else if (w.mode === 'teams') {
    const need = TEAM_ROUNDS[w.opts.target];
    const tm = w.teamWins.findIndex((n) => n >= need);
    if (tm >= 0) w.winners = w.people.filter((p) => p.team === tm).map((p) => p.id);
  } else if ((w.cleared && w.level >= HUNT_LEVELS) || w.tries <= 0) {
    const top = Math.max(...Object.values(w.points));
    w.winners = w.people.filter((p) => w.points[p.id] === top).map((p) => p.id);
  }
  return true;
}

function nextRound(w) {
  if (w.winners) { w.over = true; w.phase = 'over'; return; }
  if (w.mode === 'hunt' && w.cleared) w.level++;
  newRound(w);
}

function addPick(w) {
  if (w.picks.length >= 2) return;
  for (let tries = 0; tries < 8; tries++) {
    const c = Math.floor(rnd(w) * w.cols), y = Math.floor(rnd(w) * w.rows), [x, yy] = centre(c, y);
    if (w.tanks.some((t) => t.alive && Math.hypot(t.x - x, t.y - yy) < CELL * 1.5)) continue;
    w.picks.push({ n: ++w.shotN, x, y: yy, k: PICKS[Math.floor(rnd(w) * PICKS.length)] });
    return;
  }
}

function shiftWalls(w) {
  const m = w.maze;
  for (let k = 0; k < 6; k++) {
    if (rnd(w) < 0.5) { const c = 1 + Math.floor(rnd(w) * (m.cols - 1)), y = Math.floor(rnd(w) * m.rows); m.V[y][c] ^= 1; }
    else { const c = Math.floor(rnd(w) * m.cols), y = 1 + Math.floor(rnd(w) * (m.rows - 1)); m.H[y][c] ^= 1; }
  }
  m.ver++;
  // A wall never lands on a tank.
  for (const t of w.tanks) {
    if (!t.alive || !hitWall(m, t.x, t.y, radOf(t))) continue;
    const [c, y] = cellOf(m, t.x, t.y);
    m.V[y][c] = c === 0 ? 1 : 0; m.V[y][c + 1] = c + 1 === m.cols ? 1 : 0;
    m.H[y][c] = y === 0 ? 1 : 0; m.H[y + 1][c] = y + 1 === m.rows ? 1 : 0;
  }
  m.ver++;
  fxAdd(w, 'shift', 0, 0, '#bfb0e3');
}

// ---------------------------------------------------------------- what phones get
/** The small, fast-changing part, sent many times a second. */
function snap(w) {
  return {
    ph: w.phase, ck: r1(w.clock), tm: r1(w.time), rd: w.round, lv: w.level, mv: w.maze.ver,
    tk: w.tanks.map((t) => [r1(t.x), r1(t.y), Math.round(t.a * 100) / 100, t.alive, (t.shield ? 1 : 0) | (t.fast > 0 ? 2 : 0), t.tri, t.hp, t.fix]),
    sh: w.shots.map((s) => [s.n, r1(s.x), r1(s.y), r1(s.life), w.tanks.findIndex((t) => t.id === s.o)]),
    pk: w.picks.map((p) => [p.n, p.x, p.y, p.k]),
    fx: w.fx.map((f) => [f.n, f.k, f.x, f.y, f.c]),
    bn: w.phase === 'end' ? w.banner : null,
  };
}
/** The slow part: who's who, the maze and the scores. */
function board(w) {
  return {
    mode: w.mode, opts: w.opts, cols: w.cols, rows: w.rows, maze: { cols: w.cols, rows: w.rows, V: w.maze.V, H: w.maze.H, ver: w.maze.ver }, level: levelOf(w).id,
    round: w.round, huntLevel: w.level, tries: w.tries, teamWins: w.teamWins, need: TEAM_ROUNDS[w.opts.target],
    tanks: w.tanks.map((t) => ({ id: t.id, seat: t.seat, team: t.team, hunter: t.hunter, big: t.big, colour: colourOf(w, t), name: w.people.find((p) => p.id === t.id)?.name || HUNTERS[t.hunter]?.name || '' })),
  };
}

// ---------------------------------------------------------------- drawing (phones only)
function rr(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); c.fill(); }
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16), f = (v) => Math.round(Math.max(0, Math.min(255, v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
function drawTank(c, t, colour, time = 0, calm = false) {
  c.save(); c.translate(t.x, t.y);
  const s = t.big ? (R + 4) / R : 1;
  c.scale(s, s);
  if (!t.alive) { c.globalAlpha = 0.5; c.rotate(t.a); c.fillStyle = '#2b2b2b'; rr(c, -14, -11, 28, 22, 5); c.restore(); return; }
  c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(2, 4, R + 2, R, 0, 0, 7); c.fill();
  c.rotate(t.a);
  c.fillStyle = shade(colour, 0.45); rr(c, -15, -15, 30, 8, 3); rr(c, -15, 7, 30, 8, 3);
  c.fillStyle = 'rgba(255,255,255,.35)';
  const ph = calm ? 0 : (time * 30) % 6;
  for (let x = -14 + ph; x < 14; x += 6) { c.fillRect(x, -14, 2, 6); c.fillRect(x, 8, 2, 6); }
  c.fillStyle = colour; rr(c, -13, -10, 26, 20, 6);
  c.fillStyle = shade(colour, 0.75); rr(c, 4, -3, R + 6, 6, 2);
  c.fillStyle = shade(colour, 0.88); c.beginPath(); c.arc(-1, 0, 8.5, 0, 7); c.fill();
  c.rotate(-t.a);
  c.fillStyle = '#17181a'; c.beginPath(); c.arc(-3, -1, 1.6, 0, 7); c.arc(3, -1, 1.6, 0, 7); c.fill();
  if (t.hunter) { c.strokeStyle = '#17181a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-5.5, -4.5); c.lineTo(-1.5, -3); c.moveTo(5.5, -4.5); c.lineTo(1.5, -3); c.stroke(); }
  if (t.shield) { c.strokeStyle = '#86c9bb'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, R + 7, 0, 7); c.stroke(); }
  if (t.tri) { c.fillStyle = '#f2cf6b'; for (let k = 0; k < t.tri; k++) { c.beginPath(); c.arc(-6 + k * 6, -R - 9, 2.5, 0, 7); c.fill(); } }
  if (t.hp > 1) { c.fillStyle = '#e8735f'; for (let k = 0; k < t.hp; k++) { c.beginPath(); c.arc(-6 + k * 6, R + 9, 2.5, 0, 7); c.fill(); } }
  if (t.ring) { c.strokeStyle = t.ring; c.lineWidth = 2.5; c.setLineDash([4, 4]); c.beginPath(); c.arc(0, 0, R + 4, 0, 7); c.stroke(); c.setLineDash([]); }
  c.restore();
}
function drawPick(c, p, time = 0, calm = false) {
  const bob = calm ? 0 : Math.sin(time * 4) * 2;
  c.save(); c.translate(p.x, p.y + bob);
  c.fillStyle = { shield: '#86c9bb', tri: '#f2cf6b', fast: '#9dbbe8' }[p.k]; c.beginPath(); c.arc(0, 0, 13, 0, 7); c.fill();
  c.fillStyle = c.strokeStyle = '#17181a'; c.lineWidth = 2.5;
  if (p.k === 'shield') { c.beginPath(); c.moveTo(0, -8); c.lineTo(7, -5); c.lineTo(7, 0); c.quadraticCurveTo(6, 6, 0, 9); c.quadraticCurveTo(-6, 6, -7, 0); c.lineTo(-7, -5); c.fill(); }
  else if (p.k === 'tri') { for (const x of [-6, 0, 6]) { c.beginPath(); c.arc(x, 0, 2.6, 0, 7); c.fill(); } }
  else { c.beginPath(); c.moveTo(-6, -5); c.lineTo(-1, 0); c.lineTo(-6, 5); c.moveTo(1, -5); c.lineTo(6, 0); c.lineTo(1, 5); c.stroke(); }
  c.restore();
}

/**
 * Paint a scene: { cols, rows, maze, level (id), tanks: [{x,y,a,alive,shield,tri,hp,big,hunter,colour,ring}],
 * shots: [{x,y,life,trail}], picks, parts (particles), time }. me = index of the tank the light follows in Tunnels.
 */
function drawScene(c, sc, me = -1, calm = false) {
  const L = LEVELS.find((l) => l.id === sc.level) || LEVELS[0], W = sc.cols * CELL, H = sc.rows * CELL;
  c.fillStyle = L.floor; c.fillRect(-WALL_PAD, -WALL_PAD, W + 2 * WALL_PAD, H + 2 * WALL_PAD);
  c.fillStyle = 'rgba(0,0,0,.06)';
  for (let y = 0; y < sc.rows; y++) for (let x = 0; x < sc.cols; x++) if ((x + y) % 2) c.fillRect(x * CELL, y * CELL, CELL, CELL);
  for (const p of sc.picks || []) drawPick(c, p, sc.time, calm);
  const rects = wallRects(sc.maze);
  c.fillStyle = 'rgba(0,0,0,.18)'; for (const [a, b, w, h] of rects) rr(c, a + 3, b + 4, w, h, 4);
  c.fillStyle = L.wall; for (const [a, b, w, h] of rects) rr(c, a, b, w, h, 4);
  for (const t of sc.tanks) if (!t.alive) drawTank(c, t, t.colour, sc.time, calm);
  for (const t of sc.tanks) if (t.alive) drawTank(c, t, t.colour, sc.time, calm);
  for (const s of sc.shots || []) {
    if (s.trail?.length > 1 && !calm) {
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath();
      s.trail.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
    }
    c.fillStyle = '#17181a'; c.beginPath(); c.arc(s.x, s.y, SHELL_R + 1.5, 0, 7); c.fill();
    c.fillStyle = s.life < 1 && Math.floor(s.life * 8) % 2 ? '#f0a15b' : '#ffffff'; c.beginPath(); c.arc(s.x, s.y, SHELL_R, 0, 7); c.fill();
  }
  for (const f of sc.parts || []) {
    c.globalAlpha = Math.max(0, Math.min(1, f.life * 2.5));
    if (f.ring) { c.strokeStyle = f.c; c.lineWidth = 4; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.stroke(); }
    else { c.fillStyle = f.c; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.fill(); }
  }
  c.globalAlpha = 1;
  if (L.dark) {
    const lit = sc.tanks.filter((t, i) => t.alive && (i === me || (me < 0 && !t.hunter)));
    c.fillStyle = 'rgba(8,7,6,.82)'; c.beginPath(); c.rect(-WALL_PAD, -WALL_PAD, W + 2 * WALL_PAD, H + 2 * WALL_PAD);
    for (const t of lit) { c.moveTo(t.x + CELL * 1.9, t.y); c.arc(t.x, t.y, CELL * 1.9, 0, 7, true); }
    c.fill('evenodd');
  }
}

/** Small pictures for the rules. */
function icon(c, kind) {
  if (PICKS.includes(kind)) { c.scale(2, 2); drawPick(c, { x: 0, y: 0, k: kind }, 0, true); return; }
  c.scale(1.8, 1.8);
  const h = HUNTERS[kind];
  drawTank(c, { x: 0, y: 0, a: -0.5, alive: 1, hunter: h ? kind : null, big: false, hp: kind === 'boss' ? 3 : 1, shield: 0, tri: 0 }, h ? h.colour : '#9dbbe8', 0, true);
}


return { R, SHELL_R, SPEEDS, TEAM_ROUNDS, HUNT_LEVELS, LEVELS, SEAT_COLOURS, TEAM_COLOURS, HUNTERS, huntersFor, levelOf, create, colourOf, driveOpts, playerDrive, fire, moveTo, step, snap, board, drawTank, drawPick, drawScene, icon };
})();

// ---- scripts/scorekeeper-arena/entry.js
const __m0 = (() => {
const { drive, CELL } = __m1;
const { floatStick, readPad, buzz } = __m2;
const { makeJuice } = __m3;
const { player } = __m4;
const MH = __m5;
// Maze Hunters on one tablet or phone, for the scorekeeper's "Play on this phone": 1 to 4 people
// round the same screen, each with their own drive pad and Fire button (players 2 and 4 sit
// across, so their buttons are upside down for them). Same world and rules as House Rules.
// Built into the scorekeeper's maze-hunters.js by scripts/scorekeeper-arena/build.mjs.
// window.MazeHunters.play(container, { names, mode, target, speed, bots, onDone(result) })
//   result: { points: [per person], hits, lasts, winners: [indexes], round, level }

// Sound: the action games' own synth (public/arena/sound.js), asking the scorekeeper's speaker switch (fx.js) every time.
const sfx = player(() => !window.FX || !window.FX.soundOn || window.FX.soundOn());

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEYS = [
  { up: 'w', down: 's', left: 'a', right: 'd', fire: [' ', 'f'] },
  { up: 'arrowup', down: 'arrowdown', left: 'arrowleft', right: 'arrowright', fire: ['enter', '/'] },
];

function play(container, o) {
  const humans = o.names.slice(0, 4);
  const botCount = o.bots != null ? o.bots : humans.length === 1 && o.mode !== 'hunt' ? 2 : 0; // Hunt brings its own hunter tanks
  const people = [...humans.map((n, i) => ({ id: `p${i}`, name: n })), ...Array.from({ length: botCount }, (_, i) => ({ id: `bot${i}`, name: ['Rex', 'Bolt', 'Dash'][i] || 'Bot', bot: o.botLevel || 'easy' }))];
  const w = MH.create(people, { mode: o.mode, target: o.target, speed: o.speed, self: o.self, pickups: o.pickups }, Math.floor(Math.random() * 1e9));
  w.clock = -1;
  container.textContent = '';
  const box = document.createElement('div');
  box.className = 'sk-arena';
  const ctl = (i) => `<div class="ska-ctl ${i % 2 ? 'flip' : ''}" data-p="${i}" style="--c:${MH.SEAT_COLOURS[i]}"><div class="ska-pad"><span></span></div><div class="ska-name"><span class="ska-n">${esc(humans[i])}</span><b>0</b><button class="ska-swap" type="button" aria-label="Swap sides for ${esc(humans[i])}: pad and Fire" title="Swap sides"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 7h12l-3-3M17 17H5l3 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><button class="ska-fire" type="button" aria-label="Fire for ${esc(humans[i])}">Fire</button></div>`;
  const top = humans.map((_, i) => i).filter((i) => i % 2 === 1), bottom = humans.map((_, i) => i).filter((i) => i % 2 === 0);
  box.innerHTML = `<div class="ska-row top">${top.map(ctl).join('')}</div><div class="ska-box"><canvas></canvas><div class="ska-mid"></div></div><div class="ska-row">${bottom.map(ctl).join('')}</div>`;
  container.appendChild(box);
  // The play area ends at the bottom of the screen, so the near players' pads are never cut off (Dec 9:
  // a fixed 86% of the screen under a 150 px header ran 31 px past the bottom of a 390 x 844 phone).
  let fitKey = '';
  const fit = () => {
    const key = `${innerWidth}x${innerHeight}`; if (key === fitKey) return; fitKey = key;
    // On a short phone the how-to line above the board gives its room to the board (the countdown says it too).
    const side = container.parentElement && container.parentElement.querySelector('.mini-game-side-panel');
    if (side) side.style.display = innerHeight < 640 ? 'none' : '';
    const scroller = box.closest('#mini-game-sheet');
    const top = box.getBoundingClientRect().top + (scroller ? scroller.scrollTop : 0);
    box.style.minHeight = '340px'; // a 320 x 568 phone has 389 px left under the header
    box.style.height = `${Math.max(340, Math.min(900, innerHeight - Math.max(0, top) - 8))}px`;
  };
  fit();
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), mid = box.querySelector('.ska-mid');
  const sticks = humans.map(() => [0, 0]);
  const keys = new Set();
  box.querySelectorAll('.ska-ctl').forEach((c) => {
    const i = Number(c.dataset.p), pad = c.querySelector('.ska-pad'), knob = pad.querySelector('span'), flip = i % 2 === 1;
    // A floating stick: thumb down anywhere on your own strip (not just the ring) and slide.
    // Your strip is turned round if you sit across the table; the push still reads in screen directions.
    floatStick({ zone: c, base: pad, knob, flip, onMove: (v) => { sticks[i] = v; } });
    // Left-handed? Swap this player's pad and Fire sides (remembered per seat on this device).
    const key = `sk.mhSwap${i}`;
    try { c.classList.toggle('swap', localStorage.getItem(key) === '1'); } catch { /* private mode */ }
    c.querySelector('.ska-swap').addEventListener('click', () => { const on = !c.classList.contains('swap'); c.classList.toggle('swap', on); try { localStorage.setItem(key, on ? '1' : '0'); } catch { /* private mode */ } });
    const fb = c.querySelector('.ska-fire');
    fb.addEventListener('pointerdown', (e) => { e.preventDefault(); fb.classList.add('on'); buzz(); fireFor(i); });
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) fb.addEventListener(ev, () => fb.classList.remove('on'));
  });
  const onKey = (e) => {
    if (!box.isConnected) return;
    const k = e.key.toLowerCase();
    const who = KEYS.findIndex((m, i) => i < humans.length && (Object.values(m).flat().includes(k)));
    if (who < 0) return;
    e.preventDefault();
    if (e.type === 'keydown') { if (KEYS[who].fire.includes(k)) { if (!e.repeat) fireFor(who); } else keys.add(k); }
    else keys.delete(k);
  };
  addEventListener('keydown', onKey); addEventListener('keyup', onKey);
  function fireFor(i) { const t = w.tanks[i]; if (t) MH.fire(w, t); }
  const padWas = humans.map(() => false);
  function inputFor(i) {
    let [x, y] = sticks[i];
    // Controller i steers player i (left stick or d-pad; A, a shoulder or a trigger for the button).
    const gp = readPad(i);
    if (gp) { x += gp.x; y += gp.y; if (gp.act && !padWas[i]) fireFor(i); padWas[i] = gp.act; }
    const m = KEYS[i];
    if (m) { if (keys.has(m.left)) x -= 1; if (keys.has(m.right)) x += 1; if (keys.has(m.up)) y -= 1; if (keys.has(m.down)) y += 1; }
    const d = Math.hypot(x, y);
    return d > 1 ? [x / d, y / d] : [x, y];
  }

  let last = 0, lastFx = 0, parts = [], done = false, raf = 0, lastShot = 0, lastPh = null, lastCount = 0;
  const juice = makeJuice({ sfx, reduce, shared: true, bits: false }); // sound and shake; this screen draws its own bits
  const trails = new Map();
  function frame(now) {
    raf = 0;
    if (!box.isConnected) { removeEventListener('keydown', onKey); removeEventListener('keyup', onKey); return; }
    fit();
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now;
    if (w.phase === 'play') humans.forEach((_, i) => { const t = w.tanks[i]; if (t.alive) { const [ix, iy] = inputFor(i); drive(w.maze, t, ix, iy, dt, MH.driveOpts(w, t)); } });
    MH.step(w, dt);
    for (const f of w.fx) if (f.n > lastFx) { lastFx = f.n; burst(f); juice.burst([f.n, f.k, f.x, f.y, f.c], now); }
    for (const sh of w.shots) if (sh.n > lastShot) { lastShot = sh.n; juice.play('pew', 60); }
    if (w.phase === 'count') { const n = w.clock < 0 ? 0 : Math.max(1, Math.ceil(3 - w.clock)); if (n !== lastCount) { lastCount = n; if (n) juice.count(n); } }
    else { lastCount = 0; if (w.phase === 'play' && lastPh === 'count') juice.count(0); if (w.phase === 'end' && lastPh === 'play') juice.play('cheer', 1500); }
    lastPh = w.phase;
    paint(now, dt);
    hud();
    if (w.over && !done) { done = true; setTimeout(finish, 600); }
    raf = requestAnimationFrame(frame);
  }
  function burst(f) {
    if (f.k === 'shift') { parts.push({ flash: true, life: 0.35 }); return; }
    parts.push({ ring: true, x: f.x, y: f.y, r: 4, c: f.k === 'boom' ? '#f0a15b' : f.c, life: 0.45 });
    if (f.k !== 'boom' || reduce()) return;
    for (let j = 0; j < 18; j++) { const a = Math.random() * 7, v = 60 + Math.random() * 140; parts.push({ x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: j % 3 ? f.c : '#f0a15b', life: 0.5 + Math.random() * 0.4, r: 3 + Math.random() * 3 }); }
  }
  function paint(now, dt) {
    const b = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(b.width * d) || cv.height !== Math.round(b.height * d)) { cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d); }
    const W = w.cols * CELL, H = w.rows * CELL, s = Math.min(b.width / W, b.height / H);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(d * s, 0, 0, d * s, d * (b.width - W * s) / 2, d * (b.height - H * s) / 2);
    const [jx, jy] = juice.offset(now);
    if (jx || jy) ctx.translate(jx, jy);
    const calm = reduce();
    const shots = w.shots.map((x) => {
      const q = { x: x.x, y: x.y, life: x.life };
      if (!calm) { const tr = trails.get(x.n) || []; tr.push([x.x, x.y]); if (tr.length > 6) tr.shift(); trails.set(x.n, tr); q.trail = tr; }
      return q;
    });
    for (const n of trails.keys()) if (!w.shots.some((x) => x.n === n)) trails.delete(n);
    for (const p of parts) { p.life -= dt; if (p.ring) p.r += 160 * dt; else if (!p.flash) { p.x += p.vx * dt; p.y += p.vy * dt; } }
    parts = parts.filter((p) => p.life > 0);
    MH.drawScene(ctx, {
      cols: w.cols, rows: w.rows, maze: w.maze, level: MH.levelOf(w).id, time: now / 1000, shots, parts: parts.filter((p) => !p.flash),
      picks: w.picks, tanks: w.tanks.map((t, i) => ({ ...t, colour: MH.colourOf(w, t), ring: i < humans.length && w.phase === 'count' ? '#ffffff' : null })),
    }, -1, calm);
    const fl = parts.find((p) => p.flash);
    if (fl) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(191,176,227,${fl.life})`; ctx.fillRect(0, 0, cv.width, cv.height); }
  }
  let hudKey = '';
  function hud() {
    box.querySelectorAll('.ska-ctl').forEach((c) => { const i = Number(c.dataset.p), b = c.querySelector('b'), v = String(w.points[`p${i}`]); if (b.textContent !== v) b.textContent = v; c.classList.toggle('out', !w.tanks[i].alive); });
    let m = '';
    if (w.phase === 'count') m = `<div class="ska-count">${w.clock < 0 ? '' : Math.max(1, Math.ceil(3 - w.clock))}</div><div class="ska-tip">${esc(line())}</div>`;
    else if (w.phase === 'end' && w.banner) m = `<div class="ska-banner">${esc(w.banner)}</div>`;
    if (m !== hudKey) { hudKey = m; mid.innerHTML = m; }
  }
  function line() {
    if (w.mode === 'hunt') return `Level ${w.level} of ${MH.HUNT_LEVELS} · ${w.tries} ${w.tries === 1 ? 'try' : 'tries'} left`;
    return `Round ${w.round} · ${MH.LEVELS[(w.round - 1) % MH.LEVELS.length].name} · first to ${w.opts.target}`;
  }
  function finish() {
    if (raf) cancelAnimationFrame(raf);
    removeEventListener('keydown', onKey); removeEventListener('keyup', onKey);
    const ids = humans.map((_, i) => `p${i}`);
    const win = (w.winners || []).filter((id) => ids.includes(id)).map((id) => ids.indexOf(id));
    o.onDone?.({ points: ids.map((id) => w.points[id]), hits: ids.map((id) => w.hits[id]), lasts: ids.map((id) => w.lasts[id]), winners: win, botWon: !win.length, round: w.round, level: w.level, tries: w.tries, mode: w.mode });
  }
  raf = requestAnimationFrame(frame);
  return { stop() { done = true; if (raf) cancelAnimationFrame(raf); box.remove(); } };
}
const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

window.MazeHunters = { play };

return {  };
})();
})();
