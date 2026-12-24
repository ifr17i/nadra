// سباق القوائم: يستخدم قوائم توب 10 (../top10/data.js) وبنفس طريقة التصحيح
{
const M=window.MATCH;
// أسماء مختصرة شائعة
const NICK={'مانشستر يونايتد':['مان يونايتد','اليونايتد','يونايتد'],'مانشستر سيتي':['مان سيتي','السيتي','سيتي'],'باريس سان جيرمان':['باريس','بي اس جي','سان جيرمان'],'ريال مدريد':['الريال','ريال'],'برشلونة':['البارسا','برشا'],'بايرن ميونخ':['بايرن','البايرن'],'إنتر ميلان':['انتر','الانتر'],'يوفنتوس':['اليوفي','يوفي'],'أتلتيكو مدريد':['اتلتيكو'],'بوروسيا دورتموند':['دورتموند'],'كريستيانو رونالدو':['رونالدو','كريستيانو'],'ميسي':['ليونيل ميسي'],'مبابي':['كيليان مبابي'],'فينيسيوس':['فيني','فينيسيوس جونيور'],'هالاند':['ايرلينغ هالاند']};
const one=p=>{const r=[...p,...(NICK[p[0]]||[])];M.learn(p[0],r);return M.prep(p[0],r)};
const mk=cs=>(cs||[]).map(c=>({...c,lists:c.lists.map(([t,s],i)=>({t,lv:(c.lv&&c.lv[i])||2,slots:s.split(';').map(sl=>sl.split('/').map(o=>{const p=o.split('|');return one(p)}))}))}));
const C=mk(window.CATS),C2=mk(window.CATS_MORE);
function find(t,list){
  const o=new Map();[...list.slots,...(list.out||[])].forEach(sl=>sl.forEach(e=>o.set(e.n,e)));
  const r=M.pick(t,[...o.values()]);return r.length>1?'multi':r[0]||null;
}


const flat=cs=>cs.flatMap(c=>c.lists.map(l=>({c:c.name,t:l.t,slots:l.slots,n:l.slots.length,names:[...new Set(l.slots.flatMap(s=>s.map(o=>o.n)))]})));
window.D.race=flat(C);
// قوائم زيادة لموقع الباركود بس (more2.js)، تنضاف بالآخر
for(const[c,t,s]of window.MORE_LISTS||[]){const slots=s.split(';').map(sl=>{return[one(sl.split('|'))]});
  if(!window.D.race.some(l=>l.t===t))window.D.race.push({c,t,slots,n:slots.length,names:slots.map(x=>x[0].n)})}
for(const l of flat(C2))if(!window.D.race.some(x=>x.t===l.t))window.D.race.push(l);
window.RACE={find,cats:[...new Set([...C,...C2].map(c=>c.name))]};
}
