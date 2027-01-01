// Keeps the picture moving evenly. It looks at how long pictures really take and lowers the sharpness a little only when that truly helps.
/** set(scale): called with 1 to .66. base: what this device settled on last time */
export function makePace(set, base = 1) { const P = { scale: base, stop: false }, STEP = [1, .88, .78, .66]; let n = 0, sum = 0, best = 99, good = 0, wait = 1.5, try_ = null, L = [];
  /** raw: seconds since the last picture */
  P.tick = raw => { if (raw > .2 || raw <= 0) return; if (wait > 0) { wait -= raw; return; } L.push(raw); sum += raw; if (sum < 2.5) return; const s = [...L].sort((a, b) => a - b), mean = sum / L.length, q = s[Math.floor(s.length * .1)]; best = Math.min(best, q); const late = L.filter(v => v > best * 1.45).length / L.length; L = []; sum = 0;
    if (try_) { const t = try_; try_ = null; if (mean > t.mean * .93) { P.stop = true; P.scale = t.from; set(P.scale); wait = 1; return; } /* sharpness was not the reason: give it back */ }
    if (P.stop) return; if (late > .22 || mean > .024) { if (++n < 2) return; n = 0; const i = STEP.findIndex(v => v < P.scale - .01); if (i < 0) return; try_ = { from: P.scale, mean }; P.scale = STEP[i]; set(P.scale); wait = .8; } else n = 0; };
  return P; }
