// Every special card has its painted picture, and the pictures, names and lines fit on every screen size.
// Run: node scripts/card-art-check.mjs (needs playwright-core and Chrome; CHROME=/path/to/chrome to pick one).
// SHOTS=/some/folder also saves a picture of every game's opened cards.
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const root = resolve(import.meta.dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json',
  '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const file = join(root, p);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  try { const body = await readFile(file); res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' }); res.end(body); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/`;
const chrome = process.env.CHROME || execSync('command -v google-chrome || command -v chromium || command -v chromium-browser').toString().trim();
const browser = await chromium.launch({ executablePath: chrome });
const problems = [];

/** Shows one game's lookup with every card open, waits for its pictures, and lists what doesn't fit. */
async function lookAt(gameKey) {
  const body = document.getElementById('cards-sheet-body');
  body.innerHTML = cardLookupHtml(gameKey, 'check');
  document.getElementById('cards-sheet').hidden = false;
  body.querySelectorAll('details').forEach(card => { card.removeAttribute('name'); card.open = true; });
  const pictures = [...body.querySelectorAll('img')];
  pictures.forEach(picture => { picture.loading = 'eager'; });
  await Promise.all(pictures.map(picture => picture.decode().catch(() => {})));
  const found = [];
  for (const picture of pictures) if (!picture.naturalWidth) found.push(`no picture ${picture.getAttribute('src')}`);
  for (const art of body.querySelectorAll('.card-art.is-big')) {
    const box = art.getBoundingClientRect(), name = art.querySelector('.art-name'), line = art.querySelector('.art-line');
    const text = name.firstChild.getBoundingClientRect(), plate = name.getBoundingClientRect();
    const say = name.textContent;
    if (text.height > plate.height + 1 || text.width > plate.width + 1) found.push(`"${say}" is too long for its name plate`);
    if (line) {
      const words = line.firstChild.getBoundingClientRect();
      if (line.firstChild.getClientRects().length > 1 || words.width > box.width * 0.79) found.push(`the line under "${say}" doesn't fit between the corners`);
    }
    if (box.right > innerWidth || box.left < 0) found.push(`"${say}" is cut off by the screen`);
  }
  if (body.scrollWidth > body.clientWidth + 1) found.push('the lookup scrolls sideways');
  return found;
}

const sizes = [['small phone', 320, 568], ['phone', 390, 844], ['phone sideways', 844, 390], ['tablet', 820, 1180], ['laptop', 1440, 900]];
const looked = await Promise.all(sizes.map(async ([sizeName, width, height]) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const games = await page.evaluate(() => Object.keys(GAME_CARD_LOOKUP));
  for (const gameKey of games) {
    for (const problem of await page.evaluate(lookAt, gameKey)) problems.push(`${sizeName}, ${gameKey}: ${problem}`);
    if (process.env.SHOTS && sizeName === 'phone') {
      await page.setViewportSize({ width, height: 2400 });
      await page.screenshot({ path: join(process.env.SHOTS, `${gameKey}.png`) });
      await page.setViewportSize({ width, height });
    }
  }
  const used = await page.evaluate(() => Object.keys(GAME_CARD_LOOKUP).flatMap(cardPictureFiles));
  await page.close();
  return { games: games.length, used };
}));

const files = (await readdir(join(root, 'card-art'))).map(file => 'card-art/' + file);
const used = new Set(looked[0].used);
for (const file of files) if (!used.has(file) && !/\/(edge|frame)-/.test(file)) problems.push(`${file} is not used by any card`);
await browser.close();
server.close();
if (problems.length) { console.log(problems.join('\n')); console.log(`FAIL ${problems.length} problems`); process.exit(1); }
console.log(`ok   ${looked[0].games} games, ${used.size} picture files, ${sizes.length} screen sizes`);
