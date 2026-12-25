// قواعد الألعاب. تشتغل في جوال صاحب السهرة بس، وكل لاعب يوصله اللي يخصه هو فقط.
// كل لعبة: round(g) تبدأ جولة ، act(g,لاعب,رسالة) ، timeout(g) ، view(g,لاعب)
{
let D=window.D||{};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const{nz,same,close,learn}=window.MATCH;
// كل كلمة بالألعاب معروفة، فما تنحسب وحدة منها خطأ إملائي للثانية
// المحتوى يوصل بعد ما تفتح الصفحة، وتشتغل هذي أول ما يكتمل
const warm=()=>{D=window.D;D.code=[...new Set(D.hint)].filter(w=>w.length<=9&&!w.includes(' '));D.draw.forEach(w=>learn(w));D.emoji.forEach(e=>{const w=e[1].split('|');learn(w[0],w)});D.clue.forEach(c=>learn(c[0][0],c[0]));D.sus.flat().forEach(w=>learn(w));D.fake.forEach(f=>learn(f[1]));D.four.flat().forEach(f=>f[1].forEach(w=>learn(w)));D.mathal.forEach(m=>learn(m[1][0],m[1]));};
const clean=(t,n=40)=>String(t??'').replace(/\s+/g,' ').trim().slice(0,n);
// الدور يلف على اللاعبين بالترتيب
const turn=g=>{const d=g.d;d.order=d.order||shuffle(g.A);g.A.forEach(p=>{if(!d.order.includes(p))d.order.push(p)});let p;for(let i=0;i<d.order.length;i++){p=d.order.shift();d.order.push(p);if(g.A.includes(p))break}return p};
// مين أخذ أكثر أصوات لحاله
const count=v=>{const c={};Object.values(v).forEach(p=>c[p]=(c[p]||0)+1);const mx=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(p=>c[p]===mx);return{c,mx,one:top.length===1?top[0]:null}};
// جواب واحد أو أكثر بينها فاصلة: يضيف الصح للقائمة ويرجّع وش صار
const many=(s,l,f)=>{const ts=String(s??'').split(/[،,\n]+/).map(t=>clean(t,40)).filter(nz).slice(0,20),r=ts.map(t=>{const n=RACE.find(t,l);if(n==='multi')return[2,t];if(!n)return[0,t];if(f.includes(n))return[3,n];f.push(n);return[1,n]});return r.length<2?r[0]:[4,r.filter(o=>o[0]===1).length,r.length,r.filter(o=>o[0]!==1).map(o=>o[1])]};
const T={shuffle,nz,same,clean,warm};

// E (المحرك) يوفر: phase(طور، ثواني، ننتظر مين) ، award(لاعب، نقاط) ، pub(لاعب) ، pid(رقم) ، take(قائمة، عدد) ، active(g) ، title(لاعب، لقب)
const G=E=>({
draw:{name:'رسّام',min:2,desc:'واحد يرسم، والكل يشوف الرسمة مباشرة ويتسابقون على التخمين. فيه أشكال جاهزة وسطل ألوان.',
  round(g){const d=g.d;d.order=(d.order||shuffle(g.A));g.A.forEach(p=>{if(!d.order.includes(p))d.order.push(p)});
    let p;for(let i=0;i<d.order.length;i++){p=d.order.shift();d.order.push(p);if(g.A.includes(p))break}
    Object.assign(d,{dr:p,opts:E.take('draw',3),re:0,rv:[],w:'',feed:[],hit:[],near:{}});E.strokes([]);E.phase('pick',15)},
  begin(g,w){g.d.w=w;E.phase('draw',80)},
  timeout(g){if(g.ph==='pick')this.begin(g,g.d.opts[0]);else if(g.ph==='draw')E.phase('show')},
  // حرف ينكشف بنص الوقت، وحرف ثاني قرب النهاية للكلمات الطويلة
  tick(g,l){const d=g.d;if(g.ph!=='draw')return false;const ix=[...d.w].map((c,i)=>c===' '?-1:i).filter(i=>i>=0&&!d.rv.includes(i)),n=ix.length+d.rv.length,q=l<.22&&n>4?2:l<.5&&n>2?1:0;if(d.rv.length>=q)return false;d.rv.push(shuffle(ix)[0]);return true},
  act(g,p,a){const d=g.d;
    if(g.ph==='pick'&&p===d.dr&&a.re&&!d.re){d.re=1;d.opts=E.take('draw',3);return}
    if(g.ph==='pick'&&p===d.dr&&d.opts[a.i])return this.begin(g,d.opts[a.i]);
    if(g.ph!=='draw'||p===d.dr||d.hit.includes(p))return;
    const t=clean(a.t,30);if(!t)return;
    if(same(t,d.w)){d.hit.push(p);E.award(p,[100,80,65,50,40][d.hit.length-1]||30);E.award(d.dr,25);d.feed.push({x:E.pub(p),ok:1});
      if(E.active(g).every(q=>q===d.dr||d.hit.includes(q)))E.phase('show')}
    else if(close(t,d.w)){d.near[p]=t;d.feed.push({x:E.pub(p),near:1})}
    else{delete d.near[p];d.feed.push({x:E.pub(p),t})}
    d.feed=d.feed.slice(-8)},
  view(g,p){const d=g.d,k=p===d.dr||d.hit.includes(p)||g.ph==='show';
    return{dr:E.pub(d.dr),mine:p===d.dr,opts:g.ph==='pick'&&p===d.dr?d.opts:null,re:d.re,w:k?d.w:'',pat:g.ph==='draw'?[...d.w].map((c,i)=>c===' '?' ':d.rv.includes(i)?c:'').reduce((a,c)=>{c===' '?a.push([]):a[a.length-1].push(c);return a},[[]]):[],hit:d.hit.map(E.pub),iHit:d.hit.includes(p),near:d.near[p]||'',feed:d.feed}}},

lie:{name:'كذّاب',min:2,desc:'سؤال غريب ما يعرف جوابه أحد. اكتب جواب كذاب ينصدق، وبعدها طلّع الجواب الصحيح من بين كذبات ربعك.',
  // إذا كان عددكم قليل نكمل الخيارات من house
  round(g){const[q]=E.take('kdb',1),h=shuffle(q[2]);g.d={q:q[0],real:q[1],house:h,more:q[3],ty:q[4],lies:{},bad:{},opts:[],pick:{}};E.phase('write',75,g.A)},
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
  ed(g,p){delete(g.ph==='write'?g.d.lies:g.d.pick)[p]},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,ty:d.ty,bad:!!d.bad[p],my:d.lies[p]||'',more:s?d.more:'',real:s?d.real:'',
    opts:g.ph==='write'?[]:d.opts.map((o,i)=>({t:o.t,own:o.by.includes(p),...(s?{real:o.real?1:0,by:o.by.map(E.pub),pk:Object.keys(d.pick).filter(q=>d.pick[q]===i).map(E.pub),mine:d.pick[p]===i}:{})}))}}},

who:{name:'مين فينا',min:3,desc:'سؤال عن واحد فيكم، والكل يصوّت بالسر. وبالنهاية كل واحد يطلع بألقابه.',
  round(g){g.d={q:E.take('who',1)[0],vote:{}};E.phase('vote',30,g.A)},
  timeout(g){if(g.ph!=='vote')return;const d=g.d,c={};Object.values(d.vote).forEach(p=>c[p]=(c[p]||0)+1);
    const mx=Math.max(0,...Object.values(c));d.c=c;d.top=Object.keys(c).filter(p=>c[p]===mx);
    for(const p in d.vote)if(d.top.includes(d.vote[p]))E.award(p,50);
    if(d.top.length===1&&mx>=2)E.title(d.top[0],d.q);E.phase('show')},
  act(g,p,a){const t=E.pid(a.x);if(g.ph!=='vote'||!g.A.includes(t)||g.d.vote[p])return;g.d.vote[p]=t;E.done(p)},
  ed(g,p){delete g.d.vote[p]},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,can:g.A.map(E.pub),my:d.vote[p]?E.pub(d.vote[p]):0,...(s?{c:Object.keys(d.c).map(q=>({x:E.pub(q),n:d.c[q]})).sort((a,b)=>b.n-a.n),top:d.top.map(E.pub)}:{})}}},

mind:{name:'توارد',min:3,desc:'يطلع سؤال مثل "اذكر فاكهة صفراء"، وتكتب الجواب اللي تتوقع ربعك بيكتبونه. كل ما تشابهت أجوبتكم زادت نقاطكم، واللي يجاوب لحاله ما ياخذ شي.',
  round(g){g.d={q:E.take('mind',1)[0],a:{},gr:[]};E.phase('write',35,g.A)},
  timeout(g){if(g.ph!=='write')return;const d=g.d;d.gr=window.MATCH.group(Object.entries(d.a),d.q);E.phase('show')},
  pts(g,o){const n=o.by.length,mx=Math.max(...g.d.gr.map(o=>o.by.length));return n<2?0:n*20+(n===mx?20:0)},
  act(g,p,a){const d=g.d;
    if(g.ph==='write'){const t=clean(a.t,25);if(!nz(t))return;d.a[p]=t;E.done(p)}
    else if(g.ph==='show'&&Array.isArray(a.m)&&E.isHost(p)){const[i,j]=a.m;if(i!==j&&d.gr[i]&&d.gr[j]){d.gr[i].by.push(...d.gr[j].by);d.gr.splice(j,1);d.gr.sort((a,b)=>b.by.length-a.by.length)}}},
  ed(g,p){delete g.d.a[p]},
  // النقاط تنحسب عند الانتقال، عشان يقدر صاحب السهرة يدمج الأجوبة المتشابهة قبلها
  leave(g){g.d.gr.forEach(o=>{const n=this.pts(g,o);if(n)o.by.forEach(p=>E.award(p,n))})},
  view(g,p){const d=g.d;return{q:d.q,my:d.a[p]||'',gr:g.ph==='show'?d.gr.map(o=>({t:o.t,by:o.by.map(E.pub),n:this.pts(g,o)})):[]}}},

flash:{name:'برق',min:2,desc:'31 تحدي سريع، وكل جولة شكل: ردة فعل، وذاكرة، وحساب، وتركيز، وكلمات.',
  round(g){const types=['react','stop','dots','color','order','tap','odd','math','memo','simon','pairs','mole','arrow','miss','count','bar','word','shade','gone','hold','maze','fill','clock','digits','rps','cups','balloon','pattern','dodge','turn','more'];if(!g.bag||!g.bag.length)g.bag=shuffle(types);
    g.d={type:g.bag.pop(),seed:Math.floor(Math.random()*1e9),res:{}};E.phase('ready',7)},
  timeout(g){const d=g.d;if(g.ph==='ready')return E.phase('go',{react:12,stop:16,dots:14,color:25,order:25,tap:9,odd:30,math:50,memo:25,simon:40,pairs:70,mole:13,arrow:35,miss:50,count:50,bar:25,word:60,shade:45,gone:50,hold:15,maze:60,fill:50,clock:50,digits:32,rps:35,cups:50,balloon:44,pattern:60,dodge:32,turn:45,more:35}[d.type],g.A);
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
  ed(g,p){delete g.d.vote[p]},
  view(g,p){const d=g.d,s=g.ph==='show';return{w:g.A.includes(p)?d.w[p===d.odd?1:0]:'',order:d.order.filter(q=>g.A.includes(q)).map(E.pub),can:g.A.filter(q=>q!==p).map(E.pub),my:d.vote[p]?E.pub(d.vote[p]):0,
    ...(s?{odd:E.pub(d.odd),ws:d.w,caught:d.caught,votes:Object.keys(d.vote).map(q=>[E.pub(q),E.pub(d.vote[q])])}:{})}}},

nadra:{name:'على الطاير',min:2,desc:'سؤال كورة له أجوبة كثيرة. جاوب بشي صح ما يخطر على بال ربعك: كل ما كان جوابك أندر زادت نقاطك.',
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

race:{name:'سباق القوائم',min:2,desc:'تطلع قائمة، وكل واحد يكتب أكثر أجوبة يقدر عليها قبل ما يخلص الوقت. واللي ما كتبه غيرك نقاطه دبل.',
  round(g){const c=E.cat(),l=E.take('race',1,c?r=>r.c===c:null)[0];g.d={k:D.race.indexOf(l),f:{},no:{},last:{}};E.phase('write',60)},
  timeout(g){if(g.ph!=='write')return;const d=g.d,c={};Object.values(d.f).flat().forEach(n=>c[n]=(c[n]||0)+1);d.pt={};
    for(const p in d.f){d.pt[p]=d.f[p].reduce((a,n)=>a+(c[n]===1?20:10),0);E.award(p,d.pt[p])}E.phase('show')},
  act(g,p,a){const d=g.d,l=D.race[d.k];if(g.ph!=='write')return;const f=d.f[p]=d.f[p]||[],r=many(a.t,l,f);if(r)d.last[p]=r},
  view(g,p){const d=g.d,l=D.race[d.k],s=g.ph==='show';return{q:l.t,c:l.c,n:l.names.length,my:d.f[p]||[],last:d.last[p]||null,
    ...(s?{res:g.A.map(q=>({x:E.pub(q),n:(d.f[q]||[]).length,pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt),all:l.names.map(n=>({t:n,by:Object.keys(d.f).filter(q=>d.f[q].includes(n)).map(E.pub)}))}:{cnt:g.A.map(q=>[E.pub(q),(d.f[q]||[]).length])})}}},

emoji:{name:'فك الإيموجي',min:2,desc:'إيموجيات ورا بعض، ووراها فلم أو أكلة أو نادي. أول من يفكها ياخذ أكثر.',
  round(g){const[q]=E.take('emoji',1);g.d={e:q[0],a:q[1].split('|'),k:q[2],hit:[],no:{},near:{}};E.phase('write',45)},
  timeout(g){if(g.ph==='write')E.phase('show')},
  tick(g,l){if(g.ph!=='write'||g.d.tip||l>.5)return false;g.d.tip=1;return true},
  act(g,p,a){const d=g.d;if(g.ph!=='write'||d.hit.includes(p))return;const t=clean(a.t,30);if(!nz(t))return;
    if(d.a.some(w=>same(w,t))){d.hit.push(p);E.award(p,[100,80,65,50,40][d.hit.length-1]||30);if(E.active(g).every(q=>d.hit.includes(q)))E.phase('show')}
    else{d.no[p]=t;d.near[p]=d.a.some(w=>close(t,w))}},
  view(g,p){const d=g.d;return{e:d.e,k:d.k,hit:d.hit.map(E.pub),iHit:d.hit.includes(p),no:d.no[p]||'',near:!!d.near[p],tip:d.tip?[d.a[0][0],d.a[0].split(' ').map(w=>w.length).join(' + ')]:null,a:g.ph==='show'||d.hit.includes(p)?d.a[0]:''}}},

quiz:{name:'أسرع جواب',min:2,desc:'سؤال وأربع خيارات قدامك. ضغطة وحدة بس، واللي يجاوب صح وأسرع ياخذ أكثر.',
  round(g){const[q]=E.take('quiz',1);g.d={q:q[0],real:q[1],o:shuffle([q[1],...q[2]]),v:[]};E.phase('pick',18,g.A)},
  timeout(g){if(g.ph!=='pick')return;const d=g.d;let n=0;d.pt={};d.v.forEach(([p,i])=>{if(d.o[i]===d.real){d.pt[p]=[100,80,65,50][n++]||40;E.award(p,d.pt[p])}});E.phase('show')},
  act(g,p,a){const d=g.d;if(g.ph!=='pick'||!Number.isInteger(a.i)||!d.o[a.i]||d.v.some(v=>v[0]===p))return;d.v.push([p,a.i]);E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show',m=d.v.find(v=>v[0]===p);return{q:d.q,o:d.o,my:m?m[1]:-1,...(s?{a:d.o.indexOf(d.real),res:g.A.map(q=>{const v=d.v.find(v=>v[0]===q);return{x:E.pub(q),i:v?v[1]:-1,pt:d.pt[q]||0}}).sort((a,b)=>b.pt-a.pt)}:{})}}},

ihj:{name:'إنسان حيوان جماد',min:2,desc:'يطلع حرف، وتعبّون خمس خانات تبدأ فيه: إنسان وحيوان ونبات وجماد وبلاد. الجواب اللي ما كتبه غيرك بـ 20، والمتكرر بـ 10.',
  CT:['إنسان','حيوان','نبات','جماد','بلاد أو مدينة'],
  // تبدأ بالحرف، مع "ال" التعريف أو بدونها
  fits(t,l){const n=nz(t),r=nz(String(t).trim()[0]);return n.length>1&&(n[0]===l||r===l)},
  round(g){g.d={l:E.take('ihj',1)[0],a:{},ob:{},first:null};E.phase('write',90,g.A)},
  timeout(g){const d=g.d;
    if(g.ph==='write'){if(!g.A.some(p=>(d.a[p]||[]).some((t,c)=>t&&this.fits(t,d.l))))return this.sum(g);return E.phase('check',45,g.A)}
    if(g.ph==='check')this.sum(g)},
  // الجواب يطيح إذا اعترض عليه نص الباقين أو أكثر
  bad(g,p,c){const o=(g.d.ob[p+':'+c]||[]).filter(q=>g.A.includes(q)).length;return o>0&&o*2>=g.A.length-1},
  pt(g,p,c){const d=g.d,t=(d.a[p]||[])[c];if(!t||!this.fits(t,d.l)||this.bad(g,p,c))return 0;return g.A.some(q=>q!==p&&(d.a[q]||[])[c]&&!this.bad(g,q,c)&&same(d.a[q][c],t))?10:20},
  sum(g){g.d.pt={};g.A.forEach(p=>{const n=this.CT.reduce((a,_,c)=>a+this.pt(g,p,c),0);g.d.pt[p]=n;if(n)E.award(p,n)});E.phase('show')},
  act(g,p,a){const d=g.d;
    if(g.ph==='write'&&Array.isArray(a.w)){if(g.ok.includes(p))return;d.a[p]=this.CT.map((_,c)=>clean(a.w[c],25));
      if(!a.done)return;E.done(p);
      // أول واحد يكمّل الخمس يستعجل الباقين
      if(!d.first&&d.a[p].every(t=>this.fits(t,d.l))){d.first=p;if(g.end-Date.now()>20e3){g.end=Date.now()+20e3;g.dur=20}}}
    else if(g.ph==='check'){if(a.done)return E.done(p);const q=E.pid(a.x),c=a.c;if(!q||q===p||!this.CT[c]||!(d.a[q]||[])[c])return;const k=q+':'+c,o=d.ob[k]=d.ob[k]||[],i=o.indexOf(p);i<0?o.push(p):o.splice(i,1)}},
  ed(g,p){return g.ph==='write'},
  view(g,p){const d=g.d,s=g.ph==='show';return{l:d.l,ct:this.CT,my:d.a[p]||[],sent:g.ok.includes(p),first:d.first?E.pub(d.first):0,
    ...(g.ph==='write'?{}:{rows:this.CT.map((_,c)=>g.A.map(q=>({x:E.pub(q),t:(d.a[q]||[])[c]||'',w:(d.a[q]||[])[c]&&!this.fits(d.a[q][c],d.l)?1:0,n:(d.ob[q+':'+c]||[]).length,mine:(d.ob[q+':'+c]||[]).includes(p),bad:this.bad(g,q,c)?1:0,pt:s?this.pt(g,q,c):0}))),
      res:s?g.A.map(q=>({x:E.pub(q),pt:(d.pt||{})[q]||0,k:this.CT.filter((_,c)=>this.pt(g,q,c)).length})).sort((a,b)=>b.pt-a.pt):[]})}}},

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
  ed(g,p){delete g.d.v[p]},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,u:d.u,my:p in d.v?d.v[p]:null,...(s?{a:d.a,res:g.A.map(q=>({x:E.pub(q),v:q in d.v?d.v[q]:null,pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

order:{name:'رتّبها',min:2,desc:'أربعة أشياء ملخبطة: الأكبر، أو الأقدم، أو الأسرع. اضغطها بالترتيب الصح.',
  round(g){const[q]=E.take('order',1);g.d={q:q[0],a:q[1],sh:shuffle(q[1]),v:{}};if(g.d.sh.every((x,i)=>x===q[1][i]))g.d.sh.reverse();E.phase('pick',40,g.A)},
  timeout(g){if(g.ph!=='pick')return;const d=g.d;d.pt={};for(const p in d.v){const n=d.v[p].filter((x,i)=>d.sh[x]===d.a[i]).length;d.pt[p]=n*20+(n===4?20:0);E.award(p,d.pt[p])}E.phase('show')},
  act(g,p,a){const o=a.o;if(g.ph!=='pick'||p in g.d.v||!Array.isArray(o)||o.length!==4||new Set(o).size!==4||!o.every(i=>[0,1,2,3].includes(i)))return;g.d.v[p]=o;E.done(p)},
  ed(g,p){delete g.d.v[p]},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,sh:d.sh,my:!!d.v[p],...(s?{a:d.a,res:g.A.map(q=>({x:E.pub(q),o:(d.v[q]||[]).map((x,i)=>d.sh[x]===d.a[i]?1:0),pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

know:{name:'تعرفني؟',min:3,desc:'كل جولة على واحد منكم: يختار بالسر بين شيئين، والباقين يتوقعون وش اختار.',
  round(g){const d=g.d;d.or=d.or||shuffle(g.A);g.A.forEach(p=>{if(!d.or.includes(p))d.or.push(p)});let p;for(let i=0;i<d.or.length;i++){p=d.or.shift();d.or.push(p);if(g.A.includes(p))break}
    Object.assign(d,{h:p,o:shuffle(E.take('know',1)[0]),v:{},pt:{}});E.phase('vote',30,g.A)},
  timeout(g){if(g.ph!=='vote')return;const d=g.d;if(d.h in d.v){let n=0;for(const p in d.v)if(p!==d.h&&d.v[p]===d.v[d.h]){d.pt[p]=50;E.award(p,50);n++}if(n){d.pt[d.h]=n*20;E.award(d.h,n*20)}}E.phase('show')},
  act(g,p,a){if(g.ph!=='vote'||![0,1].includes(a.i)||p in g.d.v)return;g.d.v[p]=a.i;E.done(p)},
  ed(g,p){delete g.d.v[p]},
  view(g,p){const d=g.d,s=g.ph==='show';return{h:E.pub(d.h),mine:p===d.h,o:d.o,my:p in d.v?d.v[p]:-1,...(s?{a:d.h in d.v?d.v[d.h]:-1,res:g.A.filter(q=>q!==d.h).map(q=>({x:E.pub(q),i:q in d.v?d.v[q]:-1,pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt),hp:d.pt[d.h]||0}:{})}}},

tel:{name:'تلفون خربان',min:3,one:1,desc:'اكتب جملة، واللي بعدك يرسمها، واللي بعده يخمن الرسمة، وهكذا. وبالنهاية تشوفون وش صار بجملتك.',
  // كل لاعب يبدأ دفتر، والدفاتر تدور: جملة، رسمة، تخمين… لين يخلص الدور
  round(g){const o=shuffle(g.A),n=o.length;g.d={o,S:Math.min(7,n%2?n:n-1),s:-1,bk:o.map(()=>[]),lk:{},b:0,i:1,ok:{}};this.step(g)},
  step(g){const d=g.d;d.s++;if(d.s>=d.S)return E.phase('show');E.phase('s'+d.s,d.s%2?180:d.s?60:75,g.A)},
  at(g,p){return(g.d.o.indexOf(p)+g.d.s)%g.d.o.length},
  timeout(g){const d=g.d;if(g.ph==='show')return;d.o.forEach(p=>{const b=d.bk[this.at(g,p)];if(!b[d.s])b[d.s]=d.s%2?{p,s:[]}:{p,t:d.s?'ما عرفتها':shuffle(D.tel)[0]}});this.step(g)},
  act(g,p,a){const d=g.d;
    if(g.ph==='show'){const k=d.b+'-'+d.i,it=d.bk[d.b][d.i-1];
      if(a.lk&&it.p!==p){const l=d.lk[k]=d.lk[k]||[];if(!l.includes(p)){l.push(p);E.award(it.p,10)}}
      if(a.nx&&E.isHost(p)){if(d.i<d.S)d.i++;else if(d.b<d.bk.length-1){d.b++;d.i=1}
        const b=d.bk[d.b];if(d.i===d.S&&!(d.b in d.ok)){d.ok[d.b]=same(b[0].t,b[d.S-1].t);if(d.ok[d.b])b.forEach(e=>E.award(e.p,50))}}
      return}
    if(!d.o.includes(p))return;const b=d.bk[this.at(g,p)];if(b[d.s])return;
    if(d.s%2){if(!Array.isArray(a.s))return;let n=0;const s=[];for(const k of a.s.slice(0,500)){if(!k||!Array.isArray(k.p))continue;const q=k.p.slice(0,8000-n).map(v=>Math.max(0,Math.min(1000,Math.round(+v||0))));n+=q.length;const o=window.INK.ok({...k,p:q});if(o)s.push(o)}b[d.s]={p,s}}
    else{const t=clean(a.t,60);if(!nz(t))return;b[d.s]={p,t}}E.done(p)},
  view(g,p){const d=g.d;if(g.ph!=='show'){const b=d.o.includes(p)?d.bk[this.at(g,p)]:null,e=b&&d.s?b[d.s-1]:null;return{s:d.s,S:d.S,dr:d.s%2,sent:!!(b&&b[d.s]),pt:e&&e.t||'',ps:e&&e.s||null}}
    const k=d.b+'-'+d.i,it=d.bk[d.b][d.i-1];return{b:d.b,n:d.bk.length,own:E.pub(d.o[d.b]),i:d.i,S:d.S,end:d.b===d.bk.length-1&&d.i===d.S,ok:d.i===d.S?!!d.ok[d.b]:null,can:it.p!==p&&!(d.lk[k]||[]).includes(p),mine:it.p===p,
      it:d.bk[d.b].slice(0,d.i).map((e,i)=>({x:E.pub(e.p),t:e.t||'',s:e.s||null,l:(d.lk[d.b+'-'+(i+1)]||[]).length}))}}},

quip:{name:'أقوى رد',min:3,desc:'سؤال يبي له رد يضحك. الكل يكتب بالسر، وتصوتون على أقوى رد بدون ما تدرون مين كتبه.',
  round(g){g.d={q:E.take('quip',1)[0],a:{},o:[],vote:{}};E.phase('write',75,g.A)},
  timeout(g){const d=g.d;if(g.ph==='write'){d.o=shuffle(Object.keys(d.a));return E.phase(d.o.length<2?'show':'vote',45,g.A)}
    if(g.ph==='vote'){const{c,mx}=count(d.vote);d.pt={};for(const p in c){d.pt[p]=c[p]*50+(c[p]===mx?50:0);E.award(p,d.pt[p])}E.phase('show')}},
  act(g,p,a){const d=g.d;if(g.ph==='write'){const t=clean(a.t,80);if(!t)return;d.a[p]=t;E.done(p)}
    else if(g.ph==='vote'){const q=d.o[a.i];if(!q||q===p||d.vote[p])return;d.vote[p]=q;E.done(p)}},
  ed(g,p){delete(g.ph==='write'?g.d.a:g.d.vote)[p]},
  view(g,p){const d=g.d,s=g.ph==='show';return{q:d.q,my:d.a[p]||'',v:p in d.vote,o:g.ph==='write'?[]:d.o.map((q,i)=>({i,t:d.a[q],own:q===p,...(s?{x:E.pub(q),pt:(d.pt||{})[q]||0,by:Object.keys(d.vote).filter(r=>d.vote[r]===q).map(E.pub)}:{})})).sort((a,b)=>s?b.pt-a.pt:0)}}},

wave:{name:'على الموجة',min:2,desc:'واحد يشوف مكان السهم بين طرفين مثل "بارد" و"حار"، ويعطيكم تلميح. وأنتم تحركون المؤشر للمكان اللي يقصده.',
  round(g){const p=turn(g);Object.assign(g.d,{dr:p,e:E.take('wave',1)[0],t:5+Math.floor(Math.random()*91),h:'',v:{},pt:{}});E.phase('hint',60,[p])},
  timeout(g){const d=g.d;if(g.ph==='hint')return d.h?E.phase('pick',45,g.A.filter(p=>p!==d.dr)):E.phase('show');if(g.ph!=='pick')return;
    let n=0,k=0;for(const p in d.v){const e=Math.abs(d.v[p]-d.t),x=e<=4?100:e<=10?70:e<=18?40:e<=26?20:0;d.pt[p]=x;n+=x;k++;E.award(p,x)}
    if(k){d.pt[d.dr]=Math.round(n/k/5)*5;E.award(d.dr,d.pt[d.dr])}E.phase('show')},
  act(g,p,a){const d=g.d;if(g.ph==='hint'&&p===d.dr){const t=clean(a.t,40);if(!nz(t))return;d.h=t;E.done(p)}
    else if(g.ph==='pick'&&p!==d.dr&&!(p in d.v)&&Number.isFinite(a.v)){d.v[p]=Math.max(0,Math.min(100,Math.round(a.v)));E.done(p)}},
  ed(g,p){if(g.ph!=='pick')return false;delete g.d.v[p]},
  view(g,p){const d=g.d,s=g.ph==='show';return{dr:E.pub(d.dr),mine:p===d.dr,e:d.e,h:d.h,my:p in d.v?d.v[p]:null,t:s||p===d.dr?d.t:null,...(s?{gp:d.pt[d.dr]||0,res:g.A.filter(q=>q!==d.dr).map(q=>({x:E.pub(q),v:q in d.v?d.v[q]:null,pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

fake:{name:'الرسام المزيف',min:3,desc:'كلكم ترسمون نفس الكلمة على لوحة وحدة، كل واحد خط واحد بدوره. بينكم واحد ما يعرف الكلمة ويمثل إنه يعرفها. اكشفوه!',
  round(g){const[c,w]=E.take('fake',1)[0],o=shuffle(g.A);g.d={c,w,odd:shuffle(g.A)[0],o,N:o.length*(o.length>7?1:2),i:-1,st:[],vote:{},pt:{}};this.step(g)},
  step(g){const d=g.d;do d.i++;while(d.i<d.N&&!E.active(g).includes(d.o[d.i%d.o.length]));
    if(d.i<d.N)E.phase('t'+d.i,d.i?25:35,[d.o[d.i%d.o.length]]);else E.phase('vote',60,g.A)},
  timeout(g){const d=g.d;if(g.ph[0]==='t')return this.step(g);
    if(g.ph==='vote'){const r=count(d.vote);d.caught=r.one===d.odd;const give=(p,n)=>{d.pt[p]=(d.pt[p]||0)+n;E.award(p,n)};
      for(const p in d.vote)if(d.vote[p]===d.odd&&p!==d.odd)give(p,d.caught?100:50);
      if(d.caught)return E.phase('guess',30,[d.odd]);if(r.mx)give(d.odd,150);return E.phase('show')}
    if(g.ph==='guess')E.phase('show')},
  act(g,p,a){const d=g.d;if(g.ph[0]==='t'){if(p!==d.o[d.i%d.o.length]||g.ok.includes(p)||!a.s||!Array.isArray(a.s))return;const q=a.s.slice(0,700).map(v=>Math.max(0,Math.min(1000,Math.round(+v||0))));if(q.length<4)return;if(q.length%2)q.pop();d.st.push({c:d.i%d.o.length%7,w:3,p:q});E.done(p)}
    else if(g.ph==='vote'){const t=E.pid(a.x);if(!g.A.includes(t)||t===p||d.vote[p])return;d.vote[p]=t;E.done(p)}
    else if(g.ph==='guess'&&p===d.odd){const t=clean(a.t,30);if(!nz(t))return;d.g=t;d.gok=same(t,d.w)||d.w.split(' ').length>1&&nz(d.w).includes(nz(t))&&nz(t).length>=4;if(d.gok){d.pt[p]=100;E.award(p,100)}E.done(p)}},
  ed(g,p){if(g.ph!=='vote')return false;delete g.d.vote[p]},
  view(g,p){const d=g.d,s=g.ph==='show',t=g.ph[0]==='t'?d.o[d.i%d.o.length]:null,isF=p===d.odd;return{c:d.c,f:isF&&!s?1:0,w:s||(g.A.includes(p)&&!isF)?d.w:'',st:d.st,i:d.i+1,N:d.N,tx:t?E.pub(t):0,mine:t===p,col:d.o.indexOf(p)%7,leg:d.o.map((q,i)=>[E.pub(q),i%7]),can:g.A.filter(q=>q!==p).map(E.pub),my:d.vote[p]?E.pub(d.vote[p]):0,
    ...(g.ph==='guess'||s?{odd:E.pub(d.odd),caught:!!d.caught,g:d.g||'',gok:!!d.gok}:{}),...(s?{res:g.A.map(q=>({x:E.pub(q),pt:d.pt[q]||0,v:d.vote[q]?E.pub(d.vote[q]):0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

hint:{name:'تلميح واحد',min:3,desc:'واحد يخمّن كلمة ما يشوفها، والباقين كل واحد يعطيه تلميح من كلمة وحدة. إذا تشابه تلميحين ينشالون الاثنين!',
  round(g){const p=turn(g);Object.assign(g.d,{dr:p,w:E.take('hint',1)[0],h:{},bad:{},no:[],ok:0,pt:{}});E.phase('write',50,g.A.filter(q=>q!==p))},
  timeout(g){const d=g.d;if(g.ph==='write'){const k=Object.keys(d.h);d.cut=k.filter(p=>k.some(q=>q!==p&&same(d.h[p],d.h[q])));return E.phase(k.length>d.cut.length?'guess':'show',50,[d.dr])}
    if(g.ph==='guess')E.phase('show')},
  act(g,p,a){const d=g.d;
    if(g.ph==='write'&&p!==d.dr){const t=clean(a.t,20),z=nz(t),w=nz(d.w);if(!z)return;delete d.bad[p];if(t.includes(' ')){d.bad[p]=1;return}if(same(t,d.w)||z.includes(w)||z.length>2&&w.includes(z)){d.bad[p]=2;return}d.h[p]=t;E.done(p)}
    else if(g.ph==='guess'&&p===d.dr&&!d.ok){if(a.no)return E.done(p);const t=clean(a.t,30);if(!nz(t))return;
      if(same(t,d.w)){d.ok=1;const n=d.no.length?60:100;d.pt[p]=n;E.award(p,n);for(const q in d.h)if(!d.cut.includes(q)){d.pt[q]=40;E.award(q,40)}E.done(p)}else{d.no.push(t);if(d.no.length>1)E.done(p)}}},
  ed(g,p){if(g.ph!=='write')return false;delete g.d.h[p]},
  view(g,p){const d=g.d,s=g.ph==='show',m=p===d.dr,L=g.ph==='write'?[]:Object.keys(d.h).filter(q=>!m||s||!d.cut.includes(q));return{dr:E.pub(d.dr),mine:m,w:m&&!s?'':d.w,my:d.h[p]||'',bad:d.bad[p]||0,no:d.no,ok:d.ok,cut:(d.cut||[]).length,h:L.map(q=>({x:E.pub(q),t:d.h[q],cut:d.cut.includes(q)?1:0})),pt:d.pt[d.dr]||0}}},

bid:{name:'المزاد',min:2,desc:'تطلع قائمة، وكل واحد يزايد بالسر: كم جواب يقدر يجيب منها؟ صاحب أعلى رقم لازم يثبتها قدامكم، وأنتم تراهنون عليه.',
  round(g){const l=E.take('race',1,r=>r.names.length>=7)[0];g.d={k:D.race.indexOf(l),b:{},bt:{},f:[],last:null,pt:{}};E.phase('bid',25,g.A)},
  timeout(g){const d=g.d;if(g.ph==='bid'){const k=Object.keys(d.b).sort((a,b)=>d.b[b]-d.b[a]);if(!k.length)return E.phase('show');d.w=k[0];d.n=d.b[k[0]];return E.phase('bet',15,g.A.filter(p=>p!==d.w))}
    if(g.ph==='bet')return E.phase('go',Math.min(120,20+d.n*6),[d.w]);
    if(g.ph==='go'){const ok=d.f.length>=d.n;d.ok=ok;d.pt[d.w]=ok?40+d.n*20:0;for(const p in d.bt)d.pt[p]=d.bt[p]===(ok?1:0)?50:0;for(const p in d.pt)E.award(p,d.pt[p]);E.phase('show')}},
  act(g,p,a){const d=g.d,l=D.race[d.k];
    if(g.ph==='bid'){if(p in d.b||!Number.isInteger(a.n)||a.n<1||a.n>l.names.length)return;d.b[p]=a.n;E.done(p)}
    else if(g.ph==='bet'){if(p===d.w||p in d.bt||![0,1].includes(a.i))return;d.bt[p]=a.i;E.done(p)}
    else if(g.ph==='go'&&p===d.w){if(a.no)return E.done(p);const r=many(a.t,l,d.f);if(r)d.last=r;if(d.f.length>=d.n)E.done(p)}},
  ed(g,p){if(g.ph!=='bid'&&g.ph!=='bet')return false;delete(g.ph==='bid'?g.d.b:g.d.bt)[p]},
  gone(g,p){if(p===g.d.w&&(g.ph==='bet'||g.ph==='go'))g.ph==='bet'?(this.timeout(g),this.timeout(g)):this.timeout(g)},
  view(g,p){const d=g.d,l=D.race[d.k],s=g.ph==='show';return{q:l.t,c:l.c,mx:l.names.length,my:d.b[p]||0,w:d.w?E.pub(d.w):0,mine:p===d.w,n:d.n||0,bt:p in d.bt?d.bt[p]:-1,yes:Object.values(d.bt).filter(x=>x===1).length,nob:Object.values(d.bt).filter(x=>x===0).length,f:d.f,last:d.last,
    ...(s?{ok:!!d.ok,res:g.A.map(q=>({x:E.pub(q),b:d.b[q]||0,i:q in d.bt?d.bt[q]:-1,pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt),all:l.names.map(n=>({t:n,ok:d.f.includes(n)?1:0}))}:{})}}},

clue:{name:'خمس أدلة',min:2,desc:'خمس أدلة تطلع وحدة وحدة، من الأصعب للأسهل، وكلها عن شي واحد. كل ما عرفته من دليل أبكر زادت نقاطك.',
  PT:[100,80,60,40,20],
  round(g){const[q]=E.take('clue',1);g.d={w:q[0],c:q[1],n:1,hit:{},no:{},lk:{}};E.phase('write',80)},
  timeout(g){if(g.ph!=='write')return;for(const p in g.d.hit)E.award(p,this.PT[g.d.hit[p]-1]);E.phase('show')},
  tick(g,l){if(g.ph!=='write')return false;const n=Math.max(1,Math.min(5,1+Math.floor((1-l)*5)));if(n<=g.d.n)return false;g.d.n=n;return true},
  chk(g){const d=g.d,r=E.active(g).filter(p=>!d.hit[p]);if(!r.length)return this.timeout(g);if(r.every(p=>d.lk[p]===d.n))d.n<5?d.n++:this.timeout(g)},
  act(g,p,a){const d=g.d;if(g.ph!=='write'||d.hit[p]||d.lk[p]===d.n)return;const t=clean(a.t,30);if(!nz(t))return;
    if(d.w.some(w=>same(t,w))){d.hit[p]=d.n;delete d.no[p]}else{d.no[p]=t;d.lk[p]=d.n}this.chk(g)},
  gone(g){this.chk(g)},
  view(g,p){const d=g.d,s=g.ph==='show';return{c:s?d.c:d.c.slice(0,d.n),n:d.n,my:d.hit[p]||0,no:d.no[p]||'',lk:d.lk[p]===d.n,hit:Object.keys(d.hit).map(q=>({x:E.pub(q),n:d.hit[q],pt:this.PT[d.hit[q]-1]})).sort((a,b)=>b.pt-a.pt),a:s||d.hit[p]?d.w[0]:''}}},

five:{name:'خمس حروف',min:2,desc:'كلمة سرية من خمس حروف، نفسها للكل. عندك ست محاولات، وبعد كل محاولة تعرف أي حرف صح وأي حرف مكانه غلط.',
  PT:[150,120,100,80,60,40],
  // 2 = بمكانه، 1 = موجود بمكان ثاني، 0 = مو موجود
  mark(w,t){const r=[0,0,0,0,0],L=[...w];[...t].forEach((c,i)=>{if(c===w[i]){r[i]=2;L[i]=''}});[...t].forEach((c,i)=>{if(r[i])return;const k=L.indexOf(c);if(k>=0){r[i]=1;L[k]=''}});return r},
  round(g){g.d={w:E.take('five',1)[0],t:{},ok:[],pt:{}};E.phase('write',150,g.A)},
  timeout(g){if(g.ph!=='write')return;const d=g.d;d.ok.forEach((p,i)=>{d.pt[p]=this.PT[d.t[p].length-1]+(i?0:20);E.award(p,d.pt[p])});E.phase('show')},
  act(g,p,a){const d=g.d;if(g.ph!=='write'||g.ok.includes(p))return;const t=clean(a.t,8).replace(/[أإآ]/g,'ا');if(!/^[ابتثجحخدذرزسشصضطظعغفقكلمنهويةى]{5}$/.test(t))return;
    if(t!==d.w&&window.WORDS5&&!window.WORDS5.has(t))return;const l=d.t[p]=d.t[p]||[];if(l.includes(t))return;l.push(t);if(t===d.w){d.ok.push(p);E.done(p)}else if(l.length>=6)E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show',m=q=>(d.t[q]||[]).map(t=>this.mark(d.w,t));return{t:(d.t[p]||[]).map((t,i)=>[t,m(p)[i]]),win:d.ok.includes(p),end:g.ok.includes(p),
    al:g.A.filter(q=>q!==p||s).map(q=>({x:E.pub(q),n:(d.t[q]||[]).length,ok:d.ok.includes(q),pt:d.pt[q]||0,...(s||g.ok.includes(p)?{m:m(q)}:{})})).sort((a,b)=>b.pt-a.pt),w:s||g.ok.includes(p)?d.w:''}}},

four:{name:'أربع مجموعات',min:2,desc:'ستة عشر كلمة ملخبطة، وراها أربع مجموعات. طلّع كل أربع كلمات تجمعها فكرة وحدة، وانتبه من الغلط.',
  round(g){const b=E.take('four',1)[0];g.d={b:shuffle(b),o:shuffle(b.flatMap(x=>x[1])),f:{},m:{},last:{},fin:[],pt:{}};E.phase('write',150,g.A)},
  timeout(g){if(g.ph!=='write')return;const d=g.d;for(const p of g.A){const n=(d.f[p]||[]).length,i=d.fin.indexOf(p);d.pt[p]=n*20+(i<0?0:[40,25,15][i]||10);E.award(p,d.pt[p])}E.phase('show')},
  act(g,p,a){const d=g.d;if(g.ph!=='write'||g.ok.includes(p)||!Array.isArray(a.s))return;const s=[...new Set(a.s)].filter(i=>Number.isInteger(i)&&i>=0&&i<16);if(s.length!==4)return;
    const w=s.map(i=>d.o[i]),f=d.f[p]=d.f[p]||[],n=d.b.map(b=>w.filter(x=>b[1].includes(x)).length),k=n.indexOf(4);
    if(f.some(i=>w.some(x=>d.b[i][1].includes(x))))return;
    if(k>=0){f.push(k);d.last[p]=2;if(f.length===3)f.push([0,1,2,3].find(i=>!f.includes(i)));if(f.length===4){d.fin.push(p);E.done(p)}}
    else{d.m[p]=(d.m[p]||0)+1;d.last[p]=n.includes(3)?1:0;if(d.m[p]>=4)E.done(p)}},
  view(g,p){const d=g.d,s=g.ph==='show',f=d.f[p]||[],G=i=>[d.b[i][0],d.b[i][1]];return{o:d.o.map((w,i)=>[i,w]).filter(([i,w])=>!f.some(k=>d.b[k][1].includes(w))),f:f.map(i=>[i,...G(i)]),m:d.m[p]||0,l:p in d.last?d.last[p]:-1,end:g.ok.includes(p),win:d.fin.includes(p),
    al:g.A.filter(q=>q!==p||s).map(q=>({x:E.pub(q),n:(d.f[q]||[]).length,m:d.m[q]||0,i:d.fin.indexOf(q),pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt),...(s?{all:[0,1,2,3].map(i=>[i,...G(i)])}:{})}}},

dice:{name:'تحت الكوب',min:2,desc:'لكل واحد خمس نرود ما يشوفها غيره. زايد على كم نرد من نفس الرقم موجود عند الكل، وإذا شكيت باللي قبلك قل له: كذاب.',
  round(g){const s=turn(g),i=g.A.indexOf(s),o=[...g.A.slice(i),...g.A.slice(0,i)];g.d={...g.d,h:Object.fromEntries(o.map(p=>[p,[0,0,0,0,0].map(()=>1+Math.floor(Math.random()*6)).sort()])),o,i:0,b:null,log:[],pt:{}};delete g.d.win;delete g.d.dr;g.d.au=0;this.go(g)},
  go(g){const d=g.d;d.now=d.o[d.i%d.o.length];E.phase('turn',40,[d.now])},
  mx:g=>Object.keys(g.d.h).length*5,
  // أقل زودة مسموحة
  low(g){const b=g.d.b;return!b?{c:1,f:1}:b.f<6?{c:b.c,f:b.f+1}:{c:b.c+1,f:1}},
  can(g,c,f){const b=g.d.b;return Number.isInteger(c)&&Number.isInteger(f)&&f>=1&&f<=6&&c>=1&&c<=this.mx(g)&&(!b||c>b.c||c===b.c&&f>b.f)},
  raise(g,p,c,f){const d=g.d;d.b={p,c,f};d.log.push(d.b);d.i=d.o.indexOf(p)+1;this.go(g)},
  call(g,p){const d=g.d,b=d.b;d.n=Object.values(d.h).flat().filter(x=>x===b.f).length;d.by=p;d.win=d.n>=b.c?b.p:p;d.los=d.n>=b.c?p:b.p;
    for(const q of g.A){d.pt[q]=q===d.win?100:q===d.los?0:40;E.award(q,d.pt[q])}E.phase('show')},
  timeout(g){if(g.ph!=='turn')return;const d=g.d,m=this.low(g),p=d.now;d.au=(d.au||0)+1;d.au<3&&this.can(g,m.c,m.f)?this.raise(g,p,m.c,m.f):this.call(g,p)},
  act(g,p,a){const d=g.d;if(g.ph!=='turn'||p!==d.now)return;d.au=0;if(a.no){if(d.b)this.call(g,p);return}if(this.can(g,a.c,a.f))this.raise(g,p,a.c,a.f)},
  gone(g,p){const d=g.d,w=d.o.indexOf(p),k=d.i%d.o.length;d.o=d.o.filter(q=>q!==p);if(d.b&&d.b.p===p){d.b=null;d.log=[]}d.i=w<k?k-1:k;if(g.ph==='turn'&&(d.now===p||!d.o.includes(d.now)))this.go(g)},
  end(g){if(g.ph==='turn'&&!g.d.b){const p=g.d.now;g.d.b={p,c:1,f:1};g.d.i++;g.d.now=g.d.o[g.d.i%g.d.o.length]}if(g.ph==='turn')this.call(g,g.d.now)},
  view(g,p){const d=g.d,s=g.ph==='show';return{my:d.h[p]||[],mx:this.mx(g),now:E.pub(d.now),me:p===d.now&&!s,b:d.b?{x:E.pub(d.b.p),c:d.b.c,f:d.b.f}:null,low:this.low(g),log:d.log.slice(-4,-1).map(b=>({x:E.pub(b.p),c:b.c,f:b.f})),cups:d.o.map(E.pub),
    ...(s?{n:d.n,by:E.pub(d.by),win:E.pub(d.win),los:E.pub(d.los),all:Object.keys(d.h).filter(q=>g.A.includes(q)).map(q=>({x:E.pub(q),h:d.h[q],pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

tug:{name:'شد الحبل',min:4,desc:'فريقين يتقسمون لحالهم، وكل واحد تجيه أسئلة سريعة بجواله. كل جواب صح يسحب الحبل لفريقك، وكل غلط يرخيه.',
  END:7,
  ask(g,p){const d=g.d,k=d.k[p]=(d.k[p]||0)+1;let q;
    if(k%3===0){const R=n=>Math.floor(Math.random()*n),t=R(3),a=3+R(t===2?7:16),b=2+R(t===2?8:9),x=Math.max(a,b),y=Math.min(a,b),v=t===0?a+b:t===1?x-y:a*b,o=new Set([v]);while(o.size<3)o.add(Math.max(0,v+[-10,-2,-1,1,2,10][R(6)]));q=['كم '+(t===0?`${a} + ${b}`:t===1?`${x} − ${y}`:`${a} × ${b}`)+'؟',...[...o].map(String)]}
    else q=window.RAS[d.ix[p][k%d.ix[p].length]];
    const o=shuffle([0,1,2]);d.q[p]={t:q[0],o:o.map(i=>q[1+i]),a:o.indexOf(0)}},
  round(g){const A=shuffle(g.A),ix=window.RAS.map((_,i)=>i);g.d={T:{},q:{},k:{},c:{},l:{},ix:{},n:[0,0]};const d=g.d,f=Math.floor(Math.random()*2);A.forEach((p,i)=>{d.T[p]=(i+f)%2;d.c[p]=0;d.ix[p]=shuffle(ix).slice(0,60);this.ask(g,p)});E.phase('go',60)},
  // الفرق بالمتوسط، عشان لو فريق زايد واحد ما يظلم الثاني
  pull(g){const d=g.d,m=[0,1].map(t=>{const a=g.A.filter(p=>d.T[p]===t);return a.length?a.reduce((x,p)=>x+d.c[p],0)/a.length:0});return m[0]-m[1]},
  timeout(g){if(g.ph!=='go')return;const d=g.d,v=this.pull(g);d.win=Math.abs(v)<.01?-1:v>0?0:1;d.pt={};for(const p of g.A){d.pt[p]=d.c[p]*5+(d.win<0?30:d.T[p]===d.win?60:0);E.award(p,d.pt[p])}E.phase('show')},
  act(g,p,a){const d=g.d;if(g.ph!=='go'||a.k!==d.k[p]||![0,1,2].includes(a.i))return;const ok=a.i===d.q[p].a;d.c[p]=Math.max(0,d.c[p]+(ok?1:-1));d.l[p]=ok?1:0;this.ask(g,p);if(Math.abs(this.pull(g))>=this.END)this.timeout(g)},
  gone(g,p){delete g.d.T[p];if([0,1].some(t=>!g.A.some(q=>g.d.T[q]===t)))this.timeout(g)},
  view(g,p){const d=g.d,s=g.ph==='show',q=d.q[p];return{t:d.T[p]??-1,tm:[0,1].map(t=>g.A.filter(q=>d.T[q]===t).map(E.pub)),v:Math.max(-1,Math.min(1,this.pull(g)/this.END)),l:p in d.l?d.l[p]:-1,c:d.c[p]||0,...(q&&!s?{q:q.t,o:q.o,k:d.k[p]}:{}),...(s?{win:d.win,res:g.A.map(q=>({x:E.pub(q),t:d.T[q],c:d.c[q],pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

last:{name:'آخر واحد',min:3,one:1,desc:'الكل يجاوب نفس السؤال. كل غلطة تنقص قلب من قلوبك الثلاثة، وآخر واحد يبقى هو الفايز.',
  MAX:20,
  live:g=>g.A.filter(p=>g.d.h[p]>0),
  round(g){g.d={h:Object.fromEntries(g.A.map(p=>[p,3])),n:0,st:{},bk:{},rt:{},o:[],a:{},pt:{}};this.ask(g)},
  ask(g){const d=g.d;d.n++;d.a={};if(d.n%2){const q=E.take('quiz',1)[0],o=shuffle([q[1],...q[2]]);d.q={t:q[0],o,a:o.indexOf(q[1]),x:''}}else{const q=E.take('tf',1)[0];d.q={t:q[0],o:['صح','خطأ'],a:q[1]?0:1,x:q[2]||''}}E.phase('a'+d.n,Math.max(9,17-Math.floor(d.n/2)),this.live(g))},
  fin(g){const d=g.d;if(g.ph==='show')return;const L=this.live(g),m=Math.max(0,...L.map(p=>d.h[p])),w=L.filter(p=>d.h[p]===m),R=[...L.filter(p=>d.h[p]<m).sort((a,b)=>d.h[b]-d.h[a]),...d.o.filter(p=>g.A.includes(p)&&!d.h[p]).reverse()];
    d.w=w;for(const p of g.A){const i=R.indexOf(p);d.pt[p]=(w.includes(p)?150:[80,50,30][i]||10)+(d.rt[p]||0)*5;E.award(p,d.pt[p])}E.phase('show')},
  end(g){this.fin(g)},
  timeout(g){const d=g.d;if(g.ph[0]==='s'){if(g.ph==='show')return;return this.live(g).length<2||d.n>=this.MAX?this.fin(g):this.ask(g)}
    if(g.ph[0]!=='a')return;const L=this.live(g),bad=L.filter(p=>d.a[p]!==d.q.a);
    // إذا السؤال بيطلع الكل مرة وحدة ما ينقص أحد
    d.sp=bad.length===L.length&&bad.every(p=>d.h[p]===1)?1:0;d.ch={};
    if(!d.sp)bad.forEach(p=>{d.h[p]--;d.ch[p]=-1;if(!d.h[p]){d.o=d.o.filter(q=>q!==p);d.o.push(p);d.st[p]=0}});
    L.forEach(p=>{if(!bad.includes(p))d.rt[p]=(d.rt[p]||0)+1});
    // اللي طلع يقدر يرجع مرة وحدة: ثلاث أجوبة صح ورا بعض
    g.A.filter(p=>!L.includes(p)&&!d.bk[p]).forEach(p=>{d.st[p]=d.a[p]===d.q.a?(d.st[p]||0)+1:0;if(d.st[p]>=3&&this.live(g).length>1){d.h[p]=1;d.bk[p]=1;d.ch[p]=1;d.o=d.o.filter(q=>q!==p)}});
    E.phase('s'+d.n,d.q.x?8:6)},
  act(g,p,a){const d=g.d;if(g.ph[0]!=='a'||p in d.a||!Number.isInteger(a.i)||a.i<0||a.i>=d.q.o.length)return;d.a[p]=a.i;if(d.h[p]>0)E.done(p)},
  gone(g){if(this.live(g).length<2)this.fin(g)},
  view(g,p){const d=g.d,s=g.ph[0]==='s',e=g.ph==='show';return{t:d.q.t,o:d.q.o,n:d.n,my:p in d.a?d.a[p]:-1,h:d.h[p]??-1,st:d.st[p]||0,bk:!!d.bk[p],al:g.A.map(q=>({x:E.pub(q),h:d.h[q]||0,c:s&&d.ch?d.ch[q]||0:0})).sort((a,b)=>b.h-a.h),...(s?{a:d.q.a,x:d.q.x,sp:d.sp||0}:{}),...(e?{w:(d.w||[]).map(E.pub),res:g.A.map(q=>({x:E.pub(q),rt:d.rt[q]||0,h:d.h[q],pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

few:{name:'عكس التيار',min:3,desc:'هنا الفوز للي يختار غير الناس. كل جولة تحدي: الجهة الأقل عدد، أو أصغر رقم ما كرره أحد، أو صندوق تتقاسمه مع اللي اختاره.',
  round(g){if(!g.bag||!g.bag.length)g.bag=shuffle(['two','uniq','box']);const k=g.bag.pop(),n=g.A.length;let o;
    if(k==='two')o=[...E.take('know',1)[0]];else if(k==='uniq')o=Array.from({length:Math.max(5,Math.min(12,n+1))},(_,i)=>String(i+1));else o=shuffle([[150,90,60],[120,100,40],[180,80,50]])[0].map(String);
    if(k==='box')o=shuffle(o);g.d={k,o,a:{},pt:{}};E.phase('pick',30,g.A)},
  timeout(g){if(g.ph!=='pick')return;const d=g.d,c=d.o.map((_,i)=>g.A.filter(p=>d.a[p]===i)),has=c.filter(x=>x.length);
    if(d.k==='two'){if(has.length===2){const m=Math.min(c[0].length,c[1].length);c.forEach(x=>x.forEach(p=>d.pt[p]=c[0].length===c[1].length?30:x.length===m?70:0))}}
    else if(d.k==='uniq'){const u=c.findIndex(x=>x.length===1);d.u=u;c.forEach((x,i)=>{if(x.length===1)d.pt[x[0]]=i===u?100:30})}
    else c.forEach((x,i)=>x.forEach(p=>d.pt[p]=Math.floor(+d.o[i]/x.length/5)*5));
    for(const p in d.pt)E.award(p,d.pt[p]);E.phase('show')},
  act(g,p,a){const d=g.d;if(g.ph!=='pick'||p in d.a||!Number.isInteger(a.i)||a.i<0||a.i>=d.o.length)return;d.a[p]=a.i;E.done(p)},
  ed(g,p){if(g.ph!=='pick')return false;delete g.d.a[p]},
  view(g,p){const d=g.d,s=g.ph==='show';return{k:d.k,o:d.o,my:p in d.a?d.a[p]:-1,...(s?{by:d.o.map((_,i)=>g.A.filter(q=>d.a[q]===i).map(E.pub)),pt:d.o.map((_,i)=>{const q=g.A.find(q=>d.a[q]===i);return q?d.pt[q]||0:0}),me:d.pt[p]||0,u:d.u??-1}:{})}}},

code:{name:'كلمة السر',min:4,one:1,desc:'فريقين ولكل فريق كابتن يشوف كلمات فريقه. يعطيهم كلمة وحدة تدل على أكثر من كلمة، وهم يخمنون. وانتبهوا من القنبلة.',
  round(g){const A=shuffle(g.A),w=E.take('code',20).map(x=>x),f=Math.floor(Math.random()*2),k=shuffle([...Array(7).fill(f),...Array(6).fill(1-f),...Array(6).fill(2),3]);
    g.d={T:Object.fromEntries(A.map((p,i)=>[p,i%2])),cap:[A[0],A[1]],b:w.map((x,i)=>({w:x,k:k[i],o:0})),t:f,n:0,v:{},log:[],pt:{},hn:null};this.turn(g)},
  tm:(g,t)=>g.A.filter(p=>g.d.T[p]===t),
  left:(g,t)=>g.d.b.filter(x=>x.k===t&&!x.o).length,
  turn(g){const d=g.d;d.n++;d.v={};d.hn=null;if(d.n>14)return this.fin(g,this.left(g,0)===this.left(g,1)?-1:this.left(g,0)<this.left(g,1)?0:1,'n');E.phase('h'+d.n,90)},
  pass(g){g.d.t=1-g.d.t;this.turn(g)},
  fin(g,w,why){const d=g.d;if(g.ph==='show')return;d.win=w;d.why=why;for(const p of g.A){const t=d.T[p];d.pt[p]=(w===t?120:w<0?50:0)+d.b.filter(x=>x.k===t&&x.o).length*10;E.award(p,d.pt[p])}E.phase('show')},
  end(g){const a=this.left(g,0),b=this.left(g,1);this.fin(g,a===b?-1:a<b?0:1,'n')},
  timeout(g){if(g.ph!=='show')this.pass(g)},
  // تنفتح الكلمة إذا اختارها أكثر من نص المخمنين الموجودين
  chk(g){const d=g.d;if(g.ph[0]!=='g')return;const G=E.active(g).filter(p=>d.T[p]===d.t&&p!==d.cap[d.t]),c=count(Object.fromEntries(G.filter(p=>p in d.v).map(p=>[p,d.v[p]])));if(!G.length||!c.one||c.mx*2<=G.length)return;
    const i=+c.one;d.v={};if(i<0)return this.pass(g);const x=d.b[i];x.o=1;d.hn.g++;d.log.push([d.t,x.w,x.k]);
    if(x.k===3)return this.fin(g,1-d.t,'b');for(const t of[d.t,1-d.t])if(!this.left(g,t))return this.fin(g,t,'w');
    if(x.k!==d.t||d.hn.g>d.hn.n)this.pass(g)},
  act(g,p,a){const d=g.d;
    if(g.ph[0]==='h'&&p===d.cap[d.t]){const t=clean(a.t,20),z=nz(t);if(!z||!Number.isInteger(a.n)||a.n<1||a.n>7)return;d.bad='';if(t.includes(' ')){d.bad='كلمة وحدة بس';return}if(d.b.some(x=>!x.o&&(same(t,x.w)||nz(x.w).includes(z)&&z.length>2||z.includes(nz(x.w))))){d.bad='هالكلمة موجودة باللوحة، غيّرها';return}
      d.hn={w:t,n:a.n,g:0};(d.hs=d.hs||[]).push([d.t,t,a.n]);d.v={};E.phase('g'+d.n,100)}
    else if(g.ph[0]==='g'&&d.T[p]===d.t&&p!==d.cap[d.t]&&Number.isInteger(a.i)&&a.i>=-1&&a.i<20&&!(a.i>=0&&d.b[a.i].o)){if(a.i<0&&!d.hn.g)return;if(d.v[p]===a.i)delete d.v[p];else d.v[p]=a.i;this.chk(g)}},
  gone(g,p){const d=g.d,t=d.T[p];delete d.v[p];const L=this.tm(g,t);if(L.length<2)return this.fin(g,1-t,'q');if(d.cap[t]===p){d.cap[t]=L[0];delete d.v[L[0]]}this.chk(g)},
  view(g,p){const d=g.d,s=g.ph==='show',t=g.A.includes(p)?d.T[p]:-1,cap=t>=0&&d.cap[t]===p;return{b:d.b.map((x,i)=>({w:x.w,k:x.o||cap||s?x.k:-1,o:x.o,v:t===d.t?Object.keys(d.v).filter(q=>d.v[q]===i).map(E.pub):[]})),t,cap,on:d.t,caps:d.cap.map(E.pub),tm:[0,1].map(x=>this.tm(g,x).map(E.pub)),lf:[this.left(g,0),this.left(g,1)],h:d.hn,hs:(d.hs||[]).slice(0,d.hn&&!s?-1:undefined).slice(-6),bad:cap&&t===d.t?d.bad||'':'',ps:t===d.t?Object.keys(d.v).filter(q=>d.v[q]===-1).map(E.pub):[],my:p in d.v?d.v[p]:-2,
    ...(s?{win:d.win,why:d.why,res:g.A.map(q=>({x:E.pub(q),t:d.T[q],pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

mine:{name:'مين كتبها؟',min:3,desc:'سؤال عنك أنت. كل واحد يكتب جوابه بالسر، وبعدها تطلع الأجوبة بدون أسماء وتخمنون مين كتب كل واحد.',
  // لين خمس أجوبة بالجولة، والأولوية للي ما طلع جوابه قبل
  round(g){g.seen=g.seen||{};g.d={q:E.take('mine',1)[0],al:[...g.A],a:{},o:[],i:0,v:[],pt:{}};E.phase('write',75,g.A)},
  // صاحب الجواب يختار تمويه، ولا كان انكشف من علامة ✓ اللي ما تطلع عليه
  ask(g){g.d.v[g.d.i]={};E.phase('guess',30,g.A)},
  timeout(g){const d=g.d;
    if(g.ph==='write'){d.o=shuffle(shuffle(Object.keys(d.a)).sort((a,b)=>(g.seen[a]||0)-(g.seen[b]||0)).slice(0,5));d.o.forEach(p=>g.seen[p]=(g.seen[p]||0)+1);return d.o.length?this.ask(g):E.phase('show')}
    if(g.ph==='guess'){if(++d.i<d.o.length)return this.ask(g);
      d.o.forEach((p,i)=>{for(const q in d.v[i]){if(q===p)continue;const w=d.v[i][q]===p?q:p,n=w===q?50:20;d.pt[w]=(d.pt[w]||0)+n}});for(const p in d.pt)E.award(p,d.pt[p]);E.phase('show')}},
  act(g,p,a){const d=g.d;if(g.ph==='write'){const t=clean(a.t,60);if(!nz(t))return;d.a[p]=t;E.done(p)}
    else if(g.ph==='guess'){const t=E.pid(a.x);if(!t||!d.al.includes(t)||t===p||p in d.v[d.i])return;d.v[d.i][p]=t;E.done(p)}},
  ed(g,p){delete(g.ph==='write'?g.d.a:g.d.v[g.d.i])[p]},
  view(g,p){const d=g.d,k=g.ph==='guess',s=g.ph==='show';return{q:d.q,my:d.a[p]||'',...(k?{t:d.a[d.o[d.i]],i:d.i+1,n:d.o.length,own:d.o[d.i]===p,v:d.v[d.i][p]?E.pub(d.v[d.i][p]):0,can:d.al.filter(q=>q!==p&&E.pub(q)).map(E.pub)}:{}),
    ...(s?{o:d.o.map((q,i)=>({x:E.pub(q),t:d.a[q],by:Object.keys(d.v[i]||{}).filter(r=>r!==q&&d.v[i][r]===q).map(E.pub)})),pt:d.al.filter(E.pub).map(q=>({x:E.pub(q),pt:d.pt[q]||0})).sort((a,b)=>b.pt-a.pt)}:{})}}},

mathal:{name:'كمّل المثل',min:2,desc:'يطلع لك أول المثل، وأنت تكمّله. أول من يكمّلها صح ياخذ أكثر.',
  round(g){const[q]=E.take('mathal',1);g.d={q:q[0],a:q[1],hit:[],no:{},near:{}};E.phase('write',40)},
  timeout(g){if(g.ph==='write')E.phase('show')},
  tick(g,l){if(g.ph!=='write'||g.d.tip||l>.5)return false;g.d.tip=1;return true},
  // تكفي الكلمة المهمة من التكملة
  act(g,p,a){const d=g.d;if(g.ph!=='write'||d.hit.includes(p))return;const t=clean(a.t,40);if(!nz(t))return;const w=t.split(' ');
    if(d.a.some(x=>same(x,t)||(!x.includes(' ')&&nz(x).length>2&&w.length<6&&w.some(y=>same(x,y))))){d.hit.push(p);E.award(p,[100,80,65,50,40][d.hit.length-1]||30);if(E.active(g).every(q=>d.hit.includes(q)))E.phase('show')}
    else{d.no[p]=t;d.near[p]=d.a.some(x=>close(t,x))}},
  view(g,p){const d=g.d,k=g.ph==='show'||d.hit.includes(p);return{q:d.q,hit:d.hit.map(E.pub),iHit:d.hit.includes(p),no:d.no[p]||'',near:!!d.near[p],tip:d.tip?[d.a[0][0],d.a[0].split(' ').length]:null,a:k?d.a[0]:''}}},

seven:{name:'احذر السبعة',min:2,desc:'نردين ينرمون والنقاط تتجمع قدامكم. اسحبها لك بأي وقت، أو كمّل وخاطر. إذا طلع مجموعهم سبعة، ضاعت على كل اللي ما سحب.',
  round(g){g.d={al:[...g.A],n:0,pot:0,z:[],out:{},st:{},boom:0};this.roll(g)},
  in(g){return g.A.filter(p=>!(p in g.d.out))},
  // أول ثلاث رميات أمان. بعدها السبعة تضيّع، والنردين المتشابهين يدبلون
  roll(g){const d=g.d;if(!this.in(g).length||d.n>=12)return this.fin(g);const r=()=>1+Math.floor(Math.random()*6);d.n++;d.z=[r(),r()];d.st={};const s=d.z[0]+d.z[1],safe=d.n<=3;d.was=d.pot;
    if(s===7&&!safe){d.boom=d.pot;d.pot=0;return E.phase('show')}
    d.pot=Math.min(500,s===7?d.pot+40:d.z[0]===d.z[1]&&!safe?d.pot*2:d.pot+s);E.phase('roll',10,this.in(g))},
  fin(g){const d=g.d;this.in(g).forEach(p=>this.bank(g,p));E.phase('show')},
  bank(g,p){g.d.out[p]=g.d.pot;E.award(p,g.d.pot)},
  timeout(g){if(g.ph==='roll')this.roll(g)},
  end(g){if(g.ph==='roll')this.fin(g)},
  act(g,p,a){const d=g.d;if(g.ph!=='roll'||p in d.out||p in d.st)return;if(a.y===1){this.bank(g,p);d.st[p]=1}else if(a.y===0)d.st[p]=0;else return;E.done(p)},
  view(g,p){const d=g.d,s=g.ph==='show';return{n:d.n,pot:d.pot,z:d.z,safe:d.n<=3,dbl:d.n>3&&d.z[0]===d.z[1],boom:d.boom,my:p in d.out?d.out[p]:-1,k:p in d.st,
    // اللي سحب بهالرمية ما ينكشف لين الرمية الجاية
    out:Object.keys(d.out).filter(q=>E.pub(q)&&(s||d.st[q]!==1||q===p)).map(q=>({x:E.pub(q),pt:d.out[q]})).sort((a,b)=>b.pt-a.pt),lost:s?d.al.filter(q=>E.pub(q)&&!(q in d.out)).map(E.pub):[]}}},

wolf:{name:'الذيب',min:5,one:1,desc:'بينكم ذيب ياكل واحد كل ليلة. الطبيب يحمي، والعرّاف يكشف، والباقين يتناقشون ويطردون اللي يشكون فيه.',
  round(g){const o=shuffle(g.A),n=o.length,w=n<=6?1:n<=10?2:3,r={};o.forEach((p,i)=>r[p]=i<w?'w':i===w?'d':i===w+1?'s':'v');g.d={r,al:[...g.A],day:0,pk:{},seen:{},log:[],out:null,win:''};E.phase('role',20,g.A)},
  live(g){return g.d.al.filter(p=>g.A.includes(p))},
  won(g){const a=this.live(g),w=a.filter(p=>g.d.r[p]==='w').length;g.d.win=!w?'v':w>=a.length-w?'w':'';if(!g.d.win)return false;this.end(g);return true},
  end(g){const d=g.d;if(g.ph==='show')return;d.pt={};if(d.win)g.A.forEach(p=>{if((d.r[p]==='w')===(d.win==='w')){d.pt[p]=100+(d.al.includes(p)?50:0);E.award(p,d.pt[p])}});E.phase('show')},
  night(g){const d=g.d;d.day++;d.pk={};E.phase('n'+d.day,45,this.live(g))},
  timeout(g){const d=g.d,L=this.live(g);
    if(g.ph==='role')return this.night(g);
    if(g.ph[0]==='n'){const by=k=>L.filter(p=>d.r[p]===k&&d.pk[p]),v=by('w').map(p=>d.pk[p]),c=count(v),top=shuffle(Object.keys(c.c).filter(p=>c.c[p]===c.mx))[0],doc=by('d')[0],see=by('s')[0];
      if(see)d.seen[d.pk[see]]=d.r[d.pk[see]]==='w'?1:0;d.saved=!!top&&!!doc&&d.pk[doc]===top;d.out=top&&!d.saved?top:null;if(d.out){d.al=d.al.filter(p=>p!==d.out);d.log.push([d.out,'n',d.day])}
      if(this.won(g))return;d.pk={};return E.phase('talk')}
    if(g.ph==='talk'){d.pk={};return E.phase('v'+d.day,45,L)}
    if(g.ph[0]==='v'){const c=count(d.pk);d.out=c.one&&c.one!=='-'?c.one:null;if(d.out){d.al=d.al.filter(p=>p!==d.out);d.log.push([d.out,'v',d.day])}if(this.won(g))return;return E.phase('r'+d.day,12,this.live(g))}
    if(g.ph[0]==='r')return this.night(g)},
  ed(g,p){if(!/^[nv]\d/.test(g.ph))return false;delete g.d.pk[p]},
  gone(g,p){g.d.al=g.d.al.filter(q=>q!==p);if(g.ph!=='show')this.won(g)},
  act(g,p,a){const d=g.d;if((g.ph==='role'||g.ph[0]==='r')&&a.ok)return E.done(p);if(!d.al.includes(p)||d.pk[p])return;
    const t=E.pid(a.x);if(g.ph[0]==='n'){if(!this.live(g).includes(t)||(t===p&&d.r[p]!=='d')||(d.r[p]==='w'&&d.r[t]==='w'))return;d.pk[p]=t;E.done(p)}
    else if(g.ph[0]==='v'){if(a.x===0)d.pk[p]='-';else{if(!this.live(g).includes(t)||t===p)return;d.pk[p]=t}E.done(p)}},
  view(g,p){const d=g.d,s=g.ph==='show',inA=g.A.includes(p),me=inA?d.r[p]:'',dead=inA&&!d.al.includes(p),L=this.live(g),n=Object.values(d.r).filter(x=>x==='w').length;
    return{r:me,dead,day:d.day,nw:n,k:d.pk[p]==='-'?-1:d.pk[p]?E.pub(d.pk[p]):0,al:L.map(E.pub),can:L.filter(q=>(q!==p||(g.ph[0]==='n'&&me==='d'))&&!(g.ph[0]==='n'&&me==='w'&&d.r[q]==='w')).map(E.pub),out:d.out?E.pub(d.out):0,or:d.out&&(g.ph[0]==='r')?d.r[d.out]:'',saved:g.ph==='talk'&&!!d.saved,
      pals:me==='w'?g.A.filter(q=>q!==p&&d.r[q]==='w').map(E.pub):[],seen:me==='s'?Object.keys(d.seen).map(q=>[E.pub(q),d.seen[q]]):[],
      ...(dead||s?{all:g.A.map(q=>[E.pub(q),d.r[q],d.al.includes(q)?1:0])}:{}),...(s?{win:d.win,pt:g.A.map(q=>[E.pub(q),(d.pt||{})[q]||0]),log:d.log.filter(x=>E.pub(x[0])).map(([q,k,n])=>[E.pub(q),k,n])}:{})}}}
});
window.GAMES=G;window.GT=T;
}
