(() => {
  "use strict";
  const C = window.TOY || {};
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const pad = (n) => String(n).padStart(2, "0");
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  /* ---------- Тексттер / Тексты ---------- */
  const T = {
    ky: {
      coverKicker: "Үйлөнүү тойго чакыруу", tapHint: "Чакырууну ачуу үчүн басыңыз", wedding: "Үйлөнүү той",
      at: "Саат", cdD: "күн", cdH: "саат", cdM: "мүнөт", cdS: "секунд", started: "Той башталды!", left: "Тойго чейин калды",
      dear: "Урматтуу коноктор!", dearG: "Урматтуу {g}!",
      inviteText: "Сиздерди балдарыбыз {groom} менен {brideGen} үйлөнүү тоюна арналган салтанаттуу кечебизге чын жүрөктөн чакырабыз. Келип, кубанычыбызды бөлүшүп, жаш үй-бүлөгө ак батаңыздарды бериңиздер!",
      dateKicker: "Той күнү", addr: "Дарегибиз", map: "Картадан көрүү", cal: "Календарга кошуу",
      hosts: "Урматтоо менен той ээлери", cta: "Жооп берүү",
      rsvpTitle: "Тойго келесизби?", rsvpText: "Жообуңузду алдын ала билдирип коюңуз",
      fName: "Аты-жөнүңүз", fAttend: "Келесизби?", yes: "Келем", no: "Келе албайм",
      fGuests: "Канча киши болосуздар?", fWish: "Каалооңуз (милдеттүү эмес)", send: "Жөнөтүү",
      sending: "Жөнөтүлүүдө…", needName: "Атыңызды жазыңыз", fail: "Жөнөтүлгөн жок. Интернетти текшерип, кайра басыңыз.",
      noChannel: "Жооп кабыл алуу азырынча туураланган жок.",
      thanks: "Рахмат!", thanksName: "Рахмат, {name}!", yourAnswer: "Жообуңуз", people: "киши",
      change: "Жоопту өзгөртүү", bye: "Сиздерди чыдамсыздык менен күтөбүз!",
      wa: "Сыймык & Эльнуранын тоюна жооп", waName: "Аты", waAnswer: "Жооп",
      months: ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"],
      dows: ["Дш", "Шш", "Шр", "Бш", "Жм", "Иш", "Жк"],
      days: ["жекшемби", "дүйшөмбү", "шейшемби", "шаршемби", "бейшемби", "жума", "ишемби"],
      dateTitle: (d, m) => `${d}-${m}`, dateSub: (y, wd) => `${y}-жыл · ${wd}`,
    },
    ru: {
      coverKicker: "Приглашение на свадьбу", tapHint: "Нажмите, чтобы открыть приглашение", wedding: "Свадьба",
      at: "В", cdD: "дней", cdH: "часов", cdM: "минут", cdS: "секунд", started: "Торжество началось!", left: "До торжества осталось",
      dear: "Дорогие гости!", dearG: "Дорогой гость, {g}!",
      inviteText: "Приглашаем вас на торжественный вечер по случаю свадьбы наших детей — {groom} и {bride}. Приходите разделить с нами радость этого дня и благословить молодую семью!",
      dateKicker: "День торжества", addr: "Наш адрес", map: "Открыть карту", cal: "В календарь",
      hosts: "С уважением, хозяева торжества", cta: "Ответить",
      rsvpTitle: "Вы придёте?", rsvpText: "Пожалуйста, сообщите заранее",
      fName: "Ваше имя", fAttend: "Вы придёте?", yes: "Приду", no: "Не смогу",
      fGuests: "Сколько вас будет?", fWish: "Пожелание (необязательно)", send: "Отправить",
      sending: "Отправляем…", needName: "Напишите ваше имя", fail: "Не отправилось. Проверьте интернет и нажмите ещё раз.",
      noChannel: "Приём ответов пока не настроен.",
      thanks: "Спасибо!", thanksName: "Спасибо, {name}!", yourAnswer: "Ваш ответ", people: "чел.",
      change: "Изменить ответ", bye: "С нетерпением ждём вас!",
      wa: "Ответ на свадьбу Сыймык & Эльнура", waName: "Имя", waAnswer: "Ответ",
      months: ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"],
      monthsGen: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
      dows: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
      days: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
      dateTitle: (d, m, mg) => `${d} ${mg}`, dateSub: (y, wd) => `${y} · ${wd}`,
    },
  };
  let LANG = "ky";
  try { if (localStorage.getItem("lang") === "ru") LANG = "ru"; } catch (e) {}
  const t = (k) => (T[LANG][k] !== undefined ? T[LANG][k] : T.ky[k]);
  const cfg = (k) => (LANG === "ru" && C.ru && C.ru[k] ? C.ru[k] : C[k]);
  const GUEST = (new URLSearchParams(location.search).get("g") || "").trim().slice(0, 60);
  const fill = (s) => String(s || "").replace(/\{(\w+)\}/g, (_, k) => (k === "g" ? GUEST : cfg(k) || ""));

  /* ---------- Күнү / Дата ---------- */
  const hasDate = /^\d{4}-\d{2}-\d{2}$/.test(C.date || "");
  const [Y, M, D] = hasDate ? C.date.split("-").map(Number) : [0, 0, 0];
  const [hh, mm] = (C.time || "17:00").split(":").map(Number);
  const START = hasDate ? new Date(Y, M - 1, D, hh, mm) : null;

  function calendarLink() {
    const [eh, em] = (C.timeEnd || "23:00").split(":").map(Number);
    const f = (h, m) => `${Y}${pad(M)}${pad(D)}T${pad(h)}${pad(m)}00`;
    const where = [C.venue, C.city, C.address].filter(Boolean).join(", ");
    const q = new URLSearchParams({ action: "TEMPLATE", text: `${C.groom} & ${C.bride} — үйлөнүү той`, dates: `${f(hh, mm)}/${f(eh, em)}`, ctz: "Asia/Bishkek", location: where, details: location.origin + location.pathname });
    return "https://calendar.google.com/calendar/render?" + q.toString();
  }

  const HEART = '<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C6 16 1 12.5 1 7.5A5.5 5.5 0 0 1 12 4.6A5.5 5.5 0 0 1 23 7.5C23 12.5 18 16 12 21Z"/></svg>';
  function buildCalendar() {
    const grid = $("#cal-grid"); grid.textContent = "";
    if (!hasDate) { $("#cal").hidden = true; return; }
    $("#cal-head").textContent = `${t("months")[M - 1]} ${Y}`;
    t("dows").forEach((d) => { const s = document.createElement("span"); s.className = "dow"; s.textContent = d; grid.appendChild(s); });
    const offset = (new Date(Y, M - 1, 1).getDay() + 6) % 7, days = new Date(Y, M, 0).getDate();
    for (let i = 0; i < offset; i++) grid.appendChild(document.createElement("span"));
    for (let d = 1; d <= days; d++) {
      const s = document.createElement("span"); s.className = "d" + (d === D ? " is-day" : "");
      if (d === D) { s.innerHTML = HEART; const n = document.createElement("span"); n.textContent = d; s.appendChild(n); } else s.textContent = d;
      grid.appendChild(s);
    }
  }

  // Текстти сөздөргө бөлүү / Разбить текст на слова для появления
  function splitWords(el, text) {
    el.textContent = "";
    text.split(/\s+/).forEach((w, i) => {
      const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", i); s.textContent = w;
      el.appendChild(s); el.appendChild(document.createTextNode(" "));
    });
  }

  function render() {
    document.documentElement.lang = LANG === "ru" ? "ru" : "ky";
    $$("[data-t]").forEach((el) => { el.textContent = fill(t(el.dataset.t)); });
    $$("[data-c]").forEach((el) => { el.textContent = cfg(el.dataset.c) || ""; });
    const g0 = (C.groom || "С").charAt(0), b0 = (C.bride || "Э").charAt(0);
    $$("#mono-g, .mg").forEach((e) => (e.textContent = g0)); $$("#mono-b, .mb").forEach((e) => (e.textContent = b0));
    $("#cover-names").textContent = `${C.groom} & ${C.bride}`;
    $("#date-text").textContent = hasDate ? `${pad(D)} · ${pad(M)} · ${Y}` : "";
    $("#foot-date").textContent = hasDate ? `${pad(D)}.${pad(M)}.${Y}` : "";
    $("#time-text").textContent = `${t("at")} ${C.time || "17:00"}`;
    $("#invite-title").textContent = GUEST ? fill(t("dearG")) : t("dear");
    splitWords($("#invite-text"), fill(t("inviteText")));
    if (hasDate) {
      const wd = t("days")[new Date(Y, M - 1, D).getDay()];
      $("#date-title").textContent = t("dateTitle")(D, t("months")[M - 1], (t("monthsGen") || [])[M - 1]);
      $("#date-sub").textContent = `${t("dateSub")(Y, wd)} · ${C.time || "17:00"}`;
    }
    buildCalendar();
    const sub = [cfg("city"), cfg("address")].filter(Boolean).join(", ");
    $("#place-sub").textContent = sub; $("#place-sub").hidden = !sub;
    $("#when-text").textContent = hasDate ? `${pad(D)}.${pad(M)}.${Y} · ${C.time || "17:00"}` : "";
    const map = $("#map-btn"); map.hidden = !C.mapUrl; if (C.mapUrl) map.href = C.mapUrl;
    const cal = $("#cal-btn"); cal.hidden = !hasDate; if (hasDate) cal.href = calendarLink();
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
    document.title = `${C.groom} & ${C.bride} — ${t("wedding")}`;
    if (lastAnswer) renderSuccess(lastAnswer);
    $$(".words").forEach((el) => { if (el.classList.contains("in")) { el.classList.remove("in"); void el.offsetWidth; el.classList.add("in"); } });
  }
  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    LANG = b.dataset.lang; try { localStorage.setItem("lang", LANG); } catch (e) {} render();
  }));

  // Карта: координаттар боюнча / Встроенная карта по координатам
  const coords = String(C.coords || "").replace(/\s+/g, "");
  if (coords) { $("#map").src = `https://maps.google.com/maps?q=${encodeURIComponent(coords)}&z=16&output=embed`; $("#map-box").hidden = false; }

  /* ---------- Артка санак / Обратный отсчёт ---------- */
  function setNum(id, v) { const el = $(id); if (el.textContent !== String(v)) { el.textContent = v; el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); } }
  function tick() {
    if (!START) { $("#countdown-sec").hidden = true; return; }
    const left = START - Date.now();
    if (left <= 0) { $("#countdown").hidden = true; $("#started").hidden = false; return; }
    const s = Math.floor(left / 1000);
    setNum("#cd-d", Math.floor(s / 86400)); setNum("#cd-h", pad(Math.floor(s / 3600) % 24));
    setNum("#cd-m", pad(Math.floor(s / 60) % 60)); setNum("#cd-s", pad(s % 60));
  }

  /* ---------- Алтын чаң жана учкундар / Золотая пыль и искры (canvas) ---------- */
  const fx = $("#fx"), ctx = fx.getContext("2d");
  let W = 0, H = 0, DPR = 1;
  const dust = [], sparks = [];
  function resize() {
    DPR = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    fx.width = W * DPR; fx.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function seedDust() {
    const n = Math.round(Math.min(70, (W * H) / 9000));
    dust.length = 0;
    for (let i = 0; i < n; i++) dust.push({ x: Math.random() * W, y: Math.random() * H, r: .5 + Math.random() * 1.6, vy: .15 + Math.random() * .45, vx: (Math.random() - .5) * .2, a: Math.random() * Math.PI * 2, s: .01 + Math.random() * .03 });
  }
  function burst(x, y, n) {
    if (REDUCED) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 6;
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, life: 1, r: 1 + Math.random() * 2.2, heart: Math.random() < .25 });
    }
  }
  function heartPath(x, y, s) {
    ctx.beginPath(); ctx.moveTo(x, y + s * .3);
    ctx.bezierCurveTo(x, y, x - s * .5, y, x - s * .5, y + s * .3); ctx.bezierCurveTo(x - s * .5, y + s * .6, x, y + s * .8, x, y + s);
    ctx.bezierCurveTo(x, y + s * .8, x + s * .5, y + s * .6, x + s * .5, y + s * .3); ctx.bezierCurveTo(x + s * .5, y, x, y, x, y + s * .3); ctx.fill();
  }
  let lastScroll = scrollY, wind = 0;
  function frame() {
    ctx.clearRect(0, 0, W, H);
    const dy = scrollY - lastScroll; lastScroll = scrollY; wind = wind * .9 + dy * .02;
    for (const p of dust) {
      p.y -= p.vy + wind; p.x += p.vx; p.a += p.s;
      if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; } else if (p.y > H + 5) { p.y = -5; }
      ctx.globalAlpha = .25 + .55 * (.5 + .5 * Math.sin(p.a));
      ctx.fillStyle = "#e2cb96"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.vy += .12; s.vx *= .98; s.life -= .012;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = s.life; ctx.fillStyle = s.heart ? "#f1e4c4" : "#e2cb96";
      if (s.heart) heartPath(s.x, s.y, 7 + s.r * 2); else { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  let raf = 0;
  resize(); seedDust();
  addEventListener("resize", () => { resize(); seedDust(); });
  if (!REDUCED) {
    raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) raf = requestAnimationFrame(frame); });
  }

  /* ---------- Скролл: параллакс, пайда болуу, баскыч / Параллакс, появление, плавающая кнопка ---------- */
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { document.documentElement.style.setProperty("--y", Math.round(scrollY)); updateCta(); ticking = false; });
  }, { passive: true });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    $$(".reveal, .words, .footer").forEach((el) => io.observe(el));
  } else { $$(".reveal, .words, .footer").forEach((el) => el.classList.add("in")); }
  // имя «написано» — снимаем маску, чтобы свечение не обрезалось рамкой
  $$(".write").forEach((el) => el.addEventListener("animationend", (e) => { if (e.animationName === "write") el.classList.add("done"); }));

  const cta = $("#cta");
  function updateCta() {
    const r = $("#rsvp").getBoundingClientRect();
    const show = document.body.classList.contains("opened") && scrollY > innerHeight * .7 && (r.top > innerHeight * .9 || r.bottom < 0);
    cta.classList.toggle("is-shown", show);
  }
  $(".scroll-hint").addEventListener("click", (e) => { e.preventDefault(); $("#invite").scrollIntoView({ behavior: "smooth" }); });

  /* ---------- Музыка ---------- */
  const audio = $("#music"), musicBtn = $("#music-btn");
  audio.src = C.music || "assets/music.mp3";
  let fadeT = 0;
  function fadeTo(target, ms) {
    clearInterval(fadeT); const from = audio.volume, steps = 20; let i = 0;
    fadeT = setInterval(() => { i++; audio.volume = Math.max(0, Math.min(1, from + (target - from) * (i / steps))); if (i >= steps) { clearInterval(fadeT); if (target === 0) audio.pause(); } }, ms / steps);
  }
  const setPlaying = (on) => { musicBtn.classList.toggle("is-playing", on); musicBtn.setAttribute("aria-pressed", String(on)); };
  function play() { audio.volume = 0; audio.play().then(() => { setPlaying(true); fadeTo(.6, 1500); }).catch(() => setPlaying(false)); }
  musicBtn.addEventListener("click", () => { if (audio.paused) play(); else { fadeTo(0, 600); setPlaying(false); } });

  /* ---------- Мукаба / Обложка: эшиктер ачылат ---------- */
  function openInvite() {
    const cover = $("#cover"); if (cover.classList.contains("is-open")) return;
    const r = $("#open-btn").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 120);
    cover.classList.add("is-open"); play();
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => { document.body.classList.add("opened"); document.body.classList.remove("locked"); }, 500);
    setTimeout(() => cover.classList.add("is-hidden"), 2000);
  }
  $("#open-btn").addEventListener("click", openInvite);

  /* ---------- Жооп / Ответ гостя ---------- */
  function recordSheet(payload) {
    return fetch(C.googleScriptUrl, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) })
      .then(() => true).catch(() => false);
  }
  async function sendTelegram(text) {
    const tg = C.telegram || {}; if (!tg.token || !tg.chatId) return false;
    const ids = String(tg.chatId).split(/[,\s]+/).filter(Boolean);
    const res = await Promise.all(ids.map((id) =>
      fetch(`https://api.telegram.org/bot${tg.token}/sendMessage`, { method: "POST", body: new URLSearchParams({ chat_id: id, text }) })
        .then((r) => r.ok).catch(() => false)));
    return res.some(Boolean);
  }

  const form = $("#rsvp-form"), note = $("#form-note"), submitBtn = $("#rsvp-submit");
  let lastAnswer = null;
  const syncGuests = () => { $("#guests-field").hidden = form.attend.value === "no"; };
  $$("input[name=attend]").forEach((r) => r.addEventListener("change", syncGuests));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.name.value.trim(), nameField = $("#name-field");
    if (!name) { nameField.classList.remove("is-error"); void nameField.offsetWidth; nameField.classList.add("is-error"); note.textContent = t("needName"); form.name.focus(); return; }
    nameField.classList.remove("is-error");
    const attend = form.attend.value;
    const guests = attend === "no" ? 0 : Number(form.guests.value || 1);
    const wish = (form.wish.value || "").trim().slice(0, 300);
    const changed = !!lastAnswer;
    const d = new Date();
    const text = [changed ? "🔄 Жооп өзгөртүлдү" : "💌 Жаңы жооп", `👤 ${name}`, attend === "no" ? `❌ ${T.ky.no}` : `✅ ${T.ky.yes} · ${guests} киши`, wish ? `💬 ${wish}` : null,
      `🕒 ${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`].filter(Boolean).join("\n");
    const answer = { name, attend, guests, wish };

    // Google Таблица (Apps Script, как у Нурмухаммеда): гость изменил ответ — обновляется его строка
    if (C.googleScriptUrl) {
      submitBtn.disabled = true; note.textContent = t("sending");
      const ok = await recordSheet({ name, rsvp: attend, rsvpLabel: attend === "no" ? "Келе албаймын" : "Келемин", guests, wish,
        changed, prevName: lastAnswer ? lastAnswer.name : "", timestamp: d.toISOString() });
      if (C.telegram && C.telegram.token && C.telegram.chatId) sendTelegram(text);
      submitBtn.disabled = false;
      if (ok) { showSuccess(answer); return; }
      note.textContent = t("fail"); return;
    }
    if (C.telegram && C.telegram.token && C.telegram.chatId) {
      submitBtn.disabled = true; note.textContent = t("sending");
      const ok = await sendTelegram(text);
      submitBtn.disabled = false;
      if (ok) { showSuccess(answer); return; }
      note.textContent = t("fail"); return;
    }
    const wa = String(C.whatsapp || "").replace(/\D/g, "");
    if (wa) {
      const msg = [t("wa"), `${t("waName")}: ${name}`, `${t("waAnswer")}: ${t(attend)}${guests ? " · " + guests + " " + t("people") : ""}`, wish ? `💬 ${wish}` : null].filter(Boolean).join("\n");
      showSuccess(answer);
      setTimeout(() => { location.href = `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`; }, 600);
      return;
    }
    note.textContent = t("noChannel");
  });

  function renderSuccess(a) {
    $("#thanks-title").textContent = a.name ? t("thanksName").replace("{name}", a.name.split(/\s+/)[0]) : t("thanks");
    $("#answer-echo").textContent = `${t("yourAnswer")}: ${t(a.attend)}${a.guests ? " · " + a.guests + " " + t("people") : ""}`;
  }
  function showSuccess(a, silent) {
    lastAnswer = a;
    try { localStorage.setItem("rsvp", JSON.stringify(a)); } catch (e) {}
    renderSuccess(a); note.textContent = "";
    form.hidden = true; $("#rsvp-success").hidden = false;
    if (!silent) { const r = $("#rsvp-success").getBoundingClientRect(); burst(innerWidth / 2, Math.max(60, Math.min(innerHeight - 60, r.top + 40)), 110); }
  }
  $("#change-btn").addEventListener("click", () => { $("#rsvp-success").hidden = true; form.hidden = false; form.name.focus(); });
  try {
    const saved = JSON.parse(localStorage.getItem("rsvp") || "null");
    if (saved && saved.name) {
      form.name.value = saved.name; form.attend.value = saved.attend;
      if (saved.guests) form.guests.value = String(saved.guests); form.wish.value = saved.wish || "";
      showSuccess(saved, true);
    }
  } catch (e) {}
  if (GUEST && !form.name.value) form.name.value = GUEST;

  syncGuests();
  render();
  tick(); setInterval(tick, 1000);
})();
