import { summitRun } from "./summit.js";
import { Vector3, CatmullRomCurve3 } from "three";
export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const mix = (x, y, a) => x + (y - x) * a;
export const TAU = 2 * Math.PI;
export const quant = (pts) =>
  pts.map(([x, y]) => [Math.round(clamp(x) * 1000) / 1000, Math.round(clamp(y) * 1000) / 1000]);
export function hash(s) {
  let n = 2166136261;
  for (const c of s) {
    n ^= c.charCodeAt(0);
    n = Math.imul(n, 16777619);
  }
  return (n >>> 0).toString(36);
}
export function rng(seed) {
  let n = seed;
  return () => (n = (n * 1664525 + 1013904223) >>> 0) / 4294967296;
}
export function dayKey(now = Date.now()) {
  return new Date(now + 28800000).toISOString().slice(0, 10);
}
const loop = (cx, cy, rx, ry) =>
  Array.from({ length: 21 }, (_, i) => {
    let a = TAU * (i / 20 - 0.5);
    return [cx - rx * Math.sin(a) + (0.043 * a) / Math.PI, cy + ry * Math.cos(a)];
  });
const lake = [
  [0.01, 0.12],
  [0.06, 0.21],
  [0.2, 0.97],
  [0.26, 0.88],
  [0.4, 0.14],
  ...loop(0.565, 0.355, 0.111, 0.26),
  [0.735, 0.19],
  [0.845, 0.43],
  [0.975, 0.145],
  [0.99, 0.14],
];
const fall = [
  [0.01, 0.14],
  [0.1, 0.42],
  [0.22, 0.94],
  [0.278, 0.97],
  [0.36, 0.1],
  [0.445, 0.14],
  [0.58, 0.51],
  [0.65, 0.48],
  [0.77, 0.15],
  [0.815, 0.085],
  [0.91, 0.27],
  [0.99, 0.19],
];
const snow = [
  [0.01, 0.13],
  [0.055, 0.15],
  [0.175, 0.83],
  [0.235, 0.87],
  [0.35, 0.38],
  [0.49, 0.08],
  [0.585, 0.15],
  [0.69, 0.5],
  [0.75, 0.38],
  [0.845, 0.105],
  [0.99, 0.225],
];
const night = [
  [0.015, 0.24],
  [0.075, 0.42],
  [0.18, 0.91],
  [0.29, 0.14],
  ...loop(0.429, 0.348, 0.085, 0.207),
  [0.56, 0.101],
  ...loop(0.706, 0.26, 0.083, 0.17),
  [0.835, 0.114],
  [0.93, 0.27],
  [0.985, 0.22],
];
const forest = [
  [0.015, 0.15],
  [0.17, 0.67],
  [0.24, 0.71],
  [0.39, 0.16],
  [0.47, 0.14],
  [0.58, 0.405],
  [0.66, 0.36],
  [0.76, 0.155],
  [0.84, 0.148],
  [0.92, 0.272],
  [0.99, 0.25],
];
const desert = [
  [0.01, 0.135],
  [0.135, 0.9],
  [0.22, 0.92],
  [0.285, 0.19],
  [0.4, 0.065],
  [0.53, 0.49],
  [0.63, 0.48],
  [0.695, 0.1],
  [0.78, 0.18],
  [0.84, 0.36],
  [0.99, 0.125],
];
const beach = [
  [0.01, 0.145],
  [0.088, 0.28],
  [0.23, 0.875],
  [0.31, 0.85],
  [0.465, 0.12],
  ...loop(0.65, 0.31, 0.13, 0.22),
  [0.88, 0.135],
  [0.99, 0.26],
];
const dusk = [
  [0.015, 0.21],
  [0.054, 0.18],
  [0.2, 0.83],
  [0.235, 0.945],
  [0.28, 0.935],
  [0.31, 0.38],
  [0.43, 0.14],
  [0.55, 0.48],
  [0.6, 0.62],
  [0.67, 0.56],
  [0.755, 0.05],
  [0.83, 0.16],
  [0.965, 0.33],
  [0.99, 0.32],
];
// The 2026-12-12 release's island, including the original single inversion.
const island = [
  [0.01, 0.156],
  [0.083, 0.228],
  [0.199, 0.941],
  [0.259, 0.917],
  [0.382, 0.187],
  [0.477, 0.111],
];
for (let i = 0; i <= 31; i++) {
  const a = (i / 31) * TAU;
  island.push([0.544 + 0.078 * Math.sin(a), 0.312 - 0.203 * Math.cos(a)]);
}
island.push([0.66, 0.166], [0.772, 0.471], [0.899, 0.19], [0.988, 0.164]);
export const seeds = [
  ["island", "海岛过山车", "原版路线，坐上第一排，看看车厢怎样翻过回环。", "island", island],
  ["sky", "云海大回环", "翻过山峰，沿着湖面倒看一次天空。", "alpine", lake],
  ["amber", "橘子海快线", "落日前的最后一班车，记得看海。", "sunset", fall],
  ["star", "星夜双环", "两次翻转之后，整座山谷都亮了起来。", "night", night],
  ["moss", "薄荷森林", "一段温柔的起伏，适合第一次坐车。", "forest", forest],
  ["blue", "冰川来信", "从积雪的山脊一路滑到冰湖边。", "snow", snow],
  ["sand", "赤岩峡谷", "钻进峡谷，再沿山脊冲上傍晚的云层。", "desert", desert],
  ["sea", "海风邮局", "单环航线。把一张车票寄给远方的朋友。", "coast", beach],
  ["plum", "樱色山岚", "冲过第二座山，赶在晚霞消失前到站。", "bloom", dusk],
].map(([id, name, desc, theme, points], i) => ({
  id,
  name,
  author: "Silent Star",
  official: true,
  desc,
  theme,
  points: quant(points),
  rides: 0,
  stars: 0,
  week: 0,
  order: -i,
}));
// A separate ID keeps the original island's maps, timings and high scores valid.
// This is the small 2D course diagram, not the simulation input for the spatial ride.
export const flagship = {
  id: "summit",
  name: "云岭断崖",
  theme: "alpine",
  author: "Silent Star",
  official: true,
  desc: "从最后一段提升链出发。悬停、86° 俯冲、穿洞、翻环，最后滑进山谷车站。",
  points: quant([
    [0.01, 0.8],
    [0.09, 0.925],
    [0.16, 0.98],
    [0.19, 0.93],
    [0.22, 0.29],
    [0.25, 0.11],
    [0.31, 0.055],
    [0.425, 0.12],
    ...loop(0.565, 0.405, 0.11, 0.312),
    [0.69, 0.12],
    [0.75, 0.25],
    [0.85, 0.095],
    [0.99, 0.12],
  ]),
  rides: 0,
  stars: 0,
  week: 0,
  order: 1,
};
seeds.push(flagship);
export const runMap = (m) => (m.id === "summit" && m.official ? summitRun() : simulate(m.points));
export const themes = new Set(seeds.map((m) => m.theme));
export const metricHeight = (y) => 2.65 + 23 * y;
export function weekStart(now = Date.now()) {
  const local = Date.parse(dayKey(now) + "T00:00:00Z");
  return local - ((new Date(local).getUTCDay() + 6) % 7) * 86400000 - 28800000;
}
export function validPoints(points) {
  return (
    Array.isArray(points) &&
    points.length >= 5 &&
    points.length <= 144 &&
    points.every(
      (p) => Array.isArray(p) && p.length === 2 && p.every((n) => Number.isFinite(n) && n >= 0 && n <= 1),
    )
  );
}
export function countLoops(pts) {
  let loops = 0,
    a = null;
  for (let i = 1; i < pts.length; i++) {
    let dx = pts[i][0] - pts[i - 1][0];
    if (dx < 0 && a === null) a = pts[i - 1][0];
    if (dx >= 0 && a !== null) {
      if (a - pts[i - 1][0] > 0.054) loops++;
      a = null;
    }
  }
  return loops;
}
// Normalized drawing order is significant for inversions. A small lateral offset separates crossing rails.
// Each centripetal spline segment is a cubic. Recover its coefficients once
// from the two ends and two interior points, then reuse them for arc lengths,
// positions and tangents. This keeps the original Three.js parameterization.
class RideCurve extends CatmullRomCurve3 {
  constructor(knots) {
    super(knots, false, "centripetal");
    const n = knots.length - 1;
    this.coefficients = new Float64Array(n * 9);
    const q1 = new Vector3(),
      q2 = new Vector3();
    for (let i = 0; i < n; i++) {
      super.getPoint((i + 1 / 3) / n, q1);
      super.getPoint((i + 2 / 3) / n, q2);
      for (let axis = 0; axis < 3; axis++) {
        const a = knots[i].getComponent(axis);
        const x = q1.getComponent(axis) - a,
          y = q2.getComponent(axis) - a,
          z = knots[i + 1].getComponent(axis) - a;
        const offset = i * 9 + axis;
        this.coefficients[offset] = 9 * x - 4.5 * y + z;
        this.coefficients[offset + 3] = -22.5 * x + 18 * y - 4.5 * z;
        this.coefficients[offset + 6] = 13.5 * (x - y) + 4.5 * z;
      }
    }
  }
  getPoint(t, out = new Vector3()) {
    const h = t * (this.points.length - 1),
      i = Math.floor(h),
      u = h - i;
    const p = this.points[i],
      a = this.coefficients,
      j = i * 9;
    if (!u) return out.copy(p);
    return out.set(
      p.x + u * (a[j] + u * (a[j + 3] + u * a[j + 6])),
      p.y + u * (a[j + 1] + u * (a[j + 4] + u * a[j + 7])),
      p.z + u * (a[j + 2] + u * (a[j + 5] + u * a[j + 8])),
    );
  }
}
export const MAX_SEGMENTS = 1800;
export function simulate(raw) {
  if (!validPoints(raw)) throw new Error("轨道点必须在画板内，数量为 5 至 144 个");
  const points = quant(raw);
  const knots = points.map(
    ([x, y], i) =>
      new Vector3(
        (x - 0.5) * 68,
        metricHeight(y),
        18 * (i / (points.length - 1) - 0.5) + 4.86 * Math.sin(x * TAU),
      ),
  );
  const curve = new RideCurve(knots);
  // Walk the same 1,500-step arc table once. Consecutive samples always
  // advance, so there is no per-sample binary search or temporary vector churn.
  const steps = 1500,
    arc = new Float64Array(steps + 1);
  const prev = curve.getPoint(0),
    tmp = new Vector3();
  for (let k = 1; k <= steps; k++) {
    curve.getPoint(k / steps, tmp);
    arc[k] = arc[k - 1] + tmp.distanceTo(prev);
    prev.copy(tmp);
  }
  const length = arc[steps],
    n = Math.min(MAX_SEGMENTS, Math.ceil(length * 5));
  let top = 0,
    lift = 0,
    cursor = 1;
  const path = Array.from({ length: n + 1 }, (_, i) => {
    const target = (i / n) * length;
    while (cursor < steps && arc[cursor] < target) cursor++;
    const lower = arc[cursor - 1],
      span = arc[cursor] - lower;
    const t = (cursor - 1 + (span > 0 ? (target - lower) / span : 0)) / steps;
    const point = curve.getPoint(t);
    curve.getPoint(Math.max(0, t - 0.0001), tmp);
    const dir = curve
      .getPoint(Math.min(1, t + 0.0001))
      .sub(tmp)
      .normalize();
    const up = new Vector3(-dir.y, dir.x, 0);
    if (up.lengthSq() < 0.0001) up.set(0, 1, 0);
    up.normalize();
    const side = dir.clone().cross(up).normalize();
    top = Math.max(top, point.y);
    if (!lift && i >= 2 && i < n && point.y > knots[0].y + 1.5 && dir.y < 0) lift = (i / n) * length;
    return { point, dir, up, side };
  });
  lift = lift || Math.min(length * 0.175, 9);
  const ahead = (s) => clamp(s / length) * n;
  const interp = (s, key) => {
    const f = ahead(s),
      j = Math.floor(f);
    return path[j][key].clone().lerp(path[Math.min(j + 1, n)][key], f - j);
  };
  const at = (s) => ({
    point: interp(s, "point"),
    dir: interp(s, "dir").normalize(),
    up: interp(s, "up").normalize(),
    side: interp(s, "side").normalize(),
  });
  const dt = 1 / 120,
    samples = [];
  let s = 0,
    v = 5,
    maxV = 0,
    turn = -1,
    outcome = "timeout",
    far = 0;
  for (let k = 0; k < 120 * 45; k++) {
    const f = ahead(s),
      j = Math.floor(f),
      p = path[j],
      next = path[Math.min(j + 1, n)];
    const slope = mix(p.dir.y, next.dir.y, f - j);
    const h = mix(p.point.y, next.point.y, f - j);
    maxV = Math.max(maxV, v);
    far = Math.max(far, s);
    samples.push({ s, v, h });
    if (s >= length) {
      outcome = "finish";
      break;
    }
    if (v < -0.16 && turn < 0) turn = k;
    if (turn >= 0 && (s <= 0 || k - turn > 120 * 1.35)) {
      outcome = "rollback";
      break;
    }
    if (s < lift && turn < 0) v = mix(v, 8.43, 0.190365);
    else v += (-9.81 * slope - 0.00196 * v * Math.abs(v) - 0.033 * v) * dt;
    s = clamp(s + v * dt, 0, length);
  }
  const duration = (samples.length - 1) * dt;
  const frame = (t) => {
    const f = clamp(t / dt, 0, samples.length - 1),
      j = Math.floor(f),
      a = samples[j],
      b = samples[j + 1] || a;
    return { s: mix(a.s, b.s, f - j), v: mix(a.v, b.v, f - j), h: mix(a.h, b.h, f - j) };
  };
  const valid =
    length >= 25 && length <= 260 && points.at(-1)[0] - points[0][0] > 0.44 && path.every((p) => p.point.y > 1);
  const ok = outcome === "finish" && valid;
  const photo = ok && duration >= 6.5;
  const targets = [0.27, 0.55, 0.83].map((a) => Math.round(a * duration * 1000) / 1000);
  return {
    ok,
    valid,
    photo,
    targets,
    lift,
    path,
    at,
    frame,
    duration,
    outcome,
    top,
    length,
    peak: Math.round(maxV * 3.6),
    turn: turn * dt,
    far,
    loops: countLoops(points),
    points,
  };
}
export function shotScore(delta) {
  return Math.round(1000 * clamp(1 - Math.abs(Math.round(delta * 1000)) / 850));
}
export const repairIndex = 6;
export const repairStart = 245;
export const repairMin = 70;
export function puzzle(tenths = repairStart, day = dayKey()) {
  const n = Math.floor(Date.parse(day + "T00:00:00Z") / 86400000) % 5;
  const pts = quant([
    [0.015, 0.13],
    [0.085, 0.26],
    [0.205, 0.82 + 0.032 * n],
    [0.27, 0.8 + 0.032 * n],
    [0.375, 0.136],
    [0.49, 0.115],
    [0.66, (tenths / 10 - 2.65) / 23],
    [0.84, 0.145],
    [0.945, 0.096],
    [0.985, 0.102],
  ]);
  pts[repairIndex][1] = (tenths / 10 - 2.65) / 23;
  return {
    id: "repair-" + day,
    name: "救救第二个坡",
    author: "今日修轨",
    theme: ["alpine", "sunset", "forest", "coast", "bloom"][n],
    points: pts,
    repair: tenths,
    day,
  };
}
export function highest(day) {
  let a = repairMin,
    b = repairStart;
  while (b - a > 1) {
    let c = (a + b) >> 1;
    if (simulate(puzzle(c, day).points).ok) a = c;
    else b = c;
  }
  return a;
}
export function pack(map) {
  const payload = [
    1,
    map.name,
    map.theme,
    map.points.map(([x, y]) => [Math.round(x * 1000), Math.round(y * 1000)]),
    map.parent || "",
  ];
  const data = new TextEncoder().encode(JSON.stringify(payload));
  return (
    "RIDE1-" +
    btoa(String.fromCharCode(...data))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=/g, "")
  );
}
export function unpack(input, { repair = false } = {}) {
  const code = input.trim();
  if (!repair && code === pack(flagship)) return flagship;
  if (!/^RIDE1-[a-zA-Z0-9_-]{12,3000}$/.test(code)) throw Error("请输入以 RIDE1- 开头的完整地图码");
  let v, name, theme, pts, parent;
  try {
    const data = Uint8Array.from(atob(code.slice(6).replace(/-/g, "+").replace(/_/g, "/")), (c) =>
      c.charCodeAt(0),
    );
    [v, name, theme, pts, parent] = JSON.parse(new TextDecoder("utf8", { fatal: true }).decode(data));
  } catch {
    throw Error("地图码不完整，请重新复制");
  }
  if (
    v !== 1 ||
    typeof name !== "string" ||
    !name.trim() ||
    [...name].length > 20 ||
    typeof parent !== "string" ||
    parent.length > 40 ||
    !themes.has(theme) ||
    !Array.isArray(pts) ||
    pts.length > 144 ||
    pts.length < 5 ||
    !pts.every(
      (p) => Array.isArray(p) && p.length === 2 && p.every((n) => Number.isInteger(n) && n >= 0 && n <= 1000),
    )
  )
    throw Error("这份地图的版本或数据有误");
  const points = pts.map((p) => p.map((n) => n / 1000));
  const result = simulate(points);
  if (repair) {
    if (!result.valid || result.ok) throw Error("这张求修图不需要维修或轨道不合法");
    return { name, theme, points, parent, id: "help", help: true };
  }
  if (!result.ok) throw Error("轨道没有通过试乘，请检查地图码");
  return {
    name,
    theme,
    points,
    parent,
    id: "import-" + hash(JSON.stringify([points, name, theme])),
    author: "地图码导入",
    imported: true,
    desc: "从分享的地图码还原。作者身份未验证。",
    rides: 0,
    stars: 0,
    week: 0,
    order: 0,
  };
}
