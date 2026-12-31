// The table's referee. Runs on the host's phone only. No DOM and no network in here: send(id, msg) is handed in.
import { newGame, next, act, timeout, view, bot, peek, rig } from './rules.mjs';
import { dur, TURN, BOT_AFTER } from './time.js';
export const CAST = ['falcon', 'camel', 'hyena', 'fennec'], VER = 1;
const BOTS = ['Rattle', 'Duke', 'Mirage', 'Sly', 'Copper', 'Velvet'];
export const clean = s => (Array.from(String(s ?? '').normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '').replace(/\s+/g, ' ').trim()).slice(0, 12).join('') || 'Player').trim();
export function makeHost({ code, me, name, ch, fit = 0, solo = false, send, save = () => {}, now = () => Date.now(), rng = Math.random, speed = 1, saved = null, check = async () => false }) {
  let R = saved || { code, me, solo, mode: 'deck', ones: false, seats: [], wait: [], s: null, seq: 0, turnNo: 0 }, q = null, tm = null, bm = null, end = 0, skips = new Set(), dead = false;
  const seat = id => R.seats.find(p => p.id === id), all = () => [...R.seats, ...R.wait], humans = () => all().filter(p => !p.bot && p.on);
  const freeCh = c => { const u = R.seats.map(p => p.ch); return CAST.includes(c) ? c : CAST.find(x => !u.includes(x)) || CAST[0]; };  // people may share a character, bots take an unused one
  const lobby = () => ({ code: R.code, host: R.me, mode: R.mode, ones: R.ones, solo: R.solo, playing: !!R.s, seats: R.seats.map(({ id, name, ch, fit, bot, on }) => ({ id, name, ch, fit: fit ? 1 : 0, bot: !!bot, on })), wait: R.wait.map(({ id, name }) => ({ id, name })) });
  const keep = () => save({ ...R, at: now() });
  const left = () => Math.max(0, end - now()) / speed;
  const cast = f => { for (const p of humans()) send(p.id, f(p.id)); };
  const pushLobby = () => { keep(); cast(id => ({ t: 'lobby', you: id, L: lobby() })); };
  const sync = id => send(id, { t: 'sync', you: id, L: lobby(), seq: R.seq, no: R.turnNo, v: R.s && view(R.s, id), left: q ? TURN * 1000 : left(), busy: !!q });
  const later = (f, ms) => { clearTimeout(tm); tm = setTimeout(f, Math.max(0, ms)); };
  const own = new Set(), asked = new Map(), tell = () => { for (const id of own) send(id, { t: 'x', d: R.s && R.s.phase !== 'end' ? { ...peek(R.s, id), edit: !q && R.s.phase === 'turn' } : null }); };  // owner.js: goes to the owner's phone and nobody else
  function owner(id, m) {
    if (m.q) { if (own.has(id)) return tell(); const n = Array.from({ length: 4 }, () => Math.random().toString(36).slice(2)).join(''); asked.set(id, n); return send(id, { t: 'x', n }); }
    if (m.s && asked.has(id)) { const n = asked.get(id); asked.delete(id); check(`${R.code}|${id}|${n}`, m.s).then(ok => { if (ok && !dead) { own.add(id); tell(); } }); return; }
    if (!own.has(id) || !m.c || !R.s) return; if (q && !['fate', 'ace'].includes(m.c.k)) return; const h = rig(R.s, id, m.c); keep(); if (h) sync(id); tell();
  }
  // ---- events: send, wait for the animation to end, then go on. Never waits for a phone to answer.
  function emit(ev) {
    clearTimeout(bm); const t = now(); let a = t; q = ev.map(e => ({ e, end: a += dur(e, R.s.mode) * 1000 * speed })); skips.clear(); R.seq++; if (R.s.phase === 'turn') R.turnNo++; keep();
    cast(id => ({ t: 'ev', seq: R.seq, no: R.turnNo, ev, v: view(R.s, id), names: undefined })); arm(); tell();
  }
  const arm = () => later(done, q[q.length - 1].end - now());
  function done() {
    if (dead) return; q = null; skips.clear(); const s = R.s; if (!s) return;
    if (s.phase === 'show') return emit(next(s, rng));
    if (s.phase === 'end') return back();
    clock(TURN);
  }
  function clock(sec) {
    end = now() + sec * 1000 * speed; cast(() => ({ t: 'clock', no: R.turnNo, left: sec * 1000 })); tell(); later(() => { const ev = timeout(R.s); if (ev) emit(ev); }, sec * 1000 * speed + 400); think();
  }
  function think() {
    clearTimeout(bm); const s = R.s; if (q || s?.phase !== 'turn') return; const p = seat(s.turn), no = R.turnNo; if (!p.bot && p.on) return;
    const ms = p.bot ? 1500 + rng() * 2300 : p.gone ? 2500 : Math.max(1500, BOT_AFTER * 1000 - (now() - p.off));
    bm = setTimeout(() => { if (dead || R.turnNo !== no || q || (!p.bot && p.on)) return; const ev = act(s, p.id, bot(view(s, p.id), rng)) || timeout(s); if (ev) emit(ev); }, ms * speed);
  }
  function back() { R.s = null; tell(); end = 0; for (const w of R.wait) { if (R.seats.length >= 4) { const i = R.seats.findLastIndex(p => p.bot); if (i < 0) break; R.seats.splice(i, 1); } R.seats.push({ ...w, ch: freeCh(w.ch) }); w.in = 1; } R.wait = R.wait.filter(w => !w.in); R.seats = R.seats.filter(p => p.bot || p.on || p.id === R.me); pushLobby(); }
  function start() { if (R.s || R.seats.length < 2) return; R.s = newGame({ mode: R.mode, players: R.seats.map(p => p.id), rng, onesWild: R.ones }); pushLobby(); emit(next(R.s, rng)); }
  // ---- people
  function hi(id, m) {  // returns a refusal, or nothing
    if (m.v !== VER) return 'Refresh to update'; let p = all().find(x => x.id === id);
    if (p) { p.on = true; p.gone = 0; if (m.name && !R.s) p.name = clean(m.name); clearTimeout(p.id && drops.get(id)); }
    else {
      p = { id, name: clean(m.name), ch: m.ch, fit: m.fit ? 1 : 0, on: true };
      if (R.s) { if (R.seats.filter(x => !x.bot).length + R.wait.length >= 4) return 'This table is full'; R.wait.push(p); }
      else { if (R.seats.length >= 4) { const i = R.seats.findLastIndex(x => x.bot); if (i < 0) return 'This table is full'; R.seats.splice(i, 1); } p.ch = freeCh(p.ch); R.seats.push(p); }
    }
  }
  const drops = new Map();
  function drop(id, bye) {
    const p = all().find(x => x.id === id); if (!p || !p.on && !bye) return; p.on = false; p.off = now(); p.gone = bye ? 1 : 0; R.wait = R.wait.filter(x => x.id !== id);
    if (!R.s) { const out = () => { if (!p.on && !R.s) { R.seats = R.seats.filter(x => x !== p); pushLobby(); } }; bye ? out() : drops.set(id, setTimeout(out, BOT_AFTER * 1000 * speed)); } else think(); pushLobby(); ff();
  }
  function ff() {  // everybody present asked to skip the event on screen
    if (!q) return; const t = now(), k = q.findIndex(x => x.end > t + 150); if (k < 0) return; const h = humans().filter(p => skips.has(p.id + ':' + k)).length, n = humans().length; if (!h || h < n) { if (h) cast(() => ({ t: 'votes', seq: R.seq, k, h, n })); return; }
    const d = q[k].end - t - 250; if (d > 0) for (let i = k; i < q.length; i++) q[i].end -= d; cast(() => ({ t: 'ff', seq: R.seq, k })); arm();
  }
  function msg(id, m) {
    if (dead || !m || typeof m !== 'object') return; const p = all().find(x => x.id === id), boss = id === R.me; if (!p) return;
    if (m.t === 'hi') { sync(id); pushLobby(); return; }
    if (m.t === 'sync') return sync(id);
    if (m.t === 'x') return owner(id, m);
    if (m.t === 'act') { if (q || !R.s || m.no !== R.turnNo) return; const ev = act(R.s, id, m.a); if (ev) emit(ev); else sync(id); return; }
    if (m.t === 'skip') { if (q && m.seq === R.seq && Number.isInteger(m.k)) { skips.add(id + ':' + m.k); ff(); } return; }
    if (R.s) return;
    if (m.t === 'ch' && seat(id) && CAST.includes(m.ch)) { p.ch = m.ch; pushLobby(); }
    if (m.t === 'fit' && seat(id)) { p.fit = m.fit ? 1 : 0; pushLobby(); }
    if (!boss) return;
    if (m.t === 'mode' && ['deck', 'dice'].includes(m.mode)) { R.mode = m.mode; pushLobby(); }
    if (m.t === 'ones') { R.ones = !!m.on; pushLobby(); }
    if (m.t === 'bot' && R.seats.length < 4) { const u = R.seats.map(x => x.name); R.seats.push({ id: 'b-' + Math.floor(rng() * 1e9).toString(36), name: BOTS.filter(x => !u.includes(x))[Math.floor(rng() * (BOTS.length - u.filter(x => BOTS.includes(x)).length))], ch: freeCh(), bot: true, on: true }); pushLobby(); }
    if (m.t === 'kick' && m.id !== R.me) { const o = seat(m.id); if (o) { R.seats = R.seats.filter(x => x !== o); if (!o.bot) send(o.id, { t: 'no', m: 'The host removed you' }); pushLobby(); } }
    if (m.t === 'start') start();
  }
  function resume() { for (const p of all()) if (!p.bot && p.id !== R.me) { p.on = false; p.off = now(); } const p = seat(R.me); if (p) p.on = true; const s = R.s; if (!s) { R.seats = R.seats.filter(x => x.bot || x.on); return pushLobby(); } R.seq++; if (s.phase === 'end') return back(); sync(R.me); if (s.phase === 'show') return emit(next(s, rng)); R.turnNo++; sync(R.me); clock(TURN); }
  if (!saved) R.seats.push({ id: me, name: clean(name), ch: freeCh(ch), fit: fit ? 1 : 0, on: true });
  return { hi, drop, msg, sync, resume, pushLobby, back, start, get R() { return R; }, away: on => cast(() => ({ t: 'away', on })), stop() { dead = true; clearTimeout(tm); clearTimeout(bm); for (const x of drops.values()) clearTimeout(x); } };
}
