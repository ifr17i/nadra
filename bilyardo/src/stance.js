// وين يوقف الضارب وكيف ينحني: يجرب أماكن حول الطاولة ويختار اللي توصل يده فيه بدون ما يدخل جسمه بالطاولة ولا بالعصا
import { R, L, W } from './physics.js';
import { V, Q, B } from './rig.js';
import * as T from 'three';
export const EX = L + 0.17, EZ = W + 0.17, FLOOR = -0.8, TOP = 0.047;
// المسافة عن حافة الطاولة: موجب برا، وسالب داخل
export const out = (x, z) => { const a = Math.abs(x) - EX, b = Math.abs(z) - EZ; return a > 0 && b > 0 ? Math.hypot(a, b) : Math.max(a, b); };
// يطلّع النقطة برا الطاولة بمسافة m
export const push = (p, m) => { const a = Math.abs(p[0]) - EX, b = Math.abs(p[1]) - EZ, d = out(p[0], p[1]); if (d >= m) return p; if (a > 0 && b > 0) { const k = m / (d || 1); return [Math.sign(p[0]) * (EX + a * k), Math.sign(p[1]) * (EZ + b * k)]; } return a > b ? [Math.sign(p[0]) * (EX + m), p[1]] : [p[0], Math.sign(p[1]) * (EZ + m)]; };
const yawOf = (x, z) => Math.atan2(x, z), LS = 0.19, SP = 0.466, HY = 0.075;
// موجب فوق الخشب والمطاط، وسالب فوق القماش
const nose = (x, z) => Math.max(Math.abs(x) - L, Math.abs(z) - W) + 0.012;
export function stance(c, ang, el, balls, prev) {
  const fx = Math.cos(ang), fz = Math.sin(ang), lx = fz, lz = -fx, at = (d, s) => [c.x - fx * d + lx * s, c.z - fz * d + lz * s], C0 = at(0.78, 0.16), sx = lx * 0.8 + fx * 0.6, sz = lz * 0.8 + fz * 0.6; let best = null, bc = 1e9;
  for (let d = 0.5; d < 1.56; d += 0.06) for (let s = -0.72; s < 0.94; s += 0.06) { if (s < 0.2 && s > -0.46) continue; const [x, z] = at(d, s), o = out(x, z); if (o < 0.17 || o > 0.9 || Math.abs(x) > 2.75 || Math.abs(z) > 2.25) continue;
    const dx = C0[0] - x, dz = C0[1] - z, h = Math.hypot(dx, dz) || 1e-6, k = Math.min(1, 0.43 / h), Cx = x + dx * k, Cz = z + dz * k, sh = h * (1 - k), Lx = Cx + sx * LS, Lz = Cz + sz * LS, Rs = (Cx - sx * LS - c.x) * lx + (Cz - sz * LS - c.z) * lz; const Cy = HY + Math.sqrt(Math.max(0, SP * SP - h * h * k * k)); let b = 0.17; for (; b < 0.76; b += 0.02) { const [wx, wz] = at(b + 0.12, 0.05); if (Math.hypot(Lx - wx, Lz - wz, Cy - 0.06) < 0.472) break; }
    const Cs = (Cx - c.x) * lx + (Cz - c.z) * lz, cr = Cs > 0 !== s > 0 || Math.abs(Cs) < 0.02 ? Math.abs(s) / (Math.abs(s) + Math.abs(Cs)) : 1, up = HY + cr * (Cy - HY) - 0.05 - Math.tan(el) * Math.max(0, d + (0.78 - d) * cr), lo = Math.max(0, 0.15 - up);
    const q = (s < 0 ? lo * lo * 30 : 0) + sh * sh * 1.6 + 5 * (b - 0.19) ** 2 + (Math.abs(Rs) > 0.12 ? (Math.abs(Rs) - 0.12) ** 2 * 5 : 0) + 0.2 * (1 - (dx * fx + dz * fz) / h) + (s < 0 ? 0.12 : 0) + (h < 0.42 ? (0.42 - h) ** 2 * 2.5 : 0) + 0.12 * (s - 0.27) ** 2 + 0.05 * (o - 0.16) ** 2 + (prev ? 0.05 * Math.min(1, Math.hypot(x - prev.H.x, z - prev.H.z)) : 0); if (q < bc) { bc = q; best = [x, z, Cx, Cz, b, s, h * k]; } }
  if (!best) return null; const [x, z, Cx, Cz, b0, side, h] = best;
  // مكان الجسر: يبعد عن الكور وعن طرف المطاط
  let br = b0, bs = 1e9, near = 0; for (let b = Math.min(b0, 0.13); b < b0 + 0.2; b += 0.01) { let ne = 0, q = (b - Math.max(b0, 0.2)) ** 2 * (b < b0 ? 250 : 4); const [hx, hz] = at(b + 0.05, 0.03), [kx, kz] = at(b - 0.01, 0.02), [wx, wz] = at(b + 0.14, 0.07); for (const o of balls) { const e = 0.105 - Math.min(Math.hypot(o.x - hx, o.z - hz), Math.hypot(o.x - kx, o.z - kz), Math.hypot(o.x - wx, o.z - wz)); if (e > 0) { q += e * 14; ne = Math.max(ne, e - 0.01); } } const n0 = nose(...at(b - 0.05, 0)), n1 = nose(...at(b + 0.15, 0.06)); if (n0 < 0 && n1 > -0.01) q += Math.min(-n0, n1 + 0.01) * 14; if (q < bs) { bs = q; br = b; near = ne; } }
  // اليد كلها على الخشب إذا طرفها يلمسه، وترتفع على أطراف الأصابع إذا جنبها كورة، والعصا ترتفع معها
  const by = Math.max(nose(...at(br - 0.05, 0)), nose(...at(br + 0.05, 0.09)), nose(...at(br + 0.05, -0.05)), nose(...at(br + 0.14, 0.06))) > 0 ? TOP : 0, up = near > 0.012 ? 0.04 : 0, elv = Math.min(0.62, Math.max(el, Math.atan2(by + up + 0.047 - 0.0286, br)));
  const H = V(x, HY, z), C = V(Cx, HY + Math.sqrt(SP * SP - h * h), Cz), a = yawOf(Cx - x + fx * 0.3, Cz - z + fz * 0.3) - 0.4 * (side > 0 ? 1 : 0.2), hf = [Math.sin(a), Math.cos(a)], hl = [hf[1], -hf[0]];
  let l = push([x + hf[0] * 0.14 + hl[0] * 0.13, z + hf[1] * 0.14 + hl[1] * 0.13], 0.13), r = push([x - hf[0] * 0.24 - hl[0] * 0.15, z - hf[1] * 0.24 - hl[1] * 0.15], 0.11); const g = Math.hypot(l[0] - r[0], l[1] - r[1]); if (g < 0.3) { const k = 0.3 - g, ux = (r[0] - l[0]) / (g || 1), uz = (r[1] - l[1]) / (g || 1); r = push([r[0] + ux * k, r[1] + uz * k], 0.11); }
  const toe = (p, y) => { for (let i = 0; i < 24; i++) { const e = (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 0.13; if (out(p[0] + Math.sin(y + e) * 0.2, p[1] + Math.cos(y + e) * 0.2) > 0.015) return y + e; } return y; }, ly = toe(l, a + 0.12), ry = toe(r, a - 0.5);
  return { c: { x: c.x, z: c.z }, ang, el, H, C, br, a, side, left: V(sx, -0.2, sz).normalize(), hf, feet: [[l[0], l[1], ly], [r[0], r[1], ry]], x: (l[0] + r[0]) / 2, z: (l[1] + r[1]) / 2, f: V(fx, 0, fz), l: V(lx, 0, lz), by, up, elv, qh: Q(), qc: Q(), rig: null };
}
// يظبط ميلان الظهر لين توصل الأكتاف لمكانها بالضبط
const m = new T.Matrix4(), t1 = V(), t2 = V(), t3 = V(), u = V(), q1 = Q(), q2 = Q(), e = V(); const basis = (o, left, up) => { t1.copy(left).addScaledVector(up, -left.dot(up)).normalize(); t2.crossVectors(t1, up); return o.setFromRotationMatrix(m.makeBasis(t1, up, t2)); };
export const spine = (rig, H, qh, qc) => { const R = rig.R, P = rig.P; P[0].copy(H); R[0].copy(qh); R[B.sp1].copy(qh).slerp(qc, 0.4); rig.at(B.sp1); R[B.sp2].copy(qh).slerp(qc, 0.78); rig.at(B.sp2); R[B.chest].copy(qc); rig.at(B.chest); };
export const settle = (s, rig) => { if (s.rig === rig) return; s.rig = rig; u.copy(s.C).sub(s.H).normalize(); const hl = V(s.hf[1], 0, -s.hf[0]), up = V(), mid = rig.J[B.uaL].clone().sub(rig.J[B.chest]).setX(0); for (let i = 0; i < 6; i++) { up.set(0, 1, 0).multiplyScalar(0.75).add(u).normalize(); basis(s.qh, hl, up); basis(s.qc, s.left, u); spine(rig, s.H, s.qh, s.qc); e.copy(mid).applyQuaternion(s.qc).add(rig.P[B.chest]).sub(s.C); u.addScaledVector(e, -1.6).normalize(); } };
