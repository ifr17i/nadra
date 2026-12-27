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
def cheek(e, col, d=.030, r=.013, tuck=0.): return [cone((e[0] + .002, e[1] - d, e[2] + .004), (e[0] + .036 - tuck, e[1] - d + .018, e[2] - .056), r, r * .5, 'head', col, .016)]
def band(c, R=.040, r=.011, at=.87, n=1): return fr([tor(tuple(EL + (WR - EL) * (at + i * .055)), R - i * .001, r, 'foreL', c, .003, R=np.stack([hs, hd, np.cross(hs, hd)], 1)) for i in range(n)])
def torso(c, off=0., belly=0., wide=1.):
    o = off; return [ell((0, .985, 0), (.135 + o, .11 + o, .105 + o), 'hips', c, .05), ell((0, 1.10, .008 + belly * .35), (.128 + o + belly * .5, .13 + o, .10 + o + belly), 'spine', c, .06), ell((0, 1.285, -.008), (.165 * wide + o, .15 + o, .112 + o), 'chest', c, .06), ell((.07, 1.325, .07), (.075 + o, .06 + o, .045 + o), 'chest', c, .04), ell((-.07, 1.325, .07), (.075 + o, .06 + o, .045 + o), 'chest', c, .04), cone((-.13 * wide, 1.425, -.02), (.13 * wide, 1.425, -.02), .052 + o, .052 + o, 'chest', c, .05), cone((0, 1.40, -.03), (0, 1.50, -.02), .075 + o * .3, .062 + o * .3, 'neck', c, .05)]
def legs(tr, boot, sole):
    return [ell((0, .955, .004), (.146, .062, .118), 'hips', tr, .04), ell((.05, .90, 0), (.10, .10, .108), 'hips', tr, .05), ell((.09, .90, 0), (.095, .11, .10), 'thighL', tr, .05), cone((.095, .88, 0), (.112, .54, .012), .086, .064, 'thighL', tr, .04), cone((.112, .52, .012), (.118, .24, -.012), .064, .062, 'shinL', tr, .03), tor((.119, .2, -.014), .052, .017, 'shinL', tr * .8, .02)], [cone((.12, .22, -.015), (.12, .09, -.02), .047, .052, 'footL', boot, .02), ell((.127, .058, .05), (.053, .05, .12), 'footL', boot, .03), ell((.127, .058, .118), (.055, .044, .062), 'footL', boot, .03), ell((.127, .016, .05), (.058, .02, .132), 'footL', sole, .003), ell((.121, .03, -.05), (.05, .034, .045), 'footL', sole, .01)]
NM, FO = 'noise fold'.split()
def folds(p, a=.004, f=9): a = a * .55; return a * np.sin((fbm(p * A(1, 2.2, 1), f, 2) * 9)) * .5 + a * .3 * fbm(p, 26, 2)
def weave(p, f=900): return .00006 * (np.sin(p[:, 0] * f + p[:, 2] * f) * np.sin(p[:, 1] * f))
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
def plume(p, rh=.021, cw=.020, R=.10):  # overlapping feathers in staggered rows: how far down its feather each point lies (0 root, 1 tip), and a number per feather
    a = np.arctan2(p[:, 0], p[:, 2] + .015) * R / cw; v = -p[:, 1] / rh; best = np.full(len(p), -1., F); idn = np.zeros(len(p), F)
    for k in (1, 0):  # the row above lies over the one below
        i = np.floor(v) - k; u = a + .5 * np.mod(i, 2); j = np.floor(u); fu = (u - j - .5) * 2; fv = (v - i) / 1.75; on = fv < 1 - .55 * np.abs(fu) ** 2.2
        if k == 1: best = np.where(on, fv, best); idn = np.where(on, np.mod(np.sin(i * 12.99 + j * 78.23) * 43758.5, 1), idn); had = on
        else: best = np.where(had, best, fv); idn = np.where(had, idn, np.mod(np.sin(i * 12.99 + j * 78.23) * 43758.5, 1))
    return np.clip(best, 0, 1).astype(F), idn.astype(F)
def bib(p): return np.maximum(soft(.085 - p[:, 2], 0, .02), soft(1.655 - p[:, 1], 0, .02))  # feathers everywhere but round the beak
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
def assemble(name, N, body, head, jaws, hnd, eye, er, bones, detail, tint, headbox, eyeL, tris=(8000, 7700, 4600, 800, 1000), coat=None):
    """The lower jaw is a mesh of its own, laid against the face: with the two in one skin the mouth could not open, it only stretched."""
    hl = [fr(l) for l in hnd]; lo, hi = (.50, .84, -.12), (.77, 1.13, .17); el, eh = EYEBOX(eye, er); ey = [fr(l) for l in eyeL]; nh = len(head); roof = E('2a0d0c')
    R = [(body, (-.66, -.02, -.24), (.66, 1.58, .27), .0062, tris[0], 1.), (head, headbox[0], headbox[1], .0036, tris[1], 1.9), (hl, lo, hi, .0014, tris[2], 1.5), (hl, *flip(lo, hi), .0014, tris[2], 1.5), (ey, el, eh, .0017, tris[3], 2.), (ey, *flip(el, eh), .0017, tris[3], 2.), (jaws, (-.13, 1.58, -.03), (.13, 1.79, .295), .0026, tris[4], 1.9)]
    def det(p, n, w, r): return detail(p, n, w + nh, 1) if r == 6 else detail(p, n, w, r)
    def tin(p, n, c, w, r):
        if r == 6: k = soft(n[:, 1], .35, .75) * (w == 0); return mix(tint(p, n, c, w + nh, 1), roof, k)
        c = tint(p, n, c, w, r); return mix(c, roof, soft(-n[:, 1], .55, .85) * (w < 2) * (p[:, 2] > .075) * soft(jaw_y(jaws, p) + .010 - p[:, 1], 0, .008)) if r == 1 else c
    return build(name, R, bones, N, det, tin, f'../../assets/{name}.bin', coat and {1: coat(head, headbox), 6: coat(jaws, R[6][1:3], 9000)})
def floor(y, up=0., z=.2): return fn(lambda p: y + (z - p[:, 2]) * up - p[:, 1], 'jaw', E('2a0d0c'), .005, '-')  # the open mouth is flat between the lips, with the tongue on it
def jaw_y(jaws, p): return np.where(field([jaws[0]], p) < .007, 9, 0).astype(F)  # where the face lies against the jaw

def falcon(N):
    fe, dk, cr, be, ce, ye = E('70503a'), E('261a13'), E('b39d7a'), E('35363c'), E('b8872a'), E('c08d30'); le, tee, tr = E('3f281b'), E('8f856f'), E('2a2d32')
    e, r = (.052, 1.722, .084), .0215; q, s = arms(fe, 1.0, (le, 1.42, le * .7)); made(s, .30, 0, .9); lg, bt = legs(tr, E('2a1c14'), E('14100d')); made(lg, cloth=1); belt = made([tor((0, 1.0, .003), .128, .017, 'hips', E('1c1410'), .004, sq=(1.08, .86))], .4) + made([box((0, 1.0, .118), (.024, .02, .008), .005, 'hips', E('b98a3a'), .003)], .5, 1)
    vest = made(torso(le, .02, 0, 1.06), .30, 0, .9) + fr(s) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - (.03 + np.clip(p[:, 1] - 1.05, 0, .5) * .17), -p[:, 2] + .01), 'chest', le, .008, '-'), ell((0, 1.56, .0), (.088, .12, .09), 'neck', le, .01, '-'), fn(lambda p: p[:, 1] - 1.015, 'hips', le, .01, '-')]
    lap = made(fr([cone((.078, 1.25, .114), (.108, 1.455, .064), .010, .028, 'chest', le * 1.25, .005, flat=((.3, 0, 1), .36)), cone((.10, 1.46, .05), (.078, 1.520, -.06), .028, .032, 'chest', le * 1.25, .010, flat=((1, 0, .3), .42)), cone((.078, 1.520, -.06), (0, 1.528, -.088), .032, .032, 'chest', le * 1.25, .012, flat=((0, 0, 1), .42))]), .35, 0, .9)
    bell = made(fr([cone((.052, 1.47, .068), (.004, 1.362, .124), .0052, .0052, 'chest', E('1c120c'), .001)]), .2) + made([ell((0, 1.345, .130), (.0150, .0165, .0150), 'chest', E('c9973a'), .001), box((0, 1.334, .144), (.010, .0018, .012), .001, 'chest', E('0c0a08'), .001, '-')], .5, 1)
    body = [made(torso(tee, 0, 0, 1.02), cloth=1), fr(q), vest, lap, fr(lg), belt, fr(bt), made(band(le * .6, .040, .009, .84, 2), .35), bell]
    crest = [cone((x, 1.792 + y, -.005 + z), (x * 1.7, 1.812 + y * 1.8 + .012 * (i % 3), -.128 + z - .012 * (i % 2)), .026, .004, 'head', dk * (1.5 if i % 3 == 0 else 1), .012, flat=((0, 1, .2), .5)) for i, (x, y, z) in enumerate([(0, .010, .02), (.024, .006, .010), (-.024, .006, .010), (.046, -.012, .0), (-.046, -.012, .0), (.064, -.036, -.01), (-.064, -.036, -.01), (.014, -.006, -.035), (-.014, -.006, -.035), (.036, -.030, -.04), (-.036, -.030, -.04), (.052, -.062, -.04), (-.052, -.062, -.04), (0, -.040, -.055), (.026, -.066, -.06), (-.026, -.066, -.06)])]
    hdL = [cone((0, 1.40, -.03), (0, 1.65, -.012), .074, .076, 'neck', cr, .05)] + fr([ell((0, 1.728, -.008), (.092, .092, .104), 'head', fe, .03), ell((.040, 1.672, .024), (.046, .046, .062), 'head', cr, .04)] + brow(e, dk * 1.4, 1.05, .001) + cheek(e, fe * .7, .029, .012) + [ell((e[0], e[1], e[2] + .009), (.027, .0195, .024), 'head', dk, .008, '-')]) + crest
    for a in range(22): t = np.radians(a * 137.5); k = a / 22; hdL += [cone((np.sin(t) * .056, 1.600 - k * .07, np.cos(t) * .058 - .015), (np.sin(t) * (.092 + k * .018), 1.530 - k * .075, np.cos(t) * (.088 + k * .012) - .015), .024, .004, 'neck', cr * (.80 if a % 3 == 0 else 1.05), .008)]
    beak = made([cone((0, 1.706, .078), (0, 1.706, .128), .037, .029, 'head', ce, .010), cone((0, 1.707, .124), (0, 1.690, .176), .0290, .0205, 'head', be, .010), cone((0, 1.690, .176), (0, 1.640, .194), .0205, .0030, 'head', be, .010)] + fr([cone((.018, 1.690, .092), (.050, 1.676, .056), .013, .007, 'head', ce * .8, .008), cone((.013, 1.678, .160), (.012, 1.664, .162), .0075, .002, 'head', be, .004), ell((.0215, 1.716, .124), (.006, .0045, .008), 'head', dk, .003, '-')]), .45)
    jaw = made([cone((0, 1.664, .060), (0, 1.664, .150), .026, .012, 'jaw', be * 1.2, .01), box((0, 1.680, .11), (.014, .006, .045), .004, 'jaw', E('5a201c'), .004, '-')] + fr([cone((.026, 1.670, .05), (.0, 1.660, .11), .010, .010, 'jaw', ce * .8, .01)]), .35)
    CR = [('f', [(.030, 1.694), (.052, 1.687), (.080, 1.696)], .0028, .0016), ('f', [(0, 1.772), (.030, 1.774), (.064, 1.788)], .0030, .0014), ('f', [(.010, 1.742), (.007, 1.766)], .0028, .0020)]
    def detail(p, n, w, r):
        if r == 0: return np.where(w == 1, .0040 * hair(p, (1, .3, 1)), np.where((w == 0) | (w == 4), .0075 * cloth(p), np.where((w == 2) | (w == 3), .0068 * cloth(p) + .0007 * fbm(p, 240, 2), .001 * fbm(p, 60, 2))))
        if r == 1: return np.where(w == 0, .0017 * plume(p)[0] * bib(p) + .002 * hair(p, (1, .4, .5), 110) + creases(p, n, CR), .0009 * fbm(p * A(1, 1, .4), 90, 2) + .0006 * np.sin(p[:, 2] * 420 + 3 * fbm(p, 40, 2)) * soft(p[:, 2], .12, .14) * (w == 1))
        return skin(p, n) if r in (2, 3) else np.zeros(len(p), F)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1:
            k = w == 0; s1 = stripe(.062, x + (1.7 - p[:, 1]) * .1, .014, .006) * (p[:, 1] < 1.70) * soft(p[:, 1], 1.585, 1.625) * (p[:, 2] > .02) * k; c = mix(c, dk, s1 * .92); top = np.clip((p[:, 1] - 1.735 + p[:, 2] * -.4) / .02, 0, 1) * k; c = mix(c, fe * .55, top * .85)
            t, q = plume(p); on = k * bib(p); c = c * (1 - .38 * on * soft(t, .62, 1.) + .10 * on * (1 - t))[:, None] * (1 + .26 * on * (q - .5))[:, None]; sp = soft(t, .40, .80) * (q > .45) * (p[:, 1] < 1.640) * on * .78; c = mix(c, dk, sp.astype(F)); rd = np.clip(1 - np.abs(np.hypot(x - e[0], p[:, 1] - e[1]) - .028) / .007, 0, 1) * k * (p[:, 2] > .06) * (p[:, 1] < e[1] + .010); c = mix(c, ye, rd * .85)
            c = np.where(w[:, None] == 0, c * (1 + .30 * creases(p, n, CR, True))[:, None], c); c = c * (.80 + .40 * fbm(p * A(1, .5, 1), 45, 3))[:, None]
        elif r == 0:
            c = np.where((w == 1)[:, None], c * (1 + hair(p, (1, .3, 1)))[:, None], c); b = (w == 1); c = mix(c, dk, soft(np.abs(np.sin((x * .7 - p[:, 1] * .7) * 110 + 2 * fbm(p, 30, 2))), .74, .88) * b * .6); ed = (w == 2) | (w == 3); c = worn(p, c, ed | (w == 0) | (w == 4)); c = mix(c, E('7a5236'), soft(ridge(fbm(p, 70, 3)), .45, .95) * ed * .22); c = mix(c, E('4d3d2a'), soft(fbm(p, 14, 3), .54, .66) * (w == 0) * .3)
        elif r < 4: c = flesh(p, c, w)
        elif r > 3: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('e39a14'), .74, .38), c * .9)
        return c
    r_ = r
    return assemble('falcon', N, body, [hdL, beak], [jaw], hand(E('4a3120'), E('0d0b0b'), E('3c2617'), 1.0), e, r, skeleton(e, (.08, 1.80, -.05), (0, 1.665, .045)), detail, tint, ((-.17, 1.37, -.22), (.17, 1.93, .245)), eyes(e, r, E('e3d6ae'), None, dk * 1.5, 13, 18, low=ye * .75))
def camel(N):
    sk, lt, dk, pk = E('a5805a'), E('bb9d74'), E('46301f'), E('6b4438'); sh, ve, tr = E('a39a84'), E('6f4718'), E('2e2631')
    e, r = (.060, 1.800, .072), .0220; q, s = arms(sk, 1.0, (sh, 1.34, sh * .85)); lg, bt = legs(tr, E('5b3418'), E('20140c'))
    vest = made(torso(ve, .02, .035, 1.0), cloth=1) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - np.clip(p[:, 1] - 1.20, 0, .5) * .36, -p[:, 2]), 'chest', ve, .006, '-'), ell((0, 1.55, 0), (.10, .13, .10), 'neck', ve, .01, '-'), fn(lambda p: p[:, 1] - 1.0 + np.clip(.06 - np.abs(p[:, 0]), 0, .1) * .5, 'hips', ve, .006, '-')] + fr([ell((.235, 1.40, -.02), (.075, .16, .13), 'armL', ve, .01, '-')])
    col = made(fr([cone((.026, 1.470, .086), (.088, 1.512, .0), .015, .022, 'neck', sh, .008, flat=((.6, 0, 1), .42)), cone((.088, 1.512, 0), (0, 1.532, -.095), .022, .022, 'neck', sh, .01, flat=((.6, 0, -1), .5)), cone((.024, 1.468, .092), (.050, 1.428, .112), .016, .004, 'chest', sh * 1.05, .006, flat=((.2, .1, 1), .36))]), cloth=1); bow = made(fr([cone((.008, 1.452, .114), (.056, 1.458, .104), .010, .026, 'neck', E('12454a'), .005, flat=((0, 0, 1), .45))]) + [ell((0, 1.453, .120), (.012, .013, .011), 'neck', E('0d3539'), .003)], cloth=1)
    but = made([ell((0, y, z), (.0095, .0095, .006), b, E('c79a3c'), .002) for y, z, b in ((1.17, .163, 'spine'), (1.11, .163, 'spine'), (1.05, .155, 'spine'))], .5, 1); chain = made([tor((.05, 1.125, .1), .055, .0035, 'spine', E('d0a03a'), .002, R=rot(x=75, z=10))], .5, 1)
    pock = made([box((.082, 1.262, .121), (.030, .0045, .008), .003, 'chest', ve * .7, .003, R=rot(y=16, z=4)), cone((.070, 1.268, .128), (.072, 1.292, .126), .010, .006, 'chest', E('12454a'), .004, flat=((0, 0, 1), .4)), cone((.088, 1.268, .124), (.094, 1.286, .120), .010, .004, 'chest', E('12454a'), .004, flat=((0, 0, 1), .4))], cloth=1)
    body = [made(torso(sh, 0, .03, .98), cloth=1), fr(q), fr(s), vest, col, bow, but, chain, fr(lg), fr(bt), made(band(E('b98e35'), .040, .0070, .88), .5, 1), pock]
    nk = [cone((0, 1.42, -.03), (0, 1.56, -.004), .066, .060, 'neck', sk, .04), cone((0, 1.56, -.004), (0, 1.75, -.004), .060, .062, 'neck', sk, .04), cone((0, 1.44, .030), (0, 1.70, .040), .026, .024, 'neck', sk, .02)] + fr([cone((.052, 1.720, -.012), (.022, 1.465, .050), .017, .013, 'neck', sk, .014)])
    hdL = nk + [ell((0, 1.812, -.010), (.080, .076, .098), 'head', sk, .03), cone((0, 1.788, .050), (0, 1.742, .196), .056, .040, 'head', sk, .03), cone((0, 1.836, .045), (0, 1.776, .205), .030, .027, 'head', sk, .020)] + fr(brow(e, sk * .50, 1., .001, tuck=.018) + cheek(e, sk * .85, .032, .014, .022) + [ell((.046, 1.752, .040), (.030, .046, .054), 'head', sk, .012), ell((.034, 1.735, .150), (.022, .032, .050), 'head', sk, .014), ell((.019, 1.728, .226), (.0235, .033, .030), 'head', lt, .010, R=rot(z=10)), ell((.025, 1.772, .222), (.015, .013, .020), 'head', sk, .010), ell((.026, 1.768, .240), (.0135, .0042, .014), 'head', dk * .5, .003, '-', R=rot(z=-38)), ell((e[0], e[1], e[2] + .009), (.027, .0195, .025), 'head', dk, .008, '-'), cone((.076, 1.842, -.030), (.132, 1.876, -.055), .022, .010, 'earL', sk, .012, flat=((0, .3, 1), .55)), ell((.108, 1.866, -.032), (.024, .010, .010), 'earL', pk, .005, '-', R=rot(z=32))]) + [box((0, 1.716, .262), (.0024, .034, .030), .002, 'head', dk, .008, '-')]
    tuft = [cone((np.cos(a) * d, 1.876 - d * .5, np.sin(a) * d - .014), (np.cos(a) * (d + .034), 1.892 - d * .60 + h, np.sin(a) * (d + .030) - .014), .021, .010, 'head', dk * (1.4 if i % 3 == 0 else 1), .012) for i, a, d, h in [(i, i * 2.4, .006 + .0030 * i, .008 * ((i * 7) % 3)) for i in range(20)]] + [cone((x, 1.876, .052), (x * 1.6, 1.850 + abs(x) * .3, .100), .015, .003, 'head', dk * k, .008) for x, k in ((-.034, 1), (-.014, 1.4), (.006, 1), (.026, 1.3), (.042, 1))]
    tuft += [cone((np.sin(i * 2.1) * .026, 1.668 - i * .0072, .056 - abs(np.sin(i * 2.1)) * .010), (np.sin(i * 2.1) * .034 + np.sin(i * 5.3) * .010, 1.668 - i * .0072 - .046 - .012 * (i % 3), .078 + (i % 2) * .006), .0135, .0025, 'neck', dk * (1.45 if i % 3 == 0 else 1.1), .007) for i in range(20)]
    jaw = [cone((0, 1.735, .045), (0, 1.700, .175), .040, .026, 'jaw', lt * .9, .03), ell((0, 1.694, .202), (.031, .019, .026), 'jaw', lt * .9, .014), floor(1.710, .17), ell((0, 1.718, .140), (.018, .0075, .050), 'jaw', E('6e2f2a'), .003)]; teeth = made([box((x, 1.708, .211), (.0068, .011, .005), .003, 'jaw', c, .002, R=rot(z=x * 200)) for x, c in ((-.016, E('b9a878')), (.0, E('b9a878')))], .4) + made([box((.016, 1.708, .211), (.0068, .011, .005), .003, 'jaw', E('d49a2a'), .002, R=rot(z=3.2))], .6, 1)
    straw = [cone((-.020, 1.712, .195), (-.092, 1.704, .262), .0036, .0036, 'jaw', E('a8915a'), .001)]
    CR = [('f', [(.034, 1.774), (.058, 1.764), (.088, 1.774)], .0030, .0022), ('f', [(.040, 1.760), (.062, 1.750), (.090, 1.762)], .0030, .0016), ('s', [(.200, 1.758), (.182, 1.742), (.176, 1.716)], .0034, .0020), ('s', [(.176, 1.756), (.160, 1.738), (.156, 1.716)], .0032, .0014), ('s', [(.096, 1.752), (.090, 1.728), (.074, 1.706)], .0036, .0020), ('f', [(0, 1.852), (.030, 1.850), (.066, 1.862)], .0030, .0016), ('f', [(0, 1.864), (.034, 1.863), (.062, 1.872)], .0030, .0012), ('f', [(.012, 1.815), (.008, 1.848)], .0030, .0022)]
    def detail(p, n, w, r):
        if r == 0: return np.where(w == 1, .0042 * hair(p, (1, .3, 1)), np.where((w == 3) | (w == 0) | (w == 2) | (w == 4) | (w == 5) | (w == 8) | (w == 11), .0064 * cloth(p), .001 * fbm(p, 60, 2)))
        if r == 1: return np.where(w <= 1, .0034 * hair(p, (1, .35, .45), 110) + creases(p, n, CR) * (w == 0) + .0010 * fbm(p, 130, 2) * soft(p[:, 2], .16, .2), 0)
        return skin(p, n) if r < 4 else np.zeros(len(p), F)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1:
            k = w == 0; soc = np.exp(-(np.hypot((x - e[0]) * .8, p[:, 1] - e[1] + .006) / .027) ** 2) * k * (p[:, 2] > .03); c = mix(c, dk, soc * .70); c = mix(c, lt, soft(p[:, 2], .17, .22) * k * .55); c = mix(c, dk, soft(p[:, 1], 1.80, 1.87) * k * soft(.09 - p[:, 2], 0, .08) * .35); c = mix(c, lt, soft(p[:, 2], .02, .07) * soft(1.70 - p[:, 1], 0, .05) * k * .35)
            c = np.where((w <= 1)[:, None], c * (1 + hair(p, (1, .35, .45), 110) * 1.1 + .32 * creases(p, n, CR, True) * k)[:, None] * (.90 + .20 * fbm(p, 30, 3))[:, None], c)
        elif r == 0:
            v = (w == 3) | (w == 11); pl = np.maximum(soft(np.sin(p[:, 0] * 160), .72, .88), soft(np.sin(p[:, 1] * 120), .88, .97)); c = mix(c, ve * .42, pl * v * .7); c = mix(c, E('b98a3a'), soft(np.sin(p[:, 0] * 160 + 1.5), .97, .995) * v * .6); c = mix(c, E('6f6552'), (soft(np.sin(p[:, 0] * 210 + p[:, 1] * 40), .55, .85) * ((w == 0) | (w == 2))) * .5); c = np.where((w == 1)[:, None], c * (1 + hair(p, (1, .3, 1)))[:, None], c); c = worn(p, c, v | (w == 0) | (w == 2) | (w == 4) | (w == 5) | (w == 8))
        elif r < 4: c = flesh(p, c, w)
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('9a5a22'), .64, .34, .7), c * .9)
        return c
    r_ = r
    return assemble('camel', N, body, [hdL, tuft], [jaw, teeth, straw], hand(E('553a24'), E('120e0c'), E('46301c'), 1.05), e, r, skeleton(e, (.082, 1.840, -.03), (0, 1.745, .045), (0, 1.485, -.02), (0, 1.70, 0)), detail, tint, ((-.17, 1.37, -.15), (.17, 1.98, .290)), eyes(e, r, E('d8ccaa'), None, sk * .62, 0, 8, low=sk * .72))
def hyena(N):
    fu, dk, mz, sp = E('8a765b'), E('1d1613'), E('382c25'), E('35251c'); ve, tr, rd = E('27505a'), E('28221c'), E('8a1f19'); st = E('c9c2b4')
    e, r = (.050, 1.738, .084), .0205; q, s = arms(fu, 1.10); lg, bt = legs(tr, E('1f1a18'), E('4a4440'))
    vest = torso(ve, .020, 0, 1.12) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - (.055 + np.clip(p[:, 1] - 1.05, 0, .5) * .12), -p[:, 2]), 'chest', ve, .006, '-'), ell((0, 1.56, 0), (.105, .13, .10), 'neck', ve, .01, '-'), fn(lambda p: p[:, 1] - 1.03, 'hips', ve, .006, '-')] + fr([ell((.262, 1.41, -.02), (.085, .13, .14), 'armL', ve, .012, '-')]); made(vest, cloth=1)
    stud = made(fr([ell((.095 + i * .001, 1.09 + i * .055, front(vest, .095 + i * .001, 1.09 + i * .055)), .0075, 'chest' if i > 2 else 'spine', st, .002) for i in range(6)]), .5, 1)
    ban = made([tor((0, 1.482, .002), .086, .017, 'neck', rd, .012, R=rot(x=16)), tor((0, 1.497, -.004), .080, .014, 'neck', rd, .010, R=rot(x=9, z=5)), cone((0, 1.462, .092), (0, 1.385, .118), .036, .008, 'chest', rd, .012, flat=((0, .4, 1), .34)), cone((.022, 1.462, .10), (.040, 1.415, .118), .014, .010, 'chest', rd, .008, flat=((0, .3, 1), .5)), cone((-.022, 1.465, .10), (-.052, 1.435, .108), .013, .009, 'chest', rd, .008, flat=((0, .3, 1), .5))], cloth=1)
    pec = fr([ell((.074, 1.335, .072), (.078, .052, .042), 'chest', fu, .010, R=rot(z=14)), ell((.036, 1.215, .083), (.032, .026, .022), 'chest', fu, .010), ell((.036, 1.155, .085), (.032, .026, .022), 'spine', fu, .010)])
    body = [torso(fu, -.004, .0, 1.08) + pec + cords(fu), fr(q), vest, stud, ban, fr(lg), made([tor((0, 1.005, .003), .130, .018, 'hips', dk, .004, sq=(1.08, .86))], .4) + made([box((0, 1.005, .12), (.028, .022, .008), .005, 'hips', E('b8b0a0'), .003)], .5, 1), fr(bt)] + [made(band(dk, n=2, at=.82, r=.0095), .35)]
    hdL = [cone((0, 1.43, -.03), (0, 1.66, -.012), .070, .074, 'neck', fu, .05), ell((0, 1.745, -.012), (.094, .084, .104), 'head', fu, .03), ell((0, 1.705, .040), (.078, .056, .070), 'head', fu, .03), cone((0, 1.712, .075), (0, 1.700, .176), .050, .036, 'head', mz, .020), cone((0, 1.748, .085), (0, 1.728, .186), .026, .020, 'head', mz * 1.2, .014)] + fr(
        [ell((.026, 1.684, .150), (.024, .026, .050), 'head', mz, .010), ell((.044, 1.688, .098), (.026, .030, .045), 'head', mz, .016)] + brow(e, fu * .40) + cheek(e, fu * .85) + [ell((.070, 1.678, .030), (.030, .034, .055), 'head', fu, .018), ell((e[0], e[1], e[2] + .008), (.026, .0185, .023), 'head', dk, .008, '-')]
        + [cone((.074 + .006 * (i % 2), 1.712 - i * .019, .004 - (i % 3) * .012), (.128 - i * .003 + .008 * (i % 2), 1.676 - i * .024, -.050 + (i % 3) * .008), .023, .003, 'head', fu * (.62 if i % 2 else .9), .010) for i in range(6)]
        + [ell((.100, 1.842, -.018), (.048, .066, .019), 'earL', fu * .8, .02, R=rot(z=-22, y=-14)), ell((.104, 1.850, .004), (.036, .053, .017), 'earL', E('4d342b'), .008, '-', R=rot(z=-22, y=-14)), cone((.088, 1.806, .004), (.106, 1.868, -.012), .006, .003, 'earL', E('4d342b'), .008)]) + [ell((.158, 1.868, -.018), (.017, .010, .03), 'earL', E('4d342b'), .003, '-', R=rot(z=25))]
    mane = [cone((sx * (.012 + .004 * (i % 3)), 1.820 - max(0, i - 5) * .024, .058 - i * .0165), (sx * (.030 - .006 * (i % 2)), 1.880 - max(0, i - 4) * .030 + (i % 3) * .010, .000 - i * .0215), .017, .003, 'head' if i < 9 else 'neck', dk * (1.5 if (i + sx) % 3 == 0 else 1), .008, flat=((1, 0, 0), .7)) for i in range(15) for sx in ((-1, 1) if i % 2 else (-.4, .5))]
    nose = made([ell((0, 1.728, .208), (.027, .019, .018), 'head', E('0e0b0a'), .008), cone((0, 1.716, .214), (0, 1.690, .206), .006, .004, 'head', E('0e0b0a'), .006)] + fr([ell((.013, 1.724, .224), (.0060, .0048, .008), 'head', E('030303'), .002, '-')]), .75)
    fang = E('cdbb8c'); up = made(fr([cone((x, 1.674, z), (x, 1.647 + d, z + .001), .0062, .0014, 'head', fang, .002) for x, z, d in ((.020, .162, 0), (.021, .134, .004), (.022, .110, .006))]), .5); lo = made(fr([cone((x, 1.652, z), (x, 1.675, z), .0052, .0014, 'jaw', fang, .002) for x, z in ((.017, .148), (.019, .120))]), .5); gold = made([cone((.008, 1.652, .163), (.008, 1.676, .163), .0060, .002, 'jaw', E('e0a126'), .001)], .6, 1)  # with the mouth shut every tooth is inside it
    jaw = [cone((0, 1.668, .040), (0, 1.658, .152), .044, .026, 'jaw', mz * 1.05, .02), ell((0, 1.654, .162), (.029, .015, .025), 'jaw', mz * 1.15, .012), floor(1.663, .06), ell((0, 1.667, .110), (.016, .0065, .045), 'jaw', E('6e2a28'), .003)]
    match = [cone((.030, 1.668, .150), (.088, 1.655, .222), .0036, .0036, 'jaw', E('b08d5c'), .001), ell((.090, 1.6545, .2245), (.0062, .0062, .0062), 'jaw', E('7c1712'), .002)]; ring = made([tor((-.150, 1.838, -.012), .012, .0036, 'earR', E('c99a3a'), .001, R=rot(z=90, y=30))], .6, 1)
    CR = [('f', [(.026, 1.713), (.048, 1.704), (.078, 1.711)], .0030, .0020), ('f', [(.034, 1.700), (.056, 1.691), (.084, 1.700)], .0030, .0014), ('s', [(.104, 1.742), (.122, 1.722), (.116, 1.698)], .0034, .0022), ('s', [(.122, 1.742), (.140, 1.722), (.135, 1.700)], .0032, .0022), ('s', [(.140, 1.738), (.156, 1.721), (.152, 1.704)], .0028, .0018), ('s', [(.086, 1.706), (.076, 1.676), (.056, 1.652)], .0040, .0026), ('f', [(0, 1.789), (.030, 1.786), (.070, 1.802)], .0030, .0016), ('f', [(0, 1.803), (.034, 1.802), (.066, 1.815)], .0030, .0013), ('f', [(.011, 1.752), (.008, 1.786)], .0030, .0022)]
    def detail(p, n, w, r):
        if r == 0: return np.where((w == 0) | (w == 1), .0045 * hair(p, (1, .28, 1)) + .0012 * fbm(p, 30, 2), np.where((w == 2) | (w == 4) | (w == 5), .0085 * cloth(p), .001 * fbm(p, 60, 2)))
        if r == 1: return np.where(w <= 1, .0036 * hair(p, (1, .35, .4), 120) * soft(.20 - p[:, 2], 0, .08) + creases(p, n, CR) * (w == 0), np.where(w == 5, creases(p, n, CR[5:6]) + .0008 * fbm(p, 120, 2), 0))
        return skin(p, n) if r < 4 else np.zeros(len(p), F)
    def spots(p): g = fbm(p + (fbm(p, 70, 2) - .5)[:, None] * .008, 27, 1); return soft(g, .575, .605)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1: k = w == 0; h = hair(p, (1, .35, .4), 120); bk = (p[:, 2] < .05) * k; c = mix(c, sp, spots(p) * bk * .85); c = mix(c, E('9a8360'), np.exp(-(np.hypot(x - .072, p[:, 1] - 1.700) / .020) ** 2) * k * .45); soc = np.exp(-(np.hypot((x - e[0]) * .8, p[:, 1] - e[1] + .006) / .026) ** 2) * k * (p[:, 2] > .03); c = mix(c, dk, soc * .72); c = np.where((w <= 1)[:, None], c * (1 + h * 1.15 + .32 * creases(p, n, CR, True) * k)[:, None] * (.84 + .32 * fbm(p, 26, 3))[:, None], c)
        elif r == 0:
            k = (w == 0) | (w == 1); h = hair(p, (1, .28, 1)); c = mix(c, E('94805e'), soft(.05 - x, 0, .05) * (w == 0) * soft(p[:, 2], .02, .06) * .35); c = mix(c, sp, spots(p) * (w == 1) * .85 + spots(p) * (w == 0) * soft(x, .05, .10) * .8); c = mix(c, dk, np.clip((x - .44) / .10, 0, 1) * (w == 1) * .75); c = np.where(k[:, None], c * (1 + h * 1.1)[:, None] * (.84 + .32 * fbm(p, 22, 4))[:, None], c)
            c = mix(c, E('55747b'), soft(ridge(fbm(p, 30, 3)), .4, .9) * (w == 2) * .22); se = soft(-np.abs(np.sin(p[:, 1] * 24)), -.05, -.02) * (w == 2); c = mix(c, E('94703a'), se * .5); a = np.arctan2(p[:, 0], p[:, 2]) * .085; pai = (np.hypot(np.mod(a, .024) - .012, np.mod(p[:, 1], .024) - .012) < .0042) * (w == 4); c = mix(c, E('b9a98c'), pai * .8); c = worn(p, c, (w == 2) | (w == 4) | (w == 5))
        elif r < 4: c = flesh(p, c, w)
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('d8b92e'), .60, .24), c * .9)
        return c
    r_ = r
    return assemble('hyena', N, body, [hdL, mane, nose, up, ring], [jaw, lo, gold, match], hand(E('3d2f27'), E('0c0a09'), E('30241e'), 1.05), e, r, skeleton(e, (.090, 1.79, -.015), (0, 1.67, .04), head=(0, 1.62, 0)), detail, tint, ((-.19, 1.37, -.32), (.19, 1.97, .25)), eyes(e, r, E('e6dcae'), None, E('3a2c22'), 9, 18, low=fu * .66))
def ear(c, base, tip, face, W, H, th=.0085, cup=.020, bone='earL', k=.018):
    """a leaf bent into a cup: base to tip, open towards face; W half widths and H bend along the way"""
    b, t = A(*base), A(*tip); L = float(np.linalg.norm(t - b)); u = (t - b) / L; w = unit(A(*face) - u * (A(*face) @ u)); v = np.cross(u, w); T = np.linspace(0, 1, len(W)); Wf, Hf = PchipInterpolator(T, W), PchipInterpolator(T, H)
    def q(p): d = p - b; return d @ u / L, d @ v, d @ w
    def f(p):
        a, x, z = q(p); s = np.clip(a, 0, 1); wd = np.maximum(Wf(s), .002).astype(F); r = x / wd; back = Hf(s).astype(F)
        z = z - cup * wd / .05 * (np.minimum(np.abs(r), 1.25) ** 2 - .45) - back; t_ = th * (1.05 - .62 * s) * (1.10 - .40 * np.minimum(np.abs(r), 1) ** 2)
        dx, dz = np.abs(x) - wd + t_ * .7, np.abs(z) - t_ * .3; e = np.hypot(np.maximum(dx, 0), np.maximum(dz, 0)) + np.minimum(np.maximum(dx, dz), 0) - t_ * .7; over = np.maximum(np.abs(a - .5) - .5, 0) * L; return np.hypot(np.maximum(e, 0), over) * .8 + np.minimum(e, 0) * .8
    pr = fn(f, bone, c, k); pr.q, pr.u, pr.v = q, u, v; pr.w = lambda s: Wf(np.clip(s, 0, 1)).astype(F); return pr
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
    def parts(p):  # how far along the ear, how far out from its middle line, and how much of an ear this point is
        a, x, z = E1.q(np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)); u = x / np.maximum(E1.w(a), .004); return a, u, soft(p[:, 1], 1.775, 1.80) * (np.abs(z) < .05) * soft(1.35 - np.abs(u), 0, .25)
    def face(p, n, c, w):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = (w == 0).astype(F); nz = fbm(p, 34, 3) - .5; a, u, er = parts(p); er = er * k; hd_ = k * (1 - er)
        line = 1.690 + .012 * nz - .035 * np.clip(.06 - z, 0, 1) + .30 * np.clip(x - .055, 0, 1); m = soft(line - y, -.004, .010) * hd_; m = m * np.where(z > .085, np.maximum(soft(x, .008, .022), soft(1.672 - y, 0, .006)), 1); c = mix(c, cream, m * .95)
        c = mix(c, cap, soft(y + nz * .02, 1.725, 1.775) * soft(.055 - x + nz * .02, 0, .05) * hd_ * .6); c = mix(c, cap * .8, soft(.016 - x, 0, .010) * soft(z, .09, .13) * (y > 1.672) * k * .6); c = mix(c, cap, soft(-z, 0, .08) * .45 * hd_ * (1 - m))
        c = mix(c, pk * (.55 + .6 * np.clip(a, 0, 1))[:, None], er * soft(n[:, 2], .05, .35) * (1 - soft(np.abs(u), .55, .88)) * .9); c = mix(c, sand * .7 + cream * .25, er * soft(np.abs(u), .62, .88)); c = mix(c, dk * 1.6, er * soft(a, .86, 1.) * .7)
        s = np.hypot((x - e[0]) * .80, (y - e[1] + .001) * 1.12); c = mix(c, dk, k * (z > .03) * (1 - soft(s, .0165, .0245)) * .92); c = mix(c, dk * 1.3, soft(.0052 - np.abs(x - .026 + (y - 1.69) * .55), 0, .004) * soft(1.697 - y, 0, .004) * soft(y, 1.662, 1.672) * (z > .08) * k * .7)
        return mix(c, E('9a6a5c'), scar(p) * hd_ * .95) * (1 + .10 * nz * k)[:, None]
    def comb(p, n):  # away from the nose over the face, down the neck, up the ears
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; a, u, er = parts(p); sg = np.sign(p[:, 0]); d = p - A(0, 1.685, .200); q = d / np.linalg.norm(d, axis=1, keepdims=True); low = soft(1.690 - y, 0, .05) * soft(.10 - z, 0, .05); q = mix(q, (0, -1, -.25), low * .75); q = mix(q, (0, -1, -.06), soft(1.61 - y, 0, .04))
        ax = E1.u[None] * np.stack([sg, sg * 0 + 1, sg * 0 + 1], 1) + (E1.v[None] * np.stack([sg, sg * 0 + 1, sg * 0 + 1], 1)) * (u * .5)[:, None]; q = mix(q, 0, er) + ax * er[:, None]; inner = er * soft(n[:, 2], -.25, .05)
        t = soft(.17 - z, 0, .14); ln = .0080 + .0110 * t + .010 * low; ln = mix(ln[:, None], .010, er)[:, 0] + .014 * inner * soft(.35 - a, 0, .3); wd = .0024 + .0016 * t + .0010 * low
        s = np.hypot((x - e[0]) * .80, (y - e[1]) * 1.12) + 9 * (z < .03); keep = soft(s, .0215, .0265) * soft(np.linalg.norm(p - A(0, 1.680, .188), axis=1), .019, .026) * (1 - inner * (1 - .45 * soft(.30 - a, 0, .15))) * (1 - .9 * scar(p)) * (1 - er * soft(np.abs(u), .84, .92)); return q, ln, wd, keep, .0002 + .0004 * t + .0010 * low * (y > 1.60)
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
    def coat(L, box, n=60000):
        if n > 9000: return groom(L, *box, comb, n, lambda p, n: face(p, n, *paint(L, p)))
        up = lambda n: soft(n[:, 1], .25, .6)  # the lower jaw: no coat on the lip and inside the mouth
        def beard(p, n): q = comb(p, n); return (*q[:3], q[3] * (1 - up(n)), q[4] * .6)
        return groom(L, *box, beard, n, lambda p, n: mix(face(p, n, *paint(L, p)), E('2a0d0c'), up(n)))
    r_ = r
    return assemble('fennec', N, body, [hdL, nose], [jaw], hand(E('4a3424'), E('1c1512'), E('3b2719'), .92), e, r, skeleton(e, (.068, 1.785, -.02), (0, 1.652, .04), head=(0, 1.60, 0)), detail, tint, ((-.24, 1.37, -.15), (.24, 2.10, .240)), eyes(e, r, E('d8c9a6'), None, cap, 13, 18, low=cap), coat=coat)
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
