// Gamepad support: a PS5 or Xbox pad drives both the mountain and the menus.
//
// The Gamepad API has no events for sticks and buttons — the browser hands
// you a snapshot and you diff it yourself — so this is polled once a frame
// from the render loop and writes into the shared Input.
//
// The layout follows what snowboarding and skiing games have settled on, so
// it should need no learning:
//
//   left stick / D-pad   carve
//   right trigger        tuck (hold for speed)
//   left trigger         brake — hold to scrub, or drift a lip to knuckle
//   A / Cross            jump; confirm in menus
//   B / Circle           back out of a menu
//   LB / RB              spin backside / frontside in the air
//   Y / X                front flip / backflip
//   right stick flick    all four of those on one stick — and a diagonal
//                        throws a special, exactly as a diagonal swipe does
//                        on a phone. Two of the buttons above pressed
//                        together throw one too.
//   Start / Options      the primary button on screen (drop in, race again)
//
// Rumble is wired to the things worth feeling: the kick off a jump, a
// landing, a crash, and the shove of a boost gate.

// stick travel that still counts as centred — pads rest a little off zero,
// and a resting stick must never steer
const STICK_DEAD = 0.26;
const TRIGGER_ON = 0.5; // how far a trigger is pulled before it counts as held
const TRIGGER_OFF = 0.35; // and how far back it has to come to let go
// a flick of the right stick is a trick: it has to cross FLICK_ON outward,
// and fall back under FLICK_OFF before it can throw another
const FLICK_ON = 0.72;
const FLICK_OFF = 0.4;
// a diagonal throws both directions at once. The same ratio the touch swipe
// uses, so a pad and a thumb produce the same specials.
const DIAGONAL = 0.55;

// standard-mapping button indices (https://w3c.github.io/gamepad/#remapping)
const BTN = {
  A: 0, B: 1, X: 2, Y: 3,
  LB: 4, RB: 5, LT: 6, RT: 7,
  BACK: 8, START: 9, L3: 10, R3: 11,
  UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15,
};

// how hard and how long each thing worth feeling buzzes
const RUMBLE = {
  pop: [0.35, 0.18, 90],
  land: [0.5, 0.3, 120],
  stumble: [0.75, 0.6, 260],
  knocked: [1, 0.85, 400],
  boost: [0.25, 0.55, 220],
  finish: [0.4, 0.4, 300],
  ui: [0, 0.22, 35],
};

/** A stick axis past its deadzone, re-scaled so it still starts from zero. */
function axis(v) {
  const m = Math.abs(v ?? 0);
  if (m < STICK_DEAD) return 0;
  const t = (m - STICK_DEAD) / (1 - STICK_DEAD);
  // a gentle curve: fine control for small corrections, full lock at the rim
  return Math.sign(v) * Math.min(1, t ** 1.25);
}

const pressed = (b) => (typeof b === 'object' ? !!b?.pressed : (b ?? 0) > 0.5);
const value = (b) => (typeof b === 'object' ? (b?.value ?? (b?.pressed ? 1 : 0)) : (b ?? 0));

export class GamepadDriver {
  /** @param {import('./input.js').Input} input the shared input the game reads */
  constructor(input) {
    this.input = input;
    this.connected = false;
    this.name = '';
    this.onConnect = null; // (name) => void, for the HUD's control hint

    this._prev = []; // last frame's button states, for edge detection
    this._tuck = false;
    this._brake = false;
    this._flicked = false; // the right stick is out and has already thrown
    this._uiRepeat = 0; // seconds until a held direction steps the menu again
    this._uiWasCentred = true;
    this._uiRoot = null; // the overlay the focus belongs to
    this._uiMoved = false; // has the player aimed the focus themselves yet?

    input.rumbleFn = (kind) => this.rumble(kind);
  }

  dispose() {
    if (this.input.rumbleFn) this.input.rumbleFn = null;
    document.querySelector('.pad-focus')?.classList.remove('pad-focus');
  }

  /** The pad we are listening to: the first one actually plugged in. */
  _pad() {
    const pads = navigator.getGamepads?.() ?? [];
    for (const p of pads) if (p && p.connected !== false) return p;
    return null;
  }

  rumble(kind) {
    const spec = RUMBLE[kind];
    const pad = this._pad();
    const act = pad?.vibrationActuator;
    if (!spec || !act?.playEffect) return;
    const [strong, weak, ms] = spec;
    // a pad that cannot do this type rejects — never let that reach the game
    try {
      act.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: weak })?.catch?.(() => {});
    } catch { /* no haptics on this pad */ }
  }

  /** Called once a frame from the render loop. */
  poll(dt) {
    const pad = this._pad();
    if (!pad) {
      if (this.connected) {
        this.connected = false;
        this._prev = [];
        this.input.setPadState(0, false, false);
      }
      return;
    }
    if (!this.connected) {
      this.connected = true;
      this.name = pad.id || 'gamepad';
      this.onConnect?.(this.name);
    }

    const btn = (i) => pressed(pad.buttons[i]);
    const edge = (i) => btn(i) && !this._prev[i];

    // a menu or the results sheet on screen takes the pad: the mountain is
    // not listening, and the buttons are
    const overlay = this._overlay();
    if (overlay) {
      this.input.setPadState(0, false, false);
      this._menu(pad, overlay, dt, edge);
    } else {
      this._ride(pad, btn, edge);
      this._uiRepeat = 0;
    }

    this._prev = pad.buttons.map((b) => pressed(b));
  }

  // ---------- riding ----------
  _ride(pad, btn, edge) {
    // carve: the stick, or the D-pad for anyone who prefers it digital
    let steer = axis(pad.axes[0]);
    if (btn(BTN.LEFT)) steer = -1;
    if (btn(BTN.RIGHT)) steer = 1;

    // triggers are analog and noisy at rest, so they latch with hysteresis:
    // once held they stay held until clearly released
    const rt = value(pad.buttons[BTN.RT]);
    const lt = value(pad.buttons[BTN.LT]);
    this._tuck = rt > (this._tuck ? TRIGGER_OFF : TRIGGER_ON);
    this._brake = lt > (this._brake ? TRIGGER_OFF : TRIGGER_ON);
    this.input.setPadState(steer, this._tuck, this._brake);

    if (edge(BTN.A)) this.input.requestJump();

    // bumpers spin, face buttons flip — and because the player groups two
    // directions thrown together into one special, a bumper and a face
    // button pressed at once throws a special too, with no stick needed
    if (edge(BTN.LB)) this.input.swipe('left');
    if (edge(BTN.RB)) this.input.swipe('right');
    if (edge(BTN.Y)) this.input.swipe('up');
    if (edge(BTN.X)) this.input.swipe('down');

    // the right stick throws the rest, diagonals included — the same shape
    // as a swipe, so specials come out the same way on a pad as on glass
    const rx = pad.axes[2] ?? 0;
    const ry = pad.axes[3] ?? 0;
    const mag = Math.hypot(rx, ry);
    if (mag < FLICK_OFF) {
      this._flicked = false;
    } else if (mag > FLICK_ON && !this._flicked) {
      const ax = Math.abs(rx);
      const ay = Math.abs(ry);
      const h = rx > 0 ? 'right' : 'left';
      const v = ry > 0 ? 'down' : 'up';
      if (Math.min(ax, ay) > DIAGONAL * Math.max(ax, ay)) {
        this.input.swipe(h);
        this.input.swipe(v);
      } else {
        this.input.swipe(ax > ay ? h : v);
      }
      this._flicked = true;
    }
  }

  // ---------- menus ----------
  /** The topmost thing on screen with buttons in it, if any. */
  _overlay() {
    for (const id of ['notice', 'shop', 'results', 'menu-ui']) {
      const el = document.getElementById(id);
      if (el && el.offsetParent !== null) return el;
    }
    return null;
  }

  _targets(root) {
    return [...root.querySelectorAll('button, .chip')].filter(
      (el) => !el.disabled && el.offsetParent !== null && el.getClientRects().length
    );
  }

  /** What this screen is really for, if anything: where the pad starts. */
  _primary(root) {
    return root.querySelector('#start-btn:not([disabled])')
      ?? root.querySelector('button.primary:not([disabled])')
      ?? null;
  }

  _menu(pad, root, dt, edge) {
    const targets = this._targets(root);
    if (!targets.length) return;

    // a new screen starts fresh: its own focus, nothing carried over
    if (root !== this._uiRoot) {
      this._uiRoot = root;
      this._uiMoved = false;
    }

    let focus = targets.includes(document.activeElement) ? document.activeElement : null;
    if (!focus) focus = root.querySelector('.pad-focus');
    if (!targets.includes(focus)) focus = null;

    // until the player aims it themselves, the focus tracks whatever the
    // screen is really for — so a lobby still filling up hands the pad over
    // to the drop-in button the moment it comes alive, rather than leaving
    // it parked wherever it happened to land first
    if (!this._uiMoved) {
      const want = this._primary(root) ?? targets[0];
      if (want && want !== focus) {
        this._setFocus(want);
        focus = want;
      }
    }
    if (!focus) {
      focus = targets[0];
      this._setFocus(focus);
    }

    // a direction steps once, then repeats while it is held
    const held = (i) => pressed(pad.buttons[i]);
    const dx = Math.round(axis(pad.axes[0])) || (held(BTN.RIGHT) ? 1 : 0) - (held(BTN.LEFT) ? 1 : 0);
    const dy = Math.round(axis(pad.axes[1])) || (held(BTN.DOWN) ? 1 : 0) - (held(BTN.UP) ? 1 : 0);
    const centred = dx === 0 && dy === 0;
    const wasCentred = this._uiWasCentred;
    this._uiWasCentred = centred;
    this._uiRepeat = centred ? 0 : Math.max(0, this._uiRepeat - dt);
    if (!centred && (wasCentred || this._uiRepeat <= 0)) {
      this._uiRepeat = wasCentred ? 0.38 : 0.13; // long wait first, then quick
      const next = this._nearest(focus, targets, dx, dy);
      if (next) {
        this._setFocus(next);
        this.rumble('ui');
        this._uiMoved = true;
        focus = next;
      }
    }

    if (edge(BTN.A) && focus) {
      focus.click();
      this.rumble('ui');
    }
    // Start always takes the primary action, wherever the focus happens to be
    if (edge(BTN.START)) {
      this._primary(root)?.click();
    }
    if (edge(BTN.B)) {
      const back = root.querySelector('#shop-close') ?? root.querySelector('#res-lodge');
      back?.click();
    }
  }

  /**
   * Spatial focus move: of everything genuinely in the direction asked for,
   * take the nearest, counting sideways drift double so a press of "down"
   * lands under the finger rather than across the screen.
   */
  _nearest(from, targets, dx, dy) {
    const a = from.getBoundingClientRect();
    const ax = a.left + a.width / 2;
    const ay = a.top + a.height / 2;
    let best = null;
    let bestScore = Infinity;
    for (const el of targets) {
      if (el === from) continue;
      const r = el.getBoundingClientRect();
      const ex = r.left + r.width / 2;
      const ey = r.top + r.height / 2;
      const along = dx ? (ex - ax) * dx : (ey - ay) * dy;
      const across = dx ? Math.abs(ey - ay) : Math.abs(ex - ax);
      if (along < 6) continue; // not in that direction at all
      const score = along + across * 2;
      if (score < bestScore) { bestScore = score; best = el; }
    }
    return best;
  }

  _setFocus(el) {
    if (!el) return;
    document.querySelector('.pad-focus')?.classList.remove('pad-focus');
    el.classList.add('pad-focus');
    el.focus?.({ preventScroll: true });
  }
}
