/* Jang sahnasi: qo'shinlar harakati, o'qlar, to'qnashuv — bosqichma-bosqich animatsiya */
window.HBattle = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const COL = { gold: "#f2b632", red: "#e5533d", turq: "#3cc8cf", green: "#7bd36b", white: "#f1f4fa", purple: "#b28cff" };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  function terrain(kind) {
    seed = 7;
    const g = [];
    const base = { steppe: "#4a6636", desert: "#9c7a44", river: "#4a6636", mountain: "#58663f", city: "#5a6a3c", sea: "#4a6636", snow: "#c9d3dc" }[kind] || "#4a6636";
    g.push(`<rect x="-20" y="-20" width="200" height="130" fill="${base}"/>`);
    if (kind === "desert") for (let i = 0; i < 16; i++) { const x = rnd() * 160, y = rnd() * 90; g.push(`<path d="M${x} ${y} q8 -4 16 0" stroke="#b8935a" stroke-width="1.2" fill="none"/>`); }
    else if (kind === "snow") for (let i = 0; i < 30; i++) g.push(`<circle cx="${rnd() * 160}" cy="${rnd() * 90}" r=".6" fill="#fff"/>`);
    else for (let i = 0; i < 55; i++) { const x = rnd() * 160, y = rnd() * 90; g.push(`<path d="M${x} ${y} l1 -2.4 l1 2.4 l1 -1.8" stroke="#6f8f4c" stroke-width=".7" fill="none"/>`); }
    if (kind === "river") g.push(`<path d="M86 -5 C70 20 96 40 80 60 S78 85 70 95" stroke="#2f6fa8" stroke-width="7" fill="none"/><path d="M86 -5 C70 20 96 40 80 60 S78 85 70 95" stroke="#5aa0d8" stroke-width="2" fill="none" opacity=".6"/>`);
    if (kind === "sea") g.push(`<path d="M-5 70 Q40 62 80 70 T165 66 L165 95 L-5 95Z" fill="#245c8e"/>`);
    if (kind === "mountain") for (let i = 0; i < 9; i++) { const x = 6 + i * 18, y = i % 2 ? 10 : 84; g.push(`<path d="M${x - 10} ${y + 6} L${x} ${y - 8} L${x + 10} ${y + 6}Z" fill="#3d4a2c" stroke="#7d8c5c" stroke-width=".6"/>`); }
    if (kind === "city") {
      g.push(`<rect x="122" y="22" width="34" height="46" fill="#7a6a52" stroke="#3b3024" stroke-width="1.5"/>`);
      for (const [x, y] of [[122, 22], [156, 22], [122, 68], [156, 68], [122, 45]]) g.push(`<circle cx="${x}" cy="${y}" r="3.4" fill="#8f7d60" stroke="#3b3024"/>`);
      for (let i = 0; i < 6; i++) g.push(`<rect x="${128 + (i % 3) * 9}" y="${28 + Math.floor(i / 3) * 18}" width="6" height="8" fill="#9b8a6c"/>`);
      g.push(`<rect x="120" y="41" width="4" height="8" fill="#3b3024"/>`);
    }
    return g.join("");
  }
  function unitSVG(color, kind, dir) {
    const s = dir;
    if (kind === "inf") return `<g transform="scale(${s},1)"><rect x="-6" y="-4" width="12" height="8" rx="1.5" fill="${color}" stroke="#101820" stroke-width=".8"/>${[-3.5, 0, 3.5].map(x => `<line x1="${x}" y1="-6.5" x2="${x + 1}" y2="4" stroke="#101820" stroke-width=".6"/>`).join("")}<path d="M-6 -4 L-6 -12 L-1 -10 L-6 -8" fill="${color}" stroke="#101820" stroke-width=".5"/></g>`;
    return `<g transform="scale(${s},1)"><path d="M-7 -5 L5 0 L-7 5 L-4 0Z" fill="${color}" stroke="#101820" stroke-width=".8"/><circle cx="-1" cy="0" r="1.4" fill="#101820"/><path d="M-7 -5 L-7 -12 L-2 -10 L-7 -8" fill="${color}" stroke="#101820" stroke-width=".5"/></g>`;
  }

  function create(host, slide, tr) {
    const A = slide.a, B = slide.b, ph = slide.phases;
    const ca = COL[A.c || "gold"], cb = COL[B.c || "red"];
    const na = ph[0].a.length, nb = ph[0].b.length;
    host.innerHTML = `<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(tr(slide.title))}">
      ${terrain(slide.terrain)}
      <g class="b-trail"></g><g class="b-fx"></g><g class="b-units">
      ${Array.from({ length: na }, (_, i) => `<g class="unit" data-s="a" data-i="${i}">${unitSVG(ca, A.k || "cav", 1)}</g>`).join("")}
      ${Array.from({ length: nb }, (_, i) => `<g class="unit" data-s="b" data-i="${i}">${unitSVG(cb, B.k || "cav", -1)}</g>`).join("")}
      </g>
      <g class="b-leg"><rect x="3" y="3" width="4" height="4" fill="${ca}"/><text x="9" y="6.6" class="bl">${esc(tr(A.n))}</text>
      <rect x="153" y="3" width="4" height="4" fill="${cb}"/><text x="151" y="6.6" class="bl" text-anchor="end">${esc(tr(B.n))}</text></g>
    </svg>`;
    const svg = host.querySelector("svg"), trail = svg.querySelector(".b-trail"), fx = svg.querySelector(".b-fx");
    const units = { a: [...svg.querySelectorAll('.unit[data-s="a"]')], b: [...svg.querySelectorAll('.unit[data-s="b"]')] };
    const posOf = (side, i, k) => { for (let j = k; j >= 0; j--) { const p = ph[j][side][i]; if (p !== undefined) return p; } return null; };
    function setUnits(k, instant) {
      ["a", "b"].forEach(side => units[side].forEach((u, i) => {
        const p = posOf(side, i, k);
        u.style.transition = instant ? "none" : "";
        if (!p) { u.style.opacity = 0; return; }
        u.style.opacity = (ph[k].fx === "flee" + side.toUpperCase()) ? .55 : 1;
        u.style.transform = `translate(${p[0]}px,${p[1]}px)`;
      }));
    }
    const near = (p, list) => { let best = null, bd = 1e9; list.forEach(q => { if (!q) return; const d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d < bd) { bd = d; best = q; } }); return best; };
    function effects(k) {
      trail.innerHTML = ""; fx.innerHTML = "";
      const f = ph[k].fx || "";
      if (k > 0) ["a", "b"].forEach(side => units[side].forEach((u, i) => {
        const p0 = posOf(side, i, k - 1), p1 = posOf(side, i, k);
        if (!p0 || !p1) return;
        const d = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); if (d < 4) return;
        trail.insertAdjacentHTML("beforeend", `<path class="mv" d="M${p0[0]} ${p0[1]} L${p1[0]} ${p1[1]}" stroke="${side === "a" ? ca : cb}"/>`);
      }));
      const pa = units.a.map((u, i) => posOf("a", i, k)), pb = units.b.map((u, i) => posOf("b", i, k));
      if (f === "arrowsA" || f === "arrowsB") {
        const from = f === "arrowsA" ? pa : pb, to = f === "arrowsA" ? pb : pa, c = f === "arrowsA" ? ca : cb;
        from.forEach((p, i) => { if (!p) return; const q = near(p, to); if (!q) return; for (let j = 0; j < 3; j++) { const oy = (j - 1) * 3; fx.insertAdjacentHTML("beforeend", `<path class="volley" style="animation-delay:${.7 + j * .25 + i * .1}s" d="M${p[0]} ${p[1] + oy} Q${(p[0] + q[0]) / 2} ${Math.min(p[1], q[1]) - 14 + oy} ${q[0]} ${q[1] + oy}" stroke="${c}"/>`); } });
      }
      if (f === "clash" || f === "siege") {
        const src = f === "siege" ? pa : pa;
        src.forEach(p => { if (!p) return; const q = f === "siege" ? [138, 45] : near(p, pb); if (!q) return; const x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2; fx.insertAdjacentHTML("beforeend", `<g class="spark" style="transform:translate(${x}px,${y}px)"><path d="M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5Z" fill="#ffe08a"/><circle r="9" fill="none" stroke="#ffb347" stroke-width=".8"/></g>`); });
      }
      if (f === "fire") fx.insertAdjacentHTML("beforeend", [[134, 30], [146, 52], [130, 60]].map(([x, y]) => `<g class="spark" style="transform:translate(${x}px,${y}px)"><path d="M0 4 Q-5 -2 0 -10 Q5 -2 0 4Z" fill="#ff7a2e"/></g>`).join(""));
    }
    let cur = -1;
    function go(k) {
      const jump = Math.abs(k - cur) > 1 || cur < 0;
      if (jump) { setUnits(Math.max(0, k - 1), true); svg.getBoundingClientRect(); }
      cur = k;
      requestAnimationFrame(() => { setUnits(k, false); effects(k); });
    }
    return { go, destroy() {} };
  }
  return { create };
})();
