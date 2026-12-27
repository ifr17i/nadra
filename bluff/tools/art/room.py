# The basement bar: geometry, light, lightmap. python3 room.py look <out.png> [camera] | bake [samples]
import sys; from geo import *
s = fresh(); G = Set(); box, pic, lathe, rod = G.box, G.pic, G.lathe, G.rod
X0, X1, Z0, Z1, H = -4.1, 4.1, -4.3, 3.9, 2.95; DX0, DX1, DH = -3.75, -2.35, 2.25   # stair opening in the back wall
RED, DK, WD, BR = 'b0443c', '4a3226', '8a5a42', 'd8a08a'
# shell
box((0, -.05, -.2), (8.2, .1, 8.2), 'c08e70', 'plank', world=True, skip='dlrbf', jit=0); box((0, H + .05, -.2), (8.2, .1, 8.2), '6a4a3c', 'plank', world=True, skip='ulrbf', jit=0)
for a, b, y0, y1 in ((X0, DX0, 0, H), (DX1, X1, 0, H), (DX0, DX1, DH, H)): box(((a + b) / 2, (y0 + y1) / 2, Z0 - .1), (b - a, y1 - y0, .2), 'd6b09c', 'brick', world=True, jit=0)
box((X0 - .05, H / 2, -.2), (.1, H, 8.2), 'd0a896', 'brick', world=True, skip='lbfud', jit=0); box((X1 + .05, H / 2, -.2), (.1, H, 8.2), '84443a', 'plaster', world=True, skip='rbfud', jit=0); box((0, H / 2, Z1 + .05), (8.2, H, .1), '84443a', 'plaster', world=True, skip='flrud', jit=0)
for z in (-3.2, -1.6, 0, 1.6, 3.2): box((0, H - .09, z), (8.2, .18, .2), DK)
for x in (-2.0, 2.0): box((x, H - .23, -.2), (.16, .12, 8.2), DK)
for (x, z, w) in ((2.55, -2.55, .62), (-2.25, 2.6, .5)): box((x, H / 2, z), (w, H, w), 'd4ac98', 'brick', world=True, skip='ud', jit=0); box((x, .1, z), (w + .1, .2, w + .1), DK); box((x, H - .3, z), (w + .12, .16, w + .12), DK)
# panelling on the painted walls, with rail and boards
for i in range(36):
    p = Z0 + .12 + i * .23; box((X1 - .015, .5, p), (.03, .98, .215), '6e3f2f', jit=.2)
    if not 9 < i < 14: box((X0 + .13 + i * .23, .5, Z1 - .015), (.215, .98, .03), '6e3f2f', jit=.2)
box((X1 - .03, 1.02, -.2), (.06, .07, 8.2), DK); box((0, 1.02, Z1 - .03), (8.2, .07, .06), DK)
for a, b in ((X0, DX0 - .1), (DX1 + .1, X1)): box(((a + b) / 2, .07, Z0 + .015), (b - a, .14, .03), DK)
# stairs up to the street
for x in (DX0 - .06, DX1 + .06): box((x, DH / 2, Z0 + .02), (.14, DH, .3), DK)
box(((DX0 + DX1) / 2, DH + .08, Z0 + .02), (DX1 - DX0 + .32, .18, .32), DK)
for i in range(10): box(((DX0 + DX1) / 2, .09 + i * .18, Z0 - .5 - i * .27), (1.42, .18, .30), '8a8a80', 'plaster', skip='dbr'); 
box((DX0 - .02, 1.9, Z0 - 1.8), (.06, 4.2, 3.4), '7fa39a', 'plaster', world=True, skip='lbf'); box((DX1 + .02, 1.9, Z0 - 1.8), (.06, 4.2, 3.4), '7fa39a', 'plaster', world=True, skip='rbf'); box((-3.05, 2.4, Z0 - 3.5), (1.6, 3.4, .06), '9fc4b8', 'plaster', world=True, skip='b'); box((-3.05, 4.0, Z0 - 1.8), (1.6, .06, 3.5), '7fa39a', 'plaster', skip='u')
rod((DX1 - .08, .95, Z0 - .3), (DX1 - .08, 2.6, Z0 - 2.8), .022, col=DK, mat='wood')
def lamp(x, z, d, y=2.02):  # red wall lamp; d is the outward direction
    d = np.array(d, float); p = np.array((x, y, z)); rod(p, p + d * .13, .012, col='3a2a20'); lathe(tuple(p + d * .16 + (0, -.05, 0)), [(.10, 0), (.085, .06), (.045, .12), (.0, .13)], '6a2018', n=14); lathe(tuple(p + d * .16 + (0, -.05, 0)), [(0, -.012), (.055, .0), (.05, .03)], 'ff3a20', 'glow', n=10); lathe(tuple(p), [(0, 0), (.05, 0), (.05, .02), (0, .02)], '3a2a20', n=10, r=rot(x=90) if abs(d[2]) else rot(z=90))
L = [(-1.75, Z0, (0, 0, 1)), (1.62, Z0, (0, 0, 1)), (3.55, Z0, (0, 0, 1)), (X0, -1.2, (1, 0, 0)), (X1, -1.0, (-1, 0, 0)), (X1, 1.4, (-1, 0, 0)), (-.95, Z1, (0, 0, -1)), (1.9, Z1, (0, 0, -1))]
for l in L: lamp(*l)  # red wall lamps
# upright piano
px, pz = .0, Z0 + .34
box((px, .66, pz), (1.52, 1.28, .5), '54301f', jit=0); box((px, 1.32, pz), (1.62, .05, .58), '6b3d27', jit=0); box((px, .70, pz + .36), (1.52, .07, .30), '6b3d27', jit=0); box((px, .30, pz + .27), (1.34, .5, .03), '6b3d27', jit=0); box((px, 1.05, pz + .265), (1.36, .4, .03), '6b3d27', jit=0)
for x in (-.7, .7): box((px + x, .34, pz + .42), (.09, .66, .09), '6b3d27', jit=0); box((px + x, .80, pz + .36), (.1, .13, .30), '54301f', jit=0)
box((px, .80, pz + .265), (1.36, .12, .06), '3a2016', jit=0); pic((px, .742, pz + .39), 1.3, .19, 7, rot(x=-90), uv=(.02, .53, .98, .97)); box((px, 1.0, pz + .295), (.6, .02, .05), '6b3d27'); pic((px - .02, 1.14, pz + .30), .30, .26, 4, rot(x=-10), uv=(0, .28, 1, 1))
for x in (-.55, .6): lathe((px + x, 1.345, pz), [(0, 0), (.045, 0), (.045, .015), (.012, .03), (.012, .08), (.0, .08)], 'c09040', n=10); lathe((px + x, 1.42, pz), [(.014, 0), (.014, .09), (0, .09)], 'e8dcc0', n=8); lathe((px + x, 1.515, pz), [(0, 0), (.009, .014), (0, .045)], 'ffb050', 'glow', n=6)
lathe((.05, 0, pz + .95), [(0, 0), (.2, 0), (.2, .03), (.035, .05), (.035, .42), (.17, .44), (.19, .49), (0, .51)], '5b1f1a', n=16)
rod((-.62, 2.33, Z0 + .05), (.92, 2.33, Z0 + .05), .013, col='ff5a28', mat='glow'); 
for x in (-.55, .85): box((x, 2.33, Z0 + .02), (.03, .06, .05), '1a1210')
# bottles and shelves
BC = ['5a7a3a', '8a4a1a', '3a5a4a', 'a86a20', '6a2a20', '40606a', '9a8a5a', '7a3a10']
def bottle(x, y, z, k=1.):
    t = R.integers(3); c = BC[R.integers(8)]; r, h = (.034 + R.random() * .010) * k, (.17 + R.random() * .06) * k; lathe((x, y, z), [(0, 0), (r, 0), (r, h), (r * (.55 if t else .8), h + .03 * k), (.011 * k, h + .06 * k), (.011 * k, h + .11 * k), (0, h + .11 * k)], c, n=8)
    lathe((x, y + h * .25, z), [(r * 1.03, 0), (r * 1.03, h * .5)], ['d8c49a', 'b8a070', 'c06a40'][t], n=8)
def shelf(x, y, z, w, d, axis, n, skipb=False):
    size = (w, .035, d) if axis == 'x' else (d, .035, w); box((x, y, z), size, '7a4a34', jit=.05)
    for i in range(n):
        if R.random() < .1: continue
        o = -w / 2 + .07 + (w - .14) * i / max(1, n - 1) + (R.random() - .5) * .03; bottle(*((x + o, y + .018, z + (R.random() - .5) * d * .35) if axis == 'x' else (x + (R.random() - .5) * d * .35, y + .018, z + o)))
for y in (1.45, 1.85): shelf(2.25 - .02, y, Z0 + .11, .85, .18, 'x', 9)
for y in (1.25, 1.62, 1.99): shelf(X1 - .11, y, .25, 1.9, .2, 'z', 17)
for z in (-.72, .25, 1.22): box((X1 - .12, 1.68, z), (.2, 1.0, .04), DK)
# bar counter with stools in front of the shelves
box((3.12, .53, .55), (.46, 1.06, 3.0), '5f3526', jit=0); box((3.08, 1.085, .55), (.66, .055, 3.14), '8a4c34', jit=0); box((2.86, .1, .55), (.06, .2, 3.0), DK)
for z in np.arange(-.75, 2.0, .42): box((2.875, .56, z), (.03, .72, .34), '7a4632', jit=.1)
for z in (-.45, .45, 1.35): lathe((2.45, 0, z), [(0, 0), (.17, 0), (.17, .025), (.03, .05), (.03, .70), (.16, .72), (.175, .78), (0, .80)], '6a241c', n=16); lathe((2.45, .27, z), [(.13, 0), (.145, .012), (.13, .024)], '8a6a3a', n=14)
for i in range(4): bottle(3.1 + R.random() * .1, 1.112, 1.0 + i * .16, 1.05)
for i in range(3): lathe((2.98, 1.112, -.3 + i * .13), [(0, 0), (.028, 0), (.036, .09), (.032, .09), (.025, .01), (0, .01)], '9aa8a0', n=10)
# barrels
def barrel(x, y, z, r=None, k=1.):
    p = [(0, 0), (.235, 0), (.27, .12), (.295, .30), (.30, .42), (.295, .54), (.27, .72), (.235, .84), (.22, .84), (.22, .815), (0, .815)]; lathe((x, y, z), np.array(p) * k, '9a6038', 'wood', 18, r)
    for h, q in ((.06, .262), (.24, .295), (.60, .295), (.78, .262)): lathe((x, y, z) if r is None else tuple(np.array((x, y, z)) + r @ np.array((0, 0, 0))), np.array([(q, h - .022), (q + .006, h), (q, h + .022)]) * k, '4a4038', n=18, r=r)
barrel(-3.55, 0, 3.3); barrel(-2.95, 0, 3.42); barrel(-3.3, .84, 3.36, k=.9); barrel(3.65, 0, -3.8); barrel(3.55, 0, -3.1); barrel(-3.65, 0, 1.2)
box((3.6, .86, -3.45), (.5, .34, .62), '9a6844'); 
for i in range(6): bottle(3.5 + (i % 2) * .16, 1.0, -3.65 + (i // 2) * .18)
# crates, plants, sacks round the piano and the pillar
def crate(x, y, z, w, a):
    r = rot(y=a); h = w * .72
    for i in range(4):
        for sx, sz, l in ((0, 1, 'x'), (0, -1, 'x'), (1, 0, 'z'), (-1, 0, 'z')): box(tuple(np.array((x, y + h * (i + .5) / 4, z)) + r @ np.array((sx * w / 2, 0, sz * w / 2))), (w, h / 4 - .012, .018) if l == 'x' else (.018, h / 4 - .012, w), 'a8744a', r=r, jit=.2)
    for sx in (-1, 1):
        for sz in (-1, 1): box(tuple(np.array((x, y + h / 2, z)) + r @ np.array((sx * w * .46, 0, sz * w * .46))), (.04, h, .04), '7a5030', r=r)
    box((x, y + h - .03, z), (w - .03, .02, w - .03), '8a5c3a', r=r)
crate(1.35, 0, Z0 + .42, .5, 8); crate(1.33, .36, Z0 + .40, .42, -10); crate(1.95, 0, Z0 + .5, .46, 20); crate(-3.7, 0, -.1, .52, 12); crate(-3.72, .375, -.1, .44, -14); crate(2.2, 0, 3.4, .5, 14)
def plant(x, y, z, k=1.):
    lathe((x, y, z), np.array([(0, 0), (.07, 0), (.10, .15), (.11, .15), (.11, .18), (.09, .18), (.09, .15), (0, .15)]) * k, '9a5030', n=12)
    for i in range(9): a, e, l = R.random() * 6.28, .5 + R.random() * .8, (.18 + R.random() * .14) * k; d = np.array((np.cos(a) * np.cos(e), np.sin(e), np.sin(a) * np.cos(e))); b = np.array((x, y + .15 * k, z)); m = b + d * l; q = np.array((-np.sin(a), 0, np.cos(a))) * .035 * k; tp = m + d * l * .6 + (0, -l * .35, 0); G.add([b, m - q, m + q, tp], [(0, 1, 2), (1, 3, 2), (0, 2, 1), (1, 2, 3)], [[(0, 0), (.1, .1), (0, .1)]] * 4, '4a6a34', 'paint', False)
plant(1.95, .33, Z0 + .5); plant(-1.12, 0, Z0 + .35, 1.5); plant(1.33, .66, Z0 + .4, .9); plant(3.2, 0, 3.4, 1.7)
# guitarist's corner: rug, amp, stool
G.pic((-1.45, .006, -2.95), 1.5, 2.2, 6, rot(x=-90, y=18)); G.pic((0, .004, 0), 3.3, 3.3, 6, rot(x=-90, y=90), col='8a6a60')
box((-2.0, .27, -3.75), (.52, .54, .3), '2a2220', 'paint'); box((-2.0, .23, -3.595), (.44, .36, .01), '6a5a44', 'paint'); 
for i in range(4): lathe((-2.15 + i * .1, .47, -3.6), [(.016, 0), (.014, .015), (0, .015)], 'c0a060', n=8, r=rot(x=90))
lathe((-1.42, 0, -2.95), [(.17, .55), (.18, .585), (0, .6)], '6a3a26', n=16)
for i in range(4): a = i * np.pi / 2 + .5; rod((-1.42 + np.cos(a) * .19, 0, -2.95 + np.sin(a) * .19), (-1.42 + np.cos(a) * .11, .56, -2.95 + np.sin(a) * .11), .016, col='6a3a26', mat='wood')
pts = [(-1.85, .012, -3.6), (-1.75, .012, -3.2), (-1.95, .012, -2.8), (-1.6, .012, -2.4), (-1.3, .012, -2.55)]
for a, b in zip(pts, pts[1:]): rod(a, b, .009, col='1a1512', n=5)
# prints, frames, dartboard, guitar case
def frame(x, y, z, w, h, cell, r): box((x, y, z), (w + .07, h + .07, .025), '3a2418', r=r); pic(tuple(np.array((x, y, z)) + r @ np.array((0, 0, .014))), w, h, cell, r)
r0, rl, rr, rs = rot(), rot(y=90), rot(y=-90), rot(y=180)
pic((-1.42, 1.62, Z0 + .012), .30, .45, 0, rot(z=3)); pic((-1.98, 1.5, Z0 + .012), .26, .39, 4, rot(z=-4)); frame(1.0, 1.78, Z0 + .02, .26, .39, 5, r0); pic((-.95, 1.78, Z0 + .012), .24, .36, 2, rot(z=2)); frame(3.2, 1.7, Z0 + .02, .34, .5, 1, r0)
pic((X0 + .012, 1.66, -2.35), .36, .54, 1, rot(y=90, z=2)); pic((X0 + .03, 1.62, .55), .52, .56, 3, rl, uv=(.02, .24, .98, 1)); pic((X0 + .012, 1.55, -.35), .3, .45, 0, rot(y=90, z=-3)); frame(X0 + .02, 1.7, 2.2, .4, .6, 5, rl)
pic((-.55, 1.62, Z1 - .012), .3, .45, 2, rs); pic((-.1, 1.75, Z1 - .012), .28, .42, 0, rot(y=180, z=4)); pic((.32, 1.55, Z1 - .012), .26, .39, 4, rot(y=180, z=-3)); frame(1.35, 1.7, Z1 - .02, .36, .54, 1, rs); frame(-2.95, 2.1, Z1 - .02, .3, .45, 5, rs)
# south door
box((-1.72, 1.05, Z1 - .03), (.94, 2.1, .06), '54301f', jit=0)
for i in range(5): box((-2.07 + i * .175, 1.05, Z1 - .07), (.165, 2.02, .03), '7a4a34', jit=.15)
for y in (.4, 1.7): box((-1.72, y, Z1 - .095), (.86, .09, .03), '4a2c1e')
lathe((-1.36, 1.02, Z1 - .1), [(0, 0), (.03, .01), (.03, .03), (0, .045)], 'b8903a', n=10, r=rot(x=-90))
for x in (-2.23, -1.21): box((x, 1.08, Z1 - .04), (.08, 2.2, .1), DK)
box((-1.72, 2.2, Z1 - .04), (1.1, .1, .1), DK)
# pendant over the table
rod((0, 2.33, 0), (0, H - .18, 0), .008, col='1a1512', n=5); lathe((0, 2.05, 0), [(.30, 0), (.27, .07), (.12, .19), (.05, .24), (.05, .30), (0, .30)], '3f5a4c', n=22); lathe((0, 2.05, 0), [(.29, .005), (.26, .07), (.11, .18)], 'e8c89a', n=22); lathe((0, 2.08, 0), [(0, -.02), (.05, .02), (.04, .08)], 'ffc070', 'glow', n=12)
def scene(key=True):
    M = dict(brick=material('brick', 'brick.webp'), plank=material('plank', 'plank.webp'), wood=material('wood', 'plank.webp'), plaster=material('plaster', 'plaster.webp'), paint=material('paint', 'paint.webp'), poster=material('poster', 'posters.webp'), glow=material('glow', emit=4)); o = G.obj('room', M)
    def light(t, at, e, c, size=.1, to=None, spot=None, soft=None):
        d = bpy.data.lights.new('l', t); d.energy = e; d.color = hx(c); q = bpy.data.objects.new('l', d); s.collection.objects.link(q); q.location = (at[0], -at[2], at[1])
        if t == 'AREA': d.size = size
        else: d.shadow_soft_size = size
        if spot: d.spot_size = np.radians(spot); d.spot_blend = .7
        if to is not None: import mathutils; q.rotation_euler = mathutils.Vector((to[0] - at[0], -(to[2] - at[2]), to[1] - at[1])).to_track_quat('-Z', 'Y').to_euler()
    # one strong lamp over the table, small pools at the wall lamps and over the piano, cold light down the stairs. The rest stays dark
    if key: light('SPOT', (0, 2.07, 0), 150, 'ffb46a', .14, (0, 0, 0), 128); light('POINT', (0, 2.62, -.3), 5, 'ffa050', .2)
    for x, z, d in L: light('POINT', (x + d[0] * .24, 1.93, z + d[2] * .24), 5, 'ff5a34', .06)
    light('AREA', (-3.05, 3.6, Z0 - 2.2), 120, '86d2b8', 1.1, (-3.0, .4, Z0 + .6)); light('SPOT', (-3.0, 2.7, Z0 - 1.2), 330, '8ad6bc', .3, (-1.4, 0, -1.2), 75)
    light('POINT', (.1, 2.2, Z0 + .35), 7, 'ff7a40', .3); light('SPOT', (0, 2.72, -2.3), 420, 'ffbe74', .22, (0, 1.05, Z0), 88); light('AREA', (3.2, 2.7, .5), 34, 'ffa858', .7, (3.8, 1.0, .5)); light('POINT', (.2, 2.45, 2.5), 18, 'ffb074', .4); light('POINT', (-2.3, 2.3, .3), 4, 'ffa066', .4); light('POINT', (2.3, 2.4, -1.5), 4, 'ff9a60', .4)
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.030, .030, .034, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7; s.cycles.max_bounces = 5; return o, M, light
def blocker(M):  # stands in for the table so its shadow lands on the floor
    T = Set(); T.lathe((0, .74, 0), [(0, 0), (1.2, 0), (1.2, .06), (0, .06)], 'a8482c', 'paint', 40); T.lathe((0, 0, 0), [(.35, 0), (.12, .1), (.12, .74)], '7e2f20', 'paint', 20); return T.obj('table', M)
def look(out, cam):
    import mathutils; o, M, _ = scene(); blocker(M); C = dict(play=((0, 1.47, 1.42), (0, .93, -1.2), 58), win=((0, 1.35, -.9), (.25, 1.25, 3), 55), left=((1.2, 1.5, 1.2), (-3, 1.2, -3), 65), right=((-1.5, 1.6, 1.5), (3, 1.2, -1), 70), menu=((1.7, 2.1, 2.3), (-.2, .7, -.4), 52))[cam]
    c = bpy.data.cameras.new('c'); q = bpy.data.objects.new('c', c); s.collection.objects.link(q); s.camera = q; f = lambda p: mathutils.Vector((p[0], -p[2], p[1])); q.location = f(C[0]); q.rotation_euler = (f(C[1]) - f(C[0])).to_track_quat('-Z', 'Y').to_euler(); c.angle = np.radians(C[2] * 1.5); s.render.resolution_x, s.render.resolution_y = 800, 450; s.cycles.samples = 24; s.cycles.use_denoising = True; s.view_settings.view_transform = 'Filmic'; s.render.filepath = out; bpy.ops.render.render(write_still=True)
def bake(n, N=2048):
    from scipy.ndimage import distance_transform_edt, gaussian_filter; from PIL import Image; o, M, _ = scene(); blocker(M); me = o.data; me.uv_layers.new(name='lm'); me.uv_layers.active = me.uv_layers['lm']; bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=np.radians(66), island_margin=.0014, area_weight=.3); bpy.ops.object.mode_set(mode='OBJECT')
    im = bpy.data.images.new('lm', N, N, float_buffer=True, alpha=True); im.generated_color = (0, 0, 0, 0)
    for m in M.values(): t = m.node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = im; t.nodes.active = i; u = t.nodes.new('ShaderNodeUVMap'); u.uv_map = 'lm'; t.links.new(u.outputs[0], i.inputs[0])
    s.cycles.samples = n; s.cycles.use_denoising = True; s.render.bake.use_pass_color = False; s.render.bake.margin = 0; bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=0, use_clear=True)
    a = np.array(im.pixels[:], np.float32).reshape(N, N, 4)[::-1]; np.save('/tmp/lm.npy', a); finish(a); write('room.bin', dump(o))
def finish(a):
    from scipy.ndimage import distance_transform_edt, gaussian_filter, median_filter; from PIL import Image; k = a[..., 3] > .5; c = a[..., :3]; ix = distance_transform_edt(~k, return_distances=False, return_indices=True); c = c[ix[0], ix[1]]; c = np.stack([median_filter(c[..., i], 3) for i in range(3)], -1); w = gaussian_filter(k.astype(float), .8) + 1e-4; c = np.stack([gaussian_filter(c[..., i] * k, .8) / w for i in range(3)], -1) * (w > .02)[..., None] + c * (w <= .02)[..., None]; c = c[ix[0], ix[1]]
    print('p50/95/99.5', np.percentile(c[k], (50, 95, 99.5))); mx = 5.; g = np.clip(c / mx, 0, 1) ** (1 / 2.4); g += (R.random(g.shape) - .5) / 255; Image.fromarray((np.clip(g, 0, 1) * 255 + .5).astype(np.uint8)).save(O + 'light.webp', quality=84, method=6); import os; print('light', os.path.getsize(O + 'light.webp'))
if __name__ == '__main__': look(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else 'play') if sys.argv[1] == 'look' else bake(int(sys.argv[2]))
