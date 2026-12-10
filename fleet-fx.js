/*
 * Hidden Fleet's battle feel (Dec 10, Dave: "very animated and fun ... sounds and explosions ... a UI/UX that feels
 * like you're getting ready to go to battle").
 *
 * This one file is shared, word for word, by House Rules (public/fleet-fx.js) and Card Table Scorekeeper
 * (fleet-fx.js). Change it in one, copy it to the other. It runs as a plain script and as an ES module import
 * (House Rules: `import './fleet-fx.js'`), has no dependencies and sets globalThis.FleetFX.
 *
 *   FleetFX.config({ sfx, reduce })    sfx(name, opts) plays a sound (lock, sonar, whistle, fleetSplash, blast, sink, klaxon,
 *                                      alert, fleetHorn, defeat: in each app's fx.js); reduce() is true under Reduce motion
 *   FleetFX.peg(k, n, result, cls)     SVG markup for a shot marker: a miss ring, or a hit that keeps burning and smoking
 *   FleetFX.sonar(n, id)               SVG markup: a sonar sweep over your waters while you deploy (and wait)
 *   FleetFX.aim(n)                     SVG markup: the other side's targeting reticle sweeping your waters on their turn
 *   FleetFX.blipDelay(cells, n)        a CSS animation-delay so a boat glows as the sonar sweep passes over it
 *   FleetFX.lock(find, k, n)           a crosshair locks on at once (your tap, before the server answers)
 *   FleetFX.shot(find, opts)           queued: crosshair, a shell arcs in with a whistle, then a splash, a fireball, or a
 *                                      sinking (opts: k, n, result, incoming, sunk { cells, hull, name }, banner, callout,
 *                                      onImpact). About 1.2 s (a sinking 1.5 s). Resolves when done.
 *   FleetFX.stations(opts)             queued: "Battle stations!" (klaxon, banner, the radar lights up), 1.5 s, tap skips
 *   FleetFX.ending(find, opts)         queued: victory (horn, fireworks over the sea) or defeat, about 2.4 s, tap skips
 *   FleetFX.callout(find, text, kind)  a short banner over a grid ("Your turn: fire!", "Double hit!")
 *   FleetFX.step(fn)                   queue anything (fn may return a delay in ms or a promise)
 *   FleetFX.idle()                     true when nothing is queued or playing
 *   FleetFX.clear()                    drop the queue and every effect on screen (leaving the table)
 *   FleetFX.slide(svg, key)            boats ([data-boat]) that moved since the last call with this key glide over
 *   FleetFX.drag(opts)                 drag your boats while deploying: { selector, info(svg) -> { n, ships, key, drop(i, at) } }
 *
 * Every effect is drawn in a layer of its own over the page (pointer-events: none, position: fixed, z-index 70 and up so it shows
 * over the scorekeeper's Play on this phone sheet at 60), so nothing on the table moves or changes size and a redraw of the board never cuts an effect short. Under Reduce motion nothing moves:
 * markers simply appear, banners show still, and sounds still play (they follow the sound switch).
 */
(function () {
  'use strict';
  const G = typeof globalThis !== 'undefined' ? globalThis : window;
  if (G.FleetFX) return;
  const NS = 'http://www.w3.org/2000/svg';
  const hasDoc = typeof document !== 'undefined';
  let cfg = { sfx: function () {}, reduce: function () { return !!(G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches); } };
  const sfx = function (name, o) { try { cfg.sfx(name, o || {}); } catch (e) { /* sound is a bonus */ } };
  const reduce = function () { try { return !!cfg.reduce(); } catch (e) { return false; } };

  const CSS = `
.ffx-ov { position: fixed; left: 0; top: 0; width: 0; height: 0; overflow: visible; pointer-events: none; z-index: 70; }
.ffx-ban { position: fixed; z-index: 71; pointer-events: none; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 8px 18px; border-radius: 14px; background: #0b1f38ee; color: #fff; box-shadow: 0 6px 24px #0008, inset 0 0 0 2px #ffffff22; white-space: nowrap;
  font: 700 26px/1.1 var(--disp, "Fredoka", ui-rounded, system-ui, sans-serif); letter-spacing: .01em; text-align: center; }
.ffx-ban small { font: 600 14px/1.2 var(--disp, "Fredoka", ui-rounded, system-ui, sans-serif); color: #ffffffcc; letter-spacing: 0; }
.ffx-ban.sunk { background: linear-gradient(180deg, #c0392b, #7d1f16); font-size: 30px; }
.ffx-ban.lost { background: linear-gradient(180deg, #34495e, #1b2836); }
.ffx-ban.turn { background: linear-gradient(180deg, #f2c14e, #d9952b); color: #2a1a00; font-size: 20px; padding: 6px 14px; }
.ffx-ban.streak { background: linear-gradient(180deg, #ff7a2f, #c4400f); font-size: 20px; padding: 6px 14px; }
.ffx-ban.near { background: #ffffffee; color: #0b2340; font-size: 18px; padding: 6px 14px; }
.ffx-ban.win { background: linear-gradient(180deg, #ffd65a, #e09a1f); color: #2a1a00; font-size: 34px; }
.ffx-ban.win small { color: #2a1a00cc; }
.ffx-stage { position: fixed; inset: 0; z-index: 72; display: flex; align-items: center; justify-content: center; cursor: pointer;
  background: radial-gradient(ellipse at center, #00000000 30%, #8b0000aa 100%); -webkit-tap-highlight-color: transparent; }
.ffx-stage .ffx-ban { position: relative; transform: none; font-size: clamp(30px, 9vw, 56px); padding: 12px 26px; background: linear-gradient(180deg, #d63a2a, #7a140b); }
.ffx-stage .ffx-ban small { font-size: clamp(14px, 3.6vw, 20px); }
.ffx-stage .ffx-skip { position: absolute; bottom: 24px; left: 50%; transform: translateX(-50%); font: 600 13px/1 system-ui, sans-serif; color: #ffffffb0; }
.ffx-sonar { pointer-events: none; }
.ffx-sonar .rg { fill: none; stroke: #7dffb0; stroke-opacity: .22; stroke-width: .35; }
.ffx-sonar .sw { transform-box: view-box; transform-origin: 50% 50%; animation: ffx-spin 3s linear infinite; }
.ffx-sonar .sw path { fill: #7dffb0; }
.ffx-sonar .sw line { stroke: #b8ffd4; stroke-width: .5; stroke-opacity: .8; }
.ffx-deploy .boat path, .ffx-blip path { animation: ffx-blip 3s linear infinite; animation-delay: var(--d, 0s); }
@keyframes ffx-blip { 0% { filter: drop-shadow(0 0 2.5px #7dffb0); } 18%, 100% { filter: none; } }
@keyframes ffx-spin { to { transform: rotate(360deg); } }
.ffx-aim { pointer-events: none; }
.ffx-aim .rt { animation: ffx-aimmove 5.2s ease-in-out infinite; }
.ffx-aim .rt circle, .ffx-aim .rt line { fill: none; stroke: #ff5a4a; stroke-width: .7; }
.ffx-aim .rt .dot { fill: #ff5a4a; stroke: none; }
.ffx-aim .rt g { transform-box: fill-box; transform-origin: center; animation: ffx-aimspin 2.6s linear infinite; }
@keyframes ffx-aimspin { to { transform: rotate(360deg); } }
@keyframes ffx-aimmove { 0% { transform: translate(25px, 30px); } 20% { transform: translate(70px, 22px); } 40% { transform: translate(62px, 70px); }
  60% { transform: translate(28px, 76px); } 80% { transform: translate(48px, 48px); } 100% { transform: translate(25px, 30px); } }
.ffx-armed { animation: ffx-armed 1.4s ease-in-out infinite; }
@keyframes ffx-armed { 0%, 100% { box-shadow: 0 0 0 2px #f2c14e88, 0 0 10px #f2c14e44; } 50% { box-shadow: 0 0 0 3px #f2c14e, 0 0 22px #f2c14ecc; } }
.ffx-peg.pend { opacity: 0; }
.ffx-peg.miss .c { fill: #ffffffd0; }
.ffx-peg.miss .r { fill: none; stroke: #ffffff; stroke-opacity: .4; stroke-width: .5; }
.ffx-peg.hit .c { fill: #7a1d10; stroke: #ff8a5c; stroke-width: .5; }
.ffx-peg.hit .fl { fill: #ffb347; transform-box: fill-box; transform-origin: 50% 100%; animation: ffx-flick .42s ease-in-out infinite alternate; }
.ffx-peg.hit .fl.b { fill: #ff6a3a; animation-duration: .57s; animation-delay: -.2s; }
.ffx-peg.hit .sm { fill: #4a4f57; opacity: 0; transform-box: fill-box; transform-origin: center; animation: ffx-smoke 2.4s ease-out infinite; }
.ffx-peg.hit .sm.b { animation-delay: -1.2s; }
@keyframes ffx-flick { from { transform: scaleY(.75) skewX(-8deg); } to { transform: scaleY(1.2) skewX(8deg); } }
@keyframes ffx-smoke { 0% { transform: translate(0, 0) scale(.5); opacity: 0; } 15% { opacity: .55; } 100% { transform: translate(1.5px, -9px) scale(1.8); opacity: 0; } }
.ffx-revealed path { fill: none !important; stroke: #ffd65a !important; stroke-width: .8 !important; stroke-dasharray: 2 1.2; opacity: .95 !important; }
.ffx-ghost path { fill: #7dffb0; fill-opacity: .55; stroke: #eafff1; stroke-width: .7; }
.ffx-ghost.no path { fill: #ff5a4a; stroke: #ffd2cc; }
.ffx-dragging { opacity: .35; }
@media (prefers-reduced-motion: reduce) {
  .ffx-sonar .sw, .ffx-deploy .boat path, .ffx-blip path, .ffx-aim .rt, .ffx-aim .rt g, .ffx-armed, .ffx-peg.hit .fl, .ffx-peg.hit .sm { animation: none !important; }
  .ffx-sonar .sw { display: none; }
  .ffx-armed { box-shadow: 0 0 0 3px #f2c14e; }
}
`;
  function injectCSS() {
    if (!hasDoc || document.getElementById('fleet-fx-styles')) return;
    const s = document.createElement('style'); s.id = 'fleet-fx-styles'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s);
  }

  // ---------------------------------------------------------------- markup for the boards
  const f1 = function (x) { return Math.round(x * 10) / 10; };
  function cellXY(k, n) { return [(k % n) * 10 + 5, Math.floor(k / n) * 10 + 5]; }
  function peg(k, n, result, cls) {
    const xy = cellXY(Number(k), n); const x = xy[0], y = xy[1];
    if (result !== 'hit') return '<g class="ffx-peg miss ' + (cls || '') + '" data-k="' + k + '"><circle class="r" cx="' + x + '" cy="' + y + '" r="3.1"/><circle class="c" cx="' + x + '" cy="' + y + '" r="1.5"/></g>';
    return '<g class="ffx-peg hit ' + (cls || '') + '" data-k="' + k + '"><circle class="sm" cx="' + x + '" cy="' + (y - 2) + '" r="1.4"/><circle class="sm b" cx="' + (x + 0.8) + '" cy="' + (y - 2) + '" r="1.2"/>' +
      '<circle class="c" cx="' + x + '" cy="' + y + '" r="2.9"/>' +
      '<path class="fl" d="M' + f1(x - 2.1) + ',' + f1(y + 0.8) + ' Q' + f1(x - 0.6) + ',' + f1(y - 8.6) + ' ' + f1(x + 2.1) + ',' + f1(y + 0.8) + 'Z"/>' +
      '<path class="fl b" d="M' + f1(x - 1.2) + ',' + f1(y + 0.8) + ' Q' + f1(x + 0.6) + ',' + f1(y - 5) + ' ' + f1(x + 1.3) + ',' + f1(y + 0.8) + 'Z"/></g>';
  }
  function sonar(n, id) {
    const W = n * 10; const c = W / 2; const R = W * 0.72;
    let rings = '';
    [0.18, 0.36, 0.54].forEach(function (k) { rings += '<circle class="rg" cx="' + c + '" cy="' + c + '" r="' + f1(W * k) + '"/>'; });
    rings += '<line class="rg" x1="' + c + '" y1="0" x2="' + c + '" y2="' + W + '"/><line class="rg" x1="0" y1="' + c + '" x2="' + W + '" y2="' + c + '"/>';
    // The sweep: thin wedges trailing the line, fading out (SVG has no conic gradient).
    let wedges = '';
    for (let i = 0; i < 10; i++) {
      const a0 = -Math.PI / 2 - (i + 1) * 0.07; const a1 = -Math.PI / 2 - i * 0.07;
      wedges += '<path d="M' + c + ',' + c + ' L' + f1(c + Math.cos(a0) * R) + ',' + f1(c + Math.sin(a0) * R) + ' A' + R + ',' + R + ' 0 0 1 ' + f1(c + Math.cos(a1) * R) + ',' + f1(c + Math.sin(a1) * R) + 'Z" fill-opacity="' + (0.26 * (1 - i / 10)).toFixed(3) + '"/>';
    }
    const cid = 'ffxc-' + (id || 's') + '-' + n;
    return '<g class="ffx-sonar" aria-hidden="true"><clipPath id="' + cid + '"><rect x="0" y="0" width="' + W + '" height="' + W + '" rx="2"/></clipPath><g clip-path="url(#' + cid + ')">' + rings +
      '<g class="sw">' + wedges + '<line x1="' + c + '" y1="' + c + '" x2="' + c + '" y2="' + f1(c - R) + '"/></g></g></g>';
  }
  function aim(n) {
    // Drawn in a 100-unit square and scaled to the waters, so one set of keyframes fits 8x8 and 10x10.
    return '<g class="ffx-aim" aria-hidden="true" transform="scale(' + (n / 10) + ')"><g class="rt"><g><circle r="6"/><circle r="2.6"/><line x1="-9" y1="0" x2="-3.5" y2="0"/><line x1="3.5" y1="0" x2="9" y2="0"/><line x1="0" y1="-9" x2="0" y2="-3.5"/><line x1="0" y1="3.5" x2="0" y2="9"/></g><circle class="dot" r=".8"/></g></g>';
  }
  function blipDelay(cells, n) {
    let sx = 0, sy = 0; cells.forEach(function (k) { const xy = cellXY(k, n); sx += xy[0]; sy += xy[1]; });
    const c = n * 5; const dx = sx / cells.length - c; const dy = sy / cells.length - c;
    let a = Math.atan2(dx, -dy); if (a < 0) a += Math.PI * 2; // clockwise from 12 o'clock, like the sweep
    return (a / (Math.PI * 2) * 3).toFixed(2) + 's';
  }

  // ---------------------------------------------------------------- layers over the page
  function svgEl(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const live = new Set();
  /** An SVG layer with the waters' viewBox, kept over the grid that find() returns, every frame, while it lives. */
  function layer(find, n) {
    injectCSS();
    const W = n * 10;
    const o = svgEl('svg', { class: 'ffx-ov', viewBox: '0 0 ' + W + ' ' + W, 'aria-hidden': 'true' });
    document.body.appendChild(o);
    let raf = 0; let pad = null; let lastEl = null;
    const place = function () {
      const g = find && find();
      if (!g || !g.isConnected) { o.style.visibility = 'hidden'; } else {
        if (g !== lastEl) { const cs = getComputedStyle(g); pad = [parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth || 0), parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth || 0), parseFloat(cs.paddingRight) + parseFloat(cs.borderRightWidth || 0), parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth || 0)]; lastEl = g; }
        const r = g.getBoundingClientRect();
        const w = r.width - pad[0] - pad[2]; const h = r.height - pad[1] - pad[3];
        const s = Math.min(w, h);
        o.style.visibility = r.width ? 'visible' : 'hidden';
        o.style.left = (r.left + pad[0] + (w - s) / 2) + 'px'; o.style.top = (r.top + pad[1] + (h - s) / 2) + 'px';
        o.style.width = s + 'px'; o.style.height = s + 'px';
      }
      raf = requestAnimationFrame(place);
    };
    place();
    const L = { el: o, grid: function () { return find && find(); }, rect: function () { return o.getBoundingClientRect(); }, done: function () { cancelAnimationFrame(raf); o.remove(); live.delete(L); } };
    live.add(L);
    return L;
  }
  const A = function (el, frames, opts) { return el.animate(frames, Object.assign({ fill: 'forwards', easing: 'cubic-bezier(.2,.8,.25,1)' }, opts)); };
  const wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  function banner(rect, text, kind, ms, sub) {
    injectCSS();
    const b = document.createElement('div'); b.className = 'ffx-ban ' + (kind || ''); b.setAttribute('role', 'status');
    b.textContent = text;
    if (sub) { const s = document.createElement('small'); s.textContent = sub; b.appendChild(s); }
    const x = rect ? rect.left + rect.width / 2 : innerWidth / 2; const y = rect ? rect.top + rect.height * (kind === 'turn' || kind === 'streak' || kind === 'near' ? 0.18 : 0.42) : innerHeight / 2;
    b.style.left = Math.max(80, Math.min(innerWidth - 80, x)) + 'px'; b.style.top = y + 'px';
    document.body.appendChild(b);
    // Never wider than the screen: a long boat name steps the size down instead of running off the edge.
    const room = innerWidth - 16;
    if (b.offsetWidth > room) b.style.fontSize = Math.max(16, parseFloat(getComputedStyle(b).fontSize) * room / b.offsetWidth) + 'px';
    const hold = ms || 1100;
    if (!reduce()) {
      b.animate([{ transform: 'translate(-50%, -50%) scale(2.6)', opacity: 0 }, { transform: 'translate(-50%, -50%) scale(.92)', opacity: 1, offset: 0.55 }, { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.3,.7,.3,1)' });
      setTimeout(function () { if (b.isConnected) b.animate([{ opacity: 1, transform: 'translate(-50%, -50%) scale(1)' }, { opacity: 0, transform: 'translate(-50%, -62%) scale(.96)' }], { duration: 260, fill: 'forwards' }).finished.then(function () { b.remove(); }, function () { b.remove(); }); }, hold);
    }
    setTimeout(function () { b.remove(); }, hold + 400);
    return b;
  }
  function callout(find, text, kind, ms) {
    if (!hasDoc) return null;
    const g = find && find();
    const r = g && g.isConnected ? g.getBoundingClientRect() : null;
    return banner(r && r.width ? r : null, text, kind || 'turn', ms || 900);
  }

  // ---------------------------------------------------------------- the queue (shots wait for the one before)
  let chain = Promise.resolve(); let pending = 0; let epoch = 0;
  function step(fn) {
    const my = epoch; pending++;
    const p = chain.then(function () {
      if (my !== epoch) return null;
      let r; try { r = fn(); } catch (e) { r = 0; }
      return typeof r === 'number' ? wait(r) : r;
    }).catch(function () {}).then(function () { pending--; });
    chain = p;
    return p;
  }
  function idle() { return pending === 0; }
  function clear() {
    epoch++; pending = 0; chain = Promise.resolve();
    live.forEach(function (L) { L.done(); });
    if (hasDoc) document.querySelectorAll('.ffx-ban, .ffx-stage').forEach(function (e) { e.remove(); });
  }

  // ---------------------------------------------------------------- pieces of a shot
  function reticle(g, x, y, color) {
    const r = svgEl('g', { transform: 'translate(' + x + ',' + y + ')' }, g);
    const inner = svgEl('g', {}, r);
    const st = { fill: 'none', stroke: color, 'stroke-width': '.8' };
    svgEl('circle', Object.assign({ r: '5.2' }, st), inner);
    svgEl('circle', Object.assign({ r: '2.2' }, st), inner);
    [[-8, 0, -3.4, 0], [3.4, 0, 8, 0], [0, -8, 0, -3.4], [0, 3.4, 0, 8]].forEach(function (l) { svgEl('line', Object.assign({ x1: l[0], y1: l[1], x2: l[2], y2: l[3] }, st), inner); });
    if (!reduce()) A(inner, [{ transform: 'scale(2.2) rotate(-90deg)', opacity: 0 }, { transform: 'scale(1) rotate(0deg)', opacity: 1 }], { duration: 200 });
    return r;
  }
  function lock(find, k, n) {
    if (!hasDoc) return;
    // "Your turn: fire!" has done its job once you fire.
    document.querySelectorAll('.ffx-ban.turn').forEach(function (e) { e.remove(); });
    const L = layer(find, n); const xy = cellXY(k, n);
    const r = reticle(L.el, xy[0], xy[1], '#ffd65a');
    sfx('lock', { gap: 40 });
    setTimeout(function () { if (!reduce()) A(r, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 }); setTimeout(L.done, 220); }, 520);
  }
  function shell(L, x, y, incoming, ms) {
    const W = Number(L.el.getAttribute('viewBox').split(' ')[2]);
    const sx = x + (x < W / 2 ? 26 : -26); const sy = incoming ? -40 : W + 40; const peak = Math.min(sy, y) - 34;
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12; const u = 1 - t;
      const cx = (sx + x) / 2; const cy = peak;
      pts.push([u * u * sx + 2 * u * t * cx + t * t * x, u * u * sy + 2 * u * t * cy + t * t * y]);
    }
    // The shadow on the water runs along the ground and grows as the shell comes down.
    const sh = svgEl('ellipse', { cx: 0, cy: 0, rx: '2.2', ry: '1.1', fill: '#00000066' }, L.el);
    const s = svgEl('g', {}, L.el);
    svgEl('path', { d: 'M-9,0 L-2,-1 L-2,1Z', fill: '#ffcf5a', opacity: '.75' }, s);
    svgEl('ellipse', { cx: 0, cy: 0, rx: '2.6', ry: '1.15', fill: '#2b2f36', stroke: '#c9d3dc', 'stroke-width': '.35' }, s);
    svgEl('circle', { cx: '1.6', cy: '-.3', r: '.45', fill: '#ffffffaa' }, s);
    const frames = pts.map(function (p, i) {
      const q = pts[Math.min(12, i + 1)]; const pr = pts[Math.max(0, i - 1)];
      const ang = Math.atan2(q[1] - pr[1], q[0] - pr[0]) * 180 / Math.PI;
      const t = i / 12; const sc = 1 + Math.sin(t * Math.PI) * 0.7;
      return { transform: 'translate(' + f1(p[0]) + 'px,' + f1(p[1]) + 'px) rotate(' + f1(ang) + 'deg) scale(' + sc.toFixed(2) + ')', opacity: i === 12 ? 0 : 1, offset: t };
    });
    A(s, frames, { duration: ms, easing: 'linear' });
    A(sh, pts.map(function (p, i) { const t = i / 12; return { transform: 'translate(' + f1(sx + (x - sx) * t) + 'px,' + f1(sy + (y - sy) * t) + 'px) scale(' + (0.3 + t * 0.9).toFixed(2) + ')', opacity: t < 0.15 || i === 12 ? 0 : 0.9, offset: t }; }), { duration: ms, easing: 'linear' });
    setTimeout(function () { s.remove(); sh.remove(); }, ms + 10);
  }
  function splash(L, x, y) {
    const g = svgEl('g', {}, L.el);
    for (let i = 0; i < 3; i++) {
      const ring = svgEl('circle', { cx: x, cy: y, r: '.5', fill: 'none', stroke: '#ffffff', 'stroke-width': '.7' }, g);
      A(ring, [{ r: 0.5, opacity: 1, strokeWidth: 0.9 }, { r: 9 + i * 2, opacity: 0, strokeWidth: 0.2 }], { duration: 650, delay: i * 120 });
    }
    // The column of water: three plumes that shoot up from the hole and fall back.
    [[-1.6, 7], [0, 11], [1.6, 8]].forEach(function (c, i) {
      const p = svgEl('ellipse', { cx: x + c[0], cy: y, rx: '1.1', ry: '1', fill: '#e8f6ff' }, g);
      A(p, [{ transform: 'translate(0,0) scale(1,.2)', opacity: 0.95 }, { transform: 'translate(0,' + (-c[1] / 2) + 'px) scale(1,' + (c[1] / 2) + ')', opacity: 0.95, offset: 0.45 }, { transform: 'translate(0,-1px) scale(.7,.4)', opacity: 0 }],
        { duration: 600, delay: i * 40, easing: 'cubic-bezier(.2,.7,.4,1)' });
      p.style.transformBox = 'fill-box'; p.style.transformOrigin = '50% 100%';
    });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2; const d = svgEl('circle', { cx: x, cy: y, r: '.7', fill: '#ffffff' }, g);
      A(d, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(' + f1(Math.cos(a) * 5) + 'px,' + f1(Math.sin(a) * 3 - 6) + 'px)', opacity: 1, offset: 0.5 }, { transform: 'translate(' + f1(Math.cos(a) * 7) + 'px,' + f1(Math.sin(a) * 3 + 1) + 'px)', opacity: 0 }], { duration: 600, easing: 'ease-out' });
    }
    setTimeout(function () { g.remove(); }, 1000);
  }
  let gradN = 0;
  function fireball(L, x, y, size, delay) {
    const id = 'ffxg' + (++gradN);
    const defs = svgEl('defs', {}, L.el);
    const rg = svgEl('radialGradient', { id: id }, defs);
    [['0', '#fffbe0'], ['.35', '#ffd65a'], ['.7', '#ff7a2f'], ['1', '#c4200f']].forEach(function (s) { svgEl('stop', { offset: s[0], 'stop-color': s[1] }, rg); });
    const g = svgEl('g', {}, L.el);
    const flash = svgEl('circle', { cx: x, cy: y, r: '1', fill: '#ffffff' }, g);
    A(flash, [{ r: 1, opacity: 1 }, { r: 9 * size, opacity: 0 }], { duration: 180, delay: delay });
    const ball = svgEl('circle', { cx: x, cy: y, r: '1', fill: 'url(#' + id + ')' }, g);
    A(ball, [{ r: 1, opacity: 1 }, { r: 8 * size, opacity: 1, offset: 0.25 }, { r: 8.6 * size, opacity: 0.9, offset: 0.6 }, { r: 9.4 * size, opacity: 0 }], { duration: 680, delay: delay, easing: 'cubic-bezier(.1,.8,.3,1)' });
    const wave = svgEl('circle', { cx: x, cy: y, r: '2', fill: 'none', stroke: '#fff3c4', 'stroke-width': '1.2' }, g);
    A(wave, [{ r: 2, opacity: 0.9, strokeWidth: 1.4 }, { r: 15 * size, opacity: 0, strokeWidth: 0.2 }], { duration: 480, delay: delay, easing: 'ease-out' });
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.3; const d = (6 + (i % 3) * 2.5) * size;
      const sp = svgEl('line', { x1: x, y1: y, x2: x + Math.cos(a) * 1.6, y2: y + Math.sin(a) * 1.6, stroke: i % 2 ? '#ffd65a' : '#ff7a2f', 'stroke-width': '.7', 'stroke-linecap': 'round' }, g);
      A(sp, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(' + f1(Math.cos(a) * d) + 'px,' + f1(Math.sin(a) * d + 2) + 'px)', opacity: 0 }], { duration: 560, delay: delay + 30, easing: 'cubic-bezier(.1,.7,.4,1)' });
    }
    for (let i = 0; i < 3; i++) {
      const sm = svgEl('circle', { cx: x + (i - 1) * 1.5, cy: y, r: '1.5', fill: '#3a3f47' }, g);
      A(sm, [{ transform: 'translate(0,0) scale(.5)', opacity: 0 }, { opacity: 0.7, offset: 0.3 }, { transform: 'translate(' + (i - 1) + 'px,-10px) scale(2.4)', opacity: 0 }], { duration: 800, delay: delay + 150 + i * 70, easing: 'ease-out' });
      sm.style.transformBox = 'fill-box'; sm.style.transformOrigin = 'center';
    }
    setTimeout(function () { g.remove(); defs.remove(); }, delay + 1000);
  }
  function shakeGrid(L, big) {
    const g = L.grid(); if (!g || !g.animate) return;
    const d = big ? 7 : 4;
    g.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + (-d) + 'px,' + (d / 2) + 'px)' }, { transform: 'translate(' + d + 'px,' + (-d / 2) + 'px)' }, { transform: 'translate(' + (-d / 2) + 'px,' + (d / 3) + 'px)' }, { transform: 'translate(' + (d / 3) + 'px,0)' }, { transform: 'translate(0,0)' }],
      { duration: big ? 480 : 340, easing: 'ease-out' });
  }
  function sinkShip(L, sunk, n) {
    if (!sunk || !sunk.hull) return;
    const W = n * 10;
    const xs = sunk.cells.map(function (k) { return cellXY(k, n); });
    const cx = xs.reduce(function (a, p) { return a + p[0]; }, 0) / xs.length; const cy = xs.reduce(function (a, p) { return a + p[1]; }, 0) / xs.length;
    const vert = sunk.cells.length > 1 && sunk.cells[1] - sunk.cells[0] === n;
    // The hull breaks in two at the middle: each half tips away and slides under.
    [0, 1].forEach(function (half) {
      const id = 'ffxk' + (++gradN);
      const cp = svgEl('clipPath', { id: id }, L.el);
      svgEl('rect', vert ? { x: 0, y: half ? cy : 0, width: W, height: half ? W - cy : cy } : { x: half ? cx : 0, y: 0, width: half ? W - cx : cx, height: W }, cp);
      const g = svgEl('g', { 'clip-path': 'url(#' + id + ')' }, L.el);
      const inner = svgEl('g', {}, g);
      svgEl('path', { d: sunk.hull, fill: '#5d6b78', stroke: '#1b2430', 'stroke-width': '.6' }, inner);
      inner.style.transformBox = 'view-box'; inner.style.transformOrigin = cx + 'px ' + cy + 'px';
      const s = half ? 1 : -1;
      A(inner, [{ transform: 'translate(0,0) rotate(0deg)', opacity: 1 }, { transform: 'translate(' + (vert ? 0 : s * 1.5) + 'px,' + (vert ? s * 1.5 : 0) + 'px) rotate(' + (s * 14) + 'deg)', opacity: 1, offset: 0.35 },
        { transform: 'translate(' + (vert ? 0 : s * 2.5) + 'px,' + (vert ? s * 2.5 + 3 : 4) + 'px) rotate(' + (s * 26) + 'deg) scale(.85)', opacity: 0 }], { duration: 950, delay: 120, easing: 'cubic-bezier(.45,0,.6,1)' });
      setTimeout(function () { g.remove(); cp.remove(); }, 1200);
    });
    sunk.cells.forEach(function (k, i) {
      const p = cellXY(k, n);
      for (let j = 0; j < 2; j++) {
        const b = svgEl('circle', { cx: p[0] + (j ? 1.6 : -1.4), cy: p[1] + 1, r: j ? '.8' : '1.1', fill: 'none', stroke: '#e8f6ff', 'stroke-width': '.4' }, L.el);
        A(b, [{ transform: 'translate(0,0)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'translate(' + (j ? -0.8 : 0.8) + 'px,-8px)', opacity: 0 }], { duration: 800, delay: 450 + i * 70 + j * 120, easing: 'ease-out' });
        setTimeout(function () { b.remove(); }, 1500 + i * 70);
      }
    });
  }

  /** One shot, start to finish. Resolves when the next one may start. */
  let shotsWaiting = 0;
  function shot(find, o) {
    shotsWaiting++;
    return step(function () {
      shotsWaiting--;
      if (!hasDoc) return 0;
      // Quick play never waits on the show: with one more shot waiting behind this one it plays fast, with three or
      // more it just lands (marker, sound, banner).
      const behind = shotsWaiting;
      const n = o.n; const xy = cellXY(o.k, n); const x = xy[0], y = xy[1];
      const impact = function () { try { if (o.onImpact) o.onImpact(); } catch (e) { /* */ } };
      const g0 = find && find(); const r0 = g0 && g0.isConnected ? g0.getBoundingClientRect() : null;
      const big = !!o.sunk;
      if (reduce() || behind >= 3) {
        // Still: the marker simply appears, with its sound, and a sinking says so in a still banner.
        impact();
        sfx(o.sunk ? 'sink' : o.result === 'hit' ? 'blast' : 'fleetSplash');
        if (o.banner) banner(r0, o.banner, 'sunk', 1300, o.bannerSub);
        else if (o.callout) banner(r0, o.callout, o.calloutKind || 'streak', 900);
        if (G.navigator && navigator.vibrate) navigator.vibrate(o.result === 'miss' ? 0 : big ? [40, 40, 80] : 40);
        return reduce() ? 450 : 200;
      }
      const L = layer(find, n);
      const fast = behind >= 1;
      const T0 = o.incoming ? (fast ? 120 : 260) : (fast ? 20 : 90); // incoming fire: the alarm first
      const FLY = fast ? 260 : 460;
      if (o.incoming) {
        sfx('alert');
        const W = n * 10;
        const red = svgEl('rect', { x: 0, y: 0, width: W, height: W, rx: 3, fill: '#ff2a1a' }, L.el);
        A(red, [{ opacity: 0 }, { opacity: 0.38, offset: 0.2 }, { opacity: 0.05, offset: 0.45 }, { opacity: 0.32, offset: 0.65 }, { opacity: 0 }], { duration: 700, easing: 'linear' });
        const rim = svgEl('rect', { x: 0, y: 0, width: W, height: W, rx: 3, fill: 'none', stroke: '#ff2a1a', 'stroke-width': '1.6' }, L.el);
        A(rim, [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0.3, offset: 0.5 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 900, easing: 'linear' });
      }
      const ret = reticle(L.el, x, y, o.incoming ? '#ff5a4a' : '#ffd65a');
      if (o.incoming) sfx('lock', { delay: 60 });
      setTimeout(function () { shell(L, x, y, !!o.incoming, FLY); sfx('whistle'); }, T0);
      setTimeout(function () {
        A(ret, [{ opacity: 1 }, { opacity: 0 }], { duration: 120 });
        impact();
        if (o.result === 'hit') {
          fireball(L, x, y, big ? 1.35 : 1, 0);
          sfx(big ? 'sink' : 'blast');
          shakeGrid(L, big);
          if (G.navigator && navigator.vibrate) navigator.vibrate(big ? [40, 40, 80] : 40);
          if (big) {
            sinkShip(L, o.sunk, n);
            o.sunk.cells.forEach(function (k, i) { if (k === o.k) return; const p = cellXY(k, n); fireball(L, p[0], p[1], 0.8, 90 + i * 80); });
          }
        } else {
          splash(L, x, y);
          sfx('fleetSplash');
        }
        const r = L.grid() && L.grid().getBoundingClientRect();
        if (o.banner) setTimeout(function () { banner(r, o.banner, 'sunk', 1100, o.bannerSub); }, 120);
        else if (o.callout) setTimeout(function () { banner(r, o.callout, o.calloutKind || 'streak', 800); }, 100);
      }, T0 + FLY);
      const total = T0 + FLY + (big ? (fast ? 700 : 1000) : (fast ? 300 : 640));
      setTimeout(L.done, total + 500);
      return total;
    });
  }

  /** "Battle stations!": the klaxon, a banner that slams in, every board's radar lights up. Tap to skip. */
  function stations(o) {
    o = o || {};
    return step(function () {
      if (!hasDoc) return 0;
      injectCSS();
      sfx('klaxon');
      if (G.navigator && navigator.vibrate) navigator.vibrate([60, 60, 60]);
      const stage = document.createElement('div'); stage.className = 'ffx-stage'; stage.setAttribute('role', 'status');
      const b = document.createElement('div'); b.className = 'ffx-ban'; b.textContent = o.title || 'Battle stations!';
      if (o.sub) { const s = document.createElement('small'); s.textContent = o.sub; b.appendChild(s); }
      stage.appendChild(b);
      const sk = document.createElement('div'); sk.className = 'ffx-skip'; sk.textContent = 'Tap to skip'; stage.appendChild(sk);
      document.body.appendChild(stage);
      const grids = (o.grids || function () { return [].slice.call(document.querySelectorAll('.fgrid:not(.mini), .grid-game-sea')); })();
      const layers = [];
      const ms = o.ms || 1500;
      if (!reduce()) {
        A(stage, [{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 0.55, offset: 0.4 }, { opacity: 1, offset: 0.6 }, { opacity: 0.7, offset: 0.85 }, { opacity: 0 }], { duration: ms, easing: 'linear' });
        A(b, [{ transform: 'scale(3) rotate(-4deg)', opacity: 0 }, { transform: 'scale(.94) rotate(1deg)', opacity: 1, offset: 0.16 }, { transform: 'scale(1) rotate(0)', opacity: 1, offset: 0.24 }, { transform: 'scale(1.04)', opacity: 1, offset: 0.85 }, { transform: 'scale(.9)', opacity: 0 }], { duration: ms, easing: 'ease-out' });
        grids.forEach(function (gr, i) {
          const vb = gr.viewBox && gr.viewBox.baseVal; const n = vb && vb.width ? Math.round(vb.width / 10) : 10;
          const L = layer(function () { return gr.isConnected ? gr : (o.grids ? o.grids()[i] : [].slice.call(document.querySelectorAll('.fgrid:not(.mini), .grid-game-sea'))[i]); }, n);
          layers.push(L);
          const W = n * 10;
          const glow = svgEl('rect', { x: -1, y: -1, width: W + 2, height: W + 2, rx: 3, fill: '#7dffb0', 'fill-opacity': '.12', stroke: '#7dffb0', 'stroke-width': '1.2' }, L.el);
          A(glow, [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0.4, offset: 0.5 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: ms, easing: 'linear' });
          const sw = svgEl('rect', { x: 0, y: 0, width: W, height: 3, fill: '#b8ffd4', opacity: '.6' }, L.el);
          A(sw, [{ transform: 'translate(0,0)', opacity: 0 }, { opacity: 0.8, offset: 0.1 }, { transform: 'translate(0,' + (W - 3) + 'px)', opacity: 0.8, offset: 0.7 }, { transform: 'translate(0,' + (W - 3) + 'px)', opacity: 0 }], { duration: ms, easing: 'ease-in-out' });
        });
      }
      return new Promise(function (res) {
        let done = false;
        const end = function () { if (done) return; done = true; stage.remove(); layers.forEach(function (L) { L.done(); }); res(); };
        stage.addEventListener('pointerdown', function (e) { e.preventDefault(); end(); });
        setTimeout(end, reduce() ? 1000 : ms);
      });
    });
  }

  /** The end: a win gets the horn and fireworks over the sea, a loss the low horn. About 2.4 s; a tap skips it. */
  function ending(find, o) {
    return step(function () {
      if (!hasDoc) return 0;
      const n = o.n || 10; const W = n * 10;
      sfx(o.win ? 'fleetHorn' : 'defeat');
      const g0 = find && find(); const r = g0 && g0.isConnected ? g0.getBoundingClientRect() : null;
      const ms = o.ms || 2400;
      const b = banner(r, o.title || (o.win ? 'Victory!' : 'Fleet lost'), o.win ? 'win' : 'lost', ms - 300, o.sub);
      if (reduce()) return 800;
      const L = layer(find, n);
      if (o.win) {
        const cols = ['#ffd65a', '#ff5a8a', '#7dffb0', '#8ab8ff', '#ff9a3c', '#ffffff'];
        for (let k = 0; k < 6; k++) {
          const cx = W * (0.2 + ((k * 37) % 60) / 100); const cy = W * (0.18 + ((k * 23) % 50) / 100); const delay = 150 + k * 300;
          setTimeout(function () { sfx('pop', { gap: 30 }); }, delay + 380);
          const rocket = svgEl('circle', { cx: cx, cy: W + 6, r: '.8', fill: '#fff3c4' }, L.el);
          A(rocket, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(0,' + (cy - W - 6) + 'px)', opacity: 1 }], { duration: 380, delay: delay, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'both' });
          A(rocket, [{ opacity: 1 }, { opacity: 0 }], { duration: 60, delay: delay + 380, fill: 'forwards' });
          // The burst: a white flash, then sparks with short trails that fall a little as they fade.
          const fl = svgEl('circle', { cx: cx, cy: cy, r: '1', fill: '#fffbe0', opacity: '0' }, L.el);
          A(fl, [{ r: 1, opacity: 1 }, { r: 7, opacity: 0 }], { duration: 260, delay: delay + 380, fill: 'forwards' });
          for (let i = 0; i < 22; i++) {
            const a = (i / 22) * Math.PI * 2; const d = 15 + (i % 3) * 4; const col = cols[(k + i) % cols.length];
            const p = svgEl('line', { x1: cx, y1: cy, x2: f1(cx - Math.cos(a) * 3), y2: f1(cy - Math.sin(a) * 3), stroke: col, 'stroke-width': '1.3', 'stroke-linecap': 'round', opacity: '0' }, L.el);
            A(p, [{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + f1(Math.cos(a) * d) + 'px,' + f1(Math.sin(a) * d + 5) + 'px)', opacity: 0 }], { duration: 1000, delay: delay + 380, easing: 'cubic-bezier(.1,.7,.4,1)', fill: 'forwards' });
          }
        }
      } else {
        for (let i = 0; i < 14; i++) {
          const bx = W * (0.1 + ((i * 41) % 80) / 100); const by = W * (0.4 + ((i * 29) % 55) / 100);
          const c = svgEl('circle', { cx: bx, cy: by, r: String(0.6 + (i % 3) * 0.4), fill: 'none', stroke: '#e8f6ff', 'stroke-width': '.4', opacity: '0' }, L.el);
          A(c, [{ transform: 'translate(0,0)', opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: 'translate(0,-14px)', opacity: 0 }], { duration: 1200, delay: i * 90, easing: 'ease-out' });
        }
      }
      return new Promise(function (res) {
        let done = false;
        const end = function () { if (done) return; done = true; L.done(); b.remove(); document.removeEventListener('pointerdown', end, true); res(); if (o.onEnd) o.onEnd(); };
        setTimeout(function () { document.addEventListener('pointerdown', end, true); }, 200);
        setTimeout(end, ms);
      });
    });
  }

  // ---------------------------------------------------------------- deploying: boats glide, drag to move
  const seen = {};
  function boatsOf(svg) {
    const out = {};
    [].forEach.call(svg.querySelectorAll('[data-boat]'), function (b) { out[b.getAttribute('data-boat')] = { el: b, x: Number(b.getAttribute('data-x')), y: Number(b.getAttribute('data-y')), v: b.getAttribute('data-v') === '1' }; });
    return out;
  }
  function slide(svg, key) {
    if (!svg) return;
    const now = boatsOf(svg); const was = seen[key];
    const rec = {}; Object.keys(now).forEach(function (k) { rec[k] = { x: now[k].x, y: now[k].y, v: now[k].v }; });
    seen[key] = rec;
    if (!was || reduce()) return;
    let moved = 0;
    Object.keys(now).forEach(function (name, i) {
      const a = was[name]; const b = now[name];
      if (!a || (a.x === b.x && a.y === b.y && a.v === b.v)) return;
      moved++;
      b.el.style.transformBox = 'fill-box'; b.el.style.transformOrigin = 'center';
      if (a.v !== b.v && Math.abs(a.x - b.x) < 30 && Math.abs(a.y - b.y) < 30) {
        b.el.animate([{ transform: 'rotate(' + (b.v ? -90 : 90) + 'deg) scale(.8)', opacity: 0.6 }, { transform: 'rotate(8deg) scale(1.05)', opacity: 1, offset: 0.7 }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.3,.7,.3,1)' });
      } else {
        b.el.animate([{ transform: 'translate(' + (a.x - b.x) + 'px,' + (a.y - b.y) + 'px)' + (a.v !== b.v ? ' scale(.7)' : '') }, { transform: 'none' }], { duration: 420, delay: i * 45, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' });
      }
    });
    if (moved > 1) sfx('whoosh', { gap: 200 });
    else if (moved) sfx('land', { gap: 60 });
  }

  let D = null; let dragEndAt = 0;
  function drag(opts) {
    if (!hasDoc) return;
    injectCSS();
    const cellAt = function (svg, n, cx, cy) {
      const cs = getComputedStyle(svg); const r = svg.getBoundingClientRect();
      const pl = parseFloat(cs.paddingLeft), pt = parseFloat(cs.paddingTop);
      const w = r.width - pl - parseFloat(cs.paddingRight); const s = w / (n * 10);
      return [(cx - r.left - pl) / s / 10, (cy - r.top - pt) / s / 10];
    };
    document.addEventListener('pointerdown', function (e) {
      const svg = e.target.closest && e.target.closest(opts.selector);
      if (!svg || e.button > 0 || e.isPrimary === false) return;
      const info = opts.info(svg); if (!info) return;
      const n = info.n; const c = cellAt(svg, n, e.clientX, e.clientY);
      const k = Math.floor(c[1]) * n + Math.floor(c[0]);
      const idx = info.ships.findIndex(function (s) { return s.cells.indexOf(k) >= 0; });
      if (idx < 0) return;
      const ship = info.ships[idx];
      D = { svg: svg, info: info, idx: idx, ship: ship, grab: ship.cells.indexOf(k), x: e.clientX, y: e.clientY, on: false, at: null, ok: false };
    }, true);
    document.addEventListener('pointermove', function (e) {
      if (!D) return;
      if (!D.on) {
        if (Math.hypot(e.clientX - D.x, e.clientY - D.y) < 7) return;
        D.on = true;
        D.boat = D.svg.querySelector('[data-boat="' + CSS_ESC(D.ship.name) + '"]');
        if (D.boat) D.boat.classList.add('ffx-dragging');
        D.L = layer(function () { return document.querySelector(opts.selector); }, D.info.n);
        D.ghost = svgEl('g', { class: 'ffx-ghost' }, D.L.el);
        const p = D.boat && D.boat.querySelector('path');
        svgEl('path', { d: p ? p.getAttribute('d') : '' }, D.ghost);
        D.ox = Number(D.boat ? D.boat.getAttribute('data-x') : 0); D.oy = Number(D.boat ? D.boat.getAttribute('data-y') : 0);
        sfx('tap', { gap: 40 });
      }
      e.preventDefault();
      const n = D.info.n; const svg = document.querySelector(opts.selector) || D.svg;
      const c = cellAt(svg, n, e.clientX, e.clientY);
      const col = Math.floor(c[0]) - (D.ship.v ? 0 : D.grab); const row = Math.floor(c[1]) - (D.ship.v ? D.grab : 0);
      const at = row * n + col;
      const fits = col >= 0 && row >= 0 && (D.ship.v ? row + D.ship.len <= n && col < n : col + D.ship.len <= n && row < n) && (function () {
        const taken = {}; D.info.ships.forEach(function (s, j) { if (j !== D.idx) s.cells.forEach(function (x) { taken[x] = true; }); });
        for (let i = 0; i < D.ship.len; i++) if (taken[D.ship.v ? at + i * n : at + i]) return false;
        return true;
      })();
      if (at !== D.at && fits) sfx('tap', { gap: 30 });
      D.at = at; D.ok = fits;
      const cl = Math.max(-1, Math.min(n, col)); const rw = Math.max(-1, Math.min(n, row));
      D.ghost.setAttribute('transform', 'translate(' + (cl * 10 - D.ox) + ',' + (rw * 10 - D.oy) + ')');
      D.ghost.setAttribute('class', 'ffx-ghost' + (fits ? '' : ' no'));
    }, { passive: false });
    const end = function () {
      if (!D) return;
      const d = D; D = null;
      if (!d.on) return;
      dragEndAt = Date.now();
      d.L.done();
      const n = d.info.n;
      if (d.ok && d.at !== d.ship.cells[0]) {
        // Put it down where it was dropped at once; the server's answer then draws it there for good.
        if (d.boat) { d.boat.setAttribute('transform', 'translate(' + ((d.at % n) * 10 - d.ox) + ',' + (Math.floor(d.at / n) * 10 - d.oy) + ')'); d.boat.classList.remove('ffx-dragging'); }
        const rec = seen[d.info.key]; if (rec && rec[d.ship.name]) { rec[d.ship.name].x = (d.at % n) * 10; rec[d.ship.name].y = Math.floor(d.at / n) * 10; rec[d.ship.name].x += d.ox - Math.floor(d.ox / 10) * 10; rec[d.ship.name].y += d.oy - Math.floor(d.oy / 10) * 10; }
        sfx('land', { gap: 40 });
        d.info.drop(d.idx, d.at);
      } else {
        if (d.boat) d.boat.classList.remove('ffx-dragging');
        if (!d.ok) sfx('nope', { gap: 100 });
      }
    };
    document.addEventListener('pointerup', end, true);
    document.addEventListener('pointercancel', end, true);
    // The click that ends a drag is not a tap on a square.
    document.addEventListener('click', function (e) { if (Date.now() - dragEndAt < 350 && e.target.closest && e.target.closest(opts.selector)) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  const CSS_ESC = function (s) { return String(s).replace(/["\\]/g, '\\$&'); };

  G.FleetFX = {
    config: function (o) { cfg = Object.assign({}, cfg, o || {}); injectCSS(); },
    peg: peg, sonar: sonar, aim: aim, blipDelay: blipDelay,
    lock: lock, shot: shot, stations: stations, ending: ending, callout: callout,
    step: step, idle: idle, clear: clear, slide: slide, drag: drag,
    get dragging() { return !!(D && D.on); },
  };
})();
