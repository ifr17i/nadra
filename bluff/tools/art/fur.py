# Combs a coat over a sculpted head, lock by lock, and has Blender bake it onto the light mesh: colour, normals and the shade
# between the locks. The game only gets the three pictures. Needs a python with bpy: BPY=/path/to/python python3 cast.py fennec
import sys, os
if __name__ == '__main__':  # the part that runs inside Blender
    import bpy, numpy as np
    D = np.load(sys.argv[1]); N = int(D['N']); bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.use_denoising = False
    w = bpy.data.worlds.new('w'); S.world = w; w.light_settings.distance = .02
    def add(k, v, f, c=None, uv=None):
        m = bpy.data.meshes.new(k); m.vertices.add(len(v)); m.vertices.foreach_set('co', v.astype('f').ravel()); m.loops.add(f.size); m.loops.foreach_set('vertex_index', f.astype('i').ravel()); m.polygons.add(len(f)); m.polygons.foreach_set('loop_start', np.arange(len(f), dtype='i') * f.shape[1]); m.update(calc_edges=True); m.shade_smooth()
        mt = bpy.data.materials.new(k); mt.use_nodes = True; t = mt.node_tree; m.materials.append(mt)
        if c is not None:
            a = m.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([c, np.ones((len(c), 1))], 1).astype('f').ravel()); t.nodes.clear(); q = t.nodes.new('ShaderNodeVertexColor'); q.layer_name = 'c'; e = t.nodes.new('ShaderNodeEmission'); o = t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(q.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], o.inputs[0])
        if uv is not None: u = m.uv_layers.new(name='u'); x = uv[f.ravel()].copy(); u.data.foreach_set('uv', x.astype('f').ravel())
        o = bpy.data.objects.new(k, m); S.collection.objects.link(o); return o, mt
    hi = [add('skin', D['sv'], D['sf'], D['sc'])[0], add('coat', D['hv'], D['hf'], D['hc'])[0]]; lo, mt = add('low', D['lv'], D['lf'], uv=D['uv']); out = {}
    for o in hi: o.select_set(True)
    lo.select_set(True); bpy.context.view_layer.objects.active = lo
    for kind, n in (('EMIT', 2), ('NORMAL', 6), ('AO', 24)):
        im = bpy.data.images.new(kind, N, N, float_buffer=True, is_data=True); t = mt.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; mt.node_tree.nodes.active = t; S.cycles.samples = n
        bpy.ops.object.bake(type=kind, use_selected_to_active=True, cage_extrusion=.010, max_ray_distance=.022, margin=6, **({'normal_space': 'OBJECT'} if kind == 'NORMAL' else {}))
        p = np.empty(N * N * 4, 'f'); im.pixels.foreach_get(p); out[kind] = p.reshape(N, N, 4)[..., :3].astype(np.float16)
    np.savez(sys.argv[2], **out); sys.exit()
import numpy as np, subprocess, tempfile
from sdf import F, A, field, grad4, mesh, fbm
def locks(L, comb, n, lo, hi, tint, seed=4):
    """comb(p, normal) -> direction, length, width, how much (0..1), and how far the tips stand off; a sixth value makes it a feather with a round tip, and says how dark the streak down its middle is. One lock is a strip with a raised middle, narrowing to its tip."""
    R = np.random.default_rng(seed); v, f, nn = mesh(L, lo, hi, .0030, 10 ** 9); a, b, c = v[f[:, 0]], v[f[:, 1]], v[f[:, 2]]; ar = np.linalg.norm(np.cross(b - a, c - a), axis=1); t = R.choice(len(f), n, p=ar / ar.sum()); u = np.sqrt(R.random(n)); w = R.random(n); p = (a[t] * (1 - u)[:, None] + b[t] * (u * (1 - w))[:, None] + c[t] * (u * w)[:, None]).astype(F)
    def on(x): g = grad4(L, x); return (x - g * field(L, x)[:, None]).astype(F), g
    p, g = on(p); d, ln, wd, k, up, *mk = comb(p, g); keep = R.random(n) < k; p, g, d, ln, wd, up = (q[keep] for q in (p, g, d, ln, wd, up)); n = len(p); mk = mk[0][keep][:, None] if mk else None; ln = ln * (.75 + .5 * R.random(n)); wd = wd * (.75 + .5 * R.random(n)); col = tint(p, g); shade = (.80 + .40 * R.random(n))[:, None]; col = col * shade
    tw = (R.random(n) - .5) * .5; V, C = [], []; M = 5; x = p; base = d
    for i in range(M):
        s = i / (M - 1); d = comb(x, g)[0]; d = d - g * np.einsum('ij,ij->i', d, g)[:, None]; d /= np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-6); side = np.cross(g, d); d = d + side * tw[:, None]; d /= np.linalg.norm(d, axis=1, keepdims=True); side = np.cross(g, d)
        h = (wd * .10 + up * np.sin(np.pi * min(s * .85 + .05, 1)) ** .8)[:, None]; r = (wd * .5 * ((1 - s ** 2.2) if mk is None else (1 - s ** 5) ** .5 * (1 - .25 * s)) * (.55 + .45 * min(1, s * 4)) + 1e-5)[:, None]; mid = x + g * h; cc = col * (.72 + .42 * s)
        V += [mid - side * r - g * wd[:, None] * .16, mid + g * wd[:, None] * .10, mid + side * r - g * wd[:, None] * .16]; C += [cc * .88, cc * (1.04 if mk is None else 1.04 - .80 * mk * (s > .2)), cc * .88]
        if i < M - 1: x, g = on((x + d * (ln / (M - 1))[:, None]).astype(F))
    V = np.stack(V, 1).reshape(-1, 3); C = np.stack(C, 1).reshape(-1, 3); q = np.concatenate([np.array([[i * 3 + j, i * 3 + j + 3, i * 3 + j + 4, i * 3 + j + 1]]) for i in range(M - 1) for j in (0, 1)]); return V, (np.arange(n)[:, None, None] * M * 3 + q[None]).reshape(-1, 4), C
def groom(L, lo, hi, comb, n, tint):
    def run(v, f, uv, N):
        sv, sf, sn = mesh(L, lo, hi, .0018, 10 ** 9); hv, hf, hc = locks(L, comb, n, lo, hi, tint); print('locks', len(hf) // 8, flush=True); T = tempfile.mkdtemp(); np.savez(T + '/i.npz', sv=sv, sf=sf, sc=tint(sv, sn), hv=hv, hf=hf, hc=np.clip(hc, 0, 1.5), lv=v, lf=f, uv=uv, N=N)
        subprocess.run([os.environ['BPY'], __file__, T + '/i.npz', T + '/o.npz'], check=True, stdout=subprocess.DEVNULL); o = np.load(T + '/o.npz'); return {k: o[k].astype(F) for k in ('EMIT', 'NORMAL', 'AO')}
    return run
