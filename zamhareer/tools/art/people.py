"""Players in parkas, gloves for the first-person view, reindeer. Shapes are distance fields turned into one skin; the game adds the bones.
python3 people.py <out.bin|-> [picture prefix]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *; from skimage import measure; reset(); parts = []
def cap(P, a, b, ra, rb=None):
    a, b = np.array(a, 'f'), np.array(b, 'f'); rb = ra if rb is None else rb; d = b - a; t = np.clip(((P - a) @ d) / max(d @ d, 1e-9), 0, 1); return np.linalg.norm(P - a - t[..., None] * d, axis=-1) - (ra + (rb - ra) * t), t
def ell(P, c, r): q = (P - np.array(c, 'f')) / np.array(r, 'f'); l = np.linalg.norm(q, axis=-1); return (l - 1) * min(r)
def rbox(P, c, h, r): q = np.abs(P - np.array(c, 'f')) - np.array(h, 'f') + r; return np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(q.max(-1), 0) - r
def sm(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def skin(p, groups, lo, hi, st, tris, smooth=1):
    """groups: [(surface, fn(P) -> distance)]; joined with the nearest one giving the surface"""
    n = [int((h - l) / st) + 1 for l, h in zip(lo, hi)]; ax = [np.linspace(l, l + st * (k - 1), k, dtype='f') for l, k in zip(lo, n)]; P = np.stack(np.meshgrid(*ax, indexing='ij'), -1); D = [f(P) for _, f in groups]; d = np.minimum.reduce(D); v, f, *_ = measure.marching_cubes(d, 0, spacing=(st,) * 3); v = v + np.array(lo)
    bm = bmesh.new(); vs = [bm.verts.new(q) for q in v]
    for t in f:
        try: bm.faces.new([vs[i] for i in t])
        except ValueError: pass
    for _ in range(smooth): bmesh.ops.smooth_vert(bm, verts=bm.verts, factor=.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    me = bpy.data.meshes.new('t'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(o); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, tris / max(1, len(me.polygons))); dg = bpy.context.evaluated_depsgraph_get(); m2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bm = bmesh.new(); bm.from_mesh(m2); bpy.data.objects.remove(o); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.faces.ensure_lookup_table(); C = np.array([f.calc_center_median() for f in bm.faces], 'f'); W = np.argmin(np.stack([g(C) for _, g in groups]), 0); idx = {f: groups[W[i]][0] for i, f in enumerate(bm.faces)}; p.add(bm, lambda f: idx[f]); return p
PK = M('cloth', 'ffffff', .88, 0, 1); PKD = M('cloth', 'b9b9b9', .9, 0, 1); PAN = M('cloth', '2b2f38', .92); BOOT = M('leather', '3a2c22', .7); SOLE = M('rubber', '17181a', .9); GLO = M('leather', '24262a', .65); CUF = M('knit', '4a4e56', .95); SCA = M('knit', 'e8dcc4', .95); FUR = M('snow', 'cbb99c', 1.); SKN = M('plain', 'c79a78', .7); LEN_ = M('plain', '20160c', .12, .3); STR = M('rubber', '2a2c30', .8); MET = M('steel', 'c9c6bd', .35, .9); BAG = M('cloth', '6a5a3e', .95); DARK = M('plain', '0d0e10', .9)
# ———————————————— a person, 1.78 m, arms a little out. x + is their left
quilt = lambda s, k, a=.0055: a * np.abs(np.sin(s * k)) ** .6
def torso(P):
    a = rbox(P * [1, 1, 1], (0, 1.20, 0), (.205, .27, .135), .12); b = rbox(P, (0, 1.0, .005), (.190, .175, .150), .085); d = sm(a, b, .08); sh = [cap(P, (0, 1.42, 0), (s * .17, 1.40, 0), .088)[0] for s in (1, -1)]; d = sm(sm(d, sh[0], .06), sh[1], .06); return d - quilt(P[..., 1], 46)
def sleeve(s):
    A, B, C = (s * .195, 1.395, 0), (s * .355, 1.17, -.015), (s * .47, .955, .03)
    def f(P): u, t = cap(P, A, B, .076, .067); v, t2 = cap(P, B, C, .066, .054); return sm(u - quilt(t, 9.4), v - quilt(t2, 9.4), .03)
    return f
def glove(s):
    def f(P): a = cap(P, (s * .487, .925, .035), (s * .513, .872, .045), .036, .039)[0]; b = cap(P, (s * .517, .865, .045), (s * .532, .815, .060), .034, .024)[0]; c = cap(P, (s * .492, .895, .065), (s * .498, .855, .098), .017, .014)[0]; return sm(sm(a, b, .02), c, .012)
    return f
cuff = lambda s: lambda P: cap(P, (s * .463, .968, .028), (s * .482, .932, .034), .045, .043)[0]
def legs(P):
    o = None
    for s in (1, -1): a = cap(P, (s * .095, .93, 0), (s * .105, .50, .012), .105, .078)[0]; b = cap(P, (s * .105, .50, .012), (s * .108, .22, -.01), .077, .066)[0]; d = sm(a, b, .03) - .004 * np.sin(P[..., 1] * 60 + np.sin(P[..., 0] * 40)) * (P[..., 1] < .6); o = d if o is None else np.minimum(o, d)
    return sm(o, ell(P, (0, .92, 0), (.18, .13, .135)), .05)
def boots(P):
    o = None
    for s in (1, -1): a = cap(P, (s * .108, .30, -.012), (s * .108, .11, -.012), .077, .064)[0]; b = cap(P, (s * .108, .07, -.02), (s * .116, .058, .135), .060, .050)[0]; d = np.maximum(sm(a, b, .045), .035 - P[..., 1]); o = d if o is None else np.minimum(o, d)
    return o
def soles(P):
    o = None
    for s in (1, -1): q = P * [1, 0, 1]; d = np.maximum(cap(q, (s * .108, 0, -.025), (s * .117, 0, .14), .062, .054)[0], np.abs(P[..., 1] - .02) - .02); o = d if o is None else np.minimum(o, d)
    return o
def hood(P):
    o = ell(P, (0, 1.625, -.015), (.137, .160, .150)); c = cap(P, (0, 1.47, -.05), (0, 1.53, -.05), .125, .12)[0]; o = sm(o, c, .05); cut = ell(P, (0, 1.612, .115), (.090, .112, .105)); return np.maximum(o, -cut)
face = lambda P: ell(P, (0, 1.61, .012), (.090, .118, .098))
def scarf(P): r = np.hypot(P[..., 0], (P[..., 2] - .015) * 1.05); a = np.hypot(r - .105, (P[..., 1] - 1.505 - .02 * np.sin(np.arctan2(P[..., 0], P[..., 2]) * 2)) * .85) - .045; b = cap(P, (.06, 1.47, .135), (.085, 1.22, .165), .040, .046)[0]; b = np.maximum(b, np.abs(P[..., 2] - .157 - (1.3 - P[..., 1]) * .05) - .018); m = ell(P, (0, 1.545, .085), (.078, .055, .052)); return np.minimum(sm(a, m, .03), b) - .003 * np.sin(P[..., 1] * 260)
p = Part('man'); parts.append(p); skin(p, [(PK, torso), (PK, sleeve(1)), (PK, sleeve(-1)), (PKD, hood), (PAN, legs), (BOOT, boots), (SOLE, soles), (GLO, glove(1)), (GLO, glove(-1)), (CUF, cuff(1)), (CUF, cuff(-1)), (SCA, scarf), (SKN, face)], (-.62, -.01, -.24), (.62, 1.82, .26), .0082, 15500, 1)
rim = [(.100 * math.sin(a), 1.617 + .123 * math.cos(a), .098 + .020 * math.cos(a * 1) - .01) for a in np.linspace(0, 2 * math.pi, 27)[:-1]]; R_ = np.random.default_rng(3)
p.tube(rim, [.024 + .006 * R_.uniform(-1, 1) for _ in rim], FUR, 7, closed=True); p.tube([(x * 1.06, (y - 1.617) * 1.05 + 1.617, z - .014) for x, y, z in rim], [.022 + .006 * R_.uniform(-1, 1) for _ in rim], FUR, 7, closed=True)
p.panel(rrect(-.073, -.034, .073, .036, .030), [], lambda x, y: (x, 1.640 + y - .010 * (abs(x) < .016) * (y < 0), .128 - 3.2 * x * x - .6 * y * y), LEN_, th=.012, cut=.02, bev=.004, inward=lambda f: V(0, 0, -1)); g0 = rrect(-.080, -.040, .080, .042, .034); p.tube([(x, 1.640 + y, .121 - 3.2 * x * x) for x, y in g0], .0075, STR, 6, closed=True); [p.tube([(s * .078, 1.64, .102), (s * .096, 1.643, .06), (s * .104, 1.645, .01)], .012, STR, 6) for s in (1, -1)]
p.tube([(0, 1.43, .137), (0, 1.3, .147), (0, 1.1, .150), (0, .90, .150)], .0065, MET, 6); [p.box((s * .105, 1.02, .146), (.125, .12, .022), PKD, .010, rot(1, s * 12)) for s in (1, -1)]; [p.box((s * .105, 1.075, .156), (.128, .035, .016), PKD, .006, rot(1, s * 12)) for s in (1, -1)]
p.box((0, 1.235, -.225), (.29, .38, .15), BAG, .045, seg=3); p.box((0, 1.42, -.215), (.30, .07, .17), BAG, .03, seg=3); p.box((0, 1.13, -.305), (.20, .16, .05), BAG, .02, seg=3); p.cyl((-.17, 1.475, -.215), (.17, 1.475, -.215), .050, M('cloth', '8c2f2a', .95), 14, bev=.012); [p.tube([(s * .13, 1.44, -.15), (s * .145, 1.478, -.02), (s * .140, 1.40, .115), (s * .150, 1.20, .140), (s * .175, 1.05, .05), (s * .13, 1.06, -.15)], .013, STR, 6, smooth=2) for s in (1, -1)]
# ———————————————— gloves. right hand: the palm is on the -x side, the arm goes back (-z)
def hand(n, fing, thumb, palm, wrist, elbow):
    p = Part(n); parts.append(p)
    def g(P):
        d = rbox(P, palm[0], palm[1], .016)
        for f in fing:
            e = None
            for (a, b), r in zip(zip(f, f[1:]), (.0118, .0112, .0106, .0100, .0096)): q = cap(P, a, b, r, r * .96)[0]; e = q if e is None else sm(e, q, .004)
            d = sm(d, e, .007)
        e = None
        for (a, b), r in zip(zip(thumb, thumb[1:]), (.0165, .0135, .0120)): q = cap(P, a, b, r, r * .92)[0]; e = q if e is None else sm(e, q, .006)
        d = sm(d, e, .014); return sm(d, cap(P, palm[0], wrist, .030, .031)[0], .02)
    W, E = np.array(wrist), np.array(elbow); c = W + (E - W) * .10
    def kn(P): q, t = cap(P, W, c, .037, .038); return q - .0016 * np.sin(t * 40)
    def sl(P): q, t = cap(P, W + (E - W) * .16, E, .050, .060); return np.maximum(q, -((P - W) @ ((E - W) / np.linalg.norm(E - W)) - .035)) - quilt(t, 9.4, .006)
    lo, hi = np.minimum(np.array([-.12, -.11, -.12]), E - .07), np.array([.07, .12, .17]); skin(p, [(GLO, g), (CUF, kn), (PK, sl)], lo, hi, .0026, 5200, 1)
ys = [.033, .011, -.011, -.032]; ln = [.96, 1.05, 1., .86]
hand('grip', [[(-.040, y, .022), (-.024 * l, y, .046 * l), (.010, y * .97, .050 * l), (.034 * l, y * .95, .026), (.031, y * .94, .002)] for y, l in zip(ys, ln)], [(-.042, .026, -.030), (-.020, .047, -.040), (.012, .046, -.036), (.032, .038, -.018)], ((-.047, 0, -.012), (.017, .044, .042)), (-.052, -.004, -.066), (-.085, -.06, -.36))
hand('palm', [[(-.014, y, .040), (-.015, y * 1.1, .072 * l), (-.010, y * 1.14, .098 * l), (-.001, y * 1.14, .120 * l)] for y, l in zip(ys, ln)], [(-.018, .030, -.020), (-.016, .060, .004), (-.008, .076, .030), (.0, .082, .048)], ((-.018, 0, .002), (.0165, .044, .044)), (-.024, -.004, -.056), (-.060, -.06, -.35))
# ———————————————— reindeer, 1.2 m at the shoulder, looks along +z
F1 = M('leather', '7a6450', .95); F2 = M('leather', 'cfc3b0', .95); F3 = M('leather', '4a3a2e', .95); AN = M('wood', '9a7f5e', .8); NOSE = M('plain', '17120f', .5)
def dbody(P): a = ell(P, (0, 1.02, -.05), (.215, .245, .60)); b = ell(P, (0, 1.06, .34), (.190, .25, .27)); c = ell(P, (0, 1.05, -.46), (.195, .22, .26)); return sm(sm(a, b, .1), c, .1)
def dneck(P): a = cap(P, (0, 1.10, .46), (0, 1.42, .78), .150, .095)[0]; b = cap(P, (0, .98, .56), (0, 1.27, .80), .105, .070)[0]; return sm(a, b, .05) - .006 * np.sin(P[..., 1] * 70 + P[..., 0] * 50)
def dhead(P): a = ell(P, (0, 1.50, .87), (.085, .100, .135)); b = cap(P, (0, 1.475, .93), (0, 1.405, 1.13), .066, .046)[0]; e = np.minimum(*[cap(P, (s * .07, 1.55, .80), (s * .155, 1.585, .76), .026, .016)[0] for s in (1, -1)]); return np.minimum(sm(a, b, .05), e)
def dlegs(up):
    def f(P):
        o = None
        for s in (1, -1):
            for z, k in ((.36, 0), (-.50, 1)):
                if up: d = cap(P, (s * .115, .98, z), (s * .120, .60, z + (-.02 if not k else .035)), .110 if k else .088, .050)[0]
                else: a = cap(P, (s * .120, .60, z + (-.02 if not k else .035)), (s * .120, .32, z + (0 if not k else -.05)), .046, .031)[0]; b = cap(P, (s * .120, .32, z + (0 if not k else -.05)), (s * .120, .085, z + (.01 if not k else -.03)), .031, .030)[0]; d = sm(a, b, .015)
                o = d if o is None else np.minimum(o, d)
        return o
    return f
def dhoof(P): return np.minimum.reduce([np.maximum(cap(P, (s * .12, .09, z), (s * .12, .02, z + .03), .036, .046)[0], -P[..., 1]) for s in (1, -1) for z in (.37, -.53)])
p = Part('deer'); parts.append(p); skin(p, [(F1, dbody), (F2, dneck), (F1, dhead), (F1, dlegs(1)), (F3, dlegs(0)), (NOSE, dhoof), (F2, lambda P: cap(P, (0, 1.13, -.70), (0, 1.03, -.79), .045, .030)[0])], (-.27, 0, -.86), (.27, 1.68, 1.22), .0125, 7000, 1); p.box((0, 1.405, 1.165), (.055, .04, .03), NOSE, .012, seg=3); [p.cyl((s * .070, 1.525, .925), (s * .078, 1.525, .93), .014, NOSE, 10) for s in (1, -1)]
for s in (1, -1):
    main = [(s * .045, 1.58, .83), (s * .10, 1.72, .76), (s * .22, 1.90, .66), (s * .30, 2.08, .70), (s * .28, 2.24, .84)]; p.tube(main, [.022, .020, .018, .016, .014, .014, .010, .010, .006, .006][:8] if False else .017, AN, 7, smooth=2)
    for a, b in (((s * .075, 1.66, .79), (s * .07, 1.70, 1.00)), ((s * .07, 1.70, 1.00), (s * .05, 1.80, 1.08)), ((s * .16, 1.82, .70), (s * .24, 1.90, .88)), ((s * .29, 2.05, .68), (s * .33, 2.18, .58)), ((s * .29, 2.20, .80), (s * .36, 2.32, .78)), ((s * .28, 2.24, .84), (s * .26, 2.36, .92))): p.cyl(a, b, .014, AN, 6, r2=.006, bev=0)
objs = [build(p, 60) for p in parts]
if len(sys.argv) > 2:
    for n, c, t, l in (('man', (1.5, 1.6, 2.6), (0, .92, 0), 50), ('man', (-.9, 1.7, -2.4), (0, 1.1, 0), 50), ('man', (.25, 1.7, .9), (0, 1.55, 0), 50), ('grip', (.30, .22, .34), (-.02, -.01, -.06), 50), ('palm', (.34, .22, .30), (-.02, -.01, -.02), 50), ('deer', (2.6, 1.7, 2.8), (0, 1.1, .1), 45)):
        for q in objs: q.hide_render = q.name != n
        look([q for q in objs if q.name == n], f'{sys.argv[2]}{n}{"abc"[sum(1 for _ in [0]) - 1] if False else str(abs(hash((n, c))) % 999)}.jpg', c, t, (420, 460), l, 12, paint='c8452e'); bpy.data.objects['floor'].location[2] = -1 if n in ('grip', 'palm') else 0
if sys.argv[1] != '-':
    if 'floor' in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects['floor'])
    for o in objs: o.hide_render = True
    for o in objs: o.hide_render = False; shade([o], .25 if max(o.dimensions) > 1 else .05, 24); o.hide_render = True
    pack(objs, sys.argv[1])
