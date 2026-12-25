import { make, ar, BALL, CLOTH, hex } from './scene.js';
import { simulate, strike, ray, free, ball, R, L, W, FPS } from './physics.js';
import { newGame, judge, player, group, left, legal, canPlace, place, late, rack, kind, HEAD } from './rules.js';
import { think } from './ai.js';
import { snd, wake, play as beep } from './sound.js';
import * as NET from './net.js';

const $ = i => document.getElementById(i), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem('bl-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { v == null ? localStorage.removeItem('bl-' + k) : localStorage.setItem('bl-' + k, JSON.stringify(v)); } catch (e) {} } };
const num = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), copy = o => structuredClone(o);
const I = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`, IC = {
  menu: I('<path d="M5 7h14M5 12h14M5 17h9"/>'), back: I('<path d="M9 5l7 7-7 7"/>'), top: I('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M7 12h10" opacity=".5"/>'), eye: I('<path d="M3 17L21 7M3 17l3-5M21 7l-6 0"/>'), rep: I('<path d="M4 12a8 8 0 108-8H7M10 1L7 4l3 3"/>'),
  play: I('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'), stop: I('<path d="M8 5v14M16 5v14"/>'), hand: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>'), down: I('<path d="M12 5v13M6 13l6 6 6-6"/>'), on: I('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'), off: I('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/>'),
  cpu: I('<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M10 11v2M14 11v2M12 3v3M3 12h3M18 12h3"/>'), two: I('<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 19q1-5 5-5t5 5M13 15q6-3 8 4"/>'), key: I('<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4"/>'), free: I('<path d="M4 20L17 7M17 7l3-3M14 4l6 6"/>') };

const DEF = { place: 'yard', cloth: 'green', pocket: 'normal', aim: 'short', clock: 0, race: 1 };
let cfg = { ...DEF, ...LS.get('cfg', {}) }, level = LS.get('level', 'mid'), cnt = LS.get('cnt', 2), names = LS.get('names', []), me = LS.get('me', ''); if (!me) { me = 'p-' + Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(36)).join('').slice(0, 18).padEnd(12, '0'); LS.set('me', me); }
snd.off = !!LS.get('mute', 0);
const NAMES = { place: { yard: 'المجلس', hall: 'الصالة' }, cloth: { green: 'أخضر', blue: 'أزرق', wine: 'عنابي', camel: 'وبري' }, pocket: { wide: 'واسعة', normal: 'عادية', tight: 'ضيقة' }, aim: { long: 'طويل', short: 'قصير', none: 'بدون' }, clock: { 0: 'مفتوح', 30: '٣٠ ثانية', 45: '٤٥ ثانية', 60: '٦٠ ثانية' }, race: { 1: 'شوط واحد', 2: 'شوطين', 3: '٣ أشواط', 5: '٥ أشواط' }, level: { easy: 'سهل', mid: 'وسط', hard: 'صعب' }, cnt: { 2: 'اثنين', 4: 'أربعة، فريقين' } };

const G = make($('cv'));
// M اللعبة، ph وش يصير الحين: menu aim place run wait think over replay
let M = null, ph = 'menu', aim = { ang: 0, a: 0, b: 0, el: 0, p: 0 }, top = false, tilt = LS.get('tilt', 0.3), moving = false, rep = null, run = null, dirtyAt = 0, spinOpen = false, clockEnd = 0, H = null, J = null, lob = null, netMsg = '', orbit = { a: 0.6, p: 0.5, d: 2.4 }, rv = null, arrange = false, showTrail = true, rec = null, epoch = 0, tipped = LS.get('tip', 0);
const dirty = () => { dirtyAt = performance.now(); }, S = () => M.S, cueBall = () => M.S.b.find(o => o.id === 0);
const mine = () => !!M && (M.mode === 'free' || M.mode === 'local' || (M.mode === 'ai' && S().team === 0) || (M.mode === 'net' && player(S())?.id === me));
const nm = t => M.S.teams[t].map(p => p.n).join(' و');

let tt = 0; const toast = (m, foul = 0, ms = 0) => { const t = $('toast'); if (!m) { t.className = ''; return; } t.textContent = m; t.className = 'on' + (foul ? ' foul' : ''); clearTimeout(tt); tt = setTimeout(() => t.className = '', ms || 2200 + m.length * 35); };
const keep = () => { if (!M || M.mode === 'free') return; if (M.mode === 'net' && !H) return; LS.set('save', M.S.over !== null && won() ? null : { t: Date.now(), mode: M.mode, S: { ...M.S }, level: M.level, room: H?.room, pl: H?.pl }); };
const won = () => M && M.S.over !== null && Math.max(...M.S.score) >= M.S.cfg.race;

// ---------- الشاشات ----------
const seg = (k, v, t = NAMES[k]) => `<div class="seg" role="group" style="--n:${Object.keys(t).length}">${Object.keys(t).map(x => `<button data-a="opt" data-k="${k}" data-v="${x}" aria-pressed="${String(v) === x}">${k === 'cloth' ? `<i class="sw" style="--k:${hex(CLOTH[x])}"></i>` : ''}${t[x]}</button>`).join('')}</div>`;
const head = (t, a = 'menu') => `<div class="top"><button class="sq" data-a="${a}" aria-label="رجوع">${IC.back}</button><h2>${t}</h2></div>`;
const row = (a, k, s, ic, t, d) => `<li><button data-a="${a}"><span class="ico${s ? ' s' : ''}" style="--k:${k}"><i>${ic}</i></span><span><b>${t}</b><small>${d}</small></span></button></li>`;
const field = (i, ph, v) => `<input type="text" data-n="${i}" maxlength="16" autocomplete="off" aria-label="${ph}" placeholder="${ph}" value="${esc(v || '')}">`;
const rules = () => `<h3>المكان</h3>${seg('place', cfg.place)}<h3>لون القماش</h3>${seg('cloth', cfg.cloth)}<h3>الجيوب</h3>${seg('pocket', cfg.pocket)}<h3>خط التصويب</h3>${seg('aim', cfg.aim)}`;
const match = () => `<h3>وقت الضربة</h3>${seg('clock', cfg.clock)}<h3>الفوز بـ</h3>${seg('race', cfg.race)}`;
let scr = 'menu';
const ui = {
  menu: () => { const s = LS.get('save', null), ok = s && s.S && Date.now() - s.t < 24 * 36e5; return `<div class="menu"><h1>بلياردو</h1>${ok ? `<button class="pri wide" data-a="resume">كمّل لعبتك${s.S.cfg.race > 1 ? `، ${ar(s.S.score.join(' - '))}` : ''}</button>` : ''}<ul class="modes">${row('ai', '#e9b01e', 0, IC.cpu, 'ضد الكمبيوتر', 'سهل أو وسط أو صعب')}${row('local', '#1f4fa8', 1, IC.two, 'مع الربع', 'اثنين أو أربعة، كل واحد بدوره')}${row('room', '#c9302c', 0, IC.key, 'غرفة برمز', 'يدخلون عليك من أي مكان')}${row('free', '#1c7a48', 1, IC.free, 'تمرين حر', 'رتّب الكور وعيد الضربة لين تضبط')}</ul><div class="foot"><button data-a="look">الطاولة والمكان</button><button class="sq" style="flex:none" data-a="mute" aria-label="الصوت" aria-pressed="${!snd.off}">${snd.off ? IC.off : IC.on}</button></div></div>`; },
  look: () => `<div class="sheet">${head('الطاولة والمكان')}${rules()}<div class="go"><button class="pri wide" data-a="menu">تمام</button></div></div>`,
  ai: () => `<div class="sheet">${head('ضد الكمبيوتر')}<h3>مستواه</h3>${seg('level', level)}${match()}<h3>خط التصويب</h3>${seg('aim', cfg.aim)}<h3>اسمك</h3>${field(0, 'اسمك', names[0])}<div class="go"><button class="pri wide" data-a="startai">ابدأ</button></div></div>`,
  local: () => `<div class="sheet">${head('مع الربع')}<h3>كم لاعب؟</h3>${seg('cnt', cnt)}<h3>${cnt == 4 ? 'الفريق الأول' : 'الأسماء'}</h3><div class="two">${field(0, 'لاعب ١', names[0])}${field(1, 'لاعب ٢', names[1])}</div>${cnt == 4 ? `<h3>الفريق الثاني</h3><div class="two">${field(2, 'لاعب ٣', names[2])}${field(3, 'لاعب ٤', names[3])}</div>` : ''}${match()}<h3>خط التصويب</h3>${seg('aim', cfg.aim)}<div class="go"><button class="pri wide" data-a="startlocal">ابدأ</button></div></div>`,
  room: () => `<div class="sheet">${head('غرفة برمز')}<h3>اسمك</h3>${field(0, 'اسمك', names[0])}<h3>عندك رمز؟</h3><div class="two" style="grid-template-columns:1fr auto"><input type="text" id="code" inputmode="numeric" maxlength="5" autocomplete="off" aria-label="رمز الغرفة" placeholder="٥ أرقام" value="${ar(NET.asked)}"><button class="${NET.asked ? 'pri' : ''}" data-a="join">ادخل</button></div>${NET.asked ? '' : '<h3>أو افتح غرفتك</h3><button class="pri wide" data-a="open">افتح غرفة</button>'}</div>`,
  lobby: () => { const hst = !!H, p = lob?.pl || []; return `<div class="sheet"><div class="top"><button class="sq" data-a="leave" aria-label="اطلع">${IC.back}</button><h2>الغرفة</h2></div>${lob ? `<p class="code" dir="ltr">${ar(lob.room)}</p>` : ''}${netMsg ? `<p class="wait" style="text-align:center">${esc(netMsg)}</p>` : ''}${hst ? '<button class="wide" data-a="share">أرسل رابط الغرفة</button>' : ''}<h3>اللي بالغرفة</h3><ul class="pls">${p.map((x, i) => `<li>${esc(x.n)}<span>${!x.on ? 'طلع' : p.length > 2 ? (i % 2 ? 'الفريق الثاني' : 'الفريق الأول') : ''}</span></li>`).join('')}</ul>${hst ? `${match()}${rules()}<div class="go">${p.length < 2 ? '<p>ننتظر واحد يدخل على الأقل، ولين أربعة.</p>' : ''}<button class="pri wide" data-a="startnet" ${p.filter(x => x.on).length < 2 ? 'disabled' : ''}>ابدأ</button></div>` : lob ? '<div class="go"><p>صاحب الغرفة يبدأ اللعبة.</p></div>' : ''}</div>`; },
  pause: () => `<div class="sheet"><div class="top"><h2>وقفة</h2></div><div class="stack"><button class="pri" data-a="closeui">كمّل</button>${M.mode === 'net' && !H ? '' : `<button data-a="again">${M.mode === 'free' ? 'رص الكور من جديد' : 'عيد الشوط من أول'}</button>`}${H && M.S.over === null && !mine() ? '<button data-a="skip">تخطَّ دور اللي يلعب</button>' : ''}<button data-a="mute" aria-pressed="${!snd.off}">الصوت: ${snd.off ? 'مقفل' : 'شغال'}</button><button class="quiet" data-a="quit">${M.mode === 'net' ? (H ? 'اقفل الغرفة' : 'اطلع من الغرفة') : 'القائمة'}</button></div>${M.mode === 'net' && !H ? '' : `<h3>خط التصويب</h3>${seg('aim', M.S.cfg.aim)}`}</div>`,
  end: () => { const w = M.S.over, fin = won(), can = M.mode !== 'net' || H; return `<div class="sheet end"><p style="margin:0">${fin && M.S.cfg.race > 1 ? 'فاز بالمباراة' : 'فاز بالشوط'}</p><h2>${esc(nm(w))}</h2><p>${esc(M.S.why)}</p><div class="sc"><small>${esc(nm(0))}</small>${ar(M.S.score[0])}<small>-</small>${ar(M.S.score[1])}<small>${esc(nm(1))}</small></div><div class="stack" style="margin-top:16px">${can ? `<button class="pri" data-a="next">${fin ? 'مباراة جديدة' : 'الشوط الجاي'}</button>` : '<p>صاحب الغرفة يبدأ الشوط الجاي.</p>'}<button data-a="replay">شوف آخر ضربة</button><button class="quiet" data-a="quit">${M.mode === 'net' ? 'اطلع' : 'القائمة'}</button></div></div>`; },
  spin: () => `<div class="sheet spin"><div class="top"><h2>وين تضرب البيضا؟</h2></div><div class="big" id="big" role="application" aria-label="مكان الضربة على البيضا"><i class="pt" id="bp"></i></div><p id="bt"></p><h3>رفع العصا</h3><input type="range" id="el" min="0" max="60" step="1" value="${Math.round(aim.el * 57.3)}" aria-label="رفع العصا"><p id="et"></p><div class="foot"><button data-a="mid">بالوسط</button><button class="pri" data-a="closeui">تمام</button></div></div>`,
  replay: () => `<div class="sheet rep"><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="وقت الإعادة"><div class="seg">${[['back', 'خلف الضربة'], ['ball', 'مع البيضا'], ['pocket', 'من الجيب'], ['side', 'من الجنب'], ['top', 'من فوق']].map(([k, t]) => `<button data-a="cam" data-v="${k}" aria-pressed="${rv.cam === k}">${t}</button>`).join('')}</div><div class="foot"><button class="sq" style="flex:none" data-a="pp" aria-label="${rv.on ? 'وقّف' : 'شغّل'}">${rv.on ? IC.stop : IC.play}</button><button data-a="spd">${{ 1: 'سرعة عادية', 0.5: 'نص السرعة', 0.25: 'ربع السرعة' }[rv.spd]}</button><button data-a="video" ${rec && !rec.file ? 'disabled' : ''}>${rec ? (rec.file ? 'شارك الفيديو' : 'نسجل…') : 'احفظ فيديو'}</button><button class="pri" data-a="endrep" style="min-height:48px;font-size:17px">رجوع</button></div></div>`
};
const draw = () => { const el = $('ui'), f = document.activeElement?.dataset?.k, v = document.activeElement?.dataset?.v, y = el.firstChild?.scrollTop, same = el.dataset.s === scr; el.innerHTML = scr ? ui[scr]() : ''; el.dataset.s = scr || ''; if (same && y) el.firstChild.scrollTop = y; if (f) el.querySelector(`[data-k="${f}"][data-v="${v}"]`)?.focus({ preventScroll: true }); if (scr === 'spin') pt(); hud(); dirty(); };
const go = s => { scr = s; draw(); };

const dots = t => { const s = M.S, g = group(s, t); if (g === null) return `<span>${s.brk ? 'الكسرة' : 'ما تحدد نوعه'}</span>`; const l = left(s, t); if (!l) return `<i class="dot" style="--k:#17171b;box-shadow:0 0 0 1px #fff8"></i><span>باقي السودا</span>`; return [1, 2, 3, 4, 5, 6, 7].map(i => { const id = g ? i + 8 : i; return `<i class="dot${g ? ' s' : ''}${s.b.find(o => o.id === id)?.out ? ' x' : ''}" style="--k:${hex(BALL[i])}"></i>`; }).join(''); };
function hud() {
  const h = $('hud'); h.hidden = !M || ph === 'menu' || ph === 'replay'; if (h.hidden) { h.innerHTML = ''; return; }
  const s = M.S, act = ph === 'aim' && mine(), pl = ph === 'place' && mine(), fr = M.mode === 'free', panel = scr === 'spin' || scr === 'end' || scr === 'pause';
  h.innerHTML = `<div class="bar"><button class="sq" data-a="pause" aria-label="القائمة">${IC.menu}</button>${fr ? '' : [0, 1].map(t => `<div class="pl${s.team === t && s.over === null ? ' on' : ''}"><div><span>${esc(s.team === t && s.teams[t].length > 1 ? player(s).n : nm(t))}</span>${s.cfg.race > 1 ? `<b>${ar(s.score[t])}</b>` : ''}</div><p>${dots(t)}</p>${s.team === t && s.cfg.clock && (ph === 'aim' || ph === 'place') ? '<i class="clk" id="clk"></i>' : ''}</div>`).join('')}</div>`
    + (panel ? '' : `<div class="tools">${rep && (ph === 'aim' || ph === 'place') ? `<button data-a="replay">${IC.rep}الإعادة</button>` : ''}${fr && (act || pl) ? `${M.prev ? '<button data-a="redo">عيد الضربة</button>' : ''}<button data-a="arr" aria-pressed="${arrange}">${arrange ? 'خلصت الترتيب' : 'رتّب الكور'}</button>${arrange && s.b.some(o => o.out) ? '<button data-a="all">رجّع الطايحة</button>' : ''}` : ''}${act && s.hand && !fr ? `<button data-a="mv">${IC.hand}حرّك البيضا</button>` : ''}${act ? `<button data-a="top" aria-label="${top ? 'منظور العصا' : 'من فوق'}">${top ? IC.eye : IC.top}${top ? 'من العصا' : 'من فوق'}</button><button class="cueb" data-a="spin" aria-label="وين تضرب البيضا"><i class="pt" id="sp"></i></button>` : ''}</div>`
      + (pl && !arrange ? '<button class="pri mid" data-a="ok">تمام هنا</button>' : '') + (act ? `<div class="pow${top ? ' t' : ''}" id="pow" role="slider" tabindex="0" aria-label="قوة الضربة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><em></em><b>اسحب<br>واترك</b>${IC.down}</div>` : ''));
  const p = $('sp'); if (p) { p.style.left = 50 + aim.a * 50 + '%'; p.style.top = 50 - aim.b * 50 + '%'; }
}
const pt = () => { const p = $('bp'); if (!p) return; p.style.left = 50 + aim.a * 50 + '%'; p.style.top = 50 - aim.b * 50 + '%'; const v = Math.abs(aim.b) < 0.08 ? '' : aim.b > 0 ? 'تكمل قدام' : 'ترجع ورا', h = Math.abs(aim.a) < 0.08 ? '' : aim.a > 0 ? 'دوران يمين' : 'دوران يسار'; $('bt').textContent = [v, h].filter(Boolean).join('، ') || 'ضربة بالوسط'; $('et').textContent = aim.el > 0.1 ? (h ? 'البيضا تلف بمسارها' : 'ارفعها مع دوران عشان تلف البيضا') : 'العصا نايمة'; const s = $('sp'); if (s) { s.style.left = p.style.left; s.style.top = p.style.top; } };

// ---------- سير اللعب ----------
function begin(mode, teams, st) {
  epoch++; if (!st) st = newGame({ ...cfg }, teams, Math.random() < 0.5 ? 0 : 1);
  M = { mode, S: st, level, prev: null }; rep = null; run = null; arrange = false; G.trail(null); setup(M.S.cfg); scr = ''; turn(true);
}
function aimNearest() { const c = cueBall(), s = M.S, t = M.mode === 'free' || s.brk ? s.b.filter(o => o.id && !o.out) : s.b.filter(o => !o.out && legal(s, o.id)); if (!t.length) return; const n = t.reduce((a, b) => Math.hypot(a.x - c.x, a.z - c.z) < Math.hypot(b.x - c.x, b.z - c.z) ? a : b); aim.ang = Math.atan2(n.z - c.z, n.x - c.x); }
function turn(first) {
  const s = M.S; Object.assign(aim, { a: 0, b: 0, el: 0, p: 0 }); G.set(s.b); keep(); spinOpen = false; run = null;
  if (s.over !== null) { ph = 'over'; G.cue(0); G.aim(null); if (first !== 2) beep('win'); go('end'); return; }
  if (scr === 'end' || scr === 'spin') scr = '';
  aimNearest(); clockEnd = s.cfg.clock && M.mode !== 'free' ? Date.now() + s.cfg.clock * 1000 : 0; top = false;
  if (M.mode === 'ai' && s.team === 1) { ph = 'think'; clockEnd = 0; const e = ++epoch; draw(); const t = Date.now(); think(copy(s), M.level).then(m => setTimeout(() => { if (e !== epoch || ph !== 'think') return; if (m.place) Object.assign(cueBall(), m.place); G.set(M.S.b); const from = aim.ang, d = Math.atan2(Math.sin(m.shot.ang - from), Math.cos(m.shot.ang - from)); let k = 0; const iv = setInterval(() => { if (e !== epoch) return clearInterval(iv); k++; const u = Math.min(1, k / 22); aim.ang = from + d * (1 - (1 - u) ** 3); aim.p = Math.max(0, (k - 22) / 14) * Math.min(1, m.shot.v / 8); dirty(); if (k >= 36) { clearInterval(iv); shoot(m.shot); } }, 28); }, Math.max(0, 500 - Date.now() + t))); return; }
  ph = s.hand === 1 && M.mode !== 'free' ? 'place' : 'aim'; draw();
  if (mine()) { if (!first && M.mode !== 'free') beep('turn'); if (!tipped) { tipped = 1; LS.set('tip', 1); setTimeout(() => toast('حرّك إصبعك يمين ويسار عشان تصوّب، واسحب القوة لتحت واترك.', 0, 7000), 700); } }
}
const vel = p => 0.3 + Math.pow(p, 1.5) * 8.2;
// تنطلق الضربة: تنحسب كاملة، وبعدها تنعرض
function shoot(shot, res) {
  if (ph === 'run') return; if (ph === 'replay') endRep(true);
  shot = { ...shot, s: shot.s || strike(shot.ang, shot.v, shot.a, shot.b, shot.el) }; const s = M.S, st = copy(s.b); epoch++;
  const r = simulate(st, shot, s.cfg.pocket); r.ids = st.map(o => o.id); r.shot = shot; r.start = st; r.cfg = s.cfg; rep = r; M.prev = { b: st, aim: { ...aim, ang: shot.ang } };
  run = { t: -0.13, e: 0, pull: Math.max(0.03, aim.p * 0.28), res: res || null, c: { ...cueBall() }, end: (r.frames.length - 1) / FPS };
  if (M.mode === 'net') { if (H) { run.res = judge(s, r); H.net.all({ t: 'shot', n: s.n, shot, b: st, res: run.res }); LS.set('save', { t: Date.now(), mode: 'net', S: run.res.S, room: H.room, pl: H.pl }); } else if (!res) J.net.send({ t: 'shot', n: s.n, shot, x: cueBall().x, z: cueBall().z }); }
  ph = 'run'; clockEnd = 0; if (scr === 'spin' || scr === 'pause') scr = ''; G.aim(null); G.halo(null); draw();
}
function settle() { // وقفت الكور
  const s = M.S; if (M.mode === 'free') { s.b = rep.balls.map(o => ({ ...o })); const c = cueBall(); if (c.out) { c.out = 0; c.q = [0, 0, 0, 1]; s.hand = 0; const f = [[HEAD, 0], [HEAD - 0.1, 0], [HEAD, 0.2], [HEAD, -0.2], [HEAD - 0.2, 0.3]].find(p => free(s.b, ...p)) || [0, 0]; c.x = f[0]; c.z = f[1]; } if (showTrail) G.trail(rep); return turn(); }
  const j = M.mode === 'net' ? run.res : judge(s, rep); if (!j) return; apply(j); }
function apply(j) { const was = player(M.S); M.S = j.S; run = null; const nx = M.S.over === null ? player(M.S) : null, set = j.msg.map(m => m.endsWith(' له') ? `${was.n} له ${m.slice(0, -3)}` : m);
  if (M.S.over === null) { if (j.foul) toast(`فاول على ${was.n}: ${j.foul}. ${nx.n} يحط البيضا ${M.S.hand === 2 ? 'ورا الخط' : 'وين ما يبي'}.`, 1); else if (set.length) toast(set.join('. ')); else if (!j.keep) toast(`دور ${nx.n}`, 0, 1500); }
  turn(); }
const timeUp = () => { const was = player(M.S).n; M.S = late(M.S); toast(`خلص وقت ${was}. دور ${player(M.S).n}.`, 1); if (H) H.net.all({ t: 'st', S: M.S, m: `خلص وقت ${was}. دور ${player(M.S).n}.` }); turn(); };
function next() { const s = M.S, fin = won(), f = 1 - s.start; const n = newGame(s.cfg, s.teams, f, fin ? [0, 0] : s.score); M.S = n; rep = null; M.prev = null; G.trail(null); if (H) H.net.all({ t: 'st', S: n }); scr = ''; turn(); }

// ---------- الإعادة ----------
function startRep() { if (!rep) return; rv = { back: ph, scr, t: 0, on: true, spd: 0.5, cam: 'back', e: 0 }; ph = 'replay'; G.cue(0); G.aim(null); G.halo(null); setup(rep.cfg); toast(''); go('replay'); }
function endRep(quiet) { if (!rv) return; stopRec(true); ph = rv.back; const s = rv.scr; rv = null; G.set(M.S.b); if (!quiet) { scr = s; draw(); } else scr = ''; }
function record() { if (rec?.file) { const f = rec.file; if (navigator.canShare?.({ files: [f] })) navigator.share({ files: [f] }).catch(() => {}); else { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); } return; }
  const cv = $('cv'), mt = window.MediaRecorder && ['video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)); if (!mt || !cv.captureStream) return toast('جهازك ما يدعم حفظ الفيديو من هنا. جرّب تسجيل الشاشة.');
  try { const r = new MediaRecorder(cv.captureStream(60), { mimeType: mt, videoBitsPerSecond: 9e6 }), ch = []; rec = { r }; r.ondataavailable = e => e.data.size && ch.push(e.data); r.onstop = () => { if (!rec || rec.r !== r) return; if (rec.drop) { rec = null; return; } const ty = mt.split(';')[0]; rec = { r, file: new File(ch, 'بلياردو.' + ty.split('/')[1], { type: ty }) }; if (ph === 'replay') { draw(); toast('الفيديو جاهز.'); } }; r.start(); rv.t = -0.4; rv.e = 0; rv.on = true; draw(); } catch (e) { rec = null; toast('ما قدرنا نسجل. جرّب تسجيل الشاشة.'); } }
const stopRec = drop => { if (!rec) return; if (rec.file) { if (drop) rec = null; return; } rec.drop = drop; if (rec.r.state !== 'inactive') rec.r.stop(); };

// ---------- الغرفة ----------
const nameOf = () => (names[0] || '').trim() || 'لاعب';
const setNet = m => { netMsg = m; if (scr === 'lobby') draw(); else if (m && M) toast(m); };
const lobby = () => { lob = { room: H.room, pl: H.pl.map(p => ({ n: p.n, on: p.on })) }; H.net.all({ t: 'lob', lob, cfg }); if (scr === 'lobby') draw(); };
function openRoom(sv) {
  H = { room: sv?.room || String(10000 + Math.floor(Math.random() * 89999)), pl: sv?.pl || [{ id: me, n: nameOf(), on: true }] }; H.pl.forEach(p => p.on = p.id === me); const inGame = () => M?.mode === 'net';
  H.net = NET.host({ room: H.room, onNet: setNet,
    onHi(id, m) { const p = H.pl.find(x => x.id === id); if (!p && inGame()) return 'اللعبة بدأت، انتظرهم يخلصون.'; if (!p && H.pl.length >= 4) return 'الغرفة مليانة.'; const n = String(m.n || '').trim().slice(0, 16) || 'لاعب'; if (p) p.on = true; else H.pl.push({ id, n: H.pl.some(x => x.n === n) ? n + ' ' + ar(H.pl.length + 1) : n, on: true }); return ''; },
    onMsg(id, m) { const pl = H.pl.find(p => p.id === id); if (!pl) return; if (m.t === 'hi') { lobby(); if (inGame()) { H.net.to(id, { t: 'st', S: run?.res ? run.res.S : M.S }); toast(`${pl.n} رجع`); } return; }
      if (m.t === 'bye') return this.onDrop(id, 1); if (!inGame()) return; const turnNow = ['aim', 'place', 'replay'].includes(ph) && player(M.S)?.id === id && M.S.over === null;
      if (m.t === 'aim' && turnNow) { ghost(m); H.net.all(m, id); }
      else if (m.t === 'shot' && turnNow && m.n === M.S.n && okShot(m.shot)) { if (M.S.hand && canPlace(M.S, +m.x, +m.z)) Object.assign(cueBall(), { x: +m.x, z: +m.z }); aim.p = clamp((m.shot.v - 0.3) / 8.2, 0, 1); aim.ang = m.shot.ang; shoot(m.shot); } },
    onDrop(id, bye) { const p = H.pl.find(x => x.id === id); if (!p) return; p.on = false; if (!inGame()) H.pl = H.pl.filter(x => x.id !== id); else toast(`${p.n} انقطع اتصاله. ننتظره، أو تخطَّ دوره من القائمة.`, 0, 5000); lobby(); } });
  scr = 'lobby'; ph = 'menu'; lobby(); draw();
}
const okShot = s => s && [s.ang, s.v, s.a, s.b, s.el].every(Number.isFinite) && s.v > 0 && s.v <= 8.6 && s.a * s.a + s.b * s.b <= 0.31 && s.el >= 0 && s.el <= 1.06 && (delete s.s, true);
const ghost = m => { if (ph === 'replay' || ph === 'run' || mine() || ![m.g, m.p, m.x, m.z, m.a, m.b, m.e].every(Number.isFinite)) return; Object.assign(aim, { ang: m.g, p: clamp(m.p, 0, 1), a: m.a, b: m.b, el: m.e }); if (M.S.hand) { const c = cueBall(); c.x = clamp(m.x, -L, L); c.z = clamp(m.z, -W, W); G.set(M.S.b); if (ph === 'place' && m.d) ph = 'aim'; } dirty(); };
function joinRoom(code) {
  J = {}; lob = null; J.net = NET.join({ room: code, onNet: setNet, hello: () => ({ id: me, n: nameOf() }), onEnd(m) { J = null; lob = null; if (m) toast(m, 0, 5000); home(); },
    onMsg(m) { if (m.t === 'lob') { lob = m.lob; if (m.cfg && !M) { setup({ ...cfg, ...m.cfg }); } if (scr === 'lobby') draw(); }
      else if (m.t === 'aim' && M) ghost(m);
      else if (m.t === 'st' && m.S) { if (m.m) toast(m.m, 1); if (!M) begin('net', null, m.S); else { if (ph === 'replay') endRep(true); epoch++; M.S = m.S; setup(m.S.cfg); if (scr === 'end') scr = ''; turn(m.S.over !== null ? 2 : 0); } }
      else if (m.t === 'shot' && M) { if (ph === 'run' && run && m.n === M.S.n) { run.res = m.res; if (run.done) settle(); } else if (m.n === M.S.n) { M.S.b = m.b; aim.p = clamp((m.shot.v - 0.3) / 8.2, 0, 1); aim.ang = m.shot.ang; shoot(m.shot, m.res); } else { M.S = m.res.S; turn(); } } } });
  scr = 'lobby'; ph = 'menu'; draw();
}
let sentAt = 0; const tell = force => { if (M?.mode !== 'net' || !mine()) return; const n = performance.now(); if (!force && n - sentAt < 90) return; sentAt = n; const c = cueBall(), m = { t: 'aim', g: aim.ang, p: aim.p, a: aim.a, b: aim.b, e: aim.el, x: c.x, z: c.z, d: ph === 'aim' ? 1 : 0 }; H ? H.net.all(m) : J?.net.send(m); };
function home() { epoch++; M = null; ph = 'menu'; run = null; rep = null; rv = null; top = false; H = J = null; netMsg = ''; G.cue(0); G.aim(null); G.halo(null); G.trail(null); demo(); setup(cfg); go('menu'); }
const demo = () => { const b = rack(() => 0.37); b[0].x = HEAD; G.set(b); };

// ---------- الأزرار ----------
const A = {
  menu: () => go('menu'), look: () => go('look'), ai: () => go('ai'), local: () => go('local'), room: () => go('room'), closeui() { scr = ''; draw(); }, pause: () => go('pause'),
  opt(b) { const k = b.dataset.k; let v = b.dataset.v; if (k === 'level') { level = v; LS.set('level', v); } else if (k === 'cnt') { cnt = +v; LS.set('cnt', cnt); } else { if (k === 'clock' || k === 'race') v = +v; if (scr === 'pause') { M.S.cfg = { ...M.S.cfg, [k]: v }; if (H) H.net.all({ t: 'st', S: M.S }); } cfg = { ...cfg, [k]: v }; LS.set('cfg', cfg); if (!M) setup(cfg); if (H && !M) lobby(); } draw(); },
  mute() { snd.off = !snd.off; LS.set('mute', snd.off ? 1 : 0); draw(); beep('turn'); },
  startai: () => begin('ai', [[{ n: nameOf() === 'لاعب' ? 'أنت' : nameOf() }], [{ n: 'الكمبيوتر' }]]),
  startlocal() { const seen = {}, n = i => { let x = (names[i] || '').trim() || 'لاعب ' + ar(i + 1); while (seen[x]) x += ' ' + ar(i + 1); seen[x] = 1; return { n: x }; }; begin('local', cnt === 4 ? [[n(0), n(1)], [n(2), n(3)]] : [[n(0)], [n(1)]]); },
  free() { const s = newGame({ ...cfg, clock: 0, race: 1 }, [[{ n: '' }], [{ n: '' }]], 0); s.hand = 0; begin('free', null, s); },
  resume() { const s = LS.get('save', null); if (!s) return go('menu'); level = s.level || level; if (s.mode === 'net') { openRoom(s); begin('net', null, s.S); } else begin(s.mode, null, s.S); },
  open: () => openRoom(), join() { const c = num($('code').value).replace(/\D/g, ''); if (c.length !== 5) return toast('الرمز ٥ أرقام.'); joinRoom(c); },
  share() { const u = NET.link(H.room); if (navigator.share) navigator.share({ title: 'بلياردو', text: `تعال نلعب بلياردو. رمز الغرفة ${ar(H.room)}`, url: u }).catch(() => {}); else navigator.clipboard?.writeText(u).then(() => toast('نسخنا لك الرابط.')).catch(() => toast(u)); },
  startnet() { const p = H.pl.filter(x => x.on).map(({ id, n }) => ({ id, n })); H.pl = H.pl.filter(x => x.on); if (p.length < 2) return; const s = newGame({ ...cfg }, [p.filter((_, i) => i % 2 === 0), p.filter((_, i) => i % 2)], Math.random() < 0.5 ? 0 : 1); begin('net', null, s); H.net.all({ t: 'st', S: s }); },
  leave() { if (H) H.net.close(); if (J) { const n = J.net; J = null; n.close(); } home(); }, quit() { if (M?.mode === 'net') { if (H) LS.set('save', null); A.leave(); } else home(); },
  again() { if (M.mode === 'free') return A.free(); const s = M.S; M.S = newGame(s.cfg, s.teams, s.start, s.over !== null ? s.score : s.score); rep = null; epoch++; if (H) H.net.all({ t: 'st', S: M.S }); scr = ''; if (ph === 'replay') rv = null; turn(); },
  skip() { if (ph === 'run') return; const w = player(M.S).n; M.S = late(M.S); M.S.hand = 0; M.S.foul = ''; if (M.S.brk) M.S.hand = 2; H.net.all({ t: 'st', S: M.S }); toast(`تخطينا دور ${w}`); scr = ''; turn(); },
  next, replay: startRep, endrep: () => endRep(), cam(b) { rv.cam = b.dataset.v; rv.jump = 1; draw(); }, pp() { if (!rv.on && rv.t >= (rep.frames.length - 1) / FPS) { rv.t = 0; rv.e = 0; } rv.on = !rv.on; draw(); }, spd() { rv.spd = { 1: 0.25, 0.25: 0.5, 0.5: 1 }[rv.spd]; draw(); }, video: record,
  top() { top = !top; draw(); }, spin: () => go('spin'), mid() { aim.a = aim.b = aim.el = 0; draw(); tell(1); }, mv() { ph = 'place'; draw(); }, ok() { const c = cueBall(); if (!canPlace(M.S, c.x, c.z)) return toast('ما ينفع هنا، حرّكها شوي.'); ph = 'aim'; aimNearest(); draw(); tell(1); },
  arr() { arrange = !arrange; ph = arrange ? 'place' : 'aim'; if (!arrange) aimNearest(); draw(); }, all() { for (const o of M.S.b) if (o.out) { let i = 0; do { o.x = (Math.random() - 0.5) * 1.8; o.z = (Math.random() - 0.5) * 0.9; } while (M.S.b.some(k => k !== o && !k.out && Math.hypot(k.x - o.x, k.z - o.z) < 2.1 * R) && i++ < 200); o.out = 0; o.q ||= [0, 0, 0, 1]; } G.set(M.S.b); draw(); },
  redo() { const p = M.prev; M.S.b = copy(p.b); G.set(M.S.b); Object.assign(aim, p.aim, { p: 0 }); ph = 'aim'; arrange = false; draw(); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; wake(); A[b.dataset.a]?.(b); });
document.addEventListener('input', e => { const t = e.target; if (t.dataset.n != null) { names[+t.dataset.n] = t.value.slice(0, 16); LS.set('names', names); } else if (t.id === 'el') { aim.el = t.value / 57.3; pt(); dirty(); tell(); } else if (t.id === 'scrub') { rv.on = false; rv.t = t.value / 1000 * (rep.frames.length - 1) / FPS; rv.e = rep.ev.findIndex(v => v.t > rv.t); if (rv.e < 0) rv.e = rep.ev.length; dirty(); } });
document.addEventListener('change', e => { if (e.target.id === 'scrub') draw0(); }); const draw0 = () => { const b = document.querySelector('[data-a=pp]'); if (b) { b.innerHTML = rv.on ? IC.stop : IC.play; b.setAttribute('aria-label', rv.on ? 'وقّف' : 'شغّل'); } };

// ---------- اللمس ----------
const cv = $('cv'), P = new Map(); let grab = null, pinch = 0, moved = 0;
const norm = e => [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2];
cv.addEventListener('pointerdown', e => { wake(); cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); moved = 0; if (scr === 'spin' || scr === 'pause') { scr = ''; draw(); }
  if (ph === 'place' && mine()) { const p = G.pick(...norm(e)); if (!p) return; let o = cueBall(); if (arrange) { o = M.S.b.filter(k => !k.out).reduce((a, b) => Math.hypot(a.x - p.x, a.z - p.z) < Math.hypot(b.x - p.x, b.z - p.z) ? a : b); if (Math.hypot(o.x - p.x, o.z - p.z) > R * 3) o = null; } if (o) { const near = Math.hypot(o.x - p.x, o.z - p.z) < R * 4; grab = { o, dx: near ? o.x - p.x : 0, dz: near ? o.z - p.z : 0 }; put(p); } } });
const put = p => { const o = grab.o, x = clamp(p.x + grab.dx, -L + R, M.S.hand === 2 && !arrange ? HEAD : L - R), z = clamp(p.z + grab.dz, -W + R, W - R); if (M.S.b.every(k => k === o || k.out || (k.x - x) ** 2 + (k.z - z) ** 2 >= 4.05 * R * R)) { o.x = x; o.z = z; G.set(M.S.b); dirty(); tell(); } };
cv.addEventListener('pointermove', e => { const q = P.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; P.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); dirty();
  if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) { if (ph === 'replay') { orbit.d = clamp(orbit.d * pinch / d, 0.5, 2.9); rv.cam = 'free'; } else tilt = clamp(tilt - (d - pinch) * 0.003, 0, 1); } pinch = d; return; }
  if (grab) { const p = G.pick(...norm(e)); if (p) put(p); return; }
  if (ph === 'replay') { if (rv.cam !== 'free') { free0(); rv.cam = 'free'; document.querySelectorAll('[data-a=cam]').forEach(b => b.setAttribute('aria-pressed', false)); } orbit.a -= dx * 0.007; orbit.p = clamp(orbit.p + dy * 0.005, 0.12, 1.5); return; }
  if (ph === 'aim' && mine()) { if (top) { const c = G.screen(cueBall().x, cueBall().z), cx = c.x * innerWidth, cy = c.y * innerHeight, a = Math.atan2(e.clientY - cy, e.clientX - cx), b = Math.atan2(e.clientY - dy - cy, e.clientX - dx - cx), far = Math.hypot(e.clientX - cx, e.clientY - cy); if (far > 24) aim.ang += clamp(Math.atan2(Math.sin(a - b), Math.cos(a - b)), -0.4, 0.4); }
    else { const s = Math.abs(dx); aim.ang += dx * (s < 1.6 ? 0.0009 : s < 5 ? 0.002 : 0.0036); if (Math.abs(dy) > s) { tilt = clamp(tilt + dy * 0.003, 0, 1); LS.set('tilt', tilt); } } tell(); } });
const up = e => { if (!P.delete(e.pointerId)) return; pinch = 0; if (grab) { grab = null; tell(1); return; }
  if (moved < 7 && ph === 'aim' && mine()) { const p = G.pick(...norm(e)); if (p) { const c = cueBall(), o = M.S.b.filter(k => k.id && !k.out).find(k => Math.hypot(k.x - p.x, k.z - p.z) < R * 2.4); if (o) { aim.ang = Math.atan2(o.z - c.z, o.x - c.x); dirty(); tell(1); } } } };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('wheel', e => { if (ph === 'replay') orbit.d = clamp(orbit.d * (1 + e.deltaY * 0.001), 0.5, 2.9); else tilt = clamp(tilt + e.deltaY * 0.0006, 0, 1); dirty(); }, { passive: true });
// شريط القوة ونقطة الضرب
let pow = null; const setP = p => { aim.p = clamp(p, 0, 1); const el = $('pow'); if (el) { el.children[0].style.transform = `scaleY(${aim.p})`; el.children[1].style.top = aim.p * 100 + '%'; el.children[2].style.opacity = el.children[3].style.opacity = aim.p > 0.02 ? 0 : 1; el.setAttribute('aria-valuenow', Math.round(aim.p * 100)); } dirty(); tell(); };
const fire = () => { if (ph === 'aim' && mine() && aim.p > 0.03) shoot({ ang: aim.ang, v: vel(aim.p), a: aim.a, b: aim.b, el: aim.el }); else setP(0); };
document.addEventListener('pointerdown', e => { const el = e.target.closest('#pow'); if (el) { wake(); pow = { y: e.clientY, h: el.clientHeight * 0.86, id: e.pointerId }; el.setPointerCapture(e.pointerId); setP(0); } const b = e.target.closest('#big'); if (b) { b.setPointerCapture(e.pointerId); b.on = 1; dot(b, e); } });
document.addEventListener('pointermove', e => { if (pow && e.pointerId === pow.id) setP((e.clientY - pow.y) / pow.h); const b = e.target.closest?.('#big'); if (b?.on) dot(b, e); });
document.addEventListener('pointerup', e => { if (pow && e.pointerId === pow.id) { pow = null; fire(); } const b = $('big'); if (b) b.on = 0; }); document.addEventListener('pointercancel', () => { if (pow) { pow = null; setP(0); } });
const dot = (b, e) => { const q = b.getBoundingClientRect(); let x = (e.clientX - q.left) / q.width * 2 - 1, y = 1 - (e.clientY - q.top) / q.height * 2; const m = Math.hypot(x, y); if (m > 0.55) { x *= 0.55 / m; y *= 0.55 / m; } if (m < 0.06) x = y = 0; aim.a = x; aim.b = y; pt(); dirty(); tell(); };
addEventListener('keydown', e => { if (e.target.matches('input')) return; if (e.key === 'Escape') { if (ph === 'replay') return endRep(); if (M && ph !== 'over') return scr ? A.closeui() : go('pause'); } if (ph !== 'aim' || !mine() || scr) return; const f = e.shiftKey ? 0.001 : 0.012; if (e.key === 'ArrowLeft') aim.ang -= f; else if (e.key === 'ArrowRight') aim.ang += f; else if (e.key === 'ArrowDown') { e.preventDefault(); setP(aim.p + 0.03); } else if (e.key === 'ArrowUp') { e.preventDefault(); setP(aim.p - 0.03); } else if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('button')) { wake(); fire(); } else return; dirty(); tell(); });

// ---------- الكاميرا والعرض ----------
const V = G.V, UP = V(0, 1, 0), free0 = () => { const p = G.cam.position; orbit.d = clamp(p.length(), 0.5, 2.9); orbit.p = clamp(Math.asin(clamp(p.y / p.length(), -1, 1)), 0.12, 1.5); orbit.a = Math.atan2(p.z, p.x); };
const topView = clean => { // الطاولة كاملة بالمساحة الفاضية بين الأزرار
  const w = innerWidth, h = innerHeight, tall = w < h, t = Math.tan(G.cam.fov * Math.PI / 360), y0 = clean ? 12 : 76, y1 = h - (clean ? 190 : tall ? 226 : 12), px = Math.min((w - (tall ? 16 : clean ? 40 : 300)) / (tall ? 1.46 : 2.6), (y1 - y0) / (tall ? 2.6 : 1.46)), d = h / px / (2 * t), o = (h / 2 - (y0 + y1) / 2) / px;
  return [tall ? V(-o, d, 0) : V(0, d, o), tall ? V(-o, 0, 0) : V(0, 0, o), tall ? V(1, 0, 0) : V(0, 0, -1), d]; };
let jump = true;
function camera(now, dt) {
  const tall = G.cam.aspect < 1; let pos, at, upv = UP, k = 1 - Math.exp(-dt * 7), near = 0.03;
  const behind = (c, a, t, d0) => { const d = (d0 || (tall ? 1.0 : 0.8)) + t * 0.9, p = 0.24 + t * 0.95, dx = Math.cos(a), dz = Math.sin(a); return [V(c.x - dx * d * Math.cos(p), R + d * Math.sin(p), c.z - dz * d * Math.cos(p)), V(c.x + dx * 0.55 * (1 - t), 0, c.z + dz * 0.55 * (1 - t))]; };
  if (ph === 'menu') { const a = 0.3 + Math.sin(now / 9000) * 0.28, wide = innerWidth >= 820; pos = V(Math.cos(a) * 2.45, 1.05, Math.sin(a) * 1.9); at = V(0.1, tall ? -0.95 : 0, 0); if (wide) { const r = V(-Math.sin(a), 0, Math.cos(a)); at.addScaledVector(r, -0.75); } k = 1 - Math.exp(-dt * 3); dirty(); }
  else if (ph === 'replay') { const n = rep, t = Math.max(0, rv.t), c0 = n.start.find(o => o.id === 0); if (rv.cam === 'free') { const c = Math.cos(orbit.p) * orbit.d; pos = V(Math.cos(orbit.a) * c, Math.sin(orbit.p) * orbit.d, Math.sin(orbit.a) * c); at = V(0, 0, 0); k = 1; } else if (rv.cam === 'top') [pos, at, upv, near] = topView(1), near -= 0.9; else if (rv.cam === 'ball') { const m = G.balls.get(0).position; [pos, at] = behind({ x: m.x, z: m.z }, n.shot.ang, 0.12, 0.62); k = 1 - Math.exp(-dt * 5); } else if (rv.cam === 'pocket') { const p = n.potted[0] ? n.potted[0].p : 5, x = [-1, -1, 0, 0, 1, 1][p], z = p % 2 ? 1 : -1; pos = V(x * (L + 0.4), 0.42, z * (W + (x ? 0.32 : 0.6))); at = V(x * 0.35, -0.05, -z * 0.05); } else if (rv.cam === 'side') { pos = V(0.1, 0.95, tall ? 2.5 : 1.7); at = V(0, -0.05, 0); } else { [pos, at] = behind(c0, n.shot.ang, 0.32, tall ? 1.45 : 1.15); } if (rv.jump || !rv.seen) { k = 1; rv.jump = 0; rv.seen = 1; } }
  else if (ph === 'place' || (top && ph !== 'over')) { [pos, at, upv, near] = topView(); near -= 0.9; }
  else if (ph === 'over') { const a = now / 6000; pos = V(Math.cos(a) * 2.1, 1.1, Math.sin(a) * 1.7); at = V(0, tall ? -0.6 : 0, 0); dirty(); k = 1 - Math.exp(-dt * 2); }
  else if (ph === 'run') { const u = clamp(run.t / 0.9, 0, 1), c = run.c; [pos, at] = behind(c, rep.shot.ang, tilt + (0.5 - tilt) * u, (tall ? 1.0 : 0.8) + u * 0.45); at.lerp(V(0.1 * Math.cos(rep.shot.ang), 0, 0), u * 0.45); k = 1 - Math.exp(-dt * 4); }
  else { [pos, at] = behind(cueBall(), aim.ang, tilt); if (scr === 'spin' && tall) at.y -= 0.32; }
  G.cam.near = Math.max(0.03, near); G.cam.updateProjectionMatrix(); const far = G.cam.position.distanceToSquared(pos) + (ph === 'menu' ? 1 : 0); G.view(pos, at, upv, jump ? 1 : k); { const p = G.cam.position; let far = 0; for (const x of [-L, L]) for (const z of [-W, W]) far = Math.max(far, Math.hypot(p.x - x, p.y, p.z - z)); const tp = near > 0.5; if (ph === 'replay' && rv.cam === 'ball') { const m = G.balls.get(0).position; G.focus(p.distanceTo(m) + 0.45, 1.4); } else G.focus(tp ? 9 : far + 0.05, 2.2); } if (far > 1e-6) dirty(); jump = false;
}
let last = 0, slow = 0, tk = 0;
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now;
  if (ph === 'run') { const o = run.t; run.t += dt; dirty(); const c = run.c; if (run.t < 0) G.cue(1, c, rep.shot.ang, run.pull * -run.t / 0.13, rep.shot.a, rep.shot.b, rep.shot.el); else { if (o < 0) beep('cue', rep.shot.v); G.cue(run.t < 0.35, c, rep.shot.ang, 0.012 + run.t * 0.25, rep.shot.a, rep.shot.b, rep.shot.el); G.frame(rep, run.t); while (run.e < rep.ev.length && rep.ev[run.e].t <= run.t) { const v = rep.ev[run.e++]; beep(v.k, v.v); if (v.k === 'pot') navigator.vibrate?.(18); } if (run.t >= run.end + 0.25 && !run.done) { run.done = 1; settle(); } } }
  else if (ph === 'replay') { const end = (rep.frames.length - 1) / FPS, o = rv.t; if (rv.on) { rv.t += dt * rv.spd; dirty(); if (o < 0 && rv.t >= 0 || o === 0) beep('cue', rep.shot.v); while (rv.e < rep.ev.length && rep.ev[rv.e].t <= rv.t) { const v = rep.ev[rv.e++]; beep(v.k, v.v); } if (rv.t >= end + (rec && !rec.file ? 0.5 : 0)) { rv.t = end; rv.on = false; if (rec && !rec.file) stopRec(); else draw0(); } const s = $('scrub'); if (s) s.value = 1000 * clamp(rv.t / end, 0, 1); } G.frame(rep, Math.max(0, rv.t)); G.cue(0); }
  else if (M && ['aim', 'place', 'think'].includes(ph) && now - dirtyAt < 700) { const c = cueBall(), on = ph !== 'place'; if (on) { const h = ray(M.S.b, c.x, c.z, aim.ang), o = h.id != null && M.S.b.find(k => k.id === h.id); G.aim(ph === 'think' ? null : c, aim.ang, h, o, mine() ? M.S.cfg.aim : 'short'); G.ringColor(M.mode === 'free' || !o || legal(M.S, h.id)); G.cue(!top || ph === 'think' || aim.p > 0, c, aim.ang, 0.012 + aim.p * 0.28, aim.a, aim.b, aim.el); if (top) G.cue(1, c, aim.ang, 0.012 + aim.p * 0.28, aim.a, aim.b, aim.el); G.halo(null); } else { G.cue(0); G.aim(null); G.halo(arrange ? grab?.o : c, arrange || canPlace(M.S, c.x, c.z)); } }
  if (clockEnd && M && (ph === 'aim' || ph === 'place' || ph === 'replay')) { const l = clockEnd - Date.now(), el = $('clk'), s = Math.ceil(l / 1000); if (el) { el.style.transform = `scaleX(${clamp(l / 1000 / M.S.cfg.clock, 0, 1)})`; el.classList.toggle('low', l < 8000); } if (s !== tk && s <= 5 && s > 0) { tk = s; beep('tick'); } if (l <= (H && !mine() ? -1500 : 0) && !(M.mode === 'net' && !H)) { clockEnd = 0; if (ph === 'replay') endRep(true); pow = null; timeUp(); } }
  camera(now, dt);
  if (now - dirtyAt < 700 || (rec && !rec.file)) { G.render(now / 1000); slow = dt > 0.03 ? slow + 1 : Math.max(0, slow - 1); if (slow > 45) { slow = 0; if (G.slower()) size(); } }
}
const size = () => { G.size(innerWidth, innerHeight); jump = true; dirty(); }; addEventListener('resize', size); document.addEventListener('visibilitychange', () => { dirty(); if (!document.hidden) wake(); });
document.addEventListener('gesturestart', e => e.preventDefault());
let wl = null; setInterval(() => { if (M && !document.hidden && !wl && navigator.wakeLock) { wl = 1; navigator.wakeLock.request('screen').then(l => { wl = l; l.addEventListener('release', () => wl = null); }).catch(() => { setTimeout(() => wl = null, 60000); }); } }, 5000);

G.cue(0); G.aim(null); G.halo(null); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); keep(); const n = Date.now(); if (n - LS.get('lost', 0) > 30000) { LS.set('lost', n); location.reload(); } else toast('الجهاز ضغط على الرسم. افتح الصفحة من جديد.', 1, 9000); });
const setup = c => G.setup(c).then(ok => { if (ok) $('cv').className = 'rdy'; dirty(); }).catch(() => { toast('ما كملت صور الطاولة. نحاول مرة ثانية…', 0, 4000); setTimeout(() => setup(M ? M.S.cfg : cfg), 4000); });
size(); demo(); setup(cfg); go(NET.asked ? 'room' : 'menu'); requestAnimationFrame(loop);
if (['localhost', '127.0.0.1'].includes(location.hostname)) window.T = { get M() { return M; }, get ph() { return ph; }, get aim() { return aim; }, get rep() { return rep; }, get H() { return H; }, get rec() { return rec; }, get run() { return run; }, shoot, think, A, G, canPlace, apply, turn, set M_(f) { f(M); } };
