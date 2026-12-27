// Loads the room and props, and patches materials for the look (low light, warm lamp, cool stairs).
import * as T from 'three';
import { unzlibSync } from 'three/examples/jsm/libs/fflate.module.js';
export const VQ = '11';
const bytes = async (u, on) => { const r = await fetch(u + '?v=' + VQ); if (!r.ok) throw Error(u + ' ' + r.status); const b = await r.arrayBuffer(); on?.(b.byteLength); return b; };
export const fetchBin = bytes;
export async function readKit(url, on) {
  const buf = await bytes(url, on), n = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), b0 = 4 + n, out = {};
  const at = (C, o, i, st) => { const z = unzlibSync(new Uint8Array(buf, b0 + o[i * 2], o[i * 2 + 1])), r = new Uint8Array(z.length), m = z.length / st; for (let p = 0, s = 0; p < st; p++) for (let q = p, e = 0; e < m; e++, q += st) r[q] = z[s++]; return new C(r.buffer); };
  for (const h of H) { const g = new T.BufferGeometry(), q = at(Int16Array, h.off, 0, 8), nv = h.nv, p = new Float32Array(nv * 3), u = at(Uint16Array, h.off, 2, 4), t = new Float32Array(nv * 2); for (let i = 0; i < nv; i++) { for (let k = 0; k < 3; k++) p[i * 3 + k] = q[i * 4 + k] * h.sc + h.mid[k]; for (let k = 0; k < 2; k++) t[i * 2 + k] = u[i * 2 + k] / 65535 * h.uv[2] + h.uv[k]; }
    g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(at(Int8Array, h.off, 1, 4), 4, true)); g.setAttribute('uv', new T.BufferAttribute(t, 2)); const c8 = at(Uint8Array, h.off, 3, 4), c = new Float32Array(nv * 3); for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) c[i * 3 + k] = (c8[i * 4 + k] / 255) ** 2.2; g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setIndex(new T.BufferAttribute(at(Uint16Array, h.off, 4, 2), 1)); if (h.off.length > 10) g.setAttribute('uv1', new T.BufferAttribute(at(Uint16Array, h.off, 5, 4), 2, true)); out[h.n] = g; }
  return out;
}
export const image = async (url, { srgb = true, repeat = false, flip = true, aniso = 4 } = {}, on) => { const b = await bytes(url, on), im = await createImageBitmap(new Blob([b], { type: 'image/webp' }), { imageOrientation: flip ? 'flipY' : 'none', colorSpaceConversion: 'none' }), t = new T.Texture(im); t.flipY = false; if (srgb) t.colorSpace = T.SRGBColorSpace; if (repeat) t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = aniso; t.needsUpdate = true; return t; };
export const canvasTex = (c, o = {}) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = o.aniso ?? 4; return t; };
export const glowTex = (stops, w = 128, h = 128) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = c.getContext('2d'), r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); stops.forEach(([k, x]) => r.addColorStop(k, x)); g.fillStyle = r; g.fillRect(0, 0, w, h); return canvasTex(c); };
