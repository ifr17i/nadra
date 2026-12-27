// Sticking to surfaces, being seen, being buried. three.js 0.170+.
import * as T from 'three';
const v = new T.Vector3(), w = new T.Vector3(), ray = new T.Raycaster();
// back against whatever was hit: wall, ceiling, floor or the side of a crate. cam decides which way is up on flat ones
export function stick(root, hit, cam, spin = 0, gap = .1) {
  const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld), up = new T.Vector3(0, 1, 0); if (n.dot(cam.getWorldPosition(v).sub(hit.point)) < 0) n.negate(); if (Math.abs(n.y) > .8) cam.getWorldDirection(up).setY(0);
  up.addScaledVector(n, -up.dot(n)).normalize().applyAxisAngle(n, spin); root.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3().crossVectors(up, n), up, n)); root.position.copy(hit.point).addScaledVector(n, gap).addScaledVector(up, -.6); root.updateMatrixWorld(true);
}
const spots = body => ['head', 'chest', 'hips', 'handL', 'handR', 'shinL', 'shinR', 'footL', 'footR'].map(b => body.bones[b].getWorldPosition(new T.Vector3()));
// 0..1: how much of this body the hunter has on screen with nothing in between. fov: narrower than the real one, so the corner of the eye earns nothing
export function seen(cam, body, solids, far = 18, fov = 34) {
  const eye = cam.getWorldPosition(new T.Vector3()), dir = cam.getWorldDirection(new T.Vector3()), all = spots(body); let k = 0;
  for (const p of all) { v.copy(p).sub(eye); const d = v.length(); v.normalize(); if (d > far || v.dot(dir) < Math.cos(fov * Math.PI / 180)) continue; ray.set(eye, v); ray.far = d - .14; if (!ray.intersectObjects(solids, true).length) k++; } ray.far = Infinity; return k / all.length;
}
// 0..1: how much of it is inside something. blocks: the map's plain collision boxes (meshes with BoxGeometry, may be invisible)
export function buried(body, blocks) {
  const all = spots(body); return all.filter(p => blocks.some(b => { b.geometry.boundingBox || b.geometry.computeBoundingBox(); return b.geometry.boundingBox.containsPoint(b.worldToLocal(w.copy(p))); })).length / all.length;
}
