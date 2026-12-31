// Bluff-bar rules. Pure and host-only: no DOM, no timers, no network. rng: () => [0,1)
// act()/timeout()/next() return a list of events to animate, or null when the move is illegal.
const RANKS = ['K', 'Q', 'A'];
const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const after = (s, id, ok) => { const n = s.order.length, i = s.order.indexOf(id); for (let k = 1; k <= n; k++) { const p = s.order[(i + k) % n]; if (p !== id && s.p[p].alive && (!ok || ok(p))) return p; } return null; };
const alive = s => s.order.filter(p => s.p[p].alive);
const hasCards = s => p => s.p[p].hand.length > 0;

export function newGame({ mode = 'deck', players, rng = Math.random, onesWild = false }) {
  if (players.length < 2 || players.length > 4 || new Set(players).size !== players.length) throw Error('2 to 4 different players');
  const s = { mode, onesWild, order: [...players], p: {}, round: 0, turn: null, last: null, table: null, phase: 'show', winner: null, starter: players[Math.floor(rng() * players.length)] };
  for (const id of players) s.p[id] = { alive: true, hand: [], shots: 0, bullet: Math.floor(rng() * 6), bottles: 2 };
  return s;
}

// Deals a new round. Call it after the reveal and penalty animations end.
export function next(s, rng = Math.random) {
  if (s.phase !== 'show') return null;
  s.round++; s.last = null; s.turn = s.starter; s.phase = 'turn';
  if (s.mode === 'deck') {
    s.table = RANKS[Math.floor(rng() * 3)];
    const d = shuffle([...'KKKKKKQQQQQQAAAAAAJJ'], rng);
    for (const id of s.order) s.p[id].hand = s.p[id].alive ? d.splice(0, 5) : [];
  } else for (const id of s.order) s.p[id].hand = s.p[id].alive ? Array.from({ length: 5 }, () => 1 + Math.floor(rng() * 6)) : [];
  return [{ e: 'deal', round: s.round, table: s.table, turn: s.turn }];
}

// Deck: the only player still holding cards has to call.
export const mustCall = s => s.phase === 'turn' && !!s.last && (s.mode === 'deck'
  ? !alive(s).some(p => p !== s.turn && s.p[p].hand.length)
  : s.last.n >= alive(s).length * 5 && s.last.face === 6);
const higher = (s, n, f) => Number.isInteger(n) && Number.isInteger(f) && f >= 1 && f <= 6 && n >= 1 && n <= alive(s).length * 5
  && (!s.last || n > s.last.n || (n === s.last.n && f > s.last.face));

function call(s, by, auto) {
  const L = s.last, ev = [{ e: 'call', by, on: L.by, auto: !!auto }]; let truth; if (s.ace?.[L.by]) honest(s);
  if (s.mode === 'deck') {
    truth = L.cards.every(c => c === s.table || c === 'J');
    ev.push({ e: 'reveal', cards: [...L.cards], truth });
  } else {
    const hands = {}; let total = 0;
    for (const id of alive(s)) { hands[id] = [...s.p[id].hand]; total += hands[id].filter(d => d === L.face || (s.onesWild && d === 1)).length; }
    truth = total >= L.n; ev.push({ e: 'reveal', hands, total, n: L.n, face: L.face, truth });
  }
  const who = truth ? by : L.by, p = s.p[who];
  if (s.mode === 'deck') { const f = s.fate?.[who], dead = f === 2 || f !== 1 && p.shots >= p.bullet; p.shots = f === 1 ? Math.min(5, p.shots + 1) : p.shots + 1; p.alive = !dead; ev.push({ e: 'shot', who, shots: p.shots, dead }); }
  else { const f = s.fate?.[who]; p.bottles = f === 2 ? 0 : f === 1 ? Math.max(1, p.bottles - 1) : p.bottles - 1; p.alive = p.bottles > 0; ev.push({ e: 'drink', who, bottles: p.bottles, dead: !p.alive }); }
  s.starter = p.alive ? who : after(s, who);
  finish(s, ev); return ev;
}
// ---- the owner's hand on the scale (see owner.js). Kept in s, which never leaves the host's phone
const fits = (s, d) => d === s.last.face || (s.onesWild && d === 1), count = s => alive(s).reduce((n, p) => n + s.p[p].hand.filter(d => fits(s, d)).length, 0);
function honest(s) { const L = s.last; if (s.mode === 'deck') { L.cards = L.cards.map(c => c === s.table || c === 'J' ? c : s.table); return; } const h = s.p[L.by].hand; let need = L.n - count(s); for (let i = 0; i < h.length && need > 0; i++) if (!fits(s, h[i])) { h[i] = L.face; need--; } }
export function peek(s, id) {
  const L = s.last, deck = s.mode === 'deck', total = L && !deck ? count(s) : 0;
  return { mode: s.mode, table: s.table, ones: s.onesWild, ace: !!s.ace?.[id], last: L && s.phase === 'turn' ? deck ? { by: L.by, cards: L.cards, truth: L.cards.every(c => c === s.table || c === 'J') } : { by: L.by, n: L.n, face: L.face, total, truth: total >= L.n } : null,
    p: s.order.map(p => { const q = s.p[p]; return { id: p, alive: q.alive, hand: q.hand, fate: s.fate?.[p] || 0, left: deck ? Math.max(1, q.bullet - q.shots + 1) : q.bottles }; }) };
}
export function rig(s, id, c) {  // returns true when the owner's own hand changed
  if (!c || typeof c !== 'object') return false; const h = s.p[id]?.hand, ok = s.mode === 'deck' ? ['K', 'Q', 'A', 'J'] : [1, 2, 3, 4, 5, 6];
  if (c.k === 'fate' && Object.hasOwn(s.p, c.id) && [0, 1, 2].includes(c.f)) { (s.fate ||= {})[c.id] = c.f; const q = s.p[c.id]; if (!c.f && q.bullet < q.shots) q.bullet = 5; }
  if (c.k === 'ace') (s.ace ||= {})[id] = !!c.on;
  if (s.phase !== 'turn' || !h?.length) return false;
  if (c.k === 'hand' && Number.isInteger(c.i) && c.i >= 0 && c.i < h.length && ok.includes(c.c)) { h[c.i] = c.c; return true; }
  if (c.k === 'fix' && (s.mode === 'deck' || s.last)) { s.p[id].hand = h.map(d => s.mode === 'deck' ? s.table : fits(s, d) ? d : s.last.face); return true; }
  return false;
}
function finish(s, ev) {
  s.turn = null; const a = alive(s);
  if (a.length < 2) { s.phase = 'end'; s.winner = a[0] ?? null; ev.push({ e: 'end', winner: s.winner }); } else s.phase = 'show';
}

// a: {t:'play', cards:[hand indexes]} | {t:'bid', n, face} | {t:'call'}
export function act(s, id, a) {
  if (s.phase !== 'turn' || s.turn !== id || !a || typeof a !== 'object') return null;
  if (a.t === 'call') return s.last ? call(s, id) : null;
  if (mustCall(s)) return null;
  const me = s.p[id];
  if (s.mode === 'deck' && a.t === 'play') {
    const ix = a.cards;
    if (!Array.isArray(ix) || ix.length < 1 || ix.length > 3 || new Set(ix).size !== ix.length || !ix.every(i => Number.isInteger(i) && i >= 0 && i < me.hand.length)) return null;
    const cards = ix.map(i => me.hand[i]);
    me.hand = me.hand.filter((_, i) => !ix.includes(i)); s.last = { by: id, cards, n: cards.length };
    const ev = [{ e: 'play', by: id, n: cards.length, table: s.table, left: me.hand.length }], two = alive(s).length === 2;
    const nx = after(s, id, hasCards(s));
    if (!nx || (two && !me.hand.length)) return ev.concat(call(s, after(s, id), true));
    s.turn = nx; ev.push({ e: 'turn', who: nx }); return ev;
  }
  if (s.mode === 'dice' && a.t === 'bid' && higher(s, a.n, a.face)) {
    s.last = { by: id, n: a.n, face: a.face }; s.turn = after(s, id);
    return [{ e: 'bid', by: id, n: a.n, face: a.face }, { e: 'turn', who: s.turn }];
  }
  return null;
}

// Turn clock ran out: smallest legal move, so a sleeping player never blocks the table.
export function timeout(s) {
  if (s.phase !== 'turn') return null;
  if (mustCall(s)) return act(s, s.turn, { t: 'call' });
  if (s.mode === 'deck') return act(s, s.turn, { t: 'play', cards: [0] });
  const L = s.last; return act(s, s.turn, !L ? { t: 'bid', n: 1, face: 1 } : L.face < 6 ? { t: 'bid', n: L.n, face: L.face + 1 } : { t: 'bid', n: L.n + 1, face: 1 });
}

// A player who leaves for good.
export function leave(s, id) {
  const p = s.p[id]; if (!p?.alive || s.phase === 'end') return null;
  p.alive = false; p.hand = []; const ev = [{ e: 'left', who: id }];
  if (s.starter === id) s.starter = after(s, id);
  if (alive(s).length < 2 || (s.phase === 'turn' && (s.turn === id || s.last?.by === id || (s.mode === 'deck' && !alive(s).some(hasCards(s)))))) {
    if (s.turn && s.turn !== id) s.starter = s.turn; else if (s.phase === 'turn') s.starter = after(s, id);
    finish(s, ev);
  }
  return ev;
}

// The ONLY thing that may be sent to a phone. Never send s itself: it holds hands and bullets.
export function view(s, id) {
  return { mode: s.mode, onesWild: s.onesWild, round: s.round, phase: s.phase, turn: s.turn, table: s.table, winner: s.winner,
    last: s.last && { by: s.last.by, n: s.last.n, ...(s.mode === 'dice' && { face: s.last.face }) },
    hand: s.p[id] ? [...s.p[id].hand] : [], mustCall: s.turn === id && mustCall(s),
    players: s.order.map(p => ({ id: p, alive: s.p[p].alive, count: s.p[p].hand.length, shots: s.p[p].shots, bottles: s.p[p].bottles })) };
}

// Bot: plays from its own view only.
export function bot(v, rng = Math.random) {
  if (v.mustCall) return { t: 'call' };
  if (v.mode === 'deck') {
    const good = v.hand.flatMap((c, i) => c === v.table || c === 'J' ? [i] : []), bad = v.hand.flatMap((c, i) => c === v.table || c === 'J' ? [] : [i]);
    if (v.last && rng() < [0, .12, .3, .55][v.last.n] + good.length * .07) return { t: 'call' };
    if (good.length && rng() < .7) return { t: 'play', cards: good.slice(0, 1 + Math.floor(rng() * Math.min(3, good.length))) };
    return { t: 'play', cards: (bad.length ? bad : good).slice(0, rng() < .75 ? 1 : 2) };
  }
  const dice = v.players.filter(p => p.alive).length * 5, has = f => v.hand.filter(d => d === f || (v.onesWild && d === 1)).length;
  const exp = f => has(f) + (dice - 5) * (v.onesWild && f !== 1 ? 1 / 3 : 1 / 6), L = v.last;
  if (L && L.n > exp(L.face) + .6 + rng() * 1.4) return { t: 'call' };
  const opts = []; for (let f = 1; f <= 6; f++) { const n = !L ? Math.max(1, Math.round(exp(f)) - 1) : f > L.face ? L.n : L.n + 1; if (n <= dice) opts.push([exp(f) - n + rng() * .8, n, f]); }
  if (!opts.length) return { t: 'call' }; opts.sort((a, b) => b[0] - a[0]); return { t: 'bid', n: opts[0][1], face: opts[0][2] };
}
