# Small modelling kit shared by room.py and props.py. Units are metres, y up, the local player sits at +z.
import bpy, numpy as np, json, struct, zlib
R = np.random.default_rng(11); O = '../../assets/'
hx = lambda h: np.array([(int(h[i:i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4)])
TILE = dict(brick=.92, plank=1.25, wood=.9, plaster=2.2, paint=.8, poster=1, glow=1)
def rot(x=0, y=0, z=0):
    x, y, z = np.radians((x, y, z)); cx, sx, cy, sy, cz, sz = np.cos(x), np.sin(x), np.cos(y), np.sin(y), np.cos(z), np.sin(z)
    return np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]) @ np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
class Set:
    def __init__(s): s.v, s.f, s.uv, s.c, s.m, s.sm = [], [], [], [], [], []
    def add(s, v, f, uv, col, mat, smooth=False, at=(0, 0, 0), r=None):
        v = np.asarray(v, float); v = v if r is None else v @ r.T; n = len(s.v); s.v += (v + np.array(at)).tolist(); col = hx(col) if isinstance(col, str) else col
        for q, u in zip(f, uv): s.f.append([n + i for i in q]); s.uv.append(u); s.c.append(col); s.m.append(mat); s.sm.append(smooth)
    def box(s, at, size, col='ffffff', mat='wood', r=None, world=False, skip='', jit=.12, taper=None):  # skip: faces nobody sees
        X, Y, Z = np.array(size) / 2; V = np.array([[x, y, z] for x in (-X, X) for y in (-Y, Y) for z in (-Z, Z)], float)
        if taper: V[V[:, 1] > 0] *= (taper, 1, taper)
        F = {'l': (0, 1, 3, 2), 'r': (4, 6, 7, 5), 'd': (0, 4, 5, 1), 'u': (2, 3, 7, 6), 'b': (0, 2, 6, 4), 'f': (1, 5, 7, 3)}; ax = {'l': (2, 1), 'r': (2, 1), 'd': (0, 2), 'u': (0, 2), 'b': (0, 1), 'f': (0, 1)}
        L = int(np.argmax(size)); o = np.zeros(2) if world else R.random(2); k = 1 / TILE[mat]; fs, us = [], []; W = V + (np.array(at) if world else 0)
        for n, q in F.items():
            if n in skip: continue
            a, b = ax[n]; a, b = (b, a) if (a == L and not world) else (a, b); fs.append(q); us.append([(W[i][a] * k + o[0], W[i][b] * k + o[1]) for i in q])
        c = hx(col) * (1 + (R.random() - .5) * 2 * jit); s.add(V, fs, us, c, mat, False, at, r)
    def pic(s, at, w, h, cell, r=None, mat='poster', col='ffffff', uv=None):  # one cell of the 4x2 print sheet
        u, v = (cell % 4) / 4, 1 - (cell // 4 + 1) / 2; a, b, c, d = uv or (0, 0, 1, 1); q = lambda x, y: (u + x / 4, v + y / 2)
        s.add([(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [(0, 1, 2, 3)], [[q(a, b), q(c, b), q(c, d), q(a, d)]], col, mat, False, at, r)
    def lathe(s, at, pr, col='ffffff', mat='paint', n=14, r=None, smooth=True, sx=1, cols=None):
        pr = np.array(pr, float); a = np.arange(n) / n * 2 * np.pi; V = np.concatenate([np.stack([np.sin(a) * p[0] * sx, np.full(n, p[1]), np.cos(a) * p[0]], 1) for p in pr]); L = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(pr, axis=0).T))]); k = 1 / TILE[mat]
        for j in range(len(pr) - 1):
            f, u = [], []
            for i in range(n):
                i2 = (i + 1) % n; q = [j * n + i, j * n + i2, (j + 1) * n + i2, (j + 1) * n + i]; w = lambda ii, jj: (ii / n * 2 * np.pi * max(pr[:, 0]) * k, L[jj] * k); uq = [w(i, j), w(i + 1, j), w(i + 1, j + 1), w(i, j + 1)]
                if pr[j][0] < 1e-6: q, uq = [q[0], q[2], q[3]], [uq[0], uq[2], uq[3]]
                elif pr[j + 1][0] < 1e-6: q, uq = q[:3], uq[:3]
                f.append(q); u.append(uq)
            idx = sorted({i for q in f for i in q}); mp = {i: k_ for k_, i in enumerate(idx)}; s.add(V[idx], [[mp[i] for i in q] for q in f], u, (cols[j] if cols else col), mat, smooth, at, r)
    def rod(s, a, b, r0, r1=None, col='ffffff', mat='paint', n=8):
        a, b = np.array(a, float), np.array(b, float); d = b - a; l = np.linalg.norm(d); y = d / l; t = np.array([1, 0, 0]) if abs(y[0]) < .9 else np.array([0, 0, 1]); x = np.cross(y, t); x /= np.linalg.norm(x); r1 = r0 if r1 is None else r1
        s.lathe(a, [(0, 0), (r0, 0), (r1, l), (0, l)], col, mat, n, np.stack([x, y, np.cross(x, y)], 1), False if n < 7 else True)
    def ext(s, at, pts, t, col, mat='paint', r=None, smooth=False):  # extrude a flat outline (x,y), counter-clockwise, along z
        n = len(pts); P = np.array(pts, float); V = np.concatenate([np.c_[P, np.full(n, t / 2)], np.c_[P, np.full(n, -t / 2)]]); k = 1 / TILE[mat]; F = [list(range(n)), list(range(2 * n - 1, n - 1, -1))]; U = [[tuple(P[i] * k) for i in range(n)], [tuple(P[i - n] * k) for i in F[1]]]
        for i in range(n): j = (i + 1) % n; F.append([i, i + n, j + n, j]); l = np.linalg.norm(P[j] - P[i]) * k; U.append([(0, 0), (0, t * k), (l, t * k), (l, 0)])
        s.add(V, F, U, col, mat, smooth, at, r)
    def obj(s, name, mats):
        me = bpy.data.meshes.new(name); V = np.array(s.v); me.from_pydata(np.c_[V[:, 0], -V[:, 2], V[:, 1]].tolist(), [], s.f); u = me.uv_layers.new(name='uv'); c = me.color_attributes.new('col', 'FLOAT_COLOR', 'CORNER'); names = list(mats)
        for m in names: me.materials.append(mats[m])
        k = 0
        for i, p in enumerate(me.polygons):
            p.material_index = names.index(s.m[i]); p.use_smooth = s.sm[i]
            for j in range(len(s.f[i])): u.data[k].uv = s.uv[i][j]; c.data[k].color = (*s.c[i], 1); k += 1
        o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o['mats'] = names; return o
def dump(o, sharp=40, lm=True):  # -> {material: (pos, nrm, uv, uv2, col, idx)}
    bpy.context.view_layer.update(); me = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); me.calc_loop_triangles(); names = list(o['mats']); nl = len(me.loops); g = lambda c, a, n, t=np.float32: (lambda b: (c.foreach_get(a, b), b.reshape(-1, n))[1])(np.empty(len(c) * n, t))
    vi = g(me.loops, 'vertex_index', 1, np.int32)[:, 0]; co = g(me.vertices, 'co', 3)[vi]; no = g(me.corner_normals, 'vector', 3); uv = g(me.uv_layers['uv'].data, 'uv', 2); u2 = g(me.uv_layers['lm'].data, 'uv', 2) if lm else np.zeros((nl, 2), np.float32); cl = g(me.color_attributes['col'].data, 'color', 4)[:, :3]
    t = g(me.loop_triangles, 'loops', 3, np.int32); mi = g(me.loop_triangles, 'material_index', 1, np.int32)[:, 0]; fl = lambda a: np.c_[a[:, 0], a[:, 2], -a[:, 1]]; A = np.c_[fl(co), fl(no), uv, u2, cl]; out = {}
    for i, n in enumerate(names):
        q = t[mi == i]
        if len(q): a = A[q.ravel()]; _, ix, inv = np.unique(np.round(a, 4), axis=0, return_index=True, return_inverse=True); out[n] = (a[ix], inv.reshape(-1).astype(np.uint16))
    return out
def write(path, parts, lm=True):  # parts {name: (array, idx)}
    H, blob = [], b''; pl = lambda a: zlib.compress(np.frombuffer(a.tobytes(), np.uint8).reshape(-1, a.dtype.itemsize * (a.shape[1] if a.ndim > 1 else 1)).T.tobytes(), 9)
    for n, (a, ix) in parts.items():
        lo, hi = a[:, :3].min(0), a[:, :3].max(0); mid = (lo + hi) / 2; sc = float(max((hi - lo).max() / 2, 1e-6) / 32000); ul, uh = a[:, 6:8].min(0), a[:, 6:8].max(0); us = float(max((uh - ul).max(), 1e-6)); N = len(a)
        # neighbours first keeps the index buffer cheap to squeeze
        _, first = np.unique(ix, return_index=True); order = np.argsort(first); re = np.empty(N, int); re[order] = np.arange(N); a = a[order]; ix = re[ix].astype(np.uint16)
        q = [np.c_[np.round((a[:, :3] - mid) / sc), np.zeros(N)].astype(np.int16), np.c_[np.round(a[:, 3:6] * 127), np.zeros(N)].astype(np.int8), np.round((a[:, 6:8] - ul) / us * 65535).astype(np.uint16), np.c_[np.round(np.clip(a[:, 10:13], 0, 1) ** (1 / 2.2) * 255), np.zeros(N)].astype(np.uint8), ix]
        if lm: q.append(np.round(np.clip(a[:, 8:10], 0, 1) * 65535).astype(np.uint16))
        off = []
        for z in q: z = pl(z); off += [len(blob), len(z)]; blob += z
        H.append(dict(n=n, nv=N, ni=len(ix), sc=sc, mid=[float(x) for x in mid], uv=[float(ul[0]), float(ul[1]), us], off=off)); print(n, N, len(ix) // 3)
    h = json.dumps(H, separators=(',', ':')).encode(); open(O + path, 'wb').write(struct.pack('<I', len(h)) + h + blob); print(path, len(blob))
def material(name, img=None, emit=0, rough=1):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); out = t.nodes.new('ShaderNodeOutputMaterial'); c = t.nodes.new('ShaderNodeVertexColor'); c.layer_name = 'col'; x = c.outputs[0]
    if img: i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(bpy.path.abspath(__import__('os').path.abspath(O + img))); u = t.nodes.new('ShaderNodeUVMap'); u.uv_map = 'uv'; t.links.new(u.outputs[0], i.inputs[0]); k = t.nodes.new('ShaderNodeMix'); k.data_type = 'RGBA'; k.blend_type = 'MULTIPLY'; k.inputs[0].default_value = 1; t.links.new(i.outputs[0], k.inputs[6]); t.links.new(x, k.inputs[7]); x = k.outputs[2]
    b = t.nodes.new('ShaderNodeEmission' if emit else 'ShaderNodeBsdfDiffuse'); t.links.new(x, b.inputs[0])
    if emit: b.inputs[1].default_value = emit
    t.links.new(b.outputs[0], out.inputs[0]); return m
def fresh(): bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; return s
