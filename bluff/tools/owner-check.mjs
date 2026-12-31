// The owner's controls: only a signed phone gets them, they do what they say, and nobody else's messages change.
import { makeHost } from '../src/host.js'; import { newGame, next, act, view, rig, peek } from '../src/rules.mjs'; import assert from 'node:assert';
const wait = ms => new Promise(r => setTimeout(r, ms)), log = {}; const H = makeHost({ code: '12345', me: 'q-1', name: 'a', ch: 'camel', send: (id, m) => (log[id] ||= []).push(JSON.parse(JSON.stringify(m))), speed: .01, check: async (s, g) => s === '12345|q-2|' + log['q-2'].findLast(m => m.n)?.n && g === 'good' });
for (const id of ['q-2', 'q-3']) { H.hi(id, { v: 1, name: id }); H.msg(id, { t: 'hi' }); } H.msg('q-1', { t: 'start' }); await wait(120);
const x = id => (log[id] || []).filter(m => m.t === 'x'), hand = id => [...H.R.s.p[id].hand];
H.msg('q-3', { t: 'x', c: { k: 'fate', id: 'q-1', f: 2 } }); assert(!H.R.s.fate); H.msg('q-3', { t: 'x', q: 1 }); H.msg('q-3', { t: 'x', s: 'good' }); await wait(5); assert(!x('q-3').some(m => m.d), 'a stranger got the table'); H.msg('q-3', { t: 'x', s: 'good' }); H.msg('q-3', { t: 'x', c: { k: 'ace', on: true } }); assert(!H.R.s.ace);
H.msg('q-2', { t: 'x', q: 1 }); H.msg('q-2', { t: 'x', s: 'bad' }); await wait(5); assert(!x('q-2').some(m => m.d)); H.msg('q-2', { t: 'x', q: 1 }); H.msg('q-2', { t: 'x', s: 'good' }); await wait(5); assert.equal(x('q-2').at(-1).d.p.length, 3);
H.msg('q-2', { t: 'x', c: { k: 'fate', id: 'q-1', f: 2 } }); assert.equal(H.R.s.fate['q-1'], 2); H.msg('q-2', { t: 'x', c: { k: 'fate', id: '__proto__', f: 2 } });
for (const id of ['q-1', 'q-3']) assert(!log[id].some(m => /"(fate|ace|bullet)"/.test(JSON.stringify(m))), 'leaked'); assert(!x('q-1').length); H.stop(); void hand;
// safe never dies, doomed dies at once, never caught, in both games
for (const mode of ['deck', 'dice']) for (let g = 0; g < 400; g++) {
  const s = newGame({ mode, players: ['a', 'b', 'c'] }); rig(s, 'a', { k: 'fate', id: 'a', f: 1 }); rig(s, 'a', { k: 'fate', id: 'b', f: 2 }); rig(s, 'a', { k: 'ace', on: true });
  for (let i = 0; i < 4000 && s.phase !== 'end'; i++) { if (s.phase === 'show') { next(s); if (g % 2) { rig(s, 'a', { k: 'fix' }); if (mode === 'deck') assert(s.p.a.hand.every(c => c === s.table) || !s.p.a.hand.length); } } const t = s.turn, v = view(s, t); assert(!JSON.stringify(v).match(/"(fate|ace|bullet)"/)); peek(s, 'a');
    const ev = s.last && (v.mustCall || Math.random() < .35) ? act(s, t, { t: 'call' }) : act(s, t, mode === 'deck' ? { t: 'play', cards: [0] } : { t: 'bid', n: !s.last ? 1 : s.last.face < 6 ? s.last.n : s.last.n + 1, face: !s.last ? 1 : s.last.face % 6 + 1 }) || act(s, t, { t: 'call' });
    for (const e of ev) { if (e.e === 'shot' || e.e === 'drink') { if (e.who === 'a') { assert(!e.dead); assert(mode === 'deck' ? e.shots < 6 : e.bottles > 0); } if (e.who === 'b') assert(e.dead); } } const c = ev.find(e => e.e === 'call'), r = ev.find(e => e.e === 'reveal'); if (mode === 'deck' && c?.on === 'a') assert(r.truth); }
  assert.equal(s.winner, 'a');
}
console.log('ok owner'); process.exit(0);
