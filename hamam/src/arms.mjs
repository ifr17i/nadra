// The bag. dmg to body, head multiplies. gap: seconds between shots. spread in radians.
export const ARMS = [
  { id: 'seed', name: 'حب', n: 3, gap: .7 },
  { id: 'rev', name: 'مسدس', mag: 6, spare: Infinity, dmg: 38, head: 2.7, gap: .33, load: 1.5, spread: .007, kick: .030, range: 90 },
  { id: 'smg', name: 'رشاش', mag: 24, spare: 48, dmg: 11, head: 1.8, gap: .085, load: 1.8, spread: .024, kick: .010, range: 60, auto: 1 },
  { id: 'shot', name: 'شوزن', mag: 2, spare: 10, dmg: 13, head: 1.4, gap: .42, load: 1.6, spread: .062, kick: .060, range: 26, pel: 8 },
  { id: 'snip', name: 'قناصة', mag: 3, spare: 6, dmg: 100, head: 3, gap: 1.15, load: 2.2, spread: .045, kick: .055, range: 160, zoom: 1 },
  { id: 'nade', name: 'قنبلة', n: 2, gap: .9 }];
export const bag = () => ARMS.map(a => ({ n: a.mag || a.n, spare: a.spare || 0 }));
export const refill = b => { ARMS.forEach((a, i) => { b[i].n = a.mag || a.n; b[i].spare = a.spare || 0; }); };
export const isGun = i => !!ARMS[i]?.mag;
export const FUSE = 1.7, BLAST = 6.2;
