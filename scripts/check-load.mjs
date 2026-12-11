// Opens the app in headless Chrome on a small phone, a phone and a laptop, and fails on any script error
// or a page wider than the screen. Run: node scripts/check-load.mjs (needs playwright-core and Chrome;
// CHROME=/path/to/chrome to pick one). CI runs it on every pull request and every push to main.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname, resolve } from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const root = resolve(import.meta.dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain' };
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
const sizes = [['small phone', 320, 568], ['phone', 390, 844], ['laptop', 1440, 900]];
let failed = 0;
for (const [name, width, height] of sizes) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', e => errors.push(`script error: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') errors.push(`console error: ${m.text()}`); });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(2000);
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) errors.push('the page is wider than the screen');
  console.log(`${errors.length ? 'FAIL' : 'ok  '} ${name} (${width}x${height})`);
  for (const e of errors) console.log(`     ${e}`);
  failed += errors.length;
  await page.close();
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
