/*
 * ============================================================================
 *  Card Table Scorekeeper — Table Tools module
 * ============================================================================
 *
 *  What this file is
 *  -----------------
 *  A self-contained set of small helpers for the game table:
 *
 *      dice         Roll one to six dice with a chosen number of sides.
 *      coin         Flip a coin and keep a running count of heads and tails.
 *      firstPlayer  Pick who goes first with a quick mini game (first-pick.js, shared with House Rules).
 *      timer        A countdown timer for turn limits and word games.
 *      chessClock   A two-sided chess clock with the same time controls as House Rules.
 *      patternCards Ring Rush challenge cards (Quick or Classic) with a race clock.
 *      teams        Randomly split the players into balanced teams.
 *
 *  The module has no dependencies and does not touch the rest of the page.
 *  It adds one <style id="table-tools-styles"> element the first time a tool
 *  is opened, and every class name it uses starts with "table-tool-" so it
 *  cannot collide with the application's own styles.
 *
 *  How the application uses it
 *  ---------------------------
 *      window.TableTools.list
 *          An array of { key, title, description } for building a menu.
 *
 *      window.TableTools.open({
 *          toolKey:   "dice" | "coin" | "firstPlayer" | "timer" | "chessClock" | "patternCards" | "teams",
 *          container: an empty HTMLElement that fills the screen
 *                     (the application supplies its own header and Close
 *                     button outside this element),
 *          players:   [ { identifier, name, color, textColor }, ... ]
 *                     (may be an empty array when no game is running)
 *          gameKey:   optional, the game being played ("farkle" makes the dice
 *                     call out Farkle combos, as House Rules does)
 *      })
 *
 *  open() empties the container and renders the chosen tool into it. It
 *  returns a small object with a close() method. Calling close() is optional:
 *  the module also cleans up by itself when a different tool is opened, or
 *  when the tool's element is removed from the page (for example when the
 *  application empties the container on Close). "Cleaning up" matters for the
 *  timer, which holds a screen wake lock and a repeating clock check.
 *
 *  Theming
 *  -------
 *  Colors and fonts come only from these CSS custom properties, which the
 *  application defines for its light and dark themes:
 *      --page-background, --surface, --surface-muted,
 *      --text-primary, --text-secondary,
 *      --accent, --accent-text-on, --positive, --negative,
 *      --font-display, --font-body
 *  Player colors come from the players array passed to open().
 *
 *  Visual rules followed throughout
 *  --------------------------------
 *  Flat fills only: no gradients, no decorative borders, no shadows, and no
 *  animation. Results appear instantly. To make a repeated identical result
 *  (for example two "Heads" in a row) still feel like something happened,
 *  each tool shows a small counter such as "Flip 7" beneath the result.
 *  Every button is at least 44 pixels tall. Layouts fit a 390 pixel wide
 *  phone without sideways scrolling, and switch to two columns on a phone
 *  held sideways (landscape).
 *
 *  Browser support
 *  ---------------
 *  Plain modern JavaScript that runs in iOS Safari and Android Chrome.
 *  Optional features (vibration, screen wake lock, Web Audio) are each
 *  checked for and wrapped in try/catch so that a missing feature never
 *  breaks a tool.
 * ============================================================================
 */

(function createTableToolsModule() {
    'use strict';

    /* ========================================================================
     *  Section 1 — Constants
     * ======================================================================== */

    /** The identifier of the single <style> element this module adds. */
    const STYLE_ELEMENT_IDENTIFIER = 'table-tools-styles';

    /** Dice: how many dice may be rolled at once, and which die shapes exist. */
    const MINIMUM_DICE_COUNT = 1;
    const MAXIMUM_DICE_COUNT = 6;
    const AVAILABLE_DIE_SIDE_COUNTS = [4, 6, 8, 10, 12, 20];
    const DEFAULT_DIE_SIDE_COUNT = 6;
    const DICE_HISTORY_LENGTH = 10;

    /** First player: limits for "how many people" when no game is running. */
    const MINIMUM_TYPED_PLAYER_COUNT = 2;
    const MAXIMUM_TYPED_PLAYER_COUNT = 12;
    const DEFAULT_TYPED_PLAYER_COUNT = 4;

    /** Teams: how many teams may be made. */
    const MINIMUM_TEAM_COUNT = 2;
    const MAXIMUM_TEAM_COUNT = 6;

    /** Timer: preset lengths, the adjustment step, and the longest allowed time. */
    const TIMER_PRESETS_IN_SECONDS = [
        { seconds: 30, label: '30 s' },
        { seconds: 60, label: '1 min' },
        { seconds: 120, label: '2 min' },
        { seconds: 180, label: '3 min' },
        { seconds: 300, label: '5 min' }
    ];
    const DEFAULT_TIMER_DURATION_IN_SECONDS = 60;
    const TIMER_ADJUSTMENT_STEP_IN_SECONDS = 15;
    const SHORTEST_TIMER_DURATION_IN_SECONDS = 15;
    const LONGEST_TIMER_DURATION_IN_SECONDS = 99 * 60 + 59;

    /**
     * How often, in milliseconds, the running timer refreshes its display.
     * The remaining time is always computed from the wall clock (Date.now()),
     * never by counting these refreshes, so the timer stays correct even when
     * the browser slows or pauses background refreshes.
     */
    const TIMER_DISPLAY_REFRESH_INTERVAL_IN_MILLISECONDS = 200;

    /**
     * Chess clock time controls: minutes each, plus seconds added after every move.
     * The same list House Rules offers when you set up a game of chess.
     */
    const CHESS_CLOCK_CONTROLS = [
        { value: '5+0', label: '5 min' },
        { value: '10+0', label: '10 min' },
        { value: '10+5', label: '10 min +5 s' },
        { value: '15+10', label: '15 min +10 s' },
        { value: '30+0', label: '30 min' }
    ];
    const CHESS_CLOCK_LOW_TIME_IN_MILLISECONDS = 30 * 1000;

    /** The vibration pattern played when the timer reaches zero. */
    const TIMER_FINISHED_VIBRATION_PATTERN = [300, 150, 300];

    /* ========================================================================
     *  Section 2 — Session memory
     *
     *  Settings and results that should survive closing and reopening a tool
     *  while the page stays loaded (for example the coin's running count).
     *  Nothing here is saved to storage; reloading the page starts fresh.
     * ======================================================================== */

    const sessionMemory = {
        dice: {
            diceCount: 2,
            dieSideCount: DEFAULT_DIE_SIDE_COUNT,
            lastRollFaces: [],          // The numbers shown on the dice after the last roll.
            rollNumber: 0,              // How many rolls have happened this session.
            recentRollTotals: []        // Newest first, at most DICE_HISTORY_LENGTH entries.
        },
        coin: {
            headsCount: 0,
            tailsCount: 0,
            lastResult: null            // "Heads", "Tails", or null before the first flip.
        },
        firstPlayer: {
            typedPlayerCount: DEFAULT_TYPED_PLAYER_COUNT,
            kind: 'random'              // Which mini game picks: 'random' or a FirstPick.KINDS id.
        },
        timer: {
            chosenDurationInSeconds: DEFAULT_TIMER_DURATION_IN_SECONDS
        },
        chessClock: {
            control: '10+0'
        },
        patternCards: {
            level: 'classic',
            posts: null,                // The card on show: six posts of color numbers, bottom first.
            cardNumber: 0,
            startedAt: null,            // Date.now() when Start turned the card over, or null.
            stoppedAt: null             // Date.now() when Stop was tapped, or null.
        },
        teams: {
            teamCount: 2,
            typedNamesText: ''
        }
    };

    /**
     * The clean-up function for whichever tool is currently open, or null.
     * Opening a new tool calls this first so only one tool is ever active.
     */
    let cleanUpCurrentlyOpenTool = null;
    let busyCheckOfOpenTool = null;   // Returns true while the open tool's timer or clock is in use.
    let keyOfOpenTool = null;

    /* ========================================================================
     *  Section 3 — Styles
     * ======================================================================== */

    const STYLE_SHEET_TEXT = `
/* ---------- Table Tools: layout shell ---------- */
.table-tool-root {
    box-sizing: border-box;
    width: 100%;
    max-width: 640px;
    margin: 0 auto;
    padding: 16px;
    padding-left: max(16px, env(safe-area-inset-left, 0px));
    padding-right: max(16px, env(safe-area-inset-right, 0px));
    padding-bottom: max(16px, env(safe-area-inset-bottom, 0px));
    display: flex;
    flex-direction: column;
    gap: 16px;
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.45;
    color: var(--text-primary);
    -webkit-text-size-adjust: 100%;
}
/* Class rules such as "display: flex" would otherwise override the hidden attribute. */
.table-tool-root [hidden] {
    display: none !important;
}
.table-tool-root *,
.table-tool-root *::before,
.table-tool-root *::after {
    box-sizing: border-box;
}

/* Who goes first: the mini game plays on a dark felt, the same look as House Rules' table. */
.table-tool-first-pick {
    min-width: 0;
    /* The phone's Table setting (index.html, table-looks.js); House Rules' dark green by default. */
    background-color: var(--sk-felt, #10261b);
    background-image: var(--sk-felt-img, none);
    background-size: var(--sk-felt-size, auto);
    color: #fff;
    border-radius: 16px;
    min-height: 320px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.table-tool-first-pick .table-tool-placeholder { color: #fff; }
.table-tool-first-pick .fp { padding: 16px 8px; }
.table-tool-choice-row.table-tool-first-pick-kinds > .table-tool-button { flex: 1 1 28%; white-space: nowrap; }

/* The large area where the result is shown. */
.table-tool-display {
    min-width: 0;
    background: var(--surface);
    border-radius: 12px;
    padding: 20px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-height: 200px;
    text-align: center;
}

/* The column of settings and buttons. */
.table-tool-controls {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

/* A labeled group of controls, for example "Number of dice". */
.table-tool-field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
}
.table-tool-field-label {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-secondary);
}

/* ---------- Buttons ---------- */
.table-tool-button {
    font: inherit;
    font-weight: 600;
    border: 0;
    border-radius: 8px;
    margin: 0;
    padding: 10px 14px;
    min-height: 44px;
    min-width: 44px;
    background: var(--surface-muted);
    color: var(--text-primary);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
    -webkit-user-select: none;
    user-select: none;
}
.table-tool-button:focus-visible,
.table-tool-text-input:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
}
.table-tool-button:disabled {
    opacity: 0.45;
    cursor: default;
}
.table-tool-button-primary {
    background: var(--accent);
    color: var(--accent-text-on);
}
.table-tool-button-large {
    width: 100%;
    min-height: 64px;
    font-family: var(--font-display);
    font-size: 1.3rem;
    font-weight: 700;
}
.table-tool-button-row {
    display: flex;
    gap: 8px;
    min-width: 0;
}
.table-tool-button-row > .table-tool-button {
    flex: 1 1 0;
    min-width: 0;
}

/* A row of mutually exclusive choices, for example the die shapes. */
.table-tool-choice-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    min-width: 0;
}
.table-tool-choice-row > .table-tool-button {
    flex: 1 1 0;
    min-width: 44px;
    padding-left: 6px;
    padding-right: 6px;
    font-variant-numeric: tabular-nums;
}
.table-tool-choice-row > .table-tool-button[aria-pressed="true"] {
    background: var(--text-primary);
    color: var(--surface);
}

/* A minus / value / plus control, for example "How many people". */
.table-tool-stepper {
    display: flex;
    align-items: center;
    gap: 8px;
}
.table-tool-stepper > .table-tool-button {
    width: 52px;
    font-size: 1.3rem;
}
.table-tool-stepper-value {
    flex: 1 1 auto;
    min-width: 3rem;
    text-align: center;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.4rem;
    font-variant-numeric: tabular-nums;
}

/* ---------- Shared result text ---------- */
.table-tool-result-large {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: min(18vw, 5rem);
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
    max-width: 100%;
}
.table-tool-result-caption {
    color: var(--text-secondary);
    font-size: 0.95rem;
    font-variant-numeric: tabular-nums;
}
.table-tool-placeholder {
    color: var(--text-secondary);
    font-size: 1.05rem;
}
.table-tool-message {
    color: var(--text-secondary);
    font-size: 0.95rem;
    margin: 0;
}

/* ---------- Dice ---------- */
/*
 * The dice wrap in centered rows. The script sets --table-tool-dice-per-row
 * so that, for example, five dice show as a row of three above a centered
 * row of two, and four dice show as two rows of two.
 */
.table-tool-dice-grid {
    --table-tool-dice-per-row: 3;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    width: 100%;
}
.table-tool-die {
    width: min(96px, calc((100% - (var(--table-tool-dice-per-row) - 1) * 10px) / var(--table-tool-dice-per-row)));
    aspect-ratio: 1 / 1;
    border-radius: 14px;
    background: var(--accent);
    color: var(--accent-text-on);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 2.8rem;
    font-variant-numeric: tabular-nums;
    line-height: 1;
}
/* Dice look like dice: lit from the top left, with a drop shadow. */
.table-tool-die {
    background: radial-gradient(120% 120% at 30% 20%, color-mix(in srgb, var(--accent) 70%, #FFFFFF) 0%, var(--accent) 55%, color-mix(in srgb, var(--accent) 80%, #000000) 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 -3px 0 rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.18);
    position: relative;
}
.table-tool-die-unrolled {
    background: var(--surface-muted);
    color: var(--text-secondary);
}
.table-tool-dice-total {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.6rem;
    font-variant-numeric: tabular-nums;
}
.table-tool-farkle-line {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.4rem;
    text-align: center;
    color: var(--positive);
}
.table-tool-farkle-line.is-farkle {
    color: var(--negative);
}
.table-tool-history-line {
    color: var(--text-secondary);
    font-size: 0.9rem;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
}

/* ---------- Coin ---------- */
.table-tool-tally-row {
    display: flex;
    gap: 8px;
    width: 100%;
}
.table-tool-tally {
    flex: 1 1 0;
    min-width: 0;
    background: var(--surface-muted);
    border-radius: 10px;
    padding: 10px 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
}
.table-tool-tally-number {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.6rem;
    font-variant-numeric: tabular-nums;
    line-height: 1.1;
}
.table-tool-tally-label {
    color: var(--text-secondary);
    font-size: 0.85rem;
}

/* ---------- First player ---------- */
.table-tool-chosen-player {
    width: 100%;
    border-radius: 12px;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    background: var(--surface);
    color: var(--text-primary);
}
.table-tool-chosen-player-name {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: min(13vw, 3.6rem);
    line-height: 1.1;
    overflow-wrap: anywhere;
    max-width: 100%;
}
.table-tool-chosen-player-subtitle {
    font-size: 1rem;
    font-weight: 600;
    opacity: 0.85;
}

/* ---------- Timer ---------- */
.table-tool-timer-digits {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: min(24vw, 8rem);
    line-height: 1;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
    white-space: nowrap;
}
.table-tool-timer-finished {
    color: var(--negative);
}
.table-tool-timer-status {
    color: var(--text-secondary);
    font-size: 1rem;
    font-weight: 600;
}

/* ---------- Chess clock ----------
   Two halves facing each player across the table: the top one is turned round.
   The running half is filled with the ink color; low time is caution orange
   with the words "Low time"; out of time is fault coral with "Out of time". */
.table-tool-root[data-table-tool="chessClock"] {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto minmax(0, 1fr);
    gap: 8px;
    height: 100%;
    min-height: min(560px, 80svh);
}
.table-tool-chess-side {
    border: 0;
    border-radius: 16px;
    background: var(--surface-muted);
    color: var(--text-primary);
    font: inherit;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 120px;
    padding: 16px;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
    -webkit-user-select: none;
    touch-action: manipulation;
}
.table-tool-chess-side.is-top { transform: rotate(180deg); }
.table-tool-chess-side.is-running { background: var(--text-primary); color: var(--page-background); }
.table-tool-chess-side.is-low { background: #f0a15b; color: #17181a; }
.table-tool-chess-side.is-out { background: #e8735f; color: #17181a; }
.table-tool-chess-name { font-size: 1rem; font-weight: 600; }
.table-tool-chess-digits {
    font-family: var(--font-display);
    font-weight: 300;
    font-size: min(20vw, 12vh, 6rem);
    line-height: 1;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
}
.table-tool-chess-state { font-size: 0.9rem; font-weight: 600; min-height: 1.2em; }
.table-tool-chess-middle { display: grid; gap: 8px; }

/* ---------- Challenge cards (Ring Rush) ----------
   The card fills the width; the race clock is as big as the timer's digits. */
.table-tool-ring-display { gap: 10px; padding: 16px 12px; }
.table-tool-ring-label { font-weight: 700; font-size: 1rem; }
.table-tool-ring-card-holder { width: 100%; }
.table-tool-ring-card { display: block; width: 100%; max-width: 420px; height: auto; margin: 0 auto; }
.table-tool-ring-digits {
    font-family: var(--font-display);
    font-weight: 300;
    font-size: min(18vw, 10vh, 5.5rem);
    line-height: 1;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
}
.table-tool-ring-digits.is-running { color: var(--accent); }
.table-tool-choice-row.table-tool-ring-levels > .table-tool-button { flex: 1 1 40%; }

/* ---------- Teams ---------- */
.table-tool-team-list {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 10px;
    text-align: left;
}
.table-tool-team {
    min-width: 0;
    background: var(--surface-muted);
    border-radius: 10px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.table-tool-team-heading {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.05rem;
    margin: 0;
}
.table-tool-team-heading-count {
    color: var(--text-secondary);
    font-weight: 600;
    font-size: 0.85rem;
}
.table-tool-team-members {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.table-tool-member-chip {
    max-width: 100%;
    border-radius: 999px;
    padding: 6px 12px;
    font-weight: 600;
    background: var(--surface);
    color: var(--text-primary);
    overflow-wrap: anywhere;
}
.table-tool-text-input {
    font: inherit;
    width: 100%;
    min-height: 88px;
    border: 0;
    border-radius: 8px;
    padding: 12px;
    background: var(--surface);
    color: var(--text-primary);
    resize: vertical;
    font-size: 16px; /* 16px or more stops iOS Safari from zooming in on focus. */
}
.table-tool-text-input::placeholder {
    color: var(--text-secondary);
}

/* ---------- Phone held sideways: result on the left, controls on the right ---------- */
@media (orientation: landscape) and (max-height: 540px) {
    .table-tool-root {
        max-width: none;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        align-items: start;
        gap: 16px;
    }
    .table-tool-display {
        min-height: 0;
        padding: 16px;
    }
    .table-tool-die {
        font-size: 2.2rem;
    }
    .table-tool-result-large {
        font-size: min(9vw, 16vh, 4.5rem);
    }
    .table-tool-chosen-player-name {
        font-size: min(7vw, 14vh, 3rem);
    }
    .table-tool-timer-digits {
        font-size: min(11vw, 28vh, 8rem);
    }
    .table-tool-button-large {
        min-height: 56px;
    }
}
`;

    /**
     * Adds the module's style sheet to the page the first time it is needed.
     * Later calls notice the existing element and do nothing.
     */
    function addStylesToPageOnce() {
        if (document.getElementById(STYLE_ELEMENT_IDENTIFIER)) {
            return;
        }
        const styleElement = document.createElement('style');
        styleElement.id = STYLE_ELEMENT_IDENTIFIER;
        styleElement.textContent = STYLE_SHEET_TEXT;
        document.head.appendChild(styleElement);
    }

    /* ========================================================================
     *  Section 4 — Fair random numbers
     *
     *  Math.random() is not designed for fairness, so every random choice in
     *  this module uses the browser's cryptographic random source.
     * ======================================================================== */

    /**
     * Returns a whole number from 0 up to (but not including) upperLimit,
     * with every value equally likely.
     *
     * A plain "random value modulo upperLimit" would make small numbers very
     * slightly more likely. To avoid that bias, random values that fall in
     * the uneven leftover range at the top are thrown away and drawn again
     * (this is called rejection sampling, and it almost never needs a retry).
     *
     * @param {number} upperLimit  A whole number of 1 or more.
     * @returns {number}
     */
    function getFairRandomWholeNumberBelow(upperLimit) {
        const numberOfPossibleRandomValues = 4294967296; // 2 to the 32nd power.
        const largestUnbiasedValue =
            numberOfPossibleRandomValues - (numberOfPossibleRandomValues % upperLimit);
        const randomValueHolder = new Uint32Array(1);

        let randomValue;
        do {
            crypto.getRandomValues(randomValueHolder);
            randomValue = randomValueHolder[0];
        } while (randomValue >= largestUnbiasedValue);

        return randomValue % upperLimit;
    }

    /**
     * Returns a whole number from lowest to highest, both included.
     * @param {number} lowest
     * @param {number} highest
     * @returns {number}
     */
    function getFairRandomWholeNumberBetween(lowest, highest) {
        return lowest + getFairRandomWholeNumberBelow(highest - lowest + 1);
    }

    /**
     * Returns a new array with the same items in a random order, using the
     * Fisher–Yates shuffle, which makes every order equally likely.
     * The original array is not changed.
     * @param {Array} originalItems
     * @returns {Array}
     */
    function createShuffledCopy(originalItems) {
        const shuffledItems = originalItems.slice();
        for (let positionToFill = shuffledItems.length - 1; positionToFill > 0; positionToFill -= 1) {
            const positionToSwapWith = getFairRandomWholeNumberBelow(positionToFill + 1);
            const itemBeingMoved = shuffledItems[positionToFill];
            shuffledItems[positionToFill] = shuffledItems[positionToSwapWith];
            shuffledItems[positionToSwapWith] = itemBeingMoved;
        }
        return shuffledItems;
    }

    /* ========================================================================
     *  Section 5 — Small building blocks for the page
     * ======================================================================== */

    /**
     * Creates an element with an optional class name and text.
     * @param {string} tagName           For example "div" or "button".
     * @param {string} [className]       One or more space separated classes.
     * @param {string} [textContent]     Plain text to put inside.
     * @returns {HTMLElement}
     */
    function createElementWithClass(tagName, className, textContent) {
        const newElement = document.createElement(tagName);
        if (className) {
            newElement.className = className;
        }
        if (textContent !== undefined && textContent !== null) {
            newElement.textContent = textContent;
        }
        return newElement;
    }

    /**
     * Creates a button that runs a function when tapped.
     * @param {string} labelText
     * @param {string} extraClassNames   Additional classes, for example "table-tool-button-primary".
     * @param {Function} handleTap
     * @returns {HTMLButtonElement}
     */
    function createButton(labelText, extraClassNames, handleTap) {
        const button = createElementWithClass(
            'button',
            'table-tool-button' + (extraClassNames ? ' ' + extraClassNames : ''),
            labelText
        );
        button.type = 'button';
        button.addEventListener('click', handleTap);
        return button;
    }

    /**
     * Creates a labelled group: a small label above some controls.
     * @param {string} labelText
     * @param {HTMLElement} controlsElement
     * @returns {HTMLElement}
     */
    function createLabelledField(labelText, controlsElement) {
        const fieldElement = createElementWithClass('div', 'table-tool-field');
        const labelElement = createElementWithClass('div', 'table-tool-field-label', labelText);
        fieldElement.appendChild(labelElement);
        fieldElement.appendChild(controlsElement);
        return fieldElement;
    }

    /**
     * Creates a row of buttons where exactly one is selected at a time
     * (like radio buttons, but large and easy to tap).
     *
     * @param {Object} settings
     * @param {string} settings.accessibleLabel   Read aloud by screen readers.
     * @param {Array<{value: *, label: string}>} settings.choices
     * @param {*} settings.selectedValue
     * @param {Function} settings.handleChoice    Called with the chosen value.
     * @returns {{ element: HTMLElement, showSelectedValue: Function }}
     */
    function createChoiceRow(settings) {
        const rowElement = createElementWithClass('div', 'table-tool-choice-row');
        rowElement.setAttribute('role', 'group');
        rowElement.setAttribute('aria-label', settings.accessibleLabel);

        const buttonsByValue = new Map();

        function showSelectedValue(valueToShowAsSelected) {
            buttonsByValue.forEach(function markButton(button, buttonValue) {
                button.setAttribute('aria-pressed', String(buttonValue === valueToShowAsSelected));
            });
        }

        settings.choices.forEach(function addChoiceButton(choice) {
            const choiceButton = createButton(choice.label, '', function handleChoiceTap() {
                showSelectedValue(choice.value);
                settings.handleChoice(choice.value);
            });
            buttonsByValue.set(choice.value, choiceButton);
            rowElement.appendChild(choiceButton);
        });

        showSelectedValue(settings.selectedValue);
        return { element: rowElement, showSelectedValue: showSelectedValue };
    }

    /**
     * Creates a "−  value  +" control for choosing a whole number in a range.
     *
     * @param {Object} settings
     * @param {string} settings.accessibleLabel
     * @param {number} settings.minimum
     * @param {number} settings.maximum
     * @param {number} settings.startingValue
     * @param {Function} settings.handleChange   Called with the new value.
     * @returns {{ element: HTMLElement }}
     */
    function createNumberStepper(settings) {
        let currentValue = settings.startingValue;

        const stepperElement = createElementWithClass('div', 'table-tool-stepper');
        stepperElement.setAttribute('role', 'group');
        stepperElement.setAttribute('aria-label', settings.accessibleLabel);

        const decreaseButton = createButton('−', '', function handleDecreaseTap() {
            changeValueBy(-1);
        });
        decreaseButton.setAttribute('aria-label', 'Fewer');

        const valueElement = createElementWithClass('div', 'table-tool-stepper-value');
        valueElement.setAttribute('aria-live', 'polite');

        const increaseButton = createButton('+', '', function handleIncreaseTap() {
            changeValueBy(1);
        });
        increaseButton.setAttribute('aria-label', 'More');

        function showCurrentValue() {
            valueElement.textContent = String(currentValue);
            decreaseButton.disabled = currentValue <= settings.minimum;
            increaseButton.disabled = currentValue >= settings.maximum;
        }

        function changeValueBy(amount) {
            const proposedValue = currentValue + amount;
            if (proposedValue < settings.minimum || proposedValue > settings.maximum) {
                return;
            }
            currentValue = proposedValue;
            showCurrentValue();
            settings.handleChange(currentValue);
        }

        stepperElement.appendChild(decreaseButton);
        stepperElement.appendChild(valueElement);
        stepperElement.appendChild(increaseButton);
        showCurrentValue();

        return { element: stepperElement };
    }

    /**
     * Picks black or white text, whichever reads better on a given background.
     * Used only when a player arrives without a textColor. Understands
     * "#RGB" and "#RRGGBB" colors; anything else falls back to white.
     * @param {string} backgroundColor
     * @returns {string}
     */
    function chooseReadableTextColorFor(backgroundColor) {
        const hexadecimalMatch = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(backgroundColor || '').trim());
        if (!hexadecimalMatch) {
            return '#FFFFFF';
        }
        let hexadecimalDigits = hexadecimalMatch[1];
        if (hexadecimalDigits.length === 3) {
            hexadecimalDigits = hexadecimalDigits.split('').map(function doubleDigit(digit) {
                return digit + digit;
            }).join('');
        }
        const red = parseInt(hexadecimalDigits.slice(0, 2), 16);
        const green = parseInt(hexadecimalDigits.slice(2, 4), 16);
        const blue = parseInt(hexadecimalDigits.slice(4, 6), 16);
        // Perceived brightness, weighting green most because eyes are most sensitive to it.
        const perceivedBrightness = (red * 299 + green * 587 + blue * 114) / 1000;
        return perceivedBrightness > 150 ? '#1A1A1A' : '#FFFFFF';
    }

    /**
     * Cleans up the players array passed to open() so the tools can rely on
     * every player having a name, a color and a text color.
     * @param {Array} suppliedPlayers
     * @returns {Array<{identifier: *, name: string, color: string, textColor: string}>}
     */
    function preparePlayerList(suppliedPlayers) {
        if (!Array.isArray(suppliedPlayers)) {
            return [];
        }
        return suppliedPlayers
            .filter(function playerHasAName(player) {
                return player && String(player.name || '').trim() !== '';
            })
            .map(function fillInMissingColors(player) {
                const hasColor = typeof player.color === 'string' && player.color.trim() !== '';
                const backgroundColor = hasColor ? player.color : '';
                const hasTextColor = typeof player.textColor === 'string' && player.textColor.trim() !== '';
                return {
                    identifier: player.identifier,
                    name: String(player.name).trim(),
                    color: backgroundColor,
                    textColor: hasTextColor ? player.textColor : chooseReadableTextColorFor(backgroundColor)
                };
            });
    }

    /**
     * Formats a number of whole seconds as minutes and seconds, "mm:ss".
     * @param {number} totalSeconds
     * @returns {string}
     */
    function formatSecondsAsMinutesAndSeconds(totalSeconds) {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    }

    /** A sound from the app's fx.js (House Rules' sfx), if it is there. */
    function playAppSound(name, soundOptions) {
        try {
            if (window.FX && typeof window.FX.sfx === 'function') {
                window.FX.sfx(name, soundOptions);
            }
        } catch (soundError) {
            // Sound is a nicety; a failure never breaks a tool.
        }
    }

    /*
     * Farkle, scored as House Rules' server/games/farkle.js (and this app's Farkle guide):
     * 1 = 100, 5 = 50, three of a kind = face × 100 (three 1s 1,000), four/five/six of a kind
     * 1,000/2,000/3,000, three pairs 1,500, straight 2,500. Four 1s are 1,100.
     */
    const FARKLE_KIND_POINTS = [0, 0, 0, 0, 1000, 2000, 3000];
    const FARKLE_COUNT_WORDS = ['', '', '', 'Three', 'Four', 'Five', 'Six'];
    function countFaces(faces) {
        const counts = [0, 0, 0, 0, 0, 0, 0];
        faces.forEach(function countFace(face) { counts[face] += 1; });
        return counts;
    }
    function isFarkleStraight(counts) { return counts.slice(1).every(function isOne(count) { return count === 1; }); }
    function isFarkleThreePairs(counts, diceCount) {
        return diceCount === 6 && counts.slice(1).every(function isEven(count) { return count % 2 === 0; });
    }
    /** "Straight!", "Three pairs!", "Three 5s!" (House Rules' comboName), or null. */
    function farkleComboName(faces) {
        const counts = countFaces(faces);
        if (faces.length === 6 && isFarkleStraight(counts)) return 'Straight!';
        let best = 0;
        let bestFace = 0;
        for (let face = 1; face <= 6; face += 1) {
            if (counts[face] >= 3 && counts[face] >= best) { best = counts[face]; bestFace = face; }
        }
        if (best >= 3) return FARKLE_COUNT_WORDS[best] + ' ' + bestFace + 's!';
        if (isFarkleThreePairs(counts, faces.length)) return 'Three pairs!';
        return null;
    }
    /** What a roll is worth with every scoring die set aside, and its combo name. */
    function readFarkleRoll(faces) {
        const counts = countFaces(faces);
        let points = 0;
        for (let face = 1; face <= 6; face += 1) {
            const count = counts[face];
            if (count >= 3) {
                const triple = face === 1 ? 1000 : face * 100;
                const single = face === 1 ? 100 : face === 5 ? 50 : 0;
                points += Math.max(FARKLE_KIND_POINTS[count] || triple, triple + (count - 3) * single);
            } else if (face === 1) {
                points += count * 100;
            } else if (face === 5) {
                points += count * 50;
            }
        }
        if (faces.length === 6 && isFarkleStraight(counts)) points = 2500;
        else if (isFarkleThreePairs(counts, faces.length)) points = Math.max(points, 1500);
        return { points: points, scores: points > 0, combo: farkleComboName(faces) };
    }

    /* ========================================================================
     *  Section 6 — Tool: Dice
     * ======================================================================== */

    /**
     * Renders the dice roller.
     * @param {HTMLElement} rootElement   The tool's own root element.
     * @returns {Function} A clean-up function (nothing to clean up for dice).
     */
    function renderDiceTool(rootElement, players, options) {
        const diceMemory = sessionMemory.dice;
        // Farkle (House Rules round 8): six dice, and each roll is read out: "Three 5s!", "Straight!", "Farkle!".
        const isFarkle = Boolean(options && options.gameKey === 'farkle');
        if (isFarkle && !diceMemory.farkleSetUp) {
            diceMemory.farkleSetUp = true;
            diceMemory.diceCount = 6;
            diceMemory.dieSideCount = 6;
            diceMemory.lastRollFaces = [];
        }
        const farkleLineElement = createElementWithClass('div', 'table-tool-farkle-line');
        farkleLineElement.hidden = true;

        /* ----- Result area ----- */
        const displayElement = createElementWithClass('section', 'table-tool-display');
        displayElement.setAttribute('aria-live', 'polite');

        const diceGridElement = createElementWithClass('div', 'table-tool-dice-grid');
        const totalElement = createElementWithClass('div', 'table-tool-dice-total');
        const rollCaptionElement = createElementWithClass('div', 'table-tool-result-caption');
        const historyElement = createElementWithClass('div', 'table-tool-history-line');

        displayElement.appendChild(diceGridElement);
        displayElement.appendChild(totalElement);
        displayElement.appendChild(farkleLineElement);
        displayElement.appendChild(rollCaptionElement);
        displayElement.appendChild(historyElement);

        /* ----- Controls ----- */
        const controlsElement = createElementWithClass('section', 'table-tool-controls');

        const diceCountChoices = [];
        for (let diceCount = MINIMUM_DICE_COUNT; diceCount <= MAXIMUM_DICE_COUNT; diceCount += 1) {
            diceCountChoices.push({ value: diceCount, label: String(diceCount) });
        }
        const diceCountRow = createChoiceRow({
            accessibleLabel: 'Number of dice',
            choices: diceCountChoices,
            selectedValue: diceMemory.diceCount,
            handleChoice: function handleDiceCountChoice(chosenDiceCount) {
                if (chosenDiceCount === diceMemory.diceCount) {
                    return;
                }
                diceMemory.diceCount = chosenDiceCount;
                // The old faces no longer match the number of dice, so clear them.
                diceMemory.lastRollFaces = [];
                showDiceResult();
            }
        });

        const dieShapeRow = createChoiceRow({
            accessibleLabel: 'Sides on each die',
            choices: AVAILABLE_DIE_SIDE_COUNTS.map(function describeDieShape(sideCount) {
                return { value: sideCount, label: String(sideCount) };
            }),
            selectedValue: diceMemory.dieSideCount,
            handleChoice: function handleDieShapeChoice(chosenSideCount) {
                if (chosenSideCount === diceMemory.dieSideCount) {
                    return;
                }
                diceMemory.dieSideCount = chosenSideCount;
                diceMemory.lastRollFaces = [];
                showDiceResult();
            }
        });

        const rollButton = createButton('Roll', 'table-tool-button-primary table-tool-button-large', rollTheDice);

        controlsElement.appendChild(rollButton);
        controlsElement.appendChild(createLabelledField('Number of dice', diceCountRow.element));
        controlsElement.appendChild(createLabelledField('Sides on each die', dieShapeRow.element));

        rootElement.appendChild(displayElement);
        rootElement.appendChild(controlsElement);

        /* ----- Behavior ----- */

        function rollTheDice() {
            const newFaces = [];
            for (let dieNumber = 0; dieNumber < diceMemory.diceCount; dieNumber += 1) {
                newFaces.push(getFairRandomWholeNumberBetween(1, diceMemory.dieSideCount));
            }
            diceMemory.lastRollFaces = newFaces;
            diceMemory.rollNumber += 1;

            const rollTotal = newFaces.reduce(function addFace(runningTotal, face) {
                return runningTotal + face;
            }, 0);
            diceMemory.recentRollTotals.unshift(rollTotal);
            diceMemory.recentRollTotals = diceMemory.recentRollTotals.slice(0, DICE_HISTORY_LENGTH);

            showDiceResult();
            playAppSound('dice');
            if (isFarkle && diceMemory.dieSideCount === 6) {
                const reading = readFarkleRoll(newFaces);
                if (window.FX && window.FX.callout) {
                    if (!reading.scores) {
                        playAppSound('boom', { delay: 250 });
                        window.FX.callout('Farkle!', { kind: 'bust', sound: false, delay: 250 });
                    } else if (reading.combo) {
                        window.FX.callout(reading.combo, { kind: 'combo', delay: 250 });
                    }
                }
            }
        }

        /**
         * Shows the dice. Results appear at once (no spin), per the family dashboard standard:
         * the roll is the news, so it is shown straight away.
         */
        function showDiceResult() {
            const hasRolledWithCurrentSettings = diceMemory.lastRollFaces.length === diceMemory.diceCount;

            // Up to three dice sit in one row; four to six dice use two rows of two or three.
            const dicePerRow = diceMemory.diceCount <= 3
                ? diceMemory.diceCount
                : Math.ceil(diceMemory.diceCount / 2);
            diceGridElement.style.setProperty('--table-tool-dice-per-row', String(dicePerRow));

            diceGridElement.textContent = '';
            for (let dieNumber = 0; dieNumber < diceMemory.diceCount; dieNumber += 1) {
                const dieElement = createElementWithClass('div', 'table-tool-die');
                if (hasRolledWithCurrentSettings) {
                    const finalFace = diceMemory.lastRollFaces[dieNumber];
                    dieElement.setAttribute('aria-label', 'Die ' + (dieNumber + 1) + ': ' + finalFace);
                    dieElement.textContent = String(finalFace);
                } else {
                    dieElement.classList.add('table-tool-die-unrolled');
                    dieElement.textContent = '–';
                    dieElement.setAttribute('aria-label', 'Die ' + (dieNumber + 1) + ': not rolled yet');
                }
                diceGridElement.appendChild(dieElement);
            }

            if (hasRolledWithCurrentSettings) {
                const rollTotal = diceMemory.lastRollFaces.reduce(function addFace(runningTotal, face) {
                    return runningTotal + face;
                }, 0);
                totalElement.textContent = 'Total ' + rollTotal;
                rollCaptionElement.textContent =
                    'Roll ' + diceMemory.rollNumber + ' · ' +
                    diceMemory.diceCount + (diceMemory.diceCount === 1 ? ' die' : ' dice') +
                    ' with ' + diceMemory.dieSideCount + ' sides';
            } else {
                totalElement.textContent = '';
                rollCaptionElement.textContent = 'Tap Roll';
            }
            totalElement.hidden = !hasRolledWithCurrentSettings;

            // Farkle: what the roll is worth, set aside every scoring die (the scorekeeper's Farkle guide).
            const showFarkle = isFarkle && hasRolledWithCurrentSettings && diceMemory.dieSideCount === 6;
            farkleLineElement.hidden = !showFarkle;
            if (showFarkle) totalElement.hidden = true; // a dice total means nothing in Farkle
            if (showFarkle) {
                const reading = readFarkleRoll(diceMemory.lastRollFaces);
                farkleLineElement.textContent = !reading.scores
                    ? 'Farkle! No scoring dice'
                    : (reading.combo ? reading.combo + ' ' : '') + 'Scoring dice: ' + reading.points.toLocaleString('en-US') + ' points';
                farkleLineElement.classList.toggle('is-farkle', !reading.scores);
            }

            if (diceMemory.recentRollTotals.length > 0) {
                historyElement.textContent = 'Recent totals: ' + diceMemory.recentRollTotals.join(', ');
                historyElement.hidden = false;
            } else {
                historyElement.textContent = '';
                historyElement.hidden = true;
            }
        }

        showDiceResult();
        return function cleanUpDiceTool() {};
    }

    /* ========================================================================
     *  Section 7 — Tool: Coin
     * ======================================================================== */

    /**
     * Renders the coin flipper.
     * @param {HTMLElement} rootElement
     * @returns {Function} A clean-up function (nothing to clean up for the coin).
     */
    function renderCoinTool(rootElement) {
        const coinMemory = sessionMemory.coin;

        /* ----- Result area ----- */
        const displayElement = createElementWithClass('section', 'table-tool-display');
        const resultElement = createElementWithClass('div', 'table-tool-result-large');
        resultElement.setAttribute('aria-live', 'polite');
        const flipCaptionElement = createElementWithClass('div', 'table-tool-result-caption');

        const tallyRowElement = createElementWithClass('div', 'table-tool-tally-row');
        const headsTally = createTally('Heads');
        const tailsTally = createTally('Tails');
        tallyRowElement.appendChild(headsTally.element);
        tallyRowElement.appendChild(tailsTally.element);

        displayElement.appendChild(resultElement);
        displayElement.appendChild(flipCaptionElement);
        displayElement.appendChild(tallyRowElement);

        /* ----- Controls ----- */
        const controlsElement = createElementWithClass('section', 'table-tool-controls');
        const flipButton = createButton('Flip', 'table-tool-button-primary table-tool-button-large', flipTheCoin);
        const clearCountButton = createButton('Clear count', '', function handleClearCountTap() {
            coinMemory.headsCount = 0;
            coinMemory.tailsCount = 0;
            coinMemory.lastResult = null;
            showCoinResult();
        });
        controlsElement.appendChild(flipButton);
        controlsElement.appendChild(clearCountButton);

        rootElement.appendChild(displayElement);
        rootElement.appendChild(controlsElement);

        /* ----- Behavior ----- */

        function createTally(labelText) {
            const tallyElement = createElementWithClass('div', 'table-tool-tally');
            const numberElement = createElementWithClass('div', 'table-tool-tally-number', '0');
            const labelElement = createElementWithClass('div', 'table-tool-tally-label', labelText);
            tallyElement.appendChild(numberElement);
            tallyElement.appendChild(labelElement);
            return { element: tallyElement, numberElement: numberElement };
        }

        function flipTheCoin() {
            const landedOnHeads = getFairRandomWholeNumberBelow(2) === 0;
            if (landedOnHeads) {
                coinMemory.headsCount += 1;
                coinMemory.lastResult = 'Heads';
            } else {
                coinMemory.tailsCount += 1;
                coinMemory.lastResult = 'Tails';
            }
            showCoinResult();
        }

        function showCoinResult() {
            const totalFlips = coinMemory.headsCount + coinMemory.tailsCount;
            if (coinMemory.lastResult) {
                resultElement.textContent = coinMemory.lastResult;
                flipCaptionElement.textContent = 'Flip ' + totalFlips;
            } else {
                resultElement.textContent = '';
                flipCaptionElement.textContent = 'Tap Flip';
            }
            resultElement.hidden = !coinMemory.lastResult;
            headsTally.numberElement.textContent = String(coinMemory.headsCount);
            tailsTally.numberElement.textContent = String(coinMemory.tailsCount);
            clearCountButton.disabled = totalFlips === 0;
        }

        showCoinResult();
        return function cleanUpCoinTool() {};
    }

    /* ========================================================================
     *  Section 8 — Tool: Who goes first?
     * ======================================================================== */

    /**
     * Renders the first player picker. With players from a running game it
     * picks one of them; otherwise the user says how many people are playing
     * and it picks "Player N".
     *
     * A pick is made straight away when the tool opens, because that is the
     * answer the user came for.
     *
     * @param {HTMLElement} rootElement
     * @param {Array} players   The prepared player list (may be empty).
     * @returns {Function} A clean-up function (nothing to clean up here).
     */
    function renderFirstPlayerTool(rootElement, players) {
        const firstPlayerMemory = sessionMemory.firstPlayer;
        const gameHasPlayers = players.length > 0;
        const FirstPick = window.FirstPick;
        let shown = null;

        /* ----- The mini game: one of five, drawn by first-pick.js (shared with House Rules) ----- */
        const feltElement = createElementWithClass('section', 'table-tool-first-pick');
        const controlsElement = createElementWithClass('section', 'table-tool-controls');

        function currentPlayers() {
            if (gameHasPlayers) return players.map(function toPickPlayer(player) { return { name: player.name, color: player.color }; });
            const list = [];
            for (let seat = 1; seat <= firstPlayerMemory.typedPlayerCount; seat += 1) list.push({ name: 'Player ' + seat, color: '' });
            return list;
        }

        const kindChoices = [{ value: 'random', label: '🎁 Surprise' }].concat((FirstPick ? FirstPick.KINDS : []).map(function describeKind(kind) {
            return { value: kind.id, label: kind.icon + ' ' + kind.short };
        }));
        const kindRow = createChoiceRow({
            accessibleLabel: 'Which game picks who goes first',
            choices: kindChoices,
            selectedValue: firstPlayerMemory.kind || 'random',
            handleChoice: function handleKindChoice(chosenKind) {
                firstPlayerMemory.kind = chosenKind;
                playOne();
            }
        });

        const playButton = createButton('Play again', 'table-tool-button-primary table-tool-button-large', playOne);
        controlsElement.appendChild(playButton);
        kindRow.element.classList.add('table-tool-first-pick-kinds');
        controlsElement.appendChild(createLabelledField('Pick with', kindRow.element));

        /* Says when the game that was picked can't be used with this many people, instead of quietly playing another. */
        const fitNote = createElementWithClass('p', 'table-tool-message', '');
        fitNote.hidden = true;
        controlsElement.appendChild(fitNote);
        if (gameHasPlayers) {
            controlsElement.appendChild(createElementWithClass('p', 'table-tool-message',
                'Choosing from the ' + players.length + (players.length === 1 ? ' player' : ' players') + ' in this game.'));
        } else {
            const peopleCountStepper = createNumberStepper({
                accessibleLabel: 'How many people are playing',
                minimum: MINIMUM_TYPED_PLAYER_COUNT,
                maximum: MAXIMUM_TYPED_PLAYER_COUNT,
                startingValue: firstPlayerMemory.typedPlayerCount,
                handleChange: function handlePeopleCountChange(newPeopleCount) {
                    firstPlayerMemory.typedPlayerCount = newPeopleCount;
                    playOne();
                }
            });
            controlsElement.appendChild(createLabelledField('How many people?', peopleCountStepper.element));
        }

        rootElement.appendChild(feltElement);
        rootElement.appendChild(controlsElement);

        function playOne() {
            if (shown) shown.stop();
            const pickPlayers = currentPlayers();
            if (!FirstPick || pickPlayers.length < 2) {
                feltElement.innerHTML = '';
                const only = pickPlayers[0] ? pickPlayers[0].name : 'Player 1';
                feltElement.appendChild(createElementWithClass('div', 'table-tool-placeholder', only + ' goes first'));
                return;
            }
            const fits = FirstPick.kindsFor(pickPlayers.length).some(function kindFits(kind) { return kind.id === firstPlayerMemory.kind; });
            const wanted = FirstPick.KINDS.find(function isWanted(kind) { return kind.id === firstPlayerMemory.kind; });
            fitNote.hidden = fits || !wanted;
            if (wanted && !fits) fitNote.textContent = wanted.name + ' is for ' + wanted.min + ' to ' + wanted.max + ' people, so with ' + pickPlayers.length + ' a different one was used.';
            const result = FirstPick.play(fits ? firstPlayerMemory.kind : 'random', pickPlayers.length);
            /* At a real table the result just stays up; Play again sits under it. */
            shown = FirstPick.show(feltElement, result, pickPlayers, { auto: 0, go: false });
        }

        playOne();
        return function cleanUpFirstPlayerTool() {
            if (shown) shown.stop();
        };
    }

    /* ========================================================================
     *  Section 9 — Tool: Countdown timer
     * ======================================================================== */

    /**
     * Renders the countdown timer.
     *
     * How time is kept: when the timer starts, it records the wall-clock
     * moment it should finish (finishTimestamp). Every refresh simply
     * compares Date.now() with that moment. If the phone locks or the browser
     * goes to the background for a while, the next refresh still shows the
     * correct remaining time, and finishes immediately if it has passed.
     *
     * @param {HTMLElement} rootElement
     * @returns {Function} A clean-up function that stops the timer and
     *                     releases the screen wake lock.
     */
    function renderTimerTool(rootElement) {
        const timerMemory = sessionMemory.timer;

        /* ----- Timer state ----- */
        const timerState = {
            isRunning: false,
            hasStartedSinceReset: false,       // False until Start is tapped after a reset or preset.
            hasFinished: false,                // True once the countdown reached zero.
            finishTimestamp: 0,                // Date.now() value at which a running timer reaches zero.
            remainingMillisecondsWhileStopped: timerMemory.chosenDurationInSeconds * 1000
        };
        let displayRefreshIntervalIdentifier = null;
        let screenWakeLock = null;             // The WakeLockSentinel while the screen is held on.
        let soundPlayer = null;                // The AudioContext, created on the first Start tap.
        let hasBeenCleanedUp = false;

        /* ----- Result area ----- */
        const displayElement = createElementWithClass('section', 'table-tool-display');
        const digitsElement = createElementWithClass('div', 'table-tool-timer-digits');
        digitsElement.setAttribute('role', 'timer');
        const statusElement = createElementWithClass('div', 'table-tool-timer-status');
        statusElement.setAttribute('aria-live', 'polite');
        displayElement.appendChild(digitsElement);
        displayElement.appendChild(statusElement);

        /* ----- Controls ----- */
        const controlsElement = createElementWithClass('section', 'table-tool-controls');

        const startAndPauseButton = createButton('Start', 'table-tool-button-primary table-tool-button-large', handleStartOrPauseTap);
        const resetButton = createButton('Reset', '', resetTimer);

        const subtractTimeButton = createButton('− 15 s', '', function handleSubtractTimeTap() {
            adjustRemainingTimeBy(-TIMER_ADJUSTMENT_STEP_IN_SECONDS);
        });
        subtractTimeButton.setAttribute('aria-label', 'Subtract 15 seconds');
        const addTimeButton = createButton('+ 15 s', '', function handleAddTimeTap() {
            adjustRemainingTimeBy(TIMER_ADJUSTMENT_STEP_IN_SECONDS);
        });
        addTimeButton.setAttribute('aria-label', 'Add 15 seconds');

        const presetRow = createChoiceRow({
            accessibleLabel: 'Timer length',
            choices: TIMER_PRESETS_IN_SECONDS.map(function describePreset(preset) {
                return { value: preset.seconds, label: preset.label };
            }),
            selectedValue: timerMemory.chosenDurationInSeconds,
            handleChoice: function handlePresetChoice(presetSeconds) {
                timerMemory.chosenDurationInSeconds = presetSeconds;
                resetTimer();
            }
        });

        const startButtonRow = createElementWithClass('div', 'table-tool-button-row');
        startButtonRow.appendChild(startAndPauseButton);
        const adjustmentRow = createElementWithClass('div', 'table-tool-button-row');
        adjustmentRow.appendChild(subtractTimeButton);
        adjustmentRow.appendChild(addTimeButton);
        adjustmentRow.appendChild(resetButton);

        controlsElement.appendChild(startButtonRow);
        controlsElement.appendChild(adjustmentRow);
        controlsElement.appendChild(createLabelledField('Timer length', presetRow.element));

        rootElement.appendChild(displayElement);
        rootElement.appendChild(controlsElement);

        /* ----- Reading the time ----- */

        function getRemainingMilliseconds() {
            if (timerState.isRunning) {
                return Math.max(0, timerState.finishTimestamp - Date.now());
            }
            return timerState.remainingMillisecondsWhileStopped;
        }

        /* ----- Button handlers ----- */

        function handleStartOrPauseTap() {
            if (timerState.isRunning) {
                pauseTimer();
            } else {
                // Sound must be prepared inside the tap itself, or iOS Safari keeps it muted.
                prepareSoundDuringTap();
                startTimer();
            }
        }

        function startTimer() {
            if (timerState.hasFinished || timerState.remainingMillisecondsWhileStopped <= 0) {
                // Starting again after "Time!" begins a fresh countdown of the chosen length.
                timerState.remainingMillisecondsWhileStopped = timerMemory.chosenDurationInSeconds * 1000;
                timerState.hasFinished = false;
            }
            timerState.finishTimestamp = Date.now() + timerState.remainingMillisecondsWhileStopped;
            timerState.isRunning = true;
            timerState.hasStartedSinceReset = true;
            startDisplayRefresh();
            requestScreenWakeLock();
            refreshTimerDisplay();
        }

        function pauseTimer() {
            timerState.remainingMillisecondsWhileStopped = getRemainingMilliseconds();
            timerState.isRunning = false;
            stopDisplayRefresh();
            releaseScreenWakeLock();
            refreshTimerDisplay();
        }

        function resetTimer() {
            timerState.isRunning = false;
            timerState.hasFinished = false;
            timerState.hasStartedSinceReset = false;
            timerState.remainingMillisecondsWhileStopped = timerMemory.chosenDurationInSeconds * 1000;
            stopDisplayRefresh();
            releaseScreenWakeLock();
            refreshTimerDisplay();
        }

        /**
         * Adds or removes time. Before the timer has been started, this also
         * changes the chosen length, so Reset returns to the adjusted length.
         * @param {number} secondsToAdd   Negative to remove time.
         */
        function adjustRemainingTimeBy(secondsToAdd) {
            const millisecondsToAdd = secondsToAdd * 1000;
            const longestAllowedMilliseconds = LONGEST_TIMER_DURATION_IN_SECONDS * 1000;

            if (timerState.isRunning) {
                const newRemainingMilliseconds = Math.min(
                    longestAllowedMilliseconds,
                    Math.max(0, getRemainingMilliseconds() + millisecondsToAdd)
                );
                timerState.finishTimestamp = Date.now() + newRemainingMilliseconds;
                refreshTimerDisplay();
                return;
            }

            if (timerState.hasFinished) {
                // After "Time!", adding time sets up a new short countdown from zero.
                timerState.hasFinished = false;
                timerState.remainingMillisecondsWhileStopped = 0;
            }

            const shortestAllowedMilliseconds = timerState.hasStartedSinceReset
                ? 0
                : SHORTEST_TIMER_DURATION_IN_SECONDS * 1000;
            timerState.remainingMillisecondsWhileStopped = Math.min(
                longestAllowedMilliseconds,
                Math.max(shortestAllowedMilliseconds, timerState.remainingMillisecondsWhileStopped + millisecondsToAdd)
            );

            if (!timerState.hasStartedSinceReset) {
                timerMemory.chosenDurationInSeconds = Math.round(timerState.remainingMillisecondsWhileStopped / 1000);
            }
            refreshTimerDisplay();
        }

        /* ----- Refreshing the display ----- */

        function startDisplayRefresh() {
            stopDisplayRefresh();
            displayRefreshIntervalIdentifier = window.setInterval(refreshTimerDisplay, TIMER_DISPLAY_REFRESH_INTERVAL_IN_MILLISECONDS);
        }

        function stopDisplayRefresh() {
            if (displayRefreshIntervalIdentifier !== null) {
                window.clearInterval(displayRefreshIntervalIdentifier);
                displayRefreshIntervalIdentifier = null;
            }
        }

        function refreshTimerDisplay() {
            // If the application removed this tool from the page without
            // calling close(), stop quietly so nothing keeps running unseen.
            if (!rootElement.isConnected) {
                cleanUpTimerTool();
                return;
            }

            const remainingMilliseconds = getRemainingMilliseconds();

            if (timerState.isRunning && remainingMilliseconds <= 0) {
                finishTimer();
                return;
            }

            if (timerState.hasFinished) {
                digitsElement.textContent = 'Time!';
                digitsElement.classList.add('table-tool-timer-finished');
                statusElement.textContent = 'Time is up';
            } else {
                // Round up, so "00:00" only appears at the very end.
                const remainingWholeSeconds = Math.ceil(remainingMilliseconds / 1000);
                digitsElement.textContent = formatSecondsAsMinutesAndSeconds(remainingWholeSeconds);
                digitsElement.classList.remove('table-tool-timer-finished');
                if (timerState.isRunning) {
                    statusElement.textContent = 'Running';
                } else if (timerState.hasStartedSinceReset) {
                    statusElement.textContent = 'Paused';
                } else {
                    statusElement.textContent = 'Ready';
                }
            }

            if (timerState.isRunning) {
                startAndPauseButton.textContent = 'Pause';
            } else if (timerState.hasFinished) {
                startAndPauseButton.textContent = 'Start again';
            } else if (timerState.hasStartedSinceReset) {
                startAndPauseButton.textContent = 'Resume';
            } else {
                startAndPauseButton.textContent = 'Start';
            }

            // Highlight a preset only while the chosen length exactly matches it.
            presetRow.showSelectedValue(timerMemory.chosenDurationInSeconds);
        }

        function finishTimer() {
            timerState.isRunning = false;
            timerState.hasFinished = true;
            timerState.remainingMillisecondsWhileStopped = 0;
            stopDisplayRefresh();
            releaseScreenWakeLock();
            refreshTimerDisplay();
            vibrateForFinish();
            playFinishedBeep();
        }

        /* ----- Vibration and sound ----- */

        function vibrateForFinish() {
            try {
                if (typeof navigator.vibrate === 'function') {
                    navigator.vibrate(TIMER_FINISHED_VIBRATION_PATTERN);
                }
            } catch (vibrationError) {
                // Some browsers (for example iOS Safari) have no vibration; that is fine.
            }
        }

        /**
         * Creates (or wakes up) the sound player. This must run inside the
         * Start tap: iOS Safari only lets a page make sound once a person has
         * tapped something, and a short silent sound "unlocks" it for later.
         */
        function prepareSoundDuringTap() {
            try {
                const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
                if (!AudioContextConstructor) {
                    return;
                }
                if (!soundPlayer) {
                    soundPlayer = new AudioContextConstructor();
                }
                if (soundPlayer.state !== 'running') {
                    // iPhones report "interrupted", not "suspended", after a lock or a call.
                    const waking = soundPlayer.resume();
                    if (waking && waking.catch) { waking.catch(function ignore() {}); }
                }
                // Play a silent, very short sound to unlock audio on iOS.
                const silentOscillator = soundPlayer.createOscillator();
                const silentVolume = soundPlayer.createGain();
                silentVolume.gain.value = 0;
                silentOscillator.connect(silentVolume);
                silentVolume.connect(soundPlayer.destination);
                silentOscillator.start();
                silentOscillator.stop(soundPlayer.currentTime + 0.01);
            } catch (soundError) {
                soundPlayer = null;
            }
        }

        /**
         * Plays three short beeps. Each beep fades in and out over a few
         * milliseconds so it does not click.
         */
        function playFinishedBeep() {
            if (!soundPlayer) {
                return;
            }
            try {
                if (soundPlayer.state !== 'running') {
                    // iPhones report "interrupted", not "suspended", after a lock or a call.
                    const waking = soundPlayer.resume();
                    if (waking && waking.catch) { waking.catch(function ignore() {}); }
                }
                const beepPitchInHertz = 880;
                const beepLengthInSeconds = 0.18;
                const gapBetweenBeepsInSeconds = 0.12;
                const beepVolume = 0.35;
                const numberOfBeeps = 3;
                const firstBeepStartTime = soundPlayer.currentTime + 0.02;

                for (let beepNumber = 0; beepNumber < numberOfBeeps; beepNumber += 1) {
                    const beepStartTime = firstBeepStartTime + beepNumber * (beepLengthInSeconds + gapBetweenBeepsInSeconds);
                    const beepEndTime = beepStartTime + beepLengthInSeconds;

                    const toneGenerator = soundPlayer.createOscillator();
                    toneGenerator.type = 'sine';
                    toneGenerator.frequency.value = beepPitchInHertz;

                    const volumeControl = soundPlayer.createGain();
                    volumeControl.gain.setValueAtTime(0.0001, beepStartTime);
                    volumeControl.gain.exponentialRampToValueAtTime(beepVolume, beepStartTime + 0.01);
                    volumeControl.gain.setValueAtTime(beepVolume, beepEndTime - 0.02);
                    volumeControl.gain.exponentialRampToValueAtTime(0.0001, beepEndTime);

                    toneGenerator.connect(volumeControl);
                    volumeControl.connect(soundPlayer.destination);
                    toneGenerator.start(beepStartTime);
                    toneGenerator.stop(beepEndTime + 0.01);
                }
            } catch (soundError) {
                // Sound is a nice extra; the visible "Time!" is the real signal.
            }
        }

        /* ----- Keeping the screen on ----- */

        function requestScreenWakeLock() {
            try {
                if (!navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') {
                    return;
                }
                if (screenWakeLock) {
                    return;
                }
                navigator.wakeLock.request('screen').then(function handleWakeLockGranted(grantedWakeLock) {
                    // The timer may have been paused while the request was pending.
                    if (!timerState.isRunning || hasBeenCleanedUp) {
                        grantedWakeLock.release().catch(function ignoreReleaseError() {});
                        return;
                    }
                    screenWakeLock = grantedWakeLock;
                    screenWakeLock.addEventListener('release', function handleWakeLockReleased() {
                        if (screenWakeLock === grantedWakeLock) {
                            screenWakeLock = null;
                        }
                    });
                }).catch(function ignoreWakeLockRefusal() {
                    // Refused (for example low battery mode); the timer still works.
                });
            } catch (wakeLockError) {
                // Wake lock is not available in this browser.
            }
        }

        function releaseScreenWakeLock() {
            if (!screenWakeLock) {
                return;
            }
            const wakeLockToRelease = screenWakeLock;
            screenWakeLock = null;
            try {
                wakeLockToRelease.release().catch(function ignoreReleaseError() {});
            } catch (releaseError) {
                // Already released.
            }
        }

        /**
         * When the person comes back to the page: refresh immediately (the
         * timer may have finished while they were away), and ask for the
         * wake lock again, because browsers drop it when a page is hidden.
         */
        function handleVisibilityChange() {
            if (document.visibilityState !== 'visible') {
                return;
            }
            refreshTimerDisplay();
            if (timerState.isRunning) {
                requestScreenWakeLock();
            }
        }
        document.addEventListener('visibilitychange', handleVisibilityChange);

        /* ----- Clean up ----- */

        function cleanUpTimerTool() {
            if (hasBeenCleanedUp) {
                return;
            }
            hasBeenCleanedUp = true;
            timerState.isRunning = false;
            stopDisplayRefresh();
            releaseScreenWakeLock();
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            if (soundPlayer && typeof soundPlayer.close === 'function') {
                try {
                    soundPlayer.close();
                } catch (closeError) {
                    // Already closed.
                }
            }
            soundPlayer = null;
        }

        refreshTimerDisplay();
        /* Lets the sheet stay alive (hidden) while the countdown runs, so Close does not stop it. */
        cleanUpTimerTool.busy = function timerIsRunning() { return timerState.isRunning && !hasBeenCleanedUp; };
        return cleanUpTimerTool;
    }

    /* ========================================================================
     *  Section 10 — Tool: Make teams
     * ======================================================================== */

    /**
     * Renders the team maker. Uses the game's players, or names the user
     * types (separated by commas or new lines) when no game is running.
     *
     * Teams are balanced: sizes never differ by more than one person, and
     * which teams receive the extra people is also random.
     *
     * @param {HTMLElement} rootElement
     * @param {Array} players   The prepared player list (may be empty).
     * @returns {Function} A clean-up function (nothing to clean up here).
     */
    function renderTeamsTool(rootElement, players) {
        const teamsMemory = sessionMemory.teams;
        const gameHasPlayers = players.length > 0;
        let teamsHaveBeenMade = false;

        /* ----- Result area ----- */
        const displayElement = createElementWithClass('section', 'table-tool-display');
        displayElement.setAttribute('aria-live', 'polite');
        const teamListElement = createElementWithClass('div', 'table-tool-team-list');
        const resultMessageElement = createElementWithClass('div', 'table-tool-placeholder');
        displayElement.appendChild(teamListElement);
        displayElement.appendChild(resultMessageElement);

        /* ----- Controls ----- */
        const controlsElement = createElementWithClass('section', 'table-tool-controls');
        const makeTeamsButton = createButton('Make teams', 'table-tool-button-primary table-tool-button-large', makeTeams);

        const teamCountChoices = [];
        for (let teamCount = MINIMUM_TEAM_COUNT; teamCount <= MAXIMUM_TEAM_COUNT; teamCount += 1) {
            teamCountChoices.push({ value: teamCount, label: String(teamCount) });
        }
        const teamCountRow = createChoiceRow({
            accessibleLabel: 'Number of teams',
            choices: teamCountChoices,
            selectedValue: teamsMemory.teamCount,
            handleChoice: function handleTeamCountChoice(chosenTeamCount) {
                if (chosenTeamCount === teamsMemory.teamCount) {
                    return;
                }
                teamsMemory.teamCount = chosenTeamCount;
                // Once teams are on screen, changing the count re-deals right away.
                if (teamsHaveBeenMade) {
                    makeTeams();
                }
            }
        });

        controlsElement.appendChild(makeTeamsButton);
        controlsElement.appendChild(createLabelledField('Number of teams', teamCountRow.element));

        let namesInputElement = null;
        if (gameHasPlayers) {
            controlsElement.appendChild(createElementWithClass(
                'p',
                'table-tool-message',
                'Splitting the ' + players.length + (players.length === 1 ? ' player' : ' players') + ' in this game.'
            ));
        } else {
            namesInputElement = createElementWithClass('textarea', 'table-tool-text-input');
            namesInputElement.setAttribute('aria-label', 'Names, separated by commas');
            namesInputElement.setAttribute('autocapitalize', 'words');
            namesInputElement.setAttribute('autocomplete', 'off');
            namesInputElement.setAttribute('spellcheck', 'false');
            namesInputElement.placeholder = 'Ana, Ben, Cara, Dev';
            namesInputElement.value = teamsMemory.typedNamesText;
            namesInputElement.addEventListener('input', function rememberTypedNames() {
                teamsMemory.typedNamesText = namesInputElement.value;
            });
            controlsElement.appendChild(createLabelledField('Names (separate with commas)', namesInputElement));
        }

        rootElement.appendChild(displayElement);
        rootElement.appendChild(controlsElement);

        /* ----- Behavior ----- */

        /**
         * Returns everyone to be split, as { name, color, textColor } objects.
         * Typed names have no color and are shown on the neutral surface.
         */
        function gatherPeopleToSplit() {
            if (gameHasPlayers) {
                return players;
            }
            return teamsMemory.typedNamesText
                .split(/[,\n]/)
                .map(function trimName(typedName) {
                    return typedName.trim();
                })
                .filter(function nameIsNotEmpty(typedName) {
                    return typedName !== '';
                })
                .map(function describeTypedPerson(typedName) {
                    return { name: typedName, color: '', textColor: '' };
                });
        }

        function makeTeams() {
            const peopleToSplit = gatherPeopleToSplit();
            const teamCount = teamsMemory.teamCount;

            if (peopleToSplit.length < teamCount) {
                teamsHaveBeenMade = false;
                teamListElement.textContent = '';
                teamListElement.hidden = true;
                resultMessageElement.hidden = false;
                resultMessageElement.textContent = peopleToSplit.length === 0
                    ? 'Type some names, then tap Make teams.'
                    : 'Need at least ' + teamCount + ' names for ' + teamCount + ' teams.';
                makeTeamsButton.textContent = 'Make teams';
                return;
            }

            // Shuffle the people, and separately shuffle the order in which
            // teams are dealt to, so the extra people land on random teams.
            const shuffledPeople = createShuffledCopy(peopleToSplit);
            const teamIndexes = [];
            for (let teamIndex = 0; teamIndex < teamCount; teamIndex += 1) {
                teamIndexes.push(teamIndex);
            }
            const dealingOrder = createShuffledCopy(teamIndexes);

            const teams = teamIndexes.map(function createEmptyTeam() {
                return [];
            });
            shuffledPeople.forEach(function dealPersonToTeam(person, personPosition) {
                teams[dealingOrder[personPosition % teamCount]].push(person);
            });

            teamsHaveBeenMade = true;
            showTeams(teams);
            makeTeamsButton.textContent = 'Shuffle again';
        }

        function showTeams(teams) {
            teamListElement.textContent = '';
            teamListElement.hidden = false;
            resultMessageElement.hidden = true;

            teams.forEach(function showOneTeam(teamMembers, teamIndex) {
                const teamElement = createElementWithClass('div', 'table-tool-team');

                const headingElement = createElementWithClass('h3', 'table-tool-team-heading', 'Team ' + (teamIndex + 1) + ' ');
                const countElement = createElementWithClass(
                    'span',
                    'table-tool-team-heading-count',
                    '· ' + teamMembers.length + (teamMembers.length === 1 ? ' person' : ' people')
                );
                headingElement.appendChild(countElement);
                teamElement.appendChild(headingElement);

                const memberListElement = createElementWithClass('ul', 'table-tool-team-members');
                teamMembers.forEach(function showMember(member) {
                    const chipElement = createElementWithClass('li', 'table-tool-member-chip', member.name);
                    if (member.color) {
                        chipElement.style.background = member.color;
                        chipElement.style.color = member.textColor;
                    }
                    memberListElement.appendChild(chipElement);
                });
                teamElement.appendChild(memberListElement);

                teamListElement.appendChild(teamElement);
            });
        }

        // With a running game, make teams straight away; typed names wait for a tap.
        if (gameHasPlayers) {
            makeTeams();
        } else {
            teamListElement.hidden = true;
            resultMessageElement.textContent = 'Type names, then tap Make teams.';
        }

        return function cleanUpTeamsTool() {};
    }

    /* ========================================================================
     *  Chess clock
     *
     *  Each player has the same amount of time for the whole game. Tap your
     *  own half after your move: your clock stops (gaining any extra seconds
     *  per move) and your opponent's starts. Time is always worked out from
     *  the wall clock, as in the countdown timer. Running out loses, the same
     *  rule House Rules plays by.
     * ======================================================================== */

    function renderChessClockTool(rootElement, players) {
        const clockMemory = sessionMemory.chessClock;
        const names = [
            (players[0] && players[0].name) || 'White',
            (players[1] && players[1].name) || 'Black'
        ];
        const clockState = { left: [0, 0], running: null, since: 0, out: null, started: false, base: 0, increment: 0 };
        let refreshIdentifier = null;
        let hasBeenCleanedUp = false;

        function parseControl(control) {
            const match = /^(\d+)\+(\d+)$/.exec(control) || [null, '10', '0'];
            return { base: Number(match[1]) * 60000, increment: Number(match[2]) * 1000 };
        }

        // Side 1 (black) sits at the top, turned to face the far side of the table.
        const sideButtons = [0, 1].map(function makeSide(side) {
            const button = createElementWithClass('button', 'table-tool-chess-side' + (side === 1 ? ' is-top' : ''));
            button.type = 'button';
            button.appendChild(createElementWithClass('div', 'table-tool-chess-name'));
            const digits = createElementWithClass('div', 'table-tool-chess-digits');
            digits.setAttribute('role', 'timer');
            button.appendChild(digits);
            const stateLine = createElementWithClass('div', 'table-tool-chess-state');
            stateLine.setAttribute('aria-live', 'polite');
            button.appendChild(stateLine);
            button.addEventListener('click', function handleSideTap() { pressClock(side); });
            return button;
        });

        const middle = createElementWithClass('section', 'table-tool-chess-middle');
        const buttonRow = createElementWithClass('div', 'table-tool-button-row');
        const pauseButton = createButton('Pause', '', togglePause);
        const resetButton = createButton('Reset', '', resetClock);
        buttonRow.appendChild(pauseButton);
        buttonRow.appendChild(resetButton);
        const controlRow = createChoiceRow({
            accessibleLabel: 'Time for each player',
            choices: CHESS_CLOCK_CONTROLS,
            selectedValue: clockMemory.control,
            handleChoice: function handleControlChoice(control) {
                clockMemory.control = control;
                resetClock();
            }
        });
        middle.appendChild(buttonRow);
        middle.appendChild(createLabelledField('Time for each player (+ seconds added per move)', controlRow.element));

        rootElement.appendChild(sideButtons[1]);
        rootElement.appendChild(middle);
        rootElement.appendChild(sideButtons[0]);

        function timeLeft(side) {
            return clockState.left[side] - (clockState.running === side ? Date.now() - clockState.since : 0);
        }

        function formatClock(milliseconds) {
            const seconds = Math.ceil(Math.max(0, milliseconds) / 1000);
            return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
        }

        function resetClock() {
            const control = parseControl(clockMemory.control);
            clockState.base = control.base;
            clockState.increment = control.increment;
            clockState.left = [control.base, control.base];
            clockState.running = null;
            clockState.out = null;
            clockState.started = false;
            stopRefresh();
            refresh();
        }

        /** Tapping your half ends your turn. Before the start, White's tap is free and starts Black's clock. */
        function pressClock(side) {
            if (clockState.out !== null) return;
            const now = Date.now();
            if (clockState.running === null && clockState.started) {
                // Paused: tapping the waiting side's half carries on.
                return;
            }
            if (clockState.running === null) {
                if (side !== 0) return;          // White moves first.
                clockState.started = true;
            } else if (clockState.running === side) {
                clockState.left[side] = timeLeft(side) + clockState.increment;
            } else {
                return;                          // Not your turn: your clock isn't running.
            }
            clockState.running = 1 - side;
            clockState.since = now;
            startRefresh();
            refresh();
        }

        function togglePause() {
            if (clockState.out !== null || !clockState.started) return;
            if (clockState.running !== null) {
                clockState.left[clockState.running] = timeLeft(clockState.running);
                clockState.pausedSide = clockState.running;
                clockState.running = null;
                stopRefresh();
            } else {
                clockState.running = clockState.pausedSide;
                clockState.since = Date.now();
                startRefresh();
            }
            refresh();
        }

        function refresh() {
            if (clockState.running !== null && timeLeft(clockState.running) <= 0) {
                clockState.out = clockState.running;
                clockState.left[clockState.running] = 0;
                clockState.running = null;
                stopRefresh();
                try { if (navigator.vibrate) navigator.vibrate(TIMER_FINISHED_VIBRATION_PATTERN); } catch (vibrateError) { /* optional */ }
            }
            const paused = clockState.started && clockState.running === null && clockState.out === null;
            pauseButton.textContent = paused ? 'Carry on' : 'Pause';
            pauseButton.disabled = !clockState.started || clockState.out !== null;
            [0, 1].forEach(function drawSide(side) {
                const button = sideButtons[side];
                const left = timeLeft(side);
                const running = clockState.running === side;
                const low = running && left <= CHESS_CLOCK_LOW_TIME_IN_MILLISECONDS;
                const out = clockState.out === side;
                button.classList.toggle('is-running', running && !low);
                button.classList.toggle('is-low', low);
                button.classList.toggle('is-out', out);
                button.children[0].textContent = names[side] + ' · ' + (side === 0 ? 'white' : 'black');
                button.children[1].textContent = formatClock(left);
                let words = '';
                if (out) words = 'Out of time · ' + names[1 - side] + ' wins';
                else if (!clockState.started) words = side === 0 ? 'Make your first move, then tap here' : '';
                else if (paused) words = 'Paused';
                else if (low) words = 'Low time · tap after your move';
                else if (running) words = 'Your move · tap here after it';
                button.children[2].textContent = words;
                button.setAttribute('aria-label', names[side] + ', ' + formatClock(left) + ' left' + (words ? ', ' + words : ''));
            });
        }

        function startRefresh() {
            if (refreshIdentifier === null) refreshIdentifier = setInterval(refresh, TIMER_DISPLAY_REFRESH_INTERVAL_IN_MILLISECONDS);
        }
        function stopRefresh() {
            if (refreshIdentifier !== null) { clearInterval(refreshIdentifier); refreshIdentifier = null; }
        }
        function handleVisibilityChange() { if (document.visibilityState === 'visible') refresh(); }
        document.addEventListener('visibilitychange', handleVisibilityChange);

        resetClock();

        function cleanUpChessClockTool() {
            if (hasBeenCleanedUp) return;
            hasBeenCleanedUp = true;
            stopRefresh();
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        }
        /* A chess game in progress (even paused) is kept when the sheet is closed. */
        cleanUpChessClockTool.busy = function clockIsInUse() { return clockState.started && clockState.out === null && !hasBeenCleanedUp; };
        return cleanUpChessClockTool;
    }

    /* ========================================================================
     *  Section 10b — Tool: Challenge cards (Ring Rush)
     *
     *  For families with a real ring-and-post toy (plays like Color Stack
     *  Challenge). Deals a challenge card: everyone sets up their rack like it
     *  (rings mixed on the first four posts, the last two empty), then races to
     *  sort every color onto a post of its own. Rings go on an empty post or on
     *  the same color. The same cards and look as House Rules' Ring Rush:
     *    Quick    five of each color, posts hold five.
     *    Classic  ten of each color (the real game), posts hold ten.
     *  Each color has its own shape so it works without telling colors apart.
     *  Start starts the race clock (counting up, from the wall clock), Stop
     *  freezes it. (House Rules issue 197: the old cards were a picture to copy.)
     * ======================================================================== */

    const RING_COLORS = [
        { name: 'red', shape: 'circle', fill: '#e5534b', ink: '#5a1512', mark: '<circle cx="5" cy="5" r="3.4"/>' },
        { name: 'yellow', shape: 'triangle', fill: '#f2cf6b', ink: '#5c4510', mark: '<path d="M5 1.4 L8.9 8.4 H1.1 Z"/>' },
        { name: 'green', shape: 'square', fill: '#59b36b', ink: '#123d1c', mark: '<rect x="1.9" y="1.9" width="6.2" height="6.2" rx=".6"/>' },
        { name: 'blue', shape: 'diamond', fill: '#4f8fe8', ink: '#0f2c57', mark: '<path d="M5 .9 L9.1 5 L5 9.1 L.9 5 Z"/>' }
    ];
    /** Rings of each color, colors per post and longest same-color run, as in House Rules (server/games/ring-rush.js). */
    const RING_LEVELS = { quick: { per: 5, minColors: 2, maxRun: 2 }, classic: { per: 10, minColors: 3, maxRun: 3 } };
    function ringLevel(level) { return RING_LEVELS[level] ? level : level === 'easy' ? 'quick' : 'classic'; }

    /** A new challenge card: six posts, each a list of color numbers from the bottom up. */
    function dealPatternCard(level) {
        const rule = RING_LEVELS[ringLevel(level)];
        for (let tries = 0; ; tries++) {
            const bag = [];
            for (let color = 0; color < 4; color++) for (let n = 0; n < rule.per; n++) bag.push(color);
            const mixed = createShuffledCopy(bag);
            const posts = [0, 1, 2, 3].map(function slicePost(index) { return mixed.slice(index * rule.per, (index + 1) * rule.per); }).concat([[], []]);
            const longestRun = Math.max.apply(null, posts.slice(0, 4).map(function runOf(post) {
                let best = 1, run = 1;
                for (let k = 1; k < post.length; k++) { run = post[k] === post[k - 1] ? run + 1 : 1; best = Math.max(best, run); }
                return best;
            }));
            const mixedEnough = posts.slice(0, 4).every(function isMixed(post) { return new Set(post).size >= rule.minColors; });
            if ((mixedEnough && longestRun <= rule.maxRun) || tries > 200) return posts;
        }
    }

    /** The card as a picture: a cream card, a base, six posts and the rings. */
    function drawPatternCard(posts, level) {
        const per = RING_LEVELS[ringLevel(level)].per;
        const ringHeight = per === 10 ? 18 : 30;
        const postsHeight = per * ringHeight + 18;
        const width = 360;
        const height = postsHeight + 30;
        const step = 56;
        const left = (width - step * 6) / 2;
        let inside = '<rect x="2" y="2" width="' + (width - 4) + '" height="' + (height - 4) + '" rx="18" fill="#fbf6ec" stroke="#e6dac4" stroke-width="3"/>';
        const baseY = height - 24;
        inside += '<rect x="14" y="' + baseY + '" width="' + (width - 28) + '" height="12" rx="6" fill="#d8cbb3"/>';
        posts.forEach(function drawPost(rings, postIndex) {
            const centerX = left + step * postIndex + step / 2;
            inside += '<rect x="' + (centerX - 4) + '" y="' + (baseY - postsHeight + 6) + '" width="8" height="' + (postsHeight - 6) + '" rx="4" fill="#d8cbb3"/>';
            rings.forEach(function drawRing(color, ringIndex) {
                const ring = RING_COLORS[color];
                const top = baseY - (ringIndex + 1) * ringHeight + 1;
                const markSize = ringHeight * 0.62;
                inside += '<rect x="' + (centerX - 23) + '" y="' + top + '" width="46" height="' + (ringHeight - 2) + '" rx="' + (ringHeight - 2) / 2 + '" fill="' + ring.fill + '"/>' +
                    '<svg x="' + (centerX - markSize / 2) + '" y="' + (top + (ringHeight - 2 - markSize) / 2) + '" width="' + markSize + '" height="' + markSize + '" viewBox="0 0 10 10" fill="' + ring.ink + '">' + ring.mark + '</svg>';
            });
        });
        return '<svg class="table-tool-ring-card" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + describePatternCard(posts) + '">' + inside + '</svg>';
    }

    function describePatternCard(posts) {
        return 'Challenge card. Set up your rack like this. ' + posts.map(function describePost(rings, postIndex) {
            return 'Post ' + (postIndex + 1) + ': ' + (rings.length ? rings.map(function nameRing(color) { return RING_COLORS[color].name + ' ' + RING_COLORS[color].shape; }).join(', ') + ' (top)' : 'empty');
        }).join('. ') + '.';
    }

    function renderPatternCardsTool(rootElement) {
        const cardMemory = sessionMemory.patternCards;
        if (!cardMemory.posts) cardMemory.posts = dealPatternCard(cardMemory.level);
        let refreshIdentifier = null;
        let hasBeenCleanedUp = false;

        const display = createElementWithClass('section', 'table-tool-display table-tool-ring-display');
        const cardHolder = createElementWithClass('div', 'table-tool-ring-card-holder');
        const cardLabel = createElementWithClass('div', 'table-tool-ring-label');
        const digits = createElementWithClass('div', 'table-tool-ring-digits');
        digits.setAttribute('role', 'timer');
        const statusLine = createElementWithClass('div', 'table-tool-timer-status');
        statusLine.setAttribute('aria-live', 'polite');
        display.appendChild(cardLabel);
        display.appendChild(cardHolder);
        display.appendChild(digits);
        display.appendChild(statusLine);

        const controls = createElementWithClass('div', 'table-tool-controls');
        const startButton = createButton('Start', 'table-tool-button-primary table-tool-button-large', toggleRace);
        const newCardButton = createButton('New card', '', dealNewCard);
        const levelRow = createChoiceRow({
            accessibleLabel: 'Card level',
            choices: [{ value: 'classic', label: 'Classic · 10 of each' }, { value: 'quick', label: 'Quick · 5 of each' }],
            selectedValue: ringLevel(cardMemory.level),
            handleChoice: function handleLevelChoice(level) {
                cardMemory.level = level;
                dealNewCard();
            }
        });
        levelRow.element.classList.add('table-tool-ring-levels');
        controls.appendChild(startButton);
        controls.appendChild(newCardButton);
        controls.appendChild(createLabelledField('Size', levelRow.element));
        rootElement.appendChild(display);
        rootElement.appendChild(controls);

        function elapsedMilliseconds() {
            if (cardMemory.startedAt === null) return 0;
            return (cardMemory.stoppedAt === null ? Date.now() : cardMemory.stoppedAt) - cardMemory.startedAt;
        }
        function formatRaceTime(milliseconds) {
            const tenths = Math.floor(milliseconds / 100);
            return formatSecondsAsMinutesAndSeconds(Math.floor(tenths / 10)).replace(/^0/, '') + '.' + (tenths % 10);
        }

        function dealNewCard() {
            cardMemory.posts = dealPatternCard(cardMemory.level);
            cardMemory.cardNumber += 1;
            cardMemory.startedAt = null;
            cardMemory.stoppedAt = null;
            stopRefresh();
            refresh();
        }

        /** Set up from the card, then Start starts the clock; Stop freezes it; after that, Start deals the next card. */
        function toggleRace() {
            if (cardMemory.startedAt === null) {
                cardMemory.startedAt = Date.now();
                cardMemory.stoppedAt = null;
                playAppSound('turn');
                try { if (navigator.vibrate) navigator.vibrate(40); } catch (vibrateError) { /* optional */ }
                startRefresh();
            } else if (cardMemory.stoppedAt === null) {
                cardMemory.stoppedAt = Date.now();
                playAppSound('win');
                stopRefresh();
            } else {
                dealNewCard();
                return;
            }
            refresh();
        }

        function refresh() {
            const started = cardMemory.startedAt !== null;
            const stopped = cardMemory.stoppedAt !== null;
            cardLabel.textContent = (ringLevel(cardMemory.level) === 'quick' ? 'Quick card' : 'Classic card') + ' · ' + (cardMemory.cardNumber + 1);
            cardHolder.innerHTML = drawPatternCard(cardMemory.posts, cardMemory.level);
            digits.textContent = formatRaceTime(elapsedMilliseconds());
            digits.classList.toggle('is-running', started && !stopped);
            startButton.textContent = !started ? 'Start' : !stopped ? 'Stop · sorted!' : 'Next card';
            if (!started) statusLine.textContent = 'Everyone sets up their rack like this card. Then tap Start.';
            else if (!stopped) statusLine.textContent = 'Go! Top ring only, onto the same color or an empty post.';
            else statusLine.textContent = 'Sorted in ' + formatRaceTime(elapsedMilliseconds()) + '. Record who was first.';
        }

        function startRefresh() {
            if (refreshIdentifier === null) refreshIdentifier = setInterval(refresh, 100);
        }
        function stopRefresh() {
            if (refreshIdentifier !== null) { clearInterval(refreshIdentifier); refreshIdentifier = null; }
        }
        function handleVisibilityChange() { if (document.visibilityState === 'visible') refresh(); }
        document.addEventListener('visibilitychange', handleVisibilityChange);

        if (cardMemory.startedAt !== null && cardMemory.stoppedAt === null) startRefresh();
        refresh();

        return function cleanUpPatternCardsTool() {
            if (hasBeenCleanedUp) return;
            hasBeenCleanedUp = true;
            stopRefresh();
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }

    /* ========================================================================
     *  Section 11 — Public interface: window.TableTools
     * ======================================================================== */

    /** Every tool, in menu order, with the function that draws it. */
    const TOOL_DEFINITIONS = [
        {
            key: 'dice',
            title: 'Dice',
            description: 'Roll 1 to 6 dice with 4, 6, 8, 10, 12 or 20 sides.',
            render: renderDiceTool
        },
        {
            key: 'coin',
            title: 'Coin flip',
            description: 'Heads or tails, with a running count.',
            render: renderCoinTool
        },
        {
            key: 'firstPlayer',
            title: 'Who goes first?',
            description: 'Spin, high card, dice, rock paper scissors or straws.',
            render: renderFirstPlayerTool
        },
        {
            key: 'timer',
            title: 'Timer',
            description: 'Countdown for turn limits and word games.',
            render: renderTimerTool
        },
        {
            key: 'chessClock',
            title: 'Chess clock',
            description: 'Two clocks: tap your side after your move. Running out loses.',
            render: renderChessClockTool
        },
        {
            key: 'patternCards',
            title: 'Challenge cards',
            description: 'Ring Rush: deal a Quick or Classic card to set up, then time the race to sort the colors.',
            render: renderPatternCardsTool
        },
        {
            key: 'teams',
            title: 'Make teams',
            description: 'Split players into balanced random teams.',
            render: renderTeamsTool
        }
    ];

    /**
     * Renders one tool into options.container, replacing whatever was there.
     *
     * @param {Object} options
     * @param {string} options.toolKey          One of the keys in TableTools.list.
     * @param {HTMLElement} options.container   An empty, full-screen element.
     * @param {Array} [options.players]         [ { identifier, name, color, textColor } ].
     * @returns {{ close: Function }}           close() stops the tool (optional to call).
     */
    function openTool(options) {
        const safeOptions = options || {};
        const containerElement = safeOptions.container;
        if (!containerElement || typeof containerElement.appendChild !== 'function') {
            throw new Error('TableTools.open needs options.container to be an HTML element.');
        }

        // Only one tool may be active at a time.
        if (cleanUpCurrentlyOpenTool) {
            cleanUpCurrentlyOpenTool();
            cleanUpCurrentlyOpenTool = null;
        }

        addStylesToPageOnce();
        containerElement.textContent = '';

        const rootElement = createElementWithClass('div', 'table-tool-root');
        const toolDefinition = TOOL_DEFINITIONS.find(function matchesRequestedKey(definition) {
            return definition.key === safeOptions.toolKey;
        });

        if (!toolDefinition) {
            const displayElement = createElementWithClass('section', 'table-tool-display');
            displayElement.appendChild(createElementWithClass('div', 'table-tool-placeholder', 'This tool is not available.'));
            rootElement.appendChild(displayElement);
            containerElement.appendChild(rootElement);
            return { close: function closeMissingTool() {} };
        }

        rootElement.setAttribute('data-table-tool', toolDefinition.key);
        // Attach the root first, so tools that check "is this still on the page?" see true.
        containerElement.appendChild(rootElement);

        const preparedPlayers = preparePlayerList(safeOptions.players);
        const cleanUpThisTool = toolDefinition.render(rootElement, preparedPlayers, safeOptions);

        let hasBeenClosed = false;
        function closeThisTool() {
            if (hasBeenClosed) {
                return;
            }
            hasBeenClosed = true;
            cleanUpThisTool();
            if (cleanUpCurrentlyOpenTool === closeThisTool) {
                cleanUpCurrentlyOpenTool = null;
            }
        }
        cleanUpCurrentlyOpenTool = closeThisTool;
        busyCheckOfOpenTool = typeof cleanUpThisTool.busy === 'function' ? cleanUpThisTool.busy : null;
        keyOfOpenTool = toolDefinition.key;

        return { close: closeThisTool };
    }

    window.TableTools = {
        list: TOOL_DEFINITIONS.map(function describeToolForMenu(definition) {
            return { key: definition.key, title: definition.title, description: definition.description };
        }),
        open: openTool,
        /* The key of the open tool while its timer or clock is in use, else null. */
        busy: function busyToolKey() { return cleanUpCurrentlyOpenTool && busyCheckOfOpenTool && busyCheckOfOpenTool() ? keyOfOpenTool : null; },
        /* Stops the open tool: its timers, listeners and screen wake lock. */
        close: function closeOpenTool() { if (cleanUpCurrentlyOpenTool) cleanUpCurrentlyOpenTool(); busyCheckOfOpenTool = null; keyOfOpenTool = null; }
    };
})();
