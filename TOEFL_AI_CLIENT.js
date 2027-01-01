/* TOEFL_AI_CLIENT.js — клиент нейросетевой оценки Writing и Speaking по алгоритмам ETS TOEFL iBT 2026.
   Поддерживает 3 режима автоматически:
   1. Google Gemini API (прямо из браузера или через toefl_server.py — для Writing и сырого аудио Speaking!)
   2. Локальный сервер toefl_server.py: faster-whisper (EN) + Strata LLM (127.0.0.1:8080)
   3. Офлайн-резерв (TOEFL_CHECK.js) + 1-клик копирование пакета на разбор в Antigravity. */
window.ETS_AI = (function () {
  "use strict";

  const CFG_KEY = "toefl_ai_cfg_v1";
  const DEFAULT_CFG = {
    geminiKey: "",
    geminiModel: "gemini-2.5-flash",
    serverUrl: (location.protocol.startsWith("http") && !location.hostname.endsWith("github.io")) ? location.origin : "http://127.0.0.1:7878",
  };

  let STATUS = {
    checked: false,
    server: false,
    whisper: false,
    edge_tts: false,
    gemini_configured: false,
    local_llm_online: false,
  };

  function loadCfg() {
    try {
      const raw = JSON.parse(localStorage.getItem(CFG_KEY) || "{}");
      const merged = Object.assign({}, DEFAULT_CFG, raw);
      if (merged.serverUrl && merged.serverUrl.includes("github.io")) merged.serverUrl = "http://127.0.0.1:7878";
      return merged;
    } catch (e) {
      return Object.assign({}, DEFAULT_CFG);
    }
  }

  function saveCfg(patch) {
    const cfg = Object.assign(loadCfg(), patch || {});
    try {
      localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
    } catch (e) {}
    // Синхронизируем с локальным сервером, если он запущен
    fetch(cfg.serverUrl.replace(/\/$/, "") + "/api/config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gemini_api_key: cfg.geminiKey,
        gemini_model: cfg.geminiModel,
      }),
    }).catch(() => {});
    return cfg;
  }

  async function refreshStatus() {
    const cfg = loadCfg();
    const base = cfg.serverUrl.replace(/\/$/, "");
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 1400);
      const r = await fetch(base + "/api/status", { signal: ctrl.signal });
      clearTimeout(tid);
      if (r.ok) {
        const d = await r.json();
        STATUS = Object.assign({ checked: true }, d);
        if (cfg.geminiKey) STATUS.gemini_configured = true;
        return STATUS;
      }
    } catch (e) {}
    STATUS = {
      checked: true,
      server: false,
      whisper: false,
      edge_tts: false,
      gemini_configured: !!cfg.geminiKey,
      local_llm_online: false,
    };
    return STATUS;
  }

  function getStatus() {
    return STATUS;
  }

  function statusSummary() {
    const cfg = loadCfg();
    if (STATUS.server && STATUS.local_llm_online) {
      return { ok: true, label: "Локальная проверка готова", cls: "ai-ok" };
    }
    if (cfg.geminiKey || STATUS.gemini_configured) {
      return { ok: true, label: "Gemini AI · готов", cls: "ai-ok" };
    }
    if (STATUS.server && STATUS.whisper) {
      return { ok: true, label: "Whisper EN · подключи AI", cls: "ai-warn" };
    }
    return { ok: false, label: "Офлайн-режим · настроить AI", cls: "ai-off" };
  }

  const GRADER_VERSION = "v11.0-ets2026";

  /* ---------- Прямой вызов Gemini из браузера (GitHub Pages / телефон) с раздельными рубриками ETS 2026 ---------- */
  const EMAIL_SYS = `You are an objective, consistent ETS TOEFL iBT (2026) certified rater for WRITE AN EMAIL (0-5 scale, 0.5 increments).
Official ETS Write an Email rubric:
- 5 (Band 6.0): All prompt bullets & sub-questions clearly addressed with concrete details; appropriate polite register; varied clear English; 0-1 minor timed typos allowed.
- 4 (Band 4.5): Mostly effective & easily understood; all main points clear; 1-3 minor grammar/spelling errors.
- 3 (Band 3.5): Sub-question/bullet missing, vague, or tone mismatch, OR noticeable grammar/spelling errors.
- 2: Limited elaboration or frequent errors. 1: minimal; 0: blank/off-topic.
Rules:
1. NO REQUIRED TEMPLATE & ZERO TEMPLATE BIAS: Standard polite frames ("Dear...", "I am writing to...", "Could you please let me know...", "Best regards,") are simply ONE valid way to score 5/5. NEVER require them, NEVER boost a score merely for using memorized phrases if content/grammar is weak, and NEVER penalize the student for writing in completely different natural English structures! Grade strictly by official ETS criteria (bullets, concrete details, register, clarity, real grammar/spelling). Also ANY accurate English tense (Past Simple, Present Simple, Present Perfect, Present Perfect Continuous, Future, Conditionals) is 100% valid — NEVER penalize a tense as "non-target" if it fits the meaning accurately!
2. ZERO stylistic nitpicks in "errors": include ONLY real "grammar" or "spelling" errors that hurt ETS accuracy (return [] if clean!). Every "original" MUST be an exact verbatim quote from the student's text.
3. If all bullets are "done" with concrete details and real errors <= 1 minor slip, award raw_5 = 5!
4. Whenever raw_5 < 5, "next_step" MUST state the exact 1-2 changes needed to raise THIS email to 5/5. Fixing "errors" + inserting "upgrades" MUST raise the student's EXACT text to 5/5. In "model_rewrite", KEEP the student's own structure and ideas, simply fixing errors and adding missing details to 5/5!
Return ONLY valid JSON:
{
  "raw_5": 5,
  "verdict": "1-2 честных предложения на русском по рубрике ETS Email (0–5).",
  "next_step": "Один конкретный шаг, чтобы получить 5/5",
  "bullet_check": [{"requirement": "требование задания", "status": "done|partial|missing", "quote": "цитата или MISSING", "note": "пояснение по смыслу"}],
  "errors": [{"original": "ТОЧНАЯ цитата из текста ученика", "fix": "исправление", "kind": "grammar|spelling", "reason": "реальная ошибка на русском"}],
  "upgrades": [{"after": "2-4 слова из текста", "add": "готовая английская фраза для 5/5", "tip": "что закрывает до 5/5"}],
  "model_rewrite": "Тот же текст ученика в ЕГО структуре, доведённый до 5/5 (110-135 слов)."
}`;

  const DISC_SYS = `You are an objective, consistent ETS TOEFL iBT (2026) certified rater for WRITE FOR AN ACADEMIC DISCUSSION (0-5 scale, 0.5 increments).
Official ETS Academic Discussion rubric:
- 5 (Band 6.0): Clear stance + classmate link + original developed argument + concrete example/mechanism + complete ending; 0-1 minor timed slips allowed.
- 4 (Band 4.5): Clear stance + argument + adequate example; 1-3 minor grammar/spelling errors.
- 3 (Band 3.5): Example/explanation thin/vague/repetitive OR noticeable grammar/spelling errors or sentence fragments.
- 2: Poorly elaborated or accumulated errors. 1: minimal; 0: blank/off-topic.
Rules:
1. NO REQUIRED TEMPLATE & ZERO TEMPLATE BIAS: Standard academic markers ("In my view,", "Building on that,", "In practical terms,", "For instance,", "Admittedly...; however,", "Therefore,") are simply ONE valid way to structure a 5/5 post. NEVER require them, NEVER boost merely for connectors, and NEVER penalize different natural English structures! Grade strictly by official ETS criteria.
2. Check all 4 structure pillars in "bullet_check": (1) Позиция + связь с однокурсником, (2) Свой новый аргумент, (3) Конкретный пример / механизм, (4) Связность и завершённый вывод.
3. ZERO stylistic nitpicks in "errors": include ONLY real "grammar" or "spelling" errors (return [] if clean!). Every "original" MUST be an exact verbatim quote from the student's text.
4. If all 4 pillars are "done" with concrete example/mechanism (105+ words) and real errors <= 1 minor slip, award raw_5 = 5!
5. Applying "errors" + "upgrades" MUST lift the student's EXACT essay to 5/5. In "model_rewrite", KEEP the student's OWN structure and stance, only fixing errors and adding missing concrete detail to 5/5!
Return ONLY valid JSON:
{
  "raw_5": 5,
  "verdict": "1-2 честных предложения на русском по структуре и рубрике ETS Discussion (0–5).",
  "next_step": "Один конкретный шаг, чтобы получить 5/5",
  "bullet_check": [
    {"requirement": "1. Позиция + связь с однокурсником", "status": "done|partial|missing", "quote": "цитата или MISSING", "note": "пояснение"},
    {"requirement": "2. Свой новый аргумент", "status": "done|partial|missing", "quote": "цитата или MISSING", "note": "пояснение"},
    {"requirement": "3. Конкретный пример / механизм", "status": "done|partial|missing", "quote": "цитата или MISSING", "note": "пояснение"},
    {"requirement": "4. Связность и завершённый вывод", "status": "done|partial|missing", "quote": "цитата или MISSING", "note": "пояснение"}
  ],
  "errors": [{"original": "ТОЧНАЯ цитата из текста ученика", "fix": "исправление", "kind": "grammar|spelling", "reason": "реальная ошибка на русском"}],
  "upgrades": [{"after": "2-4 слова из текста", "add": "готовое предложение с конкретным примером/деталью", "tip": "что закрывает до 5/5"}],
  "model_rewrite": "Текст ученика в ЕГО ЖЕ структуре и с ЕГО позицией, доведённый до 5/5 (115-145 слов)."
}`;

  function verifyErrorQuotes(text, errors) {
    if (!Array.isArray(errors)) return [];
    const normTxt = String(text || "").replace(/\s+/g, " ").toLowerCase();
    return errors.filter((e) => {
      if (!e || !e.original) return false;
      const kind = String(e.kind || "grammar").toLowerCase();
      if (kind === "style") return false;
      const o = String(e.original).replace(/\s+/g, " ").trim().toLowerCase();
      return o.length > 0 && normTxt.includes(o);
    }).map((e) => ({
      original: String(e.original).trim(),
      fix: String(e.fix || "").trim(),
      kind: String(e.kind || "").toLowerCase() === "spelling" ? "spelling" : "grammar",
      reason: String(e.reason || "").trim(),
    }));
  }

  const SPEAKING_SYS = `You are an objective, fair ETS TOEFL iBT (2026) Speaking rater (0-5 integer score_5 per official ETS Scoring Guide).
Listen carefully to the student's audio recording:
- For Listen and Repeat: exact word recall, meaning preservation (flag any negation/time/direction/number shift like before->after as <=3/5!), endings (-s/-ed), pronunciation clarity, rhythm, stress, fluency. Self-correction that finishes cleanly is Score 4; harmless phrasal particle drops or close campus synonyms (workout->exercise) keep Score 4.
- For Take an Interview (45s): check RELEVANCE (including any 2nd sub-question), real elaboration/details, Delivery (pace, pauses, intelligibility), Language Use (grammar, vocabulary). Short natural conversational endings (3-6 words) are 100% expected — NEVER deduct points for lacking a formal essay summary! NEVER include stylistic nitpicks in "errors" — include ONLY real grammar/meaning errors (return [] if clear with 0-1 minor slips).
Write ALL feedback in crisp, honest RUSSIAN. Keep transcript and model_answer in English.
Return ONLY valid JSON:
{
  "score_5": 5,
  "relevance": "full|partial|off_topic",
  "transcript": "Точная расшифровка речи на английском",
  "verdict": "Короткий честный вердикт на русском",
  "delivery": {"score": 4.5, "note": "Произношение, ритм, ударения, паузы, темп"},
  "language": {"score": 4.5, "note": "Грамматика и лексика в речи"},
  "content": {"score": 4.5, "note": "Точность повтора или глубина раскрытия ответа"},
  "missed_words": [],
  "errors": [{"said": "точная цитата", "better": "точное исправление", "kind": "grammar", "tip": "почему"}],
  "next_step": "Один конкретный приём на следующую попытку",
  "model_answer": "Образцовый естественный ответ уровня 5/5 с короткой живой точкой"
}`;

  function parseJsonSafe(text) {
    let s = String(text || "").trim();
    if (s.startsWith("```")) {
      s = s.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    }
    const i = s.indexOf("{"), j = s.lastIndexOf("}");
    if (i >= 0 && j > i) s = s.slice(i, j + 1);
    return JSON.parse(s);
  }

  async function directGemini(cfg, sysPrompt, parts, signal) {
    const model = cfg.geminiModel || "gemini-2.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.geminiKey)}`;
    const r = await fetch(url, {
      method: "POST",
      signal,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: sysPrompt }] },
        contents: [{ role: "user", parts }],
        generationConfig: { temperature: 0.0, responseMimeType: "application/json" },
      }),
    });
    if (!r.ok) {
      const errTxt = await r.text();
      throw new Error(`Gemini HTTP ${r.status}: ${errTxt.slice(0, 180)}`);
    }
    const d = await r.json();
    const out = parseJsonSafe(d.candidates[0].content.parts[0].text);
    out.provider = `Gemini (${model})`;
    return out;
  }

  async function gradeWriting(kind, promptObj, text, elapsedSec) {
    const cfg = loadCfg();
    const base = cfg.serverUrl.replace(/\/$/, "");

    // 1. Пробуем локальный сервер (если статус ещё не проверен — делаем быстрый refresh)
    if (!STATUS.server) {
      try { await refreshStatus(); } catch (e) {}
    }
    if (STATUS.server) {
      const ctrl = new AbortController();
      const tm = setTimeout(() => ctrl.abort(), 240000);
      try {
        const r = await fetch(base + "/api/grade-writing", {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            kind,
            prompt: promptObj,
            text,
            elapsed_sec: elapsedSec || 0,
            gemini_api_key: cfg.geminiKey || undefined,
          }),
        });
        clearTimeout(tm);
        if (r.ok) {
          const d = await r.json();
          if (d.ai && d.result) return { ai: true, result: d.result };
          if (d.reason) return { ai: false, reason: d.reason };
        }
      } catch (e) {
        clearTimeout(tm);
        if (e && e.name === "AbortError") {
          return { ai: false, status: "ungraded", reason: "Проверка Writing заняла слишком много времени (таймаут 240 с) — текст сохранён, нажми «Перепроверить»." };
        }
      }
    }

    // 2. Прямой вызов Gemini из браузера (если ключ введён)
    if (cfg.geminiKey) {
      try {
        const msg =
          `TASK TYPE: ${kind === "email" ? "Write an Email (7 min)" : "Write for an Academic Discussion (10 min)"}\n` +
          `PROMPT:\n${JSON.stringify(promptObj, null, 2)}\n\nELAPSED: ${elapsedSec || 0}s\nSTUDENT RESPONSE:\n${text}`;
        const res = await directGemini(cfg, kind === "email" ? EMAIL_SYS : DISC_SYS, [{ text: msg }]);
        res.errors = verifyErrorQuotes(text, res.errors);
        res.grader_version = GRADER_VERSION;
        res.grader_source = "gemini_text";
        return { ai: true, status: "graded", grader_version: GRADER_VERSION, grader_source: "gemini_text", result: res };
      } catch (e) {
        return { ai: false, status: "ungraded", grader_version: GRADER_VERSION, grader_source: "ungraded", reason: String(e.message || e) };
      }
    }

    return {
      ai: false,
      status: "ungraded",
      grader_version: GRADER_VERSION,
      grader_source: "ungraded",
      reason: "Оценка не получена: AI-проверка не подключена. Вставь Gemini API ключ в «AI Настройки» или запусти локальный сервер.",
    };
  }

  async function gradeSpeaking(payload, signal) {
    if (!STATUS.server) await refreshStatus();
    const cfg = loadCfg();
    const base = cfg.serverUrl.replace(/\/$/, "");

    // 1. Локальный сервер (Gemini аудио ИЛИ локальный Whisper EN + локальная LLM) с жёстким таймаутом против зависаний
    if (STATUS.server) {
      const ctrl = new AbortController();
      const timeoutMs = payload.kind === "lnr" ? 45000 : 160000;
      const tm = setTimeout(() => ctrl.abort(), timeoutMs);
      const onExtAbort = () => ctrl.abort();
      if (signal) {
        if (signal.aborted) { clearTimeout(tm); throw new DOMException("Aborted", "AbortError"); }
        signal.addEventListener("abort", onExtAbort, { once: true });
      }
      try {
        const r = await fetch(base + "/api/grade-speaking", {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.assign({}, payload, { gemini_api_key: cfg.geminiKey || undefined })),
        });
        clearTimeout(tm);
        if (signal) signal.removeEventListener("abort", onExtAbort);
        if (r.ok) {
          const d = await r.json();
          if (d.ai && d.result) return { ai: true, result: d.result };
          if (d.speaking_review) return { ai: false, review: d };
          if (d.reason) return { ai: false, reason: d.reason };
        }
      } catch (e) {
        clearTimeout(tm);
        if (signal) signal.removeEventListener("abort", onExtAbort);
        if (signal?.aborted) throw e;
        if (e && e.name === "AbortError") {
          return { ai: false, reason: "Проверка заняла слишком много времени (таймаут) — запись сохранена, нажми «Повторить проверку»." };
        }
      }
    }

    // 2. Прямой мультимодальный вызов Gemini из браузера по сырому аудио!
    if (cfg.geminiKey && payload.audio_b64) {
      try {
        const meta =
          `TASK TYPE: ${payload.kind === "lnr" ? "Listen and Repeat" : "Take an Interview (45s)"}\n` +
          `SCENARIO: ${payload.scenario || ""}\n` +
          (payload.kind === "lnr"
            ? `TARGET SENTENCE TO REPEAT: ${payload.target_text || ""}\n`
            : `INTERVIEWER QUESTION: ${payload.question || ""}\n`) +
          "Listen carefully to the attached student audio recording and grade strictly per ETS TOEFL iBT 2026.";
        const res = await directGemini(cfg, SPEAKING_SYS, [
          { text: meta },
          { inline_data: { mime_type: (payload.mime_type || "audio/webm").split(";")[0], data: payload.audio_b64 } },
        ], signal);
        res.grader_version = GRADER_VERSION;
        res.grader_source = "gemini_audio";
        return { ai: true, status: "graded", grader_version: GRADER_VERSION, grader_source: "gemini_audio", result: res };
      } catch (e) {
        if(signal?.aborted) throw e;
        return { ai: false, reason: String(e.message || e) };
      }
    }

    return {
      ai: false,
      reason: "Для голосовой AI-проверки вставь Gemini API ключ в «AI Настройки» (слышит произношение напрямую!) или запусти Start-TOEFL-Lab.bat (локальный Whisper EN).",
    };
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => {
        const s = String(fr.result || "");
        resolve(s.includes(",") ? s.split(",")[1] : s);
      };
      fr.onerror = reject;
      fr.readAsDataURL(blob);
    });
  }

  function buildAntigravityPrompt(kind, promptObj, text) {
    return (
      `Оцени мой ответ TOEFL iBT 2026 (${kind === "email" ? "Write an Email" : "Academic Discussion"}) строго по рубрикам ETS (шкала 1.0–6.0, шаг 0.5) по смыслу, без шаблонов: 4 оси, все ошибки с исправлениями и переписанный вариант уровня 5.5–6.0.\n\n` +
      `Задание:\n${kind === "email" ? `To: ${promptObj.to}\nSubject: ${promptObj.subject}\n${promptObj.situation}` : promptObj.question}\n\n` +
      `Мой текст:\n${text}`
    );
  }

  async function getWriteHint(kind, promptObj, text, stepTitle, stepGoal) {
    const cfg = loadCfg();
    const base = cfg.serverUrl.replace(/\/$/, "");
    try {
      const ctrl = new AbortController();
      const tm = setTimeout(() => ctrl.abort(), 50000);
      const r = await fetch(base + "/api/write-hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          kind,
          prompt: promptObj,
          text,
          step_title: stepTitle,
          step_goal: stepGoal,
          gemini_api_key: cfg.geminiKey || "",
        }),
      });
      clearTimeout(tm);
      if (r.ok) {
        const d = await r.json();
        if (d.ok && Array.isArray(d.options) && d.options.length) return d;
      }
    } catch (e) {}
    return { ok: false, options: [] };
  }

  async function generateBasItems(tag, count, avoid) {
    const cfg = loadCfg();
    const base = cfg.serverUrl.replace(/\/$/, "");
    try {
      const ctrl = new AbortController();
      const tm = setTimeout(() => ctrl.abort(), 55000);
      const r = await fetch(base + "/api/generate-bas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          tag: tag || "условное",
          count: count || 6,
          avoid: avoid || [],
          gemini_api_key: cfg.geminiKey || "",
        }),
      });
      clearTimeout(tm);
      if (r.ok) {
        const d = await r.json();
        if (d.ok && Array.isArray(d.items) && d.items.length) return d.items;
      }
    } catch (e) {}
    return [];
  }

  return {
    loadCfg,
    saveCfg,
    refreshStatus,
    getStatus,
    statusSummary,
    gradeWriting,
    gradeSpeaking,
    getWriteHint,
    generateBasItems,
    blobToBase64,
    buildAntigravityPrompt,
  };
})();
