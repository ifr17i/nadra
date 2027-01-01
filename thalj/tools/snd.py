"""Cuts the sounds out of freesound recordings (all CC0). python3 tools/snd.py raw snd src"""
import sys, json, subprocess, numpy as np
R, O, J = sys.argv[1:4]; SR = 44100; C = {}
def raw(i):
    if i not in C: C[i] = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f'{R}/{i}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, 'f4').copy()
    return C[i]
def band(a, lo, hi=0): s = np.fft.rfft(a); q = np.fft.rfftfreq(len(a), 1 / SR); g = 1 / (1 + (lo / np.maximum(q, 1)) ** 4); g = g / (1 + (q / hi) ** 4) if hi else g; return np.fft.irfft(s * g, len(a))
def cut(i, t, d, pk=.85, f=45, fo=.1, snap=True, hi=0):
    a = band(raw(i)[max(0, int((t - .05) * SR)):int((t + d + .15) * SR)], f, hi)
    if snap: k = np.argmax(np.abs(a) > np.abs(a).max() * .12); a = a[max(0, k - 110):]
    a = a[:int(d * SR)].copy(); n = min(len(a) // 2, int(fo * SR)); a[-n:] *= np.linspace(1, 0, n) ** 1.6; a[:50] *= np.linspace(0, 1, 50); return a / max(1e-6, np.abs(a).max()) * pk
def loud(i, n, d, pk, gap=.3, f=60, fo=.08):
    a = raw(i); e = np.sqrt(np.convolve(band(a, f) ** 2, np.ones(2000) / 2000, 'same')); e[:int(.08 * SR)] = 0; e[-int(d * SR):] = 0; o = []
    while len(o) < n and e.max() > 0: k = int(e.argmax()); o.append(k); e[max(0, k - int(gap * SR)):k + int(gap * SR)] = 0
    return [cut(i, max(.05, k / SR - .09), d, pk, f, fo) for k in sorted(o)]
S = {'start': [cut('411881', 1.3, 2.9, .9, 40, 1.3, False)], 'off': [cut('682767', 1.3, 1.5, .8, 40, .5, False)], 'dead': [cut('141533', .55, 1.5, .8, 50, .4, False)], 'click': [cut('384412', .58, .22, .6, 200)], 'horn': [cut('371833', .04, 1.15, .8, 120, .25)],
 'cardoor': [cut('842580', .18, .45, .9), cut('556689', 3.25, .6, .9), cut('452549', 0, .38, .9)], 'dopen': [cut('244425', .36, .74, .6, 90, .15)], 'dshut': [cut('873140', .28, .8, .8)], 'hood': [cut('86233', .68, 1.3, .8, 60, .3)], 'hoodshut': [cut('86236', .95, 1.1, .9, 50, .5)],
 'lift': [cut('743234', 0, .5, .6)], 'pick': [cut('566189', .28, .5, .6, 90, .2)], 'put': [cut('723568', 0, .38, .7), cut('723568', .41, .5, .7)], 'thud': [cut('871630', 0, .75, .8, 50, .35)], 'bed': [cut('402384', .6, .42, .6)], 'bedbig': [cut('393659', .2, .75, .9, 45, .35)],
 'clank': [cut('402384', .6, .43, .8), cut('402384', 1.24, .55, .8)], 'ratchet': [cut('551497', 0, .36, .7), cut('551497', .47, .36, .7), cut('551497', .9, .36, .7), cut('566049', 2.6, .4, .7)], 'fix': [cut('530074', 1.0, .55, .7), cut('530074', 3.0, .55, .7)], 'hook': [cut('171246', .22, .48, .9)],
 'crash': [cut('545692', 0, .55, .9), cut('151624', 0, .46, .9)], 'crashbig': [cut('592388', 0, 2.1, 1, 40, .6)], 'glass': [cut('249548', .6, 1.0, .7, 200, .3), cut('422623', .75, .5, .7, 200)], 'fall': [cut('614064', .0, .7, .9), cut('673424', 1.02, .7, .8, 45, .3)], 'wood': [cut('194690', .28, .8, .8, 70, .25)], 'plop': [cut('389420', .4, .6, .6, 90, .2)],
 'eat': [cut('334210', 0, 2.5, .8, 120, .2, False)], 'drink': [cut('517173', .2, .95, .8, 90, .15, False)], 'cloth': [cut('566189', 0, .95, .8, 90, .25, False)], 'paper': [cut('353125', .2, .85, .7, 120, .2)], 'swing': [cut('630008', .15, .55, .5, 120, .25, False)], 'wipe': [cut('588631', .02, .2, .5, 200), cut('588631', .36, .24, .5, 200), cut('588631', .75, .22, .5, 200)], 'tap': [cut('743234', 0, .09, .5, 200, .05)],
 'stop': [cut('648855', .3, 2.4, .6, 70, 1.2, False)], 'arrive': [cut('699653', .1, 5.2, .7, 60, 2.2, False)],
 'fsnow': loud('613849', 9, .40, .8, .5), 'fhard': loud('459964', 7, .24, .7, .25), 'fwood': loud('543685', 7, .30, .8, .5), 'fmetal': loud('698697', 5, .26, .7, .8)}
def loop(i, t, d, x=.5, rms=.16, lo=40, hi=0, cap=5):
    a = band(raw(i)[int(t * SR):int((t + d + x) * SR)], lo, hi); n = int(x * SR); r = np.linspace(0, 1, n); q = a[:len(a) - n].copy(); q[:n] = q[:n] * np.sqrt(r) + a[-n:] * np.sqrt(1 - r); q *= rms / np.sqrt((q ** 2).mean()); m = rms * cap; return np.tanh(q / m) * m
L = {'idle': loop('577503', 4, 6), 'rev': loop('748027', 1, 6), 'crank': loop('411881', 1.32, .55, .08), 'snowroll': loop('198518', 30, 8, 1, .15, 50, 5200), 'road': loop('237374', 52, 8, 1, .15, 60), 'skid': loop('76804', 7.75, 1.3, .2, .16, 300), 'slide': loop('536760', .35, .8, .25, .16, 120), 'wind': loop('881374', 40, 14, 2, .13, 50), 'storm': loop('331527', 8, 18, 2, .15, 60), 'fire': loop('532191', 4, 10, 1, .09, 60, 0, 7), 'boil': loop('461213', 12, 5, .6, .12, 90), 'pour': loop('452651', 52, 6, .6, .14, 90), 'pump': loop('340890', 23, 5, .5, .14, 70), 'spray': loop('476839', 8.3, 2, .3, .13, 200), 'cartroll': loop('776198', 8, 6, .6, .14, 90)}
def mp3(a, f, br, sr=SR): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ar', str(sr), '-b:a', br, f], input=np.clip(a, -1, 1).astype('f4').tobytes(), check=True)
buf = [np.zeros(int(.1 * SR))]; at = .1; M = {}
for k, A in S.items():
    M[k] = []
    for a in A: M[k].append([round(at, 3), round(len(a) / SR, 3)]); buf += [a, np.zeros(int(.12 * SR))]; at += (len(a) + int(.12 * SR)) / SR
mp3(np.concatenate(buf), f'{O}/fx.mp3', '96k'); B = []; P = int(.15 * SR); lt = 0; Q = {}
for k, a in L.items(): w = np.concatenate([a[-P:] if len(a) > P else a, a, a[:P]]); Q[k] = [round(lt + .15, 4), round(lt + .15 + len(a) / SR, 4)]; B += [w]; lt += len(w) / SR
mp3(np.concatenate(B), f'{O}/loops.mp3', '80k', 32000); json.dump({'fx': M, 'lp': Q}, open(f'{J}/fx.json', 'w'), separators=(',', ':'))
for n, (i, t, d) in enumerate([('648855', 0, 46.5), ('699653', 0, 55), ('576109', 0, 86)], 1):
    a = band(raw(i)[int(t * SR):int((t + d) * SR)], 60); a = a / np.sqrt((a ** 2).mean()) * .12; a = np.tanh(a / .8) * .8; k = int(.8 * SR); a[:2000] *= np.linspace(0, 1, 2000); a[-k:] *= np.linspace(1, 0, k); mp3(np.concatenate([a, np.zeros(SR)]), f'{O}/r{n}.mp3', '56k', 32000)
print('fx', round(at, 1), 's  loops', round(lt, 1), 's', {k: len(v) for k, v in M.items() if k[0] == 'f'})
