/*
  Game-feel helpers, matching House Rules' public/fx.js (countUp, floater, pop, celebrate)
  plus strike(): the gold stroke drawn through a winning line on a board.
  No dependencies; a classic script that sets window.FX. Every helper does nothing under
  Reduce motion (numbers just show their end value).
*/
(function () {
  'use strict';
  const reduceMotion = function () { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  const ease = 'cubic-bezier(.2,.8,.25,1)';

  if (!document.getElementById('sk-fx-css')) {
    const st = document.createElement('style');
    st.id = 'sk-fx-css';
    st.textContent = [
      '.fx-float { position: fixed; z-index: 60; pointer-events: none; font: 800 22px/1 var(--font-display, Inter), system-ui, sans-serif; color: #e9b949; text-shadow: 0 1px 0 #0006; white-space: nowrap; font-variant-numeric: tabular-nums; }',
      '.fx-float.minus { color: #e8735f; }',
      '.fx-float.big { font-size: 34px; }',
      '.fx-float.bust { color: #e8735f; font-size: 30px; letter-spacing: .04em; }',
      '.fx-counting { color: #e9b949; }',
      '.fx-spark { position: fixed; z-index: 61; width: 10px; height: 10px; border-radius: 2px; background: #ffd27a; pointer-events: none; transform: rotate(45deg); }',
      '.confetti-burst { position: fixed; inset: 0; pointer-events: none; z-index: 59; overflow: hidden; }',
      '.confetti-burst i { position: absolute; width: 9px; height: 13px; border-radius: 2px; }',
      '.fx-strike-host { position: relative; }',
      '.fx-strike { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 4; overflow: visible; }',
      '.fx-strike line { stroke: #e9b949; stroke-width: 8; stroke-linecap: round; stroke-dasharray: var(--len); stroke-dashoffset: var(--len); filter: drop-shadow(0 1px 1px #0008); animation: fx-strike .5s cubic-bezier(.3,.7,.3,1) var(--delay, 0ms) forwards; }',
      '@keyframes fx-strike { to { stroke-dashoffset: 0; } }',
      '@media (prefers-reduced-motion: reduce) { .fx-strike line { animation: none; stroke-dashoffset: 0; } }'
    ].join('\n');
    document.head.appendChild(st);
  }

  /** Count the first number in an element's text from `from` up (or down) to its current value. */
  function countUp(el, from, ms) {
    if (!el || reduceMotion()) return;
    const txt = el.textContent; const m = /(-?[\d,]+)/.exec(txt);
    if (!m) return;
    const to = Number(m[1].replace(/,/g, ''));
    if (!Number.isFinite(from) || !Number.isFinite(to) || from === to) return;
    const pre = txt.slice(0, m.index); const post = txt.slice(m.index + m[1].length);
    const comma = m[1].indexOf(',') >= 0 || Math.abs(to) >= 10000;
    const fmt = function (n) { return comma ? n.toLocaleString('en-US') : String(n); };
    const duration = ms || 650; const t0 = performance.now();
    el.classList.add('fx-counting');
    const step = function (now) {
      if (!el.isConnected) return;
      const p = Math.min(1, (now - t0) / duration); const k = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(Math.round(from + (to - from) * k)) + post;
      if (p < 1) requestAnimationFrame(step); else { el.textContent = txt; el.classList.remove('fx-counting'); }
    };
    requestAnimationFrame(step);
  }

  /** A "+N" (or any short text) that floats up from an element and fades. */
  function floater(anchor, text, kind) {
    if (!anchor || reduceMotion()) return;
    const r = anchor.getBoundingClientRect(); if (!r.width) return;
    const f = document.createElement('div');
    f.className = 'fx-float ' + (kind || ''); f.textContent = text; f.setAttribute('aria-hidden', 'true');
    f.style.left = (r.left + r.width / 2) + 'px'; f.style.top = r.top + 'px';
    document.body.appendChild(f);
    const done = function () { f.remove(); };
    f.animate([
      { transform: 'translate(-50%, 6px) scale(.6)', opacity: 0 },
      { transform: 'translate(-50%, -10px) scale(1.15)', opacity: 1, offset: 0.25 },
      { transform: 'translate(-50%, -34px) scale(1)', opacity: 1, offset: 0.7 },
      { transform: 'translate(-50%, -48px) scale(.95)', opacity: 0 }
    ], { duration: 1300, easing: 'ease-out', fill: 'forwards' }).finished.then(done, done);
  }

  /** A quick scale pop on an element. */
  function pop(el, scale) {
    if (!el || reduceMotion()) return;
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(' + (scale || 1.25) + ')' }, { transform: 'scale(1)' }], { duration: 360, easing: ease });
  }

  /** The winner's celebration: two bursts of confetti from the sides and a ring of sparks around `anchor`. */
  function celebrate(anchor) {
    if (reduceMotion()) return;
    const box = document.createElement('div'); box.className = 'confetti-burst'; box.setAttribute('aria-hidden', 'true');
    const cols = ['#f2cf6b', '#e255b4', '#86c9bb', '#9dbbe8', '#ffd27a', '#bfb0e3'];
    const W = innerWidth; const H = innerHeight;
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i'); const left = i % 2 === 0;
      p.style.background = cols[i % cols.length];
      if (i % 3 === 0) p.style.borderRadius = '50%';
      p.style.left = left ? '-6px' : (W - 4) + 'px'; p.style.top = (H * 0.62) + 'px';
      box.appendChild(p);
      const vx = (left ? 1 : -1) * (W * (0.25 + ((i * 37) % 50) / 100));
      const peak = -H * (0.35 + ((i * 53) % 30) / 100);
      p.animate([
        { transform: 'translate(0,0) rotate(0)', opacity: 1 },
        { transform: 'translate(' + (vx * 0.6) + 'px, ' + peak + 'px) rotate(' + ((i * 47) % 360) + 'deg)', opacity: 1, offset: 0.4 },
        { transform: 'translate(' + vx + 'px, ' + (H * 0.25) + 'px) rotate(' + ((i * 97) % 720) + 'deg)', opacity: 0 }
      ], { duration: 1900 + (i % 7) * 110, delay: (i % 10) * 35, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
    }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 3000);
    if (!anchor) return;
    const r = anchor.getBoundingClientRect();
    for (let k = 0; k < 12; k++) {
      const s = document.createElement('div'); s.className = 'fx-spark'; s.setAttribute('aria-hidden', 'true');
      s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px';
      document.body.appendChild(s);
      const a = (k / 12) * Math.PI * 2; const d = Math.max(r.width, 80) * 0.85;
      const gone = function () { s.remove(); };
      s.animate([
        { transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 },
        { transform: 'translate(calc(-50% + ' + (Math.cos(a) * d) + 'px), calc(-50% + ' + (Math.sin(a) * d) + 'px)) scale(1)', opacity: 0 }
      ], { duration: 700, delay: 250, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }).finished.then(gone, gone);
    }
  }

  /**
   * A gold stroke drawn through a winning line (Tic-Tac-Toe, Four in a Row, Four Winds), as in House Rules.
   * `host` is the board; `cells` are the winning pieces or squares. The stroke joins the two farthest apart.
   * Under Reduce motion it is drawn at once.
   */
  function strike(host, cells, delayMs) {
    if (!host || !cells || cells.length < 2) return;
    const h = host.getBoundingClientRect(); if (!h.width) return;
    const pts = cells.map(function (c) { const r = c.getBoundingClientRect(); return [r.left + r.width / 2 - h.left, r.top + r.height / 2 - h.top]; });
    let best = [pts[0], pts[1]]; let far = -1;
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d > far) { far = d; best = [pts[i], pts[j]]; }
    }
    host.querySelectorAll(':scope > .fx-strike').forEach(function (old) { old.remove(); });
    if (getComputedStyle(host).position === 'static') host.classList.add('fx-strike-host');
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'fx-strike'); svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', '0 0 ' + h.width + ' ' + h.height);
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', best[0][0]); line.setAttribute('y1', best[0][1]); line.setAttribute('x2', best[1][0]); line.setAttribute('y2', best[1][1]);
    line.style.setProperty('--len', String(Math.ceil(far) + 1));
    line.style.setProperty('--delay', (delayMs || 0) + 'ms');
    svg.appendChild(line);
    host.appendChild(svg);
  }

  window.FX = { reduceMotion: reduceMotion, countUp: countUp, floater: floater, pop: pop, celebrate: celebrate, strike: strike };
})();
