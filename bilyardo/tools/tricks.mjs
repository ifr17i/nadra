// يجرب حل كل تحدي على نفس فيزياء اللعبة: node bilyardo/tools/tricks.mjs
// «بعد الحل»: النقطة والرفع مضبوطين، والتصويب والقوة بيد اللاعب. «كلها بيده»: وحتى النقطة والرفع
import { simulate, lift } from '../src/physics.js';
import { TRICKS, lay, check } from '../src/tricks.js';
let bad = 0;
for (const t of TRICKS) {
  const b = lay(t), s = t.solution, go = s => check(t, simulate(b, { ...s, el: Math.max(s.el, lift(b, b[0], s.ang, s.a, s.b)) }, 'normal', { fast: 1 })), why = go(s), g = () => Math.random() + Math.random() - 1; let d = 0, k = 0;
  for (let i = 0; i < 200; i++) { const q = { ...s, ang: s.ang + g() * 0.0175, v: s.v * (1 + g() * 0.08) }; if (!go(q)) d++; if (!go({ ...q, a: s.a + g() * 0.05, b: s.b + g() * 0.05, el: s.el ? s.el + g() * 0.052 : 0 })) k++; } // خطأ يد لين درجة تصويب و8% قوة و3 درجات رفع
  const ok = !why && (t.lv === 'صعب جدًا' || (d >= 80 && k >= 50)); if (!ok) bad++;
  console.log(ok ? '✓' : '✗', t.name, '|', t.lv, '|', why || 'نجح', '| بعد الحل', d / 2 + '%', '| كلها بيده', k / 2 + '%');
}
process.exit(bad ? 1 : 0);
