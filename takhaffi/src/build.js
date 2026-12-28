// يبني الماب: قطع بمقاسها الحقيقي، نقوشها بالمتر، وخريطة ضوء وحدة مخبوزة ببلندر (tools/bake.sh).
// نفس الكود يشتغل وقت الخبز وعلى الجوال، فأماكن خريطة الضوء (uv1) تطلع نفسها بالضبط.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
// كم متر تغطي كل نقشة قبل ما تتكرر
export const SIZE = { sandtile: 1.2, mud: 2.6, plaster: 2.6, paint: 1.6, sand: 2, sadu: .8, sadu2: 1.1, palm: 1.5, zellige: 1, geo: 1.2, tent: 1.2, awning: 1.2, awning2: 1.2, silk: 1.3, wood: 1, parquet: 1.4, rug1: 1, rug2: 1, rug3: 1, rug4: 1, dots: .7, dots2: .8, check: 1.6, gingham: .7, floral: 1.4, toys: 1.6, letters: 1.8, puzzle: 2, brick: 1.7, stone: 2, cobble: 1.6, burlap: .6, linen: .8, grain: .4, wtile: .8, terrazzo: 1.6, art1: 1, art2: 1, art3: 1, map1: 1, board: 1, cans: 1.15, boxes: 1.2, bottles: 1.15, fruit: .8, greens: .9, dates: .6, books: .9, locker: 1, sign: 1 };
const GLOSS = { zellige: .3, wtile: .3, terrazzo: .28, check: .3, parquet: .16, sandtile: .13, geo: .2 }, v3 = () => new T.Vector3();
const seeded = s => () => (s = s * 16807 % 2147483647) / 2147483647;

export function build(def, tex, { atlas = 2048 } = {}) {
  const parts = [], charts = [], solids = [], blocks = [], mats = new Map(), M = new T.Matrix4(), stack = [new T.Matrix4()], rnd = seeded(def.seed || 7), info = { W: def.W, D: def.D, H: def.H };
  // مادة القطعة: 'wood' أو 'wood#8a5a34'
  const mat = k => { let m = mats.get(k); if (!m) { const [n, c] = k.split('#'); if (!SIZE[n]) throw Error('ما فيه نقشة: ' + n); mats.set(k, m = new T.MeshBasicMaterial({ map: tex[n], color: c ? '#' + c : '#fff', side: T.DoubleSide })); m.key = n; m.k = k; } return m; };
  function put(geo, dims, m, x, y, z, o = {}) {
    if (!geo.index) { const n = geo.attributes.position.count; geo.setIndex([...Array(n).keys()]); } if (!geo.groups.length) geo.addGroup(0, geo.index.count, 0);
    M.makeRotationFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0)).setPosition(x, y, z).premultiply(stack.at(-1)); geo.applyMatrix4(M);
    const ms = geo.groups.map((g, i) => mat(Array.isArray(m) ? m[i % m.length] : m)), part = { geo, ms, box: o.box, col: null, o }; parts.push(part);
    if (o.raw) { part.ch = geo.groups.map(() => null); }
    else part.ch = geo.groups.map((g, i) => { const c = { w: Math.max(.02, dims[i % dims.length][0]), h: Math.max(.02, dims[i % dims.length][1]), g, part, i }; charts.push(c); return c; });
    part.dims = dims; if (!o.ghost) { const cg = o.col || geo; if (o.col) { if (!cg.index) cg.setIndex([...Array(cg.attributes.position.count).keys()]); if (!cg.groups.length) cg.addGroup(0, cg.index.count, 0); cg.applyMatrix4(M); } part.colGeo = cg; cg.computeBoundingBox(); const b = cg.boundingBox; part.bb = b; if (o.solid !== false) blocks.push({ x0: b.min.x, x1: b.max.x, y0: b.min.y, y1: b.max.y, z0: b.min.z, z1: b.max.z }); }
    return part;
  }
  const b = {
    rnd, info, R: (a, c) => a + (c - a) * rnd(), pick: a => a[Math.floor(rnd() * a.length)],
    // كل شي داخل fn ينرسم حول النقطة (x,z) وملفوف q أرباع
    at(x, z, q, fn, y = 0) { stack.push(stack.at(-1).clone().multiply(new T.Matrix4().makeRotationY(q * Math.PI / 2).setPosition(x, y, z))); fn(); stack.pop(); },
    // صندوق: المركز x,z وقاعدته y. r نعومة الحافة. m مادة أو ست مواد (+x -x +y -y +z -z)
    box(m, w, h, d, x, y, z, o = {}) { const g = o.r ? new RoundedBoxGeometry(w, h, d, o.s || 2, Math.min(o.r, w / 2.01, h / 2.01, d / 2.01)) : new T.BoxGeometry(w, h, d); return put(g, [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]], m, x, y + h / 2, z, { ...o, box: true, col: o.r ? new T.BoxGeometry(w, h, d) : null }); },
    cyl(m, r, h, x, y, z, o = {}) { const g = new T.CylinderGeometry(o.r2 ?? r, r, h, o.seg || 24), p = 2 * Math.PI * r; return put(g, [[p, h], [2 * r, 2 * r], [2 * r, 2 * r]], m, x, y + h / 2, z, o); },
    // مخروط توابل أو كوم
    cone(m, r, h, x, y, z, o = {}) { const g = new T.ConeGeometry(r, h, 22, 3); return put(g, [[2 * Math.PI * r, h], [2 * r, 2 * r]], m, x, y + h / 2, z, o); },
    ball(m, r, x, y, z, o = {}) { const g = new T.SphereGeometry(r, 18, 12); if (o.sy) g.scale(1, o.sy, 1); return put(g, [[4 * r, 3 * r]], m, x, y, z, o); },
    // جرة أو كيس: p نقاط [نصف القطر، الارتفاع]
    pot(m, p, x, y, z, o = {}) { const g = new T.LatheGeometry(p.map(a => new T.Vector2(...a)), o.seg || 22), R = Math.max(...p.map(a => a[0])), H = p.at(-1)[1]; const c = new T.CylinderGeometry(R * .97, R * .97, H, 14).translate(0, H / 2, 0); c.clearGroups(); return put(g, [[2 * Math.PI * R, H * 1.2]], m, x, y, z, { ...o, col: c }); },
    // قماش متموج معلّق. وجهه على +z
    cloth(m, w, h, x, y, z, o = {}) { const n = Math.ceil(w * 26), g = new T.PlaneGeometry(w, h, n, 1), p = g.attributes.position, f = o.f || 17, a = o.a ?? .05; for (let i = 0; i < p.count; i++) { const X = p.getX(i) + w / 2, t = Math.sin(X * f + Math.sin(X * 3) * 1.2); p.setZ(i, t * a * (p.getY(i) > 0 ? .7 : 1.15)); if (o.sag) p.setY(i, p.getY(i) - Math.sin(X / w * Math.PI) * o.sag); } g.computeVertexNormals(); return put(g, [[w * 1.15, h]], m, x, y + h / 2, z, { solid: false, ...o, col: new T.BoxGeometry(w, h, a * 2.2) }); },
    mesh: (g, d, m, x, y, z, o) => put(g, d, m, x, y, z, o),
    // نور ظاهر (لمبة أو شباك): ما يدخل بخريطة الضوء
    glow(c, geo, x, y, z) { parts.glow = parts.glow || []; geo.applyMatrix4(new T.Matrix4().makeTranslation(x, y, z).premultiply(stack.at(-1))); parts.glow.push([geo, c]); },
    lamp(o) { (info.lamps = info.lamps || []).push({ ...o, at: v3().set(...o.at).applyMatrix4(stack.at(-1)).toArray(), to: o.to && v3().set(...o.to).applyMatrix4(stack.at(-1)).toArray() }); },
    // جدار على محور: axis 'x' يعني يمتد مع x وثابت على z=at. فتحات: [مركز، عرض، من، إلى، نوع]
    wall(axis, at, a, c, h, m1, m2, opens = [], t = .16, y = 0) {
      const seg = (p, q, y0, y1, fa, fb) => { if (q - p < .01 || y1 - y0 < .01) return; const L = q - p, mid = (p + q) / 2, H = y1 - y0; const u = .0025, n = -.004, e0 = fa ? 9 : n, e1 = fb ? 9 : n; if (axis === 'x') b.box([m1, m1, m1, m1, m2, m1], L, H, t, mid, y + y0, at, { lap: [e1, e0, n, n, u, u] }); else b.box([m2, m1, m1, m1, m1, m1], t, H, L, at, y + y0, mid, { lap: [u, u, n, n, e1, e0] }); };
      let p = a, pf = 0; for (const [cx, w, y0 = 0, y1 = 2.1, kind] of [...opens].sort((q, r) => q[0] - r[0])) { seg(p, cx - w / 2, 0, h, pf, kind?.frame); pf = kind?.frame; seg(cx - w / 2, cx + w / 2, 0, y0); seg(cx - w / 2, cx + w / 2, y1, h); p = cx + w / 2; const F = kind?.frame; if (F) { const k = .07, e = t + .05, one = (ww, hh, o, yy) => axis === 'x' ? b.box(F, ww, hh, e, cx + o, y + yy, at, { ghost: true }) : b.box(F, e, hh, ww, at, y + yy, cx + o, { ghost: true }); one(k, y1 - y0 + k, -(w / 2 + k / 2 - .02), y0); one(k, y1 - y0 + k, w / 2 + k / 2 - .02, y0); one(w + k * 2 - .04, k, 0, y1 - .02); if (y0) { one(w + .2, .06, 0, y0 - .05); } }
        if (kind?.bars) { const n = Math.round(w / kind.bars), mm = Math.round((y1 - y0) / kind.bars); for (let i = 1; i < n; i++) axis === 'x' ? b.box(F, .035, y1 - y0, .04, cx - w / 2 + i * w / n, y + y0, at, { ghost: true }) : b.box(F, .04, y1 - y0, .035, at, y + y0, cx - w / 2 + i * w / n, { ghost: true }); for (let i = 1; i < mm; i++) axis === 'x' ? b.box(F, w, .035, .04, cx, y + y0 + i * (y1 - y0) / mm, at, { ghost: true }) : b.box(F, .04, .035, w, at, y + y0 + i * (y1 - y0) / mm, cx, { ghost: true }); }
        if (y0 > .3) info.panes = [...(info.panes || []), axis === 'x' ? { x0: cx - w / 2, x1: cx + w / 2, y0: y + y0, y1: y + y1, z0: at - .03, z1: at + .03 } : { x0: at - .03, x1: at + .03, y0: y + y0, y1: y + y1, z0: cx - w / 2, z1: cx + w / 2 }]; }
      seg(p, c, 0, h, pf, 0);
    },
    floor(m, x0, z0, x1, z1, y = 0, o = {}) { b.box([m, m, m, m, m, m], x1 - x0, .1, z1 - z0, (x0 + x1) / 2, y - .1, (z0 + z1) / 2, { solid: y > .01, lap: [0, 0, .0025, .0025, 0, 0], ...o }); },
    ceil(m, x0, z0, x1, z1, y) { b.box(m, x1 - x0, .1, z1 - z0, (x0 + x1) / 2, y, (z0 + z1) / 2, { solid: false, lap: [0, 0, .0025, .0025, 0, 0] }); },
    rug(m, w, d, x, z, y = 0) { b.box([m, m, m, m, m, m], w, .018, d, x, y, z, { solid: false, fit: [1, 1] }); },
  };
  def.make(b);
  // الأوجه المدفونة ما تنرسم ولا تاخذ مكان بخريطة الضوء
  const P = v3(), nn = v3(), bx = parts.filter(p => p.box && p.bb && !p.o.ry && !p.o.rx && !p.o.rz).map(p => p.bb), inside = q => q.y < -.001 || q.y > 9 || Math.abs(q.x) > def.W / 2 + .001 || Math.abs(q.z) > def.D / 2 + .001 || bx.some(k => q.x > k.min.x + 1e-4 && q.x < k.max.x - 1e-4 && q.y > k.min.y + 1e-4 && q.y < k.max.y - 1e-4 && q.z > k.min.z + 1e-4 && q.z < k.max.z - 1e-4);
  for (const c of charts) { const { part, i } = c; if (!part.box) continue; const g = part.o.col && part.colGeo || part.geo, gr = g.groups[i], ix = g.index, A = g.attributes.position, q = [0, 1, 2, 4].map(k => v3().fromBufferAttribute(A, ix.getX(gr.start + k))); nn.fromBufferAttribute(g.attributes.normal, ix.getX(gr.start)); const [a0, a1, a2, a3] = [q[0], q[1], q[2], q[3]]; let hid = true;
    const e1 = v3().subVectors(a0, a1), e2 = v3().subVectors(a3, a1); // a1 ركن
    for (let s = .06; s < 1 && hid; s += .22) for (let t = .06; t < 1; t += .22) { P.copy(a1).addScaledVector(e1, s).addScaledVector(e2, t).addScaledVector(nn, .012); if (!inside(P)) { hid = false; break; } } c.hid = hid; void a2; }
  // توزيع القطع على خريطة الضوء: صفوف، والكبير أول
  const live = charts.filter(c => !c.hid); for (const c of live) { c.rot = c.h > c.w; c.a = c.rot ? c.h : c.w; c.b = c.rot ? c.w : c.h; } live.sort((p, q) => q.b - p.b || q.a - p.a || 0); const pad = 3;
  const fit = d => { let x = 0, y = 0, row = 0; for (const c of live) { const w = Math.max(2, Math.ceil(c.a * d)) + pad * 2, h = Math.max(2, Math.ceil(c.b * d)) + pad * 2; if (w > atlas) return false; if (x + w > atlas) { x = 0; y += row; row = 0; } if (y + h > atlas) return false; c.x = x + pad; c.y = y + pad; c.pw = w - pad * 2; c.ph = h - pad * 2; x += w; row = Math.max(row, h); } return true; };
  let lo = 1, hi = 400; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; fit(m) ? lo = m : hi = m; } fit(lo); info.texel = lo;
  // uv للنقشة وuv1 للضوء ولون لكل نقطة
  const out = new Map(), dump = []; const work = (geo, part, keep) => { const n = geo.index.count, src = geo.index, pa = geo.attributes.position, na = geo.attributes.normal, ua = geo.attributes.uv; const res = []; geo.groups.forEach((g, i) => { const c = part.ch[i % part.ch.length]; if (!keep && c?.hid) return; const m = part.ms[i % part.ms.length], s = SIZE[m.key], d = part.dims[i % part.dims.length], F = part.o.fit, seen = new Map(), pos = [], nor = [], uv = [], uv1 = [], ix = []; for (let k = g.start; k < Math.min(n, g.start + g.count); k++) { const v = src.getX(k); let id = seen.get(v); if (id === undefined) { id = pos.length / 3; seen.set(v, id); pos.push(pa.getX(v), pa.getY(v), pa.getZ(v)); nor.push(na.getX(v), na.getY(v), na.getZ(v)); const u = Math.min(1, Math.max(0, ua.getX(v))), w = Math.min(1, Math.max(0, ua.getY(v))); uv.push(...(F ? [u * F[0], w * F[1]] : [u * d[0] / s, w * d[1] / s])); const [p, q] = c?.rot ? [w, u] : [u, w]; c && !c.hid ? uv1.push((c.x + p * c.pw) / atlas, (c.y + q * c.ph) / atlas) : uv1.push(.5, .5); } ix.push(id); } res.push({ m, i, pos, nor, uv, uv1, ix }); }); return res; };
  for (const part of parts) {
    for (const r of work(part.geo, part, false)) { if (part.o.lap?.[r.i] === 9) { dump.push(r); continue; } /* جنب مغطى ببرواز */ const g = new T.BufferGeometry(), vp = r.pos.slice();
      const sg = part.o.lap?.[r.i]; if (sg) { const c = [0, 1, 2].map(a => (vp[a] + vp[a + 3] + vp[a + 6] + vp[a + 9]) / 4), e = [[0, 3], [0, 6]].map(([p, q]) => { const v = v3().set(vp[q] - vp[p], vp[q + 1] - vp[p + 1], vp[q + 2] - vp[p + 2]).normalize(); return v; }); for (let k = 0; k < 12; k += 3) { P.set(vp[k] - c[0], vp[k + 1] - c[1], vp[k + 2] - c[2]); for (const v of e) { const s = Math.sign(P.dot(v)) * sg; vp[k] += v.x * s; vp[k + 1] += v.y * s; vp[k + 2] += v.z * s; } } } // حواف متداخلة شعرة، عشان ما يبان فراغ بين القطع
      g.setAttribute('position', new T.Float32BufferAttribute(vp, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(r.nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(r.uv, 2)); g.setAttribute('uv1', new T.Float32BufferAttribute(r.uv1, 2)); const cc = new Float32Array(r.pos.length); for (let k = 0; k < cc.length; k += 3) r.m.color.toArray(cc, k); g.setAttribute('color', new T.BufferAttribute(cc, 3)); g.setIndex(r.ix); out.has(r.m.key) || out.set(r.m.key, []); out.get(r.m.key).push(g); dump.push(r); }
    if (part.colGeo) { const rs = work(part.colGeo, part, true).filter(r => part.o.lap?.[r.i] !== 9), g = new T.BufferGeometry(); let base = 0; const pos = [], uv = [], uv1 = [], ix = [], ms = []; for (const r of rs) { g.addGroup(ix.length, r.ix.length, ms.length); ms.push(r.m); for (const k of r.ix) ix.push(k + base); base += r.pos.length / 3; for (const [a, s] of [[pos, r.pos], [uv, r.uv], [uv1, r.uv1]]) for (const x of s) a.push(x); } g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('uv1', new T.Float32BufferAttribute(uv1, 2)); g.setIndex(ix); g.computeBoundingSphere(); g.computeBoundingBox(); const o = new T.Mesh(g, ms); o.matrixAutoUpdate = false; o.updateMatrixWorld(true); o.userData.ch = rs.map(r => { const c = part.ch[r.i % part.ch.length]; return c && !c.hid ? [(c.x + .5) / atlas, (c.y + .5) / atlas, (c.x + c.pw - .5) / atlas, (c.y + c.ph - .5) / atlas] : null; }); solids.push(o); }
  }
  // شبابيك: سطح ما ينشاف، يمنع الكاميرا تطلع برا. ما ينلصق عليه
  for (const p of info.panes || []) { const g = new T.BoxGeometry(p.x1 - p.x0, p.y1 - p.y0, p.z1 - p.z0).translate((p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2, (p.z0 + p.z1) / 2), o = new T.Mesh(g, new T.MeshBasicMaterial({ color: '#cfe0ea', side: T.DoubleSide })); o.userData.no = true; o.updateMatrixWorld(true); g.computeBoundingSphere(); solids.push(o); blocks.push(p); }
  // سماء ورا الشبابيك الخارجية
  for (const p of info.panes || []) { const zx = p.z1 - p.z0 < .1, at = zx ? p.z0 + .03 : p.x0 + .03, edge = (zx ? def.D : def.W) / 2 - .3; if (Math.abs(at) < edge) continue; const s = Math.sign(at) * .1, g = new T.BoxGeometry(p.x1 - p.x0 + .1, p.y1 - p.y0 + .1, p.z1 - p.z0 + .1).translate((p.x0 + p.x1) / 2 + (zx ? 0 : s), (p.y0 + p.y1) / 2, (p.z0 + p.z1) / 2 + (zx ? s : 0)); (parts.glow = parts.glow || []).push([g, def.sky, 1.35]); }
  const root = new T.Group(), used = []; for (const [k, gs] of out) { const g = gs.length > 1 ? mergeGeometries(gs) : gs[0], m = new T.MeshBasicMaterial({ map: tex[k], vertexColors: true, side: T.DoubleSide }); m.key = k; m.gloss = GLOSS[k] || 0; const o = new T.Mesh(g, m); o.matrixAutoUpdate = false; root.add(o); used.push(m); }
  for (const [g, c, k] of parts.glow || []) { const o = new T.Mesh(g, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k || 2.2) })); o.matrixAutoUpdate = false; root.add(o); }
  for (const p of parts) p.geo.dispose(); return { ...info, root, solids, blocks, mats: used, dump, def, glow: parts.glow || [], charts: live, sun: def.sun, spawns: def.spawns, cop: def.cop, setLight(t, top = def.top) { this.lm = t; this.top = top; t.flipY = false; t.channel = 1; t.generateMipmaps = false; t.minFilter = T.LinearFilter; t.colorSpace = T.SRGBColorSpace; for (const m of used) { m.lightMap = t; m.lightMapIntensity = Math.PI * top; m.needsUpdate = true; } } };
}
