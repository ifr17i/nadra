// الغرفة: جهاز صاحبها هو المرجع، والباقين يتصلون فيه مباشرة
const qs = new URLSearchParams(location.search), PS = ['localhost', '127.0.0.1'].includes(location.hostname) ? qs.get('ps') : null, PRE = 'bilyardo-ksa-';
const opts = () => { if (!PS) return { debug: 0 }; const [h, p] = PS.split(':'); return { host: h, port: +p, path: '/', secure: false, key: 'peerjs', debug: 0 }; };
let lib = null; const load = () => lib ||= new Promise((ok, no) => { if (window.Peer) return ok(); const s = document.createElement('script'); s.src = 'vendor/peerjs.min.js'; s.onload = ok; s.onerror = () => { lib = null; no(); }; document.head.append(s); });
export const link = r => location.origin + location.pathname + '?r=' + r + (PS ? '&ps=' + PS : '');
export const asked = (qs.get('r') || '').replace(/\D/g, '').slice(0, 5);

export function host({ room, onHi, onMsg, onDrop, onNet }) {
  const cs = new Map(); let peer = null, dead = false;
  const open = () => { if (dead) return; load().then(() => { if (dead) return; peer = new window.Peer(PRE + room, opts());
    peer.on('open', () => onNet(''));
    peer.on('connection', c => { cs.set(c, { id: null, at: Date.now() }); const off = () => { const x = cs.get(c); cs.delete(c); if (x?.id && ![...cs.values()].some(y => y.id === x.id)) onDrop(x.id); };
      c.on('data', m => { const x = cs.get(c); if (!x || !m || typeof m !== 'object') return; x.at = Date.now(); if (m.t === 'p') return; if (m.t === 'hi') { const id = String(m.id || ''); if (!/^p-[a-z0-9]{10,24}$/.test(id)) return; const r = onHi(id, m); if (r) { c.send({ t: 'no', m: r }); return; } for (const [o, y] of [...cs]) if (o !== c && y.id === id) cs.delete(o); x.id = id; onMsg(id, m); } else if (x.id) onMsg(x.id, m); });
      c.on('close', off); c.on('error', off); });
    peer.on('disconnected', () => setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch (e) {} }, 1500));
    peer.on('error', e => { if (e.type === 'unavailable-id') { onNet('نجهز الغرفة…'); try { peer.destroy(); } catch (x) {} setTimeout(open, 3000); } else if (e.type !== 'peer-unavailable') onNet('النت ضعيف، نحاول نرجع…'); }); }).catch(() => { onNet('النت ضعيف، نحاول نرجع…'); setTimeout(open, 3000); }); };
  open(); const put = (c, m) => { try { if (c.open) c.send(m); } catch (e) {} };
  const iv = setInterval(() => { for (const [c, x] of [...cs]) if (Date.now() - x.at > 15000) { cs.delete(c); try { c.close(); } catch (e) {} if (x.id && ![...cs.values()].some(y => y.id === x.id)) onDrop(x.id); } else put(c, { t: 'p' }); }, 4000);
  return { to: (id, m) => { for (const [c, x] of cs) if (x.id === id) put(c, m); }, all: (m, not) => { for (const [c, x] of cs) if (x.id && x.id !== not) put(c, m); }, close() { for (const c of cs.keys()) put(c, { t: 'end' }); dead = true; clearInterval(iv); setTimeout(() => { try { peer.destroy(); } catch (e) {} }, 400); } };
}

export function join({ room, hello, onMsg, onNet, onEnd }) {
  let peer = null, c = null, at = 0, rt = null, dead = false;
  const retry = () => { if (rt || dead) return; rt = setTimeout(() => { rt = null; const o = c; c = null; try { o && o.close(); } catch (e) {} go(); }, 2500); };
  const stop = m => { if (dead) return; dead = true; clearInterval(iv); try { peer.destroy(); } catch (e) {} onEnd(m); };
  const go = () => { if (dead) return; load().then(() => { if (dead) return; if (!peer || peer.destroyed) { peer = new window.Peer(opts()); peer.on('error', e => { onNet(e.type === 'peer-unavailable' ? 'ما لقينا الغرفة. تأكد من الرمز وإنها مفتوحة.' : 'النت ضعيف، نحاول مرة ثانية…'); retry(); }); peer.on('disconnected', () => setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch (e) {} }, 1500)); }
    const l = () => { const k = peer.connect(PRE + room, { reliable: true, serialization: 'json' }); if (!k) return retry(); c = k; at = Date.now(); k.on('open', () => { at = Date.now(); onNet(''); k.send({ t: 'hi', ...hello() }); }); k.on('data', m => { at = Date.now(); if (!m || m.t === 'p') return; if (m.t === 'no') return stop(m.m); if (m.t === 'end') return stop('صاحب الغرفة قفلها.'); onMsg(m); }); k.on('close', () => { if (c === k && !dead) { onNet('انقطع الاتصال، نرجع نتصل…'); retry(); } }); };
    if (peer.open) l(); else peer.once('open', l); }).catch(() => { onNet('النت ضعيف، نحاول مرة ثانية…'); retry(); }); };
  const iv = setInterval(() => { try { c?.open && c.send({ t: 'p' }); } catch (e) {} if (at && Date.now() - at > 14000) { at = Date.now(); onNet('انقطع الاتصال، نرجع نتصل…'); retry(); } }, 4000);
  onNet('ندخلك الغرفة…'); go();
  return { send: m => { try { if (c?.open) { c.send(m); return true; } } catch (e) {} return false; }, close() { try { c?.open && c.send({ t: 'bye' }); } catch (e) {} setTimeout(() => stop(''), 200); } };
}
