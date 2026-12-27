# Tiling wall/floor/wood textures, posters and table top. All drawn by code. python3 tiles.py
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.ndimage import gaussian_filter, map_coordinates
R = np.random.default_rng(5); O = '../../assets/'; hx = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])
def tn(N, f, o=5, ax=1.):  # tiling noise 0..1
    out = np.zeros((N, N))
    for i in range(o):
        g = f * 2 ** i; gx = max(1, int(g * ax)); a = R.random((g, gx)); y, x = np.mgrid[0:N, 0:N]; out += map_coordinates(a, [y * g / N, x * gx / N], order=3, mode='grid-wrap') * .55 ** i
    out -= out.min(); return out / out.max()
def relief(h, k): gy = np.roll(h, 1, 0) - np.roll(h, -1, 0); gx = np.roll(h, 1, 1) - np.roll(h, -1, 1); return 1 + np.clip(-gy * k + gx * k * .35, -.55, .6)
def save(a, n, q=72): Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(O + n, quality=q, method=6)
def brick(N=512, rows=12, cols=4):
    y, x = np.mgrid[0:N, 0:N].astype(float); w1, w2 = tn(N, 6, 3), tn(N, 6, 3); u = (x / N * cols + (w1 - .5) * .05); v = (y / N * rows + (w2 - .5) * .22); r = np.floor(v).astype(int) % rows; u = u + (r % 2) * .5; c = np.floor(u).astype(int) % cols
    fu, fv = u - np.floor(u), v - np.floor(v); e = np.minimum(np.minimum(fu, 1 - fu) * 3.1, np.minimum(fv, 1 - fv)); m = np.clip((e - .07 - (tn(N, 24, 3) - .5) * .1) / .1, 0, 1); T = R.random((rows, cols)); n = tn(N, 16, 5); h = gaussian_filter(m, 1.2, mode='wrap') + (n - .5) * .35 * m
    col = hx('8e4a34') * (1 - T[r, c][..., None]) + hx('6a3328') * T[r, c][..., None]; col = col * (.62 + .7 * n)[..., None]; mo = hx('4a3a33') * (.7 + .5 * tn(N, 32, 4))[..., None]; col = mo * (1 - m[..., None]) + col * m[..., None]; save(col * relief(h, 1.1)[..., None], 'brick.webp')
def plank(N=512, k=6):
    y, x = np.mgrid[0:N, 0:N].astype(float); u = x / N * k; i = np.floor(u).astype(int) % k; f = u - np.floor(u); g = tn(N, 3, 6, 14.); w = tn(N, 4, 3); off = R.random(k); gr = np.sin((f * 3 + off[i] * 9 + (w - .5) * 2.2 + g * 1.2) * 9) * .5 + .5; T = R.random(k)[i]
    gap = np.clip(np.minimum(f, 1 - f) / .028, 0, 1); cut = np.abs((y / N + off[i]) % 1 - .5) < .004; h = gap * 1. + g * .35 - cut * .8; c = hx('9a6844') * (.72 + .5 * T)[..., None] * (.55 + .45 * g + .22 * gr)[..., None]; c *= (.25 + .75 * gap)[..., None]; c[cut] *= .35; nail = np.hypot((f - .5) * N / k, ((y / N + off[i] + .52) % 1 - .5) * N) < 2.4; c[nail] = .06; save(c * relief(h, .7)[..., None], 'plank.webp')
def plaster(N=512):
    a, b = tn(N, 3, 7), tn(N, 22, 4); h = a * .8 + b * .25; cr = np.abs(tn(N, 4, 5) - .5) < .006; c = np.full((N, N, 3), .86) * (.6 + .45 * a + .15 * b)[..., None]; c[cr] *= .6; save(c * relief(h, 1.4)[..., None], 'plaster.webp', 60)
def grunge(N=256): a, b = tn(N, 4, 6), tn(N, 30, 3); save(np.repeat((.72 + .3 * a - .12 * (b > .72))[..., None], 3, 2), 'paint.webp', 60)
FT = '/tmp/oswald.ttf'
def font(s): return ImageFont.truetype(FT, s)
def posters():  # 4x2 sheet of our own prints
    W, H = 1024, 768; im = Image.new('RGB', (W, H), '#201612'); d = ImageDraw.Draw(im); cw, ch = 256, 384
    def cell(i, bg): x, y = (i % 4) * cw, (i // 4) * ch; d.rectangle([x, y, x + cw - 1, y + ch - 1], fill=bg); return x, y
    def T(x, y, t, s, f): d.text((x, y), t, font=font(s), fill=f, anchor='mm')
    x, y = cell(0, '#d8c29a'); T(x + 128, y + 48, 'WANTED', 62, '#3a2015'); d.rectangle([x + 38, y + 92, x + 218, y + 280], outline='#3a2015', width=5); d.ellipse([x + 88, y + 130, x + 168, y + 220], fill='#6a4630'); d.polygon([(x + 95, y + 145), (x + 80, y + 92 + 8), (x + 122, y + 132)], fill='#6a4630'); d.polygon([(x + 161, y + 145), (x + 176, y + 100), (x + 134, y + 132)], fill='#6a4630'); d.rectangle([x + 84, y + 158, x + 172, y + 176], fill='#1c120d'); T(x + 128, y + 312, 'FOR BLUFFING', 32, '#3a2015'); T(x + 128, y + 350, '500 COINS', 28, '#8a2a1c')
    x, y = cell(1, '#7a1f1b'); d.ellipse([x + 48, y + 70, x + 208, y + 230], fill='#e6b94f'); d.polygon([(x, y + 260), (x + 90, y + 190), (x + 160, y + 235), (x + 256, y + 170), (x + 256, y + 384), (x, y + 384)], fill='#2b1512'); T(x + 128, y + 292, 'DUNE NIGHTS', 40, '#e6b94f'); T(x + 128, y + 338, 'LIVE GUITAR', 28, '#d8c29a')
    x, y = cell(2, '#20333a'); 
    for i, (c, t) in enumerate((('#d8c29a', 'K'), ('#d8c29a', 'Q'), ('#d8c29a', 'A'))): q = Image.new('RGBA', (110, 160), (0, 0, 0, 0)); e = ImageDraw.Draw(q); e.rounded_rectangle([5, 5, 104, 154], 12, fill=c); e.text((55, 80), t, font=font(84), fill=('#a8231d', '#8c1f6c', '#1f1a18')[i], anchor='mm'); q = q.rotate(24 - i * 24, expand=True, resample=3); im.paste(q, (x + 14 + i * 50, y + 60 + abs(i - 1) * 18), q)
    T(x + 128, y + 290, 'NEVER TRUST', 40, '#e6b94f'); T(x + 128, y + 338, 'A SMILE', 40, '#e6b94f')
    x, y = cell(3, '#141010'); c = (x + 128, y + 150)
    for r, k in ((118, '#0c0a0a'), (104, '#b8a37c'), (100, '#231b18')): d.ellipse([c[0] - r, c[1] - r, c[0] + r, c[1] + r], fill=k)
    for i in range(20): a = i * 18 - 9; d.pieslice([c[0] - 100, c[1] - 100, c[0] + 100, c[1] + 100], a, a + 18, fill='#c9b48b' if i % 2 else '#1d1715')
    for r0, r1 in ((100, 92), (62, 54)):
        for i in range(20): a = i * 18 - 9; d.arc([c[0] - r0, c[1] - r0, c[0] + r0, c[1] + r0], a, a + 18, fill='#a5261f' if i % 2 else '#2f6a45', width=8)
    d.ellipse([c[0] - 14, c[1] - 14, c[0] + 14, c[1] + 14], fill='#2f6a45'); d.ellipse([c[0] - 6, c[1] - 6, c[0] + 6, c[1] + 6], fill='#a5261f')
    x, y = cell(4, '#c7b28c'); 
    for i in range(6): d.line([x + 30, y + 60 + i * 18, x + 226, y + 60 + i * 18], fill='#5a4534', width=3)
    for i in range(9): px, py = x + 44 + i * 21, y + 140 - (i * 37 % 80); d.ellipse([px, py, px + 15, py + 11], fill='#2a1a12'); d.line([px + 14, py + 5, px + 14, py - 34], fill='#2a1a12', width=3)
    T(x + 128, y + 230, 'SAD SONGS', 40, '#5a1f18'); T(x + 128, y + 275, 'HAPPY HOUR', 40, '#5a1f18')
    x, y = cell(5, '#3b2a1c'); d.rectangle([x + 16, y + 16, x + 240, y + 368], outline='#b08a3e', width=10); d.rectangle([x + 34, y + 34, x + 222, y + 350], fill='#4d5a4a'); d.ellipse([x + 78, y + 90, x + 178, y + 220], fill='#9a7349'); d.polygon([(x + 50, y + 350), (x + 80, y + 220), (x + 176, y + 220), (x + 206, y + 350)], fill='#2a1f2b'); d.polygon([(x + 82, y + 110), (x + 60, y + 54), (x + 112, y + 96)], fill='#9a7349'); d.polygon([(x + 174, y + 110), (x + 196, y + 54), (x + 144, y + 96)], fill='#9a7349'); d.ellipse([x + 104, y + 135, x + 118, y + 149], fill='#120c0a'); d.ellipse([x + 140, y + 135, x + 154, y + 149], fill='#120c0a')
    x, y = cell(6, '#5b1714'); d.rectangle([x, y, x + 255, y + 383], fill='#5b1714')
    for i in range(0, 384, 32): d.rectangle([x, y + i, x + 255, y + i + 6], fill='#c08a3a' if i % 64 else '#23403f')
    for i in range(6): d.polygon([(x + 128, y + 20 + i * 62), (x + 168, y + 48 + i * 62), (x + 128, y + 76 + i * 62), (x + 88, y + 48 + i * 62)], fill='#d8b878'); d.polygon([(x + 128, y + 32 + i * 62), (x + 150, y + 48 + i * 62), (x + 128, y + 64 + i * 62), (x + 106, y + 48 + i * 62)], fill='#5b1714')
    x, y = cell(7, '#17110f'); d.rectangle([x, y, x + 255, y + 383], fill='#17110f')
    for i in range(14): d.rectangle([x + i * 18 + 3, y + 10, x + i * 18 + 17, y + 180], fill='#d9ccb0')
    for i in range(13):
        if i % 7 not in (2, 6): d.rectangle([x + i * 18 + 13, y + 10, x + i * 18 + 23, y + 115], fill='#120d0b')
    a = np.asarray(im).astype(float) / 255; n = np.array(Image.fromarray((tn(1024, 5, 7) * 255).astype(np.uint8)))[:H] / 255; a = a * (.6 + .5 * n)[..., None]; save(a, 'posters.webp', 74)
def table(N=2048):  # round reddish wooden top: boards, a raised rim, rings from glasses, an old wine stain
    y, x = (np.mgrid[0:N, 0:N] + .5) / N * 2 - 1; r = np.hypot(x, y); k = 4.5; w = tn(N, 5, 5) - .5; bx = x * k + w * .03; i = np.floor(bx).astype(int) + 9; f = bx - np.floor(bx); g = tn(N, 4, 6, 1); lg = map_coordinates(tn(512, 5, 6, 14.), [(y * .5 + .5) * 511, (x * .5 + .5) * 511], order=1); T = R.random(24)[i]; c = hx('a85638') * (.80 + .28 * T)[..., None] * (.62 + .42 * lg + .2 * g)[..., None]; gap = np.clip(np.minimum(f, 1 - f) / .012, 0, 1); inn = r < .845
    c = np.where(inn[..., None], c * (.3 + .7 * gap)[..., None], c); a = np.arctan2(y, x); seg = (a / (np.pi / 4)); fs = np.abs(seg - np.round(seg)) * r; rim = hx('6c4530') * (.6 + .45 * map_coordinates(tn(512, 6, 6, 1), [(r * 3 % 1) * 511, (a / np.pi * .5 + .5) * 511], order=1, mode='wrap') + .15 * g)[..., None]; rim *= (.35 + .65 * np.clip(fs / .012, 0, 1))[..., None]; c = np.where(inn[..., None], c, rim); ed = np.clip(np.abs(r - .845) / .014, 0, 1); c *= (.35 + .65 * ed)[..., None]; hl = np.exp(-((r - .868) / .008) ** 2) * .10; c += hl[..., None] * hx('e07040')
    wear = np.clip((tn(N, 6, 6) - .62) * 4, 0, 1) * inn; c = c * (1 - .28 * wear[..., None]) + hx('d08a58') * .28 * wear[..., None]
    for (px, py, q) in ((-.42, .3, .06), (.2, -.5, .055), (.5, -.22, .06), (-.3, -.42, .05), (-.36, .36, .058)): d = np.abs(np.hypot(x - px, y - py) - q); c *= (1 - .35 * np.exp(-(d / .006) ** 2) * (tn(N, 8, 3) > .35))[..., None]
    sp = np.clip((.17 - np.hypot((x - .62) * .8, (y - .02) * 1.1) + (tn(N, 9, 5) - .5) * .22) / .07, 0, 1); c = c * (1 - .42 * sp[..., None]) + hx('5a2016') * .3 * sp[..., None]; 
    sc = np.zeros((N, N))  # knife marks and scratches, then deeper grain: a flat tone looks like plastic under one strong lamp
    im = Image.new('L', (N, N)); d = ImageDraw.Draw(im)
    for _ in range(170): px, py = R.random(2) * N; a, l = R.random() * 6.28, 20 + R.random() ** 3 * 420; d.line([px, py, px + np.cos(a) * l, py + np.sin(a) * l], fill=int(70 + R.random() * 150), width=1 + int(R.random() < .25))
    sc = gaussian_filter(np.asarray(im) / 255., .8); c = c * (1 - .55 * sc[..., None]); dirt = np.clip((tn(N, 5, 7) - .38) * 1.7, 0, 1); c = c * (.52 + .55 * dirt)[..., None]; c = np.clip(c, 0, 1) ** 1.18 * 1.22
    save(np.clip(c, 0, 1), 'table.webp', 80)
if __name__ == '__main__':
    import subprocess, os
    brick(); plank(); plaster(); grunge(); posters(); table()
    os.system('ls -la ' + O + '*.webp')
