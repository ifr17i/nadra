# لاعبين البلياردو: جسم وملابس MakeHuman (CC0)، والبدلة من Microsoft Rocketbox (MIT)، على هيكل عظمي واحد. يطلع ملفات خفيفة للعبة
# قبلها: <بايثون بلندر> rocketbox.py Business_Male_02.fbx rb.npz ، وبجنبه صور m008_body_color.tga و m008_body_normal.tga
# التشغيل: <بايثون بلندر> men.py <مجلد data من حزمة makehuman-data 1.1.1> <مجلد Rocketbox> <مجلد الناتج>
import sys, json, struct, gzip
import numpy as np, bpy
from mathutils import Vector; from mathutils.bvhtree import BVHTree
from PIL import Image, ImageFilter, ImageDraw
from scipy.spatial import cKDTree
A = [a for a in sys.argv[1:] if not a.startswith('only=')][-3:]; D, RB, OUT = A[0] + '/', A[1] + '/', A[2] + '/'
def npz(f):
    z = np.load(D + f, allow_pickle=True); return {k: z[k] for k in z.files}
base = npz('3dobjs/base.npz'); T = np.load(D + 'targets.npz', allow_pickle=True); C = base['coord'].astype(float).copy()
def target(n, w):
    n = 'targets/' + n; C[T[n + '.index']] += T[n + '.vector'].reshape(-1, 3) * 1e-3 * w
target('macrodetails/caucasian-male-young', 1); target('macrodetails/universal-male-young-averagemuscle-averageweight', 1); target('macrodetails/height/male-young-averagemuscle-averageweight-maxheight', .12)
g = base['fgstr'].tobytes().decode(); ix = list(base['fgidx']) + [len(g)]; names = [g[a:b] for a, b in zip(ix[:-1], ix[1:])]
bodyF = np.isin(base['group'], [i for i, n in enumerate(names) if n == 'body']); BF, BU = base['fvert'][bodyF].astype(int), base['fuvs'][bodyF].astype(int)
# الهيكل والأوزان
SK = json.load(open(D + 'rigs/default.mhskel')); WJ = json.load(open(D + 'rigs/default_weights.mhw'))['weights']; bones = list(SK['bones']); bi = {b: i for i, b in enumerate(bones)}
WT = np.zeros((len(C), len(bones)))
for b, l in WJ.items():
    for v, w in l: WT[int(v), bi[b]] += w
s0 = WT.sum(1); WT[s0 == 0, bi['root']] = 1; WT /= WT.sum(1, keepdims=True)
bv = np.unique(BF); S = 1.77 / (C[bv, 1].max() - C[bv, 1].min()); y0 = C[bv, 1].min()
J = lambda n: C[SK['joints'][n]].mean(0)
kids = {b: [] for b in bones}
for b in bones:
    if SK['bones'][b]['parent']: kids[SK['bones'][b]['parent']].append(b)
def sub(b): return [b] + [x for k in kids[b] for x in sub(k)]
P3 = lambda p: (np.asarray(p) - [0, y0, 0]) * S        # لمتر، والأرض صفر
head = {b: P3(J(SK['bones'][b]['head'])) for b in bones}; tail = {b: P3(J(SK['bones'][b]['tail'])) for b in bones}
def fit(f):  # ملبس من mhclo على جسمنا
    L = open(D + f).read().split('\n'); sc = [1, 1, 1]; rows = []; dele = []; mode = ''
    for l in L:
        p = l.split()
        if not p or p[0][0] == '#': continue
        if p[0] in ('x_scale', 'y_scale', 'z_scale'):
            a = 'xyz'.index(p[0][0]); sc[a] = abs(C[int(p[1]), a] - C[int(p[2]), a]) / float(p[3]); continue
        if p[0] == 'verts': mode = 'v'; continue
        if p[0] == 'delete_verts': mode = 'd'; continue
        if mode == 'd':
            if not (p[0].isdigit() or p[0] == '-'): mode = ''; continue
            i = 0
            while i < len(p):
                if i + 2 < len(p) and p[i + 1] == '-': dele += range(int(p[i]), int(p[i + 2]) + 1); i += 3
                else: dele.append(int(p[i])); i += 1
        elif mode == 'v':
            try: [float(q) for q in p]
            except ValueError: continue
            if len(p) == 1: rows.append((int(p[0]), 0, 0, 1, 0, 0, 0, 0, 0))
            else: rows.append((*map(int, p[:3]), *map(float, p[3:9])))
    r = np.array(rows, float); V = r[:, :3].astype(int); w = r[:, 3:6]; pos = (C[V] * w[:, :, None]).sum(1) + r[:, 6:9] * sc; W = (WT[V] * w[:, :, None]).sum(1); W = np.clip(W, 0, None); W /= W.sum(1, keepdims=True)
    m = npz(f.replace('.mhclo', '.npz')); return dict(p=P3(pos), w=W, f=m['fvert'].astype(int), u=m['fuvs'].astype(int), t=m['texco'], d=set(dele))
# ---------- الوضعيات ----------
def rotm(ax, a): ax = np.asarray(ax, float); ax = ax / np.linalg.norm(ax); K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]); return np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K
def between(a, b):
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); c = np.cross(a, b); n = np.linalg.norm(c); return np.eye(3) if n < 1e-8 else rotm(c, np.arctan2(n, a @ b))
class Pose:
    def __init__(s): s.R = {b: np.eye(3) for b in bones}; s.t = {b: np.zeros(3) for b in bones}
    def at(s, b, p): return s.R[b] @ p + s.t[b]
    def h(s, b): return s.at(b, head[b])
    def e(s, b): return s.at(b, tail[b])
    def rot(s, b, R, piv=None):
        p = s.h(b) if piv is None else piv
        for k in sub(b): s.t[k] = R @ (s.t[k] - p) + p; s.R[k] = R @ s.R[k]
    def move(s, d):
        for b in bones: s.t[b] = s.t[b] + d
    def ik(s, up, lo, end, to, pole):  # عظمتين
        a, b, c = s.h(up), s.h(lo), s.h(end); l1, l2 = np.linalg.norm(b - a), np.linalg.norm(c - b); to = np.asarray(to, float); d = to - a; n = np.linalg.norm(d); n2 = min(n, (l1 + l2) * .998); d = d / n; to = a + d * n2
        x = (l1 * l1 - l2 * l2 + n2 * n2) / (2 * n2); h = np.sqrt(max(0, l1 * l1 - x * x)); q = np.asarray(pole, float) - a; q = q - d * (q @ d); q /= np.linalg.norm(q); mid = a + d * x + q * h
        s.rot(up, between(b - a, mid - a)); s.rot(lo, between(s.h(end) - s.h(lo), to - s.h(lo)))
    def palm(s, side):
        w, i, k, m = s.h('wrist.' + side), s.h('finger2-1.' + side), s.h('finger5-1.' + side), s.h('finger3-1.' + side); f = m - w; f /= np.linalg.norm(f); n = np.cross(i - w, k - w) * (-1 if side == 'L' else 1); n /= np.linalg.norm(n); return f, n  # n: من ظهر اليد لبطنها
    def hand(s, side, fw, nm):
        f, n = s.palm(side); A = lambda f, n: np.stack([f, (n - f * (n @ f)) / np.linalg.norm(n - f * (n @ f)), np.cross(f, (n - f * (n @ f)) / np.linalg.norm(n - f * (n @ f)))], 1)
        fw = np.asarray(fw, float); fw /= np.linalg.norm(fw); s.rot('wrist.' + side, A(fw, np.asarray(nm, float)) @ A(f, n).T)
    def curl(s, side, a, th=.5, fs='2345'):
        for q in fs:
            for j, k in ((1, 1), (2, 1.05), (3, .7)):
                b = f'finger{q}-{j}.{side}'; f, n = s.palm(side); ax = np.cross(f, n); s.rot(b, rotm(ax, a * k))
        # الإبهام يقفل فوق السبابة من الجهة الثانية للعصا
        F = lambda q, k: f'finger{q}-{k}.{side}'; c = (s.h(F(2, 1)) + s.h(F(2, 3)) + s.e(F(2, 3)) + s.h(F(3, 1)) + s.h(F(3, 3)) + s.e(F(3, 3))) / 6; t = (s.h(F(2, 3)) * .5 + s.h(F(3, 3)) * .5); t = t + (t - c) / np.linalg.norm(t - c) * .013
        for _ in range(12):
            for j in (3, 2, 1):
                h = s.h(F(1, j)); a_, b_ = s.e(F(1, 3)) - h, t - h; x = np.cross(a_, b_); l = np.linalg.norm(x); g = np.arctan2(l, a_ @ b_)
                if l > 1e-9: s.rot(F(1, j), rotm(x, min(g, .12) * th * (1.2 if j > 1 else .8)))
def apply(P, p, w):
    r = np.zeros_like(p)
    for i, b in enumerate(bones):
        k = w[:, i]; q = k > 0
        if q.any(): r[q] += k[q, None] * (p[q] @ P.R[b].T + P.t[b])
    return r
def comps(f, n):
    r = np.arange(n)
    for _ in range(60):
        m = r[f].min(1); o = r.copy()
        for k in range(f.shape[1]): np.minimum.at(r, f[:, k], m)
        if (o == r).all(): break
    return r
# ---------- الهيكل المختصر: 34 عظمة. اليد اليمين مقفلة على العصا دايم، واليسار أصابعها تتحرك عشان الجسر ----------
X, Y, Z = np.eye(3); FI = {'i': 2, 'm': 3, 'r': 4, 'p': 5}
BN = ['hips', 'sp1', 'sp2', 'chest', 'neck', 'head', 'clL', 'uaL', 'faL', 'twL', 'haL'] + [k + j for k in 'imrpt' for j in '12'] + ['clR', 'uaR', 'faR', 'twR', 'haR', 'thL', 'shL', 'ftL', 'toL', 'thR', 'shR', 'ftR', 'toR']; BI = {b: i for i, b in enumerate(BN)}
JN = {'hips': 'spine05', 'sp1': 'spine04', 'sp2': 'spine02', 'chest': 'spine01', 'neck': 'neck01', 'head': 'head', **{k + '1': f'finger{v}-1.L' for k, v in FI.items()}, **{k + '2': f'finger{v}-2.L' for k, v in FI.items()}, 't1': 'finger1-1.L', 't2': 'finger1-2.L'}
for s in 'LR': JN |= {'cl' + s: 'clavicle.' + s, 'ua' + s: 'upperarm01.' + s, 'fa' + s: 'lowerarm01.' + s, 'tw' + s: 'lowerarm02.' + s, 'ha' + s: 'wrist.' + s, 'th' + s: 'upperleg01.' + s, 'sh' + s: 'lowerleg01.' + s, 'ft' + s: 'foot.' + s, 'to' + s: 'toe2-1.' + s}
def short(b):
    p, s = (b.split('.') + [''])[:2]
    for q, r in (('spine05', 'hips'), ('spine04', 'sp1'), ('spine03', 'sp1'), ('spine02', 'sp2'), ('spine01', 'chest'), ('breast', 'chest'), ('neck', 'neck'), ('root', 'hips'), ('pelvis', 'hips')):
        if p.startswith(q): return r
    for q, r in (('clavicle', 'cl'), ('shoulder', 'cl'), ('upperarm', 'ua'), ('lowerarm01', 'fa'), ('lowerarm02', 'tw'), ('wrist', 'ha'), ('metacarpal', 'ha'), ('upperleg', 'th'), ('lowerleg', 'sh'), ('foot', 'ft'), ('toe', 'to')):
        if p.startswith(q): return r + s
    if p.startswith('finger'):
        if s == 'R': return 'haR'
        f, j = int(p[6]), int(p[8]); return 't' + '122'[j - 1] if f == 1 else 'imrp'[f - 2] + '122'[j - 1]
    return 'head'
MM = np.zeros((len(bones), len(BN)))
for i, b in enumerate(bones): MM[i, BI[short(b)]] = 1
JT = np.array([head[JN[b]] for b in BN])
# اليد اليمين: تقفل حول العصا
PR = Pose(); PR.curl('R', .95, 1)
def rest(p, w): return apply(PR, p, w)
f_, n_ = PR.palm('R'); GRIP = dict(f=f_, n=n_); fl, nl = PR.palm('L')

# ---------- القطع: نقاط مشتركة، وتخفيف ببلندر، وبعدها رؤوس حسب الصورة ----------
def tri(f): t = np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]]); return t
def piece(p, w, f, u, t, uv=lambda a: a, **k):  # f,u: مضلعات رباعية
    tf, tu = tri(f), tri(u); ok = (tf[:, 0] != tf[:, 1]) & (tf[:, 1] != tf[:, 2]) & (tf[:, 0] != tf[:, 2]); tf, tu = tf[ok], tu[ok]; return dict(p=p, w=w, f=tf, uv=uv(t[tu.ravel()]).reshape(-1, 3, 2), n=None, **k)
def compact(q): v, i = np.unique(q['f'], return_inverse=True); q['p'], q['w'], q['f'] = q['p'][v], q['w'][v], i.reshape(-1, 3); return q
def thin(q, n):  # يخفف لين n مثلث ويحافظ على الأوزان والصورة
    q = compact(q)
    if len(q['f']) <= n: return q
    m = bpy.data.meshes.new('m'); m.from_pydata(q['p'].tolist(), [], q['f'].tolist()); l = m.uv_layers.new(); 
    # from_pydata يحافظ على ترتيب المثلثات
    l.data.foreach_set('uv', q['uv'].reshape(-1).astype('f')); o = bpy.data.objects.new('o', m); bpy.context.scene.collection.objects.link(o); nb = q['w'].shape[1]; gs = [o.vertex_groups.new(name=str(i)) for i in range(nb)]
    for i, g in enumerate(gs):
        for v in np.where(q['w'][:, i] > .004)[0]: g.add([int(v)], float(q['w'][v, i]), 'REPLACE')
    d = o.modifiers.new('d', 'DECIMATE'); d.ratio = n / len(q['f']); d.use_collapse_triangulate = True; e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); r = e.to_mesh(); r.calc_loop_triangles(); r_uv = np.empty(len(r.loops) * 2, 'f'); r.uv_layers[0].data.foreach_get('uv', r_uv); r_uv = r_uv.reshape(-1, 2); tl = np.array([t.loops for t in r.loop_triangles]); f = np.array([t.vertices for t in r.loop_triangles]); p = np.array([v.co for v in r.vertices]); w = np.zeros((len(p), nb))
    for v in r.vertices:
        for g in v.groups: w[v.index, g.group] = g.weight
    w /= w.sum(1, keepdims=True); e.to_mesh_clear(); bpy.data.objects.remove(o); out = {**q, 'p': p, 'w': w, 'f': f, 'uv': r_uv[tl]}; return out
def smooth(p, f):  # تنعيم حسب المكان، عشان ما يبان خط بين القطع
    g = np.unique(np.round(p * 20000).astype(int), axis=0, return_inverse=True)[1].ravel(); n = np.zeros((g.max() + 1, 3)); fn = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]])
    for k in range(3): np.add.at(n, g[f[:, k]], fn)
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; return n[g]
# ---------- وضعية واقفة بسيطة لحساب التظليم ----------
def fk(R):  # R: دوران كل عظمة بالعالم
    par = dict(sp1='hips', sp2='sp1', chest='sp2', neck='chest', head='neck'); out = {}
    for b in BN:
        s = b[-1]; pa = par.get(b) or {'cl': 'chest', 'ua': 'cl' + s, 'fa': 'ua' + s, 'tw': 'fa' + s, 'ha': 'tw' + s, 'th': 'hips', 'sh': 'th' + s, 'ft': 'sh' + s, 'to': 'ft' + s}.get(b[:2]) or (None if b == 'hips' else b[0] + '1' if b[1] == '2' else 'haL')
        if pa is None: out[b] = (R.get(b, np.eye(3)), JT[0]); continue
        r, q = out[pa]; out[b] = (R[b] if b in R else r, q + r @ (JT[BI[b]] - JT[BI[pa]]))
    return out
def skin(P, p, w):
    r = np.zeros_like(p)
    for b, (R, q) in P.items():
        k = w[:, BI[b]]; m = k > 0; r[m] += k[m, None] * ((p[m] - JT[BI[b]]) @ R.T + q)
    return r
def down(b, c, to): d = JT[BI[c]] - JT[BI[b]]; return between(d, np.asarray(to, float))
AOP = fk({'uaL': down('uaL', 'faL', [.12, -1, .02]), 'faL': down('faL', 'haL', [.0, -1, .3]), 'uaR': down('uaR', 'faR', [-.12, -1, .02]), 'faR': down('faR', 'haR', [0, -1, .3]), 'thL': down('thL', 'shL', [.02, -1, .03]), 'shL': down('shL', 'ftL', [.02, -1, -.05]), 'thR': down('thR', 'shR', [-.02, -1, .03]), 'shR': down('shR', 'ftR', [-.02, -1, -.05]), 'ftL': np.eye(3), 'ftR': np.eye(3)})
NB = len(BN); rng = np.random.default_rng(1); S0 = rng.normal(size=(56, 3)); S0 /= np.linalg.norm(S0, axis=1, keepdims=True)
def fold(w): w = w.copy(); w[:, 0] += w[:, NB:].sum(1) if w.shape[1] == NB + 2 else 0; w[:, BI['chest']] += w[:, NB:].sum(1) if w.shape[1] > NB + 2 else 0; return w[:, :NB]  # عظام القماش تتبع أصلها
def shade(parts, dist=.3):  # تظليم كل نقطة من اللي حولها
    P = [q['pose'] if 'pose' in q else skin(AOP, q['p'], fold(q['w'])) for q in parts]; o = 0; V_, F_ = [], []
    for q, p in zip(parts, P): V_.append(p); F_.append(q['f'] + o); o += len(p)
    t = BVHTree.FromPolygons([Vector(v) for v in np.concatenate(V_)], np.concatenate(F_).tolist())
    for q, p in zip(parts, P):
        n = smooth(p, q['f']); a = np.zeros(len(p))
        for i in range(len(p)):
            s = S0 + n[i] * 1.02; s /= np.linalg.norm(s, axis=1, keepdims=True); c = Vector(p[i] + n[i] * .004); h = 0
            for d in s:
                r = t.ray_cast(c, Vector(d), dist)
                if r[0] is not None: h += 1 - (r[3] / dist) ** 1.5
            a[i] = 1 - h / len(s)
        q['ao'] = a
def write(name, groups, extra={}):  # groups: {اسم: [قطع]} كل مجموعة أمر رسم واحد
    hd = []; blob = b''
    for n, ps in groups.items():
        co = {k: [] for k in ('p', 'n', 'uv', 'w', 'e')}; ix = []; o = 0
        for q in ps:
            f = q['f']; c = f.ravel(); nn = q['n'].reshape(-1, 3) if q['n'] is not None else smooth(q['p'], f)[c]; uv = q['uv'].reshape(-1, 2); key = np.concatenate([c[:, None], np.round(uv * 16384).astype(int), np.round(nn * 12).astype(int) if q['n'] is not None else np.zeros((len(c), 1), int)], 1); _, a, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); w = q['w'][c[a]]
            t = lambda k, d: np.full(len(a), q.get(k, d), float) if np.ndim(q.get(k, d)) == 0 else q[k].reshape(-1)[a]; co['p'].append(q['p'][c[a]]); co['n'].append(nn[a]); co['uv'].append(uv[a]); co['w'].append(w); co['e'].append(np.stack([q['ao'][c[a]] if 'ao' in q else np.ones(len(a)), t('tint', 0), t('gloss', 0), t('weave', 0)], 1)); ix.append(inv.reshape(-1, 3) + o); o += len(a)
        m = max(w.shape[1] for w in co['w']); W_ = np.concatenate([np.pad(w, ((0, 0), (0, m - w.shape[1]))) for w in co['w']])
        p, nr, uv, e = [np.concatenate(co[k]) for k in ('p', 'n', 'uv', 'e')]; i = np.concatenate(ix); si = np.argsort(-W_, 1)[:, :4]; sw = np.take_along_axis(W_, si, 1); sw /= sw.sum(1, keepdims=True); sq = np.floor(sw * 255).astype(int); sq[:, 0] += 255 - sq.sum(1); si = np.where(sq > 0, si, 0)
        # ترتيب المثلثات يقلل حجم الملف
        nv = len(p); assert nv < 65536; b = b''.join([(p / 2.2 * 32767).round().clip(-32767, 32767).astype('<i2').tobytes(), (nr * 127).round().astype('i1').tobytes(), (np.clip(uv, 0, 1) * 65535).round().astype('<u2').tobytes()]); b = b[:nv * 6] + b'\0' * (-(nv * 6) % 4) + b[nv * 6:nv * 9] + b'\0' * (-(nv * 9 + (-(nv * 6) % 4)) % 4) + b[nv * 9:]; b += si.astype('u1').tobytes() + sq.astype('u1').tobytes() + (e * 255).round().clip(0, 255).astype('u1').tobytes(); b += b'\0' * (-len(b) % 4); b += i.astype('<u2').tobytes(); b += b'\0' * (-len(b) % 4); hd.append([n, nv, i.size]); blob += b
    h = json.dumps(dict(parts=hd, **extra), separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); d = struct.pack('<I', len(h)) + h + blob; open(OUT + name + '.bin', 'wb').write(d); g = gzip.compress(d, 9, mtime=0); open(OUT + name + '.bin.gz', 'wb').write(g); print(name, [(n, v, i // 3) for n, v, i in hd], len(g) // 1024, 'KB', flush=True)
webp = lambda im, n, q=82: im.save(OUT + n + '.webp', quality=q, method=6)
def raster(tris, size):
    m = Image.new('L', (size, size)); d = ImageDraw.Draw(m)
    for t in tris: d.polygon([(x * size, (1 - y) * size) for x, y in t], fill=255, outline=255)
    return m.filter(ImageFilter.MaxFilter(5))
handW = [bi[b] for b in bones if b.startswith(('finger', 'metacarpal', 'wrist'))]; armW = [bi[b] for b in bones if b.startswith(('upperarm', 'lowerarm', 'shoulder', 'clavicle'))]; RC = rest(P3(C), WT); up = head['neck01'][1] - .05; ONLY = A0.split(',') if (A0 := next((a[5:] for a in sys.argv if a.startswith('only=')), '')) else None; want = lambda n: ONLY is None or n in ONLY
isH = lambda w: w[handW].sum() > .35
# ---------- البشرة: نقص الراس والرقبة واليدين والذراع من صورة MakeHuman ونكبّرهم، والعيون والحواجب معهم بنفس الصورة ----------
N = 1024; SRC = 2048 / 1400  # المستطيلات بمقاس 1400: مصدر (x,y,w,h) ومكان (x,y,w,h) بمقاس 1024
RECT = [((886, 248, 514, 950), (0, 0, 554, 1024)), ((496, 1114, 580, 280), (560, 0, 464, 224)), ((285, 25, 495, 250), (560, 230, 464, 234)), ((2, 135, 300, 215), (560, 470, 230, 165)), ((760, 135, 300, 215), (794, 470, 230, 165))]; EYE = (600, 660, 180, 180)
def skuv(t):
    x, y = t[:, 0] * 1400, (1 - t[:, 1]) * 1400; o = np.full((len(t), 2), -1.)
    c = t.reshape(-1, 3, 2).mean(1) if len(t) % 3 == 0 else t; cx, cy = np.repeat(c[:, 0] * 1400, 3), np.repeat((1 - c[:, 1]) * 1400, 3)
    for (a, b, w, h), (d, e, q, r) in RECT[::-1]: m = (cx >= a) & (cx <= a + w) & (cy >= b) & (cy <= b + h); o[m] = np.stack([(d + (x[m] - a) / w * q) / N, 1 - (e + (y[m] - b) / h * r) / N], 1)
    if (o[:, 0] < 0).any(): print('بشرة برا الصورة', (o[:, 0] < 0).sum())
    return np.clip(o, 0, 1)
uc = base['texco'][BU].mean(1) * [1400, -1400] + [0, 1400]; vis = np.any([(uc[:, 0] > a) & (uc[:, 0] < a + w) & (uc[:, 1] > b) & (uc[:, 1] < b + h) for (a, b, w, h), _ in RECT], 0)  # جوف الفم والعين ما ينشاف
def body(dele, keep, n):
    f = np.array([bool(o) and not (set(q) & dele) and keep(P3(C[q]).mean(0), WT[q].mean(0)) for q, o in zip(BF.tolist(), vis)]); return thin(piece(RC, WT @ MM, BF[f], BU[f], base['texco'], skuv), n)
def mh(c, n, m=None, uv=lambda a: a, **k): m = np.ones(len(c['f']), bool) if m is None else m; return thin(piece(rest(c['p'], c['w']), c['w'] @ MM, c['f'][m], c['u'][m], c['t'], uv, **k), n)
face = body(set(), lambda q, w: q[1] > up and abs(q[0]) < .105 and not isH(w), 3800); hands = body(set(), lambda q, w: isH(w) and q[1] < up, 3000)
eyuv = lambda t: np.stack([(EYE[0] + t[:, 0] * EYE[2]) / N, 1 - (EYE[1] + (1 - t[:, 1]) * EYE[3]) / N], 1); eyes = mh(fit('eyes/low-poly/low-poly.mhclo'), 999, uv=eyuv, gloss=1); hair = {n: mh(fit(f'hair/{n}/{n}.mhclo'), 2600) for n in ('short01', 'short02', 'short04') if want('head')}
if want('head'):
    shade([face, hands, eyes], .12); fa = [face['ao'], hands['ao'], eyes['ao']]
    for h in hair.values(): shade([h, face], .05)
    face['ao'], hands['ao'], eyes['ao'] = fa; face_ao = [face, hands, eyes]; write('man-head', {'skin': face_ao, **{k: [v] for k, v in hair.items()}}, dict(J=JT.round(4).tolist(), f=f_.round(4).tolist(), n=n_.round(4).tolist(), fl=fl.round(4).tolist(), nl=nl.round(4).tolist()))
def skins():
    im = Image.open(D + 'skins/textures/young_lightskinned_male_diffuse.png').convert('RGB'); sk = Image.new('RGB', (N, N), (201, 150, 120)); 
    for (a, b, w, h), (d, e, q, r) in RECT: sk.paste(im.crop([int(v * SRC) for v in (a, b, a + w, b + h)]).resize((q, r), Image.LANCZOS), (d, e))
    sk.paste(Image.open(D + 'eyes/materials/brown_eye.png').convert('RGB').resize(EYE[2:], Image.LANCZOS), EYE[:2]); sk0 = np.asarray(sk).astype(float)
    # مكان كل نقطة من الوجه بالمتر، عشان نرسم الحواجب واللحية
    pos = np.zeros((N, N, 3)); RP = P3(C); ff = piece(RP, WT, BF, BU, base['texco'], lambda t: t); cen = RP[ff['f']].mean(1); hf = (cen[:, 1] > 1.42) & (abs(cen[:, 0]) < .12) & (ff['uv'][:, :, 0].mean(1) > 886 / 1400) & (ff['uv'][:, :, 1].mean(1) > 1 - 1198 / 1400)
    for f, q in zip(ff['f'][hf], skuv(ff['uv'][hf].reshape(-1, 2)).reshape(-1, 3, 2)):
        q = q * [N, -N] + [0, N]; lo, hi = np.floor(q.min(0)).astype(int) - 1, np.ceil(q.max(0)).astype(int) + 1; lo = np.clip(lo, 0, N - 1); hi = np.clip(hi, 0, N - 1); xx, yy = np.meshgrid(np.arange(lo[0], hi[0] + 1), np.arange(lo[1], hi[1] + 1)); a, b, c_ = q; dt = (b[0] - a[0]) * (c_[1] - a[1]) - (c_[0] - a[0]) * (b[1] - a[1])
        if abs(dt) < 1e-9: continue
        w1 = ((xx - a[0]) * (c_[1] - a[1]) - (c_[0] - a[0]) * (yy - a[1])) / dt; w2 = ((b[0] - a[0]) * (yy - a[1]) - (xx - a[0]) * (b[1] - a[1])) / dt; m = (w1 >= -.05) & (w2 >= -.05) & (w1 + w2 <= 1.05); v = RP[f]; pos[yy[m], xx[m]] = v[0] + w1[m][:, None] * (v[1] - v[0]) + w2[m][:, None] * (v[2] - v[0])
    x, y, z = abs(pos[..., 0]), pos[..., 1], pos[..., 2]; has = y > .1
    # الحواجب: نسقط بطاقة الحاجب على الوجه
    b = fit('eyebrows/eyebrow002/eyebrow002.mhclo'); bt, bu = tri(b['f']), tri(b['u']); ba = np.asarray(Image.open(D + 'eyebrows/eyebrow002/eyebrow002.png').convert('RGBA')).astype(float) / 255; r = np.random.default_rng(2); P_, A_ = [], []
    for t, u in zip(b['p'][bt], b['t'][bu]): k = r.random((900, 2)); m = k.sum(1) > 1; k[m] = 1 - k[m]; P_.append(t[0] + k[:, :1] * (t[1] - t[0]) + k[:, 1:] * (t[2] - t[0])); q = u[0] + k[:, :1] * (u[1] - u[0]) + k[:, 1:] * (u[2] - u[0]); A_.append(ba[np.clip(((1 - q[:, 1]) * ba.shape[0]).astype(int), 0, ba.shape[0] - 1), np.clip((q[:, 0] * ba.shape[1]).astype(int), 0, ba.shape[1] - 1), 3])
    kd = cKDTree(np.concatenate(P_)); A_ = np.concatenate(A_); m = has & (y > 1.6); dd, ii = kd.query(pos[m], k=3); br = np.zeros((N, N)); br[m] = (A_[ii] * (dd < .007)).mean(1); br = np.asarray(Image.fromarray((br * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.6))).astype(float)[..., None] / 255; sk0 = sk0 * (1 - .85 * br) + np.array([30, 21, 16]) * .85 * br
    fp = RP[np.unique(ff['f'][hf])]; nose = fp[fp[:, 2].argmax()]; mouth = P3(J('oris05____head')); ss = lambda v, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)); ez = head['eye.L'][1]; mo = mouth[1]
    line = mo + .012 + .035 * ss(x, .03, .068); jaw = (1 - ss(y, line - .006, line + .006)) * ss(z, nose[2] - .125, nose[2] - .108) * ss(y, mo - .085, mo - .055)
    side = ss(x, .055, .062) * (1 - ss(y, ez - .005, ez + .015)) * ss(z, nose[2] - .135, nose[2] - .122) * (1 - ss(z, nose[2] - .1, nose[2] - .088)) * (y > mo)
    mst = (1 - ss(abs(y - (mo + .0135)), .004, .0075)) * (1 - ss(x, .026, .034)) * (z > nose[2] - .06); lips = np.clip(1 - np.hypot(x / .027, (y - mo) / .0095), 0, 1) > 0; B_ = np.clip(np.maximum(np.maximum(jaw, side), mst), 0, 1) * ~lips * has
    nz = np.asarray(Image.fromarray((np.random.default_rng(3).random((N, N)) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))).astype(float) / 255; B_ = np.asarray(Image.fromarray((B_ * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(2.2))).astype(float) / 255; al = np.clip(B_ * (.8 + (nz - .5) * 1.3), 0, .94)[..., None]
    webp(Image.fromarray(sk0.clip(0, 255).astype('uint8')), 'man-skin', 84); webp(Image.fromarray((sk0 * (1 - al) + np.array([26, 18, 14]) * al).clip(0, 255).astype('uint8')), 'man-beard', 84)
    for n in hair: webp(Image.open(D + f'hair/{n}/{n}_diffuse.png').convert('RGBA').resize((512, 512), Image.LANCZOS), 'man-' + n, 70)
if want('skin'): skins()

# ---------- البدلة: من Rocketbox، ننقلها على هيكلنا عظمة عظمة ----------
def rocket():
    z = np.load(RB + 'rb.npz', allow_pickle=True); j = dict(zip(z['jn'], z['j'])); b = list(z['b']); W = z['W']; H = lambda n: JT[BI[n]]; T_ = {}
    ya, yb, Ya, Yb = j['L Thigh'][1], j['Neck'][1], H('thL')[1], H('neck')[1]; sy = (Yb - Ya) / (yb - ya); zo = lambda y: np.interp(y, [ya, yb], [H('thL')[2] - j['L Thigh'][2], H('neck')[2] - j['Neck'][2]]); sx = H('uaL')[0] / j['L UpperArm'][0]; print('مقاس الجذع', round(sy, 3), round(sx, 3)); sx = max(sx, .97)
    tor = lambda p: np.stack([p[:, 0] * sx, Ya + (p[:, 1] - ya) * sy, p[:, 2] * .98 + zo(p[:, 1])], 1), np.diag([sx, sy, .98])
    def seg(a, c, A_, C_, k=1.):  # يلف القطعة من a..c إلى A..C ويمدها بطولها
        d, D_ = c - a, C_ - A_; l, L_ = np.linalg.norm(d), np.linalg.norm(D_); u = d / l; R = between(d, D_); S_ = np.eye(3) * k + np.outer(u, u) * (L_ / l - k); M = R @ S_; return (lambda p: (p - a) @ M.T + A_), M
    v = z['v']; o = np.zeros_like(v); Nn = np.zeros((len(v), 3, 3)); w = np.zeros((len(v), NB))
    for i, n in enumerate(b):
        k = W[:, i]
        if not k.any(): continue
        s = n[0]; r = n[2:] if n[1:2] == ' ' else n
        if r == 'UpperArm': F, M = seg(j[n], j[s + ' Forearm'], H('ua' + s), H('fa' + s)); t = 'ua' + s
        elif r in ('Forearm', 'Hand') or r.startswith('Finger'): F, M = seg(j[s + ' Forearm'], j[s + ' Hand'], H('fa' + s), H('ha' + s)); t = 'fa' + s if r == 'Forearm' else 'ha' + s
        elif r == 'Thigh': F, M = seg(j[n], j[s + ' Calf'], H('th' + s), H('sh' + s)); t = 'th' + s
        elif r == 'Calf': F, M = seg(j[n], j[s + ' Foot'], H('sh' + s), H('ft' + s) + [0, .025, 0]); t = 'sh' + s
        elif r in ('Foot', 'Toe0'):
            a = j[s + ' Foot']; d = (j[s + ' Toe0'] - a) * [1, 0, 1]; R = between(d, (H('to' + s) - H('ft' + s)) * [1, 0, 1]); M = R * .97; F = lambda p, a=a, M=M: (p - a * [1, 0, 1]) @ M.T + H('ft' + s) * [1, 0, 1]; t = ('ft' if r == 'Foot' else 'to') + s
        else: (F, M) = tor; t = {'Pelvis': 'hips', 'Spine': 'sp1', 'Spine1': 'sp2', 'Spine2': 'chest', 'Neck': 'neck', 'L Clavicle': 'clL', 'R Clavicle': 'clR'}.get(n, 'head')
        q = k > 0; o[q] += k[q, None] * F(v[q]); Nn[q] += k[q, None, None] * np.linalg.inv(M).T; w[q, BI[t]] += k[q]
    for s in 'LR':  # نص لفة الساعد على عظمة اللف
        a, c = H('fa' + s), H('ha' + s); t = np.clip(((o - a) @ (c - a)) / ((c - a) @ (c - a)), 0, 1); m = np.clip((t - .25) / .5, 0, 1) * w[:, BI['fa' + s]]; w[:, BI['tw' + s]] += m; w[:, BI['fa' + s]] -= m
    nn = np.einsum('tkij,tkj->tki', Nn[z['tv']], z['n'][z['tl']]); nn /= np.linalg.norm(nn, axis=2, keepdims=True) + 1e-12; return z, o, w, nn
if want('suit'):
    z, V_, W_, NN = rocket(); uv = z['uv'][z['tl']]; cimg = np.asarray(Image.open(RB + 'm008_body_color.tga').convert('RGB').resize((1024, 1024), Image.LANCZOS)).astype(float); lum = cimg @ [.3, .59, .11]
    B0 = np.where(z['tm'] == 0)[0]; uk = np.unique(np.round(uv[B0].reshape(-1, 2) * 8192).astype(int), axis=0, return_inverse=True)[1].reshape(-1, 3); isl = comps(uk, uk.max() + 1)[uk[:, 0]]; kind = np.full(len(uv), 'x', object); cu = uv[B0].mean(1) * [1, -1] + [0, 1]
    for q in np.unique(isl):
        m = isl == q; c_ = cu[m]; x_, y_ = c_.mean(0); l_ = np.median(lum[(c_[:, 1] * 1023).astype(int), (c_[:, 0] * 1023).astype(int)]); hd_ = y_ > .83 and (x_ < .22 or x_ > .78); yb_ = V_[z['tv'][B0[m]]][:, :, 1]
        kind[B0[m]] = 'hand' if hd_ else 'white' if l_ > 110 else 'tie' if y_ > .87 and .38 < x_ < .6 else 'shoe' if yb_.max() < .12 else 'legs' if yb_.min() < .5 or yb_.max() < .99 else 'coat'
    print({k: int((kind == k).sum()) for k in set(kind)}); W_ = np.pad(W_, ((0, 0), (0, 2))); cv = np.unique(z['tv'][kind == 'coat']); y_ = V_[cv, 1]; h_ = np.clip((1.02 - y_) / .16, 0, 1) * .85 * (abs(V_[cv, 0]) < .3); r_ = 1 / (1 + np.exp(-V_[cv, 0] * 40)); W_[cv] *= (1 - h_)[:, None]; W_[cv, NB] += h_ * r_; W_[cv, NB + 1] += h_ * (1 - r_)
    sub = lambda *n, **k: compact(dict(p=V_, w=W_, f=z['tv'][np.isin(kind, n)], uv=uv[np.isin(kind, n)], n=NN[np.isin(kind, n)], **k)); ps = [sub('coat', 'legs', tint=1, weave=1), sub('white', 'tie'), sub('shoe', gloss=.75)]; shade(ps + [{**face}, {**hands}], .28); write('man-suit', {'cloth': ps}, dict(hem=[[.13, 1.02, 0], [-.13, 1.02, 0]]))
    M_ = {k: np.asarray(raster(uv[np.isin(kind, k)], 1024).filter(ImageFilter.MaxFilter(9))) > 0 for k in ('white', 'tie', 'shoe', 'coat', 'legs')}; white = M_['white'] & (lum > 60); cl = ~(white | M_['tie'] | M_['shoe']); med = np.median(lum[(M_['coat'] | M_['legs']) & cl]); q = np.clip(lum / med * 150, 0, 255); c = cimg.copy(); c[cl] = q[cl][:, None]  # القماش رمادي ونلونه باللعبة
    c[white] = np.clip(c[white] * 1.12 + [0, 4, 12], 0, 255); t = lum[M_['tie']]; c[M_['tie']] = np.clip(t / max(np.median(t), 1), .4, 2.2)[:, None] * [72, 12, 20]; webp(Image.fromarray(c.clip(0, 255).astype('uint8')), 'man-suit', 86); webp(Image.open(RB + 'm008_body_normal.tga').convert('RGB').resize((1024, 1024), Image.LANCZOS), 'man-suit-n', 86)

# ---------- باقي الملابس من MakeHuman: القطعة والجزمة بصورة وحدة 1024×1536 ----------
suits = {'tee': ('male_casualsuit06', 'shoes06'), 'shirt': ('male_casualsuit01', 'shoes01'), 'stripe': ('male_casualsuit03', 'shoes04'), 'jacket': ('male_casualsuit05', 'shoes02')}
utop = lambda t: np.stack([t[:, 0], (t[:, 1] * 1024 + 512) / 1536], 1); usho = lambda t: np.stack([t[:, 0] * .5, t[:, 1] / 3], 1)
def hemw(q): y = q['p'][:, 1]; x = q['p'][:, 0]; h = np.clip((1.02 - y) / .16, 0, 1) * .8 * (abs(x) < .3); r = 1 / (1 + np.exp(-x * 40)); q['w'] = np.pad(q['w'] * (1 - h)[:, None], ((0, 0), (0, 2))); q['w'][:, NB] = h * r; q['w'][:, NB + 1] = h * (1 - r)
for k, (s, sh) in suits.items():
    if not want(k): continue
    c = fit(f'clothes/{s}/{s}.mhclo'); r = comps(c['u'], len(c['t'])); fr = r[c['u'][:, 0]]; tall = {q: c['p'][np.unique(c['f'][fr == q])] for q in np.unique(fr)}; low = np.array([tall[q][:, 1].mean() < .86 for q in fr]); shoe = fit(f'clothes/{sh}/{sh}.mhclo'); dl = c['d'] | shoe['d']
    ps = [mh(c, 3600, ~low, utop, tint=1), mh(c, 2000, low, utop), mh(shoe, 1300, None, usho, gloss=.35)]; arms = body(dl, lambda q, w: .75 < q[1] < up and not isH(w) and abs(q[0]) > .12, 900); shade(ps + [arms, {**face}, {**hands}], .28); gr = {'cloth': ps}
    if len(arms['f']) > 100: gr['arms'] = [arms]
    if k == 'jacket': hemw(ps[0]); ps[1]['w'] = np.pad(ps[1]['w'], ((0, 0), (0, 2))); ps[2]['w'] = np.pad(ps[2]['w'], ((0, 0), (0, 2)))
    write('man-' + k, gr, dict(hem=[[.13, 1.02, 0], [-.13, 1.02, 0]]) if k == 'jacket' else {}); im = Image.open(D + f'clothes/{s}/{s}_diffuse.png').convert('RGBA'); q = Image.new('RGBA', im.size, (128, 128, 128, 255)); q.alpha_composite(im); a = np.asarray(q.convert('RGB').resize((1024, 1024), Image.LANCZOS)).astype(float)
    try: ao = np.asarray(Image.open(D + f'clothes/{s}/{s}_ao.png').convert('L').resize((1024, 1024))).astype(float) / 255; a *= (.45 + .55 * ao)[..., None]
    except FileNotFoundError: pass
    f = c['u'][~low]; mk = np.asarray(raster(c['t'][tri(f)], 1024)) > 0
    if k in ('tee', 'shirt'):  # القماش يصير رمادي فاتح عشان نلونه باللعبة
        l = a @ [.3, .59, .11]; med = np.median(l[mk]); q = np.clip(l / max(med, 1) * 205, 40, 250); a[mk] = np.repeat(q[mk][:, None], 3, 1)
    if k == 'tee':  # بدون شعار
        for x0, x1, y0_, y1 in ((.195, .3, .11, .175), (.44, .63, .085, .215)):
            x0, x1, y0_, y1 = [int(q * 1024) for q in (x0, x1, y0_, y1)]; b = a[y0_:y1, x0:x1].copy(); b[1:-1, 1:-1] = b.mean((0, 1))
            for _ in range(2500): b[1:-1, 1:-1] = (b[:-2, 1:-1] + b[2:, 1:-1] + b[1:-1, :-2] + b[1:-1, 2:]) / 4
            a[y0_:y1, x0:x1] = b
    o = Image.new('RGB', (1024, 1536), (90, 90, 90)); o.paste(Image.fromarray(a.clip(0, 255).astype('uint8')), (0, 0)); o.paste(Image.open(D + f'clothes/{sh}/{sh}_diffuse.png').convert('RGB').resize((512, 512), Image.LANCZOS), (0, 1024)); webp(o, 'man-' + k, 80)
    o = Image.new('RGB', (768, 1152), (128, 128, 255)); o.paste(Image.open(D + f'clothes/{s}/{s}_normal.png').convert('RGB').resize((768, 768), Image.LANCZOS), (0, 0)); webp(o, 'man-' + k + '-n', 80)

# ---------- الثوب والشماغ. الثوب له 8 سلاسل حول الرجلين، والشماغ 3 أطراف ----------
def grid(P_, w, wrap):
    P_ = np.array(P_); nr, nc = P_.shape[:2]; i = np.arange(nr * nc).reshape(nr, nc); f = []; uv = np.stack(np.meshgrid(np.linspace(0, 1, nc), np.linspace(1, 0, nr)), -1).reshape(-1, 2)
    for r in range(nr - 1):
        for k in range(nc - 1): a, b, c, d = i[r, k], i[r, k + 1], i[r + 1, k], i[r + 1, k + 1]; f += [[a, c, b], [b, c, d]]
    return dict(p=P_.reshape(-1, 3), w=w, f=np.array(f), uv=uv[np.array(f)], n=None)
def thobe():
    NC = 24; NX = NB + NC + 3; pad = lambda w: np.pad(w, ((0, 0), (0, NX - w.shape[1]))); c = fit('clothes/male_casualsuit02/male_casualsuit02.mhclo'); r = comps(c['f'], len(c['p'])); fr = r[c['f'][:, 0]]; low = np.isin(fr, [q for q in np.unique(fr) if c['p'][np.unique(c['f'][fr == q])][:, 1].mean() < .86]); f0 = c['f'][~low]; nn = smooth(c['p'], tri(f0)); c['p'] = c['p'] + nn * (.008 + .012 * np.clip((1.45 - c['p'][:, 1]) / .3, 0, 1))[:, None]
    flat = lambda x, y: (lambda t: np.tile([x, y], (len(t), 1)).astype(float)); top = mh(c, 3200, ~low, flat(.25, .75), weave=.6); tp = skin(AOP, top['p'], top['w']); rest0 = P3(C)[bv]; bw = WT[bv]; legs = ~np.array([isH(w) for w in bw]) & (bw[:, armW].sum(1) < .1); rp = skin(AOP, RC[bv][legs], bw[legs] @ MM); arm = top['w'][:, [BI[b] for b in BN if b[:2] in ('ua', 'fa', 'tw', 'ha')]].sum(1) > .3
    na = 49; th = np.linspace(0, 2 * np.pi, na); dirs = np.stack([np.cos(th), np.sin(th)], 1); ys = np.linspace(1.03, .07, 20); cn, rad = [], []
    for y in ys:
        q = rp[abs(rp[:, 1] - y) < .035]; m = np.array([(q[:, 0].max() + q[:, 0].min()) / 2, 0, (q[:, 2].max() + q[:, 2].min()) / 2]); s = ((q - m)[:, [0, 2]] @ dirs.T).max(0); k = tp[(abs(tp[:, 1] - y) < .03) & ~arm]
        if y > .9 and len(k): s = np.maximum(s, ((k - m)[:, [0, 2]] @ dirs.T).max(0))
        cn.append([m[0], y, m[2]]); rad.append(s + .004 + .05 * np.clip((1 - y) / .9, 0, 1))
    rad = np.array(rad); cn = np.array(cn)
    for _ in range(4): rad[1:-1] = np.maximum(rad[1:-1], (rad[:-2] + rad[2:]) / 2); cn[1:-1, 2] = (cn[:-2, 2] + cn[1:-1, 2] + cn[2:, 2]) / 3
    G = []; wv = 1 + .03 * np.clip((.95 - ys) / .8, 0, 1)[:, None] * np.sin(th * 9 + 1.3); R_ = rad * wv; G = np.stack([cn[:, :1] + dirs[:, 0] * R_, np.repeat(ys[:, None], na, 1), cn[:, 2:] + dirs[:, 1] * R_], -1)
    JY = [.92, .62, .32]; at = lambda k, y: np.array([np.interp(-y, -ys, G[:, k * 6, a]) for a in range(3)]); jt = [at(k, y).round(4).tolist() for k in range(8) for y in JY]; tip = [at(k, .07).round(4).tolist() for k in range(8)]
    w = np.zeros((len(ys), na, NX)); ss = lambda a: np.clip(a, 0, 1) ** 2 * (3 - 2 * np.clip(a, 0, 1))
    for i, y in enumerate(ys):
        a0 = ss((1.0 - y) / .14); a1 = ss((.70 - y) / .16); a2 = ss((.40 - y) / .16); L_ = [a0 * (1 - a1), a0 * a1 * (1 - a2), a0 * a1 * a2]
        for j in range(na):
            u = (j % 48) / 6; k = int(u); t = u - k; w[i, j, 0] = 1 - a0
            for s, l in enumerate(L_): w[i, j, NB + (k % 8) * 3 + s] += l * (1 - t); w[i, j, NB + ((k + 1) % 8) * 3 + s] += l * t
    sk = grid(G, w.reshape(-1, NX), True); sk['pose'] = sk['p']; sk['uv'] = np.full_like(sk['uv'], [.25, .75]); sk['weave'] = .6; top['w'] = pad(top['w'])
    hc = np.array([0, 0, (rest0[rest0[:, 1] > 1.6][:, 2].max() + rest0[rest0[:, 1] > 1.6][:, 2].min()) / 2 - .006]); prof = [(0, 1.795), (.05, 1.79), (.088, 1.765), (.108, 1.725), (.114, 1.68), (.116, 1.62), (.12, 1.56), (.138, 1.5), (.18, 1.44), (.21, 1.38), (.225, 1.31), (.23, 1.24)]; ang = np.linspace(.5, 2 * np.pi - .5, 53); rows, ws = [], []; near0 = c['p'][np.unique(f0)]
    for r0, y in prof:
        d = np.stack([np.sin(ang), np.cos(ang)], 1); rr = np.full(53, r0); near = near0[abs(near0[:, 1] - y) < .03]
        if y < 1.5 and len(near): rr = np.maximum(rr, np.minimum(((near[:, [0, 2]] - hc[[0, 2]])[abs(near[:, 0]) < .23] @ d.T).max(0) + .012, .25))
        k = np.clip((1.56 - y) / .3, 0, 1); rr = rr * (1 + .035 * k * np.sin(ang * 13)); o = np.clip((y - 1.69) / .03, 0, 1); a2 = np.pi + (ang - np.pi) * (1 + o * (np.pi / (np.pi - .5) - 1)); d = np.stack([np.sin(a2), np.cos(a2)], 1); rows.append(np.stack([d[:, 0] * rr * .93, np.full(53, y), d[:, 1] * rr * 1.04 + hc[2]], 1)); w = np.zeros((53, NX)); w[:, BI['head']] = 1 - k; b_ = np.clip((np.cos(ang - np.pi) - .1) / .7, 0, 1); fl_ = np.clip((1.5 - y) / .1, 0, 1); w[:, BI['chest']] = k * (1 - fl_); w[:, NB + NC + 2] = k * fl_ * b_; w[:, NB + NC] = k * fl_ * (1 - b_) * (ang < np.pi); w[:, NB + NC + 1] = k * fl_ * (1 - b_) * (ang >= np.pi); ws.append(w)
    gh = grid(rows, np.concatenate(ws), False); ta, tb = np.linspace(0, 2 * np.pi, 33), np.linspace(0, 2 * np.pi, 7); ag = []
    for y, rr in ((1.728, .1135), (1.746, .108)):
        g_ = np.array([[[(rr + .009 * np.cos(b)) * np.sin(a) * .95, y + .009 * np.sin(b), (rr + .009 * np.cos(b)) * np.cos(a) * 1.06 + hc[2]] for b in tb] for a in ta]); w = np.zeros((g_[..., 0].size, NX)); w[:, BI['head']] = 1; q = grid(g_, w, True); q['uv'] = np.full_like(q['uv'], [.75, .75]); q['gloss'] = .15; ag.append(q)
    shoe = mh(fit('clothes/shoes01/shoes01.mhclo'), 1300, None, lambda t: t * [1, .5], gloss=.4); shoe['w'] = pad(shoe['w']); shade([top, sk, shoe, {**face}, {**hands}], .28); shade([gh, *ag, {**top}, {**face}], .06); [q.__setitem__('ao', np.where((q['p'][:, 1] > .8) & (q['p'][:, 1] < 1.16) & (abs(q['p'][:, 0]) < .3), np.maximum(q['ao'], .9), q['ao'])) for q in (top, sk)]; write('man-thobe', {'cloth': [top, sk, shoe, *ag], 'ghutra': [gh]}, dict(skirt=jt, tip=tip, gh=[[.12, 1.5, .06], [-.12, 1.5, .06], [0, 1.5, -.07]]))
    o = Image.new('RGB', (512, 1024), (240, 236, 227)); o.paste((13, 12, 12), (256, 0, 512, 512)); o.paste(Image.open(D + 'clothes/shoes01/shoes01_diffuse.png').convert('RGB').resize((512, 512), Image.LANCZOS), (0, 512)); webp(o, 'man-thobe', 80)
if want('thobe'): thobe()
