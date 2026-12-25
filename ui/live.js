// التحديث: إذا نزلت نسخة جديدة (v.txt) نجيب ملفاتها ونعيد فتح الصفحة، بس مو بنص اللعبة
{
const key='site-v-'+location.pathname;let touched=false,busy=false;addEventListener('pointerdown',()=>touched=true,{once:true,capture:true});
const get=()=>{try{return localStorage.getItem(key)}catch(e){return null}},set=v=>{try{localStorage.setItem(key,v);return get()===v}catch(e){return false}};
const free=()=>{const home=!!document.querySelector('.site'),a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName))return false;return home||!touched&&!window.NET};
async function check(){if(busy)return;busy=true;try{
  const r=await fetch('../v.txt',{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim(),o=get();if(!v||v===o)return;
  if(o===null){set(v);return}
  if(!free())return;
  const u=[location.href.split('#')[0],...[...document.querySelectorAll('script[src]')].map(s=>s.src),...[...document.querySelectorAll('link[rel=stylesheet]')].map(l=>l.href)].filter(x=>x.startsWith(location.origin));
  const ok=await Promise.all(u.map(x=>fetch(x,{cache:'reload'}).then(r=>r.ok)));
  if(ok.every(Boolean)&&free()&&set(v))location.reload();
}catch(e){}finally{busy=false}}
check();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
}
// ما يتحدد شي بالأزرق مع اللمس السريع أو الطويل. خانات الكتابة بس هي المستثناة
{
const el=t=>t&&t.nodeType===3?t.parentElement:t,inp=t=>!!el(t)?.closest?.('input,textarea');
const s=document.createElement('style');s.textContent='*,*::before,*::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent!important}input,textarea{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}img,svg,canvas{-webkit-user-drag:none}';document.head.append(s);
for(const k of ['selectstart','contextmenu','dragstart'])document.addEventListener(k,e=>{if(!inp(e.target))e.preventDefault()},true);
document.addEventListener('selectionchange',()=>{const g=getSelection();if(g&&!g.isCollapsed&&!inp(document.activeElement)&&!inp(g.anchorNode))g.removeAllRanges()});
}
// لفّة تنحفظ بالجوال عشان تفتح بدون نت (sw.js)
if(!/lamma/.test(location.pathname)&&'serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('../sw.js').catch(()=>{}));
