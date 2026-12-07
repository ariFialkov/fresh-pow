// Gamepad support, driven by a stand-in pad. The browser will not let a
// script create a real one, so navigator.getGamepads is replaced before the
// app boots with a snapshot the test controls — which is exactly the shape
// the driver reads, so everything downstream of it is the real thing.
//
// Checks the lobby (focus moves, A confirms, Start drops in), the ride
// (carve, triggers, jump, shoulder spins, right-stick tricks and specials),
// the deadzone, and that haptics reach the pad.
import { chromium } from 'playwright';
import { preview } from 'vite';
import { withRollerzStub } from './rollerz-stub.mjs';

const port = Number(process.env.PORT || 4393);
const server = await preview({ preview: { port, strictPort: true } });
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
await withRollerzStub(page); // the platform, offline
page.on('pageerror', (e) => console.error('pageerror:', e));
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };

// a pad the test can pose, installed before any app code runs
await page.addInitScript(() => {
  const state = {
    id: 'Fresh Pow Test Pad (STANDARD GAMEPAD)',
    index: 0,
    connected: true,
    mapping: 'standard',
    timestamp: 0,
    axes: [0, 0, 0, 0],
    buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })),
    vibrationActuator: {
      playEffect(type, opts) {
        window.__rumbles.push({ type, ...opts });
        return Promise.resolve('complete');
      },
    },
  };
  window.__rumbles = [];
  window.__pad = {
    state,
    set(axes = {}, buttons = {}) {
      for (const [i, v] of Object.entries(axes)) state.axes[i] = v;
      for (const [i, v] of Object.entries(buttons)) {
        state.buttons[i] = { pressed: v >= 0.5, touched: v > 0, value: v };
      }
      state.timestamp = performance.now();
    },
    clear() {
      state.axes = [0, 0, 0, 0];
      state.buttons = state.buttons.map(() => ({ pressed: false, touched: false, value: 0 }));
    },
  };
  navigator.getGamepads = () => [state, null, null, null];
});

await page.goto(`http://localhost:${port}/?event=utah&format=race`);
await page.waitForFunction(() => { const b = document.querySelector('#start-btn'); return b && !b.disabled; }, undefined, { timeout: 120000 });

// ---- 1. the lobby ----
// the driver is polled from the render loop; step it by hand so each press
// is a clean edge rather than whatever the frame rate happened to catch
const padStep = async (axes = {}, buttons = {}, frames = 1) => page.evaluate(
  ([a, b, n]) => {
    window.__pad.set(a, b);
    for (let i = 0; i < n; i++) window.__fp.pad.poll(1 / 60);
  }, [axes, buttons, frames]
);
const release = async (frames = 1) => page.evaluate((n) => {
  window.__pad.clear();
  for (let i = 0; i < n; i++) window.__fp.pad.poll(1 / 60);
}, frames);

await padStep({}, {}, 2);
const first = await page.evaluate(() => document.querySelector('.pad-focus')?.id || document.querySelector('.pad-focus')?.textContent?.trim());
check(first === 'start-btn', `the pad takes the lobby and starts on the drop-in button: "${first}"`);

// the bet chips sit directly above the drop-in button, so up should reach
// them — and the pad, not the test, has to be the thing that moves
await padStep({}, { 12: 1 }, 1); // D-pad up
await release(1);
const moved = await page.evaluate(() => {
  const f = document.querySelector('.pad-focus');
  return { id: f?.id || f?.textContent?.trim(), chip: f?.classList.contains('chip'), v: Number(f?.dataset?.v) };
});
check(moved.id !== first, `a direction moves the focus: "${first}" -> "${moved.id}"`);

// A confirms whatever the pad is pointing at
const betBefore = await page.evaluate(() => window.__fp.menu.hud.bet);
await padStep({}, { 0: 1 }, 1); // A / Cross
await release(1);
const betNow = await page.evaluate(() => window.__fp.menu.hud.bet);
check(moved.chip ? betNow === moved.v : betNow === betBefore,
  `A confirms the focused control: bet ${betBefore} -> ${betNow} on "${moved.id}"`);

// a look at where the pad is pointing, for visual QA of the focus ring
await page.screenshot({ path: 'scratch-pad-lobby.png' });

// Start takes the primary action from anywhere
await padStep({}, { 9: 1 }, 1); // Start / Options
await release(1);
await page.waitForFunction(() => window.__fp?.race?.stateName === 'racing', undefined, { timeout: 120000 });
check(true, 'Start drops into the race from the lobby');

// ---- 2. riding ----
await page.evaluate(() => {
  const r = window.__fp.race;
  const orig = r.update.bind(r);
  r.update = () => {};
  // one hand-stepped tick: read the pad, then run that much game time
  window.__tick = (n = 1) => {
    for (let i = 0; i < n; i++) { window.__fp.pad.poll(1 / 60); orig(1 / 60); }
  };
  window.__flat = () => {
    const P = r.player, t = r.terrain, s = 300;
    const x = t.centerAt(s);
    P.pos.set(x, t.groundAt(x, -s), -s);
    P.speed = 18; P.yaw = P.travelYaw = 0; P.airborne = false;
    P.stumbleT = 0; P.knockT = 0; P.immuneT = 1e9; P._ollieT = -1;
    P.combo = []; P.pending = 0; P.trickSpin = P.spinDone = P.trickFlip = P.flipDone = 0;
    window.__pad.clear();
    window.__fp.input.clearJump();
    window.__tick(2);
  };
  const P = r.player;
  r.hud.trickToast = ((orig) => (a, b) => { if (String(a).startsWith('STOMPED')) P._lastCombo = b; orig(a, b); })(r.hud.trickToast.bind(r.hud));
});
const tick = async (axes = {}, buttons = {}, frames = 1) => page.evaluate(
  ([a, b, n]) => { window.__pad.set(a, b); window.__tick(n); }, [axes, buttons, frames]
);

// carve: the stick steers, and a resting stick does not
const steerRead = await page.evaluate(async () => {
  const out = {};
  window.__flat();
  window.__pad.set({ 0: 0.15 }, {}); window.__tick(3);
  out.rest = +window.__fp.input.steer.toFixed(3);
  window.__pad.set({ 0: 1 }, {}); window.__tick(3);
  out.full = +window.__fp.input.steer.toFixed(3);
  window.__pad.set({ 0: -1 }, {}); window.__tick(3);
  out.left = +window.__fp.input.steer.toFixed(3);
  window.__pad.set({ 0: 0.6 }, {}); window.__tick(3);
  out.half = +window.__fp.input.steer.toFixed(3);
  window.__pad.clear(); window.__tick(2);
  out.centred = +window.__fp.input.steer.toFixed(3);
  return out;
});
check(steerRead.rest === 0 && steerRead.full === 1 && steerRead.left === -1 && steerRead.half > 0.2 && steerRead.half < 0.6 && steerRead.centred === 0,
  `left stick carves: rest ${steerRead.rest}, half ${steerRead.half}, full ${steerRead.full}/${steerRead.left}, centred ${steerRead.centred}`);

// triggers: RT tucks, LT brakes, each with its own hysteresis
const trig = await page.evaluate(() => {
  const inp = window.__fp.input;
  const out = {};
  window.__flat();
  window.__pad.set({}, { 7: 0.3 }); window.__tick(2); out.rtLight = inp.tuck;
  window.__pad.set({}, { 7: 0.9 }); window.__tick(2); out.rtHeld = inp.tuck;
  window.__pad.set({}, { 7: 0.42 }); window.__tick(2); out.rtStillHeld = inp.tuck; // hysteresis
  window.__pad.set({}, { 7: 0.1 }); window.__tick(2); out.rtOff = inp.tuck;
  window.__pad.set({}, { 6: 0.9 }); window.__tick(2); out.ltBrake = inp.brake;
  window.__pad.clear(); window.__tick(2); out.clear = inp.brake || inp.tuck;
  return out;
});
check(!trig.rtLight && trig.rtHeld && trig.rtStillHeld && !trig.rtOff && trig.ltBrake && !trig.clear,
  `triggers: RT tuck (light ${trig.rtLight}, held ${trig.rtHeld}, hysteresis ${trig.rtStillHeld}, off ${trig.rtOff}), LT brake ${trig.ltBrake}`);

// A jumps — through the ollie's wind-up, and the pad gets told about it
const jump = await page.evaluate(() => {
  window.__rumbles.length = 0;
  window.__flat();
  const P = window.__fp.race.player;
  window.__pad.set({}, { 0: 1 }); window.__tick(1);
  window.__pad.clear();
  const loaded = P._ollieT >= 0;
  window.__tick(9);
  return { loaded, airborne: P.airborne, vy: +P.vy.toFixed(2), rumbles: window.__rumbles.length };
});
check(jump.loaded && jump.airborne && jump.rumbles > 0,
  `A jumps: loads then leaves the snow (vy ${jump.vy}), pad buzzed ${jump.rumbles}x`);

// pressing A in mid-air is spent, and must not shake the pad for nothing
const midairBuzz = await page.evaluate(() => {
  const P = window.__fp.race.player;
  window.__flat();
  P.airborne = true; P.vy = 9; window.__tick(1);
  window.__rumbles.length = 0;
  window.__pad.set({}, { 0: 1 }); window.__tick(1);
  window.__pad.clear(); window.__tick(1);
  return { rumbles: window.__rumbles.length, ollie: P._ollieT };
});
check(midairBuzz.rumbles === 0 && midairBuzz.ollie < 0,
  `A in mid-air does nothing and buzzes nothing: ${midairBuzz.rumbles} rumbles`);

// LB / RB spin, in the air
const spins = await page.evaluate(() => {
  const P = window.__fp.race.player;
  const out = {};
  const launch = () => {
    window.__flat();
    P.airborne = true; P.vy = 9; P.combo = []; P.pending = 0;
    P.trickSpin = P.spinDone = P.trickFlip = P.flipDone = 0;
    window.__tick(1);
  };
  const press = (i) => {
    window.__pad.set({}, { [i]: 1 }); window.__tick(1);
    window.__pad.clear(); window.__tick(1);
    // a lone direction waits 120 ms of wall time for a partner before it
    // counts as one trick; game time is stepped by hand here, so close it
    P._flushTrick(true);
  };
  launch(); press(4); out.lb = [...P.combo];
  launch(); press(5); out.rb = [...P.combo];
  launch(); press(3); out.y = [...P.combo];
  launch(); press(2); out.x = [...P.combo];
  // two of them at once is a special, with no stick involved
  launch();
  window.__pad.set({}, { 4: 1, 3: 1 }); window.__tick(1);
  window.__pad.clear(); window.__tick(1);
  out.both = [...P.combo];
  out.bothSpecial = P._special?.kind ?? null;
  return out;
});
check(spins.lb[0] === 'Backside 360' && spins.rb[0] === 'Frontside 360',
  `shoulders spin: LB ${JSON.stringify(spins.lb)}, RB ${JSON.stringify(spins.rb)}`);
check(spins.y[0] === 'Front Flip' && spins.x[0] === 'Backflip',
  `face buttons flip: Y ${JSON.stringify(spins.y)}, X ${JSON.stringify(spins.x)}`);
check(spins.both.length === 1 && spins.both[0] === 'Backside Rodeo' && spins.bothSpecial === 'grab',
  `two buttons together throw a special with no stick: ${JSON.stringify(spins.both)} (${spins.bothSpecial})`);

// the right stick: a straight flick is one trick, a diagonal is a special
const flicks = await page.evaluate(() => {
  const P = window.__fp.race.player;
  const out = {};
  const launch = () => {
    window.__flat();
    P.airborne = true; P.vy = 9; P.combo = []; P.pending = 0;
    P._pendDir = null; P._special = null;
    P.trickSpin = P.spinDone = P.trickFlip = P.flipDone = 0;
    window.__tick(1);
  };
  const flick = (x, y) => {
    window.__pad.set({ 2: x, 3: y }); window.__tick(1);
    window.__pad.set({ 2: 0, 3: 0 }); window.__tick(2);
    P._flushTrick(true); // close the wall-clock window the probe cannot wait out
  };
  launch(); flick(0, -1); out.up = [...P.combo];
  launch(); flick(0, 1); out.down = [...P.combo];
  launch(); flick(-1, 0); out.left = [...P.combo];
  launch(); flick(-0.8, -0.8); out.diagonal = [...P.combo]; out.special = P._special?.kind ?? null;
  // a stick that only drifts off centre throws nothing
  launch(); flick(0.3, -0.3); out.drift = [...P.combo];
  return out;
});
check(flicks.up[0] === 'Front Flip' && flicks.down[0] === 'Backflip' && flicks.left[0] === 'Backside 360',
  `right stick throws tricks: up ${JSON.stringify(flicks.up)}, down ${JSON.stringify(flicks.down)}, left ${JSON.stringify(flicks.left)}`);
check(flicks.diagonal.length === 1 && flicks.diagonal[0] === 'Backside Rodeo' && flicks.special === 'grab',
  `a diagonal flick throws a special: ${JSON.stringify(flicks.diagonal)} (${flicks.special})`);
check(flicks.drift.length === 0, `a stick drifting off centre throws nothing: ${JSON.stringify(flicks.drift)}`);

// a crash reaches the pad as the hardest buzz there is
const crash = await page.evaluate(() => {
  window.__flat();
  window.__rumbles.length = 0;
  window.__fp.race.player.stumble('probe');
  return window.__rumbles;
});
check(crash.length > 0 && crash[0].strongMagnitude >= 0.7,
  `a crash shakes the pad: ${JSON.stringify(crash[0] ?? null)}`);

// the hint tells a pad player about the pad
const hint = await page.evaluate(() => document.querySelector('#controls-hint')?.textContent ?? '');
check(/left stick/.test(hint) && /RT tuck/.test(hint), `the control hint is the pad's: "${hint.slice(0, 64)}…"`);

console.log(fails ? `GAMEPAD FAILED (${fails})` : 'GAMEPAD OK');
await browser.close(); await server.close(); process.exit(fails ? 1 : 0);
