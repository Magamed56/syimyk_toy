(() => {
  "use strict";
  const C = window.TOY || {};
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Тексттер / Тексты ---------- */
  const T = {
    ky: {
      coverKicker: "Үйлөнүү тойго чакыруу", open: "Чакырууну ачуу", wedding: "Үйлөнүү той",
      at: "Саат", noDate: "ДД · ММ · ГГГГ",
      cdD: "күн", cdH: "саат", cdM: "мүнөт", cdS: "секунд", started: "Той башталды!",
      dear: "Урматтуу коноктор!", dearG: "Урматтуу {g}!",
      inviteText: "Сиздерди балдарыбыз {groom} менен {brideGen} үйлөнүү тоюна арналган салтанаттуу кечебизге чын жүрөктөн чакырабыз. Келип, кубанычыбызды бөлүшүп, жаш үй-бүлөгө ак батаңыздарды бериңиздер!",
      addr: "Дарегибиз", map: "Картадан көрүү", cal: "Календарга кошуу",
      hosts: "Урматтоо менен той ээлери",
      rsvpTitle: "Келесизби?", rsvpText: "Жообуңузду алдын ала билдирип коюңуз",
      fName: "Аты-жөнүңүз", fAttend: "Келесизби?", yes: "Келем", no: "Келе албайм",
      fGuests: "Канча киши болосуздар?", fWish: "Каалооңуз (милдеттүү эмес)", send: "Жөнөтүү",
      sending: "Жөнөтүлүүдө…", needName: "Атыңызды жазыңыз", fail: "Жөнөтүлгөн жок. Интернетти текшерип, кайра басыңыз.",
      noChannel: "Жооп кабыл алуу азырынча туураланган жок.",
      thanks: "Рахмат!", thanksName: "Рахмат, {name}!", yourAnswer: "Жообуңуз", people: "киши",
      change: "Жоопту өзгөртүү", bye: "Сиздерди чыдамсыздык менен күтөбүз!",
      wa: "Сыймык & Эльнуранын тоюна жооп", waName: "Аты", waAnswer: "Жооп",
    },
    ru: {
      coverKicker: "Приглашение на свадьбу", open: "Открыть приглашение", wedding: "Свадьба",
      at: "В", noDate: "ДД · ММ · ГГГГ",
      cdD: "дней", cdH: "часов", cdM: "минут", cdS: "секунд", started: "Торжество началось!",
      dear: "Дорогие гости!", dearG: "Дорогой гость, {g}!",
      inviteText: "Приглашаем вас на торжественный вечер по случаю свадьбы наших детей — {groom} и {bride}. Приходите разделить с нами радость этого дня и благословить молодую семью!",
      addr: "Наш адрес", map: "Открыть карту", cal: "В календарь",
      hosts: "С уважением, хозяева торжества",
      rsvpTitle: "Вы придёте?", rsvpText: "Пожалуйста, сообщите заранее",
      fName: "Ваше имя", fAttend: "Вы придёте?", yes: "Приду", no: "Не смогу",
      fGuests: "Сколько вас будет?", fWish: "Пожелание (необязательно)", send: "Отправить",
      sending: "Отправляем…", needName: "Напишите ваше имя", fail: "Не отправилось. Проверьте интернет и нажмите ещё раз.",
      noChannel: "Приём ответов пока не настроен.",
      thanks: "Спасибо!", thanksName: "Спасибо, {name}!", yourAnswer: "Ваш ответ", people: "чел.",
      change: "Изменить ответ", bye: "С нетерпением ждём вас!",
      wa: "Ответ на свадьбу Сыймык & Эльнура", waName: "Имя", waAnswer: "Ответ",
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

  function render() {
    document.documentElement.lang = LANG === "ru" ? "ru" : "ky";
    $$("[data-t]").forEach((el) => { el.textContent = fill(t(el.dataset.t)); });
    $$("[data-c]").forEach((el) => { el.textContent = cfg(el.dataset.c) || ""; });
    $("#mono-g").textContent = (C.groom || "С").charAt(0);
    $("#mono-b").textContent = (C.bride || "Э").charAt(0);
    $("#date-text").textContent = hasDate ? `${pad(D)} · ${pad(M)} · ${Y}` : t("noDate");
    $("#time-text").textContent = `${t("at")} ${C.time || "17:00"}`;
    $("#invite-title").textContent = GUEST ? fill(t("dearG")) : t("dear");
    $("#invite-text").textContent = fill(t("inviteText"));
    const sub = [cfg("city"), cfg("address")].filter(Boolean).join(", ");
    $("#place-sub").textContent = sub; $("#place-sub").hidden = !sub;
    $("#when-text").textContent = `${hasDate ? `${pad(D)}.${pad(M)}.${Y}` : t("noDate")} · ${C.time || "17:00"}`;
    const map = $("#map-btn"); map.hidden = !C.mapUrl; if (C.mapUrl) map.href = C.mapUrl;
    const cal = $("#cal-btn"); cal.hidden = !hasDate; if (hasDate) cal.href = calendarLink();
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
    document.title = `${C.groom} & ${C.bride} — ${t("wedding")}`;
    if (lastAnswer) renderSuccess(lastAnswer);
  }
  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    LANG = b.dataset.lang; try { localStorage.setItem("lang", LANG); } catch (e) {} render();
  }));

  /* ---------- Артка санак / Обратный отсчёт ---------- */
  function tick() {
    if (!START) return;
    const left = START - Date.now();
    if (left <= 0) { $("#countdown").hidden = true; $("#started").hidden = false; return; }
    $("#countdown").hidden = false;
    const s = Math.floor(left / 1000);
    $("#cd-d").textContent = Math.floor(s / 86400);
    $("#cd-h").textContent = pad(Math.floor(s / 3600) % 24);
    $("#cd-m").textContent = pad(Math.floor(s / 60) % 60);
    $("#cd-s").textContent = pad(s % 60);
  }

  /* ---------- Музыка ---------- */
  const audio = $("#music"), musicBtn = $("#music-btn");
  audio.src = C.music || "assets/music.mp3";
  audio.volume = 0.6;
  const setPlaying = (on) => { musicBtn.classList.toggle("is-playing", on); musicBtn.setAttribute("aria-pressed", String(on)); };
  const play = () => audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  musicBtn.addEventListener("click", () => { if (audio.paused) play(); else { audio.pause(); setPlaying(false); } });

  /* ---------- Обложка / Обложка ---------- */
  $("#open-btn").addEventListener("click", () => {
    document.body.classList.add("opened"); document.body.classList.remove("locked");
    window.scrollTo(0, 0); play();
  });

  /* ---------- Пайда болуу / Появление ---------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    $$(".reveal").forEach((el) => io.observe(el));
  } else { $$(".reveal").forEach((el) => el.classList.add("in")); }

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
    const name = form.name.value.trim();
    if (!name) { $("#name-field").classList.add("is-error"); note.textContent = t("needName"); form.name.focus(); return; }
    $("#name-field").classList.remove("is-error");
    const attend = form.attend.value;
    const guests = attend === "no" ? 0 : Number(form.guests.value || 1);
    const wish = (form.wish.value || "").trim().slice(0, 300);
    const changed = !!lastAnswer;
    const answerKy = attend === "no" ? `❌ ${T.ky.no}` : `✅ ${T.ky.yes} · ${guests} киши`;
    const d = new Date();
    const text = [changed ? "🔄 Жооп өзгөртүлдү" : "💌 Жаңы жооп", `👤 ${name}`, answerKy, wish ? `💬 ${wish}` : null,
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
      setTimeout(() => { location.href = `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`; }, 400);
      return;
    }
    note.textContent = t("noChannel");
  });

  function renderSuccess(a) {
    $("#thanks-title").textContent = a.name ? t("thanksName").replace("{name}", a.name.split(/\s+/)[0]) : t("thanks");
    $("#answer-echo").textContent = `${t("yourAnswer")}: ${t(a.attend)}${a.guests ? " · " + a.guests + " " + t("people") : ""}`;
  }
  function showSuccess(a) {
    lastAnswer = a;
    try { localStorage.setItem("rsvp", JSON.stringify(a)); } catch (e) {}
    renderSuccess(a); note.textContent = "";
    form.hidden = true; $("#rsvp-success").hidden = false;
  }
  $("#change-btn").addEventListener("click", () => {
    $("#rsvp-success").hidden = true; form.hidden = false; form.name.focus();
  });
  try {
    const saved = JSON.parse(localStorage.getItem("rsvp") || "null");
    if (saved && saved.name) {
      lastAnswer = saved; form.name.value = saved.name; form.attend.value = saved.attend;
      if (saved.guests) form.guests.value = String(saved.guests); form.wish.value = saved.wish || "";
      renderSuccess(saved); form.hidden = true; $("#rsvp-success").hidden = false;
    }
  } catch (e) {}
  if (GUEST && !form.name.value) form.name.value = GUEST;

  syncGuests();
  render();
  tick(); setInterval(tick, 1000);
})();
