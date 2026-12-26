// رسومات الشرح: كلها من نفس فيزياء اللعبة، عشان اللي تشوفه بالشرح يصير بالطاولة. الاتجاه من ورا العصا: قدامك فوق
import { simulate, ball, R, L, FPS } from './physics.js';
const n = v => (v * 100).toFixed(1), P = p => p.map(([x, z], i) => `${i ? 'L' : 'M'}${n(z)} ${n(-x)}`).join('');
const disc = (x, z, k, c = '') => `<circle class="${c}" cx="${n(z)}" cy="${n(-x)}" r="${n(R)}" fill="${k}"/>`;
// مسار كورة من الثانية a لين b
const way = (r, id, a, b) => { const j = r.balls.findIndex(o => o.id === id) * 8, p = []; for (let i = Math.max(0, Math.round(a * FPS)); i < r.frames.length && i <= b * FPS && !r.frames[i][j + 7]; i++) p.push([r.frames[i][j], r.frames[i][j + 2]]); return p; };
// نقص المسار بطول m متر عشان السهم والاسم يبانون
const cut = (p, m) => { let d = 0, i = 1; for (; i < p.length && d < m; i++) d += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return p.slice(0, i); };
const memo = {}, once = (k, f) => memo[k] ||= f();
const head = (p, k) => { const [x, z] = p.at(-1), q = p[Math.max(0, p.length - 5)], a = Math.atan2(-(x - q[0]), z - q[1]) * 57.2958; return `<path class="tip" fill="${k}" d="M3 0L-3 -3L-3 3Z" transform="translate(${n(z)} ${n(-x)}) rotate(${a.toFixed(0)})"/>`; };
const cloth = (x0, x1, w) => `<rect x="${n(-w)}" y="${n(-x1)}" width="${n(2 * w)}" height="${n(x1 - x0)}" fill="#0f6b3c"/>`;
const svg = (x0, x1, w, t, s) => `<svg class="fig" viewBox="${n(-w)} ${n(-x1)} ${n(2 * w)} ${n(x1 - x0)}" role="img" aria-label="${t}">${s}</svg>`;
const COL = ['#ffd24a', '#ffffff', '#8cc8f0'];
const lbl = (p, t, k, dx, dy) => `<text x="${(p.at(-1)[1] * 100 + dx).toFixed(1)}" y="${(-p.at(-1)[0] * 100 + dy).toFixed(1)}" fill="${k}">${t}</text>`;
// فوق ووسط وتحت: نفس الضربة، والفرق بالنقطة بس
export const figRoll = () => once('roll', () => {
  const c = [-0.4, 0.16], o = [0, 0.16], ang = -Math.asin(0.7 * R / 0.4), k = [0.5, 0, -0.5], T = ['فوق', 'وسط', 'تحت'], D = [[-1, -4], [-13, 1], [-1, 11]];
  const runs = k.map(b => { const r = simulate([ball(0, ...c), ball(1, ...o)], { ang, v: 2.4, a: 0, b, el: 0 }, 'normal'); return [r, r.ev.find(e => e.k === 'ball').t]; }), [r0, t0] = runs[0];
  return svg(-0.55, 0.5, 0.42, 'مسار البيضا بعد الضربة: النقطة فوق تكمل قدام، وتحت ترجع ورا', cloth(-0.55, 0.5, 0.42) + `<path class="dim" d="${P(way(r0, 0, 0, t0))}"/><path class="dim dash" d="${P(way(r0, 1, t0, t0 + 0.4))}"/>` + runs.map(([r, t], i) => { const p = cut(way(r, 0, t, t + 3), [0.42, 0.26, 0.36][i]); return `<path stroke="${COL[i]}" d="${P(p)}"/>${head(p, COL[i])}${lbl(p, T[i], COL[i], ...D[i])}`; }).join('') + disc(...c, '#f6f1e4') + disc(...o, '#c9302c'));
});
// يمين ويسار: ضربة عدلة على الجدار
export const figSide = () => once('side', () => {
  const x = L - 0.7, k = [-0.5, 0, 0.5], T = ['يسار', 'وسط', 'يمين'], C = [COL[0], COL[1], COL[2]], runs = k.map(a => { const r = simulate([ball(0, x, 0)], { ang: 0, v: 2.2, a, b: 0, el: 0 }, 'normal'), t = r.ev.find(e => e.k === 'rail').t; return [r, t]; });
  return svg(L - 0.85, L + 0.08, 0.37, 'مسار البيضا بعد الجدار: النقطة يمين تطلعها يمين، ويسار تطلعها يسار', cloth(L - 0.85, L, 0.37) + `<rect x="-37" y="${n(-L - 0.08)}" width="74" height="8" fill="#4a2616"/><path class="dim" d="${P(way(runs[1][0], 0, 0, runs[1][1]))}"/>` + runs.map(([r, t], i) => { const p = cut(way(r, 0, t, t + 2), i === 1 ? 0.52 : 0.36); return `<path stroke="${C[i]}" d="${P(p)}"/>${head(p, C[i])}${lbl(p, T[i], C[i], [-4, -13, 4][i], i === 1 ? 3 : 9)}`; }).join('') + disc(x, 0, '#f6f1e4'));
});
// رفع العصا مع يمين: البيضا تلف حول الكورة السودا
export const figLift = () => once('lift', () => {
  const s = [[0, COL[1], 'نايمة'], [55, COL[2], 'مرفوعة']].map(([e, k, t]) => { const r = simulate([ball(0, -0.4, 0)], { ang: -0.16, v: 2.6, a: 0.4, b: 0, el: e / 57.3 }, 'normal'); return [cut(way(r, 0, 0, 3), e ? 0.72 : 0.76), k, t]; });
  return svg(-0.5, 0.55, 0.42, 'مسار البيضا مع رفع العصا ودوران يمين: تلف حول الكورة', cloth(-0.5, 0.55, 0.42) + s.map(([p, k, t], i) => `<path stroke="${k}" d="${P(p)}"/>${head(p, k)}${lbl(p, t, k, i ? 0 : -4, -4)}`).join('') + disc(-0.4, 0, '#f6f1e4') + disc(-0.05, 0.05, '#17171b', 'blk'));
});
