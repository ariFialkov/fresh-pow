import { createServer } from 'vite';
import { chromium } from 'playwright';
import fs from 'node:fs';
import { withRollerzStub } from './rollerz-stub.mjs';
const server = await createServer({ server: { port: 4309, strictPort: true } });
await server.listen();
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage();
await withRollerzStub(page); // the platform, offline
page.on('pageerror', (e) => console.error('pageerror:', e));
await page.goto('http://localhost:4309/tools/proptint.html');
await page.waitForFunction(() => !!window.__result, undefined, { timeout: 180000 });
const shots = JSON.parse(await page.evaluate(() => window.__result));
for (const [id, b64] of Object.entries(shots)) fs.writeFileSync(`scratch-tint-${id}.png`, Buffer.from(b64, 'base64'));
console.log('previews saved:', Object.keys(shots).join(', '));
await browser.close();
await server.close();
process.exit(0);
