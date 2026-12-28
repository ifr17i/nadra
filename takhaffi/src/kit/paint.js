// Paint on a moving body, the same on every phone. three.js 0.170+.
// const kit = bodyKit(gltf); const b = kit.make(); scene.add(b.root); b.pose('star');
// const h = b.hit(raycaster); if (h) b.dab({ ...h, r: .03, c: pick(wallHit) }); send(pack([...]));  others: unpack(buf).forEach(d => b.dab(d))
import * as T from 'three';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { POSES } from './poses.js';
const OPEN = 9 * Math.PI / 180, still = new T.Quaternion(), shut = Object.fromEntries(['leg', 'shin', 'foot'].flatMap(b => [['L', -OPEN], ['R', OPEN]].map(([s, a]) => [b + s, new T.Quaternion().setFromEuler(new T.Euler(0, 0, a))])));   // the model rests with its legs 9 degrees apart; every pose starts from closed legs
export const N = 256;                                      // texture side. Alpha says painted (255) or still blank (0), it is not see-through. 256 = 256 KB per player on the graphics card
const S = 1.3, q = v => Math.round(Math.max(-1, Math.min(1, v / S)) * 32767), uq = v => v / 32767 * S;
export function bodyKit(gltf, skin = map => new T.MeshStandardMaterial({ map, roughness: .85 })) {
  let src; gltf.scene.traverse(o => { if (o.isSkinnedMesh) src = o; });
  // for every texel: where on the resting body it sits, and which way that skin looks
  const g = src.geometry, P = g.attributes.position, U = g.attributes.uv, M = g.attributes.normal, I = g.index.array, pos = new Float32Array(N * N * 3), nor = new Float32Array(N * N * 3), own = new Uint8Array(N * N), v = i => [U.getX(i) * N, U.getY(i) * N];
  for (let t = 0; t < I.length; t += 3) {
    const [a, b, c] = [I[t], I[t + 1], I[t + 2]], A = v(a), B = v(b), C = v(c), D = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]); if (Math.abs(D) < 1e-9) continue; const e = 2.5;   // e: paint runs a little past the edges, so no white seams
    for (let y = Math.max(0, Math.floor(Math.min(A[1], B[1], C[1]) - e)); y <= Math.min(N - 1, Math.max(A[1], B[1], C[1]) + e); y++) for (let x = Math.max(0, Math.floor(Math.min(A[0], B[0], C[0]) - e)); x <= Math.min(N - 1, Math.max(A[0], B[0], C[0]) + e); x++) {
      const X = x + .5, Y = y + .5; let u = ((B[1] - C[1]) * (X - C[0]) + (C[0] - B[0]) * (Y - C[1])) / D, w = ((C[1] - A[1]) * (X - C[0]) + (A[0] - C[0]) * (Y - C[1])) / D, z = 1 - u - w; const inside = u >= 0 && w >= 0 && z >= 0, k = y * N + x;
      if (!inside) { if (own[k]) continue; u = Math.max(0, u); w = Math.max(0, w); z = Math.max(0, z); const s = u + w + z; u /= s; w /= s; z /= s; const dx = u * A[0] + w * B[0] + z * C[0] - X, dy = u * A[1] + w * B[1] + z * C[1] - Y; if (dx * dx + dy * dy > e * e * 2) continue; }
      own[k] = inside ? 2 : 1; for (let j = 0; j < 3; j++) { pos[k * 3 + j] = u * P.array[a * 3 + j] + w * P.array[b * 3 + j] + z * P.array[c * 3 + j]; nor[k * 3 + j] = u * M.array[a * 3 + j] + w * M.array[b * 3 + j] + z * M.array[c * 3 + j]; }
    }
  }
  const list = []; for (let k = 0; k < N * N; k++) if (own[k]) list.push(k); const L = Uint32Array.from(list);
  return { L, pos, nor, own, make() {
    const root = clone(gltf.scene), px = new Uint8Array(N * N * 4).fill(245), tex = new T.DataTexture(px, N, N); let mesh; for (let i = 3; i < px.length; i += 4) px[i] = 0;
    tex.colorSpace = T.SRGBColorSpace; tex.magFilter = T.LinearFilter; tex.minFilter = T.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.flipY = false; tex.needsUpdate = true;
    root.traverse(o => { if (o.isSkinnedMesh) mesh = o; }); mesh.material = skin(tex); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
    const bones = Object.fromEntries(mesh.skeleton.bones.map(b => [b.name, b])), rest = Object.fromEntries(mesh.skeleton.bones.map(b => [b.name, b.getWorldQuaternion(new T.Quaternion())])), hips0 = bones.hips.position.clone(), log = [];
    const body = { root, mesh, bones, tex, px, log,
      // d: { p: [x,y,z] on the resting body, n: [x,y,z], r: metres, c: [r,g,b] 0..255 }
      dab(d, keep = true) { if (keep) log.push(d); const [x, y, z] = d.p, [nx, ny, nz] = d.n, r2 = d.r * d.r, soft = Math.min(.007, d.r * .5), [cr, cg, cb] = d.c;   // soft: a 7 mm feathered edge, so strokes don't look like stairs
        for (let i = 0; i < L.length; i++) { const k = L[i], j = k * 3, a = pos[j] - x, b = pos[j + 1] - y, c = pos[j + 2] - z; const q2 = a * a + b * b + c * c; if (q2 > r2 || nor[j] * nx + nor[j + 1] * ny + nor[j + 2] * nz < -.1) continue; const o = k * 4, f = (d.r - Math.sqrt(q2)) / soft; if (f >= 1) { px[o] = cr; px[o + 1] = cg; px[o + 2] = cb; px[o + 3] = 255; } else { px[o] += Math.round((cr - px[o]) * f); px[o + 1] += Math.round((cg - px[o + 1]) * f); px[o + 2] += Math.round((cb - px[o + 2]) * f); px[o + 3] += Math.round((255 - px[o + 3]) * f); } } tex.needsUpdate = true; },
      clear() { log.length = 0; px.fill(245); for (let i = 3; i < px.length; i += 4) px[i] = 0; tex.needsUpdate = true; },
      undo(n = 1) { const keep = log.slice(0, Math.max(0, log.length - n)); this.clear(); keep.forEach(d => this.dab(d)); },
      at(uv) { const k = Math.min(N - 1, Math.floor(uv.y * N)) * N + Math.min(N - 1, Math.floor(uv.x * N)); return own[k] ? { p: [...pos.subarray(k * 3, k * 3 + 3)], n: [...nor.subarray(k * 3, k * 3 + 3)] } : null; },
      hit(ray) { mesh.boundingSphere = null; mesh.boundingBox = null; const h = ray.intersectObject(mesh, false)[0]; return h ? { ...this.at(h.uv), point: h.point } : null; },
      // turns are in the figure's own space. A bone left out of the pose follows the bone it hangs from
      // roll: the whole figure turned (lying on a side or the belly). lift: hips away from the wall or floor behind, metres
      pose(name, k = 1) { const p = POSES[name], turn = {}, D = Math.PI / 180, all = new T.Quaternion(); if (p.roll) all.setFromEuler(new T.Euler(p.roll[0] * D, p.roll[1] * D, p.roll[2] * D)); for (const b of mesh.skeleton.bones) { const e = p[b.name], up = b.parent?.name, tp = turn[up] || new T.Quaternion(), base = turn[up] || all; turn[b.name] = e ? all.clone().multiply(new T.Quaternion().setFromEuler(new T.Euler(e[0] * D, e[1] * D, e[2] * D))) : base; const to = tp.clone().multiply(shut[up] || still).multiply(rest[up] || still).invert().multiply(turn[b.name].clone().multiply(shut[b.name] || still).multiply(rest[b.name])); k >= 1 ? b.quaternion.copy(to) : b.quaternion.slerp(to, k); } bones.hips.position.y = T.MathUtils.lerp(bones.hips.position.y, hips0.y + (p.drop || 0), k); bones.hips.position.z = T.MathUtils.lerp(bones.hips.position.z, hips0.z + (p.lift || 0), k); } };
    body.pose('stand'); return body;
  } };
}
// the colour of the thing itself, before light. Painting the lit colour gets lit twice and comes out wrong
const cache = new WeakMap();
export function pick(hit) {
  const m = Array.isArray(hit.object.material) ? hit.object.material[hit.face.materialIndex] : hit.object.material, c = m.color.clone(), t = m.map;
  if (t?.image && hit.uv) { let d = cache.get(t.image); if (!d) { if (t.image.data) d = t.image; else { const a = document.createElement('canvas'), s = Math.min(1, 256 / t.image.width); a.width = t.image.width * s; a.height = t.image.height * s; const x = a.getContext('2d', { willReadFrequently: true }); x.drawImage(t.image, 0, 0, a.width, a.height); d = x.getImageData(0, 0, a.width, a.height); } cache.set(t.image, d); }
    const u = t.transformUv(hit.uv.clone()), i = (Math.min(d.height - 1, Math.floor(u.y * d.height)) * d.width + Math.min(d.width - 1, Math.floor(u.x * d.width))) * 4; c.multiply(new T.Color().setRGB(d.data[i] / 255, d.data[i + 1] / 255, d.data[i + 2] / 255, T.SRGBColorSpace)); }
  const s = c.getHex(T.SRGBColorSpace); return [s >> 16, s >> 8 & 255, s & 255];
}
// 13 bytes a dab
export function pack(ds) { const b = new ArrayBuffer(ds.length * 13), v = new DataView(b); ds.forEach((d, i) => { const o = i * 13; for (let j = 0; j < 3; j++) { v.setInt16(o + j * 2, q(d.p[j])); v.setInt8(o + 6 + j, Math.round(d.n[j] * 127)); v.setUint8(o + 10 + j, d.c[j]); } v.setUint8(o + 9, Math.min(255, Math.round(d.r * 1000))); }); return b; }
export function unpack(b) { const v = new DataView(b), out = []; for (let o = 0; o + 13 <= v.byteLength; o += 13) out.push({ p: [0, 2, 4].map(j => uq(v.getInt16(o + j))), n: [6, 7, 8].map(j => v.getInt8(o + j) / 127), r: v.getUint8(o + 9) / 1000, c: [10, 11, 12].map(j => v.getUint8(o + j)) }); return out; }
export const tidy = d => unpack(pack([d]))[0];             // paint with this yourself too, so your screen equals theirs
// a bot, or a test, paints itself: each patch of skin takes the colour that is behind it as seen from cam
export function blend(...a) { const out = []; for (const d of blendSteps(...a)) { a[0].dab(d); out.push(d); } return out; }
// the same, one dab at a time, so a phone can spread it over many frames. The caller dabs
export function* blendSteps(body, cam, solids, r = .022, colour = (p, h) => h && pick(h)) {
  const m = body.mesh, G = m.geometry, P = G.attributes.position, M = G.attributes.normal, I = G.index.array, ray = new T.Raycaster(), eye = cam.getWorldPosition(new T.Vector3()); body.root.updateMatrixWorld(true);
  const W = [], p = new T.Vector3(), mix = (A, i, j) => i.reduce((s, v, k) => s + A.array[v * 3 + j] * w[k], 0); let w; for (let i = 0; i < P.count; i++) W.push(m.localToWorld(m.getVertexPosition(i, new T.Vector3()))); const taken = new Set();
  for (let t = 0; t < I.length; t += 3) { const v = [I[t], I[t + 1], I[t + 2]], [A, B, C] = v.map(i => W[i]), n = Math.max(1, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / r));
    for (let a = 0; a < n; a++) for (let b = 0; b < n - a; b++) { w = [(a + 1 / 3) / n, (b + 1 / 3) / n]; w.push(1 - w[0] - w[1]); const at = [0, 1, 2].map(j => mix(P, v, j)), no = [0, 1, 2].map(j => mix(M, v, j)), key = at.map(x => Math.round(x / r * 1.25)) + (no[2] > 0 ? 'f' : 'b'); if (taken.has(key)) continue; taken.add(key);
      p.set(0, 0, 0).addScaledVector(A, w[0]).addScaledVector(B, w[1]).addScaledVector(C, w[2]); ray.set(eye, p.clone().sub(eye).normalize()); const c = colour(p, ray.intersectObjects(solids, true)[0]); if (c) yield tidy({ p: at, n: no, r, c }); } }
}
