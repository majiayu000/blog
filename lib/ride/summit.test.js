import { test, expect } from "bun:test";
import * as T from "three";
import { structures } from "./structures.js";
import { buildRails } from "./rails.js";
import { flagship, runMap, pack, unpack } from "./engine.js";
import { summitRun } from "./summit.js";

test("the alpine ride holds over the lip, dives, inverts and brakes to a stop", () => {
  const r = summitRun();
  expect(runMap(unpack(pack(flagship)))).toBe(r);
  expect(r.top).toBeGreaterThan(80);
  expect(r.peak).toBeGreaterThan(130);
  expect(r.duration).toBeGreaterThan(40);
  expect(r.at((r.loopStart + r.loopEnd) / 2).up.y).toBeLessThan(-0.98);
  expect(Math.min(...r.path.map((p) => p.dir.y))).toBeLessThan(-0.99);
  let stopped = 0,
    previous = 0,
    braking = Infinity;
  for (let j = 0; j < Math.floor(120 * r.duration); j++) {
    const f = r.frame(j / 120);
    if (f.s === r.hold && f.v === 0) stopped++;
    if (f.s < previous || !Number.isFinite(f.v) || f.v < 0) throw Error("Non-monotone ride at " + j);
    if (f.s >= r.brake) {
      if (f.v > braking + 0.01) throw Error("Station acceleration at " + j);
      braking = f.v;
    }
    previous = f.s;
  }
  expect(stopped).toBeGreaterThanOrEqual(135);
  expect(stopped).toBeLessThanOrEqual(140);
  expect(r.frame(r.duration).v).toBe(0);
  expect(r.frame(r.duration).s).toBeCloseTo(r.length, 5);
  for (const target of r.targets) expect(target).toBeLessThan(r.duration);
});
test("the sampled front-row envelope clears structural beams and the station", () => {
  const scene = new T.Scene(),
    r = summitRun();
  const mat = new T.MeshBasicMaterial();
  structures(scene, r, () => mat);
  buildRails(scene, mat, mat, mat, mat)(r.path);
  const inverse = new T.Matrix4(),
    p = new T.Vector3(),
    bounds = new T.Box3();
  const unitBox = new T.Box3(new T.Vector3(-1, -0.5, -1), new T.Vector3(1, 0.5, 1));
  let checked = 0;
  scene.traverse((obj) => {
    if (!obj.isInstancedMesh) return;
    const round = obj.geometry.type === "CylinderGeometry";
    for (let i = 0; i < obj.count; i++) {
      obj.getMatrixAt(i, inverse);
      bounds.copy(unitBox).applyMatrix4(inverse).expandByScalar(2.5);
      inverse.invert();
      for (const { point, up, side } of r.path) {
        if (!bounds.containsPoint(point)) continue;
        for (const h of [0.23, 0.55, 0.9, 1.25, 1.67, 1.98, 2.2])
          for (const lateral of [-0.75, -0.41, 0, 0.41, 0.75]) {
            p.copy(point).addScaledVector(up, h).addScaledVector(side, lateral).applyMatrix4(inverse);
            checked++;
            if (
              Math.abs(p.y) < 0.5 &&
              (round ? p.x * p.x + p.z * p.z < 1 : Math.max(Math.abs(p.x), Math.abs(p.z)) < 0.5)
            )
              throw Error("Intersecting support " + obj.id + "/" + i + " near " + point.toArray().join(","));
          }
      }
    }
  });
  expect(checked).toBeGreaterThan(10000);
}, 30000);

test("gallery, portal and station columns continue below the lake", () => {
  const scene = new T.Scene(),
    r = summitRun(),
    mat = new T.MeshBasicMaterial();
  const dispose = structures(scene, r, () => mat);
  const posts = [],
    m = new T.Matrix4();
  scene.traverse((obj) => {
    if (!obj.isInstancedMesh) return;
    for (let i = 0; i < obj.count; i++) {
      obj.getMatrixAt(i, m);
      const e = m.elements;
      if (Math.abs(e[5]) < 5 || Math.hypot(e[4], e[6]) > 0.01) continue;
      posts.push({ x: e[12], z: e[14], bottom: e[13] - Math.abs(e[5]) / 2 });
    }
  });
  function check(s, x, h) {
    const f = r.at(s);
    const p = f.point.addScaledVector(f.side, x).addScaledVector(f.up, h);
    const base = posts.find((q) => Math.hypot(p.x - q.x, p.z - q.z) < 0.01);
    expect(base?.bottom).toBeLessThan(-1.27);
  }
  for (const d of [-1, 1]) {
    for (let i = 0; i < 13; i++) check(r.bottom - 1 + i * 2.25, d * 2.22, 3.34);
    for (const i of [12, 17, 22]) check(r.loopEnd + i, d * 2.7, 3.95);
    check(r.length - 22, d * 4.1, 0);
  }
  dispose();
  expect(scene.children).toHaveLength(0);
});
