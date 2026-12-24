// التحديث: إذا نزلت نسخة جديدة (v.txt) نجيب ملفاتها ونعيد فتح الصفحة، بس مو بنص اللعبة
{
const key='site-v-'+location.pathname;let touched=false,busy=false;addEventListener('pointerdown',()=>touched=true,{once:true,capture:true});
const get=()=>{try{return localStorage.getItem(key)}catch(e){return null}},set=v=>{try{localStorage.setItem(key,v);return get()===v}catch(e){return false}};
const free=()=>{const home=!!document.querySelector('.site'),a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName))return false;return home||!touched&&!location.pathname.includes('/barcode/')};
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
