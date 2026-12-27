// البوتات: يختارون مكان، يصبغون نفسهم، وإذا صار الواحد شرطي يدوّر بعيونه. تشتغل على جوال صاحب الغرفة بس.
import * as T from 'three';
import { blendSteps, pick } from './kit/paint.js';
export const NAMES = ['سعود', 'نورة', 'فهد', 'ريم', 'ماجد', 'هيا', 'بدر', 'لولو', 'تركي', 'جود', 'خالد', 'دانة'];
const ray = new T.Raycaster(), v = new T.Vector3(), w = new T.Vector3(), UP = new T.Vector3(0, 1, 0), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export class Bot {
  constructor(actor, game) { this.a = actor; this.g = game; this.id = actor.id; this.cam = new T.PerspectiveCamera(60, 1.6, .05, 40); this.skill = Math.random(); this.reset(); }
  reset() { this.mode = 'pick'; this.path = null; this.best = null; this.tries = 0; this.paint = null; this.wait = .4 + Math.random() * 2.2; this.sus = new Map(); this.look = 0; this.stuckT = 0; this.miss = 14 + Math.random() * 20; this.aim = null; this.gaze = this.a.me.yaw; this.pitch = 0; this.t = Math.random() * 9; this.n = 0; }
  hit(o, d, far) { ray.set(o, d); ray.far = far; const h = ray.intersectObjects(this.g.world.solids, true)[0]; ray.far = Infinity; return h && !h.object.userData.no ? h : null; }
  // مشي على المسار. يرجع true إذا وصل
  walk(dt, k = 1) {
    const me = this.a.me; if (!this.path?.length) { me.step(dt, 0, 0, this.cam); return true; } const [x, z] = this.path[0], dx = x - me.pos.x, dz = z - me.pos.z, d = Math.hypot(dx, dz); if (d < .16) { this.path.shift(); return this.walk(dt, k); }
    this.cam.position.set(0, 0, 0); this.cam.lookAt(dx, 0, dz); this.cam.updateMatrixWorld(); const px = me.pos.x, pz = me.pos.z; me.step(dt, 0, k, this.cam); this.stuckT = Math.hypot(me.pos.x - px, me.pos.z - pz) < .25 * dt ? this.stuckT + dt : 0; if (this.stuckT > 1.2) { this.stuckT = 0; this.path = null; return true; } return false;
  }
  go(x, z) { const p = this.a.me.pos; this.path = this.g.nav.path(p.x, p.z, x, z); return !!this.path; }
  // يجرّب أماكن: سطح يكفي الجسم كله، وقدامه مساحة يصبغ منها، وبعيد عن غيره
  look1() {
    const g = this.g, [x, z] = g.nav.random(Math.random), up = Math.random(), yaw = Math.random() * 6.28, p = up < .1 ? 1.2 : up < .2 ? -1.1 : -.25 + Math.random() * .8; v.set(x, 1.05, z); w.set(Math.sin(yaw) * Math.cos(p), Math.sin(p), Math.cos(yaw) * Math.cos(p)); const h = this.hit(v, w, 2.6); if (!h) return; const n = h.face.normal.clone(); if (n.dot(w) > 0) n.negate(); const c = h.point, H = g.world.H; if (h.distance < .7) return;
    const flat = Math.abs(n.y) > .8; if (!flat && (Math.abs(n.y) > .2 || c.y < .62 || c.y > (n.y ? 9 : H - .7))) return; const a = flat ? w.clone().setY(0).normalize() : UP.clone(), b = new T.Vector3().crossVectors(a, n).normalize(); a.addScaledVector(n, -a.dot(n)).normalize(); const o = new T.Vector3(), back = n.clone().negate(); for (const [s, t] of [[0, .56], [0, -.56], [.2, .2], [-.2, .2], [.12, -.4], [-.12, -.4]]) { o.copy(c).addScaledVector(n, .35).addScaledVector(b, s).addScaledVector(a, t); const k = this.hit(o, back, .5); if (!k || Math.abs(k.distance - .35) > .05) return; }
    let near = 9; for (const q of g.actors.values()) if (q !== this.a && !q.cop) near = Math.min(near, q.center(o).distanceTo(c)); if (near < 1.3) return; const im = h.object.material[h.face.materialIndex], plain = /^(paint|plaster|mud|linen|sand)/.test(im.k || ''); let s = Math.random() * 2 + Math.min(near, 5) * .25 - (plain ? 1.1 : 0) + Math.min(4, Math.hypot(c.x - g.world.cop[0], c.z - g.world.cop[1]) * .25) + (n.y < -.8 ? .4 : 0) - (n.y > .8 ? .3 : 0);
    if (!this.best || s > this.best.s) this.best = { s, from: [x, z], o: v.clone(), d: w.clone(), n };
  }
  hide(dt) {
    const me = this.a.me; if (this.mode === 'pick') { me.step(dt, 0, 0, this.cam); this.wait -= dt; for (let i = 0; i < 3; i++) this.look1(); if (++this.tries > 45 && this.wait < 0 && this.best) { this.go(...this.best.from); this.mode = 'go'; } return; }
    if (this.mode === 'go') { if (!this.walk(dt)) return; const b = this.best; this.cam.position.set(me.pos.x, 1.05, me.pos.z); const h0 = this.hit(b.o, b.d, 3); if (!h0) return this.reset(); this.cam.lookAt(h0.point); this.cam.updateMatrixWorld(true); const h = me.aim(this.cam) || h0; me.stick(h, this.cam); me.setPose(['stand', 'slim', 'star', 'up', 'side', 'stand', 'tee', 'ball'][Math.floor(Math.random() * 8)]); this.wait = 1.1; this.mode = 'set'; return; }
    me.step(dt, 0, 0, this.cam);
    if (this.mode === 'set' && (this.wait -= dt) < 0) { const c = this.a.center(new T.Vector3()), n = me.n, far = this.hit(c.clone().addScaledVector(n, .3), n, 3.2), d = Math.min(3, (far ? far.distance : 3.2) - .1); this.cam.position.copy(c).addScaledVector(n, Math.max(.8, d)); if (Math.abs(n.y) < .5) this.cam.position.y += (1.05 - this.cam.position.y) * .6; this.cam.lookAt(c); this.cam.updateMatrixWorld(true); const r = .024 + (1 - this.skill) * .018, off = (1 - this.skill) * 16; this.paint = blendSteps(this.a.body, this.cam, this.g.world.solids, r, (p, h) => h && !h.object.userData.no && pick(h).map(x => Math.max(0, Math.min(255, Math.round(x + (Math.random() - .5) * off))))); this.leave = this.skill < .35 ? .12 : 0; this.mode = 'paint'; }
    if (this.mode === 'paint') { const t = performance.now(), out = []; while (performance.now() - t < 2.2) { const s = this.paint.next(); if (s.done) { this.mode = 'still'; this.paint = null; break; } if (Math.random() < this.leave) continue; this.a.body.dab(s.value); out.push(s.value); } if (out.length) this.g.painted(this.id, out); }
  }
  finish() { if (this.mode === 'paint') { const out = []; for (const d of this.paint) { this.a.body.dab(d); out.push(d); } this.paint = null; this.g.painted(this.id, out); } this.mode = 'still'; }
  // كم يبان الشخص عن اللي وراه: 0 مندمج، 1 واضح
  static contrast(actor, eye, solids) {
    const m = actor.body.mesh, G = m.geometry, I = G.index.array, U = G.attributes.uv, P = new T.Vector3(), px = actor.body.px; let sum = 0, n = 0; for (let k = 0; k < 40 && n < 14; k++) { const i = I[Math.floor(Math.random() * I.length)]; m.localToWorld(m.getVertexPosition(i, P)); w.copy(P).sub(eye); const d = w.length(); w.normalize(); ray.set(eye, w); ray.far = d + 1.6; const h = ray.intersectObjects(solids, true)[0]; ray.far = Infinity; if (h && h.distance < d - .12) continue; const j = (Math.min(255, U.getY(i) * 256 | 0) * 256 + Math.min(255, U.getX(i) * 256 | 0)) * 4, c = h && !h.object.userData.no ? pick(h) : [150, 150, 150]; sum += (Math.abs(px[j] - c[0]) + Math.abs(px[j + 1] - c[1]) + Math.abs(px[j + 2] - c[2])) / 765; n++; } return n ? sum / n : 0;
  }
  // الشرطي البوت: يمشي بين الغرف ويتلفت، وشكّه يزيد كل ما بان لون الشخص عن مكانه
  hunt(dt) {
    const g = this.g, a = this.a, me = a.me, p = g.round.p.get(this.id); this.t += dt; this.n += dt; if (me.mode === 'stick') me.drop(); const eye = a.eye.p.set(me.pos.x, a.body.root.position.y + 1.06, me.pos.z);
    if (this.aim) { const t = g.actors.get(this.aim.id); me.step(dt, 0, 0, this.cam); if (!t || g.round.p.get(this.aim.id)?.role !== 'hider') { this.aim = null; } else { t.center(v).sub(eye); const yaw = Math.atan2(v.x, v.z), pi = Math.atan2(v.y, Math.hypot(v.x, v.z)); this.gaze += wrap(yaw - this.gaze) * (1 - Math.exp(-dt * 7)); this.pitch += (pi - this.pitch) * (1 - Math.exp(-dt * 7)); me.yaw = this.gaze; if ((this.aim.t -= dt) < 0 && p.freeze <= 0) { const id = this.aim.id; this.aim = null; this.sus.set(id, .35); g.throwAt(this.id, Math.random() < .86 ? id : null, t.center(new T.Vector3())); } } }
    else {
      const there = this.walk(dt, .8); if (there) { this.look += dt; if (this.look > 1.7 || !this.dest) { this.look = 0; let bst = null, bs = -1e9; for (let i = 0; i < 9; i++) { const [x, z] = g.nav.random(Math.random); let s = Math.min(9, Math.hypot(x - me.pos.x, z - me.pos.z)) * .4 + Math.random() * 2; for (const q of this.seen || []) s -= Math.max(0, 3.5 - Math.hypot(q[0] - x, q[1] - z)) * .7; if (s > bs) { bs = s; bst = [x, z]; } } this.dest = bst; (this.seen ||= []).push(bst); if (this.seen.length > 9) this.seen.shift(); this.go(...bst); } }
      const base = this.path?.length ? Math.atan2(this.path[0][0] - me.pos.x, this.path[0][1] - me.pos.z) + Math.sin(this.t * .9) * .75 : this.gaze + dt * 2.2; this.gaze += wrap(base - this.gaze) * (this.path?.length ? 1 - Math.exp(-dt * 3) : 1); this.pitch += (Math.sin(this.t * .53) * .32 + .06 - this.pitch) * (1 - Math.exp(-dt * 2)); if (!this.path?.length) me.yaw = this.gaze;
      if ((this.miss -= dt) < 0 && p.freeze <= 0) { this.miss = 24 + Math.random() * 30; v.set(Math.sin(this.gaze) * Math.cos(this.pitch), Math.sin(this.pitch), Math.cos(this.gaze) * Math.cos(this.pitch)); const h = this.hit(eye, v, 6); if (h) g.throwAt(this.id, null, h.point.clone()); }
    }
    a.eye.yaw = this.gaze; a.eye.pitch = this.pitch;
    if (this.n > .25) { const el = this.n; this.n = 0; for (const t of g.round.of('hider')) { const b = g.actors.get(t.id), s = g.see(this.id, t.id, 66); let k = this.sus.get(t.id) || 0; if (s > .1) { const d = b.center(v).distanceTo(eye), c = Bot.contrast(b, eye, g.world.solids), mv = b.moving > .3 ? .9 : 0; k += el * s * Math.max(0, 1.15 - d / 13) * (Math.max(0, c - .03) * .95 + .005 + mv); } else k = Math.max(0, k - el * .02); this.sus.set(t.id, k); if (k > 1 && !this.aim) this.aim = { id: t.id, t: .5 + Math.random() * .5 }; } }
  }
}
