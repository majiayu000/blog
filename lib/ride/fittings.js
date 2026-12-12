// Dimensions along the track are in metres. Keep station infrastructure outside
// the passenger volume, including the inside surfaces of the movable gates.
export function fittings(run, { slab, bar, at }) {
  const iron = 0x353937,
    zinc = 0x949fa5,
    rail = 0x616864,
    black = 0x161c20,
    rust = 0x83442a;
  const rivet = (s, x, y, rad = 0.025) => {
    bar(at(s, x, y), at(s, x, y + 0.027), rad, zinc);
  };
  const end = run.length;
  const lift = run.hold - 1.4;
  for (let s = 0.02; s < lift; s += 0.36) {
    for (const sign of [-1, 1]) {
      // The pair of chain cheeks and exposed pins flank a graphite roller.
      slab(s, sign * 0.066, 0.031, 0.025, 0.082, 0.22, iron);
      slab(s + 0.18, sign * 0.091, 0.031, 0.028, 0.08, 0.201, rail);
      bar(at(s, sign * 0.044, 0.03), at(s, sign * 0.124, 0.03), 0.022, black);
      slab(s, sign * 0.41, -0.296, 0.062, 0.058, 0.312, rust);
      slab(s, sign * 0.693, -0.19, 0.067, 0.14, 0.368, iron);
    }
    bar(at(s, -0.11, 0.034), at(s, 0.11, 0.034), 0.042, zinc);
    bar(at(s + 0.18, -0.11, 0.034), at(s + 0.18, 0.11, 0.034), 0.043, iron);
  }
  for (const sign of [-1, 1]) {
    for (let s = 0.72; s < lift; s += 1.44) {
      const x = sign * 1.63;
      slab(s, x, -0.305, 0.152, 0.061, 0.194, iron);
      rivet(s - 0.065, x, -0.27);
      rivet(s + 0.065, x, -0.27);
      for (const y of [0.14, 0.54, 0.66]) bar(at(s, x, y), at(s, x, y + 0.044), 0.054, zinc);
      for (let i = 0; i < 6; i++) slab(s + i * 0.24 - 0.6, sign * 1.2, -0.346, 0.781, 0.021, 0.19, 0x55616b);
      bar(at(s, sign * 0.86, -0.396), at(s, sign * 1.6, -0.386), 0.06, black);
      slab(s, sign * 1.25, -0.32, 0.86, 0.03, 0.038, iron);
      for (const u of [-0.25, 0.25]) rivet(s, sign * 1.25 + u, -0.294, 0.022);
    }
    for (let s = 0.72; s < lift; s += 5.76) {
      for (let i = 0; i < 4; i++)
        bar(at(s + i * 0.1, sign * 1.63, 0.71), at(s + i * 0.1 + 0.032, sign * 1.63, 0.71), 0.038, black);
    }
  }
  // Connection collars and welded saddles.
  for (let s = 1.6; s < end - 1; s += 3.2) {
    const k = Math.round(s / 3.2);
    for (let sign of [-1, 1]) {
      const x = sign * 0.458;
      bar(at(s - 0.078, x, -0.08), at(s + 0.078, x, -0.08), 0.069, 0x74321f);
      slab(s, x, -0.137, 0.184, 0.034, 0.212, 0x652616);
      if (k % 3 === 0) {
        bar(at(s - 0.014, x, 0), at(s + 0.014, x, 0), 0.074, 0x39322b);
        for (let d of [-1, 1]) rivet(s + d * 0.071, x + sign * 0.073, -0.111, 0.015);
      }
    }
    if (k % 3 === 0) {
      bar(at(s - 0.045, 0, -0.35), at(s + 0.045, 0, -0.35), 0.178, rust);
      for (let i = 0; i < 7; i++) {
        const x = Math.cos((i * 2 * Math.PI) / 7) * 0.148,
          y = -0.35 + Math.sin((i * 2 * Math.PI) / 7) * 0.148;
        bar(at(s - 0.079, x, y), at(s + 0.065, x, y), 0.022, zinc);
      }
    }
  }
  // Chamfer rings around the joint between transverse ties and the spine.
  // A fillet follows both the diagonal brace and the carrier rather than
  // projecting across the top running surface.
  for (let s = 0; s < end - 0.3; s += 1.6) {
    const mid = at(s, 0, -0.35);
    for (let sign of [-1, 1]) {
      const a = at(s, sign * 0.512, -0.108),
        edge = at(s, sign * 0.458, -0.108);
      const patina = Math.sin(s * 0.53 + sign) > 0.36 ? 0x652616 : 0x74321f;
      bar(mid.clone().lerp(a, 0.185), mid.clone().lerp(a, 0.247), 0.079, patina);
      bar(mid.clone().lerp(a, 0.232), mid.clone().lerp(a, 0.269), 0.072, 0x9b452f);
      bar(edge, edge.clone().addScaledVector(run.at(s).up, 0.061), 0.081, patina);
      if (s > run.crest && s < run.brake) {
        bar(at(s, sign * 0.56, -0.108), at(s, sign * 0.496, -0.108), 0.054, 0x6d301f);
        bar(at(s, sign * 0.562, -0.108), at(s, sign * 0.584, -0.108), 0.031, 0x494746);
      }
    }
  }
  // Drainage, conduit pairs, frame joints and high-side slats in the shed.
  for (let i = 0; i < 13; i++) {
    const s = run.bottom - 1 + i * 2.25;
    slab(s, 0, 3.67, 4.43, 0.18, 0.084, black);
    for (let j = -3; j <= 3; j++) slab(s, j * 0.55, 3.61, 0.094, 0.11, 2.285, rail);
    for (let sign of [-1, 1]) {
      const x = sign * 1.99;
      slab(s, x, 0.77, 0.13, 4.76, 0.181, iron);
      slab(s, sign * 2.2, 2.77, 0.11, 1.46, 2.26, 0x444c4e);
      for (let l = 0; l < 5; l++) slab(s, sign * 2.103, 2.2 + l * 0.245, 0.13, 0.052, 2.25, 0x515553);
      for (const y of [-0.33, -0.14, 0.05, 1.83, 2.05]) {
        bar(at(s - 1.125, x, y), at(s + 1.125, x, y), 0.041, y === 1.83 ? rust : black);
        bar(at(s + 0.13, x, y), at(s + 0.19, x, y), 0.056, zinc);
      }
      slab(s, x, 2.69, 0.28, 0.22, 1.52, black);
      slab(s, sign * 1.86, 2.58, 0.072, 0.087, 1.36, i === 4 && sign === -1 ? rail : 0xffe9ba);
      for (let side of [-1, 1]) slab(s + side * 0.73, x, 2.53, 0.28, 0.24, 0.067, iron);
      slab(s, x, 0.99, 0.14, 0.56, 0.32, 0x505456);
      for (let y of [0.78, 1.18]) bar(at(s, 1.87 * sign, y), at(s, 1.96 * sign, y), 0.036, zinc);
      if (sign < 0 && i % 3 === 0) slab(s, 1.84 * sign, 1.18, 0.07, 0.12, 0.28, 0x309456);
    }
  }
  // The runout, platform and return guideway continue through the building.
  slab(end - 2, 0, -0.73, 1.84, 0.145, 43, iron);
  for (let s = end - 30; s < end + 18; s += 0.55) {
    for (let sign of [-1, 1]) {
      const x = sign * 0.253;
      slab(s, x, -0.084, 0.16, 0.166, 0.519, rail);
      if (s > end - 16) {
        bar(at(s, sign * 0.055, 0.028), at(s, sign * 0.154, 0.028), 0.172, black);
        bar(at(s, sign * 0.042, 0.028), at(s, sign * 0.174, 0.028), 0.094, iron);
        slab(s, sign * 0.208, 0.031, 0.11, 0.11, 0.123, rust);
        rivet(s, sign * 0.208, 0.087, 0.022);
      }
    }
  }
  for (let i = 0; i < 14; i++) {
    const s = end - 22 + i * 3;
    for (const offset of [-2.8, -1.37, 0, 1.37, 2.8]) {
      slab(s, offset, 3.91, 0.113, 0.22, 3.02, 0x514736);
      slab(s, offset, 3.79, 0.22, 0.05, 3.02, 0x695640);
    }
    slab(s, 0, 3.735, 8.5, 0.12, 0.14, 0x5d5a53);
    for (const sign of [-1, 1]) {
      const x = sign * 1.48;
      slab(s, sign * 1.19, 0.113, 0.36, 0.03, 3, 0x55616b);
      for (let k = 0; k < 9; k++) slab(s + k * 0.333 - 1.33, sign * 1.36, 0.122, 0.073, 0.014, 0.212, 0xe4b04a);
      slab(s, sign * 0.774, -0.125, 0.127, 0.48, 3.01, iron);
      for (const y of [-0.29, -0.12]) bar(at(s - 1.5, sign * 0.68, y), at(s + 1.5, sign * 0.68, y), 0.035, black);
      for (let k of [-1, 1]) rivet(s + k * 0.74, sign * 0.865, 0.101, 0.028);
      slab(s, sign * 2.55, 3.779, 0.385, 0.19, 2.61, 0x262c31);
      slab(s, sign * 2.55, 3.655, 0.26, 0.06, 2.15, i % 5 === 2 && sign === 1 ? 0x7f816e : 0xffefcb);
      slab(s, x, 0.24, 0.23, 0.23, 0.235, 0x605943);
      slab(s, x, 0.885, 0.117, 1.31, 0.138, 0x424e54);
      slab(s, x, 1.52, 0.182, 0.172, 0.19, 0xdeb251);
      slab(s, x + 0.017, 0.143, 0.286, 0.072, 0.331, iron);
      for (const k of [-0.11, 0.11]) rivet(s + k, x, 0.19, 0.03);
      for (const h of [0.459, 1.17, 1.39]) bar(at(s, x, h), at(s + 2.91, x, h), 0.035, h > 1.3 ? 0xce882f : zinc);
      for (let j = 1; j < 8; j++) bar(at(s + j * 0.37, x, 0.455), at(s + j * 0.37, x, 1.18), 0.016, 0x555d5b);
      bar(at(s, sign * 3.67, 3.49), at(s + 3, sign * 3.67, 3.49), 0.067, 0x4e2c21);
      bar(at(s, sign * 4, 2.1), at(s + 3, sign * 4, 2.1), 0.044, iron);
      if (i % 2 === 0) {
        slab(s, sign * 3.87, 2.42, 0.22, 0.51, 0.42, 0x474c50);
        slab(s, sign * 3.68, 2.45, 0.115, 0.213, 0.195, 0xc08d16);
      }
    }
  }
  // Maintenance bay beyond the stop. The rolling door sits behind the last wheel.
  slab(end + 18.3, 0, 1.91, 9.55, 4.9, 0.22, 0x7b807b);
  slab(end + 18, 0, 1.54, 4.8, 3.91, 0.31, black);
  for (let i = 0; i < 32; i++)
    slab(end + 17.795, 0, -0.28 + i * 0.109, 4.37, 0.111, 0.12, i % 2 ? 0x606b6b : 0x596363);
  for (const sign of [-1, 1]) {
    const x = sign * 2.22;
    slab(end + 17.64, x, 1.69, 0.23, 3.27, 0.27, iron);
    for (let j = 0; j < 7; j++) slab(end + 17.48, x, 0.28 + 0.26 * j, 0.214, 0.126, 0.085, 0xd4a638);
  }
  // Signal housing, the dispatch desk, window mullions and service cabinets.
  for (const s of [end - 11, end + 6]) {
    slab(s, -1.8, 2.75, 0.48, 1.06, 0.19, black);
    for (const j of [0, 1]) {
      const p = at(s - 0.16, -1.8, 2.97 - 0.44 * j);
      bar(p, at(s, -1.8, 2.97 - 0.44 * j), 0.173, iron);
      bar(at(s - 0.205, -1.8, 2.97 - 0.44 * j), p, 0.135, j ? 0x243b2b : 0xfd351d);
      slab(s - 0.2, -1.8, 3.15 - 0.44 * j, 0.38, 0.036, 0.36, black);
    }
    bar(at(s, -1.8, 3.15), at(s, -1.8, 3.82), 0.046, iron);
  }
  slab(end + 4.6, 3.27, 1.42, 2.29, 2.75, 4.92, 0x6d7471);
  slab(end + 4.6, 3.23, 2.87, 2.51, 0.21, 5.2, black);
  slab(end + 2.08, 3.25, 1.97, 2.32, 1.14, 0.046, 0x21343b);
  slab(end + 4.6, 2.08, 1.97, 0.046, 1.14, 4.92, 0x21343b);
  slab(end + 2.01, 3.18, 1.32, 2.65, 0.135, 0.34, iron);
  for (let x = 2.16; x < 4.5; x += 1.08) slab(end + 2.03, x, 2, 0.058, 1.31, 0.064, zinc);
  for (let i = 0; i < 5; i++) slab(end + 2.15 + i * 1.19, 2, 2, 0.075, 1.31, 0.064, zinc);
  for (let s of [end - 12, end - 5, end + 8, end + 11]) {
    slab(s, -2.48, 0.83, 0.84, 1.52, 1.18, 0x6f7678);
    slab(s - 0.624, -2.48, 0.88, 0.79, 1.35, 0.044, 0x989894);
    slab(s - 0.66, -2.78, 0.88, 0.034, 0.32, 0.044, black);
    for (let k = 0; k < 7; k++) slab(s - 0.668, -2.45, 0.32 + k * 0.034, 0.52, 0.015, 0.05, iron);
    bar(at(s, -2.5, 1.62), at(s, -2.5, 3.78), 0.042, iron);
  }
  // Rails, cables and suspended service trays, with paired gate bearings.
  for (let i = 0; i < 13; i++) {
    const s = end - 22 + i * 3;
    for (let k = 0; k < 5; k++) {
      bar(at(s, -1.51 - k * 0.094, 3.47), at(s + 3, -1.51 - k * 0.094, 3.47), 0.038, k === 2 ? rust : black);
    }
    slab(s, -1.73, 3.39, 0.59, 0.047, 0.14, rail);
    for (const sign of [-1, 1]) {
      slab(s, sign * 1.51, 3.58, 0.046, 0.45, 0.067, iron);
      const x = sign * 1.48;
      for (let k of [0.416, 1.184, 1.411]) {
        bar(at(s - 0.135, x, k), at(s + 0.135, x, k), 0.062, iron);
        bar(at(s + 0.107, x, k), at(s + 0.141, x, k), 0.069, zinc);
        bar(at(s, sign * 1.397, k), at(s, x, k), 0.025, zinc);
      }
      slab(s, x, 1.621, 0.172, 0.025, 0.19, black);
      slab(s, x, 0.783, 0.144, 0.43, 0.169, 0x303439);
      for (let j = 0; j < 6; j++) slab(s, sign * 1.397, 0.63 + 0.058 * j, 0.025, 0.023, 0.135, rail);
      for (let k of [-1, 1]) {
        slab(s + k * 0.109, x, 0.269, 0.126, 0.231, 0.04, iron);
        slab(s + k * 0.104, x, 0.19, 0.27, 0.04, 0.063, black);
      }
      for (let j = 1; j <= 7; j++) bar(at(s + j * 0.37, x, 0.4), at(s + j * 0.37, x, 0.5), 0.026, iron);
      slab(s + 0.32, x, 1.03, 0.071, 0.237, 0.44, 0x46484c);
      slab(s + 0.32, sign * 1.434, 1.03, 0.014, 0.069, 0.368, 0xdaab4b);
    }
  }
  for (let s = end - 16; s < end + 18; s += 0.55) {
    bar(at(s, -0.181, 0.026), at(s, 0.181, 0.026), 0.057, black);
    for (let sign of [-1, 1]) {
      slab(s, sign * 0.178, 0.053, 0.046, 0.19, 0.155, iron);
      slab(s, sign * 0.28, 0.138, 0.194, 0.047, 0.173, 0x72706d);
      rivet(s, sign * 0.298, 0.162);
      bar(at(s, sign * 0.082, 0.128), at(s, sign * 0.143, 0.128), 0.042, 0x242622);
    }
  }
  for (let j of [1, 2, 4, 8, 11]) {
    const s = run.bottom + j * 2.25;
    const side = j % 2 === 0 ? 1 : -1;
    slab(s, side * 1.95, 0.78, 0.17, 1.37, 0.71, 0x505456);
    slab(s, side * 1.846, 0.81, 0.038, 1.21, 0.63, 0x7b807b);
    for (let k = 0; k < 9; k++) slab(s, side * 1.812, 0.38 + 0.05 * k, 0.042, 0.026, 0.52, iron);
    bar(at(s, side * 1.84, 1.44), at(s, side * 1.84, 2.13), 0.035, rust);
  }
}
