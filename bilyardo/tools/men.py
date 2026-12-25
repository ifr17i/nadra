# لاعبين البلياردو: جسم وملابس MakeHuman (CC0) بوضعيتين، واقف ويضرب. يطلع ملفات خفيفة للعبة
# التشغيل: python3 -I men.py <مجلد data من حزمة makehuman-data 1.1.1> <مجلد الناتج>
import sys, json, struct, gzip
import numpy as np
from PIL import Image, ImageFilter
D, OUT = sys.argv[1] + '/', sys.argv[2] + '/'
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
        f, n = s.palm(side); m = s.h('finger2-1.' + side) - s.h('finger5-1.' + side)
        for j in (1, 2, 3):
            b = f'finger1-{j}.{side}'; d = s.e(b) - s.h(b); s.rot(b, rotm(np.cross(d, n * .8 - m * .4), th))
    def skin(s, p, w): r = np.zeros_like(p); 
    
def apply(P, p, w):
    r = np.zeros_like(p)
    for i, b in enumerate(bones):
        k = w[:, i]; q = k > 0
        if q.any(): r[q] += k[q, None] * (p[q] @ P.R[b].T + P.t[b])
    return r
X, Y, Z = np.eye(3)
def stand():
    P = Pose(); P.move([0, -.012, 0]); P.rot('spine03', rotm(X, .04)); P.rot('neck01', rotm(X, .1))
    aL, aR = head['foot.L'].copy(), head['foot.R'].copy(); aL[0] += .03; aR[0] -= .02; aL[2] += .05; aL[1] -= 0; 
    P.ik('upperleg01.L', 'lowerleg01.L', 'foot.L', aL, [.2, .5, 2]); P.ik('upperleg01.R', 'lowerleg01.R', 'foot.R', aR, [-.15, .5, 2])
    P.rot('clavicle.L', rotm(Z, -.1)); P.rot('clavicle.R', rotm(Z, .06))
    sh = P.h('upperarm01.L'); P.ik('upperarm01.L', 'lowerarm01.L', 'wrist.L', sh + [.1, -.52, .08], [.9, 1.0, -1.2]); P.hand('L', [-.02, -1, .16], [-1, 0, -.15]); P.curl('L', .28, .12)
    P.ik('upperarm01.R', 'lowerarm01.R', 'wrist.R', [-.275, 1.06, .3], [-.9, .7, -.6]); P.hand('R', [.12, .18, 1], [1, 0, -.1]); P.curl('R', .98, .45); return P
def shoot():
    P = Pose(); P.move([0, -.05, 0]); hip = P.h('spine05')
    for b, a in (('root', .62), ('spine04', .16), ('spine03', .14), ('spine02', .1), ('spine01', .08)): P.rot(b, rotm(X, a), None if b != 'root' else P.h('upperleg01.L') * [0, 1, 1])
    P.rot('spine04', rotm(Y, -.24)); P.rot('spine02', rotm(Y, -.2)); P.rot('neck01', rotm(X, -.36)); P.rot('neck02', rotm(X, -.28)); P.rot('head', rotm(X, -.32)); P.rot('head', rotm(Y, .36))
    P.ik('upperleg01.L', 'lowerleg01.L', 'foot.L', head['foot.L'] * [1.35, 1, 1] + [0, 0, .2], [.2, .4, 2]); P.ik('upperleg01.R', 'lowerleg01.R', 'foot.R', head['foot.R'] * [1.5, 1, 1] + [0, 0, -.3], [-.3, .4, 2]); P.rot('foot.R', rotm(Y, -.5)); P.rot('foot.L', rotm(Y, -.1))
    for q, a in (('L', .12), ('R', -.42)):
        d = P.e('foot.' + q) - P.h('foot.' + q); P.rot('foot.' + q, between(d, np.array([np.sin(a) * np.hypot(d[0], d[2]), (tail['foot.' + q] - head['foot.' + q])[1], np.cos(a) * np.hypot(d[0], d[2])])))
    return P
CUEX, GRIP, GY = -.17, .16, .9   # خط العصا بالوضعية: يمر من CUEX، والمقبض عند GRIP، وارتفاعه GY
def shoot2():
    P = shoot(); k = .055
    P.ik('upperarm01.R', 'lowerarm01.R', 'wrist.R', [CUEX - .035, GY + .06, GRIP - .005], [-.5, 2.4, -1.4]); P.hand('R', [.25, -1, .1], [1, .1, 0]); P.curl('R', .95, .5)
    P.rot('clavicle.L', rotm(Y, -.25)); z = GRIP + .74; P.ik('upperarm01.L', 'lowerarm01.L', 'wrist.L', [CUEX + .07, .8 + .05, z - .12], [1.2, .9, .7]); P.hand('L', [-.35, -.22, 1], [0, -1, 0]); P.curl('L', .22, .1); return P
PS = [stand(), shoot2()]
print('عظام', {b: np.round(PS[1].h(b), 2).tolist() for b in ('root', 'upperarm01.R', 'lowerarm01.R', 'wrist.R', 'upperarm01.L', 'wrist.L', 'head', 'foot.L', 'foot.R')}, 'قبضة', np.round(PS[0].h('finger3-2.R'), 3), np.round(PS[1].h('finger3-2.R'), 3))

f3 = lambda P: [np.round(P.h(b), 3).tolist() for b in ('finger2-1.R', 'finger3-1.R', 'finger3-2.R', 'finger3-3.R', 'finger1-3.R')]; print('يد', f3(PS[0]), f3(PS[1]))
# ---------- تجهيز القطع ----------
def part(p, w, f, u, t):  # رؤوس فريدة حسب الموقع والصورة
    key, inv = np.unique(np.stack([f.ravel(), u.ravel()], 1), axis=0, return_inverse=True); q = inv.reshape(-1, 4); tri = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]]); tri = tri[(tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])]
    return dict(A=apply(PS[0], p, w)[key[:, 0]], B=apply(PS[1], p, w)[key[:, 0]], uv=t[key[:, 1]], i=tri, g=key[:, 0])
def comps(f, n):
    r = np.arange(n)
    for _ in range(60):
        m = r[f].min(1); o = r.copy()
        for k in range(4): np.minimum.at(r, f[:, k], m)
        if (o == r).all(): break
    return r
def norms(p, i, g):  # تنعيم عبر حواف الصورة
    n = np.zeros((g.max() + 1, 3)); fn = np.cross(p[i[:, 1]] - p[i[:, 0]], p[i[:, 2]] - p[i[:, 0]])
    for k in range(3): np.add.at(n, g[i[:, k]], fn)
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; return n[g]
def write(name, parts):
    hd = []; blob = b''
    for n, q in parts:
        nv = len(q['A']); idx = q['i'].astype('<u2'); b = b''.join([(q[k] / 2.2 * 32767).round().clip(-32767, 32767).astype('<i2').tobytes() for k in 'AB'] + [(norms(q[k], q['i'], q['g']) * 127).round().astype('i1').tobytes() for k in 'AB'] + [(np.clip(q['uv'], 0, 1) * 65535).round().astype('<u2').tobytes(), b'\0' * (nv * 6 % 4 and 0)]); 
        b += b'\0' * (-len(b) % 4); b += idx.tobytes(); b += b'\0' * (-len(b) % 4); hd.append([n, nv, idx.size]); blob += b
    h = json.dumps(hd, separators=(',', ':')).encode(); h += b' ' * (-len(h) % 4); d = struct.pack('<I', len(h)) + h + blob; open(OUT + name + '.bin', 'wb').write(d); open(OUT + name + '.bin.gz', 'wb').write(gzip.compress(d, 9, mtime=0)); print(name, [(n, v, i // 3) for n, v, i in hd], len(gzip.compress(d)) // 1024, 'KB')
def body(dele, keep):
    f = np.array([not (set(q) & dele) and keep(P3(C[q]).mean(0), WT[q].mean(0)) for q in BF.tolist()]); return part(P3(C), WT, BF[f], BU[f], base['texco'])
handW = [bi[b] for b in bones if b.startswith(('finger', 'metacarpal', 'wrist'))]; isH = lambda c, w: w[handW].sum() > .35; up = head['neck01'][1] - .05
suits = {'tee': ('male_casualsuit06', 'shoes06'), 'shirt': ('male_casualsuit01', 'shoes01'), 'stripe': ('male_casualsuit03', 'shoes04'), 'jacket': ('male_casualsuit05', 'shoes02'), 'suit': ('male_elegantsuit01', 'shoes03')}
def raster(tris, size):  # مثلثات بإحداثيات الصورة
    from PIL import ImageDraw
    m = Image.new('L', (size, size)); d = ImageDraw.Draw(m)
    for t in tris: d.polygon([(x * size, (1 - y) * size) for x, y in t], fill=255, outline=255)
    return m.filter(ImageFilter.MaxFilter(5))
webp = lambda im, n, q=82: im.save(OUT + n + '.webp', quality=q, method=6)
for k, (s, sh) in suits.items():
    c = fit(f'clothes/{s}/{s}.mhclo'); r = comps(c['u'], len(c['t'])); fr = r[c['u'][:, 0]]; tall = {}
    for q in np.unique(fr): tall[q] = c['p'][np.unique(c['f'][fr == q])]
    if '-v' in sys.argv: print(k, 'قطع', [(len(v), round(v[:, 1].min(), 2), round(v[:, 1].max(), 2)) for v in tall.values()][:14])
    low = np.array([tall[q][:, 1].mean() < .86 for q in fr]); shoe = fit(f'clothes/{sh}/{sh}.mhclo'); dl = c['d'] | shoe['d']; pr = []
    for n, m in (('top', ~low), ('legs', low)):
        if m.any(): pr.append((n, part(c['p'], c['w'], c['f'][m], c['u'][m], c['t'])))
    arms = body(dl, lambda q, w: .75 < q[1] < up and not isH(q, w) and abs(q[0]) > .12); print(k, 'محذوف', len(c['d']), 'ذراع', len(arms['A']))
    if len(arms['A']) > 100: pr.append(('arms', arms)); TEE = arms if k == 'tee' else TEE
    pr.append(('shoes', part(shoe['p'], shoe['w'], shoe['f'], shoe['u'], shoe['t']))); write('man-' + k, pr)
    im = Image.open(D + f'clothes/{s}/{s}_diffuse.png').convert('RGBA'); z = Image.new('RGBA', im.size, (128, 128, 128, 255)); z.alpha_composite(im); im = z.convert('RGB').resize((1024, 1024), Image.LANCZOS); a = np.asarray(im).astype(float)
    try: ao = np.asarray(Image.open(D + f'clothes/{s}/{s}_ao.png').convert('L').resize((1024, 1024))).astype(float) / 255; a *= (.45 + .55 * ao)[..., None]
    except FileNotFoundError: pass
    top = pr[0][1]; mk = np.asarray(raster(top['uv'][top['i']], 1024)) > 0
    if k in ('tee', 'shirt'):  # القماش يصير رمادي فاتح عشان نلونه باللعبة
        l = a @ [.3, .59, .11]; med = np.median(l[mk]); q = np.clip(l / max(med, 1) * 205, 40, 250); a[mk] = np.repeat(q[mk][:, None], 3, 1)
    if k == 'tee':  # بدون شعار
        for x0, x1, y0_, y1 in ((.195, .3, .11, .175), (.44, .63, .085, .215)):
            x0, x1, y0_, y1 = [int(q * 1024) for q in (x0, x1, y0_, y1)]; b = a[y0_:y1, x0:x1].copy(); b[1:-1, 1:-1] = b.mean((0, 1))
            for _ in range(2500): b[1:-1, 1:-1] = (b[:-2, 1:-1] + b[2:, 1:-1] + b[1:-1, :-2] + b[1:-1, 2:]) / 4
            a[y0_:y1, x0:x1] = b
    webp(Image.fromarray(a.clip(0, 255).astype('uint8')), 'man-' + k); si = Image.open(D + f'clothes/{sh}/{sh}_diffuse.png').convert('RGB').resize((512, 512), Image.LANCZOS); webp(si, 'man-' + k + '-s', 76)

# الراس واليدين، مشترك
al = set(); pr = [('skin', body(al, lambda q, w: q[1] > up or isH(q, w)))]
e = fit('eyes/low-poly/low-poly.mhclo'); pr.append(('eyes', part(e['p'], e['w'], e['f'], e['u'], e['t'])))
b = fit('eyebrows/eyebrow002/eyebrow002.mhclo'); pr.append(('brow', part(b['p'], b['w'], b['f'], b['u'], b['t'])))
for n in ('short01', 'short02', 'short04'): h = fit(f'hair/{n}/{n}.mhclo'); pr.append((n, part(h['p'], h['w'], h['f'], h['u'], h['t']))); webp(Image.open(D + f'hair/{n}/{n}_diffuse.png').convert('RGBA').resize((512, 512), Image.LANCZOS), 'man-' + n, 70)
write('man-head', pr); webp(Image.open(D + 'eyes/materials/brown_eye.png').convert('RGB').resize((256, 256)), 'man-eye'); webp(Image.open(D + 'eyebrows/eyebrow002/eyebrow002.png').convert('RGBA').resize((256, 256)), 'man-brow')
hb = {n: PS[i].h('head').round(4).tolist() for i, n in enumerate(('A', 'B'))}; rb = {n: PS[i].R['head'].round(4).tolist() for i, n in enumerate(('A', 'B'))}; print('راس', hb, head['head'].round(4), json.dumps(rb))

# ---------- الثوب والشماغ ----------
def grid(A, B, nu, wrap):  # شبكة صفوف×زوايا
    A, B = np.array(A), np.array(B); nr = A.shape[0]; id_ = np.arange(nr * A.shape[1]).reshape(nr, -1); tri = []
    for r in range(nr - 1):
        for k in range(A.shape[1] - 1): a, b, c, d = id_[r, k], id_[r, k + 1], id_[r + 1, k], id_[r + 1, k + 1]; tri += [[a, c, b], [b, c, d]]
    uv = np.stack(np.meshgrid(np.linspace(0, 1, A.shape[1]), np.linspace(1, 0, nr)), -1).reshape(-1, 2); q = id_.copy()
    if wrap: q[:, -1] = q[:, 0]
    return dict(A=A.reshape(-1, 3), B=B.reshape(-1, 3), uv=uv, i=np.array(tri), g=q.ravel())
c = fit('clothes/male_casualsuit02/male_casualsuit02.mhclo'); r = comps(c['f'], len(c['p'])); fr = r[c['f'][:, 0]]; low = np.array([c['p'][np.unique(c['f'][fr == q])][:, 1].mean() < .86 for q in range(0)]) if 0 else np.isin(fr, [q for q in np.unique(fr) if c['p'][np.unique(c['f'][fr == q])][:, 1].mean() < .86])
f0 = c['f'][~low]; tri0 = np.concatenate([f0[:, :3], f0[:, [0, 2, 3]]]); nn = norms(c['p'], tri0, np.arange(len(c['p']))); fat = .008 + .012 * np.clip((1.45 - c['p'][:, 1]) / .3, 0, 1); p2 = c['p'] + nn * fat[:, None]
top = part(p2, c['w'], f0, c['u'][~low], c['t'])
rest = P3(C)[bv]; bw = WT[bv]; legs = ~np.array([isH(0, w) for w in bw]) & (bw[:, [bi[b] for b in bones if b.startswith(('upperarm', 'lowerarm', 'shoulder', 'clavicle'))]].sum(1) < .1); rp, rw = rest[legs], bw[legs]; th = np.linspace(0, 2 * np.pi, 49); dirs = np.stack([np.cos(th), np.sin(th)], 1)
def skirt(P, top_):
    pts = apply(P, rp, rw); tp = apply(P, p2, c['w']); rows = []; ys = np.linspace(1.03, .07, 22)
    for y in ys:
        m = abs(rp[:, 1] - y) < .035; q = pts[m]; u = np.clip((y - .72) / .22, 0, 1); a = u * np.arccos(np.clip(P.R['root'][1, 1], -1, 1)); R = rotm(X, a) if a > 1e-6 else np.eye(3); cn = (q.max(0) + q.min(0)) / 2; l = (q - cn) @ R; s2 = (l[:, [0, 2]] @ dirs.T).max(0)
        if y > .9: k = np.unique(f0); k = k[abs(c['p'][k, 1] - y) < .03]; k = k[c['w'][k][:, handW].sum(1) < .01]; s2 = np.maximum(s2, ((tp[k] - cn) @ R)[:, [0, 2]][abs(p2[k, 0]) < .24] @ dirs.T).max(0) if 0 else np.maximum(s2, (((tp[k] - cn) @ R)[abs(c['p'][k, 0]) < .22][:, [0, 2]] @ dirs.T).max(0) if len(k) else 0)
        rows.append((cn, R, s2 + .004 + .05 * np.clip((1.0 - y) / .9, 0, 1)))
    out = []; rad = np.array([r[2] for r in rows]); 
    for _ in range(3): rad[1:-1] = np.maximum(rad[1:-1], (rad[:-2] + rad[2:]) / 2)
    for (cn, R, _), rr, y in zip(rows, rad, ys):
        w = 1 + .022 * np.clip((.95 - y) / .8, 0, 1) * np.sin(th * 9 + 1.3); l = np.stack([dirs[:, 0] * rr * w, np.zeros(49), dirs[:, 1] * rr * w], 1); out.append(cn + l @ R.T)
    return out
sk = grid(skirt(PS[0], top), skirt(PS[1], top), 49, True)
# الشماغ: يلف الراس وينزل على الكتوف
hc = np.array([0, 0, (rest[rest[:, 1] > 1.6][:, 2].max() + rest[rest[:, 1] > 1.6][:, 2].min()) / 2 - .006]); prof = [(0, 1.795), (.05, 1.79), (.088, 1.765), (.108, 1.725), (.114, 1.68), (.116, 1.62), (.12, 1.56), (.138, 1.5), (.18, 1.44), (.21, 1.38), (.225, 1.31), (.23, 1.24)]
ang = np.linspace(.5, 2 * np.pi - .5, 61); rows = []; ws = []; tr = rest[~np.array([isH(0, w) for w in bw])]
for r0, y in prof:
    d = np.stack([np.sin(ang), np.cos(ang)], 1); rr = np.full(61, r0); near = p2[np.unique(f0)]; near = near[abs(near[:, 1] - y) < .03]
    if y < 1.5 and len(near): s2 = ((near[:, [0, 2]] - hc[[0, 2]])[abs(near[:, 0]) < .23] @ d.T).max(0); rr = np.maximum(rr, np.minimum(s2 + .012, .25))
    k = np.clip((1.56 - y) / .3, 0, 1); rr = rr * (1 + .03 * k * np.sin(ang * 13)); pull = .5 * np.clip(1 - (y - 1.6) / .15, 0, 1) if y > 1.6 else .5
    a2 = np.where(True, ang, ang); open_ = np.clip((y - 1.69) / .03, 0, 1); a2 = np.pi + (ang - np.pi) * (1 + open_ * (np.pi / (np.pi - .5) - 1)); d = np.stack([np.sin(a2), np.cos(a2)], 1)
    rows.append(np.stack([d[:, 0] * rr * .93, np.full(61, y), d[:, 1] * rr * 1.04 + hc[2]], 1)); w = np.zeros((61, len(bones))); w[:, bi['head']] = 1 - k; w[:, bi['spine01']] = k; ws.append(w)
gp, gw = np.array(rows).reshape(-1, 3), np.array(ws).reshape(-1, len(bones)); gh = grid(apply(PS[0], gp, gw).reshape(len(prof), 61, 3), apply(PS[1], gp, gw).reshape(len(prof), 61, 3), 61, False)
ta, tb = np.linspace(0, 2 * np.pi, 41), np.linspace(0, 2 * np.pi, 9); ag = []
for y, rr in ((1.728, .1135), (1.746, .108)):
    G = np.array([[[(rr + .009 * np.cos(b)) * np.sin(a) * .95, y + .009 * np.sin(b), (rr + .009 * np.cos(b)) * np.cos(a) * 1.06 + hc[2]] for b in tb] for a in ta]); w = np.zeros((G[..., 0].size, len(bones))); w[:, bi['head']] = 1; ag.append(grid(apply(PS[0], G.reshape(-1, 3), w).reshape(G.shape), apply(PS[1], G.reshape(-1, 3), w).reshape(G.shape), 9, True))
def cat(l): o = {k: np.concatenate([q[k] for q in l]) for k in ('A', 'B', 'uv')}; n = 0; i = []; gg = []; m = 0; [(i.append(q['i'] + n), gg.append(q['g'] + m), (n := n + len(q['A'])), (m := m + q['g'].max() + 1)) for q in l]; o['i'] = np.concatenate(i); o['g'] = np.concatenate(gg); return o
shoe = fit('clothes/shoes01/shoes01.mhclo'); top['uv'] = top['uv'] * 0 + .5
write('man-thobe', [('top', cat([top, sk])), ('ghutra', gh), ('agal', cat(ag)), ('shoes', part(shoe['p'], shoe['w'], shoe['f'], shoe['u'], shoe['t']))])
webp(Image.open(D + 'clothes/shoes01/shoes01_diffuse.png').convert('RGB').resize((512, 512), Image.LANCZOS), 'man-thobe-s', 76)

# ---------- البشرة: نسخة عادية ونسخة بلحية مرسومة على نفس الصورة ----------
N = 1024; im = Image.open(D + 'skins/textures/young_lightskinned_male_diffuse.png').convert('RGB').resize((N, N), Image.LANCZOS); sk0 = np.asarray(im).astype(float); pos = np.zeros((N, N, 3)); RP = P3(C)
hf = np.array([RP[q][:, 1].mean() > 1.42 and abs(RP[q][:, 0].mean()) < .12 for q in BF])
for f, u in zip(BF[hf], BU[hf]):
    for t in ((0, 1, 2), (0, 2, 3)):
        q = base['texco'][u[list(t)]] * [N, -N] + [0, N]; lo, hi = np.floor(q.min(0)).astype(int) - 1, np.ceil(q.max(0)).astype(int) + 1; lo = np.clip(lo, 0, N - 1); hi = np.clip(hi, 0, N - 1); xx, yy = np.meshgrid(np.arange(lo[0], hi[0] + 1), np.arange(lo[1], hi[1] + 1)); a, b, c_ = q; dt = (b[0] - a[0]) * (c_[1] - a[1]) - (c_[0] - a[0]) * (b[1] - a[1])
        if abs(dt) < 1e-9: continue
        w1 = ((xx - a[0]) * (c_[1] - a[1]) - (c_[0] - a[0]) * (yy - a[1])) / dt; w2 = ((b[0] - a[0]) * (yy - a[1]) - (xx - a[0]) * (b[1] - a[1])) / dt; m = (w1 >= -.05) & (w2 >= -.05) & (w1 + w2 <= 1.05); v = RP[f[list(t)]]; pos[yy[m], xx[m]] = v[0] + w1[m][:, None] * (v[1] - v[0]) + w2[m][:, None] * (v[2] - v[0])
face = RP[np.unique(BF[hf])]; nose = face[face[:, 2].argmax()]; print('الانف', nose.round(3), 'العين', head['eye.L'].round(3), 'الفك', head['jaw'].round(3), 'فم', P3(J('oris05____head')).round(3) if 'oris05____head' in SK['joints'] else '')
mouth = P3(J('oris05____head')); ss = lambda v, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)); x, y, z = abs(pos[..., 0]), pos[..., 1], pos[..., 2]; has = y > .1; ez = head['eye.L'][1]; mo = mouth[1]
line = mo + .012 + .035 * ss(x, .03, .068); jaw = (1 - ss(y, line - .006, line + .006)) * ss(z, nose[2] - .125, nose[2] - .108) * ss(y, mo - .085, mo - .055)
side = ss(x, .055, .062) * (1 - ss(y, ez - .005, ez + .015)) * ss(z, nose[2] - .135, nose[2] - .122) * (1 - ss(z, nose[2] - .1, nose[2] - .088)) * (y > mo)
mst = (1 - ss(abs(y - (mo + .0135)), .004, .0075)) * (1 - ss(x, .026, .034)) * (z > nose[2] - .06); lips = np.clip(1 - np.hypot(x / .027, (y - mo) / .0095), 0, 1) > 0; B_ = np.clip(np.maximum(np.maximum(jaw, side), mst), 0, 1) * ~lips * has
rng = np.random.default_rng(3); nz = np.asarray(Image.fromarray((rng.random((N, N)) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7))).astype(float) / 255; B_ = np.asarray(Image.fromarray((B_ * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.6))).astype(float) / 255; al = np.clip(B_ * (.8 + (nz - .5) * 1.3), 0, .94)[..., None]
q = pr[0][1]; tt = [q['uv'][q['i']], TEE['uv'][TEE['i']]]; mk = np.asarray(raster(np.concatenate(tt), N).filter(ImageFilter.MaxFilter(7))) > 0; sk0[~mk] = np.median(sk0[mk], 0); al[~mk] = 0
webp(Image.fromarray(sk0.astype('uint8')), 'man-skin', 84); bd = Image.fromarray((sk0 * (1 - al) + np.array([26, 18, 14]) * al).astype('uint8')); webp(bd, 'man-beard', 84)
