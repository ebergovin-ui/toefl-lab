/* TOEFL_VOCAB.js — мгновенный перевод любого выделенного/нажатого английского слова
   и личный словарь с интервальным повторением (Leitner 0→5: 0/1/3/7/14/30 дней).
   Слова хранятся в localStorage["toefl_lab_v1"].vocab и синхронизируются через TOEFL_SYNC.js. */
window.ETS_VOCAB = (function () {
  "use strict";

  const LAB_KEY = "toefl_lab_v1";
  const CACHE_KEY = "toefl_tr_cache_v1";
  const INTERVALS_DAYS = [0, 1, 3, 7, 14, 30];

  /* Встроенный базовый словарь (работает мгновенно и офлайн в метро + служит для дистракторов в квизе) */
  const BUILTIN = {
    "rehearsal": { ru: "репетиция", pos: "noun" },
    "audition": { ru: "прослушивание", pos: "noun" },
    "submission": { ru: "подача, отправленная работа", pos: "noun" },
    "submit": { ru: "отправлять, подавать (заявку/работу)", pos: "verb" },
    "workbench": { ru: "верстак, рабочий стол", pos: "noun" },
    "freshman": { ru: "первокурсник", pos: "noun" },
    "ran over": { ru: "затянулось дольше расписания", pos: "phrase" },
    "power supply": { ru: "блок питания", pos: "noun" },
    "tripped": { ru: "сработал (автомат), выбило", pos: "verb" },
    "wrapping up": { ru: "заканчивать, сворачиваться", pos: "phrase" },
    "calibrated": { ru: "откалиброванный", pos: "adj" },
    "spare": { ru: "запасной, свободный", pos: "adj" },
    "cabinet": { ru: "шкаф, шкафчик", pos: "noun" },
    "huge": { ru: "огромный, очень кстати", pos: "adj" },
    "almond": { ru: "миндальный", pos: "adj" },
    "pastry": { ru: "выпечка", pos: "noun" },
    "pastries": { ru: "выпечка, слойки", pos: "noun" },
    "tray": { ru: "поднос, противень", pos: "noun" },
    "oven": { ru: "духовка, печь", pos: "noun" },
    "swap": { ru: "обменять, заменить", pos: "verb" },
    "inquire": { ru: "уточнять, запрашивать", pos: "verb" },
    "upcoming": { ru: "предстоящий, ближайший", pos: "adj" },
    "confirm": { ru: "подтверждать", pos: "verb" },
    "whether": { ru: "ли (в косвенном вопросе)", pos: "conj" },
    "available": { ru: "доступный, свободный", pos: "adj" },
    "appreciate": { ru: "ценить, быть признательным", pos: "verb" },
    "convenience": { ru: "удобство", pos: "noun" },
    "compelling": { ru: "убедительный", pos: "adj" },
    "perspective": { ru: "точка зрения, взгляд", pos: "noun" },
    "overlooks": { ru: "упускает из виду", pos: "verb" },
    "overlook": { ru: "упускать из виду", pos: "verb" },
    "sharply": { ru: "резко, заметно", pos: "adv" },
    "approach": { ru: "подход, метод", pos: "noun" },
    "primarily": { ru: "главным образом, в первую очередь", pos: "adv" },
    "cramming": { ru: "зубрёжка в последнюю ночь", pos: "noun" },
    "vanished": { ru: "исчезло", pos: "verb" },
    "spacing": { ru: "интервальный, распределённый", pos: "noun" },
    "retrieve": { ru: "извлекать (из памяти)", pos: "verb" },
    "retrieval": { ru: "извлечение (из памяти)", pos: "noun" },
    "strengthens": { ru: "укрепляет, усиливает", pos: "verb" },
    "pathway": { ru: "путь, связь (нейронная)", pos: "noun" },
    "outperform": { ru: "превосходить по результату", pos: "verb" },
    "consistently": { ru: "стабильно, последовательно", pos: "adv" },
    "especially": { ru: "особенно", pos: "adv" },
    "international": { ru: "международный", pos: "adj" },
    "participating": { ru: "участвовать", pos: "verb" },
    "participate": { ru: "участвовать", pos: "verb" },
    "campus": { ru: "кампус, студенческий городок", pos: "noun" },
    "casual": { ru: "неформальный, свободный", pos: "adj" },
    "believe": { ru: "верить, считать, полагать", pos: "verb" },
    "forward": { ru: "вперёд (look forward — ждать с нетерпением)", pos: "adv" },
    "overall": { ru: "в целом, в общем", pos: "adv" },
    "unfortunately": { ru: "к сожалению", pos: "adv" },
    "however": { ru: "однако, тем не менее", pos: "adv" },
    "therefore": { ru: "поэтому, следовательно", pos: "adv" },
    "furthermore": { ru: "более того, к тому же", pos: "adv" },
    "moreover": { ru: "более того", pos: "adv" },
    "whereas": { ru: "тогда как, в то время как", pos: "conj" },
    "although": { ru: "хотя, несмотря на то что", pos: "conj" },
    "despite": { ru: "несмотря на", pos: "prep" },
    "deadline": { ru: "крайний срок", pos: "noun" },
    "extension": { ru: "продление (срока)", pos: "noun" },
    "refund": { ru: "возврат денег", pos: "noun" },
    "receipt": { ru: "чек, квитанция", pos: "noun" },
    "schedule": { ru: "расписание, график", pos: "noun" },
    "reschedule": { ru: "перенести (по времени)", pos: "verb" },
    "equipment": { ru: "оборудование", pos: "noun" },
    "maintenance": { ru: "обслуживание, ремонт", pos: "noun" },
    "fee": { ru: "взнос, плата", pos: "noun" },
    "discount": { ru: "скидка", pos: "noun" },
    "requirements": { ru: "требования", pos: "noun" },
    "require": { ru: "требовать", pos: "verb" },
    "allowed": { ru: "разрешено, допустимо", pos: "adj" },
    "eligible": { ru: "имеющий право, подходящий", pos: "adj" },
    "mandatory": { ru: "обязательный", pos: "adj" },
    "optional": { ru: "необязательный, по выбору", pos: "adj" },
    "temporary": { ru: "временный", pos: "adj" },
    "permanent": { ru: "постоянный", pos: "adj" },
    "evidence": { ru: "доказательства, данные", pos: "noun" },
    "assumption": { ru: "предположение", pos: "noun" },
    "drawback": { ru: "недостаток, минус", pos: "noun" },
    "benefit": { ru: "преимущество, польза", pos: "noun" },
    "significant": { ru: "значительный, существенный", pos: "adj" },
    "crucial": { ru: "решающий, критически важный", pos: "adj" },
    "reliable": { ru: "надёжный", pos: "adj" },
    "efficient": { ru: "эффективный", pos: "adj" },
    "sufficient": { ru: "достаточный", pos: "adj" },
    "concerning": { ru: "касательно, относительно", pos: "prep" },
    "regarding": { ru: "относительно, по поводу", pos: "prep" },
    "clarify": { ru: "уточнить, прояснить", pos: "verb" },
    "estimate": { ru: "оценка; оценивать", pos: "verb" },
    "maintain": { ru: "поддерживать, сохранять", pos: "verb" },
    "reduce": { ru: "снижать, уменьшать", pos: "verb" },
    "increase": { ru: "увеличивать, повышать", pos: "verb" },
    "occur": { ru: "происходить, случаться", pos: "verb" },
    "prevent": { ru: "предотвращать", pos: "verb" },
    "encourage": { ru: "поощрять, побуждать", pos: "verb" },
    "provide": { ru: "предоставлять, обеспечивать", pos: "verb" },
    "announce": { ru: "объявлять, сообщать", pos: "verb" },
    "attend": { ru: "посещать, присутствовать", pos: "verb" },
    "delay": { ru: "задержка; задерживать", pos: "noun" },
    "issue": { ru: "проблема; выпуск (журнала)", pos: "noun" },
    "certain": { ru: "уверенный; определённый", pos: "adj" },
    "uncertain": { ru: "неуверенный", pos: "adj" },
  };

  const VS = {
    sub: "list", // list | cards | quiz | type
    filter: "all", // all | due | learned
    q: "",
    // состояние тренировки
    queue: [],
    idx: 0,
    flipped: false,
    answered: null, // { ok, picked/text, correct }
    quizOpts: [],
    sessionOk: 0,
    sessionTotal: 0,
    editingId: null,
  };

  let _onChanged = null;
  let _popEl = null;
  let _pillEl = null;
  let _popReqId = 0;
  let _popState = null; // { en, ru, ipa, pos, audio, ctx, src }
  let _inited = false;
  let _savedSetCache = null;

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function normEn(s) {
    return String(s || "")
      .replace(/[’‘`]/g, "'")
      .replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normKey(s) {
    return normEn(s).toLowerCase();
  }

  function readVocabRaw() {
    try {
      const lab = JSON.parse(localStorage.getItem(LAB_KEY) || "{}");
      return Array.isArray(lab.vocab) ? lab.vocab : [];
    } catch (e) {
      return [];
    }
  }

  function writeVocabRaw(arr) {
    _savedSetCache = null;
    try {
      const lab = JSON.parse(localStorage.getItem(LAB_KEY) || "{}");
      lab.vocab = arr;
      localStorage.setItem(LAB_KEY, JSON.stringify(lab));
    } catch (e) {}
    if (typeof _onChanged === "function") {
      try { _onChanged(arr); } catch (e) {}
    }
    refreshSavedMarks();
  }

  function activeItems() {
    return readVocabRaw().filter((x) => x && x.en && !x.deleted);
  }

  function savedKeySet() {
    if (!_savedSetCache) {
      _savedSetCache = new Set(activeItems().map((x) => normKey(x.en)));
    }
    return _savedSetCache;
  }

  function invalidateCache() {
    _savedSetCache = null;
    refreshSavedMarks();
  }

  function isDue(item, now) {
    const t = now || Date.now();
    return !item.due || item.due <= t;
  }

  function dueCount() {
    const now = Date.now();
    return activeItems().filter((x) => isDue(x, now)).length;
  }

  function totalCount() {
    return activeItems().length;
  }

  function findItem(en) {
    const k = normKey(en);
    if (!k) return null;
    return activeItems().find((x) => normKey(x.en) === k) || null;
  }

  function upsertWord(data) {
    const en = normEn(data.en);
    const k = normKey(en);
    if (!k) return null;
    const now = Date.now();
    const raw = readVocabRaw();
    const idx = raw.findIndex((x) => x && normKey(x.en) === k);
    let item;
    if (idx >= 0) {
      const prev = raw[idx];
      item = Object.assign({}, prev, {
        en: en,
        ru: String(data.ru || prev.ru || "").trim(),
        ipa: String(data.ipa || prev.ipa || "").trim(),
        pos: String(data.pos || prev.pos || "").trim(),
        audio: String(data.audio || prev.audio || "").trim(),
        ctx: String(data.ctx || prev.ctx || "").trim().slice(0, 180),
        src: String(data.src || prev.src || "").trim(),
        deleted: false,
        box: prev.deleted ? 0 : (Number(prev.box) || 0),
        due: prev.deleted ? now : (prev.due || now),
        updatedAt: now,
      });
      raw[idx] = item;
    } else {
      item = {
        id: "v_" + now.toString(36) + "_" + Math.random().toString(36).slice(2, 6),
        en: en,
        ru: String(data.ru || "").trim(),
        ipa: String(data.ipa || "").trim(),
        pos: String(data.pos || "").trim(),
        audio: String(data.audio || "").trim(),
        ctx: String(data.ctx || "").trim().slice(0, 180),
        src: String(data.src || "").trim(),
        box: 0,
        due: now,
        ok: 0,
        bad: 0,
        deleted: false,
        ts: now,
        updatedAt: now,
      };
      raw.push(item);
    }
    writeVocabRaw(raw);
    return item;
  }

  function removeWord(enOrId) {
    const k = normKey(enOrId);
    const raw = readVocabRaw();
    const idx = raw.findIndex((x) => x && (x.id === enOrId || normKey(x.en) === k));
    if (idx < 0) return;
    // Оставляем надгробие deleted:true, чтобы удаление не воскресло при синхронизации с Gist
    raw[idx] = Object.assign({}, raw[idx], { deleted: true, updatedAt: Date.now() });
    writeVocabRaw(raw);
  }

  function gradeWord(id, rating) {
    // rating: "again" | "hard" | "good"
    const raw = readVocabRaw();
    const idx = raw.findIndex((x) => x && x.id === id);
    if (idx < 0) return;
    const it = Object.assign({}, raw[idx]);
    const now = Date.now();
    const curBox = Number(it.box) || 0;
    if (rating === "again") {
      it.box = 0;
      it.bad = (it.bad || 0) + 1;
      it.due = now + 5 * 60 * 1000; // через 5 минут
    } else if (rating === "hard") {
      it.box = Math.max(0, Math.min(curBox, 1));
      it.ok = (it.ok || 0) + 1;
      it.due = now + 12 * 3600 * 1000; // через 12 часов
    } else {
      it.box = Math.min(INTERVALS_DAYS.length - 1, curBox + 1);
      it.ok = (it.ok || 0) + 1;
      it.due = now + INTERVALS_DAYS[it.box] * 86400 * 1000;
    }
    it.updatedAt = now;
    raw[idx] = it;
    writeVocabRaw(raw);
  }

  /* ---------------- Кэш и быстрый перевод (CORS) ---------------- */
  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); }
    catch (e) { return {}; }
  }

  function writeCache(k, val) {
    try {
      const c = readCache();
      c[k] = Object.assign({ ts: Date.now() }, val);
      const keys = Object.keys(c);
      if (keys.length > 500) {
        keys.sort((a, b) => (c[a].ts || 0) - (c[b].ts || 0));
        keys.slice(0, keys.length - 450).forEach((ok) => delete c[ok]);
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(c));
    } catch (e) {}
  }

  async function fetchJsonTimeout(url, ms) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms || 4500);
    try {
      const r = await fetch(url, { signal: ctrl.signal });
      clearTimeout(t);
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      clearTimeout(t);
      return null;
    }
  }

  async function lookupTranslation(enRaw) {
    const en = normEn(enRaw);
    const k = normKey(en);
    if (!k) return { en: "", ru: "", ipa: "", pos: "", audio: "", source: "none" };

    // 1. Уже сохранено в словаре пользователя
    const saved = findItem(en);
    if (saved && saved.ru) {
      return { en: saved.en, ru: saved.ru, ipa: saved.ipa || "", pos: saved.pos || "", audio: saved.audio || "", source: "vocab" };
    }
    // 2. Встроенный офлайн-словарь
    const b = BUILTIN[k] || BUILTIN[k.replace(/s$/, "")] || null;
    // 3. Локальный кэш переводов
    const cache = readCache()[k];
    if (cache && cache.ru) {
      return { en, ru: cache.ru, ipa: cache.ipa || "", pos: cache.pos || (b && b.pos) || "", audio: cache.audio || "", source: "cache" };
    }

    let ru = (b && b.ru) || "";
    let ipa = "";
    let pos = (b && b.pos) || "";
    let audio = "";
    let source = b ? "offline" : "";

    const isSingle = !k.includes(" ") && k.length <= 28;
    const tasks = [];

    if (!ru) {
      // Основной быстрый CORS-переводчик (clients5.google.com)
      tasks.push(
        fetchJsonTimeout("https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=ru&q=" + encodeURIComponent(en), 4000).then(async (d) => {
          let tr = "";
          if (Array.isArray(d)) {
            if (typeof d[0] === "string") tr = d[0];
            else if (Array.isArray(d[0]) && typeof d[0][0] === "string") tr = d[0][0];
          }
          if (tr && normKey(tr) !== k) {
            ru = tr.trim();
            source = "google";
            return;
          }
          // Резерв: MyMemory (CORS=*)
          const mm = await fetchJsonTimeout("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(en) + "&langpair=en|ru", 4500);
          const mtr = mm && mm.responseData && mm.responseData.translatedText;
          if (mtr && !/MYMEMORY WARNING/i.test(mtr) && normKey(mtr) !== k) {
            ru = String(mtr).trim();
            source = "mymemory";
          }
        })
      );
    }

    if (isSingle && navigator.onLine !== false) {
      tasks.push(
        fetchJsonTimeout("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(k), 3500).then((d) => {
          if (!Array.isArray(d) || !d[0]) return;
          const entry = d[0];
          const ph = entry.phonetic || ((entry.phonetics || []).find((p) => p && p.text) || {}).text || "";
          const au = ((entry.phonetics || []).find((p) => p && p.audio && p.audio.startsWith("http")) || {}).audio || "";
          const mp = ((entry.meanings || [])[0] || {}).partOfSpeech || "";
          if (ph) ipa = ph;
          if (au) audio = au;
          if (mp && !pos) pos = mp;
        })
      );
    }

    await Promise.all(tasks);
    if (ru) writeCache(k, { ru, ipa, pos, audio });
    return { en, ru, ipa, pos, audio, source: source || "none" };
  }

  function speakWord(text, audioUrl) {
    if (audioUrl) {
      try {
        const a = new Audio(audioUrl);
        a.play().catch(() => speakFallback(text));
        return;
      } catch (e) {}
    }
    speakFallback(text);
  }

  function speakFallback(text) {
    if (window.ETS_STUDIOS && typeof ETS_STUDIOS.speakNeural === "function") {
      try { ETS_STUDIOS.speakNeural(text, "en-US-JennyNeural", "-4%"); return; } catch (e) {}
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US";
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
  }

  /* ---------------- Обёртка английских слов для клика (Reading / Subtitles / Listening) ---------------- */
  function wrapWords(rawText) {
    const s = String(rawText == null ? "" : rawText);
    const saved = savedKeySet();
    // Экранируем и оборачиваем только латинские слова длиной >= 2 (или с апострофом)
    return s.replace(/([&<>"])|([A-Za-z][A-Za-z'’-]{1,})/g, (m, special, word) => {
      if (special) return esc(special);
      const clean = word.replace(/^'+|'+$/g, "");
      if (clean.length < 2) return esc(word);
      const k = normKey(clean);
      const isSav = saved.has(k);
      return `<span class="vw${isSav ? " vw-saved" : ""}" data-vw="${esc(clean)}">${esc(word)}</span>`;
    });
  }

  function refreshSavedMarks() {
    const saved = savedKeySet();
    document.querySelectorAll(".vw[data-vw]").forEach((el) => {
      el.classList.toggle("vw-saved", saved.has(normKey(el.dataset.vw)));
    });
  }

  function extractContext(node, word) {
    try {
      let el = node && node.nodeType === 3 ? node.parentElement : node;
      while (el && el !== document.body && ["SPAN", "B", "I", "EM", "STRONG", "MARK", "U"].includes(el.tagName)) {
        el = el.parentElement;
      }
      const txt = (el && el.innerText ? el.innerText : "").replace(/\s+/g, " ").trim();
      if (!txt || txt.length > 1500) return "";
      const sents = txt.split(/(?<=[.!?])\s+/);
      const low = word.toLowerCase();
      const hit = sents.find((s) => s.toLowerCase().includes(low)) || "";
      return hit.length > 165 ? hit.slice(0, 162).trim() + "…" : hit;
    } catch (e) {
      return "";
    }
  }

  /* ---------------- Всплывающее окно перевода ---------------- */
  function ensurePopover() {
    if (!_popEl) {
      _popEl = document.createElement("div");
      _popEl.id = "vocabPopover";
      _popEl.className = "vpop hidden";
      _popEl.setAttribute("role", "dialog");
      document.body.appendChild(_popEl);
    }
    if (!_pillEl) {
      _pillEl = document.createElement("button");
      _pillEl.id = "vocabMiniPill";
      _pillEl.type = "button";
      _pillEl.className = "vpill hidden";
      _pillEl.textContent = "🌐 Перевести";
      document.body.appendChild(_pillEl);
    }
  }

  function hidePopover() {
    if (_popEl) _popEl.classList.add("hidden");
    if (_pillEl) _pillEl.classList.add("hidden");
    _popState = null;
  }

  function positionBox(box, rect) {
    box.classList.remove("hidden");
    const bw = box.offsetWidth || 290;
    const bh = box.offsetHeight || 140;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let left = rect.left + rect.width / 2 - bw / 2;
    left = Math.max(10, Math.min(vw - bw - 10, left));
    let top = rect.bottom + 8;
    if (top + bh > vh - 10 && rect.top - bh - 8 > 10) {
      top = rect.top - bh - 8;
    }
    top = Math.max(10, Math.min(vh - bh - 10, top));
    box.style.left = Math.round(left) + "px";
    box.style.top = Math.round(top) + "px";
  }

  async function openPopover(enRaw, rect, ctx, src) {
    const en = normEn(enRaw);
    if (!en || en.length < 2 || en.length > 52) return;
    // Не открываем для чисто русских слов
    if (!/[A-Za-z]/.test(en)) return;
    ensurePopover();
    if (_pillEl) _pillEl.classList.add("hidden");

    const reqId = ++_popReqId;
    const existing = findItem(en);
    _popState = { en, ru: existing ? existing.ru : "", ipa: existing ? existing.ipa : "", pos: existing ? existing.pos : "", audio: existing ? existing.audio : "", ctx: ctx || "", src: src || "" };

    renderPopover(true);
    positionBox(_popEl, rect);

    const res = await lookupTranslation(en);
    if (reqId !== _popReqId || !_popState) return;
    _popState.ru = res.ru || _popState.ru || "";
    _popState.ipa = res.ipa || _popState.ipa || "";
    _popState.pos = res.pos || _popState.pos || "";
    _popState.audio = res.audio || _popState.audio || "";
    _popState.source = res.source;
    renderPopover(false);
    positionBox(_popEl, rect);
  }

  function renderPopover(loading) {
    if (!_popEl || !_popState) return;
    const st = _popState;
    const saved = findItem(st.en);
    const meta = [st.pos, st.ipa].filter(Boolean).join(" · ");
    _popEl.innerHTML = `
      <div class="vpop-head">
        <div style="min-width:0">
          <div class="vpop-en">${esc(st.en)}</div>
          ${meta ? `<div class="vpop-meta">${esc(meta)}</div>` : ""}
        </div>
        <div style="display:flex;gap:4px;flex-shrink:0">
          <button type="button" class="vpop-ico" id="vpSpeak" title="Произнести">🔊</button>
          <button type="button" class="vpop-ico" id="vpClose" title="Закрыть">✕</button>
        </div>
      </div>
      <div class="vpop-body">
        ${loading && !st.ru
          ? `<div class="sub" style="padding:4px 0">⏳ Перевожу…</div>`
          : `<input type="text" id="vpRu" class="vpop-in" value="${esc(st.ru)}" placeholder="Введи перевод (если офлайн)…">
             ${!st.ru ? `<div class="sub" style="font-size:11px;margin-top:3px;color:#FBBF24">Нет сети — можно вписать перевод вручную и сохранить.</div>` : ""}`}
        ${st.ctx ? `<div class="vpop-ctx">«${esc(st.ctx)}»</div>` : ""}
      </div>
      <div class="vpop-foot">
        ${saved
          ? `<button type="button" class="sm vpop-save-ok" id="vpSave">✓ В словаре (обновить)</button>
             <button type="button" class="sm ghost" id="vpDel" style="color:#F87171">Удалить</button>`
          : `<button type="button" class="sm" id="vpSave">+ В словарь</button>`}
      </div>`;

    const sp = document.getElementById("vpSpeak");
    if (sp) sp.onclick = () => speakWord(st.en, st.audio);
    const cl = document.getElementById("vpClose");
    if (cl) cl.onclick = hidePopover;
    const inp = document.getElementById("vpRu");
    if (inp) {
      inp.oninput = () => { st.ru = inp.value; };
      inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); const sv = document.getElementById("vpSave"); if (sv) sv.click(); } };
    }
    const sv = document.getElementById("vpSave");
    if (sv) sv.onclick = () => {
      const val = (document.getElementById("vpRu") || {}).value || st.ru || "";
      upsertWord({ en: st.en, ru: val.trim() || "(без перевода)", ipa: st.ipa, pos: st.pos, audio: st.audio, ctx: st.ctx, src: st.src });
      renderPopover(false);
    };
    const dl = document.getElementById("vpDel");
    if (dl) dl.onclick = () => {
      removeWord(st.en);
      renderPopover(false);
    };
  }

  function isInteractiveTarget(el) {
    if (!el || !el.closest) return false;
    return !!el.closest("button, a, input, select, textarea, label, .chunk, .cc, .vpop, .vpill, .modal-bg");
  }

  function init() {
    if (_inited) return;
    _inited = true;
    ensurePopover();

    // 1. Клик по слову .vw (в Reading, субтитрах Walk Mode, транскриптах Listening)
    document.addEventListener("click", (e) => {
      if (_popEl && _popEl.contains(e.target)) return;
      if (_pillEl && _pillEl.contains(e.target)) return;
      const vw = e.target && e.target.closest ? e.target.closest(".vw[data-vw]") : null;
      const sel = window.getSelection ? String(window.getSelection().toString() || "").trim() : "";
      if (vw && !sel) {
        e.stopPropagation();
        const word = vw.dataset.vw;
        const ctx = extractContext(vw, word);
        openPopover(word, vw.getBoundingClientRect(), ctx, "текст");
        return;
      }
      if (!sel) hidePopover();
    }, true);

    // 2. Выделение любого английского слова или короткой фразы мышкой / пальцем в ЛЮБОМ тексте сайта
    const handleSelection = (e) => {
      if (_popEl && e.target && _popEl.contains(e.target)) return;
      if (_pillEl && e.target && _pillEl.contains(e.target)) return;
      if (e.target?.closest?.("[data-exam]")) { hidePopover(); return; }

      // Если выделение внутри textarea (редактор письма) — показываем только маленькую пилюлю «🌐 Перевести», чтобы не мешать редактированию
      if (e.target && e.target.tagName === "TEXTAREA") {
        const ta = e.target;
        const s = ta.selectionStart, en = ta.selectionEnd;
        if (typeof s === "number" && typeof en === "number" && en > s && en - s <= 48) {
          const piece = normEn(ta.value.slice(s, en));
          const wc = piece ? piece.split(/\s+/).length : 0;
          if (piece.length >= 2 && wc >= 1 && wc <= 5 && /[A-Za-z]/.test(piece)) {
            const rect = { left: e.clientX || ta.getBoundingClientRect().left + 80, right: e.clientX || ta.getBoundingClientRect().left + 80, top: (e.clientY || ta.getBoundingClientRect().top) - 10, bottom: (e.clientY || ta.getBoundingClientRect().top) + 4, width: 10, height: 14 };
            ensurePopover();
            if (_popEl) _popEl.classList.add("hidden");
            _pillEl.onclick = (ev) => {
              ev.stopPropagation();
              openPopover(piece, _pillEl.getBoundingClientRect(), "", "письмо");
            };
            positionBox(_pillEl, rect);
            return;
          }
        }
        if (_pillEl) _pillEl.classList.add("hidden");
        return;
      }

      if (isInteractiveTarget(e.target)) return;
      setTimeout(() => {
        const sel = window.getSelection ? window.getSelection() : null;
        if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
        const raw = sel.toString().trim();
        if (!raw || raw.includes("\n") || raw.length > 52) return;
        const piece = normEn(raw);
        const wc = piece ? piece.split(/\s+/).length : 0;
        if (piece.length < 2 || wc < 1 || wc > 5 || !/[A-Za-z]/.test(piece)) return;
        // Игнорируем чисто служебные кириллические выделения
        if (/[А-Яа-яЁё]/.test(piece)) return;
        const range = sel.getRangeAt(0);
        const selected = range.commonAncestorContainer;
        const element = selected.nodeType === 1 ? selected : selected.parentElement;
        if (element?.closest("[data-exam]")) return;
        const rect = range.getBoundingClientRect();
        if (!rect || (rect.width === 0 && rect.height === 0)) return;
        const ctx = extractContext(range.commonAncestorContainer, piece);
        openPopover(piece, rect, ctx, "выделение");
      }, 20);
    };

    document.addEventListener("mouseup", handleSelection);
    document.addEventListener("touchend", handleSelection);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") hidePopover(); });
    window.addEventListener("scroll", () => { if (_pillEl) _pillEl.classList.add("hidden"); }, { passive: true });
  }

  /* ---------------- Вкладка «🔖 Словарь» ---------------- */
  function startDrill(mode, includeAll) {
    VS.sub = mode;
    const all = activeItems();
    const now = Date.now();
    let pool = includeAll ? all.slice() : all.filter((x) => isDue(x, now));
    if (!pool.length && includeAll) pool = all.slice();
    // Перемешиваем
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    VS.queue = pool.slice(0, 15).map((x) => x.id);
    VS.idx = 0;
    VS.flipped = false;
    VS.answered = null;
    VS.sessionOk = 0;
    VS.sessionTotal = 0;
    prepQuizOpts();
  }

  function prepQuizOpts() {
    VS.quizOpts = [];
    if (VS.sub !== "quiz") return;
    const cur = currentDrillItem();
    if (!cur) return;
    const correctRu = (cur.ru || "").trim() || "(без перевода)";
    const distPool = [];
    activeItems().forEach((x) => {
      if (x.id !== cur.id && x.ru && x.ru.trim() !== correctRu) distPool.push(x.ru.trim());
    });
    Object.values(BUILTIN).forEach((b) => {
      if (b.ru && b.ru !== correctRu && !distPool.includes(b.ru)) distPool.push(b.ru);
    });
    for (let i = distPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = distPool[i]; distPool[i] = distPool[j]; distPool[j] = t;
    }
    const opts = [{ ru: correctRu, ok: true }, ...distPool.slice(0, 3).map((ru) => ({ ru, ok: false }))];
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = opts[i]; opts[i] = opts[j]; opts[j] = t;
    }
    VS.quizOpts = opts;
  }

  function currentDrillItem() {
    const id = VS.queue[VS.idx];
    if (!id) return null;
    return activeItems().find((x) => x.id === id) || null;
  }

  function dotsHtml(box) {
    const b = Math.max(0, Math.min(5, Number(box) || 0));
    let out = "";
    for (let i = 0; i < 5; i++) {
      out += `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:3px;background:${i < b ? (b >= 3 ? "#4ADE80" : "var(--gold)") : "rgba(255,255,255,.16)"}"></span>`;
    }
    return `<span title="Уровень закрепления: ${b}/5">${out}</span>`;
  }

  function dueLabel(item, now) {
    const b = Number(item.box) || 0;
    if (b >= 3 && item.due > now) return `<span class="pill p-ok" style="font-size:10.5px">Выучено ✓</span>`;
    if (isDue(item, now)) return `<span class="pill" style="font-size:10.5px;background:rgba(245,196,81,.18);color:var(--gold);border:1px solid var(--gold-border)">Повторить</span>`;
    const hrs = Math.max(1, Math.round((item.due - now) / 3600000));
    return `<span class="sub" style="font-size:11px">через ${hrs < 24 ? hrs + " ч" : Math.round(hrs / 24) + " д"}</span>`;
  }

  function viewVocab() {
    const all = activeItems();
    const now = Date.now();
    const due = all.filter((x) => isDue(x, now));
    const learned = all.filter((x) => (Number(x.box) || 0) >= 3);

    const subTabs = [
      ["list", `📋 Список (${all.length})`],
      ["cards", `🃏 Карточки${due.length ? " (" + due.length + ")" : ""}`],
      ["quiz", "⚡ Выбор (4 вар.)"],
      ["type", "⌨️ Написать EN"],
    ];

    let body = "";
    if (VS.sub === "list") {
      const ql = VS.q.trim().toLowerCase();
      let list = all.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0));
      if (VS.filter === "due") list = list.filter((x) => isDue(x, now));
      else if (VS.filter === "learned") list = list.filter((x) => (Number(x.box) || 0) >= 3);
      if (ql) list = list.filter((x) => x.en.toLowerCase().includes(ql) || (x.ru || "").toLowerCase().includes(ql));

      body = `
        <div class="qbox" style="margin-bottom:12px">
          <div style="font-size:13px;font-weight:700;color:var(--gold);margin-bottom:8px">+ Добавить слово вручную</div>
          <div class="row" style="gap:8px;align-items:stretch">
            <input id="vAddEn" placeholder="Английское слово или фраза (напр. rehearsal)" style="flex:1;min-width:170px">
            <button type="button" class="sm ghost" id="vAddTrBtn" title="Автоперевод">🌐</button>
            <input id="vAddRu" placeholder="Перевод на русский" style="flex:1;min-width:170px">
            <button type="button" class="sm" id="vAddSaveBtn">Добавить</button>
          </div>
          <div class="sub" style="margin-top:6px">Совет: в <b>Reading</b> и <b>субтитрах Walk Mode</b> просто нажми на любое английское слово (или выдели фразу в любом месте сайта) — оно сразу переведётся и добавится сюда!</div>
        </div>

        <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:10px">
          <input id="vSearch" value="${esc(VS.q)}" placeholder="🔍 Поиск по словарю…" style="max-width:260px">
          <div class="row" style="gap:6px">
            ${[["all", "Все"], ["due", `На повтор (${due.length})`], ["learned", `Выучено (${learned.length})`]]
              .map(([k, l]) => `<button type="button" class="sm ${VS.filter === k ? "" : "ghost"}" data-vfilt="${k}">${l}</button>`).join("")}
          </div>
        </div>

        ${!list.length
          ? `<div class="qbox" style="text-align:center;padding:24px">
               <div style="font-size:15px;font-weight:600;color:#fff">${all.length ? "По этому фильтру слов нет" : "Твой словарь пока пуст"}</div>
               <div class="sub" style="margin-top:4px">${all.length ? "Сбрось поиск или выбери «Все»." : "Выделяй незнакомые слова в Reading, субтитрах Walk Mode или письмах — и повторяй их по системе интервального повторения."}</div>
             </div>`
          : `<div style="display:grid;gap:7px">
               ${list.map((x) => {
                 if (VS.editingId === x.id) {
                   return `<div class="qbox-gold" style="margin:0;padding:10px 12px">
                     <div class="row" style="gap:8px">
                       <input id="vEditEn" value="${esc(x.en)}" style="flex:1">
                       <input id="vEditRu" value="${esc(x.ru)}" style="flex:1">
                       <button type="button" class="sm" data-veditsave="${esc(x.id)}">Сохранить</button>
                       <button type="button" class="sm ghost" id="vEditCancel">✕</button>
                     </div>
                   </div>`;
                 }
                 return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:11px;border:1px solid var(--line);background:rgba(255,255,255,.02)">
                   <div style="min-width:0;flex:1">
                     <div class="row" style="gap:8px;align-items:baseline">
                       <button type="button" class="sm ghost" style="padding:2px 7px;min-height:28px" data-vspeak="${esc(x.id)}" title="Озвучить">🔊</button>
                       <b style="font-size:15px;color:#fff">${esc(x.en)}</b>
                       ${x.ipa ? `<span class="sub" style="font-size:12px">${esc(x.ipa)}</span>` : ""}
                       <span style="color:var(--gold);font-size:14px">— ${esc(x.ru)}</span>
                     </div>
                     ${x.ctx ? `<div class="sub" style="margin-top:4px;font-style:italic">«${esc(x.ctx)}»</div>` : ""}
                   </div>
                   <div class="row" style="gap:8px;flex-shrink:0;align-items:center">
                     ${dotsHtml(x.box)}
                     ${dueLabel(x, now)}
                     <button type="button" class="sm ghost" style="padding:3px 8px;min-height:28px" data-vedit="${esc(x.id)}" title="Изменить">✎</button>
                     <button type="button" class="sm ghost" style="padding:3px 8px;min-height:28px;color:#F87171" data-vdel="${esc(x.id)}" title="Удалить">✕</button>
                   </div>
                 </div>`;
               }).join("")}
             </div>`}`;
    } else if (!all.length) {
      body = `<div class="qbox" style="text-align:center;padding:26px">
        <div style="font-size:15px;font-weight:700;color:#fff">Сначала добавь хотя бы 1–3 слова в словарь</div>
        <div class="sub" style="margin-top:6px">В Reading или субтитрах Walk Mode нажми на любое английское слово — или добавь вручную во вкладке «Список».</div>
        <button type="button" class="sm" style="margin-top:12px" data-vsub="list">← Перейти к списку</button>
      </div>`;
    } else {
      const cur = currentDrillItem();
      if (!cur) {
        body = `<div class="qbox" style="text-align:center;padding:26px;border:1.5px solid rgba(34,197,94,.5);background:rgba(16,185,129,.1)">
          <div class="big" style="color:#4ADE80">${VS.sessionTotal ? `${VS.sessionOk} / ${VS.sessionTotal} ✓` : "На сегодня всё повторено ✓"}</div>
          <div class="note" style="margin-top:6px">${VS.sessionTotal ? "Отличная работа! Интервалы повторения обновлены и синхронизированы." : "Все твои слова запланированы на следующие дни. Можешь прогнать все слова для закрепления!"}</div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button type="button" id="vDrillAll">▶︎ Повторить все слова (${Math.min(15, all.length)})</button>
            <button type="button" class="sm ghost" data-vsub="list">← К списку</button>
          </div>
        </div>`;
      } else if (VS.sub === "cards") {
        body = `<div class="qbox" style="text-align:center;padding:26px 18px">
          <div class="row" style="justify-content:space-between;margin-bottom:14px">
            <span class="sub">Карточка ${VS.idx + 1} из ${VS.queue.length}</span>
            ${dotsHtml(cur.box)}
          </div>
          <div style="font-size:28px;font-weight:800;color:#fff;margin-bottom:6px">${esc(cur.en)}</div>
          <div class="row" style="justify-content:center;gap:8px;margin-bottom:12px">
            ${cur.pos ? `<span class="pill" style="font-size:11px">${esc(cur.pos)}</span>` : ""}
            ${cur.ipa ? `<span class="sub">${esc(cur.ipa)}</span>` : ""}
            <button type="button" class="sm ghost" id="vCardSpeak">🔊 Озвучить</button>
          </div>
          ${cur.ctx ? `<div class="note" style="font-style:italic;max-width:540px;margin:0 auto 18px">«${esc(cur.ctx)}»</div>` : ""}
          ${!VS.flipped
            ? `<button type="button" id="vCardFlip">Показать перевод</button>`
            : `<div style="padding:14px 18px;border-radius:12px;background:rgba(255,208,0,.1);border:1px solid var(--gold-border);margin:0 auto 16px;max-width:460px">
                 <div style="font-size:21px;font-weight:700;color:var(--gold)">${esc(cur.ru)}</div>
               </div>
               <div class="row" style="justify-content:center;gap:8px">
                 <button type="button" class="sm ghost" style="border-color:rgba(239,68,68,.55);color:#F87171" data-vgrade="again">Не помню (5 мин)</button>
                 <button type="button" class="sm ghost" style="border-color:var(--gold-border);color:var(--gold)" data-vgrade="hard">Трудно (12 ч)</button>
                 <button type="button" class="sm" style="background:#22C55E;color:#08120B;font-weight:700" data-vgrade="good">Знаю (+${INTERVALS_DAYS[Math.min(5, (cur.box || 0) + 1)]} д)</button>
               </div>`}
        </div>`;
      } else if (VS.sub === "quiz") {
        body = `<div class="qbox" style="padding:22px 18px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <span class="sub">Вопрос ${VS.idx + 1} из ${VS.queue.length}</span>
            ${dotsHtml(cur.box)}
          </div>
          <div class="row" style="gap:10px;align-items:center;margin-bottom:6px">
            <span style="font-size:24px;font-weight:800;color:#fff">${esc(cur.en)}</span>
            <button type="button" class="sm ghost" id="vCardSpeak">🔊</button>
          </div>
          ${cur.ctx ? `<div class="sub" style="font-style:italic;margin-bottom:14px">«${esc(cur.ctx)}»</div>` : ""}
          <div class="metro-options">
            ${VS.quizOpts.map((o, oi) => {
              let st = "text-align:left;";
              if (VS.answered) {
                if (o.ok) st += "border-color:var(--ok);background:rgba(16,185,129,.18);color:#fff;";
                else if (VS.answered.picked === oi) st += "border-color:var(--bad);background:rgba(239,68,68,.16);color:#F87171;";
              }
              return `<button type="button" class="ghost" style="${st}" data-vqopt="${oi}" ${VS.answered ? "disabled" : ""}><b>${String.fromCharCode(65 + oi)}.</b> ${esc(o.ru)}</button>`;
            }).join("")}
          </div>
          ${VS.answered ? `<button type="button" id="vDrillNext" style="margin-top:10px">${VS.idx + 1 === VS.queue.length ? "Итоги →" : "Дальше →"}</button>` : ""}
        </div>`;
      } else if (VS.sub === "type") {
        const maskedCtx = cur.ctx ? cur.ctx.replace(new RegExp(cur.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig"), "_____") : "";
        const hint = cur.en.length > 2 ? cur.en[0] + "·".repeat(Math.min(8, cur.en.length - 1)) : cur.en[0] + "·";
        body = `<div class="qbox" style="padding:22px 18px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <span class="sub">Слово ${VS.idx + 1} из ${VS.queue.length} · подсказка: <code>${esc(hint)}</code></span>
            ${dotsHtml(cur.box)}
          </div>
          <div style="font-size:22px;font-weight:700;color:var(--gold);margin-bottom:6px">${esc(cur.ru)}</div>
          ${maskedCtx ? `<div class="sub" style="font-style:italic;margin-bottom:14px">«${esc(maskedCtx)}»</div>` : ""}
          <div class="row" style="gap:8px">
            <input id="vTypeIn" autocomplete="off" spellcheck="false" placeholder="Напиши по-английски…" style="flex:1;max-width:340px" ${VS.answered ? `value="${esc(VS.answered.text)}" disabled` : ""}>
            ${!VS.answered ? `<button type="button" id="vTypeCheck">Проверить</button>` : ""}
          </div>
          ${VS.answered ? `
            <div class="res ${VS.answered.ok ? "ok" : "bad"}" style="margin-top:12px">
              <b>${VS.answered.ok ? "Верно ✓" : "Правильно: " + esc(cur.en)}</b>
              <button type="button" class="sm ghost" id="vCardSpeak" style="margin-left:8px">🔊</button>
            </div>
            <button type="button" id="vDrillNext" style="margin-top:10px">${VS.idx + 1 === VS.queue.length ? "Итоги →" : "Дальше →"}</button>` : ""}
        </div>`;
      }
    }

    return `<div class="card">
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:12px">
        <div>
          <h2 style="margin:0">🔖 Личный словарь и повторение</h2>
          <div class="sub">Интервальное повторение (Leitner: 1 → 3 → 7 → 14 → 30 дней) · синхронизируется между ПК и Pixel.</div>
        </div>
        <div class="row" style="gap:6px">
          <span class="pill p-acc">Всего: ${all.length}</span>
          ${due.length ? `<span class="pill" style="background:rgba(245,196,81,.2);color:var(--gold);border:1px solid var(--gold-border)">Повторить: ${due.length}</span>` : `<span class="pill p-ok">На сегодня: 0 ✓</span>`}
          <span class="pill p-ok">Выучено: ${learned.length}</span>
        </div>
      </div>
      <div class="row" style="gap:6px;margin-bottom:14px">
        ${subTabs.map(([k, l]) => `<button type="button" class="sm ${VS.sub === k ? "" : "ghost"}" data-vsub="${k}">${l}</button>`).join("")}
      </div>
      ${body}
    </div>`;
  }

  function wireVocab(rerender) {
    document.querySelectorAll("[data-vsub]").forEach((b) => {
      b.onclick = () => {
        const m = b.dataset.vsub;
        if (m === "list") { VS.sub = "list"; rerender(); }
        else { startDrill(m, false); rerender(); }
      };
    });
    const da = document.getElementById("vDrillAll");
    if (da) da.onclick = () => { startDrill(VS.sub, true); rerender(); };

    // Ручное добавление
    const trBtn = document.getElementById("vAddTrBtn");
    if (trBtn) trBtn.onclick = async () => {
      const en = (document.getElementById("vAddEn") || {}).value || "";
      if (!en.trim()) return;
      trBtn.textContent = "⏳";
      const r = await lookupTranslation(en);
      trBtn.textContent = "🌐";
      const ri = document.getElementById("vAddRu");
      if (ri && r.ru) ri.value = r.ru;
    };
    const saveNew = async () => {
      const enIn = document.getElementById("vAddEn");
      const ruIn = document.getElementById("vAddRu");
      if (!enIn) return;
      const en = normEn(enIn.value);
      if (!en) return;
      let ru = ruIn ? ruIn.value.trim() : "";
      let meta = {};
      if (!ru) {
        meta = await lookupTranslation(en);
        ru = meta.ru || "";
      }
      upsertWord({ en, ru: ru || "(без перевода)", ipa: meta.ipa, pos: meta.pos, audio: meta.audio, src: "вручную" });
      rerender();
    };
    const sb = document.getElementById("vAddSaveBtn");
    if (sb) sb.onclick = saveNew;
    const ae = document.getElementById("vAddEn");
    if (ae) ae.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); saveNew(); } };
    const ar = document.getElementById("vAddRu");
    if (ar) ar.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); saveNew(); } };

    // Поиск и фильтры
    const sr = document.getElementById("vSearch");
    if (sr) sr.oninput = () => { VS.q = sr.value; rerender(); const s2 = document.getElementById("vSearch"); if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); } };
    document.querySelectorAll("[data-vfilt]").forEach((b) => { b.onclick = () => { VS.filter = b.dataset.vfilt; rerender(); }; });

    // Список: озвучка, правка, удаление
    document.querySelectorAll("[data-vspeak]").forEach((b) => {
      b.onclick = () => {
        const it = activeItems().find((x) => x.id === b.dataset.vspeak);
        if (it) speakWord(it.en, it.audio);
      };
    });
    document.querySelectorAll("[data-vedit]").forEach((b) => { b.onclick = () => { VS.editingId = b.dataset.vedit; rerender(); }; });
    const ec = document.getElementById("vEditCancel");
    if (ec) ec.onclick = () => { VS.editingId = null; rerender(); };
    document.querySelectorAll("[data-veditsave]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.veditsave;
        const raw = readVocabRaw();
        const i = raw.findIndex((x) => x && x.id === id);
        if (i >= 0) {
          raw[i] = Object.assign({}, raw[i], {
            en: normEn((document.getElementById("vEditEn") || {}).value || raw[i].en),
            ru: ((document.getElementById("vEditRu") || {}).value || raw[i].ru).trim(),
            updatedAt: Date.now(),
          });
          writeVocabRaw(raw);
        }
        VS.editingId = null;
        rerender();
      };
    });
    document.querySelectorAll("[data-vdel]").forEach((b) => { b.onclick = () => { removeWord(b.dataset.vdel); rerender(); }; });

    // Тренажёры
    const cs = document.getElementById("vCardSpeak");
    if (cs) cs.onclick = () => { const cur = currentDrillItem(); if (cur) speakWord(cur.en, cur.audio); };
    const fl = document.getElementById("vCardFlip");
    if (fl) fl.onclick = () => { VS.flipped = true; rerender(); };
    document.querySelectorAll("[data-vgrade]").forEach((b) => {
      b.onclick = () => {
        const cur = currentDrillItem();
        if (!cur) return;
        const g = b.dataset.vgrade;
        gradeWord(cur.id, g);
        VS.sessionTotal++;
        if (g !== "again") VS.sessionOk++;
        VS.idx++;
        VS.flipped = false;
        rerender();
      };
    });
    document.querySelectorAll("[data-vqopt]").forEach((b) => {
      b.onclick = () => {
        if (VS.answered) return;
        const cur = currentDrillItem();
        if (!cur) return;
        const oi = Number(b.dataset.vqopt);
        const opt = VS.quizOpts[oi];
        const ok = !!(opt && opt.ok);
        VS.answered = { ok, picked: oi };
        gradeWord(cur.id, ok ? "good" : "again");
        VS.sessionTotal++;
        if (ok) VS.sessionOk++;
        rerender();
      };
    });
    const checkType = () => {
      if (VS.answered) return;
      const cur = currentDrillItem();
      const inp = document.getElementById("vTypeIn");
      if (!cur || !inp) return;
      const val = inp.value.trim();
      if (!val) return;
      const ok = normKey(val) === normKey(cur.en);
      VS.answered = { ok, text: val };
      gradeWord(cur.id, ok ? "good" : "again");
      VS.sessionTotal++;
      if (ok) VS.sessionOk++;
      rerender();
    };
    const tc = document.getElementById("vTypeCheck");
    if (tc) tc.onclick = checkType;
    const ti = document.getElementById("vTypeIn");
    if (ti && !VS.answered) {
      setTimeout(() => ti.focus(), 30);
      ti.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); checkType(); } };
    }
    const dn = document.getElementById("vDrillNext");
    if (dn) dn.onclick = () => {
      VS.idx++;
      VS.answered = null;
      prepQuizOpts();
      rerender();
    };
  }

  return {
    init,
    viewVocab,
    wireVocab,
    wrapWords,
    lookupTranslation,
    upsertWord,
    removeWord,
    dueCount,
    totalCount,
    invalidateCache,
    setOnChanged: (fn) => { _onChanged = fn; },
    hidePopover,
  };
})();
