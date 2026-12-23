// الواجهة: ترسم اللي يوصل من الهوست، وترسل ضغطات اللاعب
{
const $=i=>document.getElementById(i),{LS}=NET;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const META=window.GAMES({}); // الأسماء والألوان والوصف
const TYPES={react:['ردة الفعل','أول ما تخضر الشاشة اضغط. لو ضغطت قبلها طلعت.'],stop:['الساعة العميا','وقّف العداد على الوقت المطلوب بالضبط. العداد بيختفي بعد ثانيتين.'],dots:['كم نقطة؟','نقاط تطلع ثانيتين ونص وتختفي. قدّر عددها.'],color:['لا تصدق الكلام','اضغط لون الخط، مو الكلمة المكتوبة. الغلط يزيد ثانية ونص.'],order:['بالترتيب','اضغط الأرقام من 1 إلى 12 بأسرع وقت.'],tap:['اضغط اضغط','أكثر ضغطات في 6 ثواني.']};
const COL=['#17120f','#e0342b','#1463ff','#16964b','#ffc800','#ff7a00','#8a5a34','#ffffff'],WID=[7,18,42];
const GAME=META[new URLSearchParams(location.search).get('g')]?new URLSearchParams(location.search).get('g'):'';
let V=null,room=null,net='',scr=NET.room?'join':'home',err='',endAt=0,clean=null,K=[],GAL={},pen={c:0,w:0},merge=null,last={};

// ---------- شخصية لكل لاعب ----------
const FC=['#ff8fa3','#7cc6fe','#ffd166','#8ce99a','#c9a7ff','#ffb37a','#6fe0d6','#f7a1e0','#b8d86b','#a8b8ff','#ffa8a0','#e3cf9f'];
function face(x){const c=FC[(x-1)%12],h=(x-1)%6,e=(x*5)%4,m=(x*7)%4;
  const hat=['<path d="M8 27Q8 6 32 6t24 21l3 20-9-3-3-17q-15-7-30 0l-3 17-9 3z" fill="#fff"/><path d="M14 12l36 13M10 22l22-15M32 6l22 17M13 30l-4 14M51 30l4 14" stroke="#d8202f" stroke-width="3"/><path d="M12 22q20-11 40 0" stroke="#17120f" stroke-width="5" fill="none"/>',
   '<path d="M10 25h44l8 4H34z" fill="#17120f"/><path d="M12 25Q13 8 32 8t20 17z" fill="#c8102e"/>',
   '<path d="M18 16q2-13 8-5 4-11 8 0 6-9 9 5" fill="#17120f"/>',
   '<path d="M8 27Q8 6 32 6t24 21l3 20-9-3-3-17q-15-7-30 0l-3 17-9 3z" fill="#fff"/><path d="M12 21q20-11 40 0M12 26q20-11 40 0" stroke="#17120f" stroke-width="3.5" fill="none"/>',
   '<path d="M10 34Q10 9 32 9t22 25" stroke="#17120f" stroke-width="5" fill="none"/><rect x="5" y="30" width="10" height="16" rx="5" fill="#17120f"/><rect x="49" y="30" width="10" height="16" rx="5" fill="#17120f"/>',
   '<path d="M11 27Q12 8 32 8t21 19z" fill="#1463ff"/><rect x="9" y="23" width="46" height="7" rx="3.5" fill="#fff"/><circle cx="32" cy="7" r="5" fill="#fff"/>'][h];
  const eye=['<circle cx="24" cy="38" r="3.5"/><circle cx="40" cy="38" r="3.5"/>','<path d="M20 39q4-5 8 0M36 39q4-5 8 0" stroke="#17120f" stroke-width="3" fill="none"/>','<rect x="17" y="33" width="13" height="9" rx="4"/><rect x="34" y="33" width="13" height="9" rx="4"/><path d="M29 36h6" stroke="#17120f" stroke-width="3"/>','<circle cx="24" cy="38" r="3.5"/><path d="M36 39h9" stroke="#17120f" stroke-width="3"/>'][e];
  const mo=['<path d="M25 47q7 6 14 0" stroke="#17120f" stroke-width="3" fill="none"/>','<path d="M24 46h16q-2 9-8 9t-8-9z"/>','<path d="M26 49h12" stroke="#17120f" stroke-width="3"/>','<path d="M22 46q5-4 10 0 5-4 10 0-5 4-10 1-5 3-10-1z"/>'][m];
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="38" r="22" fill="${c}"/>${hat}<g fill="#17120f">${eye}${mo}</g></svg>`}
const P=x=>V.pl.find(p=>p.x===x)||{x:x||1,n:'لاعب',s:0,gs:0};
const nm=x=>esc(P(x).n)+(x===V.me?' (أنت)':'');
const pp=(p,ex='')=>`<div class="pp${p.on===false?' off':''}">${face(p.x)}<span>${esc(p.n)}</span>${ex}</div>`;
const faces=a=>`<span class="faces">${a.map(face).join('')}</span>`;
const names=a=>a.map(nm).join('، ');
const form=(ph,btn='أرسل',max=40)=>`<form data-f="t"><input id="t" name="t" maxlength="${max}" placeholder="${ph}" aria-label="${ph}" autocomplete="off" enterkeyhint="send"><button>${btn}</button></form>`;
const wait=t=>`<div class="paper"><h2>${t}</h2><p style="margin:6px 0 0">ننتظر الباقين.</p></div>`;
const canVote=(l)=>`<div class="pick">${l.map(x=>`<button data-a='${JSON.stringify({x})}'>${face(x)}${nm(x)}</button>`).join('')}</div>`;

// ---------- شاشات الألعاب: [فوق متغير، الثابت، تحت متغير] ----------
const secs=v=>(v/1000).toFixed(2)+' ثانية';
const R={
draw(v,g){
  if(g.ph==='pick')return['',v.mine?`<div class="paper"><h2>اختر وش ترسم</h2></div><div class="opts">${v.opts.map((w,i)=>`<button data-a='{"i":${i}}'>${esc(w)}</button>`).join('')}</div>`:`<div class="paper" style="text-align:center">${face(v.dr).replace('<svg','<svg width="110"')}<h2>${nm(v.dr)} يختار كلمة</h2><p>جهّز أصابعك للكتابة.</p></div>`,''];
  if(g.ph==='show')return['',`<h2>الكلمة: ${esc(v.w)}</h2><canvas id="cv" width="1000" height="750" data-r="${g.r}s" style="margin-top:10px"></canvas><p style="margin-top:12px">${v.hit.length?'عرفها: '+names(v.hit):'ما أحد عرفها!'}</p>`,''];
  const a=v.mine?`<h2>ارسم: ${esc(v.w)}</h2>`:v.iHit?`<h2>صح! ${esc(v.w)}</h2>`:`<h2>${v.len.map(n=>`<span dir="ltr">${'_ '.repeat(n)}</span>`).join('&nbsp;&nbsp;')}<small style="font-size:17px;margin-inline-start:14px">(${v.len.join(' + ')} حروف)</small></h2>`;
  const m=`<canvas id="cv" width="1000" height="750" data-r="${g.r}"${v.mine?' class="dr"':''} style="margin-top:8px"></canvas>`+(v.mine?`<div class="tools cl">${COL.map((c,i)=>`<button data-col="${i}" style="background:${c}" aria-label="لون ${i+1}"></button>`).join('')}</div><div class="tools">${['رفيع','وسط','عريض'].map((t,i)=>`<button class="tx" data-wid="${i}">${t}</button>`).join('')}<button class="tx ghost" data-l="undo">تراجع</button><button class="tx ghost" data-l="clear">امسح</button></div>`:g.inA?`<div id="gf" style="margin-top:10px">${form('وش هي؟','خمّن',30)}</div>`:'');
  const b=(v.near&&!v.iHit?`<p style="margin-top:8px"><b>«${esc(v.near)}» قريبة جدًا!</b></p>`:'')+`<div class="feed">${v.feed.slice().reverse().map(f=>`<div>${f.ok?`<b>${nm(f.x)} عرفها!</b>`:f.near?`${nm(f.x)} قريب…`:`<span class="soft">${nm(f.x)}: ${esc(f.t)}</span>`}</div>`).join('')}</div>`;
  return[a,m,b]},
lie(v,g){const q=`<div class="paper q">${esc(v.q).replace('____','<u>&nbsp;</u>')}</div>`;
  if(g.ph==='write')return[q,v.my?wait('كذبتك وصلت: '+esc(v.my)):g.inA?`<p>اكتب تكملة تنصدق. كل واحد يصدقك يعطيك 50.</p>${form('اكتب كذبتك')}`:'',v.bad&&!v.my?'<p style="margin-top:10px"><b>كفو، هذا الجواب الصحيح! بس نبي كذبة، اكتب غيره.</b></p>':''];
  if(g.ph==='pick'){const mine=V.pl.find(p=>p.x===V.me)?.ok;return[q,mine?wait('اخترت'):`<div class="opts">${v.opts.map((o,i)=>`<button data-a='{"i":${i}}'${o.own||!g.inA?' disabled':''}>${esc(o.t)}${o.own?' (كذبتك)':''}</button>`).join('')}</div>`,'']}
  return[q,v.opts.slice().sort((a,b)=>b.real-a.real).map(o=>`<div class="row${o.real?' hot':''}"><div>${esc(o.t)}<small>${o.real?'الجواب الصحيح':o.by.length?'كذبة '+names(o.by):'كذبة من اللعبة'}</small></div><span class="n">${o.pk.length?faces(o.pk):''}</span></div>`).join('')+`<p style="margin-top:12px">${esc(v.more)}</p>`,'']},
who(v,g){const q=`<div class="paper q">مين أكثر واحد ${esc(v.q)}؟</div>`;
  if(g.ph==='vote')return[q,v.my?wait('صوّتت لـ '+nm(v.my)):g.inA?canVote(v.can):'',''];
  const mx=v.c.length?v.c[0].n:1;return[q,(v.c.length?v.c.map(o=>`<div class="row${v.top.includes(o.x)?' hot':''}">${face(o.x)}<div style="flex:1">${nm(o.x)}<div style="height:10px;border-radius:9px;background:var(--c);width:${o.n/mx*100}%"></div></div><span class="n">${o.n}</span></div>`).join(''):'<p>ما أحد صوّت.</p>')+'<p style="margin-top:12px">الأصوات سرية. اللي صوّت مع الأغلبية أخذ 50.</p>','']},
mind(v,g){const q=`<div class="paper q">${esc(v.q)}</div>`;
  if(g.ph==='write')return[q,v.my?wait('كتبت: '+esc(v.my)):g.inA?`<p>فكّر زي الباقين.</p>${form('اكتب جوابك','أرسل',25)}`:'',''];
  return[q,(v.gr.length?v.gr.map((o,i)=>`<div class="row${o.n?' hot':''}"${V.host&&merge===i?' style="outline:4px solid var(--i)"':''}><div>${esc(o.t)}<small>${names(o.by)}</small></div><span class="n">${o.n?'+'+o.n:'لحاله'}</span>${V.host&&v.gr.length>1?`<button class="ghost" data-l="merge" data-i="${i}" style="min-height:40px;padding:4px 10px">${merge===null?'ادمج':merge===i?'إلغاء':'هنا'}</button>`:''}</div>`).join(''):'<p>ما أحد كتب.</p>')+(V.host&&v.gr.length>1?'<p style="margin-top:12px" class="soft">لو جوابين نفس المعنى، اضغط "ادمج" على الأول ثم "هنا" على الثاني.</p>':''),'']},
flash(v,g){const[t,d]=TYPES[v.type];
  if(g.ph==='ready')return['',`<div class="mini"><div class="big">${t}</div><p style="font-size:20px;max-width:26em">${d}</p></div>`,''];
  if(g.ph==='go')return['',v.sent?wait('وصلت نتيجتك'):g.inA?`<div id="mini" data-r="${g.r}"></div>`:'',''];
  const f=x=>x==null?'ما ضبطت':v.type==='react'?x+' مللي':v.type==='stop'?'فرق '+secs(x):v.type==='dots'?(x?'فرق '+x:'بالضبط!'):v.type==='tap'?-x+' ضغطة':secs(x);
  const n=v.type==='dots'?`<p>كانت ${dots(v.seed).length} نقطة.</p>`:v.type==='stop'?`<p>المطلوب كان ${target(v.seed)} ثواني.</p>`:'';
  return['',`<h2>${t}</h2>${n}`+v.rank.map((o,i)=>`<div class="row${i===0&&o.n?' hot':''}">${face(o.x)}<div>${nm(o.x)}<small>${f(o.v)}</small></div><span class="n">${o.n?'+'+o.n:'0'}</span></div>`).join(''),'']},
sus(v,g){const w=`<div class="paper" style="text-align:center"><p style="margin:0">كلمتك</p><div class="big" style="font-size:52px">${esc(v.w)}</div></div>`;
  if(g.ph==='talk')return['',`${v.w?w:''}<p>كل واحد يوصف كلمته بصوت عالي <b>بكلمة وحدة</b>، بهالترتيب. لا تفضح نفسك، ممكن تكون أنت المشبوه!</p><div class="ppl">${v.order.map((x,i)=>pp({...P(x),on:true},`<i class="ok" style="font-style:normal">${i+1}</i>`)).join('')}</div>`,''];
  if(g.ph==='vote')return['',`<h2>مين المشبوه؟</h2><p>كلمتك: ${esc(v.w)}</p>${v.my?wait('شكيت في '+nm(v.my)):g.inA?canVote(v.can):''}`,''];
  return['',`<div class="paper" style="text-align:center">${face(v.odd).replace('<svg','<svg width="110"')}<h2>المشبوه: ${nm(v.odd)}</h2><p>كلمته كانت <b>${esc(v.ws[1])}</b>، والباقين <b>${esc(v.ws[0])}</b>.</p><p><b>${v.caught?'انكشف!':'نجا منكم! +150'}</b></p></div>`+v.votes.map(([a,b])=>`<div class="row${b===v.odd?' hot':''}">${face(a)}<div>${nm(a)} شك في ${nm(b)}</div></div>`).join(''),'']}
};

// ---------- تحديات برق ----------
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const target=s=>4+Math.floor(rng(s)()*4);
function dots(s){const r=rng(s),n=14+Math.floor(r()*24),o=[];for(let i=0;i<n;i++){let p,t=0;do p=[5+r()*90,6+r()*88];while(t++<60&&o.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<9));o.push(p)}return o}
function mini(el,type,seed,send){
  const r=rng(seed),T=[];let done=false;const at=(f,ms)=>T.push(setTimeout(f,ms));const fin=v=>{if(done)return;done=true;send(v)};
  const box=(h,bg)=>{el.innerHTML=`<div class="mini" style="${bg?'background:'+bg:''}">${h}</div>`;return el.firstChild};
  if(type==='react'){let t0=0;box('<div class="big">استنى…</div>','#b3261e');el.onpointerdown=()=>{if(done)return;const v=t0?Math.round(performance.now()-t0):null;box(`<div class="big">${v?v+' مللي':'بدري!'}</div>`);fin(v)};
    at(()=>{if(done)return;box('<div class="big">اضغط!</div>','#16964b');requestAnimationFrame(()=>t0=performance.now())},1800+r()*3800)}
  if(type==='stop'){const g=target(seed);let t0=0,iv;const b=box(`<p>وقّف على</p><div class="big">${g}.00</div><div class="num" id="ck" dir="ltr" style="font-size:36px">0.00</div><button class="wide" style="background:#fff;color:#17120f;min-width:220px">ابدأ</button>`);
    b.querySelector('button').onpointerdown=e=>{if(!t0){t0=performance.now();e.target.textContent='وقّف';iv=setInterval(()=>{const s=(performance.now()-t0)/1000;$('ck').textContent=s<2?s.toFixed(2):'؟؟؟'},40);T.push(iv)}else if(performance.now()-t0>300){clearInterval(iv);fin(Math.abs(Math.round(performance.now()-t0-g*1000)))}}}
  if(type==='dots'){const d=dots(seed);el.innerHTML=`<svg class="mini" viewBox="0 0 100 100" style="display:block;max-height:60vh">${d.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="#ffd200"/>`).join('')}</svg>`;
    at(()=>{const b=box('<div class="big">كم نقطة؟</div><form id="df"><input id="dn" type="number" inputmode="numeric" min="0" max="99" aria-label="عدد النقاط"><button style="background:#ffd200;color:#17120f">تأكيد</button></form>');$('dn').focus();
      b.querySelector('form').onsubmit=e=>{e.preventDefault();e.stopPropagation();const n=parseInt($('dn').value,10);if(n>=0)fin(Math.abs(n-d.length))}},2500)}
  if(type==='color'){const C=[['أحمر','#ff5147'],['أزرق','#4d9bff'],['أخضر','#3fd07a'],['أصفر','#ffd200']];let i=0,pen=0,prev=-1;const t0=performance.now();
    const step=()=>{if(i>=7)return fin(Math.round(performance.now()-t0+pen));let a;do a=Math.floor(r()*4);while(a===prev);prev=a;const w=(a+1+Math.floor(r()*3))%4;
      box(`<div class="big" style="color:${C[a][1]}">${C[w][0]}</div><div class="cols">${C.map((c,j)=>`<button data-j="${j}">${c[0]}</button>`).join('')}</div><p>${i+1} من 7</p>`).onpointerdown=e=>{const j=e.target.dataset.j;if(j==null)return;if(+j!==a){pen+=1500;snd(180);e.target.disabled=true;return}i++;snd(700);step()}};step()}
  if(type==='order'){const n=[...Array(12)].map((_,i)=>i+1);for(let i=11;i>0;i--){const j=Math.floor(r()*(i+1));[n[i],n[j]]=[n[j],n[i]]}let k=1;const t0=performance.now();
    box(`<div class="grid12">${n.map(x=>`<button data-n="${x}">${x}</button>`).join('')}</div>`).onpointerdown=e=>{const x=+e.target.dataset.n;if(!x)return;if(x!==k){snd(180);return}snd(500+k*40);e.target.style.visibility='hidden';if(++k>12)fin(Math.round(performance.now()-t0))}}
  if(type==='tap'){let n=0;const b=box('<div class="big" id="tc">0</div><p>اضغط هنا بأسرع ما عندك</p>','#c8102e');b.style.touchAction='none';b.onpointerdown=()=>{if(!done)$('tc').textContent=++n};at(()=>fin(n?-Math.min(n,150):null),6000)}
  return()=>{done=true;el.onpointerdown=null;T.forEach(t=>{clearTimeout(t);clearInterval(t)})}}

// ---------- الرسم ----------
function ink(cv,S){const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);S.forEach(s=>s&&line(cv,s,0))}
function line(cv,s,from){const x=cv.getContext('2d'),k=cv.width/1000,p=s.p;x.strokeStyle=x.fillStyle=COL[s.c]||COL[0];x.lineWidth=(WID[s.w]||7)*k;x.lineCap=x.lineJoin='round';
  if(p.length<4){x.beginPath();x.arc(p[0]*k,p[1]*k*.75,x.lineWidth/2,0,7);x.fill();return}
  x.beginPath();const a=Math.max(0,from-2);x.moveTo(p[a]*k,p[a+1]*k*.75);for(let i=a+2;i<p.length;i+=2)x.lineTo(p[i]*k,p[i+1]*k*.75);x.stroke()}
function onStroke(o){const cv=$('cv');if(o.o==='s'&&Array.isArray(o.p)){const s=K[o.i]||(K[o.i]={c:o.c,w:o.w,p:[]}),f=s.p.length;s.p.push(...o.p);if(cv)line(cv,s,f)}
  else{if(o.o==='u')K.pop();else K=[];if(cv)ink(cv,K)}}
function pencil(cv){let cur=-1,buf=[];
  const flush=()=>{if(cur>=0&&buf.length){room.stroke({o:'s',i:cur,c:K[cur].c,w:K[cur].w,p:buf});buf=[]}};
  const add=e=>{const b=cv.getBoundingClientRect(),h=Math.min(b.height,b.width*.75),w=h/.75,l=b.left+(b.width-w)/2;
    const x=Math.round(Math.max(0,Math.min(1000,(e.clientX-l)/w*1000))),y=Math.round(Math.max(0,Math.min(1000,(e.clientY-b.top)/h*1000)));const s=K[cur],f=s.p.length;if(f&&s.p[f-2]===x&&s.p[f-1]===y)return;s.p.push(x,y);buf.push(x,y);line(cv,s,f)};
  cv.onpointerdown=e=>{if(cur>=0)return;e.preventDefault();cv.setPointerCapture(e.pointerId);cur=K.length;K.push({c:pen.c,w:pen.w,p:[]});add(e)};
  cv.onpointermove=e=>{if(cur<0||!K[cur])return;(e.getCoalescedEvents?.()||[e]).forEach(add);if(buf.length>300)flush()};
  cv.onpointerup=cv.onpointercancel=()=>{flush();cur=-1};
  const iv=setInterval(flush,45);return()=>clearInterval(iv)}

// ---------- الصوت ----------
let ac=null;function snd(f,d=.07){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const wake=()=>{try{navigator.wakeLock?.request('screen').catch(()=>{})}catch(e){}};

// ---------- الشاشات العامة ----------
function qr(){try{const q=qrcode(0,'M');q.addData(NET.url(V.room));q.make();return`<div class="qr">${q.createSvgTag({cellSize:6,margin:2,scalable:true})}</div>`}catch(e){return''}}
const board=()=>[...V.pl].sort((a,b)=>b.gs-a.gs).map((p,i)=>`<div class="row${i===0&&p.gs?' hot':''}">${face(p.x)}<div>${nm(p.x)}</div><span class="n">${p.gs}</span></div>`).join('');
const card=(k,tag,at)=>`<${tag} class="game" ${at} style="background:${META[k].color};color:${META[k].ink}"><b>${META[k].name}</b><span>${META[k].desc}</span></${tag}>`;
const S={
home(){let sv=null;try{sv=JSON.parse(LS.get('sahra-host'))}catch(e){}const g=META[GAME];
  return`<h1>${g?g.name:'السهرة'}</h1><p style="font-size:20px">${g?g.desc:'اختاروا لعبة، وكل واحد يلعب من جواله.'}</p>`
  +(g?`<div class="paper"><label for="nm"><b>اسمك</b></label><input id="nm" maxlength="14" value="${esc(LS.get('nadra-name')||'')}" autocomplete="nickname" style="margin:6px 0 14px"><button class="wide" data-l="create">افتح اللعبة وطلّع الباركود</button><p style="margin:12px 0 0">ربعك يصورون الباركود ويدخلون. تحتاج ${g.min===2?'لاعبين اثنين':g.min+' لاعبين'} على الأقل.</p>
  ${sv&&sv.H&&Date.now()-sv.at<8*36e5?`<button class="wide ghost" data-l="resume" style="margin-top:12px">كمّل اللعب اللي كان شغال</button>`:''}</div>`
   :`<div class="games">${Object.keys(META).map(k=>card(k,'a',`href="?g=${k}${NET.PS?'&ps='+NET.PS:''}"`)).join('')}</div>`)
  +`<div class="paper"><b>عندك كود؟</b><form data-f="code" style="margin-top:6px"><input id="cd" inputmode="numeric" maxlength="6" aria-label="كود الغرفة" placeholder="6 أرقام"><button>ادخل</button></form></div><p style="margin-top:20px"><a href="../games/#all" style="color:inherit">كل الألعاب</a></p>`},
join:()=>`<h1>حياك!</h1><div class="paper"><h2>وش اسمك؟</h2><input id="nm" maxlength="14" value="${esc(LS.get('nadra-name')||'')}" autocomplete="nickname" style="margin:12px 0"><button class="wide" data-l="enter">ادخل اللعبة</button></div>`,
lobby(){const on=V.pl.filter(p=>p.on).length,g=META[V.pick],few=on<g.min;
  return`<h1>${g.name}</h1><p style="font-size:20px">${g.desc}</p>`
  +(V.host?`<div class="inv">${qr()}<div><p style="margin:0">صوّروا الباركود، أو الكود:</p><div class="big">${esc(V.room)}</div><button class="ghost" data-l="copy">انسخ الرابط</button></div></div>`:`<div class="paper"><h2>دخلت!</h2><p style="margin:6px 0 0">خلك جاهز، ${nm(V.hx)} بيبدأ اللعبة.</p></div>`)
  +`<h3>الموجودين (${on})</h3><div class="ppl">${V.pl.map(p=>pp(p,V.host&&p.x!==V.me?`<button class="k" data-l="kick" data-i="${p.x}" aria-label="طلّع ${esc(p.n)}">×</button>`:'')).join('')}</div>`
  +(V.host?`<h3>طول اللعبة</h3><div class="seg"><button data-l="long" data-i="0" aria-pressed="${!V.long}">قصيرة (${g.rounds(Math.max(on,g.min),0)})</button><button data-l="long" data-i="1" aria-pressed="${!!V.long}">طويلة (${g.rounds(Math.max(on,g.min),1)})</button></div>
  <button class="wide" data-l="play" data-i="${V.pick}" style="margin-top:14px"${few?' disabled':''}>${few?'ننتظر '+(g.min-on===1?'لاعب واحد':'لاعبين اثنين'):'ابدأ '+g.name}</button>
  <h3 style="margin-top:34px">تبون لعبة غيرها؟</h3><p>نفس الباركود، وما أحد يحتاج يطلع.</p><div class="games">${Object.keys(META).filter(k=>k!==V.pick).map(k=>card(k,'button',`data-l="pick" data-i="${k}"`)).join('')}</div>`:'')},
over(){const t=[...V.pl].sort((a,b)=>b.gs-a.gs),top=[t[1],t[0],t[2]],H=[70,110,48],w=t.filter(p=>p.gs&&p.gs===t[0].gs);
  return`<h2>${w.length>1?'تعادل: '+names(w.map(p=>p.x)):w.length?'الفايز في '+META[V.g.id].name+': '+nm(w[0].x):'خلصت اللعبة'}</h2><div class="pod">${top.map((p,i)=>p?`<div>${face(p.x)}${esc(p.n)}<i style="height:${H[i]}px">${p.gs}</i></div>`:'').join('')}</div>`
  +(t.length>3?`<div class="paper" style="padding-top:8px">${board()}</div>`:'')
  +(V.titles.length?`<h3>ألقاب الليلة</h3><div class="paper" style="padding-top:8px">${V.titles.map(o=>`<div class="row">${face(o.x)}<div>${nm(o.x)}<small>أكثر واحد ${o.t.map(esc).join('، و')}</small></div></div>`).join('')}</div>`:'')
  +(V.g.id==='draw'&&Object.keys(GAL).length?`<h3>معرض الرسامين</h3><div class="gal">${Object.keys(GAL).map(r=>`<figure><canvas width="400" height="300" data-gal="${r}"></canvas>${esc(GAL[r].w)}، ${nm(GAL[r].x)}</figure>`).join('')}</div>`:'')}
};
function foot(){if(!V||V.ph==='lobby')return'';
  if(V.ph==='over')return V.host?`<div class="acts"><button class="wide" data-l="play" data-i="${V.g.id}">نعيدها من الصفر</button><button class="ghost" data-l="lobby">نغيّر اللعبة</button></div>`:'<p style="margin-top:16px">الهوست يختار اللعبة الجاية.</p>';
  const g=V.g;let h='';
  if(!g.inA)h+='<p style="margin-top:14px"><b>دخلت والجولة شغالة، بتلعب من الجولة الجاية.</b></p>';
  if(g.wait)h+=`<div class="ppl" style="margin-top:18px">${V.pl.filter(p=>p.on).map(p=>pp(p,p.ok?'<i class="ok">✓</i>':'')).join('')}</div>`;
  if(!V.host)return h+(g.ph==='show'?'<p style="margin-top:14px" class="soft">الهوست ينقلكم للي بعدها.</p>':'');
  return h+`<div class="acts">${g.ph==='show'?`<button class="wide" data-l="next">${g.r>=g.R?'النتيجة':'الجولة الجاية'}</button>`:g.id==='sus'&&g.ph==='talk'?'<button class="wide" data-l="skip">خلصنا وصف، نصوّت</button>':'<button class="ghost" data-l="skip">تخطّي</button>'}<button class="ghost" data-l="qr">الباركود</button><button class="ghost" data-l="stop">إنهاء اللعبة</button></div>`}

// ---------- الرسم على الشاشة ----------
function put(id,h){if(last[id]===h)return false;last[id]=h;$(id).innerHTML=h;return true}
function draw(){
  const g=V&&V.g,play=V&&V.ph==='game',me=V&&V.pl.find(p=>p.x===V.me);
  const c=V?META[V.ph==='lobby'?V.pick:g.id]:META[GAME];document.body.style.setProperty('--c',c?c.color:'#c8102e');document.body.style.setProperty('--i',c?c.ink:'#fff');
  put('net',esc(net));
  put('top',V?`<span>${c?esc(c.name)+(play?` · ${g.r} من ${g.R}`:''):''}</span><span class="me">${face(V.me)}<span class="num">${V.ph==='lobby'?'':me?.gs??''}</span></span>`.replace('<svg','<svg width="38"'):'');
  put('tm',play&&g.dur?'<div class="tm"><i id="ti"></i></div>':'');
  let a='',m,b='';
  if(!V)m=scr==='wait'?`<h1>حياك!</h1>${err?`<div class="paper"><h2>${esc(err)}</h2><button data-l="home" style="margin-top:12px">رجوع</button></div>`:'<p style="font-size:20px">لحظة وندخلك…</p>'}`:(err?`<div class="paper"><b>${esc(err)}</b></div>`:'')+S[scr]();
  else if(play)[a,m,b]=R[g.id](g.v,g);else m=S[V.ph]();
  put('a',a);
  if(put('m',m)){if(clean){clean();clean=null}
    const cv=$('cv');if(cv){ink(cv,K);if(cv.classList.contains('dr')){clean=pencil(cv);tools()}}
    const mi=$('mini');if(mi)clean=mini(mi,g.v.type,g.v.seed,v=>room.act({v}));
    document.querySelectorAll('[data-gal]').forEach(x=>ink(x,GAL[x.dataset.gal].k));
    const t=$('t');if(t&&play)t.focus({preventScroll:true})}
  put('b',b);put('f',foot());
  const gf=$('gf');if(gf)gf.hidden=!!g.v.iHit}
function tools(){document.querySelectorAll('[data-col]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.col===pen.c));document.querySelectorAll('[data-wid]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.wid===pen.w))}
let pk='';
function onView(v){V=v;const g=v.g;if(v.ph==='game'){endAt=Date.now()+g.left;const k=g.id+g.r+g.ph;
    if(k!==pk){pk=k;merge=null;scrollTo(0,0);snd(g.ph==='show'?520:g.ph==='go'?990:740,.1);
      if(g.id==='draw'){if(g.ph==='pick'){K=[];if(g.r===1)GAL={}}if(g.ph==='show')GAL[g.r]={k:K.filter(Boolean).map(s=>({...s,p:[...s.p]})),w:g.v.w,x:g.v.dr}}}}
  else if(pk!==v.ph){pk=v.ph;scrollTo(0,0)}
  draw()}
const cbs=()=>({name:LS.get('nadra-name')||'لاعب',onView,onStroke,onNet:n=>{net=n;draw()},onEnd:m=>{V=null;scr='wait';err=m;net='';sessionStorage.removeItem('sahra-in');draw()}});
function saveName(){LS.set('nadra-name',GT.clean($('nm')?.value,14))}
function host(H){wake();history.replaceState(null,'',location.pathname+location.search.replace(/([?&])r=\d+&?/,'$1'));room=NET.host({...cbs(),H})}
function enter(r){wake();scr='wait';err='';room=NET.join({...cbs(),room:r})}
setInterval(()=>{const t=$('ti');if(t&&V&&V.g){const l=Math.max(0,endAt-Date.now());t.style.width=Math.min(100,l/(V.g.dur*10))+'%'}},100);

const act={
  create(){saveName();host({room:String(Math.floor(1e5+Math.random()*9e5)),ph:'lobby',nx:1,pl:{},g:null,titles:{},long:0,pick:GAME||'draw'})},
  resume(){saveName();try{host(JSON.parse(LS.get('sahra-host')).H)}catch(e){act.create()}},
  enter(){saveName();sessionStorage.setItem('sahra-in',NET.room);enter(NET.room)},
  home(){location.href=location.pathname},
  copy(b){navigator.clipboard?.writeText(NET.url(V.room)).then(()=>b.textContent='انتسخ').catch(()=>{})},
  play(b){room.ctl('play',b.dataset.i)},next(){room.ctl('next')},skip(){room.ctl('skip')},stop(){room.ctl('stop')},lobby(){room.ctl('lobby')},pick(b){room.ctl('pick',b.dataset.i);scrollTo(0,0)},
  long(b){room.ctl('long',+b.dataset.i)},kick(b){room.ctl('kick',+b.dataset.i)},
  qr(){$('sheet').innerHTML=`<div class="sheet">${qr()}<div class="big" style="font-size:52px">${esc(V.room)}</div><button data-l="unqr" style="background:#fff;color:#17120f">رجوع للعبة</button></div>`},unqr(){$('sheet').innerHTML=''},
  undo(){if(K.length){onStroke({o:'u'});room.stroke({o:'u'})}},clear(){onStroke({o:'c'});room.stroke({o:'c'})},
  merge(b){const i=+b.dataset.i;if(merge===null)merge=i;else{const m=merge;merge=null;if(m!==i)return room.act({m:[m,i]})}draw()}
};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.l)act[b.dataset.l](b);else if(b.dataset.a)room.act(JSON.parse(b.dataset.a));
  else if(b.dataset.col){pen.c=+b.dataset.col;tools()}else if(b.dataset.wid){pen.w=+b.dataset.wid;tools()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f;
  if(f==='t'){const i=$('t'),v=i.value.trim();if(v){room.act({t:v});if(V.g.id==='draw')i.value=''}}
  if(f==='code'){const c=GT.nz($('cd').value).replace(/\D/g,'');if(c.length!==6){err='الكود 6 أرقام';saveName();draw();return}saveName();history.replaceState(null,'','?r='+c);enter(c)}});
document.addEventListener('visibilitychange',()=>{if(room&&document.visibilityState==='visible')wake()});
draw();
if(NET.room&&sessionStorage.getItem('sahra-in')===NET.room)enter(NET.room);
}
