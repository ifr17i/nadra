// يضيف أسئلة جديدة أو يصحح سؤال موجود بلمّة، ويجهز النسخة للنشر. التشغيل: node lamma-syakrb/tools/add.mjs <ملف.json>
// {"add":[{"k":"quiz","c":"g","q":[...],"src":["رابط","رابط"]}],"fix":[{"k":"tf","i":12,"q":[...],"src":[...]}],"seen":{"quiz":40}}
// k اللعبة، c حرف الكاتيقوري، i رقم السؤال، seen لين وين وصلت مراجعة الأسئلة القديمة.
// node add.mjs --show quiz 20 40 يطبع الأسئلة، و--state يطبع العدد والكاتيقوريات ووين وصلت المراجعة
import fs from'fs';import path from'path';import{fileURLToPath}from'url';import{execFileSync}from'child_process';import vm from'vm';
const T=path.dirname(fileURLToPath(import.meta.url)),L=path.join(T,'..'),R=path.join(L,'..'),F={db:path.join(T,'daily.json'),js:path.join(L,'daily.js'),tw:path.join(L,'twins.js'),app:path.join(L,'app.js'),html:path.join(L,'index.html'),v:path.join(R,'v.txt')};
const FACT=['quiz','tf','near','order','clue','kdb'],FUN=['emoji','sus','know','wave','fake','who','mind','mine','quip','tel','draw','hint','five','mathal','four'],CATS=['quiz','tf','near','order','clue','kdb','emoji','fake','draw'];
const die=m=>{console.error('مرفوض: '+m);process.exit(1)};
const w={document:{addEventListener(){}},localStorage:{getItem(){},setItem(){}},console};w.window=w;vm.createContext(w);
const app=fs.readFileSync(F.app,'utf8'),PACK=app.match(/const PACK='([^']+)'/)[1].split(' ');
for(const f of['../ui/match.js','games.js',...PACK])vm.runInContext(fs.readFileSync(path.join(L,f.split('?')[0]),'utf8'),w,{filename:f});
const D=w.D,db=fs.existsSync(F.db)?JSON.parse(fs.readFileSync(F.db,'utf8')):{ops:[],seen:{}},[,,a,k0,x,y]=process.argv;
if(a==='--state'){for(const k of[...FACT,...FUN]){const c={};if(CATS.includes(k))D[k].forEach((_,i)=>{const n=w.CATS9.of(k,i)||'بدون';c[n]=(c[n]||0)+1});console.log(k,D[k].length,FACT.includes(k)?'راجعنا لين '+(db.seen[k]||0):'',Object.keys(c).length?JSON.stringify(c):'')}console.log('حروف الكاتيقوريات',JSON.stringify(w.CATS9.names));process.exit()}
if(a==='--show'){if(!Object.hasOwn(D,k0))die('ما فيه لعبة '+k0);D[k0].slice(+x,+y).forEach((q,i)=>console.log(+x+i,w.CATS9.off(k0,+x+i)?'(موقف)':'',JSON.stringify(q)));process.exit()}
const inp=JSON.parse(fs.readFileSync(a,'utf8')),add=inp.add||[],fix=inp.fix||[],seen=inp.seen||{};
if(add.length>40||fix.length>40)die('كثير على مرة وحدة، الحد 40');if(!add.length&&!fix.length&&!Object.keys(seen).length)die('الملف فاضي');
const nz=s=>JSON.stringify(s).replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064Aa-z0-9]+/gi,' ').split(' ').filter(t=>t.length>1&&!['وش','كم','من','في','على','اللي','هو','اسم','اي','اذكر'].includes(t)).map(t=>t.replace(/^(وال|بال|ال|لل)/,''));
const key=(k,q)=>new Set(nz(k==='tf'?q[0]:k==='clue'?q[0][0]:k==='emoji'?q[1].split('|')[0]:FACT.includes(k)?[q[0],k==='order'?q[1]:q[1]]:q)),near=(k,q,no)=>{const s=key(k,q);return D[k].map((o,i)=>{if(i===no)return[0,i];const t=key(k,o);let n=0;s.forEach(z=>t.has(z)&&n++);return[n/(s.size+t.size-n||1),i]}).sort((p,r)=>r[0]-p[0])};
const sources=(o,n)=>{if(!FACT.includes(o.k))return;const h=new Set((o.src||[]).map(u=>{try{const p=new URL(u);return p.protocol==='https:'?p.hostname.split('.').slice(-2).join('.'):''}catch(e){return''}}).filter(Boolean));if(h.size<2)die(n+': لازم مصدرين من موقعين مختلفين')};
const text=JSON.stringify([add,fix].map(l=>l.map(o=>o.q)));if(/<|>|https?:|javascript/i.test(text))die('فيه رموز أو روابط داخل السؤال');
for(const[t,l]of[['add',add],['fix',fix]])for(const o of l){const n=`${t} ${o.k} ${JSON.stringify(o.q)}`;if(![...FACT,...FUN].includes(o.k))die(n+': لعبة مو مسموحة');sources(o,n);if(JSON.stringify(o.q).length>700)die(n+': طويل');
  if(t==='fix'&&!(Number.isInteger(o.i)&&o.i>=0&&o.i<D[o.k].length))die(n+': رقم غلط');if((t==='add'||o.c)&&CATS.includes(o.k)&&!Object.hasOwn(w.CATS9.names,o.c))die(n+': كاتيقوري غلط');
  const m=near(o.k,o.q,t==='fix'?o.i:-1).slice(0,2);if(m[0][0]>=.6)die(`${n}: يشبه ${m[0][1]} ${JSON.stringify(D[o.k][m[0][1]])}`);if(m[0][0]>=.3)console.log('تأكد إنه مو نفس السؤال:',JSON.stringify(o.q).slice(0,90),'↔',m.filter(z=>z[0]>=.3).map(z=>JSON.stringify(D[o.k][z[1]]).slice(0,90)).join(' ، '));
  if(t==='add')D[o.k].push(o.q);else D[o.k][o.i]=o.q;db.ops.push({k:o.k,...(t==='fix'?{i:o.i}:{}),...(o.c?{c:o.c}:{}),q:o.q,...(o.src?{src:o.src}:{}),d:new Date().toISOString().slice(0,10)})}
for(const k in seen)if(!FACT.includes(k)||!Number.isInteger(seen[k])||seen[k]<0||seen[k]>D[k].length)die('seen غلط: '+k);Object.assign(db.seen,seen);
const old=Object.fromEntries(Object.entries(F).map(([k,f])=>[k,fs.existsSync(f)?fs.readFileSync(f,'utf8'):null]));
fs.writeFileSync(F.db,'{"seen":'+JSON.stringify(db.seen)+',"ops":[\n'+db.ops.map(o=>JSON.stringify(o)).join(',\n')+'\n]}\n');
if(add.length||fix.length){
  fs.writeFileSync(F.js,'// ملف ناتج من tools/add.mjs، لا تعدله بيدك. المصدر tools/daily.json\n{const D=window.D,C=window.CAT9=window.CAT9||{},p=(k,c,q,i=D[k].length)=>{if(c)(C[k]=C[k]||{})[i]=c;D[k][i]=q};\n'+db.ops.map(o=>`p('${o.k}','${o.c||''}',${JSON.stringify(o.q)}${o.i===undefined?'':','+o.i});`).join('\n')+'\n}\n');
  const up=(s,re)=>{if(!re.test(s))die('ما لقينا '+re);return s.replace(re,(m,n,v)=>n+(+v+1))};
  fs.writeFileSync(F.app,up(up(app,/( daily\.js\?v=)(\d+)/),/( twins\.js\?v=)(\d+)/));fs.writeFileSync(F.html,up(old.html,/(app\.js\?v=)(\d+)/));fs.writeFileSync(F.v,new Date().toISOString().replace(/\D/g,'').slice(0,14)+'\n')}
try{if(add.length||fix.length)execFileSync('node',[path.join(T,'twins.mjs')],{stdio:'pipe'});execFileSync('node',[path.join(T,'check.mjs')],{stdio:'pipe'})}catch(e){for(const k in F)old[k]===null?fs.rmSync(F[k],{force:true}):fs.writeFileSync(F[k],old[k]);die('الفحص ما نجح ورجعنا كل شي مثل ما كان\n'+String(e.stdout).split('\n').slice(-25).join('\n'))}
console.log(`انضاف ${add.length} وتصحح ${fix.length}، والفحص سليم`);
