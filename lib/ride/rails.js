import * as T from "three";
import { MAX_SEGMENTS } from "./engine.js";

export const sides = 12;
const ring = Array.from({ length: sides }, (_, i) => {
  const angle = (i * Math.PI * 2) / sides;
  return [Math.cos(angle), Math.sin(angle)];
});

// The physics samples already describe the orientation of each cross-section.
// Keep the topology fixed across edits; only upload the part in use.
export function buildRails(scene, yellow, red, supports, concrete) {
  const indices = new Uint16Array(MAX_SEGMENTS * sides * 6);
  for (let i = 0; i < MAX_SEGMENTS * sides; i++) {
    const next = (i + 1) % sides ? i + 1 : i + 1 - sides;
    indices.set([i, i + sides, next, next, i + sides, next + sides], i * 6);
  }
  const tubes = [-1, 0, 1].map((rail) => {
    const g = new T.BufferGeometry();
    g.setIndex(new T.BufferAttribute(indices, 1));
    for (const name of ["position", "normal"]) {
      const values = new Float32Array((MAX_SEGMENTS + 1) * sides * 3);
      g.setAttribute(name, new T.BufferAttribute(values, 3).setUsage(T.DynamicDrawUsage));
    }
    // Track-local coordinates remain attached through inversions. The
    // wheel-polished band runs along the top, independently of world up.
    if (rail) {
      const uv = new Float32Array((MAX_SEGMENTS + 1) * sides * 2);
      for (let i = 0; i < uv.length / 2; i++) {
        uv[2 * i] = Math.floor(i / sides) * 0.4;
        uv[2 * i + 1] = ring[i % sides][1];
      }
      g.setAttribute("uv", new T.BufferAttribute(uv, 2));
    }
    const tube = new T.Mesh(g, rail ? yellow : red);
    tube.frustumCulled = false;
    scene.add(tube);
    return g;
  });

  const cylinder = new T.CylinderGeometry(1, 1, 1, 16);
  function batch(geometry, material, count) {
    const mesh = new T.InstancedMesh(geometry, material, count);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  }
  const ties = batch(cylinder, red, 3 * Math.ceil(MAX_SEGMENTS / 4));
  const columns = batch(cylinder, supports, 2 * Math.ceil(MAX_SEGMENTS / 28));
  const feet = batch(new T.CylinderGeometry(0.42, 0.61, 1, 14), concrete, Math.ceil(MAX_SEGMENTS / 28));
  const matrix = new T.Matrix4(),
    rotation = new T.Quaternion();
  const axis = new T.Vector3(0, 1, 0),
    delta = new T.Vector3(),
    mid = new T.Vector3(),
    scale = new T.Vector3();
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3(),
    foot = new T.Vector3();
  function beam(group, from, to, radius) {
    delta.subVectors(to, from);
    scale.set(radius, delta.length(), radius);
    rotation.setFromUnitVectors(axis, delta.normalize());
    mid.lerpVectors(from, to, 0.5);
    group.setMatrixAt(group.count++, matrix.compose(mid, rotation, scale));
  }
  function dirty(attribute, size) {
    attribute.clearUpdateRanges();
    if (size) attribute.addUpdateRange(0, size);
    attribute.needsUpdate = true;
  }
  return function update(frames) {
    const n = frames.length - 1;
    ties.count = columns.count = feet.count = 0;
    for (let i = 0; i <= n; i++) {
      const { point: p, up, side } = frames[i];
      for (let k = 0; k < sides; k++) {
        const cos = ring[k][0],
          sin = ring[k][1];
        const x = cos * side.x + sin * up.x,
          y = cos * side.y + sin * up.y,
          z = cos * side.z + sin * up.z;
        const j = i * sides + k;
        for (let t = 0; t < 3; t++) {
          const attrs = tubes[t].attributes,
            r = t === 1 ? 0.119 : 0.073,
            off = (t - 1) * 0.458,
            drop = t === 1 ? -0.35 : 0;
          attrs.normal.setXYZ(j, x, y, z);
          attrs.position.setXYZ(
            j,
            p.x + side.x * off + up.x * drop + x * r,
            p.y + side.y * off + up.y * drop + y * r,
            p.z + side.z * off + up.z * drop + z * r,
          );
        }
      }
      if (i === n || i % 4) continue;
      a.copy(p).addScaledVector(side, -0.512).addScaledVector(up, -0.108);
      b.copy(p).addScaledVector(side, 0.512).addScaledVector(up, -0.108);
      c.copy(p).addScaledVector(up, -0.35);
      beam(ties, a, c, 0.066);
      beam(ties, c, b, 0.066);
      beam(ties, a, b, 0.04);
      if (i % 28 === 0 && up.y > 0.44 && p.y > 2) {
        // Reject piers that would intersect a lower section of a loop.
        let blocked = false;
        for (let k = 0; k <= n; k += 3) {
          const q = frames[k].point;
          if (q.y < p.y - 2.1 && Math.abs(q.x - p.x) < 1.8 && q.z > p.z - 3.6 && q.z < p.z + 1.8) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;
        foot.set(p.x, -2.5, p.z);
        beam(columns, c, foot, 0.143);
        foot.z -= 2;
        beam(columns, c, foot, 0.077);
        feet.setMatrixAt(
          feet.count++,
          matrix
            .makeScale(1 + 0.24 * Math.cos(p.z), 3.68 + 0.52 * Math.sin(p.x), 1 + 0.21 * Math.cos(p.z))
            .setPosition(p.x, -2.18, p.z),
        );
      }
    }
    for (const g of tubes) {
      g.setDrawRange(0, n * sides * 6);
      dirty(g.attributes.position, (n + 1) * sides * 3);
      dirty(g.attributes.normal, (n + 1) * sides * 3);
    }
    for (const group of [ties, columns, feet]) dirty(group.instanceMatrix, group.count * 16);
  };
}
