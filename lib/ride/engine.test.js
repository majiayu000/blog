import { expect, test } from "bun:test";
import {
  seeds,
  runMap,
  simulate,
  pack,
  unpack,
  dayKey,
  weekStart,
  repairStart,
  repairMin,
  puzzle,
  highest,
  shotScore,
} from "./engine.js";

test("the island keeps its original starting elevation, and every built-in map can finish", () => {
  expect(seeds.map((m) => m.id)).toHaveLength(10);
  expect(simulate(seeds[0].points).frame(0).h.toFixed(1)).toBe("6.2");
  for (const m of seeds) {
    const run = runMap(m);
    expect(run.ok).toBe(true);
    expect(run.frame(run.duration).s).toBeCloseTo(run.length, 4);
    expect(run.peak).toBeGreaterThan(30);
    expect(run.photo).toBe(true);
    expect(unpack(pack(m)).points).toEqual(m.points);
    expect(m.week + m.stars + m.rides).toBe(0);
  }
  expect(simulate(seeds.find((s) => s.id === "star").points).loops).toBe(2);
  expect(simulate(seeds.find((s) => s.id === "moss").points).loops).toBe(0);
});
test("invalid maps never reach an unbounded simulation", () => {
  expect(() =>
    simulate([
      [0, 0],
      [1, 1],
    ]),
  ).toThrow();
  expect(() => simulate(Array(145).fill([0, 0]))).toThrow();
  expect(() => simulate(Array(6).fill([0, NaN]))).toThrow();
  expect(() => unpack("RIDE1-" + "a".repeat(3001))).toThrow();
  expect(() => unpack(pack({ ...seeds[1], theme: "bad" }))).toThrow();
  expect(() => unpack(pack({ ...seeds[1], points: puzzle().points }))).toThrow();
});
test("Beijing time changes day and week at local midnight", () => {
  const before = Date.parse("2026-12-13T15:59:59Z");
  const after = before + 1000;
  expect(dayKey(before)).toBe("2026-12-13");
  expect(dayKey(after)).toBe("2026-12-14");
  expect(weekStart(after)).toBe(after);
  expect(weekStart(before)).toBe(after - 7 * 86400000);
});
test("all five daily challenges start broken and have reproducible pass thresholds", () => {
  for (let i = 10; i < 15; i++) {
    const day = "2026-12-" + i,
      max = highest(day);
    expect(max).toBeLessThan(repairStart);
    expect(max).toBeGreaterThan(repairMin);
    for (let h = repairMin; h <= repairStart; h++) {
      expect(simulate(puzzle(h, day).points).ok).toBe(h <= max);
    }
  }
}, 30000);
test("photo score is symmetric and bounded", () => {
  expect(shotScore(0)).toBe(1000);
  expect(shotScore(0.17)).toBe(800);
  expect(shotScore(0.425)).toBe(500);
  expect(shotScore(-0.425)).toBe(500);
  expect(shotScore(1)).toBe(0);
});

test("a broken invitation opens for repair only, and a working copy opens for a passenger only", () => {
  const bad = pack(puzzle());
  expect(() => unpack(bad)).toThrow();
  expect(unpack(bad, { repair: true }).help).toBe(true);
  expect(() => unpack(pack(seeds[0]), { repair: true })).toThrow();
  expect(() => unpack(pack({ ...seeds[0], points: Array(6).fill([0, 0]) }), { repair: true })).toThrow();
});
