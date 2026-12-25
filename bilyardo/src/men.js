// اللاعبين: جسم وملابس من MakeHuman (CC0)، وكلهم على هيكل عظمي واحد (rig.js)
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
const tex = n => once('t' + n, () => new Promise((ok, no) => { const i = new Image(); i.onload = () => { const t = new T.Texture(i); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; ok(t); }; i.onerror = no; i.src = `img/man-${n}.webp?v=1`; }));
const cloth = c => { const v = document.createElement('canvas'); v.width = v.height = 128; const g = v.getContext('2d'); g.fillStyle = '#f4efe6'; g.fillRect(0, 0, 128, 128); if (c !== 0xf4efe6) { g.fillStyle = '#b3161d'; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if ((x + y) % 2) { g.fillRect(x * 32 + 3, y * 32 + 3, 26, 26); g.fillRect(x * 32 - 4, y * 32 + 12, 40, 8); g.fillRect(x * 32 + 12, y * 32 - 4, 8, 40); } } const t = new T.CanvasTexture(v); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(17, 13); return t; };

// صورة وحدة للجسم الظاهر والجزمة، عشان ينرسم بأمر واحد
const mk = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n / 1024); return c; }, hex = c => '#' + c.toString(16).padStart(6, '0'), BARE = ['face', 'hand', 'armL', 'armR'];
const sheet = (h, [skin, eye, brow, shoe], look) => { const A = h.atlas, im = { face: skin, hand: skin, armL: skin, armR: skin, eye, brow, shoe };
  const map = mk(1024, g => { const fill = (r, c, p = 4) => { g.fillStyle = c; g.fillRect(r[0] - p, r[1] - p, r[2] + 2 * p, r[3] + 2 * p); }; if (A.cloth) { fill(A.cloth[0], '#f0ece3'); fill(A.black[0], '#0d0c0c'); } for (const n in im) { if (!A[n]) continue; const [r, c] = A[n], i = im[n].image, w = i.width, H = i.height, put = p => g.drawImage(i, c[0] * w, c[1] * H, (c[2] - c[0]) * w, (c[3] - c[1]) * H, r[0] - p, r[1] - p, r[2] + 2 * p, r[3] + 2 * p); g.save(); g.beginPath(); g.rect(r[0] - 2, r[1] - 2, r[2] + 4, r[3] + 4); g.clip(); if (n !== 'brow') put(2); put(0); if (BARE.includes(n)) { g.globalCompositeOperation = 'multiply'; fill(r, hex(SKIN[look.s])); } if (n === 'brow') { g.globalCompositeOperation = 'source-in'; fill(r, '#241a14'); } g.restore(); } });
  const rough = mk(128, (g, k) => { g.fillStyle = '#00eb00'; g.fillRect(0, 0, 128, 128); for (const [n, v] of [...BARE.map(n => [n, 158]), ['eye', 64], ['shoe', 140]]) { if (!A[n]) continue; const r = A[n][0]; g.fillStyle = `rgb(0,${v},0)`; g.fillRect(r[0] * k, r[1] * k, r[2] * k, r[3] * k); } });
  const a = new T.CanvasTexture(map), b = new T.CanvasTexture(rough); a.colorSpace = T.SRGBColorSpace; a.anisotropy = 4; a.flipY = b.flipY = false; return [a, b]; };
// لون القطعة الفوقية ينصبغ على صورة اللبس، والبنطلون يبقى بلونه (إلا البدلة)
const dye = (t, geo, n, color) => { const c = mk(1024, g => { g.drawImage(t.image, 0, 0, 1024, 1024); g.globalCompositeOperation = 'multiply'; g.fillStyle = hex(color); if (!n) return g.fillRect(0, 0, 1024, 1024); const m = mk(1024, q => { const u = geo.attributes.uv, x = geo.index.array; q.fillStyle = hex(color); q.fillRect(0, 0, 1024, 1024); q.globalCompositeOperation = 'destination-out'; q.lineWidth = 4; q.lineJoin = 'round'; q.beginPath(); for (let i = n; i < x.length; i += 3) { for (let k = 0; k < 3; k++) q[k ? 'lineTo' : 'moveTo'](u.getX(x[i + k]) * 1024, (1 - u.getY(x[i + k])) * 1024); q.closePath(); } q.fill('nonzero'); q.stroke(); }); g.drawImage(m, 0, 0); }), o = new T.CanvasTexture(c); o.colorSpace = T.SRGBColorSpace; o.anisotropy = 4; return o; };

// يبني لاعب كامل باللبس المطلوب
export async function build(look, cue, L, W) { const th = look.o === 'thobe', [D, HR, ...t] = await Promise.all([load(look.o), th ? null : load('hair'), ...[look.b ? 'beard' : 'skin', 'eye', 'brow', look.o + '-s', ...(th ? [] : [look.o, look.h])].map(tex)]), [map, roughnessMap] = sheet(D.h, t, look), col = WEAR[look.o].c[look.c], own = [map, roughnessMap];
  const o = { side: T.DoubleSide, vertexColors: true, envMapIntensity: 1.25 }, mat = x => { const m = new T.MeshStandardMaterial({ ...o, ...x }); own.push(m); return m; }, parts = [['body', D.geo, mat({ map, roughnessMap, roughness: 1, alphaTest: 0.3 })]];
  if (th) { const sh = cloth(col); own.push(sh); parts.push(['ghutra', D.geo, mat({ map: sh, roughness: 0.92 })]); }
  else { let w = t[4]; if (col !== 0xffffff) own.push(w = dye(w, D.geo.wear, look.o === 'suit' ? 0 : D.h.tint, col)); parts.push(['wear', D.geo, mat({ map: w, roughness: 0.92 })], [look.h, HR.geo, mat({ map: t[5], color: 0x6e625a, roughness: 0.7, alphaTest: 0.35 })]); }
  const g = new T.Group(), ms = parts.map(([n, geo, m]) => { const k = new T.SkinnedMesh(geo[n], m); k.name = n; k.src = geo; k.bindMode = 'detached'; k.boundingSphere = new T.Sphere(V(0, 0.42, 0.1), 0.85); k.scale.setScalar(K); g.add(k); return k; }), rig = new Rig(D, ms[0], L, W), B = new T.Matrix4().makeScale(K, K, K); for (const m of ms) m.bind(rig.sk, B); own.push(rig.sk);
  const c = cue.clone(); c.visible = true; let far = false; return { g, rig, cue: c, lod(d) { const f = d > (far ? 2.9 : 3.2); if (f !== far) { far = f; for (const m of ms) m.geometry = m.src[m.name + (f ? '2' : '')]; } }, free() { for (const x of own) x.dispose(); } }; }

export function people(scene, cam, cue, L, W, dirty, ball) {
  const men = new Map(), key = JSON.stringify, near = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)); let act = null; const tg = [0, 0, 0];
  const T1 = V(0, 0, 0), T2 = V(0, 0, 0), UP = V(0, 1, 0), cs = {}, drop = p => { if (p.m) { scene.remove(p.m.g); scene.remove(p.m.cue); p.m.free(); p.m = null; } };
  const wear = (p, look) => { const k = key(look); if (p.k === k) return; p.k = k; build(look, cue(), L, W).then(m => { if (p.k !== k || !men.has(p.id)) return m.free(); drop(p); p.m = m; m.g.visible = false; m.cue.visible = false; scene.add(m.g, m.cue); dirty(); }).catch(() => { p.k = ''; setTimeout(() => men.get(p.id) === p && !p.k && wear(p, look), 5000); }); };
  const show = p => { const m = p.m, d = Math.hypot(cam.position.x - p.x, cam.position.z - p.z); m.g.position.set(p.x, FLOOR, p.z); m.g.rotation.y = p.r; m.g.visible = d > (cam.position.y > 1.3 ? 0.2 : 0.6) && (cam.near < 0.1 || T1.set(p.x, 0.9 - 0.32 * p.b, p.z).sub(cam.position).dot(cam.getWorldDirection(T2)) > cam.near + 0.1); m.lod(Math.hypot(d, cam.position.y - 0.2) * Math.tan(cam.fov / 114.6) / 0.45); if (!m.g.visible) m.cue.visible = false; };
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
    ready(id) { const p = men.get(id); return !p || !p.m || p.b > 0.995; },
    step(dt, awake = true, run = false) { let mv = false; for (const p of men.values()) { if (!p.m) { p.x = p.tx; p.z = p.tz; continue; } const q = cue(), v = q.visible; mv = rigStep(p, dt, awake, run) || mv; show(p); if (act?.id === p.id && !p.m.g.visible) q.visible = v; } return mv; },
    tags() { const o = []; for (const [id, p] of men) { if (!p.m?.g.visible || !p.n) continue; const s = Math.sin(p.r), c = Math.cos(p.r), h = p.m.rig.at(p.m.rig.D.ix.head, tg), v = V(p.x + h[0] * c + h[2] * s, FLOOR + h[1] + 0.3, p.z - h[0] * s + h[2] * c).project(cam); if (v.z < 1 && Math.abs(v.x) < 1.1 && Math.abs(v.y) < 1.1) o.push({ id, n: p.n, x: (v.x + 1) / 2, y: (1 - v.y) / 2 }); } return o; },
    leave(id) { for (const [k, p] of men) if (!id || k === id) { men.delete(k); drop(p); } if (!id || act?.id === id) act = null; }
  };
}
