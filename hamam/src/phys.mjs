// Moving and seeing on the roof. No drawing here, so it also runs in node for tests.
export const RAD = .27, TALL = .92, STEP = .3, WALK = 2.1, RUN = 5.4, FLY = 9.5, CEIL = 21, TH = 1.0;
const { min, max, abs, sqrt, hypot, sin, cos, atan2, PI } = Math; export const clamp = (x, a, b) => max(a, min(b, x)), wrap = a => { a = (a + PI) % (2 * PI); return a < 0 ? a + PI : a - PI; };
export function makePhys(MAP) {
  const sol = MAP.solids, X = MAP.x + TH, Z = MAP.z + TH, box = sol.filter(s => s[0] === 'b').map(s => s.slice(1)), cyl = sol.filter(s => s[0] === 'c').map(s => s.slice(1)), wires = MAP.wires;
  // a slit too narrow for a pigeon counts as solid, so nobody gets wedged in it
  { const all = [...box, ...cyl.map(c => [c[0] - c[3], c[1], c[2] - c[3], c[0] + c[3], c[4], c[2] + c[3]])], W = RAD * 2 + .08, add = []; for (const a of all) for (const b of all) if (a !== b) for (const [k, m] of [[0, 2], [2, 0]]) { const g = b[k] - a[k + 3], lo = max(a[m], b[m]), hi = min(a[m + 3], b[m + 3]), y0 = max(a[1], b[1]), y1 = min(a[4], b[4]); if (g > 0 && g < W && hi - lo > .05 && y1 - y0 > STEP) { const q = [0, y0, 0, 0, y1, 0]; q[k] = a[k + 3]; q[k + 3] = b[k]; q[m] = lo; q[m + 3] = hi; add.push(q); } } box.push(...add); }
  const wy = ([a, b, sag], t) => a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t);
  // height of what you would stand on at x,z when your feet are at y
  function ground(x, z, y, r = .16) {
    let g = 0, w = 0; for (const b of box) if (b[4] > g && b[4] <= y + STEP && x > b[0] - r && x < b[3] + r && z > b[2] - r && z < b[5] + r) g = b[4];
    for (const c of cyl) if (c[4] > g && c[4] <= y + STEP && hypot(x - c[0], z - c[2]) < c[3] + r * .5) g = c[4];
    for (const q of wires) { const [a, b] = q, dx = b[0] - a[0], dz = b[2] - a[2], t = clamp(((x - a[0]) * dx + (z - a[2]) * dz) / (dx * dx + dz * dz), 0, 1); if (hypot(a[0] + dx * t - x, a[2] + dz * t - z) < .3) { const h = wy(q, t) + .06; if (h > g && h <= y + .12) { g = h; w = 1; } } } ground.wire = w; return g; }
  const inside = (x, y, z, r = RAD, h = TALL) => { for (const b of box) if (y + h > b[1] && y + STEP < b[4] && x > b[0] - r && x < b[3] + r && z > b[2] - r && z < b[5] + r) return true; for (const c of cyl) if (y + h > c[1] && y + STEP < c[4] && hypot(x - c[0], z - c[2]) < c[3] + r) return true; return false; };
  function push(b) { for (let k = 0; k < 3; k++) { let hit = false;
      for (const q of box) if (b.y + TALL > q[1] && b.y + STEP < q[4]) { const x0 = q[0] - RAD, x1 = q[3] + RAD, z0 = q[2] - RAD, z1 = q[5] + RAD; if (b.x > x0 && b.x < x1 && b.z > z0 && b.z < z1) { const l = b.x - x0, r = x1 - b.x, u = b.z - z0, d = z1 - b.z, m = min(l, r, u, d); if (m === l) b.x = x0; else if (m === r) b.x = x1; else if (m === u) b.z = z0; else b.z = z1; hit = true; } }
      for (const c of cyl) if (b.y + TALL > c[1] && b.y + STEP < c[4]) { const dx = b.x - c[0], dz = b.z - c[2], d = hypot(dx, dz), R = c[3] + RAD; if (d < R) { const n = d > 1e-4 ? R / d : 0; b.x = n ? c[0] + dx * n : c[0] + R; b.z = n ? c[2] + dz * n : c[2]; hit = true; } }
      b.x = clamp(b.x, -X, X); b.z = clamp(b.z, -Z, Z); if (!hit) return k > 0; } return true; }
  // i: {mx, mz (wanted direction, length up to 1), run, up, slow, face (turn to this heading)}
  function move(b, i, dt) {
    const n = max(1, Math.ceil(dt / .017)), h = dt / n; for (let k = 0; k < n; k++) one(b, i, h); }
  function one(b, i, dt) {
    const m = min(1, hypot(i.mx, i.mz)), aim = i.face !== undefined, want = aim ? i.face : m > .05 ? atan2(i.mx, i.mz) : b.yaw, err = wrap(want - b.yaw), top = b.air ? FLY * (i.run ? 1.15 : 1) : (i.run ? RUN : WALK) * (aim || m < .05 ? 1 : .4 + .6 * max(0, cos(err))) /* a bird turns first, then goes */, acc = b.air ? 13 : 24, tx = i.mx * top * (i.slow || 1), tz = i.mz * top * (i.slow || 1);
    let dx = tx - b.vx, dz = tz - b.vz; const d = hypot(dx, dz), a = min(1, acc * dt / max(d, 1e-6)); b.vx += dx * a; b.vz += dz * a;
    // turning has weight: it builds up and settles instead of spinning like a top
    const top2 = aim ? 16 : b.air ? 5.5 : 8.5, w = clamp(err * (aim ? 24 : 11), -top2, top2), om = b.om || 0, A = (aim ? 420 : 95) * dt; b.om = om + clamp(w - om, -A, A); if (b.om * err > 0 && abs(b.om * dt) > abs(err)) b.om = err / dt; b.yaw = wrap(b.yaw + b.om * dt); b.turn = b.om;
    if (i.up && (b.st > .04 || !b.air && b.st > .12)) { if (!b.air) { b.air = 1; b.vy = 4.6; b.y += .02; b.st -= .03; } else b.vy = min(b.vy + 26 * dt, 5.4); b.st = max(0, b.st - dt * .115); if (b.y > CEIL) b.vy = min(b.vy, 0); }
    else if (b.air) { const glide = hypot(b.vx, b.vz) > 3 ? -3.1 : -5.6; b.vy = b.vy > glide ? max(glide, b.vy - 15 * dt) : min(glide, b.vy + 20 * dt); }
    if (!b.air) b.st = min(1, b.st + dt * .22);
    b.x += b.vx * dt; b.z += b.vz * dt; const y0 = b.y; if (b.air) b.y += b.vy * dt; const px = b.x, pz = b.z;
    // head against the underside of something
    if (b.air && b.vy > 0) for (const q of box) if (q[1] > .5 && b.x > q[0] - RAD && b.x < q[3] + RAD && b.z > q[2] - RAD && b.z < q[5] + RAD && y0 + TALL <= q[1] + .01 && b.y + TALL > q[1]) { b.y = q[1] - TALL; b.vy = 0; }
    push(b); if (abs(b.x - px) + abs(b.z - pz) > 1e-6) { b.vx = b.vx * .8; b.vz = b.vz * .8; b.bump = 1; } else b.bump = 0;
    const g = ground(b.x, b.z, max(b.y, y0)); b.wire = ground.wire; if (b.air) { if (b.vy <= 0 && b.y <= g + .001) { b.y = g; b.vy = 0; b.air = 0; b.land = 1; } } else if (g < b.y - .02) { if (b.y - g > STEP) { b.air = 1; b.vy = 0; } else b.y = max(g, b.y - 6 * dt); } else b.y = g; }
  // straight line against everything solid. returns distance, normal in hit.n
  const hit = { t: 0, n: [0, 1, 0] };
  function ray(o, d, far = 200) {
    let T = far, nx = 0, ny = 0, nz = 0; if (d[1] < -1e-6) { const t = -o[1] / d[1]; if (t > 0 && t < T && abs(o[0] + d[0] * t) < X + 1 && abs(o[2] + d[2] * t) < Z + 1) { T = t; ny = 1; } }
    for (const b of box) { let t0 = 0, t1 = T, ax = -1, sg = 0, ok = true; for (let k = 0; k < 3; k++) { const lo = b[k], hi = b[k + 3]; if (abs(d[k]) < 1e-9) { if (o[k] < lo || o[k] > hi) { ok = false; break; } } else { let a = (lo - o[k]) / d[k], c = (hi - o[k]) / d[k], s = -1; if (a > c) { const q = a; a = c; c = q; s = 1; } if (a > t0) { t0 = a; ax = k; sg = s; } if (c < t1) t1 = c; if (t0 > t1) { ok = false; break; } } } if (ok && ax >= 0 && t0 < T) { T = t0; nx = ax === 0 ? sg : 0; ny = ax === 1 ? sg : 0; nz = ax === 2 ? sg : 0; } }
    for (const c of cyl) { const ox = o[0] - c[0], oz = o[2] - c[2], A = d[0] * d[0] + d[2] * d[2], B = ox * d[0] + oz * d[2], C = ox * ox + oz * oz - c[3] * c[3], D = B * B - A * C; if (A > 1e-9 && D > 0) { const t = (-B - sqrt(D)) / A, y = o[1] + d[1] * t; if (t > 0 && t < T && y > c[1] && y < c[4]) { T = t; nx = (ox + d[0] * t) / c[3]; ny = 0; nz = (oz + d[2] * t) / c[3]; } } if (d[1] < 0) { const t = (c[4] - o[1]) / d[1]; if (t > 0 && t < T && hypot(ox + d[0] * t, oz + d[2] * t) < c[3]) { T = t; nx = nz = 0; ny = 1; } } }
    hit.t = T; hit.n = [nx, ny, nz]; return T; }
  const sees = (a, b) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = hypot(...d); if (l < .01) return true; return ray(a, [d[0] / l, d[1] / l, d[2] / l], l) >= l - .02; };
  // where a bird can be hit: round body, head follows what it is doing
  const headAt = (b, o = []) => { const f = b.peck ? .42 : b.air ? .30 : .30, y = b.peck ? .16 : b.air ? .72 : .90; o[0] = b.x + sin(b.yaw) * f; o[1] = b.y + y; o[2] = b.z + cos(b.yaw) * f; return o; };
  const sph = (o, d, x, y, z, r) => { const a = o[0] - x, b = o[1] - y, c = o[2] - z, B = a * d[0] + b * d[1] + c * d[2], C = a * a + b * b + c * c - r * r, D = B * B - C; if (D < 0) return -1; const t = -B - sqrt(D); return t > 0 ? t : C < 0 ? 0 : -1; };
  const hb = []; function hitBird(o, d, b, pad = 0) { const s = sin(b.yaw), c = cos(b.yaw), y = b.y + (b.dead ? .2 : .50); headAt(b, hb); const h = sph(o, d, hb[0], hb[1], hb[2], .155 + pad * .6), t1 = sph(o, d, b.x + s * .05, y, b.z + c * .05, .27 + pad), t2 = sph(o, d, b.x - s * .22, y - .04, b.z - c * .22, .20 + pad), ts = [h, t1, t2].filter(t => t >= 0); if (!ts.length) return null; const t = min(...ts); return { t, head: h >= 0 && h <= t + .12 }; }
  const free = (x, z, r = .6) => abs(x) < MAP.x - .8 && abs(z) < MAP.z - .8 && !inside(x, 0, z, r, 1.2);
  // thrown things: bounce on whatever they meet
  function ball(p, dt) { p.vy -= 16 * dt; const sp = hypot(p.vx, p.vy, p.vz); if (sp < .02) return; const d = [p.vx / sp, p.vy / sp, p.vz / sp], l = sp * dt, t = ray([p.x, p.y, p.z], d, l + .12); if (t < l + .12) { const n = hit.n, k = max(0, t - .12); p.x += d[0] * k; p.y += d[1] * k; p.z += d[2] * k; const v = p.vx * n[0] + p.vy * n[1] + p.vz * n[2]; p.vx = (p.vx - 1.42 * v * n[0]) * .72; p.vy = (p.vy - 1.42 * v * n[1]) * .72; p.vz = (p.vz - 1.42 * v * n[2]) * .72; p.hits = (p.hits || 0) + 1; } else { p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; } if (p.y < .1 && abs(p.x) < X && abs(p.z) < Z) { p.y = .1; p.vy = abs(p.vy) * .3; } }
  // places worth landing on
  const spots = []; for (const b of box) if (b[4] > 1.5 && b[3] - b[0] > .9 && b[5] - b[2] > .9) { const w = b[3] - b[0], d = b[5] - b[2], n = max(1, min(8, Math.round(max(w, d) / 6))); for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = clamp(w >= d ? b[0] + w * t : (b[0] + b[3]) / 2, -X + .1, X - .1), z = clamp(w >= d ? (b[2] + b[5]) / 2 : b[2] + d * t, -Z + .1, Z - .1); if (abs(ground(x, z, b[4] + .1) - b[4]) < .02 && !inside(x, b[4], z, .3)) spots.push([x, b[4], z]); } }
  for (const w of wires) for (const t of [.25, .4, .5, .6, .75]) { const x = w[0][0] + (w[1][0] - w[0][0]) * t, z = w[0][2] + (w[1][2] - w[0][2]) * t; if (abs(x) < MAP.x && abs(z) < MAP.z) spots.push([x, wy(w, t) + .06, z]); }
  return { move, ground, inside, ray, hit, sees, hitBird, headAt, free, ball, spots, box, cyl, X, Z };
}
