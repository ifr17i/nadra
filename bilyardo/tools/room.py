# يبني المكان ويحسب إضاءته بمحرك Cycles. الاستخدام: python room.py <yard|hall> <مجلد> <preview|bake> [حجم] [عينات]
import bpy, bmesh, sys, math, random, struct, os
from mathutils import Vector, Matrix
kind,O,mode=sys.argv[1:4];SZ=int(sys.argv[4]) if len(sys.argv)>4 else 1024;SPP=int(sys.argv[5]) if len(sys.argv)>5 else 48
random.seed(5);bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';sc.render.threads_mode='FIXED';sc.render.threads=4
X,Y,F,CE=3.6,3.1,-.8,2.15;pi=math.pi
mats={}
def mat(name,build=None,**k):
    if name in mats:return mats[name]
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;p=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');p.inputs['Roughness'].default_value=k.get('r',.9)
    if 'c' in k:p.inputs['Base Color'].default_value=(*k['c'],1)
    if 'e' in k:p.inputs['Emission Color'].default_value=(*k['e'][:3],1);p.inputs['Emission Strength'].default_value=k['e'][3]
    if build:build(nt,p)
    mats[name]=m;return m
def lin(h):return tuple((v/12.92 if v<=.04045 else((v+.055)/1.055)**2.4) for v in(int(h[i:i+2],16)/255 for i in(1,3,5)))
def N(nt,t,**k):
    n=nt.nodes.new('ShaderNode'+t)
    for a,b in k.items():
        if a in n.inputs:n.inputs[a].default_value=b
        else:setattr(n,a,b)
    return n
def out(n,*names):
    for x in names:
        if x in n.outputs:return n.outputs[x]
    return n.outputs[0]
def OC(nt):
    n=N(nt,'Attribute');n.attribute_name='oc';return out(n,'Vector')
def ramp(nt,f,*st):
    r=N(nt,'ValToRGB');cr=r.color_ramp
    while len(cr.elements)<len(st):cr.elements.new(.5)
    for e,(p,c) in zip(cr.elements,st):e.position=p;e.color=(*c,1)
    nt.links.new(f,r.inputs[0]);return r.outputs[0]
def noise(nt,scale,detail=6,rough=.6,vec=None):
    n=N(nt,'TexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=detail;n.inputs['Roughness'].default_value=rough
    v=vec or OC(nt);nt.links.new(v,n.inputs['Vector']);return out(n,'Fac','Factor')
def mixm(nt,a,b,f=None,fac=.5,t='MULTIPLY'):
    n=nt.nodes.new('ShaderNodeMixRGB');n.blend_type=t;n.inputs[0].default_value=fac
    if f:nt.links.new(f,n.inputs[0])
    for i,x in((1,a),(2,b)):
        if isinstance(x,tuple):n.inputs[i].default_value=(*x,1)
        else:nt.links.new(x,n.inputs[i])
    return n.outputs[0]
def bump(nt,p,hs):
    prev=None
    for h,s,d in hs:
        b=N(nt,'Bump');b.inputs['Strength'].default_value=s;b.inputs['Distance'].default_value=d;nt.links.new(h,b.inputs['Height'])
        if prev:nt.links.new(prev,b.inputs['Normal'])
        prev=b.outputs[0]
    nt.links.new(prev,p.inputs['Normal'])
def mud(a,b,c):
    def f(nt,p):
        n1=noise(nt,1.3,5);n2=noise(nt,9,8,.7);n3=noise(nt,70,4,.7)
        mp=N(nt,'Mapping');mp.inputs['Scale'].default_value=(60,60,14);nt.links.new(OC(nt),mp.inputs[0]);st=noise(nt,3,2,.5,mp.outputs[0])
        col=ramp(nt,n1,(.3,lin(a)),(.52,lin(b)),(.75,lin(c)));col=mixm(nt,col,ramp(nt,n2,(.25,(.55,.5,.45)),(.6,(1,1,1))),fac=.75);col=mixm(nt,col,lin('#d9b87c'),ramp(nt,st,(.66,(0,0,0)),(.72,(.5,.5,.5))),t='MIX')
        nt.links.new(col,p.inputs['Base Color']);bump(nt,p,[(n1,.5,.06),(n2,.7,.02),(n3,.5,.004),(st,.3,.004)])
    return f
def wood(a,b,sc_=(1,14,14)):
    def f(nt,p):
        mp=N(nt,'Mapping');mp.inputs['Scale'].default_value=sc_;nt.links.new(OC(nt),mp.inputs[0]);g=noise(nt,3.2,9,.65,mp.outputs[0]);k=noise(nt,14,3,.5,mp.outputs[0]);d=noise(nt,1.5)
        col=ramp(nt,g,(.32,lin(a)),(.68,lin(b)));col=mixm(nt,col,ramp(nt,d,(.3,(.5,.45,.4)),(.65,(1,1,1))),fac=.6);nt.links.new(col,p.inputs['Base Color']);bump(nt,p,[(g,.5,.006),(k,.3,.002)])
    return f
def img(fn,sx=1,sy=1,bs=.25):
    def f(nt,p):
        i=N(nt,'TexImage');i.image=bpy.data.images.load(os.path.abspath(O+'/'+fn));u=N(nt,'UVMap');u.uv_map='tex';mp=N(nt,'Mapping');mp.inputs['Scale'].default_value=(sx,sy,1);nt.links.new(u.outputs[0],mp.inputs[0]);nt.links.new(mp.outputs[0],i.inputs[0]);nt.links.new(i.outputs[0],p.inputs['Base Color']);bump(nt,p,[(noise(nt,8,3),bs,.02),(noise(nt,260,2),.35,.002)])
    return f
objs=[]
def add(me,name,m,loc=(0,0,0),rot=0,bake=1):
    at=me.attributes.new('oc','FLOAT_VECTOR','POINT');q=(random.uniform(-9,9),random.uniform(-9,9),random.uniform(-9,9))
    for i,v in enumerate(me.vertices):at.data[i].vector=(v.co.x+q[0],v.co.y+q[1],v.co.z+q[2])
    if 'tex' not in me.uv_layers:me.uv_layers.new(name='tex')
    o=bpy.data.objects.new(name,me);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(0,0,rot) if not isinstance(rot,tuple) else rot;o.data.materials.clear();o.data.materials.append(m);o['b']=bake;objs.append(o);return o
def bm2(bm,name,smooth=False):
    me=bpy.data.meshes.new(name);bm.normal_update();bm.to_mesh(me);bm.free()
    if smooth:me.shade_smooth()
    return me
def uvbox(me,s=1): # خريطة نقش صندوقية
    u=me.uv_layers.new(name='tex')
    for p in me.polygons:
        n=p.normal;a=max(range(3),key=lambda i:abs(n[i]))
        for li in p.loop_indices:
            c=me.vertices[me.loops[li].vertex_index].co;u.data[li].uv=((c.y,c.z) if a==0 else (c.x,c.z) if a==1 else (c.x,c.y)) if s==1 else ((c.y*s,c.z*s) if a==0 else (c.x*s,c.z*s) if a==1 else (c.x*s,c.y*s))
def box(w,d,h,m,loc,rot=0,bev=.0,seg=2,smooth=False,puff=0,uv=0,name='box',bake=1):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=(w,d,h),verts=bm.verts)
    if puff:
        bmesh.ops.subdivide_edges(bm,edges=bm.edges[:],cuts=5,use_grid_fill=True)
        for v in bm.verts:
            a,b,c=(v.co.x/w*2,v.co.y/d*2,v.co.z/h*2);v.co*=1-puff*.35*(abs(a)**4*abs(b)**4+abs(a)**4*abs(c)**4+abs(b)**4*abs(c)**4)/1.5
            v.co.x*=1+puff*.12*(1-b*b)*(1-c*c);v.co.y*=1+puff*.35*(1-a**4)*(1-c*c);v.co.z*=1+puff*.25*(1-a**4)*(1-b*b)
        smooth=True
    elif bev:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bev,segments=seg,affect='EDGES')
    me=bm2(bm,name,smooth)
    if uv:uvbox(me,uv)
    return add(me,name,m,loc,rot,bake)
def cyl(r1,r2,h,m,loc,rot=0,n=16,bake=1,name='cyl',wob=0):
    bm=bmesh.new();k=7 if wob else 1
    rings=[]
    for j in range(k+1):
        t=j/k;r=r1+(r2-r1)*t;ox,oy=(random.uniform(-wob,wob),random.uniform(-wob,wob)) if wob else(0,0);rings.append([bm.verts.new((ox+math.cos(2*pi*i/n)*r*(1+random.uniform(-wob,wob)*2),oy+math.sin(2*pi*i/n)*r,h*(t-.5))) for i in range(n)])
    for a,b in zip(rings,rings[1:]):
        for i in range(n):bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bm.faces.new(rings[0][::-1]);bm.faces.new(rings[-1]);return add(bm2(bm,name,True),name,m,loc,rot,bake)
def lathe(pts,m,loc,n=20,s=1,bake=1):
    bm=bmesh.new();rs=[[bm.verts.new((math.cos(2*pi*i/n)*r*s,math.sin(2*pi*i/n)*r*s,z*s)) for i in range(n)] for r,z in pts]
    for a,b in zip(rs,rs[1:]):
        for i in range(n):bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    return add(bm2(bm,'lathe',True),'lathe',m,loc,0,bake)
def prism(poly,d,m,mw,bake=1,name='prism'): # شكل مسطح له سماكة: poly بالمستوى (x,z) ويطلع باتجاه -y
    bm=bmesh.new();a=[bm.verts.new((x,0,z)) for x,z in poly];b=[bm.verts.new((x,-d,z)) for x,z in poly];bm.faces.new(b);n=len(poly)
    for i in range(n):bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=add(bm2(bm,name),name,m,(0,0,0),0,bake);o.matrix_world=mw;return o
def light(t,loc,e,c,size=.1,rot=(0,0,0),sy=None,spot=None):
    l=bpy.data.lights.new('l',t);l.energy=e;l.color=c
    if t=='AREA':
        l.size=size
        if sy:l.shape='RECTANGLE';l.size_y=sy
    else:l.shadow_soft_size=size
    if spot:l.spot_size=spot;l.spot_blend=.6
    o=bpy.data.objects.new('l',l);o.location=loc;o.rotation_euler=rot;sc.collection.objects.link(o);return o
# الجدران: كل جدار له مصفوفة، x على طوله و z فوق و -y لداخل الغرفة
WALLS=[Matrix.Translation((0,Y,0)),Matrix.Translation((0,-Y,0))@Matrix.Rotation(pi,4,'Z'),Matrix.Translation((X,0,0))@Matrix.Rotation(-pi/2,4,'Z'),Matrix.Translation((-X,0,0))@Matrix.Rotation(pi/2,4,'Z')];WL=[2*X,2*X,2*Y,2*Y]
def on(w,x,y,z,rz=0):return WALLS[w]@Matrix.Translation((x,-y,z))@Matrix.Rotation(rz,4,'Z')
def put(o,mw):o.matrix_world=mw;return o
def plane(w,h,m,mw,uv=None,sub=1,bake=1,name='plane'):
    bm=bmesh.new();v=[[bm.verts.new((w*(i/sub-.5),0,h*j/sub)) for i in range(sub+1)] for j in range(sub+1)]
    for j in range(sub):
        for i in range(sub):bm.faces.new((v[j][i],v[j][i+1],v[j+1][i+1],v[j+1][i]))
    me=bm2(bm,name);u=me.uv_layers.new(name='tex')
    for l in me.loops:c=me.vertices[l.vertex_index].co;u.data[l.index].uv=(c.x/w+.5,c.z/h)
    o=add(me,name,m,(0,0,0),0,bake);o.matrix_world=mw;return o
H=CE-F
ground=lambda w,d,m,z,uv=0,name='floor':plane(w,d,m,Matrix.Translation((0,-d/2,z))@Matrix.Rotation(-pi/2,4,'X')@Matrix.Scale(1,4) if 0 else Matrix(((1,0,0,0),(0,0,1,-d/2),(0,-1,0,z),(0,0,0,1))),name=name)
def table(cl): # طاولة بديلة عشان ظلها وضوها المنعكس
    w=mat('tw',wood('#2c140a','#6b3417') if kind=='yard' else wood('#0c0e12','#1b1f27'))
    if mode=='pano':cl=mat('neutral',c=(.25,.25,.25),r=1);box(2.57,1.45,.24,w,(0,0,-.09),bev=.02,bake=0);box(2.24,1.12,.02,cl,(0,0,.043),bake=0)
    for x in(-1,1):
        for y in(-1,1):box(.15,.15,.55,w,(x*1,y*.51,-.53),bev=.01,bake=0)
def yard():
    A=mat('mud',mud('#6f4a2a','#8d6238','#a67a4b'));G=mat('gyp',mud('#c9b795','#dccdae','#eadfc6'));WD=mat('wd',wood('#2a1408','#6a3a1b'));LG=mat('log',wood('#3a2110','#7a4d28',(1.2,10,10)));SEAT=mat('seat',img('seat.png',.5,1.55,.5));BR=mat('brass',c=lin('#a87a2c'),r=.35);DK=mat('dark',c=(.008,.006,.005));CLAY=mat('clay',mud('#5a3118','#75421f','#8d5429'))
    PL=mat('pl',mud('#8a6a45','#a3825a','#b8976b'))
    fl=ground(7.2,6.2,PL,F);rg=ground(5.3,3.65,mat('rug',img('rug.png',1,1,.35)),F+.012,name='rug')
    ground(7.2,6.2,LG,CE).matrix_world=Matrix(((1,0,0,0),(0,0,-1,Y),(0,1,0,CE),(0,0,0,1)))
    for i in range(12):cyl(.075,.09,6.3,LG,(-X+.32+i*.6,0,CE-.08+random.uniform(-.015,.015)),(pi/2,0,random.uniform(-.02,.02)),14,wob=.008)
    tri=lambda s:[(-s,-s*.6),(s,-s*.6),(0,s*.75)]
    for w in range(4):
        plane(WL[w],H,A,WALLS[w]@Matrix.Translation((0,0,F)),name='wall')
        if w==0:
            pass
        prism([(-WL[w]/2,0),(WL[w]/2,0),(WL[w]/2,.05),(-WL[w]/2,.05)],.025,G,on(w,0,0,F+1.62));prism([(-WL[w]/2,0),(WL[w]/2,0),(WL[w]/2,.035),(-WL[w]/2,.035)],.02,G,on(w,0,0,F+2.28))
        prism([(-WL[w]/2,0),(WL[w]/2,0),(WL[w]/2,.14),(-WL[w]/2,.14)],.03,CLAY,on(w,0,0,F))
        n=int(WL[w]/.3)
        for i in range(n): # شرفات جبس مدرجة
            x=-WL[w]/2+WL[w]*(i+.5)/n;prism([(x-.12,0),(x+.12,0),(x+.12,.05),(x+.08,.05),(x+.08,.1),(x+.04,.1),(x+.04,.15),(x-.04,.15),(x-.04,.1),(x-.08,.1),(x-.08,.05),(x-.12,.05)],.022,G,on(w,0,0,F+1.67))
        n=int(WL[w]/.62)
        for i in range(n): # مثلثات غائرة
            x=-WL[w]/2+WL[w]*(i+.5)/n
            for dx,z in((-.11,2.05),(.11,2.05),(0,2.2)) if 1 else():
                t=tri(.082);q=[(a+x+dx,b+F+z-.04) for a,b in t];c=[(a*.62+x+dx,b*.62+F+z-.045) for a,b in t];prism(q,.018,G,on(w,0,0,0));prism(c,.0185,mat('hole',c=lin('#1c0f06')),on(w,0,0,0))
    def sofa(w,x,l):
        put(box(l,.68,.17,SEAT,(0,0,0),puff=.5,uv=1),on(w,x,.38,F+.1));k=max(1,round(l/.72))
        for i in range(k):o=put(box(l/k-.03,.17,.44,SEAT,(0,0,0),puff=.8,uv=1),on(w,x-l/2+l*(i+.5)/k,.13,F+.4)@Matrix.Rotation(-.16,4,'X'))
        for s in(-1,1):put(box(.2,.5,.24,SEAT,(0,0,0),puff=.8,uv=1),on(w,x+s*(l/2-.08),.36,F+.31))
    # الوجار: الجدار 2 (قدام اللاعب وقت الكسرة)
    w=2;put(box(1.75,.42,.22,G,(0,0,0),bev=.02),on(w,0,.21,F+.11));put(box(1.5,.2,1.42,G,(0,0,0),bev=.03),on(w,0,.1,F+.9))
    prism([(-.36,0),(.36,0),(.36,.34),(.24,.52),(0,.62),(-.24,.52),(-.36,.34)],.012,DK,on(w,0,.2,F+.22));put(box(.78,.4,.05,CLAY,(0,0,0),bev=.01),on(w,0,.25,F+.235))
    prism([(-.44,0),(-.36,0),(-.36,.34),(-.24,.52),(0,.62),(.24,.52),(.36,.34),(.36,0),(.44,0),(.44,.38),(.3,.6),(0,.72),(-.3,.6),(-.44,.38)],.05,G,on(w,0,.2,F+.22))
    dal=[(0,0),(.085,0),(.098,.03),(.09,.07),(.05,.14),(.036,.19),(.058,.235),(.045,.26),(.012,.3),(.014,.33),(0,.345)];fin=[(.0,0),(.018,0),(.032,.045),(.029,.045),(.015,.006)]
    def dallah(mw,s=1):
        o=lathe(dal,BR,(0,0,0),22,s);o.matrix_world=mw;q=prism([(0,.1*s),(.11*s,.22*s),(.15*s,.25*s),(.07*s,.25*s),(0,.19*s)],.018*s,BR,mw@Matrix.Translation((.05*s,.009*s,0)));h=prism([(0,.06*s),(-.1*s,.08*s),(-.12*s,.2*s),(-.045*s,.24*s),(-.05*s,.22*s),(-.1*s,.19*s),(-.085*s,.1*s),(0,.085*s)],.014*s,BR,mw@Matrix.Translation((-.04*s,.007*s,0)))
    for z in(.98,1.3):
        put(box(1.3,.12,.025,WD,(0,0,0),bev=.004),on(w,0,.27,F+z))
        for i in range(5):
            x=-.5+i*.25
            if z<1.2:dallah(on(w,x,.27,F+z+.012,.4),.62+.12*(i%3))
            else:
                for k in range(2):put(lathe(fin,G,(0,0,0),14,1.5),on(w,x+k*.1-.04,.27,F+z+.012))
    dallah(on(w,-.16,.3,F+.26,.3),.7);dallah(on(w,.14,.3,F+.26,2.6),.55)
    FI=mat('ember',e=(1,.28,.05,9),c=(.1,.02,0))
    for i in range(9):put(box(.07,.05,.03,FI,(0,0,0),bev=.008,bake=0),on(w,random.uniform(-.2,.2),.26+random.uniform(-.07,.07),F+.275,random.random()*3))
    p=on(w,0,.36,F+.45).translation;light('POINT',p,14,(1,.42,.14),.12)
    for x in(-1.98,1.98):sofa(w,x,1.9)
    # الجدار 3: الباب وسدو معلق
    w=3;plane(1.0,2.0,mat('door',img('door.png',1,1,.4)),on(w,0,.05,F));
    for s in(-1,1):put(box(.11,.1,2.08,WD,(0,0,0),bev=.01),on(w,s*.55,.05,F+1.04))
    put(box(1.3,.12,.12,WD,(0,0,0),bev=.01),on(w,0,.06,F+2.1))
    for x in(-1.95,1.95):sofa(w,x,1.95)
    # الجدارين الطويلة: دريشتين بضو القمر، ومساند، وحامل العصي
    MN=mat('moon',e=(.18,.32,.75,.42),c=(0,0,0))
    for w in(0,1):
        for x in(-1.8,1.8):
            plane(.62,.8,MN,on(w,x,.012,F+.78),bake=1)
            for s in(-1,1):put(box(.07,.09,.94,WD,(0,0,0),bev=.008),on(w,x+s*.345,.045,F+1.18));put(box(.78,.09,.07,WD,(0,0,0),bev=.008),on(w,x,.045,F+1.18+s*.435))
            for k in(-.155,0,.155):put(box(.02,.03,.8,WD,(0,0,0)),on(w,x+k,.03,F+1.18))
            for k in(-.2,0,.2):put(box(.62,.03,.02,WD,(0,0,0)),on(w,x,.03,F+1.18+k))
        for x in(-2.35,0,2.35):sofa(w,x,2.1)
    w=0;put(box(.9,.05,.08,WD,(0,0,0),bev=.006),on(w,0,.03,F+1.5));put(box(.9,.05,.08,WD,(0,0,0),bev=.006),on(w,0,.03,F+.92))
    for i in range(6):put(cyl(.015,.007,1.4,mat('cue',wood('#8d5a2a','#d9a765',(9,9,1))),(0,0,0)),on(w,-.35+i*.14,.075,F+1.3))
    w=1;plane(1.35,.72,mat('hang',img('seat.png',1,1,.5)),on(w,0,.02,F+.86))
    # فوانيس على الجدران
    GL=mat('glow',e=(1,.6,.25,16),c=(0,0,0))
    for w,x in((0,-.78),(0,.78),(1,-.95),(1,.95),(3,-.95),(3,.95),(2,-1.15),(2,1.15)):
        m=on(w,x,.1,F+1.42);put(box(.11,.11,.02,BR,(0,0,0)),m@Matrix.Translation((0,0,.11)));put(box(.11,.11,.02,BR,(0,0,0)),m@Matrix.Translation((0,0,-.11)));put(cyl(.028,.028,.13,GL,(0,0,0),bake=0),m);put(box(.03,.1,.02,BR,(0,0,0)),m@Matrix.Translation((0,.05,.16)))
        for a in(-1,1):
            for b in(-1,1):put(box(.012,.012,.22,BR,(0,0,0)),m@Matrix.Translation((a*.045,b*.045,0)))
        light('POINT',(m@Matrix.Translation((0,-.09,0))).translation,11,(1,.6,.28),.06)
    # طاولات القهوة ونخلة بالزاوية
    for x,y,r in((2.35,2.0,.3),(-2.4,-1.95,.1),(-2.4,1.95,-.2)):
        m=Matrix.Translation((x,y,F))@Matrix.Rotation(r,4,'Z');put(box(.72,.44,.045,WD,(0,0,0),bev=.01),m@Matrix.Translation((0,0,.27)))
        for a in(-1,1):
            for b in(-1,1):put(box(.05,.05,.25,WD,(0,0,0)),m@Matrix.Translation((a*.3,b*.16,.125)))
        put(cyl(.17,.18,.014,BR,(0,0,0),n=28),m@Matrix.Translation((.05,0,.3)));dallah(m@Matrix.Translation((-.24,.02,.293)),.85)
        for i in range(5):put(lathe(fin,G,(0,0,0),14,1.1),m@Matrix.Translation((.05+.09*math.cos(i*1.25),.09*math.sin(i*1.25),.307)))
    LF=mat('leaf',c=lin('#2f4a1f'),r=.6);PT=CLAY
    for x,y in((X-.42,-Y+.42),(-X+.42,Y-.42)):
        o=lathe([(0,0),(.14,0),(.2,.2),(.22,.34),(.19,.4),(.17,.38),(0,.36)],PT,(x,y,F),22)
        for i in range(17):
            a=i*2.4;t=.35+.55*(i/17);L_=.95+random.random()*.35;bm=bmesh.new();pv=None
            for j in range(9):
                k=j/8;r_=L_*k*math.sin(t+k*.55);z=L_*k*math.cos(t+k*.75)*1.15;c=Vector((x+math.cos(a)*r_,y+math.sin(a)*r_,F+.38+z));sd=Vector((-math.sin(a),math.cos(a),0))*(.012+.085*math.sin(pi*min(1,k*.9+.08)));v=(bm.verts.new(c-sd-Vector((0,0,.03))),bm.verts.new(c),bm.verts.new(c+sd-Vector((0,0,.03))))
                if pv:bm.faces.new((pv[0],pv[1],v[1],v[0]));bm.faces.new((pv[1],pv[2],v[2],v[1]))
                pv=v
            add(bm2(bm,'leaf',True),'leaf',LF)
    # لمبات الطاولة: ثلاث ثريات خوص
    SH=mat('shade',wood('#7a5424','#c79a55',(30,30,5)))
    for x in(-.72,0,.72):
        lathe([(.035,.2),(.07,.18),(.2,.02),(.205,0),(.198,0),(.19,.02),(.065,.165),(.03,.18)],SH,(x,0,1.18),30);cyl(.004,.004,.8,DK,(x,0,1.78),n=6);o=lathe([(0,0),(.035,.01),(.05,.045),(.035,.085),(.0,.1)],GL,(x,0,1.2),16,bake=0)
        light('SPOT',(x,0,1.2),26,(1,.82,.6),.07,spot=2.05);light('POINT',(x,0,1.17),3,(1,.75,.5),.06)
    table(mat('cloth',c=(.045,.17,.09),r=1))
    return .0
def hall():
    CN=mat('conc',mud('#20242c','#2b303a','#373d48'));FLR=mat('flr',mud('#15171c','#1c1f26','#262a33'));LE=mat('leather',c=lin('#1c2740'),r=.55,build=None);PN=mat('panel',wood('#0f1116','#22262f',(14,14,1)));LED=mat('led',e=(.22,.5,1,26),c=(0,0,0));BLK=mat('blk',c=(.01,.011,.013),r=.5);CH=mat('ch',c=(.25,.27,.3),r=.4)
    ground(7.2,6.2,FLR,F);ground(7.2,6.2,BLK,CE).matrix_world=Matrix(((1,0,0,0),(0,0,-1,Y),(0,1,0,CE),(0,0,0,1)))
    for w in range(4):
        plane(WL[w],H,CN,WALLS[w]@Matrix.Translation((0,0,F)),name='wall');n=int(WL[w]/.12)
        for i in range(n):put(box(.07,.05,.9,PN,(0,0,0),bev=.006),on(w,-WL[w]/2+WL[w]*(i+.5)/n,.025,F+.5))
        put(box(WL[w],.09,.05,BLK,(0,0,0),bev=.006),on(w,0,.045,F+.98));put(box(WL[w]-.3,.02,.018,LED,(0,0,0),bake=0),on(w,0,.075,F+1.02));put(box(WL[w]-.3,.02,.018,LED,(0,0,0),bake=0),on(w,0,.04,CE-.12))
        m=on(w,0,.12,F+1.05);light('AREA',m.translation,17,(.2,.48,1),WL[w]*.85,sy=.03).matrix_world=m@Matrix.Rotation(pi-.5,4,'X');m=on(w,0,.1,CE-.1);light('AREA',m.translation,18,(.2,.48,1),WL[w]*.85,sy=.03).matrix_world=m@Matrix.Rotation(-.55,4,'X')
        for x in(-.29,.29):
            l=WL[w]*.34;k=4;put(box(l,.66,.2,LE,(0,0,0),bev=.03,seg=3,smooth=True),on(w,x*WL[w],.45,F+.26));put(box(l-.06,.55,.14,BLK,(0,0,0)),on(w,x*WL[w],.42,F+.08))
            for i in range(k):put(box(l/k-.012,.16,.42,LE,(0,0,0),puff=.35),on(w,x*WL[w]-l/2+l*(i+.5)/k,.2,F+.56)@Matrix.Rotation(-.12,4,'X'));put(box(l/k-.012,.5,.1,LE,(0,0,0),puff=.4),on(w,x*WL[w]-l/2+l*(i+.5)/k,.5,F+.39))
    for w in(0,1): # حامل عصي
        put(box(.95,.05,1.25,PN,(0,0,0),bev=.01),on(w,0,.03,F+1.75))
        for i in range(6):put(cyl(.015,.007,1.2,mat('cue',wood('#8d5a2a','#d9a765',(9,9,1))),(0,0,0)),on(w,-.35+i*.14,.085,F+1.75))
        light('SPOT',on(w,0,.7,CE-.1).translation,35,(1,.9,.8),.05,spot=1.1).matrix_world=on(w,0,.7,CE-.1)@Matrix.Rotation(-.5,4,'X')
    WM=mat('warm',e=(1,.75,.45,14),c=(0,0,0))
    for x,y in((2.45,1.95),(-2.45,-1.95),(2.45,-1.95),(-2.45,1.95)):
        cyl(.3,.3,.03,CH,(x,y,F+.42),n=36);cyl(.03,.03,.4,BLK,(x,y,F+.21));cyl(.2,.2,.02,BLK,(x,y,F+.01),n=30);cyl(.05,.05,.13,WM,(x,y,F+.5),n=20,bake=0);light('POINT',(x,y,F+.62),2.6,(1,.7,.4),.05)
    for y in(-.24,.24):put(box(2.3,.05,.05,BLK,(0,0,0)),Matrix.Translation((0,y,1.3)));put(box(2.2,.035,.012,mat('white',e=(.85,.93,1,14),c=(0,0,0)),(0,0,0),bake=0),Matrix.Translation((0,y,1.272)));light('AREA',(0,y,1.26),17,(.86,.93,1),2.2,sy=.05)
    for x in(-1,1):
        for y in(-.24,.24):cyl(.004,.004,.85,BLK,(x,y,1.73),n=6)
    table(mat('clothb',c=(.03,.1,.3),r=1));
    for x in(-1,1):put(box(.012,1.25,.012,LED,(0,0,0),bake=0),Matrix.Translation((x*1.285,0,-.045)))
    for y in(-1,1):put(box(2.4,.012,.012,LED,(0,0,0),bake=0),Matrix.Translation((0,y*.725,-.045)));light('AREA',(0,y*.76,-.08),9,(.25,.52,1),2.3,sy=.03)
    # لوحة نيون: مكانها فاضي والنيون ينرسم باللعبة، وهذا ضوها
    for w in(2,3):put(box(2.3,.04,.86,BLK,(0,0,0),bev=.02),on(w,0,.03,F+1.95));light('AREA',on(w,0,.3,F+1.95).translation,20,(.25,.52,1),1.8,sy=.4).matrix_world=on(w,0,.12,F+1.95)@Matrix.Rotation(-pi/2,4,'X')
globals()[kind]()
wd=bpy.data.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=next(n for n in wd.node_tree.nodes if n.type=='BACKGROUND');bg.inputs[0].default_value=(1,.7,.45,1) if kind=='yard' else(.25,.4,1,1);bg.inputs[1].default_value=.02
cy.use_adaptive_sampling=False;cy.max_bounces=5;cy.diffuse_bounces=4;cy.glossy_bounces=2;cy.sample_clamp_indirect=4
sc.view_settings.view_transform='Standard'
def cam(pos,at,fov,w,h):
    c=bpy.data.cameras.new('c');c.sensor_fit='VERTICAL';c.angle=fov;c.clip_start=.02;o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);o.location=pos;d=Vector(at)-Vector(pos);o.rotation_euler=d.to_track_quat('-Z','Y').to_euler();sc.camera=o;sc.render.resolution_x=w;sc.render.resolution_y=h;return c
def render(fn,spp):
    cy.samples=spp;cy.use_denoising=True
    sc.render.filepath=os.path.abspath(fn);bpy.ops.render.render(write_still=True)
if mode=='preview':
    try:sc.view_settings.view_transform='AgX';sc.view_settings.exposure=.6
    except Exception as e:print(e)
    for i,(p,a) in enumerate([((-1.75,0,.55),(.6,0,0)),((-.6,-1.5,.55),(.5,1.2,.1)),((1.7,.6,.6),(-1.5,-.4,.1))]):cam(p,a,1.0,SZ,int(SZ*.75));render(f'{O}/p{kind}{i}.png',SPP)
elif mode=='pano':
    # منظر كامل من فوق الطاولة، ينعكس على الكور
    c=cam((0,0,.2),(1,0,.2),1,SZ,SZ//2);c.type='PANO'
    try:c.panorama_type='EQUIRECTANGULAR'
    except Exception:c.cycles.panorama_type='EQUIRECTANGULAR'
    sc.render.image_settings.file_format='OPEN_EXR';sc.render.image_settings.color_depth='16';render(f'{O}/{kind}-pano.exr',SPP)
elif mode=='glow':
    import numpy as np
    dg=bpy.context.evaluated_depsgraph_get();P=[];C=[];I=[]
    for o in objs:
        if o['b']:continue
        p=next(n for n in o.active_material.node_tree.nodes if n.type=='BSDF_PRINCIPLED');e=p.inputs['Emission Strength'].default_value
        if e<1 or not any(p.inputs['Emission Color'].default_value[:3]):continue
        c=[v*e for v in p.inputs['Emission Color'].default_value[:3]];b=len(P)
        for v in o.data.vertices:q=o.matrix_world@v.co;P.append((q.x,q.z,-q.y));C.append(c)
        o.data.calc_loop_triangles()
        for t in o.data.loop_triangles:I+=[b+i for i in t.vertices]
    with open(f'{O}/{kind}-glow.bin','wb') as f:
        f.write(struct.pack('<II',len(P),len(I)));f.write(np.array([[round(v/4.5*32767) for v in p] for p in P],dtype='<i2').tobytes());f.write(np.array([[min(65535,round(v/32*65535)) for v in p] for p in C],dtype='<u2').tobytes());f.write(b'\0'*((4-f.tell()%4)%4));f.write(np.array(I,dtype='<u4').tobytes())
    print('GLOW',len(P))
else:
    B=[o for o in objs if o['b']];fl=[o for o in B if o.name.startswith(('floor','rug'))];rest=[o for o in B if o not in fl]
    for name,group,size in(('floor',fl,SZ//2 if SZ>2048 else SZ),('walls',rest,SZ)):
        if len(sys.argv)>6 and sys.argv[6]!=name:continue
        bpy.ops.object.select_all(action='DESELECT')
        # بلا أوجه مدفونة بالجدار
        for o in group:o.select_set(True);bpy.context.view_layer.objects.active=o
        for o in group:
            if o.data.users>1:o.data=o.data.copy()
        bpy.ops.object.join();o=bpy.context.view_layer.objects.active;group=[o];me=o.data;l=me.uv_layers.new(name='bake');me.uv_layers.active=l;l.active_render=False
        bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=0,scale_to_bounds=False,correct_aspect=True)
        bpy.ops.uv.select_all(action='SELECT')
        bpy.ops.uv.average_islands_scale();bpy.ops.uv.pack_islands(rotate=True,margin=2.5/size,margin_method='FRACTION' if 'FRACTION' in bpy.ops.uv.pack_islands.get_rna_type().properties['margin_method'].enum_items.keys() else 'SCALED');bpy.ops.object.mode_set(mode='OBJECT')
        im=bpy.data.images.new('bk'+name,size,size,float_buffer=True);im.colorspace_settings.name='Linear Rec.709'
        for o in group:
          for mm in o.data.materials:
            nt=mm.node_tree;n=nt.nodes.get('BK') or nt.nodes.new('ShaderNodeTexImage');n.name='BK';n.image=im;nt.nodes.active=n
            for q in nt.nodes:q.select=q==n
        print('N',[(tuple(round(x,1) for x in p.normal),round((o.matrix_world@p.center).z,2)) for p in me.polygons[:3]]);cy.samples=SPP;cy.use_denoising=False;b=sc.render.bake;b.use_pass_glossy=False;b.use_pass_transmission=False;b.margin=6;b.use_clear=True;b.margin_type='EXTEND'
        bpy.ops.object.bake(type='COMBINED',pass_filter={'EMIT','DIRECT','INDIRECT','DIFFUSE'},margin=6,use_clear=True)
        import numpy as np
        a=np.empty(size*size*4,dtype=np.float32);im.pixels.foreach_get(a);np.save(f'{O}/{kind}-{name}.npy',a.reshape(size,size,4)[::-1,:,:3].astype(np.float16))
        dg=bpy.context.evaluated_depsgraph_get();P=[];U=[];I=[]
        for o in group:
            me=o.data;me.calc_loop_triangles();uv=me.uv_layers['bake'].data;mw=o.matrix_world;mp={}
            for t in me.loop_triangles:
                for li in t.loops:
                    v=me.loops[li].vertex_index;u=uv[li].uv;k=(v,round(u.x,5),round(u.y,5))
                    if k not in mp:mp[k]=len(P);c=mw@me.vertices[v].co;P.append((c.x,c.z,-c.y));U.append((u.x,u.y))
                    I.append(mp[k])
        with open(f'{O}/{kind}-{name}.bin','wb') as f:
            f.write(struct.pack('<II',len(P),len(I)));f.write(np.array([[round(v/4.5*32767) for v in p] for p in P],dtype='<i2').tobytes());f.write(np.array([[min(65535,max(0,round(v*65535))) for v in p] for p in U],dtype='<u2').tobytes());f.write(b'\0'*((4-f.tell()%4)%4));f.write(np.array(I,dtype='<u4').tobytes())
        print('BAKED',name,len(P),len(I)//3)
