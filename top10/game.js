{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function nz(s){
  s=String(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/گ/g,'ك').replace(/ڤ/g,'ف').replace(/[غق]/g,'ج').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  return s.split(/[\s\-_.،,/]+/).filter(w=>w&&!['منتخب','نادي','فريج'].includes(w)).map(w=>w.length>3&&w.startsWith('ال')?w.slice(2):w).join('');
}
function lev(a,b){let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
// تصحيح خفيف: حرف واحد غلط للكلمات المتوسطة، وحرفين للأسماء الطويلة
const thr=l=>l<=4?0:l<=9?1:2;
const STOP=new Set(['ابو','ام','عبد','شيخ','عجيد','زعيم','سيد','اميره','ملك','جون','مان','ريال','سيتي','يونايتد','مدريد','نادي','منتخب','نهر','محيط','جبل','برج','بحر']);
const sk=s=>s.length<2?s:s[0]+s.slice(1).replace(/[اويه]/g,'').replace(/(.)\1+/g,'$1');
// أسماء مختصرة شائعة
const NICK={'مانشستر يونايتد':['مان يونايتد','اليونايتد','يونايتد'],'مانشستر سيتي':['مان سيتي','السيتي','سيتي'],'باريس سان جيرمان':['باريس','بي اس جي','سان جيرمان'],'ريال مدريد':['الريال','ريال'],'برشلونة':['البارسا','برشا'],'بايرن ميونخ':['بايرن','البايرن'],'إنتر ميلان':['انتر','الانتر'],'يوفنتوس':['اليوفي','يوفي'],'أتلتيكو مدريد':['اتلتيكو'],'بوروسيا دورتموند':['دورتموند'],'كريستيانو رونالدو':['رونالدو','كريستيانو'],'ميسي':['ليونيل ميسي'],'مبابي':['كيليان مبابي'],'فينيسيوس':['فيني','فينيسيوس جونيور'],'هالاند':['ايرلينغ هالاند']};
// كل قائمة هنا لازم فيها 10 أجوبة أو أكثر، والجولة دايم 10 خانات
const GOAL=10;
const RAW=(window.CATS||[]).map(c=>({...c,lv:[...(c.lv||[])],lists:[...c.lists]}));
for(const m of window.CATS_MORE||[]){const c=RAW.find(x=>x.id===m.id);if(c){c.lists.push(...m.lists);c.lv.push(...m.lv)}else RAW.splice(RAW.findIndex(x=>x.id==='geo'),0,{...m})}
const CATS=RAW.map(c=>({...c,lists:c.lists.map(([t,s],i)=>({t,lv:(c.lv&&c.lv[i])||2,slots:s.split(';').map(sl=>sl.split('/').map(o=>{const p=o.split('|');const raw=[...p,...(NICK[p[0]]||[])];const ws=new Set();raw.forEach(r=>String(r).split(/\s+/).forEach(w=>{const z=nz(w);if(z.length>=4&&!STOP.has(z))ws.add(z)}));return{n:p[0],al:raw.map(nz),ws}}))})).filter(l=>l.slots.length>=GOAL)}));
// النقاط من 10 لين 100؛ القوائم الأطول من 10 تتوزع نقاطها على نفس المدى
const ptsN=(r,n)=>n<=10?(r+1)*10:Math.round((10+90*r/(n-1))/10)*10;

// يرجّع اسم الجواب لو لقاه، أو "multi" لو فيه أكثر من احتمال
function find(t,list){
  const x=nz(t);if(!x)return null;
  const opts=new Map();list.slots.forEach(sl=>sl.forEach(o=>opts.set(o.n,o)));
  const ex=new Set(),sub=new Set();let fz=new Set(),best=99;
  for(const o of opts.values()){let d=99;for(const al of o.al){const dd=lev(x,al);if(dd===0)ex.add(o.n);
      if(dd<=thr(al.length))d=Math.min(d,dd);else if(al.length>=6&&sk(x)===sk(al))d=Math.min(d,thr(al.length))}
    // كلمة كاملة من الاسم (مثل اسم العائلة) تنقبل لحالها
    if(o.ws.has(x))sub.add(o.n);
    if(d<best){best=d;fz=new Set([o.n])}else if(d===best&&d<99)fz.add(o.n)}
  for(const s of[ex,best<99?fz:new Set(),sub]){if(s.size===1)return[...s][0];if(s.size>1)return'multi'}
  return null;
}

// القوائم اللي انلعبت: اسم القائمة ← وقت لعبها. تنحفظ في الجوال، وفي حسابك على Claude إذا متاح
const KEY='top10-used-v3';
let U={};
try{U=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
try{const old=JSON.parse(localStorage.getItem('top10-used-v2'))||[];old.forEach((t,i)=>{if(!U[t])U[t]=i+1})}catch(e){}
let dbRef=null,dbq=Promise.resolve();
function saveU(){try{localStorage.setItem(KEY,JSON.stringify(U))}catch(e){}
  if(dbRef){const d={u:{...U}};dbq=dbq.then(()=>dbRef.set(d)).catch(()=>{})}}
const ld=()=>Object.keys(U);
const markU=t=>{U[t]=Date.now();saveU()};
const unmarkU=t=>{delete U[t];saveU()};
(async()=>{try{const c=window.claude;if(!c||!c.use)return;
  const[db,user]=await Promise.all([c.use('db'),c.use('user')]);if(!db||!user)return;
  const id=await user.id();if(!id)return;
  const ref=db.doc('data/users/'+id+'/top10');const s=await ref.get();
  if(s.exists){const d=(s.data()||{}).u||{};for(const k in d)if(typeof d[k]==='number')U[k]=Math.max(U[k]||0,d[k])}
  dbRef=ref;saveU();if(['home','cat','setup'].includes(S.v))draw();
}catch(e){}})();
const COL=['var(--t0)','var(--t1)','var(--t2)','var(--t3)'];

const def=()=>({v:'home',teams:[{n:'الفريق الأحمر',s:0},{n:'الفريق الأزرق',s:0}],cfg:{mode:'turn',rounds:5,t:0,sp:60,mx:3},ri:0,cat:null,li:null,got:{},used:[],cur:0,x:[],out:[],msg:null,note:'',end:0,done:[],cc:{},played:[]});
let S=def(),hist=[],tmr;
const CAT=()=>CATS.find(c=>c.id===S.cat)||CATS[0];
const L=()=>CAT().lists[S.li]||CAT().lists[0];
const N=()=>GOAL;
// القائمة أطول من 10: أي 10 أجوبة منها تكفي، وما فيه ترتيب خانات
const open=()=>L().slots.length>GOAL;
const T=()=>open()?L().t.replace(/ بالترتيب$/,''):L().t;
const FIN='<button class="bad" data-act="finish" data-sure>إنهاء اللعبة وإعلان الفايز</button>';
const pts=r=>ptsN(r,L().slots.length);
const push=()=>{hist.push(JSON.stringify(S));if(hist.length>40)hist.shift()};
const freshIn=c=>c.lists.filter(l=>!U[l.t]).length;

function startGame(){S.teams.forEach((t,i)=>{t.s=0;t.n=t.n.trim()||'فريق '+(i+1)});S.ri=0;S.done=[];S.cc={};S.played=[];hist=[];S.v='cat'}
const LVN=['','سهلة','متوسطة','صعبة'];
const target=id=>Math.min(3,((S.cc||{})[id]||0)+1);
function pickCat(id){
  const c=CATS.find(x=>x.id===id);if(!c)return;
  const played=S.played||[];S.note='';
  const idx=c.lists.map((l,i)=>i);
  const tg=target(id),dist=i=>{const d=c.lists[i].lv-tg;return d>=0?d:10-d};
  let pool=idx.filter(i=>!played.includes(c.lists[i].t)&&!U[c.lists[i].t]),li;
  if(pool.length){
    // أول مرة بالقيم سهلة، وكل ما رجعتوا لنفس الكاتيقوري تصعب
    const best=Math.min(...pool.map(dist));const cand=pool.filter(i=>dist(i)===best);
    li=cand[Math.floor(Math.random()*cand.length)];
  }else{
    // خلصت القوائم الجديدة: نعيد الأقدم (اللي صار لها أطول وقت ما انلعبت)
    pool=idx.filter(i=>!played.includes(c.lists[i].t));if(!pool.length)pool=idx;
    pool.sort((a,b)=>(U[c.lists[a].t]||0)-(U[c.lists[b].t]||0));
    const old=pool.slice(0,Math.max(1,Math.ceil(pool.length/3)));
    const best=Math.min(...old.map(dist));const cand=old.filter(i=>dist(i)===best);
    li=cand[Math.floor(Math.random()*cand.length)];
    S.note='خلصت قوائم '+c.name+' الجديدة، فهذي من أقدم القوائم اللي لعبتوها';
  }
  const {pre,...snap}=S;S.pre=JSON.stringify(snap);
  S.prevU=U[c.lists[li].t]||0;markU(c.lists[li].t);
  S.cc={...(S.cc||{}),[id]:((S.cc||{})[id]||0)+1};S.played=played.concat(c.lists[li].t);
  S.cat=id;S.li=li;S.got={};S.used=[];S.x=S.teams.map(()=>0);S.out=S.teams.map(()=>false);
  S.cur=S.ri%S.teams.length;S.msg=null;S.end=0;hist=[];S.v='play';
}
const MX=()=>S.cfg.mx||3;
function nextTurn(){const n=S.teams.length;for(let k=1;k<=n;k++){const c=(S.cur+k)%n;if(!S.out[c]){S.cur=c;S.end=0;return true}}return false}
function roundOver(){return Object.keys(S.got).length>=N()||(S.cfg.mode==='turn'&&S.out.every(Boolean))}
function endRound(){S.v='round';S.end=0}
function fill(name){const l=L();for(let r=0;r<l.slots.length;r++){if(S.got[r])continue;if(l.slots[r].some(o=>o.n===name)){S.got[r]={n:name,t:S.cur,k:Object.keys(S.got).length};S.used.push(name);S.teams[S.cur].s+=pts(r);return r}}return -1}
function answer(v){
  const name=find(v,L());
  if(name==='multi'){S.msg={k:'info',t:'فيه أكثر من جواب قريب، اكتب الاسم كامل'};draw();return}
  push();
  if(name&&!S.used.includes(name)){const r=fill(name);S.msg={k:'ok',t:open()?`${name} صح! +${pts(r)}`:`${name}: المركز ${r+1}، +${pts(r)}`};
    if(roundOver())endRound();else if(S.cfg.mode==='turn')nextTurn();
    draw();return}
  wrong(name?`${name} انقال قبل`:`«${v}» مو بالقائمة`);
}
function wrong(t){
  if(S.cfg.mode==='speed'){S.msg={k:'no',t};draw();return}
  S.x[S.cur]++;const out=S.x[S.cur]>=MX();if(out)S.out[S.cur]=true;
  S.msg={k:'no',t:t+(out?` · ${S.teams[S.cur].n} طلع من الجولة`:'')};
  if(roundOver()||!nextTurn())endRound();draw();
}
const acts={
  home(){S.v='home'},
  newgame(){const t=S.teams.map(x=>({...x,s:0}));S=def();S.teams=t;S.v='setup'},
  resume(){},
  add(){if(S.teams.length<4)S.teams.push({n:'فريق '+(S.teams.length+1),s:0})},
  rm(e){if(S.teams.length>2)S.teams.splice(+e.dataset.i,1)},
  cfg(e){S.cfg[e.dataset.k]=e.dataset.k==='mode'?e.dataset.val:+e.dataset.val},
  start(){startGame()},
  cat(e){pickCat(e.dataset.id)},
  pass(){push();wrong('عدّى دوره')},
  back(){if(!S.pre)return;const t=L().t,pv=S.prevU;const p=JSON.parse(S.pre);S=p;S.v='cat';S.pre=null;hist=[];if(pv){U[t]=pv;saveU()}else unmarkU(t)},
  undo(){if(hist.length){S=JSON.parse(hist.pop());S.end=0}},
  stop(){push();endRound()},
  next(){S.done.push({c:CAT().name,t:L().t});S.ri++;S.v=S.ri>=S.cfg.rounds?'end':'cat'},
  // قائمة غيرها: نلغي نقاط الجولة ونسحب قائمة جديدة من نفس الكاتيقوري
  swap(){if(!S.pre)return;const t=L().t,id=S.cat,p=JSON.parse(S.pre);S=p;S.played=(S.played||[]).concat(t);pickCat(id)},
  setup(){S.v='setup'},finish(){S.v='end';hist=[]},
  reset(){U={};saveU()}
};

const seg=(k,t,vals,f)=>`<h3>${t}</h3><div class="seg">${vals.map(v=>`<button data-act="cfg" data-k="${k}" data-val="${v}" aria-pressed="${S.cfg[k]==v}">${f(v)}</button>`).join('')}</div>`;
const openBoard=all=>{const g=Object.entries(S.got).sort((a,b)=>a[1].k-b[1].k);
  return `<div class="board">${Array.from({length:GOAL},(_,i)=>{const e=g[i];return e?`<div class="slot got" style="background:${COL[e[1].t]}"><span class="r">${i+1}</span><span class="n">${esc(e[1].n)}</span><span class="p">+${pts(+e[0])}</span></div>`:all?'':`<div class="slot"><span class="r">${i+1}</span><span class="n"></span><span class="p"></span></div>`}).join('')}</div>${all?`<h3>أجوبة ما انقالت</h3><div class="tags">${L().slots.map((sl,r)=>S.got[r]?'':`<span>${esc(sl.map(o=>o.n).join(' / '))} <b>${pts(r)}</b></span>`).join('')}</div>`:''}`};
const boardHtml=all=>open()?openBoard(all):`<div class="board">${L().slots.map((sl,r)=>{const g=S.got[r];
  if(g)return `<div class="slot got" style="background:${COL[g.t]}"><span class="r">${r+1}</span><span class="n">${esc(g.n)}</span><span class="p">+${pts(r)}</span></div>`;
  if(all){const left=[...new Set(sl.map(o=>o.n))].filter(n=>!S.used.includes(n));return `<div class="slot miss"><span class="r">${r+1}</span><span class="n">${esc(left.join(' / '))}</span><span class="p">${pts(r)}</span></div>`}
  return `<div class="slot"><span class="r">${r+1}</span><span class="n"></span><span class="p">${pts(r)}</span></div>`}).join('')}</div>`;
const hostBox=b=>`<details class="host" id="hb"${HO?' open':''}><summary>تحكم الهوست</summary><div class="acts">${b}</div></details>`;let HO=false;
document.addEventListener('toggle',e=>{if(e.target.id==='hb')HO=e.target.open},true);
const V={
  home:()=>`<h2>خمّنوا القائمة</h2><p>كل جولة تختارون كاتيقوري وتطلع لكم قائمة، والفرق تتسابق تكمّل 10 أجوبة. كل ما كان الجواب أصعب زادت نقاطه.</p>
    <button class="pri big" data-act="newgame">لعبة جديدة</button>
    <h3>${CATS.length} كاتيقوري</h3><div class="tags">${CATS.map(c=>`<span>${esc(c.name)}</span>`).join('')}</div>`,
  setup:()=>`<h2>جهزوا الفرق</h2>
    ${S.teams.map((t,i)=>`<div class="row"><span class="sw" style="background:${COL[i]}"></span><input id="t${i}" data-team="${i}" value="${esc(t.n)}" maxlength="20" aria-label="اسم الفريق ${i+1}">${S.teams.length>2?`<button class="x" data-act="rm" data-i="${i}" aria-label="حذف الفريق">×</button>`:''}</div>`).join('')}
    ${S.teams.length<4?'<button data-act="add">+ إضافة فريق</button>':''}
    ${seg('rounds','كم جولة؟',[3,5,8,10,15],v=>v)}
    ${seg('mode','الطور',['turn','speed'],v=>v==='turn'?'بالدور':'سرعة')}
    <p class="meta" style="margin-top:6px">${S.cfg.mode==='turn'?`الفرق تجاوب بالتناوب على نفس القائمة، وكل فريق له ${MX()} أخطاء بكل جولة.`:'كل جولة لفريق واحد، يجاوب أكثر شي يقدر عليه قبل ما يخلص الوقت.'}</p>
    ${S.cfg.mode==='turn'?seg('mx','عدد الأخطاء لكل فريق بالجولة',[1,2,3,5],v=>v):''}
    ${S.cfg.mode==='turn'?seg('t','وقت كل دور',[0,20,30,45],v=>v?v+' ثانية':'بدون وقت'):seg('sp','وقت كل فريق',[45,60,90],v=>v+' ثانية')}
    <button class="pri big" data-act="start">التالي: اختيار الكاتيقوري</button><div class="acts"><button data-act="home">رجوع</button></div>`,
  cat:()=>`<div class="meta">الجولة ${S.ri+1} من ${S.cfg.rounds}${S.cfg.mode==='speed'?` · دور ${esc(S.teams[S.ri%S.teams.length].n)}`:''}</div><h2>اختاروا الكاتيقوري</h2>
    <div class="cats">${CATS.map(c=>{const f=freshIn(c);return `<button class="catb" data-act="cat" data-id="${c.id}"><b>${esc(c.name)}</b><small>الجاية: ${LVN[target(c.id)]} · ${f?`${f} قائمة جديدة`:'بتتعاد'}</small></button>`}).join('')}</div>
    ${S.ri===0?'<div class="acts"><button data-act="setup">رجوع للإعدادات</button></div>':`<div class="acts">${FIN}</div>`}
    <p class="meta" style="margin-top:14px">القوائم اللي انلعبت ما تتكرر لين تخلص كل قوائم الكاتيقوري. <button data-act="reset">رجّع كل القوائم</button></p>`,
  play:()=>{const t=S.teams[S.cur],sp=S.cfg.mode==='speed',dur=sp?S.cfg.sp:S.cfg.t;return `${S.note?`<div class="msg info">${esc(S.note)}</div>`:''}
    <div class="meta">الجولة ${S.ri+1} من ${S.cfg.rounds} · ${esc(CAT().name)} · قائمة ${LVN[L().lv]} · ${Object.keys(S.got).length} من ${N()}</div><h2>${esc(T())}</h2>${open()?`<p>القائمة فيها ${L().slots.length} جواب، وأي 10 منها تكمّل الجولة. الأندر نقاطه أكثر.</p>`:''}
    <div class="turn">الدور على <b style="background:${COL[S.cur]}">${esc(t.n)}</b>${sp?'':`<span class="str" aria-label="الأخطاء">${'✕'.repeat(S.x[S.cur])}</span><span class="meta">باقي له ${MX()-S.x[S.cur]} من ${MX()}</span>`}</div>
    ${dur?'<div class="timer" id="tb"><i></i></div><div class="meta" id="tl"></div>':''}
    <form id="f"><input id="ans" autocomplete="off" placeholder="اكتب جوابك" aria-label="الجواب"><button class="pri">تأكيد</button></form>
    ${S.msg?`<div class="msg ${S.msg.k}">${esc(S.msg.t)}</div>`:''}
    <div class="acts">${sp?'':'<button data-act="pass">عدّي الدور</button>'}<button data-act="stop">إنهاء الجولة وكشف القائمة</button>${hist.length?'<button data-act="undo">تراجع</button>':''}</div>
    ${boardHtml(false)}
    ${hostBox(`<button data-act="swap">قائمة غيرها بنفس الكاتيقوري</button><button data-act="back">تغيير الكاتيقوري</button>${FIN}`)}${Object.keys(S.got).length?'<p class="meta" style="margin-top:10px">تغيير القائمة أو الكاتيقوري يلغي نقاط هالجولة.</p>':''}`},
  round:()=>{const won=S.teams.map((t,i)=>({n:t.n,i,p:Object.entries(S.got).filter(([,g])=>g.t===i).reduce((a,[r])=>a+pts(+r),0)}));
    return `<div class="meta">نهاية الجولة ${S.ri+1} من ${S.cfg.rounds} · ${esc(CAT().name)}</div><h2>${esc(T())}</h2>
    <div class="acts">${won.map(w=>`<span class="chip" style="background:${COL[w.i]}">${esc(w.n)} <b>+${w.p}</b></span>`).join('')}</div>
    ${boardHtml(true)}
    <button class="pri big" data-act="next">${S.ri+1>=S.cfg.rounds?'النتيجة النهائية':'الجولة الجاية: اختاروا الكاتيقوري'}</button>${hist.length?'<div class="acts"><button data-act="undo">تراجع</button></div>':''}`},
  end:()=>{const r=S.teams.map((t,i)=>({...t,i})).sort((a,b)=>b.s-a.s),tie=r[1]&&r[1].s===r[0].s;
    return `<div class="win"><div class="meta">${tie?'تعادل!':'الفايز'}</div><div class="w" style="color:${tie?'inherit':COL[r[0].i]}">${tie?r.filter(t=>t.s===r[0].s).map(t=>esc(t.n)).join(' و '):esc(r[0].n)}</div></div>
    <div class="acts" style="justify-content:center">${r.map(t=>`<span class="chip" style="background:${COL[t.i]}">${esc(t.n)} <b>${t.s}</b></span>`).join('')}</div>
    <button class="pri big" data-act="newgame">لعبة جديدة</button><div class="acts"><button data-act="home">الشاشة الرئيسية</button></div>`}
};
function scores(){$('sc').innerHTML=['home','setup'].includes(S.v)?'':S.teams.map((t,i)=>`<div class="chip${S.v==='play'&&i===S.cur?' on':''}${S.v==='play'&&S.out[i]?' out':''}" style="background:${COL[i]}"><span>${esc(t.n)}</span><b>${t.s}</b></div>`).join('')}
function draw(){
  clearInterval(tmr);$('app').innerHTML=V[S.v]();scores();
  if(S.v!=='play')return;
  const a=$('ans');a&&a.focus({preventScroll:true});
  const sp=S.cfg.mode==='speed',dur=(sp?S.cfg.sp:S.cfg.t)*1000;if(!dur)return;
  if(!S.end)S.end=Date.now()+dur;
  const tb=$('tb'),tl=$('tl');
  const tick=()=>{const left=Math.max(0,S.end-Date.now());tb.firstChild.style.width=(left/dur*100)+'%';tb.classList.toggle('low',left<6000);tl.textContent=Math.ceil(left/1000)+' ثانية';
    if(left<=0){clearInterval(tmr);push();if(sp){endRound();draw()}else wrong('خلص الوقت')}};
  tick();tmr=setInterval(tick,100);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;acts[b.dataset.act](b);draw()});
document.addEventListener('submit',e=>{e.preventDefault();const v=$('ans').value.trim();if(v)answer(v)});
document.addEventListener('input',e=>{const i=e.target.dataset.team;if(i!=null)S.teams[+i].n=e.target.value});
window.claude?.hot?.snapshot(()=>S);
const boot=d=>{if(d&&d.v&&d.teams&&V[d.v])S=d;draw()};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
