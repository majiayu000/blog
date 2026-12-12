import {
  seeds,
  flagship,
  runMap,
  simulate,
  shotScore,
  pack,
  unpack,
  dayKey,
  highest,
  puzzle,
  repairStart,
  repairIndex,
  repairMin,
  quant,
  clamp,
} from "./engine.js";
import { poster, palette, palettes } from "./art.js";
import { icon as I, escape as esc, avatar, fmt } from "./ui.js";
import { world } from "./world.js";
import { read, write, knownPlayer, playerName } from "./network.js";
import { rideAudio } from "./sound.js";
import { createIsland, tone as sound, prefs, toggleSound } from "./island.js";
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const root = $("#app"),
  nav = $("#nav"),
  foot = $("#foot"),
  modal = $("#modal"),
  riding = $("#riding");
const offline = location.protocol === "file:";
const local = location.hostname === "127.0.0.1" && document.documentElement.hasAttribute("data-local");
const openingRoute = document.documentElement.dataset.start || "";
if (offline) document.documentElement.dataset.start = "";
const portableShell = offline ? "<!doctype html>\n" + document.documentElement.outerHTML : null;
const key = "silentstar.ride.v2";
const empty = { favorites: [], pending: {}, imports: [], tickets: [], photos: {}, repairs: {}, draft: null };
const catalog = new Map(seeds.map((m) => [m.id, { ...m }]));
let connection = "loading",
  more = null,
  refreshing = null,
  revision = 0;
const standingsCache = new Map(),
  pendingStars = new Set();
let storeOK = true,
  data = empty;
try {
  data = { ...empty, ...JSON.parse(localStorage.getItem(key) || "{}") };
} catch {
  storeOK = false;
}
let toastTimer;
function notify(message) {
  clearTimeout(toastTimer);
  if (modal.open) {
    let box = modal.querySelector(".dialogNotice");
    if (!box) {
      box = document.createElement("span");
      box.setAttribute("role", "status");
      box.className = "dialogNotice";
      modal.append(box);
    }
    box.textContent = message;
    toastTimer = setTimeout(() => box.remove(), 3000);
    return;
  }
  $("#note").textContent = message;
  $("#note").classList.add("show");
  toastTimer = setTimeout(() => $("#note").classList.remove("show"), 2700);
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    storeOK = true;
  } catch {
    storeOK = false;
    notify("无法写入本机存档，此次修改只在当前页面有效");
  }
}
let page = "home",
  sort = "popular",
  query = "",
  tag = "all",
  heroIndex = 0,
  category = "stars",
  board = "week",
  focusId = "sky";
let incoming = null,
  session = null,
  editor = null,
  modalMap = null,
  lastResult = null,
  challenge = null,
  repairDay = dayKey();

const cache = new Map();
const inputKeys = new WeakMap();
function runFor(m) {
  if (m.id === "summit") return runMap(m);
  // Editing replaces the point array at each completed stroke.
  let key = inputKeys.get(m.points);
  if (!key) {
    key = JSON.stringify(m.points);
    inputKeys.set(m.points, key);
  }
  if (!cache.has(key)) {
    if (cache.size > 30) cache.delete(cache.keys().next().value);
    cache.set(key, simulate(m.points));
  }
  return cache.get(key);
}
const builtIns = __RIDE_PREVIEWS__;
const summaries = new WeakMap();
function summary(m) {
  if (m.official && builtIns[m.id]) return builtIns[m.id];
  if (!summaries.has(m)) {
    const { peak, loops, duration, photo, top } = runFor(m);
    summaries.set(m, { peak, loops, duration, photo, top });
  }
  return summaries.get(m);
}
const maps = () => [...catalog.values(), ...data.imports];
const publicMaps = () => [...catalog.values()].filter((m) => !m.private);
const byId = (id) => (id === "help" ? incoming : catalog.get(id) || data.imports.find((m) => m.id === id));
const liked = (m) => data.favorites.includes(m.id);
const starCount = (m) => m.stars;
const weekly = (m) => m.week;
const rides = (m) => m.rides;
const liveMap = (m) => !offline && !!m && !m.imported && !m.repair && m.id !== "draft";
function receive(m) {
  catalog.set(m.id, m);
  const want = data.pending[m.id] ?? m.liked;
  if (want && !data.favorites.includes(m.id)) data.favorites.unshift(m.id);
  else if (!want) data.favorites = data.favorites.filter((k) => k !== m.id);
}
function refreshCatalog(append = false) {
  if (offline) {
    connection = "offline";
    refreshBadge();
    return;
  }
  if (refreshing) return refreshing;
  const since = revision;
  refreshing = read("catalog" + (append && more ? "?before=" + encodeURIComponent(more) : ""))
    .then((r) => {
      connection = "online";
      if (r.player) knownPlayer(r.player);
      if (since !== revision) {
        setTimeout(() => refreshCatalog(), 0);
        return;
      }
      more = r.more;
      const returned = new Set(r.tracks.map((t) => t.id));
      if (!append)
        for (const [id, t] of catalog)
          if (
            !t.official &&
            !returned.has(id) &&
            (!more || t.mine || t.liked) &&
            !(modal.open && modalMap?.id === id) &&
            !data.pending[id]
          )
            catalog.delete(id);
      for (const t of r.tracks) receive(t);
      if (page === "home" && !session) {
        const current = byId(picks[heroIndex]),
          btn = $(".heroBtns .fav");
        if (btn) btn.outerHTML = favButton(current);
      }
      save();
      if (!session && ["home", "mine", "board"].includes(page)) {
        if (page === "home") {
          gallery();
          refreshBadge();
        } else render();
      }
      for (const id of Object.keys(data.pending))
        if (byId(id) && !pendingStars.has(id)) uploadStar(byId(id), true);
    })
    .catch(() => {
      connection = "offline";
      refreshBadge();
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}
function refreshBadge() {
  const el = $("#network");
  if (el) {
    el.textContent = connection === "online" ? "刷新地图" : connection === "offline" ? "离线 · 重试" : "正在连接";
    el.classList.toggle("offline", connection === "offline");
  }
  const footer = $("#playerTag");
  if (footer)
    footer.textContent =
      connection === "offline" ? "社区暂不可用 · 可本机试乘" : playerName() || "匿名游玩 · 无需注册";
}
const b = (action, content, cls = "", extra = "") =>
  `<button type="button" class="${cls}" data-a="${action}" ${extra}>${content}</button>`;
const idAttr = (m) => `data-id="${m.id}"`;
const act = (a, m, text, cls = "", attr = "") => b(a, text, cls, idAttr(m) + " " + attr);
const named = (name) => `aria-label="${esc(name)}" title="${esc(name)}"`;
const closeB = () => b("close", I("x", 21), "circle close", named("关闭"));
const canvas = (m, kind = "small") =>
  `<canvas class="art" data-art="${m.id}" data-kind="${kind}" aria-label="${esc(m.name)}的轨道插画" role="img"></canvas>`;
const tabs = (a, options, value) =>
  options
    .map(([k, t]) => b(a, t, value === k ? "sel" : "", `data-val="${k}" aria-pressed="${value === k}"`))
    .join("");
const emptyPane = (title, desc, action, label, ic = "ticket") =>
  `<section class="empty"><div>${I(ic, 32)}</div><h3>${title}</h3><p>${desc}</p>${action ? b(action, label, "btn primary") : ""}</section>`;
function favButton(m, compact = false) {
  return act(
    "fav",
    m,
    I("star", compact ? 20 : 19, liked(m)) + (compact ? "" : `<span>${liked(m) ? "已收藏" : "收藏"}</span>`),
    `${compact ? "circle favbtn" : "btn light"} fav ${liked(m) ? "on" : ""}`,
    `aria-pressed="${liked(m)}" ${named((liked(m) ? "取消收藏" : "收藏") + "《" + m.name + "》")}`,
  );
}
const shareButton = (m) => act("share", m, I("share", 18) + "分享", "btn light");
function tone(m) {
  const a = summary(m);
  return a.loops > 0 ? (a.loops === 1 ? "单回环" : a.loops + " 个回环") : a.peak >= 70 ? "大落差" : "轻松游";
}
// Cards are recreated when sorting and after catalog refreshes. Keep a bounded set
// of their actual canvases, reusing only detached nodes of the same size and route.
const covers = new Map();
const visibleCovers = new Set();
let paintFrame = 0;
function drawNextCovers() {
  paintFrame = 0;
  const start = performance.now();
  for (const el of visibleCovers) {
    visibleCovers.delete(el);
    if (!el.isConnected || !el.clientWidth) continue;
    const m = byId(el.dataset.art);
    if (!m) continue;
    const key = [m.id, m.version ?? 1, m.theme, el.clientWidth, el.clientHeight, devicePixelRatio].join("/");
    const cached = covers.get(key);
    covers.delete(key);
    if (cached && !cached.isConnected) {
      cached.setAttribute("aria-label", el.getAttribute("aria-label"));
      el.replaceWith(cached);
      covers.set(key, cached);
    } else {
      if (el.dataset.coverKey !== key) {
        poster(el, m, el.dataset.kind);
        el.dataset.coverKey = key;
      }
      covers.set(key, el);
    }
    if (covers.size > 16) covers.delete(covers.keys().next().value);
    if (performance.now() - start > 5) break;
  }
  if (visibleCovers.size) paintFrame = requestAnimationFrame(drawNextCovers);
}
const coverObserver = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      coverObserver.unobserve(target);
      if (target.isConnected) visibleCovers.add(target);
    }
    if (!paintFrame && visibleCovers.size) paintFrame = requestAnimationFrame(drawNextCovers);
  },
  { rootMargin: "150px 0px" },
);
function resetCovers() {
  coverObserver.disconnect();
  visibleCovers.clear();
  if (paintFrame) cancelAnimationFrame(paintFrame);
  paintFrame = 0;
}
function paint(container = document) {
  for (const el of container.querySelectorAll("[data-art]")) {
    if (el.closest(".mapCard")) {
      coverObserver.observe(el);
      continue;
    }
    let m =
      byId(el.dataset.art) ||
      [modalMap, lastResult?.m, editor?.map, challenge].find((m) => m && m.id === el.dataset.art);
    if (m) poster(el, m, el.dataset.kind);
  }
}
function show(body, cls = "") {
  $("#note").classList.remove("show");
  if (!modal.open) {
    modal.showModal();
    document.body.classList.add("lock");
  }
  modal.className = cls;
  modal.innerHTML = body;
  modal.scrollTop = 0;
  paint(modal);
  const focus = modal.querySelector("[autofocus],.primary,button");
  if (focus) focus.focus({ preventScroll: true });
}
function dismiss() {
  if (modal.open) modal.close();
  modal.innerHTML = "";
  document.body.classList.remove("lock");
}
function go(next, opt = {}) {
  if (session) return;
  if (page === "classic" && next !== "classic") {
    island.leave();
    islandControls = null;
    riding.replaceChildren();
  }
  $("#note").classList.remove("show");
  dismiss();
  page = next;
  if (next === "board") {
    board = opt.board || "week";
    focusId = opt.id || "sky";
  }
  if (next === "mine") category = opt.tab || "stars";
  if (next === "repair" && (!challenge || dayKey() !== repairDay || opt.reset)) {
    repairDay = dayKey();
    challenge = puzzle(repairStart, repairDay);
  }
  if (next === "home" && !opt.keep) {
    query = "";
    tag = "all";
    sort = "popular";
  }
  const url = new URL(location.href);
  url.hash = "";
  if (next === "classic") url.searchParams.delete("view");
  else url.searchParams.set("view", next === "home" ? "discover" : next);
  if (!offline) history.replaceState(null, "", url);
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
  if (["home", "mine", "board"].includes(next)) refreshCatalog();
}
function topBar() {
  const navItems = [
    ["home", "compass", "地图广场"],
    ["repair", "flag", "每日修轨"],
    ["board", "cup", "排行榜"],
    ["mine", "ticket", "我的票夹"],
  ];
  const name = navItems.find((x) => x[0] === page)?.[2] || "画轨道";
  document.title = `${name} · 手绘过山车`;
  nav.innerHTML = `<div class="wrap navbox">
 ${b("classic", `<span class="brandIcon">${I("logo", 30)}</span><span>手绘过山车<small>返回山谷</small></span>`, "brand", named("返回山谷"))}
 <nav aria-label="主导航">${navItems.map(([id, ic, n]) => b(id, I(ic, 19) + n, id === page ? "current" : "", id === page ? 'aria-current="page"' : "")).join("")}</nav>
 <div class="navActions">${b("import", I("import", 19) + "<span>导入地图码</span>", "import-btn", named("导入地图码"))}
 ${b("new", I("draw", 18) + "画轨道", "btn primary new")}</div></div>`;
  foot.innerHTML = `<div class="wrap foot"><span>${I("logo", 21)} 手绘过山车 <i> / </i> <b>轨道乐园</b></span><span id="playerTag">${esc(playerName()) || "匿名游玩 · 无需注册"}</span>${b("info", "玩法说明 " + I("right", 14), "link")}</div>`;
  root.className = "wrap " + page;
}
function render() {
  resetCovers();
  const classic = page === "classic";
  $("#classic").hidden = !classic;
  nav.hidden = root.hidden = foot.hidden = classic;
  document.body.classList.toggle("island", classic);
  if (classic) {
    island.show();
    prepareControls();
    document.title = "手绘过山车 · Silent Star";
    return;
  }
  topBar();
  refreshBadge();
  if (page === "home") home();
  else if (page === "board") boards();
  else if (page === "repair") repair();
  else if (page === "mine") mine();
  else if (page === "studio") studio();
  paint(root);
}
const picks = ["summit", "sky", "amber", "star"];
function feature() {
  const m = byId(picks[heroIndex]),
    r = summary(m);
  return `<section id="feature" class="hero">
  ${canvas(m, "hero")}
  <div class="heroCopy">
   <div class="kicker"><span class="recommend">${I("sparkle", 16)} 编辑精选</span><span class="dotted"></span> <span class="serial">NO. 0${heroIndex + 1}</span></div>
   <h1>${esc(m.name)}</h1>
   <div class="credit">${avatar(m.author, 25)} <strong>${esc(m.author)}</strong><span>绘制</span><i></i>${tone(m)}</div>
   <div class="meta"><span>${I("speed", 17)} ${r.peak} km/h</span><span>${I("clock", 17)} ${r.duration.toFixed(1)} 秒</span><span>${I("mountain", 18)} ${r.top.toFixed(1)} m</span></div>
   <div class="row heroBtns">${act("ride", m, I("play", 21) + "开始乘坐", "btn primary big")}${favButton(m)}${act("detail", m, "详情 " + I("right", 14), "link detailLink")}</div>
  </div>
  <div class="pager">${b("prev", I("left", 17), "circle", named("上一张精选地图"))}<span>${picks.map((k, j) => b("pick", "", j === heroIndex ? "chosen" : "", `data-val="${j}" ${named("精选地图 " + (j + 1))}`)).join("")}</span>${b("next", I("right", 17), "circle", named("下一张精选地图"))}</div>
 </section>`;
}
function card(m) {
  let r = summary(m);
  return `<article class="mapCard">
  ${act(
    "detail",
    m,
    `<div class="cover">${canvas(m)}<span class="chip">${I(r.loops ? "loop" : r.peak >= 70 ? "speed" : "sun", 15)} ${tone(m)}</span><span class="duration">${r.duration.toFixed(1)} s</span></div>
  <div class="mapCopy"><div class="mapTitle"><h3>${esc(m.name)}</h3>${m.private ? "<small>仅链接</small>" : m.parent ? "<small>改画</small>" : ""}</div>
  <div class="byline">${avatar(m.author, 22)}<span>${esc(m.author)}</span>
   <div><span title="乘坐次数">${I("play", 15)}${fmt(rides(m))}</span> <span title="收藏人数">${I("star", 15)}<em data-stars="${m.id}">${fmt(starCount(m))}</em></span></div></div></div>`,
    "cardOpen",
    named("查看地图 " + m.name),
  )}
  ${favButton(m, true)}
 </article>`;
}
function cards(
  maps,
  title = "没找到匹配的地图",
  sub = "试试其他地图名或作者昵称。",
  action = "reset",
  label = "查看全部",
) {
  return maps.length
    ? `<div class="cards">${maps.map(card).join("")}</div>`
    : emptyPane(title, sub, action, label, "compass");
}
const gridMarkup = new WeakMap();
function gallery(draw = true) {
  const list = publicMaps().filter(
    (m) =>
      [m.name, m.author, m.parent || ""].join(" ").toLowerCase().includes(query.trim().toLowerCase()) &&
      (tag === "all" ||
        (tag === "loop"
          ? summary(m).loops
          : tag === "gentle"
            ? summary(m).peak < 70 && !summary(m).loops
            : summary(m).peak >= 70 && !summary(m).loops)),
  );
  if (sort === "latest") list.sort((a, b) => b.order - a.order);
  if (sort === "popular")
    list.sort(
      (a, b) =>
        weekly(b) - weekly(a) || Number(a.official) - Number(b.official) || (a.official ? 0 : b.order - a.order),
    );
  if (sort === "saved") list.sort((a, b) => starCount(b) - starCount(a) || b.order - a.order);
  if (!query && tag === "all" && sort === "popular")
    list.sort((a, b) => Number(a.id === picks[heroIndex]) - Number(b.id === picks[heroIndex]));
  const grid = $("#gallery");
  const markup = cards(list) + (more ? b("more", "加载更多地图", "btn outline loadmore") : "");
  if (gridMarkup.get(grid) === markup) return;
  resetCovers();
  gridMarkup.set(grid, markup);
  grid.innerHTML = markup;
  if (draw) paint($("#gallery"));
}
function home() {
  root.innerHTML =
    feature() +
    `<div class="shelf">
 <h2>大家画的轨道<button id="network" data-a="refresh" class="demo">刷新地图</button></h2>
 <div id="sort" class="tabs texttabs">${tabs(
   "sort",
   [
     ["popular", "本周热门"],
     ["latest", "最新发布"],
     ["saved", "收藏最多"],
   ],
   sort,
 )}</div>
 <div class="filters"><label class="search">${I("search", 17)}<input type="search" id="query" placeholder="搜索地图或作者" aria-label="搜索地图或作者" value="${esc(query)}"></label>
 <label class="select">${I("edit", 16)}<select id="tag" aria-label="轨道类型">${[
   ["all", "全部类型"],
   ["loop", "有回环"],
   ["fast", "大落差"],
   ["gentle", "轻松游"],
 ]
   .map(([v, t]) => `<option ${v === tag ? "selected" : ""} value="${v}">${t}</option>`)
   .join("")}</select>${I("down", 14)}</label></div>
 </div><div id="gallery"></div>`;
  gallery(false);
  refreshBadge();
  $("#query").oninput = (e) => {
    query = e.target.value;
    gallery();
  };
  $("#tag").onchange = (e) => {
    tag = e.target.value;
    gallery();
  };
}
async function uploadStar(m, silent = false) {
  if (pendingStars.has(m.id)) return;
  pendingStars.add(m.id);
  const value = data.pending[m.id];
  try {
    const r = await write("favorites/" + m.id, {}, value ? "PUT" : "DELETE");
    if (data.pending[m.id] === value) delete data.pending[m.id];
    revision++;
    receive(r.track);
    connection = "online";
    for (let el of all(`[data-stars="${m.id}"]`)) el.textContent = fmt(starCount(r.track));
    if (page === "board" && board === "week") render();
    if (page === "home" && sort === "saved") gallery();
    if (!silent) notify(value ? "已放进「我的票夹 · 收藏」" : "已取消收藏");
  } catch (e) {
    if (e.status === 404) {
      delete data.pending[m.id];
      catalog.delete(m.id);
      data.favorites = data.favorites.filter((id) => id !== m.id);
    }
    if (!silent) notify(e.status === 404 ? e.message : "已保留本机选择，联网后重试");
  } finally {
    save();
    pendingStars.delete(m.id);
    refreshBadge();
    if (data.pending[m.id] !== undefined && data.pending[m.id] !== value) uploadStar(m, true);
  }
}
function toggleFav(m) {
  const was = liked(m);
  data.favorites = was ? data.favorites.filter((k) => k !== m.id) : [m.id, ...data.favorites];
  if (liveMap(m)) data.pending[m.id] = !was;
  save();
  for (let el of all(`.fav[data-id="${m.id}"]`)) el.outerHTML = favButton(m, el.classList.contains("favbtn"));
  if ((page === "mine" && category === "stars") || (page === "board" && board === "week")) render();
  if (liveMap(m)) uploadStar(m);
  else notify(was ? "已取消收藏" : "已收藏在本机");
}
function info() {
  show(
    `<div class="pad">${closeB()}<div class="over">DRAW YOUR RIDE · 玩法说明</div><h2>挑一张图，坐进画里</h2><div class="instructions">
 <p><b>自由乘坐</b>　试试切换第一人称、追随和全景。支持慢动作，抵达终点就能获得一张车票。</p>
 <p><b>抓拍挑战</b>　在地图详情选择挑战。指示点经过圆心时，点击快门或按空格键，一程共三次机会。</p>
 <p><b>每日修轨</b>　只改第二个坡，尽量保留它的高度。试着用比昨天更少的次数找到极限。</p>
 <p><b>画轨道</b>　从左到右画一笔，先高后低容易成功。也能从其他地图点「改画」，试乘通过后发布。</p>
 <p><b>游戏存档</b>　开始乘坐、收藏或发布时，服务器会为此浏览器分配匿名昵称和存档 Cookie。公开的作品和挑战成绩会显示昵称。草稿、照片和车票只存在本机，清除浏览器数据可能失去存档与作品管理权限。</p>
 <p><b>环境素材</b>　云岭断崖为虚构场景。航拍底图 © swisstopo，山景、材质与针叶素材来自 Poly Haven。</p></div>${b("close", "知道了", "btn primary full")}</div>`,
    "narrow",
  );
}
function detail(m, mode = "free") {
  modalMap = m;
  const r = runFor(m),
    photo = mode === "photo" && r.photo;
  const first = standingsCache.get("photo/" + m.id)?.rows[0];
  show(
    `<div class="detailCover">${canvas(m)}${closeB()}</div><div class="pad detailPad">
 <div class="detailTitle"><h2>${esc(m.name)}</h2><div class="row">${favButton(m)}${shareButton(m)}</div></div>
 <div class="credit">${avatar(m.author, 25)}<b>${esc(m.author)}</b> <i></i> ${fmt(rides(m))} 次乘坐 <i></i> <span data-stars="${m.id}">${fmt(starCount(m))}</span> 人收藏</div>
 <p class="description">${esc(m.desc)}${m.id === "summit" && !local && !offline ? ' <a href="../#trailer" class="link">看 10 秒俯冲短片</a>' : ""}${m.private ? "仅链接地图 · 不在广场展示。" : ""}${m.mine && !m.private ? "已有 " + m.remixes + " 个公开改画" : ""}${m.parent ? ` <span>改画自《${esc(m.parent)}》</span>` : ""}</p>
 <div class="stats">${stats([
   ["最高时速", r.peak, "km/h"],
   ["最高点", r.top.toFixed(1), "m"],
   ["全程用时", r.duration.toFixed(1), "秒"],
   ["回环", r.loops, "个"],
 ])}</div>
 <div class="two modes">
 ${act("free", m, `${I("play")}<span><b>自由乘坐</b><small>切视角、慢放看风景</small></span>`, photo ? "" : "sel", `aria-pressed="${!photo}"`)}
 ${act("photo", m, `${I("camera")}<span><b>抓拍挑战</b><small>${r.photo ? "三个瞬间，满分 3000" : "全程不足 6.5 秒"}</small></span>`, photo ? "sel" : "", r.photo ? `aria-pressed="${photo}"` : "disabled")}
 </div>
 ${photo ? `<div class="helper">圆点进入取景圈后点快门，越靠中心分越高。${first ? `<br>当前最高 ${first.value} 分 · ${esc(first.name)}` : ""} ${m.imported || offline ? "本机副本仅记录个人最佳。" : act("mapBoard", m, "查看本图榜单", "link")}</div>` : ""}
 <div class="row stretch">${m.private || m.id === "summit" ? "" : act("edit", m, I("draw", 17) + "改画一版", "btn outline")}${act(photo ? "shoot" : "ride", m, I(photo ? "camera" : "play", 19) + (photo ? "开始抓拍" : "开始乘坐"), "btn primary big grow")}</div>
 ${m.mine || m.imported ? act("remove", m, I("trash", 15) + (m.mine ? "收回我的地图" : "移除导入地图"), "dangerlink") : m.official ? "" : act("report", m, "举报此图", "dangerlink")}
 </div>`,
    "detail",
  );
}
function stats(rows) {
  return rows
    .map(([label, value, unit]) => `<div><span>${label}</span><b>${value}<small> ${unit || ""}</small></b></div>`)
    .join("");
}
function sharedURL(m) {
  const url = new URL(location.href);
  url.search = "";
  url.hash = "";
  url.hash = m.imported ? "code=" + pack(m) : "map=" + m.id;
  return url.href;
}
let outgoing = null;
function portableButton(m, repair = false) {
  if (!local && !offline) return "";
  outgoing = { map: m, repair };
  return `<p class="description">${local ? "本机地址只在这台电脑有效。" : ""}发给其他设备时，下载可玩的 HTML 副本。副本可以再次转发，不含其他存档。</p>${b("downloadRoute", I("save") + "下载可玩网页", "btn primary full")}`;
}
async function downloadRoute(button) {
  if (!outgoing) return;
  const { map, repair } = outgoing;
  const code = pack(map);
  if (!/^RIDE1-[A-Za-z0-9_-]{12,3000}$/.test(code)) {
    notify("轨道数据无效");
    return;
  }
  button.disabled = true;
  try {
    const shell = portableShell || (await fetch("/ride-local-shell").then((r) => r.text()));
    if (!shell.includes('data-start=""')) throw new Error();
    const html = shell.replace('data-start=""', 'data-start="' + (repair ? "help=" : "code=") + code + '"');
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    link.download = "过山车-" + (repair ? "求修-" : "") + map.name.replace(/[^\p{L}\p{N}_-]/gu, "_") + ".html";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  } catch {
    notify("无法生成副本，请重新打开本地游戏再试");
  } finally {
    button.disabled = false;
  }
}
function share(m) {
  modalMap = m;
  show(
    `<div class="pad">${closeB()}<div class="over">MAP PASS · 地图分享</div><h2>把这趟车送给朋友</h2>
 <div class="smallart">${canvas(m)}</div><h3>${esc(m.name)}</h3>
 <p class="description">${offline ? "仅在本地保存，未连接社区。" : m.private ? "仅链接地图不会出现在广场，拿到链接的人都可以乘坐或转发。" : m.imported ? "这是独立副本，好友打开链接就能乘坐。" : "朋友打开链接，点一次就能坐到这条轨道。"}</p>
 ${portableButton(m)}
 <div class="copyrow" ${offline ? "hidden" : ""}><input readonly id="linkbox"  aria-label="地图链接" type="text" value="${esc(sharedURL(m))}">${b("copyLink", I("copy", 17) + "复制链接", "btn primary")}</div>
 <p class="description">也可以单独分享地图码。地图码包含这条轨道的副本，原作收回后仍然可用。</p>
 <textarea readonly aria-label="地图码" id="codebox" spellcheck="false">${pack(m)}</textarea>
 <div class="row stretch">${act("detail", m, "返回地图", "btn outline")}${b("copy", I("copy") + "复制地图码", "btn dark grow")}</div></div>`,
    "narrow",
  );
}
function report(m) {
  show(
    `<div class="pad">${closeB()}<h2>举报地图</h2><p class="description">《${esc(m.name)}》将提交给站主审核，举报人不会公开。</p><div class="reasons">
 ${[
   ["title", "名称不当"],
   ["drawing", "图形不当"],
   ["copy", "冒用原作"],
   ["other", "其他问题"],
 ]
   .map(([key, name]) => act("sendReport", m, name, "btn outline", `data-val="${key}"`))
   .join("")}</div></div>`,
    "narrow",
  );
}
async function sendReport(m, reason) {
  try {
    await write("tracks/" + m.id + "/report", { reason });
    dismiss();
    notify("已提交给站主审核");
  } catch (e) {
    notify(e.message);
  }
}
function importMap() {
  show(
    `<div class="pad">${closeB()}<div class="over">MAP PASS · 地图码</div><h2>导入朋友的轨道</h2>
 <p class="description">粘贴 RIDE1- 开头的完整地图码。通过试乘检查后，地图会存进本机票夹。</p>
 <textarea autofocus aria-label="粘贴地图码" id="codebox" maxlength="3020" spellcheck="false" placeholder="RIDE1-…"></textarea>
 <p id="codeError" class="error" role="alert"></p>
 ${b("restore", I("import") + "导入地图", "btn primary full")}</div>`,
    "narrow",
  );
}
function restore() {
  try {
    let m = unpack($("#codebox").value);
    const found = maps().find((k) => pack(k) === pack(m));
    if (found) m = found;
    else {
      data.imports.unshift(m);
      save();
    }
    go("mine", { tab: found ? (m.mine ? "maps" : m.imported ? "imports" : "recent") : "imports" });
    if (found && !m.mine && !m.imported) go("home");
    detail(m);
    notify(found ? "已为你打开现有地图" : "已导入到我的票夹");
  } catch (e) {
    $("#codeError").textContent = e.message;
  }
}
async function copy(link = false) {
  const box = $(link ? "#linkbox" : "#codebox");
  try {
    await navigator.clipboard.writeText(box.value);
    notify(link ? "地图链接已复制" : "地图码已复制");
  } catch {
    box.focus();
    box.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {}
    notify(ok ? "已复制" : "已选中，请手动复制");
  }
}

const ceilingCache = {};
async function fetchBoard(section, force = false) {
  const [kind, id] = section.split("/");
  const cached = standingsCache.get(section);
  if (!force && cached && (cached.pending || Date.now() - cached.at < 30000)) return;
  const m = kind === "photo" ? byId(id) : null;
  const pending = { rows: cached?.rows || [], pending: true, at: Date.now(), hidden: true };
  standingsCache.set(section, pending);
  try {
    if (m?.imported) throw new Error("本机地图没有公共榜单");
    const result = await read("boards?mode=" + kind + (kind === "photo" ? "&id=" + encodeURIComponent(id) : ""));
    if (standingsCache.get(section) !== pending) return;
    standingsCache.set(section, { ...result, at: Date.now() });
  } catch (error) {
    if (standingsCache.get(section) !== pending) return;
    standingsCache.set(section, { rows: [], error: error.message, at: Date.now(), hidden: true });
  }
  if (page === "board" && !session) render();
}
function ordinal(list, rec) {
  return rec.rank || list.findIndex((k) => k.value === rec.value) + 1;
}
function boards() {
  const day = dayKey(),
    week = board === "week",
    fix = board === "fix";
  const options = maps().filter((m) => !m.imported && summary(m).photo);
  const m = options.find((z) => z.id === focusId) || options.find((z) => z.id === "sky");
  const section = fix ? "fix/" + day : "photo/" + m.id;
  if (!week) fetchBoard(section);
  const report = standingsCache.get(section) || { rows: [] };
  const rows = week
    ? publicMaps()
        .map((m) => ({ m, name: m.name, value: weekly(m) }))
        .filter((k) => k.value > 0)
        .sort((a, b) => b.value - a.value || a.m.id.localeCompare(b.m.id))
        .slice(0, 50)
    : report.rows;
  const hideAnswer = fix && report.hidden;
  const label = week ? "本周有效收藏" : fix ? "第二坡高度" : "抓拍得分";
  const actions = week
    ? b("new", I("draw", 17) + "画一条轨道", "btn primary")
    : fix
      ? b("repair", I("flag", 17) + "去修轨", "btn primary")
      : act("shoot", m, I("camera", 18) + "挑战本图", "btn primary");
  const lead = week
    ? "本周完整乘坐后仍收藏的独立乘客数。每人每图只计一次，作者本人不计入。"
    : fix
      ? `${day} · 顺利到站后按第二坡高度排名。${hideAnswer ? "为保留解题乐趣，修到极限后才显示别人的高度。" : "已修到极限，全部高度解锁。"}`
      : "每个抓拍点最高 1000 分，取一趟内三次的总分。每张地图独立排名，只保留个人最佳。";
  const personal = rows.find((k) => k.mine);
  root.innerHTML = `<div class="heading"><div><h1>排行榜</h1><p>真实乘坐与挑战纪录 · 只保留个人最高分，同分并列。</p></div>${actions}</div>
 <div class="panel"><div class="panelHead"><div class="tabs">${tabs(
   "boardtab",
   [
     ["week", "地图周榜"],
     ["fix", "今日修轨"],
     ["photo", "单图抓拍"],
   ],
   board,
 )}</div>
 ${week || fix ? `<span class="period">${I("clock", 16)} 北京时间 · ${fix ? "每天" : "每周一"} 00:00 更新</span>` : `<label class="select">${I("grid", 17)}<select id="boardMap" aria-label="选择抓拍地图">${options.map((x) => `<option value="${x.id}" ${x.id === m.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select>${I("down", 15)}</label>`}</div>
 <div class="rule">${lead} 同分并列。${personal ? `<strong class="selfstat">你排第 ${ordinal(rows, personal)} 名 · ${fix ? (personal.value / 10).toFixed(1) + " m" : personal.value + " 分"}</strong>` : ""}</div>
 <div class="ranking ${week ? "wide" : ""}"><div class="rankrow labels"><span>排名</span><span>${week ? "地图 / 创作者" : "玩家"}</span><span>${label}</span>${week ? "<span>试乘</span>" : ""}</div>
 ${rows
   .map((k) => {
     const rank = ordinal(rows, k),
       t = k.m;
     return `<div class="rankrow ${k.mine ? "self" : ""}">
 <div><span class="rank place${rank}">${rank}</span></div>
 ${week ? act("detail", t, `<span class="tinyart">${canvas(t)}</span><span><strong>${esc(t.name)}</strong><small>${esc(t.author)}</small></span>`, "rankTitle") : `<div class="rankTitle">${avatar(k.name, 35)}<strong>${esc(k.name)}</strong>${k.mine ? '<small class="local">个人最佳</small>' : ""}</div>`}
 <strong class="value">${hideAnswer && !k.mine ? '<span class="masked">暂不揭晓</span>' : fix ? (k.value / 10).toFixed(1) + " m" : fmt(k.value) + (week ? " 人" : " 分")}</strong>
 ${week ? act("ride", t, I("play", 17), "circle", named("乘坐 " + t.name)) : ""}</div>`;
   })
   .join("")}
 ${rows.length ? "" : week ? emptyPane(connection === "offline" ? "榜单暂不可用" : "本周还没有有效收藏", "坐完一条喜欢的路线，再点亮收藏星标。", "home", "去选地图", "star") : report.pending ? '<p class="description">正在读取成绩…</p>' : report.error ? emptyPane("暂时读不到成绩", esc(report.error), "reloadBoard", "重试") : fix ? emptyPane("今天还没人修通", "调低第二个坡，成为今天第一位修好它的人。", "repair", "去修轨", "flag") : emptyPane("还没有抓拍成绩", "精准按下快门，留下这张图的第一个成绩。", "shootSelected", "去抓拍", "camera")}
 </div></div>`;
  if ($("#boardMap"))
    $("#boardMap").onchange = (e) => {
      focusId = e.target.value;
      render();
    };
}
function mine() {
  const saved = data.favorites.map(byId).filter(Boolean),
    own = maps()
      .filter((m) => m.mine)
      .sort((a, b) => b.order - a.order);
  const list = category === "stars" ? saved : category === "maps" ? own : data.imports;
  const records = Object.values(data.tickets).filter((t) => t.repair || byId(t.id));
  let body = "";
  if (category === "recent") {
    body = records.length
      ? `<div class="tickets">${records
          .map((t) => {
            let m = byId(t.id);
            return `<div class="pass"><div class="row"><span>${I("ticket", 20)} ${t.repair ? "修轨纪念票" : t.photo ? "抓拍纪念票" : "乘车纪念票"}</span><small>${esc(t.day)}</small></div><h3>${esc(t.name)}</h3><p>${t.peak} km/h · ${t.duration} 秒 · ${t.repair ? `第二坡 ${(t.repair / 10).toFixed(1)} m` : t.photo ? `抓拍 ${t.score} 分` : "顺利到站"}</p><div class="passstub">${t.repair ? b("repair", "今日修轨 " + I("right", 16), "link") : act("detail", m, "再坐一次 " + I("right", 16), "link")} ${b("download", I("save", 16) + "保存车票", "link", `data-val="${t.serial}"`)}</div></div>`;
          })
          .join("")}</div>`
      : emptyPane("第一张车票，等你上车", "到站后会自动留下一张纪念票，最多保留最近 30 趟。", "home", "去选一趟");
  } else {
    const no =
      category === "stars"
        ? ["还没有收藏", "点击地图上的星星，随时回来再坐一趟。", "home", "去地图广场"]
        : category === "maps"
          ? ["暂时没有发布的地图", "画一条轨道，通车后就能发布到广场。", "new", "去画轨道"]
          : ["还没有导入地图", "把朋友的地图码粘贴进来，就能坐上同一条轨道。", "import", "导入地图码"];
    body = cards(list, ...no);
  }
  root.innerHTML = `<div class="heading"><div><h1>我的票夹</h1><p>${esc(playerName()) || "匿名乘客"} · 收藏和作品跟随本浏览器身份，草稿和车票只存于本机。</p></div>${b("import", I("import", 17) + "导入地图码", "btn outline")}</div>
 ${data.draft ? `<div class="draft"><span>${I("draw", 20)} <strong>${esc(data.draft.name || "未命名轨道")}</strong> · 未发布的草稿</span><div class="row">${b("deleteDraft", "舍弃", "link")}${b("resume", "继续绘制", "btn dark small")}</div></div>` : ""}
 <div class="tabs mineTabs">${tabs(
   "minetab",
   [
     ["stars", "收藏 " + saved.length],
     ["maps", "我的作品 " + own.length],
     ["imports", "已导入 " + data.imports.length],
     ["recent", "车票 " + records.length],
   ],
   category,
 )}</div>${body}`;
}
function confirmAction(head, body, action, label, extra = "") {
  show(
    `<div class="pad">${closeB()}<h2>${head}</h2><p class="description">${body}</p><div class="row stretch">${b("close", "取消", "btn outline")}${b(action, label, "btn primary grow", extra)}</div></div>`,
    "narrow",
  );
}
async function removeMap(m) {
  if (m.mine) {
    try {
      await write("tracks/" + m.id, {}, "DELETE");
    } catch (e) {
      notify(e.message);
      return;
    }
  }
  data.favorites = data.favorites.filter((i) => i !== m.id);
  data.imports = data.imports.filter((p) => p.id !== m.id);
  data.tickets = data.tickets.filter((t) => t.id !== m.id);
  delete data.photos[m.id];
  delete data.pending[m.id];
  revision++;
  catalog.delete(m.id);
  standingsCache.delete("photo/" + m.id);
  save();
  dismiss();
  render();
  notify(m.mine ? "作品已收回，原链接失效" : "已从本机移除");
}
async function exportPass(t) {
  const m = byId(t.id) || puzzle(t.repair, t.day);
  const c = document.createElement("canvas"),
    g = c.getContext("2d");
  const photoStrip = t.photos?.some(Boolean),
    extra = photoStrip ? 220 : 0;
  c.width = 1150;
  c.height = 950 + extra;
  g.fillStyle = "#fff9e8";
  g.fillRect(0, 0, 1150, c.height);
  let art = document.createElement("canvas");
  art.width = 1150;
  art.height = 487;
  poster(art, m, "export");
  g.drawImage(art, 0, 0);
  const print = (s, x, y, sz, col = "#183939", weight = 650, max = 960) => {
    g.fillStyle = col;
    g.font = weight + " " + sz + 'px "PingFang SC","Microsoft YaHei",sans-serif';
    g.fillText(s, x, y, max);
  };
  print("手绘过山车    /    DRAW YOUR RIDE", 64, 572, 29, "#c54526");
  print(t.day, 865, 570, 26, "#5c746d", 510);
  print(t.name, 60, 668, 61);
  print(
    `${t.peak} km/h     ·     ${t.duration} 秒     ·     ${t.repair ? "第二坡 " + (t.repair / 10).toFixed(1) + " m" : t.photo ? "抓拍 " + t.score + " 分" : "顺利到站"}`,
    65,
    746,
    37,
  );
  if (photoStrip) {
    for (let i = 0; i < 3; i++) {
      let x = 64 + i * 346,
        img = t.photos[i];
      g.fillStyle = "#dfeadf";
      g.fillRect(x, 786, 330, 186);
      if (img?.startsWith("data:image/jpeg;base64,")) {
        const shot = new Image();
        shot.src = img;
        try {
          await shot.decode();
          g.drawImage(shot, x, 786, 330, 186);
        } catch {
          print("画面未保存", x + 76, 892, 28);
        }
      } else print("错过这拍", x + 96, 892, 28);
      g.fillStyle = "#133933df";
      g.fillRect(x + 12, 922, 128, 38);
      print("0" + (i + 1) + " / " + (t.shots[i] || 0), x + 23, 949, 21, "#fff9e6");
    }
    g.translate(0, extra);
  }
  g.strokeStyle = "#c5cbbb";
  g.setLineDash([12, 10]);
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(0, 800);
  g.lineTo(1150, 800);
  g.stroke();
  print(
    "纪念乘车票    /    " + (m.parent ? "改画自《" + m.parent + "》" : t.repair ? "每日修轨" : m.author + " 绘制"),
    63,
    886,
    26,
    "#49605d",
    550,
    660,
  );
  print("NO.  " + t.serial.toUpperCase(), 810, 887, 25, "#49605d", 600, 290);
  const a = document.createElement("a");
  a.download = "过山车纪念票-" + t.serial + ".png";
  a.href = c.toDataURL("image/png");
  a.click();
}

const copyPts = (pts) => pts.map((p) => [...p]);
const lineCode = (pts, w, h) =>
  pts.map(([x, y], j) => `${j ? "L" : "M"}${(x * w).toFixed(2)} ${((1 - y) * h).toFixed(2)}`).join(" ");
function boardArt(points, mode, opts = {}) {
  let w = 1000,
    h = 410,
    fix = mode === "repair",
    adjust = mode === "move";
  let d = lineCode(points, w, h);
  let dots = points
    .map(([x, y], i) => {
      let endpoint = i === 0 || i === points.length - 1,
        special = fix && i === repairIndex;
      if (!special && !endpoint && !adjust) return "";
      let X = x * w,
        Y = (1 - y) * h,
        col = i === 0 ? "#136456" : endpoint ? "#ee5427" : special ? "#e74c25" : "#137c79";
      return `<g transform="translate(${X} ${Y})">
  ${
    special
      ? `<path d="M0 ${-Y} V${h - Y}" stroke="#cb4425" stroke-width="2" stroke-dasharray="7 6"/>
  <circle r="25" fill="#f15d2d40"/><path d="M-7 -32L0 -39L7 -32M-7 32L0 39L7 32" stroke="#be4018" stroke-width="4" fill="none"/>`
      : ""
  }
  <circle r="${special ? 16 : endpoint ? 12 : points.length > 36 ? 4 : 8}" fill="${col}" stroke="#fffef8" stroke-width="${special || endpoint ? 4 : 2}"/>
  ${special ? `<rect x="24" y="-18" width="140" height="43" rx="10" fill="#173936"/><text x="94" y="12" text-anchor="middle" font-size="26" font-weight="bold" fill="white">${(opts.value / 10).toFixed(1)} m</text>` : ""}</g>`;
    })
    .join("");
  return `<svg viewBox="0 0 1000 410" preserveAspectRatio="none" aria-hidden="true">
 ${opts.ghost ? `<path d="${lineCode(opts.ghost, w, h)}" fill="none" stroke="#a5afa6" stroke-width="5" stroke-dasharray="10 10"/>` : ""}
 <path d="${d}" fill="none" stroke="#fff7df" stroke-linejoin="round" stroke-linecap="round" stroke-width="13"/>
 <path d="${d}" fill="none" stroke="#e9522b" stroke-linejoin="round" stroke-linecap="round" stroke-width="7"/>
 ${dots}</svg>`;
}
function repair() {
  const m = challenge,
    day = m.day,
    my = data.repairs[day];
  root.innerHTML = `<div class="heading"><div><div class="over">每日修轨　/　${day}</div><h1>救救第二个坡</h1><p>大家拿到同一条坏轨道。只调第二个坡，顺利到站后，坡顶越高排名越靠前。</p></div>${b("fixBoard", I("cup", 17) + "今日排名", "btn outline")}</div>
 <section class="workbench"><div class="drawpanel">
 <div class="deskTop"><b>${I("edit", 18)} 拖动橙色圆点调整高度</b>${b("factory", I("repeat", 15) + "恢复原图", "link")}</div>
 <div class="paper"><div id="paper" class="fixboard" aria-label="上下拖动第二个坡的坡顶"></div></div>
 <div class="legend"><span><i></i>起点</span><span><i></i>终点</span><span class="dash">原始坡度</span><span>每次可调 0.1 米</span></div>
 <div class="sliderbox">${b("lower", I("minus", 18), "circle", named("降低 0.1 米"))}<input aria-label="第二个坡高度，单位分米" type="range" id="height" min="${repairMin}" max="${repairStart}" step="1" value="${m.repair}">${b("higher", I("add", 18), "circle", named("升高 0.1 米"))}<output id="reading"></output></div>
 </div><aside class="sidepanel">
 <div class="over">TODAY'S CHALLENGE</div><h3>还能再高一点吗？</h3>
 <div class="goal">${I("flag", 23)}<div>修好后尽量保留高度<small>第一次试乘可以先让它倒滑，看看卡在哪儿。</small></div></div>
 <div class="stats">${stats([
   ["原始高度", (repairStart / 10).toFixed(1), "m"],
   ["个人最佳", my ? (my / 10).toFixed(1) : "—", my ? "m" : ""],
 ])}</div>
 <p class="description">试乘次数不限，只保留当天最好成绩。同一高度并列。北京时间零点换题。</p>
 ${b("testFix", I("play") + "开始试乘", "btn primary big full")}
 </aside></section>`;
  const input = $("#height"),
    zone = $("#paper");
  input.oninput = () => setHeight(+input.value);
  zone.onpointerdown = (e) => {
    if (e.button !== 0) return;
    let r = zone.getBoundingClientRect();
    if (Math.abs(e.clientX - r.left - r.width * 0.66) > Math.max(52, r.width * 0.16)) {
      notify("只能调整第二个坡的橙色圆点");
      return;
    }
    zone.setPointerCapture(e.pointerId);
    move(e);
  };
  function move(e) {
    let r = zone.getBoundingClientRect();
    setHeight(Math.round(26.5 + 230 * (1 - (e.clientY - r.top) / r.height)));
  }
  zone.onpointermove = (e) => {
    if (zone.hasPointerCapture(e.pointerId)) move(e);
  };
  setHeight(m.repair);
}
function setHeight(v) {
  challenge = puzzle(clamp(v, repairMin, repairStart), repairDay);
  $("#height").value = challenge.repair;
  $("#reading").textContent = (challenge.repair / 10).toFixed(1) + " m";
  $("#paper").innerHTML = boardArt(challenge.points, "repair", {
    value: challenge.repair,
    ghost: puzzle(repairStart, repairDay).points,
  });
}
function startEditor(m, force = false) {
  if (data.draft && !force) {
    modalMap = m;
    show(
      `<div class="pad">${closeB()}<h2>还有一份本机草稿</h2><p class="description">《${esc(data.draft.name || "未命名轨道")}》尚未发布。开始新图会替换这份草稿。</p>
  <div class="row stretch">${b("replace", m ? "替换为改画" : "重新画一张", "btn outline", m ? idAttr(m) : "")}${b("resume", "继续草稿", "btn primary grow")}</div></div>`,
      "narrow",
    );
    return;
  }
  editor = {
    map: {
      id: "draft",
      theme: m?.theme || "alpine",
      name: "",
      author: "你",
      parent: m?.name || "",
      parentId: m?.help || m?.imported ? "" : m?.id || "",
      help: !!m?.help,
      points: m ? copyPts(m.points) : [],
    },
    undo: [],
    mode: m ? "move" : "draw",
    dirty: false,
  };
  if (m) draft();
  go("studio");
}
function resume() {
  editor = {
    map: structuredClone(data.draft),
    undo: [],
    mode: data.draft.points.length ? "move" : "draw",
    dirty: false,
  };
  go("studio");
}
function draft() {
  if (!editor) return;
  const m = editor.map;
  if (!m.points.length && !m.name && !m.parent) data.draft = null;
  else data.draft = structuredClone(m);
  save();
}
function updateEditor() {
  const m = editor.map,
    points = m.points;
  $("#paper").innerHTML = points.length
    ? boardArt(points, editor.mode)
    : `<div class="blankSketch">${I("draw", 28)}<b>从左往右，画一条起伏的线</b><span>第一个坡高一些，第二个坡低一些</span></div>`;
  $("#try").disabled = points.length < 5;
  $("#undo").disabled = !editor.undo.length;
  $("#clear").disabled = !points.length;
  const r = points.length >= 5 && editor.dirty === false ? runFor(m) : null;
  $("#pred").innerHTML = stats([
    ["长度", r ? Math.round(r.length) : "—", r ? "m" : ""],
    ["最高点", r ? r.top.toFixed(1) : "—", r ? "m" : ""],
    ["回环", r ? r.loops : "—", r ? "个" : ""],
  ]);
  $("#mode").innerHTML = tabs(
    "pen",
    [
      ["draw", I("draw", 15) + "一笔画"],
      ["move", I("edit", 15) + "调形状"],
    ],
    editor.mode,
  );
  $("#paper").className = editor.mode;
  $("#drawHint").textContent =
    editor.mode === "draw" ? "落笔会重画整条线，随时可撤销" : "拖动轨道附近的点调整形状";
}
function pushUndo(points) {
  editor.undo.push(copyPts(points));
  if (editor.undo.length > 20) editor.undo.shift();
}
function studio() {
  let m = editor.map;
  root.innerHTML = `<div class="heading"><div><h1>${m.help ? "帮朋友修轨道" : m.parent ? "改画一版" : "画一条轨道"}</h1><p>${m.help ? "拖动坡顶降低高度，试乘通过后把修好的副本发回去。" : m.parent ? "来自《" + esc(m.parent) + "》，试乘、发布都不会覆盖原作。" : "用鼠标或手指画一笔，试乘到站后就能发布。"}</p></div>${b("mine", I("ticket", 17) + "我的票夹", "btn outline")}</div>
 <section class="workbench"><div class="drawpanel">
  <div class="deskTop"><div id="mode" class="tabs"></div><div class="row">${b("undo", I("redo", 17) + "撤销", "link", 'id="undo"')}${b("clear", I("trash", 16) + "清空", "link", 'id="clear"')}</div></div>
  <div class="paper"><div id="paper" aria-label="手绘轨道区"></div></div>
  <div class="legend"><span><i></i>起点</span><span><i></i>终点</span><span id="drawHint"></span></div>
  <div class="row samples"><b>从模板开始</b>${["moss", "sky", "star"].map((id, j) => b("sample", ["小山坡", "大回环", "双回环"][j], "btn outline small", `data-id="${id}"`)).join("")}</div>
 </div><aside class="sidepanel studioform"><label for="routeName">地图名称</label>
 <input type="text" id="routeName" value="${esc(m.name)}" placeholder="给你的过山车起个名字" maxlength="20" autocomplete="off">
 <b>沿途风景</b><div id="themes"></div>
 <div class="stats" id="pred"></div><p class="description" id="autosave">${storeOK ? "自动保存在本机 · 仅保留一份草稿" : "本机存储不可用，请勿刷新"}</p>
 ${b("try", I("play", 19) + "试乘轨道", "btn primary big full", 'id="try"')}
 </aside></section>`;
  $("#routeName").oninput = (e) => {
    m.name = e.target.value;
    draft();
  };
  paintThemes();
  updateEditor();
  const zone = $("#paper");
  let gesture = null;
  function pos(e) {
    let r = zone.getBoundingClientRect();
    return [
      clamp((e.clientX - r.left) / r.width, 0.005, 0.995),
      clamp(1 - (e.clientY - r.top) / r.height, 0.005, 0.995),
    ];
  }
  zone.onpointerdown = (e) => {
    if (e.button !== 0 || gesture) return;
    let p = pos(e),
      idx = 0;
    if (editor.mode === "move") {
      if (!m.points.length) {
        notify("请先画一条轨道，或选择下方模板");
        return;
      }
      let d = Infinity;
      m.points.forEach(([x, y], i) => {
        const a = Math.hypot(x - p[0], (y - p[1]) * 0.41);
        if (a < d) {
          idx = i;
          d = a;
        }
      });
      if (d > 0.132) {
        notify("请从轨道线附近开始拖动");
        return;
      }
    }
    zone.setPointerCapture(e.pointerId);
    gesture = { id: e.pointerId, orig: copyPts(m.points), p, idx, stroke: [p] };
    editor.dirty = true;
    if (editor.mode === "draw") m.points = [p];
    updateEditor();
  };
  zone.onpointermove = (e) => {
    if (!gesture || e.pointerId !== gesture.id) return;
    const g = gesture,
      [x, y] = pos(e);
    if (editor.mode === "draw") {
      const last = g.stroke.at(-1);
      if (Math.hypot(x - last[0], y - last[1]) < 0.012) return;
      if (g.stroke.length >= 1000) return;
      g.stroke.push([x, y]);
      m.points =
        g.stroke.length <= 144
          ? g.stroke
          : Array.from({ length: 144 }, (_, i) => g.stroke[Math.round((i / 143) * (g.stroke.length - 1))]);
    } else {
      let radius = clamp(g.orig.length / 24, 1.1, 6);
      m.points = g.orig.map(([a, b], i) => {
        let strength = Math.exp(-(((i - g.idx) / radius) ** 2) * 1.6);
        return [
          clamp(a + (x - g.p[0]) * strength, 0.005, 0.995),
          clamp(b + (y - g.p[1]) * strength, 0.005, 0.995),
        ];
      });
    }
    if (!g.frame)
      g.frame = requestAnimationFrame(() => {
        if (gesture !== g || !zone.isConnected) return;
        g.frame = 0;
        zone.innerHTML = boardArt(m.points, editor.mode);
      });
  };
  function end(e) {
    if (!gesture || gesture.id !== e.pointerId) return;
    if (gesture.frame) cancelAnimationFrame(gesture.frame);
    let orig = gesture.orig;
    gesture = null;
    if (e.type === "pointercancel" || m.points.length < 5) {
      m.points = orig;
      notify(e.type === "pointercancel" ? "绘制中断，已还原" : "线条太短，请画长一些");
    } else {
      pushUndo(orig);
      m.points = quant(m.points);
    }
    editor.dirty = false;
    draft();
    updateEditor();
  }
  zone.onpointerup = zone.onpointercancel = end;
}
function paintThemes() {
  $("#themes").innerHTML = Object.keys(palettes)
    .map((k) => {
      const p = palette(k),
        on = editor.map.theme === k;
      return b(
        "theme",
        `<span style="--sky:${p.sky};--hill:${p.near};--deep:${p.ink}">${on ? I("check", 16) : ""}</span>${p.label}`,
        on ? "sel" : "",
        `data-val="${k}" aria-pressed="${on}"`,
      );
    })
    .join("");
}
function tryDraft() {
  let m = editor.map;
  if (editor.dirty || m.points.length < 5) {
    notify("请先完成绘制");
    return;
  }
  let r = runFor(m);
  if (!r.valid) {
    notify(r.length > 260 ? "轨道超过 260 米，试试减少弯折" : "请从左往右画，起终点分开，轨道至少长 25 米");
    return;
  }
  draft();
  beginRide(m, "test");
}
function publishBox() {
  if (!editor || lastResult?.m.id !== "draft" || !lastResult.r.ok) return;
  show(
    `<div class="pad">${closeB()}<div class="over">试乘通过　/　READY TO RIDE</div><h2>发布你的轨道</h2>
 <div class="smallart">${canvas(editor.map)}</div><label for="pubName"><strong>地图名称</strong></label>
 <input id="pubName" type="text" maxlength="20" value="${esc(editor.map.name || "我的" + palette(editor.map.theme).label + "列车")}" autocomplete="off">
 <div class="visibility"><label><input type="radio" name="vis" value="public"> 公开到广场</label><label><input type="radio" name="vis" value="link" checked> 仅链接</label></div>
 <p class="description">公开后，其他人能在广场发现、乘坐和改画你的轨道。选「仅链接」时，拿到链接的人可访问和转发。请保留当前浏览器的存档 Cookie 以管理作品。${editor.map.parent ? "改画自《" + esc(editor.map.parent) + "》。" : ""}</p>
 <div class="error" id="pubError" role="alert"></div>${b("publish", "确认发布", "btn primary full")}</div>`,
    "narrow",
  );
}
async function publish() {
  const name = $("#pubName").value.trim(),
    mine = editor.map;
  const error = $("#pubError"),
    button = modal.querySelector("[data-a=publish]");
  if (!name) {
    error.textContent = "请输入地图名称";
    return;
  }
  if (
    !runFor(mine).ok ||
    lastResult?.m.id !== "draft" ||
    JSON.stringify(lastResult.m.points) !== JSON.stringify(mine.points)
  ) {
    error.textContent = "请重新试乘后再发布";
    return;
  }
  const visibility = $("input[name=vis]:checked").value;
  button.disabled = true;
  button.textContent = "正在验证轨道…";
  const draftKey = editor;
  try {
    const parent = byId(mine.parentId);
    const { track, duplicate } = await write("tracks", {
      name,
      points: mine.points,
      theme: mine.theme,
      visibility,
      parentId: parent?.imported ? "" : mine.parentId,
    });
    revision++;
    receive(track);
    connection = "online";
    if (draftKey !== editor || !button.isConnected) {
      save();
      return;
    }
    if (duplicate) {
      error.textContent = "你已经发布过这张地图，可以在「我的作品」里找到它。";
      return;
    }
    data.draft = null;
    if (mine.fromIsland) {
      data.hand = null;
      island.clear();
    }
    save();
    editor = null;
    if (track.private) go("mine", { tab: "maps" });
    else {
      sort = "latest";
      tag = "all";
      query = "";
      go("home", { keep: true });
    }
    detail(track);
    notify(track.private ? "已生成仅链接地图 · 点分享发给朋友" : "已发布到地图广场");
  } catch (e) {
    error.textContent = e.message + "。草稿已保留。";
  } finally {
    button.disabled = false;
    button.textContent = "确认发布";
  }
}

// Parse the default controls once while the island is idle.
let islandControls = null;
const minimalMotion = matchMedia("(prefers-reduced-motion: reduce)");
function prepareControls() {
  if (islandControls || session || page !== "classic") return;
  riding.innerHTML = rideMarkup({ classic: true, isNight: prefs.night }, flagship);
  islandControls = riding.querySelector("#scene");
  islandControls.removeAttribute("id");
}
function rideMarkup(s, m, r) {
  const { photo, fix, test } = s;
  return `<canvas id="scene" aria-label="过山车实时画面"></canvas>
 <div class="ridehead"><div><b>${esc(m.name || "我的手绘轨道")}</b><small>${photo ? "抓拍挑战　/　3 次机会" : fix ? "每日修轨　/　第二坡 " + (m.repair / 10).toFixed(1) + " 米" : test ? "发布前试乘" : "自由乘坐"}</small></div><div class="sceneActions">
 ${!photo ? b("rideNight", "夜景", "ridepill", `aria-pressed="${s.isNight}"`) : ""}
 ${b("rideSound", "声音", "ridepill", `aria-pressed="${prefs.sound}"`)}
 ${b("stop", I("x", 18) + (s.classic ? "结束乘坐" : "退出"), "ridepill")}</div></div>
 <div class="onscreen"><div><b id="velocity">0</b> km/h</div><div><b id="altitude">0</b> m</div><div><b id="percent">0</b>%</div></div>
 <div class="ridebar"><div id="journey"></div>${photo ? r.targets.map((t) => `<i style="left:${(100 * t) / r.duration}%"></i>`).join("") : ""}</div>
 <div class="viewfinder" hidden></div>
 <div class="shutterFX"></div>
 <div class="ridebottom">
 <p id="ridehint" role="status"></p>
 ${
   photo
     ? `<div class="aim"><i></i><div id="marker"></div></div>
 <div class="shotline"><div class="film" id="film">${[1, 2, 3].map((i) => `<span>0${i}</span>`).join("")}</div>
 ${b("snap", I("camera", 35), "shutter", named("抓拍，空格键"))}
 <div class="points"><b id="points">0</b><small> / 3000</small></div></div>`
     : ""
 }
 <div class="row ridetools">${!photo ? b("view", I("eye", 19) + "第一人称", "ridepill", 'id="view"') + b("slow", "慢动作", "ridepill", 'id="slow" aria-pressed="false"') + b("pause", I("pause", 15) + "暂停", "ridepill", 'id="pause"') : ""}</div>
 </div>
 <div id="loading">正在准备轨道…</div>`;
}
function beginRide(m, mode = "free") {
  if (session || !m) return;
  const r = runFor(m),
    photo = mode === "photo",
    fix = mode === "fix",
    test = mode === "test";
  if (photo && !r.photo) {
    notify("该图暂不支持抓拍");
    return;
  }
  const scrollY = page === "classic" ? 0 : window.scrollY;
  if (modal.open) dismiss();
  const s = (session = {
    m: m.official ? m : structuredClone(m),
    r,
    mode,
    photo,
    fix,
    test,
    t: 0,
    view: !photo && minimalMotion.matches ? 2 : 0,
    rate: 1,
    paused: false,
    shots: [null, null, null],
    pressed: [],
    images: [],
    last: 0,
    flashUntil: 0,
    ready: false,
  });
  s.classic = page === "classic";
  s.isNight = m.theme === "night" || (s.classic && prefs.night);
  if (!photo && s.classic && prefs.slow) s.rate = 0.28;
  if (prefs.sound) s.audio = rideAudio(r);
  // The built-in route is immutable. Start free rides immediately, while the
  // server creates the receipt. Challenge and user-map validation stays blocking.
  s.parallelStart = mode === "free" && m.official;
  s.attempt =
    !offline && r.ok && !test && !m.imported
      ? write("runs", fix ? { mode, height: m.repair, day: m.day } : { mode, id: m.id })
          .then((ticket) => {
            if (s.parallelStart) s.registered = performance.now();
            return ticket;
          })
          .catch((e) => ({
            error: e.message,
            status: e.status,
          }))
      : null;
  s.scrollY = scrollY;
  document.body.classList.add("inride");
  revealControls();
  nav.inert = root.inert = foot.inert = true;
  riding.hidden = false;
  if (s.classic && !photo && !test && m.id === "summit" && islandControls) {
    islandControls.id = "scene";
    riding.querySelector('[data-a="rideNight"]').setAttribute("aria-pressed", s.isNight);
    riding.querySelector('[data-a="rideSound"]').setAttribute("aria-pressed", prefs.sound);
  } else {
    riding.innerHTML = rideMarkup(s, m, r);
  }
  islandControls = null;
  s.hud = [$("#velocity"), $("#altitude"), $("#percent")];
  s.journey = $("#journey");
  const placeholder = $("#scene");
  const shared = s.classic && island.borrow(m, placeholder);
  s.canvas = shared ? shared.canvas : placeholder;
  s.shared = !!shared;
  // For the already rendered island, submit the first moving frame at the next
  // refresh. A separate loading frame would delay the first visible motion.
  if (shared && shared.world.three && !photo && (s.parallelStart || test)) {
    s.world = shared.world;
    if (s.view === 2) $("#view").innerHTML = I("eye", 19) + "全景";
    $("#slow").setAttribute("aria-pressed", s.rate !== 1);
    if (test) $("#ridehint").textContent = "通过试乘，抵达终点后即可发布";
    $("#loading").hidden = true;
    s.last = s.startedAt = performance.now();
    s.ready = true;
    revealControls();
    s.raf = requestAnimationFrame(tick);
    return;
  }
  requestAnimationFrame(async () => {
    if (session !== s) return;
    try {
      s.world = shared ? shared.world : world(s.canvas, s.m, r);
      s.world.setNight(s.isNight);
      s.world.draw(r.frame(0), s.view);
      if (!photo) $("#slow").setAttribute("aria-pressed", s.rate !== 1);
      if (s.attempt && !s.parallelStart) {
        const begin = await Promise.race([
          s.attempt,
          new Promise((resolve) => setTimeout(() => resolve(null), 1600)),
        ]);
        if (session !== s) return;
        if (begin?.status === 404) {
          stopRide();
          notify(begin.error);
          return;
        }
      }
      if (s.view === 2) $("#view").innerHTML = I("eye", 19) + "全景";
    } catch (e) {
      console.error(e);
      stopRide();
      notify("场景初始化失败，请检查浏览器图形支持");
      return;
    }
    if (!s.world.three) {
      if ($("#view")) $("#view").hidden = true;
      $(".ridehead small").textContent += " · 2D 兼容模式";
    }
    if (s.photo) $(".viewfinder").hidden = false;
    $("#loading").hidden = true;
    s.last = performance.now();
    s.startedAt = s.last;
    s.ready = true;
    revealControls();
    if (photo) $("#ridehint").textContent = "圆点到达圆心时，点快门或按空格";
    else
      $("#ridehint").textContent = s.fix
        ? "观察第二坡，能不能冲上去？"
        : s.test
          ? "通过试乘，抵达终点后即可发布"
          : "";
    s.raf = requestAnimationFrame(tick);
  });
}
function revealControls() {
  const s = session;
  if (!s || s.photo) return;
  riding.classList.remove("quiet");
  clearTimeout(s.hideTimer);
  if (!s.paused)
    s.hideTimer = setTimeout(() => {
      if (session === s && s.ready && !s.paused) riding.classList.add("quiet");
    }, 2400);
}
for (const event of ["pointerdown", "pointermove", "focusin"]) riding.addEventListener(event, revealControls);
function stopRide() {
  const s = session;
  if (!s) return;
  session = null;
  s.audio?.close();
  clearTimeout(s.hideTimer);
  riding.classList.remove("quiet");
  cancelAnimationFrame(s.raf);
  if (s.shared) island.restore(s.canvas);
  else s.world?.close();
  riding.innerHTML = "";
  riding.hidden = true;
  document.body.classList.remove("inride");
  nav.inert = root.inert = foot.inert = false;
  window.scrollTo(0, s.scrollY);
  if (s.classic) {
    island.show();
    prepareControls();
  }
}
function tick(now) {
  const s = session;
  if (!s) return;
  const r = s.r;
  let delta = Math.max(0, (now - s.last) / 1000);
  if (!s.paused) s.t = s.photo ? Math.max(0, (now - s.startedAt) / 1000) : s.t + delta * s.rate;
  s.last = now;
  if (!s.paused || s.redraw) {
    if (!s.paused && !s.reduced && s.world.three) {
      s.slowFrames = delta > 0.026 ? (s.slowFrames || 0) + 1 : 0;
      if (s.slowFrames >= 15) {
        s.world.lowerResolution();
        s.reduced = true;
      }
    }
    let f = r.frame(s.t);
    s.world.draw(f, s.view);
    s.redraw = false;

    s.audio?.update(f, s.rate);
    if (!s.lastHud || now - s.lastHud >= 50 || s.t >= r.duration) {
      s.lastHud = now;
      const labels = [
        Math.abs(f.v * 3.6).toFixed(0),
        f.h.toFixed(1),
        String(Math.min(100, Math.floor((f.s / r.length) * 100))),
      ];
      s.hud.forEach((el, i) => {
        if (el.textContent !== labels[i]) el.textContent = labels[i];
      });
    }
    s.journey.style.transform = "scaleX(" + clamp(s.photo ? s.t / r.duration : f.s / r.length) + ")";
    if (s.photo) photoFrame(s);
    else if (f.v < -0.08) $("#ridehint").textContent = "速度不够，开始倒滑！";
    else if (s.t > 2.8 && !s.paused && $("#ridehint").textContent) $("#ridehint").textContent = "";
    if (s.t >= r.duration) {
      if (s.photo && s.pressed.some(Boolean)) {
        $("#loading").textContent = "正在冲洗照片…";
        $("#loading").hidden = false;
        s.ready = false;
        s.raf = requestAnimationFrame(() => {
          if (session === s) {
            develop(s);
            stopRide();
            finish(s);
          }
        });
      } else {
        stopRide();
        finish(s);
      }
      return;
    }
  }
  s.raf = requestAnimationFrame(tick);
}
const total = (shots) => shots.reduce((sum, v) => sum + (v || 0), 0);
function showShot(s, index, value) {
  s.shots[index] = value;
  const film = $("#film").children[index];
  film.textContent = value || "—";
  film.className = value ? "hit" : "miss";
  $("#points").textContent = total(s.shots);
  $("#ridehint").textContent = value
    ? `${value > 900 ? "完美时机！" : value > 600 ? "拍得漂亮！" : "抓到了！"} +${value} 分`
    : "错过了这个瞬间";
  s.flashUntil = s.t + 0.62;
}
function photoFrame(s) {
  const r = s.r;
  for (let i = 0; i < 3; i++) if (s.shots[i] === null && s.t > r.targets[i] + 0.85) showShot(s, i, 0);
  const j = s.shots.indexOf(null),
    dot = $("#marker");
  let diff = j < 0 ? -4 : s.t - r.targets[j];
  dot.style.left = clamp(0.5 + diff / 1.7) * 100 + "%";
  dot.style.opacity = Math.abs(diff) < 0.85 ? 1 : 0.28;
  const ready = Math.abs(diff) <= 0.85;
  $(".aim").classList.toggle("ready", ready);
  $(".shutter").classList.toggle("ready", ready);
  if (s.t > s.flashUntil) {
    let hint =
      j < 0
        ? "抓拍结束，坐稳到终点"
        : ready
          ? `第 ${j + 1} / 3 拍 · 圆点到圆心时按下快门`
          : s.t < 1.8
            ? "圆点到达圆心时，点快门或按空格"
            : `下一拍还有 ${Math.abs(diff).toFixed(1)} 秒`;
    if ($("#ridehint").textContent !== hint) $("#ridehint").textContent = hint;
  }
}
function snap(pressedAt = performance.now()) {
  const s = session;
  if (!s?.photo || !s.ready || s.paused) return;
  const time = (pressedAt - s.startedAt) / 1000;
  const i = s.r.targets.findIndex((target, k) => !s.pressed[k] && Math.abs(time - target) <= 0.85);
  if (i < 0) {
    if (s.shots.includes(null)) {
      $("#ridehint").textContent = "还没到，等圆点开始移动";
      s.flashUntil = s.t + 0.35;
    }
    return;
  }
  s.pressed[i] = time;
  const points = shotScore(time - s.r.targets[i]);
  if (prefs.sound) sound(780, 0.068, 0.035);
  showShot(s, i, points);
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    $(".shutterFX").animate([{ opacity: 0.7 }, { opacity: 0 }], { duration: 240 });
}
// Re-render the exact input times at the end. Reading WebGL pixels must not stall the next shutter.
function develop(s) {
  try {
    s.world.photoSize?.();
    s.pressed.forEach((t, i) => {
      if (!t || !s.shots[i]) return;
      s.world.draw(s.r.frame(t), 0);
      const shot = document.createElement("canvas");
      shot.width = 336;
      shot.height = 189;
      const w = s.canvas.width,
        h = s.canvas.height,
        sw = Math.min((h * 16) / 9, w),
        sh = Math.min((w * 9) / 16, h);
      shot.getContext("2d").drawImage(s.canvas, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, shot.width, shot.height);
      s.images[i] = shot.toDataURL("image/jpeg", 0.8);
    });
  } catch {
    notify("已保留得分，浏览器无法生成部分照片");
  }
}
async function postResult(s, ticket) {
  const run = await s.attempt;
  const status = $("#syncstate");
  const message = (t) => {
    if (status?.isConnected && lastResult?.ticket === ticket) status.textContent = t;
  };
  if (!run?.attempt) {
    message("成绩仅保存在本机 · " + (run?.error || "社区连接中断"));
    return;
  }
  try {
    if (s.registered) {
      const remaining = s.registered + run.duration - performance.now();
      if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
    }
    const record = await write("runs/" + run.attempt + "/finish", {
      shots: [0, 1, 2].map((i) => (s.pressed[i] ? Math.round(s.pressed[i] * 1000) : null)),
    });
    const section = s.fix ? "fix/" + s.m.day : "photo/" + s.m.id;
    message(s.fix || (s.photo && record.score) ? "成绩已验证" : "乘坐已记录");
    if (s.fix || s.photo) {
      standingsCache.delete(section);
      await fetchBoard(section, true);
      const mine = standingsCache.get(section)?.rows?.find((row) => row.mine);
      if (mine && record.score) message("已验证 · 当前排名第 " + mine.rank + " 名");
    }
    if (!s.fix) {
      const { track } = await read("tracks/" + s.m.id);
      revision++;
      receive(track);
      if (!session && page === "home") gallery();
      if (!session && page === "board" && board === "week") render();
    }
  } catch (e) {
    message("未同步至榜单 · " + e.message);
  }
}
function finish(s) {
  const { m, r, test, fix, photo, shots } = s;
  let score = total(shots),
    best = false,
    ticket = null;
  if (r.ok && !test) {
    if (fix) {
      best = (data.repairs[m.day] ?? 0) < m.repair;
      if (best) data.repairs[m.day] = m.repair;
    } else {
      if (photo && score > 0) {
        best = (data.photos[m.id] ?? 0) < score;
        if (best) data.photos[m.id] = score;
      }
    }
    ticket = {
      serial: Date.now().toString(36),
      name: m.name,
      id: m.id,
      peak: r.peak,
      duration: r.duration.toFixed(1),
      day: fix ? m.day : dayKey(),
      repair: m.repair,
      photo,
      score,
    };
    if (photo) {
      ticket.photos = s.images;
      ticket.shots = s.shots;
    }
    data.tickets.unshift(ticket);
    data.tickets = data.tickets.slice(0, 30);
    save();
  }
  lastResult = { m, r, score, ticket, mode: s.mode, shots: s.shots, images: s.images, best };
  if (!test && !s.classic && page !== "home") render();
  if (s.classic) island.arrive(m, r);
  if (!r.ok) {
    failure(s);
    return;
  }
  const statsBlock = stats([
    ["最高时速", r.peak, "km/h"],
    ["全程用时", r.duration.toFixed(1), "秒"],
    fix
      ? ["第二坡", (m.repair / 10).toFixed(1), "m"]
      : photo
        ? ["抓拍", score, "分"]
        : ["最高点", r.top.toFixed(1), "m"],
  ]);
  let head = test
    ? "试乘通过！"
    : fix
      ? "第二个坡修好了！"
      : photo
        ? score === 3000
          ? "三次，都正好！"
          : "抓拍完成！"
        : "顺利到站！";
  const solved = fix && m.repair === (ceilingCache[m.day] ?? (ceilingCache[m.day] = highest(m.day)));
  let top = test
    ? offline
      ? "另存为独立网页，分享这条路线。"
      : "现在可以发布到广场，或生成仅链接地图。"
    : fix
      ? solved
        ? "已达到今日极限！可以查看大家的坡高了。"
        : `个人最佳 ${(data.repairs[m.day] / 10).toFixed(1)} m · 试试再升高 0.1 米。`
      : photo
        ? score > 0
          ? `${best ? "刷新个人最佳" : "个人最佳 " + data.photos[m.id] + " 分"}`
          : "这次没拍到，等圆点靠近圆心再按。零分不入榜。"
        : "已将纪念票收入「我的票夹」";
  let photos = photo
    ? `<div class="photos">${shots
        .map((v, i) => {
          const diff = Math.round((s.pressed[i] - r.targets[i]) * 1000);
          const timing = diff === 0 ? "正中" : (diff < 0 ? "早" : "晚") + (Math.abs(diff) / 1000).toFixed(2) + "s";
          return `<div>${s.images[i] ? `<img alt="第 ${i + 1} 次抓拍" src="${s.images[i]}">` : I("camera", 19)}<span>${v ? "+" + v + " · " + timing : "错过"}</span></div>`;
        })
        .join("")}</div>`
    : "";
  let actions = test
    ? `<div class="row stretch">${b("close", "继续调整", "btn outline")}${offline ? b("sendDraft", "保存可玩副本", "btn primary grow") : b("publishBox", I("check", 18) + "发布地图", "btn primary grow")}</div>`
    : fix
      ? `<div class="row stretch">${b("fixBoard", I("cup", 18) + (solved ? "查看今日排名" : "今日排行"), solved ? "btn primary grow" : "btn outline")}${solved ? b("close", "返回画板", "btn outline") : b("retryFix", "再升高 0.1 米", "btn primary grow")}</div>`
      : `<div class="row center utilities">${favButton(m)}${shareButton(m)}${m.private || m.id === "summit" ? "" : act("edit", m, I("draw", 17) + "改画一版", "btn light")}</div>
 <div class="row stretch">${photo ? (m.imported || offline ? b("mine", "我的票夹", "btn outline") : act("mapBoard", m, I("cup", 17) + "本图榜单", "btn outline")) : r.photo ? act("shoot", m, I("camera", 17) + "挑战抓拍", "btn outline") : act("ride", m, I("repeat", 17) + "再坐一次", "btn outline")}${photo ? act("shoot", m, "再拍一次", "btn primary grow") : act("another", m, "下一张地图 " + I("advance", 17), "btn primary grow")}</div>`;
  modalMap = m;
  show(
    `<div class="result"><div class="stub">${I("ticket", 24)} ${test ? "试乘记录" : "乘车纪念票"}<span>${ticket ? ticket.day : "PREVIEW"}</span></div>${closeB()}
 <div class="smallart">${canvas(m)}</div><div class="stamp">${I("check", 22)} 到站</div>
 <div class="resultbody"><h2>${head}</h2><p class="routeText">${esc(m.name || "我的手绘轨道")}　·　${esc(m.author)}</p>${photos}<div class="stats">${statsBlock}</div>
 <p class="description">${top}${s.attempt ? '<span id="syncstate" role="status">正在验证这趟乘坐…</span>' : ""}</p>${actions}
 ${test && !offline ? b("sendDraft", I("share", 16) + (m.help ? "把修好的轨道发回去" : "只分享副本，不上传到广场"), "link dl") : ""}${ticket ? b("download", I("save", 16) + "保存纪念票图片", "link dl", `data-val="${ticket.serial}"`) : ""}</div></div>`,
    "resultBox",
  );
  if (s.attempt) postResult(s, ticket);
}
function failure(s) {
  const { m, r, fix } = s;
  const far = r.at(r.far).point,
    percent = Math.round((r.far / r.length) * 100);
  const x = (far.x / 68 + 0.5) * 100,
    y = 100 - ((far.y - 2.65) / 23) * 100;
  const text = fix
    ? "把第二个坡调低一些再试。成功后可以每次升高 0.1 米，慢慢找极限。"
    : "把卡住的坡调低，或将前面的第一个坡画高一点。当前轨道保留在草稿里。";
  show(
    `<div class="pad">${closeB()}<div class="over">试乘记录　/　${percent}%</div><h2>${r.outcome === "rollback" ? "倒滑了，再修一下" : "还没抵达终点"}</h2>
 <div class="paper fail"><div class="graph">${boardArt(m.points, "fail")}<i style="left:${clamp(x, 1, 99)}%;top:${clamp(y, 1, 99)}%"></i></div></div>
 <p class="description">红圈标出了最远位置，离地约 ${far.y.toFixed(1)} 米。${text}</p><div class="row stretch">
 ${b("retry", "再看一次", "btn outline")}${b("close", I("draw", 18) + (fix ? "去调第二个坡" : "返回画板"), "btn primary grow")}</div>${s.test ? b("askRepair", I("share", 16) + "请朋友帮我修", "link dl") : ""}</div>`,
    "narrow",
  );
}

function shareDraft(repair) {
  const m = lastResult?.m;
  if (!m || m.id !== "draft" || repair === lastResult.r.ok) return;
  const url = new URL(location.href);
  url.search = "";
  url.hash = "";
  const copy = { ...m, name: m.name.trim() || (repair ? "卡在坡顶的列车" : m.help ? "修好的列车" : "我的过山车") };
  url.hash = (repair ? "help=" : "code=") + pack(copy);
  show(
    `<div class="pad">${closeB()}<div class="over">DRAW YOUR RIDE</div>
 <h2>${repair ? "请朋友帮我修" : "分享这条轨道"}</h2>
 <p class="description">${repair ? "朋友打开链接就能看到小车卡在哪里，修改后可以发回给你。" : "朋友打开链接就能直接乘坐。"} 链接包含轨道副本，不进入广场，转发后无法撤回。</p>
 ${portableButton(copy, repair)}
 <div class="copyrow" ${offline ? "hidden" : ""}><input type="text" readonly id="linkbox"  aria-label="地图链接" value="${esc(url.href)}">${b("copyLink", I("copy", 17) + "复制链接", "btn primary")}</div></div>`,
    "narrow",
  );
}
function offerRepair(code) {
  incoming = unpack(code, { repair: true });
  const r = runFor(incoming),
    far = r.at(r.far).point;
  const x = clamp(far.x / 68 + 0.5) * 100,
    y = 100 - clamp((far.y - 2.65) / 23) * 100;
  show(
    `<div class="pad">${closeB()}<div class="over">好友求修</div><h2>${esc(incoming.name)}</h2>
 <div class="paper fail"><div class="graph">${boardArt(incoming.points, "fail")}<i style="left:${x}%;top:${y}%"></i></div></div>
 <p class="description">车在红圈处失速了。试着把后面的坡顶降低一点，试乘到站后就能把副本发回给朋友。</p>
 ${b("takeRepair", I("draw") + "我来修", "btn primary full")}</div>`,
    "narrow",
  );
}
function actOn(el) {
  const { a, id, val } = el.dataset,
    m = byId(id),
    s = session;
  if (s) {
    if (a === "stop") {
      stopRide();
      return;
    }
    if (!s.ready) return;
    if (a === "snap") {
      snap();
      return;
    }
    if (a === "rideSound") {
      toggleSound();
      el.setAttribute("aria-pressed", prefs.sound);
      if (prefs.sound) {
        s.audio = rideAudio(s.r);
        if (s.paused) s.audio?.pause(true);
      } else {
        s.audio?.close();
        s.audio = null;
      }
      return;
    }
    if (s.photo) return;
    if (a === "rideNight") {
      s.isNight = !s.isNight;
      if (s.classic) prefs.night = s.isNight;
      s.world.setNight(s.isNight);
      s.redraw = true;
      el.setAttribute("aria-pressed", s.isNight);
      return;
    }
    switch (a) {
      case "view":
        s.view = (s.view + 1) % 3;
        s.redraw = true;
        el.innerHTML = I("eye", 19) + ["第一人称", "追随", "全景"][s.view];
        break;
      case "slow":
        s.rate = s.rate === 1 ? 0.28 : 1;
        if (s.classic) prefs.slow = s.rate !== 1;
        el.setAttribute("aria-pressed", s.rate === 1 ? "false" : "true");
        break;
      case "pause":
        s.paused = !s.paused;
        s.audio?.pause(s.paused);
        revealControls();
        el.innerHTML = I(s.paused ? "play" : "pause", 15) + (s.paused ? "继续" : "暂停");
        $("#ridehint").textContent = s.paused ? "已暂停" : "";
        s.last = performance.now();
        break;
    }
    return;
  }
  switch (a) {
    case "classic":
    case "home":
    case "mine":
    case "repair":
    case "board":
      go(a);
      break;
    case "refresh":
      refreshCatalog();
      break;
    case "more":
      refreshCatalog(true);
      break;
    case "reloadBoard":
      standingsCache.clear();
      render();
      break;
    case "info":
      info();
      break;
    case "prev":
    case "next":
    case "pick":
      heroIndex = a === "pick" ? +val : (heroIndex + (a === "prev" ? picks.length - 1 : 1)) % picks.length;
      $("#feature").outerHTML = feature();
      paint($("#feature"));
      gallery();
      break;
    case "sort":
      sort = val;
      $("#sort")
        .querySelectorAll("button")
        .forEach((t) => {
          t.classList.toggle("sel", t.dataset.val === sort);
          t.setAttribute("aria-pressed", t.dataset.val === sort);
        });
      gallery();
      break;
    case "reset":
      query = "";
      sort = "popular";
      tag = "all";
      render();
      break;
    case "fav":
      toggleFav(m);
      break;
    case "detail":
    case "free":
      detail(m);
      break;
    case "photo":
      detail(m, "photo");
      break;
    case "share":
      share(m);
      break;
    case "copy":
      copy();
      break;
    case "takeRepair":
      startEditor(incoming);
      break;
    case "askRepair":
      shareDraft(true);
      break;
    case "sendDraft":
      shareDraft(false);
      break;
    case "downloadRoute":
      downloadRoute(el);
      break;
    case "copyLink":
      copy(true);
      break;
    case "report":
      report(m);
      break;
    case "sendReport":
      sendReport(m, val);
      break;
    case "import":
      importMap();
      break;
    case "restore":
      restore();
      break;
    case "ride":
      beginRide(m, "free");
      break;
    case "shoot":
      beginRide(m, "photo");
      break;
    case "shootSelected":
      beginRide(byId(focusId), "photo");
      break;
    case "another": {
      const list = publicMaps();
      detail(list[(list.findIndex((z) => z.id === id) + 1) % list.length]);
      break;
    }
    case "close":
      dismiss();
      break;
    case "minetab":
      category = val;
      render();
      break;
    case "boardtab":
      board = val;
      standingsCache.clear();
      render();
      break;
    case "fixBoard":
      go("board", { board: "fix" });
      break;
    case "mapBoard":
      go("board", { board: "photo", id });
      break;
    case "new":
      startEditor(null);
      break;
    case "editHand":
      editHand();
      break;
    case "edit":
      startEditor(m);
      break;
    case "resume":
      resume();
      break;
    case "replace":
      data.draft = null;
      save();
      startEditor(m, true);
      if (m) draft();
      break;
    case "deleteDraft":
      confirmAction("舍弃这份草稿？", "本机尚未发布的轨道将被清除。", "confirmDraft", "舍弃草稿");
      break;
    case "confirmDraft":
      data.draft = null;
      save();
      dismiss();
      render();
      break;
    case "remove":
      confirmAction(
        m.mine ? "收回这张地图？" : "移除这张地图？",
        m.mine
          ? "地图会退出广场，原链接失效。已经导出的地图码副本仍然可用。"
          : "移除本机地图和关联车票，不影响他人的作品。",
        "confirmed",
        m.mine ? "确认收回" : "确认移除",
        idAttr(m),
      );
      break;
    case "confirmed":
      removeMap(m);
      break;
    case "theme":
      editor.map.theme = val;
      paintThemes();
      draft();
      break;
    case "sample":
      pushUndo(editor.map.points);
      editor.map.points = copyPts(m.points);
      editor.mode = "move";
      updateEditor();
      draft();
      break;
    case "undo":
      if (editor.undo.length) {
        editor.map.points = editor.undo.pop();
        if (!editor.map.points.length) editor.mode = "draw";
        updateEditor();
        draft();
      }
      break;
    case "clear":
      pushUndo(editor.map.points);
      editor.map.points = [];
      editor.mode = "draw";
      updateEditor();
      draft();
      break;
    case "pen":
      editor.mode = val;
      updateEditor();
      break;
    case "try":
      tryDraft();
      break;
    case "retry":
      beginRide(lastResult.m, lastResult.mode);
      break;
    case "testFix":
      if (dayKey() !== repairDay) {
        go("repair", { reset: true });
        notify("已切换至新一天的题目");
      } else beginRide(challenge, "fix");
      break;
    case "higher":
    case "lower":
      setHeight(challenge.repair + (a === "higher" ? 1 : -1));
      break;
    case "factory":
      setHeight(repairStart);
      break;
    case "retryFix":
      dismiss();
      if (challenge.repair < repairStart) setHeight(challenge.repair + 1);
      break;
    case "publishBox":
      publishBox();
      break;
    case "publish":
      publish();
      break;
    case "download": {
      let t = data.tickets.find((t) => t.serial === val);
      if (t) exportPass(t).catch(() => notify("车票图片保存失败，请重试"));
      break;
    }
  }
}
let backdropPressed = false;
document.addEventListener("pointerdown", (e) => {
  backdropPressed = e.target === modal;
  if (session?.photo && e.isPrimary && e.button === 0 && e.target.closest('[data-a="snap"]')) {
    e.preventDefault();
    snap(e.timeStamp);
  }
});
document.addEventListener("click", (e) => {
  let el = e.target.closest("button[data-a]");
  if (el?.dataset.a === "snap" && e.detail > 0) return;
  if (el && !el.disabled) actOn(el);
  else if (e.target === modal && backdropPressed && !modal.classList.contains("resultBox")) {
    let rect = modal.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)
      dismiss();
  }
});
modal.addEventListener("cancel", (e) => {
  e.preventDefault();
  dismiss();
});
document.addEventListener("keydown", (e) => {
  if (!session) return;
  if (e.code === "Escape") {
    e.preventDefault();
    stopRide();
    return;
  }
  if (e.code === "Space" && !e.repeat) {
    if (!session.photo && document.activeElement?.closest?.("#riding button")) return;
    e.preventDefault();
    if (session.photo) snap(e.timeStamp);
    else $("#pause")?.click();
  }
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden || !session) return;
  if (session.photo) {
    stopRide();
    notify("抓拍中断，本趟未计分");
  } else if (!session.paused && session.ready) $("#pause").click();
});
let resizeTimer;
window.addEventListener("resize", () => {
  if (session) {
    session.world?.resize();
    session.redraw = true;
    return;
  }
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => paint(), 140);
});
const island = createIsland({
  runFor,
  notify,
  getDraft: () => data.hand,
  onDraft(m) {
    m.fromIsland = true;
    data.hand = m;
    save();
  },
  onRide(m) {
    if (m.id === "draft") {
      const r = runFor(m);
      if (!r.valid) {
        notify("请从左往右画长一些，让起点和终点分开");
        return;
      }
      editor = { map: m, undo: [], mode: "move", dirty: false };
      beginRide(m, "test");
    } else beginRide(byId(m.id) || m);
  },
  onEditor(m) {
    if (m.id === "draft") {
      if (data.draft && !data.draft.fromIsland) {
        confirmAction(
          "替换画板草稿？",
          "刚才手绘的轨道会保留。进入精调将替换另一份尚未发布的画板草稿。",
          "editHand",
          "进入精调",
        );
      } else editHand();
    } else detail(byId(m.id) || m);
  },
});
function editHand() {
  if (!data.hand) return;
  data.draft = structuredClone(data.hand);
  save();
  resume();
}
async function boot() {
  const hash = new URLSearchParams(location.hash.slice(1) || (offline ? openingRoute : "")),
    map = hash.get("map"),
    code = hash.get("code");
  const view = new URL(location.href).searchParams.get("view");
  if (offline)
    document.querySelector("#classic .index").onclick = (e) => {
      e.preventDefault();
      info();
    };
  const target = { discover: "home", mine: "mine", repair: "repair", board: "board", studio: "studio" }[view];
  if (hash.has("help")) {
    page = "home";
    render();
    refreshCatalog();
    try {
      offerRepair(hash.get("help"));
    } catch {
      notify("无法读取这份求修邀请，请核对链接");
    }
    return;
  }
  if (map || code) {
    page = "home";
    render();
    refreshCatalog();
    if (code) {
      try {
        const m = unpack(code),
          known = maps().find((t) => pack(t) === pack(m));
        if (!known) {
          data.imports.unshift(m);
          save();
        }
        detail(known || m);
      } catch {
        notify("无法还原这条路线，请核对地图码");
      }
      return;
    }
    if (!/^[a-z0-9]{1,32}$/.test(map)) {
      notify("无效的地图链接");
      return;
    }
    const original = byId(map);
    if (original?.official) {
      detail(original);
      return;
    }
    show(`<div class="pad">${closeB()}<h2>正在读取轨道…</h2></div>`, "narrow");
    const token = modal.firstElementChild;
    try {
      const { track } = await read("tracks/" + encodeURIComponent(map));
      if (!token.isConnected) return;
      receive(track);
      revision++;
      detail(track);
    } catch (e) {
      if (!token.isConnected) return;
      show(
        `<div class="pad">${closeB()}<h2>无法打开这张地图</h2><p class="description">${esc(e.message)}</p>${b("home", "去看看其他地图", "btn primary full")}</div>`,
        "narrow",
      );
    }
  } else if (target === "studio") {
    if (data.draft) resume();
    else startEditor(null);
  } else if (["home", "board", "mine", "repair"].includes(target)) go(target);
  else {
    page = "classic";
    render();
  }
}
window.addEventListener("online", () => refreshCatalog());
window.addEventListener("hashchange", () => {
  if (!session) {
    island.leave();
    dismiss();
    boot();
  }
});
boot();
