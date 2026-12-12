import { basin } from "./basin.js";
import { canopy } from "./canopy.js";
import * as T from "three";
import { rng } from "./engine.js";

// The panorama and tileable terrain photographs are embedded at build time.
// The track, forest and terrain have real depth and respond to the moving camera.
const assets = __RIDE_TEXTURES__;
const images = new Map();
export function texture(name, repeat, onReady) {
  const img = images.get(name) || new Image();
  if (!images.has(name)) {
    images.set(name, img);
    img.src = assets[name];
  }
  const tex = new T.Texture(img);
  tex.wrapS = T.RepeatWrapping;
  if (repeat) tex.wrapT = T.RepeatWrapping;
  tex.anisotropy = repeat ? 4 : 2;
  const ready = () => {
    tex.needsUpdate = true;
    onReady();
  };
  if (img.complete && img.naturalWidth) tex.needsUpdate = true;
  else img.addEventListener("load", ready, { once: true });
  return tex;
}
const fog = `
uniform float dark;
uniform float haze;
varying float depth;
vec3 atmosphere(vec3 color){
 vec3 dayColor=mix(color,vec3(.52,.62,.72),smoothstep(16.,haze,depth)*.57);
 return mix(dayColor,dayColor*vec3(.18,.25,.39),dark);
}
`;
export function valley(scene, run, theme, onReady, shadow) {
  let destroyed = false;
  const redraw = () => {
    if (!destroyed) onReady();
  };
  const skyTex = texture("alps", false, redraw),
    grass = texture("ground", true, redraw),
    stone = texture("stone", true, redraw);
  const alpine = run.alpine,
    dark = { value: 0 },
    haze = { value: alpine ? 800 : 295 };
  const day = new T.Color(theme.sky);
  const sky = new T.Mesh(
    new T.SphereGeometry(1650, 56, 32),
    new T.ShaderMaterial({
      depthWrite: false,
      side: T.BackSide,
      uniforms: { skyTex: { value: skyTex }, dark, haze, skyTint: { value: new T.Vector3(day.r, day.g, day.b) } },
      vertexShader: `varying vec3 dir;void main(){
   dir=position;
   vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
   gl_Position=p.xyww;
  }`,
      fragmentShader: `uniform sampler2D skyTex;uniform float dark,haze;uniform vec3 skyTint;varying vec3 dir;
  void main(){
   vec3 d=normalize(dir);
   float latitude=asin(clamp(d.y,-1.,1.));
   float lower=atan(cameraPosition.y/(haze*.85));
   float lat=latitude+(lower+.045)*(1.-smoothstep(.0,.85,latitude));
   vec2 uv=vec2(atan(d.z,d.x)*.15915494+.482,.5+max(.0,lat)*.31830988);
   vec3 sky=textureLod(skyTex,uv,.37).rgb;
   if(sky.r+sky.g+sky.b<.02)sky=vec3(.54,.71,.88);
   sky*=mix(vec3(.97,1.,1.),vec3(1.13,.79,.61),smoothstep(.33,.95,skyTint.r));
   sky=mix(sky,vec3(.66,.74,.79),.32*(1.-smoothstep(.02,.21,lat))+.6*(1.-smoothstep(-.02,.045,lat)));
   sky=mix(sky,sky*vec3(.125,.19,.32),dark);
   gl_FragColor=vec4(sky,1.);
  }`,
    }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = 9;
  scene.add(sky);
  if (alpine) {
    const lake = basin(scene, run, texture, redraw, shadow, skyTex, stone, dark);
    return {
      ...lake,
      close() {
        destroyed = true;
        lake.close();
        skyTex.dispose();
        stone.dispose();
        grass.dispose();
      },
    };
  }
  const size = alpine ? 1490 : 520,
    rand = rng(84852);
  const floor = (x, z) => {
    const q = Math.hypot(x, z);
    const hill = Math.max(0, Math.min(1, (q - (alpine ? 245 : 45)) / (alpine ? 350 : 170)));
    const waves = Math.sin(x * 0.041) * Math.cos(z * 0.035) + 0.4 * Math.sin(x * 0.094 + z * 0.14);
    const hillNoise =
      36 + 22 * Math.sin(z * 0.019 + x * 0.012) + 10 * Math.cos(x * 0.041 + z * 0.008) + 9 * Math.cos(z * 0.037);
    if (alpine) {
      const river = Math.abs(z - 26 * Math.sin(0.016 * x) + 49);
      return -0.36 + waves * 0.65 + hill * hillNoise - Math.max(0, 1 - river / 19) * 6;
    }
    return -0.3 + waves * 0.35 + hill * hillNoise - Math.min(1, Math.max(0, (q - 38) / 18)) * 5;
  };
  const groundGeo = new T.PlaneGeometry(size, size, 214, 214);
  groundGeo.rotateX(-Math.PI / 2);
  const pos = groundGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, floor(pos.getX(i), pos.getZ(i)));
  groundGeo.computeVertexNormals();
  const ao = document.createElement("canvas");
  ao.width = ao.height = 2048;
  const ctx = ao.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 2048, 2048);
  const width = alpine ? 640 : 172;
  ctx.translate(1024, 1024);
  ctx.scale(2048 / width, 2048 / width);
  const shade = new T.CanvasTexture(ao);
  const floorMat = new T.ShaderMaterial({
    uniforms: {
      skyTex: { value: skyTex },
      dark,
      haze,
      grass: { value: grass },
      stone: { value: stone },
      shade: { value: shade },
      width: { value: width },
      tint: {
        value: new T.Vector3(
          ...(theme.label === "冰川"
            ? [1.6, 1.65, 1.75]
            : theme.label === "赤岩"
              ? [1.37, 0.74, 0.46]
              : [0.65, 0.75, 0.53]),
        ),
      },
    },
    vertexShader: `varying vec3 wp;varying float depth,slope;void main(){
  wp=position;vec4 mv=viewMatrix*vec4(position,1.);depth=-mv.z;slope=normal.y;
  gl_Position=projectionMatrix*mv;
 }`,
    fragmentShader:
      fog +
      `varying vec3 wp; varying float slope;
 uniform sampler2D skyTex,grass,stone,shade;uniform float width;uniform vec3 tint;
 void main(){
  vec2 p=wp.xz;vec3 a=texture2D(grass,p/37.).rgb;
  vec3 b=texture2D(stone,p/14.).rgb;
  float m=texture2D(grass,p/125.).r;
  float occlusion=texture2D(shade,vec2(.5)+vec2(p.x,-p.y)/width).r;
  vec3 base=mix((a*1.09+.055)*tint*(.72+m*.52),b,clamp(.28+(1.-slope)*2.+(.3-m)*1.4-wp.y*.07,.0,1.));
  vec3 f=atmosphere(base*(.22+.78*occlusion));
  float farFade=smoothstep(haze*.44,haze*.85,length(wp.xz));
  if(farFade>0.){
    vec3 d=normalize(wp-cameraPosition);
    float lat=asin(clamp(d.y,-1.,1.))+atan(cameraPosition.y/(haze*.85))+.045;
    vec3 photo=texture2D(skyTex,vec2(atan(d.z,d.x)*.15915494+.482,.5+max(.0,lat)*.31830988)).rgb;
    vec3 bg=mix(photo,vec3(.66,.74,.79),.32*(1.-smoothstep(.02,.21,lat))+.6*(1.-smoothstep(-.02,.045,lat)));
    f=mix(f,mix(bg,bg*vec3(.125,.19,.32),dark),farFade);
  }
  gl_FragColor=vec4(f,1.);
 }`,
  });
  scene.add(new T.Mesh(groundGeo, floorMat));
  const water = new T.Mesh(
    new T.PlaneGeometry(size, size).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      uniforms: { dark, haze, stone: { value: stone }, skyTex: { value: skyTex } },
      vertexShader: `varying float depth;varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;vec4 mv=viewMatrix*vec4(wp,1.);depth=-mv.z;gl_Position=projectionMatrix*mv;}`,
      fragmentShader:
        fog +
        `varying vec3 wp;uniform sampler2D stone,skyTex;
 void main(){
  vec3 eye=normalize(cameraPosition-wp);
  float r=texture2D(stone,wp.xz*vec2(.14,.62)).g-.5;
  vec3 n=normalize(vec3(r*.22,1.,r*.15));
  vec3 d=reflect(-eye,n);
  vec3 reflection=texture2D(skyTex,vec2(atan(d.z,d.x)*.15915494+.482,.5+asin(clamp(d.y,-1.,1.))*.31830988)).rgb;
  vec3 lake=mix(vec3(.065,.25,.245)+r*.14,reflection,.16+.7*pow(1.-max(.0,dot(n,eye)),4.));
  gl_FragColor=vec4(atmosphere(lake),1.);
 }`,
    }),
  );
  water.position.y = -1.39;
  scene.add(water);
  // Spatial bins keep tree clearance independent of track length.
  const clear = new Map();
  function mark(r) {
    clear.clear();
    for (let i = 0; i < r.path.length; i += 3) {
      const p = r.path[i].point;
      if (p.y > 27) continue;
      for (let x = Math.floor((p.x - 5) / 5); x <= Math.floor((p.x + 5) / 5); x++)
        for (let z = Math.floor((p.z - 5) / 5); z <= Math.floor((p.z + 5) / 5); z++) {
          const k = x * 10000 + z;
          clear.set(k, Math.min(clear.get(k) ?? Infinity, p.y - 3));
        }
    }
  }
  mark(run);
  const items = [];
  for (let i = 0; i < (alpine ? 10200 : 3100); i++) {
    const close = rand() < 0.49;
    const x = (rand() - 0.5) * (alpine ? (close ? 510 : 1110) : close ? 120 : 465),
      z = (rand() - 0.5) * (alpine ? (close ? 340 : 1080) : close ? 82 : 430);
    const y = floor(x, z);
    if (y < -1.22 || Math.sin(0.08 * x) * Math.sin(0.09 * z) + rand() * 0.7 < -0.03) continue;
    if (alpine && ((x > 138 && Math.abs(z - 103) < 14) || (x < -51 && Math.abs(z + 117) < 6))) continue;
    const height = (alpine ? 4 : 2) + rand() * (alpine ? 14 : 8);
    const key = Math.floor(x / 5) * 10000 + Math.floor(z / 5);
    items.push({
      x,
      y: y - 0.45,
      z,
      h: height,
      key,
      angle: rand() * 3,
      frame: i % 4,
      light: 0.76 + rand() * 0.68,
    });
  }
  const fir = texture("pineTexture", false, redraw),
    needles = texture("branches", false, redraw);
  fir.anisotropy = 4;
  needles.anisotropy = 2;
  // Distant trees use a compact atlas. Only trees near the ride need radial branches.
  const plane = new T.PlaneGeometry(1, 1);
  plane.translate(0, 0.5, 0);
  const atlas = new Float32Array(items.length * 2 * 2);
  plane.setAttribute("tree", new T.InstancedBufferAttribute(atlas, 2));
  const pine = new T.InstancedMesh(
    plane,
    new T.ShaderMaterial({
      uniforms: { atlas: { value: fir }, dark, haze },
      side: T.DoubleSide,
      vertexShader: `attribute vec2 tree;varying float depth,k;varying vec2 tc;
   void main(){
    tc=vec2((tree.x+uv.x)/4.,uv.y);k=tree.y*(.48+.85*uv.y);
    vec4 mv=viewMatrix*instanceMatrix*vec4(position,1.);
    depth=-mv.z;gl_Position=projectionMatrix*mv;
   }`,
      fragmentShader:
        fog +
        `uniform sampler2D atlas;varying float k;varying vec2 tc;
   void main(){
    vec4 c=texture2D(atlas,tc,-.6);
    if(c.a<.34)discard;
    gl_FragColor=vec4(atmosphere(c.rgb*k),1.);
   }`,
    }),
    items.length * 2,
  );
  pine.frustumCulled = false;
  scene.add(pine);
  const crowns = canopy(scene, items.length, dark, haze, fog, needles);
  const matrix = new T.Matrix4(),
    scale = new T.Vector3();
  function update(next) {
    mark(next);
    ctx.fillStyle = "white";
    ctx.fillRect(-width / 2, -width / 2, width, width);
    pine.count = 0;
    crowns.reset();
    ctx.fillStyle = "rgba(10,20,25,.41)";
    for (const { x, y, z, h, key, angle, frame, light } of items) {
      if (h + y > clear.get(key)) continue;
      const near = alpine
        ? (Math.abs(z + 117) < 65 && x < 0 && x > -235) ||
          (Math.abs(x) < 45 && Math.abs(z) < 100) ||
          (Math.abs(z - 108) < 45 && x < 213 && x > 8)
        : Math.abs(z) < 35 && Math.abs(x) < 53;
      if (near) crowns.add(x, y, z, h, angle);
      else
        for (let j = 0; j < 2; j++) {
          matrix
            .makeRotationY(angle + j * 1.56)
            .scale(scale.set(h * 0.54, h, 1))
            .setPosition(x, y, z);
          atlas[pine.count * 2] = frame;
          atlas[pine.count * 2 + 1] = light;
          pine.setMatrixAt(pine.count++, matrix);
        }
      if (Math.abs(x) > width / 2 || Math.abs(z) > width / 2) continue;
      ctx.beginPath();
      ctx.ellipse(x - h * 0.24, z - h * 0.13, h * 0.43, h * 0.122, 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.lineCap = "round";
    for (const [w, alpha] of [
      [1.55, 0.23],
      [0.52, 0.58],
    ]) {
      ctx.lineWidth = w;
      ctx.strokeStyle = "rgba(12,18,27," + alpha + ")";
      ctx.beginPath();
      for (let i = 0; i < next.path.length; i += 2) {
        const p = next.path[i].point;
        ctx.lineTo(p.x - p.y * 0.57, p.z - p.y * 0.31);
      }
      ctx.stroke();
    }
    crowns.commit();
    pine.instanceMatrix.needsUpdate = true;
    plane.attributes.tree.needsUpdate = true;
    shade.needsUpdate = true;
  }
  update(run);
  return {
    update,
    setNight(value) {
      dark.value = +value;
    },
    close() {
      destroyed = true;
      for (const t of [skyTex, grass, stone, shade, fir, needles]) t.dispose();
    },
  };
}
