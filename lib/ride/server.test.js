import { localBinding } from "./sqlite.js";
import { afterEach, beforeEach, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import { readFileSync } from "node:fs";
import { dayKey, highest, puzzle, seeds, simulate, weekStart } from "./engine.js";
import { handleRide } from "./server.js";

const origin = "https://game.test";
let db, raw, now;
// Exercise the actual SQL, including D1-style atomic batches, without any cloud account.
beforeEach(() => {
  now = Date.parse("2026-12-12T13:00:00Z");
  raw = new Database(":memory:");
  const schema = readFileSync(new URL("../../migrations/ride/0001_community.sql", import.meta.url), "utf8");
  raw.exec(schema);
  raw.exec(schema);
  db = localBinding(raw);
});
afterEach(() => raw.close());
function player() {
  let cookie = "";
  return async function call(path, method = "GET", data, expected = 200) {
    const rsp = await handleRide(
      new Request(origin + "/api/ride/" + path, {
        method,
        headers: { Origin: origin, "Content-Type": "application/json", Cookie: cookie },
        body: data !== undefined ? JSON.stringify(data) : undefined,
      }),
      db,
      now,
    );
    if (rsp.headers.has("Set-Cookie")) {
      const header = rsp.headers.get("Set-Cookie");
      expect(header.includes("HttpOnly") && header.includes("Secure") && header.includes("SameSite=Lax")).toBe(
        true,
      );
      cookie = header.split(";")[0];
    }
    expect(rsp.status).toBe(expected);
    expect(rsp.headers.get("Cache-Control")).toBe("private, no-store");
    return rsp.json();
  };
}
async function join() {
  const call = player();
  const { player: p } = await call("session", "POST", {}, 201);
  expect(p.name).toBeTruthy();
  return call;
}
function payload(overrides = {}) {
  const m = seeds.find((t) => t.id === "moss");
  return {
    name: "海风列车",
    points: m.points,
    theme: "sunset",
    visibility: "public",
    parentId: m.id,
    ...overrides,
  };
}
async function trip(p, key, mode = "free") {
  const open = await p("runs", "POST", { mode, id: key }, 201);
  now += open.duration + 5;
  return p("runs/" + open.attempt + "/finish", "POST", { score: 9999 });
}

test("a missing binding and malformed or cross-origin writes fail clearly", async () => {
  const req = new Request(origin + "/api/ride/catalog");
  expect((await handleRide(req, undefined)).status).toBe(503);
  const post = (headers, body) =>
    handleRide(new Request(origin + "/api/ride/session", { method: "POST", headers, body }), db, now);
  expect((await post({ Origin: "https://other.test" }, "{}")).status).toBe(403);
  expect((await post({ Origin: origin }, "{}")).status).toBe(415);
  const headers = { Origin: origin, "Content-Type": "application/json" };
  expect((await post(headers, "x")).status).toBe(400);
  expect((await post(headers, "x".repeat(6500))).status).toBe(413);
  const guest = player();
  await guest("tracks", "POST", payload(), 401);
  const catalog = await guest("catalog");
  expect(catalog.tracks.length).toBe(seeds.length);
  expect(catalog.tracks.every((t) => t.official && !t.mine && !t.liked && !t.stars && !t.rides)).toBe(true);
  expect(raw.query("SELECT COUNT(*) AS n FROM riders").get().n).toBe(0);
});

test("published routes can be shared, but another visitor cannot retract them", async () => {
  const owner = await join(),
    guest = player(),
    visitor = await join();
  const { track: t } = await owner("tracks", "POST", payload(), 201);
  expect(t.mine).toBe(true);
  expect(t.parentId).toBe("moss");
  expect((await owner("tracks", "POST", payload())).duplicate).toBe(true);
  const remote = (await guest("tracks/" + t.id)).track;
  expect(remote.points).toEqual(t.points);
  expect(remote.mine).toBe(false);
  expect(remote.author).toBe(t.author);
  expect(remote.owner).toBeUndefined();
  await visitor("tracks/" + t.id, "DELETE", undefined, 404);
  const { track: remix } = await visitor(
    "tracks",
    "POST",
    payload({ name: "星夜新线", parentId: t.id, theme: "night" }),
    201,
  );
  expect(remix.parent).toBe(t.name);
  expect((await owner("tracks/" + t.id)).track.remixes).toBe(1);
  const open = await visitor("runs", "POST", { id: t.id, mode: "free" }, 201);
  await visitor("tracks/" + t.id + "/report", "POST", { reason: "copy" });
  await visitor("tracks/" + t.id + "/report", "POST", { reason: "copy" });
  expect(raw.query("SELECT COUNT(*) AS n FROM reports").get().n).toBe(1);
  await owner("tracks/" + t.id, "DELETE");
  await guest("tracks/" + t.id, "GET", undefined, 404);
  expect((await guest("catalog")).tracks.some((x) => x.id === t.id)).toBe(false);
  expect((await guest("tracks/" + remix.id)).track.parent).toBe("");
  now += open.duration;
  await visitor("runs/" + open.attempt + "/finish", "POST", {}, 404);
});

test("link-only maps stay out of discovery, including votes and derivatives", async () => {
  const a = await join(),
    b = await join(),
    guest = player();
  const { track: t } = await a("tracks", "POST", payload({ visibility: "link" }), 201);
  expect((await guest("tracks/" + t.id)).track.private).toBe(true);
  await b("favorites/" + t.id, "PUT");
  await trip(b, t.id);
  expect((await b("catalog")).tracks.some((k) => k.id === t.id && k.liked)).toBe(true);
  expect((await guest("catalog")).tracks.some((k) => k.id === t.id)).toBe(false);
  await b("tracks", "POST", payload({ parentId: t.id }), 403);
});

test("the weekly vote needs a finish and a star in either order, once per non-owner", async () => {
  const a = await join(),
    b = await join();
  const { track: t } = await a("tracks", "POST", payload(), 201);
  const stat = async () => (await a("tracks/" + t.id)).track;
  await a("favorites/" + t.id, "PUT");
  await trip(a, t.id);
  expect((await stat()).week).toBe(0);
  await b("favorites/" + t.id, "PUT");
  await b("favorites/" + t.id, "PUT");
  expect((await stat()).stars).toBe(2);
  expect((await stat()).week).toBe(0);
  await trip(b, t.id);
  await trip(b, t.id);
  expect((await stat()).week).toBe(1);
  expect((await stat()).rides).toBe(3);
  await b("favorites/" + t.id, "DELETE");
  expect((await stat()).week).toBe(0);
  await b("favorites/" + t.id, "PUT");
  expect((await stat()).week).toBe(1);
  now = weekStart(now) + 7 * 86400000;
  expect((await stat()).week).toBe(0);
});

test("server validates the track, title, launch and elapsed time, and recomputes shots", async () => {
  const p = await join(),
    q = await join();
  for (const v of [{ name: "<script>" }, { points: [[0.2, 0.2]] }, { theme: "bad" }, { visibility: "unlisted" }]) {
    await p("tracks", "POST", payload(v), 400);
  }
  await p("tracks", "POST", payload({ points: puzzle().points }), 422);
  const run = await p("runs", "POST", { id: "star", mode: "photo" }, 201),
    path = "runs/" + run.attempt + "/finish";
  const times = simulate(seeds.find((t) => t.id === "star").points).targets.map((t) => Math.round(t * 1000));
  await p(path, "POST", { shots: times }, 409);
  now += run.duration;
  await q(path, "POST", { shots: times }, 404);
  await p(path, "POST", { shots: [100, 200, 300] }, 400);
  await p(path, "POST", { score: 3000 }, 400);
  const answer = await p(path, "POST", { score: 0, shots: [times[0], times[1] - 170, times[2] + 425] });
  expect(answer.score).toBe(2300);
  const duplicate = await p(path, "POST", { shots: times });
  expect(duplicate.duplicate).toBe(true);
  expect(duplicate.score).toBe(2300);
  const second = await p("runs", "POST", { id: "star", mode: "photo" }, 201);
  now += second.duration;
  await p("runs/" + second.attempt + "/finish", "POST", { shots: [null, null, null] });
  const board = await p("boards?mode=photo&id=star");
  expect(board.rows.map((r) => r.value)).toEqual([2300]);
  expect((await q("boards?mode=photo&id=star")).rows[0].mine).toBe(false);
  expect((await p("boards?mode=photo&id=island")).rows.length).toBe(0);
  expect((await p("tracks/star")).track.rides).toBe(2);
});

test("daily repair locks the date, suppresses spoilers, and shares tied ranks", async () => {
  const p = await join(),
    q = await join(),
    guest = player();
  const day = dayKey(now),
    height = highest(day),
    input = { mode: "fix", day, height };
  await p("runs", "POST", { ...input, day: "2026-12-01" }, 409);
  await p("runs", "POST", { ...input, height: 245 }, 422);
  await p("runs", "POST", { ...input, height: 244.5 }, 400);
  for (const user of [p, q]) {
    const open = await user("runs", "POST", input, 201);
    now += open.duration;
    const result = await user("runs/" + open.attempt + "/finish", "POST", { height: 245 });
    expect(result.score).toBe(height);
  }
  expect((await p("boards?mode=fix")).rows.map((r) => r.rank)).toEqual([1, 1]);
  expect((await p("boards?mode=fix")).rows.map((r) => r.value)).toEqual([height, height]);
  expect((await guest("boards?mode=fix")).rows.map((r) => r.value)).toEqual([null, null]);
  now += 86400000;
  expect((await guest("boards?mode=fix")).rows).toHaveLength(0);
});
