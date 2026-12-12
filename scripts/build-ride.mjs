// Keep the same deployable path and include the Three.js license in the standalone browser bundle.
import { resolve } from "node:path";
const root = resolve(import.meta.dirname, "..");
const result = await Bun.build({
  entrypoints: [resolve(root, "lib/ride/app.js")],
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
