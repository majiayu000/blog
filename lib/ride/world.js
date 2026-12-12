import * as T from "three";
import { buildRails } from "./rails.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { clamp, mix, TAU, rng } from "./engine.js";
import { poster, palette } from "./art.js";
const { sin, cos, PI } = Math;
const V = (...args) => new T.Vector3(...args),
  C = (c) => new T.Color(c),
  group = (parent, x = 0, y = 0, z = 0) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  };
function space(el) {
  el.style.cursor = "grab";
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(56, 1, 0.019, 780);
  const gl = new T.WebGLRenderer({ canvas: el, antialias: true, alpha: true });
  const hemi = new T.HemisphereLight(0xfffaee, 0xb1bcdd, 1.64),
    sun = new T.DirectionalLight(0xfff0d3, 2.21);
  sun.position.set(-8, 14, 6);

  const api = {
    el,
    scene,
    cam,
    gl,
    sun,
    hemi,
    render() {
      gl.render(scene, cam);
    },
    pan: { az: 0.601, el: 0.484, z: 1 },
    zoom: 1,
    yaw: 0.601,
    pitch: 0.484,
  };
  let scaledForPhoto = false;
  function resize() {
    const w = el.clientWidth || innerWidth,
      h = el.clientHeight || innerHeight;
    const ratio = Math.min(devicePixelRatio, 1.6, Math.sqrt(2100000 / (w * h)));
    if (!scaledForPhoto && w === api.w && h === api.h && ratio === api.ratio) return;
    scaledForPhoto = false;
    api.ratio = ratio;
    gl.setDrawingBufferSize(w, h, ratio);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    Object.assign(api, { w, h });
  }
  resize();
  api.resize = resize;
  api.photoSize = () => {
    scaledForPhoto = true;
    gl.setDrawingBufferSize(
      Math.min(432, Math.round(560 * cam.aspect)),
      Math.min(560, Math.round(432 / cam.aspect)),
      1,
    );
  };
  api.look = (dt, width, high, target = V(), rad = 35) => {
    const f = 1 - Math.exp(-dt * 10);
    api.yaw = mix(api.yaw, api.pan.az, f);
    api.pitch = mix(api.pitch, api.pan.el, f);
    api.zoom = mix(api.zoom, api.pan.z, f);
    const { w, h, yaw, pitch, zoom } = api;

    cam.position
      .set(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch))
      .multiplyScalar(rad / zoom)
      .add(target);
    cam.lookAt(target);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  };
  api.orbit = (onTap, lo = -0.235, hi = 1.493) => {
    const pp = new Map();
    let origin = null,
      dist = 0;
    const pos = (e) => new T.Vector2(e.clientX, e.clientY),
      gap = () => [...pp.values()][0].distanceTo([...pp.values()][1]);
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      pp.set(e.pointerId, pos(e));
      origin = pp.size === 1 ? pos(e) : null;
      if (pp.size === 2) dist = gap();
    };
    el.onpointermove = (e) => {
      if (!pp.has(e.pointerId)) return;
      const d = pos(e).sub(pp.get(e.pointerId));
      pp.set(e.pointerId, pos(e));
      if (pp.size === 2) {
        const n = gap();
        api.pan.z = clamp((api.pan.z * n) / Math.max(1, dist), 0.55, 3.35);
        dist = n;
      } else {
        api.pan.az -= d.x * 0.008;
        api.pan.el = clamp(api.pan.el + d.y * 0.006, lo, hi);
      }
    };
    el.onpointerup = (e) => {
      if (origin && origin.distanceTo(pos(e)) < 6 && onTap) onTap(e);
      pp.delete(e.pointerId);
    };
    el.onpointercancel = (e) => pp.delete(e.pointerId);
    el.onwheel = (e) => {
      e.preventDefault();
      api.pan.z = clamp(api.pan.z * Math.exp(-clamp(e.deltaY, -160, 160) * 0.00181), 0.55, 3.35);
    };
  };
  return api;
}

// Original island renderer and camera rig. Every mode samples the same curve.
export function world(canvas, m, run) {
  if (!window.WebGL2RenderingContext || !canvas.getContext("webgl2", { antialias: true, alpha: true }))
    return flat(canvas, m, run);
  const mats = new Map();
  const cube = new T.BoxGeometry(),
    sphere = new T.SphereGeometry(1, 16, 10);
  // Repeated sleepers, supports, tree trunks and clouds share unit geometry.
  const cylinders = new Map();
  function cylinder(sides, top) {
    const key = sides + "/" + top;
    if (!cylinders.has(key)) cylinders.set(key, new T.CylinderGeometry(top, 1, 1, sides));
    return cylinders.get(key);
  }
  // A fixed sun and sky light untextured surfaces. Interpolate vertex lighting
  // instead of evaluating a physically based material for each covered pixel.
  const daylight = { value: 1.64 },
    sunlight = { value: 2.21 };
  function lit(color, emissive = 0, level = 0) {
    const material = new T.ShaderMaterial({
      fog: true,
      uniforms: {
        ...T.UniformsUtils.clone(T.UniformsLib.fog),
        daylight,
        sunlight,
        tint: { value: C(color) },
        glow: { value: C(emissive) },
        strength: { value: level },
        skyLight: { value: s.hemi.color },
        groundLight: { value: s.hemi.groundColor },
        sunColor: { value: s.sun.color },
        sunDir: { value: s.sun.position.clone().normalize() },
      },
      vertexShader: `
        uniform vec3 skyLight,groundLight,sunColor,sunDir,tint,glow;
        uniform float daylight,sunlight,strength;
        varying vec3 litColor;
        #include <fog_pars_vertex>
        void main(){
          vec4 pos=vec4(position,1.);
          vec3 n=normal;
          #ifdef USE_INSTANCING
            mat3 axes=mat3(instanceMatrix);
            vec3 scale2=vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]));
            n=axes*(n/max(scale2,vec3(1e-9)));
            pos=instanceMatrix*pos;
          #endif
          n=normalize(mat3(modelMatrix)*n);
          vec3 irradiance=daylight*mix(groundLight,skyLight,n.y*.5+.5)
             + sunlight*max(0.,dot(sunDir,n))*sunColor;
          litColor=tint*irradiance*.318309886+glow*strength;
          vec4 mvPosition=modelViewMatrix*pos;
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `
        varying vec3 litColor;
        #include <fog_pars_fragment>
        void main(){
          gl_FragColor=vec4(litColor,1.);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`,
    });
    return material;
  }
  const paint = (c) => {
    if (c?.isMaterial) return c;
    if (!mats.has(c)) mats.set(c, lit(c));
    return mats.get(c);
  };
  function mesh(g, geo, c, x = 0, y = 0, z = 0) {
    const a = new T.Mesh(geo, paint(c));
    a.position.set(x, y, z);
    g.add(a);
    return a;
  }
  function box(g, c, x, y, z, w, h, d) {
    const m = mesh(g, cube, c, x, y, z);
    m.scale.set(w, h, d);
    return m;
  }
  function ball(g, c, x, y, z, r, h = r, d = r) {
    const m = mesh(g, sphere, c, x, y, z);
    m.scale.set(r, h, d);
    return m;
  }
  function stem(g, c, x, y, z, r, h, top = r, n = 16) {
    if (n === 8 && top !== 0 && top !== r)
      return mesh(g, new T.CylinderGeometry(top, r, h, n), c, x, y + h / 2, z);
    const m = mesh(g, cylinder(n, top / r), c, x, y + h / 2, z);
    m.scale.set(r, h, r);
    return m;
  }
  function beam(g, c, a, b, r, n = 8) {
    const d = b.clone().sub(a),
      m = mesh(g, cylinder(n, 1), c);
    m.scale.set(r, d.length(), r);
    m.position.copy(a).lerp(b, 0.5);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    return m;
  }
  function merge(g) {
    g.updateWorldMatrix(true, true);
    const inverse = g.matrixWorld.clone().invert();
    const materials = new Map();
    g.traverse((obj) => {
      if (!obj.isMesh) return;
      if (!materials.has(obj.material)) materials.set(obj.material, new Map());
      const geometries = materials.get(obj.material);
      if (!geometries.has(obj.geometry)) geometries.set(obj.geometry, []);
      geometries.get(obj.geometry).push(new T.Matrix4().multiplyMatrices(inverse, obj.matrixWorld));
    });
    g.clear();
    for (const [material, geometries] of materials) {
      const unique = [];
      for (const [geometry, matrices] of geometries) {
        if (matrices.length === 1) {
          unique.push(geometry.clone().applyMatrix4(matrices[0]));
          continue;
        }
        const batch = new T.InstancedMesh(geometry, material, matrices.length);
        matrices.forEach((matrix, i) => batch.setMatrixAt(i, matrix));
        g.add(batch);
      }
      if (unique.length === 1) mesh(g, unique[0], material);
      if (unique.length > 1) {
        mesh(g, mergeGeometries(unique), material);
        unique.forEach((geo) => geo.dispose());
      }
    }
  }

  const s = space(canvas),
    { scene, cam, el } = s;
  const random = rng(4202),
    rnd = (a, b) => mix(a, b, random()),
    pick = (colors) => colors[Math.floor(rnd(0, colors.length))];
  const theme = palette(m.theme),
    classic = m.theme === "island",
    desert = m.theme === "desert",
    snow = m.theme === "snow";
  let night = m.theme === "night";

  s.pan.az = s.yaw = 0.206;
  s.pitch = s.pan.el = 0.31;
  s.orbit(null, 0.04, 1.32);
  const sky = new T.Mesh(
    new T.SphereGeometry(443, 24, 18),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: {
        n: { value: 0 },
        upper: { value: new T.Color(theme.sky) },
        lower: { value: new T.Color(theme.haze) },
      },
      vertexShader:
        "varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec3 v;uniform float n;uniform vec3 upper;uniform vec3 lower;void main(){float x=clamp(normalize(v).y*1.66+.11,0.,1.);gl_FragColor=vec4(mix(mix(lower,upper,x),mix(vec3(.33,.26,.48),vec3(.02,.04,.14),x),n),1.);}",
    }),
  );
  if (classic) {
    sky.material.uniforms.upper.value.setRGB(0.27, 0.72, 0.93);
    sky.material.uniforms.lower.value.setRGB(1, 0.94, 0.77);
  }
  sky.renderOrder = 10;
  scene.add(sky);
  scene.fog = new T.FogExp2(0xf5e8c9, 0.00821);
  const park = group(scene);
  box(park, classic ? 0x289ea6 : theme.water, 0, -2.33, 0, 530, 4, 530);
  for (let i = 0; i < 98; i++) {
    const a = rnd(0, TAU),
      d = rnd(93, 152);
    stem(
      park,
      classic ? pick([0x59837b, 0x3d7169, 0x668e80]) : pick([theme.mid, theme.near, theme.far]),
      d * sin(a),
      -3,
      d * cos(a),
      rnd(12, 34),
      rnd(11, 39),
      rnd(0, 6),
      8,
    );
  }
  for (let i = 0; i < 490; i++) {
    const x = rnd(-130, 130),
      z = rnd(-110, 110);
    box(park, 0xb4f6dc, x, -0.278, z, rnd(0.23, 3.2), 0.028, 0.101);
  }
  for (let i = -3; i <= 3; i++)
    for (let j = -1; j <= 1; j++) {
      const x = i * 10,
        z = j * 9;
      stem(park, 0xb18a66, x, -1.41, z, 8.8, 1.408, 8.5, 9);
      stem(
        park,
        classic ? pick([0x86b542, 0x9fc448, 0x8fbc48]) : snow ? theme.snow : desert ? theme.far : theme.shore,
        x,
        -0.148,
        z,
        8.55,
        0.448,
        8.3,
        9,
      );
    }
  for (let i = 0; i < 200; i++) {
    const x = rnd(-34, 34),
      z = rnd(-14, 14),
      h = rnd(1.11, 3.11);
    stem(park, 0x965835, x, 0, z, 0.145, h * 0.63, 0.114, 6);
    stem(
      park,
      classic ? pick([0x307e50, 0x408e4b, 0x23665d]) : pick([theme.green, theme.near, theme.ink]),
      x,
      h * 0.245,
      z,
      h * 0.317,
      h * 0.827,
      0,
      7,
    );
  }
  for (let i = 0; i < 22; i++) {
    const q = group(park, rnd(-84, 84), rnd(27, 53), rnd(-95, -24));
    for (let j = -2; j <= 2; j++) ball(q, 0xfffdf4, j * 2.53, 0, 0, 3.76, rnd(1.42, 3.38), 2.87);
  }
  if (!classic) {
    for (const [x, y, z] of [
      [39, 26, 15],
      [-22, 31, -29],
    ]) {
      const g = group(park, x, y, z);
      ball(g, 0xea492d, 0, 0, 0, 3.5, 4.6, 3.5);
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4;
        const panel = ball(g, i % 2 ? 0xfff5cf : 0xfd5c30, 1.21 * cos(a), 0, 1.21 * sin(a), 2.5, 4.45, 1.7);
        panel.rotation.y = -a;
      }
      box(g, 0x8b5233, 0, -6.2, 0, 1.65, 1.2, 1.65);
      for (const i of [-1, 1])
        for (const j of [-1, 1]) beam(g, 0x63352a, V(i, -3.8, j), V(0.74 * i, -5.83, 0.74 * j), 0.045);
    }
  }
  merge(park);
  const rail = lit(0xffbc43, 0xe88515, 0.22),
    red = lit(0xe43e14, 0xdc3910, 0.135);
  const cars = Array.from({ length: 3 }, (_, k) => {
    const g = group(scene);
    box(g, k ? 0xffc431 : 0xe93819, 0, 0.373, 0, 1.114, 0.512, 1.329);
    box(g, 0x263747, 0, 0.705, 0.38, 0.931, 0.744, 0.221);
    for (const i of [-1, 1]) {
      box(g, 0xf5441a, 0.558 * i, 0.61, 0, 0.118, 0.253, 1.314);
      for (const z of [-0.433, 0.436]) ball(g, 0x192c38, i * 0.474, 0.082, z, 0.122, 0.16, 0.16);
    }
    beam(g, 0xf3d579, V(-0.524, 0.825, -0.451), V(0.524, 0.825, -0.451), 0.056);
    merge(g);
    return g;
  });

  const refill = buildRails(scene, rail, red, paint(0x416778), paint(0xeee2ca));
  refill(run.path);
  function updateTrack(next) {
    if (run === next) return;
    refill(next.path);
    run = next;
  }
  const front = { point: V(), dir: V(), up: V() },
    other = { point: V(), dir: V(), up: V() },
    look = V();
  function sample(d, out) {
    const f = clamp(d / run.length) * (run.path.length - 1);
    const i = Math.floor(f),
      a = run.path[i],
      b = run.path[i + 1] || a;
    out.point.lerpVectors(a.point, b.point, f - i);
    out.dir.lerpVectors(a.dir, b.dir, f - i).normalize();
    out.up.lerpVectors(a.up, b.up, f - i).normalize();
    return out;
  }
  function setNight(value) {
    night = value;
    sky.material.uniforms.n.value = +night;
    daylight.value = night ? 0.45 : 1.64;
    sunlight.value = night ? 0.413 : 2.21;
    scene.fog.color.set(night ? 0x393451 : classic ? 0xf5e8c9 : theme.haze);
    rail.uniforms.strength.value = night ? 2.14 : 0.22;
    red.uniforms.strength.value = night ? 0.911 : 0.135;
  }
  setNight(night);
  function draw(frame, view, dt = 0.045) {
    const mode = [1, 2, 0][view],
      position = frame.s;
    cam.up.set(0, 1, 0);
    const active = sample(position, front);
    scene.fog.density = mode ? 0.00651 : Math.min(0.00635, (0.0044 * s.w) / s.h);
    cars.forEach((car, i) => {
      car.visible = (i === 0 || position > i * 1.43) && !(i === 0 && mode === 1);
      if (!car.visible) return;
      const q = i === 0 ? active : sample(position - i * 1.43, other);
      car.position.copy(q.point).addScaledVector(q.up, 0.119);
      car.up.copy(q.up);
      car.lookAt(look.copy(car.position).add(q.dir));
      car.rotateY(PI);
    });
    if (mode) {
      cam.position
        .copy(active.point)
        .addScaledVector(active.up, mode === 1 ? 1.156 : 3.344)
        .addScaledVector(active.dir, mode === 1 ? 0.174 : -7.61);
      cam.up.copy(active.up);
      cam.lookAt(
        look
          .copy(active.point)
          .addScaledVector(active.dir, 2.8)
          .addScaledVector(active.up, mode === 1 ? 0.842 : 1.14),
      );
    } else s.look(dt, 1, 1, V(0, 9, 0), Math.max(53.6, (78 * s.h) / s.w));

    s.render();
  }
  function close() {
    const garbage = new Set();
    scene.traverse((obj) => {
      if (obj.isMesh) {
        if (obj.isInstancedMesh) obj.dispose();
        garbage.add(obj.geometry);
        garbage.add(obj.material);
      }
    });
    garbage.forEach((item) => item.dispose());
    scene.clear();
    mats.clear();
    s.gl.dispose();
    s.gl.forceContextLoss();
  }
  function reset() {
    s.pan.az = s.yaw = 0.206;
    s.pitch = s.pan.el = 0.31;
    s.pan.z = s.zoom = 1;
  }
  // A sustained slow interval may lower the moving scene's pixel budget. Restore
  // the original backing size for the still preview. Never change simulation time.
  function lowerResolution() {
    const ratio = Math.min(s.ratio, Math.sqrt(900000 / (s.w * s.h)), 1);
    if (ratio >= s.ratio * 0.95) return;
    s.ratio = ratio;
    s.gl.setDrawingBufferSize(s.w, s.h, ratio);
  }
  return {
    draw,
    close,
    lowerResolution,
    resize: s.resize,
    three: true,
    photoSize: s.photoSize,
    setNight,
    reset,
    updateTrack,
  };
}
function flat(canvas, m, run) {
  let move = null;
  return {
    three: false,
    updateTrack(next, nextMap) {
      run = next;
      m = nextMap;
      move = null;
    },
    draw(f) {
      const progress = f.s / run.length;
      if (!move) move = poster(canvas, m, "live", progress);
      else move(progress);
    },
    resize() {
      move = null;
    },
    setNight() {},
    reset() {},
    close() {
      move = null;
    },
  };
}
