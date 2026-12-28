// The whole round, no drawing and no network. Only the host runs it; everyone else gets view().
// see(hunter, hider): the host's own line-of-sight test, 0..1. buried(hider): how much of the body is inside a wall, 0..1.
export const DEF = { mode: 'infection', hide: 90, search: 0, check: 20, rounds: 0, reload: .8, missFreeze: 3, bury: .55, buryTime: 6, whistle: 45, range: 25 };
export const searchTime = n => Math.min(300, 90 + 25 * n), huntersFor = n => Math.max(1, Math.floor(n / 6));
export class Round {
  constructor(o = {}, rnd = Math.random) { this.o = { ...DEF, ...o }; this.rnd = rnd; this.p = new Map(); this.phase = 'lobby'; this.left = 0; this.n = 0; this.ev = []; this.turns = new Map(); }
  say(t, d = {}) { this.ev.push({ t, ...d }); } drain() { const e = this.ev; this.ev = []; return e; }
  join(id, name) { if (this.p.has(id)) { this.p.get(id).on = true; return; } this.p.set(id, { id, name, role: this.phase === 'lobby' ? 'wait' : 'watch', on: true, pts: 0, total: 0, freeze: 0, bury: 0, found: null }); }
  leave(id) { const p = this.p.get(id); if (!p) return; p.on = false; if (this.phase === 'lobby') this.p.delete(id); else { p.role = 'watch'; this.say('left', { id }); this.end(); } }
  of(r) { return [...this.p.values()].filter(p => p.on && p.role === r); }
  start() {
    const all = [...this.p.values()].filter(p => p.on); if (all.length < 2 || !['lobby', 'check'].includes(this.phase)) return false; if (this.phase === 'check') this.bank();
    // whoever hunted least goes first, so nobody hunts twice before the others had a go
    const order = all.map(p => [this.turns.get(p.id) || 0, this.rnd(), p]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]), k = Math.min(all.length - 1, huntersFor(all.length));
    order.forEach((p, i) => Object.assign(p, { role: i < k ? 'hunter' : 'hider', first: i < k, pts: 0, freeze: 0, bury: 0, found: null })); order.slice(0, k).forEach(p => this.turns.set(p.id, (this.turns.get(p.id) || 0) + 1));
    this.n++; this.phase = 'hide'; this.left = this.o.hide; this.win = null; this.sing = this.o.whistle; this.say('hide', { hunters: this.of('hunter').map(p => p.id) }); return true;
  }
  tick(dt, see = () => 0, buried = () => 0) {
    if (this.phase === 'lobby') return; this.left = Math.max(0, this.left - dt);
    if (this.phase === 'hide' && !this.left) { this.phase = 'search'; this.left = this.o.search || searchTime(this.of('hider').length); this.say('search'); return; }
    if (this.phase === 'search') {
      for (const h of this.of('hunter')) h.freeze = Math.max(0, h.freeze - dt);
      for (const t of this.of('hider')) {
        for (const h of this.of('hunter')) { const s = see(h.id, t.id); if (s > 0) t.pts += 10 * s * dt; }     // stood in plain sight and not noticed
        t.bury = buried(t.id) > this.o.bury ? t.bury + dt : 0; if (t.bury > this.o.buryTime) { t.bury = -4; this.say('reveal', { id: t.id }); }
      }
      this.sing -= dt; if (this.sing <= 0) { this.sing = this.o.whistle; this.of('hider').forEach(t => this.say('whistle', { id: t.id })); }
      if (!this.left) return this.end(true);
    }
    if (this.phase === 'check' && !this.left) { this.bank(); this.phase = 'lobby'; for (const [id, p] of this.p) if (!p.on) this.p.delete(id); else p.role = 'wait'; this.say('lobby'); }
  }
  // the hunter's phone says whom it hit; the host checks that it was possible
  shoot(by, at, { dist = 0, clear = true } = {}) {
    const h = this.p.get(by), t = this.p.get(at); if (this.phase !== 'search' || h?.role !== 'hunter' || !h.on || h.freeze > 0) return false;
    if (!t || t.role !== 'hider' || !t.on || !clear || dist > this.o.range) { h.freeze = this.o.missFreeze; this.say('miss', { by }); return false; }
    h.freeze = this.o.reload; h.pts += 100; t.found = by; t.role = this.o.mode === 'infection' ? 'hunter' : 'watch'; t.freeze = 2; this.say('found', { by, at }); this.end(); return true;
  }
  taunt(id) { const t = this.p.get(id); if (this.phase !== 'search' || t?.role !== 'hider' || t.sang > this.left && t.sang - this.left < 5) return false; t.sang = this.left; t.pts += 15; this.say('whistle', { id }); return true; }
  end(time = false) { if (!['hide', 'search'].includes(this.phase)) return; const a = this.of('hider').length, b = this.of('hunter').length; if (a && b && !time) return; this.win = a ? 'hiders' : 'hunters'; if (a) this.of('hider').forEach(t => t.pts += 150); this.phase = 'check'; this.left = this.o.check; this.say('win', { who: this.win }); }
  bank() { for (const p of this.p.values()) { p.total += Math.round(p.pts); p.pts = 0; } }
  view(id) { return { phase: this.phase, left: Math.ceil(this.left), n: this.n, win: this.win, mode: this.o.mode, me: id, players: [...this.p.values()].map(p => ({ id: p.id, name: p.name, role: p.role, on: p.on, pts: Math.round(p.pts), total: p.total, freeze: id === p.id ? p.freeze : 0, found: p.found })) }; }
}
