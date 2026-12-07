// The race itself: countdown, chase camera, live standings, finish + payout.
// The finishing order was drawn from the paytable before the gates open —
// everything the bots do afterwards is theater in service of that draw.
import * as THREE from 'three';
import { Terrain, rockPenetration } from './terrain.js';
import { FORMATS, liveBotStyle, settleScores } from './formats.js';
import { Player } from './player.js';
import { Bot } from './bots.js';
import { RaceHud, showResults } from './hud.js';
import { makeSky, addLights, aimSun, Snowfall } from './world.js';
import { SprayPool, GearTrails } from './snowfx.js';
import { StartGate } from './startgate.js';
import { mulberry32 } from './rng.js';
import { SPEED_SCALE as S } from './tuning.js';
import { EVENTS } from './venues.js';
import { outcomeFromRound } from './outcome.js';
import { platform } from './rollerz.js';
import { earnPoints } from './wardrobe.js';
import { THEMES } from './themes.js';
import { Animals } from './animals.js';

// style points for flattening a rider in the combined
const KNOCKDOWN_PTS = 150;

/**
 * Who crosses the line where. Outside the combined that is the draw
 * itself. In the combined a rider drawn ahead of the player may cross
 * behind (the sheet gives them the style to make it up), the groups on
 * either side of the player are shuffled among themselves, and riders
 * drawn behind cross behind — until the late review, once the player's
 * style is known, can afford to let one through.
 * @returns {{ player: number, bots: number[] }} crossing ranks, bots by index
 */
function planCrossing(outcome, rng, format) {
  const bots = [...outcome.botPositions];
  if (format.scored !== 'both') return { player: outcome.playerPos, bots };
  const shuffle = (arr) => arr.sort(() => rng() - 0.5);
  const aheadIdx = [];
  const behindIdx = [];
  bots.forEach((p, i) => (p < outcome.playerPos ? aheadIdx : behindIdx).push(i));
  const crossAhead = aheadIdx.filter(() => rng() > 0.35);
  const crossBehind = [...aheadIdx.filter((i) => !crossAhead.includes(i)), ...behindIdx];
  shuffle(crossAhead);
  shuffle(crossBehind);
  const ranks = new Array(bots.length);
  crossAhead.forEach((i, k) => (ranks[i] = k + 1));
  const player = crossAhead.length + 1;
  crossBehind.forEach((i, k) => (ranks[i] = player + 1 + k));
  return { player, bots: ranks };
}

export class RaceScene {
  /**
   * @param {{seed:number, bet:number, gear:object, bots:object[]}} opts
   * @param {Input} input
   * @param {{onExit:(next:'again'|'lodge')=>void}} cb
   */
  constructor(opts, input, cb) {
    this.cb = cb;
    this.input = input;
    this.event = opts.event ?? EVENTS[2];
    this.format = opts.format ?? FORMATS[0];
    // solo formats: the player runs the course alone and the field's runs
    // are posted afterwards, one by one
    this.solo = !!this.format.solo;
    const theme = THEMES[this.event.theme];
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(theme.fog, theme.fogNear * 0.8, theme.fogFar * 0.85);
    this.camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.1, 4000);

    this.terrain = new Terrain(opts.seed, theme, this.format.id);
    const tg = new THREE.Group();
    this.terrain.build(tg);
    this.scene.add(tg);
    this.scene.add(makeSky(theme));
    this.sun = addLights(this.scene, theme).sun;
    this.snow = new Snowfall(this.scene);

    // ---- the draw: settled by the platform before this scene was built ----
    // The round arrives already played on the server (rollerz.js): the stake
    // is taken, the band decided, the payout fixed. All the race does is
    // read which placing that band stands for and pace the field onto it.
    if (!opts.round) throw new Error('A race needs a round from the platform.');
    const raceRng = mulberry32(opts.seed ^ 0xbe77e7);
    this.outcome = outcomeFromRound(opts.round, raceRng);

    this.hud = new RaceHud(this.format);
    // spray matches this mountain's snow tone, lifted toward white the way
    // airborne powder catches the light
    const sprayCol = new THREE.Color(this.terrain.theme.snow).lerp(new THREE.Color(1, 1, 1), 0.75);
    this.fx = new SprayPool(this.scene, 5000, { color: [sprayCol.r, sprayCol.g, sprayCol.b] });
    this.pyro = new SprayPool(this.scene, 320, { color: [1, 0.7, 0.3], blending: THREE.AdditiveBlending, gravity: 5 });
    this.gate = new StartGate(this.terrain);
    this.scene.add(this.gate.group);
    // the judged showpieces keep the course clear — no wildlife crossing the pipe
    this.animals = this.format.scored === 'style'
      ? { events: [], active: [], update() {} }
      : new Animals(this.scene, this.terrain, this.event.theme, opts.seed);
    const laneNames = [null, null, 'You', null, null];
    for (const b of opts.bots) laneNames[b.lane] = b.identity.name;
    this.gate.setRoster(laneNames);
    this.player = new Player(this.terrain, opts.gear, input, this.hud, opts.outfit ?? null);
    this.player.fx = this.fx;
    const playerLane = this.terrain.gateLanes[2];
    this.player.placeAt(playerLane.x, playerLane.z);
    this.scene.add(this.player.obj);
    this.playerTrail = new GearTrails(this.scene, this.terrain, opts.gear);

    // the crossing plan: in the combined the line order need not be the
    // sheet order — some riders race, some ride for style — so the bots'
    // crossing ranks are shuffled against their drawn placings (the
    // player's own placing is what pays, and is held either way)
    const cross = planCrossing(this.outcome, raceRng, this.format);
    this.playerCross = cross.player;
    this._reviewRng = mulberry32(opts.seed ^ 0x7e1a);
    this._reviewed = false;
    this._plans = []; // course positions of obstacles bots have lined up (no two on one spot)
    this._lastPlanT = -10;

    this.bots = opts.bots.map((b, i) => {
      const overall = this.outcome.botPositions[i];
      const rank = cross.bots[i];
      // race scripts, dealt regardless of the draw: some riders charge
      // late, some show out front early and fade — the pacing takes care
      // of where each one ends up
      const roll = raceRng();
      const script = roll < 0.32 ? 'lateCharge' : roll < 0.64 ? 'earlyLead' : 'steady';
      const bot = new Bot({
        terrain: this.terrain,
        gear: b.gear,
        identity: b.identity,
        seed: (opts.seed % 1000) + i * 97 + raceRng() * 50,
        rank,
        overall,
        playerRank: this.playerCross,
        // tight, strictly ordered gaps (jitter < spacing): photo-finish
        // margins that still cross in the drawn order
        finalGap: Math.abs(rank - this.playerCross) * 4.5 + 2 + raceRng() * 2.5,
        script,
        lane: this.terrain.gateLanes[b.lane],
      });
      if (!this.solo) this.scene.add(bot.obj);
      bot.trail = new GearTrails(this.scene, this.terrain, b.gear);
      return bot;
    });

    this.time = 0;
    this.goTime = null; // race clock zero: the moment the gates open
    this.playerClock = null; // stopped at the line
    this.playerStallTime = 0;
    this.playerKnocks = 0; // times the player has been flattened (capped)
    this.stateName = 'countdown';
    this.countdownT = 3.9; // small lead-in before "3"
    this._lastCount = null;
    this.finishOrder = [];
    this._camPos = new THREE.Vector3().copy(this.camera.position);
    this._resultsShown = false;

    // finish-line pyro: fires when the first rider crosses
    const fcx = this.terrain.centerAt(this.terrain.length);
    this._finishPorts = [-15, 15].map(
      (off) => new THREE.Vector3(fcx + off, this.terrain.heightAt(fcx + off, -this.terrain.length) + 9.8, -this.terrain.length)
    );
    this._finishPyroT = -1;

    // prime the camera behind the player
    this._updateCamera(1, true);

    // debug/test hook (also handy in devtools)
    window.__fp = { ...window.__fp, race: this, menu: null, rockPenetration, SPEED_SCALE: S };
  }

  onBotFinish(bot) {
    this.finishOrder.push({ name: bot.identity.name, color: bot.identity.color, me: false });
    this._firstCross();
  }

  _firstCross() {
    if (this._finishPyroT < 0) this._finishPyroT = 0;
  }

  update(dt) {
    this.time += dt;

    if (this.stateName === 'countdown') {
      this.countdownT -= dt;
      const n = Math.ceil(this.countdownT);
      if (this.countdownT <= 0) {
        this.hud.countdown('GO!');
        setTimeout(() => this.hud.countdown(''), 800);
        this.stateName = 'racing';
        this.goTime = this.time;
        this.player.frozen = false;
        if (!this.solo) for (const b of this.bots) b.frozen = false;
        this.gate.setPhase('go'); // lights green, bars fly, pyro + smoke
      } else if (n !== this._lastCount && n <= 3) {
        this._lastCount = n;
        this.hud.countdown(String(n));
        if (n === 1) this.gate.setPhase('set');
      }
    }

    const racing = this.stateName === 'racing' || this.stateName === 'done';

    if (racing) {
      // track stalls so ahead-bots can eventually ride out
      if (this.player.speed < 2 * S && !this.player.finished) this.playerStallTime += dt;
      else this.playerStallTime = 0;

      this.player.update(dt);
      this.playerTrail.push(
        this.player.pos.x,
        this.player.pos.z,
        this.player.yaw,
        !this.player.airborne && !(this.player._grindT > 0),
        Math.abs(Math.sin(this.player.rider.gearGroup.rotation.y))
      );
      for (const b of this.solo ? [] : this.bots) {
        b.update(dt, this);
        b.trail.push(
          b.obj.position.x,
          b.obj.position.z,
          b.visYaw || 0,
          b.y <= this.terrain.heightAt(b.obj.position.x, b.obj.position.z) + 0.25,
          Math.abs(Math.sin(b.rider.gearGroup.rotation.y))
        );
      }
      if (!this.solo) {
        this._resolveRiderCollisions(dt);
        // combined: once the player's style is known, settle who crosses
        // where — and whether a rider drawn behind can afford to beat them
        // to the line
        if (!this._reviewed && this.format.scored === 'both' && this.player.progress > this.terrain.length - 340) this._reviewCrossing();
        this._enforceDrawnOrder(dt);
      }

      // player crosses the line
      if (!this.player.finished && this.player.progress >= this.terrain.length) {
        this.player.finished = true;
        this.input.rumble('finish');
        this.playerClock = this.time - this.goTime;
        this.finishOrder.push({ name: 'You', color: 0xfbbf24, me: true });
        this._firstCross();
        this.stateName = 'done';
        this._finish();
      }
    }

    // bots' trick tallies are dealt around the player's — and never ahead
    // of a player who hasn't scored yet, so with zero on the board the draw
    // alone orders the judges' sheet
    const L = this.terrain.length;
    for (const b of this.bots) {
      b.style = liveBotStyle(this.player.style, this.outcome.playerPos - b.overall, b.d / L);
    }
    // live standings: race order by distance, or the judges' running tally
    // for the style formats (ties broken by the draw)
    const judged = this.format.scored === 'style';
    const live = [
      { name: 'You', color: 0xfbbf24, me: true, d: this.player.progress, done: this.player.finished, pts: this.player.style, pos: this.outcome.playerPos },
      ...(this.solo ? [] : this.bots).map((b) => ({ name: b.identity.name, color: b.identity.color, me: false, d: b.d, done: b.finished, pts: b.style, pos: b.rank })),
    ].sort((a, b) => (judged ? b.pts - a.pts || a.pos - b.pos : b.d - a.d));
    const rank = live.findIndex((r) => r.me) + 1;

    this.hud.update({
      rank,
      speed: this.player.speed,
      progress: Math.min(1, this.player.progress / L),
      board: live,
      style: this.player.style,
      solo: this.solo,
      clock: this.goTime == null ? 0 : this.playerClock ?? this.time - this.goTime,
    });

    // neon FINISH signage: a lazy celebratory pulse that goes frantic once
    // the first rider is across
    if (this.terrain.finishSigns) {
      const rate = this._finishPyroT >= 0 ? 11 : 3.2;
      for (const [i, m] of this.terrain.finishSigns.entries()) {
        m.color.setScalar(0.62 + 0.38 * Math.sin(this.time * rate + i * 2.1));
      }
    }

    // boost gate chevrons chase downhill: the pair flash in alternation
    this.terrain.pulseGates(this.time);

    this.animals.update(dt, this.player.progress, this.player);
    this.fx.update(dt);
    this.pyro.update(dt);
    this.gate.update(dt, this.time, this.fx, null, this.camera.position.z); // pyro lives at the finish now

    // finish-line show: big opening salvo, then crackle for ~2 s
    if (this._finishPyroT >= 0 && this._finishPyroT < 2.0) {
      if (this._finishPyroT === 0) {
        for (const port of this._finishPorts) {
          this.pyro.burst(port, { x: 0, z: 0 }, { count: 30, speed: 6, up: 13, spread: Math.PI, size: 1.5, life: 1.2 });
        }
      }
      for (const port of this._finishPorts) {
        if (Math.random() < dt * 11) {
          this.pyro.burst(port, { x: 0, z: 0 }, { count: 9, speed: 4, up: 10 + Math.random() * 7, spread: Math.PI, size: 1.3, life: 1.0 });
        }
      }
      this._finishPyroT += dt;
    }
    this.playerTrail.update(dt);
    for (const b of this.bots) b.trail.update(dt);

    this._updateCamera(dt, false);
    aimSun(this.sun, this.player.pos); // keep the shadow frustum on the action
    this.snow.update(dt, this.camera.position);
  }

  /**
   * Rider-vs-rider contact: whoever is slower gets flattened; near-equal
   * speeds shove both riders apart with a wobble. Bots use this deliberately
   * (see Bot.aggro) to bump back past the player — pacing guarantees are
   * unaffected because the controllers work around whatever speed the player
   * has left.
   */
  _resolveRiderCollisions(dt) {
    const p = this.player;
    if (p.finished) return;
    for (const b of this.bots) {
      b._collideCd = Math.max(0, (b._collideCd || 0) - dt);
      if (b.finished || b.frozen || b._collideCd > 0) continue;
      const dx = b.obj.position.x - p.pos.x;
      const dz = b.obj.position.z - p.pos.z;
      const dy = Math.abs(b.obj.position.y - p.pos.y);
      // radius is generous to cover per-frame tunneling at high closing speed
      if (dx * dx + dz * dz > 1.6 * 1.6 || dy > 1.6) continue;

      b._collideCd = 3;
      b.aggroCooldown = 16 + Math.random() * 12;
      const side = Math.sign(dx) || 1;
      b._pushX += side * 1.5;

      if (b.speed > p.speed + 1.5 * S) {
        // bot rolls through the player
        this.playerKnocks++;
        p.knockDown(b.identity.name);
      } else if (p.speed > b.speed + 1.5 * S) {
        b.knockDown();
        // a knockdown is worth style in the combined — banked on the spot,
        // nothing to land
        if (this.format.scored === 'both') {
          p.style += KNOCKDOWN_PTS;
          this.hud.trickToast(`BOOM! +${KNOCKDOWN_PTS}`, `you took out ${b.identity.name}`);
        } else {
          this.hud.trickToast('BOOM!', `you took out ${b.identity.name}`);
        }
        this.fx.burst(b.obj.position, { x: 0, z: -1 }, { count: 100, speed: 5, up: 4, spread: 2.4, size: 0.28 });
        p.speed *= 0.9; // shoulder check isn't free
      } else {
        // trading paint at matched speed — both wobble apart
        p.stumbleT = Math.max(p.stumbleT, 0.7);
        b.stumbleT = Math.max(b.stumbleT, 0.7);
        p.pos.x -= side * 0.8;
      }
    }
  }

  /**
   * Near the line, the bots' own controllers can still carry small ordering
   * errors from the drama phase. Nudge better-ranked riders forward (rate-
   * limited, so it reads as an overtake, never a teleport) until the pack
   * matches the drawn order, then re-assert the behind-the-player clamp.
   */
  _enforceDrawnOrder(dt) {
    const playerD = this.player.progress;
    const active = this.bots.filter((b) => !b.finished);
    if (!active.length) return;
    const near = Math.max(playerD, ...active.map((b) => b.d)) > 0.86 * this.terrain.length;
    if (!near) return;

    active.sort((a, b) => a.rank - b.rank); // rank 1 must cross first = largest d
    const L = this.terrain.length;
    for (let i = active.length - 2; i >= 0; i--) {
      const better = active[i];
      const worse = active[i + 1];
      const gap = better.d - worse.d;
      if (gap < 8) {
        // closing on the rider drawn ahead: ease off, so the order sorts
        // itself out as a speed difference rather than a shove
        worse.speed = Math.min(worse.speed, Math.max(0, better.speed - (gap < 2.2 ? 1.5 : 0.5) * S));
      }
      const need = worse.d + 2.2 - better.d;
      if (need > 0) {
        // the better rider gains only what a real overtake could deliver
        better.d += Math.min(need, 12 * S * dt);
        // last resort right at the line: hold the worse one back
        if (worse.d > L - 20) worse.d = Math.min(worse.d, better.d - 2.2);
      }
    }
    if (!this.player.finished) {
      // same progressive ceiling the bots use themselves — never a snap-back
      const L = this.terrain.length;
      for (const b of active) {
        if (!b.ahead) b.d = Math.min(b.d, Math.max(playerD - b.finalGap + b.allowance(L, playerD), 2), L - 55);
      }
    }
  }

  /**
   * Combined only, once, on the run-in: the sheet ranks on time points plus
   * style, so the line order can differ from the drawn order as long as
   * style can make up the difference. Riders drawn ahead who were set to
   * cross behind stay that way (they get the style) — unless the player has
   * none, when the sheet has to be the line order and they go back in
   * front. A rider drawn behind may be let through to beat the player to
   * the line only when the player's banked style clearly covers the
   * placing that costs.
   */
  _reviewCrossing() {
    this._reviewed = true;
    const rng = this._reviewRng;
    const S = this.player.style;
    const playerD = this.player.progress;
    let aheadSet = this.bots.filter((b) => b.ahead);
    if (S <= 0) {
      // riders drawn ahead go back in front — those close enough to get
      // there without a snap; one too far back keeps crossing behind and
      // the sheet gives it the style (the order still holds either way)
      aheadSet = this.bots.filter((b) => b.overall < this.outcome.playerPos && (b.ahead || b.d > playerD - 45));
    } else {
      const promotable = this.bots
        .filter((b) => !b.ahead && b.overall > this.outcome.playerPos && b.d > playerD - 45)
        .sort(() => rng() - 0.5);
      let k = 0;
      for (const b of promotable) {
        if (k >= 2 || S < 1500 * (k + 1) + 800) break;
        if (rng() < 0.45) {
          aheadSet.push(b);
          k++;
        }
      }
    }
    // re-rank: the ahead group keeps its order, newcomers join at its back
    aheadSet.sort((a, b) => a.rank - b.rank);
    const behindSet = this.bots.filter((b) => !aheadSet.includes(b)).sort((a, b) => a.rank - b.rank);
    const playerCross = aheadSet.length + 1;
    aheadSet.forEach((b, k) => (b.rank = k + 1));
    behindSet.forEach((b, k) => (b.rank = playerCross + 1 + k));
    for (const b of this.bots) {
      b.playerRank = playerCross;
      b.finalGap = Math.abs(b.rank - playerCross) * 4.5 + 2 + rng() * 2.5;
    }
    this.playerCross = playerCross;
  }

  _finish() {
    // the drawn position is what the round's payout stands for — and thanks
    // to the pacing guarantees it matches what just crossed the line. The
    // money itself never passes through here: the platform pays it at collect.
    const { playerPos, round } = this.outcome;

    // the sheet: the player's numbers are real, the bots' are dealt so the
    // format's totals rank in the drawn order (bots still on course get a
    // finish time projected at their current pace)
    const L = this.terrain.length;
    const scores = settleScores(this.format, {
      playerPos,
      playerStyle: this.player.style,
      playerTime: this.playerClock ?? this.time - this.goTime,
      bots: this.bots.map((b) => ({ rank: b.overall, time: this.solo ? null : (b.finishTime ?? this.time + (L - b.d) / Math.max(8 * S, b.speed)) - this.goTime })),
      rng: mulberry32(this.terrain.seed ^ 0x5c0e),
    });
    for (const b of this.bots) b.style = scores.bots.find((r) => r.rank === b.overall).style;
    const rows = [
      { pos: playerPos, name: 'You', color: 0xfbbf24, me: true, mult: round.multiplier, score: scores.player },
      ...this.bots.map((b) => ({ pos: b.overall, name: b.identity.name, color: b.identity.color, me: false, score: scores.bots.find((r) => r.rank === b.overall) })),
    ].sort((a, b) => a.pos - b.pos);

    if (this._resultsShown) return;
    this._resultsShown = true;
    // the score the sheet was judged on, where the format judges one — it
    // stands for the placing, so Ragency hears it alongside the win
    const score = this.format.scored === 'time' ? undefined : scores.player?.total;
    const view = showResults({
      event: this.event,
      format: this.format,
      reveal: this.solo,
      standings: rows,
      playerPos,
      style: this.player.style,
      prize: { stake: round.stake, win: round.win, format: (n) => platform.format(n) },
      // every value the prize counter shows, as it shows it
      onShown: (shown) => platform.show(round, shown, score),
      onAgain: () => this.cb.onExit('again'),
      onLodge: () => this.cb.onExit('lodge'),
    });
    view.playedOut.then((shown) => this._settle(view, round, shown, score, playerPos));
  }

  /**
   * The round is played out on screen: tell Ragency what the player saw, then
   * collect. Collect is the one call that may need retrying, and retrying it
   * is safe, so a failure keeps the sheet up with a button for another go.
   * The way out of the results stays shut until the round is paid.
   */
  async _settle(view, round, shown, score, playerPos) {
    platform.report(round, shown, score);
    for (;;) {
      try {
        await platform.collect(round);
        break;
      } catch (err) {
        const info = platform.classify(err);
        platform.log('warn', 'collect_failed', { round_id: round.roundId, code: String(info.code ?? '') });
        if (['session-end', 'blocked', 'elsewhere', 'reload', 'fatal'].includes(info.kind)) {
          this.cb.onFatal?.(info);
          return;
        }
        await view.collectFailed(info.message); // resolves on the player's retry
      }
    }
    const earned = earnPoints(this.player.style);
    platform.log('info', 'round_settled', {
      round_id: round.roundId,
      format: this.format.id,
      venue: this.event.id,
      placing: playerPos,
      band: round.band ?? -1,
      stake: round.stake,
      win: round.win,
    });
    view.settled({ balance: platform.format(platform.balance), earned });
  }

  _updateCamera(dt, snap) {
    const p = this.player.pos;
    // tight, steady chase behind the direction of TRAVEL (not the board),
    // so drifts read as the board swinging out across the screen
    const yaw = this.player.travelYaw * 0.4;
    const back = 7.0;
    const target = new THREE.Vector3(
      p.x - Math.sin(yaw) * back,
      0,
      p.z + Math.cos(yaw) * back
    );
    // keep the camera above terrain behind the player
    const ground = this.terrain.heightAt(target.x, target.z);
    target.y = Math.max(p.y + 3.0, ground + 2.0);

    if (snap) {
      this._camPos.copy(target);
      this._lookAt = new THREE.Vector3(p.x, p.y + 1.3, p.z - 4);
    } else {
      const k = 1 - Math.exp(-dt * 3.6);
      this._camPos.lerp(target, k);
      this._lookAt.lerp(new THREE.Vector3(p.x, p.y + 1.3, p.z - 4), 1 - Math.exp(-dt * 6));
    }
    this.camera.position.copy(this._camPos);
    this.camera.lookAt(this._lookAt);

    // speed widens the lens gently — the "wind in your face" cue
    const targetFov = 58 + this.player.speed * (0.22 / S) + (this.player.airborne ? 2 : 0);
    const fov = this.camera.fov + (targetFov - this.camera.fov) * Math.min(1, dt * 2.2);
    if (Math.abs(fov - this.camera.fov) > 0.02) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
  }

  resize(w, h) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  destroy() {
    this.hud.destroy();
    // the next race is built before this one is torn down and has already
    // claimed the swipe hook — only clear it if it is still ours, or every
    // re-race would start with tricks disconnected
    if (this.input.onSwipe === this.player._onSwipe) this.input.onSwipe = null;
  }
}
