/*
 * Talk to type (Dave, 2026-12-24: some kids can't type well, can't spell, or won't add detail unless they can say it).
 * A mic on every box people write in. Tap it, talk, and the words land in the box as they are said.
 *
 * This one file is shared, word for word, by House Rules (public/voice-type.js) and
 * Card Table Scorekeeper (voice-type.js). Change it in one, copy it to the other.
 *
 *   VoiceType.wrap(fieldHTML, id, { small })   the field with its mic (small: the icon alone, for one-line boxes)
 *   VoiceType.btn(id, { small })               just the mic, for a row that lays itself out
 *   VoiceType.stop()                           stop listening, keep what was said
 *
 * The field is found by id each time words arrive, so a redraw while someone talks loses nothing. Words are written
 * with an ordinary "input" event: whatever the app does when somebody types, it does here too.
 *
 * Two ways to listen:
 *   "live"      the browser's own speech recognition (Chrome, Edge, Samsung Internet, Safari on a Mac).
 *   "keyboard"  iPhone and iPad, and touch devices whose browser has none. WebKit says recognition is not available
 *               to apps on the Home Screen (bug 225298), and on iOS 27 it goes deaf after the first go (bug 321436).
 *               The keyboard's own mic key works in any box, so the tap opens the keyboard and points at that key.
 * On a computer whose browser has no recognition the mics are hidden.
 */
(function () {
  const Rec = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition || null;
  const UA = navigator.userAgent;
  const APPLE_TOUCH = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const ANDROID = /Android/.test(UA);
  const TOUCH = APPLE_TOUCH || ANDROID || matchMedia('(hover: none) and (pointer: coarse)').matches;
  let mode = Rec && !APPLE_TOUCH ? 'live' : TOUCH ? 'keyboard' : 'off';
  const LONGEST = 120000; // one go, in ms: a mic nobody turned off stops by itself
  const DEAF = 15000; // listening this long with no word and no ending: this browser is not really listening

  const MIC = '<svg class="vt-mic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const BARS = '<span class="vt-bars" aria-hidden="true"><i></i><i></i><i></i></span>';
  const CSS = `
.vt-w { position: relative; display: block; min-width: 0; }
.vt-w > textarea { padding-bottom: 56px !important; min-height: 112px !important; resize: none !important; scroll-padding-bottom: 56px; }
.search > .vt-w { flex: 1; }
.vt-w > input { width: 100%; padding-right: 48px !important; box-sizing: border-box; }
button.vt { position: absolute; right: 8px; bottom: 8px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: auto; min-width: 44px; height: 44px; min-height: 44px; margin: 0; padding: 0 16px;
  border: 0; border-radius: 12px; background: color-mix(in srgb, var(--text, var(--text-primary, #17181a)) 14%, var(--panel, var(--surface, #fff))); color: var(--text, var(--text-primary, #17181a)); box-shadow: none; font: 600 15px/1 Inter, system-ui, sans-serif; cursor: pointer;
  touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1); }
button.vt:active { transform: scale(.97); }
button.vt:focus-visible { outline: 2px solid #c2257f; outline-offset: 2px; }
button.vt.vt-s { right: 0; bottom: auto; top: 50%; margin-top: -22px; width: 44px; padding: 0; background: none; }
.field button.vt.vt-s { right: -8px; }
button.vt.vt-row { position: static; margin: 0; flex: none; }
button.vt .vt-mic { flex: none; }
button.vt span { color: inherit; font: inherit; margin: 0; }
button.vt .vt-bars { display: none; }
button.vt.vt-on, button.vt.vt-s.vt-on { background: #c2257f; color: #fff; }
button.vt.vt-on .vt-mic { display: none; }
button.vt.vt-on .vt-bars { display: inline-flex; }
.vt-bars { align-items: center; gap: 3px; height: 20px; }
.vt-bars i { width: 4px; height: 16px; border-radius: 2px; background: currentColor; transform: scaleY(.4); animation: vt-talk 700ms ease-in-out infinite alternate; }
.vt-bars i:nth-child(2) { animation-delay: -350ms; }
.vt-bars i:nth-child(3) { animation-delay: -150ms; }
@keyframes vt-talk { to { transform: scaleY(1); } }
html[data-vt="off"] button.vt { display: none; }
html[data-vt="off"] .vt-w > textarea { padding-bottom: 16px !important; min-height: 72px !important; }
html[data-vt="off"] .vt-w > input { padding-right: 8px !important; }
.vt-tip { position: fixed; z-index: 2147482000; left: 16px; right: 16px; max-width: 400px; margin: 0 auto; box-sizing: border-box; display: flex; align-items: center; gap: 16px; padding: 16px; border-radius: 16px;
  background: #17181a; color: #fff; font: 600 16px/1.3 Inter, system-ui, sans-serif; pointer-events: none; }
.vt-tip small { display: block; margin-top: 4px; font-weight: 400; font-size: 13px; color: #c9cbd0; }
.vt-tip .vt-mic { flex: none; width: 32px; height: 32px; animation: vt-nudge 700ms ease-in-out 6 alternate; }
@keyframes vt-nudge { to { transform: translateY(4px); } }
@media (prefers-reduced-motion: reduce) { button.vt { transition: none; } .vt-bars i, .vt-tip .vt-mic { animation: none; } .vt-bars i { transform: scaleY(.8); } }
`;
  function dress() {
    if (!document.getElementById('vt-css')) { const s = document.createElement('style'); s.id = 'vt-css'; s.textContent = CSS; document.head.appendChild(s); }
    document.documentElement.dataset.vt = mode;
  }

  const btn = (id, o = {}) => `<button type="button" class="vt${o.small ? ' vt-s' : ''}${o.row ? ' vt-row' : ''}${S && S.id === id ? ' vt-on' : ''}" data-talk="${id}" aria-pressed="${!!S && S.id === id}" aria-label="Talk instead of typing">${MIC}${BARS}${o.small ? '' : `<span class="vt-l">${S && S.id === id ? 'Done' : 'Talk'}</span>`}</button>`;
  const wrap = (html, id, o = {}) => `<span class="vt-w">${html}${btn(id, o)}</span>`;
  const field = (id) => { const all = document.querySelectorAll(`[id="${id}"]`); return all[all.length - 1] || null; };

  // ---------------------------------------------------------------- the little note by the box
  let tip = null; let tipT = 0; let tipFor = null;
  function hideTip() { clearTimeout(tipT); clearInterval(hideTip.t); tip?.remove(); tip = null; tipFor = null; }
  function placeTip() {
    const el = tipFor && field(tipFor); if (!tip) return;
    if (!el) { hideTip(); return; }
    const r = el.getBoundingClientRect(); const v = globalThis.visualViewport; const h = tip.offsetHeight;
    const top = v ? v.offsetTop : 0; const bottom = top + (v ? v.height : innerHeight);
    const above = r.top - h - 8; // over the box, else under it, else at the top of what can be seen
    tip.style.top = `${Math.round(above >= top + 8 ? above : r.bottom + 8 + h <= bottom ? r.bottom + 8 : top + 8)}px`;
  }
  function say(id, words, small, ms) {
    hideTip(); tipFor = id;
    tip = document.createElement('div'); tip.className = 'vt-tip'; tip.setAttribute('role', 'status');
    tip.innerHTML = `${MIC}<span></span>`; const span = tip.lastChild; span.textContent = words;
    if (small) { const s = document.createElement('small'); s.textContent = small; span.appendChild(s); }
    document.body.appendChild(tip); placeTip();
    hideTip.t = setInterval(placeTip, 200); tipT = setTimeout(hideTip, ms);
  }

  /** Open the keyboard on the box and point at its own mic. Must run inside the tap, or iPhones keep the keyboard shut. */
  function useKeyboard(id, late) {
    const el = field(id); if (!el) return;
    el.focus({ preventScroll: false });
    try { el.setSelectionRange(el.value.length, el.value.length); } catch { /* not a text box */ }
    say(id, late ? 'Tap the box, then the mic on your keyboard' : 'Tap the mic on your keyboard, then talk', APPLE_TOUCH ? 'No mic there? A grown-up can turn it on: Settings › General › Keyboard › Enable Dictation' : '', 9000);
  }

  // ---------------------------------------------------------------- listening
  let S = null; // what is being said now: { id, rec, base, wrote, heard, got, asked, at, tick }
  function paint() {
    document.querySelectorAll('button.vt').forEach((b) => {
      const on = !!S && b.dataset.talk === S.id;
      if (b.classList.contains('vt-on') !== on) b.classList.toggle('vt-on', on);
      if (b.getAttribute('aria-pressed') !== String(on)) { b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? 'Done talking' : 'Talk instead of typing'); }
      const l = b.querySelector('.vt-l'); const t = on ? 'Done' : 'Talk'; if (l && l.textContent !== t) l.textContent = t;
    });
  }
  function stop() {
    if (!S) return;
    const s = S; S = null; clearInterval(s.tick);
    const r = s.rec; if (r) { r.onresult = r.onend = r.onerror = r.onstart = null; try { r.abort(); } catch { /* already over */ } }
    paint();
  }
  /** Put what was said after what was there. A search box holds one thing, so there it takes the place of the old words. */
  function write(said) {
    const el = field(S.id); const search = el.type === 'search';
    let words = String(said).replace(/\s+/g, ' ').trim(); if (!words) return;
    if (search) words = words.replace(/[.?!]+$/, '');
    const before = search ? '' : S.base;
    if (!search && (!before.trim() || /[.?!]\s*$/.test(before))) words = words[0].toUpperCase() + words.slice(1);
    let text = before + (before && !/\s$/.test(before) && !/^[.,?!]/.test(words) ? ' ' : '') + words;
    const max = el.maxLength; const full = max > 0 && text.length > max;
    if (full) { text = text.slice(0, max); if (/\s/.test(text.slice(before.length).trim())) text = text.replace(/\s+\S*$/, ''); }
    el.value = text; S.wrote = el.value;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    if (el.tagName === 'TEXTAREA') el.scrollTop = el.scrollHeight;
    if (full && S) { const { id } = S; stop(); say(id, "That's all that fits", '', 4000); }
  }
  /** Still the same box, holding what we last put there? If someone typed, sent or closed it, they are done talking. */
  function mine() { const el = S && field(S.id); return !!el && el.value === S.wrote; }

  function listen() {
    const s = S; let r;
    try { r = new Rec(); } catch { giveUp(); return; }
    s.rec = r; s.got = false; s.at = Date.now(); s.on = false;
    r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 1;
    r.continuous = !ANDROID; // Android repeats itself in continuous mode, so there it is one phrase after another
    r.onstart = () => { s.on = true; s.at = Date.now(); };
    r.onresult = (e) => {
      if (S !== s) return;
      if (!mine()) { stop(); return; }
      const parts = Array.from(e.results, (x) => x[0]?.transcript || '');
      // Android can send each longer guess as a new result, so the last one holds the whole phrase.
      const said = ANDROID ? parts.filter((p) => p.trim()).pop() || '' : parts.join(' ');
      if (!said.trim()) return;
      s.got = s.heard = true; s.at = Date.now(); write(said);
    };
    r.onerror = (e) => {
      if (S !== s) return;
      if (e.error === 'not-allowed') { const { id } = s; stop(); say(id, 'The mic is blocked for this app', 'A grown-up can allow it in the browser\'s site settings.', 8000); }
      else if (e.error === 'audio-capture') { const { id } = s; stop(); say(id, "I can't find a mic on this device", '', 6000); }
      else if (e.error === 'network' && navigator.onLine !== false && !s.heard) giveUp();
      else if (e.error === 'network') { const { id } = s; stop(); say(id, 'The connection dropped. Tap the mic to go on', '', 6000); }
      else if (e.error === 'service-not-allowed' || e.error === 'language-not-supported') giveUp();
      // 'no-speech' and 'aborted' are followed by onend
    };
    r.onend = () => {
      if (S !== s) return;
      if (s.got && mine()) { s.base = s.wrote; s.rec = null; setTimeout(() => { if (S === s) listen(); }, 150); return; } // a pause for breath
      const { id, heard } = s; stop();
      if (!heard) say(id, "I didn't hear anything. Tap the mic and try again", '', 5000);
    };
    try { r.start(); } catch { giveUp(); }
  }
  /** This browser says it can listen but can't. Use the keyboard's mic until the app is opened again. */
  function giveUp() {
    const id = S?.id; stop();
    mode = TOUCH ? 'keyboard' : mode; dress();
    if (!id) return;
    if (TOUCH) useKeyboard(id, true); else say(id, "This browser can't listen right now", 'Try again, or open it in Chrome.', 6000);
  }
  function start(id) {
    const el = field(id); if (!el || el.disabled || el.readOnly) return;
    stop(); hideTip();
    try { globalThis.speechSynthesis?.cancel(); } catch { /* nothing being read out */ }
    if (mode === 'keyboard') { useKeyboard(id); return; }
    const t0 = Date.now();
    S = { id, base: el.value, wrote: el.value, heard: false };
    S.tick = setInterval(() => {
      if (!S) return;
      if (!mine() || Date.now() - t0 > LONGEST) { stop(); return; }
      if (S.on && !S.got && Date.now() - S.at > DEAF) { if (S.heard) stop(); else giveUp(); return; }
      paint(); // a redraw brought the button back as it was
    }, 250);
    paint(); listen();
  }

  // Before the app's own tap handling, so a mic inside a label, a sheet or a card never sets anything else off.
  document.addEventListener('pointerdown', (e) => { if (e.target.closest?.('button.vt')) e.preventDefault(); }, true); // the box keeps its keyboard
  document.addEventListener('mousedown', (e) => { if (e.target.closest?.('button.vt')) e.preventDefault(); }, true);
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('button.vt'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (S && S.id === b.dataset.talk) stop(); else start(b.dataset.talk);
  }, true);
  document.addEventListener('input', (e) => { if (tip && e.target.id === tipFor) hideTip(); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  if (document.head) dress(); else addEventListener('DOMContentLoaded', dress);
  globalThis.VoiceType = { wrap, btn, stop, get mode() { return mode; }, get listening() { return S ? S.id : null; } };
})();
