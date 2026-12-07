// Determinism under adversarial riding: a ghost player on extreme pace
// scripts — flat out at the physics ceiling, a crawl, a long stop just
// short of the line — in the race and combined formats, several draws
// each. Every run must cross in the planned position, show the placing the
// platform round's band stands for, show and collect exactly its win (the
// platform is the offline stand-in, which also forces each run's band so
// every placing comes up), and settle a sheet ranked in the drawn
// order. Also reports the largest single-tick bot jump (the visible cost
// of a floor clamp) so snaps stay small.
import { chromium } from 'playwright';
import { preview } from 'vite';
import { withRollerzStub } from './rollerz-stub.mjs';
const port = 4371;
const server = await preview({ preview: { port, strictPort: true } });
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 480, height: 320 } });
await withRollerzStub(page); // the platform, offline
page.on('pageerror', (e) => console.error('pageerror:', e));

// The pace scripts are written at the game's base speed scale and stretched
// to whatever the mountain currently runs at, so "flat out" always means the
// physics ceiling rather than a number that used to be it.
const SCRIPTS = {
  flatout: (s, S) => 46 * S,
  crawl: (s, S) => 11 * S,
  stopLate: (s, S) => (s > 1690 && s < 1700 ? 0 : 27 * S),
  stopLateThenSprint: (s, S) => (s > 1650 && s < 1660 ? 0 : s > 1660 ? 46 * S : 22 * S),
};
const formats = (process.env.FORMATS || 'race,combined').split(',');
const scripts = (process.env.SCRIPTS || Object.keys(SCRIPTS).join(',')).split(',');
const draws = Number(process.env.DRAWS || 2);
let fails = 0;
let runN = 0;

for (const format of formats) {
  for (const name of scripts) {
    for (let k = 0; k < draws; k++) {
      await page.goto(`http://localhost:${port}/?event=utah&format=${format}`);
      await page.waitForFunction(() => { const b = document.querySelector('#start-btn'); return b && !b.disabled; }, undefined, { timeout: 120000 });
      // a band per run, cycling so each placing (5th..1st, and the top band) comes up
      const band = [0, 3, 4, 5, 8, 11][runN++ % 6];
      const before = await page.evaluate((b) => { window.__rz.force = b; return window.__fp.platform.balance; }, band);
      await page.evaluate(() => document.querySelector('#start-btn').click());
      await page.waitForFunction(() => window.__fp?.race?.stateName === 'racing', undefined, { timeout: 120000 });
      const res = await page.evaluate(async ([fn, style]) => {
        const r = window.__fp.race;
        const P = r.player;
        const t = r.terrain;
        const L = t.length;
        const S = window.__fp.SPEED_SCALE ?? 1;
        const want = new Function('s', 'S', `return (${fn})(s, S)`);
        let stopT = 0;
        P.update = (dt) => {
          if (P.finished) return;
          const s = P.progress;
          let w = want(s, S);
          if (w === 0) { stopT += dt; if (stopT > 20) w = 27 * S; } // a stop lasts 20 s, then on
          P.speed += (w - P.speed) * Math.min(1, dt * (w < P.speed ? 4 : 2));
          const ns = s + P.speed * dt;
          const x = t.centerAt(ns);
          P.pos.set(x, t.groundAt(x, -ns), -ns);
          P.airborne = false;
          if (style && ns > L * 0.4) P.style = style;
          P._sync(dt);
        };
        // fixed ticks, and the biggest jump any bot makes in one tick
        let maxJump = 0;
        let jumpWho = '';
        const prevD = r.bots.map((b) => b.d);
        const prevV = r.bots.map((b) => b.speed);
        const orig = r.update.bind(r);
        r.update = () => {}; // the page's own loop must not step the race as well
        const t0 = performance.now();
        while (!document.querySelector('#results') && performance.now() - t0 < 240000) {
          for (let i = 0; i < 10; i++) {
            orig(0.05);
            r.bots.forEach((b, j) => {
              // any move beyond what the rider's own speed (either side of
              // the tick — a fall cuts it mid-tick) carried it: a clamp at work
              const j1 = (b.d - prevD[j]) - Math.max(prevV[j], b.speed) * 0.05;
              if (j1 > maxJump) { maxJump = j1; jumpWho = `${b.identity.name}@${Math.round(b.d)}`; }
              if (j1 > 1.2 && (window.__snaps = window.__snaps || []).length < 6) window.__snaps.push({ who: b.identity.name, from: +prevD[j].toFixed(1), to: +b.d.toFixed(1), vBefore: +prevV[j].toFixed(1), vAfter: +b.speed.toFixed(1), playerD: Math.round(r.player.progress), pv: +r.player.speed.toFixed(1), ahead: b.ahead, rank: b.rank, fin: b.finished, plan: !!b.plan, stumble: +b.stumbleT.toFixed(2) });
              prevD[j] = b.d;
              prevV[j] = b.speed;
            });
          }
          await new Promise((k) => requestAnimationFrame(k));
        }
        await new Promise((k) => setTimeout(k, 300));
        // the round settles after the prize has counted up: wait for the collect
        const s0 = performance.now();
        while (document.querySelector('#res-again')?.disabled && performance.now() - s0 < 30000) await new Promise((k) => setTimeout(k, 100));
        const rows = [...document.querySelectorAll('.standings li')].map((li) => li.textContent.replace(/\s+/g, ' ').trim());
        // the total per row (the combined breakdown sits in a <small> before it)
        const totals = [...document.querySelectorAll('.standings li')].map((li) => Number(li.querySelector('.sc')?.lastChild?.textContent.replace(/,/g, '') ?? NaN));
        return {
          drawn: r.outcome.playerPos, win: r.outcome.round.win, stake: r.outcome.round.stake, band: r.outcome.round.band,
          prizeOk: document.querySelector('#prize-amt')?.textContent === window.__fp.platform.format(r.outcome.round.win),
          ragencyOk: window.__rz.reports.find((x) => x.roundId === r.outcome.round.roundId)?.ok === true,
          planned: r.playerCross, crossed: r.finishOrder.findIndex((f) => f.me) + 1,
          crossing: r.finishOrder.map((f) => (f.me ? 'You' : `${f.name}(${r.bots.find((b) => b.identity.name === f.name).rank})`)),
          bigPos: document.querySelector('.big-pos')?.textContent, rows, totals,
          balance: window.__fp.platform.balance,
          maxJump: +maxJump.toFixed(1), jumpWho, style: P.style, time: +(r.playerClock ?? 0).toFixed(1), snaps: window.__snaps || [],
        };
      }, [SCRIPTS[name].toString(), format === 'combined' && k % 2 ? 1200 : 0]);
      const totals = res.totals;
      const ordered = format === 'race' ? true : totals.every((v, i) => i === 0 || totals[i - 1] > v);
      const crossOrderOk = res.crossing.filter((c) => c !== 'You').map((c) => Number(c.match(/\((\d)\)/)[1])).every((r, i, a) => i === 0 || a[i - 1] < r);
      const ok = res.crossed === res.planned && res.bigPos.startsWith(String(res.drawn)) && ordered && crossOrderOk
        && res.balance === before - res.stake + res.win && res.prizeOk && res.ragencyOk;
      if (!ok) fails++;
      if (res.snaps.length) console.log('   snaps:', JSON.stringify(res.snaps));
      console.log(`${ok ? 'OK  ' : 'FAIL'} ${format}/${name}#${k}: band ${res.band} win ${res.win}/${res.stake} prize ${res.prizeOk ? 'ok' : 'WRONG'} ragency ${res.ragencyOk ? 'ok' : 'NOT OK'} drawn ${res.drawn} planned ${res.planned} crossed ${res.crossed} shown ${res.bigPos} time ${res.time}s style ${res.style} maxJump ${res.maxJump} m (${res.jumpWho}) | ${res.crossing.join(' ')}${format === 'combined' ? ` | ${res.rows.join(' | ')}` : ''}`);
    }
  }
}
console.log(fails ? `DETERMINISM FAILED (${fails})` : 'DETERMINISM OK');
await browser.close(); await server.close(); process.exit(fails ? 1 : 0);
