// الواجهة: ترسم اللي يوصل من الهوست، وترسل ضغطات اللاعب
{
const $=i=>document.getElementById(i),{LS}=NET;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const META=window.GAMES({}); // الأسماء والوصف
const GROUPS=[['خداع وكشف',['wolf','fake','lie','sus','bid','dice']],['ضحك ورسم',['quip','tel','draw','who']],['تعاون وتوافق',['wave','hint','mind','know']],['ألغاز وتفكير',['clue','five','four']],['معلومات وسرعة',['race','ihj','quiz','nadra','emoji','tf','near','order','flash']]];
const ORDER=GROUPS.flatMap(g=>g[1]);
// سطر قصير لكل لعبة بالقائمة، والشرح الكامل يطلع إذا ضغطت عليها
// خطوات اللعب، تطلع بصفحة كل لعبة
const ST={"clue":["يطلع أول دليل، وهو الأصعب. كل شوي يطلع دليل أسهل.","اكتب جوابك أول ما تعرف.","لو غلطت تنتظر الدليل اللي بعده."],"five":["اكتب أي كلمة من خمس حروف.","الأخضر: الحرف صح وبمكانه. الأصفر: موجود بس مكانه غلط. الرمادي: مو موجود.","عندك ست محاولات، والأقل محاولات ياخذ أكثر. الألف بدون همزة."],"four":["عندك 16 كلمة، كل أربع منها لها علاقة ببعض.","اختر أربع واضغط تأكيد. كل مجموعة بـ 20.","أربع غلطات وتوقف. الأسرع له زيادة."],"dice":["كل واحد يشوف نروده بس.","بدورك تقول رقم، مثل: ثلاث نرود من الرقم 4. واللي بعدك لازم يرفع.","ما صدقته؟ قل كذاب وتنكشف النرود. الصح ياخذ 100، والخسران ما ياخذ شي."],"draw":["الراسم يختار كلمة ويرسمها.","الباقين يكتبون تخمينهم. الأسرع ياخذ أكثر.","الدور يمشي على الكل."],"lie":["يطلع سؤال غريب مثل: وش أول شي انباع بموقع إيباي؟","كل واحد يكتب جواب كذاب بس ينصدق.","تطلع الكذبات والجواب الصحيح مخلوطين، وتختار الصحيح.","جبت الصحيح؟ لك 100. واحد صدّق كذبتك؟ لك 50."],"who":["يطلع سؤال مثل: مين ينسى جواله دايم؟","كل واحد يصوّت بالسر على اسم.","اللي صوّت مع الأغلبية ياخذ نقاط."],"mind":["يطلع سؤال أجوبته كثيرة.","اكتب الجواب اللي تتوقع أغلبهم بيكتبونه.","كل واحد كتب مثلك يزيد نقاطك."],"flash":["يطلع تحدي سريع وشرحه بسطر.","سوّه أسرع أو أدق من غيرك.","الترتيب يحدد النقاط."],"sus":["شف كلمتك ولا تقولها.","كل واحد يوصف كلمته بشي بسيط.","صوتوا: مين كلمته غير؟"],"nadra":["يطلع سؤال كورة له أجوبة كثيرة.","اكتب جواب صح ما يخطر على بال غيرك.","الجواب النادر نقاطه أكثر."],"race":["تطلع قائمة، مثل دول أو لاعبين.","اكتب أكثر أجوبة تقدر عليها قبل الوقت.","اللي ما كتبه غيرك نقاطه دبل."],"emoji":["تطلع لك إيموجيات.","اكتب الشي اللي تقصده.","كل ما كنت أسرع زادت نقاطك."],"quiz":["يطلع سؤال وأربع خيارات.","اضغط جوابك مرة وحدة.","الصح والأسرع ياخذ أكثر."],"ihj":["يطلع حرف.","عبّ الخانات بكلمات تبدأ فيه.","جواب ما كتبه غيرك بـ 20، والمتكرر بـ 10."],"tf":["تطلع معلومة.","اضغط صح أو خطأ.","الأسرع ياخذ أكثر."],"near":["يطلع سؤال جوابه رقم.","اكتب أقرب رقم تتوقعه.","الأقرب ياخذ أكثر، واللي يصيبه له 50 زيادة."],"order":["تطلع أربعة أشياء ملخبطة.","اضغطها بالترتيب المطلوب فوق.","كل ما كان ترتيبك أصح زادت نقاطك."],"know":["صاحب الدور يختار بالسر بين شيئين.","الباقين يتوقعون اختياره.","التوقع الصح ياخذ نقاط."],"tel":["اكتب جملة غريبة.","اللي بعدك يرسمها، واللي بعده يخمن الرسمة، وهكذا.","بالنهاية تشوفون كيف تغيرت كل جملة."],"quip":["يطلع لك سؤال.","اكتب رد يضحك.","صوتوا على أقوى رد. كل صوت بنقاط."],"wave":["واحد يشوف مكان السهم ويكتب تلميح.","الباقين يحركون المؤشر للمكان اللي يتوقعونه.","كل ما قربتوا زادت النقاط."],"fake":["الكل يشوف الكلمة إلا واحد.","كل واحد يرسم خط واحد بدوره على نفس اللوحة.","صوتوا: مين اللي ما يعرف الكلمة؟"],"hint":["واحد ما يشوف الكلمة.","الباقين كل واحد يكتب له تلميح من كلمة وحدة.","التلميحات المتشابهة تنشال، ويخمن من الباقي."],"bid":["تطلع قائمة، مثل دول أوروبا.","زايد بالسر: كم وحدة تقدر تقول؟","أعلى رقم يثبت كلامه، والباقين يراهنون يقدر ولا لا."],"wolf":["كل واحد يشوف دوره بالسر.","بالليل الذيب يختار ضحيته، والطبيب يحمي، والعرّاف يكشف.","بالنهار تتناقشون وتصوتون على اللي تشكون فيه."]},STP=k=>ST[k]?`<ol class="how">${ST[k].map(x=>`<li>${x}</li>`).join('')}</ol>`:'';
const TAG={clue:'كل دليل أسهل من اللي قبله',five:'كلمة سرية وست محاولات',four:'16 كلمة وراها أربع أفكار',dice:'زايد على النرود أو قل كذاب',wolf:'اكشفوا الذيب قبل ما ياكلكم',fake:'واحد يرسم وما يدري وش الرسمة',lie:'اكتب كذبة وخلهم يصدقونها',sus:'كلمتك غير كلمتهم، لا تنكشف',bid:'زايد بعدد الأجوبة وأثبتها',quip:'أقوى رد يضحكهم يكسب',tel:'جملة تصير رسمة وترجع جملة',draw:'ارسم وهم يتسابقون يخمنون',who:'صوّتوا بالسر على واحد فيكم',wave:'تلميح واحد يدل على المكان',hint:'كلمة وحدة ما فكر فيها غيرك',mind:'جاوب مثل ما بيجاوبون',know:'وش بيختار خويك؟',race:'أكثر أجوبة قبل ما يخلص الوقت',ihj:'حرف واحد وخمس خانات',quiz:'أربع خيارات والأسرع يكسب',nadra:'الجواب الأندر نقاطه أكثر',emoji:'وش ورا هالإيموجيات؟',tf:'معلومة وحدة وضغطة وحدة',near:'خمّن الرقم والأقرب يكسب',order:'رتّبها من الأول للأخير',flash:'تحديات سرعة وتركيز'};
let grp='';
const tiles=f=>`<div class="chips">${['',...GROUPS.map(g=>g[0])].map(t=>`<button data-l="grp" data-i="${t}" aria-pressed="${grp===t}">${t||'الكل'}</button>`).join('')}</div>`+GROUPS.filter(g=>!grp||g[0]===grp).map(([t,l])=>`<h2 class="sec">${t}</h2><div class="gts">${l.map(f).join('')}</div>`).join('');
const TYPES={react:['ردة الفعل','أول ما تخضر الشاشة اضغط. لو ضغطت قبلها طلعت.'],stop:['الساعة العميا','وقّف العداد على الوقت المطلوب بالضبط. العداد بيختفي بعد ثانيتين.'],dots:['كم نقطة؟','نقاط تطلع ثانيتين ونص وتختفي. قدّر عددها.'],color:['لا تصدق الكلام','اضغط لون الخط، مو الكلمة المكتوبة. الغلط يزيد ثانية ونص.'],order:['بالترتيب','اضغط الأرقام من 1 إلى 12 بأسرع وقت.'],tap:['اضغط اضغط','أكثر ضغطات في 6 ثواني.'],odd:['المختلف','بين الرسمات وحدة مختلفة. اضغطها، خمس مرات ورا بعض. الغلط يزيد ثانية ونص.'],math:['حسبة سريعة','خمس عمليات: جمع وطرح وضرب وقسمة، وكل الأجوبة أرقام صحيحة. الغلط يزيد ثانية ونص.'],memo:['صورها بعينك','تطلع مربعات منورة ثانيتين وتختفي. اضغط أماكنها. الغلط يزيد ثانيتين.'],simon:['كرر الترتيب','خمس ألوان تنوّر ورا بعض. اضغطها بنفس الترتيب. الغلط يزيد ثانيتين.'],pairs:['الأزواج','اقلب بطاقتين كل مرة، ولقّ الست أزواج بأسرع وقت.'],mole:['اصطد الهامستر','اضغط الهامستر أول ما يطلع، وابعد عن القنبلة لأنها تنقصك 2. معك 10 ثواني.'],arrow:['سهم وعكسه','السهم الأخضر اضغط نفس اتجاهه، والأحمر اضغط عكسه. ثمان أسهم، والغلط يزيد ثانية ونص.'],miss:['الرقم الناقص','الأرقام من 1 إلى 15 ملخبطة وناقصها واحد. وش هو؟ ثلاث مرات، والغلط يزيد ثانية ونص.'],count:['عدّها صح','شكلين مخلوطين، عد المطلوب منها بس. ثلاث مرات، والغلط يزيد ثانية ونص.'],bar:['بالنص','مؤشر يروح ويجي. وقّفه على الخط اللي بالنص، ثلاث مرات وكل مرة أسرع.'],word:['رتّب الحروف','حروف ملخبطة وتلميح. اضغطها بالترتيب لين تطلع الكلمة. ثلاث كلمات، والغلط يزيد ثانية ونص.'],shade:['اللون الغريب','كل المربعات نفس اللون إلا واحد أفتح أو أغمق شوي. لقّه خمس مرات، والغلط يزيد ثانية ونص.'],gone:['وش اختفى؟','احفظ ست أشياء بسرعة، وبعدها واحد يختفي. وش هو؟ ثلاث مرات، والغلط يزيد ثانية ونص.'],hold:['امسك وافلت','امسك الزر، وافلته بعد الوقت المطلوب بالضبط. ما فيه عداد، احسبها بنفسك.'],maze:['المتاهة','وصّل الكورة الصفرا للمربع الأخضر بالأسهم، بأسرع وقت.'],fill:['كمّل الحسبة','عملية ناقصها رقم. وش هو؟ خمس مرات، والغلط يزيد ثانية ونص.'],clock:['كم الساعة؟','اقرا الساعة أم عقارب. العقرب القصير للساعات، والأحمر للدقايق. أربع مرات، والغلط يزيد ثانية ونص.'],digits:['احفظ الرقم','رقم من ست خانات يطلع 3 ثواني ويختفي. اكتبه بالترتيب. الغلط يزيد ثانيتين.'],rps:['حجر ورقة مقص','شف المطلوب: مرة تفوز عليه، ومرة تخسر منه. ثمان مرات، والغلط يزيد ثانية ونص.'],cups:['وين الكورة؟','كورة تحت كاسة، والكاسات تتبدل. تابعها واختر الصح. ثلاث مرات، والغلط يزيد 3 ثواني.'],balloon:['البالون','كل نفخة بنقطة. احسبها قبل ما يطق، لأنه إذا طق راحت نقاطه. لك ثلاث بالونات.'],pattern:['وش اللي بعده؟','أرقام ماشية على نمط. وش الرقم الجاي؟ ثلاث مرات، والغلط يزيد ثانية ونص.'],dodge:['لا تصدم','حرّك السيارة يمين ويسار، وابعد عن الحواجز. اللي يصمد أكثر يفوز، والحد 25 ثانية.'],turn:['لفّ الشكل','واحد من الثلاثة نفس الشكل بس ملفوف، والباقين معكوسين. أربع مرات، والغلط يزيد ثانية ونص.'],more:['وين الأكثر؟','مربعين فيهم نقاط. اضغط اللي نقاطه أكثر. ست مرات، والغلط يزيد ثانية ونص.']};
const {COL}=INK;
const GAME=META[new URLSearchParams(location.search).get('g')]?new URLSearchParams(location.search).get('g'):'';
let V=null,room=null,net='',scr=NET.room?'join':'home',err='',endAt=0,clean=null,K=[],GAL={},sheet='',ALL=[],PICS=[],refill='',seq=[],pen={c:0,w:0,t:0,f:0},pk='',typed='',sel=[],rb=null,merge=null,last={};

// ---------- شخصية كل لاعب ----------
const face=x=>FACE.draw(P(x).f||FACE.def(x||1));
let my=null;try{my=FACE.ok(JSON.parse(LS.get('sahra-face')))}catch(e){}if(!my)my=FACE.first();
let ftab='eyes';const TABS=['eyes','mouth','hat','mask','color'];
// استوديو الشخصية: يتحدث لحاله عشان ما ينمسح الاسم وأنت تختار
const studio=()=>`<label for="nm"><b>اسمك</b></label><input id="nm" maxlength="14" value="${esc(LS.get('nadra-name')||'')}" autocomplete="nickname" placeholder="وش ينادونك؟" style="margin:8px 0 14px"><div id="fx"></div>`;
function studioDraw(){const e=$('fx');if(!e)return;const i=FACE.KEY.indexOf(ftab),L=FACE.PARTS[ftab][1],old=e.querySelector('.strip'),sc=old&&old.dataset.t===ftab?old.scrollLeft:null;
  e.innerHTML=`<div class="fx"><div class="me1">${FACE.draw(my)}<button type="button" data-l="frnd">عشوائي</button></div><div class="fxr"><div class="tabs">${TABS.map(k=>`<button type="button" data-l="ftab" data-i="${k}" aria-pressed="${k===ftab}">${FACE.PARTS[k][0]}</button>`).join('')}</div>
  ${(ftab==='eyes'?FACE.noEyes:ftab==='mouth'?FACE.noMouth:[]).includes(my[2])?`<div class="msg info">القناع مغطي ${ftab==='eyes'?'عيونك':'فمك'}. <button type="button" data-l="nomask">شيل القناع</button></div>`:''}<div class="strip" data-t="${ftab}">${L.map((o,v)=>{const f=[...my];f[i]=v;return`<button type="button" data-l="fset" data-i="${v}" aria-pressed="${my[i]===v}" aria-label="${FACE.PARTS[ftab][0]} ${Array.isArray(o)?o[0]:v+1}">${FACE.draw(f)}</button>`}).join('')}</div></div></div>`;
  const n=e.querySelector('.strip'),on=n.querySelector('[aria-pressed=true]');if(sc!==null)n.scrollLeft=sc;else if(on)on.scrollIntoView({block:'nearest',inline:'center'})}
const keepFace=()=>LS.set('sahra-face',JSON.stringify(my));
const P=x=>ALL.find(p=>p.x===x)||{x:x||1,n:'لاعب',s:0,gs:0};
const nm=x=>esc(P(x).n)+(x===V.me?' (أنت)':'');
const pp=(p,ex='')=>`<div class="pp${!p.on?' off':''}">${face(p.x)}<span>${esc(p.n)}</span>${ex}</div>`;
const faces=a=>`<span class="faces">${a.map(face).join('')}</span>`;
const names=a=>a.map(nm).join('، ');
const form=(ph,btn='أرسل',max=40)=>`<form data-f="t"><input id="t" name="t" maxlength="${max}" placeholder="${ph}" aria-label="${ph}" autocomplete="off" enterkeyhint="send"><button class="pri">${btn}</button></form>`;
const ED={lie:'wp',who:'v',mind:'w',sus:'v',near:'w',order:'p',know:'v',quip:'wv',wave:'p',fake:'v',hint:'w',bid:'b',wolf:'nv',ihj:'w'}; // المراحل اللي ينفع تعدّل فيها جوابك
const wait=t=>`<div class="paper"><h2>${t}</h2><p style="margin:6px 0 0">ننتظر الباقين.</p>${V.g&&(ED[V.g.id]||'').includes(V.g.ph[0])?'<button data-l="ed" style="margin-top:14px">أغيّر جوابي</button>':''}</div>`;
const okd=()=>!!V.pl.find(p=>p.x===V.me)?.ok;
let bidN=3;
const canVote=(l)=>`<div class="pick">${l.map(x=>`<button data-a='${JSON.stringify({x})}'>${face(x)}${nm(x)}</button>`).join('')}</div>`;

// ---------- شاشات الألعاب: [فوق متغير، الثابت، تحت متغير] ----------
const secs=v=>(v/1000).toFixed(2)+' ثانية';
const num=n=>n==null?'':n.toLocaleString('en-US',{useGrouping:n>9999});
const pic=a=>{PICS.push(a);return`<canvas width="1000" height="750" data-ink="${PICS.length-1}"></canvas>`};
const line1=(o,t,on)=>`<div class="row${on?' hot':''}">${face(o.x)}<div>${nm(o.x)}<small>${t}</small></div><span class="n">${o.pt?'+'+o.pt:'0'}</span></div>`;
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const TL=[[0,'قلم','<path d="M4 20l1-5L16 4l4 4L9 19z"/>'],[9,'سطل يملى باللون','<path d="M5 12l8-8 7 7-8 8a2 2 0 0 1-3 0l-4-4a2 2 0 0 1 0-3zM5 12h14M9 3l4 4"/><path d="M21 16c1 1.6 1.4 2.4 1.4 3a1.4 1.4 0 0 1-2.8 0c0-.6.4-1.4 1.4-3z" fill="currentColor"/>'],[-1,'ممحاة','<path d="M4 15L14 5l6 6-9 9H8zM9 10l6 6M11 20h9"/>'],[1,'خط مستقيم','<path d="M4 20L20 4"/>'],[7,'سهم','<path d="M4 20L20 4M11 4h9v9"/>'],[2,'مربع','<rect x="4" y="5" width="16" height="14"/>'],[3,'دائرة','<circle cx="12" cy="12" r="8.500"/>'],[4,'مثلث','<path d="M12 4l9 16H3z"/>'],[5,'نجمة','<path d="M12 3l2.700 6 6.300.600-4.800 4.200 1.500 6.200L12 16.700 6.300 20l1.500-6.200L3 9.600 9.300 9z"/>'],[6,'قلب','<path d="M12 20C2 13 4 5 8.500 5 11 5 12 8 12 8s1-3 3.500-3C20 5 22 13 12 20z"/>']];
const TOOLS=()=>`<div class="tools tk">${TL.map(([k,n,p])=>`<button data-tool="${k}" aria-label="${n}">${ic(p)}</button>`).join('')}</div><div class="tools cl">${COL.map((c,i)=>`<button data-col="${i}" style="background:${c}" aria-label="لون ${i+1}"></button>`).join('')}</div><div class="tools">${['رفيع','وسط','عريض'].map((t,i)=>`<button data-wid="${i}">${t}</button>`).join('')}<button data-l="solid" id="sld">شكل مليان</button><button class="quiet" data-l="undo">تراجع</button><button class="quiet" data-l="clear" data-sure="تمسح الكل؟">امسح الكل</button></div>`;
// نص دائرة على الموجة: الهدف والمؤشرات
const pol=(v,R)=>{const a=Math.PI*(1-v/100);return[(100+R*Math.cos(a)).toFixed(1),(104-R*Math.sin(a)).toFixed(1)]};
const wedge=(a,b,c)=>{a=Math.max(0,a);b=Math.min(100,b);const[x1,y1]=pol(a,92),[x2,y2]=pol(b,92);return`<path d="M100 104L${x1} ${y1}A92 92 0 0 1 ${x2} ${y2}z" fill="${c}"/>`};
const dial=(e,t,marks=[],live)=>`<div class="wv"><svg viewBox="0 0 200 112" aria-hidden="true"><path d="M4 104a96 96 0 0 1 192 0z" fill="#efe8dc"/>${t==null?'':wedge(t-26,t+26,'#cfd8dc')+wedge(t-18,t+18,'#e0c083')+wedge(t-10,t+10,'#d6936a')+wedge(t-4,t+4,'#b9554a')}${marks.map(v=>{const[x,y]=pol(v,84);return`<path d="M100 104L${x} ${y}" stroke="#33302c" stroke-width="2" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="4" fill="#33302c"/>`}).join('')}${live?'<g id="ndl" transform="rotate(0 100 104)"><path d="M100 104V20" stroke="#33302c" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="20" r="6" fill="#b9554a"/></g>':''}<circle cx="100" cy="104" r="9" fill="#33302c"/></svg><div class="ends"><b>${esc(e[0])}</b><b>${esc(e[1])}</b></div></div>`;
const fb=l=>l?l[0]===4?`<div class="msg ${l[1]?'ok':'no'}">انضاف ${l[1]} من ${l[2]}${l[3].length?'. ما انحسبت: '+l[3].map(esc).join('، '):''}</div>`:`<div class="msg ${l[0]===1?'ok':l[0]?'info':'no'}">${['«'+esc(l[1])+'» مو بالقائمة',esc(l[1])+' صح!','«'+esc(l[1])+'» يحتمل أكثر من جواب، اكتب الاسم كامل',esc(l[1])+' انكتب قبل'][l[0]]}</div>`:'';
const ROLE={w:['الذيب','كل ليلة تختار واحد تاكله. بالنهار سوّ نفسك بريء.','🐺'],d:['الطبيب','كل ليلة تحمي واحد من الذيب، وتقدر تحمي نفسك.','💉'],s:['العرّاف','كل ليلة تكشف واحد: ذيب ولا لا.','🔮'],v:['من أهل الديرة','ما عندك قوة، بس عندك صوتك. اكشف الذيب بالنقاش.','🏠']};
const TN={25:'مشهور',50:'متوسط',80:'نادر'};
const R={
quip(v,g){const q=`<div class="paper q">${esc(v.q)}</div>`;
  if(g.ph==='write')return[q,v.my?wait('ردك: '+esc(v.my)):g.inA?`<p>اكتب رد يضحكهم. ما أحد بيعرف إنه لك لين تخلصون تصويت.</p>${form('اكتب ردك','أرسل',80)}`:'',''];
  if(g.ph==='vote')return[q,v.v?wait('وصل صوتك'):g.inA?`<h2>أي رد أقوى؟</h2><div class="opts" style="margin-top:12px">${v.o.map(o=>`<button data-a='{"i":${o.i}}'${o.own?' disabled':''}>${esc(o.t)}${o.own?' (ردك)':''}</button>`).join('')}</div>`:'',''];
  return[q,v.o.length?v.o.map((o,i)=>`<div class="row${!i&&o.pt?' hot':''}">${face(o.x)}<div>${esc(o.t)}<small>${nm(o.x)}</small>${o.by.length?faces(o.by):''}</div><span class="n">${o.pt?'+'+o.pt:'0'}</span></div>`).join(''):'<p>ما أحد كتب رد!</p>','']},
wave(v,g){
  if(g.ph==='hint')return['',v.mine?dial(v.e,v.t)+`<h2>وين السهم؟ عطهم تلميح</h2><p>قل شي يطيح بهالمكان بالضبط بين «${esc(v.e[0])}» و«${esc(v.e[1])}». بدون أرقام.</p>${form('تلميحك')}`:dial(v.e,null)+`<div class="paper mid">${face(v.dr)}<h2>${nm(v.dr)} يفكر بتلميح</h2></div>`,''];
  const h=`<div class="paper mid"><p class="meta" style="margin:0">تلميح ${nm(v.dr)}</p><div class="huge">${esc(v.h||'ما كتب شي')}</div></div>`;
  if(g.ph==='pick')return[h,v.mine?dial(v.e,v.t)+'<p style="margin-top:12px">لا تعلمهم، ولا بعيونك!</p>':v.my!=null?dial(v.e,null,[v.my])+wait('وصل اختيارك'):g.inA?dial(v.e,null,[],1)+`<input type="range" id="rg" min="0" max="100" value="50" dir="ltr" aria-label="مكان المؤشر بين ${esc(v.e[0])} و${esc(v.e[1])}"><div class="fine"><button data-l="wvs" data-i="-1" aria-label="شوي يسار">◀</button><button class="pri" data-l="wv">هنا</button><button data-l="wvs" data-i="1" aria-label="شوي يمين">▶</button></div>`:'',''];
  return[h,dial(v.e,v.t,v.res.filter(o=>o.v!=null).map(o=>o.v))+v.res.map((o,i)=>line1(o,o.v==null?'ما اختار':o.pt===100?'بالمنتصف!':'فرق '+Math.abs(o.v-v.t),!i&&o.pt)).join('')+(v.h?line1({x:v.dr,pt:v.gp},'صاحب التلميح، ياخذ متوسط نقاطكم'):''),'']},
fake(v,g){const w=`<div class="paper mid" style="padding:14px"><p class="meta" style="margin:0">${esc(v.c)}</p><h2>${v.f?'أنت المزيف! ما تعرف الكلمة':v.w?esc(v.w):'جولة شغالة'}</h2></div>`,leg=`<div class="leg">${v.leg.map(([x,c])=>`<span${x===v.tx?' class="on"':''}><i style="background:${COL[c]}"></i>${esc(P(x).n)}</span>`).join('')}</div>`;
  if(g.ph[0]==='t')return[w,(v.mine?`<h2>دورك: خط واحد بس</h2><p>${v.f?'خمّن وش يرسمون وزد خط ما يفضحك.':'ارسم خط يبيّن إنك تعرفها، بس لا توضحها للمزيف.'}</p>`:`<h2>${v.i} من ${v.N}: دور ${nm(v.tx)}</h2>`)+`<canvas id="cv" width="1000" height="750"${v.mine?' class="dr"':''} data-r="${g.r}-${v.i}" style="margin-top:8px"></canvas>${v.mine?'<button class="wide pri" data-l="fk" style="margin-top:12px">اعتمد الخط</button><p class="soft" style="margin-top:8px">ما عجبك؟ ارسم مرة ثانية وينمسح اللي قبله.</p>':''}`,leg];
  if(g.ph==='vote')return[w,pic(v.st)+(v.my?wait('شكيت في '+nm(v.my)):g.inA?`<h2 style="margin:14px 0 10px">مين المزيف؟</h2>${canVote(v.can)}`:''),leg];
  if(g.ph==='guess')return['',`<div class="paper mid">${face(v.odd)}<h2>كشفتوا ${nm(v.odd)}!</h2><p>${v.odd===V.me?'عندك فرصة وحدة: خمّن الكلمة وخذ 100.':'عنده فرصة أخيرة يخمن الكلمة.'}</p>${v.odd===V.me&&!v.g?form('وش الكلمة؟','خمّن',30):''}</div>${pic(v.st)}`,''];
  return['',`<div class="paper mid">${face(v.odd)}<h2>المزيف: ${nm(v.odd)}</h2><p>الكلمة كانت <b>${esc(v.w)}</b>. ${v.caught?(v.gok?'انكشف، بس عرف الكلمة!':v.g?`انكشف، وخمّن «${esc(v.g)}» غلط.`:'انكشف!'):'ونجا منكم!'}</p></div>${pic(v.st)}`+v.res.map((o,i)=>line1(o,o.v?'شك في '+nm(o.v):'ما صوّت',!i&&o.pt)).join(''),leg]},
hint(v,g){const w=`<div class="paper mid">${v.w?`<p class="meta" style="margin:0">الكلمة</p><div class="huge">${esc(v.w)}</div>`:`${face(v.dr)}<h2>أنت اللي بتخمّن</h2>`}</div>`,L=v.h.length?`<div class="pills big">${v.h.map(o=>`<span${o.cut?' class="cut"':''}>${esc(o.t)}<small>${nm(o.x)}</small></span>`).join('')}</div>`:'';
  if(g.ph==='write')return[w,v.mine?'<p>ربعك يكتبون لك تلميحات. اللي يتشابه منها ينشال.</p>':v.my?wait('تلميحك: '+esc(v.my)):g.inA?`<p>ساعد ${nm(v.dr)} بكلمة وحدة ما يفكر فيها غيرك. لو تشابهت مع أحد تنشالون الاثنين.</p>${form('كلمة وحدة','أرسل',20)}`:'',v.bad?`<div class="msg no">${v.bad===1?'كلمة وحدة بس، بدون مسافات.':'هذي نفس الكلمة أو جزء منها، اكتب غيرها.'}</div>`:''];
  if(g.ph==='guess')return[w,L+(v.cut?`<p class="soft" style="margin-top:12px">انشالت التلميحات المتشابهة (${v.cut}).</p>`:'')+(v.mine?(v.no.length?`<div class="msg no">«${esc(v.no[0])}» مو هي. باقي محاولة وحدة.</div>`:'')+form('وش الكلمة؟','خمّن',30)+'<button class="quiet" data-a=\'{"no":1}\' style="margin-top:10px">ما أدري، كمّلوا</button>':`<p style="margin-top:14px">${nm(v.dr)} يخمّن…${v.no.length?` جرّب «${esc(v.no[0])}» وغلط.`:''}</p>`),''];
  return[`<div class="paper mid"><p class="meta" style="margin:0">الكلمة</p><div class="huge">${esc(v.w)}</div><h2>${v.ok?nm(v.dr)+' عرفها! +'+v.pt:v.h.length&&v.h.some(o=>!o.cut)?nm(v.dr)+' ما عرفها':'ما بقى ولا تلميح!'}</h2>${v.ok?'<p>وكل تلميح ما انشال أخذ صاحبه 40.</p>':v.no.length?`<p>خمّن: ${v.no.map(esc).join('، ')}</p>`:''}</div>`,L,'']},
bid(v,g){const q=`<div class="paper q"><p class="meta" style="margin:0">${esc(v.c)} · عدد الأجوبة: ${v.mx}</p>${esc(v.q)}</div>`;
  if(g.ph==='bid')return[q,v.my?wait('زايدت بـ '+v.my):g.inA?`<h2>كم جواب تقدر تجيب؟</h2><p>الأعلى لازم يثبتها ويكسب 20 على كل جواب، ولو ما كمّلها ما ياخذ شي.</p><div class="step"><button class="s5" data-l="bd" data-i="-5">−5</button><button data-l="bd" data-i="-1" aria-label="نقّص">−</button><output id="bn">3</output><button data-l="bd" data-i="1" aria-label="زوّد">+</button><button class="s5" data-l="bd" data-i="5">+5</button></div><button class="wide pri" data-l="bs">زايد</button>`:'',''];
  const h=`<div class="paper mid">${face(v.w)}<h2>${nm(v.w)} قال: ${v.n} أجوبة</h2></div>`;
  if(g.ph==='bet')return[q+h,v.mine?'<p>جهّز نفسك، ربعك يراهنون عليك.</p>':v.bt>=0?wait(v.bt?'قلت: يقدر':'قلت: ما يقدر'):g.inA?`<div class="two"><button class="y" data-a='{"i":1}'>يقدر</button><button class="n" data-a='{"i":0}'>ما يقدر</button></div>`:'',''];
  if(g.ph==='go')return[q,(v.mine?form('جواب، أو أكثر بينها فاصلة','أضف',200)+'<button class="quiet" data-a=\'{"no":1}\' data-sure style="margin-top:10px">استسلم</button>':h),`<div class="huge" style="text-align:center;margin-top:12px">${v.f.length} من ${v.n}</div>${fb(v.last)}<div class="pills">${v.f.slice().reverse().map(t=>`<span>${esc(t)}</span>`).join('')}</div><p class="soft" style="margin-top:12px">يقدر: ${v.yes} · ما يقدر: ${v.nob}</p>`];
  return[q,v.w?`<div class="paper mid">${face(v.w)}<h2>${v.ok?nm(v.w)+' قدها وقدود!':nm(v.w)+' ما كمّلها'}</h2><p>جاب ${v.f.length} من ${v.n}.</p></div>`+v.res.map((o,i)=>line1(o,(o.b?'زايد بـ '+o.b:'ما زايد')+(o.i<0?'':o.i?' · راهن إنه يقدر':' · راهن إنه ما يقدر'),!i&&o.pt)).join(''):'<p>ما أحد زايد!</p>',`<details class="all"><summary>كل الأجوبة (${v.mx})</summary>${v.all.map(o=>`<div class="row${o.ok?' hot':''}"><div>${esc(o.t)}</div></div>`).join('')}</details>`]},
wolf(v,g){const ro=v.r?ROLE[v.r]:null,k=g.ph[0],who=`<div class="ppl">${v.al.map(x=>pp({...P(x),on:true})).join('')}</div>`;
  const mine=ro?`<details class="all sec"><summary>دورك (اضغط تشوفه)</summary><div class="paper"><b>${ro[2]} ${ro[0]}</b><p>${ro[1]}</p>${v.pals.length?`<p>ربعك الذيابة: ${names(v.pals)}</p>`:''}${v.seen.length?`<p>${v.seen.map(([x,w])=>nm(x)+': '+(w?'ذيب!':'بريء')).join('، ')}</p>`:''}</div></details>`:'';
  const all=v.all?`<h3>الأدوار</h3>${v.all.map(([x,r,a])=>{const p=v.pt&&(v.pt.find(o=>o[0]===x)||[])[1];return`<div class="row${r==='w'?' hot':''}"${a?'':' style="opacity:.65"'}>${face(x)}<div>${nm(x)}<small>${ROLE[r][2]} ${ROLE[r][0]}${a?'':' · طلع'}</small></div>${v.pt?`<span class="n">${p?'+'+p:'0'}</span>`:''}</div>`}).join('')}`:'';
  if(k==='s')return['',`<div class="paper mid"><div class="emo">${v.win==='w'?'🐺':v.win?'🏠':'🌙'}</div><h2>${v.win==='w'?'الذيب أكل الديرة!':v.win?'أهل الديرة كشفوا الذيب!':'انتهت بدون فايز'}</h2></div>${v.log.length?`<h3>وش صار</h3>${v.log.map(([x,t,n])=>`<div class="row">${face(x)}<div>${nm(x)}<small>${t==='n'?'أكله الذيب، ليلة '+n:'طردوه بالتصويت، يوم '+n}</small></div></div>`).join('')}`:''}${all}`,''];
  if(!v.r)return['','<div class="paper"><h2>اللعبة شغالة</h2><p>بتدخل معهم المرة الجاية.</p></div>',''];
  if(g.ph==='role')return['',`<p>لا تخلي أحد يشوف جوالك.</p><div class="paper mid"><div class="emo">${ro[2]}</div><h2>أنت ${ro[0]}</h2><p>${ro[1]}</p>${v.pals.length?`<p><b>معك: ${names(v.pals)}</b></p>`:''}</div><p class="soft">بينكم ${v.nw===1?'ذيب واحد':v.nw===2?'ذيبين':v.nw+' ذيابة'}، وطبيب، وعرّاف.</p>${okd()?wait('جاهز'):'<button class="wide pri" data-a=\'{"ok":1}\'>عرفت دوري</button>'}`,''];
  if(k==='r')return['',`<div class="paper mid">${v.out?face(v.out)+`<h2>طردتوا ${nm(v.out)}</h2><p>وكان ${ROLE[v.or][0]} ${ROLE[v.or][2]}</p>`:'<h2>ما اتفقتوا على أحد</h2><p>الكل باقي.</p>'}</div>${v.dead?'':okd()?wait('تمام'):'<button class="wide pri" data-a=\'{"ok":1}\'>ننام</button>'}`,v.dead?all:''];
  if(k==='t')return['',`<div class="paper mid"><p class="meta" style="margin:0">صباح اليوم ${v.day}</p>${v.out?face(v.out)+`<h2>الذيب أكل ${nm(v.out)}</h2>`:`<h2>ما مات أحد الليلة</h2><p>${v.saved?'الطبيب أنقذ واحد!':'الذيب ما أكل.'}</p>`}</div><p><b>تناقشوا:</b> مين الذيب؟ وإذا خلصتوا الهوست يفتح التصويت.</p>${who}`,v.dead?all:mine];
  if(v.dead)return['',`<div class="paper mid">${face(V.me)}<h2>${V.me===v.out&&k==='n'?'طلعت من اللعبة':'أنت برا اللعبة'}</h2><p>تفرج واسكت، لا تعلمهم شي!</p></div>`,all];
  if(k==='n'){const t={w:'مين تاكل الليلة؟',d:'مين تحمي الليلة؟',s:'مين تبي تكشف؟',v:'مين تشك فيه؟'}[v.r];return['',`<p class="meta">الليلة ${v.day} 🌙 الكل ساكت، وكل واحد يختار من جواله</p>${v.k?wait('تم، '+nm(v.k)):`<h2 style="margin-bottom:12px">${t}</h2>${v.r==='v'?'<p class="soft">اختيارك ما يأثر، بس عشان ما أحد يعرف إنك من أهل الديرة.</p>':''}${canVote(v.can)}`}`,mine]}
  return['',`<h2 style="margin-bottom:12px">مين نطرد؟</h2>${v.k?wait(v.k<0?'ما صوّتت لأحد':'صوّتت ضد '+nm(v.k)):canVote(v.can)+'<button class="wide" data-a=\'{"x":0}\' style="margin-top:12px">ما أطرد أحد</button>'}`,mine]},
race(v,g){const q=`<div class="paper q"><p class="meta" style="margin:0">${esc(v.c)}</p>${esc(v.q)}</div>`;
  if(g.ph==='write'){return[q,g.inA?form('جواب، أو أكثر بينها فاصلة','أضف',200):'',fb(v.last)+(v.my.length?`<div class="pills">${v.my.slice().reverse().map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:'')+`<h3>السباق</h3><div class="ppl">${v.cnt.slice().sort((a,b)=>b[1]-a[1]).map(([x,n])=>pp({...P(x),on:true},`<i>${n}</i>`)).join('')}</div>`]}
  return[q,v.res.map((o,i)=>line1(o,o.n?o.n+' من '+v.n:'ما كتب شي صح',i===0&&o.pt)).join('')+`<details class="all" open><summary>كل الأجوبة (${v.n})</summary>${v.all.map(o=>`<div class="row"${o.by.length?'':' style="opacity:.6"'}><div>${esc(o.t)}${o.by.length===1?'<small>لحاله، دبل</small>':''}</div><span class="n">${faces(o.by)}</span></div>`).join('')}</details>`,'']},
emoji(v,g){const q=`<div class="paper mid"><p class="meta" style="margin:0">${esc(v.k)}</p><div class="emo">${v.e}</div></div>`;
  if(g.ph==='write')return[q+(v.tip&&!v.iHit?`<div class="msg info">مساعدة: يبدأ بحرف «${esc(v.tip[0])}»، وحروفه ${v.tip[1]}</div>`:''),v.iHit?`<h2>صح! ${esc(v.a)}</h2>`:g.inA?form('وش هو؟','خمّن',30):'',(v.no&&!v.iHit?`<div class="msg ${v.near?'info':'no'}">«${esc(v.no)}» ${v.near?'قريبة مرة!':'مو هي'}</div>`:'')+(v.hit.length?`<p style="margin-top:12px">فكّها: ${names(v.hit)}</p>`:'')];
  return[q,`<h2>${esc(v.a)}</h2>${v.hit.length?v.hit.map((x,i)=>line1({x,pt:[100,80,65,50,40][i]||30},i?'':'الأسرع',!i)).join(''):'<p>ما أحد فكّها!</p>'}`,'']},
clue(v,g){const q=`<ol class="clues">${v.c.map((t,i)=>`<li${i===v.c.length-1&&g.ph!=='show'?' class="new"':''}><span>${i+1}</span>${esc(t)}</li>`).join('')}</ol>`;
  if(g.ph==='write')return[q,v.my?`<h2>صح! ${esc(v.a)}</h2><p>عرفته من الدليل ${v.my}، لك ${[100,80,60,40,20][v.my-1]}.</p>`:!g.inA?'':v.lk?`<div class="msg no">«${esc(v.no)}» مو صح. ${v.n<5?'جرّب مع الدليل الجاي.':'كان آخر دليل.'}</div>`:`<p class="soft">الجواب الحين بـ ${[100,80,60,40,20][v.n-1]} نقطة</p>`+form('وش أو مين هو؟','جاوب',30),v.hit.length?`<p style="margin-top:12px">عرفوه: ${names(v.hit.map(o=>o.x))}</p>`:''];
  return[`<div class="paper mid"><p class="meta" style="margin:0">الجواب</p><h2>${esc(v.a)}</h2></div>`,v.hit.length?v.hit.map((o,i)=>line1(o,'من الدليل '+o.n,!i)).join(''):'<p>ما أحد عرفه!</p>',`<h3>الأدلة</h3>${q}`]},
five(v,g){const s=g.ph==='show',row=(t,m)=>`<div>${[0,1,2,3,4].map(i=>`<i class="${m?'g'+m[i]:t[i]?'on':''}">${t[i]||''}</i>`).join('')}</div>`;
  const kc={};v.t.forEach(([t,m])=>[...t].forEach((c,i)=>kc[c]=Math.max(kc[c]??0,m[i])));
  const al=v.al.length?`<div class="pills">${v.al.map(o=>`<span>${nm(o.x)}: ${o.ok?'حلّها':o.n+' من 6'}</span>`).join('')}</div>`:'';
  if(s)return[`<div class="paper mid"><p class="meta" style="margin:0">الكلمة</p><div class="wd">${row(v.w,[2,2,2,2,2])}</div></div>`,v.al.map((o,i)=>`<div class="row${!i&&o.pt?' hot':''}">${face(o.x)}<div>${nm(o.x)}<small>${o.ok?(o.n===1?'من أول محاولة':'بعد '+o.n+' محاولات'):o.n?'ما حلّها':'ما حاول'}</small></div><span class="gm">${o.m.map(m=>`<b>${m.map(k=>`<i class="g${k}"></i>`).join('')}</b>`).join('')}</span><span class="n">${o.pt?'+'+o.pt:'0'}</span></div>`).join(''),''];
  const left=6-v.t.length,grid=`<div class="wd">${v.t.map(([t,m])=>row(t,m)).join('')}${!v.end&&g.inA?row(typed)+Array(Math.max(0,left-1)).fill(row('')).join(''):''}</div>`;
  if(v.end)return['',grid+`<div class="paper mid"><h2>${v.win?'صح عليك!':'الكلمة: '+esc(v.w)}</h2><p>ننتظر الباقين.</p></div>`,al];
  return['',g.inA?grid+`<div class="kb">${[...'ضصثقفغعهخحجدشسيبلاتنمكطذرةوزظ'].map(c=>`<button data-l="fkey" data-i="${c}" class="${c in kc?'g'+kc[c]:''}">${c}</button>`).join('')}<button data-l="fdel" aria-label="امسح حرف">⌫</button></div><button class="wide pri" data-l="fgo"${typed.length<5?' disabled':''}>تأكيد</button>`:'<p>بتدخل معهم الجولة الجاية.</p>',al]},
four(v,g){const s=g.ph==='show',grp=([i,t,w])=>`<div class="fg k${i}"><b>${esc(t)}</b><span>${w.map(esc).join('، ')}</span></div>`;
  if(s)return['',v.al.map((o,i)=>line1(o,`${o.n} من 4 مجموعات`+(o.i===0?' · الأسرع':''),!i&&o.pt)).join(''),`<h3>المجموعات</h3>${v.all.map(grp).join('')}`];
  const al=v.al.length?`<div class="pills">${v.al.map(o=>`<span>${nm(o.x)}: ${o.n} من 4</span>`).join('')}</div>`:'';
  sel=sel.filter(i=>v.o.some(o=>o[0]===i));
  const top=v.f.map(grp).join('');
  if(v.end)return[top,`<div class="paper mid"><h2>${v.win?'كملت الأربع!':'خلصت غلطاتك'}</h2><p>ننتظر الباقين.</p></div>`,al];
  if(!g.inA)return['','<p>بتدخل معهم الجولة الجاية.</p>',al];
  return[top,`<div class="g16w">${v.o.map(([i,w])=>`<button data-l="fsel" data-i="${i}" aria-pressed="${sel.includes(i)}">${esc(w)}</button>`).join('')}</div>${v.l===0||v.l===1?`<div class="msg ${v.l?'info':'no'}">${v.l?'ثلاث منها صح، وباقي وحدة':'مو مجموعة'}</div>`:''}<p class="soft">باقي لك ${4-v.m} ${4-v.m===1?'غلطة':'غلطات'}</p><button class="wide pri" data-l="fsend"${sel.length<4?' disabled':''}>تأكيد</button>`,al]},
dice(v,g){const D=(n,h)=>`<svg class="die${h?' hit':''}" viewBox="0 0 40 40" role="img" aria-label="${n}"><rect x="2" y="2" width="36" height="36" rx="9"/>${({1:[[20,20]],2:[[12,12],[28,28]],3:[[11,11],[20,20],[29,29]],4:[[12,12],[28,12],[12,28],[28,28]],5:[[11,11],[29,11],[20,20],[11,29],[29,29]],6:[[12,10],[28,10],[12,20],[28,20],[12,30],[28,30]]})[n].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6"/>`).join('')}</svg>`;
  const say=b=>`<span class="say"><b>${b.c}</b> × ${D(b.f)}</span>`;
  if(g.ph==='show')return[`<div class="paper mid"><p class="meta" style="margin:0">${nm(v.b.x)} قال</p>${say(v.b)}<h2>الموجود: ${v.n}</h2><p>${nm(v.by)} قال كذاب، و${v.win===v.by?'طلع معه حق':'طلع كلام '+nm(v.b.x)+' صح'}.</p></div>`,v.all.map((o,i)=>`<div class="row${!i?' hot':''}">${face(o.x)}<div>${nm(o.x)}<small class="hand">${o.h.map(n=>D(n,n===v.b.f)).join('')}</small></div><span class="n">${o.pt?'+'+o.pt:'0'}</span></div>`).join(''),''];
  const L=v.low;if(!rb||!(rb.c>L.c||rb.c===L.c&&rb.f>=L.f||!v.b))rb={...L};if(rb.c>v.mx)rb.c=v.mx;
  const top=(v.b?`<div class="paper mid"><p class="meta" style="margin:0">آخر كلام: ${nm(v.b.x)}</p>${say(v.b)}</div>`:`<div class="paper mid"><h2>${v.me?'أنت تبدأ':nm(v.now)+' يبدأ'}</h2><p>على الطاولة ${v.mx} نرد.</p></div>`)+(v.my.length?`<h3>نرودك</h3><div class="hand mine">${v.my.map(n=>D(n,v.b&&n===v.b.f)).join('')}</div>`:'');
  const ok=v.low.c<=v.mx,okb=!v.b||rb.c>v.b.c||rb.c===v.b.c&&rb.f>v.b.f;
  return[top,v.me?(v.b?`<button class="wide n" data-a='{"no":1}'>كذاب!</button>`:'')+(ok?`<h3>${v.b?'أو ارفع':'كم نرد، ومن أي رقم؟'}</h3><div class="step"><button data-l="dc" data-i="-1" aria-label="نقّص">−</button><output>${rb.c}</output><button data-l="dc" data-i="1" aria-label="زوّد">+</button></div><div class="fcs">${[1,2,3,4,5,6].map(n=>`<button data-l="df" data-i="${n}" aria-pressed="${rb.f===n}">${D(n)}</button>`).join('')}</div>${okb?'':`<p class="soft">لازم يكون العدد أعلى، أو نفس العدد ورقم أكبر.</p>`}<button class="wide pri" data-l="dgo"${okb?'':' disabled'}>قل ${rb.c} × ${rb.f}</button>`:''):`<div class="row hot">${face(v.now)}<div>الدور على ${nm(v.now)}</div></div>`,v.log.length?`<p class="soft" style="margin-top:12px">قبلها: ${v.log.map(b=>nm(b.x)+' '+b.c+' × '+b.f).join('، ')}</p>`:'']},
quiz(v,g){const q=`<div class="paper q">${esc(v.q)}</div>`,s=g.ph==='show';
  const o=`<div class="opts">${v.o.map((t,i)=>`<button data-a='{"i":${i}}'${s||v.my>=0||!g.inA?' disabled':''} class="${s&&i===v.a?'rt':i===v.my?(s?'wr':'me2'):''}">${esc(t)}</button>`).join('')}</div>`;
  return[q,s?o+v.res.map((r,i)=>line1(r,r.i<0?'ما جاوب':esc(v.o[r.i]),!i&&r.pt)).join(''):o,!s&&v.my>=0?'<p class="soft" style="margin-top:12px">وصل جوابك، ننتظر الباقين.</p>':'']},
ihj(v,g){const L=`<div class="paper mid" style="padding:12px"><p class="meta" style="margin:0">الحرف</p><div class="huge" style="color:var(--c)">${v.l}</div></div>`;
  if(g.ph==='write')return[L,v.sent?wait('وصلت أجوبتك'):g.inA?`<form data-f="ihj" class="ihj">${v.ct.map((c,i)=>`<label for="h${i}">${c}</label><input id="h${i}" data-h="${i}" maxlength="25" autocomplete="off" enterkeyhint="${i<4?'next':'send'}">`).join('')}<button class="pri wide">خلصت</button></form>`:'',v.first?`<div class="msg info">${nm(v.first)} كمّل الخمس! ${v.sent?'':'استعجل.'}</div>`:v.sent?'':'<p class="soft" style="margin-top:10px">اللي ما تعرفه خله فاضي. أول واحد يكمّل الخمس يخلي للباقين 20 ثانية.</p>'];
  const cell=(o,c)=>{const no=o.t&&(o.w||o.bad),own=o.x===V.me,sh=g.ph==='show';return`<button class="ans${no?' cut':''}${o.mine?' on':''}" data-a='${JSON.stringify({x:o.x,c})}'${sh||own||!o.t||o.w||!g.inA?' disabled':''}>${face(o.x)}<span><b>${esc(o.t||'—')}</b><small>${nm(o.x)}${o.w?' · مو على الحرف':sh?(o.bad?' · انشال':''):o.n?` · ${o.n} معترض`:''}</small></span>${sh?`<i>${o.pt}</i>`:''}</button>`};
  const T=v.rows.map((l,c)=>`<h3>${v.ct[c]}</h3><div class="anss">${l.map(o=>cell(o,c)).join('')}</div>`).join('');
  if(g.ph==='check')return[L,'<p>فيه جواب ما يمشي؟ اضغط عليه وتعترض. إذا اعترض نصكم ينشال.</p>'+T,g.inA?(okd()?'<p class="soft" style="margin-top:14px">ننتظر الباقين. تقدر تعترض للحين.</p>':`<button class="pri wide" data-a='{"done":1}' style="margin-top:16px">خلصت مراجعة</button>`):''];
  return[L,v.res.map((o,i)=>line1(o,o.k+' من 5',!i&&o.pt)).join('')+T,'']},
tf(v,g){const q=`<div class="paper q">${esc(v.q)}</div>`;
  if(g.ph==='pick')return[q,v.my>=0?wait('قلت: '+(v.my?'صح':'خطأ')):g.inA?`<div class="two"><button class="y" data-a='{"i":1}'>صح</button><button class="n" data-a='{"i":0}'>خطأ</button></div>`:'',''];
  return[q,`<h2>${v.a?'صح':'خطأ'}</h2>${v.more?`<p>${esc(v.more)}</p>`:''}`+v.res.map((o,i)=>line1(o,o.i<0?'ما جاوب':'قال '+(o.i?'صح':'خطأ'),!i&&o.pt)).join(''),'']},
near(v,g){const q=`<div class="paper q">${esc(v.q)}</div>`;
  if(g.ph==='write')return[q,v.my!=null?wait('توقعك: '+num(v.my)+' '+v.u):g.inA?form('اكتب رقم'+(v.u?' ('+v.u+')':''),'أرسل',14).replace('<input','<input inputmode="decimal"'):'',''];
  return[q,`<div class="huge" style="color:var(--c)">${num(v.a)} <small style="font-size:18px">${v.u}</small></div>`+v.res.map((o,i)=>line1(o,o.v==null?'ما جاوب':o.v===v.a?num(o.v)+' · بالضبط!':num(o.v)+' · فرق '+num(+Math.abs(o.v-v.a).toFixed(1)),!i&&o.pt)).join(''),'']},
order(v,g){const q=`<div class="paper q">رتّب: ${esc(v.q)}</div>`;
  if(g.ph==='pick')return[q,v.my?wait('وصل ترتيبك'):g.inA?`<div class="opts">${v.sh.map((t,i)=>{const k=seq.indexOf(i);return`<button data-l="seq" data-i="${i}"${k>=0?' class="on"':''}><span class="seqn">${k>=0?k+1:''}</span>${esc(t)}</button>`}).join('')}</div><p class="soft" style="margin-top:12px">اضغطها بالترتيب. لو غلطت اضغطها مرة ثانية تنشال.</p>${seq.length===4?'<button class="wide pri" data-l="seqs">أرسل ترتيبي</button>':''}`:'',''];
  return[q,v.a.map((t,i)=>`<div class="row"><span class="seqn" style="margin:0">${i+1}</span><div>${esc(t)}</div></div>`).join('')+'<h3>مين ضبطها؟</h3>'+v.res.map((o,i)=>line1(o,o.o.length?o.o.reduce((a,b)=>a+b,0)+' بمكانها الصح':'ما رتّب',!i&&o.pt)).join(''),'']},
know(v,g){const h=`<div class="paper mid">${face(v.h)}<h2>${v.mine?'هالجولة عليك!':'وش بيختار '+nm(v.h)+'؟'}</h2></div>`;
  if(g.ph==='vote')return[h,v.my>=0?wait((v.mine?'اخترت: ':'توقعت: ')+esc(v.o[v.my])):g.inA?`<p>${v.mine?'اختار بصدق، والباقين يتوقعون.':'توقع اختياره، مو اختيارك.'}</p><div class="two">${v.o.map((t,i)=>`<button data-a='{"i":${i}}'>${esc(t)}</button>`).join('')}</div>`:'',''];
  return[h.replace(/<h2>.*?<\/h2>/,`<h2>${v.a<0?nm(v.h)+' ما اختار!':nm(v.h)+' اختار: '+esc(v.o[v.a])}</h2>${v.hp?`<p>ربعه عرفوه: +${v.hp} له</p>`:v.a<0?'':'<p>ما أحد يعرفه!</p>'}`),v.res.map(o=>line1(o,o.i<0?'ما توقع':'توقع: '+esc(v.o[o.i]),o.pt)).join(''),'']},
tel(v,g){
  if(g.ph!=='show'){if(!g.inA)return['','<div class="paper"><h2>اللعبة شغالة</h2><p>بتدخل معهم المرة الجاية.</p></div>',''];const st=`<p class="meta">الخطوة ${v.s+1} من ${v.S}</p>`;
    if(v.sent)return[st,wait('وصلت'),''];
    if(!v.s)return[st,`<h2>اكتب جملة تضحك وتنرسم</h2><p>مثل: جمل يسوق تاكسي</p>${form('جملتك','أرسل',60)}`,''];
    if(v.dr)return[st,`<h2>ارسم: ${esc(v.pt)}</h2><canvas id="cv" width="1000" height="750" class="dr" style="margin-top:8px"></canvas>${TOOLS()}<button class="wide pri" data-l="teld" style="margin-top:12px">خلصت رسمتي</button>`,''];
    return[st,`<h2>وش هالرسمة؟</h2><div style="margin-top:8px">${pic(v.ps||[])}</div>${form('اكتب اللي تشوفه','أرسل',60)}`,'']}
  return[`<h2>دفتر ${nm(v.own)} <small class="meta">${v.b+1} من ${v.n}</small></h2>`,`<div class="book" style="margin-top:12px">${v.it.map((o,i)=>`<figure><figcaption>${face(o.x)}${i?i%2?'رسم':'خمّن':'كتب'} ${nm(o.x)}${o.l?`<b>عجبت ${o.l}</b>`:''}</figcaption>${o.s?pic(o.s):`<div class="t">${esc(o.t)}</div>`}</figure>`).join('')}</div>${v.ok===null?'':`<div class="msg ${v.ok?'ok':'info'}">${v.ok?'وصلت الجملة سليمة! +50 لكل من شارك فيها.':'الجملة ضاعت بالطريق.'}</div>`}`,
    v.mine?'<p class="soft" style="margin-top:14px">هذي لك، نشوف كم واحد تعجبه.</p>':v.can?`<button class="wide" data-a='{"lk":1}' style="margin-top:14px">عجبتني! +10 لـ ${nm(v.it[v.i-1].x)}</button>`:'<p class="soft" style="margin-top:14px">وصل إعجابك.</p>']},
nadra(v,g){const q=`<div class="paper q">${esc(v.q)}</div>`;
  if(g.ph==='write'){if(v.my)return[q,`<div class="paper"><p class="meta" style="margin:0">جوابك صح</p><div class="huge">${esc(v.my.t)}</div><p>${TN[v.my.n]}: ${v.my.n} نقطة. ولو ما أحد غيرك جابه تصير ${v.my.n+20}.</p></div>`,''];
    if(v.ask)return[q,`<h2>وش تقصد بـ «${esc(v.ask.t)}»؟</h2><div class="opts" style="margin-top:12px">${v.ask.o.map(o=>`<button data-a='{"i":${o.i}}'>${esc(o.t)}</button>`).join('')}<button class="quiet" data-a='{"i":-1}'>ولا واحد منهم</button></div>`,''];
    if(v.no.length>1)return[q,wait('خلصت محاولاتك'),''];
    return[q,g.inA?`<p>${v.no.length?`<b>«${esc(v.no[0])}» مو صح.</b> باقي لك محاولة وحدة.`:'عندك محاولتين. دوّر جواب صح ما يخطر على بال غيرك.'}</p>${form('اكتب جوابك','تأكيد')}`:'','']}
  return[q,v.res.map(o=>`<div class="row${o.pt&&o.pt[1]?' hot':''}">${face(o.x)}<div>${nm(o.x)}<small>${o.t?esc(o.t)+' · '+TN[o.pt[0]]+(o.pt[1]?' · لحاله +20':' · تكرر'):o.no.length?o.no.map(esc).join('، ')+(o.ok?' · احتسبها الهوست':' · غلط'):'ما جاوب'}</small></div><span class="n">${o.pt?'+'+(o.pt[0]+o.pt[1]):o.ok?'+50':'0'}</span>${V.host&&!o.pt&&!o.ok&&o.no.length?`<button data-a='${JSON.stringify({ok:o.x})}'>احسبها</button>`:''}</div>`).join('')
    +`<details class="all"><summary>كل الأجوبة الصحيحة (${v.all.length})</summary>${v.all.map(o=>`<div class="row${o.by.length?' hot':''}"><div>${esc(o.t)}<small>${TN[o.n]}</small></div><span class="n">${o.by.length?faces(o.by):o.n}</span></div>`).join('')}</details>`,'']},
draw(v,g){
  if(g.ph==='pick')return['',v.mine?`<div class="paper"><h2>اختر وش ترسم</h2></div><div class="opts">${v.opts.map((w,i)=>`<button data-a='{"i":${i}}'>${esc(w)}</button>`).join('')}${v.re?'':`<button class="quiet" data-a='{"re":1}'>كلمات غيرها</button>`}</div>`:`<div class="paper mid">${face(v.dr)}<h2>${nm(v.dr)} يختار كلمة</h2><p>جهّز أصابعك للكتابة.</p></div>`,''];
  if(g.ph==='show')return['',`<h2>الكلمة: ${esc(v.w)}</h2><canvas id="cv" width="1000" height="750" data-r="${g.r}s" style="margin-top:10px"></canvas><p style="margin-top:12px">${v.hit.length?'عرفها: '+names(v.hit):'ما أحد عرفها!'}</p>`,''];
  const a=v.mine?`<h2>ارسم: ${esc(v.w)}</h2>`:v.iHit?`<h2>صح! ${esc(v.w)}</h2>`:`<h2>${v.pat.map(w=>`<span class="pat">${w.map(c=>`<i>${esc(c)}</i>`).join('')}</span>`).join('')}<small style="font-size:16px;white-space:nowrap;display:inline-block">(${v.pat.map(w=>w.length).join(' + ')} حروف)</small></h2>`;
  const m=`<canvas id="cv" width="1000" height="750" data-r="${g.r}"${v.mine?' class="dr"':''} style="margin-top:8px"></canvas>`+(v.mine?TOOLS():g.inA?`<div id="gf" style="margin-top:10px">${form('وش هي؟','خمّن',30)}</div>`:'');
  const b=(v.near&&!v.iHit?`<p style="margin-top:8px"><b>«${esc(v.near)}» قريبة جدًا!</b></p>`:'')+`<div class="feed">${v.feed.slice().reverse().map(f=>`<div>${f.ok?`<b>${nm(f.x)} عرفها!</b>`:f.near?`${nm(f.x)} قريب…`:`<span class="soft">${nm(f.x)}: ${esc(f.t)}</span>`}</div>`).join('')}</div>`;
  return[a,m,b]},
lie(v,g){const q=`<div class="paper q">${esc(v.q)}</div>`;
  if(g.ph==='write')return[q,v.my?wait('كذبتك وصلت: '+esc(v.my)):g.inA?`${v.ty?`<p>المطلوب: <b>${esc(v.ty)}</b></p>`:''}<p>اكتب جواب من عندك مو صحيح، بس ينصدق. كل واحد يصدقك يعطيك 50.</p>${form('جوابك الكذاب')}`:'',v.bad&&!v.my?'<div class="msg ok">هذا الجواب الصحيح! لا تعلمهم، واكتب جواب ثاني كذاب.</div>':''];
  if(g.ph==='pick'){const mine=V.pl.find(p=>p.x===V.me)?.ok;return[q,mine?wait('اخترت'):`<p><b>واحد منها بس صحيح. أي واحد؟</b> لو جبته لك 100.</p><div class="opts">${v.opts.map((o,i)=>`<button data-a='{"i":${i}}'${o.own||!g.inA?' disabled':''}>${esc(o.t)}${o.own?' (كذبتك)':''}</button>`).join('')}</div>`,'']}
  return[q,(v.opts.some(o=>o.mine)?`<div class="msg ${v.opts.some(o=>o.mine&&o.real)?'ok':'no'}">${v.opts.some(o=>o.mine&&o.real)?'جبتها صح! +100':'انطلت عليك.'}</div>`:'')+v.opts.slice().sort((a,b)=>b.real-a.real).map(o=>`<div class="row${o.real?' hot':''}"><div>${esc(o.t)}<small>${o.real?'الجواب الصحيح':o.by.length?'كذبة '+names(o.by)+(o.pk.length?' · +'+50*o.pk.length:''):'كذبة من اللعبة'}</small></div><span class="n">${o.pk.length?faces(o.pk):''}</span></div>`).join('')+(v.more?`<p style="margin-top:12px">${esc(v.more)}</p>`:''),'']},
who(v,g){const q=`<div class="paper q">مين أكثر واحد ${esc(v.q)}؟</div>`;
  if(g.ph==='vote')return[q,v.my?wait('صوّتت لـ '+nm(v.my)):g.inA?canVote(v.can):'',''];
  const mx=v.c.length?v.c[0].n:1;return[q,(v.c.length?v.c.map(o=>`<div class="row${v.top.includes(o.x)?' hot':''}">${face(o.x)}<div style="flex:1">${nm(o.x)}<div style="height:8px;border-radius:9px;margin-top:4px;background:${v.top.includes(o.x)?'var(--dk)':'var(--c)'};width:${o.n/mx*100}%"></div></div><span class="n">${o.n}</span></div>`).join(''):'<p>ما أحد صوّت.</p>')+'<p style="margin-top:12px">الأصوات سرية. اللي صوّت مع الأغلبية أخذ 50.</p>','']},
mind(v,g){const q=`<div class="paper q">${esc(v.q)}</div>`;
  if(g.ph==='write')return[q,v.my?wait('كتبت: '+esc(v.my)):g.inA?`<p>فكّر زي الباقين.</p>${form('اكتب جوابك','أرسل',25)}`:'',''];
  return[q,(v.gr.length?v.gr.map((o,i)=>`<div class="row${o.n?' hot':''}"${V.host&&merge===i?' style="outline:3px solid var(--ink)"':''}><div>${esc(o.t)}<small>${names(o.by)}</small></div><span class="n">${o.n?'+'+o.n:'لحاله'}</span>${V.host&&v.gr.length>1?`<button data-l="merge" data-i="${i}">${merge===null?'ادمج':merge===i?'إلغاء':'هنا'}</button>`:''}</div>`).join(''):'<p>ما أحد كتب.</p>')+(V.host&&v.gr.length>1?'<p style="margin-top:12px" class="soft">لو جوابين نفس المعنى، اضغط "ادمج" على الأول ثم "هنا" على الثاني.</p>':''),'']},
flash(v,g){const[t,d]=TYPES[v.type];
  if(g.ph==='ready')return['',`<div class="mini"><div class="huge">${t}</div><p style="font-size:20px;max-width:26em">${d}</p></div>`,''];
  if(g.ph==='go')return['',v.sent?wait('وصلت نتيجتك'):g.inA?`<div id="mini" data-r="${g.r}"></div>`:'',''];
  const f=x=>x==null?'ما ضبطت':v.type==='react'?x+' مللي':v.type==='stop'?'فرق '+secs(x):v.type==='dots'?(x?'فرق '+x:'بالضبط!'):v.type==='tap'?-x+' ضغطة':v.type==='mole'?'صاد '+-x:v.type==='balloon'?'جمع '+-x:v.type==='dodge'?'صمد '+secs(-x):v.type==='hold'?'فرق '+secs(x):v.type==='bar'?(x?'بعد '+x:'بالضبط!'):secs(x);
  const n=v.type==='dots'?`<p>كانت ${dots(v.seed).length} نقطة.</p>`:v.type==='stop'?`<p>المطلوب كان ${target(v.seed)} ثواني.</p>`:'';
  return['',`<h2>${t}</h2>${n}`+v.rank.map((o,i)=>`<div class="row${i===0&&o.n?' hot':''}">${face(o.x)}<div>${nm(o.x)}<small>${f(o.v)}</small></div><span class="n">${o.n?'+'+o.n:'0'}</span></div>`).join(''),'']},
sus(v,g){const w=`<div class="paper mid"><p style="margin:0">كلمتك</p><div class="huge" style="font-size:52px">${esc(v.w)}</div></div>`;
  if(g.ph==='talk')return['',`${v.w?w:''}<p>كل واحد يوصف كلمته بصوت عالي <b>بكلمة وحدة</b>، بهالترتيب. لا تفضح نفسك، ممكن تكون أنت المشبوه!</p><div class="ppl">${v.order.map((x,i)=>pp({...P(x),on:true},`<i>${i+1}</i>`)).join('')}</div>`,''];
  if(g.ph==='vote')return['',`<h2>مين المشبوه؟</h2><p>كلمتك: ${esc(v.w)}</p>${v.my?wait('شكيت في '+nm(v.my)):g.inA?canVote(v.can):''}`,''];
  return['',`<div class="paper mid">${face(v.odd)}<h2>المشبوه: ${nm(v.odd)}</h2><p>كلمته كانت <b>${esc(v.ws[1])}</b>، والباقين <b>${esc(v.ws[0])}</b>.</p><p><b>${v.caught?'انكشف!':'نجا منكم! +150'}</b></p></div>`+v.votes.map(([a,b])=>`<div class="row${b===v.odd?' hot':''}">${face(a)}<div>${nm(a)} شك في ${nm(b)}</div></div>`).join(''),'']}
};

// ---------- تحديات برق ----------
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const target=s=>4+Math.floor(rng(s)()*4);
function dots(s){const r=rng(s),n=14+Math.floor(r()*24),o=[];for(let i=0;i<n;i++){let p,t=0;do p=[5+r()*90,6+r()*88];while(t++<60&&o.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<9));o.push(p)}return o}
const WD='مطار:مكان فيه طيارات|ثلاجة:تبرّد الأكل|شماغ:ينلبس على الراس|ملعب:مكان المباراة|دجاجة:تبيض|زرافة:رقبتها طويلة|تمساح:يعيش بالنهر وأسنانه كثيرة|برتقال:فاكهة|خيمة:بيت البر|مفتاح:يفتح الباب|سيارة:لها أربع كفرات|قهوة:تنصب بالفنجال|شاورما:تنلف بخبز|مدرسة:فيها فصول|طيارة:تطير|رمضان:شهر الصيام|نظارة:على العين|بطيخ:فاكهة صيف|مكيف:يبرّد الغرفة|كبسة:رز ولحم|سمكة:تعيش بالمويا|شمعة:تنطفي بالنفخ|جوال:فيه تطبيقات|قلعة:حصن قديم|فراشة:حشرة ملونة|ساعة:تقول لك الوقت|مظلة:تحميك من المطر|حصان:له سباق|بصلة:تدمّع العين|غواصة:تمشي تحت البحر|عنكبوت:له ثمان رجول|طماطم:حمرا بالسلطة|مسبح:نسبح فيه|كنافة:حلا بالجبن'.split('|').map(x=>x.split(':'));
function mini(el,type,seed,send){
  const r=rng(seed),T=[];let done=false;const at=(f,ms)=>T.push(setTimeout(f,ms));const fin=v=>{if(done)return;done=true;send(v)};
  const box=(h,bg)=>{el.innerHTML=`<div class="mini" style="${bg?'background:'+bg:''}">${h}</div>`;return el.firstChild};
  if(type==='react'){let t0=0;box('<div class="huge">استنى…</div>','#8d4a42');el.onpointerdown=()=>{if(done)return;const v=t0?Math.round(performance.now()-t0):null;box(`<div class="huge">${v?v+' مللي':'بدري!'}</div>`);fin(v)};
    at(()=>{if(done)return;box('<div class="huge">اضغط!</div>','#4f8a5f');requestAnimationFrame(()=>t0=performance.now())},1800+r()*3800)}
  if(type==='stop'){const g=target(seed);let t0=0,iv;const b=box(`<p>وقّف على</p><div class="huge">${g}.00</div><div class="num" id="ck" dir="ltr" style="font-size:36px">0.00</div><button class="wide pri" style="min-width:220px">ابدأ</button>`);
    b.querySelector('button').onpointerdown=e=>{if(!t0){t0=performance.now();e.target.textContent='وقّف';iv=setInterval(()=>{const s=(performance.now()-t0)/1000;$('ck').textContent=s<2?s.toFixed(2):'؟؟؟'},40);T.push(iv)}else if(performance.now()-t0>300){clearInterval(iv);fin(Math.abs(Math.round(performance.now()-t0-g*1000)))}}}
  if(type==='dots'){const d=dots(seed);el.innerHTML=`<svg class="mini" viewBox="0 0 100 100" style="display:block;max-height:60vh">${d.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" fill="#d1bb69"/>`).join('')}</svg>`;
    at(()=>{const b=box('<div class="huge">كم نقطة؟</div><form id="df"><input id="dn" type="number" inputmode="numeric" min="0" max="99" aria-label="عدد النقاط"><button class="pri">تأكيد</button></form>');$('dn').focus();
      b.querySelector('form').onsubmit=e=>{e.preventDefault();e.stopPropagation();const n=parseInt($('dn').value,10);if(n>=0)fin(Math.abs(n-d.length))}},2500)}
  if(type==='color'){const C=[['أحمر','#e0685c'],['أزرق','#6ea6e0'],['أخضر','#6fc486'],['أصفر','#e6cc62']];let i=0,pen=0,prev=-1;const t0=performance.now();
    const step=()=>{if(i>=7)return fin(Math.round(performance.now()-t0+pen));let a;do a=Math.floor(r()*4);while(a===prev);prev=a;const w=(a+1+Math.floor(r()*3))%4;
      box(`<div class="huge" style="color:${C[a][1]}">${C[w][0]}</div><div class="cols">${C.map((c,j)=>`<button data-j="${j}">${c[0]}</button>`).join('')}</div><p>${i+1} من 7</p>`).onpointerdown=e=>{const j=e.target.dataset.j;if(j==null)return;if(+j!==a){pen+=1500;snd(180);e.target.disabled=true;return}i++;snd(700);step()}};step()}
  if(type==='order'){const n=[...Array(12)].map((_,i)=>i+1);for(let i=11;i>0;i--){const j=Math.floor(r()*(i+1));[n[i],n[j]]=[n[j],n[i]]}let k=1;const t0=performance.now();
    box(`<div class="grid12">${n.map(x=>`<button data-n="${x}">${x}</button>`).join('')}</div>`).onpointerdown=e=>{const x=+e.target.dataset.n;if(!x)return;if(x!==k){snd(180);return}snd(500+k*40);e.target.style.visibility='hidden';if(++k>12)fin(Math.round(performance.now()-t0))}}
  if(type==='tap'){let n=0;const b=box('<div class="huge" id="tc">0</div><p>اضغط هنا بأسرع ما عندك</p>','#5a4a63');b.style.touchAction='none';b.onpointerdown=()=>{if(!done)$('tc').textContent=++n};at(()=>fin(n?-Math.min(n,150):null),6000)}
  if(type==='odd'){const S=['😀😃','🐶🐻','🍎🍅','🕐🕑','🐸🐢','⚽🏐','🌕🌝','🍋🍌','🚗🚙','😐😑','🌲🌳','🐭🐹'];let i=0,pen=0;const t0=performance.now();
    const step=()=>{if(i>=5)return fin(Math.round(performance.now()-t0+pen));const s=[...S.splice(Math.floor(r()*S.length),1)[0]],k=Math.floor(r()*20),f=r()<.5?0:1;
      box(`<div class="gridq">${[...Array(20)].map((_,j)=>`<button data-j="${j}">${s[j===k?1-f:f]}</button>`).join('')}</div><p>${i+1} من 5</p>`).onpointerdown=e=>{const j=e.target.dataset.j;if(j==null)return;if(+j!==k){pen+=1500;snd(180);e.target.disabled=true;return}i++;snd(700);step()}};step()}
  // أسئلة ورا بعض بأزرار: mk يرجع [الشكل، الخيارات، الجواب، كم نستنى قبل ما تطلع الخيارات]
  const R=n=>Math.floor(r()*n),mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
  const ic=(d,c)=>`<svg viewBox="0 0 24 24" width="1em" height="1em" style="transform:rotate(${d*90}deg);display:block" aria-hidden="true"><path d="M12 3l9 10h-5.5v8h-7v-8H3z" fill="${c}"/></svg>`;
  const near=(v,D,min=0)=>{const O=[v];while(O.length<4){const x=v+D[R(D.length)];if(x>=min&&!O.includes(x))O.push(x)}return O.sort((x,y)=>x-y)};
  const asks=(n,mk,cls='cols')=>{let i=0,pen=0,t=performance.now(),lost=0;const step=()=>{if(i>=n)return fin(Math.round(performance.now()-t-lost+pen));const[h,O,v,pre]=mk(i);
      const put=()=>{if(done)return;box(`${h}<div class="${cls}">${O.map(o=>{const[k,l]=Array.isArray(o)?o:[o,o];return`<button data-j="${k}">${l}</button>`}).join('')}</div><p>${i+1} من ${n}</p>`).onpointerdown=e=>{const b=e.target.closest('[data-j]');if(!b||b.disabled||done)return;if(b.dataset.j!==String(v)){pen+=1500;snd(180);b.disabled=true;return}i++;snd(700);step()}};
      if(pre){box(pre);lost+=2600;at(put,2600)}else put()};step()};
  if(type==='math'){const L=mix(['+','−','×','÷',['×','÷'][R(2)]]);
    asks(5,i=>{const o=L[i];let a,b,v;if(o==='×'){a=2+R(8);b=3+R(7);v=a*b}else if(o==='÷'){b=2+R(8);v=2+R(9);a=b*v}else if(o==='+'){a=6+R(40);b=5+R(30);v=a+b}else{b=4+R(20);v=3+R(25);a=v+b}
      return[`<div class="huge" dir="ltr">${a} ${o} ${b}</div>`,near(v,o==='×'?[-a,a,-b,b,-1,1,2,-2,10]:o==='÷'?[-3,-2,-1,1,2,3]:[-10,-3,-2,-1,1,2,3,10],1),v]})}
  if(type==='miss')asks(3,()=>{const n=mix([...Array(15)].map((_,i)=>i+1)),v=n.pop();return[`<div class="emg nu">${n.map(x=>`<span>${x}</span>`).join('')}</div>`,[v,...n.slice(0,3)].sort((a,b)=>a-b),v]});
  if(type==='count'){const S=mix(['🍎🍓','⚽🏀','🐱🐶','🌙⭐','🚗🚕','🌹🌻','🍕🍔','🐟🐙']);asks(3,i=>{const[a,b]=[...S[i]],v=6+R(9);return[`<p>كم ${a}؟</p><div class="emg">${mix([...Array(25)].map((_,k)=>k<v?a:b)).map(x=>`<span>${x}</span>`).join('')}</div>`,near(v,[-3,-2,-1,1,2,3],1),v]})}
  if(type==='gone'){const S=mix([...'🍎🚗⚽🐱🌙🎈🔑🎸🐟☂🍕🌹🚀⏰🎁🦋🍌🐪🧢💡🏆🥁🍩🐢🔔🧲🪁'].filter(x=>x!=='☂'));let k=0;asks(3,()=>{const m=S.slice(k,k+6),x=S.slice(k+6,k+8);k+=8;const v=m[R(6)],g=l=>`<div class="emg big">${l.map(q=>`<span>${q}</span>`).join('')}</div>`;
    return[`<p>وش اللي اختفى؟</p>${g(mix(m.filter(q=>q!==v)))}`,mix([v,...x]),v,`<p>احفظها</p>${g(m)}`]},'cols three')}
  if(type==='arrow'){let q=-1;const A=['up','right','down','left'],V=['فوق','يمين','تحت','يسار'];
    asks(8,()=>{let d,z;do{d=R(4);z=R(2)}while(d*2+z===q);q=d*2+z;return[`<div style="font-size:120px">${ic(d,z?'#e0685c':'#6fc486')}</div><p>${z?'أحمر: اضغط عكسه':'أخضر: اضغط نفسه'}</p>`,[0,1,2,3].map(k=>[A[k],`<span aria-label="${V[k]}">${ic(k,'currentColor')}</span>`]),A[z?(d+2)%4:d]]},'dpad')}
  if(type==='shade'){let i=0,pen=0;const t0=performance.now();const step=()=>{if(i>=5)return fin(Math.round(performance.now()-t0+pen));const h=R(360),k=R(20),df=[15,12,10,8,7][i]*(r()<.5?-1:1);
      box(`<div class="gridq sh">${[...Array(20)].map((_,j)=>`<button data-j="${j}" aria-label="مربع ${j+1}" style="background:hsl(${h} 45% ${j===k?52+df:52}%)"></button>`).join('')}</div><p>${i+1} من 5</p>`).onpointerdown=e=>{const b=e.target.closest('[data-j]');if(!b||b.disabled||done)return;if(+b.dataset.j!==k){pen+=1500;snd(180);b.disabled=true;return}i++;snd(700);step()}};step()}
  if(type==='word'){const L=mix(WD).slice(0,3);let i=0,pen=0;const t0=performance.now();const step=()=>{if(i>=3)return fin(Math.round(performance.now()-t0+pen));const[w,c]=L[i],l=[...w];let m;do m=mix(l);while(m.join('')===w);let n=0;
      box(`<p>${c}</p><div class="huge" id="wd" style="min-height:1.4em">…</div><div class="lts">${m.map(x=>`<button data-j="${x}">${x}</button>`).join('')}</div><p>${i+1} من 3</p>`).onpointerdown=e=>{const b=e.target.closest('[data-j]');if(!b||b.disabled||done)return;if(b.dataset.j!==l[n]){pen+=1500;snd(180);b.classList.add('bad2');at(()=>b.classList.remove('bad2'),300);return}
        b.disabled=true;snd(500+n*60);$('wd').textContent=l.slice(0,++n).join('');if(n===l.length){i++;e.currentTarget.onpointerdown=null;at(step,350)}}};step()}
  if(type==='bar'){let i=0,sum=0,pos=0,raf=0,t0=0;const L=[];const b=box('<p id="bp">وقّف المؤشر على الخط بالنص</p><div class="rail" dir="ltr"><u></u><i id="bi"></i></div><div class="huge" id="bs" style="min-height:1.4em"></div><button class="wide pri" style="min-width:220px">وقّف</button><p id="bn">1 من 3</p>');
    const run=()=>{if(done)return;const T=[1500,1150,900][i],x=((performance.now()-t0)%T)/T;pos=(x<.5?x*2:2-x*2)*100;const m=$('bi');if(m)m.style.left=pos+'%';raf=requestAnimationFrame(run)};t0=performance.now();run();let hold=false;
    b.querySelector('button').onpointerdown=()=>{if(done||hold)return;hold=true;cancelAnimationFrame(raf);const e=Math.round(Math.abs(pos-50));sum+=e;$('bs').textContent=e?'بعدت '+e:'بالضبط!';snd(e<5?800:300);at(()=>{if(++i>=3)return fin(sum);hold=false;$('bs').textContent='';$('bn').textContent=i+1+' من 3';t0=performance.now();run()},800)}}
  if(type==='mole'){let n=0,cur=-1,bad=0,tm=0;const b=box(`<div class="huge" id="tc">0</div><div class="moles">${[...Array(9)].map((_,j)=>`<button data-j="${j}" aria-label="حفرة ${j+1}"></button>`).join('')}</div>`),C=[...b.querySelectorAll('[data-j]')];
    const up=()=>{if(done)return;clearTimeout(tm);if(cur>=0)C[cur].textContent='';let k;do k=R(9);while(k===cur);cur=k;bad=r()<.22;C[k].textContent=bad?'💣':'🐹';tm=setTimeout(up,bad?700:950);T.push(tm)};up();
    b.onpointerdown=e=>{const x=e.target.closest('[data-j]');if(!x||done||+x.dataset.j!==cur)return;n=bad?Math.max(0,n-2):n+1;snd(bad?160:700);$('tc').textContent=n;up()};at(()=>fin(n?-n:null),10000)}
  if(type==='simon'){const q=[];while(q.length<5){const k=R(4);if(k!==q[q.length-1])q.push(k)}let n=0,pen=0,t0=0;const F=[330,440,550,660],b=box(`<p id="mt">شف الترتيب</p><div class="pads">${['#e0685c','#6ea6e0','#6fc486','#e6cc62'].map((c,j)=>`<button data-j="${j}" aria-label="لون ${j+1}" style="background:${c}"></button>`).join('')}</div>`),C=[...b.querySelectorAll('[data-j]')];
    const lit=(k,ms)=>{C[k].classList.add('lit');snd(F[k],.16);at(()=>C[k].classList.remove('lit'),ms)};
    q.forEach((k,i)=>at(()=>lit(k,420),700+i*650));at(()=>{t0=performance.now();$('mt').textContent='دورك: نفس الترتيب (0 من 5)'},700+5*650);
    b.onpointerdown=e=>{const x=e.target.closest('[data-j]');if(!x||!t0||done)return;const k=+x.dataset.j;if(k!==q[n]){pen+=2000;snd(160);x.classList.add('bad3');at(()=>x.classList.remove('bad3'),250);return}lit(k,160);$('mt').textContent=`دورك: نفس الترتيب (${++n} من 5)`;if(n===5)fin(Math.round(performance.now()-t0+pen))}}
  if(type==='pairs'){const D=mix(mix([...'🍎🚗⚽🐱🌙🎈🔑🎸🐟🍕']).slice(0,6).flatMap(x=>[x,x]));let a=-1,lock=false,n=0;const t0=performance.now(),b=box(`<div class="grid12">${D.map((_,j)=>`<button data-j="${j}" aria-label="بطاقة ${j+1}">؟</button>`).join('')}</div>`),C=[...b.querySelectorAll('[data-j]')];
    b.onpointerdown=e=>{const x=e.target.closest('[data-j]');if(!x||x.disabled||lock||done)return;const j=+x.dataset.j;if(j===a)return;x.textContent=D[j];x.classList.add('lit');if(a<0){a=j;snd(400);return}const p=a;a=-1;
      if(D[p]===D[j]){C[p].disabled=x.disabled=true;snd(750);if(++n===6)fin(Math.round(performance.now()-t0));return}lock=true;snd(200);at(()=>{[p,j].forEach(k=>{C[k].textContent='؟';C[k].classList.remove('lit')});lock=false},650)}}
  if(type==='fill'){const L=mix(['+','−','×','÷','×']);asks(5,i=>{const o=L[i];let a,v,c;if(o==='×'){a=2+R(8);v=2+R(8);c=a*v}else if(o==='÷'){v=2+R(8);c=2+R(8);a=c*v}else if(o==='+'){a=5+R(30);v=4+R(25);c=a+v}else{v=4+R(20);c=3+R(25);a=c+v}return[`<div class="huge" dir="ltr">${a} ${o} <bdi>؟</bdi> = ${c}</div>`,near(v,[-10,-3,-2,-1,1,2,3,10],1),v]})}
  if(type==='pattern'){const L=mix([0,1,2,3,4]);asks(3,i=>{const k=L[i],a=2+R(7),d=2+R(6);let q;if(k===0)q=[0,1,2,3,4].map(n=>a+d*n);else if(k===1)q=[0,1,2,3,4].map(n=>(1+a%4)*2**n);else if(k===2)q=[0,1,2,3,4].map(n=>a+d*(4-n));else if(k===3){const e=d+1+R(4);q=[a,a+d,a+d+e,a+2*d+e,a+2*d+2*e]}else q=[0,1,2,3,4].map(n=>a+n*(n+1)/2);
    const v=q.pop();return[`<div class="huge" dir="ltr" style="font-size:clamp(26px,8vw,40px)">${q.join('، ').replace(/، /g,' , ')} , <bdi>؟</bdi></div>`,near(v,[-d,-3,-2,-1,1,2,3,d],1),v]})}
  if(type==='clock'){const T2=(h,m)=>(h%12||12)+':'+String(m).padStart(2,'0');asks(4,()=>{const h=1+R(12),m=5*R(12),v=T2(h,m),O=[v];while(O.length<4){const x=T2(h+[0,0,1,11][R(4)],(m+[0,10,50,30,15][R(5)])%60);if(!O.includes(x))O.push(x)}
    const hand=(g,l,w,c)=>`<path d="M50 50V${50-l}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" transform="rotate(${g} 50 50)"/>`;
    return[`<svg viewBox="0 0 100 100" width="190" height="190" aria-label="ساعة"><circle cx="50" cy="50" r="47" fill="#efe8dc"/>${[...Array(12)].map((_,k)=>`<text x="${50+38*Math.sin(k*Math.PI/6)}" y="${50-38*Math.cos(k*Math.PI/6)+3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#33302c">${k||12}</text>`).join('')}${hand((h%12)*30+m/2,20,5,'#33302c')}${hand(m*6,31,3,'#b9554a')}<circle cx="50" cy="50" r="4" fill="#33302c"/></svg>`,mix(O).map(x=>[x,`<span dir="ltr">${x}</span>`]),v]})}
  if(type==='rps'){const H=['✊','✋','✌️'],N=['حجر','ورقة','مقص'];let q=-1;asks(8,()=>{let k,z;do{k=R(3);z=R(2)}while(k*2+z===q);q=k*2+z;return[`<p style="font-size:24px;font-weight:800;color:${z?'#e0685c':'#6fc486'}">${z?'اخسر منه':'افز عليه'}</p><div style="font-size:96px;line-height:1.2">${H[k]}</div>`,H.map((h,i)=>[i,`<span aria-label="${N[i]}">${h}</span>`]),z?(k+2)%3:(k+1)%3]},'cols three')}
  if(type==='more')asks(6,()=>{const a=10+R(9),b=a+[-4,-3,-2,2,3,4][R(6)],D=n=>{const o=[];for(let i=0;i<n;i++){let p,t=0;do p=[7+r()*86,7+r()*86];while(t++<80&&o.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<13));o.push(p)}return`<svg viewBox="0 0 100 100" width="124" height="124" aria-hidden="true">${o.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${3+r()*2.4}" fill="#d1bb69"/>`).join('')}</svg>`};return['<p>وين النقاط أكثر؟</p>',[[0,D(a)],[1,D(b)]],a>b?0:1]},'cols dt');
  if(type==='turn'){const S=mix([[[0,1],[0,2],[1,0],[1,1],[2,1]],[[0,0],[1,0],[2,0],[2,1]],[[0,0],[0,1],[1,0],[1,1],[2,0]],[[0,0],[1,0],[2,0],[3,0],[1,1]],[[0,1],[1,1],[2,1],[2,0],[3,0]]]);
    const ro=(s,n)=>{while(n--)s=s.map(([x,y])=>[-y,x]);return s},fl=s=>s.map(([x,y])=>[-x,y]),dr=(s,w)=>{const X=s.map(p=>p[0]),Y=s.map(p=>p[1]),x0=Math.min(...X),y0=Math.min(...Y),W=Math.max(...X)-x0+1,H=Math.max(...Y)-y0+1;return`<svg viewBox="${(W-4)/2} ${(H-4)/2} 4 4" width="${w}" height="${w}" aria-hidden="true">${s.map(([x,y])=>`<rect x="${x-x0+.04}" y="${y-y0+.04}" width=".92" height=".92" rx=".14" fill="#d1bb69"/>`).join('')}</svg>`};
    asks(4,i=>{const s=ro(S[i],R(4)),f=mix([0,1,2,3]);return[`<p>أي واحد نفس هذا بس ملفوف؟</p>${dr(s,130)}`,mix([[0,dr(ro(s,1+R(3)),72)],[1,dr(ro(fl(s),f[0]),72)],[2,dr(ro(fl(s),f[1]),72)]]),0]},'cols three')}
  if(type==='hold'){const g=target(seed)-1.5+(seed%2)/2;let t0=0;const b=box(`<p>امسك الزر</p><div class="huge" dir="ltr">${g.toFixed(1)}</div><p>ثانية بالضبط، وبعدها افلته</p><button class="wide pri" style="min-width:220px;min-height:120px;touch-action:none">امسك هنا</button>`).querySelector('button');b.oncontextmenu=e=>e.preventDefault();
    b.onpointerdown=e=>{if(t0||done)return;try{b.setPointerCapture(e.pointerId)}catch(x){}t0=performance.now();b.textContent='ماسك…';b.style.opacity='.6'};
    b.onpointerup=b.onpointercancel=()=>{if(!t0||done)return;const d=performance.now()-t0;if(d<300){t0=0;b.textContent='امسك هنا';b.style.opacity='';return}fin(Math.abs(Math.round(d-g*1000)))}}
  if(type==='digits'){const q=[];while(q.length<6){const k=R(10);if(k!==q[q.length-1])q.push(k)}box(`<p>احفظ الرقم</p><div class="huge" dir="ltr" style="letter-spacing:.12em">${q.join('')}</div>`);
    at(()=>{if(done)return;let n=0,pen=0;const t0=performance.now(),b=box(`<p>اكتبه</p><div class="huge" id="dg" dir="ltr" style="letter-spacing:.12em">••••••</div><div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(x=>`<button data-j="${x}">${x}</button>`).join('')}</div>`);
      b.onpointerdown=e=>{const x=e.target.closest('[data-j]');if(!x||done)return;if(+x.dataset.j!==q[n]){pen+=2000;snd(180);x.classList.add('bad2');at(()=>x.classList.remove('bad2'),250);return}n++;snd(500+n*50);$('dg').textContent=q.slice(0,n).join('')+'•'.repeat(6-n);if(n===6)fin(Math.round(performance.now()-t0+pen))}},3000)}
  if(type==='maze'){const N=6,W=[...Array(N*N)].map(()=>[1,1,1,1]),DX=[0,1,0,-1],DY=[-1,0,1,0],seen=new Set([0]),st=[0];while(st.length){const c=st[st.length-1],x=c%N,y=c/N|0,o=mix([0,1,2,3]).find(d=>{const X=x+DX[d],Y=y+DY[d];return X>=0&&Y>=0&&X<N&&Y<N&&!seen.has(Y*N+X)});if(o==null){st.pop();continue}const n=(y+DY[o])*N+x+DX[o];W[c][o]=0;W[n][(o+2)%4]=0;seen.add(n);st.push(n)}
    let p=0;const t0=performance.now(),A=['فوق','يمين','تحت','يسار'],L=W.map((w,c)=>{const x=c%N,y=c/N|0;return(w[0]?`M${x} ${y}h1`:'')+(w[3]?`M${x} ${y}v1`:'')+(x===N-1?`M${N} ${y}v1`:'')+(y===N-1?`M${x} ${N}h1`:'')}).join('');
    const b=box(`<svg class="mz" viewBox="-.1 -.1 6.2 6.2" aria-hidden="true"><rect x="5.2" y="5.2" width=".6" height=".6" rx=".12" fill="#6fc486"/><path d="${L}" stroke="var(--ink)" stroke-width=".09" stroke-linecap="round" fill="none"/><circle id="mp" cx=".5" cy=".5" r=".28" fill="#e6cc62"/></svg><div class="dpad">${[0,1,2,3].map(k=>`<button data-j="${k}" aria-label="${A[k]}">${ic(k,'currentColor')}</button>`).join('')}</div>`);
    b.onpointerdown=e=>{const x=e.target.closest('[data-j]');if(!x||done)return;const d=+x.dataset.j;if(W[p][d]){snd(160);return}p+=DX[d]+DY[d]*N;snd(520);$('mp').setAttribute('cx',p%N+.5);$('mp').setAttribute('cy',(p/N|0)+.5);if(p===N*N-1)fin(Math.round(performance.now()-t0))}}
  if(type==='cups'){let i=0,sum=0;const go=()=>{if(done)return;if(i>=3)return fin(Math.round(sum));const w=R(3),slot=[0,1,2],MS=[430,330,250][i];let t0=0;
      const b=box(`<p id="mt">تابع الكورة</p><div class="cups" dir="ltr">${[0,1,2].map(k=>`<button data-j="${k}" aria-label="كاسة ${k+1}"><b></b></button>`).join('')}</div><p>${i+1} من 3</p>`),C=[...b.querySelectorAll('[data-j]')],pos=()=>C.forEach((c,k)=>c.style.transform=`translateX(${slot[k]*92}px)`),show=(k,s)=>C[k].classList.toggle('up',s);
      C.forEach(c=>c.style.transitionDuration=MS*.85+'ms');C[w].classList.add('has');pos();show(w,true);at(()=>show(w,false),1000);const n=5+i*2;
      for(let k=0;k<n;k++){const a=R(3),z=(a+1+R(2))%3;at(()=>{[slot[a],slot[z]]=[slot[z],slot[a]];pos();snd(300,.04)},1350+k*MS)}
      at(()=>{t0=performance.now();$('mt').textContent='وين الكورة؟'},1400+n*MS);
      b.onpointerdown=e=>{const x=e.target.closest('[data-j]');if(!x||!t0||x.disabled||done)return;const k=+x.dataset.j;show(k,true);x.disabled=true;if(k!==w){sum+=3000;snd(180);return}snd(750);sum+=performance.now()-t0;t0=0;i++;at(go,700)}};go()}
  if(type==='balloon'){let i=0,sum=0,n=0,wt=false;const M=[0,1,2].map(()=>6+R(16)),b=box('<div class="bln"><i id="bl"></i></div><div class="huge" id="bs">0</div><div class="cols"><button class="pri" data-j="p">انفخ</button><button data-j="k">يكفي، احسبها</button></div><p id="bn"></p>');
    const dr=()=>{const m=$('bl');m.style.transform=`scale(${.3+n*.034})`;m.textContent='';$('bs').textContent=n;$('bn').textContent=`البالون ${Math.min(i+1,3)} من 3 · مجموعك ${sum}`},nx=()=>{if(++i>=3)return fin(sum?-sum:null);n=0;wt=false;dr()};dr();
    b.onpointerdown=e=>{const x=e.target.closest('[data-j]');if(!x||wt||done)return;if(x.dataset.j==='k'){if(!n)return;sum+=n;snd(750);wt=true;$('bs').textContent='+'+n;at(nx,500);return}n++;if(n>=M[i]){wt=true;n=0;snd(120,.2);$('bl').style.transform='scale(1)';$('bl').textContent='💥';$('bs').textContent='طق!';at(nx,900);return}snd(300+n*30);dr()};at(()=>fin(sum?-sum:null),41000)}
  if(type==='dodge'){const H=300,LN=[],b=box(`<div class="road" dir="ltr"><i id="car" class="car">🚗</i></div><div class="cols lr" dir="ltr"><button data-j="-1" aria-label="يسار">${ic(3,'currentColor')}</button><button data-j="1" aria-label="يمين">${ic(1,'currentColor')}</button></div><p id="bs" dir="ltr">0.0</p>`),rd=b.querySelector('.road');let l=1,y=0,sp=150,free=1,at0=-60,t0=performance.now(),pv=t0;
    const car=()=>$('car').style.left=l*33.33+'%';car();const add=()=>{free=Math.max(0,Math.min(2,free+R(3)-1));const o=[0,1,2].filter(k=>k!==free);if(r()<.45)o.splice(R(2),1);const e=o.map(k=>{const m=document.createElement('i');m.textContent='🚧';m.style.left=k*33.33+'%';rd.append(m);return m});LN.push({o,e,at:at0});at0-=165};for(let k=0;k<4;k++)add();
    const run=()=>{if(done||!rd.isConnected)return;const t=performance.now(),dt=Math.min(50,t-pv)/1000;pv=t;sp+=dt*11;y+=sp*dt;const s=t-t0;$('bs').textContent=(s/1000).toFixed(1);
      for(const w of LN){const p=w.at+y;w.e.forEach(m=>m.style.transform=`translateY(${p}px)`);if(p>H-96&&p<H-22&&w.o.includes(l)){snd(110,.25);$('car').textContent='💥';return fin(-Math.round(s))}}
      if(LN[0].at+y>H){LN.shift().e.forEach(m=>m.remove());add()}if(s>=25000)return fin(-25000);requestAnimationFrame(run)};requestAnimationFrame(run);
    b.onpointerdown=e=>{const x=e.target.closest('[data-j]');if(!x||done)return;l=Math.max(0,Math.min(2,l+ +x.dataset.j));car();snd(420,.03)}}
  if(type==='memo'){const n=[...Array(16)].map((_,i)=>i),k=[];while(k.length<6)k.push(n.splice(Math.floor(r()*n.length),1)[0]);let pen=0,t0=0,h=0;
    const b=box(`<p id="mt">احفظ أماكنها</p><div class="grid12 g16">${[...Array(16)].map((_,j)=>`<button data-j="${j}"${k.includes(j)?' class="lit"':''}></button>`).join('')}</div>`);
    at(()=>{b.querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'));$('mt').textContent='وين كانت؟ (6)';t0=performance.now()},2200);
    b.onpointerdown=e=>{const x=e.target,j=x.dataset.j;if(j==null||!t0||x.disabled)return;x.disabled=true;if(k.includes(+j)){x.classList.add('lit');snd(700);if(++h===6)fin(Math.round(performance.now()-t0+pen))}else{x.classList.add('bad2');pen+=2000;snd(180)}}}
  return()=>{done=true;el.onpointerdown=null;T.forEach(t=>{clearTimeout(t);clearInterval(t)})}}

// ---------- الرسم ----------
const {ink,line}=INK;
function onStroke(o){const cv=$('cv');if(o.o==='s'&&Array.isArray(o.p)){if(o.k){K[o.i]=INK.ok(o);if(cv&&K[o.i])line(cv,K[o.i],0);return}
    const s=K[o.i]||(K[o.i]={c:o.c,w:o.w,p:[]}),f=s.p.length;s.p.push(...o.p);if(cv)line(cv,s,f)}
  else{if(o.o==='u')K.pop();else K=[];if(cv)ink(cv,K)}}
function pencil(cv){let cur=-1,buf=[],sh=null,pid=null;const fk=V.g.id==='fake',live=V.g.id==='draw';
  const flush=()=>{if(!live){buf=[];return}if(cur>=0&&buf.length){room.stroke({o:'s',i:cur,c:K[cur].c,w:K[cur].w,p:buf});buf=[]}};
  const at=e=>{const b=cv.getBoundingClientRect(),h=Math.min(b.height,b.width*.75),w=h/.75,l=b.left+(b.width-w)/2;return[(e.clientX-l)/w,(e.clientY-b.top)/h].map(v=>Math.round(Math.max(0,Math.min(1000,v*1000))))};
  const add=e=>{const[x,y]=at(e),s=K[cur],f=s.p.length;if(f&&s.p[f-2]===x&&s.p[f-1]===y)return;s.p.push(x,y);buf.push(x,y);line(cv,s,f)};
  // الأشكال والسطل يوصلون للباقين دفعة وحدة لما يخلصون
  const whole=s=>{const i=K.length;K.push(s);if(line(cv,s,0)===false){K.pop();return}if(live)room.stroke({o:'s',i,...s})};
  // الآيفون يبدأ تحديد نص مع اللمس الطويل لو ما منعناه من هنا
  ['touchstart','touchmove','touchend'].forEach(k=>cv.addEventListener(k,e=>{if(e.cancelable)e.preventDefault()},{passive:false}));cv.oncontextmenu=cv.onselectstart=e=>e.preventDefault();
  cv.onpointerdown=e=>{if(pid!==null)return;e.preventDefault();cv.setPointerCapture(e.pointerId);pid=e.pointerId;
    if(!fk&&pen.t===9){whole({c:pen.c,w:0,k:9,p:at(e)});return}
    if(!fk&&pen.t>0){sh={a:at(e),im:INK.ctx(cv).getImageData(0,0,cv.width,cv.height),p:null};sh.p=INK.shape(pen.t,...sh.a,...sh.a);return}
    if(fk&&K.length>V.g.v.st.length){K.length=V.g.v.st.length;ink(cv,K)}cur=K.length;K.push(fk?{c:V.g.v.col,w:3,p:[]}:pen.t<0?{c:7,w:Math.min(2,pen.w+1),p:[]}:{c:pen.c,w:pen.w,p:[]});add(e)};
  cv.onpointermove=e=>{if(e.pointerId!==pid)return;
    if(sh){sh.p=INK.shape(pen.t,...sh.a,...at(e));INK.ctx(cv).putImageData(sh.im,0,0);if(sh.p)line(cv,{c:pen.c,w:pen.w,k:pen.t,f:pen.f,p:sh.p},0);return}
    if(cur<0||!K[cur])return;(e.getCoalescedEvents?.()||[e]).forEach(add);if(buf.length>300)flush()};
  cv.onpointerup=cv.onpointercancel=e=>{if(e.pointerId!==pid)return;pid=null;
    if(sh){INK.ctx(cv).putImageData(sh.im,0,0);if(sh.p&&e.type==='pointerup')whole(INK.ok({c:pen.c,w:pen.w,k:pen.t,f:pen.f,p:sh.p}));sh=null;return}
    flush();cur=-1};
  getSelection()?.removeAllRanges();const iv=setInterval(flush,45);return()=>clearInterval(iv)}

// ---------- الصوت ----------
let ac=null;function snd(f,d=.07){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const wake=()=>{try{navigator.wakeLock?.request('screen').catch(()=>{})}catch(e){}};

// ---------- الشاشات العامة ----------
function qr(){try{const q=qrcode(0,'M');q.addData(NET.url(V.room));q.make();return`<div class="qr">${q.createSvgTag({cellSize:6,margin:2,scalable:true})}</div>`}catch(e){return''}}
const board=()=>[...V.pl].sort((a,b)=>b.gs-a.gs).map((p,i)=>`<div class="row${i===0&&p.gs?' hot':''}">${face(p.x)}<div>${nm(p.x)}</div><span class="n">${p.gs}</span></div>`).join('');
// بطاقة لعبة. فوقها وجوه اللي طلبوها
const card=(k,at,ex='',mark='')=>`<button class="gt" ${at} style="--c:${ART[k][0]}">${ART[k][1]}<b>${META[k].name}</b><span>${TAG[k]}</span>${ex||`<em>${META[k].min} إلى 16</em>`}${mark}</button>`;
const invite=()=>`<div class="inv">${qr()}<div><p style="margin:0" class="soft">يصورون الباركود، أو يكتبون الكود</p><div class="code">${esc(V.room)}</div><button class="pri" data-l="share">أرسل الدعوة</button></div></div>`;
const seg=(l,o,cur)=>`<div class="seg">${o.map(([v,t])=>`<button data-l="${l}" data-i="${v}" aria-pressed="${v===cur}">${t}</button>`).join('')}</div>`;
// ألعاب يكفيها العدد الموجود وما لعبتوها الليلة
const fit=()=>{const on=V.pl.filter(p=>p.on).length,a=ORDER.filter(k=>META[k].min<=on),b=a.filter(k=>!V.done.includes(k));return b.length?b:a};
let sug=null;
const S={
home(){let sv=null;try{sv=JSON.parse(LS.get('sahra-host'))}catch(e){}
  return`<div class="site menu" style="padding-inline:0"><header class="mh"><img src="../icons/barcode-192.png" alt=""><b>لمّة</b></header>
  <div class="paper" style="max-width:560px">${studio()}<button class="wide pri" data-l="create" style="margin-top:16px">افتح غرفة</button>
  ${sv&&sv.H&&Date.now()-sv.at<8*36e5?`<button class="wide" data-l="resume" style="margin-top:10px">كمّل الغرفة اللي كانت شغالة</button>`:''}
  <details class="all"><summary>عندك كود غرفة؟</summary><form data-f="code" style="margin:0"><input id="cd" inputmode="numeric" maxlength="6" aria-label="كود الغرفة، 6 أرقام" placeholder="6 أرقام"><button>ادخل</button></form></details><details class="all inst"><summary>أضفها للشاشة الرئيسية</summary><p><b>آيفون:</b> افتح هالصفحة بسفاري، اضغط زر المشاركة، وبعدها «إضافة إلى الصفحة الرئيسية».</p><p><b>أندرويد:</b> افتحها بكروم، اضغط النقاط الثلاث، وبعدها «إضافة إلى الشاشة الرئيسية».</p></details></div>
  <h2 style="margin:34px 0 14px">${ORDER.length} لعبة</h2>${tiles(k=>card(k,`data-l="info" data-i="${k}"`))}</div>`},
join:()=>`<h1>حياك، جهّز شكلك</h1><p class="soft">اكتب اسمك وركّب شخصيتك، وادخل على ربعك.</p><div class="paper">${studio()}<button class="wide pri" data-l="enter" style="margin-top:16px">ادخل الغرفة</button></div>`,
lobby(){const on=V.pl.filter(p=>p.on).length,g=META[V.pick],who=`<h3>الموجودين (${on})</h3><div class="ppl">${V.pl.map(p=>pp(p)).join('')}</div>`;
  if(!g){const w=k=>V.want.filter(v=>v[1]===k).map(v=>v[0]),my=(V.want.find(v=>v[0]===V.me)||[])[1];
    return(V.host?`<h1>غرفتك جاهزة</h1>${invite()}`:`<h1>حياك ${esc(P(V.me).n)}!</h1><p style="font-size:17px">اضغط على أي لعبة تشوف شرحها وتطلبها من ${nm(V.hx)}.</p>`)
    +who+`<button data-l="medit" style="margin-top:14px">غيّر شكلك</button><h2 style="margin-top:32px">${V.host?'اختار اللعبة':'الألعاب'}</h2>${V.host&&fit().length?'<button data-l="rnd" style="margin:0 0 14px">اختر لنا لعبة</button>':''}${tiles(k=>{const l=w(k),few=on<META[k].min;return card(k,`data-l="${V.host?'pick':'info'}" data-i="${k}"${V.host?'':` aria-pressed="${my===k}"`}`,l.length?`<em class="want">${faces(l)} ${my===k?'طلبتها':'يبونها'}</em>`:few?`<em class="need">تحتاج ${META[k].min} لاعبين</em>`:'',V.done.includes(k)?'<u>لعبتوها</u>':'')})}`}
  return(V.host?'<button data-l="gallery" style="margin-bottom:14px">كل الألعاب</button>':'')
  +`<div class="hero">${ART[V.pick][1]}</div><h1>${g.name}</h1><p style="font-size:17px">${g.desc}</p>${STP(V.pick)}`
  +(V.host?`${g.one?'<div class="msg">لعبة وحدة كاملة بدون جولات. كل ما زدتوا صارت أحلى.</div>':`<h3>كم جولة؟</h3>${seg('n',[3,5,8,10,15].map(n=>[n,n]),V.n)}`}${V.pick==='race'?`<h3>الكاتيقوري</h3>${seg('cat',[['','خلطة'],...RACE.cats.map(c=>[c,c])],V.cat)}`:''}<h3>وقت الجواب</h3>${seg('pace',[[.7,'سريع'],[1,'عادي'],[1.6,'مريح']],V.pace)}${g.one?'':`<h3>الانتقال للجولة الجاية</h3>${seg('auto',[[0,'أنا أضغط'],[1,'لحاله بعد 15 ثانية']],V.auto)}`}`
    :`<div class="msg">${nm(V.hx)} اختار هاللعبة، خلك جاهز.${g.one?'':` ${V.n} جولات.`}</div>`)+who},
over(){const t=[...V.pl].sort((a,b)=>b.gs-a.gs),top=[t[1],t[0],t[2]],H=[70,110,48],w=t.filter(p=>p.gs&&p.gs===t[0].gs);
  return`<h2>${w.length>1?'تعادل: '+names(w.map(p=>p.x)):w.length?'الفايز في '+META[V.g.id].name+': '+nm(w[0].x):'خلصت اللعبة'}</h2><div class="pod">${top.map((p,i)=>p?`<div>${face(p.x)}${esc(p.n)}<i style="height:${H[i]}px">${p.gs}</i></div>`:'').join('')}</div>`
  +(t.length>3?`<div class="paper" style="padding-top:8px">${board()}</div>`:'')
  +(V.host?`<h3>وش بعدها؟</h3><div class="seg">${(sug&&sug.k===V.cnt?sug:sug={k:V.cnt,l:GT.shuffle(fit().filter(k=>k!==V.g.id)).slice(0,3)}).l.map(k=>`<button data-l="go2" data-i="${k}">${META[k].name}</button>`).join('')}</div>`:'')
  +(V.cnt>1&&V.pl.some(p=>p.win)?`<h3>كم لعبة فاز فيها كل واحد الليلة</h3><div class="paper" style="padding-top:8px">${[...V.pl].filter(p=>p.win).sort((a,b)=>b.win-a.win).map(p=>`<div class="row">${face(p.x)}<div>${nm(p.x)}</div><span class="n">${p.win}</span></div>`).join('')}</div>`:'')
  +(V.titles.length?`<h3>ألقاب الليلة</h3><div class="paper" style="padding-top:8px">${V.titles.map(o=>`<div class="row">${face(o.x)}<div>${nm(o.x)}<small>أكثر واحد ${o.t.map(esc).join('، و')}</small></div></div>`).join('')}</div>`:'')
  +(V.g.id==='draw'&&Object.keys(GAL).length?`<h3>معرض الرسامين</h3><div class="gal">${Object.keys(GAL).map(r=>`<figure><canvas width="400" height="300" data-gal="${r}"></canvas>${esc(GAL[r].w)}، ${nm(GAL[r].x)}</figure>`).join('')}</div>`:'')}
};
function foot(){if(!V||V.ph==='lobby')return'';if(V.ph==='over')return V.host?'':'<p style="margin-top:16px" class="soft">الهوست يختار: نعيدها أو نغيّر اللعبة.</p>';
  const g=V.g;let h='';
  if(!g.inA)h+='<div class="msg">دخلت والجولة شغالة، بتلعب من الجولة الجاية.</div>';
  if(V.host&&g.ph==='talk')h+=`<h3>مؤقت النقاش</h3>${seg('talk',[[0,'بدون'],[60,'دقيقة'],[120,'دقيقتين'],[180,'3 دقايق']],g.dur)}<p class="soft" style="margin-top:8px">إذا خلص الوقت يفتح التصويت لحاله.</p>`;
  if(g.wait)h+=`<div class="ppl" style="margin-top:20px">${V.pl.filter(p=>p.on).map(p=>pp(p,p.ok?'<i>✓</i>':'')).join('')}</div>`;
  if(g.ph==='show'&&g.R>1&&g.r>1&&V.pl.some(p=>p.gs))h+=`<h3>الترتيب الحين</h3><div class="paper" style="padding-top:8px">${board()}</div>`;
  return h+(!V.host&&g.ph==='show'&&!g.dur?'<p style="margin-top:14px" class="soft">الهوست ينقلكم للي بعدها.</p>':'')}
// شريط الهوست: الزر الرئيسي حسب المرحلة، وجنبه لوحة التحكم
function bar(){if(!V||!V.host)return'';const g=V.g,c='<button data-l="ctl">التحكم</button>';let b;
  if(V.ph==='lobby'){const on=V.pl.filter(p=>p.on).length,m=META[V.pick];if(!m)return`<div><button data-l="share">أرسل الدعوة</button>${c}</div>`;const l=m.min-on;b=`<button class="pri" data-l="play" data-i="${V.pick}"${l>0?' disabled':''}>${l>0?'ننتظر '+(l===1?'لاعب واحد':'لاعبين اثنين'):'ابدأ '+m.name}</button>`}
  else if(V.ph==='over')b=`<button class="pri" data-l="play" data-i="${g.id}">نعيدها من الصفر</button><button data-l="lobby">نغيّر اللعبة</button>`;
  else if(g.id==='tel'&&g.ph==='show'&&!g.v.end)b='<button class="pri" data-l="nx">التالي</button>';
  else if(g.ph==='show')b=`<button class="pri" data-l="next">${g.r>=g.R?'النتيجة النهائية':'الجولة الجاية'}</button>`;
  else if(g.ph==='talk')b=`<button class="pri" data-l="skip">${g.id==='wolf'?'خلصنا نقاش، نصوّت':'خلصنا وصف، نصوّت'}</button>`;
  else b='<button data-l="skip">خلصنا، لا تنتظر الوقت</button>';
  return`<div>${b}${c}</div>`}
function panel(){if(V&&sheet==='me')return`<div class="veil"><section class="sheet" role="dialog" aria-label="شخصيتك"><h2>شخصيتك <button data-l="x">إغلاق</button></h2><div style="margin-top:14px">${studio()}</div><button class="wide pri" data-l="mesave" style="margin-top:16px">خلاص، اعتمد</button></section></div>`;
  if(sheet[0]==='i'){const k=sheet.slice(1),g=META[k],my=V&&(V.want.find(v=>v[0]===V.me)||[])[1]===k;return`<div class="veil"><section class="sheet" role="dialog" aria-label="${g.name}" style="--c:${ART[k][0]}"><div class="hero">${ART[k][1]}</div><h2>${g.name} <button data-l="x">إغلاق</button></h2><p style="font-size:17px;margin-top:10px">${g.desc}</p>${STP(k)}<p class="soft">من ${g.min} إلى 16 لاعب</p>${V&&!V.host&&V.ph==='lobby'?`<button class="wide pri" data-l="want" data-i="${k}">${my?'خلاص، ما أبيها':'أبي هاللعبة'}</button>`:''}</section></div>`}
  if(!V||!V.host||!sheet)return'';const play=V.ph==='game',g=V.g,o=V.pl.filter(p=>p.x!==V.me);
  return`<div class="veil" data-l="x"><section class="sheet" role="dialog" aria-label="تحكم الهوست"><h2>تحكم الهوست <button data-l="x">إغلاق</button></h2>`
  +(play?`<h3>الجولة</h3><div class="stack">${g.ph!=='show'&&g.dur&&g.id!=='flash'?'<button data-l="more">زيد 30 ثانية</button>':''}${g.ph!=='show'?'<button data-l="reveal">إنهاء الجولة وكشفها<small>تنحسب الأجوبة اللي وصلت بس</small></button>':''}<button data-l="swap">نعيد الجولة بسؤال جديد<small>تنلغى نقاط هالجولة، وما تنقص من عدد الجولات</small></button></div>
  ${META[g.id].one?'':`<h3>الانتقال بين الجولات</h3>${seg('auto',[[0,'أنا أضغط'],[1,'لحاله بعد 15 ثانية']],V.auto)}`}
  <h3>اللعبة</h3><div class="stack"><button class="bad" data-l="stop" data-sure>إنهاء اللعبة وإعلان الفايز</button><button class="bad" data-l="lobby" data-sure>إلغاء اللعبة والرجوع للاختيار</button></div>`:'')
  +`<h3>اللاعبين</h3>${o.length?o.map(p=>`<div class="row">${face(p.x)}<div>${esc(p.n)}<small>${p.on?'موجود':'مو متصل'}</small></div><button class="bad" data-l="kick" data-i="${p.x}" data-sure="أطرده؟" style="margin-inline-start:auto">طرد</button></div>`).join(''):'<p class="soft">ما دخل أحد للحين.</p>'}
  ${V.ban?`<button data-l="unban" style="margin-top:10px">اسمح للمطرودين يرجعون (${V.ban})</button>`:''}
  <h3>الغرفة والدعوة</h3>${V.ph==='lobby'&&!V.pick?'':invite()}<div class="stack"><button class="bad" data-l="close" data-sure="متأكد؟ بيطلع الكل">قفل الغرفة وطلّع الكل</button></div></section></div>`}

// ---------- الرسم على الشاشة ----------
function put(id,h){if(last[id]===h)return false;last[id]=h;$(id).innerHTML=h;return true}
function draw(){PICS=[];
  const g=V&&V.g,play=V&&V.ph==='game',me=V&&V.pl.find(p=>p.x===V.me);
  const ck=V?(V.ph==='lobby'?V.pick:g.id):'',c=META[ck];document.documentElement.style.setProperty('--c',ck?ART[ck][0]:'#cdb08a');
  $('w').className='wrap'+(V&&V.host?' bar':'')+(!V?scr==='home'?' home':'':V.ph==='lobby'&&!V.pick?' home':'');
  put('net',esc(net));
  put('top',V?`<span>${V.ph==='lobby'?'غرفة '+esc(V.room):c?esc(c.name)+(play&&g.R>1?` <span class="rd">${g.r} من ${g.R}</span>`:''):''}</span><span class="me"><button class="av" data-l="medit" aria-label="غيّر شخصيتك">${face(V.me)}</button><span class="num">${V.ph==='lobby'?'':me?.gs??''}</span></span>`+(V.host?'':'<button class="quiet" data-l="leave" data-sure="أطلع؟">خروج</button>'):'');
  put('tm',play&&g.dur?'<div class="tm"><i id="ti"></i></div>':'');
  let a='',m,b='';
  if(!V)m=scr==='wait'?`${err?`<div class="paper" style="margin-top:12vh"><h2>${esc(err)}</h2><button data-l="home" style="margin-top:14px">رجوع</button></div>`:'<p style="font-size:20px">لحظة وندخلك…</p>'}`:(err?`<div class="paper"><b>${esc(err)}</b></div>`:'')+S[scr]();
  else if(play)[a,m,b]=R[g.id](g.v,g);else m=S[V.ph]();
  put('a',a);
  // حركة الدخول مرة وحدة لكل مرحلة، مو مع كل تحديث
  const ak=pk+scr;$('m').classList.toggle('an',ak!==last.an);
  if(put('m',m)){studioDraw();last.an=ak;if(clean){clean();clean=null}
    const cv=$('cv');if(cv){ink(cv,K);if(cv.classList.contains('dr')){clean=pencil(cv);tools()}}
    document.querySelectorAll('[data-h]').forEach(x=>{x.value=(g.v.my||[])[x.dataset.h]||''});
    const mi=$('mini');if(mi)clean=mini(mi,g.v.type,g.v.seed,v=>room.act({v}));
    document.querySelectorAll('[data-ink]').forEach(x=>INK.pic(x,PICS[x.dataset.ink]));
    document.querySelectorAll('[data-gal]').forEach(x=>INK.pic(x,GAL[x.dataset.gal].k));
    const t=$('t');if(t&&play){if(refill&&t.value==='')t.value=refill;t.focus({preventScroll:true})}refill=''}
  put('b',b);put('f',foot());put('bar',bar());if(put('sheet',panel()))studioDraw();
  const gf=$('gf');if(gf)gf.hidden=!!g.v.iHit}
function tools(){document.querySelectorAll('[data-col]').forEach(b=>b.setAttribute('aria-pressed',pen.t>=0&&+b.dataset.col===pen.c));document.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tool===pen.t));const sl=$('sld');if(sl){sl.setAttribute('aria-pressed',!!pen.f);sl.hidden=!(pen.t>1&&pen.t<7)};document.querySelectorAll('[data-wid]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.wid===pen.w))}
function onView(v){V=v;ALL=v.pl;v.pl=v.pl.filter(p=>!p.out);const g=v.g;if(v.ph==='game'){endAt=Date.now()+g.left;const k=g.id+g.r+g.ph;
    if(k!==pk){pk=k;seq=[];typed='';sel=[];rb=null;bidN=3;if(g.id==='tel')K=[];if(g.id==='fake')K=g.v.st.map(s=>({...s,p:[...s.p]}));if(sheet&&(g.ph==='show'||sheet==='me'))sheet='';merge=null;scrollTo(0,0);snd(g.ph==='show'?520:g.ph==='go'?990:740,.1);
      if(g.id==='draw'){if(g.ph==='pick'){K=[];if(g.r===1)GAL={}}if(g.ph==='show')GAL[g.r]={k:K.filter(Boolean).map(s=>({...s,p:[...s.p]})),w:g.v.w,x:g.v.dr}}}}
  else if(pk!==v.ph){pk=v.ph;scrollTo(0,0)}
  draw()}
const cbs=()=>({name:LS.get('nadra-name')||'لاعب',face:my,onView,onStroke,onNet:n=>{net=n;draw()},onEnd:m=>{V=null;scr='wait';err=m;net='';sheet='';room=null;sessionStorage.removeItem('sahra-in');draw()}});
function saveName(){LS.set('nadra-name',GT.clean($('nm')?.value,14));keepFace()}
function host(H){wake();history.replaceState(null,'',location.pathname+location.search.replace(/([?&])r=\d+&?/,'$1'));room=NET.host({...cbs(),H})}
function enter(r){wake();scr='wait';err='';room=NET.join({...cbs(),room:r})}
// تلفون خربان: إذا قرب الوقت يخلص نرسل الرسمة مثل ما هي
let telAt='';function telSend(){telAt=pk;room.act({s:K.filter(s=>s&&s.p.length).map(({c,w,p,k,f})=>({c,w,p,k,f}))})}
setInterval(()=>{if(V&&V.ph==='game'&&V.g.id==='tel'&&V.g.v.dr&&!V.g.v.sent&&V.g.inA&&telAt!==pk&&endAt-Date.now()<1800)telSend()},250);
// الرسام المزيف: نفس الشي، لو رسم ونسى يعتمد
function fkSend(){const v=V.g.v,s=K[v.st.length];if(s&&s.p.length>=4){telAt=pk;room.act({s:s.p})}}
setInterval(()=>{if(V&&V.ph==='game'&&V.g.id==='fake'&&V.g.ph[0]==='t'&&V.g.v.mine&&telAt!==pk&&endAt-Date.now()<1500)fkSend()},250);
// إنسان حيوان: نحفظ اللي ينكتب أول بأول، ولو خلص الوقت ينحسب
let hT=0;const hAll=()=>[...document.querySelectorAll('[data-h]')].map(x=>x.value);
document.addEventListener('input',e=>{if(e.target.dataset.h!=null){clearTimeout(hT);hT=setTimeout(()=>{if($('h0'))room.act({w:hAll()})},250)}});
document.addEventListener('keydown',e=>{const i=e.target.dataset&&e.target.dataset.h;if(e.key==='Enter'&&i!=null&&i<4){e.preventDefault();$('h'+(+i+1)).focus()}});
document.addEventListener('input',e=>{if(e.target.id==='rg'){const n=$('ndl');if(n)n.setAttribute('transform',`rotate(${(e.target.value-50)*1.8} 100 104)`)}});
setInterval(()=>{const t=$('ti');if(t&&V&&V.g){const l=Math.max(0,endAt-Date.now());t.style.width=Math.min(100,l/(V.g.dur*10))+'%';t.className=l<6000?'low':''}},100);

const act={
  create(){saveName();host({room:String(Math.floor(1e5+Math.random()*9e5)),ph:'lobby',nx:1,pl:{},g:null,titles:{},n:+LS.get('sahra-n')||5,pick:GAME})},
  resume(){saveName();try{host(JSON.parse(LS.get('sahra-host')).H)}catch(e){act.create()}},
  enter(){saveName();sessionStorage.setItem('sahra-in',NET.room);enter(NET.room)},
  home(){location.href=location.pathname},
  // قائمة المشاركة في الجوال (واتساب وغيره)، وإذا مو موجودة ننسخ الرابط
  share(b){const url=NET.url(V.room);if(navigator.share)navigator.share({title:'لمّة',text:'ادخل العب معنا في لمّة! كود الغرفة '+V.room,url}).catch(()=>{});else navigator.clipboard?.writeText(url).then(()=>{b.textContent='انتسخ الرابط';setTimeout(()=>{last.bar=last.m=last.sheet=null;draw()},1500)}).catch(()=>{})},
  ftab(b){ftab=b.dataset.i;studioDraw()},fset(b){my[FACE.KEY.indexOf(ftab)]=+b.dataset.i;keepFace();studioDraw()},nomask(){my[2]=0;keepFace();studioDraw()},frnd(){my=FACE.rnd();keepFace();studioDraw()},
  medit(){sheet='me';draw()},mesave(){saveName();sheet='';room.edit(LS.get('nadra-name')||'لاعب',my);draw()},
  gallery(){room.ctl('pick','')},rnd(){room.ctl('pick',GT.shuffle(fit())[0]);scrollTo(0,0)},go2(b){room.ctl('lobby');room.ctl('pick',b.dataset.i);scrollTo(0,0)},want(b){sheet='';room.want(b.dataset.i);draw()},info(b){sheet='i'+b.dataset.i;draw()},grp(b){grp=b.dataset.i;draw()},
  play(b){room.ctl('play',b.dataset.i)},next(){room.ctl('next')},skip(){room.ctl('skip')},stop(){sheet='';room.ctl('stop')},lobby(){sheet='';room.ctl('lobby')},pick(b){room.ctl('pick',b.dataset.i);scrollTo(0,0)},
  n(b){LS.set('sahra-n',b.dataset.i);room.ctl('n',+b.dataset.i)},pace(b){room.ctl('pace',+b.dataset.i)},kick(b){room.ctl('kick',+b.dataset.i)},unban(){room.ctl('unban')},
  reveal(){sheet='';room.ctl('reveal')},swap(){sheet='';pk='';room.ctl('swap')},close(){sheet='';room.ctl('close')},leave(){room.leave()},ctl(){sheet='ctl';draw()},x(){sheet='';draw()},
  undo(){if(K.length){onStroke({o:'u'});if(V.g.id==='draw')room.stroke({o:'u'})}},clear(){onStroke({o:'c'});if(V.g.id==='draw')room.stroke({o:'c'})},
  solid(){pen.f=pen.f?0:1;tools()},
  ed(){refill=(V.g.v.my&&typeof V.g.v.my!=='object'&&V.g.v.my!==true?String(V.g.v.my):'');room.act({ed:1})},auto(b){room.ctl('auto',+b.dataset.i)},more(){room.ctl('more')},talk(b){room.ctl('talk',+b.dataset.i)},wvs(b){const r=$('rg');r.value=+r.value+ +b.dataset.i;r.dispatchEvent(new Event('input',{bubbles:true}))},
  teld(){telSend()},fk(){fkSend()},wv(){room.act({v:+$('rg').value})},bd(b){bidN=Math.max(1,Math.min(V.g.v.mx,bidN+ +b.dataset.i));$('bn').textContent=bidN},bs(){room.act({n:bidN})},seq(b){const i=+b.dataset.i,k=seq.indexOf(i);k>=0?seq.splice(k,1):seq.push(i);draw()},seqs(){room.act({o:[...seq]})},cat(b){room.ctl('cat',b.dataset.i)},nx(){room.act({nx:1})},
  fkey(b){if(typed.length<5){typed+=b.dataset.i;draw()}},fdel(){typed=typed.slice(0,-1);draw()},fgo(){if(typed.length===5){const t=typed;typed='';room.act({t})}},
  fsel(b){const i=+b.dataset.i,k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else if(sel.length<4)sel.push(i);draw()},fsend(){if(sel.length===4)room.act({s:[...sel]})},
  dc(b){if(!rb)return;const v=V.g.v;rb.c=Math.max(v.b?v.b.c:1,Math.min(v.mx,rb.c+ +b.dataset.i));draw()},df(b){if(rb){rb.f=+b.dataset.i;draw()}},dgo(){if(rb){const o={...rb};rb=null;room.act(o)}},
  merge(b){const i=+b.dataset.i;if(merge===null)merge=i;else{const m=merge;merge=null;if(m!==i)return room.act({m:[m,i]})}draw()}
};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target.classList.contains('veil'))act.x();return}if(b.disabled)return;
  if(b.dataset.l)act[b.dataset.l](b);else if(b.dataset.a)room.act(JSON.parse(b.dataset.a));
  else if(b.dataset.tool){pen.t=+b.dataset.tool;tools()}else if(b.dataset.col){pen.c=+b.dataset.col;if(pen.t<0)pen.t=0;tools()}else if(b.dataset.wid){pen.w=+b.dataset.wid;tools()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f;
  if(f==='t'){const i=$('t'),v=i.value.trim();if(v){room.act({t:v});if(['draw','race','emoji','clue'].includes(V.g.id)||V.g.id==='bid'||V.g.id==='hint'){i.value='';i.focus()}}}
  if(f==='ihj')return room.act({w:hAll(),done:1});if(f==='code'){const c=GT.nz($('cd').value).replace(/\D/g,'');if(c.length!==6){$('cd').focus();return}saveName();history.replaceState(null,'','?r='+c);enter(c)}});
document.addEventListener('visibilitychange',()=>{if(room&&document.visibilityState==='visible')wake()});
draw();
if(NET.room&&sessionStorage.getItem('sahra-in')===NET.room)enter(NET.room);
}
