/* GENERATED from house-rules public/table-looks.js by scripts/sync-table-looks.mjs. Edit it there, then rerun. */
(function () {
// Custom card tables and decks (Dave, Dec 10): people make their own table and deck in Looks, and whoever starts a
// game brings theirs, so everyone at that game sees the same table. Shared by the server (checks what people save)
// and the phone (draws it). Kept in step with the scorekeeper's copy (table-looks.js there).
//
// A table:  { id: 'my-…', name, felt: '#rrggbb', pattern, edge, mark }
// A deck:   { id: 'my-…', name, back: { color: '#rrggbb', pattern, mark, photo? }, paper, face }
// mark:     null | { k: 'text', v: 'DF' } (1-3 letters or digits) | { k: 'emoji', v: '🐶' } (one from MARK_EMOJI)
// Who wins at a table, top first: an admin-only look (ADMIN_LOOKS) while its owner is seated with it switched on;
// the look of whoever started the game; each person's own pick (solo, practice, or "Use my own look").

const TABLE_COLORS = ['#1f5a40', '#0f6b4a', '#1f6b6b', '#1f4d7a', '#1b3f8f', '#22283a', '#0d1b3a', '#3b1f5e',
  '#5a2f6b', '#6a2333', '#8a1c2b', '#7a5a2e', '#5a3a22', '#6e5a1c', '#3c4247', '#17181a'];
const BACK_COLORS = ['#9e1f2a', '#c8462e', '#d6a13a', '#20563c', '#1f6b6b', '#1f3a6b', '#2563c9', '#3b1f5e',
  '#7a2f7a', '#d0587e', '#5a3a22', '#17181a'];

// Each pattern is a background layer drawn over the table's own color: [image, size].
const PATTERNS = [
  { id: 'plain', name: 'Plain', layers: [] },
  { id: 'wood', name: 'Wood', layers: [['repeating-linear-gradient(0deg, rgba(0,0,0,.12) 0 3px, transparent 3px 11px, rgba(255,255,255,.05) 11px 13px, transparent 13px 19px)', 'auto']] },
  { id: 'stripes', name: 'Stripes', layers: [['repeating-linear-gradient(90deg, transparent 0 22px, rgba(255,255,255,.07) 22px 24px)', 'auto']] },
  { id: 'dots', name: 'Dots', layers: [['radial-gradient(rgba(255,255,255,.09) 2px, transparent 2.5px)', '18px 18px']] },
  { id: 'diamonds', name: 'Diamonds', layers: [['repeating-linear-gradient(45deg, transparent 0 14px, rgba(255,255,255,.06) 14px 16px)', 'auto'], ['repeating-linear-gradient(-45deg, transparent 0 14px, rgba(255,255,255,.06) 14px 16px)', 'auto']] },
  { id: 'stars', name: 'Stars', layers: [['radial-gradient(rgba(255,255,255,.35) 1px, transparent 1.5px)', '23px 29px'], ['radial-gradient(rgba(255,255,255,.2) 1px, transparent 1.5px)', '31px 37px']] },
];
const EDGES = [
  { id: 'none', name: 'None', css: null },
  { id: 'dark', name: 'Dark', css: 'rgba(0,0,0,.4)' },
  { id: 'gold', name: 'Gold', css: '#c9a24a' },
];
const BACK_PATTERNS = [
  { id: 'color', name: 'Color' },
  { id: 'stripes', name: 'Stripes' },
  { id: 'dots', name: 'Dots' },
  { id: 'check', name: 'Checks' },
  { id: 'photo', name: 'Photo' },
];
const PAPERS = [
  { id: 'white', name: 'White', css: '#ffffff' },
  { id: 'cream', name: 'Cream', css: '#f6efdd' },
  { id: 'night', name: 'Night', css: '#22252b' },
];
const MARK_EMOJI = ['🐶', '🐱', '🦊', '🐻', '🦁', '🐸', '🦄', '🐉', '⭐', '❤️', '🍀', '🔥', '⚡', '🌙', '👑', '🎲', '🏈', '⚽', '🍕', '🚀'];
const FACE_IDS = ['classic', 'jumbo', 'modern', 'four'];

/** The table and deck makers open after this many games with people (admins always). Then making is free. */
const MAKER_UNLOCK = { k: 'games', n: 10 };
/** Each person keeps up to this many of each. */
const MAX_OWN = 3;
/** Photo backs: a JPEG data URL this big at most, already shrunk on the phone. Grown-ups only. */
const PHOTO_MAX = 48 * 1024;

// ---------- Warlord's table (the house admin's own look, Dave Dec 10) ----------
// Its pattern, rail and back are only in these admin lists, never in PATTERNS, EDGES or BACK_PATTERNS, so nobody
// can pick them in the makers (cleanTable and cleanDeck only take ids from the public lists).
const svgURL = (svg) => `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}')`;
const SKULL = (cx, cy, s, bone = '#ecebe6', ink = '#17181a') => `<g transform="translate(${cx} ${cy}) scale(${s})"><path d="M-14 2C-14 -12 -7 -18 0 -18S14 -12 14 2C14 7 11 9 9 10V15H-9V10C-11 9 -14 7 -14 2Z" fill="${bone}" stroke="${ink}" stroke-width="1.6"/><ellipse cx="-6" cy="0" rx="4.4" ry="4.8" fill="${ink}"/><ellipse cx="6" cy="0" rx="4.4" ry="4.8" fill="${ink}"/><path d="M0 5L-2.4 9H2.4Z" fill="${ink}"/><path d="M-5 11V15M-1.7 11V15M1.7 11V15M5 11V15" stroke="${ink}" stroke-width="1.2"/></g>`;
const BULLET = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-3.5" y="-2" width="7" height="16" rx="1" fill="#e9b949" stroke="#9c7420" stroke-width=".8"/><path d="M-3.5 -2C-3.5 -9 0 -13 0 -13S3.5 -9 3.5 -2Z" fill="#c98a4a" stroke="#8a5a2b" stroke-width=".8"/><rect x="-3.5" y="11" width="7" height="2" fill="#9c7420"/></g>`;
/** Warlord's card back: a hazard-striped frame, a red glow, a skull over two crossed bullets. */
const WARLORD_BACK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 100" preserveAspectRatio="none"><defs><pattern id="hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#17181a"/></pattern></defs><rect width="70" height="100" fill="#f2c230"/><rect width="70" height="100" fill="url(#hz)"/><rect x="5" y="5" width="60" height="90" rx="4" fill="#141518"/><circle cx="35" cy="50" r="22" fill="#ff3b30" opacity=".18"/>${BULLET(22.5, 57.5, -40, 1.25)}${BULLET(47.5, 57.5, 40, 1.25)}${SKULL(35, 48, 1.05)}<text x="35" y="88" text-anchor="middle" font-family="Impact,Arial Black,sans-serif" font-size="9" fill="#f2c230">WARLORD</text></svg>`;
const ADMIN_PATTERNS = [
  // Drifting smoke over near-black, a faint skull in the middle. [image, size, repeat, position].
  { id: 'smoke', name: 'Smoke', layers: [
    [svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${SKULL(60, 60, 2.6, '#ffffff', '#0d0e10')}</svg>`).replace('%3Csvg', '%3Csvg%20opacity%3D%220.07%22'), 'min(60%, 360px) auto', 'no-repeat', 'center'],
    ['radial-gradient(ellipse 45% 30% at 22% 30%, rgba(140,146,156,.22), transparent 70%)', 'auto', 'no-repeat', '0 0'],
    ['radial-gradient(ellipse 40% 26% at 78% 66%, rgba(140,146,156,.18), transparent 70%)', 'auto', 'no-repeat', '0 0'],
    ['radial-gradient(ellipse 30% 20% at 55% 18%, rgba(255,59,48,.10), transparent 70%)', 'auto', 'no-repeat', '0 0'],
    ['radial-gradient(ellipse 50% 30% at 40% 88%, rgba(140,146,156,.14), transparent 70%)', 'auto', 'no-repeat', '0 0'],
  ] },
];
const ADMIN_EDGES = [{ id: 'hazard', name: 'Hazard', css: '#f2c230' }];

/**
 * Looks only one person may use (the admin's Warlord). Each: { id, name, admin: true, table: {…}, deck: {…} }.
 * When its owner is seated and has it on (prefs.adminLook, on unless switched off), it wins over everyone's picks.
 */
const ADMIN_LOOKS = [{
  id: 'warlord', name: 'Warlord', admin: true,
  table: { id: 'warlord', name: 'Warlord', felt: '#0d0e10', pattern: 'smoke', edge: 'hazard', mark: null },
  deck: { id: 'warlord', name: 'Warlord', back: { color: '#141518', pattern: 'warlord', mark: null, photo: null }, paper: 'white', face: 'jumbo' },
}];
/** The admin look a person has switched on (the first one unless they turned it off), for the house admin only. */
const adminLookOn = (prefs) => (prefs?.adminLook === undefined ? ADMIN_LOOKS[0]?.id || null : prefs.adminLook || null);

const HEX = /^#[0-9a-f]{6}$/i;
const pick = (v, list, dflt) => (list.some((x) => (x.id ?? x) === v) ? v : dflt);
const cleanName = (s, dflt) => String(s ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 24) || dflt;

/** A mark someone typed or picked, or null. */
function cleanMark(m) {
  if (!m || typeof m !== 'object') return null;
  if (m.k === 'emoji' && MARK_EMOJI.includes(m.v)) return { k: 'emoji', v: m.v };
  if (m.k === 'text') {
    const v = String(m.v ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3);
    return v ? { k: 'text', v } : null;
  }
  return null;
}

/** A saved table, made safe. id is kept if it is one of ours ('my-…'). */
function cleanTable(x) {
  if (!x || typeof x !== 'object') return null;
  return {
    id: /^my-[a-z0-9]{4,16}$/.test(x.id || '') ? x.id : null,
    name: cleanName(x.name, 'My table'),
    felt: HEX.test(x.felt || '') ? x.felt.toLowerCase() : TABLE_COLORS[0],
    pattern: pick(x.pattern, PATTERNS, 'plain'),
    edge: pick(x.edge, EDGES, 'none'),
    mark: cleanMark(x.mark),
  };
}

/** A saved deck, made safe. A photo is kept only as a served path (/look-photo/<hash>.jpg). */
function cleanDeck(x) {
  if (!x || typeof x !== 'object') return null;
  const b = x.back && typeof x.back === 'object' ? x.back : {};
  const photo = typeof b.photo === 'string' && /^\/look-photo\/[a-f0-9]{16}\.jpg$/.test(b.photo) ? b.photo : null;
  const pattern = pick(b.pattern, BACK_PATTERNS, 'color');
  return {
    id: /^my-[a-z0-9]{4,16}$/.test(x.id || '') ? x.id : null,
    name: cleanName(x.name, 'My deck'),
    back: { color: HEX.test(b.color || '') ? b.color.toLowerCase() : BACK_COLORS[0], pattern: pattern === 'photo' && !photo ? 'color' : pattern, mark: cleanMark(b.mark), photo: pattern === 'photo' ? photo : null },
    paper: pick(x.paper, PAPERS, 'white'),
    face: FACE_IDS.includes(x.face) ? x.face : 'jumbo',
  };
}

/** Starting points for the makers. */
const NEW_TABLE = () => cleanTable({ name: 'My table', felt: '#1f5a40', pattern: 'plain', edge: 'none' });
const NEW_DECK = () => cleanDeck({ name: 'My deck', back: { color: '#9e1f2a', pattern: 'stripes' }, paper: 'white', face: 'jumbo' });

const svgEsc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
/** The table's middle mark as a background image (an SVG with the letters or emoji, faint). */
function markImage(mark, opacity = 0.12) {
  if (!mark) return null;
  const big = mark.k === 'emoji' ? 120 : mark.v.length > 2 ? 84 : 110;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><text x="150" y="${mark.k === 'emoji' ? 140 : 138}" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="${big}" fill="#fff" opacity="${opacity}"${mark.k === 'emoji' ? ` style="opacity:${opacity * 1.6}"` : ''}>${svgEsc(mark.v)}</text></svg>`;
  // Single quotes: this goes inside style="…" attributes too.
  return `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}')`;
}

/** The CSS for a table: color, the pattern and mark as background layers, and the edge. */
function tableStyle(t) {
  const p = [...PATTERNS, ...ADMIN_PATTERNS].find((x) => x.id === t.pattern) || PATTERNS[0];
  const layers = [...p.layers];
  const m = markImage(t.mark);
  if (m) layers.unshift([m, 'min(70%, 420px) auto']);
  return {
    felt: t.felt,
    image: layers.length ? layers.map((l) => l[0]).join(', ') : 'none',
    size: layers.length ? layers.map((l) => l[1]).join(', ') : 'auto',
    repeat: layers.length ? layers.map((l) => l[2] || (l[0] === m ? 'no-repeat' : 'repeat')).join(', ') : 'repeat',
    position: layers.length ? layers.map((l) => l[3] || (l[0] === m ? 'center' : '0 0')).join(', ') : '0 0',
    edge: [...EDGES, ...ADMIN_EDGES].find((e) => e.id === t.edge)?.css || null,
  };
}
/** One string for a small preview tile's style="" attribute. */
function tableTileCSS(t) {
  const s = tableStyle(t);
  return `background-color:${s.felt};background-image:${s.image};background-size:${s.size};background-repeat:${s.repeat};background-position:${s.position};${s.edge ? `box-shadow:inset 0 0 0 4px ${s.edge};` : ''}`;
}

/** The CSS background of a custom card back. */
function backCSS(b) {
  const c = b.color;
  if (b.pattern === 'warlord') return `background:${svgURL(WARLORD_BACK_SVG)} center/100% 100% no-repeat, ${c}`;
  if (b.pattern === 'photo' && b.photo) return `background:url('${b.photo}') center/cover, ${c}`;
  if (b.pattern === 'stripes') return `background:repeating-linear-gradient(45deg, ${c} 0 6px, color-mix(in srgb, ${c} 78%, #fff) 6px 12px), ${c}`;
  if (b.pattern === 'dots') return `background:radial-gradient(rgba(255,255,255,.25) 2px, transparent 2.5px) 0 0/10px 10px, ${c}`;
  if (b.pattern === 'check') return `background:conic-gradient(rgba(255,255,255,.15) 25%, transparent 0 50%, rgba(255,255,255,.15) 0 75%, transparent 0) 0 0/16px 16px, ${c}`;
  return `background:${c}`;
}

/** Can this person open the makers? stats: { games }. */
const makerOpen = (stats, admin) => !!admin || (stats?.games || 0) >= MAKER_UNLOCK.n;

/** A short random id for a new table or deck. */
const newLookId = () => `my-${Math.random().toString(36).slice(2, 10)}`;

window.TableLooks = { TABLE_COLORS, BACK_COLORS, PATTERNS, EDGES, BACK_PATTERNS, PAPERS, MARK_EMOJI, FACE_IDS, MAKER_UNLOCK, MAX_OWN, PHOTO_MAX, WARLORD_BACK_SVG, ADMIN_LOOKS, adminLookOn, cleanMark, cleanTable, cleanDeck, NEW_TABLE, NEW_DECK, markImage, tableStyle, tableTileCSS, backCSS, makerOpen, newLookId };
}());
