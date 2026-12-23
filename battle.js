/* Jang sahnasi: haqiqiy figuralar — piyoda, otliq, fil, tuya, kema, to'p, tank; yurish va jang animatsiyasi */
window.HBattle = (() => {
  const COL = { gold: "#e8a200", red: "#d7263d", turq: "#0b93a8", green: "#2f9e44", white: "#5c7cfa", purple: "#7b4fd6" };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const K = "#26304a", SKIN = "#f1c49b";

  /* Har bir jang uchun mos qo'shin turlari: a, b — birlik turlari (navbat bilan), t — joy */
  const KIND = {
    "7-uzb|4|1": ["cav,inf,ele", "cav,harch"], "7-uzb|5|1": ["cav,ele,cav", "harch,cav"], "7-uzb|6|2": ["harch,cav", "cav"],
    "7-uzb|7|6": ["harch", "inf,arch"], "7-uzb|9|3": ["harch", "inf,arch"], "7-uzb|11|2": ["cav,camel,inf", "inf,arch"],
    "7-uzb|12|3": ["cav,camel", "inf,arch"], "7-uzb|14|2": ["cav", "cav,inf"], "7-uzb|16|2": ["ele,ele,inf", "harch,cav"],
    "7-uzb|18|1": ["harch,cav", "inf,ele,cav"], "6-qad|31|3": ["harch,cav", "inf,cav"], "8-uzb|4|2": ["cav", "harch"],
    "8-uzb|13|1": ["ele,cav,harch", "inf,cav"], "9-uzb|1|4": ["cannon,cav,musk", "ele,inf,ele"], "7-jahon|2|1": ["inf", "cav,harch"],
    "7-jahon|3|3": ["knight,arch,cav", "inf"], "7-jahon|4|1": ["knight", "harch"], "7-jahon|9|1": ["harch", "inf,cav"],
    "7-jahon|10|2": ["harch", "inf"], "7-jahon|17|2": ["inf,knight,arch", "arch,inf"], "8-jahon|2|1": ["arch", "knight"],
    "8-jahon|9|1": ["inf,cav", "harch,cav"], "8-jahon|10|1": ["knight,cav", "knight"], "8-jahon|11|1": ["cannon,inf,inf", "arch,inf", "city"],
    "9-jahon|5|1": ["ship", "ship", "sea"], "9-jahon|10|1": ["musk,cannon,musk", "musk"], "9-jahon|22|1": ["musk,cannon", "cav,musk"],
    "10-jahon|8|1": ["inf,cav,musk", "rifle,cannon"], "10-jahon|9|2": ["rifle,cannon", "rifle"], "10-jahon|14|1": ["rifle,tank", "tank,rifle"],
    "5-hik|13|0": ["harch,cav", "inf,camel"]
  };
  let done = false;
  function attach() {
    if (done || !window.COURSES) return; done = true;
    for (const id in KIND) { const [c, t, i] = id.split("|"), T = COURSES[c] && COURSES[c].topics.find(x => String(x.id) === t); if (T && T.slides[i] && T.slides[i].type === "battle") T.slides[i].kinds = KIND[id]; }
  }

  /* ---------- figuralar (o'ngga qarab, oyoq y=0 da) ---------- */
  const shade = (c, f) => "#" + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(c.substr(i, 2), 16) * f))).toString(16).padStart(2, "0")).join("");
  const leg = (x, y, n, col, w, bend = 0) => `<g class="lg l${n}" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y} L${x + bend} ${y / 2} L${x} -.3" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const head = (x, y, hat, c) => {
    const h = {
      helm: `<path d="M${x - 1.8} ${y - .1} A1.8 2 0 0 1 ${x + 1.8} ${y - .1}Z" fill="#b9c4d2" stroke="${K}" stroke-width=".3"/><path d="M${x} ${y - 2} l0 -1.6" stroke="${c}" stroke-width=".8"/>`,
      turk: `<path d="M${x - 1.8} ${y - .3} L${x} ${y - 3.6} L${x + 1.8} ${y - .3}Z" fill="${shade(c, .8)}" stroke="${K}" stroke-width=".3"/><rect x="${x - 2}" y="${y - .9}" width="4" height="1" rx=".5" fill="#7a5230"/>`,
      great: `<rect x="${x - 1.8}" y="${y - 2}" width="3.6" height="3.8" rx=".8" fill="#c9d2de" stroke="${K}" stroke-width=".3"/><path d="M${x - .2} ${y - .4} h2" stroke="${K}" stroke-width=".6"/>`,
      shako: `<rect x="${x - 1.5}" y="${y - 3.8}" width="3" height="3.4" fill="${K}"/><path d="M${x - 1.5} ${y - .5} h3.8" stroke="${K}" stroke-width=".7"/><circle cx="${x + .6}" cy="${y - 2.2}" r=".6" fill="#ffd84d"/>`,
      steel: `<path d="M${x - 2.2} ${y - .2} A2.1 2.2 0 0 1 ${x + 2.2} ${y - .2}Z" fill="${shade(c, .62)}" stroke="${K}" stroke-width=".3"/>`,
      turban: `<ellipse cx="${x}" cy="${y - 1.2}" rx="2" ry="1.3" fill="#fff" stroke="${K}" stroke-width=".3"/>`
    }[hat] || "";
    return `<circle cx="${x}" cy="${y}" r="1.55" fill="${SKIN}" stroke="${K}" stroke-width=".3"/>${h}`;
  };
  const torso = (x, y, c) => `<path d="M${x - 1.7} ${y - 4.6} Q${x} ${y - 5.4} ${x + 1.7} ${y - 4.6} L${x + 2.1} ${y} L${x - 2.1} ${y}Z" fill="${c}" stroke="${K}" stroke-width=".35"/>`;
  function man(c, t) {
    const l = leg(-.7, -4, 1, "#5b3a21", 1.4) + leg(.7, -4, 2, "#6f4a2c", 1.4), b = torso(0, -3.6, c);
    if (t === "arch") return `${l}${b}${head(0, -10, "turk", c)}<path d="M2.6 -11.4 Q6 -7.4 2.6 -3.4" fill="none" stroke="#7a4a1e" stroke-width=".7"/><path d="M2.6 -11.4 L1.2 -7.4 L2.6 -3.4" fill="none" stroke="#fff" stroke-width=".25"/><path d="M.2 -7.4 H6" stroke="${K}" stroke-width=".4"/><path d="M0 -7.4 H3.6" stroke="${SKIN}" stroke-width="1" stroke-linecap="round"/><path d="M-2.6 -8.6 l-1 4" stroke="#7a4a1e" stroke-width="1.3"/>`;
    if (t === "musk") return `${l}${b}<path d="M-1.6 -8 L1.8 -3.8 M1.6 -8 L-1.8 -3.8" stroke="#fff" stroke-width=".5"/>${head(0, -10, "shako", c)}<path d="M-1 -6.6 L7.4 -8.4" stroke="#6b4423" stroke-width=".9"/><path d="M4 -7.7 L8.8 -8.7" stroke="#8a97a8" stroke-width=".5"/>`;
    if (t === "rifle") return `${l}${b}<rect x="-3.1" y="-8" width="1.6" height="3.2" rx=".5" fill="${shade(c, .6)}"/>${head(0, -10, "steel", c)}<path d="M-1.4 -6.4 L7.6 -7.6" stroke="${K}" stroke-width=".95"/><path d="M0 -6.8 L3.4 -6.9" stroke="${SKIN}" stroke-width="1" stroke-linecap="round"/>`;
    return `${l}${b}${head(0, -10, "helm", c)}<g class="spear"><path d="M3 -.6 L3 -14" stroke="#7a4a1e" stroke-width=".55"/><path d="M2.4 -13.6 L3 -16 L3.6 -13.6Z" fill="#dfe6ee" stroke="${K}" stroke-width=".2"/></g><ellipse cx="1.7" cy="-6" rx="1.7" ry="2.4" fill="${shade(c, .72)}" stroke="#ffd84d" stroke-width=".5"/><circle cx="1.7" cy="-6" r=".55" fill="#ffd84d"/>`;
  }
  function horse(col, cap) {
    const d = shade(col, .72);
    return `<path class="tail" style="transform-origin:-6px -9.6px" d="M-6 -9.6 Q-9.4 -9 -8.8 -4.4" fill="none" stroke="${d}" stroke-width="1.5" stroke-linecap="round"/>
      ${leg(-4.8, -7, 2, d, 1.35, -.9)}${leg(4.4, -7.4, 1, d, 1.35, .8)}${leg(-3.6, -7, 1, col, 1.4, -.9)}${leg(5.2, -7.6, 2, col, 1.4, .9)}
      <path d="M-6 -7.6 Q-7 -10.8 -4 -10.9 L2.4 -10.7 Q4.8 -11.2 6 -14.2 L6.8 -16.6 L7.5 -15.4 L10.6 -12.7 L10 -11.4 L7.9 -11.9 Q7.2 -8.8 5.2 -7 Q0 -5.7 -5 -6.4Z" fill="${col}" stroke="${K}" stroke-width=".35"/>
      <path d="M6 -16 Q3.6 -14.6 3 -11" fill="none" stroke="${d}" stroke-width="1.2" stroke-linecap="round"/><circle cx="7.9" cy="-13.8" r=".35" fill="${K}"/>${cap || ""}`;
  }
  function rider(c, x, y, hat, w) {
    const arm = {
      lance: `<path d="M${x - 2} ${y - 1.6} L${x + 14} ${y - 4}" stroke="#7a4a1e" stroke-width=".7"/><path d="M${x + 13.6} ${y - 4.7} L${x + 16} ${y - 4.3} L${x + 13.7} ${y - 3.3}Z" fill="#dfe6ee"/>`,
      bow: `<path d="M${x + 3} ${y - 6.6} Q${x + 6.4} ${y - 3} ${x + 3} ${y + .6}" fill="none" stroke="#7a4a1e" stroke-width=".7"/><path d="M${x + 3} ${y - 6.6} L${x + 1.4} ${y - 3} L${x + 3} ${y + .6}" fill="none" stroke="#fff" stroke-width=".25"/><path d="M${x + .4} ${y - 3} H${x + 6.6}" stroke="${K}" stroke-width=".4"/>`,
      sword: `<g class="sabre" style="transform-origin:${x + 1.6}px ${y - 3.6}px"><path d="M${x + 1.6} ${y - 3.6} Q${x + 5.6} ${y - 5.6} ${x + 6} ${y - 10}" fill="none" stroke="#e8eef5" stroke-width=".8" stroke-linecap="round"/></g>`
    }[w] || "";
    return `${torso(x, y, c)}<path d="M${x} ${y - .4} L${x + 1.6} ${y + 3.6}" stroke="${shade(c, .6)}" stroke-width="1.5" stroke-linecap="round"/>${head(x, y - 6.4, hat, c)}${arm}`;
  }
  const HC = ["#8a5a34", "#5d3b22", "#c9a173", "#e9e4da"];
  const FIG = {
    inf: (c) => man(c), arch: c => man(c, "arch"), musk: c => man(c, "musk"), rifle: c => man(c, "rifle"),
    cav: (c, i) => horse(HC[i % 4]) + rider(c, -.6, -10.4, "helm", "sword"),
    harch: (c, i) => horse(HC[(i + 1) % 4]) + rider(c, -.6, -10.4, "turk", "bow"),
    knight: (c, i) => horse(HC[(i + 2) % 4], `<path d="M-6.8 -10.6 L3.6 -10.8 L5.4 -10.4 L6 -3 L3.4 -4.4 L.6 -3 L-2.4 -4.4 L-4.8 -3 L-7.4 -4Z" fill="${c}" stroke="${K}" stroke-width=".35"/><path d="M-7 -5.6 L5.8 -5" stroke="#ffd84d" stroke-width=".6"/>`) + rider(shade(c, .85), -.6, -10.4, "great", "lance"),
    camel: (c) => { const o = "#d2a566", d = "#a87f45"; return `${leg(-4.6, -8, 2, d, 1.3)}${leg(4, -8, 1, d, 1.3)}${leg(-3.4, -8, 1, o, 1.35)}${leg(5, -8, 2, o, 1.35)}<path d="M-6.4 -8 Q-7 -12 -3.6 -12.4 Q-1 -17 1.6 -12.4 L4 -12.2 Q7 -10.8 8 -14.6 Q8.4 -17.4 9.6 -18 L12.8 -17.4 L12.4 -16 L10.4 -15.8 Q10.2 -8.6 5.2 -7.6 Q0 -6.6 -5.4 -7Z" fill="${o}" stroke="${K}" stroke-width=".35"/><circle cx="10.4" cy="-17" r=".35" fill="${K}"/><path d="M-4 -12.2 L3 -12.2 L3.4 -9 L-4.4 -9Z" fill="${shade(c, .8)}"/>${rider(c, -.4, -14, "turban", "lance")}`; },
    ele: (c) => { const g = "#98a2b3", d = "#7c8799"; const L = (x, n, q) => `<g class="lg s l${n}" style="transform-origin:${x}px -8px"><path d="M${x - 1.8} -9 L${x + 1.8} -9 L${x + 1.6} 0 L${x - 1.7} 0Z" fill="${q}" stroke="${K}" stroke-width=".35"/><path d="M${x - 1.5} -.5 h3" stroke="#e9edf3" stroke-width=".6"/></g>`;
      return `${L(-6.2, 2, d)}${L(5, 1, d)}<path class="tail" style="transform-origin:-10.6px -13px" d="M-10.6 -13 Q-12.6 -10 -12 -7" fill="none" stroke="${d}" stroke-width=".8"/>
      <path d="M-10.8 -9.6 Q-12 -19 -2.6 -19.4 Q5.4 -19.8 8 -15.6 L7.6 -8.4 Q0 -5.6 -9.6 -7.4Z" fill="${g}" stroke="${K}" stroke-width=".4"/>${L(-7.8, 1, g)}${L(3.2, 2, g)}
      <g class="trunk" style="transform-origin:12px -14px"><path d="M12.4 -14.4 Q17 -11.6 15.4 -6.4 Q15 -4 17 -3.8" fill="none" stroke="${K}" stroke-width="3.1" stroke-linecap="round"/><path d="M12.4 -14.4 Q17 -11.6 15.4 -6.4 Q15 -4 17 -3.8" fill="none" stroke="${g}" stroke-width="2.4" stroke-linecap="round"/></g>
      <circle cx="10.2" cy="-15.6" r="4.6" fill="${g}" stroke="${K}" stroke-width=".4"/><path d="M11.4 -12.2 Q15.6 -10.4 18.2 -13.6 Q15.4 -11.8 12.4 -13.8Z" fill="#fffdf2" stroke="${K}" stroke-width=".3"/>
      <g class="ear" style="transform-origin:8.6px -17px"><path d="M8.8 -18.6 Q3.6 -20 3.8 -14.6 Q4.4 -10.4 7.6 -11.2 Q9.6 -13 8.8 -18.6Z" fill="${d}" stroke="${K}" stroke-width=".35"/></g><circle cx="11.8" cy="-16.8" r=".5" fill="${K}"/><path d="M10 -20 Q12.6 -20.4 14 -17.4" fill="none" stroke="${c}" stroke-width="1.2"/>
      <path d="M-8 -19 Q-2 -20.6 4 -19 L4.6 -11.4 L-8.6 -11.4Z" fill="${c}" stroke="${K}" stroke-width=".35"/><path d="M-8.4 -13 H4.4" stroke="#ffd84d" stroke-width=".8" stroke-dasharray="1.2 .7"/>
      <g transform="translate(-4.2,-20.4)">${torso(0, 0, shade(c, .85))}${head(0, -6.4, "helm", c)}<path d="M2 -8 Q5 -4.6 2 -1.2" fill="none" stroke="#7a4a1e" stroke-width=".6"/></g><g transform="translate(.8,-20.4)">${torso(0, 0, c)}${head(0, -6.4, "turk", c)}<path d="M2.2 1 L4.4 -12" stroke="#7a4a1e" stroke-width=".5"/></g>
      <path d="M-7.6 -24 H4 V-19.4 H-7.6Z" fill="#a8713a" stroke="${K}" stroke-width=".35"/><path d="M-7.6 -21.8 H4 M-4 -24 V-19.4 M.2 -24 V-19.4" stroke="#6f4620" stroke-width=".4"/>`; },
    cannon: (c) => `<path d="M-6 -1 L2 -4.6" stroke="#7a4a1e" stroke-width="1.8" stroke-linecap="round"/><g class="recoil"><path d="M-3.4 -5.6 L9.4 -8.4 L9.8 -5.8 L-2.6 -3Z" fill="#4a5466" stroke="${K}" stroke-width=".4"/><circle cx="-3.4" cy="-4.2" r="1.2" fill="#4a5466"/><path d="M9.2 -8.7 L9.9 -5.5" stroke="#2c3444" stroke-width="1"/></g><g class="wheel" style="transform-origin:1px -3.4px"><circle cx="1" cy="-3.4" r="3.4" fill="none" stroke="#7a4a1e" stroke-width="1.1"/><path d="M1 -6.8 V0 M-2.4 -3.4 H4.4 M-1.4 -5.8 L3.4 -1 M3.4 -5.8 L-1.4 -1" stroke="#7a4a1e" stroke-width=".5"/></g><g transform="translate(-8,0)">${man(c, "musk")}</g>`,
    ship: (c) => `<g class="bob"><path d="M-13 -5 L14 -5 Q12.4 0 8.4 1.6 L-9 1.6 Q-12.4 -1 -13 -5Z" fill="#8a5a34" stroke="${K}" stroke-width=".45"/><path d="M-13 -5 L-14 -8.6 L-8 -8.2 L-7.6 -5Z" fill="#74481f" stroke="${K}" stroke-width=".35"/><path d="M-12 -2.8 H13" stroke="#ffd84d" stroke-width=".6"/>${[-7, -3, 1, 5, 9].map(x => `<rect x="${x}" y="-2" width="1.5" height="1.3" fill="${K}"/>`).join("")}<path d="M-6 -5 V-23 M4 -5 V-26 M14 -5 L19 -8" stroke="#5b3a21" stroke-width=".8"/><path d="M-10.4 -20.6 H-1.6 Q.6 -14.6 -1.6 -9 H-10.4 Q-8.4 -14.6 -10.4 -20.6Z" fill="#fffdf2" stroke="${K}" stroke-width=".35"/><path d="M-.8 -23.4 H9 Q11.6 -16 9 -8.6 H-.8 Q1.6 -16 -.8 -23.4Z" fill="#fffdf2" stroke="${K}" stroke-width=".35"/><path d="M.4 -17.4 H10.2 V-14.4 H.8Z" fill="${c}"/><path d="M-9.4 -16 H-.6 V-13.6 H-9.2Z" fill="${c}"/><path class="flagw" d="M4 -26 L10 -24.6 L4 -23Z" fill="${c}"/><path d="M-15 2 Q-10 -.2 -5 2 T5 2 T15 2 L15 3.6 L-15 3.6Z" fill="#dff3ff" opacity=".85"/></g>`,
    tank: (c) => `<rect x="-11" y="-5" width="22" height="5" rx="2.5" fill="#39424f" stroke="${K}" stroke-width=".4"/>${[-8, -4, 0, 4, 8].map(x => `<circle class="wheel" style="transform-origin:${x}px -2.5px" cx="${x}" cy="-2.5" r="1.8" fill="#76808f" stroke="${K}" stroke-width=".3"/>`).join("")}<path d="M-10.6 -5 L-9 -8.6 L8 -8.6 L11.4 -5Z" fill="${c}" stroke="${K}" stroke-width=".4"/><path d="M-5 -8.6 L-4 -12.4 L4 -12.4 L6 -8.6Z" fill="${shade(c, .85)}" stroke="${K}" stroke-width=".4"/><g class="recoil"><path d="M5 -10.8 L16.6 -11.4" stroke="${shade(c, .6)}" stroke-width="1.4" stroke-linecap="round"/></g><circle cx="-1" cy="-10.4" r="1" fill="#fff"/>`
  };
  const SQ = {
    inf: [[-5, -3.6], [0, -4], [5, -3.6], [-6, .6], [-1, 0], [4, .8]], arch: [[-5, -3.6], [1, -4], [-3, .4], [4, .8]], musk: [[-6, -3.4], [0, -3.6], [-4, .5], [3, .6]], rifle: [[-7, -3.4], [0, -3.6], [-5, .7], [3, .8]],
    cav: [[-2, -5], [-8, 0], [6, .8]], harch: [[-2, -5], [-8, 0], [6, .8]], knight: [[-2, -5], [-8, 0], [6, .8]], camel: [[-4, -4], [4, .8]], ele: [[0, 0]], cannon: [[0, 0]], ship: [[0, 0]], tank: [[0, 0]]
  };
  const BIG = { ele: .92, ship: 1.15, tank: 1.05, cannon: 1.15, cav: .82, harch: .82, knight: .85, camel: .82 };
  const squad = (c, k, u) => (SQ[k] || SQ.inf).map(([x, y], i) => `<g transform="translate(${x},${y}) scale(${BIG[k] || .84})"><g class="fig" style="animation-delay:-${((i * 37 + u * 53) % 90) / 100}s">${(FIG[k] || FIG.inf)(c, i + u)}</g></g>`).join("") +
    (k === "ship" ? "" : `<g transform="translate(-9,-3)"><path d="M0 0 V-19" stroke="#5b3a21" stroke-width=".7"/><path class="flagw" d="M0 -19 Q3 -20.4 5 -19 T9 -19 V-14 Q7 -12.8 5 -14 T0 -14Z" fill="${c}" stroke="#fff" stroke-width=".4"/></g>`);

  /* ---------- joy ko'rinishi: osmon, tog'lar, maydon ---------- */
  const HZ = 25;
  const gy = y => HZ + 7 + y / 90 * 57;
  const gs = y => .78 + y / 90 * .42;
  function terrain(kind) {
    seed = 7; const g = [];
    const T = { steppe: ["#8fd0ff", "#dff3ff", "#a8d86a", "#7dbb48", "#8cc7a0"], desert: ["#7cc8f5", "#fff0cf", "#f3d088", "#e2b25f", "#d9a45c"], mountain: ["#86caf7", "#e6f5ff", "#a5cf72", "#77ad4b", "#8a9bb8"], snow: ["#a9c6de", "#eef5fb", "#f4f8fc", "#d9e5f0", "#b7c7d8"], sea: ["#7cc8f5", "#e2f5ff", "#4aa8dc", "#1f7fb8", "#8cc7a0"], city: ["#8fd0ff", "#fdf1d6", "#cfd98a", "#a9bb5a", "#c9b48a"] };
    const t = T[kind] || T.steppe;
    g.push(`<defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t[0]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient><linearGradient id="bgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t[2]}"/><stop offset="1" stop-color="${t[3]}"/></linearGradient></defs>
      <rect x="-80" y="-20" width="320" height="${HZ + 21}" fill="url(#bsky)"/><circle cx="128" cy="9" r="5" fill="#ffe066"/><circle cx="128" cy="9" r="8" fill="#ffe066" opacity=".3"/>
      <g class="cloud" fill="#fff" opacity=".9"><ellipse cx="30" cy="9" rx="9" ry="2.6"/><ellipse cx="35" cy="7" rx="5" ry="2.6"/></g><g class="cloud c2" fill="#fff" opacity=".8"><ellipse cx="88" cy="13" rx="8" ry="2"/><ellipse cx="84" cy="11.6" rx="4" ry="2"/></g>`);
    if (kind !== "sea") for (let i = -4; i < 14; i++) { const x = i * 18 + rnd() * 6, h = (kind === "mountain" ? 13 : 5) + rnd() * 5; g.push(kind === "mountain" ? `<path d="M${x - 16} ${HZ + 1} L${x} ${HZ - h} L${x + 16} ${HZ + 1}Z" fill="${t[4]}"/><path d="M${x - 4} ${HZ - h * .74} L${x} ${HZ - h} L${x + 4} ${HZ - h * .74} L${x + 1} ${HZ - h * .8}Z" fill="#fff"/>` : `<path d="M${x - 18} ${HZ + 1} Q${x} ${HZ - h} ${x + 18} ${HZ + 1}Z" fill="${t[4]}"/>`); }
    g.push(`<rect x="-80" y="${HZ}" width="320" height="90" fill="url(#bgr)"/>`);
    if (kind === "sea") for (let i = 0; i < 26; i++) { const x = rnd() * 200 - 20, y = HZ + 3 + rnd() * 60, s = gs(y); g.push(`<path class="wave" style="animation-delay:-${rnd() * 3}s" d="M${x} ${y} q${3 * s} ${-2 * s} ${6 * s} 0 t${6 * s} 0" stroke="#dff3ff" stroke-width="${.6 * s}" fill="none" opacity=".7"/>`); }
    else for (let i = 0; i < 60; i++) { const x = rnd() * 240 - 40, y = HZ + 2 + rnd() * 62, s = (y - HZ) / 60 + .4; g.push(kind === "desert" ? `<path d="M${x} ${y} q${6 * s} ${-2.4 * s} ${12 * s} 0" stroke="#cf9d4c" stroke-width="${.5 * s}" fill="none"/>` : kind === "snow" ? `<ellipse cx="${x}" cy="${y}" rx="${4 * s}" ry="${.8 * s}" fill="#fff"/>` : `<path d="M${x} ${y} l${.7 * s} ${-2.2 * s} l${.6 * s} ${2.2 * s} l${.8 * s} ${-1.6 * s}" stroke="#5f9a36" stroke-width="${.45 * s}" fill="none"/>`); }
    if (kind === "river") g.push(`<path d="M82 ${HZ} C76 34 92 44 80 58 S70 80 60 96 L98 96 C100 78 102 62 96 50 S88 34 86 ${HZ}Z" fill="#4fb0e6"/><path d="M84 28 C80 38 94 46 88 60 S84 80 80 94" stroke="#dff3ff" stroke-width="1" fill="none" stroke-dasharray="5 4" class="flow"/>`);
    if (kind === "city") {
      const w = "#e0bd85", d = "#b98f55";
      g.push(`<g transform="translate(0,2)"><path d="M118 20 H176 V60 H118Z" fill="${w}" stroke="${d}" stroke-width=".8"/>`);
      for (let x = 118; x < 176; x += 4) g.push(`<rect x="${x}" y="17.6" width="2.4" height="3" fill="${w}" stroke="${d}" stroke-width=".4"/>`);
      g.push(`<path d="M126 20 Q131 9 136 20Z" fill="#2bb3c4" stroke="${d}" stroke-width=".5"/><path d="M131 14 V9" stroke="${d}" stroke-width=".7"/><rect x="142" y="6" width="4" height="14" fill="${w}" stroke="${d}" stroke-width=".5"/><path d="M141.4 6 L144 2.4 L146.6 6Z" fill="#2bb3c4"/>`);
      for (const x of [118, 152]) g.push(`<rect x="${x - 5}" y="14" width="10" height="48" fill="#ecca95" stroke="${d}" stroke-width=".8"/><path d="M${x - 5} 14 v-2.6 h2.4 v2.6 h1.4 v-2.6 h2.4 v2.6 h1.4 v-2.6 h2.4 v2.6" fill="#ecca95" stroke="${d}" stroke-width=".5"/><rect x="${x - 1}" y="24" width="2" height="5" rx="1" fill="${K}"/>`);
      g.push(`<path d="M129 60 V46 Q134 39 139 46 V60Z" fill="#7a4a1e" stroke="${d}" stroke-width="1"/><path d="M134 43 V60 M129 52 H139" stroke="#4d2c0f" stroke-width=".6"/>`);
      for (let y = 26; y < 58; y += 6) g.push(`<path d="M124 ${y} H146 M${126 + y % 4} ${y} v3" stroke="${d}" stroke-width=".3" opacity=".6"/>`);
      g.push("</g>");
    }
    if (kind === "steppe" || kind === "river" || kind === "mountain") for (const [x, y] of [[6, 30], [152, 29], [22, 28.6], [140, 31]]) g.push(`<path d="M${x} ${y} v-3" stroke="#6b4423" stroke-width=".8"/><circle cx="${x}" cy="${y - 4.6}" r="2.6" fill="#4d9a3d"/>`);
    return g.join("");
  }

  function create(host, slide, tr) {
    attach();
    const A = slide.a, B = slide.b, ph = slide.phases, kd = slide.kinds || [];
    const ca = COL[A.c || "gold"], cb = COL[B.c || "red"] === ca ? COL.turq : COL[B.c || "red"];
    const ka = (kd[0] || A.k || "cav").split(","), kb = (kd[1] || B.k || "cav").split(",");
    const terr = kd[2] || slide.terrain, na = Math.max(...ph.map(p => p.a.length)), nb = Math.max(...ph.map(p => p.b.length));
    const kindOf = (s, i) => s === "a" ? ka[i % ka.length] : kb[i % kb.length];
    const list = [];
    for (let i = 0; i < na; i++) list.push(["a", i, ((ph.find(p => p.a[i]) || ph[0]).a[i] || [0, 0])[1]]);
    for (let i = 0; i < nb; i++) list.push(["b", i, ((ph.find(p => p.b[i]) || ph[0]).b[i] || [0, 0])[1]]);
    list.sort((p, q) => p[2] - q[2]);
    host.innerHTML = `<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(tr(slide.title))}">
      ${terrain(terr)}<g class="b-trail"></g>
      <g class="b-units">${list.map(([s, i]) => `<g class="unit" data-s="${s}" data-i="${i}"><ellipse cx="0" cy=".6" rx="12" ry="2.6" fill="#13203a" opacity=".16"/><g class="face">${squad(s === "a" ? ca : cb, kindOf(s, i), i)}</g></g>`).join("")}</g>
      <g class="b-fx"></g></svg>
      <div class="b-leg"><span style="background:${ca}">${esc(tr(A.n))}</span><i>⚔</i><span style="background:${cb}">${esc(tr(B.n))}</span></div>`;
    const svg = host.querySelector("svg"), trail = svg.querySelector(".b-trail"), fx = svg.querySelector(".b-fx");
    const units = { a: [], b: [] };
    svg.querySelectorAll(".unit").forEach(u => units[u.dataset.s][+u.dataset.i] = u);
    const posOf = (side, i, k) => { for (let j = k; j >= 0; j--) { const p = ph[j][side][i]; if (p !== undefined) return p; } return null; };
    const G = p => p && [p[0], gy(p[1])];
    let timers = [];
    function setUnits(k, instant) {
      timers.forEach(clearTimeout); timers = [];
      ["a", "b"].forEach(side => units[side].forEach((u, i) => {
        const p = posOf(side, i, k), q = k > 0 ? posOf(side, i, k - 1) : p, flee = ph[k].fx === "flee" + side.toUpperCase();
        u.style.transition = instant ? "none" : "";
        if (!p) { u.style.opacity = 0; return; }
        u.style.opacity = flee ? .6 : 1;
        u.style.transform = `translate(${p[0]}px,${gy(p[1])}px) scale(${gs(p[1]).toFixed(3)})`;
        const dx = q ? p[0] - q[0] : 0, dir = Math.abs(dx) > 3 ? Math.sign(dx) : (side === "a" ? 1 : -1);
        u.querySelector(".face").setAttribute("transform", `scale(${dir},1)`);
        const moving = !instant && q && Math.hypot(p[0] - q[0], p[1] - q[1]) > 2;
        u.classList.toggle("go", !!moving);
        u.classList.toggle("fight", !instant && /clash|siege/.test(ph[k].fx || ""));
        if (moving) timers.push(setTimeout(() => u.classList.remove("go"), 2200));
      }));
    }
    const near = (p, L) => { let best = null, bd = 1e9; L.forEach(q => { if (!q) return; const d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d < bd) { bd = d; best = q; } }); return best; };
    const add = (el, h) => el.insertAdjacentHTML("beforeend", h);
    const GUN = /cannon|ship|tank|musk|rifle/;
    const puff = (x, y, d, r = 3) => add(fx, `<g style="transform:translate(${x}px,${y}px)"><g class="puff" style="animation-delay:${d}s"><circle r="${r}" fill="#fff"/><circle cx="${r}" cy="${-r * .5}" r="${r * .7}" fill="#eef1f5"/><circle cx="${-r * .8}" cy="${-r * .4}" r="${r * .6}" fill="#e3e8ee"/></g></g>`);
    function effects(k) {
      trail.innerHTML = ""; fx.innerHTML = "";
      const f = ph[k].fx || "";
      if (k > 0) ["a", "b"].forEach(side => units[side].forEach((u, i) => {
        const p0 = G(posOf(side, i, k - 1)), p1 = G(posOf(side, i, k)); if (!p0 || !p1) return;
        if (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) < 4) return;
        add(trail, `<path class="mv" d="M${p0[0]} ${p0[1]} L${p1[0]} ${p1[1]}" stroke="${side === "a" ? ca : cb}"/>`);
        if (terr !== "sea") for (let j = 0; j < 3; j++) add(trail, `<g style="transform:translate(${p0[0] + (p1[0] - p0[0]) * j / 3}px,${p0[1] + (p1[1] - p0[1]) * j / 3}px)"><ellipse class="dust" style="animation-delay:${.3 + j * .4}s" rx="6" ry="2.4" fill="#fff6e0"/></g>`);
      }));
      const pa = units.a.map((u, i) => G(posOf("a", i, k))), pb = units.b.map((u, i) => G(posOf("b", i, k)));
      if (f === "arrowsA" || f === "arrowsB") {
        const s = f === "arrowsA" ? "a" : "b", from = s === "a" ? pa : pb, to = s === "a" ? pb : pa;
        from.forEach((p, i) => {
          if (!p) return; const q = near(p, to); if (!q) return; const gun = GUN.test(kindOf(s, i)), dir = Math.sign(q[0] - p[0]) || 1;
          for (let j = 0; j < (gun ? 2 : 6); j++) {
            const t = .7 + j * (gun ? .7 : .16) + i * .12, ox = (j % 3 - 1) * 3, oy = -5 - (j % 2) * 3;
            const x0 = p[0] + ox + dir * 6, y0 = p[1] + oy, x1 = q[0] + ox, y1 = q[1] + oy + 2, d = `M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.min(y0, y1) - (gun ? 5 : 20)} ${x1} ${y1}`;
            if (gun) { puff(x0 + dir * 5, y0, t, 2.6); add(fx, `<circle r="1" fill="${K}" opacity="0"><animateMotion path="${d}" begin="indefinite" dur=".7s" fill="freeze"/><set attributeName="opacity" to="1" begin="indefinite" dur=".7s"/></circle>`); }
            else add(fx, `<g opacity="0"><path d="M-3 0 H2.4" stroke="#7a4a1e" stroke-width=".5"/><path d="M2 -.8 L4 0 L2 .8Z" fill="${K}"/><path d="M-3 0 l-1 -.8 M-3 0 l-1 .8" stroke="${s === "a" ? ca : cb}" stroke-width=".4"/><animateMotion path="${d}" rotate="auto" begin="indefinite" dur="1s" fill="freeze"/><set attributeName="opacity" to="1" begin="indefinite" fill="freeze"/></g>`);
            const last = fx.lastElementChild; timers.push(setTimeout(() => last.isConnected && last.querySelectorAll("animateMotion,set").forEach(a => a.beginElement()), t * 1000));
          }
        });
      }
      if (f === "clash" || f === "siege") pa.forEach((p, i) => {
        if (!p) return; const q = f === "siege" ? [122, 50] : near(p, pb); if (!q) return; const x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2 - 6;
        for (let j = 0; j < 3; j++) puff(x + (j - 1) * 5, y + 5, 1.5 + j * .5, 3.4);
        if (GUN.test(kindOf("a", i))) puff(p[0] + 10, p[1] - 6, 1.2, 3.4);
        add(fx, `<g style="transform:translate(${x}px,${y}px)"><g class="spark" style="animation-delay:-${i * .13}s"><path d="M0 -6 L1.5 -1.7 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.7Z" fill="#ffd84d" stroke="#ff8a1f" stroke-width=".6"/><path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="#fff" stroke-width=".9" stroke-linecap="round"/></g></g>`);
      });
      if (f === "fire") add(fx, [[122, 34], [138, 28], [148, 40], [130, 48]].map(([x, y], i) => `<g style="transform:translate(${x}px,${y}px)"><g class="flame" style="animation-delay:-${i * .2}s"><path d="M0 4 Q-6 -2 -1 -8 Q-1 -4 1 -5 Q0 -9 3 -12 Q3 -6 5 -3 Q6 2 0 4Z" fill="#ff7a1f"/><path d="M0 3.4 Q-3 0 0 -4 Q3 0 0 3.4Z" fill="#ffe066"/></g></g>`).join(""));
    }
    let cur = -1;
    function go(k) {
      const jump = Math.abs(k - cur) > 1 || cur < 0;
      if (jump) { setUnits(Math.max(0, k - 1), true); svg.getBoundingClientRect(); }
      cur = k;
      requestAnimationFrame(() => { setUnits(k, false); effects(k); });
    }
    return { go, destroy() { timers.forEach(clearTimeout); } };
  }
  attach();
  return { create, FIG, COL };
})();
