// Unified input for touch (quad-directional swipe/pull), keyboard
// (WASD/arrows) and gamepad (see gamepad.js, which writes into this).
//
// Continuous state (read every frame):
//   steer  -1..1   (A/D, horizontal pull from the touch anchor, left stick)
//   brake  bool    (hold S, pull down and hold, left trigger)
//   tuck   bool    (hold W, pull up and hold, right trigger)
// Discrete events (for tricks while airborne):
//   onSwipe(dir)   dir in 'left' | 'right' | 'up' | 'down'
// Latched one-shots (drained once per frame by whoever acts on them):
//   consumeJump()  true on the frame after the jump was asked for —
//                  SPACE, a single tap, or the gamepad's A/Cross
// Timing helpers:
//   lastTuckRelease  performance.now() ms of the last moment tuck was let go
//                    (used for the "release at the lip for max pop" mechanic)
//
// The three sources are merged every time any of them changes: a touch's
// steering wins while a finger is down (it is the only absolute one), and
// otherwise the stick leads the keyboard. Holds are the union — whichever
// device is asking for tuck or brake gets it.

const SWIPE_DIST = 46; // px of fast movement that counts as a trick swipe
const HOLD_DIST_Y = 52; // px of sustained pull that engages tuck/brake
const STEER_RANGE = 75; // px of horizontal pull for full steering lock
// a tap is a touch that goes down and comes back up quickly without
// travelling — anything longer or further is a hold or a swipe instead
const TAP_MS = 260;
const TAP_SLOP = 18; // px the finger may wander and still count as a tap
// a jump asked for a beat before touchdown still fires on landing, so a
// hop out of a landing does not have to be timed to the frame
const JUMP_BUFFER = 150; // ms

export class Input {
  constructor(target) {
    this.steer = 0;
    this.brake = false;
    this.tuck = false;
    this.lastTuckRelease = -1e9;
    this.onSwipe = null;
    this._jumpAt = -1e9; // when the last jump was asked for
    this.rumbleFn = null; // set by the gamepad driver when a pad is attached

    // per-source state, merged in _apply()
    this._kbSteer = 0;
    this._kbTuck = false;
    this._kbBrake = false;
    this._touchSteer = 0;
    this._touchTuck = false;
    this._touchBrake = false;
    this._padSteer = 0;
    this._padTuck = false;
    this._padBrake = false;

    this._keys = new Set();
    this._touch = null; // { id, ax, ay, sx, sy, st } anchor + swipe segment origin

    this._onKeyDown = (e) => this._keyDown(e);
    this._onKeyUp = (e) => this._keyUp(e);
    this._onPointerDown = (e) => this._pointerDown(e);
    this._onPointerMove = (e) => this._pointerMove(e);
    this._onPointerUp = (e) => this._pointerUp(e);

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    target.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('pointercancel', this._onPointerUp);
    // a key held while the window loses focus never sends its keyup — drop
    // the held set so it can't stay stuck (and block that key's next press
    // from counting as a fresh trick swipe)
    this._onBlur = () => {
      this._keys.clear();
      this._applyKeys();
    };
    window.addEventListener('blur', this._onBlur);
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointercancel', this._onPointerUp);
  }

  /**
   * Merge the sources into the state the game reads. A finger down owns the
   * steering — it is an absolute position rather than a nudge — and
   * otherwise the stick leads, falling back to the keys. Holds are a union.
   */
  _apply() {
    const touching = this._touch !== null;
    this.steer = touching ? this._touchSteer : (this._padSteer || this._kbSteer);
    const tuck = (touching && this._touchTuck) || this._kbTuck || this._padTuck;
    const brake = (touching && this._touchBrake) || this._kbBrake || this._padBrake;
    if (this.tuck && !tuck) this.lastTuckRelease = performance.now();
    this.tuck = tuck;
    this.brake = brake;
  }

  /** The gamepad's continuous controls, written once a frame. */
  setPadState(steer, tuck, brake) {
    this._padSteer = steer;
    this._padTuck = tuck;
    this._padBrake = brake;
    this._apply();
  }

  /** Ask for a jump — the same request a tap or SPACE makes. */
  requestJump() {
    this._jumpAt = performance.now();
  }

  /** A trick direction from any source. */
  swipe(dir) {
    if (this.onSwipe) this.onSwipe(dir);
  }

  /**
   * Haptics, if something is attached that can do them. Named by what
   * happened rather than by motor strengths, so callers stay out of the
   * gamepad's business.
   */
  rumble(kind) {
    this.rumbleFn?.(kind);
  }

  /** Jump asked for and not yet acted on? Drains the request. */
  consumeJump() {
    if (performance.now() - this._jumpAt > JUMP_BUFFER) return false;
    this._jumpAt = -1e9;
    return true;
  }

  /** Forget a buffered jump (between scenes, or across a freeze). */
  clearJump() {
    this._jumpAt = -1e9;
  }

  // ---------- keyboard ----------
  _keyDown(e) {
    const k = e.key.toLowerCase();
    if (k === ' ' || e.code === 'Space') {
      e.preventDefault(); // space scrolls the page otherwise
      if (!e.repeat) this._jumpAt = performance.now();
      return;
    }
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      e.preventDefault();
      if (!this._keys.has(k)) {
        // fresh press doubles as a trick swipe while airborne
        const dir = { w: 'up', arrowup: 'up', s: 'down', arrowdown: 'down', a: 'left', arrowleft: 'left', d: 'right', arrowright: 'right' }[k];
        if (dir) this.swipe(dir);
      }
      this._keys.add(k);
      this._applyKeys();
    }
  }

  _keyUp(e) {
    const k = e.key.toLowerCase();
    if (this._keys.delete(k)) this._applyKeys();
  }

  _applyKeys() {
    const has = (...ks) => ks.some((k) => this._keys.has(k));
    const left = has('a', 'arrowleft');
    const right = has('d', 'arrowright');
    this._kbSteer = (right ? 1 : 0) - (left ? 1 : 0);
    this._kbTuck = has('w', 'arrowup');
    this._kbBrake = has('s', 'arrowdown');
    this._apply();
  }

  // ---------- touch / pointer ----------
  _pointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (this._touch) return; // single-finger control
    this._touch = {
      id: e.pointerId, kind: e.pointerType, ax: e.clientX, ay: e.clientY, sx: e.clientX, sy: e.clientY,
      st: performance.now(), down: performance.now(), far: 0, swiped: false,
    };
  }

  _pointerMove(e) {
    const t = this._touch;
    if (!t || e.pointerId !== t.id) return;

    // continuous: offset from anchor
    const dx = e.clientX - t.ax;
    const dy = e.clientY - t.ay;
    t.far = Math.max(t.far, Math.hypot(dx, dy)); // how far this touch ever strayed
    this._touchSteer = Math.max(-1, Math.min(1, dx / STEER_RANGE));
    this._touchTuck = dy < -HOLD_DIST_Y;
    this._touchBrake = dy > HOLD_DIST_Y;
    this._apply();

    // discrete: fast swipe segments for tricks
    const sdx = e.clientX - t.sx;
    const sdy = e.clientY - t.sy;
    const now = performance.now();
    if (now - t.st < 260 && Math.hypot(sdx, sdy) > SWIPE_DIST) {
      const h = sdx > 0 ? 'right' : 'left';
      const v = sdy > 0 ? 'down' : 'up';
      t.swiped = true;
      // a diagonal flick is both directions at once — the special tricks
      // (the player reads two swipes landing together as one)
      if (Math.min(Math.abs(sdx), Math.abs(sdy)) > 0.55 * Math.max(Math.abs(sdx), Math.abs(sdy))) {
        this.swipe(h);
        this.swipe(v);
      } else {
        this.swipe(Math.abs(sdx) > Math.abs(sdy) ? h : v);
      }
      t.sx = e.clientX;
      t.sy = e.clientY;
      t.st = now;
    } else if (now - t.st >= 260) {
      // stale segment — restart it so a new quick flick can register
      t.sx = e.clientX;
      t.sy = e.clientY;
      t.st = now;
    }
  }

  _pointerUp(e) {
    const t = this._touch;
    if (!t || e.pointerId !== t.id) return;
    this._touch = null;
    // a single tap — down and straight back up, going nowhere — is a jump.
    // Holds (tuck/brake) and flicks (tricks) have already disqualified it.
    // Touch only: on a mouse the jump is the space bar, so a stray click on
    // the canvas does not launch the rider.
    const now = performance.now();
    if (t.kind !== 'mouse' && !t.swiped && t.far <= TAP_SLOP && now - t.down <= TAP_MS) this._jumpAt = now;
    this._touchSteer = 0;
    this._touchTuck = false;
    this._touchBrake = false;
    this._apply();
  }
}
