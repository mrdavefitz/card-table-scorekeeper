/*
  Zombie Escape, Gem Heist, Yeti Tag and Flag Raid for the scorekeeper's "Play on this phone": GENERATED from House Rules
  (public/arena/*.js and scripts/scorekeeper-chase/) by house-rules/scripts/scorekeeper-chase/build.mjs.
  Edit those, then rebuild. Exposes window.MazeChase = { play }.
*/
(function () {
'use strict';
if (!document.getElementById('sk-chase-css')) { const st = document.createElement('style'); st.id = 'sk-chase-css'; st.textContent = ".sk-arena{display:flex;flex-direction:column;gap:8px;flex:1;height:min(86vh,900px);height:min(86dvh,900px);min-height:420px;background:#22283a;color:#f4f4f1;border-radius:16px;padding:8px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:-apple-system,\"Segoe UI\",Inter,Roboto,sans-serif}\n.sk-arena .ska-row{display:flex;justify-content:space-between;gap:16px}\n.sk-arena .ska-row:empty{display:none}\n.sk-arena .ska-box{position:relative;flex:1;min-height:0;touch-action:none}\n.sk-arena canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}\n.sk-arena .ska-ctl{display:flex;align-items:center;gap:16px;touch-action:none}\n.sk-arena .ska-ctl.flip{transform:rotate(180deg)}\n.sk-arena .ska-ctl.swap{flex-direction:row-reverse}\n.sk-arena .ska-swap{margin-top:4px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(244,244,241,.12);color:#f4f4f1;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.sk-arena .ska-swap:active{transform:scale(.97)}\n.sk-arena .ska-row .ska-ctl:only-child{margin:0 auto}\n.sk-arena .ska-pad{width:96px;height:96px;border-radius:50%;background:rgba(244,244,241,.12);position:relative;flex:none;touch-action:none;box-shadow:inset 0 0 0 3px var(--c)}\n.sk-arena .ska-pad span{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px;border-radius:50%;background:var(--c)}\n.sk-arena .ska-name{display:flex;flex-direction:column;align-items:center;font-weight:600;font-size:15px;max-width:96px;overflow-wrap:anywhere;text-align:center}\n.sk-arena .ska-name b{font:500 20px ui-monospace,\"SF Mono\",Menlo,monospace;font-variant-numeric:tabular-nums}\n.sk-arena .ska-ctl.out .ska-name{opacity:.45}\n.sk-arena .ska-fire{width:88px;height:88px;border-radius:50%;border:0;background:#e8735f;color:#17181a;font-weight:700;font-size:18px;flex:none;cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),inset 0 -3px 0 rgba(0,0,0,.3),0 1px 2px rgba(0,0,0,.25),0 8px 20px -8px rgba(232,115,95,.55);transition:transform 160ms cubic-bezier(0.23,1,0.32,1)}\n.sk-arena .ska-fire.on{transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(0,0,0,.4)}\n.sk-arena .ska-mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;pointer-events:none;text-align:center;padding:16px}\n.sk-arena .ska-count{font:300 88px/1 -apple-system,\"Segoe UI\",Inter,sans-serif;font-variant-numeric:tabular-nums}\n.sk-arena .ska-tip,.sk-arena .ska-banner{background:rgba(23,24,26,.82);border-radius:999px;padding:8px 16px;font-weight:600;font-size:15px;max-width:90%;overflow-wrap:break-word}\n.sk-arena .ska-banner{font-size:20px;padding:12px 24px}\n@media (max-width:520px){.sk-arena .ska-pad{width:80px;height:80px}.sk-arena .ska-pad span{width:36px;height:36px;margin:-18px}.sk-arena .ska-fire{width:72px;height:72px;font-size:16px}.sk-arena .ska-ctl{gap:8px}}\n@media (prefers-reduced-motion: reduce){.sk-arena .ska-fire{transition:none}}\n.sk-arena .ska-pad{transition:transform 200ms cubic-bezier(0.23,1,0.32,1)}\n.sk-arena .ska-pad span{transition:transform 160ms cubic-bezier(0.23,1,0.32,1)}\n.sk-arena .ska-pad.held,.sk-arena .ska-pad.held span{transition:none}\n.sk-arena .ska-ctl{-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\n@media (prefers-reduced-motion: reduce){.sk-arena .ska-pad,.sk-arena .ska-pad span{transition:none}}\n.sk-arena .ska-row .ska-ctl{flex:1 1 0;max-width:440px;justify-content:space-between}\n.sk-arena .ska-pad{z-index:1}\n.sk-arena .ska-fire{position:relative;z-index:2}\n.sk-arena .ska-ctl:has(.ska-pad.held) .ska-name{opacity:.3}\n.sk-arena .ska-ctl:has(.ska-pad.held) .ska-swap{pointer-events:none}\n.sk-chase .ska-say{font-weight:600;font-size:14px;text-align:center;min-height:20px;color:#f4f4f1;overflow-wrap:anywhere}\n.sk-chase .ska-fire{font-size:16px}\n"; document.head.appendChild(st); }
// ---- public/arena/stick.js
const __m1 = (() => {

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

// ---- public/arena/core.js
const __m5 = (() => {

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
  if (x < rad || y < rad || x > m.cols * CELL - rad || y > m.rows * CELL - rad) return true;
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

return { CELL, WALL, seeded, rnd, angDiff, r1, makeMaze, wallRects, hitWall, cellOf, centre, canPass, findPath, drive, walk, guide, flyShot, traceShot };
})();

// ---- public/arena/chase.js
const __m4 = (() => {
const { CELL: cCELL, makeMaze, hitWall: cHitWall, drive, walk, findPath: cFindPath, canPass, cellOf: cCellOf, centre: cCentre, rnd: cRnd, angDiff: cAngDiff, r1: cR1 } = __m5;
// Maze chase games: Zombie Escape, Gem Heist, Yeti Tag and Flag Raid. They share the maze arena
// (core.js) with Maze Hunters and add people on foot, computer-run chasers, pickups and one big
// action button. This file is the part all four share: rounds and countdowns, people moving,
// bots finding their way, snapshots for the phones and the checks on a phone's own moves.
// Each game's own rules and drawing live in its own file and plug in here (see GAME HOOKS).
// Runs on the server (the one true world) and on the phones (drawing and your own move).

const R = 13; // a person's radius
const SPEEDS = { gentle: 0.8, normal: 1, fast: 1.2 };
const COUNT = 3, END = 3;
const SEAT_COLOURS = ['#9dbbe8', '#f2cf6b', '#86c9bb', '#bfb0e3', '#e6b3c8', '#b5cf9a'];
const TURN = 16, GRIP = 16;
// Handed on so each game needs only this file.
const CELL = cCELL;
const cellOf = cCellOf;
const centre = cCentre;
const rnd = cRnd;
const angDiff = cAngDiff;
const r1 = cR1;
const hitWall = cHitWall;
const findPath = cFindPath;
const passable = canPass;

/*
 GAME HOOKS (each game module exports these):
   id, name, cols, rows, open    maze size and how many walls get knocked out
   defaults                      extra option defaults
   setup(w)                      build a round: w.ac (actors), w.it (items), w.ex (round data)
   tick(w, dt)                   everything that happens in a step while playing; return true if scores changed
   action(w, a)                  the big button for actor a (blast, decoy, dash)
   speed(w, a)                   how fast actor a moves (units a second)
   bot(w, a, dt)                 a computer-run actor's stick [ix, iy]; may call action(w, a)
   pack(a)                       [flags, value] for the snapshot (game-defined)
   extra(w)                      small per-snapshot data for the HUD (timer, key found ...)
   draw(c, sc)                   draw the whole scene (see scene in chase-view.js)
   hud(sc)                       { chips: [[colour, label, value, mine?]], btn: { label, n, max, dim, sub } }
   over(w)?                      is the game over after this round? (default: after opts.rounds rounds)
   finish(w)?                    when the game is over: set w.winners (default: most points)
   kit?                          true for the action games on kit.js: snapshot flag 1 always means "can't move now"
   unpack(f, v, n)?              actor fields speed() needs, read back from a snapshot row (your own phone moves you)
   button(a)?, line(w)?, want?   scorekeeper: the button's word for actor a, the line under the maze, seats to fill with bots
*/

/** players: [{ id, name, bot }] (bot = 'easy' | 'medium' | 'hard' or null). */
function create(G, players, options = {}, seed = 1) {
  const opts = { speed: SPEEDS[options.speed] ? options.speed : 'normal', rounds: [1, 2, 3, 4, 5, 6, 8].includes(Number(options.rounds)) ? Number(options.rounds) : G.rounds || 3, ...G.defaults };
  for (const k of Object.keys(G.defaults || {})) if (options[k] != null && G.choices?.[k]?.includes(options[k])) opts[k] = options[k];
  const w = {
    game: G.id, opts, people: players.map((p, i) => ({ id: p.id, name: p.name, bot: p.bot || null, seat: i })),
    cols: G.cols, rows: G.rows, maze: null, rs: seed | 0, phase: 'count', clock: 0, time: 0, round: 1,
    ac: [], it: [], sh: [], fx: [], fxN: 0, itN: 0, shN: 0, ex: {}, toast: null, banner: null, over: false, winners: null,
    points: Object.fromEntries(players.map((p) => [p.id, 0])),
  };
  newRound(G, w);
  return w;
}

function newRound(G, w) {
  w.maze = makeMaze(w.cols, w.rows, G.open, (w.rs ^ (w.round * 7919)) | 0);
  w.maze.ver = w.round;
  w.ac = []; w.it = []; w.sh = []; w.ex = {}; w.banner = null; w.phase = 'count'; w.clock = 0;
  G.setup(w);
}

/** A person (or helper) actor at a cell. */
function person(w, p, cell, more = {}) {
  const [x, y] = centre(...cell);
  return { id: p.id, kind: 'p', seat: p.seat, bot: p.bot, col: SEAT_COLOURS[p.seat % 6], x, y, a: -Math.PI / 2, vx: 0, vy: 0, alive: 1, fix: 0, mt: 0, cd: 0, ...more };
}
const isPerson = (w, a) => w.people.some((p) => p.id === a.id);
const personOf = (w, id) => w.people.find((p) => p.id === id);
// First name only, but a seat name like "Player 2" stays whole so two seats never read the same.
const nameOf = (w, a) => { const n = personOf(w, a.id)?.name || ''; return (/^\S+ \d+$/.test(n) ? n : n.split(' ')[0]) || a.name || ''; };
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function fx(w, k, x, y, c) { w.fx.push({ n: ++w.fxN, k, x: r1(x), y: r1(y), c, at: w.time }); }
function say(w, text) { w.toast = { n: (w.toast?.n || 0) + 1, text, at: w.time }; }
function addPoints(w, id, n) { if (id in w.points) w.points[id] += n; }

/** Free cells by maze distance from a cell. */
function bfs(m, from, limit = 1e9) {
  const k = (c, y) => c * 1000 + y, d = new Map([[k(...from), 0]]), q = [from];
  for (let i = 0; i < q.length; i++) {
    const [c, y] = q[i], n = d.get(k(c, y));
    if (n >= limit) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = c + dx, b = y + dy;
      if (!canPass(m, c, y, dx, dy) || d.has(k(a, b))) continue;
      d.set(k(a, b), n + 1); q.push([a, b]);
    }
  }
  return d; // key c*1000+y → steps
}
const ck = (c, y) => c * 1000 + y;
const fromKey = (k) => [Math.floor(k / 1000), k % 1000];

/** Can you see from a to b without a wall in the way? */
function sees(m, ax, ay, bx, by) {
  const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / 10);
  for (let i = 1; i < n; i++) if (hitWall(m, ax + ((bx - ax) * i) / n, ay + ((by - ay) * i) / n, 2)) return false;
  return true;
}

/** A stick that walks actor a along the maze toward (tx, ty), keeping to the middle of the lanes. */
function seek(w, a, tx, ty, dt) {
  const m = w.maze, here = cellOf(m, a.x, a.y), tc = cellOf(m, tx, ty);
  a.pt = (a.pt || 0) - dt;
  if (here[0] === tc[0] && here[1] === tc[1]) { const dx = tx - a.x, dy = ty - a.y, d = Math.hypot(dx, dy); return d < 4 ? [0, 0] : [dx / d, dy / d]; }
  const key = ck(...tc);
  if (a.pt <= 0 || !a.path || a.ptc !== key) { a.pt = 0.4; a.ptc = key; a.path = findPath(m, here, tc); }
  let i = a.path.findIndex((p) => p[0] === here[0] && p[1] === here[1]);
  if (i < 0 || i >= a.path.length - 1) { a.path = findPath(m, here, tc); i = 0; if (a.path.length < 2) return [0, 0]; }
  const n = a.path[i + 1], dx = n[0] - here[0], dy = n[1] - here[1], [cx, cy] = centre(...here);
  const k = (v) => Math.max(-1, Math.min(1, v / 14));
  return dx ? [dx, k(cy - a.y)] : [k(cx - a.x), dy];
}
/** Run to the nearby cell farthest (by maze steps) from a threat. */
function flee(w, a, th, dt) {
  a.ft = (a.ft || 0) - dt;
  if (a.ft <= 0 || !a.fg) {
    a.ft = 0.5;
    const dT = bfs(w.maze, cellOf(w.maze, th.x, th.y)), dS = bfs(w.maze, cellOf(w.maze, a.x, a.y), 4);
    let best = null, bs = -1e9;
    for (const [k, ds] of dS) { const sc = (dT.get(k) ?? 0) * 2 - ds * 0.4; if (sc > bs) { bs = sc; best = k; } }
    a.fg = centre(...fromKey(best));
  }
  return seek(w, a, a.fg[0], a.fg[1], dt);
}
function wander(w, a, dt) {
  if (!a.wt || Math.hypot(a.wt[0] - a.x, a.wt[1] - a.y) < 10 || (a.wtT -= dt) < 0) {
    a.wt = centre(Math.floor(rnd(w) * w.cols), Math.floor(rnd(w) * w.rows)); a.wtT = 8;
  }
  return seek(w, a, a.wt[0], a.wt[1], dt);
}
/** Cells (as [c, y]) whose maze distance from `from` is between lo and hi, not in `used`. */
function cellsBetween(w, from, lo, hi, used = new Set()) {
  const d = bfs(w.maze, from), out = [];
  for (const [k, n] of d) if (n >= lo && n <= hi && !used.has(k)) out.push(fromKey(k));
  out.sort((p, q) => ck(...p) - ck(...q));
  return out;
}
function takeCell(w, from, lo, hi, used) {
  let opts2 = cellsBetween(w, from, lo, hi, used);
  if (!opts2.length) opts2 = cellsBetween(w, from, 1, 1e9, used);
  const p = opts2[Math.floor(rnd(w) * opts2.length)] || [0, 0];
  used.add(ck(...p));
  return p;
}
const maxSteps = (w, from) => Math.max(...bfs(w.maze, from).values());

/** Move an actor with a stick for dt seconds. */
function move(G, w, a, ix, iy, dt) {
  drive(w.maze, a, ix, iy, dt, driveOpts(G, w, a));
}
/** Move a person steered by a real player (a stick, keys or a tap): on-foot walking with corridor help. */
function steer(G, w, a, ix, iy, dt) {
  walk(w.maze, a, ix, iy, dt, { speed: G.speed(w, a), rad: WALL_R });
}
/** People touch walls a little inside their drawn size, so lanes feel roomy. */
const WALL_R = R - 2;
const driveOpts = (G, w, a) => ({ speed: G.speed(w, a), turn: TURN, grip: GRIP, rad: WALL_R });

/** One step of the world. Returns true when the scoreboard or round changed. */
function step(G, w, dt) {
  if (w.over) return false;
  dt = Math.min(dt, 0.1);
  w.time += dt;
  w.fx = w.fx.filter((f) => w.time - f.at < 1.5);
  if (w.phase === 'count') {
    w.clock += dt;
    if (w.clock >= COUNT) { w.phase = 'play'; w.clock = 0; return true; }
    return false;
  }
  if (w.phase === 'end') {
    w.clock += dt;
    if (w.clock < END) return false;
    if (G.over ? G.over(w) : w.round >= w.opts.rounds) {
      w.over = true;
      if (G.finish) G.finish(w);
      else { const top = Math.max(...Object.values(w.points)); w.winners = w.people.filter((p) => w.points[p.id] === top).map((p) => p.id); }
      return true;
    }
    w.round++;
    newRound(G, w);
    return true;
  }
  w.clock += dt;
  const before = JSON.stringify(w.points);
  for (const a of w.ac) {
    a.cd = Math.max(0, (a.cd || 0) - dt);
    if (!a.alive || a.phys) continue; // a.phys: a thing the game moves itself (a puck, a sheep, a cart)
    // Bots and the game's own creatures move here; people move from their phones (moveTo).
    if (!isPerson(w, a) || a.bot) {
      const [ix, iy] = G.bot(w, a, dt);
      move(G, w, a, ix, iy, dt);
    }
  }
  const changed = G.tick(w, dt);
  if (w.banner && w.phase === 'play') { w.phase = 'end'; w.clock = 0; return true; }
  return changed || JSON.stringify(w.points) !== before;
}
/** End the round with a banner line. */
function endRound(w, banner) { if (w.phase === 'play' && !w.banner) w.banner = banner; }

/** A phone reports where its own person is; the server takes it only if it could have walked there. */
function moveTo(G, w, a, x, y, ang, ix = 0, iy = 0) {
  if (!a || !a.alive || w.phase !== 'play' || a.frozen || a.jail > 0) return false;
  if (![x, y, ang].every(Number.isFinite)) return false;
  a.a = angDiff(ang); a.in = [Math.max(-1, Math.min(1, +ix || 0)), Math.max(-1, Math.min(1, +iy || 0))];
  a.moving = a.in[0] || a.in[1] ? 1 : 0;
  const since = Math.max(0.05, w.time - (a.mt || 0));
  const far = Math.hypot(x - a.x, y - a.y), allowed = G.speed(w, a) * 1.35 * since + 24;
  if (far > allowed || hitWall(w.maze, x, y, WALL_R - 2)) { a.fix = (a.fix || 0) + 1; return false; }
  a.x = x; a.y = y; a.mt = w.time;
  return true;
}

function snap(G, w) {
  return {
    ph: w.phase, ck: r1(w.clock), tm: r1(w.time), rd: w.round, mv: w.maze.ver,
    ac: w.ac.map((a) => [r1(a.x), r1(a.y), Math.round(a.a * 100) / 100, a.fix || 0, a.kind, a.col, a.alive ? 1 : 0, ...G.pack(a)]),
    it: w.it.map((i) => [i.n, i.k, r1(i.x), r1(i.y)]),
    sh: w.sh.map((s) => [s.n, r1(s.x), r1(s.y)]),
    fx: w.fx.map((f) => [f.n, f.k, f.x, f.y, f.c]),
    ts: w.toast && w.time - w.toast.at < 2.4 ? [w.toast.n, w.toast.text] : null,
    bn: w.phase === 'end' ? w.banner : null,
    x: G.extra(w),
  };
}
/** What the phones need once a round: the maze and who's who. */
function board(G, w) {
  return {
    game: G.id, opts: w.opts, cols: w.cols, rows: w.rows, round: w.round, rounds: w.opts.rounds,
    maze: { cols: w.cols, rows: w.rows, V: w.maze.V, H: w.maze.H, ver: w.maze.ver },
    people: w.people.map((p) => ({ id: p.id, name: p.name, seat: p.seat, col: SEAT_COLOURS[p.seat % 6] })),
    ex: G.board ? G.board(w) : {},
  };
}

// ------------------------------------------------------------------ drawing helpers
function rr(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); c.fill(); }
function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function shade(hex, k) {
  const n = parseInt(String(hex).slice(1), 16), f = (v) => Math.round(Math.max(0, Math.min(255, v * k)));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
function mix(a, b, t) {
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)], A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
/** Floor, checker and walls; `under` draws things that go beneath the walls. */
function drawMaze(c, sc, floor, wall, checker = 'rgba(0,0,0,.05)', under) {
  const m = sc.b.maze, W = m.cols * CELL, H = m.rows * CELL;
  c.fillStyle = floor; c.fillRect(-CELL, -CELL, W + 2 * CELL, H + 2 * CELL);
  c.fillStyle = checker;
  for (let y = 0; y < m.rows; y++) for (let x = 0; x < m.cols; x++) if ((x + y) % 2) c.fillRect(x * CELL, y * CELL, CELL, CELL);
  under?.(c);
  const walls = [];
  for (let y = 0; y < m.rows; y++) for (let x = 0; x <= m.cols; x++) if (m.V[y][x]) walls.push([x * CELL - 4, y * CELL - 4, 8, CELL + 8]);
  for (let y = 0; y <= m.rows; y++) for (let x = 0; x < m.cols; x++) if (m.H[y][x]) walls.push([x * CELL - 4, y * CELL - 4, CELL + 8, 8]);
  c.fillStyle = 'rgba(0,0,0,.18)'; for (const [a, b, w, h] of walls) rr(c, a + 3, b + 4, w, h, 4);
  c.fillStyle = wall; for (const [a, b, w, h] of walls) rr(c, a, b, w, h, 4);
}
/** A round person with eyes that look where they're going. o: { you, gun, calm } */
function drawPerson(c, p, time, o = {}) {
  c.save(); c.translate(p.x, p.y);
  c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(2, 4, R + 1, R - 2, 0, 0, 7); c.fill();
  if (p.moving && !o.calm) c.translate(0, -Math.abs(Math.sin(time * 14)) * 2);
  c.fillStyle = shade(p.col, 0.62); circ(c, 0, 0, R); c.fillStyle = p.col; circ(c, 0, -1, R - 2.5);
  const ca = Math.cos(p.a), sa = Math.sin(p.a);
  if (o.gun) { c.save(); c.rotate(p.a); c.fillStyle = '#3b3f46'; rr(c, 6, 5, 15, 6, 2); c.fillStyle = '#86c9bb'; rr(c, 17, 6, 5, 4, 1); c.restore(); }
  for (const s of [-1, 1]) {
    const ex = ca * 4 - sa * 4 * s, ey = sa * 4 + ca * 4 * s - 2;
    c.fillStyle = '#fff'; circ(c, ex, ey, 3.4); c.fillStyle = '#17181a'; circ(c, ex + ca * 1.4, ey + sa * 1.4, 1.7);
  }
  if (o.you) { c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, R + 4, 0, 7); c.stroke(); c.fillStyle = '#e255b4'; c.beginPath(); c.moveTo(-5, -R - 13); c.lineTo(5, -R - 13); c.lineTo(0, -R - 6); c.fill(); }
  c.restore();
}
function drawFx(c, parts) {
  for (const f of parts) {
    c.globalAlpha = Math.max(0, Math.min(1, f.life * 2.5));
    if (f.ring) { c.strokeStyle = f.c; c.lineWidth = 4; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.stroke(); }
    else { c.fillStyle = f.c; circ(c, f.x, f.y, f.r); }
  }
  c.globalAlpha = 1;
}

return { R, SPEEDS, COUNT, SEAT_COLOURS, CELL, cellOf, centre, rnd, angDiff, r1, hitWall, findPath, passable, create, person, isPerson, personOf, nameOf, dist, fx, say, addPoints, bfs, ck, fromKey, sees, seek, flee, wander, cellsBetween, takeCell, maxSteps, move, steer, WALL_R, driveOpts, step, endRound, moveTo, snap, board, rr, circ, shade, mix, drawMaze, drawPerson, drawFx };
})();

// ---- public/arena/kit.js
const __m6 = (() => {
const C = __m4;
// The action games' shared kit (December 2026): the small things twenty arcade games would each
// write again on top of the maze chase rules (chase.js). Dash and its recharge, a short "dizzy"
// spell with a shove, teams with a helper bot, a round clock, bot habits by level, and a few
// drawing pieces. Each game's own rules and drawing still live in its own file.
// Rules every kit game follows: nobody is ever out for the round (a dizzy spell or a trip back to
// the start, then you play on), the people are the first actors in seat order, and snapshot flag 1
// always means "can't move right now" so every phone knows without asking which game it is.

const CELL = C.CELL;
const R = C.R;
const RUN = 116;
const TEAM = [{ name: 'Blue', col: '#7ea4d8', ground: 'rgba(157,187,232,.25)' }, { name: 'Gold', col: '#e9b949', ground: 'rgba(242,207,107,.22)' }];
const SHADES = [['#9dbbe8', '#7ea4d8', '#bcd2f0'], ['#f2cf6b', '#e0b94a', '#f6dd96']];
const INK = '#17181a';

const pace = (w) => C.SPEEDS[w.opts.speed] || 1;
/** Walking speed with a dash on top. */
const run = (w, a, base = RUN) => base * (a.dash > 0 ? 1.8 : 1) * pace(w);
/** The usual button: a short burst of speed that recharges. */
function dash(a, cd = 3) { if (a.cd > 0 || a.frozen) return false; a.dash = 0.45; a.cd = cd; return true; }
/** Seconds left in the round (whole seconds, for the HUD). */
const left = (w, max) => Math.max(0, Math.ceil(max - (w.phase === 'play' ? w.clock : 0)));

/** Every step: run down dashes, safe moments and dizzy spells, and slide anyone who was shoved. */
function cool(w, dt) {
  for (const a of w.ac) {
    a.dash = Math.max(0, (a.dash || 0) - dt);
    a.imm = Math.max(0, (a.imm || 0) - dt);
    if (a.stun > 0) {
      a.stun = Math.max(0, a.stun - dt);
      if (a.kx || a.ky) {
        const nx = a.x + a.kx * dt, ny = a.y + a.ky * dt;
        if (!C.hitWall(w.maze, nx, a.y, C.WALL_R)) a.x = nx; else a.kx = -a.kx * 0.4;
        if (!C.hitWall(w.maze, a.x, ny, C.WALL_R)) a.y = ny; else a.ky = -a.ky * 0.4;
        const k = Math.max(0, 1 - 3.5 * dt); a.kx *= k; a.ky *= k;
      }
      if (!a.stun) { a.kx = a.ky = 0; a.vx = a.vy = 0; a.fix = (a.fix || 0) + 1; a.path = null; }
    }
    a.frozen = a.stun > 0 || a.ice ? 1 : 0;
  }
}
/** Dizzy for t seconds; with a shove (units a second) you slide while it lasts. */
function daze(a, t, kx = 0, ky = 0) { a.stun = Math.max(a.stun || 0, t); a.kx = kx; a.ky = ky; a.frozen = 1; a.dash = 0; a.vx = a.vy = 0; }
/** Put someone at a point, safe for a moment. */
function placeAt(w, a, x, y, imm = 1.5) {
  a.x = x; a.y = y; a.vx = a.vy = 0; a.kx = a.ky = 0; a.stun = 0; a.frozen = a.ice ? 1 : 0; a.imm = imm; a.fix = (a.fix || 0) + 1; a.path = null; a.fg = null; a.wt = null;
}
/** Put someone at a cell, safe for a moment. */
const place = (w, a, cell, imm = 1.5) => placeAt(w, a, ...C.centre(...cell), imm);
/** The snapshot flags every kit game shares: 1 can't move, 2 dashing, 4 safe for a moment, 64 moving, 128 Gold team. Games add 8, 16, 32. */
const flags = (a, more = 0) => (a.frozen ? 1 : 0) | (a.dash > 0 ? 2 : 0) | (a.imm > 0 ? 4 : 0) | (a.moving ? 64 : 0) | (a.team ? 128 : 0) | more;
const pack = (a, v = 0, more = 0) => [flags(a, more), v, Math.ceil(a.cd || 0)];

/** People in seat order at the cells cells(i) gives. */
function everyone(w, cells, more = () => ({})) {
  w.people.forEach((p, i) => w.ac.push(C.person(w, p, cells(i), { dash: 0, imm: 0, stun: 0, frozen: 0, ...more(p, i) })));
}
/** Two teams by seat (even seats Blue at the bottom, odd seats Gold at the top); a helper bot evens an odd table and scores nothing. */
function teams(w, cells, more = () => ({})) {
  const sizes = [0, 0];
  const add = (p) => {
    const team = p.seat % 2, k = sizes[team]++;
    const cell = cells(team, k);
    w.ac.push(C.person(w, p, cell, { team, col: SHADES[team][k % 3], home: cell, a: team ? Math.PI / 2 : -Math.PI / 2, dash: 0, imm: 0, stun: 0, frozen: 0, ...(p.id === 'helper' ? { name: 'Helper' } : {}), ...more(team, k) }));
  };
  w.people.forEach(add);
  if (sizes[0] !== sizes[1]) add({ id: 'helper', seat: sizes[0] < sizes[1] ? 6 : 7, bot: 'medium', name: 'Helper' });
  w.tw = w.tw || [0, 0];
}
/** Start cells for a team: a row along its own end. */
const endRow = (w, team, k) => { const c = [3, 2, 4, 1, 5, 0, 6][k % 7] % w.cols; return [c, team === 0 ? w.rows - 1 : 0]; };
/** Winners of a team game: the team with more team points (a tie: everyone). */
function teamFinish(w) {
  const t = w.tw[0] > w.tw[1] ? 0 : w.tw[1] > w.tw[0] ? 1 : -1;
  w.winners = t < 0 ? w.people.map((p) => p.id) : w.people.filter((p) => p.seat % 2 === t).map((p) => p.id);
}
const mates = (w, a) => w.ac.filter((q) => q.team === a.team && q !== a && q.kind === a.kind);
const foes = (w, a) => w.ac.filter((q) => q.team != null && q.team !== a.team);
const players = (w) => w.ac.filter((a) => a.team != null || C.isPerson(w, a));
const nearest = (a, list) => { let best = null, bd = 1e9; for (const q of list) { const d = C.dist(a, q); if (q !== a && d < bd) { bd = d; best = q; } } return best; };

/** Bots by level: now and then an easy bot dawdles (wanders) instead of doing the smart thing. */
function dawdle(w, a, dt) {
  a.dwT = (a.dwT || 0) - dt;
  if (a.dwT <= 0) { a.dwT = 1.6 + C.rnd(w); a.dw = C.rnd(w) < ({ easy: 0.4, medium: 0.15, hard: 0 }[a.bot] ?? 0.15) ? 1 : 0; }
  return a.dw === 1;
}
/** A stick straight at a point (for open floors with no walls in the way). */
function toward(a, x, y, stop = 4) { const dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy); return d < stop ? [0, 0] : [dx / d, dy / d]; }
function away(a, x, y) { const dx = a.x - x, dy = a.y - y, d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d]; }
/** A free-moving thing (a puck, a stone): move, bounce off the walls, slow by `drag` a second. */
function glide(w, o, dt, rad, drag = 1.2, bounce = 0.7) {
  const n = Math.max(1, Math.ceil((Math.hypot(o.vx, o.vy) * dt) / 5));
  let hit = 0;
  for (let j = 0; j < n; j++) {
    const st = dt / n, nx = o.x + o.vx * st, ny = o.y + o.vy * st;
    if (C.hitWall(w.maze, nx, o.y, rad)) { o.vx = -o.vx * bounce; hit++; } else o.x = nx;
    if (C.hitWall(w.maze, o.x, ny, rad)) { o.vy = -o.vy * bounce; hit++; } else o.y = ny;
  }
  const k = Math.max(0, 1 - drag * dt); o.vx *= k; o.vy *= k;
  if (Math.hypot(o.vx, o.vy) < 3) o.vx = o.vy = 0;
  return hit;
}
/** A plain item on the floor. */
function drop(w, k, x, y, more = {}) { const it = { n: ++w.itN, k, x: C.r1(x), y: C.r1(y), ...more }; w.it.push(it); return it; }
const dropAt = (w, k, cell, more) => drop(w, k, ...C.centre(...cell), more);
/** A random free cell at least `far` steps from everyone. */
function freeCell(w, far = 2, used = new Set()) {
  for (let t = 0; t < 40; t++) {
    const c = [Math.floor(C.rnd(w) * w.cols), Math.floor(C.rnd(w) * w.rows)], [x, y] = C.centre(...c);
    if (used.has(C.ck(...c))) continue;
    if (t < 30 && w.ac.some((a) => Math.hypot(a.x - x, a.y - y) < far * CELL)) continue;
    used.add(C.ck(...c));
    return c;
  }
  return [Math.floor(w.cols / 2), Math.floor(w.rows / 2)];
}

// ------------------------------------------------------------------ drawing and HUD pieces
const dashBtn = (me, label = 'Dash') => (me && me.w > 0 ? { label, dim: 1, sub: `${me.w}s` } : { label });
const timeChip = (x) => ['#e8735f', 'Time', `${x.left}s`];
function teamChips(sc) {
  const me = sc.ac[sc.me], tw = sc.s.x.tw, mine = me ? (me.f & 128 ? 1 : 0) : -1;
  return [[TEAM[0].col, 'Blue', String(tw[0]), mine === 0], [TEAM[1].col, 'Gold', String(tw[1]), mine === 1]];
}
function dashLines(c, p, r = R, col = 'rgba(23,24,26,.3)') {
  const ca = Math.cos(p.a), sa = Math.sin(p.a);
  c.strokeStyle = col; c.lineWidth = 3;
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(p.x - ca * (r + 6) - sa * 8 * s, p.y - sa * (r + 6) + ca * 8 * s); c.lineTo(p.x - ca * (r + 18) - sa * 8 * s, p.y - sa * (r + 18) + ca * 8 * s); c.stroke(); }
}
/** Everyone as round people: dizzy ones see stars, safe ones blink, dashing ones trail lines. each(p) draws a game's extras under or over. */
function people(c, sc, o = {}) {
  for (const p of sc.ac) {
    if (o.skip?.(p)) continue;
    o.under?.(p);
    if (p.f & 4 && !sc.calm && Math.floor(sc.time * 8) % 2) c.globalAlpha = 0.55;
    C.drawPerson(c, p, sc.time, { you: p.me, calm: sc.calm });
    c.globalAlpha = 1;
    if (p.f & 2 && !sc.calm) dashLines(c, p);
    if (p.f & 1 && !o.noStars) stars(c, p.x, p.y - R - 6, sc.time, sc.calm);
    o.over?.(p);
  }
}
function stars(c, x, y, time, calm) {
  c.fillStyle = '#f2cf6b';
  for (let k = 0; k < 3; k++) { const a = (calm ? 0 : time * 5) + (k * Math.PI * 2) / 3; C.circ(c, x + Math.cos(a) * 9, y + Math.sin(a) * 3, 2.6); }
}
function star(c, x, y, r, col = '#f2cf6b') {
  c.fillStyle = col; c.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  c.fill();
}
/** Coloured halves for a team game, with the dashed middle line. */
function teamGround(c, sc) {
  const W = sc.b.cols * CELL, mid = (sc.b.rows * CELL) / 2;
  c.fillStyle = TEAM[1].ground; c.fillRect(0, 0, W, mid); c.fillStyle = TEAM[0].ground; c.fillRect(0, mid, W, mid);
  c.strokeStyle = 'rgba(23,24,26,.3)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(0, mid); c.lineTo(W, mid); c.stroke(); c.setLineDash([]);
}
/** A ring that fills as a timer runs (0 to 1). */
function ring(c, x, y, r, k, col = '#e9b949', lw = 3) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.max(0, Math.min(1, k)) * Math.PI * 2); c.stroke(); }

return { CELL, R, RUN, TEAM, INK, pace, run, dash, left, cool, daze, placeAt, place, flags, pack, everyone, teams, endRow, teamFinish, mates, foes, players, nearest, dawdle, toward, away, glide, drop, dropAt, freeCell, dashBtn, timeChip, teamChips, dashLines, people, stars, star, teamGround, ring };
})();

// ---- public/arena/crown-keeper.js
const __m3 = (() => {
const C = __m4;
const K = __m6;
// Crown Keeper: keep-away in a castle maze, an original Arcade game. One crown. Whoever wears it
// scores a point every second; touch the wearer and the crown is yours. Nobody is ever out.

const { CELL, R } = K;
const ROUND = 60, EVERY = 1, CARRY = 0.9, STARTS = [[0, 10], [6, 0], [6, 10], [0, 0], [3, 10], [3, 0], [0, 5], [6, 5]];

const G = {
  id: 'crown-keeper', name: 'Crown Keeper', cols: 7, rows: 11, open: 0.5, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    K.everyone(w, (i) => STARTS[i % STARTS.length], () => ({ crown: 0 }));
    const [x, y] = C.centre(3, 5);
    w.ex = { by: null, x, y, t: 0 };
    C.say(w, 'Grab the crown and keep it!');
  },

  speed(w, a) { return K.run(w, a) * (a.crown ? CARRY : 1); },
  unpack: (f) => ({ crown: f & 8 ? 1 : 0 }),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const ex = w.ex;
    if (ex.by === a.id) {
      const th = K.nearest(a, w.ac.filter((q) => !q.frozen));
      if (th && C.dist(th, a) < CELL * 2.6) { if (a.cd <= 0 && C.dist(th, a) < CELL * 1.2) K.dash(a); return C.flee(w, a, th, dt); }
      return C.wander(w, a, dt);
    }
    if (K.dawdle(w, a, dt)) return C.wander(w, a, dt);
    if (ex.by && a.cd <= 0 && Math.hypot(ex.x - a.x, ex.y - a.y) < CELL * 1.6 && C.sees(w.maze, a.x, a.y, ex.x, ex.y)) K.dash(a);
    return C.seek(w, a, ex.x, ex.y, dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    const ex = w.ex, h = w.ac.find((a) => a.id === ex.by);
    let changed = false;
    if (!h) {
      const t = w.ac.find((a) => !a.frozen && Math.hypot(a.x - ex.x, a.y - ex.y) < R + 12);
      if (t) take(w, t, null);
    } else {
      ex.x = h.x; ex.y = h.y;
      const t = h.imm > 0 ? null : w.ac.find((a) => a !== h && !a.frozen && C.dist(a, h) < R * 2);
      if (t) take(w, t, h);
      else { ex.t += dt; if (ex.t >= EVERY) { ex.t -= EVERY; C.addPoints(w, h.id, 1); changed = true; } }
    }
    if (w.clock >= ROUND) {
      const k = w.ac.find((a) => a.id === ex.by);
      if (k) { C.addPoints(w, k.id, 2); C.endRound(w, `Time! ${C.nameOf(w, k)} keeps the crown, +2`); } else C.endRound(w, 'Time! Nobody has the crown');
      changed = true;
    }
    return changed;
  },

  pack: (a) => K.pack(a, 0, a.crown ? 8 : 0),
  extra(w) { return { left: K.left(w, ROUND), cr: [C.r1(w.ex.x), C.r1(w.ex.y), w.ex.by ? 1 : 0] }; },

  draw(c, sc) {
    C.drawMaze(c, sc, '#efe6d6', '#a9866a', 'rgba(169,134,106,.1)');
    const [x, y, held] = sc.s.x.cr;
    if (!held) { c.fillStyle = 'rgba(242,207,107,.35)'; C.circ(c, x, y, 20 + (sc.calm ? 0 : Math.sin(sc.time * 5) * 3)); drawCrown(c, x, y + 4, 1.2); }
    K.people(c, sc, { over: (p) => { if (p.f & 8) drawCrown(c, p.x, p.y - R - 2, 1); } });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], held = sc.s.x.cr[2];
    const tip = !me ? '' : me.f & 8 ? 'You have the crown! Run!' : held ? 'Touch the crown wearer to take it' : 'Grab the crown!';
    return { chips: [K.timeChip(sc.s.x)], btn: K.dashBtn(me), tip };
  },
};

function take(w, t, from) {
  const ex = w.ex;
  if (from) { from.crown = 0; K.daze(from, 0.7); }
  ex.by = t.id; ex.t = 0; t.crown = 1; t.imm = 1.5;
  C.fx(w, 'score', t.x, t.y, '#f2cf6b');
  C.say(w, from ? `${C.nameOf(w, t)} took the crown from ${C.nameOf(w, from)}!` : `${C.nameOf(w, t)} has the crown!`);
}
function drawCrown(c, x, y, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  c.fillStyle = '#c99a2e'; c.beginPath(); c.moveTo(-11, 0); c.lineTo(-12, -13); c.lineTo(-5, -6); c.lineTo(0, -15); c.lineTo(5, -6); c.lineTo(12, -13); c.lineTo(11, 0); c.fill();
  c.fillStyle = '#f2cf6b'; c.beginPath(); c.moveTo(-9, -1); c.lineTo(-10, -10); c.lineTo(-4.5, -4); c.lineTo(0, -12); c.lineTo(4.5, -4); c.lineTo(10, -10); c.lineTo(9, -1); c.fill();
  c.fillStyle = '#e8735f'; C.circ(c, 0, -4, 2.2);
  c.restore();
}
/** Pictures for the rules chart: crown, keeper, steal. */
function icon(c, kind = 'crown') {
  c.scale(1.7, 1.7);
  if (kind === 'crown') { drawCrown(c, 0, 10, 1.7); return; }
  if (kind === 'steal') { C.drawPerson(c, { x: -12, y: 4, a: 0, col: '#86c9bb' }, 0, { calm: true }); C.drawPerson(c, { x: 12, y: 4, a: 0, col: '#f2cf6b' }, 0, { calm: true }); drawCrown(c, 12, -10, 0.9); return; }
  C.drawPerson(c, { x: 0, y: 6, a: Math.PI / 2, col: '#9dbbe8' }, 0, { calm: true }); drawCrown(c, 0, -8, 1);
}


return { drawCrown, icon, default: G };
})();

// ---- public/arena/hot-sprout.js
const __m7 = (() => {
const C = __m4;
const K = __m6;
// Hot Sprout: pass-it-on in a garden maze, an original Arcade game. One player holds a ticking
// sprout. Touch someone to hand it over. When it blooms, the holder is covered in flowers for a
// moment and everyone else scores. Then a new sprout pops up. Nobody is ever out.

const { CELL, R } = K;
const ROUND = 60, FUSE_LO = 9, FUSE_HI = 15, HOLD = 1.1, BLOOM = 2;

const G = {
  id: 'hot-sprout', name: 'Hot Sprout', cols: 7, rows: 11, open: 0.55, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    const spots = C.cellsBetween(w, [3, 5], 2, 6).filter((_, i) => i % 3 === 0);
    K.everyone(w, (i) => spots[(i * 5) % spots.length] || [i % w.cols, 0], () => ({ sprout: 0 }));
    w.ex = { by: null, fuse: 0, of: 1, wait: 1 };
    C.say(w, "Don't be holding the sprout when it blooms!");
  },

  speed(w, a) { return K.run(w, a) * (a.sprout ? HOLD : 1); },
  unpack: (f) => ({ sprout: f & 8 ? 1 : 0 }),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const h = w.ac.find((q) => q.id === w.ex.by);
    if (h === a) {
      const tg = K.nearest(a, w.ac.filter((q) => !q.frozen && !q.imm));
      if (!tg || K.dawdle(w, a, dt)) return C.wander(w, a, dt);
      if (a.cd <= 0 && C.dist(tg, a) < CELL * 1.7 && C.sees(w.maze, a.x, a.y, tg.x, tg.y)) K.dash(a);
      return C.seek(w, a, tg.x, tg.y, dt);
    }
    if (h && C.dist(a, h) < CELL * 2.8 && !K.dawdle(w, a, dt)) { if (a.cd <= 0 && C.dist(a, h) < CELL * 1.2) K.dash(a); return C.flee(w, a, h, dt); }
    return C.wander(w, a, dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    const ex = w.ex;
    let changed = false, h = w.ac.find((a) => a.id === ex.by);
    if (!h) {
      // A new sprout pops up on someone who didn't just hold one.
      ex.wait -= dt;
      if (ex.wait <= 0) {
        const pool = w.ac.filter((a) => !a.frozen && a.id !== ex.last), pick = (pool.length ? pool : w.ac)[Math.floor(C.rnd(w) * (pool.length || w.ac.length))];
        give(w, pick, null);
        ex.of = FUSE_LO + C.rnd(w) * (FUSE_HI - FUSE_LO); ex.fuse = ex.of;
        C.say(w, `${C.nameOf(w, pick)} has the sprout!`);
      }
    } else {
      ex.fuse -= dt;
      const t = h.imm > 0 ? null : w.ac.find((a) => a !== h && !a.frozen && !a.imm && C.dist(a, h) < R * 2);
      if (ex.fuse <= 0) {
        h.sprout = 0; ex.by = null; ex.last = h.id; ex.wait = 1.6;
        K.daze(h, BLOOM);
        for (const a of w.ac) if (a !== h) C.addPoints(w, a.id, 1);
        C.fx(w, 'bloom', h.x, h.y, '#e6b3c8'); C.say(w, `It bloomed on ${C.nameOf(w, h)}! Everyone else +1`);
        changed = true;
      } else if (t) give(w, t, h);
    }
    if (w.clock >= ROUND) { C.endRound(w, 'Time! The garden is safe'); changed = true; }
    return changed;
  },

  pack: (a) => K.pack(a, 0, a.sprout ? 8 : 0),
  // The fuse is sent in rough steps: you can see it getting close, not the exact moment.
  extra(w) { return { left: K.left(w, ROUND), fz: w.ex.by ? Math.max(0, Math.round((w.ex.fuse / w.ex.of) * 8)) : -1 }; },

  draw(c, sc) {
    C.drawMaze(c, sc, '#e3efd9', '#6f9a5b', 'rgba(111,154,91,.1)');
    const fz = sc.s.x.fz;
    K.people(c, sc, {
      over: (p) => {
        if (p.f & 8) drawSprout(c, p.x, p.y - R - 3, sc.time, fz, sc.calm);
        else if (p.f & 1) for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283; drawFlower(c, p.x + Math.cos(a) * 12, p.y + Math.sin(a) * 12, 4); }
      },
      noStars: true,
    });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], fz = sc.s.x.fz;
    const tip = !me ? '' : me.f & 8 ? 'You have the sprout! Touch someone!' : me.f & 1 ? 'Covered in flowers!' : fz >= 0 ? 'Keep away from the sprout' : 'A new sprout is coming...';
    return { chips: [K.timeChip(sc.s.x)], btn: K.dashBtn(me), tip };
  },
};

function give(w, t, from) {
  if (from) { from.sprout = 0; from.imm = 1.5; C.say(w, `${C.nameOf(w, from)} passed it to ${C.nameOf(w, t)}!`); }
  w.ex.by = t.id; t.sprout = 1; t.imm = 0.8;
  C.fx(w, 'tag', t.x, t.y, '#8fbf6a');
}
function drawFlower(c, x, y, r) {
  c.fillStyle = '#e6b3c8'; for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283; C.circ(c, x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7, r * 0.55); }
  c.fillStyle = '#f2cf6b'; C.circ(c, x, y, r * 0.45);
}
/** The sprout shakes harder as the bloom gets close (fz 8 = fresh, 0 = any second now). */
function drawSprout(c, x, y, time = 0, fz = 8, calm = false) {
  const hot = 1 - Math.max(0, fz) / 8, sh = calm ? 0 : Math.sin(time * (8 + hot * 30)) * (1 + hot * 3);
  c.save(); c.translate(x + sh, y);
  c.fillStyle = '#b08968'; C.rr(c, -7, -4, 14, 9, 3);
  c.strokeStyle = '#5f8f4e'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, -4); c.lineTo(0, -14); c.stroke();
  c.fillStyle = '#8fbf6a'; c.beginPath(); c.ellipse(-5, -13, 5, 3, -0.5, 0, 7); c.fill(); c.beginPath(); c.ellipse(5, -15, 5, 3, 0.5, 0, 7); c.fill();
  c.fillStyle = hot > 0.6 ? '#e8735f' : '#e6b3c8'; C.circ(c, 0, -18, 2.5 + hot * 3);
  c.restore();
}
/** Pictures for the rules chart: sprout, pass, bloom. */
function icon(c, kind = 'sprout') {
  c.scale(1.7, 1.7);
  if (kind === 'sprout') { c.scale(1.6, 1.6); drawSprout(c, 0, 10, 0, 8, true); return; }
  if (kind === 'pass') { C.drawPerson(c, { x: -12, y: 6, a: 0, col: '#9dbbe8' }, 0, { calm: true }); C.drawPerson(c, { x: 12, y: 6, a: Math.PI, col: '#f2cf6b' }, 0, { calm: true }); drawSprout(c, -12, -8, 0, 4, true); return; }
  C.drawPerson(c, { x: 0, y: 4, a: Math.PI / 2, col: '#bfb0e3' }, 0, { calm: true });
  for (let k = 0; k < 5; k++) { const a = (k / 5) * 6.283; drawFlower(c, Math.cos(a) * 14, 4 + Math.sin(a) * 14, 5); }
}


return { drawSprout, icon, default: G };
})();

// ---- public/arena/paint-parade.js
const __m8 = (() => {
const C = __m4;
const K = __m6;
// Paint Parade: a paint race in a maze, an original Arcade game. Two teams. Every floor tile you
// walk over turns your team's color, even one the other team already painted. Paint buckets
// splash the tiles all round you. When time is up, the team with more floor wins the round.

const { CELL, R, TEAM } = K;
const ROUND = 45, BUCKETS = 2, BUCKET_EVERY = 7, PER_POINT = 10;

const G = {
  id: 'paint-parade', name: 'Paint Parade', cols: 7, rows: 11, open: 0.6, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    K.teams(w, (team, k) => K.endRow(w, team, k), () => ({ n: 0 }));
    w.ex = { paint: Array(w.cols * w.rows).fill(0), next: 3 };
    C.say(w, w.round === 1 ? 'Paint the floor your color!' : 'Fresh floor. Go!');
  },

  speed: (w, a) => K.run(w, a),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    if (K.dawdle(w, a, dt)) return C.wander(w, a, dt);
    a.gt = (a.gt || 0) - dt;
    const here = C.cellOf(w.maze, a.x, a.y);
    if (a.gt <= 0 || !a.goal || tile(w, a.goal) === a.team + 1) {
      a.gt = 0.5;
      // A bucket close by, or else the nearest tile that isn't ours yet.
      const d = C.bfs(w.maze, here);
      let best = null, bd = 1e9;
      for (const it of w.it) { const k = C.ck(...C.cellOf(w.maze, it.x, it.y)), n = (d.get(k) ?? 99) - 3; if (n < bd) { bd = n; best = C.fromKey(k); } }
      for (const [k, n] of d) { const cell = C.fromKey(k); if (n > 0 && n < bd && tile(w, cell) !== a.team + 1) { bd = n; best = cell; } }
      a.goal = best;
    }
    if (!a.goal) return C.wander(w, a, dt);
    if (a.cd <= 0 && a.bot === 'hard') K.dash(a);
    return C.seek(w, a, ...C.centre(...a.goal), dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    const ex = w.ex;
    let changed = false;
    const paint = (a, c, r) => {
      if (c < 0 || r < 0 || c >= w.cols || r >= w.rows || ex.paint[r * w.cols + c] === a.team + 1) return;
      ex.paint[r * w.cols + c] = a.team + 1;
      if (++a.n % PER_POINT === 0) { C.addPoints(w, a.id, 1); changed = true; }
    };
    for (const a of w.ac) {
      const [c, r] = C.cellOf(w.maze, a.x, a.y);
      paint(a, c, r);
      const b = w.it.find((it) => Math.hypot(it.x - a.x, it.y - a.y) < R + 12);
      if (b) {
        w.it = w.it.filter((it) => it !== b);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) paint(a, c + dx, r + dy);
        C.fx(w, 'splash', b.x, b.y, TEAM[a.team].col); C.say(w, `Splash! ${C.nameOf(w, a)} tipped a bucket`);
      }
    }
    ex.next -= dt;
    if (ex.next <= 0 && w.it.length < BUCKETS) { ex.next = BUCKET_EVERY; K.dropAt(w, 'bucket', K.freeCell(w, 2)); }
    if (w.clock >= ROUND) {
      const n = count(w), t = n[0] > n[1] ? 0 : n[1] > n[0] ? 1 : -1;
      if (t >= 0) { w.tw[t]++; for (const a of w.ac) if (a.team === t) C.addPoints(w, a.id, 2); }
      C.endRound(w, t < 0 ? `A tie! ${n[0]} tiles each` : `${TEAM[t].name} wins the round, ${n[t]} tiles to ${n[1 - t]}! +2`);
      changed = true;
    }
    return changed;
  },

  finish: K.teamFinish,
  pack: (a) => K.pack(a),
  extra(w) { return { left: K.left(w, ROUND), tw: w.tw, n: count(w), p: w.ex.paint.join('') }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · Blue ${w.tw[0]} – ${w.tw[1]} Gold`,

  draw(c, sc) {
    const p = sc.s.x.p, cols = sc.b.cols;
    C.drawMaze(c, sc, '#f3f1ea', '#8c8f96', 'rgba(0,0,0,.03)', () => {
      for (let i = 0; i < p.length; i++) {
        if (p[i] === '0') continue;
        c.fillStyle = TEAM[p[i] === '1' ? 0 : 1].col; c.globalAlpha = 0.8;
        C.rr(c, (i % cols) * CELL + 3, Math.floor(i / cols) * CELL + 3, CELL - 6, CELL - 6, 10);
      }
      c.globalAlpha = 1;
    });
    for (const it of sc.it) drawBucket(c, it.x, it.y, sc.calm ? 0 : Math.sin(sc.time * 5) * 2);
    K.people(c, sc);
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x, mine = me ? (me.f & 128 ? 1 : 0) : -1;
    const chips = [[TEAM[0].col, 'Blue', String(x.n[0]), mine === 0], [TEAM[1].col, 'Gold', String(x.n[1]), mine === 1], K.timeChip(x)];
    return { chips, btn: K.dashBtn(me), tip: me ? `You paint ${TEAM[mine].name}. Cover the most floor` : '', teams: true };
  },
};

const tile = (w, [c, r]) => w.ex.paint[r * w.cols + c];
const count = (w) => [w.ex.paint.filter((v) => v === 1).length, w.ex.paint.filter((v) => v === 2).length];
function drawBucket(c, x, y, bob = 0) {
  c.save(); c.translate(x, y + bob);
  c.fillStyle = 'rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(1, 11, 12, 4, 0, 0, 7); c.fill();
  c.fillStyle = '#8c8f96'; c.beginPath(); c.moveTo(-11, -8); c.lineTo(11, -8); c.lineTo(8, 10); c.lineTo(-8, 10); c.fill();
  c.fillStyle = '#e255b4'; c.beginPath(); c.ellipse(0, -8, 11, 4, 0, 0, 7); c.fill();
  c.strokeStyle = '#5c5f66'; c.lineWidth = 2; c.beginPath(); c.arc(0, -8, 11, Math.PI, 0); c.stroke();
  c.restore();
}
/** Pictures for the rules chart: tile, bucket, win. */
function icon(c, kind = 'tile') {
  c.scale(1.7, 1.7);
  if (kind === 'bucket') { c.scale(1.5, 1.5); drawBucket(c, 0, 0); return; }
  if (kind === 'win') { for (let i = 0; i < 6; i++) { c.fillStyle = TEAM[i < 4 ? 0 : 1].col; C.rr(c, -30 + (i % 3) * 20, -19 + Math.floor(i / 3) * 20, 18, 18, 4); } return; }
  c.fillStyle = TEAM[0].col; C.rr(c, -20, -8, 40, 30, 8);
  C.drawPerson(c, { x: 0, y: 0, a: Math.PI / 2, col: '#9dbbe8' }, 0, { calm: true });
}


return { drawBucket, icon, default: G };
})();

// ---- public/arena/bumper-blobs.js
const __m9 = (() => {
const C = __m4;
const K = __m6;
// Bumper Blobs: bumping on a melting ice floe, an original Arcade game. Tap Bump to charge:
// hit another blob while you charge and they slide. Slide off the ice and you splash, then hop
// straight back on. The ice shrinks all round. Nobody is ever out.

const { CELL, R } = K;
const ROUND = 60, SHRINK_FROM = 8, SHRINK_FOR = 44, IN_MIN = 30, IN_MAX = 100, SHOVE = 440, BLAME = 4, CD = 2;

const G = {
  id: 'bumper-blobs', name: 'Bumper Blobs', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    const W = w.cols * CELL, H = w.rows * CELL, n = w.people.length;
    K.everyone(w, () => [3, 5], () => ({ falls: 0, by: null, byT: 0 }));
    w.ac.forEach((a, i) => { const t = (i / n) * Math.PI * 2; a.x = W / 2 + Math.cos(t) * 110; a.y = H / 2 + Math.sin(t) * 190; a.a = t + Math.PI; });
    w.ex = { in: IN_MIN };
    C.say(w, 'Bump the others off the ice!');
  },

  speed: (w, a) => K.run(w, a, 110),
  action(w, a) { K.dash(a, CD); },
  button: () => 'Bump',

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const W = w.cols * CELL, H = w.rows * CELL, m = w.ex.in, edge = Math.min(a.x - m, W - m - a.x, a.y - m, H - m - a.y);
    if (edge < 34) return K.toward(a, W / 2, H / 2);
    if (K.dawdle(w, a, dt)) return K.toward(a, W / 2 + Math.sin(w.time + a.seat) * 60, H / 2 + Math.cos(w.time * 0.7 + a.seat) * 90);
    const tg = K.nearest(a, w.ac.filter((q) => !q.frozen && !q.imm));
    if (!tg) return K.toward(a, W / 2, H / 2);
    const d = C.dist(a, tg), aim = Math.abs(C.angDiff(Math.atan2(tg.y - a.y, tg.x - a.x) - a.a));
    if (a.cd <= 0 && d < CELL * 1.5 && aim < 0.5) K.dash(a, CD);
    return K.toward(a, tg.x, tg.y);
  },

  tick(w, dt) {
    K.cool(w, dt);
    const W = w.cols * CELL, H = w.rows * CELL, ex = w.ex;
    ex.in = IN_MIN + Math.max(0, Math.min(1, (w.clock - SHRINK_FROM) / SHRINK_FOR)) * IN_MAX;
    let changed = false;
    for (const a of w.ac) {
      if (!(a.dash > 0)) continue;
      for (const b of w.ac) {
        if (b === a || b.imm > 0 || b.stun > 0 || C.dist(a, b) > R * 2 + 4) continue;
        const ang = Math.atan2(b.y - a.y, b.x - a.x);
        K.daze(b, 0.6, Math.cos(ang) * SHOVE, Math.sin(ang) * SHOVE);
        b.by = a.id; b.byT = w.time; a.dash = 0;
        C.fx(w, 'tag', (a.x + b.x) / 2, (a.y + b.y) / 2, a.col);
      }
    }
    for (const a of w.ac) {
      if (a.imm > 0 || (a.x > ex.in && a.x < W - ex.in && a.y > ex.in && a.y < H - ex.in)) continue;
      const by = a.by && w.time - a.byT < BLAME ? w.ac.find((q) => q.id === a.by) : null;
      C.fx(w, 'splash', a.x, a.y, '#7fb0d6');
      a.falls++; a.by = null;
      if (by) { C.addPoints(w, by.id, 2); C.say(w, `${C.nameOf(w, by)} bumped ${C.nameOf(w, a)} in! +2`); changed = true; } else C.say(w, `Splash! ${C.nameOf(w, a)} slipped in`);
      K.placeAt(w, a, W / 2 + (C.rnd(w) - 0.5) * 80, H / 2 + (C.rnd(w) - 0.5) * 160, 2);
    }
    if (w.clock >= ROUND) {
      const low = Math.min(...w.ac.map((a) => a.falls)), dry = w.ac.filter((a) => a.falls === low);
      for (const a of dry) C.addPoints(w, a.id, 2);
      C.endRound(w, `Time! ${dry.map((a) => C.nameOf(w, a)).slice(0, 3).join(', ')}${dry.length > 3 ? ' and more' : ''} stayed driest, +2`);
      changed = true;
    }
    return changed;
  },

  pack: (a) => K.pack(a, a.falls || 0),
  extra(w) { return { left: K.left(w, ROUND), in: Math.round(w.ex.in) }; },

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, m = sc.s.x.in;
    c.fillStyle = '#7fb0d6'; c.fillRect(-CELL, -CELL, W + 2 * CELL, H + 2 * CELL);
    c.fillStyle = 'rgba(255,255,255,.25)';
    for (let k = 0; k < 9; k++) { const wx = ((k * 97) % W), wy = ((k * 211) % H) + (sc.calm ? 0 : Math.sin(sc.time * 2 + k) * 3); C.rr(c, wx, wy, 26, 4, 2); }
    c.fillStyle = 'rgba(255,255,255,.55)'; C.rr(c, m - 6, m - 6, W - 2 * m + 12, H - 2 * m + 12, 30);
    c.fillStyle = '#f4f9fb'; C.rr(c, m, m, W - 2 * m, H - 2 * m, 26);
    c.strokeStyle = 'rgba(127,176,214,.5)'; c.lineWidth = 2;
    for (const [x1, y1, x2, y2] of [[0.3, 0.2, 0.42, 0.3], [0.7, 0.62, 0.6, 0.7], [0.4, 0.8, 0.5, 0.74], [0.62, 0.3, 0.7, 0.36]]) { c.beginPath(); c.moveTo(m + (W - 2 * m) * x1, m + (H - 2 * m) * y1); c.lineTo(m + (W - 2 * m) * x2, m + (H - 2 * m) * y2); c.stroke(); }
    K.people(c, sc);
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const tip = !me ? '' : me.f & 1 ? 'Whoa! Sliding!' : 'Tap Bump as you run into someone';
    return { chips: [K.timeChip(sc.s.x)], btn: K.dashBtn(me, 'Bump'), tip };
  },
};

/** Pictures for the rules chart: bump, splash, dry. */
function icon(c, kind = 'bump') {
  c.scale(1.7, 1.7);
  if (kind === 'splash') { c.fillStyle = '#7fb0d6'; C.rr(c, -26, -4, 52, 22, 8); c.fillStyle = '#f4f9fb'; for (const [x, y, r] of [[-10, -6, 5], [0, -12, 6], [11, -5, 4]]) C.circ(c, x, y, r); return; }
  if (kind === 'dry') { c.fillStyle = '#f4f9fb'; C.rr(c, -24, -16, 48, 36, 10); C.drawPerson(c, { x: 0, y: 0, a: Math.PI / 2, col: '#86c9bb' }, 0, { calm: true }); return; }
  C.drawPerson(c, { x: -13, y: 2, a: 0, col: '#9dbbe8' }, 0, { calm: true }); K.dashLines(c, { x: -13, y: 2, a: 0 }, 13, 'rgba(255,255,255,.7)');
  C.drawPerson(c, { x: 14, y: 2, a: 0, col: '#f2cf6b' }, 0, { calm: true });
}


return { icon, default: G };
})();

// ---- public/arena/seed-poppers.js
const __m10 = (() => {
const C = __m4;
const K = __m6;
// Seed Poppers: popping seeds in a hedge maze, an original Arcade game. Tap Plant to drop a seed
// where you stand. A moment later it pops along the paths, two tiles each way. Anyone caught in
// a pop is dizzy for a moment (you too!) and the planter scores. Nobody is ever out.

const { CELL, R } = K;
const ROUND = 60, FUSE = 2.2, REACH = 2, MAX = 2, DIZZY = 1.5, CD = 0.6;
const STARTS = [[0, 10], [6, 0], [6, 10], [0, 0], [3, 10], [3, 0]];

const G = {
  id: 'seed-poppers', name: 'Seed Poppers', cols: 7, rows: 11, open: 0.42, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    K.everyone(w, (i) => STARTS[i % STARTS.length]);
    w.ex = {};
    C.say(w, 'Plant a seed, then get out of the way!');
  },

  speed: (w, a) => K.run(w, a),
  button: () => 'Plant',
  action(w, a) {
    if (a.cd > 0 || a.frozen || mine(w, a).length >= MAX) return;
    const cell = C.cellOf(w.maze, a.x, a.y);
    if (w.it.some((s) => s.c[0] === cell[0] && s.c[1] === cell[1])) return;
    a.cd = CD;
    K.dropAt(w, `s${a.seat % 6}`, cell, { o: a.id, t: FUSE, c: cell });
  },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const here = C.cellOf(w.maze, a.x, a.y), hot = new Set(w.it.flatMap((s) => blast(w, s.c).map((p) => C.ck(...p))));
    if (hot.has(C.ck(...here))) {
      // Out of the pop: the nearest tile no seed reaches.
      let best = null, bd = 1e9;
      for (const [k, n] of C.bfs(w.maze, here, 5)) if (!hot.has(k) && n < bd) { bd = n; best = C.fromKey(k); }
      return best ? C.seek(w, a, ...C.centre(...best), dt) : C.wander(w, a, dt);
    }
    if (K.dawdle(w, a, dt)) return C.wander(w, a, dt);
    const others = w.ac.filter((q) => q !== a && !q.frozen && !q.imm);
    if (a.cd <= 0 && mine(w, a).length < MAX) {
      const reach = new Set(blast(w, here).map((p) => C.ck(...p)));
      if (others.some((q) => reach.has(C.ck(...C.cellOf(w.maze, q.x, q.y))))) G.action(w, a);
    }
    const tg = K.nearest(a, others);
    if (!tg) return C.wander(w, a, dt);
    // Don't walk into a tile that's about to pop.
    const st = C.seek(w, a, tg.x, tg.y, dt), nx = C.cellOf(w.maze, a.x + st[0] * CELL * 0.6, a.y + st[1] * CELL * 0.6);
    return hot.has(C.ck(...nx)) ? [0, 0] : st;
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    for (const s of w.it) s.t -= dt;
    // A seed caught in another seed's pop goes off too.
    for (let again = true; again;) {
      again = false;
      for (const s of w.it.filter((q) => q.t <= 0)) {
        w.it = w.it.filter((q) => q !== s);
        const cells = blast(w, s.c), keys = new Set(cells.map((p) => C.ck(...p))), by = w.ac.find((a) => a.id === s.o);
        for (const [c, r] of cells) C.fx(w, 'pop', ...C.centre(c, r), by?.col || '#8fbf6a');
        for (const q of w.it) if (keys.has(C.ck(...q.c)) && q.t > 0) { q.t = 0; again = true; }
        for (const a of w.ac) {
          if (a.imm > 0 || a.stun > 0 || !keys.has(C.ck(...C.cellOf(w.maze, a.x, a.y)))) continue;
          K.daze(a, DIZZY); a.imm = DIZZY + 1;
          if (by && a !== by) { C.addPoints(w, by.id, 1); C.say(w, `${C.nameOf(w, by)} popped ${C.nameOf(w, a)}! +1`); changed = true; } else C.say(w, `${C.nameOf(w, a)} popped their own seed`);
        }
      }
    }
    if (w.clock >= ROUND) { C.endRound(w, 'Time! Seeds away'); changed = true; }
    return changed;
  },

  pack: (a) => K.pack(a),
  extra(w) { return { left: K.left(w, ROUND), sd: w.people.map((p) => MAX - w.it.filter((s) => s.o === p.id).length) }; },

  draw(c, sc) {
    C.drawMaze(c, sc, '#e6edd8', '#4f7f45', 'rgba(79,127,69,.1)');
    for (const it of sc.it) drawSeed(c, it.x, it.y, sc.b.people[Number(it.k[1])]?.col || '#8fbf6a', sc.calm ? 0 : sc.time);
    K.people(c, sc);
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], n = sc.s.x.sd[sc.me] ?? MAX;
    const tip = !me ? '' : me.f & 1 ? 'Dizzy! Hang on...' : 'Plant near someone, then run round a corner';
    return { chips: [K.timeChip(sc.s.x)], btn: { label: 'Plant', n, max: MAX }, tip };
  },
};

const mine = (w, a) => w.it.filter((s) => s.o === a.id);
/** The tiles a seed at `cell` pops: its own, and up to two each way along open paths. */
function blast(w, cell) {
  const out = [cell];
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    let [c, r] = cell;
    for (let n = 0; n < REACH && C.passable(w.maze, c, r, dx, dy); n++) { c += dx; r += dy; out.push([c, r]); }
  }
  return out;
}
function drawSeed(c, x, y, col, time = 0) {
  const k = 1 + (time ? Math.sin(time * 12) * 0.12 : 0);
  c.fillStyle = 'rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(x + 1, y + 9, 10, 4, 0, 0, 7); c.fill();
  c.fillStyle = C.shade(col, 0.7); c.beginPath(); c.ellipse(x, y, 10 * k, 12 * k, 0, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.ellipse(x - 1, y - 1, 7.5 * k, 9.5 * k, 0, 0, 7); c.fill();
  c.strokeStyle = '#5f8f4e'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y - 11 * k); c.lineTo(x + 3, y - 17 * k); c.stroke();
}
/** Pictures for the rules chart: seed, pop, dizzy. */
function icon(c, kind = 'seed') {
  c.scale(1.7, 1.7);
  if (kind === 'seed') { c.scale(1.5, 1.5); drawSeed(c, 0, 3, '#f2cf6b'); return; }
  if (kind === 'pop') { c.fillStyle = '#f2cf6b'; C.rr(c, -30, -5, 60, 10, 5); C.rr(c, -5, -20, 10, 40, 5); c.fillStyle = '#fff'; C.circ(c, 0, 0, 8); return; }
  C.drawPerson(c, { x: 0, y: 6, a: Math.PI / 2, col: '#e6b3c8' }, 0, { calm: true }); K.stars(c, 0, -13, 0, true);
}


return { blast, drawSeed, icon, default: G };
})();

// ---- public/arena/blob-chase.js
const __m11 = (() => {
const C = __m4;
const K = __m6;
// Blob Chase: catching tag in a maze, an original Arcade game. One player starts as the Blob.
// Everyone the Blob tags turns into a blob too and joins the chase, so the runners get fewer and
// the chasers get more. Nobody is ever out: you just swap sides. A new player starts as the Blob
// each round.

const { CELL, R } = K;
const ROUND = 60, BLOB = 100, FREE_EVERY = 10, GOO = '#8fbf6a', FILL = 4;

const G = {
  id: 'blob-chase', name: 'Blob Chase', cols: 7, rows: 11, open: 0.5, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    const bi = (w.round - 1) % w.people.length, spots = C.cellsBetween(w, [3, w.rows - 1], 0, 4);
    K.everyone(w, (i) => (i === bi ? [3, 0] : spots[i % spots.length]), (p, i) => ({ blob: i === bi ? 1 : 0, free: 0, a: i === bi ? Math.PI / 2 : -Math.PI / 2 }));
    // A small table gets helper runners, so there is always a crowd to catch. They score nothing.
    for (let k = w.people.length; k < FILL; k++) w.ac.push(C.person(w, { id: `pal${k}`, seat: k, bot: 'easy' }, spots[k % spots.length], { blob: 0, free: 0, name: ['Pip', 'Dot', 'Moss'][k - 1] || 'Pal', dash: 0, imm: 0, stun: 0, frozen: 0 }));
    w.ex = { first: w.people[bi].id };
    C.say(w, `${w.people[bi].name.split(' ')[0]} is the Blob! Run!`);
  },

  speed: (w, a) => K.run(w, a, a.blob ? BLOB : K.RUN),
  unpack: (f) => ({ blob: f & 8 ? 1 : 0 }),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const blobs = w.ac.filter((q) => q.blob && !q.frozen), free = w.ac.filter((q) => !q.blob && !q.imm);
    if (a.blob) {
      const tg = K.nearest(a, free);
      if (!tg || K.dawdle(w, a, dt)) return C.wander(w, a, dt);
      if (a.cd <= 0 && C.dist(tg, a) < CELL * 1.7 && C.sees(w.maze, a.x, a.y, tg.x, tg.y)) K.dash(a);
      return C.seek(w, a, tg.x, tg.y, dt);
    }
    const th = K.nearest(a, blobs);
    if (th && C.dist(a, th) < CELL * 2.8 && !K.dawdle(w, a, dt)) { if (a.cd <= 0 && C.dist(a, th) < CELL * 1.2) K.dash(a); return C.flee(w, a, th, dt); }
    return C.wander(w, a, dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    const blobs = w.ac.filter((a) => a.blob && !a.frozen);
    for (const p of w.ac) {
      if (p.blob) continue;
      p.free += dt;
      if (p.free >= FREE_EVERY) { p.free -= FREE_EVERY; C.addPoints(w, p.id, 1); changed = true; }
      const by = p.imm > 0 ? null : blobs.find((b) => C.dist(b, p) < R * 2);
      if (!by) continue;
      p.blob = 1; K.daze(p, 1.6); C.addPoints(w, by.id, 1); changed = true;
      C.fx(w, 'splat', p.x, p.y, GOO); C.say(w, `${C.nameOf(w, by)} caught ${C.nameOf(w, p)}!`);
    }
    const left = w.ac.filter((a) => !a.blob);
    if (!left.length) { C.addPoints(w, w.ex.first, 2); C.endRound(w, 'Everyone is a blob! The first Blob gets +2'); changed = true; }
    else if (w.clock >= ROUND) { for (const p of left) C.addPoints(w, p.id, 3); C.endRound(w, `Time! ${left.length} still free, +3 each`); changed = true; }
    return changed;
  },

  pack: (a) => K.pack(a, 0, a.blob ? 8 : 0),
  extra(w) { return { left: K.left(w, ROUND), free: w.ac.filter((a) => !a.blob).length, of: w.ac.length - 1 }; },

  draw(c, sc) {
    C.drawMaze(c, sc, '#ece7f3', '#8d7fb0', 'rgba(141,127,176,.1)');
    K.people(c, sc, { under: (p) => { if (p.f & 8) drawGoo(c, p.x, p.y, sc.calm ? 0 : sc.time); } });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x;
    const tip = !me ? '' : me.f & 8 ? "You're a blob! Catch the runners" : 'Run from the blobs!';
    return { chips: [[GOO, 'Free', `${x.free}/${x.of}`], K.timeChip(x)], btn: K.dashBtn(me), tip };
  },
};

function drawGoo(c, x, y, time = 0) {
  c.fillStyle = GOO;
  for (let k = 0; k < 7; k++) { const a = (k / 7) * 6.283, r = 15 + Math.sin(time * 5 + k * 2) * 2; C.circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 6); }
  C.circ(c, x, y, 17);
}
/** Pictures for the rules chart: blob, runner, free. */
function icon(c, kind = 'blob') {
  c.scale(1.7, 1.7);
  if (kind === 'blob') { drawGoo(c, 0, 2); C.drawPerson(c, { x: 0, y: 2, a: Math.PI / 2, col: '#9dbbe8' }, 0, { calm: true }); return; }
  if (kind === 'catch') { drawGoo(c, -12, 2); C.drawPerson(c, { x: -12, y: 2, a: 0, col: '#9dbbe8' }, 0, { calm: true }); C.drawPerson(c, { x: 15, y: 2, a: 0, col: '#f2cf6b' }, 0, { calm: true }); return; }
  C.drawPerson(c, { x: 0, y: 2, a: Math.PI / 2, col: '#f2cf6b' }, 0, { calm: true }); K.star(c, 16, -12, 8);
}


return { drawGoo, icon, default: G };
})();

// ---- public/arena/tail-tuggers.js
const __m12 = (() => {
const C = __m4;
const K = __m6;
// Tail Tuggers: ribbon tag in a maze, an original Arcade game. Everyone starts with 3 ribbon
// tails. Touch someone from behind to tug one off and add it to your own. Tails still on you when
// time runs out score too. Nobody is ever out: with no tails you can still tug.

const { CELL, R } = K;
const ROUND = 60, START = 3, MOST = 8, BEHIND = 1.9;
const STARTS = [[0, 10], [6, 0], [6, 10], [0, 0], [3, 10], [3, 0]];

const G = {
  id: 'tail-tuggers', name: 'Tail Tuggers', cols: 7, rows: 11, open: 0.55, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    K.everyone(w, (i) => STARTS[i % STARTS.length], () => ({ tails: START }));
    w.ex = {};
    C.say(w, 'Sneak up behind and tug a tail!');
  },

  speed: (w, a) => K.run(w, a),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    // Someone right behind you? Turn and run.
    const chaser = a.tails ? w.ac.find((q) => q !== a && !q.frozen && C.dist(q, a) < CELL * 1.6 && behind(q, a)) : null;
    if (chaser && !K.dawdle(w, a, dt)) { if (a.cd <= 0) K.dash(a); return C.flee(w, a, chaser, dt); }
    const tg = K.nearest(a, w.ac.filter((q) => q.tails > 0 && !q.imm));
    if (!tg || K.dawdle(w, a, dt)) return C.wander(w, a, dt);
    // Aim for the spot just behind them.
    const bx = tg.x - Math.cos(tg.a) * CELL * 0.6, by = tg.y - Math.sin(tg.a) * CELL * 0.6;
    if (a.cd <= 0 && C.dist(tg, a) < CELL * 1.5 && behind(a, tg)) K.dash(a);
    return C.hitWall(w.maze, bx, by, R) ? C.seek(w, a, tg.x, tg.y, dt) : C.seek(w, a, bx, by, dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    for (const a of w.ac) {
      a.tug = Math.max(0, (a.tug || 0) - dt);
      if (a.frozen || a.tug > 0 || a.tails >= MOST) continue;
      const b = w.ac.find((q) => q !== a && q.tails > 0 && !q.imm && C.dist(q, a) < R * 2 + 4 && behind(a, q));
      if (!b) continue;
      b.tails--; a.tails++; b.imm = 3; a.tug = 1.5; a.imm = Math.max(a.imm, 0.6);
      C.addPoints(w, a.id, 1); changed = true;
      C.fx(w, 'tag', b.x, b.y, b.col); C.say(w, `${C.nameOf(w, a)} tugged ${C.nameOf(w, b)}'s tail!`);
    }
    if (w.clock >= ROUND) {
      for (const a of w.ac) C.addPoints(w, a.id, a.tails);
      const top = Math.max(...w.ac.map((a) => a.tails)), best = w.ac.filter((a) => a.tails === top);
      C.endRound(w, `Time! ${best.map((a) => C.nameOf(w, a)).slice(0, 2).join(' and ')} ${best.length > 1 ? 'have' : 'has'} ${top} tails. +1 a tail`);
      changed = true;
    }
    return changed;
  },

  pack: (a) => K.pack(a, a.tails || 0),
  extra(w) { return { left: K.left(w, ROUND) }; },

  draw(c, sc) {
    C.drawMaze(c, sc, '#f6ecdf', '#c08a5c', 'rgba(192,138,92,.1)');
    K.people(c, sc, { under: (p) => drawTails(c, p, p.v, sc.calm ? 0 : sc.time) });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const tip = !me ? '' : me.v ? 'Tug tails from behind. Watch your own!' : 'No tails left: go and tug some!';
    return { chips: [['#e6b3c8', 'Your tails', String(me?.v ?? 0)], K.timeChip(sc.s.x)], btn: K.dashBtn(me), tip };
  },
};

/** Is a behind b (in the half-circle b can't see)? */
const behind = (a, b) => Math.abs(C.angDiff(Math.atan2(a.y - b.y, a.x - b.x) - b.a)) > BEHIND;
function drawTails(c, p, n, time = 0) {
  if (!n) return;
  c.lineCap = 'round'; c.lineWidth = 4;
  for (let k = 0; k < n; k++) {
    const off = (k - (n - 1) / 2) * 0.32, a = p.a + Math.PI + off, wv = Math.sin(time * 9 + k * 1.7) * 3;
    const x1 = p.x + Math.cos(a) * (R - 2), y1 = p.y + Math.sin(a) * (R - 2), x2 = p.x + Math.cos(a) * (R + 16) - Math.sin(a) * wv, y2 = p.y + Math.sin(a) * (R + 16) + Math.cos(a) * wv;
    c.strokeStyle = ['#e255b4', '#f2cf6b', '#86c9bb', '#9dbbe8'][k % 4];
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }
  c.lineCap = 'butt';
}
/** Pictures for the rules chart: tails, tug, keep. */
function icon(c, kind = 'tails') {
  c.scale(1.7, 1.7);
  if (kind === 'tug') { const b = { x: 12, y: 2, a: 0, col: '#f2cf6b' }; drawTails(c, b, 3); C.drawPerson(c, b, 0, { calm: true }); C.drawPerson(c, { x: -16, y: 2, a: 0, col: '#9dbbe8' }, 0, { calm: true }); return; }
  const p = { x: 4, y: 2, a: 0, col: kind === 'keep' ? '#86c9bb' : '#e6b3c8' };
  drawTails(c, p, kind === 'keep' ? 5 : 3); C.drawPerson(c, p, 0, { calm: true });
}


return { drawTails, icon, default: G };
})();

// ---- public/arena/munch-meadow.js
const __m13 = (() => {
const C = __m4;
const K = __m6;
// Munch Meadow: eat and grow in a meadow maze, an original Arcade game. Berries make your critter
// bigger. A bigger critter that bumps a smaller one pops it back to small, and it hops away to
// start again. Bigger is slower, so the little ones can get away. Nobody is ever out.

const { CELL, R } = K;
const ROUND = 60, BERRIES = 9, PER_SIZE = 3, BIG = 5;
const STARTS = [[0, 10], [6, 0], [6, 10], [0, 0], [3, 10], [3, 0]];

const sizeOf = (a) => Math.min(BIG, 1 + Math.floor((a.bk || 0) / PER_SIZE));
const rad = (sz) => R + (sz - 1) * 2.4;

const G = {
  id: 'munch-meadow', name: 'Munch Meadow', cols: 7, rows: 11, open: 0.7, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    K.everyone(w, (i) => STARTS[i % STARTS.length], () => ({ bk: 0, sz: 1 }));
    const used = new Set(STARTS.map((s) => C.ck(...s)));
    for (let k = 0; k < BERRIES; k++) K.dropAt(w, 'berry', K.freeCell(w, 1, used));
    w.ex = {};
    C.say(w, 'Eat berries to grow. Big bumps small!');
  },

  speed: (w, a) => K.run(w, a) * (1.1 - 0.07 * (a.sz || 1)),
  unpack: (f, v) => ({ sz: v || 1 }),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const others = w.ac.filter((q) => q !== a && !q.frozen);
    const big = K.nearest(a, others.filter((q) => q.sz > a.sz));
    if (big && C.dist(a, big) < CELL * 2.4 && !a.imm && !K.dawdle(w, a, dt)) { if (a.cd <= 0 && C.dist(a, big) < CELL * 1.2) K.dash(a); return C.flee(w, a, big, dt); }
    const small = K.nearest(a, others.filter((q) => q.sz < a.sz && !q.imm));
    if (small && C.dist(a, small) < CELL * 3 && a.bot !== 'easy') { if (a.cd <= 0 && C.dist(a, small) < CELL * 1.5) K.dash(a); return C.seek(w, a, small.x, small.y, dt); }
    if (K.dawdle(w, a, dt)) return C.wander(w, a, dt);
    const b = K.nearest(a, w.it);
    return b ? C.seek(w, a, b.x, b.y, dt) : C.wander(w, a, dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    const used = new Set(w.it.map((it) => C.ck(...C.cellOf(w.maze, it.x, it.y))));
    for (const a of w.ac) {
      if (a.frozen) continue;
      const b = w.it.find((it) => Math.hypot(it.x - a.x, it.y - a.y) < rad(a.sz) + 7);
      if (b) {
        w.it = w.it.filter((it) => it !== b);
        a.bk++;
        if (sizeOf(a) > a.sz) { C.addPoints(w, a.id, 1); changed = true; C.say(w, `${C.nameOf(w, a)} grew!`); }
        a.sz = sizeOf(a);
        C.fx(w, 'ring', b.x, b.y, '#e8735f');
        K.dropAt(w, 'berry', K.freeCell(w, 1, used));
      }
    }
    for (const a of w.ac) for (const b of w.ac) {
      if (a.sz <= b.sz || a.frozen || b.frozen || b.imm > 0 || C.dist(a, b) > rad(a.sz) + rad(b.sz) - 6) continue;
      C.fx(w, 'pop', b.x, b.y, b.col); C.say(w, `${C.nameOf(w, a)} bumped ${C.nameOf(w, b)}! +2`);
      b.bk = 0; b.sz = 1; K.place(w, b, K.freeCell(w, 3), 2);
      // The bump costs the big one a size, so nobody stays the biggest for long.
      a.bk = Math.max(0, a.bk - PER_SIZE); a.sz = sizeOf(a);
      C.addPoints(w, a.id, 2); changed = true;
    }
    if (w.clock >= ROUND) { C.endRound(w, 'Time! The meadow is munched'); changed = true; }
    return changed;
  },

  pack: (a) => K.pack(a, a.sz || 1),
  extra(w) { return { left: K.left(w, ROUND) }; },

  draw(c, sc) {
    C.drawMaze(c, sc, '#dfeecd', '#7aa35a', 'rgba(122,163,90,.12)');
    for (const it of sc.it) drawBerry(c, it.x, it.y);
    for (const p of sc.ac) {
      const k = rad(p.v || 1) / R;
      c.save(); c.translate(p.x, p.y); c.scale(k, k); c.translate(-p.x, -p.y);
      if (p.f & 4 && !sc.calm && Math.floor(sc.time * 8) % 2) c.globalAlpha = 0.55;
      drawEars(c, p);
      C.drawPerson(c, p, sc.time, { you: p.me, calm: sc.calm });
      c.globalAlpha = 1;
      c.restore();
      if (p.f & 2 && !sc.calm) K.dashLines(c, p, rad(p.v || 1));
    }
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const tip = !me ? '' : (me.v || 1) >= BIG ? "You're huge! Bump the small ones" : 'Eat berries. Bump smaller critters, dodge bigger ones';
    return { chips: [['#8fbf6a', 'Your size', `${me?.v || 1}/${BIG}`], K.timeChip(sc.s.x)], btn: K.dashBtn(me), tip };
  },
};

function drawEars(c, p) {
  c.fillStyle = C.shade(p.col, 0.62);
  for (const s of [-1, 1]) { const a = p.a + Math.PI + s * 0.7; C.circ(c, p.x + Math.cos(a) * (R - 1), p.y + Math.sin(a) * (R - 1), 5); }
}
function drawBerry(c, x, y) {
  c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(x + 1, y + 6, 7, 3, 0, 0, 7); c.fill();
  c.fillStyle = '#c4473a'; C.circ(c, x - 3, y + 1, 5); C.circ(c, x + 3, y + 1, 5); c.fillStyle = '#e8735f'; C.circ(c, x, y - 3, 5);
  c.fillStyle = '#5f8f4e'; c.beginPath(); c.ellipse(x + 2, y - 8, 4, 2, 0.5, 0, 7); c.fill();
}
/** Pictures for the rules chart: berry, big, small. */
function icon(c, kind = 'berry') {
  c.scale(1.7, 1.7);
  if (kind === 'berry') { c.scale(1.8, 1.8); drawBerry(c, 0, 2); return; }
  const big = { x: -9, y: 0, a: 0, col: '#9dbbe8' }, small = { x: 20, y: 6, a: 0, col: '#f2cf6b' };
  if (kind === 'big') { c.save(); c.translate(big.x, big.y); c.scale(1.5, 1.5); c.translate(-big.x, -big.y); drawEars(c, big); C.drawPerson(c, big, 0, { calm: true }); c.restore(); c.save(); c.translate(small.x, small.y); c.scale(0.8, 0.8); c.translate(-small.x, -small.y); drawEars(c, small); C.drawPerson(c, small, 0, { calm: true }); c.restore(); return; }
  const p = { x: 0, y: 2, a: Math.PI / 2, col: '#f2cf6b' }; drawEars(c, p); C.drawPerson(c, p, 0, { calm: true }); K.dashLines(c, p);
}


return { sizeOf, drawBerry, icon, default: G };
})();

// ---- public/arena/pellet-patrol.js
const __m14 = (() => {
const C = __m4;
const K = __m6;
// Pellet Patrol: munch and chase in a maze, an original Arcade game. Two teams take turns. One
// team munches the dots while the other team patrols and tags them back to their start. A power
// berry turns the tables for a few seconds. Then the teams swap. Most dots munched wins.

const { CELL, R, TEAM } = K;
const ROUND = 50, PATROL = 108, PER_POINT = 5, POWER = 5, BERRIES = [[0, 5], [6, 5]];

const G = {
  id: 'pellet-patrol', name: 'Pellet Patrol', cols: 7, rows: 11, open: 0.55, kit: true, want: 4, rounds: 2,
  defaults: {}, choices: {},

  setup(w) {
    const mt = (w.round - 1) % 2;
    K.teams(w, (team, k) => K.endRow(w, team, k), (team) => ({ munch: team === mt ? 1 : 0, n: 0 }));
    const dots = Array(w.cols * w.rows).fill(1);
    for (const a of w.ac) { const [c, r] = C.cellOf(w.maze, a.x, a.y); dots[r * w.cols + c] = 0; }
    for (const [c, r] of BERRIES) dots[r * w.cols + c] = 2;
    w.ex = { mt, dots, pw: 0, got: 0 };
    C.say(w, `${TEAM[mt].name} munches, ${TEAM[1 - mt].name} patrols!`);
  },

  speed: (w, a) => K.run(w, a, a.munch ? K.RUN : PATROL),
  unpack: (f) => ({ munch: f & 8 ? 1 : 0 }),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const pw = w.ex.pw > 0, hunters = w.ac.filter((q) => q.munch !== a.munch && !q.frozen);
    const chasing = a.munch ? pw : !pw;
    if (chasing) {
      const tg = K.nearest(a, hunters.filter((q) => !q.imm));
      if (!tg || (!a.munch && K.dawdle(w, a, dt))) return a.munch ? toDot(w, a, dt) : C.wander(w, a, dt);
      if (a.munch && C.dist(tg, a) > CELL * 3) return toDot(w, a, dt);
      if (a.cd <= 0 && C.dist(tg, a) < CELL * 1.6 && C.sees(w.maze, a.x, a.y, tg.x, tg.y)) K.dash(a);
      return C.seek(w, a, tg.x, tg.y, dt);
    }
    const th = K.nearest(a, hunters);
    if (th && C.dist(a, th) < CELL * 2.2 && !a.imm && !K.dawdle(w, a, dt)) { if (a.cd <= 0 && C.dist(a, th) < CELL * 1.2) K.dash(a); return C.flee(w, a, th, dt); }
    return a.munch ? toDot(w, a, dt) : C.wander(w, a, dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    const ex = w.ex;
    let changed = false;
    ex.pw = Math.max(0, ex.pw - dt);
    for (const a of w.ac) {
      if (!a.munch || a.frozen) continue;
      const [c, r] = C.cellOf(w.maze, a.x, a.y), i = r * w.cols + c, [cx, cy] = C.centre(c, r);
      if (!ex.dots[i] || Math.hypot(cx - a.x, cy - a.y) > 20) continue;
      if (ex.dots[i] === 2) { ex.pw = POWER; C.fx(w, 'score', cx, cy, '#e255b4'); C.say(w, `Power berry! ${TEAM[ex.mt].name} can tag back`); }
      ex.dots[i] = 0; ex.got++; w.tw[ex.mt]++;
      if (++a.n % PER_POINT === 0) C.addPoints(w, a.id, 1);
      changed = true;
    }
    for (const m of w.ac) for (const p of w.ac) {
      if (!m.munch || p.munch || m.frozen || p.frozen || C.dist(m, p) > R * 2) continue;
      const [win, lose] = ex.pw > 0 ? [m, p] : [p, m];
      if (lose.imm > 0) continue;
      C.addPoints(w, win.id, ex.pw > 0 ? 2 : 1); changed = true;
      C.fx(w, 'tag', lose.x, lose.y, lose.col); C.say(w, `${C.nameOf(w, win)} tagged ${C.nameOf(w, lose)}!`);
      K.place(w, lose, lose.home, 2); K.daze(lose, 1);
    }
    const none = !ex.dots.some((v) => v);
    if (none) { for (const a of w.ac) if (a.munch) C.addPoints(w, a.id, 3); C.endRound(w, `${TEAM[ex.mt].name} munched every dot! +3`); changed = true; }
    else if (w.clock >= ROUND) { C.endRound(w, `Time! ${TEAM[ex.mt].name} munched ${ex.got} dots`); changed = true; }
    return changed;
  },

  finish: K.teamFinish,
  pack: (a) => K.pack(a, 0, a.munch ? 8 : 0),
  extra(w) { return { left: K.left(w, ROUND), tw: w.tw, mt: w.ex.mt, pw: Math.ceil(w.ex.pw), d: w.ex.dots.join('') }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · ${TEAM[w.ex.mt].name} munches · Blue ${w.tw[0]} – ${w.tw[1]} Gold`,

  draw(c, sc) {
    const x = sc.s.x, cols = sc.b.cols;
    C.drawMaze(c, sc, '#232a45', '#6f86c9', 'rgba(255,255,255,.03)');
    for (let i = 0; i < x.d.length; i++) {
      if (x.d[i] === '0') continue;
      const [cx, cy] = C.centre(i % cols, Math.floor(i / cols));
      if (x.d[i] === '2') { c.fillStyle = '#e255b4'; C.circ(c, cx, cy, 9 + (sc.calm ? 0 : Math.sin(sc.time * 6) * 1.5)); c.fillStyle = '#8fbf6a'; c.beginPath(); c.ellipse(cx + 3, cy - 10, 5, 2.5, 0.5, 0, 7); c.fill(); }
      else { c.fillStyle = '#f6dd96'; C.circ(c, cx, cy, 4); }
    }
    K.people(c, sc, {
      over: (p) => {
        if (p.f & 8) return;
        // Patrollers wear a cap; while a power berry lasts they flash, because now they are the ones to run.
        c.fillStyle = x.pw > 0 && (sc.calm || Math.floor(sc.time * 6) % 2) ? '#e255b4' : '#17181a';
        c.beginPath(); c.arc(p.x, p.y - 5, R - 2, Math.PI, 0); c.fill(); C.rr(c, p.x - R - 1, p.y - 7, 2 * R + 2, 4, 2);
      },
    });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x;
    const chips = [...K.teamChips(sc), K.timeChip(x)];
    if (x.pw > 0) chips.push(['#e255b4', 'Power', `${x.pw}s`]);
    const tip = !me ? '' : me.f & 8 ? (x.pw > 0 ? 'Power! Tag the patrol!' : 'Munch the dots. Dodge the patrol') : x.pw > 0 ? 'Run! They can tag you' : 'Tag the munchers';
    return { chips, btn: K.dashBtn(me), tip, teams: true };
  },
};

/** A muncher bot heads for the nearest dot that isn't next to a patroller. */
function toDot(w, a, dt) {
  a.gt = (a.gt || 0) - dt;
  const here = C.cellOf(w.maze, a.x, a.y), has = (cell) => cell && w.ex.dots[cell[1] * w.cols + cell[0]];
  if (a.gt <= 0 || !has(a.goal)) {
    a.gt = 0.5;
    const patrol = w.ac.filter((q) => !q.munch && !q.frozen).map((q) => C.cellOf(w.maze, q.x, q.y));
    let best = null, bd = 1e9;
    for (const [k, n] of C.bfs(w.maze, here)) {
      const cell = C.fromKey(k);
      if (!has(cell)) continue;
      const risk = w.ex.pw > 0 ? 0 : patrol.some((p) => Math.abs(p[0] - cell[0]) + Math.abs(p[1] - cell[1]) < 2) ? 6 : 0;
      if (n + risk < bd) { bd = n + risk; best = cell; }
    }
    a.goal = best;
  }
  return a.goal ? C.seek(w, a, ...C.centre(...a.goal), dt) : C.wander(w, a, dt);
}
/** Pictures for the rules chart: dots, patrol, berry. */
function icon(c, kind = 'dots') {
  c.scale(1.7, 1.7);
  if (kind === 'berry') { c.fillStyle = '#e255b4'; C.circ(c, 0, 2, 14); c.fillStyle = '#8fbf6a'; c.beginPath(); c.ellipse(5, -13, 8, 4, 0.5, 0, 7); c.fill(); return; }
  if (kind === 'patrol') { const p = { x: 0, y: 3, a: Math.PI / 2, col: '#f2cf6b' }; C.drawPerson(c, p, 0, { calm: true }); c.fillStyle = '#17181a'; c.beginPath(); c.arc(p.x, p.y - 5, R - 2, Math.PI, 0); c.fill(); C.rr(c, p.x - R - 1, p.y - 7, 2 * R + 2, 4, 2); return; }
  C.drawPerson(c, { x: -14, y: 2, a: 0, col: '#9dbbe8' }, 0, { calm: true });
  c.fillStyle = '#f6dd96'; for (const dx of [6, 18, 30]) C.circ(c, dx, 2, 3.5);
}


return { icon, default: G };
})();

// ---- public/arena/snowball-showdown.js
const __m15 = (() => {
const C = __m4;
const K = __m6;
// Snowball Showdown: a team snowball fight, an original Arcade game. Tap Throw to send a snowball
// the way you face (it aims a little for you). A hit ices the other player for a few seconds; a
// teammate's touch thaws them at once. Walls are cover. The team with more hits wins.

const { CELL, R, TEAM } = K;
const ROUND = 60, FLY = 400, LIFE = 0.85, CD = 1.2, ICE = 3, AIM = 0.9, REACH = CELL * 5;

const G = {
  id: 'snowball-showdown', name: 'Snowball Showdown', cols: 7, rows: 11, open: 0.72, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    K.teams(w, (team, k) => K.endRow(w, team, k), () => ({ ice: 0, iceT: 0 }));
    w.ex = { h: [0, 0] };
    C.say(w, w.round === 1 ? 'Snowball fight!' : 'Next fight!');
  },

  speed: (w, a) => K.run(w, a, 110),
  button: () => 'Throw',
  action(w, a) {
    if (a.cd > 0 || a.frozen) return;
    a.cd = CD;
    // Aim help: the nearest one you can see, roughly the way you face (bots look all round).
    const tg = K.nearest(a, K.foes(w, a).filter((q) => !q.ice && !q.imm && C.dist(q, a) < REACH && (a.bot || Math.abs(C.angDiff(Math.atan2(q.y - a.y, q.x - a.x) - a.a)) < AIM) && C.sees(w.maze, a.x, a.y, q.x, q.y)));
    if (tg) { const lead = C.dist(tg, a) / FLY; a.a = Math.atan2(tg.y + (tg.vy || 0) * lead - a.y, tg.x + (tg.vx || 0) * lead - a.x); }
    w.sh.push({ n: ++w.shN, o: a.id, team: a.team, x: a.x + Math.cos(a.a) * (R + 3), y: a.y + Math.sin(a.a) * (R + 3), vx: Math.cos(a.a) * FLY, vy: Math.sin(a.a) * FLY, life: LIFE });
  },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const foe = K.nearest(a, K.foes(w, a).filter((q) => !q.ice && !q.imm));
    if (foe && a.cd <= 0 && C.dist(foe, a) < REACH * 0.85 && C.sees(w.maze, a.x, a.y, foe.x, foe.y)) {
      a.aimT = (a.aimT || 0) + dt;
      if (a.aimT > ({ easy: 1.3, medium: 0.7, hard: 0.35 }[a.bot] ?? 0.7)) { a.aimT = 0; G.action(w, a); }
    } else a.aimT = 0;
    const iced = K.nearest(a, K.mates(w, a).filter((q) => q.ice));
    if (iced && !K.dawdle(w, a, dt)) return C.seek(w, a, iced.x, iced.y, dt);
    if (foe && C.dist(foe, a) > CELL * 3) return C.seek(w, a, foe.x, foe.y, dt);
    return C.wander(w, a, dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    for (const s of w.sh) {
      s.life -= dt;
      const n = 4;
      for (let j = 0; j < n && s.life > 0; j++) {
        s.x += (s.vx * dt) / n; s.y += (s.vy * dt) / n;
        if (C.hitWall(w.maze, s.x, s.y, 4)) { s.life = 0; C.fx(w, 'ring', s.x, s.y, '#ffffff'); break; }
        const hit = w.ac.find((q) => q.team !== s.team && !q.ice && !(q.imm > 0) && Math.hypot(q.x - s.x, q.y - s.y) < R + 4);
        if (!hit) continue;
        s.life = 0; hit.ice = 1; hit.iceT = ICE; hit.frozen = 1; hit.vx = hit.vy = 0;
        w.tw[s.team]++; w.ex.h[s.team]++; C.addPoints(w, s.o, 1); changed = true;
        C.fx(w, 'freeze', hit.x, hit.y, '#9fd3ec');
        const by = w.ac.find((q) => q.id === s.o);
        C.say(w, `${by ? C.nameOf(w, by) : 'Someone'} hit ${C.nameOf(w, hit)}!`);
      }
    }
    w.sh = w.sh.filter((s) => s.life > 0);
    for (const a of w.ac) {
      if (!a.ice) continue;
      a.iceT -= dt;
      const pal = K.mates(w, a).find((q) => !q.ice && C.dist(q, a) < R * 2 + 6);
      if (a.iceT > 0 && !pal) continue;
      a.ice = 0; a.frozen = 0; a.imm = 1.5; a.fix = (a.fix || 0) + 1;
      C.fx(w, 'thaw', a.x, a.y, '#9fd3ec');
      if (pal) { C.addPoints(w, pal.id, 1); changed = true; C.say(w, `${C.nameOf(w, pal)} thawed ${C.nameOf(w, a)}`); }
    }
    if (w.clock >= ROUND) {
      const h = w.ex.h, t = h[0] > h[1] ? 0 : h[1] > h[0] ? 1 : -1;
      C.endRound(w, t < 0 ? `Time! A tie, ${h[0]} hits each` : `Time! ${TEAM[t].name} wins the fight, ${h[t]} hits to ${h[1 - t]}`);
      changed = true;
    }
    return changed;
  },

  finish: K.teamFinish,
  pack: (a) => K.pack(a, Math.ceil(a.iceT || 0), a.ice ? 8 : 0),
  extra(w) { return { left: K.left(w, ROUND), tw: w.tw }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · Blue ${w.tw[0]} – ${w.tw[1]} Gold`,

  draw(c, sc) {
    C.drawMaze(c, sc, '#eef4f7', '#9fc6dc', 'rgba(159,198,220,.14)', () => K.teamGround(c, sc));
    K.people(c, sc, {
      noStars: true,
      over: (p) => { if (p.f & 8) { c.fillStyle = 'rgba(170,220,240,.72)'; C.rr(c, p.x - 17, p.y - 17, 34, 34, 8); c.fillStyle = 'rgba(255,255,255,.7)'; C.rr(c, p.x - 12, p.y - 13, 6, 14, 3); } },
    });
    for (const s of sc.sh) { c.fillStyle = 'rgba(0,0,0,.15)'; C.circ(c, s.x + 1, s.y + 3, 5); c.fillStyle = '#ffffff'; C.circ(c, s.x, s.y, 5.5); c.fillStyle = '#cfe6f2'; C.circ(c, s.x + 1.5, s.y + 1.5, 2.5); }
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const tip = !me ? '' : me.f & 8 ? 'Iced! A teammate can thaw you' : 'Face them and tap Throw. Hide behind walls';
    return { chips: [...K.teamChips(sc), K.timeChip(sc.s.x)], btn: { label: 'Throw' }, tip, teams: true };
  },
};

/** Pictures for the rules chart: throw, iced, thaw. */
function icon(c, kind = 'throw') {
  c.scale(1.7, 1.7);
  const ice = (x, y) => { c.fillStyle = 'rgba(170,220,240,.8)'; C.rr(c, x - 17, y - 17, 34, 34, 8); c.fillStyle = 'rgba(255,255,255,.7)'; C.rr(c, x - 12, y - 13, 6, 14, 3); };
  if (kind === 'iced') { C.drawPerson(c, { x: 0, y: 2, a: Math.PI / 2, col: '#f2cf6b' }, 0, { calm: true }); ice(0, 2); return; }
  if (kind === 'thaw') { C.drawPerson(c, { x: 13, y: 2, a: Math.PI, col: '#f6dd96' }, 0, { calm: true }); ice(13, 2); C.drawPerson(c, { x: -15, y: 2, a: 0, col: '#f2cf6b' }, 0, { calm: true }); return; }
  C.drawPerson(c, { x: -16, y: 2, a: 0, col: '#9dbbe8' }, 0, { calm: true }); c.fillStyle = '#fff'; C.circ(c, 8, 2, 6); C.circ(c, 22, 2, 3);
}


return { icon, default: G };
})();

// ---- public/arena/action.js
const __m2 = (() => {
const crownKeeper = __m3.default;
const hotSprout = __m7.default;
const paintParade = __m8.default;
const bumperBlobs = __m9.default;
const seedPoppers = __m10.default;
const blobChase = __m11.default;
const tailTuggers = __m12.default;
const munchMeadow = __m13.default;
const pelletPatrol = __m14.default;
const snowballShowdown = __m15.default;
// The action games (December 2026): twenty original arcade games on the maze chase rules
// (chase.js) and the shared kit (kit.js). One line per game here puts it on every phone, in the
// rules pictures and in the scorekeeper build.

const ACTION = [crownKeeper, hotSprout, paintParade, bumperBlobs, seedPoppers,
  blobChase, tailTuggers, munchMeadow, pelletPatrol, snowballShowdown];

return { ACTION };
})();

// ---- public/arena/zombie-escape.js
const __m16 = (() => {
const C = __m4;
// Zombie Escape: an original Arcade maze game. Night in a graveyard maze: find the key to open the
// gate and get out. Find a blaster to defend yourself; a blasted zombie flops over and snores for a
// while. Get caught and you become a zombie yourself and chase your friends. Cartoon, not gory.
// Shared maze-chase rules are in chase.js; this file is the game's own rules and drawing.

const { CELL, R } = C;
const SURV = 122, ZOMB = 40, ZCHASE = 80, TURNED = 108, SHOT = 430, SHOT_LIFE = 0.9, DOWN = 6, SEE = 4.2 * CELL;
const SPAWN_EVERY = 12, MAX_Z = 11, ROUND_MAX = 150;
const ZGREEN = '#8fbf6a';

const G = {
  id: 'zombie-escape', name: 'Zombie Escape', cols: 7, rows: 11, open: 0.22,
  defaults: { night: 'on' }, choices: { night: ['on', 'off'] },

  setup(w) {
    const start = [0, w.rows - 1], exit = [w.cols - 1, 0], mx = C.maxSteps(w, start);
    const used = new Set([C.ck(...exit), C.ck(w.cols - 2, 0), C.ck(w.cols - 1, 1)]);
    // Everyone starts in the bottom-left corner area.
    const starts = C.cellsBetween(w, start, 0, 2).slice(0, 6);
    w.people.forEach((p, i) => { const cell = starts[i % starts.length]; used.add(C.ck(...cell)); w.ac.push(C.person(w, p, cell, { gun: 0, ammo: 0, out: 0 })); });
    const item = (k, cell) => { const [x, y] = C.centre(...cell); w.it.push({ n: ++w.itN, k, x, y }); };
    item('key', C.takeCell(w, start, mx * 0.55, mx * 0.95, used));
    item('gun', C.takeCell(w, start, 2, mx * 0.35, used));
    item('gun', C.takeCell(w, start, mx * 0.3, mx * 0.6, used));
    if (w.people.length > 3) item('gun', C.takeCell(w, start, mx * 0.3, mx * 0.7, used));
    item('ammo', C.takeCell(w, start, mx * 0.35, mx * 0.8, used));
    item('ammo', C.takeCell(w, start, mx * 0.4, mx, used));
    const graves = [0, 1, 2].map(() => C.centre(...C.takeCell(w, start, mx * 0.45, mx, used)));
    w.ex = { exit, graves, key: 0, spawn: SPAWN_EVERY, zn: 0 };
    const startZ = 3 + Math.min(3, Math.floor(w.people.length / 2));
    for (let i = 0; i < startZ; i++) {
      const at = i < 3 ? graves[i] : C.centre(...C.takeCell(w, start, mx * 0.4, mx, used));
      w.ac.push(newZ(w, at[0], at[1]));
    }
    C.say(w, 'Find the key, then get to the gate');
  },

  speed(w, a) {
    const k = C.SPEEDS[w.opts.speed] || 1;
    if (a.kind === 'p') return SURV * k;
    if (a.turned) return (a.lunge > 0 ? 1.8 : 1) * (C.isPerson(w, a) && !a.bot ? TURNED : ZCHASE) * k;
    return (a.mode === 'chase' ? ZCHASE : ZOMB) * k;
  },

  action(w, a) {
    if (!a.alive || a.cd > 0) return;
    if (a.kind === 'z') { if (a.turned && a.down <= 0) { a.lunge = 0.45; a.cd = 3; } return; }
    if (a.out || !a.gun || a.ammo < 1) return;
    a.cd = 0.3; a.ammo--;
    const z = target(w, a, CELL * 4.5);
    if (z) a.a = Math.atan2(z.y - a.y, z.x - a.x);
    w.sh.push({ n: ++w.shN, o: a.id, x: a.x + Math.cos(a.a) * (R + 4), y: a.y + Math.sin(a.a) * (R + 4), vx: Math.cos(a.a) * SHOT, vy: Math.sin(a.a) * SHOT, life: SHOT_LIFE });
  },

  bot(w, a, dt) {
    if (a.kind === 'z') return zombieBrain(w, a, dt);
    if (a.out) return [0, 0];
    a.want = 0;
    const z = target(w, a, CELL * 2.6);
    if (z && a.gun && a.ammo) G.action(w, a);
    const close = zombies(w).find((q) => C.dist(q, a) < CELL * 1.5);
    if (close && !(a.gun && a.ammo)) return C.flee(w, a, close, dt);
    let g = null;
    if (!a.gun) g = w.it.filter((i) => i.k === 'gun').sort((p, q) => C.dist(p, a) - C.dist(q, a))[0];
    if (!g && !w.ex.key) g = w.it.find((i) => i.k === 'key');
    if (!g && w.ex.key) { const [x, y] = C.centre(...w.ex.exit); g = { x, y }; }
    if (!g) return C.wander(w, a, dt);
    return C.seek(w, a, g.x, g.y, dt);
  },

  tick(w, dt) {
    let changed = false;
    const ex = w.ex, m = w.maze;
    for (const a of w.ac) {
      a.lunge = Math.max(0, (a.lunge || 0) - dt);
      if (a.kind === 'z') { a.wob = (a.wob || 0) + dt * 7; a.groan = Math.max(0, (a.groan || 0) - dt); if (a.down > 0) a.down = Math.max(0, a.down - dt); }
    }
    // Survivors pick things up and escape.
    for (const s of survivors(w)) {
      w.it = w.it.filter((it) => {
        if (Math.hypot(it.x - s.x, it.y - s.y) > R + 14) return true;
        if (it.k === 'ammo' && !s.gun) return true;
        if (it.k === 'key') { ex.key = 1; C.say(w, `${C.nameOf(w, s)} found the key. The gate is open!`); }
        if (it.k === 'gun') { if (s.gun) s.ammo += 3; else { s.gun = 1; s.ammo += 6; C.say(w, `${C.nameOf(w, s)} found a blaster`); } }
        if (it.k === 'ammo') s.ammo += 4;
        C.fx(w, 'ring', it.x, it.y, '#ffffff');
        return false;
      });
      const c = C.cellOf(m, s.x, s.y);
      if (ex.key && c[0] === ex.exit[0] && c[1] === ex.exit[1]) {
        s.out = 1; C.addPoints(w, s.id, 5); changed = true;
        C.fx(w, 'ring', s.x, s.y, '#86c9bb'); C.say(w, `${C.nameOf(w, s)} escaped! +5`);
      }
    }
    // More zombies climb out of the graves.
    ex.spawn -= dt;
    if (ex.spawn <= 0) {
      ex.spawn = SPAWN_EVERY;
      if (w.ac.filter((a) => a.kind === 'z' && !a.turned).length < MAX_Z) {
        const g = ex.graves[Math.floor(C.rnd(w) * ex.graves.length)];
        w.ac.push(newZ(w, g[0], g[1], 1.4)); C.fx(w, 'rise', g[0], g[1], ZGREEN);
      }
    }
    // Zombies catch survivors.
    const live = survivors(w);
    for (const z of w.ac) {
      if (z.kind !== 'z' || z.down > 0) continue;
      for (const s of live) if (s.kind === 'p' && !s.out && C.dist(s, z) < R * 2 - 3) {
        turn(w, s);
        if (z.turned) C.addPoints(w, z.id, 1);
        changed = true;
      }
    }
    // Blaster shots.
    for (const b of w.sh) {
      b.life -= dt;
      for (let j = 0; j < 4 && b.life > 0; j++) {
        b.x += (b.vx * dt) / 4; b.y += (b.vy * dt) / 4;
        if (C.hitWall(m, b.x, b.y, 3)) { b.life = 0; C.fx(w, 'splat', b.x, b.y, '#86c9bb'); break; }
        for (const z of w.ac) if (b.life > 0 && z.kind === 'z' && z.down <= 0 && C.dist(b, z) < R + 5) {
          b.life = 0; z.down = DOWN; z.mode = 'wander'; C.addPoints(w, b.o, 1); changed = true;
          C.fx(w, 'zap', z.x, z.y, '#86c9bb');
        }
      }
    }
    w.sh = w.sh.filter((b) => b.life > 0);
    // The round ends when nobody is left to escape, or at dawn.
    if (!survivors(w).length) {
      const out = w.ac.filter((a) => a.kind === 'p' && a.out).length, all = w.people.length;
      C.endRound(w, out === all ? 'Everyone escaped!' : out ? `${out} of ${all} escaped` : 'The zombies got everyone');
    } else if (w.clock >= ROUND_MAX) C.endRound(w, 'Sunrise! The zombies shuffle off to bed');
    return changed;
  },

  pack(a) {
    return [(a.gun ? 1 : 0) | (a.down > 0 ? 2 : 0) | (a.out ? 4 : 0) | (a.turned ? 8 : 0) | (a.groan > 0 ? 16 : 0) | (a.lunge > 0 ? 32 : 0) | (a.moving ? 64 : 0), a.kind === 'z' ? Math.ceil(a.down || 0) : a.ammo || 0];
  },
  extra(w) { return { key: w.ex.key, left: Math.max(0, Math.ceil(ROUND_MAX - (w.phase === 'play' ? w.clock : 0))) }; },
  board(w) { return { exit: w.ex.exit, graves: w.ex.graves, night: w.opts.night !== 'off' }; },

  draw(c, sc) {
    const ex = sc.b.ex, [gx, gy] = C.centre(...ex.exit), key = sc.s.x.key;
    C.drawMaze(c, sc, '#3d4a3a', '#b9a98a', 'rgba(255,255,255,.035)', (c) => {
      c.fillStyle = key ? '#86c9bb' : '#5a4a3c'; C.rr(c, gx - 22, gy - 22, 44, 44, 8);
      c.fillStyle = '#17181a'; c.font = '600 11px Fredoka, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(key ? 'EXIT' : 'LOCKED', gx, gy);
      for (const [x, y] of ex.graves) {
        c.fillStyle = '#6b5a45'; c.beginPath(); c.ellipse(x, y + 10, 16, 6, 0, 0, 7); c.fill();
        c.fillStyle = '#a7a9a3'; C.rr(c, x - 9, y - 14, 18, 24, 8); c.fillStyle = '#6b6e74'; c.fillRect(x - 1, y - 9, 2, 10); c.fillRect(x - 5, y - 5, 10, 2);
      }
    });
    for (const it of sc.it) drawItem(c, it, sc.time, sc.calm);
    for (const a of sc.ac) if (a.kind === 'z') drawZombie(c, a, sc.time, sc.calm);
    for (const a of sc.ac) if (a.kind === 'p' && a.alive && !(a.f & 4)) C.drawPerson(c, a, sc.time, { you: a.me, gun: a.f & 1, calm: sc.calm });
    for (const b of sc.sh) { c.fillStyle = '#86c9bb'; C.circ(c, b.x, b.y, 5); c.fillStyle = '#fff'; C.circ(c, b.x, b.y, 2.5); }
    C.drawFx(c, sc.parts);
    // Night: you only see near you, but zombie eyes glow in the dark.
    const me = sc.ac[sc.me];
    if (ex.night && me && me.kind === 'p' && !(me.f & 4) && sc.s.ph !== 'end') {
      const rad = CELL * 2.9, W = sc.b.cols * CELL, H = sc.b.rows * CELL;
      const g = c.createRadialGradient(me.x, me.y, rad * 0.55, me.x, me.y, rad);
      g.addColorStop(0, 'rgba(10,12,10,0)'); g.addColorStop(1, 'rgba(10,12,10,.8)');
      c.fillStyle = g; c.fillRect(-CELL, -CELL, W + 2 * CELL, H + 2 * CELL);
      for (const z of sc.ac) if (z.kind === 'z' && !(z.f & 2)) {
        const ca = Math.cos(z.a), sa = Math.sin(z.a); c.fillStyle = '#f3f07a';
        for (const s of [-1, 1]) C.circ(c, z.x + ca * 6 - sa * 4.5 * s, z.y + sa * 6 + ca * 4.5 * s, 2.2);
        if (z.f & 16 && Math.hypot(z.x - me.x, z.y - me.y) > rad * 0.6) { c.fillStyle = '#e8735f'; c.font = '700 16px Fredoka, system-ui, sans-serif'; c.textAlign = 'center'; c.fillText('!', z.x, z.y - 22); }
      }
    }
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x;
    const chips = [[x.key ? '#86c9bb' : '#e9b949', x.key ? 'Gate open' : 'Find the key', ''], ['#e8735f', 'Sunrise', `${x.left}s`]];
    let btn = { label: 'Blast', dim: 1, sub: 'Find a blaster' };
    if (me?.kind === 'z') btn = me.f & 32 ? { label: 'Lunge', dim: 1 } : { label: 'Lunge' };
    else if (me?.f & 4) btn = { label: 'Escaped', dim: 1 };
    else if (me?.f & 1) btn = me.v > 0 ? { label: 'Blast', n: Math.min(me.v, 12), max: Math.min(Math.max(me.v, 6), 12) } : { label: 'Blast', dim: 1, sub: 'Out of shots' };
    const tip = me?.kind === 'z' ? "You're a zombie now: catch the others (+1 each)" : me?.f & 4 ? 'You made it out. Watch the others' : '';
    return { chips, btn, tip };
  },
};

function newZ(w, x, y, down = 0) {
  return { id: `z${++w.ex.zn}`, kind: 'z', col: ZGREEN, x, y, a: Math.PI / 2, vx: 0, vy: 0, alive: 1, down, wob: C.rnd(w) * 6, mode: 'wander' };
}
const zombies = (w) => w.ac.filter((a) => a.kind === 'z' && a.down <= 0);
const survivors = (w) => w.ac.filter((a) => a.kind === 'p' && a.alive && !a.out);
function target(w, s, range) {
  let best = null, bd = range;
  for (const z of zombies(w)) { const d = C.dist(s, z); if (d < bd && C.sees(w.maze, s.x, s.y, z.x, z.y)) { bd = d; best = z; } }
  return best;
}
function turn(w, s) {
  s.kind = 'z'; s.turned = 1; s.gun = 0; s.ammo = 0; s.down = 1.6; s.mode = 'chase'; s.col = C.mix(ZGREEN, C.SEAT_COLOURS[s.seat % 6], 0.45);
  C.fx(w, 'eaten', s.x, s.y, s.col);
  C.say(w, `${C.nameOf(w, s)} got eaten and turned into a zombie!`);
}
function zombieBrain(w, z, dt) {
  if (z.down > 0) return [0, 0];
  let tg = null, bd = 1e9;
  for (const s of survivors(w)) {
    const d = C.dist(s, z);
    if (d < bd && (d < CELL * 1.3 || (d < SEE && C.sees(w.maze, z.x, z.y, s.x, s.y)))) { bd = d; tg = s; }
  }
  if (tg) { if (z.mode !== 'chase') z.groan = 0.8; z.mode = 'chase'; z.lx = tg.x; z.ly = tg.y; z.lost = 2.5; if (z.turned && z.cd <= 0 && bd < CELL * 1.2) G.action(w, z); }
  else if (z.mode === 'chase' && (z.lost -= dt) <= 0) z.mode = 'wander';
  return z.mode === 'chase' ? C.seek(w, z, z.lx, z.ly, dt) : C.wander(w, z, dt);
}

function drawZombie(c, z, time, calm) {
  c.save(); c.translate(z.x, z.y);
  const col = z.col;
  if (z.f & 2) {
    c.rotate(0.5); c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(2, 3, 17, 10, 0, 0, 7); c.fill();
    c.fillStyle = C.shade(col, 0.7); c.beginPath(); c.ellipse(0, 0, 16, 9, 0, 0, 7); c.fill(); c.rotate(-0.5);
    c.fillStyle = '#ffffff'; c.font = '600 11px Fredoka, system-ui, sans-serif'; c.textAlign = 'center';
    const zz = calm ? 0 : Math.sin(time * 3) * 2; c.fillText('z', 8, -12 + zz); c.fillText('z', 13, -19 - zz);
    if (z.v <= 1 && Math.floor(time * 8) % 2) { c.strokeStyle = '#f0a15b'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.stroke(); }
    c.restore(); return;
  }
  c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(2, 4, R + 2, R - 1, 0, 0, 7); c.fill();
  c.rotate(z.a + (calm ? 0 : Math.sin(time * 7 + z.x * 0.05) * 0.14));
  c.fillStyle = C.shade(col, 0.78); C.rr(c, 3, -12, 17, 5.5, 2.5); C.rr(c, 3, 6.5, 17, 5.5, 2.5);
  c.fillStyle = C.shade(col, 0.6); C.circ(c, 0, 0, R + 1); c.fillStyle = col; C.circ(c, -1, 0, R - 1.5);
  c.fillStyle = '#2d3a22'; C.circ(c, 5, -4.5, 3.4); C.circ(c, 5, 4.5, 3.4); c.fillStyle = '#f3f07a'; C.circ(c, 6, -4.5, 1.6); C.circ(c, 6, 4.5, 1.6);
  c.strokeStyle = '#2d3a22'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-5, -3); c.lineTo(-3, 0); c.lineTo(-5, 3); c.stroke();
  c.restore();
  if (z.me) { c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.arc(z.x, z.y, R + 5, 0, 7); c.stroke(); }
}
function drawItem(c, it, time, calm) {
  const b = calm ? 0 : Math.sin(time * 4 + it.x) * 2;
  c.save(); c.translate(it.x, it.y + b);
  if (it.k === 'key') { c.fillStyle = '#e9b949'; C.circ(c, 0, 0, 14); c.fillStyle = '#17181a'; C.circ(c, -4, 0, 4.5); c.fillRect(-1, -1.5, 10, 3); c.fillRect(5, 0, 2, 5); }
  else if (it.k === 'gun') { c.fillStyle = '#86c9bb'; C.circ(c, 0, 0, 14); c.fillStyle = '#17181a'; C.rr(c, -8, -4, 15, 6, 2); C.rr(c, -6, 0, 5, 7, 2); }
  else { c.fillStyle = '#f2cf6b'; C.circ(c, 0, 0, 12); c.fillStyle = '#17181a'; for (const x of [-4, 0, 4]) C.rr(c, x - 1.5, -5, 3, 10, 1.5); }
  c.restore();
}
/** Picture for the rules chart: zombie, snoring, key, gun, ammo, survivor. */
function icon(c, kind = 'zombie') {
  c.scale(1.8, 1.8);
  if (kind === 'zombie' || kind === 'snoring') drawZombie(c, { x: 0, y: 0, a: -0.5, col: ZGREEN, f: kind === 'snoring' ? 2 : 0, v: 5 }, 0, true);
  else if (kind === 'survivor') C.drawPerson(c, { x: 0, y: 0, a: -0.5, col: '#9dbbe8' }, 0, { calm: true });
  else drawItem(c, { k: kind, x: 0, y: 0 }, 0, true);
}


return { drawZombie, icon, default: G };
})();

// ---- public/arena/gem-heist.js
const __m17 = (() => {
const C = __m4;
// Gem Heist: an original Arcade maze game. Sneak past guard robots and their flashlights, grab gems
// and carry them back to the van. Stepping into a flashlight sends you back to the van and drops
// what you carry. Throw a decoy pebble to send the guards off to check the noise.

const { CELL, R } = C;
const THIEF = 112, GUARD = 52, GUARD_CHECK = 78, CONE = 2.4 * CELL, HALF = 0.56, ROUND_MAX = 90, DECOYS = 3;
const GEM_COLS = ['#9de0e6', '#e6a3c8'];

const G = {
  id: 'gem-heist', name: 'Gem Heist', cols: 7, rows: 11, open: 0.32,
  defaults: {}, choices: {},

  setup(w) {
    const van = [3, w.rows - 1], used = new Set();
    w.people.forEach((p, i) => { w.ac.push(C.person(w, p, van, { bag: [], decoys: DECOYS, hide: 0 })); });
    w.ac.forEach((a, i) => { a.x += (i % 3 - 1) * 10; });
    const d = C.bfs(w.maze, van), far = [...d.entries()].sort((p, q) => q[1] - p[1])[0][0];
    used.add(far);
    const pool = C.cellsBetween(w, van, 3, 1e9, used);
    const n = Math.min(pool.length, 8 + w.people.length * 2);
    for (let i = 0; i < n; i++) {
      const j = Math.floor(C.rnd(w) * pool.length), [cell] = pool.splice(j, 1);
      const [x, y] = C.centre(...cell); w.it.push({ n: ++w.itN, k: 'gem', x, y, v: 1 });
    }
    { const [x, y] = C.centre(...C.fromKey(far)); w.it.push({ n: ++w.itN, k: 'big', x, y, v: 3 }); }
    const gp = C.cellsBetween(w, van, 4, 1e9);
    const guards = Math.min(5, 2 + Math.ceil(w.people.length / 2));
    for (let i = 0; i < guards; i++) {
      const route = [0, 1, 2].map(() => C.centre(...gp[Math.floor(C.rnd(w) * gp.length)]));
      w.ac.push({ id: `g${i}`, kind: 'g', col: '#7b8aa3', x: route[0][0], y: route[0][1], a: 0, vx: 0, vy: 0, alive: 1, route, ri: 1, pause: 0, alert: 0, chk: null });
    }
    w.ex = { van, total: w.it.reduce((s, g) => s + g.v, 0) };
    C.say(w, 'Grab gems and bring them back to the van');
  },

  speed(w, a) {
    const k = C.SPEEDS[w.opts.speed] || 1;
    if (a.kind === 'p') return THIEF * k;
    return (a.chk ? GUARD_CHECK : GUARD) * k;
  },

  action(w, a) {
    if (a.kind !== 'p' || a.decoys < 1 || a.cd > 0) return;
    a.decoys--; a.cd = 0.5;
    let L = 0;
    while (L < CELL * 2.5 && !C.hitWall(w.maze, a.x + Math.cos(a.a) * (L + 6), a.y + Math.sin(a.a) * (L + 6), 4)) L += 6;
    const p = { n: ++w.itN, k: 'peb', x: a.x + Math.cos(a.a) * L, y: a.y + Math.sin(a.a) * L, life: 3.5 };
    w.it.push(p);
    C.fx(w, 'ring', p.x, p.y, '#ffffff');
    for (const g of guards(w)) if (C.dist(g, p) < CELL * 4.5) { g.chk = { x: p.x, y: p.y }; g.pause = 0; }
  },

  bot(w, a, dt) {
    if (a.kind === 'g') return guardBrain(w, a, dt);
    // Back off from a guard that's close and looking this way.
    const near = guards(w).find((g) => C.dist(g, a) < CELL * (a.bot === 'hard' ? 3 : 2.4) && Math.abs(C.angDiff(Math.atan2(a.y - g.y, a.x - g.x) - g.a)) < 1.1 && C.sees(w.maze, g.x, g.y, a.x, a.y));
    if (near) { if (a.decoys && a.cd <= 0 && C.rnd(w) < 0.02) G.action(w, a); return C.flee(w, a, near, dt); }
    const carried = a.bag.reduce((s, g) => s + g.v, 0), gems = w.it.filter((i) => i.k === 'gem' || i.k === 'big');
    if (carried >= 2 || (carried && !gems.length)) { const [x, y] = C.centre(...w.ex.van); return C.seek(w, a, x, y, dt); }
    const g = gems.sort((p, q) => C.dist(p, a) - C.dist(q, a))[0];
    return g ? C.seek(w, a, g.x, g.y, dt) : C.wander(w, a, dt);
  },

  tick(w, dt) {
    let changed = false;
    const m = w.maze, van = w.ex.van;
    w.it = w.it.filter((i) => i.k !== 'peb' || (i.life -= dt) > 0);
    for (const g of guards(w)) g.alert = Math.max(0, g.alert - dt);
    for (const a of thieves(w)) {
      a.hide = Math.max(0, a.hide - dt);
      w.it = w.it.filter((g) => {
        if ((g.k !== 'gem' && g.k !== 'big') || C.dist(g, a) > R + 12) return true;
        a.bag.push(g); C.fx(w, 'ring', g.x, g.y, g.k === 'big' ? '#e9b949' : GEM_COLS[g.n % 2]); return false;
      });
      const c = C.cellOf(m, a.x, a.y), inVan = c[0] === van[0] && c[1] === van[1];
      if (a.bag.length && inVan) {
        const v = a.bag.reduce((s, g) => s + g.v, 0);
        C.addPoints(w, a.id, v); a.bag = []; changed = true;
        C.fx(w, 'bank', a.x, a.y, '#e9b949'); C.say(w, `${C.nameOf(w, a)} banked ${v} ${v === 1 ? 'gem' : 'gems'}`);
      }
      if (a.hide || inVan) continue;
      for (const g of guards(w)) if (spots(w, g, a)) {
        g.alert = 1.4; g.pause = 1;
        const lost = a.bag.length;
        w.it.push(...a.bag); a.bag = [];
        C.fx(w, 'caught', a.x, a.y, '#e8735f');
        const [x, y] = C.centre(...van); a.x = x; a.y = y - 4; a.vx = a.vy = 0; a.hide = 2; a.fix = (a.fix || 0) + 1;
        C.say(w, lost ? `Spotted! ${C.nameOf(w, a)} dropped ${lost} ${lost === 1 ? 'gem' : 'gems'}` : `Spotted! ${C.nameOf(w, a)} goes back to the van`);
        break;
      }
    }
    const left = w.it.some((i) => i.k === 'gem' || i.k === 'big') || thieves(w).some((a) => a.bag.length);
    if (!left) {
      const bonus = Math.floor((ROUND_MAX - w.clock) / 10);
      for (const p of w.people) C.addPoints(w, p.id, bonus);
      C.endRound(w, `Clean sweep! +${bonus} time bonus each`); changed = true;
    } else if (w.clock >= ROUND_MAX) C.endRound(w, "Time's up! The van drives off");
    return changed;
  },

  pack(a) {
    if (a.kind === 'g') return [(a.alert > 0 ? 2 : 0) | (a.chk ? 4 : 0) | (a.pause > 0 ? 0 : 64), 0];
    return [(a.hide > 0 ? 1 : 0) | (a.moving ? 64 : 0), a.bag.reduce((s, g) => s + g.v, 0), a.decoys];
  },
  extra(w) { return { left: Math.max(0, Math.ceil(ROUND_MAX - (w.phase === 'play' ? w.clock : 0))) }; },
  board(w) { return { van: w.ex.van }; },

  draw(c, sc) {
    const [vx, vy] = C.centre(...sc.b.ex.van), m = sc.b.maze;
    C.drawMaze(c, sc, '#e7e1d3', '#5b4a6b', 'rgba(91,74,107,.06)', (c) => {
      c.fillStyle = '#9dbbe8'; C.rr(c, vx - 24, vy - 8, 48, 26, 7); c.fillStyle = '#cfe0f2'; C.rr(c, vx + 6, vy - 4, 14, 10, 3);
      c.fillStyle = '#17181a'; C.circ(c, vx - 14, vy + 18, 5); C.circ(c, vx + 14, vy + 18, 5);
      for (const p of sc.it) if (p.k === 'peb') {
        c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; c.beginPath(); c.arc(p.x, p.y, 8 + ((sc.time * 20) % 22), 0, 7); c.stroke();
        c.fillStyle = '#6b6e74'; C.circ(c, p.x, p.y, 4);
      }
      c.fillStyle = 'rgba(242,207,107,.34)';
      for (const g of sc.ac) if (g.kind === 'g') { const pts = cone(m, g); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); }
    });
    for (const g of sc.it) if (g.k === 'gem' || g.k === 'big') drawGem(c, g, sc.time, sc.calm);
    for (const g of sc.ac) if (g.kind === 'g') drawGuard(c, g);
    for (const a of sc.ac) if (a.kind === 'p') {
      if (a.f & 1 && Math.floor(sc.time * 8) % 2) continue;
      C.drawPerson(c, a, sc.time, { you: a.me, calm: sc.calm });
      for (let i = 0; i < Math.min(a.v, 5); i++) { c.fillStyle = GEM_COLS[i % 2]; C.circ(c, a.x - 8 + i * 4, a.y + R + 5, 3); }
    }
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const chips = [['#9de0e6', 'In bag', String(me?.v ?? 0)], ['#e8735f', 'Time', `${sc.s.x.left}s`]];
    const d = me?.w ?? 0;
    return { chips, btn: d ? { label: 'Decoy', n: d, max: DECOYS } : { label: 'Decoy', dim: 1, sub: 'None left' }, tip: '' };
  },
};

const guards = (w) => w.ac.filter((a) => a.kind === 'g');
const thieves = (w) => w.ac.filter((a) => a.kind === 'p');
function cone(m, g) {
  const pts = [[g.x, g.y]];
  for (let k = -8; k <= 8; k++) {
    const a = g.a + (k / 8) * HALF; let L = 0;
    while (L < CONE && !C.hitWall(m, g.x + Math.cos(a) * L, g.y + Math.sin(a) * L, 1)) L += 6;
    pts.push([g.x + Math.cos(a) * L, g.y + Math.sin(a) * L]);
  }
  return pts;
}
function spots(w, g, p) {
  const d = C.dist(g, p);
  if (d < R * 2) return true;
  return d < CONE && Math.abs(C.angDiff(Math.atan2(p.y - g.y, p.x - g.x) - g.a)) < HALF && C.sees(w.maze, g.x, g.y, p.x, p.y);
}
function guardBrain(w, g, dt) {
  if (g.pause > 0) { g.pause -= dt; g.a = C.angDiff(g.a + dt * 1.6); return [0, 0]; }
  if (g.chk) { if (C.dist(g, g.chk) < 10) { g.chk = null; g.pause = 1.4; return [0, 0]; } return C.seek(w, g, g.chk.x, g.chk.y, dt); }
  const t = g.route[g.ri];
  if (Math.hypot(t[0] - g.x, t[1] - g.y) < 8) { g.ri = (g.ri + 1) % g.route.length; g.pause = 0.8; return [0, 0]; }
  return C.seek(w, g, t[0], t[1], dt);
}
function drawGuard(c, g) {
  c.save(); c.translate(g.x, g.y);
  c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(2, 4, R + 1, R - 2, 0, 0, 7); c.fill();
  c.rotate(g.a); c.fillStyle = '#55607a'; C.rr(c, -13, -13, 26, 26, 7); c.fillStyle = '#7b8aa3'; C.rr(c, -11, -11, 22, 22, 6); c.fillStyle = '#f2cf6b'; C.rr(c, 4, -8, 6, 16, 3);
  c.restore();
  if (g.f & 2) { c.fillStyle = '#e8735f'; c.font = '700 18px Fredoka, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', g.x, g.y - 24); }
  else if (g.f & 4) { c.fillStyle = '#17181a'; c.font = '700 15px Fredoka, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', g.x, g.y - 24); }
}
function drawGem(c, g, time, calm) {
  const b = calm ? 0 : Math.sin(time * 3 + g.x) * 1.5, s = g.k === 'big' ? 13 : 9, col = g.k === 'big' ? '#e9b949' : GEM_COLS[g.n % 2];
  c.save(); c.translate(g.x, g.y + b);
  c.fillStyle = C.shade(col, 0.7); c.beginPath(); c.moveTo(0, -s); c.lineTo(s, 0); c.lineTo(0, s * 1.1); c.lineTo(-s, 0); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(0, -s); c.lineTo(s * 0.6, -1); c.lineTo(0, s * 0.5); c.lineTo(-s * 0.6, -1); c.fill();
  c.restore();
}
/** Picture for the rules chart: gem, big, guard, decoy. */
function icon(c, kind = 'gem') {
  c.scale(1.8, 1.8);
  if (kind === 'guard') drawGuard(c, { x: 0, y: 0, a: 0, f: 0 });
  else if (kind === 'decoy') { c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.stroke(); c.fillStyle = '#9b9ea4'; C.circ(c, 0, 0, 5); }
  else drawGem(c, { x: 0, y: 0, k: kind, n: 0 }, 0, true);
}


return { cone, icon, default: G };
})();

// ---- public/arena/yeti-tag.js
const __m18 = (() => {
const C = __m4;
// Yeti Tag: freeze tag in a snowy maze, an original Arcade game. One player is the Yeti; a touch
// freezes you into an ice block. Stand next to a frozen friend for a second to thaw them. The Yeti
// wins the round by freezing everyone; runners still free when time runs out score. Everyone gets
// a turn as the Yeti: it moves to the next seat each round.

const { CELL, R } = C;
const RUN = 116, YETI = 112, DASH = 1.8, DASH_T = 0.45, DASH_CD = 3, THAW = 1, ROUND_MAX = 60;

const G = {
  id: 'yeti-tag', name: 'Yeti Tag', cols: 7, rows: 11, open: 0.5,
  defaults: {}, choices: {},

  setup(w) {
    const yi = (w.round - 1) % w.people.length;
    const spots = C.cellsBetween(w, [3, w.rows - 1], 0, 3).slice(0, 8);
    w.people.forEach((p, i) => {
      if (i === yi) w.ac.push(C.person(w, p, [3, 1], { kind: 'y', col: '#f4f7f9', a: Math.PI / 2, dash: 0, frozen: 0 }));
      else w.ac.push(C.person(w, p, spots[i % spots.length], { frozen: 0, thaw: 0, imm: 0, dash: 0 }));
    });
    w.ex = { yeti: w.people[yi].id };
    C.say(w, `${w.people[yi].name.split(' ')[0]} is the Yeti! Run!`);
  },

  speed(w, a) { return (a.kind === 'y' ? YETI : RUN) * (a.dash > 0 ? DASH : 1) * (C.SPEEDS[w.opts.speed] || 1); },

  action(w, a) { if (a.cd > 0 || a.frozen) return; a.dash = DASH_T; a.cd = DASH_CD + (a.kind === 'y' ? 0.4 : 0); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const Y = yeti(w);
    if (a.kind === 'y') {
      const tg = runners(w).filter((p) => !p.frozen && !p.imm).sort((p, q) => C.dist(p, a) - C.dist(q, a))[0];
      if (!tg) return C.wander(w, a, dt);
      if (a.cd <= 0 && C.dist(tg, a) < CELL * 1.8 && C.sees(w.maze, a.x, a.y, tg.x, tg.y)) G.action(w, a);
      return C.seek(w, a, tg.x, tg.y, dt);
    }
    if (C.dist(a, Y) < CELL * 2.6) { if (a.cd <= 0 && C.dist(a, Y) < CELL * 1.2) G.action(w, a); return C.flee(w, a, Y, dt); }
    const f = runners(w).filter((q) => q.frozen).sort((p, q) => C.dist(p, a) - C.dist(q, a))[0];
    if (f && C.dist(f, Y) > CELL * 1.5) return C.seek(w, a, f.x, f.y, dt);
    return C.wander(w, a, dt);
  },

  tick(w, dt) {
    let changed = false;
    const Y = yeti(w), rs = runners(w);
    for (const a of w.ac) { a.dash = Math.max(0, (a.dash || 0) - dt); a.imm = Math.max(0, (a.imm || 0) - dt); }
    const free = rs.filter((p) => !p.frozen);
    for (const f of rs) {
      if (!f.frozen) continue;
      const by = free.filter((p) => C.dist(p, f) < R * 2 + 8);
      f.thaw = by.length ? f.thaw + dt : Math.max(0, f.thaw - dt * 0.5);
      if (f.thaw >= THAW) {
        f.frozen = 0; f.thaw = 0; f.imm = 1.5; f.fix = (f.fix || 0) + 1;
        C.addPoints(w, by[0].id, 1); changed = true;
        C.fx(w, 'thaw', f.x, f.y, '#9fd3ec'); C.say(w, `${C.nameOf(w, by[0])} thawed ${C.nameOf(w, f)}`);
      }
    }
    for (const p of rs) if (!p.frozen && !p.imm && C.dist(p, Y) < R + 16) {
      p.frozen = 1; p.thaw = 0; p.vx = p.vy = 0; C.addPoints(w, Y.id, 1); changed = true;
      C.fx(w, 'freeze', p.x, p.y, '#9fd3ec'); C.say(w, `${C.nameOf(w, p)} is frozen!`);
    }
    if (rs.length && rs.every((p) => p.frozen)) { C.addPoints(w, Y.id, 2); C.endRound(w, 'The Yeti froze everyone! +2'); changed = true; }
    else if (w.clock >= ROUND_MAX) {
      const still = rs.filter((p) => !p.frozen);
      for (const p of still) C.addPoints(w, p.id, 2);
      C.endRound(w, `Time! ${still.length} still free, +2 each`); changed = true;
    }
    return changed;
  },

  pack(a) { return [(a.frozen ? 1 : 0) | (a.dash > 0 ? 2 : 0) | (a.imm > 0 ? 4 : 0) | (a.moving ? 64 : 0), Math.round((a.thaw || 0) * 10), Math.ceil(a.cd || 0)]; },
  extra(w) { return { left: Math.max(0, Math.ceil(ROUND_MAX - (w.phase === 'play' ? w.clock : 0))), free: runners(w).filter((p) => !p.frozen).length, of: runners(w).length }; },
  board(w) { return { yeti: w.ex.yeti }; },

  draw(c, sc) {
    C.drawMaze(c, sc, '#eef4f7', '#9fc6dc', 'rgba(159,198,220,.14)');
    for (const p of sc.ac) {
      if (p.kind === 'y') { drawYeti(c, p, sc.time, sc.calm); continue; }
      C.drawPerson(c, p, sc.time, { you: p.me, calm: sc.calm });
      if (p.f & 1) {
        c.fillStyle = 'rgba(170,220,240,.72)'; C.rr(c, p.x - 17, p.y - 17, 34, 34, 8); c.fillStyle = 'rgba(255,255,255,.7)'; C.rr(c, p.x - 12, p.y - 13, 6, 14, 3);
        if (p.v > 0) { c.strokeStyle = '#e9b949'; c.lineWidth = 3; c.beginPath(); c.arc(p.x, p.y, 21, -Math.PI / 2, -Math.PI / 2 + (p.v / 10) * Math.PI * 2); c.stroke(); }
      } else if (p.f & 4 && Math.floor(sc.time * 8) % 2) { c.strokeStyle = '#9fd3ec'; c.lineWidth = 2; c.beginPath(); c.arc(p.x, p.y, R + 6, 0, 7); c.stroke(); }
      if (p.f & 2 && !sc.calm) dashLines(c, p, R);
    }
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x;
    const chips = [['#9fd3ec', 'Free', `${x.free}/${x.of}`], ['#e8735f', 'Time', `${x.left}s`]];
    const tip = me?.kind === 'y' ? "You're the Yeti! Freeze everyone" : me?.f & 1 ? 'Frozen! Wait for a friend to thaw you' : '';
    return { chips, btn: me && me.w > 0 ? { label: 'Dash', dim: 1, sub: `${me.w}s` } : { label: 'Dash' }, tip };
  },
};

const yeti = (w) => w.ac.find((a) => a.kind === 'y');
const runners = (w) => w.ac.filter((a) => a.kind === 'p');
function dashLines(c, p, r) {
  const ca = Math.cos(p.a), sa = Math.sin(p.a);
  c.strokeStyle = 'rgba(127,176,214,.6)'; c.lineWidth = 3;
  for (const s of [-1, 1]) { c.beginPath(); c.moveTo(p.x - ca * (r + 6) - sa * 8 * s, p.y - sa * (r + 6) + ca * 8 * s); c.lineTo(p.x - ca * (r + 18) - sa * 8 * s, p.y - sa * (r + 18) + ca * 8 * s); c.stroke(); }
}
function drawYeti(c, Y, time, calm) {
  c.save(); c.translate(Y.x, Y.y);
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(3, 5, 19, 15, 0, 0, 7); c.fill();
  c.fillStyle = '#c9d6de';
  for (let k = 0; k < 9; k++) { const a = (k / 9) * Math.PI * 2 + (calm ? 0 : Math.sin(time * 6) * 0.05); C.circ(c, Math.cos(a) * 13, Math.sin(a) * 13, 7); }
  c.fillStyle = '#f4f7f9'; C.circ(c, 0, 0, 15);
  const ca = Math.cos(Y.a), sa = Math.sin(Y.a);
  c.fillStyle = '#7fb0d6'; C.circ(c, ca * 5, sa * 5, 8.5);
  for (const s of [-1, 1]) { c.fillStyle = '#fff'; C.circ(c, ca * 7 - sa * 4 * s, sa * 7 + ca * 4 * s - 1, 2.8); c.fillStyle = '#17181a'; C.circ(c, ca * 8 - sa * 4 * s, sa * 8 + ca * 4 * s - 1, 1.4); }
  c.restore();
  if (Y.f & 2 && !calm) dashLines(c, Y, 20);
  if (Y.me) { c.strokeStyle = '#e255b4'; c.lineWidth = 2.5; c.beginPath(); c.arc(Y.x, Y.y, 25, 0, 7); c.stroke(); }
}
/** Picture for the rules chart: yeti, frozen, runner. */
function icon(c, kind = 'yeti') {
  c.scale(1.6, 1.6);
  if (kind === 'yeti') { drawYeti(c, { x: 0, y: 0, a: Math.PI / 2, f: 0 }, 0, true); return; }
  C.drawPerson(c, { x: 0, y: 0, a: Math.PI / 2, col: '#f2cf6b' }, 0, { calm: true });
  if (kind === 'frozen') { c.fillStyle = 'rgba(170,220,240,.72)'; C.rr(c, -17, -17, 34, 34, 8); c.fillStyle = 'rgba(255,255,255,.7)'; C.rr(c, -12, -13, 6, 14, 3); }
}


return { drawYeti, icon, default: G };
})();

// ---- public/arena/flag-raid.js
const __m19 = (() => {
const C = __m4;
// Flag Raid: capture the flag in a maze, an original Arcade game. Two teams, a flag at each end.
// Sneak into the other half, grab their flag and carry it home. On their side a tag sends you back
// to your base and their flag goes home; on your own side you do the tagging.

const { CELL, R } = C;
const RUN = 116, CARRY = 104, DASH = 1.8, DASH_T = 0.45, DASH_CD = 3, JAIL = 2, ROUND_MAX = 120;
const TEAM = [{ name: 'Blue', col: '#7ea4d8', ground: 'rgba(157,187,232,.25)' }, { name: 'Gold', col: '#e9b949', ground: 'rgba(242,207,107,.22)' }];
const SHADES = [['#9dbbe8', '#7ea4d8', '#bcd2f0'], ['#f2cf6b', '#e0b94a', '#f6dd96']];

const G = {
  id: 'flag-raid', name: 'Flag Raid', cols: 7, rows: 12, open: 0.4,
  defaults: {}, choices: {},

  setup(w) {
    w.tw = w.tw || [0, 0];
    const home = [C.centre(3, w.rows - 1), C.centre(3, 0)];
    const spots = [[2, w.rows - 1], [4, w.rows - 1], [1, w.rows - 2], [5, w.rows - 2], [3, w.rows - 2]];
    // Bots on a team of 1 or 2 all raid; the third bot on a team stays back to guard.
    const sizes = [0, 0];
    w.people.forEach((p, i) => {
      const team = i % 2, k = sizes[team]++;
      const cell = team === 0 ? spots[k % 5] : [spots[k % 5][0], w.rows - 1 - spots[k % 5][1]];
      w.ac.push(C.person(w, p, cell, { team, col: SHADES[team][k % 3], role: k === 2 ? 'def' : 'atk', home: cell, jail: 0, dash: 0, a: team ? Math.PI / 2 : -Math.PI / 2 }));
    });
    // An odd number of players: a helper bot evens the teams (it scores nothing).
    if (sizes[0] !== sizes[1]) {
      const team = sizes[0] < sizes[1] ? 0 : 1, k = sizes[team]++;
      const cell = team === 0 ? spots[k % 5] : [spots[k % 5][0], w.rows - 1 - spots[k % 5][1]];
      w.ac.push(C.person(w, { id: 'helper', seat: 5, bot: 'medium' }, cell, { team, col: SHADES[team][k % 3], role: 'atk', home: cell, jail: 0, dash: 0, name: 'Helper', bot: 'medium' }));
    }
    w.ex = { home, flag: [{ x: home[0][0], y: home[0][1], by: null }, { x: home[1][0], y: home[1][1], by: null }], mid: (w.rows * CELL) / 2 };
    C.say(w, w.round === 1 ? 'Grab their flag and bring it home' : 'Next raid!');
  },

  speed(w, a) { return (w.ex.flag[1 - a.team].by === a.id ? CARRY : RUN) * (a.dash > 0 ? DASH : 1) * (C.SPEEDS[w.opts.speed] || 1); },
  action(w, a) { if (a.cd > 0 || a.jail > 0) return; a.dash = DASH_T; a.cd = DASH_CD; },

  bot(w, a, dt) {
    if (a.jail > 0) return [0, 0];
    const et = 1 - a.team, ef = w.ex.flag[et], foes = w.ac.filter((q) => q.team === et && q.jail <= 0);
    if (ef.by === a.id) {
      const d = foes.find((q) => !enemySide(w, q) && C.dist(q, a) < CELL);
      const [hx, hy] = w.ex.home[a.team];
      return d && enemySide(w, a) ? C.flee(w, a, d, dt) : C.seek(w, a, hx, hy, dt);
    }
    if (a.role === 'def') {
      // Guard near your flag: chase an invader who gets close to it or has it.
      const [fx, fy] = w.ex.home[a.team], of = w.ex.flag[a.team];
      const inv = foes.filter((q) => enemySide(w, q) && (of.by === q.id || Math.hypot(q.x - fx, q.y - fy) < CELL * 3)).sort((p, q) => C.dist(p, a) - C.dist(q, a))[0];
      if (inv) { if (C.dist(inv, a) < CELL * 1.4 && a.cd <= 0) G.action(w, a); return C.seek(w, a, inv.x, inv.y, dt); }
      const [hx, hy] = w.ex.home[a.team];
      return C.seek(w, a, hx + (a.seat % 3 - 1) * CELL, a.team === 0 ? hy - CELL * 2 : hy + CELL * 2, dt);
    }
    if (enemySide(w, a)) {
      // Dash past a guard; only back off when one is right on you.
      const th = foes.find((q) => !enemySide(w, q) && C.dist(q, a) < CELL * 1.5);
      if (th && a.cd <= 0) G.action(w, a);
      if (th && C.dist(th, a) < CELL * 0.8 && C.dist(ef, a) > CELL && C.rnd(w) < 0.5) return C.flee(w, a, th, dt);
    }
    return C.seek(w, a, ef.x, ef.y, dt);
  },

  tick(w, dt) {
    let changed = false;
    const { flag, home } = w.ex;
    for (const a of w.ac) {
      a.dash = Math.max(0, (a.dash || 0) - dt);
      if (a.jail > 0) { a.jail = Math.max(0, a.jail - dt); if (!a.jail) a.fix = (a.fix || 0) + 1; continue; }
      const ef = flag[1 - a.team];
      if (!ef.by && Math.hypot(ef.x - a.x, ef.y - a.y) < R + 12) { ef.by = a.id; a.dash = 0.7; a.cd = DASH_CD; C.say(w, `${C.nameOf(w, a)} has the ${TEAM[1 - a.team].name} flag!`); }
      if (ef.by === a.id) {
        ef.x = a.x; ef.y = a.y - 14;
        const [hx, hy] = home[a.team];
        if (Math.hypot(hx - a.x, hy - a.y) < CELL * 0.5) {
          w.tw[a.team]++; C.addPoints(w, a.id, 3); changed = true;
          C.fx(w, 'score', a.x, a.y, TEAM[a.team].col);
          C.endRound(w, `${TEAM[a.team].name} scores! ${C.nameOf(w, a)} +3`);
          return true;
        }
      }
    }
    for (const a of w.ac) for (const b of w.ac) {
      if (a.team !== 0 || b.team !== 1 || a.jail > 0 || b.jail > 0 || C.dist(a, b) > R * 2 || safe(w, a) || safe(w, b)) continue;
      if (enemySide(w, a)) { send(w, a); tagPoint(w, b); C.say(w, `${C.nameOf(w, b)} tagged ${C.nameOf(w, a)}`); changed = true; }
      else if (enemySide(w, b)) { send(w, b); tagPoint(w, a); C.say(w, `${C.nameOf(w, a)} tagged ${C.nameOf(w, b)}`); changed = true; }
    }
    if (w.clock >= ROUND_MAX) C.endRound(w, 'Time! Nobody got through');
    return changed;
  },

  // First team to the target, or after plenty of raids the team ahead.
  over(w) { return w.tw.some((n) => n >= w.opts.rounds) || w.round >= w.opts.rounds * 3; },
  finish(w) {
    const t = w.tw[0] > w.tw[1] ? 0 : w.tw[1] > w.tw[0] ? 1 : -1;
    w.winners = t < 0 ? w.people.map((p) => p.id) : w.people.filter((p) => p.seat % 2 === t).map((p) => p.id);
  },

  pack(a) { return [(a.jail > 0 ? 1 : 0) | (a.dash > 0 ? 2 : 0) | (a.moving ? 64 : 0) | (a.team ? 128 : 0), Math.ceil(a.cd || 0)]; },
  extra(w) { return { tw: w.tw, fl: w.ex.flag.map((f) => [C.r1(f.x), C.r1(f.y), f.by ? 1 : 0]), left: Math.max(0, Math.ceil(ROUND_MAX - (w.phase === 'play' ? w.clock : 0))) }; },
  board(w) { return { home: w.ex.home, mid: w.ex.mid }; },

  draw(c, sc) {
    const { home, mid } = sc.b.ex, W = sc.b.cols * CELL;
    C.drawMaze(c, sc, '#e9eee4', '#7d8a9a', 'rgba(0,0,0,.03)', (c) => {
      c.fillStyle = TEAM[1].ground; c.fillRect(0, 0, W, mid); c.fillStyle = TEAM[0].ground; c.fillRect(0, mid, W, mid);
      c.strokeStyle = 'rgba(23,24,26,.35)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(0, mid); c.lineTo(W, mid); c.stroke(); c.setLineDash([]);
      home.forEach(([x, y], t) => { c.fillStyle = 'rgba(255,255,255,.45)'; C.circ(c, x, y, CELL * 0.75); c.strokeStyle = TEAM[t].col; c.lineWidth = 3; c.setLineDash([6, 5]); c.beginPath(); c.arc(x, y, CELL * 0.75, 0, 7); c.stroke(); c.setLineDash([]); });
    });
    for (const p of sc.ac) {
      if (p.f & 1) c.globalAlpha = 0.35;
      C.drawPerson(c, p, sc.time, { you: p.me, calm: sc.calm });
      c.globalAlpha = 1;
      if (p.f & 2 && !sc.calm) { c.strokeStyle = 'rgba(23,24,26,.3)'; c.lineWidth = 3; c.beginPath(); c.arc(p.x, p.y, R + 5, p.a + 2.4, p.a + 3.9); c.stroke(); }
    }
    sc.s.x.fl.forEach(([x, y], t) => drawFlag(c, x, y, t, sc.time, sc.calm));
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], tw = sc.s.x.tw, mine = me ? (me.f & 128 ? 1 : 0) : 0;
    const chips = [[TEAM[0].col, 'Blue', String(tw[0]), mine === 0], [TEAM[1].col, 'Gold', String(tw[1]), mine === 1], ['#e8735f', 'Time', `${sc.s.x.left}s`]];
    const tip = me ? `You're on ${TEAM[mine].name}. First to ${sc.b.rounds}` : '';
    return { chips, btn: me && me.v > 0 ? { label: 'Dash', dim: 1, sub: `${me.v}s` } : { label: 'Dash' }, tip, teams: true };
  },
};

// Tags score +1, up to 3 a round each, so guarding can't farm points.
function tagPoint(w, a) { a.tags = (a.tags || 0) + 1; if (a.tags <= 3) C.addPoints(w, a.id, 1); }
// The ring round each flag is safe: nobody can be tagged inside it, so guards can't camp the flag.
const safe = (w, p) => { const [x, y] = w.ex.home[1 - p.team]; return Math.hypot(p.x - x, p.y - y) < CELL * 0.75; };
const enemySide = (w, p) => (p.team === 0 ? p.y < w.ex.mid : p.y > w.ex.mid);
function send(w, p) {
  const ef = w.ex.flag[1 - p.team];
  if (ef.by === p.id) { ef.by = null; [ef.x, ef.y] = w.ex.home[1 - p.team]; }
  C.fx(w, 'tag', p.x, p.y, p.col);
  [p.x, p.y] = C.centre(...p.home); p.vx = p.vy = 0; p.jail = JAIL; p.fix = (p.fix || 0) + 1; p.path = null;
}
function drawFlag(c, x, y, t, time = 0, calm = false) {
  c.fillStyle = '#17181a'; c.fillRect(x - 1.5, y - 12, 3, 24);
  c.fillStyle = TEAM[t].col; const wv = calm ? 0 : Math.sin(time * 6) * 2;
  c.beginPath(); c.moveTo(x + 1.5, y - 12); c.lineTo(x + 18, y - 6 + wv); c.lineTo(x + 1.5, y); c.fill();
}
/** Picture for the rules chart: flag, blue, safe. */
function icon(c, kind = 'flag') {
  c.scale(1.8, 1.8);
  if (kind === 'safe') { c.strokeStyle = TEAM[0].col; c.lineWidth = 3; c.setLineDash([6, 5]); c.beginPath(); c.arc(0, 0, 18, 0, 7); c.stroke(); c.setLineDash([]); drawFlag(c, -4, 2, 0, 0, true); }
  else if (kind === 'blue') C.drawPerson(c, { x: 0, y: 0, a: -0.5, col: '#9dbbe8' }, 0, { calm: true });
  else drawFlag(c, -4, 2, 1, 0, true);
}


return { TEAM, drawFlag, icon, default: G };
})();

// ---- scripts/scorekeeper-chase/entry.js
const __m0 = (() => {
const { floatStick, readPad, buzz } = __m1;
const { ACTION } = __m2;
const C = __m4;
const zombie = __m16.default;
const heist = __m17.default;
const yeti = __m18.default;
const flag = __m19.default;
// The maze chase games (Zombie Escape, Gem Heist, Yeti Tag, Flag Raid) on one tablet or phone, for
// the scorekeeper's "Play on this phone": 1 to 4 people round the same screen, each with their own
// pad and action button (players 2 and 4 sit across, so their buttons are upside down for them).
// Computer players fill the rest. Same world and rules as House Rules.
// Built into the scorekeeper's maze-chase.js by scripts/scorekeeper-chase/build.mjs.
// window.MazeChase.play(container, { game, names, rounds, speed, bots, onDone(result) })
//   result: { points: [per person], winners: [indexes], botWon }

const GAMES = { 'zombie-escape': zombie, 'gem-heist': heist, 'yeti-tag': yeti, 'flag-raid': flag, ...Object.fromEntries(ACTION.map((g) => [g.id, g])) };
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEYS = [
  { up: 'w', down: 's', left: 'a', right: 'd', fire: [' ', 'f'] },
  { up: 'arrowup', down: 'arrowdown', left: 'arrowleft', right: 'arrowright', fire: ['enter', '/'] },
];
const BOT_NAMES = ['Rex', 'Pip', 'Juno', 'Ziggy', 'Moss'];
const FX = { ring: 0, thaw: 0, splat: 6, zap: 14, eaten: 18, rise: 10, caught: 14, bank: 16, freeze: 14, score: 20, tag: 12 };

function play(container, o) {
  const G = GAMES[o.game];
  const humans = o.names.slice(0, 4);
  const want = G.want || { 'zombie-escape': 2, 'gem-heist': 2, 'yeti-tag': 4, 'flag-raid': 4 }[G.id];
  const botCount = o.bots != null ? o.bots : Math.max(0, want - humans.length);
  const people = [...humans.map((n, i) => ({ id: `p${i}`, name: n })), ...Array.from({ length: botCount }, (_, i) => ({ id: `bot${i}`, name: BOT_NAMES[i] || 'Bot', bot: o.botLevel || 'easy' }))];
  const w = C.create(G, people, { rounds: o.rounds, speed: o.speed, night: 'off' }, Math.floor(Math.random() * 1e9));
  w.clock = -1;
  container.textContent = '';
  const box = document.createElement('div');
  box.className = 'sk-arena sk-chase';
  const ctl = (i) => `<div class="ska-ctl ${i % 2 ? 'flip' : ''}" data-p="${i}" style="--c:${C.SEAT_COLOURS[i]}"><div class="ska-pad"><span></span></div><div class="ska-name">${esc(humans[i])}<b>0</b><button class="ska-swap" type="button" aria-label="Swap sides for ${esc(humans[i])}: pad and button" title="Swap sides"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 7h12l-3-3M17 17H5l3 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><button class="ska-fire" type="button">Go</button></div>`;
  const top = humans.map((_, i) => i).filter((i) => i % 2 === 1), bottom = humans.map((_, i) => i).filter((i) => i % 2 === 0);
  box.innerHTML = `<div class="ska-row top">${top.map(ctl).join('')}</div><div class="ska-say"></div><div class="ska-box"><canvas></canvas><div class="ska-mid"></div></div><div class="ska-row">${bottom.map(ctl).join('')}</div>`;
  container.appendChild(box);
  const cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), mid = box.querySelector('.ska-mid'), sayEl = box.querySelector('.ska-say');
  const sticks = humans.map(() => [0, 0]);
  const keys = new Set();
  box.querySelectorAll('.ska-ctl').forEach((c) => {
    const i = Number(c.dataset.p), pad = c.querySelector('.ska-pad'), knob = pad.querySelector('span'), flip = i % 2 === 1;
    // A floating stick: thumb down anywhere on your own strip (not just the ring) and slide.
    // Your strip is turned round if you sit across the table; the push still reads in screen directions.
    floatStick({ zone: c, base: pad, knob, flip, onMove: (v) => { sticks[i] = v; } });
    const key = `sk.mhSwap${i}`; // the same left/right choice as Maze Hunters, per seat
    try { c.classList.toggle('swap', localStorage.getItem(key) === '1'); } catch { /* private mode */ }
    c.querySelector('.ska-swap').addEventListener('click', () => { const on = !c.classList.contains('swap'); c.classList.toggle('swap', on); try { localStorage.setItem(key, on ? '1' : '0'); } catch { /* private mode */ } });
    const fb = c.querySelector('.ska-fire');
    fb.addEventListener('pointerdown', (e) => { e.preventDefault(); fb.classList.add('on'); buzz(); press(i); });
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) fb.addEventListener(ev, () => fb.classList.remove('on'));
  });
  const onKey = (e) => {
    if (!box.isConnected) return;
    const k = e.key.toLowerCase();
    const who = KEYS.findIndex((m, i) => i < humans.length && Object.values(m).flat().includes(k));
    if (who < 0) return;
    e.preventDefault();
    if (e.type === 'keydown') { if (KEYS[who].fire.includes(k)) { if (!e.repeat) press(who); } else keys.add(k); }
    else keys.delete(k);
  };
  addEventListener('keydown', onKey); addEventListener('keyup', onKey);
  const actorOf = (i) => w.ac.find((a) => a.id === `p${i}`);
  function press(i) { const a = actorOf(i); if (a && a.alive && w.phase === 'play') G.action(w, a); }
  const padWas = humans.map(() => false);
  function inputFor(i) {
    let [x, y] = sticks[i];
    // Controller i steers player i (left stick or d-pad; A, a shoulder or a trigger for the button).
    const gp = readPad(i);
    if (gp) { x += gp.x; y += gp.y; if (gp.act && !padWas[i]) press(i); padWas[i] = gp.act; }
    const m = KEYS[i];
    if (m) { if (keys.has(m.left)) x -= 1; if (keys.has(m.right)) x += 1; if (keys.has(m.up)) y -= 1; if (keys.has(m.down)) y += 1; }
    const d = Math.hypot(x, y);
    return d > 1 ? [x / d, y / d] : [x, y];
  }
  const still = (a) => a.frozen || a.jail > 0 || a.out || (a.kind === 'z' && a.down > 0);

  let last = 0, lastFx = 0, parts = [], done = false, raf = 0;
  function frame(now) {
    raf = 0;
    if (!box.isConnected) { removeEventListener('keydown', onKey); removeEventListener('keyup', onKey); return; }
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now;
    if (w.phase === 'play') humans.forEach((_, i) => { const a = actorOf(i); if (a && a.alive && !still(a)) { const [ix, iy] = inputFor(i); a.moving = ix || iy ? 1 : 0; C.steer(G, w, a, ix, iy, dt); } });
    C.step(G, w, dt);
    for (const f of w.fx) if (f.n > lastFx) { lastFx = f.n; burst(f); }
    paint(now, dt);
    hud();
    if (w.over && !done) { done = true; setTimeout(finish, 600); }
    raf = requestAnimationFrame(frame);
  }
  function burst(f) {
    parts.push({ ring: true, x: f.x, y: f.y, r: 4, c: f.c || '#ffffff', life: 0.45 });
    const n = f.k in FX ? FX[f.k] : 10;
    if (!n || reduce()) return;
    for (let j = 0; j < n; j++) { const a = Math.random() * 7, v = 50 + Math.random() * 130; parts.push({ x: f.x, y: f.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: j % 3 ? f.c : '#ffffff', life: 0.4 + Math.random() * 0.4, r: 2.5 + Math.random() * 3 }); }
  }
  function scene(now) {
    const s = C.snap(G, w), b = C.board(G, w);
    b.ex = { ...b.ex, night: false };
    const ac = s.ac.map((t) => ({ x: t[0], y: t[1], a: t[2], kind: t[4], col: t[5], alive: t[6], f: t[7] || 0, v: t[8] || 0, w: t[9] || 0, moving: (t[7] || 0) & 64 }));
    humans.forEach((_, i) => { const k = w.ac.findIndex((a) => a.id === `p${i}`); if (k >= 0) { ac[k].moving = w.ac[k].moving; if (w.phase === 'count') ac[k].me = true; } });
    return { b, s, ac, sh: s.sh.map(([, x, y]) => ({ x, y })), it: s.it.map(([n, k, x, y]) => ({ n, k, x, y })), me: -1, time: now / 1000, calm: reduce() };
  }
  function paint(now, dt) {
    const b = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(b.width * d) || cv.height !== Math.round(b.height * d)) { cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d); }
    const W = w.cols * C.CELL, H = w.rows * C.CELL, s = Math.min(b.width / W, b.height / H);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(d * s, 0, 0, d * s, (d * (b.width - W * s)) / 2, (d * (b.height - H * s)) / 2);
    for (const p of parts) { p.life -= dt; if (p.ring) p.r += 160 * dt; else { p.x += p.vx * dt; p.y += p.vy * dt; } }
    parts = parts.filter((p) => p.life > 0);
    const sc = scene(now); sc.parts = parts;
    G.draw(ctx, sc);
  }
  let hudKey = '', sayKey = '';
  function hud() {
    box.querySelectorAll('.ska-ctl').forEach((c) => {
      const i = Number(c.dataset.p), a = actorOf(i), b = c.querySelector('b'), v = String(w.points[`p${i}`]);
      if (b.textContent !== v) b.textContent = v;
      c.classList.toggle('out', !!a && !!still(a));
      const fb = c.querySelector('.ska-fire'), label = buttonFor(a);
      if (fb.textContent !== label) { fb.textContent = label; fb.setAttribute('aria-label', `${label} for ${humans[i]}`); }
    });
    let m = '';
    if (w.phase === 'count') m = `<div class="ska-count">${w.clock < 0 ? '' : Math.max(1, Math.ceil(3 - w.clock))}</div><div class="ska-tip">${esc(line())}</div>`;
    else if (w.phase === 'end' && w.banner) m = `<div class="ska-banner">${esc(w.banner)}</div>`;
    if (m !== hudKey) { hudKey = m; mid.innerHTML = m; }
    const say = w.toast && w.time - w.toast.at < 2.4 && w.phase === 'play' ? w.toast.text : line();
    if (say !== sayKey) { sayKey = say; sayEl.textContent = say; }
  }
  function buttonFor(a) {
    if (!a) return 'Go';
    if (G.button) return G.button(a, w);
    if (G.id === 'zombie-escape') return a.kind === 'z' ? 'Lunge' : a.gun ? `Blast ${a.ammo}` : 'Blast';
    if (G.id === 'gem-heist') return `Decoy ${a.decoys}`;
    return 'Dash';
  }
  function line() {
    const x = G.extra(w);
    if (G.line) return `${G.line(w)}${x.left != null ? ` · ${x.left}s` : ''}`;
    if (G.id === 'flag-raid') return `Raid ${w.round} · Blue ${w.tw[0]} – ${w.tw[1]} Gold · first to ${w.opts.rounds}`;
    const yetiName = G.id === 'yeti-tag' ? w.people.find((p) => p.id === w.ex.yeti)?.name : '';
    return `Round ${w.round} of ${w.opts.rounds}${x.left != null ? ` · ${x.left}s` : ''}${G.id === 'zombie-escape' ? (w.ex.key ? ' · gate open' : ' · find the key') : ''}${yetiName ? ` · ${yetiName} is the Yeti` : ''}`;
  }
  function finish() {
    if (raf) cancelAnimationFrame(raf);
    removeEventListener('keydown', onKey); removeEventListener('keyup', onKey);
    const ids = humans.map((_, i) => `p${i}`);
    const win = (w.winners || []).filter((id) => ids.includes(id)).map((id) => ids.indexOf(id));
    o.onDone?.({ points: ids.map((id) => w.points[id]), winners: win, botWon: !win.length, rounds: w.round, teams: w.tw || null });
  }
  raf = requestAnimationFrame(frame);
  return { stop() { done = true; if (raf) cancelAnimationFrame(raf); box.remove(); } };
}
const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

window.MazeChase = { play };

return {  };
})();
})();
