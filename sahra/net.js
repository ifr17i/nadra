// الغرفة: جوال صاحب السهرة هو السيرفر، والباقين يتصلون فيه مباشرة (PeerJS)
{
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const qs=new URLSearchParams(location.search);
const PS=['localhost','127.0.0.1'].includes(location.hostname)?qs.get('ps'):null; // سيرفر تجربة محلي
const opts=()=>{if(!PS)return{debug:0};const[h,p]=PS.split(':');return{host:h,port:+p,path:'/',secure:false,key:'peerjs',debug:0}};
let me=LS.get('sahra-pid');if(!me){me='u-'+Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(36)).join('').padEnd(12,'0').slice(0,20);LS.set('sahra-pid',me)}
const PRE='sahra-';let peer=null;

// ---------- صاحب السهرة ----------
function host(cb){ // cb: H, onView, onStroke, onStrokes, onNet, saved
  const conns=new Map();let SK=[];const H=cb.H;let g=H.g;
  const online=p=>p===me||(H.pl[p]&&H.pl[p].on);
  const pub=p=>H.pl[p]?H.pl[p].x:0;
  const raw=(c,m)=>{if(c.open)try{c.send(m)}catch(e){}};
  const E={
    phase(ph,sec,wait){g.ph=ph;g.end=sec?Date.now()+sec*1000:0;g.dur=sec||0;g.wait=wait?[...wait]:null;g.ok=[]},
    done(p){if(!g.ok.includes(p))g.ok.push(p)},
    award(p,n){if(H.pl[p])H.pl[p].gs+=n},
    pub,pid:x=>Object.keys(H.pl).find(p=>H.pl[p].x===x),isHost:p=>p===me,
    active:g=>g.A.filter(online),
    title(p,t){(H.titles[p]=H.titles[p]||[]).push(t)},
    strokes(s){SK=s},
    // يسحب عناصر ما طلعت قبل على هالجوال، وإذا خلصت يبدأ من أول
    take(k,n){const all=window.D[k],id='sahra-used-'+k;let u=[];try{u=JSON.parse(LS.get(id))||[]}catch(e){}
      let free=all.map((_,i)=>i).filter(i=>!u.includes(i));if(free.length<n){u=[];free=all.map((_,i)=>i)}
      const pick=window.GT.shuffle(free).slice(0,n);LS.set(id,JSON.stringify(u.concat(pick)));return pick.map(i=>all[i])}
  };
  const GM=window.GAMES(E);
  const view=p=>({room:H.room,ph:H.ph,me:pub(p),host:p===me,hx:pub(me),long:H.long,pick:H.pick,
    pl:Object.keys(H.pl).map(q=>({x:H.pl[q].x,n:H.pl[q].n,gs:H.pl[q].gs,on:online(q),ok:!!(g&&g.ok&&g.ok.includes(q))})),
    titles:H.ph==='over'?Object.keys(H.titles).filter(q=>H.pl[q]).map(q=>({x:pub(q),t:H.titles[q].slice(-3)})):[],
    g:g?{id:g.id,r:g.r,R:g.R,ph:g.ph,dur:g.dur,left:g.end?Math.max(0,g.end-Date.now()):0,inA:g.A.includes(p),wait:!!g.wait,n:g.wait?g.wait.filter(online).length:0,k:g.wait?g.ok.filter(online).length:0,v:GM[g.id].view(g,p)}:null});
  function cast(){H.g=g;LS.set('sahra-host',JSON.stringify({at:Date.now(),H}));
    for(const[c,x]of conns)if(x.p)raw(c,{t:'st',s:view(x.p)});cb.onView(view(me))}
  // إذا الكل خلص ننتقل بدون ما ننتظر الوقت
  function settle(){let n=0;while(g&&H.ph==='game'&&g.wait&&n++<5){const w=g.wait.filter(online);if(!w.length||!w.every(p=>g.ok.includes(p)))break;GM[g.id].timeout(g)}}
  function act(p,a){if(H.ph!=='game'||!g||!g.A.includes(p)||!a||typeof a!=='object')return;GM[g.id].act(g,p,a);settle();cast()}
  function nextRound(){if(g.r>0&&GM[g.id].leave)GM[g.id].leave(g);
    const A=Object.keys(H.pl).filter(online);
    if(g.r>=g.R||A.length<2){H.ph='over';cast();return}
    g.r++;g.A=A;GM[g.id].round(g);cast()}
  function stroke(p,o){ // رسم مباشر: يوصل للكل بدون ما نعيد إرسال الحالة
    if(!g||g.id!=='draw'||g.ph!=='draw'||g.d.dr!==p||!o)return;
    if(o.o==='s'&&Number.isInteger(o.i)&&o.i>=0&&o.i<=SK.length&&o.i<1500&&Array.isArray(o.p)&&o.p.length<=400){
      const pts=o.p.map(n=>Math.max(0,Math.min(1000,Math.round(+n||0))));
      o={o:'s',i:o.i,c:Math.abs(o.c|0)%8,w:Math.abs(o.w|0)%3,p:pts};
      if(!SK[o.i])SK[o.i]={c:o.c,w:o.w,p:[]};if(SK[o.i].p.length<6000)SK[o.i].p.push(...pts)}
    else if(o.o==='u')SK.pop();else if(o.o==='c')SK=[];else return;
    for(const[c,x]of conns)if(x.p&&x.p!==p)raw(c,{t:'k',o});if(p!==me)cb.onStroke(o)}
  function sync(c){raw(c,{t:'k',o:{o:'c'}});SK.forEach((s,i)=>{for(let k=0;k<s.p.length;k+=400)raw(c,{t:'k',o:{o:'s',i,c:s.c,w:s.w,p:s.p.slice(k,k+400)}})})}
  function drop(c){const x=conns.get(c);conns.delete(c);try{c.close()}catch(e){}
    if(x&&x.p&&H.pl[x.p]&&![...conns.values()].some(v=>v.p===x.p)){H.pl[x.p].on=false;settle();cast()}}
  function msg(c,m){const x=conns.get(c);if(!x||!m||typeof m!=='object')return;x.last=Date.now();
    if(m.t==='hi'){const p=String(m.id||'');if(!/^u-[a-z0-9]{8,24}$/.test(p)||p===me)return;
      if(!H.pl[p]&&Object.keys(H.pl).length>=16){raw(c,{t:'full'});return}
      x.p=p;for(const[o,y]of[...conns])if(o!==c&&y.p===p)conns.delete(o);
      join(p,m.n);cast();if(g&&g.id==='draw')sync(c);return}
    if(!x.p||!H.pl[x.p])return;
    if(m.t==='a')act(x.p,m.a);else if(m.t==='k')stroke(x.p,m.o)}
  function join(p,n){n=window.GT.clean(n,14)||'لاعب';if(H.pl[p]){H.pl[p].n=n;H.pl[p].on=true}else H.pl[p]={x:H.nx++,n,gs:0,on:true}}
  function open(){cb.onNet('نجهز اللعبة…');peer=new Peer(PRE+H.room,opts());
    peer.on('open',()=>cb.onNet(''));
    peer.on('connection',c=>{conns.set(c,{p:null,last:Date.now()});c.on('data',m=>msg(c,m));c.on('close',()=>drop(c));c.on('error',()=>drop(c))});
    peer.on('disconnected',()=>setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch(e){}},1500));
    peer.on('error',e=>{if(e.type==='unavailable-id'){cb.onNet('ننتظر الكود يتحرر…');try{peer.destroy()}catch(x){}setTimeout(open,3000)}
      else if(e.type!=='peer-unavailable')cb.onNet('مشكلة بالنت، نحاول نرجع…')})}
  if(!GM[H.pick])H.pick=g?g.id:'draw';
  for(const p in H.pl)H.pl[p].on=false;join(me,cb.name);
  open();cast();
  setInterval(()=>{if(H.ph==='game'&&g&&g.end&&Date.now()>=g.end){GM[g.id].timeout(g);settle();cast()}},200);
  setInterval(()=>{for(const[c,x]of[...conns])if(Date.now()-x.last>20000)drop(c);else raw(c,{t:'p'})},5000);
  return{me,games:GM,
    act:a=>act(me,a),stroke:o=>stroke(me,o),
    ctl(k,v){
      if(k==='play'&&GM[v]){const A=Object.keys(H.pl).filter(online);if(A.length<GM[v].min)return;
        for(const p in H.pl)H.pl[p].gs=0;H.titles={};H.pick=v;g={id:v,r:0,R:GM[v].rounds(A.length,H.long),A:[],d:{}};H.ph='game';nextRound()}
      else if(k==='next'&&H.ph==='game'&&g.ph==='show')nextRound();
      else if(k==='skip'&&H.ph==='game'&&g.ph!=='show'){GM[g.id].timeout(g);settle();cast()}
      else if(k==='stop'&&H.ph==='game'){if(g.ph==='show'&&GM[g.id].leave)GM[g.id].leave(g);H.ph='over';cast()}
      else if(k==='lobby'){H.ph='lobby';g=null;cast()}
      else if(k==='long'){H.long=v;cast()}
      else if(k==='kick'){const p=E.pid(v);if(p&&p!==me&&H.ph==='lobby'){for(const[c,x]of[...conns])if(x.p===p){raw(c,{t:'kick'});x.p=null}delete H.pl[p];cast()}}
      else if(k==='pick'&&GM[v]&&H.ph==='lobby'){H.pick=v;cast()}
    }};
}

// ---------- لاعب ----------
function join(cb){ // cb: room,name,onView,onStroke,onNet,onEnd
  let conn=null,last=0,rt=null,dead=false;
  const send=m=>{if(conn&&conn.open)try{conn.send(m)}catch(e){}};
  const retry=()=>{if(rt||dead)return;rt=setTimeout(()=>{rt=null;const c=conn;conn=null;try{c&&c.close()}catch(e){}go()},2500)};
  const stop=m=>{dead=true;try{peer.destroy()}catch(e){}cb.onEnd(m)};
  function go(){
    if(!peer||peer.destroyed){peer=new Peer(opts());
      peer.on('error',e=>{cb.onNet(e.type==='peer-unavailable'?'ما لقينا اللعبة. تأكد من الكود، وإن جوال الهوست مفتوح عليها.':'مشكلة بالاتصال، نحاول مرة ثانية…');retry()});
      peer.on('disconnected',()=>setTimeout(()=>{try{if(!peer.destroyed)peer.reconnect()}catch(e){}},1500))}
    const link=()=>{const c=peer.connect(PRE+cb.room,{reliable:true,serialization:'json'});if(!c){retry();return}conn=c;last=Date.now();
      c.on('open',()=>{last=Date.now();send({t:'hi',id:me,n:cb.name})});
      c.on('data',m=>{last=Date.now();if(!m)return;if(m.t==='st'&&m.s){cb.onNet('');cb.onView(m.s)}else if(m.t==='k'&&m.o)cb.onStroke(m.o);
        else if(m.t==='kick')stop('الهوست طلّعك.');else if(m.t==='full')stop('الغرفة مليانة (16 لاعب).')});
      c.on('close',()=>{if(conn===c&&!dead){cb.onNet('انقطع الاتصال، نرجع نتصل…');retry()}})};
    if(peer.open)link();else peer.once('open',link)}
  cb.onNet('ندخلك اللعبة…');go();
  setInterval(()=>{if(dead)return;send({t:'p'});if(last&&Date.now()-last>16000){last=Date.now();cb.onNet('انقطع الاتصال، نرجع نتصل…');retry()}},4000);
  return{me,act:a=>send({t:'a',a}),stroke:o=>send({t:'k',o}),ctl(){}};
}
window.NET={PS,LS,host,join,url:r=>location.origin+location.pathname+'?r='+r+(PS?'&ps='+PS:''),room:(qs.get('r')||'').replace(/\D/g,'').slice(0,6)};
}
