/*
  Zombie Escape, Gem Heist, Yeti Tag and Flag Raid for the scorekeeper's "Play on this phone": GENERATED from House Rules
  (public/arena/*.js and scripts/scorekeeper-chase/) by house-rules/scripts/scorekeeper-chase/build.mjs.
  Edit those, then rebuild. Exposes window.MazeChase = { play }.
*/
(function () {
'use strict';
if (!document.getElementById('sk-chase-css')) { const st = document.createElement('style'); st.id = 'sk-chase-css'; st.textContent = ".sk-arena{display:flex;flex-direction:column;gap:8px;flex:1;height:min(86vh,900px);height:min(86dvh,900px);min-height:420px;background:#22283a;color:#f4f4f1;border-radius:16px;padding:8px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:-apple-system,\"Segoe UI\",Inter,Roboto,sans-serif}\n.sk-arena .ska-row{display:flex;justify-content:space-between;gap:16px}\n.sk-arena .ska-row:empty{display:none}\n.sk-arena .ska-box{position:relative;flex:1;min-height:0;touch-action:none}\n.sk-arena canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}\n.sk-arena .ska-ctl{display:flex;align-items:center;gap:16px;touch-action:none}\n.sk-arena .ska-ctl.flip{transform:rotate(180deg)}\n.sk-arena .ska-ctl.swap{flex-direction:row-reverse}\n.sk-arena .ska-swap{margin-top:4px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(244,244,241,.12);color:#f4f4f1;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.sk-arena .ska-swap:active{transform:scale(.97)}\n.sk-arena .ska-row .ska-ctl:only-child{margin:0 auto}\n.sk-arena .ska-pad{width:96px;height:96px;border-radius:50%;background:rgba(244,244,241,.12);position:relative;flex:none;touch-action:none;box-shadow:inset 0 0 0 3px var(--c)}\n.sk-arena .ska-pad span{position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px;border-radius:50%;background:var(--c)}\n.sk-arena .ska-name{display:flex;flex-direction:column;align-items:center;font-weight:600;font-size:15px;max-width:96px;overflow-wrap:anywhere;text-align:center}\n.sk-arena .ska-name b{font:500 20px ui-monospace,\"SF Mono\",Menlo,monospace;font-variant-numeric:tabular-nums}\n.sk-arena .ska-ctl.out .ska-name{opacity:.45}\n.sk-arena .ska-fire{width:88px;height:88px;border-radius:50%;border:0;background:#e8735f;color:#17181a;font-weight:700;font-size:18px;flex:none;cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),inset 0 -3px 0 rgba(0,0,0,.3),0 1px 2px rgba(0,0,0,.25),0 8px 20px -8px rgba(232,115,95,.55);transition:transform 160ms cubic-bezier(0.23,1,0.32,1)}\n.sk-arena .ska-fire.on{transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(0,0,0,.4)}\n.sk-arena .ska-mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;pointer-events:none;text-align:center;padding:16px}\n.sk-arena .ska-count{font:300 88px/1 -apple-system,\"Segoe UI\",Inter,sans-serif;font-variant-numeric:tabular-nums}\n.sk-arena .ska-tip,.sk-arena .ska-banner{background:rgba(23,24,26,.82);border-radius:999px;padding:8px 16px;font-weight:600;font-size:15px;max-width:90%;overflow-wrap:break-word}\n.sk-arena .ska-banner{font-size:20px;padding:12px 24px}\n@media (max-width:520px){.sk-arena .ska-pad{width:80px;height:80px}.sk-arena .ska-pad span{width:36px;height:36px;margin:-18px}.sk-arena .ska-fire{width:72px;height:72px;font-size:16px}.sk-arena .ska-ctl{gap:8px}}\n@media (prefers-reduced-motion: reduce){.sk-arena .ska-fire{transition:none}}\n.sk-arena .ska-pad{transition:transform 200ms cubic-bezier(0.23,1,0.32,1)}\n.sk-arena .ska-pad span{transition:transform 160ms cubic-bezier(0.23,1,0.32,1)}\n.sk-arena .ska-pad.held,.sk-arena .ska-pad.held span{transition:none}\n.sk-arena .ska-ctl{-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\n@media (prefers-reduced-motion: reduce){.sk-arena .ska-pad,.sk-arena .ska-pad span{transition:none}}\n.sk-arena .ska-row .ska-ctl{flex:1 1 0;max-width:440px;justify-content:space-between}\n.sk-arena .ska-pad{z-index:1}\n.sk-arena .ska-fire{position:relative;z-index:2}\n.sk-arena .ska-ctl:has(.ska-pad.held) .ska-name{opacity:.3}\n.sk-arena .ska-ctl:has(.ska-pad.held) .ska-swap{pointer-events:none}\n/* Two players side by side on a phone (Dec 9): the pad, the name and the button did not fit across 390 px, so the\n   outer pad and button were cut off. The name moves to its own line above the pad and button, on one line. */\n.sk-arena .ska-n{max-width:100%;min-width:0}\n@media (max-width:520px){.sk-arena{min-width:0;max-width:100%;box-sizing:border-box}.sk-arena .ska-row{gap:8px}.sk-arena .ska-row .ska-ctl{min-width:0}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-ctl{flex-wrap:wrap;gap:4px 8px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-name{order:-1;flex:1 0 100%;flex-direction:row;justify-content:center;gap:8px;max-width:none;min-width:0;font-size:14px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-name b{flex:none}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-swap{margin-top:0;flex:none}}\n@media (max-width:440px){.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-pad{width:72px;height:72px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-pad span{width:34px;height:34px;margin:-17px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-fire{width:64px;height:64px;font-size:15px}}\n@media (max-width:359px){.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-pad{width:64px;height:64px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-pad span{width:30px;height:30px;margin:-15px}.sk-arena .ska-row:has(.ska-ctl + .ska-ctl) .ska-fire{width:60px;height:60px;font-size:14px}}\n.sk-chase .ska-say{font-weight:600;font-size:14px;text-align:center;min-height:20px;color:#f4f4f1;overflow-wrap:anywhere}\n.sk-chase .ska-fire{font-size:16px}\n.sk-chase .ska-fire.hold.on{background:conic-gradient(#f2cf6b calc(var(--charge,0)*360deg),#e8735f 0)}\n"; document.head.appendChild(st); }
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

// ---- public/arena/juice.js
const __m2 = (() => {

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
const __m3 = (() => {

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

// ---- public/arena/core.js
const __m7 = (() => {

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

// ---- public/arena/chase.js
const __m6 = (() => {
const { drawParts } = __m2;
const { CELL: cCELL, makeMaze, hitWall: cHitWall, drive, walk, tank, kart, fly, wrap: cWrap, gap: cGap, findPath: cFindPath, canPass, cellOf: cCellOf, centre: cCentre, rnd: cRnd, angDiff: cAngDiff, r1: cR1 } = __m7;
// Maze chase games: Zombie Escape, Gem Heist, Yeti Tag and Flag Raid. They share the maze arena
// (core.js) with Maze Hunters and add people on foot, computer-run chasers, pickups and one big
// action button. This file is the part all four share: rounds and countdowns, people moving,
// bots finding their way, snapshots for the phones and the checks on a phone's own moves.
// Each game's own rules and drawing live in its own file and plug in here (see GAME HOOKS).
// Runs on the server (the one true world) and on the phones (drawing and your own move).

const R = 13; // a person's radius
const SPEEDS = { gentle: 0.8, normal: 1, fast: 1.2 };
const COUNT = 3, END = 3;
// An effect rides in every snapshot for this long (ten snapshots), so each phone sees it once; it was 1.5 s, and a
// busy moment's effects were most of a snapshot.
const FX_KEEP = 0.5;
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
const wrap = cWrap;
const gap = cGap;

/*
 GAME HOOKS (each game module exports these):
   id, name, cols, rows, open    maze size and how many walls get knocked out
   defaults                      extra option defaults
   setup(w)                      build a round: w.ac (actors), w.it (items), w.ex (round data)
   tick(w, dt)                   everything that happens in a step while playing; return true if scores changed
   action(w, a, p)               the big button for actor a (blast, decoy, dash); p is the charge 0..1 when the game has `hold`
   hold?                         seconds to a full charge: the button is hold-and-release (a tap is p = 0)
   auto?                         true when the button may fire by itself (a held thumb, or the Auto switch for the youngest)
   mover?, wrap?                 'tank' | 'kart' | 'fly' instead of walking (bots and phones use the same one); edges that wrap round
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
   sounds?                       { effect kind: sound name } on top of juice.js's own table ('' for silence)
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
  if (G.wrap) { // open space: no outside walls, and whatever leaves one edge comes back at the other
    const m = w.maze; m.wrap = 1;
    for (let y = 0; y < m.rows; y++) m.V[y][0] = m.V[y][m.cols] = 0;
    for (let c = 0; c < m.cols; c++) m.H[0][c] = m.H[m.rows][c] = 0;
  }
  w.ac = []; w.it = []; w.sh = []; w.ex = {}; w.banner = null; w.phase = 'count'; w.clock = 0;
  w.lk = null; w.itS = null; // a new round's first snapshots carry the looks and items again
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
/** An effect for every screen: kind, place, color, and for the juice (juice.js) o.s size (1 small to 3 huge) and o.d direction. */
function fx(w, k, x, y, c, o) { w.fx.push({ n: ++w.fxN, k, x: Math.round(x), y: Math.round(y), c, s: o?.s || 0, d: o?.d == null ? 0 : Math.round(o.d * 10) / 10 || 0.1, at: w.time }); }
function say(w, text) { w.toast = { n: (w.toast?.n || 0) + 1, text, at: w.time }; }
/** Points for a person, with a little "+1" that floats off them on every screen. */
function addPoints(w, id, n) {
  if (!(id in w.points)) return;
  w.points[id] += n;
  const a = n ? w.ac.find((q) => q.id === id) : null;
  if (a) fx(w, n > 0 ? `+${n}` : `${n}`, a.x, a.y - R - 6, a.col);
}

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
  if (G.mover && a.seat != null) steer(G, w, a, ix, iy, dt); // in a vehicle game the bots drive what the people drive
  else drive(w.maze, a, ix, iy, dt, driveOpts(G, w, a));
}
/** Move a person steered by a real player (a stick, keys or a tap): on-foot walking with corridor help. */
function steer(G, w, a, ix, iy, dt) {
  moverOf(G)(w.maze, a, ix, iy, dt, { speed: G.speed(w, a), rad: WALL_R, pace: SPEEDS[w.opts.speed] || 1 });
}
const MOVERS = { walk, tank, kart, fly };
/** How this game's people move: walk(m, b, ix, iy, dt, { speed, rad, pace }) or a vehicle from core.js. */
const moverOf = (G) => MOVERS[G.mover] || walk;
/** The big button goes down. A hold game starts charging; any other game acts at once. */
function press(G, w, a) {
  if (!a || !a.alive || w.phase !== 'play') return;
  if (!G.hold) G.action(w, a, 0);
  else if (!a.hold && !a.frozen) a.hold = 0.001;
}
/** Auto-fire for one person (a held thumb, or the Auto switch for the youngest): the button presses itself whenever it is ready. It lasts the whole game. */
function setAuto(G, w, a, on) { if (!a || !G.auto) return; w.auto = w.auto || {}; if (on) w.auto[a.id] = 1; else delete w.auto[a.id]; }
/** The big button comes up: a hold game acts with the charge, 0 (a tap) to 1 (full). */
function release(G, w, a) {
  if (!a || !(a.hold > 0)) return;
  const p = a.hold < 0.18 ? 0 : Math.min(1, a.hold / G.hold); // a quick tap is no charge at all
  a.hold = 0;
  if (a.alive && w.phase === 'play') G.action(w, a, p);
}
/** People touch walls a little inside their drawn size, so lanes feel roomy. */
const WALL_R = R - 2;
const driveOpts = (G, w, a) => ({ speed: G.speed(w, a), turn: TURN, grip: GRIP, rad: WALL_R });

/** One step of the world. Returns true when the scoreboard or round changed. */
function step(G, w, dt) {
  if (w.over) return false;
  dt = Math.min(dt, 0.1);
  w.time += dt;
  w.fx = w.fx.filter((f) => w.time - f.at < FX_KEEP);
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
    if (a.hold > 0) {
      // Charging: dizzy lets go of it, and a thumb that never lifts fires by itself a moment after full.
      a.hold += dt;
      if (a.frozen) a.hold = 0; else if (a.hold > G.hold + 1.2) release(G, w, a);
    } else if (G.auto && w.auto?.[a.id] && a.alive && !a.frozen && a.cd <= 0) G.action(w, a, 0);
    if (!a.alive || a.phys) continue; // a.phys: a thing the game moves itself (a puck, a sheep, a cart)
    // Bots and the game's own creatures move here; people move from their phones (moveTo).
    if (!isPerson(w, a) || a.bot) {
      const [ix, iy] = G.bot(w, a, dt);
      move(G, w, a, ix, iy, dt);
    }
  }
  const changed = G.tick(w, dt);
  if (w.maze.wrap) for (const a of w.ac) wrap(w.maze, a);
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
  const [gx, gy] = gap(w.maze, a.x, a.y, x, y);
  const far = Math.hypot(gx, gy), allowed = G.speed(w, a) * 1.35 * since + 24;
  if (far > allowed || hitWall(w.maze, x, y, WALL_R - 2)) { a.fix = (a.fix || 0) + 1; return false; }
  // How fast the phone says it is going (smoothed), for games that lead a shot at a person.
  a.rvx = (a.rvx || 0) * 0.6 + (gx / since) * 0.4; a.rvy = (a.rvy || 0) * 0.6 + (gy / since) * 0.4;
  a.x = x; a.y = y; a.mt = w.time; wrap(w.maze, a);
  return true;
}

// Snapshots go to every phone 20 times a second, so they are packed small (December 2026):
// - each actor's kind and color are in a short list of looks (`lk`) and a row only points at its look;
// - things the game moves itself are sent as whole numbers, and zeros at the end of a row are left off;
// - items of one kind in a row share one list; a kit shot (shots.js) is a short row with its kind and angle;
// - what rarely changes (the looks, the items on the floor, a toast's words) rides along only for half a
//   second after it changes and once a second after that; the screen remembers it in between. A snapshot made
//   with full = true (the one in every table view, so anyone who opens the table) always carries everything.
// open() turns a packed snapshot back into the plain rows the screens and games read:
//   ac [x, y, angle, fix, kind, color, alive, flags, value, wait, hearts]   it [n, kind, x, y]
//   sh [n, x, y, kind, angle, height, landX, landY]                         fx [n, kind, x, y, color, size, direction]
const trim = (row) => { let n = row.length; while (n && !row[n - 1]) n--; row.length = n; return row; };
const d1 = (v) => Math.round(v * 10) / 10;
function snap(G, w, full) {
  if (!w.lk || w.lk.length > 120) { w.lk = []; w.lkI = {}; }
  const lk = w.lk, ix = w.lkI;
  const look = (a) => { const key = `${a.kind} ${a.col || ''}`; let i = ix[key]; if (i == null) { i = ix[key] = lk.length / 2; lk.push(a.kind, a.col || ''); w.lkAt = w.time; } return i; };
  const ac = w.ac.map((a) => trim(a.seat != null
    ? [r1(a.x), r1(a.y), Math.round(a.a * 100) / 100, look(a), a.fix || 0, a.alive ? 0 : 1, ...G.pack(a)]
    : [Math.round(a.x), Math.round(a.y), d1(a.a || 0), look(a), a.fix || 0, a.alive ? 0 : 1, ...G.pack(a)]));
  const it = [];
  for (const i of w.it) { const g = it[it.length - 1]; if (g && g[0] === i.k) g.push(i.n, Math.round(i.x), Math.round(i.y)); else it.push([i.k, i.n, Math.round(i.x), Math.round(i.y)]); }
  const itS = JSON.stringify(it);
  if (itS !== w.itS) { w.itS = itS; w.itAt = w.time; }
  const beat = Math.round(w.time * 20) % 20 === 0, fresh = (at) => full || beat || w.time - (at ?? -9) < FX_KEEP;
  const out = { ph: w.phase, ck: r1(w.clock), tm: r1(w.time), rd: w.round, mv: w.maze.ver, ac };
  if (fresh(w.lkAt)) out.lk = lk;
  if (fresh(w.itAt)) out.it = it;
  if (w.sh.length) out.sh = w.sh.map((s) => trim(s.k ? [s.n, Math.round(s.x), Math.round(s.y), s.k, d1(s.a || 0), Math.round(s.z || 0), Math.round(s.tx || 0), Math.round(s.ty || 0)] : [s.n, Math.round(s.x), Math.round(s.y)]));
  if (w.fx.length) out.fx = w.fx.map((f) => trim([f.n, f.k, f.x, f.y, f.c, f.s, f.d]));
  if (w.toast && w.time - w.toast.at < 2.4) out.ts = fresh(w.toast.at) ? [w.toast.n, w.toast.text] : [w.toast.n];
  if (w.phase === 'end' && w.banner) out.bn = w.banner;
  out.x = G.extra(w);
  return out;
}
/**
 * A packed snapshot as plain rows (see above). `memo` is the screen's own memory of what rides along only now
 * and then: pass the same object for every snapshot of a table. Safe to call on one that is already open.
 */
function open(s, memo = {}) {
  if (!s || s.o) return s;
  if (s.lk) memo.lk = s.lk;
  if (s.it) { memo.it = []; for (const g of s.it) for (let j = 1; j < g.length; j += 3) memo.it.push([g[j], g[0], g[j + 1], g[j + 2]]); }
  if (s.ts && s.ts.length > 1) memo.ts = s.ts;
  const lk = memo.lk || [];
  return {
    o: 1, ph: s.ph, ck: s.ck, tm: s.tm, rd: s.rd, mv: s.mv,
    ac: s.ac.map((r) => { const k = (r[3] || 0) * 2; return [r[0] || 0, r[1] || 0, r[2] || 0, r[4] || 0, lk[k] || 'p', lk[k + 1] || null, r[5] ? 0 : 1, r[6] || 0, r[7] || 0, r[8] || 0, r[9] || 0]; }),
    it: memo.it || [],
    sh: (s.sh || []).map((r) => [r[0], r[1] || 0, r[2] || 0, r[3] || 0, r[4] || 0, r[5] || 0, r[6] || 0, r[7] || 0]),
    fx: s.fx || [],
    ts: !s.ts ? null : s.ts.length > 1 ? s.ts : memo.ts && memo.ts[0] === s.ts[0] ? memo.ts : null,
    bn: s.bn || null,
    x: s.x,
  };
}
/** An open snapshot's rows as the things a game's draw() and hud() read (no smoothing: the phones do their own). */
const actorOf = (t, more) => ({ x: t[0], y: t[1], a: t[2], kind: t[4], col: t[5], alive: t[6], f: t[7] || 0, v: t[8] || 0, w: t[9] || 0, h: t[10] || 0, moving: (t[7] || 0) & 64, ...more });
const shotOf = (t, more) => ({ n: t[0], x: t[1], y: t[2], k: t[3] || 0, a: t[4] || 0, z: t[5] || 0, tx: t[6] || 0, ty: t[7] || 0, ...more });
const things = (s) => ({ ac: s.ac.map((t) => actorOf(t)), sh: s.sh.map((t) => shotOf(t)), it: s.it.map(([n, k, x, y]) => ({ n, k, x, y })) });
/** What the phones need once a round: the maze and who's who. */
function board(G, w) {
  return {
    game: G.id, opts: w.opts, cols: w.cols, rows: w.rows, round: w.round, rounds: w.opts.rounds,
    maze: { cols: w.cols, rows: w.rows, V: w.maze.V, H: w.maze.H, ver: w.maze.ver, ...(w.maze.wrap ? { wrap: 1 } : {}) },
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
  if (p.sq) c.scale(1 + p.sq, 1 - p.sq); // squash and stretch just after a bump (juice.js)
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
/** The flying bits of every effect (juice.js), drawn last so they sit on top. */
function drawFx(c, parts) { drawParts(c, parts); }

return { R, SPEEDS, COUNT, SEAT_COLOURS, CELL, cellOf, centre, rnd, angDiff, r1, hitWall, findPath, passable, wrap, gap, create, person, isPerson, personOf, nameOf, dist, fx, say, addPoints, bfs, ck, fromKey, sees, seek, flee, wander, cellsBetween, takeCell, maxSteps, move, steer, moverOf, press, setAuto, release, WALL_R, driveOpts, step, endRound, moveTo, snap, open, actorOf, shotOf, things, board, rr, circ, shade, mix, drawMaze, drawPerson, drawFx };
})();

// ---- public/arena/kit.js
const __m8 = (() => {
const C = __m6;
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
/** Walking speed with a dash on top (half speed while floating in a revive bubble). */
const run = (w, a, base = RUN) => base * (a.bub > 0 ? 0.5 : a.dash > 0 ? 1.8 : 1) * pace(w);
/** The usual button: a short burst of speed that recharges. */
function dash(a, cd = 3) { if (a.cd > 0 || a.frozen || a.bub > 0) return false; a.dash = 0.45; a.cd = cd; return true; }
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
/** The snapshot flags every kit game shares: 1 can't move, 2 dashing, 4 safe for a moment, 64 moving, 128 Gold team, 256 floating in a revive bubble. Games add 8, 16, 32. */
const flags = (a, more = 0) => (a.frozen ? 1 : 0) | (a.dash > 0 ? 2 : 0) | (a.imm > 0 ? 4 : 0) | (a.moving ? 64 : 0) | (a.team ? 128 : 0) | (a.bub > 0 ? 256 : 0) | more;
/** A snapshot row's tail: [flags, value, wait] and, in a game with hearts, how many are left. */
const pack = (a, v = 0, more = 0) => (a.hp != null ? [flags(a, more), v, Math.ceil(a.cd || 0), a.hp] : [flags(a, more), v, Math.ceil(a.cd || 0)]);

// ------------------------------------------------------------------ hearts and the revive bubble (December 2026)
// Nobody is ever out. A game with hearts gives everyone `hp` at setup. A knock costs one; at zero you float in a
// bubble you can still steer (slowly), so you are never idle. A friend's touch pops you back at once and counts
// for them, or you come back by yourself after a few seconds. Either way you return with full hearts.
const HEARTS = 3, BUBBLE = 5;
/** A knock: one heart gone and a safe moment. At zero: into the bubble. False when it did not count (safe, or already in a bubble). */
function hurt(w, a, o = {}) {
  if (a.imm > 0 || a.bub > 0 || a.hp == null) return false;
  a.hp = Math.max(0, a.hp - 1); a.imm = o.safe ?? 1.2;
  C.fx(w, 'bonk', a.x, a.y, a.col);
  if (!a.hp) { a.bub = o.wait ?? BUBBLE; a.dash = 0; a.hold = 0; a.imm = 0; }
  return true;
}
/**
 * Every step: run the bubbles. A friend (o.friends(a), default everyone on your side) who touches you pops
 * you back, with o.hearts (default HEARTS). Returns the rescues as [[saver, saved], ...] so the game can score them.
 */
function bubbles(w, dt, o = {}) {
  const out = [], floating = w.ac.filter((a) => a.bub > 0); // who was in a bubble as the step began: they save nobody this step
  for (const a of floating) {
    a.bub = Math.max(0, a.bub - dt);
    const pals = o.friends ? o.friends(a) : w.ac.filter((q) => q.hp != null && q.team === a.team);
    const pal = pals.find((q) => q !== a && !floating.includes(q) && !q.frozen && C.dist(q, a) < R * 2 + 6);
    if (a.bub > 0 && !pal) continue;
    a.bub = 0; a.hp = o.hearts ?? HEARTS; a.imm = 1.5;
    C.fx(w, 'revive', a.x, a.y, a.col);
    if (pal) out.push([pal, a]);
  }
  return out;
}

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
/** Everyone as round people: dizzy ones see stars, safe ones blink, dashing ones trail lines. under(p) and over(p) draw a game's extras; body(c, p, sc) draws something other than a round person (a tank, a ship, a kart). */
function people(c, sc, o = {}) {
  for (const p of sc.ac) {
    if (o.skip?.(p)) continue;
    o.under?.(p);
    if (p.f & 4 && !sc.calm && Math.floor(sc.time * 8) % 2) c.globalAlpha = 0.55;
    if (o.body) o.body(c, p, sc); else C.drawPerson(c, p, sc.time, { you: p.me, calm: sc.calm });
    c.globalAlpha = 1;
    if (p.f & 2 && !sc.calm) dashLines(c, p);
    if (p.f & 1 && !o.noStars) stars(c, p.x, p.y - R - 6, sc.time, sc.calm);
    if (p.f & 256) bubble(c, p.x, p.y, sc.time, sc.calm);
    if (o.hearts && p.kind === 'p' && !(p.f & 256)) hearts(c, p.x, p.y - R - 9, p.h, o.hearts);
    o.over?.(p);
  }
}
function stars(c, x, y, time, calm) {
  c.fillStyle = '#f2cf6b';
  for (let k = 0; k < 3; k++) { const a = (calm ? 0 : time * 5) + (k * Math.PI * 2) / 3; C.circ(c, x + Math.cos(a) * 9, y + Math.sin(a) * 3, 2.6); }
}
/** The revive bubble round someone who is out of hearts: it bobs, and a friend's touch pops it. */
function bubble(c, x, y, time, calm, r = R + 8) {
  const bob = calm ? 0 : Math.sin(time * 4) * 2;
  c.fillStyle = 'rgba(190,230,250,.35)'; C.circ(c, x, y + bob, r);
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y + bob, r, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(x, y + bob, r - 5, -2.4, -1.6); c.stroke(); c.lineCap = 'butt';
}
/** A little row of hearts (n of max) centered on x. */
function hearts(c, x, y, n, max = HEARTS, s = 4) {
  for (let k = 0; k < max; k++) {
    const hx = x + (k - (max - 1) / 2) * (s * 2.6);
    c.fillStyle = k < n ? '#e8735f' : 'rgba(23,24,26,.25)';
    c.beginPath(); c.arc(hx - s * 0.5, y, s * 0.6, 0, 7); c.arc(hx + s * 0.5, y, s * 0.6, 0, 7); c.fill();
    c.beginPath(); c.moveTo(hx - s * 1.05, y + s * 0.25); c.lineTo(hx + s * 1.05, y + s * 0.25); c.lineTo(hx, y + s * 1.4); c.fill();
  }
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
/** The floor of an open room with no walls drawn (a game that draws its own edges): a color and a soft checker. */
function floor(c, sc, col, checker = 'rgba(0,0,0,.04)') {
  const m = sc.b.maze, W = m.cols * CELL, H = m.rows * CELL;
  c.fillStyle = col; c.fillRect(-CELL, -CELL, W + 2 * CELL, H + 2 * CELL);
  c.fillStyle = checker;
  for (let y = 0; y < m.rows; y++) for (let x = 0; x < m.cols; x++) if ((x + y) % 2) c.fillRect(x * CELL, y * CELL, CELL, CELL);
}
/** A ring that fills as a timer runs (0 to 1). */
function ring(c, x, y, r, k, col = '#e9b949', lw = 3) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.max(0, Math.min(1, k)) * Math.PI * 2); c.stroke(); }

// ------------------------------------------------------------------ vehicles (December 2026): the same friendly eyes, on wheels and wings
/** The white ring and pink arrow that say "this one is you". */
function mark(c, x, y, r = R + 4) {
  c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.fillStyle = '#e255b4'; c.beginPath(); c.moveTo(x - 5, y - r - 9); c.lineTo(x + 5, y - r - 9); c.lineTo(x, y - r - 2); c.fill();
}
const eyes = (c, x, y, look = 1.2, s = 1) => { for (const k of [-1, 1]) { c.fillStyle = '#fff'; C.circ(c, x, y + k * 4 * s, 3.2 * s); c.fillStyle = INK; C.circ(c, x + look * s, y + k * 4 * s, 1.6 * s); } };
/** Shadow, the turn to face p.a, and the squash after a bump; then draw(c) paints the body pointing right. */
function vehicle(c, p, o, draw) {
  c.save(); c.translate(p.x, p.y);
  c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(2, 4, R + 2, R - 1, 0, 0, 7); c.fill();
  if (o.lift) c.translate(0, -o.lift);
  if (p.sq) c.scale(1 + p.sq, 1 - p.sq);
  c.rotate(p.a);
  draw(c);
  c.restore();
  if (o.you) mark(c, p.x, p.y - (o.lift || 0), R + 6);
}
/** A little tank. o: { you, calm, pull (0 to 1: the barrel drawn back while winding up), barrel: false for none }. */
function tank(c, p, time, o = {}) {
  vehicle(c, p, o, () => {
    const roll = p.moving && !o.calm ? (time * 40) % 8 : 0;
    c.fillStyle = '#3b3f46'; C.rr(c, -14, -14, 28, 7, 3); C.rr(c, -14, 7, 28, 7, 3);
    c.fillStyle = 'rgba(255,255,255,.25)'; for (let k = -12 + roll; k < 13; k += 8) { c.fillRect(k, -13, 2.5, 5); c.fillRect(k, 8, 2.5, 5); }
    c.fillStyle = C.shade(p.col, 0.62); C.rr(c, -12, -10, 24, 20, 5);
    c.fillStyle = p.col; C.rr(c, -11, -9, 21, 17, 4);
    if (o.barrel !== false) { const pull = (o.pull || 0) * 5; c.fillStyle = '#3b3f46'; C.rr(c, 4 - pull, -3.5, 15, 7, 3); c.fillStyle = C.shade(p.col, 0.8); C.rr(c, 15 - pull, -4.5, 5, 9, 2); }
    c.fillStyle = C.shade(p.col, 0.8); C.circ(c, -1, 0, 8); c.fillStyle = p.col; C.circ(c, -1, -0.5, 6.5);
    eyes(c, 1, 0);
  });
}
/** A little rocket ship with a flame when it is thrusting. o: { you, calm } */
function ship(c, p, time, o = {}) {
  vehicle(c, p, { ...o, lift: 3 }, () => {
    if (p.moving && !o.calm) { const f = 6 + Math.sin(time * 40) * 3; c.fillStyle = '#f2cf6b'; c.beginPath(); c.moveTo(-11, -4); c.lineTo(-13 - f, 0); c.lineTo(-11, 4); c.fill(); c.fillStyle = '#e8735f'; c.beginPath(); c.moveTo(-11, -2.5); c.lineTo(-11 - f * 0.6, 0); c.lineTo(-11, 2.5); c.fill(); }
    c.fillStyle = C.shade(p.col, 0.62); c.beginPath(); c.moveTo(-9, -12); c.lineTo(-13, -15); c.lineTo(-2, -8); c.fill(); c.beginPath(); c.moveTo(-9, 12); c.lineTo(-13, 15); c.lineTo(-2, 8); c.fill();
    c.fillStyle = C.shade(p.col, 0.62); c.beginPath(); c.ellipse(1, 0, 15, 10, 0, 0, 7); c.fill();
    c.fillStyle = p.col; c.beginPath(); c.ellipse(1, -0.7, 13.5, 8.5, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(23,24,26,.35)'; c.beginPath(); c.ellipse(5, 0, 6.5, 6.5, 0, 0, 7); c.fill();
    eyes(c, 5, 0, 1.3, 0.85);
  });
}
/** A little kart with fat wheels. o: { you, calm } */
function kart(c, p, time, o = {}) {
  vehicle(c, p, o, () => {
    c.fillStyle = '#2a2b2e'; for (const [x, y] of [[-10, -12], [-10, 7], [7, -12], [7, 7]]) C.rr(c, x, y, 8, 5, 2);
    c.fillStyle = C.shade(p.col, 0.62); C.rr(c, -13, -9, 27, 18, 6);
    c.fillStyle = p.col; C.rr(c, -12, -8, 25, 15.5, 5);
    c.fillStyle = C.shade(p.col, 0.8); C.rr(c, 8, -6, 5, 12, 2);
    c.fillStyle = '#fbf8f2'; C.circ(c, -2, 0, 6.5);
    eyes(c, 0, 0, 1.2, 0.9);
  });
}

return { CELL, R, RUN, TEAM, INK, pace, run, dash, left, cool, daze, placeAt, place, flags, pack, HEARTS, hurt, bubbles, everyone, teams, endRow, teamFinish, mates, foes, players, nearest, dawdle, toward, away, glide, drop, dropAt, freeCell, dashBtn, timeChip, teamChips, dashLines, people, stars, bubble, hearts, star, teamGround, floor, ring, mark, tank, ship, kart };
})();

// ---- public/arena/crown-keeper.js
const __m5 = (() => {
const C = __m6;
const K = __m8;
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

G.icon = icon; // the rules pictures find it on the game

return { drawCrown, icon, default: G };
})();

// ---- public/arena/hot-sprout.js
const __m9 = (() => {
const C = __m6;
const K = __m8;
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

G.icon = icon; // the rules pictures find it on the game

return { drawSprout, icon, default: G };
})();

// ---- public/arena/paint-parade.js
const __m10 = (() => {
const C = __m6;
const K = __m8;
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

G.icon = icon; // the rules pictures find it on the game

return { drawBucket, icon, default: G };
})();

// ---- public/arena/bumper-blobs.js
const __m11 = (() => {
const C = __m6;
const K = __m8;
// Bumper Blobs: bumping on a melting ice floe, an original Arcade game. Tap Bump to charge:
// hit another blob while you charge and they slide. Slide off the ice and you splash, then hop
// straight back on. The ice shrinks all round. Nobody is ever out.
// Round 2 Dec 10 (Leo on the iPad: "blobs about 25 px on a 450 px white rink"): a smaller floe (5 by 8 tiles, so it
// fills a phone at a bigger scale), blobs drawn and bumping at 1.6 times a person's size, a blue floe on deep water,
// and every bump, charge and splash sent through the juice pack (juice.js kinds: bonk, zip, splash) with its size and
// direction, so it shakes, squashes, sparkles and sounds.

const { CELL, R } = K;
const BIG = 1.6, BR = R * BIG; // a blob's radius in the arena
const ROUND = 60, SHRINK_FROM = 8, SHRINK_FOR = 44, IN_MIN = 30, IN_MAX = 66, SHOVE = 440, BLAME = 4, CD = 2;

const G = {
  id: 'bumper-blobs', name: 'Bumper Blobs', cols: 5, rows: 8, open: 1, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    const W = w.cols * CELL, H = w.rows * CELL, n = w.people.length;
    K.everyone(w, () => [3, 5], () => ({ falls: 0, by: null, byT: 0 }));
    w.ac.forEach((a, i) => { const t = (i / n) * Math.PI * 2; a.x = W / 2 + Math.cos(t) * W * 0.26; a.y = H / 2 + Math.sin(t) * H * 0.29; a.a = t + Math.PI; });
    w.ex = { in: IN_MIN };
    C.say(w, 'Bump the others off the ice!');
  },

  speed: (w, a) => K.run(w, a, 110),
  action(w, a) { if (K.dash(a, CD)) C.fx(w, 'zip', a.x, a.y, a.col, { d: a.a + Math.PI }); },
  button: () => 'Bump',

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const W = w.cols * CELL, H = w.rows * CELL, m = w.ex.in, edge = Math.min(a.x - m, W - m - a.x, a.y - m, H - m - a.y);
    if (edge < BR + 14) return K.toward(a, W / 2, H / 2);
    if (K.dawdle(w, a, dt)) return K.toward(a, W / 2 + Math.sin(w.time + a.seat) * W * 0.15, H / 2 + Math.cos(w.time * 0.7 + a.seat) * H * 0.15);
    const tg = K.nearest(a, w.ac.filter((q) => !q.frozen && !q.imm));
    if (!tg) return K.toward(a, W / 2, H / 2);
    const d = C.dist(a, tg), aim = Math.abs(C.angDiff(Math.atan2(tg.y - a.y, tg.x - a.x) - a.a));
    if (a.cd <= 0 && d < BR * 2 + CELL * 0.8 && aim < 0.5 && K.dash(a, CD)) C.fx(w, 'zip', a.x, a.y, a.col, { d: a.a + Math.PI });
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
        if (b === a || b.imm > 0 || b.stun > 0 || C.dist(a, b) > BR * 2 + 4) continue;
        const ang = Math.atan2(b.y - a.y, b.x - a.x);
        K.daze(b, 0.6, Math.cos(ang) * SHOVE, Math.sin(ang) * SHOVE);
        b.by = a.id; b.byT = w.time; a.dash = 0;
        C.fx(w, 'bonk', (a.x + b.x) / 2, (a.y + b.y) / 2, a.col, { s: 2, d: ang });
      }
    }
    for (const a of w.ac) {
      if (a.imm > 0 || (a.x > ex.in && a.x < W - ex.in && a.y > ex.in && a.y < H - ex.in)) continue;
      const by = a.by && w.time - a.byT < BLAME ? w.ac.find((q) => q.id === a.by) : null;
      C.fx(w, 'splash', a.x, a.y, '#bfe3f5', { s: 2, d: -Math.PI / 2 });
      a.falls++; a.by = null;
      if (by) { C.addPoints(w, by.id, 2); C.say(w, `${C.nameOf(w, by)} bumped ${C.nameOf(w, a)} in! +2`); changed = true; } else C.say(w, `Splash! ${C.nameOf(w, a)} slipped in`);
      K.placeAt(w, a, W / 2 + (C.rnd(w) - 0.5) * W * 0.25, H / 2 + (C.rnd(w) - 0.5) * H * 0.3, 2);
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
    // Deep water all round, with slow ripples.
    c.fillStyle = '#2f6c9f'; c.fillRect(-CELL, -CELL, W + 2 * CELL, H + 2 * CELL);
    c.fillStyle = 'rgba(255,255,255,.18)';
    for (let k = 0; k < 9; k++) { const wx = ((k * 97) % W), wy = ((k * 211) % H) + (sc.calm ? 0 : Math.sin(sc.time * 2 + k) * 3); C.rr(c, wx, wy, 26, 4, 2); }
    // The floe: a snowy rim, then blue ice with a few cracks.
    c.fillStyle = '#eaf7fc'; C.rr(c, m - 7, m - 7, W - 2 * m + 14, H - 2 * m + 14, 30);
    c.fillStyle = '#8fcfe8'; C.rr(c, m, m, W - 2 * m, H - 2 * m, 24);
    c.fillStyle = 'rgba(255,255,255,.22)'; C.rr(c, m + 12, m + 12, (W - 2 * m) * 0.45, 10, 5);
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2;
    for (const [x1, y1, x2, y2] of [[0.3, 0.2, 0.42, 0.3], [0.7, 0.62, 0.6, 0.7], [0.4, 0.8, 0.5, 0.74], [0.62, 0.3, 0.7, 0.36]]) { c.beginPath(); c.moveTo(m + (W - 2 * m) * x1, m + (H - 2 * m) * y1); c.lineTo(m + (W - 2 * m) * x2, m + (H - 2 * m) * y2); c.stroke(); }
    // Big blobs: each one drawn at BIG times a person's size about its middle (it bumps at that size too).
    K.people(c, sc, { body: (cc, p, s2) => { cc.save(); cc.translate(p.x, p.y); cc.scale(BIG, BIG); cc.translate(-p.x, -p.y); C.drawPerson(cc, p, s2.time, { you: p.me, calm: s2.calm }); cc.restore(); } });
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

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/seed-poppers.js
const __m12 = (() => {
const C = __m6;
const K = __m8;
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

G.icon = icon; // the rules pictures find it on the game

return { blast, drawSeed, icon, default: G };
})();

// ---- public/arena/blob-chase.js
const __m13 = (() => {
const C = __m6;
const K = __m8;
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

G.icon = icon; // the rules pictures find it on the game

return { drawGoo, icon, default: G };
})();

// ---- public/arena/tail-tuggers.js
const __m14 = (() => {
const C = __m6;
const K = __m8;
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

G.icon = icon; // the rules pictures find it on the game

return { drawTails, icon, default: G };
})();

// ---- public/arena/munch-meadow.js
const __m15 = (() => {
const C = __m6;
const K = __m8;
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

G.icon = icon; // the rules pictures find it on the game

return { sizeOf, drawBerry, icon, default: G };
})();

// ---- public/arena/pellet-patrol.js
const __m16 = (() => {
const C = __m6;
const K = __m8;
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

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/snowball-showdown.js
const __m17 = (() => {
const C = __m6;
const K = __m8;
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

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/puck-pals.js
const __m18 = (() => {
const C = __m6;
const K = __m8;
// Puck Pals: team hockey with one big puck, an original Arcade game. Run into the puck to knock
// it along; dash into it for a hard shot. Blue shoots at the top goal, Gold at the bottom goal.
// First team to the target wins.

const { CELL, R, TEAM } = K;
const ROUND = 45, PR = 12, TAP = 130, HIT = 200, SLAP = 380, MOUTH = [1.5 * CELL, 5.5 * CELL];

const G = {
  id: 'puck-pals', name: 'Puck Pals', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    K.teams(w, (team, k) => [[3, 2, 4, 1, 5][k % 5], team === 0 ? w.rows - 3 : 2], (team, k) => ({ role: k === 1 ? 'def' : 'atk' }));
    const [x, y] = C.centre(3, 5);
    w.ac.push({ id: 'puck', kind: 'k', phys: 1, col: '#2a2b2e', x, y, a: 0, vx: 0, vy: 0, alive: 1, last: null });
    w.ex = {};
    C.say(w, w.round === 1 ? 'Blue shoots at the top, Gold at the bottom' : 'Face-off!');
  },

  speed: (w, a) => K.run(w, a),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const p = puckOf(w), H = w.rows * CELL, W = w.cols * CELL, goalY = a.team === 0 ? 0 : H, ownY = a.team === 0 ? H : 0;
    const mine = a.team === 0 ? p.y > H * 0.5 : p.y < H * 0.5;
    if (a.role === 'def' && !mine) return K.toward(a, W / 2 + (p.x - W / 2) * 0.5, ownY + (a.team === 0 ? -1 : 1) * CELL * 1.6, 8);
    if (K.dawdle(w, a, dt)) return [0, 0];
    // Get behind the puck (on the side away from their goal), then run through it.
    const gx = W / 2, dx = p.x - gx, dy = p.y - goalY, d = Math.hypot(dx, dy) || 1;
    const bx = Math.max(R, Math.min(W - R, p.x + (dx / d) * 30)), by = Math.max(R, Math.min(H - R, p.y + (dy / d) * 30));
    const lined = Math.hypot(bx - a.x, by - a.y) < 18 || (C.dist(a, p) < 46 && Math.abs(C.angDiff(Math.atan2(goalY - a.y, gx - a.x) - Math.atan2(p.y - a.y, p.x - a.x))) < 0.5);
    if (lined) { if (a.cd <= 0 && C.dist(a, p) < CELL * 1.1) K.dash(a); return K.toward(a, p.x, p.y, 0); }
    // Don't knock it toward our own goal on the way round.
    const wrong = a.team === 0 ? a.y < p.y : a.y > p.y;
    return wrong && Math.abs(a.x - p.x) < 34 ? K.toward(a, p.x + (a.x < p.x ? -50 : 50), by) : K.toward(a, bx, by);
  },

  tick(w, dt) {
    K.cool(w, dt);
    const p = puckOf(w), H = w.rows * CELL;
    // Everyone touching the puck pushes it; two at once share the push, so a face-off squirts sideways.
    let hx = 0, hy = 0, hits = 0, hard = 0, ox = 0, oy = 0;
    for (const a of w.ac) {
      if (a === p || a.frozen) continue;
      const d = C.dist(a, p);
      if (d > R + PR) continue;
      const nx = (p.x - a.x) / (d || 1), ny = (p.y - a.y) / (d || 1), sp = a.dash > 0 ? SLAP : a.moving || a.bot ? HIT : TAP;
      hx += nx * sp; hy += ny * sp; hits++; if (sp > hard) { hard = sp; p.last = a.id; }
      ox = a.x + nx * (R + PR + 1); oy = a.y + ny * (R + PR + 1);
      if (a.dash > 0) C.fx(w, 'ring', p.x, p.y, '#ffffff');
    }
    if (hits === 1 && !C.hitWall(w.maze, ox, oy, PR)) { p.x = ox; p.y = oy; }
    if (hits) {
      p.vx = hx / hits; p.vy = hy / hits;
      // A dead-even squeeze pops out to the side.
      if (hits > 1 && Math.hypot(p.vx, p.vy) < 60) { const s = C.rnd(w) < 0.5 ? -1 : 1; p.vx = s * HIT * 0.8; p.vy = (C.rnd(w) - 0.5) * 80; }
    }
    // A goal: the puck reaches an end wall inside the goal mouth.
    const ny = p.y + p.vy * dt, inMouth = p.x > MOUTH[0] + PR * 0.5 && p.x < MOUTH[1] - PR * 0.5;
    if (inMouth && (ny < PR + 1 || ny > H - PR - 1)) {
      const t = ny < H / 2 ? 0 : 1, by = w.ac.find((a) => a.id === p.last && a.team === t);
      w.tw[t]++;
      if (by) C.addPoints(w, by.id, 3);
      C.fx(w, 'score', p.x, t === 0 ? 6 : H - 6, TEAM[t].col);
      C.endRound(w, `${TEAM[t].name} scores!${by && C.isPerson(w, by) ? ` ${C.nameOf(w, by)} +3` : ''}`);
      p.vx = p.vy = 0;
      return true;
    }
    K.glide(w, p, dt, PR, 0.75, 0.8);
    p.a += (Math.hypot(p.vx, p.vy) / 40) * dt;
    if (w.clock >= ROUND) { C.endRound(w, 'Time! No goal, face off again'); return true; }
    return false;
  },

  over(w) { return w.tw.some((n) => n >= w.opts.rounds) || w.round >= w.opts.rounds * 3; },
  finish: K.teamFinish,
  pack: (a) => K.pack(a),
  extra(w) { return { left: K.left(w, ROUND), tw: w.tw }; },
  line: (w) => `Face-off ${w.round} · Blue ${w.tw[0]} – ${w.tw[1]} Gold · first to ${w.opts.rounds}`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL;
    C.drawMaze(c, sc, '#f1f6f9', '#8aa3b5', 'rgba(0,0,0,0)', () => {
      c.strokeStyle = 'rgba(232,115,95,.45)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke();
      c.beginPath(); c.arc(W / 2, H / 2, CELL, 0, 7); c.stroke();
      c.strokeStyle = 'rgba(126,164,216,.5)'; for (const y of [H * 0.27, H * 0.73]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
      // Each end wears the color of the team that defends it: Blue at the bottom, Gold at the top.
      [[0, TEAM[1]], [H, TEAM[0]]].forEach(([y, t]) => { c.fillStyle = t.ground; c.beginPath(); c.arc(W / 2, y, CELL * 1.5, 0, 7); c.fill(); });
    });
    c.fillStyle = TEAM[1].col; C.rr(c, MOUTH[0], -5, MOUTH[1] - MOUTH[0], 10, 5);
    c.fillStyle = TEAM[0].col; C.rr(c, MOUTH[0], H - 5, MOUTH[1] - MOUTH[0], 10, 5);
    K.people(c, sc, { skip: (p) => p.kind === 'k' });
    const p = sc.ac.find((q) => q.kind === 'k');
    if (p) drawPuck(c, p.x, p.y, p.a);
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], mine = me ? (me.f & 128 ? 1 : 0) : 0;
    return { chips: [...K.teamChips(sc), K.timeChip(sc.s.x)], btn: K.dashBtn(me), tip: me ? `You're ${TEAM[mine].name}: knock the puck into the ${TEAM[1 - mine].name} goal at the ${mine ? 'bottom' : 'top'}` : '', teams: true };
  },
};

const puckOf = (w) => w.ac.find((a) => a.kind === 'k');
function drawPuck(c, x, y, a = 0) {
  c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(x + 2, y + 4, PR + 1, PR - 2, 0, 0, 7); c.fill();
  c.fillStyle = '#17181a'; C.circ(c, x, y, PR); c.fillStyle = '#3b3f46'; C.circ(c, x, y - 1, PR - 3);
  c.fillStyle = '#f2cf6b'; C.circ(c, x + Math.cos(a) * 5, y - 1 + Math.sin(a) * 5, 2.2);
}
/** Pictures for the rules chart: puck, shot, goal. */
function icon(c, kind = 'puck') {
  c.scale(1.7, 1.7);
  if (kind === 'puck') { c.scale(1.6, 1.6); drawPuck(c, 0, 0, 0.6); return; }
  if (kind === 'goal') { c.fillStyle = TEAM[1].col; C.rr(c, -26, -18, 52, 9, 4); drawPuck(c, 0, -2, 0); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 22); c.lineTo(0, 12); c.stroke(); return; }
  const p = { x: -14, y: 2, a: 0, col: '#9dbbe8' }; C.drawPerson(c, p, 0, { calm: true }); K.dashLines(c, p, 13, 'rgba(255,255,255,.7)'); drawPuck(c, 12, 2, 0);
}

G.icon = icon; // the rules pictures find it on the game

return { drawPuck, icon, default: G };
})();

// ---- public/arena/sheep-shuffle.js
const __m19 = (() => {
const C = __m6;
const K = __m8;
// Sheep Shuffle: herding in a meadow, an original Arcade game. Sheep run away from anyone who
// comes close. Get behind them and walk them into your team's pen. Tap Bark to send the sheep
// near you running. The team with more sheep in its pen wins.

const { CELL, R, TEAM } = K;
const ROUND = 60, SHEEP = 7, SR = 11, SCARE = 92, TROT = 100, BARK = 165, BARK_V = 210, PEN_W = [2 * CELL, 5 * CELL], PEN_H = CELL * 1.15;

const G = {
  id: 'sheep-shuffle', name: 'Sheep Shuffle', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    const W = w.cols * CELL, H = w.rows * CELL;
    K.teams(w, (team, k) => [[1, 5, 0, 6, 3][k % 5], team === 0 ? w.rows - 3 : 2]);
    for (let k = 0; k < SHEEP; k++) w.ac.push({ id: `sheep${k}`, kind: 's', phys: 1, col: '#ffffff', x: W * (0.18 + 0.64 * C.rnd(w)), y: H * (0.4 + 0.2 * C.rnd(w)), a: C.rnd(w) * 6.28, vx: 0, vy: 0, alive: 1, pen: -1, gz: C.rnd(w) * 3 });
    w.ex = { n: [0, 0] };
    C.say(w, w.round === 1 ? 'Walk the sheep into your pen!' : 'More sheep!');
  },

  speed: (w, a) => K.run(w, a),
  button: () => 'Bark',
  action(w, a) {
    if (!K.dash(a, 3)) return;
    a.dash = 0.2;
    C.fx(w, 'ring', a.x, a.y, '#ffffff');
    for (const s of flock(w)) { const d = C.dist(s, a); if (d < BARK) { s.vx = ((s.x - a.x) / (d || 1)) * BARK_V; s.vy = ((s.y - a.y) / (d || 1)) * BARK_V; s.run = 0.8; } }
  },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const W = w.cols * CELL, H = w.rows * CELL, px = W / 2, py = a.team === 0 ? H - PEN_H / 2 : PEN_H / 2;
    const s = K.nearest(a, flock(w));
    if (!s || K.dawdle(w, a, dt)) return [0, 0];
    // Stand on the far side of the sheep from our pen, then walk at it.
    const dx = s.x - px, dy = s.y - py, d = Math.hypot(dx, dy) || 1;
    const bx = Math.max(R, Math.min(W - R, s.x + (dx / d) * 56)), by = Math.max(R, Math.min(H - R, s.y + (dy / d) * 56));
    if (Math.hypot(bx - a.x, by - a.y) < 26) { if (a.cd <= 0 && a.bot !== 'easy' && d > CELL * 2) G.action(w, a); return K.toward(a, s.x, s.y, 30); }
    const wrong = Math.hypot(a.x - px, a.y - py) < d && C.dist(a, s) < 80;
    return wrong ? K.toward(a, s.x + (a.x < s.x ? -80 : 80), by) : K.toward(a, bx, by);
  },

  tick(w, dt) {
    K.cool(w, dt);
    const H = w.rows * CELL, herders = w.ac.filter((a) => a.team != null);
    let changed = false;
    for (const s of flock(w)) {
      s.run = Math.max(0, (s.run || 0) - dt);
      let fx = 0, fy = 0;
      for (const a of herders) { const d = C.dist(a, s); if (d < SCARE) { fx += ((s.x - a.x) / (d || 1)) * (1 - d / SCARE); fy += ((s.y - a.y) / (d || 1)) * (1 - d / SCARE); } }
      const f = Math.hypot(fx, fy);
      if (f > 0.02 && !s.run) { s.vx += ((fx / f) * TROT - s.vx) * Math.min(1, 6 * dt); s.vy += ((fy / f) * TROT - s.vy) * Math.min(1, 6 * dt); }
      else if (!s.run) {
        // Nobody near: graze, with a little wander now and then.
        s.gz -= dt;
        if (s.gz <= 0) { s.gz = 2 + C.rnd(w) * 3; const t = C.rnd(w) * 6.28; s.vx = Math.cos(t) * 22; s.vy = Math.sin(t) * 22; }
      }
      K.glide(w, s, dt, SR, s.run ? 1.2 : f > 0.02 ? 0 : 0.8, 0.5);
      if (s.vx || s.vy) s.a = Math.atan2(s.vy, s.vx);
      const t = s.x > PEN_W[0] && s.x < PEN_W[1] ? (s.y > H - PEN_H ? 0 : s.y < PEN_H ? 1 : -1) : -1;
      if (t < 0) continue;
      s.pen = t; s.vx = s.vy = 0;
      const k = w.ex.n[t]++;
      s.x = PEN_W[0] + 26 + (k % 5) * 32; s.y = (t === 0 ? H - PEN_H / 2 : PEN_H / 2) + (k > 4 ? 16 : -8); s.a = Math.PI / 2;
      w.tw[t]++; changed = true;
      const by = K.nearest(s, herders.filter((a) => a.team === t && C.dist(a, s) < CELL * 3.5));
      if (by) C.addPoints(w, by.id, 1);
      C.fx(w, 'score', s.x, s.y, TEAM[t].col); C.say(w, `A sheep for ${TEAM[t].name}!${by && C.isPerson(w, by) ? ` ${C.nameOf(w, by)} +1` : ''}`);
    }
    const n = w.ex.n, done = !flock(w).length;
    if (done || w.clock >= ROUND) {
      const t = n[0] > n[1] ? 0 : n[1] > n[0] ? 1 : -1;
      if (t >= 0) for (const a of herders) if (a.team === t) C.addPoints(w, a.id, 2);
      C.endRound(w, t < 0 ? `${done ? 'All in' : 'Time'}! A tie, ${n[0]} sheep each` : `${done ? 'All in' : 'Time'}! ${TEAM[t].name} penned ${n[t]} to ${n[1 - t]}. +2`);
      changed = true;
    }
    return changed;
  },

  finish: K.teamFinish,
  pack: (a) => (a.kind === 's' ? [(a.pen >= 0 ? 8 : 0) | (Math.hypot(a.vx, a.vy) > 30 ? 64 : 0), 0, 0] : K.pack(a)),
  extra(w) { return { left: K.left(w, ROUND), tw: w.tw, n: w.ex.n }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · Blue ${w.tw[0]} – ${w.tw[1]} Gold`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL;
    C.drawMaze(c, sc, '#d6ebc0', '#8a6f4d', 'rgba(122,163,90,.12)', () => {
      [[H - PEN_H, 0], [0, 1]].forEach(([y, t]) => {
        c.fillStyle = TEAM[t].ground; c.fillRect(PEN_W[0], y, PEN_W[1] - PEN_W[0], PEN_H);
        c.strokeStyle = TEAM[t].col; c.lineWidth = 5; c.setLineDash([12, 7]); c.strokeRect(PEN_W[0], y, PEN_W[1] - PEN_W[0], PEN_H); c.setLineDash([]);
      });
    });
    for (const p of sc.ac) if (p.kind === 's') drawSheep(c, p.x, p.y, p.a, p.f & 64 && !sc.calm ? sc.time : 0);
    K.people(c, sc, { skip: (p) => p.kind === 's' });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x, mine = me ? (me.f & 128 ? 1 : 0) : 0;
    const chips = [[TEAM[0].col, 'Blue', String(x.n[0]), mine === 0], [TEAM[1].col, 'Gold', String(x.n[1]), mine === 1], K.timeChip(x)];
    return { chips, btn: K.dashBtn(me, 'Bark'), tip: me ? `Your pen is at the ${mine ? 'top' : 'bottom'}. Get behind a sheep and walk it in` : '', teams: true };
  },
};

const flock = (w) => w.ac.filter((a) => a.kind === 's' && a.pen < 0);
function drawSheep(c, x, y, a = 0, time = 0) {
  const hop = time ? Math.abs(Math.sin(time * 12)) * 2 : 0;
  c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(x + 1, y + 5, 12, 6, 0, 0, 7); c.fill();
  c.save(); c.translate(x, y - hop);
  c.fillStyle = '#ffffff'; for (let k = 0; k < 6; k++) { const t = (k / 6) * 6.283; C.circ(c, Math.cos(t) * 7, Math.sin(t) * 6, 6); } C.circ(c, 0, 0, 8);
  const hx = Math.cos(a) * 10, hy = Math.sin(a) * 9;
  c.fillStyle = '#3b3f46'; C.circ(c, hx, hy, 5);
  c.fillStyle = '#fff'; C.circ(c, hx + Math.cos(a) * 2 - Math.sin(a) * 2, hy + Math.sin(a) * 2 + Math.cos(a) * 2, 1.3); C.circ(c, hx + Math.cos(a) * 2 + Math.sin(a) * 2, hy + Math.sin(a) * 2 - Math.cos(a) * 2, 1.3);
  c.restore();
}
/** Pictures for the rules chart: sheep, herd, pen. */
function icon(c, kind = 'sheep') {
  c.scale(1.7, 1.7);
  if (kind === 'sheep') { c.scale(1.7, 1.7); drawSheep(c, 0, 0, 0.4); return; }
  if (kind === 'pen') { c.fillStyle = TEAM[0].ground; c.fillRect(-26, -16, 52, 32); c.strokeStyle = TEAM[0].col; c.lineWidth = 4; c.setLineDash([8, 5]); c.strokeRect(-26, -16, 52, 32); c.setLineDash([]); drawSheep(c, -8, 0, 1.57); drawSheep(c, 12, 2, 1.57); return; }
  C.drawPerson(c, { x: -16, y: 2, a: 0, col: '#9dbbe8' }, 0, { calm: true }); drawSheep(c, 14, 2, 0);
}

G.icon = icon; // the rules pictures find it on the game

return { drawSheep, icon, default: G };
})();

// ---- public/arena/hop-across.js
const __m20 = (() => {
const C = __m6;
const K = __m8;
// Hop Across: a crossing race, an original Arcade game. Stars wait at the top. Carts roll along
// the lanes in between. Cross, grab a star and carry it home to the bottom. A cart bumps you back
// home (and the star goes back), then you go again. Nobody is ever out.

const { CELL, R } = K;
const ROUND = 60, LANES = [2, 3, 4, 6, 7, 8], STARS = 3, CARRY = 0.92;
const LANE_V = [62, -84, 54, -70, 96, -58], LANE_N = [2, 2, 2, 2, 1, 2];

const G = {
  id: 'hop-across', name: 'Hop Across', cols: 7, rows: 11, open: 1, kit: true, want: 3,
  defaults: {}, choices: {},

  setup(w) {
    const W = w.cols * CELL;
    K.everyone(w, (i) => [[3, 1, 5, 2, 4, 0][i % 6], w.rows - 1], (p, i) => ({ star: 0, home: [[3, 1, 5, 2, 4, 0][i % 6], w.rows - 1] }));
    LANES.forEach((row, li) => {
      const v = LANE_V[li] * K.pace(w), n = LANE_N[li], len = 54 + ((li * 13) % 3) * 12;
      for (let k = 0; k < n; k++) w.ac.push({ id: `cart${li}_${k}`, kind: 'c', phys: 1, col: ['#e8735f', '#f0a15b', '#86c9bb', '#bfb0e3'][(li + k) % 4], x: ((k + C.rnd(w) * 0.5) / n) * (W + 120) - 60, y: row * CELL + CELL / 2, a: v > 0 ? 0 : Math.PI, vx: v, vy: 0, alive: 1, len });
    });
    for (let k = 0; k < STARS; k++) K.dropAt(w, 'star', [1 + k * 2 + (k === 1 ? 0 : 0), 0]);
    w.ex = {};
    C.say(w, 'Cross the lanes, bring a star home!');
  },

  speed: (w, a) => K.run(w, a) * (a.star ? CARRY : 1),
  unpack: (f) => ({ star: f & 8 ? 1 : 0 }),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const H = w.rows * CELL, W = w.cols * CELL, v = G.speed(w, a);
    let tx, ty;
    if (a.star) { tx = a.x; ty = H - CELL * 0.5; } else { const s = K.nearest(a, w.it); if (!s) return [0, 0]; tx = s.x; ty = s.y; }
    const dir = ty < a.y ? -1 : 1, side = Math.max(-1, Math.min(1, (tx - a.x) / 40));
    // A cart can only touch you near the middle of its lane, so the lines between lanes are safe
    // places to wait. Stand on a line, look at the next lane, and cross when the gap is big enough.
    const mid = (row) => row * CELL + CELL / 2, DANGER = 17 + R - 5, span = W + 120;
    const inside = LANES.find((row) => Math.abs(a.y - mid(row)) < DANGER + 1);
    if (inside != null) return [0, dir];
    const next = LANES.find((row) => (mid(row) - a.y) * dir > 0 && Math.abs(mid(row) - a.y) < CELL + 4);
    if (next == null) return Math.abs(ty - a.y) < 8 ? K.toward(a, tx, ty) : [side, dir];
    const gap = Math.abs(mid(next) - a.y), care = { easy: -7, medium: 3, hard: 9 }[a.bot] ?? 3;
    const t0 = Math.max(0, (gap - DANGER - 3) / v), t1 = (gap + DANGER + 3) / v;
    let clear = true;
    for (const q of w.ac) {
      if (q.kind !== 'c' || Math.floor(q.y / CELL) !== next) continue;
      for (let t = t0; t <= t1 + 0.01; t += 0.08) {
        const qx = ((((q.x + q.vx * t + 60) % span) + span) % span) - 60;
        if (Math.abs(qx - a.x) < q.len / 2 + R + care) { clear = false; break; }
      }
      if (!clear) break;
    }
    if (clear && !K.dawdle(w, a, dt)) return [0, dir];
    // Wait on the line (step up to it first), sliding toward the star while waiting.
    return [side * 0.5, gap > DANGER + 6 ? dir * 0.6 : 0];
  },

  tick(w, dt) {
    K.cool(w, dt);
    const W = w.cols * CELL, H = w.rows * CELL, people = w.ac.filter((a) => a.kind === 'p');
    let changed = false;
    for (const q of w.ac) {
      if (q.kind !== 'c') continue;
      q.x += q.vx * dt;
      if (q.vx > 0 && q.x > W + 60) q.x = -60; else if (q.vx < 0 && q.x < -60) q.x = W + 60;
      for (const a of people) {
        if (a.imm > 0 || a.stun > 0 || Math.abs(a.x - q.x) > q.len / 2 + R - 5 || Math.abs(a.y - q.y) > 17 + R - 5) continue;
        C.fx(w, 'tag', a.x, a.y, a.col); C.say(w, `Bonk! ${C.nameOf(w, a)} goes back home`);
        if (a.star) { a.star = 0; K.dropAt(w, 'star', [freeTop(w), 0]); }
        K.place(w, a, a.home, 1.2); K.daze(a, 0.6);
      }
    }
    for (const a of people) {
      if (a.frozen) continue;
      if (!a.star) {
        const s = w.it.find((it) => Math.hypot(it.x - a.x, it.y - a.y) < R + 12);
        if (s) { w.it = w.it.filter((it) => it !== s); a.star = 1; C.fx(w, 'ring', a.x, a.y, '#f2cf6b'); }
      } else if (a.y > H - CELL) {
        a.star = 0; C.addPoints(w, a.id, 2); changed = true;
        C.fx(w, 'score', a.x, a.y, '#f2cf6b'); C.say(w, `${C.nameOf(w, a)} brought a star home! +2`);
        K.dropAt(w, 'star', [freeTop(w), 0]);
      }
    }
    if (w.clock >= ROUND) { C.endRound(w, 'Time! The carts roll on'); changed = true; }
    return changed;
  },

  pack: (a) => (a.kind === 'c' ? [a.vx > 0 ? 16 : 0, Math.round(a.len), 0] : K.pack(a, 0, a.star ? 8 : 0)),
  extra(w) { return { left: K.left(w, ROUND) }; },

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL;
    C.drawMaze(c, sc, '#dfeecd', '#7aa35a', 'rgba(0,0,0,0)', () => {
      c.fillStyle = '#c9c4bb'; for (const r of LANES) c.fillRect(0, r * CELL + 4, W, CELL - 8);
      c.fillStyle = 'rgba(255,255,255,.55)'; for (const r of LANES) for (let x = 14; x < W; x += 60) c.fillRect(x, r * CELL + CELL / 2 - 2, 28, 4);
      c.fillStyle = 'rgba(242,207,107,.3)'; c.fillRect(0, 0, W, CELL);
      c.fillStyle = 'rgba(157,187,232,.35)'; c.fillRect(0, H - CELL, W, CELL);
    });
    for (const it of sc.it) K.star(c, it.x, it.y + (sc.calm ? 0 : Math.sin(sc.time * 4 + it.n) * 2), 11);
    for (const p of sc.ac) if (p.kind === 'c') drawCart(c, p.x, p.y, p.v || 60, p.col, p.f & 16 ? 1 : -1);
    K.people(c, sc, { skip: (p) => p.kind === 'c', over: (p) => { if (p.f & 8) K.star(c, p.x, p.y - R - 8, 9); } });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const tip = !me ? '' : me.f & 8 ? 'Take the star home to the bottom!' : 'Cross to the top for a star. Mind the carts';
    return { chips: [K.timeChip(sc.s.x)], btn: K.dashBtn(me), tip };
  },
};

/** A top-row cell with no star on it. */
function freeTop(w) {
  const taken = new Set(w.it.map((it) => Math.floor(it.x / CELL))), open = [1, 3, 5, 0, 2, 4, 6].filter((cx) => !taken.has(cx));
  return open[Math.floor(C.rnd(w) * Math.min(3, open.length))] ?? 3;
}
function drawCart(c, x, y, len, col, dir = 1) {
  c.fillStyle = 'rgba(0,0,0,.18)'; C.rr(c, x - len / 2 + 2, y - 13, len, 32, 8);
  c.fillStyle = '#3b3f46'; for (const s of [-1, 1]) { C.rr(c, x + s * (len / 2 - 14) - 6, y - 21, 12, 8, 3); C.rr(c, x + s * (len / 2 - 14) - 6, y + 13, 12, 8, 3); }
  c.fillStyle = C.shade(col, 0.7); C.rr(c, x - len / 2, y - 17, len, 34, 8);
  c.fillStyle = col; C.rr(c, x - len / 2 + 3, y - 15, len - 6, 27, 6);
  c.fillStyle = '#fbf8f2'; C.rr(c, x + dir * (len / 2 - 15) - 5, y - 11, 10, 19, 3);
}
/** Pictures for the rules chart: star, cart, home. */
function icon(c, kind = 'star') {
  c.scale(1.7, 1.7);
  if (kind === 'star') { K.star(c, 0, 0, 20); return; }
  if (kind === 'cart') { drawCart(c, 0, 0, 52, '#e8735f', 1); return; }
  c.fillStyle = 'rgba(157,187,232,.5)'; C.rr(c, -28, -4, 56, 24, 6);
  C.drawPerson(c, { x: 0, y: 4, a: Math.PI / 2, col: '#86c9bb' }, 0, { calm: true }); K.star(c, 0, -15, 9);
}

G.icon = icon; // the rules pictures find it on the game

return { drawCart, icon, default: G };
})();

// ---- public/arena/puddle-karts.js
const __m21 = (() => {
const C = __m6;
const K = __m8;
// Puddle Karts: lap racing round a pond, an original Arcade game. Three laps. Puddles slow you
// down, arrow pads speed you up, and Boost is one tap away. Everybody finishes: once the winner is
// home the rest have 15 seconds, and every kart scores.

const { CELL, R } = K;
const ROUND = 80, LAPS = 3, KART = 150, AFTER = 15, PLACE = [5, 3, 2, 1, 1, 1, 1, 1], PUDDLE = 0.55, PAD = 1.5, PAD_T = 1.4, TAU = Math.PI * 2;
const ISLAND = [2, 2, 4, 8]; // the pond in the middle: columns 2 to 4, rows 2 to 8

const G = {
  id: 'puddle-karts', name: 'Puddle Karts', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    // A ring road two tiles wide round the pond.
    const m = w.maze, [c0, r0, c1, r1] = ISLAND;
    for (let r = r0; r <= r1; r++) { m.V[r][c0] = 1; m.V[r][c1 + 1] = 1; }
    for (let c = c0; c <= c1; c++) { m.H[r0][c] = 1; m.H[r1 + 1][c] = 1; }
    const W = w.cols * CELL, H = w.rows * CELL;
    K.everyone(w, () => [3, 9], () => ({ lap: 0, pr: 0, th: null, done: 0, boost: 0, wet: 0, padT: 0, pep: 0.95 + C.rnd(w) * 0.1, ln: C.rnd(w) }));
    // The grid: two by two behind the line on the bottom straight, facing right.
    w.ac.forEach((a, i) => { a.x = W / 2 - 24 - Math.floor(i / 2) * 38; a.y = H - CELL * (i % 2 ? 0.55 : 1.45); a.a = 0; });
    for (const [x, y] of [[44, H * 0.25], [W - 44, H * 0.5], [44, H * 0.72]]) K.drop(w, 'puddle', x, y);
    K.drop(w, 'pad', W - CELL, H * 0.62, {}); K.drop(w, 'pad', CELL, H * 0.4, {}); K.drop(w, 'pad', W * 0.36, CELL);
    w.ex = { out: 0, first: 0 };
    C.say(w, `${LAPS} laps. Go!`);
  },

  speed: (w, a) => KART * K.pace(w) * (a.dash > 0 || a.boost > 0 ? PAD : 1) * (a.wet ? PUDDLE : 1) * (a.bot ? ({ easy: 0.8, medium: 0.9, hard: 0.98 }[a.bot] ?? 0.9) * (a.pep || 1) : 1),
  unpack: (f) => ({ boost: f & 8 ? 1 : 0, wet: f & 16 ? 1 : 0 }),
  button: () => 'Boost',
  action(w, a) { if (K.dash(a, 4)) a.dash = 0.9; },

  bot(w, a, dt) {
    if (a.frozen || a.done) return [0, 0];
    // Round the ring the way laps count: along the bottom to the right, up the right side, back along the top, down the left.
    const W = w.cols * CELL, H = w.rows * CELL, [c0, r0, c1, r1] = ISLAND, lane = CELL * (0.7 + 0.6 * (a.ln ?? 0.5));
    const L = c0 * CELL, Rt = (c1 + 1) * CELL, T = r0 * CELL, B = (r1 + 1) * CELL;
    const to = a.y > B && a.x < Rt ? [W - lane, H - lane] : a.x > Rt && a.y > T ? [W - lane, lane] : a.y < T && a.x > L ? [lane, lane] : [lane, H - lane];
    if (a.cd <= 0 && !a.wet && !K.dawdle(w, a, dt) && Math.abs(to[0] - a.x) + Math.abs(to[1] - a.y) > CELL * 4) G.action(w, a);
    return K.toward(a, ...to, 0);
  },

  tick(w, dt) {
    K.cool(w, dt);
    const W = w.cols * CELL, H = w.rows * CELL, ex = w.ex;
    let changed = false;
    for (const a of w.ac) {
      a.boost = Math.max(0, a.boost - dt); a.padT = Math.max(0, a.padT - dt);
      a.wet = w.it.some((it) => it.k === 'puddle' && Math.hypot(it.x - a.x, (it.y - a.y) * 1.4) < 30) && !(a.boost > 0) ? 1 : 0;
      if (!a.padT && w.it.some((it) => it.k === 'pad' && Math.hypot(it.x - a.x, it.y - a.y) < 26)) { a.boost = PAD_T; a.padT = 2.5; C.fx(w, 'ring', a.x, a.y, '#f2cf6b'); }
      if (a.done) continue;
      // Laps are counted by how far round the pond you have gone, so cutting back never counts.
      const th = Math.atan2((a.y - H / 2) / H, (a.x - W / 2) / W);
      if (a.th != null) a.pr -= C.angDiff(th - a.th);
      a.th = th;
      const lap = Math.floor(a.pr / TAU);
      if (lap > a.lap) {
        a.lap = lap; changed = true;
        if (lap >= LAPS) {
          a.done = 1; a.ice = 1; const place = ex.out++;
          C.addPoints(w, a.id, PLACE[place] ?? 1);
          if (!place) ex.first = w.clock;
          C.fx(w, 'score', a.x, a.y, a.col); C.say(w, `${C.nameOf(w, a)} finishes ${['1st', '2nd', '3rd'][place] || `${place + 1}th`}! +${PLACE[place] ?? 1}`);
        } else C.say(w, `${C.nameOf(w, a)}: lap ${lap + 1} of ${LAPS}`);
      }
    }
    const allIn = ex.out >= w.ac.length;
    if (allIn || (ex.out && w.clock - ex.first >= AFTER) || w.clock >= ROUND) {
      for (const a of w.ac) if (!a.done) C.addPoints(w, a.id, 1);
      C.endRound(w, allIn ? 'Everyone is home!' : ex.out ? 'Race over! +1 for every kart still out' : 'Time! +1 each');
      changed = true;
    }
    return changed;
  },

  pack: (a) => K.pack(a, Math.min(LAPS, (a.lap || 0) + (a.done ? 0 : 1)), (a.boost > 0 || a.dash > 0 ? 8 : 0) | (a.wet ? 16 : 0) | (a.done ? 32 : 0)),
  extra(w) { return { left: K.left(w, ROUND), go: w.ex.out ? Math.max(0, Math.ceil(AFTER - (w.clock - w.ex.first))) : -1 }; },

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, [c0, r0, c1, r1] = ISLAND;
    C.drawMaze(c, sc, '#5c6470', '#e9e4d8', 'rgba(255,255,255,.03)', () => {
      c.fillStyle = '#8fbf6a'; C.rr(c, c0 * CELL, r0 * CELL, (c1 - c0 + 1) * CELL, (r1 - r0 + 1) * CELL, 14);
      c.fillStyle = '#7fb0d6'; c.beginPath(); c.ellipse(W / 2, H / 2, CELL * 1.05, CELL * 2.6, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(255,255,255,.35)'; C.rr(c, W / 2 - 30, H / 2 - 60, 26, 5, 2); C.rr(c, W / 2 + 4, H / 2 + 40, 30, 5, 2);
      // The start line, checkered, across the bottom straight.
      for (let k = 0; k < 8; k++) for (let j = 0; j < 2; j++) { c.fillStyle = (k + j) % 2 ? '#17181a' : '#fbf8f2'; c.fillRect(W / 2 - 8 + j * 8, (r1 + 1) * CELL + k * 15, 8, 15); }
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.setLineDash([14, 12]); c.strokeRect(CELL, CELL, W - 2 * CELL, H - 2 * CELL); c.setLineDash([]);
    });
    for (const it of sc.it) {
      if (it.k === 'puddle') { c.fillStyle = '#7fb0d6'; c.beginPath(); c.ellipse(it.x, it.y, 30, 20, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(it.x - 8, it.y - 5, 9, 4, 0, 0, 7); c.fill(); }
      else {
        // An arrow pad: its chevrons point the way round (up the right side, left along the top, down the left side).
        const ang = it.x > (c1 + 1) * CELL && it.y > r0 * CELL ? -Math.PI / 2 : it.y < r0 * CELL ? Math.PI : it.x < c0 * CELL ? Math.PI / 2 : 0;
        c.fillStyle = '#f2cf6b'; C.circ(c, it.x, it.y, 20);
        c.save(); c.translate(it.x, it.y); c.rotate(ang); c.fillStyle = '#c99a2e';
        for (const d of [-7, 3]) { c.beginPath(); c.moveTo(d - 4, -9); c.lineTo(d + 6, 0); c.lineTo(d - 4, 9); c.fill(); }
        c.restore();
      }
    }
    for (const p of sc.ac) {
      if (p.f & 16 && !sc.calm) { c.fillStyle = 'rgba(127,176,214,.8)'; for (const s of [-1, 1]) C.circ(c, p.x - Math.cos(p.a) * 16 - Math.sin(p.a) * 9 * s, p.y - Math.sin(p.a) * 16 + Math.cos(p.a) * 9 * s, 4); }
      drawKart(c, p, p.f & 8 && !sc.calm ? sc.time : 0);
      if (p.me) { c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.arc(p.x, p.y, R + 9, 0, 7); c.stroke(); c.fillStyle = '#e255b4'; c.beginPath(); c.moveTo(p.x - 5, p.y - R - 18); c.lineTo(p.x + 5, p.y - R - 18); c.lineTo(p.x, p.y - R - 11); c.fill(); }
    }
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x;
    const chips = [['#f2cf6b', 'Lap', `${me?.v || 1}/${LAPS}`], x.go >= 0 ? ['#e255b4', 'Finish in', `${x.go}s`] : K.timeChip(x)];
    const tip = !me ? '' : me.f & 32 ? 'Finished! Nice driving' : me.f & 16 ? 'Splash! Puddles slow you down' : 'Follow the road round the pond';
    return { chips, btn: K.dashBtn(me, 'Boost'), tip };
  },
};

function drawKart(c, p, time = 0) {
  c.save(); c.translate(p.x, p.y); c.rotate(p.a);
  c.fillStyle = 'rgba(0,0,0,.2)'; C.rr(c, -15, -9, 32, 22, 6);
  c.fillStyle = '#17181a'; for (const [x, y] of [[-13, -14], [7, -14], [-13, 8], [7, 8]]) C.rr(c, x, y, 9, 6, 2);
  c.fillStyle = C.shade(p.col, 0.62); C.rr(c, -16, -11, 32, 22, 7); c.fillStyle = p.col; C.rr(c, -14, -9, 27, 18, 5);
  c.fillStyle = '#fbf8f2'; C.circ(c, -1, 0, 6.5); c.fillStyle = '#17181a'; C.circ(c, 2, -2.2, 1.5); C.circ(c, 2, 2.2, 1.5);
  if (time) { c.fillStyle = Math.floor(time * 20) % 2 ? '#f0a15b' : '#f2cf6b'; c.beginPath(); c.moveTo(-16, -5); c.lineTo(-28, 0); c.lineTo(-16, 5); c.fill(); }
  c.restore();
}
/** Pictures for the rules chart: kart, puddle, pad. */
function icon(c, kind = 'kart') {
  c.scale(1.7, 1.7);
  if (kind === 'puddle') { c.fillStyle = '#7fb0d6'; c.beginPath(); c.ellipse(0, 4, 28, 16, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-8, -1, 9, 4, 0, 0, 7); c.fill(); return; }
  if (kind === 'pad') { c.fillStyle = '#f2cf6b'; C.circ(c, 0, 0, 20); c.fillStyle = '#c99a2e'; for (const d of [-7, 3]) { c.beginPath(); c.moveTo(d - 4, -9); c.lineTo(d + 6, 0); c.lineTo(d - 4, 9); c.fill(); } return; }
  c.scale(1.4, 1.4); drawKart(c, { x: 0, y: 0, a: 0, col: '#e6b3c8' }, 0);
}

G.icon = icon; // the rules pictures find it on the game

return { drawKart, icon, default: G };
})();

// ---- public/arena/slide-stones.js
const __m22 = (() => {
const C = __m6;
const K = __m8;
// Slide Stones: team stone sliding on ice, an original Arcade game. Stand in your end, face the
// rings, tap Slide to start the power ring and tap again to let the stone go. Stones bump each
// other. When the stones stop, the team nearest the middle scores one for every stone that beats
// the other team's best.

const { CELL, R, TEAM } = K;
const ROUND = 50, SR = 11, HOUSE = 96, STONES = 3, VMIN = 90, VMAX = 400, DRAG = 0.75, SWEEP = 1.3, CD = 1.2, LINE = 3;

/** How hard the stone leaves for a ring value 0 to 1. */
const push = (pow) => VMIN + (VMAX - VMIN) * Math.max(0, Math.min(1, pow));
const mid = (w) => [(w.cols * CELL) / 2, (w.rows * CELL) / 2];
const stonesOf = (w) => w.ac.filter((a) => a.kind === 'o');

const G = {
  id: 'slide-stones', name: 'Slide Stones', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    // A rail across each end: sliders stay behind it, stones slide under it.
    const m = w.maze;
    for (let c = 0; c < w.cols; c++) { m.H[LINE][c] = 1; m.H[w.rows - LINE][c] = 1; }
    K.teams(w, (team, k) => [[3, 1, 5, 2, 4][k % 5], team === 0 ? w.rows - 2 : 1], () => ({ left: STONES, ch: 0, pow: 0, up: 1 }));
    w.ex = { still: 0, n: 0 };
    C.say(w, w.round === 1 ? 'Slide your stones into the rings' : `End ${w.round}`);
  },

  speed: (w, a) => K.run(w, a, a.ch ? 50 : 104),
  unpack: (f, v, n) => ({ ch: f & 8 ? 1 : 0, pow: n / 100 }),
  button: (a) => (a.ch ? 'Let go' : 'Slide'),

  action(w, a) {
    if (a.frozen || a.kind === 'o' || !a.left) return;
    if (!a.ch) { if (a.cd > 0) return; a.ch = 1; a.pow = 0; a.up = 1; return; }
    // Let go: the stone leaves from just in front of you, the way you face.
    const v = push(a.pow), H = w.rows * CELL, W = w.cols * CELL;
    const x = Math.max(SR, Math.min(W - SR, a.x + Math.cos(a.a) * (R + SR + 2))), y = Math.max(SR, Math.min(H - SR, a.y + Math.sin(a.a) * (R + SR + 2)));
    w.ac.push({ id: `st${++w.ex.n}`, kind: 'o', phys: 1, team: a.team, col: TEAM[a.team].col, by: a.id, x, y, a: 0, vx: Math.cos(a.a) * v, vy: Math.sin(a.a) * v, alive: 1 });
    a.left--; a.ch = 0; a.pow = 0; a.cd = CD;
    C.fx(w, 'ring', x, y, TEAM[a.team].col);
  },

  bot(w, a, dt) {
    if (a.frozen || !a.left) return K.toward(a, ...C.centre(...a.home), 6);
    const [mx, my] = mid(w);
    if (!a.spot) { const r = C.rnd(w); a.spot = [a.x + (r - 0.5) * 60, a.y]; const wob = { easy: 0.55, medium: 0.32, hard: 0.14 }[a.bot] ?? 0.32; a.err = (C.rnd(w) - 0.5) * wob; a.off = (C.rnd(w) - 0.5) * wob * 0.8; a.wait = 0.6 + C.rnd(w) * 2.5; }
    if (!a.ch && Math.hypot(a.spot[0] - a.x, a.spot[1] - a.y) > 8) return K.toward(a, ...a.spot, 4);
    a.wait -= dt;
    if (a.wait > 0) return [0, 0];
    // Face the middle (a little off for weaker bots), then let go when the ring is right for the distance.
    const d = Math.hypot(mx - a.x, my - a.y) - R - SR, want = (d * DRAG + 3 - VMIN) / (VMAX - VMIN) + a.err;
    a.a = Math.atan2(my - a.y, mx - a.x) + a.off;
    if (!a.ch) { if (a.cd <= 0) G.action(w, a); return [0, 0]; }
    if (Math.abs(a.pow - want) < 0.035 || (a.pow >= 0.98 && want > 1)) { G.action(w, a); a.spot = null; }
    return [0, 0];
  },

  tick(w, dt) {
    K.cool(w, dt);
    const W = w.cols * CELL, H = w.rows * CELL, st = stonesOf(w);
    for (const a of w.ac) {
      if (a.kind === 'o') continue;
      // Nobody steps over their line, whatever their phone says.
      const lim = a.team === 0 ? H - LINE * CELL + C.WALL_R : LINE * CELL - C.WALL_R;
      if (a.team === 0 ? a.y < lim : a.y > lim) { a.y = lim; a.fix = (a.fix || 0) + 1; }
      if (!a.ch) continue;
      // The power ring sweeps up and back down until you let go.
      a.pow += (a.up * dt) / SWEEP;
      if (a.pow >= 1) { a.pow = 1; a.up = -1; } else if (a.pow <= 0) { a.pow = 0; a.up = 1; }
    }
    let moving = false;
    for (const s of st) {
      const n = Math.max(1, Math.ceil((Math.hypot(s.vx, s.vy) * dt) / 5));
      for (let j = 0; j < n; j++) {
        s.x += (s.vx * dt) / n; s.y += (s.vy * dt) / n;
        if (s.x < SR) { s.x = SR; s.vx = Math.abs(s.vx) * 0.6; } else if (s.x > W - SR) { s.x = W - SR; s.vx = -Math.abs(s.vx) * 0.6; }
        if (s.y < SR) { s.y = SR; s.vy = Math.abs(s.vy) * 0.6; } else if (s.y > H - SR) { s.y = H - SR; s.vy = -Math.abs(s.vy) * 0.6; }
      }
      const k = Math.max(0, 1 - DRAG * dt); s.vx *= k; s.vy *= k;
      if (Math.hypot(s.vx, s.vy) < 3) s.vx = s.vy = 0; else { moving = true; s.a += (Math.hypot(s.vx, s.vy) / 60) * dt; }
    }
    // Stones knock each other on, like marbles.
    for (let i = 0; i < st.length; i++) for (let j = i + 1; j < st.length; j++) {
      const p = st[i], q = st[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
      if (d >= SR * 2 || !d) continue;
      const nx = dx / d, ny = dy / d, over = SR * 2 - d, rel = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny;
      p.x -= (nx * over) / 2; p.y -= (ny * over) / 2; q.x += (nx * over) / 2; q.y += (ny * over) / 2;
      if (rel > 0) { p.vx -= rel * nx * 0.95; p.vy -= rel * ny * 0.95; q.vx += rel * nx * 0.95; q.vy += rel * ny * 0.95; if (rel > 40) C.fx(w, 'ring', (p.x + q.x) / 2, (p.y + q.y) / 2, '#ffffff'); }
    }
    const waiting = w.ac.some((a) => a.kind !== 'o' && (a.left > 0 || a.ch));
    w.ex.still = moving || waiting ? 0 : w.ex.still + dt;
    if (w.ex.still >= 0.8 || w.clock >= ROUND) { C.endRound(w, score(w)); return true; }
    return false;
  },

  finish: K.teamFinish,
  pack: (a) => (a.kind === 'o' ? [a.team ? 128 : 0, 0, 0] : [K.flags(a, a.ch ? 8 : 0), a.left || 0, Math.round((a.pow || 0) * 100)]),
  extra(w) { return { left: K.left(w, ROUND), tw: w.tw }; },
  line: (w) => `End ${w.round} of ${w.opts.rounds} · Blue ${w.tw[0]} – ${w.tw[1]} Gold`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL;
    C.drawMaze(c, sc, '#eef5f9', 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', () => {
      K.teamGround(c, sc);
      drawHouse(c, W / 2, H / 2, 1);
      c.fillStyle = '#e8735f'; c.fillRect(0, LINE * CELL - 3, W, 6); c.fillRect(0, H - LINE * CELL - 3, W, 6);
      c.fillStyle = 'rgba(126,164,216,.35)'; c.fillRect(W / 2 - 1, LINE * CELL, 2, H - 2 * LINE * CELL);
    });
    for (const p of sc.ac) if (p.kind === 'o') drawStone(c, p.x, p.y, p.col, p.a);
    for (const p of sc.ac) {
      if (p.kind === 'o' || !(p.v > 0)) continue;
      // The stone you are holding, and the power ring while it fills.
      const sx = p.x + Math.cos(p.a) * (R + SR + 2), sy = p.y + Math.sin(p.a) * (R + SR + 2);
      c.globalAlpha = 0.85; drawStone(c, sx, sy, p.col, 0); c.globalAlpha = 1;
      if (p.ch) {
        c.strokeStyle = 'rgba(23,24,26,.18)'; c.lineWidth = 5; c.beginPath(); c.arc(p.x, p.y, R + 10, 0, 7); c.stroke();
        K.ring(c, p.x, p.y, R + 10, p.pow, p.pow > 0.8 ? '#e8735f' : p.pow > 0.35 ? '#5fae7b' : '#e9b949', 5);
        if (p.me) { const len = 40 + p.pow * 150; c.strokeStyle = 'rgba(23,24,26,.35)'; c.lineWidth = 3; c.setLineDash([6, 8]); c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.cos(p.a) * len, sy + Math.sin(p.a) * len); c.stroke(); c.setLineDash([]); }
      }
    }
    K.people(c, sc, { skip: (p) => p.kind === 'o' });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const tip = !me ? '' : !me.v ? 'All your stones are out. Watch them land' : me.ch ? 'Tap Let go when the ring looks right' : 'Face the rings and tap Slide';
    const btn = !me || !me.v ? { label: 'Slide', dim: 1 } : me.ch ? { label: 'Let go' } : me.w > 0 && !me.ch ? { label: 'Slide' } : { label: 'Slide' };
    return { chips: [...K.teamChips(sc), ['#9dbbe8', 'Stones', `${me?.v || 0}`], K.timeChip(sc.s.x)], btn, tip, teams: true };
  },
};

/** Count the end: the nearest team scores one for each stone in the rings that beats the other team's best. */
function score(w) {
  const [mx, my] = mid(w);
  const d = [0, 1].map((t) => stonesOf(w).filter((s) => s.team === t).map((s) => ({ s, d: Math.hypot(s.x - mx, s.y - my) })).filter((o) => o.d <= HOUSE + SR).sort((p, q) => p.d - q.d));
  if (!d[0].length && !d[1].length) return 'No stones in the rings';
  const t = !d[1].length || (d[0].length && d[0][0].d < d[1][0].d) ? 0 : 1, best = d[1 - t][0]?.d ?? 1e9;
  const good = d[t].filter((o) => o.d < best);
  w.tw[t] += good.length;
  for (const o of good) { C.addPoints(w, o.s.by, 2); C.fx(w, 'score', o.s.x, o.s.y, TEAM[t].col); }
  return `${TEAM[t].name} scores ${good.length}!`;
}

function drawHouse(c, x, y, k = 1) {
  for (const [r, col] of [[HOUSE, '#9dbbe8'], [HOUSE * 0.68, '#ffffff'], [HOUSE * 0.4, '#e8735f'], [HOUSE * 0.13, '#ffffff']]) { c.fillStyle = col; C.circ(c, x, y, r * k); }
}
function drawStone(c, x, y, col, a = 0) {
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x + 2, y + 3, SR + 1, SR - 1, 0, 0, 7); c.fill();
  c.fillStyle = '#8b9199'; C.circ(c, x, y, SR); c.fillStyle = '#c9ced4'; C.circ(c, x, y, SR - 2);
  c.fillStyle = col; C.circ(c, x, y, SR - 4.5);
  c.strokeStyle = C.shade(col, 0.6); c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - Math.cos(a) * 4, y - Math.sin(a) * 4); c.lineTo(x + Math.cos(a) * 4, y + Math.sin(a) * 4); c.stroke(); c.lineCap = 'butt';
}
/** Pictures for the rules chart: stone, rings, bump. */
function icon(c, kind = 'stone') {
  c.scale(1.7, 1.7);
  if (kind === 'stone') { c.scale(1.8, 1.8); drawStone(c, 0, 0, TEAM[0].col, 0.5); return; }
  if (kind === 'rings') { drawHouse(c, 0, 0, 0.28); drawStone(c, 4, -3, TEAM[1].col, 0); return; }
  drawStone(c, -12, 4, TEAM[0].col, 0); drawStone(c, 11, -4, TEAM[1].col, 0); c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, 8, -0.6, 0.9); c.stroke();
}

G.icon = icon; // the rules pictures find it on the game

return { push, score, drawHouse, drawStone, icon, default: G };
})();

// ---- public/arena/statue-sprint.js
const __m23 = (() => {
const C = __m6;
const K = __m8;
// Statue Sprint: a stop-and-go race, an original Arcade game. Run for the top while the owl
// sleeps. When it wakes, freeze: anyone it sees moving goes back to the start. Every time you
// reach the top you score and start another run. Nobody is ever out.

const { CELL, R } = K;
const ROUND = 60, GRACE = 0.35, SLACK = 7, COLS = [3, 2, 4, 1, 5, 0, 6];
const LIGHT = { g: ['#5fae7b', 'Go!'], y: ['#e9b949', 'Get ready'], r: ['#e8735f', 'Freeze!'] };

const G = {
  id: 'statue-sprint', name: 'Statue Sprint', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    K.everyone(w, (i) => [COLS[i % 7], w.rows - 1], (p, i) => ({ home: [COLS[i % 7], w.rows - 1], runs: 0, mark: null }));
    w.ex = { light: 'g', t: 2.4 + C.rnd(w) * 1.6, seen: 0 };
    C.say(w, 'Run while the owl sleeps!');
  },

  speed: (w, a) => K.run(w, a, 98),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const ex = w.ex, drift = Math.max(-0.3, Math.min(0.3, (a.home[0] * CELL + CELL / 2 - a.x) / 40));
    if (ex.light === 'g') { a.risk = null; if (a.bot === 'hard' && a.cd <= 0 && ex.t > 1) K.dash(a); return [drift, -1]; }
    // Getting ready or frozen: careful bots stop early, careless ones sometimes take one step too many.
    if (a.risk == null) a.risk = C.rnd(w) < ({ easy: 0.4, medium: 0.14, hard: 0.03 }[a.bot] ?? 0.14) ? 0.5 + C.rnd(w) * 0.5 : 0;
    if (ex.light === 'y') return a.risk || a.bot === 'easy' ? [drift, -1] : [0, 0];
    if (a.risk > 0) { a.risk = Math.max(0, a.risk - dt); return [0, -1]; }
    return [0, 0];
  },

  tick(w, dt) {
    K.cool(w, dt);
    const ex = w.ex, people = w.ac;
    let changed = false;
    ex.t -= dt;
    if (ex.t <= 0) {
      changed = true;
      if (ex.light === 'g') { ex.light = 'y'; ex.t = 0.7; }
      else if (ex.light === 'y') { ex.light = 'r'; ex.t = 1.6 + C.rnd(w) * 1.5; ex.seen = 0; C.say(w, 'Freeze!'); }
      else { ex.light = 'g'; ex.t = 1.8 + C.rnd(w) * 2.2; C.say(w, 'Go!'); for (const a of people) a.ice = 0; }
    }
    if (ex.light === 'r') {
      // A short moment to stop, then the owl remembers where everyone stands.
      ex.seen += dt;
      for (const a of people) {
        if (ex.seen < GRACE || a.frozen) { a.mark = [a.x, a.y]; continue; }
        if (!a.mark) a.mark = [a.x, a.y];
        if (Math.hypot(a.x - a.mark[0], a.y - a.mark[1]) <= SLACK) continue;
        C.fx(w, 'tag', a.x, a.y, a.col); C.say(w, `The owl saw ${C.nameOf(w, a)} move! Back to the start`);
        // Sent back, you wait at the start for the next green.
        K.place(w, a, a.home, 0.5); a.ice = 1; a.frozen = 1; a.risk = 0; a.mark = [a.x, a.y];
      }
    }
    for (const a of people) {
      if (a.frozen || a.y > CELL * 0.95) continue;
      a.runs++; C.addPoints(w, a.id, 2); changed = true;
      C.fx(w, 'score', a.x, a.y, '#f2cf6b'); C.say(w, `${C.nameOf(w, a)} made it! +2`);
      K.place(w, a, a.home, 1); a.mark = [a.x, a.y];
    }
    if (w.clock >= ROUND) {
      const best = Math.max(...people.map((a) => a.runs)), top = people.filter((a) => a.runs === best);
      C.endRound(w, best ? `Time! ${top.map((a) => C.nameOf(w, a)).join(' and ')} made ${best} ${best === 1 ? 'run' : 'runs'}` : 'Time! The owl wins this one');
      changed = true;
    }
    return changed;
  },

  pack: (a) => K.pack(a, a.runs || 0),
  extra(w) { return { left: K.left(w, ROUND), light: w.ex.light }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · ${LIGHT[w.ex.light][1]}`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, light = sc.s.x.light || 'g';
    C.drawMaze(c, sc, '#e3efd9', '#6f9a5b', 'rgba(0,0,0,.035)', () => {
      c.fillStyle = 'rgba(242,207,107,.5)'; c.fillRect(0, 0, W, CELL);
      c.fillStyle = 'rgba(157,187,232,.4)'; c.fillRect(0, H - CELL, W, CELL);
      for (let k = 0; k < 14; k++) { c.fillStyle = k % 2 ? '#17181a' : '#fbf8f2'; c.fillRect(k * 30, CELL - 6, 30, 6); }
    });
    // The frame shows the light: green to run, yellow to get ready, red to freeze.
    c.strokeStyle = LIGHT[light][0]; c.lineWidth = 8; c.strokeRect(4, 4, W - 8, H - 8);
    drawOwl(c, W / 2, 26, light, sc.calm ? 0 : sc.time);
    K.people(c, sc);
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], light = sc.s.x.light || 'g';
    const tip = !me ? '' : me.f & 1 ? 'The owl saw you. Wait for green' : light === 'r' ? "Freeze! Don't move" : light === 'y' ? 'Get ready to stop' : 'Go! Run for the top';
    return { chips: [[LIGHT[light][0], 'Owl', light === 'r' ? 'Awake' : light === 'y' ? 'Stirring' : 'Asleep'], ['#f2cf6b', 'Runs', String(me?.v || 0)], K.timeChip(sc.s.x)], btn: K.dashBtn(me), tip };
  },
};

function drawOwl(c, x, y, light = 'g', time = 0) {
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x + 2, y + 16, 20, 6, 0, 0, 7); c.fill();
  c.fillStyle = '#8a6a4a'; c.beginPath(); c.ellipse(x, y, 20, 22, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x - 17, y - 14); c.lineTo(x - 12, y - 27); c.lineTo(x - 5, y - 18); c.fill();
  c.beginPath(); c.moveTo(x + 17, y - 14); c.lineTo(x + 12, y - 27); c.lineTo(x + 5, y - 18); c.fill();
  c.fillStyle = '#d9c2a3'; c.beginPath(); c.ellipse(x, y + 6, 12, 12, 0, 0, 7); c.fill();
  for (const s of [-1, 1]) {
    c.fillStyle = '#fbf8f2'; C.circ(c, x + s * 8, y - 6, 7);
    if (light === 'r') { c.fillStyle = '#e8735f'; C.circ(c, x + s * 8, y - 6, 4.5); c.fillStyle = '#17181a'; C.circ(c, x + s * 8, y - 5, 2.2); }
    else if (light === 'y') { c.fillStyle = '#17181a'; C.circ(c, x + s * 8, y - 4, 2); c.fillStyle = '#8a6a4a'; c.fillRect(x + s * 8 - 7, y - 13, 14, 6); }
    else { c.strokeStyle = '#17181a'; c.lineWidth = 2; c.beginPath(); c.arc(x + s * 8, y - 7, 4, 0.2, Math.PI - 0.2); c.stroke(); }
  }
  c.fillStyle = '#e9b949'; c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x + 3, y); c.lineTo(x, y + 6); c.fill();
  if (light === 'g' && time) { c.fillStyle = 'rgba(23,24,26,.55)'; c.font = '700 12px system-ui, sans-serif'; c.fillText('z', x + 22 + Math.sin(time * 2) * 2, y - 16); c.fillText('z', x + 30, y - 26 + Math.sin(time * 2) * 2); }
}
/** Pictures for the rules chart: asleep, awake, the top. */
function icon(c, kind = 'sleep') {
  c.scale(1.7, 1.7);
  if (kind === 'sleep') { drawOwl(c, 0, 2, 'g', 1); return; }
  if (kind === 'awake') { drawOwl(c, 0, 2, 'r', 0); return; }
  for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#17181a' : '#fbf8f2'; c.fillRect(-27 + k * 9, -16, 9, 6); }
  C.drawPerson(c, { x: 0, y: 6, a: -Math.PI / 2, col: '#9dbbe8' }, 0, { calm: true }); K.star(c, 18, -2, 7);
}

G.icon = icon; // the rules pictures find it on the game

return { drawOwl, icon, default: G };
})();

// ---- public/arena/glow-trails.js
const __m24 = (() => {
const C = __m6;
const K = __m8;
// Glow Trails: a light-trail maze game, an original Arcade game. Everyone leaves a glowing trail
// that lasts a few seconds. Run into somebody else's trail and you get zapped: they score, you
// are dizzy for a moment and then safe for a moment. Your own trail never hurts you.

const { CELL, R } = K;
const ROUND = 60, LIFE = 5, STEP = 0.1, TOUCH = R + 2;
const STARTS = [[0, 10], [6, 0], [6, 10], [0, 0], [3, 10], [3, 0]];

const G = {
  id: 'glow-trails', name: 'Glow Trails', cols: 7, rows: 11, open: 0.8, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    K.everyone(w, (i) => STARTS[i % 6], () => ({ trail: [], tt: 0 }));
    C.say(w, "Don't touch the other trails!");
  },

  speed: (w, a) => K.run(w, a, 108),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    // Hard bots cut in front of the nearest player; the rest roam. Everyone turns away from a trail ahead.
    let v;
    const prey = a.bot !== 'easy' ? K.nearest(a, w.ac.filter((q) => q !== a && !q.frozen && !(q.imm > 0))) : null;
    if (prey && C.dist(a, prey) < CELL * 4) v = C.seek(w, a, prey.x + Math.cos(prey.a) * CELL * 1.5, prey.y + Math.sin(prey.a) * CELL * 1.5, dt);
    else v = C.wander(w, a, dt);
    // A trail ahead? Take the first clear way: straight on, either side, then back.
    const look = { easy: 14, medium: 24, hard: 34 }[a.bot] ?? 24;
    const bad = (dx, dy) => { const ax = a.x + dx * look, ay = a.y + dy * look; return C.hitWall(w.maze, ax, ay, 6) || w.ac.some((q) => q !== a && q.trail.some((p) => Math.hypot(p[0] - ax, p[1] - ay) < TOUCH + 8)); };
    if (a.imm > 0 || (a.bot !== 'hard' && K.dawdle(w, a, dt)) || !(v[0] || v[1]) || !bad(v[0], v[1])) { a.dodge = null; return v; }
    if (!a.dodge || bad(...a.dodge)) { a.dodge = [[-v[1], v[0]], [v[1], -v[0]], [-v[0], -v[1]]].find((d) => !bad(...d)) || [0, 0]; a.wt = null; a.path = null; }
    return a.dodge;
    return v;
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    for (const a of w.ac) {
      a.trail = a.trail.filter((p) => w.time - p[2] < LIFE);
      if (a.frozen || a.imm > 0) { a.trail = []; continue; }
      a.tt -= dt;
      const last = a.trail[a.trail.length - 1];
      if (a.tt <= 0 && (!last || Math.hypot(last[0] - a.x, last[1] - a.y) > 5)) { a.trail.push([a.x, a.y, w.time]); a.tt = STEP; }
    }
    // Work out every zap first, so two players crossing at the same moment both get zapped.
    const zaps = [];
    for (const a of w.ac) {
      if (a.frozen || a.imm > 0) continue;
      // The newest bit of a trail is still under its owner, so bumping into a player is not a zap.
      const by = w.ac.find((q) => q !== a && q.trail.some((p) => w.time - p[2] > 0.25 && Math.hypot(p[0] - a.x, p[1] - a.y) < TOUCH));
      if (by) zaps.push([a, by]);
    }
    for (const [a, by] of zaps) {
      C.addPoints(w, by.id, 1); changed = true;
      C.fx(w, 'tag', a.x, a.y, by.col); C.say(w, `${C.nameOf(w, a)} hit ${C.nameOf(w, by)}'s trail! ${C.nameOf(w, by)} +1`);
      K.daze(a, 1); a.imm = 3; a.trail = [];
    }
    if (w.clock >= ROUND) { C.endRound(w, 'Time! Lights out'); changed = true; }
    return changed;
  },

  pack: (a) => K.pack(a),
  extra(w) { return { left: K.left(w, ROUND) }; },

  draw(c, sc) {
    C.drawMaze(c, sc, '#1b1f33', '#5b6bbd', 'rgba(255,255,255,.025)');
    // The trails are drawn from what this phone has seen: where each player has been in the last few seconds.
    const key = `${sc.b.round}:${sc.b.maze?.ver}`;
    if (mem.key !== key || sc.time < mem.at - 1) { mem.key = key; mem.tr = []; }
    mem.at = sc.time;
    sc.ac.forEach((p, i) => {
      let t = mem.tr[i] || (mem.tr[i] = []);
      if (p.f & 1 || p.f & 4) t = mem.tr[i] = [];
      const last = t[t.length - 1];
      if (!(p.f & 1 || p.f & 4) && (!last || Math.hypot(last[0] - p.x, last[1] - p.y) > 5)) { if (last && Math.hypot(last[0] - p.x, last[1] - p.y) > CELL * 1.5) t.length = 0; t.push([p.x, p.y, sc.time]); }
      while (t.length && sc.time - t[0][2] > LIFE) t.shift();
      c.lineCap = 'round';
      for (let k = 1; k < t.length; k++) {
        const age = (sc.time - t[k][2]) / LIFE;
        c.strokeStyle = p.col; c.globalAlpha = Math.max(0.3, 0.95 - age * 0.7); c.lineWidth = 9 - age * 3;
        c.beginPath(); c.moveTo(t[k - 1][0], t[k - 1][1]); c.lineTo(t[k][0], t[k][1]); c.stroke();
      }
      c.globalAlpha = 1; c.lineCap = 'butt';
    });
    K.people(c, sc);
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const tip = !me ? '' : me.f & 1 ? 'Zapped! Back in a moment' : me.f & 4 ? 'Safe for a moment: no trail yet' : 'Cut in front of the others. Stay off their trails';
    return { chips: [K.timeChip(sc.s.x)], btn: K.dashBtn(me), tip };
  },
};

const mem = { key: '', at: 0, tr: [] };
/** Pictures for the rules chart: your trail, a zap, the dash. */
function icon(c, kind = 'trail') {
  c.scale(1.7, 1.7);
  const trail = (col, pts) => { c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); c.lineCap = 'butt'; };
  if (kind === 'trail') { trail('#9dbbe8', [[-24, 12], [-6, 12], [-6, -4], [8, -4]]); C.drawPerson(c, { x: 12, y: -4, a: 0, col: '#9dbbe8' }, 0, { calm: true }); return; }
  if (kind === 'zap') { trail('#f2cf6b', [[-24, -6], [24, -6]]); C.drawPerson(c, { x: 0, y: 4, a: -Math.PI / 2, col: '#86c9bb' }, 0, { calm: true }); K.stars(c, 0, -14, 0, true); return; }
  const p = { x: 6, y: 0, a: 0, col: '#bfb0e3' }; trail('#bfb0e3', [[-26, 0], [-6, 0]]); C.drawPerson(c, p, 0, { calm: true }); K.dashLines(c, p, 13, 'rgba(255,255,255,.7)');
}

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/parcel-panic.js
const __m25 = (() => {
const C = __m6;
const K = __m8;
// Parcel Panic: a co-op delivery rush, an original Arcade game. Parcels pop up all over the
// depot. Pick one up (one at a time) and carry it to the chute of the same color. Every parcel
// is +1 for whoever sent it, and if the whole crew hits the target in time, everyone gets +2.

const { CELL, R } = K;
const ROUND = 70, TINT = ['#e8735f', '#7ea4d8', '#f2cf6b'], WORD = ['red', 'blue', 'yellow'];
const CHUTES = [[0, 0], [6, 0], [3, 10]], STARTS = [[3, 5], [2, 5], [4, 5], [3, 4], [3, 6], [1, 5]];

const G = {
  id: 'parcel-panic', name: 'Parcel Panic', cols: 7, rows: 11, open: 0.6, kit: true, want: 3,
  defaults: {}, choices: {},

  setup(w) {
    K.everyone(w, (i) => STARTS[i % 6], () => ({ has: -1 }));
    CHUTES.forEach((cell, k) => K.dropAt(w, `chute${k}`, cell));
    w.ex = { done: 0, goal: 3 + w.ac.length * 5, t: 0 };
    for (let k = 0; k < w.ac.length + 1; k++) spawn(w);
    C.say(w, `Send ${w.ex.goal} parcels down the chutes!`);
  },

  speed: (w, a) => K.run(w, a) * (a.has >= 0 ? 0.93 : 1),
  unpack: (f, v) => ({ has: v - 1 }),
  action(w, a) { K.dash(a); },

  bot(w, a, dt) {
    if (a.frozen || K.dawdle(w, a, dt)) return [0, 0];
    if (a.has >= 0) { const ch = w.it.find((it) => it.k === `chute${a.has}`); return C.seek(w, a, ch.x, ch.y, dt); }
    // Go for the nearest parcel nobody closer is already going for.
    const free = parcels(w).filter((p) => !w.ac.some((q) => q !== a && q.has < 0 && C.dist(q, p) < C.dist(a, p) - 20));
    const p = K.nearest(a, free.length ? free : parcels(w));
    return p ? C.seek(w, a, p.x, p.y, dt) : [0, 0];
  },

  tick(w, dt) {
    K.cool(w, dt);
    const ex = w.ex;
    let changed = false;
    ex.t -= dt;
    if (ex.t <= 0 && parcels(w).length < w.ac.length + 2) { spawn(w); ex.t = 1.1; }
    for (const a of w.ac) {
      if (a.frozen) continue;
      if (a.has < 0) {
        const p = parcels(w).find((it) => Math.hypot(it.x - a.x, it.y - a.y) < R + 12);
        if (p) { w.it = w.it.filter((it) => it !== p); a.has = Number(p.k.slice(6)); C.fx(w, 'ring', a.x, a.y, TINT[a.has]); }
        continue;
      }
      const ch = w.it.find((it) => it.k === `chute${a.has}`);
      if (Math.hypot(ch.x - a.x, ch.y - a.y) > 30) continue;
      C.addPoints(w, a.id, 1); ex.done++; changed = true;
      C.fx(w, 'score', ch.x, ch.y, TINT[a.has]); C.say(w, `${C.nameOf(w, a)} sent a ${WORD[a.has]} parcel! ${ex.done} of ${ex.goal}`);
      a.has = -1;
      if (ex.done >= ex.goal) { for (const q of w.ac) C.addPoints(w, q.id, 2); C.endRound(w, `All ${ex.goal} parcels sent! +2 each`); return true; }
    }
    if (w.clock >= ROUND) { C.endRound(w, `Time! ${ex.done} of ${ex.goal} parcels sent`); changed = true; }
    return changed;
  },

  pack: (a) => K.pack(a, a.has + 1),
  extra(w) { return { left: K.left(w, ROUND), done: w.ex.done, goal: w.ex.goal }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · ${w.ex.done} of ${w.ex.goal} parcels`,

  draw(c, sc) {
    C.drawMaze(c, sc, '#ece6da', '#8c7b68', 'rgba(0,0,0,.04)');
    for (const it of sc.it) if (it.k.startsWith('chute')) drawChute(c, it.x, it.y, TINT[Number(it.k.slice(5))]);
    for (const it of sc.it) if (it.k.startsWith('parcel')) drawParcel(c, it.x, it.y + (sc.calm ? 0 : Math.sin(sc.time * 4 + it.n) * 1.5), TINT[Number(it.k.slice(6))]);
    K.people(c, sc, { over: (p) => { if (p.has >= 0) drawParcel(c, p.x, p.y - R - 9, TINT[p.has], 0.8); } });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x;
    const tip = !me ? '' : me.has >= 0 ? `Take it to the ${WORD[me.has]} chute` : 'Pick up a parcel';
    return { chips: [['#86c9bb', 'Parcels', `${x.done}/${x.goal}`], K.timeChip(x)], btn: K.dashBtn(me), tip };
  },
};

const parcels = (w) => w.it.filter((it) => it.k.startsWith('parcel'));
function spawn(w) {
  const used = new Set([...w.it.map((it) => C.ck(...C.cellOf(w.maze, it.x, it.y))), ...w.ac.map((a) => C.ck(...C.cellOf(w.maze, a.x, a.y)))]);
  K.dropAt(w, `parcel${Math.floor(C.rnd(w) * 3)}`, C.takeCell(w, [3, 5], 0, 99, used));
}
function drawParcel(c, x, y, col, k = 1) {
  c.save(); c.translate(x, y); c.scale(k, k);
  c.fillStyle = 'rgba(0,0,0,.18)'; C.rr(c, -10, -6, 24, 20, 3);
  c.fillStyle = '#c9a274'; C.rr(c, -12, -10, 24, 20, 3);
  c.fillStyle = col; c.fillRect(-3, -10, 6, 20); c.fillRect(-12, -3, 24, 6);
  c.restore();
}
function drawChute(c, x, y, col) {
  c.fillStyle = C.shade(col, 0.6); C.rr(c, x - 24, y - 24, 48, 48, 10);
  c.fillStyle = col; C.rr(c, x - 20, y - 20, 40, 40, 8);
  c.fillStyle = '#17181a'; C.rr(c, x - 12, y - 12, 24, 24, 6);
  c.fillStyle = 'rgba(255,255,255,.25)'; C.rr(c, x - 12, y - 12, 24, 6, 3);
}
/** Pictures for the rules chart: parcel, chute, the crew bonus. */
function icon(c, kind = 'parcel') {
  c.scale(1.7, 1.7);
  if (kind === 'parcel') { drawParcel(c, 0, 2, TINT[0], 1.6); return; }
  if (kind === 'chute') { drawChute(c, 0, 0, TINT[1]); drawParcel(c, 0, -20, TINT[1], 0.8); return; }
  C.drawPerson(c, { x: -13, y: 4, a: 0, col: '#9dbbe8' }, 0, { calm: true }); C.drawPerson(c, { x: 13, y: 4, a: Math.PI, col: '#f2cf6b' }, 0, { calm: true }); K.star(c, 0, -14, 8);
}

G.icon = icon; // the rules pictures find it on the game

return { drawParcel, drawChute, icon, default: G };
})();

// ---- public/arena/fort-friends.js
const __m26 = (() => {
const C = __m6;
const K = __m8;
// Fort Friends: co-op fort defense, an original Arcade game. Gremlins march from the edges to
// the fort in the middle. Bop them by running into them, and tap Build to leave a turret that
// zaps gremlins near it. Each gremlin that gets in costs a heart. Keep the fort standing for
// the whole round and everyone gets a bonus.

const { CELL, R } = K;
const ROUND = 60, HEARTS = 5, FORT = [3, 5], REACH = CELL * 1.9, ZAP = 2, BUILD = 5, POOL = 26, PUFF = 0.9;
const GATES = [[0, 0], [6, 0], [0, 10], [6, 10], [3, 0], [3, 10], [0, 5], [6, 5]];
const STARTS = [[2, 5], [4, 5], [3, 4], [3, 6], [2, 4], [4, 6]];

const G = {
  id: 'fort-friends', name: 'Fort Friends', cols: 7, rows: 11, open: 0.65, kit: true, want: 3,
  defaults: {}, choices: {},

  setup(w) {
    K.everyone(w, (i) => STARTS[i % 6]);
    w.ex = { hearts: HEARTS, t: 1.5, zap: [] };
    C.say(w, 'Keep the gremlins out of the fort!');
  },

  speed: (w, a) => (a.kind === 'g' ? 66 * K.pace(w) * (1 + Math.max(0, w.clock) / 90) : K.run(w, a)),
  button: () => 'Build',
  action(w, a) {
    if (a.kind !== 'p' || a.frozen || a.cd > 0) return;
    a.cd = BUILD;
    w.it = w.it.filter((it) => it.own !== a.id);
    K.drop(w, 'turret', a.x, a.y, { own: a.id, t: 0.6 });
    C.fx(w, 'ring', a.x, a.y, a.col);
  },

  bot(w, a, dt) {
    const [fx, fy] = C.centre(...FORT);
    if (a.kind === 'g') return C.seek(w, a, fx, fy, dt);
    if (a.frozen) return [0, 0];
    // Bop the gremlin nearest the fort that no closer friend is already after; build near the fort.
    const gs = gremlins(w).sort((p, q) => Math.hypot(p.x - fx, p.y - fy) - Math.hypot(q.x - fx, q.y - fy));
    const mine = gs.find((g) => !w.ac.some((q) => q !== a && q.kind === 'p' && C.dist(q, g) < C.dist(a, g) - 30)) || gs[0];
    if (a.cd <= 0 && !w.it.some((it) => it.own === a.id) && Math.hypot(a.x - fx, a.y - fy) < CELL * 2.2 && Math.hypot(a.x - fx, a.y - fy) > CELL * 0.8) G.action(w, a);
    if (!mine || K.dawdle(w, a, dt)) return C.seek(w, a, fx + (a.seat % 2 ? 60 : -60), fy + (a.seat % 3 ? 60 : -60), dt);
    return C.seek(w, a, mine.x, mine.y, dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    const ex = w.ex, [fx, fy] = C.centre(...FORT), people = w.ac.filter((a) => a.kind === 'p');
    let changed = false;
    // Gremlins come faster as the round goes on, and faster with a bigger crew.
    ex.t -= dt;
    if (ex.t <= 0) {
      ex.t = Math.max(0.8, 2.3 - w.clock * 0.03) / (people.length * 0.5 * (1 + 0.17 * Math.max(0, people.length - 2)));
      const gate = GATES[Math.floor(C.rnd(w) * GATES.length)], [x, y] = C.centre(...gate);
      let g = w.ac.find((a) => a.kind === 'g' && !a.alive);
      if (!g && w.ac.filter((a) => a.kind === 'g').length < POOL) { g = { id: `g${w.ac.length}`, kind: 'g', col: '#8fbf6a', a: 0, vx: 0, vy: 0, fix: 0 }; w.ac.push(g); }
      if (g) Object.assign(g, { x, y, alive: 1, fix: (g.fix || 0) + 1, path: null, pt: 0 });
    }
    for (const a of people) a.puff = Math.max(0, (a.puff || 0) - dt);
    const gone = (g) => { g.alive = 0; g.x = -40; g.y = -40; changed = true; };
    for (const g of gremlins(w)) {
      if (Math.hypot(g.x - fx, g.y - fy) < 22) {
        ex.hearts--; C.fx(w, 'tag', fx, fy, '#e8735f'); C.say(w, `A gremlin got in! ${ex.hearts} ${ex.hearts === 1 ? 'heart' : 'hearts'} left`); gone(g);
        if (ex.hearts <= 0) { C.endRound(w, 'The fort fell! Build it again'); return true; }
        continue;
      }
      // A bop takes a breath: about a second before you can bop the next one.
      const by = people.find((a) => !a.frozen && !(a.puff > 0) && C.dist(a, g) < R + 12);
      if (by) { by.puff = PUFF; C.addPoints(w, by.id, 1); C.fx(w, 'score', g.x, g.y, '#8fbf6a'); gone(g); }
    }
    ex.zap = ex.zap.filter((z) => w.time - z[4] < 0.25);
    for (const it of w.it) {
      it.t -= dt;
      if (it.t > 0) continue;
      const g = K.nearest(it, gremlins(w).filter((q) => Math.hypot(q.x - it.x, q.y - it.y) < REACH && C.sees(w.maze, it.x, it.y, q.x, q.y)));
      if (!g) continue;
      it.t = ZAP; C.addPoints(w, it.own, 1); ex.zap.push([Math.round(it.x), Math.round(it.y), Math.round(g.x), Math.round(g.y), w.time]);
      C.fx(w, 'score', g.x, g.y, '#f2cf6b'); gone(g);
    }
    if (w.clock >= ROUND) { for (const a of people) C.addPoints(w, a.id, 3); C.endRound(w, `The fort is safe with ${ex.hearts} ${ex.hearts === 1 ? 'heart' : 'hearts'}! +3 each`); changed = true; }
    return changed;
  },

  pack: (a) => (a.kind === 'g' ? [64, 0, 0] : K.pack(a, 0, a.puff > 0 ? 8 : 0)),
  extra(w) { return { left: K.left(w, ROUND), hearts: w.ex.hearts, zap: w.ex.zap.map((z) => z.slice(0, 4)) }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · ${w.ex.hearts} ${w.ex.hearts === 1 ? 'heart' : 'hearts'}`,

  draw(c, sc) {
    const [fx, fy] = C.centre(...FORT), x = sc.s.x;
    C.drawMaze(c, sc, '#e6edd8', '#7a8f5c', 'rgba(0,0,0,.04)', () => {
      c.fillStyle = 'rgba(232,115,95,.14)'; for (const g of GATES) { const [gx, gy] = C.centre(...g); C.circ(c, gx, gy, 20); }
    });
    for (const it of sc.it) { c.strokeStyle = 'rgba(242,207,107,.35)'; c.lineWidth = 2; c.setLineDash([5, 7]); c.beginPath(); c.arc(it.x, it.y, REACH, 0, 7); c.stroke(); c.setLineDash([]); drawTurret(c, it.x, it.y); }
    drawFort(c, fx, fy, x.hearts ?? HEARTS);
    for (const z of x.zap || []) { c.strokeStyle = '#f2cf6b'; c.lineWidth = 4; c.beginPath(); c.moveTo(z[0], z[1] - 8); c.lineTo((z[0] + z[2]) / 2 + 6, (z[1] + z[3]) / 2 - 6); c.lineTo(z[2], z[3]); c.stroke(); }
    for (const p of sc.ac) if (p.kind === 'g' && p.alive) drawGremlin(c, p.x, p.y, p.a, sc.calm ? 0 : sc.time);
    K.people(c, sc, { skip: (p) => p.kind === 'g' });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x;
    return { chips: [['#e8735f', 'Fort', '♥'.repeat(Math.max(0, x.hearts)) || '0'], K.timeChip(x)], btn: K.dashBtn(me, 'Build'), tip: me ? 'Run into gremlins to bop them. Build a turret on their path' : '' };
  },
};

const gremlins = (w) => w.ac.filter((a) => a.kind === 'g' && a.alive);
function drawFort(c, x, y, hearts = HEARTS) {
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x + 2, y + 16, 24, 7, 0, 0, 7); c.fill();
  c.fillStyle = '#b08968'; C.rr(c, x - 20, y - 12, 40, 28, 4);
  c.fillStyle = '#c9a274'; for (const dx of [-20, -6, 8]) C.rr(c, x + dx, y - 20, 12, 12, 2);
  c.fillStyle = '#6b4f38'; C.rr(c, x - 6, y + 2, 12, 14, 5);
  c.fillStyle = '#e8735f'; c.beginPath(); c.moveTo(x, y - 20); c.lineTo(x, y - 36); c.lineTo(x + 12, y - 31); c.lineTo(x, y - 26); c.fill();
  for (let k = 0; k < HEARTS; k++) { c.fillStyle = k < hearts ? '#e8735f' : 'rgba(23,24,26,.18)'; C.circ(c, x - 20 + k * 10, y + 26, 3.6); }
}
function drawTurret(c, x, y) {
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x + 2, y + 8, 12, 5, 0, 0, 7); c.fill();
  c.fillStyle = '#6d7a8c'; C.rr(c, x - 9, y - 4, 18, 14, 4);
  c.fillStyle = '#f2cf6b'; C.circ(c, x, y - 9, 6); c.fillStyle = '#fff7d6'; C.circ(c, x - 2, y - 11, 2);
}
function drawGremlin(c, x, y, a = 0, time = 0) {
  const hop = time ? Math.abs(Math.sin(time * 9 + x)) * 2 : 0;
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x + 2, y + 6, 11, 5, 0, 0, 7); c.fill();
  c.fillStyle = '#6fa052'; c.beginPath(); c.moveTo(x - 10, y - 4 - hop); c.lineTo(x - 15, y - 14 - hop); c.lineTo(x - 4, y - 9 - hop); c.fill();
  c.beginPath(); c.moveTo(x + 10, y - 4 - hop); c.lineTo(x + 15, y - 14 - hop); c.lineTo(x + 4, y - 9 - hop); c.fill();
  c.fillStyle = '#8fbf6a'; C.circ(c, x, y - hop, 11);
  const ca = Math.cos(a) * 2, sa = Math.sin(a) * 2;
  c.fillStyle = '#fff'; C.circ(c, x - 4 + ca, y - 2 - hop + sa, 3); C.circ(c, x + 4 + ca, y - 2 - hop + sa, 3);
  c.fillStyle = '#17181a'; C.circ(c, x - 4 + ca * 1.5, y - 2 - hop + sa * 1.5, 1.5); C.circ(c, x + 4 + ca * 1.5, y - 2 - hop + sa * 1.5, 1.5);
}
/** Pictures for the rules chart: gremlin, turret, fort. */
function icon(c, kind = 'gremlin') {
  c.scale(1.7, 1.7);
  if (kind === 'gremlin') { c.scale(1.6, 1.6); drawGremlin(c, 0, 2, Math.PI / 2); return; }
  if (kind === 'turret') { c.scale(1.5, 1.5); drawTurret(c, -6, 4); c.strokeStyle = '#f2cf6b'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -6); c.lineTo(8, -2); c.lineTo(14, -10); c.stroke(); return; }
  drawFort(c, 0, 0, 5);
}

G.icon = icon; // the rules pictures find it on the game

return { drawFort, drawTurret, drawGremlin, icon, default: G };
})();

// ---- public/arena/shape-shifters.js
const __m27 = (() => {
const C = __m6;
const K = __m8;
// Shape Shifters: hide and seek in disguise, an original Arcade game. Hiders tap Shift to look
// like a bush, a barrel or a crate, and score for every 10 seconds they stay hidden. The finder
// taps Poke at anything that looks wrong: a hider is +2 (and they run off to hide again), a real
// bush makes the finder dizzy. Everyone takes a turn as the finder. Nobody is ever out.

const { CELL, R } = K;
const ROUND = 60, HIDE = 5, PROPS = ['bush', 'barrel', 'crate'], POKE = 46, STAY = 10, REAL = 11;

const G = {
  id: 'shape-shifters', name: 'Shape Shifters', cols: 7, rows: 11, open: 0.6, kit: true, want: 4,
  // finder 'computer': a computer finder and everybody hides (for one shared screen, where a finder would see everyone hide).
  defaults: { finder: 'player' }, choices: { finder: ['player', 'computer'] },

  setup(w) {
    const used = new Set([C.ck(3, 5)]), solo = w.opts.finder === 'computer';
    const it = solo ? null : w.people[(w.round - 1) % w.people.length].id;
    K.everyone(w, (i) => (w.people[i].id === it ? [3, 5] : C.takeCell(w, [3, 5], 3, 9, used)), (p) => ({ it: p.id === it ? 1 : 0, prop: -1, hid: 0 }));
    if (solo) w.ac.push(C.person(w, { id: 'finder', seat: 5, bot: 'medium' }, [3, 5], { name: 'Finder', it: 1, prop: -1, hid: 0, dash: 0, imm: 0, stun: 0, frozen: 0 }));
    for (let k = 0; k < REAL; k++) K.dropAt(w, PROPS[k % 3], C.takeCell(w, [3, 5], 1, 99, used));
    const f = finder(w);
    f.ice = 1; f.frozen = 1;
    w.ex = { found: 0, open: 0 };
    C.say(w, solo ? 'Hide from the Finder!' : `${C.nameOf(w, f)} is the finder. Hide!`);
  },

  speed: (w, a) => (a.it ? K.run(w, a, 112) : a.prop >= 0 ? 62 * K.pace(w) : K.run(w, a, 104)),
  unpack: (f, v) => ({ it: v === 9 ? 1 : 0, prop: v === 9 ? -1 : v - 1 }),
  button: (a) => (a.it ? 'Poke' : 'Shift'),

  action(w, a) {
    if (a.frozen || a.cd > 0) return;
    if (!a.it) { a.prop = (a.prop + 1) % 3; a.cd = 0.3; return; }
    // Poke the nearest thing within reach: a hider is found, a real bush makes you dizzy.
    a.cd = 1;
    const things = [...w.ac.filter((q) => !q.it && !(q.imm > 0)), ...w.it].filter((q) => Math.hypot(q.x - a.x, q.y - a.y) < POKE);
    const t = K.nearest(a, things);
    C.fx(w, 'ring', a.x + Math.cos(a.a) * 14, a.y + Math.sin(a.a) * 14, '#ffffff');
    if (!t) return;
    if (t.kind === 'p') { found(w, a, t); return; }
    K.daze(a, 1.3); C.fx(w, 'tag', t.x, t.y, '#8fbf6a'); C.say(w, `Just a ${t.k}! ${C.nameOf(w, a)} is dizzy`);
  },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const f = finder(w);
    if (a.it) {
      // Chase anyone not in disguise; otherwise roam and poke some of the things passed on the way.
      const plain = K.nearest(a, w.ac.filter((q) => !q.it && q.prop < 0 && !(q.imm > 0) && C.dist(a, q) < CELL * 3.5 && C.sees(w.maze, a.x, a.y, q.x, q.y)));
      if (plain) return C.seek(w, a, plain.x, plain.y, dt);
      a.chk = a.chk || new Set();
      const near = [...w.ac.filter((q) => !q.it && !(q.imm > 0)), ...w.it].find((q) => Math.hypot(q.x - a.x, q.y - a.y) < POKE - 8 && !a.chk.has(q.n ? `i${q.n}` : q.id));
      if (near && a.cd <= 0) {
        const moving = near.kind === 'p' && near.moving;
        a.chk.add(near.n ? `i${near.n}` : near.id);
        if (moving || C.rnd(w) < ({ easy: 0.18, medium: 0.32, hard: 0.5 }[a.bot] ?? 0.32)) G.action(w, a);
        if (a.chk.size > 9) a.chk.clear();
      }
      return C.wander(w, a, dt);
    }
    // Hiders: find a spot beside a real one, put on its look, and keep still. Move on if the finder is poking around.
    if (!a.spot || a.imm > 2) { const p = w.it[Math.floor(C.rnd(w) * w.it.length)]; a.spot = [p.x + (C.rnd(w) < 0.5 ? -1 : 1) * 30, p.y, PROPS.indexOf(p.k)]; a.wait = 6 + C.rnd(w) * 14; }
    const [sx, sy, kind] = a.spot, there = Math.hypot(sx - a.x, sy - a.y) < 34 || (C.cellOf(w.maze, a.x, a.y).join() === C.cellOf(w.maze, sx, sy).join());
    if (!there) { if (a.prop >= 0 && C.dist(a, f) > CELL * 3) a.prop = -1; return C.seek(w, a, sx, sy, dt); }
    if (a.prop !== kind) a.prop = kind < 0 ? 0 : kind;
    a.wait -= dt;
    if (a.wait <= 0 && C.dist(a, f) > CELL * 4) a.spot = null;
    return [0, 0];
  },

  tick(w, dt) {
    K.cool(w, dt);
    const f = finder(w), ex = w.ex;
    let changed = false;
    if (!ex.open && w.clock >= HIDE) { ex.open = 1; f.ice = 0; f.frozen = 0; C.say(w, 'Ready or not!'); changed = true; }
    for (const a of w.ac) {
      if (a.it) continue;
      // Out of disguise and touched by the finder: found.
      if (ex.open && a.prop < 0 && !(a.imm > 0) && !f.frozen && C.dist(a, f) < R * 2) { found(w, f, a); changed = true; continue; }
      if (!ex.open || a.imm > 0) continue;
      a.hid += dt;
      if (a.hid >= STAY) { a.hid -= STAY; C.addPoints(w, a.id, 1); changed = true; if (C.isPerson(w, a)) C.say(w, `${C.nameOf(w, a)} is still hidden! +1`); }
    }
    if (w.clock >= ROUND) { C.endRound(w, ex.found ? `Time! ${C.nameOf(w, f)} found ${ex.found}` : `Time! Nobody was found`); changed = true; }
    return changed;
  },

  pack: (a) => K.pack(a, a.it ? 9 : a.prop + 1),
  extra(w) { return { left: K.left(w, ROUND), hide: w.phase === 'play' ? Math.max(0, Math.ceil(HIDE - w.clock)) : HIDE }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · ${w.opts.finder === 'computer' ? 'Hide from the Finder' : `${C.nameOf(w, finder(w))} is the finder`}`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, me = sc.ac[sc.me], x = sc.s.x;
    C.drawMaze(c, sc, '#e9efdc', '#7d9268', 'rgba(0,0,0,.04)');
    for (const it of sc.it) drawProp(c, it.x, it.y, PROPS.indexOf(it.k));
    for (const p of sc.ac) {
      if (p.it || p.prop < 0) continue;
      // A hider in disguise looks just like the real thing. It wobbles while it moves, and your own shows a ring.
      const wob = p.f & 64 && !sc.calm ? Math.sin(sc.time * 16) * 0.12 : 0;
      drawProp(c, p.x, p.y, p.prop, wob);
      if (p.me) { c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.arc(p.x, p.y, R + 6, 0, 7); c.stroke(); c.fillStyle = '#e255b4'; c.beginPath(); c.moveTo(p.x - 5, p.y - R - 15); c.lineTo(p.x + 5, p.y - R - 15); c.lineTo(p.x, p.y - R - 8); c.fill(); }
      if (p.f & 1) K.stars(c, p.x, p.y - R - 6, sc.time, sc.calm);
    }
    K.people(c, sc, { skip: (p) => !p.it && p.prop >= 0, over: (p) => { if (p.it) drawLens(c, p.x + Math.cos(p.a) * 15, p.y + Math.sin(p.a) * 15); } });
    C.drawFx(c, sc.parts);
    // The finder's own screen stays covered while everyone hides.
    if (me?.it && x.hide > 0 && sc.s.ph !== 'end') {
      c.fillStyle = '#232a45'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#ecedee'; c.textAlign = 'center'; c.font = '600 22px system-ui, sans-serif'; c.fillText('No peeking!', W / 2, H / 2 - 30);
      c.font = '300 72px system-ui, sans-serif'; c.fillText(String(x.hide), W / 2, H / 2 + 50); c.textAlign = 'start';
    }
  },

  hud(sc) {
    const me = sc.ac[sc.me], x = sc.s.x;
    const tip = !me ? '' : me.it ? (x.hide > 0 ? 'Wait while they hide' : me.f & 1 ? 'That one was real! Dizzy' : 'Walk up to anything that looks wrong and tap Poke') : me.prop < 0 ? 'Tap Shift to put on a disguise' : me.f & 64 ? 'You wobble when you move. Hold still!' : `You look like a ${PROPS[me.prop]}. Hold still`;
    return { chips: [K.timeChip(x)], btn: me?.it ? (me.w > 0 ? { label: 'Poke', dim: 1 } : { label: 'Poke' }) : { label: 'Shift' }, tip };
  },
};

const finder = (w) => w.ac.find((a) => a.it);
function found(w, f, a) {
  C.addPoints(w, f.id, 2); w.ex.found++;
  C.fx(w, 'score', a.x, a.y, a.col); C.say(w, `${C.nameOf(w, f)} found ${C.nameOf(w, a)}! +2`);
  a.prop = -1; a.hid = 0; a.spot = null;
  const far = C.cellsBetween(w, C.cellOf(w.maze, f.x, f.y), 6, 99);
  K.place(w, a, far.length ? far[Math.floor(C.rnd(w) * far.length)] : [0, 0], 4);
}
function drawProp(c, x, y, kind, tilt = 0) {
  c.save(); c.translate(x, y); c.rotate(tilt);
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(2, 9, 14, 5, 0, 0, 7); c.fill();
  if (kind === 0) { c.fillStyle = '#5f8f4e'; C.circ(c, -6, 2, 9); C.circ(c, 6, 2, 9); C.circ(c, 0, -5, 10); c.fillStyle = '#7fb069'; C.circ(c, -3, -6, 4); C.circ(c, 6, 0, 3); }
  else if (kind === 1) { c.fillStyle = '#9a6a43'; C.rr(c, -10, -13, 20, 26, 6); c.fillStyle = '#6d7a8c'; c.fillRect(-10, -8, 20, 3); c.fillRect(-10, 5, 20, 3); c.fillStyle = 'rgba(255,255,255,.18)'; C.rr(c, -7, -11, 4, 22, 2); }
  else { c.fillStyle = '#c9a274'; C.rr(c, -12, -12, 24, 24, 3); c.strokeStyle = '#9a7a52'; c.lineWidth = 2.5; c.strokeRect(-9, -9, 18, 18); c.beginPath(); c.moveTo(-9, -9); c.lineTo(9, 9); c.stroke(); }
  c.restore();
}
function drawLens(c, x, y) {
  c.strokeStyle = '#3b3f46'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 6, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x + 4, y + 4); c.lineTo(x + 10, y + 10); c.stroke();
  c.fillStyle = 'rgba(157,187,232,.5)'; C.circ(c, x, y, 5);
}
/** Pictures for the rules chart: a disguise, the finder, a real bush. */
function icon(c, kind = 'hide') {
  c.scale(1.7, 1.7);
  if (kind === 'hide') { drawProp(c, -14, 2, 1); drawProp(c, 12, 2, 0); c.fillStyle = '#fff'; C.circ(c, 9, 1, 2.6); C.circ(c, 16, 1, 2.6); c.fillStyle = '#17181a'; C.circ(c, 9.6, 1, 1.3); C.circ(c, 16.6, 1, 1.3); return; }
  if (kind === 'poke') { C.drawPerson(c, { x: -12, y: 2, a: 0, col: '#f2cf6b' }, 0, { calm: true }); drawLens(c, 4, 2); drawProp(c, 20, 2, 2); return; }
  drawProp(c, 0, 4, 0); K.stars(c, 0, -14, 0, true);
}

G.icon = icon; // the rules pictures find it on the game

return { drawProp, icon, default: G };
})();

// ---- public/arena/shots.js
const __m29 = (() => {
const { flyShot } = __m7;
const C = __m6;
// The projectile kit (December 2026): one shot system for every action game, where before each game
// that fired anything (snowballs, the Zombie Escape blaster) had its own loop and a shot was only a dot.
// A kit shot has a kind (a number the game picks, 1 or more), an owner and team, a size, and one of two flights:
//   fire(): flies flat. It can bounce off walls a set number of times (core.flyShot, as in Maze Hunters),
//           pass through a number of targets (pierce), and comes back in at the far edge of a room that wraps.
//   lob():  flies over everything to a spot, with a shadow under it and a ring where it will land, then splashes.
// step() moves them all and calls the game back: hit, bounce, wall, land. Short cones (a spray), a splash
// circle and gentle aim help are plain helpers. At most MAX shots are alive: the oldest goes first.
// Kit shots ride in snapshots as short rows with kind, angle, height and landing spot, so draw() can show
// a trail, a shadow and the landing ring. Runs on the server and on the phones (drawing).

const MAX = 40;

/**
 * A flat shot from actor a. o: { k, a (angle, default the way a faces), speed, life (seconds), rad,
 * bounces, pierce, off (how far in front it starts), more (your own fields) }.
 */
function fire(w, a, o = {}) {
  const ang = o.a ?? a.a, off = o.off ?? C.R + 3, sp = o.speed ?? 380;
  const s = { n: ++w.shN, k: o.k || 1, o: a.id, team: a.team, x: a.x + Math.cos(ang) * off, y: a.y + Math.sin(ang) * off, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, a: ang, life: o.life ?? 1, rad: o.rad ?? 4, b: o.bounces || 0, nb: 0, pierce: o.pierce || 0, ...o.more };
  return add(w, s);
}
/**
 * A lobbed shot from actor a to (tx, ty): in the air for o.time seconds, up to o.height high, and
 * nothing stops it on the way. It lands with a splash o.splash wide. o.drift [dx, dy] a second (wind).
 */
function lob(w, a, tx, ty, o = {}) {
  const s = { n: ++w.shN, k: o.k || 1, o: a.id, team: a.team, x: a.x, y: a.y, x0: a.x, y0: a.y, tx, ty, t: 0, T: o.time ?? 0.9, h: o.height ?? 70, z: 0, lob: 1, splash: o.splash ?? 44, a: Math.atan2(ty - a.y, tx - a.x), life: 1, ...o.more };
  return add(w, s);
}
function add(w, s) {
  w.sh.push(s);
  while (w.sh.length > MAX) w.sh.shift();
  return s;
}
/** Where a lob lands for a charge p (0 to 1) from actor a: lo to hi units the way a faces. */
function reach(a, p, lo, hi, ang = a.a) { const d = lo + (hi - lo) * Math.max(0, Math.min(1, p)); return [a.x + Math.cos(ang) * d, a.y + Math.sin(ang) * d]; }

/**
 * Move every shot one step. h (all optional):
 *   targets(s)  who this shot can hit: things with x, y and maybe r (default a person's size)
 *   hit(s, q)   it touched q; return false to let it fly on as if q were not there
 *   bounce(s)   it bounced off a wall      wall(s)  it stopped at a wall      fade(s)  it ran out of time
 *   land(s)     a lob came down at (s.x, s.y): use splash() to see who is under it
 */
function step(w, dt, h = {}) {
  const m = w.maze;
  for (const s of w.sh) {
    if (s.lob) {
      s.t += dt;
      const u = Math.min(1, s.t / s.T);
      if (s.drift) { s.tx += s.drift[0] * dt; s.ty += s.drift[1] * dt; }
      s.x = s.x0 + (s.tx - s.x0) * u; s.y = s.y0 + (s.ty - s.y0) * u; s.z = 4 * s.h * u * (1 - u);
      if (u >= 1) { s.life = 0; h.land?.(s); }
      continue;
    }
    s.life -= dt;
    if (s.life <= 0) { h.fade?.(s); continue; }
    const n = Math.max(1, Math.ceil((Math.hypot(s.vx, s.vy) * dt) / 5)), st = dt / n;
    fly: for (let j = 0; j < n; j++) {
      if (s.b > 0) {
        const hits = flyShot(m, s, st, s.rad);
        if (hits) {
          s.nb += hits; s.a = Math.atan2(s.vy, s.vx);
          if (s.nb > s.b) { s.life = 0; h.wall?.(s); break; }
          h.bounce?.(s);
        }
      } else {
        s.x += s.vx * st; s.y += s.vy * st;
        if (C.hitWall(m, s.x, s.y, s.rad)) { s.life = 0; h.wall?.(s); break; }
      }
      C.wrap(m, s);
      for (const q of h.targets ? h.targets(s) : []) {
        if (s.seen?.includes(q)) continue;
        const [dx, dy] = C.gap(m, s.x, s.y, q.x, q.y);
        if (Math.hypot(dx, dy) >= (q.r ?? C.R) + s.rad) continue;
        if (h.hit?.(s, q) === false) continue;
        if (s.pierce > 0) { s.pierce--; (s.seen || (s.seen = [])).push(q); } else { s.life = 0; break fly; }
      }
    }
  }
  w.sh = w.sh.filter((s) => s.life > 0);
}
/** Everyone in `list` within r of a point (a splash). */
function splash(w, x, y, r, list) {
  return list.filter((q) => { const [dx, dy] = C.gap(w.maze, x, y, q.x, q.y); return Math.hypot(dx, dy) < r + (q.r ?? C.R) * 0.6; });
}
/** Everyone in `list` in a short cone in front of actor a: within `far` and `half` radians of the way a faces. */
function cone(w, a, list, far, half = 0.5) {
  return list.filter((q) => {
    if (q === a) return false;
    const [dx, dy] = C.gap(w.maze, a.x, a.y, q.x, q.y), d = Math.hypot(dx, dy);
    return d < far + (q.r ?? C.R) && (d < C.R || Math.abs(C.angDiff(Math.atan2(dy, dx) - a.a)) < half);
  });
}
/** How fast something is really going: bots and creatures from the world, a person from what their phone reports. */
function vel(q) {
  if (q.bot || q.seat == null) return [q.vx || 0, q.vy || 0];
  return q.moving ? [q.rvx || 0, q.rvy || 0] : [0, 0];
}
/**
 * Gentle aim help, lifted out of Snowball Showdown: the angle to the nearest of `list` that is within
 * o.far, roughly the way a faces (o.cone radians each side; bots look all round), and in plain sight
 * (unless o.sees is false). With o.speed it leads a moving target by o.lead (0 none to 1 exact).
 * Returns null when there is nobody to help with, so the shot goes where you face.
 */
function aim(w, a, list, o = {}) {
  const far = o.far ?? C.CELL * 5, half = o.cone ?? 0.9;
  let best = null, bd = far;
  for (const q of list) {
    if (q === a) continue;
    const [dx, dy] = C.gap(w.maze, a.x, a.y, q.x, q.y), d = Math.hypot(dx, dy);
    if (d >= bd) continue;
    if (!a.bot && Math.abs(C.angDiff(Math.atan2(dy, dx) - a.a)) > half) continue;
    if (o.sees !== false && !w.maze.wrap && !C.sees(w.maze, a.x, a.y, q.x, q.y)) continue;
    best = q; bd = d;
  }
  if (!best) return null;
  let [dx, dy] = C.gap(w.maze, a.x, a.y, best.x, best.y);
  if (o.speed) { const t = (bd / o.speed) * (o.lead ?? 1), [vx, vy] = vel(best); dx += vx * t; dy += vy * t; }
  return Math.atan2(dy, dx);
}
/** A bot's aim wobble by level (radians each side), from the world's own dice. */
const wobble = (w, a, by = { easy: 0.34, medium: 0.16, hard: 0.05 }) => (C.rnd(w) * 2 - 1) * (by[a.bot] ?? by.medium);

// ------------------------------------------------------------------ drawing
/**
 * Draw the scene's shots. looks[kind] = { col, r, trail (length of the streak behind a flat shot),
 * rim (outline), ring (color of a lob's landing ring), draw(c, s) to draw the ball yourself at 0,0 }.
 */
function draw(c, sc, looks = {}) {
  for (const s of sc.sh) {
    const L = looks[s.k] || looks[1] || {}, r = L.r ?? 5.5, col = L.col || '#ffffff';
    if (s.tx || s.ty) {
      // A lob: the ring where it lands, its shadow on the ground, and the ball above its shadow.
      const up = Math.max(0, s.z || 0), pulse = sc.calm ? 0 : Math.sin(sc.time * 12) * 1.5;
      c.strokeStyle = L.ring || 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.setLineDash([6, 5]);
      c.beginPath(); c.arc(s.tx, s.ty, (L.splash ?? 30) + pulse, 0, 7); c.stroke(); c.setLineDash([]);
      c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(s.x, s.y, r * (1 + up / 120), r * 0.6 * (1 + up / 120), 0, 0, 7); c.fill();
      c.save(); c.translate(s.x, s.y - up); c.scale(1 + up / 110, 1 + up / 110);
      if (L.draw) L.draw(c, s); else ball(c, r, col, L.rim);
      c.restore();
      continue;
    }
    if (L.trail && !sc.calm) {
      const ca = Math.cos(s.a), sa = Math.sin(s.a);
      c.strokeStyle = col; c.lineCap = 'round';
      for (let k = 0; k < 3; k++) { c.globalAlpha = 0.28 - k * 0.08; c.lineWidth = r * (1.5 - k * 0.4); c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - ca * L.trail * (0.4 + k * 0.3), s.y - sa * L.trail * (0.4 + k * 0.3)); c.stroke(); }
      c.globalAlpha = 1; c.lineCap = 'butt';
    }
    c.fillStyle = 'rgba(0,0,0,.15)'; C.circ(c, s.x + 1, s.y + 3, r * 0.9);
    c.save(); c.translate(s.x, s.y);
    if (L.draw) { c.rotate(s.a || 0); L.draw(c, s); } else ball(c, r, col, L.rim);
    c.restore();
  }
}
function ball(c, r, col, rim) {
  if (rim) { c.fillStyle = rim; C.circ(c, 0, 0, r + 1.5); }
  c.fillStyle = col; C.circ(c, 0, 0, r);
  c.fillStyle = 'rgba(255,255,255,.55)'; C.circ(c, -r * 0.3, -r * 0.35, r * 0.35);
}
/** The ring that shows where a held lob will land (for anyone still winding up). */
function landing(c, sc, x, y, r, col = 'rgba(255,255,255,.9)') {
  const pulse = sc.calm ? 0 : Math.sin(sc.time * 10) * 2;
  c.strokeStyle = col; c.lineWidth = 3; c.setLineDash([7, 6]);
  c.beginPath(); c.arc(x, y, r + pulse, 0, 7); c.stroke(); c.setLineDash([]);
  c.fillStyle = col; C.circ(c, x, y, 3);
}

return { MAX, fire, lob, reach, step, splash, cone, vel, aim, wobble, draw, landing };
})();

// ---- public/arena/splash-cannons.js
const __m28 = (() => {
const C = __m6;
const K = __m8;
const S = __m29;
// Splash Cannons: two teams of little tanks on the banks of a pond nobody can cross, an original
// Arcade game. Hold the button to wind up and let go to lob a water balloon over the pond; a ring
// shows where it will land. A soaked tank is dizzy for a moment. The wind pushes balloons a little
// and changes as the round goes on. The team with more soaks wins the round.
// First game on the projectile kit's lobs (shots.js), the hold-and-release button and the tank mover.

const { CELL, R, TEAM } = K;
const ROUND = 75, HOLD = 1.1, CD = 0.9, LO = 170, HI = 440, AIR = 0.95, SPLASH = 46, SOAK = 1.5, WIND_EVERY = 20, GUST = 42;
const POND = [4, 7]; // the pond fills rows 4, 5 and 6: each bank is four rows deep

const G = {
  id: 'splash-cannons', name: 'Splash Cannons', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {}, hold: HOLD, mover: 'tank',

  setup(w) {
    // The banks' edges are walls, so nobody drives into the water.
    for (let c = 0; c < w.cols; c++) w.maze.H[POND[0]][c] = w.maze.H[POND[1]][c] = 1;
    K.teams(w, (team, k) => [[3, 1, 5, 2, 4, 0, 6][k % 7], team === 0 ? w.rows - 2 : 1]);
    w.ex = { h: [0, 0], wind: 0, windAt: 0 };
    gust(w);
    C.say(w, w.round === 1 ? 'Hold to wind up, let go to lob!' : 'Next round: the wind has changed');
  },

  // Winding up slows a tank to a crawl: you aim by where you point, so a lob is a small commitment.
  speed: (w, a) => K.RUN * 0.92 * K.pace(w) * (a.hold > 0 || a.wind > 0 ? 0.4 : 1),
  unpack: (f) => ({ hold: f & 8 ? 1 : 0 }),
  button: () => 'Lob',

  /** p is the charge, 0 to 1. A quick tap (p = 0) lobs at the nearest tank on the other bank, where it is right now. */
  action(w, a, p = 0) {
    if (a.cd > 0 || a.frozen) return;
    let spot;
    if (!p) {
      const foe = K.nearest(a, K.foes(w, a));
      if (!foe) return;
      spot = [foe.x + (C.rnd(w) - 0.5) * 40, foe.y + (C.rnd(w) - 0.5) * 40];
      a.a = Math.atan2(spot[1] - a.y, spot[0] - a.x);
    } else {
      spot = S.reach(a, p, LO, HI);
      // Gentle aim help: a balloon about to land right beside a tank lands a little nearer to it.
      const near = K.nearest({ x: spot[0], y: spot[1] }, K.foes(w, a));
      if (near && Math.hypot(near.x - spot[0], near.y - spot[1]) < 44) spot = [(spot[0] + near.x) / 2, (spot[1] + near.y) / 2];
    }
    throwAt(w, a, spot[0], spot[1]);
  },

  bot(w, a, dt) {
    if (a.frozen) { a.wind = 0; return [0, 0]; }
    const W = w.cols * CELL, top = a.team ? R + 4 : POND[1] * CELL + R + 6, bottom = a.team ? POND[0] * CELL - R - 6 : w.rows * CELL - R - 4;
    // A balloon coming down on me? Get out from under it (easy bots notice late, or not at all).
    const danger = w.sh.find((s) => s.team !== a.team && Math.hypot(s.tx - a.x, s.ty - a.y) < SPLASH + 26 && s.t / s.T > ({ easy: 0.65, medium: 0.35, hard: 0.1 }[a.bot] ?? 0.35));
    if (danger && !(a.bot === 'easy' && K.dawdle(w, a, dt))) {
      a.wind = 0;
      const side = a.x < danger.tx ? -1 : 1, tx = Math.max(R + 6, Math.min(W - R - 6, danger.tx + side * (SPLASH + 50)));
      return K.toward(a, Math.abs(tx - a.x) < 20 ? danger.tx - side * (SPLASH + 50) : tx, Math.max(top, Math.min(bottom, a.y + (a.y < danger.ty ? -30 : 30))), 2);
    }
    // Winding up: stand, face the target, and let go after a moment (longer for an easy bot).
    if (a.wind > 0) {
      const foe = w.ac.find((q) => q.id === a.tg);
      if (!foe) { a.wind = 0; return [0, 0]; }
      a.wind += dt;
      a.a = Math.atan2(foe.y - a.y, foe.x - a.x);
      if (a.wind > ({ easy: 1.5, medium: 1.05, hard: 0.75 }[a.bot] ?? 1.05)) {
        a.wind = 0;
        // Where they will be when it lands (hard bots lead all the way, medium half, easy not at all), with a wobble.
        const lead = ({ easy: 0, medium: 0.5, hard: 0.95 }[a.bot] ?? 0.5) * AIR, [vx, vy] = S.vel(foe), err = { easy: 74, medium: 48, hard: 24 }[a.bot] ?? 48;
        const ang = C.rnd(w) * 7, off = C.rnd(w) * err;
        throwAt(w, a, foe.x + vx * lead - w.ex.wind * AIR * (a.bot === 'hard' ? 1 : 0) + Math.cos(ang) * off, foe.y + vy * lead + Math.sin(ang) * off);
        a.go = null; a.rest = 1.2 + C.rnd(w) * 1.6; // drive on for a bit before the next one
      }
      return [0, 0];
    }
    a.rest = Math.max(0, (a.rest || 0) - dt);
    if (a.cd <= 0 && !a.rest && !K.dawdle(w, a, dt)) {
      const foe = K.nearest(a, K.foes(w, a).filter((q) => !(q.imm > 0)));
      if (foe) { a.tg = foe.id; a.wind = 0.001; return [0, 0]; }
    }
    // Between lobs: keep moving along the bank so the other team has to guess.
    if (!a.go || Math.hypot(a.go[0] - a.x, a.go[1] - a.y) < 14) a.go = [R + 8 + C.rnd(w) * (W - 2 * R - 16), top + 8 + C.rnd(w) * (bottom - top - 16)];
    return K.toward(a, a.go[0], a.go[1], 6);
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    if (w.clock - w.ex.windAt >= WIND_EVERY) { gust(w); C.say(w, Math.abs(w.ex.wind) < 8 ? 'The wind drops' : `The wind turns ${w.ex.wind < 0 ? 'left' : 'right'}`); }
    for (const s of w.sh) s.drift = [w.ex.wind, 0];
    S.step(w, dt, {
      land(s) {
        const hit = S.splash(w, s.x, s.y, SPLASH, w.ac.filter((q) => q.team != null && q.team !== s.team && !(q.imm > 0) && !q.frozen));
        C.fx(w, hit.length ? 'soak' : 'splash', s.x, s.y, '#8fd0f2', { s: hit.length > 1 ? 3 : hit.length ? 2 : 1 });
        if (!hit.length) return;
        for (const q of hit) { const [kx, ky] = K.away(q, s.x, s.y); K.daze(q, SOAK, kx * 50, ky * 50); q.wind = 0; q.imm = SOAK + 1.2; }
        // One for each tank soaked, and one more for getting two with one balloon.
        const n = hit.length + (hit.length > 1 ? 1 : 0), by = w.ac.find((q) => q.id === s.o);
        w.ex.h[s.team] += hit.length; C.addPoints(w, s.o, n); changed = true;
        C.say(w, hit.length > 1 ? `Double soak! ${by ? C.nameOf(w, by) : 'Someone'} +${n}` : `${by ? C.nameOf(w, by) : 'Someone'} soaked ${C.nameOf(w, hit[0])}!`);
      },
    });
    if (w.clock >= ROUND) {
      const h = w.ex.h, t = h[0] > h[1] ? 0 : h[1] > h[0] ? 1 : -1;
      if (t >= 0) { w.tw[t]++; for (const a of w.ac) if (a.team === t) C.addPoints(w, a.id, 2); }
      C.endRound(w, t < 0 ? `Time! A tie, ${h[0]} soaks each` : `Time! ${TEAM[t].name} wins the round, ${h[t]} soaks to ${h[1 - t]}. +2 each`);
      changed = true;
    }
    return changed;
  },

  finish: K.teamFinish,
  pack: (a) => K.pack(a, Math.round(Math.min(1, (a.hold || a.wind || 0) / HOLD) * 100), a.hold > 0 || a.wind > 0 ? 8 : 0),
  extra(w) { return { left: K.left(w, ROUND), tw: w.tw, h: w.ex.h, wd: Math.round(w.ex.wind) }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · Blue ${w.ex.h[0]} – ${w.ex.h[1]} Gold`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, y0 = POND[0] * CELL, y1 = POND[1] * CELL, wd = sc.s.x.wd || 0;
    K.floor(c, sc, '#cfe5b4', 'rgba(95,143,78,.1)');
    c.fillStyle = 'rgba(242,207,107,.2)'; c.fillRect(0, 0, W, y0); c.fillStyle = 'rgba(126,164,216,.22)'; c.fillRect(0, y1, W, H - y1);
    drawPond(c, W, y0, y1, sc.time, sc.calm);
    drawFlag(c, W / 2, (y0 + y1) / 2, wd, sc.time, sc.calm);
    c.strokeStyle = '#7d9a5e'; c.lineWidth = 8; c.strokeRect(0, 0, W, H);
    // Anyone winding up shows where the balloon will land (your own ring follows your thumb at once).
    for (const p of sc.ac) {
      if (!(p.f & 8) && !(p.me && sc.hold)) continue;
      const k = p.me && sc.hold ? sc.hold : p.v / 100;
      if (k <= 0) continue;
      const [x, y] = S.reach(p, k, LO, HI);
      S.landing(c, sc, x, y, SPLASH - 12, p.f & 128 ? '#f6dd96' : '#bcd2f0');
    }
    K.people(c, sc, { body: (cc, p) => K.tank(cc, p, sc.time, { you: p.me, calm: sc.calm, pull: p.f & 8 ? Math.max(0.2, p.v / 100) : 0 }) });
    S.draw(c, sc, { 1: { r: 7, splash: SPLASH - 12, ring: 'rgba(126,164,216,.95)', draw: (cc) => balloon(cc, TEAM[0].col) }, 2: { r: 7, splash: SPLASH - 12, ring: 'rgba(224,185,74,.95)', draw: (cc) => balloon(cc, TEAM[1].col) } });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], h = sc.s.x.h, mine = me ? (me.f & 128 ? 1 : 0) : -1;
    const tip = !me ? '' : me.f & 1 ? 'Soaked! Back in a moment' : 'Hold to wind up, let go to lob. A tap lobs at the nearest tank';
    return { chips: [[TEAM[0].col, 'Blue', String(h[0]), mine === 0], [TEAM[1].col, 'Gold', String(h[1]), mine === 1], K.timeChip(sc.s.x)], btn: me && me.w > 0 ? { label: 'Lob', dim: 1 } : { label: 'Lob', sub: 'hold' }, tip, teams: true };
  },
};

function gust(w) { w.ex.windAt = w.clock; w.ex.wind = Math.round((C.rnd(w) * 2 - 1) * GUST); }
function throwAt(w, a, x, y) {
  const W = w.cols * CELL, H = w.rows * CELL;
  a.cd = CD; a.go = null;
  S.lob(w, a, Math.max(8, Math.min(W - 8, x)), Math.max(8, Math.min(H - 8, y)), { k: a.team ? 2 : 1, time: AIR, height: 80, splash: SPLASH });
  C.fx(w, 'toss', a.x, a.y, a.col);
}
function balloon(c, col) {
  c.fillStyle = C.shade(col, 0.7); c.beginPath(); c.ellipse(0, 0, 8, 9.5, 0, 0, 7); c.fill();
  c.fillStyle = col; c.beginPath(); c.ellipse(0, -0.8, 7, 8.2, 0, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-2.5, -3.5, 2, 3, -0.5, 0, 7); c.fill();
  c.fillStyle = C.shade(col, 0.7); c.beginPath(); c.moveTo(-2, 9); c.lineTo(2, 9); c.lineTo(0, 12); c.fill();
}
function drawPond(c, W, y0, y1, time, calm) {
  c.fillStyle = '#b9a47a'; c.fillRect(0, y0 - 5, W, y1 - y0 + 10);
  c.fillStyle = '#6fb6de'; c.fillRect(0, y0 + 3, W, y1 - y0 - 6);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2.5; c.lineCap = 'round';
  for (let k = 0; k < 9; k++) {
    const x = ((k * 97 + (calm ? 0 : time * 9)) % (W + 40)) - 20, y = y0 + 22 + ((k * 53) % (y1 - y0 - 44));
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 4, x + 16, y); c.stroke();
  }
  c.lineCap = 'butt';
  for (const [x, y, r] of [[52, y0 + 38, 13], [W - 70, y1 - 42, 15], [W * 0.62, y0 + 60, 10]]) { c.fillStyle = '#5f9f58'; c.beginPath(); c.arc(x, y, r, 0.5, 6.4); c.lineTo(x, y); c.fill(); c.fillStyle = '#7fbf6a'; c.beginPath(); c.arc(x - 1, y - 1, r - 3, 0.5, 6.4); c.lineTo(x, y); c.fill(); }
}
/** The wind flag on its buoy in the middle of the pond: it points the way the wind blows and stands out further in a strong one. */
function drawFlag(c, x, y, wd, time, calm) {
  c.fillStyle = 'rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(x + 2, y + 13, 12, 5, 0, 0, 7); c.fill();
  c.fillStyle = '#e8735f'; c.beginPath(); c.ellipse(x, y + 10, 10, 5, 0, 0, 7); c.fill(); c.fillStyle = '#fbf8f2'; c.fillRect(x - 10, y + 8, 20, 3);
  c.strokeStyle = '#6b4f38'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + 9); c.lineTo(x, y - 22); c.stroke();
  const len = 8 + Math.abs(wd) * 0.55, dir = wd < 0 ? -1 : 1, flap = calm ? 0 : Math.sin(time * 9) * (2 + Math.abs(wd) * 0.05);
  c.fillStyle = '#f2cf6b'; c.beginPath(); c.moveTo(x, y - 22); c.quadraticCurveTo(x + dir * len * 0.5, y - 20 + flap, x + dir * len, y - 16 + flap); c.lineTo(x, y - 10); c.fill();
}

/** Pictures for the rules chart: lob, ring, soak. */
function icon(c, kind = 'lob') {
  c.scale(1.6, 1.6);
  if (kind === 'ring') { const sc = { calm: true, time: 0 }; S.landing(c, sc, 0, 0, 22, '#7ea4d8'); c.save(); c.translate(0, -26); balloon(c, TEAM[0].col); c.restore(); return; }
  if (kind === 'soak') {
    K.tank(c, { x: 0, y: 4, a: Math.PI / 2, col: '#f2cf6b' }, 0, { calm: true });
    c.fillStyle = '#8fd0f2'; for (const [x, y, r] of [[-20, -8, 4], [-12, -20, 5], [4, -24, 4], [18, -14, 5], [22, 2, 3.5]]) { c.beginPath(); c.ellipse(x, y, r * 0.8, r * 1.2, 0, 0, 7); c.fill(); }
    K.stars(c, 0, -14, 0, true); return;
  }
  K.tank(c, { x: -18, y: 12, a: -0.8, col: '#9dbbe8' }, 0, { calm: true, pull: 1 });
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(8, -26, 22, -12); c.stroke(); c.setLineDash([]);
  c.save(); c.translate(22, -14); c.scale(0.85, 0.85); balloon(c, TEAM[0].col); c.restore();
}

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/comet-scuffle.js
const __m30 = (() => {
const C = __m6;
const K = __m8;
const S = __m29;
// Comet Scuffle: little rocket ships in open space, an original Arcade game. Push to thrust and
// let go to glide; fly off one edge and you come back at the other. Pop another ship with a
// star-pop and it spins and spills stardust for anyone to scoop. A comet crosses now and then and
// leaves a trail of it. Every hit is a point, and so is every bit of stardust you hold at the end.
// First game on the fly mover, a room that wraps, and the projectile kit's flat shots with aim help.

const { CELL, R } = K;
const ROUND = 75, START = 5, SPILL = 3, CD = 0.7, POP = 430, LIFE = 0.7, SPIN = 0.9, SAFE = 2, SPEED = 150;
const COMET_EVERY = 13, COMET_SPEED = 165, CRUMB = 0.42, MOST_DUST = 36;

const G = {
  id: 'comet-scuffle', name: 'Comet Scuffle', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {}, mover: 'fly', wrap: true, auto: true,

  setup(w) {
    const n = w.people.length, W = w.cols * CELL, H = w.rows * CELL, turn = C.rnd(w) * 7;
    // Everyone on a ring round the middle, evenly spaced, the ring turned a different way each round.
    K.everyone(w, () => [3, 5], () => ({ dust: START }));
    w.ac.forEach((a, i) => { const t = turn + (i * Math.PI * 2) / n; a.x = W / 2 + Math.cos(t) * W * 0.34; a.y = H / 2 + Math.sin(t) * H * 0.34; a.a = t + Math.PI; a.home = [a.x, a.y]; });
    w.ex = { next: 6 + C.rnd(w) * 4 };
    C.say(w, w.round === 1 ? 'Pop ships, scoop their stardust!' : 'Next scuffle!');
  },

  speed: (w) => SPEED * K.pace(w),
  button: () => 'Pop',
  action(w, a) {
    if (a.cd > 0 || a.frozen) return;
    a.cd = CD;
    // Gentle aim help: a ship roughly ahead of you gets the shot, a little in front of where it is going.
    const ang = S.aim(w, a, others(w, a).filter((q) => !(q.imm > 0)), { far: POP * LIFE, cone: 0.55, speed: POP, lead: a.bot ? ({ easy: 0, medium: 0.6, hard: 1 }[a.bot] ?? 0.6) : 0.7 });
    if (ang != null) a.a = ang + (a.bot ? S.wobble(w, a, { easy: 0.3, medium: 0.15, hard: 0.05 }) : 0);
    S.fire(w, a, { speed: POP, life: LIFE, rad: 5 });
    C.fx(w, 'pew', a.x + Math.cos(a.a) * 16, a.y + Math.sin(a.a) * 16, '#f2cf6b', { d: a.a });
  },

  bot(w, a, dt) {
    if (a.frozen) return [0, 0];
    const m = w.maze, to = (x, y) => { const [dx, dy] = C.gap(m, a.x, a.y, x, y), d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d, d]; };
    const foe = near(w, a, others(w, a).filter((q) => !(q.imm > 0) && !q.frozen));
    // Fire when someone is in reach, after a moment's aim (longer for an easy bot).
    a.rest = Math.max(0, (a.rest || 0) - dt);
    if (foe && a.cd <= 0 && !a.rest && to(foe.x, foe.y)[2] < POP * LIFE * 0.75) {
      // Each aim takes its own time, or every bot would fire on the same tick and the first seat would win the race.
      if (!(a.aimFor > 0)) a.aimFor = ({ easy: 1.7, medium: 1.1, hard: 0.7 }[a.bot] ?? 1.1) * (0.6 + C.rnd(w) * 0.9);
      a.aimT = (a.aimT || 0) + dt;
      if (a.aimT > a.aimFor) { a.aimT = 0; a.aimFor = 0; a.rest = ({ easy: 4.5, medium: 3.4, hard: 2.4 }[a.bot] ?? 3.4) * (0.7 + C.rnd(w) * 0.8); G.action(w, a); }
    } else a.aimT = 0;
    if (K.dawdle(w, a, dt)) return [0, 0];
    // Loose stardust first (the nearest bit), then go and bother the richest ship.
    const dust = near(w, a, w.it);
    if (dust && to(dust.x, dust.y)[2] < 260) { const [x, y] = to(dust.x, dust.y); return [x, y]; }
    // Rich and near both count, so the whole table does not chase one ship.
    const worth = (q) => q.dust * 30 - to(q.x, q.y)[2];
    const rich = others(w, a).filter((q) => !(q.imm > 0)).sort((p, q) => worth(q) - worth(p))[0] || foe;
    if (!rich) return [0, 0];
    const [x, y, d] = to(rich.x, rich.y);
    // Close enough: circle instead of ramming.
    return d > 150 ? [x, y] : [-y * 0.8 + x * 0.2, x * 0.8 + y * 0.2];
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    const m = w.maze, W = w.cols * CELL, H = w.rows * CELL, all = w.ac.filter((a) => a.kind === 'p');
    // Whose turn comes first moves round the table every step, so no seat wins the ties.
    const k0 = Math.round(w.time * 20) % (all.length || 1), ships = all.slice(k0).concat(all.slice(0, k0));
    S.step(w, dt, {
      targets: (s) => ships.filter((q) => q.id !== s.o && !(q.imm > 0) && !q.frozen),
      hit(s, q) {
        K.daze(q, SPIN, (s.vx / POP) * 110, (s.vy / POP) * 110); q.imm = SPIN + SAFE;
        const n = Math.min(SPILL, q.dust); q.dust -= n;
        for (let k = 0; k < n; k++) { const t = C.rnd(w) * 7, d = 26 + C.rnd(w) * 22; spill(w, q.x + Math.cos(t) * d, q.y + Math.sin(t) * d); }
        C.addPoints(w, s.o, 1); changed = true;
        C.fx(w, 'bonk', q.x, q.y, q.col, { s: 2 });
        const by = w.ac.find((p) => p.id === s.o);
        C.say(w, `${by ? C.nameOf(w, by) : 'Someone'} popped ${C.nameOf(w, q)}!`);
      },
    });
    // Scoop: fly over a bit of stardust and it is yours.
    for (const a of ships) {
      if (a.frozen) continue;
      for (const it of w.it) {
        if (it.got || Math.hypot(...C.gap(m, a.x, a.y, it.x, it.y)) > R + 9) continue;
        it.got = 1; a.dust++; C.fx(w, 'scoop', it.x, it.y, '#8fe3ef');
      }
    }
    w.it = w.it.filter((it) => !it.got);
    // The comet: in from one side, out of the other, dropping stardust behind it.
    const co = w.ac.find((a) => a.kind === 'c');
    if (!co && w.clock >= w.ex.next && w.clock < ROUND - 6) {
      const left = C.rnd(w) < 0.5, y = H * (0.15 + C.rnd(w) * 0.7), ang = (left ? 0 : Math.PI) + (C.rnd(w) - 0.5) * 0.9;
      w.ac.push({ id: 'comet', kind: 'c', phys: 1, col: '#f6dd96', x: left ? 4 : W - 4, y, a: ang, vx: Math.cos(ang) * COMET_SPEED, vy: Math.sin(ang) * COMET_SPEED, alive: 1, fix: 0, gone: 0, crumb: 0.2 });
      C.fx(w, 'zip', left ? 10 : W - 10, y, '#f6dd96');
      C.say(w, 'A comet! Follow its trail');
    } else if (co) {
      co.x += co.vx * dt; co.y += co.vy * dt; co.gone += COMET_SPEED * dt; co.crumb -= dt;
      if (co.crumb <= 0 && co.x > 12 && co.x < W - 12 && co.y > 12 && co.y < H - 12) { co.crumb = CRUMB; spill(w, co.x, co.y); }
      if (co.gone > W * 1.15 || co.x < -30 || co.x > W + 30) { w.ac.splice(w.ac.indexOf(co), 1); w.ex.next = w.clock + COMET_EVERY + C.rnd(w) * 5; }
    }
    if (w.clock >= ROUND) {
      let best = -1, who = [];
      for (const a of ships) { if (a.dust > best) { best = a.dust; who = [a]; } else if (a.dust === best) who.push(a); C.addPoints(w, a.id, a.dust); }
      C.endRound(w, who.length === 1 ? `Time! ${C.nameOf(w, who[0])} holds the most stardust: ${best}. +1 a bit` : `Time! +1 for every bit of stardust you hold`);
      changed = true;
    }
    return changed;
  },

  pack: (a) => (a.kind === 'c' ? [0] : K.pack(a, a.dust || 0)),
  extra(w) { return { left: K.left(w, ROUND) }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds}`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, t = sc.time;
    c.fillStyle = '#141a33'; c.fillRect(-CELL, -CELL, W + 2 * CELL, H + 2 * CELL);
    // A still field of stars (some twinkle), the same for everyone.
    for (let k = 0; k < 70; k++) {
      const x = (k * 137.5) % W, y = (k * 251.3 + 40) % H, tw = sc.calm ? 0.7 : 0.55 + 0.45 * Math.sin(t * (1 + (k % 5) * 0.4) + k);
      c.fillStyle = `rgba(255,255,255,${(k % 7 ? 0.35 : 0.8) * tw})`; C.circ(c, x, y, k % 7 ? 1.1 : 1.8);
    }
    c.fillStyle = 'rgba(126,164,216,.08)'; C.circ(c, W * 0.75, H * 0.2, 70); c.fillStyle = 'rgba(232,115,95,.07)'; C.circ(c, W * 0.2, H * 0.72, 90);
    for (const it of sc.it) drawDust(c, it.x, it.y, t + it.n, sc.calm);
    const comet = sc.ac.find((p) => p.kind === 'c');
    if (comet) drawComet(c, comet, t, sc.calm);
    S.draw(c, sc, { 1: { r: 5, col: '#f2cf6b', trail: 20, draw: (cc) => K.star(cc, 0, 0, 7, '#f6dd96') } });
    // Ships near an edge show on both sides, so nobody pops out of nowhere.
    const body = (cc, p) => {
      const spin = p.f & 1 && !sc.calm ? t * 14 : 0;
      for (const dx of [0, p.x < 24 ? W : p.x > W - 24 ? -W : null]) for (const dy of [0, p.y < 24 ? H : p.y > H - 24 ? -H : null]) {
        if (dx == null || dy == null) continue;
        K.ship(cc, { ...p, x: p.x + dx, y: p.y + dy, a: p.a + spin, moving: p.moving && !(p.f & 1) }, t, { you: p.me && !dx && !dy, calm: sc.calm });
      }
      // How much stardust they hold: worth knowing before you pick a fight.
      cc.font = '700 11px system-ui, sans-serif'; cc.textAlign = 'center'; cc.textBaseline = 'middle';
      cc.fillStyle = 'rgba(20,26,51,.75)'; C.rr(cc, p.x - 11, p.y + R + 6, 22, 13, 6);
      cc.fillStyle = '#8fe3ef'; cc.fillText(String(p.v), p.x, p.y + R + 13);
    };
    K.people(c, sc, { skip: (p) => p.kind !== 'p', body, noStars: true });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const tip = !me ? '' : me.f & 1 ? 'Popped! You spilled some stardust' : 'Push to fly, let go to glide. Pop ships and scoop their stardust';
    return { chips: [...(me ? [['#8fe3ef', 'Stardust', String(me.v), true]] : []), K.timeChip(sc.s.x)], btn: me && me.w > 0 ? { label: 'Pop', dim: 1 } : { label: 'Pop' }, tip };
  },
};

const others = (w, a) => w.ac.filter((q) => q.kind === 'p' && q !== a);
/** The nearest of a list, the short way round the edges. */
function near(w, a, list) { let best = null, bd = 1e9; for (const q of list) { const d = Math.hypot(...C.gap(w.maze, a.x, a.y, q.x, q.y)); if (d < bd) { bd = d; best = q; } } return best; }
function spill(w, x, y) {
  if (w.it.length >= MOST_DUST) return;
  const W = w.cols * CELL, H = w.rows * CELL;
  K.drop(w, 'dust', ((x % W) + W) % W, ((y % H) + H) % H);
}
function drawDust(c, x, y, t, calm) {
  const s = calm ? 1 : 0.8 + 0.25 * Math.sin(t * 5);
  c.fillStyle = 'rgba(143,227,239,.25)'; C.circ(c, x, y, 9 * s);
  c.fillStyle = '#8fe3ef'; c.beginPath(); c.moveTo(x, y - 6 * s); c.lineTo(x + 4 * s, y); c.lineTo(x, y + 6 * s); c.lineTo(x - 4 * s, y); c.fill();
  c.fillStyle = '#ffffff'; C.circ(c, x - 1, y - 1.5, 1.3);
}
function drawComet(c, p, t, calm) {
  const ca = Math.cos(p.a), sa = Math.sin(p.a);
  for (let k = 5; k >= 1; k--) { c.fillStyle = `rgba(246,221,150,${0.09 * (6 - k)})`; C.circ(c, p.x - ca * k * 13, p.y - sa * k * 13, 15 - k * 1.6 + (calm ? 0 : Math.sin(t * 20 + k) * 1.2)); }
  c.fillStyle = '#f6dd96'; C.circ(c, p.x, p.y, 13); c.fillStyle = '#ffffff'; C.circ(c, p.x + ca * 2, p.y + sa * 2, 8);
}

/** Pictures for the rules chart: fly, pop, dust. */
function icon(c, kind = 'fly') {
  c.scale(1.6, 1.6);
  if (kind === 'dust') { for (const [x, y] of [[-16, 6], [0, -8], [15, 8]]) drawDust(c, x, y, 0, true); return; }
  if (kind === 'pop') {
    K.ship(c, { x: -20, y: 6, a: -0.3, col: '#9dbbe8' }, 0, { calm: true });
    K.star(c, 2, -1, 7, '#f6dd96');
    K.ship(c, { x: 22, y: -8, a: 2.2, col: '#f2cf6b' }, 0, { calm: true }); K.stars(c, 22, -26, 0, true);
    return;
  }
  K.ship(c, { x: 0, y: 0, a: -0.6, col: '#86c9bb', moving: 1 }, 0.1, {});
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2.5; c.setLineDash([3, 5]); c.beginPath(); c.moveTo(-14, 10); c.lineTo(-30, 21); c.stroke(); c.setLineDash([]);
}

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/rubber-ball-ruckus.js
const __m31 = (() => {
const C = __m6;
const K = __m8;
const S = __m29;
// Rubber Ball Ruckus: two teams in a gym with a middle strip nobody crosses, an original Arcade game.
// Five rubber balls. Walk over one to pick it up and press Throw. With empty hands the button is
// Catch: press it just before a ball reaches you and the thrower is the dizzy one. A ball that comes
// off a wall first counts double. Balls stay on the side where they stop, so they change hands all round.
// First game with a button that changes with what you hold, and with shots that bounce.

const { CELL, R, TEAM } = K;
const ROUND = 75, BALLS = 5, SPEED = 330, LIFE = 1.45, BALL_R = 7, DIZZY = 1.5, SAFE = 1.2, CATCH = 0.4, CATCH_CD = 0.9, THROW_CD = 0.35, IDLE = 8;
const LINE = [5, 6]; // the middle strip is row 5: each side is five rows deep

const G = {
  id: 'rubber-ball-ruckus', name: 'Rubber Ball Ruckus', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {},

  setup(w) {
    // Balls fly over the strip, people do not walk on it: balls use a copy of the room with no strip walls.
    const m = w.maze;
    w.ex = { h: [0, 0], open: { ...m, H: m.H.map((r) => r.slice()), V: m.V.map((r) => r.slice()) } };
    for (let c = 0; c < w.cols; c++) m.H[LINE[0]][c] = m.H[LINE[1]][c] = 1;
    K.teams(w, (team, k) => [[3, 1, 5, 2, 4, 0, 6][k % 7], team === 0 ? w.rows - 2 : 1], () => ({ ball: 0, katch: 0 }));
    // Two balls each and the fifth for one side or the other.
    const W = w.cols * CELL, H = w.rows * CELL, odd = C.rnd(w) < 0.5 ? 0 : 1;
    for (let k = 0; k < BALLS; k++) {
      const team = k < 4 ? k % 2 : odd, x = k < 4 ? W * (k < 2 ? 0.28 : 0.72) : W / 2;
      loose(w, x, team === 0 ? H - CELL * 3.4 : CELL * 3.4);
    }
    C.say(w, w.round === 1 ? 'Grab a ball and throw. Empty hands? Catch!' : 'Next round!');
  },

  speed: (w, a) => K.run(w, a),
  unpack: (f) => ({ katch: f & 8 ? 1 : 0 }),
  button: (a) => (a && a.ball ? 'Throw' : 'Catch'),

  /** Holding a ball: throw it. Empty hands: a short catch, right now. */
  action(w, a) {
    if (a.frozen || a.cd > 0) return;
    if (!a.ball) { a.katch = CATCH; a.cd = CATCH_CD; C.fx(w, 'squeak', a.x, a.y, a.col); return; }
    // Gentle aim help: someone roughly ahead of you on the other side gets the ball.
    if (!a.bot) { const ang = S.aim(w, a, K.foes(w, a).filter((q) => !(q.imm > 0)), { far: SPEED * LIFE, cone: 0.5, speed: SPEED, lead: 0.6, sees: false }); if (ang != null) a.a = ang; }
    a.ball = 0; a.cd = THROW_CD;
    S.fire(w, a, { speed: SPEED, life: LIFE, rad: BALL_R, bounces: 2, k: a.team ? 2 : 1 });
    C.fx(w, 'toss', a.x, a.y, a.col);
  },

  bot(w, a, dt) {
    if (a.frozen) { a.aimT = 0; return [0, 0]; }
    const W = w.cols * CELL, [top, bottom] = half(w, a.team), front = a.team ? bottom : top;
    // A ball coming at me?
    const inc = coming(w, a);
    if (inc) {
      if (a.saw !== inc.s.n) {
        // One look at each ball: catch it, dodge it, or (an easy bot, mostly) not notice.
        a.saw = inc.s.n;
        const roll = C.rnd(w), c = a.ball ? 0 : { easy: 0.1, medium: 0.25, hard: 0.42 }[a.bot] ?? 0.25, d = { easy: 0.3, medium: 0.5, hard: 0.65 }[a.bot] ?? 0.5;
        a.plan = roll < c ? 'catch' : roll < c + d ? 'dodge' : 'none';
      }
      if (a.plan === 'catch' && a.cd <= 0 && inc.t < CATCH * 0.7) G.action(w, a);
      if (a.plan === 'dodge') { const side = inc.side || (a.x < W / 2 ? 1 : -1); return [-Math.sin(inc.s.a) * side, Math.cos(inc.s.a) * side]; }
    }
    if (a.ball) {
      // Up to the strip, a moment's aim, and throw: now and then off a side wall for double.
      if (!a.go) a.go = [R + 20 + C.rnd(w) * (W - 2 * R - 40), front + (a.team ? -1 : 1) * (R + 10 + C.rnd(w) * 70)];
      const far = Math.hypot(a.go[0] - a.x, a.go[1] - a.y);
      if (far > 12) return K.toward(a, a.go[0], a.go[1], 6);
      const foe = K.nearest(a, K.foes(w, a).filter((q) => !(q.imm > 0) && !q.frozen)) || K.nearest(a, K.foes(w, a));
      if (!foe) return [0, 0];
      a.aimT = (a.aimT || 0) + dt;
      if (!(a.aimFor > 0)) a.aimFor = ({ easy: 1.6, medium: 1.0, hard: 0.6 }[a.bot] ?? 1) * (0.6 + C.rnd(w) * 0.9);
      if (a.aimT > a.aimFor) {
        a.aimT = 0; a.aimFor = 0; a.go = null;
        const bank = C.rnd(w) < ({ easy: 0, medium: 0.12, hard: 0.3 }[a.bot] ?? 0.12);
        const t = Math.hypot(foe.x - a.x, foe.y - a.y) / SPEED, lead = { easy: 0, medium: 0.5, hard: 0.9 }[a.bot] ?? 0.5, [vx, vy] = S.vel(foe);
        let tx = foe.x + vx * t * lead; const ty = foe.y + vy * t * lead;
        if (bank) tx = a.x < W / 2 ? -tx : 2 * W - tx; // the mirror picture of them in the nearer side wall
        a.a = Math.atan2(ty - a.y, tx - a.x) + S.wobble(w, a, { easy: 0.3, medium: 0.17, hard: 0.08 });
        G.action(w, a);
      }
      return [0, 0];
    }
    a.aimT = 0; a.go = null;
    if (K.dawdle(w, a, dt)) return [0, 0];
    // Empty hands: the nearest ball on my side that no team mate is nearer to.
    const mine = w.it.filter((it) => it.y > top - R && it.y < bottom + R), mates = K.mates(w, a).filter((q) => !q.ball && !q.frozen);
    const free = mine.filter((it) => !mates.some((q) => C.dist(q, it) < C.dist(a, it) - 1));
    const ball = K.nearest(a, free.length ? free : mine);
    if (ball) return K.toward(a, ball.x, ball.y, 2);
    // No ball on our side: hang back and keep moving.
    if (!a.roam || Math.hypot(a.roam[0] - a.x, a.roam[1] - a.y) < 14) a.roam = [R + 10 + C.rnd(w) * (W - 2 * R - 20), (a.team ? top : bottom) + (a.team ? 1 : -1) * (R + 10 + C.rnd(w) * 130)];
    return K.toward(a, a.roam[0], a.roam[1], 6);
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    const H = w.rows * CELL, people = w.ac.filter((a) => a.team != null);
    for (const a of people) { a.katch = Math.max(0, (a.katch || 0) - dt); if (a.frozen) a.katch = 0; }
    // Balls in the air: over the strip, off the walls.
    const room = w.maze; w.maze = w.ex.open;
    S.step(w, dt, {
      targets: (s) => people.filter((q) => q.team !== s.team && !(q.imm > 0) && !q.frozen),
      hit(s, q) {
        const by = w.ac.find((p) => p.id === s.o), who = by ? C.nameOf(w, by) : 'Someone';
        if (q.katch > 0 && !q.ball) {
          // Caught: the ball is theirs and the thrower is the dizzy one.
          q.ball = 1; q.katch = 0; q.cd = 0.25;
          if (by) { K.daze(by, DIZZY); by.imm = DIZZY + SAFE; drop(w, by); }
          score(w, q, 2); changed = true;
          C.fx(w, 'power', q.x, q.y, q.col, { s: 2 });
          C.say(w, `${C.nameOf(w, q)} caught it! +2`);
          return;
        }
        const double = s.nb > 0;
        K.daze(q, DIZZY, (s.vx / SPEED) * 70, (s.vy / SPEED) * 70); q.imm = DIZZY + SAFE; drop(w, q);
        loose(w, q.x - (s.vx / SPEED) * 26, q.y - (s.vy / SPEED) * 26);
        if (by) score(w, by, double ? 2 : 1); changed = true;
        C.fx(w, 'bonk', q.x, q.y, q.col, { s: double ? 3 : 2 });
        C.say(w, double ? `Off the wall! ${who} +2` : `${who} got ${C.nameOf(w, q)}!`);
      },
      bounce(s) { C.fx(w, 'boing', s.x, s.y, '#e8735f'); },
      wall(s) { loose(w, s.x, s.y, s.vy); },
      fade(s) { loose(w, s.x, s.y, s.vy); },
    });
    w.maze = room;
    // Pick up: walk over a ball with empty hands.
    for (const a of turns(w, people)) {
      if (a.frozen || a.ball) continue;
      const it = w.it.find((b) => !b.got && C.dist(a, b) < R + BALL_R + 2);
      if (it) { it.got = 1; a.ball = 1; a.katch = 0; a.cd = Math.max(a.cd || 0, 0.2); C.fx(w, 'scoop', it.x, it.y, '#e8735f'); }
    }
    w.it = w.it.filter((b) => !b.got);
    // A ball nobody wants rolls over to the other side, so no side can sit on them all.
    for (const b of w.it) {
      b.idle = (b.idle || 0) + dt;
      if (b.idle >= IDLE) { b.idle = 0; b.y = C.r1(H - b.y); b.n = ++w.itN; C.fx(w, 'zip', b.x, b.y, '#e8735f'); }
    }
    if (w.clock >= ROUND) {
      const h = w.ex.h, t = h[0] > h[1] ? 0 : h[1] > h[0] ? 1 : -1;
      if (t >= 0) { w.tw[t]++; for (const a of w.ac) if (a.team === t) C.addPoints(w, a.id, 2); }
      C.endRound(w, t < 0 ? `Time! A tie, ${h[0]} each` : `Time! ${TEAM[t].name} wins the round, ${h[t]} to ${h[1 - t]}. +2 each`);
      changed = true;
    }
    return changed;
  },

  finish: K.teamFinish,
  pack: (a) => K.pack(a, a.ball ? 1 : 0, a.katch > 0 ? 8 : 0),
  extra(w) { return { left: K.left(w, ROUND), tw: w.tw, h: w.ex.h }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · Blue ${w.ex.h[0]} – ${w.ex.h[1]} Gold`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, y0 = LINE[0] * CELL, y1 = LINE[1] * CELL;
    K.floor(c, sc, '#e6c796', 'rgba(140,96,48,.07)');
    // Floorboards, the two sides tinted, and court lines.
    c.strokeStyle = 'rgba(140,96,48,.14)'; c.lineWidth = 1.5;
    for (let x = CELL / 2; x < W; x += CELL / 2) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    c.fillStyle = 'rgba(242,207,107,.16)'; c.fillRect(0, 0, W, y0); c.fillStyle = 'rgba(126,164,216,.18)'; c.fillRect(0, y1, W, H - y1);
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3;
    c.strokeRect(14, 14, W - 28, y0 - 28); c.strokeRect(14, y1 + 14, W - 28, H - y1 - 28);
    // The strip: nobody walks here.
    c.fillStyle = '#c9a36b'; c.fillRect(0, y0, W, y1 - y0);
    c.strokeStyle = '#fbf8f2'; c.lineWidth = 4; c.setLineDash([14, 10]);
    c.beginPath(); c.moveTo(0, y0 + 3); c.lineTo(W, y0 + 3); c.moveTo(0, y1 - 3); c.lineTo(W, y1 - 3); c.stroke(); c.setLineDash([]);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath(); c.arc(W / 2, (y0 + y1) / 2, 18, 0, 7); c.stroke();
    c.strokeStyle = '#9a7748'; c.lineWidth = 8; c.strokeRect(0, 0, W, H);
    for (const it of sc.it) ball(c, it.x, it.y, 0);
    K.people(c, sc, {
      over: (p) => {
        // A ball in hand rides a little in front; a catch is two open arms.
        if (p.v) ball(c, p.x + Math.cos(p.a) * (R - 1), p.y + Math.sin(p.a) * (R - 1), 0, 0.85);
        if (p.f & 8) { c.strokeStyle = '#fbf8f2'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(p.x, p.y, R + 6, p.a - 1, p.a + 1); c.stroke(); c.lineCap = 'butt'; }
      },
    });
    const look = { r: BALL_R, trail: 16, col: '#e8735f', draw: (cc, s) => ball(cc, 0, 0, sc.calm ? 0 : sc.time * 12 + (s?.n || 0)) };
    S.draw(c, sc, { 1: look, 2: look });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], h = sc.s.x.h, mine = me ? (me.f & 128 ? 1 : 0) : -1;
    const label = me && me.v ? 'Throw' : 'Catch';
    const tip = !me ? '' : me.f & 1 ? 'Dizzy! Back in a moment' : me.v ? 'Throw it at the other team. Off a wall counts double' : 'Walk over a ball to pick it up, or press Catch just before one hits you';
    return { chips: [[TEAM[0].col, 'Blue', String(h[0]), mine === 0], [TEAM[1].col, 'Gold', String(h[1]), mine === 1], K.timeChip(sc.s.x)], btn: me && me.w > 0 && !me.v ? { label, dim: 1 } : { label }, tip, teams: true };
  },
};

/** The top and bottom a team's people can reach. */
function half(w, team) { return team ? [R, LINE[0] * CELL - R] : [LINE[1] * CELL + R, w.rows * CELL - R]; }
/** Whose turn comes first moves round the table every step, so no seat wins the ties. */
function turns(w, list) { const k = Math.round(w.time * 20) % (list.length || 1); return list.slice(k).concat(list.slice(0, k)); }
function score(w, a, n) { w.ex.h[a.team] += n; C.addPoints(w, a.id, n); }
/** A ball on the floor. One that stops on the strip rolls on to the side it was heading for (vy), or the nearer one. */
function loose(w, x, y, vy = 0) {
  const W = w.cols * CELL, H = w.rows * CELL, y0 = LINE[0] * CELL, y1 = LINE[1] * CELL;
  x = Math.max(BALL_R + 6, Math.min(W - BALL_R - 6, x)); y = Math.max(BALL_R + 6, Math.min(H - BALL_R - 6, y));
  if (y > y0 - 12 && y < y1 + 12) y = (vy ? vy < 0 : y < (y0 + y1) / 2) ? y0 - 14 : y1 + 14;
  return K.drop(w, 'ball', x, y, { idle: 0 });
}
/** Someone dizzy lets go of their ball. */
function drop(w, a) { if (!a.ball) return; a.ball = 0; const t = C.rnd(w) * 7; loose(w, a.x + Math.cos(t) * 24, a.y + Math.sin(t) * 24); }
/** The other team's ball that will reach actor a soonest, if any: { s, t (seconds away), side (which way is clear) }. */
function coming(w, a) {
  let best = null;
  for (const s of w.sh) {
    if (s.team === a.team) continue;
    const dx = a.x - s.x, dy = a.y - s.y, sp = Math.hypot(s.vx, s.vy) || 1, along = (dx * s.vx + dy * s.vy) / sp;
    if (along < 0 || along > sp * 0.7) continue;
    const off = (dx * -s.vy + dy * s.vx) / sp;
    if (Math.abs(off) > R + BALL_R + 10) continue;
    const t = along / sp;
    if (!best || t < best.t) best = { s, t, side: off >= 0 ? 1 : -1 };
  }
  return best;
}
function ball(c, x, y, spin = 0, k = 1) {
  const r = BALL_R * k + 1.5;
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x + 1, y + r * 0.8, r * 0.9, r * 0.45, 0, 0, 7); c.fill();
  c.fillStyle = '#b9452f'; C.circ(c, x, y, r);
  c.fillStyle = '#e8735f'; C.circ(c, x - 0.6, y - 0.8, r - 1.6);
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r - 2.6, spin, spin + 1.6); c.stroke();
}

/** Pictures for the rules chart: throw, catch, wall. */
function icon(c, kind = 'throw') {
  c.scale(1.6, 1.6);
  if (kind === 'catch') {
    C.drawPerson(c, { x: 8, y: 4, a: Math.PI, col: '#f2cf6b' }, 0, { calm: true });
    c.strokeStyle = '#fbf8f2'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(8, 4, R + 6, Math.PI - 1, Math.PI + 1); c.stroke(); c.lineCap = 'butt';
    ball(c, -22, 4); return;
  }
  if (kind === 'wall') {
    c.fillStyle = '#9a7748'; c.fillRect(-30, -26, 60, 7);
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(-24, 20); c.lineTo(-2, -16); c.lineTo(18, 14); c.stroke(); c.setLineDash([]);
    ball(c, 20, 17); return;
  }
  C.drawPerson(c, { x: -16, y: 8, a: -0.5, col: '#9dbbe8' }, 0, { calm: true });
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(0, 0); c.lineTo(16, -9); c.stroke(); c.setLineDash([]);
  ball(c, 23, -13);
}

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/fizz-fight.js
const __m32 = (() => {
const C = __m6;
const K = __m8;
const S = __m29;
// Fizz Fight: a soda squirting scuffle on the patio, an original Arcade game. Tap for a quick squirt.
// Hold to shake the bottle and let go for a big fizz that flies far and shoves. Everyone starts with
// three bottle caps: get soaked and you slip and drop one for anyone to grab. Cardboard crates are
// cover and fall apart after two hits; some hide a power-up. A hit is a point and so is every cap you
// hold at the end. First game with cover that breaks (the room's walls change mid-round) and pickups.

const { CELL, R } = K;
const ROUND = 75, START = 3, HOLD = 0.9, CD = 0.5, SLIP = 1, SAFE = 1.3, POWER = 8, CRATES = 8, HIDDEN = 4;
const SQUIRT = { speed: 320, life: 0.42, rad: 5 }, BIG = { speed: 400, lo: 0.45, hi: 0.8, rad: 9 };
const STARTS = [[1, 9], [5, 1], [5, 9], [1, 1], [3, 10], [3, 0], [0, 5], [6, 5]];
const POWERS = ['triple', 'shield', 'skates'];
const NAMES = { triple: 'Triple fizz', shield: 'Bubble shield', skates: 'Roller skates' };
const SODA = '#f0a15b';

const G = {
  id: 'fizz-fight', name: 'Fizz Fight', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {}, hold: HOLD,

  setup(w) {
    K.everyone(w, (i) => STARTS[i % STARTS.length], () => ({ caps: START, wind: 0, shield: 0, skates: 0, triple: 0 }));
    w.ac.forEach((a) => { a.a = Math.atan2(w.rows * CELL / 2 - a.y, w.cols * CELL / 2 - a.x); });
    // Crates in pairs across the middle so no corner has more cover; never side by side, never on the edge.
    const cr = [], taken = (c, r) => cr.some((k) => Math.abs(k.c - c) + Math.abs(k.r - r) <= 1);
    for (let t = 0; t < 200 && cr.length < CRATES; t++) {
      const c = 1 + Math.floor(C.rnd(w) * 5), r = 2 + Math.floor(C.rnd(w) * 4), c2 = w.cols - 1 - c, r2 = w.rows - 1 - r;
      if (taken(c, r) || taken(c2, r2) || (Math.abs(c - c2) + Math.abs(r - r2) <= 1)) continue;
      cr.push({ c, r, hp: 2 }, { c: c2, r: r2, hp: 2 });
    }
    // Power-ups hide in matching pairs too.
    for (let k = 0; k < HIDDEN && k < cr.length; k += 2) cr[k].pw = cr[k + 1].pw = POWERS[Math.floor(C.rnd(w) * POWERS.length)];
    w.ex = { cr };
    for (const k of cr) box(w.maze, k, 1);
    w.maze.ver = (w.maze.ver || 0) + 100;
    C.say(w, w.round === 1 ? 'Tap to squirt, hold to shake!' : 'Next fizz!');
  },

  // Shaking slows you a little; roller skates are quick.
  speed: (w, a) => K.run(w, a) * (a.hold > 0 || a.wind > 0 ? 0.6 : 1) * (a.skates > 0 ? 1.5 : 1),
  unpack: (f) => ({ hold: f & 8 ? 1 : 0, skates: f & 32 ? 1 : 0 }),
  button: () => 'Squirt',

  /** p is the shake, 0 to 1. A tap (p = 0) is a quick short squirt; a shake is a big fizz that goes far and shoves. */
  action(w, a, p = 0) {
    if (a.cd > 0 || a.frozen) return;
    a.cd = CD + (p ? 0.25 : 0); a.wind = 0;
    const big = p > 0, sp = big ? BIG.speed : SQUIRT.speed, life = big ? BIG.lo + (BIG.hi - BIG.lo) * p : SQUIRT.life;
    if (!a.bot) { const ang = S.aim(w, a, others(w, a).filter((q) => !(q.imm > 0)), { far: sp * life, cone: 0.5, speed: sp, lead: 0.6 }); if (ang != null) a.a = ang; }
    for (const off of a.triple > 0 ? [-0.26, 0, 0.26] : [0]) S.fire(w, a, { a: a.a + off, speed: sp, life, rad: big ? BIG.rad : SQUIRT.rad, k: big ? 2 : 1 });
    C.fx(w, big ? 'fizz' : 'pew', a.x + Math.cos(a.a) * 16, a.y + Math.sin(a.a) * 16, SODA, { d: a.a, s: big ? 2 : 1 });
  },

  bot(w, a, dt) {
    if (a.frozen) { a.wind = 0; a.aimT = 0; return [0, 0]; }
    a.rest = Math.max(0, (a.rest || 0) - dt);
    const m = w.maze, seen = others(w, a).filter((q) => !(q.imm > 0) && !q.frozen && C.sees(m, a.x, a.y, q.x, q.y)), foe = K.nearest(a, seen);
    const d = foe ? C.dist(a, foe) : 1e9, near = SQUIRT.speed * SQUIRT.life;
    // Shaking: stand, face them, and let go after a moment.
    if (a.wind > 0) {
      if (!foe || d > BIG.speed * BIG.hi) { a.wind = 0; return [0, 0]; }
      a.wind += dt; a.a = Math.atan2(foe.y - a.y, foe.x - a.x);
      if (a.wind > a.windFor) { a.shoot = [foe.id, BIG.speed, Math.min(1, a.wind / HOLD)]; a.wind = 0.001; a.rest = rest(w, a); }
      return [0, 0];
    }
    if (foe && a.cd <= 0 && !a.rest) {
      if (d < near * 0.9) {
        // Close: a quick squirt after a moment's aim.
        if (!(a.aimFor > 0)) a.aimFor = ({ easy: 1.3, medium: 0.8, hard: 0.45 }[a.bot] ?? 0.8) * (0.6 + C.rnd(w) * 0.9);
        a.aimT = (a.aimT || 0) + dt;
        if (a.aimT > a.aimFor) { a.aimT = 0; a.aimFor = 0; a.shoot = [foe.id, SQUIRT.speed, 0]; a.rest = rest(w, a); }
      } else if (d < BIG.speed * BIG.hi * 0.85 && a.bot !== 'easy' && !K.dawdle(w, a, dt)) {
        // Farther off: shake one up (hard bots a full shake, medium a shorter one).
        a.wind = 0.001; a.windFor = HOLD * (a.bot === 'hard' ? 0.75 + C.rnd(w) * 0.3 : 0.45 + C.rnd(w) * 0.4);
        return [0, 0];
      }
    } else {
      a.aimT = 0;
      // Nobody in sight: a crate right here might hide something. Give it a squirt.
      if (!foe && a.cd <= 0 && !a.rest) {
        const k = w.ex.cr.filter((q) => q.hp > 0).map((q) => ({ x: (q.c + 0.5) * CELL, y: (q.r + 0.5) * CELL })).find((q) => C.dist(a, q) < 100);
        if (k) { a.a = Math.atan2(k.y - a.y, k.x - a.x); G.action(w, a, 0); a.rest = rest(w, a) * 0.5; }
      }
    }
    if (K.dawdle(w, a, dt)) return [0, 0];
    // Just squirted: step back out of the scrum while the bottle settles.
    const close = K.nearest(a, others(w, a));
    if (a.rest > 0.4 && close && C.dist(a, close) < 110) { const [x, y] = K.away(a, close.x, close.y); return [x * 0.8 - y * 0.6, y * 0.8 + x * 0.6]; }
    // Loose caps and power-ups first, then go and find someone.
    const thing = K.nearest(a, w.it);
    if (thing && C.dist(a, thing) < 300) return C.seek(w, a, thing.x, thing.y, dt);
    const rich = others(w, a).filter((q) => !(q.imm > 0)).sort((p, q) => (q.caps * 40 - C.dist(a, q)) - (p.caps * 40 - C.dist(a, p)))[0];
    if (rich && C.dist(a, rich) > near * 0.7) return C.seek(w, a, rich.x, rich.y, dt);
    // Close enough: sidestep, so nobody stands nose to nose.
    if (rich) { const [x, y] = K.toward(a, rich.x, rich.y, 0); return [-y, x]; }
    return C.wander(w, a, dt);
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    const people = w.ac.filter((a) => a.kind === 'p');
    for (const a of people) for (const k of POWERS) a[k] = Math.max(0, (a[k] || 0) - dt);
    // Bots that chose to squirt this step do it now, when everyone has moved, so no seat aims at stale spots.
    for (const a of turns(w, people)) {
      if (!a.shoot) continue;
      const [id, speed, p] = a.shoot, foe = w.ac.find((q) => q.id === id);
      a.shoot = null; a.wind = 0;
      if (foe && !a.frozen) { a.a = lead(w, a, foe, speed); G.action(w, a, p); }
    }
    S.step(w, dt, {
      targets: (s) => turns(w, people).filter((q) => q.id !== s.o && !(q.imm > 0) && !q.frozen),
      hit(s, q) {
        const big = s.k === 2;
        if (q.shield > 0) { q.shield = 0; q.imm = 0.6; C.fx(w, 'boing', q.x, q.y, '#bfe6f2', { s: 2 }); C.say(w, `${C.nameOf(w, q)}'s bubble took it!`); return; }
        const sp = Math.hypot(s.vx, s.vy) || 1, push = big ? 190 : 50;
        K.daze(q, SLIP, (s.vx / sp) * push, (s.vy / sp) * push); q.imm = SLIP + SAFE; q.wind = 0;
        if (q.caps > 0) { q.caps--; const t = C.rnd(w) * 7; spill(w, 'cap', q.x + Math.cos(t) * 30, q.y + Math.sin(t) * 30); }
        C.addPoints(w, s.o, 1); changed = true;
        C.fx(w, 'soak', q.x, q.y, SODA, { s: big ? 3 : 2 });
        const by = w.ac.find((p) => p.id === s.o);
        C.say(w, `${by ? C.nameOf(w, by) : 'Someone'} soaked ${C.nameOf(w, q)}!`);
      },
      wall(s) {
        // Which crate did it hit, if any? Two hits and the crate falls apart (a big fizz counts as two).
        const k = w.ex.cr.find((q) => q.hp > 0 && Math.abs(s.x - (q.c + 0.5) * CELL) < CELL / 2 + 12 && Math.abs(s.y - (q.r + 0.5) * CELL) < CELL / 2 + 12);
        if (!k) { C.fx(w, 'splash', s.x, s.y, SODA); return; }
        k.hp -= s.k === 2 ? 2 : 1;
        const [x, y] = C.centre(k.c, k.r);
        if (k.hp > 0) { C.fx(w, 'thud', s.x, s.y, '#c9a36b'); return; }
        k.hp = 0; box(w.maze, k, 0); w.maze.ver++; changed = true;
        C.fx(w, 'crack', x, y, '#c9a36b', { s: 2 });
        if (k.pw) { K.drop(w, k.pw, x, y); C.say(w, `A crate had a power-up: ${NAMES[k.pw]}!`); }
      },
    });
    // Grab: walk over a cap or a power-up.
    for (const a of turns(w, people)) {
      if (a.frozen) continue;
      for (const it of w.it) {
        if (it.got || C.dist(a, it) > R + 10) continue;
        it.got = 1;
        if (it.k === 'cap') { a.caps++; C.fx(w, 'scoop', it.x, it.y, '#e9b949'); continue; }
        a[it.k] = it.k === 'shield' ? 20 : POWER;
        C.fx(w, 'power', a.x, a.y, a.col); C.say(w, `${C.nameOf(w, a)}: ${NAMES[it.k]}!`);
      }
    }
    w.it = w.it.filter((it) => !it.got);
    if (w.clock >= ROUND) {
      let best = -1, who = [];
      for (const a of people) { if (a.caps > best) { best = a.caps; who = [a]; } else if (a.caps === best) who.push(a); C.addPoints(w, a.id, a.caps); }
      C.endRound(w, who.length === 1 ? `Time! ${C.nameOf(w, who[0])} holds the most caps: ${best}. +1 a cap` : 'Time! +1 for every cap you hold');
      changed = true;
    }
    return changed;
  },

  pack: (a) => K.pack(a, a.caps || 0, (a.hold > 0 || a.wind > 0 ? 8 : 0) | (a.shield > 0 ? 16 : 0) | (a.skates > 0 ? 32 : 0) | (a.triple > 0 ? 512 : 0)),
  extra(w) { return { left: K.left(w, ROUND), cr: w.ex.cr.filter((k) => k.hp > 0).map((k) => [k.c, k.r, k.hp]) }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds}`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, t = sc.time;
    K.floor(c, sc, '#d8dcc6', 'rgba(90,110,80,.09)');
    // Patio slabs and a few spilled puddles.
    c.strokeStyle = 'rgba(90,110,80,.16)'; c.lineWidth = 2;
    for (let y = CELL; y < H; y += CELL) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    for (const [x, y, r] of [[W * 0.22, H * 0.3, 22], [W * 0.7, H * 0.62, 28], [W * 0.4, H * 0.85, 18]]) { c.fillStyle = 'rgba(240,161,91,.16)'; c.beginPath(); c.ellipse(x, y, r * 1.3, r * 0.8, 0.3, 0, 7); c.fill(); }
    c.strokeStyle = '#8f9a7a'; c.lineWidth = 8; c.strokeRect(0, 0, W, H);
    for (const [cc, r, hp] of sc.s.x.cr || []) crate(c, cc * CELL + CELL / 2, r * CELL + CELL / 2, hp);
    for (const it of sc.it) {
      if (it.k === 'cap') cap(c, it.x, it.y);
      else powerUp(c, it.k, it.x, it.y + (sc.calm ? 0 : Math.sin(t * 4 + it.n) * 2));
    }
    K.people(c, sc, {
      under: (p) => { if (p.f & 32) { c.strokeStyle = 'rgba(232,115,95,.8)'; c.lineWidth = 3; c.beginPath(); c.arc(p.x, p.y + 3, R + 3, 0.4, Math.PI - 0.4); c.stroke(); } },
      over: (p) => {
        // The bottle: it wobbles while they shake it (your own follows your thumb at once).
        const shaking = p.f & 8 || (p.me && sc.hold > 0), wob = shaking && !sc.calm ? Math.sin(t * 40) * 0.35 : 0;
        bottle(c, p.x + Math.cos(p.a) * (R + 1), p.y + Math.sin(p.a) * (R + 1), p.a + wob, p.f & 512);
        if (p.me && sc.hold > 0) K.ring(c, p.x, p.y, R + 8, sc.hold, SODA, 4);
        if (p.f & 16) K.bubble(c, p.x, p.y, t, sc.calm, R + 7);
        cap(c, p.x - 7, p.y + R + 12, 0.6);
        c.font = '700 11px system-ui, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = K.INK; c.fillText(String(p.v), p.x, p.y + R + 13);
      },
    });
    S.draw(c, sc, { 1: { r: 5, col: SODA, trail: 12, rim: '#fbf8f2' }, 2: { r: 9, col: SODA, trail: 26, rim: '#fbf8f2' } });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const got = !me ? '' : me.f & 512 ? 'Triple fizz! ' : me.f & 16 ? 'Bubble shield on. ' : me.f & 32 ? 'Roller skates! ' : '';
    const tip = !me ? '' : me.f & 1 ? 'Soaked! You dropped a cap' : `${got}Tap to squirt. Hold to shake, let go for a big fizz`;
    return { chips: [...(me ? [['#e9b949', 'Caps', String(me.v), true]] : []), K.timeChip(sc.s.x)], btn: me && me.w > 0 ? { label: 'Squirt', dim: 1 } : { label: 'Squirt', sub: 'hold to shake' }, tip };
  },
};

const others = (w, a) => w.ac.filter((q) => q.kind === 'p' && q !== a);
/** Whose turn comes first moves round the table every step, so no seat wins the ties. */
function turns(w, list) { const k = Math.round(w.time * 20) % (list.length || 1); return list.slice(k).concat(list.slice(0, k)); }
const rest = (w, a) => ({ easy: 4.2, medium: 3.2, hard: 2.3 }[a.bot] ?? 3.2) * (0.7 + C.rnd(w) * 0.8);
/** Where to point to hit a moving player, by level, with a wobble. */
function lead(w, a, foe, speed) {
  const t = (C.dist(a, foe) / speed) * ({ easy: 0, medium: 0.5, hard: 0.9 }[a.bot] ?? 0.5), [vx, vy] = S.vel(foe);
  return Math.atan2(foe.y + vy * t - a.y, foe.x + vx * t - a.x) + S.wobble(w, a, { easy: 0.32, medium: 0.18, hard: 0.08 });
}
/** Put up (on = 1) or take down (0) the four walls round a crate's cell. */
function box(m, k, on) { m.H[k.r][k.c] = m.H[k.r + 1][k.c] = m.V[k.r][k.c] = m.V[k.r][k.c + 1] = on; }
/** Something dropped on the floor: kept inside the room and out of any crate. */
function spill(w, kind, x, y) {
  const W = w.cols * CELL, H = w.rows * CELL;
  x = Math.max(14, Math.min(W - 14, x)); y = Math.max(14, Math.min(H - 14, y));
  const k = w.ex.cr.find((q) => q.hp > 0 && Math.abs(x - (q.c + 0.5) * CELL) < CELL / 2 + 10 && Math.abs(y - (q.r + 0.5) * CELL) < CELL / 2 + 10);
  if (k) { const cx = (k.c + 0.5) * CELL, cy = (k.r + 0.5) * CELL, dx = x - cx, dy = y - cy; if (Math.abs(dx) > Math.abs(dy)) x = cx + Math.sign(dx || 1) * (CELL / 2 + 14); else y = cy + Math.sign(dy || 1) * (CELL / 2 + 14); }
  return K.drop(w, kind, x, y);
}
function crate(c, x, y, hp) {
  const s = CELL / 2 - 3;
  c.fillStyle = 'rgba(0,0,0,.16)'; C.rr(c, x - s + 3, y - s + 5, s * 2, s * 2, 5);
  c.fillStyle = '#b98f58'; C.rr(c, x - s, y - s, s * 2, s * 2, 5);
  c.fillStyle = '#d2ab72'; C.rr(c, x - s + 3, y - s + 3, s * 2 - 6, s * 2 - 6, 4);
  c.fillStyle = 'rgba(251,248,242,.75)'; c.fillRect(x - s + 3, y - 5, s * 2 - 6, 10);
  c.strokeStyle = 'rgba(120,84,42,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - s + 3); c.lineTo(x, y + s - 3); c.stroke();
  if (hp < 2) {
    // One hit in: soggy and torn.
    c.fillStyle = 'rgba(240,161,91,.4)'; c.beginPath(); c.ellipse(x - 6, y + 8, 14, 10, 0.4, 0, 7); c.fill();
    c.strokeStyle = '#6b4f38'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x - s + 6, y - s + 8); c.lineTo(x - 6, y - 4); c.lineTo(x - 12, y + 6); c.lineTo(x + 2, y + 14); c.stroke();
  }
}
function cap(c, x, y, k = 1) {
  c.fillStyle = 'rgba(0,0,0,.18)'; C.circ(c, x + 1, y + 2, 7 * k);
  c.fillStyle = '#c9952b'; c.beginPath();
  for (let i = 0; i < 16; i++) { const t = (i / 16) * Math.PI * 2, r = (i % 2 ? 7.5 : 6) * k; c.lineTo(x + Math.cos(t) * r, y + Math.sin(t) * r); }
  c.fill();
  c.fillStyle = '#f2cf6b'; C.circ(c, x, y, 4.6 * k); c.fillStyle = 'rgba(255,255,255,.7)'; C.circ(c, x - 1.4 * k, y - 1.4 * k, 1.4 * k);
}
function bottle(c, x, y, ang, triple) {
  c.save(); c.translate(x, y); c.rotate(ang);
  c.fillStyle = '#5b7f4f'; C.rr(c, -5, -4, 11, 8, 3); c.fillRect(5, -2, 6, 4);
  c.fillStyle = triple ? '#e8735f' : '#fbf8f2'; c.fillRect(-2, -4, 4, 8);
  c.restore();
}
function powerUp(c, kind, x, y) {
  c.fillStyle = 'rgba(255,255,255,.85)'; C.circ(c, x, y, 13); c.strokeStyle = '#e9b949'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 13, 0, 7); c.stroke();
  if (kind === 'triple') { c.fillStyle = SODA; for (const dx of [-6, 0, 6]) C.circ(c, x + dx, y + (dx ? 2 : -3), 3.2); }
  else if (kind === 'shield') { c.strokeStyle = '#7fb0d6'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 7, 0, 7); c.stroke(); c.fillStyle = '#fff'; C.circ(c, x - 2.5, y - 2.5, 1.6); }
  else { c.fillStyle = '#e8735f'; C.rr(c, x - 7, y - 4, 14, 6, 2); c.fillStyle = K.INK; C.circ(c, x - 4, y + 4.5, 2.4); C.circ(c, x + 4, y + 4.5, 2.4); }
}

/** Pictures for the rules chart: squirt, cap, crate. */
function icon(c, kind = 'squirt') {
  c.scale(1.6, 1.6);
  if (kind === 'cap') { cap(c, -14, 6, 1.5); cap(c, 4, -8, 1.5); cap(c, 18, 10, 1.5); return; }
  if (kind === 'crate') { crate(c, -8, 0, 1); powerUp(c, 'shield', 24, -12); return; }
  C.drawPerson(c, { x: -18, y: 6, a: -0.3, col: '#86c9bb' }, 0, { calm: true });
  bottle(c, -18 + Math.cos(-0.3) * (R + 1), 6 + Math.sin(-0.3) * (R + 1), -0.3);
  c.fillStyle = SODA; for (const [x, y, r] of [[6, -3, 3], [14, -6, 4], [23, -9, 5]]) C.circ(c, x, y, r);
}

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/tread-turf.js
const __m33 = (() => {
const C = __m6;
const K = __m8;
const S = __m29;
// Tread Turf: two teams of little tanks and three glowing pads, an original Arcade game. Park on a
// pad for three seconds and it turns your color; while it is yours it pays your team a point every
// two seconds. Both teams on a pad: nothing happens. Your button fires a bouncy shot that shoves a
// tank back and stalls it for a second, which is how you clear a pad. The pads move every 30 seconds.
// First game where you score by holding a place.

const { CELL, R, TEAM } = K;
const ROUND = 90, PAD_R = 36, TAKE = 3, PAY = 2, MOVE_EVERY = 30, SHOT = 300, LIFE = 1.15, CD = 0.9, STALL = 1, SAFE = 1, SHOVE = 200;

const G = {
  id: 'tread-turf', name: 'Tread Turf', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {}, mover: 'tank',

  setup(w) {
    K.teams(w, (team, k) => [[3, 1, 5, 2, 4, 0, 6][k % 7], team === 0 ? w.rows - 1 : 0]);
    w.ex = { h: [0, 0], pads: [], movedAt: 0, warned: 0 };
    lay(w);
    C.say(w, w.round === 1 ? 'Park on a pad to make it yours!' : 'Next round: new pads');
  },

  speed: (w) => K.RUN * 0.95 * K.pace(w),
  button: () => 'Fire',
  action(w, a) {
    if (a.cd > 0 || a.frozen) return;
    a.cd = CD;
    if (!a.bot) { const ang = S.aim(w, a, K.foes(w, a).filter((q) => !(q.imm > 0)), { far: SHOT * LIFE * 0.8, cone: 0.45, speed: SHOT, lead: 0.6 }); if (ang != null) a.a = ang; }
    S.fire(w, a, { speed: SHOT, life: LIFE, rad: 6, bounces: 1, k: a.team ? 2 : 1, off: R + 6 });
    C.fx(w, 'pew', a.x + Math.cos(a.a) * 18, a.y + Math.sin(a.a) * 18, a.col, { d: a.a });
  },

  bot(w, a, dt) {
    if (a.frozen) { a.aimT = 0; return [0, 0]; }
    const W = w.cols * CELL, pads = w.ex.pads, foes = K.foes(w, a).filter((q) => !(q.imm > 0) && !q.frozen);
    a.rest = Math.max(0, (a.rest || 0) - dt);
    // Fire at a tank on a pad first, then at whoever is nearest, after a moment's aim.
    const onPad = foes.filter((q) => pads.some((p) => on(p, q))), foe = K.nearest(a, onPad.length ? onPad : foes);
    if (foe && a.cd <= 0 && !a.rest && C.dist(a, foe) < SHOT * LIFE * 0.75) {
      if (!(a.aimFor > 0)) a.aimFor = ({ easy: 1.6, medium: 1.0, hard: 0.6 }[a.bot] ?? 1) * (0.6 + C.rnd(w) * 0.9);
      a.aimT = (a.aimT || 0) + dt;
      if (a.aimT > a.aimFor) {
        a.aimT = 0; a.aimFor = 0; a.rest = ({ easy: 3.2, medium: 2.2, hard: 1.4 }[a.bot] ?? 2.2) * (0.7 + C.rnd(w) * 0.8);
        // Medium and hard bots sometimes bank it off a side wall.
        a.shoot = [foe.id, C.rnd(w) < ({ easy: 0, medium: 0.12, hard: 0.28 }[a.bot] ?? 0.12) ? 1 : 0];
      }
    } else a.aimT = 0;
    // Where to park: the nearest pad that is not ours (or is being taken from us) and has no team mate seeing to it.
    const mates = K.mates(w, a), mine = pads.find((p) => on(p, a));
    if (mine && (mine.own !== a.team || K.foes(w, a).some((q) => C.dist(q, mine) < PAD_R + 70))) return hold(a, mine);
    const want = pads.filter((p) => p.own !== a.team && !mates.some((q) => on(p, q) || q.pad === pads.indexOf(p)));
    const open = want.length ? want : pads.filter((p) => p.own !== a.team);
    // All ours? Guard the one the other team is nearest to.
    const pick = open.length ? K.nearest(a, open) : pads.slice().sort((p, q) => Math.min(...K.foes(w, a).map((f) => C.dist(f, p))) - Math.min(...K.foes(w, a).map((f) => C.dist(f, q))))[0];
    if (!pick) return [0, 0];
    a.pad = pads.indexOf(pick);
    if (K.dawdle(w, a, dt)) return [0, 0];
    if (on(pick, a)) return hold(a, pick);
    return K.toward(a, Math.max(R, Math.min(W - R, pick.x)), pick.y, 6);
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    const tanks = w.ac.filter((a) => a.team != null), ex = w.ex;
    // Bots that chose to fire this step do it now, when everyone has moved.
    for (const a of turns(w, tanks)) {
      if (!a.shoot) continue;
      const [id, bank] = a.shoot, foe = w.ac.find((q) => q.id === id), W = w.cols * CELL;
      a.shoot = null;
      if (!foe || a.frozen) continue;
      const t = (C.dist(a, foe) / SHOT) * ({ easy: 0, medium: 0.5, hard: 0.9 }[a.bot] ?? 0.5), [vx, vy] = S.vel(foe);
      let tx = foe.x + vx * t; const ty = foe.y + vy * t;
      if (bank) tx = a.x < W / 2 ? -tx : 2 * W - tx;
      a.a = Math.atan2(ty - a.y, tx - a.x) + S.wobble(w, a, { easy: 0.3, medium: 0.16, hard: 0.07 });
      G.action(w, a);
    }
    S.step(w, dt, {
      targets: (s) => tanks.filter((q) => q.team !== s.team && !(q.imm > 0) && !q.frozen),
      hit(s, q) {
        const pad = ex.pads.find((p) => on(p, q));
        K.daze(q, STALL, (s.vx / SHOT) * SHOVE, (s.vy / SHOT) * SHOVE); q.imm = STALL + SAFE;
        C.fx(w, 'bonk', q.x, q.y, q.col, { s: pad ? 3 : 2 });
        // A shove that clears a pad is a point for the one who fired.
        if (pad) { q.off = pad; q.by = s.o; }
      },
      bounce(s) { C.fx(w, 'bounce', s.x, s.y, '#ffffff'); },
      wall(s) { C.fx(w, 'thud', s.x, s.y, '#ffffff'); },
    });
    // Shoved tanks: did they leave the pad they were on?
    for (const q of tanks) {
      if (!q.off) continue;
      if (!on(q.off, q)) {
        const by = w.ac.find((p) => p.id === q.by);
        if (by) { C.addPoints(w, by.id, 1); changed = true; C.say(w, `${C.nameOf(w, by)} cleared a pad! +1`); }
        q.off = null;
      } else if (!q.frozen) q.off = null;
    }
    // The pads: one team alone on a pad turns it; an owned pad pays.
    for (const p of ex.pads) {
      const here = [0, 1].map((t) => tanks.filter((q) => q.team === t && !q.frozen && on(p, q)));
      const t = here[0].length && !here[1].length ? 0 : here[1].length && !here[0].length ? 1 : -1;
      if (t >= 0 && p.own !== t) {
        if (p.by !== t) { p.by = t; p.prog = 0; }
        p.prog += (dt / TAKE) * (1 + 0.25 * (here[t].length - 1));
        if (p.prog >= 1) {
          p.own = t; p.prog = 0; p.by = -1; p.pay = 0;
          for (const q of here[t]) C.addPoints(w, q.id, 1);
          changed = true;
          C.fx(w, 'bank', p.x, p.y, TEAM[t].col, { s: 2 });
          C.say(w, `${TEAM[t].name} took a pad!`);
        }
      } else if (!here[0].length && !here[1].length && p.prog > 0) p.prog = Math.max(0, p.prog - dt / TAKE);
      if (p.own >= 0) { p.pay += dt; if (p.pay >= PAY) { p.pay -= PAY; ex.h[p.own]++; p.tick = (p.tick || 0) + 1; } }
    }
    // Every 30 seconds the pads move (with a warning), and start again as nobody's.
    const since = w.clock - ex.movedAt;
    if (!ex.warned && since >= MOVE_EVERY - 4 && w.clock < ROUND - 8) { ex.warned = 1; C.say(w, 'The pads are about to move!'); }
    if (since >= MOVE_EVERY && w.clock < ROUND - 4) { lay(w); for (const p of ex.pads) C.fx(w, 'zip', p.x, p.y, '#ffffff'); C.say(w, 'New pads!'); }
    if (w.clock >= ROUND) {
      const h = ex.h, t = h[0] > h[1] ? 0 : h[1] > h[0] ? 1 : -1;
      if (t >= 0) { w.tw[t]++; for (const a of w.ac) if (a.team === t) C.addPoints(w, a.id, 2); }
      C.endRound(w, t < 0 ? `Time! A tie, ${h[0]} each` : `Time! ${TEAM[t].name} wins the round, ${h[t]} to ${h[1 - t]}. +2 each`);
      changed = true;
    }
    return changed;
  },

  finish: K.teamFinish,
  pack: (a) => K.pack(a, 0),
  extra(w) {
    const ex = w.ex, since = w.clock - ex.movedAt;
    return { left: K.left(w, ROUND), tw: w.tw, h: ex.h, pd: ex.pads.map((p) => [Math.round(p.x), Math.round(p.y), p.own + 1, p.by + 1, Math.round(p.prog * 100), p.tick || 0]), mv: ex.warned && since < MOVE_EVERY ? 1 : 0 };
  },
  line: (w) => `Round ${w.round} of ${w.opts.rounds} · Blue ${w.ex.h[0]} – ${w.ex.h[1]} Gold`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, t = sc.time, x = sc.s.x;
    K.floor(c, sc, '#39414f', 'rgba(255,255,255,.035)');
    c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 2; c.setLineDash([10, 12]);
    c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke(); c.setLineDash([]);
    c.strokeStyle = '#232936'; c.lineWidth = 8; c.strokeRect(0, 0, W, H);
    for (const [px, py, own, by, prog, tick] of x.pd || []) drawPad(c, px, py, own - 1, by - 1, prog / 100, t, sc.calm, x.mv, tick);
    K.people(c, sc, { body: (cc, p) => K.tank(cc, p, t, { you: p.me, calm: sc.calm }) });
    S.draw(c, sc, { 1: { r: 6, col: TEAM[0].col, trail: 18, rim: '#ffffff' }, 2: { r: 6, col: TEAM[1].col, trail: 18, rim: '#ffffff' } });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me], h = sc.s.x.h, mine = me ? (me.f & 128 ? 1 : 0) : -1;
    const tip = !me ? '' : me.f & 1 ? 'Shoved! Rolling again in a moment' : 'Park on a pad for 3 seconds to make it yours. Fire to shove a tank off';
    return { chips: [[TEAM[0].col, 'Blue', String(h[0]), mine === 0], [TEAM[1].col, 'Gold', String(h[1]), mine === 1], K.timeChip(sc.s.x)], btn: me && me.w > 0 ? { label: 'Fire', dim: 1 } : { label: 'Fire' }, tip, teams: true };
  },
};

const on = (p, q) => Math.hypot(q.x - p.x, q.y - p.y) < PAD_R;
/** A bot on its pad: roll to the middle and wait there. */
const hold = (a, p) => (C.dist(a, p) < 12 ? [0, 0] : K.toward(a, p.x, p.y, 4));
/** Whose turn comes first moves round the table every step, so no seat wins the ties. */
function turns(w, list) { const k = Math.round(w.time * 20) % (list.length || 1); return list.slice(k).concat(list.slice(0, k)); }
/**
 * Lay the pads out afresh: two with 2 or 3 players, three with more. They come in a pair across the
 * middle (so neither team starts nearer) plus one on the middle line.
 */
function lay(w) {
  const W = w.cols * CELL, H = w.rows * CELL, ex = w.ex, three = w.people.length > 3;
  const x = PAD_R + 14 + C.rnd(w) * (W - 2 * PAD_R - 28), y = H * (0.16 + C.rnd(w) * 0.2);
  const pad = (px, py) => ({ x: C.r1(px), y: C.r1(py), own: -1, by: -1, prog: 0, pay: 0 });
  ex.pads = [pad(x, y), pad(W - x, H - y)];
  if (three) { const side = x < W / 2 ? 1 : -1, mx = W / 2 + side * (40 + C.rnd(w) * (W / 2 - PAD_R - 60)); ex.pads.push(pad(C.rnd(w) < 0.5 ? mx : W - mx, H / 2)); }
  ex.movedAt = w.phase === 'play' ? w.clock : 0; ex.warned = 0;
  for (const a of w.ac) { a.pad = null; a.off = null; }
}
function drawPad(c, x, y, own, by, prog, t, calm, moving, tick) {
  const col = own >= 0 ? TEAM[own].col : '#c9ced8', glow = calm ? 0.5 : 0.5 + 0.2 * Math.sin(t * 3 + x);
  const base = moving && !calm && Math.floor(t * 5) % 2 ? 0.45 : 1; // about to move: it blinks
  c.globalAlpha = base * 0.16; c.fillStyle = col; C.circ(c, x, y, PAD_R + 8);
  c.globalAlpha = base; c.fillStyle = own >= 0 ? C.shade(col, 0.55) : '#4a5364'; C.circ(c, x, y, PAD_R);
  c.globalAlpha = base * (own >= 0 ? 0.55 + glow * 0.3 : 0.35); c.fillStyle = col; C.circ(c, x, y, PAD_R - 7);
  c.globalAlpha = base;
  c.strokeStyle = col; c.lineWidth = 3; c.setLineDash([9, 7]); c.beginPath(); c.arc(x, y, PAD_R, 0, 7); c.stroke(); c.setLineDash([]);
  // Being taken: the taker's color fills round the rim.
  if (by >= 0 && prog > 0) K.ring(c, x, y, PAD_R + 4, prog, TEAM[by].col, 6);
  // An owned pad shows a coin that ticks as it pays.
  if (own >= 0) { c.fillStyle = '#ffffff'; c.font = '800 15px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tick % 2 ? '+1' : '•', x, y + 1); }
  c.globalAlpha = 1;
}

/** Pictures for the rules chart: park, pays, shove. */
function icon(c, kind = 'park') {
  c.scale(1.5, 1.5);
  if (kind === 'pays') { c.save(); c.scale(0.8, 0.8); drawPad(c, 0, 0, 0, -1, 0, 0, true, 0, 1); c.restore(); return; }
  if (kind === 'shove') {
    K.tank(c, { x: -22, y: 8, a: -0.25, col: '#9dbbe8' }, 0, { calm: true });
    c.fillStyle = TEAM[0].col; C.circ(c, 0, 2, 5);
    K.tank(c, { x: 22, y: -4, a: 2.6, col: '#f2cf6b' }, 0, { calm: true }); K.stars(c, 22, -24, 0, true);
    return;
  }
  c.save(); c.scale(0.8, 0.8); drawPad(c, 0, 0, -1, 0, 0.6, 0, true, 0, 0); c.restore();
  K.tank(c, { x: 0, y: 0, a: -Math.PI / 2, col: '#9dbbe8' }, 0, { calm: true });
}

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/cork-carnival.js
const __m34 = (() => {
const C = __m6;
const K = __m8;
const S = __m29;
// Cork Carnival: the pop-gun stall at the fair, an original Arcade game. Everyone stands along the
// counter and slides left and right; the button pops a cork straight up. Tin ducks, stars and a
// gold duck glide across three shelves at different speeds, and everyone is after the same ones.
// A skunk costs a point. Three hits in a row with no miss is a bonus, and the last ten seconds
// count double. The simplest game on the projectile kit: flat shots, moving targets, one rail.

const { CELL, R } = K;
const ROUND = 60, DOUBLE = 10, CORK = 460, CD = 0.7, ROW = 3, GAP = 96, T_R = 15;
const SHELF = [{ y: 92, v: 104, dir: 1 }, { y: 192, v: 76, dir: -1 }, { y: 292, v: 52, dir: 1 }]; // top is quickest
const KINDS = [{ k: 'duck', pts: 1 }, { k: 'star', pts: 2 }, { k: 'gold', pts: 3 }, { k: 'skunk', pts: -1 }];
// What turns up on each shelf (duck, star, gold, skunk), in parts of 100: the best prizes ride the top one.
const MIX = [[27, 40, 18, 15], [48, 30, 4, 18], [70, 14, 0, 16]];
const RAIL = 10; // everyone stays in the bottom row, behind the counter

const G = {
  id: 'cork-carnival', name: 'Cork Carnival', cols: 7, rows: 11, open: 1, kit: true, want: 4,
  defaults: {}, choices: {}, auto: true,

  setup(w) {
    // Corks fly over the counter, people stay behind it: corks use a copy of the room with no counter.
    const m = w.maze, n = w.people.length, W = w.cols * CELL;
    w.ex = { open: { ...m, H: m.H.map((r) => r.slice()), V: m.V.map((r) => r.slice()) }, tn: 0, next: [0, 0, 0], dbl: 0 };
    for (let c = 0; c < w.cols; c++) m.H[RAIL][c] = 1;
    K.everyone(w, () => [3, RAIL], () => ({ row: 0 }));
    // Evenly along the counter; who stands where turns round each round.
    w.ac.forEach((a, i) => { a.x = (W * (((i + w.round - 1) % n) + 0.5)) / n; a.y = (RAIL + 0.5) * CELL; a.a = -Math.PI / 2; a.home = [a.x, a.y]; });
    // The shelves start full.
    SHELF.forEach((s, k) => { for (let x = GAP / 2 + C.rnd(w) * 30; x < W; x += GAP) target(w, k, x); });
    C.say(w, w.round === 1 ? 'Pop the tin ducks. Mind the skunks!' : 'Step right up: next round!');
  },

  speed: (w, a) => K.run(w, a, 150),
  button: () => 'Pop',
  action(w, a) {
    if (a.cd > 0 || a.frozen) return;
    a.cd = CD;
    S.fire(w, a, { a: -Math.PI / 2, speed: CORK, life: 1.45, rad: 5 });
    C.fx(w, 'pew', a.x, a.y - R - 6, '#c9a36b', { d: -Math.PI / 2 });
  },

  bot(w, a, dt) {
    const W = w.cols * CELL;
    a.rest = Math.max(0, (a.rest || 0) - dt);
    // Pick a target and keep it until it is gone: the best one I can get under in time.
    let tg = w.ac.find((q) => q.id === a.tg);
    const spot = (q) => q.x + q.vx * ((a.y - q.y) / CORK);
    // Each bot keeps to its own stretch of the counter, so they do not all stand on one spot.
    const zone = Math.max(70, (W / w.people.length) * 0.8), mine = (q) => Math.abs(spot(q) - a.home[0]) < zone;
    if (!tg || spot(tg) < 10 || spot(tg) > W - 10 || Math.abs(spot(tg) - a.home[0]) > zone + 24) {
      const skunkOk = a.bot === 'easy' && C.rnd(w) < 0.25; // an easy bot sometimes goes for the wrong one
      const can = w.ac.filter((q) => q.kind === 't' && (skunkOk || KINDS[q.tk].pts > 0) && spot(q) > 20 && spot(q) < W - 20 && mine(q));
      const worth = (q) => KINDS[q.tk].pts * 60 - Math.abs(spot(q) - a.x) - (w.ac.some((p) => p !== a && p.tg === q.id) ? 80 : 0);
      tg = can.sort((p, q) => worth(q) - worth(p))[0];
      a.tg = tg?.id; a.err = (C.rnd(w) * 2 - 1) * ({ easy: 36, medium: 25, hard: 15 }[a.bot] ?? 25);
    }
    if (!tg) return Math.abs(a.home[0] - a.x) < 8 ? [0, 0] : [Math.sign(a.home[0] - a.x) * 0.6, 0];
    const x = Math.max(R + 2, Math.min(W - R - 2, spot(tg) + a.err)), dx = x - a.x;
    if (Math.abs(dx) < 5 && a.cd <= 0 && !a.rest) { a.shoot = 1; a.rest = ({ easy: 3, medium: 2.1, hard: 1.4 }[a.bot] ?? 2.1) * (0.6 + C.rnd(w) * 0.8); a.tg = null; }
    if (K.dawdle(w, a, dt)) return [0, 0];
    return Math.abs(dx) < 3 ? [0, 0] : [Math.sign(dx) * Math.min(1, Math.abs(dx) / 20 + 0.3), 0];
  },

  tick(w, dt) {
    K.cool(w, dt);
    let changed = false;
    const W = w.cols * CELL, ex = w.ex, people = w.ac.filter((a) => a.kind === 'p'), dbl = w.clock >= ROUND - DOUBLE ? 2 : 1;
    if (dbl === 2 && !ex.dbl) { ex.dbl = 1; C.fx(w, 'horn', W / 2, 40, '#f2cf6b'); C.say(w, 'Last 10 seconds: double points!'); }
    // Bots that chose to pop this step do it now, in a turn order that moves round the counter.
    for (const a of turns(w, people)) if (a.shoot) { a.shoot = 0; G.action(w, a); }
    // The shelves roll on: targets leave at one end and new ones come in at the other.
    for (let k = 0; k < SHELF.length; k++) {
      const s = SHELF[k], v = s.v * K.pace(w);
      ex.next[k] -= v * dt;
      if (ex.next[k] <= 0) { ex.next[k] += GAP; target(w, k, s.dir > 0 ? -T_R : W + T_R); }
    }
    for (const q of w.ac) if (q.kind === 't') { q.x += q.vx * K.pace(w) * dt; if (q.x < -T_R - 4 || q.x > W + T_R + 4) q.gone = 1; }
    const room = w.maze; w.maze = ex.open;
    S.step(w, dt, {
      targets: () => w.ac.filter((q) => q.kind === 't' && !q.gone),
      hit(s, q) {
        const by = w.ac.find((p) => p.id === s.o), kind = KINDS[q.tk];
        q.gone = 1; changed = true;
        if (!by) return;
        if (kind.pts < 0) {
          by.row = 0;
          if (w.points[by.id] > 0) C.addPoints(w, by.id, -1);
          C.fx(w, 'splat', q.x, q.y, '#6b6f7a', { s: 2 }); C.say(w, `${C.nameOf(w, by)} popped a skunk! Pew`);
          return;
        }
        C.addPoints(w, by.id, kind.pts * dbl);
        C.fx(w, kind.k === 'gold' ? 'score' : 'pop', q.x, q.y, kind.k === 'duck' ? '#f2cf6b' : '#f6dd96', { s: kind.pts });
        if (kind.k === 'gold') C.say(w, `${C.nameOf(w, by)} got the gold duck! +${kind.pts * dbl}`);
        // Three in a row with no miss: a bonus point, and the count starts again.
        if (++by.row >= ROW) { by.row = 0; C.addPoints(w, by.id, 1); C.fx(w, 'power', by.x, by.y, by.col); C.say(w, `${C.nameOf(w, by)}: three in a row! +1`); }
      },
      wall(s) { miss(w, s); },
      fade(s) { miss(w, s); },
    });
    w.maze = room;
    w.ac = w.ac.filter((q) => !q.gone);
    if (w.clock >= ROUND) {
      C.endRound(w, 'Time! The stall is closed');
      changed = true;
    }
    return changed;
  },

  pack: (a) => (a.kind === 't' ? [0, a.tk] : K.pack(a, a.row || 0)),
  extra(w) { return { left: K.left(w, ROUND), dbl: w.ex.dbl }; },
  line: (w) => `Round ${w.round} of ${w.opts.rounds}`,

  draw(c, sc) {
    const W = sc.b.cols * CELL, H = sc.b.rows * CELL, t = sc.time, y0 = RAIL * CELL, dbl = sc.s.x.dbl;
    // The stall: a striped back wall, three shelves, and the counter along the bottom.
    c.fillStyle = '#7b4a52'; c.fillRect(-CELL, -CELL, W + 2 * CELL, H + 2 * CELL);
    for (let k = 0; k < 7; k++) { c.fillStyle = k % 2 ? '#8d5560' : '#814e58'; c.fillRect((k * W) / 7, 0, W / 7, y0); }
    c.fillStyle = dbl ? '#f2cf6b' : '#fbf8f2';
    for (let x = 0; x < W; x += 42) { c.beginPath(); c.arc(x + 21, 0, 21, 0, Math.PI); c.fill(); }
    for (let k = 0; k < 10; k++) { const on = sc.calm ? 1 : (Math.floor(t * (dbl ? 6 : 2)) + k) % 2; c.fillStyle = on ? '#f6dd96' : '#b9866a'; C.circ(c, 21 + k * 42, 27, 4); }
    for (const s of SHELF) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(0, s.y + T_R + 9, W, 5); c.fillStyle = '#c9a36b'; c.fillRect(0, s.y + T_R + 2, W, 8); c.fillStyle = '#e3c08f'; c.fillRect(0, s.y + T_R + 2, W, 3); }
    c.fillStyle = '#4d2f35'; c.fillRect(0, y0 - 30, W, 30);
    c.fillStyle = '#c9a36b'; c.fillRect(0, y0 - 9, W, 14); c.fillStyle = '#e3c08f'; c.fillRect(0, y0 - 9, W, 4);
    c.fillStyle = '#5f8f4e'; c.fillRect(0, y0 + 5, W, H - y0 - 5);
    c.fillStyle = 'rgba(255,255,255,.06)'; for (let x = 0; x < W; x += 30) c.fillRect(x, y0 + 5, 15, H - y0 - 5);
    for (const p of sc.ac) if (p.kind === 't') tin(c, KINDS[p.v]?.k || 'duck', p.x, p.y, SHELF.find((s) => Math.abs(s.y - p.y) < 2)?.dir || 1);
    S.draw(c, sc, { 1: { r: 5, trail: 14, col: '#c9a36b', draw: (cc) => { cc.fillStyle = '#8f6a3c'; C.rr(cc, -5, -4, 10, 8, 2.5); cc.fillStyle = '#c9a36b'; C.rr(cc, -4, -3, 8, 5, 2); } } });
    K.people(c, sc, {
      skip: (p) => p.kind !== 'p',
      under: (p) => { c.fillStyle = '#6b4f38'; C.rr(c, p.x - 3.5, p.y - R - 12, 7, 16, 3); c.fillStyle = '#3b3f46'; C.rr(c, p.x - 5, p.y - R - 14, 10, 5, 2); },
      over: (p) => {
        // Hits in a row so far: little pips over your head.
        for (let k = 0; k < ROW - 1; k++) { c.fillStyle = k < p.v ? '#f2cf6b' : 'rgba(0,0,0,.25)'; C.circ(c, p.x - 5 + k * 10, p.y + R + 8, 3.2); }
      },
    });
    C.drawFx(c, sc.parts);
  },

  hud(sc) {
    const me = sc.ac[sc.me];
    const tip = !me ? '' : sc.s.x.dbl ? 'Double points!' : 'Slide along the counter and pop a cork straight up. Mind the skunks';
    return { chips: [...(me ? [['#f2cf6b', 'In a row', `${me.v} of ${ROW}`, true]] : []), K.timeChip(sc.s.x)], btn: { label: 'Pop' }, tip };
  },
};

/** Whose turn comes first moves round the counter every step, so no seat wins the ties. */
function turns(w, list) { const k = Math.round(w.time * 20) % (list.length || 1); return list.slice(k).concat(list.slice(0, k)); }
function miss(w, s) {
  const by = w.ac.find((p) => p.id === s.o);
  if (by) by.row = 0;
  if (s.y < 30) C.fx(w, 'thud', s.x, 8, '#fbf8f2');
}
/** A new target on shelf k at x: what it is comes off the shelf's mix. */
function target(w, k, x) {
  const s = SHELF[k], roll = C.rnd(w) * 100;
  let tk = 0, sum = 0;
  for (let j = 0; j < 4; j++) { sum += MIX[k][j]; if (roll < sum) { tk = j; break; } }
  w.ac.push({ id: `t${++w.ex.tn}`, kind: 't', phys: 1, tk, r: T_R, col: '#f2cf6b', x, y: s.y, a: 0, vx: s.v * s.dir, vy: 0, alive: 1, fix: 0 });
}
/** A tin target on its little stand, facing the way its shelf rolls. */
function tin(c, kind, x, y, dir = 1) {
  c.fillStyle = '#6b6f7a'; c.fillRect(x - 1.5, y + 6, 3, T_R - 3);
  c.save(); c.translate(x, y); c.scale(dir, 1);
  if (kind === 'star') { K.star(c, 0, 0, 14, '#d9dde6'); K.star(c, 0, 0, 10, '#f6dd96'); c.restore(); return; }
  const body = kind === 'gold' ? '#f2cf6b' : kind === 'skunk' ? '#3b3f46' : '#f0a15b', rim = kind === 'gold' ? '#c9952b' : kind === 'skunk' ? '#17181a' : '#c97b38';
  c.fillStyle = rim; c.beginPath(); c.ellipse(-1, 3, 14, 10, 0, 0, 7); c.fill(); C.circ(c, 8, -6, 8);
  c.fillStyle = body; c.beginPath(); c.ellipse(-1, 3, 12, 8, 0, 0, 7); c.fill(); C.circ(c, 8, -6, 6.4);
  if (kind === 'skunk') {
    c.fillStyle = '#fbf8f2'; c.beginPath(); c.ellipse(-2, -1, 9, 2.6, -0.1, 0, 7); c.fill(); C.rr(c, 4, -11, 6, 3, 1.5);
    c.fillStyle = '#3b3f46'; c.beginPath(); c.ellipse(-13, -5, 5, 9, -0.5, 0, 7); c.fill(); c.fillStyle = '#fbf8f2'; c.beginPath(); c.ellipse(-13, -5, 2, 7, -0.5, 0, 7); c.fill();
    c.fillStyle = '#e8735f'; C.circ(c, 14.5, -5, 1.8);
  } else {
    c.fillStyle = kind === 'gold' ? '#e8735f' : '#e9b949'; c.beginPath(); c.moveTo(13, -8); c.lineTo(20, -5.5); c.lineTo(13, -3); c.fill();
    c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-3, 0, 6, 3, -0.3, 0, 7); c.fill();
    if (kind === 'gold') { c.fillStyle = '#fff'; C.circ(c, -6, 6, 1.5); C.circ(c, 2, 8, 1.2); }
  }
  c.fillStyle = kind === 'skunk' ? '#fff' : K.INK; C.circ(c, 9.5, -7.5, 1.7);
  c.restore();
}

/** Pictures for the rules chart: duck, gold, skunk, row. */
function icon(c, kind = 'duck') {
  c.scale(1.7, 1.7);
  if (kind === 'row') { for (let k = 0; k < 3; k++) { c.fillStyle = '#8f6a3c'; C.rr(c, -22 + k * 17, -5, 10, 9, 2.5); c.fillStyle = '#c9a36b'; C.rr(c, -21 + k * 17, -4, 8, 6, 2); } return; }
  if (kind === 'prizes') { tin(c, 'star', -14, 2); tin(c, 'gold', 14, 0); return; }
  tin(c, kind, 0, 0);
}

G.icon = icon; // the rules pictures find it on the game

return { icon, default: G };
})();

// ---- public/arena/action.js
const __m4 = (() => {
const crownKeeper = __m5.default;
const hotSprout = __m9.default;
const paintParade = __m10.default;
const bumperBlobs = __m11.default;
const seedPoppers = __m12.default;
const blobChase = __m13.default;
const tailTuggers = __m14.default;
const munchMeadow = __m15.default;
const pelletPatrol = __m16.default;
const snowballShowdown = __m17.default;
const puckPals = __m18.default;
const sheepShuffle = __m19.default;
const hopAcross = __m20.default;
const puddleKarts = __m21.default;
const slideStones = __m22.default;
const statueSprint = __m23.default;
const glowTrails = __m24.default;
const parcelPanic = __m25.default;
const fortFriends = __m26.default;
const shapeShifters = __m27.default;
const splashCannons = __m28.default;
const cometScuffle = __m30.default;
const rubberBallRuckus = __m31.default;
const fizzFight = __m32.default;
const treadTurf = __m33.default;
const corkCarnival = __m34.default;
// The action games (December 2026): twenty original arcade games on the maze chase rules
// (chase.js) and the shared kit (kit.js). One line per game here puts it on every phone, in the
// rules pictures and in the scorekeeper build.

const ACTION = [crownKeeper, hotSprout, paintParade, bumperBlobs, seedPoppers,
  blobChase, tailTuggers, munchMeadow, pelletPatrol, snowballShowdown,
  puckPals, sheepShuffle, hopAcross, puddleKarts, slideStones,
  statueSprint, glowTrails, parcelPanic, fortFriends, shapeShifters,
  splashCannons,
  cometScuffle,
  rubberBallRuckus,
  fizzFight,
  treadTurf,
  corkCarnival];

return { ACTION };
})();

// ---- public/arena/zombie-escape.js
const __m35 = (() => {
const C = __m6;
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

G.icon = icon; // the rules pictures find it on the game

return { drawZombie, icon, default: G };
})();

// ---- public/arena/gem-heist.js
const __m36 = (() => {
const C = __m6;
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

G.icon = icon; // the rules pictures find it on the game

return { cone, icon, default: G };
})();

// ---- public/arena/yeti-tag.js
const __m37 = (() => {
const C = __m6;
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

G.icon = icon; // the rules pictures find it on the game

return { drawYeti, icon, default: G };
})();

// ---- public/arena/flag-raid.js
const __m38 = (() => {
const C = __m6;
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

G.icon = icon; // the rules pictures find it on the game

return { TEAM, drawFlag, icon, default: G };
})();

// ---- scripts/scorekeeper-chase/entry.js
const __m0 = (() => {
const { floatStick, readPad, buzz } = __m1;
const { makeJuice } = __m2;
const { player } = __m3;
const { ACTION } = __m4;
const C = __m6;
const zombie = __m35.default;
const heist = __m36.default;
const yeti = __m37.default;
const flag = __m38.default;
// The maze chase games (Zombie Escape, Gem Heist, Yeti Tag, Flag Raid) on one tablet or phone, for
// the scorekeeper's "Play on this phone": 1 to 4 people round the same screen, each with their own
// pad and action button (players 2 and 4 sit across, so their buttons are upside down for them).
// Computer players fill the rest. Same world and rules as House Rules.
// Built into the scorekeeper's maze-chase.js by scripts/scorekeeper-chase/build.mjs.
// window.MazeChase.play(container, { game, names, rounds, speed, bots, onDone(result) })
//   result: { points: [per person], winners: [indexes], botWon }
//   auto: true, or one true/false per seat, turns on auto-fire (the button presses itself) in games that offer it;
//   a thumb held on the button repeats it in those games anyway.
//   demo: true lets the computer play every seat (for screenshots and checks; the pads still show).

const GAMES = { 'zombie-escape': zombie, 'gem-heist': heist, 'yeti-tag': yeti, 'flag-raid': flag, ...Object.fromEntries(ACTION.map((g) => [g.id, g])) };
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEYS = [
  { up: 'w', down: 's', left: 'a', right: 'd', fire: [' ', 'f'] },
  { up: 'arrowup', down: 'arrowdown', left: 'arrowleft', right: 'arrowright', fire: ['enter', '/'] },
];
const BOT_NAMES = ['Rex', 'Pip', 'Juno', 'Ziggy', 'Moss'];
// Sound: the action games' own synth (public/arena/sound.js), asking the scorekeeper's speaker switch (fx.js) every time.
const sfx = player(() => !window.FX || !window.FX.soundOn || window.FX.soundOn());

function play(container, o) {
  const G = GAMES[o.game];
  const humans = o.names.slice(0, 4);
  const want = G.want || { 'zombie-escape': 2, 'gem-heist': 2, 'yeti-tag': 4, 'flag-raid': 4 }[G.id];
  const botCount = o.bots != null ? o.bots : Math.max(0, want - humans.length);
  const people = [...humans.map((n, i) => ({ id: `p${i}`, name: n, ...(o.demo ? { bot: o.botLevel || 'medium' } : {}) })), ...Array.from({ length: botCount }, (_, i) => ({ id: `bot${i}`, name: BOT_NAMES[i] || 'Bot', bot: o.botLevel || 'easy' }))];
  const w = C.create(G, people, { rounds: o.rounds, speed: o.speed, night: 'off', finder: 'computer' }, Math.floor(Math.random() * 1e9));
  w.clock = -1;
  container.textContent = '';
  const box = document.createElement('div');
  box.className = 'sk-arena sk-chase';
  const ctl = (i) => `<div class="ska-ctl ${i % 2 ? 'flip' : ''}" data-p="${i}" style="--c:${C.SEAT_COLOURS[i]}"><div class="ska-pad"><span></span></div><div class="ska-name"><span class="ska-n">${esc(humans[i])}</span><b>0</b><button class="ska-swap" type="button" aria-label="Swap sides for ${esc(humans[i])}: pad and button" title="Swap sides"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 7h12l-3-3M17 17H5l3 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><button class="ska-fire" type="button">Go</button></div>`;
  const top = humans.map((_, i) => i).filter((i) => i % 2 === 1), bottom = humans.map((_, i) => i).filter((i) => i % 2 === 0);
  box.innerHTML = `<div class="ska-row top">${top.map(ctl).join('')}</div><div class="ska-say"></div><div class="ska-box"><canvas></canvas><div class="ska-mid"></div></div><div class="ska-row">${bottom.map(ctl).join('')}</div>`;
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
    fb.classList.toggle('hold', !!G.hold);
    fb.addEventListener('pointerdown', (e) => { e.preventDefault(); fb.classList.add('on'); buzz(); press(i); });
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) fb.addEventListener(ev, () => { fb.classList.remove('on'); letGo(i); });
  });
  const onKey = (e) => {
    if (!box.isConnected) return;
    const k = e.key.toLowerCase();
    const who = KEYS.findIndex((m, i) => i < humans.length && Object.values(m).flat().includes(k));
    if (who < 0) return;
    e.preventDefault();
    if (e.type === 'keydown') { if (KEYS[who].fire.includes(k)) { if (!e.repeat) press(who); } else keys.add(k); }
    else if (KEYS[who].fire.includes(k)) letGo(who);
    else keys.delete(k);
  };
  addEventListener('keydown', onKey); addEventListener('keyup', onKey);
  const actorOf = (i) => w.ac.find((a) => a.id === `p${i}`);
  // The button: most games act at once. A hold game charges until you let go; a thumb kept down repeats in games that allow it.
  const down = humans.map(() => false), autoOn = (i) => (Array.isArray(o.auto) ? !!o.auto[i] : !!o.auto);
  function press(i) {
    const a = actorOf(i);
    if (!a || down[i]) return;
    down[i] = true;
    C.press(G, w, a);
    if (G.auto && !G.hold) setTimeout(() => { if (down[i]) C.setAuto(G, w, actorOf(i), true); }, 320);
  }
  function letGo(i) {
    if (!down[i]) return;
    down[i] = false;
    const a = actorOf(i);
    C.release(G, w, a);
    if (!autoOn(i)) C.setAuto(G, w, a, false);
  }
  humans.forEach((_, i) => { if (autoOn(i)) C.setAuto(G, w, { id: `p${i}` }, true); });
  const padWas = humans.map(() => false);
  function inputFor(i) {
    let [x, y] = sticks[i];
    // Controller i steers player i (left stick or d-pad; A, a shoulder or a trigger for the button).
    const gp = readPad(i);
    if (gp) { x += gp.x; y += gp.y; if (gp.act && !padWas[i]) press(i); if (!gp.act && padWas[i]) letGo(i); padWas[i] = gp.act; }
    const m = KEYS[i];
    if (m) { if (keys.has(m.left)) x -= 1; if (keys.has(m.right)) x += 1; if (keys.has(m.up)) y -= 1; if (keys.has(m.down)) y += 1; }
    const d = Math.hypot(x, y);
    return d > 1 ? [x / d, y / d] : [x, y];
  }
  const still = (a) => a.frozen || a.jail > 0 || a.out || (a.kind === 'z' && a.down > 0);

  // The juice (arena/juice.js): one screen for everybody, so nothing is "mine" and only the biggest moments freeze it.
  const juice = makeJuice({ sfx, sounds: G.sounds, reduce, shared: true });
  let last = 0, lastFx = 0, done = false, raf = 0, heldSc = null, lastPh = null, lastCount = 0;
  function frame(now) {
    raf = 0;
    if (!box.isConnected) { removeEventListener('keydown', onKey); removeEventListener('keyup', onKey); return; }
    fit();
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0); last = now;
    if (w.phase === 'play' && !o.demo) humans.forEach((_, i) => { const a = actorOf(i); if (a && a.alive && !still(a)) { const [ix, iy] = inputFor(i); a.moving = ix || iy ? 1 : 0; C.steer(G, w, a, ix, iy, dt); } });
    C.step(G, w, dt);
    for (const f of w.fx) if (f.n > lastFx) { lastFx = f.n; juice.burst([f.n, f.k, f.x, f.y, f.c, f.s, f.d], now); }
    if (w.phase === 'count') { const n = w.clock < 0 ? 0 : Math.max(1, Math.ceil(3 - w.clock)); if (n !== lastCount) { lastCount = n; if (n) juice.count(n); } }
    else { lastCount = 0; if (w.phase === 'play' && lastPh === 'count') juice.count(0); if (w.phase === 'end' && lastPh === 'play') juice.cheer(w.cols * C.CELL, w.rows * C.CELL); }
    lastPh = w.phase;
    paint(now, dt);
    hud();
    if (w.over && !done) { done = true; setTimeout(finish, 600); }
    raf = requestAnimationFrame(frame);
  }
  function scene(now) {
    const s = C.open(C.snap(G, w, true)), b = C.board(G, w);
    b.ex = { ...b.ex, night: false };
    const { ac, sh, it } = C.things(s);
    humans.forEach((_, i) => { const k = w.ac.findIndex((a) => a.id === `p${i}`); if (k >= 0) { ac[k].moving = w.ac[k].moving; if (w.phase === 'count') ac[k].me = true; } });
    // Everyone's own charge shows from the world itself (a.hold), so the scene needs no "my hold".
    return { b, s, ac, sh, it, me: -1, time: now / 1000, calm: reduce(), hold: 0 };
  }
  function paint(now, dt) {
    const b = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(b.width * d) || cv.height !== Math.round(b.height * d)) { cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d); }
    const W = w.cols * C.CELL, H = w.rows * C.CELL, s = Math.min(b.width / W, b.height / H);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(d * s, 0, 0, d * s, (d * (b.width - W * s)) / 2, (d * (b.height - H * s)) / 2);
    juice.tick(dt);
    const sc = juice.frozen(now) && heldSc ? heldSc : scene(now); // a hit freeze holds the picture, not the game
    heldSc = sc; sc.parts = juice.parts;
    for (const p of sc.ac) p.sq = juice.squash(p.x, p.y, now);
    // Only the room and a thin margin are drawn (as in House Rules): no strips of floor beside it.
    const mg = C.CELL * 0.2;
    ctx.save(); ctx.beginPath(); ctx.rect(-mg, -mg, W + 2 * mg, H + 2 * mg); ctx.clip();
    const [jx, jy] = juice.offset(now);
    if (jx || jy) ctx.translate(jx, jy);
    G.draw(ctx, sc);
    ctx.restore();
  }
  let hudKey = '', sayKey = '';
  function hud() {
    box.querySelectorAll('.ska-ctl').forEach((c) => {
      const i = Number(c.dataset.p), a = actorOf(i), b = c.querySelector('b'), v = String(w.points[`p${i}`]);
      if (b.textContent !== v) b.textContent = v;
      c.classList.toggle('out', !!a && !!still(a));
      const fb = c.querySelector('.ska-fire'), label = buttonFor(a);
      if (fb.textContent !== label) { fb.textContent = label; fb.setAttribute('aria-label', `${label} for ${humans[i]}`); }
      // A hold game: the button fills like a ring while that player's thumb is down (the same ring as House Rules' button).
      if (G.hold) { const ch = a && a.hold > 0 ? Math.min(1, a.hold / G.hold).toFixed(2) : '0'; if (fb.dataset.ch !== ch) { fb.dataset.ch = ch; fb.style.setProperty('--charge', ch); } }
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
