// What the game remembers between visits: the rider's ride and outfit, the
// cosmetics they have unlocked, their lodge points, and the stake they last
// picked. No money lives here — the balance belongs to the Rollerz platform
// and is only ever read from it (rollerz.js).
const KEY = 'freshpow_save_v1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && typeof s === 'object') {
        // saves from before the platform carried a chip balance of their own;
        // it was never money and nothing reads it now
        delete s.balance;
        if (!(Number.isInteger(s.points) && s.points >= 0)) s.points = 0;
        if (!Array.isArray(s.owned)) s.owned = [];
        return s;
      }
    }
  } catch {
    /* corrupted or unavailable storage -> fresh save */
  }
  return { gearId: 'board-midnight', outfitId: 'fit-classic', owned: [], points: 0, bet: null, name: 'You' };
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* private mode etc. — play on without persistence */
  }
}
