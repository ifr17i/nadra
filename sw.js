// لفّة بدون نت: نحفظ صفحاتها وملفاتها. لمّة والبلياردو ما نلمسها لأنها تحتاج نت
const PAGES='jawal top10 lawha jabha wala mamnoo shifra dakheel ras qunbula khams saraha squares line4 pairs salfa'.split(' ');
const ROOT=new URL('./',self.location).href,PRE='laffa-';
const page=u=>PAGES.find(p=>u.startsWith(ROOT+p+'/'));
const read=u=>fetch(u,{cache:'reload'}).then(r=>{if(!r.ok)throw 0;return r});
const cur=async()=>(await caches.keys()).filter(k=>k.startsWith(PRE)).sort().pop();
const find=async(u,o)=>{const k=await cur();return k&&(await caches.open(k)).match(u,o)};
// نقرأ أسماء الملفات من الصفحات نفسها، فما نحتاج قائمة نحدّثها بيدنا
async function fill(v){const name=PRE+v;if(await cur()===name)return;const tmp=await caches.open('tmp-'+v),seen=new Set(),put=async u=>{if(seen.has(u))return null;seen.add(u);const r=await read(u);await tmp.put(u,r.clone());return r};
  const pages=await Promise.all(PAGES.map(async p=>{const u=ROOT+p+'/index.html',r=await read(u),t=await r.clone().text();await tmp.put(ROOT+p+'/',r);return[ROOT+p+'/',t]}));
  const files=new Set();for(const[u,t]of pages)for(const m of t.matchAll(/(?:src|href)="([^"$]+\.(?:js|css|png|json|woff2)(?:\?[^"]*)?)"/g))files.add(new URL(m[1],u).href);
  // أسماء الأصوات من ملف الرخص
  for(const m of (await(await put(ROOT+'ui/pack/LICENSES.txt')).text()).matchAll(/^(\w+\.mp3):/gm))files.add(ROOT+'ui/pack/'+m[1]);
  await Promise.all([...files].map(async u=>{const r=await put(u);if(r&&/\.css/.test(u)){const t=await r.text();await Promise.all([...t.matchAll(/url\("?'?([^"')]+\.woff2)/g)].map(m=>put(new URL(m[1],u).href)))}}));
  // ما نعتمد النسخة الجديدة إلا بعد ما تكمل كلها
  const c=await caches.open(name);for(const q of await tmp.keys())await c.put(q,await tmp.match(q));
  for(const k of await caches.keys())if(k!==name&&(k.startsWith(PRE)||k.startsWith('tmp-')))await caches.delete(k)}
let job=null;const update=()=>job||(job=read(ROOT+'v.txt').then(r=>r.text()).then(v=>fill(v.trim())).catch(()=>{}).finally(()=>job=null));
self.addEventListener('install',e=>e.waitUntil(update().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const slow=ms=>new Promise((_,no)=>setTimeout(no,ms));
self.addEventListener('fetch',e=>{const q=e.request,u=q.url.split('#')[0];if(q.method!=='GET'||!u.startsWith(ROOT))return;
  if(q.mode==='navigate'){const p=page(u);if(!p)return;const net=fetch(q);e.waitUntil(net.then(update,()=>{}));
    // النت أول، ولو تأخر نفتح المحفوظة
    return e.respondWith(find(ROOT+p+'/').then(h=>h?Promise.race([net.then(r=>r.ok?r:h),slow(2500)]).catch(()=>h):net))}
  if(q.cache==='reload'||q.cache==='no-store')return;
  // ملف عليه رقم نسخة ما يتغير، فالمحفوظ أسرع
  if(/\?v=|\.woff2$|\/icons\/|\/ui\/pack\//.test(u)&&!/lamma|bilyardo/.test(u))e.respondWith(find(u).then(h=>h||fetch(q)))});
