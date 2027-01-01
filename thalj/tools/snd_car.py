"""The handbrake and the door handle, cut from freesound recordings (all CC0). python3 tools/snd_car.py raw snd src"""
import sys, json, subprocess, numpy as np
R, O, J = sys.argv[1:4]; SR = 44100
def cut(i, t, d, pk=.85, lo=90, fo=.08):
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'quiet', '-i', f'{R}/{i}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, 'f4').copy()
    s = np.fft.rfft(a); q = np.fft.rfftfreq(len(a), 1 / SR); a = np.fft.irfft(s / (1 + (lo / np.maximum(q, 1)) ** 4), len(a)); a = a[int(t * SR):int((t + d) * SR)].copy()
    n = int(fo * SR); a[-n:] *= np.linspace(1, 0, n) ** 1.6; a[:60] *= np.linspace(0, 1, 60); return a / np.abs(a).max() * pk
S = {'hbon': cut('200974', .24, .9), 'hboff': cut('818295', 3.17, .5), 'copen': cut('488056', .03, .5)}
B, M, t = [np.zeros(int(.05 * SR))], {}, .05
for k, a in S.items(): M[k] = [[round(t, 3), round(len(a) / SR, 3), 1]]; B += [a, np.zeros(int(.12 * SR))]; t += len(a) / SR + .12
p = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '80k', f'{O}/car.mp3'], stdin=subprocess.PIPE); p.communicate(np.concatenate(B).astype('f4').tobytes()); json.dump(M, open(f'{J}/car.json', 'w'), separators=(',', ':')); print(M)
