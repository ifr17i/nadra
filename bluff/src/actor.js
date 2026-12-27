// Loads a sculpted character (.bin from tools/art) as one skinned mesh.
import * as T from 'three';
import { unzlibSync } from 'three/examples/jsm/libs/fflate.module.js';
const tex = async (u8, srgb) => { const b = await createImageBitmap(new Blob([u8], { type: 'image/webp' }), { colorSpaceConversion: 'none' }), t = new T.Texture(b); t.flipY = false; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t; };
// The normal map holds x in its upper half and y in its lower half, both grey (see tools/art/sdf.py). Tangents come with the
// vertices: worked out per pixel they change in blocks of two by two and show as little squares.
export function skinMat(o) {
  const m = new T.MeshStandardMaterial({ metalness: 0, ...o }); m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <normal_fragment_maps>', T.ShaderChunk.normal_fragment_maps.replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', 'vec3 mapN;mapN.xy=vec2(texture2D(normalMap,vNormalMapUv*vec2(1.,.5)).g,texture2D(normalMap,vNormalMapUv*vec2(1.,.5)+vec2(0.,.5)).g)*2.-1.;mapN.z=sqrt(max(0.,1.-dot(mapN.xy,mapN.xy)));')); }; return m;
}
export async function readActor(buf) {
  const n = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), o = h.off, b0 = 4 + n, nv = h.nv;
  const at = (C, i, k, st) => { const z = unzlibSync(new Uint8Array(buf, b0 + o[i * 2], o[i * 2 + 1])), r = new Uint8Array(z.length), m = z.length / st; for (let p = 0, s = 0; p < st; p++) for (let q = p, e = 0; e < m; e++, q += st) r[q] = z[s++]; return new C(r.buffer, 0, k); };
  const g = new T.BufferGeometry(), q = at(Int16Array, 0, nv * 4, 8), pos = new Float32Array(nv * 3);
  for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = q[i * 4 + k] * h.sc + h.mid[k];
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(at(Int8Array, 1, nv * 4, 4), 4, true)); g.setAttribute('uv', new T.BufferAttribute(at(Uint16Array, 2, nv * 2, 4), 2, true)); g.setAttribute('skinIndex', new T.BufferAttribute(at(Uint8Array, 3, nv * 4, 4), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(at(Uint8Array, 4, nv * 4, 4), 4, true)); g.setIndex(new T.BufferAttribute(at(Uint16Array, 5, h.nf * 3, 6), 1));
  const [map, nrm] = await Promise.all([tex(new Uint8Array(buf, b0 + o[12], o[13]), 1), tex(new Uint8Array(buf, b0 + o[14], o[15]))]);
  g.computeTangents(); wrist(g, h.bones); return { g, map, nrm, bones: h.bones };
}
// The wrist bends over five centimetres instead of at a line, or a strong turn pinches the skin there. What the hand
// hides inside the sleeve belongs to the forearm, so it cannot come out through a cuff or a wristband.
function wrist(g, bones) {
  const at = n => bones.findIndex(b => b[0] === n), J = n => new T.Vector3(...bones[at(n)].slice(2)), P = g.attributes.position, S = g.attributes.skinIndex, W = g.attributes.skinWeight, v = new T.Vector3();
  for (const q of ['L', 'R']) { const o = J('hand' + q), x = o.clone().sub(J('fore' + q)).normalize(), kf = at('fore' + q), kh = at('hand' + q); for (let i = 0; i < P.count; i++) { let w = 0; for (let j = 0; j < 4; j++) if ([kf, kh].includes(S.getComponent(i, j))) w += W.getComponent(i, j); if (w < .95) continue; const d = v.fromBufferAttribute(P, i).sub(o).dot(x); if (d > .028) continue; const u = Math.max(0, (d + .05) / .078), h = u * u * (3 - 2 * u); S.setXYZW(i, kf, kh, 0, 0); W.setXYZW(i, 1 - h, h, 0, 0); } }
}
export function makeActor(d, mat) {
  const B = {}, list = d.bones.map(([n, p, x, y, z]) => { const b = new T.Bone(); b.name = n; b.userData.rest = new T.Vector3(x, y, z); if (p >= 0) { const q = d.bones[p]; b.position.set(x - q[2], y - q[3], z - q[4]); } else b.position.set(x, y, z); b.userData.pos = b.position.clone(); return B[n] = b; });
  d.bones.forEach(([, p], i) => { if (p >= 0) list[p].add(list[i]); }); const m = new T.SkinnedMesh(d.g, mat || skinMat({ map: d.map, normalMap: d.nrm, roughness: .78 }));
  m.add(list[0]); m.updateMatrixWorld(true); m.bind(new T.Skeleton(list)); m.frustumCulled = false; return { m, B, list };
}
