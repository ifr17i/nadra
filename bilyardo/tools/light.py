# يخبز ضوء اللمبات على القماش من شكل الطاولة نفسه. الاستخدام: python light.py <table-*.json> <yard|hall> <مجلد> <img>
# الناتج: R اللمبة الطرفية (الثالثة نفسها معكوسة)، G اللمبة الوسط، B الضوء المرتد. كلها جذر تربيعي. مساحة الصورة من -PX..PX و -PZ..PZ
import bpy,json,sys,os,numpy as np,time
from PIL import Image
J,kind,T,O=sys.argv[1:5];SPP=int(os.environ.get('SPP','96'));t0=time.time()
PX,PZ,NX,NY=1.4,.77,640,352
# نفس أرقام LAMP و clothMat
LA={'yard':dict(x=.72,y=1.16,r=.1,a=.72,b=1.),'hall':dict(x=.75,y=1.24,r=.14,a=.7,b=1.)}[kind]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.max_bounces=5;cy.diffuse_bounces=4;cy.use_denoising=False
def mat(n,c,r=1):
    m=bpy.data.materials.new(n);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=r;p.inputs['Specular IOR Level'].default_value=.0 if r==1 else .5;return m
M={'cloth':mat('cloth',(.09,.09,.09)),'wood':mat('wood',(.09,.035,.018) if kind=='yard' else (.01,.012,.016),.4),'rim':mat('rim',(.05,.03,.02),.5),'brass':mat('brass',(.6,.4,.15),.3),'dark':mat('dark',(0,0,0))}
bed=None
for i,o in enumerate(json.load(open(J))):
    v=np.array(o['p']).reshape(-1,3);v=np.stack([v[:,0],-v[:,2],v[:,1]],1);f=np.array(o['i']).reshape(-1,3);me=bpy.data.meshes.new(o['t']);me.from_pydata(v.tolist(),[],f.tolist());me.update();ob=bpy.data.objects.new(o['t'],me);me.materials.append(M[o['t']]);sc.collection.objects.link(ob)
    if o['t']=='cloth' and np.ptp(v[:,2])<1e-6:bed=ob
u=bed.data.uv_layers.new(name='b')
for l in bed.data.loops:c=bed.data.vertices[l.vertex_index].co;u.data[l.index].uv=(c.x/PX/2+.5,c.y/PZ/2+.5)
im=bpy.data.images.new('b',NX,NY,float_buffer=True);im.colorspace_settings.name='Non-Color';nt=M['cloth'].node_tree;q=nt.nodes.new('ShaderNodeTexImage');q.image=im;nt.nodes.active=q
bpy.context.view_layer.objects.active=bed;bed.select_set(True);cy.samples=SPP
def bake(pf):
    bpy.ops.object.bake(type='DIFFUSE',pass_filter=pf,margin=8,margin_type='EXTEND',use_clear=True);a=np.empty(NX*NY*4,np.float32);im.pixels.foreach_get(a);return a.reshape(NY,NX,4)[::-1,:,:3].mean(-1)
half=float(np.arccos(LA['a']))
def lamp(x):
    l=bpy.data.lights.new('l','SPOT');l.energy=100;l.shadow_soft_size=LA['r'];l.spot_size=2*half;l.spot_blend=(LA['b']-LA['a'])/(1-LA['a']);o=bpy.data.objects.new('l',l);o.location=(x,0,LA['y']);sc.collection.objects.link(o);return o
L=[lamp(x) for x in(-LA['x'],0,LA['x'])]
def only(*k):
    for i,o in enumerate(L):o.hide_render=i not in k
fz=lambda a:(a+a[::-1])/2
only(0);A=fz(bake({'DIRECT'}));only(1);B=fz(bake({'DIRECT'}));B=(B+B[:,::-1])/2;only(0,1,2);C=fz(bake({'INDIRECT'}));C=(C+C[:,::-1])/2
# الضوء تحت اللمبة على بعدها = 1/y² بالوحدة اللي تستخدمها اللعبة
k=100/(4*np.pi**2)*1.0;print('peak',A.max(),B.max(),C.max(),'expected',k/LA['y']**2,'sec',round(time.time()-t0,1))
np.save(f'{T}/lm-{kind}-{os.path.basename(J)[6:-5]}.npy',np.stack([A,B,C]))
def blur(a,s):
    k=np.exp(-np.arange(-3*s,3*s+1)**2/2/s**2);k/=k.sum()
    w=(a>0).astype(float)
    f=lambda q:np.apply_along_axis(lambda r:np.convolve(np.pad(r,3*s,'edge'),k,'valid'),0,np.apply_along_axis(lambda r:np.convolve(np.pad(r,3*s,'edge'),k,'valid'),1,q));return f(a)/np.maximum(f(w),1e-3)
A,B,C=(v/k*1.0 for v in(A,B,C));C=np.where(C>0,blur(C,3),0)
E=np.stack([A/.75,B/.75,C/.06],-1).clip(0,1)**.5
fn=f'{O}/lm-{kind}-{os.path.basename(J)[6:-5]}.webp';Image.fromarray((E*255+np.random.default_rng(1).random(E.shape)*.99).clip(0,255).astype('uint8')).save(fn,lossless=False,quality=88,method=6);R=np.asarray(Image.open(fn).convert('RGB'))/255.
print(fn,os.path.getsize(fn)//1024,'KB','max err',np.abs(R-E)[NY//4:-NY//4,NX//4:-NX//4].max((0,1)).round(3))
