/*
  ==========================================================================
  Card Table Scorekeeper — Pass-and-play mini-games module
  ==========================================================================

  What this file is
  -----------------
  A self-contained set of small two-to-four player games that are played by
  passing one phone around the table. The scorekeeper app loads this file
  with an ordinary <script src="mini-games.js"></script> tag. Nothing here
  needs a library or a build step; it is plain JavaScript that runs in
  current iOS Safari and Android Chrome.

  The module publishes exactly one global object:

      window.MiniGames = {
        list: [ { key, title, playerRange: [minimum, maximum], description } ],
        open(options)
      };

  open(options) takes:

      {
        gameKey:   one of the keys in MiniGames.list,
        players:   [ { identifier: number, name: string,
                       color: "#hex", textColor: "#hex" } ]   (in turn order),
        container: an empty full-screen HTMLElement provided by the app,
        onFinish(result):  called once when the players press "Save result",
                           result = { pointsByPlayer: { [identifier]: number },
                                      summary: string },
        onCancel():        not used from inside this module; the app's own
                           Close button handles quitting.
      }

  Visual rules this module follows (the owner's firm preference)
  --------------------------------------------------------------
  - Flat colors only: no gradients, no decorative outlines or borders,
    no shadows, and no animation or motion. Every change appears instantly.
  - Colors come only from the app's CSS custom properties (listed below)
    and from each player's own color and text color.
  - Every touch target is at least 44 CSS pixels.
  - Layouts fit a 390 pixel wide phone with no sideways scrolling, and
    switch to a side-by-side arrangement in landscape.
  - All styles are injected once into <style id="mini-games-styles">, and
    every class name starts with "mini-game-".

  App CSS custom properties used:
    --page-background, --surface, --surface-muted, --text-primary,
    --text-secondary, --accent, --accent-text-on, --positive, --negative,
    --font-display, --font-body

  How the file is organized
  -------------------------
  1. Style sheet text and the function that injects it once.
  2. Small general helpers (creating elements, colors, wording).
  3. The GameSession class: the shared screen layout, the turn banner,
     the finished-game result panel, and "Play again".
  4. One section per game: Tic-Tac-Toe, Connect Four, Dots and Boxes,
     Mancala (Kalah rules), Rock Paper Scissors, Hangman and Letter Lock.
  5. The game catalog and the public window.MiniGames object.
*/

(function establishMiniGamesModule() {
  'use strict';

  /* ======================================================================
     1. Styles
     ====================================================================== */

  const STYLE_ELEMENT_IDENTIFIER = 'mini-games-styles';

  /*
    The style sheet. Board sizes are worked out from the dynamic viewport
    height ("dvh", which tracks the phone's collapsing address bar) so that
    a whole board stays on screen. The pixel amounts subtracted from the
    height (330 in portrait, 100 to 120 in landscape) are a generous
    allowance for the app's own header plus this module's turn banner and
    message line. Connect Four never drops below 344 pixels wide, which
    keeps each of its seven columns at least 44 pixels wide to tap; on a
    very short screen the page scrolls vertically instead.
  */
  const STYLE_SHEET_TEXT = `
.mini-game-root {
  box-sizing: border-box;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.4;
  -webkit-tap-highlight-color: transparent;
  --mini-game-square-board-width: min(100%, max(260px, calc(100dvh - 330px)));
  --mini-game-connect-four-board-width: min(100%, max(344px, calc((100dvh - 330px) * 7 / 6)));
}
/* On a narrow phone the sheet's own side padding is enough: the board gets the full width (a 9 x 9 Number Place
   was cut off at both sides on a 320 px screen). */
@media (max-width: 380px) {
  .mini-game-root { padding-left: 0; padding-right: 0; }
}
.mini-game-root *,
.mini-game-root *::before,
.mini-game-root *::after {
  box-sizing: border-box;
}

/* ---------- The two halves of the screen ---------- */
.mini-game-side-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}
.mini-game-board-area {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-width: 0;
}
.mini-game-board-area:empty {
  display: none;
}

/* In landscape on a phone, the panel sits on the left and the board on the right. */
@media (orientation: landscape) {
  .mini-game-root {
    flex-direction: row;
    align-items: flex-start;
    max-width: 1080px;
    --mini-game-square-board-width: min(100%, max(220px, calc(100dvh - 120px)));
    --mini-game-connect-four-board-width: min(100%, max(344px, calc((100dvh - 100px) * 7 / 6)));
  }
  .mini-game-side-panel {
    flex: 0 0 clamp(220px, 34%, 320px);
  }
  .mini-game-board-area {
    flex: 1 1 0;
  }
  .mini-game-root.mini-game-root-without-board .mini-game-side-panel {
    flex: 1 1 0;
    max-width: 560px;
    margin: 0 auto;
  }
}

/* ---------- Turn banner, message line and score chips ---------- */
.mini-game-turn-banner {
  margin: 0;
  padding: 12px 16px;
  border-radius: 12px;
  font-family: var(--font-display);
  font-size: 1.375rem;
  font-weight: 700;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.mini-game-message {
  margin: 0;
  min-height: 1.4em;
  color: var(--text-secondary);
  font-size: 1rem;
}
.mini-game-score-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.mini-game-score-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 6px 12px;
  border-radius: 999px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  max-width: 100%;
  overflow-wrap: anywhere;
}
/* Whose turn: a gold ring with a slow glow, as House Rules' turn ring (still under Reduce motion). */
.mini-game-score-chip.is-turn {
  box-shadow: 0 0 0 3px #e9b949, 0 0 12px 3px rgba(233, 185, 73, 0.5);
  animation: mini-game-turn-ring 1.4s ease-in-out infinite;
}
@keyframes mini-game-turn-ring {
  0%, 100% { box-shadow: 0 0 0 3px #e9b949, 0 0 6px 2px rgba(233, 185, 73, 0.4); }
  50% { box-shadow: 0 0 0 3px #e9b949, 0 0 16px 6px rgba(233, 185, 73, 0.65); }
}
@media (prefers-reduced-motion: reduce) {
  .mini-game-score-chip.is-turn { animation: none; box-shadow: 0 0 0 3px #e9b949; }
}
.mini-game-score-chip-value {
  font-family: var(--font-display);
  font-weight: 700;
}
.mini-game-section-label {
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
}

/* ---------- Buttons ---------- */
.mini-game-button {
  -webkit-appearance: none;
  appearance: none;
  border: 0;
  margin: 0;
  width: 100%;
  min-height: 48px;
  padding: 12px 20px;
  border-radius: 12px;
  font: inherit;
  font-size: 1.0625rem;
  font-weight: 600;
  background: var(--surface-muted);
  color: var(--text-primary);
  cursor: pointer;
  box-shadow: none;
  transition: none;
  touch-action: manipulation;
  text-align: center;
}
.mini-game-button-primary {
  background: var(--accent);
  color: var(--accent-text-on);
}
.mini-game-button:disabled {
  opacity: 0.55;
  cursor: default;
}
.mini-game-button-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mini-game-option-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 8px;
}
.mini-game-setup-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border-radius: 16px;
  background: var(--surface);
}
.mini-game-setup-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
}
.mini-game-setup-text {
  margin: 0;
  color: var(--text-secondary);
}

/* ---------- Finished-game result panel ---------- */
.mini-game-result-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border-radius: 16px;
  background: var(--surface);
}
.mini-game-result-headline {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.15;
  overflow-wrap: anywhere;
}
.mini-game-result-lead {
  margin: 0;
  font-weight: 700;
  color: var(--text-secondary);
  overflow-wrap: anywhere;
}
.mini-game-result-rows {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.mini-game-result-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.0625rem;
  font-variant-numeric: tabular-nums;
}
.mini-game-result-swatch {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  border-radius: 4px;
}
.mini-game-result-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow-wrap: anywhere;
}
.mini-game-result-points {
  font-family: var(--font-display);
  font-weight: 700;
}
.mini-game-result-saved-note {
  margin: 0;
  color: var(--positive);
  font-weight: 600;
}

/* ---------- Shared board cell reset ---------- */
.mini-game-board-cell {
  -webkit-appearance: none;
  appearance: none;
  border: 0;
  margin: 0;
  padding: 0;
  min-height: 0;
  font: inherit;
  box-shadow: none;
  transition: none;
  touch-action: manipulation;
  -webkit-user-select: none;
  user-select: none;
}
.mini-game-board-cell:disabled {
  opacity: 1;
  cursor: default;
}

/* ---------- Tic-Tac-Toe ---------- */
.mini-game-tic-tac-toe-board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 8px;
  width: var(--mini-game-square-board-width);
  aspect-ratio: 1 / 1;
}
.mini-game-tic-tac-toe-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--surface);
  color: var(--text-primary);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2rem, 11vw, 4rem);
  line-height: 1;
  cursor: pointer;
}
.mini-game-tic-tac-toe-cell-faded {
  opacity: 0.35;
}

/* ---------- Connect Four ---------- */
.mini-game-connect-four-board {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  padding: 6px;
  border-radius: 14px;
  background: var(--surface-muted);
  width: var(--mini-game-connect-four-board-width);
}
.mini-game-connect-four-column {
  display: grid;
  grid-template-rows: repeat(6, auto);
  gap: 4px;
  padding: 2px;
  border-radius: 10px;
  background: transparent;
  cursor: pointer;
}
.mini-game-connect-four-column:disabled {
  cursor: default;
}
.mini-game-connect-four-slot {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  background: var(--page-background);
}
.mini-game-connect-four-slot-faded {
  opacity: 0.35;
}
/* A winning disc keeps its full color and gains a solid center dot. */
.mini-game-connect-four-slot-winning::after {
  content: "";
  position: absolute;
  inset: 32%;
  border-radius: 50%;
  background: currentColor;
}

/* ---------- Dots and Boxes ---------- */
.mini-game-dots-and-boxes-board {
  display: block;
  width: var(--mini-game-square-board-width);
  height: auto;
  touch-action: manipulation;
  -webkit-user-select: none;
  user-select: none;
}
.mini-game-dots-and-boxes-dot {
  fill: var(--text-primary);
}
.mini-game-dots-and-boxes-guide-line {
  stroke: var(--surface-muted);
  stroke-width: 6;
  stroke-linecap: round;
}
.mini-game-dots-and-boxes-drawn-line {
  stroke-width: 12;
  stroke-linecap: round;
}
.mini-game-dots-and-boxes-hit-area {
  fill: transparent;
  cursor: pointer;
  pointer-events: all;
}
.mini-game-dots-and-boxes-box-letter {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 40px;
  text-anchor: middle;
  dominant-baseline: central;
  pointer-events: none;
}

/* ---------- Mancala ---------- */
.mini-game-mancala-board {
  display: grid;
  width: 100%;
  max-width: 420px;
  gap: 8px;
  padding: 8px;
  border-radius: 16px;
  background: var(--surface-muted);
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    "store13 store13"
    "label0  label1"
    "pit0    pit12"
    "pit1    pit11"
    "pit2    pit10"
    "pit3    pit9"
    "pit4    pit8"
    "pit5    pit7"
    "store6  store6";
}
@media (orientation: landscape) {
  .mini-game-mancala-board {
    max-width: 720px;
    grid-template-columns: 1.3fr repeat(6, 1fr) 1.3fr;
    grid-template-areas:
      ".       label1 label1 label1 label1 label1 label1 ."
      "store13 pit12  pit11  pit10  pit9   pit8   pit7   store6"
      "store13 pit0   pit1   pit2   pit3   pit4   pit5   store6"
      ".       label0 label0 label0 label0 label0 label0 .";
  }
}
.mini-game-mancala-pit {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  border-radius: 12px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.5rem;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.mini-game-mancala-pit:disabled {
  cursor: default;
}
.mini-game-mancala-store {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: 60px;
  padding: 6px 8px;
  border-radius: 12px;
  text-align: center;
}
.mini-game-mancala-store-label {
  font-size: 0.8125rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.mini-game-mancala-store-count {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.75rem;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
/* Only the arrow for the current layout is shown. */
.mini-game-mancala-direction-landscape {
  display: none;
}
@media (orientation: landscape) {
  .mini-game-mancala-direction-portrait {
    display: none;
  }
  .mini-game-mancala-direction-landscape {
    display: inline;
  }
}
.mini-game-mancala-side-label {
  align-self: center;
  margin: 0;
  padding: 2px 4px;
  font-size: 0.875rem;
  font-weight: 700;
  text-align: center;
  overflow-wrap: anywhere;
}

/* ---------- Rock Paper Scissors ---------- */
.mini-game-rock-paper-scissors-stage {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  max-width: 480px;
}
.mini-game-rock-paper-scissors-choice-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mini-game-rock-paper-scissors-choice {
  min-height: 72px;
  font-family: var(--font-display);
  font-size: 1.5rem;
}
.mini-game-rock-paper-scissors-reveal {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.mini-game-rock-paper-scissors-reveal-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 12px;
  border-radius: 12px;
  min-width: 0;
}
.mini-game-rock-paper-scissors-reveal-name {
  font-weight: 600;
  overflow-wrap: anywhere;
}
.mini-game-rock-paper-scissors-reveal-choice {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.5rem;
}
/* ---------- Word games: Hangman and Letter Lock (same look as House Rules) ---------- */
.mini-game-word-stage { display: flex; flex-direction: column; gap: 16px; align-items: center; width: 100%; }
.mini-game-hangman-figure { width: 104px; height: 124px; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.mini-game-hangman-figure .balloon-string { stroke: var(--text-secondary); stroke-width: 1.2; }
.mini-game-hangman-figure .balloon-gone { stroke: var(--text-secondary); stroke-opacity: .35; stroke-width: 2; stroke-dasharray: 3 3; }
.mini-game-hangman-figure .balloon { animation: mini-game-balloon-sway 3s ease-in-out infinite alternate; }
.mini-game-hangman-figure .balloon-burst { animation: mini-game-balloon-pop .35s ease-out forwards; }
@keyframes mini-game-balloon-sway { from { transform: rotate(-2deg); } to { transform: rotate(2deg); } }
@keyframes mini-game-balloon-pop { 0% { transform: scale(1); opacity: 1; } 60% { transform: scale(1.5); opacity: .6; } 100% { transform: scale(1.9); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .mini-game-hangman-figure .balloon { animation: none; } .mini-game-hangman-figure .balloon-burst { display: none; } }
.mini-game-hangman-clue { margin: 0; font-weight: 600; }
.saucer-sky { position: relative; width: 100%; height: min(70dvh, 640px); aspect-ratio: 2 / 3; max-width: 100%; margin: 0 auto; border-radius: 12px; overflow: hidden; background: #22283a; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
.saucer-sky canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.saucer-hud { position: absolute; inset: 0; pointer-events: none; color: #f4f4f1; display: flex; flex-direction: column; }
.saucer-row { display: flex; align-items: center; gap: 8px; padding: 8px 16px 4px; }
.saucer-score { flex: 1 0 auto; font-size: 40px; font-weight: 300; line-height: 1; font-variant-numeric: tabular-nums; }
.saucer-dots { display: flex; gap: 4px; flex: 0 1 auto; min-width: 0; }
/* The streak dots give way first when a big score needs the room, so the ×2 at the end is never cut off. */
.saucer-dots i { flex: 0 1 8px; min-width: 2px; height: 8px; border-radius: 50%; background: rgba(244,244,241,.18); }
.saucer-dots i.on { background: #f2cf6b; }
.saucer-mult { flex: none; min-width: 32px; text-align: right; color: rgba(244,244,241,.5); font-variant-numeric: tabular-nums; }
.saucer-mult.lit { color: #f2cf6b; }
.saucer-time { height: 4px; margin: 4px 16px 0; background: rgba(244,244,241,.12); border-radius: 4px; overflow: hidden; }
.saucer-time i { display: block; height: 100%; background: #86c9bb; }
.saucer-count { margin: auto; font-size: 96px; font-weight: 300; }
.arcade-lives { display: flex; gap: 4px; margin-right: 8px; flex: none; }
.arcade-lives i { width: 10px; height: 10px; border-radius: 50%; background: rgba(244,244,241,.18); }
.arcade-lives i.on { background: #86c9bb; }
.mini-game-hangman-slots { display: flex; gap: 4px; justify-content: center; width: 100%; }
.mini-game-hangman-slot { flex: 0 1 32px; height: 40px; display: flex; align-items: flex-end; justify-content: center; padding-bottom: 4px; font-size: 26px; font-weight: 600; border-bottom: 4px solid var(--text-secondary); }
.mini-game-hangman-gap { flex-basis: 16px; border-bottom-color: transparent; }
.mini-game-keyboard { display: flex; flex-direction: column; gap: 8px; width: 100%; max-width: 520px; }
.mini-game-keyboard-row { display: flex; gap: 4px; justify-content: center; }
.mini-game-key { -webkit-appearance: none; appearance: none; border: 0; margin: 0; flex: 1 1 0; max-width: 46px; min-width: 0; height: 48px; padding: 0; border-radius: 8px; background: var(--surface-muted); color: var(--text-primary); font: inherit; font-size: 16px; font-weight: 600; touch-action: manipulation; user-select: none; -webkit-user-select: none; }
.mini-game-key-wide { flex: 1.6 1 0; max-width: 70px; font-size: 13px; }
.mini-game-key[disabled] { opacity: 1; }
.mini-game-key-hit, .mini-game-key-right { background: #86c9bb; color: #17181a; }
.mini-game-key-elsewhere { background: #f2cf6b; color: #17181a; }
.mini-game-key-miss { background: transparent; color: var(--text-secondary); }
.mini-game-lock-grid { display: flex; flex-direction: column; gap: 4px; }
.mini-game-lock-row { display: flex; gap: 4px; }
.mini-game-lock-tile { position: relative; width: 44px; height: 44px; border-radius: 8px; background: var(--surface-muted); display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 700; }
.mini-game-lock-tile-typed { background: var(--surface); box-shadow: inset 0 0 0 2px var(--text-secondary); }
.mini-game-lock-tile-right { background: #86c9bb; color: #17181a; }
.mini-game-lock-tile-elsewhere { background: #f2cf6b; color: #17181a; }
.mini-game-lock-tile-not { background: var(--text-secondary); color: var(--surface); }
.mini-game-lock-tile-right::after { content: ''; position: absolute; left: 12px; right: 12px; bottom: 4px; height: 3px; border-radius: 2px; background: #17181a; }
.mini-game-lock-tile-elsewhere::after { content: ''; position: absolute; left: 50%; bottom: 4px; width: 5px; height: 5px; margin-left: -2.5px; border-radius: 50%; background: #17181a; }
.mini-game-lock-small .mini-game-lock-tile { width: 20px; height: 20px; border-radius: 4px; font-size: 0; }
.mini-game-lock-small .mini-game-lock-tile::after { display: none; }
.mini-game-lock-results { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; }
.mini-game-lock-result { display: flex; flex-direction: column; gap: 8px; align-items: center; }
.mini-game-word-input { width: 100%; font: inherit; font-size: 20px; letter-spacing: 4px; text-transform: uppercase; padding: 12px 16px; border-radius: 12px; border: 0; background: var(--surface-muted); color: var(--text-primary); }

`;

  /**
   * Adds the module's style sheet to the document head the first time any
   * game is opened. Later calls find the existing element and do nothing.
   */
  function injectStylesOnce() {
    if (document.getElementById(STYLE_ELEMENT_IDENTIFIER)) {
      return;
    }
    const styleElement = document.createElement('style');
    styleElement.id = STYLE_ELEMENT_IDENTIFIER;
    styleElement.textContent = STYLE_SHEET_TEXT;
    document.head.appendChild(styleElement);
  }

  /* ======================================================================
     2. General helpers
     ====================================================================== */

  const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

  /**
   * Creates an HTML element with an optional class name, text content and
   * attributes, so the rendering code below stays short and readable.
   *
   * @param {string} tagName          For example "div" or "button".
   * @param {object} [settings]
   * @param {string} [settings.className]
   * @param {string} [settings.text]
   * @param {object} [settings.attributes]  Name/value pairs to set.
   * @returns {HTMLElement}
   */
  function createElement(tagName, settings) {
    const element = document.createElement(tagName);
    const options = settings || {};
    if (options.className) {
      element.className = options.className;
    }
    if (options.text !== undefined && options.text !== null) {
      element.textContent = String(options.text);
    }
    if (options.attributes) {
      Object.keys(options.attributes).forEach(function setAttribute(attributeName) {
        element.setAttribute(attributeName, String(options.attributes[attributeName]));
      });
    }
    return element;
  }

  /**
   * Creates an SVG element (used only by Dots and Boxes) with attributes.
   *
   * @param {string} tagName     For example "circle" or "line".
   * @param {object} attributes  Name/value pairs to set.
   * @returns {SVGElement}
   */
  function createSvgElement(tagName, attributes) {
    const element = document.createElementNS(SVG_NAMESPACE, tagName);
    Object.keys(attributes || {}).forEach(function setAttribute(attributeName) {
      element.setAttribute(attributeName, String(attributes[attributeName]));
    });
    return element;
  }

  /**
   * Creates a full-width button with this module's styling.
   *
   * @param {string} label             The visible text.
   * @param {Function} clickHandler    Runs when the button is pressed.
   * @param {object} [settings]
   * @param {boolean} [settings.isPrimary]  Use the app's accent color.
   * @param {string} [settings.extraClassName]
   * @returns {HTMLButtonElement}
   */
  function createButton(label, clickHandler, settings) {
    const options = settings || {};
    let className = 'mini-game-button';
    if (options.isPrimary) {
      className += ' mini-game-button-primary';
    }
    if (options.extraClassName) {
      className += ' ' + options.extraClassName;
    }
    const button = createElement('button', {
      className: className,
      text: label,
      attributes: { type: 'button' }
    });
    button.addEventListener('click', clickHandler);
    return button;
  }

  /**
   * Picks black or white text for a background color, used only when the
   * app did not pass a textColor for a player.
   *
   * @param {string} hexColor  A color such as "#3478C8" or "#38C".
   * @returns {string} "#FFFFFF" or "#111111".
   */
  function chooseReadableTextColor(hexColor) {
    let digits = String(hexColor || '').replace('#', '');
    if (digits.length === 3) {
      digits = digits.split('').map(function doubleDigit(digit) { return digit + digit; }).join('');
    }
    if (!/^[0-9a-fA-F]{6}$/.test(digits)) {
      return '#FFFFFF';
    }
    const red = parseInt(digits.slice(0, 2), 16);
    const green = parseInt(digits.slice(2, 4), 16);
    const blue = parseInt(digits.slice(4, 6), 16);
    /* Perceived brightness on a 0 to 255 scale (ITU-R BT.601 weights). */
    const perceivedBrightness = (red * 299 + green * 587 + blue * 114) / 1000;
    return perceivedBrightness > 150 ? '#111111' : '#FFFFFF';
  }

  /**
   * Applies a player's own color as a flat background with readable text.
   *
   * @param {HTMLElement} element
   * @param {object} player  A normalized player from GameSession.
   */
  function paintWithPlayerColor(element, player) {
    element.style.background = player.color;
    element.style.color = player.textColor;
  }

  /**
   * Returns "Dave's" for "Dave" and "Chris'" for "Chris", for labels such as
   * "Dave's turn".
   *
   * @param {string} name
   * @returns {string}
   */
  function possessiveName(name) {
    return /s$/i.test(name) ? name + '’' : name + '’s';
  }

  /**
   * Joins names into readable English: "Dave", "Dave and Sam",
   * "Dave, Sam and Kelsey".
   *
   * @param {string[]} names
   * @returns {string}
   */
  function joinNamesInEnglish(names) {
    if (names.length <= 1) {
      return names.join('');
    }
    return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
  }

  /**
   * Builds the "Dave 5, Sam 4" style summary used by games that score more
   * than one point, listing the highest score first. Players with equal
   * scores keep their turn order.
   *
   * @param {object[]} players          Normalized players in turn order.
   * @param {number[]} scoresByPosition  Score for each player, same order.
   * @returns {string}
   */
  function buildScoreListSummary(players, scoresByPosition) {
    const positions = players.map(function toPosition(player, position) { return position; });
    positions.sort(function byScoreThenTurnOrder(firstPosition, secondPosition) {
      const scoreDifference = scoresByPosition[secondPosition] - scoresByPosition[firstPosition];
      return scoreDifference !== 0 ? scoreDifference : firstPosition - secondPosition;
    });
    return positions.map(function describe(position) {
      return players[position].name + ' ' + scoresByPosition[position];
    }).join(', ');
  }

  /**
   * Builds a headline for score-based games: "Dave wins", or
   * "Tie: Dave and Sam" when the highest score is shared.
   *
   * @param {object[]} players
   * @param {number[]} scoresByPosition
   * @returns {string}
   */
  /* House Rules' result line gives the score (round 13): "Dave won 202–189", against the runner-up.
     Empty unless one player has the top score and someone else has a number. */
  function wonScoreLine(players, scoresByPosition) {
    if (!players || players.length < 2 || !scoresByPosition || scoresByPosition.length < players.length) return '';
    const scores = players.map(function at(player, position) { return Number(scoresByPosition[position]); });
    if (scores.some(function bad(n) { return !isFinite(n); })) return '';
    const sorted = scores.slice().sort(function down(a, b) { return b - a; });
    if (sorted[0] === sorted[1]) return '';
    const show = function show(n) { return (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-US'); };
    return players[scores.indexOf(sorted[0])].name + ' won ' + show(sorted[0]) + '–' + show(sorted[1]);
  }

  function buildHighestScoreHeadline(players, scoresByPosition) {
    const highestScore = Math.max.apply(null, scoresByPosition);
    const leaders = players.filter(function isLeader(player, position) {
      return scoresByPosition[position] === highestScore;
    });
    if (leaders.length === 1) {
      return wonScoreLine(players, scoresByPosition) || leaders[0].name + ' wins';
    }
    if (leaders.length === players.length) {
      return 'Draw';
    }
    return 'Tie: ' + joinNamesInEnglish(leaders.map(function toName(player) { return player.name; }));
  }

  /* ======================================================================
     3. GameSession — shared layout, turn banner, results and replay
     ====================================================================== */

  /**
   * One GameSession exists for each call to MiniGames.open(). It owns the
   * container, remembers how many games have been played in this sitting
   * (so the starting player can rotate), and provides the pieces every
   * game screen uses.
   */
  class GameSession {
    /**
     * @param {object} gameDefinition  An entry from the game catalog.
     * @param {object} options         The options passed to MiniGames.open().
     */
    constructor(gameDefinition, options) {
      this.gameDefinition = gameDefinition;
      this.container = options.container;
      this.onFinish = typeof options.onFinish === 'function' ? options.onFinish : function ignoreFinish() {};
      this.players = options.players.map(function normalizePlayer(player, position) {
        const color = player.color || '#808080';
        return {
          identifier: player.identifier,
          name: String(player.name || ('Player ' + (position + 1))),
          color: color,
          textColor: player.textColor || chooseReadableTextColor(color),
          position: position
        };
      });
      /* Counts finished-or-abandoned games in this sitting; 0 for the first game. */
      this.gameNumberInSession = 0;
      /* Remembers setup choices (grid size, best-of count) for the next game. */
      this.rememberedSettings = {};
      this.rootElement = null;
      this.sidePanelElement = null;
      this.boardAreaElement = null;
    }

    /** Starts the first game. */
    begin() {
      this.gameDefinition.start(this);
    }

    /** Starts a new game of the same kind, rotating the starting player. */
    playAgain() {
      this.gameNumberInSession += 1;
      this.gameDefinition.start(this);
    }

    /**
     * The position (in turn order) of the player who starts the current
     * game. It moves one seat to the left each new game in this sitting.
     *
     * @returns {number}
     */
    startingPosition() {
      return this.gameNumberInSession % this.players.length;
    }

    /**
     * Clears the container and builds an empty screen: a side panel for the
     * turn banner, messages and results, and a board area.
     *
     * @param {object} [settings]
     * @param {boolean} [settings.hasBoard=true]  False for screens with no
     *        board (setup screens, Rock Paper Scissors), so landscape uses
     *        one centered column instead of two.
     */
    buildEmptyScreen(settings) {
      const hasBoard = !settings || settings.hasBoard !== false;
      this.container.textContent = '';
      this.rootElement = createElement('div', {
        className: 'mini-game-root' + (hasBoard ? '' : ' mini-game-root-without-board'),
        attributes: { 'data-mini-game': this.gameDefinition.key }
      });
      this.sidePanelElement = createElement('div', { className: 'mini-game-side-panel' });
      this.boardAreaElement = createElement('div', { className: 'mini-game-board-area' });
      this.rootElement.appendChild(this.sidePanelElement);
      this.rootElement.appendChild(this.boardAreaElement);
      this.container.appendChild(this.rootElement);
    }

    /**
     * Creates the colored banner that says whose turn it is.
     *
     * @param {object} player
     * @param {string} [text]  Defaults to "Dave's turn".
     * @returns {HTMLElement}
     */
    createTurnBanner(player, text) {
      const banner = createElement('p', {
        className: 'mini-game-turn-banner',
        text: text || (possessiveName(player.name) + ' turn'),
        attributes: { 'aria-live': 'polite', 'data-current-player': player.identifier }
      });
      paintWithPlayerColor(banner, player);
      // The gold turn ring (House Rules round 8) goes on this player's score chip, once the chips are on screen.
      const session = this;
      session.turnIdentifier = player.identifier;
      setTimeout(function markTurnLater() { session.markTurn(); }, 0);
      return banner;
    }

    /** Puts the gold turn ring on the score chip of the player whose turn it is (none once the game is over). */
    markTurn() {
      if (!this.rootElement) return;
      const turnIdentifier = this.turnIdentifier;
      const hasBanner = Boolean(this.rootElement.querySelector('.mini-game-turn-banner'));
      this.rootElement.querySelectorAll('.mini-game-score-chip').forEach(function ring(chip) {
        chip.classList.toggle('is-turn', hasBanner && turnIdentifier !== null && turnIdentifier !== undefined && chip.dataset.player === String(turnIdentifier));
      });
    }

    /**
     * Creates the quiet one-line message under the banner.
     *
     * @param {string} text
     * @returns {HTMLElement}
     */
    createMessageLine(text) {
      return createElement('p', {
        className: 'mini-game-message',
        text: text || '',
        attributes: { 'aria-live': 'polite' }
      });
    }

    /**
     * Creates a row of colored chips showing each player's running score.
     *
     * @param {number[]} scoresByPosition
     * @returns {HTMLElement}
     */
    createScoreChips(scoresByPosition) {
      const list = createElement('ul', { className: 'mini-game-score-list', attributes: { 'aria-label': 'Scores' } });
      const session = this;
      setTimeout(function markTurnLater() { session.markTurn(); }, 0);
      this.players.forEach(function addChip(player, position) {
        const chip = createElement('li', { className: 'mini-game-score-chip', attributes: { 'data-player': player.identifier } });
        paintWithPlayerColor(chip, player);
        chip.appendChild(createElement('span', { text: player.name }));
        chip.appendChild(createElement('span', {
          className: 'mini-game-score-chip-value',
          text: scoresByPosition[position],
          attributes: { 'data-score-for': player.identifier }
        }));
        list.appendChild(chip);
      });
      return list;
    }

    /**
     * Replaces the side panel with the finished-game result: a headline,
     * the points each player will be credited, a "Save result" button that
     * calls onFinish exactly once for this game, and a "Play again without
     * saving" button.
     *
     * @param {object} outcome
     * @param {string} outcome.headline          Shown large, e.g. "Dave wins".
     * @param {number[]} outcome.pointsByPosition Points per player, turn order.
     * @param {string} outcome.summary           Passed to onFinish.
     * @param {string} [outcome.detail]          Optional extra line.
     * @param {string} [outcome.lead]            Optional line above the headline.
     */
    showFinishedResult(outcome) {
      const session = this;
      session.turnIdentifier = null;
      const pointsByPlayer = {};
      session.players.forEach(function recordPoints(player, position) {
        pointsByPlayer[player.identifier] = outcome.pointsByPosition[position];
      });
      const result = { pointsByPlayer: pointsByPlayer, summary: outcome.summary };
      let hasBeenSaved = false;

      session.sidePanelElement.textContent = '';
      const panel = createElement('section', {
        className: 'mini-game-result-panel',
        attributes: { 'aria-live': 'polite', 'data-mini-game-finished': 'true' }
      });
      /* A reveal that belongs before the winner ("The word was APPLE!"), so the ending reads in order. */
      if (outcome.lead) {
        panel.appendChild(createElement('p', { className: 'mini-game-result-lead', text: outcome.lead }));
      }
      panel.appendChild(createElement('h2', { className: 'mini-game-result-headline', text: outcome.headline }));
      if (outcome.detail) {
        panel.appendChild(createElement('p', { className: 'mini-game-setup-text', text: outcome.detail }));
      }

      panel.appendChild(createElement('p', { className: 'mini-game-section-label', text: 'Points to save' }));
      const rows = createElement('ul', { className: 'mini-game-result-rows' });
      session.players.forEach(function addRow(player, position) {
        const row = createElement('li', { className: 'mini-game-result-row' });
        const swatch = createElement('span', { className: 'mini-game-result-swatch', attributes: { 'aria-hidden': 'true' } });
        swatch.style.background = player.color;
        row.appendChild(swatch);
        row.appendChild(createElement('span', { className: 'mini-game-result-name', text: player.name }));
        row.appendChild(createElement('span', { className: 'mini-game-result-points', text: outcome.pointsByPosition[position] }));
        rows.appendChild(row);
      });
      panel.appendChild(rows);

      const savedNote = createElement('p', { className: 'mini-game-result-saved-note', text: 'Saved' });
      savedNote.hidden = true;

      const buttonGroup = createElement('div', { className: 'mini-game-button-group' });
      const saveButton = createButton('Save result', function saveResult() {
        if (hasBeenSaved) {
          return;
        }
        hasBeenSaved = true;
        saveButton.disabled = true;
        saveButton.textContent = 'Result saved';
        playAgainButton.textContent = 'Play again';
        savedNote.hidden = false;
        session.onFinish(result);
      }, { isPrimary: true });
      saveButton.setAttribute('data-mini-game-action', 'save');

      const playAgainButton = createButton('Play again without saving', function startAnotherGame() {
        session.playAgain();
      });
      playAgainButton.setAttribute('data-mini-game-action', 'play-again');

      buttonGroup.appendChild(saveButton);
      buttonGroup.appendChild(playAgainButton);
      panel.appendChild(buttonGroup);
      panel.appendChild(savedNote);
      session.sidePanelElement.appendChild(panel);
    }

    /**
     * Shows a setup card with a title, explanation and a grid of option
     * buttons (for example "3 × 3", "4 × 4"). The chosen option's value is
     * remembered for the next game and passed to the handler.
     *
     * @param {object} settings
     * @param {string} settings.title
     * @param {string} settings.text
     * @param {string} settings.settingName  Key used to remember the choice.
     * @param {Array<{label: string, value: *}>} settings.choices
     * @param {Function} settings.onChoose   Called with the chosen value.
     */
    showSetupChoice(settings) {
      const session = this;
      session.buildEmptyScreen({ hasBoard: false });
      const card = createElement('section', { className: 'mini-game-setup-card' });
      card.appendChild(createElement('h2', { className: 'mini-game-setup-title', text: settings.title }));
      card.appendChild(createElement('p', { className: 'mini-game-setup-text', text: settings.text }));
      const optionGrid = createElement('div', { className: 'mini-game-option-grid' });
      const rememberedValue = session.rememberedSettings[settings.settingName];
      settings.choices.forEach(function addChoice(choice) {
        const button = createButton(choice.label, function chooseOption() {
          session.rememberedSettings[settings.settingName] = choice.value;
          settings.onChoose(choice.value);
        }, { isPrimary: choice.value === rememberedValue });
        button.setAttribute('data-mini-game-setup-value', choice.value);
        optionGrid.appendChild(button);
      });
      card.appendChild(optionGrid);
      session.sidePanelElement.appendChild(card);
    }
  }

  /* ======================================================================
     4a. Tic-Tac-Toe — two players, 3 × 3
     ====================================================================== */

  /* Every row, column and diagonal, as lists of cell numbers 0 to 8
     (numbered left to right, top to bottom). */
  const TIC_TAC_TOE_WINNING_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  /* The first player in turn order is always X and the second is always O,
     so each person keeps the same mark even when the starter alternates. */
  const TIC_TAC_TOE_MARKS = ['X', 'O'];

  /**
   * Starts one game of Tic-Tac-Toe. The starting player alternates between
   * games in the same sitting.
   *
   * @param {GameSession} session
   */
  function startTicTacToe(session) {
    const gameState = {
      /* For each of the nine cells: the owning player's position, or null. */
      cellOwners: new Array(9).fill(null),
      currentPosition: session.startingPosition(),
      winningLine: null,
      isFinished: false
    };

    session.buildEmptyScreen();
    /* The banner element is replaced on every turn, so it is a "let". */
    let banner = createElement('div');
    const messageLine = session.createMessageLine('Tap a square to place your mark.');
    session.sidePanelElement.appendChild(banner);
    session.sidePanelElement.appendChild(messageLine);
    const board = createElement('div', {
      className: 'mini-game-tic-tac-toe-board',
      attributes: { role: 'grid', 'aria-label': 'Tic-Tac-Toe board' }
    });
    session.boardAreaElement.appendChild(board);

    /** Finds a completed line for the given player, or returns null. */
    function findWinningLine(position) {
      for (let lineIndex = 0; lineIndex < TIC_TAC_TOE_WINNING_LINES.length; lineIndex += 1) {
        const line = TIC_TAC_TOE_WINNING_LINES[lineIndex];
        if (line.every(function ownedByPlayer(cellNumber) { return gameState.cellOwners[cellNumber] === position; })) {
          return line;
        }
      }
      return null;
    }

    /** Redraws the banner and every cell from the game state. */
    function render() {
      if (!gameState.isFinished) {
        const currentPlayer = session.players[gameState.currentPosition];
        const freshBanner = session.createTurnBanner(
          currentPlayer,
          possessiveName(currentPlayer.name) + ' turn (' + TIC_TAC_TOE_MARKS[gameState.currentPosition] + ')'
        );
        banner.replaceWith(freshBanner);
        banner = freshBanner;
      }

      board.textContent = '';
      gameState.cellOwners.forEach(function drawCell(ownerPosition, cellNumber) {
        const cell = createElement('button', {
          className: 'mini-game-board-cell mini-game-tic-tac-toe-cell',
          attributes: { type: 'button', 'data-cell': cellNumber }
        });
        if (ownerPosition !== null) {
          const owner = session.players[ownerPosition];
          cell.textContent = TIC_TAC_TOE_MARKS[ownerPosition];
          paintWithPlayerColor(cell, owner);
          cell.setAttribute('aria-label', 'Cell ' + (cellNumber + 1) + ', ' + owner.name);
          cell.disabled = true;
          if (gameState.winningLine && gameState.winningLine.indexOf(cellNumber) === -1) {
            cell.classList.add('mini-game-tic-tac-toe-cell-faded');
          }
        } else {
          cell.setAttribute('aria-label', 'Cell ' + (cellNumber + 1) + ', empty');
          cell.disabled = gameState.isFinished;
          cell.addEventListener('click', function claimCell() { playMove(cellNumber); });
        }
        board.appendChild(cell);
      });
    }

    /** Places the current player's mark and checks for a win or draw. */
    function playMove(cellNumber) {
      if (gameState.isFinished || gameState.cellOwners[cellNumber] !== null) {
        return;
      }
      const moverPosition = gameState.currentPosition;
      gameState.cellOwners[cellNumber] = moverPosition;

      const winningLine = findWinningLine(moverPosition);
      const boardIsFull = gameState.cellOwners.every(function isTaken(owner) { return owner !== null; });

      if (winningLine) {
        gameState.isFinished = true;
        gameState.winningLine = winningLine;
        render();
        /* A gold stroke through the three in a row (fx.js, as in House Rules). */
        if (window.FX) window.FX.strike(board, winningLine.map(function cellAt(cellNumber) { return board.children[cellNumber]; }));
        const winner = session.players[moverPosition];
        session.showFinishedResult({
          headline: winner.name + ' wins',
          summary: winner.name + ' wins',
          pointsByPosition: session.players.map(function pointFor(player, position) { return position === moverPosition ? 1 : 0; })
        });
        return;
      }
      if (boardIsFull) {
        gameState.isFinished = true;
        render();
        session.showFinishedResult({
          headline: 'Draw',
          summary: 'Draw',
          pointsByPosition: session.players.map(function noPoints() { return 0; })
        });
        return;
      }
      gameState.currentPosition = (moverPosition + 1) % session.players.length;
      render();
    }

    render();
  }

  /* ======================================================================
     4b. Connect Four — two players, 7 columns × 6 rows
     ====================================================================== */

  const CONNECT_FOUR_COLUMN_COUNT = 7;
  const CONNECT_FOUR_ROW_COUNT = 6;

  /* The four directions a line of four can run: across, down, and the two
     diagonals. Each is checked both ways from the newest disc. */
  const CONNECT_FOUR_DIRECTIONS = [
    { rowStep: 0, columnStep: 1 },
    { rowStep: 1, columnStep: 0 },
    { rowStep: 1, columnStep: 1 },
    { rowStep: 1, columnStep: -1 }
  ];

  /**
   * Starts one game of Connect Four. Players tap anywhere in a column to
   * drop a disc into the lowest empty slot of that column.
   *
   * @param {GameSession} session
   */
  function startConnectFour(session) {
    /* slotOwners[row][column] holds a player position or null. Row 0 is the top. */
    const slotOwners = [];
    for (let row = 0; row < CONNECT_FOUR_ROW_COUNT; row += 1) {
      slotOwners.push(new Array(CONNECT_FOUR_COLUMN_COUNT).fill(null));
    }
    const gameState = {
      currentPosition: session.startingPosition(),
      winningSlotKeys: null,
      isFinished: false,
      discCount: 0
    };

    session.buildEmptyScreen();
    let banner = createElement('div');
    const messageLine = session.createMessageLine('Tap a column to drop a disc.');
    session.sidePanelElement.appendChild(banner);
    session.sidePanelElement.appendChild(messageLine);
    const board = createElement('div', {
      className: 'mini-game-connect-four-board',
      attributes: { 'aria-label': 'Four in a Row board' }
    });
    session.boardAreaElement.appendChild(board);

    /** Returns the lowest empty row in a column, or -1 when the column is full. */
    function findLowestEmptyRow(column) {
      for (let row = CONNECT_FOUR_ROW_COUNT - 1; row >= 0; row -= 1) {
        if (slotOwners[row][column] === null) {
          return row;
        }
      }
      return -1;
    }

    /** True when the row and column are on the board. */
    function isOnBoard(row, column) {
      return row >= 0 && row < CONNECT_FOUR_ROW_COUNT && column >= 0 && column < CONNECT_FOUR_COLUMN_COUNT;
    }

    /**
     * Looks for four or more in a row through the newest disc. Returns the
     * list of "row-column" keys of the winning discs, or null.
     */
    function findWinningSlots(placedRow, placedColumn, position) {
      for (let directionIndex = 0; directionIndex < CONNECT_FOUR_DIRECTIONS.length; directionIndex += 1) {
        const direction = CONNECT_FOUR_DIRECTIONS[directionIndex];
        const connectedSlotKeys = [placedRow + '-' + placedColumn];
        [1, -1].forEach(function walkOneWay(sign) {
          let row = placedRow + direction.rowStep * sign;
          let column = placedColumn + direction.columnStep * sign;
          while (isOnBoard(row, column) && slotOwners[row][column] === position) {
            connectedSlotKeys.push(row + '-' + column);
            row += direction.rowStep * sign;
            column += direction.columnStep * sign;
          }
        });
        if (connectedSlotKeys.length >= 4) {
          return connectedSlotKeys;
        }
      }
      return null;
    }

    /** Redraws the banner and the board. */
    function render() {
      if (!gameState.isFinished) {
        const freshBanner = session.createTurnBanner(session.players[gameState.currentPosition]);
        banner.replaceWith(freshBanner);
        banner = freshBanner;
      }
      board.textContent = '';
      for (let column = 0; column < CONNECT_FOUR_COLUMN_COUNT; column += 1) {
        const columnIsFull = findLowestEmptyRow(column) === -1;
        const columnButton = createElement('button', {
          className: 'mini-game-board-cell mini-game-connect-four-column',
          attributes: {
            type: 'button',
            'data-column': column,
            'aria-label': 'Column ' + (column + 1) + (columnIsFull ? ', full' : '')
          }
        });
        columnButton.disabled = gameState.isFinished || columnIsFull;
        for (let row = 0; row < CONNECT_FOUR_ROW_COUNT; row += 1) {
          const slot = createElement('span', { className: 'mini-game-connect-four-slot' });
          const ownerPosition = slotOwners[row][column];
          if (ownerPosition !== null) {
            paintWithPlayerColor(slot, session.players[ownerPosition]);
            slot.setAttribute('data-owner', session.players[ownerPosition].identifier);
            if (gameState.winningSlotKeys) {
              if (gameState.winningSlotKeys.indexOf(row + '-' + column) !== -1) {
                slot.classList.add('mini-game-connect-four-slot-winning');
              } else {
                slot.classList.add('mini-game-connect-four-slot-faded');
              }
            }
          }
          columnButton.appendChild(slot);
        }
        columnButton.addEventListener('click', function dropIntoColumn() { dropDisc(column); });
        board.appendChild(columnButton);
      }
    }

    /** Drops the current player's disc and checks for a win or a full board. */
    function dropDisc(column) {
      if (gameState.isFinished) {
        return;
      }
      const row = findLowestEmptyRow(column);
      if (row === -1) {
        return;
      }
      const moverPosition = gameState.currentPosition;
      slotOwners[row][column] = moverPosition;
      gameState.discCount += 1;

      const winningSlotKeys = findWinningSlots(row, column, moverPosition);
      if (winningSlotKeys) {
        gameState.isFinished = true;
        gameState.winningSlotKeys = winningSlotKeys;
        render();
        const winner = session.players[moverPosition];
        session.showFinishedResult({
          headline: winner.name + ' wins',
          summary: winner.name + ' wins',
          pointsByPosition: session.players.map(function pointFor(player, position) { return position === moverPosition ? 1 : 0; })
        });
        return;
      }
      if (gameState.discCount === CONNECT_FOUR_COLUMN_COUNT * CONNECT_FOUR_ROW_COUNT) {
        gameState.isFinished = true;
        render();
        session.showFinishedResult({
          headline: 'Draw',
          summary: 'Draw',
          pointsByPosition: session.players.map(function noPoints() { return 0; })
        });
        return;
      }
      gameState.currentPosition = (moverPosition + 1) % session.players.length;
      render();
    }

    render();
  }

  /* ======================================================================
     4c. Dots and Boxes — two to four players, 3 × 3, 4 × 4 or 5 × 5 boxes
     ====================================================================== */

  /* Drawing units: the distance between neighboring dots, and the empty
     margin around the outer dots (half a spacing, so edge lines get the
     same generous tap area as inner lines). */
  const DOTS_AND_BOXES_DOT_SPACING = 100;
  const DOTS_AND_BOXES_MARGIN = 50;

  /**
   * Starts Dots and Boxes by asking for the grid size, then the game.
   *
   * @param {GameSession} session
   */
  function startDotsAndBoxes(session) {
    session.showSetupChoice({
      title: 'Choose a grid',
      text: 'Take turns drawing a line between two dots. Close a box to score it and go again.',
      settingName: 'dotsAndBoxesSize',
      choices: [
        { label: '3 × 3', value: 3 },
        { label: '4 × 4', value: 4 },
        { label: '5 × 5', value: 5 }
      ],
      onChoose: function beginWithSize(boxesPerSide) {
        playDotsAndBoxes(session, boxesPerSide);
      }
    });
  }

  /**
   * Plays one game of Dots and Boxes on a square grid.
   *
   * Lines are stored in two tables:
   *   horizontalLineOwners[dotRow][boxColumn]  for the (boxesPerSide + 1) rows of dots
   *   verticalLineOwners[boxRow][dotColumn]    for the (boxesPerSide + 1) columns of dots
   * Each entry is the position of the player who drew it, or null.
   *
   * Tapping: each line gets a diamond-shaped tap area reaching from its two
   * dots out to the centers of the boxes on either side. The diamonds fit
   * together edge to edge, so a tap anywhere on the board picks the nearest
   * line, which makes lines easy to hit on a phone.
   *
   * @param {GameSession} session
   * @param {number} boxesPerSide
   */
  function playDotsAndBoxes(session, boxesPerSide) {
    function buildTable(rowCount, columnCount) {
      const table = [];
      for (let row = 0; row < rowCount; row += 1) {
        table.push(new Array(columnCount).fill(null));
      }
      return table;
    }
    const horizontalLineOwners = buildTable(boxesPerSide + 1, boxesPerSide);
    const verticalLineOwners = buildTable(boxesPerSide, boxesPerSide + 1);
    const boxOwners = buildTable(boxesPerSide, boxesPerSide);
    const scoresByPosition = session.players.map(function startAtZero() { return 0; });
    const gameState = {
      currentPosition: session.startingPosition(),
      boxesClaimed: 0,
      isFinished: false,
      message: 'Tap between two dots to draw a line.'
    };

    session.buildEmptyScreen();
    let banner = createElement('div');
    let scoreChips = createElement('div');
    const messageLine = session.createMessageLine('');
    session.sidePanelElement.appendChild(banner);
    session.sidePanelElement.appendChild(scoreChips);
    session.sidePanelElement.appendChild(messageLine);

    const boardSize = DOTS_AND_BOXES_MARGIN * 2 + DOTS_AND_BOXES_DOT_SPACING * boxesPerSide;
    const board = createSvgElement('svg', {
      class: 'mini-game-dots-and-boxes-board',
      viewBox: '0 0 ' + boardSize + ' ' + boardSize,
      role: 'img',
      'aria-label': 'Dots and Boxes board, ' + boxesPerSide + ' by ' + boxesPerSide + ' boxes'
    });
    session.boardAreaElement.appendChild(board);

    /** Converts a dot's column or row number to drawing units. */
    function dotCoordinate(dotIndex) {
      return DOTS_AND_BOXES_MARGIN + dotIndex * DOTS_AND_BOXES_DOT_SPACING;
    }

    /** True when all four sides of a box have been drawn. */
    function boxIsClosed(boxRow, boxColumn) {
      return horizontalLineOwners[boxRow][boxColumn] !== null &&
        horizontalLineOwners[boxRow + 1][boxColumn] !== null &&
        verticalLineOwners[boxRow][boxColumn] !== null &&
        verticalLineOwners[boxRow][boxColumn + 1] !== null;
    }

    /** Redraws the banner, scores and the whole board. */
    function render() {
      if (!gameState.isFinished) {
        const freshBanner = session.createTurnBanner(session.players[gameState.currentPosition]);
        banner.replaceWith(freshBanner);
        banner = freshBanner;
      }
      const freshScoreChips = session.createScoreChips(scoresByPosition);
      scoreChips.replaceWith(freshScoreChips);
      scoreChips = freshScoreChips;
      messageLine.textContent = gameState.message;

      board.textContent = '';
      const halfSpacing = DOTS_AND_BOXES_DOT_SPACING / 2;

      /* Claimed boxes: flat fill in the owner's color with their initial. */
      for (let boxRow = 0; boxRow < boxesPerSide; boxRow += 1) {
        for (let boxColumn = 0; boxColumn < boxesPerSide; boxColumn += 1) {
          const ownerPosition = boxOwners[boxRow][boxColumn];
          if (ownerPosition === null) {
            continue;
          }
          const owner = session.players[ownerPosition];
          const boxRectangle = createSvgElement('rect', {
            x: dotCoordinate(boxColumn),
            y: dotCoordinate(boxRow),
            width: DOTS_AND_BOXES_DOT_SPACING,
            height: DOTS_AND_BOXES_DOT_SPACING,
            'data-box': boxRow + '-' + boxColumn,
            'data-owner': owner.identifier
          });
          boxRectangle.style.fill = owner.color;
          board.appendChild(boxRectangle);
          const letter = createSvgElement('text', {
            class: 'mini-game-dots-and-boxes-box-letter',
            x: dotCoordinate(boxColumn) + halfSpacing,
            y: dotCoordinate(boxRow) + halfSpacing
          });
          letter.textContent = owner.name.charAt(0).toUpperCase();
          letter.style.fill = owner.textColor;
          board.appendChild(letter);
        }
      }

      /*
        Every line: a faint guide when undrawn, or a thick stroke in the
        drawer's color when drawn. Each line also gets its diamond tap area,
        added later so the tap areas sit above everything else.
      */
      const tapAreas = [];
      function addLine(orientation, rowIndex, columnIndex, ownerPosition) {
        const isHorizontal = orientation === 'horizontal';
        /* Both kinds of line start at the dot in (rowIndex, columnIndex). */
        const startX = dotCoordinate(columnIndex);
        const startY = dotCoordinate(rowIndex);
        const endX = isHorizontal ? startX + DOTS_AND_BOXES_DOT_SPACING : startX;
        const endY = isHorizontal ? startY : startY + DOTS_AND_BOXES_DOT_SPACING;
        const lineKey = (isHorizontal ? 'h' : 'v') + '-' + rowIndex + '-' + columnIndex;

        const lineElement = createSvgElement('line', { x1: startX, y1: startY, x2: endX, y2: endY });
        if (ownerPosition === null) {
          lineElement.setAttribute('class', 'mini-game-dots-and-boxes-guide-line');
        } else {
          lineElement.setAttribute('class', 'mini-game-dots-and-boxes-drawn-line');
          lineElement.style.stroke = session.players[ownerPosition].color;
          lineElement.setAttribute('data-drawn-line', lineKey);
        }
        board.appendChild(lineElement);

        if (ownerPosition === null && !gameState.isFinished) {
          const middleX = (startX + endX) / 2;
          const middleY = (startY + endY) / 2;
          const diamondPoints = isHorizontal
            ? [[startX, startY], [middleX, middleY - halfSpacing], [endX, endY], [middleX, middleY + halfSpacing]]
            : [[startX, startY], [middleX + halfSpacing, middleY], [endX, endY], [middleX - halfSpacing, middleY]];
          const tapArea = createSvgElement('polygon', {
            class: 'mini-game-dots-and-boxes-hit-area',
            points: diamondPoints.map(function toText(point) { return point[0] + ',' + point[1]; }).join(' '),
            'data-line': lineKey,
            role: 'button',
            'aria-label': (isHorizontal ? 'Horizontal' : 'Vertical') + ' line, row ' + (rowIndex + 1) + ', column ' + (columnIndex + 1)
          });
          tapArea.addEventListener('click', function drawThisLine() {
            drawLine(orientation, rowIndex, columnIndex);
          });
          tapAreas.push(tapArea);
        }
      }
      for (let dotRow = 0; dotRow <= boxesPerSide; dotRow += 1) {
        for (let boxColumn = 0; boxColumn < boxesPerSide; boxColumn += 1) {
          addLine('horizontal', dotRow, boxColumn, horizontalLineOwners[dotRow][boxColumn]);
        }
      }
      for (let boxRow = 0; boxRow < boxesPerSide; boxRow += 1) {
        for (let dotColumn = 0; dotColumn <= boxesPerSide; dotColumn += 1) {
          addLine('vertical', boxRow, dotColumn, verticalLineOwners[boxRow][dotColumn]);
        }
      }

      /* Dots on top of the lines, then the tap areas on top of everything. */
      for (let dotRow = 0; dotRow <= boxesPerSide; dotRow += 1) {
        for (let dotColumn = 0; dotColumn <= boxesPerSide; dotColumn += 1) {
          board.appendChild(createSvgElement('circle', {
            class: 'mini-game-dots-and-boxes-dot',
            cx: dotCoordinate(dotColumn),
            cy: dotCoordinate(dotRow),
            r: 9
          }));
        }
      }
      tapAreas.forEach(function addTapArea(tapArea) { board.appendChild(tapArea); });
    }

    /**
     * Draws a line for the current player, awards any boxes it closes, and
     * either gives the same player another turn (a box was closed) or moves
     * to the next player.
     */
    function drawLine(orientation, rowIndex, columnIndex) {
      if (gameState.isFinished) {
        return;
      }
      const ownerTable = orientation === 'horizontal' ? horizontalLineOwners : verticalLineOwners;
      if (ownerTable[rowIndex][columnIndex] !== null) {
        return;
      }
      const moverPosition = gameState.currentPosition;
      ownerTable[rowIndex][columnIndex] = moverPosition;

      /* The boxes that touch this line: above and below a horizontal line,
         or left and right of a vertical line. */
      const touchingBoxes = orientation === 'horizontal'
        ? [[rowIndex - 1, columnIndex], [rowIndex, columnIndex]]
        : [[rowIndex, columnIndex - 1], [rowIndex, columnIndex]];
      let boxesClosedThisMove = 0;
      touchingBoxes.forEach(function checkBox(boxPosition) {
        const boxRow = boxPosition[0];
        const boxColumn = boxPosition[1];
        const isInsideGrid = boxRow >= 0 && boxRow < boxesPerSide && boxColumn >= 0 && boxColumn < boxesPerSide;
        if (isInsideGrid && boxOwners[boxRow][boxColumn] === null && boxIsClosed(boxRow, boxColumn)) {
          boxOwners[boxRow][boxColumn] = moverPosition;
          boxesClosedThisMove += 1;
        }
      });

      const mover = session.players[moverPosition];
      if (boxesClosedThisMove > 0) {
        scoresByPosition[moverPosition] += boxesClosedThisMove;
        gameState.boxesClaimed += boxesClosedThisMove;
        gameState.message = mover.name + ' closed ' + (boxesClosedThisMove === 1 ? 'a box' : boxesClosedThisMove + ' boxes') + ' and goes again.';
      } else {
        gameState.currentPosition = (moverPosition + 1) % session.players.length;
        gameState.message = '';
      }

      if (gameState.boxesClaimed === boxesPerSide * boxesPerSide) {
        gameState.isFinished = true;
        gameState.message = 'Every box is claimed.';
        render();
        session.showFinishedResult({
          headline: buildHighestScoreHeadline(session.players, scoresByPosition),
          summary: buildScoreListSummary(session.players, scoresByPosition),
          pointsByPosition: scoresByPosition.slice()
        });
        return;
      }
      render();
    }

    render();
  }

  /* ======================================================================
     4d. Mancala — two players, Kalah rules
     ====================================================================== */

  /*
    The board is one list of 14 numbers, counted counterclockwise:
      indexes 0 to 5   — the first player's six pits
      index   6        — the first player's store
      indexes 7 to 12  — the second player's six pits
      index   13       — the second player's store
    The pit across from pit N is pit (12 − N).
  */
  const MANCALA_PITS_PER_SIDE = 6;
  const MANCALA_STARTING_STONES_PER_PIT = 4;
  const MANCALA_TOTAL_SLOTS = 14;
  const MANCALA_STORE_INDEX_BY_POSITION = [6, 13];
  const MANCALA_FIRST_PIT_INDEX_BY_POSITION = [0, 7];

  /**
   * Starts one game of Mancala with Kalah rules:
   * - Pick up every stone in one of your pits and sow them one at a time
   *   counterclockwise, into your own store but never the opponent's store.
   * - If the last stone lands in your store, you take another turn.
   * - If the last stone lands in an empty pit on your side and the pit
   *   across has stones, you capture that stone plus the stones across.
   *   If the pit across is empty, nothing is captured.
   * - When either side's six pits are empty, the other player moves all of
   *   their remaining stones into their own store and the game ends.
   *
   * Layout: portrait shows the board standing up (first player's pits down
   * the left, store at the bottom; second player's pits up the right, store
   * at the top). Landscape shows it lying flat (first player along the
   * bottom, store on the right). Either way the sowing order is the same
   * counterclockwise loop, and each side is labeled with its owner's name.
   *
   * @param {GameSession} session
   */
  function startMancala(session) {
    const slotCounts = new Array(MANCALA_TOTAL_SLOTS).fill(MANCALA_STARTING_STONES_PER_PIT);
    slotCounts[MANCALA_STORE_INDEX_BY_POSITION[0]] = 0;
    slotCounts[MANCALA_STORE_INDEX_BY_POSITION[1]] = 0;

    const gameState = {
      currentPosition: session.startingPosition(),
      isFinished: false,
      message: 'Tap one of your pits to sow its stones counterclockwise.',
      lastMoveKind: 'none'
    };

    session.buildEmptyScreen();
    let banner = createElement('div');
    const messageLine = session.createMessageLine('');
    session.sidePanelElement.appendChild(banner);
    session.sidePanelElement.appendChild(messageLine);
    const board = createElement('div', {
      className: 'mini-game-mancala-board',
      attributes: { 'aria-label': 'Mancala board' }
    });
    session.boardAreaElement.appendChild(board);

    /** Which player (0 or 1) owns a pit index, or -1 for a store. */
    function ownerOfPit(slotIndex) {
      if (slotIndex >= 0 && slotIndex <= 5) {
        return 0;
      }
      if (slotIndex >= 7 && slotIndex <= 12) {
        return 1;
      }
      return -1;
    }

    /** The total stones left in one player's six pits. */
    function stonesOnSide(position) {
      const firstPit = MANCALA_FIRST_PIT_INDEX_BY_POSITION[position];
      let total = 0;
      for (let offset = 0; offset < MANCALA_PITS_PER_SIDE; offset += 1) {
        total += slotCounts[firstPit + offset];
      }
      return total;
    }

    /** Moves every stone left in a player's pits into their store. */
    function sweepSideIntoStore(position) {
      const firstPit = MANCALA_FIRST_PIT_INDEX_BY_POSITION[position];
      for (let offset = 0; offset < MANCALA_PITS_PER_SIDE; offset += 1) {
        slotCounts[MANCALA_STORE_INDEX_BY_POSITION[position]] += slotCounts[firstPit + offset];
        slotCounts[firstPit + offset] = 0;
      }
    }

    /** Redraws the banner, the message, both stores and all twelve pits. */
    function render() {
      if (!gameState.isFinished) {
        const freshBanner = session.createTurnBanner(session.players[gameState.currentPosition]);
        banner.replaceWith(freshBanner);
        banner = freshBanner;
      }
      messageLine.textContent = gameState.message;
      messageLine.setAttribute('data-last-move', gameState.lastMoveKind);

      board.textContent = '';
      [0, 1].forEach(function drawSide(position) {
        const player = session.players[position];

        /* Side label naming whose pits these are, with an arrow for the
           direction stones travel along that side. The board stands up in
           portrait and lies flat in landscape, so each layout has its own
           arrow and the style sheet shows only the one that applies. */
        const sideLabel = createElement('p', {
          className: 'mini-game-mancala-side-label',
          text: possessiveName(player.name) + ' side '
        });
        sideLabel.appendChild(createElement('span', {
          className: 'mini-game-mancala-direction-portrait',
          text: position === 0 ? '\u2193' : '\u2191',
          attributes: { 'aria-hidden': 'true' }
        }));
        sideLabel.appendChild(createElement('span', {
          className: 'mini-game-mancala-direction-landscape',
          text: position === 0 ? '\u2192' : '\u2190',
          attributes: { 'aria-hidden': 'true' }
        }));
        sideLabel.style.gridArea = 'label' + position;
        board.appendChild(sideLabel);

        /* The store: always in the owner's color. */
        const storeIndex = MANCALA_STORE_INDEX_BY_POSITION[position];
        const store = createElement('div', {
          className: 'mini-game-mancala-store',
          attributes: { 'data-store-for': player.identifier, 'aria-label': possessiveName(player.name) + ' store, ' + slotCounts[storeIndex] + ' stones' }
        });
        store.style.gridArea = 'store' + storeIndex;
        paintWithPlayerColor(store, player);
        store.appendChild(createElement('span', { className: 'mini-game-mancala-store-label', text: possessiveName(player.name) + ' store' }));
        store.appendChild(createElement('span', { className: 'mini-game-mancala-store-count', text: slotCounts[storeIndex] }));
        board.appendChild(store);

        /* The six pits. The current player's pits that hold stones are the
           only ones that can be tapped, and they are filled with that
           player's color. All other pits get a light tint of their owner's
           color so it is always clear whose side is whose. */
        const firstPit = MANCALA_FIRST_PIT_INDEX_BY_POSITION[position];
        for (let offset = 0; offset < MANCALA_PITS_PER_SIDE; offset += 1) {
          const pitIndex = firstPit + offset;
          const stoneCount = slotCounts[pitIndex];
          const canBePlayed = !gameState.isFinished && position === gameState.currentPosition && stoneCount > 0;
          const pit = createElement('button', {
            className: 'mini-game-board-cell mini-game-mancala-pit',
            text: stoneCount,
            attributes: {
              type: 'button',
              'data-pit': pitIndex,
              'aria-label': possessiveName(player.name) + ' pit ' + (offset + 1) + ', ' + stoneCount + ' stones'
            }
          });
          pit.style.gridArea = 'pit' + pitIndex;
          if (canBePlayed) {
            paintWithPlayerColor(pit, player);
          } else {
            pit.style.background = 'color-mix(in srgb, ' + player.color + ' 22%, var(--surface))';
            pit.style.color = stoneCount > 0 ? 'var(--text-primary)' : 'var(--text-secondary)';
          }
          pit.disabled = !canBePlayed;
          pit.addEventListener('click', function sowThisPit() { sowFromPit(pitIndex); });
          board.appendChild(pit);
        }
      });
    }

    /** Plays one move from the chosen pit, following the Kalah rules above. */
    function sowFromPit(pitIndex) {
      const moverPosition = gameState.currentPosition;
      if (gameState.isFinished || ownerOfPit(pitIndex) !== moverPosition || slotCounts[pitIndex] === 0) {
        return;
      }
      const mover = session.players[moverPosition];
      const opponentPosition = 1 - moverPosition;
      const opponent = session.players[opponentPosition];
      const moverStoreIndex = MANCALA_STORE_INDEX_BY_POSITION[moverPosition];
      const opponentStoreIndex = MANCALA_STORE_INDEX_BY_POSITION[opponentPosition];

      let stonesInHand = slotCounts[pitIndex];
      const stonesPickedUp = stonesInHand;
      slotCounts[pitIndex] = 0;
      let currentIndex = pitIndex;
      while (stonesInHand > 0) {
        currentIndex = (currentIndex + 1) % MANCALA_TOTAL_SLOTS;
        if (currentIndex === opponentStoreIndex) {
          continue;
        }
        slotCounts[currentIndex] += 1;
        stonesInHand -= 1;
      }
      const lastIndex = currentIndex;

      let moverGoesAgain = false;
      gameState.lastMoveKind = 'sow';
      gameState.message = mover.name + ' sowed ' + stonesPickedUp + (stonesPickedUp === 1 ? ' stone.' : ' stones.');

      if (lastIndex === moverStoreIndex) {
        moverGoesAgain = true;
        gameState.lastMoveKind = 'extra-turn';
        gameState.message = 'Last stone landed in ' + possessiveName(mover.name) + ' store: ' + mover.name + ' goes again.';
      } else if (ownerOfPit(lastIndex) === moverPosition && slotCounts[lastIndex] === 1) {
        const oppositeIndex = 12 - lastIndex;
        if (slotCounts[oppositeIndex] > 0) {
          const capturedFromOpponent = slotCounts[oppositeIndex];
          const totalCaptured = capturedFromOpponent + 1;
          slotCounts[moverStoreIndex] += totalCaptured;
          slotCounts[oppositeIndex] = 0;
          slotCounts[lastIndex] = 0;
          gameState.lastMoveKind = 'capture';
          gameState.message = mover.name + ' captured ' + totalCaptured + ' stones (' + capturedFromOpponent +
            ' from ' + possessiveName(opponent.name) + ' pit plus the last stone).';
        }
      }

      /* End of game: one side is empty, so the other player banks the rest. */
      if (stonesOnSide(0) === 0 || stonesOnSide(1) === 0) {
        sweepSideIntoStore(0);
        sweepSideIntoStore(1);
        gameState.isFinished = true;
        const finalStores = [slotCounts[MANCALA_STORE_INDEX_BY_POSITION[0]], slotCounts[MANCALA_STORE_INDEX_BY_POSITION[1]]];
        gameState.message = gameState.message + ' One side is empty, so the remaining stones go to their owner’s store.';
        render();
        session.showFinishedResult({
          headline: buildHighestScoreHeadline(session.players, finalStores),
          summary: buildScoreListSummary(session.players, finalStores),
          pointsByPosition: finalStores
        });
        return;
      }

      if (!moverGoesAgain) {
        gameState.currentPosition = opponentPosition;
      }
      render();
    }

    render();
  }

  /* ======================================================================
     4e. Rock Paper Scissors — two players, best of 3 or best of 5
     ====================================================================== */

  const ROCK_PAPER_SCISSORS_CHOICES = [
    { key: 'rock', label: 'Rock', beats: 'scissors' },
    { key: 'paper', label: 'Paper', beats: 'rock' },
    { key: 'scissors', label: 'Scissors', beats: 'paper' }
  ];

  /** Looks up a choice by its key ("rock", "paper" or "scissors"). */
  function findRockPaperScissorsChoice(choiceKey) {
    return ROCK_PAPER_SCISSORS_CHOICES.filter(function matches(choice) { return choice.key === choiceKey; })[0];
  }

  /**
   * Starts Rock Paper Scissors by asking for the match length.
   *
   * @param {GameSession} session
   */
  function startRockPaperScissors(session) {
    session.showSetupChoice({
      title: 'Match length',
      text: 'Each player picks in secret while the other looks away. Tied rounds are replayed.',
      settingName: 'rockPaperScissorsBestOf',
      choices: [
        { label: 'Best of 3', value: 3 },
        { label: 'Best of 5', value: 5 }
      ],
      onChoose: function beginMatch(bestOf) {
        playRockPaperScissorsMatch(session, bestOf);
      }
    });
  }

  /**
   * Plays a match. Each round goes:
   *   "Pass to Dave" screen → Dave picks → "Pass to Sam" screen → Sam picks
   *   → both choices revealed → next round.
   * The pass screens never show the other player's choice.
   *
   * @param {GameSession} session
   * @param {number} bestOf  3 or 5.
   */
  function playRockPaperScissorsMatch(session, bestOf) {
    const roundsNeededToWin = Math.ceil(bestOf / 2);
    const roundWinsByPosition = [0, 0];
    const matchState = {
      roundNumber: 1,
      /* The player who picks first alternates each match in the sitting. */
      firstPickerPosition: session.startingPosition(),
      choicesByPosition: [null, null]
    };

    /** Builds a fresh screen with the round heading and the score chips. */
    function buildRoundScreen(bannerPlayer, bannerText) {
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createTurnBanner(bannerPlayer, bannerText));
      session.sidePanelElement.appendChild(session.createScoreChips(roundWinsByPosition));
      session.sidePanelElement.appendChild(createElement('p', {
        className: 'mini-game-message',
        text: 'Round ' + matchState.roundNumber + ' · first to ' + roundsNeededToWin + ' round wins'
      }));
      const stage = createElement('section', { className: 'mini-game-rock-paper-scissors-stage' });
      session.sidePanelElement.appendChild(stage);
      return stage;
    }

    /** The screen that asks everyone else to look away. */
    function showPassScreen(pickerPosition) {
      const picker = session.players[pickerPosition];
      const otherPlayer = session.players[1 - pickerPosition];
      const stage = buildRoundScreen(picker, 'Pass to ' + picker.name);
      stage.setAttribute('data-rock-paper-scissors-screen', 'pass');
      stage.appendChild(createElement('p', {
        className: 'mini-game-setup-text',
        text: otherPlayer.name + ', look away. ' + picker.name + ', tap below when only you can see the screen.'
      }));
      const revealButton = createButton('I’m ' + picker.name + ': show my choices', function showChoices() {
        showChoiceScreen(pickerPosition);
      });
      paintWithPlayerColor(revealButton, picker);
      revealButton.setAttribute('data-mini-game-action', 'ready');
      stage.appendChild(revealButton);
    }

    /** The secret choice screen for one player. */
    function showChoiceScreen(pickerPosition) {
      const picker = session.players[pickerPosition];
      const stage = buildRoundScreen(picker, picker.name + ', pick in secret');
      stage.setAttribute('data-rock-paper-scissors-screen', 'choose');
      const choiceList = createElement('div', { className: 'mini-game-rock-paper-scissors-choice-list' });
      ROCK_PAPER_SCISSORS_CHOICES.forEach(function addChoiceButton(choice) {
        const button = createButton(choice.label, function pickChoice() {
          recordChoice(pickerPosition, choice.key);
        }, { extraClassName: 'mini-game-rock-paper-scissors-choice' });
        button.setAttribute('data-choice', choice.key);
        choiceList.appendChild(button);
      });
      stage.appendChild(choiceList);
    }

    /** Stores a secret choice and moves on to the next picker or the reveal. */
    function recordChoice(pickerPosition, choiceKey) {
      matchState.choicesByPosition[pickerPosition] = choiceKey;
      const otherPosition = 1 - pickerPosition;
      if (matchState.choicesByPosition[otherPosition] === null) {
        showPassScreen(otherPosition);
      } else {
        revealRound();
      }
    }

    /** Shows both choices, scores the round, and ends the match if decided. */
    function revealRound() {
      const firstChoice = findRockPaperScissorsChoice(matchState.choicesByPosition[0]);
      const secondChoice = findRockPaperScissorsChoice(matchState.choicesByPosition[1]);
      let roundWinnerPosition = null;
      if (firstChoice.beats === secondChoice.key) {
        roundWinnerPosition = 0;
      } else if (secondChoice.beats === firstChoice.key) {
        roundWinnerPosition = 1;
      }
      if (roundWinnerPosition !== null) {
        roundWinsByPosition[roundWinnerPosition] += 1;
      }

      const roundWinner = roundWinnerPosition === null ? null : session.players[roundWinnerPosition];
      const bannerPlayer = roundWinner || session.players[matchState.firstPickerPosition];
      const stage = buildRoundScreen(bannerPlayer, roundWinner ? roundWinner.name + ' wins the round' : 'Tie: replay the round');
      stage.setAttribute('data-rock-paper-scissors-screen', 'reveal');
      if (!roundWinner) {
        /* A tie keeps the neutral app colors instead of crediting anyone. */
        const tieBanner = session.sidePanelElement.querySelector('.mini-game-turn-banner');
        tieBanner.style.background = 'var(--surface-muted)';
        tieBanner.style.color = 'var(--text-primary)';
      }

      const revealGrid = createElement('div', { className: 'mini-game-rock-paper-scissors-reveal' });
      [0, 1].forEach(function addRevealCard(position) {
        const player = session.players[position];
        const card = createElement('div', { className: 'mini-game-rock-paper-scissors-reveal-card' });
        paintWithPlayerColor(card, player);
        card.appendChild(createElement('span', { className: 'mini-game-rock-paper-scissors-reveal-name', text: player.name }));
        card.appendChild(createElement('span', {
          className: 'mini-game-rock-paper-scissors-reveal-choice',
          text: findRockPaperScissorsChoice(matchState.choicesByPosition[position]).label
        }));
        revealGrid.appendChild(card);
      });
      stage.appendChild(revealGrid);

      const matchWinnerPosition = roundWinsByPosition[0] >= roundsNeededToWin ? 0
        : (roundWinsByPosition[1] >= roundsNeededToWin ? 1 : null);

      if (matchWinnerPosition !== null) {
        const matchWinner = session.players[matchWinnerPosition];
        /* showFinishedResult empties the side panel, so the final reveal is
           added back underneath the result panel afterwards. */
        session.showFinishedResult({
          headline: matchWinner.name + ' wins',
          detail: 'Match score ' + roundWinsByPosition[matchWinnerPosition] + ' to ' + roundWinsByPosition[1 - matchWinnerPosition] +
            ' (best of ' + bestOf + ').',
          summary: matchWinner.name + ' wins',
          pointsByPosition: [0, 1].map(function pointFor(position) { return position === matchWinnerPosition ? 1 : 0; })
        });
        session.sidePanelElement.appendChild(stage);
        return;
      }

      const nextRoundButton = createButton(roundWinner ? 'Next round' : 'Replay round', function startNextRound() {
        if (roundWinner) {
          matchState.roundNumber += 1;
        }
        matchState.choicesByPosition = [null, null];
        showPassScreen(matchState.firstPickerPosition);
      }, { isPrimary: true });
      nextRoundButton.setAttribute('data-mini-game-action', 'next-round');
      stage.appendChild(nextRoundButton);
    }

    showPassScreen(matchState.firstPickerPosition);
  }


  /* ======================================================================
     4e3. Solo puzzles — pass the phone; everyone plays the same puzzle
     (Hive Hunt, Number Place, Slide Puzzle, Chip Stack and Word Wheel come from
     solo-puzzles.js, built from House Rules' own puzzle files)
     ====================================================================== */

  const SOLO_SETUPS = {
    hiveHunt: { id: 'hive-hunt', title: 'Hive Hunt', question: 'How big a meadow?', text: 'Small is good for little ones. Poking a hive costs 30 seconds.', settingName: 'hiveSize',
      choices: [{ label: 'Small · 10 hives', value: 'small' }, { label: 'Medium · 20 hives', value: 'medium' }, { label: 'Big · 32 hives', value: 'big' }],
      options: function (v) { return { size: v }; }, limit: function (v) { return { small: 180, medium: 300, big: 600 }[v]; } },
    numberPlace: { id: 'number-place', title: 'Number Place', question: 'Which grid?', text: '4×4 uses the numbers 1 to 4, for little ones. A wrong number costs 10 seconds.', settingName: 'numberGrid',
      choices: [{ label: '4×4', value: 4 }, { label: '6×6', value: 6 }, { label: '9×9', value: 9 }],
      options: function (v) { return { grid: v, level: 'easy' }; }, limit: function (v) { return { 4: 180, 6: 600, 9: 1200 }[v]; } },
    slidePuzzle: { id: 'slide-puzzle', title: 'Slide Puzzle', question: 'Which board?', text: 'Put the tiles back in order, 1 in the top left.', settingName: 'slideBoard',
      choices: [{ label: '3×3 · 8 tiles', value: 3 }, { label: '4×4 · 15 tiles', value: 4 }],
      options: function (v) { return { board: v }; }, limit: function (v) { return { 3: 180, 4: 600 }[v]; } },
    wordWheel: { id: 'word-wheel', title: 'Word Wheel', question: 'How many letters?', text: 'Drag across the wheel to spell words. Spare words fill the bonus jar; every 5 is a free hint.', settingName: 'wheelLetters',
      choices: [{ label: '4–5 letters', value: 'small' }, { label: '6 letters', value: 'medium' }, { label: '7 letters', value: 'big' }],
      options: function (v) { return { size: v }; }, limit: function (v) { return { small: 180, medium: 300, big: 420 }[v]; } },
    chipStack: { id: 'chip-stack', title: 'Chip Stack', question: 'How long a run?', text: 'Swipe to slide the chips. Two of the same stack into one worth double.', settingName: 'chipMinutes',
      choices: [{ label: '2 minutes', value: 2 }, { label: '3 minutes', value: 3 }],
      options: function () { return {}; }, limit: function (v) { return v * 60; } }
  };

  function startSoloPuzzle(session, key) {
    const setup = SOLO_SETUPS[key];
    if (!window.SoloPuzzles) {
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createMessageLine(setup.title + ' could not load. Reload the app and try again.'));
      return;
    }
    session.showSetupChoice({
      title: setup.question, text: setup.text, settingName: setup.settingName, choices: setup.choices,
      onChoose: function choose(value) { playSoloPuzzle(session, setup, value); }
    });
  }

  function playSoloPuzzle(session, setup, value) {
    const totals = session.players.map(function zero() { return 0; });
    const lines = session.players.map(function none() { return ''; });
    const seed = Math.floor(Math.random() * 1000000000);
    const limit = setup.limit(value);
    let turn = 0;
    const order = function order(index) { return (session.startingPosition() + index) % session.players.length; };

    function showPassScreen() {
      const position = order(turn);
      const player = session.players[position];
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createTurnBanner(player, 'Pass to ' + player.name));
      session.sidePanelElement.appendChild(session.createMessageLine(session.players.length > 1 ? 'Everyone gets the same puzzle. The others look away!' : 'Just you and the clock.'));
      if (turn > 0) session.sidePanelElement.appendChild(session.createScoreChips(totals));
      const ready = createButton('I’m ' + player.name + ': start', function begin() { play(position); }, { isPrimary: true });
      ready.setAttribute('data-mini-game-action', 'ready');
      session.sidePanelElement.appendChild(ready);
    }

    function play(position) {
      session.buildEmptyScreen();
      session.sidePanelElement.appendChild(session.createTurnBanner(session.players[position]));
      window.SoloPuzzles.play(session.boardAreaElement, {
        game: setup.id, options: setup.options(value), seed: seed, limit: limit,
        onDone: function puzzleDone(result) {
          totals[position] = result.points;
          lines[position] = result.solved ? 'finished in ' + clockText(result.secs) : result.label;
          session.sidePanelElement.textContent = '';
          session.sidePanelElement.appendChild(session.createTurnBanner(session.players[position], result.points + ' points'));
          session.sidePanelElement.appendChild(session.createMessageLine(lines[position]));
          turn += 1;
          if (turn >= session.players.length) {
            const best = Math.max.apply(null, totals);
            const winners = session.players.filter(function top(p, i) { return totals[i] === best; }).map(function nameOf(p) { return p.name; });
            const next = createButton(session.players.length > 1 ? 'See who won' : 'Save result', function finish() {
              session.buildEmptyScreen({ hasBoard: false });
              session.showFinishedResult({
                headline: session.players.length > 1 ? wonScoreLine(session.players, totals) || winners.join(' & ') + (winners.length > 1 ? ' tie' : ' wins') : lines[0],
                detail: setup.title + ' · ' + session.players.map(function both(p, i) { return p.name + ' ' + lines[i]; }).join(' · '),
                summary: session.players.length > 1 ? (wonScoreLine(session.players, totals) ? wonScoreLine(session.players, totals) + ' at ' + setup.title : winners.join(' & ') + ' won ' + setup.title + ' with ' + best) : session.players[0].name + ' scored ' + best + ' at ' + setup.title,
                pointsByPosition: totals.slice()
              });
            }, { isPrimary: true });
            session.sidePanelElement.appendChild(next);
            return;
          }
          const next = createButton('Next player', showPassScreen, { isPrimary: true });
          next.setAttribute('data-mini-game-action', 'next');
          session.sidePanelElement.appendChild(next);
        }
      });
    }
    showPassScreen();
  }

  function clockText(secs) {
    const s = Math.max(0, Math.round(secs));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  /* ======================================================================
     4e2. Saucer Shootout — pass the phone; everyone flies the same waves
     (the sky comes from saucer-shootout.js, shared with House Rules)
     ====================================================================== */

  function startSaucerShootout(session) {
    if (!window.SaucerShootout) {
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createMessageLine('Saucer Shootout could not load. Reload the app and try again.'));
      return;
    }
    session.showSetupChoice({
      title: 'How many waves?',
      text: 'Everyone plays the same 30-second wave in turn, while the others watch.',
      settingName: 'saucerWaves',
      choices: [{ label: '1 wave', value: 1 }, { label: '3 waves', value: 3 }],
      onChoose: function chooseWaves(waves) {
        session.showSetupChoice({
          title: 'Sky speed',
          text: 'Gentle is good for little ones.',
          settingName: 'saucerSpeed',
          choices: [{ label: 'Gentle', value: 'gentle' }, { label: 'Normal', value: 'normal' }, { label: 'Fast', value: 'fast' }],
          onChoose: function chooseSpeed(speed) { playSaucerShootout(session, waves, speed); }
        });
      }
    });
  }

  function playSaucerShootout(session, totalWaves, speed) {
    const totals = session.players.map(function zero() { return 0; });
    const seed = Math.floor(Math.random() * 1000000000);
    let wave = 1, turn = 0;
    const order = function order(index) { return (session.startingPosition() + index) % session.players.length; };

    function showPassScreen() {
      const position = order(turn);
      const player = session.players[position];
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createTurnBanner(player, 'Pass to ' + player.name));
      session.sidePanelElement.appendChild(session.createMessageLine('Wave ' + wave + ' of ' + totalWaves));
      session.sidePanelElement.appendChild(session.createScoreChips(totals));
      const ready = createButton('I’m ' + player.name + ': start', function begin() { fly(position); }, { isPrimary: true });
      ready.setAttribute('data-mini-game-action', 'ready');
      session.sidePanelElement.appendChild(ready);
    }

    function fly(position) {
      session.buildEmptyScreen();
      session.sidePanelElement.appendChild(session.createTurnBanner(session.players[position]));
      window.SaucerShootout.playWave(session.boardAreaElement, {
        seed: seed, wave: wave, speed: speed,
        onDone: function waveDone(result) {
          const before = totals[position];
          totals[position] += result.total;
          session.sidePanelElement.textContent = '';
          session.sidePanelElement.appendChild(session.createTurnBanner(session.players[position], before + ' → ' + totals[position]));
          session.sidePanelElement.appendChild(session.createMessageLine(result.hits + ' of ' + result.shots + ' hit' + (result.bonus ? ' · bonus +' + result.bonus : '')));
          turn += 1;
          if (turn >= session.players.length) { turn = 0; wave += 1; }
          if (wave > totalWaves) {
            const best = Math.max.apply(null, totals);
            const winners = session.players.filter(function top(p, i) { return totals[i] === best; }).map(function nameOf(p) { return p.name; });
            const next = createButton('See who won', function finish() {
              session.buildEmptyScreen({ hasBoard: false });
              session.showFinishedResult({
                headline: wonScoreLine(session.players, totals) || winners.join(' & ') + (winners.length > 1 ? ' tie' : ' wins'),
                detail: 'Saucer Shootout, ' + totalWaves + (totalWaves === 1 ? ' wave' : ' waves') + '.',
                summary: wonScoreLine(session.players, totals) ? wonScoreLine(session.players, totals) + ' at Saucer Shootout' : winners.join(' & ') + ' won Saucer Shootout with ' + best,
                pointsByPosition: totals.slice()
              });
            }, { isPrimary: true });
            session.sidePanelElement.appendChild(next);
            return;
          }
          const next = createButton('Next player', showPassScreen, { isPrimary: true });
          next.setAttribute('data-mini-game-action', 'next');
          session.sidePanelElement.appendChild(next);
        }
      });
    }

    showPassScreen();
  }


  /* ======================================================================
     4e3. Rock Splitter, Pop-up Aliens, Star Bricks, Comet Dodge — pass the
     phone; everyone plays the same waves (engines from arcade-games.js,
     generated from House Rules public/arcade/)
     ====================================================================== */

  const ARCADE_SETUP = {
    rockSplitter: { id: 'rock-splitter', title: 'Rock Splitter', seconds: 45, speedTitle: 'Rock speed' },
    popUpAliens: { id: 'pop-up-aliens', title: 'Pop-up Aliens', seconds: 30, speedTitle: 'Speed' },
    starBricks: { id: 'star-bricks', title: 'Star Bricks', seconds: 60, speedTitle: 'Ball speed' },
    cometDodge: { id: 'comet-dodge', title: 'Comet Dodge', seconds: 40, speedTitle: 'Comet speed' }
  };

  function startArcadeGame(key) {
    return function startArcade(session) {
      const game = ARCADE_SETUP[key];
      if (!window.ArcadeGames || !window.ArcadeGames.ENGINES[game.id]) {
        session.buildEmptyScreen({ hasBoard: false });
        session.sidePanelElement.appendChild(session.createMessageLine(game.title + ' could not load. Reload the app and try again.'));
        return;
      }
      session.showSetupChoice({
        title: 'How many waves?',
        text: 'Everyone plays the same ' + game.seconds + '-second wave in turn, while the others watch.',
        settingName: key + 'Waves',
        choices: [{ label: '1 wave', value: 1 }, { label: '3 waves', value: 3 }],
        onChoose: function chooseWaves(waves) {
          session.showSetupChoice({
            title: game.speedTitle,
            text: 'Gentle is good for little ones.',
            settingName: key + 'Speed',
            choices: [{ label: 'Gentle', value: 'gentle' }, { label: 'Normal', value: 'normal' }, { label: 'Fast', value: 'fast' }],
            onChoose: function chooseSpeed(speed) { playArcadeGame(session, game, waves, speed); }
          });
        }
      });
    };
  }

  function playArcadeGame(session, game, totalWaves, speed) {
    const totals = session.players.map(function zero() { return 0; });
    const seed = Math.floor(Math.random() * 1000000000);
    let wave = 1, turn = 0;
    const order = function order(index) { return (session.startingPosition() + index) % session.players.length; };

    function showPassScreen() {
      const position = order(turn);
      const player = session.players[position];
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createTurnBanner(player, 'Pass to ' + player.name));
      session.sidePanelElement.appendChild(session.createMessageLine('Wave ' + wave + ' of ' + totalWaves));
      session.sidePanelElement.appendChild(session.createScoreChips(totals));
      const ready = createButton('I’m ' + player.name + ': start', function begin() { play(position); }, { isPrimary: true });
      ready.setAttribute('data-mini-game-action', 'ready');
      session.sidePanelElement.appendChild(ready);
    }

    function play(position) {
      session.buildEmptyScreen();
      session.sidePanelElement.appendChild(session.createTurnBanner(session.players[position]));
      window.ArcadeGames.playWave(session.boardAreaElement, game.id, {
        seed: seed, wave: wave, speed: speed,
        onDone: function waveDone(result) {
          const before = totals[position];
          totals[position] += result.total;
          session.sidePanelElement.textContent = '';
          session.sidePanelElement.appendChild(session.createTurnBanner(session.players[position], before + ' → ' + totals[position]));
          session.sidePanelElement.appendChild(session.createMessageLine(result.score + ' points' + (result.bonus ? ' · bonus +' + result.bonus : '')));
          turn += 1;
          if (turn >= session.players.length) { turn = 0; wave += 1; }
          if (wave > totalWaves) {
            const best = Math.max.apply(null, totals);
            const winners = session.players.filter(function top(p, i) { return totals[i] === best; }).map(function nameOf(p) { return p.name; });
            const next = createButton('See who won', function finish() {
              session.buildEmptyScreen({ hasBoard: false });
              session.showFinishedResult({
                headline: wonScoreLine(session.players, totals) || winners.join(' & ') + (winners.length > 1 ? ' tie' : ' wins'),
                detail: game.title + ', ' + totalWaves + (totalWaves === 1 ? ' wave' : ' waves') + '.',
                summary: wonScoreLine(session.players, totals) ? wonScoreLine(session.players, totals) + ' at ' + game.title : winners.join(' & ') + ' won ' + game.title + ' with ' + best,
                pointsByPosition: totals.slice()
              });
            }, { isPrimary: true });
            session.sidePanelElement.appendChild(next);
            return;
          }
          const next = createButton('Next player', showPassScreen, { isPrimary: true });
          next.setAttribute('data-mini-game-action', 'next');
          session.sidePanelElement.appendChild(next);
        }
      });
    }

    showPassScreen();
  }

  /* ======================================================================
     4e4. Maze Hunters — up to 4 people round one tablet or phone, each
     with their own pad and Fire button (engine from maze-hunters.js,
     generated from House Rules public/arena/)
     ====================================================================== */

  function startMazeHunters(session) {
    if (!window.MazeHunters) {
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createMessageLine('Maze Hunters could not load. Reload the app and try again.'));
      return;
    }
    const people = session.players.length;
    session.showSetupChoice({
      title: 'Which game?',
      text: people === 1 ? 'You drive against two computer tanks, or hunt hunter tanks through 12 levels.' : 'Everyone sits round this screen with their own pad and Fire button.',
      settingName: 'mazeHuntersMode',
      choices: [{ label: 'Battle', value: 'battle' }, { label: 'Hunt together', value: 'hunt' }],
      onChoose: function chooseMode(mode) {
        const speed = function askSpeed(target) {
          session.showSetupChoice({
            title: 'Speed',
            text: 'Gentle is good for little ones.',
            settingName: 'mazeHuntersSpeed',
            choices: [{ label: 'Gentle', value: 'gentle' }, { label: 'Normal', value: 'normal' }, { label: 'Fast', value: 'fast' }],
            onChoose: function chooseSpeed(value) { playMazeHunters(session, mode, target, value); }
          });
        };
        if (mode === 'hunt') { speed(10); return; }
        session.showSetupChoice({
          title: 'Win at',
          text: '+1 for every tank you hit, +2 for being the last one rolling.',
          settingName: 'mazeHuntersTarget',
          choices: [{ label: '5 points', value: 5 }, { label: '10 points', value: 10 }, { label: '15 points', value: 15 }],
          onChoose: speed
        });
      }
    });
  }

  function playMazeHunters(session, mode, target, speed) {
    session.buildEmptyScreen();
    session.sidePanelElement.appendChild(session.createMessageLine(session.players.length > 1
      ? 'Push your pad toward where you want to go. Fire bounces off the walls.'
      : 'Push the pad toward where you want to go. On a keyboard: WASD to drive, Space to fire.'));
    window.MazeHunters.play(session.boardAreaElement, {
      names: session.players.map(function nameOf(p) { return p.name; }),
      mode: mode, target: target, speed: speed,
      onDone: function finished(result) {
        session.buildEmptyScreen({ hasBoard: false });
        const best = Math.max.apply(null, result.points);
        const winners = result.winners.length ? result.winners.map(function nameAt(i) { return session.players[i].name; }) : [];
        const detail = mode === 'hunt' ? 'Hunt: reached level ' + result.level + ' of 12.' : 'Battle to ' + target + ' points.';
        // A Hunt that ran out of tries is not a win: say how far the team got.
        const huntLost = mode === 'hunt' && !(result.tries > 0);
        session.showFinishedResult({
          headline: huntLost ? 'Out of tries on level ' + result.level : winners.length ? winners.join(' & ') + (winners.length > 1 ? ' tie' : ' wins') : 'A computer tank won',
          detail: detail,
          summary: huntLost ? 'Maze Hunters hunt ended on level ' + result.level + (winners.length ? '. Most points: ' + winners.join(' & ') + ' with ' + best : '')
            : (winners.length ? winners.join(' & ') + ' won Maze Hunters with ' + best : 'Maze Hunters: a computer tank won') + (mode === 'hunt' ? ', level ' + result.level : ''),
          pointsByPosition: result.points.slice()
        });
      }
    });
  }

  /* ======================================================================
     4e5. Zombie Escape, Gem Heist, Yeti Tag, Flag Raid — the maze chase
     games, up to 4 people round one screen with computer players filling
     in (engine from maze-chase.js, generated from House Rules public/arena/)
     ====================================================================== */

  const CHASE_INFO = {
    zombieEscape: { id: 'zombie-escape', title: 'Zombie Escape', button: 'Blast', unit: 'points', tip: 'Find the key, grab a blaster, get to the gate.' },
    gemHeist: { id: 'gem-heist', title: 'Gem Heist', button: 'Decoy', unit: 'gems', tip: 'Stay out of the yellow light. Bring gems back to the van.' },
    yetiTag: { id: 'yeti-tag', title: 'Yeti Tag', button: 'Dash', unit: 'points', tip: 'Run from the Yeti and thaw your friends. Everyone takes a turn as the Yeti.' },
    flagRaid: { id: 'flag-raid', title: 'Flag Raid', button: 'Dash', unit: 'points', tip: 'Grab their flag and bring it home. Players 1 and 3 are Blue, 2 and 4 are Gold.' }
  };
  /* ACTION-GAMES:START (generated by house-rules scripts/scorekeeper-chase/action-entries.mjs; edit there) */
  Object.assign(CHASE_INFO, {
    crownKeeper: { id: "crown-keeper", title: "Crown Keeper", button: "Dash", unit: 'points', tip: "Grab the crown and keep it.", rounds: [1,3,5], team: false },
    hotSprout: { id: "hot-sprout", title: "Hot Sprout", button: "Dash", unit: 'points', tip: "Pass the sprout before it blooms.", rounds: [1,3,5], team: false },
    paintParade: { id: "paint-parade", title: "Paint Parade", button: "Dash", unit: 'points', tip: "Cover the most floor with your color.", rounds: [1,3,5], team: true },
    bumperBlobs: { id: "bumper-blobs", title: "Bumper Blobs", button: "Bump", unit: 'points', tip: "Bump the others off the ice. Stay dry.", rounds: [1,3,5], team: false },
    seedPoppers: { id: "seed-poppers", title: "Seed Poppers", button: "Plant", unit: 'points', tip: "Plant a seed near someone, then get clear.", rounds: [1,3,5], team: false },
    blobChase: { id: "blob-chase", title: "Blob Chase", button: "Dash", unit: 'points', tip: "Run from the blobs. Caught? Join the chase.", rounds: [3,5,8], team: false },
    tailTuggers: { id: "tail-tuggers", title: "Tail Tuggers", button: "Dash", unit: 'points', tip: "Tug tails from behind. Guard your own.", rounds: [1,3,5], team: false },
    munchMeadow: { id: "munch-meadow", title: "Munch Meadow", button: "Dash", unit: 'points', tip: "Eat berries, grow, and bump the smaller critters.", rounds: [1,3,5], team: false },
    pelletPatrol: { id: "pellet-patrol", title: "Pellet Patrol", button: "Dash", unit: 'points', tip: "Munch dots on your turn. Tag munchers on patrol.", rounds: [2,4,6], team: true },
    snowballShowdown: { id: "snowball-showdown", title: "Snowball Showdown", button: "Throw", unit: 'points', tip: "Hit the other team with snowballs. Thaw your teammates.", rounds: [1,3,5], team: true },
    puckPals: { id: "puck-pals", title: "Puck Pals", button: "Dash", unit: 'points', tip: "Knock the puck into the other goal.", rounds: [3,5,8], words: ["goal","goals"], team: true },
    sheepShuffle: { id: "sheep-shuffle", title: "Sheep Shuffle", button: "Bark", unit: 'points', tip: "Walk the sheep into your pen.", rounds: [1,3,5], team: true },
    hopAcross: { id: "hop-across", title: "Hop Across", button: "Dash", unit: 'points', tip: "Cross the lanes and bring a star home.", rounds: [1,3,5], team: false },
    puddleKarts: { id: "puddle-karts", title: "Puddle Karts", button: "Boost", unit: 'points', tip: "Race three laps round the pond.", rounds: [1,3,5], team: false },
    slideStones: { id: "slide-stones", title: "Slide Stones", button: "Slide", unit: 'points', tip: "Slide your stones into the rings.", rounds: [2,3,5], words: ["end","ends"], team: true },
    statueSprint: { id: "statue-sprint", title: "Statue Sprint", button: "Dash", unit: 'points', tip: "Run on green. Freeze on red.", rounds: [1,3,5], team: false },
    glowTrails: { id: "glow-trails", title: "Glow Trails", button: "Dash", unit: 'points', tip: "Stay off the other trails.", rounds: [1,3,5], team: false },
    parcelPanic: { id: "parcel-panic", title: "Parcel Panic", button: "Dash", unit: 'points', tip: "Carry parcels to the chute of the same color.", rounds: [1,3,5], team: false },
    fortFriends: { id: "fort-friends", title: "Fort Friends", button: "Build", unit: 'points', tip: "Keep the gremlins out of the fort.", rounds: [1,3,5], team: false },
    shapeShifters: { id: "shape-shifters", title: "Shape Shifters", button: "Shift", unit: 'points', tip: "Hiders: Shift and hold still. Finder: Poke what looks wrong.", rounds: [1,3,5], team: false },
    splashCannons: { id: "splash-cannons", title: "Splash Cannons", button: "Lob", unit: 'points', tip: "Soak the tanks on the other bank.", rounds: [1,3,5], team: true },
    cometScuffle: { id: "comet-scuffle", title: "Comet Scuffle", button: "Pop", unit: 'points', tip: "Pop ships and scoop their stardust.", rounds: [1,3,5], team: false },
    rubberBallRuckus: { id: "rubber-ball-ruckus", title: "Rubber Ball Ruckus", button: "Catch", unit: 'points', tip: "Throw, duck and catch.", rounds: [1,3,5], team: true },
    fizzFight: { id: "fizz-fight", title: "Fizz Fight", button: "Squirt", unit: 'points', tip: "Soak your friends and grab their caps.", rounds: [1,3,5], team: false },
    treadTurf: { id: "tread-turf", title: "Tread Turf", button: "Fire", unit: 'points', tip: "Park on a pad to make it yours.", rounds: [1,3,5], team: true },
    corkCarnival: { id: "cork-carnival", title: "Cork Carnival", button: "Pop", unit: 'points', tip: "Pop the tin ducks. Mind the skunks.", rounds: [1,3,5], team: false },
    castleClobber: { id: "castle-clobber", title: "Castle Clobber", button: "Dash", unit: 'points', tip: "Fling pumpkins at their wall, or patch up yours.", rounds: [1,3,5], team: true },
    custardKarts: { id: "custard-karts", title: "Custard Karts", button: "No item", unit: 'points', tip: "Grab a pie box and splat a friend.", rounds: [1,3,5], team: false },
    tugBlasters: { id: "tug-blasters", title: "Tug Blasters", button: "Blast", unit: 'points', tip: "Blast the ball over their line.", rounds: [1,3,5], team: true },
    cookieConvoy: { id: "cookie-convoy", title: "Cookie Convoy", button: "Cork", unit: 'points', tip: "Stay near the truck and keep the raccoons off.", rounds: [1,3,5], team: false },
    crystalScoopers: { id: "crystal-scoopers", title: "Crystal Scoopers", button: "Zap", unit: 'points', tip: "Crack rocks and fly the crystals home.", rounds: [1,3,5], team: false },
    beamBuddies: { id: "beam-buddies", title: "Beam Buddies", button: "Beam", unit: 'points', tip: "Tow the astronauts home to the station.", rounds: [1,3,5], team: false },
    dustBunnyBlitz: { id: "dust-bunny-blitz", title: "Dust Bunny Blitz", button: "Whirl", unit: 'points', tip: "Sweep up the dust bunnies together.", rounds: [1,3,5], team: false },
    sleepwalkerSiege: { id: "sleepwalker-siege", title: "Sleepwalker Siege", button: "Pillow", unit: 'points', tip: "Bop the sleepwalkers with pillows. Guard the marshmallows.", rounds: [1,3,5], team: false, crew: true },
    congaRescue: { id: "conga-rescue", title: "Conga Rescue", button: "Light", unit: 'points', tip: "Lead the lost campers to the bus.", rounds: [1,3,5], team: false },
    cureCrew: { id: "cure-crew", title: "Cure Crew", button: "Spray", unit: 'points', tip: "Spray the grumps with bubbles.", rounds: [1,3,5], team: false },
    lanternLine: { id: "lantern-line", title: "Lantern Line", button: "Dash", unit: 'points', tip: "Light the lanterns. Guard the pumpkins.", rounds: [1,3,5], team: false, crew: true },
    tickleTitan: { id: "tickle-titan", title: "Tickle Titan", button: "Dash", unit: 'points', tip: "Tickle the giant's toes. Keep off the red paint.", rounds: [1,3,5], team: false, crew: true },
    clankerKing: { id: "clanker-king", title: "Clanker King", button: "Fire", unit: 'points', tip: "Shoot the key on its back. Keep off the red paint.", rounds: [1,3,5], team: false, crew: true },
    theBigBlorp: { id: "the-big-blorp", title: "The Big Blorp", button: "Wash", unit: 'points', tip: "Wash the glowing spots. Keep off the purple paint.", rounds: [1,3,5], team: false, crew: true },
  });
  /* ACTION-GAMES:END */
  function startMazeChase(key) {
    return function startChase(session) {
      const info = CHASE_INFO[key];
      if (!window.MazeChase) {
        session.buildEmptyScreen({ hasBoard: false });
        session.sidePanelElement.appendChild(session.createMessageLine(info.title + ' could not load. Reload the app and try again.'));
        return;
      }
      const flag = key === 'flagRaid', yeti = key === 'yetiTag';
      session.showSetupChoice({
        title: flag ? 'Win at' : 'How many rounds?',
        text: flag ? 'The first team to bring this many flags home wins.' : (yeti ? 'The Yeti moves to the next player every round.' : info.crew ? 'Work together: win at least half the rounds and you all win.' : 'Most ' + info.unit + ' after the last round wins.'),
        settingName: key + 'Rounds',
        choices: flag ? [{ label: '1 capture', value: 1 }, { label: '3 captures', value: 3 }, { label: '5 captures', value: 5 }]
          : yeti ? [{ label: '3 rounds', value: 3 }, { label: '5 rounds', value: 5 }, { label: '8 rounds', value: 8 }]
          : info.rounds ? info.rounds.map(function roundChoice(n) { const words = info.words || ['round', 'rounds']; return { label: n + ' ' + (n === 1 ? words[0] : words[1]), value: n }; })
          : [{ label: '1 round', value: 1 }, { label: '3 rounds', value: 3 }, { label: '5 rounds', value: 5 }],
        onChoose: function chooseRounds(rounds) {
          session.showSetupChoice({
            title: 'Speed',
            text: 'Gentle is good for little ones.',
            settingName: key + 'Speed',
            choices: [{ label: 'Gentle', value: 'gentle' }, { label: 'Normal', value: 'normal' }, { label: 'Fast', value: 'fast' }],
            onChoose: function chooseSpeed(speed) {
              /* Games whose button can press itself (House Rules' Auto switch, for the youngest): one more choice, for everyone at the screen. */
              if (!info.auto) { playMazeChase(session, key, rounds, speed, false); return; }
              session.showSetupChoice({
                title: info.button + ' button',
                text: 'Auto presses it by itself whenever it is ready. Good for little ones.',
                settingName: key + 'Auto',
                choices: [{ label: 'Press it yourself', value: 'press' }, { label: 'Auto', value: 'auto' }],
                onChoose: function chooseAuto(choice) { playMazeChase(session, key, rounds, speed, choice === 'auto'); }
              });
            }
          });
        }
      });
    };
  }

  function playMazeChase(session, key, rounds, speed, auto) {
    const info = CHASE_INFO[key];
    session.buildEmptyScreen();
    session.sidePanelElement.appendChild(session.createMessageLine(info.tip + (session.players.length > 1
      ? ' Push your pad toward where you want to go.'
      : ' On a keyboard: WASD to move, Space for ' + info.button + '.') +
      (info.hold ? ' Hold ' + info.button + ' to charge it, then let go.' : '')));
    window.MazeChase.play(session.boardAreaElement, {
      game: info.id,
      names: session.players.map(function nameOf(p) { return p.name; }),
      rounds: rounds, speed: speed, auto: auto === true,
      onDone: function finished(result) {
        session.buildEmptyScreen({ hasBoard: false });
        const best = Math.max.apply(null, result.points);
        const winners = result.winners.map(function nameAt(i) { return session.players[i].name; });
        const detail = (key === 'flagRaid' || info.team) && result.teams ? 'Blue ' + result.teams[0] + ' – ' + result.teams[1] + ' Gold.' : rounds + (rounds === 1 ? ' round.' : ' rounds.');
        /* A team game: several winners with an uneven team score are one team that won together, not a tie. */
        const teamWon = (key === 'flagRaid' || info.team) && result.teams && result.teams[0] !== result.teams[1];
        /* A co-op game (the same rule as House Rules' crewFinish): a crew that won at least half its rounds wins together. */
        const crew = result.crew;
        const crewWon = !!crew && crew[0] > 0 && crew[0] * 2 >= crew[1] && winners.length > 0;
        const crewDetail = crew ? 'The crew won ' + crew[0] + ' of ' + crew[1] + (crew[1] === 1 ? ' round' : ' rounds') + (crew[2] ? ' with ' + crew[2] + (crew[2] === 1 ? ' star.' : ' stars.') : '.') : '';
        session.showFinishedResult({
          headline: crew ? (crewWon ? 'You all win!' : 'So close!') : winners.length ? winners.join(' & ') + (winners.length > 1 ? (teamWon ? ' win' : ' tie') : ' wins') : 'A computer player won',
          detail: crew ? crewDetail : detail,
          summary: crew ? info.title + ': ' + crewDetail : winners.length ? winners.join(' & ') + ' won ' + info.title + ' with ' + best + ' ' + info.unit : info.title + ': a computer player won',
          pointsByPosition: result.points.slice()
        });
      }
    });
  }

  /* ======================================================================
     4f. Word games shared by Hangman and Letter Lock (kept the same as
     House Rules: server/games/words/index.js there holds the same lists)
     ====================================================================== */

  /* Hangman: the app picks from these and shows the group as a clue. */
  const HANGMAN_WORDS = {
    Animals: ['alligator', 'badger', 'beaver', 'butterfly', 'camel', 'cheetah', 'chicken', 'dolphin', 'donkey', 'eagle', 'elephant', 'flamingo', 'giraffe', 'gorilla', 'hamster', 'hedgehog', 'hippo', 'jellyfish', 'kangaroo', 'koala', 'leopard', 'lobster', 'monkey', 'octopus', 'ostrich', 'otter', 'panda', 'parrot', 'peacock', 'penguin', 'pelican', 'rabbit', 'raccoon', 'reindeer', 'rhino', 'squirrel', 'starfish', 'tiger', 'turtle', 'walrus', 'whale', 'zebra'],
    Food: ['apple', 'avocado', 'bagel', 'banana', 'biscuit', 'blueberry', 'broccoli', 'burrito', 'carrot', 'cereal', 'cheese', 'cherry', 'coconut', 'cookie', 'cupcake', 'doughnut', 'dumpling', 'lemonade', 'lettuce', 'mango', 'meatball', 'muffin', 'noodles', 'omelet', 'pancake', 'pasta', 'peanut', 'pickle', 'pineapple', 'pizza', 'popcorn', 'potato', 'pretzel', 'pumpkin', 'raspberry', 'sandwich', 'spaghetti', 'strawberry', 'taco', 'tomato', 'waffle', 'watermelon'],
    'Around the house': ['bathtub', 'blanket', 'bookshelf', 'broom', 'bucket', 'candle', 'carpet', 'ceiling', 'chair', 'clock', 'cupboard', 'curtain', 'doorbell', 'drawer', 'faucet', 'fridge', 'garage', 'hallway', 'kettle', 'kitchen', 'ladder', 'lamp', 'mailbox', 'mirror', 'pillow', 'plate', 'sofa', 'spoon', 'staircase', 'table', 'teapot', 'toaster', 'toothbrush', 'towel', 'umbrella', 'window'],
    Outdoors: ['acorn', 'beach', 'campfire', 'canyon', 'cloud', 'desert', 'forest', 'garden', 'glacier', 'hill', 'island', 'jungle', 'lake', 'meadow', 'mountain', 'mushroom', 'ocean', 'pebble', 'puddle', 'rainbow', 'river', 'sandcastle', 'seashell', 'snowflake', 'snowman', 'sunflower', 'sunshine', 'thunder', 'tornado', 'treehouse', 'valley', 'volcano', 'waterfall'],
    'Sports and games': ['baseball', 'basketball', 'bowling', 'checkers', 'chess', 'dominoes', 'football', 'frisbee', 'golf', 'gymnastics', 'hockey', 'hopscotch', 'jigsaw', 'karate', 'kite', 'marbles', 'puzzle', 'skateboard', 'soccer', 'surfing', 'swimming', 'tennis', 'trampoline', 'volleyball', 'yoyo'],
    'Getting around': ['airplane', 'ambulance', 'bicycle', 'bulldozer', 'canoe', 'firetruck', 'helicopter', 'kayak', 'motorcycle', 'rocket', 'sailboat', 'scooter', 'submarine', 'subway', 'tractor', 'train', 'truck', 'tugboat', 'wagon'],
    Jobs: ['artist', 'astronaut', 'baker', 'builder', 'chef', 'dentist', 'doctor', 'farmer', 'firefighter', 'gardener', 'librarian', 'mechanic', 'musician', 'nurse', 'pilot', 'plumber', 'scientist', 'teacher', 'vet', 'zookeeper']
  };

  /* Hangman Silly (House Rules has it as its own game): potty humor and funny words for all ages.
     Some are two words; the space shows as a gap. Same list as House Rules server/games/words/unhinged.js.
     (Hangman Unhinged, the 18+ list, stays in House Rules only: the scorekeeper has no ages.) */
  const HANGMAN_SILLY_WORDS = {
    'Gross stuff': ['booger', 'snot', 'slime', 'ear wax', 'toe jam', 'drool', 'barf', 'scab', 'belly lint', 'morning breath', 'dog breath', 'spit bubble'],
    'Potty talk': ['poop', 'poopy', 'toot', 'fart', 'tinkle', 'potty', 'toilet', 'pee break', 'diaper', 'plunger', 'number two', 'stinky'],
    'Undies and bums': ['underpants', 'undies', 'wedgie', 'butt', 'bum', 'bottom', 'tushy', 'butt cheeks', 'saggy diaper', 'bloomers'],
    'Silly noises': ['burp', 'hiccup', 'sneeze', 'whoopee cushion', 'raspberry', 'oink', 'honk', 'kaboom', 'splat', 'squelch', 'gurgle'],
    'Stinky stuff': ['stinky feet', 'armpit', 'stink bomb', 'smelly socks', 'skunk', 'garbage', 'rotten egg', 'stinky cheese', 'onion breath', 'gym socks'],
    'Funny words': ['pickle', 'noodle', 'wiggle', 'gobbledygook', 'kerfuffle', 'bamboozle', 'hullabaloo', 'snorkel', 'waddle', 'doodle', 'nincompoop', 'fuzzy pickle', 'bubble butt', 'snickerdoodle'],
  };

  /* Letter Lock: the secret word is always one of these. */
  const LETTER_LOCK_ANSWERS = 'about above actor acorn adult after again agree alarm album alert alien alive allow alone along amber angle apple apron arena argue arrow aside atlas audio award awake badge bagel baker basic basil beach beard beast begin being bench berry birch birth black blade blank blast blaze blend block bloom board boast bonus boost booth bored bound brain brake brave bread break brick bride brief bring broad brook broom brown brush build bunch bunny burst cabin cable camel candy canoe cargo carry catch cause cedar chain chair chalk charm chart chase cheap check cheer chess chest chick chief child chili chips choir chord chunk civic claim clamp clash class clean clear clerk click cliff climb clock close cloth cloud clown coach coast cobra cocoa color comet comic coral couch count court cover crane crash crate crawl crayon cream creek crisp cross crowd crown crumb crust cubic curly cycle daily dairy daisy dance delay depth diary dingo diner dizzy dodge dough draft drain drama drawn dream dress dried drift drill drink drive drums eager eagle early earth easel eight elbow elder empty enjoy enter entry equal error event every exact extra fable faint fairy faith false fancy feast fence ferry fetch fever field fifth fifty final first flags flame flash fleet flint float flock flood floor flour flute focus foggy force forest forty found frame fresh fries front frost fruit fudge funny gecko geese ghost giant gizmo glass globe glove going goose grace grade grain grand grape graph grass great green greet grill grind group grove grown guard guess guest guide habit happy harps heart heavy hedge hello heron hippo hobby honey horse hotel house human humor hurry igloo image inlet input irony issue ivory jeans jelly jewel joint jolly juice jumbo kayak kebab ketch kitty knock koala label lance large laser later laugh layer learn lemon level light lilac limit liner lions llama local lodge logic lucky lunch lyric magic major mango maple march match mayor medal melon merry metal meter might mince minor minty mixer model money month moose motor mount mouse mouth movie muddy mural music nacho naval nerve never night ninja noble noise north notch novel nurse nutty ocean offer often olive onion opera orbit order otter outer owner oxide paddy paint panda panel paper parade party pasta patch peace peach pearl pedal penny perch petal phone photo piano piece pilot pinch pitch pizza place plain plane plant plate plaza plush point polar polka porch pouch power press price pride prize proud prune puppy purse quack queen quest quick quiet quilt quota radar radio rainy raise rally ranch range rapid raven reach ready relax relay remix rhyme rider ridge right rinse river roast robin robot rocky rodeo roost round route royal rugby ruler rusty saint salad salsa sandy sauce scale scarf scene scone scoop scout scrub seven shade shake shape share shark sharp sheep shelf shell shine shiny shirt shore short shout shrub sight silly since skate sketch skill skirt skunk slate sleep slice slide slope smart smile smoke snack snail snake sneak snowy solar solid solve sound south space spare spark speak speed spell spend spice spike spine spoon sport spray squad stack staff stage stair stamp stand stars start state steam steel stick still stone stool storm story stove straw strip study stuff sugar sunny super swamp sweep sweet swift swing sword syrup table taste teach teeth thank theme there thick thing think third thumb tiger toast today token topaz torch total touch tough tower track trade trail train treat trend trial tribe trick truck truly trunk trust truth tulip tuner twirl uncle under unity until upper usual vapor vault video vinyl viola visit vivid vocal voice wagon waist watch water whale wheat wheel where while whirl white whole wince windy witty woman world worry worth would woven wrist write yacht yearn yield young youth zebra zesty'.split(' ').filter(function fiveLetters(word) { return /^[a-z]{5}$/.test(word); });

  /* Never allowed as a word someone types. Roots are blocked anywhere in a word. */
  const BLOCKED_ROOTS = ['fuck', 'shit', 'cunt', 'bitch', 'nigg', 'fagg', 'whore', 'slut', 'pussy', 'porn', 'dildo', 'jizz', 'bastard', 'cocaine', 'molest', 'retard', 'wanker', 'rapist', 'pedophil', 'paedophil'];
  const BLOCKED_WORDS = ['cock', 'cocks', 'dick', 'dicks', 'penis', 'penises', 'vagina', 'vaginas', 'vaginal', 'boob', 'booby', 'boobies', 'rape', 'raped', 'rapes', 'raping', 'nazi', 'nazis', 'wank', 'wanks', 'twat', 'twats', 'horny', 'sexy', 'semen', 'anal', 'anus', 'tits', 'titty', 'kike', 'kikes', 'spic', 'spics', 'chink', 'chinks', 'pedo', 'pedos', 'heroin', 'suicide', 'suicides', 'ass', 'arse', 'asses', 'butt', 'crap', 'damn', 'darn', 'fag', 'fags', 'hell', 'piss', 'poop', 'prick', 'sex', 'sexes', 'tit', 'kill', 'kills', 'killer', 'drunk', 'drugs', 'booze', 'weed', 'bong', 'meth', 'gun', 'guns', 'bomb', 'bombs', 'dead', 'death', 'die', 'dies', 'died', 'blood', 'bloody', 'gore', 'gory', 'corpse', 'murder', 'naked', 'nude', 'nudes', 'bra', 'bras', 'thong', 'balls', 'crack', 'pimp', 'hooker', 'stoned', 'drug', 'wench', 'skank', 'hussy', 'turd', 'turds', 'scum', 'idiot', 'moron', 'dumb', 'stupid', 'hate', 'hates', 'ugly', 'fatso', 'loser', 'jerk', 'sucks', 'bimbo', 'boobs', 'busty', 'erect', 'orgy', 'lust', 'kinky', 'satan', 'demon', 'beer', 'wine', 'vodka', 'gin', 'rum', 'liquor', 'whisky', 'whiskey', 'knife', 'knives', 'stab', 'shoot', 'shot', 'slave', 'slaves', 'hang', 'hanged', 'noose'];

  function isKidSafeWord(word) {
    const lower = String(word).toLowerCase();
    if (BLOCKED_WORDS.indexOf(lower) >= 0) {
      return false;
    }
    return !BLOCKED_ROOTS.some(function containsRoot(root) { return lower.indexOf(root) >= 0; });
  }

  /* The Wordnik list the app already uses for "Check a word". If it can't be
     downloaded (offline the first time), any letters are accepted. */
  let wordListPromise = null;
  function loadWordList() {
    if (!wordListPromise) {
      wordListPromise = fetch('dictionary/word-list.txt')
        .then(function readText(response) { if (!response.ok) { throw new Error('word list ' + response.status); } return response.text(); })
        .then(function toSet(text) { return new Set(text.split('\n').map(function trim(line) { return line.trim(); })); })
        .catch(function noList() { wordListPromise = null; return null; });
    }
    return wordListPromise;
  }

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  const KEYBOARD_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

  /**
   * An on-screen keyboard. keyState(letter) returns '', 'hit', 'miss',
   * 'right', 'elsewhere' or 'not'; canTap(letter) says whether it works.
   * withEnter adds Enter and ⌫ to the last row.
   */
  function createKeyboard(keyState, canTap, onKey, withEnter) {
    const keyboard = createElement('div', { className: 'mini-game-keyboard' });
    KEYBOARD_ROWS.forEach(function addRow(letters, rowIndex) {
      const row = createElement('div', { className: 'mini-game-keyboard-row' });
      function addKey(label, value, extraClass) {
        const state = value.length === 1 ? keyState(value) : '';
        const key = createElement('button', {
          className: 'mini-game-key' + (extraClass ? ' ' + extraClass : '') + (state ? ' mini-game-key-' + state : ''),
          text: label,
          attributes: { type: 'button', 'data-key': value, 'aria-label': value === 'Back' ? 'Delete' : label }
        });
        if (canTap(value)) {
          key.addEventListener('click', function pressKey() { onKey(value); });
        } else {
          key.disabled = true;
        }
        row.appendChild(key);
      }
      if (withEnter && rowIndex === 2) { addKey('Enter', 'Enter', 'mini-game-key-wide'); }
      letters.split('').forEach(function addLetter(letter) { addKey(letter, letter); });
      if (withEnter && rowIndex === 2) { addKey('⌫', 'Back', 'mini-game-key-wide'); }
      keyboard.appendChild(row);
    });
    return keyboard;
  }

  /* ======================================================================
     4g. Hangman — 2 to 6 players, everyone guesses the same word
     ====================================================================== */

  const HANGMAN_SOLVE_BONUS = 3;
  const HANGMAN_STUMP_POINTS = 3;

  /* A bunch of balloons instead of a gallows (kid-safe, same as House Rules):
     one balloon per wrong letter allowed; a wrong letter pops one, outer ones first.
     The balloon that just popped bursts (off under Reduce motion). */
  const BALLOON_AT = [[50, 22], [32, 30], [68, 30], [41, 44], [59, 44], [22, 48], [78, 48], [50, 58], [31, 62], [69, 62]];
  const BALLOON_INK = ['#e5484d', '#f2cf6b', '#4cc38a', '#5b9bf0', '#c86bd6', '#ff9a52', '#e5484d', '#5b9bf0', '#4cc38a', '#f2cf6b'];

  function drawHangmanFigure(misses, lives, justPopped) {
    const total = Math.min(lives, BALLOON_AT.length);
    const popped = Math.min(total, misses);
    const svg = createSvgElement('svg', { viewBox: '0 0 100 120', class: 'mini-game-hangman-figure balloons', role: 'img', 'aria-label': (total - popped) + ' of ' + total + ' balloons left' });
    BALLOON_AT.slice(0, total).forEach(function addBalloon(spot, index) {
      const x = spot[0];
      const y = spot[1];
      if (index >= total - popped) {
        const isNew = justPopped && index === total - popped;
        svg.appendChild(createSvgElement('circle', { cx: x, cy: y, r: 9, class: 'balloon-gone' }));
        if (isNew) {
          const burst = createSvgElement('g', { class: 'balloon-burst', style: 'transform-origin:' + x + 'px ' + y + 'px' });
          burst.appendChild(createSvgElement('ellipse', { cx: x, cy: y, rx: 9, ry: 11, fill: BALLOON_INK[index] }));
          svg.appendChild(burst);
        }
        return;
      }
      const balloon = createSvgElement('g', { class: 'balloon', style: 'animation-delay:' + (index * -0.37) + 's;transform-origin:50px 104px' });
      balloon.appendChild(createSvgElement('path', { d: 'M' + x + ' ' + (y + 10) + 'L50 104', class: 'balloon-string' }));
      balloon.appendChild(createSvgElement('ellipse', { cx: x, cy: y, rx: 9, ry: 11, fill: BALLOON_INK[index] }));
      balloon.appendChild(createSvgElement('path', { d: 'M' + (x - 2) + ' ' + (y + 10) + 'h4l-2 3z', fill: BALLOON_INK[index] }));
      balloon.appendChild(createSvgElement('ellipse', { cx: x - 3, cy: y - 4, rx: 2.2, ry: 3.2, fill: 'rgba(255,255,255,.55)' }));
      svg.appendChild(balloon);
    });
    svg.appendChild(createSvgElement('path', { d: 'M46 104h8l-2 12h-4z', fill: '#b07a4f' }));
    return svg;
  }

  function startHangman(session) {
    session.showSetupChoice({
      title: 'Which words?',
      text: 'The app picks a word and shows a clue. Silly words are potty humor, like BOOGER and STINKY FEET. Or take turns: the picker sits out and scores 3 if nobody gets their word.',
      settingName: 'hangmanWords',
      choices: [{ label: 'The app (with a clue)', value: 'app' }, { label: '💩 Silly words', value: 'silly' }, { label: 'Players take turns picking', value: 'players' }],
      onChoose: function chooseWords(wordsMode) {
        session.showSetupChoice({
          title: 'Balloons',
          text: 'Each wrong letter pops a balloon. 10 balloons is easier for little ones.',
          settingName: 'hangmanLives',
          choices: [{ label: '🎈 6', value: 6 }, { label: '🎈 10 (easier)', value: 10 }],
          onChoose: function chooseLives(lives) { playHangman(session, wordsMode, lives); }
        });
      }
    });
  }

  /**
   * One word per player. Guessers take turns: a right letter scores 1 for
   * each copy and goes again (two right in a row, then the turn passes, as in
   * House Rules); a wrong one pops a balloon and passes.
   */
  function playHangman(session, wordsMode, lives) {
    const count = session.players.length;
    const scores = session.players.map(function zero() { return 0; });
    const used = [];
    const state = { wordNumber: 0, word: '', clue: '', setter: null, guessed: [], misses: 0, current: 0, lastLine: '', streak: 0, justPopped: false };

    function startWord() {
      state.wordNumber += 1;
      state.guessed = [];
      state.misses = 0;
      state.lastLine = '';
      state.streak = 0;
      state.justPopped = false;
      if (wordsMode === 'players') {
        state.setter = (session.startingPosition() + state.wordNumber - 1) % count;
        state.current = (state.setter + 1) % count;
        showPickScreen();
      } else {
        state.setter = null;
        state.current = (session.startingPosition() + state.wordNumber - 1) % count;
        const pick = appWord();
        state.word = pick.word;
        state.clue = pick.clue;
        render();
      }
    }

    function appWord() {
      const all = [];
      const lists = wordsMode === 'silly' ? HANGMAN_SILLY_WORDS : HANGMAN_WORDS;
      Object.keys(lists).forEach(function addGroup(clue) {
        lists[clue].forEach(function addWord(word) { if (used.indexOf(word) < 0) { all.push({ word: word, clue: clue }); } });
      });
      const pick = pickRandom(all);
      used.push(pick.word);
      return pick;
    }

    /* The picker types a word where nobody else can see it. */
    function showPickScreen() {
      const picker = session.players[state.setter];
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createTurnBanner(picker, 'Pass to ' + picker.name));
      session.sidePanelElement.appendChild(session.createScoreChips(scores));
      const card = createElement('section', { className: 'mini-game-setup-card' });
      card.appendChild(createElement('p', { className: 'mini-game-setup-text', text: '🤫 Everyone else, look away. ' + picker.name + ', pick a secret word for the others to guess. You sit this word out. If nobody gets it, you score ' + HANGMAN_STUMP_POINTS + '. A real word, 3 to 12 letters (no names).' }));
      const input = createElement('input', { className: 'mini-game-word-input', attributes: { type: 'text', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', maxlength: 12, 'aria-label': 'Your secret word' } });
      input.type = 'password';
      card.appendChild(input);
      const message = session.createMessageLine('');
      card.appendChild(message);
      const group = createElement('div', { className: 'mini-game-button-group' });
      const useButton = createButton('🔒 Lock it in', function useWord() {
        const word = String(input.value || '').toLowerCase().replace(/[^a-z]/g, '');
        if (!word) { message.textContent = 'Type your secret word first, or tap Pick one for me.'; return; }
        if (word.length < 3 || word.length > 12) { message.textContent = 'Your word needs 3 to 12 letters. ' + word.toUpperCase() + ' has ' + word.length + '.'; return; }
        if (!isKidSafeWord(word)) { message.textContent = 'That word isn’t allowed here. Pick a different one.'; return; }
        loadWordList().then(function checkWord(words) {
          if (words && !words.has(word)) { message.textContent = '“' + word.toUpperCase() + '” isn’t in the word list. Names and made-up words don’t count. Try another, or tap Pick one for me.'; return; }
          state.word = word;
          state.clue = '';
          render();
        });
      }, { isPrimary: true });
      useButton.setAttribute('data-mini-game-action', 'use-word');
      input.addEventListener('keydown', function enterLocks(event) { if (event.key === 'Enter') { event.preventDefault(); useButton.click(); } });
      const randomButton = createButton('Pick one for me', function randomWord() {
        const pick = appWord();
        state.word = pick.word;
        state.clue = pick.clue;
        render();
      });
      group.appendChild(useButton);
      group.appendChild(randomButton);
      card.appendChild(group);
      session.sidePanelElement.appendChild(card);
      loadWordList();
    }

    function nextGuesser() {
      let position = state.current;
      do { position = (position + 1) % count; } while (position === state.setter);
      state.current = position;
    }

    function guess(letter) {
      const lower = letter.toLowerCase();
      const guesser = session.players[state.current];
      state.guessed.push(lower);
      const hits = state.word.split('').filter(function same(ch) { return ch === lower; }).length;
      state.justPopped = false;
      if (hits) {
        scores[state.current] += hits;
        if (state.word.split('').every(function shown(ch) { return ch === ' ' || state.guessed.indexOf(ch) >= 0; })) {
          scores[state.current] += HANGMAN_SOLVE_BONUS;
          endWord(guesser.name + ' finished it (+' + HANGMAN_SOLVE_BONUS + ')');
          return;
        }
        state.streak += 1;
        const guessers = count - (state.setter !== null ? 1 : 0);
        const again = state.streak < 2 || guessers < 2;
        const found = guesser.name + ' found ' + hits + ' ' + letter + (hits === 1 ? '' : '’s') + ' (+' + hits + ')';
        if (again) {
          state.lastLine = found + ' and goes again';
        } else {
          state.streak = 0;
          nextGuesser();
          state.lastLine = found + ' and passes to ' + session.players[state.current].name;
        }
      } else {
        state.streak = 0;
        state.justPopped = true;
        state.misses += 1;
        state.lastLine = guesser.name + ' tried ' + letter + ': not in the word';
        if (state.misses >= lives) {
          if (state.setter !== null) {
            scores[state.setter] += HANGMAN_STUMP_POINTS;
            endWord('Nobody got it. ' + session.players[state.setter].name + ' stumped everyone (+' + HANGMAN_STUMP_POINTS + ')',
              session.players[state.setter].name + ' stumped everyone (+' + HANGMAN_STUMP_POINTS + ')');
          } else {
            endWord('Nobody got it.', '');
          }
          return;
        }
        nextGuesser();
      }
      render();
    }

    function wordStage(revealAll) {
      const stage = createElement('section', { className: 'mini-game-word-stage' });
      stage.appendChild(drawHangmanFigure(state.misses, lives, state.justPopped && !revealAll));
      state.justPopped = false;
      if (state.clue) { stage.appendChild(createElement('p', { className: 'mini-game-hangman-clue', text: 'Clue · ' + state.clue })); }
      const slots = createElement('div', { className: 'mini-game-hangman-slots', attributes: { 'aria-label': 'The word' } });
      state.word.split('').forEach(function addSlot(ch) {
        if (ch === ' ') { slots.appendChild(createElement('span', { className: 'mini-game-hangman-slot mini-game-hangman-gap' })); return; }
        slots.appendChild(createElement('span', { className: 'mini-game-hangman-slot', text: revealAll || state.guessed.indexOf(ch) >= 0 ? ch.toUpperCase() : '' }));
      });
      stage.appendChild(slots);
      const wrong = state.guessed.filter(function miss(ch) { return state.word.indexOf(ch) < 0; }).map(function upper(ch) { return ch.toUpperCase(); });
      stage.appendChild(createElement('p', { className: 'mini-game-message', text: (wrong.length ? 'Not in it: ' + wrong.join(' ') : 'No wrong letters yet') + ' · 🎈 ' + (lives - state.misses) + ' left' }));
      return stage;
    }

    function render() {
      const guesser = session.players[state.current];
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createTurnBanner(guesser));
      session.sidePanelElement.appendChild(session.createScoreChips(scores));
      session.sidePanelElement.appendChild(session.createMessageLine(state.lastLine || ('Word ' + state.wordNumber + ' of ' + count + (state.setter !== null ? ' · picked by ' + session.players[state.setter].name : ''))));
      const stage = wordStage(false);
      stage.appendChild(createKeyboard(function keyState(letter) {
        const lower = letter.toLowerCase();
        if (state.guessed.indexOf(lower) < 0) { return ''; }
        return state.word.indexOf(lower) >= 0 ? 'hit' : 'miss';
      }, function canTap(letter) { return state.guessed.indexOf(letter.toLowerCase()) < 0; }, guess, false));
      session.sidePanelElement.appendChild(stage);
    }

    /* lastLine: how the line reads on the game's final word. An unsolved last word just gets its reveal,
       because "Nobody got it" next to the winner reads as a contradiction (House Rules PRs 92 and 101). */
    function endWord(line, lastLine) {
      const finished = state.wordNumber >= count;
      if (finished && lastLine !== undefined) { line = lastLine; }
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createScoreChips(scores));
      session.sidePanelElement.appendChild(session.createMessageLine('The word was ' + state.word.toUpperCase() + '. ' + line));
      session.sidePanelElement.appendChild(wordStage(true));
      if (finished) {
        session.showFinishedResult({
          lead: 'The word was ' + state.word.toUpperCase() + '!' + (line ? ' ' + line : ''),
          headline: buildHighestScoreHeadline(session.players, scores),
          summary: buildScoreListSummary(session.players, scores),
          pointsByPosition: scores.slice()
        });
        return;
      }
      const next = createButton('Next word', startWord, { isPrimary: true });
      next.setAttribute('data-mini-game-action', 'next-word');
      session.sidePanelElement.appendChild(next);
    }

    startWord();
  }

  /* ======================================================================
     4h. Letter Lock — 2 to 8 players, the same five-letter word for all
     ====================================================================== */

  const LETTER_LOCK_TRIES = 6;

  /** 'r' right spot, 'e' in the word elsewhere, 'n' not in it; repeats counted honestly. */
  function markLetterLockGuess(guess, answer) {
    const marks = ['n', 'n', 'n', 'n', 'n'];
    const spare = {};
    for (let i = 0; i < 5; i += 1) {
      if (guess[i] === answer[i]) { marks[i] = 'r'; } else { spare[answer[i]] = (spare[answer[i]] || 0) + 1; }
    }
    for (let i = 0; i < 5; i += 1) {
      if (marks[i] !== 'r' && spare[guess[i]]) { marks[i] = 'e'; spare[guess[i]] -= 1; }
    }
    return marks.join('');
  }

  const LOCK_MARK_CLASS = { r: 'right', e: 'elsewhere', n: 'not' };
  const LOCK_MARK_WORDS = { r: 'right spot', e: 'in the word, wrong spot', n: 'not in the word' };

  function drawLetterLockGrid(rows, typed, small) {
    const grid = createElement('div', { className: 'mini-game-lock-grid' + (small ? ' mini-game-lock-small' : '') });
    for (let k = 0; k < LETTER_LOCK_TRIES; k += 1) {
      const row = createElement('div', { className: 'mini-game-lock-row' });
      for (let j = 0; j < 5; j += 1) {
        const done = rows[k];
        const isTyping = !done && k === rows.length && typed !== null;
        const letter = done ? done.word[j].toUpperCase() : isTyping ? (typed[j] || '') : '';
        const tile = createElement('span', {
          className: 'mini-game-lock-tile' + (done ? ' mini-game-lock-tile-' + LOCK_MARK_CLASS[done.marks[j]] : isTyping && letter ? ' mini-game-lock-tile-typed' : ''),
          text: letter
        });
        if (done) { tile.setAttribute('aria-label', letter + ', ' + LOCK_MARK_WORDS[done.marks[j]]); }
        row.appendChild(tile);
      }
      grid.appendChild(row);
    }
    return grid;
  }

  function startLetterLock(session) {
    session.showSetupChoice({
      title: 'How many words?',
      text: 'Everyone gets the same secret word. Take turns: each player plays all six tries while the others look away.',
      settingName: 'letterLockWords',
      choices: [{ label: 'One word', value: 1 }, { label: 'Three words', value: 3 }],
      onChoose: function chooseWords(words) { playLetterLock(session, words); }
    });
  }

  function playLetterLock(session, totalWords) {
    const scores = session.players.map(function zero() { return 0; });
    const used = [];
    const state = { wordNumber: 0, answer: '', boards: [], player: 0, typed: '', message: '' };

    function startWord() {
      state.wordNumber += 1;
      const fresh = LETTER_LOCK_ANSWERS.filter(function unused(word) { return used.indexOf(word) < 0; });
      state.answer = pickRandom(fresh);
      used.push(state.answer);
      state.boards = session.players.map(function empty() { return []; });
      state.player = 0;
      showPassScreen();
    }

    function order(index) { return (session.startingPosition() + state.wordNumber - 1 + index) % session.players.length; }

    function showPassScreen() {
      const player = session.players[order(state.player)];
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createTurnBanner(player, 'Pass to ' + player.name));
      session.sidePanelElement.appendChild(session.createMessageLine('Word ' + state.wordNumber + ' of ' + totalWords + ' · everyone else, look away'));
      const ready = createButton('I’m ' + player.name + ': start', function begin() { state.typed = ''; state.message = ''; render(); }, { isPrimary: true });
      ready.setAttribute('data-mini-game-action', 'ready');
      session.sidePanelElement.appendChild(ready);
      loadWordList();
    }

    function keyMarks(rows) {
      const rank = { r: 3, e: 2, n: 1 };
      const best = {};
      rows.forEach(function scan(row) {
        row.word.split('').forEach(function noteLetter(ch, i) {
          const letter = ch.toUpperCase();
          if (!best[letter] || rank[row.marks[i]] > rank[best[letter]]) { best[letter] = row.marks[i]; }
        });
      });
      return best;
    }

    function press(key) {
      if (key === 'Back') { state.typed = state.typed.slice(0, -1); render(); return; }
      if (key !== 'Enter') { if (state.typed.length < 5) { state.typed += key; } render(); return; }
      const word = state.typed.toLowerCase();
      const position = order(state.player);
      const rows = state.boards[position];
      if (word.length !== 5) { state.message = 'Your word needs five letters.'; render(); return; }
      if (rows.some(function same(row) { return row.word === word; })) { state.message = 'You already tried ' + word.toUpperCase() + '.'; render(); return; }
      loadWordList().then(function check(words) {
        if (!isKidSafeWord(word)) { state.message = 'That word can’t be played here. Try another word.'; render(); return; }
        if (words && !words.has(word)) { state.message = word.toUpperCase() + ' isn’t in the word list. Try another word.'; render(); return; }
        const marks = markLetterLockGuess(word, state.answer);
        rows.push({ word: word, marks: marks });
        state.typed = '';
        state.message = '';
        if (marks === 'rrrrr' || rows.length >= LETTER_LOCK_TRIES) {
          if (marks === 'rrrrr') { scores[position] += LETTER_LOCK_TRIES + 1 - rows.length; }
          playerDone(marks === 'rrrrr');
          return;
        }
        render();
      });
    }

    function render() {
      const position = order(state.player);
      const player = session.players[position];
      const rows = state.boards[position];
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createTurnBanner(player, player.name + ' · ' + (LETTER_LOCK_TRIES - rows.length) + ' tries left'));
      session.sidePanelElement.appendChild(session.createMessageLine(state.message || 'Type a five-letter word and tap Enter.'));
      const stage = createElement('section', { className: 'mini-game-word-stage' });
      stage.appendChild(drawLetterLockGrid(rows, state.typed, false));
      const marks = keyMarks(rows);
      stage.appendChild(createKeyboard(function keyState(letter) {
        return marks[letter] ? (marks[letter] === 'r' ? 'right' : marks[letter] === 'e' ? 'elsewhere' : 'miss') : '';
      }, function canTap() { return true; }, press, true));
      session.sidePanelElement.appendChild(stage);
    }

    /* Done: say so without showing the tries, then pass on or reveal. */
    function playerDone(cracked) {
      const player = session.players[order(state.player)];
      state.player += 1;
      if (state.player >= session.players.length) { revealWord(); return; }
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createTurnBanner(player, player.name + (cracked ? ' cracked it' : ' is out of tries')));
      session.sidePanelElement.appendChild(session.createMessageLine('Tries stay hidden until everyone has played.'));
      const pass = createButton('Pass the phone', showPassScreen, { isPrimary: true });
      pass.setAttribute('data-mini-game-action', 'pass');
      session.sidePanelElement.appendChild(pass);
    }

    function revealWord() {
      const finished = state.wordNumber >= totalWords;
      const lines = session.players.map(function describe(player, position) {
        const rows = state.boards[position];
        const cracked = rows.length && rows[rows.length - 1].marks === 'rrrrr';
        return player.name + (cracked ? ' in ' + rows.length : ' missed');
      });
      session.buildEmptyScreen({ hasBoard: false });
      session.sidePanelElement.appendChild(session.createScoreChips(scores));
      session.sidePanelElement.appendChild(session.createMessageLine('The word was ' + state.answer.toUpperCase() + '. ' + lines.join(' · ')));
      const results = createElement('div', { className: 'mini-game-lock-results' });
      session.players.forEach(function addResult(player, position) {
        const box = createElement('div', { className: 'mini-game-lock-result' });
        box.appendChild(createElement('span', { text: player.name }));
        box.appendChild(drawLetterLockGrid(state.boards[position], null, true));
        results.appendChild(box);
      });
      if (finished) {
        session.showFinishedResult({
          headline: buildHighestScoreHeadline(session.players, scores),
          detail: 'The last word was ' + state.answer.toUpperCase() + '. ' + lines.join(' · '),
          summary: buildScoreListSummary(session.players, scores),
          pointsByPosition: scores.slice()
        });
        session.sidePanelElement.appendChild(results);
        return;
      }
      session.sidePanelElement.appendChild(results);
      const next = createButton('Next word', startWord, { isPrimary: true });
      next.setAttribute('data-mini-game-action', 'next-word');
      session.sidePanelElement.appendChild(next);
    }

    startWord();
  }

  /* ======================================================================
     5. Game catalog and the public API
     ====================================================================== */

  /*
    Each entry describes one game. "start" is internal and is not exposed
    in MiniGames.list, which only carries the four public fields.
  */
  const GAME_CATALOG = [
    {
      key: 'ticTacToe',
      title: 'Tic-Tac-Toe',
      playerRange: [2, 2],
      description: 'Three in a row on a 3 × 3 grid. The starting player alternates each game.',
      start: startTicTacToe
    },
    {
      key: 'connectFour',
      title: 'Four in a Row',
      playerRange: [2, 2],
      description: 'Drop discs into a 7 × 6 grid. Four in a row in any direction wins.',
      start: startConnectFour
    },
    {
      key: 'dotsAndBoxes',
      title: 'Dots and Boxes',
      playerRange: [2, 4],
      description: 'Draw lines between dots. Close a box to score it and go again. Most boxes wins.',
      start: startDotsAndBoxes
    },
    {
      key: 'mancala',
      title: 'Mancala',
      playerRange: [2, 2],
      description: 'Kalah rules: sow stones counterclockwise, land in your store to go again, capture from empty pits.',
      start: startMancala
    },
    {
      key: 'rockPaperScissors',
      title: 'Rock Paper Scissors',
      playerRange: [2, 2],
      description: 'Best of 3 or 5. Each player picks in secret while the other looks away.',
      start: startRockPaperScissors
    },
    {
      key: 'hangman',
      title: 'Hangman',
      playerRange: [2, 6],
      description: 'Guess the secret word one letter at a time before the drawing is done.',
      start: startHangman
    },
    {
      key: 'letterLock',
      title: 'Letter Lock',
      playerRange: [2, 8],
      description: 'Everyone cracks the same five-letter word in six tries. Fewer tries score more.',
      start: startLetterLock
    },
    {
      key: 'saucerShootout',
      title: 'Saucer Shootout',
      playerRange: [1, 8],
      description: 'Tap the saucers and aliens before they fly off. Don’t shoot the cow. Everyone flies the same wave.',
      start: startSaucerShootout
    },
    {
      key: 'rockSplitter',
      title: 'Rock Splitter',
      playerRange: [1, 8],
      description: 'Tap the space rocks to blast them. Big rocks split in two. Keep them off your ship. Everyone plays the same wave.',
      start: startArcadeGame('rockSplitter')
    },
    {
      key: 'popUpAliens',
      title: 'Pop-up Aliens',
      playerRange: [1, 8],
      description: 'Tap the aliens as they pop out of their craters. Don’t tap the friendly robot. Everyone plays the same wave.',
      start: startArcadeGame('popUpAliens')
    },
    {
      key: 'starBricks',
      title: 'Star Bricks',
      playerRange: [1, 8],
      description: 'Slide the paddle to bounce the ball into the bricks. Break the whole wall. Everyone plays the same wave.',
      start: startArcadeGame('starBricks')
    },
    {
      key: 'cometDodge',
      title: 'Comet Dodge',
      playerRange: [1, 8],
      description: 'Steer your rocket to catch falling stars and dodge the comets. Everyone plays the same wave.',
      start: startArcadeGame('cometDodge')
    },
    {
      key: 'mazeHunters',
      title: 'Maze Hunters',
      playerRange: [1, 4],
      description: 'Drive little tanks around a maze and bounce shells off the walls. Up to 4 people around one screen, each with their own pad and Fire button.',
      start: startMazeHunters
    },
    {
      key: 'zombieEscape',
      title: 'Zombie Escape',
      playerRange: [1, 4],
      description: 'Night in a graveyard maze: find the key, grab a blaster, get out before the zombies get you. Up to 4 people round one screen.',
      start: startMazeChase('zombieEscape')
    },
    {
      key: 'gemHeist',
      title: 'Gem Heist',
      playerRange: [1, 4],
      description: 'Sneak past guard robots and their flashlights, grab gems and carry them back to the van. Up to 4 people round one screen.',
      start: startMazeChase('gemHeist')
    },
    {
      key: 'yetiTag',
      title: 'Yeti Tag',
      playerRange: [1, 4],
      description: 'Freeze tag in a snowy maze: thaw your friends and take a turn as the Yeti. Computer players fill in.',
      start: startMazeChase('yetiTag')
    },
    {
      key: 'flagRaid',
      title: 'Flag Raid',
      playerRange: [1, 4],
      description: 'Capture the flag in a maze, Blue against Gold. Computer players even the teams.',
      start: startMazeChase('flagRaid')
    },
    /* ACTION-GAMES:START (generated by house-rules scripts/scorekeeper-chase/action-entries.mjs; edit there) */
    {
      key: "crownKeeper",
      title: "Crown Keeper",
      playerRange: [1, 4],
      description: "One crown, everybody wants it. Wear it to score, touch the wearer to take it. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("crownKeeper")
    },
    {
      key: "hotSprout",
      title: "Hot Sprout",
      playerRange: [1, 4],
      description: "Pass the ticking sprout before it blooms. Whoever holds it gets covered in flowers. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("hotSprout")
    },
    {
      key: "paintParade",
      title: "Paint Parade",
      playerRange: [1, 4],
      description: "Two teams roll paint over the floor. The team that covers more floor wins the round. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("paintParade")
    },
    {
      key: "bumperBlobs",
      title: "Bumper Blobs",
      playerRange: [1, 4],
      description: "Bump the other blobs off a melting ice floe. Splash in and you hop right back on. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("bumperBlobs")
    },
    {
      key: "seedPoppers",
      title: "Seed Poppers",
      playerRange: [1, 4],
      description: "Plant popping seeds in a hedge maze. Catch the others in the pop, and get clear yourself. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("seedPoppers")
    },
    {
      key: "blobChase",
      title: "Blob Chase",
      playerRange: [1, 4],
      description: "One Blob chases everyone. Get caught and you turn into a blob and join the chase. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("blobChase")
    },
    {
      key: "tailTuggers",
      title: "Tail Tuggers",
      playerRange: [1, 4],
      description: "Everyone has ribbon tails. Sneak up behind someone and tug one off for yourself. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("tailTuggers")
    },
    {
      key: "munchMeadow",
      title: "Munch Meadow",
      playerRange: [1, 4],
      description: "Eat berries to grow. Bigger critters bump smaller ones back to small. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("munchMeadow")
    },
    {
      key: "pelletPatrol",
      title: "Pellet Patrol",
      playerRange: [1, 4],
      description: "One team munches the dots while the other patrols and tags them. Then swap. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("pelletPatrol")
    },
    {
      key: "snowballShowdown",
      title: "Snowball Showdown",
      playerRange: [1, 4],
      description: "A team snowball fight. A hit ices you for a moment, and a teammate can thaw you. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("snowballShowdown")
    },
    {
      key: "puckPals",
      title: "Puck Pals",
      playerRange: [1, 4],
      description: "Team hockey with one big puck. Knock it into the other goal. First team to the target wins. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("puckPals")
    },
    {
      key: "sheepShuffle",
      title: "Sheep Shuffle",
      playerRange: [1, 4],
      description: "Herd the sheep into your pen. They run from anyone who comes close, so get behind them. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("sheepShuffle")
    },
    {
      key: "hopAcross",
      title: "Hop Across",
      playerRange: [1, 4],
      description: "Cross the busy lanes, grab a star and carry it home. A cart bumps you back to the start. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("hopAcross")
    },
    {
      key: "puddleKarts",
      title: "Puddle Karts",
      playerRange: [1, 4],
      description: "Kart racing round the pond. Three laps, puddles that slow you and pads that speed you up. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("puddleKarts")
    },
    {
      key: "slideStones",
      title: "Slide Stones",
      playerRange: [1, 4],
      description: "Slide stones across the ice into the rings. Bump the other team out. Nearest the middle scores. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("slideStones")
    },
    {
      key: "statueSprint",
      title: "Statue Sprint",
      playerRange: [1, 4],
      description: "Run while the owl sleeps, freeze when it wakes. Anyone it sees moving goes back to the start. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("statueSprint")
    },
    {
      key: "glowTrails",
      title: "Glow Trails",
      playerRange: [1, 4],
      description: "Everyone leaves a glowing trail. Run into somebody else's and you get zapped. Yours is safe. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("glowTrails")
    },
    {
      key: "parcelPanic",
      title: "Parcel Panic",
      playerRange: [1, 4],
      description: "A team rush. Carry each parcel to the chute of its color. Hit the target together for a bonus. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("parcelPanic")
    },
    {
      key: "fortFriends",
      title: "Fort Friends",
      playerRange: [1, 4],
      description: "Defend the fort together. Bop the gremlins, build turrets, and keep the hearts until time is up. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("fortFriends")
    },
    {
      key: "shapeShifters",
      title: "Shape Shifters",
      playerRange: [1, 4],
      description: "Hide and seek in disguise. Turn into a bush, a barrel or a crate and hold still. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("shapeShifters")
    },
    {
      key: "splashCannons",
      title: "Splash Cannons",
      playerRange: [1, 4],
      description: "Lob water balloons over the pond and soak the other team. Hold to wind up, let go to lob. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("splashCannons")
    },
    {
      key: "cometScuffle",
      title: "Comet Scuffle",
      playerRange: [1, 4],
      description: "Little rocket ships in open space. Pop a ship and scoop the stardust it spills. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("cometScuffle")
    },
    {
      key: "rubberBallRuckus",
      title: "Rubber Ball Ruckus",
      playerRange: [1, 4],
      description: "Soft rubber balls in the gym. Throw one at the other team, or catch theirs. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("rubberBallRuckus")
    },
    {
      key: "fizzFight",
      title: "Fizz Fight",
      playerRange: [1, 4],
      description: "Shake your soda and spray your friends. Grab the bottle caps they drop. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("fizzFight")
    },
    {
      key: "treadTurf",
      title: "Tread Turf",
      playerRange: [1, 4],
      description: "Park your tank on the glowing pads to make them your color. Shove the other team off. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("treadTurf")
    },
    {
      key: "corkCarnival",
      title: "Cork Carnival",
      playerRange: [1, 4],
      description: "The pop-gun stall at the fair. Pop the tin ducks before your friends do. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("corkCarnival")
    },
    {
      key: "castleClobber",
      title: "Castle Clobber",
      playerRange: [1, 4],
      description: "Fling pumpkins at their block castle and patch up your own. Knock their flag for 3. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("castleClobber")
    },
    {
      key: "custardKarts",
      title: "Custard Karts",
      playerRange: [1, 4],
      description: "Drive through a pie box, then splat a friend with custard. Most splats wins. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("custardKarts")
    },
    {
      key: "tugBlasters",
      title: "Tug Blasters",
      playerRange: [1, 4],
      description: "Blast the giant beach ball along its rail and over the other team's line. Up to 4 people round one screen; computer players even the teams.",
      start: startMazeChase("tugBlasters")
    },
    {
      key: "cookieConvoy",
      title: "Cookie Convoy",
      playerRange: [1, 4],
      description: "Guard the cookie truck on its way to the bakery. Raccoons in carts want the cookies. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("cookieConvoy")
    },
    {
      key: "crystalScoopers",
      title: "Crystal Scoopers",
      playerRange: [1, 4],
      description: "Crack the space rocks, scoop the crystals and fly them home to your pod. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("crystalScoopers")
    },
    {
      key: "beamBuddies",
      title: "Beam Buddies",
      playerRange: [1, 4],
      description: "Lost astronauts are floating in space. Tow them home to the station with your beam. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("beamBuddies")
    },
    {
      key: "dustBunnyBlitz",
      title: "Dust Bunny Blitz",
      playerRange: [1, 4],
      description: "You are little vacuum robots. Dust bunnies hop in from all sides. Puff them away and pick new powers. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("dustBunnyBlitz")
    },
    {
      key: "sleepwalkerSiege",
      title: "Sleepwalker Siege",
      playerRange: [1, 4],
      description: "Sleepwalkers want the marshmallows. Bop them with pillows so they lie down and nap. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("sleepwalkerSiege")
    },
    {
      key: "congaRescue",
      title: "Conga Rescue",
      playerRange: [1, 4],
      description: "Find the lost campers and lead them to the bus in a conga line. Mind the sleepwalkers. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("congaRescue")
    },
    {
      key: "cureCrew",
      title: "Cure Crew",
      playerRange: [1, 4],
      description: "The town drank grumpy juice. Spray the grumps with bubbles to cheer them up again. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("cureCrew")
    },
    {
      key: "lanternLine",
      title: "Lantern Line",
      playerRange: [1, 4],
      description: "Sleepwalkers follow the path to the pumpkin patch. Light lanterns to send them to sleep. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("lanternLine")
    },
    {
      key: "tickleTitan",
      title: "Tickle Titan",
      playerRange: [1, 4],
      description: "Tickle the sleepy giant's toes until he laughs himself to sleep. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("tickleTitan")
    },
    {
      key: "clankerKing",
      title: "Clanker King",
      playerRange: [1, 4],
      description: "A giant wind-up robot crab is stomping about. Shoot the key on its back to wind it down. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("clankerKing")
    },
    {
      key: "theBigBlorp",
      title: "The Big Blorp",
      playerRange: [1, 4],
      description: "A giant jelly rolled in the jam and now it is sticky and grumpy. Fly round it and wash the spots off. Up to 4 people round one screen; computer players fill in.",
      start: startMazeChase("theBigBlorp")
    },
    /* ACTION-GAMES:END */
    {
      key: 'hiveHunt',
      title: 'Hive Hunt',
      playerRange: [1, 8],
      description: 'Open every patch of the meadow without poking a hidden beehive. Everyone clears the same meadow.',
      start: function (session) { startSoloPuzzle(session, 'hiveHunt'); }
    },
    {
      key: 'numberPlace',
      title: 'Number Place',
      playerRange: [1, 8],
      description: 'Fill the grid so every row, column and box has each number once. Everyone solves the same grid.',
      start: function (session) { startSoloPuzzle(session, 'numberPlace'); }
    },
    {
      key: 'slidePuzzle',
      title: 'Slide Puzzle',
      playerRange: [1, 8],
      description: 'Slide the numbered tiles back into order. Everyone gets the same scramble.',
      start: function (session) { startSoloPuzzle(session, 'slidePuzzle'); }
    },
    {
      key: 'chipStack',
      title: 'Chip Stack',
      playerRange: [1, 8],
      description: 'Swipe to slide the chips; two the same stack into one worth double. Everyone gets the same chips.',
      start: function (session) { startSoloPuzzle(session, 'chipStack'); }
    },
    {
      key: 'wordWheel',
      title: 'Word Wheel',
      playerRange: [1, 8],
      description: 'Drag across a wheel of letters to fill a little crossword. Everyone gets the same letters.',
      start: function (session) { startSoloPuzzle(session, 'wordWheel'); }
    }
  ];

  /**
   * Renders the chosen game into options.container, replacing anything
   * already there. See the header comment for the full options shape.
   *
   * @param {object} options
   */
  function openMiniGame(options) {
    if (!options || !options.container) {
      throw new Error('MiniGames.open needs options.container.');
    }
    const gameDefinition = GAME_CATALOG.filter(function matchesKey(game) { return game.key === options.gameKey; })[0];
    if (!gameDefinition) {
      throw new Error('MiniGames.open: unknown gameKey "' + options.gameKey + '".');
    }
    const players = Array.isArray(options.players) ? options.players : [];
    if (players.length < gameDefinition.playerRange[0] || players.length > gameDefinition.playerRange[1]) {
      throw new Error('MiniGames.open: ' + gameDefinition.title + ' needs ' + gameDefinition.playerRange[0] +
        ' to ' + gameDefinition.playerRange[1] + ' players, but received ' + players.length + '.');
    }
    injectStylesOnce();
    const session = new GameSession(gameDefinition, options);
    session.begin();
  }

  /** The public list entry for a catalog game. */
  function describeGame(game) {
    return {
      key: game.key,
      title: game.title,
      playerRange: game.playerRange.slice(),
      description: game.description
    };
  }

  /**
   * Adds a game from another file (grid-games.js), or replaces one with the same key.
   * The definition has the catalog shape: { key, title, playerRange, description, start(session) }.
   */
  function registerMiniGame(definition) {
    const index = GAME_CATALOG.findIndex(function sameKey(game) { return game.key === definition.key; });
    if (index >= 0) GAME_CATALOG[index] = definition; else GAME_CATALOG.push(definition);
    window.MiniGames.list.length = 0;
    GAME_CATALOG.forEach(function addToList(game) { window.MiniGames.list.push(describeGame(game)); });
  }

  window.MiniGames = {
    list: GAME_CATALOG.map(describeGame),
    open: openMiniGame,
    register: registerMiniGame,
    /* Shared helpers for games in other files, so they look and behave the same. */
    kit: {
      createElement: createElement,
      createSvgElement: createSvgElement,
      createButton: createButton,
      paintWithPlayerColor: paintWithPlayerColor,
      possessiveName: possessiveName
    }
  };
})();
