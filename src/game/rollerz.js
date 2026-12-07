// The Rollerz platform: the only module that talks to it.
//
// Fresh Pow plays the Single Shot math engine. A round is one shot: the game
// sends the stake, the platform's servers decide which band of the preset's
// ladder it lands in, and the round pays stake × multiple. Everything about
// money lives on the server — the balance, the stakes on offer, the result
// and the payout. This side only ever DISPLAYS money: it never computes a
// win, never moves a balance, and never decides an outcome.
//
// One round, end to end:
//   play(stake)        the result is fixed here, before the gate opens
//   show(round, …)     what the results screen shows as it counts up
//   report(round, …)   once it is fully played out — the Ragency engine
//                      checks the shown payout against the server's result
//   collect(round)     pays the win and closes the round; safe to retry
//
// The race in between is the Ragency part: bots pace themselves so the
// player crosses the line in the placing the result stands for.
import { formatAmount } from '@rollerz/framework';

// The preset is the ladder of bands a shot can land in. 'ragency' is the
// ladder the platform publishes for Ragency-certified games: twelve bands
// from nothing up to ×49.98. If a session ever comes up without it, the game
// plays the session's default preset rather than refuse to open.
export const PRESET = 'ragency';
const CHOICE = 'shot'; // Single Shot's only choice

// error codes that end the session: every later call fails too
const SESSION_END = ['SESSION_EXPIRED', 'PLAYER_UNAUTHORIZED', 'SERVER_UNAUTHORIZED', 'LAUNCH_CREDENTIAL_MISSING'];

// test outcomes (forcing a band) exist for development only. They also need
// the server's consent — production never gives it — but the code path is
// kept out of release builds altogether, as the platform asks.
const DEV = import.meta.env.DEV;

const round2 = (x) => Math.round(x * 100) / 100;

class Platform {
  constructor() {
    this.sdk = null;
    this.ragency = null;
    this.session = null;
    this.currency = null;
    this.balance = null;
    this.amounts = [];
    this.defaultAmount = null;
    this.preset = null;
    this.ladder = null; // the preset's payouts, lowest band first
    this.round = null; // the round in play: played, not yet collected
    this._inited = false;
    this._busy = false; // a play is on its way to the server
    this._listeners = new Map();
    this._devPanel = null;
    this._forced = null;
  }

  // ---------------------------------------------------------------- events
  on(type, fn) {
    if (!this._listeners.has(type)) this._listeners.set(type, new Set());
    this._listeners.get(type).add(fn);
    return () => this._listeners.get(type).delete(fn);
  }

  _emit(type, value) {
    for (const fn of this._listeners.get(type) ?? []) {
      try { fn(value); } catch (e) { console.error(e); }
    }
  }

  _setBalance(b) {
    if (typeof b !== 'number' || !Number.isFinite(b)) return;
    this.balance = b;
    this._emit('balance', b);
  }

  // ----------------------------------------------------------- connection
  /**
   * Bring the platform up: the bridge, the session, the preset. Safe to call
   * again after a failure — a bridge that timed out can be re-initialised,
   * and a session that timed out opening can be re-opened.
   */
  async connect() {
    const sdk = window.RollerzSDK;
    if (!sdk) {
      // the script tag never ran: offline, blocked, or the host is down
      throw Object.assign(new Error('Could not reach the game server.'), { code: 'SDK_UNREACHABLE' });
    }
    this.sdk = sdk;
    this.ragency = window.ragency ?? null;

    if (!this._inited) {
      await sdk.init({
        engineId: sdk.Engines.SINGLE_SHOT,
        enableLogging: DEV,
        platformEvents: {
          // the platform is closing the game: the SDK has already ended the
          // session by the time this runs, so the game only stops itself
          GAME_CLOSE_REQUESTED: () => this._emit('closed'),
        },
      });
      this._inited = true;
      this.ragency?.setLogging?.(DEV);
    }

    const session = await sdk.openGame();
    if (session.presets && PRESET in session.presets) {
      if (session.preset !== PRESET) await sdk.setPreset(PRESET);
    } else {
      console.warn(`[FreshPow] the session offers no '${PRESET}' preset — playing '${session.preset ?? 'default'}'`);
      sdk.log('warn', 'preset_missing', { wanted: PRESET, preset: session.preset ?? '' });
    }

    this.session = sdk.getSession() ?? session;
    this.currency = this.session.currency;
    this.preset = this.session.preset ?? null;
    const payouts = this.session.presets?.[this.preset]?.payouts;
    this.ladder = Array.isArray(payouts) ? payouts.filter(Number.isFinite).sort((a, b) => a - b) : null;
    this.amounts = sdk.getPlayAmounts({ choice: CHOICE });
    const info = this.session.choices?.find((c) => c.choice === CHOICE);
    this.defaultAmount = info?.defaultPlayAmount ?? this.amounts[0] ?? null;
    this._setBalance(this.session.balance);

    if (DEV && this.session.mode === 'demo') await this._devTools();
    return this.session;
  }

  /** Development only: the platform's panel for forcing a band on the next shot. */
  async _devTools() {
    // the whole body sits behind the build flag, so a release build carries
    // none of it — not the panel, not the request for test outcomes
    if (import.meta.env.DEV) {
      let cheats;
      try {
        ({ cheats } = await this.sdk.getCheats());
      } catch {
        return; // this server allows no test outcomes
      }
      this._cheats = cheats;
      const { createDevPanel } = await import('@rollerz/framework');
      this._devPanel = createDevPanel({ cheats, position: 'bottom-left' });
    }
  }

  /** Development only: force the next shot's band (e.g. 'BAND_8'), for probes. */
  forceNext(cheat) {
    if (!DEV || !this._cheats?.[CHOICE]?.includes(cheat)) return false;
    this._forced = cheat;
    return true;
  }

  get mode() {
    return this.session?.mode ?? null;
  }

  // -------------------------------------------------------------- amounts
  /** An amount in minor units, as the player should read it. */
  format(amount) {
    return this.currency ? formatAmount(amount, this.currency) : String(amount);
  }

  /** The same, without a run of zero decimals — for tight spots like the stake chips. */
  formatShort(amount) {
    const full = this.format(amount);
    const dec = this.currency?.decimal ?? '.';
    if (!(this.currency?.precision > 0)) return full;
    const zeros = `${dec}${'0'.repeat(this.currency.precision)}`;
    const i = full.lastIndexOf(zeros);
    return i >= 0 ? full.slice(0, i) + full.slice(i + zeros.length) : full;
  }

  /** The stakes on offer right now: the session's amounts. */
  canAfford(amount) {
    return typeof this.balance === 'number' && amount <= this.balance;
  }

  // --------------------------------------------------------------- rounds
  /**
   * Play one shot. The result comes back fixed: which band, what it pays.
   * Refuses — before anything is sent — while a round is still in play or
   * another play is on its way, so a double tap or a held button can never
   * stake twice.
   */
  async play(stake) {
    if (!this.session) throw new Error('The game is not connected yet.');
    if (this._busy) throw Object.assign(new Error('A play is already on its way.'), { code: 'PLAY_IN_PROGRESS' });
    if (this.round) throw Object.assign(new Error('Finish the current round first.'), { code: 'ROUND_OPEN' });
    if (!this.amounts.includes(stake)) throw new Error('That stake is not on offer.');

    this._busy = true;
    try {
      // a fresh round: the shown win starts from nothing
      this.ragency?.updateWin?.({ winAmount: 0 });
      let options = { choice: CHOICE };
      if (DEV) {
        const cheat = this._forced ?? this._devPanel?.getCheat?.(CHOICE);
        this._forced = null;
        if (cheat) options = { ...options, cheat };
      }
      const res = await this.sdk.play(stake, options);
      this.round = this._toRound(res);
      this._setBalance(res.balance);
      return this.round;
    } finally {
      this._busy = false;
    }
  }

  /** The server's result, in the terms the game uses. */
  _toRound(res) {
    const d = res.data ?? {};
    const stake = res.playAmount;
    const win = res.totalWinAmount;
    if (!Number.isInteger(stake) || stake <= 0 || !Number.isInteger(win) || win < 0) {
      // the server's numbers are the truth whatever shape they come in; a
      // shape this side does not recognise is logged, never "fixed"
      this.sdk.log('error', 'round_shape', { round_id: String(res.roundId), stake: Number(stake), win: Number(win) });
    }
    return {
      roundId: res.roundId,
      stake,
      win,
      // what the game shows beside the win: the win over the stake, to the
      // cent — the figure Ragency checks, not the engine's raw multiple
      multiplier: stake > 0 ? round2(win / stake) : 0,
      band: Number.isInteger(d.band) ? d.band : null,
      payout: typeof d.payout === 'number' ? d.payout : null,
      multiple: typeof d.multiple === 'number' ? d.multiple : null,
      ladder: Array.isArray(d.params?.payouts) ? d.params.payouts : this.ladder,
      collected: false,
    };
  }

  /**
   * What the game shows of the payout, as it changes — every frame of the
   * count-up is fine. The values are the game's own, read off the screen.
   */
  show(round, shownWin, score) {
    if (!this.ragency || !round) return;
    this.ragency.updateWin({ roundId: round.roundId, ...this._shown(round, shownWin, score) });
  }

  /**
   * The round is fully played out on screen: Ragency compares what was shown
   * with what the server decided. Once per round, before collect.
   */
  report(round, shownWin, score) {
    if (!this.ragency || !round) return null;
    const r = this.ragency.reportResult({ roundId: round.roundId, ...this._shown(round, shownWin, score) });
    if (r && r.ok === false) {
      console.error('[FreshPow] Ragency mismatch', r);
      this.sdk.log('error', 'ragency_mismatch', {
        round_id: round.roundId,
        expected_win: Number(r.expected?.winAmount ?? -1),
        reported_win: Number(r.reported?.winAmount ?? -1),
      });
    }
    return r;
  }

  _shown(round, shownWin, score) {
    const out = { winAmount: shownWin, multiplier: round.stake > 0 ? round2(shownWin / round.stake) : 0 };
    if (typeof score === 'number' && Number.isFinite(score)) out.score = score;
    return out;
  }

  /**
   * Pay the win and close the round. A retry for the same round is safe —
   * a failed collect leaves it open, and a repeated one is a no-op on the
   * server — so the caller keeps the result on screen and offers another go.
   */
  async collect(round) {
    if (!round || round.collected) return null;
    const c = await this.sdk.collect(round.roundId);
    round.collected = true;
    if (this.round === round) this.round = null;
    this._setBalance(c.balance);
    return c;
  }

  /** Fire-and-forget analytics; never throws. */
  log(level, event, data) {
    try { this.sdk?.log(level, event, data); } catch { /* never let telemetry break a round */ }
  }

  // --------------------------------------------------------------- errors
  /**
   * What an error means for the player, by the platform's codes:
   *   session-end  the session is over — go back to the platform's lobby
   *   blocked      can't play from here — stop, don't retry
   *   elsewhere    open in another window
   *   reload       the server can't vouch for the last call — reload, never resend
   *   connect      couldn't open — offer to try again
   *   busy         try again in a moment
   *   fatal        nothing the player can do
   *   other        show the message
   */
  classify(err) {
    const code = err?.code;
    const message = err?.message || 'Something went wrong.';
    const out = { code, message, lobbyUrl: err?.lobbyUrl, exitTarget: err?.exitTarget };
    if (SESSION_END.includes(code)) return { ...out, kind: 'session-end', message: 'Your session has ended.' };
    if (code === 'BLOCKED_TERRITORY') return { ...out, kind: 'blocked' };
    if (code === 'LAUNCH_KEY_IN_USE') return { ...out, kind: 'elsewhere', message: 'Fresh Pow is open in another window — keep playing there.' };
    if (code === 'RECOVER_REQUIRED' || code === 'CLIENT_TIMEOUT') {
      return { ...out, kind: 'reload', message: "We couldn't confirm the last move with the server. Reload the game to carry on." };
    }
    if (code === 'ROUND_OPEN') return { ...out, kind: 'reload', message: 'A round is still settling. Reload the game to carry on.' };
    if (code === 'BRIDGE_READY_TIMEOUT' || code === 'OPEN_TIMEOUT' || code === 'SDK_UNREACHABLE') return { ...out, kind: 'connect' };
    if (code === 'PLAY_IN_PROGRESS' || code === 'BRIDGE_NOT_READY') return { ...out, kind: 'busy', message: 'One moment — try that again.' };
    if (code === 'ENGINE_NOT_AVAILABLE') return { ...out, kind: 'fatal', message: 'This game is not available right now.' };
    return { ...out, kind: 'other' };
  }

  /** Send the player back to the platform's lobby, where the launch said to. */
  exitToLobby(info) {
    // the SDK only passes on an https lobby link from the launch; checked
    // again here, since this is the one place the game navigates on
    // something it was handed
    let url;
    try { url = new URL(info?.lobbyUrl); } catch { return false; }
    if (url.protocol !== 'https:') return false;
    window.open(url.href, info.exitTarget === 'parent' ? '_parent' : '_self');
    return true;
  }
}

/** The one platform connection, shared by every scene. */
export const platform = new Platform();
