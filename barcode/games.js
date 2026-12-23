// قواعد الألعاب. تشتغل في جوال صاحب السهرة بس، وكل لاعب يوصله اللي يخصه هو فقط.
// كل لعبة: round(g) تبدأ جولة ، act(g,لاعب,رسالة) ، timeout(g) ، view(g,لاعب)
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
draw:{name:'رسّام',min:2,desc:'واحد يرسم بجواله، والكل يشوف الرسمة مباشرة ويتسابقون على التخمين.',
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

lie:{name:'كذّاب',min:2,desc:'معلومة غريبة ناقصة كلمة. اكتب كذبة تنصدق، وبعدها اكتشف الجواب الصحيح بين كذبات ربعك.',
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

who:{name:'مين فينا',min:3,desc:'سؤال عن واحد فيكم، والكل يصوّت بالسر. وبالنهاية كل واحد يطلع بألقابه.',
  round(g){g.d={q:E.take('who',1)[0],vote:{}};E.phase('vote',30,g.A)},
  timeout(g){if(g.ph!=='vote')return;const d=g.d,c={};Object.values(d.vote).forEach(p=>c[p]=(c[p]||0)+1);
    const mx=Math.max(0,...Object.values(c));d.c=c;d.top=Object.keys(c).filter(p=>c[p]===mx);
    for(const p in d.vote)if(d.top.includes(d.vote[p]))E.award(p,50);
    if(d.top.length===1&&mx>=2)E.title(d.top[0],d.q);E.phase('show')},
  act(g,p,a){const t=E.pid(a.x);if(g.ph!=='vote'||!g.A.includes(t)||g.d.vote[p])return;g.d.vote[p]=t;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,can:g.A.map(E.pub),my:d.vote[p]?E.pub(d.vote[p]):0,...(s?{c:Object.keys(d.c).map(q=>({x:E.pub(q),n:d.c[q]})).sort((a,b)=>b.n-a.n),top:d.top.map(E.pub)}:{})}}},

mind:{name:'توارد',min:3,desc:'يطلع سؤال مثل "اذكر فاكهة صفراء"، وتكتب الجواب اللي تتوقع ربعك بيكتبونه. كل ما تشابهت أجوبتكم زادت نقاطكم، واللي يجاوب لحاله ما ياخذ شي.',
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

flash:{name:'برق',min:2,desc:'تحديات سرعة قصيرة، وكل جولة شكل: ردة فعل، وعدّ، وتوقيت، وتركيز.',
  round(g){const types=['react','stop','dots','color','order','tap'];if(!g.bag||!g.bag.length)g.bag=shuffle(types);
    g.d={type:g.bag.pop(),seed:Math.floor(Math.random()*1e9),res:{}};E.phase('ready',5)},
  timeout(g){const d=g.d;if(g.ph==='ready')return E.phase('go',{react:12,stop:16,dots:14,color:25,order:25,tap:9}[d.type],g.A);
    if(g.ph==='go'){d.rank=Object.keys(d.res).filter(p=>d.res[p]!=null).sort((a,b)=>d.res[a]-d.res[b]);
      let last=null,pos=0;d.pt={};d.rank.forEach((p,i)=>{if(d.res[p]!==last){pos=i;last=d.res[p]}d.pt[p]=[100,80,60,45,35,25][pos]||15;E.award(p,d.pt[p])});E.phase('show')}},
  act(g,p,a){if(g.ph!=='go'||p in g.d.res)return;let v=a.v;v=typeof v==='number'&&isFinite(v)?v:null;
    if(v!=null&&g.d.type==='react'&&v<90)v=null;g.d.res[p]=v;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{type:d.type,seed:g.ph==='ready'?0:d.seed,sent:p in d.res,rank:s?[...d.rank.map(q=>({x:E.pub(q),v:d.res[q],n:d.pt[q]})),...g.A.filter(q=>!d.rank.includes(q)).map(q=>({x:E.pub(q),v:null,n:0}))]:[]}}},

sus:{name:'الكلمة المشبوهة',min:3,desc:'كلكم عندكم نفس الكلمة إلا واحد كلمته قريبة منها، وهو نفسه ما يدري. مين المشبوه؟',
  round(g){const w=shuffle(E.take('sus',1)[0]);g.d={w,odd:shuffle(g.A)[0],order:shuffle(g.A),vote:{}};E.phase('talk')},
  timeout(g){const d=g.d;if(g.ph==='talk')return E.phase('vote',45,g.A);if(g.ph!=='vote')return;
    const c={};Object.values(d.vote).forEach(p=>c[p]=(c[p]||0)+1);const mx=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(p=>c[p]===mx);
    d.c=c;d.caught=top.length===1&&top[0]===d.odd;const right=Object.keys(d.vote).filter(p=>d.vote[p]===d.odd&&p!==d.odd);
    right.forEach(p=>E.award(p,d.caught?100:50));if(!d.caught&&mx)E.award(d.odd,150);E.phase('show')},
  act(g,p,a){const t=E.pid(a.x);if(g.ph!=='vote'||!g.A.includes(t)||t===p||g.d.vote[p])return;g.d.vote[p]=t;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{w:g.A.includes(p)?d.w[p===d.odd?1:0]:'',order:d.order.filter(q=>g.A.includes(q)).map(E.pub),can:g.A.filter(q=>q!==p).map(E.pub),my:d.vote[p]?E.pub(d.vote[p]):0,
    ...(s?{odd:E.pub(d.odd),ws:d.w,caught:d.caught,votes:Object.keys(d.vote).map(q=>[E.pub(q),E.pub(d.vote[q])])}:{})}}},

nadra:{name:'النادرة',min:2,desc:'سؤال كورة له أجوبة كثيرة. جاوب بشي صح ما يخطر على بال ربعك: كل ما كان جوابك أندر زادت نقاطك.',
  round(g){g.d={q:E.take('nadra',1)[0],a:{},no:{},ask:{},ok:{}};E.phase('write',45,g.A)},
  timeout(g){if(g.ph!=='write')return;const d=g.d,c={};Object.values(d.a).forEach(i=>c[i]=(c[i]||0)+1);d.pt={};
    for(const p in d.a){const t=NADRA.tier(d.q.a[d.a[p]].p),b=c[d.a[p]]===1?20:0;d.pt[p]=[t,b];E.award(p,t+b)}E.phase('show')},
  act(g,p,a){const d=g.d;
    if(g.ph==='show'){const q=E.pid(a.ok);if(E.isHost(p)&&q&&d.no[q]&&!(q in d.a)&&!d.ok[q]){d.ok[q]=1;E.award(q,50)}return}
    if(g.ph!=='write'||g.ok.includes(p))return;
    const hit=i=>{d.a[p]=i;delete d.ask[p];E.done(p)},miss=t=>{delete d.ask[p];(d.no[p]=d.no[p]||[]).push(t);if(d.no[p].length>1)E.done(p)};
    if(d.ask[p]&&'i' in a){d.ask[p].c.includes(a.i)?hit(a.i):miss(d.ask[p].t);return}
    const t=clean(a.t,40);if(!nz(t))return;const m=NADRA.match(t,d.q);
    if(m.k==='hit')hit(m.i);else if(m.k==='multi')d.ask[p]={t,c:m.c};else miss(t)},
  view(g,p){const d=g.d,s=g.ph==='show',A=d.q.a;return{q:d.q.q,my:p in d.a?{t:A[d.a[p]].n,n:NADRA.tier(A[d.a[p]].p)}:null,no:d.no[p]||[],ask:d.ask[p]?{t:d.ask[p].t,o:d.ask[p].c.map(i=>({i,t:A[i].n}))}:null,
    ...(s?{res:g.A.map(q=>({x:E.pub(q),t:q in d.a?A[d.a[q]].n:'',pt:d.pt[q]||null,no:d.no[q]||[],ok:!!d.ok[q]})).sort((a,b)=>(b.pt?b.pt[0]+b.pt[1]:0)-(a.pt?a.pt[0]+a.pt[1]:0)),
      all:A.map((o,i)=>({t:o.n,n:NADRA.tier(o.p),by:Object.keys(d.a).filter(q=>d.a[q]===i).map(E.pub)})).sort((a,b)=>b.n-a.n)}:{})}}},

race:{name:'سباق القوائم',min:2,desc:'تطلع قائمة، وكل واحد يكتب من جواله أكثر أجوبة يقدر عليها قبل ما يخلص الوقت. واللي ما كتبه غيرك نقاطه دبل.',
  round(g){const c=E.cat(),l=E.take('race',1,c?r=>r.c===c:null)[0];g.d={k:D.race.indexOf(l),f:{},no:{},last:{}};E.phase('write',60)},
  timeout(g){if(g.ph!=='write')return;const d=g.d,c={};Object.values(d.f).flat().forEach(n=>c[n]=(c[n]||0)+1);d.pt={};
    for(const p in d.f){d.pt[p]=d.f[p].reduce((a,n)=>a+(c[n]===1?20:10),0);E.award(p,d.pt[p])}E.phase('show')},
  act(g,p,a){const d=g.d,l=D.race[d.k];if(g.ph!=='write')return;const t=clean(a.t,40);if(!nz(t))return;const n=RACE.find(t,l),f=d.f[p]=d.f[p]||[];
    if(n==='multi')d.last[p]=[2,t];else if(!n)d.last[p]=[0,t];else if(f.includes(n))d.last[p]=[3,n];else{f.push(n);d.last[p]=[1,n]}},
  view(g,p){const d=g.d,l=D.race[d.k],s=g.ph==='show';return{q:l.t,c:l.c,n:l.names.length,my:d.f[p]||[],last:d.last[p]||null,
    ...(s?{res:g.A.map(q=>({x:E.pub(q),n:(d.f[q]||[]).length,pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt),all:l.names.map(n=>({t:n,by:Object.keys(d.f).filter(q=>d.f[q].includes(n)).map(E.pub)}))}:{cnt:g.A.map(q=>[E.pub(q),(d.f[q]||[]).length])})}}},

emoji:{name:'فك الإيموجي',min:2,desc:'إيموجيات ورا بعض، ووراها فلم أو أكلة أو نادي. أول من يفكها ياخذ أكثر.',
  round(g){const[q]=E.take('emoji',1);g.d={e:q[0],a:q[1].split('|'),k:q[2],hit:[],no:{},near:{}};E.phase('write',45)},
  timeout(g){if(g.ph==='write')E.phase('show')},
  act(g,p,a){const d=g.d;if(g.ph!=='write'||d.hit.includes(p))return;const t=clean(a.t,30);if(!nz(t))return;
    if(d.a.some(w=>same(w,t))){d.hit.push(p);E.award(p,[100,80,65,50,40][d.hit.length-1]||30);if(E.active(g).every(q=>d.hit.includes(q)))E.phase('show')}
    else{d.no[p]=t;d.near[p]=d.a.some(w=>nz(w).length>=4&&lev(nz(w),nz(t))<=2)}},
  view(g,p){const d=g.d;return{e:d.e,k:d.k,hit:d.hit.map(E.pub),iHit:d.hit.includes(p),no:d.no[p]||'',near:!!d.near[p],a:g.ph==='show'||d.hit.includes(p)?d.a[0]:''}}},

tf:{name:'صح ولا خطأ',min:2,desc:'معلومة وحدة، وضغطة وحدة. اللي يجاوب صح وأسرع ياخذ أكثر.',
  round(g){const[q]=E.take('tf',1);g.d={q:q[0],a:q[1],more:q[2],v:[]};E.phase('pick',15,g.A)},
  timeout(g){if(g.ph!=='pick')return;const d=g.d;let n=0;d.pt={};d.v.forEach(([p,i])=>{if(i===d.a){d.pt[p]=[100,80,65,50][n++]||40;E.award(p,d.pt[p])}});E.phase('show')},
  act(g,p,a){if(g.ph!=='pick'||![0,1].includes(a.i)||g.d.v.some(v=>v[0]===p))return;g.d.v.push([p,a.i]);E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show',m=d.v.find(v=>v[0]===p);return{q:d.q,my:m?m[1]:-1,...(s?{a:d.a,more:d.more,res:g.A.map(q=>{const v=d.v.find(v=>v[0]===q);return{x:E.pub(q),i:v?v[1]:-1,pt:d.pt[q]||0}}).sort((a,b)=>b.pt-a.pt)}:{})}}},

near:{name:'الأقرب',min:2,desc:'سؤال جوابه رقم، وما أحد يعرفه بالضبط. الأقرب ياخذ أكثر، واللي يصيبه بالضبط له 50 زيادة.',
  round(g){const[q]=E.take('near',1);g.d={q:q[0],a:q[1],u:q[2],v:{}};E.phase('write',35,g.A)},
  timeout(g){if(g.ph!=='write')return;const d=g.d,k=Object.keys(d.v).sort((a,b)=>Math.abs(d.v[a]-d.a)-Math.abs(d.v[b]-d.a));let last=null,pos=0;d.pt={};
    k.forEach((p,i)=>{const e=Math.abs(d.v[p]-d.a);if(e!==last){pos=i;last=e}d.pt[p]=([100,70,50,30][pos]||10)+(e===0?50:0);E.award(p,d.pt[p])});E.phase('show')},
  act(g,p,a){if(g.ph!=='write')return;const n=parseFloat(String(a.t??'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace('٫','.').replace(/[,،٬\s]/g,''));if(!isFinite(n)||Math.abs(n)>1e12)return;g.d.v[p]=n;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,u:d.u,my:p in d.v?d.v[p]:null,...(s?{a:d.a,res:g.A.map(q=>({x:E.pub(q),v:q in d.v?d.v[q]:null,pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

order:{name:'رتّبها',min:2,desc:'أربعة أشياء ملخبطة: الأكبر، أو الأقدم، أو الأسرع. اضغطها بالترتيب الصح.',
  round(g){const[q]=E.take('order',1);g.d={q:q[0],a:q[1],sh:shuffle(q[1]),v:{}};if(g.d.sh.every((x,i)=>x===q[1][i]))g.d.sh.reverse();E.phase('pick',40,g.A)},
  timeout(g){if(g.ph!=='pick')return;const d=g.d;d.pt={};for(const p in d.v){const n=d.v[p].filter((x,i)=>d.sh[x]===d.a[i]).length;d.pt[p]=n*20+(n===4?20:0);E.award(p,d.pt[p])}E.phase('show')},
  act(g,p,a){const o=a.o;if(g.ph!=='pick'||p in g.d.v||!Array.isArray(o)||o.length!==4||new Set(o).size!==4||!o.every(i=>[0,1,2,3].includes(i)))return;g.d.v[p]=o;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,sh:d.sh,my:!!d.v[p],...(s?{a:d.a,res:g.A.map(q=>({x:E.pub(q),o:(d.v[q]||[]).map((x,i)=>d.sh[x]===d.a[i]?1:0),pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

know:{name:'تعرفني؟',min:3,desc:'كل جولة على واحد منكم: يختار بالسر بين شيئين، والباقين يتوقعون وش اختار.',
  round(g){const d=g.d;d.or=d.or||shuffle(g.A);g.A.forEach(p=>{if(!d.or.includes(p))d.or.push(p)});let p;for(let i=0;i<d.or.length;i++){p=d.or.shift();d.or.push(p);if(g.A.includes(p))break}
    Object.assign(d,{h:p,o:shuffle(E.take('know',1)[0]),v:{},pt:{}});E.phase('vote',30,g.A)},
  timeout(g){if(g.ph!=='vote')return;const d=g.d;if(d.h in d.v){let n=0;for(const p in d.v)if(p!==d.h&&d.v[p]===d.v[d.h]){d.pt[p]=50;E.award(p,50);n++}if(n){d.pt[d.h]=n*20;E.award(d.h,n*20)}}E.phase('show')},
  act(g,p,a){if(g.ph!=='vote'||![0,1].includes(a.i)||p in g.d.v)return;g.d.v[p]=a.i;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{h:E.pub(d.h),mine:p===d.h,o:d.o,my:p in d.v?d.v[p]:-1,...(s?{a:d.h in d.v?d.v[d.h]:-1,res:g.A.filter(q=>q!==d.h).map(q=>({x:E.pub(q),i:q in d.v?d.v[q]:-1,pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt),hp:d.pt[d.h]||0}:{})}}},

tel:{name:'تلفون خربان',min:3,one:1,desc:'اكتب جملة، واللي بعدك يرسمها، واللي بعده يخمن الرسمة، وهكذا. وبالنهاية تشوفون وش صار بجملتك.',
  // كل لاعب يبدأ دفتر، والدفاتر تدور: جملة، رسمة، تخمين… لين يخلص الدور
  round(g){const o=shuffle(g.A),n=o.length;g.d={o,S:Math.min(7,n%2?n:n-1),s:-1,bk:o.map(()=>[]),lk:{},b:0,i:1,ok:{}};this.step(g)},
  step(g){const d=g.d;d.s++;if(d.s>=d.S)return E.phase('show');E.phase('s'+d.s,d.s%2?90:d.s?45:60,g.A)},
  at(g,p){return(g.d.o.indexOf(p)+g.d.s)%g.d.o.length},
  timeout(g){const d=g.d;if(g.ph==='show')return;d.o.forEach(p=>{const b=d.bk[this.at(g,p)];if(!b[d.s])b[d.s]=d.s%2?{p,s:[]}:{p,t:d.s?'ما عرفتها':shuffle(D.tel)[0]}});this.step(g)},
  act(g,p,a){const d=g.d;
    if(g.ph==='show'){const k=d.b+'-'+d.i,it=d.bk[d.b][d.i-1];
      if(a.lk&&it.p!==p){const l=d.lk[k]=d.lk[k]||[];if(!l.includes(p)){l.push(p);E.award(it.p,10)}}
      if(a.nx&&E.isHost(p)){if(d.i<d.S)d.i++;else if(d.b<d.bk.length-1){d.b++;d.i=1}
        const b=d.bk[d.b];if(d.i===d.S&&!(d.b in d.ok)){d.ok[d.b]=same(b[0].t,b[d.S-1].t);if(d.ok[d.b])b.forEach(e=>E.award(e.p,50))}}
      return}
    if(!d.o.includes(p))return;const b=d.bk[this.at(g,p)];if(b[d.s])return;
    if(d.s%2){if(!Array.isArray(a.s))return;let n=0;const s=[];for(const k of a.s.slice(0,500)){if(!k||!Array.isArray(k.p))continue;const q=k.p.slice(0,8000-n).map(v=>Math.max(0,Math.min(1000,Math.round(+v||0))));n+=q.length;if(q.length>1)s.push({c:Math.abs(k.c|0)%8,w:Math.abs(k.w|0)%3,p:q})}b[d.s]={p,s}}
    else{const t=clean(a.t,60);if(!nz(t))return;b[d.s]={p,t}}E.done(p)},
  view(g,p){const d=g.d;if(g.ph!=='show'){const b=d.o.includes(p)?d.bk[this.at(g,p)]:null,e=b&&d.s?b[d.s-1]:null;return{s:d.s,S:d.S,dr:d.s%2,sent:!!(b&&b[d.s]),pt:e&&e.t||'',ps:e&&e.s||null}}
    const k=d.b+'-'+d.i,it=d.bk[d.b][d.i-1];return{b:d.b,n:d.bk.length,own:E.pub(d.o[d.b]),i:d.i,S:d.S,end:d.b===d.bk.length-1&&d.i===d.S,ok:d.i===d.S?!!d.ok[d.b]:null,can:it.p!==p&&!(d.lk[k]||[]).includes(p),mine:it.p===p,
      it:d.bk[d.b].slice(0,d.i).map((e,i)=>({x:E.pub(e.p),t:e.t||'',s:e.s||null,l:(d.lk[d.b+'-'+(i+1)]||[]).length}))}}}
});
window.GAMES=G;window.GT=T;
}
