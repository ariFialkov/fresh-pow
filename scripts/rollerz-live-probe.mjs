// The real thing: the game against the Rollerz TESTING server, end to end.
//
// Runs the game from Vite's dev server (development builds are the only ones
// that can force a band — the server also has to allow it, which testing
// does on a demo launch and production never does), opens a real demo
// session, and plays a round for each placing by forcing its band. For
// every round it checks:
//   * the placing the race showed is the one the band stands for
//   * the prize the results counted up to is the server's win, to the cent
//   * Ragency's own verdict on the report is ok, and it logged no mismatch
//   * the round was collected, and the balance moved by exactly win - stake
//
// Needs the network: the sandbox proxy must allow test.rollerz.dev.
import { chromium } from 'playwright';
import { createServer } from 'vite';

const port = Number(process.env.PORT || 4501);
const server = await createServer({ server: { port, strictPort: true }, logLevel: 'error' });
await server.listen();
const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined,
});
const page = await browser.newPage({ viewport: { width: 900, height: 640 } });
const ragencyErrors = [];
page.on('console', (m) => { if (m.type() === 'error' && /Ragency|ragency_mismatch/.test(m.text())) ragencyErrors.push(m.text()); });
page.on('pageerror', (e) => console.error('pageerror:', e.message));
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };

await page.goto(`http://localhost:${port}/?event=utah&format=bigair`);
await page.waitForFunction(() => { const b = document.querySelector('#start-btn'); return b && !b.disabled; }, undefined, { timeout: 180000 });

const session = await page.evaluate(() => {
  const p = window.__fp.platform;
  // capture every Ragency verdict as the game reports it
  window.__reports = [];
  const rep = window.ragency.reportResult.bind(window.ragency);
  window.ragency.reportResult = (w) => { const r = rep(w); window.__reports.push({ sent: w, r }); return r; };
  return { mode: p.mode, preset: p.preset, ladder: p.ladder, amounts: p.amounts, balance: p.balance, currency: p.currency.code };
});
console.log('session:', JSON.stringify(session));
check(session.mode === 'demo' && session.preset === 'ragency', `demo session on the '${session.preset}' preset, ${session.amounts.length} stakes, balance ${session.balance} ${session.currency}`);

// one round per placing: the band each forces, and the placing it must read as
const ROUNDS = [
  { cheat: 'BAND_0', want: 5 }, // x0
  { cheat: 'BAND_3', want: 4 }, // x0.8
  { cheat: 'BAND_4', want: 3 }, // x1
  { cheat: 'BAND_5', want: 2 }, // x1.2
  { cheat: 'BAND_8', want: 1 }, // x5
  { cheat: 'TOP_BAND', want: 1 }, // x49.98
];

for (const [k, R] of ROUNDS.entries()) {
  const before = await page.evaluate((cheat) => {
    const p = window.__fp.platform;
    if (!p.forceNext(cheat)) return null;
    return { balance: p.balance, lastRound: window.__fp.race?.outcome?.round?.roundId ?? null };
  }, R.cheat);
  if (!before) { check(false, `${R.cheat}: the server would not force it`); continue; }
  // in from the lodge, or straight off the last sheet with Race Again —
  // which stakes again at once, so its band is forced before the click
  await page.evaluate(() => (document.querySelector('#res-again') ?? document.querySelector('#start-btn')).click());
  await page.waitForFunction((id) => window.__fp?.race?.stateName === 'racing' && window.__fp.race.outcome.round.roundId !== id,
    before.lastRound ?? null, { timeout: 120000 });

  // ride it out fast: a ghost rider down the fall line, the race stepped by hand
  await page.evaluate(async () => {
    const r = window.__fp.race, P = r.player, t = r.terrain;
    P.update = (dt) => {
      if (P.finished) return;
      P.speed = 26;
      const ns = P.progress + P.speed * dt;
      const x = t.centerAt(ns);
      P.pos.set(x, t.groundAt(x, -ns), -ns);
      P.airborne = false;
      P._sync(dt);
    };
    const orig = r.update.bind(r);
    r.update = () => {};
    const t0 = performance.now();
    while (!document.querySelector('#results') && performance.now() - t0 < 120000) {
      for (let i = 0; i < 20; i++) orig(0.05);
      await new Promise((k) => requestAnimationFrame(k));
    }
    r.update = orig; // the count-up and the rest run on the page's own loop
  });
  await page.waitForFunction(() => !document.querySelector('#res-again')?.disabled || document.querySelector('#settle-line.err'), undefined, { timeout: 60000 });

  const res = await page.evaluate(() => {
    const p = window.__fp.platform;
    const round = window.__fp.race.outcome.round;
    const rep = window.__reports.at(-1);
    return {
      placing: Number(document.querySelector('.big-pos')?.firstChild?.textContent),
      prizeText: document.querySelector('#prize-amt')?.textContent,
      expectText: p.format(round.win),
      mult: document.querySelector('#prize-mult')?.textContent,
      settle: document.querySelector('#settle-line')?.textContent.trim(),
      round: { band: round.band, payout: round.payout, stake: round.stake, win: round.win, multiplier: round.multiplier, collected: round.collected },
      report: rep?.r, sentWin: rep?.sent?.winAmount,
      balance: p.balance,
    };
  });
  const moved = res.balance - before.balance;
  check(res.placing === R.want, `${R.cheat}: band ${res.round.band} (x${res.round.payout}) read as ${res.placing}${['st', 'nd', 'rd', 'th', 'th'][res.placing - 1]}`);
  check(res.prizeText === res.expectText && res.sentWin === res.round.win,
    `   prize shown ${res.prizeText} = server win ${res.expectText}, ${res.mult}`);
  check(res.report?.ok === true, `   Ragency verdict ok: ${JSON.stringify(res.report)}`);
  check(res.round.collected && moved === res.round.win - res.round.stake,
    `   collected; balance moved ${moved} = win ${res.round.win} - stake ${res.round.stake} (${res.settle})`);

  // alternate the two ways out of the sheet: back to the lodge, or straight
  // into the next round with Race Again (taken at the top of the loop)
  if (k % 2 === 0 && k < ROUNDS.length - 1) {
    await page.evaluate(() => document.querySelector('#res-lodge').click());
    await page.waitForFunction(() => { const b = document.querySelector('#start-btn'); return b && !b.disabled; }, undefined, { timeout: 120000 });
  }
}

check(ragencyErrors.length === 0, `no Ragency mismatch logged${ragencyErrors.length ? ': ' + ragencyErrors.slice(0, 2).join(' | ') : ''}`);
console.log(fails ? `LIVE FAILED (${fails})` : 'LIVE OK');
await browser.close();
await server.close();
process.exit(fails ? 1 : 0);
