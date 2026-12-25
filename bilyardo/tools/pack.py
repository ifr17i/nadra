# يحول ناتج الخبز لصور خفيفة. python pack.py <مجلد> <img> <yard|hall> [سريع]
import numpy as np,sys,shutil,os
from PIL import Image
I,O,k=sys.argv[1:4]
import oidn
def dn(a):
    a=np.ascontiguousarray(a.astype(np.float32));out=np.zeros_like(a);d=oidn.NewDevice();oidn.CommitDevice(d);f=oidn.NewFilter(d,'RT');oidn.SetSharedFilterImage(f,'color',a,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0]);oidn.SetSharedFilterImage(f,'output',out,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0]);oidn.SetFilter1b(f,'hdr',True) if hasattr(oidn,'SetFilter1b') else None;oidn.CommitFilter(f);oidn.ExecuteFilter(f);return out
for n in('floor','walls'):
    p=f'{I}/{k}-{n}.npy'
    if not os.path.exists(p):continue
    a=np.load(p).astype(np.float32);b=dn(a);b=b*.85+np.minimum(a,b*2+.02)*.15;s=np.clip(b/2,0,1);s=np.where(s<=.0031308,s*12.92,1.055*s**(1/2.4)-.055);Image.fromarray((s*255+np.random.random(s.shape)*.99).astype('uint8')).save(f'{O}/{k}-{n}.webp',quality=80,method=6);shutil.copy(f'{I}/{k}-{n}.bin',O);print(n,a.shape,a.mean(),os.path.getsize(f'{O}/{k}-{n}.webp')//1024,'KB')
p=f'{I}/{k}-pano.exr'
if os.path.exists(p):
    import bpy
    im=bpy.data.images.load(os.path.abspath(p));w,h=im.size;a=np.empty(w*h*im.channels,np.float32);im.pixels.foreach_get(a);a=a.reshape(h,w,-1)[::-1,:,:3];print('pano',w,h,a.mean(),a.max());v=np.where(a>2**-9,(np.log2(np.maximum(a,1e-9))+9)/16*255,0);Image.fromarray(v.clip(0,255).round().astype('uint8')).save(f'{O}/{k}-pano.webp',quality=94,method=6);print(os.path.getsize(f'{O}/{k}-pano.webp')//1024,'KB')
import glob,gzip
for f in glob.glob(f"{O}/{k}-*.bin"):open(f+".gz","wb").write(gzip.compress(open(f,"rb").read(),9,mtime=0))
