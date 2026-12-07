// A stand-in for the Rollerz platform, for the offline probes.
//
// The probes run headless with no route to the platform, so before the page
// loads this answers the two script tags with nothing and installs an SDK and
// a Ragency engine of its own. Both follow the documented contract and what
// the testing server was seen to return: a demo EUR session with the same
// stakes and presets, Single Shot rounds whose win is the stake times a
// multiple close to the band's payout, collect paying it, and a Ragency
// verdict that compares the reported win with the round's.
//
// Everything is recorded on window.__rz for the probes to check:
//   plays, collects, reports, updates; force (a band index for the next shot)
//   fail: { play: 'CODE', collect: n } makes the next play fail with that code,
//         or the next n collects fail, to exercise the game's error handling
//
// The live check against the real testing server is rollerz-live-probe.mjs.

export async function withRollerzStub(page, { seed = 0x5eed, balance = 1000000 } = {}) {
  // the real scripts would replace the stand-in: answer them with nothing
  await page.route(/^https:\/\/(test|prod)\.rollerz\.dev\//, (route) =>
    route.fulfill({ status: 200, contentType: 'application/javascript', body: '/* rollerz stub */' }));
  await page.addInitScript(installStub, { seed, balance });
}

// runs inside the page, before any of the game's code
function installStub({ seed, balance }) {
  let s = seed >>> 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const wait = (ms) => new Promise((k) => setTimeout(k, ms));

  const PRESETS = {
    classic: { payouts: [0, 0.5, 1, 2, 5, 20], method: 'geometric', rtp: 0.95 },
    steady: { payouts: [0, 0.5, 1, 1.5, 2, 3], method: 'geometric', rtp: 0.95 },
    spiky: { payouts: [0, 1, 2, 5, 20, 100], method: 'geometric', rtp: 0.95 },
    'always-pays': { payouts: [0.2, 0.5, 1, 2, 5], method: 'geometric', rtp: 0.95 },
    ragency: {
      payouts: [0, 0.25, 0.5, 0.8, 1, 1.2, 1.5, 2, 5, 10, 25, 49.98],
      probabilities: [0.0622, 0.05, 0.12, 0.2356, 0.25, 0.17, 0.07, 0.03, 0.008, 0.003, 0.0008, 0.0004],
    },
  };
  const AMOUNTS = [100, 200, 500, 1000, 2500, 5000, 10000];
  const rz = (window.__rz = { plays: [], collects: [], reports: [], updates: 0, force: null, balance, fail: {}, playCalls: 0 });

  class RollerzApiError extends Error {
    constructor(message, code) {
      super(message);
      this.name = 'RollerzApiError';
      this.code = code;
    }
  }

  let inited = false;
  let session = null;
  let preset = 'classic';
  const open = new Map(); // roundId -> result, until collected

  const sessionView = () => session && { ...session, preset };

  const pickBand = (p) => {
    if (Number.isInteger(rz.force)) {
      const b = Math.max(0, Math.min(p.payouts.length - 1, rz.force));
      rz.force = null;
      return b;
    }
    const probs = p.probabilities ?? p.payouts.map(() => 1 / p.payouts.length);
    let r = rand();
    for (let i = 0; i < probs.length; i++) {
      if (r < probs[i]) return i;
      r -= probs[i];
    }
    return probs.length - 1;
  };

  window.RollerzSDK = {
    Engines: { SINGLE_SHOT: 'single-shot', GO3: 'go3', STEPPER: 'stepper', TOP_1: 'top-1', TOP_3: 'top-3', PICK_ONE: 'pick-one', RIPPIN_RUMBLE: 'rippin-rumble', DISTRIBUTIONS: 'distributions' },
    RollerzApiError,
    async init(opts) {
      if (inited) throw new Error('SDK is already initialized');
      if (!opts?.engineId) throw new Error('init requires an engineId');
      inited = true;
      await wait(10);
    },
    async openGame() {
      if (!inited) throw new Error('init first');
      await wait(10);
      session = {
        sessionId: 'stub-session',
        balance: rz.balance,
        currency: { code: 'eur', prefix: '€', suffix: '', grouping: ',', decimal: '.', precision: 2, denomination: 100 },
        engineId: 'single-shot',
        mode: 'demo',
        choices: [{ choice: 'shot', playAmounts: AMOUNTS, minPlayAmount: 100, maxPlayAmount: 10000, defaultPlayAmount: 200 }],
        defaultChoice: 'shot',
        presets: PRESETS,
        defaultPreset: 'classic',
      };
      return sessionView();
    },
    getSession: () => sessionView(),
    getChoices: () => (session ? ['shot'] : []),
    getDefaultChoice: () => (session ? 'shot' : null),
    getPlayAmounts({ choice = 'shot' } = {}) {
      if (!session) throw new Error('openGame first');
      if (choice !== 'shot') throw new Error(`unknown choice ${choice}`);
      return [...AMOUNTS];
    },
    async setPreset(name) {
      if (open.size) throw new RollerzApiError('Collect the open round first', 'ROUND_OPEN');
      if (name && !(name in PRESETS)) throw new Error(`unknown preset ${name}`);
      preset = name ?? 'classic';
    },
    async getCheats() {
      // like production: no test outcomes here (probes force bands via __rz)
      throw new RollerzApiError('Test outcomes are not allowed', 'CHEATS_DISABLED');
    },
    async play(amount, opts = {}) {
      rz.playCalls++;
      if (!session) throw new Error('openGame first');
      if (rz.fail.play) {
        const code = rz.fail.play;
        rz.fail.play = null;
        await wait(15);
        const e = new RollerzApiError(code === 'SESSION_EXPIRED' ? 'Session expired' : `Failed: ${code}`, code);
        if (code === 'SESSION_EXPIRED') { e.lobbyUrl = 'https://rollerz.games/lobby'; e.exitTarget = 'parent'; }
        throw e;
      }
      if (!AMOUNTS.includes(amount)) throw new Error(`amount ${amount} is not available`);
      if ((opts.choice ?? 'shot') !== 'shot') throw new Error('unknown choice');
      if (opts.cheat) throw new RollerzApiError('Test outcomes are not allowed', 'CHEATS_DISABLED');
      if (open.size) throw new RollerzApiError('A round is still open', 'ROUND_OPEN');
      if (rz.balance < amount) throw new RollerzApiError('Insufficient balance', 'INSUFFICIENT_FUNDS');
      await wait(15);
      const p = PRESETS[preset];
      const band = pickBand(p);
      const payout = p.payouts[band];
      // a value inside the band, close to its payout — as the real engine pays
      const multiple = payout === 0 ? 0 : payout * (1 + (rand() - 0.5) * 0.03);
      const win = Math.floor(amount * multiple);
      rz.balance -= amount;
      const res = {
        roundId: `stub-${rz.plays.length + 1}-${Math.floor(rand() * 1e9)}`,
        balance: rz.balance,
        playAmount: amount,
        totalWinAmount: win,
        nextAction: ['collect'],
        data: { multiple, band, payout, params: p },
      };
      open.set(res.roundId, res);
      rz.plays.push({ roundId: res.roundId, amount, band, payout, win, preset });
      return res;
    },
    async collect(roundId) {
      const res = open.get(roundId);
      if (!res) throw new RollerzApiError('Unknown round', 'ROUND_NOT_FOUND');
      await wait(10);
      if (rz.fail.collect > 0) {
        rz.fail.collect--;
        throw new RollerzApiError('<img src=x onerror="window.__xss=1">Network hiccup', 'NETWORK_HICCUP');
      }
      open.delete(roundId);
      rz.balance += res.totalWinAmount;
      rz.collects.push({ roundId, paid: res.totalWinAmount, balance: rz.balance });
      return { balance: rz.balance, result: { ...res, nextAction: [] } };
    },
    canCollect: (id) => open.has(id),
    canStep: () => false,
    getSessionContext: () => ({ engineId: 'single-shot', sessionId: 'stub', source: 'fresh', serverUrl: null }),
    getGameId: () => 'fresh-pow',
    async getPlayer() { return { balance: rz.balance, currency: session?.currency }; },
    async close() {},
    log: Object.assign(() => {}, { score() {} }),
  };

  // Ragency: the verdict compares the reported win with the round's
  const shown = new Map();
  window.ragency = {
    version: 'stub',
    setLogging() {},
    updateWin(w) {
      rz.updates++;
      if (w?.roundId) shown.set(w.roundId, w);
    },
    reportResult(w) {
      const last = { ...(shown.get(w.roundId) ?? {}), ...w };
      const res = rz.plays.find((p) => p.roundId === w.roundId);
      const expected = res ? { winAmount: res.win, multiplier: Math.round((res.win / res.amount) * 1000) / 1000 } : null;
      const ok = !!res && last.winAmount === res.win;
      const out = { ok, expected, reported: { winAmount: last.winAmount, multiplier: last.multiplier, score: last.score } };
      rz.reports.push({ roundId: w.roundId, ...out, collectedBefore: rz.collects.some((c) => c.roundId === w.roundId) });
      return out;
    },
  };
}
