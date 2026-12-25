# خامات الطاولة: خشب ملمّع، وقماش بأليافه، وجلد. كلها تتكرر بدون فاصل
import numpy as np, sys
from PIL import Image, ImageDraw, ImageFilter
O=sys.argv[1];rng=np.random.default_rng(11)
def tile(h,w,fy,fx): # ضجيج يتكرر
    g=rng.random((fy,fx));g=np.pad(g,((0,1),(0,1)),mode='wrap');y=np.linspace(0,fy,h,endpoint=False);x=np.linspace(0,fx,w,endpoint=False);yi,xi=y.astype(int),x.astype(int);ty,tx=(y-yi)[:,None],(x-xi)[None];ty=ty*ty*(3-2*ty);tx=tx*tx*(3-2*tx)
    a,b,c,d=g[yi][:,xi],g[yi][:,xi+1],g[yi+1][:,xi],g[yi+1][:,xi+1];return (a*(1-tx)+b*tx)*(1-ty)+(c*(1-tx)+d*tx)*ty
def lin(h):return np.array([int(h[i:i+2],16)/255 for i in(1,3,5)])
def grad(t,st):
    r=np.zeros(t.shape+(3,));ps=[p for p,_ in st]
    for k in range(3):r[...,k]=np.interp(t,ps,[lin(c)[k] for _,c in st])
    return r
def wood(fn,st,H=512,W=2048):
    warp=tile(H,W,3,4)*.6+tile(H,W,6,9)*.25
    y=np.linspace(0,1,H,endpoint=False)[:,None];ring=.5+.5*np.sin(2*np.pi*(y*7+warp*2.2));fine=tile(H,W,170,10)*.55+tile(H,W,256,34)*.45;mid=tile(H,W,40,6)
    t=.34*ring+.34*mid+.32*fine;pores=(tile(H,W,256,90)>.86)*tile(H,W,30,12);fig=tile(H,W,4,26)
    c=grad(np.clip((t-.2)/.6,0,1),st)*(1-.55*pores[...,None])*(.86+.28*fig[...,None]);Image.fromarray((c.clip(0,1)*255).astype('uint8')).save(f'{O}/{fn}.webp',quality=82)
wood('wood',[(0,'#1d0803'),(.35,'#4a1708'),(.65,'#7c2f10'),(1,'#a8521f')])
wood('maple',[(0,'#b98347'),(.5,'#dcae6c'),(1,'#f0cd90')],256,1024)
S=1024;im=Image.new('L',(S,S),118);d=ImageDraw.Draw(im) # ألياف القماش
for i in range(60000):
    x,y=rng.random(2)*S;a=rng.normal(0,.9)+(np.pi/2 if rng.random()<.3 else 0);l=rng.uniform(5,20);b=a+rng.normal(0,.7);c=int(np.clip(rng.normal(122,42),20,235))
    p=[(x,y),(x+np.cos(a)*l/2,y+np.sin(a)*l/2),(x+np.cos(a)*l/2+np.cos(b)*l/2,y+np.sin(a)*l/2+np.sin(b)*l/2)]
    for ox in((0,-S) if x>S-24 else(0,S) if x<24 else(0,)):
        for oy in((0,-S) if y>S-24 else(0,S) if y<24 else(0,)):d.line([(u+ox,v+oy) for u,v in p],fill=c,width=1 if i%3 else 2)
a=np.asarray(im.filter(ImageFilter.GaussianBlur(.6))).astype(float);w=4*np.sin(np.arange(S)*np.pi/2)[None]*np.sin(np.arange(S)*np.pi/2)[:,None];Image.fromarray((a+w).clip(0,255).astype('uint8')).save(O+'/felt.webp',quality=72)
g=np.zeros((512,512));q=np.random.default_rng(2);pt=q.random((1500,2))*512 # جلد: خلايا
yy,xx=np.mgrid[:512,:512];best=np.full((512,512),1e9);sec=best.copy()
for px,py in pt:
    dx=np.abs(xx-px);dx=np.minimum(dx,512-dx);dy=np.abs(yy-py);dy=np.minimum(dy,512-dy);k=dx*dx+dy*dy;m=k<best;sec=np.where(m,best,np.minimum(sec,k));best=np.where(m,k,best)
e=np.clip((np.sqrt(sec)-np.sqrt(best))/5,0,1);Image.fromarray(((.35+.65*e)*(.8+.2*tile(512,512,8,8))*255).astype('uint8')).save(O+'/leather.webp',quality=70)
