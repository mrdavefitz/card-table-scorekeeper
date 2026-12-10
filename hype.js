/*
 * Game intros ("hype", Dave, Dec 10): a two-second "get ready" splash at the start of every game.
 * The game's picture and name slam in, the players fly in from both sides with a VS clash (a lineup
 * for five or more), a themed tagline, and a themed count ("Ready · Aim · FIRE!", "3 · 2 · 1 · Deal!").
 * Tap anywhere to skip. Solo games get a shorter "Beat your best" version, a rematch a short one, and
 * Reduce motion a calm, still title card for 0.8 s.
 *
 * This one file is shared, word for word, by House Rules (public/hype.js) and Card Table Scorekeeper
 * (hype.js). Change it in one, copy it to the other. It runs as a plain script and as an ES module
 * import, sets globalThis.Hype and has no dependencies; it adds its own styles.
 *
 *   Hype.THEMES                          { id: { accent, tag, count[], sting, icon } }
 *   Hype.themeFor(gameId, category, n)   'battle' | 'cards' | 'dice' | 'words' | 'race' | 'party' | 'solo'
 *   Hype.taglineFor(gameId, theme)       the line under the name
 *   Hype.duration(mode, reduce)          ms from show() until onDone (mode 'full', 'short' or 'solo')
 *   Hype.show(options)                   returns { el, ms, skip(), stop(), freeze(ms) } (also kept as Hype.current)
 *       options: { gameId, category, name, art (HTML), players: [{ name, face? (HTML), color?, me? }],
 *                  mode, theme?, reduce?, sfx(name, { force }) (sounds; the app's own switch decides),
 *                  onDone() (called once, as the intro starts to fade: the next screen starts then),
 *                  container (default document.body) }
 *
 * Sounds it asks for (each app's fx.js has them): hypeBattle, hypeCards, hypeDice, hypeWords, hypeRace,
 * hypeParty, hypeSolo (the theme's sting), hypeTick (each count) and hypeGo (the last word).
 * Every moving part is a Web Animation with a delay, so freeze(ms) can stop the whole scene at any moment
 * (screenshots, tests). An element with the class hy-skip is the tap-to-skip hint; scripts click it.
 */
(function hypeModule(root) {
  'use strict';

  const THEMES = {
    battle: { accent: '#ff4d3d', ink: '#2a0606', tag: 'Battle stations!', count: ['Ready', 'Aim', 'Fire!'], sting: 'hypeBattle', icon: '🎯', bg: 'radial-gradient(circle at 50% 42%, #4a1512 0%, #1d0807 58%, #0c0303 100%)' },
    cards: { accent: '#f2c14e', ink: '#2b1d00', tag: 'Shuffle up and deal', count: ['3', '2', '1', 'Deal!'], sting: 'hypeCards', icon: '🃏', bg: 'radial-gradient(circle at 50% 42%, #23794f 0%, #0e3a26 60%, #061a10 100%)' },
    dice: { accent: '#ffa53d', ink: '#2e1600', tag: "Roll 'em", count: ['3', '2', '1', 'Roll!'], sting: 'hypeDice', icon: '🎲', bg: 'radial-gradient(circle at 50% 42%, #563090 0%, #26144a 60%, #120826 100%)' },
    words: { accent: '#3fd6c4', ink: '#03231f', tag: 'Think fast', count: ['3', '2', '1', 'Go!'], sting: 'hypeWords', icon: '🧠', bg: 'radial-gradient(circle at 50% 42%, #155a66 0%, #0b2c36 60%, #04151b 100%)' },
    race: { accent: '#4ade80', ink: '#042611', tag: 'On your marks', count: ['3', '2', '1', 'Go!'], sting: 'hypeRace', icon: '🏁', bg: 'radial-gradient(circle at 50% 42%, #353e4d 0%, #171c25 60%, #0a0d12 100%)' },
    party: { accent: '#ff5fc8', ink: '#2e0322', tag: "Who's hiding?", count: ['3', '2', '1', 'Showtime!'], sting: 'hypeParty', icon: '🔦', bg: 'radial-gradient(circle at 50% 42%, #571872 0%, #250b3a 60%, #12051c 100%)' },
    solo: { accent: '#8ab4ff', ink: '#06142e', tag: 'Beat your best', count: ['Go!'], sting: 'hypeSolo', icon: '🏆', bg: 'radial-gradient(circle at 50% 42%, #284481 0%, #111e3e 60%, #08101f 100%)' },
  };
  // House Rules' game categories (server/games/index.js) to a theme. Tiles (dominoes, Okey) play like cards.
  const BY_CATEGORY = { cards: 'cards', tiles: 'cards', board: 'race', dice: 'dice', party: 'party', words: 'words', arcade: 'battle', solo: 'solo' };
  // Games that are not their category's kind. House Rules ids; the scorekeeper maps its keys to these.
  const BY_GAME = {
    'hidden-fleet': 'battle', chess: 'battle', checkers: 'battle', frontier: 'battle', 'saucer-shootout': 'battle', 'maze-hunters': 'battle',
    'zombie-escape': 'battle', 'flag-raid': 'battle', 'snowball-showdown': 'battle', 'fort-friends': 'battle', 'pop-up-aliens': 'battle',
    'comet-dodge': 'battle', 'rock-splitter': 'battle', 'star-bricks': 'battle', war: 'battle', 'rock-paper-scissors': 'battle', 'crown-keeper': 'battle',
    'puddle-karts': 'race', 'hop-across': 'race', 'statue-sprint': 'race', 'parcel-panic': 'race', 'glow-trails': 'race', 'slide-stones': 'race',
    'home-stretch': 'race', 'bump-home': 'race', milestones: 'race', 'star-hop': 'race', 'ring-rush': 'race', speed: 'race', 'california-speed': 'race', spit: 'race', nertz: 'race',
    'paint-parade': 'party', 'seed-poppers': 'party', 'munch-meadow': 'party', 'sheep-shuffle': 'party', 'shape-shifters': 'party', 'puck-pals': 'party', 'bumper-blobs': 'party',
    'hot-sprout': 'party', 'tail-tuggers': 'party', 'blob-chase': 'party', 'pellet-patrol': 'party', 'yeti-tag': 'party', 'gem-heist': 'party',
    'secret-face': 'party', 'cake-mystery': 'party', 'family-trivia': 'party', 'closest-guess': 'party', cheat: 'party', 'liars-dice': 'party', bingo: 'party',
    memory: 'words', 'pattern-hunt': 'words', echo: 'words', 'color-flood': 'words', 'peg-jump': 'words', 'tumble-tower': 'party',
  };
  const TAGS = {
    'hidden-fleet': 'Battle stations!', chess: 'Battle stations!', 'maze-hunters': 'Hunt or be hunted', 'zombie-escape': 'Run for it!', 'saucer-shootout': 'Shields up!',
    frontier: 'Claim the map', checkers: 'Battle stations!', war: 'To war!', 'rock-paper-scissors': 'Rock… paper… scissors!',
    'secret-face': "Who's hiding?", 'cake-mystery': 'Who took the cake?', 'family-trivia': 'Brains on, buzzers ready', 'closest-guess': 'Closest guess wins',
    bingo: 'Eyes down', cheat: 'Keep a straight face', 'liars-dice': 'Keep a straight face', 'tumble-tower': 'Steady hands…',
    speed: 'Fastest hands win', 'california-speed': 'Fastest hands win', spit: 'Fastest hands win', nertz: 'Fastest hands win', 'ring-rush': 'Fastest hands win',
    blackjack: 'Place your bets', poker: 'Place your bets', farkle: "Roll 'em", memory: 'Sharp eyes', 'pattern-hunt': 'Sharp eyes', echo: 'Watch closely',
  };
  // A clash or slam: shared timings (ms from the start) for the full, short (rematch) and solo intros.
  const T = {
    full: { badge: 60, name: 220, vs: 430, clash: 700, tag: 780, count: 950, step: 240, hold: 400 },
    short: { badge: 0, name: 80, vs: 140, clash: 330, tag: 260, count: 520, step: 0, hold: 380 },
    solo: { badge: 60, name: 220, vs: 0, clash: 0, tag: 480, count: 780, step: 0, hold: 450 },
  };
  const FADE = 200; const CALM = 800;

  function themeFor(gameId, category, n) {
    if (n != null && n < 2) return 'solo';
    return BY_GAME[gameId] || BY_CATEGORY[category] || 'cards';
  }
  function taglineFor(gameId, theme) { return TAGS[gameId] || (THEMES[theme] || THEMES.cards).tag; }
  function countFor(theme, mode) { const c = (THEMES[theme] || THEMES.cards).count; return mode === 'full' ? c : c.slice(-1); }
  function lastAt(theme, mode) { const t = T[mode] || T.full; return t.count + (countFor(theme, mode).length - 1) * t.step; }
  function duration(mode, reduce, theme) { return reduce ? CALM : lastAt(theme || 'cards', mode) + (T[mode] || T.full).hold; }

  const esc = (x) => String(x == null ? '' : x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  function readable(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) return '#ffffff';
    const v = parseInt(m[1], 16); const l = (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) / 255;
    return l > 0.6 ? '#17181a' : '#ffffff';
  }
  function faceHTML(p) {
    if (p.face) return p.face;
    const c = p.color || '#5b6b8c';
    return `<span class="hy-seat" style="background:${esc(c)};color:${readable(c)}">${esc((String(p.name || '?').trim()[0] || '?').toUpperCase())}</span>`;
  }
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const dieSVG = (v) => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="8" fill="#fbf8f2"/>${PIPS[v].map(([a, b]) => `<circle cx="${20 + a * 10}" cy="${20 + b * 10}" r="3.6" fill="#17181a"/>`).join('')}</svg>`;
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.5 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.7z" fill="currentColor"/></svg>';

  // The theme's own backdrop (full screen, behind everything) and the pieces around the badge.
  function backdrop(theme) {
    if (theme === 'battle') {
      return `<div class="hy-radar"><i class="hy-sweep"></i>${[0, 1, 2].map((k) => `<b class="hy-blip" style="--x:${[28, 70, 60][k]}%;--y:${[34, 30, 72][k]}%"></b>`).join('')}</div><div class="hy-klax"></div>`;
    }
    if (theme === 'race') return '<div class="hy-check top"></div><div class="hy-check bottom"></div>';
    if (theme === 'party') return '<i class="hy-spot l"></i><i class="hy-spot r"></i>' + [0, 1, 2, 3, 4, 5].map((k) => `<b class="hy-spark" style="--x:${[12, 86, 20, 78, 50, 64][k]}%;--y:${[20, 18, 76, 70, 10, 88][k]}%">${STAR}</b>`).join('');
    if (theme === 'cards') return ['♠', '♥', '♦', '♣', '♠', '♥'].map((s, k) => `<b class="hy-suit ${s === '♥' || s === '♦' ? 'red' : ''}" style="--x:${[10, 84, 18, 80, 48, 90][k]}%;--y:${[16, 22, 78, 72, 90, 48][k]}%">${s}</b>`).join('');
    if (theme === 'dice') return [0, 1, 2, 3].map((k) => `<b class="hy-pip" style="--x:${[14, 86, 10, 88][k]}%;--y:${[22, 30, 74, 80][k]}%"></b>`).join('');
    if (theme === 'words') return ['A', 'Z', 'Q', 'E', 'R', 'K'].map((s, k) => `<b class="hy-float" style="--x:${[12, 86, 20, 80, 50, 92][k]}%;--y:${[18, 24, 80, 72, 92, 52][k]}%">${s}</b>`).join('');
    return '<i class="hy-ring"></i><i class="hy-ring"></i><i class="hy-ring"></i>';
  }
  function deco(theme) {
    if (theme === 'cards') return '<div class="hy-fan">' + [0, 1, 2, 3, 4, 5, 6].map(() => '<i class="hy-card"></i>').join('') + '</div>';
    if (theme === 'dice') return '<div class="hy-dice">' + [5, 3, 6].map((v) => `<i class="hy-die">${dieSVG(v)}</i>`).join('') + '</div>';
    if (theme === 'battle') return '<i class="hy-reticle"></i>';
    if (theme === 'solo') return `<i class="hy-star">${STAR}</i>`;
    return '';
  }
  // The name: big letters; the words theme deals it as letter tiles that scramble into place.
  function nameHTML(name, theme, vw) {
    if (theme !== 'words') return `<div class="hy-name">${esc(name)}</div>`;
    const words = String(name).split(/\s+/).filter(Boolean);
    const longest = Math.max(4, ...words.map((w) => w.length));
    const size = Math.max(20, Math.min(44, Math.floor(Math.min(vw * 0.88, 620) / longest) - 6));
    const A = 'ABCDEFGHIJKLMNOPRSTUVWXYZ';
    return `<div class="hy-name hy-tiles" aria-label="${esc(name)}" style="--ts:${size}px">${words.map((w) => `<span class="hy-word">${[...w].map((ch) => `<span class="hy-t"><i>${A[Math.floor(Math.random() * A.length)]}</i><b>${esc(ch)}</b></span>`).join('')}</span>`).join(' ')}</div>`;
  }
  function playersHTML(players, mode) {
    if (mode === 'solo' || !players.length) return '';
    const n = players.length;
    const face = (p, size) => `<div class="hy-p ${p.me ? 'me' : ''} ${size}">${faceHTML(p)}<span>${esc(p.me ? 'You' : p.name)}</span></div>`;
    if (n >= 5) return `<div class="hy-vs hy-lineup">${players.map((p) => face(p, 's')).join('')}</div>`;
    const me = players.findIndex((p) => p.me);
    let left; let right;
    if (me >= 0) { left = [players[me]]; right = players.filter((_, i) => i !== me); } else { const h = Math.ceil(n / 2); left = players.slice(0, h); right = players.slice(h); }
    const size = (side) => (side.length > 1 ? 's' : 'l');
    return `<div class="hy-vs"><div class="hy-side l">${left.map((p) => face(p, size(left))).join('')}</div><b class="hy-x">VS</b><div class="hy-side r">${right.map((p) => face(p, size(right))).join('')}</div><i class="hy-clash"></i></div>`;
  }

  const CSS = `
.hype { position: fixed; inset: 0; z-index: 62; display: flex; align-items: center; justify-content: center; overflow: hidden; color: #fff; background: var(--hybg); cursor: pointer; user-select: none; -webkit-user-select: none; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
  padding: max(14px, env(safe-area-inset-top)) max(14px, env(safe-area-inset-right)) max(14px, env(safe-area-inset-bottom)) max(14px, env(safe-area-inset-left)); box-sizing: border-box;
  font-family: var(--disp, var(--font-display, ui-rounded, "SF Pro Rounded", system-ui, sans-serif)); }
.hype * { box-sizing: border-box; }
.hype .hy-bg { position: absolute; inset: 0; pointer-events: none; }
.hype .hy-stage { position: relative; display: flex; flex-direction: column; align-items: center; gap: clamp(6px, 1.8vh, 16px); width: 100%; max-width: 720px; text-align: center; }
.hype .hy-top { position: relative; width: clamp(64px, 15vh, 112px); height: clamp(64px, 15vh, 112px); display: grid; place-items: center; }
.hype .hy-badge { position: relative; z-index: 2; width: 100%; height: 100%; border-radius: 24%; box-shadow: 0 0 0 3px var(--hy), 0 0 34px color-mix(in srgb, var(--hy) 55%, transparent), 0 10px 24px #0008; overflow: hidden; display: grid; place-items: center; background: #ffffff14; }
.hype .hy-badge svg, .hype .hy-badge img { width: 100%; height: 100%; display: block; }
.hype .hy-badge .hy-ico { font-size: clamp(36px, 8vh, 64px); line-height: 1; }
.hype .hy-name { font-weight: 800; font-size: clamp(28px, min(9vw, 8vh), 60px); line-height: 1.05; letter-spacing: .01em; max-width: 94vw; overflow-wrap: break-word; text-wrap: balance; text-shadow: 0 3px 0 #0006, 0 0 28px color-mix(in srgb, var(--hy) 45%, transparent); }
.hype .hy-tiles { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px calc(var(--ts) * .5); text-shadow: none; }
.hype .hy-word { display: inline-flex; gap: 3px; white-space: nowrap; }
.hype .hy-t { position: relative; display: inline-grid; place-items: center; width: var(--ts); height: calc(var(--ts) * 1.12); border-radius: 7px; background: #fbf8f2; color: #17181a; font-size: calc(var(--ts) * .66); font-weight: 800; box-shadow: 0 3px 0 color-mix(in srgb, var(--hy) 70%, #000); perspective: 300px; }
.hype .hy-t i, .hype .hy-t b { grid-area: 1 / 1; font-style: normal; backface-visibility: hidden; }
.hype .hy-t i { color: #8a8f99; }
.hype .hy-tag { display: inline-flex; align-items: center; gap: 8px; padding: 6px 16px; border-radius: 999px; background: var(--hy); color: var(--hyink); font-weight: 700; font-size: clamp(15px, min(4.4vw, 3vh), 22px); line-height: 1.2; max-width: 92vw; box-shadow: 0 6px 18px #0006; }
.hype .hy-tag b { font-size: 1.15em; }
.hype .hy-vs { position: relative; display: flex; align-items: center; justify-content: center; gap: clamp(8px, 3vw, 22px); max-width: 100%; }
.hype .hy-side { display: flex; gap: 6px; align-items: flex-start; justify-content: center; }
.hype .hy-lineup { flex-wrap: wrap; gap: 10px 12px; max-width: min(94vw, 560px); }
.hype .hy-p { display: flex; flex-direction: column; align-items: center; gap: 4px; font-family: var(--body, var(--font-body, Inter, system-ui, sans-serif)); font-weight: 700; font-size: 13px; line-height: 1.15; }
.hype .hy-p > span:last-child { max-width: 76px; overflow-wrap: anywhere; text-shadow: 0 1px 2px #000a; }
.hype .hy-p .avatar, .hype .hy-p .hy-seat { width: clamp(44px, 9vh, 64px); height: clamp(44px, 9vh, 64px); font-size: clamp(18px, 3.6vh, 26px); border-radius: 50%; box-shadow: 0 0 0 3px #fff3, 0 6px 14px #0008; }
.hype .hy-p.s .avatar, .hype .hy-p.s .hy-seat { width: clamp(38px, 7vh, 52px); height: clamp(38px, 7vh, 52px); font-size: clamp(16px, 3vh, 22px); }
.hype .hy-p.me .avatar, .hype .hy-p.me .hy-seat { box-shadow: 0 0 0 3px var(--hy), 0 0 20px color-mix(in srgb, var(--hy) 60%, transparent); }
.hype .hy-seat { display: grid; place-items: center; font-weight: 800; }
.hype .hy-x { position: relative; z-index: 2; font-weight: 900; font-style: italic; font-size: clamp(30px, 6vh, 48px); color: var(--hy); text-shadow: 0 3px 0 #000a, 0 0 18px color-mix(in srgb, var(--hy) 70%, transparent); }
.hype .hy-clash { position: absolute; left: 50%; top: 40%; width: 160px; height: 160px; margin: -80px 0 0 -80px; border-radius: 50%; border: 6px solid var(--hy); opacity: 0; pointer-events: none; }
.hype .hy-count { position: relative; height: clamp(48px, 10vh, 76px); width: 100%; }
.hype .hy-count b { position: absolute; inset: 0; display: grid; place-items: center; font-weight: 900; font-size: clamp(34px, min(9vh, 14vw), 68px); line-height: 1; opacity: 0; text-shadow: 0 4px 0 #0008; white-space: nowrap; }
.hype .hy-count b.go { color: var(--hy); font-size: clamp(36px, min(10.5vh, 15vw), 80px); text-shadow: 0 4px 0 #000a, 0 0 30px color-mix(in srgb, var(--hy) 70%, transparent); }
.hype .hy-skip { position: absolute; left: 50%; bottom: max(12px, env(safe-area-inset-bottom)); transform: translateX(-50%); padding: 6px 14px; border-radius: 999px; background: #0007; color: #fffd; font-family: var(--body, var(--font-body, Inter, system-ui, sans-serif)); font-size: 13px; font-weight: 600; white-space: nowrap; border: 1px solid #fff3; }
.hype .hy-flash { position: absolute; inset: 0; background: #fff; opacity: 0; pointer-events: none; }
/* Battle: a radar sweep with blips, a red klaxon pulse at the edges, a reticle on the badge. */
.hype .hy-radar { position: absolute; left: 50%; top: 42%; width: min(150vw, 150vh, 900px); aspect-ratio: 1; transform: translate(-50%, -50%); border-radius: 50%; opacity: .55;
  background: repeating-radial-gradient(circle, transparent 0 calc(12.5% - 1.5px), color-mix(in srgb, var(--hy) 50%, transparent) calc(12.5% - 1.5px) 12.5%), linear-gradient(transparent calc(50% - 1px), color-mix(in srgb, var(--hy) 45%, transparent) 0 calc(50% + 1px), transparent 0), linear-gradient(90deg, transparent calc(50% - 1px), color-mix(in srgb, var(--hy) 45%, transparent) 0 calc(50% + 1px), transparent 0); }
.hype .hy-sweep { position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 0deg, transparent 0 290deg, color-mix(in srgb, var(--hy) 70%, transparent) 360deg); }
.hype .hy-blip { position: absolute; left: var(--x); top: var(--y); width: 14px; height: 14px; margin: -7px; border-radius: 50%; background: var(--hy); box-shadow: 0 0 16px var(--hy); opacity: 0; }
.hype .hy-klax { position: absolute; inset: 0; box-shadow: inset 0 0 90px 24px var(--hy); opacity: 0; }
.hype .hy-reticle { position: absolute; z-index: 3; inset: -14px; border-radius: 50%; border: 3px solid var(--hy); opacity: 0; pointer-events: none;
  background: linear-gradient(var(--hy), var(--hy)) 50% 0 / 3px 16px no-repeat, linear-gradient(var(--hy), var(--hy)) 50% 100% / 3px 16px no-repeat, linear-gradient(var(--hy), var(--hy)) 0 50% / 16px 3px no-repeat, linear-gradient(var(--hy), var(--hy)) 100% 50% / 16px 3px no-repeat; }
/* Cards: a fan of backs that spreads and riffles behind the badge; suits drift in the dark. */
.hype .hy-fan { position: absolute; left: 50%; top: 50%; width: 0; height: 0; }
.hype .hy-card { position: absolute; left: -26px; top: -40px; width: 52px; height: 76px; border-radius: 7px; transform-origin: 50% 120%; background: repeating-linear-gradient(45deg, #b8323a 0 5px, #9c2830 5px 10px); border: 3px solid #fbf8f2; box-shadow: 0 4px 10px #0007; }
.hype .hy-suit, .hype .hy-float, .hype .hy-pip, .hype .hy-spark { position: absolute; left: var(--x); top: var(--y); transform: translate(-50%, -50%); font-weight: 800; opacity: 0; pointer-events: none; }
.hype .hy-suit { font-size: clamp(34px, 8vh, 64px); color: #ffffff2e; }
.hype .hy-suit.red { color: #ff6b6b40; }
/* Dice: three dice tumble down beside the badge; pips glow in the dark. */
.hype .hy-dice { position: absolute; inset: 0; }
.hype .hy-die { position: absolute; top: 50%; left: 50%; width: clamp(34px, 7vh, 48px); height: clamp(34px, 7vh, 48px); margin: calc(clamp(34px, 7vh, 48px) / -2); filter: drop-shadow(0 4px 6px #0009); }
.hype .hy-die svg { width: 100%; height: 100%; display: block; }
.hype .hy-pip { width: 18px; height: 18px; border-radius: 50%; background: var(--hy); box-shadow: 0 0 22px var(--hy); }
/* Words: letters float. */
.hype .hy-float { width: 44px; height: 48px; display: grid; place-items: center; border-radius: 8px; background: #ffffff14; color: #ffffff59; font-size: 26px; }
/* Race: checkered bands and start lights. */
.hype .hy-check { position: absolute; left: -10%; right: -10%; height: 30px; opacity: .85; background: repeating-conic-gradient(#fff 0 25%, #111 0 50%) 0 0 / 30px 30px; }
.hype .hy-check.top { top: 0; }
.hype .hy-check.bottom { bottom: 0; }
.hype .hy-lights { display: flex; gap: 10px; padding: 8px 12px; border-radius: 14px; background: #0b0d10; box-shadow: inset 0 0 0 2px #fff2; }
.hype .hy-lights i { width: clamp(20px, 4.4vh, 30px); height: clamp(20px, 4.4vh, 30px); border-radius: 50%; background: #2a2f38; }
/* Party: two spotlights sweep the stage, stars twinkle. */
.hype .hy-spot { position: absolute; bottom: -10%; width: 60vmax; height: 130vmax; transform-origin: 50% 100%; opacity: .5; background: linear-gradient(to top, color-mix(in srgb, var(--hy) 70%, #fff) 0%, transparent 85%); clip-path: polygon(46% 100%, 54% 100%, 100% 0, 0 0); }
.hype .hy-spot.l { left: -30vmax; }
.hype .hy-spot.r { right: -30vmax; }
.hype .hy-spark { width: 22px; height: 22px; color: #ffe27a; }
.hype .hy-spark svg, .hype .hy-star svg { width: 100%; height: 100%; display: block; }
/* Solo: rings rise from the badge, a star on its corner. */
.hype .hy-ring { position: absolute; left: 50%; top: 42%; width: 120px; height: 120px; margin: -60px; border-radius: 50%; border: 3px solid var(--hy); opacity: 0; }
.hype .hy-star { position: absolute; z-index: 3; right: -14px; top: -14px; width: 34px; height: 34px; color: #ffd45a; filter: drop-shadow(0 2px 3px #0009); opacity: 0; }
/* Still title card (Reduce motion): everything in place at once, no count, nothing moves. */
.hype.calm .hy-count b { opacity: 0; }
.hype.calm .hy-count b.go { opacity: 1; }
.hype.calm .hy-clash, .hype.calm .hy-klax, .hype.calm .hy-blip, .hype.calm .hy-reticle, .hype.calm .hy-ring, .hype.calm .hy-sweep { display: none; }
.hype.calm .hy-suit, .hype.calm .hy-float, .hype.calm .hy-pip, .hype.calm .hy-spark, .hype.calm .hy-star { opacity: 1; }
.hype.calm .hy-t i { display: none; }
@media (max-height: 520px) { .hype .hy-stage { gap: 4px; } .hype .hy-check { height: 18px; background-size: 18px 18px; } }
`;
  function addStyles(doc) {
    if (doc.getElementById('hype-styles')) return;
    const s = doc.createElement('style'); s.id = 'hype-styles'; s.textContent = CSS; doc.head.appendChild(s);
  }

  function show(options) {
    const o = options || {};
    const doc = (o.container && o.container.ownerDocument) || root.document;
    addStyles(doc);
    const reduce = o.reduce != null ? !!o.reduce : !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const players = o.players || [];
    const mode = o.mode === 'solo' || players.length < 2 ? 'solo' : o.mode === 'short' ? 'short' : 'full';
    const theme = THEMES[o.theme] ? o.theme : themeFor(o.gameId, o.category, mode === 'solo' ? 1 : players.length);
    const th = THEMES[theme];
    const t = T[mode];
    const words = countFor(theme, mode);
    const ms = duration(mode, reduce, theme);
    const vw = (root.innerWidth || 375);

    const el = doc.createElement('div');
    el.className = `hype hy-${theme} hy-${mode}${reduce ? ' calm' : ''}`;
    el.setAttribute('role', 'presentation');
    el.style.setProperty('--hy', th.accent); el.style.setProperty('--hyink', th.ink); el.style.setProperty('--hybg', th.bg);
    el.innerHTML = `<div class="hy-bg" aria-hidden="true">${backdrop(theme)}</div>
      <div class="hy-stage">
        <div class="hy-top">${deco(theme)}<div class="hy-badge">${o.art || `<span class="hy-ico">${th.icon}</span>`}</div></div>
        ${nameHTML(o.name || '', theme, vw)}
        <div class="hy-tag"><b aria-hidden="true">${th.icon}</b><span>${esc(o.tagline || (mode === 'solo' ? THEMES.solo.tag : taglineFor(o.gameId, theme)))}</span></div>
        ${playersHTML(players, mode)}
        ${theme === 'race' && mode === 'full' ? '<div class="hy-lights" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' : ''}
        <div class="hy-count" aria-hidden="true">${words.map((w, k) => `<b class="${k === words.length - 1 ? 'go' : ''}">${esc(w)}</b>`).join('')}</div>
      </div>
      <i class="hy-flash" aria-hidden="true"></i>
      <div class="hy-skip">Tap to skip</div>`;
    (o.container || doc.body).appendChild(el);

    const timers = new Set();
    let done = false; let gone = false;
    const later = (fn, at) => { const id = setTimeout(() => { timers.delete(id); fn(); }, at); timers.add(id); };
    const sound = (name, at) => { if (!o.sfx) return; if (at <= 0) { try { o.sfx(name, { force: true }); } catch (e) { /* no sound */ } } else later(() => sound(name, 0), at); };
    const A = (sel, frames, opts) => {
      if (reduce) return;
      const list = typeof sel === 'string' ? el.querySelectorAll(sel) : [sel];
      list.forEach((x, k) => { if (x && x.animate) { try { x.animate(frames, Object.assign({ easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'both' }, typeof opts === 'function' ? opts(k, x) : opts)); } catch (e) { /* old browser */ } } });
    };
    const stage = el.querySelector('.hy-stage');
    const goAt = lastAt(theme, mode);

    if (!reduce) {
      // The scene opens: the backdrop fades up.
      A(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 160, fill: 'backwards' });
      // The badge slams down and the screen jolts.
      A('.hy-badge', [{ transform: 'scale(2.8) rotate(-12deg)', opacity: 0 }, { transform: 'scale(.9) rotate(2deg)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], { duration: 360, delay: t.badge, easing: 'cubic-bezier(.5,0,.75,0)' });
      A(stage, [{ transform: 'none' }, { transform: 'translate(-6px, 4px)' }, { transform: 'translate(5px, -3px)' }, { transform: 'translate(-3px, 2px)' }, { transform: 'none' }], { duration: 260, delay: t.badge + 250, easing: 'ease-out', fill: 'none' });
      // The name: big letters slam in, or tiles flip from a scramble into the title.
      if (theme === 'words') {
        const tiles = el.querySelectorAll('.hy-t');
        A('.hy-t', [{ transform: 'translateY(-40px) rotate(-20deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], (k) => ({ duration: 260, delay: t.name + k * 30, fill: 'backwards' }));
        const flipAt = (k) => t.name + 260 + k * 40;
        A('.hy-t i', [{ transform: 'rotateX(0)', opacity: 1 }, { transform: 'rotateX(90deg)', opacity: 0 }], (k) => ({ duration: 130, delay: flipAt(k), easing: 'ease-in' }));
        A('.hy-t b', [{ transform: 'rotateX(-90deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], (k) => ({ duration: 150, delay: flipAt(k) + 130, easing: 'ease-out' }));
        if (!tiles.length) A('.hy-name', [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: t.name });
      } else {
        A('.hy-name', [{ transform: 'scale(1.9)', opacity: 0, filter: 'blur(6px)' }, { transform: 'scale(.96)', opacity: 1, filter: 'blur(0)', offset: 0.75 }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 320, delay: t.name, easing: 'cubic-bezier(.4,0,.7,.2)' });
      }
      // The players fly in from both sides and meet at the VS.
      A('.hy-side.l .hy-p', [{ transform: 'translateX(-70vw) rotate(-20deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], (k) => ({ duration: 320, delay: t.vs + k * 60, easing: 'cubic-bezier(.2,.9,.3,1.25)' }));
      A('.hy-side.r .hy-p', [{ transform: 'translateX(70vw) rotate(20deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], (k) => ({ duration: 320, delay: t.vs + k * 60, easing: 'cubic-bezier(.2,.9,.3,1.25)' }));
      A('.hy-lineup .hy-p', [{ transform: 'translateY(30px) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], (k) => ({ duration: 300, delay: t.vs + k * 50, easing: 'cubic-bezier(.2,.9,.3,1.3)' }));
      A('.hy-x', [{ transform: 'scale(3.2) rotate(-14deg)', opacity: 0 }, { transform: 'scale(.9)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], { duration: 280, delay: t.clash - 160 });
      A('.hy-clash', [{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1.6)', opacity: 0 }], { duration: 420, delay: t.clash, easing: 'ease-out' });
      // The tagline.
      A('.hy-tag', [{ transform: 'translateY(16px) scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: t.tag, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
      // The count: each word pops, the last one stays.
      el.querySelectorAll('.hy-count b').forEach((b, k) => {
        const at = t.count + k * t.step; const last = k === words.length - 1;
        A(b, last ? [{ transform: 'scale(2.6)', opacity: 0 }, { transform: 'scale(.92)', opacity: 1, offset: 0.6 }, { transform: 'none', opacity: 1 }]
          : [{ transform: 'scale(2)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: 0.35 }, { transform: 'scale(.9)', opacity: 1, offset: 0.8 }, { transform: 'scale(.7)', opacity: 0 }],
        { duration: last ? 300 : t.step, delay: at, easing: 'ease-out' });
      });
      // Theme backdrops.
      if (theme === 'battle') {
        A('.hy-sweep', [{ transform: 'rotate(0)' }, { transform: 'rotate(720deg)' }], { duration: goAt + 300, easing: 'linear' });
        A('.hy-blip', [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1.4)', offset: 0.3 }, { opacity: 0, transform: 'scale(1)' }], (k) => ({ duration: 700, delay: 200 + k * 260, iterations: 2 }));
        A('.hy-klax', [{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0 }], { duration: 420, delay: 0, iterations: Math.max(1, Math.round(goAt / 420)), easing: 'ease-in-out' });
        A('.hy-reticle', [{ transform: 'scale(1.8) rotate(-90deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: Math.max(0, goAt - 520), easing: 'cubic-bezier(.2,.9,.3,1.2)' });
        A('.hy-flash', [{ opacity: 0 }, { opacity: 0.55 }, { opacity: 0 }], { duration: 260, delay: goAt, easing: 'ease-out' });
        A(stage, [{ transform: 'none' }, { transform: 'translate(8px, -5px)' }, { transform: 'translate(-6px, 4px)' }, { transform: 'translate(3px, -2px)' }, { transform: 'none' }], { duration: 280, delay: goAt + 30, easing: 'ease-out', fill: 'none' });
      } else if (theme === 'cards') {
        const cards = el.querySelectorAll('.hy-card'); const n = cards.length;
        cards.forEach((c, k) => {
          const a = (k - (n - 1) / 2) * 17;
          A(c, [{ transform: 'translateY(-70vh) rotate(0deg)', opacity: 0 }, { transform: 'rotate(0deg)', opacity: 1, offset: 0.35 }, { transform: `rotate(${a}deg)`, opacity: 1 }], { duration: 520, delay: 40 + k * 25 });
          A(c, [{ translate: '0 0' }, { translate: `0 ${k % 2 ? -10 : -4}px` }, { translate: '0 0' }], { duration: 160, delay: 620 + k * 45, easing: 'ease-in-out', fill: 'none' });
        });
        A('.hy-suit', [{ opacity: 0, transform: 'translate(-50%, -30%) rotate(-20deg)' }, { opacity: 1, transform: 'translate(-50%, -50%) rotate(0)' }], (k) => ({ duration: 500, delay: 120 + k * 90 }));
      } else if (theme === 'dice') {
        const spots = [[-1.25, 0.35, -18], [1.25, 0.25, 14], [0.95, -0.85, 28]];
        el.querySelectorAll('.hy-die').forEach((d, k) => {
          const [x, y, r] = spots[k];
          A(d, [{ transform: `translate(${x * 60}px, -70vh) rotate(${-540 + k * 90}deg)`, opacity: 0 }, { transform: `translate(calc(${x} * 100%), calc(${y} * 100% + 10px)) rotate(${r - 20}deg)`, opacity: 1, offset: 0.65 }, { transform: `translate(calc(${x} * 100%), calc(${y} * 100% - 8px)) rotate(${r + 6}deg)`, opacity: 1, offset: 0.82 }, { transform: `translate(calc(${x} * 100%), calc(${y} * 100%)) rotate(${r}deg)`, opacity: 1 }], { duration: 620, delay: 80 + k * 110, easing: 'cubic-bezier(.3,.6,.4,1)' });
        });
        A('.hy-pip', [{ opacity: 0, transform: 'translate(-50%, -50%) scale(0)' }, { opacity: 0.9, transform: 'translate(-50%, -50%) scale(1.3)' }, { opacity: 0.5, transform: 'translate(-50%, -50%) scale(1)' }], (k) => ({ duration: 500, delay: 200 + k * 140 }));
      } else if (theme === 'words') {
        A('.hy-float', [{ opacity: 0, transform: 'translate(-50%, -20%) rotate(-30deg)' }, { opacity: 1, transform: 'translate(-50%, -50%) rotate(0)' }], (k) => ({ duration: 480, delay: 100 + k * 90 }));
      } else if (theme === 'race') {
        A('.hy-check.top', [{ transform: 'translateX(-30px)' }, { transform: 'translateX(0)' }], { duration: goAt + 200, easing: 'linear' });
        A('.hy-check.bottom', [{ transform: 'translateX(0)' }, { transform: 'translateX(-30px)' }], { duration: goAt + 200, easing: 'linear' });
        A('.hy-check', [{ opacity: 0 }, { opacity: 0.85 }], { duration: 240, fill: 'backwards' });
        A('.hy-lights', [{ transform: 'translateY(-20px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 240, delay: t.tag });
        el.querySelectorAll('.hy-lights i').forEach((li, k) => {
          if (k < 3) A(li, [{ background: '#2a2f38', boxShadow: 'none' }, { background: '#ff3b30', boxShadow: '0 0 18px #ff3b30' }], { duration: 80, delay: t.count + k * t.step, easing: 'linear' });
          A(li, [{ background: '#4ade80', boxShadow: '0 0 22px #4ade80' }, { background: '#4ade80', boxShadow: '0 0 22px #4ade80' }], { duration: 400, delay: goAt, easing: 'linear', fill: 'forwards' });
        });
      } else if (theme === 'party') {
        A('.hy-spot.l', [{ transform: 'rotate(38deg)', opacity: 0 }, { transform: 'rotate(18deg)', opacity: 0.5, offset: 0.3 }, { transform: 'rotate(42deg)', opacity: 0.5, offset: 0.7 }, { transform: 'rotate(30deg)', opacity: 0.5 }], { duration: goAt + 200, easing: 'ease-in-out' });
        A('.hy-spot.r', [{ transform: 'rotate(-38deg)', opacity: 0 }, { transform: 'rotate(-18deg)', opacity: 0.5, offset: 0.3 }, { transform: 'rotate(-42deg)', opacity: 0.5, offset: 0.7 }, { transform: 'rotate(-30deg)', opacity: 0.5 }], { duration: goAt + 200, easing: 'ease-in-out' });
        A('.hy-spark', [{ opacity: 0, transform: 'translate(-50%, -50%) scale(0) rotate(0)' }, { opacity: 1, transform: 'translate(-50%, -50%) scale(1.2) rotate(90deg)', offset: 0.5 }, { opacity: 0.7, transform: 'translate(-50%, -50%) scale(.9) rotate(140deg)' }], (k) => ({ duration: 600, delay: 150 + k * 120 }));
      } else {
        A('.hy-ring', [{ transform: 'scale(.4)', opacity: 0.9 }, { transform: 'scale(3.2)', opacity: 0 }], (k) => ({ duration: 900, delay: 120 + k * 260, easing: 'ease-out' }));
        A('.hy-star', [{ transform: 'scale(0) rotate(-120deg)', opacity: 0 }, { transform: 'scale(1.3) rotate(10deg)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], { duration: 360, delay: t.tag - 80 });
      }
      A('.hy-skip', [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 300 });
    }

    // Sounds: the theme's sting, a tick on each count word, then the last word lands.
    sound(th.sting, 0);
    if (!reduce) {
      words.forEach((w, k) => { if (k < words.length - 1) sound('hypeTick', t.count + k * t.step); });
      sound(theme === 'battle' ? 'boom' : 'hypeGo', goAt);
    }

    function remove() { if (gone) return; gone = true; el.remove(); }
    function finish(fast) {
      if (done) return; done = true;
      timers.forEach(clearTimeout); timers.clear();
      el.style.pointerEvents = 'none'; // a tap during the fade reaches the table
      try { if (o.onDone) o.onDone(); } catch (e) { setTimeout(() => { throw e; }); }
      if (reduce || !el.animate) { remove(); return; }
      try { el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: fast ? 140 : FADE, fill: 'forwards' }).finished.then(remove, remove); } catch (e) { remove(); }
    }
    later(() => finish(false), ms);
    const onTap = (e) => { if (e && e.preventDefault) e.preventDefault(); if (e && e.stopPropagation) e.stopPropagation(); finish(true); };
    el.addEventListener('pointerdown', onTap);
    el.addEventListener('click', onTap);
    const onKey = (e) => { if (!el.isConnected) { doc.removeEventListener('keydown', onKey, true); return; } if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { doc.removeEventListener('keydown', onKey, true); onTap(e); } };
    doc.addEventListener('keydown', onKey, true);

    const handle = {
      el, ms, theme, mode,
      /** End now: the next screen starts and this fades quickly. */
      skip() { finish(true); },
      /** Take it away with no hand-over (the table closed under it). */
      stop() { done = true; timers.forEach(clearTimeout); timers.clear(); remove(); },
      /** Hold the whole scene still at `at` ms (screenshots and tests); skip() or stop() still end it. */
      freeze(at) {
        timers.forEach(clearTimeout); timers.clear();
        (el.getAnimations ? el.getAnimations({ subtree: true }) : []).forEach((a) => { try { a.pause(); a.currentTime = at; } catch (e) { /* finished */ } });
      },
    };
    api.current = handle;
    return handle;
  }

  const api = { THEMES, BY_GAME, BY_CATEGORY, themeFor, taglineFor, duration, show };
  root.Hype = api;
  if (typeof module === 'object' && module && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
