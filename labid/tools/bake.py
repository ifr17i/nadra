"""يخبز ضوء الماب ببلندر: شمس وسماء ولمبات، مباشر ومرتد وظل ناعم -> map.npy. بعده light.py يشيل الحبيبات
python bake.py map.json [samples]"""
import bpy, sys, json, base64, numpy as np, os, math, time
from mathutils import Vector
from PIL import Image
J = json.load(open(sys.argv[1])); SPP = int(sys.argv[2]) if len(sys.argv) > 2 else 192; t0 = time.time()
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SPP; S.cycles.max_bounces = 6; S.cycles.diffuse_bounces = 5; S.cycles.sample_clamp_indirect = 6; S.cycles.use_adaptive_sampling = False
dec = lambda k, t: np.frombuffer(base64.b64decode(J[k]), t)
P = dec('P', 'f4').reshape(-1, 3); U = dec('U', 'f4').reshape(-1, 2); I = dec('I', 'u4'); P = np.stack([P[:, 0], -P[:, 2], P[:, 1]], 1)
off = 0; tri = []; mi = []; mats = {}; at = 0
for p in J['parts']:
    k = tuple(p['c']); mats.setdefault(k, len(mats)); tri.append(I[at:at + p['t']].reshape(-1, 3) + off); mi += [mats[k]] * (p['t'] // 3); off += p['n']; at += p['t']
tri = np.concatenate(tri); m = bpy.data.meshes.new('m'); m.vertices.add(len(P)); m.vertices.foreach_set('co', P.ravel()); m.loops.add(len(tri) * 3); m.loops.foreach_set('vertex_index', tri.ravel().astype('i4')); m.polygons.add(len(tri)); m.polygons.foreach_set('loop_start', np.arange(0, len(tri) * 3, 3, dtype='i4')); 
for c in mats:
    M = bpy.data.materials.new('x'); M.use_nodes = True; nt = M.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); d = nt.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value = (*[min(.85, x) for x in c], 1); nt.links.new(d.outputs[0], o.inputs[0]); m.materials.append(M)
m.polygons.foreach_set('material_index', np.array(mi, 'i4')); uv = m.uv_layers.new(name='L'); uv.data.foreach_set('uv', U[tri.ravel()].ravel().astype('f4')); m.update(calc_edges=True); m.validate()
N = dec('N', 'f4').reshape(-1, 3); N = np.stack([N[:, 0], -N[:, 2], N[:, 1]], 1); m.normals_split_custom_set(N[tri.ravel()].tolist())
ob = bpy.data.objects.new('m', m); S.collection.objects.link(ob); Y = lambda v: Vector((v[0], -v[2], v[1]))
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; bg = next(n for n in W.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (*J['world'][0], 1); bg.inputs[1].default_value = J['world'][1] * 1.6
def lamp(kind, at, col, w):
    d = bpy.data.lights.new('l', kind); d.color = col; d.energy = w; q = bpy.data.objects.new('l', d); S.collection.objects.link(q); q.location = Y(at); return d, q
s = J['sun']; d, q = lamp('SUN', (0, 0, 0), s['color'], s['watts']); d.angle = .018; q.rotation_euler = (-Y(s['dir'])).to_track_quat('-Z', 'Y').to_euler()
for l in J['lamps']:
    d, q = lamp(l['type'], l['at'], l['color'], l['watts'])
    if l['type'] == 'AREA': d.shape = 'RECTANGLE'; a, b = l['size'], l['size2']; d.size, d.size_y = (a, b) if l['long'] else (b, a); q.rotation_euler = (0, 0, 0)
    else: d.shadow_soft_size = l['size']
n = J['atlas']; img = bpy.data.images.new('b', n, n, float_buffer=True, is_data=True)
for M in m.materials: t = M.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; M.node_tree.nodes.active = t
bpy.context.view_layer.objects.active = ob; ob.select_set(True); S.render.bake.use_pass_color = False
bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=2, margin_type='EXTEND')
px = np.empty(n * n * 4, 'f'); img.pixels.foreach_get(px); np.save(sys.argv[1].replace('.json', '.npy'), px.reshape(n, n, 4)[:, :, :3].astype('f2')); print(J['id'], 'خبز', round(time.time() - t0), 's')
