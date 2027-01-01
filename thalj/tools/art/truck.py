"""The pickup: a boxy double cab of our own. Every part comes off. python3 truck.py <out.bin> [picture prefix]"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *; from shapely.geometry import Polygon, Point, box as sbox
reset(); sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a)))); lerp = lambda a, b, t: a + (b - a) * t
PT = M('paint', 'ffffff', .42, 0, 1); PI = M('paint', '6d7072', .6, 0, .55); DK = M('rubber', '191a1c', .8); BK = M('plain', '060607', .95); TR = M('rubber', '403a34', .75); MR = M('plain', 'a9bccb', .05, 1.); ST = M('steel', 'b9b6ae', .38, .9); CH = M('steel', 'd8d6d0', .22, 1.); RU = M('rust', '9a8272', .85, .25); FR = M('rust', '4b4540', .85, .3); SE = M('cloth', '7a4a2e', .92); SL = M('leather', '4f3324', .7); HL = M('cloth', 'b9ae98', .95); RB = M('rubber', '141415', .9); RD = M('plain', 'a01512', .3); OR = M('plain', 'd8761c', .3); WH = M('plain', 'e9e6dd', .5); AM = M('plain', 'ffb648', .6, 0, 0, 1.); RED = M('plain', 'ff3a22', .6, 0, 0, 1.); GK = M('grime', '5f5a52', .7, .5); GA = M('grime', 'a5a098', .5, .7); BR = M('steel', '8d6a3a', .45, .8); EB = M('grime', '86311f', .55, .3)
Xy = lambda y: float(np.interp(y, [.42, .52, .62, .74, .835, .86, .885, .98, 1.02, 1.64], [.79, .815, .835, .85, .852, .861, .852, .843, .834, .697])); px = lambda z: .12 * max(0, z - 1.7) ** 2 + .05 * max(0, -2.2 - z) ** 2
WT = lambda z: lerp(1.0, .935, (z - .84) / 1.4)
def fold(z, t, top, r=.035):
    b = top - r
    if t <= b: return Xy(t) - px(z), t
    a = (t - b) / r; x0 = Xy(b) - px(z) - r
    return (x0 + r * math.cos(a), b + r * math.sin(a)) if a < math.pi / 2 else (x0 - (t - b - r * math.pi / 2), top)
ring = lambda p: list(p.exterior.coords)[:-1]
def rnd(pts, r): return ring(Polygon(pts).buffer(-r).buffer(r, quad_segs=3))
def ins(pts, d): return ring(Polygon(pts).buffer(-d, join_style='mitre'))
IN = lambda s: (lambda f: V(-s, -.15, 0)); parts = []
def new(n, at=(0, 0, 0), glass=False): p = Part(n, at); p.glass = glass; parts.append(p); return p
W = 1.5; AR = .455; WY = .37
D1 = rnd([(-.10, .50), (.79, .50), (.79, .985), (.39, 1.545), (-.10, 1.565)], .035); D2 = rnd([(-.945, .50), (-.17, .50), (-.17, 1.565), (-.90, 1.555), (-.945, 1.0)], .035)
W1 = rnd([(-.055, 1.035), (.685, 1.035), (.375, 1.495), (-.055, 1.515)], .03); W2 = rnd([(-.885, 1.035), (-.215, 1.035), (-.215, 1.515), (-.855, 1.505)], .03)
crease = [.835, .86, .885]
body = new('body')
for s in (1, -1):
    body.panel([(.835, .44), (.835, .985), (.925, .998), (.46, 1.605), (.40, 1.630), (-.93, 1.630), (-1.0, 1.605), (-1.03, 1.0), (-1.03, .44)], [D1, D2], lambda z, y: (s * Xy(y), y, z), PT, th=.05, cut=.09, lines=((), crease + [1.585, 1.61]), m2=PI, inward=IN(s))
    wing = Polygon([(.845, .44), (.845, 1.06), (2.225, 1.06), (2.225, .50), (2.0, .46)]).difference(Point(W, WY).buffer(AR, quad_segs=14)); wing = max(wing.geoms, key=lambda g: g.area) if wing.geom_type != 'Polygon' else wing
    body.panel(ring(wing), [], lambda z, t: (lambda q: (s * q[0], q[1], z))(fold(z, t, WT(z))), PT, th=.012, cut=.08, lines=((), crease + [.905, .92, .94, .96, .98, .99]), m2=DK, inward=IN(s))
    bed = Polygon([(-2.49, .47), (-2.49, 1.10), (-1.062, 1.10), (-1.062, .44)]).difference(Point(-W, WY).buffer(AR, quad_segs=14)); bed = max(bed.geoms, key=lambda g: g.area) if bed.geom_type != 'Polygon' else bed
    body.panel(ring(bed), [], lambda z, t: (lambda q: (s * q[0], q[1], z))(fold(z, t, 1.0, .03)), PT, th=.012, cut=.085, lines=((), crease + [.97, .985, 1.0, 1.017]), m2=PI, inward=IN(s))
    for zc in (W, -W):  # rolled arch lips and liners
        a = [(s * (Xy(max(.42, WY + AR * math.sin(t))) - px(zc + AR * math.cos(t)) + .004), WY + AR * math.sin(t), zc + AR * math.cos(t)) for t in np.linspace(.17, math.pi - .17, 22)]; body.tube(a, .012, PT, 6)
        body.sheet([[(s * x, WY + (AR + .01) * math.sin(t), zc + (AR + .01) * math.cos(t)) for t in np.linspace(-.1, math.pi + .1, 15)] for x in (.84 - px(zc), .52)], BK); body.sheet([[(s * .52, WY + r * math.sin(t), zc + r * math.cos(t)) for t in np.linspace(-.1, math.pi + .1, 15)] for r in (AR + .01, .05)], BK)
    body.tube([(s * .703, 1.632, z) for z in (.41, 0, -.5, -.93)] + [(s * .715, 1.58, -1.005)], .011, PT, 6)
    body.tube([(s * (Xy(1.0) - .005), .992, .925), (s * (Xy(1.3)), 1.3, .695), (s * .705, 1.612, .457)], .011, DK, 6)
    body.box((s * .80, .47, -.08), (.05, .07, 1.78), RU, .015)  # sill
    body.box((s * .825, .445, 2.0), (.02, .03, .3), DK, .006)
    for z in (1.01, -1.055 + .99): pass
    # tail lamp housing and rear post
    body.box((s * .80, .80, -2.50), (.085, .26, .05), DK, .008); body.box((s * .80, .665, -2.487), (.09, .05, .06), PT, .01)
# roof with pressed ribs
body.panel(rnd([(-.708, -1.012), (.708, -1.012), (.708, .450), (-.708, .450)], .04), [], lambda x, z: (x, 1.637 + .038 * (1 - (x / .7) ** 2) + .007 * (sm(.10, .125, abs(abs(x) - .33)) < .5) * sm(-.95, -.85, z) * sm(.40, .30, z) - .03 * sm(.38, .445, z) ** 2 - .022 * sm(.62, .705, abs(x)) ** 2 - .02 * sm(-.95, -1.0, z) ** 2, z), PT, th=.025, cut=.075, lines=([-.69, -.66, .66, .69, -.455, -.43, -.23, -.205, .205, .23, .43, .455], (.38, .41, -.985, -.95, -.85, .3)), m2=HL, inward=lambda f: V(0, -1, 0))
body.panel([(-.795, .50), (.795, .50), (.835, 1.0), (.70, 1.62), (-.70, 1.62), (-.835, 1.0)], [rnd([(-.62, 1.05), (.62, 1.05), (.55, 1.50), (-.55, 1.50)], .05)], lambda x, y: (x, y, -1.015 + .03 * sm(1.0, 1.62, y)), PT, th=.03, cut=.12, lines=((), (1.0,)), m2=PI, inward=lambda f: V(0, 0, 1))
body.tube([(x, y, -1.018 + .03 * sm(1.0, 1.62, y)) for x, y in rnd([(-.62, 1.05), (.62, 1.05), (.55, 1.50), (-.55, 1.50)], .05)], .011, RB, 6, closed=True)
body.box((0, .985, .935), (1.52, .035, .07), PT, .008); body.box((0, 1.004, .945), (1.1, .006, .035), BK, .002); body.box((0, 1.618, .452), (1.36, .035, .035), PT, .01)
ws = lambda x, y: (x, y, lerp(.945, .47, (y - 1.0) / .605) + .045 * (1 - (x / .8) ** 2)); wsp = rnd([(-.775, 1.012), (.775, 1.012), (.675, 1.598), (-.675, 1.598)], .035); body.tube([ws(*p) for p in wsp], .013, RB, 6, closed=True)
# front panel, grille, bay
fz = lambda x, y: 2.238 - .05 * (x / .82) ** 4 - .10 * max(0, .62 - y); gr = rnd([(-.43, .625), (.43, .625), (.43, .87), (-.43, .87)], .02); lb = lambda c: rnd([(c - .13, .615), (c + .13, .615), (c + .13, .875), (c - .13, .875)], .02)
body.panel(rnd([(-.812, .50), (.812, .50), (.812, .918), (-.812, .918)], .02), [gr, lb(.605), lb(-.605)], lambda x, y: (x, y, fz(x, y)), PT, th=.03, cut=.09, m2=DK, inward=lambda f: V(0, 0, -1))
for i in range(8): body.box((0, .643 + i * .0305, 2.222), (.86, .011, .03), DK if i % 2 else ST, .003, seg=1)
for x in (-.215, 0, .215): body.box((x, .748, 2.212), (.014, .245, .03), DK, .003, seg=1)
body.box((0, .75, 2.10), (1.30, .05, .03), FR, .006); body.box((0, .52, 2.10), (1.30, .07, .05), FR, .006); [body.box((s * .47, .70, 2.10), (.05, .42, .04), FR, .006) for s in (1, -1)]
for s in (1, -1):
    body.sheet([[(s * .655, y, z) for z in (.96, 1.3, 1.7, 2.18)] for y in (.935, .72, .55)], PI); body.box((s * .70, .925, 1.56), (.10, .02, 1.24), PI, .004)
body.panel([(-.80, .45), (.80, .45), (.80, .99), (-.80, .99)], [], lambda x, y: (x, y, .955), PI, th=.02, cut=.2, m2=DK, inward=lambda f: V(0, 0, -1)); body.box((.36, .80, .985), (.16, .12, .05), GK, .01); body.cyl((-.3, .86, .96), (-.3, .86, 1.09), .05, GK, 14); body.tube([(.2, .8, 1.0), (.15, .7, 1.2), (.1, .66, 1.3)], .012, RB, 6, smooth=2); body.box((.50, .655, 1.24), (.26, .02, .32), FR, .004)
# bed
for s in (1, -1): body.sheet([[(s * .765, y, z) for z in (-2.47, -1.98, -1.5, -1.09)] for y in (.985, .80, .62)], PI); body.sheet([[(s * (.765 - .0), .62 + .215 * math.sin(t), -W + .43 * math.cos(t)) for t in np.linspace(0, math.pi, 13)], [(s * .56, .62 + .215 * math.sin(t), -W + .43 * math.cos(t)) for t in np.linspace(0, math.pi, 13)]], PI); body.sheet([[(s * .56, .62 + k * .215 * math.sin(t), -W + .43 * math.cos(t)) for t in np.linspace(0, math.pi, 13)] for k in (1, 0)], PI)
rows = [x for i in range(-6, 7) for x in (i * .115 - .032, i * .115 - .024, i * .115 + .024, i * .115 + .032)]; body.sheet([[(max(-.77, min(.77, x)), .622 + (.009 if k % 4 in (1, 2) else 0), z) for k, x in enumerate(rows)] for z in (-2.48, -1.8, -1.075)], PI); body.panel([(-.76, .60), (.76, .60), (.76, .99), (-.76, .99)], [], lambda x, y: (x, y, -1.085), PT, th=.02, cut=.3, m2=PI, inward=lambda f: V(0, 0, 1)); body.tube([(-.76, 1.0, -1.085), (.76, 1.0, -1.085)], .016, PT, 8)
# frame and running gear
for s in (1, -1):
    body.box((s * .42, .44, -.12), (.07, .11, 4.66), FR, .008); body.box((s * .42, .34, -1.5), (.06, .03, 1.1), FR, .006); body.box((s * .42, .375, -1.5), (.06, .02, .8), FR, .005); body.tube([(s * .55, .55, 1.5), (s * .55, .42, 1.5)], .03, FR, 8)
for z in (2.0, .9, -.4, -1.1, -2.3): body.box((0, .44, z), (.80, .08, .07), FR, .008)
for z in (W, -W): body.cyl((-.62, WY, z), (.62, WY, z), .04, FR, 10)
body.lathe([(0, -.11), (.09, -.09), (.125, 0), (.09, .09), (0, .11)], FR, (.05, WY, -W), 0, 14); body.tube([(0, .42, .9), (0, .40, -.3), (.05, .37, -1.4)], .035, FR, 8); body.tube([(-.25, .5, 1.2), (-.28, .36, .6), (-.30, .34, -.6), (-.52, .33, -1.1), (-.55, .33, -2.2), (-.60, .34, -2.62)], .028, RU, 8, smooth=1); body.cyl((-.30, .34, .2), (-.30, .34, -.5), .07, RU, 12); body.box((.48, .46, -.62), (.5, .2, .62), FR, .03)
# cabin
body.sheet([[(x, .50 + (.06 if abs(x) < .14 else 0), z) for x in (-.80, -.16, -.12, .12, .16, .80)] for z in (-1.0, -.1, .55)] + [[(x, .72, .88) for x in (-.80, -.16, -.12, .12, .16, .80)]], DK)
body.box((0, .905, .745), (1.50, .19, .30), TR, .04, seg=3); body.box((0, .80, .69), (1.46, .10, .16), TR, .03); body.box((.38, 1.005, .70), (.46, .10, .17), TR, .03, seg=3); body.box((.38, .985, .617), (.40, .115, .012), BK, .004)
body.box((-.02, .885, .592), (.24, .075, .02), DK, .004); body.box((-.02, .892, .580), (.16, .030, .006), M('plain', '8a3d12', .4), .001); [body.cyl((x, .888, .585), (x, .888, .562), .015, ST, 12) for x in (-.125, .085)]; body.box((-.48, .895, .592), (.40, .11, .016), TR, .006); body.box((-.48, .93, .580), (.05, .014, .012), ST, .003)
for x in (-.28, -.20): body.box((x, .96, .60), (.07, .035, .01), BK, .002)
for c, r in ((.49, .046), (.38, .034), (.285, .046)):
    body.lathe([(r + .007, .0), (r + .007, .012), (r, .012), (r, .004)], ST, (c, .988, .6105), 2, 24, True)
    for i in range(11): a = math.radians(225 - i * 27); q = r * .80; body.box((c - q * math.cos(a), .988 + q * math.sin(a), .6075), (.0035 if i % 5 else .005, r * (.16 if i % 5 else .26), .002), RED if i > 8 else AM, 0, rot(2, -math.degrees(a) * -1 * -1 + 90))
body.tube([(.38, .80, .78), (.38, .975, .545)], .022, DK, 10); body.tube([(.05, .55, .32), (.05, .72, .30), (.04, .84, .25)], .010, ST, 8, smooth=1); body.lathe([(0, -.02), (.018, -.014), (.022, 0), (.018, .014), (0, .02)], BK, (.04, .855, .245), 1, 12); body.tube([(.17, .57, .1), (.17, .70, .2)], .012, DK, 8); [body.box((x, .62, .70), (.05, .075, .012), RB, .004, rot(0, -30)) for x in (.28, .38, .48)]
body.box((0, 1.52, .50), (.20, .055, .02), BK, .008); body.box((0, 1.52, .4885), (.186, .043, .003), MR, 0); body.tube([(0, 1.60, .47), (0, 1.55, .49)], .006, BK, 6); [body.box((s * .33, 1.598, .385), (.36, .012, .12), HL, .005, rot(0, 3)) for s in (1, -1)]; body.box((0, 1.650, -.25), (.10, .012, .07), WH, .005)
def seat(x, z, w, h=.56):
    body.box((x, .60, z), (w * .9, .12, .42), BK, .02); body.box((x, .70, z), (w, .13, .46), SE, .05, seg=3); body.box((x, .735, z), (w * .62, .085, .40), SL, .03, seg=3); r = rot(0, -14); body.box((x, .735 + h / 2, z - .245 - .03), (w, h, .12), SE, .045, r, 3, .9); body.box((x, .735 + h / 2, z - .215 - .03), (w * .60, h * .84, .10), SL, .03, r, 3, .9)
seat(.38, .10, .50); seat(-.38, .10, .50); seat(0, -.66, 1.36, .48); [body.box((s * .38, 1.35, -.255), (.25, .13, .08), SE, .03, rot(0, -10), 3) for s in (1, -1)]
# ---------------- parts that come off
def door(n, poly, win, s, hz, mirror):
    at = V(s * .85, .50, hz); q = lambda z, y, d=0.: (s * (Xy(y) - d) - at.x, y - at.y, z - at.z); p = new(n, at); pl = ins(poly, .0055); p.panel(pl, [win], lambda z, y: q(z, y), PT, th=.034, cut=.085, lines=((), crease), m2=PT, inward=IN(s)); z0, z1 = min(a for a, b in pl), max(a for a, b in pl)
    p.panel(rnd([(z0 + .035, .545), (z1 - .04, .545), (z1 - .04, .975), (z0 + .035, .99)], .03), [], lambda z, y: q(z, y, .036), TR, th=.03, cut=.25, inward=lambda f: V(s, 0, 0)); p.box(q((z0 + z1) / 2, .80, .085), (.05, .045, (z1 - z0) * .45), SL, .015, seg=3); p.cyl(q(z1 - .2, .72, .06), q(z1 - .2, .72, .10), .022, ST, 12); p.tube([q(z1 - .2, .72, .095), q(z1 - .26, .68, .10)], .007, ST, 6)
    p.tube([q(*w, -.001) for w in win], .009, RB, 6, closed=True); hx = z0 + .085; p.box(q(hx, .905, -.014), (.018, .026, .13), CH, .007); p.cyl(q(hx - .03, .873, -.0), q(hx - .03, .873, -.008), .009, ST, 10); p.box(q((z0 + z1) / 2, .655, -.007), (.014, .035, z1 - z0 - .03), DK, .006)
    if mirror: p.tube([q(z1 - .10, .97, 0), q(z1 - .08, 1.02, -.07), q(z1 - .10, 1.10, -.12)], .009, DK, 6, smooth=1); p.box(q(z1 - .10, 1.15, -.135), (.17, .16, .03), DK, .012); p.box(q(z1 - .117, 1.15, -.135), (.145, .135, .002), MR, 0)
    g = new(n + 'g', at, True); g.panel(ins(win, -.004), [], lambda z, y: q(z, y, .017), M('plain', '9fb6b4', .05), th=.004, cut=.5, bev=0, inward=IN(s))
for s, c in ((1, 'L'), (-1, 'R')): door('doorF' + c, D1, W1, s, .785, True); door('doorR' + c, D2, W2, s, -.175, False)
hy = lambda x, z: WT(z) + .004 + .026 * (1 - (x / .735) ** 4) + .012 * (1 - sm(.0, .03, abs(abs(x) - .40) - .09)) * sm(1.0, 1.08, z) * sm(2.14, 2.02, z) - .022 * sm(2.15, 2.235, z) ** 2
p = new('hood', (0, 1.0, .975)); rb = [s * v for s in (1, -1) for v in (.28, .295, .31, .49, .505, .52)]; p.panel(rnd([(-.737, .975), (.737, .975), (.737, 2.232), (-.737, 2.232)], .02), [], lambda x, z: (x, hy(x, z) - 1.0, z - .975), PT, th=.014, cut=.10, lines=(rb, (1.0, 1.04, 1.08, 2.02, 2.06, 2.1, 2.14, 2.18, 2.21)), m2=PI, inward=lambda f: V(0, -1, 0)); p.tube([(-.55, -.015, .1), (.55, -.045, 1.15)], .014, PI, 6); p.tube([(.55, -.015, .1), (-.55, -.045, 1.15)], .014, PI, 6); p.box((0, -.085, 1.20), (.06, .05, .03), ST, .006)
p = new('tailgate', (0, .605, -2.497)); inn = lambda x, y: sm(.0, .02, min(.62 - abs(x), y - .665, .925 - y)); p.panel(rnd([(-.752, .605), (.752, .605), (.752, .998), (-.752, .998)], .015), [], lambda x, y: (x, y - .605, -.014 + .012 * inn(x, y)), PT, th=.03, cut=.11, lines=([-.62, -.61, -.60, .60, .61, .62], [.665, .675, .685, .905, .915, .925]), m2=PI, inward=lambda f: V(0, 0, 1)); p.box((0, .325, -.022), (.16, .035, .02), CH, .006); p.tube([(-.745, .393, .002), (.745, .393, .002)], .014, PT, 8)
for s, c in ((1, 'L'), (-1, 'R')):
    at = (s * .605, .745, 2.20); p = new('lamp' + c, at); p.panel(ins(lb(0), .004), [rnd(arc(0, .745, .101, 0, 342, 24), .001)], lambda x, y: (x, y - .745, .028), DK, th=.03, cut=.12, inward=lambda f: V(0, 0, -1)); p.lathe([(.103, .03), (.110, .034), (.110, .024), (.100, .018), (.088, -.02), (.05, -.05), (0, -.056)], [CH, CH, CH, CH, CH, CH], ax=2, n=28, flip=True); p.lathe([(0, .012), (.012, .008), (.016, -.03), (0, -.05)], WH, ax=2, n=12)
    g = new('lamp' + c + 'g', at, True); g.lathe([(0, .044), (.05, .040), (.085, .029), (.101, .018)], M('plain', 'fff3d0', .08), ax=2, n=24)
bm_ = lambda x: 2.335 - .09 * (abs(x) / .87) ** 3
p = new('bumperF', (0, .50, 2.24)); xs = np.linspace(-.87, .87, 17); prof = [(-.060, -.02), (-.066, .0), (-.045, .030), (-.012, .038), (.012, .038), (.045, .030), (.062, .004), (.056, -.02)]; p.sheet([[(x, a, bm_(x) - 2.24 + b) for x in xs] for a, b in prof], CH); p.sheet([[(x, a, bm_(x) - 2.24 + b) for x in xs[::-1]] for a, b in ((-.060, -.02), (.056, -.02))], FR); [p.box((s * .865, 0, .02), (.03, .13, .16), RB, .012) for s in (1, -1)]; [p.box((s * .60, .0, bm_(.6) - 2.24 + .036), (.17, .05, .02), OR, .006) for s in (1, -1)]; [p.box((s * .42, -.02, -.03), (.05, .07, .20), FR, .006) for s in (1, -1)]; p.box((0, 0, bm_(0) - 2.24 + .046), (.34, .105, .006), WH, .002); [p.tube([(s * .30, -.05, .09), (s * .30, -.075, .13), (s * .30, -.06, .16), (s * .30, -.03, .15)], .010, EB, 6, smooth=1) for s in (1, -1)]
p = new('bumperR', (0, .50, -2.52)); p.box((0, 0, -.06), (1.62, .11, .09), CH, .025, seg=3); p.box((0, .057, -.06), (1.2, .006, .07), RB, .002); [p.box((s * .42, -.02, .02), (.05, .07, .14), FR, .006) for s in (1, -1)]; p.box((0, -.05, -.12), (.07, .03, .16), FR, .006); p.lathe([(0, .055), (.018, .05), (.026, .032), (.02, .012), (.014, 0), (.022, -.006), (0, -.006)], CH, (0, -.03, -.17), 1, 14); p.box((.52, .0, -.108), (.30, .09, .004), WH, .001)
g = new('tailg', (0, 0, 0), True); [g.box((s * .80, .845, -2.528), (.066, .15, .014), M('plain', 'd02018', .25), .005) for s in (1, -1)]; [g.box((s * .80, .725, -2.528), (.066, .07, .014), M('plain', 'e08a30', .25), .005) for s in (1, -1)]
g = new('front glass', (0, 0, 0), True); g.name = 'windg'; g.panel(ins(wsp, -.004), [], lambda x, y: ws(x, y), M('plain', '9fb6b4', .05), th=.005, cut=.12, bev=0, inward=lambda f: V(0, 0, -1)); g = new('backg', (0, 0, 0), True); g.panel(rnd([(-.62, 1.05), (.62, 1.05), (.55, 1.50), (-.55, 1.50)], .05), [], lambda x, y: (x, y, -1.008 + .03 * sm(1, 1.62, y)), M('plain', '9fb6b4', .05), th=.004, cut=.6, bev=0, inward=lambda f: V(0, 0, 1))
def wiper(n, x): p = new(n, (x, 1.008, 1.005)); p.cyl((0, -.01, 0), (0, .02, .0), .012, DK, 10); p.tube([(0, .012, .006), (-.20, .020, .008), (-.27, .03, .004)], .005, DK, 5); p.box((-.33, .034, .002), (.40, .012, .008), RB, .002, rot(2, 0))
wiper('wipeL', .62); wiper('wipeR', -.02)
p = new('steer', (.38, 1.000, .512)); tl = rot(0, 38); q = lambda x, y, z=0: tuple((tl @ V(x, y, z)).xyz)
# the wheel is flat in x/y here, the game tilts it
p.tube([(.185 * math.cos(a), .185 * math.sin(a), 0) for a in np.linspace(0, 2 * math.pi, 33)[:-1]], .0125, RB, 8, closed=True); [p.tube([(.04 * math.cos(a), .04 * math.sin(a), .03), (.178 * math.cos(a), .178 * math.sin(a), .0)], .010, ST, 6) for a in map(math.radians, (200, 340, 270))]; p.lathe([(0, -.014), (.035, -.012), (.05, .0), (.048, .035), (0, .04)], DK, ax=2, n=20)
p = new('needle', (0, 0, 0)); p.box((0, .016, 0), (.0035, .042, .002), RED, 0)
# wheel, axle along x, outside towards +x
def wheel(n, studs):
    p = new(n, (.755, WY, W)); R_, w = .37, .105 if not studs else .115; tp = [(.215, .085), (.235, w - .005), (.29, w + .008), (.335, w), (.352, w - .012), (.358, w - .03), (.358, -w + .03), (.352, -w + .012), (.335, -w), (.29, -w - .008), (.235, -w + .005), (.215, -.085)]; p.lathe(tp, RB, n=36)
    N = 34 if not studs else 26
    for i in range(N):
        for j, (x, tw) in enumerate(((.062, 14), (.021, -10), (-.021, 10), (-.062, -14)) if not studs else ((.072, 20), (.024, -24), (-.024, 24), (-.072, -20))):
            a = 2 * math.pi * (i + (j % 2) * .5) / N; r = .362 if not studs else .363; h = .016 if not studs else .026; p.box((x, r * math.cos(a), r * math.sin(a)), (.036 if not studs else .042, h, .046 if not studs else .056), RB, 0, rot(0, math.degrees(a)) @ rot(1, tw))
            if studs and (i + j) % 2: p.cyl((x, .372 * math.cos(a), .372 * math.sin(a)), (x, .382 * math.cos(a), .382 * math.sin(a)), .006, CH, 6, bev=0)
    RM = M('paint', 'd9cfb6', .5, .1, 0) if not studs else M('paint', '3d4247', .5, .2, 0); dish = lambda r: float(np.interp(r, [0, .05, .085, .12, .165, .19, .205], [.055, .055, .045, .022, .018, .035, .06])); hs = [rnd(arc(.143 * math.cos(a), .143 * math.sin(a), .0175, 0, 330, 11), .0005) for a in np.linspace(0, 2 * math.pi, 9)[:-1]]
    p.panel(arc(0, 0, .205, 0, 350, 35), hs, lambda a, b: (dish(math.hypot(a, b)), a, b), RM, th=.008, cut=.045, bev=0, inward=lambda f: V(-1, 0, 0)); p.lathe([(.203, .06), (.212, .075), (.222, .092), (.226, .088), (.218, .07), (.208, .02), (.208, -.05), (.222, -.092)], RM, n=36, flip=True); p.lathe([(.035, .05), (.04, .075), (.034, .088), (0, .092)], GK, n=16); [p.cyl((.045, .068 * math.cos(a), .068 * math.sin(a)), (.064, .068 * math.cos(a), .068 * math.sin(a)), .0095, ST, 6, bev=.002) for a in np.linspace(0, 2 * math.pi, 7)[:-1]]; p.lathe([(0, .0), (.12, 0), (.12, -.05), (0, -.05)], RU, n=18)
wheel('wheel', 0); wheel('wheelS', 1)
# engine: a straight four with its pan filter, belts and wires. origin at its middle
p = new('engine', (.02, .632, 1.50)); p.box((0, -.03, 0), (.26, .26, .50), GK, .018); p.box((0, .125, 0), (.20, .07, .50), GA, .012); p.box((.0, .19, 0), (.15, .075, .48), EB, .026, seg=3); [p.box((x, .229, 0), (.008, .006, .40), EB, .002) for x in (-.03, 0, .03)]; p.lathe([(0, .03), (.026, .028), (.028, .0), (0, 0)], DK, (.02, .228, .15), 1, 14); p.box((0, -.20, .02), (.22, .10, .40), DK, .02)
for i in range(4): z = -.18 + i * .12; p.box((.155, .03, z), (.06, .09, .07), GA, .012); p.tube([(-.10, .10, z), (-.19, .09, z), (-.225, .0, z * .8), (-.235, -.09, z * .4)], .019, RU, 8, smooth=1); p.cyl((.105, .12, z), (.155, .155, z), .008, WH, 8); p.tube([(.155, .155, z), (.20, .22, z * .7), (.14, .265, -.20 + i * .01), (.06, .24, -.255)], .0055, DK, 5, smooth=2); [p.box((s * .131, -.09 + .05 * k, z), (.012, .02, .06), GK, .004, seg=1) for k in range(2) for s in (1, -1)]
p.tube([(-.235, -.07, -.10), (-.235, -.09, 0), (-.235, -.07, .10)], .026, RU, 8); p.lathe([(.05, .22), (.145, .225), (.155, .24), (.155, .285), (.145, .297), (.02, .305), (0, .305)], [DK, DK, EB, CH, CH, CH], (.17, 0, -.02), 1, 28); p.lathe([(0, .33), (.014, .326), (.014, .30), (0, .30)], ST, (.17, 0, -.02), 1, 10); p.cyl((.17, .06, -.02), (.17, .225, -.02), .045, GA, 14)
fan = .285; p.lathe([(.0, 0), (.07, 0), (.075, .01), (.066, .018), (.075, .026), (.07, .036), (0, .036)], GA, (0, -.10, fan - .03), 2, 20); p.lathe([(.0, 0), (.055, 0), (.06, .01), (.05, .018), (.06, .026), (.055, .036), (0, .036)], GA, (0, .07, fan - .03), 2, 20); p.lathe([(.0, 0), (.035, 0), (.04, .01), (.03, .018), (.04, .026), (.035, .036), (0, .036)], GA, (.17, .00, fan - .03), 2, 16); p.lathe([(0, -.07), (.06, -.07), (.066, -.05), (.066, .05), (.058, .07), (0, .07)], GA, (.17, .0, .165), 2, 18)
p.tube([(.055 * math.cos(a), .07 + .055 * math.sin(a), fan - .012) for a in np.linspace(.3, math.pi, 8)] + [(.072 * math.cos(a), -.10 + .072 * math.sin(a), fan - .012) for a in np.linspace(math.pi, 1.75 * math.pi, 8)] + [(.17 + .036 * math.cos(a), .036 * math.sin(a), fan - .012) for a in np.linspace(-.6, 1.1, 5)], .008, RB, 5, closed=True); [p.box((.085 * math.cos(a), .07 + .085 * math.sin(a), fan + .025), (.055, .11, .005), DK, .002, rot(2, math.degrees(a) - 90) @ rot(1, 24), 1) for a in np.linspace(0, 2 * math.pi, 7)[:-1]]; p.cyl((0, .13, .25), (0, .13, .31), .028, GA, 12); [p.box((s * .17, -.12, 0), (.10, .03, .07), FR, .006) for s in (1, -1)]
p = new('radiator', (0, .735, 2.045)); p.box((0, 0, 0), (.50, .30, .035), BK, .002); [p.box((-.24 + i * .0137, 0, 0), (.003, .30, .042), GA, 0) for i in range(36)]; [p.box((0, -.145 + i * .0193, 0), (.49, .0035, .046), BR, 0) for i in range(16)]; p.box((0, .175, 0), (.53, .065, .075), BR, .02, seg=3); p.box((0, -.172, 0), (.53, .055, .07), BR, .018, seg=3); [p.box((s * .262, 0, 0), (.022, .36, .055), GK, .005) for s in (1, -1)]; p.lathe([(0, .245), (.03, .243), (.034, .235), (.034, .215), (.022, .212), (.022, .20)], CH, (-.16, 0, 0), 1, 16); p.cyl((.17, .18, -.02), (.17, .18, -.09), .022, BR, 12); p.cyl((-.17, -.175, -.02), (-.17, -.175, -.09), .022, BR, 12); [p.box((s * .285, y, 0), (.03, .045, .012), GK, .003) for s in (1, -1) for y in (.11, -.11)]; p.tube([(.17, .18, -.085), (.17, .18, -.14), (.10, .15, -.20)], .024, RB, 8, smooth=2)
p = new('battery', (.50, .745, 1.24)); BX = M('rubber', '23262b', .6); p.box((0, -.02, 0), (.175, .15, .25), BX, .008); p.box((0, .062, 0), (.18, .025, .255), M('rubber', '34383e', .55), .006); [p.cyl((.0, .07, -.075 + i * .03), (0, .082, -.075 + i * .03), .010, M('plain', 'c9a02a', .5), 10) for i in range(6)]; p.cyl((.055, .07, .095), (.055, .10, .095), .011, ST, 10); p.cyl((.055, .07, -.095), (.055, .10, -.095), .011, ST, 10); p.box((.055, .088, .095), (.045, .018, .05), RD, .005); p.box((.055, .088, -.095), (.045, .018, .05), M('plain', '1c1d20', .5), .005); p.box((.0885, -.01, 0), (.002, .09, .17), M('card', 'd9a520', .6), 0); p.box((.0895, .005, .0), (.001, .03, .15), M('plain', '8b1a12', .6), 0); p.tube([(-.05, .07, -.10), (-.05, .11, -.07), (-.05, .11, .07), (-.05, .07, .10)], .007, DK, 6, smooth=1)
objs = [build(p) for p in parts]; show = [o for o in objs if o.name not in ('wheelS', 'needle')]; ex = []
for s, z in ((-1, W), (1, -W), (-1, -W)): o = bpy.data.objects.new('x', bpy.data.objects['wheel'].data); bpy.context.scene.collection.objects.link(o); o.location = Z((s * .755, WY, z)); o.rotation_euler[2] = 0 if s > 0 else math.pi; ex.append(o)
for o in objs: o.hide_render = o.name in ('wheelS', 'needle')
if len(sys.argv) > 2:
    f = sys.argv[2]; X = show + ex; st = bpy.data.objects['steer']; st.rotation_euler = (math.radians(-38 + 0), 0, 0)
    for e in ex: e['glass'] = 0
    pr = {'a': ((4.2, 1.7, 5.0), (0, .75, .1), 48), 'b': ((-4.6, 2.2, -4.6), (0, .75, -.2), 48), 'c': ((.38, 1.28, -.02), (.30, .98, 1.3), 20), 'd': ((.5, 1.9, 3.0), (0, .7, 1.5), 40), 'e': ((5.6, .9, 0), (0, .85, 0), 48)}
    for k in (sys.argv[3] if len(sys.argv) > 3 else 'abcde'):
        h = bpy.data.objects['hood']; h.hide_render = k == 'd'; look([o for o in X if not o.hide_render], f + k + '.jpg', *pr[k][:2], lens=pr[k][2], samples=20); h.hide_render = False
else: pass
if sys.argv[1] != '-':
    [bpy.data.objects.remove(o) for o in ex]; [bpy.data.objects.remove(bpy.data.objects[n]) for n in ('floor',) if n in bpy.data.objects]; g = [o for o in objs if o['glass']]
    solo = [o for o in objs if o.name in ('engine', 'radiator', 'battery', 'wheel', 'wheelS', 'steer', 'needle')]; car = [o for o in objs if o not in solo and o not in g]
    for o in g + solo: o.hide_render = True
    shade(car, .45)
    for o in car: o.hide_render = True
    for o in solo: o.hide_render = False; shade([o], .25, 32); o.hide_render = True
    pack(objs, sys.argv[1])
