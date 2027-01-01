/* TOEFL_STUDIOS.js — 4 интерактивные студии для TOEFL Lab:
   1. Listening Studio (4 официальных типа 2026: Choose a Response, Announcements, Multi-Voice Conversations, Academic Talks)
   2. Reading Studio (3 официальных типа 2026: Complete the Words C-Test, Read in Daily Life, Academic Passages)
   3. Grammar & Tenses Lab (все 12 времён + 12 ключевых конструкций TOEFL с мини-квизами и озвучкой)
   4. Phrasebank (поиск, категории, 1-клик озвучка носителем и копирование)
*/
window.ETS_STUDIOS = (function () {
  "use strict";

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* Оборачивает английские слова в кликабельные .vw для мгновенного перевода и сохранения в словарь */
  function wrapEn(s) {
    return window.ETS_VOCAB && typeof window.ETS_VOCAB.wrapWords === "function"
      ? window.ETS_VOCAB.wrapWords(s)
      : esc(s);
  }

  let AUDIO_PLAYER = null;
  const TTS_CACHE = {};

  async function speakNeural(text, voice, rate, statusEl) {
    if (AUDIO_PLAYER) {
      try {
        AUDIO_PLAYER.pause();
        AUDIO_PLAYER.currentTime = 0;
      } catch (e) {}
      AUDIO_PLAYER = null;
    }
    const key = `${voice || "en-US-AriaNeural"}|${rate || "-4%"}|${text}`;
    if (TTS_CACHE[key]) {
      const a = new Audio(TTS_CACHE[key]);
      AUDIO_PLAYER = a;
      a.play().catch(() => {});
      return;
    }
    const st = window.ETS_AI ? window.ETS_AI.getStatus() : {};
    if (st.server && st.edge_tts) {
      if (statusEl) statusEl.textContent = "Генерация голоса носителя…";
      try {
        const base = window.ETS_AI.loadCfg().serverUrl.replace(/\/$/, "");
        const ctrl = new AbortController();
        // Длинные академические лекции синтезируются до 8–12 с — даём запас 20 с вместо 6.5 с
        const tm = setTimeout(() => ctrl.abort(), 20000);
        const r = await fetch(base + "/api/tts", {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, voice: voice || "en-US-AriaNeural", rate: rate || "-4%" }),
        });
        clearTimeout(tm);
        if (r.ok) {
          const url = URL.createObjectURL(await r.blob());
          TTS_CACHE[key] = url;
          const a = new Audio(url);
          AUDIO_PLAYER = a;
          if (statusEl) statusEl.textContent = "Воспроизведение (Neural Native Voice)";
          a.onended = () => {
            if (statusEl) statusEl.textContent = "Прослушано ✓";
          };
          a.play();
          return;
        }
      } catch (e) {}
    }
    // Запасной вариант (офлайн)
    if ("speechSynthesis" in window) {
      if (statusEl) statusEl.textContent = "Офлайн-синтез (для живого голоса запусти Start-TOEFL-Lab.bat)";
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.95;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    }
  }

  /* =========================================================================
     1. LISTENING STUDIO
     ========================================================================= */
  function logStudio(kind, id, score) {
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      const arr = Array.isArray(lab.studioLog) ? lab.studioLog : [];
      const day = new Date().toDateString();
      const index = arr.findIndex(x=>x && x.kind===kind && x.id===String(id) && new Date(x.ts||0).toDateString()===day);
      const now=Date.now();
      const record = {kind,id:String(id),ts:index<0?now:arr[index].ts,updatedAt:now,...(score || {})};
      if(index<0) arr.push(record);
      else if(score) arr[index] = record;
      lab.studioLog = arr.slice(-2500);
      // Постоянно фиксируем завершённые/пропущенные ID в lab.seenIds, чтобы длинная история никогда не вызывала повторов
      const baseKind = String(kind || "").replace(/^seen_/, "");
      if (baseKind && id !== undefined && id !== null && (!score || score.complete !== false)) {
        lab.seenIds = (lab.seenIds && typeof lab.seenIds === "object") ? lab.seenIds : {};
        const prev = Array.isArray(lab.seenIds[baseKind]) ? lab.seenIds[baseKind] : [];
        if (!prev.includes(String(id))) {
          prev.push(String(id));
          lab.seenIds[baseKind] = prev;
        }
      }
      localStorage.setItem("toefl_lab_v1", JSON.stringify(lab));
    } catch (e) {}
  }

  function getDoneIdSet(kind) {
    const out = new Set();
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      const perm = lab.seenIds && Array.isArray(lab.seenIds[kind]) ? lab.seenIds[kind] : [];
      perm.forEach((id) => out.add(String(id)));
      const log = Array.isArray(lab.studioLog) ? lab.studioLog : [];
      for (const row of log) {
        if (!row || row.id === undefined) continue;
        if (row.kind === kind && row.complete !== false) out.add(String(row.id));
        if (row.kind === "seen_" + kind) out.add(String(row.id));
      }
    } catch (e) {}
    return out;
  }

  const isNeutralStudioItem = (item) => !/\b(?:robot\w*|3\s*[-–]?\s*d\b|three[- ]d\b|computer vision|fishing reels?|pneumatic|feedback loops?|oscilloscope|soldering|servo|pcb|lipo|filament|breadboard|technopark|ICYS|BERETS|raspberry pi|actuator|microcontroller|arduino)\b/i.test(
    [item.title, item.text, item.prompt, item.script, ...(item.turns || []).map((t) => t.text)].join(" ")
  );

  function countFreshStudio(type, mode) {
    const bank = (window.ETS_MEGA?.[type]?.[mode] || []).filter(isNeutralStudioItem);
    const kind = (type === "reading" ? "read_" : "list_") + mode;
    const seen = getDoneIdSet(kind);
    const done = bank.filter((it) => seen.has(String(it.id))).length;
    return { total: bank.length, done, fresh: Math.max(0, bank.length - done) };
  }
  function choiceFeedback(question,picked){
    if(picked===null || picked===undefined) return "";
    const ok=picked===question.ans;
    return `<div class="res ${ok?"ok":"bad"}" role="status"><b>${ok?"Верно":"Правильный ответ"}</b>
      <div>${esc(question.options[question.ans])}</div>${question.why?`<p>${esc(question.why)}</p>`:""}</div>`;
  }

  function recordPracticeChoices(kind,item,questions,picks){
    const items=questions.flatMap((question,index)=>picks[index]!==undefined?
      [{index,ok:question.ans===picks[index],given:picks[index],answer:question.ans}]:[]);
    const today=new Date().toDateString();
    const log=JSON.parse(localStorage.getItem("toefl_lab_v1")||"{}").studioLog||[];
    const previous=log.find(row=>row.kind===kind && row.id===String(item.id) && new Date(row.ts).toDateString()===today);
    if(previous && previous.complete!==false && !previous.items) return;
    const merged=new Map((previous?.items||[]).map(answer=>[answer.index,answer]));
    items.forEach(answer=>{ if(!merged.has(answer.index)) merged.set(answer.index,answer); });
    const saved=[...merged.values()];
    const corr=saved.filter(answer=>answer.ok).length;
    const mx=saved.length;
    const secCode = String(kind || "").startsWith("read_") ? "R" : (String(kind || "").startsWith("list_") ? "L" : undefined);
    const b6=window.ETS_CHECK && ETS_CHECK.practiceBand ? ETS_CHECK.practiceBand(corr, mx, secCode) : null;
    logStudio(kind,item.id,{correct:corr,max:mx,band6:b6,
      complete:saved.length===questions.length,items:saved});
    window.ETS_REFRESH_BANNER?.();
    if(saved.length===questions.length) window.ETS_ON_SCORE_UPDATED?.();
  }
  const LS_STATE_KEY = "toefl_ls_state_v1";
  const LS = { mode: "choose", idx: 0, attempt: null, hideTime: false, notes: {}, notesId: null };
  (function loadLsState() {
    try {
      const saved = JSON.parse(localStorage.getItem(LS_STATE_KEY) || "null");
      if (!saved || Date.now() - (saved.ts || 0) > 12 * 3600 * 1000) return;
      if (saved.mode) LS.mode = saved.mode;
      if (Number.isInteger(saved.idx)) LS.idx = saved.idx;
      if (typeof saved.hideTime === "boolean") LS.hideTime = saved.hideTime;
      if (saved.notes && typeof saved.notes === "object") LS.notes = saved.notes;
      if (saved.notesId !== undefined) LS.notesId = saved.notesId;
      if (saved.attempt && saved.attempt.id) {
        const stg = saved.attempt.stage === "playing" ? "ready" : (saved.attempt.stage || "ready");
        LS.attempt = {
          id: saved.attempt.id,
          stage: stg,
          answers: Array.isArray(saved.attempt.answers) ? saved.attempt.answers : [],
          selected: Number.isInteger(saved.attempt.selected) ? saved.attempt.selected : null,
          qStartedAt: saved.attempt.qStartedAt || 0,
        };
      }
    } catch (_) {}
  })();
  function saveLsState() {
    try {
      const att = LS.attempt ? {
        id: LS.attempt.id,
        stage: LS.attempt.stage === "playing" ? "ready" : LS.attempt.stage,
        answers: Array.isArray(LS.attempt.answers) ? LS.attempt.answers : [],
        selected: Number.isInteger(LS.attempt.selected) ? LS.attempt.selected : null,
        qStartedAt: LS.attempt.qStartedAt || 0,
      } : null;
      localStorage.setItem(LS_STATE_KEY, JSON.stringify({
        mode: LS.mode, idx: LS.idx, hideTime: !!LS.hideTime,
        notes: LS.notes || {}, notesId: LS.notesId || null,
        attempt: att, ts: Date.now(),
      }));
    } catch (_) {}
  }
  function unseenStudioIndex(type, mode, current=-1){
    const bank = window.ETS_MEGA?.[type]?.[mode] || [];
    if(!bank.length) return -1;
    let log=[];
    try{ log=JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}").studioLog || []; }catch(e){}
    const kind=(type==="reading"?"read_":"list_")+mode;
    const isNeutral = isNeutralStudioItem;
    const relevant = log.filter(row=>row && (row.kind===kind || row.kind==="seen_"+kind));
    const seen = getDoneIdSet(kind);
    const prompt = item=>[item.text,item.prompt,item.script,...(item.turns||[]).map(turn=>turn.text)].join(" ").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
    const seenPrompts = new Set(bank.filter((item,index)=>seen.has(String(item.id)) || current===index).map(prompt));
    // 1. Сначала строго незнакомое задание (не встречалось раньше)
    const freshIdx = bank.findIndex((item,index)=>index!==current && !seen.has(String(item.id)) && !seenPrompts.has(prompt(item)) && isNeutral(item));
    if(freshIdx >= 0) return freshIdx;
    // 2. Умный повтор: если все тексты в банке уже были, НИКОГДА не выкидываем назад на «Сегодня» — берём самый давний/слабый (желательно не сегодняшнего дня!)
    const now = new Date();
    const todayStr = now.toDateString();
    const lastTs = new Map();
    const lastAcc = new Map();
    const doneToday = new Set();
    for(const row of relevant){
      const id = String(row.id);
      const ts = Number(row.ts || 0);
      if(ts >= (lastTs.get(id) || 0)) lastTs.set(id, ts);
      if(new Date(ts).toDateString() === todayStr) doneToday.add(id);
      if(row.kind === kind && Number(row.max) > 0){
        lastAcc.set(id, Number(row.correct || 0) / Number(row.max));
      }
    }
    const candidates = bank.map((item, idx) => ({ item, idx, id: String(item.id) }))
      .filter(({ item, idx }) => idx !== current && isNeutral(item));
    if(!candidates.length) return bank.length > 1 ? ((current + 1) % bank.length) : 0;
    const notToday = candidates.filter(c => !doneToday.has(c.id));
    const pool = notToday.length ? notToday : candidates;
    pool.sort((a, b) => ((lastAcc.get(a.id) ?? 1) - (lastAcc.get(b.id) ?? 1)) || ((lastTs.get(a.id) || 0) - (lastTs.get(b.id) || 0)));
    return pool[0].idx;
  }

  function nextUnseen(type, mode, current, reset, button){
    const index=unseenStudioIndex(type,mode,current);
    if(index>=0){ reset(index); return; }
    reset(0);
  }

  /* Официальная фотореалистичная карточка спикера TOEFL iBT 2026 (1-в-1 как ETS Overview pp. 9–10) */
  function speakerCardHtml(mode, isPlaying, compact) {
    const meta = {
      choose: { icon: "🎧", role: "Campus Speaker", sub: "Choose the best response" },
      announcements: { icon: "📢", role: "Campus Radio", sub: "University Announcement" },
      conversations: { icon: "🗣️", role: "Two Speakers", sub: "Campus Conversation" },
      talks: { icon: "🎓", role: "Professor", sub: "Academic Micro-Lecture" },
    }[mode] || { icon: "🎧", role: "Speaker", sub: "TOEFL Listening" };
    if (window.ETS_SPEAKING_SCENES && window.ETS_SPEAKING_SCENES.renderListeningPortrait) {
      return `<div class="ets-speaker-photo-card ${compact ? "compact" : ""} ${isPlaying ? "playing" : ""}">
        ${window.ETS_SPEAKING_SCENES.renderListeningPortrait(mode, isPlaying)}
        <div class="ets-speaker-meta">
          <b>${meta.role}</b>
          <span>${isPlaying ? "● Audio playing (1×)" : meta.sub}</span>
        </div>
      </div>`;
    }
    return `<div class="ets-speaker-box ${compact ? "compact" : ""} ${isPlaying ? "playing" : ""}">
      <div style="font-size:${compact ? "42px" : "52px"};line-height:1">${meta.icon}</div>
      <div style="font-weight:800;font-size:14px;color:var(--ink)">${meta.role}</div>
      <div style="font-size:11.5px;color:var(--mut)">${meta.sub}</div>
      ${isPlaying ? `<div class="ets-playing-badge"><span class="ets-playing-dot"></span>Playing</div>` : ""}
    </div>`;
  }

  function progressDotsHtml(total, currentIdx, doneCount) {
    const n = Math.min(12, Math.max(1, total));
    return `<div class="ets-dots">${Array.from({ length: n }, (_, i) => {
      const cls = i < doneCount ? "done" : (i === currentIdx ? "cur" : "");
      return `<span class="ets-dot ${cls}"></span>`;
    }).join("")}</div>`;
  }

  function viewListening() {
    const bank = window.ETS_MEGA?.listening;
    if (!bank) return '<div class="card">Банк Listening не загружен.</div>';
    const modes = {choose:"Choose a Response", announcements:"Announcements", conversations:"Conversations", talks:"Academic Talks"};
    const list = bank[LS.mode];
    const doneSet = getDoneIdSet("list_" + LS.mode);
    const freshStat = countFreshStudio("listening", LS.mode);
    // Если текущая запись уже пройдена и мы не в процессе ответов/разбора, а в банке есть новые — автопереход на новую!
    let curCand = list[LS.idx % list.length];
    if (curCand && doneSet.has(String(curCand.id)) && freshStat.fresh > 0 && (!LS.attempt || LS.attempt.stage === "ready")) {
      const nextIdx = unseenStudioIndex("listening", LS.mode, -1);
      if (nextIdx >= 0) { LS.idx = nextIdx; LS.attempt = null; saveLsState(); }
    }
    const item = list[LS.idx % list.length];
    const short = LS.mode === "choose";
    const questions = short ? [item] : item.questions;
    if (LS.attempt?.id !== item.id) LS.attempt = {id:item.id, stage:"ready", answers:[], selected:null};
    const run = LS.attempt;
    const q = questions[run.answers.length];
    const answers = q?.options.map((answer,i)=>{
      // Как на реальном TOEFL Listening: правильный ответ и разбор НЕ раскрываются между вопросами (нет утечки подсказок на Q2–Q4!)
      const isPicked = run.selected === i;
      const cls = isPicked ? "picked" : "";
      const badge = String.fromCharCode(65+i);
      return `<button type="button" class="ets-opt ${cls}" data-listening-choice="${i}">
        <span class="ets-radio">${badge}</span>
        <span style="flex:1">${esc(answer)}</span>
      </button>`;
    }).join("");
    const transcript = short ? item.prompt : item.turns ? item.turns.map(turn=>turn.text).join("\n") : item.script;
    const LIST_HACKS = {
      choose: "Лови НАМЕРЕНИЕ говорящего (просьба / отказ / уточнение), а не слова! Вариант, повторяющий слово из аудио — почти всегда ловушка Echo Trap. Правильный ответ часто косвенный.",
      announcements: "Схема 4 колонок (заполняй ниже прямо во время аудио!): [1. Было → Стало] [2. Где/Когда] [3. Обязательно (!)] [4. Причина (due to / because)]. Лови подмену старого времени на новое!",
      conversations: "Следи за разворотом после «but / actually / instead» — первый предложенный вариант почти всегда меняют. Вопрос «what will they do next» = последнее решение в конце.",
      talks: "Первые 10 сек = ТЕМА (запиши 2–3 слова). Лови 3 триггера: «for example» (какую мысль доказывает?), «however / yet» (ограничение!), финал (осторожный вывод: suggests / may)."
    };
    const NOTE_FIELDS = {
      announcements: [["was","Было → Стало (время/место)"],["where","Когда / Где"],["must","Обязательно сделать (!)"],["why","Причина (due to / because)"]],
      conversations: [["goal","Кто чего хочет"],["issue","Что мешает (but / problem)"],["deal","О чём договорились в итоге"]],
      talks: [["topic","Тема (первые 10 сек)"],["cause","Причина → Следствие"],["ex","Пример (ex:) и ЗАЧЕМ он"],["turn","Поворот (However / Вывод)"]]
    };
    const nFields = NOTE_FIELDS[LS.mode] || null;
    if (!LS.notes || LS.notesId !== item.id) { LS.notes = {}; LS.notesId = item.id; }
    const notePadHtml = (nFields && run.stage !== "done") ? `<div class="qbox" style="margin:12px 0 0;padding:10px 12px;border-color:var(--gold-border);background:var(--gold-soft)">
      <div class="sub" style="color:var(--gold);font-weight:700;margin-bottom:5px">🖊 Home Edition: пиши на своей маркерной доске или листе в прозрачном файле (экранного блокнота на TOEFL НЕТ!):</div>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:6px">${nFields.map(([, ph], i) => `<span class="pill" style="font-size:11.5px;background:var(--bg-card);border:1px solid var(--line-strong);color:var(--ink)">${i + 1}. ${esc(ph)}</span>`).join("")}</div>
      <details style="margin-top:4px"><summary class="sub" style="cursor:pointer;font-size:12px">Открыть экранный черновик (только если тренируешься в дороге без доски)</summary>
        <div class="grid g2" style="gap:6px;margin-top:6px">
          ${nFields.map(([fk, ph]) => `<input type="text" data-lsnote="${fk}" value="${esc(LS.notes[fk] || "")}" placeholder="${esc(ph)}" autocomplete="off" style="padding:7px 9px;font-size:13px;background:var(--bg-card);border:1px solid var(--line-strong);border-radius:8px;color:var(--ink)">`).join("")}
        </div>
      </details>
    </div>` : "";
    const highlightSignals = (txt) => wrapEn(txt).replace(/\b(however|therefore|instead|actually|due to|because of|for example|for instance|moved to|rescheduled|required to|no longer|as a result|although|nevertheless|except)\b/gi, (m) => `<mark style="background:var(--warn-bg);color:var(--warn-ink);padding:0 4px;border-radius:4px;font-weight:700">${m}</mark>`);
    const qLabel = run.stage === "questions"
      ? `Question ${run.answers.length + 1} of ${questions.length}`
      : (run.stage === "done" ? `Completed · ${questions.length}/${questions.length}` : `${questions.length} ${questions.length === 1 ? "question" : "questions"}`);
    const gateText = {
      choose: "Listen to the prompt to see the response choices.",
      announcements: "Listen to the announcement to see the questions.",
      conversations: "Listen to the conversation to see the questions.",
      talks: "Listen to the academic talk to see the questions.",
    }[LS.mode] || "Listen to the audio to see the questions.";

    return `<div class="card">
      <div class="ets-bar">
        <div class="ets-bar-left">
          <span class="ets-bar-sec">Listening · ${esc(modes[LS.mode])}</span>
          <span class="ets-bar-q">${qLabel}</span>
        </div>
        <div class="ets-bar-right">
          ${run.stage === "playing" ? `<span class="ets-bar-clock hidden-time" title="Как на реальном TOEFL Listening: во время звучания аудио таймер стоит на паузе">⏸ Пауза (аудио)</span>` : ""}
          ${run.stage === "questions" ? `<span class="ets-bar-clock ${LS.hideTime ? "hidden-time" : ""}" id="lsQClock">${LS.hideTime ? "Hidden" : (short ? "0:15" : "0:30")}</span>
            <button type="button" class="ets-bar-btn" id="lsHideTime">${LS.hideTime ? "Show Time" : "Hide Time"}</button>
            <button type="button" class="ets-bar-btn primary" id="lsBarNext" ${run.selected===null?"disabled":""}>${run.answers.length+1===questions.length?"Finish":"Next →"}</button>` : ""}
        </div>
      </div>
      ${run.stage === "questions" && window.ETS_PACER ? window.ETS_PACER.shell("lsPacer", `⏱ Темпометр Listening: цель ${short ? "≤ 11 с" : "≤ 20 с"} на вопрос`) : ""}

      <div class="row" style="justify-content:space-between;margin-bottom:10px;gap:8px;flex-wrap:wrap">
        <div class="row" style="gap:6px">${Object.entries(modes).map(([mode,label])=>`<button class="sm ${LS.mode===mode?"":"ghost"}" data-lsmode="${mode}">${label}</button>`).join("")}</div>
        <div class="row" style="gap:6px;align-items:center">
          <span class="pill ${freshStat.fresh > 0 ? "p-ok" : "p-warn"}" style="font-size:11.5px">Новых: ${freshStat.fresh} из ${freshStat.total}</span>
          <select id="lsPickItem" aria-label="Запись" style="width:auto;min-width:130px">${list.map((x,i)=>`<option value="${i}" ${i===LS.idx?"selected":""}>${doneSet.has(String(x.id))?"✓ ":""}${i+1}. ${esc(x.title || ("Запись "+(i+1)))}</option>`).join("")}</select>
          <button type="button" class="sm ghost" id="lsRand">Новое</button>
        </div>
      </div>

      <details style="margin:0 0 12px;padding:8px 12px;border-radius:10px;border:1px solid var(--gold-border);background:var(--gold-soft)">
        <summary style="cursor:pointer;font-weight:700;color:var(--gold);font-size:13px">⚡ Лайфхак этого задания (${esc(modes[LS.mode])})</summary>
        <div class="note" style="margin-top:6px;color:var(--ink);font-size:13px;line-height:1.55">${esc(LIST_HACKS[LS.mode] || "")}</div>
      </details>

      ${run.stage === "ready" || run.stage === "playing" ? `
        <div class="ets-listen-gate">
          ${speakerCardHtml(LS.mode, run.stage === "playing", false)}
          ${run.stage === "ready"
            ? `<button id="lsExamPlay" style="padding:10px 22px">▶︎ Play Audio (1 раз, как на TOEFL)</button>
               <div class="sub">${gateText}</div>`
            : `<div role="status" style="color:var(--gold);font-weight:700">🎧 ${gateText}</div>`}
          ${run.error ? '<p role="status" style="color:var(--bad-ink);margin:0">Звук недоступен. Проверь голос английского в настройках устройства.</p>' : ""}
        </div>
        ${notePadHtml}
      ` : ""}

      ${run.stage === "questions" ? `
        <div class="ets-split">
          <div>
            ${speakerCardHtml(LS.mode, false, true)}
            ${notePadHtml}
          </div>
          <div class="ets-qpanel">
            <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px">
              <span class="sub" style="font-weight:700">Question ${run.answers.length+1} / ${questions.length}</span>
              ${progressDotsHtml(questions.length, run.answers.length, run.answers.length)}
            </div>
            ${q.q ? `<div style="font-size:15.5px;font-weight:600;color:var(--ink);margin-bottom:12px;line-height:1.5">${esc(q.q)}</div>` : `<div style="font-size:15px;font-weight:600;color:var(--ink);margin-bottom:12px">Choose the best response:</div>`}
            <div class="metro-options" style="margin:0 0 12px">${answers}</div>
            <div class="row" style="justify-content:space-between;align-items:center;margin-top:12px">
              <span class="sub" style="font-size:12px">Как на TOEFL: назад вернуться нельзя · разбор откроется после последнего вопроса</span>
              <button id="lsExamNext" ${run.selected===null?"disabled":""}>${run.answers.length+1===questions.length?"Finish / Итог →":"Next →"}</button>
            </div>
          </div>
        </div>
      ` : ""}

      ${run.stage === "done" ? (() => {
        const lCorr = questions.filter((x,i)=>x.ans===run.answers[i]).length;
        const lBand = ETS_CHECK.practiceBand(lCorr, questions.length, "L");
        const secCard = window.ETS_SECTION_SCORE_CARD ? window.ETS_SECTION_SCORE_CARD("L", lBand, `${lCorr} из ${questions.length}`) : `<b>${ETS_CHECK.formatPracticeBand(lCorr, questions.length, "L")}</b>`;
        return `<div class="qbox">${secCard}
        ${questions.map((x,i)=>{
          const ok = x.ans === run.answers[i];
          const pickedTxt = Number.isInteger(run.answers[i]) && x.options[run.answers[i]] ? x.options[run.answers[i]] : "—";
          return `<div style="margin:8px 0;padding:8px 10px;border-radius:9px;border:1px solid ${ok?"var(--ok-border)":"var(--bad-border)"};background:${ok?"var(--ok-bg)":"var(--bad-bg)"}">
            <div style="font-weight:700;color:${ok?"var(--ok-ink)":"var(--bad-ink)"};font-size:13px">${i+1}. ${ok?"✓ Верно":"✕ Ошибка"}${x.q?` · ${esc(x.q)}`:""}</div>
            ${!ok?`<div style="font-size:13px;color:var(--bad-ink);margin-top:2px">Твой ответ: ${esc(pickedTxt)}</div>`:""}
            <div style="font-size:13px;color:var(--ink);margin-top:2px"><b>Верно:</b> ${esc(x.options[x.ans])}${x.why?` <span class="sub">— ${esc(x.why)}</span>`:""}</div>
          </div>`;
        }).join("")}
        <details open style="margin-top:10px"><summary style="cursor:pointer;font-weight:700;color:var(--gold)">📄 Расшифровка (триггеры подсвечены, клик по слову → Словарь)</summary>${window.ETS_VOCAB && ETS_VOCAB.legendHtml ? ETS_VOCAB.legendHtml() : ""}<div style="white-space:pre-wrap;margin-top:6px;line-height:1.8;color:var(--ink)">${highlightSignals(transcript)}</div></details>
        ${window.ETS_NEXT_ACTION ? window.ETS_NEXT_ACTION.renderCard("listening", LS.mode, LS.mode==="talks"?"следующая лекция":(LS.mode==="announcements"?"следующее объявление":"следующая запись"), "lsBigNext") : '<button id="lsBigNext" class="big-next-btn" style="margin-top:12px">▶︎ Продолжить дальше →</button>'}</div>`;
      })() : ""}
    </div>`;
  }

  function wireListening(rerender) {
    const bank = window.ETS_MEGA?.listening;
    if (!bank) return;
    const mode = LS.mode;
    const list = bank[mode];
    const item = list[LS.idx % list.length];
    const run = LS.attempt;
    const reset = index => {
      LS.attempt?.controller?.abort();
      LS.idx = index;
      LS.attempt = null;
      saveLsState();
      rerender();
      window.scrollTo(0, 0);
    };
    document.querySelectorAll("[data-lsmode]").forEach(button=>{
      button.onclick = ()=>{
        const mode=button.dataset.lsmode;
        const index=unseenStudioIndex("listening",mode);
        LS.mode=mode;
        reset(index >= 0 ? index : 0);
      };
    });
    const pick = document.getElementById("lsPickItem");
    if(pick) pick.onchange = e=>reset(Number(e.target.value));
    const lsRand = document.getElementById("lsRand");
    if(lsRand) lsRand.onclick = () => {
      if (item && item.id) logStudio("seen_list_" + LS.mode, item.id);
      nextUnseen("listening", LS.mode, LS.idx, reset, lsRand);
    };
    document.querySelectorAll("[data-lsnote]").forEach(inp=>{
      inp.oninput = ()=>{ LS.notes = LS.notes || {}; LS.notes[inp.dataset.lsnote] = inp.value; saveLsState(); };
    });
    const hideBtn = document.getElementById("lsHideTime");
    if(hideBtn) hideBtn.onclick = () => { LS.hideTime = !LS.hideTime; saveLsState(); rerender(); };
    const play = document.getElementById("lsExamPlay");
    if(play) play.onclick = async ()=>{
      run.controller = new AbortController();
      run.stage = "playing";
      run.error = false;
      rerender();
      const signal = run.controller.signal;
      try{
        if(item.turns){
          // Передаём реальный голос каждого спикера + паузу 450 мс и темп -2% (естественный темп ETS ~145 сл/мин)
          const fallbackVoices = ["en-US-AriaNeural", "en-US-ChristopherNeural"];
          for(const [i,turn] of item.turns.entries()){
            const voice = turn.voice || fallbackVoices[i % 2];
            const lang = voice.match(/^en-[A-Z]{2}/)?.[0] || (i%2 ? "en-GB" : "en-US");
            await window.ETS_PLAY_EXAM_PROMPT(turn.text,{voice,lang,rate:"-2%",signal});
            if(i < item.turns.length - 1 && !signal.aborted){
              await new Promise((res)=>{
                const t=setTimeout(res,450);
                signal.addEventListener("abort",()=>{clearTimeout(t);res();},{once:true});
              });
            }
          }
        }else{
          const voice = item.voice || undefined;
          const lang = voice?.match(/^en-[A-Z]{2}/)?.[0];
          await window.ETS_PLAY_EXAM_PROMPT(item.prompt || item.script,{voice,lang,rate:"-2%",signal});
        }
        if(signal.aborted) return;
        run.stage = "questions";
        run.qStartedAt = Date.now();
        logStudio("seen_list_"+mode,item.id);
        saveLsState();
      }catch{
        run.stage = "ready";
        run.error = !signal.aborted;
      }
      if(LS.attempt === run && document.getElementById("lsPickItem")) rerender();
    };
    document.querySelectorAll("[data-listening-choice]").forEach(button=>{
      button.onclick = ()=>{
        run.selected=Number(button.dataset.listeningChoice);
        saveLsState();
        rerender();
      };
    });
    const doNext = () => {
      if(run.selected===null) return;
      run.answers.push(run.selected);
      run.selected = null;
      run.qStartedAt = Date.now();
      const qsAll = item.questions || [item];
      if(run.answers.length === qsAll.length){
        run.stage = "done";
        recordPracticeChoices("list_"+LS.mode, item, qsAll, run.answers);
      }
      saveLsState();
      rerender();
    };
    const next = document.getElementById("lsExamNext");
    if(next) next.onclick = doNext;
    const barNext = document.getElementById("lsBarNext");
    if(barNext) barNext.onclick = doNext;
    const lsClk = document.getElementById("lsQClock");
    if(lsClk && run.stage === "questions"){
      if(!run.qStartedAt) run.qStartedAt = Date.now();
      // Как на TOEFL 2026: Choose a Response = быстрый темп 15 с, Conversations/Announcements/Talks = 30 с (таймер идёт только после аудио!)
      const lsLimit = LS.mode === "choose" ? 15 : 30;
      const lsWarn = LS.mode === "choose" ? 5 : 8;
      const tickLs = () => {
        if(!lsClk.isConnected || run.stage !== "questions") return;
        const elapsedLs = Math.max(0, Math.floor((Date.now() - run.qStartedAt) / 1000));
        const left = Math.max(0, lsLimit - elapsedLs);
        if(LS.hideTime){
          lsClk.textContent = "Hidden";
          lsClk.className = "ets-bar-clock hidden-time";
        } else {
          lsClk.textContent = left > 0 ? "0:" + String(left).padStart(2, "0") : "0:00!";
          lsClk.className = "ets-bar-clock" + (left <= lsWarn ? " low" : "");
        }
        if(window.ETS_PACER) window.ETS_PACER.updateListeningQ("lsPacer", LS.mode, elapsedLs, lsLimit);
        if(left > 0) setTimeout(tickLs, 250);
      };
      tickLs();
    }
    const nextItem = document.getElementById("lsBigNext");
    if(nextItem){
      if(window.ETS_NEXT_ACTION){
        window.ETS_NEXT_ACTION.wire("lsBigNext", "listening", LS.mode, (btn)=>nextUnseen("listening",LS.mode,LS.idx,reset,btn));
      } else {
        nextItem.onclick = ()=>nextUnseen("listening",LS.mode,LS.idx,reset,nextItem);
      }
    }
  }
  /* =========================================================================
     2. READING STUDIO (Complete the Words C-Test + Daily Life + Academic)
     ========================================================================= */
  const RS_STATE_KEY = "toefl_rs_state_v2";
  // По умолчанию showVocab = false (чистый режим реального TOEFL без подсветки слов; словарь автоматически открывается ПОСЛЕ Submit!)
  const RS = { question:0, submitted:null, mode: "ctw", idx: 0, picked: {}, ctwChecked: false, ctwDrafts: {}, showVocab: false, hideTime: false, activeMs: 0, qActiveMs: 0, timerFor: "", qTimerFor: "", ctwActiveMs: 0, ctwTimerFor: "" };
  (function loadRsState() {
    try {
      const saved = JSON.parse(localStorage.getItem(RS_STATE_KEY) || "null");
      if (!saved || Date.now() - (saved.ts || 0) > 12 * 3600 * 1000) return;
      if (saved.mode) RS.mode = saved.mode;
      if (Number.isInteger(saved.idx)) RS.idx = saved.idx;
      if (Number.isInteger(saved.question)) RS.question = saved.question;
      if (saved.submitted !== undefined) RS.submitted = saved.submitted;
      if (saved.picked && typeof saved.picked === "object") RS.picked = saved.picked;
      if (saved.ctwDrafts && typeof saved.ctwDrafts === "object") RS.ctwDrafts = saved.ctwDrafts;
      if (typeof saved.showVocab === "boolean") RS.showVocab = saved.showVocab;
      if (typeof saved.hideTime === "boolean") RS.hideTime = saved.hideTime;
      // Восстанавливаем накопленное активное время только если уже есть ответы (иначе новый чистый старт с 0:00!)
      const hasPicked = saved.picked && Object.keys(saved.picked).length > 0;
      if (hasPicked && Number.isFinite(saved.activeMs)) RS.activeMs = saved.activeMs;
      if (hasPicked && saved.timerFor) RS.timerFor = saved.timerFor;
    } catch (_) {}
  })();
  function saveRsState() {
    try {
      localStorage.setItem(RS_STATE_KEY, JSON.stringify({
        mode: RS.mode, idx: RS.idx, question: RS.question, submitted: RS.submitted,
        picked: RS.picked || {}, ctwDrafts: RS.ctwDrafts || {},
        showVocab: !!RS.showVocab, hideTime: !!RS.hideTime,
        activeMs: Math.max(0, Math.floor(RS.activeMs || 0)), timerFor: RS.timerFor || "",
        ts: Date.now(),
      }));
    } catch (_) {}
  }

  function detectDailyBadge(it) {
    const t = ((it.title || "") + " " + String(it.text || "").slice(0, 140)).toLowerCase();
    if (/subject:|dear |from:|to:/.test(t) || /email|mail/.test(t)) return "EMAIL";
    if (/schedule|timetable|hours|monday|friday|a\.m\.|p\.m\./.test(t)) return "SCHEDULE";
    if (/notice|closed|maintenance|parking|library|campus|policy|reminder/.test(t)) return "CAMPUS NOTICE";
    if (/menu|café|cafe|price|\$|ticket|event|festival|workshop/.test(t)) return "FLYER / INFO";
    return "DAILY LIFE TEXT";
  }

  function viewReading() {
    const R = window.ETS_MEGA && window.ETS_MEGA.reading;
    if (!R) return `<div class="card">Банк Reading не загружен.</div>`;
    const modes = [
      ["ctw", `Complete the Words (${R.ctw.length})`],
      ["daily", `Read in Daily Life (${R.daily.length})`],
      ["academic", `Academic Passages (${R.academic.length})`],
    ];
    const READ_HACKS = {
      ctw: "1) КАЖДАЯ ЯЧЕЙКА (_) = ровно 1 буква (как на реальном TOEFL 2026 и englishexam.net). Курсор сам прыгает в следующую букву! 2) 1-я целая фраза задаёт ТЕМУ и ВРЕМЯ. 3) Топ служебных слов: th[ey/at/is/eir/ere], wh[en/ich/ere/ether], be[cause/fore/tween], ho[wever], wi[th/thout]. 4) Часть речи по соседям: the/a + сущ. (-tion/-ment/-ity), глагол + наречие (-ly), have/be + V3 (-ed).",
      daily: "Читай ВОПРОС раньше текста! Правильный ответ почти всегда перефразирует текст другими словами (одинаковые слова — часто ловушка). Лови ограничители: NOT, ONLY, UNLESS, BY, STARTING.",
      academic: "1) Для main idea — 1-я и последняя фразы. 2) Для «Why does the author mention X?» — смотри предложение СРАЗУ ПЕРЕД примером. 3) Для inference — сохраняй осторожность (may/likely = да, always/only = ловушка)."
    };
    const readHackBox = `<details style="margin-bottom:12px;padding:8px 12px;border-radius:10px;border:1px solid var(--gold-border);background:var(--gold-soft)">
      <summary style="cursor:pointer;font-weight:700;color:var(--gold);font-size:13px">⚡ Лайфхак автопилота (${RS.mode==="ctw"?"Complete the Words · побуквенно":RS.mode==="daily"?"Read in Daily Life":"Academic Passage"})</summary>
      <div class="note" style="margin-top:6px;color:var(--ink);font-size:13px;line-height:1.55">${esc(READ_HACKS[RS.mode] || "")}</div>
    </details>`;
    let etsBarHtml = "";
    let body = "";
    const doneSet = getDoneIdSet("read_" + RS.mode);
    const freshStat = countFreshStudio("reading", RS.mode);
    const curList = R[RS.mode] || [];
    const curCand = curList[RS.idx % Math.max(1, curList.length)];
    // Если текущий текст Reading уже пройден и мы не на экране итогов и нет незавершённого черновика — сразу открываем новый!
    const hasActiveCtwDraft = RS.mode === "ctw" && curCand && RS.ctwDrafts && RS.ctwDrafts[curCand.id] && Object.values(RS.ctwDrafts[curCand.id]).some((v) => String(v || "").trim().length > 0);
    const hasActiveMcqPick = RS.mode !== "ctw" && curCand && (RS.submitted === curCand.id || (curCand.questions || []).some((_, i) => Number.isInteger(RS.picked[curCand.id + "-q" + i])));
    if (curCand && doneSet.has(String(curCand.id)) && freshStat.fresh > 0 && !hasActiveCtwDraft && !hasActiveMcqPick) {
      const nxt = unseenStudioIndex("reading", RS.mode, -1);
      if (nxt >= 0) { RS.idx = nxt; RS.question = 0; RS.submitted = null; RS.picked = {}; saveRsState(); }
    }
    if (RS.mode === "ctw") {
      const it = R.ctw[RS.idx % R.ctw.length];
      const savedDraft = (RS.ctwDrafts && RS.ctwDrafts[it.id]) || {};
      let bi = 0;
      const htmlText = String(it.text || "").replace(/([A-Za-z']*)\{([^}]+)\}|([^{}]+)/g, (m, pref, ans, plain) => {
        if (ans !== undefined) {
          const wIdx = bi++;
          const len = ans.length;
          const savedW = String(savedDraft[wIdx] || "");
          const cells = Array.from({ length: len }, (_, ci) =>
            `<input type="text" class="ctw-ch" data-cw="${wIdx}" data-ci="${ci}" value="${esc(savedW[ci] || "")}" maxlength="2" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="${esc(pref)} буква ${ci+1} из ${len}">`
          ).join("");
          return `<span class="ctw-word" data-ctw-word="${wIdx}" data-ctw-ans="${esc(ans)}" data-ctw-pref="${esc(pref)}"><span class="ctw-pref">${esc(pref)}</span>${cells}</span>`;
        }
        return esc(plain);
      });
      const ctwLimitSec = Math.max(120, bi * 18); // 10 пропусков = 3:00 (реалистичный темп модуля Reading TOEFL 2026)
      const ctwInitMm = Math.floor(ctwLimitSec / 60) + ":" + String(ctwLimitSec % 60).padStart(2, "0");
      etsBarHtml = `<div class="ets-bar">
        <div class="ets-bar-left">
          <span class="ets-bar-sec">Reading · Complete the Words</span>
          <span class="ets-bar-q">${bi} blanks</span>
        </div>
        <div class="ets-bar-right">
          <span class="ets-bar-clock ${RS.hideTime ? "hidden-time" : ""}" id="ctwClock">${RS.hideTime ? "Hidden" : ctwInitMm}</span>
          <button type="button" class="ets-bar-btn" id="rsHideTime">${RS.hideTime ? "Show Time" : "Hide Time"}</button>
          <button type="button" class="ets-bar-btn primary" id="ctwBarSubmit">Submit</button>
        </div>
      </div>`;
      body = `
        ${window.ETS_PACER ? window.ETS_PACER.shell("ctwPacer", "⏱ Темпометр C-Test: цель 2:30 (15 с/пропуск) + 30 с на проверку -s/-ed") : ""}
        ${readHackBox}
        <div class="row" style="justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;gap:8px">
          <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
            <span class="pill ${freshStat.fresh > 0 ? "p-ok" : "p-warn"}" style="font-size:11.5px">Новых: ${freshStat.fresh} из ${freshStat.total}</span>
            <select id="rsPick" style="width:auto">${R.ctw.map((x, i) => `<option value="${i}" ${i === RS.idx % R.ctw.length ? "selected" : ""}>${doneSet.has(String(x.id)) ? "✓ " : ""}${i + 1}. ${esc(x.title)}</option>`).join("")}</select>
            <button class="sm ghost" id="rsRand">Новое задание</button>
          </div>
          <span class="sub">Печатай по буквам — курсор сам переходит · <b>Backspace</b> назад · <b>Пробел/Tab</b> к следующему слову</span>
        </div>
        <p style="margin:0 0 10px;font-size:14px;color:var(--mut)">Fill in the missing letters in the paragraph.</p>
        <div class="ctw-passage">${htmlText}</div>
        <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:12px">
          <button class="sm" id="ctwCheck">Submit / Проверить все пропуски</button>
          <button class="sm ghost" id="ctwReveal" hidden>Показать правильные окончания</button>
          <span class="sub" id="ctwRes" style="font-weight:700;color:var(--ink)"></span>
        </div>
        <div id="ctwDiag" style="margin-top:12px"></div>`;
    } else {
      const list = R[RS.mode];
      const it = list[RS.idx % list.length];
      // Реалистичный общий лимит модуля ETS: Academic = 6:00 (5 вопр.) / 5:00 (4 вопр.), Daily = 3:00 (3 вопр.) / 2:30 (2 вопр.)
      const limitSec = RS.mode === "daily" ? Math.max(150, it.questions.length * 60) : Math.max(300, it.questions.length * 72);
      const showHl = RS.submitted === it.id || RS.showVocab;
      const initMm = Math.floor(limitSec / 60) + ":" + String(limitSec % 60).padStart(2, "0");
      const answeredCount = it.questions.filter((_, i) => Number.isInteger(RS.picked[it.id + "-q" + i])).length;
      const curQAnswered = Number.isInteger(RS.picked[it.id + "-q" + RS.question]);
      etsBarHtml = `<div class="ets-bar">
        <div class="ets-bar-left">
          <span class="ets-bar-sec">Reading · ${RS.mode === "daily" ? "Read in Daily Life" : "Academic Passage"}</span>
          <span class="ets-bar-q">${RS.submitted === it.id ? `Review · ${it.questions.length}/${it.questions.length}` : `Question ${RS.question + 1} of ${it.questions.length}`}</span>
        </div>
        <div class="ets-bar-right">
          <span class="ets-bar-clock ${RS.hideTime ? "hidden-time" : ""}" id="rsClock">${RS.hideTime ? "Hidden" : initMm}</span>
          <button type="button" class="ets-bar-btn" id="rsHideTime">${RS.hideTime ? "Show Time" : "Hide Time"}</button>
          ${RS.submitted !== it.id ? `
            <button type="button" class="ets-bar-btn" id="rsBarBack" ${RS.question===0?"disabled":""}>← Back</button>
            <button type="button" class="ets-bar-btn primary" id="rsBarNext" ${curQAnswered?"":"disabled"}>${RS.question===it.questions.length-1?"Finish":"Next →"}</button>
          ` : ""}
        </div>
      </div>`;

      const docBadge = RS.mode === "daily" ? detectDailyBadge(it) : "ACADEMIC PASSAGE";
      const renderQuestionCard = (q, qi) => {
        const qk = it.id + "-q" + qi;
        const pk = RS.picked[qk];
        // Как на реальном TOEFL Reading: ответы НЕ раскрываются посреди текста — можно свободно менять выбор и ходить Back/Next до Finish!
        const reviewed = RS.submitted === it.id;
        return `<div class="ets-qpanel" style="margin-bottom:12px" ${reviewed?"":"data-exam"}>
          <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px">
            <span class="sub" style="font-weight:700">Question ${qi + 1} / ${it.questions.length}</span>
            ${progressDotsHtml(it.questions.length, qi, answeredCount)}
          </div>
          <div style="font-weight:600;font-size:15.5px;color:var(--ink);margin-bottom:12px;line-height:1.5">${qi + 1}. ${reviewed ? wrapEn(q.q) : esc(q.q)}</div>
          <div class="metro-options" style="margin:0 0 10px">
            ${q.options.map((o, oi) => {
              const isOk = reviewed && oi === q.ans;
              const isBad = reviewed && oi === pk && oi !== q.ans;
              const isDim = reviewed && !isOk && !isBad;
              const cls = isOk ? "ok" : (isBad ? "bad" : (isDim ? "dim" : (oi === pk ? "picked" : "")));
              const radio = isOk ? "✓" : (isBad ? "✕" : String.fromCharCode(65 + oi));
              return `<button type="button" class="ets-opt ${cls}" data-rsq="${qk}" data-rsoi="${oi}" ${reviewed ? "disabled" : ""}>
                <span class="ets-radio">${radio}</span>
                <span style="flex:1">${esc(o)}</span>
              </button>`;
            }).join("")}
          </div>
          ${reviewed ? choiceFeedback(q, pk) : ""}
          ${RS.submitted !== it.id ? `<div class="row" style="justify-content:space-between;margin-top:12px">
            <button type="button" class="sm ghost" id="rsBack" ${RS.question===0?"disabled":""}>← Back</button>
            <button type="button" class="sm" id="rsAdvance" ${Number.isInteger(pk)?"":"disabled"}>${RS.question===it.questions.length-1?"Показать итог →":"Next →"}</button>
          </div>` : ""}
        </div>`;
      };

      const rightCol = RS.submitted === it.id
        ? (() => {
            const rCorr = it.questions.filter((q,i)=>q.ans===RS.picked[it.id+"-q"+i]).length;
            const rBand = ETS_CHECK.practiceBand(rCorr, it.questions.length, "R");
            const secCard = window.ETS_SECTION_SCORE_CARD ? window.ETS_SECTION_SCORE_CARD("R", rBand, `${rCorr} из ${it.questions.length}`) : `<b style="font-size:16px">Результат: ${ETS_CHECK.formatPracticeBand(rCorr,it.questions.length,"R")}</b>`;
            return `<div class="qbox" style="margin-bottom:12px;border-color:var(--ok-border)">
              ${secCard}
              ${window.ETS_NEXT_ACTION ? window.ETS_NEXT_ACTION.renderCard("reading", RS.mode, RS.mode==="academic"?"следующий академический текст":"следующий текст", "rsBigNext") : '<button id="rsBigNext" class="big-next-btn" style="margin-top:10px">▶︎ Продолжить дальше →</button>'}
            </div>` + it.questions.map((q, qi) => renderQuestionCard(q, qi)).join("");
          })()
        : renderQuestionCard(it.questions[RS.question], RS.question);

      body = `
        ${RS.submitted !== it.id && window.ETS_PACER ? window.ETS_PACER.shell("rsPacer", RS.mode === "daily" ? "⏱ Общий таймер TOEFL (3:00 на текст + вопросы · на Q1 заложено ~1:05 с чтением)" : "⏱ Общий таймер TOEFL (6:00 на весь текст + 5 вопросов · на Q1 заложено ~1:45 с чтением)") : ""}
        ${readHackBox}
        <div class="row" style="justify-content:space-between;margin-bottom:12px;flex-wrap:wrap;gap:8px">
          <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
            <span class="pill ${freshStat.fresh > 0 ? "p-ok" : "p-warn"}" style="font-size:11.5px">Новых: ${freshStat.fresh} из ${freshStat.total}</span>
            <select id="rsPick" style="width:auto">${list.map((x, i) => `<option value="${i}" ${i === RS.idx % list.length ? "selected" : ""}>${doneSet.has(String(x.id)) ? "✓ " : ""}${i + 1}. ${esc(x.title)}</option>`).join("")}</select>
            <button class="sm ghost" id="rsRand">Новое задание</button>
          </div>
          <button type="button" class="sm ${RS.showVocab ? "" : "ghost"}" id="rsToggleVocab" title="Подсвечивать сложные слова TOEFL">${RS.showVocab ? "🎨 Подсветка слов: ВКЛ" : "🎨 Режим экзамена (без подсветки)"}</button>
        </div>
        ${showHl && window.ETS_VOCAB && ETS_VOCAB.legendHtml ? ETS_VOCAB.legendHtml() : ""}
        <div class="ets-split">
          <div class="ets-doc" ${showHl ? "" : "data-exam"}>
            <div class="ets-doc-head">
              <span class="ets-doc-badge">${docBadge}</span>
              <span class="sub" style="font-weight:600">${esc(it.title || "")}</span>
            </div>
            <div style="white-space:pre-wrap">${showHl ? wrapEn(it.text) : esc(it.text)}</div>
          </div>
          <div>${rightCol}</div>
        </div>`;
    }

    return `<div class="card">
      ${etsBarHtml}
      <div class="row" style="margin-bottom:12px;gap:6px">
        ${modes.map(([k, lbl]) => `<button class="sm ${RS.mode === k ? "" : "ghost"}" data-rsmode="${k}">${lbl}</button>`).join("")}
      </div>
      ${body}
    </div>`;
  }

  function wireReading(rerender) {
    const current = ()=>window.ETS_MEGA.reading[RS.mode][RS.idx];
    const change = index=>{
      RS.idx=index; RS.question=0; RS.submitted=null; RS.picked={}; RS.timerFor=""; RS.qTimerFor=""; RS.activeMs=0; RS.qActiveMs=0; RS.ctwTimerFor=""; RS.ctwActiveMs=0;
      saveRsState();
      rerender();
      window.scrollTo(0, 0);
    };
    document.querySelectorAll("[data-rsmode]").forEach((b) => {
      b.onclick = () => {
        const mode=b.dataset.rsmode;
        const index=unseenStudioIndex("reading",mode);
        RS.mode=mode;
        change(index >= 0 ? index : 0);
      };
    });
    const pk = document.getElementById("rsPick");
    if (pk) pk.onchange = () => { change(Number(pk.value)); };
    const rrnd = document.getElementById("rsRand");
    if (rrnd){
      rrnd.textContent="Новое задание";
      rrnd.onclick=()=>{
        const cur = current();
        if (cur && cur.id) logStudio("seen_read_" + RS.mode, cur.id);
        nextUnseen("reading",RS.mode,RS.idx,change,rrnd);
      };
    }
    const tv = document.getElementById("rsToggleVocab");
    if (tv) tv.onclick = () => { RS.showVocab = !RS.showVocab; rerender(); };
    const ht = document.getElementById("rsHideTime");
    if (ht) ht.onclick = () => {
      RS.hideTime = !RS.hideTime;
      const clk = document.getElementById("ctwClock") || document.getElementById("rsClock");
      if (clk && RS.mode === "ctw") {
        // Не сбрасываем набранные буквы в C-Test при скрытии таймера!
        ht.textContent = RS.hideTime ? "Show Time" : "Hide Time";
        if (RS.hideTime) { clk.textContent = "Hidden"; clk.className = "ets-bar-clock hidden-time"; }
        else { clk.className = "ets-bar-clock"; }
      } else {
        rerender();
      }
    };
    const rsClk = document.getElementById("rsClock");
    if (rsClk && RS.mode !== "ctw") {
      const itNow = current();
      const key = RS.mode + ":" + (itNow?.id || RS.idx);
      const limitSec = RS.mode === "daily" ? Math.max(150, (itNow?.questions?.length || 2) * 60) : Math.max(300, (itNow?.questions?.length || 5) * 72);
      if (RS.timerFor !== key) { RS.timerFor = key; RS.activeMs = 0; RS.qActiveMs = 0; }
      const qKey = key + ":q" + RS.question;
      if (RS.qTimerFor !== qKey) { RS.qTimerFor = qKey; RS.qActiveMs = 0; }
      // Считаем только активное время на видимой вкладке (ушёл в чат/ETS → таймер на паузе, не сгорает в фоне!)
      let lastTick = Date.now();
      const tickRs = () => {
        if (!rsClk.isConnected || RS.submitted === itNow?.id) return;
        const now = Date.now();
        if (!document.hidden) {
          const dt = Math.min(1200, Math.max(0, now - lastTick));
          RS.activeMs = (RS.activeMs || 0) + dt;
          RS.qActiveMs = (RS.qActiveMs || 0) + dt;
        }
        lastTick = now;
        const totElapsed = Math.floor((RS.activeMs || 0) / 1000);
        const qElapsed = Math.floor((RS.qActiveMs || 0) / 1000);
        const left = Math.max(0, limitSec - totElapsed);
        if (RS.hideTime) {
          rsClk.textContent = "Hidden";
          rsClk.className = "ets-bar-clock hidden-time";
        } else {
          rsClk.textContent = left > 0 ? Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0") : "0:00";
          rsClk.className = "ets-bar-clock" + (left <= 45 ? " low" : "");
        }
        if (window.ETS_PACER) {
          window.ETS_PACER.updateReadingQ("rsPacer", RS.mode, qElapsed, totElapsed, limitSec, RS.question, itNow?.questions?.length || 5);
        }
        if (left > 0) setTimeout(tickRs, 500);
        else if (RS.submitted !== itNow?.id) {
          // Как на реальном TOEFL Reading: при 0:00 модуль завершается автоматически с текущими ответами!
          RS.submitted = itNow.id;
          recordPracticeChoices("read_" + RS.mode, itNow, itNow.questions, itNow.questions.map((_, i) => RS.picked[itNow.id + "-q" + i]));
          saveRsState();
          rerender();
        }
      };
      tickRs();
    }
    const chk = document.getElementById("ctwCheck");
    const barSub = document.getElementById("ctwBarSubmit");
    if (chk) {
      const words = [...document.querySelectorAll("[data-ctw-word]")];
      const allCells = [...document.querySelectorAll(".ctw-ch")];
      const cellsOf = (wEl) => [...wEl.querySelectorAll(".ctw-ch")];
      const wordVal = (wEl) => cellsOf(wEl).map(c => c.value).join("").trim().toLowerCase();
      const isWordLocked = (wEl) => wEl.dataset.locked === "1";
      const res = document.getElementById("ctwRes");
      const diagBox = document.getElementById("ctwDiag");
      const clk = document.getElementById("ctwClock");
      const item = current();
      const questions = words.map(wEl => ({ ans: wEl.dataset.ctwAns.toLowerCase() }));
      const ctwLimitSec = Math.max(120, words.length * 18); // 10 пропусков = 3:00 (темп TOEFL 2026)
      const ctwKey = "ctw:" + (item?.id || RS.idx);
      if (RS.ctwTimerFor !== ctwKey) { RS.ctwTimerFor = ctwKey; RS.ctwActiveMs = 0; }
      let ctwTimer = null;
      let ctwLastTick = Date.now();
      // Как на реальном TOEFL: таймер Complete the Words стартует сразу на видимой вкладке и встаёт на паузу, если переключиться в другое окно
      const startClock = () => {
        if (!clk) return;
        clearTimeout(ctwTimer);
        const tick = () => {
          if (!clk.isConnected || chk.disabled) return;
          const now = Date.now();
          if (!document.hidden) RS.ctwActiveMs = (RS.ctwActiveMs || 0) + Math.min(1000, Math.max(0, now - ctwLastTick));
          ctwLastTick = now;
          const elapsedCtw = Math.floor((RS.ctwActiveMs || 0) / 1000);
          const left = Math.max(0, ctwLimitSec - elapsedCtw);
          if (RS.hideTime) {
            clk.textContent = "Hidden";
            clk.className = "ets-bar-clock hidden-time";
          } else {
            clk.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
            clk.className = "ets-bar-clock" + (left <= 30 ? " low" : "");
          }
          if (window.ETS_PACER) {
            const filledCnt = words.filter(wEl => cellsOf(wEl).every(c => c.value.trim().length > 0)).length;
            window.ETS_PACER.updateCtw("ctwPacer", elapsedCtw, ctwLimitSec, filledCnt, words.length);
          }
          if (left > 0) ctwTimer = setTimeout(tick, 400);
          else if (!chk.disabled && chk.isConnected) {
            // Как на реальном TOEFL Reading: на 0:00 ответы C-Test фиксируются автоматически!
            chk.click();
          }
        };
        tick();
      };
      startClock();
      const classifyWord = (full) => {
        const w = full.toLowerCase();
        if(/^(the|they|their|there|these|those|that|this|than|then|when|what|which|where|while|whether|with|within|without|from|into|during|among|through|because|before|between|although|however|therefore|after|under|over|about|could|would|should|might|have|were|been|some|many|each|such|most|more|other|only|also|both)$/.test(w)) return "служебное слово (учи наизусть!)";
        if(/(tion|sion|ment|ity|ance|ence|ness)$/.test(w)) return "суффикс сущ.";
        if(/(ly)$/.test(w)) return "наречие -ly";
        if(/(ing)$/.test(w)) return "форма -ing";
        if(/(ed)$/.test(w)) return "прошедшее / V3 -ed";
        if(/(al|ive|ous|ful|able|ible|ic)$/.test(w)) return "суффикс прил.";
        if(/(s|es)$/.test(w)) return "окончание -s/-es";
        return "корень / длина ("+w.length+" б.)";
      };
      const checkWord = (wEl) => {
        if (isWordLocked(wEl)) return;
        wEl.dataset.locked = "1";
        const want = wEl.dataset.ctwAns.toLowerCase();
        const pref = (wEl.dataset.ctwPref || "").toLowerCase();
        const cells = cellsOf(wEl);
        const got = cells.map(c => c.value).join("").trim().toLowerCase();
        const ok = (window.ETS_CHECK && ETS_CHECK.ctwMatch) ? ETS_CHECK.ctwMatch(pref, got, want) : (got === want);
        cells.forEach((c, i) => {
          c.readOnly = true;
          c.disabled = true;
          const chOk = (c.value || "").toLowerCase() === (want[i] || "");
          c.classList.add(ok || chOk ? "ok" : "bad");
        });
        if (!ok) {
          const fix = document.createElement("span");
          fix.className = "ctw-fix";
          fix.textContent = want;
          wEl.appendChild(fix);
        }
      };
      const report = () => {
        const picks = words.map(wEl => isWordLocked(wEl) ? wordVal(wEl) : undefined);
        const normPicks = picks.map((v, i) => {
          if (v === undefined) return undefined;
          const pref = (words[i]?.dataset?.ctwPref || "").toLowerCase();
          return (window.ETS_CHECK && ETS_CHECK.ctwMatch && ETS_CHECK.ctwMatch(pref, v, questions[i].ans)) ? questions[i].ans : v;
        });
        recordPracticeChoices("read_ctw", item, questions, normPicks);
        const done = normPicks.filter(v => v !== undefined).length;
        const correct = normPicks.filter((v, i) => v === questions[i].ans).length;
        const ctwBand = window.ETS_CHECK ? ETS_CHECK.practiceBand(correct, words.length, "R") : null;
        res.textContent = `${correct} / ${words.length} верно (${Math.round(correct / Math.max(1, words.length) * 100)}%)` + (ctwBand !== null ? ` · ориентир тренажёра ≈ ${ctwBand.toFixed(1)} / 6` : "");
        if (done === words.length) {
          chk.disabled = true;
          chk.hidden = true;
          if (barSub) { barSub.disabled = true; barSub.textContent = `${correct}/${words.length} ✓`; }
          clearTimeout(ctwTimer);
          document.getElementById("ctwReveal").hidden = false;
          if (diagBox) {
            const pctNow = Math.round((correct / Math.max(1, words.length)) * 100);
            const routerBox = pctNow >= 60
              ? `<div class="res ok" style="padding:8px 12px;margin-bottom:8px;font-size:12.5px"><b>✓ Ориентир тренажёра (${pctNow}% ≥ 60%):</b> сильный результат по C-Test (рабочая цель для уверенного прохождения 1-го модуля — стабильно 7–8 из 10; ETS не публикует точный порог роутера).</div>`
              : `<div class="res bad" style="padding:8px 12px;margin-bottom:8px;font-size:12.5px"><b>⚠ Ориентир тренажёра (${pctNow}% &lt; 60%):</b> слабый результат по C-Test — высокая точность в 1-м модуле критична для доступа к верхним баллам. Цель — стабильно <b>7–8 из 10</b>!</div>`;
            const secCard = window.ETS_SECTION_SCORE_CARD ? window.ETS_SECTION_SCORE_CARD("R", ctwBand, `${correct} из ${words.length} пропусков (приблиз.)`) : "";
            const misses = words.filter((wEl, i) => normPicks[i] !== questions[i].ans);
            const missHtml = misses.length
              ? `<div class="qbox" style="margin:0 0 8px;border-color:var(--warn-border);padding:10px 12px"><b style="color:var(--gold);font-size:13px">🔍 Разбор промахов (${misses.length}):</b><div style="display:grid;gap:4px;margin-top:6px;font-size:13px">${misses.map(wEl=>{const pref=wEl.dataset.ctwPref||"";const ans=wEl.dataset.ctwAns||"";const full=pref+ans;return `<div><b style="color:var(--ink)">${esc(pref)}<span style="color:var(--ok-ink)">${esc(ans)}</span></b> <span class="sub">(${ans.length} б. · ${classifyWord(full)} · твой ввод: ${esc(wordVal(wEl)||"—")})</span></div>`;}).join("")}</div></div>`
              : `<div class="res ok" style="padding:8px 12px;margin-bottom:8px"><b>Идеально! ${correct}/${words.length} — автопилот работает ✓</b></div>`;
            const fullPassageHtml = String(item.text || "").replace(/([A-Za-z']*)\{([^}]+)\}|([^{}]+)/g, (m, pref, ans, plain) => {
              if (ans !== undefined) return `<span class="ctw-hl">${wrapEn(pref + ans)}</span>`;
              return wrapEn(plain);
            });
            const passageCard = `<div class="ctw-complete-card"><div style="font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--mut);margin-bottom:6px">Complete Passage (клик по слову → Словарь)</div><div style="line-height:1.8;font-size:14.5px;color:var(--ink)">${fullPassageHtml}</div></div>`;
            const nextCard = window.ETS_NEXT_ACTION
              ? window.ETS_NEXT_ACTION.renderCard("reading", "ctw", "следующий текст C-Test", "ctwBigNext")
              : `<button id="ctwBigNext" class="big-next-btn" style="margin-top:10px">▶︎ Продолжить дальше →</button>`;
            diagBox.innerHTML = secCard + routerBox + missHtml + passageCard + nextCard;
            if (window.ETS_NEXT_ACTION) {
              window.ETS_NEXT_ACTION.wire("ctwBigNext", "reading", "ctw", (btn)=>nextUnseen("reading","ctw",RS.idx,change,btn));
            } else {
              const b = document.getElementById("ctwBigNext");
              if (b) b.onclick = () => nextUnseen("reading","ctw",RS.idx,change,b);
            }
          }
        }
      };

      // Автосохранение набранных букв C-Test при каждом нажатии (не сбрасывается при уходе на другую вкладку!)
      const syncCtwDraft = (wIdxTarget) => {
        RS.ctwDrafts = RS.ctwDrafts || {};
        RS.ctwDrafts[item.id] = RS.ctwDrafts[item.id] || {};
        const wTarget = words[wIdxTarget];
        if (wTarget) RS.ctwDrafts[item.id][wIdxTarget] = cellsOf(wTarget).map(c => c.value).join("");
        saveRsState();
      };
      // Побуквенный ввод с автопереходом и шагом назад по Backspace 1-в-1 как на englishexam.net / TOEFL 2026
      allCells.forEach((cell, globalIdx) => {
        const wIdx = Number(cell.dataset.cw);
        const wEl = words[wIdx];
        const wCells = cellsOf(wEl);
        const cIdx = Number(cell.dataset.ci);
        cell.onfocus = () => { try { cell.select(); } catch(e) {} };
        cell.oninput = () => {
          const clean = cell.value.replace(/[^A-Za-z']/g, "");
          if (!clean) { cell.value = ""; syncCtwDraft(wIdx); return; }
          // Распределяем все набранные/вставленные буквы по ячейкам слова (корректно работает и при сверхбыстром наборе!)
          for (let k = 0; k < clean.length && cIdx + k < wCells.length; k++) {
            wCells[cIdx + k].value = clean[k];
          }
          syncCtwDraft(wIdx);
          const nextCi = cIdx + clean.length;
          if (nextCi < wCells.length) {
            wCells[nextCi].focus();
          } else {
            const nxtWord = words.slice(wIdx + 1).find(w => !isWordLocked(w));
            if (nxtWord) cellsOf(nxtWord)[0]?.focus();
          }
        };
        cell.onkeydown = (e) => {
          if (cell.readOnly) return;
          cell.dataset.prevVal = cell.value;
          if (e.key === "Backspace") {
            if (!cell.value && globalIdx > 0) {
              e.preventDefault();
              const prev = allCells.slice(0, globalIdx).reverse().find(c => !c.readOnly);
              if (prev) { prev.value = ""; syncCtwDraft(Number(prev.dataset.cw)); prev.focus(); }
            }
            return;
          }
          if (e.key === "ArrowLeft" && globalIdx > 0) {
            e.preventDefault();
            allCells.slice(0, globalIdx).reverse().find(c => !c.readOnly)?.focus();
            return;
          }
          if (e.key === "ArrowRight" && globalIdx + 1 < allCells.length) {
            e.preventDefault();
            allCells.slice(globalIdx + 1).find(c => !c.readOnly)?.focus();
            return;
          }
          if (e.key === " ") {
            e.preventDefault();
            const nxtWord = words.slice(wIdx + 1).find(w => !isWordLocked(w));
            if (nxtWord) cellsOf(nxtWord)[0]?.focus();
            return;
          }
          if (e.key === "Enter") {
            e.preventDefault();
            if (wordVal(wEl)) {
              checkWord(wEl); report();
              const nxtWord = words.slice(wIdx + 1).find(w => !isWordLocked(w));
              if (nxtWord) cellsOf(nxtWord)[0]?.focus();
            }
          }
        };
      });

      const submitAll = () => {
        words.forEach(checkWord);
        report();
      };
      chk.onclick = submitAll;
      if (barSub) barSub.onclick = submitAll;
    }
    const rev = document.getElementById("ctwReveal");
    if (rev) {
      rev.onclick = () => {
        document.querySelectorAll("[data-ctw-word]").forEach((wEl) => {
          const ans = wEl.dataset.ctwAns || "";
          [...wEl.querySelectorAll(".ctw-ch")].forEach((c, i) => {
            c.value = ans[i] || "";
            c.classList.remove("bad");
            c.classList.add("ok");
          });
        });
      };
    }
    const goBack = () => { if (RS.question > 0) { RS.question--; saveRsState(); rerender(); } };
    const goNext = () => {
      const item = current();
      if (!Number.isInteger(RS.picked[item.id + "-q" + RS.question])) return;
      if (RS.question < item.questions.length - 1) RS.question++;
      else {
        RS.submitted = item.id;
        recordPracticeChoices("read_" + RS.mode, item, item.questions, item.questions.map((_, i) => RS.picked[item.id + "-q" + i]));
        window.scrollTo(0, 0);
      }
      saveRsState();
      rerender();
    };
    const back = document.getElementById("rsBack"); if (back) back.onclick = goBack;
    const barBack = document.getElementById("rsBarBack"); if (barBack) barBack.onclick = goBack;
    const advance = document.getElementById("rsAdvance"); if (advance) advance.onclick = goNext;
    const barNext = document.getElementById("rsBarNext"); if (barNext) barNext.onclick = goNext;
    const rsNext = document.getElementById("rsBigNext");
    if(rsNext){
      if(window.ETS_NEXT_ACTION){
        window.ETS_NEXT_ACTION.wire("rsBigNext", "reading", RS.mode, (btn)=>nextUnseen("reading",RS.mode,RS.idx,change,btn));
      } else {
        rsNext.onclick = ()=>nextUnseen("reading",RS.mode,RS.idx,change,rsNext);
      }
    }
    document.querySelectorAll("[data-rsq]").forEach((b) => {
      b.onclick = () => {
        const item = current();
        if (RS.submitted === item.id) return;
        RS.picked[b.dataset.rsq] = Number(b.dataset.rsoi);
        saveRsState();
        rerender();
      };
    });
  }

  /* =========================================================================
     3. GRAMMAR & 12 TENSES LAB
     ========================================================================= */
  const GS = { sub: "tenses", group: "All", quizAns: {}, highlightId: "" };

  function openGrammarRule(ruleId) {
    const L = window.ETS_LIBRARY;
    if (!L || !ruleId) return;
    if ((L.tenses || []).some((t) => t.id === ruleId)) {
      GS.sub = "tenses";
      GS.group = "All";
    } else if ((L.constructions || []).some((c) => c.id === ruleId)) {
      GS.sub = "constructions";
    }
    GS.highlightId = ruleId;
  }

  function viewGrammar() {
    const L = window.ETS_LIBRARY;
    if (!L) return `<div class="card">Библиотека грамматики не загружена.</div>`;
    let content = "";
    if (GS.sub === "tenses") {
      const list = L.tenses.filter((t) => GS.group === "All" || t.group === GS.group);
      content = `
        <div class="row" style="margin-bottom:14px">
          ${["All", "Present", "Past", "Future"].map((g) => `<button class="sm ${GS.group === g ? "" : "ghost"}" data-ggrp="${g}">${g === "All" ? "Все 12 времён" : g}</button>`).join("")}
        </div>
        ${list
          .map(
            (t) => `<div id="grule-${esc(t.id)}" class="qbox ${GS.highlightId === t.id ? "gold-flash" : ""}" style="margin-bottom:14px">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <div><b style="font-size:16px;color:var(--gold)">${esc(t.name)}</b> <span class="sub">· ${esc(t.ru)}</span></div>
            <span class="pill p-acc">${esc(t.group)}</span>
          </div>
          <div style="margin:6px 0"><code>${esc(t.formula)}</code></div>
          <div class="note" style="color:var(--ink)">${esc(t.meaning)}</div>
          <div class="note" style="margin-top:4px"><b>Маркеры:</b> <i>${esc(t.signals)}</i></div>
          <div class="note" style="margin-top:4px;color:var(--warn-ink)"><b>⚠ Ловушка TOEFL:</b> ${esc(t.trap)}</div>
          ${
            Array.isArray(t.guide) && t.guide.length
              ? `<div style="display:grid;gap:8px;margin:10px 0">
                  ${t.guide
                    .map(
                      (sec) => `<div style="background:var(--surface-sub);border:1px solid var(--line);border-radius:10px;padding:10px 12px">
                        <div style="font-weight:700;color:var(--gold);margin-bottom:6px;font-size:13.5px">${esc(sec.title)}</div>
                        <div style="display:grid;gap:5px">
                          ${(sec.rows || [])
                            .map(
                              ([k, v]) => `<div style="font-size:13px;line-height:1.5"><b style="color:var(--ink)">${esc(k)}:</b> <span style="color:var(--ink-soft)">${esc(v)}</span></div>`
                            )
                            .join("")}
                        </div>
                      </div>`
                    )
                    .join("")}
                </div>`
              : ""
          }
          <div style="margin-top:10px;display:grid;gap:6px">
            ${t.examples
              .map(
                ([en, ru]) =>
                  `<div class="kv"><span><button class="sm ghost" style="padding:2px 7px;margin-right:6px" data-sayphrase="${esc(en)}">▶︎</button><b>${esc(en)}</b></span><span class="sub" style="text-align:right">${esc(ru)}</span></div>`
              )
              .join("")}
          </div>
          ${
            t.quiz && t.quiz.length
              ? `<div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--line)">
                  <div class="sub" style="margin-bottom:6px">Быстрая проверка:</div>
                  ${t.quiz
                    .map(([q, okAns, badAns, why], qi) => {
                      const qk = t.id + "-q" + qi;
                      const pk = GS.quizAns[qk];
                      if (!GS.quizPerm) GS.quizPerm = {};
                      if (!GS.quizPerm[qk]) GS.quizPerm[qk] = Math.random() < 0.5 ? [0, 1] : [1, 0];
                      const opts = GS.quizPerm[qk][0] === 0 ? [okAns, badAns] : [badAns, okAns];
                      return `<div style="margin-bottom:8px">
                        <div style="font-size:13.5px;margin-bottom:4px">${esc(q)}</div>
                        <div class="row">${opts
                          .map((opt) => {
                            const isOk = opt === okAns;
                            const st =
                              pk != null
                                ? isOk
                                  ? "border-color:var(--ok);background:var(--ok-bg);color:var(--ok-ink);font-weight:600"
                                  : pk === opt
                                  ? "border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink)"
                                  : ""
                                : "";
                            return `<button class="sm ghost" style="${st}" data-gq="${qk}" data-gval="${esc(opt)}" ${pk != null ? "disabled" : ""}>${esc(opt)}</button>`;
                          })
                          .join("")}
                        ${pk != null ? `<span class="sub" style="color:${pk === okAns ? "var(--ok-ink)" : "var(--bad-ink)"}">${pk === okAns ? "✓ " : "✗ "}${esc(why)}</span>` : ""}
                        </div>
                      </div>`;
                    })
                    .join("")}
                </div>`
              : ""
          }
        </div>`
          )
          .join("")}`;
    } else {
      content = L.constructions
        .map(
          (c) => `<div id="grule-${esc(c.id)}" class="qbox ${GS.highlightId === c.id ? "gold-flash" : ""}" style="margin-bottom:14px">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <b style="font-size:16px;color:var(--gold)">${esc(c.name)}</b>
            <span class="pill p-acc">${esc(c.tag)}</span>
          </div>
          <div style="margin:6px 0"><code>${esc(c.formula)}</code></div>
          <div class="note" style="color:var(--ink)">${esc(c.why)}</div>
          <div class="note" style="margin-top:6px;color:var(--warn-ink)">${esc(c.trap)}</div>
          ${
            Array.isArray(c.guide) && c.guide.length
              ? `<div style="display:grid;gap:8px;margin:10px 0">
                  ${c.guide
                    .map(
                      (sec) => `<div style="background:var(--surface-sub);border:1px solid var(--line);border-radius:10px;padding:10px 12px">
                        <div style="font-weight:700;color:var(--gold);margin-bottom:6px;font-size:13.5px">${esc(sec.title)}</div>
                        <div style="display:grid;gap:5px">
                          ${(sec.rows || [])
                            .map(
                              ([k, v]) => `<div style="font-size:13px;line-height:1.5"><b style="color:var(--ink)">${esc(k)}:</b> <span style="color:var(--ink-soft)">${esc(v)}</span></div>`
                            )
                            .join("")}
                        </div>
                      </div>`
                    )
                    .join("")}
                </div>`
              : ""
          }
          <div style="margin-top:8px;display:grid;gap:5px">
            ${c.examples
              .map((ex) => {
                const en = Array.isArray(ex) ? ex[0] : ex;
                const ru = Array.isArray(ex) ? ex[1] : "";
                return `<div class="kv"><span><button class="sm ghost" style="padding:2px 7px;margin-right:6px" data-sayphrase="${esc(en)}">▶︎</button><b>${esc(en)}</b></span>${ru ? `<span class="sub" style="text-align:right">${esc(ru)}</span>` : ""}</div>`;
              })
              .join("")}
          </div>
        </div>`
        )
        .join("");
    }

    return `<div class="card">
      <div style="margin-bottom:12px">
        <h2 style="margin:0">Грамматика и все 12 времён TOEFL</h2>
        <div class="sub">Формулы, ловушки экзамена, живая озвучка каждого примера и мгновенные квизы.</div>
      </div>
      <div class="row" style="margin-bottom:14px">
        <button class="sm ${GS.sub === "tenses" ? "" : "ghost"}" data-gsub="tenses">Все 12 времён английского</button>
        <button class="sm ${GS.sub === "constructions" ? "" : "ghost"}" data-gsub="constructions">12 ключевых конструкций TOEFL</button>
      </div>
      ${content}
    </div>`;
  }

  function wireGrammar(rerender) {
    if (GS.highlightId) {
      const target = document.getElementById("grule-" + GS.highlightId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
      }
      setTimeout(() => { GS.highlightId = ""; }, 2600);
    }
    document.querySelectorAll("[data-gsub]").forEach((b) => {
      b.onclick = () => { GS.sub = b.dataset.gsub; rerender(); };
    });
    document.querySelectorAll("[data-ggrp]").forEach((b) => {
      b.onclick = () => { GS.group = b.dataset.ggrp; rerender(); };
    });
    document.querySelectorAll("[data-gq]").forEach((b) => {
      b.onclick = () => { GS.quizAns[b.dataset.gq] = b.dataset.gval; rerender(); };
    });
    document.querySelectorAll("[data-sayphrase]").forEach((b) => {
      b.onclick = () => speakNeural(b.dataset.sayphrase, "en-US-AriaNeural", "-4%", null);
    });
  }

  /* =========================================================================
     4. PHRASEBANK + ТРЕНАЖЁР «36 ФРАЗ-СПАСАТЕЛЕЙ (+10 СЛОВ)»
     ========================================================================= */
  const PS = { tab: "anchors", anchorCat: "email", anchorMode: "playbook", drillLvl: 1, drillIdx: 0, drillAns: null, drillQueue: [], onlyCore14: true, cat: "ALL", q: "" };

  function loadPhraseMastery() {
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      return Object.assign({}, lab.phraseMastery || {});
    } catch (e) { return {}; }
  }
  function savePhraseMastery(id, ok) {
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      lab.phraseMastery = Object.assign({}, lab.phraseMastery || {});
      const prev = Number(lab.phraseMastery[id] || 0);
      lab.phraseMastery[id] = ok ? Math.min(3, prev + 1) : 0;
      localStorage.setItem("toefl_lab_v1", JSON.stringify(lab));
    } catch (e) {}
  }
  function normPhrase(s) {
    return String(s || "")
      .replace(/\[name\]/gi, "name")
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .replace(/[^a-z0-9'\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function startAnchorDrill(cat, lvl, onlyCore14) {
    const A = window.ETS_ANCHORS;
    if (!A) return;
    PS.anchorMode = "drill";
    PS.drillLvl = lvl || PS.drillLvl || 1;
    if (typeof onlyCore14 === "boolean") PS.onlyCore14 = onlyCore14;
    PS.drillIdx = 0;
    PS.drillAns = null;
    const pm = loadPhraseMastery();
    let pool = A.list.filter((x) => cat === "all" || x.cat === cat).slice();
    // Для Speaking по умолчанию тренируем компактный набор из 14 главных фраз (4 блока), чтобы не распыляться на 32!
    if (cat === "speaking" && PS.onlyCore14 && Array.isArray(A.CORE_14_IDS) && A.CORE_14_IDS.length) {
      const coreSet = new Set(A.CORE_14_IDS);
      pool = pool.filter((x) => coreSet.has(x.id));
    }
    // Сначала строго абсолютно новые (streak = 0), затем начатые (1), и только потом выученные (2+)
    pool.sort((a, b) => Number(pm[a.id] || 0) - Number(pm[b.id] || 0) || (Math.random() - 0.5));
    PS.drillQueue = pool;
  }

  function renderMasterTableHtml() {
    const T = window.ETS_ANCHORS && window.ETS_ANCHORS.SPEAKING_MASTER_TABLE;
    if (!T) return "";
    return `<div style="overflow-x:auto;margin-bottom:10px">
      <table style="width:100%;border-collapse:collapse;font-size:12.5px;min-width:560px">
        <thead>
          <tr style="background:var(--gold-soft);border-bottom:1.5px solid var(--gold-border)">
            <th style="text-align:left;padding:7px 8px;color:var(--gold);width:110px">Блок</th>
            ${T.types.map((tp) => `<th style="text-align:left;padding:7px 8px;color:var(--ink)"><div>${esc(tp.label)}</div><div class="sub" style="font-weight:400;font-size:11px">${esc(tp.hint)}</div></th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${T.rows.map((r) => `<tr style="border-bottom:1px solid var(--line);vertical-align:top">
            <td style="padding:7px 8px;font-weight:800;color:var(--gold);white-space:nowrap">${esc(r.block)}<div class="sub" style="font-weight:600;font-size:11px">${esc(r.time)}</div></td>
            ${T.types.map((tp) => {
              const c = r.cells[tp.key];
              return `<td style="padding:7px 8px;line-height:1.45"><b style="color:var(--ink)">${esc(c.main)}</b><div class="sub" style="font-size:11.5px;margin-top:2px">син.: ${esc(c.syn)}</div></td>`;
            }).join("")}
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <div style="display:grid;gap:6px;margin-bottom:10px">
      <div style="padding:8px 10px;border-radius:9px;background:var(--surface-sub);border:1px solid var(--line);font-size:12.5px;line-height:1.5">
        <b style="color:var(--gold)">🎯 Как раскрыть пример за 15 сек (формула 3 шагов — без воды!):</b><br>
        ${T.exampleFormula.map((line) => esc(line)).join("<br>")}
      </div>
      <div style="padding:8px 10px;border-radius:9px;background:var(--surface-sub);border:1px solid var(--line);font-size:12.5px;line-height:1.5">
        <b style="color:var(--warn-ink)">🛟 3 спасателя (если сбился / мысль кончилась):</b>
        ${T.lifesavers.map((ls) => `<div style="margin-top:2px">• <b>${esc(ls.label)}:</b> <i>${esc(ls.main)}</i> <span class="sub">(син.: ${esc(ls.syn)})</span></div>`).join("")}
      </div>
    </div>`;
  }

  function renderSpeakingMatrixHtml(pm) {
    const A = window.ETS_ANCHORS;
    if (!A || !Array.isArray(A.SPEAKING_CORE_14)) return "";
    const coreIds = A.CORE_14_IDS || [];
    const done14 = coreIds.filter((id) => Number((pm || {})[id] || 0) >= 1).length;
    const mastered14 = coreIds.filter((id) => Number((pm || {})[id] || 0) >= 2).length;
    return `<div class="qbox" style="margin-bottom:14px;border:1.5px solid var(--gold);background:var(--bg-card)">
      <div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <div>
          <b style="color:var(--gold);font-size:15.5px">🧱 Универсальный конструктор Take an Interview · сводная таблица (4 блока × 3 типа)</b>
          <div class="sub">Покрывает 100% тем TOEFL 2026: про свою жизнь (Q1), выбор A/B (Q2) и мнение/будущее (Q3–Q4) — минимум фраз, разный финал под тему!</div>
        </div>
        <div class="row" style="gap:6px;flex-wrap:wrap">
          <span class="pill ${mastered14 === coreIds.length ? "p-ok" : "p-acc"}">В базе: ${done14}/14 · На автомате: ${mastered14}/14</span>
          <button class="sm" data-core14-drill="1">✍️ Учить только эти 14 (Ур. 1)</button>
          <button class="sm ghost" data-core14-drill="2">🔥 По памяти (Ур. 2)</button>
        </div>
      </div>
      ${renderMasterTableHtml()}
      <div class="grid g2" style="gap:10px">
        ${A.SPEAKING_CORE_14.map((blk) => `<div style="border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--surface-sub);display:flex;flex-direction:column;gap:7px">
          <div class="row" style="justify-content:space-between;align-items:center;gap:6px">
            <b style="color:var(--ink);font-size:13.5px">${esc(blk.title)}</b>
            <span class="pill p-acc" style="font-size:11px">${esc(blk.time)}</span>
          </div>
          <div class="sub" style="font-size:11.5px;color:var(--warn-ink)">${esc(blk.rule)}</div>
          <div style="display:grid;gap:6px">
            ${blk.items.map((it) => {
              const st = Number((pm || {})[it.id] || 0);
              const ok2 = st >= 2;
              return `<div style="border:1px solid ${ok2 ? "var(--ok-border)" : "var(--line)"};background:${ok2 ? "var(--ok-bg)" : "var(--bg-card)"};border-radius:8px;padding:7px 9px">
                <div class="row" style="justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px">
                  <span style="font-size:11px;font-weight:700;color:${ok2 ? "var(--ok-ink)" : "var(--gold)"}">${ok2 ? "✓ " : ""}${esc(it.when)}</span>
                  <div class="row" style="gap:4px">
                    <button class="sm ghost" style="padding:1px 7px;min-height:24px;font-size:11.5px" data-sayphrase="${esc(it.en)}">▶︎</button>
                    ${ok2 ? `<span class="pill p-ok" style="font-size:10px;padding:1px 6px">Выучена</span>` : `<button class="sm ghost" style="padding:1px 7px;min-height:24px;font-size:11px" data-amark="${esc(it.id)}">✓ Знаю</button>`}
                  </div>
                </div>
                <div style="font-size:13px;font-weight:700;color:var(--ink);line-height:1.4">${esc(it.en)}</div>
                <div class="sub" style="font-size:11.5px">${esc(it.ru)}</div>
              </div>`;
            }).join("")}
          </div>
        </div>`).join("")}
      </div>
    </div>`;
  }

  function viewPlaybookHtml(cat) {
    const P = window.ETS_PLAYBOOKS;
    const key = (cat === "email" || cat === "disc" || cat === "speaking") ? cat : "email";
    const pb = P && P[key];
    if (!pb) return `<p class="note">Гайд с примерами загружается…</p>`;
    const renderParts = (parts) => (parts || []).map(([kind, txt]) => {
      const safe = esc(txt).replace(/\n/g, "<br>");
      if (kind === "a") return `<span style="background:var(--warn-bg);color:var(--warn-ink);border-bottom:1.5px solid var(--warn-border);padding:1px 3px;border-radius:4px;font-weight:600">${safe}</span>`;
      if (kind === "d") return `<span style="background:var(--ok-bg);color:var(--ok-ink);border-bottom:1.5px solid var(--ok-border);padding:1px 3px;border-radius:4px">${safe}</span>`;
      return safe;
    }).join("");
    const plainOf = (parts) => (parts || []).map(([, txt]) => txt).join("").replace(/\s+/g, " ").trim();

    const pm = loadPhraseMastery();
    return `
      ${key === "speaking" ? renderSpeakingMatrixHtml(pm) : ""}
      <div class="qbox-gold" style="margin-bottom:12px">
        <div style="font-weight:800;color:var(--gold);font-size:15.5px;margin-bottom:8px">⏱ ${esc(pb.title)}</div>
        <div style="display:grid;gap:6px">
          ${(pb.timing || []).map(([t, d]) => `<div style="font-size:13.5px;line-height:1.5"><code style="color:var(--gold)">${esc(t)}</code> <span style="color:var(--ink)">${esc(d)}</span></div>`).join("")}
        </div>
      </div>
      <div class="grid g2" style="margin-bottom:14px">
        <div class="qbox" style="margin:0">
          <div style="font-weight:700;color:var(--ok-ink);margin-bottom:8px">⚡ Лайфхаки экономии времени и +1.0 балла</div>
          <div style="display:grid;gap:8px">
            ${(pb.hacks || []).map(([k, v]) => `<div style="font-size:13px;line-height:1.5"><b style="color:var(--ink)">${esc(k)}:</b> <span style="color:var(--ink-soft)">${esc(v)}</span></div>`).join("")}
          </div>
        </div>
        <div class="qbox" style="margin:0;border-color:var(--bad-border)">
          <div style="font-weight:700;color:var(--bad-ink);margin-bottom:8px">❌ Что НЕ делать (частые потери балла)</div>
          <ul style="margin:0;padding-left:18px;display:grid;gap:7px;font-size:13px;line-height:1.5;color:var(--ink)">
            ${(pb.donts || []).map((x) => `<li>${esc(x)}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">
        <h3 style="margin:0;color:var(--ink)">🏆 Эталонные примеры уровня 6.0 (${(pb.samples || []).length} шт.)</h3>
        <div class="row" style="gap:8px;font-size:12px">
          <span style="background:var(--warn-bg);color:var(--warn-ink);padding:2px 7px;border-radius:6px;font-weight:600">Янтарный = фраза-якорь (экономит время)</span>
          <span style="background:var(--ok-bg);color:var(--ok-ink);padding:2px 7px;border-radius:6px;font-weight:600">Зелёный = конкретика (+балл)</span>
        </div>
      </div>
      <div style="display:grid;gap:12px">
        ${(pb.samples || []).map((sp) => {
          const plain = plainOf(sp.parts);
          return `<div class="qbox" style="margin:0;padding:14px 16px">
            <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
              <b style="color:var(--gold);font-size:14.5px">${esc(sp.title)}</b>
              <div class="row" style="gap:6px">
                <span class="pill p-ok" style="font-size:11px">${esc(sp.meta)}</span>
                <button class="sm ghost" style="padding:3px 9px" data-sayphrase="${esc(plain)}">▶︎ Слушать носителя</button>
              </div>
            </div>
            <div class="sub" style="margin-bottom:8px">${esc(sp.prompt)}</div>
            <div style="background:var(--bg-card);border:1px solid var(--line);border-radius:10px;padding:12px 14px;font-size:14px;line-height:1.68;color:var(--ink)">${renderParts(sp.parts)}</div>
            <div class="note" style="margin-top:8px;color:var(--ok-ink)"><b>Почему это 6.0:</b> ${esc(sp.why6)}</div>
          </div>`;
        }).join("")}
      </div>
      <div class="qbox" style="margin-top:14px;border:1.5px solid var(--ok-border);background:var(--ok-bg);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
        <div><b style="color:var(--ok-ink)">Разобрал примеры и тайминг?</b><div class="sub">Следующий шаг — вбить фразы-якоря в память в тренажёре (Уровень 1 → Уровень 2)!</div></div>
        <button class="sm" style="background:var(--ok);color:#fff;font-weight:800" data-pbdone="${esc(key)}">✓ Прочитал примеры → Заучивать фразы →</button>
      </div>`;
  }

  function viewAnchors() {
    const A = window.ETS_ANCHORS;
    if (!A) return `<p class="note">Фразы-спасатели загружаются…</p>`;
    const pm = loadPhraseMastery();
    const totalDone = A.list.filter((x) => Number(pm[x.id] || 0) >= 2).length;
    const catList = A.list.filter((x) => PS.anchorCat === "all" || x.cat === PS.anchorCat);
    const catDone = catList.filter((x) => Number(pm[x.id] || 0) >= 2).length;
    const emCnt = A.list.filter((x) => x.cat === "email").length;
    const dcCnt = A.list.filter((x) => x.cat === "disc").length;
    const spCnt = A.list.filter((x) => x.cat === "speaking").length;
    const recipe = A.RECIPES[PS.anchorCat];

    const header = `
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <div class="row">
          <button class="sm ${PS.anchorCat === "email" ? "" : "ghost"}" data-acat="email">✉️ Email (${emCnt})</button>
          <button class="sm ${PS.anchorCat === "disc" ? "" : "ghost"}" data-acat="disc">💬 Discussion (${dcCnt})</button>
          <button class="sm ${PS.anchorCat === "speaking" ? "" : "ghost"}" data-acat="speaking">🎤 Speaking (${spCnt})</button>
          <button class="sm ${PS.anchorCat === "all" ? "" : "ghost"}" data-acat="all">Все (${A.list.length})</button>
        </div>
        <span class="pill ${catDone === catList.length ? "p-ok" : "p-acc"}">Выучено: ${catDone} / ${catList.length} (всего ${totalDone}/${A.list.length})</span>
      </div>
      ${recipe && PS.anchorMode !== "playbook" ? `<div class="qbox-gold" style="margin-bottom:12px">
        <div class="row" style="justify-content:space-between;margin-bottom:4px">
          <b style="color:var(--gold)">${esc(recipe.title)}</b>
          <span class="pill p-ok">Экономит ${esc(recipe.saved)}</span>
        </div>
        <ol style="margin:6px 0 0 18px;padding:0;color:var(--ink);font-size:13px;line-height:1.55">${recipe.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      </div>` : ""}
      <div class="row" style="margin-bottom:12px;flex-wrap:wrap;gap:6px">
        <button class="sm ${PS.anchorMode === "playbook" ? "" : "ghost"}" data-amode="playbook">🏆 Примеры 6.0 + 4 блока</button>
        <button class="sm ${PS.anchorMode === "cards" ? "" : "ghost"}" data-amode="cards">🧱 Таблица фраз и озвучка</button>
        <button class="sm ${PS.anchorMode === "drill" && PS.drillLvl === 1 ? "" : "ghost"}" data-adrill="1">✍️ Тренажёр · Ур. 1 (пропуски)</button>
        <button class="sm ${PS.anchorMode === "drill" && PS.drillLvl === 2 ? "" : "ghost"}" data-adrill="2">🔥 Тренажёр · Ур. 2 (по памяти)</button>
        ${PS.anchorCat === "speaking" && PS.anchorMode === "drill" ? `<button class="sm ${PS.onlyCore14 ? "" : "ghost"}" data-toggle-core14>${PS.onlyCore14 ? "🧱 Режим: 14 главных (4 блока)" : "📚 Режим: все 32 фразы"}</button>` : ""}
      </div>`;

    if (PS.anchorMode === "playbook") {
      return header + viewPlaybookHtml(PS.anchorCat);
    }

    if (PS.anchorMode === "drill") {
      if (!PS.drillQueue.length) startAnchorDrill(PS.anchorCat, PS.drillLvl);
      const item = PS.drillQueue[PS.drillIdx];
      if (!item) {
        return header + `<div class="res ok" style="border:1.5px solid #22C55E">
          <b style="color:#4ADE80;font-size:16px">Круг пройден! ✓</b>
          <div class="sub" style="margin-top:4px">Выучено в этом блоке: ${catDone} / ${catList.length}. Две верные попытки подряд переводят фразу в зелёную «Выучена ✓».</div>
          ${window.ETS_NEXT_ACTION ? window.ETS_NEXT_ACTION.renderCard("phrases", "", "ещё круг фраз", "anNextPlan") : ""}
          <div class="row" style="margin-top:10px">
            <button class="sm ghost" data-adrill="${PS.drillLvl}">Пройти ещё раз</button>
            <button class="sm ghost" data-adrill="${PS.drillLvl === 1 ? 2 : 1}">Уровень ${PS.drillLvl === 1 ? "2 (с нуля)" : "1 (пропуски)"}</button>
          </div>
        </div>`;
      }
      const streak = Number(pm[item.id] || 0);
      const answered = PS.drillAns !== null;
      return header + `<div class="qbox" style="${streak >= 2 ? "border-color:#22C55E" : ""}">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <span class="sub">${esc(item.role)} · Фраза ${PS.drillIdx + 1} / ${PS.drillQueue.length}</span>
          <div class="row" style="gap:6px">
            <span class="pill p-acc">+${item.words} слов</span>
            <span class="pill ${streak >= 2 ? "p-ok" : ""}">${streak >= 2 ? "Выучена ✓" : `Серия: ${streak}/2`}</span>
          </div>
        </div>
        <div style="font-size:17px;font-weight:700;color:var(--ink);margin-bottom:6px">${esc(item.ru)}</div>
        <div class="sub" style="margin-bottom:10px">${esc(item.tip)}</div>
        ${PS.drillLvl === 1 ? `<div class="note" style="font-family:'JetBrains Mono',monospace;font-size:15px;color:var(--gold);background:var(--surface-sub);border:1px solid var(--line);padding:10px 12px;border-radius:10px;margin-bottom:10px">${esc(item.gap)}</div>` : `<div class="sub" style="color:var(--warn-ink);margin-bottom:8px">Напечатай всю фразу целиком по памяти (запятые и регистр не важны${/\[Name\]/.test(item.en) ? "; вместо [Name] можно написать name" : ""}):</div>`}
        <div class="row" style="align-items:stretch">
          <input type="text" id="anInput" autocomplete="off" spellcheck="false"
            placeholder="${PS.drillLvl === 1 ? "Напечатай всю фразу, заполнив пропуски…" : "Печатай фразу по-английски…"}"
            value="${answered ? esc(PS.drillAns.text) : ""}" ${answered ? "disabled" : ""}
            style="flex:1;font-family:'JetBrains Mono',monospace;font-size:15px">
          ${answered ? "" : `<button id="anSubmit">Проверить ↵</button>`}
        </div>
        <div class="row" style="margin-top:8px">
          <button class="sm ghost" data-sayphrase="${esc(item.en.replace(/\[Name\]/g, "Maya"))}">▶︎ Послушать носителя</button>
          ${answered ? "" : `<button class="sm ghost" id="anPeek">Показать ответ</button>`}
        </div>
        ${answered ? `<div class="res ${PS.drillAns.ok ? "ok" : "bad"}" style="margin-top:12px">
          <b>${PS.drillAns.ok ? "Отлично! Впечатывается в пальцы ✓" : "Почти! Вот точная фраза:"}</b>
          <div style="margin-top:6px;font-family:'JetBrains Mono',monospace;color:var(--ink);font-size:14.5px">${esc(item.en)}</div>
        </div>
        <button id="anNext" style="margin-top:10px">${PS.drillIdx + 1 >= PS.drillQueue.length ? "Итоги круга →" : "Следующая фраза →"}</button>` : ""}
      </div>`;
    }

    if (PS.anchorCat === "speaking") {
      const coreSet = new Set(A.CORE_14_IDS || []);
      const extraList = catList.filter((it) => !coreSet.has(it.id));
      const renderCardItem = (it) => {
        const streak = Number(pm[it.id] || 0);
        const done = streak >= 2;
        return `<div class="qbox" style="margin:0;display:flex;flex-direction:column;gap:6px;${done ? "border:1.5px solid var(--ok-border);background:var(--ok-bg)" : ""}">
          <div class="row" style="justify-content:space-between;align-items:center">
            <span class="sub" style="color:${done ? "var(--ok-ink)" : "var(--gold)"};font-weight:700">${done ? "✓ " : ""}${esc(it.role)}</span>
            <div class="row" style="gap:5px">
              <span class="pill p-acc">+${it.words} слов</span>
              ${done ? `<span class="pill p-ok">Выучена</span>` : ""}
            </div>
          </div>
          <div style="font-size:14.5px;font-weight:700;color:var(--ink);line-height:1.45">${esc(it.en)}</div>
          <div class="sub">${esc(it.ru)}</div>
          <div class="sub" style="font-size:11.5px;opacity:.85">${esc(it.tip)}</div>
          <div class="row" style="margin-top:4px;gap:6px">
            <button class="sm ghost" style="padding:3px 9px" data-sayphrase="${esc(it.en.replace(/\[Name\]/g, "Maya"))}">▶︎ Слушать</button>
            <button class="sm ghost" style="padding:3px 9px" data-copyphrase="${esc(it.en)}">📋 Копировать</button>
            ${done ? "" : `<button class="sm ghost" style="padding:3px 9px" data-amark="${esc(it.id)}">✓ Знаю</button>`}
          </div>
        </div>`;
      };
      return header + renderSpeakingMatrixHtml(pm) + (extraList.length ? `<details style="margin-top:8px"><summary class="sub" style="cursor:pointer;font-weight:700;padding:8px 2px">📚 Показать ещё ${extraList.length} дополнительных фраз Speaking (по желанию)</summary><div class="grid g2" style="margin-top:8px">${extraList.map(renderCardItem).join("")}</div></details>` : "");
    }

    return header + `<div class="grid g2">${catList.map((it) => {
      const streak = Number(pm[it.id] || 0);
      const done = streak >= 2;
      return `<div class="qbox" style="margin:0;display:flex;flex-direction:column;gap:6px;${done ? "border:1.5px solid var(--ok-border);background:var(--ok-bg)" : ""}">
        <div class="row" style="justify-content:space-between;align-items:center">
          <span class="sub" style="color:${done ? "var(--ok-ink)" : "var(--gold)"};font-weight:700">${done ? "✓ " : ""}${esc(it.role)}</span>
          <div class="row" style="gap:5px">
            <span class="pill p-acc">+${it.words} слов</span>
            ${done ? `<span class="pill p-ok">Выучена</span>` : ""}
          </div>
        </div>
        <div style="font-size:14.5px;font-weight:700;color:var(--ink);line-height:1.45">${esc(it.en)}</div>
        <div class="sub">${esc(it.ru)}</div>
        <div class="sub" style="font-size:11.5px;opacity:.85">${esc(it.tip)}</div>
        <div class="row" style="margin-top:4px;gap:6px">
          <button class="sm ghost" style="padding:3px 9px" data-sayphrase="${esc(it.en.replace(/\[Name\]/g, "Maya"))}">▶︎ Слушать</button>
          <button class="sm ghost" style="padding:3px 9px" data-copyphrase="${esc(it.en)}">📋 Копировать</button>
          ${done ? "" : `<button class="sm ghost" style="padding:3px 9px" data-amark="${esc(it.id)}">✓ Знаю</button>`}
        </div>
      </div>`;
    }).join("")}</div>`;
  }

  function viewPhrases() {
    const L = window.ETS_LIBRARY;
    if (!L) return `<div class="card">Банк фраз не загружен.</div>`;
    const topTabs = `<div class="row" style="justify-content:space-between;margin-bottom:12px">
      <div>
        <h2 style="margin:0">⚡ Фразы-спасатели (+10 слов) и справочник</h2>
        <div class="sub">Простые, живые фразы без кринжа ETS — экономят 50–65 слов в каждом письме и +18 сек в Speaking.</div>
      </div>
      <div class="row">
        <button class="sm ${PS.tab === "anchors" ? "" : "ghost"}" data-ptab="anchors">🏆 Примеры 6.0 и 48 фраз</button>
        <button class="sm ${PS.tab === "all" ? "" : "ghost"}" data-ptab="all">📖 Полный справочник</button>
      </div>
    </div>`;

    if (PS.tab === "anchors") {
      return `<div class="card">${topTabs}${viewAnchors()}</div>`;
    }

    const cats = ["ALL"].concat(L.phrases.map((x) => x.cat));
    const q = PS.q.trim().toLowerCase();
    const groups = L.phrases
      .filter((g) => PS.cat === "ALL" || g.cat === PS.cat)
      .map((g) => ({
        cat: g.cat,
        items: g.items.filter((it) => !q || it.en.toLowerCase().includes(q) || it.ru.toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length > 0);

    return `<div class="card">
      ${topTabs}
      <div class="grid g2" style="margin-bottom:14px">
        <select id="psCat">${cats.map((c) => `<option value="${esc(c)}" ${PS.cat === c ? "selected" : ""}>${c === "ALL" ? "Все категории (" + L.phrases.length + ")" : esc(c)}</option>`).join("")}</select>
        <input id="psSearch" placeholder="Поиск фразы (например: bakery, extension, although, speaking)…" value="${esc(PS.q)}">
      </div>
      ${
        groups.length
          ? groups
              .map(
                (g) => `<div class="qbox" style="margin-bottom:12px">
            <div style="font-weight:700;color:var(--gold);margin-bottom:8px">${esc(g.cat)}</div>
            ${g.items
              .map(
                (it) => `<div class="kv" style="align-items:center">
              <div style="flex:1">
                <button class="sm ghost" style="padding:2px 7px;margin-right:6px" data-sayphrase="${esc(it.en)}">▶︎</button>
                <button class="sm ghost" style="padding:2px 7px;margin-right:6px" data-copyphrase="${esc(it.en)}">📋</button>
                <b style="color:var(--ink)">${esc(it.en)}</b>
              </div>
              <span class="sub" style="text-align:right;max-width:42%">${esc(it.ru)}</span>
            </div>`
              )
              .join("")}
          </div>`
              )
              .join("")
          : `<p class="note">Ничего не найдено по запросу «${esc(PS.q)}».</p>`
      }
    </div>`;
  }

  function wirePhrases(rerender) {
    document.querySelectorAll("[data-ptab]").forEach((b) => {
      b.onclick = () => { PS.tab = b.dataset.ptab; rerender(); };
    });
    document.querySelectorAll("[data-acat]").forEach((b) => {
      b.onclick = () => { PS.anchorCat = b.dataset.acat; if (PS.anchorMode === "drill") startAnchorDrill(PS.anchorCat, PS.drillLvl); rerender(); };
    });
    document.querySelectorAll("[data-amode]").forEach((b) => {
      b.onclick = () => { PS.anchorMode = b.dataset.amode; rerender(); };
    });
    document.querySelectorAll("[data-adrill]").forEach((b) => {
      b.onclick = () => { startAnchorDrill(PS.anchorCat, Number(b.dataset.adrill)); rerender(); };
    });
    document.querySelectorAll("[data-core14-drill]").forEach((b) => {
      b.onclick = () => { PS.anchorCat = "speaking"; startAnchorDrill("speaking", Number(b.dataset.core14Drill) || 1, true); rerender(); window.scrollTo(0, 0); };
    });
    document.querySelectorAll("[data-toggle-core14]").forEach((b) => {
      b.onclick = () => { startAnchorDrill("speaking", PS.drillLvl, !PS.onlyCore14); rerender(); };
    });
    document.querySelectorAll("[data-amark]").forEach((b) => {
      b.onclick = () => { savePhraseMastery(b.dataset.amark, true); savePhraseMastery(b.dataset.amark, true); rerender(); };
    });
    document.querySelectorAll("[data-pbdone]").forEach((b) => {
      b.onclick = () => {
        const key = b.dataset.pbdone || "email";
        // Фиксируем прохождение Playbook в studioLog (раньше падало из-за опечатки recordStudio!)
        logStudio("playbook_" + key, "done", { correct: 1, max: 1, complete: true });
        window.ETS_REFRESH_BANNER?.();
        PS.anchorCat = key;
        startAnchorDrill(key, 1, key === "speaking");
        rerender();
        window.scrollTo(0, 0);
      };
    });
    const submitAnchor = () => {
      const inp = document.getElementById("anInput");
      const item = PS.drillQueue[PS.drillIdx];
      if (!inp || !item || PS.drillAns !== null) return;
      const val = inp.value.trim();
      if (!val) return;
      const ok = normPhrase(val) === normPhrase(item.en);
      PS.drillAns = { text: val, ok };
      savePhraseMastery(item.id, ok);
      rerender();
    };
    const asub = document.getElementById("anSubmit");
    if (asub) asub.onclick = submitAnchor;
    const ainp = document.getElementById("anInput");
    if (ainp) {
      if (PS.drillAns === null) setTimeout(() => ainp.focus(), 40);
      ainp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); submitAnchor(); } };
    }
    const apeek = document.getElementById("anPeek");
    if (apeek) apeek.onclick = () => {
      const item = PS.drillQueue[PS.drillIdx];
      if (!item) return;
      PS.drillAns = { text: "", ok: false };
      rerender();
    };
    const anext = document.getElementById("anNext");
    if (anext) anext.onclick = () => { PS.drillAns = null; PS.drillIdx++; rerender(); };
    const anNextPlan = document.getElementById("anNextPlan");
    if (anNextPlan) {
      if (window.ETS_NEXT_ACTION) {
        window.ETS_NEXT_ACTION.wire("anNextPlan", "phrases", "", () => { startAnchorDrill(PS.anchorCat, PS.drillLvl); rerender(); });
      } else {
        anNextPlan.onclick = () => window.ETS_LAUNCH_NEXT && window.ETS_LAUNCH_NEXT();
      }
    }

    const cat = document.getElementById("psCat");
    if (cat) cat.onchange = () => { PS.cat = cat.value; rerender(); };
    const sr = document.getElementById("psSearch");
    if (sr) {
      sr.oninput = () => {
        PS.q = sr.value;
        rerender();
        const el = document.getElementById("psSearch");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      };
    }
    document.querySelectorAll("[data-sayphrase]").forEach((b) => {
      b.onclick = () => speakNeural(b.dataset.sayphrase, "en-US-AriaNeural", "-4%", null);
    });
    document.querySelectorAll("[data-copyphrase]").forEach((b) => {
      b.onclick = () => {
        const old = b.textContent;
        navigator.clipboard.writeText(b.dataset.copyphrase).then(() => {
          b.textContent = "✓";
          setTimeout(() => (b.textContent = old), 900);
        });
      };
    });
  }

  /* =========================================================================
     5. WALK MODE («🎧 В пути» — студийные носители US/UK/CA/AU, активный разбор и анти-повтор)
     ========================================================================= */
  const LEGACY_WALK_IDS = new Set(["walk_dlg_lab", "walk_dlg_bakery", "walk_phrases_email", "walk_phrases_speak", "walk_lecture_memory"]);
  function getWalkEpisodes() {
    const bank = Array.isArray(window.ETS_WALK_BANK) && window.ETS_WALK_BANK.length ? window.ETS_WALK_BANK : [];
    return bank.length ? bank : WALK_EPISODES;
  }
  const WALK_EPISODES = [
    {
      id: "walk_dlg_lab",
      cat: "Диалог + разбор",
      title: "Бронь лаборатории",
      duration: "~2.5 мин",
      desc: "Диалог 2 носителей → русский разбор фразовых глаголов → медленный повтор с паузами → контрольный прогон.",
      segments: [
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Эпизод один. Конфликт брони в лаборатории. Этап первый: слушаем живой диалог в естественном темпе." },
        { pause_sec: 0.8 },
        { voice: "en-US-GuyNeural", rate: "-2%", text: "Hi, Ms. Bennett? I booked workbench four in the robotics lab for two o'clock, but there's a freshman class using the room right now." },
        { voice: "en-US-JennyNeural", rate: "-2%", text: "Oh, I'm so sorry. Professor Lin's section ran over because their power supply tripped. They'll be wrapping up in about fifteen minutes." },
        { voice: "en-US-GuyNeural", rate: "-2%", text: "Fifteen minutes is totally fine, except I need the high-speed camera calibrated before my four o'clock seminar." },
        { voice: "en-US-JennyNeural", rate: "-2%", text: "Tell you what. You can set up your camera on the spare optical table in Room 208 right now, and I'll unlock the cabinet so you don't lose any time." },
        { voice: "en-US-GuyNeural", rate: "-2%", text: "That would be huge. Thanks so much!" },
        { pause_sec: 1.2 },
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Этап второй: короткий разбор ключевых фраз. Ran over — занятие затянулось дольше расписания. Power supply tripped — сработал автомат, выбило блок питания. Wrapping up — уже заканчивают. Tell you what — разговорное: знаешь что, давай сделаем так. That would be huge — это было бы огромной помощью." },
        { pause_sec: 1.0 },
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Этап третий: медленный повтор. Повторяй вслух или про себя в паузу после носителя." },
        { voice: "en-US-JennyNeural", rate: "-18%", text: "Professor Lin's section ran over because their power supply tripped." },
        { pause_sec: 2.8 },
        { voice: "en-US-JennyNeural", rate: "-18%", text: "They will be wrapping up in about fifteen minutes." },
        { pause_sec: 2.5 },
        { voice: "en-US-JennyNeural", rate: "-18%", text: "Tell you what, you can set up your camera on the spare optical table right now." },
        { pause_sec: 3.0 },
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Этап четвёртый: контрольный прогон в быстром темпе. Заметь, насколько чище теперь слышится каждая фраза." },
        { voice: "en-US-GuyNeural", rate: "+4%", text: "Hi, Ms. Bennett? I booked workbench four in the robotics lab for two o'clock, but there's a freshman class using the room right now." },
        { voice: "en-US-JennyNeural", rate: "+4%", text: "Oh, I'm so sorry. Professor Lin's section ran over because their power supply tripped. They'll be wrapping up in about fifteen minutes." },
        { voice: "en-US-JennyNeural", rate: "+4%", text: "Tell you what. You can set up your camera on the spare optical table in Room 208 right now so you don't lose any time." },
      ],
    },
    {
      id: "walk_dlg_bakery",
      cat: "Диалог + разбор",
      title: "Заказ в пекарне",
      duration: "~2.2 мин",
      desc: "Бытовой диалог в пекарне + разбор 'didn't make it to', 'take 20% off' + shadowing с паузами.",
      segments: [
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Эпизод два. Путаница с заказом в пекарне. Этап первый: слушаем естественный диалог." },
        { voice: "en-GB-SoniaNeural", rate: "-2%", text: "Hi, I'm picking up a box of twenty croissants under the name Biarhovin. I called yesterday to switch half of them to almond." },
        { voice: "en-US-ChristopherNeural", rate: "-2%", text: "Let me check the ticket. Ah, I see twenty plain butter croissants packed here. The almond note didn't make it to the morning baker." },
        { voice: "en-GB-SoniaNeural", rate: "-2%", text: "Oh no, our guest speaker specifically asked for almond pastries, and the seminar starts in twenty minutes." },
        { voice: "en-US-ChristopherNeural", rate: "-2%", text: "Good news. A fresh tray of almond croissants is coming out of the oven in five minutes. I can swap ten right now and take twenty percent off for the wait." },
        { pause_sec: 1.0 },
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Разбор фраз. Under the name — заказ оформлен на имя. Didn't make it to the baker — заметка не дошла до пекаря. Coming out of the oven — вот-вот выйдут из печи. Swap ten — заменить десять штук. Take twenty percent off — сделать скидку двадцать процентов." },
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Теперь медленно. Повторяй в паузу." },
        { voice: "en-US-ChristopherNeural", rate: "-18%", text: "The almond note didn't make it to the morning baker." },
        { pause_sec: 2.6 },
        { voice: "en-US-ChristopherNeural", rate: "-18%", text: "I can swap ten right now and take twenty percent off for the wait." },
        { pause_sec: 3.0 },
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Контрольный прогон в быстром темпе." },
        { voice: "en-GB-SoniaNeural", rate: "+4%", text: "I called yesterday to switch half of them to almond, and the seminar starts in twenty minutes." },
        { voice: "en-US-ChristopherNeural", rate: "+4%", text: "A fresh tray is coming out of the oven in five minutes. I can swap ten right now and take twenty percent off for the wait." },
      ],
    },
    {
      id: "walk_phrases_email",
      cat: "Фразы · Shadowing",
      title: "Фразы для письма",
      duration: "~2.0 мин",
      desc: "Русский смысл → живой носитель → медленный повтор + пауза 2.5с, чтобы довести фразы до автоматизма.",
      segments: [
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Тренировка фраз для Email на шесть баллов. Сначала перевод, затем носитель в обычном и медленном темпе. Повторяй в паузу." },
        { voice: "ru-RU-DmitryNeural", rate: "+6%", text: "Пишу, чтобы уточнить насчёт моего заказа." },
        { voice: "en-US-AriaNeural", rate: "-2%", text: "I am writing to inquire about my upcoming order." },
        { voice: "en-US-AriaNeural", rate: "-18%", text: "I am writing to inquire about my upcoming order." },
        { pause_sec: 2.6 },
        { voice: "ru-RU-DmitryNeural", rate: "+6%", text: "Возможно ли перенести время выдачи на одиннадцать утра?" },
        { voice: "en-US-AriaNeural", rate: "-2%", text: "Would it be possible to move my pickup time to eleven a.m.?" },
        { voice: "en-US-AriaNeural", rate: "-18%", text: "Would it be possible to move my pickup time to eleven a.m.?" },
        { pause_sec: 2.8 },
        { voice: "ru-RU-DmitryNeural", rate: "+6%", text: "Не могли бы вы подтвердить, свободна ли аудитория в четверг?" },
        { voice: "en-US-AriaNeural", rate: "-2%", text: "Could you please confirm whether the room is available on Thursday?" },
        { voice: "en-US-AriaNeural", rate: "-18%", text: "Could you please confirm whether the room is available on Thursday?" },
        { pause_sec: 2.8 },
        { voice: "ru-RU-DmitryNeural", rate: "+6%", text: "Буду очень признателен, если вы пришлёте обновление до пятницы." },
        { voice: "en-US-AriaNeural", rate: "-2%", text: "I would greatly appreciate it if you could send an update by Friday." },
        { voice: "en-US-AriaNeural", rate: "-18%", text: "I would greatly appreciate it if you could send an update by Friday." },
        { pause_sec: 3.0 },
        { voice: "ru-RU-DmitryNeural", rate: "+6%", text: "Жду вашего ответа при первой возможности." },
        { voice: "en-US-AriaNeural", rate: "-2%", text: "I look forward to hearing from you at your earliest convenience." },
        { voice: "en-US-AriaNeural", rate: "-18%", text: "I look forward to hearing from you at your earliest convenience." },
        { pause_sec: 2.8 },
      ],
    },
    {
      id: "walk_phrases_speak",
      cat: "Фразы · Shadowing",
      title: "Фразы для Speaking",
      duration: "~2.0 мин",
      desc: "Готовые естественные входы в ответ за 5 секунд, реакция на студента и уступка C1.",
      segments: [
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Связки для Speaking и академической дискуссии на высший балл. Повторяй в паузу." },
        { voice: "ru-RU-DmitryNeural", rate: "+6%", text: "Хотя Майя приводит сильный аргумент, этот взгляд упускает важную деталь." },
        { voice: "en-CA-LiamNeural", rate: "-2%", text: "While Maya makes a compelling point, this perspective overlooks a key detail." },
        { voice: "en-CA-LiamNeural", rate: "-18%", text: "While Maya makes a compelling point, this perspective overlooks a key detail." },
        { pause_sec: 3.0 },
        { voice: "ru-RU-DmitryNeural", rate: "+6%", text: "А отвечая на вторую часть вашего вопроса, я бы сказал..." },
        { voice: "en-CA-LiamNeural", rate: "-2%", text: "And to answer the second part of your question, I would say..." },
        { voice: "en-CA-LiamNeural", rate: "-18%", text: "And to answer the second part of your question, I would say..." },
        { pause_sec: 2.8 },
        { voice: "ru-RU-DmitryNeural", rate: "+6%", text: "Не только это экономит время, но и резко снижает количество ошибок." },
        { voice: "en-CA-LiamNeural", rate: "-2%", text: "Not only does this save time, but it also sharply reduces errors." },
        { voice: "en-CA-LiamNeural", rate: "-18%", text: "Not only does this save time, but it also sharply reduces errors." },
        { pause_sec: 3.0 },
        { voice: "ru-RU-DmitryNeural", rate: "+6%", text: "Лично я определённо предпочитаю этот подход, прежде всего потому что..." },
        { voice: "en-CA-LiamNeural", rate: "-2%", text: "Personally, I definitely prefer this approach, primarily because..." },
        { voice: "en-CA-LiamNeural", rate: "-18%", text: "Personally, I definitely prefer this approach, primarily because..." },
        { pause_sec: 2.8 },
      ],
    },
    {
      id: "walk_lecture_memory",
      cat: "Мини-лекция + термины",
      title: "Интервальное повторение",
      duration: "~2.0 мин",
      desc: "Академическая лекция носителя → разбор терминов (cramming, retrieval, outperform) → повтор.",
      segments: [
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Мини-лекция формата TOEFL. Слушаем академическую речь британского лектора." },
        { voice: "en-GB-SoniaNeural", rate: "-4%", text: "Almost every student has tried cramming for an exam the night before, and noticed that two weeks later most of the material has vanished. Cognitive psychologists explain this through the spacing effect. When you review a new English phrase right as you are about to forget it, your brain has to work harder to retrieve the memory. That retrieval effort strengthens the neural pathway far more than passively rereading highlighted notes five times in one evening." },
        { pause_sec: 1.0 },
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Ключевые термины из лекции. Cramming — зубрёжка в последнюю ночь. Vanished — бесследно исчезло. Spacing effect — эффект интервального повторения. Retrieve the memory — активно извлечь из памяти. Neural pathway — нейронная связь. Outperform — стабильно превосходить по результату." },
        { voice: "ru-RU-DmitryNeural", rate: "+4%", text: "Повтори главную академическую фразу за лектором." },
        { voice: "en-GB-SoniaNeural", rate: "-16%", text: "Four thirty-minute study sessions spread across a week consistently outperform a single two-hour marathon." },
        { pause_sec: 3.2 },
      ],
    },
  ];

  const WS = {
    id: "", cat: "all", rate: 1.0, playing: false, position: 0, duration: 0, activeCue: -1,
    cues: [], transcriptOpen: false, loadError: "", justFinished: false,
  };
  const WALK_KEY = "toefl_walk_completed_v1";
  const nativeWalk = window.AndroidLab && typeof window.AndroidLab.walkingState === "function"
    ? window.AndroidLab : null;
  document.addEventListener("click", event => {
    if (!event.target.closest?.('[data-t="walk"], [data-go="walk"]')) return;
    if (!window.matchMedia("(max-width: 860px)").matches) return;
    requestAnimationFrame(() => document.getElementById("walkPlayer")?.scrollIntoView({ block: "start" }));
  });
  let WALK_AUDIO = null;
  let walkPoll = null;
  let nativeStartTimer = null;
  let nativeObserved = new Set();

  /* Анти-повтор синхронизирован между ПК и Pixel через studioLog (kind === 'walk') + localStorage! */
  function walkCompleted() {
    const out = new Set();
    try {
      const loc = JSON.parse(nativeWalk ? nativeWalk.walkingCompleted() : localStorage.getItem(WALK_KEY) || "[]");
      (Array.isArray(loc) ? loc : []).forEach(id => out.add(String(id)));
    } catch (_) {}
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      (Array.isArray(lab.studioLog) ? lab.studioLog : []).forEach(r => {
        if (r && r.kind === "walk" && r.id) out.add(String(r.id));
      });
    } catch (_) {}
    return out;
  }

  function filteredWalkEpisodes() {
    const all = getWalkEpisodes();
    return WS.cat === "all" ? all : all.filter(ep => ep.cat === WS.cat);
  }

  function nextWalk(after = "") {
    const done = walkCompleted();
    const list = filteredWalkEpisodes();
    const index = list.findIndex(ep => ep.id === after);
    const ordered = index < 0 ? list
      : [...list.slice(index + 1), ...list.slice(0, index)];
    return ordered.find(ep => !done.has(ep.id)) || getWalkEpisodes().find(ep => !done.has(ep.id) && ep.id !== after);
  }

  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function buildWalkCues(ep, duration) {
    const cues = [];
    for (const seg of ep.segments) {
      if (seg.pause_sec) {
        cues.push({ pause: true, weight: seg.pause_sec });
        continue;
      }
      const isRussian = seg.voice.startsWith("ru-");
      const rate = 1 + parseFloat(seg.rate || "0") / 100;
      const parts = seg.text.match(/[^.!?]+[.!?]*\s*/g) || [seg.text];
      for (const part of parts) {
        const text = part.trim();
        if (text) cues.push({ text, pause: false, isRussian, weight: text.length / ((isRussian ? 13.6 : 15) * rate) + 0.25 });
      }
    }
    const pauseTotal = cues.reduce((sum, cue) => sum + (cue.pause ? cue.weight : 0), 0);
    const speech = cues.reduce((sum, cue) => sum + (cue.pause ? 0 : cue.weight), 0);
    const scale = duration > pauseTotal + 1 ? (duration - pauseTotal) / speech : 1;
    let end = 0;
    return cues.map(cue => {
      const start = end;
      end += cue.weight * (cue.pause ? 1 : scale);
      return { ...cue, start, end };
    });
  }

  function walkTitle(ep) {
    return ep.title;
  }

  function viewWalk() {
    const all = getWalkEpisodes();
    const done = walkCompleted();
    const doneInBank = all.filter(x => done.has(x.id)).length;
    const ep = all.find(x => x.id === WS.id) || nextWalk();
    const replay = all.filter(x => done.has(x.id));
    const caption = WS.cues[WS.activeCue];
    const cats = [
      ["all", `Все новые (${all.length - doneInBank})`],
      ["talk", "🎓 Лекции"],
      ["ann", "📢 Объявления"],
      ["conv", "🗣️ Диалоги"],
      ["lnr", "🎤 Чанкинг LNR"],
    ];
    return `<section class="card" id="walkPlayer">
      <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <div>
          <h2 style="margin:0">🎧 В пути · Живые носители TOEFL</h2>
          <div class="sub">Студийные голоса US / UK / CA / AU + активные вопросы с паузой + разбор слов C1. Прослушанные не повторяются!</div>
        </div>
        <span class="pill p-acc" id="walkCount">${doneInBank} / ${all.length} пройдено</span>
      </div>
      <div class="row" style="gap:6px;margin-bottom:12px">
        ${cats.map(([k, lbl]) => `<button type="button" class="sm ${WS.cat === k ? "" : "ghost"}" data-walkcat="${k}">${lbl}</button>`).join("")}
      </div>
      ${ep ? `
        <div class="qbox-gold" style="margin:0 0 12px">
          <div class="row" style="justify-content:space-between;align-items:center;gap:8px">
            <div class="row" style="gap:6px">
              ${ep.catLabel ? `<span class="pill p-acc">${esc(ep.catLabel)}</span>` : ""}
              ${ep.accent ? `<span class="pill" style="font-size:11px">${esc(ep.accent)}</span>` : ""}
              ${ep.duration ? `<span class="sub">${esc(ep.duration)}</span>` : ""}
            </div>
            <div class="row" style="gap:4px">
              ${[0.9, 1.0, 1.15].map(r => `<button type="button" class="sm ${WS.rate === r ? "" : "ghost"}" style="padding:2px 8px;min-height:26px;font-size:11.5px" data-walkrate="${r}">${r}×</button>`).join("")}
            </div>
          </div>
          <h3 id="walkTitle" style="margin:8px 0 4px;font-size:18px;color:var(--ink)">${esc(walkTitle(ep))}</h3>
          ${ep.desc ? `<div class="sub" style="margin-bottom:10px">${esc(ep.desc)}</div>` : ""}
          <div id="walkNowCue" class="wsub-now" style="font-size:17px;line-height:1.6;margin:8px 0">
            ${caption ? (caption.pause ? `<span style="color:var(--gold);font-style:italic">⏸ Пауза — ответь в уме или повтори фразу вслух…</span>` : (caption.isRussian ? esc(caption.text) : wrapEn(caption.text))) : `<span class="sub">Нажми «▶︎ Слушать» — можно свернуть или заблокировать телефон, следующий свежий эпизод включится сам!</span>`}
          </div>
          <progress id="walkProgress" max="${WS.duration || 1}" value="${WS.position}" style="width:100%;height:6px"></progress>
          <div class="row" style="justify-content:space-between;align-items:center;margin-top:10px">
            <div class="row" style="gap:8px">
              <button id="walkPlayBtn">${WS.playing ? "⏸ Пауза" : WS.id ? "▶︎ Продолжить" : "▶︎ Слушать"}</button>
              <button class="sm ghost" id="walkNext" ${nextWalk(ep.id) ? "" : "disabled"}>Следующий новый ⏭</button>
            </div>
            <span class="sub" id="walkTime">${fmtSec(WS.position)} / ${fmtSec(WS.duration)}</span>
          </div>
        </div>
        <div id="walkError" class="sub" style="color:#F87171;margin-bottom:8px" ${WS.loadError ? "" : "hidden"}>${esc(WS.loadError)}</div>
        <details id="walkTranscript" ${WS.transcriptOpen ? "open" : ""}>
          <summary style="cursor:pointer;font-weight:700;color:var(--gold)">📜 Текст и сложные слова (клик по слову → в Словарь)</summary>
          ${window.ETS_VOCAB && ETS_VOCAB.legendHtml ? ETS_VOCAB.legendHtml() : ""}
          <div id="walkSubList" class="wsub-list" style="margin-top:6px">
          ${(WS.cues.length ? WS.cues : buildWalkCues(ep, 0)).filter(c => !c.pause).map(c =>
            `<div data-walkseek="${c.start}" style="padding:6px 8px;border-radius:8px;cursor:pointer;border-bottom:1px dashed var(--line);${c.isRussian ? "color:var(--mut);font-size:12.5px" : "font-size:14px;color:var(--ink)"}">${c.isRussian ? esc(c.text) : wrapEn(c.text)}</div>`).join("")}
          </div>
        </details>
      ` : `<div class="res ok" style="padding:16px"><b>✓ Все ${all.length} студийных эпизодов прослушаны!</b><div class="sub" style="margin-top:4px">Можешь переслушать любой на скорости 1.15× ниже или перейти к плану.</div></div>`}
      ${WS.justFinished && window.ETS_NEXT_ACTION ? window.ETS_NEXT_ACTION.renderCard("walk", "", "следующий эпизод", "walkBigNext") : ""}
      ${replay.length ? `<details style="margin-top:12px"><summary class="sub" style="cursor:pointer">✓ Прослушанные эпизоды (${replay.length}) — больше не повторяются автоматически</summary>
        <div class="row" style="margin-top:8px;gap:6px">${replay.map(x =>
          `<button class="sm ghost" data-walkreplay="${x.id}">✓ ${esc(walkTitle(x))}</button>`).join("")}</div></details>` : ""}
    </section>`;
  }

  function paintWalk() {
    const cue = WS.cues.findIndex(c => WS.position >= c.start && WS.position < c.end);
    const box = document.getElementById("walkNowCue");
    if (box && cue !== WS.activeCue) {
      WS.activeCue = cue;
      const row = WS.cues[cue];
      box.innerHTML = row ? (row.pause ? `<span style="color:var(--gold);font-style:italic">⏸ Пауза — ответь в уме или повтори фразу вслух…</span>` : (row.isRussian ? esc(row.text) : wrapEn(row.text))) : "";
    }
    const progress = document.getElementById("walkProgress");
    if (progress) {
      progress.max = WS.duration || 1;
      progress.value = WS.position;
      document.getElementById("walkTime").textContent = fmtSec(WS.position) + " / " + fmtSec(WS.duration);
      document.getElementById("walkPlayBtn").textContent = WS.playing ? "⏸ Пауза" : WS.id ? "▶︎ Продолжить" : "▶︎ Слушать";
    }
  }

  function renderWalkIfVisible(rerender) {
    if (document.getElementById("walkPlayer")) rerender();
  }

  function selectWalk(ep) {
    WS.id = ep ? ep.id : "";
    WS.duration = WS.position = 0;
    WS.cues = ep ? buildWalkCues(ep, 0) : [];
    WS.playing = false;
    WS.activeCue = -1;
    WS.loadError = "";
  }

  function walkFinished(id) {
    WS.justFinished = true;
    notifyWalkCompleted(id);
    const done = walkCompleted();
    done.add(id);
    try { localStorage.setItem(WALK_KEY, JSON.stringify([...done])); } catch (_) {}
  }

  function notifyWalkCompleted(id) {
    logStudio("walk", id, { complete: true });
    if (window.ETS_REFRESH_BANNER) window.ETS_REFRESH_BANNER();
  }

  function playWalk(ep, rerender) {
    if (!ep) return;
    selectWalk(ep);
    // Нативный плеер Android APK используем только для старых 5 встроенных ID; новые 20 студийных MP3 играют напрямую через Audio + MediaSession!
    if (nativeWalk && LEGACY_WALK_IDS.has(ep.id)) {
      nativeWalk.walkingPlay(ep.id);
      clearTimeout(nativeStartTimer);
      nativeStartTimer = setTimeout(() => readNativeWalk(rerender), 450);
      renderWalkIfVisible(rerender);
      return;
    }
    if (WALK_AUDIO) WALK_AUDIO.pause();
    const audio = new Audio("audio/walk/" + encodeURIComponent(ep.id) + ".mp3");
    audio.playbackRate = WS.rate || 1.0;
    WALK_AUDIO = audio;
    const refresh = () => {
      if (audio !== WALK_AUDIO) return;
      WS.position = audio.currentTime || 0;
      WS.playing = !audio.paused;
      paintWalk();
    };
    audio.onloadedmetadata = () => {
      if (audio !== WALK_AUDIO) return;
      WS.duration = audio.duration;
      audio.playbackRate = WS.rate || 1.0;
      WS.cues = buildWalkCues(ep, WS.duration);
      refresh();
      renderWalkIfVisible(rerender);
    };
    audio.ontimeupdate = audio.onplay = audio.onpause = audio.onseeked = refresh;
    audio.onended = () => {
      if (audio !== WALK_AUDIO) return;
      let heard = 0;
      for (let i = 0; i < audio.played.length; i++) heard += audio.played.end(i) - audio.played.start(i);
      if (heard >= Math.max(10, audio.duration * 0.7)) walkFinished(ep.id);
      const next = nextWalk(ep.id);
      if (next) playWalk(next, rerender);
      else { WALK_AUDIO = null; selectWalk(null); renderWalkIfVisible(rerender); }
    };
    audio.onerror = () => {
      if (audio !== WALK_AUDIO) return;
      WALK_AUDIO = null;
      WS.loadError = "Аудиофайл недоступен (проверь интернет или кэш).";
      renderWalkIfVisible(rerender);
    };
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: walkTitle(ep), artist: ep.accent || "TOEFL Lab" });
      navigator.mediaSession.setActionHandler("play", () => WALK_AUDIO && WALK_AUDIO.play().catch(() => {}));
      navigator.mediaSession.setActionHandler("pause", () => WALK_AUDIO && WALK_AUDIO.pause());
      navigator.mediaSession.setActionHandler("nexttrack", () => playWalk(nextWalk(WS.id), rerender));
    }
    audio.play().catch(() => {});
    renderWalkIfVisible(rerender);
  }

  function readNativeWalk(rerender) {
    const completed = walkCompleted();
    const fresh = [...completed].filter(id => !nativeObserved.has(id));
    nativeObserved = completed;
    fresh.forEach(notifyWalkCompleted);
    const current = JSON.parse(nativeWalk.walkingState());
    const ep = getWalkEpisodes().find(x => x.id === current.id);
    if (!ep) {
      if (fresh.length || WS.playing) {
        selectWalk(null);
        renderWalkIfVisible(rerender);
      }
      return;
    }
    const changed = current.id !== WS.id || current.duration !== WS.duration;
    WS.id = current.id;
    WS.position = current.position;
    WS.playing = current.playing;
    if (changed) {
      WS.duration = current.duration;
      WS.cues = buildWalkCues(ep, WS.duration);
      WS.activeCue = -1;
      renderWalkIfVisible(rerender);
    }
    paintWalk();
  }

  function wireWalk(rerender) {
    if (nativeWalk && !walkPoll) {
      nativeObserved = walkCompleted();
      walkPoll = setInterval(() => readNativeWalk(rerender), 250);
    }
    const all = getWalkEpisodes();
    const ep = all.find(x => x.id === WS.id) || nextWalk();
    document.querySelectorAll("[data-walkcat]").forEach(b => {
      b.onclick = () => {
        WS.cat = b.dataset.walkcat;
        const first = nextWalk();
        if (first && (!WS.playing)) selectWalk(first);
        rerender();
      };
    });
    document.querySelectorAll("[data-walkrate]").forEach(b => {
      b.onclick = () => {
        WS.rate = Number(b.dataset.walkrate) || 1.0;
        if (WALK_AUDIO) WALK_AUDIO.playbackRate = WS.rate;
        rerender();
      };
    });
    const pb = document.getElementById("walkPlayBtn");
    if (pb) pb.onclick = () => {
      if (nativeWalk && LEGACY_WALK_IDS.has(WS.id) && JSON.parse(nativeWalk.walkingState()).id) nativeWalk.walkingControl("toggle", 0);
      else if (WALK_AUDIO && WS.id) {
        if (WALK_AUDIO.paused) WALK_AUDIO.play().catch(() => {});
        else WALK_AUDIO.pause();
      } else playWalk(ep, rerender);
    };
    const nx = document.getElementById("walkNext");
    if (nx) nx.onclick = () => {
      playWalk(nextWalk(ep?.id), rerender);
    };
    const transcript = document.getElementById("walkTranscript");
    if (transcript) transcript.ontoggle = () => { WS.transcriptOpen = transcript.open; };
    document.querySelectorAll("[data-walkseek]").forEach(row => {
      row.onclick = e => {
        if (e.target.closest(".vw") || window.getSelection()?.toString()) return;
        const t = Number(row.dataset.walkseek);
        if (nativeWalk && LEGACY_WALK_IDS.has(WS.id)) nativeWalk.walkingControl("seek", t);
        else if (WALK_AUDIO) WALK_AUDIO.currentTime = t;
      };
    });
    document.querySelectorAll("[data-walkreplay]").forEach(button => {
      button.onclick = () => playWalk(all.find(x => x.id === button.dataset.walkreplay), rerender);
    });
    const wbn = document.getElementById("walkBigNext");
    if (wbn && window.ETS_NEXT_ACTION) {
      window.ETS_NEXT_ACTION.wire("walkBigNext", "walk", "", () => playWalk(nextWalk(ep?.id), rerender));
    }
  }


  return {
    cancelListening: ()=>LS.attempt?.controller?.abort(),
    viewListening,
    wireListening,
    openListeningMode(mode="choose", fresh=false) {
      const index=fresh?unseenStudioIndex("listening",mode):0;
      if(index<0) return false;
      if(fresh || LS.mode!==mode){ LS.attempt?.controller?.abort(); Object.assign(LS,{mode,idx:index,attempt:null}); }
      return true;
    },
    viewReading,
    wireReading,
    openReadingMode(mode="daily", fresh=false) {
      const index=fresh?unseenStudioIndex("reading",mode):0;
      if(index<0) return false;
      if(fresh || RS.mode!==mode) Object.assign(RS,{mode,idx:index,question:0,submitted:null,picked:{},ctwChecked:false});
      saveRsState();
      return true;
    },
    countFresh: countFreshStudio,
    getDoneIdSet,
    getReadingMode: () => RS.mode,
    getListeningMode: () => LS.mode,
    viewGrammar,
    wireGrammar,
    openGrammarRule,
    viewPhrases,
    wirePhrases,
    openAnchors: (cat) => { PS.tab = "anchors"; PS.anchorCat = cat || "email"; PS.anchorMode = "cards"; },
    openPlaybook: (cat, mode) => {
      PS.tab = "anchors";
      PS.anchorCat = cat || "email";
      if (mode === "drill1") { startAnchorDrill(PS.anchorCat, 1); }
      else if (mode === "drill2") { startAnchorDrill(PS.anchorCat, 2); }
      else { PS.anchorMode = mode || "playbook"; }
    },
    viewWalk,
    wireWalk,
    walkQueueVersion: 1,
    isWalkPlaying: () => WS.playing,
    speakNeural,
  };
})();
