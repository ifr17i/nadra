"""Builds the blank white player: one smooth skinned body, 16 bones, every spot of skin with its own place in the texture.
<python with bpy> body.py out.glb      (see the waqiiya skill for installing bpy)"""
import bpy, sys, math
from mathutils import Vector as V
bpy.ops.wm.read_factory_settings(use_empty=True); C = bpy.context
# x: left of the figure, z: up, -y: the way it faces. 1.2 m tall, arms half raised so the armpits stay open
J = dict(hips=(0, 0, .44), spine=(0, 0, .57), chest=(0, 0, .71), neck=(0, 0, .90), head=(0, 0, .955), top=(0, 0, 1.2))
for s, n in ((1, 'L'), (-1, 'R')): J.update({'sh' + n: (s * .114, 0, .845), 'el' + n: (s * .225, 0, .712), 'wr' + n: (s * .325, 0, .603), 'tip' + n: (s * .372, 0, .552), 'hp' + n: (s * .062, 0, .42), 'kn' + n: (s * 0.0913, 0, .235), 'an' + n: (s * 0.1182, 0, .065), 'toe' + n: (s * 0.1206, -.028, .05)})
def cap(a, b, r, r2=None):
    a, b = V(a), V(b); r2 = r2 or r; n = 14
    for i in range(n + 1):
        k = i / n; bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=r + (r2 - r) * k, location=a.lerp(b, k)); P.append(C.object)
def egg(z, w, d, r=1): bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=1, location=(0, 0, z)); P.append(C.object); C.object.scale = (w, d, r)
# trunk: one straight column, a touch narrower at the waist, shoulders that slope from the neck. Small head. The legs rest 9 degrees apart so the skin between them stays free; paint.js closes them
P = []
for i in range(41):
    k = i / 40; z = .43 + .40 * k; w = .116 - .006 * math.sin(math.pi * k) + .010 * max(0, k - .6); d = .094 + .006 * math.sin(math.pi * k); w *= 1 - .20 * max(0, (k - .82) / .18) ** 2; egg(z, w, d, .06)
cap((0, 0, .86), (0, 0, .97), .066, .057); egg(1.082, .111, .113, .118)
for s, n in ((1, 'L'), (-1, 'R')):
    cap((s * .03, 0, .90), J['sh' + n], .05, .06); cap(J['sh' + n], J['el' + n], .06, .053); cap(J['el' + n], J['wr' + n], .053, .049); cap(J['wr' + n], J['tip' + n], .05, .05)
    cap(J['hp' + n], J['kn' + n], .07, .064); cap(J['kn' + n], J['an' + n], .064, .06); cap(J['an' + n], J['toe' + n], .06, .053)
bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in P]; C.view_layer.objects.active = P[0]; bpy.ops.object.join(); o = C.object; o.name = 'body'; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
def mod(t, **k):
    m = o.modifiers.new(t, t); [setattr(m, a, b) for a, b in k.items()]; bpy.ops.object.modifier_apply(modifier=m.name)
mod('REMESH', mode='VOXEL', voxel_size=.009); mod('SMOOTH', factor=.5, iterations=16); mod('DECIMATE', ratio=min(1, 3200 / (2 * len(o.data.polygons)))); o.data.shade_smooth()
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(70), island_margin=.022, correct_aspect=True); bpy.ops.object.mode_set(mode='OBJECT')
arm = bpy.data.armatures.new('rig'); r = bpy.data.objects.new('rig', arm); C.collection.objects.link(r); C.view_layer.objects.active = r; bpy.ops.object.mode_set(mode='EDIT')
B = [('hips', 'hips', 'spine', None), ('spine', 'spine', 'chest', 'hips'), ('chest', 'chest', 'neck', 'spine'), ('head', 'head', 'top', 'chest')]
for n in 'LR': B += [('arm' + n, 'sh' + n, 'el' + n, 'chest'), ('fore' + n, 'el' + n, 'wr' + n, 'arm' + n), ('hand' + n, 'wr' + n, 'tip' + n, 'fore' + n), ('leg' + n, 'hp' + n, 'kn' + n, 'hips'), ('shin' + n, 'kn' + n, 'an' + n, 'leg' + n), ('foot' + n, 'an' + n, 'toe' + n, 'shin' + n)]
for n, a, b, p in B: e = arm.edit_bones.new(n); e.head, e.tail = J[a], J[b]; e.roll = 0; e.parent = arm.edit_bones[p] if p else None
bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); r.select_set(True); C.view_layer.objects.active = r; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
C.view_layer.objects.active = o; bpy.ops.object.vertex_group_limit_total(limit=4); bpy.ops.object.vertex_group_normalize_all()
bad = sum(1 for v in o.data.vertices if not v.groups); m = bpy.data.materials.new('skin'); o.data.materials.clear(); o.data.materials.append(m)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=sys.argv[-1], export_format='GLB', use_selection=True, export_animations=False)
print('faces', len(o.data.polygons), 'triangles', sum(len(p.vertices) - 2 for p in o.data.polygons), 'vertices', len(o.data.vertices), 'without bones', bad)
