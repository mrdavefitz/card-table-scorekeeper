/*
  Card Table Scorekeeper: Bingo caller, in step with House Rules' Bingo.
  This phone sits in the middle of the table and calls the numbers (1 to 75, B I N G O) on paper
  cards. A big ball shows each call, the board below lights every number called so far, and when
  someone shouts Bingo you tap their name: the called numbers stay on screen to check their card.
  Load after mini-games.js. Registered with MiniGames.register; uses MiniGames.kit.
*/
(function () {
  'use strict';
  const MG = window.MiniGames;
  if (!MG || !MG.register) return;
  const kit = MG.kit;
  const el = kit.createElement;
  const button = kit.createButton;
  const reduceMotion = function () { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  const LETTERS = 'BINGO';
  /* The same ball colours as House Rules. */
  const INK = { B: '#5b9bf0', I: '#e5484d', N: '#9b9ea4', G: '#4cc38a', O: '#e9b949' };
  const letterOf = function (n) { return LETTERS[Math.floor((n - 1) / 15)]; };

  const STYLE = `
.bingo-call { display: flex; align-items: center; gap: 16px; }
.bingo-ball { width: 112px; height: 112px; flex-shrink: 0; border-radius: 50%; background: #fff; border: 10px solid var(--ball); display: flex; flex-direction: column; align-items: center; justify-content: center; color: #17181a; line-height: 1; }
.bingo-ball b { font: 800 20px/1 var(--font-body); color: var(--ball); }
.bingo-ball span { font: 700 44px/1 var(--font-mono, ui-monospace, monospace); font-variant-numeric: tabular-nums; }
.bingo-ball.bingo-new { animation: bingo-in .52s cubic-bezier(.23,1,.32,1) both; }
@keyframes bingo-in { from { transform: translateX(140px) rotate(300deg) scale(.6); opacity: 0; } 70% { transform: translateX(-6px) rotate(-10deg) scale(1.05); opacity: 1; } to { transform: none; } }
.bingo-board { display: grid; grid-template-columns: 28px repeat(15, minmax(0, 1fr)); gap: 3px; width: var(--mini-game-square-board-width, min(100%, 560px)); }
.bingo-board .bingo-letter { font: 800 18px/24px var(--font-body); text-align: center; color: var(--ball); }
.bingo-board .bingo-num { aspect-ratio: 1; display: flex; align-items: center; justify-content: center; border-radius: 6px; background: var(--surface-muted); color: var(--text-secondary); font: 600 clamp(9px, 2.4vw, 14px)/1 var(--font-mono, ui-monospace, monospace); font-variant-numeric: tabular-nums; }
.bingo-board .bingo-num.bingo-on { background: var(--ball); color: #17181a; }
.bingo-board .bingo-num.bingo-last { box-shadow: 0 0 0 3px var(--text-primary); }
.bingo-recent { display: flex; gap: 4px; flex-wrap: wrap; }
.bingo-recent span { padding: 4px 8px; border-radius: 999px; border: 2px solid var(--ball); font: 700 13px/1 var(--font-body); font-variant-numeric: tabular-nums; }
@media (prefers-reduced-motion: reduce) { .bingo-ball.bingo-new { animation: none; } }
`;
  function injectStyle() {
    if (document.getElementById('bingo-caller-styles')) return;
    const style = document.createElement('style');
    style.id = 'bingo-caller-styles';
    style.textContent = STYLE;
    document.head.appendChild(style);
  }

  /* The game in progress is kept on this phone, so a reload or a stray Close doesn't lose the numbers already
     called (paper cards can't be un-marked). Kept for 6 hours. */
  const SAVE_KEY = 'card-table-scorekeeper.bingo';
  function loadSaved() {
    try {
      const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
      const ok = saved && Array.isArray(saved.deck) && Array.isArray(saved.called) && saved.called.length > 0 && saved.deck.length > 0
        && saved.deck.length + saved.called.length === 75 && Date.now() - saved.at < 6 * 3600 * 1000;
      return ok ? saved : null;
    } catch (e) { return null; }
  }
  function saveGame(deck, called, pace) { try { localStorage.setItem(SAVE_KEY, JSON.stringify({ deck: deck, called: called, pace: pace, at: Date.now() })); } catch (e) { /* private mode: the game still plays */ } }
  function forgetGame() { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* nothing kept */ } }

  function start(session) {
    const saved = loadSaved();
    const speeds = [{ label: 'Relaxed (every 7 s)', value: 7000 }, { label: 'Normal (every 5 s)', value: 5000 }, { label: 'Fast (every 3 s)', value: 3000 }, { label: 'I tap Next', value: 0 }];
    session.showSetupChoice({
      title: 'How fast should I call?',
      text: saved
        ? 'A game is in progress with ' + saved.called.length + ' of 75 numbers called. Carry on with it, or pick a speed to start a new game.'
        : 'This phone calls the numbers. Everyone marks their own paper card. Tap Bingo! when someone shouts it.',
      settingName: 'bingoSpeed',
      choices: saved ? [{ label: 'Carry on (' + saved.called.length + ' called)', value: 'resume' }].concat(speeds) : speeds,
      onChoose: function (ms) { if (ms === 'resume') play(session, saved.pace, saved); else play(session, ms); }
    });
  }

  function play(session, pace, saved) {
    injectStyle();
    session.buildEmptyScreen();
    const deck = saved ? saved.deck.slice() : [];
    if (!saved) {
      for (let n = 1; n <= 75; n++) deck.push(n);
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
    }
    const called = saved ? saved.called.slice() : [];
    let timer = null;
    let paused = false;
    const msg = session.createMessageLine('');
    const callRow = el('div', { className: 'bingo-call' });
    const side = el('div', { className: 'bingo-side' });
    const recent = el('div', { className: 'bingo-recent' });
    const count = session.createMessageLine('');
    side.appendChild(recent); side.appendChild(count);
    const controls = el('div', { className: 'mini-game-button-group' });
    const next = button('Next number', function () { call(); }, { isPrimary: pace === 0 });
    const pause = button('Pause', function () { paused = !paused; pause.textContent = paused ? 'Keep calling' : 'Pause'; schedule(); });
    const bingo = button('Bingo!', function () { claim(); }, { isPrimary: pace !== 0 });
    controls.appendChild(bingo); controls.appendChild(next); if (pace) controls.appendChild(pause);
    session.sidePanelElement.appendChild(callRow);
    session.sidePanelElement.appendChild(controls);
    session.sidePanelElement.appendChild(msg);
    const board = el('div', { className: 'bingo-board', attributes: { 'aria-label': 'Numbers called so far' } });
    session.boardAreaElement.appendChild(board);

    function speak(n) {
      /* Read the call aloud where the phone can, like a real caller. Silent when Sound is switched off in the app. */
      if (window.FX && window.FX.soundOn && !window.FX.soundOn()) return;
      try { if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(letterOf(n) + ' ' + n); u.rate = 0.9; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); } } catch (e) { /* no voice: the ball still shows */ }
    }
    function draw(fresh) {
      const last = called[called.length - 1];
      callRow.textContent = '';
      if (last) {
        const ball = el('div', { className: 'bingo-ball' + (fresh && !reduceMotion() ? ' bingo-new' : ''), attributes: { 'aria-live': 'polite', 'aria-label': letterOf(last) + ' ' + last } });
        ball.style.setProperty('--ball', INK[letterOf(last)]);
        ball.appendChild(el('b', { text: letterOf(last) }));
        ball.appendChild(el('span', { text: String(last) }));
        callRow.appendChild(ball);
      }
      recent.textContent = '';
      called.slice(-6, -1).reverse().forEach(function (n) {
        const chip = el('span', { text: letterOf(n) + ' ' + n });
        chip.style.setProperty('--ball', INK[letterOf(n)]);
        recent.appendChild(chip);
      });
      callRow.appendChild(side);
      count.textContent = called.length + ' of 75 called';
      board.textContent = '';
      const on = new Set(called);
      for (let c = 0; c < 5; c++) {
        const L = LETTERS[c];
        const head = el('span', { className: 'bingo-letter', text: L });
        head.style.setProperty('--ball', INK[L]);
        board.appendChild(head);
        for (let k = 1; k <= 15; k++) {
          const n = c * 15 + k;
          const cell = el('span', { className: 'bingo-num' + (on.has(n) ? ' bingo-on' : '') + (n === last ? ' bingo-last' : ''), text: String(n) });
          cell.style.setProperty('--ball', INK[L]);
          board.appendChild(cell);
        }
      }
      next.disabled = !deck.length;
    }
    function schedule() {
      clearTimeout(timer);
      if (pace && !paused && deck.length && document.body.contains(board)) timer = setTimeout(call, pace);
    }
    function call() {
      /* The caller screen was closed while a call was waiting: no number is drawn or read out after that. */
      if (!board.isConnected) { clearTimeout(timer); return; }
      if (!deck.length) { msg.textContent = 'All 75 numbers are out.'; return; }
      const n = deck.pop();
      called.push(n);
      saveGame(deck, called, pace);
      speak(n);
      draw(true);
      schedule();
    }
    function claim() {
      clearTimeout(timer);
      session.sidePanelElement.textContent = '';
      const card = el('section', { className: 'mini-game-setup-card' });
      card.appendChild(el('h2', { className: 'mini-game-setup-title', text: 'Who called Bingo?' }));
      card.appendChild(el('p', { className: 'mini-game-setup-text', text: 'Check their card against the lit numbers on the board.' }));
      const grid = el('div', { className: 'mini-game-option-grid' });
      session.players.forEach(function (p, i) {
        grid.appendChild(button(p.name, function () {
          forgetGame();
          session.showFinishedResult({
            headline: p.name + ' wins',
            summary: p.name + ' wins',
            detail: 'Bingo on ' + letterOf(called[called.length - 1]) + ' ' + called[called.length - 1] + ', after ' + called.length + ' numbers.',
            pointsByPosition: session.players.map(function (q, j) { return j === i ? 1 : 0; })
          });
          if (window.FX && window.FX.celebrate) try { window.FX.celebrate(board); } catch (e) { /* confetti is optional */ }
        }));
      });
      grid.appendChild(button('Not yet, keep going', function () {
        session.sidePanelElement.textContent = '';
        session.sidePanelElement.appendChild(callRow);
        session.sidePanelElement.appendChild(controls);
        session.sidePanelElement.appendChild(msg);
        schedule();
      }));
      card.appendChild(grid);
      session.sidePanelElement.appendChild(card);
    }
    if (saved) { draw(false); schedule(); } else call();
  }

  MG.register({ key: 'bingo', title: 'Bingo', playerRange: [2, 99], description: 'This phone calls the numbers for paper cards, shows every number called, and saves who won.', start: start });
})();
