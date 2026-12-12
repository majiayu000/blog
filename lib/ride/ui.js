const icons = {
  logo: '<path d="M2 20C6 20 5 3 9 4s3.5 14 9 13c6.5-1.2 2-8-1.5-5.5C12 15 18 20 22 20M3 22h18M7 12v7M11 9v10M14 16v3"/>',
  grid: '<path d="m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15M16 6v15"/>',
  compass: '<circle cx="12" cy="12" r="9.4"/><path d="m16 8-2.7 5.3L8 16l2.7-5.3z"/>',
  flag: '<path d="M5 21V4c4-4 9 3 15 0v10c-6 3-11-4-15 0"/>',
  cup: '<path d="M6 4h12v4c0 11-12 11-12 0zM6 6H2v1q0 5 5 5m11-6h4v1q0 5-5 5M12 16v4m-5 1h10"/>',
  ticket:
    '<path d="M4 5h16a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6V7a2 2 0 0 1 2-2Zm11 0v2m0 4v2m0 4v2"/>',
  draw: '<path d="M3 21l1.1-5.5L16.7 3a2.2 2.2 0 0 1 3.2 0L21 4.1a2.2 2.2 0 0 1 0 3.2L8.5 19.9 3 21Zm11-15 4 4M4 16l4 4"/>',
  star: '<path d="m12 2 3.1 6.35L22 9.4l-5 4.9 1.17 6.9L12 18l-6.17 3.2L7 14.3 2 9.4l6.9-1.05z"/>',
  heart:
    '<path d="M20.7 5.75C18.4 3.3 14 3.5 12 6.7c-2-3.2-6.4-3.4-8.7-.95-3.7 4 .6 9.35 8.7 15 8.1-5.65 12.4-11 8.7-15Z"/>',
  play: '<path d="M6 4.9a1.45 1.45 0 0 1 2.2-1.25l12 7.1a1.45 1.45 0 0 1 0 2.5l-12 7.1A1.45 1.45 0 0 1 6 19.1Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 4v16m8-16v16" stroke-width="5"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  advance: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  speed: '<path d="M4 19A10 10 0 1 1 20 19H4Zm8-5 5-6M4 12h1m14 0h1M12 6V5"/><circle cx="12" cy="14" r="1.5"/>',
  loop: '<path d="M1 19c7 0 18-2 18-9a7 7 0 1 0-14 0c0 7 11 9 18 9"/>',
  camera:
    '<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  share:
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10.5 6-4m-6 7 6 4"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  repeat: '<path d="M3 5v6h6M3 11a9 9 0 1 1 .8 5"/>',
  save: '<path d="M12 3v11m-5-5 5 5 5-5M3 15v3a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-3"/>',
  add: '<path d="M12 4v16M4 12h16"/>',
  minus: '<path d="M4 12h16"/>',
  person: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  mountain: '<path d="M2 20 12 3l10 17zM8 10l2.5 2 2-2 3 1"/>',
  sparkle: '<path d="M10 4q.5 8 8 9-7.5 1-8 9-.5-8-8-9 7.5-1 8-9ZM19 2v6m-3-3h6"/>',
  eye: '<path d="M2 12S6 5 12 5s10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  edit: '<path d="M3 6h6m5 0h7M3 18h12m4 0h2M3 12h3m4 0h11"/><circle cx="12" cy="6" r="2.25"/><circle cx="8" cy="12" r="2.25"/><circle cx="17" cy="18" r="2.25"/>',
  import: '<path d="M8 7V4h12v16H8v-3M2 12h13m-5-5 5 5-5 5"/>',
  redo: '<path d="M3 10h11c9 0 9 10 0 10h-2M9 4l-6 6 6 6"/>',
  trash: '<path d="M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-7 4v6m4-6v6"/>',
};
export const icon = (k, s = 19, fill = false) =>
  `<svg class="ic ic-${k}" width="${s}" height="${s}" aria-hidden="true" viewBox="0 0 24 24" fill="${fill ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[k] || ""}</svg>`;
export const escape = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" })[c],
  );
export const fmt = (n) => n.toLocaleString("zh-CN");
export function avatar(name, size = 26) {
  let i = [...name].reduce((n, v) => n + v.codePointAt(0), 0);
  let palette = ["#FDC95F", "#91D0BE", "#FFC0A4", "#9CB6E2", "#EC9B7E", "#BED09B", "#DEB1CF", "#A6D3D7"];
  let hair = ["#263f3f", "#995037", "#483637", "#d17e49", "#243d51"][i % 5];
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true" class="avatar"><circle cx="20" cy="20" r="20" fill="${palette[i % 8]}"/><path d="M6 40q4-13 14-13t14 13" fill="${hair}"/><ellipse cx="20" cy="20" rx="12" ry="12.2" fill="#ffe3bb"/><path d="${i % 3 === 0 ? "M7 21Q4 6 18 6Q36 4 33 23L26 13Q17 21 7 21" : i % 3 === 1 ? "M7 22Q3 7 14 7Q30 1 33 19L25 15 24 18 19 14 17 17 10 16Z" : "M7 22Q7 5 21 6Q33 6 33 22L28 20 26 13Q20 18 11 17L10 22Z"}" fill="${hair}"/><g fill="#283435"><circle cx="15" cy="21" r="1.45"/><circle cx="25" cy="21" r="1.45"/></g><path d="M18 25q2 2 4 0" fill="none" stroke="#784132" stroke-width="1.4" stroke-linecap="round"/>${i % 2 ? '<path d="M9 14q0-10 11-10t12 10Z" fill="#c04930"/><path d="M7 14h25" stroke="#fff7d6" stroke-width="3" stroke-linecap="round"/>' : ""}</svg>`;
}
