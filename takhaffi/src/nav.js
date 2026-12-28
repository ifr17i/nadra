// شبكة مشي للبوتات من نفس صناديق الاصطدام
const C = .2, R = .23;
// near: أقرب خانة تنمشي
export function makeNav({ W, D, blocks }) {
  const nx = Math.floor((W - .7) / C), nz = Math.floor((D - .7) / C), X0 = -nx * C / 2, Z0 = -nz * C / 2, bad = new Uint8Array(nx * nz), B = blocks.filter(b => b.y1 > .42 && b.y0 < 1.15);
  const at = (x, z) => [Math.max(0, Math.min(nx - 1, Math.floor((x - X0) / C))), Math.max(0, Math.min(nz - 1, Math.floor((z - Z0) / C)))], px = (i, j) => [X0 + (i + .5) * C, Z0 + (j + .5) * C];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const [x, z] = px(i, j); for (const b of B) { const dx = Math.max(b.x0 - x, 0, x - b.x1), dz = Math.max(b.z0 - z, 0, z - b.z1); if (dx * dx + dz * dz < R * R) { bad[j * nx + i] = 1; break; } } }
  // أكبر منطقة متصلة: الباقي داخل أثاث
  const comp = new Int32Array(nx * nz).fill(-1); let best = -1, bn = 0; for (let s = 0; s < nx * nz; s++) { if (bad[s] || comp[s] >= 0) continue; const q = [s]; comp[s] = s; for (let h = 0; h < q.length; h++) { const c = q[h], i = c % nx, j = c / nx | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = i + a, J = j + b, n = J * nx + I; if (I < 0 || J < 0 || I >= nx || J >= nz || bad[n] || comp[n] >= 0) continue; comp[n] = s; q.push(n); } } if (q.length > bn) { bn = q.length; best = s; } }
  const ok = (i, j) => i >= 0 && j >= 0 && i < nx && j < nz && comp[j * nx + i] === best, free = []; for (let k = 0; k < nx * nz; k++) if (comp[k] === best) free.push(k);
  const near = (x, z) => { const [i, j] = at(x, z); if (ok(i, j)) return [i, j]; for (let r = 1; r < 14; r++) { let g = null, gd = 1e9; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (Math.max(Math.abs(a), Math.abs(b)) === r && ok(i + a, j + b)) { const d = a * a + b * b; if (d < gd) { gd = d; g = [i + a, j + b]; } } if (g) return g; } return null; };
  const line = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (C * .45)); for (let k = 0; k <= n; k++) { const [i, j] = at(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n); if (!ok(i, j)) return false; } return true; };
  return { snap: (x, z) => { const n = near(x, z); return n ? px(...n) : null; }, free: free.length, area: free.length / (nx * nz), random: rnd => { const k = free[Math.floor(rnd() * free.length)]; return px(k % nx, k / nx | 0); }, line,
    path(x0, z0, x1, z1) { const s = near(x0, z0), g = near(x1, z1); if (!s || !g) return null; const from = new Int32Array(nx * nz).fill(-1), G = g[1] * nx + g[0], S = s[1] * nx + s[0], q = [G]; from[G] = G;
      for (let h = 0; h < q.length && from[S] < 0; h++) { const c = q[h], i = c % nx, j = c / nx | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { if (!ok(i + a, j + b) || a && b && (!ok(i + a, j) || !ok(i, j + b))) continue; const n = (j + b) * nx + i + a; if (from[n] >= 0) continue; from[n] = c; q.push(n); } }
      if (from[S] < 0) return null; const p = []; for (let c = S; ; c = from[c]) { p.push(px(c % nx, c / nx | 0)); if (c === G) break; } const out = [p[0]]; for (let i = 0; i < p.length - 1;) { let j = Math.min(p.length - 1, i + 40); while (j > i + 1 && !line(p[i], p[j])) j--; out.push(p[j]); i = j; } return out; } };
}
