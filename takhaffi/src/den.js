// غرفة الشرطي: يرسم نفسه ويتمشى فيها لين يخلص وقت الاختباء. منفصلة عن الماب، فما يشوف أحد
import * as T from 'three';
import { loadTex } from './tex.js';
export async function makeDen() {
  const tex = await loadTex(['terrazzo', 'wtile', 'plaster', 'wood', 'locker', 'map1', 'linen']), root = new T.Group(), solids = [], blocks = [], W = 5.4, D = 4.6, H = 2.8, mats = {};
  const mat = (k, c) => mats[k + c] ||= new T.MeshBasicMaterial({ map: tex[k], color: c, vertexColors: true }), KEY = new T.Vector3(-.35, .85, .4).normalize();
  // الضوء محسوب على كل نقطة: من لمبة السقف، ويغمق عند الأرض والزوايا
  const add = (geo, k, c, x, y, z, tile = 1, wall = false) => { geo.translate(x, y, z); const g = geo.index ? geo.toNonIndexed() : geo, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, col = new Float32Array(P.count * 3), p = new T.Vector3(), n = new T.Vector3(); for (let i = 0; i < P.count; i++) { p.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i); const a = Math.abs(n.y) > .6 ? [p.x, p.z] : Math.abs(n.x) > .6 ? [p.z, p.y] : [p.x, p.y]; if (tile) U.setXY(i, a[0] / tile, a[1] / tile); const edge = Math.min(1, Math.min(W / 2 - Math.abs(p.x), D / 2 - Math.abs(p.z)) / .7), up = Math.min(1, p.y / 1.1); let l = wall ? (n.y > .5 ? .62 + .45 * Math.max(0, edge) : n.y < -.5 ? .8 : .58 + .36 * up) : .42 + .4 * Math.max(0, n.dot(KEY)) + .16 * up; col.fill(l, i * 3, i * 3 + 3); col[i * 3 + 2] *= .93; } g.setAttribute('color', new T.BufferAttribute(col, 3)); const m = new T.Mesh(g, mat(k, c)); m.frustumCulled = false; root.add(m); solids.push(m); return m; };
  const box = (k, c, x, y, z, w, h, d, tile = 1, block = true) => { add(new T.BoxGeometry(w, h, d), k, c, x, y + h / 2, z, tile); if (block) blocks.push({ x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + h, z0: z - d / 2, z1: z + d / 2 }); };
  add(new T.PlaneGeometry(W, D, 12, 12).rotateX(-Math.PI / 2), 'terrazzo', 0xffffff, 0, 0, 0, 1.8, true); add(new T.PlaneGeometry(W, D, 6, 6).rotateX(Math.PI / 2), 'plaster', 0xf2efe6, 0, H, 0, 2, true);
  for (const [w, r, x, z] of [[W, 0, 0, -D / 2], [W, Math.PI, 0, D / 2], [D, Math.PI / 2, -W / 2, 0], [D, -Math.PI / 2, W / 2, 0]]) { add(new T.PlaneGeometry(w, 1.2, 8, 8).rotateY(r), 'wtile', 0x9fb8d6, x, .6, z, .9, true); add(new T.PlaneGeometry(w, H - 1.2, 8, 8).rotateY(r), 'plaster', 0xf3ead8, x, 1.2 + (H - 1.2) / 2, z, 2, true); const s = Math.sin(r), c = Math.cos(r); add(new T.BoxGeometry(Math.abs(c) > .5 ? w : .05, .06, Math.abs(c) > .5 ? .05 : w), 'wood', 0x2d4370, x + s * .02, 1.2, z + c * .02, .8); }
  for (let i = 0; i < 4; i++) { box('locker', [0x4f79b8, 0x4f79b8, 0xe0a13a, 0x4f79b8][i], -2.05 + i * .47, 0, -2.06, .45, 1.75, .42, 0); }
  box('wood', 0xb98a5c, 1.55, .62, -1.75, 1.7, .06, .75, .9); for (const [x, z] of [[.78, -2.05], [2.32, -2.05], [.78, -1.45], [2.32, -1.45]]) box('wood', 0x7a5638, x, 0, z, .07, .62, .07, .5); box('linen', 0xc23b35, 1.2, .68, -1.75, .3, .035, .4, .5, false); box('linen', 0xf0ead8, 1.75, .68, -1.7, .42, .012, .3, .5, false); box('linen', 0x2f6b52, 2.15, .68, -1.9, .1, .13, .1, .3, false);
  box('wood', 0x9c6f45, 2.3, .34, .7, .42, .06, 1.9, .9); for (const z of [-.05, 1.45]) box('wood', 0x3a3f4d, 2.3, 0, z, .34, .34, .07, .5);
  add(new T.BoxGeometry(.05, 1, 1.5), 'wood', 0x6b4a30, -W / 2 + .02, 1.75, .2, .8); const pic = add(new T.PlaneGeometry(1.38, .88).rotateY(Math.PI / 2), 'map1', 0xffffff, -W / 2 + .05, 1.75, .2, 0);
  box('wood', 0x2d4370, -.3, 0, D / 2 - .03, .98, 2.05, .06, 1.2, false); box('wood', 0x46639c, -.3, .06, D / 2 - .06, .84, 1.93, .05, 1.2, false);
  const lamp = new T.Mesh(new T.BoxGeometry(1.5, .05, .4), new T.MeshBasicMaterial({ color: 0xfff6e0 })); lamp.position.set(0, H - .03, .1); root.add(lamp);
  root.visible = false; return { root, solids, blocks, W, D, H };
}
