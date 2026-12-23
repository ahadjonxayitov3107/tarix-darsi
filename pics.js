/* Rasmlar, belgi (emoji), kattalashtirish, konfetti va tovush — app.js shulardan foydalanadi */
{
  const P = window.PHOTOS = window.PHOTOS || { L: {}, S: {}, A: {} };
  const M = window.MORE || {};
  const src = s => `img/w/${s}.jpg`;
  const res = a => !a ? 0 : P.L[a] ? a : P.A[a] || 0;
  // 1) rasmlarni slaydlarga ulash; 2) batafsil slaydlarni o'z o'rniga qo'shish
  for (const cid in COURSES) { const cov = new Set(); for (const t of COURSES[cid].topics) {
    t.slides.forEach((s, i) => { const r = P.S[`${cid}|${t.id}|${i}`]; if (r) { if (Array.isArray(r)) s._p = r; else if (s.type === "relic") s._r = r; else s._f = r; } });
    const add = M[`${cid}|${t.id}`];
    if (add) {
      const out = [], at = {};
      add.forEach(x => { x._p = (x.p ? [].concat(x.p) : []).map(res); (at[x.at ?? t.slides.length] = at[x.at ?? t.slides.length] || []).push(x); });
      for (let i = 0; i <= t.slides.length; i++) { (at[i] || []).forEach(x => out.push(x)); if (t.slides[i]) out.push(t.slides[i]); }
      t.slides = out;
    }
    const pool = [];
    t.slides.forEach(s => [].concat(s._f || [], s._r || [], s._p || []).forEach(x => { if (x && !pool.includes(x)) pool.push(x); }));
    // Muqova: qo'shni mavzularda takrorlanmasin, surat bo'lsa — chizmadan oldin
    pool.sort((a, b) => (cov.has(a) - cov.has(b)) || ((P.L[a][3] || 0) - (P.L[b][3] || 0)));
    if (pool[0]) cov.add(pool[0]);
    t._pics = pool;
  } }
  // Rasmi yo'q bandlar uchun jonli belgi — ruscha sarlavha/matn bo'yicha
  const EM = [
    ["султан|хан|эмир|цар|корол|император|престол|трон|правител|династ", "👑"], ["битв|бой|война|войн|сраж|разбит|разбил|меч|штурм|захват|взял|побед", "⚔️"], ["слон", "🐘"], ["кон|всадник|конниц", "🐎"], ["верблюд|караван", "🐪"],
    ["визир|диван|чиновник|хаджиб|должност|служб|двор", "🏛️"], ["налог|дань|деньг|монет|копчур|закят|казн|долг|цен|ввп", "💰"], ["торгов|рынок|базар|товар", "🛍️"], ["книг|рукопис|учён|наук|учебник|школ|медресе|студент|знани", "📚"], ["письм|язык|закон|правд|договор|указ|грамот|конституц|правил", "📜"],
    ["суд|казий|наказан|право|справедл", "⚖️"], ["земл|пшениц|урожай|поле|зерн", "🌾"], ["сад|фрукт|виноград", "🍇"], ["ремес|мастер|кузнец", "⚒️"], ["ткан|шёлк|хлоп|одежд", "🧵"], ["ислам|мечет|мазхаб|шейх|суфи|хадис|мусульм", "🕌"], ["христ|церк|папа|епископ|монах", "⛪"], ["храм|вера|религ|бог|жрец", "🪔"], ["город|столиц|дом|постро", "🏙️"], ["крепост|стен|осад|оборон|защит", "🏰"],
    ["река|вод|канал|море|озер|флот|корабл", "🌊"], ["гор", "⛰️"], ["звезд|астроном|луна", "🌟"], ["врач|медицин|болезн|чум", "🩺"], ["музык|песн|гимн", "🎵"], ["посол|посольств|мир|союз|дружб|переговор", "🤝"], ["восстан|революц|бунт|протест", "🔥"], ["смерт|умер|погиб|убит|казн", "🕯️"], ["семь|брат|мать|сын|дет|род", "👨‍👩‍👧‍👦"],
    ["европ|мир|глобал|стран|границ|област", "🌍"], ["завод|машин|промышл|фабрик", "🏭"], ["причин|почему", "🧩"], ["итог|вывод|главное|результат", "🎯"], ["время|год|век|дата", "⏳"], ["народ|люди|населен|племен|общин", "👥"], ["армия|воин|солдат|войск|тумен|сотн|десят|тысяч", "🛡️"], ["золот|богат", "💰"], ["флаг|знам", "🚩"]
  ].map(x => [new RegExp("(^|[^а-яё])(" + x[0] + ")", "i"), x[1]]);
  const FB = ["📜", "🏺", "🗝️", "🧭", "🕰️", "💡"];
  const emo = (a, b, k) => { for (const x of [a, b]) if (x) for (const [r, e] of EM) if (r.test(x)) return e; return FB[(k || 0) % FB.length]; };
  const credit = s => { const l = P.L[s]; return l ? `${l[0] ? l[0] + " · " : ""}${l[1] || ""} · Wikimedia Commons` : ""; };
  const e2 = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Tik (portret) surat keng ramkada kesilib qolmasin — to'liq ko'rsatiladi
  document.addEventListener("load", e => { const m = e.target, b = m.tagName === "IMG" && m.parentElement; if (b && b.matches(".pic,.tph") && m.naturalHeight > m.naturalWidth * 1.05 && b.clientWidth > b.clientHeight * 1.8) m.classList.add("tall"); }, true);
  const img = (s, alt) => `<img class="zoom${(P.L[s] || [])[3] ? " fit" : ""}" src="${src(s)}" data-z="${s}" alt="${e2(alt)}" title="${e2(credit(s))}">`;
  const pic = (s, it, k) => `<div class="pic">${s ? img(s, "") : `<div class="emo"><span>${emo(it[0], it[1], k)}</span></div>`}</div>`;
  addEventListener("click", e => {
    const z = e.target.closest && e.target.closest("img.zoom");
    const old = document.querySelector(".lb");
    if (old) { old.remove(); return; }
    if (!z) return;
    e.stopPropagation(); e.preventDefault();
    const d = document.createElement("div"); d.className = "lb";
    d.innerHTML = `<figure><img src="${z.src}" alt=""><figcaption>${e2(credit(z.dataset.z))}</figcaption></figure>`;
    document.body.append(d);
  }, true);
  function confetti() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const C = ["#f3722c", "#1d8bf0", "#16a36a", "#8b5cf6", "#e83f6f", "#f7b801"];
    for (let i = 0; i < 90; i++) {
      const c = document.createElement("i"); c.className = "conf";
      c.style.cssText = `left:${Math.random() * 100}vw;background:${C[i % 6]};--dx:${Math.random() * 240 - 120}px;animation-delay:${Math.random() * .7}s`;
      document.body.append(c); setTimeout(() => c.remove(), 3700);
    }
  }
  let ac;
  function beep(ok) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      (ok ? [523, 659, 784] : [220, 175]).forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .11;
        o.type = ok ? "triangle" : "sawtooth"; o.frequency.value = f;
        g.gain.setValueAtTime(ok ? .16 : .06, t); g.gain.exponentialRampToValueAtTime(.001, t + .24);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .25);
      });
    } catch (e) {}
  }
  window.PX = { src, img, pic, emo, credit, confetti, beep };
}
