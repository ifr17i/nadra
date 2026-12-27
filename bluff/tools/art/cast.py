# The four regulars: Saqr the falcon, Humps the camel, Giggles the hyena, Dune the fennec. python3 cast.py <name> [texture size]
from sdf import *
E = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], F)
SH, EL, WR = A(.185, 1.425, -.02), A(.378, 1.232, -.035), A(.565, 1.045, .0)
unit = lambda v: v / np.linalg.norm(v)
hd = unit(WR - EL); hs = unit(A(0, 0, 1) - hd * hd[2]); hn = np.cross(hd, hs)
H = lambda a, b, c: tuple(WR + a * hd + b * hs + c * hn)
FB = [(.098, .0365), (.106, 0), (.097, -.0365)]
def skeleton(eye, ear, jaw, neck=(0, 1.485, -.02), head=(0, 1.585, 0)):
    b = [('hips', None, (0, .95, 0)), ('spine', 'hips', (0, 1.10, -.01)), ('chest', 'spine', (0, 1.27, -.015)), ('neck', 'chest', neck), ('head', 'neck', head), ('jaw', 'head', jaw)]
    for s, m in (('L', 1), ('R', -1)):
        X = lambda p: (p[0] * m, p[1], p[2])
        b += [('eye' + s, 'head', X(eye)), ('lid' + s, 'head', X(eye)), ('ear' + s, 'head', X(ear)), ('arm' + s, 'chest', X(SH)), ('fore' + s, 'arm' + s, X(EL)), ('hand' + s, 'fore' + s, X(WR))]
        for i, (a, z) in enumerate(FB): b += [(f'f{i}a{s}', 'hand' + s, X(H(a, z, 0))), (f'f{i}b{s}', f'f{i}a{s}', X(H(a + .046, z * 1.08, .004)))]
        b += [('ta' + s, 'hand' + s, X(H(.028, .038, .006))), ('tb' + s, 'ta' + s, X(H(.066, .068, .014)))]
        b += [('thigh' + s, 'hips', X((.095, .92, 0))), ('shin' + s, 'thigh' + s, X((.115, .52, .01))), ('foot' + s, 'shin' + s, X((.12, .10, -.02)))]
    return b
def hand(col, claw, tip=None, fat=1.):
    L = 'L'; tip = col if tip is None else tip; q = [box(H(.052, 0, 0), (.055, .044, .019), .017, 'handL', col, .02, R=np.stack([hd, hs, hn], 1)), ell(H(.03, .03, .012), (.03, .026, .022), 'handL', col, .02), ell(H(.035, -.028, .01), (.036, .02, .018), 'handL', col, .02), cone(H(-.036, 0, 0), H(.02, 0, 0), .031, .031, 'handL', col, .03)]
    c = []
    for i, (a, z) in enumerate(FB):
        q += [cone(H(a - .025, z, -.002), H(a + .046, z * 1.08, .003), .0158 * fat, .0148 * fat, f'f{i}aL', col, .008), ell(H(a, z, -.01), .0165 * fat, f'f{i}aL', col, .012), cone(H(a + .046, z * 1.08, .003), H(a + .086, z * 1.22, .012), .0147 * fat, .0122 * fat, f'f{i}bL', tip, .006)]
        c += [cone(H(a + .088, z * 1.22, .006), H(a + .112, z * 1.25, .017), .0088, .002, f'f{i}bL', claw, .003)]
    q += [cone(H(.024, .036, .006), H(.066, .068, .014), .021 * fat, .0172 * fat, 'taL', col, .014), cone(H(.066, .068, .014), H(.098, .082, .022), .0168 * fat, .0135 * fat, 'tbL', tip, .006)]; c += [cone(H(.1, .082, .017), H(.121, .088, .026), .009, .002, 'tbL', claw, .003)]
    return [q, c]
def arms(col, bulk=1., sleeve=None):  # sleeve: (colour, how far down 0..2, cuff colour)
    m = lambda a, b, t: tuple(a + (b - a) * t); q = [ell(SH + A(.012, .0, 0), (.062 * bulk, .066 * bulk, .062 * bulk), 'armL', col, .04), cone(m(SH, EL, .1), m(SH, EL, .5), .05 * bulk, .052 * bulk, 'armL', col, .03), cone(m(SH, EL, .5), EL, .05 * bulk, .038, 'armL', col, .03), cone(EL, m(EL, WR, .35), .039, .044 * bulk, 'foreL', col, .03), cone(m(EL, WR, .35), WR, .043 * bulk, .03, 'foreL', col, .03)]
    s = []
    if sleeve:
        c, d, cf = sleeve; s += [ell(SH + A(.01, 0, 0), (.072 * bulk, .075 * bulk, .072 * bulk), 'armL', c, .04), cone(SH, m(SH, EL, min(d, 1) * .98), .062 * bulk, .058 * bulk, 'armL', c, .03)]; e = m(SH, EL, min(d, 1))
        if d > 1: t = d - 1; s += [cone(EL, m(EL, WR, t * .5), .054, .054 * bulk, 'foreL', c, .02), cone(m(EL, WR, t * .5), m(EL, WR, t), .053 * bulk, .046, 'foreL', c, .02)]; e = m(EL, WR, t)
        dr = unit(EL - SH) if d <= 1 else unit(WR - EL); s += [cone(tuple(A(*e) - dr * .018), tuple(A(*e) + dr * .012), .062 if d <= 1 else .052, .062 if d <= 1 else .052, 'armL' if d <= 1 else 'foreL', cf, .004), fn((lambda e, dr: lambda p: np.maximum(np.linalg.norm(p - e, axis=1) - .12, -((p - e) @ dr) + .006))(A(*e), dr), 'foreL', cf, .006, '-')]
    return q, s
def band(c, R=.037, r=.011, at=.87, n=1): return fr([tor(tuple(EL + (WR - EL) * (at + i * .055)), R - i * .001, r, 'foreL', c, .003, R=np.stack([hs, hd, np.cross(hs, hd)], 1)) for i in range(n)])
def torso(c, off=0., belly=0., wide=1.):
    o = off; return [ell((0, .985, 0), (.135 + o, .11 + o, .105 + o), 'hips', c, .05), ell((0, 1.10, .008 + belly * .35), (.128 + o + belly * .5, .13 + o, .10 + o + belly), 'spine', c, .06), ell((0, 1.285, -.008), (.165 * wide + o, .15 + o, .112 + o), 'chest', c, .06), ell((.07, 1.325, .07), (.075 + o, .06 + o, .045 + o), 'chest', c, .04), ell((-.07, 1.325, .07), (.075 + o, .06 + o, .045 + o), 'chest', c, .04), cone((-.13 * wide, 1.425, -.02), (.13 * wide, 1.425, -.02), .052 + o, .052 + o, 'chest', c, .05), cone((0, 1.40, -.03), (0, 1.50, -.02), .075 + o * .3, .062 + o * .3, 'neck', c, .05)]
def legs(tr, boot, sole):
    return [ell((0, .955, .004), (.146, .062, .118), 'hips', tr, .04), ell((.05, .90, 0), (.10, .10, .108), 'hips', tr, .05), ell((.09, .90, 0), (.095, .11, .10), 'thighL', tr, .05), cone((.095, .88, 0), (.112, .54, .012), .086, .064, 'thighL', tr, .04), cone((.112, .52, .012), (.118, .24, -.012), .064, .062, 'shinL', tr, .03), tor((.119, .2, -.014), .052, .017, 'shinL', tr * .8, .02)], [cone((.12, .22, -.015), (.12, .09, -.02), .047, .052, 'footL', boot, .02), ell((.127, .058, .05), (.053, .05, .12), 'footL', boot, .03), ell((.127, .058, .118), (.055, .044, .062), 'footL', boot, .03), ell((.127, .016, .05), (.058, .02, .132), 'footL', sole, .003), ell((.121, .03, -.05), (.05, .034, .045), 'footL', sole, .01)]
NM, FO = 'noise fold'.split()
def folds(p, a=.004, f=9): return a * np.sin((fbm(p * A(1, 2.2, 1), f, 2) * 14)) * .5 + a * .5 * fbm(p, 30, 2)
def weave(p, f=900): return .00018 * (np.sin(p[:, 0] * f + p[:, 2] * f) * np.sin(p[:, 1] * f))
def fur(p, a=.0022, f=70): return a * fbm(p * A(1, .28, 1), f, 3)
def eyes(e, r, white, iris, lid, half, tilt, look=(0, 0)):  # eyeball and a heavy upper lid
    return [[ell(e, r, 'eyeL', white)], [shell(e, r + .0042, .0026, 'lidL', lid, lambda q: -q[:, 1], .002, rot(z=tilt) @ rot(x=-half))], [shell(e, r + .0036, .0022, 'head', lid * .9, lambda q: q[:, 1] + r * .55, .002, rot(z=tilt * .5))]]
def iris(p, e, r, ci, ring=.62, pu=.3, slit=1.):
    q = np.stack([(np.abs(p[:, 0]) - e[0]), (p[:, 1] - e[1]), p[:, 2] - e[2]], 1) / r; d = np.hypot(q[:, 0], q[:, 1]); pd = np.hypot(q[:, 0] * slit, q[:, 1]); f = q[:, 2] > 0
    return d, pd, f, ci
def paint_eye(c, p, e, r, ci, ring, pu, slit=1.):
    d, pd, f, _ = iris(p, e, r, ci, ring, pu, slit); k = np.clip((ring - d) / .06, 0, 1)[:, None] * f[:, None]; rim = np.clip(1 - np.abs(d - ring) / .1, 0, 1)[:, None]; c = c * (1 - k) + ci * (.75 + .6 * (d / ring)[:, None] ** 2) * k; c = c * (1 - .55 * rim * f[:, None]); q = np.clip((pu - pd) / .05, 0, 1)[:, None] * f[:, None]; c = c * (1 - q) + .02 * q
    gl = np.clip((.13 - np.hypot(d * 0 + (np.abs(p[:, 0]) - e[0]) / r * np.sign(p[:, 0]) + .22, (p[:, 1] - e[1]) / r - .26)) / .05, 0, 1)[:, None] * f[:, None]; return c * (1 - gl) + gl
def stripe(c, x, w, soft): return np.clip((w - np.abs(x - c)) / soft + .5, 0, 1)
def mix(c, d, k): return c * (1 - k[:, None]) + np.asarray(d, F) * k[:, None]
def fr(ps): return mirror(ps)
EYEBOX = lambda e, r: ((e[0] - r - .008, e[1] - r - .008, e[2] - r - .008), (e[0] + r + .008, e[1] + r + .008, e[2] + r + .008))
flip = lambda lo, hi: ((-hi[0], lo[1], lo[2]), (-lo[0], hi[1], hi[2]))
def assemble(name, N, body, head, hnd, eye, er, bones, detail, tint, headbox, eyeL, tris=(4200, 4600, 1500, 520)):
    hl = [fr(l) for l in hnd]; lo, hi = (.50, .86, -.12), (.76, 1.13, .13); el, eh = EYEBOX(eye, er); ey = [fr(l) for l in eyeL]
    R = [(body, (-.66, -.02, -.24), (.66, 1.58, .27), .0085, tris[0], 1.), (head, headbox[0], headbox[1], .0045, tris[1], 1.9), (hl, lo, hi, .0032, tris[2], 1.5), (hl, *flip(lo, hi), .0032, tris[2], 1.5), (ey, el, eh, .0017, tris[3], 2.), (ey, *flip(el, eh), .0017, tris[3], 2.)]
    return build(name, R, bones, N, detail, tint, f'../../assets/{name}.bin')

def falcon(N):
    fe, dk, cr, be, ce, ye = E('8a5f3c'), E('3a271c'), E('e6d2ae'), E('3b3a40'), E('e8b13a'), E('d9a441'); le, tee, tr = E('4a2c1e'), E('d8cbb0'), E('2f3338')
    e, r = (.054, 1.722, .088), .0275; q, s = arms(fe, 1.02, (le, 1.42, le * .7)); lg, bt = legs(tr, E('2a1c14'), E('14100d')); belt = [tor((0, 1.0, .003), .128, .017, 'hips', E('1c1410'), .004, sq=(1.08, .86)), box((0, 1.0, .118), (.024, .02, .008), .005, 'hips', E('b98a3a'), .003)]
    vest = torso(le, .02, 0, 1.06) + fr(s) + [fn(lambda p: np.maximum(np.maximum(np.abs(p[:, 0]) - (.035 + np.clip(p[:, 1] - 1.05, 0, .5) * .16), -p[:, 2] + .0), 0) if False else np.maximum(np.abs(p[:, 0]) - (.03 + np.clip(p[:, 1] - 1.05, 0, .5) * .17), -p[:, 2] + .01), 'chest', le, .008, '-'), ell((0, 1.56, .0), (.088, .12, .09), 'neck', le, .01, '-'), fn(lambda p: p[:, 1] - 1.0, 'hips', le, .01, '-') if False else fn(lambda p: p[:, 1] - 1.015, 'hips', le, .01, '-')]
    lap = fr([cone((.082, 1.27, .112), (.105, 1.455, .062), .012, .024, 'chest', le * 1.15, .008, flat=((.3, 0, 1), .45)), cone((.10, 1.46, .05), (.075, 1.515, -.06), .026, .03, 'chest', le * 1.15, .015, flat=((1, 0, .3), .5)), cone((.07, 1.515, -.06), (0, 1.52, -.085), .03, .03, 'chest', le * 1.15, .015, flat=((0, 0, 1), .5))])
    body = [torso(tee, 0, 0, 1.02), fr(q), vest, lap, fr(lg), belt, fr(bt), band(le * .6, .037, .009, .84, 2)]
    crest = [cone((x, 1.795 + y, -.01 + z), (x * 1.5, 1.81 + y * 1.6, -.135 + z), .036, .010, 'head', dk, .022, flat=((0, 1, .2), .5)) for x, y, z in ((0, .012, .02), (.03, .004, .0), (-.03, .004, .0), (.055, -.025, -.01), (-.055, -.025, -.01), (.02, -.01, -.045), (-.02, -.01, -.045), (.045, -.05, -.04), (-.045, -.05, -.04), (0, -.04, -.055))]
    hdL = fr([ell((0, 1.715, 0), (.103, .112, .115), 'head', fe, .03), ell((.052, 1.66, .035), (.062, .06, .066), 'head', cr, .035), cone((.012, 1.750, .112), (.102, 1.785, .045), .021, .010, 'head', dk, .02), ell((.056, 1.722, .092), .029, 'head', dk, .008, '-'), cone((0, 1.40, -.03), (0, 1.62, -.012), .082, .078, 'neck', cr, .05), cone((.045, 1.615, .02), (.04, 1.50, .045), .05, .03, 'neck', cr, .03)]) + crest
    for a in range(9): t = np.radians(a * 40 + 20); hdL += [cone((np.sin(t) * .07, 1.565, np.cos(t) * .07 - .015), (np.sin(t) * .115, 1.475, np.cos(t) * .10 - .015), .034, .008, 'neck', cr if abs(a - 4) > 2 or 1 else fe, .016)]
    beak = [cone((0, 1.70, .085), (0, 1.698, .165), .043, .031, 'head', ce, .012), cone((0, 1.699, .16), (0, 1.668, .205), .030, .017, 'head', be, .014), cone((0, 1.668, .205), (0, 1.622, .203), .017, .003, 'head', be, .008)] + fr([cone((.012, 1.685, .10), (.046, 1.668, .07), .02, .012, 'head', ce, .01), ell((.022, 1.712, .158), (.006, .005, .009), 'head', dk, .003, '-')])
    jaw = [cone((0, 1.655, .075), (0, 1.645, .165), .034, .015, 'jaw', be * 1.2, .01)] + fr([cone((.03, 1.662, .06), (.0, 1.652, .12), .012, .012, 'jaw', ce, .01)])
    def detail(p, n, w, r): 
        if r == 0: return np.where(w == 1, fur(p, .003, 45), np.where((w == 2) | (w == 3), .002 * fbm(p, 60, 3) + folds(p, .005, 8) + .0006 * fbm(p, 260, 2), folds(p, .005, 9)))
        if r == 1: return np.where(w == 0, .004 * np.abs(np.sin(p[:, 1] * 130 + 3 * np.sin(np.arctan2(p[:, 0], p[:, 2] + .02) * 9))) * .5 + fur(p, .002, 60), .0006 * fbm(p, 90, 2))
        return .0012 * np.abs(np.sin(((p - WR * A(1, 1, 1)) @ hd) * 420 * 1.)) * (np.abs(p[:, 0]) > 0) + .0006 * fbm(p, 200, 2) if r in (2, 3) else np.zeros(len(p), F)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1:
            k = w == 0; s1 = stripe(.062, x + (1.7 - p[:, 1]) * .1, .013, .008) * (p[:, 1] < 1.70) * (p[:, 1] > 1.585) * (p[:, 2] > .02) * k; c = mix(c, dk, s1); top = np.clip((p[:, 1] - 1.735 + p[:, 2] * -.4) / .02, 0, 1) * k; c = mix(c, fe * .62, top * .8)
            sp = ((fbm(p * A(1, .5, 1), 95, 1) > .66) & (p[:, 1] < 1.62) & k) * .75; c = mix(c, dk, sp.astype(F)); rd = np.clip(1 - np.abs(np.hypot(x - e[0], p[:, 1] - e[1]) - .031) / .008, 0, 1) * k * (p[:, 2] > .06); c = mix(c, ye, rd)
            c = c * (.82 + .36 * fbm(p * A(1, .4, 1), 60, 3))[:, None]
        elif r == 0: c = c * (.7 + .6 * fbm(p, 24, 4))[:, None]; b = (w == 1); c = mix(c, dk, (np.abs(np.sin((p @ A(.7, -.7, 0) * np.sign(1)) * 0 + (x * .7 - p[:, 1] * .7) * 110)) > .8) * b * .55); ed = (w == 2) | (w == 3); c = mix(c, E('8a5a3a'), (fbm(p, 55, 3) > .62) * ed * .35)
        elif r < 4: c = c * (.8 + .4 * fbm(p, 120, 2))[:, None]
        elif r > 3: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('f0a818'), .74, .40), c)
        return c
    r_ = r
    return assemble('falcon', N, body, [hdL, beak, jaw], hand(E('cf9440'), E('1d1917'), E('b87f35'), .95), e, r, skeleton(e, (.08, 1.80, -.05), (0, 1.665, .045)), detail, tint, ((-.17, 1.37, -.22), (.17, 1.93, .235)), eyes(e, r, E('f4e7c2'), None, dk * 1.3, 24, 14))

def camel(N):
    sk, lt, dk, pk = E('b98a55'), E('d9b27c'), E('6d4a2c'), E('8f5f4d'); sh, ve, tr = E('ddd3bd'), E('b5791f'), E('3a2f3d')
    e, r = (.066, 1.80, .075), .028; q, s = arms(sk, .98, (sh, 1.34, sh * .92)); lg, bt = legs(tr, E('5b3418'), E('20140c'))
    vest = torso(ve, .02, .035, 1.0) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - np.clip(p[:, 1] - 1.20, 0, .5) * .36, -p[:, 2]), 'chest', ve, .006, '-'), ell((0, 1.55, 0), (.10, .13, .10), 'neck', ve, .01, '-'), fn(lambda p: p[:, 1] - 1.0 + np.clip(.06 - np.abs(p[:, 0]), 0, .1) * .5, 'hips', ve, .006, '-')] + fr([ell((.235, 1.40, -.02), (.075, .16, .13), 'armL', ve, .01, '-')])
    col = fr([cone((.03, 1.475, .082), (.092, 1.51, .0), .017, .02, 'neck', sh, .01, flat=((.6, 0, 1), .5)), cone((.092, 1.51, 0), (0, 1.53, -.095), .02, .02, 'neck', sh, .01)]); bow = fr([cone((.008, 1.462, .112), (.058, 1.468, .10), .011, .03, 'neck', E('17636a'), .006, flat=((0, 0, 1), .5))]) + [ell((0, 1.463, .118), (.014, .015, .012), 'neck', E('124a50'), .004)]
    but = [ell((0, y, z), (.0095, .0095, .006), b, E('e2b64a'), .002) for y, z, b in ((1.17, .163, 'spine'), (1.11, .163, 'spine'), (1.05, .155, 'spine'))]; chain = fr([]) + [tor((.05, 1.125, .1), .055, .0035, 'spine', E('e0b040'), .002, R=rot(x=75, z=10))]
    body = [torso(sh, 0, .03, .98), fr(q), fr(s), vest, col, bow, but, chain, fr(lg), fr(bt), band(E('d9a93c'), .036, .0075, .88)]
    nk = [cone((0, 1.42, -.03), (0, 1.56, .0), .074, .066, 'neck', sk, .04), cone((0, 1.56, 0), (0, 1.74, .0), .066, .068, 'neck', sk, .04)]
    hdL = nk + [ell((0, 1.80, -.005), (.088, .088, .105), 'head', sk, .03), cone((0, 1.775, .06), (0, 1.735, .20), .068, .056, 'head', sk, .04), ell((0, 1.805, .07), (.045, .04, .08), 'head', sk, .03)] + fr([cone((.03, 1.830, .094), (.098, 1.822, .045), .019, .010, 'head', dk, .02), ell((.024, 1.722, .243), (.034, .036, .032), 'head', lt, .012), ell((.045, 1.745, .165), (.03, .035, .05), 'head', sk, .03), ell((e[0] - .002, e[1], e[2] + .006), .0295, 'head', sk, .008, '-'), cone((.086, 1.835, -.03), (.142, 1.865, -.05), .024, .014, 'earL', sk, .012, flat=((0, .3, 1), .6)), ell((.118, 1.853, -.028), (.02, .01, .01), 'earL', pk, .006, '-'), cone((.024, 1.764, .262), (.036, 1.752, .25), .005, .005, 'head', dk, .004, '-')]) + [box((0, 1.715, .28), (.0022, .035, .03), .002, 'head', lt, .008, '-')]
    tuft = [cone((np.cos(a) * d, 1.872 - d * .5, np.sin(a) * d - .012), (np.cos(a) * (d + .032), 1.905 - d * .3 + h, np.sin(a) * (d + .03) - .012), .021, .007, 'head', dk, .014) for a, d, h in [(i * 2.4, .008 + .0042 * i, .006 * ((i * 7) % 3)) for i in range(12)]] + [cone((.0, 1.885, .06), (.014, 1.868, .115), .02, .006, 'head', dk, .014), cone((.022, 1.88, .05), (.045, 1.86, .095), .018, .005, 'head', dk, .014), cone((0, 1.63, .055), (.0, 1.585, .078), .026, .006, 'neck', dk, .02), cone((.012, 1.60, .055), (.014, 1.55, .078), .022, .005, 'neck', dk, .02)]
    jaw = [cone((0, 1.735, .05), (0, 1.688, .185), .046, .035, 'jaw', lt, .03), ell((0, 1.688, .205), (.036, .024, .028), 'jaw', lt, .02)]; teeth = [box((x, 1.704, .226), (.0075, .012, .005), .003, 'jaw', c, .002, R=rot(z=x * 200)) for x, c in ((-.017, E('e9dcb8')), (.0, E('e9dcb8')), (.017, E('f0b429')))]
    def detail(p, n, w, r):
        if r == 0: return np.where((w == 1), fur(p), np.where(w == 3, .0012 * (np.abs(np.sin(p[:, 0] * 160)) > .9) + folds(p, .003, 7), folds(p, .006, 9) + weave(p)))
        if r == 1: return np.where(w == 3, 0, fur(p, .003, 60)) + .0025 * np.sin(fbm(p * A(1, 2, 1), 16, 2) * 16) * (p[:, 1] < 1.72) * .6
        return .001 * fbm(p, 120, 3) + .0012 * np.sin((p @ hd) * 260) * (r in (2, 3)) * .4 if r < 4 else np.zeros(len(p), F)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1: c = mix(c, dk, np.clip((.03 - np.hypot(x - e[0], p[:, 1] - e[1] + .03)) / .02, 0, 1) * .5 * (w == 0) * (p[:, 2] > .03)); c = mix(c, lt, np.clip((p[:, 2] - .16) / .05, 0, 1) * (w == 0) * .8); c = np.where((w == 3)[:, None], c, c * (.78 + .44 * fbm(p * A(1, .35, 1), 55, 3))[:, None])
        elif r == 0: v = w == 3; c = mix(c, ve * .55, ((np.sin(p[:, 0] * 160) > .8) | (np.sin(p[:, 1] * 120) > .93)) * v * .55); c = mix(c, E('b9ad93'), ((np.sin(p[:, 0] * 210 + p[:, 1] * 40) > .7) & ((w == 0) | (w == 2))) * .55); c = c * (.74 + .5 * fbm(p, 20, 4))[:, None]
        elif r < 4: c = c * (.8 + .4 * fbm(p, 70, 3))[:, None]
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('7a4a22'), .62, .34, .7), c)
        return c
    r_ = r
    return assemble('camel', N, body, [hdL, tuft, jaw, teeth], hand(sk, E('4a3526'), sk * .92, 1.04), e, r, skeleton(e, (.09, 1.835, -.03), (0, 1.745, .045), (0, 1.485, -.02), (0, 1.70, 0)), detail, tint, ((-.17, 1.37, -.15), (.17, 1.98, .285)), eyes(e, r, E('efe3c8'), None, sk * .8, 6, 4))

def hyena(N):
    fu, dk, mz, sp = E('a58a63'), E('2c211c'), E('4a3a30'), E('4b3626'); ve, tr, rd = E('2f5661'), E('33291f'), E('a82a22')
    e, r = (.052, 1.742, .083), .0255; q, s = arms(fu, 1.16); lg, bt = legs(tr, E('1f1a18'), E('4a4440'))
    vest = torso(ve, .021, 0, 1.12) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - (.055 + np.clip(p[:, 1] - 1.05, 0, .5) * .12), -p[:, 2]), 'chest', ve, .006, '-'), ell((0, 1.56, 0), (.105, .13, .10), 'neck', ve, .01, '-'), fn(lambda p: p[:, 1] - 1.03, 'hips', ve, .006, '-')] + fr([ell((.26, 1.41, -.02), (.085, .13, .14), 'armL', ve, .012, '-')])
    stud = fr([ell((.095 + i * .001, 1.09 + i * .055, .128 + (i > 2) * .012 - (i > 4) * .012), .0075, 'chest' if i > 2 else 'spine', E('c9c2b4'), .002) for i in range(6)])
    ban = [tor((0, 1.485, -.002), .082, .024, 'neck', rd, .02, R=rot(x=14)), cone((0, 1.47, .085), (0, 1.40, .118), .034, .010, 'chest', rd, .02, flat=((0, .4, 1), .4))]
    body = [torso(fu, .0, .0, 1.08), fr(q), vest, stud, ban, fr(lg), [tor((0, 1.005, .003), .130, .018, 'hips', dk, .004, sq=(1.08, .86)), box((0, 1.005, .12), (.028, .022, .008), .005, 'hips', E('b8b0a0'), .003)], fr(bt)] + [band(dk)]
    hdL = [cone((0, 1.42, -.03), (0, 1.66, .0), .085, .088, 'neck', fu, .05), ell((0, 1.735, 0), (.112, .10, .112), 'head', fu, .03), cone((0, 1.70, .06), (0, 1.685, .165), .072, .05, 'head', mz, .035), ell((0, 1.745, .09), (.03, .035, .06), 'head', fu, .03)] + fr([ell((.036, 1.678, .155), (.032, .03, .045), 'head', mz, .02), cone((.012, 1.766, .108), (.104, 1.80, .042), .020, .009, 'head', dk, .02), ell((e[0], e[1], e[2] + .005), .027, 'head', fu, .008, '-'), cone((.09, 1.67, .0), (.15, 1.63, -.03), .036, .006, 'head', fu, .03), ell((.108, 1.845, -.015), (.052, .066, .020), 'earL', fu, .02, R=rot(z=-24, y=-14)), ell((.112, 1.85, .006), (.036, .05, .016), 'earL', E('7d5a4a'), .01, '-', R=rot(z=-24, y=-14))])
    mane = [cone((sx * .014, 1.825 - max(0, i - 4) * .026, .055 - i * .019), (sx * .024, 1.872 - max(0, i - 4) * .031 + (i % 3) * .009, .012 - i * .024), .021, .005, 'head' if i < 8 else 'neck', dk, .012, flat=((1, 0, 0), .75)) for i in range(13) for sx in ((-1, 1) if i % 2 else (0,))]
    nose = [ell((0, 1.722, .205), (.034, .023, .022), 'head', E('14100f'), .01)] + fr([ell((.014, 1.718, .226), (.007, .005, .008), 'head', E('050404'), .002, '-')])
    up = fr([cone((x, 1.662 + z0, z), (x * 1.01, 1.638 + z0, z + .002), .0072, .0015, 'head', E('efe2bd'), .002) for x, z, z0 in ((.012, .197, 0), (.03, .185, .0), (.045, .165, .002), (.056, .14, .004), (.063, .115, .006))]); lo = fr([cone((x, 1.642, z), (x, 1.664, z + .002), .0066, .0015, 'jaw', E('e6d7ae'), .002) for x, z in ((.021, .182), (.038, .168), (.049, .145), (.056, .12))]); gold = [cone((.021, 1.640, .1835), (.021, 1.667, .1855), .0075, .002, 'jaw', E('f2b526'), .001)]
    jaw = [cone((0, 1.655, .045), (0, 1.63, .155), .058, .040, 'jaw', mz * 1.1, .03), box((0, 1.672, .13), (.043, .01, .06), .008, 'jaw', E('6b2a26'), .004, '-')]
    def detail(p, n, w, r):
        if r == 0: return np.where((w == 0) | (w == 1), fur(p, .003, 50), np.where(w == 2, weave(p, 1100) * 2 + folds(p, .005, 9), folds(p, .005, 10) + weave(p)))
        if r == 1: return np.where(w <= 1, fur(p, .0035, 60), 0)
        return .001 * fbm(p, 130, 3) if r < 4 else np.zeros(len(p), F)
    def spots(p): g = fbm(p, 21, 2); return np.clip((g - .60) / .035, 0, 1)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1: k = w == 0; c = mix(c, sp, spots(p) * k * (p[:, 2] < .05) * .9); c = mix(c, E('d3bd92'), np.clip((.035 - np.hypot(x - .055, (p[:, 1] - 1.70) * 1.2)) / .02, 0, 1) * k * .35); c = np.where((w <= 1)[:, None], c * (.76 + .48 * fbm(p * A(1, .35, 1), 60, 3))[:, None], c)
        elif r == 0:
            k = (w == 0) | (w == 1); c = mix(c, sp, spots(p) * k * .9); c = mix(c, dk, np.clip((x - .47) / .08, 0, 1) * (w == 1) * .75); c = mix(c, E('6f97a0'), (fbm(p, 40, 3) > .6) * (w == 2) * .35); se = (np.abs(np.sin(p[:, 1] * 24)) < .035) * (w == 2); c = mix(c, E('c99a4a'), se * .5); pai = (np.hypot(np.mod(x + .02, .036) - .018, np.mod(p[:, 1], .036) - .018) < .006) * (w == 4); c = mix(c, E('e9dcc4'), pai * .9); c = c * (.72 + .52 * fbm(p, 22, 4))[:, None]
        elif r < 4: c = c * (.8 + .4 * fbm(p, 80, 3))[:, None]
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('b8c23a'), .60, .26), c)
        return c
    r_ = r
    return assemble('hyena', N, body, [hdL, mane, nose, up, lo, gold, jaw], hand(E('4a3a30'), E('16110f'), E('33271f'), 1.1), e, r, skeleton(e, (.095, 1.79, -.015), (0, 1.67, .04), head=(0, 1.62, 0)), detail, tint, ((-.19, 1.37, -.30), (.19, 1.96, .25)), eyes(e, r, E('f0e6bb'), None, E('5a4636'), 18, 16))

def fennec(N):
    fu, wh, dk, pk = E('d8a468'), E('f1e0c2'), E('3c2a20'), E('c98a74'); ja, sw, tr = E('4b5a34'), E('2b2430'), E('4a3b2c'); sr = E('b3231f')
    e, r = (.055, 1.70, .08), .031; q, s = arms(fu, .86, (ja, 1.55, ja * .75)); lg, bt = legs(tr, E('7a4b24'), E('241710'))
    jk = torso(ja, .02, 0, .96) + fr(s) + [fn(lambda p: np.maximum(np.abs(p[:, 0]) - (.02 + np.clip(p[:, 1] - 1.10, 0, .5) * .2), -p[:, 2]), 'chest', ja, .008, '-'), ell((0, 1.56, 0), (.10, .12, .10), 'neck', ja, .01, '-'), fn(lambda p: p[:, 1] - .975, 'hips', ja, .008, '-')]
    pk_ = fr([box((.085, 1.30, .118), (.036, .038, .008), .005, 'chest', ja * .85, .004, R=rot(y=16)), box((.085, 1.332, .124), (.038, .012, .007), .004, 'chest', ja * .75, .003, R=rot(y=16)), box((.095, 1.08, .098), (.04, .045, .009), .005, 'spine', ja * .85, .004, R=rot(y=24))])
    sc = [tor((0, 1.478, .0), .085, .031, 'neck', wh, .02, R=rot(x=10)), tor((0, 1.515, .008), .074, .024, 'neck', wh, .02, R=rot(x=-6, z=7)), cone((.03, 1.465, .10), (.055, 1.33, .137), .03, .034, 'chest', wh, .02, flat=((.1, .2, 1), .4)), cone((-.02, 1.455, .105), (-.035, 1.385, .13), .03, .03, 'chest', wh, .02, flat=((-.1, .2, 1), .4))]
    body = [torso(sw, 0, 0, .94), fr(q), jk, pk_, sc, fr(lg), fr(bt), band(E('7a4b24'), .034, .009, .84, 2)]
    hdL = [cone((0, 1.42, -.03), (0, 1.62, .0), .066, .068, 'neck', fu, .04), ell((0, 1.695, 0), (.112, .098, .104), 'head', fu, .03), cone((0, 1.668, .07), (0, 1.652, .168), .054, .021, 'head', wh, .035)] + fr([ell((.045, 1.645, .05), (.05, .035, .045), 'head', wh, .03), cone((.075, 1.665, .01), (.158, 1.625, -.012), .045, .004, 'head', wh, .03), cone((.07, 1.69, .0), (.15, 1.672, -.03), .04, .004, 'head', fu, .03), cone((.018, 1.735, .100), (.1, 1.752, .048), .014, .007, 'head', fu * .6, .016), ell((e[0], e[1], e[2] + .006), .0325, 'head', fu, .008, '-'), cone((.066, 1.765, -.015), (.165, 1.965, -.045), .062, .055, 'earL', fu, .025, flat=((.12, -.12, 1), .36)), cone((.165, 1.965, -.045), (.20, 2.065, -.055), .055, .008, 'earL', fu, .02, flat=((.12, -.12, 1), .36)), cone((.078, 1.80, .012), (.165, 1.965, -.022), .038, .038, 'earL', pk, .012, '-', flat=((.12, -.12, 1), .45)), cone((.165, 1.965, -.022), (.192, 2.035, -.034), .038, .006, 'earL', pk, .012, '-', flat=((.12, -.12, 1), .45))])
    tf = [cone((x, 1.775, .02), (x * 1.3 + .022, 1.80 - abs(x) * .3, .082), .022, .004, 'head', fu * .72, .014, flat=((0, 1, -.4), .6)) for x in (-.036, -.018, .0, .018, .034)]
    nose = [ell((0, 1.666, .186), (.016, .012, .013), 'head', E('17110f'), .006)]; jaw = [cone((0, 1.645, .045), (0, 1.632, .14), .042, .016, 'jaw', wh, .03)]; tooth = fr([cone((.013, 1.648, .155), (.0135, 1.632, .157), .0045, .001, 'head', E('f4ead0'), .001)])
    def detail(p, n, w, r):
        if r == 0: return np.where(w == 1, fur(p), np.where(w == 4, .0016 * np.sin(p[:, 0] * 420) * np.sin(p[:, 1] * 420) * .4 + folds(p, .008, 11), folds(p, .006, 9) + weave(p)))
        if r == 1: return np.where(w <= 1, fur(p, .003, 70), 0)
        return .001 * fbm(p, 130, 3) if r < 4 else np.zeros(len(p), F)
    def tint(p, n, c, w, r):
        x = np.abs(p[:, 0])
        if r == 1:
            k = w == 0; inner = (p[:, 1] > 1.79) & (n[:, 2] > .25) & k; c = mix(c, pk, inner * np.clip((.045 - np.abs((x - .066) * .9 - (p[:, 1] - 1.765) * .45)) / .02, 0, 1) * .9); c = mix(c, dk, np.clip((p[:, 1] - 2.0) / .05, 0, 1) * k * .6); tear = stripe(.030, x + (p[:, 1] - 1.68) * .5, .007, .006) * (p[:, 1] < 1.69) * (p[:, 1] > 1.645) * (p[:, 2] > .08) * k; c = mix(c, dk, tear * .7); c = np.where((w <= 1)[:, None], c * (.8 + .4 * fbm(p * A(1, .35, 1), 70, 3))[:, None], c)
        elif r == 0:
            k = w == 4; a = np.arctan2(p[:, 0], p[:, 2]) * .085 * (p[:, 1] > 1.44) + p[:, 0] * (p[:, 1] <= 1.44); u, v = a + p[:, 1], a - p[:, 1]; g = .0125; chk = ((np.abs(np.mod(u, g * 2) - g) < g * .36) | (np.abs(np.mod(v, g * 2) - g) < g * .36)); c = mix(c, sr, chk * k * .92); se = (w == 2) & (fbm(p, 50, 3) > .6); c = mix(c, E('7e8a55'), se * .3); c = c * (.74 + .5 * fbm(p, 22, 4))[:, None]
        elif r < 4: c = c * (.82 + .36 * fbm(p, 80, 3))[:, None]
        else: c = np.where((w == 0)[:, None], paint_eye(c, p, e, r_, E('9c5a1c'), .74, .46), c)
        return c
    r_ = r
    return assemble('fennec', N, body, [hdL, tf, nose, jaw, tooth], hand(E('5b3f2c'), E('1c1512'), E('463022'), .92), e, r, skeleton(e, (.075, 1.785, -.02), (0, 1.652, .04), head=(0, 1.60, 0)), detail, tint, ((-.24, 1.37, -.15), (.24, 2.10, .215)), eyes(e, r, E('f6ecd6'), None, fu * .7, 26, 9))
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
    r_ = r; return assemble('oryx', N, body, [hd_, hat, jaw], hand(wh, bk), e, r, skeleton(e, (.08, 1.755, -.03), (0, 1.69, .04), head=(0, 1.62, 0)), detail, tint, ((-.2, 1.37, -.30), (.2, 2.22, .24)), eyes(e, r, E('efe3c8'), None, wh * .7, 8, 4), (1500, 1500, 420, 160))
if __name__ == '__main__':
    globals()[sys.argv[1]](int(sys.argv[2]) if len(sys.argv) > 2 else 1024)
