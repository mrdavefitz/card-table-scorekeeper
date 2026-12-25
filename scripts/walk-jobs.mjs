// Carries out every job in jobs.json the way a person would, on a small phone, a phone and a computer, in day and
// night, and fails if a job breaks, takes more taps than allowed, or its first button is below the first screen.
// Run: node scripts/walk-jobs.mjs (needs playwright-core and Chrome; CHROME=/path/to/chrome to pick one).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const root = resolve(import.meta.dirname, '..');
const { jobs } = JSON.parse(await readFile(join(root, 'jobs.json'), 'utf8'));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const server = createServer(async (request, response) => {
  let path = decodeURIComponent(request.url.split('?')[0]);
  if (path.endsWith('/')) path += 'index.html';
  const file = join(root, path);
  if (!file.startsWith(root)) { response.writeHead(403); return response.end(); }
  try { const body = await readFile(file); response.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' }); response.end(body); }
  catch { response.writeHead(404); response.end(); }
});
await new Promise(ready => server.listen(0, '127.0.0.1', ready));
const url = `http://127.0.0.1:${server.address().port}/`;
const chrome = process.env.CHROME || execSync('command -v google-chrome || command -v chromium || command -v chromium-browser').toString().trim();
const browser = await chromium.launch({ executablePath: chrome });

// Made-up names, long ones included, because real ones are never all four letters.
const FOUR = ['Alex', 'Robin', 'Grandma Josephine', 'Uncle Bartholomew'];
const EIGHT = [...FOUR, 'Sam', 'Charlotte', 'Alexandra', 'Ben'];
const TWO = ['Alex', 'Uncle Bartholomew'];

/** Starts a game the quick way, to set the scene. What a job itself does is always done by tapping. */
async function setScene(page, games) {
  await page.evaluate(list => {
    for (const [key, names, rounds] of list) {
      appState.setup.playerNames = names.slice();
      chooseGame(key);
      startGameFromSetup();
      for (const round of rounds) {
        document.querySelectorAll('#entry-rows input').forEach((box, seat) => { box.value = round[seat]; box.dispatchEvent(new Event('input', { bubbles: true })); });
        lastRoundSavedAt = 0; // the guard against a double tap would drop rounds saved this fast
        document.getElementById('entry-card').requestSubmit();
      }
    }
    saveState();
  }, games);
  await page.reload({ waitUntil: 'load' });
  await page.waitForSelector('.rail-place');
}
const HEARTS = ['hearts', FOUR, [[20, 5, 1, 0], [3, 13, 10, 0], [1, 6, 12, 7]]];

function person(page) {
  const me = { taps: 0 };
  me.tap = async (selector, options = {}) => {
    const target = page.locator(selector).filter({ visible: true }).first();
    await target.waitFor({ timeout: 4000 });
    if (options.withoutScrolling) {
      const box = await target.boundingBox();
      const covered = await target.evaluate(element => { const r = element.getBoundingClientRect(); const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !(top && (element === top || element.contains(top))); });
      if (box.y < 0 || box.y + box.height > page.viewportSize().height || covered) throw new Error(`"${selector}" is not on screen without scrolling`);
    }
    await target.click({ timeout: 4000 });
    me.taps += 1;
    await page.waitForTimeout(150);
  };
  me.sees = async (selector, text) => {
    const shown = await page.locator(selector).filter({ visible: true }).allInnerTexts();
    if (!shown.some(words => words.replace(/\s+/g, ' ').includes(text))) throw new Error(`expected "${text}" in ${selector}, saw ${JSON.stringify(shown).slice(0, 160)}`);
  };
  me.typeScores = async scores => {
    const boxes = page.locator('#entry-rows input');
    for (let seat = 0; seat < scores.length; seat += 1) await boxes.nth(seat).fill(String(scores[seat]));
  };
  /** The board: who has the crown, at the top, and their total. */
  me.seesLeader = async (name, total) => {
    const top = await page.evaluate(() => {
      const rows = [...document.querySelectorAll('#entry-rows > *')].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      return { crown: Boolean(rows[0].querySelector('.crown')), name: rows[0].querySelector('strong').textContent, total: rows[0].querySelector('.entry-total').textContent };
    });
    if (!top.crown || top.name !== name || top.total !== String(total)) throw new Error(`expected ${name} on top with ${total}, saw ${JSON.stringify(top)}`);
  };
  /** The phone sits open on the table: every player, every key and the save button in view, and nothing to scroll. */
  me.seesWholeBoard = async () => {
    const off = await page.evaluate(() => {
      const shown = [...document.querySelectorAll('#entry-title, #entry-rows > *, #score-pad button, #submit-entry-button')].filter(element => element.getClientRects().length);
      const hidden = shown.filter(element => { const r = element.getBoundingClientRect(); return r.top < 0 || r.left < 0 || r.bottom > innerHeight + 1 || r.right > innerWidth + 1; }).map(element => element.id || element.textContent);
      for (const id of ['entry-rows', 'panel-score']) { const box = document.getElementById(id); if (box.scrollHeight > box.clientHeight + 1) hidden.push(`${id} scrolls`); }
      return hidden;
    });
    if (off.length) throw new Error(`the board does not fit: ${off.join(', ').slice(0, 160)}`);
  };
  /** Next round: the button under the board, or the pad's own key while the pad is open. */
  me.save = () => me.tap('#submit-entry-button, #score-pad .is-next.primary', { withoutScrolling: true });
  /** The list of everything else about the game: under the board on a computer, behind More on a phone. */
  me.openMore = async () => { if (await page.locator('#play-more-button').isVisible()) await me.tap('#play-more-button', { withoutScrolling: true }); };
  me.place = name => me.tap(`.rail-place[data-place="${name}"]`, { withoutScrolling: true });
  return me;
}

const walks = {
  async score(page, me) {
    await setScene(page, [HEARTS]);
    await me.sees('#entry-title', 'Round 4');
    await me.typeScores([4, 9, 0, 13]);
    await me.save();
    await me.sees('#entry-title', 'Round 5');
  },
  async bust(page, me) {
    await setScene(page, [['flip7', EIGHT, [[31, 0, 53, 18, 22, 9, 14, 5], [24, 41, 0, 37, 12, 30, 8, 40]]]]);
    await me.sees('#entry-title', 'Round 3');
    await me.seesWholeBoard();
    await me.tap('[data-bust-player="2"]', { withoutScrolling: true });
    if (await page.locator('#entry-points-2').inputValue() !== '0') throw new Error('a bust did not score 0');
    if (await page.locator('[data-bust-player="2"]').getAttribute('aria-pressed') !== 'true') throw new Error('the Bust button does not show it is on');
    await me.seesWholeBoard();
    /* Typing keeps every player in view too. */
    await page.locator('#entry-points-0').click();
    await me.seesWholeBoard();
  },
  async start(page, me) {
    await me.sees('#setup-title', 'Games');
    await me.tap('[data-game-key="hearts"], [data-game-key]');
    await me.sees('#setup-title', "Who's playing?");
    await page.locator('.name-grid input').first().fill('Grandma Josephine');
    await me.tap('#start-game-button', { withoutScrolling: true });
    await me.sees('#entry-title', 'Round 1');
    await me.sees('#entry-rows', 'Grandma Josephine');
  },
  async ahead(page, me) {
    await setScene(page, [HEARTS]);
    await me.seesLeader('Uncle Bartholomew', 7);
  },
  async fix(page, me) {
    await setScene(page, [HEARTS]);
    /* From the Rounds table: tap the score itself, and the cursor is in that box. */
    await me.openMore();
    await me.tap('#play-sections [data-tab-index="1"]');
    await me.tap('.score-cell[data-round="1"][data-cell-player="3"]');
    await me.sees('#entry-title', 'Changing round 2');
    if (await page.evaluate(() => document.activeElement.id) !== 'entry-points-3') throw new Error('the cursor is not in the tapped score');
    await me.typeScores([3, 13, 0, 10]);
    await me.save();
    await me.sees('#round-table tfoot', '17');
    /* From the scoring screen: tap the round, type, and tap the round being played. */
    await me.tap('.panel-back button');
    me.taps = 0;
    await me.openMore();
    await me.tap('[data-strip-round="0"]', { withoutScrolling: true });
    await me.typeScores([19, 6, 1, 0]);
    /* Tapping away from the board puts the pad down first. */
    if (await page.locator('#score-pad').isVisible()) { await me.tap('[data-pad="close"]'); me.taps -= 1; }
    await me.openMore();
    await me.tap('[data-strip-round="now"]');
    await me.sees('#entry-title', 'Round 4');
    await me.sees('#entry-rows', '25');
  },
  async join(page, me) {
    await setScene(page, [HEARTS]);
    await me.tap('#play-players-button', { withoutScrolling: true });
    await me.tap('[data-open-add]');
    await page.locator('#add-player-name').fill('Cousin Wilhelmina');
    await me.tap('.add-player-form [type="submit"]');
    await me.tap('#close-players-sheet', { withoutScrolling: true });
    await me.sees('#entry-rows', 'Cousin Wilhelmina');
    const scores = await page.evaluate(() => { const view = calculateGameView(appState.game); return appState.game.players.map(player => view.scoresByPlayer[player.identifier]); });
    if (String(scores) !== '24,24,23,7,24') throw new Error(`scores after joining: ${scores}`);
  },
  async leave(page, me) {
    await setScene(page, [HEARTS]);
    await me.tap('#play-players-button', { withoutScrolling: true });
    await page.locator('[data-player-name="0"]').fill('Alexandra');
    await me.tap('[data-remove-player="3"]');
    await me.sees('.removed-players', 'Uncle Bartholomew');
    await me.tap('[data-put-back="3"]');
    await me.tap('#close-players-sheet', { withoutScrolling: true });
    await me.sees('#entry-rows', 'Alexandra');
    await me.seesLeader('Uncle Bartholomew', 7);
  },
  async seats(page, me) {
    await me.tap('[data-game-key="hearts"]');
    for (const [seat, name] of FOUR.entries()) await page.locator('.name-grid input').nth(seat).fill(name);
    await me.tap('[data-remove-seat="1"]');
    await me.tap('#more-players-button');
    await page.keyboard.type('Cousin Wilhelmina');
    await me.tap('#start-game-button', { withoutScrolling: true });
    const names = await page.evaluate(() => appState.game.players.map(player => player.name).join(', '));
    if (names !== 'Alex, Grandma Josephine, Uncle Bartholomew, Cousin Wilhelmina') throw new Error(`players: ${names}`);
  },
  async winner(page, me) {
    await setScene(page, [HEARTS]);
    await me.typeScores([90, 0, 0, 0]);
    await me.save();
    await me.sees('#finish-show', 'Winner!');
    await me.sees('#finish-show', 'Uncle Bartholomew');
    await me.tap('#finish-show [data-finish="rematch"]', { withoutScrolling: true });
    await me.sees('#entry-title', 'Round 1');
  },
  async switch(page, me) {
    await setScene(page, [HEARTS, ['ginRummy', TWO, []]]);
    await me.sees('#play-game-name', 'Gin Rummy');
    await me.place('games');
    await me.tap('.saved-game:has-text("Hearts") .saved-game-open', { withoutScrolling: true });
    await me.sees('#play-game-name', 'Hearts');
    await me.sees('#entry-title', 'Round 4');
  },
  async rules(page, me) {
    await setScene(page, [HEARTS]);
    await me.openMore();
    await me.tap('#play-sections [data-tab-index="3"]');
    await me.sees('#panel-rules', 'Hold your cards');
  },
  async dice(page, me) {
    await setScene(page, [HEARTS]);
    await me.place('tools');
    await me.tap('#tools-body .table-tool-button-primary', { withoutScrolling: true });
    await page.waitForFunction(() => /total|\d/i.test(document.getElementById('tools-body').innerText), null, { timeout: 4000 });
    await me.place('score');
    await me.sees('#entry-title', 'Round 4');
    me.taps -= 1; // going back to the game is not part of rolling
  },
  async find(page, me) {
    await setScene(page, [HEARTS]);
    await me.place('games');
    await page.locator('#game-search-input').fill('gin');
    await me.tap('[data-game-key="ginRummy"]', { withoutScrolling: true });
    await me.sees('#chosen-game-title', 'Gin Rummy');
  },
  async setting(page, me) {
    await setScene(page, [HEARTS]);
    await me.place('settings');
    await me.tap('[data-theme-choice="dark"]', { withoutScrolling: true });
    if (await page.evaluate(() => document.documentElement.dataset.theme) !== 'dark') throw new Error('the app did not turn dark');
  },
  async back(page, me, wide) {
    await setScene(page, [HEARTS]);
    const goBack = async () => { await page.goBack().catch(() => {}); await page.waitForTimeout(200); };
    for (const tab of wide ? ['1', '3'] : ['2', '1', '3']) {
      await me.openMore();
      await me.tap(`#play-sections [data-tab-index="${tab}"]`);
      await goBack();
      await me.sees('#entry-title', 'Round 4');
    }
    for (const place of ['tools', 'settings']) { await me.place(place); await goBack(); await me.sees('#entry-title', 'Round 4'); }
    await me.place('games');
    await me.tap('[data-game-key="ginRummy"]');
    await me.tap('#setup-back', { withoutScrolling: true });
    await me.sees('#setup-title', 'Games');
    await me.tap('[data-game-key="ginRummy"]');
    await goBack();
    await me.sees('#setup-title', 'Games');
    me.taps = 1;
  }
};

const screens = [['small phone', 320, 568, 'light'], ['phone', 390, 844, 'light', true], ['phone on its side', 844, 390, 'light', true], ['phone', 390, 844, 'dark'], ['computer', 1280, 800, 'light'], ['computer', 1280, 800, 'dark']];
let failed = 0;
for (const { id } of jobs) if (!walks[id]) { console.log(`FAIL no walk for the job "${id}"`); failed += 1; }
await Promise.all(screens.map(async ([name, width, height, theme, touch = false]) => {
  for (const { id, job, maxTaps } of jobs) {
    if (!walks[id]) continue;
    const context = await browser.newContext({ viewport: { width, height }, colorScheme: theme, hasTouch: touch, isMobile: touch, serviceWorkers: 'block', reducedMotion: 'reduce' });
    await context.addInitScript(() => { localStorage.setItem('cts.intros', 'off'); });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(`script error: ${error.message}`));
    try {
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForSelector('.rail-place');
      const me = person(page);
      await walks[id](page, me, width >= 900);
      if (me.taps > maxTaps) errors.push(`${me.taps} taps, and ${maxTaps} is the most allowed`);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) errors.push('the page is wider than the screen');
    } catch (error) { errors.push(error.message.split('\n')[0]); }
    console.log(`${errors.length ? 'FAIL' : 'ok  '} ${name}, ${theme}: ${job}${errors.length ? '\n     ' + errors.join('\n     ') : ''}`);
    failed += errors.length;
    await context.close();
  }
}));
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
