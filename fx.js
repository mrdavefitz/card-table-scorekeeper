/*
  Game-feel helpers, matching House Rules' public/fx.js (countUp, floater, pop, celebrate)
  plus strike(): the gold stroke drawn through a winning line on a board.
  No dependencies; a classic script that sets window.FX. Every motion helper does nothing under
  Reduce motion (numbers just show their end value).

  Sound (House Rules round 8, PR 116): sfx(name) plays a short Web Audio sound, no files. The same
  sounds and volumes as House Rules. On by default, soft; the Sound switch under Display saves the
  choice on this device. The first tap unlocks audio (iOS), and it is muted while the app is hidden.
  Reduce motion does not mute sound. callout(text) is House Rules' event stamp ("Three 5s!", "Gin!").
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
      '@media (prefers-reduced-motion: reduce) { .fx-strike line { animation: none; stroke-dashoffset: 0; } }',
      /* Event stamps, as House Rules' .shout.evt: green for good news, magenta for a big swing, coral for a bust. */
      '.fx-callout { position: fixed; left: 50%; top: 30%; z-index: 62; transform: translateX(-50%); max-width: 90vw; box-sizing: border-box; text-align: center; pointer-events: none; padding: 8px 24px; border-radius: 16px; background: #2f8f7b; color: #fff; font: 600 clamp(30px, 9vw, 48px)/1.15 var(--font-display, Inter), system-ui, sans-serif; overflow-wrap: anywhere; }',
      '.fx-callout small { display: block; font: 600 15px/1.3 var(--font-body, Inter), system-ui, sans-serif; opacity: .92; }',
      '.fx-callout.boom { background: #e255b4; }',
      '.fx-callout.bust { background: #e8735f; letter-spacing: .02em; }',
      '.fx-callout.long { width: max-content; font-size: clamp(22px, 6vw, 30px); }'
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

  /* ------------------------------------------------------------------ sound */
  // Short synthesized sounds, copied from House Rules' public/fx.js so both apps sound the same.
  // On by default at a soft volume; the choice is saved on this device. Every call is logged to
  // window.__sfx (the last 50) so tests can see what played.
  const SOUND_KEY = 'card-table-scorekeeper-sound';
  let actx = null; let master = null; let noiseBuf = null;
  const lastAt = {};
  function soundOn() { try { return localStorage.getItem(SOUND_KEY) !== 'off'; } catch (e) { return true; } }
  function setSound(on) {
    try { localStorage.setItem(SOUND_KEY, on ? 'on' : 'off'); } catch (e) { /* not remembered */ }
    if (on) { unlockAudio(); sfx('tap', { force: true }); }
  }
  function ctx() {
    if (actx) return actx;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    try {
      actx = new AC(); master = actx.createGain(); master.gain.value = 0.32; master.connect(actx.destination);
      const n = actx.sampleRate * 0.5; noiseBuf = actx.createBuffer(1, n, actx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { actx = null; }
    return actx;
  }
  /** iOS only lets audio start inside a tap: make (or resume) the context on the first one. */
  function unlockAudio() {
    if (!soundOn()) return;
    const c = ctx(); if (!c) return;
    if (c.state !== 'running' && c.state !== 'closed') c.resume().catch(function () {});
    // A silent blip inside the gesture unlocks iOS Safari for good.
    try { const b = c.createBuffer(1, 1, c.sampleRate); const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) { /* ignore */ }
  }
  addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
  addEventListener('keydown', unlockAudio, { capture: true, passive: true });
  document.addEventListener('visibilitychange', function () {
    if (!actx) return;
    if (document.hidden) actx.suspend().catch(function () {}); else if (soundOn()) actx.resume().catch(function () {});
  });
  // One tone: type, frequency (Hz, or [from, to] for a sweep), length (s), peak volume.
  function tone(c, at, o) {
    const osc = c.createOscillator(); const g = c.createGain();
    const dur = o.dur || 0.12; const vol = o.vol || 0.5; const attack = o.attack || 0.005;
    osc.type = o.type || 'sine'; const f0 = Array.isArray(o.f) ? o.f[0] : o.f; const f1 = Array.isArray(o.f) ? o.f[1] : o.f;
    osc.frequency.setValueAtTime(f0, at); if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(f1, at + dur);
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + attack); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    // o.lp: a low-pass filter (Hz) for a softer, brassier buzz (Hidden Fleet's klaxon and horns).
    if (o.lp) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = o.lp; osc.connect(fl); fl.connect(g); } else osc.connect(g);
    g.connect(master); osc.start(at); osc.stop(at + dur + 0.02);
  }
  // A burst of filtered noise (card snaps, dice, shuffles).
  function noise(c, at, o) {
    const s = c.createBufferSource(); s.buffer = noiseBuf; const fl = c.createBiquadFilter(); const g = c.createGain();
    const dur = o.dur || 0.06;
    fl.type = o.type || 'bandpass'; fl.frequency.value = o.freq || 2500; fl.Q.value = o.q || 1;
    g.gain.setValueAtTime(o.vol || 0.4, at); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    s.connect(fl); fl.connect(g); g.connect(master); s.start(at, Math.random() * 0.3); s.stop(at + dur + 0.02);
  }
  const SOUNDS = {
    tap: function (c, t) { tone(c, t, { f: 1400, type: 'sine', dur: 0.03, vol: 0.06 }); },
    flip: function (c, t) { noise(c, t, { dur: 0.05, vol: 0.35, freq: 3200, q: 0.8 }); },
    deal: function (c, t) { for (let k = 0; k < 5; k++) noise(c, t + k * 0.06, { dur: 0.04, vol: 0.28, freq: 2800 + k * 150, q: 0.9 }); },
    land: function (c, t) { noise(c, t, { dur: 0.07, vol: 0.4, freq: 900, q: 0.7 }); tone(c, t, { f: [180, 120], type: 'sine', dur: 0.08, vol: 0.18 }); },
    chip: function (c, t) { tone(c, t, { f: 2600, type: 'triangle', dur: 0.07, vol: 0.18 }); tone(c, t + 0.05, { f: 3300, type: 'triangle', dur: 0.09, vol: 0.14 }); },
    dice: function (c, t) { for (let k = 0; k < 6; k++) noise(c, t + k * 0.045 + (k % 2) * 0.012, { dur: 0.035, vol: 0.32, freq: 1800 + ((k * 431) % 1400), q: 2 }); },
    turn: function (c, t) { tone(c, t, { f: 784, type: 'sine', dur: 0.18, vol: 0.22 }); tone(c, t + 0.11, { f: 1175, type: 'sine', dur: 0.3, vol: 0.2 }); },
    win: function (c, t) { [523, 659, 784, 1047].forEach(function (f, k) { tone(c, t + k * 0.11, { f: f, type: 'triangle', dur: k === 3 ? 0.6 : 0.16, vol: 0.24 }); }); tone(c, t + 0.33, { f: 1319, type: 'sine', dur: 0.6, vol: 0.1 }); },
    lose: function (c, t) { tone(c, t, { f: 523, type: 'triangle', dur: 0.2, vol: 0.18 }); tone(c, t + 0.16, { f: 440, type: 'triangle', dur: 0.32, vol: 0.16 }); },
    boom: function (c, t) { tone(c, t, { f: [140, 50], type: 'sine', dur: 0.4, vol: 0.55 }); noise(c, t, { dur: 0.18, vol: 0.3, freq: 400, q: 0.5, type: 'lowpass' }); },
    error: function (c, t) { tone(c, t, { f: 196, type: 'square', dur: 0.12, vol: 0.07 }); tone(c, t + 0.13, { f: 175, type: 'square', dur: 0.14, vol: 0.07 }); },
    coin: function (c, t) { tone(c, t, { f: 988, type: 'square', dur: 0.08, vol: 0.06 }); tone(c, t + 0.07, { f: 1319, type: 'square', dur: 0.22, vol: 0.06 }); [2093, 2637, 3136].forEach(function (f, k) { tone(c, t + 0.12 + k * 0.06, { f: f, type: 'sine', dur: 0.15, vol: 0.06 }); }); },
    pop: function (c, t) { tone(c, t, { f: [500, 900], type: 'sine', dur: 0.08, vol: 0.14 }); },
    nope: function (c, t) { tone(c, t, { f: [330, 260], type: 'sine', dur: 0.1, vol: 0.16 }); tone(c, t + 0.09, { f: [260, 220], type: 'sine', dur: 0.12, vol: 0.12 }); },
    whoosh: function (c, t) { noise(c, t, { dur: 0.32, vol: 0.22, freq: 1200, q: 0.6 }); tone(c, t + 0.05, { f: [300, 900], type: 'sine', dur: 0.25, vol: 0.06 }); tone(c, t + 0.3, { f: 1319, type: 'triangle', dur: 0.25, vol: 0.12 }); },
    // Hidden Fleet (Dec 10): copied from House Rules' public/fx.js, each under 1.2 s (fleet-fx.js plays them).
    lock: function (c, t) { tone(c, t, { f: 1760, type: 'square', dur: 0.04, vol: 0.04 }); tone(c, t + 0.06, { f: 2349, type: 'square', dur: 0.06, vol: 0.04 }); },
    sonar: function (c, t) { tone(c, t, { f: 1318, type: 'sine', dur: 0.7, vol: 0.12, attack: 0.004 }); tone(c, t + 0.32, { f: 1318, type: 'sine', dur: 0.5, vol: 0.035 }); },
    whistle: function (c, t) { tone(c, t, { f: [1700, 560], type: 'sine', dur: 0.5, vol: 0.08, attack: 0.06 }); tone(c, t, { f: [1720, 570], type: 'sine', dur: 0.5, vol: 0.03, attack: 0.06 }); },
    fleetSplash: function (c, t) { noise(c, t, { dur: 0.38, vol: 0.45, freq: 1100, q: 0.5 }); tone(c, t, { f: [320, 110], type: 'sine', dur: 0.12, vol: 0.14 }); noise(c, t + 0.06, { dur: 0.3, vol: 0.12, freq: 5200, q: 0.6, type: 'highpass' }); },
    blast: function (c, t) { noise(c, t, { dur: 0.1, vol: 0.4, freq: 2400, q: 0.7 }); tone(c, t, { f: [130, 36], type: 'sine', dur: 0.75, vol: 0.62 }); noise(c, t, { dur: 0.7, vol: 0.55, freq: 520, q: 0.4, type: 'lowpass' }); },
    sink: function (c, t) {
      tone(c, t, { f: [95, 28], type: 'sine', dur: 1, vol: 0.65 }); noise(c, t, { dur: 0.9, vol: 0.5, freq: 300, q: 0.4, type: 'lowpass' });
      tone(c, t + 0.25, { f: [190, 105], type: 'sawtooth', dur: 0.5, vol: 0.05, lp: 700 });
      for (let k = 0; k < 6; k++) tone(c, t + 0.55 + k * 0.09, { f: [260 + k * 50, 620 + k * 70], type: 'sine', dur: 0.05, vol: 0.07 });
    },
    klaxon: function (c, t) { for (let k = 0; k < 3; k++) { tone(c, t + k * 0.34, { f: [300, 540], type: 'sawtooth', dur: 0.28, vol: 0.09, attack: 0.02, lp: 1500 }); tone(c, t + k * 0.34, { f: [302, 545], type: 'square', dur: 0.28, vol: 0.03, attack: 0.02, lp: 1200 }); } },
    alert: function (c, t) { tone(c, t, { f: 988, type: 'square', dur: 0.09, vol: 0.05, lp: 2500 }); tone(c, t + 0.12, { f: 740, type: 'square', dur: 0.11, vol: 0.05, lp: 2500 }); },
    fleetHorn: function (c, t) { [[392, 0, 0.14], [523, 0.15, 0.14], [659, 0.3, 0.14], [784, 0.45, 0.6]].forEach(function (n) { tone(c, t + n[1], { f: n[0], type: 'sawtooth', dur: n[2], vol: 0.1, attack: 0.02, lp: 1800 }); tone(c, t + n[1], { f: n[0] / 2, type: 'triangle', dur: n[2], vol: 0.08, attack: 0.02 }); }); },
    defeat: function (c, t) { [[392, 0, 0.26], [349, 0.26, 0.26], [294, 0.52, 0.6]].forEach(function (n) { tone(c, t + n[1], { f: n[0], type: 'sawtooth', dur: n[2], vol: 0.08, attack: 0.03, lp: 900 }); }); tone(c, t + 0.52, { f: 147, type: 'triangle', dur: 0.6, vol: 0.08 }); },
    // Game intros (hype.js): each kind of game has its own short sting, then a tick per count and a "Go!" hit.
    // The same as House Rules' public/fx.js.
    hypeBattle: function (c, t) { [0, 1, 2].forEach(function (k) { tone(c, t + k * 0.42, { f: [440, 660], type: 'sawtooth', dur: 0.2, vol: 0.06 }); tone(c, t + k * 0.42 + 0.2, { f: [660, 440], type: 'sawtooth', dur: 0.2, vol: 0.06 }); }); tone(c, t, { f: [110, 55], type: 'sine', dur: 0.45, vol: 0.4 }); },
    hypeCards: function (c, t) { for (let k = 0; k < 12; k++) noise(c, t + 0.05 + k * 0.03, { dur: 0.028, vol: 0.16 + k * 0.008, freq: 2400 + k * 160, q: 1 }); tone(c, t + 0.45, { f: 784, type: 'triangle', dur: 0.16, vol: 0.14 }); tone(c, t + 0.55, { f: 1175, type: 'triangle', dur: 0.3, vol: 0.14 }); },
    hypeDice: function (c, t) { for (let k = 0; k < 9; k++) noise(c, t + 0.1 + k * 0.05 + (k % 3) * 0.01, { dur: 0.035, vol: 0.26, freq: 1500 + ((k * 397) % 1600), q: 2 }); noise(c, t + 0.6, { dur: 0.08, vol: 0.35, freq: 700, q: 0.7 }); tone(c, t + 0.6, { f: [160, 90], type: 'sine', dur: 0.12, vol: 0.2 }); },
    hypeWords: function (c, t) { for (let k = 0; k < 8; k++) tone(c, t + 0.2 + k * 0.045, { f: 900 + ((k * 263) % 900), type: 'square', dur: 0.03, vol: 0.035 }); [0, 4, 7, 12].forEach(function (s, k) { tone(c, t + 0.6 + k * 0.05, { f: 659.25 * Math.pow(2, s / 12), type: 'triangle', dur: k === 3 ? 0.35 : 0.1, vol: 0.14 }); }); },
    hypeRace: function (c, t) { tone(c, t, { f: [70, 210], type: 'sawtooth', dur: 0.55, vol: 0.07, attack: 0.08 }); tone(c, t + 0.5, { f: [120, 260], type: 'sawtooth', dur: 0.4, vol: 0.06, attack: 0.05 }); },
    hypeParty: function (c, t) { for (let k = 0; k < 12; k++) noise(c, t + k * 0.055, { dur: 0.045, vol: 0.07 + k * 0.014, freq: 1600, q: 0.8 }); noise(c, t + 0.68, { dur: 0.5, vol: 0.12, freq: 6500, q: 0.5, type: 'highpass' }); tone(c, t + 0.68, { f: [130, 70], type: 'sine', dur: 0.3, vol: 0.35 }); },
    hypeSolo: function (c, t) { [523, 659, 784, 1047, 1319].forEach(function (f, k) { tone(c, t + 0.1 + k * 0.07, { f: f, type: 'sine', dur: 0.3, vol: 0.09 }); }); noise(c, t + 0.1, { dur: 0.45, vol: 0.04, freq: 7000, q: 0.6, type: 'highpass' }); },
    hypeTick: function (c, t) { tone(c, t, { f: 660, type: 'square', dur: 0.09, vol: 0.06 }); },
    hypeGo: function (c, t) { tone(c, t, { f: 1320, type: 'square', dur: 0.22, vol: 0.06 }); [523, 659, 784].forEach(function (f) { tone(c, t + 0.02, { f: f, type: 'triangle', dur: 0.4, vol: 0.12 }); }); }
  };
  /**
   * Play a sound by name: tap, flip, deal, land, chip, dice, turn, win, lose, boom, error, coin, pop, nope, whoosh,
   * and Hidden Fleet's lock, sonar, whistle, fleetSplash, blast, sink, klaxon, alert, fleetHorn, defeat.
   * plus the game-intro stings hypeBattle, hypeCards, hypeDice, hypeWords, hypeRace, hypeParty, hypeSolo, hypeTick, hypeGo.
   * gap: the least time (ms) between two of the same sound (default 70). delay: ms to wait.
   */
  function sfx(name, opts) {
    const o = opts || {}; const gap = o.gap == null ? 70 : o.gap;
    const now = performance.now();
    if (!SOUNDS[name] || (!o.force && now - (lastAt[name] || 0) < gap)) return false;
    lastAt[name] = now;
    const on = soundOn() && !document.hidden;
    const log = (window.__sfx = window.__sfx || []); log.push({ name: name, at: Math.round(now), played: on }); if (log.length > 50) log.shift();
    if (!on) return false;
    const c = ctx();
    if (!c) return false;
    if (c.state !== 'running') { c.resume().catch(function () {}); if (c.state !== 'running') return false; }
    try { SOUNDS[name](c, c.currentTime + 0.01 + (o.delay || 0) / 1000); } catch (e) { return false; }
    return true;
  }
  // A soft tick on taps, as in House Rules (buttons and anything tappable).
  addEventListener('pointerdown', function (e) {
    if (e.target && e.target.closest && e.target.closest('button, [role="button"], a[href]')) sfx('tap', { gap: 40 });
  }, { capture: true, passive: true });

  /**
   * An event stamp across the screen, as House Rules' game event stamps: "Three 5s!", "Gin!", "Bust!".
   * kind: 'combo' (good news, green, coin), 'boom' (a big swing, magenta, boom), 'bust' (bad news, coral, error).
   * sub: an optional small line under it (whose it is). Under Reduce motion it shows still; the sound still plays.
   */
  function callout(text, opts) {
    const o = opts || {}; const kind = o.kind || 'combo';
    if (o.sound !== false) sfx(kind === 'bust' ? 'error' : kind === 'boom' ? 'boom' : 'coin', { delay: o.delay || 0, force: true });
    setTimeout(function () {
      document.querySelectorAll('.fx-callout').forEach(function (old) { old.remove(); });
      const b = document.createElement('div');
      b.className = 'fx-callout ' + (kind === 'combo' ? '' : kind) + (text.length > 12 ? ' long' : '');
      b.setAttribute('role', 'status');
      b.textContent = text;
      if (o.sub) { const s = document.createElement('small'); s.textContent = o.sub; b.appendChild(s); }
      document.body.appendChild(b);
      const stay = text.length > 12 ? 1900 : 1300;
      if (!reduceMotion()) {
        b.animate([
          { transform: 'translateX(-50%) scale(.4)', opacity: 0 },
          { transform: 'translateX(-50%) scale(1.12)', opacity: 1, offset: 0.18 },
          { transform: 'translateX(-50%) scale(1)', opacity: 1, offset: 0.3 },
          { transform: 'translateX(-50%) scale(1)', opacity: 1, offset: 0.85 },
          { transform: 'translateX(-50%) scale(.96)', opacity: 0 }
        ], { duration: stay, easing: 'ease-out', fill: 'forwards' });
      }
      setTimeout(function () { b.remove(); }, stay);
    }, o.delay || 0);
  }

  window.FX = { reduceMotion: reduceMotion, countUp: countUp, floater: floater, pop: pop, celebrate: celebrate, strike: strike,
    sfx: sfx, soundOn: soundOn, setSound: setSound, unlockAudio: unlockAudio, callout: callout };
})();
