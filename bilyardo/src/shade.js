// تظليل واقعي: ظل الكور على القماش وعلى بعضها محسوب بالمعادلة، وعمق الصورة، ووهج اللمبات
import * as T from 'three';
import { R, L, W } from './physics.js';
const v4 = () => ({ value: Array.from({ length: 16 }, () => new T.Vector4()) });
// uC لون الكورة وهل هي مخططة، وuY وuZ محاورها عشان الخط والدايرة البيضا يلفون معها بالانعكاس
export const U = { uRf: { value: 1 }, uC: v4(), uY: v4(), uZ: v4(), uB: { value: Array.from({ length: 16 }, () => new T.Vector4()) }, uN: { value: 16 }, uLp: { value: [new T.Vector3(), new T.Vector3(), new T.Vector3()] }, uLc: { value: new T.Color() }, uAm: { value: new T.Color() }, uSoft: { value: 9 }, uCl: { value: new T.Color() }, uFelt: { value: null }, uLm: { value: null }, uCo: { value: new T.Vector2(0, 1) } };
const COMMON = `
uniform vec4 uB[16];uniform vec3 uLp[3];uniform vec3 uLc,uAm,uCl;uniform float uSoft;uniform vec2 uCo;
// بركة نور اللمبات: كم باقي من الضوء بهالمكان بعد ما تقصه حافة اللمبة. نفس الأرقام بـ tools/light.py
float pool(vec3 p){vec3 a=uLp[0]-p,b=uLp[1]-p,c=uLp[2]-p,d=1./vec3(dot(a,a),dot(b,b),dot(c,c));return dot(smoothstep(vec3(uCo.x),vec3(uCo.y),vec3(a.y,b.y,c.y)*sqrt(d)),d)/(d.x+d.y+d.z);}
float ballAO(vec3 p,vec3 n){float a=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05||l2<b.w*b.w*1.03&&dot(n,d)<0.)continue;float l=sqrt(l2);a*=1.-clamp(dot(n,d)/l,0.,1.)*min(1.,b.w*b.w/l2)*.96;}return a;}
// نفس نتيجة ballAO و ballSh للمبات الثلاث، بدورة وحدة. الكور الموجودة أول القائمة
vec4 ballAll(vec3 p,vec3 n){vec3 r0=normalize(uLp[0]-p),r1=normalize(uLp[1]-p),r2=normalize(uLp[2]-p);vec4 o=vec4(1.);for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float l2=dot(d,d);if(l2>.05)continue;float w2=b.w*b.w;
 if(!(l2<w2*1.03&&dot(n,d)<0.))o.w*=1.-clamp(dot(n,d)/sqrt(l2),0.,1.)*min(1.,w2/l2)*.96;
 if(l2<=.045){vec3 q=-vec3(dot(d,r0),dot(d,r1),dot(d,r2)),h=q*q-(l2-w2),e=-b.w+sqrt(max(vec3(0.),w2-h)),t=-q-sqrt(max(vec3(0.),h));o.xyz*=mix(vec3(1.),smoothstep(vec3(-.12),vec3(1.),1.4*uSoft*e/max(t,vec3(.02))+.25),step(vec3(1e-5),t));}}return o;}
float ballSh(vec3 p,vec3 lp){vec3 rd=normalize(lp-p);float s=1.;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 oc=p-b.xyz;float c2=dot(oc,oc);if(c2>.045)continue;float q=dot(oc,rd),c=c2-b.w*b.w,h=q*q-c;float d=-b.w+sqrt(max(0.,b.w*b.w-h)),t=-q-sqrt(max(0.,h));if(t>0.)s*=smoothstep(-.12,1.,1.4*uSoft*d/t+.25);}return s;}
`;
const V3 = `varying vec3 vW,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
export const clothMat = () => new T.ShaderMaterial({ uniforms: { ...U }, vertexShader: V3, fragmentShader: COMMON + `
uniform sampler2D uFelt,uLm;varying vec3 vW,vN;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float bed=step(vW.y,.0008)*step(.9,n.y);
 vec2 uv=abs(n.y)>.5?vW.xz:(abs(n.x)>abs(n.z)?vW.zy:vW.xy);float dist=distance(cameraPosition,vW);
 // r ارتفاع الشعيرات، وg وb ميلها (مطبوعة وقت التحميل). القراءة الثانية أوسع وملفوفة، عشان ما يبان التكرار
 vec3 t1=texture2D(uFelt,uv*4.2).rgb,t2=texture2D(uFelt,mat2(.8,.6,-.6,.8)*uv*.95+.31).rgb;
 float a1=clamp(1.75-dist*.62,.2,1.),a2=clamp(1.5-dist*.3,.25,.8);
 float fib=(1.+max(t1.r-.47,-.3)*.85*a1)*(1.+(t2.r-.47)*.5*a2);
 vec2 gr=(t1.gb-.502)*a1*.75+(t2.gb-.502)*a2*.12;
 vec3 gn=normalize(n-vec3(gr.x,0.,gr.y)*1.2);float nap=1.+dot(gr,vec2(.82,.57))*1.3;
 // على القماش: ضوء كل لمبة وظل المطاط والجيوب والضوء المرتد مخبوزة ببلندر. ظل الكور حي فوقها
 vec3 k=vec3(1.);float ind=0.;vec4 ba=ballAll(vW,n);
 if(bed>.5){vec2 q=vW.xz/vec2(2.8,1.54)+.5;vec3 m=texture2D(uLm,q).rgb;k=vec3(m.rg,texture2D(uLm,vec2(1.-q.x,q.y)).r);k*=k*.75;ind=m.b*m.b*.06;}
 vec3 dif=vec3(0.),sh=vec3(0.);
 for(int i=0;i<3;i++){vec3 l=uLp[i]-vW;float d2=dot(l,l);l/=sqrt(d2);float s=i==0?ba.x:i==1?ba.y:ba.z,w=max(0.,dot(gn,l)),e=bed>.5?(i==0?k.x:i==1?k.y:k.z)/max(l.y,.3):smoothstep(uCo.x,uCo.y,l.y)/d2;dif+=uLc*(w*e*s);sh+=uLc*(e*s);}
 float ao=ba.w,rail=bed>.5?smoothstep(-.02,.09,min(L_-abs(vW.x),W_-abs(vW.z)))*.5+.5:mix(.22,1.,smoothstep(.004,.036,vW.y)),re=mix(rail,1.,bed*.35);
 float fr=pow(1.-max(0.,dot(n,v)),3.);
 vec3 c=uCl*fib*(dif*re+uLc*ind*ao+(uAm*ao+uLc*.03*mix(.35,1.,ao))*rail)+mix(uCl,vec3(dot(uCl,vec3(.33))),.3)*fr*.62*fib*(sh*re+uAm*ao);
 c*=mix(.72,1.,ao)*clamp(nap,.6,1.6);
 gl_FragColor=vec4(c,1.);}`.replace(/L_/g, L.toFixed(4)).replace(/W_/g, W.toFixed(4)) });

// انعكاس الكور على بعضها: أول كورة يضربها الشعاع، ولونها بإضاءة اللمبات. x..z لون، w تغطية ناعمة الحافة. ao تظليم الشعاع نفسه
const MIRROR = `uniform float uRf;uniform vec4 uC[16],uY[16],uZ[16];
vec4 ballRef(vec3 p,vec3 r,float px,out float ao){ao=1.;float tm=1e5,cv=0.;int id=-1;for(int i=0;i<16;i++){vec4 b=uB[i];if(b.w<=0.)break;vec3 d=b.xyz-p;float q=dot(d,r);if(q<=0.)continue;float l2=dot(d,d),w2=b.w*b.w,h2=l2-q*q;
 if(l2<.05)ao*=1.-q/sqrt(l2)*min(1.,w2/l2)*.96;if(h2>=w2||q>=tm)continue;tm=q;id=i;cv=smoothstep(0.,clamp(q*px,.0004,b.w*.6),b.w-sqrt(h2));}
 if(id<0)return vec4(0.);vec4 b=uB[id],k=uC[id];vec3 o=p-b.xyz;float q=dot(o,r);vec3 h=p+r*(-q-sqrt(max(0.,q*q-dot(o,o)+b.w*b.w))),n=(h-b.xyz)/b.w;
 float ny=abs(dot(n,uY[id].xyz)),nz=abs(dot(n,uZ[id].xyz)),e=clamp(tm*px/b.w,.02,.5);vec3 wh=vec3(.93,.875,.74),c=k.rgb;if(k.w>.5)c=mix(c,wh,smoothstep(.689-e,.689+e,ny));if(k.w>-.5)c=mix(c,wh,smoothstep(.857-e*.5,.857+e*.5,nz));
 float g=smoothstep(-1.,.35,n.y);vec3 li=uAm*3.,gl=vec3(0.),m=reflect(r,n);for(int i=0;i<3;i++){vec3 l=uLp[i]-h;float d2=dot(l,l);l/=sqrt(d2);li+=uLc*.92*max(0.,dot(n,l))/d2;gl+=uLc*smoothstep(.985,.998,dot(m,l));}
 return vec4(c*(li*mix(.22,1.,g)+uCl*uLc*.16*(1.-g))+gl*1.5,cv);}
`;
// كورة: تعكس المكان، وتظلم عند ملامسة القماش وبجنب جاراتها
export function ballMat(map) { const m = new T.MeshPhysicalMaterial({ map, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.025, envMapIntensity: 1, ior: 1.52 });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBw,vBn;').replace('#include <project_vertex>', '#include <project_vertex>\nvBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBw,vBn;\n' + COMMON + MIRROR).replace('#include <opaque_fragment>', `
 {vec3 n=normalize(vBn),v=normalize(cameraPosition-vBw),r=reflect(-v,n);float ao=ballAO(vBw,n);float g=smoothstep(-1.,.35,n.y),pl=mix(1.,pool(vBw),.8);float gao=mix(.22,1.,g)*mix(.45,1.,ao);
 float up=smoothstep(-.75,.12,r.y);vec3 df0=reflectedLight.indirectDiffuse+reflectedLight.directDiffuse,dfl=df0-reflectedLight.directDiffuse*(1.-pl);
 float cr,nv=max(.08,dot(n,v));vec4 rf=vec4(0.);if(uRf>.5)rf=ballRef(vBw,r,distance(cameraPosition,vBw)*.085/nv,cr);else cr=ballAO(vBw,r);
 vec3 bounce=uCl*diffuseColor.rgb*uLc*.16*(1.-g)*ao;
 outgoingLight=dfl*gao+bounce+(outgoingLight-df0)*mix(.3,1.,up)*mix(.35,1.,cr)*(1.-rf.w)+rf.rgb*rf.w*(.115+.86*pow(1.-nv,5.));}
#include <opaque_fragment>`); }; return m; }

// خشب الحواف: العروق تمشي مع طول كل ضلع، وفوقها لكر
export function woodMat(map, o = {}) { if (map) map.wrapS = map.wrapT = T.RepeatWrapping; const m = new T.MeshPhysicalMaterial({ map, roughness: 0.42, clearcoat: 0.85, clearcoatRoughness: 0.09, ...o });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBw,vBn;').replace('#include <project_vertex>', '#include <project_vertex>\nvBw=(modelMatrix*vec4(transformed,1.)).xyz;vBn=normalize(mat3(modelMatrix)*objectNormal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBw,vBn;\n' + COMMON).replace('#include <opaque_fragment>', `{vec3 d0=reflectedLight.directDiffuse,dd=d0*pool(vBw),df=dd+reflectedLight.indirectDiffuse,sp=max(vec3(0.),outgoingLight-d0-reflectedLight.indirectDiffuse);float side=smoothstep(.75,.2,vBn.y);
 df=mix(df,dd+diffuseColor.rgb*vec3(.2,.15,.1),side);sp=mix(sp,vec3(dot(sp,vec3(.33)))*.25,side);sp=sp/(1.+max(sp.r,max(sp.g,sp.b))*1.1);outgoingLight=df+sp;}\n#include <opaque_fragment>`); if (map) s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `{float ax=abs(vBw.x)-${L.toFixed(3)},az=abs(vBw.z)-${W.toFixed(3)};bool lng=az>ax;vec2 q=lng?vec2(vBw.x*.62+(vBw.z>0.?.37:0.),(vBw.z+vBw.y*sign(vBw.z)*-1.)*2.4):vec2(vBw.z*.62+(vBw.x>0.?.61:.13),(vBw.x+vBw.y*sign(vBw.x)*-1.)*2.4);vec4 t=texture2D(map,q);diffuseColor*=t;float mt=abs(ax-az);if(vBn.y>.5)diffuseColor.rgb*=mix(.45,1.,smoothstep(0.,.0016,mt));float un=smoothstep(-.02,-.2,vBw.y);diffuseColor.rgb*=1.-.6*un;}`); }; return m; }

// ---------- عمق ووهج وألوان ----------
const FS = `varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export class Post {
  constructor(gl) { this.gl = gl; const rt = (d, s) => { const t = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: s || 0, depthBuffer: !!d, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); if (d) { t.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType); } return t; };
    this.main = rt(1, 4); this.a = rt(); this.b = rt(); this.g1 = rt(); this.g2 = rt(); this.g3 = rt(); this.g4 = rt(); this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.sc = new T.Scene(); this.sc.add(this.quad); this.quad.frustumCulled = false;
    const m = (u, f) => new T.ShaderMaterial({ uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])), vertexShader: FS, fragmentShader: 'varying vec2 vU;' + f, depthTest: false, depthWrite: false });
    const Z = `uniform sampler2D tD;uniform float n,f,zf,zr;float vz(vec2 u){float d=texture2D(tD,u).r;return n*f/(f-d*(f-n));}float coc(vec2 u){return clamp((vz(u)-zf)/zr,0.,1.);}`;
    this.down = m({ t: null, tD: null, n: 0, f: 0, zf: 0, zr: 1 }, Z + 'uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;gl_FragColor=vec4(min(c,vec3(9.)),coc(vU));}');
    this.blur = m({ t: null, px: new T.Vector2(), r: 9 }, 'uniform sampler2D t;uniform vec2 px;uniform float r;void main(){vec4 c=texture2D(t,vU);float R=c.a*r;vec3 s=c.rgb;float w=1.;if(R>.4)for(int i=1;i<20;i++){float k=float(i),q=sqrt(k/20.)*R,a=k*2.39996;vec4 e=texture2D(t,vU+vec2(cos(a),sin(a))*q*px);float g=smoothstep(q-1.5,q+.5,e.a*r);s+=e.rgb*g;w+=g;}gl_FragColor=vec4(s/w,c.a);}');
    this.bright = m({ t: null }, 'uniform sampler2D t;void main(){vec3 c=texture2D(t,vU).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.1,2.6,l)*min(1.,5./max(l,.01)),1.);}');
    this.gauss = m({ t: null, d: new T.Vector2() }, 'uniform sampler2D t;uniform vec2 d;void main(){vec3 s=texture2D(t,vU).rgb*.196;s+=(texture2D(t,vU+d*1.41).rgb+texture2D(t,vU-d*1.41).rgb)*.297;s+=(texture2D(t,vU+d*3.29).rgb+texture2D(t,vU-d*3.29).rgb)*.0945;s+=(texture2D(t,vU+d*5.2).rgb+texture2D(t,vU-d*5.2).rgb)*.0104;gl_FragColor=vec4(s,1.);}');
    this.fin = m({ t: null, tB: null, tG: null, tH: null, tD: null, n: 0, f: 0, zf: 0, zr: 1, ex: 1, tm: 0, sat: 1.0 }, Z + `uniform sampler2D t,tB,tG,tH;uniform float ex,tm,sat;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
void main(){vec3 c=texture2D(t,vU).rgb;vec4 b=texture2D(tB,vU);vec2 e=vec2(dFdx(vU.x),dFdy(vU.y))*.9;float k=0.;for(int i=0;i<4;i++){k+=smoothstep(.02,.2,coc(vU+(i==1?vec2(-1.,.4)*e:i==2?vec2(.4,1.)*e:i==0?vec2(-.4,-1.)*e:vec2(1.,-.4)*e)));}c=mix(c,b.rgb,k*.25);c+=texture2D(tG,vU).rgb*.1+texture2D(tH,vU).rgb*.16;
 vec2 q=vU-.5;c*=1.-dot(q,q)*.62;c*=ex;float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,sat));c=aces(c);c=pow(c,vec3(1./2.2));c+=(hs(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(c,1.);}`); }
  size(w, h, dpr) { const W_ = Math.round(w * dpr), H_ = Math.round(h * dpr); this.w = W_; this.h = H_; this.main.setSize(W_, H_); const q = k => [Math.max(2, W_ >> k), Math.max(2, H_ >> k)]; this.a.setSize(...q(1)); this.b.setSize(...q(1)); this.g1.setSize(...q(2)); this.g2.setSize(...q(2)); this.g3.setSize(...q(4)); this.g4.setSize(...q(4)); }
  pass(m, to) { this.quad.material = m; this.gl.setRenderTarget(to); this.gl.render(this.sc, this.cam); }
  render(scene, cam, zf, zr, ex, t) { const g = this.gl, s = (m, o) => { for (const k in o) m.uniforms[k].value = o[k]; return m; }, z = { tD: this.main.depthTexture, n: cam.near, f: cam.far, zf, zr }, H2 = this.a.height;
    g.setRenderTarget(this.main); g.render(scene, cam); this.pass(s(this.down, { t: this.main.texture, ...z }), this.a); this.blur.uniforms.px.value.set(1 / this.a.width, 1 / H2); this.pass(s(this.blur, { t: this.a.texture, r: H2 * 0.0135 }), this.b); this.pass(s(this.blur, { t: this.b.texture, r: H2 * 0.0045 }), this.a);
    const G = (a, b, src) => { this.pass(s(this.bright, { t: src }), a); };
    this.pass(s(this.bright, { t: this.a.texture }), this.g1); const bl = (x, y, k) => { this.gauss.uniforms.d.value.set(k / x.width, 0); this.pass(s(this.gauss, { t: x.texture }), y); this.gauss.uniforms.d.value.set(0, k / x.height); this.pass(s(this.gauss, { t: y.texture }), x); }; bl(this.g1, this.g2, 1.4); this.gauss.uniforms.d.value.set(1 / this.g3.width, 0); this.pass(s(this.gauss, { t: this.g1.texture }), this.g3); bl(this.g3, this.g4, 1.3); bl(this.g3, this.g4, 2.2);
    this.pass(s(this.fin, { t: this.main.texture, tB: this.a.texture, tG: this.g1.texture, tH: this.g3.texture, ...z, ex, tm: t % 10 }), null); }
}

// صورة المكان الكاملة: مخزنة بلوغاريتم، ولون القماش ينضاف وقت الفتح
export function envFrom(gl, img, cl, wb) { const w = img.width, h = img.height, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0); const s = g.getImageData(0, 0, w, h).data, o = new Float32Array(w * h * 4), lut = Float32Array.from({ length: 256 }, (_, i) => i ? Math.pow(2, i / 255 * 16 - 9) : 0);
  for (let y = 0; y < h; y++) { const el = (0.5 - (y + 0.5) / h) * Math.PI, dy = Math.sin(el), ce = Math.cos(el); for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, j = ((h - 1 - y) * w + x) * 4; let r = lut[s[i]], gg = lut[s[i + 1]], b = lut[s[i + 2]]; if (dy < 0) { const a = ((x + 0.5) / w - 0.5) * 2 * Math.PI, t = 0.147 / -dy, X = Math.cos(a) * ce * t, Z = Math.sin(a) * ce * t; if (Math.abs(X) < L && Math.abs(Z) < W) { r *= cl.r * 4; gg *= cl.g * 4; b *= cl.b * 4; } } o[j] = r * wb[0]; o[j + 1] = gg * wb[1]; o[j + 2] = b * wb[2]; o[j + 3] = 1; } }
  const t = new T.DataTexture(o, w, h, T.RGBAFormat, T.FloatType); t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.LinearSRGBColorSpace; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; const p = new T.PMREMGenerator(gl), e = p.fromEquirectangular(t); p.dispose(); t.dispose(); return e; }

// ميل شعيرات القماش بالقناتين الثانية والثالثة، ينحسب مرة وحدة
export const nap = im => { const n = im.width, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, n, n), p = d.data, h = new Uint8Array(n * n), g = 4; for (let i = 0; i < n * n; i++) h[i] = p[i * 4]; for (let y = 0, i = 0; y < n; y++) for (let k = 0; k < n; k++, i++) { p[i * 4 + 1] = 128 + h[y * n + (k + g) % n] - h[i]; p[i * 4 + 2] = 128 + h[(y - g + n) % n * n + k] - h[i]; } x.putImageData(d, 0, 0); return c; };
