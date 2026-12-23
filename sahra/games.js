// قواعد الألعاب. تشتغل في جوال صاحب السهرة بس، وكل لاعب يوصله اللي يخصه هو فقط.
// كل لعبة: rounds(عدد اللاعبين, طويلة؟) ، round(g) ، act(g,لاعب,رسالة) ، timeout(g) ، view(g,لاعب)
{
const D=window.D;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nz=s=>String(s??'').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(w=>w.length>3&&w.startsWith('ال')?w.slice(2):w).join('');
function lev(a,b){let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
const same=(a,b)=>{a=nz(a);b=nz(b);return !!a&&(a===b||(Math.min(a.length,b.length)>=5&&lev(a,b)<=1))};
const clean=(t,n=40)=>String(t??'').replace(/\s+/g,' ').trim().slice(0,n);
const T={shuffle,nz,lev,same,clean};

// E (المحرك) يوفر: phase(طور، ثواني، ننتظر مين) ، award(لاعب، نقاط) ، pub(لاعب) ، pid(رقم) ، take(قائمة، عدد) ، active(g) ، title(لاعب، لقب)
const G=E=>({
draw:{name:'رسّام',color:'#1463ff',ink:'#fff',min:2,desc:'واحد يرسم بجواله، والكل يشوف الرسمة مباشرة ويتسابقون على التخمين.',
  rounds:(n,long)=>Math.min(long?n*2:n,long?20:12),
  round(g){const d=g.d;d.order=(d.order||shuffle(g.A));g.A.forEach(p=>{if(!d.order.includes(p))d.order.push(p)});
    let p;for(let i=0;i<d.order.length;i++){p=d.order.shift();d.order.push(p);if(g.A.includes(p))break}
    Object.assign(d,{dr:p,opts:E.take('draw',3),w:'',feed:[],hit:[],near:{}});E.strokes([]);E.phase('pick',15)},
  begin(g,w){g.d.w=w;E.phase('draw',80)},
  timeout(g){if(g.ph==='pick')this.begin(g,g.d.opts[0]);else if(g.ph==='draw')E.phase('show')},
  act(g,p,a){const d=g.d;
    if(g.ph==='pick'&&p===d.dr&&d.opts[a.i])return this.begin(g,d.opts[a.i]);
    if(g.ph!=='draw'||p===d.dr||d.hit.includes(p))return;
    const t=clean(a.t,30);if(!t)return;
    if(same(t,d.w)){d.hit.push(p);E.award(p,[100,80,65,50,40][d.hit.length-1]||30);E.award(d.dr,25);d.feed.push({x:E.pub(p),ok:1});
      if(E.active(g).every(q=>q===d.dr||d.hit.includes(q)))E.phase('show')}
    else if(lev(nz(t),nz(d.w))<=2&&nz(d.w).length>=4){d.near[p]=t;d.feed.push({x:E.pub(p),near:1})}
    else{delete d.near[p];d.feed.push({x:E.pub(p),t})}
    d.feed=d.feed.slice(-8)},
  view(g,p){const d=g.d,k=p===d.dr||d.hit.includes(p)||g.ph==='show';
    return{dr:E.pub(d.dr),mine:p===d.dr,opts:g.ph==='pick'&&p===d.dr?d.opts:null,w:k?d.w:'',len:g.ph==='draw'?d.w.split(' ').map(w=>w.length):[],hit:d.hit.map(E.pub),iHit:d.hit.includes(p),near:d.near[p]||'',feed:d.feed}}},

lie:{name:'كذّاب',color:'#e0342b',ink:'#fff',min:2,desc:'معلومة غريبة ناقصة كلمة. اكتب كذبة تنصدق، وبعدها اكتشف الجواب الصحيح بين كذبات ربعك.',
  rounds:(n,long)=>long?8:4,
  round(g){const[q]=E.take('lie',1);g.d={q:q[0],real:q[1],house:q[2],more:q[3],lies:{},bad:{},opts:[],pick:{}};E.phase('write',75,g.A)},
  timeout(g){const d=g.d;
    if(g.ph==='write'){const m=[{t:d.real,by:[],real:1}];
      for(const p in d.lies){const o=m.find(o=>same(o.t,d.lies[p]));o?o.by.push(p):m.push({t:d.lies[p],by:[p]})}
      for(const h of d.house)if(m.length<4&&!m.some(o=>same(o.t,h)))m.push({t:h,by:[]});
      d.opts=shuffle(m);return E.phase('pick',45,g.A)}
    if(g.ph==='pick'){for(const p in d.pick){const o=d.opts[d.pick[p]];if(o.real)E.award(p,100);else o.by.forEach(b=>b!==p&&E.award(b,50))}
      E.phase('show')}},
  act(g,p,a){const d=g.d;
    if(g.ph==='write'){const t=clean(a.t);if(!nz(t))return;if(same(t,d.real)){d.bad[p]=1;return}delete d.bad[p];d.lies[p]=t;E.done(p)}
    else if(g.ph==='pick'){const o=d.opts[a.i];if(!o||o.by.includes(p)||p in d.pick)return;d.pick[p]=a.i;E.done(p)}},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,bad:!!d.bad[p],my:d.lies[p]||'',more:s?d.more:'',real:s?d.real:'',
    opts:g.ph==='write'?[]:d.opts.map((o,i)=>({t:o.t,own:o.by.includes(p),...(s?{real:o.real?1:0,by:o.by.map(E.pub),pk:Object.keys(d.pick).filter(q=>d.pick[q]===i).map(E.pub)}:{})}))}}},

who:{name:'مين فينا',color:'#ff7a00',ink:'#1a0d00',min:3,desc:'سؤال عن واحد فيكم، والكل يصوّت بالسر. وبالنهاية كل واحد يطلع بألقابه.',
  rounds:(n,long)=>long?12:6,
  round(g){g.d={q:E.take('who',1)[0],vote:{}};E.phase('vote',30,g.A)},
  timeout(g){if(g.ph!=='vote')return;const d=g.d,c={};Object.values(d.vote).forEach(p=>c[p]=(c[p]||0)+1);
    const mx=Math.max(0,...Object.values(c));d.c=c;d.top=Object.keys(c).filter(p=>c[p]===mx);
    for(const p in d.vote)if(d.top.includes(d.vote[p]))E.award(p,50);
    if(d.top.length===1&&mx>=2)E.title(d.top[0],d.q);E.phase('show')},
  act(g,p,a){const t=E.pid(a.x);if(g.ph!=='vote'||!g.A.includes(t)||g.d.vote[p])return;g.d.vote[p]=t;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,can:g.A.map(E.pub),my:d.vote[p]?E.pub(d.vote[p]):0,...(s?{c:Object.keys(d.c).map(q=>({x:E.pub(q),n:d.c[q]})).sort((a,b)=>b.n-a.n),top:d.top.map(E.pub)}:{})}}},

mind:{name:'توارد',color:'#0a7f86',ink:'#fff',min:3,desc:'يطلع سؤال مثل "اذكر فاكهة صفراء"، وتكتب الجواب اللي تتوقع ربعك بيكتبونه. كل ما تشابهت أجوبتكم زادت نقاطكم، واللي يجاوب لحاله ما ياخذ شي.',
  rounds:(n,long)=>long?10:5,
  round(g){g.d={q:E.take('mind',1)[0],a:{},gr:[]};E.phase('write',35,g.A)},
  timeout(g){if(g.ph!=='write')return;const d=g.d;for(const p in d.a){const o=d.gr.find(o=>same(o.t,d.a[p]));o?o.by.push(p):d.gr.push({t:d.a[p],by:[p]})}
    d.gr.sort((a,b)=>b.by.length-a.by.length);E.phase('show')},
  pts(g,o){const n=o.by.length,mx=Math.max(...g.d.gr.map(o=>o.by.length));return n<2?0:n*20+(n===mx?20:0)},
  act(g,p,a){const d=g.d;
    if(g.ph==='write'){const t=clean(a.t,25);if(!nz(t))return;d.a[p]=t;E.done(p)}
    else if(g.ph==='show'&&Array.isArray(a.m)&&E.isHost(p)){const[i,j]=a.m;if(i!==j&&d.gr[i]&&d.gr[j]){d.gr[i].by.push(...d.gr[j].by);d.gr.splice(j,1);d.gr.sort((a,b)=>b.by.length-a.by.length)}}},
  // النقاط تنحسب عند الانتقال، عشان يقدر صاحب السهرة يدمج الأجوبة المتشابهة قبلها
  leave(g){g.d.gr.forEach(o=>{const n=this.pts(g,o);if(n)o.by.forEach(p=>E.award(p,n))})},
  view(g,p){const d=g.d;return{q:d.q,my:d.a[p]||'',gr:g.ph==='show'?d.gr.map(o=>({t:o.t,by:o.by.map(E.pub),n:this.pts(g,o)})):[]}}},

flash:{name:'برق',color:'#ffd200',ink:'#1a1600',min:2,desc:'تحديات سرعة قصيرة، وكل جولة شكل: ردة فعل، وعدّ، وتوقيت، وتركيز.',
  rounds:(n,long)=>long?10:5,
  round(g){const types=['react','stop','dots','color','order','tap'];if(!g.bag||!g.bag.length)g.bag=shuffle(types);
    g.d={type:g.bag.pop(),seed:Math.floor(Math.random()*1e9),res:{}};E.phase('ready',5)},
  timeout(g){const d=g.d;if(g.ph==='ready')return E.phase('go',{react:12,stop:16,dots:14,color:25,order:25,tap:9}[d.type],g.A);
    if(g.ph==='go'){d.rank=Object.keys(d.res).filter(p=>d.res[p]!=null).sort((a,b)=>d.res[a]-d.res[b]);
      let last=null,pos=0;d.pt={};d.rank.forEach((p,i)=>{if(d.res[p]!==last){pos=i;last=d.res[p]}d.pt[p]=[100,80,60,45,35,25][pos]||15;E.award(p,d.pt[p])});E.phase('show')}},
  act(g,p,a){if(g.ph!=='go'||p in g.d.res)return;let v=a.v;v=typeof v==='number'&&isFinite(v)?v:null;
    if(v!=null&&g.d.type==='react'&&v<90)v=null;g.d.res[p]=v;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{type:d.type,seed:g.ph==='ready'?0:d.seed,sent:p in d.res,rank:s?[...d.rank.map(q=>({x:E.pub(q),v:d.res[q],n:d.pt[q]})),...g.A.filter(q=>!d.rank.includes(q)).map(q=>({x:E.pub(q),v:null,n:0}))]:[]}}},

sus:{name:'الكلمة المشبوهة',color:'#5b2bd9',ink:'#fff',min:3,desc:'كلكم عندكم نفس الكلمة إلا واحد كلمته قريبة منها، وهو نفسه ما يدري. مين المشبوه؟',
  rounds:(n,long)=>long?6:3,
  round(g){const w=shuffle(E.take('sus',1)[0]);g.d={w,odd:shuffle(g.A)[0],order:shuffle(g.A),vote:{}};E.phase('talk')},
  timeout(g){const d=g.d;if(g.ph==='talk')return E.phase('vote',45,g.A);if(g.ph!=='vote')return;
    const c={};Object.values(d.vote).forEach(p=>c[p]=(c[p]||0)+1);const mx=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(p=>c[p]===mx);
    d.c=c;d.caught=top.length===1&&top[0]===d.odd;const right=Object.keys(d.vote).filter(p=>d.vote[p]===d.odd&&p!==d.odd);
    right.forEach(p=>E.award(p,d.caught?100:50));if(!d.caught)E.award(d.odd,150);E.phase('show')},
  act(g,p,a){const t=E.pid(a.x);if(g.ph!=='vote'||!g.A.includes(t)||t===p||g.d.vote[p])return;g.d.vote[p]=t;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{w:g.A.includes(p)?d.w[p===d.odd?1:0]:'',order:d.order.map(E.pub),can:g.A.filter(q=>q!==p).map(E.pub),my:d.vote[p]?E.pub(d.vote[p]):0,
    ...(s?{odd:E.pub(d.odd),ws:d.w,caught:d.caught,votes:Object.keys(d.vote).map(q=>[E.pub(q),E.pub(d.vote[q])])}:{})}}}
});
window.GAMES=G;window.GT=T;
}
