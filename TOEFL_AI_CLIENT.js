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
  const EMAIL_SYS = `You are an objective ETS TOEFL iBT (2026) certified rater for WRITE AN EMAIL (0-5 scale, 0.5 increments allowed for borderline responses).
Official ETS Write an Email rubric:
- 5: Effective, clearly expressed, consistent language facility; well-elaborated communicative purpose; appropriate social conventions/register; rare minor timed typos allowed.
- 4: Mostly effective & easily understood; adequate elaboration; appropriate conventions; few lexical/grammatical errors.
- 3: Partially successful; part of message/bullet missing/vague or noticeable errors in structure, word forms, or register.
- 2: Mostly unsuccessful; limited/irrelevant elaboration; accumulated errors. 1: minimal; 0: blank/off-topic.
Rules:
1. Check every prompt bullet by MEANING and check register/politeness.
2. NEVER deduct points simply because a stylistic rewrite sounds nicer. Classify each item in "errors" with "kind": "grammar" | "spelling" | "style". Every "original" MUST be an exact verbatim quote from the student's text!
Return ONLY valid JSON:
{
  "raw_5": 4,
  "verdict": "1-2 честных предложения на русском по рубрике ETS Email (0–5).",
  "next_step": "Один конкретный фокус",
  "bullet_check": [{"requirement": "требование задания", "status": "done|partial|missing", "note": "пояснение по смыслу"}],
  "errors": [{"original": "ТОЧНАЯ цитата из текста ученика", "fix": "исправление", "kind": "grammar|spelling|style", "reason": "причина на русском"}],
  "upgrades": [{"after": "2-4 слова из текста", "add": "английская фраза", "tip": "зачем"}],
  "model_rewrite": "Идеальный ответ уровня 5/5 (110-130 слов) на основе идей самого ученика."
}`;

  const DISC_SYS = `You are an objective ETS TOEFL iBT (2026) certified rater for WRITE FOR AN ACADEMIC DISCUSSION (0-5 scale, 0.5 increments allowed).
Official ETS Academic Discussion rubric:
- 5: Relevant, clearly expressed contribution; well-elaborated explanations/examples; effective syntactic variety & precise wording; minor timed typos allowed.
- 4: Relevant, easily understood; adequately elaborated explanations/examples; varied structures; few errors.
- 3: Partially successful; explanation/example thin/missing/unclear or noticeable grammar/word-form errors.
- 2: Poorly elaborated or accumulated errors. 1: minimal; 0: blank/off-topic.
Rules:
1. Check directly whether stance answers the professor's question and whether the main argument is meaningfully developed (NOT empty template filler frames).
2. NEVER deduct points just for stylistic preference. Classify each item in "errors" with "kind": "grammar" | "spelling" | "style". Every "original" MUST be an exact verbatim quote from the student's text!
Return ONLY valid JSON:
{
  "raw_5": 4,
  "verdict": "1-2 честных предложения на русском по рубрике ETS Discussion (0–5).",
  "next_step": "Один конкретный фокус",
  "bullet_check": [],
  "errors": [{"original": "ТОЧНАЯ цитата из текста ученика", "fix": "исправление", "kind": "grammar|spelling|style", "reason": "причина на русском"}],
  "upgrades": [{"after": "2-4 слова из текста", "add": "английская фраза", "tip": "зачем"}],
  "model_rewrite": "Идеальный ответ уровня 5/5 (110-130 слов) на основе позиции и примера ученика."
}`;

  function verifyErrorQuotes(text, errors) {
    if (!Array.isArray(errors)) return [];
    const normTxt = String(text || "").replace(/\s+/g, " ").toLowerCase();
    return errors.filter((e) => {
      if (!e || !e.original) return false;
      const o = String(e.original).replace(/\s+/g, " ").trim().toLowerCase();
      return o.length > 0 && normTxt.includes(o);
    }).map((e) => ({
      original: String(e.original).trim(),
      fix: String(e.fix || "").trim(),
      kind: ["grammar", "spelling", "style"].includes(String(e.kind || "").toLowerCase()) ? String(e.kind).toLowerCase() : "grammar",
      reason: String(e.reason || "").trim(),
    }));
  }

  const SPEAKING_SYS = `You are an objective ETS TOEFL iBT (2026) Speaking rater (0-5 integer score_5 per official ETS Scoring Guide).
Listen carefully to the student's audio recording:
- For Listen and Repeat: exact word recall, meaning preservation (flag any negation/time/direction/number shift like before->after as <=3/5!), endings (-s/-ed), pronunciation clarity, rhythm, stress, fluency. Self-correction that finishes cleanly is Score 4.
- For Take an Interview (45s): check RELEVANCE to the question, real elaboration (NEVER award points for empty markers like 'for example' if no real example follows!), Delivery (pace, pauses, intelligibility), Language Use (grammar, vocabulary).
Write ALL feedback in crisp, honest RUSSIAN. Keep transcript and model_answer in English.
Return ONLY valid JSON:
{
  "score_5": 4,
  "relevance": "full|partial|off_topic",
  "transcript": "Точная расшифровка речи на английском",
  "verdict": "Короткий честный вердикт на русском",
  "delivery": {"score": 4.0, "note": "Произношение, ритм, ударения, паузы, темп"},
  "language": {"score": 4.0, "note": "Грамматика и лексика в речи"},
  "content": {"score": 4.5, "note": "Точность повтора или глубина раскрытия ответа"},
  "missed_words": [],
  "errors": [{"said": "точная цитата", "better": "как лучше", "kind": "grammar|style", "tip": "почему"}],
  "next_step": "Один конкретный приём на следующую попытку",
  "model_answer": "Образцовый естественный ответ уровня 5/5"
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
      try {
        const r = await fetch(base + "/api/grade-writing", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            kind,
            prompt: promptObj,
            text,
            elapsed_sec: elapsedSec || 0,
            gemini_api_key: cfg.geminiKey || undefined,
          }),
        });
        if (r.ok) {
          const d = await r.json();
          if (d.ai && d.result) return { ai: true, result: d.result };
          if (d.reason) return { ai: false, reason: d.reason };
        }
      } catch (e) {}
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

    // 1. Локальный сервер (Gemini аудио ИЛИ локальный Whisper EN + локальная LLM)
    if (STATUS.server) {
      try {
        const r = await fetch(base + "/api/grade-speaking", {
          method: "POST",
          signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.assign({}, payload, { gemini_api_key: cfg.geminiKey || undefined })),
        });
        if (r.ok) {
          const d = await r.json();
          if (d.ai && d.result) return { ai: true, result: d.result };
          if (d.speaking_review) return { ai: false, review: d };
          if (d.reason) return { ai: false, reason: d.reason };
        }
      } catch (e) { if(signal?.aborted) throw e; }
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
