# وبر جوخ البلياردو: شعيرات صوف قصيرة فوق نسيج مضفور، يرسمها بلندر من فوق وتتكرر بدون خط فاصل.
# الاستخدام: python felt.py <مجلد مؤقت> <img> . الناتج رمادي: ارتفاع الشعيرة مع الظل اللي بينها، والميل يحسبه scene وقت التحميل
import bpy,sys,os,numpy as np
from PIL import Image
T,O=sys.argv[1:3];S=.2174;N=1024;rng=np.random.default_rng(8)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.use_denoising=False
def mesh(n,V,F,m):
    me=bpy.data.meshes.new(n);me.vertices.add(len(V));me.vertices.foreach_set('co',V.astype(np.float32).ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.astype(np.int32).ravel());me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,4,dtype=np.int32));me.update();o=bpy.data.objects.new(n,me);me.materials.append(m);sc.collection.objects.link(o)
def mat(n,build):m=bpy.data.materials.new(n);m.use_nodes=True;m.node_tree.nodes.clear();build(m.node_tree);return m
def wool(nt):
    b=nt.nodes.new('ShaderNodeBsdfDiffuse');b.inputs[0].default_value=(.62,.62,.62,1);o=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(b.outputs[0],o.inputs[0])
W=mat('w',wool)
def ribbons(n,L,w,z0,z1,spread,seed,k=7,curl=1.3,groups=0):
    r=np.random.default_rng(seed);p=r.random((n,2))*S;a=r.normal(0,spread,n)+(r.random(n)<.5)*np.pi
    if groups: # خصل متقاربة تميل مع بعضها
        c=r.random((groups,2))*S;ca=r.normal(0,spread,groups);g=r.integers(0,groups,n);p=(c[g]+r.normal(0,.0011,(n,2)))%S;a=ca[g]+r.normal(0,.22,n)
    l=L*r.uniform(.55,1.35,n);cu=r.normal(0,curl,n);cu2=r.normal(0,curl,n);wd=w*r.uniform(.6,1.4,n);z=r.uniform(z0,z1,n);t=np.linspace(0,1,k)
    an=a[:,None]+cu[:,None]*(t-.5)+cu2[:,None]*(t-.5)**2*2;st=l[:,None]/(k-1);x=p[:,:1]+np.cumsum(np.cos(an)*st,1);y=p[:,1:]+np.cumsum(np.sin(an)*st,1)
    h=z[:,None]+(np.sin(np.pi*t)*r.uniform(.00005,.0005,n)[:,None]);hw=wd[:,None]*np.sin(np.pi*(t*.86+.07))**.5/2;nx,ny=-np.sin(an)*hw,np.cos(an)*hw
    # مقطع سقف: حافتين ونص مرفوع
    A=np.stack([x-nx,y-ny,h],-1);B=np.stack([x,y,h+wd[:,None]*.35],-1);C=np.stack([x+nx,y+ny,h],-1);V=np.stack([A,B,C],2).reshape(-1,3);i=(np.arange(n)[:,None]*k+np.arange(k-1)[None]).ravel()*3
    F=np.concatenate([np.stack([i,i+3,i+4,i+1],1),np.stack([i+1,i+4,i+5,i+2],1)])
    Vs=[];Fs=[];b=0;VV=V.reshape(n,-1,3);cx=VV[:,:,0].mean(1);cy_=VV[:,:,1].mean(1);m=.009;FF=np.stack([F[:len(F)//2].reshape(n,-1,4),F[len(F)//2:].reshape(n,-1,4)],1).reshape(n,-1,4)-(np.arange(n)*k*3)[:,None,None]
    for ox in(-S,0,S):
        for oy in(-S,0,S):
            q=(cx+ox>-m)&(cx+ox<S+m)&(cy_+oy>-m)&(cy_+oy<S+m);v=VV[q]+np.array([ox,oy,0]);c=len(v);Vs.append(v.reshape(-1,3));Fs.append((FF[q]+(np.arange(c)*k*3)[:,None,None]).reshape(-1,4)+b);b+=c*k*3
    mesh('f',np.concatenate(Vs),np.concatenate(Fs),W)
# النسيج تحت: خيوط متقاطعة
g=700;u=np.linspace(-.01,S+.01,g);X,Y=np.meshgrid(u,u);q=2*np.pi*round(S/.0011)/S;Z=.00012*np.sin(X*q)*np.sin(Y*q)-.0002;V=np.stack([X,Y,Z],-1).reshape(-1,3);i=(np.arange(g-1)[:,None]*g+np.arange(g-1)[None]).ravel();mesh('b',V,np.stack([i,i+1,i+g+1,i+g],1),W)
D=float(os.environ.get('DENS','1'))
ribbons(int(120000*D),.0042,.00024,0,.0004,.95,1);ribbons(int(90000*D),.0040,.00026,.0003,.0008,.55,2,groups=int(9000));ribbons(int(16000*D),.0055,.00022,.0008,.0013,.8,3,curl=2.2)
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=S;o=bpy.data.objects.new('c',c);o.location=(S/2,S/2,.1);sc.collection.objects.link(o);sc.camera=o;c.clip_start=.01;c.clip_end=1
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1)
sc.render.resolution_x=sc.render.resolution_y=N;sc.render.image_settings.file_format='OPEN_EXR';sc.render.image_settings.color_depth='32';sc.view_settings.view_transform='Raw' if 0 else 'Standard';cy.max_bounces=2;cy.filter_width=1.1
vl=sc.view_layers[0];vl.use_pass_z=True;vl.use_pass_position=True
def shot(n,spp):cy.samples=spp;sc.render.filepath=f'{T}/{n}.exr';bpy.ops.render.render(write_still=True);im=bpy.data.images.load(f'{T}/{n}.exr');a=np.empty(N*N*im.channels,np.float32);im.pixels.foreach_get(a);return a.reshape(N,N,-1)[::-1,:,0]
occ=shot('occ',28)
def flat(nt):
    e=nt.nodes.new('ShaderNodeEmission');g=nt.nodes.new('ShaderNodeNewGeometry');s=nt.nodes.new('ShaderNodeSeparateXYZ');k=nt.nodes.new('ShaderNodeMath');k.operation='MULTIPLY_ADD';k.inputs[1].default_value=400;k.inputs[2].default_value=.2;o=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(g.outputs['Position'],s.inputs[0]);nt.links.new(s.outputs[2],k.inputs[0]);nt.links.new(k.outputs[0],e.inputs[1]);nt.links.new(e.outputs[0],o.inputs[0])
W.node_tree.nodes.clear();flat(W.node_tree);w.node_tree.nodes['Background'].inputs[1].default_value=0;h=shot('h',10)
n=lambda a:(a-a.mean())/a.std();np.save(f'{T}/felt.npy',np.stack([occ,h]));a=n(.6*n(h)+.55*n(occ))
f=np.fft.fftfreq(N)[:,None]**2+np.fft.fftfreq(N)[None]**2;g=lambda s:np.exp(-2*np.pi**2*s*s*f)
a=n(np.fft.ifft2(np.fft.fft2(a)*g(.75)*(1-.8*g(9))).real) # بدون بقع كبيرة، وأنعم شي ما يبان بالجوال ينشال
print('occ',occ.mean(),occ.std(),'h',h.mean(),h.std())
im=Image.fromarray(np.clip(120+a*42,0,255).astype('uint8'));im.save(f'{T}/felt.png');im.save(f'{O}/felt.webp',quality=int(os.environ.get('Q','55')),method=6);print(os.path.getsize(f'{O}/felt.webp')//1024,'KB')
