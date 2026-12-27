# The revolver: hard shapes cut out of each other in Blender, rounded edges, then wear, grime and wood grain baked to one picture.
# python3 gun.py  ->  assets/gun.bin (shape), gun.webp (colour), gunr.webp (roughness)
# Model space: x to the side, y up, z backwards (barrel along -z, grip down -y), origin at the trigger guard, metres.
import bpy, bmesh, sys, numpy as np
from geo import dump, write, hx, O, fresh
from PIL import Image
S = fresh(); C = S.collection; parts = []
B = lambda x, y, z: (x, -z, y)
def mesh(V, F, smooth=True):
    me = bpy.data.meshes.new('m'); me.from_pydata([B(*v) for v in V], [], F); me.update(); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = smooth
    o = bpy.data.objects.new('o', me); C.objects.link(o); return o
def tube(z0, pr, y=0, x=0, n=30):  # turned along the barrel line; pr = [(radius, distance forward from z0)], a radius of 0 closes it
    V, F, R = [], [], []
    for r, d in pr:
        if r <= 0: R.append([len(V)]); V.append((x, y, z0 - d))
        else: R.append(list(range(len(V), len(V) + n))); V += [(x + r * np.sin(t), y + r * np.cos(t), z0 - d) for t in np.arange(n) / n * 2 * np.pi]
    for a, b in zip(R, R[1:]):
        for i in range(n):
            j = (i + 1) % n
            F.append([a[0], b[i], b[j]] if len(a) == 1 else [a[i], a[j], b[0]] if len(b) == 1 else [a[i], a[j], b[j], b[i]])
    return mesh(V, F)
def curve(P, k=5):
    P = np.array(P, float); n = len(P); r = []
    for i in range(n):
        a, b, c, d = P[i - 1], P[i], P[(i + 1) % n], P[(i + 2) % n]
        for t in np.arange(k) / k: r.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    return r
def plate(P, w, x=0):  # outline (z, y) with thickness w
    n = len(P); return mesh([(x - w / 2, y, z) for z, y in P] + [(x + w / 2, y, z) for z, y in P], [list(range(n)), list(range(2 * n - 1, n - 1, -1))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)])
def apply(o):
    dg = bpy.context.evaluated_depsgraph_get(); dg.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me; return o
def cut(o, *T, op='DIFFERENCE'):
    for t in T: m = o.modifiers.new('b', 'BOOLEAN'); m.object = t; m.operation = op; m.solver = 'EXACT'; apply(o); bpy.data.objects.remove(t)
    return o
def done(o, kind, w=.001, seg=1, ang=30):
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.00012); bmesh.ops.dissolve_degenerate(bm, dist=.0001, edges=bm.edges); bm.to_mesh(o.data); bm.free()
    if w: b = o.modifiers.new('v', 'BEVEL'); b.width = w; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = np.radians(ang); b.use_clamp_overlap = True; b.harden_normals = False; apply(o)
    for p in o.data.polygons: p.use_smooth = True
    m = o.modifiers.new('n', 'WEIGHTED_NORMAL'); m.keep_sharp = True; m.weight = 90; o['kind'] = kind; parts.append(o); return o
box = lambda x0, x1, y0, y1, z0, z1: mesh([(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], False)
AX, CR = .031, .0285   # cylinder line and radius
BY = AX + .0130       # the barrel sits over the top chamber
Z0, Z1 = -.024, .034  # cylinder front and back
# barrel: a heavy collar, a waist, and a mouth that opens out again
L = .128; done(tube(Z0 - .008, [(.0196, 0), (.0196, .012), (.0176, .0150), (.0164, .035), (.0156, .064), (.0164, .094), (.0186, .120), (.0190, L), (.0128, L), (.0112, L - .006), (.0110, .03), (0, .03)], BY), 'steel', .0011, 1)
done(plate([(Z0 - .008 - L + .006, BY + .015), (Z0 - .008 - L + .009, BY + .0262), (Z0 - .008 - L + .013, BY + .0272), (Z0 - .008 - L + .028, BY + .015)], .0042), 'worn', .0007)
# ejector tube under the barrel, with its rod
done(tube(Z0 - .004, [(.0088, 0), (.0088, .046), (.0076, .050), (.0076, .058), (.0040, .0585), (0, .0585)], BY - .0262, .004, 18), 'steel', .0008)
done(tube(Z0 - .058, [(.0032, 0), (.0032, .012), (.0056, .0125), (.0056, .017), (0, .0175)], BY - .0262, .004, 12), 'worn', .0006)
# cylinder: six chambers, six scooped flutes, locking notches near the back
cy = tube(Z1, [(0, 0), (CR - .002, 0), (CR, .002), (CR, Z1 - Z0 - .006), (CR - .0035, Z1 - Z0), (0, Z1 - Z0)], AX, 0, 42)
for i in range(6):
    a = i * np.pi / 3; b = a + np.pi / 6; cut(cy, tube(Z0 + .02, [(0, 0), (.0066, 0), (.0066, .03), (0, .03)], AX + np.cos(a) * .0172, np.sin(a) * .0172, 14))
    fl = tube(Z0 + .034, [(0, 0), (.0040, .0012), (.0062, .004), (.0072, .009), (.0074, .06), (0, .06)], AX + np.cos(b) * (CR + .0032), np.sin(b) * (CR + .0032), 16); cut(cy, fl)
    n = box(-.0024, .0024, CR - .0022, CR + .004, Z1 - .013, Z1 - .006); n.data.transform(__import__('mathutils').Matrix.Rotation(b, 4, 'Y')); n.data.transform(__import__('mathutils').Matrix.Translation(B(0, AX, 0))); cut(cy, n)
done(cy, 'steel', .0008, 1, 28)
done(tube(Z0 + .004, [(0, 0), (.0066, 0), (.0066, .008), (0, .008)], AX, 0, 20), 'worn', .0005)
# frame: one plate with a window for the cylinder, a rounded top strap, and the round shield behind the cylinder
W = .0225; TOPY = AX + CR + .0065
fr = plate([(Z0 - .013, -.0045), (.036, -.0045), (.050, -.009), (.066, -.018), (.079, -.016), (.084, .004), (.079, .026), (.066, .048), (.052, TOPY - .002), (.040, TOPY + .001), (-.02, TOPY + .001), (Z0 - .013, TOPY - .001)], W)
cut(fr, box(-.05, .05, AX - CR - .0012, AX + CR + .0008, Z0 - .0012, Z1 + .0012)); done(fr, 'steel', .0030, 2)
sh = tube(Z1 + .017, [(0, 0), (.012, .0008), (.021, .004), (.0268, .009), (.0288, .0145), (.0288, .0158), (0, .0158)], AX, 0, 36); done(sh, 'steel', .0008)
gate = tube(Z1 + .0185, [(0, 0), (.006, .0006), (.0098, .003), (.0104, .008), (0, .008)], AX - .002, .0165, 20); done(gate, 'steel', .0006)
for z, y in ((.056, .002), (-.027, .004), (.062, .030)):
    for x in (-1, 1): h = tube(0, [(0, 0), (.0034, 0), (.0034, .0016), (0, .0016)], 0, 0, 12); cut(h, box(-.0005, .0005, -.01, .01, -.0004, .0004)); h.data.transform(__import__('mathutils').Matrix.Rotation(np.pi / 2, 4, 'Z')); h.data.transform(__import__('mathutils').Matrix.Translation(B(x * (W / 2 + .0004) + .0008 * 0, y, z))); done(h, 'worn', .0003, 1)
# trigger guard: a flat strap bent round, and the trigger in it
g0 = curve([(-.030, -.002), (-.030, -.016), (-.022, -.033), (-.004, -.041), (.018, -.038), (.032, -.026), (.040, -.012), (.050, -.004), (.02, .002)]); g1 = curve([(-.0235, -.004), (-.0235, -.016), (-.017, -.028), (-.003, -.035), (.015, -.0325), (.027, -.022), (.033, -.010), (.034, -.004)])
gd = plate(g0, .0125); cut(gd, plate(g1, .05)); done(gd, 'steel', .0016, 1)
done(plate(curve([(.006, .002), (.017, .002), (.016, -.010), (.0085, -.022), (.001, -.0285), (-.001, -.0265), (.006, -.016)]), .0068), 'worn', .0016, 2)
# hammer with a swept spur
done(plate(curve([(.052, .040), (.066, .046), (.074, .058), (.088, .070), (.104, .074), (.103, .0795), (.088, .080), (.072, .075), (.061, .066), (.050, .060)]), .0088), 'steel', .0018, 1)
for i in range(4): done(box(-.0048, .0048, .0793 - i * .0002, .0808 - i * .0002, .090 + i * .0032, .0914 + i * .0032), 'worn', .0003, 1)
# grip: back strap in steel, wood on both sides
strap = [(.046, -.008), (.076, -.016), (.084, .002), (.093, -.030), (.106, -.062), (.120, -.092), (.119, -.108), (.104, -.117), (.082, -.112), (.074, -.094), (.066, -.062), (.054, -.032)]
done(plate(curve(strap), .0150), 'steel', .0024, 1)
wood = curve([(.054, -.014), (.076, -.020), (.086, -.030), (.099, -.062), (.112, -.092), (.110, -.104), (.100, -.110), (.086, -.106), (.079, -.092), (.071, -.062), (.060, -.034)])
for x in (-1, 1):
    o = plate(wood, .0110, x * .0118); done(o, 'wood', .0072, 3)
    done(tube(0, [(0, 0), (.0046, 0), (.0046, .002), (.003, .0032), (0, .0034)], 0, 0, 20), 'brass', 0); q = parts[-1]; q.data.transform(__import__('mathutils').Matrix.Rotation(-x * np.pi / 2, 4, 'Z')); q.data.transform(__import__('mathutils').Matrix.Translation(B(x * .0172, -.060, .083)))
done(tube(0, [(.0042, 0), (.0042, .003), (.0068, .003), (.0068, 0), (.0042, 0)], 0, 0, 24), 'worn', 0); q = parts[-1]; q.data.transform(__import__('mathutils').Matrix.Rotation(np.pi / 2, 4, 'Y')); q.data.transform(__import__('mathutils').Matrix.Translation(B(0, -.1185, .108)))
# ---- one mesh, unwrapped, two looks (0 metal, 1 wood)
KIND = ['steel', 'worn', 'wood', 'brass']
for o in parts:
    apply(o); a = o.data.attributes.new('kind', 'FLOAT', 'FACE'); a.data.foreach_set('value', np.full(len(o.data.polygons), KIND.index(o['kind']), np.float32)); o.data.materials.clear()
bpy.ops.object.select_all(action='DESELECT')
for o in parts: o.select_set(True)
bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); G = parts[0]; me = G.data
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.quads_convert_to_tris(); bpy.ops.uv.smart_project(angle_limit=np.radians(60), island_margin=.004); bpy.ops.uv.pack_islands(margin=.004); bpy.ops.object.mode_set(mode='OBJECT'); me.uv_layers[0].name = 'uv'
print('triangles', len(me.polygons), 'size', [round(d, 3) for d in G.dimensions])
# ---- paint: edge wear and grime come from the shape itself
N = int(sys.argv[1]) if len(sys.argv) > 1 else 1024
def bake(kind):
    m = bpy.data.materials.new(kind); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); K = t.nodes.new; ln = t.links.new
    def math(op, a, b=None, c=None, clamp=False):
        n = K('ShaderNodeMath'); n.operation = op; n.use_clamp = clamp
        for i, v in enumerate((a, b, c)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: ln(v, n.inputs[i])
        return n.outputs[0]
    def noise(sc, det=5, rough=.6, sq=(1, 1, 1)):
        c = K('ShaderNodeTexCoord'); mp = K('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sq; ln(c.outputs['Object'], mp.inputs[0]); n = K('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = sc; n.inputs['Detail'].default_value = det; n.inputs['Roughness'].default_value = rough; ln(mp.outputs[0], n.inputs['Vector']); return n.outputs[0]
    def ramp(v, a, b): return math('MULTIPLY', math('SUBTRACT', v, a), 1 / (b - a), clamp=True)
    def mix(f, a, b):
        n = K('ShaderNodeMix'); n.data_type = 'RGBA'; ln(f, n.inputs[0]) if not isinstance(f, (int, float)) else setattr(n.inputs[0], 'default_value', f)
        for i, v in ((6, a), (7, b)):
            if isinstance(v, tuple): n.inputs[i].default_value = v
            else: ln(v, n.inputs[i])
        return n.outputs[2]
    col = lambda h: (*hx(h), 1); g = lambda v: (v, v, v, 1)
    at = K('ShaderNodeAttribute'); at.attribute_name = 'kind'; k = at.outputs['Fac']; is_ = lambda i: math('COMPARE', k, i, .1)
    bv = K('ShaderNodeBevel'); bv.samples = 16; bv.inputs['Radius'].default_value = .0022; ge = K('ShaderNodeNewGeometry'); d = K('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; ln(bv.outputs[0], d.inputs[0]); ln(ge.outputs['Normal'], d.inputs[1]); ed = math('SUBTRACT', 1, d.outputs['Value'])
    ao = K('ShaderNodeAmbientOcclusion'); ao.samples = 16; ao.inputs['Distance'].default_value = .012; A = ao.outputs['AO']; ai = K('ShaderNodeAmbientOcclusion'); ai.samples = 16; ai.inside = True; ai.inputs['Distance'].default_value = .0035; thin = math('SUBTRACT', 1, ai.outputs['AO'])
    n1, n2, n3 = noise(60), noise(260, 6, .7), noise(900, 3, .7); scr = noise(140, 4, .8, (9, 1, 9))
    edge = ramp(math('ADD', math('ADD', math('MULTIPLY', ed, 2.2), math('MULTIPLY', thin, .55)), math('MULTIPLY', math('SUBTRACT', n2, .5), .9)), .22, .62); edge = math('MULTIPLY', edge, ramp(A, .35, .75)); grime = math('MULTIPLY', math('SUBTRACT', 1, ramp(A, .35, .95)), ramp(n2, .2, .7))
    blot = ramp(n1, .38, .66); fine = ramp(n3, .3, .7); scratch = ramp(scr, .64, .72)
    if kind == 'col':
        st = mix(math('MULTIPLY', blot, .6), col('3b3529'), col('564d3b')); st = mix(math('MULTIPLY', fine, .35), st, col('2a251c')); st = mix(math('MULTIPLY', scratch, .35), st, col('9a8a68')); st = mix(edge, st, col('b3a487')); wn = mix(edge, mix(blot, col('554c3d'), col('6c614d')), col('bcae8f'))
        br = mix(edge, col('8a6a34'), col('d0a860')); gr = noise(38, 6, .65, (1, 9, 2.2)); wd = mix(ramp(gr, .34, .66), col('47200d'), col('8a4a20')); wd = mix(math('MULTIPLY', ramp(noise(160, 4, .7, (1, 10, 1.6)), .55, .7), .6), wd, col('341608')); wd = mix(math('MULTIPLY', edge, .55), wd, col('c98a50'))
        c = mix(is_(1), st, wn); c = mix(is_(2), c, wd); c = mix(is_(3), c, br); c = mix(math('MULTIPLY', grime, .85), c, col('17120c'))
    else:
        st = mix(blot, g(.50), g(.40)); st = mix(math('MULTIPLY', fine, .5), st, g(.62)); st = mix(edge, st, g(.27)); wd = mix(ramp(noise(120), .3, .7), g(.52), g(.66)); c = mix(is_(2), st, wd); c = mix(grime, c, g(.88))
    e = K('ShaderNodeEmission'); ln(c, e.inputs[0]); o = K('ShaderNodeOutputMaterial'); ln(e.outputs[0], o.inputs[0]); im = bpy.data.images.new(kind, N, N, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; ti = K('ShaderNodeTexImage'); ti.image = im; t.nodes.active = ti; me.materials.clear(); me.materials.append(m)
    S.cycles.samples = 16; bpy.ops.object.bake(type='EMIT', margin=6); a = np.empty(N * N * 4, np.float32); im.pixels.foreach_get(a); return a.reshape(N, N, 4)[::-1, :, :3]
c = np.clip(bake('col'), 0, 1); c = np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055); Image.fromarray((c * 255 + .5).astype(np.uint8)).save(O + 'gun.webp', quality=88, method=6)
r = np.clip(bake('rough')[..., 0], 0, 1); Image.fromarray((r * 255 + .5).astype(np.uint8)).convert('RGB').save(O + 'gunr.webp', quality=80, method=6)
kd = np.empty(len(me.polygons), np.float32); me.attributes['kind'].data.foreach_get('value', kd); me.materials.clear(); [me.materials.append(bpy.data.materials.new(n)) for n in ('metal', 'wood')]; me.polygons.foreach_set('material_index', (kd == 2).astype(np.int32)); me.color_attributes.new('col', 'FLOAT_COLOR', 'CORNER').data.foreach_set('color', np.ones(len(me.loops) * 4, np.float32)); G['mats'] = ['metal', 'wood']
write('gun.bin', {'gun.' + k: v for k, v in dump(G, lm=False).items()}, lm=False)
