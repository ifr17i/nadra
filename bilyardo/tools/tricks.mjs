// يجرب حل كل تحدي على نفس فيزياء اللعبة: node bilyardo/tools/tricks.mjs
import { simulate, lift } from '../src/physics.js';
import { TRICKS, lay, check } from '../src/tricks.js';
let bad = 0;
for (const t of TRICKS) {
  const b = lay(t), go = s => check(t, simulate(b, { ...s, el: Math.max(s.el, lift(b, b[0], s.ang, s.a, s.b)) }, 'normal', { fast: 1 })), why = go(t.solution), g = () => Math.random() + Math.random() - 1; let k = 0; if (why) bad++;
  for (let i = 0; i < 100; i++) if (!go({ ...t.solution, ang: t.solution.ang + g() * 0.0052, v: t.solution.v * (1 + g() * 0.03) })) k++; // خطأ يد لين 0.3 درجة و3% قوة
  console.log(t.name, '|', why || 'نجح', '| ثبات', k + '%', '| الميلان', Math.round(t.solution.el * 57.3));
}
process.exit(bad ? 1 : 0);
