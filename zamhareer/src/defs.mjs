// What every thing is: model, name, weight, how it is held, what it does. Shared by the rules and the pictures.
import SIZE from './size.json' with { type: 'json' };
export const SZ = SIZE.s, BLD = SIZE.b;
const k = (m, n, kg, o = {}) => ({ m, n, kg, big: false, ...o });
export const K = {
  jerry: k('jerry', 'جركل بنزين', 3, { use: 'fuel', max: 20 }), toolbox: k('toolbox', 'شنطة عدة', 9, { use: 'fix', max: 100 }), spray: k('spray', 'بخاخ صبغ', .5, { use: 'paint', max: 14 }), shovel: k('shovel', 'كريك', 2, { use: 'dig' }),
  foul: k('foul', 'فول', .5, { use: 'eat', food: 30 }), tuna: k('tuna', 'تونة', .3, { use: 'eat', food: 24 }), soup: k('soup', 'شوربة عدس', .5, { use: 'eat', food: 28, warm: 6 }), tamr: k('tamr', 'تمر', .8, { use: 'eat', food: 18, max: 3, warm: 4 }), thermos: k('thermos', 'ترمس قهوة', 1, { use: 'drink', max: 4, warm: 32, food: 3 }),
  log: k('log', 'حطب', 4, { use: 'burn' }), blanket: k('blanket', 'بطانية', 2, { use: 'wear' }), radio: k('radio', 'راديو', 3, { use: 'tune' }), lantern: k('lantern', 'فانوس', 1.5, { use: 'lamp' }), pot: k('pot', 'قدر', 1.2), note: k('note', 'ورقة', .05, { use: 'read' }), cone: k('cone', 'قمع', 2),
  chair: k('chair', 'كرسي رحلات', 4, { big: 1 }), crate: k('crate', 'صندوق خشب', 7, { big: 1 }), barrel: k('barrel', 'برميل', 45, { big: 1 }), bin: k('bin', 'سطل', 8, { big: 1 }),
  engine: k('engine', 'مكينة', 130, { big: 1, part: 1 }), radiator: k('radiator', 'رديتر', 12, { big: 1, part: 1 }), battery: k('battery', 'بطارية', 17, { big: 1, part: 1 }), hood: k('hood', 'كبوت', 18, { big: 1, part: 1 }), doorFL: k('doorFL', 'باب السواق', 26, { big: 1, part: 1 }), doorFR: k('doorFR', 'باب الراكب', 26, { big: 1, part: 1 }), doorRL: k('doorRL', 'الباب الخلفي اليسار', 24, { big: 1, part: 1 }), doorRR: k('doorRR', 'الباب الخلفي اليمين', 24, { big: 1, part: 1 }), tailgate: k('tailgate', 'باب الصندوق', 18, { big: 1, part: 1 }), lamp: k('lampL', 'كشاف', 2, { part: 1 }), bumperF: k('bumperF', 'صدام أمامي', 14, { big: 1, part: 1 }), bumperR: k('bumperR', 'صدام خلفي', 14, { big: 1, part: 1 }), wheel: k('wheel', 'كفر', 20, { big: 1, part: 1 }) };
export const FOOD = ['foul', 'tuna', 'soup'], TANK = 45, SMALL = 4;
export const PAINTS = ['#c9a25e', '#b5392a', '#2f6f9a', '#3f7a4f', '#e8e4da', '#26282c', '#e07b2a', '#6a4a8c'], PAINTN = ['رملي', 'أحمر', 'أزرق', 'أخضر', 'أبيض', 'أسود', 'برتقالي', 'بنفسجي'], COATS = ['#c8452e', '#2f6f9a', '#d9a032', '#4f8a5b'];
export const model = it => it.k === 'wheel' && it.w === 's' ? 'wheelS' : K[it.k].m;
export const weigh = it => K[it.k].kg + (it.k === 'jerry' ? (it.n || 0) * .8 : 0);
export const label = it => it.k === 'wheel' && it.w === 's' ? 'كفر بمسامير' : it.k === 'spray' ? `بخاخ ${PAINTN[it.c] || ''}` : it.k === 'lamp' ? 'كشاف' : K[it.k].n;
export const SEATN = ['السواق', 'الراكب', 'ورا يسار', 'ورا يمين'];
