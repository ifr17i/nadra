// Bar sounds made in code, plus three kinds of recordings from assets/: the bar music (bar.mp3) and one voice per character: saying LIAR (liar-*.mp3) and calling a play, TWO ACES (claim-*.mp3), and real cards (cards.mp3, cut by tools/snd/cards.py).
// Who played and spoke, and under which licence: LICENSES.txt.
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
  liar: (k) => { k.thud(0, .8); k.noise(0, .12, 700, 'lowpass', .3); },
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
// where each recorded card sound sits in cards.mp3: [start, length, seconds from its start to the hit]
export const CARDS = { draw: [[.1, .17, .07], [.35, .21, .11], [.64, .18, .06], [.9, .19, .03]], land: [[1.17, .21, .05], [1.46, .2, .04], [1.74, .23, .05], [2.05, .2, .04], [2.33, .19, .03]], flip: [[2.6, .21, .07], [2.89, .18, .02], [3.15, .22, .06], [3.45, .19, .05]], fan: [[3.72, .46, .3], [4.26, .48, .32]], lay: [[4.82, .34, .04], [5.24, .33, .03], [5.65, .35, .05]], shuffle: [[6.08, .72, .166], [6.88, .824, .697]] };
const SPARE = { draw: 'slide', land: 'slap', flip: 'flip', fan: 'slide', lay: 'slide', shuffle: 'shuffle' };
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

const FIRST = .1025; // where the first cut is first heard
const LOOP = 168.75556, LEVEL = .26, QUIET = .08;
export function makeSound({ dir = 'assets/', ver = '1', voices = [] } = {}) {
  let ac, sfx, mus, main, muted = false, want = false, src = null, from = 0, at = 0, low = false, cards = null, shift = 0; const lastC = {};
  const wake = () => {
    if (!ac) {
      ac = new (globalThis.AudioContext || globalThis.webkitAudioContext)(); main = ac.createGain(); main.gain.value = muted ? 0 : 1;
      const lim = ac.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 12; main.connect(lim).connect(ac.destination);
      sfx = ac.createGain(); sfx.connect(main); mus = ac.createGain(); mus.gain.value = 0; mus.connect(main); if (want) start(); for (const v of voices) get(v, 44100);
      // some browsers keep the silence that mp3 adds in front, so the start is found by ear: the first cut begins at .1 s
      get('cards', 44100).then(b => { if (!b) return; const d = b.getChannelData(0); let i = 0; while (i < d.length && Math.abs(d[i]) < .012) i++; shift = Math.min(.06, Math.max(0, i / b.sampleRate - FIRST)); cards = b; });
    }
    if (ac.state !== 'running') ac.resume().catch(() => {});
  };
  // recordings are fetched after the table is on screen, so they never hold up the start
  const V22 = 22050, rec = {}, get = (n, sr) => rec[n] ||= fetch(`${dir}${n}.mp3?v=${ver}`).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => new Promise((ok, no) => new (globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext)(1, 1, sr).decodeAudioData(b, ok, no))).catch(() => { delete rec[n]; return null; });
  // the file repeats .3 s of the loop at both ends, so the seam is the same sound on both sides
  const start = async () => { const b = await get('bar', V22); if (!b || !want || src || !ac) return; src = ac.createBufferSource(); src.buffer = b; src.loop = true; src.loopStart = .3; src.loopEnd = .3 + LOOP; src.connect(mus); const g = mus.gain; g.cancelScheduledValues(ac.currentTime); g.setValueAtTime(0, ac.currentTime); g.linearRampToValueAtTime(low ? QUIET : LEVEL, ac.currentTime + 2.5); src.start(0, .3 + at); from = ac.currentTime - at; };
  return {
    wake, play(n, delay = 0) { if (ac?.state === 'running' && V[n]) V[n](kit(ac, sfx, ac.currentTime + delay)); },
    // a real card: the hit lands `at` seconds from now, whatever the recording has before it. The same cut never plays twice in a row
    card(kind, { at = 0, pan = 0, gain = 1 } = {}) {
      if (ac?.state !== 'running') return; const b = cards, L = CARDS[kind]; if (!b) { if (at < .3) V[SPARE[kind]](kit(ac, sfx, ac.currentTime + at)); return; }
      let i = Math.floor(Math.random() * L.length); if (L.length > 1 && i === lastC[kind]) i = (i + 1) % L.length; lastC[kind] = i; const [st, len, hit] = L[i], rate = .95 + Math.random() * .1, lead = hit / rate, cut = Math.max(0, lead - at) * rate, t = ac.currentTime + Math.max(0, at - lead), s = ac.createBufferSource(), g = ac.createGain();
      s.buffer = b; s.playbackRate.value = rate; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain * (.88 + Math.random() * .24), t + .004); s.connect(g); if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(sfx); } else g.connect(sfx); s.start(t, shift + st + cut, len - cut);
    },
    // a character's own recorded voice, from where that player sits (pan -1 left, 1 right)
    async say(n, pan = 0, gain = 1, from = 0, len = 0) { if (ac?.state !== 'running') return; const b = await get(n, 44100); if (!b) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = gain; s.connect(g); if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(sfx); } else g.connect(sfx); if (src) { const m = mus.gain, t = ac.currentTime; m.setTargetAtTime(QUIET, t, .05); m.setTargetAtTime(low ? QUIET : LEVEL, t + (len || b.duration), .4); } len ? s.start(0, from, len) : s.start(); return len || b.duration; },
    music(on) { want = on; if (on) { if (ac) start(); } else if (src) { at = (ac.currentTime - from) % LOOP; src.stop(); src = null; } },
    duck(on) { low = on; if (ac && src) { mus.gain.cancelScheduledValues(ac.currentTime); mus.gain.setTargetAtTime(on ? QUIET : LEVEL, ac.currentTime, .25); } },
    mute(m) { muted = m; if (ac) main.gain.setTargetAtTime(m ? 0 : 1, ac.currentTime, .02); },
  };
}
export const _V = V;
