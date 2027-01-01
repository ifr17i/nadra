"""Surfaces. Photo textures (CC0, see LICENSES.txt) evened out and packed. python3 tex.py <folder with downloads> <out folder>"""
import sys, glob, numpy as np; from PIL import Image; from scipy.ndimage import gaussian_filter as gf, map_coordinates, distance_transform_edt as edt
I, O = sys.argv[1:3]; Image.MAX_IMAGE_PIXELS = None
def find(n): return sorted(glob.glob(f'{I}/**/*{n}*', recursive=True))[0]
def load(n, s=512): return np.asarray(Image.open(find(n)).convert('RGB').resize((s, s), Image.LANCZOS)).astype('f') / 255
lum = lambda a: a @ np.array([.3, .59, .11], 'f'); wr = lambda a, s: gf(a, s, mode='wrap')
def nz(n, s, seed): q = wr(np.random.default_rng(seed).normal(size=(n, n)), s); return ((q - q.mean()) / q.std()).astype('f')
def fbm(n, s, seed): return sum(nz(n, s / 2 ** i, seed + i) * .55 ** i for i in range(6) if s / 2 ** i > .5)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def even(a, keep=1., mean=.86, gain=1., big=60):
    """flatten large blotches, scale to a light neutral so vertex colour can tint it; keep = how much of its own hue stays"""
    l = lum(a); f = a / (wr(l, big)[..., None] + 1e-3); h = f / (lum(f)[..., None] + 1e-3); g = (1 + (lum(f) - 1) * gain)[..., None] * mean; return np.clip(g * (1 + (h - 1) * keep), 0, 1)
def hi(a, s=14, g=1.): l = lum(a) if a.ndim == 3 else a; d = l - wr(l, s); return np.clip(.5 + d / (d.std() * 5 + 1e-6) * g, 0, 1)
n = 512; y, x = np.mgrid[0:n, 0:n] / n; g3 = lambda v: np.repeat(v[..., None], 3, 2); R = {}
t = load('PTP-Floor_02'); R['plain'] = even(t, 0, .9, .6), hi(t, 8, .5)
t = load('Metal_Gray_03'); sc = ss(1.9, 3.2, nz(n, 1.1, 5) * .5 + fbm(n, 30, 9)); R['paint'] = even(t, 0, .93, .35) * (1 - .10 * sc[..., None]), np.clip(.5 + nz(n, 2.2, 3) * .03 - sc * .2, 0, 1)
t = load('Photoreal_Metal_06'); t2 = load('Photoreal_Metal_08'); k = ss(-.6, .8, fbm(n, 60, 2))[..., None]; r = t * (1 - k) + t2 * k * np.array([.72, .55, .46]); r = lum(r)[..., None] * .35 + r * .65; R['rust'] = np.clip(r * 1.1, 0, 1), hi(r, 10)
t = load('Metal_Brushed_01'); sp = ss(1.2, 2.4, fbm(n, 22, 41))[..., None]; R['steel'] = even(t, 0, .88, .9) * (1 - sp * .35 * np.array([.55, .8, 1])), hi(t, 5, .3)
t = load('Photoreal_Concrete_07'); R['rubber'] = even(t, 0, .88, .45), hi(t, 6, .6)
wv = (np.sin(x * 2 * np.pi * 64) * np.sin(y * 2 * np.pi * 64)); t = load('Cloth_Canvas_04'); R['cloth'] = even(t, 0, .86, .9) * (1 + wv * .07)[..., None] * (1 + fbm(n, 60, 71) * .04)[..., None], np.clip(.5 + wv * .22 + hi(t, 6) * .2 - .1, 0, 1)
t = load('Photoreal_Wood_08'); R['plank'] = even(t, .25, .84, 1, 200), hi(t, 40, .9)
t = load('Photoreal_Wood_04'); R['wood'] = even(t, .7, .78, 1.1, 200), hi(t, 20, .8)
t = load('Photoreal_Concrete_03'); cr = np.exp(-(np.abs(nz(n, 40, 301)) / .012) ** 2) * ss(.2, .9, fbm(n, 90, 303)); R['concrete'] = even(t, .3, .84, 1.5, 120) * (1 - cr * .45)[..., None], np.clip(hi(t, 10, .7) - cr * .35, 0, 1)
t = load('Plaster_White_03'); pe = ss(.9, 1.15, fbm(n, 55, 501)); R['plaster'] = even(t, 0, .90, .8) * (1 - .30 * pe[..., None] * np.array([.7, .9, 1.1])), np.clip(hi(t, 8, .6) - pe * .25, 0, 1)
c = .5 + .5 * np.cos(x * 2 * np.pi * 8); rs = ss(.9, 1.7, fbm(n, 45, 601) + (c < .3) * .25)[..., None]; R['corr'] = np.clip(g3(.72 + .2 * c) * (1 + nz(n, 1.5, 7) * .02)[..., None] * (1 - rs) + rs * R['rust'][0] * 1.05, 0, 1), c * .9
t = load('PTP-Stone_10'); by = y * 8; row = np.floor(by); bx = (x * 4 + (row % 2) * .5) % 4; fx, fy = bx % 1, by % 1; m = np.minimum(np.minimum(fx, 1 - fx) * 2, np.minimum(fy, 1 - fy)); mo = 1 - ss(.045, .10, m + nz(n, 2.5, 8) * .01); tone = np.random.default_rng(4).uniform(.72, 1.12, (8, 4))[row.astype(int), np.floor(bx).astype(int) % 4]; b = even(t, .2, .8, 1.2) * tone[..., None]; R['brick'] = np.clip(b * (1 - mo[..., None]) + g3(.72 + nz(n, 1.2, 77) * .05) * mo[..., None] * np.array([1.05, 1.1, 1.15]), 0, 1), np.clip(hi(t, 6, .5) * .5 + .4 - mo * .4, 0, 1)
t = load('Photoreal_Concrete_02'); q = np.minimum(np.minimum((x * 2) % 1, 1 - (x * 2) % 1), np.minimum((y * 2) % 1, 1 - (y * 2) % 1)); go = 1 - ss(.008, .018, q); tn = np.random.default_rng(6).uniform(.9, 1.06, (2, 2))[(y * 2).astype(int), (x * 2).astype(int)]; R['tile'] = np.clip(even(t, .2, .86, .8) * (tn * (1 - fbm(n, 50, 801).clip(0, 2) * .09) * (1 - go * .5))[..., None], 0, 1), np.clip(.6 + hi(t, 6, .2) * .2 - .1 - go * .5, 0, 1)
t = load('Cardboard_Brown_04'); R['card'] = even(t, .1, .88, .9), hi(t, 8, .5)
t = load('PTP-Stone_10'); R['leather'] = even(t, 0, .84, .7), hi(t, 5, .8)
t = load('Photoreal_Ice_04'); R['snow'] = np.clip(even(t, .5, .93, .55), 0, 1), hi(t, 12, .8)
t = load('Concrete_Gray_01'); R['grime'] = even(t, .2, .78, 1.3, 120), hi(t, 8, .6)
t = load('Photoreal_Trees_07'); R['bark'] = even(t, .5, .72, 1.1, 120), hi(t, 20)
t = load('PTP-Stone_05'); t2 = load('Photoreal_Stone_07'); R['rock'] = np.clip(even(t2, .3, .74, 1.25, 100), 0, 1), hi(t2, 24)
kx, ky = x * 40, y * 28; kn = np.abs(np.sin(np.pi * (kx + np.where(kx % 2 > 1, ky, -ky) * .5))) * (.6 + .4 * np.abs(np.sin(np.pi * kx))); R['knit'] = g3(.62 + .36 * kn) * (1 + fbm(n, 40, 901) * .04)[..., None], kn
order = 'plain paint rust steel rubber cloth plank wood concrete plaster corr brick tile card leather snow grime bark rock knit'.split(); C, H = np.zeros((5 * n, 4 * n, 3), 'f'), np.zeros((5 * n, 4 * n), 'f')
for i, k in enumerate(order): a, h = R[k]; C[i // 4 * n:i // 4 * n + n, i % 4 * n:i % 4 * n + n] = a; H[i // 4 * n:i // 4 * n + n, i % 4 * n:i % 4 * n + n] = h
def save(a, f, q=82): a = np.clip(a, 0, 1); Image.fromarray((a * 255 + .5).astype('u1')).save(f'{O}/{f}', quality=q, method=6, exact=True); import os; print(f, a.shape, os.path.getsize(f'{O}/{f}') // 1024, 'KB')
save(C, 'lay.webp', 82); save(H, 'layh.webp', 72)
# ground: asphalt (rgb), its height in a second file; snow crust; cliff rock
n = 1024; a = load('asphalt_old_05', n); b = load('asphalt_old_02', n); k = ss(-.5, .9, fbm(n, 130, 1))[..., None]; a = even(a, .3, .50, .8) * (1 - k) + even(b, .2, .42, .8) * k; d = np.abs(nz(n, 70, 11)); cr = np.exp(-(d / .010) ** 2) * ss(-.3, .5, fbm(n, 120, 13)); d2 = np.abs(nz(n, 30, 19)); cr = np.maximum(cr, np.exp(-(d2 / .012) ** 2) * ss(.7, 1.3, fbm(n, 110, 23))); a = a * (1 - cr * .62)[..., None]; save(a, 'road.webp', 82)
Y, X = np.mgrid[0:n, 0:n]; w = fbm(n, 60, 31); sa = nz(n, 1, 1) * 0
rip = np.random.default_rng(33).normal(size=(n, n)); rip = gf(rip, (26, 5), mode='wrap') + .6 * gf(np.random.default_rng(34).normal(size=(n, n)), (13, 2.6), mode='wrap'); rip /= rip.std(); rip = np.tanh(rip * .8 + w * .3); gr = nz(n, 1.0, 35) * .10 + nz(n, 2.4, 36) * .14; h = rip * .55 + w * .35 + gr; h = (h - h.min()) / (h.max() - h.min())
gx, gy = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 9, (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 9; N = np.dstack([-gx, gy, np.ones_like(h)]); N /= np.linalg.norm(N, axis=2, keepdims=True); save(np.dstack([N[..., 0] * .5 + .5, N[..., 1] * .5 + .5, h]), 'snown.webp', 84)
r = load('granite_2_0', n); r2 = load('PTP-Stone_05', n); save(np.clip(even(r, .3, .62, 1.1, 120) * .6 + even(r2, .3, .62, 1.2, 120) * .4, 0, 1), 'rock.webp', 80)
# trees: real photographs, snow laid on everything that faces the sky
def cut(f):
    im = np.asarray(Image.open(find(f)).convert('RGBA')).astype('f') / 255; on = im[..., 3].max(0) > .3; e = np.flatnonzero(np.diff(np.r_[0, on.astype(int), 0])); return [im[:, a:b] for a, b in zip(e[::2], e[1::2]) if b - a > 90]
live, dead = cut('tree_collection_1K.png'), cut('tree_collection_dead_1K.png'); print('trees', len(live), [t.shape[1] for t in live], len(dead), [t.shape[1] for t in dead])
pick_ = [live[i] for i in (0, 2, 4, 6)] + [live[5]] + [dead[i] for i in (2, 1, 0)]; W_, H_ = 256, 1024; A = np.zeros((H_, W_ * 8, 4), 'f'); asp = []
for i, t in enumerate(pick_):
    rows = np.flatnonzero(t[..., 3].max(1) > .3); t = t[rows[0]:rows[-1] + 1]; asp.append(round(t.shape[1] / t.shape[0], 3)); p = np.dstack([t[..., :3] * t[..., 3:], t[..., 3]]); q = np.dstack([np.asarray(Image.fromarray(p[..., c]).resize((W_ - 8, H_ - 4), Image.LANCZOS)) for c in range(4)]); al = np.clip(q[..., 3], 0, 1); rgb = q[..., :3] / np.maximum(al, .02)[..., None]
    sd = 50 + i; big = nz(1024, 16, sd)[:al.shape[0], :al.shape[1]]; fine = nz(1024, 2.2, sd + 20)[:al.shape[0], :al.shape[1]]; up = np.clip(al - np.roll(gf(al, (3, 2)), 7, 0), 0, 1); up = np.roll(gf(up, (2.2, 2.6)), 2, 0); sn = ss(.10, .30, up * (1.0 + .5 * big + .35 * fine) * (1 if i < 5 else .9)) * al; deep = ss(.5, 1.4, gf(al, 7) + .35 * big) * .18
    lit = np.clip(.82 + .18 * np.roll(al, 3, 0) * 0 + .10 * fine, .6, 1.05); rgb = rgb * np.array([.72, .86, 1.0]) * .92 + .012; rgb = rgb * (1 - deep[..., None]) + deep[..., None] * np.array([.42, .5, .62]) * .8; rgb = rgb * (1 - sn[..., None]) + sn[..., None] * np.array([.84, .90, .98]) * lit[..., None]; al2 = np.clip(al * 1.25 + sn * .5, 0, 1)
    idx = edt(al2 < .25, return_distances=False, return_indices=True); rgb = rgb[idx[0], idx[1]]; A[4:, i * W_ + 4:(i + 1) * W_ - 4, :3] = rgb; A[4:, i * W_ + 4:(i + 1) * W_ - 4, 3] = al2; A[:4, i * W_:(i + 1) * W_, :3] = rgb[0].mean(0)
save(A, 'trees.webp', 84); print('aspect', asp)
