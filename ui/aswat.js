// Real sounds for every game. Put pack/ beside this file.  Aswat.play('good')  Aswat.play('disc', .6)
// Names: tap good point bad turn tick timeup start join win lose clap card shuffle disc line pass fuse boom
(() => {
  const base = new URL('pack/', document.currentScript?.src || location.href).href, N = { tap: 3, bad: 2, tick: 2, card: 3, disc: 3, pass: 2 }, V = { tap: .35, tick: .4, card: .6, line: .5, pass: .5, turn: .6, clap: .6, join: .6, start: .6 };
  const names = 'tap good point bad turn tick timeup start join win lose clap card shuffle disc line pass fuse boom'.split(' '), buf = {}, last = {}, live = new Set(); let c, out, touched = 0;
  const wake = () => { try { if (!c) { c = new (window.AudioContext || window.webkitAudioContext)(); out = c.createGain(); out.connect(c.destination); } if (c.state !== 'running') c.resume(); } catch (e) {} };
  const load = (list = names) => { wake(); return Promise.all(list.flatMap(n => N[n] ? [...Array(N[n])].map((_, i) => n + (i + 1)) : [n]).map(async f => { try { if (!buf[f]) buf[f] = await c.decodeAudioData(await (await fetch(base + f + '.mp3')).arrayBuffer()); } catch (e) {} })); };   // a sound that fails to load stays quiet, the game goes on
  const A = window.Aswat = { muted: () => false, load, names, last, live,
    hush() { for (const s of live) try { s.stop(); } catch (e) {} live.clear(); },   // the mute button also cuts what is already playing
    play(n, vol = 1) { if (A.muted()) return null; wake(); if (!c || c.state !== 'running' && Date.now() - touched > 800) return null; let f = n; if (N[n]) { let i; do i = 1 + Math.floor(Math.random() * N[n]); while (i === last[n]); last[n] = i; f = n + i; } if (!buf[f] || !c) return null; const s = c.createBufferSource(), g = c.createGain(); s.buffer = buf[f]; if (N[n]) s.playbackRate.value = .97 + Math.random() * .06; g.gain.value = vol * (V[n] ?? 1); s.connect(g); g.connect(out); live.add(s); s.onended = () => live.delete(s); s.start(); return s; } };
  for (const e of ['pointerdown', 'touchend', 'keydown']) addEventListener(e, () => { touched = Date.now(); wake(); }, { capture: true, passive: true }); document.addEventListener('visibilitychange', () => { if (!document.hidden && c) wake(); });
})();
