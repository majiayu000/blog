import { Vector3 } from "three";

// This route starts on the last stretch of chain, high above the valley.
// Distance is in metres; motion is integrated at 120 Hz, never per display frame.
const rad = Math.PI / 180,
  g = 9.81,
  step = 0.4;
const lerp = (a, b, t) => a + (b - a) * t;
const unit = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => {
  t = unit(t);
  return t * t * (3 - 2 * t);
};
const ease = (t) => t - Math.sin(2 * Math.PI * t) * 0.064;
const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);

let cached;
export function summitRun() {
  if (cached) return cached;
  let angles = [32, 0, 0];
  const path = [];
  function add(pitch, yaw, bank) {
    const a = pitch * rad,
      b = yaw * rad;
    const dir = v(Math.cos(a) * Math.cos(b), Math.sin(a), Math.cos(a) * Math.sin(b));
    const up = v(-Math.sin(a) * Math.cos(b), Math.cos(a), -Math.sin(a) * Math.sin(b)).applyAxisAngle(
      dir,
      -bank * rad,
    );
    const side = dir.clone().cross(up);
    const last = path.at(-1);
    const point = last
      ? last.point
          .clone()
          .addScaledVector(dir, step / 2)
          .addScaledVector(last.dir, step / 2)
      : v();
    path.push({ point, dir, up, side });
    angles = [pitch, yaw, bank];
  }
  function section(length, pitch, yaw = angles[1], bank = 0, blend = ease) {
    const prev = angles,
      n = Math.round(length / step);
    for (let i = 1; i <= n; i++) {
      const u = blend(i / n);
      add(lerp(prev[0], pitch, u), lerp(prev[1], yaw, u), lerp(prev[2], bank, u));
    }
  }
  const dist = () => (path.length - 1) * step;
  add(...angles);
  section(16, 32);
  section(13, 0);
  const crest = dist();
  section(7, -27, 0, 0, (t) => t);
  const hold = dist();
  section(13, -86, 0, 0, (t) => t + 0.13 * t * (1 - t));
  section(28, -86);
  section(63, 0, 0, 0, (t) => t - 0.033 * Math.sin(2 * Math.PI * t));
  const bottom = dist();
  section(26, 0);
  // Enter a sweeping banked turn then unwind into the loop.
  section(29, 9, 10, -42);
  section(49, -4, 53, -59, (t) => t);
  section(34, -3, 72, 0);
  section(10, 0);
  const loopStart = dist();
  // A varying-radius loop with a lateral offset separates the entry and exit.
  const loopCount = Math.round((2 * Math.PI * 24) / step);
  for (let i = 1; i <= loopCount; i++) {
    const u = i / loopCount;
    let theta = 2 * Math.PI * u;
    for (let j = 0; j < 5; j++)
      theta -= (theta + 0.5 * Math.sin(theta) - 2 * Math.PI * u) / (1 + 0.5 * Math.cos(theta));
    const a = theta / rad;
    add(a, 72, 0);
    const prev = path.at(-2);
    const sample = path.at(-1);
    const slip = 0.13 * Math.sin(Math.PI * u) ** 2;
    sample.dir
      .multiplyScalar(Math.sqrt(1 - slip * slip))
      .addScaledVector(v(-Math.sin(72 * rad), 0, Math.cos(72 * rad)), slip);
    sample.side.crossVectors(sample.dir, sample.up).normalize();
    sample.point
      .copy(prev.point)
      .addScaledVector(prev.dir, step / 2)
      .addScaledVector(sample.dir, step / 2);
  }
  angles[0] = 0;
  const loopEnd = dist();
  section(25, 23, 72);
  section(60, -22, 69, 10);
  section(24, 0, 61, 38);
  section(55, 3, 4, 56, (t) => t);
  section(32, 0, -12, 0);
  const brake = dist();
  section(75, 0);
  const length = dist();
  let minY = Infinity,
    top = -Infinity;
  const min = v(Infinity, Infinity, Infinity),
    max = v(-Infinity, -Infinity, -Infinity);
  for (const { point } of path) {
    min.min(point);
    max.max(point);
    minY = Math.min(minY, point.y);
  }
  const center = min.clone().add(max).multiplyScalar(0.5);
  center.y = minY - 4.4;
  for (const { point } of path) {
    point.sub(center);
    top = Math.max(top, point.y);
  }
  const scale = 1 / step;
  function at(s) {
    const f = unit(s / length) * (path.length - 1),
      i = Math.floor(f);
    const x = path[i],
      y = path[i + 1] || x;
    return {
      point: x.point.clone().lerp(y.point, f - i),
      dir: x.dir
        .clone()
        .lerp(y.dir, f - i)
        .normalize(),
      up: x.up
        .clone()
        .lerp(y.up, f - i)
        .normalize(),
      side: x.side
        .clone()
        .lerp(y.side, f - i)
        .normalize(),
    };
  }
  const samples = [];
  let s = 0,
    speed = 6.1,
    maxV = 0,
    wait = 0,
    released = false,
    brakeSpeed = 0;
  for (let k = 0; k < 120 * 80; k++) {
    const i = Math.min(path.length - 1, Math.floor(s * scale)),
      a = path[i],
      b = path[i + 1] || a,
      f = s * scale - i;
    const h = lerp(a.point.y, b.point.y, f);
    maxV = Math.max(maxV, speed);
    samples.push({ s, v: speed, h });
    if (s >= length) break;
    if (s < hold && !released) {
      speed = Math.min(lerp(6.1, 1.5, smooth((s - crest + 7) / 12)), Math.sqrt(5.4 * (hold - s)));
      s = Math.min(hold, s + speed / 120);
    } else if (!released) {
      speed = 0;
      if (++wait >= 138) released = true;
    } else if (s >= brake) {
      if (!brakeSpeed) brakeSpeed = speed;
      // Constant deceleration until the station crawl, then a separate stop.
      const remaining = length - s;
      speed =
        remaining > 10
          ? Math.sqrt(lerp(10.24, brakeSpeed ** 2, (remaining - 10) / 65))
          : Math.sqrt((10.24 * remaining) / 10);
      s = Math.min(length, s + speed / 120);
    } else {
      speed += (-g * lerp(a.dir.y, b.dir.y, f) - 0.00047 * speed * speed - 0.055) / 120;
      s += speed / 120;
    }
  }
  if (s < length) throw Error("未到达终点");
  samples.at(-1).v = 0;
  const duration = (samples.length - 1) / 120;
  function frame(t) {
    const f = unit(t / duration) * (samples.length - 1),
      j = Math.floor(f),
      a = samples[j],
      b = samples[j + 1] || a;
    return {
      t: unit(t / duration) * duration,
      s: lerp(a.s, b.s, f - j),
      v: lerp(a.v, b.v, f - j),
      h: lerp(a.h, b.h, f - j),
    };
  }
  const targets = [hold + 30, (loopStart + loopEnd) / 2, loopEnd + 50].map(
    (d) => Math.round((samples.findIndex((f) => f.s >= d) * 1000) / 120) / 1000,
  );
  cached = {
    ok: true,
    valid: true,
    photo: true,
    targets,
    path,
    at,
    frame,
    duration,
    outcome: "finish",
    lift: crest,
    top,
    length,
    peak: Math.round(maxV * 3.6),
    turn: -1,
    far: s,
    loops: 1,
    alpine: true,
    crest,
    hold,
    bottom,
    loopStart,
    loopEnd,
    brake,
    span: max.sub(min),
  };
  return cached;
}
