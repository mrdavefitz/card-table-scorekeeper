/*
 * Who goes first? Five quick, random mini games that pick the first player.
 *
 * This one file is shared, word for word, by House Rules (public/first-pick.js) and
 * Card Table Scorekeeper (first-pick.js). Change it in one, copy it to the other.
 *
 *   FirstPick.KINDS                    [{ id, short, name, icon, min, max }]
 *   FirstPick.kindsFor(n)              the kinds that suit n players
 *   FirstPick.play(kind, n, rand?)     plays it out: { kind, n, winner, rounds, spin? }
 *                                      (kind 'random' or null picks one at random)
 *   FirstPick.duration(result)         how long show() takes to reach "X goes first!", in ms
 *   FirstPick.show(container, result, players, options?)
 *       players: [{ name, color?, face? (HTML), me? }] in the same order the result uses
 *       options: { reduce, onDone, skip (false: no Skip button), go (false: no Let's play
 *                  button), auto (ms to wait after the result before onDone; 0 waits for a tap) }
 *       returns { skip(), stop() }
 *
 * Every game is fair: each player is equally likely to go first. Ties play again.
 * Reduce motion shows the finished result straight away. The file runs as a plain
 * script, as an ES module (House Rules' server imports it) and has no dependencies.
 */
(function firstPickModule(root) {
  'use strict';

  const KINDS = [
    { id: 'spin', short: 'Spin', name: 'Spin the arrow', icon: '🎯', min: 2, max: 8 },
    { id: 'card', short: 'High card', name: 'High card', icon: '🃏', min: 2, max: 8 },
    { id: 'dice', short: 'Dice', name: 'Dice roll-off', icon: '🎲', min: 2, max: 8 },
    { id: 'rps', short: 'Rock paper', name: 'Rock, paper, scissors', icon: '✊', min: 2, max: 4 },
    { id: 'straws', short: 'Straws', name: 'Longest straw', icon: '🥢', min: 2, max: 8 },
  ];
  const SHAPES = ['rock', 'paper', 'scissors'];
  const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
  const SHAPE_ICON = { rock: '✊', paper: '✋', scissors: '✌️' };
  const SHAPE_WORD = { rock: 'Rock', paper: 'Paper', scissors: 'Scissors' };
  const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const SUITS = ['♠', '♥', '♦', '♣'];
  const RANK_WORD = { A: 'An ace', K: 'A king', Q: 'A queen', J: 'A jack', 8: 'An 8' };

  // Timing, shared by show() and duration() so a server can hold its bots for exactly as long.
  const T = { spin: 2800, flip: 420, flipGap: 200, rollMs: 1000, rpsBeat: 380, straw: 520, strawGap: 220, settle: 900, tie: 900, banner: 1500 };

  function fairRandom() {
    const c = root.crypto;
    if (c && c.getRandomValues) { const a = new Uint32Array(1); c.getRandomValues(a); return a[0] / 4294967296; }
    return Math.random();
  }
  const below = (n, rand) => Math.min(n - 1, Math.floor(rand() * n));
  function shuffled(list, rand) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = below(i + 1, rand); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function kindsFor(n) { return KINDS.filter((k) => n >= k.min && n <= k.max); }

  /** Plays one game for n players. Returns the winner's index (0..n-1) and every round, for show(). */
  function play(kind, n, rand) {
    rand = rand || fairRandom;
    n = Math.max(2, Math.floor(n) || 2);
    const options = kindsFor(n);
    let k = options.find((x) => x.id === kind);
    if (!k) k = options.length ? options[below(options.length, rand)] : KINDS[0]; // more than 8 people: the arrow works for any number
    const all = Array.from({ length: n }, (_, i) => i);
    const out = { kind: k.id, n, winner: 0, rounds: [] };

    if (k.id === 'spin') {
      out.winner = below(n, rand);
      // Where in the winner's slice the arrow stops, and how many whole turns it makes first.
      out.spin = { turns: 3 + below(2, rand), offset: Math.round((rand() * 0.6 - 0.3) * 100) / 100 };
      return out;
    }
    if (k.id === 'straws') {
      const lengths = shuffled(all.map((i) => 40 + Math.round((i * 56) / Math.max(1, n - 1))), rand);
      out.rounds.push({ idx: all, lengths });
      out.winner = lengths.indexOf(Math.max(...lengths));
      return out;
    }
    if (k.id === 'rps') {
      // Everyone throws at once. Two shapes showing: the beaten ones drop out. One or all three: throw again.
      // A game that runs past five throws is played again from the start (still fair to everyone).
      for (let attempt = 0; attempt < 200; attempt++) {
        const rounds = [];
        let left = all;
        while (left.length > 1 && rounds.length < 6) {
          const throws = left.map(() => SHAPES[below(3, rand)]);
          rounds.push({ idx: left, throws });
          const shown = [...new Set(throws)];
          if (shown.length !== 2) continue;
          const win = BEATS[shown[0]] === shown[1] ? shown[0] : shown[1];
          left = left.filter((_, j) => throws[j] === win);
        }
        if (left.length === 1 && rounds.length <= 5) { out.rounds = rounds; out.winner = left[0]; return out; }
      }
      return play('spin', n, rand);
    }
    // High card and dice: everyone draws or rolls, the tied top players go again.
    let left = all;
    while (left.length > 1 && out.rounds.length < 12) {
      if (k.id === 'card') {
        const deck = shuffled(RANKS.flatMap((r, v) => SUITS.map((s) => ({ r, s, v: v + 2 }))), rand);
        const cards = left.map((_, j) => deck[j]);
        const top = Math.max(...cards.map((c) => c.v));
        out.rounds.push({ idx: left, cards });
        left = left.filter((_, j) => cards[j].v === top);
      } else {
        const dice = left.map(() => [1 + below(6, rand), 1 + below(6, rand)]);
        const sums = dice.map((d) => d[0] + d[1]);
        const top = Math.max(...sums);
        out.rounds.push({ idx: left, dice });
        left = left.filter((_, j) => sums[j] === top);
      }
    }
    out.winner = left.length === 1 ? left[0] : left[below(left.length, rand)];
    return out;
  }

  /** Milliseconds from the start of show() until the "goes first" banner has had its moment. */
  function duration(r) {
    if (!r) return 0;
    const rounds = (r.rounds || []).length;
    const ties = Math.max(0, rounds - 1) * T.tie;
    let ms = 0;
    if (r.kind === 'spin') ms = T.spin + 300;
    else if (r.kind === 'straws') ms = r.n * T.strawGap + T.straw + T.settle;
    else if (r.kind === 'card') ms = (r.rounds || []).reduce((a, x) => a + x.idx.length * T.flipGap + T.flip + T.settle, 0) + ties;
    else if (r.kind === 'dice') ms = rounds * (T.rollMs + T.settle) + ties;
    else if (r.kind === 'rps') ms = rounds * (T.rpsBeat * 4 + T.settle) + ties;
    return ms + T.banner;
  }

  /** One line for a log: "Mia won the high card draw (K♠) and goes first". */
  function summary(r, names) {
    const who = names[r.winner] || 'Someone';
    const last = (r.rounds || [])[r.rounds.length - 1];
    const j = last ? last.idx.indexOf(r.winner) : -1;
    if (r.kind === 'card' && j >= 0) return `${who} drew the high card (${last.cards[j].r}${last.cards[j].s}) and goes first`;
    if (r.kind === 'dice' && j >= 0) return `${who} rolled ${last.dice[j][0] + last.dice[j][1]} and goes first`;
    if (r.kind === 'rps' && j >= 0) return `${who} won rock, paper, scissors with ${SHAPE_WORD[last.throws[j]].toLowerCase()} and goes first`;
    if (r.kind === 'straws') return `${who} drew the longest straw and goes first`;
    return `The arrow picked ${who} to go first`;
  }

  // ---------------------------------------------------------------------------------------------
  // Drawing it

  const CSS = `
.fp{--fp-ink:#fff;--fp-muted:rgba(255,255,255,.72);--fp-gold:#ffd25e;--fp-win:#86c9bb;display:flex;flex-direction:column;align-items:center;gap:16px;width:100%;max-width:560px;margin:0 auto;padding:16px;color:var(--fp-ink);font-variant-numeric:tabular-nums;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.fp-head{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center}
.fp-title{font-size:26px;font-weight:700;line-height:1.15;letter-spacing:-.01em}
.fp-kind{display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:var(--fp-muted)}
.fp-kind b{font-size:22px;line-height:1}
.fp-stage{position:relative;width:100%;min-height:240px;display:flex;align-items:center;justify-content:center}
.fp-say{min-height:28px;font-size:18px;font-weight:700;text-align:center;color:var(--fp-gold)}
.fp-seats{display:flex;flex-wrap:wrap;justify-content:center;gap:16px 8px;width:100%}
.fp-seat{display:flex;flex-direction:column;align-items:center;gap:8px;width:84px;transition:opacity .25s}
.fp-seat.out{opacity:.35}
.fp-who{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;max-width:100%}
.fp-name{font-size:13px;font-weight:600;max-width:84px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fp-face{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;flex-shrink:0;overflow:hidden}
.fp-face>*{max-width:100%;max-height:100%}
.fp-seat.win .fp-face,.fp-ring .win .fp-face{box-shadow:0 0 0 3px var(--fp-gold)}
.fp-card{position:relative;width:56px;height:78px;perspective:500px}
.fp-card i{position:absolute;inset:0;border-radius:8px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;font-style:normal;transition:transform .42s cubic-bezier(.3,.7,.3,1)}
.fp-card .back{background:repeating-linear-gradient(45deg,#3f6fb8 0 6px,#335d9e 6px 12px);border:3px solid #fff}
.fp-card .front{background:#fff;color:#17181a;transform:rotateY(180deg);font-size:24px;font-weight:700;line-height:1}
.fp-card .front small{font-size:22px;font-weight:400}
.fp-card .front.red{color:#d03c32}
.fp-card.up .back{transform:rotateY(-180deg)}.fp-card.up .front{transform:rotateY(0)}
.fp-dice{display:flex;gap:6px}
.fp-die{width:34px;height:34px;border-radius:8px;background:#fff;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:5px;gap:1px}
.fp-die span{width:6px;height:6px;border-radius:50%;background:#17181a;place-self:center}
.fp-total{font-size:15px;font-weight:700;min-height:20px}
.fp-hand{font-size:44px;line-height:1;height:52px;display:flex;align-items:center;justify-content:center}
.fp-straw{width:84px;height:132px;position:relative;display:flex;justify-content:center;overflow:hidden}
.fp-straw .stick{position:absolute;bottom:30px;width:10px;border-radius:5px 5px 2px 2px;background:repeating-linear-gradient(0deg,#f2cf6b 0 8px,#e8735f 8px 14px)}
.fp-straw .fist{position:absolute;bottom:0;width:46px;height:38px;border-radius:14px 14px 18px 18px;background:#e6b98f;z-index:1}
.fp-ring{position:relative;width:min(300px,80vw);aspect-ratio:1}
.fp-ring .dial{position:absolute;inset:18%;border-radius:50%;background:rgba(255,255,255,.1)}
.fp-ring .arrow{position:absolute;left:50%;top:50%;width:0;height:0}
.fp-ring .arrow svg{position:absolute;left:-18px;top:-74px;width:36px;height:92px;overflow:visible}
.fp-ring .pin{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;background:var(--fp-gold)}
.fp-ring .fp-who{position:absolute;transform:translate(-50%,-50%);width:84px}
.fp-banner{min-height:44px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:28px;font-weight:800;text-align:center;line-height:1.15}
.fp-banner:empty{visibility:hidden}
.fp-foot{display:flex;gap:8px;justify-content:center;min-height:44px}
.fp-btn{min-height:44px;padding:8px 24px;border-radius:12px;border:0;font:inherit;font-size:16px;font-weight:600;cursor:pointer;background:rgba(255,255,255,.14);color:inherit;touch-action:manipulation;transition:transform .16s cubic-bezier(.23,1,.32,1)}
.fp-btn:active{transform:scale(.97)}
.fp-btn.go{background:var(--fp-gold);color:#17181a}
.fp-btn:focus-visible{outline:2px solid var(--fp-gold);outline-offset:2px}
@media (max-width:420px){.fp{padding:16px 8px}.fp-seats{gap:16px 4px}.fp-seat{width:68px}.fp-name{max-width:68px}.fp-card{width:48px;height:68px}.fp-die{width:28px;height:28px;padding:4px}.fp-die span{width:5px;height:5px}.fp-hand{font-size:38px}}
@media (prefers-reduced-motion:reduce){.fp *{transition:none!important}}
`;
  function addStyles(doc) {
    if (doc.getElementById('first-pick-styles')) return;
    const s = doc.createElement('style'); s.id = 'first-pick-styles'; s.textContent = CSS; doc.head.appendChild(s);
  }
  const esc = (x) => String(x == null ? '' : x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  function readable(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) return '#17181a';
    const v = parseInt(m[1], 16); const l = (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) / 255;
    return l > 0.6 ? '#17181a' : '#ffffff';
  }
  function faceHTML(p) {
    if (p.face) return `<span class="fp-face">${p.face}</span>`;
    const bg = p.color || '#bfb0e3';
    const seat = /^Player (\d+)$/.exec(String(p.name || '').trim());
    const mark = seat ? seat[1] : (String(p.name || '?').trim().charAt(0).toUpperCase() || '?');
    return `<span class="fp-face" style="background:${esc(bg)};color:${readable(bg)}">${esc(mark)}</span>`;
  }
  const whoHTML = (p) => `<span class="fp-who">${faceHTML(p)}<span class="fp-name">${esc(p.me ? 'You' : p.name)}</span></span>`;
  const PIPS = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const dieHTML = (v) => `<span class="fp-die" aria-label="${v}">${(PIPS[v] || []).map((c) => `<span style="grid-area:${Math.ceil(c / 3)}/${((c - 1) % 3) + 1}"></span>`).join('')}</span>`;
  const cardFront = (c) => `<i class="front${c.s === '♥' || c.s === '♦' ? ' red' : ''}">${esc(c.r)}<small>${c.s}</small></i>`;

  function show(container, result, players, options) {
    options = options || {};
    const doc = container.ownerDocument || root.document;
    addStyles(doc);
    const reduce = options.reduce != null ? options.reduce : !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const kind = KINDS.find((k) => k.id === result.kind) || KINDS[0];
    const P = (i) => players[i] || { name: `Player ${i + 1}` };
    const timers = new Set();
    let stopped = false; let finished = false; let skipping = reduce;

    container.innerHTML = `<div class="fp" role="dialog" aria-label="Who goes first?">
      <div class="fp-head"><div class="fp-title">Who goes first?</div><div class="fp-kind"><b aria-hidden="true">${kind.icon}</b>${esc(kind.name)}</div></div>
      <div class="fp-stage"></div>
      <div class="fp-say" aria-live="polite"></div>
      <div class="fp-banner" aria-live="assertive"></div>
      <div class="fp-foot"></div></div>`;
    const box = container.firstElementChild;
    const stage = box.querySelector('.fp-stage');
    const say = box.querySelector('.fp-say');
    const banner = box.querySelector('.fp-banner');
    const foot = box.querySelector('.fp-foot');
    if (options.skip !== false && !reduce) {
      foot.innerHTML = '<button type="button" class="fp-btn" data-fp="skip">Skip</button>';
      foot.firstChild.addEventListener('click', () => api.skip());
    }

    const wait = (ms) => new Promise((res) => { if (skipping || stopped) return res(); const t = setTimeout(() => { timers.delete(t); res(); }, ms); timers.add(t); });
    const anim = (el, frames, opts) => { if (!skipping && el && el.animate) { try { return el.animate(frames, opts); } catch (e) { /* old browser */ } } return null; };
    const pop = (el) => anim(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' });

    function seatsRow(round, inner) {
      return `<div class="fp-seats">${result.rounds[0].idx.map((i) => {
        const j = round.idx.indexOf(i);
        return `<div class="fp-seat${j < 0 ? ' out' : ''}" data-i="${i}">${whoHTML(P(i))}${inner(i, j)}</div>`;
      }).join('')}</div>`;
    }
    const seatEl = (i) => stage.querySelector(`.fp-seat[data-i="${i}"]`);
    function markWinners(round, winners) {
      for (const i of result.rounds[0].idx) {
        const el = seatEl(i); if (!el) continue;
        if (!winners.includes(i)) el.classList.add('out');
        else if (winners.length === 1) { el.classList.add('win'); pop(el.querySelector('.fp-face')); }
      }
    }
    const tieWords = (n) => (n === 2 ? 'A tie! Those two go again.' : `A tie! Those ${n} go again.`);

    async function runCard() {
      for (let r = 0; r < result.rounds.length; r++) {
        const round = result.rounds[r];
        stage.innerHTML = seatsRow(round, (i, j) => (j < 0 ? '<div class="fp-card"></div>' : `<div class="fp-card"><i class="back"></i>${cardFront(round.cards[j])}</div>`));
        say.textContent = r ? 'Draw again!' : 'Everyone draws a card…';
        const cardEls = round.idx.map((i) => seatEl(i).querySelector('.fp-card'));
        cardEls.forEach((el, k) => anim(el, [{ transform: 'translateY(-40px) rotate(-10deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: k * 60, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'backwards' }));
        for (const el of cardEls) { await wait(T.flipGap); el.classList.add('up'); }
        await wait(T.flip);
        const top = Math.max(...round.cards.map((c) => c.v));
        const winners = round.idx.filter((_, j) => round.cards[j].v === top);
        markWinners(round, winners);
        say.textContent = winners.length > 1 ? tieWords(winners.length) : `${RANK_WORD[round.cards[round.idx.indexOf(winners[0])].r] || `A ${round.cards[round.idx.indexOf(winners[0])].r}`} is the highest!`;
        await wait(T.settle + (winners.length > 1 ? T.tie : 0));
      }
    }

    async function runDice() {
      for (let r = 0; r < result.rounds.length; r++) {
        const round = result.rounds[r];
        stage.innerHTML = seatsRow(round, (i, j) => (j < 0 ? '<div class="fp-dice"></div><div class="fp-total"></div>' : `<div class="fp-dice">${dieHTML(1)}${dieHTML(1)}</div><div class="fp-total"></div>`));
        say.textContent = r ? 'Roll again!' : 'Everyone rolls…';
        const boxes = round.idx.map((i) => seatEl(i).querySelector('.fp-dice'));
        if (!skipping) {
          const spins = Math.round(T.rollMs / 90);
          for (let s = 0; s < spins && !skipping && !stopped; s++) {
            boxes.forEach((b, k) => { b.innerHTML = dieHTML(1 + ((s * 7 + k * 3) % 6)) + dieHTML(1 + ((s * 5 + k + 2) % 6)); });
            if (s === 0) boxes.forEach((b) => b.querySelectorAll('.fp-die').forEach((d, q) => anim(d, [{ transform: 'rotate(0) translateY(0)' }, { transform: `rotate(${q ? -1 : 1}turn) translateY(-14px)`, offset: 0.5 }, { transform: 'rotate(2turn) translateY(0)' }], { duration: T.rollMs, easing: 'cubic-bezier(.2,.7,.3,1)' })));
            await wait(90);
          }
        }
        boxes.forEach((b, k) => { const d = round.dice[k]; b.innerHTML = dieHTML(d[0]) + dieHTML(d[1]); b.nextElementSibling.textContent = String(d[0] + d[1]); });
        const sums = round.dice.map((d) => d[0] + d[1]);
        const top = Math.max(...sums);
        const winners = round.idx.filter((_, j) => sums[j] === top);
        markWinners(round, winners);
        say.textContent = winners.length > 1 ? tieWords(winners.length) : `${top} is the highest roll!`;
        await wait(T.settle + (winners.length > 1 ? T.tie : 0));
      }
    }

    async function runRps() {
      for (let r = 0; r < result.rounds.length; r++) {
        const round = result.rounds[r];
        stage.innerHTML = seatsRow(round, (i, j) => `<div class="fp-hand">${j < 0 ? '' : '✊'}</div>`);
        const hands = round.idx.map((i) => seatEl(i).querySelector('.fp-hand'));
        for (const word of ['Rock…', 'Paper…', 'Scissors…']) {
          say.textContent = word;
          hands.forEach((h) => anim(h, [{ transform: 'translateY(0)' }, { transform: 'translateY(-16px)', offset: 0.4 }, { transform: 'translateY(0)' }], { duration: T.rpsBeat - 40, easing: 'ease-out' }));
          await wait(T.rpsBeat);
        }
        say.textContent = 'Shoot!';
        hands.forEach((h, k) => { h.textContent = SHAPE_ICON[round.throws[k]]; h.setAttribute('aria-label', SHAPE_WORD[round.throws[k]]); pop(h); });
        await wait(T.rpsBeat);
        const shown = [...new Set(round.throws)];
        let winners = round.idx;
        if (shown.length === 2) { const win = BEATS[shown[0]] === shown[1] ? shown[0] : shown[1]; winners = round.idx.filter((_, j) => round.throws[j] === win); say.textContent = `${SHAPE_WORD[win]} beats ${SHAPE_WORD[BEATS[win]].toLowerCase()}!`; }
        else say.textContent = shown.length === 1 ? 'Same again! Throw again.' : 'All three! Throw again.';
        if (shown.length === 2) markWinners(round, winners);
        const again = winners.length > 1;
        await wait(T.settle + (again ? T.tie : 0));
      }
    }

    async function runStraws() {
      const round = result.rounds[0];
      stage.innerHTML = seatsRow(round, (i, j) => `<div class="fp-straw"><span class="stick" style="height:${round.lengths[j]}px"></span><span class="fist"></span></div>`);
      say.textContent = 'Everyone pulls a straw…';
      const sticks = round.idx.map((i) => seatEl(i).querySelector('.stick'));
      sticks.forEach((s) => { if (!skipping) s.style.transform = 'translateY(calc(100% - 6px))'; });
      for (const s of sticks) {
        await wait(T.strawGap);
        if (!skipping) { s.style.transition = `transform ${T.straw}ms cubic-bezier(.2,.8,.25,1)`; }
        s.style.transform = '';
      }
      await wait(T.straw);
      markWinners(round, [result.winner]);
      say.textContent = 'The longest straw wins!';
      await wait(T.settle);
    }

    async function runSpin() {
      const n = result.n;
      const R = 42; // percent of the ring
      stage.innerHTML = `<div class="fp-ring"><div class="dial"></div>${Array.from({ length: n }, (_, i) => {
        const a = (i / n) * 2 * Math.PI;
        return `<div class="fp-seat" data-i="${i}" style="position:absolute;inset:0;width:auto;pointer-events:none"><div style="position:absolute;left:${50 + R * Math.sin(a)}%;top:${50 - R * Math.cos(a)}%">${whoHTML(P(i))}</div></div>`;
      }).join('')}<div class="arrow"><svg viewBox="0 0 36 92" aria-hidden="true"><path d="M18 0 L34 30 L23 30 L23 92 L13 92 L13 30 L2 30 Z" fill="#ffd25e"/></svg></div><div class="pin"></div></div>`;
      say.textContent = 'Round and round it goes…';
      const end = (result.spin ? result.spin.turns : 3) * 360 + ((result.winner + (result.spin ? result.spin.offset : 0)) / n) * 360;
      const arrow = stage.querySelector('.arrow');
      const a = anim(arrow, [{ transform: 'rotate(0deg)' }, { transform: `rotate(${end}deg)` }], { duration: T.spin, easing: 'cubic-bezier(.12,.75,.2,1)', fill: 'forwards' });
      arrow.style.transform = `rotate(${end}deg)`;
      await wait(T.spin);
      if (a) a.cancel();
      const win = seatEl(result.winner);
      if (win) { win.classList.add('win'); win.querySelector('.fp-face').style.boxShadow = '0 0 0 3px var(--fp-gold)'; pop(win.querySelector('.fp-face')); }
      for (let i = 0; i < n; i++) if (i !== result.winner) seatEl(i).classList.add('out');
      say.textContent = 'It stopped!';
      await wait(300);
    }

    function finish() {
      if (finished || stopped) return;
      finished = true;
      const w = P(result.winner);
      banner.innerHTML = `<span aria-hidden="true">🎉</span><span>${esc(w.me ? 'You go first!' : `${w.name} goes first!`)}</span>`;
      pop(banner);
      const done = () => { if (stopped) return; stopped = true; timers.forEach(clearTimeout); if (options.onDone) options.onDone(); };
      foot.innerHTML = options.go === false ? '' : '<button type="button" class="fp-btn go" data-fp="go">Let’s play</button>';
      const go = foot.firstChild;
      if (go) {
        go.addEventListener('click', done);
        try { go.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
      const hold = options.auto != null ? options.auto : T.banner;
      if (hold > 0) { const t = setTimeout(done, reduce ? Math.max(hold, 2500) : hold); timers.add(t); }
    }

    const runners = { card: runCard, dice: runDice, rps: runRps, straws: runStraws, spin: runSpin };
    const run = () => (runners[result.kind] || runSpin)().then(finish);
    run();

    const api = {
      /** Jump to the result: the rest plays out instantly. */
      skip() {
        if (finished || stopped) return;
        skipping = true;
        timers.forEach((t) => { clearTimeout(t); });
        timers.clear();
        // The cleared waits never resolve, so the old run stops where it is; this one draws the end at once.
        run();
      },
      stop() { stopped = true; timers.forEach(clearTimeout); timers.clear(); },
    };
    return api;
  }

  const api = { KINDS, kindsFor, play, duration, summary, show, SHAPE_ICON };
  root.FirstPick = api;
  if (typeof module === 'object' && module && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
