"""The pigeon: lofted body, feathered wings, legs, skeleton and four painted coats. All shapes and paint are ours.
python3 bird.py <out dir>   -> bird.bin (mesh + skeleton), bird0..3.webp (coats), birdn.webp (relief)"""
import sys, json, struct, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
OUT = sys.argv[1]; LOW = '--low' in sys.argv; q_ = lambda a, b: b if LOW else a; N = 1024; rng = np.random.default_rng(7)
V3 = lambda *a: np.array(a, float)
# --- skeleton: name, parent, joint position (metres are bird heights, y up, facing +z)
B = [('root', -1, (0, 0, 0)), ('body', 0, (0, .47, -.03)), ('neck', 1, (0, .625, .20)), ('neck2', 2, (0, .75, .262)), ('head', 3, (0, .875, .28)), ('tail', 1, (0, .415, -.36)),
     ('foldL', 1, (.13, .60, .13)), ('foldR', 1, (-.13, .60, .13)), ('armL', 1, (.12, .60, .10)), ('handL', 8, (.52, .60, .14)), ('armR', 1, (-.12, .60, .10)), ('handR', 10, (-.52, .60, .14)),
     ('legL', 1, (.085, .36, -.02)), ('shinL', 12, (.085, .235, -.055)), ('footL', 13, (.085, .035, -.02)), ('legR', 1, (-.085, .36, -.02)), ('shinR', 15, (-.085, .235, -.055)), ('footR', 16, (-.085, .035, -.02))]
ID = {b[0]: i for i, b in enumerate(B)}
P, UV, NO, J, W, I, IR = [], [], [], [], [], [], []; parts = []; count = 0
ATLAS = {'body': (0, 0, 1, .5), 'fold': (0, .5, .5, .75), 'arm': (.5, .5, 1, .70), 'hand': (.5, .70, 1, .95), 'tail': (0, .75, .3, 1), 'beak': (.30, .75, .38, .85), 'eye': (.38, .75, .46, .83), 'leg': (.30, .86, .38, 1), 'thigh': (.38, .84, .48, .92)}
def grid(pos, part, bones, flip=False, wrap=False, iri=None, uvflip=False, two=False):
    """pos [a,b,3]: a along, b across. bones: function(a01, b01, p) -> [(bone, weight)]"""
    global count
    a, b, _ = pos.shape; du = np.gradient(pos, axis=0); dv = np.gradient(pos, axis=1) if not wrap else (np.roll(pos[:, :-1], -1, 1) - np.roll(pos[:, :-1], 1, 1))[:, list(range(b - 1)) + [0]]
    n = np.cross(du, dv); l = np.linalg.norm(n, axis=2, keepdims=True); n = n / np.maximum(l, 1e-9)
    if flip: n = -n
    x0, y0, x1, y1 = ATLAS[part]; m = 2 / N
    for i in range(a):
        for j in range(b):
            s, t = i / (a - 1), j / (b - 1); P.append(pos[i, j]); NO.append(n[i, j]); UV.append((x0 + m + (x1 - x0 - 2 * m) * s, y0 + m + (y1 - y0 - 2 * m) * t)); w = bones(s, t, pos[i, j])[:4]; tot = sum(q[1] for q in w); w = w + [(0, 0)] * (4 - len(w)); J.append([ID[q[0]] if isinstance(q[0], str) else 0 for q in w]); W.append([q[1] / tot for q in w]); IR.append(iri(s, t, pos[i, j]) if iri else 0)
    for i in range(a - 1):
        for j in range(b - 1):
            q = [count + i * b + j, count + (i + 1) * b + j, count + (i + 1) * b + j + 1, count + i * b + j + 1]
            I.extend([q[0], q[2], q[1], q[0], q[3], q[2]] if flip else [q[0], q[1], q[2], q[0], q[2], q[3]])
    count += a * b
def cat(K, n):  # Catmull-Rom through rows of K
    K = np.array(K, float); t = np.linspace(0, len(K) - 1, n); o = []
    for x in t:
        i = min(int(x), len(K) - 2); f = x - i; p0, p1, p2, p3 = K[max(i - 1, 0)], K[i], K[i + 1], K[min(i + 2, len(K) - 1)]
        o.append(.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f ** 3))
    return np.array(o)
ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
# --- body, neck and head: one skin.  y, z, tilt, half width, up, down
R = [(.395, -.455, 18, .012, .010, .010), (.412, -.40, 20, .070, .045, .045), (.438, -.30, 22, .125, .092, .095), (.470, -.18, 25, .172, .130, .140), (.500, -.05, 28, .205, .150, .180), (.532, .07, 34, .212, .152, .205), (.578, .165, 45, .192, .138, .195), (.632, .222, 58, .152, .115, .160), (.690, .250, 70, .117, .096, .125), (.752, .264, 78, .094, .084, .098), (.810, .272, 80, .081, .076, .083), (.858, .280, 72, .078, .074, .076), (.893, .296, 50, .080, .074, .070), (.910, .322, 24, .078, .064, .064), (.911, .352, 8, .064, .050, .054), (.907, .376, 0, .044, .034, .038), (.904, .392, 0, .024, .020, .022), (.903, .398, 0, .004, .004, .004)]
K = cat(R, q_(52, 25)); SEG = q_(28, 12); body = np.zeros((len(K), SEG + 1, 3))
for i, (y, z, th, w, u, d) in enumerate(K):
    th = np.radians(th); up = V3(0, np.cos(th), -np.sin(th))
    for j in range(SEG + 1):
        a = 2 * np.pi * j / SEG - np.pi / 2 * 0 + np.pi; c, s = np.sin(a), -np.cos(a)  # seam under the belly
        body[i, j] = V3(0, y, z) + V3(1, 0, 0) * c * max(w, .001) * (1 - .10 * max(0, -s)) + up * (s * (max(u, .001) if s > 0 else max(d, .001)))
def bw(s, t, p):
    x = s * (len(R) - 1); k = [('body', 0), ('neck', 0), ('neck2', 0), ('head', 0)]; a, b, c = ss(5.2, 8, x), ss(8, 10, x), ss(10, 11.6, x)
    return [q for q in [('body', 1 - a), ('neck', a * (1 - b)), ('neck2', b * (1 - c)), ('head', c)] if q[1] > 0] or [('body', 1)]
irid = lambda s, t, p: float(ss(5.4, 7.2, s * 17) * (1 - ss(10.6, 12, s * 17)))
grid(body, 'body', bw, flip=True, wrap=True, iri=irid)
# --- beak: upper with a hooked tip and the white cere, lower thin
def tube(path, rad, n, part, bones, cap=True, sq=1, uvs=None):
    if LOW: n = max(4, n // 2)
    path, m = np.array(path, float), len(path); g = np.zeros((m, n + 1, 3)); T = np.gradient(path, axis=0)
    for i in range(m):
        t = T[i] / (np.linalg.norm(T[i]) + 1e-9); x = V3(1, 0, 0) if abs(t[0]) < .9 else V3(0, 1, 0); u = np.cross(t, x); u /= np.linalg.norm(u); v = np.cross(u, t)
        for j in range(n + 1): a = 2 * np.pi * j / n; g[i, j] = path[i] + (v * np.cos(a) * rad[i] + u * np.sin(a) * rad[i] * sq)
    grid(g, part, bones, flip=False, wrap=True)
hb = lambda *a: [('head', 1)]
tube([(0, .906, .372), (0, .906, .39), (0, .901, .415), (0, .895, .440), (0, .884, .455), (0, .878, .456)], [.026, .023, .015, .012, .008, .001], 10, 'beak', hb, sq=.85)
tube([(0, .893, .372), (0, .889, .395), (0, .884, .425), (0, .881, .445)], [.020, .015, .010, .001], 8, 'beak', hb, sq=.6)
for s in (1, -1):  # cere bumps and eyes
    tube([(s * .010, .921, .374), (s * .011, .921, .383), (s * .011, .917, .394), (s * .010, .912, .402)], [.002, .011, .011, .001], 8, 'eye', hb)
    c = V3(s * .0655, .917, .333); g = np.zeros((7, 13, 3)); ax = V3(s, .06, .22); ax /= np.linalg.norm(ax); u = np.cross(ax, V3(0, 1, 0)); u /= np.linalg.norm(u); v = np.cross(u, ax)
    for i in range(7):
        for j in range(13): e, a = np.pi / 2 * i / 6, 2 * np.pi * j / 12; g[i, j] = c + (ax * np.cos(e) * .013 + (u * np.cos(a) + v * np.sin(a)) * np.sin(e) * .0185)
    ATLAS['eyeb'] = (.46, .75, .50, .79); grid(g, 'eyeb', hb, flip=s < 0, wrap=True)
    if np.dot(NO[-13 * 3], ax) < 0:  # keep the eye facing out
        for k in range(len(NO) - 91, len(NO)): NO[k] = -NO[k]
        for k in range(len(I) - 72 * 6, len(I), 3): I[k + 1], I[k + 2] = I[k + 2], I[k + 1]
# --- folded wing: a shell over each side, primaries crossing above the tail
nu, nv = q_(26, 11), q_(12, 6)
bodyAt = lambda z: [np.interp(z, K[:q_(22, 11), 1], K[:q_(22, 11), c]) for c in (0, 3, 4, 5)]
for s in (1, -1):
    for layer in (0,):
        g = np.zeros((nu, nv, 3))
        for i in range(nu):
            u = i / (nu - 1); z = .185 - .80 * u; y, w, hu, hd = bodyAt(max(z, -.40)); out = ss(.62, 1, u)
            top = np.interp(u, [0, .12, .35, .6, .8, 1], [.35, .80, .97, .80, .66, .40]); bot = np.interp(u, [0, .1, .3, .55, .8, 1], [.15, -.42, -.62, -.52, -.12, .36])
            for j in range(nv):
                v = j / (nv - 1); a = top + (bot - top) * v; ang = a * 1.35; bulge = .020 * np.sin(np.pi * min(1, u * 1.6 + .12)) ** .6 * np.sin(np.pi * (v * .84 + .08)) ** .5
                r = V3(np.cos(ang) * (w + bulge), y + np.sin(ang) * ((hu if a > 0 else hd) + bulge) , z)
                tip = V3(.045 - .030 * u + .018 * (1 - v), .462 - .12 * (u - .6) + (.5 - v) * .085 * (1 - ss(.75, 1, u) * .8), z); q = r * (1 - out) + tip * out; g[i, j] = V3(q[0] * s, q[1], q[2])
        grid(g, 'fold', lambda a, b, p, s=s: [('foldL' if s > 0 else 'foldR', 1)], flip=s > 0)
        h = g.copy(); h[..., 0] -= s * .006; h[..., 1] -= .004; grid(h[:, ::-1], 'fold', lambda a, b, p, s=s: [('foldL' if s > 0 else 'foldR', 1)], flip=s > 0)
# --- open wing: arm with secondaries, hand with ten primaries that spread
def feather_edge(t, n): f = (t * n) % 1; return np.sqrt(np.maximum(0, 1 - (2 * f - 1) ** 2))
for s in (1, -1):
    L, Rr = ('armL', 'handL') if s > 0 else ('armR', 'handR'); m = q_(41, 9); g = np.zeros((m, 7, 3))
    for i in range(m):
        t = i / (m - 1); x = .09 + .43 * t; lead = .135 + .035 * np.sin(np.pi * t * .9); chord = .40 - .03 * t + .018 * feather_edge(t, 8)
        for j in range(7): v = j / 6; g[i, j] = V3(s * x, .600 + .028 * np.sin(np.pi * min(1, v * 2.2)) * (1 - v) + .01 * t, lead - chord * v)
    for f, dy in ((False, 0), (True, -.007)):
        q = g.copy(); q[..., 1] += dy; grid(q, 'arm', lambda a, b, p, L=L, H=Rr: [(L, 1 - ss(.88, 1, a) * .5), (H, ss(.88, 1, a) * .5 + 1e-6)], flip=(s < 0) == f)
    m = q_(61, 21); g = np.zeros((m, 7, 3)); 
    for i in range(m):
        t = i / (m - 1); k = min(9, int(t * 10)); f = t * 10 - k; ang = np.radians(-97 + 89 * t ** .92); ln = .385 + .20 * np.sin(np.pi * (t * .62 + .14)); e = np.sqrt(max(0, 1 - (2 * f - 1) ** 2)); ln *= .70 + .30 * e if t > .25 else .88 + .12 * e
        o = V3(.515 + .155 * t, 0, .165 - .015 * t); d = V3(np.cos(ang), 0, np.sin(ang))
        for j in range(7): v = j / 6; p = o + d * ln * v; g[i, j] = V3(s * p[0], .610 + .020 * np.sin(np.pi * min(1, v * 2)) * (1 - v) + .02 * v * v, p[2])
    for f, dy in ((False, 0), (True, -.006)):
        q = g.copy(); q[..., 1] += dy; grid(q, 'hand', lambda a, b, p, L=L, H=Rr: [(H, 1)], flip=(s < 0) == f)
# --- tail: twelve feathers in a slightly arched fan
m = q_(49, 10); g = np.zeros((m, 9, 3))
for i in range(m):
    t = i / (m - 1) * 2 - 1; e = feather_edge(np.array((t + 1) / 2 * .9999), 9); ln = .345 + .022 * e - .02 * t * t; a = t * .19
    for j in range(9): v = j / 8; r = ln * v; g[i, j] = V3(np.sin(a) * (r + .27) , .432 - .040 * v - .018 * t * t, -.335 - np.cos(a) * r)
for f, dy in ((False, 0), (True, -.010)):
    q = g.copy(); q[..., 1] += dy; grid(q, 'tail', lambda a, b, p: [('tail', 1)], flip=not f)
# --- legs
for s in (1, -1):
    Lg, Sh, Ft = ('legL', 'shinL', 'footL') if s > 0 else ('legR', 'shinR', 'footR'); x = s * .085
    tube([(x * .95, .42, .0), (x, .36, -.015), (x, .29, -.040), (x, .235, -.053), (x, .205, -.050)], [.050, .072, .056, .030, .012], 12, 'thigh', lambda a, b, p: [(Lg, 1 - ss(.7, 1, a) * .8), (Sh, ss(.7, 1, a) * .8 + 1e-6)])
    tube([(x, .245, -.055), (x, .20, -.049), (x, .12, -.034), (x, .05, -.022), (x, .024, -.018), (x, .012, -.016)], [.013, .0145, .0125, .014, .0175, .004], 8, 'leg', lambda a, b, p: [(Sh, 1 - ss(.72, .82, a)), (Ft, ss(.72, .82, a) + 1e-6)])
    for ang, ln in ((0, .150), (30, .125), (-30, .125), (178, .075)):
        a = np.radians(ang * s); d = V3(np.sin(a), 0, np.cos(a)); o = V3(x, .020, -.018)
        tube([o, o + d * ln * .28 + V3(0, .004, 0), o + d * ln * .55 + V3(0, -.003, 0), o + d * ln * .82 + V3(0, 0, 0), o + d * ln * .90 + V3(0, .001, 0), o + d * ln * 1.06 + V3(0, -.015, 0)], [.013, .0125, .0125, .0095, .006, .001], 6, 'leg', lambda a, b, p: [(Ft, 1)])
P, UV, NO, J, W, I, IR = np.array(P, 'f'), np.array(UV, 'f'), np.array(NO, 'f'), np.array(J, 'u1'), np.array(W, 'f'), np.array(I, 'u2'), np.array(IR, 'f')
W8 = np.round(W * 255).astype(int); W8[np.arange(len(W8)), W8.argmax(1)] += 255 - W8.sum(1)
if LOW:  # the far copy: same skeleton and paint, a quarter of the faces
    pass
# --- paint
def rect(part): x0, y0, x1, y1 = [int(round(v * N)) for v in ATLAS[part]]; return x0, y0, x1, y1
def uvgrid(part): x0, y0, x1, y1 = rect(part); s, t = np.meshgrid((np.arange(x1 - x0) + .5) / (x1 - x0), (np.arange(y1 - y0) + .5) / (y1 - y0)); return s, t
def noise(shape, sx, sy, seed): return (lambda q: (q - q.mean()) / q.std())(gaussian_filter(np.random.default_rng(seed).normal(size=shape), (sy, sx), mode='wrap'))
def scales(s, t, rows, cols, rnd=.0):
    """overlapping feathers, tips toward s=0. returns edge darkness, height, id"""
    r = s * rows; best_h = np.full(s.shape, -1.); best_e = np.zeros(s.shape); idv = np.zeros(s.shape)
    for k in range(3):
        ri = np.floor(r) + k; off = (ri % 2) * .5; c = t * cols + off; ci = np.floor(c); fx = c - ci - .5; along = ri + 0 - r + 1  # 0 at tip .. grows to the root
        d = 1 - np.sqrt((fx * 1.9) ** 2 + np.clip(1.0 - along, 0, 9) ** 2 * 1.0); ins = (along > 0) & (along < 3) & (np.where(along < 1, d, 1 - np.abs(fx) * 1.9) > 0); edge = np.where(along < 1, d, np.minimum(1, 1 - np.abs(fx) * 1.9)); h = np.where(ins, 3 - k + np.clip(edge * 3, 0, 1) * .8, -1)
        up = h > best_h; best_h = np.where(up, h, best_h); best_e = np.where(up, edge, best_e); idv = np.where(up, ri * 57.3 + ci * 13.7, idv)
    return best_e, best_h, np.modf(np.sin(idv) * 4375.5)[0]
hexc = lambda h: np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)]) / 255.
mix = lambda a, b, k: a + (b - a) * (k[..., None] if np.ndim(k) else k)
if LOW: Image.Image.save = lambda *a, **k: None
COATS = [  # head, neck green, neck purple, back, belly, wing, bar, tip, tail, band, bars?, check, white
 dict(head='525c69', g='33695f', p='74566f', back='8b95a2', belly='7f8996', wing='a9b1bb', bar='2b2e35', tip='454a53', rump='c9ced4', tail='78818d', check=0, pied=0),
 dict(head='434b57', g='2c5f56', p='62495f', back='6c7581', belly='6b7480', wing='8f98a4', bar='2c3037', tip='3b3f47', rump='a9b0b9', tail='666f7b', check=1, pied=0),
 dict(head='33373f', g='2a5049', p='4d3d50', back='454b55', belly='4b515b', wing='555c67', bar='24262c', tip='2e3138', rump='59606b', tail='424851', check=.35, pied=0),
 dict(head='8a5a4c', g='8d7a5a', p='9a5f63', back='b39a8d', belly='a98d80', wing='d3c0b2', bar='7a4436', tip='8c7467', rump='ddd2c8', tail='b7a295', check=.0, pied=.42)]
H = np.zeros((N, N)); cols = []
for ci, C in enumerate(COATS):
    c = {k: hexc(v) if isinstance(v, str) else v for k, v in C.items()}; T = np.full((N, N, 3), .5)
    def put(part, col, h=None):
        x0, y0, x1, y1 = rect(part); T[y0:y1, x0:x1] = np.clip(col, 0, 1)
        if ci == 0 and h is not None: H[y0:y1, x0:x1] = h
    # body
    s, t = uvgrid('body'); x = s * 17; under = np.abs(t - .5) * 2  # 1 belly, 0 back
    under = under; e, h, r = scales(s, t, 34, 22); soft = noise(s.shape, 26, 16, 1); barb = noise(s.shape, 7, .8, 2)
    col = mix(np.broadcast_to(c['back'], s.shape + (3,)), c['belly'], ss(.45, .75, under)); col = mix(col, c['rump'], (1 - ss(2.2, 4.2, x)) * (1 - ss(.55, .8, under)) * ss(.5, 1.6, x))
    neck = ss(5.2, 7.0, x + soft * .12); col = mix(col, c['p'], neck * .92); col = mix(col, c['g'], ss(6.8, 8.4, x + soft * .22 + .5 * np.cos(under * 3))); col = mix(col, c['head'], ss(9.6, 11.0, x + soft * .10))
    if c['pied']: pt = noise(s.shape, 46, 34, 9 + ci); col = mix(col, hexc('ece8e2'), ss(c['pied'], c['pied'] + .25, pt * .5 + .35) * .96)
    k = 1 - ss(10.2, 11.4, x) * .85; col = col * (1 + (r * .075 + barb[...] * .03)[..., None] * k[..., None]) * (1 - .10 * (1 - ss(.02, .3, e)) * k)[..., None] + .02 * soft[..., None]
    lore = np.exp(-((x - 14.6) / .9) ** 2); put('body', col * (1 - .12 * lore[..., None]), h * k * .5 + barb * .05)
    # folded wing: u along (shoulder -> tip), v top -> bottom
    s, t = uvgrid('fold'); e, h, r = scales(1 - s, t * .8 + s * .35, 20, 7); barb = noise(s.shape, 1.2, 5, 3); soft = noise(s.shape, 18, 18, 4)
    col = np.broadcast_to(c['wing'], s.shape + (3,)).copy(); col *= (1 + r * .07 + barb * .02 + soft * .015)[..., None]; line = s + (t - .3) * .24 + soft * .004
    if c['check']: ck = ((r > .15) & (s < .58)).astype(float); col = mix(col, c['bar'], gaussian_filter(ck, 1.2) * .75 * c['check'])
    for a, b in ((.40, .475), (.56, .645)): col = mix(col, c['bar'], ss(a - .008, a + .008, line) * (1 - ss(b - .008, b + .008, line)) * ss(.10, .28, t) * .96)
    prim = ss(.66, .72, s + t * .08); st = np.abs(((t * 6.5 + s * 1.2) % 1) - .5) * 2; col = mix(col, c['tip'] * (1 + .22 * (st[..., None] ** 6)), prim)
    col *= (1 - .13 * (1 - ss(.02, .3, e)) * (1 - prim))[..., None]; put('fold', col, h * .55 * (1 - prim) + prim * (1 - st ** 4) * 1.2)
    # open wing. arm: s root->wrist, t lead->trail
    s, t = uvgrid('arm'); e, h, r = scales(1 - t, s, 10, 16); f = np.abs(((s * 8) % 1) - .5) * 2; barb = noise(s.shape, 4, 1.1, 5); col = np.broadcast_to(c['wing'], s.shape + (3,)) * (1 + r * .06 + barb * .02)[..., None]; cov = 1 - ss(.46, .52, t)
    col = col * (1 - .18 * (1 - ss(.02, .25, e)) * cov)[..., None]; col = mix(col, c['bar'], ss(.44, .47, t) * (1 - ss(.55, .58, t)) * .9); col = mix(col, c['bar'], ss(.82, .85, t) * .85); col *= (1 - .35 * ss(.84, 1, f) * (1 - cov))[..., None]; put('arm', col, h * .5 * cov + (1 - cov) * (1 - f ** 6) * 1.2)
    s, t = uvgrid('hand'); f = np.abs(((s * 10) % 1) - .5) * 2; barb = noise(s.shape, 1.3, 7, 6); e, h, r = scales(1 - t, s, 12, 20); cov = 1 - ss(.26, .32, t); col = mix(np.broadcast_to(c['wing'], s.shape + (3,)), c['tip'], ss(.45, .95, t + s * .25)) * (1 + barb * .025)[..., None]
    col *= (1 - .18 * (1 - ss(.02, .25, e)) * cov)[..., None]; col *= (1 - .45 * ss(.80, 1, f) * (1 - cov))[..., None]; col *= (1 - .25 * (np.abs(f) < .05) * (1 - cov))[..., None]; put('hand', col, h * .5 * cov + (1 - cov) * (1 - f ** 6) * 1.2)
    s, t = uvgrid('tail'); f = np.abs(((s * 9) % 1) - .5) * 2; barb = noise(s.shape, 1.4, 6, 7); col = mix(np.broadcast_to(c['tail'], s.shape + (3,)), c['rump'], 1 - ss(.1, .32, t)); col = mix(col, c['bar'], ss(.76, .80, t) * (1 - .8 * ss(.955, .985, t))) * (1 + barb * .025)[..., None]; col *= (1 - .40 * ss(.80, 1, f) * ss(.2, .4, t))[..., None]; put('tail', col, (1 - f ** 6) * 1.2)
    s, t = uvgrid('beak'); put('beak', mix(np.broadcast_to(hexc('3a3a40'), s.shape + (3,)), hexc('6b6468'), 1 - ss(0, .4, s)) * (1 + .05 * noise(s.shape, 6, 2, 8))[..., None])
    s, t = uvgrid('eye'); put('eye', np.broadcast_to(hexc('e4e0da'), s.shape + (3,)) * (1 + .03 * noise(s.shape, 3, 3, 8))[..., None])
    s, t = uvgrid('eyeb'); iris = hexc('e2702a'); col = mix(np.broadcast_to(hexc('08080a'), s.shape + (3,)), iris, ss(.42, .50, s)); col = mix(col, hexc('b0401c'), ss(.66, .76, s)); col = mix(col, hexc('aeb2b8'), ss(.82, .88, s)); put('eyeb', col)
    s, t = uvgrid('leg'); sc = np.abs(((s * 22) % 1) - .5) * 2; col = np.broadcast_to(hexc('c8474a'), s.shape + (3,)) * (1 - .22 * ss(.7, 1, sc) + .05 * noise(s.shape, 3, 3, 12))[..., None]; col = mix(col, hexc('33272a'), ss(.86, .9, s)); put('leg', col, (1 - sc ** 4) * .8)
    s, t = uvgrid('thigh'); e, h, r = scales(1 - s, t, 7, 7); put('thigh', np.broadcast_to(c['belly'], s.shape + (3,)) * (1 + r * .08 - .16 * (1 - ss(.02, .25, e)))[..., None], h * .5)
    Image.fromarray((np.clip(T, 0, 1) * 255 + .5).astype('u1')).save(f'{OUT}/bird{ci}.webp', quality=84, method=6)
h = gaussian_filter(H, .8); gy, gx = np.gradient(h); k = 1.5; n = np.dstack([-gx * k, gy * k, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True); Image.fromarray(((n * .5 + .5) * 255 + .5).astype('u1')).save(f'{OUT}/birdn.webp', quality=88, method=6)
UVo = UV.copy()
data = [('p', P.astype('f4')), ('n', np.round(NO * 127).astype('i1')), ('uv', np.round(np.clip(UVo, 0, 1) * 65535).astype('u2')), ('j', J), ('w', W8.astype('u1')), ('r', np.round(IR * 255).astype('u1')), ('i', I)]
blob = b''; man = {'bones': [{'n': b[0], 'p': b[1], 'at': b[2]} for b in B], 'a': {}}
for k, a in data:
    a = np.ascontiguousarray(a); blob += b'\0' * (-len(blob) % 4); man['a'][k] = [len(blob), int(a.size), a.dtype.str]; blob += a.tobytes()
js = json.dumps(man, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4); open(f'{OUT}/bird' + q_('', 'low') + '.bin', 'wb').write(struct.pack('<I', len(js)) + js + blob)
print('verts', len(P), 'tris', len(I) // 3, {f: os.path.getsize(f'{OUT}/{f}') // 1024 for f in sorted(os.listdir(OUT)) if f.startswith('bird')})
