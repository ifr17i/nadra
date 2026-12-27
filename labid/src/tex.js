// يحمّل نقوش الماب بس، مو كلها
import * as T from 'three';
export const V = 1;
export function loadTex(names, base = 'tex/', on) {
  const out = {}; let n = 0;
  return Promise.all(names.map(k => new Promise((ok, no) => { const i = new Image(); i.onload = () => { const t = out[k] = new T.Texture(i); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; t.needsUpdate = true; on?.(++n / names.length); ok(); }; i.onerror = () => no(Error('tex ' + k)); i.src = `${base}${k}.webp?v=${V}`; }))).then(() => out);
}
export const light = (id, base = 'light/') => new Promise((ok, no) => { const i = new Image(); i.onload = () => { const t = new T.Texture(i); t.needsUpdate = true; ok(t); }; i.onerror = no; i.src = `${base}${id}.webp?v=${V}`; });
