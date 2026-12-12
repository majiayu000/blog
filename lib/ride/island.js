import { clamp, quant, flagship } from "./engine.js";
import { world } from "./world.js";

let audio;
export function tone(freq = 520, duration = 0.152, gain = 0.045, wave = "sine") {
  if (!window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === "suspended") audio.resume().catch(() => {});
  const osc = audio.createOscillator(),
    volume = audio.createGain(),
    t = audio.currentTime;
  osc.type = wave;
  osc.frequency.value = freq;
  volume.gain.value = gain;
  volume.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  osc.connect(volume).connect(audio.destination);
  osc.start();
  osc.stop(t + duration + 0.006);
}
export const prefs = { sound: true, slow: false, night: false };
try {
  prefs.sound = localStorage.getItem("ride.muted") !== "1";
} catch {}
export function toggleSound() {
  prefs.sound = !prefs.sound;
  try {
    localStorage.setItem("ride.muted", prefs.sound ? "0" : "1");
  } catch {}
}

export function createIsland({ runFor, onRide, onDraft, onEditor, getDraft, notify }) {
  const $ = (id) => document.getElementById(id);
  const draw = $("sketch"),
    ctx = draw.getContext("2d");
  let map = flagship,
    view = 2,
    editing = false,
    stroke = null,
    preview = null,
    raf = 0,
    lastTime = 0;
  let lastFrame = 0,
    until = 0;
  const readout = [...$("readout").querySelectorAll("b")];
  function stats(speed, height, progress) {
    const values = [Math.round(Math.abs(speed) * 3.6), height.toFixed(1), Math.floor(progress * 100) + "%"];
    readout.forEach((el, i) => {
      if (el.textContent !== String(values[i])) el.textContent = values[i];
    });
  }
  function graph() {
    ctx.clearRect(0, 0, 1040, 426);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#17655d20";
    ctx.beginPath();
    for (let i = 1; i < 21; i++) {
      ctx.moveTo(i * 52, 0);
      ctx.lineTo(i * 52, 426);
    }
    for (let i = 1; i < 9; i++) {
      ctx.moveTo(0, i * 52);
      ctx.lineTo(1040, i * 52);
    }
    ctx.stroke();
    const pts = (stroke?.points || map.points).map(([x, y]) => [21 + x * 998, 402 - y * 373]);
    ctx.beginPath();
    ctx.strokeStyle = "#ea4621";
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.lineWidth = editing ? 6 : 9;
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    function dot(pos, col) {
      ctx.beginPath();
      ctx.fillStyle = col;
      ctx.arc(...pos, 13, 0, Math.PI * 2);
      ctx.fill();
    }
    if (pts.length) {
      dot(pts[0], "#154f56");
      dot(pts.at(-1), "#ec4a27");
    }
  }
  function ui() {
    $("classic").classList.toggle("editing", editing);
    $("classic").classList.toggle("night", prefs.night);
    $("islandSketch").textContent = editing ? "完成绘制" : "画轨道";
    $("islandView").textContent = ["第一人称", "追随", "全景"][view];
    $("islandSlow").setAttribute("aria-pressed", prefs.slow);
    $("islandNight").setAttribute("aria-pressed", prefs.night);
    $("islandSound").setAttribute("aria-pressed", prefs.sound);
    $("islandMore").textContent = map.id === "draft" ? "精调轨道" : "地图详情";
    $("islandRestore").hidden = !getDraft() || map.id === "draft" || editing;
    $("hint").textContent = editing
      ? "在方格内一笔画出轨道 · 可画回环，绿点为起点"
      : map.id === "draft"
        ? "试乘到站就能发布 · 拖动场景环视"
        : map.id === "summit"
          ? `云岭断崖 · 86° 俯冲 · ${runFor(map).peak} km/h · 戴上耳机体验前排`
          : "拖动背景环视 · 也可以去地图广场坐别人的车";
    graph();
  }
  function redraw(now) {
    raf = 0;
    if (!preview || $("classic").hidden || document.body.classList.contains("inride")) return;
    preview.draw(runFor(map).frame(lastFrame), view, lastTime ? clamp((now - lastTime) / 1000, 0.01, 0.12) : 0.08);
    lastTime = now;
    if (now < until) raf = requestAnimationFrame(redraw);
  }
  function wake() {
    until = performance.now() + 470;
    if (!raf) raf = requestAnimationFrame(redraw);
  }
  function leave() {
    cancelAnimationFrame(raf);
    raf = 0;
    if (preview) {
      preview.close();
      preview = null;
    }
  }
  function show() {
    if (!preview) {
      const canvas = document.createElement("canvas");
      canvas.className = "islandScene";
      $("studio").querySelector(".islandScene")?.remove();
      $("studio").prepend(canvas);
      try {
        preview = world(canvas, map, runFor(map), wake);
        for (const ev of ["pointerdown", "pointermove", "wheel", "pointerup"]) {
          canvas.addEventListener(ev, (e) => {
            if (ev !== "pointermove" || e.buttons || e.pointerType === "touch") wake();
          });
        }
      } catch (e) {
        console.error("Island render unavailable", e.name);
        canvas.remove();
        notify("3D 暂不可用，可前往地图广场");
      }
    }
    if (preview) {
      preview.setNight(prefs.night);
      $("islandView").hidden = $("islandNight").hidden = !preview.three;
      preview.resize();
      wake();
    }
    const r = runFor(map),
      f = r.frame(lastFrame);
    stats(0, f.h, f.s / r.length);
    ui();
  }
  function apply(m) {
    const r = runFor(m);
    preview?.updateTrack(r, m);
    preview?.reset();
    map = m;
    lastFrame = 0;
    view = 2;
    if (!preview || !editing || m.id !== "draft" || !$("classic").classList.contains("editing")) {
      show();
      return;
    }
    stats(0, r.frame(0).h, 0);
    $("islandMore").textContent = "精调轨道";
    $("islandView").textContent = "全景";
    graph();
    wake();
  }
  function point(e) {
    const r = draw.getBoundingClientRect();
    return [
      clamp((((e.clientX - r.left) / r.width) * 1040 - 21) / 998),
      clamp((402 - ((e.clientY - r.top) / r.height) * 426) / 373),
    ];
  }
  draw.onpointerdown = (e) => {
    if (e.button !== 0 || stroke) return;
    if (!editing) {
      editing = true;
      ui();
      return;
    }
    draw.setPointerCapture(e.pointerId);
    stroke = { id: e.pointerId, points: [point(e)] };
    graph();
  };
  draw.onpointermove = (e) => {
    if (!stroke || stroke.id !== e.pointerId) return;
    const p = point(e),
      b = stroke.points.at(-1);
    if (Math.hypot(p[0] - b[0], p[1] - b[1]) > 0.012 && stroke.points.length < 1400) {
      stroke.points.push(p);
      graph();
    }
  };
  draw.onpointercancel = () => {
    stroke = null;
    graph();
  };
  draw.onpointerup = (e) => {
    if (!stroke || e.pointerId !== stroke.id) return;
    const pts = stroke.points;
    stroke = null;
    if (pts.length < 5) {
      notify("线条太短，已保留上一张图");
      graph();
      return;
    }
    const points = quant(
      pts.length <= 144
        ? pts
        : Array.from({ length: 144 }, (_, i) => pts[Math.round((i / 143) * (pts.length - 1))]),
    );
    const m = { id: "draft", theme: "island", name: "", author: "你", points };
    const r = runFor(m);
    if (r.length > 260) {
      notify("轨道超过 260 米，请减少几处弯折");
      graph();
      return;
    }
    onDraft(m);
    apply(m);
  };
  $("islandSketch").onclick = () => {
    editing = !editing;
    stroke = null;
    ui();
  };
  $("islandStart").onclick = () => {
    if (stroke) return;
    if (editing) {
      editing = false;
      ui();
    }
    onRide(map);
  };
  $("islandMore").onclick = () => onEditor(map);
  $("islandRestore").onclick = () => {
    const m = getDraft();
    if (m) {
      editing = true;
      apply(m);
    }
  };
  $("islandView").onclick = () => {
    view = (view + 1) % 3;
    ui();
    wake();
  };
  $("islandSlow").onclick = () => {
    prefs.slow = !prefs.slow;
    ui();
  };
  $("islandNight").onclick = () => {
    prefs.night = !prefs.night;
    preview?.setNight(prefs.night);
    ui();
    wake();
  };
  $("islandSound").onclick = () => {
    toggleSound();
    if (prefs.sound) tone();
    ui();
  };
  $("restart").onclick = () => {
    stroke = null;
    editing = false;
    prefs.night = prefs.slow = false;
    apply(flagship);
    notify("已恢复预设轨道");
  };
  window.addEventListener("resize", () => {
    if (preview) {
      preview.resize();
      wake();
    }
  });
  return {
    show,
    leave,
    borrow(m, placeholder) {
      if (!preview || m.id !== map.id || m.theme !== map.theme) return null;
      cancelAnimationFrame(raf);
      raf = 0;
      const canvas = $("studio").querySelector(".islandScene");
      canvas.id = "scene";
      placeholder.replaceWith(canvas);
      return { canvas, world: preview };
    },
    restore(canvas) {
      canvas.removeAttribute("id");
      $("studio").prepend(canvas);
    },
    stats,
    arrive(m, run) {
      if (m.id === map.id) {
        lastFrame = run.duration;
        view = 2;
        show();
        $("msg").textContent = run.ok ? "抵达终点" : "动能不足，开始倒滑";
      }
    },
    clear() {
      if (map.id === "draft") {
        leave();
        map = flagship;
        lastFrame = 0;
        editing = false;
      }
    },
  };
}
