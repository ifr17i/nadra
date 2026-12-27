// node sound-check.cjs : renders every sound and fails on silence, clipping or an abrupt end.
const fs = require('fs'), http = require('http'), { chromium } = require('playwright');
(async () => {
  const sv = http.createServer((q, r) => { const js = q.url === '/s.mjs'; r.setHeader('content-type', js ? 'text/javascript' : 'text/html'); r.end(js ? fs.readFileSync(__dirname + '/../src/sound.mjs') : '<!doctype html>'); }).listen(0);
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage(), er = []; p.on('pageerror', e => er.push(e.message));
  await p.goto('http://localhost:' + sv.address().port);
  const R = await p.evaluate(async () => { const { _V, kit, makeSound } = await import('/s.mjs'), out = [];
    for (const n in _V) { const ac = new OfflineAudioContext(1, 44100 * 2.5, 44100), g = ac.createGain(); g.connect(ac.destination); _V[n](kit(ac, g, 0)); const d = (await ac.startRendering()).getChannelData(0); let pk = 0, end = 0; d.forEach((v, i) => { if (Math.abs(v) > pk) pk = Math.abs(v); if (Math.abs(v) > .002) end = i; }); out.push([n, +pk.toFixed(2), +(end / 44100).toFixed(2)]); }
    const s = makeSound(); s.wake(); s.music(true); s.play('bang'); s.duck(true); s.mute(true); await new Promise(r => setTimeout(r, 900)); s.music(false); return out; });
  console.log(R.map(r => r.join(' ')).join('\n')); const bad = R.filter(r => r[1] < .03 || r[1] > 1.6 || r[2] > 2.4); await b.close(); sv.close();
  if (bad.length || er.length) { console.error('FAIL', bad, er); process.exit(1); } console.log('ok');
})();
