// الفرشاة اللي تنسخ المكان: تمررها على الجسم، وكل بقعة تاخذ لون اللي وراها من زاوية كاميرتك
import * as T from 'three';
import { pick, tidy } from './kit/paint.js';
const R = .027, ray = new T.Raycaster();
// بقع الجسم بوضعيته الحين، ومكان كل وحدة على الشاشة. تنحسب مرة مع بداية كل مسحة
export function patches(body, cam, W, H) {
  const m = body.mesh, g = m.geometry, P = g.attributes.position.array, M = g.attributes.normal.array, I = g.index.array, V = [], out = [], taken = new Set(), s = new T.Vector3(); body.root.updateMatrixWorld(true); for (let i = 0; i < P.length / 3; i++) V.push(m.localToWorld(m.getVertexPosition(i, new T.Vector3())));
  for (let t = 0; t < I.length; t += 3) { const a = I[t], b = I[t + 1], c = I[t + 2], A = V[a], B = V[b], C = V[c], n = Math.max(1, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / R));
    for (let i = 0; i < n; i++) for (let j = 0; j < n - i; j++) { const u = (i + 1 / 3) / n, v = (j + 1 / 3) / n, w = 1 - u - v, mix = (X, k) => u * X[a * 3 + k] + v * X[b * 3 + k] + w * X[c * 3 + k], p = [mix(P, 0), mix(P, 1), mix(P, 2)], no = [mix(M, 0), mix(M, 1), mix(M, 2)], key = p.map(x => Math.round(x / R * 1.25)).join() + (no[2] > 0 ? 'f' : 'b'); if (taken.has(key)) continue; taken.add(key);
      const at = new T.Vector3().addScaledVector(A, u).addScaledVector(B, v).addScaledVector(C, w); s.copy(at).project(cam); if (s.z < 1) out.push({ p, n: no, at, x: (s.x + 1) / 2 * W, y: (1 - s.y) / 2 * H, done: false }); } }
  return out;
}
export function under(list, x, y, px, out) { const near = []; for (const q of list) { if (q.done) continue; const d = Math.hypot(q.x - x, q.y - y); if (d < px) { q.done = true; near.push([d, q]); } } near.sort((a, b) => a[0] - b[0]); for (const [, q] of near) out.push(q); }
export function dabOf(q, eye, solids) { ray.set(eye, ray.ray.direction.copy(q.at).sub(eye).normalize()); const h = ray.intersectObjects(solids, true)[0]; return h ? tidy({ p: q.p, n: q.n, r: R, c: pick(h) }) : null; }
