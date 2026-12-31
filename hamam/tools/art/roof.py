"""The rooftop: shapes, colours, what is solid, and soft baked shade. Runs with the python that has bpy.
python3 roof.py <assets> <src> [--fast]    1 unit = the height of a pigeon. three.js axes (y up)."""
import sys, json, struct, math, os, bpy, bmesh, numpy as np
from mathutils import Matrix, Vector
OUT, SRC = sys.argv[1:3]; FAST = '--fast' in sys.argv; bpy.ops.wm.read_factory_settings(use_empty=True); SC = bpy.context.scene
hx = lambda h: tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)); MATS = ['floor', 'brick', 'plaster', 'paint', 'gloss']; SCALE = dict(floor=12, brick=4, plaster=8, paint=6, gloss=6)
bm = {m: bmesh.new() for m in MATS}
for b in bm.values(): b.loops.layers.uv.new('UVMap'); b.loops.layers.float_color.new('Col')
SOL = []; WIRES = []; SPOTS = []; R = np.random.default_rng(4)
def add(mat, make, M=Matrix(), col='ffffff', bevel=0, seg=1, uv=None, smooth=False):
    t = bmesh.new(); make(t)
    if bevel: bmesh.ops.bevel(t, geom=[e for e in t.edges if e.is_manifold and e.calc_face_angle(0) > .5], offset=bevel, segments=seg, affect='EDGES', profile=.5)
    t.transform(M); t.normal_update(); b = bm[mat]; ul, cl = b.loops.layers.uv.active, b.loops.layers.float_color.active; k = SCALE[mat]; c = hx(col) + (1,); vm = {v: b.verts.new(v.co) for v in t.verts}
    for f in t.faces:
        try: g = b.faces.new([vm[v] for v in f.verts])
        except ValueError: continue
        g.smooth = smooth; n = f.normal; a = max(range(3), key=lambda i: abs(n[i]))
        for l, v in zip(g.loops, f.verts): p = v.co; q = (p.z, p.y) if a == 0 else (p.x, p.z) if a == 1 else (p.x, p.y); l[ul].uv = uv(p) if uv else (q[0] / k, q[1] / k); l[cl] = c
    t.free()
T = Matrix.Translation; RX = lambda d: Matrix.Rotation(math.radians(d), 4, 'X'); RY = lambda d: Matrix.Rotation(math.radians(d), 4, 'Y'); RZ = lambda d: Matrix.Rotation(math.radians(d), 4, 'Z')
def cube(w, h, d): return lambda t: (bmesh.ops.create_cube(t, size=1), [setattr(v, 'co', Vector((v.co.x * w, v.co.y * h, v.co.z * d))) for v in t.verts])
def box(mat, c, s, col='ffffff', bevel=.05, solid=False, M=None, seg=1):  # c: centre x, bottom y, centre z
    add(mat, cube(*s), (M or Matrix()) if M else T((c[0], c[1] + s[1] / 2, c[2])), col, bevel, seg)
    if solid: SOL.append(['b', c[0] - s[0] / 2, c[1], c[2] - s[2] / 2, c[0] + s[0] / 2, c[1] + s[1], c[2] + s[2] / 2])
def cyl(mat, c, r, h, col='ffffff', n=20, r2=None, solid=False, M=None, bevel=.04, caps=True, smooth=True):
    def f(t): bmesh.ops.create_cone(t, cap_ends=caps, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h); t.transform(RX(-90))
    add(mat, f, M if M else T((c[0], c[1] + h / 2, c[2])), col, bevel, smooth=False)
    if solid: SOL.append(['c', c[0], c[1], c[2], max(r, r2 or 0) if solid is True else solid, c[1] + h])
def lathe(mat, c, prof, col, n=24, M=None):
    def f(t):
        rings = [[t.verts.new((r * math.cos(2 * math.pi * i / n), y, r * math.sin(2 * math.pi * i / n))) for i in range(n)] for r, y in prof]
        for a, b in zip(rings, rings[1:]):
            for i in range(n): t.faces.new([a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]])
    add(mat, f, (M or T(c)), col, 0, smooth=True, uv=(lambda p: (math.atan2(p.z - c[2], p.x - c[0]) / math.tau * 3, p.y / 6)) if not M else None)
def rod(mat, a, b, r, col, n=8):
    a, b = Vector(a), Vector(b); d = b - a; q = Vector((0, 1, 0)).rotation_difference(d).to_matrix().to_4x4()
    def f(t): bmesh.ops.create_cone(t, cap_ends=True, segments=n, radius1=r, radius2=r, depth=d.length); t.transform(RX(-90))
    add(mat, f, T((a + b) / 2) @ q, col, 0, smooth=True)
def tube(mat, pts, r, col, n=8):
    for a, b in zip(pts, pts[1:]): rod(mat, a, b, r, col, n)
X, Z = 42, 30
# floor, parapet of brick with a pale coping, outer skirt
def plane(t):
    nx, nz = 42, 30; v = [[t.verts.new((-X + 2 * X * i / nx, 0, -Z + 2 * Z * j / nz)) for j in range(nz + 1)] for i in range(nx + 1)]
    for i in range(nx):
        for j in range(nz): t.faces.new([v[i][j], v[i][j + 1], v[i + 1][j + 1], v[i + 1][j]])
add('floor', plane)
PH = 2.5; TH = 1.1
for c, s in (((0, 0, -Z - TH / 2), (2 * X + 2 * TH, PH, TH)), ((0, 0, Z + TH / 2), (2 * X + 2 * TH, PH, TH)), ((-X - TH / 2, 0, 0), (TH, PH, 2 * Z)), ((X + TH / 2, 0, 0), (TH, PH, 2 * Z))):
    box('brick', c, s, 'ffffff', 0, True); long = s[0] > s[2]; L = s[0] if long else s[2]; k = int(round(L / 7)); 
    for i in range(k):
        o = -L / 2 + L / k * (i + .5); l = L / k - .06; w = TH + .5
        box('plaster', (c[0] + (o if long else 0), PH, c[2] + (0 if long else o)), (l if long else w, .34, w if long else l), 'e9e4da', .07)
    # felt turned up the wall
    n = Vector((0, 0, 1 if c[2] < 0 else -1)) if long else Vector((1 if c[0] < 0 else -1, 0, 0)); q = Vector((c[0], 0, c[2])) + n * (TH / 2 + .07)
    box('floor', (q.x, 0, q.z), (L - (0 if not long else 2 * TH) if long else .14, .62, .14 if long else L), 'c9c9cc', .04)
SOL[:] = [[*b[:5], b[5] + .34, b[6]] if b[0] == 'b' else b for b in SOL]
# corner piers
for sx in (-1, 1):
    for sz in (-1, 1): box('brick', (sx * (X + .4), 0, sz * (Z + .4)), (2.6, 4.2, 2.6), 'ffffff', 0, True); box('plaster', (sx * (X + .4), 4.2, sz * (Z + .4)), (3.1, .4, 3.1), 'e9e4da', .08, True)
# stair house
hx0, hz0 = -29, -17; box('plaster', (hx0, 0, hz0), (15, 9, 13), 'f1e8d6', .10, True); box('plaster', (hx0, 9, hz0), (16.4, .7, 14.4), 'd8cfbf', .10, True); box('floor', (hx0, 9.7, hz0), (15.6, .06, 13.6), 'b0b0b2', 0)
dx = hx0 + 7.5; box('paint', (dx + .06, 0, hz0 + 1.5), (.24, 6.9, 3.7), '4d5a55', .04); box('paint', (dx + .16, .15, hz0 + 1.5), (.24, 6.5, 3.2), '3f6f66', .05)
for y in (1.0, 3.7): box('paint', (dx + .28, y, hz0 + 1.5), (.10, 2.2, 2.3), '4a7d73', .08)
rod('gloss', (dx + .48, 3.3, hz0 + 2.7), (dx + .48, 3.75, hz0 + 2.7), .07, 'c8a24a'); box('plaster', (dx + .9, 0, hz0 + 1.5), (1.8, .28, 4.6), 'c4bcae', .06, True)
box('plaster', (dx + 1.0, 7.5, hz0 + 1.5), (2.2, .3, 5.2), 'cfc6b5', .06, True)
for zz in (hz0 - 3.4,): box('paint', (dx + .04, 4.4, zz), (.2, 2.6, 2.6), 'e8e4da', .04); box('gloss', (dx + .10, 4.65, zz), (.16, 2.1, 2.1), '35505f', 0); [rod('paint', (dx + .3, 4.5, zz + o), (dx + .3, 6.9, zz + o), .05, '3a3d40') for o in (-.8, -.27, .27, .8)]
box('paint', (hx0 - 1, 4.6, hz0 + 6.52), (3.4, 2.4, .2), 'e8e4da', .04); box('gloss', (hx0 - 1, 4.85, hz0 + 6.60), (2.9, 1.9, .14), '35505f', 0)
box('paint', (hx0 + 4.4, 3.4, hz0 + 7.0), (2.6, 1.9, 1.3), 'dcdad4', .08, True)  # window unit on the wall
for i in range(6): box('paint', (hx0 + 4.4, 3.65 + i * .26, hz0 + 7.68), (2.2, .10, .10), 'a9a8a4', 0)
# ladder up the side
for o in (-.75, .75): rod('paint', (hx0 + 4 + o, 0, hz0 + 7.0), (hx0 + 4 + o, 0.01, hz0 + 7.0), .01, '8a8a86')
# two white water tanks on a block stand, one on the stair house
def tank(x, y, z, r=2.3, h=4.4, col='f2f1ec'):
    prof = [(0, 0), (r * .98, 0), (r, .12)]; k = 4
    for i in range(k): a = .4 + (h - .8) * i / k; b = .4 + (h - .8) * (i + 1) / k; prof += [(r, a), (r, b - .22), (r * .955, b - .15), (r * .955, b - .05), (r, b)]
    prof += [(r, h), (r * .93, h + .25), (r * .45, h + .62), (r * .34, h + .64), (r * .34, h + .86), (r * .30, h + .92), (0, h + .94)]; lathe('gloss', (x, y, z), prof, col, 28); SOL.append(['c', x, y, z, r, y + h + .5])
for zz in (13.2, 18.6):
    for ox in (-1.4, 0, 1.4): box('plaster', (33.2 + ox, 0, zz), (.9, 1.1, 4.2), 'b9b4aa', .05)
    SOL.append(['b', 31.3, 0, zz - 2.1, 35.1, 1.1, zz + 2.1]); box('paint', (33.2, 1.1, zz), (4.6, .16, 4.8), '9c9a94', .03); tank(33.2, 1.26, zz)
tube('paint', [(30.9, 2.0, 13.2), (30.0, 2.0, 13.2), (30.0, .35, 13.2), (30.0, .35, 26), (38, .35, 26), (38, .35, 29.9)], .13, 'cfcdc6'); tube('paint', [(30.9, 2.0, 18.6), (30.0, 2.0, 18.6)], .13, 'cfcdc6')
tank(hx0 - 3.6, 9.76, hz0 - 2, 2.0, 3.6, 'e9e4d6'); tube('paint', [(hx0 - 1.6, 10.3, hz0 - 2), (hx0 + 7.9, 10.3, hz0 - 2), (hx0 + 7.9, .4, hz0 - 2), (hx0 + 12, .4, hz0 - 2), (hx0 + 12, .4, -29.9)], .12, 'cfcdc6')
# cooling units
def unit(x, z, w, h, d, fan=1, col='c9cbc8'):
    y = .35; [box('paint', (x + a * w * .36, 0, z), (.5, .36, d * .94), '5a5c5e', .03) for a in (-1, 1)]; box('paint', (x, y, z), (w, h, d), col, .07); SOL.append(['b', x - w / 2, 0, z - d / 2, x + w / 2, y + h, z + d / 2]); n = int((h - .5) / .26)
    for s in (-1, 1):
        box('paint', (x, y + .2, z + s * (d / 2 - .02)), (w - .4, h - .4, .06), '3c4042', 0)
        for i in range(n): add('paint', cube(w - .5, .05, .24), T((x, y + .38 + i * .26, z + s * (d / 2 + .04))) @ RX(s * 38), 'b9bbb8')
    for i in range(fan):
        fx = x + (i - (fan - 1) / 2) * w / fan; r = min(w / fan, d) * .40; lathe('paint', (fx, y + h, z), [(r * 1.08, 0), (r * 1.08, .26), (r * .96, .26), (r * .96, .02)], 'aeb0ad', 24); cyl('paint', (fx, y + h + .01, z), r * .97, .02, '26292b', 20, bevel=0)
        for k in range(4): add('paint', cube(r * .9, .03, r * .42), T((fx, y + h + .10, z)) @ RY(k * 90 + 20 + i * 30) @ T((r * .5, 0, 0)) @ RX(24), '6d7173')
        for k in range(1, 4): lathe('paint', (fx, y + h + .27, z), [(r * k / 3.6, 0), (r * k / 3.6 + .04, .03), (r * k / 3.6 + .08, 0)], 'd6d8d5', 20)
        for k in range(2): add('paint', cube(r * 2.1, .05, .07), T((fx, y + h + .28, z)) @ RY(k * 90 + 45), 'd6d8d5')
unit(1.5, -5.5, 8.4, 3.9, 4.6, 2); unit(-9.5, -24.5, 4.2, 3.1, 2.3); unit(-3.4, -24.5, 4.2, 3.1, 2.3); unit(2.7, -24.5, 4.2, 3.1, 2.3, 1, 'c2bfb4'); unit(-37, 9, 2.4, 3.1, 4.4)
tube('paint', [(-9.5, .5, -25.9), (-9.5, .22, -27.6), (2.7, .22, -27.6), (2.7, .5, -25.9)], .10, '2e3032'); tube('paint', [(-3.4, .5, -25.9), (-3.4, .22, -27.6)], .10, '2e3032')
# duct from the big unit
box('paint', (9.4, .9, -5.5), (7.6, 1.7, 1.9), 'b4b8ba', .05, True); [box('paint', (6.6 + i * 1.9, .82, -5.5), (.14, 1.86, 2.06), 'cfd3d4', 0) for i in range(4)]; box('paint', (12.4, 0, -5.5), (1.9, .95, 1.9), 'b4b8ba', .05); SOL[-1][2] = 0
# louvred box vents and mushroom vents
def vent(x, z, w=2.0, h=2.9):
    box('paint', (x, 0, z), (w, h, w), '8f928c', .05); SOL.append(['b', x - w / 2 - .1, 0, z - w / 2 - .1, x + w / 2 + .1, h + .3, z + w / 2 + .1]); box('paint', (x, h, z), (w + .5, .28, w + .5), 'a9aca5', .06)
    for i in range(7):
        for s in (-1, 1): add('paint', cube(w - .25, .05, .26), T((x, .45 + i * .34, z + s * (w / 2 + .05))) @ RX(s * 38), 'b6b9b1'); add('paint', cube(.26, .05, w - .25), T((x + s * (w / 2 + .05), .45 + i * .34, z)) @ RZ(-s * 38), 'b6b9b1')
for p in ((-20, 3), (15, 5), (24, -1), (-7, -14)): vent(*p)
def shroom(x, z, h=1.7): cyl('paint', (x, 0, z), .42, h, '9b9d98', 14, bevel=0); lathe('paint', (x, h, z), [(.42, -.1), (.95, .0), (1.0, .22), (.72, .52), (.30, .66), (0, .68)], 'b7b9b3', 18); SOL.append(['c', x, 0, z, .7, h + .6])
for p in ((-33, 21, 1.5), (9, -14, 2.0), (36, -23, 1.6), (19, 15, 1.7), (-14, 25, 1.4)): shroom(*p)
def stack(x, z): cyl('paint', (x, 0, z), .2, 2.6, '4d4f50', 10, bevel=0); cyl('paint', (x, 0, z), .55, .18, '3a3b3d', 14); cyl('paint', (x, 2.6, z), .3, .2, '4d4f50', 10, bevel=0); SOL.append(['c', x, 0, z, .24, 2.8])
for p in ((-15.5, -7), (26.5, 7), (12.5, 23), (-3, 6)): stack(*p)
# brick chimney
box('brick', (38, 0, 4), (3.4, 6.2, 3.4), 'ffffff', 0, True); box('plaster', (38, 6.2, 4), (4.1, .45, 4.1), 'd8cfbf', .08, True); [cyl('brick', (38 + o, 6.65, 4), .5, 1.1, 'd98a6a', 12, .42) for o in (-.85, .85)]
# pigeon tower: clay, rows of nest holes and perches, a cap
tx, tz = 24, -20; prof = [(4.6, 0), (4.6, .9), (4.3, 1.0), (4.1, 4), (3.75, 8.2), (4.15, 8.35), (4.15, 8.75), (3.7, 8.9), (3.45, 11.2), (3.9, 11.4), (3.9, 11.8), (2.2, 13.0), (.9, 14.2), (.7, 14.4), (.7, 15.2), (.35, 15.6), (0, 15.8)]; lathe('plaster', (tx, 0, tz), prof, 'd9b98e', 28)
SOL += [['c', tx, 0, tz, 4.6, .95], ['c', tx, .95, tz, 4.15, 8.8], ['c', tx, 8.8, tz, 3.8, 11.8], ['c', tx, 11.8, tz, 2.2, 13.0], ['c', tx, 13.0, tz, .8, 15.6]]
for row, (y, r) in enumerate(((2.9, 4.13), (4.7, 4.03), (6.5, 3.9), (10.0, 3.6))):
    for i in range(14):
        a = math.tau * (i + (row % 2) * .5) / 14; M = T((tx, y, tz)) @ RY(-math.degrees(a)) @ T((r - .06, 0, 0)); add('paint', cube(.22, .82, .72), M, '2a1d14'); add('plaster', cube(.3, .14, .95), M @ T((.08, .48, 0)), 'e6caa0', .03); add('paint', lambda t: (bmesh.ops.create_cone(t, cap_ends=True, segments=6, radius1=.065, radius2=.065, depth=.9), t.transform(RY(90))), M @ T((.42, -.55, 0)), '6b4a2c')
# wooden crates, pallets, bricks, buckets
def crate(x, z, s, y=0, rot=0, col='b98a55', solid=True):
    M = T((x, y, z)) @ RY(rot); add('paint', cube(s * .94, s * .94, s * .94), M @ T((0, s / 2, 0)), '7d5a36')
    for f in range(4):
        for i in range(4): add('paint', cube(s, s * .21, .07), M @ RY(f * 90) @ T((0, s * (.125 + i * .25), s * .48)), col, .015)
        for o in (-1, 1): add('paint', cube(s * .14, s, .07), M @ RY(f * 90) @ T((o * s * .43, s / 2, s * .51)), 'a67846', .015)
    for i in range(4): add('paint', cube(s, .07, s * .23), M @ T((0, s, s * (-.375 + i * .25))), col, .015)
    if solid: h = s / 2 * (abs(math.cos(math.radians(rot))) + abs(math.sin(math.radians(rot)))) * .96; SOL.append(['b', x - h, y, z - h, x + h, y + s + .04, z + h])
crate(-13, 9.5, 2.6); crate(-10.2, 10.2, 2.0, 0, 8); crate(-12.8, 9.4, 1.7, 2.64, 14); crate(13, -19, 2.4, 0, 0); crate(-38.6, -4, 2.6); crate(-38.4, -1.2, 2.0, 0, 6); crate(30, -6.5, 2.2, 0, 10)
for lay in range(5):
    for i in range(6):
        for j in range(3):
            if lay == 4 and (i > 3 or j > 1): continue
            box('brick', (-4 + i * .78 + (lay % 2) * .1, lay * .46, 21 + j * 1.5), (.7, .42, 1.4), ['ffffff', 'e8d2c6', 'd9b9aa'][(i + j + lay) % 3], .03)
SOL.append(['b', -4.4, 0, 20.3, .4, 1.86, 24.7]); [box('brick', (a, 0, b), (.7, .42, 1.4), 'e8d2c6', .03, M=T((a, .21, b)) @ RY(r)) for a, b, r in ((1.6, 21.4, 30), (2.3, 23.5, 75), (-5.6, 23.8, 10))]
for x, z, c in ((5.2, 13.2, 'd9d4c8'), (6.4, 14.0, '2f7f8e'), (-24, 26, 'd9d4c8')): lathe('gloss', (x, 0, z), [(0, 0), (.42, 0), (.55, 1.05), (.60, 1.05), (.60, 1.15), (.50, 1.15), (.46, .8), (0, .8)], c, 16); SOL.append(['c', x, 0, z, .56, 1.12])
# clothes lines between two T poles, cloth well above the floor
for x in (-28, -11): rod('paint', (x, 0, 17), (x, 7.4, 17), .14, '8d918f'); box('paint', (x, 7.1, 17), (.2, .2, 4.2), '8d918f', .02); cyl('plaster', (x, 0, 17), .5, .3, 'b0aaa0', 12); SOL.append(['c', x, 0, 17, .22, 7.2])
def cloth(x, z, w, h, col, col2=None, seed=0):
    def f(t):
        nx, ny = 14, 8; g = np.random.default_rng(seed).random(4) * 6
        v = [[t.verts.new((x - w / 2 + w * i / nx, 6.95 - .22 * math.sin(math.pi * i / nx) * .3 - h * j / ny, z + (.10 + .26 * j / ny) * math.sin(i * .9 + g[0]) * (j / ny) + .30 * (j / ny) ** 2 * math.sin(g[1]))) for j in range(ny + 1)] for i in range(nx + 1)]
        for i in range(nx):
            for j in range(ny): t.faces.new([v[i][j], v[i][j + 1], v[i + 1][j + 1], v[i + 1][j]])
    add('paint', f, Matrix(), col, smooth=True)
for z, L in ((15.2, [(-26, 3.6, 4.6, 'f4f3ef'), (-21.6, 3.4, 4.7, 'f4f3ef'), (-17.6, 2.6, 2.6, 'b8363a'), (-14.2, 2.6, 3.4, '3e6f94')]), (18.8, [(-25, 4.6, 3.6, 'd8b45a'), (-19.4, 3.0, 4.4, 'e9e6dd'), (-15, 3.4, 2.8, '6d8f6a')])):
    WIRES.append([[-28, 7.2, z], [-11, 7.2, z], .25])
    for i, (x, w, h, c) in enumerate(L): cloth(x, z, w, h, c, seed=i + int(z)); [box('paint', (x + o * w * .42, 6.8, z), (.12, .42, .2), 'c79a5c', 0) for o in (-1, 1)]
# dishes
def dish(x, z, rot, s=1.0, y=0):
    rod('paint', (x, y, z), (x, y + 2.3 * s, z), .11, '8b8e90'); cyl('plaster', (x, y, z), .8, .35, 'a9a49a', 12); M = T((x, y + 2.7 * s, z)) @ RY(rot) @ RX(-52) @ Matrix.Scale(s, 4); 
    prof = [(0, 0), (.6, .06), (1.2, .25), (1.7, .52), (1.74, .56), (1.70, .60), (1.18, .33), (.6, .14), (0, .08)]; n = 24
    def f(t):
        rr = [[t.verts.new((r * math.cos(math.tau * i / n), h, r * math.sin(math.tau * i / n))) for i in range(n)] for r, h in prof[1:-1]]
        for a, b in zip(rr, rr[1:]): [t.faces.new([a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]]) for i in range(n)]
        t.faces.new(rr[0]); t.faces.new(rr[-1][::-1])
    add('gloss', f, M, 'dfe0dc', smooth=True); q = M @ Vector((0, 1.75, 0)); [rod('paint', M @ Vector((1.6 * math.cos(a), .55, 1.6 * math.sin(a))), q, .035, '8b8e90', 6) for a in (0, 2.1, 4.2)]; add('gloss', cube(.3, .4, .3), T(q), 'e9e6df', .05); SOL.append(['b', x - 1.1 * s, y, z - 1.1 * s, x + 1.1 * s, y + 3.6 * s, z + 1.1 * s])
dish(-8, 26.5, 35); dish(8, 27, 20, .85); dish(36.5, -10, -30, 1.1); dish(hx0 + 4, hz0 + 3, 50, .9, 9.76)
# low skylight
box('plaster', (15, 0, -13), (7.6, 1.2, 4.8), 'cfc6b5', .07, True); box('gloss', (15, 1.2, -13), (7.0, .12, 4.2), '4c6a7a', 0); [box('paint', (15 - 3.5 + i * 1.75, 1.2, -13), (.14, .2, 4.4), 'e3e1da', 0) for i in range(5)]; SOL[-1][5] = 1.34
# the evening corner: woven rug, cushions, a pot and cups on a tray
RUG = (24, 23.5); W_, D_ = 11, 6.6
for i in range(22):
    z = RUG[1] - D_ / 2 + D_ * (i + .5) / 22; c = ['7e2430', '7e2430', '1f1d1c', 'efe6d2', '7e2430', 'c8762c', '7e2430', '1f1d1c', 'efe6d2', '1f1d1c', '7e2430'][i if i < 11 else 21 - i]; box('paint', (RUG[0], 0, z), (W_, .07, D_ / 22), c, 0)
for i in range(23): box('paint', (RUG[0] - W_ / 2 + .25 + i * .477, .07, RUG[1]), (.22, .012, .28), ['efe6d2', '1f1d1c'][i % 2], 0)
for x, z, w, d in ((24, 28.0, 10.4, 1.7), (17.6, 24.2, 1.7, 5.6)):
    box('paint', (x, 0, z), (w, .85, d), '7e2430', .16, True, seg=2); L = max(w, d); k = int(L / 2.5)
    for i in range(k): o = -L / 2 + L / k * (i + .5); b = (x + o, .85, z + .45) if w > d else (x - .45, .85, z + o); box('paint', b, (L / k - .15, 1.35, .75) if w > d else (.75, 1.35, L / k - .15), ['efe6d2', '1f1d1c'][i % 2], .16, True, seg=2)
lathe('gloss', (24, .07, 23.5), [(0, 0), (1.25, 0), (1.35, .14), (1.28, .14), (1.2, .05), (0, .05)], 'c9a24d', 24); lathe('gloss', (23.7, .13, 23.4), [(0, 0), (.30, 0), (.36, .2), (.30, .5), (.17, .72), (.21, .86), (.13, 1.0), (.04, 1.12), (.05, 1.2), (0, 1.24)], 'd3a94f', 18); rod('gloss', (23.45, .75, 23.4), (23.05, 1.0, 23.4), .06, 'd3a94f'); SOL.append(['c', 23.7, 0, 23.4, .36, 1.1])
for x, z in ((24.5, 23.9), (24.6, 23.1), (24.1, 24.2)): lathe('gloss', (x, .12, z), [(0, 0), (.09, 0), (.13, .2), (.11, .2), (.08, .04), (0, .04)], 'f4f1ea', 12)
# plastic chair and a rolled carpet
rod('paint', (-35, .5, 24.5), (-30.2, .5, 26.5), .5, '9a5a3c', 14); SOL.append(['b', -35.3, 0, 24.1, -29.9, 1.0, 26.9])
# poles with crossarms outside the edge, wires over the roof you can land on
P = [(-44.8, -8), (44.8, 12), (6, -32.6), (-10, 32.6)]; PT = 14.5
for x, z in P:
    cyl('paint', (x, -20, z), .32, PT + 20.4, '6e6a62', 10, .26, bevel=0); a = 0 if abs(z) > 30 else 90; add('paint', cube(4.4, .24, .24), T((x, PT - .5, z)) @ RY(a), '5b5750'); add('paint', cube(3.2, .24, .24), T((x, PT - 1.9, z)) @ RY(a), '5b5750')
    for o in (-1.8, -.6, .6, 1.8): q = T((x, PT - .2, z)) @ RY(a) @ Vector((o, 0, 0)); cyl('gloss', (q.x, PT - .4, q.z), .12, .35, '7d8f8a', 8, bevel=0)
WIRES += [[[-44.8, PT, -6.2], [6 - 1.8, PT, -32.6], 1.6], [[-44.8, PT, -9.8], [44.8, PT, 13.8], 4.2], [[-10, PT, 32.6], [44.8, PT, 10.2], 2.6], [[6 + 1.8, PT, -32.6], [44.8, PT, 11.4], 2.6], [[-11.8, PT, 32.6], [-44.8, PT, -8.6], 2.2]]
# --- everything out. shade is baked as plain sky light, so corners and undersides go dark
objs = []
for m in MATS:
    b = bm[m]; bmesh.ops.triangulate(b, faces=b.faces[:]); me = bpy.data.meshes.new(m); b.to_mesh(me); o = bpy.data.objects.new(m, me); SC.collection.objects.link(o); mt = bpy.data.materials.new(m); me.materials.append(mt); objs.append(o); o.matrix_world = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
bpy.context.view_layer.update(); print('tris', {o.name: len(o.data.polygons) for o in objs})
bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in objs]; bpy.context.view_layer.objects.active = objs[0]
for o in objs: u = o.data.uv_layers.new(name='Light'); o.data.uv_layers.active = u
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=.0012, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
N = 2048; img = bpy.data.images.new('ao', N, N, float_buffer=True, is_data=True)
for o in objs: mt = o.data.materials[0]; mt.use_nodes = True; t = mt.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; mt.node_tree.nodes.active = t
SC.render.engine = 'CYCLES'; SC.cycles.device = 'CPU'; SC.cycles.samples = 12 if FAST else 96; SC.cycles.use_denoising = not FAST; SC.cycles.max_bounces = 3; w = bpy.data.worlds.new('w'); SC.world = w; w.use_nodes = True; next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND').inputs[0].default_value = (1, 1, 1, 1); SC.render.bake.use_pass_color = False
bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=5)
from PIL import Image
px = np.empty(N * N * 4, 'f'); img.pixels.foreach_get(px); g = px.reshape(N, N, 4)[::-1, :, 0]; print('sky', np.percentile(g[g > 0], [1, 50, 99])); Image.fromarray((np.clip(g, 0, 1) * 255 + .5).astype('u1')).save(f'{OUT}/shade.webp', quality=78, method=6)
P_, N_, U_, S_, C_, I_ = [], [], [], [], [], []; groups = []; base = 0
for o in objs:
    me = o.data; n = len(me.loops); v = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', v); li = np.empty(n, 'i'); me.loops.foreach_get('vertex_index', li); nr = np.empty(n * 3, 'f'); me.corner_normals.foreach_get('vector', nr); a, b = np.empty(n * 2, 'f'), np.empty(n * 2, 'f'); me.uv_layers['UVMap'].data.foreach_get('uv', a); me.uv_layers['Light'].data.foreach_get('uv', b); c = np.empty(n * 4, 'f'); me.color_attributes['Col'].data.foreach_get('color', c)
    rec = np.hstack([v.reshape(-1, 3)[li], np.round(nr.reshape(-1, 3), 2), a.reshape(-1, 2), b.reshape(-1, 2), c.reshape(-1, 4)[:, :3]]).astype('f4'); u, inv = np.unique(np.round(rec, 5), axis=0, return_inverse=True); P_.append(u[:, :3]); N_.append(u[:, 3:6]); U_.append(u[:, 6:8]); S_.append(u[:, 8:10]); C_.append(u[:, 10:13]); I_.append(inv.reshape(-1).astype('u4')); groups.append([o.name, len(u), len(inv)])
S1 = np.concatenate(S_); S1[:, 1] = 1 - S1[:, 1]
PA, UA = np.concatenate(P_), np.concatenate(U_); lo, hi = PA.min(0), PA.max(0); ul, uh = UA.min(0), UA.max(0); q16 = lambda v, a, b: np.round((v - a) / (b - a) * 65535).astype('u2')
data = [('p', q16(PA, lo, hi)), ('n', np.round(np.concatenate(N_) * 127).clip(-127, 127).astype('i1')), ('uv', q16(UA, ul, uh)), ('uv1', np.round(S1.clip(0, 1) * 65535).astype('u2')), ('c', np.round(np.concatenate(C_) * 255).astype('u1')), ('i', np.concatenate(I_).astype('u4'))]
blob = b''; man = {'g': groups, 'a': {}, 'lo': lo.tolist(), 'hi': hi.tolist(), 'ul': ul.tolist(), 'uh': uh.tolist()}
for k, a in data: blob += b'\0' * (-len(blob) % 4); a = np.ascontiguousarray(a); man['a'][k] = [len(blob), int(a.size), a.dtype.str]; blob += a.tobytes()
js = json.dumps(man, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4); open(f'{OUT}/roof.bin', 'wb').write(struct.pack('<I', len(js)) + js + blob)
rnd = lambda q: [round(v, 3) if isinstance(v, (int, float)) else rnd(v) if isinstance(v, (list, tuple)) else v for v in q]
json.dump({'x': X, 'z': Z, 'solids': rnd(SOL), 'wires': rnd(WIRES)}, open(f'{SRC}/roof.json', 'w'), separators=(',', ':'))
print('solids', len(SOL), 'verts', sum(g[1] for g in groups), os.path.getsize(f'{OUT}/roof.bin') // 1024, 'KB', os.path.getsize(f'{OUT}/shade.webp') // 1024, 'KB shade')
