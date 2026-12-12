import {
  dayKey,
  weekStart,
  puzzle,
  repairMin,
  repairStart,
  simulate,
  runMap,
  shotScore,
  seeds,
  themes,
  quant,
  validPoints,
} from "./engine.js";

const official = new Map(seeds.map((m) => [m.id, m]));
const dayMs = 86400000;
const maxBody = 6400;
const id = () => crypto.randomUUID().replaceAll("-", "");
const sessionName = "ride_session_v1";
const pattern = /^[a-f0-9]{32}$/;
function reply(body, status = 200, headers = {}) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", ...headers },
  });
}
class GameError extends Error {
  constructor(status, message, extra) {
    super(message);
    this.status = status;
    this.extra = extra;
  }
}
function requireThat(ok, code, message, extra) {
  if (!ok) throw new GameError(code, message, extra);
}
async function digest(s) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function readInput(req) {
  requireThat(req.headers.get("content-type")?.split(";")[0].trim() === "application/json", 415, "需要 JSON 格式");
  requireThat(!(Number(req.headers.get("content-length")) > maxBody), 413, "画稿过大");
  const reader = req.body?.getReader();
  requireThat(reader, 400, "缺少内容");
  let bytes = 0,
    parts = [];
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > maxBody) {
        await reader.cancel();
        throw new GameError(413, "画稿过大");
      }
      parts.push(value);
    }
    const v = JSON.parse(await new Blob(parts).text());
    requireThat(v && typeof v === "object" && !Array.isArray(v), 400, "无效内容");
    return v;
  } catch (e) {
    if (e instanceof GameError) throw e;
    throw new GameError(400, "内容格式有误");
  }
}
async function riderFor(req, db) {
  const session = (req.headers.get("cookie") || "")
    .split(";")
    .map((k) => k.trim())
    .find((k) => k.startsWith(sessionName + "="))
    ?.slice(sessionName.length + 1);
  if (!session || !/^[a-f0-9]{64}$/.test(session)) return null;
  return db
    .prepare("SELECT id, nickname FROM riders WHERE session_hash=?")
    .bind(await digest(session))
    .first();
}
async function limit(db, group, actor, n, period, now) {
  const slot = Math.floor(now / period),
    key = group + "/" + slot + "/" + (await digest(slot + "/" + actor));
  const row = await db
    .prepare(
      `INSERT INTO ride_limits(bucket,expires,used) VALUES(?,?,1)
   ON CONFLICT(bucket) DO UPDATE SET used=used+1 RETURNING used`,
    )
    .bind(key, (slot + 1) * period)
    .first();
  requireThat(row.used <= n, 429, "操作太频繁，请稍后再试");
}
function identity(u) {
  return u ? { name: u.nickname } : null;
}
async function session(req, db, u, now, source) {
  if (u) return reply({ player: identity(u) });
  await limit(db, "join", source, 40, 3600000, now);
  const raw = id() + id(),
    player = id();
  const prefix = [
    "松果",
    "风铃",
    "云端",
    "海盐",
    "夜航",
    "青柠",
    "山谷",
    "月光",
    "雨点",
    "薄荷",
    "星河",
    "乘风",
    "晴空",
    "飞鸟",
    "流星",
    "橘子",
  ][parseInt(player[0], 16)];
  const nickname = prefix + "乘客 " + player.slice(1, 5).toUpperCase();
  await db
    .prepare("INSERT INTO riders(id,session_hash,nickname,created) VALUES(?,?,?,?)")
    .bind(player, await digest(raw), nickname, now)
    .run();
  const secure = new URL(req.url).protocol === "https:" ? "; Secure" : "";
  return reply({ player: { name: nickname } }, 201, {
    "Set-Cookie": sessionName + "=" + raw + "; Path=/api/ride; HttpOnly; SameSite=Lax; Max-Age=31536000" + secure,
  });
}
const accessible = "t.visibility IN ('public','link')";
const statsQuery = `SELECT t.id,t.title,t.theme,t.points,t.visibility,t.created,t.version,
 t.owner IS NULL AS official, t.owner IS ?1 AS mine, p.nickname,
 CASE WHEN src.visibility='public' THEN src.title END AS parent,
 CASE WHEN src.visibility='public' THEN src.id END AS parent_id,
 COALESCE((SELECT SUM(r.rides) FROM rider_tracks r WHERE r.track=t.id),0) AS rides,
 (SELECT COUNT(*) FROM rider_tracks r WHERE r.track=t.id AND r.liked=1) AS stars,
 (SELECT COUNT(*) FROM rider_tracks r WHERE r.track=t.id AND r.liked=1
  AND r.last_finish>=?2 AND r.rider IS NOT t.owner) AS week,
 COALESCE((SELECT r.liked FROM rider_tracks r WHERE r.track=t.id AND r.rider=?1),0) AS liked,
 (SELECT COUNT(*) FROM tracks fork WHERE fork.parent=t.id AND fork.visibility='public') AS remixes
 FROM tracks t LEFT JOIN riders p ON t.owner=p.id LEFT JOIN tracks src ON src.id=t.parent`;
function trackDTO(t) {
  const seed = official.get(t.id);
  return {
    id: t.id,
    name: seed?.name || t.title,
    author: t.nickname || "Silent Star",
    official: !!seed,
    desc: seed?.desc || "",
    theme: seed?.theme || t.theme,
    points: seed?.points || JSON.parse(t.points),
    order: seed?.order ?? t.created,
    mine: !!t.mine,
    private: t.visibility === "link",
    parent: t.parent || "",
    parentId: t.parent_id || "",
    version: t.version,
    remixes: t.remixes,
    rides: t.rides,
    stars: t.stars,
    week: t.week,
    liked: !!t.liked,
  };
}
async function trackById(db, u, now, key) {
  requireThat(typeof key === "string" && (pattern.test(key) || official.has(key)), 404, "找不到这张地图");
  const row = await db
    .prepare(statsQuery + ` WHERE t.id=?3 AND ${accessible}`)
    .bind(u?.id || "", weekStart(now), key)
    .first();
  requireThat(row, 404, "地图已被收回或链接已失效");
  return trackDTO(row);
}
async function catalog(db, u, now, url) {
  const me = u?.id || "",
    cursor = url.searchParams.get("before") || "";
  requireThat(!cursor || /^\d{1,15}:[a-f0-9]{32}$/.test(cursor), 400, "无效的分页位置");
  const [timestamp, uid] = cursor.split(":");
  const week = weekStart(now);
  const fetch = (filter, ...args) => db.prepare(statsQuery + " WHERE " + filter).bind(me, week, ...args);
  const statements = [
    fetch(
      "t.visibility='public' AND t.owner IS NOT NULL AND (t.created,t.id)<(?3,?4) ORDER BY t.created DESC,t.id DESC LIMIT 49",
      cursor ? Number(timestamp) : now + 1,
      uid || "",
    ),
  ];
  if (!cursor) {
    statements.push(
      fetch(
        `${accessible} AND (t.owner IS NULL OR t.owner=?1 OR t.id IN (SELECT track FROM rider_tracks WHERE rider=?1 AND liked=1)) ORDER BY t.created DESC LIMIT 400`,
      ),
    );
    statements.push(
      fetch(
        "t.visibility='public' AND t.id IN (SELECT rt.track FROM rider_tracks rt JOIN tracks x ON rt.track=x.id WHERE rt.liked=1 AND rt.last_finish>=?2 AND rt.rider IS NOT x.owner AND x.visibility='public' GROUP BY rt.track ORDER BY COUNT(*) DESC, rt.track LIMIT 50)",
      ),
    );
    statements.push(
      fetch(
        "t.visibility='public' AND t.id IN (SELECT rt.track FROM rider_tracks rt JOIN tracks x ON rt.track=x.id WHERE rt.liked=1 AND x.visibility='public' GROUP BY rt.track ORDER BY COUNT(*) DESC, rt.track LIMIT 24)",
      ),
    );
  }
  const [recent, ...other] = await db.batch(statements);
  const result = new Map(),
    rows = recent.results;
  for (const list of [rows.slice(0, 48), ...other.map((o) => o.results)])
    for (const row of list) result.set(row.id, trackDTO(row));
  return reply({
    player: identity(u),
    day: dayKey(now),
    tracks: [...result.values()],
    more: rows.length > 48 ? rows[47].created + ":" + rows[47].id : null,
  });
}
async function publish(db, u, now, input, source) {
  const name = typeof input.name === "string" ? input.name.normalize("NFC").trim() : "";
  requireThat(
    /^[\p{L}\p{N}· _！!？?—-]{1,20}$/u.test(name) && /[\p{L}\p{N}]/u.test(name),
    400,
    "地图名请使用 1 至 20 个文字、数字或简单标点",
  );
  requireThat(themes.has(input.theme) && validPoints(input.points), 400, "不支持的风景或轨道数据");
  requireThat(["public", "link"].includes(input.visibility), 400, "请指定分享范围");
  await limit(db, "publish", source, 50, 3600000, now);
  const points = quant(input.points);
  requireThat(
    !seeds.some((m) => m.theme === input.theme && JSON.stringify(m.points) === JSON.stringify(points)),
    409,
    "和现有路线完全相同，请先改动轨道或风景",
  );
  const len = points.reduce(
    (sum, [x, y], i) => (i === 0 ? 0 : sum + Math.hypot((x - points[i - 1][0]) * 68, (y - points[i - 1][1]) * 23)),
    0,
  );
  requireThat(len <= 260 && points.at(-1)[0] - points[0][0] > 0.44, 422, "请从左往右画，轨道长度不超过 260 米");
  const run = simulate(points);
  requireThat(run.ok, 422, "轨道没有通过试乘，调整后再试");
  let parent = null;
  if (input.parentId) {
    const from = await trackById(db, u, now, input.parentId);
    requireThat(!from.private, 403, "仅链接地图不能作为公开改画来源");
    parent = from.id;
  }
  const fingerprint = await digest(JSON.stringify([input.theme, points]));
  const existing = await db
    .prepare(`SELECT id FROM tracks WHERE owner=? AND fingerprint=? AND visibility IN ('public','link')`)
    .bind(u.id, fingerprint)
    .first();
  if (existing) return reply({ track: await trackById(db, u, now, existing.id), duplicate: true });
  const key = id();
  const saved = await db
    .prepare(
      `INSERT OR IGNORE INTO tracks(id,owner,title,theme,points,fingerprint,parent,visibility,created)
 SELECT ?,?,?,?,?,?,?,?,? WHERE (SELECT COUNT(*) FROM tracks WHERE owner=? AND created>?)<12 RETURNING id`,
    )
    .bind(
      key,
      u.id,
      name,
      input.theme,
      JSON.stringify(points),
      fingerprint,
      parent,
      input.visibility,
      now,
      u.id,
      now - dayMs,
    )
    .first();
  requireThat(saved, 429, "24 小时内最多发布 12 张不同地图，请稍后再试");
  return reply({ track: await trackById(db, u, now, key) }, 201);
}

async function favorite(db, u, now, track, liked) {
  await trackById(db, u, now, track);
  await db
    .prepare(
      `INSERT INTO rider_tracks (rider,track,liked,updated) VALUES (?,?,?,?)
  ON CONFLICT(rider,track) DO UPDATE SET liked=excluded.liked,updated=excluded.updated`,
    )
    .bind(u.id, track, +liked, now)
    .run();
  return reply({ track: await trackById(db, u, now, track) });
}
async function withdraw(db, u, now, track) {
  requireThat(pattern.test(track), 404, "找不到这张地图");
  const result = await db
    .prepare(
      `UPDATE tracks SET visibility='removed',points=NULL,title='已收回'
  WHERE id=? AND owner=? RETURNING id`,
    )
    .bind(track, u.id)
    .first();
  requireThat(result, 404, "找不到你发布的地图");
  return reply({ removed: true });
}
async function report(db, u, now, key, input) {
  const t = await trackById(db, u, now, key);
  requireThat(
    !t.mine && !t.official && ["title", "drawing", "copy", "other"].includes(input.reason),
    400,
    "无效的反馈类型",
  );
  await db
    .prepare("INSERT OR IGNORE INTO reports(track,rider,reason,created) VALUES(?,?,?,?)")
    .bind(t.id, u.id, input.reason, now)
    .run();
  return reply({ reported: true });
}
async function openRun(db, u, now, input) {
  const mode = input.mode;
  requireThat(["fix", "free", "photo"].includes(mode), 400, "未知玩法");
  const fix = mode === "fix";
  let track = null,
    day = null,
    height = null;
  if (fix) {
    day = dayKey(now);
    height = input.height;
    requireThat(input.day === day, 409, "今天的题目已更新，请刷新");
    requireThat(Number.isInteger(height) && height >= repairMin && height <= repairStart, 400, "坡高超出范围");
  } else {
    track = await trackById(db, u, now, input.id);
  }
  const run = fix ? simulate(puzzle(height, day).points) : runMap(track);
  requireThat(run.ok, 422, "轨道未通车，继续试修吧");
  requireThat(mode !== "photo" || run.photo, 422, "这张图用时太短，不能参加抓拍");
  const ticket = id(),
    duration = Math.round(run.duration * 1000);
  await db.batch([
    db
      .prepare("DELETE FROM attempts WHERE id IN (SELECT id FROM attempts WHERE started<? LIMIT 24)")
      .bind(now - dayMs),
    db
      .prepare(
        "DELETE FROM ride_limits WHERE bucket IN (SELECT bucket FROM ride_limits WHERE expires<=? LIMIT 24)",
      )
      .bind(now),
    db
      .prepare("INSERT INTO attempts(id,rider,track,mode,puzzle,height,duration,started) VALUES(?,?,?,?,?,?,?,?)")
      .bind(ticket, u.id, track?.id || null, mode, day, height, duration, now),
  ]);
  return reply({ attempt: ticket, duration }, 201);
}
// Only the first successful batch for an attempt may add a ride or update a record.
async function finishRun(db, u, now, key, input) {
  requireThat(pattern.test(key), 404, "没有这次乘坐记录");
  const run = await db.prepare("SELECT * FROM attempts WHERE id=? AND rider=?").bind(key, u.id).first();
  requireThat(run, 404, "乘坐记录不存在或已过期");
  if (run.receipt) return reply({ score: run.score, duplicate: true });
  const elapsed = now - run.started;
  requireThat(elapsed >= run.duration - 350, 409, "尚未到达终点");
  requireThat(elapsed <= (run.mode === "free" ? 600000 : run.duration + 45000), 409, "本次乘坐已过期");
  let score = 0,
    section = "";
  if (run.mode === "fix") {
    score = run.height;
    section = "fix/" + run.puzzle;
  } else {
    const track = await trackById(db, u, now, run.track);
    if (run.mode === "photo") {
      const shots = input.shots;
      const targets = runMap(track).targets;
      requireThat(
        Array.isArray(shots) &&
          shots.length === 3 &&
          shots.every(
            (v, i) =>
              v === null ||
              (Number.isInteger(v) &&
                v >= 0 &&
                v <= run.duration &&
                Math.abs(v - Math.round(targets[i] * 1000)) <= 850),
          ),
        400,
        "快门时间不符合本图规则",
      );
      score = shots.reduce((n, t, i) => n + (t === null ? 0 : shotScore(t / 1000 - targets[i])), 0);
      if (score > 0) section = "photo/" + run.track;
    }
  }
  const receipt = id();
  const ops = [
    db
      .prepare(
        `UPDATE attempts SET receipt=?,finished=?,score=?
   WHERE id=? AND rider=? AND receipt IS NULL AND
   (track IS NULL OR EXISTS (SELECT 1 FROM tracks t WHERE t.id=attempts.track AND ${accessible})) RETURNING id`,
      )
      .bind(receipt, now, score, key, u.id),
  ];
  if (run.track) {
    ops.push(
      db
        .prepare(
          `INSERT INTO rider_tracks(rider,track,rides,last_finish,updated)
   SELECT rider,track,1,?,? FROM attempts WHERE id=? AND receipt=?
   ON CONFLICT(rider,track) DO UPDATE SET rides=rides+1,last_finish=excluded.last_finish,updated=excluded.updated`,
        )
        .bind(now, now, key, receipt),
    );
  }
  if (section) {
    ops.push(
      db
        .prepare(
          `INSERT INTO records(section,rider,score,at)
   SELECT ?,rider,score,? FROM attempts WHERE id=? AND receipt=?
   ON CONFLICT(section,rider) DO UPDATE SET score=excluded.score,at=excluded.at WHERE excluded.score>records.score`,
        )
        .bind(section, now, key, receipt),
    );
  }
  const [result] = await db.batch(ops);
  if (!result.results?.length) {
    const saved = await db
      .prepare("SELECT score,receipt FROM attempts WHERE id=? AND rider=?")
      .bind(key, u.id)
      .first();
    requireThat(saved?.receipt, 409, "这张地图已不可用");
    return reply({ score: saved.score, duplicate: true });
  }
  return reply({ score, duplicate: false });
}
async function standings(db, u, now, url) {
  const mode = url.searchParams.get("mode");
  requireThat(["fix", "photo"].includes(mode), 400, "请选择修轨或抓拍");
  const fix = mode === "fix",
    day = dayKey(now);
  let section = "fix/" + day;
  if (!fix) {
    const track = await trackById(db, u, now, url.searchParams.get("id"));
    section = "photo/" + track.id;
  }
  const me = u?.id || "";
  const [top, mine] = await db.batch([
    db
      .prepare(
        `SELECT p.nickname AS name,r.score AS value,r.rider=? AS mine,
    RANK() OVER (ORDER BY r.score DESC) AS rank FROM records r JOIN riders p ON p.id=r.rider
    WHERE r.section=? ORDER BY r.score DESC,r.at,r.rider LIMIT 50`,
      )
      .bind(me, section),
    db
      .prepare(
        `SELECT score AS value,1+(SELECT COUNT(*) FROM records r WHERE r.section=?1 AND r.score>records.score) AS rank
    FROM records WHERE section=?1 AND rider=?2`,
      )
      .bind(section, me),
  ]);
  const own = mine.results[0];
  const rows = top.results;
  if (own && !rows.some((r) => r.mine)) rows.push({ ...own, mine: 1 });
  // For a one-dimensional puzzle, the next tenth being impassable proves the current height is maximal.
  const hidden = fix && (!own || (own.value < repairStart && simulate(puzzle(own.value + 1, day).points).ok));
  return reply({
    day,
    hidden,
    rows: rows.map((r) => ({
      name: r.mine ? "你" : r.name,
      value: hidden && !r.mine ? null : r.value,
      rank: r.rank,
      mine: !!r.mine,
    })),
  });
}
export async function handleRide(request, db, now = Date.now()) {
  const url = new URL(request.url),
    path = url.pathname.replace(/^\/api\/ride\/?/, "").replace(/\/$/, "");
  const { method } = request;
  if (!db) return reply({ error: "地图社区暂未连接，仍可本机游玩和分享地图码" }, 503);
  try {
    const write = method !== "GET";
    let input = {};
    if (write) {
      requireThat(["POST", "DELETE", "PUT"].includes(method), 405, "不支持此方法");
      requireThat(request.headers.get("origin") === url.origin, 403, "操作来源不符");
      if (method === "POST") input = await readInput(request);
    }
    const u = await riderFor(request, db);
    const source = request.headers.get("CF-Connecting-IP") || "local";
    const [route, key, op, ...tail] = path.split("/");
    requireThat(!tail.length, 404, "找不到这个地址");
    if (!write) {
      if (path === "catalog") return await catalog(db, u, now, url);
      if (path === "boards") return await standings(db, u, now, url);
      if (route === "tracks" && key && !op) return reply({ track: await trackById(db, u, now, key) });
    } else {
      if (path === "session" && method === "POST") return await session(request, db, u, now, source);
      requireThat(u, 401, "需要启用本网站的游戏存档 Cookie");
      await limit(db, "write", u.id, 90, 60000, now);
      if (path === "tracks" && method === "POST") return await publish(db, u, now, input, source);
      if (route === "tracks" && key && method === "DELETE" && !op) return await withdraw(db, u, now, key);
      if (route === "tracks" && key && op === "report" && method === "POST")
        return await report(db, u, now, key, input);
      if (route === "favorites" && key && !op && ["PUT", "DELETE"].includes(method))
        return await favorite(db, u, now, key, method === "PUT");
      if (path === "runs" && method === "POST") return await openRun(db, u, now, input);
      if (route === "runs" && op === "finish" && method === "POST") return await finishRun(db, u, now, key, input);
    }
    throw new GameError(404, "找不到这个地址");
  } catch (e) {
    if (e instanceof GameError) return reply({ error: e.message, ...e.extra }, e.status);
    console.error("ride storage error", method, e?.name || "Error");
    return reply({ error: "地图社区暂时不可用，请稍后重试" }, 503);
  }
}
