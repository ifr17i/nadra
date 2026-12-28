// اللاعب: يمشي ويوقف ويلصق. الجسم نفسه من kit/paint.js
import * as T from 'three';
import { POSES } from './kit/poses.js'; import { stick } from './kit/world.js';
const RAD = .19, LEG = .5, SWING = 33, UP = new T.Vector3(0, 1, 0), v = new T.Vector3(), w = new T.Vector3(), ray = new T.Raycaster();
// الخطوة: الركبة تنثني والرجل رايحة قدام، والحوض ينزل بقد فتحة الرجلين. تنحط في POSES.walk قبل body.pose('walk') مباشرة
export function stride(step, k) {
  const s = Math.sin(step) * SWING * k, c = Math.cos(step) * k, bend = x => Math.max(0, x) * 52, r = Math.PI / 180;
  POSES.walk = { hips: [4 * k, 0, 0], spine: [5 * k, s * .12, 0], chest: [6 * k, s * .22, 0], head: [2 * k, 0, 0],
    armL: [s * .95, 0, -40], foreL: [s * .95 - 22 * k, 0, -40], handL: [s * .95 - 26 * k, 0, -40], armR: [-s * .95, 0, 40], foreR: [-s * .95 - 22 * k, 0, 40], handR: [-s * .95 - 26 * k, 0, 40],
    legL: [-s, 0, 0], shinL: [-s + bend(c), 0, 0], footL: [-s * .55 + bend(c) * .8, 0, 0], legR: [s, 0, 0], shinR: [s + bend(-c), 0, 0], footR: [s * .55 + bend(-c) * .8, 0, 0], drop: -LEG * (1 - Math.cos(s * r)) };
}
// انسداح الشرطي ونقزة أي واحد. crawl مثل stride: تنحط قبل body.pose('crawl') مباشرة
const lie = (s, k) => ({ hips: [84, 0, 0], spine: [78, s * 5, 0], chest: [68, s * 6, 0], head: [22, 0, 0], armL: [-20 + s * 26 * k, 0, 62], foreL: [-62 + s * 26 * k, 0, 62], handL: [-70, 0, 62], armR: [-20 - s * 26 * k, 0, -62], foreR: [-62 - s * 26 * k, 0, -62], handR: [-70, 0, -62], legL: [86, 0, 8 + Math.max(0, s) * 26 * k], shinL: [86, 0, 8 - Math.max(0, s) * 10 * k], footL: [120, 0, 8], legR: [86, 0, -8 - Math.max(0, -s) * 26 * k], shinR: [86, 0, -8 + Math.max(0, -s) * 10 * k], footR: [120, 0, -8], drop: -.42 });
POSES.prone = lie(0, 0); POSES.jump = { hips: [6, 0, 0], armL: [-20, 0, 40], foreL: [-30, 0, 60], handL: [-30, 0, 60], armR: [-20, 0, -40], foreR: [-30, 0, -60], handR: [-30, 0, -60], legL: [-52, 0, 4], shinL: [38, 0, 4], footL: [30, 0, 4], legR: [-22, 0, -4], shinR: [58, 0, -4], footR: [50, 0, -4] };
export function crawl(step) { POSES.crawl = lie(Math.sin(step), 1); }
// وهو منسدح ويتحرك: نفس وضعيته، راسه يلف للجهة اللي رايح لها ورجوله تدف
export function slide(name, step, lead) { const P = POSES[name] || POSES.stand, s = Math.sin(step), add = (b, x, y, z) => { const e = P[b] || [0, 0, 0]; return [e[0] + x, e[1] + y, e[2] + z]; }; POSES.slide = { ...P, head: add('head', 0, 0, lead), legL: add('legL', 0, 0, 16 * Math.max(0, s)), shinL: add('shinL', 0, 0, -14 * Math.max(0, s)), legR: add('legR', 0, 0, -16 * Math.max(0, -s)), shinR: add('shinR', 0, 0, 14 * Math.max(0, -s)), armL: add('armL', 0, 0, 14 * Math.max(0, -s)), armR: add('armR', 0, 0, -14 * Math.max(0, s)) }; }
export const LYING = ['flank', 'belly', 'curl'];
export const pace = (real, dt) => real * dt / (4 * LEG * Math.sin(SWING * Math.PI / 180)) * Math.PI * 2 / Math.max(.55, Math.min(1, real / 1.5));
export function man(body, { solids, blocks, W, D, H = 3 }) {
  const root = body.root, goal = new T.Object3D(), eye = new T.PerspectiveCamera(), vel = new T.Vector3();
  const me = { body, mode: 'walk', pose: 'stand', yaw: 0, spin: 0, hit: null, moving: false, speed: 1.95, amp: 0, n: new T.Vector3(0, 0, 1), pos: new T.Vector3(0, 0, 0) }; me.low = false; const tall = () => me.low ? .34 : 1.15; let fall = 0, step = 0, land = 0, settle = 0;
  const ground = (x, z, y) => { let g = 0; for (const b of blocks) if (x > b.x0 - RAD * .6 && x < b.x1 + RAD * .6 && z > b.z0 - RAD * .6 && z < b.z1 + RAD * .6 && b.y1 <= y + .42 && b.y1 > g) g = b.y1; return g; };
  const push = p => { for (let k = 0; k < 3; k++) for (const b of blocks) { if (b.y1 <= p.y + .42 || b.y0 >= p.y + tall()) continue; const x = Math.max(b.x0, Math.min(b.x1, p.x)), z = Math.max(b.z0, Math.min(b.z1, p.z)), dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz); if (d >= RAD) continue; if (d > 1e-5) { p.x = x + dx / d * RAD; p.z = z + dz / d * RAD; } else { const o = [[p.x - b.x0, -1, 0], [b.x1 - p.x, 1, 0], [p.z - b.z0, 0, -1], [b.z1 - p.z, 0, 1]].sort((a, c) => a[0] - c[0])[0]; p.x += o[1] * (o[0] + RAD); p.z += o[2] * (o[0] + RAD); } }
    const a = W / 2 - RAD - .18, c = D / 2 - RAD - .18; p.x = Math.max(-a, Math.min(a, p.x)); p.z = Math.max(-c, Math.min(c, p.z)); };
  const hit = p => Math.abs(p.x) > W / 2 - RAD - .17 || Math.abs(p.z) > D / 2 - RAD - .17 || blocks.some(b => b.y1 > p.y + .42 && b.y0 < p.y + tall() && Math.hypot(p.x - Math.max(b.x0, Math.min(b.x1, p.x)), p.z - Math.max(b.z0, Math.min(b.z1, p.z))) < RAD - .02);
  // نزل بزاوية ضيقة ورا أثاث؟ أقرب نقطة فاضية بدل ما يعلق
  const free = p => { push(p); if (!hit(p)) return; const x = p.x, z = p.z; for (let d = .15; d < 2.6; d += .15) for (let k = 0; k < 16; k++) { p.x = x + Math.sin(k * .3927) * d; p.z = z + Math.cos(k * .3927) * d; if (!hit(p)) return; } p.x = x; p.z = z; };
  me.center = (o = new T.Vector3()) => root.localToWorld(o.set(0, .6, 0));
  // وين بيلصق لو ضغط الحين؟ من نص الشاشة
  me.aim = cam => { cam.getWorldDirection(v); ray.set(cam.getWorldPosition(w), v); ray.far = 9; const h = ray.intersectObjects(solids, true)[0]; ray.far = Infinity; if (!h || h.object.userData.no) return null; me.center(w); return h.point.distanceTo(w) < 3.7 ? h : null; };
  me.stick = (hit, cam) => { cam.getWorldPosition(eye.position); cam.getWorldQuaternion(eye.quaternion); eye.updateMatrixWorld(true); me.mode = 'stick'; me.spin = 0; me.hit = hit; place(); if (me.n.y < -.8) { me.spin = Math.PI; place(); }   // على السقف: راسه لفوق الشاشة
    settle = 1; };
  // إذا فيه شي طالع شوي من الجدار (وزرة، حزام خشب) يبعد الجسم بقده، عشان ما يغطي راسه ولا رجوله
  const BUMP = [[0, 1.12], [0, .8], [0, .5], [.1, .06], [-.1, .06], [.09, .3], [-.09, .3], [.3, .72], [-.3, .72]], bo = new T.Vector3(), bn = new T.Vector3(), br = new T.Raycaster();
  const place = () => { stick(goal, me.hit, eye, me.spin); me.n.set(0, 0, 1).applyQuaternion(goal.quaternion); let k = 0; bn.copy(me.n).negate(); for (const [x, y] of BUMP) { bo.set(x, y, .3); br.set(goal.localToWorld(bo), bn); br.far = .4; const h = br.intersectObjects(solids, true)[0]; if (h) k = Math.max(k, .4 - h.distance); } if (k > .004 && k < .1) { goal.position.addScaledVector(me.n, k); goal.updateMatrixWorld(true); } };
  me.turn = a => { me.spin += a; place(); settle = 1; };
  me.drop = () => { if (me.mode !== 'stick') return; me.center(v); me.pos.copy(v).addScaledVector(me.n, .16); me.pos.y -= .6; if (me.pos.y < 0) me.pos.y = 0; me.yaw = Math.abs(me.n.y) > .8 ? me.yaw : Math.atan2(me.n.x, me.n.z); free(me.pos); me.mode = 'walk'; fall = 0; if (LYING.includes(me.pose)) me.pose = 'stand'; };
  // stick: اتجاه العصا x يمين وy قدام، من 0 إلى 1. يرجع true إذا فيه حركة
  me.step = (dt, jx, jy, cam) => {
    const f = Math.hypot(jx, jy), move = f > .08; cam.getWorldDirection(v);
    if (me.mode === 'stick') { let lead = 0; me.crawl = 0;
      if (move) { const flat = Math.abs(me.n.y) > .8, a = w.crossVectors(v, UP).normalize().clone(), b = flat ? v.clone().setY(0).normalize() : UP.clone(); if (flat && Math.abs(v.y) > .97) b.copy(cam.up).applyQuaternion(cam.quaternion).setY(0).normalize(); a.addScaledVector(me.n, -a.dot(me.n)).normalize(); b.addScaledVector(me.n, -b.dot(me.n)).normalize(); const d = a.multiplyScalar(jx).addScaledVector(b, jy), l = d.length() * .75 * dt; d.normalize();
        const from = me.hit.point.clone().addScaledVector(me.n, .12); ray.set(from, d); ray.far = l + .2; const block = ray.intersectObjects(solids, true)[0]; ray.far = 1; ray.set(from.addScaledVector(d, l).addScaledVector(me.n, .2), v.copy(me.n).negate()); const h = ray.intersectObjects(solids, true)[0]; ray.far = Infinity;
        if (flat) { const u = new T.Vector3(0, 1, 0).applyQuaternion(goal.quaternion), an = Math.atan2(u.clone().cross(d).dot(me.n), u.dot(d)); lead = Math.max(-38, Math.min(38, an * 57)); me.spin += an * (1 - Math.exp(-dt * 7)); place(); settle = 1; me.crawl = Math.min(1, l / dt / .75); } if (!block && h && h.distance < .5) { const n = h.face.normal.clone().transformDirection(h.object.matrixWorld); if (Math.abs(n.dot(me.n)) > .6 && !h.object.userData.no) { me.hit = h; place(); settle = 1; } } }
      const k = 1 - Math.exp(-dt * 13); root.position.lerp(goal.position, k); root.quaternion.slerp(goal.quaternion, k); if (me.crawl > .15) { step += dt * 8; slide(me.pose, step, lead); body.pose('slide', 1 - Math.exp(-dt * 12)); } else body.pose(me.pose, 1 - Math.exp(-dt * 11)); settle = Math.max(0, settle - dt); root.updateMatrixWorld(true); return move || settle > 0;
    }
    const sp = move ? Math.min(1, f) * me.speed : 0; v.setY(0).normalize(); w.crossVectors(v, UP); const wx = move ? (v.x * jy + w.x * jx) / f * sp : 0, wz = move ? (v.z * jy + w.z * jx) / f * sp : 0, e = 1 - Math.exp(-dt * 10); vel.x += (wx - vel.x) * e; vel.z += (wz - vel.z) * e;
    const x0 = me.pos.x, z0 = me.pos.z; me.pos.x += vel.x * dt; me.pos.z += vel.z * dt; push(me.pos); const y0 = me.pos.y, g = ground(me.pos.x, me.pos.z, me.pos.y), real = Math.hypot(me.pos.x - x0, me.pos.z - z0) / Math.max(dt, 1e-3);
    if (me.pos.y > g + .002 || fall < 0) { fall += 9.8 * dt; me.pos.y = Math.max(g, me.pos.y - fall * dt); if (fall < 0) { const t = Math.max(y0, roof(me.pos.x, me.pos.z, y0)); if (me.pos.y > t) { me.pos.y = t; fall = 0; } } if (me.pos.y === g) { land = Math.min(1, fall / 5); fall = 0; } } else if (me.pos.y < g) { me.pos.y = Math.min(g, me.pos.y + 3.2 * dt); fall = 0; } else fall = 0;
    if (move) me.yaw = Math.atan2(vel.x, vel.z); goal.quaternion.setFromAxisAngle(UP, me.yaw); goal.position.copy(me.pos); const k = 1 - Math.exp(-dt * 12); root.quaternion.slerp(goal.quaternion, k); root.position.x = me.pos.x; root.position.z = me.pos.z; root.position.y += (me.pos.y - root.position.y) * (1 - Math.exp(-dt * 26));
    me.air = me.pos.y > g + .06; const amp = me.amp = Math.min(1, real / 1.5); step += pace(real, dt); land = Math.max(0, land - dt * 4);
    if (move && !me.low) me.pose = 'stand'; if (me.low) { if (amp > .1) { crawl(step); body.pose('crawl', 1 - Math.exp(-dt * 14)); } else body.pose('prone', 1 - Math.exp(-dt * 12)); } else if (me.air) body.pose('jump', 1 - Math.exp(-dt * 16)); else if (land > .05) body.pose('crouch', 1 - Math.exp(-dt * 16 * land)); else if (move || amp > .12) { stride(step, amp); body.pose('walk', 1 - Math.exp(-dt * 18)); } else body.pose(me.pose, 1 - Math.exp(-dt * 11));
    root.updateMatrixWorld(true); const busy = move || real > .02 || fall > 0 || land > 0 || root.quaternion.angleTo(goal.quaternion) > .01; if (busy) settle = .6; settle = Math.max(0, settle - dt); return busy || settle > 0;
  };
  me.put = (x, z, y = 0) => { me.mode = 'walk'; me.low = false; me.pos.set(x, y, z); free(me.pos); me.pos.y = ground(me.pos.x, me.pos.z, y); vel.set(0, 0, 0); fall = 0; me.pose = 'stand'; root.position.copy(me.pos); root.quaternion.setFromAxisAngle(UP, me.yaw); body.pose('stand'); root.updateMatrixWorld(true); };
  // يرجع لمكانه بعد انقطاع: s حالة محفوظة [مكان، لفة، وضعية، لاصق]
  me.load = (s, pose) => { me.pose = pose; root.position.set(s[0], s[1], s[2]); root.quaternion.set(s[3], s[4], s[5], s[6]); root.updateMatrixWorld(true); if (s[8]) { goal.position.copy(root.position); goal.quaternion.copy(root.quaternion); goal.updateMatrixWorld(true); me.n.set(0, 0, 1).applyQuaternion(root.quaternion); me.center(w); ray.set(w, v.copy(me.n).negate()); ray.far = .6; me.hit = ray.intersectObjects(solids, true)[0]; ray.far = Infinity; me.mode = me.hit ? 'stick' : 'walk'; } if (me.mode === 'walk') me.put(s[0], s[2], s[1]); body.pose(pose); };
  // ينقز: يوصل نص متر، فيقدر يطلع على الطاولات والكنب
  me.jump = () => { if (me.mode !== 'walk' || fall < 0 || me.pos.y > ground(me.pos.x, me.pos.z, me.pos.y) + .03) return false; if (me.low && !me.lie(false)) return false; fall = -3.25; return true; };
  // ينسدح ويزحف تحت الطاولات. ما يوقف إذا فوقه شي
  me.lie = on => { if (on === me.low) return true; if (me.mode !== 'walk') return false; if (!on) { me.low = false; if (hit(me.pos)) { me.low = true; return false; } } me.low = on; me.pose = on ? 'prone' : 'stand'; settle = .8; return true; };
  const roof = (x, z, y) => { let t = H - .02; for (const b of blocks) if (b.y0 >= y + tall() - .03 && b.y0 < t && x > b.x0 - .12 && x < b.x1 + .12 && z > b.z0 - .12 && z < b.z1 + .12) t = b.y0; return t - tall() - .01; };
  // وضعية انسداح وهو واقف: ينسدح على الأرض اللي تحته، وراسه للجهة اللي قدامه
  me.floor = cam => { if (me.mode !== 'walk' || me.air) return false; ray.set(me.center(w), v.set(0, -1, 0)); ray.far = 1.4; const h = ray.intersectObjects(solids, true)[0]; ray.far = Infinity; if (!h || h.object.userData.no) return false; me.stick(h, cam); return true; };
  me.setPose = p => { me.pose = p; settle = .8; };
  return me;
}
