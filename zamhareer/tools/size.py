"""sizes of every model and the walls of every building, for the code that has no pictures: src/size.json"""
import struct, json, numpy as np
out = {}; meta = {}
for f in ('props', 'truck', 'people'):
    b = open(f'art/{f}.bin', 'rb').read(); n = struct.unpack('<I', b[:4])[0]; h = json.loads(b[4:4 + n]); meta.update(h.get('b', {}))
    for p in h['p']: a = np.frombuffer(b, '<i2', p['v'] * 4, 4 + n + p['o']).reshape(-1, 4)[:, :3] * p['s']; lo, hi = a.min(0), a.max(0); out[p['n']] = [round(float(x), 3) for x in (*((lo + hi) / 2), *((hi - lo) / 2))]
json.dump(dict(s=out, b=meta), open('src/size.json', 'w'), separators=(',', ':')); print(len(out), 'models')
