/*
  Solo puzzles for the scorekeeper's "Play on this phone": GENERATED from House Rules
  (public/solo-*.js and the Solo section of public/styles.css) by
  house-rules/scripts/scorekeeper-solo/build.mjs. Edit those, then rebuild.
*/
(function () {
'use strict';
if (!document.getElementById('sk-solo-css')) { const st = document.createElement('style'); st.id = 'sk-solo-css'; st.textContent = ".sk-solo{--felt:#1f5a40;--felt-ink:#f4f4f1;--felt-muted:#cfe3d6;--panel:#1c1d1f;--panel-2:#26272a;--text:#ecedee;--muted:#9b9ea4;--line:#2a2b2e;--ok:#86c9bb;--caution:#f0a15b;--fault:#e8735f;--gold:#e9b949;--on-accent:#17181a;--mono:ui-monospace,\"SF Mono\",Menlo,Consolas,monospace;--ease:cubic-bezier(0.23,1,0.32,1);--seat-1:#9dbbe8;--seat-2:#f2cf6b;--seat-3:#86c9bb;--seat-4:#bfb0e3;--seat-6:#b5cf9a;background:var(--felt);display:flex;flex:1;min-height:min(78vh,640px);border-radius:16px;overflow:hidden;font-family:-apple-system,\"Segoe UI\",Inter,Roboto,sans-serif}\n.sk-solo .mono{font-family:var(--mono)}.sk-solo .btn{border:0;border-radius:12px;min-height:44px;padding:8px 16px;font:600 15px/1 inherit;background:var(--gold);color:var(--on-accent)}.sk-solo .btn.ghost{background:var(--panel-2);color:var(--text)}\n@media (prefers-reduced-motion: reduce){.sk-solo *,.sk-solo *::before,.sk-solo *::after{animation:none!important;transition:none!important}}\n/* ---------------------------------------------------------------- Solo puzzles (public/solo-view.js) */\n.felt-area.solofelt { display: flex; }\n.solohost { flex: 1; display: flex; min-width: 0; min-height: 0; }\n.solo { position: relative; flex: 1; display: flex; flex-direction: column; min-width: 0; min-height: 0; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }\n.solo-top { display: flex; align-items: center; gap: 16px; padding: 8px 16px; color: var(--felt-ink); min-height: 56px; }\n.solo-top .me { display: flex; flex-direction: column; flex: none; }\n.solo-clock { font-size: 28px; font-weight: 300; letter-spacing: -0.5px; line-height: 1; font-variant-numeric: tabular-nums; }\n.solo-clock.low { color: var(--caution); }\n.solo-top .prog { font-size: 12px; color: var(--felt-muted); margin-top: 4px; white-space: nowrap; }\n.solo-top .pen { color: var(--caution); margin-left: 4px; }\n.solo-race { flex: 1; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; min-width: 0; }\n.solo-race .rc { display: grid; grid-template-columns: 28px auto; grid-template-rows: auto 4px; column-gap: 8px; row-gap: 4px; align-items: center; flex: none; padding: 4px 8px; border-radius: 12px; background: #0000002e; }\n.solo-race .av { grid-row: 1 / 3; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: var(--seat-1); color: #17181a; font-weight: 700; font-size: 13px; }\n.solo-race .rc:nth-child(2) .av { background: var(--seat-2); } .solo-race .rc:nth-child(3) .av { background: var(--seat-3); } .solo-race .rc:nth-child(4) .av { background: var(--seat-4); }\n.solo-race .rt { display: flex; flex-direction: column; font-size: 12px; line-height: 1.2; max-width: 120px; }\n.solo-race .rt b { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.solo-race .rt i { font-style: normal; color: var(--felt-muted); font-size: 11px; white-space: nowrap; }\n.solo-race .bar { height: 4px; border-radius: 2px; background: #ffffff26; overflow: hidden; }\n.solo-race .bar span { display: block; height: 100%; background: var(--ok); border-radius: 2px; transition: width .4s var(--ease); }\n.solo-race .rc.won .av { box-shadow: 0 0 0 2px var(--ok); }\n@media (max-width: 600px) { .solo-race .rt b { display: none; } .solo-race .rc { grid-template-columns: 28px auto; padding: 4px; } .solo-race .bar { width: 48px; } }\n.solo-stop { flex: none; border: 0; border-radius: 12px; min-height: 44px; padding: 0 16px; background: #00000033; color: var(--felt-ink); font: inherit; font-size: 13px; }\n.solo-stop.armed { background: var(--attn, #e255b4); color: #fff; }\n.solo-board { position: relative; flex: 1; min-height: 0; overflow: hidden; touch-action: none; }\n.solo-tools { display: flex; align-items: center; justify-content: center; gap: 16px; padding: 8px 16px; min-height: 0; color: var(--felt-ink); }\n.solo-tools:empty { padding: 0; }\n.solo-tools .cnt { font-size: 13px; color: var(--felt-muted); }\n.solo-over { position: absolute; inset: 0; display: grid; place-items: center; background: #0000004d; z-index: 1000; padding: 16px; }\n.solo-over[hidden] { display: none; }\n.solo-over .card-ov { background: var(--panel); color: var(--text); border-radius: 16px; padding: 32px; text-align: center; min-width: 240px; max-width: 360px; }\n.solo-over .card-ov.small { padding: 24px; }\n.solo-over .gi { font-size: 48px; line-height: 1; margin-bottom: 16px; }\n.solo-over .t { font-size: 22px; font-weight: 500; }\n.solo-over .won .t { color: var(--ok); }\n.solo-over .s { color: var(--muted); font-size: 14px; margin-top: 8px; }\n.solo-over .count { font-size: 84px; font-weight: 300; letter-spacing: -2px; line-height: 1; }\n.solo-over .daily { margin: 16px 0; text-align: left; }\n.solo-over .dh { font-size: 12px; color: var(--muted); margin-bottom: 8px; }\n.solo-over .dr { display: grid; grid-template-columns: 24px 1fr auto; gap: 8px; padding: 4px 0; font-size: 14px; border-top: 1px solid var(--line); }\n.solo-over .btn { margin-top: 16px; }\n.solo-toast { position: absolute; left: 50%; bottom: 16px; translate: -50% 16px; opacity: 0; pointer-events: none; z-index: 1100; background: var(--panel); color: var(--text); border-radius: 12px; padding: 8px 16px; font-size: 14px; transition: opacity .18s var(--ease), translate .18s var(--ease); max-width: 90%; text-align: center; }\n.solo-toast.on { opacity: 1; translate: -50% 0; }\n.confetto { position: absolute; top: 40%; width: 8px; height: 12px; border-radius: 2px; z-index: 1200; pointer-events: none; }\n/* Moving pieces glide; reduced motion makes them jump (global rule). */\n.solo .sp, .solo .stile, .solo .schip { position: absolute; left: 0; top: 0; transition: transform .26s var(--ease); will-change: transform; }\n.solo .sp .card { width: var(--card-w); height: var(--card-h); border-radius: calc(6px * var(--cs, 1)); }\n.solo .sp .card .ix { top: calc(3px * var(--cs, 1)); left: calc(4px * var(--cs, 1)); }\n.solo .sp .card .ix .r { font-size: max(11px, calc(22px * var(--cs, 1))) !important; }\n.solo .sp .card .ix .s { font-size: max(11px, calc(16px * var(--cs, 1))) !important; }\n.solo .sp .card .pip { font-size: calc(26px * var(--cs, 1)) !important; right: calc(4px * var(--cs, 1)); bottom: calc(3px * var(--cs, 1)); }\n.solo .sp.lift .card { outline: 2px solid var(--gold); outline-offset: -1px; }\n.solo .sp.tap { cursor: pointer; }\n.solo .sp.done .card { opacity: .9; }\n.solo .slots { position: absolute; inset: 0; }\n.solo .slot { position: absolute; left: 0; top: 0; width: var(--card-w); height: var(--card-h); border-radius: calc(6px * var(--cs, 1)); background: #00000026; color: #ffffff40; display: grid; place-items: center; font-size: calc(22px * var(--cs, 1)); }\n.solo .slot.home { color: #ffffff55; }\n.solo .slot.stock { cursor: pointer; font-size: calc(28px * var(--cs, 1)); }\n.solo .slot-n { position: absolute; left: 0; top: 0; font-size: 12px; color: var(--felt-muted); }\n.solo .flipin { animation: soloFlip .22s var(--ease); }\n@keyframes soloFlip { from { scale: 0 1; } to { scale: 1 1; } }\n.solo .shake { animation: soloShake .3s var(--ease); }\n@keyframes soloShake { 20% { translate: -6px 0; } 40% { translate: 6px 0; } 60% { translate: -4px 0; } 80% { translate: 3px 0; } }\n.solo .bump { animation: soloBump .2s var(--ease); }\n@keyframes soloBump { 50% { scale: 1.12; } }\n.solo .pop { animation: soloPop .28s var(--ease) both; animation-delay: var(--d, 0ms); }\n@keyframes soloPop { from { scale: .6; opacity: .3; } 70% { scale: 1.08; opacity: 1; } to { scale: 1; } }\n.solo .appear { animation: soloAppear .22s var(--ease) .12s both; }\n@keyframes soloAppear { from { scale: .2; opacity: 0; } to { scale: 1; opacity: 1; } }\n.solo .nudge-left { animation: nudgeL .2s var(--ease); } .solo .nudge-right { animation: nudgeR .2s var(--ease); } .solo .nudge-up { animation: nudgeU .2s var(--ease); } .solo .nudge-down { animation: nudgeD .2s var(--ease); }\n@keyframes nudgeL { 50% { translate: -6px 0; } } @keyframes nudgeR { 50% { translate: 6px 0; } } @keyframes nudgeU { 50% { translate: 0 -6px; } } @keyframes nudgeD { 50% { translate: 0 6px; } }\n/* Hive Hunt */\n.hive { position: absolute; left: 50%; top: 50%; translate: -50% -50%; display: grid; gap: 2px; }\n.hc { width: var(--s); height: var(--s); min-width: 0; min-height: 0; box-sizing: border-box; border: 0; border-radius: 6px; padding: 0; font: 700 calc(var(--s) * .5)/1 system-ui, sans-serif; display: grid; place-items: center; color: #17181a; }\n.hc.shut { background: #6fae5a; } .hc.shut:nth-child(odd) { background: #79b864; }\n.hc.shut:active { scale: .94; }\n.hc.flag { font-size: calc(var(--s) * .5); }\n.hc.open { background: #efe3c4; } .hc.open:nth-child(odd) { background: #e9dcb9; }\n.hc.stung { background: var(--fault); font-size: calc(var(--s) * .55); }\n.hc.showhive { background: #c9b36b; }\n.hc.n1 { color: #2f62c8; } .hc.n2 { color: #2c7d45; } .hc.n3 { color: #c63d31; } .hc.n4 { color: #5d36a3; } .hc.n5 { color: #8f4a22; } .hc.n6 { color: #1f7f80; } .hc.n7, .hc.n8 { color: #17181a; }\n.solo-tools .seg { display: inline-flex; background: #00000033; border-radius: 12px; padding: 4px; gap: 4px; }\n.solo-tools .seg button { border: 0; background: transparent; color: var(--felt-ink); font: inherit; font-size: 15px; min-height: 44px; padding: 0 16px; border-radius: 8px; transition: background-color .16s var(--ease); }\n.solo-tools .seg button.on { background: var(--panel); color: var(--text); font-weight: 600; }\n.seg.wrap { flex-wrap: wrap; }\n/* Number Place */\n.np { position: absolute; left: 50%; top: 50%; translate: -50% -50%; display: grid; background: #17181a; padding: 2px; gap: 1px; border-radius: 8px; }\n.nc { width: var(--s); height: var(--s); min-width: 0; min-height: 0; border: 0; padding: 0; background: #fbf8f2; color: #17181a; font: 500 calc(var(--s) * .55)/1 system-ui, sans-serif; display: grid; place-items: center; font-variant-numeric: tabular-nums; }\n.nc.given { font-weight: 700; }\n.nc.mine { color: #2f62c8; }\n.nc { box-sizing: border-box; } .nc.br { border-right: 2px solid #17181a; } .nc.bb { border-bottom: 2px solid #17181a; }\n.nc.peer { background: #ece7da; } .nc.same { background: #dfe8f7; } .nc.sel { background: #f2cf6b; }\n.nc .notes { display: grid; width: 100%; height: 100%; padding: 2px; font-size: calc(var(--s) * .22); color: #6b6e74; font-weight: 500; }\n.nc .notes.n4 { grid-template-columns: repeat(2, 1fr); } .nc .notes.n6 { grid-template-columns: repeat(3, 1fr); } .nc .notes.n9 { grid-template-columns: repeat(3, 1fr); }\n.nc .notes i { font-style: normal; display: grid; place-items: center; }\n.solo-pad { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; max-width: 480px; }\n.solo-pad button { min-width: 44px; height: 48px; border: 0; border-radius: 12px; background: var(--panel); color: var(--text); font: 500 22px/1 system-ui, sans-serif; flex: 1 0 44px; max-width: 64px; transition: transform .16s var(--ease); }\n.solo-pad button:active { transform: scale(.97); }\n.solo-pad button.used { color: var(--muted); opacity: .5; }\n.solo-pad button.tool.on { background: var(--gold); color: var(--on-accent); }\n/* Slide Puzzle */\n.slframe { position: absolute; left: 0; top: 0; border-radius: 16px; background: #0000004d; }\n.stile { display: grid; place-items: center; border-radius: 12px; font: 600 clamp(22px, 7vw, 40px)/1 system-ui, sans-serif; color: #17181a; cursor: pointer; margin: 3px; }\n.stile.r0 { background: #f2cf6b; } .stile.r1 { background: #9dbbe8; } .stile.r2 { background: #bfb0e3; } .stile.r3 { background: #e6b3c8; }\n.stile.home::after { content: ''; position: absolute; right: 8px; top: 8px; width: 8px; height: 8px; border-radius: 50%; background: #2c7d45; }\n/* Chip Stack */\n.chipfelt { position: absolute; left: 0; top: 0; display: grid; grid-template-columns: repeat(4, 1fr); background: #0000004d; border-radius: 16px; }\n.chipfelt i { margin: 6px; border-radius: 50%; background: #0000002e; }\n.schip { display: grid; place-items: center; padding: 6px; }\n.schip span { width: 100%; height: 100%; border-radius: 50%; display: grid; place-items: center; font: 700 clamp(16px, 5.5vw, 30px)/1 system-ui, sans-serif; color: #17181a; border: calc(var(--s, 80px) * .07) dashed #ffffffb0; outline: 3px solid currentColor; outline-offset: -3px; font-variant-numeric: tabular-nums; }\n.schip.c2 span { background: #f4f4f1; color: #17181a; outline-color: #d8d4c8; } .schip.c4 span { background: #e8735f; outline-color: #c85a47; }\n.schip.c8 span { background: #9dbbe8; outline-color: #6f97cf; } .schip.c16 span { background: #86c9bb; outline-color: #5ea795; }\n.schip.c32 span { background: #bfb0e3; outline-color: #9a87c8; } .schip.c64 span { background: #f0a15b; outline-color: #cf8342; }\n.schip.c128 span { background: #f2cf6b; outline-color: #d4ad42; } .schip.c256 span { background: #e6b3c8; outline-color: #c98fa9; }\n.schip.c512 span { background: #b5cf9a; outline-color: #8fae72; } .schip.c1024 span { background: #d6c3a0; outline-color: #b7a37c; }\n.schip.c2048 span, .schip.cbig span { background: #17181a; color: #f2cf6b; outline-color: #f2cf6b; }\n"; document.head.appendChild(st); }
// ---- public/cards.js
const __m2 = (() => {

// Card drawing and themes. Themes are data so custom uploads can be added later:
// a back with an `image` URL renders the picture instead of a pattern.
const SUIT = { S: '♠', H: '♥', D: '♦', C: '♣' };

const BACKS = [
  { id: 'crimson', name: 'Crimson' },
  { id: 'navy', name: 'Navy' },
  { id: 'forest', name: 'Forest' },
  { id: 'gold', name: 'Sunburst' },
  { id: 'midnight', name: 'Midnight' },
  // Later: { id: 'custom-abc', name: 'Our dog', image: '/uploads/abc.jpg' }
];
const FACES = [
  { id: 'classic', name: 'Classic' },
  { id: 'jumbo', name: 'Big print' },
  { id: 'modern', name: 'Modern' },
  { id: 'four', name: 'Four-color' },
];
// Felt is flat (the dashboard standard): one colour per table, green matching the app icon.
const FELTS = [
  { id: 'green', name: 'Green', css: '#1f5a40' },
  { id: 'blue', name: 'Blue', css: '#1f4d7a' },
  { id: 'wine', name: 'Wine', css: '#6a2333' },
  { id: 'slate', name: 'Slate', css: '#3c4247' },
  { id: 'oak', name: 'Oak', css: '#7a5a2e' },
  { id: 'teal', name: 'Teal', css: '#1f6b6b' },
  { id: 'plum', name: 'Plum', css: '#5a2f6b' },
  { id: 'night', name: 'Night', css: '#22283a' },
];
// The app color paints the main button and the selected item only; grounds and cards stay neutral.
// Same six names and accents as the scorekeeper. Dark text stays readable on every accent.
const APP_COLORS = [
  { id: 'gold', name: 'Gold', accent: '#e9b949' },
  { id: 'ocean', name: 'Ocean', accent: '#5ab0ff' },
  { id: 'ruby', name: 'Ruby', accent: '#ff7583' },
  { id: 'emerald', name: 'Emerald', accent: '#4fd18b' },
  { id: 'violet', name: 'Violet', accent: '#b48cff' },
  { id: 'sunset', name: 'Sunset', accent: '#ff9f43' },
];
// Light, dark, or follow the phone. Grounds from the dashboard standard.
const THEMES = [
  { id: 'light', name: 'Light', bg: '#f4f4f1' },
  { id: 'dark', name: 'Dark', bg: '#121314' },
  { id: 'auto', name: 'Auto' },
];
const DEFAULT_PREFS = { back: 'crimson', face: 'jumbo', felt: 'green', app: 'gold', theme: 'auto' };

let currentBack = DEFAULT_PREFS.back;
let currentFace = DEFAULT_PREFS.face;

function applyPrefs(prefs) {
  const p = { ...DEFAULT_PREFS, ...(prefs || {}) };
  currentBack = BACKS.some((b) => b.id === p.back) ? p.back : DEFAULT_PREFS.back;
  currentFace = FACES.some((f) => f.id === p.face) ? p.face : DEFAULT_PREFS.face;
  const body = document.body;
  body.className = body.className.replace(/\b(face|felt|app|theme)-\S+/g, '').trim();
  body.classList.add(`felt-${p.felt}`);
  const app = APP_COLORS.find((c) => c.id === p.app) || APP_COLORS[0];
  body.classList.add(`app-${app.id}`);
  if (!THEMES.some((t) => t.id === p.theme)) p.theme = DEFAULT_PREFS.theme;
  body.classList.add(`theme-${p.theme}`);
  const light = p.theme === 'light' || (p.theme === 'auto' && window.matchMedia?.('(prefers-color-scheme: light)').matches);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', light ? '#f4f4f1' : '#121314');
  return p;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * @param {{id?:string, r?:string, s?:string, back?:boolean}|null} card  null or {back:true} draws a back
 * @param {{cls?:string, style?:string, attrs?:string, back?:string, face?:string, emb?:boolean}} o
 */
function cardHTML(card, o = {}) {
  const attrs = `${o.attrs || ''} style="${o.style || ''}"`;
  if (card && card.n != null) {
    // A numbered tile (Okey): { n: 1-13, c: 'red'|'blue'|'black'|'yellow', joker?: true }.
    if (card.joker) return `<div class="card tile c-${esc(card.c || 'black')} ${o.cls || ''}" ${attrs}><span class="n">★</span><span class="dt"></span></div>`;
    return `<div class="card tile c-${esc(card.c)} ${o.cls || ''}" ${attrs}><span class="n">${esc(card.n)}</span><span class="dt"></span></div>`;
  }
  if (!card || card.back || !card.r) {
    const backId = o.back || currentBack;
    const b = BACKS.find((x) => x.id === backId);
    const img = b && b.image ? ` background-image:url('${esc(b.image)}')` : '';
    return `<div class="card back b-${b && b.image ? 'image' : esc(backId)} ${o.cls || ''}" ${attrs.replace('style="', `style="${img}`)}>${o.emb === false ? '' : '<div class="emb">HR</div>'}</div>`;
  }
  const f = `f-${o.face || currentFace}`;
  if (card.r === 'JK') {
    return `<div class="card joker red ${f} ${o.cls || ''}" ${attrs}><div class="ix"><span class="r">JOKER</span></div><div class="pip">★</div></div>`;
  }
  const red = card.s === 'H' || card.s === 'D' ? 'red' : '';
  return `<div class="card ${red} ${f} s-${card.s} ${o.cls || ''}" ${attrs}><div class="ix${card.r === '10' ? ' r10' : ''}"><span class="r">${esc(card.r)}</span><span class="s">${SUIT[card.s]}</span></div><div class="pip">${SUIT[card.s]}</div></div>`;
}

function cardText(card) {
  if (!card) return '';
  return card.r === 'JK' ? 'Joker' : `${card.r}${SUIT[card.s]}`;
}

return { SUIT, BACKS, FACES, FELTS, APP_COLORS, THEMES, DEFAULT_PREFS, applyPrefs, cardHTML, cardText };
})();

// ---- public/solo-core.js
const __m3 = (() => {

// Solo puzzles: shared pieces. The server and every phone run these same files, so a move is
// judged by the same rules the player saw. Each puzzle engine exports:
//   deal(seed, opts)   -> puzzle state (plain JSON, may hold secrets like hidden cards or hives)
//   apply(p, move)     -> changes p, or throws SoloError with a message the player sees
//   redact(p)          -> what the player's phone may see
//   result(p)          -> { solved, prog, of, label }   prog: how far along (higher is better)
//   hint(p)            -> a good next move, or null
//   par(opts)          -> seconds a steady grown-up takes (bots and time limits use it)

class SoloError extends Error {
  constructor(msg) { super(msg); this.userFacing = true; }
}

/** A small seeded random source: rand() gives 0..1, int(n) gives 0..n-1. */
function seeded(seed) {
  let s = seed | 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rand.int = (n) => Math.floor(rand() * n);
  return rand;
}

function shuffled(list, rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = rand.int(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** A number from text, the same everywhere (for the daily puzzle's seed). */
function hashSeed(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) % 1_000_000_000;
}

/** Today's date where the family lives (Pacific), as 2026-12-05. */
function dayKey(ms = Date.now(), tz = 'America/Los_Angeles') {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms));
  return p;
}

/**
 * Who did better? Negative when a beat b. A finished puzzle beats an unfinished one; between two
 * finished ones the faster time (penalties included) wins; between two unfinished ones the one
 * further along wins, then the faster.
 */
function compareResults(a, b) {
  if (!!a.solved !== !!b.solved) return a.solved ? -1 : 1;
  if (!a.solved && a.prog !== b.prog) return b.prog - a.prog;
  return (a.secs ?? Infinity) - (b.secs ?? Infinity);
}

const clock = (secs) => {
  const s = Math.max(0, Math.round(secs));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

return { SoloError, seeded, shuffled, hashSeed, dayKey, compareResults, clock };
})();

// ---- public/solo-cards.js
const __m4 = (() => {
const { SoloError, seeded, shuffled } = __m3;
// Card solitaires: Klondike, FreeCell and Spider. Shared by the server and the phones.
// A card is { id, r, s, up } with r in A 2..10 J Q K and s in S H D C.
// Places: t0..t9 the columns, w the turned-up pile, c0..c3 free cells, f home (foundations).

const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SUITS = ['S', 'H', 'D', 'C'];
const val = (c) => RANKS.indexOf(c.r) + 1;
const red = (c) => c.s === 'H' || c.s === 'D';
const top = (a) => a[a.length - 1];
const fail = (m) => { throw new SoloError(m); };
const nameOf = (c) => `${c.r === 'A' ? 'ace' : c.r === 'J' ? 'jack' : c.r === 'Q' ? 'queen' : c.r === 'K' ? 'king' : c.r}`;

function deck(rand, copies = 1, suits = SUITS) {
  const out = [];
  for (let k = 0; k < copies; k++) for (const s of suits) for (const r of RANKS) out.push({ id: `${r}${s}${copies > 1 ? k : ''}`, r, s, up: false });
  return shuffled(out, rand);
}

const col = (p, at) => {
  const m = /^t(\d)$/.exec(at || '');
  if (!m || !p.tab[Number(m[1])]) fail('Pick a column.');
  return p.tab[Number(m[1])];
};

/** Alternating colours, each one lower: the cards from index i to the end of the column. */
function altRun(cards, i) {
  for (let k = i; k < cards.length; k++) {
    if (!cards[k].up || cards[k].back) return false;
    if (k > i && (red(cards[k]) === red(cards[k - 1]) || val(cards[k]) !== val(cards[k - 1]) - 1)) return false;
  }
  return true;
}
/** Same suit, each one lower (Spider). */
function suitRun(cards, i) {
  for (let k = i; k < cards.length; k++) {
    if (!cards[k].up || cards[k].back) return false;
    if (k > i && (cards[k].s !== cards[k - 1].s || val(cards[k]) !== val(cards[k - 1]) - 1)) return false;
  }
  return true;
}

const canHome = (p, c) => !!c && !c.back && val(c) === p.found[c.s].length + 1;
const fitsAlt = (dest, c) => (dest.length ? (() => { const t = top(dest); return t.up && !t.back && red(t) !== red(c) && val(t) === val(c) + 1; })() : true);

function flipTops(p) {
  for (const t of p.tab) if (t.length && !top(t).up) { top(t).up = true; p.flips = (p.flips || 0) + 1; }
}

// A card can go home on its own once nothing still on the table could need it.
function safeHome(p, c) {
  if (!canHome(p, c)) return false;
  const v = val(c);
  if (v <= 2) return true;
  const other = red(c) ? ['S', 'C'] : ['H', 'D'];
  return other.every((s) => p.found[s].length >= v - 1);
}

/** Send every card that can safely go home there. Returns how many went. */
function autoHome(p, all = false) {
  let moved = 0, again = true;
  while (again) {
    again = false;
    const spots = [...p.tab.map((t) => [t, top(t)]), ...(p.cells || []).map((c, i) => [i, c]), ...(p.waste ? [[p.waste, top(p.waste)]] : [])];
    for (const [where, c] of spots) {
      if (!c || c.up === false || !(all ? canHome(p, c) : safeHome(p, c))) continue;
      if (typeof where === 'number') p.cells[where] = null; else where.pop();
      p.found[c.s].push({ ...c, up: true });
      moved++; again = true;
      flipTops(p);
      break;
    }
  }
  return moved;
}

function homeCount(p) { return SUITS.reduce((n, s) => n + p.found[s].length, 0); }
const emptyFound = () => Object.fromEntries(SUITS.map((s) => [s, []]));

function redactCard(c) { return c.up ? { id: c.id, r: c.r, s: c.s, up: true } : { back: true }; }
function redactFound(p) { return Object.fromEntries(SUITS.map((s) => [s, { n: p.found[s].length, top: p.found[s].length ? redactCard(top(p.found[s])) : null }])); }

// ------------------------------------------------------------------ Klondike
const klondike = {
  id: 'klondike',
  deal(seed, opts = {}) {
    const rand = seeded(seed);
    const d = deck(rand);
    const tab = Array.from({ length: 7 }, (_, i) => d.splice(0, i + 1));
    for (const t of tab) top(t).up = true;
    return { kind: 'klondike', draw: Number(opts.draw) === 3 ? 3 : 1, tab, stock: d, waste: [], found: emptyFound(), moves: 0, passes: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'draw') {
      if (p.stock.length) {
        const k = Math.min(p.draw, p.stock.length);
        for (let i = 0; i < k; i++) { const c = p.stock.pop(); c.up = true; p.waste.push(c); }
      } else if (p.waste.length) {
        p.stock = p.waste.reverse().map((c) => ({ ...c, up: false }));
        p.waste = []; p.passes++;
      } else fail('The draw pile is empty.');
      p.moves++;
      autoHome(p);
      return;
    }
    if (mv.t === 'auto') { if (!autoHome(p, true)) fail('No cards can go home right now.'); p.moves++; return; }
    if (mv.t !== 'mv') fail('Unknown move.');
    const n = Math.max(1, Math.floor(Number(mv.n) || 1));
    let cards, take;
    if (mv.from === 'w') { if (!p.waste.length || n !== 1) fail('Nothing to move there.'); cards = [top(p.waste)]; take = () => p.waste.pop(); }
    else if (/^f[SHDC]$/.test(mv.from)) { const f = p.found[mv.from[1]]; if (!f.length || n !== 1) fail('That home pile is empty.'); cards = [top(f)]; take = () => f.pop(); }
    else {
      const t = col(p, mv.from);
      if (n > t.length || !altRun(t, t.length - n)) fail('Those cards must be face up, in order, alternating red and black.');
      cards = t.slice(t.length - n); take = () => t.splice(t.length - n, n);
    }
    if (mv.to === 'f') {
      if (cards.length !== 1 || !canHome(p, cards[0])) fail(`The ${nameOf(cards[0])} can't go home yet. Each home pile goes up from the ace in one suit.`);
      take(); p.found[cards[0].s].push(cards[0]);
    } else {
      const dest = col(p, mv.to);
      if (mv.from === mv.to) fail('Pick a different column.');
      if (!dest.length && cards[0].r !== 'K') fail('Only a king can go in an empty column.');
      if (!fitsAlt(dest, cards[0])) fail('Put it on a card one higher, of the other colour.');
      take(); dest.push(...cards);
    }
    flipTops(p);
    p.moves++;
    autoHome(p);
  },
  redact(p) {
    return {
      kind: 'klondike', draw: p.draw, moves: p.moves, passes: p.passes,
      tab: p.tab.map((t) => t.map(redactCard)), stock: p.stock.length,
      waste: p.waste.slice(-3).map(redactCard), wasteCount: p.waste.length, found: redactFound(p),
      done: !p.stock.length && !p.waste.length && p.tab.every((t) => t.every((c) => c.up)),
    };
  },
  result(p) { const h = homeCount(p); return { solved: h === 52, prog: h, of: 52, label: `${h} of 52 cards home` }; },
  hint(p) { return cardHint(p, 'klondike'); },
  par: () => 300,
};

// ------------------------------------------------------------------ FreeCell
function maxRun(p, toEmpty) {
  const free = p.cells.filter((c) => !c).length;
  const empty = p.tab.filter((t) => !t.length).length - (toEmpty ? 1 : 0);
  return (free + 1) * 2 ** Math.max(0, empty);
}

const freecell = {
  id: 'freecell',
  deal(seed) {
    const rand = seeded(seed);
    const d = deck(rand).map((c) => ({ ...c, up: true }));
    const tab = Array.from({ length: 8 }, () => []);
    d.forEach((c, i) => tab[i % 8].push(c));
    return { kind: 'freecell', tab, cells: [null, null, null, null], found: emptyFound(), moves: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'auto') { if (!autoHome(p, true)) fail('No cards can go home right now.'); p.moves++; return; }
    if (mv.t !== 'mv') fail('Unknown move.');
    const n = Math.max(1, Math.floor(Number(mv.n) || 1));
    let cards, take;
    if (/^c\d$/.test(mv.from)) { const i = Number(mv.from[1]); if (!p.cells[i] || n !== 1) fail('That free cell is empty.'); cards = [p.cells[i]]; take = () => { p.cells[i] = null; }; }
    else if (/^f[SHDC]$/.test(mv.from)) { const f = p.found[mv.from[1]]; if (!f.length || n !== 1) fail('That home pile is empty.'); cards = [top(f)]; take = () => f.pop(); }
    else {
      const t = col(p, mv.from);
      if (n > t.length || !altRun(t, t.length - n)) fail('Those cards must be in order, alternating red and black.');
      cards = t.slice(t.length - n); take = () => t.splice(t.length - n, n);
    }
    if (mv.to === 'f') {
      if (n !== 1 || !canHome(p, cards[0])) fail(`The ${nameOf(cards[0])} can't go home yet. Each home pile goes up from the ace in one suit.`);
      take(); p.found[cards[0].s].push(cards[0]);
    } else if (mv.to === 'c' || /^c\d$/.test(mv.to)) {
      if (n !== 1) fail('A free cell holds one card.');
      const i = mv.to === 'c' ? p.cells.findIndex((c) => !c) : Number(mv.to[1]);
      if (i < 0 || p.cells[i]) fail('The free cells are full.');
      take(); p.cells[i] = cards[0];
    } else {
      const dest = col(p, mv.to);
      if (mv.from === mv.to) fail('Pick a different column.');
      const lim = maxRun(p, !dest.length);
      if (n > lim) fail(`You can move ${lim} ${lim === 1 ? 'card' : 'cards'} at once here. Empty a free cell or a column to move more.`);
      if (!fitsAlt(dest, cards[0])) fail('Put it on a card one higher, of the other colour.');
      take(); dest.push(...cards);
    }
    p.moves++;
    autoHome(p);
  },
  redact(p) {
    return { kind: 'freecell', moves: p.moves, tab: p.tab.map((t) => t.map(redactCard)), cells: p.cells.map((c) => (c ? redactCard(c) : null)), found: redactFound(p), max: maxRun(p, false) };
  },
  result(p) { const h = homeCount(p); return { solved: h === 52, prog: h, of: 52, label: `${h} of 52 cards home` }; },
  hint(p) { return cardHint(p, 'freecell'); },
  par: () => 360,
};

// ------------------------------------------------------------------ Spider
const SPIDER_SUITS = { 1: ['S'], 2: ['S', 'H'], 4: SUITS };

function clearSets(p) {
  for (const t of p.tab) {
    if (t.length < 13) continue;
    const i = t.length - 13;
    if (t[i].r === 'K' && suitRun(t, i)) { const set = t.splice(i, 13); p.sets.push(set[0].s); }
  }
  flipTops(p);
}

const spider = {
  id: 'spider',
  deal(seed, opts = {}) {
    const rand = seeded(seed);
    const suits = SPIDER_SUITS[Number(opts.suits)] ? Number(opts.suits) : 1;
    const d = deck(rand, 8 / SPIDER_SUITS[suits].length, SPIDER_SUITS[suits]);
    const tab = Array.from({ length: 10 }, (_, i) => d.splice(0, i < 4 ? 6 : 5));
    for (const t of tab) top(t).up = true;
    return { kind: 'spider', suits, tab, stock: d, sets: [], moves: 0 };
  },
  apply(p, mv) {
    if (mv.t === 'deal') {
      if (!p.stock.length) fail('No more rows to deal.');
      if (p.tab.some((t) => !t.length)) fail('Fill every empty column before you deal a new row.');
      for (const t of p.tab) { const c = p.stock.pop(); c.up = true; t.push(c); }
      p.moves++;
      clearSets(p);
      return;
    }
    if (mv.t !== 'mv') fail('Unknown move.');
    const n = Math.max(1, Math.floor(Number(mv.n) || 1));
    const t = col(p, mv.from);
    if (n > t.length || !suitRun(t, t.length - n)) fail('You can move cards together only when they are the same suit and in order.');
    const dest = col(p, mv.to);
    if (mv.from === mv.to) fail('Pick a different column.');
    const c = t[t.length - n];
    if (dest.length && val(top(dest)) !== val(c) + 1) fail('Put it on a card one higher (any suit).');
    dest.push(...t.splice(t.length - n, n));
    p.moves++;
    clearSets(p);
  },
  redact(p) {
    return { kind: 'spider', suits: p.suits, moves: p.moves, tab: p.tab.map((t) => t.map(redactCard)), stock: p.stock.length / 10, sets: p.sets };
  },
  result(p) {
    const up = p.tab.reduce((n, t) => n + t.filter((c) => c.up).length, 0);
    return { solved: p.sets.length === 8, prog: p.sets.length * 200 + up, of: 8, label: `${p.sets.length} of 8 runs done` };
  },
  hint(p) { return cardHint(p, 'spider'); },
  par: (o = {}) => ({ 1: 420, 2: 720, 4: 1200 })[Number(o.suits) || 1] || 420,
};

// ------------------------------------------------------------------ hints and legal moves
/** Every legal move from a visible (or full) state, best first. */
function cardMoves(p, kind, all = false) {
  const out = [];
  const T = p.tab;
  const facedownUnder = (t, i) => i > 0 && (!t[i - 1].up || t[i - 1].back);
  const homeOk = (c) => c && !c.back && c.up !== false && val(c) === (p.found[c.s]?.n ?? p.found[c.s]?.length ?? 0) + 1;
  if (kind !== 'spider') {
    // Home moves first.
    T.forEach((t, i) => { if (t.length && homeOk(top(t))) out.push({ score: 100 + (facedownUnder(t, t.length - 1) ? 20 : 0), mv: { t: 'mv', from: `t${i}`, n: 1, to: 'f' } }); });
    if (kind === 'klondike' && p.waste?.length && homeOk(top(p.waste))) out.push({ score: 95, mv: { t: 'mv', from: 'w', n: 1, to: 'f' } });
    (p.cells || []).forEach((c, i) => { if (c && homeOk(c)) out.push({ score: 98, mv: { t: 'mv', from: `c${i}`, n: 1, to: 'f' } }); });
  }
  const free = (p.cells || []).filter((c) => !c).length;
  const empties = T.filter((t) => !t.length).length;
  T.forEach((t, i) => {
    for (let k = t.length - 1; k >= 0; k--) {
      const ok = kind === 'spider' ? suitRun(t, k) : altRun(t, k);
      if (!ok) break;
      const n = t.length - k, c = t[k];
      T.forEach((d, j) => {
        if (i === j) return;
        if (kind === 'freecell' && n > (free + 1) * 2 ** Math.max(0, empties - (d.length ? 0 : 1))) return;
        if (!d.length) {
          if (kind === 'klondike' && c.r !== 'K') return;
          if (k === 0) return; // moving a whole column to an empty one does nothing
          out.push({ score: facedownUnder(t, k) ? 40 : kind === 'freecell' ? 8 : 5, mv: { t: 'mv', from: `t${i}`, n, to: `t${j}` } });
          return;
        }
        const tp = top(d);
        if (kind === 'spider') {
          if (val(tp) !== val(c) + 1) return;
          const same = tp.s === c.s;
          const noGain = k > 0 && !facedownUnder(t, k) && t[k - 1].up && val(t[k - 1]) === val(c) + 1 && (t[k - 1].s === c.s || !same);
          if (noGain && !all) return;
          out.push({ score: noGain ? -1 : (facedownUnder(t, k) ? 50 : k === 0 ? 45 : 10) + (same ? 30 : 0), mv: { t: 'mv', from: `t${i}`, n, to: `t${j}` } });
        } else if (fitsAlt(d, c)) {
          const noGain = k > 0 && !facedownUnder(t, k) && kind === 'klondike'; // just shuffling between columns
          if (noGain && !all) return;
          out.push({ score: noGain ? -1 : facedownUnder(t, k) ? 60 : k === 0 ? 50 : 12, mv: { t: 'mv', from: `t${i}`, n, to: `t${j}` } });
        }
      });
    }
  });
  if (kind === 'klondike' && p.waste?.length) {
    const c = top(p.waste);
    T.forEach((d, j) => { if ((!d.length && c.r === 'K') || (d.length && fitsAlt(d, c))) out.push({ score: 30, mv: { t: 'mv', from: 'w', n: 1, to: `t${j}` } }); });
  }
  if (kind === 'freecell' && free) T.forEach((t, i) => { if (t.length) out.push({ score: 2, mv: { t: 'mv', from: `t${i}`, n: 1, to: 'c' } }); });
  if (kind === 'klondike' && ((typeof p.stock === 'number' ? p.stock : p.stock.length) || (p.wasteCount ?? p.waste.length) > 1)) out.push({ score: 1, mv: { t: 'draw' } });
  if (kind === 'spider' && (typeof p.stock === 'number' ? p.stock : p.stock.length) && T.every((t) => t.length)) out.push({ score: 0, mv: { t: 'deal' } });
  return out.sort((a, b) => b.score - a.score).map((x) => x.mv);
}

function cardHint(p, kind) { return cardMoves(p, kind)[0] || null; }

/** Where a tapped card (or run) should go: home first, then the best column. */
function bestDrop(p, kind, from, n) {
  return cardMoves(p, kind, true).find((m) => m.t === 'mv' && m.from === from && m.n === n) || null;
}

return { RANKS, SUITS, val, red, klondike, maxRun, freecell, spider, cardMoves, bestDrop };
})();

// ---- public/solo-chips.js
const __m5 = (() => {
const { SoloError, seeded } = __m3;
// Chip Stack: swipe the table and every chip slides that way. Two chips with the same number
// that bump together stack into one worth double, and you score its new value. A new 2 (or now and
// then a 4) chip lands after every swipe. Keep going until the table is full and nothing can stack.
// New chips land from the race's seed and your swipe count, so the same swipes give the same table.

const fail = (m) => { throw new SoloError(m); };
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const N = 4;

function addChip(p) {
  const empty = [];
  p.grid.forEach((v, i) => { if (!v) empty.push(i); });
  if (!empty.length) return;
  const r = seeded(p.seed * 31 + p.spawned * 7919);
  const i = empty[r.int(empty.length)];
  p.grid[i] = r() < 0.9 ? 2 : 4;
  p.ids[i] = ++p.nextId;
  p.spawned++;
  p.fresh = i;
}

/** Slide the grid one way without changing it. Returns the new grid and ids, whether anything moved,
 *  points gained, merge spots, and gone: [[idThatVanished, idItStackedInto]]. */
function shift(grid, ids, dir) {
  const [dx, dy] = DIRS[dir];
  const g = [...grid], d = [...ids];
  let moved = false, gained = 0;
  const merges = [], gone = [];
  for (let line = 0; line < N; line++) {
    const cells = [];
    for (let k = 0; k < N; k++) {
      const s = dx ? (dx > 0 ? N - 1 - k : k) : (dy > 0 ? N - 1 - k : k);
      cells.push(dx ? line * N + s : s * N + line);
    }
    const vals = cells.map((i) => [g[i], d[i]]).filter(([v]) => v);
    const out = [];
    for (let k = 0; k < vals.length; k++) {
      if (k + 1 < vals.length && vals[k][0] === vals[k + 1][0]) {
        out.push([vals[k][0] * 2, vals[k][1], true]); gone.push([vals[k + 1][1], vals[k][1]]);
        gained += vals[k][0] * 2; k++;
      } else out.push([vals[k][0], vals[k][1], false]);
    }
    cells.forEach((i, k) => {
      const [v, id, m] = out[k] || [0, 0, false];
      if (g[i] !== v || d[i] !== id) moved = true;
      g[i] = v; d[i] = id;
      if (m) merges.push(i);
    });
  }
  return { grid: g, ids: d, moved, gained, merges, gone };
}

const canMove = (grid, ids) => Object.keys(DIRS).some((k) => shift(grid, ids, k).moved);

const chips = {
  id: 'chip-stack',
  deal(seed) {
    const p = { kind: 'chip-stack', seed: seed % 1_000_000, grid: Array(N * N).fill(0), ids: Array(N * N).fill(0), nextId: 0, spawned: 0, score: 0, best: 2, moves: 0, fresh: -1, merges: [] };
    addChip(p); addChip(p);
    p.best = Math.max(...p.grid);
    return p;
  },
  apply(p, mv) {
    if (mv.t !== 'swipe' || !DIRS[mv.dir]) fail('Swipe up, down, left or right.');
    if (!canMove(p.grid, p.ids)) fail('No more moves: the table is full.');
    const r = shift(p.grid, p.ids, mv.dir);
    if (!r.moved) fail('Nothing can slide that way. Try another way.');
    p.grid = r.grid; p.ids = r.ids; p.score += r.gained; p.merges = r.merges; p.moves++;
    p.best = Math.max(p.best, ...p.grid);
    addChip(p);
  },
  redact(p) { return { kind: 'chip-stack', grid: p.grid, ids: p.ids, score: p.score, best: p.best, moves: p.moves, fresh: p.fresh, merges: p.merges, stuck: !canMove(p.grid, p.ids) }; },
  result(p) {
    // There's no finish line: the score is the race. Reaching the 2048 chip ends your run early as a win.
    const won = p.best >= 2048;
    return { solved: false, prog: p.score, of: null, label: `${p.score.toLocaleString('en-US')} points · best chip ${p.best}`, over: won || !canMove(p.grid, p.ids) };
  },
  hint(p) {
    // Keep big chips in a corner: prefer down, then left, then right, then up.
    for (const d of ['down', 'left', 'right', 'up']) if (shift(p.grid, p.ids, d).moved) return { t: 'swipe', dir: d };
    return null;
  },
  par: () => 180,
};

return { DIRS, shift, canMove, chips };
})();

// ---- public/solo-view.js
const __m1 = (() => {
const { cardHTML } = __m2;
const { clock } = __m3;
const { bestDrop, cardMoves, maxRun } = __m4;
const { shift, canMove } = __m5;
// Solo puzzles on the phone: draws your puzzle, runs the race clock and sends one move at a time.
// The board lives outside the normal re-render (like Saucer Shootout's sky), so pieces keep their
// elements between updates and glide to their new spots instead of jumping.

const reduce = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ICON = { klondike: '♠', freecell: '♦', spider: '🕷', 'hive-hunt': '🐝', 'number-place': '#', 'slide-puzzle': '▦', 'chip-stack': '◎' };

let root = null, topEl, board, tools, over, C = null, send = null, offset = 0, timer = 0, gameKey = '';
let els = new Map();      // key -> element (cards, chips, tiles)
let pending = null;       // a dropped drag waiting for the server
let lastTap = -1;         // last tapped spot (for ripples and shakes)
let hiveMode = 'dig', npSel = -1, pencil = false, notes = {}, seenFlash = 0, cheered = false, local = null;
let ro = null;

/** Put the puzzle into host (an empty div from the table screen) and keep it in step with c. */
function mountSolo(host, c, sendAction, extra = {}) {
  send = sendAction;
  if (!root) build();
  if (root.parentNode !== host) host.appendChild(root);
  const o = c.serverNow - Date.now();
  if (!C || C.seed !== c.seed || o > offset || Math.abs(o - offset) > 5000) offset = o;
  const key = `${c.game}:${c.seed}`;
  if (key !== gameKey) {
    gameKey = key; board.innerHTML = ''; els.clear(); npSel = -1; pencil = false; hiveMode = 'dig'; cheered = false; local = null; seenFlash = c.flash?.n || 0;
    try { notes = JSON.parse(localStorage.getItem(`hr.notes.${c.seed}`) || '{}'); } catch { notes = {}; }
    root.className = `solo g-${c.game}`;
  }
  C = { ...c, extra };
  pending = null;
  local = null;
  draw();
  if (!timer) timer = setInterval(tickClock, 250);
}

function unmountSolo() { if (timer) clearInterval(timer); timer = 0; gameKey = ''; }

function build() {
  root = document.createElement('div');
  root.className = 'solo';
  root.innerHTML = '<div class="solo-top"></div><div class="solo-board"></div><div class="solo-tools"></div><div class="solo-over" hidden></div>';
  topEl = root.querySelector('.solo-top');
  board = root.querySelector('.solo-board');
  tools = root.querySelector('.solo-tools');
  over = root.querySelector('.solo-over');
  board.addEventListener('pointerdown', down);
  tools.addEventListener('click', toolClick);
  topEl.addEventListener('click', toolClick);
  over.addEventListener('click', toolClick);
  document.addEventListener('keydown', key);
  if (typeof ResizeObserver === 'function') { ro = new ResizeObserver(() => C && drawBoard()); ro.observe(board); }
}

const now = () => Date.now() + offset;
const elapsed = () => (C?.startAt ? Math.max(0, Math.min(C.limit, (now() - C.startAt) / 1000)) : 0);
const live = () => C && C.phase === 'play' && C.mine && !C.done && now() >= C.startAt;
const act = (m) => { if (live()) send({ type: 'move', m }); };

// ------------------------------------------------------------------ header, tools, overlays
function tickClock() {
  if (!C || !root.isConnected) return;
  const cl = topEl.querySelector('.solo-clock');
  if (cl) {
    const t = C.res?.solved ? C.res.secs : C.done ? C.res?.secs ?? elapsed() : elapsed();
    cl.textContent = clock(t);
    cl.classList.toggle('low', C.phase === 'play' && !C.done && C.limit - elapsed() <= 30);
  }
  const cd = over.querySelector('.count');
  if (cd) {
    const left = Math.ceil((C.startAt - now()) / 1000);
    if (left <= 0) draw(); else if (cd.textContent !== String(left)) { cd.textContent = String(left); bump(cd); }
  }
}

function bump(el, cls = 'bump') {
  if (reduce()) return;
  el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
}

function drawTop() {
  const c = C;
  const race = (c.race || []).map((r) => `<div class="rc ${r.done ? 'done' : ''} ${r.solved ? 'won' : ''}" title="${esc(r.name)}">
      <span class="av">${esc((r.name || '?')[0].toUpperCase())}</span>
      <span class="rt"><b>${esc(r.name)}</b><i class="mono">${r.solved ? clock(r.secs) : esc(r.label || '')}</i></span>
      ${r.pct != null ? `<span class="bar"><span style="width:${Math.max(4, r.pct)}%"></span></span>` : ''}</div>`).join('');
  const pen = c.res?.penalty ? `<span class="pen mono">+${c.res.penalty} s</span>` : '';
  topEl.innerHTML = `<div class="me"><div class="solo-clock mono">${clock(elapsed())}</div>
      <div class="prog">${esc(c.res?.label || (c.phase === 'ready' ? `${Math.round(c.limit / 60)} minute limit` : ''))} ${pen}</div></div>
    <div class="solo-race">${race}</div>
    ${live() ? '<button class="solo-stop" data-t="stop">Stop</button>' : ''}`;
}

function drawTools() {
  const v = C.mine;
  let h = '';
  if (!v || !live()) { tools.innerHTML = ''; return; }
  if (C.game === 'hive-hunt') {
    h = `<div class="seg" role="group" aria-label="Tap to"><button data-t="dig" class="${hiveMode === 'dig' ? 'on' : ''}">⛏️ Open</button><button data-t="flag" class="${hiveMode === 'flag' ? 'on' : ''}">🚩 Flag</button></div>
      <span class="mono cnt">🐝 ${v.hives - v.flags - v.stung} left</span>`;
  } else if (C.game === 'number-place') {
    const left = (k) => v.cells.filter((x) => x === k).length < v.n;
    h = `<div class="solo-pad n${v.n}">${Array.from({ length: v.n }, (_, i) => `<button data-t="num" data-v="${i + 1}" ${left(i + 1) ? '' : 'class="used"'}>${i + 1}</button>`).join('')}
      <button data-t="pencil" class="tool ${pencil ? 'on' : ''}" aria-label="Pencil marks">✏️</button><button data-t="num" data-v="0" class="tool" aria-label="Erase">⌫</button></div>`;
  } else if (C.game === 'klondike' && v.done) {
    h = '<button class="btn gold" data-t="auto">Send every card home</button>';
  } else if (C.game === 'freecell') {
    h = `<span class="mono cnt">Move up to ${v.max} ${v.max === 1 ? 'card' : 'cards'} at once</span>`;
  } else if (C.game === 'chip-stack') {
    h = '<span class="mono cnt">Swipe the table · arrow keys work too</span>';
  }
  tools.innerHTML = h;
}

function drawOver() {
  const c = C;
  if (c.phase === 'ready' || (c.phase === 'play' && now() < c.startAt)) {
    const counting = c.phase === 'play';
    over.hidden = false;
    over.innerHTML = `<div class="card-ov"><div class="gi">${ICON[c.game] || '★'}</div>${counting
      ? `<div class="count mono">${Math.max(1, Math.ceil((c.startAt - now()) / 1000))}</div><div class="s">Get ready…</div>`
      : `<div class="t">${(c.race || []).length ? 'Same puzzle for everyone' : 'Just you and the clock'}</div><div class="s">${c.day ? `Today's, the same for the family · ${esc(c.day)}` : 'A new one'} · ${Math.round(c.limit / 60)} min</div>`}</div>`;
    return;
  }
  const board2 = (c.extra?.daily?.rows || []);
  if (c.done && c.res) {
    over.hidden = false;
    const won = c.res.solved;
    const rows = board2.length ? `<div class="daily"><div class="dh">Today's ${esc(c.extra?.title || 'board')} · best first</div>${board2.slice(0, 5).map((r, i) => `<div class="dr"><span class="mono">${i + 1}</span><b>${esc(r.name)}</b><span class="mono">${r.solved ? clock(r.secs) : esc(r.label)}</span></div>`).join('')}</div>` : '';
    over.innerHTML = `<div class="card-ov small ${won ? 'won' : ''}"><div class="t">${won ? `Finished in <span class="mono">${clock(c.res.secs)}</span>` : esc(c.res.over && c.game === 'hive-hunt' ? 'A hive got you' : c.res.label)}</div>
      <div class="s">${won ? `${c.mine?.moves ?? 0} moves${c.res.penalty ? ` · includes +${c.res.penalty} s` : ''}` : c.game === 'chip-stack' ? 'Highest score wins' : 'Furthest along wins if nobody finishes'}</div>${rows}
      <button class="btn ghost sm" data-t="peek">See the board</button></div>`;
    if (won && !cheered) { cheered = true; confetti(); }
    return;
  }
  over.hidden = true; over.innerHTML = '';
}

function toolClick(e) {
  const b = e.target.closest('[data-t]');
  if (!b) return;
  const t = b.dataset.t;
  if (t === 'peek') { over.hidden = true; return; }
  if (t === 'stop') {
    if (b.classList.contains('armed')) send({ type: 'done' });
    else { b.classList.add('armed'); b.textContent = 'Stop? Tap again'; setTimeout(() => { if (b.isConnected) { b.classList.remove('armed'); b.textContent = 'Stop'; } }, 2500); }
    return;
  }
  if (t === 'dig' || t === 'flag') { hiveMode = t; drawTools(); return; }
  if (t === 'auto') return act({ t: 'auto' });
  if (t === 'pencil') { pencil = !pencil; drawTools(); return; }
  if (t === 'num') {
    const v = Number(b.dataset.v);
    if (npSel < 0 || !C.mine || C.mine.given[npSel]) { bump(b, 'shake'); return; }
    if (pencil && v) {
      const set = new Set(notes[npSel] || []);
      if (set.has(v)) set.delete(v); else set.add(v);
      notes[npSel] = [...set].sort();
      saveNotes(); drawBoard(); return;
    }
    lastTap = npSel;
    if (v === 0 && notes[npSel]?.length && !C.mine.cells[npSel]) { delete notes[npSel]; saveNotes(); drawBoard(); return; }
    act({ t: 'put', i: npSel, v });
  }
}
function saveNotes() { try { localStorage.setItem(`hr.notes.${C.seed}`, JSON.stringify(notes)); } catch {} }

function draw() {
  drawTop();
  drawTools();
  drawBoard();
  drawOver();
  // A wrong number (Number Place) bounces: shake the square and say why.
  if (C.flash && C.flash.n !== seenFlash) {
    seenFlash = C.flash.n;
    const cell = board.querySelector(`[data-i="${C.flash.at}"]`);
    if (cell) bump(cell, 'shake');
    toastIn(C.flash.text);
  }
}

function toastIn(text) {
  let t = root.querySelector('.solo-toast');
  if (!t) { t = document.createElement('div'); t.className = 'solo-toast'; root.appendChild(t); }
  t.textContent = text; t.classList.add('on');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2200);
}

function drawBoard() {
  const v = local || C.mine;
  if (!v) { board.innerHTML = ''; els.clear(); return; }
  if (v.kind === 'klondike' || v.kind === 'freecell' || v.kind === 'spider') return drawCards(v);
  if (v.kind === 'hive-hunt') return drawHive(v);
  if (v.kind === 'number-place') return drawNumbers(v);
  if (v.kind === 'slide-puzzle') return drawSlide(v);
  if (v.kind === 'chip-stack') return drawChips(v);
}

// ------------------------------------------------------------------ keyed pieces that glide
function piece(key, html, cls) {
  let el = els.get(key);
  const fresh = !el;
  if (!el) { el = document.createElement('div'); el.dataset.k = key; board.appendChild(el); els.set(key, el); }
  if (el._html !== html) { el.innerHTML = html; el._html = html; }
  if (cls !== undefined && el.className !== cls) el.className = cls;
  return [el, fresh];
}
function place(el, x, y, z, from) {
  if (from && !reduce()) {
    el.style.transition = 'none';
    el.style.transform = `translate(${from[0]}px,${from[1]}px)`;
    void el.offsetWidth;
    el.style.transition = '';
  }
  el.style.transform = `translate(${x}px,${y}px)`;
  el.style.zIndex = z;
  el._pos = [x, y];
}
function sweep(keep) {
  for (const [k, el] of els) if (!keep.has(k)) {
    els.delete(k);
    if (reduce()) el.remove(); else { el.style.zIndex = 0; setTimeout(() => el.remove(), 320); }
  }
}

// ------------------------------------------------------------------ cards
let geo = null;
function cardGeo(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 560;
  const n = v.tab.length;
  const gap = Math.max(3, Math.min(10, Math.round(W * 0.012)));
  const cw = Math.max(30, Math.min(92, Math.floor((W - gap * (n + 1)) / n)));
  const ch = Math.round(cw * 1.4);
  const ox = Math.round((W - (cw * n + gap * (n - 1))) / 2);
  return { W, H, n, gap, cw, ch, ox, x: (i) => ox + i * (cw + gap), top: gap, y0: gap + ch + Math.max(8, gap * 2) };
}

function drawCards(v) {
  const g = geo = cardGeo(v);
  board.style.setProperty('--card-w', `${g.cw}px`);
  board.style.setProperty('--card-h', `${g.ch}px`);
  board.style.setProperty('--cs', `${g.cw / 64}`);
  const keep = new Set();
  const slots = [];
  const stockXY = [g.x(0), g.top];
  const put = (key, card, x, y, z, extra = {}) => {
    keep.add(key);
    const face = card.back ? cardHTML(null, { emb: false }) : cardHTML(card);
    const [el, fresh] = piece(key, face, `sp ${card.back ? 'down' : 'up'} ${extra.cls || ''}`);
    el.dataset.from = extra.from || ''; el.dataset.n = extra.n || '';
    if (pending?.keys.includes(key)) return;
    place(el, x, y, z, fresh ? extra.start : null);
    if (fresh && !card.back && extra.flip && !reduce()) bump(el, 'flipin');
  };
  // Top row.
  if (v.kind === 'klondike') {
    slots.push(slot(g.x(0), g.top, v.stock ? '' : '↻', 'stock'));
    for (let k = 0; k < Math.min(3, v.stock); k++) put(`s:${k}`, { back: true }, g.x(0) + k * 2, g.top - k * 2, 10 + k, { cls: 'stock' });
    const w = v.draw === 3 ? v.waste : v.waste.slice(-2);
    w.forEach((c, i) => {
      put(`c:${c.id}`, c, g.x(1) + (v.draw === 3 ? i * Math.round(g.cw * 0.3) : 0), g.top, 20 + i, { from: i === w.length - 1 ? 'w' : '', n: 1, start: stockXY, flip: true, cls: i === w.length - 1 ? 'tap' : '' });
    });
    ['S', 'H', 'D', 'C'].forEach((s, i) => foundation(v, s, g.x(3 + i), put, slots));
  } else if (v.kind === 'freecell') {
    v.cells.forEach((c, i) => { slots.push(slot(g.x(i), g.top, '', 'cell')); if (c) put(`c:${c.id}`, c, g.x(i), g.top, 20, { from: `c${i}`, n: 1, cls: 'tap' }); });
    ['S', 'H', 'D', 'C'].forEach((s, i) => foundation(v, s, g.x(4 + i), put, slots));
  } else {
    slots.push(slot(g.x(0), g.top, v.stock ? '' : '', 'stock'));
    for (let k = 0; k < v.stock; k++) put(`s:${k}`, { back: true }, g.x(0) + k * 4, g.top, 10 + k, { cls: 'stock' });
    if (v.stock) slots.push(`<div class="slot-n mono" style="transform:translate(${g.x(0) + g.cw + 4 * v.stock}px,${g.top + g.ch / 2 - 10}px)">${v.stock}×</div>`);
    for (let k = 0; k < 8; k++) {
      const s = v.sets[k];
      if (!s) slots.push(slot(g.x(2 + k), g.top, '', 'set'));
      else put(`set:${k}`, { r: 'K', s, id: `set${k}` }, g.x(2 + k), g.top, 10 + k, { cls: 'done' });
    }
  }
  // Columns.
  const avail = g.H - g.y0 - 4;
  v.tab.forEach((t, i) => {
    slots.push(slot(g.x(i), g.y0, v.kind === 'klondike' ? 'K' : '', 'col'));
    const downs = t.filter((c) => c.back).length, ups = t.length - downs;
    const dOff = Math.max(5, Math.round(g.ch * 0.13));
    // Spread a column to use the room there is: roomy when short, squeezed (never below 16%) when long.
    let uOff = Math.round(g.ch * 0.38);
    if (ups > 1) uOff = Math.max(Math.round(g.ch * 0.16), Math.min(uOff, Math.floor((avail - g.ch - downs * dOff) / (ups - 1))));
    let y = g.y0;
    t.forEach((c, k) => {
      const key = c.back ? `d:${i}:${k}` : `c:${c.id}`;
      const run = !c.back;
      const dealt = v.kind === 'spider' && k === t.length - 1 && !els.has(key);
      put(key, c, g.x(i), y, 100 + k, { from: run ? `t${i}` : '', n: run ? t.length - k : '', start: dealt ? stockXY : null, flip: true, cls: run ? 'tap' : '' });
      y += c.back ? dOff : uOff;
    });
  });
  let layer = board.querySelector('.slots');
  if (!layer) { layer = document.createElement('div'); layer.className = 'slots'; board.prepend(layer); }
  layer.innerHTML = slots.join('');
  sweep(keep);
}
function slot(x, y, label, kind) { return `<div class="slot ${kind}" data-slot="${kind}" style="transform:translate(${x}px,${y}px)">${label}</div>`; }
function foundation(v, s, x, put, slots) {
  const f = v.found[s];
  slots.push(slot(x, geo.top, { S: '♠', H: '♥', D: '♦', C: '♣' }[s], `home s-${s}`));
  if (f.top) put(`c:${f.top.id}`, f.top, x, geo.top, 30 + f.n, { cls: 'home' });
}

// ------------------------------------------------------------------ pointer: tap or drag
let dragging = null;
function down(e) {
  if (!live()) return;
  const v = C.mine;
  if (v.kind === 'klondike' || v.kind === 'freecell' || v.kind === 'spider') return cardDown(e, v);
  if (v.kind === 'chip-stack') return swipeDown(e);
  const cell = e.target.closest('[data-i]');
  if (!cell) return;
  const i = Number(cell.dataset.i);
  if (v.kind === 'hive-hunt') return hiveDown(e, cell, i, v);
  if (v.kind === 'number-place') { npSel = i; drawBoard(); return; }
  if (v.kind === 'slide-puzzle') { lastTap = i; act({ t: 'slide', i }); }
}

function cardDown(e, v) {
  const el = e.target.closest('.sp');
  if (el?.classList.contains('stock') || (!el && e.target.closest('[data-slot="stock"]'))) {
    e.preventDefault();
    if (v.kind === 'klondike') act({ t: 'draw' }); else if (v.kind === 'spider') act({ t: 'deal' });
    return;
  }
  if (!el || !el.dataset.from) return;
  e.preventDefault();
  const from = el.dataset.from, n = Number(el.dataset.n) || 1;
  const keys = runKeys(v, from, n);
  const start = keys.map((k) => [k, els.get(k)?._pos]);
  dragging = { from, n, keys, start, x: e.clientX, y: e.clientY, moved: false, id: e.pointerId };
  const move = (ev) => {
    if (!dragging || ev.pointerId !== dragging.id) return;
    const dx = ev.clientX - dragging.x, dy = ev.clientY - dragging.y;
    if (!dragging.moved && Math.hypot(dx, dy) < 7) return;
    dragging.moved = true;
    for (const [k, p] of dragging.start) {
      const pe = els.get(k); if (!pe || !p) continue;
      pe.style.transition = 'none'; pe.style.zIndex = 900; pe.classList.add('lift');
      pe.style.transform = `translate(${p[0] + dx}px,${p[1] + dy}px)`;
    }
  };
  const up = (ev) => {
    if (!dragging || ev.pointerId !== dragging.id) return;
    window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    const d = dragging; dragging = null;
    for (const k of d.keys) { const pe = els.get(k); if (pe) { pe.style.transition = ''; pe.classList.remove('lift'); } }
    if (!d.moved) {
      const mv = bestDrop(v, v.kind, d.from, d.n);
      if (mv) act(mv); else for (const k of d.keys) bump(els.get(k), 'shake');
      return;
    }
    const to = dropTarget(ev, v);
    if (to && to !== d.from) {
      pending = { keys: d.keys };
      act({ t: 'mv', from: d.from, n: d.n, to });
      setTimeout(() => { if (pending) { pending = null; drawBoard(); } }, 700);
    } else drawBoard();
  };
  window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
}

function runKeys(v, from, n) {
  if (from === 'w') return [`c:${v.waste[v.waste.length - 1].id}`];
  if (/^c\d$/.test(from)) return [`c:${v.cells[Number(from[1])].id}`];
  const t = v.tab[Number(from.slice(1))];
  return t.slice(t.length - n).map((c) => `c:${c.id}`);
}

function dropTarget(ev, v) {
  const b = board.getBoundingClientRect();
  const x = ev.clientX - b.left, y = ev.clientY - b.top;
  const i = Math.max(0, Math.min(geo.n - 1, Math.floor((x - geo.ox + geo.gap / 2) / (geo.cw + geo.gap))));
  if (y < geo.y0 - 4) {
    if (v.kind === 'klondike' && i >= 3) return 'f';
    if (v.kind === 'freecell') return i >= 4 ? 'f' : `c${i}`;
    return null;
  }
  return `t${i}`;
}

// ------------------------------------------------------------------ Hive Hunt
let pressTimer = 0, pressed = false;
function hiveDown(e, cell, i, v) {
  e.preventDefault();
  pressed = false;
  clearTimeout(pressTimer);
  // Press and hold flags, whichever mode is on.
  pressTimer = setTimeout(() => { pressed = true; if (v.cells[i] === null || v.cells[i] === 'F') { lastTap = i; act({ t: 'flag', i }); navigator.vibrate?.(15); } }, 420);
  const up = () => {
    clearTimeout(pressTimer);
    cell.removeEventListener('pointerup', up); cell.removeEventListener('pointerleave', cancel);
    if (pressed) return;
    lastTap = i;
    if (hiveMode === 'flag' && (v.cells[i] === null || v.cells[i] === 'F')) act({ t: 'flag', i });
    else if (v.cells[i] === 'F') bump(cell, 'shake');
    else act({ t: 'dig', i });
  };
  const cancel = () => { clearTimeout(pressTimer); cell.removeEventListener('pointerup', up); };
  cell.addEventListener('pointerup', up); cell.addEventListener('pointerleave', cancel, { once: true });
}

function drawHive(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 520;
  const s = Math.max(24, Math.min(56, Math.floor(Math.min((W - 8 - (v.w - 1) * 2) / v.w, (H - 8 - (v.h - 1) * 2) / v.h))));
  let grid = board.querySelector('.hive');
  const prev = grid?._cells || [];
  if (!grid) { board.innerHTML = ''; els.clear(); grid = document.createElement('div'); grid.className = 'hive'; board.appendChild(grid); }
  grid.style.gridTemplateColumns = `repeat(${v.w}, ${s}px)`;
  grid.style.setProperty('--s', `${s}px`);
  if (grid.children.length !== v.w * v.h) grid.innerHTML = v.cells.map((_, i) => `<button class="hc" data-i="${i}"></button>`).join('');
  const ox = lastTap % v.w, oy = Math.floor(lastTap / v.w);
  v.cells.forEach((c, i) => {
    const el = grid.children[i];
    const was = prev[i];
    const cls = c === null ? 'hc shut' : c === 'F' ? 'hc shut flag' : c === 'H' ? 'hc stung' : c === 'h' ? 'hc shut showhive' : c === 'FH' ? 'hc shut flag right' : `hc open n${c}`;
    const txt = c === 'F' || c === 'FH' ? '🚩' : c === 'H' || c === 'h' ? '🐝' : c ? String(c) : i === v.start && c === 0 ? '🌼' : '';
    if (el.className.replace(/ (pop|shake|bump)/g, '') !== cls) el.className = cls;
    if (el.textContent !== txt) el.textContent = txt;
    el.style.setProperty('--d', '0ms');
    if (prev.length && was !== c && (was === null || was === undefined) && typeof c === 'number' && !reduce()) {
      const d = lastTap >= 0 ? Math.hypot((i % v.w) - ox, Math.floor(i / v.w) - oy) : 0;
      el.style.setProperty('--d', `${Math.min(500, Math.round(d * 35))}ms`);
      bump(el, 'pop');
    }
    if (prev.length && was !== c && (c === 'F' || c === 'H')) bump(el, c === 'H' ? 'shake' : 'bump');
  });
  if (prev.length && v.stung > (grid._stung || 0)) { bump(board, 'shake'); toastIn('Ouch! A hive. +30 seconds'); navigator.vibrate?.([30, 40, 30]); }
  grid._cells = [...v.cells]; grid._stung = v.stung;
}

// ------------------------------------------------------------------ Number Place
function drawNumbers(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 420;
  const s = Math.max(30, Math.min(64, Math.floor((Math.min(W, H) - 16 - v.n) / v.n)));
  let grid = board.querySelector('.np');
  if (!grid) { board.innerHTML = ''; els.clear(); grid = document.createElement('div'); grid.className = 'np'; board.appendChild(grid); }
  grid.style.gridTemplateColumns = `repeat(${v.n}, ${s}px)`;
  grid.style.setProperty('--s', `${s}px`);
  if (grid.children.length !== v.n * v.n) grid.innerHTML = v.cells.map((_, i) => `<button class="nc" data-i="${i}"></button>`).join('');
  const sel = npSel, sr = Math.floor(sel / v.n), sc = sel % v.n;
  const box = (i) => `${Math.floor(Math.floor(i / v.n) / v.bh)}:${Math.floor((i % v.n) / v.bw)}`;
  const selVal = sel >= 0 ? v.cells[sel] : 0;
  v.cells.forEach((val, i) => {
    const el = grid.children[i];
    const r = Math.floor(i / v.n), c = i % v.n;
    const peer = sel >= 0 && (r === sr || c === sc || box(i) === box(sel));
    const cls = ['nc', v.given[i] ? 'given' : 'mine', i === sel ? 'sel' : '', peer && i !== sel ? 'peer' : '', selVal && val === selVal ? 'same' : '',
      (c + 1) % v.bw === 0 && c < v.n - 1 ? 'br' : '', (r + 1) % v.bh === 0 && r < v.n - 1 ? 'bb' : ''].filter(Boolean).join(' ');
    const html = val ? String(val) : notes[i]?.length ? `<span class="notes n${v.n}">${Array.from({ length: v.n }, (_, k) => `<i>${notes[i].includes(k + 1) ? k + 1 : ''}</i>`).join('')}</span>` : '';
    const was = el._v;
    if (el.className.replace(/ (pop|shake|bump)/g, '') !== cls) el.className = cls;
    if (el._html !== html) { el.innerHTML = html; el._html = html; }
    if (was !== undefined && val && was !== val && !v.given[i]) { bump(el, 'pop'); if (notes[i]) { delete notes[i]; saveNotes(); } }
    el._v = val;
  });
}

// ------------------------------------------------------------------ Slide Puzzle
function drawSlide(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 420;
  const gap = 6;
  const s = Math.floor(Math.min(W - 16, H - 16, 420) / v.n);
  const ox = Math.round((W - s * v.n) / 2), oy = Math.max(8, Math.round((H - s * v.n) / 2));
  const keep = new Set();
  let frame = board.querySelector('.slframe');
  if (!frame) { frame = document.createElement('div'); frame.className = 'slframe'; board.prepend(frame); }
  frame.style.cssText = `width:${s * v.n + gap}px;height:${s * v.n + gap}px;transform:translate(${ox - gap / 2}px,${oy - gap / 2}px)`;
  v.tiles.forEach((t, i) => {
    if (!t) return;
    const key = `t:${t}`; keep.add(key);
    const home = (t - 1) === i;
    const row = Math.floor((t - 1) / v.n);
    const [el] = piece(key, `<span>${t}</span>`, `stile r${row} ${home ? 'home' : ''}`);
    el.dataset.i = i;
    el.style.width = el.style.height = `${s - gap}px`;
    place(el, ox + (i % v.n) * s, oy + Math.floor(i / v.n) * s, 10);
  });
  sweep(keep);
}

// ------------------------------------------------------------------ Chip Stack
let swipe = null;
function swipeDown(e) {
  e.preventDefault();
  swipe = { x: e.clientX, y: e.clientY, id: e.pointerId };
  const up = (ev) => {
    if (!swipe || ev.pointerId !== swipe.id) return;
    window.removeEventListener('pointerup', up);
    const dx = ev.clientX - swipe.x, dy = ev.clientY - swipe.y; swipe = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    chipSwipe(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  };
  window.addEventListener('pointerup', up);
}
function chipSwipe(dir) {
  const v = local || C.mine;
  if (!live() || !v) return;
  const r = shift(v.grid, v.ids, dir);
  if (!r.moved) { bump(board.querySelector('.chipfelt') || board, `nudge-${dir}`); return; }
  // Slide right away; the server's answer adds the new chip.
  local = { ...v, grid: r.grid, ids: r.ids, score: v.score + r.gained, merges: r.merges, fresh: -1, gone: r.gone };
  drawBoard();
  send({ type: 'move', m: { t: 'swipe', dir } });
}
const CHIP = { 2: 'c2', 4: 'c4', 8: 'c8', 16: 'c16', 32: 'c32', 64: 'c64', 128: 'c128', 256: 'c256', 512: 'c512', 1024: 'c1024', 2048: 'c2048' };
function drawChips(v) {
  const W = board.clientWidth || 360, H = board.clientHeight || 420;
  const s = Math.floor(Math.min(W - 16, H - 16, 440) / 4);
  const ox = Math.round((W - s * 4) / 2), oy = Math.max(8, Math.round((H - s * 4) / 2));
  let felt = board.querySelector('.chipfelt');
  if (!felt) { felt = document.createElement('div'); felt.className = 'chipfelt'; felt.innerHTML = Array.from({ length: 16 }, () => '<i></i>').join(''); board.prepend(felt); }
  felt.style.cssText = `width:${s * 4}px;height:${s * 4}px;transform:translate(${ox}px,${oy}px);--s:${s}px`;
  const keep = new Set();
  const at = (i) => [ox + (i % 4) * s, oy + Math.floor(i / 4) * s];
  v.grid.forEach((val, i) => {
    if (!val) return;
    const key = `ch:${v.ids[i]}`; keep.add(key);
    const [el, fresh] = piece(key, `<span>${val}</span>`, `schip ${CHIP[val] || 'cbig'}`);
    el.style.width = el.style.height = `${s}px`;
    place(el, ...at(i), 10);
    if (v.merges?.includes(i) && el._val && el._val !== val) bump(el, 'pop');
    else if (fresh && els.size > 2) bump(el, 'appear');
    el._val = val;
  });
  // Chips that stacked into another glide onto it before they go.
  for (const [gid, into] of v.gone || []) {
    const el = els.get(`ch:${gid}`), dest = els.get(`ch:${into}`);
    if (el && dest?._pos) { place(el, ...dest._pos, 5); }
  }
  sweep(keep);
}

function key(e) {
  if (!C || !root.isConnected || !live()) return;
  if (e.target.closest?.('input, textarea')) return;
  const dirs = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
  const v = C.mine;
  if (v.kind === 'chip-stack' && dirs[e.key]) { e.preventDefault(); chipSwipe(dirs[e.key]); }
  else if (v.kind === 'slide-puzzle' && dirs[e.key]) {
    e.preventDefault();
    const g = v.tiles.indexOf(0), n = v.n;
    const d = { up: n, down: -n, left: 1, right: -1 }[dirs[e.key]];
    const i = g + d;
    if (i >= 0 && i < n * n && (Math.abs(d) === n || Math.floor(i / n) === Math.floor(g / n))) act({ t: 'slide', i });
  } else if (v.kind === 'number-place' && npSel >= 0 && /^[0-9]$/.test(e.key)) {
    const val = Number(e.key);
    if (val <= v.n && !v.given[npSel]) act({ t: 'put', i: npSel, v: val });
  } else if (v.kind === 'number-place' && (e.key === 'Backspace' || e.key === 'Delete') && npSel >= 0) act({ t: 'put', i: npSel, v: 0 });
}

// ------------------------------------------------------------------ cheer
function confetti() {
  if (reduce() || typeof document === 'undefined') return;
  const colors = ['#f2cf6b', '#86c9bb', '#9dbbe8', '#bfb0e3', '#e6b3c8', '#f0a15b'];
  for (let k = 0; k < 48; k++) {
    const d = document.createElement('i');
    d.className = 'confetto';
    d.style.background = colors[k % colors.length];
    d.style.left = `${50 + (Math.random() * 20 - 10)}%`;
    root.appendChild(d);
    const a = Math.random() * Math.PI * 2, r = 120 + Math.random() * 220;
    d.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r - 120}px) rotate(${Math.random() * 720}deg)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${Math.cos(a) * r * 1.1}px,${Math.sin(a) * r + 260}px) rotate(${Math.random() * 900}deg)`, opacity: 0 },
    ], { duration: 1600 + Math.random() * 600, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }).onfinish = () => d.remove();
  }
}

const _test = { cardMoves, maxRun, canMove };

return { mountSolo, unmountSolo, _test };
})();

// ---- public/solo-hive.js
const __m6 = (() => {
const { SoloError, seeded } = __m3;
// Hive Hunt: uncover every safe patch of the meadow without poking a hidden beehive.
// A number tells how many hives touch that patch (corners count). Shared by server and phones.
// Everyone in a race gets the same meadow and the same flower patch already open, so nobody's
// first tap is a guess. Poking a hive stings: +30 seconds (or the game ends, if chosen).

const SIZES = {
  small: { w: 8, h: 10, hives: 10, par: 70 },
  medium: { w: 9, h: 13, hives: 20, par: 150 },
  big: { w: 10, h: 16, hives: 32, par: 300 },
};
const STING_SECONDS = 30;
const fail = (m) => { throw new SoloError(m); };

function around(w, h, i) {
  const x = i % w, y = Math.floor(i / w), out = [];
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    if (!dx && !dy) continue;
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < w && ny < h) out.push(ny * w + nx);
  }
  return out;
}

function open(p, start) {
  const stack = [start];
  while (stack.length) {
    const i = stack.pop();
    if (p.open[i] || p.hive[i]) continue;
    p.open[i] = 1; p.flag[i] = 0;
    if (p.num[i] === 0) for (const j of around(p.w, p.h, i)) if (!p.open[j]) stack.push(j);
  }
}

const hive = {
  id: 'hive-hunt',
  deal(seed, opts = {}) {
    const S = SIZES[opts.size] || SIZES.small;
    const rand = seeded(seed);
    const { w, h } = S, n = w * h;
    // The flower patch: a spot near the middle that, with everything around it, stays hive-free.
    const sx = Math.floor(w / 2) - 1 + rand.int(3), sy = Math.floor(h / 2) - 1 + rand.int(3);
    const start = sy * w + sx;
    const keep = new Set([start, ...around(w, h, start)]);
    const spots = [];
    for (let i = 0; i < n; i++) if (!keep.has(i)) spots.push(i);
    const hiveArr = Array(n).fill(0);
    for (let k = 0; k < S.hives; k++) { const j = rand.int(spots.length); hiveArr[spots.splice(j, 1)[0]] = 1; }
    const num = Array.from({ length: n }, (_, i) => around(w, h, i).filter((j) => hiveArr[j]).length);
    const p = { kind: 'hive-hunt', size: opts.size in SIZES ? opts.size : 'small', w, h, hives: S.hives, hive: hiveArr, num, open: Array(n).fill(0), flag: Array(n).fill(0), stung: [], start, moves: 0, gameOver: opts.stings === 'end' };
    open(p, start);
    return p;
  },
  apply(p, mv) {
    const i = Math.floor(Number(mv.i));
    if (!(i >= 0 && i < p.w * p.h)) fail('Tap a patch of the meadow.');
    if (p.lost) fail('A hive got you. This meadow is over.');
    if (mv.t === 'flag') {
      if (p.open[i]) fail('That patch is already open.');
      p.flag[i] = p.flag[i] ? 0 : 1; p.moves++;
      return;
    }
    if (mv.t === 'dig') {
      if (p.flag[i]) fail('Take the flag off first (tap and hold, or switch to digging).');
      if (p.open[i]) {
        // Tapping an open number whose hives are all flagged opens everything else around it.
        const nb = around(p.w, p.h, i);
        const flags = nb.filter((j) => p.flag[j] || p.stung.includes(j)).length;
        if (!p.num[i] || flags !== p.num[i]) fail(p.num[i] ? `Flag ${p.num[i]} ${p.num[i] === 1 ? 'hive' : 'hives'} around this number first, then tap it to open the rest.` : 'That patch is already open.');
        p.moves++;
        for (const j of nb) if (!p.open[j] && !p.flag[j] && !p.stung.includes(j)) poke(p, j);
        return;
      }
      p.moves++;
      poke(p, i);
      return;
    }
    fail('Unknown move.');
  },
  redact(p) {
    const n = p.w * p.h;
    const cells = Array.from({ length: n }, (_, i) => (p.stung.includes(i) ? 'H' : p.open[i] ? p.num[i] : p.flag[i] ? 'F' : null));
    if (p.lost || isClear(p)) for (let i = 0; i < n; i++) if (p.hive[i] && cells[i] !== 'H') cells[i] = p.flag[i] ? 'FH' : 'h';
    return { kind: 'hive-hunt', w: p.w, h: p.h, hives: p.hives, cells, start: p.start, stung: p.stung.length, flags: p.flag.reduce((a, b) => a + b, 0), lost: !!p.lost, moves: p.moves };
  },
  result(p) {
    const safe = p.w * p.h - p.hives;
    const got = p.open.reduce((a, b) => a + b, 0);
    return { solved: got === safe && !p.lost, prog: got, of: safe, label: `${got} of ${safe} patches open`, penalty: p.stung.length * STING_SECONDS, over: !!p.lost };
  },
  hint(p) { return hiveHint(p); },
  par: (o = {}) => (SIZES[o.size] || SIZES.small).par,
};

function poke(p, i) {
  if (p.hive[i]) {
    if (!p.stung.includes(i)) p.stung.push(i);
    p.flag[i] = 0;
    if (p.gameOver) p.lost = true;
    return;
  }
  open(p, i);
}

function isClear(p) { return p.open.reduce((a, b) => a + b, 0) === p.w * p.h - p.hives; }

/** A sure move from what's visible: a patch that must be safe, or a hive that must be flagged. */
function hiveHint(p) {
  const v = p.cells ? p : hive.redact(p);
  const { w, h, cells } = v;
  const shut = (j) => cells[j] === null;
  const known = (j) => cells[j] === 'F' || cells[j] === 'H';
  for (let i = 0; i < w * h; i++) {
    const c = cells[i];
    if (typeof c !== 'number' || !c) continue;
    const nb = around(w, h, i);
    const hidden = nb.filter(shut), marked = nb.filter(known).length;
    if (!hidden.length) continue;
    if (marked === c) return { t: 'dig', i: hidden[0] };
    if (marked + hidden.length === c) return { t: 'flag', i: hidden[0] };
  }
  return null;
}

return { SIZES, STING_SECONDS, around, hive, hiveHint };
})();

// ---- public/solo-numbers.js
const __m7 = (() => {
const { SoloError, seeded, shuffled } = __m3;
// Number Place: fill the grid so every row, every column and every box has each number once.
// Sizes: 4×4 (boxes of 2×2, for little ones), 6×6 (2×3) and 9×9 (3×3). Every puzzle has exactly
// one answer. A wrong number bounces off and adds 10 seconds. Shared by server and phones.

const GRIDS = {
  4: { n: 4, bw: 2, bh: 2, clues: { easy: 8, hard: 6 }, par: { easy: 40, hard: 60 } },
  6: { n: 6, bw: 3, bh: 2, clues: { easy: 18, hard: 13 }, par: { easy: 120, hard: 200 } },
  9: { n: 9, bw: 3, bh: 3, clues: { easy: 38, hard: 28 }, par: { easy: 420, hard: 720 } },
};
const WRONG_SECONDS = 10;
const fail = (m) => { throw new SoloError(m); };

function peers(G) {
  const { n, bw, bh } = G, out = [];
  for (let i = 0; i < n * n; i++) {
    const r = Math.floor(i / n), c = i % n, set = new Set();
    for (let k = 0; k < n; k++) { set.add(r * n + k); set.add(k * n + c); }
    const br = r - (r % bh), bc = c - (c % bw);
    for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) set.add((br + y) * n + bc + x);
    set.delete(i);
    out.push([...set]);
  }
  return out;
}
const PEERS = Object.fromEntries(Object.keys(GRIDS).map((k) => [k, peers(GRIDS[k])]));

/** Count answers up to `limit` (backtracking, fewest options first). */
function countSolutions(grid, G, limit = 2, fill = null) {
  const n = G.n, P = PEERS[n], g = [...grid];
  let count = 0;
  const go = () => {
    let best = -1, bestOpts = null;
    for (let i = 0; i < n * n; i++) {
      if (g[i]) continue;
      const used = new Set(P[i].map((j) => g[j]));
      const opts = [];
      for (let v = 1; v <= n; v++) if (!used.has(v)) opts.push(v);
      if (!opts.length) return;
      if (!bestOpts || opts.length < bestOpts.length) { best = i; bestOpts = opts; if (opts.length === 1) break; }
    }
    if (best < 0) { count++; if (fill && count === 1) fill.push(...g); return; }
    for (const v of fill && fill.rand ? shuffled(bestOpts, fill.rand) : bestOpts) { g[best] = v; go(); if (count >= limit) return; }
    g[best] = 0;
  };
  go();
  return count;
}

const numbers = {
  id: 'number-place',
  deal(seed, opts = {}) {
    const G = GRIDS[Number(opts.grid)] || GRIDS[4];
    const level = opts.level === 'hard' ? 'hard' : 'easy';
    const rand = seeded(seed);
    const n = G.n;
    const sol = [];
    sol.rand = rand;
    countSolutions(Array(n * n).fill(0), G, 1, sol);
    const answer = sol.slice(0, n * n);
    // Take numbers away while the puzzle still has only one answer.
    const given = [...answer];
    let left = n * n;
    for (const i of shuffled([...Array(n * n).keys()], rand)) {
      if (left <= G.clues[level]) break;
      const keep = given[i]; given[i] = 0;
      if (countSolutions(given, G, 2) !== 1) given[i] = keep; else left--;
    }
    return { kind: 'number-place', n, bw: G.bw, bh: G.bh, grid: Number(opts.grid) in GRIDS ? Number(opts.grid) : 4, level, answer, given, cells: [...given], wrong: 0, moves: 0 };
  },
  apply(p, mv) {
    if (mv.t !== 'put') fail('Unknown move.');
    const i = Math.floor(Number(mv.i)), v = Math.floor(Number(mv.v));
    if (!(i >= 0 && i < p.n * p.n)) fail('Tap a square.');
    if (p.given[i]) fail('That number was there from the start.');
    if (!(v >= 0 && v <= p.n)) fail(`Use 1 to ${p.n}.`);
    p.moves++;
    if (v === 0) { p.cells[i] = 0; return; }
    if (p.answer[i] !== v) {
      p.wrong++;
      const clash = PEERS[p.n][i].some((j) => p.cells[j] === v);
      const err = new SoloError(clash ? `There's already a ${v} in that row, column or box. +${WRONG_SECONDS} seconds.` : `${v} doesn't go there. +${WRONG_SECONDS} seconds.`);
      err.counted = true; // the mistake still counts, so the server keeps the change
      throw err;
    }
    p.cells[i] = v;
  },
  redact(p) {
    return { kind: 'number-place', n: p.n, bw: p.bw, bh: p.bh, given: p.given, cells: p.cells, wrong: p.wrong, moves: p.moves, solved: p.cells.every((v, i) => v === p.answer[i]) };
  },
  result(p) {
    const blanks = p.given.filter((v) => !v).length;
    const got = p.cells.filter((v, i) => !p.given[i] && v === p.answer[i]).length;
    return { solved: got === blanks, prog: got, of: blanks, label: `${got} of ${blanks} squares filled`, penalty: p.wrong * WRONG_SECONDS };
  },
  hint(p) {
    // A square with only one number left that fits.
    const P = PEERS[p.n];
    for (let i = 0; i < p.n * p.n; i++) {
      if (p.cells[i]) continue;
      const used = new Set(P[i].map((j) => p.cells[j]));
      const opts = [];
      for (let v = 1; v <= p.n; v++) if (!used.has(v)) opts.push(v);
      if (opts.length === 1) return { t: 'put', i, v: opts[0] };
    }
    const i = p.cells.findIndex((v) => !v);
    return i < 0 ? null : p.answer ? { t: 'put', i, v: p.answer[i] } : null;
  },
  par: (o = {}) => (GRIDS[Number(o.grid)] || GRIDS[4]).par[o.level === 'hard' ? 'hard' : 'easy'],
};

const peersOf = (n) => PEERS[n];

return { GRIDS, WRONG_SECONDS, countSolutions, numbers, peersOf };
})();

// ---- public/solo-slide.js
const __m8 = (() => {
const { SoloError, seeded } = __m3;
// Slide Puzzle: slide the numbered tiles back into order, 1 in the top left, gap in the bottom right.
// Tap any tile in the gap's row or column and the whole line slides. Shared by server and phones.

const BOARDS = { 3: { par: 60 }, 4: { par: 200 } };
const fail = (m) => { throw new SoloError(m); };

function slideLine(tiles, n, i) {
  const g = tiles.indexOf(0);
  const gx = g % n, gy = Math.floor(g / n), x = i % n, y = Math.floor(i / n);
  if (i === g || (gx !== x && gy !== y)) return false;
  const step = gx === x ? (y > gy ? n : -n) : (x > gx ? 1 : -1);
  for (let k = g; k !== i; k += step) tiles[k] = tiles[k + step];
  tiles[i] = 0;
  return true;
}

const slide = {
  id: 'slide-puzzle',
  deal(seed, opts = {}) {
    const n = Number(opts.board) === 4 ? 4 : 3;
    const rand = seeded(seed);
    const tiles = [...Array(n * n).keys()].map((k) => (k + 1) % (n * n));
    // Scramble with real slides, so every board can be solved.
    let last = -1;
    for (let k = 0; k < (n === 3 ? 120 : 400); k++) {
      const g = tiles.indexOf(0);
      const opts2 = [];
      for (let i = 0; i < n * n; i++) if (i !== g && i !== last && (i % n === g % n || Math.floor(i / n) === Math.floor(g / n)) && Math.abs(i - g) !== 0 && (Math.abs((i % n) - (g % n)) + Math.abs(Math.floor(i / n) - Math.floor(g / n))) === 1) opts2.push(i);
      const i = opts2[rand.int(opts2.length)];
      slideLine(tiles, n, i);
      last = g;
    }
    if (tiles.every((t, k) => t === (k + 1) % (n * n))) { slideLine(tiles, n, tiles.indexOf(0) - 1); }
    return { kind: 'slide-puzzle', n, tiles, moves: 0 };
  },
  apply(p, mv) {
    if (mv.t !== 'slide') fail('Unknown move.');
    const i = Math.floor(Number(mv.i));
    if (!(i >= 0 && i < p.n * p.n)) fail('Tap a tile.');
    if (!slideLine(p.tiles, p.n, i)) fail('Tap a tile in the same row or column as the gap.');
    p.moves++;
  },
  redact(p) { return { kind: 'slide-puzzle', n: p.n, tiles: p.tiles, moves: p.moves }; },
  result(p) {
    const N = p.n * p.n;
    const got = p.tiles.filter((t, k) => t && t === k + 1).length;
    return { solved: got === N - 1, prog: got, of: N - 1, label: `${got} of ${N - 1} tiles in place` };
  },
  hint(p) {
    // Not a solver: the tile that belongs in the first wrong spot, nudged toward the gap.
    const n = p.n, g = p.tiles.indexOf(0);
    const near = [];
    for (let i = 0; i < n * n; i++) if (Math.abs((i % n) - (g % n)) + Math.abs(Math.floor(i / n) - Math.floor(g / n)) === 1) near.push(i);
    return near.length ? { t: 'slide', i: near[0] } : null;
  },
  par: (o = {}) => (BOARDS[Number(o.board)] || BOARDS[3]).par,
};

return { BOARDS, slide };
})();

// ---- scripts/scorekeeper-solo/entry.js
const __m0 = (() => {
const { mountSolo, unmountSolo } = __m1;
const { hive } = __m6;
const { numbers } = __m7;
const { slide } = __m8;
const { chips } = __m5;
const { klondike, freecell, spider } = __m4;
// The scorekeeper's "Play on this phone" puzzles: Hive Hunt, Number Place, Slide Puzzle and
// Chip Stack, on the very same rules and board as House Rules. Built into the scorekeeper's
// solo-puzzles.js by scripts/scorekeeper-solo/build.mjs; don't edit that copy by hand.
// window.SoloPuzzles.play(container, { game, options, seed, limit, onDone(result) })
//   result: { solved, secs, prog, of, label, points }

const ENGINES = { 'hive-hunt': hive, 'number-place': numbers, 'slide-puzzle': slide, 'chip-stack': chips, klondike, freecell, spider };

/** Points for the scorekeeper: a finish scores 100 plus every second left; otherwise 1 per percent done. Chip Stack scores its points. */
function pointsFor(game, r, limit) {
  if (game === 'chip-stack') return r.prog;
  if (r.solved) return 100 + Math.max(0, Math.floor(limit - r.secs));
  return r.of ? Math.min(99, Math.floor((100 * r.prog) / r.of)) : 0;
}

function play(container, o) {
  const E = ENGINES[o.game];
  const p = E.deal(o.seed, o.options || {});
  const limit = o.limit || 300;
  let phase = 'play', startAt = Date.now() + 3000, doneAt = null, flash = null, finished = false;
  container.textContent = '';
  const box = document.createElement('div');
  box.className = 'sk-solo';
  container.appendChild(box);
  const el = () => Math.max(0, Math.min(limit, (Date.now() - startAt) / 1000));
  const res = () => { const r = E.result(p); return { ...r, secs: (doneAt ?? el()) + (r.penalty || 0) }; };
  function push() {
    mountSolo(box, { type: 'solo', game: E.id, phase, startAt, serverNow: Date.now(), limit, day: null, seed: o.seed, options: o.options || {},
      mine: E.redact(p), res: res(), done: doneAt != null, flash, race: [] }, onAction, {});
  }
  function end() {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    const r = res();
    setTimeout(() => { unmountSolo(); o.onDone?.({ ...r, points: pointsFor(E.id, r, limit) }); }, r.solved ? 1600 : 900);
  }
  function onAction(a) {
    if (a.type === 'done') { doneAt = el(); push(); end(); return; }
    if (a.type !== 'move' || doneAt != null) return;
    if (Date.now() < startAt) return;
    try { E.apply(p, a.m); flash = null; }
    catch (e) { if (e.counted) flash = { text: e.message, n: (flash?.n || 0) + 1, at: a.m.i }; else { flash = null; } }
    const r = E.result(p);
    if (r.solved || r.over) doneAt = el();
    push();
    if (doneAt != null) end();
  }
  const timer = setInterval(() => { if (doneAt == null && el() >= limit) { doneAt = limit; push(); end(); } }, 500);
  push();
}

window.SoloPuzzles = { play, pointsFor, games: Object.keys(ENGINES) };

return { pointsFor };
})();
})();
