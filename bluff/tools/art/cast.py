# The four regulars: Saqr the falcon, Humps the camel, Giggles the hyena, Dune the fennec. python3 cast.py <name> [texture size]
from sdf import *
from fur import groom
from scipy.interpolate import PchipInterpolator
E = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], F)
SH, EL, WR = A(.185, 1.425, -.02), A(.378, 1.232, -.035), A(.565, 1.045, .0)
unit = lambda v: v / np.linalg.norm(v)
hd = unit(WR - EL); hs = unit(A(0, 0, 1) - hd * hd[2]); hn = np.cross(hd, hs)
H = lambda a, b, c: tuple(WR + a * hd + b * hs + c * hn)
# four fingers and a thumb with the proportions of a real hand: knuckle along and across, three bone lengths, thickness, spread at the tip
FB = [(.094, .0425, .041, .026, .022, .0134, .012), (.100, .0142, .045, .029, .023, .0140, .002), (.096, -.0142, .042, .027, .022, .0134, -.007), (.086, -.0410, .034, .021, .020, .0120, -.017)]
def fj(i):  # joints of a finger, a little bent as a hand at ease is
    a, z, l1, l2, l3, r, sp = FB[i]; t = l1 + l2 + l3; at = lambda d, c: (a + d, z + sp * d / t, c); return [at(0, 0), at(l1, .003), at(l1 + l2, .008), at(t, .016)]
TH = [(.026, .042, .007), (.062, .074, .016), (.089, .090, .022), (.114, .099, .027)]
def skeleton(eye, ear, jaw, neck=(0, 1.485, -.02), head=(0, 1.585, 0)):
    b = [('hips', None, (0, .95, 0)), ('spine', 'hips', (0, 1.10, -.01)), ('chest', 'spine', (0, 1.27, -.015)), ('neck', 'chest', neck), ('head', 'neck', head), ('jaw', 'head', jaw)]
    for s, m in (('L', 1), ('R', -1)):
        X = lambda p: (p[0] * m, p[1], p[2])
        b += [('eye' + s, 'head', X(eye)), ('lid' + s, 'head', X(eye)), ('ear' + s, 'head', X(ear)), ('arm' + s, 'chest', X(SH)), ('fore' + s, 'arm' + s, X(EL)), ('hand' + s, 'fore' + s, X(WR))]
        for i in range(4): j = fj(i); b += [(f'f{i}a{s}', 'hand' + s, X(H(*j[0]))), (f'f{i}b{s}', f'f{i}a{s}', X(H(*j[1]))), (f'f{i}c{s}', f'f{i}b{s}', X(H(*j[2])))]
        b += [('ta' + s, 'hand' + s, X(H(*TH[0]))), ('tb' + s, 'ta' + s, X(H(*TH[1]))), ('tc' + s, 'tb' + s, X(H(*TH[2])))]
        b += [('thigh' + s, 'hips', X((.095, .92, 0))), ('shin' + s, 'thigh' + s, X((.115, .52, .01))), ('foot' + s, 'shin' + s, X((.12, .10, -.02)))]
    return b
def hand(col, claw, tip=None, fat=1.):  # +c is the palm side
    global NAIL; NAIL = claw
    tip = col if tip is None else tip; g = min(max(fat, .95), 1.05); pad = col * .55 + tip * .45
    q = [box(H(.050, 0, -.001), (.052, .0505, .0180), .0172, 'handL', col, .02, R=np.stack([hd, hs, hn], 1)), cone(H(-.030, 0, 0), H(.014, 0, 0), .0350, .0335, 'handL', col, .03),
         cone(H(.012, .024, .010), H(.050, .044, .014), .022, .020, 'handL', col, .014), cone(H(.014, -.026, .010), H(.062, -.038, .012), .019, .016, 'handL', col, .014), cone(H(.078, .036, .011), H(.074, -.036, .010), .0125, .0115, 'handL', col, .012)]
    for i in range(4):  # knuckles, and the tendons that run up to them
        a, z = FB[i][:2]; q += [ell(H(a - .003, z, -.0085), (.0150, .0128, .0128), 'handL', col, .009), cone(H(.030, z * .45, -.0165), H(a - .010, z * .94, -.0160), .0034, .0052, 'handL', col, .010)]
    c = []
    for i in range(4):
        j = fj(i); r = FB[i][5] * g; o = lambda p, d: H(p[0], p[1], p[2] + d); m = lambda p, w, k, d: H(*(p[n] + (w[n] - p[n]) * k + (d if n == 2 else 0) for n in range(3)))
        q += [cone(H(j[0][0] - .016, j[0][1], -.001), m(j[0], j[1], .92, 0), r * 1.02, r * .96, f'f{i}aL', col, .005), ell(m(j[0], j[1], .45, .004), (r * 1.5, r * .92, r * .8), f'f{i}aL', col, .005),
              ell(o(j[1], -.0022), (r * 1.05, r * .99, r * .90), f'f{i}bL', col, .006), cone(m(j[1], j[2], .06, 0), m(j[1], j[2], .95, 0), r * .98, r * .91, f'f{i}bL', tip, .006), ell(m(j[1], j[2], .5, .003), (r * 1.05, r * .85, r * .75), f'f{i}bL', tip, .004),
              ell(o(j[2], -.0012), (r * .92, r * .92, r * .86), f'f{i}cL', tip, .006), cone(m(j[2], j[3], .08, 0), m(j[2], j[3], .66, .0005), r * .90, r * .82, f'f{i}cL', tip, .006), ell(m(j[2], j[3], .52, .0025), (r * .95, r * .80, r * .70), f'f{i}cL', tip, .004)]
        c += [cone(m(j[2], j[3], .66, -r * .42), m(j[2], j[3], 1.16, -r * .30), r * .56, r * .40, f'f{i}cL', claw, .003, flat=(tuple(hn), .72)), cone(m(j[2], j[3], 1.12, -r * .30), m(j[2], j[3], 1.58, r * .18), r * .40, r * .07, f'f{i}cL', claw, .004, flat=(tuple(hn), .80))]  # only the tip stands out; the nail itself is painted on (flesh)
    k = 1.30 * g; m = lambda n, w, d=0: H(*(TH[n][e] + (TH[n + 1][e] - TH[n][e]) * w + (d if e == 2 else 0) for e in range(3)))
    q += [cone(m(0, -.25), m(0, 1), .0185 * k, .0135 * k, 'taL', col, .014), ell(H(.052, .038, .002), (.025, .025, .012), 'handL', col, .014), ell(m(1, 0, -.001), (.0140 * k,) * 3, 'tbL', col, .005), cone(m(1, .05), m(1, .95), .0128 * k, .0118 * k, 'tbL', tip, .005),
          ell(m(2, 0, -.001), (.0124 * k,) * 3, 'tcL', tip, .004), cone(m(2, .05), m(2, .62), .0120 * k, .0104 * k, 'tcL', tip, .004), ell(m(2, .5, .003), .0108 * k, 'tcL', pad, .004)]
    td = A(*TH[3]) - A(*TH[2]); td = td[0] * hd + td[1] * hs + td[2] * hn; tn = np.cross(unit(td), unit(np.cross(hn * .10 + hs * -1., unit(td)))); tn = unit(tn); tn = tn if tn @ (hs - hn * .10) > 0 else -tn; P0, P1 = A(*m(2, .50)), A(*m(2, 1.12))
    c += [cone(tuple(P0 + tn * .0072), tuple(P1 + tn * .0052), .0082, .0058, 'tcL', claw, .003, flat=(tuple(tn), .70)), cone(tuple(P1 + tn * .0052), tuple(P1 + unit(td) * .013 + tn * .0005), .0058, .0010, 'tcL', claw, .004, flat=(tuple(tn), .80))]
    return [q, c]
def hq(p): x = p * A(1, 1, 1); x = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1) - WR; return x @ hd, x @ hs, x @ hn  # along, across, towards the palm
def skin(p, n):  # fine skin: creases over the finger joints and across the palm, folds at the wrist
    a, b, c = hq(p); o = .0005 * fbm(p, 190, 2) + .0005 * fbm(p, 60, 2)
    for i in range(4):
        j = fj(i); on = np.exp(-((b - j[1][1]) / .0110) ** 4) * (a > j[0][0] + .012)
        for e, w, d in ((j[1][0], .0052, .00042), (j[2][0], .0036, .0003)): o = o - on * d * np.exp(-((a - e) / w) ** 2) * (.5 + .5 * np.cos((a - e) * 2 * np.pi / .0026))
    pl = c > .004
    for e, k, m in ((.066, .35, .012), (.052, -.25, .008)): o = o - pl * .0007 * np.exp(-(((a - e - b * k + (b / .03) ** 2 * m) / .0011) ** 2)) * (np.abs(b) < .036) * (a < .085)
    for e in (-.004, .003): o = o - .0005 * np.exp(-(((a - e) / .0012) ** 2)) * pl
    return o
def flesh(p, c, w):  # joints a little darker and warmer, the palm paler, veins barely there
    a, b, t = hq(p); k = np.zeros(len(p), F); nl = np.zeros(len(p), F); cu = np.zeros(len(p), F)
    for i in range(4):
        j = fj(i); on = np.exp(-((b - j[1][1]) / .009) ** 4)
        for e, s_, d in ((j[0][0], .010, .7), (j[1][0], .0065, 1.), (j[2][0], .005, .7)): k = np.maximum(k, on * d * np.exp(-((a - e) / s_) ** 2) * (t < .006))
        l = j[3][0] - j[2][0]; u = (a - j[2][0]) / l; r = FB[i][5]; x = (b - j[2][1] - (j[3][1] - j[2][1]) * u) / (r * .62); top = soft(j[2][2] + .008 * u - r * .22 - t, 0, r * .16) * (np.abs(x) < 3)
        q = np.maximum((np.clip(.80 - u, 0, 9) / .30) ** 2 + x ** 2, np.where(u > .8, x ** 2, 0)); nl = np.maximum(nl, top * (1 - soft(q, .84, 1.06))); cu = np.maximum(cu, top * np.exp(-((q - 1.12) / .16) ** 2))
    k = k * (w == 0); c = c * (1 - k[:, None] * A(.16, .24, .26)); c = c * (1 - .20 * (cu * (w == 0))[:, None]);  pl = soft(t, .006, .016) * (w == 0) * (a > -.005); c = mix(c, np.clip(c * A(1.16, 1.08, 1.04) + .02, 0, 1), pl * .8); return c * (.80 + .40 * fbm(p, 110, 3))[:, None]
UA = unit(EL - SH); UF = unit(A(0, 0, 1) - UA * UA[2]); UM = np.stack([UA, UF, np.cross(UA, UF)], 1); FM = np.stack([hd, hs, hn], 1)
def arms(col, bulk=1., sleeve=None, mus=1.):  # sleeve: (colour, how far down 0..2, cuff colour); mus: how much the muscles stand out
    m = lambda a, b, t: tuple(a + (b - a) * t); b = bulk; g = .5 + .5 * mus
    q = [cone(m(SH, EL, .05), EL, .046 * b, .035 * b, 'armL', col, .03), ell(SH + A(.020, -.010, .002), (.056 * b, .070 * b, .060 * b), 'armL', col, .018), ell(tuple(A(*m(SH, EL, .60)) + UF * .017 * g), (.070, .036 * b, .038 * b), 'armL', col, .012, R=UM), ell(tuple(A(*m(SH, EL, .52)) - UF * .018 * g), (.080, .034 * b, .040 * b), 'armL', col, .012, R=UM),
         ell(tuple(EL - UF * .010), (.034, .030 * b, .030 * b), 'foreL', col, .014, R=UM), cone(EL, m(EL, WR, .4), .036 * b, .040 * b, 'foreL', col, .02), cone(m(EL, WR, .35), m(EL, WR, .88), .042 * b, .0370, 'foreL', col, .03), ell(tuple(A(*m(EL, WR, .27)) + hs * .015 * g), (.092, .030 * b, .034 * b), 'foreL', col, .010, R=FM), ell(tuple(A(*m(EL, WR, .30)) - hs * .016 * g + hn * .006), (.088, .028 * b, .032 * b), 'foreL', col, .010, R=FM)]
    s = []
    if sleeve:
        c, d, cf = sleeve; s += [ell(SH + A(.012, -.004, 0), (.070 * bulk, .076 * bulk, .070 * bulk), 'armL', c, .03), cone(SH, m(SH, EL, min(d, 1) * .98), .060 * bulk, .056 * bulk, 'armL', c, .03), ell(tuple(A(*m(SH, EL, .58)) + UF * .012), (.072, .046 * b, .046 * b), 'armL', c, .02, R=UM)]; e = m(SH, EL, min(d, 1))
        if d > 1: t = d - 1; s += [ell(tuple(EL - UF * .010), (.046, .046, .048), 'foreL', c, .02, R=UM), cone(EL, m(EL, WR, t * .5), .052, .053 * bulk, 'foreL', c, .02), cone(m(EL, WR, t * .5), m(EL, WR, t), .053 * bulk, .046, 'foreL', c, .02)]; e = m(EL, WR, t)
        dr = unit(EL - SH) if d <= 1 else unit(WR - EL); s += [cone(tuple(A(*e) - dr * .018), tuple(A(*e) + dr * .012), .062 if d <= 1 else .052, .062 if d <= 1 else .052, 'armL' if d <= 1 else 'foreL', cf, .004), fn((lambda e, dr: lambda p: np.maximum(np.linalg.norm(p - e, axis=1) - .12, -((p - e) @ dr) + .006))(A(*e), dr), 'foreL', cf, .006, '-')]
    return q, made(s, cloth=1)
def cords(c, y=1.64, r=.017, x=.058):  # the neck: two long muscles down to the breastbone, the throat, the slope to the shoulders, collarbones
    return fr([cone((x, y, -.012), (.018, 1.452, .058), r, r * .72, 'neck', c, .016), cone((.030, 1.515, -.050), (.115, 1.436, -.045), .024, .026, 'neck', c, .04), cone((.020, 1.440, .076), (.140, 1.452, .022), .0105, .0095, 'chest', c, .012)]) + [cone((0, 1.60, .030), (0, 1.50, .040), .026, .022, 'neck', c, .02)]
def brow(e, col, t=1., lift=0., k=.012, tuck=0.):  # a heavy ridge that starts low over the nose, peaks past the eye and sinks into the temple
    q = lambda x, y, z: (e[0] + x, e[1] + y + lift, e[2] + z); return [cone(q(-.043, .015, .024), q(-.004, .027, .013), .0155 * t, .0160 * t, 'head', col, k), cone(q(-.004, .027, .013), q(.026 - tuck * .5, .030, -.014), .0160 * t, .0105 * t, 'head', col, k), cone(q(.026 - tuck * .5, .030, -.014), q(.038 - tuck, .016, -.050), .0105 * t, .004, 'head', col, k)]
def band(c, R=.040, r=.011, at=.87, n=1): return fr([tor(tuple(EL + (WR - EL) * (at + i * .055)), R - i * .001, r, 'foreL', c, .003, R=np.stack([hs, hd, np.cross(hs, hd)], 1)) for i in range(n)])
def torso(c, off=0., belly=0., wide=1.):
    o = off; return [ell((0, .985, 0), (.135 + o, .11 + o, .105 + o), 'hips', c, .05), ell((0, 1.10, .008 + belly * .35), (.128 + o + belly * .5, .13 + o, .10 + o + belly), 'spine', c, .06), ell((0, 1.285, -.008), (.165 * wide + o, .15 + o, .112 + o), 'chest', c, .06), ell((.07, 1.325, .07), (.075 + o, .06 + o, .045 + o), 'chest', c, .04), ell((-.07, 1.325, .07), (.075 + o, .06 + o, .045 + o), 'chest', c, .04), cone((-.13 * wide, 1.425, -.02), (.13 * wide, 1.425, -.02), .052 + o, .052 + o, 'chest', c, .05), cone((0, 1.40, -.03), (0, 1.50, -.02), .075 + o * .3, .062 + o * .3, 'neck', c, .05)]
def legs(tr, boot, sole):
    return [ell((0, .955, .004), (.146, .062, .118), 'hips', tr, .04), ell((.05, .90, 0), (.10, .10, .108), 'hips', tr, .05), ell((.09, .90, 0), (.095, .11, .10), 'thighL', tr, .05), cone((.095, .88, 0), (.112, .54, .012), .086, .064, 'thighL', tr, .04), cone((.112, .52, .012), (.118, .24, -.012), .064, .062, 'shinL', tr, .03), tor((.119, .2, -.014), .052, .017, 'shinL', tr * .8, .02)], [cone((.12, .22, -.015), (.12, .09, -.02), .047, .052, 'footL', boot, .02), ell((.127, .058, .05), (.053, .05, .12), 'footL', boot, .03), ell((.127, .058, .118), (.055, .044, .062), 'footL', boot, .03), ell((.127, .016, .05), (.058, .02, .132), 'footL', sole, .003), ell((.121, .03, -.05), (.05, .034, .045), 'footL', sole, .01)]
NM, FO = 'noise fold'.split()
def folds(p, a=.004, f=9): a = a * .55; return a * np.sin((fbm(p * A(1, 2.2, 1), f, 2) * 9)) * .5 + a * .3 * fbm(p, 26, 2)
def ridge(n): return soft(1 - np.abs(2 * n - 1) * 2.6, 0, 1)
def cloth(p):  # how high each point of worn cloth stands, 0..1: long drags out of the armpit, a stack of folds in the elbow, loose creases between
    q = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1); n = fbm(p, 12, 2); x, y = q[:, 0] - .165, q[:, 1] - 1.35; d = np.hypot(x, y)
    pit = (.5 + .5 * np.sin(np.arctan2(x, y) * 10 + 9 * n)) ** 2 * np.exp(-(d / .12) ** 2) * soft(d, .01, .05); l = np.linalg.norm(q - EL, axis=1); t = (q - EL) @ (UA if 1 else hd)
    elb = (.5 + .5 * np.sin(t * 2 * np.pi / .028 + 10 * n)) ** 2 * np.exp(-(l / .10) ** 2); wst = (.5 + .5 * np.sin(q[:, 1] * 2 * np.pi / .034 + 11 * n)) ** 2 * np.exp(-((q[:, 1] - 1.09) / .055) ** 2) * (q[:, 0] < .2)
    return (.55 * ridge(fbm(p * A(1, 1.7, 1) + (n - .5)[:, None] * .05, 8, 2)) + .07 * ridge(fbm(p, 26, 2)) + .75 * pit + .75 * elb + .45 * wst).astype(F)
def worn(p, c, on, dirt=.0):  # cloth is darker down in its folds and rubbed pale on top of them
    k = cloth(p); f = np.clip(.76 + .50 * k, 0, 1.22) * (.92 + .16 * fbm(p, 34, 3)); return np.where(on[:, None], c * f[:, None], c)
def creases(p, n, lines, one=False):  # drawn wrinkles: ('s' seen from the side: (z, y) points, 'f' from the front: (x, y) points), width, depth
    o = np.zeros(len(p), F); x = np.abs(p[:, 0]); gs, gf = soft(np.abs(n[:, 0]), .15, .5), soft(n[:, 2], .15, .5)
    for v, pts, w, d in lines:
        q = np.stack([p[:, 2] if v == 's' else x, p[:, 1]], 1); D = np.full(len(p), 9., F); a = A(*pts[0])
        for b in pts[1:]: b = A(*b); u = b - a; t = np.clip((q - a) @ u / (u @ u), 0, 1); D = np.minimum(D, np.linalg.norm(q - a - t[:, None] * u, axis=1)); a = b
        o += (gs if v == 's' else gf) * (1 if one else d) * (-np.exp(-(D / w) ** 2) + .45 * np.exp(-((D - 1.9 * w) / w) ** 2))
    return o
def hair(p, flow, f=95): return fbm(p * A(*flow), f, 2) - .5  # one lock of coat beside the next; flow is short along the way the hair lies
def fur(p, a=.0022, f=70): return a * .28 * fbm(p * A(1, .22, 1), f, 2) + a * .5 * fbm(p, 22, 2)  # soft coat: long shallow strands over broad lumps
def eyes(e, r, white, iris, lid, half, tilt, look=(0, 0), low=None):  # eyeball, a heavy upper lid and a lower one that meets it
    low = lid * .8 if low is None else low
    return [made([ell(e, r, 'eyeL', white)], 1), [shell(e, r + .0042, .0028, 'lidL', lid, lambda q: -q[:, 1], .002, rot(z=tilt) @ rot(x=-half))], [shell(e, r + .0036, .0030, 'head', low, lambda q: q[:, 1] + r * .50, .002, rot(z=tilt * .5))]]
def iris(p, e, r, ci, ring=.62, pu=.3, slit=1.):
    q = np.stack([(np.abs(p[:, 0]) - e[0]), (p[:, 1] - e[1]), p[:, 2] - e[2]], 1) / r; d = np.hypot(q[:, 0], q[:, 1]); pd = np.hypot(q[:, 0] * slit, q[:, 1]); f = q[:, 2] > 0
    return d, pd, f, ci
def paint_eye(c, p, e, r, ci, ring, pu, slit=1.):
    d, pd, f, _ = iris(p, e, r, ci, ring, pu, slit); k = np.clip((ring - d) / .06, 0, 1)[:, None] * f[:, None]; rim = np.clip(1 - np.abs(d - ring) / .1, 0, 1)[:, None]; c = c * (1 - k) + ci * (.75 + .6 * (d / ring)[:, None] ** 2) * k; c = c * (1 - .55 * rim * f[:, None]); q = np.clip((pu - pd) / .05, 0, 1)[:, None] * f[:, None]; c = c * (1 - q) + .02 * q
    gl = np.clip((.12 - np.hypot(d * 0 + (np.abs(p[:, 0]) - e[0]) / r * np.sign(p[:, 0]) + .22, (p[:, 1] - e[1]) / r - .02)) / .06, 0, 1)[:, None] * f[:, None]; return c * (1 - gl) + gl
def front(l, x, y): z = np.linspace(.25, 0, 500, dtype=F); return float(z[np.argmax(field([l], np.stack([np.full(500, x, F), np.full(500, y, F), z], 1)) < 0)])  # how far out the cloth is there
def stripe(c, x, w, soft): return np.clip((w - np.abs(x - c)) / soft + .5, 0, 1)
def soft(v, a, b): return np.clip((v - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((v - a) / (b - a), 0, 1))  # an edge that fades instead of a cut-out
def mix(c, d, k): return c * (1 - k[:, None]) + np.asarray(d, F) * k[:, None]
def fr(ps): return mirror(ps)
EYEBOX = lambda e, r: ((e[0] - r - .008, e[1] - r - .008, e[2] - r - .008), (e[0] + r + .008, e[1] + r + .008, e[2] + r + .008))
flip = lambda lo, hi: ((-hi[0], lo[1], lo[2]), (-lo[0], hi[1], hi[2]))
SUITS = {  # cloth, stripe, shirt, tie, lapel, handkerchief, button; how wide, how round the belly, how far the collar stands off the neck, arm bulk
    'falcon': dict(c='24262c', st=None, sh='b9b2a2', tie='6d1518', lp=None, hk='b9b2a2', bt='0c0c0e', wide=1.04, belly=0, cr=.012, b=1.02, pat='herring'),
    'camel': dict(c='1c2740', st='7f8aa0', sh='c2b89f', tie='a8782a', lp=None, hk='a8782a', bt='b08a3a', wide=1.02, belly=.030, cr=0, b=1.02, pat='pin'),
    'hyena': dict(c='3b0f17', st=None, sh='17151a', tie='8d7c58', lp='141216', hk='b9b2a2', bt='0d0c10', wide=1.10, belly=0, cr=.008, b=1.12, pat='velvet'),
    'fennec': dict(c='77756e', st='4f5350', sh='c4bba8', tie='1c4038', lp=None, hk='1c4038', bt='2a2420', wide=1.04, belly=.004, cr=.002, b=1.02, pat='check')}
def suit(name, fur_):
    """A two-button jacket, shirt, tie and pressed trousers for one of the four. Returns the layers of the body, their relief and their colour."""
    o = SUITS[name]; c, sh, tie, bt = E(o['c']), E(o['sh']), E(o['tie']), E(o['bt']); lp = E(o['lp']) if o['lp'] else np.clip(c * 1.32 + .012, 0, 1); w, be, cr = o['wide'], o['belly'], o['cr']; satin = .55 if o['lp'] else 0
    q, s = arms(fur_, min(o['b'], 1.04), (c, 1.83, c * .96), .4); lg, boots = legs(c * .95, E('17110e'), E('0c0908')); made(lg, cloth=.8); made(boots, .62)
    trunk = lambda col, d, w_: [p for i, p in enumerate(torso(col, d, be, w_)) if i not in (3, 4)] + [ell((0, 1.290, .026), (.126 * w_ + d, .125 + d, .088 + d), 'chest', col, .05)]  # cut straight over the chest
    shirt = trunk(sh, .003, w - .02); vee = lambda y: np.clip(y - 1.165, 0, .5) * .315
    coat_ = trunk(c, .021, w) + [cone((0, 1.00, .004), (0, .86, .006), .150, .166, 'hips', c, .05, flat=((0, 0, 1), .82))] + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - np.where(p[:, 1] > 1.165, vee(p[:, 1]), np.clip(1.008 - p[:, 1], 0, .3) * .30 + .0014), -p[:, 2]), 'chest', c, .004, '-'), ell((0, 1.565, 0), (.098 + cr, .125, .098 + cr), 'neck', c, .008, '-'), fn(lambda p: p[:, 1] - .845, 'hips', c, .006, '-')]
    made(coat_ + s, cloth=.8); Z = lambda x, y: front(coat_, x, y); J = lambda x, y, d=.001: (x, y, Z(x, y) + d); n1 = (.35, .12, 1)
    lap = [cone(J(.012, 1.180), J(.050, 1.265), .008, .021, 'chest', lp, .003, flat=(n1, .28)), cone(J(.050, 1.265), J(.086, 1.350), .021, .031, 'chest', lp, .003, flat=(n1, .26)), cone(J(.086, 1.350), J(.128, 1.392), .030, .006, 'chest', lp, .003, flat=(n1, .28)),  # the point of the lapel; a notch; then the collar
           cone(J(.092, 1.418), (.090 + cr, 1.468, .046), .017, .022, 'chest', lp, .003, flat=((.6, .2, .8), .34)), cone((.090 + cr, 1.468, .046), (.082 + cr, 1.512, -.052), .022, .025, 'chest', lp, .006, flat=((1, 0, .2), .40)), cone((.082 + cr, 1.512, -.052), (0, 1.520, -.090 - cr), .025, .026, 'chest', lp, .008, flat=((0, 0, 1), .40))]
    lap = made(fr(lap), satin, 0, .4 if satin else .8)
    zs = lambda y: front(shirt, 0, y); k = zs(1.44) + .010
    col = made(fr([cone((.012, 1.462, k - .004), (.078 + cr, 1.508, .010), .012, .019, 'neck', sh, .005, flat=((.6, 0, 1), .40)), cone((.078 + cr, 1.508, .010), (0, 1.526, -.084 - cr), .019, .021, 'neck', sh, .008, flat=((.6, 0, -1), .45)), cone((.020, 1.462, k), (.046, 1.418, k + .002), .015, .003, 'chest', sh * 1.05, .004, flat=((.25, .1, 1), .30))]), cloth=.6)
    ty = [cone((0, 1.450, k + .006), (0, 1.424, k + .005), .0185, .0120, 'chest', tie, .003, flat=((0, 0, 1), .70))]; Y = [1.420, 1.36, 1.29, 1.22, 1.14]; R = [.0120, .0180, .0230, .0265, .0275]
    ty += [cone((0, Y[i], zs(Y[i]) + .006), (0, Y[i + 1], zs(Y[i + 1]) + .006), R[i], R[i + 1], 'chest' if i < 3 else 'spine', tie, .004, flat=((0, .1, 1), .30)) for i in range(4)]; made(ty, .30, 0, .5)
    but = made([ell(J(.012, y, .0015), (.0088, .0088, .0045), b, bt, .001) for y, b in ((1.150, 'spine'), (1.085, 'spine'))], .55, 1 if name == 'camel' else 0) + made(fr([ell(tuple(EL + (WR - EL) * t + hs * -.036 + hn * -.022), .0052, 'foreL', bt, .001) for t in (.72, .77, .82)]), .5)
    hk = E(o['hk']); pk = made([cone(J(.076, 1.300), J(.112, 1.306), .0085, .0085, 'chest', c * .82, .002, flat=(n1, .42))], cloth=.8) + made([cone(J(.083, 1.306, .003), J(.081, 1.329, .003), .0085, .0022, 'chest', hk, .003, flat=(n1, .42)), cone(J(.094, 1.306, .003), J(.095, 1.334, .003), .0090, .0022, 'chest', hk, .003, flat=(n1, .42)), cone(J(.105, 1.308, .003), J(.109, 1.327, .003), .0075, .0022, 'chest', hk, .003, flat=(n1, .42))], cloth=.5)
    fl = made(fr([box(J(.104, 1.010, -.001), (.034, .013, .0050), .004, 'spine', c * .86, .003, R=rot(y=28))]), cloth=.8)
    e = lambda t: tuple(EL + (WR - EL) * t); cuff = made(fr([cone(e(.86), e(.955), .0435, .0425, 'foreL', sh, .003), fn(lambda p: (np.linalg.norm(np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1) - WR, axis=1) - .10) * 0 + np.maximum(-((np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1) - A(*e(.945))) @ hd), np.linalg.norm(np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1) - A(*e(.945)), axis=1) - .10), 'foreL', sh, .003, '-')]), cloth=.6)
    L = [made(shirt, cloth=.6), fr(q), coat_, fr(s), lap, col, ty, but, pk, fr(lg), fr(boots), cuff, fl]; CL = (2, 3, 4, 8, 9, 12)
    def wool(p, w): return np.isin(w, CL)
    def around(p): a = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1); u, v = a[:, 0], a[:, 1]; arm = (u > .20) & (v > 1.0); return np.where(arm, (a - EL) @ UF, np.where(v < .95, u + .0 * v, u)), arm
    def detail(p, n, w, r): return np.where(np.isin(w, (2, 3, 9)), .0046 * cloth(p), np.where(w == 0, .0026 * cloth(p), 0)) + np.where(np.isin(w, (2, 3, 4, 8, 9, 12)), .00022 * fbm(p, 300, 2), 0)
    def tint(p, n, c_, w, r):
        x, arm = around(p); y = p[:, 1]; on = np.isin(w, (2, 3, 4, 9, 12)); pt = o['pat']; col_ = c_
        if pt == 'pin': col_ = mix(col_, E(o['st']), soft(np.cos(x * 2 * np.pi / .0165), .955, .985) * on * .62)
        if pt == 'check': g = 2 * np.pi / .030; u, v = soft(np.cos(x * g), .80, .95), soft(np.cos(y * g), .80, .95); f = soft(np.cos(x * g * 4), .2, .8) * soft(np.cos(y * g * .5), -.2, .2) + soft(np.cos(y * g * 4), .2, .8) * soft(np.cos(x * g * .5), -.2, .2); col_ = mix(col_, E(o['st']), (np.maximum(u, v) * .55 + np.clip(f, 0, 1) * .20) * on)
        if pt == 'herring': h = np.abs(np.mod(x, .016) / .008 - 1); col_ = col_ * (1 + .26 * (soft(np.sin((y + h * .010) * 2 * np.pi / .0052), -.4, .4) - .5) * on)[:, None]
        if pt == 'velvet': col_ = col_ * (1 + on * (.55 * soft(1 - np.abs(n[:, 2]), .35, .95) + .22 * (fbm(p, 60, 2) - .5)))[:, None]
        if name in ('falcon', 'camel', 'fennec'): col_ = mix(col_, np.clip(tie * 1.9 + .04, 0, 1), soft(np.sin((p[:, 0] * .8 + y) * 2 * np.pi / .026), .62, .78) * (w == 6) * (.75 if name != 'falcon' else .35))
        sh_ = (w == 0) & (np.abs(p[:, 0]) < .0016); col_ = np.where(sh_[:, None], col_ * .7, col_)
        k = cloth(p); f = np.clip(.86 + .26 * k, 0, 1.12) * (.95 + .10 * fbm(p, 34, 3)); wo = on | (w == 0) | (w == 5) | (w == 11); col_ = np.where(wo[:, None], col_ * f[:, None], col_); return np.where((w == 1)[:, None], col_ * (1 + hair(p, (1, .3, 1)))[:, None], col_)
    return L, detail, tint
SUIT = len(sys.argv) > 3 and sys.argv[3] == 'suit'
def assemble(name, N, body, head, jaws, hnd, eye, er, bones, detail, tint, headbox, eyeL, tris=(8000, 7700, 4600, 800, 1000), coat=None):
    """The lower jaw is a mesh of its own, laid against the face: with the two in one skin the mouth could not open, it only stretched."""
    sd = st = None
    if SUIT: body, sd, st = suit(name, hnd[0][0].col)
    hl = [fr(l) for l in hnd]; lo, hi = (.50, .84, -.12), (.77, 1.13, .17); el, eh = EYEBOX(eye, er); ey = [fr(l) for l in eyeL]; nh = len(head); roof = E('2a0d0c')
    R = [(body, (-.66, -.02, -.24), (.66, 1.58, .27), .0062, tris[0], 1.), (head, headbox[0], headbox[1], .0036, tris[1], 1.9), (hl, lo, hi, .0014, tris[2], 1.5), (hl, *flip(lo, hi), .0014, tris[2], 1.5), (ey, el, eh, .0017, tris[3], 2.), (ey, *flip(el, eh), .0017, tris[3], 2.), (jaws, (-.13, 1.58, -.03), (.13, 1.79, .295), .0026, tris[4], 1.9)]
    def det(p, n, w, r):
        if r == 0 and sd: return sd(p, n, w, r)
        return detail(p, n, w + nh, 1) if r == 6 else detail(p, n, w, r)
    def tin(p, n, c, w, r):
        if r == 0 and st: return st(p, n, c, w, r)
        if r == 6: k = soft(n[:, 1], .35, .75) * (w == 0); return mix(tint(p, n, c, w + nh, 1), roof, k)
        c = tint(p, n, c, w, r); return mix(c, roof, soft(-n[:, 1], .55, .85) * (w < 2) * (p[:, 2] > .075) * soft(jaw_y(jaws, p) + .010 - p[:, 1], 0, .008)) if r == 1 else c
    return build(name, R, bones, N, det, tin, f'../../assets/{name}{"-suit" if SUIT else ""}.bin', coat and not __import__("os").environ.get("BARE") and {k: b for k, b in ((1, coat(head, headbox)), (6, coat(jaws, R[6][1:3], 9000))) if b})
def floor(y, up=0., z=.2): return fn(lambda p: y + (z - p[:, 2]) * up - p[:, 1], 'jaw', E('2a0d0c'), .005, '-')  # the open mouth is flat between the lips, with the tongue on it
def jaw_y(jaws, p): return np.where(field([jaws[0]], p) < .007, 9, 0).astype(F)  # where the face lies against the jaw

def falcon(N):
    fe, dk, cr, be, ce, ye = E('70503a'), E('261a13'), E('b39d7a'), E('35363c'), E('b8872a'), E('c08d30'); le, tee, tr = E('3f281b'), E('8f856f'), E('2a2d32')
    e, r = (.052, 1.722, .084), .0215; q, s = arms(fe, 1.0, (le, 1.42, le * .7)); made(s, .30, 0, .9); lg, bt = legs(tr, E('2a1c14'), E('14100d')); made(lg, cloth=1); belt = made([tor((0, 1.0, .003), .128, .017, 'hips', E('1c1410'), .004, sq=(1.08, .86))], .4) + made([box((0, 1.0, .118), (.024, .02, .008), .005, 'hips', E('b98a3a'), .003)], .5, 1)
    vest = made(torso(le, .02, 0, 1.06), .30, 0, .9) + fr(s) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - (.03 + np.clip(p[:, 1] - 1.05, 0, .5) * .17), -p[:, 2] + .01), 'chest', le, .008, '-'), ell((0, 1.56, .0), (.088, .12, .09), 'neck', le, .01, '-'), fn(lambda p: p[:, 1] - 1.015, 'hips', le, .01, '-')]
    lap = made(fr([cone((.078, 1.25, .114), (.108, 1.455, .064), .010, .028, 'chest', le * 1.25, .005, flat=((.3, 0, 1), .36)), cone((.10, 1.46, .05), (.078, 1.520, -.06), .028, .032, 'chest', le * 1.25, .010, flat=((1, 0, .3), .42)), cone((.078, 1.520, -.06), (0, 1.528, -.088), .032, .032, 'chest', le * 1.25, .012, flat=((0, 0, 1), .42))]), .35, 0, .9)
    bell = made(fr([cone((.052, 1.47, .068), (.004, 1.362, .124), .0052, .0052, 'chest', E('1c120c'), .001)]), .2) + made([ell((0, 1.345, .130), (.0150, .0165, .0150), 'chest', E('c9973a'), .001), box((0, 1.334, .144), (.010, .0018, .012), .001, 'chest', E('0c0a08'), .001, '-')], .5, 1)
    body = [made(torso(tee, 0, 0, 1.02), cloth=1), fr(q), vest, lap, fr(lg), belt, fr(bt), made(band(le * .6, .040, .009, .84, 2), .35), bell]
    cap, cream, dk, ye = E('4b3527'), E('cdb690'), E('1a120e'), E('b98a2c'); e, r = (.0525, 1.722, .084), .0212
    hdL = [cone((0, 1.40, -.03), (0, 1.65, -.012), .074, .076, 'neck', cream, .05), ell((0, 1.728, -.010), (.093, .090, .104), 'head', cream, .03), ell((0, 1.762, .040), (.058, .030, .042), 'head', cream, .035), cone((0, 1.716, .060), (0, 1.708, .108), .042, .032, 'head', cream, .022)] + fr([ell((.044, 1.680, .026), (.048, .046, .062), 'head', cream, .035),
           cone((.017, 1.7365, .104), (.053, 1.7500, .099), .0135, .0170, 'head', cream, .013), cone((.053, 1.7500, .099), (.082, 1.744, .030), .0170, .010, 'head', cream, .013), ell((e[0], e[1] - .002, e[2] + .010), (.0265, .0170, .022), 'head', dk, .008, '-')])
    hdL += [cone(tuple(a), tuple(b), rr, .0035, 'head', cream, .012, flat=((0, 1, .3), .5)) for a, b, rr, i in ridgeline([(0, 1.800, -.050, 0, .1, -1, .034), (0, 1.775, -.085, 0, -.1, -1, .036), (0, 1.730, -.100, 0, -.4, -1, .034), (0, 1.690, -.088, 0, -.8, -1, .030)], 7, .020)] + fr([cone((.036, 1.770 - i * .034, -.074 - i * .006), (.050, 1.752 - i * .036, -.118 - i * .004), .020, .0035, 'head', cream, .012, flat=((.3, 1, .3), .5)) for i in range(3)])
    for a in range(22): t = np.radians(a * 137.5); k = a / 22; hdL += [cone((np.sin(t) * .056, 1.590 - k * .07, np.cos(t) * .058 - .015), (np.sin(t) * (.091 + k * .018), 1.520 - k * .075, np.cos(t) * (.087 + k * .012) - .015), .025, .005, 'neck', cream, .010, flat=((np.sin(t), .3, np.cos(t)), .6))]
    made(hdL, cloth=1.25)
    beak = made([cone((0, 1.706, .078), (0, 1.706, .128), .037, .029, 'head', ce, .010), cone((0, 1.707, .124), (0, 1.690, .176), .0290, .0205, 'head', be, .010), cone((0, 1.690, .176), (0, 1.640, .194), .0205, .0030, 'head', be, .010)] + fr([cone((.018, 1.690, .092), (.050, 1.676, .056), .013, .007, 'head', ce * .8, .008), cone((.013, 1.678, .160), (.012, 1.664, .162), .0075, .002, 'head', be, .004), ell((.0215, 1.716, .124), (.006, .0045, .008), 'head', dk, .003, '-')]), .45)
    jaw = made([cone((0, 1.664, .060), (0, 1.664, .150), .026, .012, 'jaw', be * 1.2, .01), box((0, 1.680, .11), (.014, .006, .045), .004, 'jaw', E('5a201c'), .004, '-')] + fr([cone((.026, 1.670, .05), (.0, 1.660, .11), .010, .010, 'jaw', ce * .8, .01)]), .35)
    def detail(p, n, w, r):
        if r == 0: return np.where(w == 1, .0040 * hair(p, (1, .3, 1)), np.where((w == 0) | (w == 4), .0075 * cloth(p), np.where((w == 2) | (w == 3), .0068 * cloth(p) + .0007 * fbm(p, 240, 2), .001 * fbm(p, 60, 2))))
        if r == 1: return np.where(w == 0, 0, .0009 * fbm(p * A(1, 1, .4), 90, 2) + .0006 * np.sin(p[:, 2] * 420 + 3 * fbm(p, 40, 2)) * soft(p[:, 2], .12, .14) * (w == 1))
        return skin(p, n) if r in (2, 3) else np.zeros(len(p), F)
    def zone(p, nz):  # the dark cap from the brow to the nape, and the stripe that runs down from the eye
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; top = soft(y - 1.733 + .012 * nz + .85 * np.clip(-.010 - z, 0, .09) + .10 * np.clip(z, 0, .1), 0, .008) * soft(y, 1.615, 1.645); st = soft(.0125 - np.abs(x - .061 + (1.71 - y) * .14) - .10 * np.clip(1.69 - y, 0, .1) + .004 * nz, 0, .005) * soft(1.722 - y, 0, .006) * soft(y, 1.628, 1.645) * (z > .02); return top, st
    def face(p, n, c, w):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = (w == 0).astype(F); nz = fbm(p, 34, 3) - .5; top, st = zone(p, nz); c = mix(c, cap, top * k * .97); c = mix(c, dk * 1.5, st * k * .95); c = mix(c, cap * 1.5, k * soft(1.63 - y, 0, .10) * soft(-z, -.02, .06) * .5)
        d = np.hypot((x - e[0]) * .84, (y - e[1] + .001) * 1.12); c = mix(c, ye, k * (z > .05) * (1 - soft(np.abs(d - .0225) - .0020, 0, .003)) * (y < e[1] + .009) * .9); c = mix(c, dk, k * (z > .03) * (1 - soft(d, .0170, .0205)) * .95)
        return c * (1 + .10 * nz * k)[:, None]
    lay = comber(earpart(None, 0), None, (0, 1.708, .150), (0, 1.700, .110), e, 1.690, 1.645)
    def comb(p, n, w):  # feathers: tiny round the beak, bigger down the neck, with a dark streak on the breast
        q, ln, wd, keep, up = lay(p, n); y, z = p[:, 1], p[:, 2]; g = soft(1.665 - y, 0, .09); b = soft(.085 - z, 0, .10); top, st = zone(p, 0 * y); ln = .0075 + .006 * b + .013 * g; wd = .0038 + .0036 * b + .0100 * g; lot = np.mod(np.sin(p @ A(1271., 3117., 2719.)) * 4375.85, 1) < .30; return q, ln, wd, keep * (.80 - .55 * g - .20 * b), .0003 + .0005 * b + .0011 * g, np.maximum(.95 * lot * soft(1.668 - y, 0, .03) * (1 - top), .15 * top)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1: c = np.where((w == 0)[:, None], face(p, n, c, w), c * (.80 + .40 * fbm(p * A(1, .5, 1), 45, 3))[:, None])
        elif r == 0:
            c = np.where((w == 1)[:, None], c * (1 + hair(p, (1, .3, 1)))[:, None], c); b = (w == 1); c = mix(c, dk, soft(np.abs(np.sin((x * .7 - p[:, 1] * .7) * 110 + 2 * fbm(p, 30, 2))), .74, .88) * b * .6); ed = (w == 2) | (w == 3); c = worn(p, c, ed | (w == 0) | (w == 4)); c = mix(c, E('7a5236'), soft(ridge(fbm(p, 70, 3)), .45, .95) * ed * .22); c = mix(c, E('4d3d2a'), soft(fbm(p, 14, 3), .54, .66) * (w == 0) * .3)
        elif r < 4: c = flesh(p, c, w)
        elif r > 3: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('e39a14'), .74, .38), c * .9)
        return c
    r_ = r
    return assemble('falcon', N, body, [hdL, beak], [jaw], hand(E('4a3120'), E('0d0b0b'), E('3c2617'), 1.0), e, r, skeleton(e, (.08, 1.80, -.05), (0, 1.665, .045)), detail, tint, ((-.17, 1.37, -.22), (.17, 1.93, .245)), eyes(e, r, E('e3d6ae'), None, cap * .8, 13, 18, low=ye * .8), coat=coated(face, comb, (0,), jaw=False, count=34000))
def camel(N):
    sk, lt, dk, pk = E('a5805a'), E('bb9d74'), E('46301f'), E('6b4438'); sh, ve, tr = E('a39a84'), E('6f4718'), E('2e2631')
    e, r = (.060, 1.800, .072), .0220; q, s = arms(sk, 1.0, (sh, 1.34, sh * .85)); lg, bt = legs(tr, E('5b3418'), E('20140c'))
    vest = made(torso(ve, .02, .035, 1.0), cloth=1) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - np.clip(p[:, 1] - 1.20, 0, .5) * .36, -p[:, 2]), 'chest', ve, .006, '-'), ell((0, 1.55, 0), (.10, .13, .10), 'neck', ve, .01, '-'), fn(lambda p: p[:, 1] - 1.0 + np.clip(.06 - np.abs(p[:, 0]), 0, .1) * .5, 'hips', ve, .006, '-')] + fr([ell((.235, 1.40, -.02), (.075, .16, .13), 'armL', ve, .01, '-')])
    col = made(fr([cone((.026, 1.470, .086), (.088, 1.512, .0), .015, .022, 'neck', sh, .008, flat=((.6, 0, 1), .42)), cone((.088, 1.512, 0), (0, 1.532, -.095), .022, .022, 'neck', sh, .01, flat=((.6, 0, -1), .5)), cone((.024, 1.468, .092), (.050, 1.428, .112), .016, .004, 'chest', sh * 1.05, .006, flat=((.2, .1, 1), .36))]), cloth=1); bow = made(fr([cone((.008, 1.452, .114), (.056, 1.458, .104), .010, .026, 'neck', E('12454a'), .005, flat=((0, 0, 1), .45))]) + [ell((0, 1.453, .120), (.012, .013, .011), 'neck', E('0d3539'), .003)], cloth=1)
    but = made([ell((0, y, z), (.0095, .0095, .006), b, E('c79a3c'), .002) for y, z, b in ((1.17, .163, 'spine'), (1.11, .163, 'spine'), (1.05, .155, 'spine'))], .5, 1); chain = made([tor((.05, 1.125, .1), .055, .0035, 'spine', E('d0a03a'), .002, R=rot(x=75, z=10))], .5, 1)
    pock = made([box((.082, 1.262, .121), (.030, .0045, .008), .003, 'chest', ve * .7, .003, R=rot(y=16, z=4)), cone((.070, 1.268, .128), (.072, 1.292, .126), .010, .006, 'chest', E('12454a'), .004, flat=((0, 0, 1), .4)), cone((.088, 1.268, .124), (.094, 1.286, .120), .010, .004, 'chest', E('12454a'), .004, flat=((0, 0, 1), .4))], cloth=1)
    body = [made(torso(sh, 0, .03, .98), cloth=1), fr(q), fr(s), vest, col, bow, but, chain, fr(lg), fr(bt), made(band(E('b98e35'), .040, .0070, .88), .5, 1), pock]
    sand, lip, dk, cap, cur = E('8f6a45'), E('c8ab80'), E('17100d'), E('4a3322'), E('422c1c'); e, r = (.0575, 1.800, .080), .0205
    E1 = ear(sand, (.070, 1.832, -.034), (.146, 1.892, -.060), (.35, .25, 1), [.017, .022, .024, .021, .015, .004], [0, .001, .002, .001, 0, -.003], th=.0075, cup=.018, k=.014)
    hdL = [cone((0, 1.42, -.03), (0, 1.56, -.004), .066, .058, 'neck', sand, .04), cone((0, 1.56, -.004), (0, 1.75, -.004), .058, .062, 'neck', sand, .04), cone((0, 1.44, .030), (0, 1.70, .040), .024, .024, 'neck', sand, .03), ell((0, 1.808, -.010), (.084, .078, .098), 'head', sand, .03), ell((0, 1.842, .030), (.050, .028, .044), 'head', sand, .03),
           cone((0, 1.782, .055), (0, 1.745, .190), .0470, .0360, 'head', sand, .028), cone((0, 1.822, .070), (0, 1.778, .200), .0225, .0230, 'head', sand, .020)] + fr([ell((.054, 1.760, .032), (.036, .042, .056), 'head', sand, .026), ell((.029, 1.738, .160), (.023, .029, .046), 'head', sand, .018), ell((.0185, 1.727, .222), (.0240, .0330, .0300), 'head', sand, .012, R=rot(z=10)), ell((.0230, 1.771, .216), (.0170, .0140, .0220), 'head', sand, .012),
           cone((.010, 1.7735, .236), (.032, 1.7640, .226), .0062, .0034, 'head', dk, .004, '-', flat=((0, 1, .3), .55)), cone((.016, 1.8155, .102), (.056, 1.8290, .094), .0150, .0175, 'head', sand, .015), cone((.056, 1.8290, .094), (.077, 1.822, .036), .0165, .010, 'head', sand, .015), ell((e[0], e[1] - .002, e[2] + .010), (.0260, .0165, .022), 'head', dk, .009, '-'), E1]) + [cone((0, 1.758, .252), (0, 1.700, .250), .0034, .0034, 'head', dk, .008, '-')]
    ridge_ = ridgeline([(0, 1.868, .062, 0, -.2, 1, .040), (0, 1.880, .040, 0, .3, 1, .036), (0, 1.886, .000, 0, .7, .8, .030), (0, 1.876, -.045, 0, .6, -1, .030), (0, 1.846, -.084, 0, -.3, -1, .034), (0, 1.80, -.094, 0, -.9, -.8, .034)], 30, .0165)
    tuft = [ell((0, 1.862, -.008), (.050, .026, .076), 'head', cur, .020)] + [cone(tuple(a + A((i % 3 - 1) * .020, -.004 * (i % 3 != 1), 0)), tuple(b + A((i % 3 - 1) * .042, -.018 * (i % 3 != 1), 0)), rr, .0065, 'head', cur * (1.35 if i % 4 == 0 else 1.), .014) for a, b, rr, i in ridge_]
    tuft += [cone((np.sin(i * 2.1) * .024, 1.672 - i * .0085, .054 - abs(np.sin(i * 2.1)) * .008), (np.sin(i * 2.1) * .030 + np.sin(i * 5.3) * .008, 1.672 - i * .0085 - .044 - .010 * (i % 3), .074 + (i % 2) * .006), .0135, .0030, 'neck', cur * (1.35 if i % 3 == 0 else 1.), .012) for i in range(17)]
    made(hdL + tuft, cloth=1.25)
    jaw = made([cone((0, 1.735, .020), (0, 1.703, .170), .045, .0270, 'jaw', lip, .03), ell((0, 1.694, .202), (.0290, .0200, .027), 'jaw', lip, .014), floor(1.710, .25), ell((0, 1.718, .140), (.018, .0075, .050), 'jaw', E('6e2f2a'), .003)], cloth=1.25); teeth = made([box((x, 1.708, .211), (.0068, .011, .005), .003, 'jaw', c, .002, R=rot(z=x * 200)) for x, c in ((-.016, E('b9a878')), (.0, E('b9a878')))], .4) + made([box((.016, 1.708, .211), (.0068, .011, .005), .003, 'jaw', E('d49a2a'), .002, R=rot(z=3.2))], .6, 1)
    straw = [cone((-.020, 1.712, .195), (-.092, 1.704, .262), .0036, .0036, 'jaw', E('a8915a'), .001)]
    def detail(p, n, w, r):
        if r == 0: return np.where(w == 1, .0042 * hair(p, (1, .3, 1)), np.where((w == 3) | (w == 0) | (w == 2) | (w == 4) | (w == 5) | (w == 8) | (w == 11), .0064 * cloth(p), .001 * fbm(p, 60, 2)))
        if r == 1: return .0004 * fbm(p, 160, 2) * (w < 3)
        return skin(p, n) if r < 4 else np.zeros(len(p), F)
    parts = earpart(E1, 1.832)
    def face(p, n, c, w):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = (w == 0).astype(F); nz = fbm(p, 34, 3) - .5; a, u, er = parts(p); er = er * k * soft(x, .070, .085); hd_ = k * (1 - er)
        m = np.maximum(soft(z + nz * .02 - .20 * (y - 1.74), .150, .190), soft(1.742 - y + nz * .01, 0, .016) * soft(z, .03, .07)); c = mix(c, lip, m * hd_ * .92); c = mix(c, lip, np.exp(-(np.hypot(x - .078, (y - 1.752) * 1.1) / .026) ** 2) * hd_ * (z > .0) * .6); c = mix(c, lip, soft(1.70 - y, 0, .04) * soft(z, .0, .04) * hd_ * .5)
        c = mix(c, cap, soft(.018 - x + nz * .01, 0, .014) * soft(z, .05, .09) * soft(.205 - z, 0, .03) * (y > 1.76) * hd_ * .65); c = mix(c, cap, soft(y + nz * .02, 1.815, 1.865) * hd_ * .7); c = mix(c, cap, soft(-z, .02, .09) * hd_ * .45)
        c = mix(c, E('5c3a2e'), er * soft(n[:, 2], .05, .35) * (1 - soft(np.abs(u), .5, .85)) * .9)
        c = mix(c, dk * 1.6, k * np.exp(-(np.hypot(x - .021, (y - 1.769) * 1.6) / .0085) ** 2) * (z > .20) * .9); c = mix(c, E('6b4a35'), k * soft(.0035 - x, 0, .003) * (z > .23) * (y < 1.758) * .8)
        s_ = np.hypot((x - e[0]) * .80, (y - e[1] + .001) * 1.12); c = mix(c, dk, k * (z > .03) * (1 - soft(s_, .0165, .0250)) * .92)
        return c * (1 + .10 * nz * k)[:, None]
    lay = comber(parts, E1, (0, 1.765, .262), (0, 1.735, .240), e, 1.760, 1.68)
    def comb(p, n, w):  # the top knot falls forward and out, the beard down
        q, ln, wd, keep, up = lay(p, n); m = (w == 1).astype(F); top = m * (p[:, 1] > 1.74); out = np.stack([p[:, 0] * 9, .15 - 3 * np.maximum(1.875 - p[:, 1], 0) * 4, np.where(p[:, 2] > -.02, 1., -1.)], 1).astype(F); q = mix(mix(q, out, top), (0, -1, .12), m * (p[:, 1] <= 1.74)); sm = soft(p[:, 2] + .5 * np.maximum(1.745 - p[:, 1], 0), .115, .150)
        return q, (ln + .014 * m) * (1 - .35 * sm), wd, np.maximum(keep, m) * (1 - .94 * sm * (1 - m)), up * (1 - sm) + .0010 * m
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1: c = face(p, n, c, w)
        elif r == 0:
            v = (w == 3) | (w == 11); pl = np.maximum(soft(np.sin(p[:, 0] * 160), .72, .88), soft(np.sin(p[:, 1] * 120), .88, .97)); c = mix(c, ve * .42, pl * v * .7); c = mix(c, E('b98a3a'), soft(np.sin(p[:, 0] * 160 + 1.5), .97, .995) * v * .6); c = mix(c, E('6f6552'), (soft(np.sin(p[:, 0] * 210 + p[:, 1] * 40), .55, .85) * ((w == 0) | (w == 2))) * .5); c = np.where((w == 1)[:, None], c * (1 + hair(p, (1, .3, 1)))[:, None], c); c = worn(p, c, v | (w == 0) | (w == 2) | (w == 4) | (w == 5) | (w == 8))
        elif r < 4: c = flesh(p, c, w)
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('9a5a22'), .64, .34, .7), c * .9)
        return c
    r_ = r
    return assemble('camel', N, body, [hdL, tuft], [jaw, teeth, straw], hand(E('553a24'), E('120e0c'), E('46301c'), 1.05), e, r, skeleton(e, (.082, 1.840, -.03), (0, 1.745, .045), (0, 1.485, -.02), (0, 1.70, 0)), detail, tint, ((-.17, 1.37, -.15), (.17, 1.98, .290)), eyes(e, r, E('d8ccaa'), None, cap, 6, 12, low=cap), coat=coated(face, comb, (0, 1)))
def hyena(N):
    fu, dk, mz, sp = E('8a765b'), E('1d1613'), E('382c25'), E('35251c'); ve, tr, rd = E('27505a'), E('28221c'), E('8a1f19'); st = E('c9c2b4')
    e, r = (.050, 1.738, .084), .0205; q, s = arms(fu, 1.10); lg, bt = legs(tr, E('1f1a18'), E('4a4440'))
    vest = torso(ve, .020, 0, 1.12) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - (.055 + np.clip(p[:, 1] - 1.05, 0, .5) * .12), -p[:, 2]), 'chest', ve, .006, '-'), ell((0, 1.56, 0), (.105, .13, .10), 'neck', ve, .01, '-'), fn(lambda p: p[:, 1] - 1.03, 'hips', ve, .006, '-')] + fr([ell((.262, 1.41, -.02), (.085, .13, .14), 'armL', ve, .012, '-')]); made(vest, cloth=1)
    stud = made(fr([ell((.095 + i * .001, 1.09 + i * .055, front(vest, .095 + i * .001, 1.09 + i * .055)), .0075, 'chest' if i > 2 else 'spine', st, .002) for i in range(6)]), .5, 1)
    ban = made([tor((0, 1.482, .002), .086, .017, 'neck', rd, .012, R=rot(x=16)), tor((0, 1.497, -.004), .080, .014, 'neck', rd, .010, R=rot(x=9, z=5)), cone((0, 1.462, .092), (0, 1.385, .118), .036, .008, 'chest', rd, .012, flat=((0, .4, 1), .34)), cone((.022, 1.462, .10), (.040, 1.415, .118), .014, .010, 'chest', rd, .008, flat=((0, .3, 1), .5)), cone((-.022, 1.465, .10), (-.052, 1.435, .108), .013, .009, 'chest', rd, .008, flat=((0, .3, 1), .5))], cloth=1)
    pec = fr([ell((.074, 1.335, .072), (.078, .052, .042), 'chest', fu, .010, R=rot(z=14)), ell((.036, 1.215, .083), (.032, .026, .022), 'chest', fu, .010), ell((.036, 1.155, .085), (.032, .026, .022), 'spine', fu, .010)])
    body = [torso(fu, -.004, .0, 1.08) + pec + cords(fu), fr(q), vest, stud, ban, fr(lg), made([tor((0, 1.005, .003), .130, .018, 'hips', dk, .004, sq=(1.08, .86))], .4) + made([box((0, 1.005, .12), (.028, .022, .008), .005, 'hips', E('b8b0a0'), .003)], .5, 1), fr(bt)] + [made(band(dk, n=2, at=.82, r=.0095), .35)]
    tan, pale, mz, dk, cap = E('86704f'), E('c2ab80'), E('2b1f1a'), E('17100e'), E('3a2a20'); e, r = (.050, 1.738, .086), .0205
    E1 = ear(tan, (.066, 1.782, -.016), (.122, 1.908, -.030), (.34, -.05, 1), [.034, .050, .058, .060, .056, .043, .010], [0, .002, .003, .002, 0, -.004, -.008], th=.0095, cup=.022)
    hdL = [cone((0, 1.43, -.03), (0, 1.66, -.012), .070, .074, 'neck', tan, .05), ell((0, 1.745, -.012), (.096, .086, .104), 'head', tan, .03), ell((0, 1.777, .040), (.060, .034, .044), 'head', tan, .035),
           cone((0, 1.712, .070), (0, 1.702, .172), .0520, .0370, 'head', tan, .026), cone((0, 1.750, .080), (0, 1.728, .186), .0235, .0195, 'head', tan, .018)] + fr([ell((.064, 1.698, .034), (.044, .044, .062), 'head', tan, .030), ell((.025, 1.686, .150), (.0245, .0250, .046), 'head', tan, .014),
           cone((.012, 1.7535, .108), (.050, 1.7660, .098), .0165, .0180, 'head', tan, .016), cone((.050, 1.7660, .098), (.084, 1.762, .036), .0180, .010, 'head', tan, .016), ell((e[0], e[1] - .002, e[2] + .010), (.0262, .0165, .022), 'head', dk, .009, '-'), cone((.030, 1.722, .176), (.060, 1.700, .104), .0025, .0020, 'head', tan, .010, '-')]
           + [cone((.076 - .003 * i, 1.690 - .021 * i, .006 - .012 * i), (.132 - .013 * i, 1.640 - .025 * i, -.036 - .012 * i), .031 - .003 * i, .003, 'head', tan, .016, flat=((.75, .3, .55), .5)) for i in range(4)] + [E1])
    mane = [cone(tuple(a), tuple(b), rr, .0022, 'head' if i < 25 else 'neck', dk * (1.8 if i % 3 == 0 else 1.2), .010, flat=((1, 0, 0), .8)) for a, b, rr, i in ridgeline([(0, 1.816, .062, 0, 1, -.35, .050), (0, 1.830, .020, 0, 1, -.5, .066), (0, 1.826, -.030, 0, 1, -.8, .066), (0, 1.798, -.080, 0, .7, -1, .058), (0, 1.745, -.108, 0, .25, -1, .050), (0, 1.690, -.092, 0, -.1, -1, .044), (0, 1.620, -.092, 0, -.4, -1, .036)], 40, .0140)]
    made(hdL + mane, cloth=1.25)
    nose = made([ell((0, 1.728, .208), (.027, .019, .018), 'head', E('0e0b0a'), .008), cone((0, 1.716, .214), (0, 1.690, .206), .006, .004, 'head', E('0e0b0a'), .006)] + fr([ell((.013, 1.724, .224), (.0060, .0048, .008), 'head', E('030303'), .002, '-')]), .75)
    fang = E('cdbb8c'); up = made(fr([cone((x, 1.674, z), (x, 1.647 + d, z + .001), .0062, .0014, 'head', fang, .002) for x, z, d in ((.020, .162, 0), (.021, .134, .004), (.022, .110, .006))]), .5); lo = made(fr([cone((x, 1.652, z), (x, 1.675, z), .0052, .0014, 'jaw', fang, .002) for x, z in ((.017, .148), (.019, .120))]), .5); gold = made([cone((.008, 1.652, .163), (.008, 1.676, .163), .0060, .002, 'jaw', E('e0a126'), .001)], .6, 1)  # with the mouth shut every tooth is inside it
    jaw = made([cone((0, 1.668, .010), (0, 1.658, .150), .047, .0260, 'jaw', mz, .02), ell((0, 1.655, .158), (.0285, .0150, .025), 'jaw', mz, .012), floor(1.663, .06), ell((0, 1.667, .110), (.016, .0065, .045), 'jaw', E('6e2a28'), .003)], cloth=1.25)
    match = [cone((.030, 1.668, .150), (.088, 1.655, .222), .0036, .0036, 'jaw', E('b08d5c'), .001), ell((.090, 1.6545, .2245), (.0062, .0062, .0062), 'jaw', E('7c1712'), .002)]; ring = made([tor((-.150, 1.834, -.022), .012, .0036, 'earR', E('c99a3a'), .001, R=rot(z=90, y=30))], .6, 1)
    def detail(p, n, w, r):
        if r == 0: return np.where((w == 0) | (w == 1), .0028 * hair(p, (1, .28, 1)) + .0012 * fbm(p, 30, 2), np.where((w == 2) | (w == 4) | (w == 5), .0085 * cloth(p), .001 * fbm(p, 60, 2)))
        if r == 1: return .0004 * fbm(p, 160, 2) * (w < 3)
        return skin(p, n) if r < 4 else np.zeros(len(p), F)
    def spots(p): g = fbm(p + (fbm(p, 70, 2) - .5)[:, None] * .008, 27, 1); return soft(g, .575, .605)
    parts = earpart(E1, 1.795)
    def face(p, n, c, w):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = (w == 0).astype(F); nz = fbm(p, 34, 3) - .5; a, u, er = parts(p); er = er * k; hd_ = k * (1 - er); nk = soft(1.665 - y, 0, .03)
        c = mix(c, pale, np.exp(-(np.hypot(x - .078, (y - 1.695) * 1.1) / .032) ** 2) * hd_ * (z > .0) * .75); c = mix(c, pale, soft(1.66 - y, 0, .03) * soft(z, -.01, .03) * hd_ * .55); c = mix(c, pale, np.exp(-(np.hypot(x - .046, y - 1.780) / .022) ** 2) * hd_ * (z > .04) * .45)
        c = mix(c, cap, spots(p * A(1, .85, 1)) * np.maximum(soft(-.004 - z, 0, .012), nk * soft(x, .018, .030)) * hd_ * .92); c = mix(c, cap, soft(.040 - x + nz * .02, 0, .03) * soft(y, 1.765, 1.80) * hd_ * .7)
        m = soft(z + nz * .02 + .30 * (1.716 - y) * (y < 1.716) - .55 * np.clip(x - .034, 0, 1), .100, .126); m = np.maximum(m, soft(.020 - x + nz * .008, 0, .012) * soft(z, .070, .10) * (y > 1.72)); c = mix(c, mz, m * hd_ * .96)
        c = mix(c, E('4a2f27') * (.55 + .6 * np.clip(a, 0, 1))[:, None], er * soft(n[:, 2], .05, .35) * (1 - soft(np.abs(u), .55, .88)) * .95); c = mix(c, tan * .75 + pale * .25, er * soft(np.abs(u), .62, .88)); c = mix(c, cap, er * soft(-n[:, 2], 0, .3) * .75)
        s_ = np.hypot((x - e[0]) * .80, (y - e[1] + .001) * 1.12); c = mix(c, dk, k * (z > .03) * (1 - soft(s_, .0170, .0260)) * .94)
        return c * (1 + .10 * nz * k)[:, None]
    lay = comber(parts, E1, (0, 1.728, .220), (0, 1.722, .206), e, 1.722, 1.645)
    def comb(p, n, w):  # the mane stands up and back
        q, ln, wd, keep, up = lay(p, n); m = (w == 1).astype(F); q = mix(q, np.stack([np.sign(p[:, 0]) * .12, .75 - .9 * soft(-p[:, 2], .04, .14), -.75 + 0 * p[:, 0]], 1).astype(F), m); return q, ln + .016 * m, wd, np.maximum(keep, m), up + .0008 * m
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1: c = face(p, n, c, w)
        elif r == 0:
            k = (w == 0) | (w == 1); h = hair(p, (1, .28, 1)); c = mix(c, E('94805e'), soft(.05 - x, 0, .05) * (w == 0) * soft(p[:, 2], .02, .06) * .35); c = mix(c, sp, spots(p) * (w == 1) * .85 + spots(p) * (w == 0) * soft(x, .05, .10) * .8); c = mix(c, dk, np.clip((x - .44) / .10, 0, 1) * (w == 1) * .75); c = np.where(k[:, None], c * (1 + h * .55)[:, None] * (.93 + .14 * fbm(p, 22, 4))[:, None], c)
            c = mix(c, E('55747b'), soft(ridge(fbm(p, 30, 3)), .4, .9) * (w == 2) * .22); se = soft(-np.abs(np.sin(p[:, 1] * 24)), -.05, -.02) * (w == 2); c = mix(c, E('94703a'), se * .5); a = np.arctan2(p[:, 0], p[:, 2]) * .085; pai = (np.hypot(np.mod(a, .024) - .012, np.mod(p[:, 1], .024) - .012) < .0042) * (w == 4); c = mix(c, E('b9a98c'), pai * .8); c = worn(p, c, (w == 2) | (w == 4) | (w == 5))
        elif r < 4: c = flesh(p, c, w)
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('d8b92e'), .60, .24), c * .9)
        return c
    r_ = r
    return assemble('hyena', N, body, [hdL, mane, nose, up, ring], [jaw, lo, gold, match], hand(E('3d2f27'), E('0c0a09'), E('30241e'), 1.05), e, r, skeleton(e, (.090, 1.79, -.015), (0, 1.67, .04), head=(0, 1.62, 0)), detail, tint, ((-.215, 1.37, -.32), (.215, 1.97, .25)), eyes(e, r, E('ddd0a4'), None, cap, 12, 18, low=cap), coat=coated(face, comb, (0, 1)))
def ear(c, base, tip, face, W, H, th=.0085, cup=.020, bone='earL', k=.018):
    """a leaf bent into a cup: base to tip, open towards face; W half widths and H bend along the way"""
    b, t = A(*base), A(*tip); L = float(np.linalg.norm(t - b)); u = (t - b) / L; w = unit(A(*face) - u * (A(*face) @ u)); v = np.cross(u, w); T = np.linspace(0, 1, len(W)); Wf, Hf = PchipInterpolator(T, W), PchipInterpolator(T, H)
    def q(p): d = p - b; return d @ u / L, d @ v, d @ w
    def f(p):
        a, x, z = q(p); s = np.clip(a, 0, 1); wd = np.maximum(Wf(s), .002).astype(F); r = x / wd; back = Hf(s).astype(F)
        z = z - cup * wd / .05 * (np.minimum(np.abs(r), 1.25) ** 2 - .45) - back; t_ = th * (1.05 - .62 * s) * (1.10 - .40 * np.minimum(np.abs(r), 1) ** 2)
        dx, dz = np.abs(x) - wd + t_ * .7, np.abs(z) - t_ * .3; e = np.hypot(np.maximum(dx, 0), np.maximum(dz, 0)) + np.minimum(np.maximum(dx, dz), 0) - t_ * .7; over = np.maximum(np.abs(a - .5) - .5, 0) * L; return np.hypot(np.maximum(e, 0), over) * .8 + np.minimum(e, 0) * .8
    pr = fn(f, bone, c, k); pr.q, pr.u, pr.v = q, u, v; pr.w = lambda s: Wf(np.clip(s, 0, 1)).astype(F); return pr
def earpart(E1, base):  # how far along the ear, how far out from its middle line, and how much of an ear a point is
    def parts(p):
        if E1 is None: z = np.zeros(len(p), F); return z, z, z
        a, x, z = E1.q(np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)); u = x / np.maximum(E1.w(a), .004); return a, u, soft(p[:, 1], base, base + .025) * (np.abs(z) < .05) * soft(1.35 - np.abs(u), 0, .25)
    return parts
def comber(parts, E1, nose, tip, e, low_, neck):  # away from the nose over the face, down the neck, up the ears
    def comb(p, n, w=None):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; a, u, er = parts(p); sg = np.sign(p[:, 0]); d = p - A(*nose); q = d / np.linalg.norm(d, axis=1, keepdims=True); low = soft(low_ - y, 0, .05) * soft(.10 - z, 0, .05); q = mix(q, (0, -1, -.25), low * .75); q = mix(q, (0, -1, -.06), soft(neck - y, 0, .04))
        if E1 is not None: ax = E1.u[None] * np.stack([sg, sg * 0 + 1, sg * 0 + 1], 1) + (E1.v[None] * np.stack([sg, sg * 0 + 1, sg * 0 + 1], 1)) * (u * .5)[:, None]; q = mix(q, 0, er) + ax * er[:, None]
        inner = er * soft(n[:, 2], -.25, .05); t = soft(.17 - z, 0, .14); ln = .0080 + .0110 * t + .010 * low; ln = mix(ln[:, None], .010, er)[:, 0] + .014 * inner * soft(.35 - a, 0, .3); wd = .0024 + .0016 * t + .0010 * low
        s = np.hypot((x - e[0]) * .80, (y - e[1]) * 1.12) + 9 * (z < .03); keep = soft(s, .0215, .0265) * soft(np.linalg.norm(p - A(*tip), axis=1), .019, .026) * (1 - inner * (1 - .45 * soft(.30 - a, 0, .15))) * (1 - er * soft(np.abs(u), .84, .92)); return q, ln, wd, keep, .0002 + .0004 * t + .0010 * low * (y > neck - .01)
    return comb
def ridgeline(pts, n, R=.0125, k=.008, seed=3):  # tufts of hair along a line over the skull: pts (x, y, z, lean x, y, z, length); each stands off its own spot
    P = np.array(pts, float); T = np.linspace(0, 1, len(P)); f = PchipInterpolator(T, P); g = np.random.default_rng(seed); o = []
    for i in range(n): q = f((i + .5) / n); d = q[3:6] / np.linalg.norm(q[3:6]); j = g.random(4) - .5; b = q[:3] + (j[0] * .016, 0, 0); L = q[6] * (1 + .55 * j[1]); o.append((b - d * .012, b + d * L + (j[2] * .022, j[3] * .012, 0), R * (1 + .4 * j[2]), i))
    return o
def coated(face, comb, only=None, jaw=True, count=60000):  # only: the layers that have hair (all, if not given); the lower jaw's lip and the inside of the mouth stay bare
    def coat(L, box, n=0):
        if not n: return groom(L, *box, comb if only is None else lambda p, n: (lambda w, q: (*q[:3], q[3] * np.isin(w, only), *q[4:]))(*(lambda w: (w, comb(p, n, w)))(paint(L, p)[1])), count, lambda p, n: face(p, n, *paint(L, p)))
        if not jaw: return None
        up = lambda p, n: soft(n[:, 1], .25, .6) * (paint(L, p)[1] == 0); one = lambda c, w: (c, np.where(w == 0, 0, 9))
        def beard(p, n): q = comb(p, n, np.zeros(len(p), int)); return (*q[:3], q[3] * (1 - up(p, n)) * (paint(L, p)[1] == 0), q[4] * .6)
        return groom(L, *box, beard, n, lambda p, n: mix(face(p, n, *one(*paint(L, p))), E('2a0d0c'), up(p, n)))
    return coat
def fennec(N):
    fu, wh, dk, pk = E('9c7347'), E('b8a482'), E('2b1d15'), E('7d4f40'); ja, sw, tr = E('3d472a'), E('231d28'), E('3b2f23'); sr = E('7a1411')
    e, r = (.050, 1.702, .080), .0222; q, s = arms(fu, 1.0, (ja, 1.55, ja * .7)); lg, bt = legs(tr, E('4a2f18'), E('1c120c'))
    jk = made(torso(ja, .024, .01, 1.05), cloth=1) + fr(s) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - (.02 + np.clip(p[:, 1] - 1.10, 0, .5) * .2), -p[:, 2]), 'chest', ja, .006, '-'), ell((0, 1.56, 0), (.10, .12, .10), 'neck', ja, .01, '-'), fn(lambda p: p[:, 1] - .975, 'hips', ja, .008, '-')]
    pk_ = made(fr([cone((.074, 1.27, .122), (.112, 1.450, .070), .009, .027, 'chest', ja * 1.15, .004, flat=((.3, 0, 1), .36)), cone((.108, 1.455, .062), (.084, 1.508, -.055), .027, .030, 'chest', ja * 1.15, .010, flat=((1, 0, .3), .42)), cone((.084, 1.508, -.055), (0, 1.518, -.092), .030, .030, 'chest', ja * 1.15, .012, flat=((0, 0, 1), .42)), box((.118, 1.265, .098), (.034, .034, .008), .004, 'chest', ja * .85, .003, R=rot(y=26)), box((.118, 1.294, .104), (.036, .012, .008), .004, 'chest', ja * .72, .002, R=rot(y=26)), box((.100, 1.08, .100), (.038, .040, .009), .005, 'spine', ja * .85, .003, R=rot(y=24)), box((.100, 1.112, .106), (.040, .012, .009), .004, 'spine', ja * .72, .002, R=rot(y=24))]), cloth=1) + made(fr([ell((.120, 1.290, .113), (.005, .005, .004), 'chest', E('a98a4a'), .001)]), .5, 1)
    sc = made([tor((0, 1.474, .002), .084, .024, 'neck', wh, .010, R=rot(x=14)), tor((0, 1.500, -.002), .076, .020, 'neck', wh, .008, R=rot(x=2, z=8)), tor((0, 1.526, .004), .068, .016, 'neck', wh, .008, R=rot(x=-6, z=-6)), cone((.026, 1.455, .104), (.050, 1.325, .134), .024, .034, 'chest', wh, .008, flat=((.1, .2, 1), .34)), cone((.004, 1.452, .108), (.016, 1.350, .134), .020, .026, 'chest', wh, .006, flat=((0, .2, 1), .34)), cone((-.024, 1.450, .106), (-.040, 1.375, .128), .022, .026, 'chest', wh, .008, flat=((-.1, .2, 1), .34))], cloth=1)
    body = [made(torso(sw, .004, .008, 1.03), cloth=1), fr(q), jk, pk_, sc, fr(lg), fr(bt), made(band(E('4a2d18'), .040, .009, .84, 2), .35)]
    # The head: few, large, quiet shapes and clear patches of colour. The coat lies on top and is combed in fur.py.
    sand, cream, dk, pk, cap = E('80603f'), E('d3c4a8'), E('1a1210'), E('74483f'), E('3d2c21'); e, r = (.0475, 1.703, .079), .0200
    E1 = ear(sand, (.052, 1.762, -.022), (.150, 2.035, -.050), (.30, -.05, 1), [.036, .047, .056, .055, .044, .026, .004], [0, .002, .003, .002, 0, -.004, -.010])
    hdL = [cone((0, 1.42, -.035), (0, 1.63, -.014), .072, .068, 'neck', sand, .04), ell((0, 1.712, -.014), (.094, .086, .102), 'head', sand, .03), ell((0, 1.742, .046), (.058, .034, .042), 'head', sand, .035),
           cone((0, 1.690, .060), (0, 1.668, .160), .047, .0295, 'head', sand, .030), cone((0, 1.716, .080), (0, 1.688, .172), .0175, .0125, 'head', sand, .016)]
    hdL += fr([ell((.060, 1.672, .026), (.040, .034, .056), 'head', sand, .030), ell((.0185, 1.657, .140), (.0200, .0175, .034), 'head', sand, .012), cone((.012, 1.7165, .102), (.048, 1.7290, .092), .0150, .0158, 'head', sand, .016), cone((.048, 1.7290, .092), (.085, 1.726, .034), .0158, .008, 'head', sand, .016),
               ell((e[0], e[1] - .002, e[2] + .010), (.0255, .0160, .022), 'head', dk, .009, '-')] + [cone((.072 - .004 * i, 1.670 - .020 * i, .010 - .012 * i), (.124 - .018 * i, 1.606 - .024 * i, -.026 - .014 * i), .030 - .003 * i, .003, 'head', sand, .016, flat=((.75, .3, .55), .5)) for i in range(4)] + [E1])
    hdL += [ell((-.158, 1.905, -.030), (.020, .0075, .05), 'earR', dk, .003, '-', R=rot(z=24))]
    made(hdL, cloth=1.25)  # keeps the game's own coarse grain off this face
    nose = made([ell((0, 1.6835, .186), (.0190, .0125, .0135), 'head', E('15100f'), .008), cone((0, 1.680, .192), (0, 1.664, .186), .0055, .0035, 'head', E('15100f'), .006)] + fr([ell((.0100, 1.6805, .1985), (.0046, .0036, .0065), 'head', E('040303'), .003, '-')]), .8)
    jaw = made([cone((0, 1.648, .000), (0, 1.6415, .148), .043, .0205, 'jaw', cream, .02), floor(1.655), ell((0, 1.652, .105), (.012, .0050, .040), 'jaw', E('6e2a28'), .003)], cloth=1.25)
    def scar(p): a, b = A(.030, 1.762), A(.074, 1.655); q = p[:, :2] - a; u = b - a; t = np.clip(q @ u / (u @ u), 0, 1); return np.exp(-((np.linalg.norm(q - t[:, None] * u, axis=1) + .0010 * np.sin(p[:, 1] * 700)) / .0034) ** 2) * (p[:, 2] > .02)
    parts = earpart(E1, 1.775)
    def face(p, n, c, w):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = (w == 0).astype(F); nz = fbm(p, 34, 3) - .5; a, u, er = parts(p); er = er * k; hd_ = k * (1 - er)
        line = 1.690 + .012 * nz - .035 * np.clip(.06 - z, 0, 1) + .30 * np.clip(x - .055, 0, 1); m = soft(line - y, -.004, .010) * hd_; m = m * np.where(z > .085, np.maximum(soft(x, .008, .022), soft(1.672 - y, 0, .006)), 1); c = mix(c, cream, m * .95)
        c = mix(c, cap, soft(y + nz * .02, 1.725, 1.775) * soft(.055 - x + nz * .02, 0, .05) * hd_ * .6); c = mix(c, cap * .8, soft(.016 - x, 0, .010) * soft(z, .09, .13) * (y > 1.672) * k * .6); c = mix(c, cap, soft(-z, 0, .08) * .45 * hd_ * (1 - m))
        c = mix(c, pk * (.55 + .6 * np.clip(a, 0, 1))[:, None], er * soft(n[:, 2], .05, .35) * (1 - soft(np.abs(u), .55, .88)) * .9); c = mix(c, sand * .7 + cream * .25, er * soft(np.abs(u), .62, .88)); c = mix(c, dk * 1.6, er * soft(a, .86, 1.) * .7)
        s = np.hypot((x - e[0]) * .80, (y - e[1] + .001) * 1.12); c = mix(c, dk, k * (z > .03) * (1 - soft(s, .0165, .0245)) * .92); c = mix(c, dk * 1.3, soft(.0052 - np.abs(x - .026 + (y - 1.69) * .55), 0, .004) * soft(1.697 - y, 0, .004) * soft(y, 1.662, 1.672) * (z > .08) * k * .7)
        return mix(c, E('9a6a5c'), scar(p) * hd_ * .95) * (1 + .10 * nz * k)[:, None]
    lay = comber(parts, E1, (0, 1.685, .200), (0, 1.680, .188), e, 1.690, 1.61)
    def comb(p, n, w=None): q = lay(p, n); return (*q[:3], q[3] * (1 - .9 * scar(p)), q[4])
    def detail(p, n, w, r):
        if r == 0: return np.where(w == 1, .0042 * hair(p, (1, .3, 1)), np.where(w == 4, .0090 * cloth(p * A(1.2, 1.5, 1.2)), np.where((w == 0) | (w == 2) | (w == 3) | (w == 5), .0088 * cloth(p), .001 * fbm(p, 60, 2))))
        return .0004 * fbm(p, 160, 2) * (w < 2) if r == 1 else skin(p, n) if r < 4 else np.zeros(len(p), F)
    def tint(p, n, c, w, r):
        if r == 1: c = face(p, n, c, w)
        elif r == 0:
            k = w == 4; a = np.arctan2(p[:, 0], p[:, 2]) * .085 * (p[:, 1] > 1.44) + p[:, 0] * (p[:, 1] <= 1.44); u, v = a + p[:, 1], a - p[:, 1]; g = .0118; chk = ((np.abs(np.mod(u, g * 2) - g) < g * .36) | (np.abs(np.mod(v, g * 2) - g) < g * .36)); c = mix(c, sr, chk * k * .92); c = np.where((w == 1)[:, None], c * (1 + hair(p, (1, .3, 1)))[:, None], c); c = mix(c, E('66704a'), soft(ridge(fbm(p, 32, 3)), .4, .9) * ((w == 2) | (w == 3)) * .28); c = worn(p, c, (w == 0) | (w == 2) | (w == 3) | (w == 4) | (w == 5))
        elif r < 4: c = flesh(p, c, w)
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('b8741f'), .70, .34), c)
        return c
    r_ = r
    return assemble('fennec', N, body, [hdL, nose], [jaw], hand(E('4a3424'), E('1c1512'), E('3b2719'), .92), e, r, skeleton(e, (.068, 1.785, -.02), (0, 1.652, .04), head=(0, 1.60, 0)), detail, tint, ((-.24, 1.37, -.15), (.24, 2.10, .240)), eyes(e, r, E('d8c9a6'), None, cap, 13, 18, low=cap), coat=coated(face, comb))
def oryx(N):  # the house guitarist, seen from far away
    wh, bk, tr, ve = E('d9cbb2'), E('2d211b'), E('352c33'), E('5c2a22'); sh = E('4c5a66'); e, r = (.058, 1.735, .075), .024; q, s = arms(wh, .95, (sh, 1.4, sh * .8)); lg, bt = legs(tr, E('3b2415'), E('17100b'))
    body = [torso(sh, 0, 0, 1), fr(q), fr(s), torso(ve, .02, 0, 1) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - .07, -p[:, 2]), 'chest', ve, .008, '-'), ell((0, 1.56, 0), (.10, .12, .10), 'neck', ve, .01, '-'), fn(lambda p: p[:, 1] - 1.0, 'hips', ve, .006, '-')] + fr([ell((.24, 1.40, -.02), (.075, .15, .13), 'armL', ve, .01, '-')]), fr(lg), fr(bt)]
    hd_ = [cone((0, 1.42, -.03), (0, 1.66, .0), .075, .072, 'neck', wh, .04), ell((0, 1.735, 0), (.088, .09, .10), 'head', wh, .03), cone((0, 1.71, .06), (0, 1.655, .175), .06, .042, 'head', wh, .04), ell((0, 1.665, .205), (.03, .024, .016), 'head', bk, .01)] + fr([cone((.08, 1.755, -.03), (.165, 1.745, -.06), .026, .008, 'earL', wh, .012, flat=((0, .3, 1), .5)), cone((.035, 1.80, -.01), (.07, 2.02, -.13), .017, .013, 'head', bk, .006), cone((.07, 2.02, -.13), (.085, 2.2, -.27), .013, .003, 'head', bk, .006), ell((e[0], e[1], e[2] + .006), .026, 'head', wh, .008, '-')])
    hat = [tor((0, 1.80, .005), .08, .035, 'head', E('5a4630'), .02, sq=(1.15, 1.3), R=rot(x=-6)), ell((0, 1.825, .0), (.085, .05, .10), 'head', E('6b5338'), .02)]; jaw = [cone((0, 1.68, .04), (0, 1.632, .155), .042, .028, 'jaw', wh, .03)]
    def detail(p, n, w, r): return folds(p, .005, 9) if r == 0 else fur(p, .003, 60)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1: k = (w == 0) & (p[:, 1] < 1.79); c = mix(c, bk, np.clip((.03 - np.abs(x - .055)) / .015, 0, 1) * k * (p[:, 1] < 1.73) * (p[:, 2] > .02) * .85); c = mix(c, bk, np.clip((.03 - x) / .012, 0, 1) * k * (p[:, 1] > 1.70) * (p[:, 2] > .05) * .85)
        if r > 3: return np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('5a3a1c'), .7, .45), c)
        return c * (.75 + .5 * fbm(p, 30, 3))[:, None]
    r_ = r; return assemble('oryx', N, body, [hd_, hat], [jaw], hand(wh, bk), e, r, skeleton(e, (.08, 1.755, -.03), (0, 1.69, .04), head=(0, 1.62, 0)), detail, tint, ((-.2, 1.37, -.30), (.2, 2.22, .24)), eyes(e, r, E('efe3c8'), None, wh * .7, 8, 4), (1500, 1400, 900, 160, 160))
if __name__ == '__main__':
    globals()[sys.argv[1]](int(sys.argv[2]) if len(sys.argv) > 2 else 2048)
