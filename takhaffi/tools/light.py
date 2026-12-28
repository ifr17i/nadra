"""خريطة الضوء الخام -> webp: يشيل الحبيبات بـ OIDN، يرفع الظلال، ويمد أطراف كل قطعة عشان ما يطلع خط عند الأركان.
OIDN=مسار/oidnDenoise python light.py dir out ids…"""
import sys, os, json, subprocess, numpy as np
from PIL import Image
D, O = sys.argv[1:3]
def pfm(f, a): open(f, 'wb').write(b'PF\n%d %d\n-1.0\n' % (a.shape[1], a.shape[0]) + a.astype('<f4').tobytes())
def rd(f): b = open(f, 'rb'); b.readline(); w, h = map(int, b.readline().split()); b.readline(); return np.frombuffer(b.read(), '<f4').reshape(h, w, 3).copy()
for i in sys.argv[3:]:
    J = json.load(open(f'{D}/{i}.json')); L = np.load(f'{D}/{i}.npy').astype('f4'); n = L.shape[0]; pfm(f'{D}/{i}.pfm', L); subprocess.run([os.environ['OIDN'], '-f', 'RTLightmap', '--hdr', f'{D}/{i}.pfm', '-o', f'{D}/{i}.o.pfm'], check=True, stdout=subprocess.DEVNULL); L = np.clip(rd(f'{D}/{i}.o.pfm'), 0, None)
    lum = L.max(2); in_ = np.zeros((n, n), bool); C = [[round(v * n) for v in c] for c in J['charts']]
    for x0, y0, x1, y1 in C: in_[y0:y1, x0:x1] = True
    med = float(np.median(lum[in_])); k = .72; G = np.maximum(lum, 1e-4)[..., None]; L = L / G * (G / med) ** k * .56; L = L * np.array([1.0, 1.0, 1.0]); lum = L.max(2); top = float(np.percentile(lum[in_], 99.7)); top = min(top, 4.2)
    for x0, y0, x1, y1 in C:                                  # قطع رفيعة (براويز): الركن المدفون بقطعة ثانية ياخذ ضوء اللي جنبه
        c = L[y0:y1, x0:x1]; g = c.max(2)
        if not c.size or min(g.shape) > 14: continue
        ax = 0 if g.shape[0] > g.shape[1] else 1; line = g.max(1 - ax); ok = line > .3 * np.median(line)
        if ok.all() or not ok.any(): continue
        t = np.arange(len(line)); m = np.median(c, axis=1 - ax); src = t[ok][np.abs(t[:, None] - t[ok][None]).argmin(1)]
        for k in t[~ok]:
            if ax: c[:, k] = m[src[k]]
            else: c[k] = m[src[k]]
    for x0, y0, x1, y1 in C:                                  # أطراف القطعة تنمد 3 بكسل
        for q in range(1, 4):
            if x0 - q >= 0: L[y0:y1, x0 - q] = L[y0:y1, x0]
            if x1 - 1 + q < n: L[y0:y1, x1 - 1 + q] = L[y0:y1, x1 - 1]
        a, b = max(0, x0 - 3), min(n, x1 + 3)
        for q in range(1, 4):
            if y0 - q >= 0: L[y0 - q, a:b] = L[y0, a:b]
            if y1 - 1 + q < n: L[y1 - 1 + q, a:b] = L[y1 - 1, a:b]
    im = np.clip(L / top, 0, 1); im = np.where(im <= .0031308, im * 12.92, 1.055 * im ** (1 / 2.4) - .055); Image.fromarray((im * 255 + .5).astype('uint8')).save(f'{O}/{i}.webp', quality=90, method=6); f = f'{O}/top.json'; T = json.load(open(f)) if os.path.exists(f) else {}; T[i] = round(top, 3); json.dump(T, open(f, 'w')); print(i, 'top', T[i], 'med', round(med, 3), os.path.getsize(f'{O}/{i}.webp') // 1024, 'KB')
