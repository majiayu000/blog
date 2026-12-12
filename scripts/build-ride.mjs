// Keep the same deployable path and include the Three.js license in the standalone browser bundle.
import { resolve } from "node:path";
import { seeds, runMap } from "../lib/ride/engine.js";
// Built-in cards should not each allocate a full physics replay on gallery entry.
const previews = Object.fromEntries(
  seeds.map((m) => {
    const { id } = m;
    const { peak, loops, duration, photo, top } = runMap(m);
    return [id, { peak, loops, duration, photo, top }];
  }),
);
const root = resolve(import.meta.dirname, "..");
const textures = {};
for (const name of [
  "alps",
  "ground",
  "stone",
  "pineTexture",
  "branches",
  "basin",
  "needles",
  "wear",
  "cast",
  "stains",
  "tread",
  "roof",
  "enamel",
  "earth",
  "workshop",
]) {
  const bytes = await Bun.file(resolve(root, "lib/ride/assets/" + name + ".webp")).arrayBuffer();
  textures[name] = "data:image/webp;base64," + Buffer.from(bytes).toString("base64");
}
const result = await Bun.build({
  entrypoints: [resolve(root, "lib/ride/app.js")],
  define: { __RIDE_TEXTURES__: JSON.stringify(textures), __RIDE_PREVIEWS__: JSON.stringify(previews) },
  minify: true,
  format: "iife",
  target: "browser",
  throw: false,
});
if (!result.success) throw new AggregateError(result.logs, "Failed to build draw-your-ride");
const license = await Bun.file(resolve(root, "node_modules/three/LICENSE")).text();
const script = (await result.outputs[0].text()).replace(/[ \t]+$/gm, "");
await Bun.write(
  resolve(root, "src/posts/draw-your-ride/play/game.js"),
  "/*! Three.js\n" + license.trim() + "\n*/\n" + script,
);
