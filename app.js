{
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const app = $("#app");
  const KEY = "tarix-progress", LKEY = "tarix-lang";
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  let lang = ls.get(LKEY, "uz") === "ru" ? "ru" : "uz";
  const tr = x => Array.isArray(x) && x.length === 2 && typeof x[0] === "string" && typeof x[1] === "string" ? x[lang === "ru" ? 0 : 1] : x;
  const progress = () => { try { return JSON.parse(ls.get(KEY, "{}")) || {}; } catch (e) { return {}; } };
  const doneList = cid => progress()[cid] || [];
  const setDone = (cid, id, on) => {
    const p = progress(), s = new Set(p[cid] || []);
    on ? s.add(id) : s.delete(id);
    p[cid] = [...s]; ls.set(KEY, JSON.stringify(p));
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const U = {
    brand: ["Урок истории", "Tarix darsi"],
    heroT: ["Входите на урок без подготовки — всё уже готово", "Darsga tayyorgarliksiz kiring — hammasi tayyor"],
    heroL: ["Выберите класс и тему, затем ведите урок кнопкой «Далее»: повторение, живая карта и анимации, игры, вопросы.", "Sinf va mavzuni tanlang, so'ng darsni «Davom» tugmasi bilan olib boring: takrorlash, jonli xarita va animatsiyalar, o'yinlar, savol-javob."],
    askK: ["Вопрос классу", "Sinfga savol"],
    factK: ["Знаете ли вы?", "Bilasizmi?"],
    srcs: ["Источники изображений и карт", "Rasm va xaritalar manbalari"],
    mapSrc: ["Границы государств на картах: проект historical-basemaps (github.com/aourednik/historical-basemaps, лицензия GPL-3.0), упрощены и дополнены по учебникам. Изображения: Wikimedia Commons.", "Xaritalardagi davlat chegaralari: historical-basemaps loyihasi (github.com/aourednik/historical-basemaps, GPL-3.0 litsenziyasi), soddalashtirilgan va darsliklar bo'yicha to'ldirilgan. Rasmlar: Wikimedia Commons."],
    choose: ["Выберите класс", "Sinfni tanlang"],
    gNote: ["5–11 классы готовы полностью: 12 учебников, 342 урока. Рассказы из истории (5), История Древнего мира (6), История Узбекистана и Всемирная история (7–11).", "5–11-sinflar to'liq tayyor: 12 ta darslik, 342 ta dars. Tarixdan hikoyalar (5), Qadimgi dunyo tarixi (6), O'zbekiston tarixi va Jahon tarixi (7–11)."],
    waiting: ["Учебник ожидается", "Darslik kutilmoqda"],
    notReady: ["Уроки по этому предмету будут добавлены по учебнику.", "Bu fan bo'yicha darslar darslik asosida qo'shiladi."],
    back: ["← Классы", "← Sinflar"],
    topics: ["Темы", "Mavzular"],
    tNote: ["Пройденные темы отмечаются. На следующем уроке повторение идёт по предыдущей теме.", "O'tilgan mavzular belgilanadi. Keyingi darsda takrorlash oldingi mavzudan bo'ladi."],
    done: ["Пройдено", "O'tildi"], nextL: ["Следующий урок", "Keyingi dars"], notYet: ["Ещё не пройдено", "Hali o'tilmagan"],
    noRep: ["без повторения", "takrorlashsiz"],
    start: ["Начать урок", "Darsni boshlash"], reopen: ["Открыть снова", "Qayta ochish"], undo: ["Снять отметку", "Belgini olib tashlash"],
    twoL: ["2 урока", "2 dars"],
    stage: { rep: ["Повторение", "Takrorlash"], new: ["Новая тема", "Yangi mavzu"], game: ["Игра", "O'yin"], final: ["Вопрос-ответ", "Savol-javob"] },
    prev: ["← Назад", "← Orqaga"], next: ["Далее →", "Davom →"], finish: ["Завершить урок ✓", "Darsni yakunlash ✓"],
    exit: ["К темам", "Mavzularga"], timer: ["Время этапа — нажмите, чтобы остановить", "Bosqich vaqti — bosib to'xtating"], fs: ["Полный экран (F)", "To'liq ekran (F)"],
    repKick: ["Повторение · тема прошлого урока", "Takrorlash · o'tgan dars mavzusi"],
    hwQs: ["Вопросы по домашнему заданию", "Uyga vazifa savollari"], randQ: ["Случайный вопрос", "Tasodifiy savol"], who: ["Кто отвечает?", "Kim javob beradi?"],
    tap: ["Нажмите на вопрос — откроется ответ.", "Savolni bossangiz, javobi ochiladi."],
    gKick: ["Интерактивная игра", "Interaktiv o'yin"], gQ: ["В какую игру играем сегодня?", "Bugun qaysi o'yinni o'ynaymiz?"], gBack: ["← Игры", "← O'yinlar"],
    plus: ["+1 очко", "+1 ochko"], nextQ: ["Следующий вопрос →", "Keyingi savol →"], res: ["Итог", "Natija"], draw: ["Ничья!", "Durang!"], again: ["Сыграть ещё", "Qaytadan o'ynash"], time: ["Время!", "Vaqt!"],
    mWin: ["Молодцы! Все пары верны.", "Barakalla! Hammasi to'g'ri."], oWin: ["Молодцы! Порядок верный.", "Barakalla! Tartib to'g'ri."],
    oTitle: ["Нажимайте события по порядку", "Voqealarni sodir bo'lgan tartibda bosing"], mTitle: ["Найди пару", "Juftini top"],
    fKick: ["Закрепление · вопрос", "Mustahkamlash · savol"], showA: ["Показать ответ", "Javobni ko'rsatish"],
    endK: ["Итог урока", "Dars yakuni"], hw: ["Домашнее задание", "Uyga vazifa"],
    endN: ["Тема будет отмечена как пройденная. На следующем уроке повторение начнётся с неё.", "Mavzu «o'tildi» deb belgilanadi. Keyingi darsda takrorlash shu mavzudan boshlanadi."],
    play: ["▶ Смотреть всё", "▶ Hammasini ko'rish"], realPh: ["📷 Настоящее фото", "📷 Haqiqiy surat"], animBtn: ["▶ Анимация", "▶ Animatsiya"], anim: ["Анимированная иллюстрация", "Jonli chizma tasvir"], relicK: ["Вещественный источник", "Ashyoviy dalil"], illus: ["Иллюстрация", "Chizma tasvir"], q: ["Вопрос", "Savol"]
  };
  const t = k => tr(U[k]);
  const gradeL = g => lang === "ru" ? `${g} класс` : `${g}-sinf`;
  const topicL = n => lang === "ru" ? `Тема ${n}` : `${n}-mavzu`;
  const teamL = n => lang === "ru" ? `Команда ${n}` : `${n}-jamoa`;
  const readyL = n => lang === "ru" ? `${n} тем готово` : `${n} ta mavzu tayyor`;
  const repL = n => lang === "ru" ? `повторение: тема ${n}` : `takrorlash: ${n}-mavzu`;
  const winL = n => lang === "ru" ? `Победила команда ${n}!` : `${n}-jamoa g'olib!`;
  const GAMES = [
    { id: "cards", n: ["Карточки", "Kartochkalar"], d: ["Термин спереди — нажмите, на обороте объяснение", "Oldida atama — bossangiz, orqasida izohi"] },
    { id: "duel", n: ["Дуэль", "Duel"], d: ["Две команды, 15 секунд на вопрос, счёт очков", "Ikki jamoa, har savolga 15 soniya, ochko hisobi"] },
    { id: "match", n: ["Найди пару", "Juftini top"], d: ["Соедините подходящие пары слева и справа", "Chap va o'ngdagi mos juftlarni ulang"] },
    { id: "order", n: ["Хронология", "Xronologiya"], d: ["Нажимайте события в правильном порядке", "Voqealarni to'g'ri tartibda bosing"] }
  ];
  const STG = { rep: 10, new: 25, game: 7, final: 3 };

  function langSwitch() {
    return `<div class="lang" role="group" aria-label="Til / Язык">${["uz", "ru"].map(l => `<button data-l="${l}" class="${l === lang ? "on" : ""}">${l.toUpperCase()}</button>`).join("")}</div>`;
  }
  function bindLang(redraw) {
    $$(".lang button").forEach(b => b.onclick = () => {
      if (b.dataset.l === lang) return;
      lang = b.dataset.l; ls.set(LKEY, lang); document.documentElement.lang = lang === "ru" ? "ru" : "uz";
      redraw();
    });
  }

  let L = null, mapCtl = null, heroCtl = null, gameTimer = null, playT = null, view = { v: "home" };
  const T = { left: 0, run: false, h: null };
  function startTimer(min) {
    clearInterval(T.h); T.left = min * 60; T.run = true;
    T.h = setInterval(() => { if (T.run) { T.left--; drawTimer(); } }, 1000);
    drawTimer();
  }
  function drawTimer() {
    const el = $("#timer"); if (!el) return;
    const s = Math.abs(T.left);
    el.textContent = (T.left < 0 ? "+" : "") + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    el.classList.toggle("over", T.left < 0);
    el.classList.toggle("paused", !T.run);
  }
  function stopFx() {
    clearInterval(gameTimer); clearInterval(playT); playT = null;
    if (mapCtl) { mapCtl.destroy(); mapCtl = null; }
  }
  function cleanup() {
    clearInterval(T.h); stopFx();
    if (heroCtl) { heroCtl.destroy(); heroCtl = null; }
  }

  /* ---------- Bosh sahifa ---------- */
  function home() {
    cleanup(); L = null; view = { v: "home" };
    const flow = [U.stage.rep, U.stage.new, U.stage.game, U.stage.final].map(tr);
    app.innerHTML = `
    <header class="hero"><div class="hero-in">
      <div>
        <div class="brandrow"><p class="brand">${t("brand")}</p>${langSwitch()}</div>
        <h1>${t("heroT")}</h1>
        <p class="lead">${t("heroL")}</p>
        <div class="steps">${flow.map(x => `<span>${x}</span>`).join("<i>→</i>")}</div>
      </div>
      <div class="hero-map" id="heroMap"></div>
    </div></header>
    <main class="wrap">
      <h2 class="h2">${t("choose")}</h2>
      <p class="muted">${t("gNote")}</p>
      <div class="grades">${CATALOG.map((g, gi) => `<div class="grade k${(gi + 1) % 6}"><div class="gtop">${gradePic(g)}<div class="gnum">${g.g}<small>${lang === "ru" ? " класс" : "-sinf"}</small></div></div><div class="gsub">${g.s.map(s => {
        const c = COURSES[s.id];
        return `<button class="subj ${c ? "ready" : ""}" data-c="${s.id}"><b>${tr(s.n)}</b><span>${c ? readyL(c.topics.length) : t("waiting")}</span></button>`;
      }).join("")}</div></div>`).join("")}</div>
      <p class="note" id="note" aria-live="polite"></p>
      <div class="src" id="src"><button id="srcb">${t("srcs")}</button></div>
    </main>`;
    $("#srcb").onclick = sources;
    heroCtl = HMap.hero($("#heroMap"), lang);
    bindLang(home);
    $$(".subj").forEach(b => b.onclick = () => {
      if (COURSES[b.dataset.c]) topics(b.dataset.c);
      else $("#note").textContent = t("notReady");
    });
    scrollTo(0, 0);
  }

  const GP = { 5: "Registan", 6: "Great Pyramid of Giza", 7: "Samanid Mausoleum", 8: "Timur", 9: "Itchan Kala", 10: "Apollo 11", 11: "International Space Station" };
  function gradePic(g) {
    const p = PHOTOS.A[GP[g.g]] || (g.s.map(s => COURSES[s.id]).filter(Boolean)[0]?.topics[3]?._pics[0]);
    return p ? `<img src="${PX.src(p)}" alt="">` : "";
  }
  function sources() {
    const L = PHOTOS.L, C = window.CREDITS || {};
    $("#src").innerHTML = `<p>${t("mapSrc")}</p><ul class="srcl">${Object.keys(L).map(k => `<li><a href="${esc(L[k][2])}" target="_blank" rel="noopener">${esc(k.replace(/-[a-z0-9]+$/, "").replace(/-/g, " "))}</a> — ${esc(PX.credit(k))}</li>`).join("")}${Object.values(C).map(c => `<li>${esc(c)}</li>`).join("")}</ul>`;
  }

  /* ---------- Mavzular ---------- */
  function topics(cid, keepScroll) {
    cleanup(); L = null; view = { v: "topics", cid };
    const y = keepScroll ? scrollY : 0;
    const c = COURSES[cid], d = doneList(cid);
    const next = c.topics.findIndex(x => !d.includes(x.id));
    app.innerHTML = `
    <header class="bar"><button class="back" id="bk">${t("back")}</button><b class="bt">${gradeL(c.grade)} · ${tr(c.subject)}</b>${langSwitch()}</header>
    <main class="wrap">
      <h1 class="ttl">${t("topics")}</h1>
      <p class="muted">${t("tNote")}</p>
      <ol class="tlist">${c.topics.map((x, i) => {
        const isD = d.includes(x.id), isN = i === next;
        const st = isD ? t("done") : isN ? t("nextL") : t("notYet");
        const rep = i === 0 ? t("noRep") : repL(c.topics[i - 1].num);
        return `<li class="k${(i + 1) % 6} ${isD ? "done" : ""} ${isN ? "next" : ""}">
          <div class="tph">${x._pics[0] ? `<img loading="lazy" src="${PX.src(x._pics[0])}" alt="">` : PX.emo(x.title[0], "", i)}</div>
          <span class="tn">${isD ? "✓" : esc(x.num)}</span>
          <div class="tt"><b>${esc(tr(x.title))}</b><span>${topicL(x.num)}${/[-–]/.test(x.num) ? " · " + t("twoL") : ""} · ${st} · ${rep}</span></div>
          <div class="trow"><button class="go2" data-i="${i}">${isD ? t("reopen") : t("start")}</button>
          ${isD ? `<button class="undo" data-u="${x.id}" title="${t("undo")}" aria-label="${t("undo")}">↺</button>` : ""}</div>
        </li>`;
      }).join("")}</ol>
    </main>`;
    $("#bk").onclick = home;
    bindLang(() => topics(cid, true));
    $$(".go2").forEach(b => b.onclick = () => lesson(cid, +b.dataset.i));
    $$(".undo").forEach(b => b.onclick = () => { setDone(cid, +b.dataset.u, false); topics(cid, true); });
    scrollTo(0, y);
  }

  /* ---------- Dars ---------- */
  function lesson(cid, i) {
    cleanup();
    const c = COURSES[cid], tp = c.topics[i], prev = i > 0 ? c.topics[i - 1] : null;
    const slides = [{ type: "title" }].concat(tp.slides);
    L = { cid, c, t: tp, prev, i, slides, stages: (prev ? ["rep"] : []).concat(["new", "game", "final"]), si: 0, slide: 0, step: 0, game: null, fq: 0, fshow: false, fend: false };
    view = { v: "lesson" };
    shell();
    goStage(0);
  }
  function shell() {
    const c = L.c, tp = L.t;
    app.innerHTML = `
    <div class="lesson">
      <header class="lbar">
        <button class="lbtn" id="exit" title="${t("exit")}" aria-label="${t("exit")}">←</button>
        <div class="ltitle"><small>${gradeL(c.grade)} · ${topicL(tp.num)}</small><b>${esc(tr(tp.title))}</b></div>
        <nav class="stages" id="stages"></nav>
        ${langSwitch()}
        <button class="timer" id="timer" title="${t("timer")}">0:00</button>
        <button class="lbtn" id="fs" title="${t("fs")}" aria-label="${t("fs")}">⛶</button>
      </header>
      <section class="stage" id="stage"></section>
      <footer class="lfoot">
        <button class="nav" id="prev">${t("prev")}</button>
        <div class="prog" id="prog"></div>
        <button class="nav pri" id="next">${t("next")}</button>
      </footer>
    </div>`;
    $("#exit").onclick = () => topics(L.cid);
    $("#timer").onclick = () => { T.run = !T.run; drawTimer(); };
    $("#fs").onclick = toggleFS;
    $("#next").onclick = next;
    $("#prev").onclick = prev;
    bindLang(() => { const keep = { left: T.left, run: T.run }; stopFx(); shell(); drawStages(); drawTimer(); T.left = keep.left; T.run = keep.run; drawTimer(); renderStage(true); });
  }
  function toggleFS() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen().catch(() => {});
    } catch (e) {}
  }
  function drawStages() {
    $("#stages").innerHTML = L.stages.map((s, j) => `<button data-j="${j}" class="${j === L.si ? "on" : j < L.si ? "past" : ""}">${j + 1}<span class="sn">. ${tr(U.stage[s])}</span></button>`).join("");
    $$("#stages button").forEach(b => b.onclick = () => goStage(+b.dataset.j));
  }
  function goStage(si, fromEnd) {
    stopFx();
    L.si = si; L.game = null;
    const k = L.stages[si];
    if (k === "new") { L.slide = fromEnd ? L.slides.length - 1 : 0; L.step = fromEnd ? -1 : 0; }
    if (k === "final" && !fromEnd) { L.fq = 0; L.fshow = false; L.fend = false; }
    drawStages();
    startTimer(STG[k]);
    renderStage(false);
  }
  function renderStage(keep) {
    const k = L.stages[L.si];
    $("#stage").scrollTop = 0;
    if (k === "rep") renderRep();
    if (k === "new") { $("#stage").innerHTML = `<div class="slide" id="slide"></div>`; showSlide(keep ? "keep" : L.step === -1 ? "end" : "start"); }
    if (k === "game") { if (keep && L.game) openGame(L.game); else renderGame(); }
    if (k === "final") renderFinal();
    foot();
  }
  const finals = () => (L.t.qa || []).slice(0, 5);
  function foot() {
    const k = L.stages[L.si], p = $("#prog");
    if (k === "new") p.innerHTML = L.slides.map((s, j) => `<i class="${j === L.slide ? "on" : j < L.slide ? "pa" : ""}"></i>`).join("") + `<span>&nbsp; ${L.slide + 1} / ${L.slides.length}</span>`;
    else if (k === "final" && !L.fend) p.innerHTML = `<span>${t("q")} ${L.fq + 1} / ${finals().length}</span>`;
    else p.innerHTML = `<span>${tr(U.stage[k])}</span>`;
    $("#next").textContent = k === "final" && L.fend ? t("finish") : t("next");
  }
  function next() {
    const k = L.stages[L.si];
    if (k === "new") {
      const s = L.slides[L.slide];
      if (L.step < steps(s) - 1) { L.step++; applyStep(); return; }
      if (L.slide < L.slides.length - 1) { L.slide++; showSlide("start"); return; }
    }
    if (k === "final") {
      if (L.fend) { finish(); return; }
      if (!L.fshow) { L.fshow = true; renderFinal(); return; }
      if (L.fq < finals().length - 1) { L.fq++; L.fshow = false; renderFinal(); return; }
      L.fend = true; renderFinal(); return;
    }
    if (L.si < L.stages.length - 1) goStage(L.si + 1);
  }
  function prev() {
    const k = L.stages[L.si];
    if (k === "new") {
      if (L.step > 0) { L.step--; applyStep(); return; }
      if (L.slide > 0) { L.slide--; showSlide("end"); return; }
    }
    if (k === "game" && L.game) { renderGame(); return; }
    if (k === "final") {
      if (L.fend) { L.fend = false; renderFinal(); return; }
      if (L.fshow) { L.fshow = false; renderFinal(); return; }
      if (L.fq > 0) { L.fq--; L.fshow = true; renderFinal(); return; }
    }
    if (L.si > 0) goStage(L.si - 1, true);
  }
  function finish() { PX.confetti(); PX.beep(true); setDone(L.cid, L.t.id, true); topics(L.cid); }

  /* ---------- 1. Takrorlash ---------- */
  function renderRep() {
    const p = L.prev;
    $("#stage").innerHTML = `<div class="rep">
      <p class="kick">${t("repKick")} · ${topicL(p.num)}</p>
      <h2>${esc(tr(p.title))}</h2>
      <div class="rep-g">
        <div class="recap">${(p.recap || []).map((r, j) => `<div class="rc k${(j + 1) % 6}"><b>${esc(tr(r.h))}</b><p>${esc(tr(r.t))}</p></div>`).join("")}</div>
        <div class="qs">
          <div class="qs-top"><h3>${t("hwQs")}</h3>
            <button class="chip" id="rq">${t("randQ")}</button>
            <button class="chip" id="pick">${t("who")}</button><span class="who" id="who"></span></div>
          <ol>${(p.qa || []).map(q => `<li><button class="q"><span>${esc(tr(q.q))}</span><em>${esc(tr(q.a))}</em></button></li>`).join("")}</ol>
          <p class="hint">${t("tap")}</p>
        </div>
      </div></div>`;
    $$(".q").forEach(b => b.onclick = () => b.classList.toggle("open"));
    $("#rq").onclick = () => {
      const qs = $$(".q"), pool = qs.filter(q => !q.classList.contains("open"));
      qs.forEach(q => q.classList.remove("hot"));
      const src = pool.length ? pool : qs, q = src[Math.floor(Math.random() * src.length)];
      q.classList.add("hot"); q.scrollIntoView({ block: "nearest", behavior: "smooth" });
    };
    $("#pick").onclick = () => {
      const n = L.c.classSize || 25, el = $("#who"); let c = 0;
      const h = setInterval(() => { el.textContent = "№ " + (1 + Math.floor(Math.random() * n)); if (++c > 14) clearInterval(h); }, 70);
    };
  }

  /* ---------- 2. Yangi mavzu ---------- */
  const steps = s => s.type === "map" ? s.steps.length : s.type === "battle" ? s.phases.length : s.type === "points" || s.type === "pyramid" ? s.items.length : s.type === "timeline" ? s.events.length : s.type === "person" || s.type === "relic" ? s.facts.length : s.type === "photo" ? s.steps.length : s.type === "story" ? s.items.length : s.type === "ask" ? 2 : 1;
  const ru = x => (Array.isArray(x) ? x[0] : x) || "";
  const pk = (s, j) => (s._p && s._p[j]) || 0;
  const rich = x => esc(tr(x)).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const SL = {
    title: () => {
      const ps = L.t._pics.slice(0, 3);
      return `<div><p class="kick">${gradeL(L.c.grade)} · ${esc(tr(L.c.subject))} · ${topicL(L.t.num)}</p><h1>${esc(tr(L.t.title))}</h1>${L.t.sub ? `<p class="sub">${esc(tr(L.t.sub))}</p>` : ""}</div>
      <div class="colg">${ps.map(p => `<figure>${PX.img(p, "")}</figure>`).join("")}</div>`;
    },
    points: s => { const n = s.items.length; return `<h2>${esc(tr(s.title))}</h2><div class="pts ${n > 4 ? "many" : ""}" style="--n:${n > 4 ? 3 : n}">${s.items.map((it, j) => `<div class="pt k${(j + 1) % 6}">${PX.pic(pk(s, j), [ru(it.h), ru(it.t)], j)}<div class="ptx"><b>${esc(tr(it.h))}</b><p>${esc(tr(it.t))}</p></div></div>`).join("")}</div>`; },
    pyramid: s => `<h2>${esc(tr(s.title))}</h2><div class="pyr">${s.items.map((it, j) => `<div class="py k${(j + 1) % 6}" style="width:${Math.round(52 + j * 48 / Math.max(1, s.items.length - 1))}%">${PX.pic(pk(s, j), [ru(it.h), ru(it.t)], j)}<div><b>${esc(tr(it.h))}</b><span>${esc(tr(it.t))}</span></div></div>`).join("")}</div>`,
    story: s => `<h2>${esc(tr(s.title))}</h2><div class="par">${s.items.map((x, j) => `<p class="k${(j + 1) % 6}">${rich(x)}</p>`).join("")}</div><div class="big-p" id="bigp"></div>`,
    ask: s => `<div class="askq"><i>${s.e || "🤔"}</i><small>${t("askK")}</small><h2>${esc(tr(s.q))}</h2></div><div class="askt" id="askt"></div><div class="aska">${rich(s.a)}</div>`,
    fact: s => `<div class="fbox"><i>${s.e || "💡"}</i><small>${t("factK")}</small><p>${rich(s.t)}</p></div><div class="big-p">${pk(s, 0) ? `<div class="lay">${PX.img(pk(s, 0), "")}</div>` : `<div class="lay emo"><span>${s.e || PX.emo(ru(s.t), "", 1)}</span></div>`}</div>`,
    person: s => `<figure class="medal">${s._f ? `<div class="port">${PX.img(s._f, tr(s.name))}</div><figcaption>${esc(PX.credit(s._f))}</figcaption>` : `${HPortrait.svg(Object.assign({ label: tr(s.name) }, s.look || {}))}<figcaption>${t("illus")}</figcaption>`}</figure>
      <div><h2 class="pname">${esc(tr(s.name))}</h2><div class="pyrs">${esc(tr(s.years) || "")}</div><p class="prole">${esc(tr(s.role))}</p>
      <ul class="facts">${s.facts.map(f => `<li>${esc(tr(f))}</li>`).join("")}</ul></div>`,
    relic: s => `<figure class="medal relic"><div class="rbox" id="rbox">${HRelic.svg(s.kind)}</div><figcaption>${s.photo || s._r ? `<button class="chip" id="rphoto">${t("realPh")}</button>` : t("anim")}</figcaption></figure>
      <div><p class="kick">${t("relicK")}</p><h2 class="pname rname">${esc(tr(s.name))}</h2><p class="prole">${esc(tr(s.what))}</p>
      <ul class="facts">${s.facts.map(f => `<li>${esc(tr(f))}</li>`).join("")}</ul></div>`,
    photo: s => `<h2>${esc(tr(s.title))}</h2><div class="photobox"><div class="ph-in" id="phin"><img src="${esc(s.src)}" alt="${esc(tr(s.title))}"></div><div class="hot" id="hot"></div><div class="cap" id="cap"></div><small class="credit">${esc((window.CREDITS || {})[s.src] || s.credit || "")}</small></div>`,
    quote: s => `<blockquote${tr(s.text).length > 130 ? ' class="lq"' : ""}>${esc(tr(s.text).trim().replace(/^«([\s\S]*)»([.!]?)$/, (m, x, p) => x.includes("«") && x.indexOf("»") < x.indexOf("«") ? m : x + p))}</blockquote><p>${esc(tr(s.by || s.who || ""))}</p>`,
    timeline: s => `<h2>${esc(tr(s.title))}</h2><div class="tl" style="--n:${s.events.length}"><div class="tl-line"><div class="tl-fill" id="tlf"></div></div>${s.events.map((e, j) => {
        const pos = s.events.length > 1 ? j / (s.events.length - 1) * 100 : 50;
        return `<div class="ev k${(j + 1) % 6} ${j % 2 ? "dn" : "up"}" style="left:${pos}%"><div class="in">${PX.pic(pk(s, j), [ru(e.t), ""], j)}<b>${esc(tr(e.y))}</b><p>${esc(tr(e.t))}</p></div></div>`;
      }).join("")}</div>`,
    map: s => `<h2>${esc(tr(s.title))}</h2><div class="mapbox" id="mapbox"></div>`,
    battle: s => `<h2>${esc(tr(s.title))}${s.year ? ` <span class="byear">${esc(tr(s.year))}</span>` : ""}</h2><div class="mapbox battlebox" id="mapbox"></div>`
  };
  function showSlide(mode) {
    stopFx();
    const s = L.slides[L.slide], el = $("#slide");
    el.className = "slide s-" + s.type + (s.type === "title" && !L.t._pics.length ? " nop" : ""); delete el.dataset.rb;
    el.style.animation = "none"; el.offsetHeight; el.style.animation = "";
    el.innerHTML = SL[s.type](s);
    if (s.type === "map" || s.type === "battle") {
      const box = el.querySelector("#mapbox");
      mapCtl = s.type === "map" ? HMap.create(box, s, lang, tr) : HBattle.create(box, s, tr);
      el.insertAdjacentHTML("beforeend", `<div class="cap" id="cap"></div>`);
    }
    const n = steps(s);
    L.step = mode === "end" ? n - 1 : mode === "keep" ? Math.min(Math.max(0, L.step), n - 1) : 0;
    applyStep();
    foot();
  }
  function applyStep() {
    const s = L.slides[L.slide], el = $("#slide"), k = L.step;
    const mark = (q, see) => $$(q).forEach((p, j) => { p.classList.toggle("on", j <= k); p.classList.toggle("cur", j === k); if (see && j === k && k) setTimeout(() => p.isConnected && p.scrollIntoView({ block: "nearest", behavior: "smooth" }), 60); });
    if (s.type === "points") mark(".pt", 1);
    if (s.type === "pyramid") mark(".py", 1);
    if (s.type === "person" || s.type === "relic") mark(".facts li", 1);
    if (s.type === "story") {
      mark(".par p", 1);
      const ps = s._p || []; let j = Math.min(k, ps.length - 1); while (j > 0 && !ps[j]) j--;
      const p = ps[j] || ps.find(Boolean) || 0, key = p || "e" + k, bx = el.querySelector("#bigp");
      if (bx.dataset.k !== key) { bx.dataset.k = key; bx.innerHTML = `<div class="lay">${p ? PX.img(p, "") : `<div class="emo" style="height:100%"><span>${PX.emo(ru(s.items[k]), ru(s.title), k)}</span></div>`}</div>`; }
    }
    if (s.type === "ask") {
      el.querySelector(".aska").classList.toggle("on", k > 0);
      clearInterval(gameTimer); const at = el.querySelector("#askt");
      if (k > 0) at.textContent = ""; else { let c = s.sec || 45; at.textContent = "⏱ " + c; gameTimer = setInterval(() => { if (--c < 0 || !at.isConnected) { clearInterval(gameTimer); return; } at.textContent = "⏱ " + c; }, 1000); }
    }
    if (s.type === "relic" && (s.photo || s._r) && !el.dataset.rb) {
      el.dataset.rb = 1;
      el.querySelector("#rphoto").onclick = e => {
        const b = el.querySelector("#rbox"), on = b.dataset.ph !== "1";
        b.dataset.ph = on ? "1" : "0";
        b.innerHTML = on ? `<img src="${s.photo ? esc(s.photo) : PX.src(s._r)}" alt=""><small class="credit">${esc(s.photo ? (window.CREDITS || {})[s.photo] || "" : PX.credit(s._r))}</small>` : HRelic.svg(s.kind);
        e.currentTarget.textContent = on ? t("animBtn") : t("realPh");
      };
    }
    if (s.type === "photo") {
      const st = s.steps[k] || {}, z = st.z || 1, x = st.x ?? 50, y = st.y ?? 50;
      const inn = el.querySelector("#phin");
      inn.style.transformOrigin = `${x}% ${y}%`; inn.style.transform = `scale(${z})`;
      el.querySelector("#hot").innerHTML = st.x != null ? `<i style="left:${x}%;top:${y}%"></i>` : "";
      el.querySelector("#cap").innerHTML = `<small>${k + 1} / ${s.steps.length}</small>${st.h ? `<b>${esc(tr(st.h))}</b>` : ""}<p>${esc(tr(st.t))}</p>`;
    }
    if (s.type === "timeline") {
      mark(".ev");
      const n = s.events.length;
      $("#tlf").style.width = (n > 1 ? k / (n - 1) * 100 : 100) + "%";
    }
    if (s.type === "map" || s.type === "battle") {
      const list = s.type === "map" ? s.steps : s.phases, st = list[k], cap = el.querySelector("#cap");
      const head = s.type === "map" ? `<b>${esc(tr(st.year) || "")}</b>` : (k === 0 && s.place ? `<b>${esc(tr(s.place))}</b>` : "");
      const playBtn = s.type === "battle" && list.length > 1 ? `<button class="chip play" id="playb">${t("play")}</button>` : "";
      cap.innerHTML = `<small>${k + 1} / ${list.length}</small>${head}<p>${esc(tr(st.text || st.t))}</p>${playBtn}`;
      mapCtl.go(k);
      const pb = cap.querySelector("#playb");
      if (pb) pb.onclick = () => {
        clearInterval(playT);
        L.step = 0; applyStep();
        playT = setInterval(() => {
          if (L.stages[L.si] !== "new" || L.slides[L.slide] !== s || L.step >= list.length - 1) { clearInterval(playT); playT = null; return; }
          L.step++; applyStep();
        }, 3600);
      };
    }
  }

  /* ---------- 3. O'yinlar ---------- */
  const ICO = { cards: "🃏", duel: "⚡", match: "🔗", order: "🔼" };
  const tlEvents = tp => { const s = tp.slides.find(x => x.type === "timeline"); return s ? s.events : []; };
  // bir xil yilli voqealar juftlashda chalkashtirmasin: har yildan bittasi
  const uniqEv = tp => { const seen = new Set(); return tlEvents(tp).filter(e => { const k = String(tr(e.y)); return !seen.has(k) && seen.add(k); }); };
  const matchPairs = tp => tp.match || (uniqEv(tp).length >= 3 ? uniqEv(tp).slice(0, 6).map(e => [e.y, e.t]) : (tp.cards || []).slice(0, 5).map(c => [c.f, c.b]));
  const orderList = tp => tp.order || tlEvents(tp).map(e => e.t);
  function gamesFor(tp) {
    return GAMES.filter(g => g.id === "cards" ? (tp.cards || []).length : g.id === "duel" ? (tp.quiz || []).length : g.id === "match" ? matchPairs(tp).length >= 3 : orderList(tp).length >= 3);
  }
  function renderGame() {
    clearInterval(gameTimer); L.game = null;
    $("#stage").innerHTML = `<div class="games"><p class="kick">${t("gKick")}</p><h2>${t("gQ")}</h2>
      <div class="gm">${gamesFor(L.t).map((g, j) => `<button class="gtile k${(j + 1) % 6}" data-g="${g.id}"><i>${ICO[g.id]}</i><b>${tr(g.n)}</b><span>${tr(g.d)}</span></button>`).join("")}</div></div>`;
    $$(".gtile").forEach(b => b.onclick = () => openGame(b.dataset.g));
    foot();
  }
  const head = title => `<div class="ghead"><button class="chip" id="gback">${t("gBack")}</button><h2>${esc(title)}</h2></div>`;
  function openGame(id) {
    clearInterval(gameTimer); L.game = id;
    const tp = L.t, st = $("#stage");
    if (id === "cards") {
      st.innerHTML = head(tr(GAMES[0].n)) + `<div class="cards">${shuffle(tp.cards).map((c, j) => `<button class="card k${(j + 1) % 6}" aria-label="${esc(tr(c.f))}"><div class="in"><div class="f">${esc(tr(c.f))}</div><div class="b">${esc(tr(c.b))}</div></div></button>`).join("")}</div>`;
      $$(".card").forEach(b => b.onclick = () => b.classList.toggle("flip"));
    }
    if (id === "duel") duel();
    if (id === "match") match();
    if (id === "order") order();
    const gb = $("#gback"); if (gb) gb.onclick = renderGame;
  }
  function duel() {
    const qs = shuffle(L.t.quiz).slice(0, 10), D = { i: 0, sc: [0, 0] }, st = $("#stage");
    function draw() {
      clearInterval(gameTimer);
      const q = qs[D.i];
      st.innerHTML = head(tr(GAMES[1].n)) + `<div class="duel">
        <div class="team a"><span>${teamL(1)}</span><b id="s0">${D.sc[0]}</b><button data-t="0">${t("plus")}</button></div>
        <div class="dq"><div class="dtop"><span>${t("q")} ${D.i + 1} / ${qs.length}</span><span class="dt" id="dt">15</span></div>
          <h3>${esc(tr(q.q))}</h3>
          <div class="opts">${q.o.map((o, j) => `<button class="opt k${j + 1}" data-j="${j}">${esc(tr(o))}</button>`).join("")}</div>
          <button class="chip" id="dn" style="align-self:flex-end">${D.i < qs.length - 1 ? t("nextQ") : t("res")}</button></div>
        <div class="team b"><span>${teamL(2)}</span><b id="s1">${D.sc[1]}</b><button data-t="1">${t("plus")}</button></div></div>`;
      $("#gback").onclick = renderGame;
      let left = 15; const dt = $("#dt");
      gameTimer = setInterval(() => { left--; dt.textContent = Math.max(0, left); dt.classList.toggle("low", left <= 5); if (left <= 0) { clearInterval(gameTimer); dt.textContent = t("time"); } }, 1000);
      $$(".opt").forEach(b => b.onclick = () => {
        clearInterval(gameTimer);
        $$(".opt").forEach(o => { if (+o.dataset.j === q.a) o.classList.add("ok"); });
        if (+b.dataset.j !== q.a) b.classList.add("no");
        PX.beep(+b.dataset.j === q.a);
      });
      $$(".team button").forEach(b => b.onclick = () => { D.sc[+b.dataset.t]++; $("#s" + b.dataset.t).textContent = D.sc[+b.dataset.t]; });
      $("#dn").onclick = () => {
        if (D.i < qs.length - 1) { D.i++; draw(); return; }
        clearInterval(gameTimer);
        const w = D.sc[0] === D.sc[1] ? t("draw") : winL(D.sc[0] > D.sc[1] ? 1 : 2);
        st.innerHTML = head(t("res")) + `<div class="duel"><div class="team a"><span>${teamL(1)}</span><b>${D.sc[0]}</b></div><div class="dq" style="justify-content:center;text-align:center"><h3>${w}</h3><button class="chip" id="again" style="align-self:center">${t("again")}</button></div><div class="team b"><span>${teamL(2)}</span><b>${D.sc[1]}</b></div></div>`;
        $("#gback").onclick = renderGame; $("#again").onclick = duel; PX.confetti();
      };
    }
    draw();
  }
  function match() {
    const pairs = matchPairs(L.t).slice(0, 6), left = shuffle(pairs.map((p, i) => [tr(p[0]), i])), right = shuffle(pairs.map((p, i) => [tr(p[1]), i]));
    $("#stage").innerHTML = head(t("mTitle")) + `<div class="mt2">
      <div class="mcol">${left.map(x => `<button class="mi" data-s="l" data-i="${x[1]}">${esc(x[0])}</button>`).join("")}</div>
      <div class="mcol">${right.map(x => `<button class="mi" data-s="r" data-i="${x[1]}">${esc(x[0])}</button>`).join("")}</div></div><div class="win" id="win"></div>`;
    $("#gback").onclick = renderGame;
    let sel = null, ok = 0;
    $$(".mi").forEach(b => b.onclick = () => {
      if (b.classList.contains("ok")) return;
      if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove("sel"); sel = b; b.classList.add("sel"); return; }
      if (sel.dataset.i === b.dataset.i) {
        sel.classList.remove("sel"); sel.classList.add("ok"); b.classList.add("ok"); sel = null; PX.beep(true);
        if (++ok === pairs.length) { $("#win").textContent = t("mWin"); PX.confetti(); }
      } else {
        const a = sel; sel = null; a.classList.remove("sel"); PX.beep(false);
        [a, b].forEach(x => { x.classList.remove("no"); x.offsetWidth; x.classList.add("no"); });
      }
    });
  }
  function order() {
    const ev = orderList(L.t).slice(0, 7);
    $("#stage").innerHTML = head(L.t.orderTitle ? tr(L.t.orderTitle) : t("oTitle")) + `<div class="ord">${shuffle(ev.map((e, i) => [tr(e), i])).map(x => `<button class="mi" data-i="${x[1]}"><i></i><span>${esc(x[0])}</span></button>`).join("")}</div><div class="win" id="win"></div>`;
    $("#gback").onclick = renderGame;
    let n = 0;
    $$(".ord .mi").forEach(b => b.onclick = () => {
      if (b.classList.contains("ok")) return;
      if (+b.dataset.i === n) {
        b.classList.add("ok"); b.querySelector("i").textContent = ++n; PX.beep(true);
        if (n === ev.length) { $("#win").textContent = t("oWin"); PX.confetti(); }
      } else { PX.beep(false); b.classList.remove("no"); b.offsetWidth; b.classList.add("no"); }
    });
  }

  /* ---------- 4. Savol-javob va uyga vazifa ---------- */
  function renderFinal() {
    const st = $("#stage"), tp = L.t, fs = finals();
    if (L.fend || !fs.length) {
      L.fend = true;
      st.innerHTML = `<div class="hw"><p class="kick">${t("endK")}</p><h2>${t("hw")}</h2><p class="hwt">${esc(tr(tp.homework))}</p>
        <button class="big" id="fin">${t("finish")}</button><p class="hint">${t("endN")}</p></div>`;
      $("#fin").onclick = finish;
    } else {
      const q = fs[L.fq];
      st.innerHTML = `<div class="final"><p class="kick">${t("fKick")} ${L.fq + 1} / ${fs.length}</p>
        <h2 class="fq">${esc(tr(q.q))}</h2><div class="fa ${L.fshow ? "on" : ""}">${esc(tr(q.a))}</div>
        ${L.fshow ? "" : `<button class="chip" id="fs2">${t("showA")}</button>`}</div>`;
      const b = $("#fs2"); if (b) b.onclick = () => { L.fshow = true; renderFinal(); };
    }
    foot();
  }

  addEventListener("keydown", e => {
    if (!L || !$(".lesson")) return;
    if (["ArrowRight", "PageDown"].includes(e.key)) { e.preventDefault(); next(); }
    else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === "f" || e.key === "F") toggleFS();
  });

  document.documentElement.lang = lang === "ru" ? "ru" : "uz";
  // Tekshiruv uchun: TD.open("7-uzb", 1, 3) — darsni ochib, yangi mavzuning 3-slaydiga o'tadi
  window.TD = { open(cid, i, sl) { lesson(cid, i); if (sl != null) { goStage(L.stages.indexOf("new")); L.slide = sl; showSlide(); } }, step(k) { L.step = k; applyStep(); }, get L() { return L; } };
  home();
}
