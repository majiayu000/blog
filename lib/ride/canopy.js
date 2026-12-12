import * as T from "three";
import { rng } from "./engine.js";

// Near the train, a top-down view needs real radial branch whorls. Each tier
// carries a needle mask in polar coordinates and a different rotation.
export function canopy(scene, max, dark, haze, fog, needles) {
  const pos = [],
    uv = [],
    shade = [],
    segments = 12;
  for (let k = 0; k < 7; k++) {
    const y = 1 - k * 0.11,
      w = 0.117 + k * 0.026;
    for (let i = 0; i < segments; i++) {
      pos.push(0, y, 0);
      uv.push(0.5, 0.5);
      shade.push(1.11 - k * 0.06);
      for (const a of [i, i + 1]) {
        const az = (a * Math.PI * 2) / segments;
        const x = Math.cos(az),
          z = Math.sin(az),
          rot = az + k * 0.89;
        pos.push(x * w, y - 0.2 - 0.012 * k + Math.sin(az * 4 + k) * 0.024, z * w);
        uv.push(0.5 + Math.cos(rot) * 0.5, 0.5 + Math.sin(rot) * 0.5);
        shade.push(0.9 - k * 0.044 + 0.29 * x + 0.15 * z);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geometry.setAttribute("brightness", new T.Float32BufferAttribute(shade, 1));
  const mesh = new T.InstancedMesh(
    geometry,
    new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: { dark, haze, needles: { value: needles } },
      vertexShader: `attribute float brightness; varying float depth,k;varying vec2 tc;
  void main(){tc=uv;
    vec4 mv=viewMatrix*instanceMatrix*vec4(position,1.);
    depth=-mv.z;
    k=brightness*(.82+.39*fract(instanceMatrix[3].x*3.31));
    gl_Position=projectionMatrix*mv;
  }`,
      fragmentShader:
        fog +
        `uniform sampler2D needles; varying float k;varying vec2 tc;
   void main(){
    vec4 data=texture2D(needles,tc,-.44);
    if(data.a<.28)discard;
    gl_FragColor=vec4(atmosphere(data.rgb*k*vec3(.83,.98,1.05)),1.);
   }`,
    }),
    max,
  );
  const trunk = new T.InstancedMesh(
    new T.CylinderGeometry(0.02, 0.11, 1, 5),
    new T.MeshBasicMaterial({ color: 0x433928 }),
    max,
  );
  const matrix = new T.Matrix4(),
    scale = new T.Vector3();
  mesh.frustumCulled = trunk.frustumCulled = false;
  scene.add(mesh, trunk);
  return {
    reset() {
      mesh.count = trunk.count = 0;
    },
    add(x, y, z, h, angle) {
      mesh.setMatrixAt(
        mesh.count++,
        matrix
          .makeRotationY(angle)
          .scale(scale.set(h, h, h))
          .setPosition(x, y, z),
      );
      trunk.setMatrixAt(trunk.count++, matrix.makeScale(1, h * 0.91, 1).setPosition(x, y + h * 0.4, z));
    },
    commit() {
      mesh.instanceMatrix.needsUpdate = trunk.instanceMatrix.needsUpdate = true;
    },
  };
}
