# Chair, table, revolver, cup, dice, bottle, guitar, mug. Lit live, so no lightmap. python3 props.py
from geo import *
fresh(); M = dict(wood=material('wood'), paint=material('paint'), metal=material('metal')); out = {}
TILE['metal'] = .5
def keep(n, G, bevel=0, seg=2):
    o = G.obj(n, M)
    if bevel: w = o.modifiers.new('w', 'WELD'); w.merge_threshold = 1e-5; b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = np.radians(35); b.harden_normals = True
    for k, v in dump(o, lm=False).items(): out[n + '.' + k] = v
    bpy.data.objects.remove(o)
# chair: ladder back, seat top .47, faces -z (sitter looks to -z), back at +z
G = Set(); c = 'a85032'
for x in (-.2, .2): G.box((x, .235, -.18), (.045, .47, .045), c); G.box((x, .60, .205), (.045, 1.02, .04), c, r=rot(x=6)); G.box((x, .06, .16), (.043, .16, .043), c); G.box((x * .98, .16, 0), (.028, .035, .36), c)
G.box((0, .475, -.0), (.46, .035, .44), 'bc6038'); G.box((0, .42, -.18), (.36, .05, .022), c); G.box((0, .20, -.18), (.36, .035, .022), c)
for y, h in ((.66, .075), (.82, .075), (.99, .11)): G.box((0, y, .205 + (y - .60) * .105), (.40, h, .022), 'bc6038', r=rot(x=6))
keep('chair', G, .006, 1)
# round table: the top disc takes its own drawn texture, uv = position
G = Set(); G.lathe((0, 0, 0), [(.985, .735), (1.0, .745), (1.0, .785), (.992, .797), (.975, .80)], '8a3422', 'wood', 72); G.lathe((0, 0, 0), [(.0, .70), (.94, .70), (.94, .735), (.985, .735)], '4a1f16', 'wood', 48)
G.lathe((0, 0, 0), [(.40, 0), (.40, .05), (.30, .08), (.13, .13), (.10, .28), (.14, .42), (.10, .56), (.16, .68), (.30, .70)], '7e2f20', 'wood', 24); keep('table', G)
# revolver, barrel along -z, grip down -y, origin at the trigger guard
G = Set(); st, br, wd, dk = '6a6258', 'b08a44', '7a4326', '2a2622'; q = rot(y=90)
def along(z, pr, col, n=16, y=.0, x=0, mat='metal'): G.lathe((x, y, z), pr, col, mat, n, rot(x=-90))
along(-.055, [(0, 0), (.0125, 0), (.0125, .012), (.0105, .02), (.0098, .15), (.0118, .153), (.0118, .165), (.0072, .165), (.0066, .12), (0, .12)], st, 16, .034); along(-.05, [(0, 0), (.0055, 0), (.0055, .11), (0, .112)], st, 10, .017)
G.box((0, .046, -.215), (.004, .012, .012), br, 'metal'); G.ext((0, 0, 0), [(-.055, .012), (.052, .012), (.052, .052), (-.055, .052)][::1], .012, st, 'metal', q)
cy = []; n = 24; pr = [(.0235, 0), (.0245, .003), (.0245, .042), (.0225, .047)]
G.lathe((0, .031, .034), [(0, 0)] + pr + [(0, .047)], '7a7064', 'metal', 24, rot(x=-90))
for i in range(6): a = i * np.pi / 3; G.lathe((np.sin(a) * .0148, .031 + np.cos(a) * .0148, -.0135), [(.0058, 0), (0, 0.0002)], '0c0a09', 'metal', 10, rot(x=-90)); b = a + np.pi / 6; G.box((np.sin(b) * .0238, .031 + np.cos(b) * .0238, .004), (.0062, .004, .030), '3a342e', 'metal', r=rot(z=-np.degrees(b)))
F = [(-.06, .010), (.050, .010), (.060, .002), (.074, -.012), (.082, .004), (.080, .026), (.070, .050), (.045, .058), (.038, .058), (.038, .006), (-.018, .006), (-.018, .058), (-.06, .052)]
G.ext((0, 0, 0), [(-x, y) for x, y in F][::1], .019, st, 'metal', q)
G.ext((0, 0, 0), [(-x, y) for x, y in [(.052, .004), (.076, -.014), (.092, -.055), (.112, -.088), (.108, -.102), (.082, -.108), (.070, -.092), (.062, -.055), (.048, -.022)]], .030, wd, 'wood', q); G.ext((0, 0, 0), [(-x, y) for x, y in [(.050, .002), (.078, -.012), (.094, -.054), (.115, -.090), (.110, -.106), (.080, -.112), (.066, -.092), (.059, -.055), (.045, -.022)]], .013, br, 'metal', q)
for x in (-.016, .016): G.lathe((x, -.052, .078), [(0, .002), (.005, .001), (.005, -.002)], br, 'metal', 8, rot(z=-90 if x > 0 else 90))
P = [(-.012 + .026 * np.cos(t) + .012, -.014 + .024 * np.sin(t)) for t in np.linspace(np.pi, 2 * np.pi, 9)]
for (a, b), (c_, d) in zip([(-.026, .008)] + P, P + [(.028, .006)]): G.rod((0, b, a), (0, d, c_), .0036, col=br, mat='metal', n=6)
G.ext((0, 0, 0), [(-x, y) for x, y in [(.0, .006), (.008, .006), (.004, -.012), (.007, -.024), (.002, -.024), (-.003, -.010)]], .006, st, 'metal', q); G.ext((0, 0, 0), [(-x, y) for x, y in [(.060, .028), (.074, .030), (.082, .052), (.096, .062), (.094, .068), (.078, .066), (.066, .052)]], .009, st, 'metal', q)
keep('gun', G, .0014, 2)
# leather cup, stands mouth down, origin on the table
G = Set(); G.lathe((0, 0, 0), [(.041, .012), (.040, .0), (.049, .0), (.051, .006), (.049, .013), (.0455, .017), (.039, .098), (.042, .102), (.042, .109), (.037, .113), (0, .114)], '6b3a22', 'paint', 26, cols=['2a1610', '2a1610', '8a5a30', '8a5a30', '8a5a30', '6b3a22', '8a5a30', '8a5a30', '7a4628', '5a2e1a']); G.lathe((0, 0, 0), [(.0, .096), (.034, .092), (.041, .010)], '1c0f0a', 'paint', 20); keep('cup', G)
# poison bottle
G = Set(); G.lathe((0, 0, 0), [(0, 0), (.029, 0), (.032, .004), (.032, .068), (.028, .080), (.013, .092), (.0125, .108), (.016, .110), (.016, .117), (0, .117)], '8f7a1e', 'metal', 22); G.lathe((0, .112, 0), [(.0105, 0), (.012, .020), (0, .021)], 'b58a5a', 'paint', 12); keep('bottle', G)
G = Set(); G.lathe((0, 0, 0), [(.0326, .012), (.0326, .062)], 'ffffff', 'paint', 22); keep('label', G)
# die, 16 mm
G = Set(); G.box((0, 0, 0), (.017, .017, .017), 'd8b878', 'paint', jit=0); keep('die', G, .0022, 2)
# guitar, face to +z, neck to +x
G = Set(); t = np.linspace(0, 2 * np.pi, 41)[:-1]; ol = [(-.02 + .235 * np.cos(a) - .03 * (np.cos(a) > 0) * 0, (.165 - .045 * np.exp(-((np.cos(a) - .12) / .28) ** 2) - .03 * max(0, np.cos(a))) * np.sin(a)) for a in t]
G.ext((0, 0, 0), ol, .085, 'a8622c', 'wood'); G.ext((0, 0, .0435), [(x * .93, y * .92) for x, y in ol], .002, 'd09a50', 'wood'); G.lathe((.06, 0, .0445), [(.043, 0), (.0, .0012)], '120b08', 'paint', 20, rot(x=90)); G.lathe((.06, 0, .0443), [(.050, 0), (.043, .0014)], '5a2a18', 'paint', 20, rot(x=90))
G.box((.37, 0, .040), (.44, .046, .026), '6a3a22'); G.box((.34, 0, .055), (.50, .042, .006), '22130c'); G.box((.635, 0, .032), (.12, .062, .018), '4a2616', r=rot(y=10)); G.box((-.13, 0, .049), (.028, .09, .010), '22130c')
for i in range(6): G.rod((-.13, -.016 + i * .0064, .057), (.585, -.013 + i * .0052, .0605), .0008, col='d8d0c0', n=3); G.lathe((.60 + (i % 3) * .032, .042 if i > 2 else -.042, .034), [(.006, -.01), (.006, .01), (0, .01)], 'c8b070', 'paint', 6)
keep('guitar', G, .003, 1)
write('props.bin', out, lm=False)
