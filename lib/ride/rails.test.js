import { test, expect } from "bun:test";
import { CatmullRomCurve3, Vector3, Scene, MeshBasicMaterial } from "three";
import { runMap, simulate, seeds, metricHeight, TAU, puzzle } from "./engine.js";
import { buildRails, sides } from "./rails.js";

test("precomputed cubic segments match the reference arc length and orientation", () => {
  for (const map of [...seeds.filter((s) => s.id !== "summit"), puzzle()]) {
    const run = simulate(map.points);
    const points = run.points.map(
      ([x, y], i, all) =>
        new Vector3((x - 0.5) * 68, metricHeight(y), 18 * (i / (all.length - 1) - 0.5) + 4.86 * Math.sin(x * TAU)),
    );
    const reference = new CatmullRomCurve3(points, false, "centripetal");
    reference.arcLengthDivisions = 1500;
    expect(Math.abs(reference.getLength() - run.length)).toBeLessThan(1e-8);
    for (let i = 0; i < run.path.length; i += 17) {
      const t = i / (run.path.length - 1);
      expect(run.path[i].point.distanceTo(reference.getPointAt(t))).toBeLessThan(1e-8);
      expect(run.path[i].dir.distanceTo(reference.getTangentAt(t))).toBeLessThan(1e-8);
    }
  }
});
test("editing updates existing rail buffers and resets all draw counts", () => {
  const scene = new Scene();
  const mat = new MeshBasicMaterial();
  const update = buildRails(scene, mat, mat, mat, mat);
  const [left, center, right, ties, posts, feet] = scene.children;
  const buffers = scene.children.map((o) => o.instanceMatrix || o.geometry.attributes.position);
  for (const id of ["summit", "star", "moss", "island"]) {
    const run = runMap(seeds.find((s) => s.id === id));
    update(run.path);
    const n = run.path.length - 1;
    scene.children.forEach((o, i) => expect(o.instanceMatrix || o.geometry.attributes.position).toBe(buffers[i]));
    for (const rail of [left, center, right]) {
      expect(rail.geometry.drawRange.count).toBe(n * sides * 6);
      if (rail !== center) {
        const uv = rail.geometry.attributes.uv;
        expect(uv.getY(sides / 4)).toBeCloseTo(1);
        expect(uv.getY((3 * sides) / 4)).toBeCloseTo(-1);
        expect(uv.getX(n * sides)).toBeCloseTo(n * 0.4, 3);
      }
      const v = rail.geometry.attributes.position;
      const last = new Vector3().fromBufferAttribute(v, n * sides);
      const { point, side, up } = run.path[n];
      const expected = point
        .clone()
        .addScaledVector(side, rail === left ? -0.385 : rail === right ? 0.531 : 0.119);
      if (rail === center) expected.addScaledVector(up, -0.35);
      expect(last.distanceTo(expected)).toBeLessThan(0.00001);
    }
    expect(ties.count).toBe(Math.ceil(n / 4) * 3);
    expect(posts.count).toBe(feet.count * 2);
    expect(posts.count).toBeLessThanOrEqual(posts.instanceMatrix.count);
  }
});
