// ملفات البلياردو بكاش لحالها (لفّة لها sw.js ثاني). الملف اللي عليه ?v= ما يتغير، فالمحفوظ أول
const ROOT=new URL('./',self.location).href,NAME='bilyardo-1',opt={ignoreVary:true};
const ours=u=>u.startsWith(ROOT)&&/\?v=\d+$|\.woff2$/.test(u);
const slow=ms=>new Promise((_,no)=>setTimeout(no,ms));
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('bilyardo-')&&k!==NAME)await caches.delete(k);await self.clients.claim()})()));
// الصفحة تقول وش استخدمت بعد ما تكمل: نحفظ الناقص، وبعدها الصفحة نفسها، وبالآخر نحذف النسخ القديمة
async function keep(list){const c=await caches.open(NAME),us=[...new Set(list)].filter(ours);
  await Promise.all(us.map(async u=>{if(await c.match(u,opt))return;const r=await fetch(u);if(r.status!==200)throw 0;await c.put(u,r)}));
  const r=await fetch(ROOT);if(r.status!==200)return;const t=await r.clone().text(),all=[...t.matchAll(/(?:src|href)="([^"]+\?v=\d+)"/g)].map(m=>new URL(m[1],ROOT).href);
  if(!all.every(u=>us.includes(u)))return;await c.put(ROOT,r);
  const now=new Map(us.map(u=>[u.split('?')[0],u]));for(const q of await c.keys()){const n=now.get(q.url.split('?')[0]);if(n&&n!==q.url)await c.delete(q)}}
self.addEventListener('message',e=>{if(Array.isArray(e.data?.keep))e.waitUntil(keep(e.data.keep).catch(()=>{}))});
self.addEventListener('fetch',e=>{const q=e.request,u=q.url.split('#')[0];if(q.method!=='GET'||!u.startsWith(ROOT))return;
  if(q.mode==='navigate'){const p=u.split('?')[0];if(p!==ROOT&&p!==ROOT+'index.html')return;const net=fetch(u,{cache:'no-cache'}),old=()=>caches.open(NAME).then(c=>c.match(ROOT,opt));net.catch(()=>{});
    // النت أول عشان التحديث يوصل. رابط الغرفة ما ياخذ القديمة إلا إذا ما فيه نت، عشان الاثنين يصيرون على نفس النسخة
    return e.respondWith(old().then(h=>h?Promise.race([net.then(r=>r.ok?r:h),...(/[?&]r=/.test(u)?[]:[slow(3000)])]).catch(()=>h):net))}
  if(q.cache==='reload'||q.cache==='no-store'||!ours(u))return;
  e.respondWith(caches.open(NAME).then(async c=>{const h=await c.match(u,opt);if(h)return h;const r=await fetch(q);if(r.status===200){const k=r.clone();e.waitUntil(c.put(u,k).catch(()=>{}))}return r}))});
