{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function nz(s){
  s=String(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/گ/g,'ك').replace(/ڤ/g,'ف').replace(/[غق]/g,'ج').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  return s.split(/[\s\-_.،,/]+/).filter(w=>w&&!['منتخب','نادي','فريج'].includes(w)).map(w=>w.length>3&&w.startsWith('ال')?w.slice(2):w).join('');
}
function lev(a,b){let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
const thr=l=>l<=3?0:l<=6?1:l<=10?2:3;
const sk=s=>s.length<2?s:s[0]+s.slice(1).replace(/[اويه]/g,'').replace(/(.)\1+/g,'$1');
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// ألقاب وأسماء مختصرة شائعة تنقبل مع الاسم الأصلي
const NICK={'مانشستر يونايتد':['مان يونايتد','اليونايتد','مانيو'],'مانشستر سيتي':['مان سيتي','السيتي'],'باريس سان جيرمان':['باريس','بي اس جي','سان جيرمان'],'ريال مدريد':['الريال','ريال'],'برشلونة':['البارسا','برشا'],'بايرن ميونخ':['بايرن','البايرن'],'إنتر ميلان':['انتر','الانتر'],'يوفنتوس':['اليوفي','يوفي'],'أتلتيكو مدريد':['اتلتيكو','الاتلتي'],'بوروسيا دورتموند':['دورتموند'],'توتنهام':['توتنهام هوتسبير','سبيرز'],'وولفرهامبتون':['وولفز'],'الولايات المتحدة':['امريكا'],'أمريكا':['الولايات المتحدة','امريكا'],'كوريا الجنوبية':['كوريا'],'كريستيانو رونالدو':['رونالدو','كريستيانو','الدون'],'ليونيل ميسي':['ميسي'],'ميسي':['ليونيل ميسي','ليو ميسي']};
const Q=(window.QS||[]).map(([q,s])=>({q,a:s.split(';').map(x=>{const[n,r]=x.split(':');const p=r.split('|');return{n,p:+p[0],al:[n,...p.slice(1),...(NICK[n]||[])].map(nz)}})}));
function match(t,q){
  const x=nz(t);if(!x)return{k:'none'};
  const ex=[],sub=[];let fz=[],best=99;
  q.a.forEach((a,i)=>{let d=99,sb=false;for(const al of a.al){const dd=lev(x,al);if(dd===0){ex.push(i);return}if(dd<=thr(al.length))d=Math.min(d,dd);else if(al.length>=4&&sk(x)===sk(al))d=Math.min(d,thr(al.length));if(x.length>=3&&(al.includes(x)||(al===a.al[0]&&al.length>=4&&x.includes(al))))sb=true}
    if(d<best){best=d;fz=[i]}else if(d===best&&d<99)fz.push(i);if(sb)sub.push(i)});
  for(const L of[ex,best<99?fz:[],sub]){const u=[...new Set(L)];if(u.length===1)return{k:'hit',i:u[0]};if(u.length>1)return{k:'multi',c:u.slice(0,8)}}
  return{k:'none'};
}
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};

// النقاط: مشهور 25، متوسط 50، نادر 80، واللي ينفرد بجوابه +20
const TIER=p=>p<=30?25:p<=60?50:80;
const TNAME=v=>v===25?'مشهور':v===50?'متوسط':'نادر';
const BONUS=20,MANUAL=50;

const qs=new URLSearchParams(location.search);
const PS=qs.get('ps'); // سيرفر تجريبي محلي فقط
const popts=()=>{if(!PS)return{debug:0};const[h,p]=PS.split(':');return{host:h,port:+p||9000,path:'/',secure:false,key:'peerjs',debug:0}};
let myId=LS.get('nadra-pid');if(!myId){myId=Math.random().toString(36).slice(2,10);LS.set('nadra-pid',myId)}
let room=(qs.get('r')||'').replace(/\D/g,'').slice(0,6);
let mode=room?'join':'home'; // home | join | player | host
let peer=null,conn=null;const conns=new Map();
let S=null,H=null,net='',err='',rt=null,lastMsg=0;
let L={k:'',att:1,msg:'',cands:null,tries:[],sent:false,ok:null,m:null,end:0,i:null};
let lastKey='',tmr;
const myName=()=>(LS.get('nadra-name')||'').trim().slice(0,18)||'لاعب';
const joinUrl=()=>location.origin+location.pathname+'?r='+room+(PS?'&ps='+PS:'');
const wake=async()=>{try{await navigator.wakeLock?.request('screen')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&mode!=='home')wake()});

// ================= صاحب القيم =================
function pub(){return{ph:H.ph,cfg:H.cfg,qi:H.qi,n:H.ord.length,q:H.ord[H.qi],run:H.run,note:H.note,res:H.res,host:myId,
  pl:Object.keys(H.pl).map(id=>({id,n:H.pl[id].n,s:H.pl[id].s,on:id===myId||H.pl[id].on,done:!!H.ans[id]}))}}
function bcast(){S=pub();LS.set('nadra-hostgame',JSON.stringify({room,H,at:Date.now()}));
  const m={t:'st',s:S};for(const c of conns.keys())if(c.open)try{c.send(m)}catch(e){}
  draw();hostCheck()}
const online=id=>id===myId||(H.pl[id]&&H.pl[id].on);
function hostCheck(){if(H.ph!=='q')return;const on=Object.keys(H.pl).filter(online);if(on.length&&on.every(id=>H.ans[id]))reveal()}
function reveal(){
  const q=Q[H.ord[H.qi]],cnt={},res={},ok=i=>Number.isInteger(i)&&i>=0&&i<q.a.length;
  for(const id in H.ans){const a=H.ans[id];if(ok(a.i))cnt[a.i]=(cnt[a.i]||0)+1}
  for(const id in H.pl){const a=H.ans[id];if(!a&&!online(id))continue;
    const r={i:a&&ok(a.i)?a.i:null,tries:a?a.tries:[],pts:0,bon:0,man:0};
    if(r.i!=null){r.pts=TIER(q.a[r.i].p);r.bon=cnt[r.i]===1?BONUS:0}
    H.pl[id].s+=r.pts+r.bon;res[id]=r}
  H.res=res;H.ph='rev';bcast();
}
function hostAns(id,m){if(H.ph!=='q'||m.run!==H.run||m.qi!==H.qi||H.ans[id])return;
  H.ans[id]={i:Number.isInteger(m.i)?m.i:null,tries:Array.isArray(m.tries)?m.tries.slice(0,2).map(t=>String(t).slice(0,60)):[]};bcast()}
function startGame(){
  let used=[];try{used=JSON.parse(LS.get('nadra-used-v1')||'[]')}catch(e){}
  const n=H.cfg.nq,U=new Set(used);let out=shuffle(Q.map((_,i)=>i).filter(i=>!U.has(Q[i].q))).slice(0,n),note='';
  if(out.length<n){note='خلصت الأسئلة الجديدة، فرجعنا نخلطها من أول';used=[];out=out.concat(shuffle(Q.map((_,i)=>i).filter(i=>!out.includes(i))).slice(0,n-out.length))}
  LS.set('nadra-used-v1',JSON.stringify(used.concat(out.map(i=>Q[i].q))));
  for(const id in H.pl)H.pl[id].s=0;
  Object.assign(H,{ord:out,qi:0,run:H.run+1,ans:{},res:null,note,ph:'q'});bcast();
}
function hostMsg(c,m){
  if(!m||typeof m!=='object')return;const x=conns.get(c);if(!x)return;x.last=Date.now();
  if(m.t==='hi'){const id=String(m.id||'').slice(0,20);if(!id||id===myId)return;x.id=id;const n=String(m.n||'').trim().slice(0,18)||'لاعب';
    H.pl[id]=H.pl[id]?{...H.pl[id],n,on:true}:{n,s:0,on:true};bcast();return}
  if(x.id&&m.t==='ans')hostAns(x.id,m);
}
function dropConn(c){const x=conns.get(c);conns.delete(c);try{c.close()}catch(e){}
  if(x&&x.id&&H.pl[x.id]&&![...conns.values()].some(v=>v.id===x.id)){H.pl[x.id].on=false;bcast()}}
function openHost(){
  net='جاري تجهيز القيم…';draw();
  peer=new Peer('nadra-'+room,popts());
  peer.on('open',()=>{net='';draw()});
  peer.on('connection',c=>{conns.set(c,{id:null,last:Date.now()});c.on('data',m=>hostMsg(c,m));c.on('close',()=>dropConn(c));c.on('error',()=>dropConn(c))});
  peer.on('disconnected',()=>{setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch(e){}},1500)});
  peer.on('error',e=>{if(e.type==='unavailable-id'){net='ننتظر الكود يتحرر…';draw();try{peer.destroy()}catch(x){}setTimeout(openHost,3000)}
    else if(['network','server-error','socket-error','socket-closed'].includes(e.type)){net='مشكلة بالنت، نحاول نرجع…';draw()}});
}
function startHost(resume){
  mode='host';wake();
  if(!resume){room=String(Math.floor(100000+Math.random()*900000));H={ph:'lobby',cfg:{nq:10,t:30},ord:[],qi:0,run:0,pl:{},ans:{},res:null,note:''}}
  else for(const id in H.pl)H.pl[id].on=false;
  H.pl[myId]={...(H.pl[myId]||{s:0}),n:myName(),on:true};
  history.replaceState(null,'',location.pathname+(PS?'?ps='+PS:''));
  openHost();bcast();
}
setInterval(()=>{
  if(mode==='host'&&H){const now=Date.now();for(const[c,x]of[...conns])if(now-x.last>20000)dropConn(c);
    const m={t:'st',s:S};for(const c of conns.keys())if(c.open)try{c.send(m)}catch(e){}}
  if(mode==='player'&&conn){if(conn.open)try{conn.send({t:'p'})}catch(e){}
    if(lastMsg&&Date.now()-lastMsg>20000){lastMsg=Date.now();net='انقطع الاتصال، نرجع نتصل…';draw();retry()}
    resend()}
},5000);

// ================= اللاعب =================
function retry(){if(rt)return;rt=setTimeout(()=>{rt=null;try{conn&&conn.close()}catch(e){}connect()},3000)}
function connect(){
  mode='player';if(!S)net='جاري الدخول للقيم…';draw();
  if(!peer||peer.destroyed){peer=new Peer(popts());
    peer.on('error',e=>{net=e.type==='peer-unavailable'?'ما لقينا القيم. تأكد إن جوال صاحب القيم مفتوح على اللعبة.':'مشكلة بالاتصال، نحاول مرة ثانية…';draw();retry()});
    peer.on('disconnected',()=>{setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch(e){}},1500)})}
  const go=()=>{const c=peer.connect('nadra-'+room,{reliable:true,serialization:'json'});conn=c;
    c.on('open',()=>{lastMsg=Date.now();c.send({t:'hi',id:myId,n:myName()});resend()});
    c.on('data',m=>{lastMsg=Date.now();if(m&&m.t==='st'&&m.s&&typeof m.s==='object'){S=m.s;net='';draw();resend()}});
    c.on('close',()=>{if(conn===c){net='انقطع الاتصال، نرجع نتصل…';draw();retry()}})};
  if(peer.open)go();else peer.once('open',go);
}
function resend(){if(mode==='player'&&S&&L.m&&L.k===rk()&&S.ph==='q'&&!mine().done&&conn&&conn.open)try{conn.send(L.m)}catch(e){}}

// ================= الجواب =================
const cq=()=>Q[S.q]||Q[0];
const rk=()=>S?S.run+'-'+S.qi:'';
const mine=()=>(S&&S.pl.find(p=>p.id===myId))||{};
const pn=id=>{const p=S&&S.pl.find(x=>x.id===id);return p?String(p.n):'لاعب'};
function syncL(){if(L.k!==rk())L={k:rk(),att:1,msg:'',cands:null,tries:[],sent:false,ok:null,m:null,end:0,i:null}}
function finish(i){L.cands=null;L.sent=true;L.ok=i!=null;L.i=i;L.m={t:'ans',run:S.run,qi:S.qi,i,tries:L.tries};
  if(mode==='host')hostAns(myId,L.m);else resend();draw()}
function miss(m){if(L.att===1){L.att=2;L.msg=m+'، عندك محاولة ثانية';draw()}else finish(null)}
function answer(v){L.tries.push(v.slice(0,60));const m=match(v,cq());if(m.k==='hit')finish(m.i);else if(m.k==='multi'){L.cands=m.c;draw()}else miss('غلط')}

// ================= الأوامر =================
const hostOnly=f=>e=>{if(mode==='host')f(e)};
const acts={
  create(){LS.set('nadra-name',$('nm').value.trim());startHost(false)},
  resume(){try{const g=JSON.parse(LS.get('nadra-hostgame'));room=g.room;H=g.H;LS.set('nadra-name',$('nm').value.trim());startHost(true)}catch(e){startHost(false)}},
  join(){const c=$('cd').value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'');if(c.length!==6){err='الكود ستة أرقام';return}
    LS.set('nadra-name',$('nm').value.trim());room=c;history.replaceState(null,'','?r='+c+(PS?'&ps='+PS:''));wake();connect()},
  enter(){LS.set('nadra-name',$('nm').value.trim());wake();connect()},
  copy(){navigator.clipboard?.writeText(joinUrl()).then(()=>{err='';net='تم نسخ الرابط';draw();setTimeout(()=>{net='';draw()},1500)}).catch(()=>{})},
  cfg:hostOnly(e=>{H.cfg={...H.cfg,[e.dataset.k]:+e.dataset.val};bcast()}),
  rm:hostOnly(e=>{const id=e.dataset.id;if(id!==myId&&H.pl[id]&&!H.pl[id].on){delete H.pl[id];bcast()}}),
  resetq:hostOnly(()=>{LS.set('nadra-used-v1','[]');draw()}),
  start:hostOnly(()=>startGame()),
  force:hostOnly(()=>reveal()),
  man:hostOnly(e=>{const id=e.dataset.id,r=H.res&&H.res[id];if(!r||r.man)return;r.man=MANUAL;H.pl[id].s+=MANUAL;bcast()}),
  next:hostOnly(()=>{if(H.qi+1>=H.ord.length)H.ph='end';else Object.assign(H,{ph:'q',qi:H.qi+1,ans:{},res:null,note:''});bcast()}),
  quit:hostOnly(()=>{H.ph='end';bcast()}),
  again:hostOnly(()=>{Object.assign(H,{ph:'lobby',ans:{},res:null,note:''});bcast()}),
  skip(){finish(null)},
  pick(e){finish(+e.dataset.i)},
  nopick(){L.cands=null;miss('مو موجود بالقائمة')}
};

// ================= الواجهات =================
const nameField=()=>`<h3>اسمك</h3><input id="nm" maxlength="18" value="${esc(LS.get('nadra-name')||'')}" placeholder="اكتب اسمك" autocomplete="nickname">`;
const isH=()=>mode==='host';
const seg=(k,t,vals,f)=>`<h3>${t}</h3><div class="seg">${vals.map(v=>`<button data-act="cfg" data-k="${k}" data-val="${v}" aria-pressed="${S.cfg[k]===v}" ${isH()?'':'disabled'}>${f(v)}</button>`).join('')}</div>`;
const head=()=>`<div class="meta">الجولة ${S.qi+1} من ${S.n}</div><h2>${esc(cq().q)}</h2>`;
const doneList=()=>`<div class="said">${S.pl.filter(p=>p.on||p.done).map(p=>`<span>${p.done?'✓ ':'… '}${esc(p.n)}</span>`).join('')}</div>`;
const V={
  home:()=>{let g=null;try{g=JSON.parse(LS.get('nadra-hostgame'))}catch(e){}const can=g&&g.H&&g.H.ph!=='end'&&Date.now()-g.at<6*36e5;
    return `<h2>العب مع ربعك</h2><p>واحد يسوي القيم ويطلع له باركود، والباقين يصورونه بكاميرا الجوال ويدخلون. بدون تسجيل ولا تحميل.</p>
    ${nameField()}<button class="pri big" data-act="create">سوّ قيم جديد</button>
    ${can?`<div class="acts"><button data-act="resume">كمّل القيم اللي كان شغال (${esc(g.room)})</button></div>`:''}
    <h3>أو ادخل بالكود</h3><form id="jf"><input id="cd" inputmode="numeric" maxlength="6" placeholder="الكود" aria-label="كود القيم"><button class="pri">دخول</button></form>`},
  join:()=>`<h2>دخول القيم ${esc(room)}</h2>${nameField()}<button class="pri big" data-act="enter">ادخل</button>`,
  conn:()=>`<div class="hide"><p>${esc(net||'جاري الاتصال…')}</p></div>`,
  lobby:()=>`${isH()?`<div class="meta">صوّروا الباركود عشان تدخلون</div><div class="qr">${qrSvg()}</div>
      <div class="acts" style="justify-content:center"><span class="meta">أو الكود: </span><span class="code" style="font-size:36px;margin:0">${esc(room)}</span><button data-act="copy">انسخ الرابط</button></div>`
     :`<div class="hide"><p>دخلت القيم. انتظر صاحب القيم يبدأ.</p></div>`}
    <h3>اللاعبين (${S.pl.length})</h3><div class="said">${S.pl.map(p=>`<span><i class="dot${p.on?'':' off'}"></i>${esc(p.n)}${p.id===S.host?' · صاحب القيم':''}${p.id===myId?' · أنت':''}${isH()&&!p.on&&p.id!==myId?` <button class="x" style="min-height:30px;width:30px" data-act="rm" data-id="${esc(p.id)}" aria-label="حذف">×</button>`:''}</span>`).join('')}</div>
    ${seg('nq','الطور',[5,10,20],v=>'قيم '+v)}
    ${seg('t','وقت كل محاولة',[15,20,30,45],v=>v+' ثانية')}
    <div class="how">كل جولة سؤال واحد، والكل يجاوب بنفس الوقت من جواله. عندك محاولتين: لو غلطت بالأولى تجاوب بالثانية.<br>الجواب المشهور 25، المتوسط 50، النادر 80. ولو ما أحد غيرك جاب نفس جوابك تاخذ ${BONUS} زيادة.</div>
    ${isH()?`<button class="pri big" data-act="start">ابدأ</button><div class="acts"><button data-act="resetq">رجّع كل الأسئلة من أول</button></div>`:''}`,
  answer:()=>`${S.note?`<div class="msg">${esc(S.note)}</div>`:''}${head()}
    <div class="who"><b>المحاولة ${L.att} من 2</b> · الوقت واحد للمحاولتين</div>
    ${L.msg?`<div class="msg">${esc(L.msg)}</div>`:''}
    <div class="tlabel" id="tl">${S.cfg.t} ثانية</div><div class="timer" id="tb"><i style="width:100%"></i></div>
    <form id="f"><input id="ans" autocomplete="off" placeholder="اكتب جوابك" aria-label="الجواب"><button class="pri">تأكيد</button></form>
    <div class="acts"><button data-act="skip">ما أعرف</button></div><div id="dl">${doneList()}</div>`,
  pick:()=>`<h2>وش تقصد؟</h2><p>كتبت «${esc(L.tries[L.tries.length-1])}» وفيه أكثر من جواب قريب منه:</p>
    <div class="cands">${L.cands.map(i=>`<button data-act="pick" data-i="${i}">${esc(cq().a[i].n)}</button>`).join('')}<button data-act="nopick">ولا واحد منهم</button></div>`,
  wait:()=>{const ok=L.ok;return `${head()}<div class="hide">${ok==null?'<p>جوابك انرسل</p>':ok&&cq().a[L.i]?(()=>{const v=TIER(cq().a[L.i].p);return `<div class="ans ok">${esc(cq().a[L.i].n)}</div><div class="pts" style="width:120px;height:120px;font-size:48px">+${v}</div><p>جواب ${TNAME(v)}. ولو ما أحد غيرك جابه تاخذ ${BONUS} زيادة، يعني ${v+BONUS}</p>`})():'<div class="ans no">ما ضبطت، نقاطك صفر</div>'}
    <p class="meta">ننتظر الباقين يجاوبون</p></div><div id="dl">${doneList()}</div>
    ${isH()?'<div class="acts"><button data-act="force">لا تنتظر الباقين، اكشف النتائج</button></div>':''}`},
  rev:()=>{const q=cq(),res=S.res||{};const rows=Object.keys(res).map(id=>({id,r:res[id],t:(res[id].pts||0)+(res[id].bon||0)+(res[id].man||0)})).sort((a,b)=>b.t-a.t);
    return `${head()}<div class="list">${rows.map(({id,r,t})=>`<div class="li${t?' hit':''}"><span class="n">${esc(pn(id))}${id===myId?' (أنت)':''}<small>${r.i!=null&&q.a[r.i]?esc(q.a[r.i].n):r.tries&&r.tries.length?esc(r.tries.join(' / ')):'ما جاوب'}</small>
      ${r.i!=null?`<span class="tier">${TNAME(r.pts)}</span>`+(r.bon?`<span class="bon">لحاله +${BONUS}</span>`:'<span class="bon dup">تكرر</span>'):''}${r.man?'<span class="bon">احتسبناها</span>':''}</span>
      <span class="p">${t?'+'+t:'0'}</span>
      ${isH()&&r.i==null&&r.tries&&r.tries.length&&!r.man?`<span style="grid-column:1/-1"><button data-act="man" data-id="${esc(id)}">جوابه صح؟ احتسبوه +${MANUAL}</button></span>`:''}</div>`).join('')}</div>
    <details><summary>كل الأجوبة (${q.a.length})</summary><div class="list">${q.a.map((a,i)=>({...a,i,v:TIER(a.p)})).sort((a,b)=>b.v-a.v||b.p-a.p).map(a=>{const by=Object.keys(res).filter(id=>res[id].i===a.i).map(pn);
      return `<div class="li${by.length?' hit':''}"><span class="n">${esc(a.n)}<span class="tier">${TNAME(a.v)}</span>${by.length?`<small>${esc(by.join('، '))}</small>`:''}</span><span class="p">${a.v}</span></div>`}).join('')}</div></details>
    ${isH()?`<button class="pri big" data-act="next">${S.qi+1>=S.n?'النتيجة النهائية':'الجولة الجاية'}</button><div class="acts"><button data-act="quit">إنهاء القيم</button></div>`:'<p class="meta" style="margin-top:16px">صاحب القيم ينقلكم للجولة الجاية</p>'}`},
  end:()=>{const r=[...S.pl].sort((a,b)=>b.s-a.s);if(!r.length)return '<h2>انتهى القيم</h2>';const mx=Math.max(1,r[0].s),tie=r.length>1&&r[1].s===r[0].s;
    return `<div class="win"><div class="meta">${tie?'تعادل!':'البطل'}</div><div class="ans">${tie?r.filter(p=>p.s===r[0].s).map(p=>esc(p.n)).join(' و '):esc(r[0].n)}</div></div>
    <div class="list">${r.map(p=>`<div class="li"><span class="n">${esc(p.n)}</span><span class="p">${p.s}</span><span class="bar"><i style="width:${p.s/mx*100}%"></i></span></div>`).join('')}</div>
    ${isH()?'<button class="pri big" data-act="again">قيم جديد بنفس الربع</button>':'<p class="meta" style="margin-top:16px">انتظر صاحب القيم يبدأ قيم جديد</p>'}`}
};
let qrCache='',qrFor='';
function qrSvg(){const u=joinUrl();if(qrFor!==u){try{const q=qrcode(0,'M');q.addData(u);q.make();qrCache=q.createSvgTag({cellSize:6,margin:2,scalable:true})}catch(e){qrCache=''}qrFor=u}return qrCache}
function vname(){
  if(mode==='home'||mode==='join')return mode;
  if(!S)return 'conn';
  if(S.ph==='lobby')return 'lobby';
  if(S.ph==='q'){syncL();if(L.sent||mine().done)return 'wait';return L.cands?'pick':'answer'}
  return S.ph==='rev'?'rev':'end';
}
function board(){const b=$('board');if(!S||S.ph==='lobby'||mode==='home'||mode==='join'){b.innerHTML='';return}
  b.innerHTML=[...S.pl].sort((a,c)=>c.s-a.s).map(p=>`<div class="chip${p.id===myId?' on':''}"><span>${esc(p.n)}</span><b>${p.s}</b></div>`).join('')}
function draw(){
  const v=vname(),key=v==='answer'?'a'+rk()+'-'+L.att:(v==='home'||v==='join')?v:'';
  board();
  if(key&&key===lastKey){const d=$('dl');if(d)d.innerHTML=doneList();const n=$('netb');if(n)n.textContent=net;return}
  lastKey=key;clearInterval(tmr);
  $('app').innerHTML=(net&&v!=='conn'?`<div class="net" id="netb">${esc(net)}</div>`:'')+(err?`<div class="msg">${esc(err)}</div>`:'')+V[v]();
  if(v==='answer'){const a=$('ans');a&&a.focus({preventScroll:true});
    if(!L.end)L.end=Date.now()+S.cfg.t*1000;const end=L.end,tb=$('tb'),tl=$('tl');
    tmr=setInterval(()=>{const left=Math.max(0,(end-Date.now())/1000);tb.firstChild.style.width=(left/S.cfg.t*100)+'%';tb.classList.toggle('low',left<6);tl.textContent=Math.ceil(left)+' ثانية';if(left<=0){clearInterval(tmr);finish(null)}},100)}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;err='';acts[b.dataset.act](b);lastKey='';draw()});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='jf'){err='';acts.join();lastKey='';draw();return}const v=$('ans').value.trim();if(v)answer(v)});
if(typeof Peer==='undefined'){err='ما انحملت مكتبة الاتصال، حدّث الصفحة'}
draw();
}
