// لاعب الكمبيوتر: يجرب ضربات كثيرة بنفس الفيزياء ويختار أحسنها، وبعدها يغلط على قد مستواه
import { simulate, strike, ball, table, R, L, W } from './physics.js';
import { legal, canPlace, judge, onEight, HEAD } from './rules.js';
const ERR = { easy: 0.036, mid: 0.0095, hard: 0.0022 }, TRY = { easy: 8, mid: 22, hard: 60 };
const clear = (b, ax, az, bx, bz, skip) => { const ex = bx - ax, ez = bz - az, l2 = ex * ex + ez * ez; return b.every(o => { if (o.out || skip.includes(o.id)) return true; const k = Math.max(0, Math.min(1, ((o.x - ax) * ex + (o.z - az) * ez) / l2)); return Math.hypot(o.x - ax - k * ex, o.z - az - k * ez) > 2 * R * 0.99; }); };
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());

// كل ضربة مباشرة ممكنة من هالمكان، مرتبة من الأسهل
function shots(S, x, z) {
  const T = table(S.cfg.pocket), out = [];
  for (const o of S.b) { if (o.out || !legal(S, o.id)) continue;
    for (const p of T.pockets) { const px = p.mx - o.x, pz = p.mz - o.z, pd = Math.hypot(px, pz) || 1e-6, gx = o.x - px / pd * 2 * R, gz = o.z - pz / pd * 2 * R; if (Math.abs(gx) > L - R || Math.abs(gz) > W - R) continue;
      const cx = gx - x, cz = gz - z, cd = Math.hypot(cx, cz) || 1e-6, cut = Math.acos(Math.max(-1, Math.min(1, (cx * px + cz * pz) / (cd * pd)))); if (cut > 1.25) continue;
      const side = p.x === 0 ? Math.abs(pz) / pd : 1; if (side < 0.55) continue;
      if (!clear(S.b, o.x, o.z, p.mx, p.mz, [o.id, 0]) || !clear(S.b, x, z, gx, gz, [o.id, 0])) continue;
      out.push({ ang: Math.atan2(cz, cx), id: o.id, k: T.pockets.indexOf(p), px, pz, pd, cd, cut, ease: Math.cos(cut) * side / ((0.35 + pd) * (0.45 + cd)) }); } }
  return out.sort((a, b) => b.ease - a.ease);
}
// احتكاك الكورتين يحرف الكورة عن الخط، فيعوّضه مثل أي لاعب خبير
const fix = (c, o, s, v, b) => { let g = Math.atan2(s.pz, s.px), ang = s.ang; for (let i = 0; i < 2; i++) { const r = simulate([ball(0, c.x, c.z), ball(1, o.x, o.z)], { s: strike(ang, v, 0, b) }, 'normal', { fast: 1, stop: 1, max: 3 }); if (r.dir === null || r.dir === undefined) return s.ang; g -= Math.atan2(Math.sin(r.dir - Math.atan2(s.pz, s.px)), Math.cos(r.dir - Math.atan2(s.pz, s.px))); ang = Math.atan2(o.z - Math.sin(g) * 2 * R - c.z, o.x - Math.cos(g) * 2 * R - c.x); } return ang; };
const speed = s => Math.min(5.5, 1.05 + 1.15 * Math.sqrt(s.cd * 0.5 + s.pd) / Math.max(0.35, Math.cos(s.cut)));

export async function think(S, level) {
  const wait = () => new Promise(r => setTimeout(r, 0)), c = S.b.find(o => o.id === 0); let place = null;
  if (S.brk) { const z = (Math.random() - 0.5) * 0.3; if (canPlace(S, HEAD - 0.06, z)) { place = { x: HEAD - 0.06, z }; } const p = place || c; const a = S.b.filter(o => o.id).reduce((m, o) => o.x < m.x ? o : m); return { place, shot: { ang: Math.atan2(a.z - p.z, a.x - p.x) + gauss() * ERR[level] * 0.3, v: level === 'easy' ? 7.4 : 10 + Math.random() * 0.9, a: 0, b: 0, el: 0 } }; }
  if (S.hand) { let best = -1; const T = table(S.cfg.pocket);
    for (const o of S.b) if (!o.out && legal(S, o.id)) for (const p of T.pockets) for (const d of [0.2, 0.32, 0.5]) for (const t of [0, 0.3, -0.3]) { const a = Math.atan2(p.mz - o.z, p.mx - o.x) + t, x = o.x - Math.cos(a) * d, z = o.z - Math.sin(a) * d; if (!canPlace(S, x, z)) continue; const e = shots(S, x, z)[0]; if (e && e.ease > best) { best = e.ease; place = { x, z }; } }
    if (place) { S = structuredClone(S); Object.assign(S.b.find(o => o.id === 0), place); } }
  const q = S.b.find(o => o.id === 0), list = shots(S, q.x, q.z).slice(0, level === 'hard' ? 9 : level === 'mid' ? 5 : 3), base = S.b.map(({ id, x, z, out }) => ({ id, x, z, out }));
  const near = () => { const o = S.b.find(k => k.id === 8), P = table(S.cfg.pocket).pockets; return P.reduce((m, p, i) => Math.hypot(p.x - o.x, p.z - o.z) < Math.hypot(P[m].x - o.x, P[m].z - o.z) ? i : m, 0); };
  let best = null, n = 0;
  const e8 = onEight(S), test = async (shot, ease) => { const r = simulate(base, shot, S.cfg.pocket, { fast: 1, max: 16 }); if (e8 && shot.k == null) shot.k = r.potted.find(q => q.id === 8)?.p ?? near(); const j = judge({ ...S, hand: 0 }, r, shot.k); let v = 0;
    if (j.S.over !== null) v = j.S.over === S.team ? 1000 : -1000; else if (j.foul) v = -60; else if (j.keep) { const w = j.S.b.find(o => o.id === 0), nx = shots(j.S, w.x, w.z)[0]; v = 60 + ease * 14 + (nx ? Math.min(3, nx.ease) * (level === 'hard' ? 16 : 5) : -10); } else { const w = j.S.b.find(o => o.id === 0), nx = shots(j.S, w.x, w.z)[0]; v = nx ? -Math.min(3, nx.ease) * 8 : 8; }
    if (!best || v > best.v) best = { v, shot }; if (++n % 2 === 0) await wait(); };
  const lim = TRY[level];
  for (const s of list) for (const k of [1, 1.35, 0.85]) for (const b of level === 'easy' ? [0] : [0, 0.35, -0.35]) if (n < lim) { const v = speed(s) * k; await test({ ang: fix(q, S.b.find(o => o.id === s.id), s, v, b), v, a: 0, b, el: 0, k: s.k }, s.ease); }
  if (!best || best.v < 0) { // ما فيه ضربة واضحة: يدور ضربة سليمة ولو بالمطاط
    n = 0; const free = S.b.filter(o => !o.out && legal(S, o.id)); for (const o of free) await test({ ang: Math.atan2(o.z - q.z, o.x - q.x) + (Math.random() - 0.5) * 0.04, v: 1.8, a: 0, b: 0, el: 0 }, 0);
    for (let i = 0; i < 70 && (best.v < 0 || i < 12); i++) await test({ ang: Math.random() * 6.2832, v: 1.6 + Math.random() * 2, a: 0, b: 0, el: 0 }, 0); }
  const s = { ...best.shot }; s.ang += gauss() * ERR[level]; s.v *= 1 + gauss() * ERR[level] * 3; return { place, shot: s };
}
