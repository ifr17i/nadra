// Hand motion measured frame by frame from the owner's reference video (1:44.3 to 1:45.9), not made up.
// Screen place, size and turn of the hand were read off every key frame, then put in metres in front of the camera.
// How far the fingers fold, and how they open at the release, come from a video of the owner's own hand (hand-track.py).
// hand: t | wrist x right, y up, z towards me | wrist to knuckles | out of the palm | bend: index, middle, little, thumb
const S = (n, sx, sy, d, f, p, c) => [(n - 2) / 30, (sx - .5) * 2.053 * d, (.5 - sy) * 1.155 * d, -d, ...f, ...p, ...c];
export const THROW = {
  close: .35, turned: .60, open: .955, down: 1.43, lay: .28, drop: 1.50,
  hand: [
    S(2, .775, .99, 0.4, [-.45, .55, -.70], [-.35, -.75, -.55], [.55, .60, .70, .35]),
    S(5, .75, .92, 0.41, [-.46, .60, -.65], [-.50, -.55, -.67], [.52, .56, .62, .15]),
    S(8, .72, .84, 0.42, [-.48, .62, -.62], [-.55, -.42, -.72], [.45, .50, .56, .10]),
    S(11, .68, .76, 0.435, [-.56, .55, -.62], [-.42, -.48, -.77], [.48, .52, .58, .22]),
    S(14, .64, .62, 0.465, [-.68, .38, -.63], [-.28, -.62, -.73], [.72, .78, .86, .62]),
    S(18, .60, .43, 0.5, [-.85, .15, -.50], [-.08, -.90, -.42], [.85, .95, 1.05, .72]),
    S(20, .625, .425, 0.505, [-.77, .33, -.55], [-.30, -.84, -.36], [.88, 1.05, 1.15, .70]),
    S(21, .665, .475, 0.5, [-.70, .45, -.55], [-.62, -.62, .25], [.88, 1.15, 1.25, .66]),
    S(22.5, .73, .61, 0.475, [-.80, .35, -.45], [-.46, -.44, .72], [.88, 1.25, 1.35, .62]),
    S(24, .775, .73, 0.455, [-.90, .18, -.36], [-.32, -.28, .88], [.86, 1.32, 1.40, .60]),
    S(27, .785, .81, 0.45, [-.97, .10, -.16], [-.12, -.04, .99], [.84, 1.36, 1.42, .58]),
    S(29, .755, .775, 0.465, [-.86, .20, -.45], [-.42, -.04, .88], [.80, 1.36, 1.42, .50]),
    S(30.5, .71, .70, 0.495, [-.66, .28, -.70], [-.68, .10, .72], [.64, 1.22, 1.32, .30]),
    S(32, .668, .62, 0.53, [-.44, .26, -.86], [-.86, .14, .48], [.52, .95, 1.05, .10]),
    S(34, .645, .575, 0.575, [-.34, .22, -.92], [-.90, .18, .38], [.36, .44, .52, -.04]),
    S(39, .64, .555, 0.585, [-.32, .20, -.93], [-.92, .16, .36], [.30, .34, .42, -.06]),
    S(44, .645, .575, 0.57, [-.28, .24, -.93], [-.94, .06, .30], [.36, .42, .50, .04]),
    S(50, .72, .80, 0.46, [-.25, .28, -.93], [-.55, -.80, -.10], [.50, .60, .70, .25]),
  ],
  // roll of the packet about its long side: its face shows over the index finger at the wind-up
  tilt: [[.6, 0], [.7, .1], [.77, .45], [.85, .58], [.9, .5], [.955, .15]],
  // the head tips down after the reaching arm, comes back for the wind-up and dips again with the throw
  head: [[0, 0], [.2, -.012], [.3, -.05], [.43, -.10], [.55, -.112], [.66, -.108], [.74, -.045], [.80, 0], [.90, 0], [1.05, -.035], [1.2, -.04], [1.4, -.03], [1.6, 0]],
};
// smooth curve through the keys, right also when they are not evenly spaced
export function clip(K, t) {
  const n = K.length; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[n - 1][0]) return K[n - 1].slice(1); let i = 0; while (K[i + 1][0] < t) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], u = (t - a[0]) / h, p = K[i - 1], q = K[i + 2], w = u * u;
  const tan = (l, m, r, j) => { if (!l || !r) return 0; const d0 = (m[j] - l[j]) / (m[0] - l[0]), d1 = (r[j] - m[j]) / (r[0] - m[0]); return d0 * d1 <= 0 ? 0 : (d0 * (r[0] - m[0]) + d1 * (m[0] - l[0])) / (r[0] - l[0]); };
  return a.slice(1).map((_, k) => { const j = k + 1, m0 = tan(p, a, b, j) * h, m1 = tan(a, b, q, j) * h; return a[j] * (1 + 2 * u) * (1 - u) ** 2 + m0 * u * (1 - u) ** 2 + b[j] * w * (3 - 2 * u) + m1 * w * (u - 1); });
}
