// The game debrief (Dec 24), the way a person meets it: after a finished game and after a game thrown away part way;
// half stars, the why, a bug, Skip, once per game, and Settings off. Fails on the first thing that is not right.
// Run: node scripts/debrief-check.mjs [folder for pictures] (needs playwright-core and Chrome; CHROME=/path/to/chrome).
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const root = resolve(import.meta.dirname, '..');
const pictures = process.argv[2]; if (pictures) await mkdir(pictures, { recursive: true });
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
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
let failed = 0;
const check = (what, good, saw = '') => { console.log(good ? 'PASS' : 'FAIL', what, good ? '' : saw); if (!good) failed = 1; };

async function open(width, height) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, deviceScaleFactor: 2 });
  const page = await context.newPage(); page.setDefaultTimeout(5000);
  page.on('pageerror', error => check('no script errors', false, error.message));
  await page.goto(url, { waitUntil: 'load' });
  page.play = (key, names, rounds) => page.evaluate(([k, n, r]) => {
    appState.setup.playerNames = n; chooseGame(k); startGameFromSetup();
    for (const round of r) {
      document.querySelectorAll('#entry-rows input').forEach((box, seat) => { box.value = round[seat]; box.dispatchEvent(new Event('input', { bubbles: true })); });
      lastRoundSavedAt = 0; document.getElementById('entry-card').requestSubmit();
    }
    return appState.game.id;
  }, [key, names, rounds]);
  page.asked = () => page.waitForSelector('#rate-sheet', { timeout: 1500 }).then(async () => { await page.waitForTimeout(550); return true; }, () => false);
  page.star = async stars => { const box = await page.locator('#rate-stars').boundingBox(); await page.touchscreen.tap(box.x + box.width * stars / 5 - 4, box.y + box.height / 2); };
  page.words = selector => page.locator(selector).innerText();
  page.last = () => page.evaluate(() => loadRatings().list.at(-1));
  page.picture = name => pictures && page.screenshot({ path: join(pictures, `${name}.png`) });
  return page;
}
const NAMES = ['Alex', 'Robin', 'Grandma Josephine', 'Uncle Bartholomew'];
const WHOLE = [[26, 0, 0, 0], [26, 0, 0, 0], [26, 0, 0, 0], [26, 0, 0, 0]];

try {
  const page = await open(390, 844);
  await page.play('hearts', NAMES, WHOLE);
  await page.waitForSelector('#finish-show'); check('the winner screen comes first', await page.locator('#rate-sheet').count() === 0);
  await page.locator('[data-finish="close"]').tap();
  check('then the debrief', await page.asked()); await page.picture('sk-1-empty');
  check('Send waits for stars', await page.locator('.rate-send').isDisabled() && /stars first/.test(await page.words('.rate-send')));
  await page.star(3.5); check('a tap on the left of a star is a half', await page.words('#rate-say') === '3½ stars', await page.words('#rate-say'));
  check('stars alone are not enough', await page.locator('.rate-send').isDisabled() && /say why/.test(await page.words('.rate-send')));
  await page.locator('#rate-stars').focus(); await page.keyboard.press('ArrowRight'); check('arrow keys move half a star', await page.words('#rate-say') === '4 stars');
  await page.locator('.rate-step').first().tap(); await page.locator('#rate-comment').fill('Good fight for the moon');
  await page.locator('[data-value="bug"]').tap(); await page.locator('#rate-bug').fill('The keypad covered the last name');
  await page.waitForTimeout(200); await page.picture('sk-2-filled');
  const wide = await page.locator('.rate-card').evaluate(card => card.scrollWidth - card.clientWidth); check('nothing sticks out sideways', wide <= 0, wide);
  await page.keyboard.press('Escape'); check('Esc keeps what was typed', await page.locator('#rate-comment').count() === 1);
  await page.locator('.rate-send').tap(); await page.waitForTimeout(550);
  const saved = await page.last(); check('saved with half stars, the why and the bug', saved.score === 7 && /moon/.test(saved.comment) && /keypad/.test(saved.bug) && !saved.early, JSON.stringify(saved));
  check('the thank-you offers to send it', /Send to Dave/.test(await page.words('#rate-sheet'))); await page.picture('sk-3-thanks');
  await page.locator('[data-rate="done"]').tap(); check('Done closes it', await page.locator('#rate-sheet').count() === 0);

  // Thrown away part way.
  await page.play('ginRummy', NAMES.slice(0, 2), [[20, 0]]);
  await page.evaluate(() => { openSetupScreen(); goToSetupStep('game'); });
  const remove = async () => {
    await page.locator('[data-delete-mode]').first().evaluate(b => b.click());
    await page.locator('.saved-game:has-text("Gin Rummy") [data-delete-game], [data-delete-game]').first().evaluate(b => b.click());
    await page.locator('[data-confirm-delete]').first().evaluate(b => b.click());
  };
  await remove(); check('a game thrown away part way asks what happened', await page.asked() && /stopped early/.test(await page.words('#rate-sheet'))); await page.picture('sk-4-early');
  const before = await page.evaluate(() => loadRatings().list.length);
  await page.locator('[data-rate="skip"]').tap(); check('Skip closes it and saves nothing', await page.locator('#rate-sheet').count() === 0 && await page.evaluate(() => loadRatings().list.length) === before);

  // Rematch: the same game asks again, the finished one never twice.
  await page.play('hearts', NAMES, WHOLE); await page.locator('[data-finish="rematch"]').tap(); check('Rematch asks about the game just finished', await page.asked());
  await page.star(5); await page.locator('#rate-comment').fill('even better again'); await page.locator('.rate-send').tap(); await page.waitForTimeout(550); await page.locator('[data-rate="done"]').tap();
  const again = await page.evaluate(() => { const game = getAllKeptGames().find(g => isGameFinished(g)); if (game) maybeAskRating(game); return Boolean(game); });
  check('the same game never asks twice', again && !await page.asked());
  await page.evaluate(() => { const ratings = loadRatings(); ratings.on = false; saveRatings(ratings); }); await page.play('hearts', NAMES, WHOLE); await page.locator('[data-finish="close"]').tap();
  check('Settings › Game debrief off means never', !await page.asked());

  const small = await open(320, 568); await small.play('hearts', NAMES, WHOLE); await small.locator('[data-finish="close"]').tap(); await small.asked(); await small.picture('sk-5-small');
  const side = await open(844, 390); await side.play('hearts', NAMES, WHOLE); await side.locator('[data-finish="close"]').tap(); await side.asked(); await side.picture('sk-6-sideways');
  for (const p of [small, side]) check('Skip and Send are in view', await p.evaluate(() => [...document.querySelectorAll('.rate-buttons button')].every(b => { const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.right <= innerWidth && r.height >= 44; })));
} catch (error) { check('ran to the end', false, error.stack); }
await browser.close(); server.close(); process.exit(failed);
