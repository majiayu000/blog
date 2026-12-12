import { clamp, mix, rng, TAU } from "./engine.js";
export const palettes = {
  island: [
    "海岛",
    "#93d9e6",
    "#fff2d2",
    "#ffbe48",
    "#a0cccd",
    "#78a39f",
    "#59877c",
    "#34a4a6",
    "#87d1bc",
    "#437d53",
    "#19524c",
    "#fcf4d7",
  ],
  alpine: [
    "云海",
    "#8ad7e1",
    "#fff1c1",
    "#ffba44",
    "#a6cacc",
    "#6cabb1",
    "#39828a",
    "#3c989a",
    "#80c5af",
    "#436f61",
    "#185054",
    "#f8f5de",
  ],
  sunset: [
    "落日",
    "#ff9471",
    "#ffe0a2",
    "#ffeca6",
    "#ed9672",
    "#cf7159",
    "#a45553",
    "#ea8862",
    "#ffbd83",
    "#80505b",
    "#432f45",
    "#ffd293",
  ],
  night: [
    "星空",
    "#182758",
    "#736da0",
    "#fff3ba",
    "#6763a0",
    "#484e8d",
    "#364879",
    "#365386",
    "#649eb1",
    "#244366",
    "#132644",
    "#9aa4d2",
  ],
  forest: [
    "青山",
    "#8edcc9",
    "#fff5c1",
    "#fff5c4",
    "#9fc695",
    "#68a580",
    "#448d68",
    "#86ba8b",
    "#b3db93",
    "#2b7a5b",
    "#135747",
    "#eff6c2",
  ],
  snow: [
    "冰川",
    "#83b9dc",
    "#f4efe1",
    "#fff4c3",
    "#bcd8e7",
    "#83b2cb",
    "#4f809f",
    "#6ca4b7",
    "#cae4ea",
    "#44778d",
    "#1d516b",
    "#fdf9ef",
  ],
  desert: [
    "赤岩",
    "#76cbd9",
    "#ffd694",
    "#fff1bd",
    "#eca468",
    "#ce6d46",
    "#ab5234",
    "#b2764b",
    "#f7b657",
    "#93442b",
    "#582f2d",
    "#ffce92",
  ],
  coast: [
    "海风",
    "#6dbedb",
    "#fff3d0",
    "#ffcf64",
    "#98c9cf",
    "#69aab6",
    "#498496",
    "#2d94ae",
    "#61c2c7",
    "#42796e",
    "#185568",
    "#ffefc9",
  ],
  bloom: [
    "晚樱",
    "#ebabbb",
    "#ffdab5",
    "#ffefb3",
    "#db939d",
    "#b97b8b",
    "#8b627c",
    "#a77989",
    "#f2abb0",
    "#704c6f",
    "#413354",
    "#f9d7ca",
  ],
};
export function palette(id) {
  const [label, sky, haze, sun, far, mid, near, water, shore, green, ink, snow] = palettes[id];
  return { label, sky, haze, sun, far, mid, near, water, shore, green, ink, snow };
}
function smooth(pts) {
  let d = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    let a = pts[i - 1] || pts[i],
      b = pts[i],
      c = pts[i + 1],
      e = pts[i + 2] || c;
    let n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 2) + 2;
    for (let j = 1; j <= n; j++) {
      let t = j / n,
        t2 = t * t,
        t3 = t2 * t;
      d.push(
        [0, 1].map(
          (k) =>
            b[k] * (2 * t3 - 3 * t2 + 1) +
            c[k] * (-2 * t3 + 3 * t2) +
            0.435 * ((c[k] - a[k]) * (t3 - 2 * t2 + t) + (e[k] - b[k]) * (t3 - t2)),
        ),
      );
    }
  }
  return d;
}
function resample(pts, space = 1.75) {
  let out = [pts[0]],
    rem = 0;
  for (let i = 1; i < pts.length; i++) {
    let a = pts[i - 1],
      b = pts[i],
      len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let j = space - rem; j < len; j += space) out.push([mix(a[0], b[0], j / len), mix(a[1], b[1], j / len)]);
    rem = (rem + len) % space;
  }
  return out;
}
export function poster(canvas, map, kind = "small", rider = null) {
  let w = canvas.clientWidth || canvas.width || 900,
    h = canvas.clientHeight || canvas.height || 420;
  if (w < 10 || h < 10) return;
  let pixel = Math.max(1.25, Math.min(2.3, window.devicePixelRatio || 1)),
    hero = kind === "hero",
    mobile = hero && w / h < 1.6;
  if (kind === "export") {
    w = canvas.width;
    h = canvas.height;
    pixel = 1;
  }
  canvas.width = Math.round(w * pixel);
  canvas.height = Math.round(h * pixel);
  const c = canvas.getContext("2d"),
    H = 380,
    W = (H * w) / h;
  c.scale(canvas.width / W, canvas.height / H);
  const p = palette(map.theme),
    night = map.theme === "night",
    sea = map.theme === "coast",
    desert = map.theme === "desert",
    meadow = map.theme === "forest",
    ice = map.theme === "snow",
    sunset = map.theme === "sunset",
    blossom = map.theme === "bloom";
  const rand = rng(983 + Object.keys(palettes).indexOf(map.theme) * 501);
  const r = (a, b) => mix(a, b, rand());
  let bg = night ? "#d2e8f0" : p.snow;
  const fill = (color, x, y, a, b) => {
    c.fillStyle = color;
    c.fillRect(x, y, a, b);
  };
  function dot(x, y, r, col, ry = r) {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(x, y, r, ry, 0, 0, TAU);
    c.fill();
  }
  function line(points, col, lw = 1, closed = false) {
    c.beginPath();
    c.moveTo(...points[0]);
    for (let j = 1; j < points.length; j++) c.lineTo(...points[j]);
    if (closed) {
      c.closePath();
      c.fillStyle = col;
      c.fill();
    } else {
      c.strokeStyle = col;
      c.lineWidth = lw;
      c.stroke();
    }
  }
  const poly = (pts, col) => line(pts, col, 0, true);
  const gradient = (x0, y0, x1, y1, lst) => {
    let g = c.createLinearGradient(x0, y0, x1, y1);
    lst.forEach(([a, b]) => g.addColorStop(a, b));
    return g;
  };
  const base = mobile ? 127 : 0,
    sy = mobile ? 0.67 : 1,
    wx = hero && !mobile ? W * 0.32 : 0,
    U = W - wx;
  c.save();
  c.translate(0, base);
  c.scale(1, sy);
  fill(
    gradient(0, -5, 0, 245, [
      [0, p.sky],
      [1, p.haze],
    ]),
    0,
    -220,
    W,
    700,
  );
  let sx = wx + U * (hero ? 0.685 : night ? 0.68 : sunset ? 0.55 : sea ? 0.275 : meadow ? 0.71 : 0.6),
    sunY = hero ? 91 : night ? 94 : sunset ? 124 : 100,
    R = hero ? 45 : night ? 45 : sunset ? 78 : 52;
  dot(sx, sunY, R * 1.6, p.sun + "16");
  dot(sx, sunY, R * 1.25, p.sun + "1a");
  dot(sx, sunY, R, p.sun);
  if (night) {
    for (let i = 0; i < 134; i++) {
      let x = r(0, W),
        y = r(0, 185);
      dot(x, y, r(0.45, 1.8), "#fff8dab5");
    }
    for (let i = 0; i < 4; i++) {
      let x = r(0, W - 80),
        y = r(5, 110);
      line(
        [
          [x, y + 33],
          [x + 98, y],
        ],
        gradient(x, y + 33, x + 98, y, [
          [0, "#fff3cc"],
          [1, "#fff3cc00"],
        ]),
        1.6,
      );
    }
    for (let i = 0; i < 9; i++) dot(sx + r(-24, 23), sunY + r(-23, 26), r(2, 8), "#ebdba1aa");
  }
  function cloud(x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = night ? "#c6bdd534" : "#fffce0e5";
    c.beginPath();
    c.moveTo(-80, 0);
    c.quadraticCurveTo(-71, -6, -49, -6);
    c.quadraticCurveTo(-42, -18, -26, -15);
    c.bezierCurveTo(-13, -41, 11, -44, 23, -19);
    c.quadraticCurveTo(36, -22, 45, -9);
    c.quadraticCurveTo(62, -10, 73, -1);
    c.closePath();
    c.fill();
    fill(night ? "#d4b9d127" : "#fff9e7cd", 43, 5, 62, 2);
    fill(night ? "#d4b9d127" : "#fff9e7b0", -91, 7, 71, 2);
    c.restore();
  }
  for (let i = 0; i < 8; i++) cloud(r(0, W), r(30, 170), r(0.42, 1.19));
  cloud(wx + 0.42 * U, 71, hero ? 0.98 : 0.79);
  cloud(wx + 0.88 * U, 123, 0.61);
  function mountain(x, y, size, col, deep, snow = false) {
    let widths = size * r(0.85, 1.43),
      base = 275;
    let left = [
        [x - widths, base],
        [x - widths * 0.64, y + size * 0.65],
        [x - widths * 0.54, y + size * 0.58],
        [x - widths * 0.27, y + size * 0.225],
        [x - widths * 0.19, y + size * 0.205],
        [x - widths * 0.055, y + size * 0.028],
        [x, y],
      ],
      right = [
        [x + widths * 0.08, y + size * 0.087],
        [x + widths * 0.12, y + size * 0.089],
        [x + widths * 0.31, y + size * 0.29],
        [x + widths * 0.38, y + size * 0.31],
        [x + widths * 0.65, y + size * 0.64],
        [x + widths * 1.05, base],
      ];
    if (desert) {
      poly(
        [
          [x - widths, base],
          [x - 0.48 * widths, y + 0.54 * size],
          [x - 0.405 * widths, y + size * 0.48],
          [x - 0.32 * widths, y + 3],
          [x + 0.055 * widths, y],
          [x + 0.155 * widths, y + size * 0.45],
          [x + 0.23 * widths, y + size * 0.52],
          [x + 0.26 * widths, y + size * 0.62],
          [x + widths * 0.83, base],
        ],
        col,
      );
      poly(
        [
          [x, y],
          [x + 0.055 * widths, y],
          [x + 0.155 * widths, y + 0.45 * size],
          [x + 0.24 * widths, y + 0.57 * size],
          [x + 0.83 * widths, base],
          [x + 0.36 * widths, base],
          [x - 0.018 * widths, y + 0.6 * size],
        ],
        deep,
      );
      for (let k = 0; k < 9; k++)
        fill(deep + "66", x + r(-0.31, 0.036) * widths, y + r(0.04, 0.3) * size, r(2, 6), r(0.14, 0.29) * size);
      return;
    }
    if (meadow || sea || sunset || blossom) {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(x - widths, base);
      c.bezierCurveTo(x - widths * 0.59, y + 100, x - widths * 0.23, y - 15, x + 12, y + 26);
      c.bezierCurveTo(x + widths * 0.43, y + 42, x + widths * 0.65, base - 14, x + widths, base);
      c.fill();
      return;
    }
    poly([...left, ...right], col);
    poly(
      [
        [x, y],
        ...right,
        [x + 0.17 * widths, base],
        [x - 0.045 * widths, y + size * 0.43],
        [x + 0.062 * widths, y + 0.215 * size],
      ],
      deep,
    );
    poly(
      [
        [x - widths * 0.27, y + size * 0.23],
        [x - widths * 0.24, y + size * 0.44],
        [x - widths * 0.72, y + size * 0.85],
      ],
      deep + "72",
    );
    if (snow) {
      poly(
        [
          ...left.slice(3),
          ...right.slice(0, 3),
          [x + widths * 0.14, y + size * 0.196],
          [x + widths * 0.17, y + size * 0.31],
          [x + widths * 0.041, y + size * 0.157],
          [x - widths * 0.06, y + 0.34 * size],
          [x - widths * 0.045, y + 0.175 * size],
          [x - widths * 0.185, y + 0.29 * size],
          [x - widths * 0.15, y + 0.19 * size],
        ],
        p.snow,
      );
      poly(
        [
          [x, y],
          [x + 0.08 * widths, y + 0.087 * size],
          [x + 0.12 * widths, y + 0.089 * size],
          [x + 0.31 * widths, y + 0.29 * size],
          [x + 0.14 * widths, y + 0.196 * size],
          [x + 0.17 * widths, y + 0.31 * size],
          [x + 0.041 * widths, y + 0.157 * size],
        ],
        night ? "#c3bfd9" : ice ? "#d4e9f1" : "#d6e6de",
      );
    }
  }
  for (let i = -1; i < 10; i++) {
    let y = r(102, 185);
    mountain((W * i) / 8, y, 277 - y, p.far, p.mid, true);
  }
  mountain(wx + U * 0.432, hero ? 80 : 121, 196, p.mid, p.near, true);
  mountain(wx + U * 0.823, hero ? 50 : 77, 220, p.mid, p.near, true);
  for (let i = -1; i < 10; i++) {
    let y = r(150, 222);
    mountain((W * i) / 8 + 32, y, 271 - y, p.near, p.green, false);
  }
  const waterY = sea || sunset ? 212 : 236;
  fill(
    gradient(0, waterY, 0, H, [
      [0, p.shore],
      [1, p.water],
    ]),
    0,
    waterY,
    W,
    H,
  );
  for (let i = 0; i < W * 0.27; i++) {
    let x = r(0, W),
      y = r(waterY, H),
      bright = Math.abs(x - sx) < (y - waterY) * 0.42 + 22;
    fill(bright ? p.sun + "c0" : p.snow + "92", x, y, r(3, 31), r(0.6, 2.4));
  }
  function pine(x, y, h, col) {
    c.save();
    c.translate(x, y);
    c.scale(h / 80, h / 80);
    fill(col, -1.9, -32, 3.8, 33);
    if (desert) {
      fill(col, -4, -77, 8, 77);
      dot(0, -75, 4, col);
      for (let side of [-1, 1]) {
        let a = side < 0 ? -57 : -46;
        line(
          [
            [0, a + 21],
            [14 * side, a + 17],
            [14 * side, a],
          ],
          col,
          7,
        );
      }
    } else if (blossom) {
      dot(0, -38, 20, col);
      dot(17, -34, 12, col);
      dot(-14, -35, 14, col);
      dot(-9, -46, 16, p.shore);
      dot(7, -51, 14, p.shore);
      dot(12, -38, 10, p.shore);
    } else {
      poly(
        [
          [-19, -10],
          [-11, -26],
          [-16, -24],
          [-7, -44],
          [-11, -42],
          [0, -80],
          [11, -42],
          [7, -44],
          [16, -24],
          [11, -26],
          [19, -10],
        ],
        col,
      );
      poly(
        [
          [0, -80],
          [11, -42],
          [7, -44],
          [16, -24],
          [11, -26],
          [19, -10],
          [1, -14],
        ],
        "#122f391f",
      );
      if (ice)
        poly(
          [
            [-11, -42],
            [0, -80],
            [11, -42],
            [3, -50],
            [0, -45],
            [-4, -53],
          ],
          p.snow,
        );
    }
    c.restore();
  }
  function shore(from, to, y, amp, col, trees, treeCol) {
    let step = (to - from) / 95,
      pts = [];
    for (let j = 0; j <= 95; j++) {
      let v = j / 95,
        x = from + step * j,
        s = Math.max(0, Math.sin(v * Math.PI)),
        b = y - amp * (0.35 + 0.65 * v) * s + Math.cos(v * 10) * s * 9 + r(-2, 2);
      pts.push([x, b]);
      if (rand() < trees) pine(x, b + 3, r(7, 31) * s + 0.7, treeCol);
    }
    poly([...pts, [to, y + 1], [from, y + 1]], col);
    fill(p.snow + "a6", from, y + 2, to - from, 1.75);
  }
  shore(-50, wx + U * 0.32, waterY + 18, 40, p.green, 0.8, p.green);
  shore(wx + U * 0.687, W + 124, waterY + 35, 46, p.green, 0.85, p.green);
  function boat(x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    poly(
      [
        [-15, 0],
        [16, 0],
        [10, 5],
        [-10, 5],
      ],
      p.ink,
    );
    line(
      [
        [1, -30],
        [1, 1],
      ],
      p.ink,
      1.4,
    );
    poly(
      [
        [0, -29],
        [-13, -3],
        [0, -3],
      ],
      "#fff9e4",
    );
    poly(
      [
        [4, -22],
        [13, -3],
        [4, -3],
      ],
      "#ffca77",
    );
    fill("#fff9e499", -22, 7, 40, 1.5);
    c.restore();
  }
  if (!desert) {
    boat(wx + U * 0.66, waterY + 36, 0.64);
    boat(wx + U * 0.345, waterY + 11, 0.37);
  }
  function balloon(x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = night ? "#ffca68" : "#ec5333";
    c.beginPath();
    c.moveTo(-5, 13);
    c.bezierCurveTo(-31, -11, -21, -33, 0, -33);
    c.bezierCurveTo(21, -33, 31, -11, 5, 13);
    c.fill();
    for (let sign of [-1, 1]) {
      c.save();
      c.scale(sign, 1);
      c.fillStyle = "#ffefbb";
      c.beginPath();
      c.moveTo(2, 12);
      c.bezierCurveTo(9, 0, 11, -24, 0, -33);
      c.bezierCurveTo(16, -30, 18, -5, 4, 12);
      c.fill();
      line(
        [
          [5, 12],
          [3, 19],
        ],
        p.ink,
        1.1,
      );
      c.restore();
    }
    fill(p.ink, -4, 18, 8, 6);
    fill("#ffb346", -4, 18, 8, 2);
    c.restore();
  }
  if (hero || meadow || blossom || desert) balloon(wx + U * 0.475, 42, hero ? 0.86 : 0.74);
  for (let i = 0; i < 6; i++) {
    let x = wx + U * 0.58 + r(-41, 53),
      y = r(24, 69);
    c.strokeStyle = p.ink;
    c.lineWidth = r(1.3, 2.3);
    c.beginPath();
    c.moveTo(x - 7, y - 3);
    c.quadraticCurveTo(x - 1, y - 3, x, y + 1);
    c.quadraticCurveTo(x + 1, y - 3, x + 7, y - 4);
    c.stroke();
  }
  if (sea || sunset) {
    let x = wx + U * 0.79,
      y = waterY + 7;
    poly(
      [
        [x - 10, y],
        [x - 5, y - 57],
        [x + 5, y - 57],
        [x + 10, y],
      ],
      "#fff5d7",
    );
    for (let j = 0; j < 2; j++) fill("#de4c30", x - 8, y - 19 - j * 22, 16, 9);
    fill(p.ink, x - 9, y - 61, 18, 5);
    fill("#ffe68f", x - 6, y - 74, 12, 13);
    poly(
      [
        [x - 11, y - 73],
        [x, y - 84],
        [x + 11, y - 73],
      ],
      p.ink,
    );
  }
  const ground = (x) => 332 + 13 * Math.sin(x * 0.018) + 7 * Math.cos(x * 0.032);
  const pts = [];
  for (let j = 0; j <= 140; j++) {
    let x = (W * j) / 140;
    pts.push([x, ground(x) + r(-2, 2)]);
  }
  poly([...pts, [W, 390], [0, 390]], p.green);
  for (let i = 0; i < W / 7; i++) {
    let x = r(0, W);
    pine(x, ground(x) + r(0, 12), r(12, 67), i % 3 ? p.green : p.near);
  }
  for (let i = 0; i < 7; i++) {
    let x = wx + U * (0.802 + i * 0.018),
      y = ground(x) - 4 - r(0, 11);
    fill(night ? "#826e76" : "#fff0b9", x, y, 13, 9);
    poly(
      [
        [x - 3, y],
        [x + 5, y - 8],
        [x + 16, y],
      ],
      night ? "#d48665" : "#ae472f",
    );
    fill(night ? "#ffd67b" : p.ink, x + 4, y + 2, 4, 5);
  }
  const x0 = hero && !mobile ? W * 0.276 : -W * 0.035,
    span = hero && !mobile ? W * 0.769 : W * 1.07;
  const top = hero ? 284 : kind === "live" ? Math.min(260, W * 0.68) : 260,
    railY = hero ? 320 : kind === "live" ? 190 + top * 0.46 : 315;
  const rail = resample(smooth(map.points.map(([x, y]) => [x0 + x * span, railY - top * y])));
  const steel = night ? "#142442" : desert || sunset ? "#60363b" : "#164450";
  c.lineCap = "round";
  c.lineJoin = "round";
  let prev = null;
  for (let j = 10; j < rail.length - 5; j += 3) {
    let [x, y] = rail[j],
      dx = rail[j + 3][0] - rail[j - 3][0],
      dy = rail[j + 3][1] - rail[j - 3][1];
    if (dx < 1.4 || y > ground(x) - 16 || (prev && x < prev[0] + 32)) continue;
    if (Math.abs(dy) > 4 && prev && x < prev[0] + 49) continue;
    let foot = ground(x) + 9,
      leg = (foot - y) * 0.07;
    if (prev && x - prev[0] < 69) {
      let [px, py] = prev;
      if (foot - 22 > Math.max(y, py)) {
        line(
          [
            [x, y],
            [px, ground(px) + 5],
          ],
          steel + "c9",
          1.8,
        );
        line(
          [
            [px, py],
            [x, foot],
          ],
          steel + "c9",
          1.8,
        );
      }
    }
    line(
      [
        [x - leg, foot],
        [x, y + 3],
        [x + leg, foot],
      ],
      steel,
      3.5,
    );
    line(
      [
        [x, y + 4],
        [x, foot],
      ],
      steel,
      2.15,
    );
    for (let k = y + 35; k < foot; k += 36) {
      let d = (k - y) * 0.07;
      line(
        [
          [x - d, k],
          [x + d, k],
        ],
        steel,
        1.7,
      );
    }
    fill(steel, x - leg - 4, foot - 4, leg * 2 + 8, 6);
    prev = [x, y];
  }
  function ang(i) {
    let a = rail[Math.max(i - 2, 0)],
      b = rail[Math.min(i + 2, rail.length - 1)];
    return Math.atan2(b[1] - a[1], b[0] - a[0]);
  }
  const offset = (a, d) => a.map(([x, y], i) => [x - Math.sin(ang(i)) * d, y + Math.cos(ang(i)) * d]);
  const lower = offset(rail, 6),
    upper = offset(rail, -5);
  line(lower, steel, 5.5);
  line(lower, night ? "#ff914c" : "#cd3e20", 3.2);
  for (let i = 0; i < rail.length; i += 5) line([lower[i], upper[i]], night ? "#ffe895" : "#9c3923", 2.6);
  line(rail, night ? "#fc6938" : "#ee4b23", 5.5);
  line(upper, steel, 6);
  line(upper, "#ffb43f", 3.9);
  line(upper, "#ffe18a", 1.3);
  if (night) for (let i = 0; i < rail.length; i += 13) dot(lower[i][0], lower[i][1], 1.85, "#ffed9a");
  function drawTrain(rider) {
    let head =
      rider === null
        ? rail.findIndex(
            ([x, y], i) =>
              i > 10 && x > x0 + span * (night ? 0.252 : desert ? 0.266 : 0.305) && y > 93 && ang(i) > 0.3,
          )
        : Math.floor(rider * (rail.length - 1));
    if (head < 0) head = Math.floor(rail.length * 0.28);
    let unit = hero ? 1.04 : 1.07;
    for (let k = 3; k >= 0; k--) {
      let idx = head - Math.round((k * 30 * unit) / 1.75);
      if (!rail[idx]) continue;
      let [x, y] = rail[idx];
      c.save();
      c.translate(x, y);
      c.rotate(ang(idx));
      c.translate(0, -6);
      c.scale(unit, unit);
      for (let s of [-1, 1]) {
        const xx = s * 6.1;
        let shirt = ["#178f8d", "#fbd35c", "#fff6df", "#ee5834"][(k + s + 1) % 4];
        line(
          [
            [xx, -17],
            [xx + s * 6, -23],
            [xx + s * (k % 2 ? 7 : 11), -30],
          ],
          steel,
          2.5,
        );
        dot(xx + s * (k % 2 ? 7 : 11), -30, 2.1, "#ffca84");
        dot(xx, -14, 5.3, shirt, 8);
        dot(xx, -24, 5.4, steel, 5.8);
        dot(xx + 2, -23, 4, "#ffbc76", 4.2);
        dot(xx + 3.5, -24, 0.85, steel);
        if ((k + s + 1) % 3 === 0) fill("#db3b20", xx - 5, -29, 12, 3);
      }
      for (let z of [-8, 8]) {
        dot(z, -2.4, 4.15, steel);
        dot(z, -2.4, 1.7, "#fcdd95");
      }
      poly(
        [
          [-15, -16],
          [16, -16],
          [13, -4],
          [-12, -4],
        ],
        steel,
      );
      poly(
        [
          [-13, -15],
          [14, -15],
          [11, -6],
          [-10, -6],
        ],
        k % 2 ? "#ffc141" : "#ed4d20",
      );
      fill("#fff0bd", -14, -16, 28, 2);
      dot(2, -10.6, 2.9, "#fff2af");
      c.restore();
    }
  }
  if (kind !== "live") drawTrain(rider);
  for (let i = 0; i < W / 16; i++) {
    let x = r(0, W);
    pine(x, 380 + r(4, 33), r(40, 90), rand() > 0.75 ? p.green : p.ink);
  }
  for (let k = 0; k < 10; k++) pine(W - k * 14 + r(-4, 4), 410, Math.max(50, 184 - 12 * k + r(-22, 21)), p.ink);
  if (!hero || mobile)
    for (let k = 0; k < 8; k++) pine(k * 15, 410, Math.max(49, 140 - 11 * k + r(-15, 20)), p.ink);
  let front = [];
  for (let i = 0; i <= 90; i++) front.push([(i * W) / 90, 363 + Math.cos(i * 0.17) * 9 + r(-4, 4)]);
  poly([...front, [W, 410], [0, 410]], p.ink);
  c.restore();
  if (hero && !mobile)
    fill(
      gradient(0, 0, W * 0.5, 0, [
        [0, "#fff4d8"],
        [0.275, "#fff4d8fa"],
        [0.54, "#fff4d8e8"],
        [0.8, "#fff4d845"],
        [1, "#fff4d800"],
      ]),
      0,
      0,
      W,
      H,
    );
  if (mobile)
    fill(
      gradient(0, 0, 0, 180, [
        [0, "#fff4d8"],
        [0.61, "#fff4d8f9"],
        [1, "#fff4d800"],
      ]),
      0,
      0,
      W,
      H,
    );
  // In compatibility mode the landscape, trees and rails don't move. Rasterize
  // them once at the actual viewport size, then composite only the moving train.
  if (kind === "live") {
    const background = document.createElement("canvas");
    background.width = canvas.width;
    background.height = canvas.height;
    background.getContext("2d").drawImage(canvas, 0, 0);
    const move = (progress) => {
      c.save();
      c.resetTransform();
      c.drawImage(background, 0, 0);
      c.restore();
      drawTrain(progress);
    };
    drawTrain(rider);
    return move;
  }
  // Grain is generated once when a poster is painted, never during a moving 3D ride.
  if (kind !== "live") {
    let grain = canvas.ownerDocument.createElement("canvas");
    grain.width = 160;
    grain.height = 160;
    let gc = grain.getContext("2d"),
      g = gc.createImageData(160, 160);
    for (let i = 0; i < g.data.length; i += 4) {
      let v = rand() > 0.5 ? 0 : 255;
      g.data[i] = g.data[i + 1] = g.data[i + 2] = v;
      g.data[i + 3] = r(0, hero ? 14 : 18);
    }
    gc.putImageData(g, 0, 0);
    c.resetTransform();
    c.fillStyle = c.createPattern(grain, "repeat");
    c.fillRect(0, 0, canvas.width, canvas.height);
  }
}
