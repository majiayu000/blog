// No account token or client-supplied scores in localStorage. The server assigns an HttpOnly session.
let player = null,
  opening = null;
export const playerName = () => player?.name || "";
export function knownPlayer(value) {
  player = value;
}
async function request(path, method = "GET", body) {
  if (location.protocol === "file:") throw new Error("离线文件不连接社区");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const result = await fetch("/api/ride/" + path, {
      method,
      signal: controller.signal,
      credentials: "same-origin",
      cache: "no-store",
      ...(body !== undefined
        ? { body: JSON.stringify(body), headers: { "Content-Type": "application/json" } }
        : {}),
    });
    const payload = await result.json().catch(() => null);
    if (!result.ok || !payload)
      throw Object.assign(new Error(payload?.error || "地图社区没有响应"), { status: result.status });
    return payload;
  } catch (error) {
    if (!error.status) throw new Error("网络暂时不可用，仍可本机游玩");
    throw error;
  } finally {
    clearTimeout(timer);
  }
}
async function ensurePlayer() {
  if (player) return;
  opening ??= request("session", "POST", {})
    .then((r) => knownPlayer(r.player))
    .finally(() => (opening = null));
  await opening;
}
export const read = (path) => request(path);
export async function write(path, body = {}, method = "POST") {
  await ensurePlayer();
  try {
    return await request(path, method, method === "POST" ? body : undefined);
  } catch (error) {
    if (error.status === 401) player = null;
    throw error;
  }
}
