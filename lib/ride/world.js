import * as T from "three";
import { shadows, optics, shadowGLSL } from "./optics.js";
import { valley, texture } from "./valley.js";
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
  sun.position.set(7.2, 8.7, 6.5);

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
  // Interpolate diffuse irradiance at vertices. Textures, metal reflections
  // and local light sources are evaluated at the fragment position.
  const daylight = { value: 1.64 },
    sunlight = { value: 2.21 };
  const grain = new Uint8Array(256 * 256),
    rand = rng(4128);
  for (let i = 0; i < grain.length; i++) grain[i] = rand() * 209 + 22;
  const steelTex = new T.DataTexture(grain, 256, 256, T.RedFormat);
  steelTex.wrapS = steelTex.wrapT = T.RepeatWrapping;
  steelTex.magFilter = T.LinearFilter;
  steelTex.generateMipmaps = true;
  steelTex.minFilter = T.LinearMipmapLinearFilter;
  steelTex.needsUpdate = true;
  let closed = false;
  const maps = {};
  for (const k of ["wear", "enamel", "cast", "stains", "roof", "tread", "workshop", "alps"])
    maps[k] = texture(k, k !== "alps", () => {
      if (!closed) onReady();
    });
  function lit(color, emissive = 0, level = 0) {
    const finish =
      color === 0x96928a || color === 0x595956
        ? "stains"
        : color === 0x7b807b || color === 0x9e9e97
          ? "cast"
          : color === 0x444c4e || color === 0x4d504c
            ? "roof"
            : color === 0x55616b
              ? "tread"
              : color === 0x912c17 || color === 0xf4ab32 || color === 0x475159 || color === 0x7d2010
                ? "enamel"
                : "wear";
    const textureScale = { stains: 2.7, cast: 3.5, roof: 1.8, tread: 0.7, enamel: 1.8, wear: 1.5 }[finish];

    const material = new T.ShaderMaterial({
      fog: true,
      uniforms: {
        ...T.UniformsUtils.clone(T.UniformsLib.fog),
        ...shadow.uniforms,
        roomPhoto: { value: maps.workshop },
        envPhoto: { value: maps.alps },
        surface: { value: maps[finish] },
        fixture: {
          value:
            color === 0x73200d ||
            color === 0x7d2010 ||
            color === 0x211f23 ||
            color === 0x191c1d ||
            color === 0x4b5054 ||
            color === 0x9f3218 ||
            color === 0xa02c19 ||
            color === 0x222629
              ? 1
              : 0,
        },
        surfaceScale: { value: textureScale },
        runningSurface: { value: color === 0x757979 ? 1 : 0 },
        roughSurface: {
          value:
            finish === "stains" || finish === "cast" || finish === "roof" ? 1 : finish === "enamel" ? 0.7 : 0.36,
        },
        girder: { value: color === 0x475159 || color === 0x49555b ? 1 : 0 },
        daylight,
        sunlight,
        patina: { value: steelTex },
        metal: {
          value:
            color === 0x757979
              ? 0.81
              : color === 0xb9bdbe || color === 0x949fa5 || color === 0x828a8b
                ? 1
                : color === 0x191c1d
                  ? 0.07
                  : 0.34,
        },
        lamp: { value: color === 0xffe9ba || color === 0xffefcb ? 1 : color === 0xfd351d ? 0.4 : 0 },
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
        varying vec2 railUV;varying vec3 litColor;varying vec3 worldPoint,worldNormal,localPos,vLight;
        #include <fog_pars_vertex>
        void main(){
          railUV=uv;vec4 pos=vec4(position,1.);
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
          vLight=tint*sunlight*max(0.,dot(sunDir,n))*sunColor*.318309886;
          litColor=tint*irradiance*.318309886+glow*strength;
          vec4 mvPosition=modelViewMatrix*pos;
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader:
        shadowGLSL +
        `
        varying vec3 litColor,worldPoint,worldNormal,localPos,vLight;
        varying vec2 railUV; uniform float runningSurface;uniform float metal,lamp,daylight,roughSurface,surfaceScale,girder,fixture;
        uniform sampler2D patina,surface,envPhoto,roomPhoto;
        uniform vec3 sunDir;
        #include <fog_pars_fragment>
        void main(){
          vec3 n=normalize(worldNormal);
          vec3 eye=cameraPosition-worldPoint;
          vec3 v=normalize(eye);
          float onboard=fixture;
          vec3 p=mix(worldPoint,localPos,onboard);
          vec3 weights=pow(abs(n),vec3(5.));weights/=max(.001,dot(weights,vec3(1.)));
          vec3 uv=p/surfaceScale;
          vec3 texel=texture2D(surface,uv.xy).rgb*weights.z
                    +texture2D(surface,uv.yz).rgb*weights.x
                    +texture2D(surface,uv.xz).rgb*weights.y;
          float dust=texture2D(patina,(p.xz+p.y*vec2(.71,.21))*1.87).r-.5;
          float rough=dot(texel,vec3(.333));
          float scuff=texture2D(surface,uv.xy*.25+uv.zy*.55).g;
          float mottling=clamp((rough-.36)*3.5+(scuff-.36),-.67,1.);
          float oxidation=smoothstep(.39,.65,1.-rough-.42*scuff+dust*.29);
          // Fine relief changes specular direction as well as albedo.
          float sun=sunlightAt(worldPoint,n);
          vec3 tangent=normalize(cross(n,abs(n.y)<.92?vec3(0.,1.,0.):vec3(1.,0.,0.)));
          vec3 relief=vec3(rough-.36,scuff-.43,dust);
          vec2 roughness=texture2D(surface,uv.xz+uv.y*vec2(.76,.45)).rg-.34;
          n=normalize(n+(tangent*(roughness.x+relief.x*.52)+cross(n,tangent)*(roughness.y+relief.z*.29))*(.061+.155*roughSurface));
          vec3 refl=reflect(-v,n);
          vec2 envUV=vec2(.482+atan(refl.z,refl.x)*.15915494,.5+asin(clamp(refl.y,-1.,1.))*.31830988);
          vec3 env=textureLod(envPhoto,envUV,3.+2.*(1.-metal)+mottling).rgb;
          env=mix(env,vec3(dot(env,vec3(.30,.57,.13))),.74);
          env*=mix(.27,1.,sun);
          // Lower hemisphere is dark understructure, above is sky.
          env=mix(env,env*vec3(.45,.46,.48),1.-smoothstep(-.15,.19,refl.y));
          env*=.89+.39*scuff+.28*dust;
          env+=vec3(.19,.23,.27)*smoothstep(.19,.82,refl.y)*sun;
          float fresnel=pow(1.-max(0.,dot(v,n)),4.);
          float spec=pow(max(0.,dot(refl,sunDir)),max(8.,58.+100.*metal+32.*mottling));
          float scratch=texture2D(patina,vec2(length(p)*.042,p.y*7.82+p.z*.03)).r;
          float reflectivity=metal*metal*(1.-.38*oxidation)*(.72+.5*scratch);
          vec3 diffuse=litColor-(1.-sun)*vLight;
          diffuse*=mix(vec3(.38,.48,.64),vec3(1.),sun);
          diffuse*=max(vec3(.08),1.+mottling*roughSurface+dust*.34+(texel-rough)*.45);
          diffuse*=mix(vec3(1.),vec3(.59,.41,.32),oxidation*roughSurface);
          vec3 coat=diffuse+(env*env)*(.012+fresnel*.38);
          vec3 color=mix(coat,diffuse*.22+env*env*(.88+dust*.18),reflectivity);
          color+=vec3(1.,.965,.82)*spec*(.18+metal)*2.4*sun;
          if(worldPoint.y<.69){
            float waterline=worldPoint.y+rough*.21+dust*.045;
            float wet=smoothstep(-1.04,-.65,waterline+scuff*.19);
            color*=mix(vec3(.07,.19,.17),vec3(.74,.72,.61),wet);
            color*=.57+.39*scuff+.24*rough;
          }
          color*=mix(1.,.52+.48*smoothstep(-.1,.91,worldPoint.y),girder);

          // Local, warm light pools and blue daylight bouncing through the apertures.
          float hall=smoothstep(-114.,-110.,worldPoint.x)*(1.-smoothstep(-87.,-83.,worldPoint.x))*
             (1.-smoothstep(2.45,3.15,abs(worldPoint.z+117.03)))*step(worldPoint.y,8.48);
          vec2 st=worldPoint.xz-vec2(193.36,98.79);
          vec2 station=vec2(dot(st,vec2(.97815,-.2079)),dot(st,vec2(.2079,.97815)));
          float bay=smoothstep(-24.,-18.,station.x)*(1.-smoothstep(14.,18.,station.x))*
           (1.-smoothstep(4.3,5.,abs(station.y)))*step(worldPoint.y,14.);
          float shelter=max(hall,bay);
          vec3 interior=textureLod(roomPhoto,envUV,1.65+rough*1.2).rgb;
          color=mix(color,interior*interior*.68+diffuse*.27,shelter*metal*metal);
          color+=vec3(.014,.017,.021)*shelter*pow(fresnel,2.)*interior;
          // UVs for tiny pits and runs of rust are independent of panel dimensions.
          float runoff=texture2D(surface,p.xz*.54+vec2(.083,.051)*p.y).r;
          float stain=smoothstep(.27,.49,runoff-.39*mottling+.23*dust);
          color*=clamp(.44+runoff*1.09+.43*dust,.32,1.45);
          color=mix(color,color*vec3(.67,.43,.29),stain*.43*(1.-metal));
          color*=.82+.35*scratch;
          if(bay>.1){
            // Indirect light varies with the apertures, wall and dispatch room.
            float window=smoothstep(-3.,-.5,station.y)*(1.-smoothstep(1.4,4.,station.x));
            float bounce=.62+window*.54+smoothstep(.4,3.1,-station.y)*.65;
            color*=bounce*(.86+.29*sin(station.x*1.594)+.09*cos(station.x*2.138));
          }
          float along=mix(worldPoint.x+111.245,station.x+22.,bay);
          float lateral=mix(abs(worldPoint.z+117.),abs(station.y),bay);
          float height=mix(worldPoint.y-4.4,worldPoint.y-9.72,bay);
          float pitch=mix(2.25,3.,bay);
          float joint=abs(fract(along/pitch+.5)-.5)*pitch;
          vec3 lampVec=vec3(max(0.,joint-.38),lateral-mix(1.95,2.55,bay),height-mix(2.6,3.67,bay));
          float lightPool=(.82+.33*sin(floor(along/pitch+.5)*7.09+floor(lateral)*1.24))/(.38+dot(lampVec,lampVec));
          float ao=1.-.56*exp(-abs(lateral-2.11)*5.-abs(height+.43)*4.)-.35*exp(-joint*7.-abs(lateral-2.11)*6.);
          float seam=1.-smoothstep(.004,.027,joint);
          float pillar=exp(-(lateral-4.1)*(lateral-4.1)*4.84-joint*joint*6.);
          float sill=exp(-abs(lateral-3.2)*8.)*bay;
          float dirt=clamp(.52*seam+.71*pillar+.61*sill+.87*exp(-abs(lateral-1.48)*7.-joint*5.)*bay,.0,.85);
          color*=mix(1.,(.245+.21*smoothstep(0.,2.,lateral))*ao*(1.-dirt),shelter);
          color+=vec3(.026,.027,.029)*shelter*max(.0,n.y)*clamp((lateral-.65)*.8,0.,1.)*(.6+rough);
          if(roughSurface>.8)color*=clamp(.71+1.45*(rough-.33)+.4*scuff,.25,1.55);
          color+=(diffuse+vec3(.021))*vec3(1.22,1.04,.74)*shelter*lightPool*.75;
          color+=vec3(.28,.34,.41)*shelter*reflectivity*(.12+.88*smoothstep(.83,.99,abs(refl.y)))*(.65+.38*cos(6.28*joint/pitch));
          float post=exp(-abs(lateral-1.48)*4.-abs(height-.11)*12.);
          float gate=smoothstep(.15,.61,abs(lateral-1.48));
          float projection=abs(fract((along+.22*(lateral-1.48))/.37+.5)-.5);
          float bars=(1.-smoothstep(.022,.085,projection))*(1.-gate);
          float footShadow=bay*(1.-smoothstep(.115,.162,height));
          color*=1.-footShadow*min(.81,post*.5+bars*.32+.56*exp(-abs(joint)*5.-abs(lateral-1.51)*3.));
          if(runningSurface>.5){
            float across=railUV.y;
            float s=railUV.x;
            float scrape=texture2D(surface,vec2(s*.15,across*1.73)).r;
            float longMark=texture2D(surface,vec2(s*.029,across*4.12)).g;
            float track=smoothstep(.765,.88,across+scrape*.07);
            float join=abs(fract((s+1.6)/9.6+.5)-.5)*9.6;
            float heat=1.-smoothstep(.008,.18,join);
            float ridge=sin(166.*across+scrape*.83)*.035;
            float sheen=.075+.29*scrape+.11*longMark+ridge;
            color=mix(color*.78+vec3(.03,.014,.006)*oxidation,
              color*1.18+vec3(.92,.98,1.)*sheen*(.41+.59*sun)*(1.-shelter*.74),
              track*(.61+.32*scuff));
            color*=1.-heat*(.51-.27*track);
            color+=vec3(.15,.093,.054)*smoothstep(.48,.7,across)*(1.-track)*oxidation;
          }
          float lensPattern=.61+.22*sin(123.*worldPoint.y)*sin(133.*worldPoint.z)+.18*scuff;
          color+=lamp*(lamp<.5?vec3(1.42,.028,.007)*lensPattern:vec3(1.3,1.13,.91)*(.9+.21*scuff))*(.56+.44*abs(n.y));
          if(bay>.01){
            float signal=length(vec3(min(abs(station.x-5.79),abs(station.x+11.21)),station.y+1.8,height-2.97));
            color+=vec3(.17,.014,.003)*exp(-signal*5.1);
            color+=vec3(.23,.136,.062)*exp(-abs(height-3.65)*7.-abs(lateral-2.55)*5.)*(1.-smoothstep(.91,1.29,joint));
          }
          // The framebuffer stores display-referred colour for the optical pass.
          gl_FragColor=vec4(mix(color*12.92,1.055*pow(max(color,vec3(0.)),vec3(.4166667))-.055,step(vec3(.0031308),color)),1.);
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
  const shadow = shadows(s.gl, scene, s.sun),
    lens = optics(s.gl, scene, cam);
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
      environments.set(key, { root, terrain: valley(root, ride, theme, onReady, shadow.uniforms) });
    } else environments.get(key).terrain.update(ride);
    for (const [id, env] of environments) env.root.visible = id === key;
    return environments.get(key).terrain;
  }
  let valleyScene = environment(run);
  const rail = lit(0x757979, 0xffb257, 0.001),
    red = lit(0x912c17, 0xeb3c0d, 0.007);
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
  function refreshShadows() {
    for (const part of scene.children) {
      if (part === cam || cars.includes(part) || [...environments.values()].some((env) => env.root === part))
        continue;
      part.traverse((obj) => {
        if (obj.isMesh) obj.layers.enable(3);
      });
    }
    shadow.reset();
  }
  refreshShadows();
  function updateTrack(next) {
    if (run === next) return;
    refill(next.path);
    removeStructures();
    removeStructures = structures(scene, next, paint);
    valleyScene = environment(next);
    valleyScene.setNight(night);
    refreshShadows();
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
  const lateral = V(),
    ahead = { point: V(), dir: V(), up: V() },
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
    const brake = run.alpine ? clamp((position - run.brake) / 42) : 0;
    const clock = frame.t ?? position * 0.1;
    const shift =
      0.035 * Math.sin(clock * 0.71) * fast +
      0.014 * Math.sin(position * 0.093 + clock) +
      0.009 * Math.cos(position * 0.34) +
      brake * 0.032 * Math.sin(0.88 * clock + 0.73);
    const bump = (0.004 + 0.009 * fast) * Math.sin(position * 5.38 + Math.sin(position * 3.19));
    nose.rotation.x = -dive * 0.045 + 0.009 * Math.sin(position * 0.6) * fast;
    nose.position.x =
      -shift + bump + 0.008 * Math.sin(position * 0.162) + 0.013 * fast * Math.sin(position * 0.85);
    nose.rotation.z = -shift * 0.52 + 0.007 * Math.sin(position * 0.6) + 0.004 * fast * Math.cos(position * 3.4);
    cam.fov = mode === 1 ? 76 + Math.max(0, 1 - cam.aspect) * 18 : mode === 2 ? 64 : 56;
    cam.updateProjectionMatrix();
    nose.position.y =
      mode === 1
        ? -(Math.tan((cam.fov * Math.PI) / 360) - 0.7) * 0.85 - 0.018 + 0.008 * Math.sin(position * 0.55)
        : 0;
    if (mode === 1) {
      // Align the head with a finite wheelbase; lead the pitch slightly over a crest.
      const back = sample(position - (run.alpine ? 1.1 : 0.64), other);
      const fore = sample(position + (run.alpine ? 2.55 : 1.02), ahead);
      look.subVectors(fore.point, back.point);
      if (look.lengthSq() < 0.01) look.copy(active.dir);
      look.normalize();
      const flutter =
        (Math.sin(position * 4.74) +
          0.51 * Math.sin(position * 9.15 + Math.sin(position * 0.27)) +
          0.3 * Math.sin(position * 14.3)) *
        (0.12 + fast * 0.8);
      const sway =
        Math.sin(position * 0.71) + 0.56 * Math.sin(position * 0.372) + 0.18 * Math.sin(position * 1.88);
      const lean = 0.105 + 0.29 * dive;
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
      cam.position.addScaledVector(lateral.crossVectors(active.dir, active.up), shift);
      cam.rotateZ(0.015 * Math.sin(clock * 1.15) + shift * 0.54 + 0.0031 * flutter + 0.006 * sway);
      cam.rotateY(0.019 * Math.cos(clock * 1.38) + shift * 0.82 + 0.004 * sway + 0.0014 * flutter);
      cam.rotateX(0.006 * sway + 0.014 * Math.sin(clock * 1.52 + 0.13 * Math.sin(position * 0.14)));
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
    shadow.update(cam.position, run.alpine, night);
    valleyScene.reflect?.(s.gl, scene, cam, mode === 1, frame.s, frame.t);
    lens.draw(frame, view, run, night);
  }
  function close() {
    closed = true;
    removeStructures();
    for (const map of Object.values(maps)) map.dispose();
    shadow.close();
    lens.dispose();
    steelTex.dispose();
    for (const env of environments.values()) env.terrain.close();
    const garbage = new Set();
    scene.traverse((obj) => {
      if (obj.isMesh || obj.isPoints) {
        if (obj.isInstancedMesh) obj.dispose();
        garbage.add(obj.geometry);
        garbage.add(obj.material);
      }
    });
    garbage.forEach((item) => item.dispose());
    scene.clear();
    mats.forEach((m) => m.dispose());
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
