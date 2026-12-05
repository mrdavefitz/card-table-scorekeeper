/* Game art tiles, shared with House Rules (public/game-art.js there; keep the two in step):
   a small SVG picture for every game, drawn from what it's played with. Exposes window.GameArt. */
(function () {
const RED = '#d23b3b', INK = '#17181a', PAPER = '#fbf8f2';
const SUIT = { '♥': RED, '♦': RED, '♠': INK, '♣': INK };
const card = (x, y, r, face, w = 44, h = 62) => {
  if (face === 'back') return `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="#b8323a"/><rect x="${-w / 2 + 5}" y="${-h / 2 + 5}" width="${w - 10}" height="${h - 10}" rx="3" fill="none" stroke="#f4c9c9" stroke-width="1.5" opacity=".7"/></g>`;
  const s = face.slice(-1); const rk = face.slice(0, -1); const c = SUIT[s] || INK;
  const big = rk === '★' ? `<text y="10" font-size="30" text-anchor="middle" fill="${RED}">★</text>` : `<text y="12" font-size="30" text-anchor="middle" fill="${c}">${s}</text>`;
  return `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="${PAPER}" stroke="#0002"/><text x="${-w / 2 + 5}" y="${-h / 2 + 16}" font-size="15" font-weight="800" fill="${c}" font-family="Georgia,serif">${rk === '★' ? 'J' : rk}</text>${big}</g>`;
};
const fan = (faces) => {
  const n = faces.length; const step = n === 1 ? 0 : 18;
  return faces.map((f, i) => card(60 + (i - (n - 1) / 2) * 22, 66 + Math.abs(i - (n - 1) / 2) * 4, (i - (n - 1) / 2) * step, f)).join('');
};
const pip = (cx, cy, v, s = 26) => {
  const o = s * 0.27; const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[v];
  return P.map(([a, b]) => `<circle cx="${cx + a * o}" cy="${cy + b * o}" r="${s * 0.09}" fill="${INK}"/>`).join('');
};
const die = (x, y, v, r = 0, s = 34) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="${s * 0.2}" fill="${PAPER}"/>${pip(x, y, v, s)}</g>`;
const tile = (x, y, ch, bg = '#f2cf6b', s = 30) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="6" fill="${bg}"/><text x="${x}" y="${y + 7}" font-size="19" font-weight="800" text-anchor="middle" fill="${INK}" font-family="system-ui">${ch}</text>`;
const BOARDS = {
  checkers: () => { let s = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += `<rect x="${20 + c * 20}" y="${20 + r * 20}" width="20" height="20" fill="${(r + c) % 2 ? '#7a4e33' : '#e3c9a1'}"/>`; return s + [[40, 30, RED], [80, 30, RED], [30, 90, INK], [70, 90, INK], [50, 70, INK]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="8" fill="${f}" stroke="#fff4" stroke-width="2"/>`).join(''); },
  chess: () => { let s = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) s += `<rect x="${20 + c * 20}" y="${20 + r * 20}" width="20" height="20" fill="${(r + c) % 2 ? '#86a36b' : '#eeeed2'}"/>`; return s + `<text x="60" y="88" font-size="66" text-anchor="middle" fill="${INK}">♞</text>`; },
  four: () => { let s = `<rect x="18" y="26" width="84" height="72" rx="10" fill="#4a78c9"/>`; const g = [[0, 0, 0, 0], [0, 2, 0, 0], [1, 2, 2, 0], [1, 1, 2, 1]]; g.forEach((row, r) => row.forEach((v, c) => { s += `<circle cx="${33 + c * 18}" cy="${40 + r * 16}" r="6.5" fill="${['#1d3f7a', RED, '#f2cf6b'][v]}"/>`; })); return s; },
  ttt: () => `<path d="M48 22v76M72 22v76M22 48h76M22 72h76" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M28 28l14 14M42 28L28 42M78 54l14 14M92 54L78 68" stroke="${RED}" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="60" r="8" fill="none" stroke="#4a78c9" stroke-width="5"/><circle cx="35" cy="85" r="8" fill="none" stroke="#4a78c9" stroke-width="5"/>`,
  mancala: () => `<rect x="14" y="34" width="92" height="52" rx="26" fill="#a8714a"/>${[0, 1, 2].map((i) => `<circle cx="${42 + i * 18}" cy="50" r="7" fill="#7a4e33"/><circle cx="${42 + i * 18}" cy="70" r="7" fill="#7a4e33"/>`).join('')}<ellipse cx="26" cy="60" rx="7" ry="18" fill="#7a4e33"/><ellipse cx="94" cy="60" rx="7" ry="18" fill="#7a4e33"/>${[[40, 49, '#86c9bb'], [44, 52, '#e6b3c8'], [60, 69, '#f2cf6b'], [93, 56, '#9dbbe8'], [95, 63, '#86c9bb']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="3" fill="${f}"/>`).join('')}`,
  reversi: () => { let s = `<rect x="20" y="20" width="80" height="80" rx="8" fill="#1f7a4f"/>`; [[45, 45, 1], [75, 45, 0], [45, 75, 0], [75, 75, 1], [60, 30, 1]].forEach(([x, y, w]) => { s += `<circle cx="${x}" cy="${y}" r="11" fill="${w ? PAPER : INK}"/>`; }); return s; },
  gomoku: () => { let s = `<rect x="18" y="18" width="84" height="84" rx="6" fill="#e3c9a1"/>`; for (let i = 0; i < 5; i++) s += `<path d="M${26 + i * 17} 22v76M22 ${26 + i * 17}h76" stroke="#7a4e33" stroke-width="1.5"/>`; [[26, 94], [43, 77], [60, 60], [77, 43], [94, 26]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="7" fill="${INK}"/>`; }); return s + `<circle cx="77" cy="77" r="7" fill="${PAPER}"/>`; },
  morris: () => `<g fill="none" stroke="#7a4e33" stroke-width="3"><rect x="22" y="22" width="76" height="76"/><rect x="40" y="40" width="40" height="40"/><path d="M60 22v18M60 80v18M22 60h18M80 60h18"/></g>${[[22, 22, 1], [60, 22, 1], [98, 22, 1], [40, 80, 0], [80, 60, 0]].map(([x, y, w]) => `<circle cx="${x}" cy="${y}" r="8" fill="${w ? RED : INK}"/>`).join('')}`,
  backgammon: () => `<rect x="14" y="18" width="92" height="84" rx="6" fill="#e3c9a1"/>${[0, 1, 2, 3].map((i) => `<path d="M${18 + i * 22} 20l11 40l11-40z" fill="${i % 2 ? '#7a4e33' : RED}"/>`).join('')}${die(44, 82, 5, -10, 24)}${die(74, 84, 3, 12, 24)}`,
  dots: () => { let s = '<rect x="40" y="40" width="40" height="40" fill="#bfb0e3"/>'; s += `<path d="M20 20h40v20M40 40h40v40h-40zM80 20h20" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) s += `<circle cx="${20 + c * 20}" cy="${20 + r * 20}" r="3.5" fill="${INK}"/>`; return s; },
  flood: () => { const C = ['#f2cf6b', '#86c9bb', '#e6b3c8', '#9dbbe8']; let s = ''; const g = [[0, 0, 1, 2], [0, 0, 3, 1], [0, 2, 2, 3], [1, 0, 3, 2]]; g.forEach((row, r) => row.forEach((v, c) => { s += `<rect x="${20 + c * 20}" y="${20 + r * 20}" width="20" height="20" fill="${C[v]}"/>`; })); return s; },
  echo: () => ['#e8735f', '#86c9bb', '#f2cf6b', '#9dbbe8'].map((f, i) => `<path d="M60 60L${60 + 44 * Math.cos((i * Math.PI) / 2 - Math.PI * 0.75)} ${60 + 44 * Math.sin((i * Math.PI) / 2 - Math.PI * 0.75)}A44 44 0 0 1 ${60 + 44 * Math.cos((i * Math.PI) / 2 - Math.PI * 0.25)} ${60 + 44 * Math.sin((i * Math.PI) / 2 - Math.PI * 0.25)}Z" fill="${f}" opacity="${i === 0 ? 1 : 0.55}" stroke="#0003" stroke-width="3"/>`).join('') + `<circle cx="60" cy="60" r="14" fill="${INK}"/>`,
  saucer: () => `<ellipse cx="60" cy="66" rx="40" ry="12" fill="#c9ced4"/><path d="M36 62a24 20 0 0 1 48 0z" fill="#86c9bb" opacity=".9"/><circle cx="60" cy="50" r="7" fill="#b5cf9a"/><circle cx="57" cy="48" r="1.6" fill="${INK}"/><circle cx="63" cy="48" r="1.6" fill="${INK}"/>${[36, 52, 68, 84].map((x) => `<circle cx="${x}" cy="68" r="2.6" fill="#f2cf6b"/>`).join('')}<path d="M48 80l-8 24h40l-8-24z" fill="#f2cf6b" opacity=".35"/>`,
  rocks: () => `<circle cx="60" cy="60" r="44" fill="#22283a"/><path d="M30 44l10-12 16 2 8 10-4 14-16 4-12-6z" fill="#a39586"/><circle cx="44" cy="46" r="4" fill="#776b5f"/><path d="M76 74l8-6 10 4 0 10-10 4-8-4z" fill="#a39586"/><path d="M60 86l-6-8" stroke="#ecedee" stroke-width="0"/><path d="M58 70l8-12 8 12-8 6z" fill="#ecedee"/><circle cx="66" cy="66" r="18" fill="none" stroke="#86c9bb" stroke-width="3" stroke-dasharray="30 8"/><path d="M66 58L44 44" stroke="#d8ef5f" stroke-width="3"/>`,
  popup: () => `<rect x="16" y="56" width="88" height="48" rx="12" fill="#3a3550"/><ellipse cx="60" cy="78" rx="30" ry="10" fill="#2a2640"/><circle cx="60" cy="58" r="18" fill="#86c9bb"/><ellipse cx="53" cy="56" rx="4.5" ry="6" fill="${INK}"/><ellipse cx="67" cy="56" rx="4.5" ry="6" fill="${INK}"/><path d="M53 41l-5-12M67 41l5-12" stroke="#86c9bb" stroke-width="3"/><circle cx="48" cy="28" r="3.5" fill="#d8ef5f"/><circle cx="72" cy="28" r="3.5" fill="#d8ef5f"/><path d="M30 78a30 10 0 0 0 60 0z" fill="#4c4668"/>`,
  bricks: () => [[20, 22, '#9dbbe8'], [48, 22, '#86c9bb'], [76, 22, '#bfb0e3'], [20, 38, '#f0a15b'], [48, 38, '#f2cf6b'], [76, 38, '#7f8da3']].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="24" height="12" rx="3" fill="${f}"/>`).join('') + `<circle cx="66" cy="72" r="6" fill="${PAPER}"/><rect x="36" y="92" width="48" height="8" rx="4" fill="#ecedee"/>`,
  comet: () => `<path d="M44 20l12 38h-16z" fill="#f0a15b" opacity=".45"/><circle cx="48" cy="62" r="12" fill="#a39586"/><path d="M84 28l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z" fill="#f2cf6b"/><path d="M72 104q0-26 8-36q8 10 8 36z" fill="#ecedee"/><circle cx="80" cy="84" r="3.5" fill="#9dbbe8"/><path d="M76 106l4 8 4-8z" fill="#f0a15b"/>`,
  guess: () => `<text x="60" y="80" font-size="56" font-weight="800" text-anchor="middle" fill="${INK}" font-family="system-ui">?</text><text x="26" y="44" font-size="20" font-weight="700" fill="${INK}" opacity=".5" font-family="system-ui">42</text><text x="80" y="100" font-size="18" font-weight="700" fill="${INK}" opacity=".5" font-family="system-ui">88</text>`,
  trivia: () => `<path d="M24 30h72a8 8 0 0 1 8 8v36a8 8 0 0 1-8 8H56l-18 14v-14H24a8 8 0 0 1-8-8V38a8 8 0 0 1 8-8z" fill="${PAPER}"/><text x="60" y="70" font-size="34" font-weight="800" text-anchor="middle" fill="#7a5cc9" font-family="system-ui">?!</text>`,
  pattern: () => [[38, 40, '#e8735f', 'c'], [82, 40, '#4a78c9', 's'], [60, 84, '#1f7a4f', 't']].map(([x, y, f, k]) => `<rect x="${x - 20}" y="${y - 16}" width="40" height="32" rx="6" fill="${PAPER}"/>${k === 'c' ? `<circle cx="${x}" cy="${y}" r="9" fill="${f}"/>` : k === 's' ? `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" fill="${f}"/>` : `<path d="M${x} ${y - 10}l10 18h-20z" fill="${f}"/>`}`).join(''),
  hangman: () => [[46, 34, '#e5484d'], [70, 30, '#5b9bf0'], [58, 54, '#f2cf6b']].map(([x, y, f]) => `<path d="M${x} ${y + 14}L56 96" stroke="#7a4e33" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="13" ry="15" fill="${f}"/><ellipse cx="${x - 4}" cy="${y - 5}" rx="3" ry="4.5" fill="#fff" opacity=".5"/>`).join('') + tile(92, 94, 'A', '#f2cf6b', 22),
  face: () => `<rect x="18" y="20" width="38" height="46" rx="6" fill="${PAPER}"/><rect x="64" y="20" width="38" height="46" rx="6" fill="#4a78c9"/><rect x="18" y="72" width="38" height="30" rx="6" fill="#4a78c9"/><rect x="64" y="72" width="38" height="30" rx="6" fill="${PAPER}"/><circle cx="37" cy="40" r="10" fill="#d39a6c"/><path d="M27 36q10-12 20 0" fill="#7a4e33"/><circle cx="34" cy="40" r="1.6" fill="${INK}"/><circle cx="40" cy="40" r="1.6" fill="${INK}"/><path d="M33 58a8 6 0 0 1 8 0" fill="${RED}"/><text x="83" y="52" font-size="22" font-weight="800" text-anchor="middle" fill="${PAPER}">?</text>`,
  winds: () => { let s = `<rect x="22" y="22" width="76" height="76" rx="8" fill="#3c4a6a"/>`; [[40, 40, RED], [60, 40, '#f2cf6b'], [60, 60, RED], [80, 80, '#f2cf6b'], [40, 80, RED]].forEach(([x, y, f]) => { s += `<circle cx="${x}" cy="${y}" r="8" fill="${f}"/>`; }); return s + `<path d="M8 60h14M98 60h14M60 8v14M60 98v14" stroke="${PAPER}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`; },
  hex: () => { const h = (x, y, f) => `<path d="M${x} ${y - 12}l10.4 6v12L${x} ${y + 12}l-10.4-6v-12z" fill="${f}" stroke="#121314" stroke-width="2"/>`; let s = ''; [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1], [2.5, 1], [1, 2], [2, 2]].forEach(([c, r], i) => { s += h(34 + c * 21, 41 + r * 19, [RED, '#3c4a6a', '#3c4a6a', '#3c4a6a', RED, '#4a78c9', '#4a78c9', RED][i]); }); return s; },
  spread: () => { let s = `<rect x="20" y="20" width="80" height="80" rx="8" fill="#e8e2d4"/>`; for (let i = 1; i < 4; i++) s += `<path d="M${20 + i * 20} 20v80M20 ${20 + i * 20}h80" stroke="#c9bfa8" stroke-width="2"/>`; [[30, 30, RED], [50, 30, RED], [30, 50, RED], [90, 90, '#4a78c9'], [70, 90, '#4a78c9'], [50, 50, '#4a78c9']].forEach(([x, y, f]) => { s += `<circle cx="${x}" cy="${y}" r="8" fill="${f}"/>`; }); return s; },
  fleet: () => { let s = `<rect x="18" y="18" width="84" height="84" rx="8" fill="#1f4d7a"/>`; for (let i = 1; i < 4; i++) s += `<path d="M${18 + i * 21} 18v84M18 ${18 + i * 21}h84" stroke="#9dbbe8" stroke-width="1.5" opacity=".5"/>`; return s + `<rect x="24" y="66" width="52" height="14" rx="7" fill="#c9ced4"/><circle cx="81" cy="38" r="8" fill="${RED}"/><path d="M76 33l10 10M86 33L76 43" stroke="${PAPER}" stroke-width="2.4"/><circle cx="39" cy="38" r="5" fill="${PAPER}" opacity=".85"/>`; },
  speed: () => fan(['5♦', '6♣']) + `<path d="M14 30h18M10 44h18M14 58h14" stroke="${PAPER}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`,
};
const domino = (x, y, a, b, r = 0) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 16}" y="${y - 30}" width="32" height="60" rx="6" fill="${PAPER}"/><path d="M${x - 11} ${y}h22" stroke="${INK}" stroke-width="2"/>${a ? pip(x, y - 15, a, 24) : ''}${b ? pip(x, y + 15, b, 24) : ''}</g>`;
const ART = {
  'crazy-eights': ['cards', ['8♥', '8♠']], hearts: ['cards', ['Q♠', 'A♥']], 'gin-rummy': ['cards', ['7♦', '8♦', '9♦']], swoop: ['cards', ['10♣', '★', '10♥']],
  spades: ['cards', ['A♠', 'K♠']], euchre: ['cards', ['J♥', 'J♦']], whist: ['cards', ['A♦', 'K♣']], 'oh-hell': ['cards', ['3♣', '2♥']],
  'go-fish': ['custom', 'fish'], 'old-maid': ['cards', ['Q♣']], president: ['cards', ['2♠', '2♥']], blackjack: ['cards', ['A♠', 'K♥']],
  rummy: ['cards', ['5♣', '5♥', '5♠']], 'rummy-500': ['cards', ['A♥', '2♥', '3♥']], 'liverpool-rummy': ['cards', ['9♠', '9♥', '9♦']], 'shanghai-rummy': ['cards', ['4♣', '5♣', '6♣']],
  cribbage: ['custom', 'crib'], checkers: ['board', 'checkers'], chess: ['board', 'chess'], 'four-in-a-row': ['board', 'four'], 'dots-and-boxes': ['board', 'dots'],
  mancala: ['board', 'mancala'], 'tic-tac-toe': ['board', 'ttt'], golf: ['cards', ['K♦', 'back', 'A♣']], fairway: ['cards', ['9♠', '9♥', 'back']], summit: ['cards', ['8♣', '8♦', '8♠']], trash: ['cards', ['A♠', '2♥', '3♣']], yaniv: ['cards', ['A♣', '2♦']],
  tonk: ['cards', ['K♣', 'K♦']], 'big-two': ['cards', ['2♠']], 'kings-corner': ['cards', ['K♥', 'Q♠']], 'thirty-one': ['cards', ['A♥', 'K♥', 'Q♥']], war: ['cards', ['K♠', 'K♦']],
  okey: ['tiles', [['7', '#e8735f'], ['8', '#4a78c9'], ['9', '#f2cf6b']]], 'manipulation-rummy': ['cards', ['6♠', '6♥', '7♥']], canasta: ['cards', ['2♣', 'A♦', 'A♠']], 'hand-and-foot': ['cards', ['back', 'back', '2♥']],
  poker: ['cards', ['A♠', 'A♥']], casino: ['cards', ['10♦', '2♠']], 'spite-and-malice': ['cards', ['A♣', 'back']], 'five-hundred': ['cards', ['★', 'J♠']], pinochle: ['cards', ['Q♠', 'J♦']],
  pitch: ['cards', ['A♣', 'J♣']], 'bid-whist': ['cards', ['★', 'A♠']], nertz: ['cards', ['A♦', 'A♠', 'A♥']], speed: ['board', 'speed'], 'california-speed': ['cards', ['9♣', '9♥']],
  spit: ['cards', ['back', '4♥']], slapjack: ['cards', ['J♠']], 'egyptian-ratscrew': ['cards', ['7♦', '7♠']], spoons: ['custom', 'spoon'], reversi: ['board', 'reversi'],
  'five-in-a-row': ['board', 'gomoku'], 'nine-mens-morris': ['board', 'morris'], memory: ['cards', ['back', '6♥', 'back']], 'higher-or-lower': ['custom', 'hilo'], durak: ['cards', ['6♠', '7♠']],
  cheat: ['cards', ['back', 'back', 'back']], sevens: ['cards', ['7♣', '7♦']], 'beggar-my-neighbour': ['cards', ['back', 'J♣']], snap: ['cards', ['4♠', '4♦']], pig: ['dice', [6, 1]],
  farkle: ['dice', [1, 5, 5]], 'ship-captain-crew': ['dice', [6, 5, 4]], 'liars-dice': ['custom', 'cup'], hangman: ['board', 'hangman'], 'letter-lock': ['letters', 'LOCK'],
  'secret-face': ['board', 'face'], 'saucer-shootout': ['board', 'saucer'], 'rock-splitter': ['board', 'rocks'], 'pop-up-aliens': ['board', 'popup'], 'star-bricks': ['board', 'bricks'], 'comet-dodge': ['board', 'comet'], backgammon: ['board', 'backgammon'], 'all-fives': ['domino', [[5, 5], [5, 0]]], 'mexican-train': ['domino', [[6, 6], [6, 2]]],
  'four-winds': ['board', 'winds'], 'link-up': ['board', 'hex'], spread: ['board', 'spread'], 'hidden-fleet': ['board', 'fleet'],
  'pattern-hunt': ['board', 'pattern'], 'word-grid': ['letters', 'WORD'], 'color-flood': ['board', 'flood'], echo: ['board', 'echo'], 'closest-guess': ['board', 'guess'], 'family-trivia': ['board', 'trivia'],
  klondike: ['cards', ['K♠', 'Q♥', 'J♠']], freecell: ['cards', ['A♦', 'back', '2♣']], spider: ['custom', 'spider'],
  'hive-hunt': ['custom', 'hive'], 'number-place': ['custom', 'numbers'], 'slide-puzzle': ['custom', 'slide'], 'chip-stack': ['custom', 'chips'],
};
const CUSTOM = {
  spider: () => fan(['K♠', 'Q♠']) + `<g stroke="${INK}" stroke-width="2.5" stroke-linecap="round"><path d="M92 24l-8 6M92 24l8 6M92 24l-8-6M92 24l8-6"/></g><circle cx="92" cy="24" r="6" fill="${INK}"/>`,
  hive: () => { const h = (x, y, f) => `<path d="M${x} ${y - 14}l12 7v14L${x} ${y + 14}l-12-7v-14z" fill="${f}"/>`; return h(42, 44, '#f2cf6b') + h(66, 44, '#e3c9a1') + h(54, 66, '#e3c9a1') + h(78, 66, '#f2cf6b') + h(42, 88, '#f2cf6b') + h(66, 88, '#e3c9a1') + `<text x="66" y="51" font-size="18" font-weight="800" text-anchor="middle" fill="#4a78c9" font-family="system-ui">2</text><ellipse cx="54" cy="66" rx="7" ry="5" fill="${INK}"/><path d="M50 66h8" stroke="#f2cf6b" stroke-width="2"/>`; },
  numbers: () => { let s = `<rect x="22" y="22" width="76" height="76" rx="6" fill="${PAPER}"/>`; for (let i = 1; i < 3; i++) s += `<path d="M${22 + i * 25.3} 22v76M22 ${22 + i * 25.3}h76" stroke="#c9bfa8" stroke-width="2"/>`; return s + [[35, 43, '3'], [86, 43, '7'], [60, 68, '5'], [35, 94, '1'], [86, 94, '9']].map(([x, y, n]) => `<text x="${x}" y="${y}" font-size="18" font-weight="800" text-anchor="middle" fill="${n === '5' ? '#4a78c9' : INK}" font-family="system-ui">${n}</text>`).join(''); },
  slide: () => { let s = ''; [[0, 0, 1], [1, 0, 2], [2, 0, 3], [0, 1, 4], [1, 1, 5], [0, 2, 7], [2, 1, 6], [1, 2, 8]].forEach(([c, r, n]) => { s += `<rect x="${22 + c * 26}" y="${22 + r * 26}" width="24" height="24" rx="4" fill="${PAPER}"/><text x="${34 + c * 26}" y="${40 + r * 26}" font-size="15" font-weight="800" text-anchor="middle" fill="${INK}" font-family="system-ui">${n}</text>`; }); return s; },
  chips: () => [[44, 74, '#e8735f'], [76, 74, '#4a78c9'], [60, 46, '#1f7a4f']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="20" fill="${f}"/><circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${PAPER}" stroke-width="4" stroke-dasharray="6 6"/><circle cx="${x}" cy="${y}" r="11" fill="${PAPER}" opacity=".9"/>`).join(''),
  fish: () => `<path d="M24 60q22-26 50 0q-28 26-50 0z" fill="#f0a15b"/><path d="M74 60l22-16v32z" fill="#f0a15b"/><circle cx="38" cy="56" r="3.5" fill="${INK}"/>` + card(84, 38, 14, '5♣', 30, 42),
  crib: () => `<rect x="16" y="40" width="88" height="40" rx="10" fill="#a8714a"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${26 + i * 7.5}" cy="52" r="1.8" fill="#4a2f1d"/><circle cx="${26 + i * 7.5}" cy="68" r="1.8" fill="#4a2f1d"/>`).join('')}<rect x="47" y="34" width="5" height="20" rx="2" fill="${RED}"/><rect x="77" y="50" width="5" height="20" rx="2" fill="#4a78c9"/>`,
  spoon: () => `<g transform="rotate(-30 60 60)"><ellipse cx="60" cy="34" rx="13" ry="17" fill="#c9ced4"/><rect x="56" y="48" width="8" height="52" rx="4" fill="#c9ced4"/></g>` + card(82, 76, 12, 'K♥', 34, 48),
  hilo: () => card(46, 62, -6, '7♥') + `<path d="M86 34l12 14H74zM86 90l12-14H74z" fill="${PAPER}"/>`,
  cup: () => `<path d="M30 30h60l-8 50H38z" fill="#7a4e33"/><rect x="26" y="26" width="68" height="8" rx="4" fill="#5a3a26"/>${die(48, 94, 3, -8, 22)}${die(76, 94, 3, 10, 22)}`,
};
const BG = { cards: '#1f5a40', board: '#2a2b2e', dice: '#7a3b4a', tiles: '#3c4a6a', letters: '#3c4a6a', domino: '#4a3a5a', custom: '#1f4d7a' };
// A colour per genre (round 8: the picker was a wall of green). Flat fills, no gradients.
const GENRES = [
  ['#24406b', ['hearts', 'spades', 'euchre', 'whist', 'oh-hell', 'bid-whist', 'five-hundred', 'pinochle', 'pitch']], // trick-taking: navy
  ['#1f5a40', ['gin-rummy', 'rummy', 'rummy-500', 'liverpool-rummy', 'shanghai-rummy', 'canasta', 'hand-and-foot', 'manipulation-rummy', 'tonk', 'yaniv', 'kings-corner']], // rummy: felt green
  ['#6a2f5e', ['crazy-eights', 'go-fish', 'old-maid', 'president', 'big-two', 'cheat', 'sevens', 'durak', 'swoop', 'war', 'beggar-my-neighbour', 'memory', 'higher-or-lower', 'spite-and-malice']], // family and shedding: plum
  ['#7a2f33', ['poker', 'blackjack', 'casino', 'cribbage', 'thirty-one', 'golf', 'trash']], // casino and scoring: deep red
  ['#1d5f66', ['nertz', 'speed', 'spit', 'california-speed', 'slapjack', 'egyptian-ratscrew', 'snap', 'spoons']], // fast games: teal
  ['#35502a', ['klondike', 'freecell', 'spider']], // solitaire: moss
  ['#1b2440', ['saucer-shootout', 'rock-splitter', 'pop-up-aliens', 'star-bricks', 'comet-dodge', 'echo']], // arcade: night sky
  ['#5a4430', ['checkers', 'chess', 'backgammon', 'mancala', 'nine-mens-morris', 'five-in-a-row', 'reversi']], // classic boards: walnut
];
const GENRE_BG = Object.fromEntries(GENRES.flatMap(([c, ids]) => ids.map((id) => [id, c])));
function gameArt(id, size = 56) {
  const [kind, v] = ART[id] || ['letters', id.slice(0, 2).toUpperCase()];
  let inner = '';
  if (kind === 'cards') inner = fan(v);
  else if (kind === 'board') inner = BOARDS[v]();
  else if (kind === 'dice') inner = v.map((d, i) => die(60 + (i - (v.length - 1) / 2) * 30, 60 + (i % 2 ? 10 : -6), d, (i - 1) * 12)).join('');
  else if (kind === 'tiles') inner = v.map(([n, f], i) => `<rect x="${24 + i * 26}" y="38" width="22" height="44" rx="4" fill="${PAPER}"/><text x="${35 + i * 26}" y="68" font-size="20" font-weight="800" text-anchor="middle" fill="${f}" font-family="system-ui">${n}</text>`).join('');
  else if (kind === 'letters') inner = [...v].map((ch, i) => tile(42 + (i % 2) * 36, (v.length > 2 ? 40 : 60) + Math.floor(i / 2) * 38, ch, ['#f2cf6b', '#86c9bb', '#e6b3c8', '#9dbbe8'][i % 4], 32)).join('');
  else if (kind === 'domino') inner = domino(46, 60, v[0][0], v[0][1], -10) + domino(76, 62, v[1][0], v[1][1], 12);
  else if (kind === 'custom') inner = CUSTOM[v]();
  const bg = kind === 'board' && ['hangman', 'face', 'trivia', 'guess', 'pattern'].includes(v) ? '#e8e2d4' : GENRE_BG[id] || BG[kind];
  return `<svg class="gart" viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true"><rect width="120" height="120" rx="26" fill="${bg}"/>${inner}</svg>`;
}
  /* Scorekeeper keys are camelCase versions of the House Rules ids, with a few exceptions. */
  const SK_TO_HR = { dominoesAllFives: 'all-fives', connectFour: 'four-in-a-row' };
  function hrIdFor(gameKey) {
    if (SK_TO_HR[gameKey]) return SK_TO_HR[gameKey];
    const id = String(gameKey).replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase();
    return ART[id] ? id : null;
  }
  window.GameArt = { gameArt: gameArt, hrIdFor: hrIdFor };
})();
