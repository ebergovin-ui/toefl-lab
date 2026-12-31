/* TOEFL_SYNC.js — Автоматическая облачная синхронизация прогресса между ПК, Pixel и любым браузером.
   Хранит данные в приватном GitHub Gist пользователя (toefl_lab_sync.json) с умным слиянием без потери
   офлайн-прогресса. Токен НИКОГДА не вшит в публичный сайт:
   - в Android-приложении на Pixel подхватывается автоматически через AndroidLab.getSyncConfig();
   - на ноутбуке подхватывается автоматически с локального сервера (/api/sync-config);
   - на любом новом браузере подключается за 1 клик по Magic-ссылке или в модалке «☁ Синхронизация». */
window.ETS_SYNC = (function () {
  "use strict";

  const CFG_KEY = "toefl_sync_cfg_v1";
  const LAB_KEY = "toefl_lab_v1";
  const COURSE_KEY = "toefl_course_v1";

  let STATUS = { state: "idle", text: "Облако: проверка…", lastSync: 0, configured: false, lastDevice: "" };
  let pushTimer = null;
  let pollTimer = null;
  let lastEtag = "";
  let dirtyLocal = false;
  let syncing = false;
  let onStatusCb = null;
  let onDataMergedCb = null;

  function deviceLabel() {
    if (window.AndroidLab) return "Pixel (приложение)";
    if (/android|iphone|ipad/i.test(navigator.userAgent || "")) return "Телефон (браузер)";
    if (location.hostname === "127.0.0.1" || location.hostname === "localhost") return "Ноутбук (локально)";
    return "ПК / браузер";
  }

  function loadCfg() {
    try {
      const p = JSON.parse(localStorage.getItem(CFG_KEY) || "{}");
      return { gistId: p.gistId || "", token: p.token || "" };
    } catch (e) {
      return { gistId: "", token: "" };
    }
  }

  function saveCfg(gistId, token) {
    const cfg = { gistId: String(gistId || "").trim(), token: String(token || "").trim() };
    try {
      localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
    } catch (e) {}
    STATUS.configured = !!(cfg.gistId && cfg.token);
    notify();
    return cfg;
  }

  function notify() {
    if (typeof onStatusCb === "function") onStatusCb(STATUS);
  }

  function setStatus(state, text) {
    STATUS.state = state;
    STATUS.text = text;
    if (state === "ok") STATUS.lastSync = Date.now();
    notify();
  }

  function fmtTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  /* Автоподхват конфигурации без ручного ввода (Pixel App, Magic Link #sync=..., или локальный сервер ПК) */
  async function bootstrapConfig() {
    // 1. Magic Link из URL-хэша (#sync=base64(json)) — сразу очищаем хэш из адресной строки!
    try {
      if (location.hash && location.hash.startsWith("#sync=")) {
        const raw = atob(decodeURIComponent(location.hash.slice(6)));
        const obj = JSON.parse(raw);
        if (obj.gistId && obj.token) {
          saveCfg(obj.gistId, obj.token);
          history.replaceState(null, "", location.pathname + location.search);
        }
      }
    } catch (e) {}

    // 2. Личное Android-приложение на Pixel (AndroidLab bridge)
    try {
      if (window.AndroidLab && typeof window.AndroidLab.getSyncConfig === "function") {
        const raw = window.AndroidLab.getSyncConfig();
        if (raw) {
          const obj = JSON.parse(raw);
          if (obj.gistId && obj.token) saveCfg(obj.gistId, obj.token);
        }
      }
    } catch (e) {}

    // 3. Локальный сервер на ноутбуке (http://127.0.0.1:7878 или LAN)
    let cfg = loadCfg();
    if (!cfg.gistId || !cfg.token) {
      const candidates = [];
      if (location.protocol.startsWith("http") && (location.hostname === "127.0.0.1" || location.hostname === "localhost" || /^192\.168\.|^10\.|^172\./.test(location.hostname))) {
        candidates.push(location.origin);
      }
      candidates.push("http://127.0.0.1:7878", "http://localhost:7878");
      for (const base of candidates) {
        try {
          const ctrl = new AbortController();
          const t = setTimeout(() => ctrl.abort(), 900);
          const r = await fetch(base + "/api/sync-config", { signal: ctrl.signal });
          clearTimeout(t);
          if (r.ok) {
            const d = await r.json();
            if (d.gistId && d.token) {
              cfg = saveCfg(d.gistId, d.token);
              break;
            }
          }
        } catch (e) {}
      }
    }

    STATUS.configured = !!(cfg.gistId && cfg.token);
    if (!STATUS.configured) {
      setStatus("off", "Облако: настроить");
    }
    return cfg;
  }

  /* Умное слияние локального и облачного состояния БЕЗ потери офлайн-ответов */
  function mergeArray(a, b, keyFn) {
    const out = [];
    const seen = new Map();
    for (const item of [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]) {
      if (!item) continue;
      const k = keyFn(item);
      if (!seen.has(k)) {
        seen.set(k,out.length);
        out.push(item);
      } else if(Number(item.updatedAt || 0)>Number(out[seen.get(k)].updatedAt || 0)){
        out[seen.get(k)]=item;
      }
    }
    out.sort((x, y) => (x.ts || 0) - (y.ts || 0));
    return out;
  }

  // Подтверждённые пользователем удаления ошибочных/усталых сессий (чтобы не воскресали из кэша устройств)
  const BUILTIN_PURGED_WINDOWS = [
    { kind: "bas", fromTs: 1798299290000, toTs: 1798300420000 }, // 26.12.2026 18:34:50..18:53:40 (2 вечерних сета BAS)
  ];

  function applyPurgedWindows(obj) {
    if (!obj) return obj;
    const wins = [
      ...BUILTIN_PURGED_WINDOWS,
      ...(Array.isArray(obj.purgedWindows) ? obj.purgedWindows : []),
    ].filter((w) => w && w.kind && Number.isFinite(w.fromTs) && Number.isFinite(w.toTs));
    if (!wins.length) return obj;
    const inWin = (kind, ts) =>
      Number.isFinite(ts) && wins.some((w) => w.kind === kind && ts >= w.fromTs && ts <= w.toTs);
    if (Array.isArray(obj.bas)) {
      obj.bas = obj.bas.filter((x) => !x || !inWin("bas", x.ts));
    }
    if (Array.isArray(obj.studioLog)) {
      obj.studioLog = obj.studioLog.filter(
        (x) => !x || !((x.kind === "write_bas" || x.kind === "seen_bas") && inWin("bas", x.ts))
      );
    }
    return obj;
  }

  // Сворачиваем старые (>2 дней) одиночные логи vocab_rev в 1 компактную запись на день,
  // чтобы studioLog не упирался в лимит 2500 записей и Gist не превышал 1 МБ.
  // Используем Math.max(indivSum, rollupMax) — защищено от двойного счёта при мердже со старыми устройствами!
  function compactOldVocabRevs(studioLog) {
    if (!Array.isArray(studioLog) || !studioLog.length) return [];
    const now = new Date();
    const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2).getTime();
    const pad2 = (n) => String(n).padStart(2, "0");
    const keep = [];
    const oldByDay = new Map();
    for (const item of studioLog) {
      if (!item || item.kind !== "vocab_rev" || item.complete === false) {
        if (item) keep.push(item);
        continue;
      }
      const ts = Number(item.ts || 0);
      if (!ts || ts >= cutoff) {
        keep.push(item);
        continue;
      }
      const d = new Date(ts);
      const iso = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
      let rec = oldByDay.get(iso);
      if (!rec) {
        rec = { indiv: 0, rollup: 0, middayTs: new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12, 0, 0).getTime() };
        oldByDay.set(iso, rec);
      }
      const val = Math.max(1, Number(item.max || 1));
      if (item.rollup) rec.rollup = Math.max(rec.rollup, val);
      else rec.indiv += val;
    }
    for (const [iso, rec] of oldByDay.entries()) {
      const cnt = Math.max(rec.indiv, rec.rollup);
      if (cnt > 0) {
        keep.push({
          kind: "vocab_rev",
          id: "vrev_day_" + iso,
          ts: rec.middayTs,
          max: cnt,
          complete: true,
          rollup: true,
          updatedAt: rec.middayTs + cnt,
        });
      }
    }
    keep.sort((x, y) => (x.ts || 0) - (y.ts || 0));
    return keep;
  }

  function mergeLab(localObj, remoteObj) {
    const L = localObj || {};
    const R = remoteObj || {};
    const rawStudio = mergeArray(L.studioLog, R.studioLog, (x) => `${x.kind}|${x.id}|${new Date(x.ts || 0).toDateString()}`);
    const merged = {
      bas: mergeArray(L.bas, R.bas, (x) => `${x.id}|${x.ts}|${x.ok}`),
      email: mergeArray(L.email, R.email, (x) => `${x.id}|${x.ts}|${x.words}`),
      disc: mergeArray(L.disc, R.disc, (x) => `${x.id}|${x.ts}|${x.words}`),
      lnr: mergeArray(L.lnr, R.lnr, (x) => `${x.id}|${x.ts}`),
      ti: mergeArray(L.ti, R.ti, (x) => `${x.id}|${x.ts}`),
      calib: mergeArray(L.calib, R.calib, (x) => `${x.date}|${x.source}|${x.ts}`),
      metro: mergeArray(L.metro, R.metro, (x) => `${x.id}|${x.ts}|${x.ok}`),
      studioLog: compactOldVocabRevs(rawStudio).slice(-2500),
      purgedWindows: mergeArray([...BUILTIN_PURGED_WINDOWS, ...(Array.isArray(L.purgedWindows) ? L.purgedWindows : [])], R.purgedWindows, (w) => `${w.kind}|${w.fromTs}|${w.toTs}`),
      days: {},
    };
    applyPurgedWindows(merged);
    // Постоянный реестр пройденных ID по всем подмодулям (никогда не вытесняется и объединяется между ПК и Pixel!)
    const mergedSeen = {};
    const allSeenKeys = new Set([...Object.keys(L.seenIds || {}), ...Object.keys(R.seenIds || {})]);
    allSeenKeys.forEach((k) => {
      const s = new Set([
        ...(Array.isArray((L.seenIds || {})[k]) ? L.seenIds[k] : []),
        ...(Array.isArray((R.seenIds || {})[k]) ? R.seenIds[k] : []),
      ].map((x) => String(x)));
      mergedSeen[k] = Array.from(s);
    });
    merged.seenIds = mergedSeen;
    const allDays = new Set([...Object.keys(L.days || {}), ...Object.keys(R.days || {})]);
    allDays.forEach((d) => {
      merged.days[d] = Object.assign({}, (R.days || {})[d] || {}, (L.days || {})[d] || {});
    });
    // Синхронизируем прогресс заучивания 36 фраз-спасателей (берём лучший streak)
    const pm = {};
    const allPm = new Set([...Object.keys(L.phraseMastery || {}), ...Object.keys(R.phraseMastery || {})]);
    allPm.forEach((pid) => {
      pm[pid] = Math.max(Number((L.phraseMastery || {})[pid] || 0), Number((R.phraseMastery || {})[pid] || 0));
    });
    merged.phraseMastery = pm;
    merged.phraseCards = Object.assign({}, R.phraseCards || {});
    for (const [id, card] of Object.entries(L.phraseCards || {})) {
      if ((card?.updatedAt || 0) >= (merged.phraseCards[id]?.updatedAt || 0)){
        merged.phraseCards[id] = card;
      }
    }
    // Синхронизируем личный словарь (по нормализованному en, побеждает более свежее updatedAt)
    const vMap = new Map();
    const putV = (item) => {
      if (!item || !item.en) return;
      const k = String(item.en).trim().toLowerCase();
      if (!k) return;
      const prev = vMap.get(k);
      if (!prev || Number(item.updatedAt || item.ts || 0) >= Number(prev.updatedAt || prev.ts || 0)) {
        vMap.set(k, item);
      }
    };
    (Array.isArray(R.vocab) ? R.vocab : []).forEach(putV);
    (Array.isArray(L.vocab) ? L.vocab : []).forEach(putV);
    merged.vocab = Array.from(vMap.values()).sort((a, b) => (a.ts || 0) - (b.ts || 0));
    // Применяем подтверждённую очистку активного словаря (без потери выученных слов) на обеих сторонах синхронизации
    if (window.ETS_VOCAB && typeof ETS_VOCAB.applyVocabCleanup === "function") {
      ETS_VOCAB.applyVocabCleanup(merged.vocab);
    }
    // Синхронизируем безлимитные огоньки и серию дней TOEFL Cards (с зеркалом в days.__cardsMeta от старых вкладок!)
    const pickMeta = (obj) => {
      const a = (obj.vocabMeta && typeof obj.vocabMeta === "object") ? obj.vocabMeta : null;
      const b = (obj.days && obj.days.__cardsMeta && typeof obj.days.__cardsMeta === "object") ? obj.days.__cardsMeta : null;
      const hasA = a && (Object.keys(a.flamesByDate || {}).length > 0 || Number(a.streakOffset || 0) > 0);
      return hasA ? a : (b || a || {});
    };
    const lm = pickMeta(L);
    const rm = pickMeta(R);
    const mergedFlames = {};
    const allFlameDays = new Set([...Object.keys(rm.flamesByDate || {}), ...Object.keys(lm.flamesByDate || {})]);
    allFlameDays.forEach((dk) => {
      mergedFlames[dk] = Math.max(Number((rm.flamesByDate || {})[dk] || 0), Number((lm.flamesByDate || {})[dk] || 0));
    });
    const lStTs = Number(lm.streakUpdatedAt || 0);
    const rStTs = Number(rm.streakUpdatedAt || 0);
    const lGoalTs = Number(lm.goalUpdatedAt || 0);
    const rGoalTs = Number(rm.goalUpdatedAt || 0);
    const lSrsTs = Number(lm.srsCfgUpdatedAt || 0);
    const rSrsTs = Number(rm.srsCfgUpdatedAt || 0);
    const sumFlames = Object.values(mergedFlames).reduce((a, b) => a + (Number(b) || 0), 0);
    merged.vocabMeta = {
      flamesByDate: mergedFlames,
      streakOffset: lStTs >= rStTs ? Number(lm.streakOffset || 0) : Number(rm.streakOffset || 0),
      streakAnchorDate: lStTs >= rStTs ? String(lm.streakAnchorDate || "") : String(rm.streakAnchorDate || ""),
      streakUpdatedAt: Math.max(lStTs, rStTs),
      dailyGoal: lGoalTs >= rGoalTs ? Number(lm.dailyGoal || rm.dailyGoal || 50) : Number(rm.dailyGoal || lm.dailyGoal || 50),
      goalUpdatedAt: Math.max(lGoalTs, rGoalTs),
      maxIntervalDays: lSrsTs >= rSrsTs ? Number(lm.maxIntervalDays || rm.maxIntervalDays || 7) : Number(rm.maxIntervalDays || lm.maxIntervalDays || 7),
      cardDir: lSrsTs >= rSrsTs ? String(lm.cardDir || rm.cardDir || "both") : String(rm.cardDir || lm.cardDir || "both"),
      srsCfgUpdatedAt: Math.max(lSrsTs, rSrsTs),
      totalReviews: Math.max(Number(lm.totalReviews || 0), Number(rm.totalReviews || 0), sumFlames),
      updatedAt: Math.max(Number(lm.updatedAt || 0), Number(rm.updatedAt || 0)),
    };
    merged.days.__cardsMeta = merged.vocabMeta;
    // Синхронизируем результаты раздельных полных секционных пробников (по самому свежему ts)
    const sm = {};
    const allSmIds = new Set([...Object.keys(R.sectionMocks || {}), ...Object.keys(L.sectionMocks || {})]);
    allSmIds.forEach((mid) => {
      const rM = (R.sectionMocks || {})[mid] || {};
      const lM = (L.sectionMocks || {})[mid] || {};
      const outM = {};
      for (const sec of new Set([...Object.keys(rM), ...Object.keys(lM)])) {
        const rv = rM[sec];
        const lv = lM[sec];
        outM[sec] = (lv?.ts || 0) >= (rv?.ts || 0) ? (lv || rv) : rv;
      }
      sm[mid] = outM;
    });
    merged.sectionMocks = sm;
    return merged;
  }

  function mergeCourse(localObj, remoteObj) {
    const L = localObj || {};
    const R = remoteObj || {};
    const lMt = Number(L.mascotUpdatedAt || 0);
    const rMt = Number(R.mascotUpdatedAt || 0);
    const mergedDiagAns = Object.assign({}, (R.diag && R.diag.answers) || {}, (L.diag && L.diag.answers) || {});
    const mergedSteps = Object.assign({}, R.stepsDone || {}, L.stepsDone || {});
    const diagIsDone = !!(L.diag && L.diag.done) || !!(R.diag && R.diag.done) || Object.keys(mergedDiagAns).length >= 24;
    if (diagIsDone) mergedSteps["d0_diag"] = true;
    const mergedExtra = {};
    const allExDays = new Set([...Object.keys(R.extraRounds || {}), ...Object.keys(L.extraRounds || {})]);
    allExDays.forEach((d) => {
      const rl = Array.isArray((R.extraRounds || {})[d]) ? R.extraRounds[d] : [];
      const ll = Array.isArray((L.extraRounds || {})[d]) ? L.extraRounds[d] : [];
      const byR = new Map();
      [...rl, ...ll].forEach((rd) => { if (rd && rd.round) byR.set(rd.round, rd); });
      mergedExtra[d] = [...byR.values()].sort((a, b) => (a.round || 0) - (b.round || 0));
    });
    const out = {
      units: {},
      diag: {
        done: diagIsDone,
        answers: mergedDiagAns,
      },
      stepsDone: mergedSteps,
      lockedPlans: Object.assign({}, R.lockedPlans || {}, L.lockedPlans || {}),
      focusOverrides: {},
      extraRounds: mergedExtra,
      mascot: lMt >= rMt ? (L.mascot || R.mascot || "") : (R.mascot || L.mascot || ""),
      mascotUpdatedAt: Math.max(lMt, rMt),
    };
    const allU = new Set([...Object.keys(L.units || {}), ...Object.keys(R.units || {})]);
    allU.forEach((uid) => {
      const lu = (L.units || {})[uid] || {};
      const ru = (R.units || {})[uid] || {};
      const seen = Array.from(new Set([...(Array.isArray(ru.seen) ? ru.seen : []), ...(Array.isArray(lu.seen) ? lu.seen : [])]));
      const recent = Array.from(new Set([...(Array.isArray(ru.recent) ? ru.recent : []), ...(Array.isArray(lu.recent) ? lu.recent : [])])).slice(-30);
      const missed = Array.from(new Set((lu.passedAt || 0) >= (ru.passedAt || 0) ? (lu.missed || ru.missed || []) : (ru.missed || lu.missed || [])));
      out.units[uid] = {
        ruleRead: !!lu.ruleRead || !!ru.ruleRead,
        bestOk: Math.max(lu.bestOk || 0, ru.bestOk || 0),
        bestTypeOk: Math.max(lu.bestTypeOk || 0, ru.bestTypeOk || 0),
        lastOk: (lu.lastAttemptAt || lu.passedAt || 0) >= (ru.lastAttemptAt || ru.passedAt || 0) ? (lu.lastOk ?? ru.lastOk ?? null) : (ru.lastOk ?? lu.lastOk ?? null),
        passedAt: Math.max(lu.passedAt || 0, ru.passedAt || 0),
        lastAttemptAt: Math.max(lu.lastAttemptAt || 0, ru.lastAttemptAt || 0),
        retained: !!lu.retained || !!ru.retained,
        seen,
        recent,
        missed,
        attempts: Math.max(lu.attempts || 0, ru.attempts || 0),
      };
    });
    return out;
  }

  function stableStringify(val) {
    if (val === null || typeof val !== "object") return JSON.stringify(val);
    if (Array.isArray(val)) {
      return "[" + val.map((item) => (item === undefined || typeof item === "function" || typeof item === "symbol" ? "null" : stableStringify(item))).join(",") + "]";
    }
    const keys = Object.keys(val).sort().filter((k) => {
      const v = val[k];
      return v !== undefined && typeof v !== "function" && typeof v !== "symbol";
    });
    return "{" + keys.map((k) => JSON.stringify(k) + ":" + stableStringify(val[k])).join(",") + "}";
  }

  function readLocalJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}");
    } catch (e) {
      return {};
    }
  }

  let _suppressHook = false;
  function writeLocalQuiet(key, obj) {
    _suppressHook = true;
    try {
      localStorage.setItem(key, JSON.stringify(obj));
    } catch (e) {}
    _suppressHook = false;
  }

  async function syncNow(pushOnly, silent) {
    let cfg = loadCfg();
    if (!cfg.gistId || !cfg.token) {
      cfg = await bootstrapConfig();
    }
    if (!cfg.gistId || !cfg.token) {
      setStatus("off", "Облако: настроить");
      return false;
    }
    if (!navigator.onLine) {
      setStatus("warn", "Офлайн · синхр. при сети");
      return false;
    }
    if (syncing) return false;
    syncing = true;
    if (!silent) setStatus("busy", "☁ Синхронизация…");

    const headers = {
      Authorization: "Bearer " + cfg.token,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    };

    try {
      let remoteLab = null, remoteCourse = null, remoteRaw = "";
      let notModified = false;
      if (!pushOnly) {
        const getHeaders = Object.assign({}, headers);
        // Если локальных изменений нет и уже есть ETag — спрашиваем 304 Not Modified (0 расхода лимита GitHub API!)
        if (silent && !dirtyLocal && lastEtag) {
          getHeaders["If-None-Match"] = lastEtag;
        }
        const gr = await fetch("https://api.github.com/gists/" + encodeURIComponent(cfg.gistId), {
          headers: getHeaders,
          cache: "no-store",
        });
        if (gr.status === 304) {
          notModified = true;
        } else {
          if (!gr.ok) throw new Error("Gist GET HTTP " + gr.status);
          lastEtag = gr.headers.get("ETag") || lastEtag;
          const gd = await gr.json();
          const fileObj = gd.files && gd.files["toefl_lab_sync.json"];
          if (fileObj) {
            let contentText = "";
            if (fileObj.truncated && fileObj.raw_url) {
              // GitHub Gist API обрезает inline content после ~1 МБ — дочитываем полный JSON по raw_url (без Authorization для CORS)
              const rr = await fetch(fileObj.raw_url, { cache: "no-store" });
              if (!rr.ok) throw new Error("Gist RAW HTTP " + rr.status);
              contentText = await rr.text();
            } else if (fileObj.content) {
              contentText = fileObj.content;
            }
            if (contentText) {
              let parsed = null;
              try {
                parsed = JSON.parse(contentText);
              } catch (parseErr) {
                // Страховочный fallback на raw_url, если inline JSON оказался оборван
                if (fileObj.raw_url) {
                  const rr2 = await fetch(fileObj.raw_url, { cache: "no-store" });
                  if (!rr2.ok) throw parseErr;
                  contentText = await rr2.text();
                  parsed = JSON.parse(contentText);
                } else {
                  throw parseErr;
                }
              }
              remoteRaw = contentText;
              remoteLab = parsed.toefl_lab_v1 || {};
              remoteCourse = parsed.toefl_course_v1 || {};
              if (parsed.device) STATUS.lastDevice = parsed.device;
            } else {
              remoteLab = {};
              remoteCourse = {};
            }
          } else {
            remoteLab = {};
            remoteCourse = {};
          }
        }
      }

      if (notModified && !dirtyLocal) {
        setStatus("ok", "☁ Синхр. · " + fmtTime(Date.now()));
        syncing = false;
        return true;
      }

      const localLab = readLocalJson(LAB_KEY);
      const localCourse = readLocalJson(COURSE_KEY);
      const mergedLab = pushOnly || remoteLab === null ? localLab : mergeLab(localLab, remoteLab);
      const mergedCourse = pushOnly || remoteCourse === null ? localCourse : mergeCourse(localCourse, remoteCourse);

      const changedLocally =
        stableStringify(mergedLab) !== stableStringify(localLab) ||
        stableStringify(mergedCourse) !== stableStringify(localCourse);

      if (changedLocally) {
        writeLocalQuiet(LAB_KEY, mergedLab);
        writeLocalQuiet(COURSE_KEY, mergedCourse);
      }

      // Отправляем PATCH ТОЛЬКО если облако реально отстало от объединённого состояния (экономим трафик и избегаем лишних записей!)
      const needPush =
        dirtyLocal ||
        pushOnly ||
        !remoteRaw ||
        stableStringify(mergedLab) !== stableStringify(remoteLab) ||
        stableStringify(mergedCourse) !== stableStringify(remoteCourse);

      if (needPush) {
        const payload = {
          version: 1,
          updated_at: Date.now(),
          device: deviceLabel(),
          toefl_lab_v1: mergedLab,
          toefl_course_v1: mergedCourse,
        };
        const pr = await fetch("https://api.github.com/gists/" + encodeURIComponent(cfg.gistId), {
          method: "PATCH",
          headers,
          body: JSON.stringify({
            files: { "toefl_lab_sync.json": { content: JSON.stringify(payload) } },
          }),
        });
        if (pr.status === 403 || pr.status === 429) {
          // Пауза 65 с при вторичном лимите GitHub — данные сохранены локально и уйдут следующим тихим циклом
          _rateLimitUntil = Date.now() + 65000;
          throw new Error("Gist rate limit HTTP " + pr.status);
        }
        if (!pr.ok) throw new Error("Gist PATCH HTTP " + pr.status);
        lastEtag = pr.headers.get("ETag") || "";
        STATUS.lastDevice = payload.device;
        dirtyLocal = false;
      }

      setStatus("ok", "☁ Синхр. · " + fmtTime(Date.now()));
      if (changedLocally && typeof onDataMergedCb === "function") {
        onDataMergedCb(mergedLab, mergedCourse);
      }
      syncing = false;
      return true;
    } catch (e) {
      if (!silent) setStatus("warn", "☁ Ошибка · повтор при сети");
      syncing = false;
      return false;
    }
  }

  let _rateLimitUntil = 0;

  function schedulePush() {
    if (_suppressHook) return;
    dirtyLocal = true;
    const cfg = loadCfg();
    if (!cfg.gistId || !cfg.token) return;
    clearTimeout(pushTimer);
    // Группируем частые свайпы карточек (8 с вместо 1.4 с), чтобы не упираться во вторичный rate limit GitHub Gist
    const waitMs = Math.max(8000, _rateLimitUntil - Date.now());
    pushTimer = setTimeout(() => syncNow(false, false), waitMs);
  }

  /* Перехватываем localStorage.setItem, чтобы ЛЮБОЕ сохранение прогресса автоматически уходило в облако! */
  const origSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    origSetItem.apply(this, arguments);
    if (this === localStorage && (k === LAB_KEY || k === COURSE_KEY)) {
      schedulePush();
    }
  };

  function getMagicLink() {
    const cfg = loadCfg();
    if (!cfg.gistId || !cfg.token) return "";
    const base = "https://ebergovin-ui.github.io/toefl-lab/";
    const hash = encodeURIComponent(btoa(JSON.stringify(cfg)));
    return base + "#sync=" + hash;
  }

  async function init(opts) {
    onStatusCb = opts && opts.onStatus;
    onDataMergedCb = opts && opts.onMerged;
    await bootstrapConfig();
    if (STATUS.configured) {
      await syncNow(false);
    }
    window.addEventListener("online", () => syncNow(false, false));
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") syncNow(false, true);
      else if (dirtyLocal && Date.now() >= _rateLimitUntil) syncNow(true, true);
    });
    window.addEventListener("pagehide", () => {
      if (dirtyLocal && Date.now() >= _rateLimitUntil) syncNow(true, true);
    });
    // Тихий фоновый авто-пулл каждые 25 сек (ETag 304 = почти 0 трафика) для синхронизации между открытыми ПК и Pixel!
    clearInterval(pollTimer);
    pollTimer = setInterval(() => {
      if (document.visibilityState === "visible" && navigator.onLine && STATUS.configured && !syncing) {
        syncNow(false, true);
      }
    }, 25000);
  }

  return {
    init,
    syncNow,
    schedulePush,
    loadCfg,
    saveCfg,
    getStatus: () => STATUS,
    getMagicLink,
  };
})();
