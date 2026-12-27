# Table and chair with the light of the room baked in, all but the lamp above: that one stays live, because hands and cards throw
# its shadow. Reads the shapes from props.bin, writes set.bin (with a second uv), tablelight.webp and setlight.webp. python3 set.py [samples]
import sys; from geo import *; import room; from PIL import Image; from scipy.ndimage import distance_transform_edt, gaussian_filter
n = int(sys.argv[1]) if len(sys.argv) > 1 else 64; bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(); s = bpy.context.scene; o, M, _ = room.scene(); s.cycles.samples = n; s.cycles.use_denoising = True; s.render.bake.use_pass_color = False
LAMPS = [x for x in s.objects if x.type == 'LIGHT']; KEY = [x for x in LAMPS if x.location.x == 0 and x.location.z > 2 and abs(x.location.y) < .4]; assert len(KEY) == 2
def read(path):  # the other way round of geo.write
    b = open(O + path, 'rb').read(); k = struct.unpack('<I', b[:4])[0]; H = json.loads(b[4:4 + k]); out = {}
    def at(h, i, t, st): z = np.frombuffer(zlib.decompress(b[4 + k + h['off'][i * 2]:][:h['off'][i * 2 + 1]]), np.uint8); return np.frombuffer(z.reshape(st, -1).T.tobytes(), t)
    for h in H: N = h['nv']; p = at(h, 0, np.int16, 8).reshape(N, 4)[:, :3] * h['sc'] + h['mid']; no = at(h, 1, np.int8, 4).reshape(N, 4)[:, :3] / 127; uv = at(h, 2, np.uint16, 4).reshape(N, 2) / 65535 * h['uv'][2] + h['uv'][:2]; c = (at(h, 3, np.uint8, 4).reshape(N, 4)[:, :3] / 255) ** 2.2; out[h['n']] = (p, no, uv, c, at(h, 4, np.uint16, 2).reshape(-1, 3).astype(int))
    return out
K = read('props.bin'); TOP, WIDE, SEAT = .8, 1.2, 1.44
def mesh(name, d, mat, scale=1, yaw=0, at=(0, 0, 0)):  # flat corners, so every triangle keeps its own normals and uv
    p, no, uv, c, ix = d; R0 = rot(y=yaw); P = (p * (scale, 1, scale)) @ R0.T + np.array(at); me = bpy.data.meshes.new(name); q = P[ix.ravel()]; me.from_pydata(np.c_[q[:, 0], -q[:, 2], q[:, 1]].tolist(), [], np.arange(len(q)).reshape(-1, 3).tolist())
    u = me.uv_layers.new(name='uv'); u.data.foreach_set('uv', uv[ix.ravel()].astype(np.float32).ravel()); a = me.color_attributes.new('col', 'FLOAT_COLOR', 'CORNER'); a.data.foreach_set('color', np.c_[c[ix.ravel()], np.ones(ix.size)].astype(np.float32).ravel()); me.materials.append(M[mat].copy()); w = bpy.data.objects.new(name, me); s.collection.objects.link(w)
    m = (no @ R0.T)[ix.ravel()]; me.normals_split_custom_set(np.c_[m[:, 0], -m[:, 2], m[:, 1]].tolist()); return w
top = Set(); a = np.arange(72) / 72 * 2 * np.pi; r = .986 * WIDE; top.add([(np.cos(t) * r, 0, -np.sin(t) * r) for t in a], [list(range(72))], [[(np.cos(t) * .5 + .5, np.sin(t) * .5 + .5) for t in a]], 'a8482c', 'paint', at=(0, TOP + .0005, 0)); top = top.obj('top', {'paint': M['paint'].copy()}); tb = mesh('table', K['table.wood'], 'wood', WIDE)
seat = lambda g: (np.sin(np.radians(g)) * SEAT, 0, np.cos(np.radians(g)) * SEAT)
CH = [mesh('chair%d' % g, K['chair.wood'], 'wood', 1, g, seat(g)) for g in (-98, 180, 98)]
for x in [tb] + CH: x.data.uv_layers.new(name='lm'); x.data.uv_layers.active = x.data.uv_layers['lm']
def pick(*w): bpy.ops.object.select_all(action='DESELECT'); [x.select_set(True) for x in w]; bpy.context.view_layer.objects.active = w[0]
pick(tb, CH[0]); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.uv.smart_project(angle_limit=np.radians(66), island_margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
for w in CH[1:]:  # all chairs share one map: the mean of the three seats
    pick(w); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.object.mode_set(mode='OBJECT'); b = np.empty(len(w.data.loops) * 2, np.float32); CH[0].data.uv_layers['lm'].data.foreach_get('uv', b); w.data.uv_layers['lm'].data.foreach_set('uv', b)
def bake(w, N, uv):
    im = bpy.data.images.new('b', N, N, float_buffer=True, alpha=True); im.generated_color = (0, 0, 0, 0); t = w.data.materials[0].node_tree; i = t.nodes.new('ShaderNodeTexImage'); i.image = im; t.nodes.active = i; i.select = True; u = t.nodes.new('ShaderNodeUVMap'); u.uv_map = uv; t.links.new(u.outputs[0], i.inputs[0]); w.data.uv_layers.active = w.data.uv_layers[uv]; pick(w); s.render.bake.margin = 0
    A = 0; bg = s.world.node_tree.nodes['Background'].inputs[1]; w0 = bg.default_value  # the room's own lamps in full, then only what the table lamp bounces off floor and walls
    for own, parts in ((False, {'DIRECT', 'INDIRECT'}), (True, {'INDIRECT'})):
        for x in LAMPS: x.hide_render = (x in KEY) != own
        bg.default_value = 0 if own else w0; bpy.ops.object.bake(type='DIFFUSE', pass_filter=parts, margin=0, use_clear=True); A = A + np.array(im.pixels[:], np.float32).reshape(N, N, 4)[::-1]
    bg.default_value = w0; A[..., 3] /= 2; return A
def fill(a, blur): k = a[..., 3] > .5; c = a[..., :3]; ix = distance_transform_edt(~k, return_distances=False, return_indices=True); c = c[ix[0], ix[1]]; w = gaussian_filter(k.astype(float), blur) + 1e-4; c = np.stack([gaussian_filter(c[..., i] * k, blur) / w for i in range(3)], -1); return c[ix[0], ix[1]], k
def save(c, k, f, q=88): mx = float(np.percentile(c[k].max(1), 99.8)); g = np.clip(c / mx, 0, 1) ** (1 / 2.4); g += (R.random(g.shape) - .5) / 255; Image.fromarray((np.clip(g, 0, 1) * 255 + .5).astype(np.uint8)).save(O + f, quality=q, method=6); print(f, 'full scale', round(mx, 4), 'mean', c[k].mean(0).round(4))
c, k = fill(bake(top, 512, 'uv'), 2.5); save(c, k, 'tablelight.webp')
N = 512; T0 = bake(tb, N, 'lm'); C = np.mean([bake(w, N, 'lm') for w in CH], 0); A = np.where(T0[..., 3:] > .5, T0, C); c, k = fill(A, 1.0); save(c, k, 'setlight.webp')
CH[0].location = (0, 0, 0); out = {}
def corners(w, d, name):  # the original shape again, now with the second uv
    p, no, uv, cc, ix = d; me = w.data; b = np.empty(len(me.loops) * 2, np.float32); me.uv_layers['lm'].data.foreach_get('uv', b); b = b.reshape(-1, 2); j = ix.ravel(); assert len(b) == len(j); a = np.c_[p[j], no[j], uv[j], b, cc[j]].astype(np.float32); _, i, inv = np.unique(np.round(a, 4), axis=0, return_index=True, return_inverse=True); out[name] = (a[i], inv.reshape(-1).astype(np.uint16))
corners(tb, K['table.wood'], 'table.wood'); corners(CH[0], K['chair.wood'], 'chair.wood'); write('set.bin', out)
