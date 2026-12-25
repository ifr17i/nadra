# لاعب البلياردو بهيكل عظمي: جسم MakeHuman (CC0) بوضعية الراحة، وأوزان لكل نقطة، وعظام قماش للثوب والشماغ
# التشغيل ببايثون فيه bpy: python -I rig.py <مجلد data من makehuman-data 1.1.1> <مجلد الناتج> [thobe tee shirt stripe jacket suit hair]
import sys, json, struct, gzip
import numpy as np, bpy
from mathutils.bvhtree import BVHTree
from mathutils import Vector
D, OUT = sys.argv[1] + '/', sys.argv[2] + '/'
def npz(f):
    z = np.load(D + f, allow_pickle=True); return {k: z[k] for k in z.files}
base = npz('3dobjs/base.npz'); T = np.load(D + 'targets.npz', allow_pickle=True); C = base['coord'].astype(float).copy()
def target(n, w):
    n = 'targets/' + n; C[T[n + '.index']] += T[n + '.vector'].reshape(-1, 3) * 1e-3 * w
target('macrodetails/caucasian-male-young', 1); target('macrodetails/universal-male-young-averagemuscle-averageweight', 1); target('macrodetails/height/male-young-averagemuscle-averageweight-maxheight', .12)
g = base['fgstr'].tobytes().decode(); ix = list(base['fgidx']) + [len(g)]; names = [g[a:b] for a, b in zip(ix[:-1], ix[1:])]
bodyF = np.isin(base['group'], [i for i, n in enumerate(names) if n == 'body']); BF, BU = base['fvert'][bodyF].astype(int), base['fuvs'][bodyF].astype(int)
SK = json.load(open(D + 'rigs/default.mhskel')); WJ = json.load(open(D + 'rigs/default_weights.mhw'))['weights']
bv = np.unique(BF); S = 1.77 / (C[bv, 1].max() - C[bv, 1].min()); y0 = C[bv, 1].min(); P3 = lambda p: (np.asarray(p) - [0, y0, 0]) * S
J = lambda b, e='head': P3(C[SK['joints'][SK['bones'][b][e]]].mean(0))

# ---------- الهيكل: 163 عظمة تصير 34 ----------
B = [('hips', None, 'root'), ('spine1', 'hips', 'spine04'), ('spine2', 'spine1', 'spine03'), ('chest', 'spine2', 'spine02'), ('neck', 'chest', 'neck01'), ('head', 'neck', 'head')]
for s in 'LR':
    B += [('eye' + s, 'head', 'eye.' + s), ('clav' + s, 'chest', 'clavicle.' + s), ('arm' + s, 'clav' + s, 'upperarm01.' + s), ('fore' + s, 'arm' + s, 'lowerarm01.' + s), ('twist' + s, 'fore' + s, 'lowerarm02.' + s), ('hand' + s, 'twist' + s, 'wrist.' + s),
          ('fing' + s, 'hand' + s, 'finger3-1.' + s), ('fing2' + s, 'fing' + s, 'finger3-2.' + s), ('fing3' + s, 'fing2' + s, 'finger3-3.' + s), ('thumb' + s, 'hand' + s, 'finger1-2.' + s), ('thigh' + s, 'hips', 'upperleg01.' + s), ('shin' + s, 'thigh' + s, 'lowerleg01.' + s), ('foot' + s, 'shin' + s, 'foot.' + s), ('toe' + s, 'foot' + s, 'toe1-1.' + s)]
BI = {b[0]: i for i, b in enumerate(B)}; src = {b[2]: BI[b[0]] for b in B}; NB = len(B)
import re
def owner(b):  # أقرب عظمة محفوظة
    while b:
        m = re.match(r'finger([2-5])-(\d)\.(.)', b)
        if m: return BI[{'1': 'fing', '2': 'fing2', '3': 'fing3'}[m[2]] + m[3]]
        if re.match(r'toe', b): return BI['toe' + b[-1]]
        if b in src: return src[b]
        b = SK['bones'][b]['parent']
    return 0
W0 = np.zeros((len(C), NB))
for b, l in WJ.items():
    o = owner(b)
    for v, w in l: W0[int(v), o] += w
z = W0.sum(1) == 0; W0[z, 0] = 1; W0 /= W0.sum(1, keepdims=True)
joints = [[n, BI[p] if p else -1, J(s).round(4).tolist()] for n, p, s in B]
# أصابع اليد الأربع لها مفصل واحد: وسط مفاصلها
for s in 'LR':
    for k, n in ((1, 'fing'), (2, 'fing2'), (3, 'fing3')): joints[BI[n + s]][2] = np.mean([J(f'finger{q}-{k}.{s}') for q in '2345'], 0).round(4).tolist()
extra = {'index' + s: J('finger2-1.' + s).round(4).tolist() for s in 'LR'} | {'pinky' + s: J('finger5-1.' + s).round(4).tolist() for s in 'LR'} | {'ball' + s: [J('toe1-1.' + s)[0].round(4), 0, J('toe1-1.' + s)[2].round(4)] for s in 'LR'}

def fit(f):
    sc = [1, 1, 1]; rows = []; mode = ''; dele = set()
    for l in open(D + f).read().split('\n'):
        p = l.split()
        if not p or p[0][0] == '#': continue
        if p[0] in ('x_scale', 'y_scale', 'z_scale'): a = 'xyz'.index(p[0][0]); sc[a] = abs(C[int(p[1]), a] - C[int(p[2]), a]) / float(p[3]); continue
        if p[0] == 'verts': mode = 'v'; continue
        if p[0] == 'delete_verts': mode = 'd'; continue
        if mode == 'd':  # نقاط الجسم اللي يغطيها اللبس
            i = 0
            while i < len(p) and p[i].isdigit():
                if i + 2 < len(p) and p[i + 1] == '-': dele |= set(range(int(p[i]), int(p[i + 2]) + 1)); i += 3
                else: dele.add(int(p[i])); i += 1
        if mode == 'v':
            try: [float(q) for q in p]
            except ValueError: continue
            rows.append((int(p[0]), 0, 0, 1, 0, 0, 0, 0, 0) if len(p) == 1 else (*map(int, p[:3]), *map(float, p[3:9])))
    r = np.array(rows, float); V = r[:, :3].astype(int); w = r[:, 3:6]; pos = (C[V] * w[:, :, None]).sum(1) + r[:, 6:9] * sc; W = np.clip((W0[V] * w[:, :, None]).sum(1), 0, None); W /= W.sum(1, keepdims=True); m = npz(f.replace('.mhclo', '.npz')); return dict(p=P3(pos), w=W, f=m['fvert'].astype(int), u=m['fuvs'].astype(int), t=m['texco'], d=dele)

# ---------- قطع: مثلثات بإحداثيات صورة لكل زاوية ----------
class Part:
    def __init__(s, p, w, tri, uv): s.p, s.w, s.tri, s.uv = np.asarray(p, float), np.asarray(w, float), np.asarray(tri, int), np.asarray(uv, float)
def quads(p, w, f, u, t):
    tri = np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]]); uu = np.concatenate([u[:, [0, 1, 2]], u[:, [0, 2, 3]]]); k = (tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2]); tri, uu = tri[k], uu[k]; v, inv = np.unique(tri, return_inverse=True); return Part(p[v], w[v], inv.reshape(-1, 3), t[uu])
def reduce(q, n):  # تخفيف بـ Blender مع حفظ الصورة، والأوزان من أقرب سطح
    if len(q.tri) <= n: return q
    me = bpy.data.meshes.new('m'); me.from_pydata(q.p.tolist(), [], q.tri.tolist()); ul = me.uv_layers.new(name='u'); ul.data.foreach_set('uv', q.uv.ravel()); me.update(); ob = bpy.data.objects.new('o', me); bpy.context.collection.objects.link(ob); m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = n / len(q.tri); m.use_collapse_triangulate = True
    dg = bpy.context.evaluated_depsgraph_get(); r = ob.evaluated_get(dg).to_mesh(); r.calc_loop_triangles(); p = np.array([v.co for v in r.vertices]); tri = np.array([t.vertices for t in r.loop_triangles]); lo = np.array([t.loops for t in r.loop_triangles]); uv = np.array([d.uv for d in r.uv_layers[0].data])[lo]; bpy.data.objects.remove(ob)
    bt = BVHTree.FromPolygons([Vector(v) for v in q.p], q.tri.tolist()); w = np.zeros((len(p), q.w.shape[1]))
    for i, v in enumerate(p):
        co, _, f, _ = bt.find_nearest(Vector(v)); a, b, c = q.p[q.tri[f]]; M = np.stack([a, b, c], 1); k = np.clip(np.linalg.lstsq(np.vstack([M, np.ones(3) * 1]), np.append(np.array(co), 1), rcond=None)[0], 0, None); w[i] = (q.w[q.tri[f]] * (k / k.sum())[:, None]).sum(0)
    for i, v in enumerate(p[tri].mean(1)):  # مثلث صورته ممطوطة بين قطعتين: ياخذ لون أقرب سطح
        m = q.uv[bt.find_nearest(Vector(v))[2]].mean(0)
        if abs(uv[i] - m).max() > .1 + 1.2 * np.ptp(p[tri[i]], 0).max(): uv[i] = m
    return Part(p, w, tri, uv)
def sub(q, keep): t = q.tri[keep]; v, inv = np.unique(t, return_inverse=True); return Part(q.p[v], q.w[v], inv.reshape(-1, 3), q.uv[keep])
def grid(A, W, nu):
    A = np.asarray(A); nr = A.shape[0]; i = np.arange(nr * A.shape[1]).reshape(nr, -1); tri = []; uv = []; U = np.stack(np.meshgrid(np.linspace(0, 1, A.shape[1]), np.linspace(1, 0, nr)), -1)
    for r in range(nr - 1):
        for k in range(A.shape[1] - 1):
            a, b, c, d = (r, k), (r, k + 1), (r + 1, k), (r + 1, k + 1)
            for t in ((a, c, b), (b, c, d)): tri.append([i[x] for x in t]); uv.append([U[x] for x in t])
    return Part(A.reshape(-1, 3), np.asarray(W).reshape(-1, np.asarray(W).shape[-1]), tri, uv)
def weld(q):  # يلصق أول وآخر عمود
    key, first, inv = np.unique((q.p * 1e5).round().astype(int), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); return Part(q.p[first], q.w[first], inv[q.tri], q.uv)
def cat(l): n = np.cumsum([0] + [len(q.p) for q in l]); return Part(np.concatenate([q.p for q in l]), np.concatenate([q.w for q in l]), np.concatenate([q.tri + n[i] for i, q in enumerate(l)]), np.concatenate([q.uv for q in l]))
def remap(q, r, crop=(0, 0, 1, 1)): # crop من الصورة الأصلية إلى مكانها باللوحة (y لتحت)
    u = (q.uv[..., 0] - crop[0]) / (crop[2] - crop[0]); v = ((1 - q.uv[..., 1]) - crop[1]) / (crop[3] - crop[1]); q.uv = np.stack([(r[0] + np.clip(u, 0, 1) * r[2]) / 1024, (r[1] + np.clip(v, 0, 1) * r[3]) / 1024], -1); return q

# الصورة المجمعة 1024: [x, y, عرض, طول] و[القص من الأصل]
ATLAS = {'face': [[0, 0, 392, 740], [.63, .17, 1, .87]], 'hand': [[0, 744, 800, 200], [0, .815, .79, 1]], 'eye': [[396, 0, 128, 128], [0, 0, 1, 1]], 'brow': [[396, 132, 256, 128], [0, 0, 1, 1]], 'shoe': [[396, 264, 400, 400], [0, 0, 1, 1]], 'cloth': [[800, 0, 220, 600], [0, 0, 1, 1]], 'black': [[804, 610, 200, 120], [0, 0, 1, 1]]}
ATLAS2 = {k: ATLAS[k] for k in ('face', 'hand', 'eye', 'brow', 'shoe')} | {'armL': [[804, 4, 212, 148], [.55, .12, .77, .27]], 'armR': [[804, 160, 212, 148], [0, .12, .22, .27]]}
CP = 'fing', 'thumb', 'hand'; HB = [BI[k + s] for k in ('fing', 'fing2', 'fing3', 'thumb', 'hand') for s in 'LR']; RP = P3(C)
bodyq = quads(RP, W0, BF, BU, base['texco']); cen = bodyq.p[bodyq.tri].mean(1); tw = bodyq.w[bodyq.tri].mean(1); isH = tw[:, HB].sum(1) > .35
eyeL = J('eye.L'); hd = bodyq.p[bodyq.p[:, 1] > 1.6]; hz = (hd[:, 2].max() + hd[:, 2].min()) / 2 - .006
# الوجه: نشيل اللي تحت الشماغ وداخل الفم
bt = BVHTree.FromPolygons([Vector(v) for v in bodyq.p], bodyq.tri.tolist()); ang = np.arctan2(cen[:, 0], cen[:, 2] - hz); face = ~isH & (cen[:, 1] > 1.44) & (abs(cen[:, 0]) < .13) & (cen[:, 1] < 1.752) & (abs(ang) < 1.2); rng = np.random.default_rng(4); dirs = rng.normal(size=(70, 3)); dirs[:, 2] = abs(dirs[:, 2]); dirs /= np.linalg.norm(dirs, axis=1)[:, None]
fn = np.cross(bodyq.p[bodyq.tri[:, 1]] - bodyq.p[bodyq.tri[:, 0]], bodyq.p[bodyq.tri[:, 2]] - bodyq.p[bodyq.tri[:, 0]]); fn /= np.linalg.norm(fn, axis=1)[:, None] + 1e-12
for i in np.where(face)[0]:
    o = Vector(cen[i] + fn[i] * 6e-4); face[i] = sum(bt.ray_cast(o, Vector(d), .3)[0] is None for d in dirs if d @ fn[i] > .05) >= 3
print('وجه', face.sum(), 'يدين', isH.sum()); faceq, handq = sub(bodyq, face), sub(bodyq, isH)
legs = sub(bodyq, ~isH & (cen[:, 1] < .46) & (cen[:, 1] > .062)); shoes = fit('clothes/shoes01/shoes01.mhclo'); shoes = quads(shoes['p'], shoes['w'], shoes['f'], shoes['u'], shoes['t'])
eyes = fit('eyes/low-poly/low-poly.mhclo'); eyes = quads(eyes['p'], eyes['w'], eyes['f'], eyes['u'], eyes['t']); brow = fit('eyebrows/eyebrow002/eyebrow002.mhclo'); brow = quads(brow['p'], brow['w'], brow['f'], brow['u'], brow['t']); brow.w[:] = 0; brow.w[:, BI['head']] = 1

# ---------- الثوب ----------
c = fit('clothes/male_casualsuit02/male_casualsuit02.mhclo')
def comps(f, n):
    r = np.arange(n)
    while True:
        m = r[f].min(1); o = r.copy()
        for k in range(4): np.minimum.at(r, f[:, k], m)
        if (o == r).all(): return r
r = comps(c['f'], len(c['p'])); fr = r[c['f'][:, 0]]; low = np.isin(fr, [q for q in np.unique(fr) if c['p'][np.unique(c['f'][fr == q])][:, 1].mean() < .86]); f0 = c['f'][~low]
tri0 = np.concatenate([f0[:, :3], f0[:, [0, 2, 3]]]); nn = np.zeros_like(c['p']); fa = np.cross(c['p'][tri0[:, 1]] - c['p'][tri0[:, 0]], c['p'][tri0[:, 2]] - c['p'][tri0[:, 0]])
for k in range(3): np.add.at(nn, tri0[:, k], fa)
nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-12; wrist = c['w'][:, [BI['twistL'], BI['twistR'], BI['handL'], BI['handR']]].sum(1); fat = .007 + .012 * np.clip((1.45 - c['p'][:, 1]) / .3, 0, 1) + .004 * wrist; tp = c['p'] + nn * fat[:, None]
torso = quads(tp, c['w'], f0, c['u'][~low], c['t']); torso.uv[:] = .5; torso = sub(torso, torso.p[torso.tri][:, :, 1].max(1) > 1.03)
NC, LV = 10, [1.0, .78, .55, .32, .08]; th = np.linspace(0, 2 * np.pi, 41); dr = np.stack([np.sin(th), np.cos(th)], 1); ys = np.array([1.075, 1.04, .985, .94, .88, .78, .68, .55, .43, .32, .2, .13, .075])
armW = c['w'][:, [i for i, b in enumerate(B) if b[0][:3] in ('arm', 'for', 'twi', 'han', 'fin', 'thu')]].sum(1); trunk = np.unique(f0); trunk = trunk[armW[trunk] < .05]
lg = ~np.isin(np.arange(len(bodyq.p)), np.unique(bodyq.tri[isH])) & (bodyq.w[:, HB].sum(1) < .05) & (abs(bodyq.p[:, 0]) < .2 + .05 * (bodyq.p[:, 1] < 1)); rad = []
for y in ys:
    q = bodyq.p[lg & (abs(bodyq.p[:, 1] - y) < .035)][:, [0, 2]]; s = (q @ dr.T).max(0) + .012; k = trunk[abs(tp[trunk, 1] - y) < .03]
    if len(k) and y > .93: s = np.maximum(s if y < .99 else 0, (tp[k][:, [0, 2]] @ dr.T).max(0) + .004)
    rad.append(s + .062 * np.clip((.98 - y) / .9, 0, 1) ** .8)
rad = np.array(rad)
for _ in range(4): rad[2:-1] = np.maximum(rad[2:-1], (rad[1:-2] + rad[3:]) / 2)
ring = lambda y: np.array([np.interp(-y, -ys, rad[:, k]) for k in range(41)])
sk = np.array([np.stack([dr[:, 0] * q * (1 + .016 * np.clip((.9 - y) / .8, 0, 1) * np.sin(th * 9 + 1.3)), np.full(41, y), dr[:, 1] * q * (1 + .016 * np.clip((.9 - y) / .8, 0, 1) * np.sin(th * 9 + 1.3))], 1) for q, y in zip(rad, ys)])
cloth = []; cth = np.arange(NC) * 2 * np.pi / NC
for l in LV[1:]:
    R = ring(l)
    for a in cth: rr = np.interp(a, th, R); cloth.append([np.sin(a) * rr, l, np.cos(a) * rr])
GT, GL = [.55, 1.3, 2.35, 2 * np.pi - 2.35, 2 * np.pi - 1.3, 2 * np.pi - .55], [1.52, 1.385, 1.24]; NG = len(GT); NT = NB + NC * 4 + NG * 2
wide = lambda w: np.concatenate([w, np.zeros((len(w), NT - NB))], 1)
def skw(p, a):  # أوزان شبكة الذيل: خطي بين أقرب سلسلتين ومستويين
    w = np.zeros(NT); y = p[1]
    k = a / (2 * np.pi) * NC; i = int(k) % NC; f = k - int(k); L = 0
    while L < 3 and y < LV[L + 1]: L += 1
    v = np.clip((LV[L] - y) / (LV[L] - LV[L + 1]), 0, 1)
    for j, q in ((L, 1 - v), (L + 1, v)):
        if j == 0: w[0] += q
        else: w[NB + (j - 1) * NC + i] += q * (1 - f); w[NB + (j - 1) * NC + (i + 1) % NC] += q * f
    return w
sw = np.array([[skw(sk[r, k], th[k] % (2 * np.pi)) for k in range(41)] for r in range(len(ys))])
for r in range(4):  # أعلى الذيل يمشي مع الثوب عشان ما يبان فصل
    for k in range(41): n = trunk[((tp[trunk] - sk[r, k]) ** 2).sum(1).argmin()]; f = (1, 1, .6, .25)[r]; sw[r, k] = sw[r, k] * (1 - f) + wide(c['w'][n:n + 1])[0] * f
skirt = weld(grid(sk, sw, 41)); skirt.uv[:] = .5
nk = bodyq.p[lg & (abs(bodyq.p[:, 1] - 1.485) < .02) & (abs(bodyq.p[:, 0]) < .09)]; nc = (nk[:, 2].max() + nk[:, 2].min()) / 2; ta = np.linspace(0, 2 * np.pi, 29); nd = np.stack([np.sin(ta), np.cos(ta)], 1); nr = ((nk[:, [0, 2]] - [0, nc]) @ nd.T).max(0)
col = np.array([np.stack([nd[:, 0] * (nr + e), np.full(29, y) - .022 * nd[:, 1], nd[:, 1] * (nr + e) + nc], 1) for e, y in ((.02, 1.462), (.011, 1.478), (.009, 1.512), (.004, 1.513), (.003, 1.49))]); cw = np.zeros((5, 29, NB)); cw[..., BI['chest']] = .45; cw[..., BI['neck']] = .55; collar = weld(grid(col, cw, 29)); collar.uv[:] = .5
# ---------- الشماغ ----------
prof = [(0, 1.795), (.05, 1.79), (.088, 1.765), (.108, 1.725), (.114, 1.68), (.116, 1.62), (.12, 1.56), (.134, 1.51), (.166, 1.45), (.195, 1.385), (.215, 1.31), (.222, 1.24)]; an = np.linspace(.5, 2 * np.pi - .5, 53); gp = []; gw = []; top_ = tp[np.unique(f0)]
for r0, y in prof:
    d = np.stack([np.sin(an), np.cos(an)], 1); rr = np.full(53, r0); near = top_[abs(top_[:, 1] - y) < .03]
    if y < 1.5: rr = np.maximum(rr, np.minimum(((near[:, [0, 2]] - [0, hz])[abs(near[:, 0]) < .21] @ d.T).max(0) + .012, .235))
    k = np.clip((1.56 - y) / .3, 0, 1); rr = rr * (1 + .028 * k * np.sin(an * 13)); op = np.clip((y - 1.69) / .03, 0, 1); a2 = np.pi + (an - np.pi) * (1 + op * (np.pi / (np.pi - .5) - 1)); d = np.stack([np.sin(a2), np.cos(a2)], 1); gp.append(np.stack([d[:, 0] * rr * .93, np.full(53, y), d[:, 1] * rr * 1.04 + hz], 1))
gp = np.array(gp)
gq = lambda a, y: np.array([np.interp(a, an, [np.interp(-y, [-q[1] for q in prof], gp[:, k, x]) for k in range(53)]) for x in range(3)])
for l in GL[1:]:
    for a in GT: cloth.append(gq(a, l).tolist())
for r, (_, y) in enumerate(prof):
    row = []
    for a in an:
        w = np.zeros(NT); a = np.clip(a, GT[0], GT[-1]); i = min(np.searchsorted(GT, a, 'right') - 1, NG - 2); f = (a - GT[i]) / (GT[i + 1] - GT[i]); L = 0 if y > GL[1] else 1; v = np.clip((GL[L] - y) / (GL[L] - GL[L + 1]), 0, 1)
        for j, q in ((L, 1 - v), (L + 1, v)):
            if j == 0: w[BI['head']] += q
            else: w[NB + 4 * NC + (j - 1) * NG + i] += q * (1 - f); w[NB + 4 * NC + (j - 1) * NG + i + 1] += q * f
        q = .75 * np.clip((1.55 - y) / .1, 0, 1) * np.clip((1.25 - abs(a - np.pi)) / .5, 0, 1); w *= 1 - q; w[BI['chest']] += q; row.append(w)
    gw.append(row)
ghutra = grid(gp, np.array(gw), 53)
ag = []
for y, rr in ((1.728, .1135), (1.746, .108)):
    ta_, tb = np.linspace(0, 2 * np.pi, 27), np.linspace(0, 2 * np.pi, 7); G = np.array([[[(rr + .009 * np.cos(b)) * np.sin(a) * .95, y + .009 * np.sin(b), (rr + .009 * np.cos(b)) * np.cos(a) * 1.06 + hz] for a in ta_] for b in tb[::-1]]); w = np.zeros((7, 27, NB)); w[..., BI['head']] = 1; ag.append(weld(grid(G, w, 27)))
agal = cat(ag); agal.uv[:] = .5

# ---------- تجميع وكتابة ----------
def lod(near):
    k = lambda q, a, b: reduce(q, a if near else b); f = lambda q, n, *a: remap(Part(q.p, q.w, q.tri, q.uv.copy()), ATLAS[n][0], ATLAS[n][1]); W = lambda q: Part(q.p, wide(q.w) if q.w.shape[1] == NB else q.w, q.tri, q.uv)
    L = [f(k(faceq, 2700, 560), 'face'), f(k(handq, 1700, 320), 'hand'), f(k(legs, 300, 90), 'cloth'), f(k(shoes, 800, 200), 'shoe'), f(k(eyes, 172, 40), 'eye')] + ([f(brow, 'brow')] if near else []) + [f(k(torso, 2300, 800), 'cloth'), f(k(skirt, 880, 420), 'cloth'), f(k(collar, 224, 60), 'cloth'), f(k(agal, 624, 160), 'black')]
    return [('body', cat([W(q) for q in L])), ('ghutra', k(ghutra, 1144, 420))]
def pack(q, blockers, th=True):
    key = np.concatenate([q.tri.reshape(-1, 1), (q.uv.reshape(-1, 2) * 8192).round().astype(int)], 1); u, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel().reshape(-1, 3); v = u[:, 0]; p = q.p[v]; uv = q.uv.reshape(-1, 2)[first]
    n = np.zeros_like(q.p); fa = np.cross(q.p[q.tri[:, 1]] - q.p[q.tri[:, 0]], q.p[q.tri[:, 2]] - q.p[q.tri[:, 0]])
    for k in range(3): np.add.at(n, q.tri[:, k], fa)
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; n[th & ((q.p[:, 1] > 1.7945) | ((q.p[:, 1] > 1.788) & (abs(q.p[:, 0]) < .06)))] = [0, 1, 0]; U0 = np.zeros(len(q.p)); U0[q.tri.ravel()] = q.uv.reshape(-1, 2)[:, 0] * th; seam = (abs(q.p[:, 1] - 1.03) < .1) & (U0 > 800 / 1024) & (abs(q.p[:, 0]) < .24); ii = np.where(seam)[0]
    for i in ii: # خصر الثوب: نفس اتجاه السطح للقطعتين عشان ما يبان خط
        d = np.array([q.p[i, 0] / .17, 0, (q.p[i, 2] + .01) / .13]); d /= np.linalg.norm(d) + 1e-9; k = 1 - abs(q.p[i, 1] - 1.03) / .1; k = min(1, k * 1.6); n[i] = n[i] * (1 - k) + d * k; n[i] /= np.linalg.norm(n[i])
    ao = np.zeros(len(q.p)); dd = rng.normal(size=(40, 3)); dd /= np.linalg.norm(dd, axis=1)[:, None]
    for i in range(len(q.p)):  # عتمة التلامس
        o = Vector(q.p[i] + n[i] * .004); h = [blockers.ray_cast(o, Vector(d), .22)[3] for d in dd if d @ n[i] > .1]; ao[i] = 1 - .62 * np.mean([0 if x is None else 1 - x / .22 for x in h]) if h else 1
        if seam[i]: ao[i] = max(ao[i], .93)
        elif U0[i] > 800 / 1024 and 1.42 < q.p[i, 1] < 1.53 and abs(q.p[i, 0]) < .13 and q.p[i, 2] > 0: ao[i] = max(ao[i], .86) # الياقة
    w = q.w[v]; o4 = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, o4, 1); ww /= ww.sum(1, keepdims=True); wi = np.floor(ww * 255 + .5).astype(int); wi[:, 0] += 255 - wi.sum(1); a = (np.clip(ao[v], 0, 1) * 255).round().astype('u1')
    b = b''.join([np.concatenate([(p / 2.2 * 32767).round(), np.zeros((len(p), 1))], 1).astype('<i2').tobytes(), np.concatenate([(n[v] * 127).round(), np.zeros((len(p), 1))], 1).astype('i1').tobytes(), (np.clip(uv, 0, 1) * 65535).round().astype('<u2').tobytes(), o4.astype('u1').tobytes(), wi.astype('u1').tobytes(), np.stack([a, a, a, np.full(len(a), 255)], 1).astype('u1').tobytes()]); ix = inv.astype('<u2').tobytes(); return len(p), inv.size, b + ix + b'\0' * (-len(ix) % 4)
def save(name, near, far, extra_hdr, th=True):
    al = cat([Part(q.p, q.w, q.tri, q.uv) for _, q in near]); bl = BVHTree.FromPolygons([Vector(v) for v in al.p], al.tri.tolist()); hdr = {'joints': joints, 'extra': extra, 'cloth': [], 'nc': 0, 'nl': 0, 'ng': 0, 'parts': []} | extra_hdr; blob = b''
    for tag, L in (('', near), ('2', far)):
        for n, q in L: nv, ni, b = pack(q, bl, th); hdr['parts'].append([n + tag, nv, ni]); blob += b
    h = json.dumps(hdr, separators=(',', ':'), ensure_ascii=True).encode(); h += b' ' * (-len(h) % 4); d = struct.pack('<I', len(h)) + h + blob; z = gzip.compress(d, 9, mtime=0); open(OUT + name + '.bin', 'wb').write(d); open(OUT + name + '.bin.gz', 'wb').write(z); print(name, 'عظام', NB, '+ قماش', len(hdr['cloth']), [(n, v, i // 3) for n, v, i in hdr['parts']], len(z) // 1024, 'KB')
WANT = sys.argv[3:] or ['thobe', 'tee', 'shirt', 'stripe', 'jacket', 'suit', 'hair']
if 'thobe' in WANT: save('rig-thobe', lod(True), lod(False), {'cloth': np.array(cloth).round(4).tolist(), 'nc': NC, 'nl': 4, 'levels': LV, 'ng': NG, 'atlas': ATLAS})

# ---------- باقي اللبس: الجسم الظاهر بصورة مجمعة، واللبس بصورته ----------
SUITS = {'tee': ('male_casualsuit06', 'shoes06'), 'shirt': ('male_casualsuit01', 'shoes01'), 'stripe': ('male_casualsuit03', 'shoes04'), 'jacket': ('male_casualsuit05', 'shoes02'), 'suit': ('male_elegantsuit01', 'shoes03')}
up = J('neck01')[1] - .05; isF = bodyq.w[bodyq.tri].mean(1)[:, HB].sum(1) > .35
seen = np.ones(len(bodyq.tri), bool); hh = np.where(~isF & (cen[:, 1] > up - .02) & (abs(cen[:, 0]) < .13))[0]; full = rng.normal(size=(80, 3)); full /= np.linalg.norm(full, axis=1)[:, None]
for i in hh: o = Vector(cen[i] + fn[i] * 6e-4); seen[i] = sum(bt.ray_cast(o, Vector(d), .3)[0] is None for d in full if d @ fn[i] > .05) >= 2
BV = np.unique(np.concatenate([BF[:, [0, 1, 2]], BF[:, [0, 2, 3]]])[(lambda t: (t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2]))(np.concatenate([BF[:, [0, 1, 2]], BF[:, [0, 2, 3]]]))])  # رقم النقطة الأصلي
def dress(k):
    s, sh = SUITS[k]; c = fit(f'clothes/{s}/{s}.mhclo'); q = fit(f'clothes/{sh}/{sh}.mhclo'); r = comps(c['u'], len(c['t'])); fr = r[c['u'][:, 0]]; low = np.isin(fr, [i for i in np.unique(fr) if c['p'][np.unique(c['f'][fr == i])][:, 1].mean() < .86])
    hid = np.isin(BV, list(c['d'] | q['d'])); vis = ~hid[bodyq.tri].any(1); head = seen & ~isF & (cen[:, 1] > up); arm = vis & ~isF & (cen[:, 1] > .75) & (cen[:, 1] < up) & (abs(cen[:, 0]) > .12)
    # جلد فتحة الرقبة: داخل شوي عشان ما يطلع من القماش، وبلون أسفل الرقبة
    chest = (k in ('shirt', 'stripe', 'jacket')) & ~isF & ~head & (cen[:, 1] > 1.34) & (abs(cen[:, 0]) < .07) & (cen[:, 2] > .02)
    top = quads(c['p'], c['w'], c['f'][~low], c['u'][~low], c['t']); legs_ = quads(c['p'], c['w'], c['f'][low], c['u'][low], c['t']) if low.any() else None; sho = quads(q['p'], q['w'], q['f'], q['u'], q['t']); hdr = {'atlas': ATLAS2}; nt = 0
    if k in ('jacket', 'suit'):  # ذيل الجاكيت: حلقة عظام بأسفله
        n = 10; aw = top.w[:, [i for i, b in enumerate(B) if b[0][:3] in ('arm', 'for', 'twi', 'han', 'fin', 'thu')]].sum(1); t0 = aw < .1; hem = top.p[t0, 1].min(); hem = max(hem, .8); y1 = hem + .16; a = np.arctan2(top.p[:, 0], top.p[:, 2] - .0) % (2 * np.pi); ring_ = t0 & (abs(top.p[:, 1] - hem - .03) < .035); bones_ = []
        for i in range(n):
            t = i * 2 * np.pi / n; m = ring_ & (abs((a - t + np.pi) % (2 * np.pi) - np.pi) < .5); g_ = top.p[m]; rr = np.hypot(g_[:, 0], g_[:, 2]).max(); bones_.append([np.sin(t) * rr, hem, np.cos(t) * rr])
        w = np.concatenate([top.w, np.zeros((len(top.w), n))], 1); v = np.clip((y1 - top.p[:, 1]) / (y1 - hem), 0, 1) ** 1.3 * (aw < .1); w[:, :NB] *= (1 - v)[:, None]; ki = a / (2 * np.pi) * n; i0 = ki.astype(int) % n; f = ki - ki.astype(int); I = np.arange(len(w)); w[I, NB + i0] += v * (1 - f); w[I, NB + (i0 + 1) % n] += v * f; top.w = w; hdr |= {'cloth': np.array(bones_).round(4).tolist(), 'nc': n, 'nl': 1}; nt = n; print(k, 'طرف', round(hem, 3))
    wd = lambda q: Part(q.p, np.concatenate([q.w, np.zeros((len(q.w), NB + nt - q.w.shape[1]))], 1), q.tri, q.uv); f = lambda q, n: remap(Part(q.p, q.w, q.tri, q.uv.copy()), ATLAS2[n][0], ATLAS2[n][1]); out = []
    for near in (1, 0):
        R_ = lambda q, a, b: reduce(q, a if near else b); L = [f(R_(sub(bodyq, head), 2500, 520), 'face'), f(R_(handq, 1700, 320), 'hand'), f(R_(sho, 900, 200), 'shoe'), f(R_(eyes, 172, 40), 'eye')] + ([f(brow, 'brow')] if near else [])
        if arm.sum() > 100:
            for sd, m in (('armL', cen[:, 0] > 0), ('armR', cen[:, 0] < 0)): L.append(f(R_(sub(bodyq, arm & m), 260, 70), sd))
        if chest.sum():
            ch = R_(sub(bodyq, chest), 160, 50); nb = head & (cen[:, 1] < up + .02) & (abs(cen[:, 0]) < .05) & (cen[:, 2] > 0); ch.uv[:] = np.median(bodyq.uv[nb].reshape(-1, 2), 0); ch.p[:, 2] -= .012 * np.clip((up - .01 - ch.p[:, 1]) / .05, 0, 1); L.append(f(ch, 'face'))
        a = R_(top, 3300 if legs_ else 4300, 1000 if legs_ else 1300); ws = [wd(a)] + ([wd(R_(legs_, 1300, 420))] if legs_ else [])
        if near: hdr['tint'] = int(len(a.tri) * 3)
        out.append([('body', cat([wd(x) for x in L])), ('wear', cat(ws))])
    save('rig-' + k, *out, hdr, False)
for k in SUITS:
    if k in WANT: dress(k)
if 'hair' in WANT:
    H = {}
    for n in ('short01', 'short02', 'short04'): h = fit(f'hair/{n}/{n}.mhclo'); h = quads(h['p'], h['w'], h['f'], h['u'], h['t']); h.w[:] = 0; h.w[:, BI['head']] = 1; H[n] = h
    save('rig-hair', [(n, reduce(h, 1900)) for n, h in H.items()], [(n, reduce(h, 520)) for n, h in H.items()], {'joints': [], 'extra': {}}, False)
