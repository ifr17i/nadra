// Moves one character. Everything is in the character's own space: x left, y up, z forward (towards the table).
import * as T from 'three';
import { makeActor } from './actor.js';
export const V = (x, y, z) => new T.Vector3(x, y, z), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
export const EASE = { io: k => k < .5 ? 4 * k * k * k : 1 - (2 - 2 * k) ** 3 / 2, out: k => 1 - (1 - k) ** 3, in: k => k * k, fall: k => k ** 2.7, lin: k => k, back: k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2 };
// a hand reaches the way a real one does: smooth start and stop (minimum jerk), and it keeps the speed it already had
const J0 = u => 1 - u * u * u * (10 - u * (15 - 6 * u)), J1 = u => u - u * u * u * (6 - u * (8 - 3 * u)), rvec = (q, o) => { const s = Math.hypot(q.x, q.y, q.z), k = s < 1e-6 ? 2 : 2 * Math.atan2(s, q.w) / s; return o.set(q.x * k, q.y * k, q.z * k); }, vrot = (v, o) => { const l = v.length(); return l < 1e-6 ? o.identity() : o.setFromAxisAngle(ax.copy(v).divideScalar(l), l); };
const ax = new T.Vector3(), qt = new T.Quaternion(), qd = new T.Quaternion(), M = new T.Matrix4(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), a = V(), b = V(), c = V(), d = V(), n = V(), e = new T.Euler();
const basis = (x, y, out) => { const X = a.copy(x).normalize(), Z = b.crossVectors(X, y).normalize(), Y = c.crossVectors(Z, X); return out.setFromRotationMatrix(M.makeBasis(X, Y, Z)); };
// finger curls: index, middle, little, thumb, and how far the thumb crosses over in front of the fingers
export const CURL = { flat: [.12, .1, .16, .1], rest: [.42, .5, .6, .3], fan: [.01, .03, .06, .2, 0, 1], mine: [.01, .03, .06, .2, 0, 1], grip: [.62, 1.38, 1.42, .5, .55], cup: [.75, .8, .9, .7, .2], tilt: [.6, .65, .75, .9], lid: [.40, .44, .55, .3], claw: [.62, .62, .66, .55], point: [.0, 1.5, 1.55, .3, .9], fist: [1.52, 1.55, 1.58, .2, 1], pinch: [.75, .85, 1.1, .8], open: [0, 0, .05, 0], reach: [.30, .42, .46, .15, .1], hook: [.52, .98, 1.05, .42, .45] };
const five = c => c.length > 5 ? c : [...c, 0, 0].slice(0, 6);  // the sixth: the thumb lies on the faces of a fan of cards
export const hand = (p, f, u, curl = 'rest') => ({ p, f: f.clone().normalize(), u: u.clone().normalize(), c: five(CURL[curl] || curl) });
// my own two arms: a clean cut below the shoulder, only arm bones left on the skin, and the sleeve drawn on from the
// edge of the cut as part of the upper arm, so it runs out behind the camera in one piece
function sleeves(data) {
  if (data.fpg) return { ...data, g: data.fpg }; const A = data.g.attributes, si = A.skinIndex, sw = A.skinWeight, ix = data.g.index.array.subarray(0, data.g.userData.lite?.[0]), n0 = A.position.count, v = V(), at = n => data.bones.findIndex(b => b[0] === n), J = n => V(...data.bones[at(n)].slice(2)), side = data.bones.map(([nm]) => /^(arm|fore|hand|f\d|t[abc])/.test(nm) ? nm.at(-1) : '');
  const ax = {}; for (const s of ['L', 'R']) { const o = J('arm' + s), x = J('fore' + s).sub(o), l = x.length(); ax[s] = { o, x: x.divideScalar(l), l, k: at('arm' + s) }; } const own = new Array(n0).fill(''), sum = {}, al = i => { const a = ax[own[i]]; return v.fromBufferAttribute(A.position, i).sub(a.o).dot(a.x) / a.l; };
  for (let i = 0; i < n0; i++) { const w = { L: 0, R: 0 }; for (let j = 0; j < 4; j++) { const q = side[si.getComponent(i, j)]; if (q) w[q] += sw.getComponent(i, j); } const q = w.L > w.R ? 'L' : 'R'; if (w[q] > .6) { own[i] = q; sum[i] = w[q]; if (al(i) < .22) own[i] = ''; } }
  const out = [], key = i => [0, 1, 2].map(k => Math.round(A.position.getComponent(i, k) * 2e4)).join(), E = new Map(); for (let i = 0; i < ix.length; i += 3) { const t = [ix[i], ix[i + 1], ix[i + 2]]; if (!t.every(k => own[k])) continue; out.push(...t); for (let k = 0; k < 3; k++) { const a = t[k], b = t[(k + 1) % 3], ka = key(a), kb = key(b), id = ka < kb ? ka + '|' + kb : kb + '|' + ka; E.set(id, E.has(id) ? null : [a, b]); } }
  const rim = [...E.values()].filter(e => e && al(e[0]) < .5 && al(e[1]) < .5), map = new Map(); for (const [a, b] of rim) for (const i of [a, b]) if (!map.has(i)) map.set(i, n0 + map.size); for (const [a, b] of rim) out.push(b, a, map.get(a), b, map.get(a), map.get(b));
  const g = new T.BufferGeometry(), n = n0 + map.size; for (const k in A) { const q = A[k], z = q.itemSize, r = new q.array.constructor(n * z); r.set(q.array.subarray(0, n0 * z)); for (const [i, j] of map) for (let c = 0; c < z; c++) r[j * z + c] = r[i * z + c]; g.setAttribute(k, new T.BufferAttribute(r, z, q.normalized)); }
  const S = g.attributes.skinIndex, Wt = g.attributes.skinWeight, P = g.attributes.position; for (let i = 0; i < n0; i++) if (own[i]) for (let j = 0; j < 4; j++) Wt.setComponent(i, j, side[S.getComponent(i, j)] === own[i] ? Wt.getComponent(i, j) / sum[i] : 0);
  for (const [i, j] of map) for (const k of [i, j]) { const a = ax[own[i]]; S.setXYZW(k, a.k, 0, 0, 0); Wt.setXYZW(k, 1, 0, 0, 0); if (k === j) { v.fromBufferAttribute(P, i).addScaledVector(a.x, -.5); P.setXYZ(j, v.x, v.y, v.z); } }
  g.setIndex(out); data.fpg = g; return { ...data, g };
}
// the thumb of a closed hand: up from the palm, then flat across the middle bones of the first two fingers. How far each
// of its three bones turns from the open hand, given in the space of the bone before it
function opposed(r, s, hd, hs, hn, dir = [[.60, .08, .80], [.60, -.58, .55], [.18, -.98, -.02]]) {
  const D = (x, y, z) => V(0, 0, 0).addScaledVector(hd, x).addScaledVector(hs, y).addScaledVector(hn, z).normalize(), J = ['ta', 'tb', 'tc'].map(k => r(k + s)), from = [V().subVectors(J[1], J[0]).normalize(), V().subVectors(J[2], J[1]).normalize(), D(.023, .008, .005)], to = dir.map(v => D(...v)), up = new T.Quaternion();
  return from.map((f, i) => { const w = new T.Quaternion().setFromUnitVectors(f.clone().applyQuaternion(up), to[i]).multiply(up), q = up.clone().invert().multiply(w); up.copy(w); return q; });
}
const EL = [.75, -1, -.25];  // where an elbow points when nothing says otherwise; changes are eased, or the arm jumps
export class Rig {
  constructor(data, { arms = false, mat } = {}) {
    const D = arms ? sleeves(data) : data;
    const { m, B } = makeActor(D, mat); this.root = new T.Group(); this.root.add(m); this.mesh = m; this.B = B; this.arms = arms; m.castShadow = m.receiveShadow = true; const r = k => B[k].userData.rest; this.rest = r;
    this.S = {}; for (const s of ['L', 'R']) { const hd = V().subVectors(r('hand' + s), r('fore' + s)).normalize(), u1 = V().subVectors(r('fore' + s), r('arm' + s)).normalize(), z = V(0, 0, 1), hs = z.clone().addScaledVector(hd, -hd.z).normalize(), hn = V().crossVectors(hd, hs); if (s === 'R') hn.negate(); const t0 = hd.clone().multiplyScalar(.78).addScaledVector(hs, .62); this.S[s] = { l1: r('arm' + s).distanceTo(r('fore' + s)), l2: r('fore' + s).distanceTo(r('hand' + s)), Q1: basis(u1, z, new T.Quaternion()).invert(), Q2: basis(hd, hs, new T.Quaternion()).invert(), curl: V().crossVectors(hd, hn).normalize(), th: V().crossVectors(t0, hn.clone().addScaledVector(hs, -.55)).normalize(), hd, hs, hn, opp: opposed(r, s, hd, hs, hn), pin: opposed(r, s, hd, hs, hn, [[.55, .22, .62], [.86, -.44, .12], [.88, -.44, -.16]]), sock: basis(hd, hs, new T.Quaternion()), sh: null }; }
    this.vv = {}; this.fol = { t: 0, l: 0 }; this.v = { y: -.33, z: 0, lean: .04, twist: 0, side: 0, yaw: 0, pitch: .12, roll: 0, jaw: 0, lid: 0, ear: 0, legs: 1 }; this.tw = []; this.h = { L: hand(V(.2, .835, .36), V(-.35, -.05, 1), V(-1, 0, -.3), 'flat'), R: hand(V(-.2, .835, .36), V(.35, -.05, 1), V(1, 0, -.3), 'flat') }; this.ht = {}; this.t = Math.random() * 9; this.blink = 1 + Math.random() * 3; this.look = null; this.life = 1; this.shake = 0; this.update(0);
  }
  to(o, dur = .4, ease = 'io') { for (const k in o) { this.tw = this.tw.filter(x => x.k !== k); if (dur <= 0) { this.v[k] = o[k]; this.vv[k] = 0; } else this.tw.push({ k, a: this.v[k], b: o[k], v: ease === 'io' ? clamp(this.vv[k] || 0, -5, 5) : 0, t: 0, dur, f: ease === 'io' ? null : EASE[ease] }); } return this; }
  // target: {p,f,u,c} or a function giving one every frame (a hand that follows something)
  move(s, target, dur = .4, { arc = 0, ease = 'io' } = {}) {
    const h = this.h[s], g = typeof target === 'function' ? target() : target; h.q ||= basis(h.f, h.u, new T.Quaternion()); basis(g.f, g.u, qt); qd.copy(qt).invert().premultiply(h.q); if (qd.w < 0) qd.set(-qd.x, -qd.y, -qd.z, -qd.w); const io = ease === 'io', live = io && h.vp;
    this.ht[s] = { to: target, t: 0, dur, arc, f: io ? null : EASE[ease], dp: h.p.clone().sub(g.p), dr: rvec(qd, V()), dc: h.c.map((x, i) => x - g.c[i]), vp: live ? h.vp.clone().clampLength(0, 2.6) : V(), vr: live ? h.vr.clone().clampLength(0, 11) : V() }; return this;
  }
  bone(k, out) { return out.setFromMatrixPosition(this.B[k].matrixWorld); }
  spot(s, x, y, z, out = V()) { const k = this.S[s]; return out.copy(this.rest('hand' + s)).addScaledVector(k.hd, x).addScaledVector(k.hs, y).addScaledVector(k.hn, z).sub(this.rest('hand' + s)); }
  hold(s, obj, pos, quat) { const k = this.S[s]; this.B['hand' + s].add(obj); obj.position.copy(this.spot(s, ...pos)); obj.quaternion.copy(k.sock).multiply(quat); }
  update(dt) {
    this.t += dt; { const g = this.elbow || EL, k = dt > 0 && this.el ? 1 - Math.exp(-dt * 9) : 1; this.el = (this.el || g).map((x, i) => x + (g[i] - x) * k); } const v = this.v, B = this.B, t = this.t, L = this.life; for (const w of this.tw) { w.t += dt; const u = clamp(w.t / w.dur, 0, 1), o = v[w.k]; v[w.k] = w.f ? mix(w.a, w.b, w.f(u)) : w.b + (w.a - w.b) * J0(u) + w.v * w.dur * J1(u); if (dt > 0) this.vv[w.k] = u < 1 ? (v[w.k] - o) / dt : 0; } this.tw = this.tw.filter(w => w.t < w.dur);
    if (this.look && L) { const k = 1 - Math.exp(-dt * 5); v.yaw += (clamp(this.look[0], -1.15, 1.15) - v.yaw) * k; v.pitch += (clamp(this.look[1], -.5, .6) - v.pitch) * k; }
    this.blink -= dt; if (this.blink < 0) this.blink = 2 + Math.random() * 4; const bl = Math.max(this.blink < .16 ? Math.sin(this.blink / .16 * Math.PI) : 0, v.lid) * 1.05, br = Math.sin(t * 1.7) * L, dr = Math.sin(t * .63) * L, sk = this.shake * Math.sin(t * 47);
    if (!this.arms) {
      // the chest turns and leans after a reaching hand
      const hl = this.h.L.p, hr = this.h.R.p, F = this.fol, fk = 1 - Math.exp(-dt * 9), on = v.legs * L; F.t += (clamp((hr.z - hl.z) * .75, -.34, .34) * on - F.t) * fk; F.l += (clamp((Math.max(hr.z, hl.z) - .40) * .85, 0, .22) * on - F.l) * fk; const ln = v.lean + F.l, tws = v.twist + F.t;
      B.hips.position.y = .95 + v.y + br * .002; B.hips.position.z = v.z; B.hips.quaternion.setFromEuler(e.set(ln * .3, 0, v.side * .4)); const qs = B.spine.quaternion.setFromEuler(e.set(ln * .4 + br * .012, tws * .4 + dr * .012, v.side * .3)), qc = B.chest.quaternion.setFromEuler(e.set(ln * .3 + br * .016, tws * .6 + v.yaw * .14, v.side * .3 + dr * .01));
      const C = q1.copy(B.hips.quaternion).multiply(qs).multiply(qc), H = q2.setFromEuler(e.set(v.pitch + br * .012 + sk * .01, v.yaw + dr * .03, v.roll + sk * .012, 'YXZ')); const N = new T.Quaternion().copy(C).slerp(H, .45); B.neck.quaternion.copy(C).invert().multiply(N); B.head.quaternion.copy(N.invert()).multiply(H);
      B.jaw.quaternion.setFromEuler(e.set(v.jaw * .5, 0, 0)); const tw = Math.max(0, Math.sin(t * .9 + 2) - .93) * 4 * L; for (const s of ['L', 'R']) { const m = s === 'L' ? 1 : -1; B['lid' + s].quaternion.setFromEuler(e.set(bl, 0, 0)); B['ear' + s].quaternion.setFromEuler(e.set(v.ear * .4 + tw * .12, 0, m * (v.ear * .35 + tw * (s === 'L' ? .22 : -.1)))); if (v.legs) { B['thigh' + s].quaternion.setFromEuler(e.set(-1.5 * v.legs, m * .16, 0)); B['shin' + s].quaternion.setFromEuler(e.set(1.42 * v.legs, 0, 0)); } else { B['thigh' + s].quaternion.setFromEuler(e.set(0, 0, m * .045)); B['shin' + s].quaternion.identity(); } }
      this.chestQ = C.clone(); const p = d.copy(B.hips.position); p.add(a.copy(B.spine.userData.pos).applyQuaternion(B.hips.quaternion)); const qh = new T.Quaternion().copy(B.hips.quaternion).multiply(qs); p.add(a.copy(B.chest.userData.pos).applyQuaternion(qh)); this.chestP = p.clone();
    } else { B.hips.position.y = .95 + v.y; this.chestQ = new T.Quaternion(); this.chestP = B.chest.userData.rest.clone().add(V(0, v.y, 0)); }
    for (const s of ['L', 'R']) this.arm(s, dt, br);
  }
  arm(s, dt, br) {
    const h = this.h[s], w = this.ht[s], B = this.B, K = this.S[s], m = s === 'L' ? 1 : -1; h.q ||= basis(h.f, h.u, new T.Quaternion()); if (w) {
      w.t += dt; const u = w.dur ? clamp(w.t / w.dur, 0, 1) : 1, g = typeof w.to === 'function' ? w.to() : w.to, k0 = w.f ? 1 - w.f(u) : J0(u), k1 = w.f ? 0 : J1(u) * w.dur, sn = Math.sin(Math.PI * u), P0 = a.copy(h.p), Q0 = q1.copy(h.q); const op = P0.clone(), oq = Q0.clone();
      h.p.copy(g.p).addScaledVector(w.dp, k0).addScaledVector(w.vp, k1); h.p.y += sn * sn * w.arc; basis(g.f, g.u, qt); h.q.copy(vrot(d.copy(w.dr).multiplyScalar(k0).addScaledVector(w.vr, k1), qd)).multiply(qt); h.f = V(1, 0, 0).applyQuaternion(h.q); h.u = V(0, 1, 0).applyQuaternion(h.q);
      h.c = g.c.map((x, i) => { const ui = clamp(u * 1.24 - [.0, .06, .12, .03, .05, .05][i], 0, 1); return x + w.dc[i] * (w.f ? k0 : J0(ui)); });  // fingers follow one after another
      if (dt > 0) { h.vp = (h.vp || V()).lerp(op.subVectors(h.p, op).divideScalar(dt), .7); qd.copy(oq).invert().premultiply(h.q); if (qd.w < 0) qd.set(-qd.x, -qd.y, -qd.z, -qd.w); h.vr = (h.vr || V()).lerp(rvec(qd, d).divideScalar(dt), .7); }
      if (u >= 1 && typeof w.to !== 'function') { delete this.ht[s]; h.vp = h.vr = null; }
    }
    const P = V().copy(h.p); if (this.shake) P.add(a.set(Math.sin(this.t * 41 + m), Math.sin(this.t * 53), 0).multiplyScalar(this.shake * .004)); P.y += br * .0015; const jt = this.t * 1.1 + m; if (this.life) { P.x += Math.sin(jt) * .0012; P.z += Math.sin(jt * .73) * .0014; } const tap = this.tap?.[s] || 0;
    const sh = K.sh ? K.sh.clone() : V().copy(B['arm' + s].userData.pos).applyQuaternion(this.chestQ).add(this.chestP), D = V().subVectors(P, sh); let L = D.length(); const mx = (K.l1 + K.l2) * .985, sl = clamp((L / mx - .74) / .26, 0, 1); if (!K.sh && sl) { sh.addScaledVector(D, .13 * sl * sl); sh.y += .012 * sl; D.subVectors(P, sh); L = D.length(); } if (L > mx) { sh.addScaledVector(D.normalize(), L - mx); D.subVectors(P, sh); L = mx; } D.normalize();
    const x = clamp((K.l1 * K.l1 - K.l2 * K.l2 + L * L) / (2 * L), -K.l1, K.l1), r = Math.sqrt(Math.max(1e-6, K.l1 * K.l1 - x * x)), pole = V(m * this.el[0], this.el[1], this.el[2]); pole.addScaledVector(D, -pole.dot(D)).normalize(); const E = V().copy(sh).addScaledVector(D, x).addScaledVector(pole, r), d1 = V().subVectors(E, sh).normalize(), d2 = V().subVectors(P, E).normalize(); n.crossVectors(d1, d2); if (n.lengthSq() < 1e-6) n.set(-1, 0, 0); n.normalize();
    const arm = B['arm' + s], fore = B['fore' + s], hd = B['hand' + s], iq = this.chestQ.clone().invert(); const N = n.clone();
    const A1 = basis(d1, V().crossVectors(N, d1), new T.Quaternion()).multiply(K.Q1), side = V().crossVectors(N, d2), hu = V().copy(h.u).addScaledVector(d2, -h.u.dot(d2)); let tw = hu.lengthSq() > .02 ? Math.atan2(V().crossVectors(side, hu).dot(d2), side.dot(hu)) : 0; if (m * tw > 2.6) tw -= m * Math.PI * 2; side.applyAxisAngle(d2, tw * (this.arms ? .86 : .62));
    const A2 = basis(d2, side, new T.Quaternion()).multiply(K.Q2), A3 = h.q.clone().multiply(K.Q2);
    arm.position.copy(sh).sub(this.chestP).applyQuaternion(iq); arm.quaternion.copy(iq).multiply(A1); fore.quaternion.copy(A1).invert().multiply(A2); hd.quaternion.copy(A2).invert().multiply(A3);
    // four fingers from three measured bends: the ring finger goes between its neighbours, and each joint folds less than the one before it
    for (let i = 0; i < 4; i++) { const x = (i === 2 ? h.c[1] * .45 + h.c[2] * .55 : h.c[i && i - (i > 2)]) + (this.life ? Math.sin(this.t * 1.3 + i * 1.3 + m) * .022 : 0) - (tap ? Math.max(0, Math.sin(this.t * 11 - i * .9)) * .34 * tap : 0); B[`f${i}a${s}`].quaternion.setFromAxisAngle(K.curl, x * .94 + Math.max(0, x - 1) * .2); B[`f${i}b${s}`].quaternion.setFromAxisAngle(K.curl, x * 1.02 + Math.max(0, x - 1)); B[`f${i}c${s}`].quaternion.setFromAxisAngle(K.curl, Math.max(-.1, x * .62 + Math.max(0, x - 1) * .2)); }
    [.72, .5, .42].forEach((g, i) => { const q = B['t' + 'abc'[i] + s].quaternion.setFromAxisAngle(K.th, h.c[3] * g); if (h.c[4]) q.slerp(K.opp[i], clamp(h.c[4], 0, 1)); if (h.c[5]) q.slerp(K.pin[i], clamp(h.c[5], 0, 1)); });
  }
}
