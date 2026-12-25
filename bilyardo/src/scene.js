// الطاولة والمكان والكور والعصا والكاميرا
import * as T from 'three';
import { R, L, W, table, STRIDE, FPS } from './physics.js';
import { people } from './men.js';
import { U, clothMat, ballMat, woodMat, Post, envFrom } from './shade.js';
const FLOOR = -0.8, B = 0.05, V = (x, y, z) => new T.Vector3(x, y, z);
export const CLOTH = { green: 0x0b6b38, blue: 0x0a4fc0, wine: 0x8c1129, camel: 0xa8763a };
const BALL = [0xf7f1e0, 0xf2ad00, 0x0b3fae, 0xd31712, 0x4d1b8c, 0xf25a00, 0x006b38, 0x7a0a18, 0x0a0a0c];
const AR = '٠١٢٣٤٥٦٧٨٩', ar = n => String(n).replace(/\d/g, d => AR[d]);
const hex = c => '#' + c.toString(16).padStart(6, '0');
const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tex = (c, rx = 0, ry = rx) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } return t; };

function ballTex(id) {
  return tex(canvas(1024, 512, (g, w, h) => { g.scale(2, 2); w /= 2; h /= 2;
    const col = hex(BALL[id > 8 ? id - 8 : id]); g.fillStyle = id > 8 || !id ? hex(BALL[0]) : col; g.fillRect(0, 0, w, h);
    if (id > 8) { g.fillStyle = col; g.fillRect(0, 66, w, 124); }
    if (!id) { g.fillStyle = '#c9302c'; for (const [x, y] of [[128, 128], [384, 128], [0, 128], [512, 128], [256, 128]]) { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); } return; }
    for (const x of [128, 384]) { g.fillStyle = '#f8f3e6'; g.beginPath(); g.arc(x, 128, 44, 0, 7); g.fill(); g.fillStyle = '#17171b'; g.font = `700 ${id > 9 ? 52 : 64}px Marhey, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ar(id), x, 132); }
  }));
}

const P2 = Math.PI, LAMP = { yard: { p: [[-0.72, 1.16, 0], [0, 1.16, 0], [0.72, 1.16, 0]], c: [1, 0.87, 0.7], wb: [0.8, 0.98, 1.25], k: 1.02, soft: 7, am: [0.05, 0.036, 0.024], ex: 1.12, e: 1.25 }, hall: { p: [[-0.75, 1.24, 0], [0, 1.24, 0], [0.75, 1.24, 0]], c: [0.92, 0.96, 1], wb: [1.05, 1, 0.92], k: 0.95, soft: 4.5, am: [0.03, 0.045, 0.08], ex: 1.1, e: 1.25 } };
const pic = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
const sTex = (img, o = {}) => { const t = new T.Texture(img); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return Object.assign(t, o); };

// لون كل كورة بالانعكاس. w: -1 البيضا، 0 سادة، 1 مخططة
const BC = Array.from({ length: 16 }, (_, i) => { const c = new T.Color(BALL[i > 8 ? i - 8 : i]); return new T.Vector4(c.r, c.g, c.b, i ? +(i > 8) : -1); });

export function make(cv) {
  const gl = new T.WebGLRenderer({ canvas: cv, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); gl.toneMapping = T.NoToneMapping; gl.outputColorSpace = T.LinearSRGBColorSpace;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(46, 1, 0.03, 14), post = new Post(gl); let dpr = Math.min(1.5, devicePixelRatio || 1), W0 = 0, H0 = 0; scene.background = new T.Color(0x050302);
  let tbl = null, place = null, env = null, felt = clothMat(), look = LAMP.yard, foc = [2.6, 1.8]; const balls = new Map(), IM = {}, MT = {};
  const phys = (o, col = 0xffffff) => { const m = new T.MeshPhysicalMaterial({ color: col, ...o }); m.envMap = env; return m; };
  const dispose = o => { scene.remove(o); o.traverse(m => m.geometry?.dispose()); };
  const img = async n => IM[n] ||= await pic('img/' + n + '.webp');

  // ---------- الطاولة ----------
  function buildTable(cfg) {
    if (tbl) dispose(tbl); tbl = new T.Group(); const t = table(cfg.pocket), hall = cfg.place === 'hall', put = m => { tbl.add(m); return m; };
    api.pk = t.pockets; U.uCl.value.set(CLOTH[cfg.cloth] || CLOTH.green); t.pockets.forEach((p, i) => U.uPk.value[i].set(p.x, p.z, p.r));
    const bed = new T.Shape(), bx = L + 0.11, bz = W + 0.125; bed.moveTo(-bx, -bz); bed.lineTo(bx, -bz); bed.lineTo(bx, bz); bed.lineTo(-bx, bz); bed.closePath();
    for (const p of t.pockets) { const h = new T.Path(); h.absarc(p.x, p.z, p.r, 0, P2 * 2); bed.holes.push(h); }
    const bg = new T.ShapeGeometry(bed, 48); bg.rotateX(-P2 / 2); put(new T.Mesh(bg, felt));
    const ln = o => new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: o, depthWrite: false }), hl = put(new T.Mesh(new T.PlaneGeometry(0.0028, W * 2 - 0.004), ln(0.16))); hl.rotation.x = -P2 / 2; hl.position.set(-L / 2, 0.0006, 0); const ds = put(new T.Mesh(new T.CircleGeometry(0.0075, 24), ln(0.4))); ds.rotation.x = -P2 / 2; ds.position.set(L / 2, 0.0006, 0);
    // المطاط: مقطعه مدوّر عند الحافة
    const pos = []; let core = V(0, 0, 0); const push = (...v) => { for (let i = 0; i < v.length; i += 3) { let [a, b, c] = v.slice(i, i + 3); const n = V(...b).sub(V(...a)).cross(V(...c).sub(V(...a))), m = V(...a).add(V(...b)).add(V(...c)).divideScalar(3).sub(core); if (n.dot(m) < 0) [b, c] = [c, b]; pos.push(...a, ...b, ...c); } }, prof = [[0.017, 0], [0.004, 0.024], [0.0008, 0.029], [0, 0.0325], [0.0012, 0.036], [0.0045, 0.0385], [0.011, 0.0402]], pn = prof.length - 1;
    for (const c of t.cush) { const onZ = Math.abs(Math.abs(c[1][1]) - W) < 1e-6 && Math.abs(Math.abs(c[2][1]) - W) < 1e-6, s = onZ ? Math.sign(c[1][1]) : Math.sign(c[1][0]), mx = (c[1][0] + c[2][0]) / 2, mz = (c[1][1] + c[2][1]) / 2;
      const at = (p, k) => onZ ? [p[0], prof[k][1], p[1] + s * prof[k][0]] : [p[0] + s * prof[k][0], prof[k][1], p[1]], back = p => onZ ? [p[0], 0.0435, s * (W + B + 0.004)] : [s * (L + B + 0.004), 0.0435, p[1]];
      for (let i = 0; i < 3; i++) { core = i === 1 ? (onZ ? V(mx, 0.012, mz + s * 0.03) : V(mx + s * 0.03, 0.012, mz)) : V(...(onZ ? [c[1 + (i > 0)][0] * 0.6 + mx * 0.4, 0.012, s * (W + 0.045)] : [s * (L + 0.045), 0.012, c[1 + (i > 0)][1] * 0.6 + mz * 0.4])); for (let k = 0; k < pn; k++) push(at(c[i], k), at(c[i + 1], k), at(c[i + 1], k + 1), at(c[i], k), at(c[i + 1], k + 1), at(c[i], k + 1)); push(at(c[i], pn), at(c[i + 1], pn), back(c[i + 1]), at(c[i], pn), back(c[i + 1]), back(c[i])); } }
    const cg = new T.BufferGeometry(); cg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); cg.computeVertexNormals(); { // نعّم الناتئ
      const n = cg.attributes.normal, mp = new Map(), key = i => [0, 1, 2].map(k => Math.round(pos[i * 3 + k] * 5e4)).join(); for (let i = 0; i < n.count; i++) { const k = key(i); (mp.get(k) || mp.set(k, []).get(k)).push(i); } const a = n.array.slice(); for (const l of mp.values()) for (const i of l) { let x = 0, y = 0, z = 0; for (const j of l) if (a[i * 3] * a[j * 3] + a[i * 3 + 1] * a[j * 3 + 1] + a[i * 3 + 2] * a[j * 3 + 2] > 0.55) { x += a[j * 3]; y += a[j * 3 + 1]; z += a[j * 3 + 2]; } const d = Math.hypot(x, y, z) || 1; n.setXYZ(i, x / d, y / d, z / d); } }
    put(new T.Mesh(cg, felt));
    // الخشب
    const A = L + B, C = W + B, ex = L + 0.172, ez = W + 0.172, r0 = 0.1, sh = new T.Shape(); sh.moveTo(-ex + r0, -ez); sh.lineTo(ex - r0, -ez); sh.absarc(ex - r0, -ez + r0, r0, -P2 / 2, 0); sh.lineTo(ex, ez - r0); sh.absarc(ex - r0, ez - r0, r0, 0, P2 / 2); sh.lineTo(-ex + r0, ez); sh.absarc(-ex + r0, ez - r0, r0, P2 / 2, P2); sh.lineTo(-ex, -ez + r0); sh.absarc(-ex + r0, -ez + r0, r0, P2, 1.5 * P2);
    const cp = t.pockets[5], sp = t.pockets[3], rc = cp.r + 0.003, rs = sp.r + 0.003, yc = cp.z - Math.sqrt(rc * rc - (A - cp.x) ** 2), xc = cp.x - Math.sqrt(rc * rc - (C - cp.z) ** 2), a0 = Math.atan2(yc - cp.z, A - cp.x), a1 = Math.atan2(C - cp.z, xc - cp.x), hs = Math.sqrt(rs * rs - (C - sp.z) ** 2), s0 = Math.atan2(C - sp.z, hs), P = P2;
    const h = new T.Path(); h.moveTo(A, -yc); h.lineTo(A, yc); h.absarc(cp.x, cp.z, rc, a0, a1); h.absarc(0, sp.z, rs, s0, P - s0); h.absarc(-cp.x, cp.z, rc, P - a1, P - a0); h.absarc(-cp.x, -cp.z, rc, P + a0, P + a1); h.absarc(0, -sp.z, rs, P + s0, 2 * P - s0); h.absarc(cp.x, -cp.z, rc, 2 * P - a1, 2 * P - a0); h.closePath(); sh.holes.push(h);
    const wood = hall ? MT.lac ||= woodMat(null, { color: 0x10131a, roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.1, envMapIntensity: 0.6 }) : MT.wood;
    const rg = new T.ExtrudeGeometry(sh, { depth: 0.186, bevelEnabled: true, bevelThickness: 0.011, bevelSize: 0.01, bevelOffset: -0.01, bevelSegments: 5, curveSegments: 24 }); rg.rotateX(-P / 2); rg.translate(0, -0.15, 0); const rm = put(new T.Mesh(rg, wood));
    const slab = (w, hh, d, x, y, z) => { const m = put(new T.Mesh(new T.BoxGeometry(w, hh, d), wood)); m.position.set(x, y, z); return m; }; slab(ex * 2 - 0.14, 0.1, ez * 2 - 0.14, 0, -0.2, 0); for (const x of [-1, 1]) for (const z of [-1, 1]) { const leg = put(new T.Mesh(new T.LatheGeometry([[0.055, -0.8], [0.062, -0.76], [0.045, -0.73], [0.05, -0.6], [0.072, -0.42], [0.07, -0.34], [0.052, -0.31], [0.08, -0.28], [0.085, -0.24]].map(p => new T.Vector2(...p)), 24), wood)); leg.position.set(x * (L - 0.12), 0, z * (W - 0.05)); }
    // الجيوب: حافة جلد مدورة، وداخلها أسود
    const dark = new T.MeshBasicMaterial({ color: 0x020202, side: T.DoubleSide }), rim = phys(hall ? { roughness: 0.22, metalness: 1 } : { roughness: 0.48, clearcoat: 0.35, clearcoatRoughness: 0.4, map: MT.leather, bumpMap: MT.leather, bumpScale: 1.6 }, hall ? 0x9aa6b8 : 0x6a3c1c), brass = phys({ roughness: 0.2, metalness: 1 }, hall ? 0xc8d4e6 : 0xd9a441);
    for (const p of t.pockets) { const c = put(new T.Mesh(new T.CylinderGeometry(p.r + 0.0015, p.r * 0.85, 0.2, 36, 1, true), dark)); c.position.set(p.x, -0.1005, p.z); const f = put(new T.Mesh(new T.CircleGeometry(p.r, 24), dark)); f.rotation.x = -P / 2; f.position.set(p.x, -0.14, p.z);
      const mid = p.x ? Math.atan2(p.z, p.x) * 0 + Math.atan2(Math.sign(p.z), Math.sign(p.x)) : Math.sign(p.z) * P / 2, half = p.x ? (a1 - a0) / 2 + 0.02 : P / 2 - s0 + 0.04, tg = new T.TorusGeometry(p.r + 0.0125, 0.0135, 14, 44, half * 2); tg.scale(1, 1, 0.95); const k = put(new T.Mesh(tg, rim)); k.rotation.set(P / 2, 0, 0); k.position.set(p.x, 0.0435, p.z); tg.rotateZ(mid - half);
      for (const e of [-1, 1]) { const q = mid + e * half * 0.985, b = put(new T.Mesh(new T.SphereGeometry(0.0145, 20, 14), brass)); b.scale.set(1, 0.95, 1); b.position.set(p.x + Math.cos(q) * (p.r + 0.0125), 0.0435, p.z + Math.sin(q) * (p.r + 0.0125)); } }
    // علامات صدف على الخشب
    const dg = new T.CircleGeometry(0.0068, 4); dg.scale(0.72, 1, 1); const dm = new T.InstancedMesh(dg, phys({ roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }, 0xf3ead6), 18), mt = new T.Matrix4(), q = new T.Quaternion().setFromEuler(new T.Euler(-P / 2, 0, 0)), q2 = new T.Quaternion().setFromEuler(new T.Euler(-P / 2, 0, P / 2)); let i = 0; const yT = 0.0474;
    for (const z of [-1, 1]) for (const x of [-0.75, -0.5, -0.25, 0.25, 0.5, 0.75]) dm.setMatrixAt(i++, mt.compose(V(x * L, yT, z * (W + 0.112)), q, V(1, 1, 1))); for (const x of [-1, 1]) for (const z of [-0.5, 0, 0.5]) dm.setMatrixAt(i++, mt.compose(V(x * (L + 0.112), yT, z * W), q2, V(1, 1, 1))); put(dm);
    if (hall) { const led = new T.MeshBasicMaterial({ color: new T.Color(0.35, 0.72, 1.5).multiplyScalar(2.4) }), bar = (w, hh, d, x, y, z) => { const m = put(new T.Mesh(new T.BoxGeometry(w, hh, d), led)); m.position.set(x, y, z); }, f = L - t.s - 0.13; for (const z of [-1, 1]) for (const x of [-1, 1]) bar(f, 0.003, 0.004, x * (t.s + 0.04 + f / 2), 0.0465, z * (W + 0.066)); for (const x of [-1, 1]) bar(0.004, 0.003, W * 2 - 0.22, x * (L + 0.066), 0.0465, 0); }
    scene.add(tbl);
  }

  // ---------- المكان ----------
  const geo = async (n, kind) => { const u = `img/${kind}-${n}.bin`, z = 'DecompressionStream' in window, q = await fetch(z ? u + '.gz' : u); if (!q.ok) throw 0; const b = await (z ? new Response(q.body.pipeThrough(new DecompressionStream('gzip'))) : q).arrayBuffer(), [p, i] = new Uint32Array(b, 0, 2), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Int16Array(b, 8, p * 3), 3, true)); const o = 8 + p * 6; if (n === 'glow') g.setAttribute('color', new T.BufferAttribute(new Uint16Array(b, o, p * 3), 3, true)); else g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(b, o, p * 2), 2, true)); g.setIndex(new T.BufferAttribute(new Uint32Array(b, Math.ceil((o + p * (n === 'glow' ? 6 : 4)) / 4) * 4, i), 1)); g.boundingSphere = new T.Sphere(V(0, 0, 0), 1.4); return g; };
  // من فوق السقف نخفي اللمبات عشان ما تغطي الطاولة
  const CUT = { value: 0 }, lampCut = s => { s.uniforms.uCut = CUT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCw;').replace('#include <project_vertex>', '#include <project_vertex>\nvCw=(modelMatrix*vec4(transformed,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCw;uniform float uCut;').replace('#include <map_fragment>', 'if(uCut>.5&&vCw.y>.8&&abs(vCw.x)<1.6&&abs(vCw.z)<.75)discard;\n#include <map_fragment>'); };
  async function buildPlace(kind) {
    const [pan, fl, wl, gf, gw, gg] = await Promise.all([pic(`img/${kind}-pano.webp`), pic(`img/${kind}-floor.webp`), pic(`img/${kind}-walls.webp`), geo('floor', kind), geo('walls', kind), geo('glow', kind)]); if (api.pl !== kind) return;
    if (place) { place.traverse(m => { m.geometry?.dispose(); m.material?.map?.dispose(); m.material?.dispose(); }); scene.remove(place); } place = new T.Group(); place.scale.setScalar(4.5); look = LAMP[kind]; api.pan = pan;
    for (const [g, i] of [[gf, fl], [gw, wl]]) { const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: sTex(i, { anisotropy: 4 }), color: new T.Color(2, 2, 2).multiplyScalar(kind === 'yard' ? 1.9 : 2.1), side: T.DoubleSide })); m.material.onBeforeCompile = lampCut; m.frustumCulled = false; place.add(m); }
    const gm = new T.Mesh(gg, new T.MeshBasicMaterial({ vertexColors: true, color: new T.Color(13, 13, 13) })); gm.material.onBeforeCompile = lampCut; gm.frustumCulled = false; place.add(gm);
    if (kind === 'hall') { const sg = canvas(1024, 384, (c, w, h) => { c.font = '700 230px Marhey, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl'; c.lineJoin = 'round'; c.fillStyle = '#000'; c.fillRect(0, 0, w, h); for (const [b, s, l] of [[50, '#123c7a', 16], [18, '#4a90ff', 11], [0, '#f2f8ff', 6]]) { c.shadowBlur = b; c.shadowColor = '#2f7dff'; c.strokeStyle = s; c.lineWidth = l; c.strokeText('بلياردو', w / 2, h / 2); } }), m = new T.MeshBasicMaterial({ map: tex(sg), blending: T.AdditiveBlending, transparent: true, depthWrite: false, color: new T.Color(1.7, 2, 2.6) }); for (const s of [-1, 1]) { const k = new T.Mesh(new T.PlaneGeometry(2.1, 0.79), m); k.scale.setScalar(1 / 4.5); k.position.set(s * 3.5 / 4.5, 0.6 / 4.5, 0); k.rotation.y = -s * P2 / 2; place.add(k); } }
    scene.add(place);
  }
  const lamps = [0, 1, 2].map(() => { const l = new T.PointLight(0xffffff, 1, 0, 2); scene.add(l); return l; });
  const light = cfg => { look = LAMP[cfg.place] || LAMP.yard; look.p.forEach((p, i) => U.uLp.value[i].set(...p)); U.uLc.value.setRGB(...look.c).multiplyScalar(look.k); U.uAm.value.setRGB(...look.am); U.uSoft.value = look.soft; lamps.forEach((l, i) => { l.position.set(...look.p[i]); l.color.setRGB(...look.c); l.intensity = look.k * 2.9; }); const o = env; env = envFrom(gl, api.pan, new T.Color(CLOTH[cfg.cloth] || CLOTH.green), look.wb); scene.environment = env.texture; scene.environmentIntensity = look.e; o?.dispose(); env = env; };

  // ---------- الكور والعصا وخط التصويب ----------
  const sg = new T.SphereGeometry(R, 56, 40), geoBall = id => { let m = balls.get(id); if (!m) { m = new T.Mesh(sg, ballMat(ballTex(id))); m.userData.id = id; scene.add(m); balls.set(id, m); } return m; };
  for (let i = 0; i < 16; i++) geoBall(i).visible = false;
  // المضرب: رأس وطوق عاجي وساق قيقب، ومقبض خشب غامق مطعّم بمثلثات
  const cue = new T.Group(), buildCue = () => { const add = (pts, m) => { const g = new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, -y)).reverse(), 32), k = new T.Mesh(g, m); cue.add(k); };
    const but = tex(canvas(1024, 2048, (g, w, h) => { g.drawImage(IM.wood, 0, 0, 2048, 512, 0, 0, w, h); g.save(); g.translate(w / 2, h / 2); g.rotate(P2 / 2); g.filter = 'none'; g.drawImage(IM.wood, -h / 2, -w / 2, h, w); g.restore(); g.fillStyle = 'rgba(26,6,2,.35)'; g.fillRect(0, 0, w, h);
      const pt = (x, y0, y1, hw, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - hw, y0); g.lineTo(x + hw, y0); g.lineTo(x, y1); g.fill(); }; for (let i = 0; i < 4; i++) { const x = (i + 0.5) * w / 4; pt(x, 0, 820, 118, '#efe2c4'); pt(x, 0, 770, 106, '#0f0b0a'); pt(x, 0, 560, 74, '#a3231c'); pt(x, 0, 500, 62, '#0f0b0a'); }
      g.fillStyle = '#0c0a0a'; g.fillRect(0, 960, w, 560); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '235,225,205' : '60,50,48'},${Math.random() * 0.5})`; g.fillRect(Math.random() * w, 960 + Math.random() * 560, 5, 2); } g.fillStyle = '#efe2c4'; for (const y of [940, 952, 1520, 1532]) g.fillRect(0, y, w, 6);
      for (let i = 0; i < 8; i++) { const x = (i + 0.5) * w / 8; g.fillStyle = '#efe2c4'; g.beginPath(); g.moveTo(x - 52, 1860); g.lineTo(x + 52, 1860); g.lineTo(x, 1660); g.fill(); g.fillStyle = '#a3231c'; g.beginPath(); g.moveTo(x - 32, 1850); g.lineTo(x + 32, 1850); g.lineTo(x, 1722); g.fill(); } g.fillStyle = '#efe2c4'; g.fillRect(0, 1870, w, 8); g.fillStyle = '#0c0a0a'; g.fillRect(0, 1930, w, 118); })), mp = sTex(IM.maple, { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping, rotation: P2 / 2 }); mp.repeat.set(1.4, 0.45); but.anisotropy = 8;
    add([[0, -0.0022], [0.003, -0.002], [0.0052, -0.0008], [0.0062, 0.001], [0.0063, 0.008]], phys({ roughness: 1 }, 0x2f7fc4)); add([[0.0063, 0.008], [0.0064, 0.011]], phys({ roughness: 0.8 }, 0x4a2a18)); add([[0.0064, 0.011], [0.0065, 0.034]], phys({ roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.1 }, 0xf4ecd8)); add([[0.0065, 0.034], [0.0068, 0.3], [0.0085, 0.6], [0.0104, 0.78]], phys({ map: mp, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.12 })); add([[0.0104, 0.78], [0.0109, 0.782], [0.0109, 0.8], [0.0106, 0.802]], phys({ roughness: 0.18, metalness: 1 }, 0xdcae52)); add([[0.0106, 0.802], [0.0125, 1.1], [0.0147, 1.42], [0.0147, 1.43]], phys({ map: but, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.05 })); add([[0.0147, 1.43], [0.0142, 1.45], [0.01, 1.458], [0, 1.459]], phys({ roughness: 0.9 }, 0x111111)); }; scene.add(cue); cue.visible = false;
  const lm = (o, c = 0xffffff) => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false }), strip = o => { const m = new T.Mesh(new T.PlaneGeometry(1, 0.0042).translate(0.5, 0, 0).rotateX(-Math.PI / 2), lm(o)); m.renderOrder = 2; scene.add(m); return m; }, ring = new T.Mesh(new T.RingGeometry(R * 0.9, R, 36).rotateX(-Math.PI / 2), lm(0.85)); scene.add(ring);
  const l1 = strip(0.75), l2 = strip(0.9), l3 = strip(0.62), halo = new T.Mesh(new T.RingGeometry(R * 1.45, R * 1.7, 40).rotateX(-Math.PI / 2), lm(0.9, 0x8fd0ff)); scene.add(halo);
  const seg = (m, x, z, a, d) => { m.visible = d > 0.002; m.position.set(x, 0.0025, z); m.rotation.y = -a; m.scale.x = Math.max(d, 1e-4); };
  const trails = new T.Group(); scene.add(trails);
  const marks = new T.Group(); for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.RingGeometry(0.86, 1.08, 44).rotateX(-Math.PI / 2), lm(0.6)); m.renderOrder = 3; marks.add(m); } marks.visible = false; scene.add(marks); const dot = new T.Mesh(new T.CircleGeometry(1, 32).rotateX(-Math.PI / 2), lm(0.55, 0x2aa4ff)); dot.renderOrder = 3; marks.add(dot);

  // الخامات المشتركة: تتحمل مرة وحدة
  const base = async () => { try { const [wd, , ft, lt] = await Promise.all([img('wood'), img('maple'), img('felt'), img('leather'), document.fonts.load('700 60px Marhey', '٨ب').catch(() => {})]), rep = { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping }; MT.woodT = sTex(wd, rep); MT.wood = woodMat(MT.woodT); MT.leather = sTex(lt, rep); MT.leather.repeat.set(9, 1); U.uFelt.value = sTex(ft, { ...rep, colorSpace: T.NoColorSpace, anisotropy: 16 }); for (const [id, m] of balls) { m.material.map.dispose(); m.material.map = ballTex(id); } buildCue(); } catch (e) { api.base = null; throw e; } };
  const api = {
    gl, scene, cam, balls,
    async setup(cfg) { const k = cfg.place + cfg.cloth + cfg.pocket; if (api.k === k) return true; api.k = k;
      try { await (api.base ||= base()); if (api.pl !== cfg.place) { api.pl = cfg.place; api.room = buildPlace(cfg.place); } await api.room; } catch (e) { api.k = api.pl = ''; throw e; }
      if (api.k !== k) return false; light(cfg); buildTable(cfg); scene.traverse(m => { if (m.material?.envMap) { m.material.envMap = null; m.material.needsUpdate = true; } }); api.ready = true; const hid = []; scene.traverse(m => { if (!m.visible) { hid.push(m); m.visible = true; } }); api.render(); hid.forEach(m => m.visible = false); return true; },
    set(list) { const seen = new Set(); for (const o of list) { seen.add(o.id); const m = geoBall(o.id); m.visible = !o.out; m.position.set(o.x, R, o.z); if (o.q) m.quaternion.set(...o.q); } for (const [id, m] of balls) if (!seen.has(id)) m.visible = false; },
    frame(rep, t) { const n = rep.frames.length - 1, f = Math.min(n, Math.max(0, t * FPS)), i = Math.floor(f), k = f - i, a = rep.frames[i], b = rep.frames[Math.min(n, i + 1)], q = new T.Quaternion(); rep.ids.forEach((id, j) => { const o = j * STRIDE, m = geoBall(id); m.visible = !a[o + 7]; if (!m.visible) return; m.position.set(a[o] + (b[o] - a[o]) * k, R + a[o + 1] + (b[o + 1] - a[o + 1]) * k, a[o + 2] + (b[o + 2] - a[o + 2]) * k); m.quaternion.set(a[o + 3], a[o + 4], a[o + 5], a[o + 6]).slerp(q.set(b[o + 3], b[o + 4], b[o + 5], b[o + 6]), k); }); },
    // العصا: pull المسافة عن البيضا
    cue(show, c, ang, pull = 0, a = 0, b = 0, el = 0) { cue.visible = !!show; if (!show) return; const e = Math.max(0.03, el), dx = Math.cos(ang), dz = Math.sin(ang), d = R + 0.008 + pull, sx = -dz * a * R, sz = dx * a * R; cue.position.set(c.x - dx * d * Math.cos(e) + sx, R + b * R + d * Math.sin(e), c.z - dz * d * Math.cos(e) + sz); cue.quaternion.setFromUnitVectors(V(0, 1, 0), V(dx * Math.cos(e), -Math.sin(e), dz * Math.cos(e))); },
    aim(c, ang, hit, o, mode, cp, far0 = 9) { const on = !!c && mode !== 'none'; ring.visible = on; l1.visible = l2.visible = l3.visible = false; if (!on) return; const far = mode === 'long' ? 1 : 0.3; seg(l1, c.x + Math.cos(ang) * R, c.z + Math.sin(ang) * R, ang, hit.d - 2 * R); ring.position.set(hit.x, 0.003, hit.z); if (o) { const a = cp && cp.o !== null ? cp.o : Math.atan2(o.z - hit.z, o.x - hit.x), k = Math.cos(a - ang), dir = Math.sin(ang - a) >= 0 ? a + Math.PI / 2 : a - Math.PI / 2; let len = far * Math.max(0.15, k); if (mode === 'long') { const dx = Math.cos(a), dz = Math.sin(a), w = (l, p, d) => d ? ((d > 0 ? l - R : -l + R) - p) / d : 9; len = Math.max(0, Math.min(w(L, o.x, dx), w(W, o.z, dz))); } len = Math.min(len, Math.max(0, cp?.far ?? far0)); seg(l2, o.x + Math.cos(a) * R, o.z + Math.sin(a) * R, a, len); if (cp) seg(l3, hit.x, hit.z, cp.a, cp.d > 0.03 ? cp.d : 0); else seg(l3, hit.x, hit.z, dir, 0.16 * Math.abs(Math.sin(ang - a))); } },
    ringColor(ok) { ring.material.color.set(ok ? 0xffffff : 0xff8a7a); },
    // دواير على الجيوب وقت اختيار جيب السودا: pick المختار
    calls(on, pick, t = 0) { marks.visible = !!on; if (!on) return; marks.children.forEach((m, i) => { if (m === dot) return; const p = api.pk[i], me = i === pick; m.position.set(p.x, 0.062, p.z); m.scale.setScalar((p.r + 0.016) * (me ? 1.12 : 1)); m.visible = me || pick == null; m.material.color.set(me ? 0x2aa4ff : 0xf6f1e4); m.material.opacity = me ? 1 : 0.45 + 0.35 * Math.sin(t / 260); }); const p = api.pk[pick]; dot.visible = !!p; if (p) dot.position.set(p.x, 0.02, p.z), dot.scale.setScalar(p.r * 0.8); },
    halo(c, ok = true) { halo.visible = !!c; if (c) { halo.position.set(c.x, 0.003, c.z); halo.material.color.set(ok ? 0x8fd0ff : 0xff7a6a); } },
    trail(rep) { if (!rep) { trails.children.forEach(m => m.geometry.dispose()); trails.clear(); return; } while (trails.children.length > 5) { const m = trails.children[0]; m.geometry.dispose(); trails.remove(m); } trails.children.forEach(m => m.material.opacity *= 0.55); const j = rep.ids.indexOf(0) * STRIDE, p = []; for (const f of rep.frames) if (!f[j + 7]) p.push(f[j], 0.004, f[j + 2]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); trails.add(new T.Line(g, new T.LineBasicMaterial({ color: 0xbfe4ff, transparent: true, opacity: 0.9 }))); },
    size(w, h) { W0 = w; H0 = h; gl.setPixelRatio(dpr); gl.setSize(w, h, false); post.size(w, h, dpr); cam.aspect = w / h; cam.fov = w < h ? 60 : 42; cam.updateProjectionMatrix(); },
    slower(bad) { const lo = bad ? 1 : 1.2; if (dpr <= lo) { if (U.uRf.value) { U.uRf.value = 0; return true; } return false; } dpr = Math.max(lo, dpr - 0.3); api.size(W0, H0); return true; },
    mirror(on) { U.uRf.value = on ? 1 : 0; },
    focus(a, b) { foc[0] += (a - foc[0]) * 0.12; foc[1] += (b - foc[1]) * 0.12; },
    render(t = 0) { CUT.value = cam.near > 0.1 ? 1 : 0; let i = 0; if (api.ready) for (const m of balls.values()) if (m.visible) { const q = m.quaternion; U.uB.value[i].set(m.position.x, m.position.y, m.position.z, R); U.uC.value[i].copy(BC[m.userData.id]); U.uY.value[i].set(2 * (q.x * q.y - q.w * q.z), 1 - 2 * (q.x * q.x + q.z * q.z), 2 * (q.y * q.z + q.w * q.x), 0); U.uZ.value[i++].set(2 * (q.x * q.z + q.w * q.y), 2 * (q.y * q.z - q.w * q.x), 1 - 2 * (q.x * q.x + q.y * q.y), 0); } while (i < 16) U.uB.value[i++].w = 0; post.render(scene, cam, foc[0], foc[1], look.ex, t); },
    pick(nx, ny) { const r = new T.Raycaster(); r.setFromCamera(new T.Vector2(nx, ny), cam); const p = V(); const hit = r.ray.intersectPlane(new T.Plane(V(0, 1, 0), -R), p); return hit ? { x: p.x, z: p.z } : null; },
    // إضاءة غرفة اللبس: نقرّب لمبة من اللاعب، وترجع مكانها إذا طلع
    fitLight(on) { look.p.forEach((p, i) => { lamps[i].position.set(...(on && i < 2 ? [i ? 2.35 : 1.1, 0.95, -0.1] : p)); lamps[i].intensity = on ? 1.5 : look.k * 2.9; }); },
    screen(x, z) { const p = V(x, R, z).project(cam); return { x: (p.x + 1) / 2, y: (1 - p.y) / 2 }; },
    view(pos, at, up, k) { const m = new T.Matrix4().lookAt(pos, at, up), q = new T.Quaternion().setFromRotationMatrix(m); if (k >= 1) { cam.position.copy(pos); cam.quaternion.copy(q); } else { cam.position.lerp(pos, k); cam.quaternion.slerp(q, k); } },
    V
  };
  const crew = people(scene, cam, () => cue, L, W, () => api.dirty?.(), () => balls.get(0)?.position || cam.position); Object.assign(api, { person: crew.person, shooter: crew.shooter, ready4: crew.ready, people: crew.step, tags: crew.tags, leave: crew.leave, men: crew.men });
  return api;
}
export { ar, BALL, hex };
