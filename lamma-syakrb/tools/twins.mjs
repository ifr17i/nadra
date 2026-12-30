// يدوّر على نفس المعلومة بأكثر من لعبة (سؤال في «أسرع جواب» ونفسه في «صح ولا خطأ») ويكتبها في twins.js،
// عشان إذا طلعت وحدة ما تطلع الثانية. التشغيل بعد أي إضافة أسئلة: node lamma-syakrb/tools/twins.mjs [--show]
import fs from'fs';import vm from'vm';import path from'path';import{fileURLToPath}from'url';
const L=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),w={document:{addEventListener(){}},localStorage:{getItem(){},setItem(){}},console};w.window=w;vm.createContext(w);
const PACK=fs.readFileSync(path.join(L,'app.js'),'utf8').match(/const PACK='([^']+)'/)[1].split(' ').filter(f=>!f.startsWith('twins'));
for(const f of['../ui/match.js','games.js',...PACK])vm.runInContext(fs.readFileSync(path.join(L,f.split('?')[0]),'utf8'),w,{filename:f});
const D=w.D;D.ras=w.RAS;
const STOP=new Set('وش كم من في على اللي هو هي اسم اي ايهم اذكر مين عن مع او ما مو كان كانت فيه فيها له لها عنده يوم كل اول اكبر اطول اصغر اكثر اقل تقريبا نزل نزلت سنه باي شي لون عدد معني كلمه الشركه شركه عاصمه دوله مدينه بين الي لين وهو وهي بعد قبل ثاني غير هذا هذي يعني'.split(' '));
const tok=s=>new Set(String(s).replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064Aa-z0-9]+/gi,' ').toLowerCase().split(' ').map(t=>t.replace(/^(وال|بال|لل|ال|فال|كال)/,'').replace(/^[بول](?=.{4})/,'')).filter(t=>t.length>1&&!STOP.has(t)));
const T={quiz:q=>q[0]+' '+q[1],tf:q=>q[0]+' '+(q[2]||''),near:q=>q[0]+' '+q[1],ras:q=>q[0]+' '+q[1],kdb:q=>q[0]+' '+q[1]};
const all=[];for(const k in T)D[k].forEach((q,i)=>{if(!w.CATS9.off(k,i)&&!/^كم \d/.test(q[0]))all.push({k,i,s:tok(T[k](q)),h:tok(q[0]),q})});
const df={};all.forEach(o=>o.s.forEach(t=>df[t]=(df[t]||0)+1));const W=t=>Math.log(all.length/df[t]),sum=s=>[...s].reduce((a,t)=>a+W(t),0),by={};all.forEach((o,n)=>{o.w=sum(o.s);o.s.forEach(t=>df[t]<60&&(by[t]=by[t]||[]).push(n))});
const pairs=[];all.forEach((a,n)=>{const c={};a.s.forEach(t=>(by[t]||[]).forEach(m=>{if(m>n)c[m]=(c[m]||0)+W(t)}));for(const m in c){const b=all[m],sh=[...a.s].filter(t=>b.s.has(t)).length,v=c[m]/Math.min(a.w,b.w),u=c[m]/(a.w+b.w-c[m]);if(sh>=2&&(a.k===b.k?u>=.62:v>=.62&&u>=.36))pairs.push([a,b,u])}});
if(process.argv.includes('--show')){pairs.sort((x,y)=>(x[0].k===x[1].k)-(y[0].k===y[1].k)||y[2]-x[2]).forEach(([a,b,u])=>console.log(u.toFixed(2),a.k+a.i,JSON.stringify(a.q).slice(0,95),'↔',b.k+b.i,JSON.stringify(b.q).slice(0,95)));console.log(pairs.length)}
else{const s=pairs.map(([a,b])=>a.k+':'+a.i+'='+b.k+':'+b.i).join(' ');
fs.writeFileSync(path.join(L,'twins.js'),`// ملف ناتج من tools/twins.mjs، لا تعدله بيدك. نفس المعلومة بأكثر من لعبة: إذا طلعت وحدة ما تطلع الثانية\n{const M={};'${s}'.split(' ').forEach(p=>{const[a,b]=p.split('=');(M[a]=M[a]||[]).push(b);(M[b]=M[b]||[]).push(a)});\nwindow.TWINS=(k,i)=>(M[k+':'+i]||[]).map(x=>{const[a,b]=x.split(':');return[a,+b]})}\n`);console.log('توائم',pairs.length)}
