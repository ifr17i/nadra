// أدوات مشتركة لألعاب الجوال الواحد: الأسماء، المؤقت، الأسئلة اللي ما تتكرر، وحفظ اللعبة لو انقفلت الصفحة
window.Kit=(()=>{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mem={};
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??mem[k]??d}catch(e){return mem[k]??d}};
const set=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const del=k=>{delete mem[k];try{localStorage.removeItem(k)}catch(e){}};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// يسحب n عناصر ما طلعت قبل. إذا خلصت القائمة يبدأ من جديد، والأقدم يرجع أول
function take(key,list,n=1){
  const k='jawal-used-'+key;let used=get(k,[]);if(!Array.isArray(used))used=[];
  let out=shuffle(list.filter(x=>!used.includes(x))).slice(0,n);
  if(out.length<n){const old=used.filter(x=>list.includes(x)&&!out.includes(x)),need=n-out.length;
    const more=shuffle(old.slice(0,Math.max(need,Math.floor(old.length/2)))).slice(0,need);used=used.filter(x=>!more.includes(x));out=shuffle([...out,...more])}
  set(k,[...used,...out]);return out}
// كل أصوات لفّة تمر من mg، وزر الكتم يصفّره، فما يفلت منه صوت
let ac=null,mg=null,mute=!!get('jawal-mute',0),fxT=0;
const ctx=()=>{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=mute?0:1;mg.connect(ac.destination)}if(ac.state!=='running')ac.resume().catch(()=>{});return ac};
['pointerdown','touchend','keydown'].forEach(k=>document.addEventListener(k,()=>{try{ctx()}catch(e){}},{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(ac&&!document.hidden&&ac.state!=='running')ac.resume().catch(()=>{})});
const note=(f,t,d,v,w)=>{if(mute)return;try{const c=ctx(),o=c.createOscillator(),g=c.createGain(),T=c.currentTime+t;o.type=w||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(v,T+.005);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(mg);o.start(T);o.stop(T+d+.02)}catch(e){}};
const vary=()=>.985+Math.random()*.03;
const beep=(f,d=.12,v=.13)=>note(f*vary(),0,Math.max(d,.05)+.05,v);
// صح يطلع لفوق، وغلط ينزل لتحت، ودورك ثلاث نقرات، والفوز نغمة كاملة
const FX={ok:[[659,0,.13],[988,.09,.26]],no:[[311,0,.15,.12,'triangle'],[220,.12,.28,.12,'triangle']],turn:[[784,0,.11,.09],[784,.15,.11,.09],[1047,.3,.24,.09]],tick:[[880,0,.07,.09,'triangle']],time:[[330,0,.22,.14,'triangle'],[247,.24,.45,.14,'triangle']],win:[[523,0,.14],[659,.12,.14],[784,.24,.14],[1047,.36,.5],[784,.36,.5,.05]]};
// دورك والفوز ينتظرون صوت الصح أو الغلط اللي قبلهم عشان ما يتداخلون
const fx=k=>{const n=Date.now(),late=k==='turn'||k==='win'?Math.max(0,fxT-n)/1000:0,v=k==='win'?1:vary();if(k!=='tick')fxT=n+late*1000+450;FX[k].forEach(([f,t,d,g=.12,w])=>note(f*v,t+late,d,g,w))};
// اللي يبي يشغل صوته الخاص (مثل انفجار القنبلة) يوصله هنا
const out=()=>{const c=ctx();return{ac:c,mg}};
const buzz=()=>{fx('time');try{navigator.vibrate?.([200,80,200])}catch(e){}};
let lock=null;const awake=()=>{if(lock||!navigator.wakeLock||document.hidden)return;lock=1;navigator.wakeLock.request('screen').then(l=>{lock=l;l.addEventListener('release',()=>lock=null)}).catch(()=>lock=null)};

const COL=['var(--t0)','var(--t1)','var(--t2)','var(--t3)'],TN=['الأحمر','الأزرق','الذهبي','البنفسجي'];
let C,S,tmr,lastV,chg=0,HO=false,saved=null,la='',lt=0;
// للألعاب القديمة: الضغطة اللي تجي مع تغيّر الشاشة ما تنحسب، عشان الضغطتين السريعة
const gate=()=>{let k,t=0;return{at(v,ms=350){if(v!==k){if(k!==undefined)t=Date.now()+ms;k=v}},hit:()=>Date.now()<t}};
document.addEventListener('toggle',e=>{if(e.target.id==='hb')HO=e.target.open},true);
const col=i=>C.teams?COL[i%4]:'var(--c)';
const fresh=(i)=>({n:C.teams?'الفريق '+TN[i]:'لاعب '+(i+1),s:0});
const pkey=()=>C.teams?'jawal-teams':'jawal-players';
const clean=()=>{const seen={};S.pl.forEach((p,i)=>{p.n=p.n.trim()||fresh(i).n;const b=p.n;let k=2;while(seen[p.n])p.n=b.slice(0,15)+' '+k++;seen[p.n]=1});set(pkey(),S.pl.map(p=>p.n))};
const base=()=>{const names=get(pkey(),null),mn=C.min||2,mx=C.max||4;let pl=Array.isArray(names)?names.slice(0,mx).map(x=>({n:String(x).slice(0,18),s:0})):[];
  while(pl.length<(C.start||mn))pl.push(fresh(pl.length));return {v:'setup',pl,cfg:{...C.cfg,...get('jawal-cfg-'+C.id,{})},round:0,...C.def?.()}};

const seg=(k,t,vals,f=v=>v)=>`<h3>${t}</h3><div class="seg">${vals.map(v=>`<button data-act="cfg" data-k="${k}" data-val="${esc(JSON.stringify(v))}" aria-pressed="${S.cfg[k]===v}">${esc(f(v))}</button>`).join('')}</div>`;
const fix=(pl,i,mx,mk)=>{const a=String(pl[i].n).split(/[،,\n]+/).map(x=>x.trim().slice(0,18)).filter(Boolean);if(a.length<2){pl[i].n=String(pl[i].n).slice(0,18);return false}
  // أسماء مكتوبة ورا بعض بفاصلة: كل اسم ياخذ خانته، ونستبدل الخانات اللي ما تغير اسمها
  pl[i].n=a.shift();for(let j=i+1;j<pl.length&&a.length;j++)if(/^لاعب \d+$/.test(pl[j].n)||!pl[j].n.trim())pl[j].n=a.shift();while(a.length&&pl.length<mx)pl.push({...mk(pl.length),n:a.shift()});return true};
const mix=(b)=>`<button data-act="mixp">اخلط الترتيب</button>`;
// توزيع الربع على الفرق عشوائي، ويطلع اسم اللي عليه الدور
const real=()=>(get('jawal-members',null)||(get('jawal-players',null)||[]).filter(x=>!/^لاعب \d+$/.test(x))||[]);
const teamBox=(st,tn)=>`<details class="inst2"${st.tm?' open':''}><summary>وزّع الربع على الفرق (اختياري)</summary><textarea id="tmn" rows="2" aria-label="أسماء الربع" placeholder="فهد، سعد، خالد، نواف">${esc(real().join('، '))}</textarea><div class="acts"><button data-act="deal">${st.tm?'وزّع من جديد':'وزّع عشوائي'}</button>${st.tm?'<button data-act="undeal" class="quiet">بدون أسماء</button>':''}</div>${st.tm?`<div class="score">${st.tm.map((m,i)=>`<span><b style="color:${COL[i]}">${esc(tn[i])}</b><i>${m.map(esc).join('، ')}</i></span>`).join('')}</div>`:'<p class="meta" style="margin-top:10px">اكتب الأسماء وبينها فاصلة، ونقسمكم، وكل دور نقول لكم مين عليه.</p>'}</details>`;
const deal=(st,n)=>{const a=[...new Set((($('tmn')||{}).value||'').split(/[،,\n]+/).map(x=>x.trim().slice(0,18)).filter(Boolean))];if(a.length<n)return false;set('jawal-members',a);st.tm=Array.from({length:n},()=>[]);shuffle(a).forEach((x,i)=>st.tm[i%n].push(x))};
const member=(st,t,k)=>st.tm&&st.tm[t]&&st.tm[t].length?st.tm[t][k%st.tm[t].length]:'';
const names=t=>`<h3>${t}</h3>${S.pl.map((p,i)=>`<div class="row">${C.teams?`<span class="sw" style="background:${col(i)}"></span>`:''}<input data-name="${i}" value="${esc(p.n)}" maxlength="${C.teams?18:300}" autocomplete="off" aria-label="الاسم ${i+1}">${S.pl.length>(C.min||2)?`<button class="x" data-act="rm" data-i="${i}" aria-label="حذف ${esc(p.n)}">×</button>`:''}</div>`).join('')}${S.pl.length<(C.max||4)?`<button data-act="add">+ إضافة ${C.teams?'فريق':'لاعب'}</button>`:''}${C.teams?teamBox(S,S.pl.map(p=>p.n)):`<div class="acts">${mix()}</div><p class="meta" style="margin-top:8px">تقدر تكتب كل الأسماء بخانة وحدة وبينها فاصلة.</p>`}`;
const host=b=>`<details class="host" id="hb"${HO?' open':''}><summary>تحكم الهوست</summary><div class="acts">${b||''}</div>
  <div class="adj">${S.pl.map((p,i)=>`<div><span>${esc(p.n)}</span><button data-act="adj" data-i="${i}" data-d="-1" aria-label="نقص نقاط ${esc(p.n)}">−</button><b>${p.s}</b><button data-act="adj" data-i="${i}" data-d="1" aria-label="زود نقاط ${esc(p.n)}">+</button></div>`).join('')}</div>
  <div class="acts"><button class="bad" data-act="finish" data-sure>إنهاء اللعبة وإعلان الفايز</button></div></details>`;
const pauseBtn=()=>`<button data-act="pause">${S.end?'وقّف الوقت':'كمّل الوقت'}</button>`;
const board=()=>`<div class="score">${S.pl.map((p,i)=>({...p,i})).sort((a,b)=>b.s-a.s).map(p=>`<span>${esc(p.n)}<b dir="ltr">${p.s}</b></span>`).join('')}</div>`;
const endView=()=>{const m=Math.max(...S.pl.map(p=>p.s)),any=S.pl.some(p=>p.s!==S.pl[0].s),w=S.pl.map((p,i)=>({...p,i})).filter(p=>p.s===m);
  return `<div class="res"><div class="meta">${any?(w.length>1?'تعادل':C.teams?'الفريق الفايز':'الفايز'):'خلصت اللعبة، تعادل'}</div>${any?`<div class="w" style="color:${w.length>1?'var(--c)':col(w[0].i)}">${w.map(p=>esc(p.n)).join(' و ')}</div>`:''}</div>${board()}<button class="pri big" data-act="begin">لعبة جديدة بنفس الأسماء</button><div class="acts"><button data-act="setup">تغيير الأسماء أو الإعدادات</button></div>`};
const resumeView=()=>`<h2>فيه لعبة ما خلصت</h2><p>${saved.pl?saved.pl.map(p=>esc(p.n)+' '+p.s).join('، '):'تقدرون تكملون من نفس المكان.'}</p><button class="pri big" data-act="resume">كمّل اللعبة</button><div class="acts"><button data-act="fresh">لعبة جديدة</button></div>`;

const timer=s=>{S.dur=s*1000;S.left=S.dur;S.end=s?Date.now()+S.dur:0};
const stop=()=>{S.end=0;S.left=0};
const clock=()=>S.left||S.end?`<div class="clock"><i id="tb"></i><b id="tm"></b></div>`:'';
const keep=()=>{if(saved)return;S.v==='setup'||S.v==='end'?del('jawal-game-'+C.id):set('jawal-game-'+C.id,{t:Date.now(),S})};
const hist=[];
const snap=()=>{hist.push(JSON.stringify({S,l:S.end?S.end-Date.now():0}));if(hist.length>25)hist.shift()};
const core={
  add(){if(S.pl.length<(C.max||4)){S.pl.push(fresh(S.pl.length));S.tm=null}},
  mixp(){S.pl=shuffle(S.pl)},deal(){return deal(S,S.pl.length)},undeal(){S.tm=null},
  undo(){if(!hist.length)return false;const h=JSON.parse(hist.pop());S=h.S;if(S.end)S.end=Date.now()+Math.max(1000,h.l);C.set(S);lastV=null},
  rm(e){S.tm=null;if(S.pl.length>(C.min||2))S.pl.splice(+e.dataset.i,1)},
  cfg(e){S.cfg[e.dataset.k]=JSON.parse(e.dataset.val);set('jawal-cfg-'+C.id,S.cfg)},
  adj(e){S.pl[+e.dataset.i].s+=e.dataset.d*(C.step||1)},
  begin(){clean();hist.length=0;S.pl.forEach(p=>p.s=0);S.round=0;stop();C.begin(S)},
  finish(){stop();S.v='end'},setup(){stop();S.v='setup'},
  pause(){if(S.end){S.left=Math.max(500,S.end-Date.now());S.end=0}else if(S.left)S.end=Date.now()+S.left},
  resume(){S=saved;saved=null;if(S.end)S.end=Date.now()+Math.max(1000,S.left);C.set(S)},
  fresh(){saved=null;S.v='setup'}
};
function draw(){
  clearInterval(tmr);const v=saved?'resume':S.v;
  $('app').innerHTML=(saved?resumeView():v==='end'&&!C.V.end?endView():C.V[v](S))+(!saved&&v!=='setup'&&hist.length?'<div class="undo"><button class="quiet" data-act="undo">تراجع عن آخر ضغطة</button></div>':'');
  {const h=$('app').querySelector('h2'),t=document.querySelector('.head h1');if(h&&t&&h.textContent.trim()===t.textContent.trim())h.hidden=true} // الاسم موجود فوق
  $('sc').innerHTML=saved||v==='setup'||v==='end'||!C.teams?'':S.pl.map((p,i)=>`<span class="chip${C.on?.(S)===i?' on':''}" style="background:${col(i)}">${esc(p.n)} <b dir="ltr">${p.s}</b></span>`).join('');
  if(v!==lastV){if(lastV!==undefined&&!saved)v==='end'?fx('win'):['ready','pick'].includes(v)&&fx('turn');if(lastV!==undefined){chg=Date.now();scrollTo(0,0)}lastV=v}
  keep();if(saved||!$('tm'))return;let was=null;
  const tick=()=>{const l=S.end?Math.max(0,S.end-Date.now()):S.left,s=Math.ceil(l/1000);$('tm').textContent=s;$('tb').style.width=100*l/S.dur+'%';$('tm').parentNode.classList.toggle('hot',l<=5000&&S.dur>6000);
    if(S.end&&s!==was){was=s;S.left=l;keep();if(l<=5000&&l>0)fx('tick')}
    if(S.end&&l<=0){clearInterval(tmr);stop();buzz();C.timeup(S);draw();chg=Date.now()+450}};
  tick();if(S.end)tmr=setInterval(tick,100)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||!C)return;awake();
  const a=b.dataset.act;if(S.v!=='setup'&&Date.now()-chg<280)return; // ضغطتين بسرعة ما تضغط زر الشاشة الجديدة
  const f=(C.acts||{})[a]||core[a];if(!f)return;if(C.dbl&&C.dbl.includes(a)&&a===la&&Date.now()-lt<350)return;la=a;lt=Date.now();const rec=!saved&&!C.noUndo&&!['setup','end'].includes(S.v)&&!['undo','pause','setup'].includes(a);if(rec)snap();if(f(b,S)===false){if(rec)hist.pop();return}draw()});
document.addEventListener('input',e=>{const i=e.target.dataset.name;if(i!=null&&S)S.pl[+i].n=e.target.value});
document.addEventListener('change',e=>{const i=e.target.dataset.name;if(i!=null&&S&&C&&!C.teams&&fix(S.pl,+i,C.max||4,fresh))setTimeout(draw,150)});
// زر الصوت فوق بكل لعبة
{const h=document.querySelector('.head'),b=document.createElement('button');b.className='snd';const t=()=>{b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>'+(mute?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>')+'</svg>';b.setAttribute('aria-label','الصوت');b.setAttribute('aria-pressed',!mute)};t();b.onclick=()=>{mute=!mute;set('jawal-mute',mute?1:0);if(mg)mg.gain.value=mute?0:1;t();fx('ok')};h?.appendChild(b)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S&&S.v!=='setup')awake()});
function run(c){C=c;S=base();C.set(S);const g=get('jawal-game-'+C.id,null);
  if(g&&g.S&&g.S.pl&&(C.V[g.S.v])&&Date.now()-g.t<12*3600e3)saved=g.S;draw()}

// للألعاب القديمة: يحفظ حالتها ويعرض "كمّل اللعبة"
function resume(id,state,boot){const k='jawal-game-'+id,g=get(k,null);let live=false;
  const start=d=>{live=true;boot(d)};
  setInterval(()=>{if(!live)return;const s=state();['home','setup','end'].includes(s.v)?del(k):set(k,{t:Date.now(),S:s})},700);
  if(!g||!g.S||Date.now()-g.t>12*3600e3)return start();
  $('app').innerHTML='<h2>فيه لعبة ما خلصت</h2><p>تقدرون تكملون من نفس المكان.</p><button class="pri big" id="rs1">كمّل اللعبة</button><div class="acts"><button id="rs0">لعبة جديدة</button></div>';
  $('rs1').onclick=()=>start(g.S);$('rs0').onclick=()=>{del(k);start()}}
return {gate,fix,mix,teamBox,deal,member,muted:()=>mute,$,esc,rnd,shuffle,take,beep,fx,out,buzz,seg,names,host,pauseBtn,board,timer,stop,clock,run,resume,draw:()=>draw(),col,get,set,ROUNDS:[3,5,8,10,15]}
})();
