// Turns of each bone in degrees, in the figure's own space: x to its left, y up, z the way it faces.
// Arms rest half lowered (45). armL z: +45 straight out, -40 hanging down. Mirror for R. drop: hips up or down, metres.
const both = (n, [x, y, z]) => ({ [n + 'L']: [x, y, z], [n + 'R']: [x, -y, -z] });
const arms = (a, f = a, h = f) => ({ ...both('arm', a), ...both('fore', f), ...both('hand', h) }), legs = (a, s = a, f = [0, 0, 0]) => ({ ...both('leg', a), ...both('shin', s), ...both('foot', f) });
export const POSES = {
  stand: { ...arms([0, 0, -38]) },
  tee: { ...arms([0, 0, 45]) },
  star: { ...arms([0, 0, 80]), ...legs([0, 0, 28]), drop: -.05 },
  up: { ...arms([0, 0, 128]) },
  slim: { ...arms([0, 0, -45]), ...legs([0, 0, -3]) },
  sit: { ...arms([-25, 0, -30], [-60, 0, -20]), ...legs([-85, 0, 6], [-80, 0, 6], [-80, 0, 6]), drop: -.38 },
  crouch: { hips: [28, 0, 0], spine: [38, 0, 0], chest: [50, 0, 0], head: [30, 0, 0], ...arms([-30, 0, -40], [-70, 0, -40]), ...legs([-95, 0, 8], [48, 0, 8]), drop: -.24 },
  ball: { hips: [40, 0, 0], spine: [65, 0, 0], chest: [85, 0, 0], head: [115, 0, 0], ...arms([-5, 0, -50], [-75, 0, -60]), ...legs([-112, 0, 0], [40, 0, 0], [0, 0, 0]), drop: -.26 },
  side: { hips: [0, 0, 12], spine: [0, 0, 0], chest: [0, 0, -14], head: [0, 0, -30], armL: [0, 0, 100], foreL: [0, 0, 150], handL: [0, 0, 170], armR: [0, 0, 45], foreR: [0, 0, 95], handR: [0, 0, 110], legR: [0, 0, -25], shinR: [0, 0, 0] },
  // lying down, for a figure stuck on the floor. On a wall they give a thin side view
  flank: { roll: [0, 90, 0], lift: .135, hips: [0, 0, 0], head: [6, 0, 10], armL: [-20, 0, -38], foreL: [-55, 0, -30], handL: [-55, 0, -30], armR: [-70, 0, 60], foreR: [-120, 0, 70], handR: [-120, 0, 70], legL: [-34, 0, 0], shinL: [22, 0, 0], footL: [22, 0, 0], legR: [-8, 0, 0], shinR: [14, 0, 0], footR: [14, 0, 0] },
  belly: { roll: [0, 180, 0], lift: .02, head: [0, 40, 0], ...arms([0, 0, 70], [0, 0, 150]), ...legs([0, 0, 14]) },
  curl: { roll: [0, 90, 0], lift: .1, hips: [10, 0, 0], spine: [32, 0, 0], chest: [48, 0, 0], head: [62, 0, 0], ...arms([-45, 0, -42], [-95, 0, -35]), ...legs([-98, 0, 0], [28, 0, 0], [10, 0, 0]) },
  aim: { ...arms([0, -68, 42], [0, -98, 45]) },
};
