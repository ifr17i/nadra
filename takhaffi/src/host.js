// الحكم: يشتغل على جوال صاحب الغرفة. القوانين من kit/rules.mjs، وهنا الناس والبوتات والصبغ ومين يشوف مين.
import * as T from 'three';
import { Round } from './kit/rules.mjs'; import { seen } from './kit/world.js'; import { pack } from './kit/paint.js'; import { Bot, NAMES } from './bots.js'; import { makeNav } from './nav.js';
export const b64 = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }, un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
export const CFG = { map: 'majlis', mode: 'infection', hide: 90, search: 0, rounds: 3, bots: 4 }, MAX = 8;
export class Host {
  // send(id, رسالة) لكل لاعب، وأنا منهم. stage: الأجسام والماب على هالجوال
  constructor({ me, name, send, stage, cfg }) { this.me = me; this.send = send; this.stage = stage; this.cfg = { ...CFG, ...cfg }; this.round = new Round(this.rules()); this.bots = new Map(); this.st = new Map(); this.cam = new T.PerspectiveCamera(60, 1.6, .05, 60); this.acc = 0; this.sacc = 0; this.on = 'lobby'; this.played = 0; this.look = new Map(); this.log = new Map(); this.away = new Map(); this.join(me, name); this.fill(); }
  rules() { const { mode, hide, search } = this.cfg; return { mode, hide, search }; }
  get actors() { return this.stage.actors; } get world() { return this.stage.world; }
  all(m, ...not) { for (const p of this.round.p.values()) if (p.on && !this.bots.has(p.id) && !not.includes(p.id)) this.send(p.id, m); }
  people() { return [...this.round.p.values()].filter(p => p.on && !this.bots.has(p.id)); }
  join(id, name) { const r = this.round; if (!r.p.has(id) && this.people().length >= MAX) return 'الغرفة كاملة، 8 لاعبين'; if (this.bots.size && !r.p.has(id) && r.p.size >= MAX) this.kickBot(); r.join(id, name); r.p.get(id).name = name; this.away.delete(id); this.fill(); this.push(); return ''; }
  // انقطع بنص اللعب: مكانه محجوز 25 ثانية، ويرجع بصبغه ومكانه
  drop(id) { if (this.on !== 'play' || !this.round.p.get(id)?.on) return this.leave(id); this.away.set(id, 25); }
  // الراجع أو الداخل متأخر: يوصله الماب وصبغ الكل، بعد ما يثبت اتصاله
  hi(id) { if (this.on === 'play') this.catchUp(id); this.push(); }
  leave(id) { this.away.delete(id); this.round.leave(id); this.drain(); this.st.delete(id); this.fill(); this.push(); }
  kickBot() { const id = [...this.bots.keys()].pop(); if (!id) return; this.bots.delete(id); this.round.leave(id); this.round.p.delete(id); }
  // البوتات تكمل العدد
  fill() { if (this.on === 'play') return; const want = Math.max(0, Math.min(this.cfg.bots, MAX - this.people().length)); while (this.bots.size > want) this.kickBot(); while (this.bots.size < want) { const used = new Set([...this.round.p.values()].map(p => p.name)), name = NAMES.filter(n => !used.has(n))[Math.floor(Math.random() * 4)] || 'بوت', id = 'b' + Math.random().toString(36).slice(2, 8); this.bots.set(id, null); this.round.join(id, name); this.round.p.get(id).bot = true; } }
  set(k, v) { this.cfg[k] = v; Object.assign(this.round.o, this.rules()); this.fill(); this.push(); }
  view(id) { const v = this.round.view(id); for (const p of v.players) p.bot = this.bots.has(p.id); return { t: 'v', v, cfg: this.cfg, on: this.on, host: this.me, played: this.played, last: this.isLast() }; }
  push() { for (const p of this.people()) this.send(p.id, this.view(p.id)); }
  isLast() { return !!this.cfg.rounds && this.played >= this.cfg.rounds; }
  // الصفحة تحدثت عند صاحب الغرفة: نحفظ الناس ونقاطهم، ويرجعون بنفس الرمز
  save() { return { cfg: this.cfg, played: this.on === 'play' ? this.played - (this.round.phase !== 'check') : 0, tot: this.on === 'play' ? Object.fromEntries(this.people().map(p => [p.id, p.total + (this.round.phase === 'check' ? Math.round(p.pts) : 0)])) : null }; }
  restore(s) { if (s?.tot && typeof s.tot === 'object') this.old = { n: Math.max(0, s.played | 0), tot: s.tot }; }
  start() { if (this.round.p.size < 2) { this.cfg.bots = Math.max(1, this.cfg.bots); this.fill(); } const o = this.old; this.old = null; this.played = o?.n || 0; this.on = 'play'; for (const p of this.round.p.values()) p.total = +o?.tot[p.id] || 0; this.next(); }
  async next() {
    if (this.busy) return; this.busy = true; this.log.clear(); this.look.clear(); this.st.clear(); const r = this.round; if (!r.start()) { this.busy = false; return this.lobby(); } this.played++; r.drain(); const w = this.stage.def(this.cfg.map), sp = [...w.spawns].sort(() => Math.random() - .5), spots = {}; let i = 0; for (const p of r.p.values()) if (p.on) spots[p.id] = p.role === 'hunter' ? w.cop : sp[i++ % sp.length];
    const m = { t: 'go', map: this.cfg.map, spots, n: this.played, k: Math.random() }; this.hold = 1.2; for (const p of this.people()) if (p.id !== this.me) this.send(p.id, m); await this.send(this.me, m); this.nav = this.world.nav ||= makeNav(this.world);
    for (const id of this.bots.keys()) { const a = this.actors.get(id); if (a) this.bots.set(id, new Bot(a, this)); } this.busy = false; this.push();
  }
  lobby() { this.on = 'lobby'; this.round.phase = 'lobby'; for (const p of this.round.p.values()) p.role = 'wait'; this.fill(); this.push(); }
  catchUp(id) { const m = { t: 'go', map: this.cfg.map, spots: {}, n: this.played, late: 1, mine: this.round.p.get(id)?.role === 'hider' ? this.st.get(id) : null }; this.send(id, m); for (const [o, ds] of this.log) for (let i = 0; i < ds.length; i += 700) this.send(id, { t: 'd', id: o, b: b64(pack(ds.slice(i, i + 700))) }); }
  painted(id, ds) { const l = this.log.get(id) || []; if (l.length > 24000) return; l.push(...ds); this.log.set(id, l); for (let i = 0; i < ds.length; i += 700) this.all({ t: 'd', id, b: b64(pack(ds.slice(i, i + 700))) }, this.me); }
  // رسالة من لاعب
  msg(id, m) {
    const p = this.round.p.get(id); if (!p?.on) return;
    if (m.t === 's' && Array.isArray(m.s) && m.s.length === 15 && m.s.every(Number.isFinite)) { this.st.set(id, m.s); if (id !== this.me) this.actors.get(id)?.recv(m.s); }
    else if (m.t === 'd' && this.paints(p) && typeof m.b === 'string' && m.b.length < 16000) { const buf = un64(m.b); if (buf.byteLength % 13) return; if (id !== this.me) this.actors.get(id)?.paint(buf); const l = this.log.get(id) || []; if (l.length > 24000) return; const { unpack } = this.stage; l.push(...unpack(buf)); this.log.set(id, l); this.all({ t: 'd', id, b: m.b }, id, this.me); }
    else if (m.t === 'cut' && this.paints(p)) { const n = Math.max(0, m.n | 0), l = this.log.get(id) || []; l.length = Math.min(l.length, n); if (id !== this.me) this.actors.get(id)?.cut(n); this.all({ t: 'cut', id, n }, id, this.me); }
    else if (m.t === 'x' && Array.isArray(m.to)) this.throwAt(id, m.at || null, new T.Vector3(...m.to.map(Number)));
    else if (m.t === 'sing') this.round.taunt(id);
    else if (m.t === 'skip' && id === this.me && this.round.phase === 'check') this.round.left = 0;
    this.drain();
  }
  // المختبي يصبغ دايم. الشرطي يرسم نفسه وقت الاختباء، وثانيتين بعده لين توصل آخر رسمة
  paints(p) { return p.role === 'hider' || p.role === 'hunter' && performance.now() - (this.hideAt || 0) < 2000; }
  throwAt(by, at, to) { const p = this.round.p.get(by), h = this.actors.get(by); if (this.round.phase !== 'search' || p?.role !== 'hunter' || p.freeze > 0 || !h) return; let o = {}; if (at) { const t = this.actors.get(at); if (!t) at = null; else { const d = t.center(new T.Vector3()).distanceTo(h.eye.p); o = { dist: d, clear: d < 1.2 || this.see(by, at, 85) > 0 }; if (!o.clear || d > 12) at = null; } } const e = [h.eye.p.x, h.eye.p.y, h.eye.p.z]; this.all({ t: 'throw', by, at, from: e, to: to.toArray() }); this.round.shoot(by, at, o); this.drain(); }
  see(h, t, fov = 34) { const a = this.actors.get(h), b = this.actors.get(t); if (!a || !b) return 0; const { p, yaw, pitch } = a.eye, c = this.cam; c.position.copy(p); c.lookAt(p.x + Math.sin(yaw) * Math.cos(pitch), p.y + Math.sin(pitch), p.z + Math.cos(yaw) * Math.cos(pitch)); c.updateMatrixWorld(true); return seen(c, b.body, this.world.solids, 14, fov); }
  buried(t) { const a = this.actors.get(t); if (!a) return 0; const B = this.world.blocks, v = new T.Vector3(); let n = 0; for (const k of ['head', 'chest', 'hips', 'handL', 'handR', 'shinL', 'shinR', 'footL', 'footR']) { a.body.bones[k].getWorldPosition(v); if (B.some(b => v.x > b.x0 && v.x < b.x1 && v.y > b.y0 && v.y < b.y1 && v.z > b.z0 && v.z < b.z1)) n++; } return n / 9; }
  drain() { const e = this.round.drain(); if (!e.length) return; for (const x of e) { if (x.t === 'found') { const b = this.bots.get(x.at); if (b && this.cfg.mode === 'infection') { b.reset(); b.mode = 'hunt'; } } } this.push(); this.all({ t: 'e', e }); if (e.some(x => x.t === 'lobby')) this.isLast() ? this.over() : this.next(); }
  over() { this.on = 'over'; this.push(); }
  tick(dt) {
    for (const [id, t] of this.away) { this.away.set(id, t - dt); if (t < dt) this.leave(id); } if (this.on !== 'play' || this.busy) return; const r = this.round; if (r.phase === 'hide') this.hideAt = performance.now(); if (this.hold > 0) { this.hold -= dt; return; }
    for (const [id, b] of this.bots) { const p = r.p.get(id); if (!b || !p) continue; if (p.role === 'hunter') { if (r.phase === 'search') b.hunt(dt); else { if (r.phase === 'hide') b.dress(dt); b.a.me.step(dt, 0, 0, b.cam); } } else if (p.role === 'hider') { if (r.phase === 'hide' || b.mode === 'paint') b.hide(dt); else b.a.me.step(dt, 0, 0, b.cam); if (r.phase === 'hide' && r.left < 1.5 && ['pick', 'go'].includes(b.mode)) b.wait = 0; const m = b.a.me; b.a.eye.p.set(m.pos.x, 1, m.pos.z); } else b.a.me.step(dt, 0, 0, b.cam); }
    this.acc += dt; if (this.acc > .25) { const el = this.acc; this.acc = 0; const look = new Map(); r.tick(el, (h, t) => { const s = this.see(h, t); if (s) look.set(t, Math.max(look.get(t) || 0, s)); return s; }, t => this.buried(t)); this.look = look; this.drain(); const l = Math.ceil(r.left); if (l !== this.sec) { this.sec = l; if (l % 5 === 0) this.push(); } }
    this.sacc += dt; if (this.sacc > .1) { this.sacc = 0; for (const [id, b] of this.bots) if (b) this.st.set(id, b.a.state()); const L = [...this.st]; for (const p of this.people()) { const blind = r.phase === 'hide' && p.role === 'hunter'; this.send(p.id, { t: 'S', a: blind ? [] : L.filter(([id]) => id !== p.id), l: +r.left.toFixed(1), pts: Math.round(p.pts), look: this.look.get(p.id) ? 1 : 0, f: +p.freeze.toFixed(1) }); } }
  }
}
