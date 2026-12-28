"""يقص الأصوات من تسجيلات freesound (كلها CC0) ويركّب لحن العود من نقرات عود حقيقية. python snd.py raw out"""
import sys, json, subprocess, numpy as np
R, O = sys.argv[1:3]; SR = 44100; C = {}
def raw(i):
    if i not in C: C[i] = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f'{R}/{i}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, 'f4').copy()
    return C[i]
def hp(a, f):  # يشيل الدمدمة
    s = np.fft.rfft(a); q = np.fft.rfftfreq(len(a), 1 / SR); return np.fft.irfft(s * (1 / (1 + (f / np.maximum(q, 1)) ** 4)), len(a))
def cut(i, t, d, pk=.8, snap=True, f=60, fo=.06):
    a = raw(i)[max(0, int((t - .05) * SR)):int((t + d + .1) * SR)]
    a = hp(a, f)
    if snap: k = np.argmax(np.abs(a) > np.abs(a).max() * .12); a = a[max(0, k - 130):]
    a = a[:int(d * SR)].copy(); n = min(len(a) // 3, int(fo * SR)); a[-n:] *= np.linspace(1, 0, n) ** 1.5; a[:60] *= np.linspace(0, 1, 60); return a / max(1e-6, np.abs(a).max()) * pk
def loud(i, n, d, pk, gap=.3, f=60, t0=0, t1=1e9):  # أوضح n ضربات في التسجيل
    a = raw(i); e = np.sqrt(np.convolve(hp(a, f) ** 2, np.ones(400) / 400, 'same')); e[:int(t0 * SR)] = 0; e[int(min(t1, len(a) / SR - .2) * SR):] = 0; o = []
    while len(o) < n: k = int(e.argmax()); o.append(k); e[max(0, k - int(gap * SR)):k + int(gap * SR)] = 0
    return [cut(i, max(.05, k / SR - .04), d, pk, f=f) for k in sorted(o)]
def mix(*L):
    n = max(int(t * SR) + len(a) for t, a, _ in L); o = np.zeros(n); 
    for t, a, g in L: o[int(t * SR):int(t * SR) + len(a)] += a * g
    return o / max(1, np.abs(o).max() / .85)
S = {
 'tap': [cut('500926', 0, .09, .5), cut('878238', 0, .15, .5)], 'tick': [cut('668355', 0, .06, .5)],
 'step': loud('338106', 7, .16, .5, .45, 90), 'soft': loud('767052', 5, .16, .5, .3, 90, 20, 25),
 'stick': loud('862895', 3, .22, .8, 1.5, 50, 5, 20), 'land': loud('862895', 2, .22, .7, 1.5, 40, 25, 50),
 'throw': [cut('463763', t, .4, .6, False, 200) for t in (.28, 1.16, 2.85)], 'cuff': [cut('562848', 3.17, .5, .9, f=200), cut('562848', 4.25, .5, .9, f=200)], 'clink': [cut('871034', .03, .55, .7, f=200), cut('413296', 0, .7, .6, f=200)],
 'sip': [cut('841488', 0, .35, .7)], 'brush': loud('415518', 4, .28, .5, .5, 300),
 'police': [cut('568995', 3.68, .95, .75, f=700), cut('568995', 6.75, .65, .75, f=700)], 'whistle': [cut('797586', t, d, .75, f=500) for t, d in ((1.68, .92), (4.55, .62), (13.0, .62), (15.22, .55))],
}
hits = loud('538253', 12, .4, .8, .1, 40, 24, 31); drum = lambda t, d, pk=.8: cut('538253', t, d, pk, f=40)
S['start'] = [drum(.1, 2.1, .7)]
S['win'] = [mix((0, drum(26.7, 1.6), .8), (.35, cut('858309', .1, 3.2, .7, False, 120, 1.2), .7))]
N = {44: 5.9, 46: 11.07, 48: 15.18, 50: 19.16, 52: 24.17, 53: 28.23, 54: 32.3, 55: 36.19, 57: 40.17, 58: 44.27, 59: 49.49, 62: 57.92, 63: 62.75, 64: 66.74}
def oud(m, d=2.6):
    b = min(N, key=lambda k: (abs(k - m), k)); a = raw('160461')[int((N[b] - .02) * SR):int((N[b] + 2.75) * SR)]; r = 2 ** ((m - b) / 12); a = np.interp(np.arange(0, len(a) - 1, r), np.arange(len(a)), a); a = a[np.argmax(np.abs(a) > .05) - 40:][:int(d * SR)].copy(); a[-6000:] *= np.linspace(1, 0, 6000); a[:40] *= np.linspace(0, 1, 40); return a / np.abs(a).max()
S['lose'] = [mix((0, oud(58, 1), .7), (.28, oud(57, 1), .6), (.56, oud(55, 1), .6), (.9, oud(50, 2), .8))]
S['round'] = [mix((0, oud(50, 1.4), .7), (.18, oud(57, 1.4), .6), (.36, oud(62, 2), .7))]
# لحن هادي على حجاز ري: نقرات قليلة ومتباعدة، بدون صدى
B = 60 / 66; seq = [(0, 50), (0, 62), (1.5, 63), (2, 62), (3, 58), (4, 57), (6, 55), (6.5, 57), (7, 58), (8, 45), (8, 57), (10, 55), (10.5, 54), (11, 55), (12, 50), (12, 57), (14, 62),
 (16, 46), (16, 62), (17.5, 60), (18, 58), (19, 57), (20, 55), (22, 57), (22.5, 58), (23, 60), (24, 50), (24, 62), (26, 63), (26.5, 62), (27, 60), (28, 45), (28, 57), (30, 58),
 (32, 43), (32, 58), (33.5, 57), (34, 55), (35, 54), (36, 50), (36, 57), (38, 54), (38.5, 55), (39, 57), (40, 46), (40, 58), (41.5, 60), (42, 62), (43, 58), (44, 45), (44, 57), (45.5, 55), (46, 54), (47, 51),
 (48, 50), (50, 57), (52, 54), (54, 50)]
L = int(56 * B * SR); T = np.zeros(L + 4 * SR); rnd = np.random.default_rng(4)
for t, m in seq: a = oud(m); g = (.42 if m < 52 else .5) * rnd.uniform(.75, 1); k = int((t * B + rnd.uniform(0, .02)) * SR); T[k:k + len(a)] += a * g
T[:4 * SR] += T[L:]; T = T[:L]; T = T / np.abs(T).max() * .7
def enc(a, f, br): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', br, f], input=a.astype('f4').tobytes(), check=True)
enc(T, f'{O}/oud.mp3', '64k'); out, M, p = [np.zeros(int(.1 * SR))], {}, .1
for k, v in S.items():
    for a in v: M.setdefault(k, []).append([round(p, 3), round(len(a) / SR, 3)]); g = np.zeros(int(.12 * SR)); out += [a, g]; p += (len(a) + len(g)) / SR
A = np.concatenate(out); enc(A, f'{O}/fx.mp3', '80k'); open(f'{O}/../src/fx.json', 'w').write(json.dumps(M)); print(round(p, 1), 's', {k: len(v) for k, v in M.items()}, 'loop', L / SR); A.astype('f4').tofile('/tmp/fx.f32')
