/*
  Card Table Scorekeeper: more pass-the-phone board games, in step with House Rules.
  Dots and Boxes on many boards (squares, triangles, honeycombs, hearts...), Connect Four with a big
  board and Pop out, Four Winds, Link Up, Spread and Hidden Fleet.
  Load after mini-games.js: each game is added with MiniGames.register and uses MiniGames.kit.
  The board maker below is copied unchanged from House Rules (server/games/engine/dot-boards.js),
  so a board is the same in both apps. Copy it again when that file changes.
*/
(function () {
  'use strict';

  /* ---------- Copied from House Rules: server/games/engine/dot-boards.js ---------- */
  // Board shapes for Dots and Boxes. Every board is a set of cells (polygons); the dots are the
  // corners and the lines are the sides. A cell is claimed when all of its sides are drawn.
  // Shared, unchanged, by the server, the phone and the family scorekeeper (keep the copies in step).

  const H = Math.sqrt(3) / 2;

  const DOT_SHAPES = [
    { value: 'squares', label: 'Squares' },
    { value: 'wide', label: 'Wide' },
    { value: 'triangle', label: 'Triangle' },
    { value: 'star', label: 'Hexagon' },
    { value: 'honeycomb', label: 'Honeycomb' },
    { value: 'plus', label: 'Plus' },
    { value: 'diamond', label: 'Diamond' },
    { value: 'heart', label: 'Heart' },
    { value: 'donut', label: 'Donut' },
  ];
  const DOT_SIZES = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
  ];

  const S = { small: 0, medium: 1, large: 2 };
  // Hearts are drawn by hand: X is a square.
  const HEARTS = [
    ['XX.XX', 'XXXXX', 'XXXXX', '.XXX.', '..X..'],
    ['.XX..XX.', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', '.XXXXXX.', '..XXXX..', '...XX...'],
    ['.XXX..XXX.', 'XXXXXXXXXX', 'XXXXXXXXXX', 'XXXXXXXXXX', '.XXXXXXXX.', '..XXXXXX..', '...XXXX...', '....XX....'],
  ];

  // Unit squares at (col, row) on a w x h grid, kept when keep(col, row) says so.
  function squares(w, h, keep = () => true) {
    const out = [];
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) if (keep(c, r)) out.push([[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]]);
    return out;
  }
  // Triangles of the unit triangle lattice whose middle passes keep(x, y).
  function triangles(span, keep) {
    const P = (a, b) => [a + b / 2, b * H];
    const out = [];
    for (let b = -span; b < span; b++) {
      for (let a = -2 * span; a < 2 * span; a++) {
        for (const t of [[P(a, b), P(a + 1, b), P(a, b + 1)], [P(a + 1, b), P(a + 1, b + 1), P(a, b + 1)]]) {
          const mx = (t[0][0] + t[1][0] + t[2][0]) / 3, my = (t[0][1] + t[1][1] + t[2][1]) / 3;
          if (keep(mx, my)) out.push(t);
        }
      }
    }
    return out;
  }
  // Pointy-top hexagons of side 1 within `radius` rings of the middle one.
  function hexes(radius) {
    const out = [];
    for (let q = -radius; q <= radius; q++) {
      for (let r = -radius; r <= radius; r++) {
        if (Math.abs(q + r) > radius) continue;
        const cx = Math.sqrt(3) * (q + r / 2), cy = 1.5 * r;
        out.push(Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 180 * (60 * k - 30); return [cx + Math.cos(a), cy + Math.sin(a)]; }));
      }
    }
    return out;
  }

  function polygons(shape, size) {
    const k = S[size] ?? 1;
    switch (shape) {
      case 'wide': { const [w, h] = [[5, 3], [6, 4], [8, 5]][k]; return squares(w, h); }
      case 'triangle': {
        // A big triangle with `n` small triangles along each side.
        const n = [4, 5, 7][k];
        return triangles(n + 2, (x, y) => y > 0 && y < n * H && Math.abs(x) < (y / H) / 2);
      }
      case 'star': {
        // A hexagon made of triangles, `n` along each edge.
        const n = [1, 2, 3][k];
        const R = n; // hexagon circumradius in lattice units
        return triangles(n * 2 + 2, (x, y) => {
          const dx = Math.abs(x), dy = Math.abs(y);
          return dy < R * H && dx * H + dy / 2 < R * H;
        });
      }
      case 'honeycomb': return hexes([1, 2, 3][k]);
      case 'plus': {
        const a = [1, 2, 3][k];
        return squares(3 * a, 3 * a, (c, r) => (c >= a && c < 2 * a) || (r >= a && r < 2 * a));
      }
      case 'diamond': {
        const R = [1, 2, 3][k];
        return squares(2 * R + 1, 2 * R + 1, (c, r) => Math.abs(c - R) + Math.abs(r - R) <= R);
      }
      case 'heart': {
        const rows = HEARTS[k];
        return squares(rows[0].length, rows.length, (c, r) => rows[r][c] === 'X');
      }
      case 'donut': {
        const [n, hole] = [[4, 2], [6, 2], [8, 4]][k];
        const lo = (n - hole) / 2;
        return squares(n, n, (c, r) => !(c >= lo && c < lo + hole && r >= lo && r < lo + hole));
      }
      // Squares; a number size ("5") is a square board from before sizes had names.
      default: { const n = /^\d+$/.test(String(size)) ? Math.min(9, Math.max(2, Number(size))) : [3, 4, 6][k]; return squares(n, n); }
    }
  }

  /**
   * The board for a shape and size: dots [[x, y]] scaled to fit 0..100, lines [[dotA, dotB]] and
   * cells [{ lines: [line indexes], dots: [dot indexes in order] }]. Line order is stable: the square
   * boards list every across line (top to bottom, left to right) before every up-and-down line, as
   * the first version of the game did.
   */
  function makeDotBoard(shape = 'squares', size = 'medium') {
    const polys = polygons(shape, size);
    const key = (p) => `${Math.round(p[0] * 1000)},${Math.round(p[1] * 1000)}`;
    const dotIndex = new Map(); const dots = [];
    for (const poly of polys) for (const p of poly) if (!dotIndex.has(key(p))) { dotIndex.set(key(p), dots.length); dots.push(p); }
    const raw = new Map();
    for (const poly of polys) {
      for (let j = 0; j < poly.length; j++) {
        const a = dotIndex.get(key(poly[j])), b = dotIndex.get(key(poly[(j + 1) % poly.length]));
        const [lo, hi] = a < b ? [a, b] : [b, a];
        raw.set(`${lo}-${hi}`, [lo, hi]);
      }
    }
    // Across lines first (smaller slope), then by position, so square boards match the old order.
    const ln = [...raw.values()];
    const across = (l) => Math.abs(dots[l[0]][1] - dots[l[1]][1]) < 1e-6;
    const mid = (l) => [(dots[l[0]][0] + dots[l[1]][0]) / 2, (dots[l[0]][1] + dots[l[1]][1]) / 2];
    ln.sort((p, q) => (across(q) - across(p)) || (mid(p)[1] - mid(q)[1]) || (mid(p)[0] - mid(q)[0]));
    const lineIndex = new Map(ln.map((l, i) => [`${l[0]}-${l[1]}`, i]));
    const cells = polys.map((poly) => {
      const ds = poly.map((p) => dotIndex.get(key(p)));
      return { dots: ds, lines: ds.map((a, j) => { const b = ds[(j + 1) % ds.length]; return lineIndex.get(a < b ? `${a}-${b}` : `${b}-${a}`); }) };
    });
    // Cells in reading order (top to bottom, then left to right) so square boards match the old order.
    const centre = (c) => c.dots.reduce((s, d) => [s[0] + dots[d][0] / c.dots.length, s[1] + dots[d][1] / c.dots.length], [0, 0]);
    cells.sort((p, q) => (Math.round((centre(p)[1] - centre(q)[1]) * 1000)) || (centre(p)[0] - centre(q)[0]));
    // Fit to a 0..100 box (the longer side), keeping proportions.
    const xs = dots.map((d) => d[0]), ys = dots.map((d) => d[1]);
    const minX = Math.min(...xs), minY = Math.min(...ys);
    const span = Math.max(Math.max(...xs) - minX, Math.max(...ys) - minY) || 1;
    const fit = dots.map(([x, y]) => [+(((x - minX) / span) * 100).toFixed(2), +(((y - minY) / span) * 100).toFixed(2)]);
    const width = +(((Math.max(...xs) - minX) / span) * 100).toFixed(2), height = +(((Math.max(...ys) - minY) / span) * 100).toFixed(2);
    return { shape, size, dots: fit, lines: ln, cells: cells.map((c) => ({ dots: c.dots, lines: c.lines })), width, height, sides: Math.max(...cells.map((c) => c.lines.length)) };
  }

  /* ======================================================================
     Pass-the-phone games, built with the same helpers as mini-games.js
     ====================================================================== */
  const MG = window.MiniGames;
  if (!MG || !MG.register) return;
  const kit = MG.kit;
  const el = kit.createElement;
  const svg = kit.createSvgElement;
  const button = kit.createButton;
  const paint = kit.paintWithPlayerColor;
  const reduceMotion = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };

  const STYLE = `
.grid-game-board { display: block; width: var(--mini-game-square-board-width, min(100%, 420px)); height: auto; touch-action: manipulation; -webkit-user-select: none; user-select: none; }
.grid-game-dot { fill: var(--text-primary); }
.grid-game-open { stroke: var(--surface-muted); stroke-linecap: round; }
.grid-game-drawn { stroke-linecap: round; }
.grid-game-drawn.grid-game-new { stroke-dasharray: 60; animation: gg-line .32s cubic-bezier(.23,1,.32,1) both; }
@keyframes gg-line { from { stroke-dashoffset: 60; } to { stroke-dashoffset: 0; } }
.grid-game-hit { stroke: transparent; stroke-linecap: round; cursor: pointer; }
.grid-game-cell { opacity: .55; transform-box: fill-box; transform-origin: center; }
.grid-game-cell.grid-game-new { animation: gg-claim .45s cubic-bezier(.3,1.6,.5,1) both; }
@keyframes gg-claim { from { transform: scale(.2); opacity: 0; } to { transform: scale(1); opacity: .55; } }
.grid-game-squares { display: grid; gap: 4px; width: var(--mini-game-square-board-width, min(100%, 420px)); padding: 4px; border-radius: 14px; background: var(--surface-muted); }
.grid-game-square { aspect-ratio: 1; border: 0; padding: 0; border-radius: 8px; background: var(--surface); display: flex; align-items: center; justify-content: center; font: 700 18px/1 var(--font-body); color: var(--text-secondary); min-width: 0; min-height: 0; touch-action: manipulation; }
.grid-game-square:disabled { cursor: default; }
/* Tap-here marks are the attention magenta, as House Rules' playable pieces and targets (its round 24); gold is for wins. */
.grid-game-square.grid-game-arrow { background: transparent; color: var(--attn, #e255b4); }
.grid-game-square.grid-game-arrow:disabled { color: var(--surface); }
.grid-game-square.grid-game-corner { visibility: hidden; }
.grid-game-square.grid-game-wall { background: var(--text-secondary); opacity: .35; }
.grid-game-square.grid-game-target { box-shadow: inset 0 0 0 3px var(--attn, #e255b4); }
.grid-game-square.grid-game-picked { box-shadow: inset 0 0 0 4px var(--text-primary); }
.grid-game-piece { width: 80%; height: 80%; border-radius: 50%; display: block; }
.grid-game-piece.grid-game-block { border-radius: 26%; }
.grid-game-piece.grid-game-win { box-shadow: 0 0 0 3px var(--text-primary); }
.grid-game-piece.grid-game-slide { animation: gg-slide .45s cubic-bezier(.3,1.25,.5,1) both; }
@keyframes gg-slide { from { transform: translate(var(--sx), var(--sy)); } }
.grid-game-piece.grid-game-drop { animation: gg-drop .45s cubic-bezier(.5,0,.75,0) both; }
@keyframes gg-drop { from { transform: translateY(-400%); } 70% { transform: translateY(0); } 85% { transform: translateY(-12%); } }
.grid-game-piece.grid-game-turned { animation: gg-turn .5s cubic-bezier(.3,1.4,.5,1) both; }
@keyframes gg-turn { 50% { transform: rotateY(90deg) scale(1.15); } }
.grid-game-hex { stroke: var(--page-background); stroke-width: .8; }
.grid-game-hex.grid-game-open-hex { fill: var(--surface-muted); cursor: pointer; }
.grid-game-hex.grid-game-last { stroke: var(--text-primary); stroke-width: 1.4; }
.grid-game-hex.grid-game-win { stroke: var(--accent); stroke-width: 2; }
.grid-game-fleet { display: grid; gap: 16px; width: min(100%, 460px); }
.grid-game-fleet-label { font: 600 13px/1.2 var(--font-body); color: var(--text-secondary); margin: 0 0 4px; }
.grid-game-sea { display: block; width: 100%; height: auto; background: #18406a; border-radius: 12px; padding: 4px; touch-action: manipulation; -webkit-user-select: none; user-select: none; overflow: visible; }
.grid-game-sea.grid-game-small { width: 60%; }
.grid-game-sea .gg-tile { fill: #ffffff14; }
.grid-game-sea .gg-tap { fill: transparent; cursor: crosshair; }
.grid-game-sea .gg-boat path { fill: #c9d3dc; stroke: #0b2340; stroke-width: .6; }
.grid-game-sea .gg-boat .gg-deck { fill: #8fa3b6; }
.grid-game-sea .gg-boat.gg-sel path { fill: #ffe08a; }
.grid-game-sea .gg-boat.gg-wreck path { fill: #0b2340; opacity: .6; stroke: #ffffff55; }
.grid-game-sea .gg-boat.gg-pend { opacity: 0; }
.grid-game-sea.deploy { background: radial-gradient(circle at 50% 50%, #155083 0%, #0d2f52 70%, #0a2540 100%); box-shadow: inset 0 0 0 1px #7dffb044; touch-action: none; }
.grid-game-sea.deploy .gg-tile { fill: #7dffb012; }
.grid-game-fleet-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.grid-game-fleet-bar .grid-game-fleet-label { margin: 0; font-size: 15px; }
.grid-game-fleet-turn { min-height: 44px; min-width: 96px; width: auto; flex: none; padding: 0 16px; }
.grid-game-fleet-bar .grid-game-fleet-label { white-space: nowrap; }
.grid-game-fleet-turn:disabled { opacity: .45; }
.grid-game-cover { display: flex; flex-direction: column; gap: 16px; align-items: stretch; }
@media (prefers-reduced-motion: reduce) { .grid-game-board *, .grid-game-squares *, .grid-game-sea * { animation: none !important; } }
`;
  function injectStyle() {
    if (document.getElementById('grid-games-styles')) return;
    const style = document.createElement('style');
    style.id = 'grid-games-styles';
    style.textContent = STYLE;
    document.head.appendChild(style);
  }

  /** Banner, message line and board area for a turn-based game. Returns handles. */
  function screen(session, firstMessage) {
    injectStyle();
    session.buildEmptyScreen();
    const handles = { banner: el('div'), message: session.createMessageLine(firstMessage), scores: null };
    session.sidePanelElement.appendChild(handles.banner);
    session.sidePanelElement.appendChild(handles.message);
    handles.setTurn = function (position, text) {
      const fresh = session.createTurnBanner(session.players[position], text);
      handles.banner.replaceWith(fresh);
      handles.banner = fresh;
    };
    handles.setScores = function (scores) {
      const fresh = session.createScoreChips(scores);
      if (handles.scores) handles.scores.replaceWith(fresh); else session.sidePanelElement.insertBefore(fresh, handles.message);
      handles.scores = fresh;
    };
    return handles;
  }
  /* A gold stroke through the winning four, after the last disc lands (fx.js, as in House Rules). */
  function strikeWin(grid, delayMs) {
    if (!window.FX) return;
    /* Measure the squares, not the discs: the last disc is still mid-drop or mid-slide. */
    const pieces = Array.prototype.slice.call(grid.querySelectorAll('.grid-game-win')).map(function (piece) { return piece.parentElement; });
    window.FX.strike(grid, pieces, reduceMotion() ? 0 : delayMs);
  }
  function finishWithWinner(session, position, detail) {
    const winner = session.players[position];
    session.showFinishedResult({
      headline: winner.name + ' wins',
      summary: winner.name + ' wins',
      detail: detail,
      pointsByPosition: session.players.map(function (p, i) { return i === position ? 1 : 0; })
    });
  }
  function finishDraw(session, detail) {
    session.showFinishedResult({ headline: 'Draw', summary: 'Draw', detail: detail, pointsByPosition: session.players.map(function () { return 0; }) });
  }
  function lineOf(cells, at, rows, cols, need) {
    const r0 = Math.floor(at / cols), c0 = at % cols, who = cells[at];
    const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (let d = 0; d < dirs.length; d++) {
      const line = [at];
      [1, -1].forEach(function (s) {
        let r = r0 + dirs[d][0] * s, c = c0 + dirs[d][1] * s;
        while (r >= 0 && r < rows && c >= 0 && c < cols && cells[r * cols + c] === who) { line.push(r * cols + c); r += dirs[d][0] * s; c += dirs[d][1] * s; }
      });
      if (line.length >= need) return line;
    }
    return null;
  }

  /* ---------- Dots and Boxes on any board (same boards as House Rules) ---------- */
  function startDotsAndBoxes(session) {
    session.showSetupChoice({
      title: 'Choose a board',
      text: 'Take turns drawing a line between two dots. Finish a shape to claim it and go again.',
      settingName: 'dotsAndBoxesShape',
      choices: DOT_SHAPES,
      onChoose: function (shape) {
        session.showSetupChoice({
          title: 'Choose a size',
          text: 'Small is quick. Large takes a while.',
          settingName: 'dotsAndBoxesBoardSize',
          choices: DOT_SIZES,
          onChoose: function (size) { playDots(session, shape, size); }
        });
      }
    });
  }
  function playDots(session, shape, size) {
    const board = makeDotBoard(shape, size);
    const lines = board.lines.map(function () { return null; });
    const cells = board.cells.map(function () { return null; });
    const scores = session.players.map(function () { return 0; });
    const word = board.sides === 3 ? ['triangle', 'triangles'] : board.sides === 6 && board.cells.every(function (c) { return c.lines.length === 6; }) ? ['cell', 'cells'] : ['box', 'boxes'];
    const state = { current: session.startingPosition(), last: null, fresh: [], over: false };
    const ui = screen(session, 'Tap between two dots to draw a line.');
    ui.setScores(scores);
    const pad = 6;
    const area = svg('svg', { class: 'grid-game-board', viewBox: (-pad) + ' ' + (-pad) + ' ' + (board.width + 2 * pad) + ' ' + (board.height + 2 * pad), role: 'img', 'aria-label': 'Dots and Boxes board' });
    session.boardAreaElement.appendChild(area);
    const r = Math.max(1.1, Math.min(2.2, 60 / Math.sqrt(board.dots.length) / 3));
    const sw = Math.max(1.2, Math.min(2.6, r * 1.25));
    function render() {
      area.textContent = '';
      ui.setTurn(state.current);
      board.cells.forEach(function (c, k) {
        if (cells[k] === null) return;
        area.appendChild(svg('polygon', { class: 'grid-game-cell' + (state.fresh.indexOf(k) >= 0 ? ' grid-game-new' : ''), points: c.dots.map(function (d) { return board.dots[d].join(','); }).join(' '), fill: session.players[cells[k]].color }));
      });
      board.lines.forEach(function (l, k) {
        const a = board.dots[l[0]], b = board.dots[l[1]];
        const at = { x1: a[0], y1: a[1], x2: b[0], y2: b[1] };
        if (lines[k] !== null) {
          area.appendChild(svg('line', Object.assign({ class: 'grid-game-drawn' + (state.last === k ? ' grid-game-new' : ''), stroke: session.players[lines[k]].color, 'stroke-width': state.last === k ? sw * 1.5 : sw }, at)));
          return;
        }
        area.appendChild(svg('line', Object.assign({ class: 'grid-game-open', 'stroke-width': sw }, at)));
        if (state.over) return;
        const hit = svg('line', Object.assign({ class: 'grid-game-hit', 'stroke-width': 8, 'data-line': k }, at));
        hit.addEventListener('click', function () { draw(k); });
        area.appendChild(hit);
      });
      board.dots.forEach(function (d) { area.appendChild(svg('circle', { class: 'grid-game-dot', cx: d[0], cy: d[1], r: r })); });
    }
    function draw(k) {
      if (state.over || lines[k] !== null) return;
      lines[k] = state.current;
      state.last = k;
      state.fresh = [];
      board.cells.forEach(function (c, i) {
        if (cells[i] === null && c.lines.indexOf(k) >= 0 && c.lines.every(function (l) { return lines[l] !== null; })) { cells[i] = state.current; state.fresh.push(i); }
      });
      const made = state.fresh.length;
      scores[state.current] += made;
      ui.setScores(scores);
      ui.message.textContent = made ? session.players[state.current].name + ' closed ' + (made === 1 ? 'a ' + word[0] : made + ' ' + word[1]) + ' and goes again.' : 'Tap between two dots to draw a line.';
      if (!made) state.current = (state.current + 1) % session.players.length;
      if (cells.every(function (x) { return x !== null; })) {
        state.over = true;
        render();
        const best = Math.max.apply(null, scores);
        const winners = session.players.filter(function (p, i) { return scores[i] === best; });
        session.showFinishedResult({
          headline: winners.length > 1 ? 'Tie: ' + winners.map(function (p) { return p.name; }).join(' and ') : winners[0].name + ' wins',
          summary: session.players.map(function (p, i) { return p.name + ' ' + scores[i]; }).join(', '),
          pointsByPosition: scores.slice()
        });
        return;
      }
      render();
    }
    render();
  }

  /* ---------- Connect Four: Classic or Big board, optional Pop out ---------- */
  const FOUR_BOARDS = { classic: [6, 7], big: [7, 9] };
  function startConnectFour(session) {
    session.showSetupChoice({
      title: 'Choose a board',
      text: 'Drop discs and line up four. Pop out lets you take one of your own discs out of the bottom row instead.',
      settingName: 'connectFourBoard',
      choices: [{ label: 'Classic 7 × 6', value: 'classic' }, { label: 'Big 9 × 7', value: 'big' }, { label: 'Classic with Pop out', value: 'classic-pop' }, { label: 'Big with Pop out', value: 'big-pop' }],
      onChoose: function (v) { playFour(session, v.split('-')[0], /pop/.test(v)); }
    });
  }
  function playFour(session, size, pop) {
    const R = FOUR_BOARDS[size][0], C = FOUR_BOARDS[size][1];
    const cells = new Array(R * C).fill(null);
    const state = { current: session.startingPosition(), last: null, win: null, over: false, moves: 0, popped: false };
    const ui = screen(session, pop ? 'Tap a column to drop a disc, or one of your bottom discs to pop it out.' : 'Tap a column to drop a disc.');
    const grid = el('div', { className: 'grid-game-squares', attributes: { 'aria-label': 'Four in a Row board' } });
    grid.style.gridTemplateColumns = 'repeat(' + C + ', 1fr)';
    grid.style.background = '#1f4fa8';
    session.boardAreaElement.appendChild(grid);
    function anyLine(side) { for (let k = 0; k < cells.length; k++) if (cells[k] === side) { const l = lineOf(cells, k, R, C, 4); if (l) return l; } return null; }
    function render() {
      grid.textContent = '';
      if (!state.over) ui.setTurn(state.current);
      for (let k = 0; k < R * C; k++) {
        const col = k % C, row = Math.floor(k / C);
        const canPop = pop && !state.over && row === R - 1 && cells[k] === state.current;
        const sq = el('button', { className: 'grid-game-square', attributes: { type: 'button', 'aria-label': 'Column ' + (col + 1) + (canPop ? ', pop out your disc' : '') } });
        sq.style.background = '#0d2a5c';
        sq.style.borderRadius = '50%';
        sq.disabled = state.over || (cells[col] !== null && !canPop);
        if (cells[k] !== null) {
          const piece = el('span', { className: 'grid-game-piece' + (state.win && state.win.indexOf(k) >= 0 ? ' grid-game-win' : '') + (k === state.last ? ' grid-game-drop' : '') });
          piece.style.background = session.players[cells[k]].color;
          sq.appendChild(piece);
        }
        sq.addEventListener('click', function () { if (canPop) popOut(col); else drop(col); });
        grid.appendChild(sq);
      }
    }
    function after(side) {
      const mine = state.win = (state.last !== null && lineOf(cells, state.last, R, C, 4)) || anyLine(side);
      const theirs = state.popped ? anyLine(1 - side) : null;
      if (mine) { state.over = true; render(); strikeWin(grid, 450); finishWithWinner(session, side, 'Four in a row.'); return; }
      if (theirs) { state.win = theirs; state.over = true; render(); strikeWin(grid, 0); finishWithWinner(session, 1 - side, 'The pop made four for them.'); return; }
      if ((cells.every(function (x) { return x !== null; }) && !pop) || state.moves >= R * C * 3) { state.over = true; render(); finishDraw(session, 'The board filled up.'); return; }
      state.current = 1 - side;
      if (pop && cells.every(function (x) { return x !== null; }) && cells.slice((R - 1) * C).indexOf(state.current) < 0) { state.over = true; render(); finishDraw(session, 'The board filled up.'); return; }
      render();
    }
    function drop(col) {
      if (state.over) return;
      let r = R - 1; while (r >= 0 && cells[r * C + col] !== null) r--;
      if (r < 0) return;
      cells[r * C + col] = state.current; state.last = r * C + col; state.moves++; state.popped = false;
      const side = state.current;
      if (!lineOf(cells, state.last, R, C, 4)) state.win = null;
      after(side);
    }
    function popOut(col) {
      for (let r = R - 1; r > 0; r--) cells[r * C + col] = cells[(r - 1) * C + col];
      cells[col] = null; state.last = null; state.moves++; state.popped = true;
      after(state.current);
    }
    render();
  }

  /* ---------- Four Winds: slide in from any edge ---------- */
  const WIND = { top: [1, 0, '▼'], bottom: [-1, 0, '▲'], left: [0, 1, '▶'], right: [0, -1, '◀'] };
  function windLanding(cells, from, n) {
    const N = 8; const d = WIND[from];
    let r = from === 'top' ? 0 : from === 'bottom' ? N - 1 : n;
    let c = from === 'left' ? 0 : from === 'right' ? N - 1 : n;
    if (cells[r * N + c] !== null) return -1;
    for (;;) { const nr = r + d[0], nc = c + d[1]; if (nr < 0 || nr >= N || nc < 0 || nc >= N || cells[nr * N + nc] !== null) return r * N + c; r = nr; c = nc; }
  }
  function startFourWinds(session) {
    const N = 8, V = 10;
    const cells = new Array(N * N).fill(null);
    const state = { current: session.startingPosition(), last: null, from: null, win: null, over: false };
    const ui = screen(session, 'Tap an arrow. Your disc slides in until it bumps into something.');
    const grid = el('div', { className: 'grid-game-squares', attributes: { 'aria-label': 'Four Winds board' } });
    grid.style.gridTemplateColumns = 'repeat(' + V + ', 1fr)';
    session.boardAreaElement.appendChild(grid);
    function arrowFor(vr, vc) {
      if ((vr === 0 || vr === V - 1) && (vc === 0 || vc === V - 1)) return 'corner';
      if (vr === 0) return ['top', vc - 1]; if (vr === V - 1) return ['bottom', vc - 1];
      if (vc === 0) return ['left', vr - 1]; if (vc === V - 1) return ['right', vr - 1];
      return null;
    }
    function render() {
      grid.textContent = '';
      if (!state.over) ui.setTurn(state.current);
      for (let vr = 0; vr < V; vr++) for (let vc = 0; vc < V; vc++) {
        const a = arrowFor(vr, vc);
        const sq = el('button', { className: 'grid-game-square', attributes: { type: 'button' } });
        if (a === 'corner') { sq.className += ' grid-game-corner'; sq.disabled = true; }
        else if (a) {
          sq.className += ' grid-game-arrow';
          sq.textContent = WIND[a[0]][2];
          sq.setAttribute('aria-label', 'Slide in from the ' + a[0] + ', lane ' + (a[1] + 1));
          sq.disabled = state.over || windLanding(cells, a[0], a[1]) < 0;
          sq.addEventListener('click', function () { slide(a[0], a[1]); });
        } else {
          sq.disabled = true;
          const k = (vr - 1) * N + (vc - 1);
          if (cells[k] !== null) {
            const piece = el('span', { className: 'grid-game-piece' + (state.win && state.win.indexOf(k) >= 0 ? ' grid-game-win' : '') });
            piece.style.background = session.players[cells[k]].color;
            if (k === state.last && state.from && !reduceMotion()) {
              const d = WIND[state.from]; const r = Math.floor(k / N), c = k % N;
              const steps = state.from === 'top' ? r + 1 : state.from === 'bottom' ? N - r : state.from === 'left' ? c + 1 : N - c;
              piece.style.setProperty('--sx', (-d[1] * steps * 100) + '%'); piece.style.setProperty('--sy', (-d[0] * steps * 100) + '%');
              piece.className += ' grid-game-slide';
            }
            sq.appendChild(piece);
          }
        }
        grid.appendChild(sq);
      }
    }
    function slide(from, n) {
      if (state.over) return;
      const at = windLanding(cells, from, n);
      if (at < 0) return;
      cells[at] = state.current; state.last = at; state.from = from;
      const line = lineOf(cells, at, N, N, 4);
      if (line) { state.win = line; state.over = true; render(); strikeWin(grid, 450); finishWithWinner(session, state.current, 'Four in a row.'); return; }
      if (cells.every(function (x) { return x !== null; })) { state.over = true; render(); finishDraw(session, 'The board filled up.'); return; }
      // Every edge square taken: nothing can slide in any more, so it's a draw (same rule as House Rules).
      const open = Object.keys(WIND).some(function (side) { for (let lane = 0; lane < N; lane++) { if (windLanding(cells, side, lane) >= 0) return true; } return false; });
      if (!open) { state.over = true; render(); finishDraw(session, 'Every edge is full, so nothing can slide in.'); return; }
      state.current = 1 - state.current;
      render();
    }
    render();
  }

  /* ---------- Link Up: join your two edges on hexagons ---------- */
  const HEX_NB = [[-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0]];
  function startLinkUp(session) {
    session.showSetupChoice({
      title: 'Choose a board',
      text: 'The first player joins top and bottom, the second joins left and right. Someone always wins.',
      settingName: 'linkUpSize',
      choices: [{ label: '7 × 7', value: 7 }, { label: '9 × 9', value: 9 }, { label: '11 × 11', value: 11 }],
      onChoose: function (n) { playLinkUp(session, n); }
    });
  }
  function playLinkUp(session, n) {
    const cells = new Array(n * n).fill(null);
    const first = session.startingPosition();
    const state = { current: first, last: null, win: null, over: false };
    // Side 0 (the first player in turn order) joins top and bottom.
    const ui = screen(session, session.players[0].name + ' joins top and bottom. ' + session.players[1].name + ' joins left and right.');
    const R = 10, W = Math.sqrt(3) * R;
    const cx = function (r, c) { return W * (c + r / 2) + W; }, cy = function (r) { return 1.5 * R * r + R * 1.6; };
    const width = W * (n + (n - 1) / 2) + W * 2, height = 1.5 * R * (n - 1) + R * 3.2;
    const area = svg('svg', { class: 'grid-game-board', viewBox: '0 0 ' + width.toFixed(1) + ' ' + height.toFixed(1), role: 'img', 'aria-label': 'Link Up board' });
    session.boardAreaElement.appendChild(area);
    function joined(side) {
      const seen = {}; const queue = []; const from = {};
      for (let k = 0; k < n; k++) { const at = side === 0 ? k : k * n; if (cells[at] === side) { queue.push(at); seen[at] = true; from[at] = -1; } }
      while (queue.length) {
        const at = queue.shift(); const r = Math.floor(at / n), c = at % n;
        if ((side === 0 && r === n - 1) || (side === 1 && c === n - 1)) { const path = []; let p = at; while (p !== -1) { path.push(p); p = from[p]; } return path; }
        HEX_NB.forEach(function (d) { const nr = r + d[0], nc = c + d[1]; if (nr < 0 || nr >= n || nc < 0 || nc >= n) return; const nx = nr * n + nc; if (cells[nx] === side && !seen[nx]) { seen[nx] = true; from[nx] = at; queue.push(nx); } });
      }
      return null;
    }
    function edge(side, a, b) { area.appendChild(svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: session.players[side].color, 'stroke-width': 3, 'stroke-linecap': 'round' })); }
    function render() {
      area.textContent = '';
      if (!state.over) ui.setTurn(state.current);
      edge(0, [cx(0, 0) - W / 2, cy(0) - R * 1.15], [cx(0, n - 1) + W / 2, cy(0) - R * 1.15]);
      edge(0, [cx(n - 1, 0) - W / 2, cy(n - 1) + R * 1.15], [cx(n - 1, n - 1) + W / 2, cy(n - 1) + R * 1.15]);
      edge(1, [cx(0, 0) - W * 0.75, cy(0)], [cx(n - 1, 0) - W * 0.75, cy(n - 1)]);
      edge(1, [cx(0, n - 1) + W * 0.75, cy(0)], [cx(n - 1, n - 1) + W * 0.75, cy(n - 1)]);
      cells.forEach(function (x, k) {
        const r = Math.floor(k / n), c = k % n;
        const pts = []; for (let i = 0; i < 6; i++) { const a = Math.PI / 180 * (60 * i - 30); pts.push((cx(r, c) + Math.cos(a) * R * 0.94).toFixed(1) + ',' + (cy(r) + Math.sin(a) * R * 0.94).toFixed(1)); }
        const hex = svg('polygon', { class: 'grid-game-hex' + (x === null ? ' grid-game-open-hex' : '') + (state.last === k ? ' grid-game-last' : '') + (state.win && state.win.indexOf(k) >= 0 ? ' grid-game-win' : ''), points: pts.join(' ') });
        if (x !== null) hex.setAttribute('fill', session.players[x].color);
        else if (!state.over) hex.addEventListener('click', function () { claim(k); });
        area.appendChild(hex);
      });
    }
    function claim(k) {
      if (state.over || cells[k] !== null) return;
      cells[k] = state.current; state.last = k;
      const path = joined(state.current);
      if (path) { state.win = path; state.over = true; render(); finishWithWinner(session, state.current, 'Joined their edges.'); return; }
      state.current = 1 - state.current;
      render();
    }
    render();
  }

  /* ---------- Spread: grow or jump, neighbours turn ---------- */
  function startSpread(session) {
    session.showSetupChoice({
      title: 'Choose a board',
      text: 'Grow next door, or jump two squares. Pieces touching where you land turn your color.',
      settingName: 'spreadBoard',
      choices: [{ label: 'Open 7 × 7', value: 'open' }, { label: 'With walls', value: 'walls' }, { label: 'Small 5 × 5', value: 'small' }],
      onChoose: function (b) { playSpread(session, b); }
    });
  }
  function playSpread(session, kind) {
    const n = kind === 'small' ? 5 : 7;
    const WALL = 'x';
    const cells = new Array(n * n).fill(null);
    if (kind === 'walls') [16, 18, 30, 32].forEach(function (k) { cells[k] = WALL; });
    cells[0] = 0; cells[n * n - 1] = 0; cells[n - 1] = 1; cells[n * (n - 1)] = 1;
    const state = { current: session.startingPosition(), picked: null, last: null, flips: [], over: false, moves: 0 };
    const ui = screen(session, 'Tap one of your pieces, then a pink square.');
    const grid = el('div', { className: 'grid-game-squares', attributes: { 'aria-label': 'Spread board' } });
    grid.style.gridTemplateColumns = 'repeat(' + n + ', 1fr)';
    session.boardAreaElement.appendChild(grid);
    function reach(from, d) { const r0 = Math.floor(from / n), c0 = from % n, out = []; for (let dr = -d; dr <= d; dr++) for (let dc = -d; dc <= d; dc++) { if (Math.max(Math.abs(dr), Math.abs(dc)) !== d) continue; const r = r0 + dr, c = c0 + dc; if (r >= 0 && r < n && c >= 0 && c < n) out.push(r * n + c); } return out; }
    function movesFor(side) { const out = []; cells.forEach(function (x, from) { if (x !== side) return; [1, 2].forEach(function (d) { reach(from, d).forEach(function (to) { if (cells[to] === null) out.push({ from: from, to: to, jump: d === 2 }); }); }); }); return out; }
    function count(side) { return cells.filter(function (x) { return x === side; }).length; }
    function render() {
      grid.textContent = '';
      ui.setScores([count(0), count(1)]);
      if (!state.over) ui.setTurn(state.current);
      const targets = state.picked === null ? [] : movesFor(state.current).filter(function (m) { return m.from === state.picked; }).map(function (m) { return m.to; });
      cells.forEach(function (x, k) {
        const sq = el('button', { className: 'grid-game-square' + (x === WALL ? ' grid-game-wall' : '') + (targets.indexOf(k) >= 0 ? ' grid-game-target' : '') + (state.picked === k ? ' grid-game-picked' : ''), attributes: { type: 'button', 'aria-label': 'Row ' + (Math.floor(k / n) + 1) + ', column ' + (k % n + 1) } });
        sq.disabled = state.over || x === WALL;
        if (x !== null && x !== WALL) {
          const piece = el('span', { className: 'grid-game-piece grid-game-block' + (state.flips.indexOf(k) >= 0 ? ' grid-game-turned' : '') });
          piece.style.background = session.players[x].color;
          sq.appendChild(piece);
        }
        sq.addEventListener('click', function () { tap(k, targets); });
        grid.appendChild(sq);
      });
    }
    function end() {
      const a = count(0), b = count(1);
      const can0 = movesFor(0).length, can1 = movesFor(1).length;
      if (a && b && (can0 || can1) && cells.some(function (x) { return x === null; }) && state.moves < 400) return false;
      if (a && b && (can0 || can1)) { const mover = can0 ? 0 : 1; cells.forEach(function (x, k) { if (x === null) cells[k] = mover; }); }
      state.over = true; render();
      const fa = count(0), fb = count(1);
      if (fa === fb) finishDraw(session, fa + ' pieces each.'); else finishWithWinner(session, fa > fb ? 0 : 1, fa + ' pieces to ' + fb + '.');
      return true;
    }
    function tap(k, targets) {
      if (state.over) return;
      if (cells[k] === state.current) { state.picked = state.picked === k ? null : k; render(); return; }
      if (state.picked === null || targets.indexOf(k) < 0) { ui.message.textContent = 'Tap one of your pieces first, then a pink square.'; return; }
      const from = state.picked; const jump = reach(from, 2).indexOf(k) >= 0;
      if (jump) cells[from] = null;
      cells[k] = state.current;
      state.flips = reach(k, 1).filter(function (x) { return cells[x] === 1 - state.current; });
      state.flips.forEach(function (x) { cells[x] = state.current; });
      state.last = k; state.picked = null; state.moves++;
      ui.message.textContent = state.flips.length ? session.players[state.current].name + ' turned ' + state.flips.length + '.' : 'Tap one of your pieces, then a pink square.';
      if (end()) return;
      if (movesFor(1 - state.current).length) state.current = 1 - state.current;
      else ui.message.textContent = session.players[1 - state.current].name + ' can\'t move, so ' + session.players[state.current].name + ' goes again.';
      render();
    }
    render();
  }

  /* ---------- Hidden Fleet: pass the phone, never peek ----------
     The battle feel (Dec 10, as in House Rules) comes from fleet-fx.js, the same file as House Rules'
     public/fleet-fx.js: a sonar sweep while you hide your boats (drag them, or tap one and then a square),
     "Battle stations!", a shell that arcs in with a whistle, splashes, fireballs, boats that break and sink, and
     the ending. When the phone comes back to you, the other player's last shot lands on your fleet first. */
  const FLEETS = { 10: [['Flagship', 5], ['Tanker', 4], ['Submarine', 3], ['Ferry', 3], ['Tug', 2]], 8: [['Tanker', 4], ['Submarine', 3], ['Ferry', 3], ['Tug', 2]] };
  const FFX = function () { return window.FleetFX || null; };
  let fleetDeploy = null; // the boats being placed right now (for dragging), or null
  (function () {
    const F = FFX(); if (!F) return;
    F.config({ sfx: function (name, o) { if (window.FX && window.FX.sfx) window.FX.sfx(name, o); }, reduce: reduceMotion });
    F.drag({ selector: '.grid-game-sea.deploy', info: function () { return fleetDeploy; } });
  })();
  function cellsOfShip(s, n) { const out = []; for (let k = 0; k < s.len; k++) out.push(s.v ? s.at + k * n : s.at + k); return out; }
  function shipFits(s, n, taken) { const r = Math.floor(s.at / n), c = s.at % n; if (s.at < 0 || r >= n || (s.v ? r + s.len > n : c + s.len > n)) return false; return cellsOfShip(s, n).every(function (x) { return !taken[x]; }); }
  function randomFleet(n) {
    for (;;) {
      const taken = {}; const out = []; let ok = true;
      FLEETS[n].forEach(function (f) {
        if (!ok) return;
        for (let t = 0; t < 100; t++) { const s = { name: f[0], len: f[1], v: Math.random() < 0.5, at: Math.floor(Math.random() * n * n) }; if (shipFits(s, n, taken)) { cellsOfShip(s, n).forEach(function (x) { taken[x] = true; }); out.push(s); return; } }
        ok = false;
      });
      if (ok) return out;
    }
  }
  function boatPath(s, n) {
    const cells = cellsOfShip(s, n); const c0 = cells[0] % n, r0 = Math.floor(cells[0] / n);
    const w = s.v ? 1 : s.len, h = s.v ? s.len : 1; const x = c0 * 10 + 1.2, y = r0 * 10 + 1.2, W = w * 10 - 2.4, H = h * 10 - 2.4;
    return s.v
      ? 'M' + (x + W / 2) + ',' + y + ' Q' + (x + W) + ',' + (y + 5) + ' ' + (x + W) + ',' + (y + 9) + ' L' + (x + W) + ',' + (y + H - 2) + ' Q' + (x + W) + ',' + (y + H) + ' ' + (x + W - 2) + ',' + (y + H) + ' L' + (x + 2) + ',' + (y + H) + ' Q' + x + ',' + (y + H) + ' ' + x + ',' + (y + H - 2) + ' L' + x + ',' + (y + 9) + ' Q' + x + ',' + (y + 5) + ' ' + (x + W / 2) + ',' + y + 'Z'
      : 'M' + (x + W) + ',' + (y + H / 2) + ' Q' + (x + W - 5) + ',' + (y + H) + ' ' + (x + W - 9) + ',' + (y + H) + ' L' + (x + 2) + ',' + (y + H) + ' Q' + x + ',' + (y + H) + ' ' + x + ',' + (y + H - 2) + ' L' + x + ',' + (y + 2) + ' Q' + x + ',' + y + ' ' + (x + 2) + ',' + y + ' L' + (x + W - 9) + ',' + y + ' Q' + (x + W - 5) + ',' + y + ' ' + (x + W) + ',' + (y + H / 2) + 'Z';
  }
  /* opts: label, ships, sel, shots, skip, onTap, small, deploy (sonar), armed, aim, pend (a square whose marker waits
     for its shell), pendShip (a boat that sinks when it lands), reveal (boats shown at the end). */
  function seaSVG(n, opts) {
    const F = FFX();
    const area = svg('svg', { class: 'grid-game-sea' + (opts.small ? ' grid-game-small' : '') + (opts.deploy ? ' deploy ffx-deploy' : '') + (opts.armed ? ' ffx-armed' : ''), viewBox: '0 0 ' + n * 10 + ' ' + n * 10, role: 'img', 'aria-label': opts.label });
    for (let k = 0; k < n * n; k++) area.appendChild(svg('rect', { class: 'gg-tile', x: (k % n) * 10 + 0.5, y: Math.floor(k / n) * 10 + 0.5, width: 9, height: 9, rx: 1.6 }));
    if (opts.deploy && F) area.insertAdjacentHTML('beforeend', F.sonar(n, 'sk'));
    (opts.ships || []).forEach(function (s, i) {
      const pend = opts.pendShip === s.name;
      const cells = cellsOfShip(s, n);
      const g = svg('g', { class: 'boat gg-boat' + (s.wreck && !pend ? ' gg-wreck' : '') + (pend && s.hide ? ' gg-pend' : '') + (opts.sel === i ? ' gg-sel' : ''), 'data-boat': s.name, 'data-x': (cells[0] % n) * 10, 'data-y': Math.floor(cells[0] / n) * 10, 'data-v': s.v ? 1 : 0 });
      if (opts.deploy && F) g.style.setProperty('--d', F.blipDelay(cells, n));
      g.appendChild(svg('path', { d: boatPath(s, n) }));
      area.appendChild(g);
    });
    (opts.reveal || []).forEach(function (s) {
      const g = svg('g', { class: 'boat gg-boat ffx-revealed' }); g.appendChild(svg('path', { d: boatPath(s, n) })); area.appendChild(g);
    });
    if (F) Object.keys(opts.shots || {}).forEach(function (k) { area.insertAdjacentHTML('beforeend', F.peg(k, n, opts.shots[k], String(opts.pend) === k ? 'pend' : '')); });
    if (opts.aim && F) area.insertAdjacentHTML('beforeend', F.aim(n));
    if (opts.onTap) for (let k = 0; k < n * n; k++) {
      if (opts.skip && opts.skip[k]) continue;
      const t = svg('rect', { class: 'gg-tap', x: (k % n) * 10, y: Math.floor(k / n) * 10, width: 10, height: 10 });
      t.addEventListener('click', (function (kk) { return function () { opts.onTap(kk); }; })(k));
      area.appendChild(t);
    }
    return area;
  }
  function startHiddenFleet(session) {
    session.showSetupChoice({
      title: 'Choose the waters',
      text: 'Each player hides their boats, then you take turns firing. Pass the phone and never peek.',
      settingName: 'hiddenFleetSize',
      choices: [{ label: '8 × 8, 4 boats', value: 8 }, { label: '10 × 10, 5 boats', value: 10 }],
      onChoose: function (n) { playFleet(session, n); }
    });
  }
  function playFleet(session, n) {
    const F = FFX();
    const fleets = [randomFleet(n), randomFleet(n)];
    const shots = [{}, {}];
    const last = [null, null]; // the last shot each side fired: { k, result, sunk }
    const streak = [0, 0];
    const first = session.startingPosition();
    function sunk(s, sh) { return cellsOfShip(s, n).every(function (x) { return sh[x] === 'hit'; }); }
    function afloat(side) { return fleets[side].filter(function (s) { return !sunk(s, shots[1 - side]); }).length; }
    function cover(position, title, text, next, label) {
      fleetDeploy = null;
      injectStyle();
      session.buildEmptyScreen({ hasBoard: false });
      const card = el('section', { className: 'mini-game-setup-card grid-game-cover' });
      const b = session.createTurnBanner(session.players[position], title);
      card.appendChild(b);
      card.appendChild(el('p', { className: 'mini-game-setup-text', text: text }));
      card.appendChild(button(label || ('I’m ' + session.players[position].name + ': show me'), next, { isPrimary: true }));
      session.sidePanelElement.appendChild(card);
    }
    function place(position) {
      cover(position, 'Hand the phone to ' + session.players[position].name, 'Everyone else, look away while ' + session.players[position].name + ' hides their boats.', function () { placing(position, null); });
    }
    function placing(position, sel) {
      const ui = screen(session, sel === null ? 'Drag a boat to move it, or tap a boat and then a square. Tap Turn to turn it.' : 'Tap a square to move it there, or tap Turn (or the boat again) to turn it.');
      ui.setTurn(position, '⚓ ' + session.players[position].name + ': deploy your fleet');
      const wrap = el('div', { className: 'grid-game-fleet' });
      const bar = el('div', { className: 'grid-game-fleet-bar' });
      bar.appendChild(el('p', { className: 'grid-game-fleet-label', text: '⚓ Deploy your fleet' }));
      const turnBtn = button('⟳ Turn', function () { if (sel !== null) tryMove(position, sel, { v: !fleets[position][sel].v }); }, { extraClassName: 'grid-game-fleet-turn' });
      turnBtn.disabled = sel === null;
      bar.appendChild(turnBtn);
      wrap.appendChild(bar);
      const sea = seaSVG(n, { label: 'Your fleet', ships: fleets[position], sel: sel, deploy: true, onTap: function (k) {
        const hit = fleets[position].findIndex(function (s) { return cellsOfShip(s, n).indexOf(k) >= 0; });
        if (sel !== null && hit === sel) return tryMove(position, sel, { v: !fleets[position][sel].v });
        if (hit >= 0) { if (window.FX && window.FX.sfx) window.FX.sfx('sonar', { gap: 300 }); return placing(position, hit); }
        if (sel !== null) return tryMove(position, sel, { at: k });
      } });
      wrap.appendChild(sea);
      session.boardAreaElement.appendChild(wrap);
      if (F) F.slide(sea, 'sk-fleet-' + position);
      fleetDeploy = { n: n, key: 'sk-fleet-' + position, ships: fleets[position].map(function (s) { return { name: s.name, len: s.len, v: s.v, cells: cellsOfShip(s, n) }; }), drop: function (i, at) { tryMove(position, i, { at: at }); } };
      const group = el('div', { className: 'mini-game-button-group' });
      group.appendChild(button('Shuffle', function () { fleets[position] = randomFleet(n); placing(position, null); }));
      group.appendChild(button('Ready for battle', function () {
        if (position === first) { place(1 - first); return; }
        fleetDeploy = null;
        // Both fleets are hidden: battle stations, then the phone goes to whoever fires first.
        if (F) F.stations({ sub: session.players[first].name + ' fires first' }).then(function () { turn(first); }); else turn(first);
      }, { isPrimary: true }));
      session.sidePanelElement.appendChild(group);
      function tryMove(p, i, change) {
        const moved = Object.assign({}, fleets[p][i], change);
        const taken = {}; fleets[p].forEach(function (s, j) { if (j !== i) cellsOfShip(s, n).forEach(function (x) { taken[x] = true; }); });
        if (shipFits(moved, n, taken)) { fleets[p][i] = moved; placing(p, i); } else { ui.message.textContent = change.v !== undefined ? 'No room to turn it there. Move it first.' : 'It doesn’t fit there. Try another square.'; if (window.FX && window.FX.sfx) window.FX.sfx('nope'); }
      }
    }
    function turn(position) {
      cover(position, session.players[position].name + '’s turn', 'Hand the phone to ' + session.players[position].name + '. ' + (afloat(1 - position) === 1 ? '1 of their boats is' : afloat(1 - position) + ' of their boats are') + ' still afloat.', function () { firing(position); });
    }
    function wrecksOf(side, by, hidePend) {
      return fleets[side].filter(function (s) { return sunk(s, shots[by]) && s !== hidePend; }).map(function (s) { return Object.assign({ wreck: true }, s); });
    }
    function firing(position) {
      const other = 1 - position;
      const ui = screen(session, 'Tap a square in Their waters to fire.');
      ui.setTurn(position, '🎯 ' + session.players[position].name + ': fire!');
      const wrap = el('div', { className: 'grid-game-fleet' });
      wrap.appendChild(el('p', { className: 'grid-game-fleet-label', text: '🎯 Their waters · ' + afloat(other) + ' afloat' }));
      let fired = false;
      // Pass to … holds its place from the start (hidden until the shell has landed), so the waters never jump down.
      const passGroup = el('div', { className: 'mini-game-button-group' });
      passGroup.appendChild(button('Pass to ' + session.players[other].name, function () { if (passGroup.style.visibility !== 'hidden') turn(other); }, { isPrimary: true }));
      passGroup.style.visibility = 'hidden';
      session.sidePanelElement.appendChild(passGroup);
      const theirsOpts = function (pend, went) {
        return { label: 'Their waters', shots: shots[position], skip: shots[position], pend: pend, armed: !fired, ships: wrecksOf(other, position, went) };
      };
      const incoming = last[other];
      const mineOpts = function (pend) {
        return { label: 'Your fleet', small: true, shots: shots[other], pend: pend, pendShip: pend != null && incoming && incoming.sunk ? incoming.sunk.name : null, ships: fleets[position].map(function (s) { return Object.assign({ wreck: sunk(s, shots[other]) }, s); }) };
      };
      let theirs = null;
      const onTap = function (k) {
        if (fired || shots[position][k]) return;
        fired = true;
        if (F) F.lock(function () { return theirs; }, k, n);
        const target = fleets[other].find(function (s) { return cellsOfShip(s, n).indexOf(k) >= 0; });
        shots[position][k] = target ? 'hit' : 'miss';
        const went = target && sunk(target, shots[position]) ? target : null;
        last[position] = { k: k, result: shots[position][k], sunk: went };
        streak[position] = target ? streak[position] + 1 : 0;
        // Redraw with the new marker hidden until the shell lands (and a sunk boat not yet a wreck).
        const fresh = seaSVG(n, theirsOpts(k, went));
        theirs.replaceWith(fresh); theirs = fresh;
        const say = function () { ui.message.textContent = went ? 'You sank their ' + went.name + '!' : target ? 'A hit!' : 'Splash. A miss.'; };
        ui.message.textContent = 'Fire!'; if (!F) say();
        const run = streak[position];
        const done = !F ? Promise.resolve() : F.shot(function () { return theirs; }, {
          k: k, n: n, result: shots[position][k],
          sunk: went ? { cells: cellsOfShip(went, n), name: went.name, hull: boatPath(went, n) } : null,
          banner: went ? '💥 Sunk! Their ' + went.name : null,
          callout: !went && target ? (run >= 3 ? '🔥 On fire! ' + run + ' in a row' : run === 2 ? '🔥 Double hit!' : '💥 Hit!') : null,
          onImpact: function () {
            say();
            const again = seaSVG(n, theirsOpts(null, null));
            theirs.replaceWith(again); theirs = again;
          }
        });
        done.then(function () {
          if (!afloat(other)) {
            const end = F ? F.ending(function () { return theirs; }, { win: true, n: n, sub: session.players[position].name + ' sank the whole fleet' }) : Promise.resolve();
            end.then(function () { finishWithWinner(session, position, 'Sank the whole fleet in ' + Object.keys(shots[position]).length + ' shots.'); });
            return;
          }
          passGroup.style.visibility = '';
        });
      };
      const o = theirsOpts(null, null); o.onTap = onTap;
      theirs = seaSVG(n, o);
      wrap.appendChild(theirs);
      wrap.appendChild(el('p', { className: 'grid-game-fleet-label', text: '🚢 Your fleet' }));
      let mine = seaSVG(n, mineOpts(incoming ? incoming.k : null));
      wrap.appendChild(mine);
      session.boardAreaElement.appendChild(wrap);
      // Their last shot lands on your fleet first (red alarm, shell, splash or fire), then it's your turn.
      if (F && incoming) {
        F.shot(function () { return mine; }, {
          k: incoming.k, n: n, result: incoming.result, incoming: true,
          sunk: incoming.sunk ? { cells: cellsOfShip(incoming.sunk, n), name: incoming.sunk.name, hull: boatPath(incoming.sunk, n) } : null,
          banner: incoming.sunk ? '💥 They sank your ' + incoming.sunk.name : null,
          onImpact: function () { const again = seaSVG(n, mineOpts(null)); mine.replaceWith(again); mine = again; }
        });
      }
      if (F) F.step(function () { if (!fired) F.callout(function () { return theirs; }, '🎯 Your turn: fire!', 'turn'); return 0; });
    }
    place(first);
  }

  MG.register({ key: 'dotsAndBoxes', title: 'Dots and Boxes', playerRange: [2, 4], description: 'Draw lines between dots. Close a shape to claim it and go again. Squares, triangles, honeycombs, hearts and more.', start: startDotsAndBoxes });
  MG.register({ key: 'connectFour', title: 'Four in a Row', playerRange: [2, 2], description: 'Drop discs and line up four. Classic or big board, with an optional Pop out rule.', start: startConnectFour });
  MG.register({ key: 'fourWinds', title: 'Four Winds', playerRange: [2, 2], description: 'Slide discs in from any side. They glide until they hit something. Four in a row wins.', start: startFourWinds });
  MG.register({ key: 'linkUp', title: 'Link Up', playerRange: [2, 2], description: 'Claim hexagons and join your two sides of the board. No draws.', start: startLinkUp });
  MG.register({ key: 'spread', title: 'Spread', playerRange: [2, 2], description: 'Grow or jump, and turn your neighbors your color. Most pieces wins.', start: startSpread });
  MG.register({ key: 'hiddenFleet', title: 'Hidden Fleet', playerRange: [2, 2], description: 'Hide your boats, pass the phone, and take turns firing. Sink the whole fleet to win.', start: startHiddenFleet });
})();
