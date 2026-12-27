// The host's phone is the referee; everyone else connects straight to it. Adapted from bilyardo/src/net.js.
const qs = new URLSearchParams(location.search), PS = ['localhost', '127.0.0.1'].includes(location.hostname) ? qs.get('ps') : null, PRE = 'bluff-ksa-';
const opts = () => { if (!PS) return { debug: 0, config: { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' }], sdpSemantics: 'unified-plan' } }; const [h, p] = PS.split(':'); return { host: h, port: +p, path: '/', secure: false, key: 'peerjs', debug: 0 }; };
let lib = null; const load = () => lib ||= new Promise((ok, no) => { if (window.Peer) return ok(); const s = document.createElement('script'); s.src = 'vendor/peerjs.min.js?v=1'; s.onload = ok; s.onerror = () => { lib = null; no(); }; document.head.append(s); });
export const link = r => location.origin + location.pathname + '?r=' + r + (PS ? '&ps=' + PS : '');
export const asked = (qs.get('r') || '').replace(/\D/g, '').slice(0, 5);

// The secret id reaches the host only; others see its hash, so nobody can take another seat.
export const pub = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return 'q-' + (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };

export function host({ room, onHi, onMsg, onDrop, onNet }) {
  const cs = new Map(); let peer = null, dead = false;
  const open = () => { if (dead) return; load().then(() => { if (dead) return; peer = new window.Peer(PRE + room, opts());
    peer.on('open', () => onNet(''));
    peer.on('connection', c => { cs.set(c, { id: null, at: Date.now() }); const off = () => { const x = cs.get(c); cs.delete(c); if (x?.id && ![...cs.values()].some(y => y.id === x.id)) onDrop(x.id); };
      c.on('data', m => { const x = cs.get(c); if (!x || !m || typeof m !== 'object') return; x.at = Date.now(); if (m.t === 'p') return; if (m.t === 'hi') { const sid = String(m.id || ''); if (!/^p-[a-z0-9]{10,24}$/.test(sid)) return; const id = pub(sid); m.id = id; const r = onHi(id, m); if (r) { c.send({ t: 'no', m: r }); return; } for (const [o, y] of [...cs]) if (o !== c && y.id === id) cs.delete(o); x.id = id; onMsg(id, m); } else if (m.t === 'bye') { const id = x.id; x.id = null; if (id) onDrop(id, 1); } else if (x.id) onMsg(x.id, m); });
      c.on('close', off); c.on('error', off); });
    peer.on('disconnected', () => setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch (e) {} }, 1500));
    peer.on('error', e => { if (e.type === 'unavailable-id') { onNet('Setting up the table…'); try { peer.destroy(); } catch (x) {} setTimeout(open, 3000); } else if (e.type !== 'peer-unavailable') onNet('Weak connection, trying again…'); }); }).catch(() => { onNet('Weak connection, trying again…'); setTimeout(open, 3000); }); };
  open(); const put = (c, m) => { try { if (c.open) c.send(m); } catch (e) {} };
  const iv = setInterval(() => { for (const [c, x] of [...cs]) if (Date.now() - x.at > 15000) { cs.delete(c); try { c.close(); } catch (e) {} if (x.id && ![...cs.values()].some(y => y.id === x.id)) onDrop(x.id); } else put(c, { t: 'p' }); }, 4000);
  return { to: (id, m) => { for (const [c, x] of cs) if (x.id === id) put(c, m); }, all: (m, not) => { for (const [c, x] of cs) if (x.id && x.id !== not) put(c, m); }, close() { for (const c of cs.keys()) put(c, { t: 'end' }); dead = true; clearInterval(iv); setTimeout(() => { try { peer.destroy(); } catch (e) {} }, 400); } };
}

export function join({ room, hello, onMsg, onNet, onEnd }) {
  let peer = null, c = null, at = 0, rt = null, dead = false, miss = 0;
  const retry = (ms = 2500) => { if (dead) return; if (rt) { if (ms) return; clearTimeout(rt); } rt = setTimeout(() => { rt = null; const o = c; c = null; try { o && o.close(); } catch (e) {} if (miss || !ms) try { peer && peer.destroy(); } catch (e) {} go(); }, ms); };
  // Room found, but the two phones could not reach each other
  const fail = () => { miss++; at = Date.now(); onNet(miss > 1 ? 'Found the table but could not reach it. Try the same Wi-Fi as the host. Still trying…' : 'Slow connection, trying again…'); retry(); };
  const stop = m => { if (dead) return; dead = true; clearInterval(iv); try { peer.destroy(); } catch (e) {} onEnd(m); };
  const go = () => { if (dead) return; load().then(() => { if (dead) return; if (!peer || peer.destroyed) { peer = new window.Peer(opts()); peer.on('error', e => { onNet(e.type === 'peer-unavailable' ? 'Table not found yet. Check the code. Still trying…' : 'Weak connection, trying again…'); retry(); }); peer.on('disconnected', () => setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch (e) {} }, 1500)); }
    const l = () => { const k = peer.connect(PRE + room, { reliable: true, serialization: 'json' }); if (!k) return retry(); c = k; at = Date.now(); k.on('open', () => { k.was = 1; miss = 0; at = Date.now(); onNet(''); k.send({ t: 'hi', ...hello() }); }); k.on('data', m => { at = Date.now(); if (!m || m.t === 'p') return; if (m.t === 'no') return stop(m.m); if (m.t === 'end') return stop('The host closed this table.'); onMsg(m); }); k.on('close', () => { if (c === k && !dead && !rt) { if (k.was) onNet('Host is away…'); retry(); } }); k.on('error', () => { if (c === k && !dead && !rt && !k.was) fail(); }); };
    if (peer.open) l(); else peer.once('open', l); }).catch(() => { onNet('Weak connection, trying again…'); retry(); }); };
  const iv = setInterval(() => { try { c?.open && c.send({ t: 'p' }); } catch (e) {} if (c && !c.open && !c.was && !rt && at && Date.now() - at > 11000) return fail(); if (at && Date.now() - at > 14000) { at = Date.now(); onNet('Host is away…'); retry(); } }, 4000);
  const back = () => { if (!dead && !document.hidden && !c?.open && Date.now() - at > 1500) retry(0); }; addEventListener('online', back); document.addEventListener('visibilitychange', back);
  onNet('Joining the table…'); go();
  return { send: m => { try { if (c?.open) { c.send(m); return true; } } catch (e) {} return false; }, close() { try { c?.open && c.send({ t: 'bye' }); } catch (e) {} setTimeout(() => stop(''), 200); } };
}
