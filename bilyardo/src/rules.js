// قوانين الكرة الثمانية: مين دوره، مين له السادة ومين له المخطط، والفاول، والفوز
import { ball, R, L, W, free } from './physics.js';
export const HEAD = -L / 2, FOOT = L / 2;
export const kind = id => id === 8 ? 2 : id < 8 ? 0 : 1; // 0 سادة، 1 مخطط، 2 السودا
export const KIND = ['السادة', 'المخطط'];

export function rack(rnd = Math.random) {
  const s = [1, 2, 3, 4, 5, 6, 7], t = [9, 10, 11, 12, 13, 14, 15], mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  mix(s); mix(t); const o = Array(15); o[4] = 8; const c = rnd() < 0.5; o[10] = c ? s.pop() : t.pop(); o[14] = c ? t.pop() : s.pop();
  const rest = mix([...s, ...t]); for (let i = 0; i < 15; i++) o[i] ??= rest.pop();
  const b = [ball(0, HEAD - 0.1, 0)]; let k = 0;
  for (let r = 0; r < 5; r++) for (let i = 0; i <= r; i++) { const h = Math.PI * rnd(), g = rnd() * 6; b.push({ ...ball(o[k++], FOOT + r * (R * Math.sqrt(3) + 0.0001) + (rnd() - 0.5) * 1e-4, (i - r / 2) * (2 * R + 0.0001) + (rnd() - 0.5) * 1e-4), q: [Math.sin(h / 2) * Math.cos(g), 0, Math.sin(h / 2) * Math.sin(g), Math.cos(h / 2)] }); }
  return b;
}
export const newGame = (cfg, teams, first = 0, score = [0, 0]) => ({ cfg, teams, score, team: first, start: first, who: [0, 0], grp: null, brk: true, hand: 2, over: null, b: rack(), n: 0 });
export const player = S => S.teams[S.team][S.who[S.team] % S.teams[S.team].length];
export const group = (S, t = S.team) => S.grp === null ? null : t === 0 ? S.grp : 1 - S.grp;
export const left = (S, t) => { const g = group(S, t); return g === null ? null : S.b.filter(o => o.id && !o.out && kind(o.id) === g).length; };
// الكور اللي يحق لك تضربها أول
export const legal = (S, id) => { if (!id) return false; const g = group(S); if (g === null) return S.brk || kind(id) !== 2; return left(S, S.team) ? kind(id) === g : id === 8; };
export const canPlace = (S, x, z) => free(S.b, x, z) && (S.hand !== 2 || x <= HEAD + 1e-6);

const spot = (b, id, x0) => { const o = b.find(k => k.id === id); o.out = 0; o.q = [0, 0, 0, 1]; o.z = 0; const ok = x => b.every(k => k === o || k.out || (k.x - x) ** 2 + k.z ** 2 >= 4.02 * R * R); let x = x0; while (!ok(x) && x < L - R) x += 0.002; if (!ok(x)) { x = x0; while (!ok(x) && x > -L + R) x -= 0.002; } o.x = x; };

// دور السودا: خلّص كوره، ولازم يختار الجيب قبل الضربة
export const onEight = S => !S.brk && S.grp !== null && left(S, S.team) === 0;
export function judge(S, r, call) {
  const n = structuredClone(S), was = { left: left(S, S.team), g: group(S) }, pot = r.potted.map(p => p.id), msg = []; n.n++;
  n.b = r.balls.map(o => ({ ...o })); n.hand = 0; const scratch = pot.includes(0), eight = pot.includes(8), mine = pot.filter(i => i && i !== 8);
  let foul = '';
  if (scratch) foul = 'طاحت البيضا';
  else if (r.first === null) foul = 'البيضا ما لمست أي كورة';
  else if (!legal(S, r.first)) foul = was.g === null ? 'ضرب السودا أول' : was.left ? `ضرب كورة مو من ${KIND[was.g]}` : 'لازم يضرب السودا أول';
  else if (!S.brk && !r.railAfter && !pot.length) foul = 'ما وصلت أي كورة للمطاط بعد الضربة';
  let keep = false;
  if (S.brk) {
    n.brk = false;
    if (eight) { spot(n.b, 8, FOOT); msg.push('السودا طاحت بالكسرة ورجعت مكانها'); }
    keep = !foul && pot.length > 0;
    if (foul) n.hand = 2;
  } else {
    if (eight) { const time = was.g !== null && was.left === 0, right = r.potted.find(p => p.id === 8).p === call, ok = !foul && time && right; n.over = ok ? S.team : 1 - S.team; n.why = ok ? 'نزّل السودا بالجيب اللي اختاره' : !time ? 'السودا طاحت قبل وقتها' : foul ? `السودا طاحت مع فاول: ${foul}` : 'السودا طاحت بجيب غير اللي اختاره'; n.score[n.over]++; n.foul = ''; return { S: n, foul: '', msg, pot }; }
    if (!foul && was.g === null && mine.length) { const g = kind(mine[0]); n.grp = S.team === 0 ? g : 1 - g; msg.push(`${KIND[g]} له`); keep = true; n.set = true; } else if (!foul && was.g !== null) keep = mine.some(i => kind(i) === was.g);
    if (foul) n.hand = 1;
  }
  if (scratch) { const c = n.b.find(o => o.id === 0); c.out = 0; c.q = [0, 0, 0, 1]; place(n); }
  if (!keep) { n.who[S.team]++; n.team = 1 - S.team; }
  n.foul = foul; return { S: n, foul, msg, pot, keep };
}
// يلقى مكان فاضي للبيضا
export function place(S) { const c = S.b.find(o => o.id === 0); for (let x = HEAD - 0.1; x > -L + R; x -= 0.03) for (const z of [0, 0.1, -0.1, 0.25, -0.25]) if (canPlace(S, x, z)) { c.x = x; c.z = z; return; } }
export const late = S => { const n = structuredClone(S); n.n++; n.who[S.team]++; n.team = 1 - S.team; n.hand = S.brk ? 2 : 1; n.foul = 'خلص وقته'; return n; };
