/* TOEFL_COURSE_UI.js — Анти-угадай система мастерства TOEFL iBT 2026:
   - 24 юнита грамматики × 10 заданий (4 выбор + 3 найди ошибку + 3 РУЧНОЙ ВВОД без вариантов!)
   - Жёсткий порог закрытия юнита: Правило прочитано + ≥ 9/10 + ≥ 2/3 ручного ввода!
   - Ни одна тема не пропускается после диагностики (диагностика только задаёт приоритет).
   - Отложенная проверка (48 ч) — чистый ручной ввод по пройденным темам: верный ответ → «Закреплён ✓✓», ошибка → возврат на повтор! */
window.ETS_COURSE = (function () {
  "use strict";

  const STORE_KEY = "toefl_course_v1";
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const normAns = (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .replace(/[.?!,]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();

  function loadState() {
    const def = { units: {}, diag: { done: false, answers: {} }, stepsDone: {} };
    try {
      const p = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        units: Object.assign({}, p.units || {}),
        diag: Object.assign({ done: false, answers: {} }, p.diag || {}),
        stepsDone: Object.assign({}, p.stepsDone || {}),
      };
    } catch (e) {
      return def;
    }
  }
  function saveState(st) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  let ST = loadState();
  const UI = {
    sub: "matrix", // 'diag' | 'matrix' | 'retention' | 'roadmap' | 'unit'
    activeUnit: null,
    unitStage: "rule", // 'rule' | 'drill' | 'summary'
    drillIdx: 0,
    drillAns: null, // number (mcq/fix) or {text, ok} (type)
    drillSessionOk: 0,
    drillTypeOk: 0,
    diagIdx: 0,
    diagPicked: null,
    retQueue: [],
    retIdx: 0,
    retAns: null,
    retOkCount: 0,
  };

  function optPerm(seed) {
    const perms = [[0, 1, 2], [1, 0, 2], [2, 1, 0], [1, 2, 0], [2, 0, 1], [0, 2, 1]];
    return perms[Math.abs(seed) % perms.length];
  }

  function findRuleObject(uid) {
    const L = window.ETS_LIBRARY;
    if (!L) return null;
    const t = (L.tenses || []).find((x) => x.id === uid);
    if (t) return Object.assign({ kind: "tense" }, t);
    const c = (L.constructions || []).find((x) => x.id === uid);
    if (c) return Object.assign({ kind: "construction" }, c);
    return null;
  }

  /* Строгий анти-угадай статус юнита:
     - Диагностика НИКОГДА не даёт статус «Закреплён» (только задаёт приоритет!).
     - passed: прочитал правило + набрал ≥ 9/10 (и ≥ 2/3 в ручном вводе).
     - locked: прошёл отложенную проверку (Retention) ручным вводом без подсказок! */
  function unitStatus(uid) {
    const u = ST.units[uid] || { ruleRead: false, bestOk: 0, bestTypeOk: 0, lastOk: null, lastPct: null, passedAt: 0, retained: false };
    const diagOk = ST.diag.answers[uid];
    const isPassed = !!u.ruleRead && (u.bestOk || 0) >= 9 && (u.bestTypeOk || 0) >= 2;
    if (isPassed && u.retained) {
      return { code: "retained", label: "Закреплён ✓✓", cls: "p-ok", color: "var(--ok)", pct: 100, u };
    }
    if (isPassed) {
      const hoursSince = u.passedAt ? (Date.now() - u.passedAt) / 3600000 : 0;
      return {
        code: "passed",
        label: hoursSince >= 36 ? "Ждёт проверку 48ч" : `Пройден (${u.bestOk}/10) ✓`,
        cls: hoursSince >= 36 ? "p-warn" : "p-acc",
        color: hoursSince >= 36 ? "var(--warn)" : "var(--gold)",
        pct: Math.round((u.bestOk / 10) * 100),
        u,
      };
    }
    if ((u.lastOk != null && u.lastOk < 9) || diagOk === false) {
      return { code: "weak", label: diagOk === false && u.lastOk == null ? "Приоритет ⚠" : `Повторить (${u.lastOk || 0}/10)`, cls: "p-bad", color: "var(--bad)", pct: u.lastOk != null ? u.lastOk * 10 : 10, u };
    }
    if (diagOk === true) {
      return { code: "diag_ok", label: "Диагн. + · сдай 10/10", cls: "p-warn", color: "var(--warn)", pct: 25, u };
    }
    return { code: "new", label: "Не пройден (0/10)", cls: "", color: "var(--mut)", pct: 0, u };
  }

  function summaryStats() {
    const C = window.ETS_CURRICULUM;
    if (!C) return { total: 24, mastered: 0, retained: 0, weak: [], dueRetention: [] };
    const ids = Object.keys(C.unit_drills);
    let mastered = 0, retained = 0;
    const weak = [], dueRetention = [];
    ids.forEach((id) => {
      const s = unitStatus(id);
      if (s.code === "retained") { mastered++; retained++; }
      else if (s.code === "passed") {
        mastered++;
        dueRetention.push({ id, name: C.unit_names[id], passedAt: s.u.passedAt || 0 });
      } else if (s.code === "weak") {
        weak.push({ id, name: C.unit_names[id], pct: s.pct });
      }
    });
    return { total: ids.length, mastered, retained, weak, dueRetention };
  }

  function openUnitLesson(uid) {
    UI.sub = "unit";
    UI.activeUnit = uid;
    UI.unitStage = "rule";
    UI.drillIdx = 0;
    UI.drillAns = null;
    UI.drillSessionOk = 0;
    UI.drillTypeOk = 0;
  }

  function openDiagnostic() {
    UI.sub = "diag";
    if (!ST.diag.done) {
      const C = window.ETS_CURRICULUM;
      const firstUn = (C.diagnostic_24 || []).findIndex((q) => ST.diag.answers[q.unit] === undefined);
      UI.diagIdx = firstUn >= 0 ? firstUn : 0;
      UI.diagPicked = null;
    }
  }

  function buildRetentionQueue() {
    const C = window.ETS_CURRICULUM;
    const ids = Object.keys(C.unit_drills);
    // Берём сначала юниты в статусе passed (ожидают подтверждения), если их мало — добавляем слабые/пройденные
    const candidates = ids.filter((id) => {
      const c = unitStatus(id).code;
      return c === "passed" || c === "weak";
    });
    const pool = candidates.length ? candidates : ids.slice(0, 6);
    const out = [];
    pool.slice(0, 6).forEach((uid) => {
      const types = C.unit_drills[uid].filter((q) => q.kind === "type");
      if (types.length) {
        const pick = types[Math.floor(Math.random() * types.length)];
        out.push(Object.assign({ unit: uid, unitName: C.unit_names[uid] }, pick));
      }
    });
    return out;
  }

  function openRetention() {
    UI.sub = "retention";
    UI.retQueue = buildRetentionQueue();
    UI.retIdx = 0;
    UI.retAns = null;
    UI.retOkCount = 0;
  }

  function getDayPlan(isoDate) {
    const C = window.ETS_CURRICULUM;
    if (!C || !C.course_30) return null;
    const exact = C.course_30.find((d) => d.date === isoDate);
    if (exact) return exact;
    const sorted = C.course_30.slice().sort((a, b) => a.date.localeCompare(b.date));
    let pick = sorted[0];
    for (const d of sorted) {
      if (d.date <= isoDate) pick = d;
    }
    return pick;
  }

  /* =========================================================================
     1. УРОК ОДНОГО ЮНИТА: ПРАВИЛО -> 10 АНТИ-УГАДАЙ ЗАДАНИЙ -> ЖЁСТКИЙ ИТОГ
     ========================================================================= */
  function viewUnitLesson() {
    const C = window.ETS_CURRICULUM;
    const uid = UI.activeUnit;
    const rule = findRuleObject(uid);
    const drills = (C && C.unit_drills[uid]) || [];
    const name = (C && C.unit_names[uid]) || uid;
    const st = unitStatus(uid);

    const stepBar = `<div class="row" style="justify-content:space-between;margin-bottom:12px">
      <div class="row">
        <button class="sm ghost" id="cuBackMatrix">← Все 24 юнита</button>
        <span class="pill ${st.cls}">${esc(st.label)}</span>
      </div>
      <div class="row">
        <span class="chip ${UI.unitStage === "rule" ? "on" : ""}">1. Правило</span>
        <span class="chip ${UI.unitStage === "drill" ? "on" : ""}">2. 10 заданий (3 уровня)</span>
        <span class="chip ${UI.unitStage === "summary" ? "on" : ""}">3. Порог ≥ 9/10</span>
      </div>
    </div>`;

    if (UI.unitStage === "rule") {
      const exHtml = rule
        ? (rule.examples || [])
            .map((ex) => {
              const en = Array.isArray(ex) ? ex[0] : ex;
              const ru = Array.isArray(ex) ? ex[1] : "";
              return `<div class="kv"><span><button class="sm ghost" style="padding:2px 7px;margin-right:6px" data-cusay="${esc(en)}">▶︎</button><b style="color:#fff">${esc(en)}</b></span>${ru ? `<span class="sub" style="text-align:right">${esc(ru)}</span>` : ""}</div>`;
            })
            .join("")
        : "";
      return `<div class="card">
        ${stepBar}
        <h2 style="margin-bottom:4px">Юнит · ${esc(name)}</h2>
        ${rule && rule.ru ? `<div class="sub" style="margin-bottom:12px">${esc(rule.ru)}</div>` : ""}
        <div class="qbox-gold">
          <div class="sub" style="color:var(--gold);font-weight:700;text-transform:uppercase;margin-bottom:6px">Шаг 1 · Изучи правило до идеала (даже если кажется знакомым!)</div>
          ${rule ? `<div style="margin:6px 0"><code>${esc(rule.formula || "")}</code></div>` : ""}
          <p style="margin:8px 0;color:var(--ink);line-height:1.65">${esc((rule && (rule.meaning || rule.why)) || "")}</p>
          ${rule && rule.signals ? `<div class="note"><b>Маркеры:</b> <i>${esc(rule.signals)}</i></div>` : ""}
          ${rule && rule.trap ? `<div class="note" style="margin-top:8px;color:#FBBF24"><b>⚠ Главная ловушка TOEFL:</b> ${esc(rule.trap)}</div>` : ""}
        </div>
        <div class="qbox">
          <div style="font-weight:700;color:var(--gold-matte);margin-bottom:8px">Примеры носителя (кликни ▶︎)</div>
          ${exHtml}
        </div>
        <div class="note" style="margin-top:10px">
          <b>Как устроен экзамен юнита (без угадывания):</b> вопросы 1–4 — выбор с ловушками · вопросы 5–7 — найди и исправь ошибку · вопросы 8–10 — <b>ручной ввод ответа с клавиатуры без вариантов</b>. Для закрытия нужно <b>≥ 9 из 10</b> (и ≥ 2/3 ручных вводов).
        </div>
        <div class="row" style="margin-top:14px">
          <button id="cuStartDrill">✓ Правило выучил → Начать 10 анти-угадай заданий</button>
        </div>
      </div>`;
    }

    if (UI.unitStage === "drill") {
      const item = drills[UI.drillIdx];
      const levelBadge =
        item.kind === "mcq"
          ? `<span class="pill p-acc">Уровень 1/3 · Выбор</span>`
          : item.kind === "fix"
          ? `<span class="pill p-warn">Уровень 2/3 · Найди и исправь ошибку</span>`
          : `<span class="pill p-bad">Уровень 3/3 · ✍️ Ручной ввод (угадать нельзя!)</span>`;

      let inputUi = "";
      if (item.kind === "type") {
        const answered = UI.drillAns !== null;
        inputUi = `
          <div class="row" style="margin:12px 0;align-items:stretch">
            <input type="text" id="cuTypeInput" autocomplete="off" spellcheck="false"
              placeholder="Напечатай правильную английскую форму сюда…"
              value="${answered ? esc(UI.drillAns.text) : ""}" ${answered ? "disabled" : ""}
              style="flex:1;font-family:'JetBrains Mono',monospace;font-size:15.5px">
            ${answered ? "" : `<button id="cuTypeSubmit">Проверить ↵</button>`}
          </div>`;
      } else {
        const perm = optPerm(UI.drillIdx * 7 + uid.length);
        inputUi = `<div class="metro-options">
          ${perm
            .map((origIdx, dispIdx) => {
              const isCorrect = origIdx === item.ans;
              const isPicked = UI.drillAns === origIdx;
              const style =
                UI.drillAns !== null
                  ? isCorrect
                    ? "border-color:var(--ok);background:rgba(16,185,129,.18);color:#fff"
                    : isPicked
                    ? "border-color:var(--bad);background:rgba(239,68,68,.16);color:#F87171"
                    : ""
                  : "";
              return `<button class="ghost" style="text-align:left;${style}" data-cuopt="${origIdx}" ${UI.drillAns !== null ? "disabled" : ""}><b>${String.fromCharCode(65 + dispIdx)}.</b> ${esc(item.options[origIdx])}</button>`;
            })
            .join("")}
        </div>`;
      }

      let feedbackHtml = "";
      if (UI.drillAns !== null) {
        const isOk = item.kind === "type" ? UI.drillAns.ok : UI.drillAns === item.ans;
        const rightText = item.kind === "type" ? item.accept[0] : item.options[item.ans];
        feedbackHtml = `<div class="res ${isOk ? "ok" : "bad"}">
          <b>${isOk ? "Верно ✓" : "Ошибка · Правильный ответ: " + esc(rightText)}</b>
          <p style="margin:6px 0 0;color:var(--ink)">${esc(item.why)}</p>
        </div>
        <div class="row" style="margin-top:12px">
          <button id="cuNextDrill">${UI.drillIdx + 1 === drills.length ? "Показать итог юнита →" : "Следующий вопрос →"}</button>
          <button class="sm ghost" id="cuReviewRule">Перечитать правило</button>
        </div>`;
      } else {
        feedbackHtml = `<button class="sm ghost" id="cuReviewRule" style="margin-top:6px">Заглянуть в правило</button>`;
      }

      return `<div class="card">
        ${stepBar}
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <div><h2 style="margin:0">${esc(name)} · Вопрос ${UI.drillIdx + 1} / ${drills.length}</h2></div>
          ${levelBadge}
        </div>
        <div class="bar" style="margin-bottom:14px"><i style="width:${Math.round(((UI.drillIdx + (UI.drillAns !== null ? 1 : 0)) / drills.length) * 100)}%;background:var(--gold)"></i></div>
        <div class="qbox" style="font-size:16.5px;color:#fff;line-height:1.6">${esc(item.q)}</div>
        ${inputUi}
        ${feedbackHtml}
      </div>`;
    }

    // Summary stage
    const passed = UI.drillSessionOk >= 9 && UI.drillTypeOk >= 2;
    const stats = summaryStats();
    const nextTodo = Object.keys(C.unit_drills).find((id) => {
      if (id === uid) return false;
      const c = unitStatus(id).code;
      return c === "weak" || c === "new" || c === "diag_ok";
    });
    return `<div class="card">
      ${stepBar}
      <div class="res ${passed ? "ok" : "bad"}">
        <div class="big" style="color:${passed ? "var(--ok)" : "var(--gold)"}">${UI.drillSessionOk} / ${drills.length} · Ручной ввод: ${UI.drillTypeOk} / 3</div>
        <h3 style="margin:6px 0">${passed ? "Юнит «" + esc(name) + "» ПРОЙДЕН ЧЕСТНО ✓" : "Порог анти-угадай (≥ 9/10 и ≥ 2/3 ручного ввода) пока не взят"}</h3>
        <div class="note" style="color:var(--ink)">${
          passed
            ? "Отличный результат! Через 48 часов тема появится в «🔁 Отложенная проверка» (ручной ввод без вариантов), после чего получит статус «Закреплён навсегда ✓✓»."
            : "Не страшно — именно так мы убираем «угадал на интуиции». Перечитай ловушку в правиле и пересдай эти 10 вопросов до чистого результата 9–10/10."
        }</div>
      </div>
      <div class="row" style="margin-top:14px">
        ${!passed ? `<button id="cuRetryUnit">Перечитать правило и сдать на 9–10/10</button>` : ""}
        ${nextTodo ? `<button id="cuGoNextUnit" data-uid="${esc(nextTodo)}">▶︎ Следующий юнит: ${esc(C.unit_names[nextTodo])}</button>` : ""}
        <button class="sm ghost" id="cuBackMatrix2">Матрица всех 24 юнитов</button>
        <button class="sm ghost" data-go="today">← В «Сегодня»</button>
      </div>
    </div>`;
  }

  /* =========================================================================
     2. ОТЛОЖЕННАЯ ПРОВЕРКА (48 Ч) — ТОЛЬКО РУЧНОЙ ВВОД (АНТИ-ЗАБЫВАНИЕ!)
     ========================================================================= */
  function viewRetention() {
    if (!UI.retQueue.length) {
      return `<div class="card">
        <h2>🔁 Отложенная проверка (48 ч · Анти-забывание)</h2>
        <p class="note">Сначала пройди хотя бы 1–2 юнита грамматики на 9–10/10. После этого здесь появятся контрольные задания <b>только с ручным вводом</b>: подтвердишь без подсказок → юнит получит «Закреплён ✓✓», ошибёшься → вернётся на повтор.</p>
        <button class="sm" id="cuGoMatrixFromRet">Открыть 24 юнита</button>
      </div>`;
    }
    if (UI.retIdx >= UI.retQueue.length) {
      return `<div class="card">
        <div class="res ok">
          <div class="big" style="color:var(--ok)">${UI.retOkCount} / ${UI.retQueue.length} подтверждено ✓✓</div>
          <div class="note" style="margin-top:6px;color:var(--ink)">Верные темы переведены в статус «Закреплён навсегда ✓✓». Ошибочные автоматически возвращены в работу.</div>
        </div>
        <div class="row" style="margin-top:12px">
          <button class="sm" id="cuNewRet">Ещё серия проверки</button>
          <button class="sm ghost" id="cuGoMatrixFromRet">Открыть матрицу 24 юнитов</button>
        </div>
      </div>`;
    }
    const item = UI.retQueue[UI.retIdx];
    const answered = UI.retAns !== null;
    return `<div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:8px">
        <div>
          <h2 style="margin:0">🔁 Отложенная проверка · Только ручной ввод</h2>
          <div class="sub">Тема скрыта до ответа — проверяем реальную долговременную память без вариантов!</div>
        </div>
        <span class="pill p-acc">${UI.retIdx + 1} / ${UI.retQueue.length}</span>
      </div>
      <div class="qbox" style="font-size:16.5px;color:#fff">${esc(item.q)}</div>
      <div class="row" style="margin:12px 0;align-items:stretch">
        <input type="text" id="cuRetInput" autocomplete="off" spellcheck="false"
          placeholder="Напечатай ответ по памяти…"
          value="${answered ? esc(UI.retAns.text) : ""}" ${answered ? "disabled" : ""}
          style="flex:1;font-family:'JetBrains Mono',monospace;font-size:15.5px">
        ${answered ? "" : `<button id="cuRetSubmit">Проверить ↵</button>`}
      </div>
      ${
        answered
          ? `<div class="res ${UI.retAns.ok ? "ok" : "bad"}">
              <div class="row" style="justify-content:space-between">
                <b>${UI.retAns.ok ? "Подтверждено ✓✓" : "Забылось · Правильно: " + esc(item.accept[0])}</b>
                <span class="pill p-acc">Юнит: ${esc(item.unitName)}</span>
              </div>
              <p style="margin:6px 0 0;color:var(--ink)">${esc(item.why)}</p>
            </div>
            <div class="row" style="margin-top:12px">
              <button id="cuRetNext">${UI.retIdx + 1 === UI.retQueue.length ? "Итоги проверки →" : "Следующий →"}</button>
              ${!UI.retAns.ok ? `<button class="sm ghost" data-openunit="${esc(item.unit)}">Открыть правило «${esc(item.unitName)}»</button>` : ""}
            </div>`
          : ""
      }
    </div>`;
  }

  /* =========================================================================
     3. ВХОДНАЯ ДИАГНОСТИКА (НЕ ЗАКРЫВАЕТ ТЕМЫ — ТОЛЬКО ПОКАЗЫВАЕТ СТАРТ!)
     ========================================================================= */
  function viewDiagnostic() {
    const C = window.ETS_CURRICULUM;
    const qs = (C && C.diagnostic_24) || [];
    const answeredCount = Object.keys(ST.diag.answers).length;

    if (ST.diag.done || answeredCount >= qs.length) {
      const okList = qs.filter((q) => ST.diag.answers[q.unit] === true);
      const badList = qs.filter((q) => ST.diag.answers[q.unit] === false);
      const pct = Math.round((okList.length / Math.max(1, qs.length)) * 100);
      return `<div class="card">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <div><h2 style="margin:0">Срез диагностики (24 темы)</h2>
          <div class="sub">Анти-угадай правило: диагностика НЕ засчитывает темы автоматически — каждую из 24 тем мы сдаём честно на ≥ 9/10 с ручным вводом!</div></div>
          <span class="pill ${pct >= 75 ? "p-ok" : "p-warn"}">${okList.length} / ${qs.length} (${pct}%)</span>
        </div>
        <div class="qbox-gold">
          <b>Что это даёт:</b> красные темы (${badList.length}) берём с особым вниманием, но проходим по плану <b>все 24 юнита (ровно по 2 юнита в день, 17–31 декабря)</b>, чтобы полностью исключить эффект угадывания.
        </div>
        ${
          badList.length
            ? `<h3 style="color:#F87171">Ошибки на диагностике (${badList.length}) — особый контроль</h3>
               <div class="row" style="margin-bottom:14px">${badList
                 .map((q) => `<button class="sm" style="background:rgba(239,68,68,.18);color:#F87171;border:1px solid rgba(239,68,68,.45)" data-openunit="${esc(q.unit)}">⚠ ${esc(q.unitName)} (0/10) →</button>`)
                 .join("")}</div>`
            : ""
        }
        ${
          okList.length
            ? `<h3 style="color:var(--gold-matte)">Ответил верно на диагностике (${okList.length}) — подтвердить на 9–10/10</h3>
               <div class="row" style="margin-bottom:14px">${okList
                 .map((q) => `<button class="sm ghost" data-openunit="${esc(q.unit)}">○ ${esc(q.unitName)}</button>`)
                 .join("")}</div>`
            : ""
        }
        <div class="row">
          <button class="sm" id="cuGoMatrixFromRet">Перейти к Матрице 24 юнитов</button>
          <button class="sm ghost" id="cuToRoadmap">План на 30 дней (по 2 юнита/день)</button>
          <button class="sm ghost" id="cuResetDiag">Сбросить диагностику</button>
        </div>
      </div>`;
    }

    const q = qs[UI.diagIdx];
    const perm = optPerm(UI.diagIdx * 5 + 3);
    return `<div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:8px">
        <div><h2 style="margin:0">Входная диагностика грамматики (24 темы)</h2>
        <div class="sub">Предварительный срез. Даже если ответишь верно — тема всё равно пойдёт в системный курс (10 анти-угадай заданий).</div></div>
        <span class="pill p-acc">Вопрос ${UI.diagIdx + 1} / ${qs.length}</span>
      </div>
      <div class="bar" style="margin-bottom:14px"><i style="width:${Math.round(((UI.diagIdx + (UI.diagPicked !== null ? 1 : 0)) / qs.length) * 100)}%;background:var(--gold)"></i></div>
      <div class="qbox" style="font-size:17px;color:#fff">${esc(q.q)}</div>
      <div class="metro-options">
        ${perm
          .map((origIdx, dispIdx) => {
            const isCorrect = origIdx === q.ans;
            const isPicked = UI.diagPicked === origIdx;
            const style =
              UI.diagPicked !== null
                ? isCorrect
                  ? "border-color:var(--ok);background:rgba(16,185,129,.18);color:#fff"
                  : isPicked
                  ? "border-color:var(--bad);background:rgba(239,68,68,.16);color:#F87171"
                  : ""
                : "";
            return `<button class="ghost" style="text-align:left;${style}" data-diagopt="${origIdx}" ${UI.diagPicked !== null ? "disabled" : ""}><b>${String.fromCharCode(65 + dispIdx)}.</b> ${esc(q.options[origIdx])}</button>`;
          })
          .join("")}
      </div>
      ${
        UI.diagPicked !== null
          ? `<div class="res ${UI.diagPicked === q.ans ? "ok" : "bad"}">
              <div class="row" style="justify-content:space-between">
                <b>${UI.diagPicked === q.ans ? "Верно ✓" : "Ошибка · Правильно: " + esc(q.options[q.ans])}</b>
                <span class="pill p-acc">Тема: ${esc(q.unitName)}</span>
              </div>
              <p style="margin:6px 0 0;color:var(--ink)">${esc(q.why)}</p>
            </div>
            <button id="cuDiagNext" style="margin-top:12px">${UI.diagIdx + 1 === qs.length ? "Показать карту →" : "Следующий →"}</button>`
          : ""
      }
    </div>`;
  }

  /* =========================================================================
     4. МАТРИЦА 24 ЮНИТОВ (АНТИ-УГАДАЙ ПОРОГ: ≥ 9/10 + ≥ 2/3 РУЧНОГО ВВОДА)
     ========================================================================= */
  function viewMatrix() {
    const C = window.ETS_CURRICULUM;
    const ids = Object.keys(C.unit_drills);
    const tenses = ids.filter((id) => id.startsWith("t-"));
    const constr = ids.filter((id) => id.startsWith("c-"));
    const stAll = summaryStats();

    const cardFor = (uid) => {
      const s = unitStatus(uid);
      const name = C.unit_names[uid];
      return `<div class="qbox" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;border-color:${s.code === "weak" ? "rgba(239,68,68,.45)" : s.code === "retained" ? "rgba(16,185,129,.5)" : s.code === "passed" ? "var(--gold-border)" : "var(--line)"}">
        <div class="row" style="justify-content:space-between;align-items:flex-start">
          <b style="color:#fff;font-size:14px">${esc(name)}</b>
          <span class="pill ${s.cls}">${esc(s.label)}</span>
        </div>
        <div class="sub">Правило: ${s.u.ruleRead ? "✓" : "○"} · Лучший счёт: <b>${s.u.bestOk || 0}/10</b> · Ввод: <b>${s.u.bestTypeOk || 0}/3</b></div>
        <div class="bar"><i style="width:${s.pct}%;background:${s.color}"></i></div>
        <button class="sm ${s.code === "weak" || s.code === "new" ? "" : "ghost"}" data-openunit="${esc(uid)}">${s.code === "retained" ? "Повторить" : "▶︎ Правило + 10 заданий"}</button>
      </div>`;
    };

    return `<div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <div>
          <h2 style="margin:0">Матрица мастерства · 24 юнита × 10 анти-угадай заданий (240 задач)</h2>
          <div class="sub">Проходим КАЖДУЮ тему без пропусков. Порог: <b>Правило + ≥ 9/10 + ≥ 2/3 ручного ввода</b> → затем проверка через 48 ч = «Закреплён ✓✓».</div>
        </div>
        <div class="row">
          <span class="pill p-acc">Пройдено: ${stAll.mastered}/24</span>
          <span class="pill p-ok">Закреплено ✓✓: ${stAll.retained}/24</span>
        </div>
      </div>
      <h3>12 времён английского (Present · Past · Future)</h3>
      <div class="grid g3">${tenses.map(cardFor).join("")}</div>
      <h3 style="margin-top:20px">12 ключевых конструкций TOEFL iBT 2026</h3>
      <div class="grid g3">${constr.map(cardFor).join("")}</div>
    </div>`;
  }

  /* =========================================================================
     5. 30-ДНЕВНЫЙ ПЛАН (ПО 2 ЮНИТА/ДЕНЬ БЕЗ ПРОПУСКОВ) + SFU
     ========================================================================= */
  function viewRoadmap() {
    const C = window.ETS_CURRICULUM;
    const sf = C.sfu_timeline;
    return `<div class="card">
      <h2>Жёсткий календарь SFU и дедлайны экзамена</h2>
      <div class="grid g2">
        <div class="qbox-gold" style="margin:0">
          <div class="kv"><span>Дедлайн формы SFU USES</span><b style="color:var(--gold)">${esc(sf.uses_deadline)}</b></div>
          <div class="kv"><span>Сбор EducationPlannerBC</span><b>CAD 130 (~$95)</b></div>
          <div class="note" style="margin-top:6px">Оплата зарубежной Visa/Mastercard 18–19.12 (белорусские карты часто отклоняет канадский эквайринг Moneris).</div>
        </div>
        <div class="qbox" style="margin:0">
          <div class="kv"><span>Язык в SFU до</span><b style="color:#F87171">31.01.2027</b></div>
          <div class="kv"><span>Крайняя дата TOEFL Home</span><b style="color:var(--gold)">15–16.01.2027</b></div>
          <div class="note" style="margin-top:6px">30–31 января сдать НЕЛЬЗЯ (доставка ETS 4–8 раб. дней). Резерв для SFU/Alberta: <b>DET 125</b> до 22–24.01.</div>
        </div>
      </div>
    </div>
    <div class="card">
      <h2>30-дневный план · Ровно 2 юнита грамматики в день (все 24 без пропусков!)</h2>
      <div class="sub" style="margin-bottom:12px">17–31 декабря: закрываем все 24 юнита по 10 анти-угадай заданий (включая ручной ввод) + отложенные проверки через 48 ч. 2–15 января: боевые симуляции и пик формы.</div>
      ${C.course_30.map((d) => {
        const doneN = d.steps.filter((s) => ST.stepsDone[s.k]).length;
        return `<details class="qbox" ${d.day <= 2 ? "open" : ""} style="margin-bottom:10px">
          <summary style="cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px">
            <span><b style="color:var(--gold)">День ${d.day} (${d.date.slice(8)}.${d.date.slice(5, 7)})</b> · ${esc(d.title)}</span>
            <span class="pill ${doneN === d.steps.length ? "p-ok" : "p-acc"}">${doneN}/${d.steps.length} · ${esc(d.hours)}</span>
          </summary>
          <div style="margin-top:10px">
            ${d.steps
              .map(
                (s) => `<div class="task">
              <input type="checkbox" data-cstepchk="${esc(s.k)}" ${ST.stepsDone[s.k] ? "checked" : ""}>
              <div style="flex:1"><div class="t">${esc(s.t)}</div><div class="d">${esc(s.d)}</div></div>
              <button class="sm ghost" data-launchstep="${esc(s.k)}" data-steptype="${esc(s.type)}" data-stepunit="${esc(s.unit || "")}" data-steptab="${esc(s.tab || "today")}">Открыть →</button>
            </div>`
              )
              .join("")}
          </div>
        </details>`;
      }).join("")}
    </div>`;
  }

  function viewCourse() {
    if (UI.sub === "unit" && UI.activeUnit) return viewUnitLesson();
    const st = summaryStats();
    const nav = `<div class="card" style="padding:14px 18px">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <div>
          <h2 style="margin:0">Системный курс · Анти-угадай (Правило → 10 заданий → Проверка 48 ч)</h2>
          <div class="sub">Пройдено ≥9/10: <b style="color:var(--gold)">${st.mastered}/24</b> · Закреплено через 48ч: <b style="color:var(--ok)">${st.retained}/24</b></div>
        </div>
      </div>
      <div class="row">
        <button class="sm ${UI.sub === "matrix" ? "" : "ghost"}" data-cusub="matrix">🧩 Матрица 24 юнитов (240 заданий)</button>
        <button class="sm ${UI.sub === "retention" ? "" : "ghost"}" data-cusub="retention">🔁 Проверка 48 ч (ручной ввод)${st.dueRetention.length ? ` (${st.dueRetention.length})` : ""}</button>
        <button class="sm ${UI.sub === "roadmap" ? "" : "ghost"}" data-cusub="roadmap">📅 План 30 дней и SFU</button>
        <button class="sm ${UI.sub === "diag" ? "" : "ghost"}" data-cusub="diag">🩺 Диагностика ${ST.diag.done ? "✓" : ""}</button>
      </div>
    </div>`;

    if (UI.sub === "diag") return nav + viewDiagnostic();
    if (UI.sub === "retention") return nav + viewRetention();
    if (UI.sub === "roadmap") return nav + viewRoadmap();
    return nav + viewMatrix();
  }

  function wireCourse(goTab, rerender) {
    const C = window.ETS_CURRICULUM;
    document.querySelectorAll("[data-cusub]").forEach((b) => {
      b.onclick = () => {
        if (b.dataset.cusub === "retention") openRetention();
        else UI.sub = b.dataset.cusub;
        rerender();
      };
    });
    document.querySelectorAll("[data-openunit]").forEach((b) => {
      b.onclick = () => { openUnitLesson(b.dataset.openunit); rerender(); window.scrollTo(0, 0); };
    });
    document.querySelectorAll("[data-cusay]").forEach((b) => {
      b.onclick = () => window.ETS_STUDIOS && ETS_STUDIOS.speakNeural(b.dataset.cusay, "en-US-AriaNeural", "-4%", null);
    });

    // Diagnostic
    document.querySelectorAll("[data-diagopt]").forEach((b) => {
      b.onclick = () => {
        if (UI.diagPicked !== null) return;
        const q = C.diagnostic_24[UI.diagIdx];
        UI.diagPicked = Number(b.dataset.diagopt);
        ST.diag.answers[q.unit] = UI.diagPicked === q.ans;
        saveState(ST);
        rerender();
      };
    });
    const dn = document.getElementById("cuDiagNext");
    if (dn) dn.onclick = () => {
      UI.diagPicked = null;
      if (UI.diagIdx + 1 >= C.diagnostic_24.length) {
        ST.diag.done = true; ST.stepsDone["d0_diag"] = true; saveState(ST);
      } else UI.diagIdx++;
      rerender();
    };
    const rd = document.getElementById("cuResetDiag");
    if (rd) rd.onclick = () => { ST.diag = { done: false, answers: {} }; saveState(ST); UI.diagIdx = 0; UI.diagPicked = null; rerender(); };
    const tr = document.getElementById("cuToRoadmap");
    if (tr) tr.onclick = () => { UI.sub = "roadmap"; rerender(); };

    // Unit lesson
    ["cuBackMatrix", "cuBackMatrix2", "cuGoMatrixFromRet"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.onclick = () => { UI.sub = "matrix"; UI.activeUnit = null; rerender(); };
    });

    const sd = document.getElementById("cuStartDrill");
    if (sd) sd.onclick = () => {
      const uid = UI.activeUnit;
      ST.units[uid] = Object.assign({ ruleRead: true, bestOk: 0, bestTypeOk: 0, lastOk: null, passedAt: 0, retained: false }, ST.units[uid] || {}, { ruleRead: true });
      saveState(ST);
      UI.unitStage = "drill"; UI.drillIdx = 0; UI.drillAns = null; UI.drillSessionOk = 0; UI.drillTypeOk = 0;
      rerender(); window.scrollTo(0, 0);
    };
    const rr = document.getElementById("cuReviewRule");
    if (rr) rr.onclick = () => { UI.unitStage = "rule"; rerender(); };

    document.querySelectorAll("[data-cuopt]").forEach((b) => {
      b.onclick = () => {
        if (UI.drillAns !== null) return;
        const item = C.unit_drills[UI.activeUnit][UI.drillIdx];
        UI.drillAns = Number(b.dataset.cuopt);
        if (UI.drillAns === item.ans) UI.drillSessionOk++;
        rerender();
      };
    });

    const submitType = () => {
      const inp = document.getElementById("cuTypeInput");
      if (!inp || UI.drillAns !== null) return;
      const item = C.unit_drills[UI.activeUnit][UI.drillIdx];
      const val = inp.value.trim();
      if (!val) return;
      const ok = item.accept.some((a) => normAns(a) === normAns(val));
      UI.drillAns = { text: val, ok };
      if (ok) { UI.drillSessionOk++; UI.drillTypeOk++; }
      rerender();
    };
    const ts = document.getElementById("cuTypeSubmit");
    if (ts) ts.onclick = submitType;
    const ti = document.getElementById("cuTypeInput");
    if (ti) {
      if (UI.drillAns === null) setTimeout(() => ti.focus(), 40);
      ti.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); submitType(); } };
    }

    const nd = document.getElementById("cuNextDrill");
    if (nd) nd.onclick = () => {
      const uid = UI.activeUnit;
      const drills = C.unit_drills[uid];
      UI.drillAns = null;
      if (UI.drillIdx + 1 >= drills.length) {
        const prev = ST.units[uid] || { ruleRead: true, bestOk: 0, bestTypeOk: 0, retained: false };
        const passedNow = UI.drillSessionOk >= 9 && UI.drillTypeOk >= 2;
        ST.units[uid] = {
          ruleRead: true,
          bestOk: Math.max(prev.bestOk || 0, UI.drillSessionOk),
          bestTypeOk: Math.max(prev.bestTypeOk || 0, UI.drillTypeOk),
          lastOk: UI.drillSessionOk,
          passedAt: passedNow ? (prev.passedAt || Date.now()) : prev.passedAt || 0,
          retained: passedNow ? !!prev.retained : false,
        };
        saveState(ST);
        UI.unitStage = "summary";
      } else UI.drillIdx++;
      rerender();
    };
    const ru = document.getElementById("cuRetryUnit");
    if (ru) ru.onclick = () => { openUnitLesson(UI.activeUnit); rerender(); };
    const gnu = document.getElementById("cuGoNextUnit");
    if (gnu) gnu.onclick = () => { openUnitLesson(gnu.dataset.uid); rerender(); window.scrollTo(0, 0); };

    // Retention Check handlers
    const submitRet = () => {
      const inp = document.getElementById("cuRetInput");
      if (!inp || UI.retAns !== null) return;
      const item = UI.retQueue[UI.retIdx];
      const val = inp.value.trim();
      if (!val) return;
      const ok = item.accept.some((a) => normAns(a) === normAns(val));
      UI.retAns = { text: val, ok };
      const prev = ST.units[item.unit] || { ruleRead: true, bestOk: 0, bestTypeOk: 0 };
      if (ok) {
        UI.retOkCount++;
        if ((prev.bestOk || 0) >= 9 && (prev.bestTypeOk || 0) >= 2) {
          prev.retained = true;
        }
      } else {
        // Ошибся на отложенной проверке -> сбрасываем статус обратно на повтор!
        prev.retained = false;
        prev.lastOk = 6;
      }
      ST.units[item.unit] = prev;
      saveState(ST);
      rerender();
    };
    const rs = document.getElementById("cuRetSubmit");
    if (rs) rs.onclick = submitRet;
    const ri = document.getElementById("cuRetInput");
    if (ri) {
      if (UI.retAns === null) setTimeout(() => ri.focus(), 40);
      ri.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); submitRet(); } };
    }
    const rn = document.getElementById("cuRetNext");
    if (rn) rn.onclick = () => { UI.retAns = null; UI.retIdx++; rerender(); };
    const nr = document.getElementById("cuNewRet");
    if (nr) nr.onclick = () => { openRetention(); rerender(); };

    // Roadmap
    document.querySelectorAll("[data-cstepchk]").forEach((cb) => {
      cb.onchange = () => { ST.stepsDone[cb.dataset.cstepchk] = cb.checked; saveState(ST); rerender(); };
    });
    document.querySelectorAll("[data-launchstep]").forEach((b) => {
      b.onclick = () => {
        const type = b.dataset.steptype, unit = b.dataset.stepunit, tab = b.dataset.steptab;
        if (type === "diag") { openDiagnostic(); rerender(); window.scrollTo(0, 0); return; }
        if (type === "retention") { openRetention(); rerender(); window.scrollTo(0, 0); return; }
        if (type === "unit" && unit) { openUnitLesson(unit); rerender(); window.scrollTo(0, 0); return; }
        goTab(tab || "today");
      };
    });
  }

  return {
    viewCourse,
    wireCourse,
    openUnitLesson,
    openDiagnostic,
    openRetention,
    getDayPlan,
    summaryStats,
    unitStatus,
    loadState: () => ST,
    reloadState: () => { ST = loadState(); },
    markStepDone: (k) => { ST.stepsDone[k] = true; saveState(ST); },
  };
})();
