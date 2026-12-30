// Plays whole games through the referee with fake phones, fast. Fails if a secret leaks or a game stalls.
import { makeHost, clean, CAST } from '../src/host.js'; import { bot } from '../src/rules.mjs'; import assert from 'node:assert';
const wait = ms => new Promise(r => setTimeout(r, ms));
async function game(mode, k, odd) {
  const log = []; let H; const P = {}; const ids = ['q-1', 'q-2', 'q-3', 'q-4'].slice(0, k); let wins = 0, stale = 0;
  const send = (id, m) => { m = JSON.parse(JSON.stringify(m)); const s = H?.R.s; if (m.v && s) { const me = JSON.stringify(m); assert(!/bullet/.test(me), 'bullet leaked'); assert.deepEqual(m.v.hand, s.p[id]?.hand || []); for (const p of m.v.players) assert(!('hand' in p)); if (m.ev) for (const e of m.ev) if (e.e === 'play') assert(!e.cards, 'cards leaked'); }
    if (m.t === 'ev' && m.ev.some(e => e.e === 'end')) wins++;
    if (m.t === 'clock' && P[id] && m.no === P[id].no && P[id].v.turn === id) { const a = bot(P[id].v); setTimeout(() => { H.msg(id, { t: 'act', no: m.no, a }); H.msg(id, { t: 'act', no: m.no, a }); stale++; }, 1); }
    if (m.v) P[id] = m; log.push([id, m]); };
  H = makeHost({ code: '12345', me: 'q-1', name: ' ho\u202est ', ch: 'camel', send, speed: .002 }); for (const id of ids.slice(1)) { assert(!H.hi(id, { v: 1, name: 'x'.repeat(40), ch: 'camel' })); H.msg(id, { t: 'hi' }); }
  assert.equal(H.hi('q-9', { v: 99 }), 'Refresh to update'); H.msg('q-2', { t: 'mode', mode: 'dice' }); assert.equal(H.R.mode, 'deck'); H.msg('q-1', { t: 'mode', mode }); if (k < 4 && odd) H.msg('q-1', { t: 'bot' });
  assert(H.R.seats.filter(s => !s.bot).every(s => s.ch === 'camel'), 'everyone may pick the same character'); H.msg('q-2', { t: 'ch', ch: 'fennec' }); assert.equal(H.R.seats[1].ch, 'fennec'); H.msg('q-2', { t: 'ch', ch: 'dog' }); assert.equal(H.R.seats[1].ch, 'fennec'); H.msg('q-2', { t: 'fit', fit: 1 }); assert.equal(H.R.seats[1].fit, 1); assert.equal(H.R.seats[0].fit, 0, 'one player changes only his own clothes'); H.msg('q-2', { t: 'fit', fit: 0 }); assert.equal(H.R.seats[1].fit, 0); H.msg('q-2', { t: 'fit', fit: 1 }); H.msg('nobody', { t: 'fit', fit: 1 }); H.msg('q-1', { t: 'start' });
  if (odd) { await wait(60); H.drop('q-2'); await wait(80); H.hi('q-2', { v: 1 }); H.msg('q-2', { t: 'hi' }); const j = JSON.parse(JSON.stringify(H.R)); assert(!H.hi('q-7', { v: 1, name: 'late' }) || k === 4); void j; }
  for (let i = 0; i < 4000 && H.R.s; i++) await wait(2); assert(!H.R.s, 'stalled ' + mode + k); assert(wins >= 1); H.msg('q-1', { t: 'start' }); await wait(5); assert(H.R.s, 'second game'); H.stop(); return log.length;
}
assert.equal(clean('<b>hi</b>\u202e  there everyone'), '<b>hi</b> th'); const jobs = []; for (const m of ['deck', 'dice']) for (const k of [2, 3, 4]) for (const o of [0, 1]) for (let i = 0; i < 6; i++) jobs.push(game(m, k, o)); const n = await Promise.all(jobs); console.log('ok', jobs.length, 'games', n.reduce((a, b) => a + b), 'messages'); process.exit(0);
