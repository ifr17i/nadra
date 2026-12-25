# نقوش السجاد والقماش والباب، مرسومة هنا
import numpy as np, sys
from PIL import Image, ImageDraw, ImageFilter
O=sys.argv[1]; rng=np.random.default_rng(3)
def wool(im,amt=.16,weave=2):
    a=np.asarray(im).astype(float)/255;h,w,_=a.shape
    n=rng.normal(0,1,(h,w));n=np.asarray(Image.fromarray((n*40+128).clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))).astype(float)/128-1
    big=np.asarray(Image.fromarray((rng.random((h//64+2,w//64+2))*255).astype('uint8')).resize((w,h),Image.BICUBIC)).astype(float)/255-.5
    y,x=np.mgrid[:h,:w];wv=.5+.5*np.sin(y*np.pi/weave)*np.cos(x*np.pi/(weave*2))
    a*=(1+n*amt+big*.22)[...,None]*(0.86+.14*wv)[...,None]
    return Image.fromarray((a.clip(0,1)*255).astype('uint8'))
R,N,C,Y,D='#6e1f1c','#16233a','#cdbd9b','#b5762a','#3d1312'
def rug():
    W,H=3000,2000;im=Image.new('RGB',(W,H),N);d=ImageDraw.Draw(im)
    def fr(m,c):d.rectangle([m,m,W-m,H-m],fill=c)
    def tri(x,y,s,a,c):
        p=[(-s,s*.62),(s,s*.62),(0,-s*.62)];ca,sa=np.cos(a),np.sin(a);d.polygon([(x+u*ca-v*sa,y+u*sa+v*ca) for u,v in p],fill=c)
    def dia(x,y,s,c):d.polygon([(x-s,y),(x,y-s),(x+s,y),(x,y+s)],fill=c)
    fr(24,C);fr(36,R);fr(170,C);fr(182,N);fr(262,C);fr(274,D);fr(286,R)
    n=38
    for i in range(n):
        x=110+(W-220)*(i+.5)/n
        for y,a in((103,0),(H-103,np.pi)):tri(x,y,34,a,C if i%2 else Y);tri(x,y+(6 if a==0 else -6),15,a,N)
        for y in(222,H-222):dia(x,y,22,R);dia(x,y,10,C)
    m=25
    for i in range(m):
        y=110+(H-220)*(i+.5)/m
        for x,a in((103,-np.pi/2),(W-103,np.pi/2)):tri(x,y,34,a,C if i%2 else Y)
        if 260<y<H-260:
            for x in(222,W-222):dia(x,y,22,R);dia(x,y,10,C)
    for i in range(7):
        for j in range(4):
            x=290+(W-580)*(i+.5)/7;y=290+(H-580)*(j+.5)/4
            for s,c in((150,D),(132,N),(104,C),(94,R),(62,Y),(48,N),(20,C)):dia(x,y,s,c)
            for k in range(4):tri(x+[0,95,0,-95][k],y+[-95,0,95,0][k],16,k*np.pi/2,C)
    for i in range(8):
        for j in range(5):
            x=290+(W-580)*i/7;y=290+(H-580)*j/4
            if 300<x<W-300 and 300<y<H-300:
                for s,c in((40,Y),(24,N),(10,C)):dia(x,y,s,c)
    wool(im,.17,3).save(O+'/rug.png')
def seat():
    W,H=2048,512;im=Image.new('RGB',(W,H),'#5d1a19');d=ImageDraw.Draw(im)
    for y,h,c in((0,40,N),(40,10,C),(462,10,C),(472,40,N),(150,8,C),(354,8,C),(158,196,N)):d.rectangle([0,y,W,y+h-1],fill=c)
    for x in range(0,W,128):
        d.polygon([(x+64,166),(x+124,256),(x+64,346),(x+4,256)],fill=C);d.polygon([(x+64,186),(x+110,256),(x+64,326),(x+18,256)],fill='#7c2420');d.polygon([(x+64,222),(x+86,256),(x+64,290),(x+42,256)],fill=Y)
        for y,s in((100,1),(412,-1)):d.polygon([(x+24,y+30*s),(x+104,y+30*s),(x+64,y-30*s)],fill=C);d.polygon([(x+44,y+24*s),(x+84,y+24*s),(x+64,y-8*s)],fill='#24345a')
    wool(im,.15,2).save(O+'/seat.png')
def door():
    W,H=700,1400;im=Image.new('RGB',(W,H),'#4a2814');d=ImageDraw.Draw(im)
    for y in range(40,H-60,190):
        d.rectangle([40,y,W-40,y+160],fill='#2a1509')
        for x in range(50,W-60,100):
            d.polygon([(x,y+124),(x+50,y+16),(x+100,y+124)],fill='#8f2a22');d.polygon([(x+20,y+124),(x+50,y+58),(x+80,y+124)],fill='#c98f2e');d.polygon([(x+36,y+124),(x+50,y+92),(x+64,y+124)],fill='#1d3a34')
        d.rectangle([40,y+126,W-40,y+140],fill='#2c5f4e');d.rectangle([40,y+146,W-40,y+154],fill='#c9b58c')
    d.rectangle([W//2-4,0,W//2+4,H],fill='#150a05')
    a=np.asarray(im).astype(float);g=np.asarray(Image.fromarray((rng.random((H//40,W//3))*255).astype('uint8')).resize((W,H),Image.BICUBIC)).astype(float)/255
    Image.fromarray((a*(.7+.5*g[...,None])).clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7)).save(O+'/door.png')
def sign():
    from PIL import ImageFont
rug();seat();door()
