import * as T from "three";
import { valley } from "./valley.js";
import { cabin, structures } from "./structures.js";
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
    cam = new T.PerspectiveCamera(56, 1, 0.058, 2100);
  const gl = new T.WebGLRenderer({ canvas: el, antialias: true, alpha: true });
  const hemi = new T.HemisphereLight(0xfffaee, 0xb1bcdd, 1.64),
    sun = new T.DirectionalLight(0xfff0d3, 2.21);
  sun.position.set(8, 14, 4.35);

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
export function world(canvas, m, run, onReady = () => {}) {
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
    sunlight = { value: 2.21 },
    tunnel = { value: 0 };
  const grain = new Uint8Array(256 * 256),
    rand = rng(4128);
  for (let i = 0; i < grain.length; i++) grain[i] = rand() * 209 + 22;
  const steelTex = new T.DataTexture(grain, 256, 256, T.RedFormat);
  steelTex.wrapS = steelTex.wrapT = T.RepeatWrapping;
  steelTex.magFilter = T.LinearFilter;
  steelTex.generateMipmaps = true;
  steelTex.minFilter = T.LinearMipmapLinearFilter;
  steelTex.needsUpdate = true;
  function lit(color, emissive = 0, level = 0) {
    const material = new T.ShaderMaterial({
      fog: true,
      uniforms: {
        ...T.UniformsUtils.clone(T.UniformsLib.fog),
        daylight,
        sunlight,
        tunnel,
        patina: { value: steelTex },
        metal: {
          value:
            color === 0xb9bdbe || color === 0x949fa5 || color === 0x828a8b ? 1 : color === 0x191c1d ? 0.07 : 0.34,
        },
        lamp: { value: color === 0xffe9ba || color === 0xffefcb ? 1 : 0 },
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
        varying vec3 litColor;varying vec3 worldPoint,worldNormal,localPos;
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
          worldPoint=(modelMatrix*pos).xyz;worldNormal=n;localPos=position;
          vec3 irradiance=daylight*mix(groundLight,skyLight,n.y*.5+.5)
             + sunlight*max(0.,dot(sunDir,n))*sunColor;
          litColor=tint*irradiance*.318309886+glow*strength;
          vec4 mvPosition=modelViewMatrix*pos;
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `
        varying vec3 litColor;varying vec3 worldPoint,worldNormal,localPos;
        uniform float metal,lamp,tunnel,daylight;
        uniform sampler2D patina;
        uniform vec3 sunDir;
        #include <fog_pars_fragment>
        void main(){
          vec3 n=normalize(worldNormal);
          vec3 v=normalize(cameraPosition-worldPoint);
          vec3 refl=reflect(-v,n);
          float fresnel=pow(1.-max(0.,dot(v,n)),4.);
          vec2 uv=localPos.xz+localPos.y*vec2(.37,1.22);
          vec3 textureData=texture2D(patina,uv*vec2(.7,2.3)).rgb;
          float dust=textureData.x-.5;
          float spec=pow(max(0.,dot(refl,sunDir)),42.+60.*metal);
          float skyShade=.075+smoothstep(-.1,.48,refl.y)*.78;
          float reflectivity=metal*metal;
          vec3 enamel=litColor*(.97+dust*.33)+vec3(.62,.73,.87)*skyShade*(.04+fresnel*.27);
          vec3 color=mix(enamel,litColor*.32+vec3(.68,.74,.8)*skyShade*(.78+dust*.35),reflectivity);
          color+=vec3(1.,.95,.8)*spec*(.2+metal)*1.35;
          float underRoof=(1.-smoothstep(1.5,3.,abs(worldPoint.z+117.)))*smoothstep(-115.,-110.,worldPoint.x)*(1.-smoothstep(-90.,-87.,worldPoint.x));
          float shelter=max(underRoof*step(worldPoint.y,7.8),tunnel);
          float bay=1.-abs(fract((worldPoint.x+111.)/2.25)*2.-1.);
          color*=mix(1.,.115+.23*bay,shelter);
          color+=lamp*vec3(2.2,1.78,1.3);
          gl_FragColor=vec4(color,1.);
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
  const theme = palette(m.theme);
  let night = m.theme === "night";
  s.pan.az = s.yaw = run.alpine ? -0.49 : 0.206;
  s.pitch = s.pan.el = run.alpine ? 0.318 : 0.31;
  s.orbit(null, 0.04, 1.32);
  scene.fog = new T.FogExp2(0xc5d2db, 0.0025);
  scene.add(cam);
  const environments = new Map();
  function environment(ride) {
    const key = ride.alpine ? "summit" : "custom";
    if (!environments.has(key)) {
      const root = group(scene);
      environments.set(key, { root, terrain: valley(root, ride, theme, onReady) });
    } else environments.get(key).terrain.update(ride);
    for (const [id, env] of environments) env.root.visible = id === key;
    return environments.get(key).terrain;
  }
  let valleyScene = environment(run);
  const rail = lit(0xb9bdbe, 0xffb257, 0.016),
    red = lit(0xa1371c, 0xeb3c0d, 0.035);
  let removeStructures = structures(scene, run, paint);
  const nose = cabin(cam, paint);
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

  const refill = buildRails(scene, rail, red, paint(0x49555b), paint(0x9e9e97));
  refill(run.path);
  function updateTrack(next) {
    if (run === next) return;
    refill(next.path);
    removeStructures();
    removeStructures = structures(scene, next, paint);
    valleyScene = environment(next);
    valleyScene.setNight(night);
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
    if (d < 0 && run.alpine) out.point.addScaledVector(out.dir, d);
    return out;
  }
  const ahead = { point: V(), dir: V(), up: V() },
    viewTarget = V(0, 23, 0),
    smallTarget = V(0, 9, 0);
  function setNight(value) {
    night = value;
    valleyScene.setNight(night);
    daylight.value = night ? 0.45 : 1.64;
    sunlight.value = night ? 0.413 : 2.21;
    scene.fog.color.set(night ? 0x233147 : 0xc5d2db);
    rail.uniforms.strength.value = night ? 1.2 : 0.016;
    red.uniforms.strength.value = night ? 0.58 : 0.035;
  }
  setNight(night);
  function draw(frame, view, dt = 0.045) {
    const mode = [1, 2, 0][view],
      position = frame.s;
    cam.up.set(0, 1, 0);
    const active = sample(position, front);
    scene.fog.density = run.alpine ? 0.00156 : 0.004;
    nose.visible = mode === 1;
    tunnel.value =
      run.alpine && mode === 1
        ? clamp((position - run.bottom + 2) / 4) * clamp((run.bottom + 28 - position) / 4)
        : 0;
    cars.forEach((car, i) => {
      car.visible = (run.alpine || i === 0 || position > i * 1.43) && !(i === 0 && mode === 1);
      if (!car.visible) return;
      const q = i === 0 ? active : sample(position - i * 1.43, other);
      car.position.copy(q.point).addScaledVector(q.up, 0.119);
      car.up.copy(q.up);
      car.lookAt(look.copy(car.position).add(q.dir));
      car.rotateY(PI);
    });
    const speed = Math.abs(frame.v);
    const dive = run.alpine
      ? clamp((position - run.crest + 1) / 9) * (1 - clamp((position - run.hold - 1) / 14))
      : 0;
    const fast = clamp(speed / 37);
    nose.rotation.x = -dive * 0.045 + 0.009 * Math.sin(position * 0.6) * fast;
    nose.position.x = 0.006 * fast * Math.sin(position * 0.85);
    cam.fov = mode === 1 ? 70 + fast * 10 + Math.max(0, 1 - cam.aspect) * 18 : mode === 2 ? 64 : 56;
    cam.updateProjectionMatrix();
    nose.position.y = mode === 1 ? -(Math.tan((cam.fov * Math.PI) / 360) - 0.7) * 0.85 : 0;
    if (mode === 1) {
      // Align the head with a finite wheelbase; lead the pitch slightly over a crest.
      const back = sample(position - (run.alpine ? 1.1 : 0.64), other);
      const fore = sample(position + (run.alpine ? 2.55 : 1.02), ahead);
      look.subVectors(fore.point, back.point);
      if (look.lengthSq() < 0.01) look.copy(active.dir);
      look.normalize();
      const flutter = (Math.sin(position * 5.11) + 0.6 * Math.sin(position * 9.51)) * fast;
      const lean = 0.105 + 0.36 * dive;
      cam.position
        .copy(active.point)
        .addScaledVector(active.up, 1.32 + 0.006 * flutter)
        .addScaledVector(active.dir, 0.25 + 0.15 * dive);
      cam.up
        .copy(active.up)
        .multiplyScalar(0.52)
        .addScaledVector(back.up, 0.29)
        .addScaledVector(fore.up, 0.19)
        .normalize();
      cam.lookAt(look.addScaledVector(cam.up, -lean + 0.0022 * flutter).add(cam.position));
      cam.rotateZ(0.0017 * flutter);
    } else if (mode === 2) {
      const chase = sample(position - 6.7, other);
      cam.position
        .copy(chase.point)
        .addScaledVector(chase.up, run.alpine ? 2.38 : 3.25)
        .addScaledVector(chase.dir, run.alpine ? 0 : Math.min(0, position - 6.7));
      cam.up.copy(chase.up);
      cam.lookAt(look.copy(active.point).addScaledVector(active.up, 0.84).addScaledVector(active.dir, 1.4));
    } else {
      const approach = position === 0 && !document.body.classList.contains("inride");
      const distance = run.alpine
        ? approach
          ? Math.max(75, Math.min(110, (68 * s.h) / s.w))
          : Math.max(340, (390 * s.h) / s.w)
        : Math.max(53.6, (78 * s.h) / s.w);
      if (run.alpine && approach) viewTarget.set(-162, 58, -117);
      else viewTarget.set(0, 23, 0);
      s.look(dt, 1, 1, run.alpine ? viewTarget : smallTarget, distance);
    }
    s.render();
  }
  function close() {
    steelTex.dispose();
    for (const env of environments.values()) env.terrain.close();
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
    s.pan.az = s.yaw = run.alpine ? -0.49 : 0.206;
    s.pitch = s.pan.el = run.alpine ? 0.318 : 0.31;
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
