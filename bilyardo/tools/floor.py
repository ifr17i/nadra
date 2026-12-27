# ظل الطاولة على الأرض: يخبز ضوء الأرض مرتين، بالطاولة وبدونها، ويضرب صورة الأرض الموجودة بالفرق. ما يغيّر المكان ولا أثاثه.
# الاستخدام: python floor.py <yard|hall> <table-normal.json> <مجلد فيه صور tex.py> <img القديمة> <img الجديدة>
import sys,os,json,struct,numpy as np
from PIL import Image
kind,J,T,I,OUT=sys.argv[1:6];here=os.path.dirname(os.path.abspath(__file__));SPP=int(os.environ.get('SPP','64'))
sys.argv=['room.py',kind,T,'bake','512','8'];src=open(f'{here}/room.py').read();exec(compile(src[:src.index("if mode=='preview'")],'room.py','exec'))
for o in list(objs):
    if o.name.startswith(('floor','rug')):o.hide_render=True
N1,N2=432,372;me=bpy.data.meshes.new('fl');z=F+.013;me.from_pydata([(-X,-Y,z),(X,-Y,z),(X,Y,z),(-X,Y,z)],[],[(0,1,2,3)]);u=me.uv_layers.new(name='b')
for l,q in zip(u.data,((0,0),(1,0),(1,1),(0,1))):l.uv=q
m=mat('flb',c=(.25,.09,.06) if kind=='yard' else (.06,.07,.1),r=1);p=bpy.data.objects.new('fl',me);me.materials.append(m);sc.collection.objects.link(p)
im=bpy.data.images.new('b',N1,N2,float_buffer=True);im.colorspace_settings.name='Non-Color';q=m.node_tree.nodes.new('ShaderNodeTexImage');q.image=im;m.node_tree.nodes.active=q
bpy.ops.object.select_all(action='DESELECT');bpy.context.view_layer.objects.active=p;p.select_set(True);cy.samples=SPP;cy.use_denoising=False;cy.max_bounces=4
def bake():bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=0,use_clear=True);a=np.empty(N1*N2*4,np.float32);im.pixels.foreach_get(a);return a.reshape(N2,N1,4)[:,:,:3].mean(-1)
def blur(a,s):k=np.exp(-np.arange(-3*s,3*s+1)**2/2/s**2);k/=k.sum();f=lambda r:np.convolve(np.pad(r,3*s,'edge'),k,'valid');return np.apply_along_axis(f,0,np.apply_along_axis(f,1,a))
A=bake()
for i,o in enumerate(json.load(open(J))):
    if o['t']=='brass':continue
    v=np.array(o['p']).reshape(-1,3);v=np.stack([v[:,0],-v[:,2],v[:,1]],1);t=bpy.data.meshes.new('t');t.from_pydata(v.tolist(),[],np.array(o['i']).reshape(-1,3).tolist());ob=bpy.data.objects.new('t',t);t.materials.append(mats['tw'] if o['t']!='cloth' else mat('c',c=(.09,.14,.08),r=1));sc.collection.objects.link(ob)
B=bake();# تحت الأثاث ما يوصل نور أصلًا، فنخليه مثل ما هو. والبعيد عن الطاولة ما يتغير
w=(A>np.median(A)*.12).astype(np.float32);r=blur(np.minimum(B,np.median(A)*4)*w,2)/np.maximum(blur(np.minimum(A,np.median(A)*4)*w,2),1e-5);far=np.median(r[w>0]);yy,xx=np.mgrid[:N2,:N1];near=np.clip(1.9-np.maximum(np.abs(xx/N1*2*X-X)-1.3,np.abs(yy/N2*2*Y-Y)-.8),0,1);r=1+(np.clip(.17+.83*r/far,0,1)-1)*near*(blur(w,2)>.3);np.save(f'{T}/floor-{kind}.npy',np.stack([A,B,r]));print('ratio',r.min(),np.median(r),r.max())
# مكان كل نقطة من صورة الأرض بالمكان الحقيقي، من ملف الأرض نفسه
b=open(f'{I}/{kind}-floor.bin','rb').read();n,ni=struct.unpack('<II',b[:8]);P=np.frombuffer(b,'<i2',n*3,8).reshape(-1,3)/32767*4.5;U=np.frombuffer(b,'<u2',n*2,8+n*6).reshape(-1,2)/65535;o=-(-(8+n*10)//4)*4;ix=np.frombuffer(b,'<u4',ni,o).reshape(-1,3)
a=np.asarray(Image.open(f'{I}/{kind}-floor.webp').convert('RGB')).astype(np.float32);S=len(a);g=np.ones((S,S),np.float32)
for t in ix:
    uv=U[t]*S;uv[:,1]=S-uv[:,1];w=P[t][:,[0,2]];x0,y0=np.floor(uv.min(0)).astype(int)-3;x1,y1=np.ceil(uv.max(0)).astype(int)+3;x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,S),min(y1,S);yy,xx=np.mgrid[y0:y1,x0:x1]+.5
    M=np.linalg.inv(np.array([uv[1]-uv[0],uv[2]-uv[0]]).T);d=np.stack([xx-uv[0,0],yy-uv[0,1]],-1)@M.T;s=(d>-.02).all(-1)&(d.sum(-1)<1.02);c=w[0]+d[...,:1]*(w[1]-w[0])+d[...,1:]*(w[2]-w[0])
    fx=((c[...,0]+X)/2/X*N1-.5).clip(0,N1-1.01);fy=((-c[...,1]+Y)/2/Y*N2-.5).clip(0,N2-1.01);i,j=fx.astype(int),fy.astype(int);e,h=fx-i,fy-j;val=(r[j,i]*(1-e)+r[j,i+1]*e)*(1-h)+(r[j+1,i]*(1-e)+r[j+1,i+1]*e)*h;g[y0:y1,x0:x1][s]=val[s]
L=((a/255+.055)/1.055)**2.4;L=np.where(a/255<=.04045,a/255/12.92,L)*g[...,None];s=np.where(L<=.0031308,L*12.92,1.055*L**(1/2.4)-.055);Image.fromarray((s*255+np.random.default_rng(1).random(s.shape)*.99).clip(0,255).astype('uint8')).save(f'{OUT}/{kind}-floor.webp',quality=82,method=6);print(os.path.getsize(f'{OUT}/{kind}-floor.webp')//1024,'KB')
