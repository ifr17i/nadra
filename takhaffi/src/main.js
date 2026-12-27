// لعبة التخفّي، الخطوة 1: غرفة وشخصية تمشي وتتشكل وتلصق وتنصبغ.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { bodyKit, pick, tidy } from './kit/paint.js';
import { room, lights, W as RW, D as RD, H as RH } from './room.js';
import { man } from './walk.js';
import glb from './body.glb';

const $ = i => document.getElementById(i), app = $('app'), cv = $('cv'), clamp = (x, a, b) => Math.max(a, Math.min(b, x)), V = (x, y, z) => new T.Vector3(x, y, z);
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem('tk-' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('tk-' + k, JSON.stringify(v)); } catch {} } };

// ——— الشاشة: دايم بالعرض. إذا الجوال واقف: نطلب منه يلفه، أو نرسم اللعبة على جنب إذا طلب ———
let W = 956, H = 440, side = false, sideW = 0; const P = e => side ? [e.clientY, sideW - e.clientX] : [e.clientX, e.clientY];
const gl = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; gl.toneMapping = T.ACESFilmicToneMapping;
let dpr = Math.min(devicePixelRatio || 1, 2); const scene = new T.Scene(), cam = new T.PerspectiveCamera(52, 2, .04, 40); scene.background = new T.Color(0x2b2420);

// ——— المكان واللاعب ———
const world = room(); scene.add(world.root); lights(scene);
const kit = bodyKit(await new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset, glb.byteOffset + glb.byteLength), '')), body = kit.make(); scene.add(body.root); const me = man(body, world); me.pos.set(-.3, 0, .9); body.root.position.copy(me.pos);
// كاميرا: yaw وpitch وبُعد. ما ترجع لحالها أبد
const view = { yaw: Math.PI, pitch: -.2, d: 2.7, now: 2.7, at: V(-.3, 1.2, .9) };
const look = V(0, 0, 0), dir = V(0, 0, 0), ray = new T.Raycaster(), tmp = V(0, 0, 0);
// قريب: الجسم بالنص عشان ينصبغ. بعيد: الراس تحت النص عشان الجدار يبان
const focus = o => { me.center(o); const far = T.MathUtils.smoothstep(view.d, 1.5, 2.6); if (me.mode === 'walk') { o.copy(me.pos); o.y = body.root.position.y + .62 + far * .62; } else o.addScaledVector(me.n, .12); return o; };
const facing = (y, p, o) => o.set(Math.sin(y) * Math.cos(p), Math.sin(p), Math.cos(y) * Math.cos(p));
const room4 = (from, y, p) => { facing(y, p, dir).negate(); ray.set(from, dir); ray.near = 0; ray.far = view.d + .3; const h = ray.intersectObjects(world.solids, true)[0]; ray.far = Infinity; return h ? Math.max(.12, h.distance - .16) : view.d; };
function aimCam(dt) {
  focus(tmp); view.at.lerp(tmp, 1 - Math.exp(-dt * 14)); const free = room4(view.at, view.yaw, view.pitch); view.now += (Math.min(free, view.d) - view.now) * (free < view.now ? 1 - Math.exp(-dt * 30) : 1 - Math.exp(-dt * 7));
  facing(view.yaw, view.pitch, look); cam.position.copy(view.at).addScaledVector(look, -view.now); cam.lookAt(view.at); cam.updateMatrixWorld();
}
// سحب يمين يوريك يمين، وسحب فوق يوريك فوق. اللفة اللي تدخل الكاميرا بالجدار ما تنقبل
function turn(dx, dy) { const s = 3.4 / H, y = view.yaw - dx * s, p = clamp(view.pitch - dy * s, -1.35, 1.35), was = room4(view.at, view.yaw, view.pitch), ok2 = (a, b) => { const r = room4(view.at, a, b); return r > .5 || r >= was - .001; }; if (ok2(y, view.pitch)) view.yaw = y; if (ok2(view.yaw, p)) view.pitch = p; wake(); }

// ——— الصبغ ———
let col = null, r = LS.get('r', .05), recent = []; const snaps = [], queue = []; let strokeOn = false;
const nd = V(0, 0, 0), toRay = (x, y) => { nd.set(x / W * 2 - 1, 1 - y / H * 2, 0); ray.setFromCamera(nd, cam); return ray; };
const onBody = (x, y) => { const h = body.hit(toRay(x, y)); return h?.p ? h : null; };
// الإصبع عريض: إذا لمس جنب الجسم بشوي يعتبر صبغ، مب لف كاميرا
const near = (x, y) => { if (onBody(x, y)) return true; for (let i = 0; i < 8; i++) if (onBody(x + Math.cos(i * .785) * 20, y + Math.sin(i * .785) * 20)) return true; return false; };
const pxr = d => r / d * H / (2 * Math.tan(cam.fov * Math.PI / 360));
function begin(x, y) { snaps.push({ px: body.px.slice(), n: body.log.length, ro: body.mesh.material.roughness }); if (snaps.length > 24) snaps.shift(); strokeOn = true; queue.push([x, y]); $('undo').classList.remove('off'); }
function drag(a, b) { const s = clamp(pxr(view.now) * .45, 4, 40), n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / s)); for (let i = 1; i <= n; i++) queue.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); }
function dabs() { for (let k = 0; k < 8 && queue.length; k++) { const [x, y] = queue.shift(), h = onBody(x, y); if (h) { body.dab(tidy({ p: h.p, n: h.n, r, c: col.c })); body.mesh.material.roughness = col.ro; done('paint'); } } }
function undo() { const s = snaps.pop(); if (!s) return; queue.length = 0; body.px.set(s.px); body.log.length = s.n; body.mesh.material.roughness = s.ro; body.tex.needsUpdate = true; $('undo').classList.toggle('off', !snaps.length); wake(); }
const css = c => `rgb(${c.join()})`;
function setCol(c) { col = c; const s = app.style; s.setProperty('--c', css(c.lit)); s.setProperty('--ci', c.lit[0] * .3 + c.lit[1] * .59 + c.lit[2] * .11 > 135 ? '#2b2420' : '#fff'); drawCols(); }
function drawCols() { $('cols').replaceChildren(...recent.map(c => { const b = document.createElement('button'), i = document.createElement('i'); i.style.background = css(c.lit); b.append(i); b.setAttribute('aria-label', 'لون سابق'); b.className = c === col ? 'on' : ''; b.onclick = () => setCol(c); return b; })); }
// القطّارة: تصبغ بلون السطح نفسه (pick)، والدائرة توريك اللون مثل ما تشوفه بالضوء
let sip = null; const one = new Uint8Array(4);
function sample() { const { x, y } = sip, h = toRay(x, y).intersectObjects(world.solids, true)[0]; if (!h) return; const c = pick(h), g = gl.getContext(), k = gl.getPixelRatio(); gl.getContext().readPixels(Math.floor(x * k), Math.floor((H - y) * k), 1, 1, g.RGBA, g.UNSIGNED_BYTE, one); const m = h.object.material; sip.c = { c, lit: [...one.subarray(0, 3)], ro: m.roughness ?? .85 }; $('bub').style.background = css(sip.c.lit); }
function sipMove(x, y) { const y1 = y - 34; sip.x = clamp(x, 2, W - 2); sip.y = clamp(y1, 2, H - 2); const by = sip.y > 130 ? sip.y - 84 : sip.y + 8, bx = sip.y > 130 ? sip.x : sip.x + (sip.x > W / 2 ? -96 : 96); $('mark').style.transform = `translate(${sip.x}px,${sip.y}px)`; $('bub').style.transform = `translate(${clamp(bx, 56, W - 56)}px,${clamp(by, 56, H - 56)}px)`; wake(); }

// ——— اللمس ———
const touch = new Map(), joy = { x: 0, y: 0, id: null }; let pinch = null, rot = 0, shown = 0;
cv.addEventListener('pointerdown', e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); const [x, y] = P(e); shut(); let kind = 'cam';
  if (touch.size === 0 && near(x, y)) { kind = 'body'; if (col) begin(x, y); else { kind = 'none'; toast('خذ لون بالقطّارة أول'); } }
  touch.set(e.pointerId, { x, y, kind }); if (touch.size === 2) { const [a, b] = [...touch.values()]; if (strokeOn && Date.now() - shown < 220) undo(); strokeOn = false; queue.length = 0; a.kind = b.kind = 'zoom'; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), v: view.d }; } shown = Date.now(); wake(); });
cv.addEventListener('pointermove', e => { const t = touch.get(e.pointerId); if (!t) return; const [x, y] = P(e), px = t.x, py = t.y; t.x = x; t.y = y;
  if (t.kind === 'zoom' && pinch && touch.size === 2) { const [a, b] = [...touch.values()]; view.d = clamp(pinch.v * pinch.d / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), .7, 4.2); if (view.now > view.d) view.now = view.d; done('zoom'); }
  else if (t.kind === 'body') drag([px, py], [x, y]); else if (t.kind === 'cam') turn(x - px, y - py); wake(); });
const up = e => { const t = touch.get(e.pointerId); touch.delete(e.pointerId); if (!t) return; if (t.kind === 'body') strokeOn = false; if (touch.size < 2) pinch = null; for (const o of touch.values()) if (o.kind === 'zoom') o.kind = 'cam'; wake(); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
const J = $('joy'), knob = J.firstElementChild; const joyTo = e => { const [x, y] = P(e), R = J.offsetWidth / 2, cx = J.offsetLeft + R, cy = J.offsetTop + R; let dx = (x - cx) / (R * .72), dy = (y - cy) / (R * .72); const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } joy.x = dx; joy.y = -dy; knob.style.transform = `translate(${dx * R * .6}px,${dy * R * .6}px)`; wake(); };
J.addEventListener('pointerdown', e => { e.preventDefault(); J.setPointerCapture(e.pointerId); joy.id = e.pointerId; shut(); joyTo(e); }); J.addEventListener('pointermove', e => { if (e.pointerId === joy.id) joyTo(e); }); const joyUp = e => { if (e.pointerId !== joy.id) return; joy.id = null; joy.x = joy.y = 0; knob.style.transform = ''; }; J.addEventListener('pointerup', joyUp); J.addEventListener('pointercancel', joyUp);
const D = $('drop'); D.addEventListener('pointerdown', e => { e.preventDefault(); D.setPointerCapture(e.pointerId); shut(); D.classList.add('on'); sip = { id: e.pointerId, o: P(e), far: false }; }); D.addEventListener('pointermove', e => { if (sip?.id !== e.pointerId) return; const [x, y] = P(e); if (!sip.far && Math.hypot(x - sip.o[0], y - sip.o[1]) < 14) return; if (!sip.far) { sip.far = true; $('bub').hidden = $('mark').hidden = false; } sipMove(x, y); });
const sipUp = e => { if (sip?.id !== e.pointerId) return; const c = sip.c, far = sip.far; sip = null; D.classList.remove('on'); $('bub').hidden = $('mark').hidden = true; if (e.type === 'pointerup' && far && c) { const old = recent.findIndex(k => Math.hypot(...k.c.map((v, i) => v - c.c[i])) < 26); if (old >= 0) recent.splice(old, 1); recent.unshift(c); recent.length = Math.min(recent.length, 6); setCol(c); done('sip'); } else if (!far) toast('خلك ضاغط واسحب إصبعك على اللون'); }; D.addEventListener('pointerup', sipUp); D.addEventListener('pointercancel', sipUp);
const B = $('bar'), LO = .014, HI = .15, setR = v => { r = clamp(v, LO, HI); B.firstElementChild.style.top = 16 + (1 - Math.sqrt((r - LO) / (HI - LO))) * (B.offsetHeight - 32) + 'px'; }, barTo = e => { const [, y] = P(e), t = $('size').offsetTop + B.offsetTop + 16, k = clamp(1 - (y - t) / (B.offsetHeight - 32), 0, 1); setR(LO + k * k * (HI - LO)); const s = pxr(view.now) * 2, g = $('ring'); g.hidden = false; g.style.width = g.style.height = s + 'px'; focus(tmp).project(cam); g.style.transform = `translate(${W / 2 - s / 2}px,${H / 2 - s / 2}px)`; };
B.addEventListener('pointerdown', e => { e.preventDefault(); B.setPointerCapture(e.pointerId); B.on = 1; barTo(e); }); B.addEventListener('pointermove', e => B.on && barTo(e)); for (const k of ['pointerup', 'pointercancel']) B.addEventListener(k, () => { B.on = 0; $('ring').hidden = true; LS.set('r', r); });
for (const b of $('spin').children) { b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); rot = +b.dataset.r; wake(); }); for (const k of ['pointerup', 'pointercancel']) b.addEventListener(k, () => rot = 0); }
$('undo').onclick = undo; let sure = 0; $('wipe').onclick = () => { const b = $('wipe'), s = b.lastElementChild; if (Date.now() - sure > 2500) { sure = Date.now(); b.classList.add('sure'); s.textContent = 'اضغط مرة ثانية'; setTimeout(() => { b.classList.remove('sure'); s.textContent = 'امسح الصبغ'; }, 2500); return; } sure = 0; begin(-9, -9); strokeOn = false; queue.length = 0; body.clear(); b.classList.remove('sure'); s.textContent = 'امسح الصبغ'; wake(); };
let target = null; $('stick').onclick = () => { shut(); if (me.mode === 'stick') { me.drop(); } else { if (!target) return toast('قرّب من جدار أو لف الكاميرا عليه'); me.stick(target, cam); done('stick'); } mode(); wake(); };
const mode = () => { const s = me.mode === 'stick', b = $('stick'); $('spin').hidden = !s; b.classList.toggle('on', s); b.lastElementChild.textContent = s ? 'انزل' : 'التصق'; };
const shut = () => { $('poses').hidden = true; $('spin').hidden = me.mode !== 'stick'; $('joy').hidden = false; $('pose').classList.remove('on'); }; $('pose').onclick = () => { const o = $('poses').hidden; $('poses').hidden = !o; $('joy').hidden = o; $('spin').hidden = o || me.mode !== 'stick'; $('pose').classList.toggle('on', o); };
document.addEventListener('touchstart', e => { if (e.cancelable && !e.target.closest('button:not(#drop,#spin button)')) e.preventDefault(); }, { passive: false }); for (const k of ['gesturestart', 'contextmenu', 'selectstart', 'dblclick']) document.addEventListener(k, e => e.preventDefault());

let tt; const toast = t => { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1900); };
// تعليم أول مرة: سطر واحد يتغير إذا سواها
const STEPS = [['walk', 'امش بالدائرة اللي تحت يسار'], ['sip', 'خلك ضاغط على القطّارة واسحبها على لون'], ['paint', 'مرّر إصبعك على الجسم عشان تصبغه'], ['stick', 'وجّه الدائرة على جدار أو سقف واضغط «التصق»']], did = new Set(LS.get('did', []));
const tell = () => { const n = STEPS.find(([k]) => !did.has(k)); $('hint').textContent = n ? n[1] : ''; }; const done = k => { if (did.has(k)) return; did.add(k); LS.set('did', [...did]); tell(); };

// علامة مكان الالتصاق
const spot = new T.Group(); { const m = (a, b, c, o) => new T.Mesh(new T.RingGeometry(a, b, 40), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthTest: true, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); spot.add(m(.058, .088, 0x1a1512, .55), m(.064, .082, 0xffffff, .95)); spot.children[1].position.z = .001; } scene.add(spot);

// ——— صور الوضعيات من الجسم نفسه ———
const NAMES = { stand: 'واقف', tee: 'صليب', star: 'نجمة', up: 'يدين فوق', slim: 'نحيف', sit: 'جالس', crouch: 'قرفصاء', ball: 'كورة', side: 'مايل' };
function thumbs() {
  const s = new T.Scene(), c = new T.PerspectiveCamera(28, 1, .1, 20), b = kit.make(); s.add(new T.HemisphereLight(0xffffff, 0x8a8078, 1.8), b.root); const d = new T.DirectionalLight(0xffffff, 2.2); d.position.set(-2, 3, 4); s.add(d); gl.setPixelRatio(1); gl.setSize(132, 132, false); gl.setClearColor(0, 0);
  $('poses').replaceChildren(...Object.keys(NAMES).map(k => { b.pose(k); b.root.updateMatrixWorld(true); const low = ['sit', 'crouch', 'ball'].includes(k); c.position.set(.9, low ? .75 : .95, low ? 2.0 : 3.0); c.lookAt(0, low ? .3 : .62, 0); gl.render(s, c); const e = document.createElement('button'); e.style.backgroundImage = `url(${cv.toDataURL()})`; e.setAttribute('aria-label', NAMES[k]); e.dataset.p = k; e.onclick = () => { me.setPose(k); wake(); }; return e; }));
  b.tex.dispose(); b.mesh.material.dispose();
}

// ——— المقاس ———
function size() {
  const sa = navigator.standalone, w = innerWidth, g = sa ? (w < innerHeight ? Math.max : Math.min)(screen.width, screen.height) - innerHeight : 0, h = innerHeight + (g > 0 && g < 100 ? g : 0), tall = w < h, phone = matchMedia('(pointer:coarse)').matches, want = LS.get('side', false); side = tall && phone && want; $('turn').hidden = !(tall && phone && !want);
  document.documentElement.style.height = document.body.style.height = h + 'px'; W = side ? h : w; H = side ? w : h; sideW = w; const s = app.style; s.width = W + 'px'; s.height = H + 'px'; s.transform = side ? `translateX(${w}px) rotate(90deg)` : '';
  const c = getComputedStyle($('pad')), q = ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'].map(k => c[k]); (side ? [q[1], q[2], q[3], q[0]] : q).forEach((v, i) => s.setProperty(['--t', '--r', '--b', '--l'][i], v)); app.classList.toggle('low', H < 400);
  gl.setPixelRatio(dpr); gl.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); setR(r); wake();
}
$('side').onclick = () => { LS.set('side', true); size(); };

// ——— الحلقة ———
let posed = '', busy = 0, last = 0, slow = 0, tick = 0; const wake = () => { busy = performance.now(); };
function frame(dt) {
  if (rot && me.mode === 'stick') { me.turn(rot * dt * 1.7); wake(); }
  if (me.step(dt, joy.x, joy.y, cam)) wake(); if (me.moving = Math.hypot(joy.x, joy.y) > .3) done('walk');
  aimCam(dt); if (view.at.distanceTo(focus(tmp)) > .002 || Math.abs(view.now - Math.min(view.d, room4(view.at, view.yaw, view.pitch))) > .004) wake(); dabs();
  if (me.mode === 'walk' && !queue.length && !strokeOn) { if (tick++ % 3 === 0) target = me.aim(cam); } else target = me.mode === 'walk' ? target : null; spot.visible = !!target && !sip && me.mode === 'walk' && view.d > 1.5; if (spot.visible) { const n = target.face.normal.clone().transformDirection(target.object.matrixWorld); if (n.dot(tmp.copy(cam.position).sub(target.point)) < 0) n.negate(); spot.position.copy(target.point).addScaledVector(n, .012); spot.lookAt(tmp.copy(spot.position).add(n)); $('stick').lastElementChild.textContent = n.y > .8 ? 'انسدح' : 'التصق'; } if (me.pose !== posed) { posed = me.pose; for (const e of $('poses').children) e.classList.toggle('on', e.dataset.p === posed); } $('stick').classList.toggle('off', me.mode === 'walk' && !target);
  gl.render(scene, cam); if (sip?.far) sample();
}
function loop(t) { requestAnimationFrame(loop); const dt = Math.min(.05, (t - last) / 1000); last = t; if (!$('turn').hidden || (t - busy > 500 && !sip && !queue.length)) return; frame(dt); slow = dt > .024 ? slow + 1 : Math.max(0, slow - 1); if (slow > 90 && dpr > 1.5) { slow = 0; dpr = 1.5; size(); } }
thumbs(); size(); addEventListener('resize', size); document.addEventListener('visibilitychange', wake); $('undo').classList.add('off'); drawCols(); tell(); gl.compile(scene, cam); frame(.016); frame(.016); $('ui').hidden = false; setR(r); $('load').classList.add('gone'); wake(); requestAnimationFrame(loop);
if (['localhost', '127.0.0.1'].includes(location.hostname)) window.G = { me, view, body, cam, scene, world, gl, joy, frame, T, setCol, get col() { return col; }, get target() { return target; }, get r() { return r; }, set r(v) { setR(v); }, get W() { return W; }, get H() { return H; }, focus, snaps, wake, onBody };
