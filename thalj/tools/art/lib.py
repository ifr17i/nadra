"""Model kit on headless Blender (bpy). Everything is in metres with three.js axes: y up, z forward, x to the left of the truck.
A Part is a bag of faces with a surface number; P.out() bevels, and pack() bakes soft shade into the vertices and writes one .bin."""
import bpy, bmesh, math, json, struct, numpy as np
from mathutils import Vector, Matrix
from mathutils.geometry import tessellate_polygon
L = dict(plain=0, paint=1, rust=2, steel=3, rubber=4, cloth=5, plank=6, wood=7, concrete=8, plaster=9, corr=10, brick=11, tile=12, card=13, leather=14, snow=15, grime=16, bark=17, rock=18, knit=19)
MATS, KEY = [], {}
def M(layer='plain', color='ffffff', rough=.7, metal=0., paint=0., glow=0.):
    k = (layer, color, rough, metal, paint, glow)
    if k not in KEY: KEY[k] = len(MATS); MATS.append((L[layer], [int(color[i:i + 2], 16) for i in (0, 2, 4)], rough, metal, paint, glow))
    return KEY[k]
V = lambda *a: Vector(a[0] if len(a) == 1 else a)
def rot(ax, deg): return Matrix.Rotation(math.radians(deg), 4, 'XYZ'[ax])
class Part:
    def __init__(s, name, at=(0, 0, 0)): s.name, s.at, s.bm, s.glass, s.tag = name, V(at), bmesh.new(), False, {}; s.ml = s.bm.faces.layers.int.new('m'); s.sl = s.bm.faces.layers.int.new('soft')
    def add(s, bm, m, mat=None, soft=0):
        """take every face of a scratch bmesh"""
        if mat is not None: bmesh.ops.transform(bm, matrix=mat, verts=bm.verts)
        vm = [s.bm.verts.new(v.co) for v in bm.verts]; bm.verts.index_update()
        for f in bm.faces:
            try: q = s.bm.faces.new([vm[v.index] for v in f.verts])
            except ValueError: continue
            q[s.ml] = m if isinstance(m, int) else m(f); q[s.sl] = soft
        bm.free(); return s
    def box(s, c, d, m, bev=.006, r=None, seg=2, taper=None):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts:
            k = 1 if not taper or v.co.y < 0 else taper; v.co = Vector((v.co.x * d[0] * k, v.co.y * d[1], v.co.z * d[2] * k))
        b = min(bev, min(d) * .45)
        if b > 0: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=b, segments=seg, profile=.5, affect='EDGES')
        t = Matrix.Translation(V(c)); return s.add(bm, m, t @ r if r is not None else t)
    def cyl(s, a, b, r, m, n=16, r2=None, bev=.004, cap=True):
        a, b = V(a), V(b); d = b - a; bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=cap, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=d.length)
        if bev and cap: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and any(len(f.verts) > 4 for f in e.link_faces)], offset=min(bev, r * .4, d.length * .3), segments=2, profile=.5, affect='EDGES')
        return s.add(bm, m, Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4())
    def lathe(s, prof, m, c=(0, 0, 0), ax=0, n=32, flip=False):
        """prof: [(radius, along)] round axis ax; m: surface number or list for each ring"""
        bm = bmesh.new(); R = [[bm.verts.new(V(h, r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n))) for i in range(n)] for r, h in prof]; ms = {}
        for j in range(len(prof) - 1):
            for i in range(n):
                q = [R[j][i], R[j][(i + 1) % n], R[j + 1][(i + 1) % n], R[j + 1][i]]; f = bm.faces.new(q[::-1] if flip else q); ms[f] = m[j] if isinstance(m, (list, tuple)) else m
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        mat = Matrix.Translation(V(c)) @ (Matrix.Identity(4) if ax == 0 else rot(2, 90) if ax == 1 else rot(1, -90)); mm = {f: v for f, v in ms.items() if f.is_valid}; return s.add(bm, lambda f: mm.get(f, m if isinstance(m, int) else m[0]), mat)
    def tube(s, pts, r, m, n=8, closed=False, smooth=0, cap=True):
        P = [V(p) for p in pts]
        for _ in range(smooth): P = ([P[0]] if not closed else []) + [q for a, b in zip(P, P[1:] + ([P[0]] if closed else [])) for q in (a * .75 + b * .25, a * .25 + b * .75)] + ([P[-1]] if not closed else [])
        bm = bmesh.new(); N = len(P); up = None; rings = []
        for i, p in enumerate(P):
            t = ((P[(i + 1) % N] if closed or i < N - 1 else p) - (P[i - 1] if closed or i else p)).normalized()
            if up is None: up = V(0, 1, 0) if abs(t.y) < .9 else V(1, 0, 0)
            x = t.cross(up).normalized(); up = x.cross(t).normalized(); rr = r[i] if isinstance(r, (list, tuple)) else r
            rings.append([bm.verts.new(p + x * math.cos(2 * math.pi * k / n) * rr + up * math.sin(2 * math.pi * k / n) * rr) for k in range(n)])
        for i in range(N if closed else N - 1):
            for k in range(n): bm.faces.new([rings[i][k], rings[i][(k + 1) % n], rings[(i + 1) % N][(k + 1) % n], rings[(i + 1) % N][k]])
        if cap and not closed: bm.faces.new(rings[0]); bm.faces.new(rings[-1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return s.add(bm, m)
    def panel(s, poly, holes, fn, m, th=.025, cut=.06, lines=((), ()), bev=.005, m2=None, inward=None, edge=None):
        """a pressed sheet: a flat outline (u, v) with holes, cut in a grid, folded by fn(u, v) -> (x, y, z), then given thickness and round edges"""
        bm = bmesh.new(); loops = [[Vector((a, b, 0)) for a, b in p] for p in [poly, *holes]]; flat = [q for p in loops for q in p]; vs = [bm.verts.new(q) for q in flat]
        for t in tessellate_polygon(loops):
            try: bm.faces.new([vs[i] for i in t])
            except ValueError: pass
        u, v = [q.x for q in flat], [q.y for q in flat]
        for ax, lo, hi, ex in ((0, min(u), max(u), lines[0]), (1, min(v), max(v), lines[1])):
            n = max(1, round((hi - lo) / cut))
            for c in sorted({round(lo + (hi - lo) * i / n, 5) for i in range(1, n)} | {e for e in ex if lo < e < hi}):
                no = [0, 0, 0]; no[ax] = 1; co = [0, 0, 0]; co[ax] = c; bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=co, plane_no=no, dist=1e-5)
        bmesh.ops.dissolve_limit(bm, angle_limit=.001, verts=[], edges=[e for e in bm.edges if len(e.link_faces) == 2 and abs(e.verts[0].co.x - e.verts[1].co.x) > 1e-4 and abs(e.verts[0].co.y - e.verts[1].co.y) > 1e-4])
        for q in bm.verts: q.co = V(fn(q.co.x, q.co.y))
        bm.normal_update(); inw = inward or (lambda f: V(-1, 0, 0)); fs = list(bm.faces)
        if sum(f.normal.dot(inw(f)) * f.calc_area() for f in fs) > 0: bmesh.ops.reverse_faces(bm, faces=fs); bm.normal_update()
        nor = {q: q.normal.copy() for q in bm.verts}; rim = [e for e in bm.edges if len(e.link_faces) == 1]; top = list(bm.verts); lowv = {q: bm.verts.new(q.co - nor[q] * th) for q in top}; back = []
        for f in fs: back.append(bm.faces.new([lowv[q] for q in reversed(f.verts)]))
        side = []
        for e in rim:
            l = e.link_loops[0]; a, b = l.vert, l.link_loop_next.vert; side.append(bm.faces.new([b, a, lowv[a], lowv[b]]))
        bs = set(back); sd = set(side)
        if bev: bmesh.ops.bevel(bm, geom=rim, offset=bev, segments=2, profile=.5, affect='EDGES')
        mb = m if m2 is None else m2; bm.normal_update(); bs = {f for f in back if f.is_valid}; return s.add(bm, lambda f: mb if f in bs else m)
    def sheet(s, rows, m, th=0):
        """rows: grid of points"""
        bm = bmesh.new(); R = [[bm.verts.new(V(p)) for p in r] for r in rows]
        for a, b in zip(R, R[1:]):
            for i in range(len(a) - 1): bm.faces.new([a[i], a[i + 1], b[i + 1], b[i]])
        return s.add(bm, m)
def arc(cx, cy, r, a0, a1, n=14): return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
def rrect(x0, y0, x1, y1, r, n=4): return arc(x1 - r, y0 + r, r, -90, 0, n) + arc(x1 - r, y1 - r, r, 0, 90, n) + arc(x0 + r, y1 - r, r, 90, 180, n) + arc(x0 + r, y0 + r, r, 180, 270, n)
Z = lambda v: Vector((v[0], -v[2], v[1]))  # to Blender's z up
def build(p, ang=38):
    me = bpy.data.meshes.new(p.name); bmesh.ops.transform(p.bm, matrix=Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1))), verts=p.bm.verts); p.bm.normal_update(); p.bm.to_mesh(me); o = bpy.data.objects.new(p.name, me); bpy.context.scene.collection.objects.link(o); o.location = Z(p.at)
    for f in me.polygons: f.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(ang)); md = o.modifiers.new('w', 'WEIGHTED_NORMAL'); md.keep_sharp = True; md.weight = 50; bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.modifier_apply(modifier='w'); o.select_set(False); o['glass'] = int(p.glass); return o
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; return S
def shade(objs, dist=.5, samples=48, hide=()):
    """ambient shade into the vertices"""
    S = bpy.context.scene; S.cycles.samples = samples; S.world.light_settings.distance = dist; bm = bpy.data.materials.new('b'); [h.__setattr__('hide_render', True) for h in hide]
    for o in objs:
        if not o.data.materials: o.data.materials.append(bm)
        if 'AO' not in o.data.color_attributes: o.data.color_attributes.new('AO', 'FLOAT_COLOR', 'CORNER')
        o.data.color_attributes.active_color = o.data.color_attributes['AO']
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in objs]; bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.bake(type='AO', target='VERTEX_COLORS'); [h.__setattr__('hide_render', False) for h in hide]
def arrays(o, uvs=None):
    me = o.data; me.calc_loop_triangles(); nl = len(me.loops); co = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); vi = np.empty(nl, 'i'); me.loops.foreach_get('vertex_index', vi); no = np.empty(nl * 3, 'f'); me.corner_normals.foreach_get('vector', no); no = no.reshape(-1, 3)
    P = co[vi][:, [0, 2, 1]] * [1, 1, -1]; N = no[:, [0, 2, 1]] * [1, 1, -1]; ml = np.empty(len(me.polygons), 'i'); me.attributes['m'].data.foreach_get('value', ml); lt = np.empty(len(me.loop_triangles) * 3, 'i'); me.loop_triangles.foreach_get('loops', lt); pl = np.zeros(nl, 'i'); fn = np.zeros((nl, 3), 'f')
    for p in me.polygons: pl[p.loop_start:p.loop_start + p.loop_total] = p.index; fn[p.loop_start:p.loop_start + p.loop_total] = (p.normal.x, p.normal.z, -p.normal.y)
    m = ml[pl]; W = P + np.array([o.location.x, o.location.z, -o.location.y]); a = np.abs(fn); U = np.where((a[:, 0] >= a[:, 1]) & (a[:, 0] >= a[:, 2]), 0, np.where(a[:, 1] >= a[:, 2], 1, 2)); uv = np.where((U == 0)[:, None], W[:, [2, 1]], np.where((U == 1)[:, None], W[:, [0, 2]], W[:, [0, 1]]))
    if 'AO' in me.color_attributes: c = np.empty(nl * 4, 'f'); me.color_attributes['AO'].data.foreach_get('color', c); ao = c.reshape(-1, 4)[:, 0]
    else: ao = np.ones(nl)
    T = np.array([[x[0], x[2] * 255, x[3] * 255, x[4] * 200 + (55 if x[4] else 0) if not x[5] else 0] for x in MATS]); C = np.array([x[1] for x in MATS]); G = np.array([x[5] for x in MATS]); mat = T[m].copy(); col = np.c_[C[m], ao * 255]; g = G[m] > 0; mat[g, 2] = 0; mat[g, 0] = 40
    q = np.c_[np.round(P / 1e-4), np.round(N * 127), np.round(uv * 1000), np.round(col), np.round(mat)]; q, inv = np.unique(q, axis=0, return_inverse=True); inv = inv.reshape(-1); return q, inv[lt].reshape(-1, 3)
def pack(objs, f, meta=None):
    """int16 positions (each part its own scale), int8 normals, int16 uv in mm*?, uint8 colour+shade, uint8 layer/rough/metal/paint, uint16 index"""
    H, B = [], b''; tot = 0
    for o in objs:
        q, t = arrays(o); assert len(q) < 65536, (o.name, len(q)); k = max(np.abs(q[:, :3]).max() / 32767, 1e-9); pos = np.round(q[:, :3] / k).astype('<i2'); n = q[:, 3:6].astype('i1'); uv = q[:, 6:8]; us = max(1, np.abs(uv).max() / 32767); uv = np.round(uv / us).astype('<i2'); c = q[:, 8:16].clip(0, 255).astype('u1')
        h = dict(n=o.name, at=[round(o.location.x, 4), round(o.location.z, 4), round(-o.location.y, 4)], v=len(q), i=len(t) * 3, s=k * 1e-4, u=us * .001, g=o['glass'], o=len(B)); pad = lambda b: b + b'\0' * (-len(b) % 4)
        B += pad(np.c_[pos, np.zeros(len(q), '<i2')].tobytes()) + pad(np.c_[n, np.zeros(len(q), 'i1')].tobytes()) + pad(uv.tobytes()) + pad(c[:, :4].tobytes()) + pad(c[:, 4:].tobytes()) + pad(t.astype('<u2').tobytes()); H.append(h); tot += len(t)
    j = json.dumps(dict(p=H, **(meta or {})), separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); open(f, 'wb').write(struct.pack('<I', len(j)) + j + B); print(f, len(B) // 1024, 'KB', tot, 'tris', ' '.join(f"{h['n']}:{h['i'] // 3}" for h in H))
def look(objs, f, cam, to, size=(900, 560), lens=45, samples=24, sun=(3, 5, 4), paint='c9a25e'):
    """a quick studio picture"""
    S = bpy.context.scene; S.cycles.samples = samples; S.cycles.use_denoising = True; S.render.resolution_x, S.render.resolution_y = size; bg = next(n for n in S.world.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.35, .45, .6, 1); bg.inputs[1].default_value = .7
    if 'sun' not in bpy.data.objects: d = bpy.data.lights.new('sun', 'SUN'); d.energy = 3; d.angle = .1; o = bpy.data.objects.new('sun', d); S.collection.objects.link(o); o.rotation_euler = Z(sun).to_track_quat('Z', 'Y').to_euler(); c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(c); S.camera = c; bpy.ops.mesh.primitive_plane_add(size=60); bpy.context.object.name = 'floor'
    for i, x in enumerate(MATS):
        if f'M{i}' in bpy.data.materials: continue
        m = bpy.data.materials.new(f'M{i}'); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); h = [int(paint[k:k + 2], 16) for k in (0, 2, 4)] if x[4] else x[1]; b.inputs['Base Color'].default_value = (*[(v / 255) ** 2.2 for v in h], 1); b.inputs['Roughness'].default_value = x[2]; b.inputs['Metallic'].default_value = x[3]
        if x[5]: b.inputs['Emission Color'].default_value = (*[(v / 255) ** 2.2 for v in x[1]], 1); b.inputs['Emission Strength'].default_value = x[5]
    for o in objs:
        if len(o.data.materials) != len(MATS):
            ml = [d.value for d in o.data.attributes['m'].data]; o.data.materials.clear(); [o.data.materials.append(bpy.data.materials[f'M{i}']) for i in range(len(MATS))]; o.data.polygons.foreach_set('material_index', ml)
        if o['glass']: o.hide_render = True
    c = bpy.data.objects['cam']; c.location = Z(cam); c.data.lens = lens; c.data.clip_start = .02; c.rotation_euler = (Z(to) - Z(cam)).to_track_quat('-Z', 'Y').to_euler(); S.render.filepath = f; S.render.image_settings.file_format = 'JPEG'; bpy.ops.render.render(write_still=True); [setattr(o, 'hide_render', False) for o in objs]
