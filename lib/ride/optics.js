import * as T from "three";

// All surfaces are on the same linear depth convention. The two shadow
// cameras are independent of the rider. A local map only moves after the
// train has travelled beyond its margin, and the far map is static.
export const shadowGLSL = `
uniform highp sampler2D sunDepth;
uniform highp sampler2D localDepth;
uniform mat4 toSun,toLocal;
uniform float shadowOn;
float shadowTap(highp sampler2D tex,vec3 sc, float pixel){
 vec2 ij=sc.xy/pixel-.5;
 vec2 u=(floor(ij)+.5)*pixel;
 vec2 f=fract(ij);
 float a=step(sc.z,texture2D(tex,u).x);
 float b=step(sc.z,texture2D(tex,u+vec2(pixel,.0)).x);
 float c=step(sc.z,texture2D(tex,u+vec2(.0,pixel)).x);
 float d=step(sc.z,texture2D(tex,u+vec2(pixel)).x);
 return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
float sunlightAt(vec3 p, vec3 normal) {
 if(shadowOn<.5)return 1.;
 vec3 q=(toLocal*vec4(p+normal*.026,1.)).xyz*.5+.5;
 float edge=max(abs(q.x-.5),abs(q.y-.5));
 float closeLight=1.;
 if(edge<.5){
    q.z-=.000045;
    closeLight=shadowTap(localDepth,q,1./1536.);
    if(edge<.36)return closeLight;
 }
 q=(toSun*vec4(p+normal*.127,1.)).xyz*.5+.5;
 if(max(abs(q.x-.5),abs(q.y-.5))>.499)return 1.;
 q.z-=.00014;
 return mix(closeLight,shadowTap(sunDepth,q,1./3072.),smoothstep(.36,.5,edge));
}
`;
function depthPass(size, span) {
  const cam = new T.OrthographicCamera(-span / 2, span / 2, span / 2, -span / 2, 0.2, 1050);
  const target = new T.WebGLRenderTarget(size, size, {
    depthTexture: new T.DepthTexture(size, size),
    depthBuffer: true,
  });
  const vp = new T.Matrix4();
  cam.layers.set(3);
  return {
    cam,
    target,
    vp,
    draw(gl, scene, center, light) {
      cam.position.copy(center).addScaledVector(light, 480);
      cam.lookAt(center);
      cam.updateMatrixWorld();
      vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      gl.setRenderTarget(target);
      gl.render(scene, cam);
    },
  };
}
export function shadows(gl, scene, sun) {
  const uniforms = {
    sunDepth: { value: null },
    localDepth: { value: null },
    toSun: { value: new T.Matrix4() },
    toLocal: { value: new T.Matrix4() },
    shadowOn: { value: 0 },
  };
  let far,
    near,
    dirty = true,
    previous = new T.Vector3(Infinity, 0, 0);
  const material = new T.MeshDepthMaterial({ side: T.DoubleSide });
  const sunDir = sun.position.clone().normalize();
  function update(eye, active, night) {
    if (!active || night) {
      uniforms.shadowOn.value = 0;
      return;
    }
    if (!dirty && previous.distanceToSquared(eye) < 85) {
      uniforms.shadowOn.value = 1;
      return;
    }
    far ??= depthPass(3072, 612);
    near ??= depthPass(1536, 48);
    const old = gl.getRenderTarget();
    scene.overrideMaterial = material;
    if (dirty) {
      far.draw(gl, scene, new T.Vector3(0, 22, 0), sunDir);
      dirty = false;
    }
    previous.copy(eye);
    near.draw(gl, scene, eye, sunDir);
    scene.overrideMaterial = null;
    gl.setRenderTarget(old);
    uniforms.sunDepth.value = far.target.depthTexture;
    uniforms.localDepth.value = near.target.depthTexture;
    uniforms.toSun.value = far.vp;
    uniforms.toLocal.value = near.vp;
    uniforms.shadowOn.value = 1;
  }
  return {
    uniforms,
    update,
    reset() {
      dirty = true;
    },
    close() {
      far?.target.dispose();
      near?.target.dispose();
      material.dispose();
    },
  };
}

// Depth reprojection integrates light along the scene's motion relative to the
// camera. The car stays in the local frame while nearby scenery streaks by.
export function optics(gl, scene, cam) {
  const size = new T.Vector2(),
    vp = new T.Matrix4(),
    last = new T.Matrix4();
  const screen = new T.Scene(),
    ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const rt = new T.WebGLRenderTarget(1, 1, { depthTexture: new T.DepthTexture(1, 1), samples: 2 });
  const u = {
    film: { value: rt.texture },
    depth: { value: rt.depthTexture },
    prevFromCurrent: { value: new T.Matrix4() },
    texel: { value: new T.Vector2() },
    ray: { value: new T.Vector2() },
    shutter: { value: 0 },
    ev: { value: 1 },
    roll: { value: 0 },
    grainTime: { value: 0 },
  };
  const quad = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: u,
      depthTest: false,
      depthWrite: false,
      vertexShader: `varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `varying vec2 q;uniform sampler2D film;uniform highp sampler2D depth;
 uniform mat4 prevFromCurrent;uniform vec2 texel;uniform vec2 ray;uniform float shutter,ev,roll,grainTime;
 float rand(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 vec3 fetch(vec2 p){return texture2D(film,p).rgb;}
 // Recover view-space metres from the perspective depth buffer. Evaluate
 // the horizon on both sides of the pixel to darken contact patches.
 vec3 pointAt(vec2 uv,float z){
  float d=.058/(1.-z*(1.-.058/2100.));
  return vec3((uv*2.-1.)*ray,-1.)*d;
 }
 float occlusion(vec2 p,float z,float noise){
   p=(floor(p/texel)+.5)*texel;
   vec3 o=pointAt(p,z);
   vec2 a=p+vec2(texel.x,0.),b=p+vec2(0.,texel.y);
   vec3 n=normalize(cross(pointAt(a,texture2D(depth,a).r)-o,pointAt(b,texture2D(depth,b).r)-o));
   if(o.z<-44.||dot(n,n)<.8)return 1.;
   float r=min(.21,-o.z*.047);
   vec2 rad=r/(-o.z*2.*ray);
   vec2 rot=vec2(cos(noise*6.28),sin(noise*6.28));
   float sum=0.;
   for(int i=0;i<14;i++){
    float scale=(float(i)+2.)/16.;
    vec2 uv=p+floor(rot*rad*scale*scale/texel+.5)*texel;
    vec3 diff=pointAt(uv,texture2D(depth,uv).r)-o;
    float d=length(diff);
    sum+=max(.0,(dot(n,diff)-.0015)/max(.0005,d)-.08)*(1.-smoothstep(r*.33,r*2.,d));
    rot=mat2(-.7374,.6755,-.6755,-.7374)*rot;
   }
   return max(.43,1.-sum*.155);
 }
 void main(){
  vec2 v=q*2.-1.;float r2=dot(v,v);
  vec2 p=.5+.5*v*(.886+.051*r2+.002*r2*r2);
  float z=texture2D(depth,p).r;
  vec4 last=prevFromCurrent*vec4(p*2.-1.,2.*z-1.,1.);
  vec2 delta=.5*last.xy/max(.01,last.w)+.5-p;
  float motion=length(delta);
  // Clamped exposure prevents the first frame after a cut from smearing.
  delta*=min(shutter,.084/max(.00001,motion));
  if(z<.955&&p.y<.205)delta*=.036;
  float contact=occlusion(p,z,rand(gl_FragCoord.xy));
  p+=delta*(p.y-.5)*roll;
  float noise=rand(gl_FragCoord.xy+grainTime);
  vec2 chroma=v*texel*.63*r2;
  vec3 col=fetch(p);
  float weight=1.;
  if(length(delta)>texel.x*.7){
   for(int j=0;j<10;j++){
    float f=(float(j)+noise)*.1-.5;
    vec2 samplePos=p+delta*f;
    vec3 light=fetch(samplePos);
    col+=light*light;weight+=1.;
   }
   vec3 base=fetch(p);col=sqrt(max(vec3(0.),(col-base+base*base)/weight));
  }
  vec3 fringe=vec3(fetch(p+chroma).r,fetch(p).g,fetch(p-chroma).b);
  col=mix(col,fringe,.105);
  float luma=dot(col,vec3(.213,.715,.072));
  vec3 bloom=vec3(0.);
  for(int j=0;j<8;j++){
    float a=float(j)*.785398;
    vec2 shift=vec2(cos(a),sin(a))*texel;
    bloom+=max(fetch(p+shift*3.)-.76,.0)+.45*max(fetch(p+shift*10.)-.8,.0);
  }
  col*=contact;col+=bloom*.062;
  col=mix(vec3(luma),col,1.04);
  col=col*ev*(1.067-.112*r2);
  col=col*(1.23-.19*col)-.048;
  col=vec3(1.01,1.,.973)*col+vec3(.0,.004,.013);
  col+=((noise+rand(gl_FragCoord.yx+31.+grainTime)) - 1.)*(.012+.013*(1.-luma));
  gl_FragColor=vec4(clamp(col,.0,1.),1.);
 }`,
    }),
  );
  quad.frustumCulled = false;
  screen.add(quad);
  let prev = -100,
    view = -1;
  function draw(frame, mode, run, night) {
    if (mode !== 0) {
      view = mode;
      gl.render(scene, cam);
      return;
    }
    gl.getDrawingBufferSize(size);
    if (rt.width !== size.x || rt.height !== size.y) {
      rt.setSize(size.x, size.y);
      u.texel.value.set(1 / size.x, 1 / size.y);
      view = -1;
    }
    cam.updateMatrixWorld();
    vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    const dist = frame.s - prev,
      continuous = view === mode && Math.abs(dist) < 4;
    u.prevFromCurrent.value
      .copy(vp)
      .invert()
      .premultiply(continuous ? last : vp);
    last.copy(vp);
    view = mode;
    prev = frame.s;
    const time = Math.abs(dist) / Math.max(0.1, Math.abs(frame.v));
    u.shutter.value = continuous && time > 0.0001 ? Math.min(0.88, (night ? 0.014 : 0.0075) / time) : 0;
    u.roll.value = 0.42;
    u.grainTime.value = ((frame.t ?? frame.s) * 21.97) % 47;
    u.ray.value.set(1 / cam.projectionMatrix.elements[0], 1 / cam.projectionMatrix.elements[5]);
    const s = frame.s;
    const sat = (x) => Math.max(0, Math.min(1, x));
    const cave = run.alpine ? sat((s - run.bottom - 2) / 21) * sat((run.bottom + 36 - s) / 12) : 0;
    const station = run.alpine ? sat((s - run.length + 20) / 12) : 0;
    u.ev.value = (night ? 1.12 : 1.015) + cave * 0.58 + station * 0.316;
    gl.setRenderTarget(rt);
    gl.render(scene, cam);
    gl.setRenderTarget(null);
    gl.render(screen, ortho);
  }
  return {
    draw,
    dispose() {
      rt.dispose();
      quad.geometry.dispose();
      quad.material.dispose();
    },
  };
}
