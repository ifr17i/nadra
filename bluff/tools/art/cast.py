# The four regulars: Saqr the falcon, Humps the camel, Giggles the hyena, Dune the fennec. python3 cast.py <name> [texture size]
from sdf import *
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
def arms(col, bulk=1., sleeve=None):  # sleeve: (colour, how far down 0..2, cuff colour)
    m = lambda a, b, t: tuple(a + (b - a) * t); q = [ell(SH + A(.012, .0, 0), (.062 * bulk, .066 * bulk, .062 * bulk), 'armL', col, .04), cone(m(SH, EL, .1), m(SH, EL, .5), .05 * bulk, .052 * bulk, 'armL', col, .03), cone(m(SH, EL, .5), EL, .05 * bulk, .038, 'armL', col, .03), cone(EL, m(EL, WR, .35), .041, .048 * bulk, 'foreL', col, .03), cone(m(EL, WR, .35), WR, .047 * bulk, .034, 'foreL', col, .03)]
    s = []
    if sleeve:
        c, d, cf = sleeve; s += [ell(SH + A(.01, 0, 0), (.072 * bulk, .075 * bulk, .072 * bulk), 'armL', c, .04), cone(SH, m(SH, EL, min(d, 1) * .98), .062 * bulk, .058 * bulk, 'armL', c, .03)]; e = m(SH, EL, min(d, 1))
        if d > 1: t = d - 1; s += [cone(EL, m(EL, WR, t * .5), .054, .054 * bulk, 'foreL', c, .02), cone(m(EL, WR, t * .5), m(EL, WR, t), .053 * bulk, .046, 'foreL', c, .02)]; e = m(EL, WR, t)
        dr = unit(EL - SH) if d <= 1 else unit(WR - EL); s += [cone(tuple(A(*e) - dr * .018), tuple(A(*e) + dr * .012), .062 if d <= 1 else .052, .062 if d <= 1 else .052, 'armL' if d <= 1 else 'foreL', cf, .004), fn((lambda e, dr: lambda p: np.maximum(np.linalg.norm(p - e, axis=1) - .12, -((p - e) @ dr) + .006))(A(*e), dr), 'foreL', cf, .006, '-')]
    return q, s
def band(c, R=.040, r=.011, at=.87, n=1): return fr([tor(tuple(EL + (WR - EL) * (at + i * .055)), R - i * .001, r, 'foreL', c, .003, R=np.stack([hs, hd, np.cross(hs, hd)], 1)) for i in range(n)])
def torso(c, off=0., belly=0., wide=1.):
    o = off; return [ell((0, .985, 0), (.135 + o, .11 + o, .105 + o), 'hips', c, .05), ell((0, 1.10, .008 + belly * .35), (.128 + o + belly * .5, .13 + o, .10 + o + belly), 'spine', c, .06), ell((0, 1.285, -.008), (.165 * wide + o, .15 + o, .112 + o), 'chest', c, .06), ell((.07, 1.325, .07), (.075 + o, .06 + o, .045 + o), 'chest', c, .04), ell((-.07, 1.325, .07), (.075 + o, .06 + o, .045 + o), 'chest', c, .04), cone((-.13 * wide, 1.425, -.02), (.13 * wide, 1.425, -.02), .052 + o, .052 + o, 'chest', c, .05), cone((0, 1.40, -.03), (0, 1.50, -.02), .075 + o * .3, .062 + o * .3, 'neck', c, .05)]
def legs(tr, boot, sole):
    return [ell((0, .955, .004), (.146, .062, .118), 'hips', tr, .04), ell((.05, .90, 0), (.10, .10, .108), 'hips', tr, .05), ell((.09, .90, 0), (.095, .11, .10), 'thighL', tr, .05), cone((.095, .88, 0), (.112, .54, .012), .086, .064, 'thighL', tr, .04), cone((.112, .52, .012), (.118, .24, -.012), .064, .062, 'shinL', tr, .03), tor((.119, .2, -.014), .052, .017, 'shinL', tr * .8, .02)], [cone((.12, .22, -.015), (.12, .09, -.02), .047, .052, 'footL', boot, .02), ell((.127, .058, .05), (.053, .05, .12), 'footL', boot, .03), ell((.127, .058, .118), (.055, .044, .062), 'footL', boot, .03), ell((.127, .016, .05), (.058, .02, .132), 'footL', sole, .003), ell((.121, .03, -.05), (.05, .034, .045), 'footL', sole, .01)]
NM, FO = 'noise fold'.split()
def folds(p, a=.004, f=9): a = a * .55; return a * np.sin((fbm(p * A(1, 2.2, 1), f, 2) * 9)) * .5 + a * .3 * fbm(p, 26, 2)
def weave(p, f=900): return .00006 * (np.sin(p[:, 0] * f + p[:, 2] * f) * np.sin(p[:, 1] * f))
def fur(p, a=.0022, f=70): return a * .28 * fbm(p * A(1, .22, 1), f, 2) + a * .5 * fbm(p, 22, 2)  # soft coat: long shallow strands over broad lumps
def plume(p, rh=.021, cw=.020, R=.10):  # overlapping feathers in staggered rows: how far down its feather each point lies (0 root, 1 tip), and a number per feather
    a = np.arctan2(p[:, 0], p[:, 2] + .015) * R / cw; v = -p[:, 1] / rh; best = np.full(len(p), -1., F); idn = np.zeros(len(p), F)
    for k in (1, 0):  # the row above lies over the one below
        i = np.floor(v) - k; u = a + .5 * np.mod(i, 2); j = np.floor(u); fu = (u - j - .5) * 2; fv = (v - i) / 1.75; on = fv < 1 - .55 * np.abs(fu) ** 2.2
        if k == 1: best = np.where(on, fv, best); idn = np.where(on, np.mod(np.sin(i * 12.99 + j * 78.23) * 43758.5, 1), idn); had = on
        else: best = np.where(had, best, fv); idn = np.where(had, idn, np.mod(np.sin(i * 12.99 + j * 78.23) * 43758.5, 1))
    return np.clip(best, 0, 1).astype(F), idn.astype(F)
def bib(p): return np.maximum(soft(.085 - p[:, 2], 0, .02), soft(1.655 - p[:, 1], 0, .02))  # feathers everywhere but round the beak
def eyes(e, r, white, iris, lid, half, tilt, look=(0, 0)):  # eyeball and a heavy upper lid
    return [[ell(e, r, 'eyeL', white)], [shell(e, r + .0042, .0026, 'lidL', lid, lambda q: -q[:, 1], .002, rot(z=tilt) @ rot(x=-half))], [shell(e, r + .0036, .0022, 'head', lid * .9, lambda q: q[:, 1] + r * .55, .002, rot(z=tilt * .5))]]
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
def assemble(name, N, body, head, hnd, eye, er, bones, detail, tint, headbox, eyeL, tris=(8000, 8600, 4600, 800)):
    hl = [fr(l) for l in hnd]; lo, hi = (.50, .84, -.12), (.77, 1.13, .17); el, eh = EYEBOX(eye, er); ey = [fr(l) for l in eyeL]
    R = [(body, (-.66, -.02, -.24), (.66, 1.58, .27), .0062, tris[0], 1.), (head, headbox[0], headbox[1], .0036, tris[1], 1.9), (hl, lo, hi, .0014, tris[2], 1.5), (hl, *flip(lo, hi), .0014, tris[2], 1.5), (ey, el, eh, .0017, tris[3], 2.), (ey, *flip(el, eh), .0017, tris[3], 2.)]
    return build(name, R, bones, N, detail, tint, f'../../assets/{name}.bin')

def falcon(N):
    fe, dk, cr, be, ce, ye = E('8a5f3c'), E('3a271c'), E('e6d2ae'), E('3b3a40'), E('e8b13a'), E('d9a441'); le, tee, tr = E('4a2c1e'), E('d8cbb0'), E('2f3338')
    e, r = (.053, 1.719, .090), .0235; q, s = arms(fe, 1.02, (le, 1.42, le * .7)); lg, bt = legs(tr, E('2a1c14'), E('14100d')); belt = [tor((0, 1.0, .003), .128, .017, 'hips', E('1c1410'), .004, sq=(1.08, .86)), box((0, 1.0, .118), (.024, .02, .008), .005, 'hips', E('b98a3a'), .003)]
    vest = torso(le, .02, 0, 1.06) + fr(s) + [fn(lambda p: np.maximum(np.maximum(np.abs(p[:, 0]) - (.035 + np.clip(p[:, 1] - 1.05, 0, .5) * .16), -p[:, 2] + .0), 0) if False else np.maximum(np.abs(p[:, 0]) - (.03 + np.clip(p[:, 1] - 1.05, 0, .5) * .17), -p[:, 2] + .01), 'chest', le, .008, '-'), ell((0, 1.56, .0), (.088, .12, .09), 'neck', le, .01, '-'), fn(lambda p: p[:, 1] - 1.0, 'hips', le, .01, '-') if False else fn(lambda p: p[:, 1] - 1.015, 'hips', le, .01, '-')]
    lap = fr([cone((.082, 1.27, .112), (.105, 1.455, .062), .012, .024, 'chest', le * 1.15, .008, flat=((.3, 0, 1), .45)), cone((.10, 1.46, .05), (.075, 1.515, -.06), .026, .03, 'chest', le * 1.15, .015, flat=((1, 0, .3), .5)), cone((.07, 1.515, -.06), (0, 1.52, -.085), .03, .03, 'chest', le * 1.15, .015, flat=((0, 0, 1), .5))])
    body = [torso(tee, 0, 0, 1.02), fr(q), vest, lap, fr(lg), belt, fr(bt), band(le * .6, .040, .009, .84, 2)]
    crest = [cone((x, 1.795 + y, -.01 + z), (x * 1.5, 1.81 + y * 1.6, -.135 + z), .036, .010, 'head', dk, .022, flat=((0, 1, .2), .5)) for x, y, z in ((0, .012, .02), (.03, .004, .0), (-.03, .004, .0), (.055, -.025, -.01), (-.055, -.025, -.01), (.02, -.01, -.045), (-.02, -.01, -.045), (.045, -.05, -.04), (-.045, -.05, -.04), (0, -.04, -.055))]
    hdL = fr([ell((0, 1.715, 0), (.103, .112, .115), 'head', fe, .03), ell((.052, 1.66, .035), (.062, .06, .066), 'head', cr, .035), cone((.006, 1.734, .112), (.092, 1.763, .062), .024, .015, 'head', fe * .52, .017), cone((.050, 1.690, .098), (.098, 1.700, .045), .012, .010, 'head', fe * .8, .014), ell((.055, 1.719, .098), (.030, .021, .026), 'head', dk, .008, '-'), cone((0, 1.40, -.03), (0, 1.62, -.012), .082, .078, 'neck', cr, .05), cone((.045, 1.615, .02), (.04, 1.50, .045), .05, .03, 'neck', cr, .03)]) + crest
    for a in range(9): t = np.radians(a * 40 + 20); hdL += [cone((np.sin(t) * .07, 1.565, np.cos(t) * .07 - .015), (np.sin(t) * .115, 1.475, np.cos(t) * .10 - .015), .034, .008, 'neck', cr if abs(a - 4) > 2 or 1 else fe, .016)]
    beak = [cone((0, 1.70, .085), (0, 1.698, .165), .043, .031, 'head', ce, .012), cone((0, 1.699, .16), (0, 1.668, .205), .030, .017, 'head', be, .014), cone((0, 1.668, .205), (0, 1.622, .203), .017, .003, 'head', be, .008)] + fr([cone((.012, 1.685, .10), (.046, 1.668, .07), .02, .012, 'head', ce, .01), ell((.022, 1.712, .158), (.006, .005, .009), 'head', dk, .003, '-')])
    jaw = [cone((0, 1.655, .075), (0, 1.645, .165), .034, .015, 'jaw', be * 1.2, .01)] + fr([cone((.03, 1.662, .06), (.0, 1.652, .12), .012, .012, 'jaw', ce, .01)])
    def detail(p, n, w, r): 
        if r == 0: return np.where(w == 1, fur(p, .003, 45), np.where((w == 2) | (w == 3), .002 * fbm(p, 60, 3) + folds(p, .005, 8) + .0006 * fbm(p, 260, 2), folds(p, .005, 9)))
        if r == 1: return np.where(w == 0, .0011 * plume(p)[0] * bib(p) + fur(p, .002, 60), .0004 * fbm(p, 60, 2))
        return skin(p, n) if r in (2, 3) else np.zeros(len(p), F)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1:
            k = w == 0; s1 = stripe(.062, x + (1.7 - p[:, 1]) * .1, .013, .008) * (p[:, 1] < 1.70) * soft(p[:, 1], 1.575, 1.625) * (p[:, 2] > .02) * k; c = mix(c, dk, s1); top = np.clip((p[:, 1] - 1.735 + p[:, 2] * -.4) / .02, 0, 1) * k; c = mix(c, fe * .62, top * .8)
            t, q = plume(p); on = k * bib(p); c = c * (1 - .20 * on * soft(t, .62, 1.) + .07 * on * (1 - t))[:, None] * (1 + .12 * on * (q - .5))[:, None]; sp = soft(t, .45, .85) * (q > .55) * (p[:, 1] < 1.625) * on * .62; c = mix(c, dk, sp.astype(F)); rd = np.clip(1 - np.abs(np.hypot(x - e[0], p[:, 1] - e[1]) - .031) / .008, 0, 1) * k * (p[:, 2] > .06); c = mix(c, ye, rd)
            c = c * (0.91 + 0.18 * fbm(p * A(1, .4, 1), 60, 3))[:, None]
        elif r == 0: c = c * (0.85 + 0.30 * fbm(p, 24, 4))[:, None]; b = (w == 1); c = mix(c, dk, soft(np.abs(np.sin((x * .7 - p[:, 1] * .7) * 110)), .74, .86) * b * .55); ed = (w == 2) | (w == 3); c = mix(c, E('8a5a3a'), soft(fbm(p, 55, 3), .55, .80) * ed * .25)
        elif r < 4: c = flesh(p, c, w)
        elif r > 3: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('f0a818'), .74, .40), c)
        return c
    r_ = r
    return assemble('falcon', N, body, [hdL, beak, jaw], hand(E('58361d'), E('0d0b0b'), E('4c2f1a'), 1.0), e, r, skeleton(e, (.08, 1.80, -.05), (0, 1.665, .045)), detail, tint, ((-.17, 1.37, -.22), (.17, 1.93, .245)), eyes(e, r, E('f4e7c2'), None, dk * 1.3, 13, 16))

def camel(N):
    sk, lt, dk, pk = E('b98a55'), E('d9b27c'), E('6d4a2c'), E('8f5f4d'); sh, ve, tr = E('ddd3bd'), E('b5791f'), E('3a2f3d')
    e, r = (.065, 1.796, .078), .0240; q, s = arms(sk, .98, (sh, 1.34, sh * .92)); lg, bt = legs(tr, E('5b3418'), E('20140c'))
    vest = torso(ve, .02, .035, 1.0) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - np.clip(p[:, 1] - 1.20, 0, .5) * .36, -p[:, 2]), 'chest', ve, .006, '-'), ell((0, 1.55, 0), (.10, .13, .10), 'neck', ve, .01, '-'), fn(lambda p: p[:, 1] - 1.0 + np.clip(.06 - np.abs(p[:, 0]), 0, .1) * .5, 'hips', ve, .006, '-')] + fr([ell((.235, 1.40, -.02), (.075, .16, .13), 'armL', ve, .01, '-')])
    col = fr([cone((.03, 1.475, .082), (.092, 1.51, .0), .017, .02, 'neck', sh, .01, flat=((.6, 0, 1), .5)), cone((.092, 1.51, 0), (0, 1.53, -.095), .02, .02, 'neck', sh, .01)]); bow = fr([cone((.008, 1.462, .112), (.058, 1.468, .10), .011, .03, 'neck', E('17636a'), .006, flat=((0, 0, 1), .5))]) + [ell((0, 1.463, .118), (.014, .015, .012), 'neck', E('124a50'), .004)]
    but = [ell((0, y, z), (.0095, .0095, .006), b, E('e2b64a'), .002) for y, z, b in ((1.17, .163, 'spine'), (1.11, .163, 'spine'), (1.05, .155, 'spine'))]; chain = fr([]) + [tor((.05, 1.125, .1), .055, .0035, 'spine', E('e0b040'), .002, R=rot(x=75, z=10))]
    body = [torso(sh, 0, .03, .98), fr(q), fr(s), vest, col, bow, but, chain, fr(lg), fr(bt), band(E('d9a93c'), .040, .0075, .88)]
    nk = [cone((0, 1.42, -.03), (0, 1.56, .0), .074, .066, 'neck', sk, .04), cone((0, 1.56, 0), (0, 1.74, .0), .066, .068, 'neck', sk, .04)]
    hdL = nk + [ell((0, 1.80, -.005), (.088, .088, .105), 'head', sk, .03), cone((0, 1.775, .06), (0, 1.735, .20), .068, .056, 'head', sk, .04), ell((0, 1.805, .07), (.045, .04, .08), 'head', sk, .03)] + fr([cone((.018, 1.818, .106), (.093, 1.815, .066), .023, .015, 'head', sk * .68, .016), cone((.046, 1.768, .104), (.094, 1.772, .058), .013, .011, 'head', sk * .85, .012), cone((.062, 1.76, .085), (.045, 1.72, .19), .020, .014, 'head', sk, .025), ell((.024, 1.722, .243), (.034, .036, .032), 'head', lt, .012), ell((.045, 1.745, .165), (.03, .035, .05), 'head', sk, .03), ell((e[0], e[1], e[2] + .010), (.029, .021, .026), 'head', dk, .008, '-'), cone((.086, 1.835, -.03), (.142, 1.865, -.05), .024, .014, 'earL', sk, .012, flat=((0, .3, 1), .6)), ell((.118, 1.853, -.028), (.02, .01, .01), 'earL', pk, .006, '-'), cone((.024, 1.764, .262), (.036, 1.752, .25), .005, .005, 'head', dk, .004, '-')]) + [box((0, 1.715, .28), (.0022, .035, .03), .002, 'head', lt, .008, '-')]
    tuft = [cone((np.cos(a) * d, 1.872 - d * .5, np.sin(a) * d - .012), (np.cos(a) * (d + .032), 1.893 - d * .5 + h, np.sin(a) * (d + .03) - .012), .028, .013, 'head', dk, .024) for a, d, h in [(i * 2.4, .008 + .0042 * i, .006 * ((i * 7) % 3)) for i in range(12)]] + [cone((.0, 1.885, .06), (.014, 1.868, .115), .02, .006, 'head', dk, .014), cone((.022, 1.88, .05), (.045, 1.86, .095), .018, .005, 'head', dk, .014)]
    jaw = [cone((0, 1.735, .05), (0, 1.688, .185), .046, .035, 'jaw', lt, .03), ell((0, 1.688, .205), (.036, .024, .028), 'jaw', lt, .02)]; teeth = [box((x, 1.704, .226), (.0075, .012, .005), .003, 'jaw', c, .002, R=rot(z=x * 200)) for x, c in ((-.017, E('e9dcb8')), (.0, E('e9dcb8')), (.017, E('f0b429')))]
    def detail(p, n, w, r):
        if r == 0: return np.where((w == 1), fur(p), np.where(w == 3, .0012 * (np.abs(np.sin(p[:, 0] * 160)) > .9) + folds(p, .003, 7), folds(p, .006, 9) + weave(p)))
        if r == 1: return np.where(w == 3, 0, fur(p, .003, 60)) + .0008 * np.sin(p[:, 1] * 150 + 3 * fbm(p, 14, 2)) * soft(1.70 - p[:, 1], 0, .06) * soft(p[:, 2], -.03, .03)
        return skin(p, n) if r < 4 else np.zeros(len(p), F)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1: c = mix(c, dk, np.clip((.03 - np.hypot(x - e[0], p[:, 1] - e[1] + .03)) / .02, 0, 1) * .5 * (w == 0) * (p[:, 2] > .03)); c = mix(c, lt, np.clip((p[:, 2] - .16) / .05, 0, 1) * (w == 0) * .8); c = np.where((w == 3)[:, None], c, c * (0.87 + 0.26 * fbm(p * A(1, .35, 1), 55, 3))[:, None])
        elif r == 0: v = w == 3; c = mix(c, ve * .55, np.maximum(soft(np.sin(p[:, 0] * 160), .72, .88), soft(np.sin(p[:, 1] * 120), .88, .97)) * v * .55); c = mix(c, E('b9ad93'), (soft(np.sin(p[:, 0] * 210 + p[:, 1] * 40), .55, .85) * ((w == 0) | (w == 2))) * .28); c = c * (0.86 + 0.25 * fbm(p, 20, 4))[:, None]
        elif r < 4: c = flesh(p, c, w)
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('7a4a22'), .62, .34, .7), c)
        return c
    r_ = r
    return assemble('camel', N, body, [hdL, tuft, jaw, teeth], hand(E('6a4526'), E('120e0c'), E('583a20'), 1.05), e, r, skeleton(e, (.09, 1.835, -.03), (0, 1.745, .045), (0, 1.485, -.02), (0, 1.70, 0)), detail, tint, ((-.17, 1.37, -.15), (.17, 1.98, .285)), eyes(e, r, E('efe3c8'), None, sk * .8, 2, 6))

def hyena(N):
    fu, dk, mz, sp = E('a58a63'), E('2c211c'), E('4a3a30'), E('4b3626'); ve, tr, rd = E('2f5661'), E('33291f'), E('a82a22')
    e, r = (.052, 1.738, .088), .0215; q, s = arms(fu, 1.16); lg, bt = legs(tr, E('1f1a18'), E('4a4440'))
    vest = torso(ve, .021, 0, 1.12) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - (.055 + np.clip(p[:, 1] - 1.05, 0, .5) * .12), -p[:, 2]), 'chest', ve, .006, '-'), ell((0, 1.56, 0), (.105, .13, .10), 'neck', ve, .01, '-'), fn(lambda p: p[:, 1] - 1.03, 'hips', ve, .006, '-')] + fr([ell((.26, 1.41, -.02), (.085, .13, .14), 'armL', ve, .012, '-')])
    stud = fr([ell((.095 + i * .001, 1.09 + i * .055, front(vest, .095 + i * .001, 1.09 + i * .055)), .0075, 'chest' if i > 2 else 'spine', E('c9c2b4'), .002) for i in range(6)])
    ban = [tor((0, 1.485, -.002), .082, .024, 'neck', rd, .02, R=rot(x=14)), cone((0, 1.47, .085), (0, 1.40, .118), .034, .010, 'chest', rd, .02, flat=((0, .4, 1), .4))]
    body = [torso(fu, .0, .0, 1.08), fr(q), vest, stud, ban, fr(lg), [tor((0, 1.005, .003), .130, .018, 'hips', dk, .004, sq=(1.08, .86)), box((0, 1.005, .12), (.028, .022, .008), .005, 'hips', E('b8b0a0'), .003)], fr(bt)] + [band(dk)]
    hdL = [cone((0, 1.42, -.03), (0, 1.66, .0), .085, .088, 'neck', fu, .05), ell((0, 1.735, 0), (.112, .10, .112), 'head', fu, .03), cone((0, 1.70, .06), (0, 1.690, .168), .076, .057, 'head', mz, .035), ell((0, 1.745, .09), (.03, .035, .06), 'head', fu, .03)] + fr([ell((.036, 1.678, .155), (.032, .03, .045), 'head', mz, .02), cone((.004, 1.752, .117), (.092, 1.766, .067), .025, .016, 'head', fu * .56, .017), cone((.036, 1.708, .118), (.092, 1.716, .060), .014, .013, 'head', fu * .8, .014), ell((.076, 1.682, .045), (.040, .040, .055), 'head', fu, .025), ell((e[0], e[1], e[2] + .010), (.027, .0185, .024), 'head', dk, .008, '-'), cone((.088, 1.70, -.01), (.132, 1.672, -.045), .034, .008, 'head', fu, .02), cone((.086, 1.672, -.005), (.124, 1.632, -.035), .034, .008, 'head', fu * .85, .02), cone((.080, 1.645, .0), (.104, 1.596, -.025), .034, .008, 'head', fu, .02), ell((.108, 1.845, -.015), (.052, .066, .020), 'earL', fu, .02, R=rot(z=-24, y=-14)), ell((.112, 1.85, .006), (.036, .05, .016), 'earL', E('7d5a4a'), .01, '-', R=rot(z=-24, y=-14))])
    mane = [cone((sx * .014, 1.825 - max(0, i - 4) * .026, .055 - i * .019), (sx * .024, 1.872 - max(0, i - 4) * .031 + (i % 3) * .009, .012 - i * .024), .021, .005, 'head' if i < 8 else 'neck', dk, .012, flat=((1, 0, 0), .75)) for i in range(13) for sx in ((-1, 1) if i % 2 else (0,))]
    nose = [ell((0, 1.728, .212), (.037, .025, .024), 'head', E('14100f'), .01)] + fr([ell((.015, 1.724, .233), (.007, .005, .008), 'head', E('050404'), .002, '-')])
    up = fr([cone((x, 1.662 + z0, z), (x * 1.01, 1.638 + z0, z + .002), .0085, .0015, 'head', E('d9c89a'), .002) for x, z, z0 in ((.034, .186, .0), (.056, .140, .004))]); lo = fr([cone((x, 1.642, z), (x, 1.664, z + .002), .0066, .0015, 'jaw', E('e6d7ae'), .002) for x, z in ((.044, .160),)]); gold = [cone((.021, 1.640, .1835), (.021, 1.667, .1855), .0075, .002, 'jaw', E('f2b526'), .001)]
    jaw = [cone((0, 1.655, .045), (0, 1.636, .158), .064, .046, 'jaw', mz * 1.1, .03), box((0, 1.672, .13), (.043, .01, .06), .008, 'jaw', E('6b2a26'), .004, '-')]
    def detail(p, n, w, r):
        if r == 0: return np.where((w == 0) | (w == 1), fur(p, .003, 50), np.where(w == 2, folds(p, .005, 9), folds(p, .005, 10) + weave(p)))
        if r == 1: return np.where(w <= 1, fur(p, .0035, 60), 0)
        return skin(p, n) if r < 4 else np.zeros(len(p), F)
    def spots(p): g = fbm(p, 21, 2); return np.clip((g - .56) / .07, 0, 1)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1: k = w == 0; c = mix(c, sp, spots(p) * k * (p[:, 2] < .05) * .9); c = mix(c, E('d3bd92'), np.clip((.035 - np.hypot(x - .055, (p[:, 1] - 1.70) * 1.2)) / .02, 0, 1) * k * .35); c = np.where((w <= 1)[:, None], c * (0.86 + 0.29 * fbm(p * A(1, .35, 1), 60, 3))[:, None], c)
        elif r == 0:
            k = (w == 0) | (w == 1); c = mix(c, sp, spots(p) * k * .9); c = mix(c, dk, np.clip((x - .47) / .08, 0, 1) * (w == 1) * .75); c = mix(c, E('6f97a0'), soft(fbm(p, 40, 3), .52, .78) * (w == 2) * .25); se = soft(-np.abs(np.sin(p[:, 1] * 24)), -.05, -.02) * (w == 2); c = mix(c, E('c99a4a'), se * .5); pai = (np.hypot(np.mod(x + .02, .036) - .018, np.mod(p[:, 1], .036) - .018) < .006) * (w == 4); c = mix(c, E('e9dcc4'), pai * .9); c = c * (0.85 + 0.26 * fbm(p, 22, 4))[:, None]
        elif r < 4: c = flesh(p, c, w)
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('b8c23a'), .60, .26), c)
        return c
    r_ = r
    return assemble('hyena', N, body, [hdL, mane, nose, up, lo, gold, jaw], hand(E('4a372b'), E('0c0a09'), E('3a2b22'), 1.05), e, r, skeleton(e, (.095, 1.79, -.015), (0, 1.67, .04), head=(0, 1.62, 0)), detail, tint, ((-.19, 1.37, -.30), (.19, 1.96, .25)), eyes(e, r, E('f0e6bb'), None, E('5a4636'), 7, 16))

def fennec(N):
    fu, wh, dk, pk = E('d8a468'), E('f1e0c2'), E('3c2a20'), E('c98a74'); ja, sw, tr = E('4b5a34'), E('2b2430'), E('4a3b2c'); sr = E('b3231f')
    e, r = (.053, 1.698, .086), .0245; q, s = arms(fu, 1.0, (ja, 1.55, ja * .75)); lg, bt = legs(tr, E('7a4b24'), E('241710'))
    jk = torso(ja, .024, .01, 1.05) + fr(s) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - (.02 + np.clip(p[:, 1] - 1.10, 0, .5) * .2), -p[:, 2]), 'chest', ja, .008, '-'), ell((0, 1.56, 0), (.10, .12, .10), 'neck', ja, .01, '-'), fn(lambda p: p[:, 1] - .975, 'hips', ja, .008, '-')]
    pk_ = fr([box((.085, 1.30, .118), (.036, .038, .008), .005, 'chest', ja * .85, .004, R=rot(y=16)), box((.085, 1.332, .124), (.038, .012, .007), .004, 'chest', ja * .75, .003, R=rot(y=16)), box((.095, 1.08, .098), (.04, .045, .009), .005, 'spine', ja * .85, .004, R=rot(y=24))])
    sc = [tor((0, 1.478, .0), .085, .031, 'neck', wh, .02, R=rot(x=10)), tor((0, 1.515, .008), .074, .024, 'neck', wh, .02, R=rot(x=-6, z=7)), cone((.03, 1.465, .10), (.055, 1.33, .137), .03, .034, 'chest', wh, .02, flat=((.1, .2, 1), .4)), cone((-.02, 1.455, .105), (-.035, 1.385, .13), .03, .03, 'chest', wh, .02, flat=((-.1, .2, 1), .4))]
    body = [torso(sw, .004, .008, 1.03), fr(q), jk, pk_, sc, fr(lg), fr(bt), band(E('7a4b24'), .040, .009, .84, 2)]
    hdL = [cone((0, 1.42, -.03), (0, 1.62, .0), .080, .080, 'neck', fu, .04), ell((0, 1.695, 0), (.112, .098, .104), 'head', fu, .03), cone((0, 1.672, .07), (0, 1.660, .175), .062, .034, 'head', wh, .035), cone((0, 1.735, .07), (0, 1.688, .165), .030, .020, 'head', fu * .8, .03)] + fr([ell((.045, 1.645, .05), (.05, .035, .045), 'head', wh, .03), cone((.075, 1.665, .01), (.158, 1.625, -.012), .045, .004, 'head', wh, .03), cone((.07, 1.69, .0), (.15, 1.672, -.03), .04, .004, 'head', fu, .03), cone((.006, 1.713, .115), (.092, 1.731, .067), .024, .015, 'head', fu * .55, .017), cone((.044, 1.668, .110), (.094, 1.676, .060), .012, .011, 'head', fu * .85, .012), ell((e[0], e[1], e[2] + .010), (.030, .021, .026), 'head', dk, .008, '-'), cone((.066, 1.765, -.015), (.165, 1.965, -.045), .062, .055, 'earL', fu, .025, flat=((.12, -.12, 1), .36)), cone((.165, 1.965, -.045), (.20, 2.065, -.055), .055, .008, 'earL', fu, .02, flat=((.12, -.12, 1), .36)), cone((.078, 1.80, .012), (.165, 1.965, -.022), .038, .038, 'earL', pk, .012, '-', flat=((.12, -.12, 1), .45)), cone((.165, 1.965, -.022), (.192, 2.035, -.034), .038, .006, 'earL', pk, .012, '-', flat=((.12, -.12, 1), .45))])
    tf = [cone((x, 1.775, .02), (x * 1.3 + .022, 1.80 - abs(x) * .3, .082), .022, .004, 'head', fu * .72, .014, flat=((0, 1, -.4), .6)) for x in (-.036, -.018, .0, .018, .034)]
    nose = [ell((0, 1.680, .204), (.025, .018, .018), 'head', E('17110f'), .006)]; jaw = [cone((0, 1.645, .045), (0, 1.634, .150), .050, .028, 'jaw', wh, .03)]; tooth = fr([cone((.021, 1.650, .172), (.0215, 1.630, .174), .0055, .001, 'head', E('f4ead0'), .001)])
    def detail(p, n, w, r):
        if r == 0: return np.where(w == 1, fur(p), np.where(w == 4, .0008 * np.sin(p[:, 0] * 420) * np.sin(p[:, 1] * 420) * .4 + folds(p, .008, 11), folds(p, .006, 9) + weave(p)))
        if r == 1: return np.where(w <= 1, fur(p, .003, 70), 0)
        return skin(p, n) if r < 4 else np.zeros(len(p), F)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1:
            k = w == 0; inner = (p[:, 1] > 1.79) & (n[:, 2] > .25) & k; c = mix(c, pk, inner * np.clip((.045 - np.abs((x - .066) * .9 - (p[:, 1] - 1.765) * .45)) / .02, 0, 1) * .9); c = mix(c, dk, np.clip((p[:, 1] - 2.0) / .05, 0, 1) * k * .6); tear = stripe(.030, x + (p[:, 1] - 1.68) * .5, .007, .006) * (p[:, 1] < 1.69) * (p[:, 1] > 1.645) * (p[:, 2] > .08) * k; c = mix(c, dk, tear * .7); c = np.where((w <= 1)[:, None], c * (0.88 + 0.24 * fbm(p * A(1, .35, 1), 70, 3))[:, None], c)
        elif r == 0:
            k = w == 4; a = np.arctan2(p[:, 0], p[:, 2]) * .085 * (p[:, 1] > 1.44) + p[:, 0] * (p[:, 1] <= 1.44); u, v = a + p[:, 1], a - p[:, 1]; g = .0125; chk = ((np.abs(np.mod(u, g * 2) - g) < g * .36) | (np.abs(np.mod(v, g * 2) - g) < g * .36)); c = mix(c, sr, chk * k * .92); se = (w == 2) * soft(fbm(p, 50, 3), .52, .78); c = mix(c, E('7e8a55'), se * .22); c = c * (0.86 + 0.25 * fbm(p, 22, 4))[:, None]
        elif r < 4: c = flesh(p, c, w)
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('9c5a1c'), .74, .46), c)
        return c
    r_ = r
    return assemble('fennec', N, body, [hdL, tf, nose, jaw, tooth], hand(E('5b3f2c'), E('1c1512'), E('463022'), .92), e, r, skeleton(e, (.075, 1.785, -.02), (0, 1.652, .04), head=(0, 1.60, 0)), detail, tint, ((-.24, 1.37, -.15), (.24, 2.10, .240)), eyes(e, r, E('f6ecd6'), None, fu * .62, 13, 12))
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
    r_ = r; return assemble('oryx', N, body, [hd_, hat, jaw], hand(wh, bk), e, r, skeleton(e, (.08, 1.755, -.03), (0, 1.69, .04), head=(0, 1.62, 0)), detail, tint, ((-.2, 1.37, -.30), (.2, 2.22, .24)), eyes(e, r, E('efe3c8'), None, wh * .7, 8, 4), (1500, 1500, 900, 160))
if __name__ == '__main__':
    globals()[sys.argv[1]](int(sys.argv[2]) if len(sys.argv) > 2 else 2048)
