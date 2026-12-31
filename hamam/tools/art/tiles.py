"""Tiling surfaces, painted sky and city fronts, all made here. python3 tiles.py <out dir>"""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom
O = sys.argv[1]; R = np.random.default_rng(3)
ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1)); hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)]) / 255.; mix = lambda a, b, k: a + (b - a) * (k[..., None] if np.ndim(k) else k)
def nz(n, s, seed, m=None): q = gaussian_filter(np.random.default_rng(seed).normal(size=(m or n, n)), s, mode='wrap'); return (q - q.mean()) / q.std()
def fbm(n, s, seed, m=None): return sum(nz(n, s / 2 ** i if np.ndim(s) == 0 else tuple(v / 2 ** i for v in s), seed + i, m) * .5 ** i for i in range(5) if np.min(s) / 2 ** i > .4)
def save(name, c, h=None, k=2., q=80):
    Image.fromarray((np.clip(c, 0, 1) * 255 + .5).astype('u1')).save(f'{O}/{name}.webp', quality=q, method=6)
    if h is not None: gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * k; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * k; n = np.dstack([-gx, gy, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True); Image.fromarray(((n * .5 + .5) * 255 + .5).astype('u1')).save(f'{O}/{name}n.webp', quality=(58 if name == 'floor' else 80), method=6)
# roofing felt: mineral grains, a rolled seam each 6 units, one cross joint, tar lines, water marks. 1024 px = 12 units
n = 1024; y, x = np.mgrid[0:n, 0:n] / n; g = R.normal(size=(n, n)); gr = gaussian_filter(g, .7, mode='wrap'); gr /= gr.std(); wob = nz(n, 40, 11) * .0016; st = fbm(n, 60, 21); wet = ss(.7, 1.6, fbm(n, 90, 31))
c = np.ones((n, n, 3)) * hx('85868a'); c *= (1 + gr * .055 + st * .045)[..., None]; c = mix(c, c * hx('b9b2a4') * 1.25, ss(.2, 1.4, fbm(n, 50, 41)) * .35); c *= (1 - wet * .16)[..., None]; h = gr * .16 + nz(n, 5, 51) * .05
for v, half in ((x, 0), (np.roll(x, n // 2, 1), 1)):
    d = np.abs(v + wob - .5); lap = ss(.0, .003, v + wob - .5) * (1 - ss(.02, .06, v + wob - .5)); h += (1 - ss(.0075, .011, d)) * .9 + lap * .5; c *= (1 - .34 * np.exp(-(d / .010) ** 2) - .10 * np.exp(-((d - .014) / .006) ** 2))[..., None]
    c = mix(c, c * 1.16, np.exp(-((d - .021) / .005) ** 2) * .5)
for v, mask in ((y, x < .5), (np.roll(y, n // 3, 0), x >= .5)): d = np.abs(v + wob * 1.4 - .4); a = mask * np.exp(-(d / .006) ** 2); h += a * .8; c *= (1 - .26 * a)[..., None]
sp = (gaussian_filter((np.random.default_rng(5).random((n, n)) > .99965).astype(float), 2.2, mode='wrap') * 30).clip(0, 1); c = mix(c, hx('5d5c5a') * np.ones_like(c), sp * .6)
save('floor', c, h, 1.1, 82)
# bricks. 512 px = 4 units, 5 x 12 courses
n = 512; y, x = np.mgrid[0:n, 0:n] / n; row = np.floor(y * 12); u = x * 5 + (row % 2) * .5; fx, fy = u % 1, (y * 12) % 1; id_ = np.modf(np.sin(row * 91.7 + np.floor(u % 5) * 47.3) * 4375.5)[0]; w1 = nz(n, 3, 61) * .012; ed = np.minimum(np.minimum(fx, 1 - fx) * 2.2, np.minimum(fy, 1 - fy)) + w1; br = ss(.055, .12, ed); g = nz(n, .8, 62)
c = mix(hx('a4553f') * np.ones((n, n, 3)), hx('7d3c31') * np.ones((n, n, 3)), ss(-.3, .9, id_)); c = mix(c, hx('c08064') * np.ones_like(c), ss(.55, .95, -id_) * .7); c *= (1 + g * .07 + nz(n, 6, 63) * .05)[..., None]; c = mix(hx('b5aca0') * (1 + g * .06)[..., None], c, br); c = mix(c, hx('d8d0c4') * np.ones_like(c), ss(1.5, 2.5, nz(n, 14, 64)) * .4); save('brick', c, br * 1.3 + g * .10, 1.4)
# limewashed plaster. 512 = 8 units
st = fbm(n, 60, 71); g = nz(n, .8, 72); tr = nz(n, (3, 22), 73); cr = 1 - ss(.0, .05, np.abs(fbm(n, 70, 74))) * 1.0; cr *= ss(.5, 1.2, nz(n, 60, 75)); c = hx('ddd3bf') * (1 + st * .035 + g * .02 + tr * .015)[..., None]; c *= (1 - cr * .28)[..., None]; chip = ss(1.9, 2.1, fbm(n, 34, 76)); c = mix(c, hx('a89c88') * (1 + g * .05)[..., None], chip); save('plaster', c, tr * .10 + g * .08 - cr * .5 - chip * .9, 1.5)
# worn paint for metal, plastic and cloth, tinted by vertex colour. 512 = 6 units
st = fbm(n, 50, 81); str_ = nz(n, (30, 2), 82); g = nz(n, .8, 83); sc = ss(2.2, 2.8, nz(n, (1, 9), 84)); c = np.ones((n, n, 3)) * .86 * (1 + st * .035 + str_ * .03 + g * .012)[..., None]; c = mix(c, hx('8a6a52') * np.ones_like(c), ss(1.7, 2.4, fbm(n, 26, 85)) * .16); c *= (1 - sc * .15)[..., None]; save('paint', c, g * .05 + str_ * .05 - sc * .2, 1.)
# two city fronts, 512 = 4 bays x 4 floors
def front(name, wall, bay, seed):
    y, x = np.mgrid[0:512, 0:512] / 512.; fx, fy = (x * 4) % 1, (y * 4) % 1; i, j = np.floor(x * 4), np.floor(y * 4); r = np.modf(np.sin(i * 37.1 + j * 91.3 + seed) * 4375.5)[0]; a, b, t, d = bay; gn = nz(512, .8, seed); st = fbm(512, (90, 14), seed + 1)
    c = hx(wall) * (1 + gn * .02 + st * .05)[..., None]; win = (fx > a) & (fx < b) & (fy > t) & (fy < d); sill = (fx > a - .03) & (fx < b + .03) & (fy >= d) & (fy < d + .05); sh = (fx > a) & (fx < b) & (fy > t) & (fy < t + .09); side = (fx > a) & (fx < a + .05) & (fy > t) & (fy < d)
    gl = mix(hx('3c5062') * np.ones_like(c), hx('8fa9bd') * np.ones_like(c), ss(t, d, 1 - fy) * .5 + .25 * r[...]); gl = mix(gl, hx('cdbfa6') * np.ones_like(c), ((r > .35) & (fy < t + (d - t) * (.35 + .5 * np.abs(r)))) * .75); mull = (np.abs(fx - (a + b) / 2) < .012) & win; c = np.where(win[..., None], gl, c); c = np.where((sh | side)[..., None], c * .45, c); c = np.where(mull[..., None], hx('d9d4ca'), c); c = np.where(sill[..., None], c * 1.12, c); c = np.where(((fx > a - .03) & (fx < b + .03) & (fy >= d + .05) & (fy < d + .10))[..., None], c * .75, c)
    if name == 'city1': band = fy > .93; c = np.where(band[..., None], c * .82, c); ac = (fx > b + .04) & (fx < b + .14) & (fy > d - .12) & (fy < d) & (r < -.2); c = np.where(ac[..., None], hx('c9c9c6'), c)
    save(name, c)
front('city0', 'cfc2aa', (.24, .76, .22, .72), 5); front('city1', 'd8d2c6', (.16, .60, .20, .74), 9)
# sky: 2048 x 512, horizon at the bottom row, sun glow at u = .125
W, Hh = 2048, 512; v, u = np.mgrid[0:Hh, 0:W].astype(float); u /= W; el = (1 - v / Hh); z = np.sin(el * np.pi / 2); base = mix(hx('c9dcec') * np.ones((Hh, W, 3)), hx('5b95d2') * np.ones((Hh, W, 3)), ss(0, .55, z) ** .8); base = mix(base, hx('3c74b6') * np.ones_like(base), ss(.45, 1., z))
def cl(seed): # clouds on a flat layer seen from below
    m = 2048; q = fbm(m, 120, seed) ; e = np.maximum(el, .02) * np.pi / 2; r = 1 / np.tan(np.maximum(e, .05)); px = (np.cos(u * 2 * np.pi) * r * .055 + .5) % 1 * (m - 1); py = (np.sin(u * 2 * np.pi) * r * .085 + .5) % 1 * (m - 1); from scipy.ndimage import map_coordinates; return map_coordinates(q, [py, px], order=1, mode='wrap')
q = cl(101); q2 = cl(131); d = ss(.15, 1.7, q + q2 * .35) * ss(.03, .16, el); shd = ss(.6, 2.4, q); base = mix(base, mix(hx('fbfaf6') * np.ones_like(base), hx('c4cedb') * np.ones_like(base), shd * .55), d * .88); du = np.minimum(np.abs(u - .125), 1 - np.abs(u - .125)); gl = np.exp(-((du * 6.28 * np.cos(el * 1.57)) ** 2 + ((el - .54) * 1.57) ** 2) / .10); base = mix(base, hx('fff6e0') * np.ones_like(base), gl * .6); save('sky', base, q=84)
