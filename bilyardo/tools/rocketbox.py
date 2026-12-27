# يستخرج مجسم وهيكل شخصية من Rocketbox لملف npz بمحاورنا (y فوق، z قدام، متر)
import bpy,sys,numpy as np
f,o=sys.argv[-2:]
bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.fbx(filepath=f)
ar=next(x for x in bpy.data.objects if x.type=='ARMATURE');me=next(x for x in bpy.data.objects if x.type=='MESH')
Y=lambda v:np.stack([v[...,0],v[...,2],-v[...,1]],-1)
M=np.array(me.matrix_world);d=me.data;v=np.array([x.co for x in d.vertices]);v=Y(v@M[:3,:3].T+M[:3,3])
d.calc_loop_triangles();tl=np.array([t.loops for t in d.loop_triangles]);tv=np.array([t.vertices for t in d.loop_triangles]);tm=np.array([t.material_index for t in d.loop_triangles])
uv=np.array([l.uv for l in d.uv_layers[0].data]);R=M[:3,:3]/np.cbrt(np.linalg.det(M[:3,:3]));no=Y(np.array([c.vector for c in d.corner_normals])@R.T)
b=[g.name.replace('Bip01 ','') for g in me.vertex_groups];W=np.zeros((len(v),len(b)))
for x in d.vertices:
    for g in x.groups:W[x.index,g.group]=g.weight
A=np.array(ar.matrix_world);J={k.name.replace('Bip01 ',''):Y(A[:3,:3]@np.array(k.head_local)+A[:3,3]) for k in ar.data.bones}
np.savez_compressed(o,v=v,tl=tl,tv=tv,tm=tm,uv=uv,n=no,W=W,b=np.array(b),jn=np.array(list(J)),j=np.array(list(J.values())),mats=np.array([m.name for m in d.materials]))
print(v.min(0),v.max(0),len(tl),[(m.name,(tm==i).sum()) for i,m in enumerate(d.materials)],W.sum(1).min())
