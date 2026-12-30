// فحص أسئلة لمّة: الشكل، والتكرار، والكاتيقوريات، وإن ما فيه سؤال ينعاد. التشغيل: node lamma-syakrb/tools/check.mjs
import fs from'fs';import vm from'vm';import path from'path';import{fileURLToPath}from'url';import{webcrypto}from'crypto';
const dir=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),bad=[],warn=[];
const PACK=fs.readFileSync(path.join(dir,'app.js'),'utf8').match(/const PACK='([^']+)'/)[1].split(' ');
// جوال وهمي بذاكرته لحاله. air: الغرف المفتوحة، والرسائل توصل مباشرة
const air={};
class Peer{constructor(id){this.h={};this.open=true;if(typeof id==='string'){this.id=id;air[id]=this}}on(e,f){this.h[e]=f}once(e,f){f()}destroy(){this.destroyed=true;if(air[this.id]===this)delete air[this.id]}reconnect(){}
  connect(id){const mk=()=>({open:true,h:{},on(e,f){this.h[e]=f;if(e==='error'&&this.h.open)this.h.open()},send(m){this.to.h.data&&this.to.h.data(JSON.parse(JSON.stringify(m)))},close(){}}),a=mk(),b=mk();a.to=b;b.to=a;air[id].h.connection(b);this.last=a;return a}}
function phone(ls={}){const store={getItem:k=>ls[k]??null,setItem(k,v){ls[k]=String(v)},removeItem(k){delete ls[k]}};const w={console,Set,Peer,ls,setTimeout(){},clearTimeout(){},setInterval(){},addEventListener(){},location:{search:'',hostname:'x'},URLSearchParams,crypto:webcrypto,document:{addEventListener(){}},
  localStorage:new Proxy(store,{ownKeys:()=>Object.keys(ls),getOwnPropertyDescriptor:()=>({enumerable:true,configurable:true})})};w.window=w;vm.createContext(w);const run=f=>vm.runInContext(fs.readFileSync(path.join(dir,f.split('?')[0]),'utf8'),w,{filename:f});
  ['../ui/match.js','ink.js','face.js','games.js',...PACK,'words5.js','net.js'].forEach(run);w.GT.warm();return w}
const w=phone();
const D=w.D,C=w.CATS9,str=x=>typeof x==='string'&&x.trim()===x&&x.length>0,uniq=a=>new Set(a).size===a.length;
const F={quiz:q=>q.length===3&&q[2].length===3&&uniq([q[1],...q[2]])&&[q[0],q[1],...q[2]].every(str),tf:q=>str(q[0])&&(q[1]===0||q[1]===1),near:q=>str(q[0])&&Number.isFinite(q[1]),order:q=>str(q[0])&&q[1].length===4&&uniq(q[1])&&q[1].every(str),
clue:q=>q[0].every(str)&&q[1].length===5&&q[1].every(str),kdb:q=>q[2].length===5&&uniq([q[1],...q[2]])&&[q[0],q[1],...q[2]].every(str),emoji:q=>q.length===3&&q.every(str),sus:q=>q.length===2&&q[0]!==q[1]&&q.every(str),know:q=>q.length===2&&q[0]!==q[1]&&q.every(str),wave:q=>q.length===2&&q.every(str),
fake:q=>q.length===2&&q.every(str),mathal:q=>str(q[0])&&q[1].length>0&&q[1].every(str),four:b=>b.length===4&&b.every(g=>str(g[0])&&g[1].length===4)&&uniq(b.flatMap(g=>g[1])),five:x=>x.length===5};
for(const k of['who','mind','tel','quip','mine','draw','hint'])F[k]=str;
const nz=s=>String(s).replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064Aa-z0-9 ]/gi,' ').replace(/\s+/g,' ').trim();
const T={quiz:q=>q[0],tf:q=>q[0],near:q=>q[0],order:q=>q[0]+q[1].join(' '),clue:q=>q[0][0],kdb:q=>q[0],emoji:q=>q[1].split('|')[0],sus:q=>[...q].sort().join(' '),know:q=>[...q].sort().join(' '),wave:q=>q.join(' '),fake:q=>q[1],mathal:q=>q[0]+q[1][0],nadra:q=>q.q,race:q=>q.t,four:b=>b.map(g=>g[1].join(' ')).sort().join()};
for(const k in{...F,nadra:1,race:1}){const seen=new Map();D[k].forEach((q,i)=>{let ok=false;try{ok=!F[k]||F[k](q)}catch(e){}if(!ok)bad.push(`${k} ${i} شكله غلط: ${JSON.stringify(q)}`);if(C.off(k,i))return;const t=nz((T[k]||String)(q));if(seen.has(t))bad.push(`${k} ${i} مكرر مع ${seen.get(t)}: ${t}`);else seen.set(t,i)});console.log(k.padEnd(7),String(seen.size).padStart(4))}
for(const g of Object.keys({quiz:1,tf:1,near:1,order:1,clue:1,lie:1,emoji:1,fake:1,draw:1,nadra:1,last:1,race:1,bid:1})){const c=C.cats(g);if(c.length<2)bad.push('كاتيقوريات ناقصة: '+g);console.log(g,c.join('، '))}
// كلمات خمس حروف لازم تكون بالقاموس، وإلا اللي يعرفها ما تنقبل منه
const DIC=Object.values(w).find(x=>x instanceof w.Set&&x.size>1000||Array.isArray(x)&&x.length>1000&&typeof x[0]==='string'&&x[0].length===5);
if(!DIC)bad.push('ما لقينا قاموس خمس حروف');else{const S=new Set(DIC);D.five.forEach((x,i)=>{if(!S.has(x))warn.push(x)})}
if(warn.length)bad.push('مو بالقاموس: '+warn.join('،'));
// نلعب: ثلاث جوالات، والغرفة تنتقل من جوال لجوال. ممنوع سؤال ينعاد، ولا يوصل رقمه للجوالات قبل ما تنكشف الجولة
const three=[phone(),phone(),phone()];let rooms=0,asked=0;
function night(h,k,n,cat,others=three.filter(x=>x!==h)){const room=String(100000+rooms++);let V=null,early=0;const H={room,ph:'lobby',pick:'',pl:{},nx:1,titles:{},g:null,want:{}};
  const cb={onStroke(){},onStrokes(){},onNet(){},onEnd(){},onPend(){},name:'أ',face:null};
  const R=h.NET.host({...cb,H,onView:v=>V=v});
  const js=others.map((x,i)=>{let st=null;const add=x.SEEN.add;x.SEEN.add=l=>{if(H.g&&H.ph==='game'&&H.g.ph!=='show')early++;add(l)};const j=x.NET.join({...cb,room,name:'ب'+i,onView:v=>st=v});const c=air['sahra-'+room];return{x,add,st:()=>st}});
  const got=[],id={lie:'kdb',bid:'race'}[k]||k;let before=JSON.parse(h.ls['sahra-used-'+id]||'[]');
  R.ctl('pick',k);if(cat)cat.forEach(c=>R.ctl('cat',c));R.ctl('n',n);R.ctl('play',k);
  for(let i=0;i<n&&V.ph==='game';i++){const u=JSON.parse(h.ls['sahra-used-'+id]||'[]');got.push(...u.filter(x=>!before.includes(x)).slice(0,1));before=u;/* الأول هو السؤال، واللي بعده توائمه بنفس اللعبة */R.ctl('reveal');R.ctl('next')}
  js.forEach(j=>j.x.SEEN.add=j.add);if(early)bad.push(k+': رقم السؤال وصل قبل الكشف');if(js.some(j=>!j.st()))bad.push(k+': لاعب ما دخل');asked+=got.length;air['sahra-'+room]&&air['sahra-'+room].destroy();return got}
for(const k of['quiz','tf','near','order','clue','lie','emoji','fake','sus','who','mind','know','wave','mine','quip','five','four','mathal','nadra']){const id=k==='lie'?'kdb':k,all=[];for(let r=0;r<6;r++){const x=night(three[r%3],k,15);if(x.length!==15)bad.push(`${k}: انسأل ${x.length} من 15`);all.push(...x)}if(!uniq(all))bad.push(k+': سؤال انعاد بين ست غرف على ثلاث جوالات');if(all.some(i=>C.off(id,i)))bad.push(k+': طلع سؤال موقف')}
for(const k of['quiz','clue','fake','near'])for(const c of C.cats(k)){const id=k,x=night(phone(),k,15,[c],[phone(),phone()]);if(x.some(i=>C.of(id,i)!==c)||x.length!==15||!uniq(x))bad.push(`${k} ${c}: طلع شي من برا الكاتيقوري`)}
// واحد لعب بغرفة ثانية، وبعدها دخل عند صاحب غرفة جديد: الجديد ما يعيد عليه اللي شافه
{const y=phone(),a=night(phone(),'quiz',15,null,[y]),b=night(phone(),'quiz',15,null,[y]);if(b.some(i=>a.includes(i)))bad.push('سؤال انعاد على لاعب انتقل لغرفة ثانية')}
// ولا سؤال ينعاد لين تخلص كلها، وبعدها اللعبة توقف. وإذا الليدر طلب الإعادة يرجع الأقدم أول
for(const k of['four','nadra','wave','bid']){const id=k==='bid'?'race':k,y=phone();let h=phone(),all=[],x;const N=k==='bid'?D.race.filter(r=>r.names.length>=7).length:D[id].filter((_,i)=>!C.off(id,i)).length;
  for(let r=0;r<60&&(x=night(r%2?h:y,k,15,null,[r%2?y:h])).length;r++)all.push(...x);const s=new Set(all);if(s.size!==all.length)bad.push(k+': سؤال انعاد قبل ما تخلص');if(s.size<N-2)bad.push(`${k}: وقفت وباقي ${N-s.size}`);
  if(night(h,k,15,null,[y]).length)bad.push(k+': كمّلت بعد ما خلصت الأسئلة')}
// شد الحبل: كل لاعب ما ينعاد عليه سؤال، ولو خلصت أسئلته تجيه حسابات بس
{const h=phone(),o=[phone(),phone(),phone()],T=[[],[],[],[]];for(let r=0;r<12;r++){const room=String(100000+rooms++),V=[];const cb={onStroke(){},onStrokes(){},onNet(){},onEnd(){},onPend(){},name:'أ',face:null},H={room,ph:'lobby',pick:'',pl:{},nx:1,titles:{},g:null,want:{}},R=h.NET.host({...cb,H,onView:v=>V[0]=v}),J=o.map((x,i)=>x.NET.join({...cb,room,name:'ب'+i,onView:v=>V[i+1]=v}));
  R.ctl('pick','tug');R.ctl('n',3);R.ctl('play','tug');for(let q=0;q<30&&V[0].ph==='game'&&V[0].g.ph==='go';q++)[R,...J].forEach((z,i)=>{const g=V[i].g;if(g&&g.v.q){if(!/^كم \d/.test(g.v.q))T[i].push(g.v.q+g.v.o.slice().sort().join());z.act({k:g.v.k,i:q%3})}});R.ctl('reveal');air['sahra-'+room]&&air['sahra-'+room].destroy()}
  T.forEach((l,i)=>{if(new Set(l).size!==l.length)bad.push('شد الحبل: سؤال انعاد على لاعب '+i);if(l.length<100)bad.push('شد الحبل: أسئلة قليلة '+l.length)})}
console.log(`لعبنا ${rooms} غرفة و${asked} سؤال`);
if(bad.length){console.log('\nفيه '+bad.length+' مشكلة:\n'+bad.slice(0,60).join('\n'));process.exit(1)}
console.log('\nكل شي سليم');process.exit(0);
