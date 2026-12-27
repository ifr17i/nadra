"""النقوش النظيفة (draw.cjs) -> خامات: خيوط، تشققات، تآكل، اختلاف لون. كلها تتكرر بدون وصلة.  python3 tex.py in out [names…]"""
import sys, os, numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
I, O = sys.argv[1:3]; N = 1024
def noise(beta, seed, lo=1, hi=512):                       # ضجيج دوري بأي نعومة، من -1 إلى 1 تقريبًا
    r = np.random.default_rng(seed); f = np.fft.fft2(r.standard_normal((N, N))); k = np.fft.fftfreq(N) * N; kk = np.hypot(*np.meshgrid(k, k)); a = np.where((kk >= lo) & (kk <= hi), np.maximum(kk, 1) ** (-beta), 0); n = np.fft.ifft2(f * a).real; return n / n.std() / 2.2
def warp(im, px, seed):                                    # حواف مرسومة بيد، مو مسطرة
    a, b = noise(1.6, seed, 3, 90) * px, noise(1.6, seed + 1, 3, 90) * px; y, x = np.mgrid[:N, :N]; X, Y = x + a, y + b; x0, y0 = np.floor(X).astype(int), np.floor(Y).astype(int); fx, fy = (X - x0)[..., None], (Y - y0)[..., None]; g = lambda i, j: im[j % N, i % N]
    return (g(x0, y0) * (1 - fx) + g(x0 + 1, y0) * fx) * (1 - fy) + (g(x0, y0 + 1) * (1 - fx) + g(x0 + 1, y0 + 1) * fx) * fy
def blur(a, s): k = np.fft.fftfreq(N); g = np.exp(-2 * (np.pi * s) ** 2 * (k[:, None] ** 2 + k[None] ** 2)); return np.fft.ifft2(np.fft.fft2(a) * g).real
def edges(im): L = im.mean(2); return np.clip(np.abs(L - np.roll(L, 2, 0)) + np.abs(L - np.roll(L, 2, 1)), 0, 1)
def cracks(seed, w=.012): n = noise(1.5, seed, 2, 60); return np.clip(1 - np.abs(n) / w, 0, 1) * np.clip(noise(1.4, seed + 5, 1, 12) * 2 - .35, 0, 1)
def cloth(im, s, t=.035, p=8):
    im = warp(im, 2.2, s); y, x = np.mgrid[:N, :N]; w = np.sin(x * 2 * np.pi / p) * np.where((y // (p // 2)) % 2, 1, -1); L = 1 + t * w + .035 * noise(1.2, s + 2, 2, 60) + .02 * noise(0, s + 3, 60, 400); slub = noise(0, s + 4, 1, 512); slub = blur(slub, 0) ; h = np.fft.ifft(np.fft.fft(slub, axis=1) * np.exp(-np.abs(np.fft.fftfreq(N) * N) / 7), axis=1).real; return im * (L + .035 * h / h.std())[..., None]
def wall(im, s, a=.06, cr=.22): n = noise(1.7, s, 1, 40); m = noise(1.0, s + 1, 8, 256); c = cracks(s + 2); d = np.clip(noise(1.5, s + 9, 1, 14) - .5, 0, 1); L = 1 + a * n + a * .6 * m - cr * c - .1 * d; return im * L[..., None] * (1 + np.array([.02, 0, -.03]) * n[..., None])
def tile(im, s, n=4, a=.07):
    r = np.random.default_rng(s); q = N // n; t = np.kron(r.normal(0, a, (n, n)), np.ones((q, q))); e = blur(edges(im), 3); chip = np.clip(noise(.8, s + 1, 6, 200) - .95, 0, 1) * np.clip(e * 9, 0, 1); im = warp(im, .8, s); y, x = np.mgrid[:N, :N]; glaze = .035 * noise(1.5, s + 2, 2, 40); return im * (1 + t + glaze - .55 * chip)[..., None]
def wood(im, s, rows=4):
    r = np.random.default_rng(s); h = N // rows; out = im.copy(); g = np.zeros((N, N)); y, x = np.mgrid[:N, :N]
    for i in range(rows): b = noise(1.4, s + i * 7, 1, 60); yy = (y + 22 * np.roll(b, 97 * i, 1) + r.integers(0, 900)) ; g[i * h:(i + 1) * h] = (np.sin(yy * .17) * .5 + np.sin(yy * .061) * .7 + np.sin(yy * .43) * .25)[i * h:(i + 1) * h] + r.normal(0, .55)
    f = noise(0, s + 50); f = np.fft.ifft(np.fft.fft(f, axis=1) * np.exp(-np.abs(np.fft.fftfreq(N) * N) / 12), axis=1).real; return out * (1 + .10 * g + .07 * f / f.std())[..., None]
def sandy(im, s, a=.09): return im * (1 + a * noise(1.3, s, 2, 80) + .08 * noise(0, s + 1, 100, 500))[..., None]
def goods(im, s): e = blur(edges(im), 2); return im * (1 + .04 * noise(1.4, s, 2, 60) + .02 * noise(0, s + 1, 60, 400) - .25 * np.clip(e, 0, 1))[..., None]
K = {'cloth': 'sadu sadu2 tent awning awning2 silk rug1 rug2 rug3 rug4 dots dots2 gingham', 'coarse': 'burlap', 'plain': 'linen', 'wall': 'mud plaster', 'paper': 'palm floral toys letters art1 art2 art3 map1 board', 'fine': 'paint sign locker', 'tile4': 'zellige wtile check', 'tile2': 'sandtile geo puzzle', 'stone': 'brick stone cobble', 'terr': 'terrazzo', 'wood': 'wood', 'parq': 'parquet', 'sandy': 'sand grain', 'goods': 'cans boxes bottles fruit greens dates books'}
F = {'cloth': cloth, 'coarse': lambda i, s: cloth(i, s, .16, 16), 'plain': lambda i, s: cloth(i, s, .05, 8), 'wall': wall, 'paper': lambda i, s: wall(warp(i, .8, s), s, .025, .05), 'fine': lambda i, s: wall(i, s, .02, .0), 'tile4': tile, 'tile2': lambda i, s: tile(i, s, 2, .045), 'stone': lambda i, s: wall(warp(i, 7, s), s, .11, .16), 'terr': lambda i, s: wall(i, s, .02, .05), 'wood': wood, 'parq': lambda i, s: wall(i, s, .06, 0) * (1 + .06 * noise(.6, s, 20, 300))[..., None], 'sandy': sandy, 'goods': goods}
def one(a):
    n, k, s = a; im = np.asarray(Image.open(f'{I}/{n}.png').convert('RGB')).astype(float) / 255; o = np.clip(F[k](im, s), 0, 1); z = 512 if k in ('fine', 'plain', 'sandy', 'coarse') else 1024 if k in ('wall', 'stone', 'wood') else 768
    Image.fromarray((o * 255 + .5).astype('uint8')).resize((z, z), Image.LANCZOS).save(f'{O}/{n}.webp', quality=80, method=6); return n, os.path.getsize(f'{O}/{n}.webp') // 1024
if __name__ == '__main__':
    os.makedirs(O, exist_ok=True); want = sys.argv[3:]; J = [(n, k, 100 + i * 31 + j * 7) for i, (k, v) in enumerate(K.items()) for j, n in enumerate(v.split()) if not want or n in want]
    with ProcessPoolExecutor(4) as p: r = list(p.map(one, J))
    print(len(r), 'خامة', sum(x[1] for x in r), 'KB', max(r, key=lambda x: x[1]))
