// Loopback only. The production route binds the same handler to Cloudflare D1.
import { Database } from "bun:sqlite";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { homedir } from "node:os";
import { handleRide } from "../lib/ride/server.js";
import { localBinding } from "../lib/ride/sqlite.js";

const root = resolve(import.meta.dir, "..");
const storage = process.env.RIDE_DATA_DIR || resolve(homedir(), ".local/share/draw-your-ride");
mkdirSync(storage, { recursive: true, mode: 0o700 });
const db = new Database(resolve(storage, "community.sqlite"), { create: true });
db.exec("PRAGMA busy_timeout=3000; PRAGMA journal_mode=WAL;");
db.exec(readFileSync(resolve(root, "migrations/ride/0001_community.sql"), "utf8"));
const binding = localBinding(db);
const base = "/posts/draw-your-ride/";
const files = new Map(
  ["", "cover.jpg", "play/", "play/community.css", "play/game.js"].map((name) => [
    base + name,
    resolve(root, "src/posts/draw-your-ride", name.endsWith("/") || !name ? name + "index.html" : name),
  ]),
);
// Assemble from static assets only, without cookies, session data or saved rides.
function offlineShell() {
  const read = (name) => readFileSync(files.get(base + "play/" + name), "utf8");
  return read("")
    .replace('<html lang="zh-CN">', '<html lang="zh-CN" data-start="">')
    .replace(/<link rel="stylesheet"[^>]*>/, () => "<style>" + read("community.css") + "</style>")
    .replace(/<script defer src="game.js[^>]*><\/script>/, "")
    .replace(
      "</body>",
      () => "<script>" + read("game.js").replace(/<\/script/gi, "<\\/script") + "</script></body>",
    );
}
const port = Number(process.env.RIDE_PORT || 18786);
const server = Bun.serve({
  hostname: "127.0.0.1",
  port,
  fetch(request) {
    const url = new URL(request.url);
    if (request.headers.get("host") !== "127.0.0.1:" + port) return new Response("Unknown host", { status: 403 });
    if (url.pathname.startsWith("/api/ride/")) return handleRide(request, binding);
    if (url.pathname === "/") return Response.redirect(new URL(base + "play/", url));
    if (url.pathname === "/ride-local-shell")
      return new Response(offlineShell(), {
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    if (url.pathname === "/ride-local-health") return Response.json({ game: "draw-your-ride", version: 2 });
    const filename = files.get(url.pathname);
    if (!filename || !["GET", "HEAD"].includes(request.method)) return new Response("Not found", { status: 404 });
    if (url.pathname === base + "play/")
      return new Response(
        readFileSync(filename, "utf8").replace('<html lang="zh-CN">', '<html lang="zh-CN" data-local>'),
        { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" } },
      );
    return new Response(Bun.file(filename), {
      headers: { "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff" },
    });
  },
});
console.log("手绘过山车 · 本地游戏 " + server.url + "posts/draw-your-ride/play/");
