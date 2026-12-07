// End-to-end check: stake through the platform (the offline stand-in, see
// rollerz-stub.mjs), run the race in the built app, teleport the player near
// the line (to keep headless runtime sane), and assert that the finishing
// order matches the placing the round's band stands for, that the prize shown
// is the round's win, and that the round was reported to Ragency and then
// collected — in that order — with the balance moving by exactly that win.
import { chromium } from 'playwright';
import { preview } from 'vite';
import { withRollerzStub } from './rollerz-stub.mjs';

const server = await preview({ preview: { port: Number(process.env.PORT || 4175), strictPort: true } });
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
await withRollerzStub(page); // the platform, offline
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

const fail = (msg) => { console.error('E2E FAILED:', msg); process.exit(1); };

await page.goto(`http://localhost:${process.env.PORT || 4175}/?format=race`);
await page.waitForFunction(() => { const b = document.querySelector('#start-btn'); return b && !b.disabled; }, undefined, { timeout: 120000 });

const balanceBefore = await page.evaluate(() => window.__fp.platform.balance);
await page.click('#start-btn');
await page.waitForFunction(() => !!window.__fp?.race, undefined, { timeout: 40000 });

const outcome = await page.evaluate(() => {
  const o = window.__fp.race.outcome;
  return { playerPos: o.playerPos, botPositions: o.botPositions, stake: o.round.stake, win: o.round.win, band: o.round.band, payout: o.round.payout, roundId: o.round.roundId };
});
console.log('drawn outcome:', JSON.stringify(outcome));

// let the countdown finish and the race breathe a little
await page.waitForTimeout(6000);
await page.keyboard.down('w');
await page.waitForTimeout(4000);

// teleport near the line to keep headless runtime sane (skip with FULL=1)
if (process.env.FULL !== '1') {
  await page.evaluate(() => {
    const r = window.__fp.race;
    const z = -(1800 - 160);
    r.player.pos.set(r.terrain.centerAt(1640), r.terrain.heightAt(r.terrain.centerAt(1640), z), z);
  });
}

// wait for results (finish + 1.6s panel delay), then for the round to settle
await page.waitForSelector('#results', { timeout: process.env.FULL === '1' ? 420000 : 90000 });
await page.keyboard.up('w');
await page.waitForFunction(() => !document.querySelector('#res-again')?.disabled, undefined, { timeout: 30000 });

const res = await page.evaluate(() => {
  const r = window.__fp.race;
  const rankByName = Object.fromEntries(r.bots.map((b) => [b.identity.name, b.rank]));
  return {
    bigPos: document.querySelector('.big-pos')?.textContent,
    standings: [...document.querySelectorAll('.standings li')].map((li) => li.textContent.replace(/\s+/g, ' ').trim()),
    balance: window.__fp.platform.balance,
    prizeText: document.querySelector('#prize-amt')?.textContent,
    winText: window.__fp.platform.format(r.outcome.round.win),
    rz: { reports: window.__rz.reports, collects: window.__rz.collects, updates: window.__rz.updates },
    // line-crossing order in crossing time — the ground truth for the result
    finishOrder: r.finishOrder.map((f) => ({ name: f.name, me: !!f.me, rank: f.me ? null : rankByName[f.name] })),
  };
});
console.log('results big pos:', res.bigPos);
console.log('standings:', res.standings.join(' | '));
console.log('crossing order:', JSON.stringify(res.finishOrder));
console.log(`balance: ${balanceBefore} -> ${res.balance} (stake ${outcome.stake}, win ${outcome.win}, band ${outcome.band} x${outcome.payout})`);
console.log(`prize shown ${res.prizeText}; Ragency: ${JSON.stringify(res.rz.reports.at(-1))}`);

// 1. shown position matches the draw
if (!res.bigPos.startsWith(String(outcome.playerPos))) fail(`shown ${res.bigPos} != drawn ${outcome.playerPos}`);
// 2. the player physically crossed the line in the drawn position
const crossedAhead = res.finishOrder.findIndex((r) => r.me);
if (crossedAhead + 1 !== outcome.playerPos) fail(`crossing position ${crossedAhead + 1} != drawn ${outcome.playerPos}`);
// 2b. bots that crossed ahead did so in their drawn order
const aheadRanks = res.finishOrder.slice(0, crossedAhead).map((r) => r.rank);
if (JSON.stringify(aheadRanks) !== JSON.stringify([...aheadRanks].sort((a, b) => a - b))) {
  fail(`ahead bots crossed out of drawn order: ${aheadRanks.join(',')}`);
}
// 3. the prize shown is the platform's win, and Ragency agrees
if (res.prizeText !== res.winText) fail(`prize shown ${res.prizeText} != win ${res.winText}`);
const report = res.rz.reports.find((r) => r.roundId === outcome.roundId);
if (!report?.ok) fail(`Ragency verdict not ok: ${JSON.stringify(report)}`);
if (report.collectedBefore) fail('the round was collected before it was reported to Ragency');
if (!(res.rz.updates > 0)) fail('the shown win never reached Ragency');
// 4. collected exactly once, and the balance is the platform's
const collects = res.rz.collects.filter((c) => c.roundId === outcome.roundId);
if (collects.length !== 1) fail(`round collected ${collects.length} times`);
if (res.balance !== balanceBefore - outcome.stake + outcome.win) fail(`balance ${res.balance} != ${balanceBefore} - ${outcome.stake} + ${outcome.win}`);

if (errors.length) fail('console errors:\n' + errors.join('\n'));
console.log('E2E OK');
await browser.close();
await server.close();
process.exit(0);
