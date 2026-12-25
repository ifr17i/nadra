// أصوات الطاولة، كلها تنصنع هنا بدون ملفات
let ac = null, noise = null; export const snd = { off: false };
export const wake = () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); if (!noise) { noise = ac.createBuffer(1, ac.sampleRate * 0.4, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } } catch (e) { ac = null; } };
const hit = (freq, q, dur, vol, type = 'bandpass') => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = noise; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f).connect(g).connect(ac.destination); s.start(t, Math.random() * 0.1, dur + 0.02); };
const tone = (freq, dur, vol, to = freq) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.02); };
let last = 0, n = 0;
export function play(k, v = 1) { if (snd.off || !ac || ac.state !== 'running') return; const now = ac.currentTime; if (now - last > 0.02) { last = now; n = 0; } if (++n > 4) return;
  if (k === 'ball') { const g = Math.min(1, v / 4) ** 0.7; hit(2600 + 900 * g, 3, 0.035, 0.9 * g); tone(1900, 0.03, 0.22 * g, 1500); }
  else if (k === 'rail') { const g = Math.min(1, v / 5); hit(260, 0.8, 0.11, 0.9 * g, 'lowpass'); }
  else if (k === 'pot') { hit(420, 1, 0.2, 0.7); tone(150, 0.16, 0.35, 70); setTimeout(() => ac && !snd.off && hit(900, 2, 0.06, 0.3), 170); }
  else if (k === 'cue') { const g = 0.25 + Math.min(1, v / 7) * 0.7; hit(1300, 1.5, 0.045, g); tone(320, 0.05, 0.3 * g, 180); }
  else if (k === 'turn') { tone(520, 0.09, 0.09); }
  else if (k === 'tick') tone(880, 0.05, 0.08);
  else if (k === 'win') [523, 659, 784].forEach((f, i) => setTimeout(() => ac && !snd.off && tone(f, 0.3, 0.12), i * 130)); }
