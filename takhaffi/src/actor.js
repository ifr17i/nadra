// لاعب على الشاشة: أنا، أو بوت، أو جوال ثاني
import * as T from 'three';
import { POSES } from './kit/poses.js'; import { onFace, blob } from './light.js'; import { man, stride, pace, crawl, slide } from './walk.js'; import { unpack } from './kit/paint.js';
import { cuffs } from './fx.js';
export const PK = Object.keys(POSES).filter(k => k !== 'walk');
const v = new T.Vector3(), q = new T.Quaternion(), ray = new T.Raycaster(), UP = new T.Vector3(0, 1, 0);
export function makeActor(kit, world, scene, { id, name, own }) {
  const body = kit.make(), root = body.root, m = body.mesh.material, u = m.u, sh = blob(); scene.add(root, sh); body.mesh.castShadow = false; const queue = []; let probe = 0, still = 9, face = '', step = 0, k0 = 0, dirty = false;
  const a = { id, name, kit, body, root, sh, cop: false, show: true, me: own ? man(body, world) : null, net: null, eye: { p: new T.Vector3(), yaw: 0, pitch: 0 }, pts: 0, moving: 0, out: null,
    // الحالة اللي تنرسل: مكان الجذر ولفته، ووضعيته، ووين يناظر
    state() { const r = n => Math.round(n * 1000) / 1000, M = a.me; return [r(root.position.x), r(root.position.y), r(root.position.z), r(root.quaternion.x), r(root.quaternion.y), r(root.quaternion.z), r(root.quaternion.w), PK.indexOf(M.mode === 'walk' && M.air ? 'jump' : M.pose), M.mode === 'stick' ? 1 : 0, r(M.amp), r(a.eye.yaw), r(a.eye.pitch), r(a.eye.p.x), r(a.eye.p.y), r(a.eye.p.z)]; },
    recv(s) { const first = !a.net; a.net = s; a.eye.yaw = s[10]; a.eye.pitch = s[11]; a.eye.p.set(s[12], s[13], s[14]); if (first || v.set(s[0], s[1], s[2]).distanceTo(root.position) > 2.5) { root.position.set(s[0], s[1], s[2]); root.quaternion.set(s[3], s[4], s[5], s[6]); } },
    get stuck() { return a.held ? a.spot.stuck : a.me ? a.me.mode === 'stick' : !!a.net?.[8]; }, get pose() { return a.held ? a.spot.pose : a.me ? a.me.pose : PK[a.net?.[7] ?? 0] || 'stand'; },
    center: o => root.localToWorld(o.set(0, .6, 0)),
    // صبغ جاي من جوال ثاني: نرسمه شوي شوي
    paint(buf) { for (const d of unpack(buf)) queue.push(d); }, wipe() { queue.length = 0; body.clear(); }, cut(n) { const log = body.log.concat(queue).slice(0, n); queue.length = 0; body.clear(); queue.push(...log); },
    flush(max = 1e9) { const t = performance.now(); while (queue.length && performance.now() - t < max) body.dab(queue.shift()); return queue.length; }, get queue() { return queue; },
    // مكانه اللي انمسك فيه بصبغه، ينعرض وقت الكشف
    spot: null, held: false, mark() { a.flush(); a.spot = { p: root.position.clone(), q: root.quaternion.clone(), pose: a.pose, stuck: a.stuck, px: body.px.slice() }; }, reveal() { if (!a.spot) return; a.setCop(false); body.px.set(a.spot.px); body.tex.needsUpdate = true; a.held = true; },
    // يدخل غرفته قبل البحث، ويرجع للماب إذا بدأ
    enter(den) { if (a.out) return; a.out = a.me; a.me = man(body, den); a.me.yaw = 0; a.me.put(.1, .2); }, leave(x, z) { if (!a.out) return; a.me = a.out; a.out = null; a.me.yaw = Math.atan2(-x, -z || -.001); a.me.put(x, z); a.me.speed = a.cop ? 2.35 : 1.95; },
    // الشرطي يبقى برسمته، وتنعرفه من الكلبشات بيده
    setCop(on) { if (on === a.cop) return; a.cop = on; if (on && !a.prop) { const c = a.prop = cuffs(), h = body.bones.handR; body.pose('stand'); root.updateMatrixWorld(true); c.scale.setScalar(.8); c.position.copy(h.worldToLocal(root.localToWorld(v.set(-.175, .40, .05).clone()))); c.quaternion.copy(h.getWorldQuaternion(q).invert().multiply(root.getWorldQuaternion(new T.Quaternion()))).multiply(new T.Quaternion().setFromEuler(new T.Euler(0, 1.2, 1.4))); h.add(c); } if (a.prop) a.prop.visible = on; if (a.me?.low) a.me.lie(false); if (a.me) a.me.speed = on ? 2.35 : 1.95; },
    update(dt, seeMe = true) {
      if (a.held) { root.position.copy(a.spot.p); root.quaternion.copy(a.spot.q); body.pose(a.spot.pose); root.updateMatrixWorld(true); a.moving = 0; }
      else if (!a.me && a.net) { const s = a.net, k = 1 - Math.exp(-dt * 12); v.set(s[0], s[1], s[2]); const d0 = root.position.clone(); root.position.lerp(v, k); q.set(s[3], s[4], s[5], s[6]); root.quaternion.slerp(q, k); const real = Math.hypot(root.position.x - d0.x, root.position.z - d0.z) / Math.max(dt, 1e-3); a.moving += (real - a.moving) * .3; if (s[8] && a.moving > .12 && Math.abs(v.set(0, 0, 1).applyQuaternion(root.quaternion).y) > .8) { step += dt * 8; slide(a.pose, step, 0); body.pose('slide', 1 - Math.exp(-dt * 12)); } else if (!s[8] && a.moving > .15 && a.pose === 'prone') { step += pace(a.moving, dt); crawl(step); body.pose('crawl', 1 - Math.exp(-dt * 14)); } else if (!s[8] && a.moving > .15 && a.pose !== 'jump') { step += pace(a.moving, dt); stride(step, Math.min(1, a.moving / 1.5)); body.pose('walk', 1 - Math.exp(-dt * 18)); } else body.pose(a.pose, 1 - Math.exp(-dt * 11)); root.updateMatrixWorld(true); }
      else if (a.me) a.moving = a.me.mode === 'walk' ? a.me.amp * 1.95 : 0;
      a.flush(3); const st = a.stuck; still = a.moving > .1 ? 0 : still + dt; root.visible = a.show && seeMe; sh.visible = root.visible;
      if (st) { const n = v.set(0, 0, 1).applyQuaternion(root.quaternion).clone(), key = [root.position.x, root.position.y, root.position.z, root.quaternion.x, root.quaternion.y].map(x => x.toFixed(2)).join(); if (key !== face) { face = key; a.center(ray.ray.origin).addScaledVector(n, .1); ray.ray.direction.copy(n).negate(); ray.near = 0; ray.far = .6; const h = world.probe.best(ray.intersectObjects(world.solids, true)); u.uN.value.copy(n); dirty = !!h && onFace(m, h, world); } } else face = '';
      k0 += ((st && dirty ? 1 : 0) - k0) * (1 - Math.exp(-dt * 9)); u.uK.value = k0 > .995 ? 1 : k0;
      if (a.out) u.uP.value.set(.98, .97, .93); else if (k0 < .99 && probe++ % 8 === 0) world.probe(root.position, u.uP.value);
      // ظل خفيف تحت الماشي بس. الواقف واللاصق ما لهم ظل
      if (sh.visible) { const o = Math.max(0, 1 - still * 2.2) * (st ? 0 : 1); sh.material.opacity = o * .8; sh.visible = o > .02; if (sh.visible) sh.position.set(root.position.x, a.me ? a.me.pos.y + .024 : root.position.y + .024, root.position.z); }
    },
    glow(x) { u.uG.value = x; }, dispose() { scene.remove(root, sh); body.tex.dispose(); body.mesh.skeleton.dispose(); m.dispose(); sh.geometry.dispose(); sh.material.dispose();  } };
  return a;
}
