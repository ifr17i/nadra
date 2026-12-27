// Loads a sculpted character (.bin from tools/art) as one skinned mesh.
import * as T from 'three';
import { unzlibSync } from 'three/examples/jsm/libs/fflate.module.js';
const tex = async (u8, srgb) => { const b = await createImageBitmap(new Blob([u8], { type: 'image/webp' }), { colorSpaceConversion: 'none' }), t = new T.Texture(b); t.flipY = false; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; else t.format = T.RedFormat; t.needsUpdate = true; return t; };
// The normal map holds x in its upper half and y in its lower half, both grey (see tools/art/sdf.py). Tangents come with the
// vertices: worked out per pixel they change in blocks of two by two and show as little squares.
// Short coat seen from close by: a small tile of rough grain laid over the baked skin. Red and green tilt the surface, blue darkens
// the hollows. The baked maps cannot hold anything this fine.
let coat; const grain = () => {
  if (coat) return coat; const n = 256, h = new Float32Array(n * n), d = new Uint8Array(n * n * 4); let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (const [c, amp] of [[20, .45], [40, 1], [80, .7]]) { const g = Float32Array.from({ length: c * c }, rnd), f = x => x * x * (3 - 2 * x); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * c, v = y / n * c, i = u | 0, j = v | 0, a = f(u - i), b = f(v - j), q = (k, l) => g[(l % c) * c + k % c]; h[y * n + x] += amp * ((q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b); } }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const at = (i, j) => h[((j + n) % n) * n + (i + n) % n], k = (y * n + x) * 4; d[k] = clip(128 - (at(x + 1, y) - at(x - 1, y)) * 210); d[k + 1] = clip(128 - (at(x, y + 1) - at(x, y - 1)) * 210); d[k + 2] = clip(at(x, y) / 2.15 * 255); d[k + 3] = 255; }
  coat = new T.DataTexture(d, n, n); coat.wrapS = coat.wrapT = T.RepeatWrapping; coat.magFilter = T.LinearFilter; coat.minFilter = T.LinearMipmapLinearFilter; coat.generateMipmaps = true; coat.anisotropy = 4; coat.needsUpdate = true; return coat;
}, clip = v => Math.max(0, Math.min(255, v));
export function skinMat(o) {
  const m = new T.MeshStandardMaterial({ metalness: 0, ...o }); m.onBeforeCompile = q => { q.uniforms.coat = { value: grain() }; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 made;varying vec3 vMd;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMd=made.xyz;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D coat;varying vec3 vMd;').replace('#include <map_fragment>', '#include <map_fragment>\nvec3 ct=texture2D(coat,vMapUv*22.).rgb-.5;ct*=1.-max(vMd.z*.72,max(vMd.x,vMd.y)*.9);diffuseColor.rgb*=1.+ct.b*.75;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.33,vMd.x);').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor=vMd.y*.75;').replace('#include <normal_fragment_maps>', T.ShaderChunk.normal_fragment_maps.replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', 'vec3 mapN;mapN.xy=vec2(texture2D(normalMap,vNormalMapUv*vec2(1.,.5)).r,texture2D(normalMap,vNormalMapUv*vec2(1.,.5)+vec2(0.,.5)).r)*2.-1.;mapN.xy+=ct.xy*.68;mapN.z=sqrt(max(0.,1.-dot(mapN.xy,mapN.xy)));')); }; return m;
}
export async function readActor(buf) {
  const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), o = h.off, b0 = 4 + n, nv = h.nv;
  const at = (C, i, k, st) => { const z = unzlibSync(new Uint8Array(buf, b0 + o[i * 2], o[i * 2 + 1])), r = new Uint8Array(z.length), m = z.length / st; for (let p = 0, s = 0; p < st; p++) for (let q = p, e = 0; e < m; e++, q += st) r[q] = z[s++]; return new C(r.buffer, 0, k); };
  const g = new T.BufferGeometry(), q = at(Int16Array, 0, nv * 4, 8), pos = new Float32Array(nv * 3);
  for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = q[i * 4 + k] * h.sc + h.mid[k];
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(at(Int8Array, 1, nv * 4, 4), 4, true)); g.setAttribute('uv', new T.BufferAttribute(at(Uint16Array, 2, nv * 2, 4), 2, true)); g.setAttribute('skinIndex', new T.BufferAttribute(at(Uint8Array, 3, nv * 4, 4), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(at(Uint8Array, 4, nv * 4, 4), 4, true)); g.setAttribute('made', new T.BufferAttribute(at(Uint8Array, 8, nv * 4, 4), 4, true)); g.setIndex(new T.BufferAttribute(at(Uint16Array, 5, h.nf * 3, 6), 1));
  const [map, nrm] = await Promise.all([tex(new Uint8Array(buf, b0 + o[12], o[13]), 1), tex(new Uint8Array(buf, b0 + o[14], o[15]))]);
  g.computeTangents(); wrist(g, h.bones); return { g, map, nrm, bones: h.bones };
}
// The wrist bends over five centimetres instead of at a line, or a strong turn pinches the skin there. What the hand
// hides inside the sleeve belongs to the forearm, so it cannot come out through a cuff or a wristband.
function wrist(g, bones) {
  const at = n => bones.findIndex(b => b[0] === n), J = n => new T.Vector3(...bones[at(n)].slice(2)), P = g.attributes.position, S = g.attributes.skinIndex, W = g.attributes.skinWeight, v = new T.Vector3();
  for (const q of ['L', 'R']) { const o = J('hand' + q), x = o.clone().sub(J('fore' + q)).normalize(), kf = at('fore' + q), kh = at('hand' + q); for (let i = 0; i < P.count; i++) { let w = 0; for (let j = 0; j < 4; j++) if ([kf, kh].includes(S.getComponent(i, j))) w += W.getComponent(i, j); if (w < .95) continue; const d = v.fromBufferAttribute(P, i).sub(o).dot(x); if (d > .028) continue; const u = Math.max(0, (d + .05) / .078), h = u * u * (3 - 2 * u); S.setXYZW(i, kf, kh, 0, 0); W.setXYZW(i, 1 - h, h, 0, 0); } }
}
// The shadow is drawn from a far lighter copy of the same mesh: points close together on the same bone become one. The copy sits
// behind the full list of triangles, and only the shadow pass reads it.
export function lighten(g, names) {
  if (g.userData.lite) return g; const P = g.attributes.position, S = g.attributes.skinIndex, W = g.attributes.skinWeight, ix = g.index.array, N = ix.length, cell = new Map(), rep = new Uint16Array(P.count), out = [], seen = new Set(), hd = names.map(b => /^(hand|f\d|t[abc])/.test(b[0]));
  for (let i = 0; i < P.count; i++) { let b = 0; for (let j = 1; j < 4; j++) if (W.getComponent(i, j) > W.getComponent(i, b)) b = j; const x = P.getX(i), c = hd[S.getComponent(i, b)] ? .011 : .026, k = [S.getComponent(i, b), Math.round(x / c), Math.round(P.getY(i) / c), Math.round(P.getZ(i) / c)].join(); if (!cell.has(k)) cell.set(k, i); rep[i] = cell.get(k); }
  for (let i = 0; i < N; i += 3) { const a = rep[ix[i]], b = rep[ix[i + 1]], c = rep[ix[i + 2]]; if (a === b || b === c || a === c) continue; const m = Math.min(a, b, c), k = m === a ? a + ',' + b + ',' + c : m === b ? b + ',' + c + ',' + a : c + ',' + a + ',' + b; if (!seen.has(k)) { seen.add(k); out.push(a, b, c); } }
  const all = new Uint16Array(N + out.length); all.set(ix); all.set(out, N); g.setIndex(new T.BufferAttribute(all, 1)); g.setDrawRange(0, N); g.userData.lite = [N, out.length]; return g;
}
export function makeActor(d, mat) {
  lighten(d.g, d.bones);
  const B = {}, list = d.bones.map(([n, p, x, y, z]) => { const b = new T.Bone(); b.name = n; b.userData.rest = new T.Vector3(x, y, z); if (p >= 0) { const q = d.bones[p]; b.position.set(x - q[2], y - q[3], z - q[4]); } else b.position.set(x, y, z); b.userData.pos = b.position.clone(); return B[n] = b; });
  d.bones.forEach(([, p], i) => { if (p >= 0) list[p].add(list[i]); }); const m = new T.SkinnedMesh(d.g, mat || skinMat({ map: d.map, normalMap: d.nrm, roughness: .78 }));
  m.add(list[0]); m.updateMatrixWorld(true); m.bind(new T.Skeleton(list)); m.frustumCulled = false; const [n, k] = d.g.userData.lite; m.onBeforeShadow = () => d.g.setDrawRange(n, k); m.onAfterShadow = () => d.g.setDrawRange(0, n); return { m, B, list };
}
