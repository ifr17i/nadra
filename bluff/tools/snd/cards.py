# Cuts the recorded card sounds (Kenney, Casino Audio, CC0) into one track, assets/cards.mp3, and prints the table for src/sound.mjs.
# python3 cards.py <folder with the mp3 files> ; each entry is [start, length, where the card hits], in seconds.
import subprocess, sys, numpy as np, os
SR = 44100; D = sys.argv[1]
# kind: (file, seconds kept before the hit, seconds kept after it, level), or a part of the file: (file, (from, to), None, level)
K = {'draw': [('slide-6', .07, .10, 1), ('slide-7', .11, .10, .9), ('slide-4', .06, .12, .9), ('shove-1', .03, .16, .8)],
     'land': [('slide-2', .05, .16, 1), ('slide-3', .04, .16, 1), ('slide-5', .05, .18, 1), ('place-1', .04, .16, 1), ('slide-1', .03, .16, 1)],
     'flip': [('place-4', .07, .14, 1), ('place-3', .02, .16, 1), ('slide-8', .06, .16, 1), ('place-2', .05, .14, .85)],
     'fan': [('fan-1', .30, .16, .9), ('fan-2', .32, .16, .9)],
     'lay': [('shove-3', .04, .30, .9), ('shove-2', .03, .30, .9), ('shove-4', .05, .30, .9)],
     'shuffle': [('shuffle', (0, .72), None, .9), ('shuffle', (1.22, 2.06), None, .9)]}
def load(n): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{D}/card-{n}.mp3', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
def rms(a, w): c = np.cumsum(np.r_[0, a * a]); return np.sqrt((c[w:] - c[:-w]) / w)
out = [np.zeros(int(.1 * SR))]; at = .1; T = {}
for k, L in K.items():
    for f, pre, post, lev in L:
        a = load(f); a = a[int(pre[0] * SR):int(pre[1] * SR)] if post is None else a; w = int(.02 * SR); e = rms(a, w); hit = int(e.argmax())
        if post is None: on = np.flatnonzero(e > .04 * e.max()); s, z = max(0, on[0] - 400), min(len(a), on[-1] + w + 2000)
        else: s, z = max(0, hit - int(pre * SR)), min(len(a), hit + int(post * SR))
        a = a[s:z]; h = (hit - s) / SR; a = a * lev * .22 / rms(a, int(.04 * SR)).max(); pk = np.abs(a).max()
        if pk > .8: a = np.tanh(a / .8) * .8
        n = int(.004 * SR); a[:n] *= np.linspace(0, 1, n); n = min(len(a) // 2, int(.05 * SR)); a[-n:] *= np.linspace(1, 0, n) ** 2
        T.setdefault(k, []).append([round(at, 3), round(len(a) / SR, 3), round(h, 3)]); g = np.zeros(int(.08 * SR)); out += [a, g]; at += (len(a) + len(g)) / SR
x = np.concatenate(out).astype(np.float32); dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/cards.mp3')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '80k', '-map_metadata', '-1', dst], input=x.tobytes(), check=True)
print(round(at, 2), 's', os.path.getsize(dst), 'bytes'); print('{ ' + ', '.join(f'{k}: {v}' for k, v in T.items()).replace('0.', '.') + ' }')
