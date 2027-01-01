# The ice on the window: feathers of frost, drawn branch by branch. R: feathers, G: soft haze, B: slow slope for bending light. Repeats at its edges.
import math, random, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
N = 2048; random.seed(7); im = Image.new('L', (N, N), 0); d = ImageDraw.Draw(im, 'L'); acc = np.zeros((N, N), np.float32)
def seg(x0, y0, x1, y1, w, v):
    for ox in (-N, 0, N):
        for oy in (-N, 0, N):
            a = (x0 + ox, y0 + oy, x1 + ox, y1 + oy)
            if max(a[0], a[2]) < -9 or min(a[0], a[2]) > N + 9 or max(a[1], a[3]) < -9 or min(a[1], a[3]) > N + 9: continue
            d.line(a, fill=int(v), width=max(1, round(w)))
def feather(x, y, a, L, w, v, curl, dep):
    n = int(L / 9); s = random.choice((1, -1))
    for i in range(n):
        t = i / n; a += curl * (1 + t) + random.gauss(0, .012); x1, y1 = x + math.cos(a) * 9, y + math.sin(a) * 9; seg(x, y, x1, y1, w * (1 - t * .75), v * (1 - t * .35)); x, y = x1, y1
        if dep and i > 1:
            k = math.sin(min(1, t * 1.12 + .08) * math.pi) ** .7
            for sd in (1, -1):
                if random.random() < .82: feather(x, y, a + sd * (.82 + random.gauss(0, .05)), L * (.30 if dep == 2 else .26) * k * random.uniform(.6, 1.1), w * .62, v * random.uniform(.55, .9), curl * .5 * sd, dep - 1)
pts = []
for k in range(4000):
    if len(pts) >= 34: break
    p = (random.random() * N, random.random() * N)
    if all(math.hypot((p[0] - q[0] + N / 2) % N - N / 2, (p[1] - q[1] + N / 2) % N - N / 2) > 250 for q in pts): pts.append(p)
for i, (x, y) in enumerate(pts):
    b = random.random() * 6.28
    for j in range(random.choice((2, 3, 3, 4))): feather(x, y, b + j * random.uniform(1.0, 2.2), random.uniform(260, 560), random.uniform(5, 8), random.uniform(150, 235), random.gauss(0, .012), 2)
    im2 = np.asarray(im, np.float32); 
a = np.asarray(im, np.float32) / 255; wr = lambda q, s: gaussian_filter(q, s, mode='wrap'); rng = np.random.default_rng(3); g = wr(rng.random((N, N)).astype(np.float32), 1.6); g = (g - g.mean()) / g.std(); big = wr(rng.random((N, N)).astype(np.float32), 90); big = (big - big.min()) / (big.max() - big.min())
f = np.clip(a * .85 + wr(a, 3) * .55 + wr(a, 14) * .45 + .035 * g, 0, 1); haze = np.clip(wr(a, 26) * 2.1 * (.6 + .7 * big), 0, 1); sl = wr(a, 5); sl = np.clip(.5 + (np.roll(sl, -3, 1) - np.roll(sl, 3, 1)) * 2.4, 0, 1)
o = np.stack([f, haze, sl], -1); o = Image.fromarray((o * 255).astype(np.uint8)).resize((1024, 1024), Image.LANCZOS); o.save(sys.argv[1], quality=82, method=6); Image.fromarray((f * 255).astype(np.uint8)).resize((700, 700)).save('/tmp/claude-0/s/537084120402/scratchpad/zam/ref/ice.jpg')
