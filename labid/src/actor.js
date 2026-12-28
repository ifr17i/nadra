// لاعب على الشاشة: أنا، أو بوت، أو جوال ثاني
import * as T from 'three';
import { POSES } from './kit/poses.js'; import { onFace, blob } from './light.js'; import { man, stride, pace, crawl, slide } from './walk.js'; import { unpack } from './kit/paint.js';
export const PK = Object.keys(POSES).filter(k => k !== 'walk');
const v = new T.Vector3(), q = new T.Quaternion(), ray = new T.Raycaster(), UP = new T.Vector3(0, 1, 0);
const copMat = {}; const cm = (c, o) => copMat[c] ||= new T.MeshLambertMaterial({ color: c, ...o });
// قبعة الشرطي
function cap() { const g = new T.Group(), add = (geo, c, x, y, z, rx = 0) => { const m = new T.Mesh(geo, cm(c)); m.position.set(x, y, z); m.rotation.x = rx; g.add(m); }; add(new T.CylinderGeometry(.128, .132, .055, 24), '#131a2c', 0, 0, 0); add(new T.CylinderGeometry(.185, .13, .065, 28), '#24365f', 0, .058, 0, -.06); add(new T.CylinderGeometry(.17, .185, .018, 28), '#2c4070', 0, .099, .003, -.06); const vz = new T.CylinderGeometry(.13, .15, .014, 24, 1, false, -1.15, 2.3); add(vz, '#0b0e16', 0, -.018, .055, .3); add(new T.CylinderGeometry(.03, .024, .016, 6), '#e8bb4a', 0, .055, .152, Math.PI / 2 - .25); add(new T.CylinderGeometry(.135, .135, .012, 24), '#e8bb4a', 0, .024, 0); return g; }
export function makeActor(kit, world, scene, { id, name, own }) {
  const body = kit.make(), root = body.root, m = body.mesh.material, u = m.u, sh = blob(); scene.add(root, sh); body.mesh.castShadow = false; const queue = []; let probe = 0, still = 9, face = '', step = 0, k0 = 0, dirty = false;
  const a = { id, name, body, root, sh, cop: false, show: true, me: own ? man(body, world) : null, net: null, eye: { p: new T.Vector3(), yaw: 0, pitch: 0 }, pts: 0, moving: 0,
    // الحالة اللي تنرسل: مكان الجذر ولفته، ووضعيته، ووين يناظر
    state() { const r = n => Math.round(n * 1000) / 1000, M = a.me; return [r(root.position.x), r(root.position.y), r(root.position.z), r(root.quaternion.x), r(root.quaternion.y), r(root.quaternion.z), r(root.quaternion.w), PK.indexOf(M.mode === 'walk' && M.air ? 'jump' : M.pose), M.mode === 'stick' ? 1 : 0, r(M.amp), r(a.eye.yaw), r(a.eye.pitch), r(a.eye.p.x), r(a.eye.p.y), r(a.eye.p.z)]; },
    recv(s) { const first = !a.net; a.net = s; a.eye.yaw = s[10]; a.eye.pitch = s[11]; a.eye.p.set(s[12], s[13], s[14]); if (first || v.set(s[0], s[1], s[2]).distanceTo(root.position) > 2.5) { root.position.set(s[0], s[1], s[2]); root.quaternion.set(s[3], s[4], s[5], s[6]); } },
    get stuck() { return a.held ? a.spot.stuck : a.me ? a.me.mode === 'stick' : !!a.net?.[8]; }, get pose() { return a.held ? a.spot.pose : a.me ? a.me.pose : PK[a.net?.[7] ?? 0] || 'stand'; },
    center: o => root.localToWorld(o.set(0, .6, 0)),
    // صبغ جاي من جوال ثاني: نرسمه شوي شوي
    paint(buf) { for (const d of unpack(buf)) queue.push(d); }, wipe() { queue.length = 0; body.clear(); if (a.cop) uniform(); }, cut(n) { const log = body.log.concat(queue).slice(0, n); queue.length = 0; body.clear(); queue.push(...log); },
    flush(max = 1e9) { const t = performance.now(); while (queue.length && performance.now() - t < max) body.dab(queue.shift()); return queue.length; }, get queue() { return queue; },
    // مكانه اللي انمسك فيه بصبغه، ينعرض وقت الكشف
    spot: null, held: false, mark() { a.flush(); a.spot = { p: root.position.clone(), q: root.quaternion.clone(), pose: a.pose, stuck: a.stuck, px: body.px.slice() }; }, reveal() { if (!a.spot) return; a.setCop(false); body.px.set(a.spot.px); body.tex.needsUpdate = true; a.held = true; },
    setCop(on) { if (on === a.cop) return; a.cop = on; queue.length = 0; body.clear(); if (on) { uniform(); if (!a.cap) { a.cap = cap(); const h = body.bones.head; body.pose('stand'); root.updateMatrixWorld(true); const top = body.top ||= topOf(); a.cap.position.copy(h.worldToLocal(root.localToWorld(v.set(0, top - .045, 0).clone()))); a.cap.quaternion.copy(h.getWorldQuaternion(q).invert().multiply(root.getWorldQuaternion(new T.Quaternion()))); h.add(a.cap); } } if (a.cap) a.cap.visible = on; if (a.me?.low) a.me.lie(false); if (a.me) a.me.speed = on ? 2.35 : 1.95; },
    update(dt, seeMe = true) {
      if (a.held) { root.position.copy(a.spot.p); root.quaternion.copy(a.spot.q); body.pose(a.spot.pose); root.updateMatrixWorld(true); a.moving = 0; }
      else if (!a.me && a.net) { const s = a.net, k = 1 - Math.exp(-dt * 12); v.set(s[0], s[1], s[2]); const d0 = root.position.clone(); root.position.lerp(v, k); q.set(s[3], s[4], s[5], s[6]); root.quaternion.slerp(q, k); const real = Math.hypot(root.position.x - d0.x, root.position.z - d0.z) / Math.max(dt, 1e-3); a.moving += (real - a.moving) * .3; if (s[8] && a.moving > .12 && Math.abs(v.set(0, 0, 1).applyQuaternion(root.quaternion).y) > .8) { step += dt * 8; slide(a.pose, step, 0); body.pose('slide', 1 - Math.exp(-dt * 12)); } else if (!s[8] && a.moving > .15 && a.pose === 'prone') { step += pace(a.moving, dt); crawl(step); body.pose('crawl', 1 - Math.exp(-dt * 14)); } else if (!s[8] && a.moving > .15 && a.pose !== 'jump') { step += pace(a.moving, dt); stride(step, Math.min(1, a.moving / 1.5)); body.pose('walk', 1 - Math.exp(-dt * 18)); } else body.pose(a.pose, 1 - Math.exp(-dt * 11)); root.updateMatrixWorld(true); }
      else if (a.me) a.moving = a.me.mode === 'walk' ? a.me.amp * 1.95 : 0;
      a.flush(3); const st = a.stuck; still = a.moving > .1 ? 0 : still + dt; root.visible = a.show && seeMe; sh.visible = root.visible;
      if (st) { const n = v.set(0, 0, 1).applyQuaternion(root.quaternion).clone(), key = [root.position.x, root.position.y, root.position.z, root.quaternion.x, root.quaternion.y].map(x => x.toFixed(2)).join(); if (key !== face) { face = key; a.center(ray.ray.origin).addScaledVector(n, .1); ray.ray.direction.copy(n).negate(); ray.near = 0; ray.far = .6; const h = world.probe.best(ray.intersectObjects(world.solids, true)); u.uN.value.copy(n); dirty = !!h && onFace(m, h, world); } } else face = '';
      k0 += ((st && dirty ? 1 : 0) - k0) * (1 - Math.exp(-dt * 9)); u.uK.value = k0 > .995 ? 1 : k0;
      if (k0 < .99 && probe++ % 8 === 0) world.probe(root.position, u.uP.value);
      // ظل خفيف تحت الماشي بس. الواقف واللاصق ما لهم ظل
      if (sh.visible) { const o = Math.max(0, 1 - still * 2.2) * (st ? 0 : 1); sh.material.opacity = o * .8; sh.visible = o > .02; if (sh.visible) sh.position.set(root.position.x, a.me ? a.me.pos.y + .024 : root.position.y + .024, root.position.z); }
    },
    glow(x) { u.uG.value = x; }, dispose() { scene.remove(root, sh); body.tex.dispose(); body.mesh.skeleton.dispose(); m.dispose(); sh.geometry.dispose(); sh.material.dispose(); if (a.cap) a.cap.traverse(o => o.geometry?.dispose()); } };
  function topOf() { let t = 0; const P = body.mesh.geometry.attributes.position; for (let i = 0; i < P.count; i++) t = Math.max(t, P.getY(i)); return t; }
  // بدلة الشرطي مصبوغة على الجسم نفسه
  function uniform() { const { L, pos } = kit, px = body.px; for (const k of L) { const x = Math.abs(pos[k * 3]), y = pos[k * 3 + 1], z = pos[k * 3 + 2]; let c = [245, 245, 245]; if (y < .075) c = [24, 26, 34]; else if (y < .5 && x < .24) c = [30, 42, 74]; else if (y < .54 && x < .2) c = Math.abs(x) < .035 && z > 0 ? [232, 187, 74] : [20, 22, 30]; else if (y < (x > .075 ? .9 : .845) && x < .36) { c = [44, 66, 122]; if (z > .02 && x < .012) c = [30, 42, 74]; if (z > .03 && pos[k * 3] > .05 && pos[k * 3] < .1 && y > .72 && y < .77) c = [232, 187, 74]; } px[k * 4] = c[0]; px[k * 4 + 1] = c[1]; px[k * 4 + 2] = c[2]; } body.tex.needsUpdate = true; }
  return a;
}
