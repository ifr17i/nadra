// غرفة الخطوة الأولى. كل شي بالمتر. النقوش مرسومة بالكود، والقطّارة تقرا لونها قبل الضوء.
import * as T from 'three';
export const W = 9, D = 7, H = 3.2;                      // العرض والعمق والارتفاع
let q = 11; const R = (a = 1, b = 0) => b + (a - b) * ((q = q * 16807 % 2147483647) / 2147483647);
// نقشة: s مقاسها بالمتر، وfn ترسمها على مربع 512
function tex(s, fn, sy = s) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); fn(x);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / s, 1 / sy); t.anisotropy = 8; return t;
}
const mat = (map, o = {}) => new T.MeshStandardMaterial({ ...(typeof map === 'number' ? { color: map } : { map }), roughness: .85, ...o });
const fill = (x, c) => { x.fillStyle = c; x.fillRect(0, 0, 512, 512); };
const poly = (x, c, ...p) => { x.fillStyle = c; x.beginPath(); p.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); };
// بقع لون خفيفة وواسعة، عشان السطح ما يبان بلاستيك
const wear = (x, c, n = 26, a = .05) => { for (let i = 0; i < n; i++) { const X = R(512), Y = R(512), r = R(120, 40); for (const dx of [0, -512, 512]) for (const dy of [0, -512, 512]) { const g = x.createRadialGradient(X + dx, Y + dy, 0, X + dx, Y + dy, r); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(0, 0, 512, 512); } } };
export const TEX = {
  // بلاط أرضية: مربعات رملية ومعيّن طوبي بالزوايا
  floor: () => tex(1.2, x => { fill(x, '#cdb78f'); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = ['#d3be97', '#c6af86', '#cbb48b', '#d8c4a0'][i * 2 + j]; x.fillRect(i * 256 + 3, j * 256 + 3, 250, 250); } for (const X of [0, 256, 512]) for (const Y of [0, 256, 512]) poly(x, '#a4513a', [X, Y - 54], [X + 54, Y], [X, Y + 54], [X - 54, Y]); wear(x, '90,60,30'); }),
  // جدار طين وحزام سدو
  mud: () => tex(2.4, x => { fill(x, '#c98f62'); wear(x, '120,60,25', 40, .10); wear(x, '255,225,180', 30, .08); }),
  sadu: () => tex(.8, x => { fill(x, '#8e2430'); x.fillStyle = '#1f1a1c'; x.fillRect(0, 0, 512, 44); x.fillRect(0, 468, 512, 44); x.fillStyle = '#ecdfc6'; x.fillRect(0, 52, 512, 14); x.fillRect(0, 446, 512, 14); for (let i = 0; i < 4; i++) { const X = i * 128; poly(x, '#ecdfc6', [X, 256], [X + 64, 96], [X + 128, 256], [X + 64, 416]); poly(x, '#1f1a1c', [X + 20, 256], [X + 64, 146], [X + 108, 256], [X + 64, 366]); poly(x, '#d9892b', [X + 42, 256], [X + 64, 202], [X + 86, 256], [X + 64, 310]); } }),
  // ورق جدار سعف
  palm: () => tex(1.5, x => { fill(x, '#1f4a3a'); const leaf = (X, Y, a, s, c) => { x.save(); x.translate(X, Y); x.rotate(a); for (let i = -7; i <= 7; i++) { x.save(); x.rotate(i * .19); x.fillStyle = c; x.beginPath(); x.ellipse(0, -s * .55, s * .075, s * .52 * (1 - Math.abs(i) * .035), 0, 0, 7); x.fill(); x.restore(); } x.restore(); }; [['#2f6a4c', 150], ['#57925a', 130], ['#98b865', 104]].forEach(([c, s], k) => { for (let i = 0; i < 5; i++) { const X = (i * 211 + k * 97) % 512, Y = (i * 317 + k * 173) % 512, a = R(6.3); for (const dx of [0, -512, 512]) for (const dy of [0, -512, 512]) leaf(X + dx, Y + dy, a, s, c); } }); }),
  // بلاط أزرق
  tile: () => tex(1, x => { fill(x, '#e4e6df'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.save(); x.translate(i * 128, j * 128); x.fillStyle = ['#2a5f9e', '#3470ad', '#2f68a6'][(i * 3 + j) % 3]; x.fillRect(4, 4, 120, 120); if ((i + j) % 2) { x.fillStyle = '#e4e6df'; x.beginPath(); for (let k = 0; k < 16; k++) { const r = k % 2 ? 26 : 50, a = k * Math.PI / 8; x.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } x.fill(); x.fillStyle = '#e0a63a'; x.beginPath(); x.arc(64, 64, 15, 0, 7); x.fill(); } x.restore(); } }),
  // قماش خيمة مقلّم
  tent: () => tex(1.2, x => { [['#d99a2b', 150], ['#efe3cb', 86], ['#7a2f3b', 40], ['#efe3cb', 86], ['#d99a2b', 150]].reduce((X, [c, w]) => { x.fillStyle = c; x.fillRect(X, 0, w + 1, 512); return X + w; }, 0); wear(x, '80,40,10', 14, .025); }),
  wood: (a = '#8a5a34', b = '#6b4124') => tex(1, x => { fill(x, b); for (let i = 0; i < 4; i++) { x.fillStyle = a; x.fillRect(0, i * 128 + 3, 512, 122); x.save(); x.beginPath(); x.rect(0, i * 128 + 3, 512, 122); x.clip(); for (let k = 0; k < 9; k++) { x.strokeStyle = b; x.globalAlpha = R(.5, .15); x.lineWidth = R(5, 1); const y = i * 128 + R(125), h = R(9, 2); x.beginPath(); for (let X = 0; X <= 512; X += 32) x.lineTo(X, y + Math.sin(X / 512 * 6.283) * h); x.stroke(); } x.restore(); } }),
  rug: () => tex(1, x => { fill(x, '#7c2230'); x.fillStyle = '#e8d8b8'; x.fillRect(22, 22, 468, 468); x.fillStyle = '#23394f'; x.fillRect(40, 40, 432, 432); x.fillStyle = '#7c2230'; x.fillRect(84, 84, 344, 344); for (let i = 0; i < 9; i++) for (const [X, Y] of [[62, 64 + i * 48], [450, 64 + i * 48], [64 + i * 48, 62], [64 + i * 48, 450]]) poly(x, '#d8a13c', [X, Y - 14], [X + 14, Y], [X, Y + 14], [X - 14, Y]); [[150, '#e8d8b8'], [128, '#23394f'], [96, '#d8a13c'], [62, '#7c2230'], [28, '#e8d8b8']].forEach(([s, c]) => poly(x, c, [256, 256 - s], [256 + s, 256], [256, 256 + s], [256 - s, 256])); for (const [X, Y] of [[132, 132], [380, 132], [132, 380], [380, 380]]) poly(x, '#d8a13c', [X, Y - 34], [X + 34, Y], [X, Y + 34], [X - 34, Y]); }),
  dots: () => tex(.7, x => { fill(x, '#e2674a'); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = '#f5e6cf'; x.beginPath(); x.arc(i * 128 + 64 + (j % 2) * 64 - 32, j * 128 + 64, 30, 0, 7); x.fill(); } }),
  // لوحة: كثبان وشمس
  art: () => tex(1, x => { const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#2b4a6b'); g.addColorStop(.55, '#e59a62'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); x.fillStyle = '#f8dfa4'; x.beginPath(); x.arc(340, 210, 58, 0, 7); x.fill(); [['#c9703f', 300, 40, 0], ['#9c4a33', 360, 52, 2], ['#5d2c2c', 430, 34, 4]].forEach(([c, y, h, p]) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 512); for (let X = 0; X <= 512; X += 8) x.lineTo(X, y + Math.sin(X / 90 + p) * h); x.lineTo(512, 512); x.fill(); }); }),
};
// صندوق نقشته بالمتر على كل وجه. fit: النقشة تنمد على الوجه كله
function boxGeo(w, h, d, fit) { const g = new T.BoxGeometry(w, h, d), u = g.attributes.uv; if (!fit) [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]].forEach(([a, b], f) => { for (let i = f * 4; i < f * 4 + 4; i++) u.setXY(i, u.getX(i) * a, u.getY(i) * b); }); return g; }
export function room() {
  const root = new T.Group(), solids = [], blocks = [], m = {};
  const add = (geo, mt, x, y, z, { cast = true, solid = true } = {}) => { const o = new T.Mesh(geo, mt); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; root.add(o); solids.push(o); if (solid) { geo.computeBoundingBox(); const b = geo.boundingBox; blocks.push({ x0: x + b.min.x, x1: x + b.max.x, y0: y + b.min.y, y1: y + b.max.y, z0: z + b.min.z, z1: z + b.max.z }); } return o; };
  const box = (w, h, d, mt, x, y, z, o = {}) => add(boxGeo(w, h, d, o.fit), mt, x, y + h / 2, z, o), shell = { cast: false, solid: false };
  for (const k of ['floor', 'mud', 'sadu', 'palm', 'tile', 'tent', 'rug', 'dots', 'art']) m[k] = mat(TEX[k]()); m.wood = mat(TEX.wood()); m.dark = mat(TEX.wood('#4d3323', '#352116')); m.pale = mat(TEX.wood('#c79a62', '#9c7142'));
  m.blue = mat(0x2f6fa8); m.red = mat(0x9b2c38); m.gold = mat(0xd29a34); m.green = mat(0x3f7a56); m.cream = mat(0xe6d9bd);
  // الأرضية والسقف والجدران
  const t = .2; box(W, t, D, m.floor, 0, -t, 0, shell); box(W, t, D, m.pale, 0, H, 0, shell);
  box(W, H, t, m.mud, 0, 0, -D / 2 - t / 2, shell); box(W, H, t, m.tile, 0, 0, D / 2 + t / 2, shell); box(t, H, D, m.palm, W / 2 + t / 2, 0, 0, shell); box(t, H, D, m.tent, -W / 2 - t / 2, 0, 0, shell);
  box(W, .8, .03, m.sadu, 0, 1.05, -D / 2 + .015, shell);
  for (const x of [-3, 0, 3]) box(.22, .2, D, m.dark, x, H - .2, 0, { solid: false });                            // جسور السقف
  for (const [w, d, x, z] of [[W, .04, 0, D / 2 - .02], [.04, D, W / 2 - .02, 0], [.04, D, -W / 2 + .02, 0]]) box(w, .14, d, m.dark, x, 0, z, shell);
  // الأثاث
  const rug = box(2.8, .02, 1.9, m.rug, -.3, 0, .5, { ...shell, fit: true }); rug.receiveShadow = true;
  box(1.5, 2.1, .55, m.dark, 3.0, 0, -3.21); for (const [x, y, c] of [[2.65, .1, 'red'], [3.35, .1, 'gold'], [2.65, 1.1, 'green'], [3.35, 1.1, 'blue']]) box(.62, .9, .04, m[c], x, y, -2.91, { solid: false });  // دولاب بأبواب ملونة
  box(2.4, .38, .8, m.red, -3.0, 0, -2.95); box(2.4, .5, .22, m.sadu, -3.0, .38, -3.24); for (const x of [-3.95, -3.0, -2.05]) box(.5, .3, .14, m.dots, x, .38, -3.04);                             // جلسة
  box(.9, .9, .9, m.pale, 3.7, 0, 1.0); box(.9, .9, .9, m.wood, 3.7, 0, 1.95); box(.8, .8, .8, m.blue, 3.72, .9, 1.45); box(.6, .6, .6, m.gold, 2.95, 0, 2.55);                                  // صناديق
  const cyl = (r, h, mt, x, z, y = 0) => { const g = new T.CylinderGeometry(r, r, h, 28), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 2 * Math.PI * r, u.getY(i) * h); return add(g, mt, x, y + h / 2, z); };
  cyl(.24, H, m.tile, -1.6, -1.1); cyl(.24, H, m.tile, 1.7, -1.1); cyl(.34, .85, m.green, -4.15, 3.12); cyl(.34, .85, m.red, -3.44, 3.14); cyl(.3, .7, m.dots, -4.18, 2.42);                       // عمودين وبراميل
  box(1.5, .08, .8, m.wood, .6, .72, 2.75); for (const [x, z] of [[-.68, -.34], [.68, -.34], [-.68, .34], [.68, .34]]) box(.08, .72, .08, m.dark, .6 + x, 0, 2.75 + z);                         // طاولة
  for (const [w, h, x, y] of [[1.35, 1.0, -.9, 1.35], [.8, 1.05, 1.5, 1.3]]) { box(w + .14, h + .14, .05, m.gold, x, y - .07, D / 2 - .025, { solid: false }); box(w, h, .02, m.art, x, y, D / 2 - .06, { solid: false, fit: true }); }
  // ستارة متموجة على جدار السعف
  { const w = 1.9, h = 2.6, g = new T.PlaneGeometry(w, h, 60, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin((p.getX(i) + .95) * 19) * .06); for (let i = 0, u = g.attributes.uv; i < u.count; i++) u.setXY(i, u.getX(i) * w, u.getY(i) * h); g.rotateY(-Math.PI / 2); g.computeVertexNormals(); m.cloth = mat(TEX.tent(), { side: T.DoubleSide }); add(g, m.cloth, W / 2 - .1, h / 2 + .06, -1.6, { solid: false }).userData.flat = { n: new T.Vector3(-1, 0, 0), d: .06 };   // flat: الجسم يلصق على قمة الثنيات، ما يدخل بينها
    const rod = new T.Mesh(new T.CylinderGeometry(.03, .03, 2.2, 12).rotateX(Math.PI / 2), m.gold); rod.position.set(W / 2 - .1, 2.7, -1.6); rod.castShadow = true; root.add(rod); solids.push(rod); }
  root.updateMatrixWorld(true); return { root, solids, blocks };
}
export function lights(scene) {
  scene.add(new T.HemisphereLight(0xfff1e0, 0x8a6f58, 1.35)); const d = new T.DirectionalLight(0xffe2bf, 2.5); d.position.set(-3.2, 7, 4.2); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -6.2, right: 6.2, top: 5.4, bottom: -5.4, near: 1, far: 16 }); d.shadow.normalBias = .02; d.shadow.radius = 4; scene.add(d);
  const b = new T.DirectionalLight(0xc9dcff, .75); b.position.set(4, 3, -4); scene.add(b);
}
