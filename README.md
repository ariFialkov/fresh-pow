# Fresh Pow ⛷️

A 3D "simulated multiplayer" betting racing game for mobile and desktop, installable as a PWA.
Five riders drop down a procedurally generated mountain — you control one of them, the other
four are bots that join the lobby like real players and race around you.

> **The money is the platform's.** Fresh Pow runs on the [Rollerz](https://rollerz.dev) platform.
> The balance, the stakes on offer, every round's result and every payout come from the
> platform's servers through its SDK. The game only displays money: it never computes a win,
> never holds a balance, and never decides an outcome.

## Play it

**https://arifialkov.github.io/fresh-pow/**

Deploys are automatic: every push to the default branch runs
[`deploy.yml`](.github/workflows/deploy.yml), which builds the app and force-pushes `dist/`
to the `gh-pages` branch. One-time setup if the link 404s: repo **Settings → Pages →
Source: "Deploy from a branch" → Branch: `gh-pages` / `(root)` → Save**.

On your phone, open the link and "Add to Home Screen" to install it as a PWA.

## How it works

### The betting core: Single Shot, steered by Ragency

The racing *feels* like a skill game, but the result is settled on the platform before the
gates open. Fresh Pow plays the platform's **Single Shot** math engine on its **`ragency`**
preset, and everything that touches money lives in [`src/game/rollerz.js`](src/game/rollerz.js):

1. **Stake.** *Drop In* (or *Race Again*) calls `sdk.play(stake)`. The stake is one of the
   amounts the session offers, and the server answers with the band the shot landed in and
   `totalWinAmount`, the stake times the paid multiple. That result is final.
2. **Race.** The band becomes a finishing position
   ([`src/game/outcome.js`](src/game/outcome.js)), and the bots pace themselves so the player
   crosses the line in it:

   | Placing | The band pays | On the `ragency` ladder | Share of rounds |
   |---------|---------------|-------------------------|-----------------|
   | 1st     | ×1.5 and up   | ×1.5, 2, 5, 10, 25, 49.98 | 11.2% |
   | 2nd     | above ×1      | ×1.2                    | 17%   |
   | 3rd     | ×1, stake back | ×1                     | 25%   |
   | 4th     | ×0.5 up to ×1 | ×0.5, 0.8               | 35.6% |
   | 5th     | under ×0.5    | ×0, 0.25                | 11.2% |

   A better finish always means a bigger prize. The placing is only the story told around the
   payout, and never changes it.
3. **Report.** The results screen counts the prize up to `totalWinAmount`, sending every
   value it shows to the Ragency engine (`ragency.updateWin`), then reports the round as
   played out (`ragency.reportResult`). Ragency certifies that what the player saw matches what
   the server decided.
4. **Collect.** `sdk.collect(roundId)` pays the win and closes the round. The way out of the
   results stays shut until it succeeds; a failed collect keeps the sheet up with a retry,
   which the platform guarantees is safe.

What keeps it safe:

- **No local money.** No balance, paytable, odds or payout math exists in the client. The
  game reads the balance and the stakes from the session and shows the server's figures.
- **One round at a time.** `play` refuses before sending anything while a round is open or
  another play is on its way, so a double tap or a held button can never stake twice.
- **Every platform error is handled by its code.** A session that has ended sends the player
  back to the platform's lobby; a blocked territory or a second window stops the game; a call
  the server cannot vouch for asks for a reload and is never resent.
- **Server text is never markup.** Error messages and the currency's prefix and suffix are
  escaped before they reach the page.
- **Test outcomes stay out of releases.** Forcing a band (the platform's dev panel) exists in
  development builds only, and only where the server allows it, which production never does.
  A release bundle contains none of that code.
- **The SDK host is pinned at build time.** The script tags come from `VITE_ROLLERZ_URL`,
  `https://test.rollerz.dev` by default. Any value other than the testing or production
  origin fails the build. For a release: `VITE_ROLLERZ_URL=https://prod.rollerz.dev npm run build`.

- **Bots are pacing controllers, not racers** ([`src/game/bots.js`](src/game/bots.js)).
  Through the race they shuffle dramatically around the player using seeded noise, then over
  the last quarter their target offsets smoothly flatten into the drawn finishing gaps.
  Two hard guarantees hold no matter what the player does (stops dead, stumbles, tucks the
  whole way down):
  - a bot destined to finish **behind** never crosses the line before the player;
  - a bot destined to finish **ahead** always reaches the line first (rubber-band top speed
    plus an autopilot that kicks in if the player parks mid-race).

### The game around it

- **Lobby scene** — summit vista of the *actual* course about to be raced, five start gates,
  bots "joining" one by one with fake usernames, ride selector, the session's stakes, and
  what each placing can pay.
- **12 rides** — 4 skis, 4 snowboards, 4 sleds (including an ice saucer). Purely cosmetic;
  identical handling, different silhouettes/stances.
- **Pro shop and lodge points** — rides and outfits unlock with lodge points, earned by riding:
  40 per finished run plus a tenth of its style points. They are not money and never touch
  the balance; they cannot be bought, cashed out or staked.
- **Procedural mountain** ([`src/game/terrain.js`](src/game/terrain.js)) — every race a fresh
  seed: meandering valley, rolls, mogul fields, kicker jumps, cliff drops, crevices, boulders,
  tree lines, course flags, finish arch. `heightAt(x,z)` is a pure function of the seed, so
  physics and rendering always agree.
- **Obstacles** — trees and boulders stumble you (brief slow + wobble); bots script their own
  stumbles for drama.
- **Tricks** — swipe (or tap WASD) in the air for spins and flips; chain swipes for combos.
  Release your tuck right at the lip for extra pop. Land mid-rotation and you crash.
  Style points are cosmetic — they never touch the payout.
- **Jumping** — a single tap (or `SPACE`) pops the rider off the snow anywhere, no lip needed:
  a little under a metre up and two thirds of a second of hang, enough to clear something you
  saw late or to open the trick window on a flat pitch. It costs a little run, and riding a
  real lip still throws much harder. The press loads the knees before the rider leaves the
  snow, the way an ollie works — the legs compress, the arms come up and fold in, then the
  legs drive out and the arms sweep down and back through the takeoff. That wind-up is about
  110 ms; a press up to `JUMP_BUFFER` early still fires on the frame it was meant for.
- **Speed** — one constant, `SPEED_SCALE` in [`src/game/tuning.js`](src/game/tuning.js), sets
  how fast the whole mountain runs: the player's drag-limited top speed and the bots' paces
  together. Acceleration stays out of it, so raising the top end does not change the pull off
  the mark — it just takes longer to get there. It ships at `1`, the pace the game was tuned
  and playtested at; everything it touches is a plain multiplication, so at `1` every term is
  exactly its tuned value. Raising it does work, but it was tried at `2.25` and made the game
  markedly harder to read and ride, so treat anything above `1` as an experiment.

## Controls

| Action | Mobile | Desktop | Gamepad |
|--------|--------|---------|---------|
| Carve left/right | pull left/right | `A` / `D` | left stick / D-pad |
| Tuck (speed) | pull up + hold | hold `W` | hold `RT` / `R2` |
| Brake / hard stop | pull down + hold | hold `S` | hold `LT` / `L2` |
| Jump | single tap | `SPACE` | `A` / `✕` |
| Tricks (airborne) | swipe any direction | tap `W`/`A`/`S`/`D` | `LB`/`RB` spin, `Y`/`X` flip, or flick the right stick |
| Specials (airborne) | diagonal swipe | two direction keys together | two of those buttons together, or a diagonal flick |
| Max jump pop | release tuck right at the lip | release `W` at the lip | release `RT` at the lip |
| Knuckle huck | brake into the lip | brake into the lip | `LT` into the lip |
| Menus | tap | click | stick/D-pad to aim, `A` confirms, `B` backs out, `Start` drops in |

A tap is a touch that goes down and straight back up without travelling, so it can never be
confused with a hold (tuck/brake) or a flick (a trick). A mouse click is not a jump — on a
desktop the jump is the space bar.

Any standard-mapping pad works; PS5 and Xbox controllers both report that mapping over USB
and Bluetooth. Browsers hide gamepads until one of their buttons is pressed, so press
anything once and the control hint switches over. Nothing needs selecting: keyboard, touch
and pad are all live at once, and the game reads whichever one is being used — a finger on
the screen owns the steering while it is down, and otherwise the stick leads the keys.

Haptics are wired to the things worth feeling: the kick off a jump, a landing, a crash, a
rider knocking you flat, a boost gate, and crossing the line. Pads that cannot do them are
left alone.

## Development

```bash
npm install
npm run dev        # local dev server
npm run build      # production build -> dist/
npm run preview    # serve the build
```

Tests (headless Chromium via Playwright):

```bash
node scripts/smoke.mjs        # boots lobby -> race, drives, fails on console errors
node scripts/e2e.mjs          # finish order matches the round; prize, Ragency report and collect check out
node scripts/rollerz-live-probe.mjs  # the same against the real testing server, one round per placing
FULL=1 node scripts/e2e.mjs   # same, but rides the whole mountain (slow headless)
node scripts/sim.mjs          # pure physics sim over a real terrain seed
node scripts/gen-icons.mjs    # regenerate PWA icons (no image deps needed)
```

## PWA

`public/manifest.webmanifest` + `public/sw.js` make the game installable and playable offline
after first load (shell precache + cache-first runtime caching of hashed assets). Deploy the
`dist/` folder to any static host — the base path is relative, so sub-path hosting (e.g.
GitHub Pages) works out of the box.

### Uploading to Rollerz: `.bin` models

Builds are uploaded with `rollerz push` (`@rollerz/game-devs`), which only accepts the file
types on its allowlist. `.glb` and `.fbx` are not on it; `.bin` is. The models are glTF
binaries and `GLTFLoader` identifies them by their magic bytes rather than their name, so
every build ships them as `.bin`: `npm run build` gives `dist/models/props.bin` and so on,
with nothing to set. Another extension is one variable away:

```bash
VITE_MODEL_EXT=glb npm run build   # dist/models/props.glb, the plain names
```

The extension is decided once, in `vite.config.js`: the build renames what it emits and
hands the same value to `src/game/assets.js`, which builds the URLs, so the two never
drift. The build also checks everything it wrote against the uploader's allowlist and fails,
naming the files, if `rollerz push` would refuse any of them. Converting to FBX is not an option: the format cannot carry the meshopt
compression or packed textures these files rely on, and the assets would grow roughly
tenfold. The `.fbx` files under `public/models` are the originals the `tools/*.html`
converters read during development; nothing loads them at runtime and the build leaves them
out of `dist/`.

## Architecture

```
src/
  main.js            renderer, scene switching, game loop, SW registration
  game/
    rng.js           seeded PRNG + value noise (mulberry32)
    rollerz.js       the Rollerz platform: session, play, Ragency, collect, errors
    outcome.js       which placing a Single Shot band stands for
    venues.js        the nine venues (scenery only)
    state.js         ride, outfit, lodge points, last stake (localStorage)
    input.js         unified swipe/WASD/gamepad input
    gamepad.js       pad polling: ride controls, menu focus, haptics
    terrain.js       procedural course: heightfield, features, obstacles, meshes
    riderMesh.js     low-poly rider rigs + 12 gear models + poses
    player.js        player physics: slope accel, drag, air, tricks, stumbles
    bots.js          pacing controllers that realize the drawn outcome
    menu.js          lobby scene (joins, gear select, stake)
    race.js          race scene (countdown, camera, finish, settle)
    hud.js           DOM overlays: lobby UI, race HUD, results
    world.js         sky dome, lights, snowfall
```
