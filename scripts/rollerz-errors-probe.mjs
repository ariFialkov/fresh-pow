// How the game behaves when the platform says no, on the offline stand-in:
//   * the lodge shows the session's balance and stakes, formatted by its currency
//   * a frantic double press of Drop In stakes once
//   * a collect that fails keeps the sheet up with a retry, the server's
//     message shown as text (never markup), and the retry pays exactly once
//   * a stake the platform refuses leaves the player in the lodge, nothing staked
//   * a session that ends mid-visit stops the game and offers the way back
import { chromium } from 'playwright';
import { preview } from 'vite';
import { withRollerzStub } from './rollerz-stub.mjs';

const port = Number(process.env.PORT || 4398);
const server = await preview({ preview: { port, strictPort: true } });
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 900, height: 620 } });
await withRollerzStub(page);
page.on('pageerror', (e) => console.error('pageerror:', e.message));
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };

const lodgeReady = () => page.waitForFunction(() => { const b = document.querySelector('#start-btn'); return b && !b.disabled; }, undefined, { timeout: 120000 });
// race the round out fast: a ghost down the fall line, stepped by hand
const rideOut = () => page.evaluate(async () => {
  const r = window.__fp.race, P = r.player, t = r.terrain;
  P.update = (dt) => {
    if (P.finished) return;
    P.speed = 30;
    const ns = P.progress + P.speed * dt;
    const x = t.centerAt(ns);
    P.pos.set(x, t.groundAt(x, -ns), -ns);
    P._sync(dt);
  };
  const orig = r.update.bind(r);
  r.update = () => {};
  const t0 = performance.now();
  while (!document.querySelector('#results') && performance.now() - t0 < 120000) {
    for (let i = 0; i < 20; i++) orig(0.05);
    await new Promise((k) => requestAnimationFrame(k));
  }
  r.update = orig;
});

await page.goto(`http://localhost:${port}/?event=utah&format=bigair`);
await lodgeReady();

// ---- the lodge reads the session
const lodge = await page.evaluate(() => ({
  balance: document.querySelector('#balance-amt')?.textContent,
  chips: [...document.querySelectorAll('#bet-row .chip')].map((c) => c.textContent.trim()),
  selected: document.querySelector('#bet-row .chip.sel')?.textContent.trim(),
  hint: document.querySelector('.paytable-hint')?.textContent.replace(/\s+/g, ' ').trim(),
}));
check(lodge.balance === '€10,000.00' && lodge.chips.join(',') === '€1,€2,€5,€10,€25,€50,€100' && lodge.selected === '€2',
  `lodge shows the session: balance ${lodge.balance}, stakes ${lodge.chips.join(' ')}, default ${lodge.selected}`);
check(/×49\.98/.test(lodge.hint), `billing reads the ladder: "${lodge.hint}"`);

// ---- a double press stakes once
await page.evaluate(() => { window.__rz.fail.collect = 1; });
await page.evaluate(() => { const b = document.querySelector('#start-btn'); b.click(); b.click(); b.click(); });
await page.waitForFunction(() => window.__fp?.race?.stateName === 'racing', undefined, { timeout: 120000 });
const staked = await page.evaluate(() => ({ calls: window.__rz.playCalls, plays: window.__rz.plays.length }));
check(staked.plays === 1, `a triple press of Drop In stakes once (${staked.calls} press reached play, ${staked.plays} round)`);

// ---- a failed collect: retry on screen, the message as text, paid once
await rideOut();
await page.waitForSelector('#settle-line.err', { timeout: 30000 });
const failed = await page.evaluate(() => ({
  line: document.querySelector('#settle-line')?.textContent,
  injected: !!document.querySelector('#settle-line img'),
  xss: !!window.__xss,
  shut: document.querySelector('#res-again').disabled && document.querySelector('#res-lodge').disabled,
  collects: window.__rz.collects.length,
}));
check(failed.shut && failed.collects === 0, `failed collect keeps the way out shut (${failed.collects} paid)`);
check(!failed.injected && !failed.xss && failed.line.includes('<img'), `the server's message is shown as text: "${failed.line.trim().slice(0, 60)}…"`);
await page.evaluate(() => document.querySelector('#res-retry').click());
await page.waitForFunction(() => !document.querySelector('#res-again')?.disabled, undefined, { timeout: 30000 });
const paid = await page.evaluate(() => ({ collects: window.__rz.collects.length, balance: window.__fp.platform.balance, rz: window.__rz.balance, line: document.querySelector('#settle-line')?.textContent.replace(/\s+/g, ' ').trim() }));
check(paid.collects === 1 && paid.balance === paid.rz, `the retry pays once and the balance is the platform's: ${paid.line}`);

// ---- a refused stake: back in the lodge, nothing staked
await page.evaluate(() => document.querySelector('#res-lodge').click());
await lodgeReady();
const before = await page.evaluate(() => ({ plays: window.__rz.plays.length, balance: window.__fp.platform.balance }));
await page.evaluate(() => { window.__rz.fail.play = 'INSUFFICIENT_FUNDS'; document.querySelector('#start-btn').click(); });
await page.waitForFunction(() => document.querySelector('#lodge-toast.show'), undefined, { timeout: 30000 });
const refused = await page.evaluate(() => ({
  toast: document.querySelector('#lodge-toast')?.textContent,
  race: !!window.__fp.race,
  plays: window.__rz.plays.length,
  balance: window.__fp.platform.balance,
  start: document.querySelector('#start-btn')?.textContent,
}));
check(!refused.race && refused.plays === before.plays && refused.balance === before.balance && refused.start === 'Drop In',
  `a refused stake stays in the lodge with nothing staked: "${refused.toast}"`);

// ---- the session ends: stop, and offer the platform's lobby
await page.evaluate(() => { window.__rz.fail.play = 'SESSION_EXPIRED'; document.querySelector('#start-btn').click(); });
await page.waitForSelector('#notice', { timeout: 30000 });
const ended = await page.evaluate(() => ({
  msg: document.querySelector('#notice .notice-msg')?.textContent,
  buttons: [...document.querySelectorAll('#notice button')].map((b) => b.textContent),
}));
check(/session has ended/i.test(ended.msg) && ended.buttons.includes('Back to the lobby'), `session end stops the game: "${ended.msg}" [${ended.buttons.join(', ')}]`);
// and nothing more reaches the platform, even pressed behind the notice
const callsAtEnd = await page.evaluate(() => window.__rz.playCalls);
await page.evaluate(() => document.querySelector('#start-btn')?.click());
await page.waitForTimeout(400);
const after = await page.evaluate(() => window.__rz.playCalls);
check(after === callsAtEnd, `no play is sent after the session ended (${callsAtEnd} -> ${after} play calls)`);

console.log(fails ? `ERRORS FAILED (${fails})` : 'ERRORS OK');
await browser.close(); await server.close();
process.exit(fails ? 1 : 0);
