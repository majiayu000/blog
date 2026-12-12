import * as T from "three";
import { rng, clamp } from "./engine.js";
import { shadowGLSL } from "./optics.js";

// The aerial base colour is SWISSIMAGE (© swisstopo). The height field,
// reflection surface and forest are synthetic. This isn't a survey of the park.
const shore = [
  [175, 469],
  [244, 448],
  [304, 413],
  [360, 398],
  [345, 353],
  [389, 322],
  [435, 323],
  [470, 334],
  [504, 341],
  [556, 389],
  [602, 395],
  [673, 388],
  [709, 405],
  [693, 449],
  [713, 480],
  [681, 510],
  [677, 560],
  [725, 575],
  [752, 570],
  [768, 602],
  [803, 624],
  [830, 681],
  [807, 729],
  [759, 682],
  [707, 675],
  [620, 653],
  [553, 638],
  [480, 631],
  [438, 618],
  [376, 571],
  [320, 544],
  [264, 523],
  [227, 501],
];
const islet = [
  [402, 491],
  [415, 458],
  [455, 436],
  [492, 453],
  [505, 494],
  [491, 542],
  [452, 542],
  [417, 516],
];
function sdf(poly, x, z) {
  let inside = false,
    d = 1e10;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, az] = poly[i],
      [bx, bz] = poly[j],
      dx = bx - ax,
      dz = bz - az;
    const u = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
    const q = x - ax - u * dx,
      r = z - az - u * dz;
    d = Math.min(d, q * q + r * r);
    if (az > z != bz > z && x < ax + ((z - az) * dx) / dz) inside = !inside;
  }
  return (inside ? -1 : 1) * Math.sqrt(d);
}
const size = 1110,
  cx = 0.553,
  cz = 0.503;
const X = (x) => (cx + x / size) * 1000,
  Z = (z) => (cz + z / size) * 1000;
function height(x, z) {
  const a = X(x),
    b = Z(z);
  let d = Math.max(sdf(shore, a, b), -sdf(islet, a, b));
  const n =
    2.7 * Math.sin(0.17 * x + 0.5 * Math.cos(z * 0.49)) +
    1.5 * Math.sin(z * 0.23 - x * 0.28) +
    2 * Math.cos(0.36 * z - 0.04 * x);
  const margin = d + n + 0.65 * Math.sin(x * 1.61 - z * 0.32) + 0.54 * Math.sin(x * 0.8 + z * 1.72);
  const high = Math.min(1, Math.max(0, margin / 115));
  let h =
    -1.3 +
    Math.min(3.1, margin * 0.22) +
    high * (33 + 15 * Math.sin(z * 0.016 + x * 0.009) + 11 * Math.sin(x * 0.019) + 0.58 * n);
  h = Math.min(h, 1.4 + Math.max(0, Math.max(Math.abs(x) - 215, Math.abs(z) - 135)) * 0.46);
  return Math.max(-12, h);
}
let meshData;
function hills() {
  if (!meshData) {
    const n = 524,
      g = new T.PlaneGeometry(size, size, n, n);
    g.rotateX(-Math.PI / 2);
    const a = g.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const bend = (v) => v * (0.585 + (1.66 * v * v) / (size * size));
      const x = bend(a.getX(i)) + (0.5 - cx) * size,
        z = bend(a.getZ(i)) + (0.5 - cz) * size;
      a.setXYZ(i, x, height(x, z), z);
    }
    g.computeVertexNormals();
    meshData = g;
  }
  return meshData.clone();
}
const vertex = `varying vec3 wp;varying float depth;varying vec3 normalW;
void main(){
 wp=position;
 normalW=normal;
 vec4 mv=viewMatrix*vec4(wp,1.);
 depth=-mv.z;
 gl_Position=projectionMatrix*mv;
}`;
const env = `uniform sampler2D branches,earth;
uniform mat4 leafMatrix;
float canopy(vec3 p){
 vec2 q=(leafMatrix*vec4(p,1.)).xy*.5+.5;
 return texture2D(branches,q).a*(1.-smoothstep(.405,.49,max(abs(q.x-.5),abs(q.y-.5))));
}
uniform sampler2D lakePhoto,skyPhoto,rockPhoto;
uniform float dark;varying vec3 wp;varying float depth;
vec2 location(vec2 p){return vec2(.553,.497)+p*vec2(1.,-1.)/1110.;}
vec3 shade(vec3 col){
 float dist=length(cameraPosition-wp);
 float air=smoothstep(30.,690.,dist);
 vec3 res=mix(col,vec3(.48,.59,.69),.46*air);
 return mix(res,res*vec3(.165,.24,.36),dark);
}
`;
export function basin(scene, run, texture, redraw, shadow, skyTex, stone, dark) {
  const floorTex = texture("earth", true, redraw);
  const photo = texture("basin", false, redraw),
    needles = texture("needles", false, redraw);
  photo.anisotropy = 6;
  needles.anisotropy = 2;
  const leafTarget = new T.WebGLRenderTarget(2048, 2048, {
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  const leafMatrix = new T.Matrix4();
  const common = {
    ...shadow,
    earth: { value: floorTex },
    branches: { value: leafTarget.texture },
    leafMatrix: { value: leafMatrix },
    dark,
    lakePhoto: { value: photo },
    rockPhoto: { value: stone },
    skyPhoto: { value: skyTex },
  };
  const ground = new T.Mesh(
    hills(),
    new T.ShaderMaterial({
      uniforms: common,
      vertexShader: vertex,
      fragmentShader:
        shadowGLSL +
        env +
        `varying vec3 normalW;
  void main(){
   vec2 uv=location(wp.xz);
   vec3 base=texture2D(lakePhoto,uv).rgb;
   vec3 rock=texture2D(rockPhoto,wp.xz/7.3).rgb;
   float d=length(cameraPosition-wp);
   float path=1.-smoothstep(.5,6.,abs(wp.z-100.+(wp.x-193.)*.211));
   float under=path*smoothstep(76.,136.,wp.x);
   float close=1.-smoothstep(5.,45.,d);
   float edge=1.-smoothstep(-1.1,1.95,wp.y+rock.r*1.25);
   base=mix(base,rock*vec3(.78,.83,.81),max(edge*.83,max(under*.76,close*.31)));
   float occ=sunlightAt(wp,normalW)*(1.-canopy(wp));
   base*=1.-.48*canopy(wp+vec3(0.,1.1,0.));
   base=mix(base,rock*vec3(.4,.49,.32),.41*(1.-smoothstep(12.,120.,d)));
   vec3 floorCol=texture2D(earth,wp.xz/15.1).rgb;
   float cover=1.-smoothstep(88.,285.,d);
   base=mix(base,floorCol*vec3(.64,.83,.57),.61*cover*smoothstep(-1.3,.91,wp.y));
   vec3 shadowFloor=texture2D(lakePhoto,vec2(.79,.72)+.15*fract(wp.xz*.0153),-.43).rgb;
   base=mix(base,shadowFloor,.65*smoothstep(-.85,1.39,wp.y)*cover);
   base*=.5+floorCol.g*1.32;
   base*=.67+.34*smoothstep(-1.35,-.54,wp.y+rock.r*.21);
   float side=.76+.38*max(0.,dot(normalW,normalize(vec3(.77,.72,.3))));
   vec3 col=shade(base*side*(.45+.55*occ)*vec3(1.03,1.,.91));
   float outer=max(abs(uv.x-.5),abs(uv.y-.5));
   if(outer>.376){
    vec3 d=normalize(wp-cameraPosition);
    float lat=asin(clamp(d.y,-1.,1.))+atan(cameraPosition.y/680.)+.045;
    vec3 farColor=texture2D(skyPhoto,vec2(atan(d.z,d.x)*.15915494+.482,.5+max(.0,lat)*.31830988)).rgb;
    farColor=mix(farColor,vec3(.66,.74,.79),.32*(1.-smoothstep(.02,.21,lat))+.6*(1.-smoothstep(-.02,.045,lat)));
    col=mix(col,farColor*mix(vec3(1.),vec3(.125,.19,.32),dark),smoothstep(.376,.49,outer));
   }
   gl_FragColor=vec4(col,1.);
  }`,
    }),
  );
  scene.add(ground);
  const waterLevel = -1.27,
    wetMask = new T.WebGLRenderTarget(2048, 2048, {
      generateMipmaps: true,
      minFilter: T.LinearMipmapLinearFilter,
    }),
    wetMatrix = new T.Matrix4(),
    proj = new T.Matrix4(),
    mirror = new T.PerspectiveCamera();
  const reflection = new T.WebGLRenderTarget(848, 512);
  const clock = { value: 0 },
    showReflection = { value: 0 };
  const water = new T.Mesh(
    new T.PlaneGeometry(960, 960).rotateX(-Math.PI / 2).translate(0, waterLevel, 0),
    new T.ShaderMaterial({
      uniforms: {
        ...common,
        littoral: { value: wetMask.texture },
        wetMatrix: { value: wetMatrix },
        reflection: { value: reflection.texture },
        toReflected: { value: proj },
        tick: clock,
        showReflection,
      },
      vertexShader: vertex,
      fragmentShader:
        shadowGLSL +
        env +
        `
  uniform mat4 wetMatrix;uniform sampler2D littoral;uniform sampler2D reflection;uniform mat4 toReflected;uniform float tick,showReflection;
  void main(){
    vec3 eye=normalize(cameraPosition-wp);
    vec2 a=wp.xz;
    float wave=texture2D(earth,a*vec2(.044,.061)+vec2(tick*.32,tick*.08)).r;
    float chop=texture2D(rockPhoto,a.yx*.043+a*.008).r;
    float wave2=texture2D(rockPhoto,a.yx*vec2(.38,.48)+vec2(-tick*.17,tick*.43)).g;
    // Short capillary waves ride on longer wind-driven ripples. Use the
    // same slope field for the sun glints, shadow breakup and reflection.
    float t=tick*43.48;
    vec2 swell=vec2(.0);
    vec2 k=vec2(.81,.24);
    float freq=1.98;
    float amplitude=.011;
    float pixel=max(length(dFdx(a)),length(dFdy(a)));
    for(int i=0;i<9;i++){
      float fade=1.-smoothstep(1.,5.,pixel*freq);
      vec2 offset=vec2(chop-.49,wave-.34)*.62;
      float phase=dot(k,a+offset*1.45)*freq+sqrt(9.81*freq)*t;
      swell+=amplitude*k*fade*cos(phase+wave*3.49+chop*3.18);
      k=mat2(.749,.662,-.662,.749)*k;
      k.x+=.081;
      freq*=1.627;amplitude*=.929;
    }
    vec2 patchFlow=texture2D(rockPhoto,a*.013-tick*.074).rg;
    vec2 turbulence=texture2D(earth,a.yx*vec2(.12,.082)+patchFlow*.127+vec2(.61,.27)*tick,-.7).rg;
    vec2 ripple=swell+(turbulence-.34)*.57+vec2(wave-.34,wave2-.45)*.39+vec2(chop-.5,wave-.31)*.22;
    vec2 wuv=(wetMatrix*vec4(wp,1.)).xy*.5+.5;
    float rim=textureLod(littoral,wuv+ripple*.0013,1.75).r;
    float shore=textureLod(littoral,wuv+ripple*.002,4.).r;
    float chop2=sin(53.*rim+tick*82.+wave*9.);
    ripple+=rim*vec2(chop2,cos(chop2*7.))*.38;
    vec3 n=normalize(vec3(ripple.x*.28,1.,ripple.y*.22));
    vec3 d=reflect(-eye,n);
    float grazing=1.-max(.0,dot(n,eye));
    vec3 bg=textureLod(skyPhoto,vec2(atan(d.z,d.x)*.15915494+.482,.5+asin(clamp(d.y,-1.,1.))*.31830988),1.5).rgb;
    vec4 pos=toReflected*vec4(wp,1.);
    vec2 rc=pos.xy/pos.w*.5+.5;
    float visible=smoothstep(0.,1.,pos.w)*showReflection*(1.-smoothstep(42.,70.,cameraPosition.y))*smoothstep(.0,.035,min(min(rc.x,rc.y),min(1.-rc.x,1.-rc.y)));
    vec3 reflected=mix(bg,texture2D(reflection,rc+vec2(.019,.032)*ripple).rgb,visible);
    vec3 real=textureLod(lakePhoto,location(a)+ripple*.017,5.5).rgb;
    // Avoid projecting lakeside buildings, paths and boats into the open water.
    vec3 depthColor=mix(vec3(.017,.131,.167),vec3(.035,.389,.38),smoothstep(.05,.54,real.g));
    real=mix(depthColor,real,smoothstep(.024,.12,real.g-real.r)*(1.-smoothstep(.48,.62,real.r))*.46);
    vec3 distorted=wp+vec3(ripple.x,0.,ripple.y)*2.84;
    float light=sunlightAt(distorted,n)*.54+sunlightAt(distorted+vec3(.38,0.,.32),n)*.25+sunlightAt(distorted-vec3(.39,.0,.31),n)*.21;
    light*=1.-canopy(wp);
    float shallows=clamp((real.g-.18)*2.,0.,1.);
    real+=vec3(.031,.103,.084)*shallows*(.49+wave-.54*chop);
    float sparkle=pow(max(.0,dot(d,normalize(vec3(.55,.665,.499)))),430.)*(.51+.87*wave+.71*turbulence.x);
    vec3 waterColor=mix(real*vec3(.79,1.02,1.07),vec3(.034,.21,.196),.26)+ripple.y*.19;
    waterColor=mix(waterColor,vec3(.17,.33,.27)*(.53+chop),min(1.,shore*1.5));
    vec3 color=mix(waterColor,reflected,.15+.8*pow(grazing,2.62))*(.68+.32*light)+sparkle*light;
    color+=vec3(.012,.046,.057)*wave2*light;
    color+=max(0.,dot(swell,vec2(.42,.66))-.066)*vec3(.46,.71,.68);
    color+=.11*(turbulence.x-.395)+.055*(chop-.4);
    color*=1.-.54*rim;
    color+=max(0.,chop2)*smoothstep(.021,.255,rim)*vec3(.26,.28,.28)*wave;
    gl_FragColor=vec4(shade(color),1.);
  }`,
    }),
  );
  scene.add(water);
  wood(scene, run, needles, dark, common);
  stones(scene, common);
  undergrowth(scene, run, common);
  let last = -100,
    baked = false;
  const aim = new T.Vector3();
  const waterPlane = new T.Plane(),
    clip = new T.Vector4(),
    corner = new T.Vector4();
  function reflect(gl, root, camera, active, distance, time) {
    if (!baked && needles.image?.naturalWidth && photo.image?.naturalWidth && floorTex.image?.naturalWidth) {
      // Capture the alpha-tested canopy once, independently of moving shadows.
      const sun = new T.OrthographicCamera(-362, 362, 362, -362, 0.05, 1100);
      sun.layers.set(4);
      sun.position.set(288, 348, 260);
      sun.lookAt(0, 0, 0);
      sun.updateMatrixWorld();
      leafMatrix.multiplyMatrices(sun.projectionMatrix, sun.matrixWorldInverse);
      const old = gl.getRenderTarget();
      gl.setRenderTarget(leafTarget);
      gl.render(root, sun);
      gl.setRenderTarget(old);
      // Look up through the water plane to locate actual rocks, pylons
      // and land. The near plane clips everything entirely below the water.
      const shoreCam = new T.OrthographicCamera(-295, 295, 295, -295, 0.01, 1.65);
      shoreCam.position.set(0, waterLevel, 0);
      shoreCam.up.set(0, 0, 1);
      shoreCam.lookAt(0, 1, 0);
      shoreCam.layers.set(3);
      shoreCam.layers.enable(5);
      ground.layers.enable(5);
      shoreCam.updateMatrixWorld();
      wetMatrix.multiplyMatrices(shoreCam.projectionMatrix, shoreCam.matrixWorldInverse);
      const mask = new T.MeshBasicMaterial({ side: T.DoubleSide });
      root.overrideMaterial = mask;
      gl.setRenderTarget(wetMask);
      gl.render(root, shoreCam);
      gl.setRenderTarget(old);
      root.overrideMaterial = null;
      mask.dispose();
      baked = true;
    }
    clock.value = (time ?? distance * 0.028) * 0.023;
    if (!active || camera.position.y < waterLevel || camera.position.y > 71 || distance > run.length - 12) {
      showReflection.value = 0;
      return;
    }
    if (showReflection.value && Math.abs(last - distance) < 0.16) return;
    last = distance;
    mirror.position.copy(camera.position);
    mirror.position.y = 2 * waterLevel - camera.position.y;
    mirror.up.copy(camera.up);
    mirror.up.x *= -1;
    mirror.up.z *= -1;
    camera.getWorldDirection(aim);
    aim.y *= -1;
    mirror.lookAt(aim.add(mirror.position));
    mirror.aspect = camera.aspect;
    mirror.near = camera.near;
    mirror.far = camera.far;
    mirror.fov = camera.fov + 9;
    mirror.updateProjectionMatrix();
    mirror.updateMatrixWorld();
    // Align the near clip plane with the lake. Without this step a pier or
    // the lake bed can pass between the virtual eye and the surface.
    waterPlane.normal.set(0, 1, 0);
    waterPlane.constant = -waterLevel - 0.008;
    waterPlane.applyMatrix4(mirror.matrixWorldInverse);
    clip.set(...waterPlane.normal.toArray(), waterPlane.constant);
    const pe = mirror.projectionMatrix.elements;
    corner.set(Math.sign(clip.x) / pe[0], Math.sign(clip.y) / pe[5], -1, (1 + pe[10]) / pe[14]);
    const denom = clip.dot(corner);
    if (denom <= 0.001) {
      showReflection.value = 0;
      return;
    }
    clip.multiplyScalar(2 / denom);
    pe[2] = clip.x;
    pe[6] = clip.y;
    pe[10] = clip.z + 1;
    pe[14] = clip.w;
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
    proj.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);
    water.visible = false;
    const cabin = camera.children[0],
      prev = cabin.visible;
    cabin.visible = false;
    const old = gl.getRenderTarget();
    gl.setRenderTarget(reflection);
    gl.render(root, mirror);
    gl.setRenderTarget(old);
    cabin.visible = prev;
    water.visible = true;
    showReflection.value = 1;
  }
  return {
    reflect,
    update() {},
    setNight(n) {
      dark.value = +n;
    },
    close() {
      wetMask.dispose();
      floorTex.dispose();
      leafTarget.dispose();
      reflection.dispose();
      photo.dispose();
      needles.dispose();
    },
  };
}

// Layered sprays use the branch alpha atlas from Poly Haven's Fir Tree 01.
// Each branch has its own radial direction, bend, tip height and light level.
function treeGeometry(seed, lod) {
  const random = rng(seed),
    pos = [],
    uv = [],
    shade = [];
  const twig = [
    [0.38, 0.64, 0.25, 0.32],
    [0.795, 0.66, 0.29, 0.34],
    [0.81, 0.18, 0.255, 0.3],
    [0.32, 0.15, 0.2, 0.24],
    [0.58, 0.36, 0.115, 0.156],
  ];
  function put(p, dx, dy, w) {
    pos.push(...p);
    uv.push(dx, 1 - dy);
    shade.push(w);
  }
  for (let j = 0; j < lod; j++) {
    const t = (j + random()) / lod,
      az = j * 2.3999 + random() * 0.9,
      u = Math.cos(az),
      v = Math.sin(az);
    const h = 0.047 + t * 0.94,
      l = (0.095 + 0.071 * random()) * (1 - 0.85 * t);
    const tilt = l * (random() - 0.62) * 1.18;
    const [cx, cy, w0, h0] = twig[Math.floor(random() * twig.length)];
    for (const axis of [0, 1]) {
      const w = l * (0.45 + random() * 0.41),
        k = axis ? 0.15 + random() * 0.43 : 1;
      const x = -v * w * k,
        z = u * w * k,
        y = axis ? w * 0.58 : w * 0.25 * (random() - 0.5);
      const l0 = l * (axis ? 0.72 : 1);
      const tip = [u * l0, h + tilt, v * l0];
      const light = (0.68 + random() * 0.4) * (0.39 + 0.85 * t) * (0.9 + 0.26 * u + 0.13 * v);
      const p1 = [-x * 0.34, h - y * 0.34, -z * 0.34],
        p2 = [x * 0.34, h + y * 0.34, z * 0.34];
      const left = [tip[0] - x, tip[1] - y, tip[2] - z],
        right = [tip[0] + x, tip[1] + y, tip[2] + z];
      put(p1, cx - w0 / 2, cy + h0 / 2, light * 0.6);
      put(p2, cx + w0 / 2, cy + h0 / 2, light * 0.6);
      put(left, cx - w0 / 2, cy - h0 / 2, light * 1.11);
      put(left, cx - w0 / 2, cy - h0 / 2, light * 1.11);
      put(p2, cx + w0 / 2, cy + h0 / 2, light * 0.6);
      put(right, cx + w0 / 2, cy - h0 / 2, light * 1.11);
    }
  }
  const geo = new T.BufferGeometry();
  for (const [key, values, n] of [
    ["position", pos, 3],
    ["uv", uv, 2],
    ["lum", shade, 1],
  ])
    geo.setAttribute(key, new T.Float32BufferAttribute(values, n));
  return geo;
}
function wood(scene, run, needles, dark, common) {
  const crownMat = leafMaterial(common);
  const random = rng(81),
    closer = [],
    distant = [];
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { needles: { value: needles }, dark },
    vertexShader: `attribute float lum;varying vec2 tc;varying float vLight,vFog;
 void main(){
   vec4 world=instanceMatrix*vec4(position,1.);
   vec4 mv=viewMatrix*world;
   gl_Position=projectionMatrix*mv;
   vec3 dir=normalize(world.xyz-instanceMatrix[3].xyz);
   vLight=lum*(.64+.65*fract(instanceMatrix[3].x*.127))*(.93+dot(dir,vec3(.37,.12,.27)));
   vFog=smoothstep(6.,650.,-mv.z);
   tc=uv;
 }`,
    fragmentShader: `uniform sampler2D needles;varying vec2 tc;varying float vLight,vFog; uniform float dark;
 void main(){
   vec4 sampleColor=texture2D(needles,tc,-1.4);
   if(sampleColor.a<.159)discard;
   vec3 leaf=sampleColor.rgb*vec3(.84,.94,.96)*vLight;
   gl_FragColor=vec4(mix(leaf,vec3(.51,.61,.7),vFog*.51)*mix(vec3(1.),vec3(.12,.21,.32),dark),1.);
 }`,
  });
  for (let i = 0; i < 23200; i++) {
    const local = i < 13700;
    const x = (random() - 0.5) * (local ? 597 : 890),
      z = (random() - 0.5) * (local ? 527 : 850);
    const y = height(x, z);
    if (y < -0.45 || (z > 80 && x > 100 && x < 218 && z < 121)) continue;
    const h = 3.7 + random() ** 1.22 * (13.2 + 4 * Math.sin(x * 0.23 + z * 0.17) + 3 * Math.sin(z * 0.097));
    if (
      run.path.some(
        (p, j) =>
          j % 8 === 0 && p.point.y < y + h + 3 && Math.abs(x - p.point.x) < 8 && Math.abs(z - p.point.z) < 8,
      )
    )
      continue;
    const close = Math.abs(z) < 315 && Math.abs(x) < 333;
    (close ? closer : distant).push([x, y - 0.54, z, h]);
  }
  for (let [items, lod] of [
    [closer, 36],
    [distant, 25],
  ]) {
    const groupSize = lod > 30 ? 34 : 5;
    // Bound each draw to one part of the lake, allowing WebGL to cull the
    // forest behind the passenger. Each group uses a different seed.
    const tile = ([x, , z]) => Math.floor(x / 121) * 16 + Math.floor(z / 121);
    items.sort((a, b) => tile(a) - tile(b));
    for (let j = 0; j < groupSize; j++) {
      const list = items.slice(
        Math.floor((j * items.length) / groupSize),
        Math.floor(((j + 1) * items.length) / groupSize),
      );
      const mesh = new T.InstancedMesh(treeGeometry(4821 + j * 232, lod), material, list.length);
      const crown = lod > 30;
      const trees = [];
      const trunk = new T.InstancedMesh(
        new T.CylinderGeometry(0.009, 0.146, 1, 9),
        new T.MeshBasicMaterial({ color: 0x352b21 }),
        list.length,
      );
      const m = new T.Matrix4(),
        scale = new T.Vector3();
      list.forEach(([x, y, z, h], k) => {
        const w = h * (0.79 + random() * 0.61);
        mesh.setMatrixAt(
          k,
          m
            .makeRotationY(random() * 6.28)
            .scale(scale.set(w, h, w))
            .setPosition(x, y, z),
        );
        if (crown) {
          m.elements[4] += (random() - 0.5) * h * 0.32;
          m.elements[6] += (random() - 0.5) * h * 0.32;
          trees.push(m.clone());
        }
        trunk.setMatrixAt(k, m.makeScale(w / 16, h * 0.87 + 1, w / 16).setPosition(x, y + h * 0.425 - 0.5, z));
      });
      mesh.layers.enable(4);
      trunk.layers.enable(4);
      if (crown) tufts(scene, trees, 1039 + j * 391, crownMat, false);
      scene.add(mesh, trunk);
    }
  }
}

// Outcrops and loose stones break the silhouette at the shoreline.
function stones(scene, uniforms) {
  const random = rng(43911);
  const mat = new T.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec3 wp,n;varying float depth;
 void main(){
   wp=(instanceMatrix*vec4(position,1.)).xyz;
   n=normalize(mat3(instanceMatrix)*normal);
   vec4 mv=viewMatrix*vec4(wp,1.);depth=-mv.z;
   gl_Position=projectionMatrix*mv;
 }`,
    fragmentShader:
      env +
      `varying vec3 n;void main(){
   vec3 rock=texture2D(rockPhoto,(wp.xz+wp.y*vec2(.36,.74))*.56).rgb;
   rock*=.46+texture2D(earth,wp.xz*.183).r*1.27;float l=.31+max(0.,dot(normalize(n),normalize(vec3(.75,.87,.56))))*.76;
   l*=.34+.66*smoothstep(-1.35,-.84,wp.y+rock.r*.153);
   gl_FragColor=vec4(shade(rock*l*(1.-.71*canopy(wp))),1.);
 }`,
  });
  for (const curve of [shore, islet]) {
    const geo = new T.IcosahedronGeometry(1, 1);
    const a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i),
        y = a.getY(i),
        z = a.getZ(i);
      const r = 1 + 0.33 * Math.sin(x * 6 + z * 4.1) * Math.cos(y * 5.2);
      a.setXYZ(i, x * r, y * r, z * r);
    }
    geo.computeVertexNormals();
    const rocks = new T.InstancedMesh(geo, mat, curve.length * 184);
    const frame = new T.Object3D();
    let count = 0;
    for (let i = 0; i < curve.length; i++) {
      const [x1, z1] = curve[i],
        [x2, z2] = curve[(i + 1) % curve.length];
      for (let j = 0; j < 23; j++) {
        const t = random(),
          x = ((x1 + (x2 - x1) * t) * 0.001 - cx) * size,
          z = ((z1 + (z2 - z1) * t) * 0.001 - cz) * size;
        const radius = 0.23 + random() ** 2 * 1.86;
        for (let n = 0; n < 8; n++) {
          const dx = x + (random() - 0.5) * 9,
            dz = z + (random() - 0.5) * 9,
            y = height(dx, dz);
          if (y < -2.35 || y > 2.3) continue;
          const r = radius * (0.25 + 0.75 * random());
          frame.position.set(dx, y - 0.28 * r, dz);
          frame.rotation.set(random() * 0.57, random() * 6.28, random() * 0.44);
          frame.scale.set(r, r * (0.14 + random() * 0.38), r * (0.5 + random()));
          frame.updateMatrix();
          rocks.setMatrixAt(count++, frame.matrix);
        }
      }
    }
    rocks.count = count;
    rocks.layers.enable(3);
    scene.add(rocks);
  }
}

// The lower deciduous layer breaks up the conifer line at the shore.
// Crown lobes have real depth so leaves overlap differently from overhead.
function undergrowth(scene, run, common) {
  const random = rng(629);
  const mat = leafMaterial(common);
  for (let i = 0; i < 3; i++) {
    const trees = [];
    const transform = new T.Object3D();
    for (let k = 0; k < 6000 && trees.length < 1930; k++) {
      const x = (random() - 0.5) * 494,
        z = (random() - 0.5) * 331;
      const y = height(x, z);
      if (y < -0.49 || y > 36.5 || (z > 84 && x > 123 && z < 117)) continue;
      const h = 1.42 + random() ** 1.71 * 8.6;
      if (
        run.path.some(
          (p, j) =>
            j % 9 === 0 && p.point.y < y + h + 2 && Math.abs(x - p.point.x) < 7 && Math.abs(z - p.point.z) < 7,
        )
      )
        continue;
      transform.position.set(x, y - h * 0.17, z);
      transform.scale.set(h * (0.88 + random() * 0.45), h, h);
      transform.rotation.y = random() * 6.28;
      transform.updateMatrix();
      trees.push(transform.matrix.clone());
    }
    tufts(scene, trees, 816 + i * 71, mat, true);
  }
}

// Compact 3D clusters. Only their centres and radii are stored. Clusters
// overlap at different depths and each has its own lighting and leaf mask.
function tufts(scene, trees, seed, mat, shrub) {
  const count = shrub ? 96 : 244,
    geo = new T.InstancedBufferGeometry();
  const random = rng(seed),
    pos = [],
    size = [];
  for (let i = 0; i < count; i++) {
    const t = (i + random()) / count,
      theta = i * 2.3999 + random();
    const radial =
      (shrub ? 0.36 : 0.285) *
      Math.sqrt(random()) *
      (shrub ? Math.pow(Math.sin(t * Math.PI), 0.53) : Math.pow(1 - t, 0.54 + 0.092 * (seed % 6)));
    const r = (0.039 + random() * 0.068) * (shrub ? 1 : 1 - t * 0.69);
    pos.push(radial * Math.cos(theta), 0.06 + t * 0.93, radial * Math.sin(theta));
    size.push(r);
  }
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("radius", new T.Float32BufferAttribute(size, 1));
  const attr = new T.InstancedBufferAttribute(new Float32Array(trees.length * 16), 16);
  const box = new T.Box3(),
    p = new T.Vector3();
  trees.forEach((m, i) => {
    m.toArray(attr.array, i * 16);
    box.expandByPoint(p.setFromMatrixPosition(m));
  });
  geo.instanceCount = trees.length;
  geo.setAttribute("treeMatrix", attr);
  geo.boundingSphere = box.expandByScalar(26).getBoundingSphere(new T.Sphere());
  const points = new T.Points(geo, mat);
  const screen = new T.Vector2();
  points.onBeforeRender = (gl) => {
    mat.uniforms.pixelHeight.value = gl.getRenderTarget()?.height ?? gl.getDrawingBufferSize(screen).y;
  };
  points.layers.enable(4);
  scene.add(points);
}
function leafMaterial({ lakePhoto, earth, dark }) {
  return new T.ShaderMaterial({
    uniforms: { lakePhoto, earth, dark, pixelHeight: { value: 900 } },
    vertexShader: `attribute mat4 treeMatrix;attribute float radius;uniform float pixelHeight;
 varying vec2 seed; varying vec3 light;
 void main(){
  float variety=fract(treeMatrix[3].x*12.17);
  float shape=fract(treeMatrix[3].z*.716);
  vec3 cluster=position;
  cluster.xz*=.76+shape*.35+.77*smoothstep(.47,.97,variety)*position.y;
  cluster.y+=.041*sin(treeMatrix[3].x*2.41+position.x*74.);
  cluster.x+=.072*position.y*sin(5.8*position.y+treeMatrix[3].z);
  vec4 p=treeMatrix*vec4(cluster,1.);
  vec4 view=viewMatrix*p;
  gl_Position=projectionMatrix*view;
  vec3 dir=normalize(mat3(treeMatrix)*vec3(position.x,.037,position.z));
  float sun=max(.0,dot(dir,vec3(.56,.61,.54)));
  light=vec3((.62+.49*sun)*(.41+.74*position.y),variety,smoothstep(18.,530.,-view.z));
  seed=fract(p.xz*vec2(.194,.127)+vec2(p.y*.372));
  gl_PointSize=clamp(pixelHeight*projectionMatrix[1].y*treeMatrix[1].y*radius/max(.1,gl_Position.w),1.,172.);
 }`,
    fragmentShader: `uniform sampler2D earth,lakePhoto;uniform float dark;
 varying vec2 seed;varying vec3 light;
 void main(){
  vec2 uv=gl_PointCoord-.5;
  vec2 ragged=textureLod(earth,seed+uv*.079,.3).rg;
  vec2 rag=uv+(ragged-.34)*.56;
  float r=dot(rag,rag);
  vec3 albedo=textureLod(lakePhoto,vec2(.755,.81)+seed*.156+uv*.011,.45).rgb;
  float density=textureLod(earth,seed+uv*.172,1.15).g;
  if(r>.015+.31*density+.173*albedo.g)discard;
  float shade=clamp(1.18-2.91*r+.16*uv.x-.35*uv.y,.2,1.32);
  vec3 foliage=(albedo*.55+vec3(.107,.118,.079))*light.x*shade*(.64+1.56*density);
  foliage*=vec3(.66+.58*light.y,.76+.29*light.y,.95+.18*light.y);
  gl_FragColor=vec4(mix(foliage,vec3(.51,.61,.7),light.z*.53)*mix(vec3(1.),vec3(.12,.21,.32),dark),1.);
 }`,
  });
}
