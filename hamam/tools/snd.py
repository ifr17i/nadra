"""يقص الأصوات من تسجيلات freesound (كلها CC0). python3 tools/snd.py raw snd src"""
import sys, json, subprocess, numpy as np
R, O, J = sys.argv[1:4]; SR = 44100; C = {}
def raw(i):
    if i not in C: C[i] = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f'{R}/{i}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, 'f4').copy()
    return C[i]
def hp(a, f): s = np.fft.rfft(a); q = np.fft.rfftfreq(len(a), 1 / SR); return np.fft.irfft(s * (1 / (1 + (f / np.maximum(q, 1)) ** 4)), len(a))
def cut(i, t, d, pk=.85, f=40, fo=.12, snap=True):
    a = hp(raw(i)[max(0, int((t - .05) * SR)):int((t + d + .15) * SR)], f)
    if snap: k = np.argmax(np.abs(a) > np.abs(a).max() * .12); a = a[max(0, k - 110):]
    a = a[:int(d * SR)].copy(); n = min(len(a) // 2, int(fo * SR)); a[-n:] *= np.linspace(1, 0, n) ** 1.6; a[:50] *= np.linspace(0, 1, 50); return a / max(1e-6, np.abs(a).max()) * pk
def loud(i, n, d, pk, gap=.15, f=60):
    a = raw(i); e = np.sqrt(np.convolve(hp(a, f) ** 2, np.ones(400) / 400, 'same')); o = []; e[-int(d * SR):] = 0
    while len(o) < n: k = int(e.argmax()); o.append(k); e[max(0, k - int(gap * SR)):k + int(gap * SR)] = 0
    return [cut(i, max(.05, k / SR - .03), d, pk, f, .03) for k in sorted(o)]
S = {'flap': [cut('528250', .1, 1.0, .7, 120, .35, False), cut('528250', 1.45, .9, .7, 120, .3, False), cut('689998', 1.0, 1.0, .7, 120, .35, False)], 'burst': [cut('207387', .25, .9, .8, 90, .5), cut('153277', .3, .75, .7, 90, .3, False)],
 'coo': [cut('649390', 0, .95, .7, 90, .25), cut('649390', 1.95, .95, .7, 90, .25), cut('175217', 0, 1.9, .6, 90, .5)],
 'rev': [cut('683186', .05, .8, .95)], 'smg': [cut('865994', 0, .30, .8, 50, .2)], 'shot': [cut('564480', .02, 1.05, .95, 40, .5)], 'snip': [cut('632821', 0, 1.7, .95, 40, .9)], 'boom': [cut('609587', 0, 2.9, 1, 25, 1.6)],
 'load1': [cut('722902', .1, .5, .6, 120), cut('722902', 1.05, .5, .6, 120)], 'load2': [cut('171614', .15, .5, .6, 120)], 'bolt': [cut('802673', .1, .95, .6, 120, .2)], 'dry': [cut('881271', 0, .18, .5, 120, .08)], 'pin': [cut('876008', 3.75, .5, .6, 200)],
 'seed': [cut('556974', .25, .9, .6, 150, .4)], 'peck': loud('406662', 4, .055, .6, .12, 300), 'thud': [cut('673424', 1.15, .5, .8, 40, .3)], 'puff': [cut('344669', .1, .4, .8, 60, .2), cut('728541', .15, .35, .8, 60, .15)], 'crate': [cut('66780', 0, .55, .7, 80, .25)], 'ric': [cut('392975', 0, .5, .5, 200, .3), cut('30932', 0, .45, .5, 200, .3)], 'ding': [cut('879801', 0, 1.7, .5, 100, .6)]}
buf = [np.zeros(int(.1 * SR))]; at = .1; M = {}
for k, L in S.items():
    M[k] = []
    for a in L: M[k].append([round(at, 3), round(len(a) / SR, 3)]); buf += [a, np.zeros(int(.12 * SR))]; at += (len(a) + int(.12 * SR)) / SR
def mp3(a, f, br): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', br, f], input=np.clip(a, -1, 1).astype('f4').tobytes(), check=True)
mp3(np.concatenate(buf), f'{O}/fx.mp3', '112k'); json.dump(M, open(f'{J}/fx.json', 'w'), separators=(',', ':'))
# هوا السطح: أهدى 26 ثانية بالتسجيل، والوصلة تتداخل ثانيتين
a = hp(raw('686069'), 70); w = int(28 * SR); h = SR; e = np.array([np.abs(a[i:i + h]).max() for i in range(0, len(a) - h, h)]); k = min(range(1, len(e) - 28), key=lambda i: e[i:i + 28].max()); q = a[k * h:k * h + w].copy(); n = 2 * SR; r = np.linspace(0, 1, n); q[:n] = q[:n] * np.sqrt(r) + q[-n:] * np.sqrt(1 - r); q = q[:-n]; mp3(q / np.abs(q).max() * .7, f'{O}/air.mp3', '80k'); print('air from', k, 's; fx', round(at, 1), 's')
