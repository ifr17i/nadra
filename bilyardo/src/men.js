// اللاعبين: جسم وملابس من MakeHuman (CC0)، بوضعيتين: واقف ماسك عصاه، ومنحني يضرب
import * as T from 'three';
import { Rig, load, stance as spot } from './rig.js';
const V = (x, y, z) => new T.Vector3(x, y, z), K = 2.2, FLOOR = -0.8;
// c: ألوان القطعة، وs: لون الجزمة ثابت بصورتها
export const WEAR = {
  tee: { n: 'تيشيرت', c: [0xf2f0ea, 0x22252b, 0xb3262a, 0x1f4fa8, 0x1f6b45, 0xd99a1c] },
  shirt: { n: 'قميص', c: [0x3b4a6b, 0xf2f0ea, 0x26282e, 0x6b2230, 0x3f5a45, 0x9a7650] },
  stripe: { n: 'مقلّم', c: [0xffffff, 0xffb8a0, 0x9fc0ff] },
  jacket: { n: 'جاكيت', c: [0xffffff, 0xffd9a8, 0x9db4e0] },
  suit: { n: 'بدلة', c: [0xffffff, 0x8fa6d8, 0xd8b48a] },
  thobe: { n: 'ثوب وشماغ', c: [0xb3161d, 0xf4efe6], cn: ['شماغ أحمر', 'غترة بيضا'] }
};
export const HAIR = { short02: 'قصير', short01: 'كثيف', short04: 'مرجّع' }, SKIN = [0xffe9d8, 0xe0b48c, 0xb98460, 0x7d5238];
const SW = [0xefc3a0, 0xcf9a70, 0x9f6c48, 0x664028]; export { SW };
const pick = (v, l, d) => l.includes(v) ? v : d, int = (v, n) => Number.isInteger(v) && v >= 0 && v < n ? v : 0;
// اللي يوصل من لاعب ثاني ما نثق فيه: كل قيمة لازم تكون من القائمة
export const okLook = (k, i = 0) => { k = k && typeof k === 'object' ? k : { o: ['tee', 'shirt', 'jacket', 'stripe'][i % 4], c: [3, 0, 0, 0][i % 4], h: ['short02', 'short04', 'short01', 'short02'][i % 4], b: i % 2 ? 0 : 1, s: 1 }; const o = pick(k.o, Object.keys(WEAR), 'tee'); return { o, c: int(k.c, WEAR[o].c.length), h: pick(k.h, Object.keys(HAIR), 'short02'), b: k.b ? 1 : 0, s: int(k.s, SKIN.length) }; };

const files = new Map(), once = (k, f) => { let p = files.get(k); if (!p) { p = f(); files.set(k, p); p.catch(() => files.delete(k)); } return p; };
const bin = n => once('b' + n, async () => { const z = 'DecompressionStream' in window, u = `img/man-${n}.bin${z ? '.gz' : ''}?v=1`, q = await fetch(u); if (!q.ok) throw 0; const b = await (z ? new Response(q.body.pipeThrough(new DecompressionStream('gzip'))) : q).arrayBuffer(), hl = new Uint32Array(b, 0, 1)[0], hd = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))), al = n => n + (-n & 3), out = {}; let o = 4 + hl;
  for (const [name, nv, ni] of hd) { const g = new T.BufferGeometry(), at = (A, s, k) => { const a = new T.BufferAttribute(new A(b, o, nv * s), s, true); o += nv * s * A.BYTES_PER_ELEMENT; return a; }; const pa = at(Int16Array, 3), pb = at(Int16Array, 3), na = at(Int8Array, 3), nb = at(Int8Array, 3); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('uv', at(Uint16Array, 2)); o = al(o); g.setIndex(new T.BufferAttribute(new Uint16Array(b, o, ni), 1)); o = al(o + ni * 2); g.morphAttributes.position = [pb]; g.morphAttributes.normal = [nb]; g.boundingSphere = new T.Sphere(V(0, 0.42, 0.1), 0.75); out[name] = g; }
  return out; });
const tex = n => once('t' + n, () => new Promise((ok, no) => { const i = new Image(); i.onload = () => { const t = new T.Texture(i); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; ok(t); }; i.onerror = no; i.src = `img/man-${n}.webp?v=1`; }));
const cloth = c => { const v = document.createElement('canvas'); v.width = v.height = 128; const g = v.getContext('2d'); g.fillStyle = '#f4efe6'; g.fillRect(0, 0, 128, 128); if (c !== 0xf4efe6) { g.fillStyle = '#b3161d'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if ((x + y) % 2) { g.fillRect(x * 32 + 3, y * 32 + 3, 26, 26); g.fillRect(x * 32 - 4, y * 32 + 12, 40, 8); g.fillRect(x * 32 + 12, y * 32 - 4, 8, 40); } } const t = new T.CanvasTexture(v); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(17, 13); return t; };

// صورة وحدة لكل جسم اللاعب، عشان ينرسم بأمر واحد
const sheet = (h, t, look) => { const mk = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n / 1024); return c; }, hex = c => '#' + c.toString(16).padStart(6, '0'), A = h.atlas, im = { face: t[0], hand: t[0], eye: t[1], brow: t[2], shoe: t[3] };
  const map = mk(1024, g => { const fill = (r, c, p = 4) => { g.fillStyle = c; g.fillRect(r[0] - p, r[1] - p, r[2] + 2 * p, r[3] + 2 * p); }; fill(A.cloth[0], '#f0ece3'); fill(A.black[0], '#0d0c0c'); for (const n in im) { const [r, c] = A[n], i = im[n].image, w = i.width, H = i.height, put = p => g.drawImage(i, c[0] * w, c[1] * H, (c[2] - c[0]) * w, (c[3] - c[1]) * H, r[0] - p, r[1] - p, r[2] + 2 * p, r[3] + 2 * p); g.save(); g.beginPath(); g.rect(r[0] - 2, r[1] - 2, r[2] + 4, r[3] + 4); g.clip(); if (n !== 'brow') put(2); put(0); if (n === 'face' || n === 'hand') { g.globalCompositeOperation = 'multiply'; fill(r, hex(SKIN[look.s])); } if (n === 'brow') { g.globalCompositeOperation = 'source-in'; fill(r, '#241a14'); } g.restore(); } });
  const rough = mk(128, (g, k) => { g.fillStyle = '#00eb00'; g.fillRect(0, 0, 128, 128); for (const [n, v] of [['face', 158], ['hand', 158], ['eye', 64], ['shoe', 140]]) { const r = A[n][0]; g.fillStyle = `rgb(0,${v},0)`; g.fillRect(r[0] * k, r[1] * k, r[2] * k, r[3] * k); } });
  const a = new T.CanvasTexture(map), b = new T.CanvasTexture(rough); a.colorSpace = T.SRGBColorSpace; a.anisotropy = 4; a.flipY = b.flipY = false; return [a, b]; };
async function buildRig(look, cue, L, W) { const [D, ...t] = await Promise.all([load(), ...[look.b ? 'beard' : 'skin', 'eye', 'brow', 'thobe-s'].map(tex)]), [map, roughnessMap] = sheet(D.h, t, look), sh = cloth(WEAR.thobe.c[look.c]);
  const o = { side: T.DoubleSide, vertexColors: true, envMapIntensity: 1.25 }, m1 = new T.MeshStandardMaterial({ map, roughnessMap, roughness: 1, alphaTest: 0.3, ...o }), m2 = new T.MeshStandardMaterial({ map: sh, roughness: 0.92, ...o }), g = new T.Group(), ms = ['body', 'ghutra'].map((n, i) => { const m = new T.SkinnedMesh(D.geo[n], i ? m2 : m1); m.name = n; m.bindMode = 'detached'; m.boundingSphere = new T.Sphere(V(0, 0.42, 0.1), 0.85); m.scale.setScalar(K); g.add(m); return m; }), rig = new Rig(D, ms[0], L, W), B = new T.Matrix4().makeScale(K, K, K); for (const m of ms) m.bind(rig.sk, B);
  const c = cue.clone(); c.visible = true; let far = false; return { g, rig, cue: c, lod(d) { const f = d > (far ? 2.9 : 3.2); if (f !== far) { far = f; for (const m of ms) m.geometry = D.geo[m.name + (f ? '2' : '')]; } }, free() { for (const x of [map, roughnessMap, sh, m1, m2, rig.sk]) x.dispose(); } }; }

// يبني لاعب كامل باللبس المطلوب
export async function build(look, cue) {
  const w = WEAR[look.o], th = look.o === 'thobe', names = [look.b ? 'beard' : 'skin', 'eye', 'brow', look.o + '-s', ...(th ? [] : [look.o, look.h])], [hd, wr, ...tx] = await Promise.all([bin('head'), bin(look.o), ...names.map(tex)]), t = Object.fromEntries(names.map((n, i) => [n, tx[i]]));
  const g = new T.Group(), body = new T.Group(); body.scale.setScalar(K); g.add(body); const own = [], mat = (map, color = 0xffffff, o = {}) => { const m = new T.MeshStandardMaterial({ map, color, roughness: 0.92, envMapIntensity: 1.25, ...o }); own.push(m); return m; }, add = (geo, m) => { if (!geo) return; const k = new T.Mesh(geo, m); k.morphTargetInfluences = [0]; body.add(k); };
  const skin = mat(t[names[0]], SKIN[look.s], { roughness: 0.62 }), cut = { alphaTest: 0.35, side: T.DoubleSide }; add(hd.skin, skin); add(wr.arms, skin); add(hd.eyes, mat(t.eye, 0xffffff, { roughness: 0.25 })); add(hd.brow, mat(t.brow, 0x241a14, { alphaTest: 0.3 }));
  if (th) { const sh = cloth(w.c[look.c]); own.push(sh); add(wr.top, mat(null, 0xf0ece3, { side: T.DoubleSide })); add(wr.ghutra, mat(sh, 0xffffff, { side: T.DoubleSide })); add(wr.agal, mat(null, 0x0d0c0c)); }
  else { add(wr.top, mat(t[look.o], w.c[look.c], { side: T.DoubleSide })); add(wr.legs, mat(t[look.o], look.o === 'suit' ? w.c[look.c] : 0xffffff)); add(hd[look.h], mat(t[look.h], 0x6e625a, { ...cut, roughness: 0.7 })); }
  add(wr.shoes, mat(t[look.o + '-s'], 0xffffff, { roughness: 0.55 }));
  const c = cue.clone(); c.visible = true; c.position.set(-0.232, 1.475, 0.374); c.rotation.set(0, 0, 0); g.add(c);
  return { g, body, cue: c, free() { own.forEach(m => m.dispose()); } };
}

export function people(scene, cam, cue, L, W, dirty, ball) {
  const men = new Map(), key = JSON.stringify, near = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)); let act = null; const tg = [0, 0, 0];
  const T1 = V(0, 0, 0), T2 = V(0, 0, 0), UP = V(0, 1, 0), cs = {}, drop = p => { if (p.m) { scene.remove(p.m.g); if (p.m.rig) scene.remove(p.m.cue); p.m.free(); p.m = null; } };
  const wear = (p, look) => { const k = key(look); if (p.k === k) return; p.k = k; (look.o === 'thobe' ? buildRig(look, cue(), L, W) : build(look, cue())).then(m => { if (p.k !== k || !men.has(p.id)) return m.free(); drop(p); p.m = m; m.g.visible = false; scene.add(m.g); if (m.rig) { m.cue.visible = false; scene.add(m.cue); } dirty(); }).catch(() => { p.k = ''; setTimeout(() => men.get(p.id) === p && !p.k && wear(p, look), 5000); }); };
  // مكان الضارب: القبضة ورا البيضا بمتر وشوي، والرجول برا الطاولة
  const stance = ({ c, ang }) => { const dx = Math.cos(ang), dz = Math.sin(ang), rx = dz, rz = -dx; let d = 1.28; const at = d => [c.x - dx * d + rx * 0.145, c.z - dz * d + rz * 0.145]; while (d < 1.63) { const [x, z] = at(d - 0.27); if (Math.abs(x) > L + 0.2 || Math.abs(z) > W + 0.2) break; d += 0.02; } const [x, z] = at(d); return { x, z, r: Math.atan2(dx, dz) }; };
  const show = p => { const m = p.m, d = Math.hypot(cam.position.x - p.x, cam.position.z - p.z); m.g.position.set(p.x, FLOOR, p.z); m.g.rotation.y = p.r; m.g.visible = d > (cam.position.y > 1.3 ? 0.2 : 0.6) && (cam.near < 0.1 || T1.set(p.x, 0.9 - 0.32 * p.b, p.z).sub(cam.position).dot(cam.getWorldDirection(T2)) > cam.near + 0.1); if (m.rig) { m.lod(Math.hypot(d, cam.position.y - 0.2) * Math.tan(cam.fov / 114.6) / 0.45); if (!m.g.visible) m.cue.visible = false; } };
  // لاعب بهيكل: العصا بيده من أول لآخر، والعصا العامة تختفي
  const rigStep = (p, dt, awake, run) => { const m = p.m, R = m.rig, me = act?.id === p.id, q = cue(), at = ball(); let st = null; if (me) { const k = act.c.x + ',' + act.c.z + ',' + act.ang; if (k !== p.sk && !(run && p.st)) { p.sk = k; p.st = spot(act.c, act.ang, L, W, p.st); } st = p.st; } else p.sk = p.st = null;
    if (p.face != null) { p.x = p.tx; p.z = p.tz; p.r = p.face; R.spin = true; } else R.spin = false;
    if (st && q.visible) { T1.set(0, 1, 0).applyQuaternion(q.quaternion); const h = Math.hypot(T1.x, T1.z) || 1; cs.x = q.position.x; cs.y = q.position.y; cs.z = q.position.z; cs.dx = T1.x; cs.dy = T1.y; cs.dz = T1.z; cs.cx = act.c.x; cs.cz = act.c.z; cs.sl = -T1.y / h; if (!run || cs.ty == null || cs.id !== p.id) { cs.ty = cs.y - ((act.c.x - cs.x) * T1.x / h + (act.c.z - cs.z) * T1.z / h) * cs.sl; cs.id = p.id; } }
    const goal = p.goal ||= {}; goal.x = p.tx; goal.z = p.tz; goal.r = p.face != null ? p.face : Math.atan2(-p.tx, -p.tz); const e = 1 - Math.exp(-dt * 6), far = me && (run || R.b > 0.8) ? 0.8 : 0, lx = p.face != null ? p.x + Math.sin(p.r) * 3 : me ? act.c.x + Math.cos(act.ang) * far : at.x, lz = p.face != null ? p.z + Math.cos(p.r) * 3 : me ? act.c.z + Math.sin(act.ang) * far : at.z; R.look[0] += (lx - R.look[0]) * e; R.look[1] = p.face != null ? 0.85 : 0; R.look[2] += (lz - R.look[2]) * e;
    if (!awake && !me && p.rest) { p.busy = Math.hypot(goal.x - p.x, goal.z - p.z) > 0.004; if (!p.busy) return false; } const s = R.step(p, goal, st, st && cs.id === p.id ? cs : null, dt); p.b = R.b; p.rest = s < 2;
    const c = m.cue, hold = !run || R.b > 0.98 || !me; c.visible = hold; if (hold) { c.position.fromArray(R.cue.p); c.quaternion.setFromUnitVectors(UP, T2.fromArray(R.cue.d)); if (me) q.visible = false; } return s > 1; };
  return {
    men,
    person(id, x, z, n, look, face) { let p = men.get(id); if (!p) { p = { id, x, z, r: Math.atan2(-x, -z), b: 0, k: '' }; men.set(id, p); } Object.assign(p, { tx: x, tz: z, n, face }); wear(p, look); return p; },
    shooter(id, s) { act = id && men.has(id) ? { id, ...s } : null; },
    // وصل وانحنى
    ready(id) { const p = men.get(id); return !p || !p.m || p.b > (p.m.rig ? 0.995 : 0.85); },
    step(dt, awake = true, run = false) { let mv = false; const k = 1 - Math.exp(-dt * 5); for (const p of men.values()) { if (p.m?.rig) { const q = cue(), v = q.visible; mv = rigStep(p, dt, awake, run) || mv; show(p); if (act?.id === p.id && !p.m.g.visible) q.visible = v; continue; } const st = act?.id === p.id ? stance(act) : null; let tx = st ? st.x : p.tx, tz = st ? st.z : p.tz; const far = Math.hypot(tx - p.x, tz - p.z), on = st && far < 0.3 ? 1 : 0;
        if (far > 0.004) { mv = true; if (far < 0.45 || p.face != null) { const q = 1 - Math.exp(-dt * 8); p.x += (tx - p.x) * q; p.z += (tz - p.z) * q; } else { // يلف حول الطاولة وما يقطعها
          const A = Math.atan2(p.z / (W + 0.2), p.x / (L + 0.2)), Z = Math.atan2(tz / (W + 0.2), tx / (L + 0.2)), r = Math.hypot(p.x / (L + 0.2), p.z / (W + 0.2)), q = Math.hypot(tx / (L + 0.2), tz / (W + 0.2)), d = near(A, Z), a = A + Math.sign(d) * Math.min(Math.abs(d), 1.9 * dt), rr = r + (Math.max(q, Math.abs(d) > 0.5 ? 1.32 : 1.1) - r) * k; p.x = Math.cos(a) * rr * (L + 0.2); p.z = Math.sin(a) * rr * (W + 0.2); } }
        const face = p.face != null ? p.face : on || (st && far < 0.6) ? st.r : Math.atan2(-p.x, -p.z), dr = near(p.r, face); if (Math.abs(dr) > 0.002) { mv = true; p.r += dr * (1 - Math.exp(-dt * (p.b > 0.5 ? 14 : 8))); }
        const nb = p.b + Math.max(-dt * 2.6, Math.min(dt * 2.6, on - p.b)); if (nb !== p.b) { mv = true; p.b = nb; }
        const m = p.m; if (!m) continue; const e = p.b * p.b * (3 - 2 * p.b); for (const o of m.body.children) o.morphTargetInfluences[0] = e; m.cue.visible = p.b < 0.05; show(p); }
      return mv; },
    tags() { const o = []; for (const [id, p] of men) { if (!p.m?.g.visible || !p.n) continue; const s = Math.sin(p.r), c = Math.cos(p.r), h = p.m.rig?.at(p.m.rig.D.ix.head, tg), v = (h ? V(p.x + h[0] * c + h[2] * s, FLOOR + h[1] + 0.3, p.z - h[0] * s + h[2] * c) : V(p.x + (s * 0.48 + c * -0.2) * p.b, FLOOR + 1.9 - p.b * 0.36, p.z + (c * 0.48 + s * 0.2) * p.b)).project(cam); if (v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1) o.push({ id, n: p.n, x: (v.x + 1) / 2, y: (1 - v.y) / 2 }); } return o; },
    leave(id) { for (const [k, p] of men) if (!id || k === id) { men.delete(k); drop(p); } if (!id || act?.id === id) act = null; }
  };
}
