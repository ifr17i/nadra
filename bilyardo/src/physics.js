// فيزياء الطاولة بالمتر والثانية: انزلاق ثم تدحرج، ودوران على كل المحاور، وتصادم الكور والمطاط.
// كل ضربة تنحسب كاملة مرة وحدة وتطلع لقطات، والعرض والإعادة يقرون من نفس اللقطات.
export const R = 0.028575, L = 1.12, W = 0.56, FPS = 60;
// الأرقام من قياسات منشورة لطاولات البطولات، والمصدر جنب كل رقم. المقارنة بـ tools/check.mjs
const G = 9.81, DT = 1 / 1000,
  MU_S = 0.2, MU_R = 0.013, SPIN_DEC = 11, // القماش: Alciatore TP B.12 وTP 4.1. التدحرج المنشور 0.005 إلى 0.015، وهذا قماش صالات مو قماش بطولات
  E_BALL = 0.93, // كورة بكورة: TP A.5
  NOSE = 0.635, // ارتفاع حافة المطاط من قطر الكورة: مواصفات الاتحاد الدولي WPA
  E_CUSH = 0.8, MU_CUSH = 0.14; // المطاط: Mathavan وJackson وParkin 2010
// احتكاك الكورتين يقل كل ما زادت سرعة الانزلاق (Marlow، TP A.14): 0.00995 + 0.108·e^(-1.088v)
const grip = v => { let x = 1 - 1.088 * Math.min(v, 8) / 64; for (let i = 0; i < 6; i++) x *= x; return 0.009951 + 0.108 * x; };

export const POCKETS = { wide: { corner: 0.13, side: 0.142 }, normal: { corner: 0.115, side: 0.128 }, tight: { corner: 0.107, side: 0.12 } };

// الجذر دقيق بكل المتصفحات، عشان الضربة تطلع نفسها عند كل اللاعبين
const hyp = (a, b, c = 0, d = 0) => Math.sqrt(a * a + b * b + c * c + d * d), r6 = v => Math.round(v * 1e6) / 1e6;
const cache = {};
export function table(size = 'normal') {
  if (cache[size]) return cache[size];
  const p = POCKETS[size] || POCKETS.normal, m = p.corner / Math.SQRT2, s = p.side / 2, segs = [], cush = [];
  const J = 0.06, a = 38 * Math.PI / 180, b = 74 * Math.PI / 180;
  const cx = r6(Math.cos(a) * J), sx = r6(Math.sin(a) * J), cs = r6(Math.cos(b) * 0.05), ss = r6(Math.sin(b) * 0.05);
  // ست قطع مطاط، وكل قطعة وجه وفكّين عند الجيوب
  const add = pts => { cush.push(pts); for (let i = 0; i < 3; i++) segs.push([...pts[i], ...pts[i + 1]]); };
  for (const z of [-1, 1]) for (const x of [-1, 1]) add([[x * (s - cs), z * (W + ss)], [x * s, z * W], [x * (L - m), z * W], [x * (L - m + cx), z * (W + sx)]]);
  for (const x of [-1, 1]) add([[x * (L + sx), -(W - m + cx)], [x * L, -(W - m)], [x * L, W - m], [x * (L + sx), W - m + cx]]);
  // الحفرة ورا فتحة الجيب بمسافة رف: 4.2 سم بالزوايا (WPA: 2.5 إلى 5.7) ونص سم بالوسط (WPA: لين 1). فالكورة تقدر تضرب الفك وترجع
  const rc = 0.0555, rs = p.side * 0.45, oc = (0.042 + rc) / Math.SQRT2 - m / 2, pockets = [];
  for (const x of [-1, 0, 1]) for (const z of [-1, 1]) pockets.push(x ? { x: x * (L + oc), z: z * (W + oc), r: rc, mx: x * (L - m / 2), mz: z * (W - m / 2) } : { x: 0, z: z * (W + rs + 0.005), r: rs, mx: 0, mz: z * W });
  return cache[size] = { segs, cush, pockets, size, m, s };
}

// كورة: x,z مكانها، v سرعتها، w دورانها (راد/ث)، in=طاحت
export const ball = (id, x, z, out = 0) => ({ id, x, z, out });

// ضربة العصا: ang الزاوية، v السرعة، a يمين/يسار، b فوق/تحت (نسبة من نصف القطر)، el ميلان العصا
export function strike(ang, v, a = 0, b = 0, el = 0) {
  const dx = Math.cos(ang), dz = Math.sin(ang), ce = Math.cos(el), se = Math.sin(el);
  const f = [dx * ce, -se, dz * ce], s = [-dz, 0, dx], u = [dx * se, ce, dz * se];
  const c = Math.sqrt(Math.max(0, 1 - a * a - b * b)), r = [0, 1, 2].map(i => a * s[i] + b * u[i] - c * f[i]), k = 5 * v / (2 * R);
  return { vx: dx * v * ce, vz: dz * v * ce, wx: k * (r[1] * f[2] - r[2] * f[1]), wy: k * (r[2] * f[0] - r[0] * f[2]), wz: k * (r[0] * f[1] - r[1] * f[0]) };
}

// اسم الجدار: X+ وX- القصار، وZ+ وZ- الطوال. فك الجيب محسوب على جداره
const wall = ([ax, az, bx]) => ax === bx ? (ax > 0 ? 'X+' : 'X-') : az > 0 ? 'Z+' : 'Z-';
const FR = 8; // لكل كورة باللقطة: x y z + دوران رباعي + طاحت
export { FR as STRIDE };

export function simulate(balls, shot, size, opt = {}) {
  const T = table(size), n = balls.length, rec = !opt.fast, b = balls.map(o => ({ id: o.id, x: o.x, z: o.z, y: 0, out: o.out, vx: 0, vz: 0, wx: 0, wy: 0, wz: 0, q: o.q ? [...o.q] : [0, 0, 0, 1], fall: 0, live: false }));
  const cue = b.find(o => o.id === 0), ev = [], frames = [], potted = [], rails = new Set(); let first = null, firstT = 0, dir = null, railAfter = false;
  Object.assign(cue, shot.s || strike(shot.ang, shot.v, shot.a, shot.b, shot.el)); cue.live = true;
  const snap = () => { const f = new Float32Array(n * FR); b.forEach((o, i) => { f.set([o.x, o.y, o.z, ...o.q, o.out && !o.fall ? 1 : 0], i * FR); }); frames.push(f); };
  if (rec) snap();
  let t = 0, next = 1 / FPS; const max = opt.max || 60;
  while (t < max) {
    let vm = 0, any = false; for (const o of b) if (o.live) { any = true; const v = o.vx * o.vx + o.vz * o.vz; if (v > vm) vm = v; }
    if (!any && !b.some(o => o.fall)) break;
    const sub = vm > 9 ? 3 : 1, dt = DT / sub;
    for (let k = 0; k < sub; k++) {
      for (const o of b) if (o.live) move(o, dt);
      for (const o of b) {
        if (!o.live || o.out) continue;
        const edge = Math.abs(o.x) > L - R || Math.abs(o.z) > W - R;
        if (edge) {
          let gone = null; for (const p of T.pockets) if ((o.x - p.x) ** 2 + (o.z - p.z) ** 2 < p.r * p.r) gone = p;
          if (!gone && (Math.abs(o.x) > L + 0.07 || Math.abs(o.z) > W + 0.09)) gone = T.pockets.reduce((x, y) => hyp(o.x - x.x, o.z - x.z) < hyp(o.x - y.x, o.z - y.z) ? x : y);
          if (gone) { o.out = 1; o.fall = 1e-6; o.px = gone.x; o.pz = gone.z; potted.push({ id: o.id, p: T.pockets.indexOf(gone), t }); ev.push({ t, k: 'pot', v: hyp(o.vx, o.vz) }); continue; }
          for (let i = 0; i < T.segs.length; i++) { const v = rail(o, T.segs[i]); if (v > 0) { if (v > 0.03) ev.push({ t, k: 'rail', v, id: o.id, w: wall(T.segs[i - i % 3 + 1]) }); rails.add(o.id); if (first) railAfter = true; } }
        }
      }
      for (let i = 0; i < n; i++) { const p = b[i]; if (p.out) continue; for (let j = i + 1; j < n; j++) { const q = b[j]; if (q.out || (!p.live && !q.live)) continue; const dx = q.x - p.x, dz = q.z - p.z, d2 = dx * dx + dz * dz; if (d2 >= 4 * R * R || d2 === 0) continue;
        const v = hit(p, q, dx, dz, Math.sqrt(d2), dt, b); if (v > 0) { if (v > 0.02) ev.push({ t, k: 'ball', v, a: p.id, b: q.id }); if (!first && (p === cue || q === cue)) { first = p === cue ? q.id : p.id; firstT = t; const o = p === cue ? q : p; if (o.vx || o.vz) dir = Math.atan2(o.vz, o.vx); if (opt.stop) return { dir }; } } } }
      for (const o of b) if (o.fall) { // تنزل بالجيب
        o.fall += dt; o.x += o.vx * dt; o.z += o.vz * dt; o.vx += ((o.px - o.x) * 60 - o.vx * 9) * dt; o.vz += ((o.pz - o.z) * 60 - o.vz * 9) * dt; o.y = -Math.min(0.17, 4.9 * o.fall * o.fall); spin(o, dt); if (o.fall > 0.3) { o.fall = 0; o.live = false; o.vx = o.vz = 0; } }
      t += dt;
    }
    if (rec) while (t >= next) { snap(); next += 1 / FPS; }
  }
  if (rec) snap();
  return { balls: b.map(o => ({ id: o.id, x: o.x, z: o.z, out: o.out, q: o.q })), frames, ev, first, firstT, dir, potted, rails: [...rails], railAfter, t };
}

function spin(o, dt) {
  const [x, y, z, w] = o.q, h = dt / 2, a = o.wx * h, b = o.wy * h, c = o.wz * h;
  const nx = x + a * w + b * z - c * y, ny = y + b * w + c * x - a * z, nz = z + c * w + a * y - b * x, nw = w - a * x - b * y - c * z, l = 1 / hyp(nx, ny, nz, nw);
  o.q[0] = nx * l; o.q[1] = ny * l; o.q[2] = nz * l; o.q[3] = nw * l;
}

function move(o, dt) {
  if (o.out) return;
  // سرعة نقطة التلامس مع القماش
  const ux = o.vx + o.wz * R, uz = o.vz - o.wx * R, u = hyp(ux, uz);
  if (u > 1e-4) { const k = Math.min(MU_S * G * dt, u * 2 / 7), dx = -ux / u * k, dz = -uz / u * k; o.vx += dx; o.vz += dz; o.wz += 5 * dx / (2 * R); o.wx -= 5 * dz / (2 * R); }
  if (u < 0.01) { const v = hyp(o.vx, o.vz), d = MU_R * G * dt; if (v <= d) { o.vx = o.vz = o.wx = o.wz = 0; } else { const k = 1 - d / v; o.vx *= k; o.vz *= k; o.wz = -o.vx / R; o.wx = o.vz / R; } }
  const s = SPIN_DEC * dt; o.wy = Math.abs(o.wy) <= s ? 0 : o.wy - Math.sign(o.wy) * s;
  o.x += o.vx * dt; o.z += o.vz * dt; spin(o, dt);
  if (!o.vx && !o.vz && !o.wx && !o.wz && !o.wy) o.live = false;
}

function rail(o, [ax, az, bx, bz]) {
  const ex = bx - ax, ez = bz - az, k = Math.max(0, Math.min(1, ((o.x - ax) * ex + (o.z - az) * ez) / (ex * ex + ez * ez))), dx = o.x - ax - k * ex, dz = o.z - az - k * ez, d = hyp(dx, dz);
  if (d >= R || d === 0) return 0;
  const nx = dx / d, nz = dz / d; o.x += nx * (R - d); o.z += nz * (R - d);
  const vn = o.vx * nx + o.vz * nz; if (vn >= 0) return 0;
  // معادلات Mathavan 2010: الحافة أعلى من وسط الكورة، فتضغطها على القماش وتحتك فيها بنفس الوقت. y جهة المطاط وx معه
  let x = o.vx * nz - o.vz * nx, y = -vn, a = o.wx * nz - o.wz * nx, b = -(o.wx * nx + o.wz * nz), c = o.wy;
  const st = 2 * NOSE - 1, ct = Math.sqrt(1 - st * st), dp = y / 90, K = 5 / (2 * R), e = E_CUSH - 0.02 * Math.max(0, y - 2.5); let work = 0, goal = -1;
  for (let i = 0; i < 1200; i++) {
    const p = x + b * R * st - c * R * ct, q = -y * st + a * R, l = Math.sqrt(p * p + q * q) || 1, f = x - b * R, g = y + a * R, m = Math.sqrt(f * f + g * g) || 1;
    const cp = MU_CUSH * p / l, sp = MU_CUSH * q / l, n = Math.max(0, st + sp * ct), cq = MU_S * f / m * n, sq = MU_S * g / m * n, y0 = y;
    x -= (cp + cq) * dp; y -= (ct - st * sp + sq) * dp; a -= K * (sp + sq) * dp; b -= K * (cp * st - cq) * dp; c += K * cp * ct * dp; work += Math.abs(y0 + y) / 2 * ct * dp;
    if (goal < 0 && y <= 0) { goal = work * e * e; work = 0; } else if (goal >= 0 && work >= goal) break;
  }
  o.vx = x * nz - y * nx; o.vz = -x * nx - y * nz; o.wx = a * nz - b * nx; o.wz = -a * nx - b * nz; o.wy = c;
  return -vn;
}

// كور متلاصقة: تنضغط على بعضها كلها بنفس اللحظة مثل النوابض، بخطوات ٤ أجزاء من مليون من الثانية
const KH = 3.0e9, H = 4e-6, LOSS = 0.115;
function cluster(b, p, q) {
  const g = [p, q]; for (let i = 0; i < g.length; i++) for (const o of b) if (!o.out && !g.includes(o) && (o.x - g[i].x) ** 2 + (o.z - g[i].z) ** 2 < (2 * R + 0.0007) ** 2) g.push(o);
  if (g.length < 3) return false;
  const n = g.length, pr = [], v0 = LOSS / Math.max(0.15, hyp(p.vx - q.vx, p.vz - q.vz)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if ((g[i].x - g[j].x) ** 2 + (g[i].z - g[j].z) ** 2 < (2 * R + 0.012) ** 2) pr.push([g[i], g[j]]);
  let idle = 0; for (let s = 0; s < 1500 && idle < 60; s++) { let on = false;
    for (const [a, c] of pr) { const dx = c.x - a.x, dz = c.z - a.z, d2 = dx * dx + dz * dz; if (d2 >= 4 * R * R) continue; on = true; const d = Math.sqrt(d2), k = 2 * R - d, nx = dx / d, nz = dz / d, vn = (a.vx - c.vx) * nx + (a.vz - c.vz) * nz, f = Math.max(0, KH * k * Math.sqrt(k) * (1 + v0 * vn)) * H; a.vx -= nx * f; a.vz -= nz * f; c.vx += nx * f; c.vz += nz * f; }
    for (const o of g) { o.x += o.vx * H; o.z += o.vz * H; } idle = on ? 0 : idle + 1; }
  for (const o of g) if (o.vx || o.vz) o.live = true; return true;
}

function hit(p, q, dx, dz, d, dt, b) {
  // نرجع للحظة التلامس بالضبط، عشان الكورة تمشي على خط التصويب مهما كانت السرعة
  const rx = q.vx - p.vx, rz = q.vz - p.vz, a = rx * rx + rz * rz, h = dx * rx + dz * rz; let bk = 0;
  if (h < 0 && a > 1e-8) { bk = Math.min(dt, (-h - Math.sqrt(Math.max(0, h * h - a * (d * d - 4 * R * R)))) / -a); if (!(bk > 0)) bk = 0; p.x -= p.vx * bk; p.z -= p.vz * bk; q.x -= q.vx * bk; q.z -= q.vz * bk; dx = q.x - p.x; dz = q.z - p.z; d = Math.sqrt(dx * dx + dz * dz); }
  const nx = dx / d, nz = dz / d, o = Math.max(0, 2 * R - d) / 2 + 1e-7; p.x -= nx * o; p.z -= nz * o; q.x += nx * o; q.z += nz * o;
  const vn = (p.vx - q.vx) * nx + (p.vz - q.vz) * nz; if (vn <= 0) return 0;
  if (vn > 0.15 && cluster(b, p, q)) return vn;
  const j = (1 + E_BALL) / 2 * vn, tx = -nz, tz = nx;
  const ut = (p.vx - q.vx) * tx + (p.vz - q.vz) * tz - R * (p.wy + q.wy), up = R * ((p.wz + q.wz) * nx - (p.wx + q.wx) * nz), sl = hyp(ut, up);
  p.vx -= nx * j; p.vz -= nz * j; q.vx += nx * j; q.vz += nz * j;
  if (sl > 1e-6) { const f = Math.min(grip(sl) * j, sl / 7), jt = ut / sl * f, jy = up / sl * f, k = 5 / (2 * R); p.vx -= tx * jt; p.vz -= tz * jt; q.vx += tx * jt; q.vz += tz * jt; p.wy += k * jt; q.wy += k * jt; const c = -k * jy; p.wz += c * nx; p.wx -= c * nz; q.wz += c * nx; q.wx -= c * nz; }
  p.x += p.vx * bk; p.z += p.vz * bk; q.x += q.vx * bk; q.z += q.vz * bk; p.live = q.live = true; return vn;
}

// أول شي تصدمه البيضا على خط مستقيم: كورة أو مطاط
export function ray(balls, x, z, ang, size) {
  const dx = Math.cos(ang), dz = Math.sin(ang); let best = 9, id = null;
  for (const o of balls) { if (o.out || !o.id) continue; const ox = o.x - x, oz = o.z - z, p = ox * dx + oz * dz; if (p <= 0) continue; const h2 = ox * ox + oz * oz - p * p, r = 4 * R * R; if (h2 >= r) continue; const d = p - Math.sqrt(r - h2); if (d < best) { best = d; id = o.id; } }
  const wall = (l, c, d) => d > 0 ? (l - R - c) / d : d < 0 ? (-l + R - c) / d : 9, w = Math.min(wall(L, x, dx), wall(W, z, dz));
  if (id === null || w < best) return { d: Math.max(0, w), id: null, x: x + dx * w, z: z + dz * w };
  return { d: best, id, x: x + dx * best, z: z + dz * best };
}
// تنفع البيضا تنحط هنا؟
export const free = (balls, x, z) => Math.abs(x) <= L - R - 1e-6 && Math.abs(z) <= W - R - 1e-6 && !balls.some(o => o.id && !o.out && (o.x - x) ** 2 + (o.z - z) ** 2 < 4.04 * R * R);

// أعلى ميلان للعصا: ٨٠ درجة
export const ELMAX = 80 / 57.3;
// أقل ميلان للعصا عشان تعدي من فوق المطاط والخشب وأي كورة وراها، وما تدخل بشي
export function lift(balls, c, ang, a = 0, b = 0) {
  const dx = -Math.cos(ang), dz = -Math.sin(ang), x = c.x - dz * -a * R, z = c.z + dx * -a * R, y0 = R + b * R; let e = 0.03; const thick = s => 0.0066 + 0.0057 * Math.min(1.45, s);
  const s1 = Math.min(dx > 0 ? (L - x) / dx : dx < 0 ? (-L - x) / dx : 9, dz > 0 ? (W - z) / dz : dz < 0 ? (-W - z) / dz : 9);
  for (const [d, h] of [[0, 0.0365], [0.011, 0.0435], [0.05, 0.0475]]) { const s = Math.max(0.012, s1 + d); if (s < 1.45) e = Math.max(e, Math.atan2(h + 0.002 + thick(s) - y0, s)); }
  for (const o of balls) { if (o.out || o.id === c.id) continue; const ox = o.x - x, oz = o.z - z, s = ox * dx + oz * dz, h = ox * dz - oz * dx; if (s <= 0 || s > 1.5) continue; const q2 = (R + thick(s) + 0.0015) ** 2 - h * h; if (q2 <= 0) continue; const d = hyp(s, y0 - R); e = Math.max(e, Math.atan2(R - y0, s) + Math.asin(Math.min(1, Math.sqrt(q2) / d))); }
  return Math.min(ELMAX, e);
}
