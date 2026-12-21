/* TOEFL_AI_CLIENT.js — клиент нейросетевой оценки Writing и Speaking по алгоритмам ETS TOEFL iBT 2026.
   Поддерживает 3 режима автоматически:
   1. Google Gemini API (прямо из браузера или через toefl_server.py — для Writing и сырого аудио Speaking!)
   2. Локальный сервер toefl_server.py: faster-whisper (EN) + BERNETICS/Strata LLM (127.0.0.1:8080)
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
      return { ok: true, label: "BERNETICS LLM + Whisper", cls: "ai-ok" };
    }
    if (cfg.geminiKey || STATUS.gemini_configured) {
      return { ok: true, label: "Gemini AI · готов", cls: "ai-ok" };
    }
    if (STATUS.server && STATUS.whisper) {
      return { ok: true, label: "Whisper EN · подключи AI", cls: "ai-warn" };
    }
    return { ok: false, label: "Офлайн-режим · настроить AI", cls: "ai-off" };
  }

  /* ---------- Прямой вызов Gemini из браузера (работает даже из file:// и с телефона!) ---------- */
  const WRITING_SYS = `You are an official, strict ETS TOEFL iBT (2026 new format, 1.0–6.0 scale with 0.5 increments) certified rater.
Evaluate the student's writing purely by COMMUNICATIVE MEANING, TASK ACHIEVEMENT, ORGANIZATION, GRAMMAR, and VOCABULARY — NEVER penalize a student for not using formulaic template words like "First/Second/Finally" or "Dear Mr. Brown". Judge whether they genuinely fulfilled every requirement of the prompt with natural, clear, accurate English.
Write ALL feedback, comments, error reasons, and advice in crisp, honest RUSSIAN. Keep English quotes and model_rewrite in natural English.
Return ONLY valid JSON:
{
  "band": 4.5,
  "raw_5": 4,
  "verdict": "Короткий честный вердикт в 1–2 предложения на русском",
  "axes": {
    "content": {"score": 4.5, "note": "Как раскрыты пункты задания по смыслу"},
    "organization": {"score": 4.5, "note": "Логика, абзацы, естественность переходов"},
    "grammar": {"score": 4.0, "note": "Точность грамматики, косвенные вопросы, артикли, времена"},
    "vocabulary": {"score": 4.5, "note": "Естественность лексики и тона для данного адресата"}
  },
  "bullet_check": [
    {"requirement": "Кратко суть требования из задания", "status": "done|partial|missing", "note": "Как именно раскрыто или чего не хватило"}
  ],
  "errors": [
    {"original": "ТОЧНАЯ короткая ошибочная фраза/слово из текста", "fix": "исправленный вариант", "reason": "коротко по-русски"}
  ],
  "upgrades": [
    {"after": "точная короткая фраза из текста (2–5 слов), после которой лучше вставить улучшение, или пустая строка", "add": "простая фраза на английском (4–14 слов), которую легко дописать/добавить", "tip": "почему это даст +0.5–1.0 балла (коротко по-русски)"}
  ],
  "strengths": ["Сильная сторона 1", "Сильная сторона 2"],
  "next_step": "Один главный фокус на следующую попытку",
  "model_rewrite": "Полный переписанный вариант уровня 5.5–6.0 на основе идей самого ученика"
}`;

  const SPEAKING_SYS = `You are an official, strict ETS TOEFL iBT (2026 new format, 1.0–6.0 scale with 0.5 increments) Speaking rater.
Listen carefully to the student's audio recording and evaluate accurately:
- For Listen and Repeat: exact word recall, endings (-s/-ed), pronunciation clarity, rhythm, stress, fluency.
- For Take an Interview (45s): Delivery (pronunciation, intonation, natural pace, pauses), Language Use (grammar, vocabulary), Topic Development (direct answer in first 5s, reason, concrete example, conclusion).
Write ALL feedback and tips in crisp, honest RUSSIAN. Keep transcript and model_answer in English.
Return ONLY valid JSON:
{
  "score_5": 4,
  "band": 4.5,
  "transcript": "Точная расшифровка того, что сказал ученик на английском",
  "verdict": "Короткий честный вердикт на русском",
  "delivery": {"score": 4.0, "note": "Произношение, ритм, ударения, паузы, темп"},
  "language": {"score": 4.0, "note": "Грамматика и лексика в речи"},
  "content": {"score": 4.5, "note": "Точность повтора или глубина раскрытия ответа"},
  "missed_words": [],
  "errors": [{"said": "что сказал", "better": "как лучше", "tip": "почему"}],
  "next_step": "Один конкретный приём на следующую попытку",
  "model_answer": "Образцовый естественный ответ уровня 5.5–6.0"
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

  async function directGemini(cfg, sysPrompt, parts) {
    const model = cfg.geminiModel || "gemini-2.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.geminiKey)}`;
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: sysPrompt }] },
        contents: [{ role: "user", parts }],
        generationConfig: { temperature: 0.2, responseMimeType: "application/json" },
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
        const res = await directGemini(cfg, WRITING_SYS, [{ text: msg }]);
        return { ai: true, result: res };
      } catch (e) {
        return { ai: false, reason: String(e.message || e) };
      }
    }

    return {
      ai: false,
      reason: "AI-проверка не подключена. Вставь бесплатный Gemini API ключ в «AI Настройки» или запусти Start-TOEFL-Lab.bat + BERNETICS.",
    };
  }

  async function gradeSpeaking(payload) {
    if (!STATUS.server) await refreshStatus();
    const cfg = loadCfg();
    const base = cfg.serverUrl.replace(/\/$/, "");

    // 1. Локальный сервер (Gemini аудио ИЛИ локальный Whisper EN + BERNETICS LLM)
    if (STATUS.server) {
      try {
        const r = await fetch(base + "/api/grade-speaking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.assign({}, payload, { gemini_api_key: cfg.geminiKey || undefined })),
        });
        if (r.ok) {
          const d = await r.json();
          if (d.ai && d.result) return { ai: true, result: d.result };
          if (d.whisper_only) return { ai: false, whisper_only: true, data: d };
          if (d.reason) return { ai: false, reason: d.reason };
        }
      } catch (e) {}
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
        ]);
        return { ai: true, result: res };
      } catch (e) {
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

  return {
    loadCfg,
    saveCfg,
    refreshStatus,
    getStatus,
    statusSummary,
    gradeWriting,
    gradeSpeaking,
    getWriteHint,
    blobToBase64,
    buildAntigravityPrompt,
  };
})();
