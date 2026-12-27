// node check.mjs : plays thousands of random games and stops at the first broken rule.
import assert from 'node:assert/strict';
import { newGame, next, act, timeout, leave, view, bot, mustCall } from '../src/rules.mjs';
let seed = 7; const rng = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
const N = +process.argv[2] || 20000; let calls = 0, left = 0, truths = 0, firstShot = [0, 0];
for (let g = 0; g < N; g++) {
  const mode = g % 2 ? 'dice' : 'deck', ids = ['a', 'b', 'c', 'd'].slice(0, 2 + g % 3), s = newGame({ mode, players: ids, rng, onesWild: g % 4 === 1 });
  let steps = 0;
  while (s.phase !== 'end') {
    assert(++steps < 3000, 'game never ends');
    if (s.phase === 'show') { assert(next(s, rng)); if (mode === 'deck') assert(ids.every(i => s.p[i].hand.length === (s.p[i].alive ? 5 : 0))); continue; }
    const t = s.turn; assert(s.p[t].alive, 'dead player got the turn'); if (mode === 'deck') assert(s.p[t].hand.length, 'empty hand got the turn');
    for (const i of ids) { const v = view(s, i), j = JSON.stringify(v); assert(!/bullet|cards/.test(j), 'secret leaked'); assert.deepEqual(v.hand, s.p[i].hand); assert(v.players.every(p => !('hand' in p))); }
    const other = ids.find(i => i !== t), snap = JSON.stringify(s);
    for (const [w, a] of [[other, { t: 'call' }], [t, null], [t, { t: 'play', cards: [0, 0] }], [t, { t: 'play', cards: [] }], [t, { t: 'play', cards: [9] }], [t, { t: 'bid', n: 0, face: 3 }], [t, { t: 'bid', n: 1.5, face: 3 }], [t, { t: 'bid', n: 99, face: 3 }]]) assert.equal(act(s, w, a), null);
    if (!s.last) assert.equal(act(s, t, { t: 'call' }), null); assert.equal(JSON.stringify(s), snap, 'illegal move changed the state');
    if (rng() < .002) { assert(leave(s, ids[Math.floor(rng() * ids.length)]) !== undefined); left++; continue; }
    const L = s.last, must = mustCall(s), ev = rng() < .05 ? timeout(s) : act(s, t, bot(view(s, t), rng));
    assert(ev, 'bot or clock made an illegal move'); if (must) assert.equal(ev[0].e, 'call');
    const pl = ev.find(e => e.e === 'play'); if (pl) assert(!('cards' in pl), 'played cards leaked');
    const c = ev.find(e => e.e === 'call');
    if (c) { calls++; const r = ev.find(e => e.e === 'reveal'), x = ev.find(e => e.e === 'shot' || e.e === 'drink'); truths += r.truth; assert.equal(x.who, r.truth ? c.by : c.on, 'wrong player punished');
      if (mode === 'deck') assert.equal(r.truth, r.cards.every(k => k === s.table || k === 'J')); else assert.equal(r.truth, r.total >= r.n);
      if (x.e === 'shot') { assert(x.shots <= 6); if (x.shots === 1) { firstShot[0]++; firstShot[1] += x.dead; } if (x.shots === 6) assert(x.dead); }
      if (s.phase === 'show') assert.equal(s.starter === x.who, !x.dead); }
  }
  assert(ids.filter(i => s.p[i].alive).length === 1 && s.p[s.winner].alive, 'needs exactly one winner');
}
const odds = firstShot[1] / firstShot[0]; assert(Math.abs(odds - 1 / 6) < .02, 'first shot should kill 1 in 6, got ' + odds);
console.log(`ok: ${N} games, ${calls} calls (${truths} honest), ${left} leaves, first shot kills ${(odds * 100).toFixed(1)}%`);
