import * as THREE from 'three';
import './style.css';
import { Input } from './game/input.js';
import { GamepadDriver } from './game/gamepad.js';
import { MenuScene, rosterFor } from './game/menu.js';
import { RaceScene } from './game/race.js';
import { randomSeed } from './game/rng.js';
import { platform } from './game/rollerz.js';
import { Quality } from './game/world.js';
import { EVENTS } from './game/venues.js';
import { FORMATS, rollFormat, formatById } from './game/formats.js';
import { showEventRoller, showNotice } from './game/hud.js';
import { loadCharacters } from './game/characters.js';
import { loadProps } from './game/props.js';
import { loadAnimals } from './game/animals.js';

const app = document.getElementById('app');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
app.appendChild(renderer.domElement);

const input = new Input(renderer.domElement);
// the Gamepad API hands out snapshots rather than events, so the pad is read
// once a frame from the loop below
const pad = new GamepadDriver(input);
pad.onConnect = (name) => {
  console.info('gamepad:', name);
  current?.hud?.padConnected?.();
};
// the input layer publishes itself for the probes (and for devtools); the
// scenes merge themselves into the same object as they come and go
window.__fp = { ...window.__fp, input, pad, platform };

let current = null;

function setScene(scene) {
  if (current) current.destroy();
  current = scene;
  current.resize(innerWidth, innerHeight);
}

// The platform session can end under the game: the launch expired, the
// player opened it elsewhere, the platform closed it. From then on every
// call fails, so the game stops asking and tells the player what to do.
let halted = false;
const STOPS = ['session-end', 'blocked', 'elsewhere', 'reload', 'fatal'];

function halt(info) {
  if (halted) return;
  halted = true;
  const actions = [];
  let message = info.message;
  if (info.kind === 'reload') {
    actions.push({ label: 'Reload', primary: true, onClick: () => location.reload() });
  } else if (info.kind === 'session-end') {
    if (info.lobbyUrl) actions.push({ label: 'Back to the lobby', primary: true, onClick: () => platform.exitToLobby(info) });
    else message += ' Relaunch the game from the platform to keep playing.';
  }
  showNotice({ title: info.kind === 'closed' ? 'Game closed' : 'Session over', message, actions });
}
platform.on('closed', () => halt({ kind: 'closed', message: 'The game was closed by the platform.' }));

/** Bring the platform up, asking the player before each retry. */
async function connectPlatform() {
  for (;;) {
    try {
      await platform.connect();
      return true;
    } catch (err) {
      const info = platform.classify(err);
      if (STOPS.includes(info.kind)) {
        halt(info);
        return false;
      }
      // the script itself never arrived: only a reload fetches it again
      const unreachable = info.code === 'SDK_UNREACHABLE';
      await new Promise((resolve) => showNotice({
        title: "Can't reach the mountain",
        message: unreachable ? "Couldn't reach the game server. Check your connection and try again." : info.message,
        actions: [{ label: unreachable ? 'Reload' : 'Try again', primary: true, onClick: unreachable ? () => location.reload() : resolve }],
      }));
    }
  }
}

function toMenu() {
  const seed = randomSeed();
  setScene(new MenuScene(seed, (opts) => placeAndRace(opts)));
}

/**
 * Stake first, race second. The round is played on the platform before the
 * gate opens — the result is fixed from that moment, and the race is built
 * around it. If the play fails nothing was staked, so the player is back in
 * the lodge with the reason.
 */
async function placeAndRace(opts) {
  if (halted) return;
  const lodge = current instanceof MenuScene ? current : null;
  lodge?.hud.setPlacing(true);
  let round;
  try {
    round = await platform.play(opts.bet);
  } catch (err) {
    const info = platform.classify(err);
    if (STOPS.includes(info.kind)) return halt(info);
    if (!lodge) toMenu();
    current.hud?.setPlacing?.(false);
    current.hud?.toast?.(info.message);
    return;
  }
  rollThenRace({ ...opts, round });
}

/** Draw tonight's event and format, run the slot-machine reveal, then drop in. */
const urlq = new URLSearchParams(location.search);
function rollThenRace(opts) {
  const forced = EVENTS.find((e) => e.id === urlq.get('event'));
  const event = forced ?? EVENTS[Math.floor(Math.random() * EVENTS.length)];
  const forcedFmt = formatById(urlq.get('format'));
  const format = forcedFmt ?? rollFormat();
  if (forced || forcedFmt) startRace({ ...opts, event, format }); // dev/photo mode skips the roller
  else showEventRoller(EVENTS, event, FORMATS, format, () => startRace({ ...opts, event, format }));
}

function startRace(opts) {
  setScene(
    new RaceScene(opts, input, {
      onExit: (next) => {
        if (next === 'again' && !halted && platform.canAfford(opts.bet)) {
          // quick re-race: same stake and gear, fresh mountain, roster and event
          const seed = randomSeed();
          placeAndRace({ seed, bet: opts.bet, gear: opts.gear, outfit: opts.outfit, bots: rosterFor(seed) });
        } else {
          toMenu();
        }
      },
      onFatal: halt,
    })
  );
}

addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  if (current) current.resize(innerWidth, innerHeight);
});

// Adaptive resolution: drop render scale on devices that can't hold frame
// rate, climb back when there's headroom. Keeps powder + dense terrain smooth
// on weak phones without touching capable hardware.
const MAX_DPR = Math.min(devicePixelRatio, 2);
let dprScale = 1;
let fpsAcc = 0;
let fpsN = 0;
let fpsTimer = 0;

const clock = new THREE.Clock();
let sinceScale = 1e9; // seconds since the render scale last moved
renderer.setAnimationLoop(() => {
  const rawDt = clock.getDelta();
  const dt = Math.min(rawDt, 0.05);

  // Resolution changes happen BEFORE this frame renders: resizing the
  // drawing buffer clears it, and a resize after render() leaves that
  // empty buffer on screen for a frame — a black flash. Hysteresis keeps a
  // scene that sits near a threshold from flip-flopping every window.
  fpsAcc += rawDt;
  fpsN++;
  fpsTimer += rawDt;
  sinceScale += rawDt;
  if (fpsTimer > 3 && fpsN > 10) {
    const fps = fpsN / fpsAcc;
    let next = dprScale;
    if (fps < 42 && Quality.shadows) {
      // shadows are the first thing to go on a struggling device
      Quality.shadows = false;
      if (current?.sun) current.sun.castShadow = false;
    } else if (fps < 40 && dprScale > 0.55 && sinceScale > 6) next = Math.max(0.55, dprScale - 0.15);
    else if (fps > 58 && dprScale < 1 && sinceScale > 20) next = Math.min(1, dprScale + 0.1);
    if (next !== dprScale) {
      dprScale = next;
      sinceScale = 0;
      renderer.setPixelRatio(MAX_DPR * dprScale);
      renderer.setSize(innerWidth, innerHeight);
    }
    fpsAcc = 0;
    fpsN = 0;
    fpsTimer = 0;
  }

  pad.poll(dt);

  if (current) {
    current.update(dt);
    renderer.render(current.scene, current.camera);
  }
});

// character models load before the lodge opens
(async () => {
  const loadEl = document.createElement('div');
  loadEl.id = 'boot-loading';
  loadEl.textContent = 'WAXING THE GEAR…';
  document.getElementById('ui').appendChild(loadEl);
  let connected = false;
  try {
    // the mountain loads while the platform opens the session; the lodge
    // needs both — the stakes and the balance come with the session
    [connected] = await Promise.all([connectPlatform(), loadCharacters(), loadProps(), loadAnimals()]);
  } finally {
    loadEl.remove();
  }
  if (connected && !halted) toMenu();
})();

// ---- PWA ----
if ('serviceWorker' in navigator && !location.hostname.includes('localhost')) {
  addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
