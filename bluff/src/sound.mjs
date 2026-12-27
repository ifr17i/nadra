// Original bar sounds, made in code. No audio files.
// const S = makeSound(); S.wake() on every tap; S.play('slap'); S.music(true); S.mute(true)
const V = {
  tap: (k) => k.noise(0, .025, 2600, 'bandpass', .25),
  select: (k) => { k.noise(0, .05, 3400, 'bandpass', .3); k.tone(0, .05, 620, 760, .06, 'triangle'); },
  slide: (k) => k.noise(0, .16, 2400, 'bandpass', .3, 5200, .05),
  shuffle: (k) => { for (let i = 0; i < 16; i++) k.noise(i * .045 + k.r(.012), .035, 3000 + k.r(1200), 'bandpass', .22); k.thud(.8, .25); },
  deal: (k) => { for (let i = 0; i < 5; i++) { k.noise(i * .11, .08, 2600, 'bandpass', .3, 4400); k.thud(i * .11 + .07, .12); } },
  slap: (k) => { k.noise(0, .07, 1800, 'lowpass', .55); k.thud(0, .5); },
  flip: (k) => { k.noise(0, .1, 2800, 'bandpass', .35, 5200); k.thud(.1, .18); },
  dice: (k) => { for (let i = 0; i < 13; i++) k.noise(i * .055 + k.r(.025), .03, 1500 + k.r(1600), 'bandpass', .5); },
  cup: (k) => { k.thud(0, .7); k.noise(0, .06, 900, 'lowpass', .5); },
  turn: (k) => { k.tone(0, .5, 523, 523, .12, 'sine'); k.tone(.11, .6, 784, 784, .12, 'sine'); },
  tick: (k) => k.noise(0, .02, 4200, 'bandpass', .45),
  liar: (k) => { k.tone(0, .55, 196, 92, .28, 'sawtooth', 900); k.tone(0, .55, 233, 110, .2, 'sawtooth', 900); k.thud(0, .8); },
  truth: (k) => [523, 659, 784].forEach((f, i) => k.tone(i * .09, .4, f, f, .13, 'triangle')),
  lie: (k) => [311, 277, 208].forEach((f, i) => k.tone(i * .13, .42, f, f * .97, .16, 'triangle')),
  spin: (k) => { let t = 0; for (let i = 0; i < 18; i++) { k.noise(t, .018, 3800, 'bandpass', .4); t += .028 + i * .0035; } },
  cock: (k) => { k.noise(0, .02, 2600, 'bandpass', .7); k.noise(.09, .03, 1500, 'bandpass', .8); },
  heart: (k) => [0, .16, .9, 1.06].forEach((t, i) => k.tone(t, .16, 62, 44, i % 2 ? .4 : .6, 'sine')),
  click: (k) => { k.noise(0, .018, 3200, 'bandpass', .9); k.tone(0, .05, 900, 500, .1, 'square', 2200); },
  bang: (k) => { k.noise(0, .5, 5200, 'lowpass', .7, 220); k.noise(0, .05, 7000, 'highpass', .3); k.tone(0, .4, 130, 34, .5, 'sine'); k.noise(.08, 1.3, 900, 'lowpass', .2, 160); },
  drink: (k) => { [0, .3, .62].forEach(t => k.tone(t, .13, 170, 330, .3, 'sine')); k.noise(0, .8, 700, 'lowpass', .08); },
  glass: (k) => [2093, 3136, 4410].forEach((f, i) => k.tone(i * .012, .45, f, f * .995, .09, 'sine')),
  fall: (k) => { k.thud(0, 1); k.noise(0, .18, 500, 'lowpass', .6); k.thud(.14, .4); },
  win: (k) => [392, 494, 587, 784].forEach((f, i) => { k.tone(i * .13, .7, f, f, .13, 'triangle'); k.tone(i * .13, .7, f / 2, f / 2, .08, 'sine'); }),
};
export const NAMES = Object.keys(V);

export function kit(ac, out, t0) {
  const len = ac.sampleRate * 2, buf = kit.b?.sampleRate === ac.sampleRate ? kit.b : ac.createBuffer(1, len, ac.sampleRate);
  if (buf !== kit.b) { const d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; kit.b = buf; }
  const bend = 1 + (Math.random() - .5) * .06, T = Math.max(t0, ac.currentTime);
  const env = (t, d, g, atk = .004) => { const e = ac.createGain(); e.gain.setValueAtTime(0, T + t); e.gain.linearRampToValueAtTime(g, T + t + atk); e.gain.exponentialRampToValueAtTime(.0004, T + t + Math.max(d, atk + .01)); e.gain.linearRampToValueAtTime(0, T + t + Math.max(d, atk + .01) + .01); e.connect(out); return e; };
  const k = {
    r: (x) => Math.random() * x,
    noise(t, d, f, type, g, f2, atk) { const s = ac.createBufferSource(), q = ac.createBiquadFilter(); s.buffer = buf; s.loop = true; q.type = type; q.Q.value = type === 'bandpass' ? 1.1 : .7; q.frequency.setValueAtTime(f * bend, T + t); if (f2) q.frequency.exponentialRampToValueAtTime(f2, T + t + d); s.connect(q).connect(env(t, d, g, atk)); s.start(T + t, Math.random()); s.stop(T + t + d + .1); },
    tone(t, d, f, f2, g, type, cut) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f * bend, T + t); o.frequency.exponentialRampToValueAtTime(f2 * bend, T + t + d); let n = o; if (cut) { const q = ac.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = cut; n = o.connect(q); } n.connect(env(t, d, g)); o.start(T + t); o.stop(T + t + d + .1); },
    thud: (t, g) => k.tone(t, .13, 150, 55, g * .55, 'sine'),
  };
  return k;
}

export function makeSound() {
  let ac, sfx, mus, main, muted = false, song = null, step = 0, at = 0;
  const wake = () => {
    if (!ac) {
      ac = new (globalThis.AudioContext || globalThis.webkitAudioContext)(); main = ac.createGain(); main.gain.value = muted ? 0 : 1;
      const lim = ac.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 12; main.connect(lim).connect(ac.destination);
      sfx = ac.createGain(); sfx.connect(main); mus = ac.createGain(); mus.gain.value = .32; mus.connect(main);
    }
    if (ac.state !== 'running') ac.resume().catch(() => {});
  };
  // Slow A-minor bar blues: plucked guitar, walking bass, brushes.
  const CH = [[110, 220, 262, 330], [110, 196, 262, 330], [147, 220, 294, 349], [165, 208, 247, 330]];
  const loop = () => {
    if (!ac || ac.state !== 'running') return; if (at < ac.currentTime) at = ac.currentTime + .08;
    while (at < ac.currentTime + .5) { const c = CH[(step >> 3) % 4], i = step % 8, k = kit(ac, mus, at), sw = i % 2 ? .07 : 0;
      if (i % 4 === 0) k.tone(0, .55, c[0] / (i ? 1.335 : 1) / (i ? .75 : 1), c[0], .3, 'triangle', 420);
      if (i !== 4) k.tone(sw, .7, c[1 + (i * 5 + (step >> 3)) % 3], c[1 + (i * 5 + (step >> 3)) % 3], .13, 'triangle', 1700);
      if (i % 4 === 2) k.noise(0, .09, 5200, 'bandpass', .07); at += .3; step++; }
  };
  return {
    wake, play(n, delay = 0) { if (ac?.state === 'running' && V[n]) V[n](kit(ac, sfx, ac.currentTime + delay)); },
    music(on) { clearInterval(song); song = on ? setInterval(loop, 120) : null; },
    duck(on) { if (ac) mus.gain.setTargetAtTime(on ? .06 : .32, ac.currentTime, .25); },
    mute(m) { muted = m; if (ac) main.gain.setTargetAtTime(m ? 0 : 1, ac.currentTime, .02); },
  };
}
export const _V = V;
