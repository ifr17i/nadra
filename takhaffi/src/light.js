// ضوء الأجسام. اللاصق ياخذ ضوءه من نفس نقطة الجدار اللي وراه (خريطة الضوء)، فما له ظل ولا لمعة تفضحه.
import * as T from 'three';
const NONE = new T.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); NONE.needsUpdate = true;
export const KEY = new T.Vector3(-.45, .8, .4).normalize();
export function skin(map) {
  const m = new T.MeshBasicMaterial({ map }); m.u = { uLM: { value: NONE }, uA: { value: new T.Vector4() }, uB: { value: new T.Vector4() }, uR: { value: new T.Vector4(0, 0, 1, 1) }, uN: { value: new T.Vector3(0, 0, 1) }, uK: { value: 0 }, uI: { value: 1 }, uP: { value: new T.Vector3(1, 1, 1) }, uG: { value: 0 }, uL: { value: KEY }, uC: { value: new T.Vector3() } };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, m.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP,vWN;').replace('#include <project_vertex>', '#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=(vec4(transformedNormal,0.)*viewMatrix).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP,vWN;uniform sampler2D uLM;uniform vec4 uA,uB,uR;uniform vec3 uN,uP,uL,uC;uniform float uK,uI,uG;').replace('#include <opaque_fragment>', `{ vec3 N=normalize(vWN); vec4 w=vec4(vWP,1.); vec2 q=clamp(vec2(dot(uA,w),dot(uB,w)),uR.xy,uR.zw);
      vec3 lm=texture2D(uLM,q).rgb*uI; vec3 lw=vec3(.3,.6,.1); lm=mix(uC*.8,lm,smoothstep(.03,.1,dot(lm,lw)/max(dot(uC,lw),1e-4))); vec3 flat_=lm*mix(.86,1.,smoothstep(-.15,.8,dot(N,uN)));
      float d=dot(N,uL); vec3 live=uP*(.62+.22*N.y+.5*max(d,0.)+.10*pow(1.-abs(dot(N,normalize(cameraPosition-vWP))),3.));
      // الجزء اللي ما انصبغ يبان مجسّم، والمصبوغ يختفي بالجدار
      flat_=mix(min(flat_,vec3(1.05))*(.5+.14*N.y+.42*max(d,0.)),flat_,diffuseColor.a); outgoingLight=diffuseColor.rgb*mix(live,flat_,uK); outgoingLight=mix(outgoingLight,vec3(1.25),uG); }
      #include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'skin'; return m;
}
const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3(), g = new T.Vector3();
// يربط الجسم بخريطة ضوء الوجه اللي هو عليه: مكان بالعالم -> مكان بالخريطة
export function onFace(m, hit, world) {
  const G = hit.object.geometry, P = G.attributes.position, U = G.attributes.uv1, ch = hit.object.userData.ch?.[hit.face.materialIndex]; if (!U || !ch) return false; const { a: i, b: j, c: k } = hit.face; a.fromBufferAttribute(P, i); b.fromBufferAttribute(P, j); c.fromBufferAttribute(P, k); e1.subVectors(b, a); e2.subVectors(c, a);
  const d11 = e1.dot(e1), d12 = e1.dot(e2), d22 = e2.dot(e2), D = d11 * d22 - d12 * d12; if (Math.abs(D) < 1e-12) return false; const u = m.u, f = (get, out) => { const s = get(U, j) - get(U, i), t = get(U, k) - get(U, i), p = (s * d22 - t * d12) / D, q = (t * d11 - s * d12) / D; g.copy(e1).multiplyScalar(p).addScaledVector(e2, q); out.set(g.x, g.y, g.z, get(U, i) - g.dot(a)); };
  f((x, n) => x.getX(n), u.uA.value); f((x, n) => x.getY(n), u.uB.value); u.uR.value.set(...ch); u.uLM.value = world.lm; u.uI.value = world.top;
  // ضوء المكان حوله: ينحط بدل الأجزاء السودا المدفونة تحت برواز أو أثاث
  const L = []; for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) { g.copy(hit.point).addScaledVector(b.copy(e1).normalize(), x * .22).addScaledVector(c.copy(e2).addScaledVector(b, -e2.dot(b)).normalize(), y * .22); const A = u.uA.value, B = u.uB.value, R = u.uR.value; L.push(world.probe.at(Math.max(R.x, Math.min(R.z, A.x * g.x + A.y * g.y + A.z * g.z + A.w)), Math.max(R.y, Math.min(R.w, B.x * g.x + B.y * g.y + B.z * g.z + B.w)))); }
  L.sort((p, q) => q[1] - p[1]); u.uC.value.fromArray(L[6]); g.copy(hit.point).addScaledVector(m.u.uN.value, .4); world.probe(g, c); if (u.uC.value.y < c.y * .12) u.uC.value.copy(c).multiplyScalar(.45); return true;
}
// سطوع المكان تحت اللاعب الماشي، من خريطة الضوء المصغرة
export function prober(world) {
  const im = world.lm.image, n = 512, cv = document.createElement('canvas'); cv.width = cv.height = n; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, n, n); const d = x.getImageData(0, 0, n, n).data, ray = new T.Raycaster(), dn = new T.Vector3(0, -1, 0), lin = v => Math.pow(v / 255, 2.2);
  const f = (p, out) => { ray.set(a.set(p.x, p.y + .5, p.z), dn); ray.far = 4; const h = ray.intersectObjects(world.solids, true)[0]; if (!h?.uv1) return out.set(.8, .8, .8); const i = (Math.min(n - 1, h.uv1.y * n | 0) * n + Math.min(n - 1, h.uv1.x * n | 0)) * 4, r = lin(d[i]) * world.top, gg = lin(d[i + 1]) * world.top, bb = lin(d[i + 2]) * world.top; return out.set(.3 + r * .62, .3 + gg * .62, .3 + bb * .62).clampScalar(.3, 1.7); };
  f.at = (x, y) => { const i = (Math.min(n - 1, y * n | 0) * n + Math.min(n - 1, x * n | 0)) * 4; return [0, 1, 2].map(k => lin(d[i + k]) * world.top); };
  // وجهين فوق بعض بالضبط؟ الظاهر هو المضيء، والمدفون أسود
  f.best = hs => { let o = hs[0], m = -1; for (const h of hs) { if (h.distance > hs[0].distance + .03) break; if (!h.uv1 || h.object.userData.no) continue; const i = (Math.min(n - 1, h.uv1.y * n | 0) * n + Math.min(n - 1, h.uv1.x * n | 0)) * 4, l = d[i] + d[i + 1] + d[i + 2]; if (l > m * 1.6 + 8) { m = l; o = h; } } return o; }; return f;
}
let blobTex; export function blob() { if (!blobTex) { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), r = x.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.62)'); r.addColorStop(.5, 'rgba(0,0,0,.28)'); r.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = r; x.fillRect(0, 0, 64, 64); blobTex = new T.CanvasTexture(c); } const m = new T.Mesh(new T.PlaneGeometry(.75, .75).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.renderOrder = 1; return m; }
