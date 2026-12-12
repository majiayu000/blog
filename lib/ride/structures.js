import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const yAxis = V(0, 1, 0);
const steel = 0x475159,
  pipe = 0xb8bdba,
  dark = 0x27292a,
  safety = 0xf4ab32;
// Group identical parts into instance buffers. Coordinates along the guideway
// are expressed as forward distance, lateral distance and vertical clearance.
export function structures(scene, run, paint) {
  const batches = new Map(),
    cube = new T.BoxGeometry(),
    cylinder = new T.CylinderGeometry(1, 1, 1, 9);
  const tmp = new T.Object3D();
  function put(shape, color) {
    const key = shape.id + "/" + color;
    if (!batches.has(key)) batches.set(key, { shape, color, transforms: [] });
    tmp.updateMatrix();
    batches.get(key).transforms.push(tmp.matrix.clone());
  }
  function bar(a, b, r, color = steel, rect = 0) {
    const d = b.clone().sub(a);
    tmp.position.lerpVectors(a, b, 0.5);
    tmp.scale.set(r, d.length() + 0.018, rect || r);
    tmp.quaternion.setFromUnitVectors(yAxis, d.normalize());
    put(rect ? cube : cylinder, color);
  }
  function at(s, side = 0, h = 0) {
    const f = run.at(s);
    return f.point
      .addScaledVector(f.side, side)
      .addScaledVector(f.up, h)
      .addScaledVector(f.dir, Math.min(0, s) + Math.max(0, s - run.length));
  }
  function slab(s, side, h, w, d, l, color) {
    const f = run.at(s);
    tmp.position.copy(at(s, side, h));
    tmp.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(f.side.clone().negate(), f.up, f.dir));
    tmp.scale.set(w, d, l);
    put(cube, color);
  }
  function deck(start, end, side, width) {
    for (let s = start; s < end; s += 0.72) {
      slab(s, side, -0.38, width, 0.09, 0.719, steel);
      for (let j = 0; j < 4; j++) slab(s + j * 0.18 - 0.27, side, -0.325, width - 0.03, 0.035, 0.034, pipe);
      const edge = side + Math.sign(side) * (width * 0.5 - 0.045);
      for (const h of [0.16, 0.71]) bar(at(s, edge, h), at(s + 0.72, edge, h), 0.036, h > 0.6 ? safety : pipe);
      if (Math.round((s - start) / 0.72) % 2 === 0) bar(at(s, edge, -0.39), at(s, edge, 0.71), 0.038, steel);
      slab(s, edge, -0.25, 0.055, 0.19, 0.74, safety);
    }
  }
  const end = run.length;
  if (run.alpine) {
    const lip = run.hold - 1.4;
    for (const sign of [-1, 1]) {
      deck(-126, lip, sign * 1.22, 0.91);
      bar(at(-126, sign * 0.458), at(0, sign * 0.458), 0.073, pipe);
      for (let s = -126; s < 0; s += 1.1) bar(at(s, sign * 0.57), at(s, 0, -0.36), 0.068, 0x923321);
      for (let s = -126; s < 0; s += 12) {
        const upper = at(s, 0, -0.48),
          base = upper.clone();
        base.y = -3;
        base.z += sign * 5.5;
        bar(upper, base, 0.31);
      }
      for (let s = 0.25; s < lip; s += 0.5) slab(s, sign * 0.13, -0.064, 0.072, 0.094, 0.515, steel);
    }
    bar(at(-126, 0, -0.36), at(0, 0, -0.36), 0.119, 0x923321);
    for (let s = 0.15; s < lip; s += 0.19) {
      slab(s, 0, -0.023, 0.17, 0.085, 0.12, dark);
      slab(s, 0, 0.02, 0.115, 0.012, 0.052, pipe);
    }
    // Long legs splay outward. Braces are behind the running surface.
    const towers = [1, 12, 23, 31];
    for (let i = 0; i < towers.length; i++) {
      const s = towers[i],
        mid = at(s, 0, -1);
      for (let side of [-1, 1]) {
        const hi = mid.clone().add(V(0, 0, 1.48 * side));
        const base = hi.clone();
        base.y = -1.8;
        base.z += side * 6;
        bar(hi, base, 0.45);
        bar(hi, at(s, 0, -0.32), 0.25);
        for (let j = 1; j < 9; j++) {
          const a = hi.clone().lerp(base, j / 9),
            b = hi.clone().lerp(base, (j + 1) / 9);
          if (i) {
            const next = at(towers[i - 1], 0, -1);
            const offset = next.x - mid.x;
            bar(a, b.clone().add(V(offset, 0, 0)), 0.115);
            bar(a, a.clone().add(V(offset, 0, 0)), 0.125);
          }
        }
      }
    }
    // The first drop is tied back to a separate vertical truss, behind the rails.
    const spines = [];
    for (const sign of [-1, 1]) {
      const peak = at(39, 0, -0.55);
      peak.x -= 3.7;
      peak.z += sign * 1.75;
      const base = peak.clone();
      base.y = -2;
      base.z += sign * 5;
      spines.push({ peak, base });
      bar(peak, base, 0.46);
      let lower = null;
      for (const route of [38, 48, 59, 70, 81, 91, 101, 111]) {
        const rail = at(route, 0, -0.54);
        const anchor = peak.clone().lerp(base, Math.max(0, (peak.y - rail.y) / (peak.y - base.y)));
        bar(anchor, rail, 0.19);
        if (lower) bar(lower, rail, 0.16);
        lower = anchor;
      }
    }
    for (let j = 0; j < 8; j++) {
      const u = j / 8;
      const p = spines[0].peak.clone().lerp(spines[0].base, u);
      const q = spines[1].peak.clone().lerp(spines[1].base, u);
      bar(p, q, 0.15);
      bar(p, spines[1].peak.clone().lerp(spines[1].base, u + 1 / 8), 0.13);
      bar(q, spines[0].peak.clone().lerp(spines[0].base, u + 1 / 8), 0.13);
    }
    // Pairs of external A-frames support the inversion without cutting across the train.
    for (const [s, sign] of [
      [run.loopStart + 49, 1],
      [run.loopEnd - 49, -1],
    ]) {
      const upper = at(s, 0, -0.5);
      const normal = V(0.309, 0, 0.951).multiplyScalar(sign);
      const axis = V(-0.951, 0, 0.309);
      const cap = upper.clone().addScaledVector(normal, 5.2);
      const sideA = cap.clone().addScaledVector(axis, 2),
        sideB = cap.clone().addScaledVector(axis, -2);
      bar(upper, sideA, 0.24);
      bar(upper, sideB, 0.24);
      bar(sideA, sideB, 0.31);
      for (const d of [-1, 1]) {
        const corner = d > 0 ? sideA : sideB;
        const base = cap
          .clone()
          .addScaledVector(normal, 7)
          .addScaledVector(axis, d * 19);
        base.y = -3;
        bar(corner, base, 0.53);
        const base2 = base.clone().addScaledVector(normal, 7);
        bar(corner, base2, 0.34);
        for (const offset of [-16, -9, 8, 12]) {
          const p = at(s + offset * sign, 0, -0.5);
          bar(p, corner, 0.155);
        }
      }
    }
    // Open mid-course truss followed by a covered gallery at the bottom.
    for (let s = run.bottom - 1; s < run.bottom + 27; s += 2.25) {
      for (let d of [-1, 1]) {
        slab(s, d * 2.22, 0.64, 0.32, 7.5, 0.35, steel);
        slab(s, d * 2.255, 0.12, 0.14, 4.1, 2.29, 0x7b807b);
        slab(s, d * 2.11, 1.55, 0.16, 0.09, 2.26, safety);
        slab(s, d * 1.95, 2.6, 0.11, 0.12, 1.21, 0xffe9ba);
        bar(at(s, 1.38 * d, 3.42), at(s, 2.12 * d, 2.36), 0.115);
      }
      slab(s, 0, 3.56, 5.1, 0.32, 0.32, steel);
      slab(s, 0, 3.82, 5.4, 0.18, 2.29, 0x4d504c);
      slab(s, 0, -0.68, 4.6, 0.18, 2.29, 0x595956);
    }
    // A portal at the approach to the final turn makes rail speed legible.
    for (const s of [run.loopEnd + 12, run.loopEnd + 17, run.loopEnd + 22]) {
      for (let sign of [-1, 1]) bar(at(s, sign * 2.7, -3), at(s, sign * 2.7, 3.95), 0.19, steel);
      bar(at(s, -2.7, 3.85), at(s, 2.7, 3.85), 0.26, steel);
    }
    for (let s = run.brake; s < end - 4; s += 1.5) {
      for (const sign of [-1, 1]) {
        slab(s, sign * 0.24, -0.03, 0.11, 0.28, 1.32, 0x545860);
        slab(s, sign * 0.24, 0.117, 0.07, 0.045, 1.16, 0xb2956c);
      }
    }
    for (const sign of [-1, 1]) deck(run.brake + 2, end - 22, 1.21 * sign, 0.84);
  }
  // The station includes a continuation beyond the stopping point.
  const length = run.alpine ? 22 : 1;
  for (let d of [-1, 1]) {
    bar(at(end, d * 0.458, 0), at(end + 19, d * 0.458, 0), 0.073, pipe);
    slab(end + 8, d * 2.72, -0.055, 3.78, 0.29, 21, 0x96928a);
    slab(end + 8, d * 0.92, 0.1, 0.13, 0.026, 21, safety);
  }
  for (let s = end + 0.45; s < end + 18; s += 0.79) slab(s, 0, -0.1, 1.3, 0.095, 0.12, 0x95392a);
  for (let s = end - length; s < end + 18; s += 3) {
    for (const sign of [-1, 1]) {
      if (s < end - 1) {
        slab(s, sign * 2.72, -0.055, 3.78, 0.29, 3.02, 0x96928a);
        slab(s, sign * 0.92, 0.1, 0.13, 0.026, 3.02, safety);
      }
      slab(s, sign * 4.1, -3, 0.26, 14, 0.27, steel);
      bar(at(s, sign * 4, 2.3), at(s, sign * 2.64, 4.05), 0.08);
      slab(s, sign * 3.32, 0.62, 0.1, 1.1, 2.7, steel);
      slab(s, sign * 2.55, 3.67, 0.23, 0.06, 2.45, 0xffefcb);
      for (let i = 0; i < 6; i++) slab(s + i * 0.5 - 1.25, sign * 3.2, 1.22, 0.065, 1.26, 0.065, pipe);
      slab(s, sign * 3.2, 1.84, 0.08, 0.085, 3, pipe);
    }
    slab(s, 0, 4.16, 9.8, 0.27, 3.1, 0x444c4e);
    slab(s, 0, 3.88, 8.7, 0.22, 0.175, steel);
  }
  for (let i = 0; i < 6; i++) slab(end + 15, i * 0.44 - 1.1, 0.48, 0.445, 0.32, 0.14, i % 2 ? safety : dark);
  const root = new T.Group();
  for (const { shape, color, transforms } of batches.values()) {
    const mesh = new T.InstancedMesh(shape, paint(color), transforms.length);
    transforms.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    root.add(mesh);
  }
  scene.add(root);
  return () => {
    scene.remove(root);
    root.children.forEach((x) => x.dispose());
    cube.dispose();
    cylinder.dispose();
  };
}

export function cabin(cam, paint) {
  const nose = new T.Group();
  cam.add(nose);
  const rounded = (x, y, z, w, h, d, r, color) => {
    const part = new T.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), paint(color));
    part.position.set(x, y, z);
    nose.add(part);
  };
  const rod = (x, y, z, len, r, color, axis) => {
    const g = new T.Mesh(new T.CylinderGeometry(r, r, len, 20), paint(color));
    g.position.set(x, y, z);
    g.rotation[axis] = Math.PI / 2;
    nose.add(g);
  };
  // Front row, with rubber grip, bolted pivot blocks and enamel fairing.
  rounded(0, -0.88, -0.995, 1.69, 0.39, 0.29, 0.092, 0x9f3218);
  rounded(0, -0.721, -0.99, 1.62, 0.113, 0.19, 0.044, 0x222629);
  rounded(0, -0.714, -1.087, 1.51, 0.031, 0.02, 0.009, 0xdab470);
  for (const d of [-1, 1]) {
    rounded(d * 0.712, -0.774, -1.04, 0.34, 0.29, 0.44, 0.07, 0xa02c19);
    rounded(d * 0.56, -0.643, -0.94, 0.14, 0.18, 0.155, 0.033, 0x4b5054);
    rod(d * 0.56, -0.618, -0.855, 0.032, 0.032, 0xb2bbc2, "x");
    rod(d * 0.42, -0.598, -0.94, 0.18, 0.025, 0x949fa5, "z");
  }
  rod(0, -0.597, -0.94, 1.11, 0.027, 0x828a8b, "z");
  rod(0, -0.597, -0.94, 0.72, 0.041, 0x191c1d, "z");
  for (let i = -1; i <= 1; i += 2) rod(i * 0.365, -0.597, -0.94, 0.015, 0.043, 0xb1b8b9, "z");
  return nose;
}
