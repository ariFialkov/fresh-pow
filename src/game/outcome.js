// From a Single Shot result to a race: which placing the shot stands for.
//
// The platform decides the band; the game decides only how that band reads
// as a ski race. Placings follow what the band pays against the stake, so a
// better finish always means a bigger prize and the race explains the money:
//
//   1st   ×1.5 and up     a real win — up to the ladder's top band
//   2nd   above ×1        a profit
//   3rd   ×1              the stake back
//   4th   ×0.5 up to ×1   part of it back
//   5th   under ×0.5      little or nothing
//
// On the 'ragency' ladder that is 1st 11.2%, 2nd 17%, 3rd 25%, 4th 35.6% and
// 5th 11.2% of rounds. The placing never changes the payout — the payout is
// the server's — it is only the story the race tells around it.

/** The placing a band's payout stands for. */
export function placingFor(payout) {
  if (!(payout >= 0)) return 5;
  if (payout >= 1.5) return 1;
  if (Math.abs(payout - 1) < 1e-9) return 3;
  if (payout > 1) return 2;
  if (payout >= 0.5) return 4;
  return 5;
}

/**
 * The race's draw, from a round the platform has already settled: the
 * player's placing, and the other four handed to the bots at random.
 * @param {{stake:number, win:number, payout:number|null, multiplier:number}} round
 * @param {() => number} rng
 */
export function outcomeFromRound(round, rng) {
  // the band's own payout says which placing it is; the paid multiple sits
  // close to it, and only stands in if the band's figure is ever missing
  const playerPos = placingFor(round.payout ?? round.multiplier);
  const rest = [1, 2, 3, 4, 5].filter((p) => p !== playerPos);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return { playerPos, botPositions: rest, bet: round.stake, payout: round.win, round };
}

/**
 * What each placing can pay on a ladder, for the venue card and the lobby:
 * [{ pos, min, max }], best placing first, placings the ladder cannot reach
 * left out.
 */
export function prizeBands(ladder) {
  if (!Array.isArray(ladder) || !ladder.length) return [];
  const by = new Map();
  for (const p of ladder) {
    const pos = placingFor(p);
    const cur = by.get(pos) ?? { pos, min: p, max: p };
    cur.min = Math.min(cur.min, p);
    cur.max = Math.max(cur.max, p);
    by.set(pos, cur);
  }
  return [...by.values()].sort((a, b) => a.pos - b.pos);
}
