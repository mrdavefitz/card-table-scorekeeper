// Talk to type (Dec 24): the mic on the debrief, Tell Dave, the game search and the game's name. The browser's recognizer is
// replaced by one this script speaks through, so it proves what the app does with the words, not how well a phone hears.
// Run: node scripts/talk-check.mjs [folder for pictures] (needs playwright-core and Chrome; CHROME=/path/to/chrome).
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const root = resolve(import.meta.dirname, '..');
const pictures = process.argv[2]; if (pictures) await mkdir(pictures, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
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
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';

async function open(width, height, userAgent) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, deviceScaleFactor: 2, userAgent });
  await context.addInitScript(() => {
    window.recs = [];
    window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { window.recs.push(this); setTimeout(() => this.onstart && this.onstart(), 0); } abort() {} stop() {} };
    window.hear = (...parts) => { const now = window.recs.at(-1); if (now.onresult) now.onresult({ results: parts.map(part => [{ transcript: part }]) }); };
  });
  const page = await context.newPage(); page.setDefaultTimeout(5000);
  page.on('pageerror', error => check('no script errors', false, error.message));
  await page.goto(url, { waitUntil: 'load' });
  page.picture = name => pictures && page.screenshot({ path: join(pictures, `${name}.png`) });
  page.mic = id => page.locator(`[data-talk="${id}"]`);
  page.talk = async (id, words) => { await page.mic(id).tap(); await page.waitForTimeout(80); await page.evaluate(said => window.hear(said), words); };
  page.fits = id => page.mic(id).evaluate(b => { const r = b.getBoundingClientRect(); return r.width >= 44 && r.height >= 44 && r.left >= 0 && r.right <= innerWidth; });
  page.finish = async () => {
    await page.evaluate(() => {
      appState.setup.playerNames = ['Alex', 'Robin', 'Sam', 'Jo']; chooseGame('hearts'); startGameFromSetup();
      for (let i = 0; i < 4; i += 1) { document.querySelectorAll('#entry-rows input').forEach((box, seat) => { box.value = seat ? 0 : 26; box.dispatchEvent(new Event('input', { bubbles: true })); }); lastRoundSavedAt = 0; document.getElementById('entry-card').requestSubmit(); }
    });
    await page.locator('[data-finish="close"]').tap(); await page.waitForSelector('#rate-sheet'); await page.waitForTimeout(550);
  };
  return page;
}

try {
  const page = await open(390, 844);
  await page.evaluate(() => { openSetupScreen(); goToSetupStep('game'); });
  check('the game search has a mic', await page.fits('game-search-input'));
  await page.talk('game-search-input', 'gin rummy.'); await page.waitForTimeout(200); await page.picture('talk-1-search');
  check('saying a game finds it', await page.locator('#game-search-input').inputValue() === 'gin rummy' && /Gin Rummy/.test(await page.locator('#game-list').innerText()));
  await page.mic('game-search-input').tap();
  await page.finish(); check('the why has a mic', await page.fits('rate-comment'));
  await page.locator('.rate-step').last().tap(); await page.talk('rate-comment', 'the cards were good');
  await page.waitForTimeout(150); await page.picture('talk-2-debrief');
  check('talking fills the why and wakes Send', await page.locator('#rate-comment').inputValue() === 'The cards were good' && await page.locator('.rate-send').isEnabled());
  await page.locator('[data-value="bug"]').tap(); check('Something broke has a mic, and the why is still there', await page.fits('rate-bug') && await page.locator('#rate-comment').inputValue() === 'The cards were good');
  await page.locator('[data-rate="skip"]').tap();
  await page.evaluate(() => { document.getElementById('report-sheet').hidden = false; }); check('Tell Dave has a mic', await page.fits('report-text')); await page.picture('talk-3-report');

  const small = await open(320, 568); await small.finish(); check('fits a small phone', await small.fits('rate-comment') && await small.locator('.rate-card').evaluate(card => card.scrollWidth <= card.clientWidth));
  const iphone = await open(390, 844, IPHONE); await iphone.finish(); await iphone.mic('rate-comment').tap(); await iphone.waitForTimeout(100);
  check('an iPhone gets the keyboard and a pointer to its mic', await iphone.evaluate(() => document.activeElement.id === 'rate-comment' && window.recs.length === 0) && /mic on your keyboard/.test(await iphone.locator('.vt-tip').innerText())); await iphone.picture('talk-4-iphone');
} catch (error) { check('ran to the end', false, error.stack); }
await browser.close(); server.close(); process.exit(failed);
