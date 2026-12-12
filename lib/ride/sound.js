import { clamp, rng } from "./engine.js";
let context, noise;
// Synthesis is tied to distance and real wheel speed, including on a rollback.
export function rideAudio(run) {
  if (!window.AudioContext) return null;
  try {
    context ??= new AudioContext();
    const c = context;
    if (c.state === "suspended") c.resume().catch(() => {});
    if (!noise) {
      noise = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
      const rand = rng(7951),
        data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = rand() * 2 - 1;
    }
    const out = c.createGain(),
      compressor = c.createDynamicsCompressor();
    compressor.threshold.value = -19;
    compressor.ratio.value = 5;
    compressor.attack.value = 0.006;
    out.gain.value = 0.46;
    out.connect(compressor).connect(c.destination);
    const echo = c.createDelay();
    echo.delayTime.value = 0.068;
    const wet = c.createGain();
    wet.gain.value = 0;
    echo.connect(wet).connect(out);
    const sources = [];
    function layer(type, hz, q = 1) {
      const source = c.createBufferSource(),
        filter = c.createBiquadFilter(),
        vol = c.createGain();
      source.buffer = noise;
      source.loop = true;
      filter.type = type;
      filter.frequency.value = hz;
      filter.Q.value = q;
      vol.gain.value = 0;
      source.connect(filter).connect(vol);
      vol.connect(out);
      vol.connect(echo);
      source.start(0, sources.length * 0.53);
      sources.push(source);
      return { filter, vol, source };
    }
    const air = layer("lowpass", 330, 0.5),
      wheels = layer("bandpass", 90, 1.35),
      whistle = layer("bandpass", 1500, 3.5),
      rattle = layer("bandpass", 1720, 1.5);
    let lastTime = -1,
      previous = -1,
      pulse = -1,
      released = false,
      stop = false;
    const variation = rng(7821);
    function impact(hz, gain, duration, delay = 0) {
      const now = c.currentTime + delay;
      const src = c.createBufferSource(),
        filter = c.createBiquadFilter(),
        level = c.createGain();
      src.buffer = noise;
      filter.type = "bandpass";
      filter.frequency.value = hz * (0.94 + 0.12 * variation());
      filter.Q.value = 1.65;
      level.gain.setValueAtTime(gain * (0.88 + variation() * 0.23), now);
      level.gain.exponentialRampToValueAtTime(0.001, now + duration);
      src.connect(filter).connect(level);
      level.connect(out);
      level.connect(echo);
      src.start(now, variation() * 2.2, duration);
    }
    const set = (param, target) => param.setTargetAtTime(target, c.currentTime, 0.057);
    return {
      update(f, rate) {
        if (stop || c.currentTime - lastTime < 0.022) return;
        lastTime = c.currentTime;
        const speed = Math.abs(f.v),
          u = clamp(speed / 34),
          v = clamp(speed / 25),
          s = f.s,
          climbing = s < run.lift;
        const enclosed = run.alpine ? clamp((s - run.bottom + 4) / 6) * clamp((run.bottom + 29 - s) / 5) : 0;
        const braking = run.alpine && s > run.brake;
        const rush = (0.02 + u * u * 0.64) * (0.93 + 0.07 * Math.sin(s * 0.22));
        set(air.vol.gain, rush);
        set(air.filter.frequency, 280 + u * 1870);
        set(wheels.vol.gain, (0.12 + v * 0.82 + enclosed * 0.46) * clamp(speed / 2));
        set(wheels.filter.frequency, (85 + speed * 4.4) * rate ** 0.35);
        set(whistle.vol.gain, braking ? 0.28 * v : u * u * 0.073);
        set(whistle.filter.frequency, braking ? 2260 : 650 + speed * 35);
        set(rattle.vol.gain, climbing ? 0.12 : 0.06 * u);
        set(wet.gain, enclosed * 0.68);
        const index = Math.floor(s / (climbing ? 0.72 : 6.4));
        if (index !== pulse && speed > 0) {
          if (climbing) {
            impact(1150, 0.28, 0.071);
            impact(335, 0.66, 0.085);
            impact(790, 0.12, 0.034, 0.044);
          } else {
            impact(176, 0.5 * v, 0.05);
            impact(290, 0.29 * v, 0.044, 0.94 / Math.max(5, speed));
          }
          pulse = index;
        }
        if (run.alpine && !released && previous === 0 && speed > 0 && s >= run.hold) {
          impact(235, 1.65, 0.42);
          impact(2100, 0.44, 0.12);
          released = true;
        }
        if (braking && previous > 3.2 && speed <= 3.2) impact(1140, 0.57, 0.28);
        previous = speed;
      },
      pause(paused) {
        set(out.gain, paused ? 0 : 0.46);
      },
      close() {
        if (stop) return;
        stop = true;
        set(out.gain, 0);
        for (const source of sources) source.stop(c.currentTime + 0.25);
        setTimeout(() => {
          out.disconnect();
          compressor.disconnect();
          echo.disconnect();
        }, 360);
      },
    };
  } catch {
    return null;
  }
}
