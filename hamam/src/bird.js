// The pigeon on screen: one skin, four coats, and every movement worked out from how it really moves (no clips).
import * as T from 'three'; import { makeGun, makeHat } from './props.js'; import { ARMS } from './arms.mjs';
const { sin, cos, PI, max, min, abs, exp, sqrt, atan2, acos } = Math, clamp = (x, a, b) => max(a, min(b, x)), lerp = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
let geo, low, bones, mats;
const DT = { '<f4': Float32Array, '|i1': Int8Array, '<u2': Uint16Array, '|u1': Uint8Array };
function read(bin) { const u = new Uint32Array(bin, 0, 1)[0], man = JSON.parse(new TextDecoder().decode(new Uint8Array(bin, 4, u))), at = 4 + u, get = k => { const [o, n, d] = man.a[k]; return new DT[d](bin, at + o, n); };
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(get('p'), 3)); geo.setAttribute('normal', new T.BufferAttribute(get('n'), 3, true)); geo.setAttribute('uv', new T.BufferAttribute(get('uv'), 2, true)); geo.setAttribute('skinIndex', new T.BufferAttribute(get('j'), 4)); geo.setAttribute('skinWeight', new T.BufferAttribute(get('w'), 4, true)); geo.setAttribute('iri', new T.BufferAttribute(get('r'), 1, true)); geo.setIndex(new T.BufferAttribute(get('i'), 1));
  geo.boundingSphere = new T.Sphere(new T.Vector3(0, .5, 0), 1.6); return [geo, man.bones]; }
export function loadBird(tex, bin, bin2) { [geo, bones] = read(bin); low = bin2 ? read(bin2)[0] : geo;
  mats = [0, 1, 2, 3].map(i => { const m = new T.MeshStandardMaterial({ map: tex['bird' + i], normalMap: tex.birdn, roughness: .72, metalness: 0 }); m.normalScale.set(.55, .55);
    m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float iri; varying float vIri;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvIri = iri;');
      // neck feathers turn from green to violet with the angle you look from
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vIri;').replace('#include <opaque_fragment>', 'float fz = 1. - abs(dot(normal, normalize(vViewPosition))); vec3 sh = mix(vec3(.05,.40,.31), vec3(.44,.16,.42), smoothstep(.12,.62,fz)); outgoingLight = mix(outgoingLight, outgoingLight * .72 + sh * (.03 + .34 * dot(reflectedLight.directDiffuse, vec3(.6))), vIri * .75);\n#include <opaque_fragment>'); };
    return m; });
}
export const birdMats = () => mats;
const L1 = Math.hypot(.125, .035), L2 = Math.hypot(.2, .035), REST1 = atan2(-.035, .125), REST2 = atan2(.035, .2);
// ground covered by two steps: longer when faster, so the legs never blur (about 3 strides a second walking, 4 running)
const strideAt = v => .34 + .28 * sm(.1, 1.8, v) + .64 * sm(1.8, 5.2, v);
const proto = {}, copy = (k, f) => { const p = proto[k] ||= f(), c = p.clone(); c.tip = p.tip; return c; };
export function makeBird(coat = 0) {
  const b = {}, list = []; for (const x of bones) { const o = new T.Bone(); o.name = x.n; const p = x.p < 0 ? [0, 0, 0] : bones[x.p].at; o.position.set(x.at[0] - p[0], x.at[1] - p[1], x.at[2] - p[2]); if (x.p >= 0) list[x.p].add(o); list.push(o); b[x.n] = o; }
  const rest = list.map(o => o.position.clone()), sk = new T.Skeleton(list, bones.map(x => new T.Matrix4().makeTranslation(-x.at[0], -x.at[1], -x.at[2]))), mesh = new T.SkinnedMesh(geo, mats[coat]); mesh.add(b.root); mesh.bind(sk, new T.Matrix4()); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = true; mesh.boundingSphere = geo.boundingSphere; mesh.rotation.order = 'YXZ';
  // eased state
  const e = { ph: Math.random() * 6, walk: 0, peck: 0, pk: 0, air: 0, open: 0, flap: Math.random() * 6, pitch: 0, bank: 0, ly: 0, lp: 0, arm: 0, dead: 0, puff: 0, sp: 0, py: 0, fold: 1, crouch: 0, glide: 0, coo: 0, dt: 0, dx: 0, dz: 1, ac: 0, vf: 0, hl: 0, tuck: 0, flare: 0, sq: 0, sv: 0, was: 0, lv: 0 };
  const me = { mesh, bone: b, e, coat, far(v) { const g = v ? low : geo; if (mesh.geometry !== g) mesh.geometry = g; }, setCoat(c) { me.coat = c; mesh.material = mats[c]; },
    // hat and gun exist only once they are needed
    wear(hat, w) { if (hat && !me.hat) { me.hat = copy('hat', makeHat); b.head.add(me.hat); me.hold = new T.Group(); mesh.add(me.hold); } if (!me.hat) return; if (me.hat.visible !== hat) { me.hat.visible = hat; if (hat) e.pop = 1; } if (w !== me.w) { if (me.gun) me.gun.visible = false; me.w = w; me.gun = null; if (w && w !== 0) { const k = 'g' + w; me[k] ||= (() => { const g = copy(w, () => makeGun(ARMS[w].id)); me.hold.add(g); return g; })(); me.gun = me[k]; me.gun.visible = true; } } },
    snap() { e.walk = e.peck = e.air = e.open = e.dead = e.dt = e.pitch = e.bank = e.tuck = e.flare = e.sq = e.sv = e.ac = e.hl = e.was = 0; },
    // s: {sp speed, fx fz which way it moves as seen by the bird, turn rate, air, vy, h height above what is under it, peck 0..1, ly look yaw, lp look pitch, aim, ap aim pitch, dead, coo}
    pose(s, dt) {
      const k = r => 1 - exp(-dt * r), E = e; dt = min(dt, .1);
      E.sp += (s.sp - E.sp) * k(12); E.air += ((s.air ? 1 : 0) - E.air) * k(11); const tn = s.turn || 0, loco = !s.air && !s.dead; E.walk += ((loco && (s.sp > .12 || abs(tn) > 1.1) ? 1 : 0) - E.walk) * k(13); E.peck += ((s.peck || 0) - E.peck) * k(s.peck > E.peck ? 17 : 12); E.arm += ((s.aim ? 1 : 0) - E.arm) * k(13); E.dt = s.dead ? E.dt + dt : 0; E.dead = s.dead ? sm(-.1, .44, E.dt) : 0; E.coo += ((s.coo ? 1 : 0) - E.coo) * k(6); E.puff += ((s.puff || 0) - E.puff) * k(4);
      E.ly += ((s.ly || 0) - E.ly) * k(16); E.lp += ((s.lp || 0) - E.lp) * k(16); 
      // which way the feet go, how hard it speeds up or brakes, and the head going into the turn before the body
      if (s.sp > .3) { E.dx += ((s.fx || 0) - E.dx) * k(13); E.dz += ((s.fz ?? 1) - E.dz) * k(13); } const vf = s.sp * (s.fz ?? 1); E.ac += ((loco ? clamp((vf - E.vf) / max(dt, .004), -26, 26) : 0) - E.ac) * k(9); E.vf = vf; E.hl += ((loco ? clamp(tn * .11, -.75, .75) * (1 - E.arm) : 0) - E.hl) * k(11); const lyr = clamp(E.ly * (1 - E.walk * .6) + E.hl, -1.15, 1.15);
      // feet out and wings braking just before the ground, then the knees take the weight
      const near = s.air && s.vy < -.3 && (s.h ?? 9) < 1.8; E.flare += ((near ? 1 : 0) - E.flare) * k(near ? 11 : 9); E.tuck += ((s.air && !near ? 1 : 0) - E.tuck) * k(near ? 12 : s.air ? 5.5 : 16); if (s.air) E.lv = s.vy; if (E.was && !s.air) E.sv -= min(4.2, 1.4 + abs(E.lv) * .8); E.was = s.air ? 1 : 0; for (let i = 0; i < 4; i++) { const h = dt / 4; E.sv += (-E.sq * 480 - E.sv * 27) * h; E.sq = clamp(E.sq + E.sv * h, -.13, .03); }
      const drv = max(s.sp, loco ? min(1.5, abs(tn) * .2) : 0), stride = strideAt(max(E.sp, drv * .8)); E.ph += drv * dt / stride * 2 * PI; const w = E.walk * (1 - E.air) * (1 - E.dead), run = sm(2.4, 4.8, E.sp), duty = lerp(.60, .40, run), amp = stride * duty * .5 * min(1, E.sp / max(drv, .1));
      for (let i = 0; i < list.length; i++) { list[i].position.copy(rest[i]); }
      // --- air: beat hard while climbing, hold the wings out while gliding down
      const up = s.air ? clamp((s.vy + 3) / 5, 0, 1) : 0, hz = s.air ? clamp(s.sp / 9, 0, 1) : 0; E.glide += (((s.air && s.vy < -1.4 && s.sp > 3.5) ? 1 : 0) - E.glide) * k(5); const beat = max(1 - E.glide, E.flare); E.flap += dt * lerp(29, 42, max(up, E.flare)) * (.15 + .85 * beat); const fl = sin(E.flap), fl2 = sin(E.flap - 1.05), A = lerp(.95, 1.15, up) * beat;
      const openT = max(E.air, 0) > .12 || s.dead && E.dead < .8 ? 1 : 0; E.open += (openT - E.open) * k(openT ? 26 : 16);
      const op = max(E.open, E.dead * .75), fo = op > .5 ? .001 : 1;
      for (const [q, sg] of [['L', 1], ['R', -1]]) { const own = q === 'R' && E.arm > .04 && E.air < .5 && !s.dead; b['fold' + q].scale.setScalar(own ? .001 : fo); const a = b['arm' + q], h = b['hand' + q], sc = own ? lerp(.3, .62, E.arm) : op > .5 ? lerp(.35, 1, sm(.5, 1, op)) : .001; a.scale.setScalar(sc); a.rotation.order = 'YZX';
        if (own) { a.rotation.set(-1.25 * E.arm, -sg * 1.28 * E.arm, sg * -.42); h.rotation.set(0, sg * .5, sg * -.35); h.scale.set(.72, 1, .55); }
        else { h.scale.setScalar(1); const d = E.dead; a.rotation.set(lerp(-.12 - .35 * cos(E.flap) * A * (1 - d), 0, d), sg * lerp(lerp(.12, -.10, hz), .35, d), sg * lerp(.10 + fl * A + E.glide * .16, -.12, d)); h.rotation.set(0, sg * lerp((.28 - .28 * cos(E.flap)) * -beat * .9 + E.glide * -.10, -.3, d), sg * lerp((fl2 * .62 - .12) * A - E.glide * .06, -.15, d)); } }
      // --- body
      const bob = sin(E.ph * 2) * lerp(.012, .034, run) * w, lean = clamp(E.ac * .013, -.24, .22) * (1 - E.peck), airP = lerp(lerp(-.55, .30, hz) - clamp(s.vy * .06, 0, .32) * hz + clamp(-s.vy * .035, 0, .2) * hz, -.66, E.flare);
      E.pitch += (((s.air ? airP : 0)) - E.pitch) * k(8); E.bank += ((s.air ? clamp(-tn * .24, -.85, .85) : clamp(-tn * E.sp * .012, -.22, .22)) - E.bank) * k(6);
      const P = 1.02, pk = E.peck, bp = E.pitch + pk * P + run * w * .22 + lean + E.arm * (1 - pk) * -.16 * (1 - E.air) + E.coo * .10, sway = sin(E.ph) * .055 * w * (1 - run * .5);
      b.body.rotation.order = 'YXZ'; b.body.rotation.set(bp, sway * .5 - lyr * .0, E.bank + sin(E.ph) * .045 * w); b.body.position.y += bob - lerp(.038, .056, run) * w - .012 * pk + E.sq; b.body.position.x += sin(E.ph) * .016 * w; const puff = 1 + E.puff * .05 + E.coo * .045 * (.5 + .5 * sin(E.flap * .35)); b.body.scale.set(puff, 1 + (puff - 1) * .5, 1);
      // --- neck: the head stays still in the world, then snaps forward, twice a stride
      const st = ((E.ph / PI) % 1 + 1) % 1, thrust = st < .62 ? 1 - st / .62 * 2 : -1 + 2 * sm(.62, 1, st), hb = thrust * .30 * w * (1 - run * .7) * min(1, E.sp / .8) * (1 - pk), aL = E.arm * (1 - pk) * .06;
      const pd = s.pp === undefined ? 0 : s.pp, dip = pk * (1 - .16 * pd), hz2 = E.air * lerp(.35, .95, hz), hp = -E.pitch - E.arm * 0, lk = E.lp * (1 - pk);
      b.neck.rotation.order = b.neck2.rotation.order = b.head.rotation.order = 'YXZ';
      b.neck.rotation.set(hb * .9 + run * w * .16 + dip * .92 + hz2 * .85 + aL + E.dead * .95, lyr * .30, 0); b.neck2.rotation.set(hb * .5 + dip * .55 - hz2 * .10 - lk * .25 + E.dead * .55, lyr * .32, 0); b.head.rotation.set(-hb * 1.4 + dip * .02 - hz2 * .75 + hp * (1 - hz2 * .4) * (1 - pk) - lk * .75 - (run * w * .36 + lean) * (1 - pk) + E.arm * .10 - E.coo * -.35, lyr * .38, (s.tilt || 0) * (1 - pk) * .5);
      if (E.coo > .02) b.neck.scale.setScalar(1 + E.coo * .16 * (.6 + .4 * sin(E.flap * .35))); else b.neck.scale.setScalar(1);
      b.tail.rotation.set(E.flare * .35 - lean * .5 - E.air * lerp(.35, -.05, hz) - pk * .30 + bob * 2 + E.coo * .4, 0, 0); const fan = 1 + E.air * lerp(1.25, .35, hz * (1 - E.flare)) + E.dead * .4 + E.coo * .5; b.tail.scale.set(fan, 1, 1);
      // --- legs: the standing foot stays where it is on the ground
      for (const [q, sg] of [['L', 0], ['R', PI]]) { const f = (((E.ph + sg) / (2 * PI)) % 1 + 1) % 1; let fz, fy = 0, toe = 0; if (f < duty) fz = lerp(amp, -amp, f / duty); else { const u = (f - duty) / (1 - duty); fz = lerp(-amp, amp, u * u * (3 - 2 * u)); fy = sin(PI * u) * lerp(.08, .15, run); toe = sin(PI * min(1, u * 1.25)) * .75; }
        fz *= w; fy *= w; toe *= w; const air = max(E.tuck, E.dead * .8); const hx = b['leg' + q], sx = b['shin' + q], ft = b['foot' + q]; // hip in root space after the body moved
        const by = b.body.position.y, bz = b.body.position.z, oy = rest[12].y, oz = rest[12].z, c = cos(bp), sn = sin(bp), hy = by + oy * c - oz * sn, hzz = bz + oy * sn + oz * c, ty = .035 + fy, tz = -.02 + fz * E.dz + E.flare * .11; let dy = ty - hy, dz = tz - hzz, d = min(Math.hypot(dy, dz), (L1 + L2) * .999), a0 = atan2(dz, -dy), ca = acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), t1 = a0 - ca, ky = -cos(t1) * L1, kz = sin(t1) * L1, dl = Math.hypot(dy, dz) || 1, ey = dy / dl * d, ez = dz / dl * d, t2 = atan2(ez - kz, -(ey - ky));
        let r1 = -(t1 - REST1) , r2 = -(t2 - REST2); // world angles about x
        r1 = lerp(r1, bp + .75, air); r2 = lerp(r2, bp + 1.55, air); hx.rotation.x = r1 - bp; hx.rotation.z = Math.atan(fz * E.dx * 3.3) * (1 - air); sx.rotation.x = r2 - r1; ft.rotation.x = lerp(-r2 + toe, .9, air); }
      if (me.hat) { E.pop = max(0, (E.pop || 0) - dt * 5); me.hat.scale.setScalar(1 + sin((1 - E.pop) * PI) * .35); E.kick = max(0, (E.kick || 0) - dt * 7); const k1 = E.kick * E.kick; me.hold.visible = E.arm > .35; me.hold.position.set(-.255 - .02 * E.air, b.body.position.y + .06 + (1 - E.arm) * -.25 + bob, .235 + (1 - E.arm) * -.12 - k1 * .07); me.hold.rotation.set(-(s.lp || 0) - k1 * .42 + (E.load || 0) * .7, 0, (E.load || 0) * .5); }
      // --- knocked out: flat on its back
      mesh.rotation.z = 0; if (E.dead > .001) { const d = E.dead, t = E.dt; b.root.rotation.z = d * PI * .97 + sin(t * 13) * .10 * exp(-t * 4) * d; b.root.rotation.x = -sin(d * PI) * .35; b.root.position.y = d * .655 + .40 * sin(PI * min(1, t / .44)) + .06 * sin(PI * clamp((t - .44) / .2, 0, 1)); } else { b.root.rotation.z = b.root.rotation.x = 0; b.root.position.y = 0; }
    } };
  return me;
}
