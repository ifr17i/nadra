// ما يتحدد شي بالأزرق مع اللمس السريع أو الطويل. خانات الكتابة بس هي المستثناة
{
const el=t=>t&&t.nodeType===3?t.parentElement:t,inp=t=>!!el(t)?.closest?.('input,textarea'),act=t=>!!el(t)?.closest?.('a,button,label,select,summary,[role=button],[onclick]');
const s=document.createElement('style');s.textContent='*,*::before,*::after{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-tap-highlight-color:transparent!important}input,textarea{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}img,svg,canvas{-webkit-user-drag:none}';document.head.append(s);
for(const k of ['selectstart','contextmenu','dragstart'])document.addEventListener(k,e=>{if(!inp(e.target))e.preventDefault()},true);
document.addEventListener('selectionchange',()=>{const g=getSelection();if(g&&!g.isCollapsed&&!inp(document.activeElement)&&!inp(g.anchorNode))g.removeAllRanges()});
let t0=0;document.addEventListener('touchend',e=>{const d=e.timeStamp-t0;t0=e.timeStamp;if(d<400&&e.cancelable&&!inp(e.target)&&!act(e.target)&&getComputedStyle(el(e.target)).cursor!=='pointer')e.preventDefault()},{passive:false});
}
