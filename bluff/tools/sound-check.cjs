// node sound-check.cjs : renders every sound and fails on silence, clipping or an abrupt end.
const fs = require('fs'), http = require('http'), { chromium } = require('playwright');
(async () => {
  const sv = http.createServer((q, r) => { const js = q.url === '/s.mjs', as = /^\/assets\/([\w-]+\.mp3)/.exec(q.url); if (as) { r.setHeader('content-type', 'audio/mpeg'); return r.end(fs.readFileSync(__dirname + '/../assets/' + as[1])); } r.setHeader('content-type', js ? 'text/javascript' : 'text/html'); r.end(js ? fs.readFileSync(__dirname + '/../src/sound.mjs') : '<!doctype html>'); }).listen(0);
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage(), er = []; p.on('pageerror', e => er.push(e.message));
  await p.goto('http://localhost:' + sv.address().port);
  const R = await p.evaluate(async () => { const { _V, kit, makeSound } = await import('/s.mjs'), out = [];
    for (const n in _V) { const ac = new OfflineAudioContext(1, 44100 * 2.5, 44100), g = ac.createGain(); g.connect(ac.destination); _V[n](kit(ac, g, 0)); const d = (await ac.startRendering()).getChannelData(0); let pk = 0, end = 0; d.forEach((v, i) => { if (Math.abs(v) > pk) pk = Math.abs(v); if (Math.abs(v) > .002) end = i; }); out.push([n, +pk.toFixed(2), +(end / 44100).toFixed(2)]); }
    const s = makeSound({ dir: '/assets/', voices: ['liar-falcon'] }); s.wake(); s.music(true); s.play('bang'); s.duck(true); s.mute(true); await new Promise(r => setTimeout(r, 900)); s.music(false); return out; });
  // recordings: each voice is one short word at an even level, and the music starts again without a step at the seam
  const V = await p.evaluate(async () => { const load = async (n, sr) => new OfflineAudioContext(1, 1, sr).decodeAudioData(await (await fetch('/assets/' + n + '.mp3')).arrayBuffer()), o = [];
    for (const n of ['falcon', 'camel', 'hyena', 'fennec']) { const b = await load('liar-' + n, 44100), d = b.getChannelData(0); let k = 0, first = -1; for (let i = 0; i + 4410 < d.length; i += 441) { let s = 0; for (let j = i; j < i + 4410; j++) s += d[j] * d[j]; k = Math.max(k, Math.sqrt(s / 4410)); } d.forEach((v, i) => { if (first < 0 && Math.abs(v) > .02) first = i; }); o.push({ n, sec: +b.duration.toFixed(2), level: +k.toFixed(3), lead: +(first / 44100).toFixed(3), peak: +Math.max(...d.map(Math.abs)).toFixed(2) }); }
    const m = await load('bar', 22050), d = m.getChannelData(0), A = Math.round(.3 * 22050), B = Math.round((.3 + 168.75556) * 22050); let e = 0, w = 0; for (let i = -3000; i < 3000; i++) { e += (d[A + i] - d[B + i]) ** 2; w += d[A + i] ** 2; } return { o, sec: m.duration, seam: +(e / w).toFixed(3) }; });
  console.log(JSON.stringify(V)); if (V.o.some(v => v.sec > 1.2 || v.level < .15 || v.lead > .12 || v.peak > 1) || V.seam > .05) er.push('recordings');
  console.log(R.map(r => r.join(' ')).join('\n')); const bad = R.filter(r => r[1] < .03 || r[1] > 1.6 || r[2] > 2.4); await b.close(); sv.close();
  if (bad.length || er.length) { console.error('FAIL', bad, er); process.exit(1); } console.log('ok');
})();
