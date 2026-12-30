// الغرفة: جوال الهوست هو السيرفر، والباقين يتصلون فيه مباشرة (PeerJS)
{
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const qs=new URLSearchParams(location.search);
const PS=['localhost','127.0.0.1'].includes(location.hostname)?qs.get('ps'):null; // سيرفر تجربة محلي
const opts=()=>{if(!PS)return{debug:0,config:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']},{urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}],sdpSemantics:'unified-plan'}};const[h,p]=PS.split(':');return{host:h,port:+p,path:'/',secure:false,key:'peerjs',debug:0}};
let me=LS.get('sahra-pid');if(!me){me='u-'+Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(36)).join('').padEnd(12,'0').slice(0,20);LS.set('sahra-pid',me)}
const PRE='sahra-';let peer=null;
// الرسائل الكبيرة (مثل الرسمات) تنقسم أجزاء، لأن القناة ما تتحمل أكثر من 16 كيلوبايت بالرسالة
const CH=3500,parts=m=>{const s=JSON.stringify(m);if(s.length<=CH)return[m];const n=Math.ceil(s.length/CH);return Array.from({length:n},(_,i)=>({t:'c',i,n,d:s.slice(i*CH,i*CH+CH)}))};
const whole=(b,m)=>{if(!m||m.t!=='c')return m;if(!(m.n>0&&m.n<=300)||typeof m.d!=='string'||m.d.length>CH)return null;if(m.i===0)b.a=[];if(!b.a||b.a.length!==m.i)return null;b.a.push(m.d);if(b.a.length<m.n)return null;const s=b.a.join('');b.a=null;try{return JSON.parse(s)}catch(e){return null}};

// الأسئلة اللي طلعت بهالجوال. ترسلها لصاحب الغرفة عشان ما تتكرر لو الغرفة على جوال غير: كل سؤال بت واحد
const RK=i=>{const r=window.RAS[i];return window.RAS.findIndex(y=>y[0]===r[0])===i?r[0]:r[0]+'|'+r[1]}; // نفس اسم السؤال في ras/index.html
const SEEN=window.SEEN={
  mine(){const o={};try{for(const id of Object.keys(localStorage)){if(!id.startsWith('sahra-used-'))continue;const b=[];for(const i of JSON.parse(LS.get(id))||[])if(Number.isInteger(i)&&i>=0&&i<4000)b[i>>2]=(b[i>>2]||0)|1<<(i&3);o[id.slice(11)]=Array.from(b,x=>(x||0).toString(16)).join('')}}catch(e){}return o},
  // أسئلة راس براس في لفّة نفسها أسئلة شد الحبل، فاللي طلع هناك ما يطلع هنا
  ras(){try{const t=new Set(JSON.parse(LS.get('jawal-used-ras'))||[]),u=JSON.parse(LS.get('sahra-used-ras'))||[],n=[];if(t.size)window.RAS.forEach((r,i)=>{if(t.has(RK(i))&&!u.includes(i))n.push(i)});if(n.length)LS.set('sahra-used-ras',JSON.stringify([...u,...n]))}catch(e){}},
  read(o){const r={};if(o&&typeof o==='object')for(const k of Object.keys(o).slice(0,60))if(typeof o[k]==='string'&&o[k].length<=1000&&/^[0-9a-f]*$/.test(o[k])&&Object.hasOwn(window.D,k)){const s=r[k]=new Set();[...o[k]].forEach((c,j)=>{const x=parseInt(c,16);for(let b=0;b<4;b++)if(x>>b&1)s.add(j*4+b)})}return r},
  add(l){if(!Array.isArray(l))return;const m={};for(const e of l.slice(0,300))if(Array.isArray(e)&&/^[a-z]{2,8}$/.test(e[0])&&Number.isInteger(e[1])&&e[1]>=0&&e[1]<4000)(m[e[0]]=m[e[0]]||[]).push(e[1]);
    for(const k in m){let u=[];try{u=JSON.parse(LS.get('sahra-used-'+k))||[]}catch(e){}LS.set('sahra-used-'+k,JSON.stringify([...u.filter(i=>!m[k].includes(i)),...m[k]]));
      if(k==='ras')try{const l=JSON.parse(LS.get('jawal-used-ras'))||[],q=m[k].map(i=>window.RAS[i]&&RK(i)).filter(x=>x&&!l.includes(x));LS.set('jawal-used-ras',JSON.stringify([...l,...q]))}catch(e){}}}};
// كل لعبة: من وين أسئلتها وكم تحتاج بالجولة. اللي مو هنا ما تعتمد على أسئلة، أو حروفها قليلة وعادي ترجع (ihj)
const NEED={draw:[['draw',6]],lie:[['kdb',1]],who:[['who',1]],mind:[['mind',1]],sus:[['sus',1]],nadra:[['nadra',1]],race:[['race',1]],bid:[['race',1,r=>r.names.length>=7]],emoji:[['emoji',1]],quiz:[['quiz',1]],tf:[['tf',1]],near:[['near',1]],order:[['order',1]],know:[['know',1]],quip:[['quip',1]],wave:[['wave',1]],fake:[['fake',1]],hint:[['hint',1]],clue:[['clue',1]],five:[['five',1]],four:[['four',1]],last:[['quiz',10],['tf',10]],code:[['code',20]],mine:[['mine',1]],mathal:[['mathal',1]],few:[['know',1]]};

// ---------- الهوست ----------
function host(cb){ // cb: H, onView, onStroke, onStrokes, onNet, saved
  const conns=new Map();let SK=[];const H=cb.H;let g=H.g;
  const online=p=>p===me||!!(H.pl[p]&&H.pl[p].on&&!H.pl[p].out);
  H.ban=H.ban||{};H.n=H.n||5;
  const pub=p=>H.pl[p]?H.pl[p].x:0;
  // الليدر: صاحب الغرفة يقدر يسلّم التحكم لغيره. الغرفة تبقى على جواله، ولو الليدر انقطع يرجع التحكم له
  const lead=()=>H.ld&&online(H.ld)?H.ld:me;
  const key=()=>g?g.id+g.r+g.ph:H.ph;
  // الانتقال التلقائي: 15 ثانية على شاشة النتيجة وبعدها الجولة الجاية
  const rest=()=>{const a=H.auto&&!GM[g.id].one;g.dur=a?15:0;g.end=a?Date.now()+15e3:0};
  const raw=(c,m)=>{if(c.open)try{parts(m).forEach(p=>c.send(p))}catch(e){}};
  const used=k=>{try{const u=JSON.parse(LS.get('sahra-used-'+k));return Array.isArray(u)?u:[]}catch(e){return[]}};
  // الكاتيقوريات المختارة لكل لعبة لحالها
  const picks=k=>H.cs&&Object.hasOwn(H.cs,k)?H.cs[k].filter(c=>window.CATS9.cats(k).includes(c)):[];
  // وش شاف كل واحد قبل بجواله، ووش طلع بالجولة. ما نعلّم الجوالات إلا بعد ما تنكشف الجولة
  const seen={},past=[];let news=[];
  const own=(u,p)=>u.filter(e=>!e[2]||e[2]===p).map(e=>e.slice(0,2));
  const tell=()=>{if(!news.length||!g)return;const u=news;news=[];past.push([u,[...g.A]]);if(past.length>80)past.shift();for(const p of g.A){const s=seen[p]=seen[p]||{};own(u,p).forEach(([k,i])=>(s[k]=s[k]||new Set()).add(i))}for(const[c,x]of conns)if(x.p&&g.A.includes(x.p))raw(c,{t:'us',u:own(u,x.p)})};
  // الجديد: ما طلع بهالجوال، ولا شافه أحد من الموجودين، ولا طلعت نفس معلومته بلعبة ثانية
  const now=k=>g?((g.T=g.T||{})[k]=g.T[k]||[]):[];
  const fresh=(k,f)=>{const C=window.CATS9,u=new Set([...used(k),...now(k)]),S=Object.keys(H.pl).filter(online).map(p=>seen[p]&&seen[p][k]).filter(Boolean),r=[];window.D[k].forEach((q,i)=>{if(!u.has(i)&&!C.off(k,i)&&!S.some(s=>s.has(i))&&(!f||f(q)))r.push(i)});return r};
  // كم جولة باقية بأسئلة جديدة. ‎-1 يعني اللعبة ما تعتمد على أسئلة
  const left=id=>NEED[id]?Math.min(...NEED[id].map(([k,n,f])=>Math.floor(fresh(k,f).length/n))):-1;
  const dry=id=>!(H.re&&H.re[id])&&left(id)===0;
  // نعلّم السؤال وتوأمه (نفس المعلومة بلعبة ثانية) إنه طلع
  const mark=(k,ix)=>{const m={};for(const i of ix)for(const[a,b]of[[k,i],...(window.TWINS?window.TWINS(k,i):[])])(m[a]=m[a]||[]).push(b);for(const a in m){const u=used(a);LS.set('sahra-used-'+a,JSON.stringify([...u.filter(i=>!m[a].includes(i)),...m[a]]));news.push(...m[a].map(i=>[a,i]))}};
  const E={
    phase(ph,sec,wait){if(sec&&g.id!=='flash'&&g.id!=='code')sec=Math.round(sec*(H.pace||1));g.ph=ph;g.end=sec?Date.now()+sec*1000:0;g.dur=sec||0;g.wait=wait?[...wait]:null;g.ok=[];g.hold=null;if(ph==='show'){rest();tell()}},
    done(p){if(!g.ok.includes(p))g.ok.push(p)},
    award(p,n){if(H.pl[p])H.pl[p].gs+=n},
    pub,pid:x=>Object.keys(H.pl).find(p=>H.pl[p].x===x),isHost:p=>p===lead(),
    active:g=>g.A.filter(online),
    title(p,t){(H.titles[p]=H.titles[p]||[]).push(t)},
    strokes(s){SK=s},
    ct:i=>(H.ct||[90,90])[i], // كلمة السر: وقت التلميح ووقت التخمين
    // يسحب n أسئلة ما طلعت قبل. f شرط اللعبة، وsoft يعني معروضة بس وما انلعبت (خيارات الرسّام)، تتعلّم بـ use
    // لو خلصت الكاتيقوري نكمل من غيرها بدل ما نعيد. والقديم ما يرجع إلا إذا الليدر طلب (H.re)، والأقدم أول
    take(k,n,f,soft){const all=window.D[k],C=window.CATS9,nw=now(k),cs=picks(g.id),fr=fresh(k,f);let ix=cs.length?fr.filter(i=>cs.includes(C.of(k,i))):fr;if(ix.length<n)ix=fr;
      const wd={draw:x=>x,fake:x=>x[1],hint:x=>x}[k];let ws=[];if(wd)try{ws=JSON.parse(LS.get('sahra-words'))||[]}catch(e){}
      // الكلمة اللي طلعت برسّام ما تطلع بالمزيف أو بالتلميح، والعكس
      if(wd){const f2=ix.filter(i=>!ws.includes(wd(all[i])));if(f2.length>=n)ix=f2}
      let pick=window.GT.shuffle(ix).slice(0,n);
      if(pick.length<n){const ok=i=>i<all.length&&!C.off(k,i)&&(!f||f(all[i]))&&!pick.includes(i),u=used(k),rest=[...all.keys()].filter(i=>ok(i)&&!u.includes(i)),old=[...rest,...u.filter(ok)],o2=old.filter(i=>!nw.includes(i)),o=o2.length>=n-pick.length?o2:old;pick.push(...window.GT.shuffle(o.slice(0,Math.max(n-pick.length,Math.ceil(o.length/2)))).slice(0,n-pick.length))}
      nw.push(...pick);if(!soft){mark(k,pick);if(wd)LS.set('sahra-words',JSON.stringify(ws.concat(pick.map(i=>wd(all[i]))).slice(-600)))}return pick.map(i=>all[i])},
    use(k,q){const i=window.D[k].indexOf(q);if(i<0)return;mark(k,[i]);let ws=[];try{ws=JSON.parse(LS.get('sahra-words'))||[]}catch(e){}LS.set('sahra-words',JSON.stringify([...ws,q].slice(-600)))},
    // سؤال يخص لاعب لحاله (شد الحبل). إذا شافها كلها يرجع null
    one(k,p){const nw=now(k+':'+p),u=new Set([...nw,...(p===me?used(k):seen[p]&&seen[p][k]||[])]),l=[];window.D[k].forEach((q,i)=>{if(!u.has(i))l.push(i)});if(!l.length)return null;const i=window.GT.shuffle(l)[0];nw.push(i);if(p===me)window.SEEN.add([[k,i]]);else news.push([k,i,p]);return window.D[k][i]}
  };
  const GM=window.GAMES(E);
  const view=p=>({room:H.room,ph:H.ph,me:pub(p),host:p===lead(),own:p===me,ox:pub(me),hx:pub(lead()),cats:p===lead()&&H.pick?window.CATS9.cats(H.pick):0,ca:picks(H.pick),n:H.n,pace:H.pace||1,auto:H.auto?1:0,cat:picks(H.pick)[0]||'',ct:H.ct||[90,90],want:Object.keys(H.want).filter(online).map(q=>[pub(q),H.want[q]]),pick:H.pick,lf:H.ph==='lobby'&&H.pick&&p===lead()?left(H.pick):-1,re:H.re&&H.re[H.pick]?1:0,dry:H.ph==='over'&&H.dry?1:0,done:H.done||[],cnt:H.cnt||0,ban:p===me?Object.keys(H.ban).length:0,
    pl:Object.keys(H.pl).map(q=>({x:H.pl[q].x,n:H.pl[q].n,f:H.pl[q].f,gs:H.pl[q].gs,win:H.pl[q].win||0,on:online(q),out:H.pl[q].out?1:0,cl:H.pl[q].l||0,ok:!!(g&&g.ok&&g.ok.includes(q))})),
    titles:H.ph==='over'?Object.keys(H.titles).filter(q=>H.pl[q]).map(q=>({x:pub(q),t:H.titles[q].slice(-3)})):[],
    g:g?{id:g.id,r:g.r,R:g.R,ph:g.ph,dur:g.dur,left:g.end?Math.max(0,g.end-Date.now()):0,inA:g.A.includes(p),off:g.hold?stuck().map(pub):[],wait:!!g.wait,n:g.wait?g.wait.filter(online).length:0,k:g.wait?g.ok.filter(online).length:0,v:GM[g.id].view(g,p)}:null});
  // نهاية اللعبة: نسجل اللعبة والفايز فيها
  const over=()=>{if(H.ph==='over')return;tell();H.ph='over';H.done=[...(H.done||[]).filter(k=>k!==g.id),g.id];const m=Math.max(0,...Object.values(H.pl).filter(p=>!p.out).map(p=>p.gs));if(m>0)for(const p in H.pl)if(!H.pl[p].out&&H.pl[p].gs===m)H.pl[p].win=(H.pl[p].win||0)+1;H.cnt=(H.cnt||0)+1};
  let closed=false;
  // إذا انقطع اللي عليه الدور لحاله ننتظره 15 ثانية بس، ولو رجع يكمل وقته
  const stuck=()=>{if(!g||H.ph!=='game'||g.ph==='show'||!g.end)return[];const w=g.wait?g.wait.filter(p=>!g.ok.includes(p)):g.id==='draw'?[g.d.dr]:g.id==='code'&&g.ph[0]==='h'?[g.d.cap[g.d.t]]:[];return w.length&&w.every(p=>!online(p))?w.filter(p=>H.pl[p]):[]};
  function hold(){if(!g)return;if(stuck().length){if(!g.hold&&g.end-Date.now()>15e3){g.hold=[g.end,g.dur];g.end=Date.now()+15e3;g.dur=15}}else if(g.hold){g.end=Math.max(g.end,g.hold[0]);g.dur=g.hold[1];g.hold=null}}
  let sent=0;const mine=x=>({...view(x.p),ak:x.ak||0}); // ak: آخر ضغطة وصلت من هاللاعب
  function cast(){if(closed)return;sent++;hold();H.g=g;LS.set('sahra-host',JSON.stringify({at:Date.now(),H}));
    for(const[c,x]of conns)if(x.p)raw(c,{t:'st',s:mine(x)});cb.onView(view(me))}
  // إذا الكل خلص ننتقل بدون ما ننتظر الوقت
  function settle(){let n=0;while(g&&H.ph==='game'&&g.wait&&n++<5){const w=g.wait.filter(online);if(!w.length||!w.every(p=>g.ok.includes(p)))break;GM[g.id].timeout(g)}}
  function act(p,a){if(H.ph!=='game'||!g||!g.A.includes(p)||!a||typeof a!=='object')return;
    if(a.ed){if(GM[g.id].ed&&g.wait&&g.wait.includes(p)&&g.ok.includes(p)&&GM[g.id].ed(g,p)!==false)g.ok=g.ok.filter(q=>q!==p);return cast()}
    if(g.ph==='show'&&g.end&&p===lead())rest();GM[g.id].act(g,p,a);settle();cast()}
  function nextRound(){if(g.r>0&&GM[g.id].leave)GM[g.id].leave(g);
    const A=Object.keys(H.pl).filter(online);
    H.dry=0;if(g.r>=g.R||A.length<2||(H.dry=dry(g.id)?1:0)){over();cast();return}
    startRound(A)}
  function startRound(A){tell();g.r++;g.A=A;g.snap=JSON.stringify([Object.fromEntries(Object.keys(H.pl).map(p=>[p,H.pl[p].gs])),H.titles]);GM[g.id].round(g);cast()}
  // سؤال غيره: نلغي نقاط الجولة ونعيدها بسؤال جديد
  function swap(){const[s,t]=JSON.parse(g.snap);for(const p in s)if(H.pl[p])H.pl[p].gs=s[p];H.titles=t;const A=Object.keys(H.pl).filter(online);if(A.length<2){over();return cast()}
    if(dry(g.id))return reveal(); // ما بقى سؤال جديد نبدّل فيه
    if(g.d.order&&A.includes(g.d.dr))g.d.order.unshift(g.d.order.pop());g.r--;startRound(A)}
  function reveal(){let n=0;if(GM[g.id].end)GM[g.id].end(g);while(g.ph!=='show'&&n++<60)GM[g.id].timeout(g);cast()}
  function kick(p,ban){const pl=H.pl[p];if(!pl||p===me)return;if(p===H.ld)H.ld='';if(ban)H.ban[p]=1;
    for(const[c,x]of[...conns])if(x.p===p){if(ban)raw(c,{t:'kick'});x.p=null}
    pl.on=false;pl.out=1;if(H.ph!=='game'){if(H.ph==='lobby')delete H.pl[p];return cast()}
    g.A=g.A.filter(q=>q!==p);
    if(g.ph!=='show'){if(g.A.length<2)over();else if(GM[g.id].gone)GM[g.id].gone(g,p);else if(g.d.dr===p)return reveal();else if(g.d.odd===p)return swap();settle()}
    cast()}
  function stroke(p,o){ // رسم مباشر: يوصل للكل بدون ما نعيد إرسال الحالة
    if(!g||g.id!=='draw'||g.ph!=='draw'||g.d.dr!==p||!o)return;
    if(o.o==='s'&&Number.isInteger(o.i)&&o.i>=0&&o.i<=SK.length&&o.i<1500&&Array.isArray(o.p)&&o.p.length<=400){
      const s=window.INK.ok(o),i=o.i,pts=s&&s.p;if(!s||(s.k&&i!==SK.length)||(!s.k&&SK[i]&&SK[i].k))return;o={o:'s',i,...s};
      if(s.k)SK[i]=s;else if(!SK[o.i])SK[o.i]={c:o.c,w:o.w,p:[]};if(!s.k&&SK[o.i].p.length<6000)SK[o.i].p.push(...pts)}
    else if(o.o==='u')SK.pop();else if(o.o==='c')SK=[];else return;
    for(const[c,x]of conns)if(x.p&&x.p!==p)raw(c,{t:'k',o});if(p!==me)cb.onStroke(o)}
  function sync(c){raw(c,{t:'k',o:{o:'c'}});SK.forEach((s,i)=>{for(let k=0;k<s.p.length;k+=400)raw(c,{t:'k',o:{o:'s',i,...s,p:s.p.slice(k,k+400)}})})}
  function drop(c){const x=conns.get(c);conns.delete(c);try{c.close()}catch(e){}
    if(x&&x.p&&H.pl[x.p]&&![...conns.values()].some(v=>v.p===x.p)){H.pl[x.p].on=false;settle();cast()}}
  function msg(c,m){const x=conns.get(c);if(!x||!m||typeof m!=='object')return;x.last=Date.now();m=whole(x,m);if(!m||typeof m!=='object')return;
    if(m.t==='hi'){const p=String(m.id||'');if(!/^u-[a-z0-9]{8,24}$/.test(p)||p===me)return;
      if(H.ban[p]){raw(c,{t:'kick'});return}
      if(!H.pl[p]&&Object.keys(H.pl).filter(q=>!H.pl[q].out).length>=16){raw(c,{t:'full'});return}
      x.p=p;for(const[o,y]of[...conns])if(o!==c&&y.p===p)conns.delete(o);
      join(p,m.n,m.f);H.pl[p].l=m.l?1:0;cast();if(g&&g.id==='draw')sync(c);return}
    if(!x.p||!H.pl[x.p])return;
    const n0=sent;if(Number.isInteger(m.i))x.ak=m.i;
    if(m.t==='bye')kick(x.p,false);else if(m.t==='me'){join(x.p,m.n,m.f);cast()}else if(m.t==='w'){if(H.ph==='lobby'&&GM[m.g]){if(H.want[x.p]===m.g)delete H.want[x.p];else H.want[x.p]=m.g;cast()}}else if(m.t==='sn'){const s=seen[x.p]=window.SEEN.read(m.u),l=past.filter(e=>e[1].includes(x.p)).flatMap(e=>own(e[0],x.p));if(l.length){l.forEach(([k,i])=>(s[k]=s[k]||new Set()).add(i));raw(c,{t:'us',u:l.slice(-300)})}if(H.ph==='lobby')cast()}else if(m.t==='l')remote(x.p,m);else if(m.t==='a')act(x.p,m.a);else if(m.t==='k')stroke(x.p,m.o);
    if(Number.isInteger(m.i)&&n0===sent&&x.p&&conns.has(c))raw(c,{t:'st',s:mine(x)})}
  function join(p,n,f){n=window.GT.clean(n,14)||'لاعب';f=window.FACE.ok(f);if(H.pl[p]){H.pl[p].n=n;H.pl[p].on=true;H.pl[p].out=0;if(f)H.pl[p].f=f}else H.pl[p]={x:H.nx++,n,f:f||window.FACE.def(H.nx),gs:0,on:true}}
  function open(){cb.onNet('نجهز اللعبة…');peer=new Peer(PRE+H.room,opts());
    peer.on('open',()=>cb.onNet(''));
    peer.on('connection',c=>{conns.set(c,{p:null,last:Date.now()});c.on('data',m=>msg(c,m));c.on('close',()=>drop(c));c.on('error',()=>drop(c))});
    peer.on('disconnected',()=>setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch(e){}},1500));
    peer.on('error',e=>{if(e.type==='unavailable-id'){cb.onNet('ننتظر الكود يتحرر…');try{peer.destroy()}catch(x){}setTimeout(open,3000)}
      else if(e.type!=='peer-unavailable')cb.onNet('مشكلة بالنت، نحاول نرجع…')})}
  if(!GM[H.pick])H.pick=g?g.id:'';
  H.want=H.want||{};
  for(const p in H.pl)H.pl[p].on=false;join(me,cb.name,cb.face);
  window.SEEN.ras();open();cast();
  setInterval(()=>{if(!closed&&H.ph==='game'&&g&&g.end&&Date.now()>=g.end){if(g.ph==='show')return nextRound();GM[g.id].timeout(g);settle();cast()}
    else if(!closed&&H.ph==='game'&&g&&g.end&&GM[g.id].tick&&GM[g.id].tick(g,(g.end-Date.now())/(g.dur*1000)))cast()},200);
  setInterval(()=>{for(const[c,x]of[...conns])if(Date.now()-x.last>20000)drop(c);else raw(c,{t:'p'})},5000);
  // أوامر الليدر من جوال ثاني: المسموح بس، وما نكرر نقلة لو ضغط مرتين والنت بطيء
  function remote(p,m){const k=m.k;if(p!==H.ld||p!==lead()||!['play','next','skip','stop','reveal','swap','lobby','n','cat','ct','pace','auto','more','talk','kick','pick','re'].includes(k))return;
    if(['next','skip','reveal','swap','stop','more'].includes(k)&&m.at!==key())return;if(k==='play'&&H.ph==='game'||(k==='play'||k==='pick'&&m.v)&&!Object.hasOwn(GM,m.v))return;
    if(k==='kick'&&E.pid(m.v)===p)return;ctl(k,m.v)}
  function ctl(k,v){
      if(k==='play'&&GM[v]){const A=Object.keys(H.pl).filter(online);if(A.length<GM[v].min)return;
        if(dry(v)){H.ph='lobby';H.pick=v;g=null;return cast()}
        for(const p in H.pl)if(H.pl[p].out)delete H.pl[p];else H.pl[p].gs=0;H.titles={};H.want={};H.pick=v;g={id:v,r:0,R:GM[v].one?1:H.n,A:[],d:{}};H.ph='game';nextRound()}
      else if(k==='next'&&H.ph==='game'&&g.ph==='show')nextRound();
      else if(k==='skip'&&H.ph==='game'&&g.ph!=='show'){GM[g.id].timeout(g);settle();cast()}
      else if(k==='stop'&&H.ph==='game'){if(g.ph==='show'&&GM[g.id].leave)GM[g.id].leave(g);over();cast()}
      else if(k==='reveal'&&H.ph==='game')reveal();
      else if(k==='swap'&&H.ph==='game')swap();
      else if(k==='re'&&H.pick&&H.ph==='lobby'){(H.re=H.re||{})[H.pick]=1;cast()}
      else if(k==='lobby'){if(g)tell();H.ph='lobby';H.pick='';g=null;for(const p in H.pl)if(H.pl[p].out)delete H.pl[p];cast()}
      else if(k==='n'&&[3,5,8,10,15].includes(v)){H.n=v;cast()}
      else if(k==='cat'&&H.ph==='lobby'&&H.pick&&(v===''||window.CATS9.cats(H.pick).includes(v))){const c=picks(H.pick);(H.cs=H.cs||{})[H.pick]=v===''?[]:c.includes(v)?c.filter(x=>x!==v):[...c,v];cast()}
      else if(k==='ct'&&Array.isArray(v)&&[0,1].includes(v[0])&&[45,60,90,120,180].includes(v[1])){H.ct=[...(H.ct||[90,90])];H.ct[v[0]]=v[1];cast()}
      else if(k==='pace'&&[.7,1,1.6].includes(v)){H.pace=v;cast()}
      else if(k==='auto'){H.auto=v?1:0;if(H.ph==='game'&&g.ph==='show')rest();cast()}
      else if(k==='more'&&H.ph==='game'&&g.end&&g.ph!=='show'&&g.id!=='flash'){g.end+=3e4;g.dur+=30;cast()}
      else if(k==='talk'&&H.ph==='game'&&g.ph==='talk'&&[0,60,120,180].includes(v)){g.dur=v;g.end=v?Date.now()+v*1000:0;cast()}
      else if(k==='unban'){H.ban={};cast()}
      else if(k==='lead'){const p=E.pid(v);H.ld=p&&p!==me&&online(p)?p:'';cast()}
      else if(k==='close'){if(g)tell();closed=true;for(const c of conns.keys())raw(c,{t:'end'});LS.set('sahra-host',null);setTimeout(()=>{try{peer.destroy()}catch(e){}cb.onEnd('قفلت الغرفة، وطلع منها الكل.')},400)}
      else if(k==='kick'){const p=E.pid(v);if(p)kick(p,true)}
      else if(k==='pick'&&(v===''||GM[v])&&H.ph==='lobby'){H.pick=v;cast()}
    }
  return{me,games:GM,edit(n,f){join(me,n,f);cast()},act:a=>act(me,a),stroke:o=>stroke(me,o),ctl};
}

// ---------- لاعب ----------
function join(cb){ // cb: room,name,onView,onStroke,onNet,onEnd
  let conn=null,at='',last=0,rt=null,dead=false,miss=0;
  const buf={},send=m=>{if(conn&&conn.open)try{parts(m).forEach(p=>conn.send(p))}catch(e){}};
  const retry=(ms=2500)=>{if(dead)return;if(rt){if(ms)return;clearTimeout(rt)}rt=setTimeout(()=>{rt=null;const c=conn;conn=null;try{c&&c.close()}catch(e){}
    if(miss||!ms)try{peer&&peer.destroy()}catch(e){} // محاولة من أول وجديد، يمكن الشبكة تغيرت
    go()},ms)};
  // الضغطات اللي ما رد عليها الهوست. onPend(القائمة، اللي ما وصلت)
  let pend=[],no=0;const lose=f=>{const l=pend.filter(f);if(l.length){pend=pend.filter(o=>!l.includes(o));cb.onPend(pend,l)}};
  const press=m=>{const k=cb.tap&&cb.tap(),o={i:++no,at:Date.now(),k};send({...m,i:o.i});if(!k)return;pend.push(o);if(conn&&conn.open)cb.onPend(pend,[]);else lose(x=>x===o)};
  setInterval(()=>lose(o=>Date.now()-o.at>5000),500);
  // لقينا الغرفة بس الجوالين ما وصلوا لبعض
  const fail=()=>{miss++;last=Date.now();cb.onNet(miss>1?'لقينا الغرفة، بس ما وصلنا لها. تأكدوا إن الغرفة مفتوحة عند صاحبها، وادخلوا كلكم على نفس الواي فاي. نحاول لحالنا…':'الاتصال بطيء، نحاول مرة ثانية…');retry()};
  const stop=m=>{dead=true;try{peer.destroy()}catch(e){}cb.onEnd(m)};
  function go(){
    if(!peer||peer.destroyed){peer=new Peer(opts());
      peer.on('error',e=>{cb.onNet(e.type==='peer-unavailable'?'ما لقينا اللعبة. تأكد من الكود، وإن جوال صاحب الغرفة مفتوح عليها.':'مشكلة بالاتصال، نحاول مرة ثانية…');retry()});
      peer.on('disconnected',()=>setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch(e){}},1500))}
    const link=()=>{const c=peer.connect(PRE+cb.room,{reliable:true,serialization:'json'});if(!c){retry();return}conn=c;last=Date.now();
      c.on('open',()=>{c.was=1;miss=0;last=Date.now();send({t:'hi',id:me,n:cb.name,f:cb.face,l:1});SEEN.ras();send({t:'sn',u:SEEN.mine()})});
      c.on('data',m=>{last=Date.now();m=whole(buf,m);if(!m)return;if(m.t==='st'&&m.s){const g=m.s.g;at=g?g.id+g.r+g.ph:m.s.ph;cb.onNet('');const ak=m.s.ak;pend=typeof ak==='number'?pend.filter(o=>o.i>ak):[];cb.onPend(pend,[],1);cb.onView(m.s)}else if(m.t==='k'&&m.o)cb.onStroke(m.o);else if(m.t==='us')SEEN.add(m.u);
        else if(m.t==='kick')stop('طلّعوك من الغرفة.');else if(m.t==='end')stop('صاحب الغرفة قفل الغرفة. شكرًا على اللعب!');else if(m.t==='full')stop('الغرفة مليانة (16 لاعب).')});
      c.on('close',()=>{if(conn===c)lose(()=>true);if(conn===c&&!dead&&!rt){if(c.was)cb.onNet('انقطع الاتصال، نرجع نتصل…');retry()}});
      c.on('error',()=>{if(conn===c&&!dead&&!rt&&!c.was)fail()})};
    if(peer.open)link();else peer.once('open',link)}
  cb.onNet('ندخلك اللعبة…');go();
  const back=()=>{if(!dead&&!document.hidden&&!(conn&&conn.open)&&Date.now()-last>1500)retry(0)};addEventListener('online',back);document.addEventListener('visibilitychange',back);
  setInterval(()=>{if(dead)return;send({t:'p'});if(conn&&!conn.open&&!conn.was&&!rt&&last&&Date.now()-last>11000)return fail();if(last&&Date.now()-last>16000){last=Date.now();cb.onNet('انقطع الاتصال، نرجع نتصل…');retry()}},4000);
  return{me,act:a=>press({t:'a',a}),stroke:o=>send({t:'k',o}),ctl:(k,v)=>press({t:'l',k,v,at}),edit(n,f){cb.name=n;cb.face=f;send({t:'me',n,f})},want:g=>press({t:'w',g}),leave(){send({t:'bye'});setTimeout(()=>stop('طلعت من الغرفة.'),300)}};
}
window.NET={PS,LS,host,join,url:r=>location.origin+location.pathname+'?r='+r+(PS?'&ps='+PS:''),room:(qs.get('r')||'').replace(/\D/g,'').slice(0,6)};
}
