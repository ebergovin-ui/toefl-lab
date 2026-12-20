/* TOEFL_STUDIOS.js — 4 интерактивные студии для BERNETICS · TOEFL Lab:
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
        const r = await fetch(base + "/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, voice: voice || "en-US-AriaNeural", rate: rate || "-4%" }),
        });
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

  async function speakDialogue(turns, rate, statusEl) {
    if (AUDIO_PLAYER) {
      try {
        AUDIO_PLAYER.pause();
        AUDIO_PLAYER.currentTime = 0;
      } catch (e) {}
      AUDIO_PLAYER = null;
    }
    const key = "dlg|" + (rate || "-4%") + "|" + turns.map((t) => t.text).join("|");
    if (TTS_CACHE[key]) {
      const a = new Audio(TTS_CACHE[key]);
      AUDIO_PLAYER = a;
      a.play().catch(() => {});
      return;
    }
    const st = window.ETS_AI ? window.ETS_AI.getStatus() : {};
    if (st.server && st.edge_tts) {
      if (statusEl) statusEl.textContent = "Синтез диалога двумя голосами носителей…";
      try {
        const base = window.ETS_AI.loadCfg().serverUrl.replace(/\/$/, "");
        const r = await fetch(base + "/api/tts-dialogue", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ turns, rate: rate || "-4%" }),
        });
        if (r.ok) {
          const url = URL.createObjectURL(await r.blob());
          TTS_CACHE[key] = url;
          const a = new Audio(url);
          AUDIO_PLAYER = a;
          if (statusEl) statusEl.textContent = "Идёт диалог (2 живых голоса)…";
          a.onended = () => {
            if (statusEl) statusEl.textContent = "Диалог завершён ✓";
          };
          a.play();
          return;
        }
      } catch (e) {}
    }
    speakNeural(turns.map((t) => t.text).join(" "), "en-US-AriaNeural", rate, statusEl);
  }

  /* =========================================================================
     1. LISTENING STUDIO
     ========================================================================= */
  const LS = { mode: "choose", idx: 0, rate: "-4%", picked: {} };

  function logStudio(kind, id) {
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      const arr = Array.isArray(lab.studioLog) ? lab.studioLog : [];
      const day = new Date().toDateString();
      const exists = arr.some((x) => x && x.kind === kind && x.id === String(id) && new Date(x.ts || 0).toDateString() === day);
      if (!exists) {
        arr.push({ kind, id: String(id), ts: Date.now() });
        lab.studioLog = arr.slice(-400);
        localStorage.setItem("toefl_lab_v1", JSON.stringify(lab));
      }
    } catch (e) {}
  }

  function viewListening() {
    const M = window.ETS_MEGA && window.ETS_MEGA.listening;
    if (!M) return `<div class="card">Банк Listening не загружен.</div>`;
    const modes = [
      ["choose", `Choose a Response (${M.choose.length})`],
      ["announcements", `Announcements (${M.announcements.length})`],
      ["conversations", `Conversations (${M.conversations.length})`],
      ["talks", `Academic Talks (${M.talks.length})`],
    ];
    let body = "";
    if (LS.mode === "choose") {
      const it = M.choose[LS.idx % M.choose.length];
      const pk = LS.picked[it.id];
      body = `
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <span class="pill p-acc">Задание ${(LS.idx % M.choose.length) + 1} из ${M.choose.length}</span>
          <div class="row">
            <button class="sm ghost" id="lsPrev">← Пред.</button>
            <button class="sm ghost" id="lsRand">🎲 Случайный</button>
            <button class="sm ghost" id="lsNext">След. →</button>
          </div>
        </div>
        <div class="qbox-gold">
          <div class="row" style="justify-content:space-between">
            <button id="lsPlay">▶︎ Прослушать фразу носителя</button>
            <span class="sub" id="lsAudioSt">Слушай первое слово и намерение спикера (берегись Echo Trap!)</span>
          </div>
          <details style="margin-top:10px"><summary class="sub" style="cursor:pointer">Показать текст фразы (после прослушивания)</summary>
            <div style="margin-top:6px;color:var(--ink)"><i>«${wrapEn(it.prompt)}»</i></div>
          </details>
        </div>
        <div class="metro-options">
          ${it.options
            .map((o, i) => {
              let cls = "ghost";
              if (pk != null) {
                if (i === it.ans) cls = "";
                else if (i === pk) cls = "ghost";
              }
              const border =
                pk != null
                  ? i === it.ans
                    ? "border-color:var(--ok);background:rgba(16,185,129,.16);color:#fff"
                    : i === pk
                    ? "border-color:var(--bad);background:rgba(239,68,68,.15);color:#F87171"
                    : ""
                  : "";
              return `<button class="${cls}" style="text-align:left;${border}" data-lsopt="${i}" ${pk != null ? "disabled" : ""}><b>${String.fromCharCode(65 + i)}.</b> ${esc(o)}</button>`;
            })
            .join("")}
        </div>
        ${
          pk != null
            ? `<div class="res ${pk === it.ans ? "ok" : "bad"}"><b>${pk === it.ans ? "Верно ✓" : "Ошибка · правильный ответ " + String.fromCharCode(65 + it.ans)}</b>
               <div class="note" style="margin-top:6px;color:var(--ink)">${esc(it.why)}</div></div>`
            : ""
        }`;
    } else {
      const list = M[LS.mode];
      const it = list[LS.idx % list.length];
      const isConv = LS.mode === "conversations";
      body = `
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <div class="row">
            <select id="lsPickItem" style="width:auto">${list.map((x, i) => `<option value="${i}" ${i === LS.idx % list.length ? "selected" : ""}>${i + 1}. ${esc(x.title)}</option>`).join("")}</select>
            <button class="sm ghost" id="lsRand">🎲 Случайный</button>
          </div>
          <span class="pill p-acc">${isConv ? "2 голоса носителей" : "Живой голос Neural TTS"}</span>
        </div>
        <div class="qbox-gold">
          <div class="row" style="justify-content:space-between">
            <button id="lsPlayLong">▶︎ Включить аудио (${esc(it.title)})</button>
            <span class="sub" id="lsAudioSt">Сначала слушай без текста — делай короткие заметки</span>
          </div>
          <details style="margin-top:10px"><summary class="sub" style="cursor:pointer">Показать расшифровку (Transcript · нажми на любое слово для перевода)</summary>
            <div class="note" style="margin-top:8px;color:var(--ink);white-space:pre-wrap">${
              isConv ? it.turns.map((t, k) => `Спикер ${(k % 2) + 1}: ${wrapEn(t.text)}`).join("\n\n") : wrapEn(it.script)
            }</div>
          </details>
        </div>
        ${it.questions
          .map((q, qi) => {
            const qkey = it.id + "-q" + qi;
            const pk = LS.picked[qkey];
            return `<div class="qbox">
              <div style="font-weight:600;margin-bottom:8px">${qi + 1}. ${wrapEn(q.q)}</div>
              <div class="metro-options">
                ${q.options
                  .map((o, oi) => {
                    const style =
                      pk != null
                        ? oi === q.ans
                          ? "border-color:var(--ok);background:rgba(16,185,129,.16);color:#fff"
                          : oi === pk
                          ? "border-color:var(--bad);background:rgba(239,68,68,.15);color:#F87171"
                          : ""
                        : "";
                    return `<button class="ghost" style="text-align:left;${style}" data-lsq="${qkey}" data-lsoi="${oi}" ${pk != null ? "disabled" : ""}><b>${String.fromCharCode(65 + oi)}.</b> ${esc(o)}</button>`;
                  })
                  .join("")}
              </div>
              ${pk != null ? `<div class="note" style="margin-top:6px;color:${pk === q.ans ? "#34D399" : "#F87171"}"><b>${pk === q.ans ? "Верно ✓" : "Правильно: " + String.fromCharCode(65 + q.ans)}</b> — ${esc(q.why)}</div>` : ""}
            </div>`;
          })
          .join("")}`;
    }

    return `<div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <div><h2 style="margin:0">Listening Studio · Формат 2026</h2>
        <div class="sub">Настоящее аудирование с живыми голосами носителей (US / CA / UK) и разбором ловушек ETS.</div></div>
        <select id="lsRate" style="width:auto">
          <option value="-12%" ${LS.rate === "-12%" ? "selected" : ""}>Темп 0.9× (учебный)</option>
          <option value="-4%" ${LS.rate === "-4%" ? "selected" : ""}>Темп 1.0× (как на TOEFL)</option>
          <option value="+8%" ${LS.rate === "+8%" ? "selected" : ""}>Темп 1.1× (ускоренный)</option>
        </select>
      </div>
      <div class="row" style="margin-bottom:14px">
        ${modes.map(([k, lbl]) => `<button class="sm ${LS.mode === k ? "" : "ghost"}" data-lsmode="${k}">${lbl}</button>`).join("")}
      </div>
      ${body}
    </div>`;
  }

  function wireListening(rerender) {
    const M = window.ETS_MEGA && window.ETS_MEGA.listening;
    if (!M) return;
    document.querySelectorAll("[data-lsmode]").forEach((b) => {
      b.onclick = () => {
        LS.mode = b.dataset.lsmode;
        LS.idx = 0;
        rerender();
      };
    });
    const rt = document.getElementById("lsRate");
    if (rt) rt.onchange = () => { LS.rate = rt.value; };
    const pv = document.getElementById("lsPrev");
    if (pv) pv.onclick = () => { LS.idx = (LS.idx - 1 + M.choose.length) % M.choose.length; rerender(); };
    const nx = document.getElementById("lsNext");
    if (nx) nx.onclick = () => { LS.idx = (LS.idx + 1) % M.choose.length; rerender(); };
    const rnd = document.getElementById("lsRand");
    if (rnd) rnd.onclick = () => {
      const len = M[LS.mode].length;
      if (len > 1) { let r = LS.idx; while (r === LS.idx) r = Math.floor(Math.random() * len); LS.idx = r; rerender(); }
    };
    const pk = document.getElementById("lsPickItem");
    if (pk) pk.onchange = () => { LS.idx = Number(pk.value); rerender(); };

    const pl = document.getElementById("lsPlay");
    if (pl) {
      const it = M.choose[LS.idx % M.choose.length];
      const voices = ["en-US-AriaNeural", "en-US-GuyNeural", "en-CA-LiamNeural", "en-GB-SoniaNeural"];
      pl.onclick = () => speakNeural(it.prompt, voices[LS.idx % voices.length], LS.rate, document.getElementById("lsAudioSt"));
    }
    const plLong = document.getElementById("lsPlayLong");
    if (plLong) {
      const it = M[LS.mode][LS.idx % M[LS.mode].length];
      plLong.onclick = () => {
        const st = document.getElementById("lsAudioSt");
        if (LS.mode === "conversations") speakDialogue(it.turns, LS.rate, st);
        else speakNeural(it.script, it.voice, LS.rate, st);
      };
    }
    document.querySelectorAll("[data-lsopt]").forEach((b) => {
      b.onclick = () => {
        const it = M.choose[LS.idx % M.choose.length];
        LS.picked[it.id] = Number(b.dataset.lsopt);
        logStudio("list_choose", it.id);
        rerender();
      };
    });
    document.querySelectorAll("[data-lsq]").forEach((b) => {
      b.onclick = () => {
        LS.picked[b.dataset.lsq] = Number(b.dataset.lsoi);
        logStudio("list_" + LS.mode, String(b.dataset.lsq).split("-q")[0]);
        rerender();
      };
    });
  }

  /* =========================================================================
     2. READING STUDIO (Complete the Words C-Test + Daily Life + Academic)
     ========================================================================= */
  const RS = { mode: "ctw", idx: 0, picked: {}, ctwChecked: false };

  function viewReading() {
    const R = window.ETS_MEGA && window.ETS_MEGA.reading;
    if (!R) return `<div class="card">Банк Reading не загружен.</div>`;
    const modes = [
      ["ctw", `Complete the Words · C-Test (${R.ctw.length})`],
      ["daily", `Read in Daily Life (${R.daily.length})`],
      ["academic", `Academic Passages (${R.academic.length})`],
    ];
    let body = "";
    if (RS.mode === "ctw") {
      const it = R.ctw[RS.idx % R.ctw.length];
      let bi = 0;
      const htmlText = String(it.text || "").replace(/([A-Za-z']*)\{([^}]+)\}|([^{}]+)/g, (m, pref, ans, plain) => {
        if (ans !== undefined) {
          const id = `ctw_${bi++}`;
          const w = Math.max(46, ans.length * 11 + 14);
          return `${esc(pref)}<input type="text" data-ctw-ans="${esc(ans)}" id="${id}" autocomplete="off" spellcheck="false" style="display:inline-block;width:${w}px;padding:2px 6px;margin:0 2px;font-family:'JetBrains Mono',monospace;font-size:14px;border-bottom:2px solid var(--gold);border-radius:5px;text-align:left">`;
        }
        return wrapEn(plain);
      });
      body = `
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <div class="row">
            <select id="rsPick" style="width:auto">${R.ctw.map((x, i) => `<option value="${i}" ${i === RS.idx % R.ctw.length ? "selected" : ""}>${i + 1}. ${esc(x.title)}</option>`).join("")}</select>
            <button class="sm ghost" id="rsRand">🎲 Случайный</button>
          </div>
          <span class="pill p-acc">10 пропусков · орфография важна</span>
        </div>
        <div class="qbox" style="font-size:15.5px;line-height:2.1">${htmlText}</div>
        <div class="row">
          <button class="sm" id="ctwCheck">Проверить все пропуски</button>
          <button class="sm ghost" id="ctwReveal">Показать правильные окончания</button>
          <span class="sub" id="ctwRes"></span>
        </div>`;
    } else {
      const list = R[RS.mode];
      const it = list[RS.idx % list.length];
      body = `
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <div class="row">
            <select id="rsPick" style="width:auto">${list.map((x, i) => `<option value="${i}" ${i === RS.idx % list.length ? "selected" : ""}>${i + 1}. ${esc(x.title)}</option>`).join("")}</select>
            <button class="sm ghost" id="rsRand">🎲 Случайный</button>
          </div>
          <span class="pill p-acc">${RS.mode === "daily" ? "Сканируй даты и условия!" : "Академический пассаж"}</span>
        </div>
        <div class="qbox" style="white-space:pre-wrap;line-height:1.75;color:var(--ink);font-size:15px">${wrapEn(it.text)}</div>
        ${it.questions
          .map((q, qi) => {
            const qk = it.id + "-q" + qi;
            const pk = RS.picked[qk];
            return `<div class="qbox">
              <div style="font-weight:600;margin-bottom:8px">${qi + 1}. ${wrapEn(q.q)}</div>
              <div class="metro-options">
                ${q.options
                  .map((o, oi) => {
                    const style =
                      pk != null
                        ? oi === q.ans
                          ? "border-color:var(--ok);background:rgba(16,185,129,.16);color:#fff"
                          : oi === pk
                          ? "border-color:var(--bad);background:rgba(239,68,68,.15);color:#F87171"
                          : ""
                        : "";
                    return `<button class="ghost" style="text-align:left;${style}" data-rsq="${qk}" data-rsoi="${oi}" ${pk != null ? "disabled" : ""}><b>${String.fromCharCode(65 + oi)}.</b> ${esc(o)}</button>`;
                  })
                  .join("")}
              </div>
              ${pk != null ? `<div class="note" style="margin-top:6px;color:${pk === q.ans ? "#34D399" : "#F87171"}"><b>${pk === q.ans ? "Верно ✓" : "Правильно: " + String.fromCharCode(65 + q.ans)}</b> — ${esc(q.why)}</div>` : ""}
            </div>`;
          })
          .join("")}`;
    }

    return `<div class="card">
      <div style="margin-bottom:12px">
        <h2 style="margin:0">Reading Studio · 3 типа заданий TOEFL 2026</h2>
        <div class="sub">Complete the Words (C-Test), Read in Daily Life и короткие академические тексты · <b>нажми на любое слово или выдели фразу</b>, чтобы перевести и сохранить в словарь.</div>
      </div>
      <div class="row" style="margin-bottom:14px">
        ${modes.map(([k, lbl]) => `<button class="sm ${RS.mode === k ? "" : "ghost"}" data-rsmode="${k}">${lbl}</button>`).join("")}
      </div>
      ${body}
    </div>`;
  }

  function wireReading(rerender) {
    document.querySelectorAll("[data-rsmode]").forEach((b) => {
      b.onclick = () => {
        RS.mode = b.dataset.rsmode;
        RS.idx = 0;
        rerender();
      };
    });
    const pk = document.getElementById("rsPick");
    if (pk) pk.onchange = () => { RS.idx = Number(pk.value); rerender(); };
    const rrnd = document.getElementById("rsRand");
    if (rrnd) rrnd.onclick = () => {
      const R = window.ETS_MEGA && window.ETS_MEGA.reading;
      const len = R && R[RS.mode] ? R[RS.mode].length : 0;
      if (len > 1) { let r = RS.idx; while (r === RS.idx) r = Math.floor(Math.random() * len); RS.idx = r; rerender(); }
    };
    const chk = document.getElementById("ctwCheck");
    if (chk) {
      chk.onclick = () => {
        let ok = 0, tot = 0;
        document.querySelectorAll("[data-ctw-ans]").forEach((inp) => {
          tot++;
          const want = inp.dataset.ctwAns.toLowerCase();
          const got = inp.value.trim().toLowerCase();
          if (got === want) {
            ok++;
            inp.style.borderColor = "var(--ok)";
            inp.style.background = "rgba(16,185,129,.18)";
          } else {
            inp.style.borderColor = "var(--bad)";
            inp.style.background = "rgba(239,68,68,.16)";
          }
        });
        const R = window.ETS_MEGA && window.ETS_MEGA.reading;
        const ctwIt = R && R.ctw && R.ctw[RS.idx];
        logStudio("read_ctw", (ctwIt && ctwIt.id) || ("ctw-" + RS.idx));
        const r = document.getElementById("ctwRes");
        if (r) r.innerHTML = `<b style="color:var(--gold)">Результат: ${ok} из ${tot}</b> <span class="sub">· засчитано ✓</span>`;
      };
    }
    const rev = document.getElementById("ctwReveal");
    if (rev) {
      rev.onclick = () => {
        document.querySelectorAll("[data-ctw-ans]").forEach((inp) => {
          inp.value = inp.dataset.ctwAns;
          inp.style.borderColor = "var(--gold)";
        });
      };
    }
    document.querySelectorAll("[data-rsq]").forEach((b) => {
      b.onclick = () => {
        RS.picked[b.dataset.rsq] = Number(b.dataset.rsoi);
        logStudio("read_" + RS.mode, String(b.dataset.rsq).split("-q")[0]);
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
          <div class="note" style="margin-top:4px;color:#FBBF24"><b>⚠ Ловушка TOEFL:</b> ${esc(t.trap)}</div>
          ${
            Array.isArray(t.guide) && t.guide.length
              ? `<div style="display:grid;gap:8px;margin:10px 0">
                  ${t.guide
                    .map(
                      (sec) => `<div style="background:rgba(255,255,255,.03);border:1px solid var(--line);border-radius:10px;padding:10px 12px">
                        <div style="font-weight:700;color:var(--gold);margin-bottom:6px;font-size:13.5px">${esc(sec.title)}</div>
                        <div style="display:grid;gap:5px">
                          ${(sec.rows || [])
                            .map(
                              ([k, v]) => `<div style="font-size:13px;line-height:1.5"><b style="color:#fff">${esc(k)}:</b> <span style="color:var(--ink)">${esc(v)}</span></div>`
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
                                  ? "border-color:var(--ok);background:rgba(16,185,129,.2);color:#fff"
                                  : pk === opt
                                  ? "border-color:var(--bad);color:#F87171"
                                  : ""
                                : "";
                            return `<button class="sm ghost" style="${st}" data-gq="${qk}" data-gval="${esc(opt)}" ${pk != null ? "disabled" : ""}>${esc(opt)}</button>`;
                          })
                          .join("")}
                        ${pk != null ? `<span class="sub" style="color:${pk === okAns ? "#34D399" : "#F87171"}">${pk === okAns ? "✓ " : "✗ "}${esc(why)}</span>` : ""}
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
          <div class="note" style="margin-top:6px;color:#FBBF24">${esc(c.trap)}</div>
          ${
            Array.isArray(c.guide) && c.guide.length
              ? `<div style="display:grid;gap:8px;margin:10px 0">
                  ${c.guide
                    .map(
                      (sec) => `<div style="background:rgba(255,255,255,.03);border:1px solid var(--line);border-radius:10px;padding:10px 12px">
                        <div style="font-weight:700;color:var(--gold);margin-bottom:6px;font-size:13.5px">${esc(sec.title)}</div>
                        <div style="display:grid;gap:5px">
                          ${(sec.rows || [])
                            .map(
                              ([k, v]) => `<div style="font-size:13px;line-height:1.5"><b style="color:#fff">${esc(k)}:</b> <span style="color:var(--ink)">${esc(v)}</span></div>`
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
  const PS = { tab: "anchors", anchorCat: "email", anchorMode: "playbook", drillLvl: 1, drillIdx: 0, drillAns: null, drillQueue: [], cat: "ALL", q: "" };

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
  function startAnchorDrill(cat, lvl) {
    const A = window.ETS_ANCHORS;
    if (!A) return;
    PS.anchorMode = "drill";
    PS.drillLvl = lvl || PS.drillLvl || 1;
    PS.drillIdx = 0;
    PS.drillAns = null;
    const pm = loadPhraseMastery();
    const pool = A.list.filter((x) => cat === "all" || x.cat === cat).slice();
    // Сначала невыученные (streak < 2), потом случайный порядок
    pool.sort((a, b) => (Number(pm[a.id] || 0) >= 2 ? 1 : 0) - (Number(pm[b.id] || 0) >= 2 ? 1 : 0) || (Math.random() - 0.5));
    PS.drillQueue = pool;
  }

  function viewPlaybookHtml(cat) {
    const P = window.ETS_PLAYBOOKS;
    const key = (cat === "email" || cat === "disc" || cat === "speaking") ? cat : "email";
    const pb = P && P[key];
    if (!pb) return `<p class="note">Гайд с примерами загружается…</p>`;
    const renderParts = (parts) => (parts || []).map(([kind, txt]) => {
      const safe = esc(txt).replace(/\n/g, "<br>");
      if (kind === "a") return `<span style="background:rgba(255,208,0,.16);color:#FDE68A;border-bottom:1.5px solid rgba(255,208,0,.55);padding:1px 3px;border-radius:4px;font-weight:600">${safe}</span>`;
      if (kind === "d") return `<span style="background:rgba(34,197,94,.16);color:#86EFAC;border-bottom:1.5px solid rgba(34,197,94,.5);padding:1px 3px;border-radius:4px">${safe}</span>`;
      return safe;
    }).join("");
    const plainOf = (parts) => (parts || []).map(([, txt]) => txt).join("").replace(/\s+/g, " ").trim();

    return `
      <div class="qbox-gold" style="margin-bottom:12px">
        <div style="font-weight:800;color:var(--gold);font-size:15.5px;margin-bottom:8px">⏱ ${esc(pb.title)}</div>
        <div style="display:grid;gap:6px">
          ${(pb.timing || []).map(([t, d]) => `<div style="font-size:13.5px;line-height:1.5"><code style="color:var(--gold)">${esc(t)}</code> <span style="color:var(--ink)">${esc(d)}</span></div>`).join("")}
        </div>
      </div>
      <div class="grid g2" style="margin-bottom:14px">
        <div class="qbox" style="margin:0">
          <div style="font-weight:700;color:#4ADE80;margin-bottom:8px">⚡ Лайфхаки экономии времени и +1.0 балла</div>
          <div style="display:grid;gap:8px">
            ${(pb.hacks || []).map(([k, v]) => `<div style="font-size:13px;line-height:1.5"><b style="color:#fff">${esc(k)}:</b> <span style="color:var(--ink)">${esc(v)}</span></div>`).join("")}
          </div>
        </div>
        <div class="qbox" style="margin:0;border-color:rgba(239,68,68,.4)">
          <div style="font-weight:700;color:#F87171;margin-bottom:8px">❌ Что НЕ делать (частые потери балла)</div>
          <ul style="margin:0;padding-left:18px;display:grid;gap:7px;font-size:13px;line-height:1.5;color:var(--ink)">
            ${(pb.donts || []).map((x) => `<li>${esc(x)}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px">
        <h3 style="margin:0;color:#fff">🏆 Эталонные примеры уровня 6.0 (${(pb.samples || []).length} шт.)</h3>
        <div class="row" style="gap:8px;font-size:12px">
          <span style="background:rgba(255,208,0,.16);color:#FDE68A;padding:2px 7px;border-radius:6px">Золотой = фраза-якорь (экономит время)</span>
          <span style="background:rgba(34,197,94,.16);color:#86EFAC;padding:2px 7px;border-radius:6px">Зелёный = конкретика (+балл)</span>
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
            <div style="background:#121318;border:1px solid var(--line);border-radius:10px;padding:12px 14px;font-size:14px;line-height:1.68;color:#E5E7EB">${renderParts(sp.parts)}</div>
            <div class="note" style="margin-top:8px;color:#86EFAC"><b>Почему это 6.0:</b> ${esc(sp.why6)}</div>
          </div>`;
        }).join("")}
      </div>
      <div class="qbox" style="margin-top:14px;border:1.5px solid rgba(34,197,94,.55);background:rgba(16,185,129,.1);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
        <div><b style="color:#86EFAC">Разобрал примеры и тайминг?</b><div class="sub">Следующий шаг — вбить фразы-якоря в память в тренажёре (Уровень 1 → Уровень 2)!</div></div>
        <button class="sm" style="background:#22C55E;color:#052e16;font-weight:800" data-pbdone="${esc(key)}">✓ Прочитал примеры → Заучивать фразы →</button>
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
      <div class="row" style="margin-bottom:12px">
        <button class="sm ${PS.anchorMode === "playbook" ? "" : "ghost"}" data-amode="playbook">🏆 Примеры 6.0 + лайфхаки</button>
        <button class="sm ${PS.anchorMode === "cards" ? "" : "ghost"}" data-amode="cards">👀 Карточки и озвучка</button>
        <button class="sm ${PS.anchorMode === "drill" && PS.drillLvl === 1 ? "" : "ghost"}" data-adrill="1">✍️ Тренажёр · Уровень 1 (пропуски)</button>
        <button class="sm ${PS.anchorMode === "drill" && PS.drillLvl === 2 ? "" : "ghost"}" data-adrill="2">🔥 Тренажёр · Уровень 2 (с нуля по памяти)</button>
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
          <div class="row" style="margin-top:10px">
            <button class="sm" data-adrill="${PS.drillLvl}">Пройти ещё раз</button>
            <button class="sm ghost" data-adrill="${PS.drillLvl === 1 ? 2 : 1}">Переключить на Уровень ${PS.drillLvl === 1 ? "2 (с нуля)" : "1 (пропуски)"}</button>
            <button class="sm ghost" data-amode="cards">К списку карточек</button>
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
        <div style="font-size:17px;font-weight:700;color:#fff;margin-bottom:6px">${esc(item.ru)}</div>
        <div class="sub" style="margin-bottom:10px">${esc(item.tip)}</div>
        ${PS.drillLvl === 1 ? `<div class="note" style="font-family:'JetBrains Mono',monospace;font-size:15px;color:var(--gold);background:#141519;padding:10px 12px;border-radius:10px;margin-bottom:10px">${esc(item.gap)}</div>` : `<div class="sub" style="color:#FBBF24;margin-bottom:8px">Напечатай всю фразу целиком по памяти (запятые и регистр не важны${/\[Name\]/.test(item.en) ? "; вместо [Name] можно написать name" : ""}):</div>`}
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
          <div style="margin-top:6px;font-family:'JetBrains Mono',monospace;color:#fff;font-size:14.5px">${esc(item.en)}</div>
        </div>
        <button id="anNext" style="margin-top:10px">${PS.drillIdx + 1 >= PS.drillQueue.length ? "Итоги круга →" : "Следующая фраза →"}</button>` : ""}
      </div>`;
    }

    return header + `<div class="grid g2">${catList.map((it) => {
      const streak = Number(pm[it.id] || 0);
      const done = streak >= 2;
      return `<div class="qbox" style="margin:0;display:flex;flex-direction:column;gap:6px;${done ? "border:1.5px solid #22C55E;background:rgba(16,185,129,.14)" : ""}">
        <div class="row" style="justify-content:space-between;align-items:center">
          <span class="sub" style="color:${done ? "#86EFAC" : "var(--gold)"};font-weight:700">${done ? "✓ " : ""}${esc(it.role)}</span>
          <div class="row" style="gap:5px">
            <span class="pill p-acc">+${it.words} слов</span>
            ${done ? `<span class="pill p-ok">Выучена</span>` : ""}
          </div>
        </div>
        <div style="font-size:14.5px;font-weight:700;color:#fff;line-height:1.45">${esc(it.en)}</div>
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
    document.querySelectorAll("[data-amark]").forEach((b) => {
      b.onclick = () => { savePhraseMastery(b.dataset.amark, true); savePhraseMastery(b.dataset.amark, true); rerender(); };
    });
    document.querySelectorAll("[data-pbdone]").forEach((b) => {
      b.onclick = () => {
        const key = b.dataset.pbdone || "email";
        recordStudio("playbook_" + key, "done", 1, 1);
        PS.anchorCat = key;
        startAnchorDrill(key, 1);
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
     5. WALK MODE («🎧 В наушники» — руки свободны по дороге в школу)
     ========================================================================= */
  const WALK_EPISODES = [
    {
      id: "walk_dlg_lab",
      cat: "Диалог + разбор",
      title: "1. Конфликт брони в лаборатории (Lab Booking Conflict)",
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
      title: "2. Путаница с заказом в пекарне (Bakery Order Mix-Up)",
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
      title: "3. Топ-8 фраз для Email на Band 6.0 (с паузами для повтора)",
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
      title: "4. Связки для Speaking и Discussion на Band 6.0",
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
      title: "5. Мини-лекция: Как интервальный повтор побеждает зубрёжку",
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
    idx: 0,
    autoNext: true,
    loading: false,
    playing: false,
    audioUrl: "",
    showSubs: true,
    autoScroll: true,
    cues: [],
    cuesEpId: "",
    activeCue: -1,
    duration: 0,
    pendingSeek: null,
  };
  let WALK_AUDIO = null;

  const VOICE_META = {
    "ru-RU-DmitryNeural": { label: "Диктор · RU", isRu: true, color: "#94A3B8" },
    "en-US-GuyNeural": { label: "Guy · US", isRu: false, color: "#60A5FA" },
    "en-US-JennyNeural": { label: "Jenny · US", isRu: false, color: "#F472B6" },
    "en-GB-SoniaNeural": { label: "Sonia · UK", isRu: false, color: "#A78BFA" },
    "en-US-ChristopherNeural": { label: "Chris · US", isRu: false, color: "#34D399" },
    "en-US-AriaNeural": { label: "Aria · US", isRu: false, color: "#FBBF24" },
    "en-CA-LiamNeural": { label: "Liam · CA", isRu: false, color: "#38BDF8" },
  };

  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  /* Строит покадровую таймлайн-разметку субтитров эпизода (разбивая длинные абзацы на предложения) */
  function buildWalkCues(ep, totalDur) {
    const raw = [];
    for (const seg of ep.segments || []) {
      if (seg.pause_sec) {
        raw.push({ pause: Number(seg.pause_sec), weight: Number(seg.pause_sec) });
        continue;
      }
      const vm = VOICE_META[seg.voice] || {
        label: String(seg.voice || "").startsWith("ru-") ? "Диктор · RU" : "Speaker · EN",
        isRu: String(seg.voice || "").startsWith("ru-"),
        color: "#FBBF24",
      };
      const rm = String(seg.rate || "0%").match(/([+-]?\d+)/);
      const ratePct = rm ? Number(rm[1]) : 0;
      const rateMul = 1 / Math.max(0.55, 1 + ratePct / 100);
      const slowTag = ratePct <= -12 ? " · медленно" : (ratePct >= 4 && !vm.isRu ? " · быстро" : "");
      const txt = String(seg.text || "").trim();
      const parts = txt.length > 115 ? txt.split(/(?<=[.!?])\s+/).filter(Boolean) : [txt];
      for (const p of parts) {
        const chars = p.replace(/\s+/g, " ").length;
        const punct = (p.match(/[.!?—]/g) || []).length * 0.28 + (p.match(/[,;:]/g) || []).length * 0.14;
        const cps = vm.isRu ? 13.6 : 15.0;
        const est = (chars / cps) * rateMul + punct + 0.2;
        raw.push({
          pause: 0,
          text: p,
          label: vm.label + slowTag,
          isRu: vm.isRu,
          color: vm.color,
          est,
        });
      }
    }
    const pauseSum = raw.reduce((a, c) => a + (c.pause || 0), 0);
    const speechEst = raw.reduce((a, c) => a + (c.pause ? 0 : c.est), 0) || 1;
    let speechScale = 1;
    let pauseScale = 1;
    if (totalDur && totalDur > 5) {
      if (totalDur > pauseSum + 2) {
        speechScale = (totalDur - pauseSum) / speechEst;
      } else {
        const all = totalDur / Math.max(1, pauseSum + speechEst);
        speechScale = all;
        pauseScale = all;
      }
    }
    let cursor = 0;
    return raw.map((c, idx) => {
      const dur = c.pause ? c.pause * pauseScale : c.est * speechScale;
      const start = cursor;
      cursor += dur;
      return Object.assign({}, c, { idx, start, end: cursor });
    });
  }

  function renderWalkNowCue(cue) {
    if (!cue) {
      return `<div class="sub" style="padding:8px 2px">Нажми <b>«▶︎ Запустить»</b> — здесь будет бежать текущая фраза. На любое английское слово можно нажать для перевода и сохранения в словарь.</div>`;
    }
    if (cue.pause) {
      return `<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px">
          <span class="pill" style="background:rgba(255,208,0,.18);color:var(--gold);border:1px solid var(--gold-border)">⏸ Пауза · ${cue.pause} с</span>
          <span class="sub">${fmtSec(cue.start)}</span>
        </div>
        <div style="font-size:18px;font-weight:700;color:var(--gold);line-height:1.45">Повтори предыдущую фразу вслух или про себя…</div>
        <div class="wsub-prog"><i id="walkCueBar" style="width:0%"></i></div>`;
    }
    return `<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px">
        <span class="pill" style="background:rgba(255,255,255,.06);color:${cue.color};border:1px solid rgba(255,255,255,.12)">${esc(cue.label)}</span>
        <span class="sub">${fmtSec(cue.start)}</span>
      </div>
      <div style="font-size:${cue.isRu ? "15.5px" : "18.5px"};font-weight:${cue.isRu ? 500 : 700};color:${cue.isRu ? "#CBD5E1" : "#fff"};line-height:1.5">${wrapEn(cue.text)}</div>
      <div class="wsub-prog"><i id="walkCueBar" style="width:0%"></i></div>`;
  }

  function updateWalkPlayUI() {
    const btn = document.getElementById("walkPlayBtn");
    if (btn) btn.textContent = WS.loading ? "⏳ Собираем аудио-эпизод…" : (WS.playing ? "⏸ Пауза" : "▶︎ Запустить в наушники");
    const orb = document.getElementById("walkOrb");
    if (orb) orb.classList.toggle("playing", !!WS.playing);
    const st = document.getElementById("walkStatus");
    if (st && !WS.loading) {
      st.textContent = WS.playing
        ? "Идёт воспроизведение · клик по строке субтитров перематывает аудио, клик по слову — переводит"
        : "На паузе · нажми «Запустить» или кликни любую строку ниже";
    }
    document.querySelectorAll("[data-walkpick]").forEach((row) => {
      const i = Number(row.dataset.walkpick);
      const pill = row.querySelector("[data-walkpill]");
      if (pill) pill.textContent = i === WS.idx ? (WS.playing ? "🔊 Играет" : "Выбран") : "▶︎";
    });
  }

  function updateWalkSubsDOM(ep, t, dur) {
    if (!ep) return;
    if (dur && dur > 5 && (Math.abs(dur - WS.duration) > 0.4 || WS.cuesEpId !== ep.id)) {
      WS.duration = dur;
      WS.cuesEpId = ep.id;
      WS.cues = buildWalkCues(ep, dur);
      document.querySelectorAll("[data-cuetime]").forEach((el) => {
        const c = WS.cues[Number(el.dataset.cuetime)];
        if (c) el.textContent = fmtSec(c.start);
      });
    }
    const cues = WS.cues;
    if (!cues.length) return;
    let ci = cues.findIndex((c) => t >= c.start && t < c.end);
    if (ci < 0) ci = t >= cues[cues.length - 1].end ? cues.length - 1 : 0;
    const cue = cues[ci];
    if (ci !== WS.activeCue) {
      WS.activeCue = ci;
      const nowBox = document.getElementById("walkNowCue");
      if (nowBox) nowBox.innerHTML = renderWalkNowCue(cue);
      const list = document.getElementById("walkSubList");
      if (list) {
        let activeRow = null;
        list.querySelectorAll("[data-cueidx]").forEach((row) => {
          const ri = Number(row.dataset.cueidx);
          row.classList.toggle("active", ri === ci);
          row.classList.toggle("past", ri < ci);
          if (ri === ci) activeRow = row;
        });
        if (WS.autoScroll && activeRow) {
          const targetTop = Math.max(0, activeRow.offsetTop - list.clientHeight * 0.34);
          list.scrollTo({ top: targetTop, behavior: "smooth" });
        }
      }
    }
    const bar = document.getElementById("walkCueBar");
    if (bar && cue) {
      const pct = Math.min(100, Math.max(0, ((t - cue.start) / Math.max(0.15, cue.end - cue.start)) * 100));
      bar.style.width = pct.toFixed(1) + "%";
    }
  }

  function viewWalk() {
    const ep = WALK_EPISODES[WS.idx % WALK_EPISODES.length];
    if (WS.cuesEpId !== ep.id) {
      WS.cuesEpId = ep.id;
      WS.duration = 0;
      WS.activeCue = -1;
      WS.cues = buildWalkCues(ep, 0);
    }
    const curCue = WS.activeCue >= 0 ? WS.cues[WS.activeCue] : null;
    return `<div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <div>
          <h2 style="margin:0">🎧 В наушники · Режим прогулки (Walk Mode)</h2>
          <div class="sub">Идёшь с телефоном — слушай в наушниках. За компом — следи за бегущими субтитрами и нажимай на любое слово для перевода!</div>
        </div>
        <span class="pill p-acc">Lock-Screen + Субтитры</span>
      </div>

      <div class="walk-stage">
        <div class="walk-orb ${WS.playing ? "playing" : ""}" id="walkOrb">🎧</div>
        <div style="flex:1;min-width:220px">
          <div class="pill p-acc" style="display:inline-block;margin-bottom:6px">${esc(ep.cat)} · ${esc(ep.duration)}</div>
          <h3 style="margin:0 0 6px;font-size:17px">${esc(ep.title)}</h3>
          <div class="note" style="margin-bottom:12px">${esc(ep.desc)}</div>
          <div class="row">
            <button id="walkPlayBtn">${WS.loading ? "⏳ Собираем аудио-эпизод…" : (WS.playing ? "⏸ Пауза" : "▶︎ Запустить в наушники")}</button>
            <button class="sm ghost" id="walkPrev">⏮ Пред.</button>
            <button class="sm ghost" id="walkNext">След. ⏭</button>
          </div>
          <div class="sub" id="walkStatus" style="margin-top:8px">${WS.playing ? "Идёт воспроизведение · клик по строке перематывает аудио, клик по слову — переводит" : "Нажми «Запустить» — текст ниже будет подсвечиваться синхронно с голосом."}</div>
          <audio id="walkAudioEl" controls style="width:100%;margin-top:10px;${WS.audioUrl ? "" : "display:none"}" ${WS.audioUrl ? `src="${WS.audioUrl}"` : ""}></audio>
        </div>
      </div>

      <div class="wsub-now" id="walkNowCue">${renderWalkNowCue(curCue)}</div>

      <div class="row" style="justify-content:space-between;align-items:center;margin:10px 0 6px;gap:10px">
        <div class="row" style="gap:14px">
          <label style="display:flex;align-items:center;gap:6px;margin:0;cursor:pointer;font-size:13px">
            <input type="checkbox" id="walkShowSubs" style="width:auto" ${WS.showSubs ? "checked" : ""}>
            <span>📜 Полный текст (субтитры)</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;margin:0;cursor:pointer;font-size:13px">
            <input type="checkbox" id="walkAutoScroll" style="width:auto" ${WS.autoScroll ? "checked" : ""}>
            <span>Автопрокрутка</span>
          </label>
          <label style="display:flex;align-items:center;gap:6px;margin:0;cursor:pointer;font-size:13px">
            <input type="checkbox" id="walkAutoNext" style="width:auto" ${WS.autoNext ? "checked" : ""}>
            <span>Автопереход</span>
          </label>
        </div>
        <span class="sub" style="font-size:11.5px">Клик по слову = перевод · клик по строке = перемотка</span>
      </div>

      <div class="wsub-list${WS.showSubs ? "" : " hidden"}" id="walkSubList">
        ${WS.cues.map((c) => {
          if (c.pause) {
            return `<div class="wsub-row wsub-pause${c.idx === WS.activeCue ? " active" : ""}" data-cueidx="${c.idx}">
              <span class="wsub-t" data-cuetime="${c.idx}">${fmtSec(c.start)}</span>
              <span>⏸ Пауза ${c.pause} с — повторяй вслух</span>
            </div>`;
          }
          return `<div class="wsub-row${c.idx === WS.activeCue ? " active" : ""}${WS.activeCue > c.idx ? " past" : ""}" data-cueidx="${c.idx}">
            <span class="wsub-t" data-cuetime="${c.idx}">${fmtSec(c.start)}</span>
            <span class="wsub-spk" style="color:${c.color}">${esc(c.label)}</span>
            <span class="wsub-txt" style="color:${c.isRu ? "#94A3B8" : "#F3F4F6"}">${wrapEn(c.text)}</span>
          </div>`;
        }).join("")}
      </div>

      <hr class="sep">
      <div style="font-weight:700;margin-bottom:8px;color:var(--gold-matte)">Плейлист на дорогу (${WALK_EPISODES.length} эпизодов)</div>
      <div style="display:grid;gap:8px">
        ${WALK_EPISODES.map((x, i) => `<div class="qbox ${i === WS.idx ? "qbox-gold" : ""}" style="margin:0;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px" data-walkpick="${i}">
          <div><b style="color:${i === WS.idx ? "var(--gold)" : "#fff"}">${esc(x.title)}</b><div class="sub">${esc(x.cat)} · ${esc(x.duration)}</div></div>
          <span class="pill ${i === WS.idx ? "p-acc" : ""}" data-walkpill="1">${i === WS.idx ? (WS.playing ? "🔊 Играет" : "Выбран") : "▶︎"}</span>
        </div>`).join("")}
      </div>
    </div>`;
  }

  function attachWalkAudioEvents(el, ep, rerender) {
    if (!el) return;
    el.dataset.epid = ep.id;
    WALK_AUDIO = el;
    el.onloadedmetadata = () => {
      updateWalkSubsDOM(ep, el.currentTime || 0, el.duration);
      if (typeof WS.pendingSeek === "number") {
        const idx = WS.pendingSeek;
        WS.pendingSeek = null;
        if (WS.cues[idx]) { el.currentTime = WS.cues[idx].start; updateWalkSubsDOM(ep, el.currentTime, el.duration); }
      }
    };
    el.onended = () => {
      WS.playing = false;
      updateWalkPlayUI();
      if (WS.autoNext) {
        WS.idx = (WS.idx + 1) % WALK_EPISODES.length;
        WS.audioUrl = "";
        WS.activeCue = -1;
        WALK_AUDIO = null;
        startWalkEpisode(rerender);
      }
    };
    el.onpause = () => { WS.playing = false; updateWalkPlayUI(); };
    el.onplay = () => { WS.playing = true; updateWalkPlayUI(); };
    el.ontimeupdate = () => {
      updateWalkSubsDOM(ep, el.currentTime || 0, el.duration);
      if (el.duration > 20 && el.currentTime / el.duration >= 0.55) {
        logStudio("walk", ep.id);
        if (window.ETS_REFRESH_BANNER) window.ETS_REFRESH_BANNER();
      }
    };
    el.onseeked = () => {
      updateWalkSubsDOM(ep, el.currentTime || 0, el.duration);
    };
  }

  async function startWalkEpisode(rerender) {
    const ep = WALK_EPISODES[WS.idx % WALK_EPISODES.length];
    const domEl = document.getElementById("walkAudioEl");
    // Переключаем паузу/плей прямо на месте, не перерисовывая и не сбрасывая <audio>!
    if (domEl && domEl.dataset.epid === ep.id && domEl.src) {
      attachWalkAudioEvents(domEl, ep, rerender);
      if (!domEl.paused) {
        domEl.pause();
        WS.playing = false;
      } else {
        domEl.play().catch(() => {});
        WS.playing = true;
      }
      updateWalkPlayUI();
      return;
    }
    WS.loading = true;
    WS.activeCue = -1;
    updateWalkPlayUI();
    try {
      let blob = null;
      try {
        const staticResp = await fetch("audio/walk/" + encodeURIComponent(ep.id) + ".mp3");
        if (staticResp.ok) {
          const b = await staticResp.blob();
          if (b.size > 4000) blob = b;
        }
      } catch (e) {}

      if (!blob) {
        const base = window.ETS_AI ? window.ETS_AI.loadCfg().serverUrl.replace(/\/$/, "") : "http://127.0.0.1:7878";
        const r = await fetch(base + "/api/walk-episode", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: ep.id, segments: ep.segments }),
        });
        if (!r.ok) throw new Error("HTTP " + r.status);
        blob = await r.blob();
      }
      const url = URL.createObjectURL(blob);
      WS.audioUrl = url;
      WS.loading = false;
      WS.playing = true;
      rerender();
      const el = document.getElementById("walkAudioEl");
      if (el) {
        el.src = url;
        el.style.display = "block";
        attachWalkAudioEvents(el, ep, rerender);
        if ("mediaSession" in navigator) {
          try {
            navigator.mediaSession.metadata = new MediaMetadata({
              title: ep.title,
              artist: "BERNETICS · TOEFL Walk Coach",
              album: ep.cat,
            });
            navigator.mediaSession.setActionHandler("nexttrack", () => {
              WS.idx = (WS.idx + 1) % WALK_EPISODES.length; WS.audioUrl = ""; WS.activeCue = -1; WALK_AUDIO = null; startWalkEpisode(rerender);
            });
            navigator.mediaSession.setActionHandler("previoustrack", () => {
              WS.idx = (WS.idx - 1 + WALK_EPISODES.length) % WALK_EPISODES.length; WS.audioUrl = ""; WS.activeCue = -1; WALK_AUDIO = null; startWalkEpisode(rerender);
            });
          } catch (e) {}
        }
        el.play().catch(() => {});
      }
    } catch (e) {
      WS.loading = false;
      WS.playing = false;
      updateWalkPlayUI();
      const s2 = document.getElementById("walkStatus");
      if (s2) s2.innerHTML = `<span style="color:#F87171">Для генерации аудио-эпизодов нужен запущенный сервер (Start-TOEFL-Lab.bat). Ошибка: ${esc(e.message)}</span>`;
    }
  }

  function wireWalk(rerender) {
    const ep = WALK_EPISODES[WS.idx % WALK_EPISODES.length];
    const domEl = document.getElementById("walkAudioEl");
    if (domEl && WS.audioUrl && domEl.src) {
      attachWalkAudioEvents(domEl, ep, rerender);
    }
    const play = document.getElementById("walkPlayBtn");
    if (play) play.onclick = () => startWalkEpisode(rerender);
    const pv = document.getElementById("walkPrev");
    if (pv) pv.onclick = () => { WS.idx = (WS.idx - 1 + WALK_EPISODES.length) % WALK_EPISODES.length; WS.audioUrl = ""; WS.playing = false; WS.activeCue = -1; WALK_AUDIO = null; rerender(); };
    const nx = document.getElementById("walkNext");
    if (nx) nx.onclick = () => { WS.idx = (WS.idx + 1) % WALK_EPISODES.length; WS.audioUrl = ""; WS.playing = false; WS.activeCue = -1; WALK_AUDIO = null; rerender(); };
    const an = document.getElementById("walkAutoNext");
    if (an) an.onchange = () => { WS.autoNext = an.checked; };
    const ss = document.getElementById("walkShowSubs");
    if (ss) ss.onchange = () => {
      WS.showSubs = ss.checked;
      const list = document.getElementById("walkSubList");
      if (list) list.classList.toggle("hidden", !WS.showSubs);
    };
    const as = document.getElementById("walkAutoScroll");
    if (as) as.onchange = () => { WS.autoScroll = as.checked; };

    document.querySelectorAll("[data-cueidx]").forEach((row) => {
      row.onclick = (e) => {
        // Не перематываем, если пользователь кликнул по английскому слову или выделил текст для перевода
        if (e.target && e.target.closest && e.target.closest(".vw")) return;
        const sel = window.getSelection ? String(window.getSelection().toString() || "").trim() : "";
        if (sel) return;
        const ci = Number(row.dataset.cueidx);
        const cue = WS.cues[ci];
        if (!cue) return;
        const el = document.getElementById("walkAudioEl");
        if (el && el.dataset.epid === ep.id && el.src && el.duration > 1) {
          el.currentTime = Math.min(el.duration - 0.1, cue.start);
          if (el.paused) el.play().catch(() => {});
          updateWalkSubsDOM(ep, el.currentTime, el.duration);
        } else {
          WS.pendingSeek = ci;
          startWalkEpisode(rerender);
        }
      };
    });

    document.querySelectorAll("[data-walkpick]").forEach((el) => {
      el.onclick = () => {
        WS.idx = Number(el.dataset.walkpick);
        WS.audioUrl = "";
        WS.playing = false;
        WS.activeCue = -1;
        WALK_AUDIO = null;
        startWalkEpisode(rerender);
      };
    });
  }

  return {
    viewListening,
    wireListening,
    openListeningMode: (mode) => { const m = mode || "choose"; if (LS.mode !== m) { LS.mode = m; LS.idx = 0; } },
    viewReading,
    wireReading,
    openReadingMode: (mode) => { const m = mode || "daily"; if (RS.mode !== m) { RS.mode = m; RS.idx = 0; RS.ctwChecked = false; } },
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
    isWalkPlaying: () => !!(WALK_AUDIO && !WALK_AUDIO.paused),
    speakNeural,
  };
})();
