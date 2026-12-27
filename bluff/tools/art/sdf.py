# Sculpting kit: smooth signed-distance shapes -> one skinned low-poly mesh + baked texture. All shapes are ours.
import numpy as np, struct, json, io, sys
from numba import njit, prange
from skimage.measure import marching_cubes
from PIL import Image
import fast_simplification, xatlas
from concurrent.futures import ThreadPoolExecutor
F = np.float32
A = lambda *v: np.array(v, F)

def rot(x=0, y=0, z=0):
    x, y, z = np.radians([x, y, z]); cx, sx, cy, sy, cz, sz = np.cos(x), np.sin(x), np.cos(y), np.sin(y), np.cos(z), np.sin(z)
    return (np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]) @ np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])).astype(F)

class P:  # one primitive
    def __init__(s, f, bone, col, k=.02, op='+', lo=None, hi=None): s.f, s.bone, s.col, s.k, s.op, s.mt = f, bone, np.array(col, F), k, op, (0, 0, 0)
def ell(c, r, bone, col, k=.02, op='+', R=None):
    c, r = A(*c), A(*(r if np.ndim(r) else (r, r, r)))
    def f(p):
        q = p - c
        if R is not None: q = q @ R
        a = np.linalg.norm(q / r, axis=1); b = np.linalg.norm(q / (r * r), axis=1); return np.where(b < 1e-6, -r.min(), a * (a - 1) / np.maximum(b, 1e-6))
    return P(f, bone, col, k, op)
def cone(a, b, r1, r2, bone, col, k=.02, op='+', flat=None):  # capsule with two radii; flat=(axis, factor) squashes it
    a, b = A(*a), A(*b); ba = b - a; l2 = ba @ ba
    if flat is not None: ax = A(*flat[0]); ax = ax / np.linalg.norm(ax); g = flat[1]
    def f(p):
        q = p - a
        if flat is not None:
            t = np.clip(q @ ba / l2, 0, 1)[:, None]; d = q - t * ba; o = (d @ ax)[:, None]; d = d - o * ax + o * ax / g; return (np.linalg.norm(d, axis=1) - (r1 + (r2 - r1) * t[:, 0])) * min(1, g + .15)
        t = np.clip(q @ ba / l2, 0, 1); return np.linalg.norm(q - t[:, None] * ba, axis=1) - (r1 + (r2 - r1) * t)
    return P(f, bone, col, k, op)
def box(c, h, r, bone, col, k=.02, op='+', R=None):
    c, h = A(*c), A(*h) - r
    def f(p):
        q = p - c
        if R is not None: q = q @ R
        q = np.abs(q) - h; return np.linalg.norm(np.maximum(q, 0), axis=1) + np.minimum(q.max(1), 0) - r
    return P(f, bone, col, k, op)
def tor(c, R1, r, bone, col, k=.02, op='+', R=None, sq=(1, 1)):  # ring around y
    c = A(*c)
    def f(p):
        q = p - c
        if R is not None: q = q @ R
        return np.hypot(np.hypot(q[:, 0] / sq[0], q[:, 2] / sq[1]) - R1, q[:, 1]) - r
    return P(f, bone, col, k, op)
def shell(c, r, th, bone, col, cut, k=.003, R=None):  # part of a sphere shell, kept where cut(q) < 0
    c = A(*c)
    def f(p):
        q = p - c
        if R is not None: q = q @ R
        return np.maximum(np.abs(np.linalg.norm(q, axis=1) - r) - th, cut(q))
    return P(f, bone, col, k)
def fn(f, bone, col, k=.02, op='+'): return P(f, bone, col, k, op)

def mirror(ps):  # x -> -x, bones ..L -> ..R
    out = []
    for p in ps:
        g = p.f; q = P((lambda g: lambda x: g(x * A(-1, 1, 1)))(g), p.bone[:-1] + 'R' if p.bone.endswith('L') else p.bone, p.col, p.k, p.op); q.mt = p.mt; out += [p, q]
    return out

def made(ps, gloss=0, metal=0, cloth=0):  # what a part is made of: how wet or polished, how much metal, how much woven cloth (0 is coat or skin)
    for p in ps: p.mt = (gloss, metal, cloth)
    return ps

def layer(ps, x, full=False):
    d = None; D = []; c = (x.min(0, keepdims=True) + x.max(0, keepdims=True)) / 2; r = float(np.linalg.norm(x - c, axis=1).max()) * 3 + .06  # parts too far from this little patch to matter are left out
    e0 = [float(p.f(c.astype(F))[0]) for p in ps]; near = max(0, min(a for a, p in zip(e0, ps) if p.op == '+')) + r
    for p, a in zip(ps, e0):
        if a > (near if p.op == '+' else r): D.append(np.full(len(x), 9, F)); continue
        e = p.f(x).astype(F)
        if p.op == '-':
            if d is None: D.append(np.full_like(e, 9)); continue
            h = np.maximum(p.k - np.abs(-e - d), 0) / p.k; d = np.maximum(-e, d) + h * h * p.k * .25; D.append(np.full_like(e, 9))
        else:
            if d is None: d = e
            else: h = np.maximum(p.k - np.abs(e - d), 0) / p.k; d = np.minimum(e, d) - h * h * p.k * .25
            D.append(e)
    return (d, np.stack(D, 1)) if full else d
POOL = ThreadPoolExecutor(4)
def patches(x): q = np.floor((x - x.min(0)) / .02).astype(np.int64); return np.lexsort((q[:, 2], q[:, 1], q[:, 0]))  # an order that keeps neighbours together, so each patch stays small
def field(layers, x, full=False, step=24000):
    def part(i): ds = [layer(l, x[i:i + step], full) for l in layers]; return (np.stack([a for a, _ in ds], 1), [b for _, b in ds]) if full else np.min(np.stack(ds, 1), 1)
    out = list(POOL.map(part, range(0, len(x), step)))
    if not full: return np.concatenate(out)
    return np.concatenate([o[0] for o in out]), [np.concatenate([o[1][j] for o in out]) for j in range(len(layers))]

def grad(layers, x, e=.0015):
    g = np.stack([field(layers, x + A(*(e * (i == j) for j in range(3)))) - field(layers, x - A(*(e * (i == j) for j in range(3)))) for i in range(3)], 1)
    return g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9)

def grad4(layers, x, e=.0015):  # the same slope from four looks instead of six
    g = 0
    for k in ((1, -1, -1), (-1, -1, 1), (-1, 1, -1), (1, 1, 1)): k = A(*k); g = g + k * field(layers, x + k * e)[:, None]
    return g / np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-9)

def mesh(layers, lo, hi, vox, tris):
    lo, hi = A(*lo), A(*hi); n = np.ceil((hi - lo) / vox).astype(int) + 1
    ax = [lo[i] + np.arange(n[i]) * vox for i in range(3)]; g = np.stack(np.meshgrid(*ax, indexing='ij'), -1).reshape(-1, 3).astype(F)
    h = n // 4 + 2; c = np.stack(np.meshgrid(*[lo[i] + np.arange(h[i]) * vox * 4 for i in range(3)], indexing='ij'), -1).reshape(-1, 3).astype(F); far = field(layers, c).reshape(h)  # a rough look first: only the points near the surface are worked out one by one
    ii = [np.clip(np.round(np.arange(n[i]) / 4).astype(int), 0, h[i] - 1) for i in range(3)]; d = far[np.ix_(*ii)].reshape(-1); near = np.flatnonzero(np.abs(d) < vox * 8); near = near[patches(g[near])]; d[near] = field(layers, g[near]); v, f, _, _ = marching_cubes(d.reshape(n).astype(F), 0, spacing=(vox,) * 3); v = (v + lo).astype(F); f = f[:, ::-1].astype(np.int32) if True else f
    if len(f) > tris: v, f = fast_simplification.simplify(v, f, target_reduction=1 - tris / len(f), agg=5)
    for _ in range(2): v = v - grad(layers, v.astype(F)) * np.clip(field(layers, v.astype(F)), -vox, vox)[:, None]  # pull back onto the surface
    n = grad(layers, v.astype(F)); fn_ = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]])
    if (np.einsum('ij,ij->i', fn_, n[f[:, 0]]) > 0).mean() < .5: f = f[:, ::-1]
    return v.astype(F), f.astype(np.int32), n.astype(F)

def weights(layers, x, bones, s=.018, f=None, spread=0):  # spread: how many times neighbours share their weights, so a seam between two layers stretches over several edges
    d, D = field(layers, x, True); w = np.zeros((len(x), len(bones)), F); near = d.min(1)
    for j, l in enumerate(layers):
        on = np.exp(-np.maximum(d[:, j] - near, 0) / .006)[:, None]; m = np.exp(-np.maximum(D[j] - D[j].min(1, keepdims=True), 0) / s) * on
        for i, p in enumerate(l):
            if p.op == '+': w[:, bones.index(p.bone)] += m[:, i]
    if spread:
        w /= w.sum(1, keepdims=True); a = np.concatenate([f[:, [0, 1, 2]].ravel(), f[:, [1, 2, 0]].ravel()]); b = np.concatenate([f[:, [1, 2, 0]].ravel(), f[:, [0, 1, 2]].ravel()]); n = np.bincount(a, minlength=len(x))[:, None]
        for _ in range(spread): m = np.zeros_like(w); np.add.at(m, a, w[b]); w = w * .4 + m / np.maximum(n, 1) * .6
    ix = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, ix, 1); return ix.astype(np.uint8), ww / ww.sum(1, keepdims=True)

def paint(layers, x, s=.004, mt=False):
    d, D = field(layers, x, True); which = d.argmin(1); c = np.zeros((len(x), 3), F)
    for j, l in enumerate(layers):
        m = np.exp(-np.maximum(D[j] - D[j].min(1, keepdims=True), 0) / s); C = np.stack([p.mt if mt else p.col for p in l]).astype(F); cc = (m @ C) / m.sum(1, keepdims=True); c = np.where((which == j)[:, None], cc, c)
    return c, which

@njit(parallel=True, fastmath=True, cache=True)
def noise(p, f):  # smooth gradient noise around .5; blending plain random values leaves a grid of cubes on the skin
    o = np.zeros(len(p), np.float32)
    def h(x, y, z):
        n = (x * 374761393 + y * 668265263 + z * 2147483647) & 0xffffffff; n = ((n ^ (n >> 13)) * 1274126177) & 0xffffffff; return n ^ (n >> 16)
    for i in prange(len(p)):
        x, y, z = p[i, 0] * f + 100, p[i, 1] * f + 100, p[i, 2] * f + 100; a, b, c = int(np.floor(x)), int(np.floor(y)), int(np.floor(z)); u, v, w = x - a, y - b, z - c
        U, V, W = u * u * u * (u * (u * 6 - 15) + 10), v * v * v * (v * (v * 6 - 15) + 10), w * w * w * (w * (w * 6 - 15) + 10); s = 0.
        for dx in (0, 1):
            for dy in (0, 1):
                for dz in (0, 1):
                    n = h(a + dx, b + dy, c + dz); gz = ((n & 0x3ff) / 511.5) - 1; t = ((n >> 10) & 0x3ff) / 1023. * 6.2832; q = np.sqrt(max(0., 1 - gz * gz))
                    s += (np.cos(t) * q * (u - dx) + np.sin(t) * q * (v - dy) + gz * (w - dz)) * (U if dx else 1 - U) * (V if dy else 1 - V) * (W if dz else 1 - W)
        o[i] = min(1., max(0., .5 + s * .95))
    return o
TURN = [np.linalg.qr(np.random.default_rng(i).normal(size=(3, 3)))[0].astype(F) for i in range(6)]  # every octave lies at its own angle
def fbm(p, f, o=3): return sum(noise((p @ TURN[i]).astype(F), F(f * 2 ** i)) * .5 ** i for i in range(o)) / sum(.5 ** i for i in range(o))

@njit(cache=True)
def raster(uv, f, N):
    tri = np.full((N, N), -1, np.int32); bc = np.zeros((N, N, 3), np.float32)
    for t in range(len(f)):
        a, b, c = uv[f[t, 0]] * N, uv[f[t, 1]] * N, uv[f[t, 2]] * N; den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(den) < 1e-12: continue
        x0, x1 = max(0, int(min(a[0], b[0], c[0]) - 1.5)), min(N - 1, int(max(a[0], b[0], c[0]) + 1.5)); y0, y1 = max(0, int(min(a[1], b[1], c[1]) - 1.5)), min(N - 1, int(max(a[1], b[1], c[1]) + 1.5))
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                px, py = x + .5, y + .5; u = ((b[1] - c[1]) * (px - c[0]) + (c[0] - b[0]) * (py - c[1])) / den; v = ((c[1] - a[1]) * (px - c[0]) + (a[0] - c[0]) * (py - c[1])) / den; w = 1 - u - v; m = min(u, v, w)
                if m > -.0001 or (m > -.25 and tri[y, x] < 0): tri[y, x] = t; bc[y, x, 0], bc[y, x, 1], bc[y, x, 2] = u, v, w
    return tri, bc

def pad(img, mask, n=8):
    from scipy.ndimage import distance_transform_edt
    ix = distance_transform_edt(~mask, return_indices=True)[1]; return img[ix[0], ix[1]]

def build(name, regions, bones, N, detail, tint, out, coat=None):  # coat: {region: bake} from fur.py, takes the place of detail and tint there
    """regions: [(layers, lo, hi, vox, tris, uvscale)]; bones: [(name, parent, xyz)]; detail(p,n,which,region)->height; tint(p,n,col,which,region)->col"""
    names = [b[0] for b in bones]; V = []; Fc = []; Nn = []; J = []; W = []; Rg = []; o = 0; atlas = xatlas.Atlas()
    for r, (L, lo, hi, vox, tris, us) in enumerate(regions):
        v, f, n = mesh(L, lo, hi, vox, tris); j, w = weights(L, v, names, .0045 if r in (2, 3) else .006 if r == 6 else .018, f, 4 if r == 0 else 0); V.append(v); Fc.append(f + o); Nn.append(n); J.append(j); W.append(w); Rg.append(np.full(len(v), r)); o += len(v); atlas.add_mesh(v * us, f.astype(np.uint32), n); print(name, r, len(v), len(f), flush=True)
    po = xatlas.PackOptions(); po.resolution = N; po.padding = 3; po.bilinear = True; co = xatlas.ChartOptions(); co.max_iterations = 4; co.max_cost = 6.; co.normal_seam_weight = 1.5; atlas.generate(co, po)
    vv, nn, jj, ww, uv, ff, rg = [], [], [], [], [], [], []; o = 0; b0 = 0
    for r in range(len(regions)):
        m, ix, u = atlas[r]; vv.append(V[r][m]); nn.append(Nn[r][m]); jj.append(J[r][m]); ww.append(W[r][m]); uv.append(u); ff.append(ix.astype(np.int32) + o); rg.append(np.full(len(m), r)); o += len(m)
    v, n, j, w, uv, f, rg = map(np.concatenate, (vv, nn, jj, ww, uv, ff, rg)); v, n, uv = v.astype(F), n.astype(F), uv.astype(F)
    tri, bc = raster(uv, f, N); mask = tri >= 0; t = tri[mask]; b = bc[mask]; b = np.clip(b, -.25, 1.25); pos = np.einsum('ij,ijk->ik', b, v[f[t]]).astype(F); reg = rg[f[t, 0]]
    coat = {r: g(vv[r], ff[r] - ff[r].min(), uv[rg == r], N) for r, g in (coat or {}).items()}; at = np.argwhere(mask)
    col = np.zeros((len(pos), 3), F); nrm = np.zeros((len(pos), 3), F)
    e1, e2 = v[f[t, 1]] - v[f[t, 0]], v[f[t, 2]] - v[f[t, 0]]; u1, u2 = uv[f[t, 1]] - uv[f[t, 0]], uv[f[t, 2]] - uv[f[t, 0]]; T = e1 * u2[:, 1:2] - e2 * u1[:, 1:2]; B = e2 * u1[:, 0:1] - e1 * u2[:, 0:1]; det = np.sign(u1[:, 0] * u2[:, 1] - u2[:, 0] * u1[:, 1])[:, None]; T *= det; B *= det
    vn = np.einsum('ij,ijk->ik', b, n[f[t]]); vn /= np.linalg.norm(vn, axis=1, keepdims=True); T -= vn * np.einsum('ij,ij->i', T, vn)[:, None]; T /= np.maximum(np.linalg.norm(T, axis=1, keepdims=True), 1e-9); hand = np.sign(np.einsum('ij,ij->i', np.cross(vn, T), B))[:, None]; Bt = np.cross(vn, T) * hand
    for r, (L, *_a) in enumerate(regions):
        m = np.flatnonzero(reg == r); m = m[patches(pos[m])]; p = pos[m]
        g = grad4(L, p)
        for _ in range(2): p = (p - g * np.clip(field(L, p), -.01, .01)[:, None]).astype(F)
        g = grad4(L, p); c, wh = paint(L, p)
        ao = np.ones(len(p), F)
        for h, k in ((.008, 14), (.025, 9), (.06, 5)): ao -= np.clip(h - field(L, (p + g * h).astype(F)), 0, h) * k * .55
        ao = np.clip(ao, .22, 1); e = .0012; h0 = detail(p, g, wh, r); dh = np.stack([detail((p + A(*(e * (i == q) for q in range(3)))).astype(F), g, wh, r) - h0 for i in range(3)], 1) / e
        gn = g - (dh - g * np.einsum('ij,ij->i', dh, g)[:, None]); gn /= np.linalg.norm(gn, axis=1, keepdims=True); c = tint(p, g, c, wh, r)
        if r in coat:  # what the combed coat looks like from outside, wherever the rays found it
            Q = {k: q[at[m, 0], at[m, 1]] for k, q in coat[r].items()}; bn = Q['NORMAL'] * 2 - 1; l = np.linalg.norm(bn, axis=1, keepdims=True); hit = (l[:, 0] > .5) & (np.einsum('ij,ij->i', bn, g) > .05); bn = bn / np.maximum(l, 1e-6); bn = bn * .55 + g * .45; bn /= np.linalg.norm(bn, axis=1, keepdims=True);  # softer than it was combed: seen across a table it must not flicker
            gn = np.where(hit[:, None], bn, gn); c = np.where(hit[:, None], Q['EMIT'], c) * np.where(hit, .50 + .50 * Q['AO'][:, 0], 1)[:, None]; print('coat found', hit.mean().round(3))
        col[m] = np.clip(c * (.35 + .65 * ao[:, None]), 0, 1); nrm[m] = np.stack([np.einsum('ij,ij->i', gn, T[m]), np.einsum('ij,ij->i', gn, Bt[m]), np.einsum('ij,ij->i', gn, vn[m])], 1)
    C = np.zeros((N, N, 3), F); C[mask] = col; Nm = np.zeros((N, N, 3), F); Nm[mask] = nrm * .5 + .5; Nm[~mask] = (.5, .5, 1)
    C = pad(C, mask); Nm = pad(Nm, mask)
    im = lambda a, q, n: (lambda b: (Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).resize((n, n), Image.LANCZOS).save(b, 'WEBP', quality=q, method=6), b.getvalue())[1])(io.BytesIO())
    # normals: x above, y below, both grey. WebP keeps colour at half size, and that showed as little squares on the skin
    def two(a, q, n): h = [np.asarray(Image.fromarray((np.clip(a[..., k], 0, 1) * 255 + .5).astype(np.uint8)).resize((n, n), Image.LANCZOS)) for k in (0, 1)]; b = io.BytesIO(); Image.fromarray(np.concatenate(h)).convert('RGB').save(b, 'WEBP', quality=q, method=6); return b.getvalue()
    MT = np.concatenate([paint(L, v[rg == r], mt=True)[0] for r, (L, *_a) in enumerate(regions)])
    write(out, v, n, uv, j, w, f, bones, MT, im(C, 80, N * 3 // 4), two(Nm, 74, N // 2)); return v, f

def write(out, v, n, uv, j, w, f, bones, mt, col, nrm):
    # compact: int16 positions, int8 normals, uint16 uvs, uint8 joints and weights
    lo, hi = v.min(0), v.max(0); sc = (hi - lo).max() / 65535 * 2; mid = (lo + hi) / 2; order = {}
    q = np.round((v - mid) / sc).astype(np.int16); W8 = np.round(w * 255).astype(int); W8[:, 0] += 255 - W8.sum(1); W8 = W8.astype(np.uint8)
    parts = [np.concatenate([q, np.zeros((len(q), 1), np.int16)], 1), np.concatenate([np.round(n * 127).astype(np.int8), np.zeros((len(n), 1), np.int8)], 1), np.round(np.clip(uv, 0, 1) * 65535).astype(np.uint16), j, W8, f.astype(np.uint16)]
    import zlib; blob = b''; off = []; planes = lambda a: np.frombuffer(a.tobytes(), np.uint8).reshape(-1, a.dtype.itemsize * (a.shape[1] if a.ndim > 1 else 1)).T.tobytes()  # byte planes squeeze better
    for a in parts: z = zlib.compress(planes(a), 9); off += [len(blob), len(z)]; blob += z
    for a in (col, nrm): off += [len(blob), len(a)]; blob += a
    a = zlib.compress(planes(np.round(np.clip(np.concatenate([mt, mt[:, :1] * 0], 1), 0, 1) * 255).astype(np.uint8)), 9); off += [len(blob), len(a)]; blob += a
    head = json.dumps({'nv': len(v), 'nf': len(f), 'sc': float(sc), 'mid': [float(x) for x in mid], 'off': off, 'bones': [[b[0], next((i for i, c in enumerate(bones) if c[0] == b[1]), -1), *[round(float(x), 4) for x in b[2]]] for b in bones]}, separators=(',', ':')).encode(); head += b' ' * (-(len(head) + 4) % 4)
    open(out, 'wb').write(struct.pack('<I', len(head)) + head + blob); print(out, len(v), len(f), 'geo', off[10] + off[11], 'col', len(col), 'nrm', len(nrm), flush=True)
