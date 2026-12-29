// الأصوات كلها تسجيلات حقيقية: snd/fx.mp3 مقصوص بـ tools/snd.py، وsnd/oud.mp3 لحن من نقرات عود
import FX from './fx.json';
let ac, buf, out, song, songG, want = 0, off = false, last = {}, busy = false; const V = 1;
const VOL = { tap: .35, tick: .5, step: .5, soft: .5, stick: .7, land: .6, throw: .5, cuff: .8, clink: .55, sip: .5, brush: .28, police: .5, whistle: .75, start: .55, round: .5, win: .6, lose: .5 }, GAP = { brush: .22, step: .05, tap: .03 };
const get = async f => { const r = await fetch(`snd/${f}.mp3?v=${V}`); if (!r.ok) throw Error(f); return ac.decodeAudioData(await r.arrayBuffer()); };
export function wakeSound() {
  if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); out = ac.createGain(); out.gain.value = off ? 0 : 1; out.connect(ac.destination); songG = ac.createGain(); songG.gain.value = 0; songG.connect(out); }
  if (ac.state !== 'running' && !document.hidden) ac.resume().catch(() => {}); if (!busy && (!buf || !song)) { busy = true; (async () => { try { buf ||= await get('fx'); if (!song) { const b = await get('oud'); song = ac.createBufferSource(); song.buffer = b; song.loop = true; song.connect(songG); song.start(); music(want); } } catch {} busy = false; })(); }
}
export function sfx(k, v = 1, pan = 0) {
  if (!buf || off || v < .02 || ac.state !== 'running') return; const now = ac.currentTime, l = FX[k]; if (!l || now - (last[k] ?? -9) < (GAP[k] || .02)) return; last[k] = now;
  const [at, d] = l[Math.floor(Math.random() * l.length)], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; s.playbackRate.value = .96 + Math.random() * .08; g.gain.value = v * (VOL[k] || .5); let n = g; if (pan && ac.createStereoPanner) { n = ac.createStereoPanner(); n.pan.value = pan * .8; g.connect(n); } s.connect(g); n.connect(out); s.start(0, at, d + .04);
}
// الموسيقى خلفية هادية: القائمة ووقت الاختباء بس. وقت البحث سكوت عشان تسمع الخطوات والصفير
export function music(v) { want = v; if (songG) songG.gain.setTargetAtTime(v * .3, ac.currentTime, v ? .8 : .5); }
// من حزمة الموقع المشتركة ui/pack
const A = window.Aswat; if (A) { A.muted = () => off; addEventListener('load', () => A.load(['join', 'clap'])); } export const shared = (k, v) => A?.play(k, v);
export const mute = v => { off = v; if (v) A?.hush(); if (out) out.gain.setTargetAtTime(v ? 0 : 1, ac.currentTime, .03); }, muted = () => off;
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume().catch(() => {}); });
