// لوحة الرسم: قلم وأشكال وسطل. الرسمة قائمة خطوات، وكل جوال يعيد رسمها بنفسه على مقاس 1000×750
// الخطوة: c لون، w عرض، p نقاط، k نوعها (0 قلم، 1 خط، 2 مربع، 3 دائرة، 4 مثلث، 5 نجمة، 6 قلب، 7 سهم، 9 سطل)، f مليان
{
const COL=['#17120f','#e0342b','#1463ff','#4f8a5f','#ffc800','#ff7a00','#8a5a34','#f3ede1','#ffffff','#8d8a86','#ff7bac','#8e44ad','#6ec6ff','#9bd14f','#f2c29b','#7a1f2b'],WID=[7,18,42,11],W=1000,H=750;
const PAL=COL.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))),PACK=PAL.map(([r,g,b])=>(0xff000000|b<<16|g<<8|r)>>>0);
const ctx=cv=>cv.getContext('2d',{willReadFrequently:true});
const near=(r,g,b)=>{let m=1e9,k=0;PAL.forEach((p,i)=>{const d=Math.abs(r-p[0])+Math.abs(g-p[1])+Math.abs(b-p[2]);if(d<m){m=d;k=i}});return k};
// تنظيف أي خطوة توصل من جوال ثاني
const ok=o=>{if(!o||!Array.isArray(o.p))return null;const k=[1,2,3,4,5,6,7,9].includes(o.k)?o.k:0,p=o.p.map(v=>Math.max(0,Math.min(1000,Math.round(+v||0))));
  if(p.length<2||k&&k<9&&p.length!==4||k===9&&p.length!==2)return null;const s={c:Math.abs(o.c|0)%COL.length,w:Math.abs(o.w|0)%3,p};if(k){s.k=k;if(o.f&&k>1&&k<7)s.f=1}return s};

function path(x,k,a,b,c,d){const l=Math.min(a,c),t=Math.min(b,d),w=Math.abs(c-a),h=Math.abs(d-b),X=u=>l+u*w,Y=u=>t+u*h;x.beginPath();
  if(k===1){x.moveTo(a,b);x.lineTo(c,d)}
  if(k===2)x.rect(l,t,w,h);
  if(k===3)x.ellipse(l+w/2,t+h/2,w/2,h/2,0,0,7);
  if(k===4){x.moveTo(X(.5),t);x.lineTo(X(1),Y(1));x.lineTo(l,Y(1));x.closePath()}
  if(k===5){for(let i=0;i<10;i++){const r=i%2?.21:.5,g=-Math.PI/2+i*Math.PI/5;x.lineTo(X(.5+r*1.05*Math.cos(g)),Y(.525+r*1.05*Math.sin(g)))}x.closePath()}
  if(k===6){x.moveTo(X(.5),Y(1));x.bezierCurveTo(X(-.35),Y(.42),X(.12),Y(-.28),X(.5),Y(.22));x.bezierCurveTo(X(.88),Y(-.28),X(1.35),Y(.42),X(.5),Y(1));x.closePath()}
  if(k===7){const g=Math.atan2(d-b,c-a),n=Math.min(90,Math.max(30,Math.hypot(c-a,d-b)*.3));x.moveTo(a,b);x.lineTo(c,d);x.moveTo(c-n*Math.cos(g-.55),d-n*Math.sin(g-.55));x.lineTo(c,d);x.lineTo(c-n*Math.cos(g+.55),d-n*Math.sin(g+.55))}}

// السطل: يوقف عند الخطوط، ويسكّر الفتحات الصغيرة عشان اللون ما يطلع برا الرسمة
const GAP=6,DONE=new WeakMap();
function region(D,sx,sy,fc){const n=W*H,s0=sy*W+sx,base=near(D[s0*4],D[s0*4+1],D[s0*4+2]);if(base===fc)return null;const[R,G,B]=PAL[base];
  const M=new Uint8Array(n);for(let i=0,j=0;i<n;i++,j+=4)if(Math.abs(D[j]-R)+Math.abs(D[j+1]-G)+Math.abs(D[j+2]-B)<40)M[i]=1;M[s0]=1;
  // بُعد كل نقطة عن أقرب خط، لين GAP+1
  const T=new Uint8Array(n),mx=GAP+1;
  for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){if(!M[i])continue;let v=mx;if(y){v=Math.min(v,T[i-W]+1);if(x)v=Math.min(v,T[i-W-1]+1);if(x<W-1)v=Math.min(v,T[i-W+1]+1)}if(x)v=Math.min(v,T[i-1]+1);T[i]=v}
  for(let y=H-1,i=n-1;y>=0;y--)for(let x=W-1;x>=0;x--,i--){if(!M[i])continue;let v=T[i];if(y<H-1){v=Math.min(v,T[i+W]+1);if(x)v=Math.min(v,T[i+W-1]+1);if(x<W-1)v=Math.min(v,T[i+W+1]+1)}if(x<W-1)v=Math.min(v,T[i+1]+1);T[i]=v}
  const L=new Uint8Array(n),Q=new Int32Array(n);let h=0,t=0;
  const spread=(can,lab)=>{while(h<t){const i=Q[h++],x=i%W,l=lab||L[i];if(x&&!L[i-1]&&can(i-1)){L[i-1]=l;Q[t++]=i-1}if(x<W-1&&!L[i+1]&&can(i+1)){L[i+1]=l;Q[t++]=i+1}if(i>=W&&!L[i-W]&&can(i-W)){L[i-W]=l;Q[t++]=i-W}if(i<n-W&&!L[i+W]&&can(i+W)){L[i+W]=l;Q[t++]=i+W}}};
  // أقرب نقطة واسعة من مكان اللمسة
  let st=T[s0]===mx?s0:-1;if(st<0){const V=new Set([s0]),q=[s0];for(let a=0;a<q.length&&a<4000&&st<0;a++){const i=q[a],x=i%W;for(const j of[x?i-1:-1,x<W-1?i+1:-1,i-W,i+W])if(j>=0&&j<n&&M[j]&&!V.has(j)&&Math.abs(j%W-sx)<=GAP*4&&Math.abs((j/W|0)-sy)<=GAP*4){if(T[j]===mx){st=j;break}V.add(j);q.push(j)}}}
  if(st<0){L[s0]=1;Q[t++]=s0;spread(i=>M[i],1)}
  else{L[st]=1;Q[t++]=st;spread(i=>T[i]===mx,1);h=0;for(let i=0;i<n;i++)if(T[i]===mx&&L[i]!==1){L[i]=2;Q[t++]=i}spread(i=>M[i],0)}
  const run=[];for(let i=0;i<n;){if(L[i]!==1){i++;continue}const a=i,e=(i/W|0)*W+W;while(i<e&&L[i]===1)i++;run.push(a,i)}
  // حواف الخطوط الناعمة: نمزجها مع اللون الجديد عشان ما يبقى إطار فاتح
  const hi=[],hc=[],F=PAL[fc],seen=new Uint8Array(n);
  for(let r=0;r<run.length;r+=2)for(let i=run[r];i<run[r+1];i++){if(T[i]>2)continue;const x=i%W,y=i/W|0;
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(L[j]||M[j]||seen[j])continue;seen[j]=1;const p=[D[j*4],D[j*4+1],D[j*4+2]];let be=1e9,bt=1,bl=null;
      PAL.forEach((c,k)=>{if(k===base)return;const v=[c[0]-R,c[1]-G,c[2]-B],u=[p[0]-R,p[1]-G,p[2]-B],q=v[0]*v[0]+v[1]*v[1]+v[2]*v[2],tt=Math.max(0,Math.min(1,(u[0]*v[0]+u[1]*v[1]+u[2]*v[2])/q)),e=Math.abs(u[0]-tt*v[0])+Math.abs(u[1]-tt*v[1])+Math.abs(u[2]-tt*v[2]);if(e<be){be=e;bt=tt;bl=c}});
      if(bt>.97)continue;const m=F.map((f,z)=>Math.round(f+bt*(bl[z]-f)));hi.push(j);hc.push((0xff000000|m[2]<<16|m[1]<<8|m[0])>>>0)}}
  return{run:Int32Array.from(run),hi:Int32Array.from(hi),hc:Uint32Array.from(hc)}}
function fill(cv,s){const x=ctx(cv),im=x.getImageData(0,0,W,H);let z=DONE.get(s);
  if(z===undefined){z=region(im.data,Math.min(W-1,s.p[0]),Math.min(H-1,Math.round(s.p[1]*.75)),s.c);DONE.set(s,z)}
  if(!z)return false;const U=new Uint32Array(im.data.buffer),c=PACK[s.c];for(let i=0;i<z.run.length;i+=2)U.fill(c,z.run[i],z.run[i+1]);for(let i=0;i<z.hi.length;i++)U[z.hi[i]]=z.hc[i];x.putImageData(im,0,0);return true}

// يرسم خطوة وحدة، أو تكملتها من النقطة from
function line(cv,s,from){const x=ctx(cv),p=s.p;if(s.k===9)return fill(cv,s);
  x.strokeStyle=x.fillStyle=COL[s.c]||COL[0];x.lineWidth=WID[s.w]||7;x.lineCap=x.lineJoin='round';
  if(s.k){path(x,s.k,p[0],p[1]*.75,p[2],p[3]*.75);if(s.f)x.fill();x.stroke();return}
  if(p.length<4){x.beginPath();x.arc(p[0],p[1]*.75,x.lineWidth/2,0,7);x.fill();return}
  x.beginPath();const a=Math.max(0,from-2);x.moveTo(p[a],p[a+1]*.75);for(let i=a+2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]*.75);x.stroke()}
function ink(cv,S){const x=ctx(cv);x.fillStyle=COL[7];x.fillRect(0,0,W,H);S.forEach(s=>s&&line(cv,s,0))}
// رسمة جاهزة للعرض بأي مقاس. نحفظ آخرها عشان ما نعيد حسابها مع كل تحديث
const PIC=new Map();
function pic(cv,S){const key=JSON.stringify(S);let o=PIC.get(key);if(!o){o=document.createElement('canvas');o.width=W;o.height=H;ink(o,S);PIC.set(key,o);if(PIC.size>12)PIC.delete(PIC.keys().next().value)}cv.getContext('2d').drawImage(o,0,0,cv.width,cv.height)}
// من نقطتين لشكل: يعدّل المربع والدائرة إذا قريبة من المضبوط، ولمسة وحدة تحط شكل جاهز
function shape(k,a,b,c,d){let dx=c-a,dy=(d-b)*.75;const cl=v=>Math.max(0,Math.min(1000,Math.round(v)));
  if(Math.hypot(dx,dy)<14){if(k===1||k===7)return null;return[a-100,b-133,a+100,b+133].map(cl)}
  const ax=Math.abs(dx),ay=Math.abs(dy),m=Math.max(ax,ay);
  if(k===1||k===7){if(ay<ax*.07)dy=0;else if(ax<ay*.07)dx=0}else if(Math.abs(ax-ay)<m*.15){dx=Math.sign(dx||1)*m;dy=Math.sign(dy||1)*m}
  return[a,b,a+dx,b+dy/.75].map(cl)}
window.INK={COL,WID,ok,ink,line,pic,shape,ctx};
}
