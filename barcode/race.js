// سباق القوائم: يستخدم قوائم توب 10 (../top10/data.js) وبنفس طريقة التصحيح
{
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
const mk=cs=>(cs||[]).map(c=>({...c,lists:c.lists.map(([t,s],i)=>({t,lv:(c.lv&&c.lv[i])||2,slots:s.split(';').map(sl=>sl.split('/').map(o=>{const p=o.split('|');const raw=[...p,...(NICK[p[0]]||[])];const ws=new Set();raw.forEach(r=>String(r).split(/\s+/).forEach(w=>{const z=nz(w);if(z.length>=4&&!STOP.has(z))ws.add(z)}));return{n:p[0],al:raw.map(nz),ws}}))}))}));
const C=mk(window.CATS),C2=mk(window.CATS_MORE);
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


const flat=cs=>cs.flatMap(c=>c.lists.map(l=>({c:c.name,t:l.t,slots:l.slots,n:l.slots.length,names:[...new Set(l.slots.flatMap(s=>s.map(o=>o.n)))]})));
window.D.race=flat(C);
// قوائم زيادة لموقع الباركود بس (more2.js)، تنضاف بالآخر
for(const[c,t,s]of window.MORE_LISTS||[]){const slots=s.split(';').map(sl=>{const p=sl.split('|'),raw=[...p,...(NICK[p[0]]||[])],ws=new Set();raw.forEach(r=>r.split(/\s+/).forEach(w=>{const z=nz(w);if(z.length>=4&&!STOP.has(z))ws.add(z)}));return[{n:p[0],al:raw.map(nz),ws}]});
  if(!window.D.race.some(l=>l.t===t))window.D.race.push({c,t,slots,n:slots.length,names:slots.map(x=>x[0].n)})}
for(const l of flat(C2))if(!window.D.race.some(x=>x.t===l.t))window.D.race.push(l);
window.RACE={find,cats:[...new Set([...C,...C2].map(c=>c.name))]};
}
