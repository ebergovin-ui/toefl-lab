/* TOEFL_COURSE_UI.js — Анти-угадай система мастерства TOEFL iBT 2026:
   - 24 юнита грамматики × 10 заданий (4 выбор + 3 найди ошибку + 3 РУЧНОЙ ВВОД без вариантов!)
   - Жёсткий порог закрытия юнита: Правило прочитано + ≥ 9/10 + ≥ 2/3 ручного ввода!
   - Ни одна тема не пропускается после диагностики (диагностика только задаёт приоритет).
   - Отложенная проверка (48 ч) — чистый ручной ввод по пройденным темам: верный ответ → «Закреплён ✓✓», ошибка → возврат на повтор! */
window.ETS_COURSE = (function () {
  "use strict";

  const STORE_KEY = "toefl_course_v1";
  const OVERRIDE_KEY = "toefl_daily_overrides_v1";
  let LIVE_OVERRIDES = (() => {
    try {
      if (window.ETS_DAILY_OVERRIDES && window.ETS_DAILY_OVERRIDES.days) {
        return window.ETS_DAILY_OVERRIDES;
      }
      const raw = JSON.parse(localStorage.getItem(OVERRIDE_KEY) || "{}");
      return raw && raw.days ? raw : { updatedAt: "", days: {} };
    } catch (e) {
      return { updatedAt: "", days: {} };
    }
  })();
  function setLiveOverrides(obj) {
    if (!obj || typeof obj !== "object" || !obj.days) return false;
    const prevStr = JSON.stringify(LIVE_OVERRIDES);
    const nextStr = JSON.stringify(obj);
    if (prevStr === nextStr) return false;
    LIVE_OVERRIDES = obj;
    try { localStorage.setItem(OVERRIDE_KEY, nextStr); } catch (e) {}
    return true;
  }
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
    const def = { units: {}, diag: { done: false, answers: {} }, stepsDone: {}, lockedPlans: {}, focusOverrides: {}, extraRounds: {}, mascot: "", mascotUpdatedAt: 0 };
    try {
      const p = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      const diag = Object.assign({ done: false, answers: {} }, p.diag || {});
      const stepsDone = Object.assign({}, p.stepsDone || {});
      if (Object.keys(diag.answers || {}).length >= 24) {
        diag.done = true;
        stepsDone["d0_diag"] = true;
      }
      return {
        units: Object.assign({}, p.units || {}),
        diag,
        stepsDone,
        lockedPlans: Object.assign({}, p.lockedPlans || {}),
        focusOverrides: {},
        extraRounds: Object.assign({}, p.extraRounds || {}),
        mascot: p.mascot || "",
        mascotUpdatedAt: Number(p.mascotUpdatedAt || 0),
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
    sessionDrills: [], // текущие 10 уникальных заданий (4 mcq + 3 fix + 3 type)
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

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function itemId(uid, item, fallbackIdx) {
    return item.id || `${uid}_${String(fallbackIdx + 1).padStart(2, "0")}`;
  }

  function totalBankCount() {
    const C = window.ETS_CURRICULUM;
    if (!C || !C.unit_drills) return 0;
    return Object.values(C.unit_drills).reduce((s, arr) => s + arr.length, 0);
  }

  function questionStem(q) {
    let s = String(q || "").toLowerCase();
    // Убираем стандартные префиксы, чтобы сравнивать реальное английское предложение
    const colon = s.lastIndexOf(":");
    if (colon >= 0 && colon < 48) s = s.slice(colon + 1);
    return s.replace(/[«»"'.,?!()—]/g, " ").replace(/\s+/g, " ").trim().slice(0, 34);
  }

  /* Умный отбор 10 вопросов БЕЗ ПОВТОРОВ:
     1) жёстко исключает последние 30 показанных ID (recent), чтобы при пересдаче после 8/10 сразу были НОВЫЕ вопросы;
     2) если юнит уже был сдан в старой версии (bestOk >= 9, но seen пуст) — пропускает старые _01.._10 вперед;
     3) не ставит два похожих предложения (mcq + type с одной основой) в одну десятку;
     4) случайно перемешивает варианты ответа A/B/C для каждого вопроса. */
  /* Парные темы для скрытого контрастного подмешивания (2 из 10 вопросов),
     чтобы выбирать время/конструкцию по контексту, а не на автомате. */
  const CONTRAST_PAIRS = {
    "t-pap": "t-papc", "t-papc": "t-pap",
    "t-pp": "t-ppc", "t-ppc": "t-pp",
    "t-pas": "t-pac", "t-pac": "t-pas",
    "t-ps": "t-pc", "t-pc": "t-ps",
    "t-fs": "t-fc", "t-fc": "t-fs",
    "t-fp": "t-fpc", "t-fpc": "t-fp",
    "c-ind-wh": "c-ind-if", "c-ind-if": "c-ind-wh",
  };
  const CLEAR_CUE_RE = /\b(for\s+\w+|since\s+\w+|all\s+(day|week|night|morning|afternoon|evening|year|month|semester)|while|yesterday|already|yet|by\s+the\s+time|before|after|how\s+long|right\s+now|at\s+the\s+moment|currently|last\s+\w+|ago|at\s+\d|every\s+\w+|usually|always|never|ever|just|this\s+time|tomorrow|by\s+\w+|nonstop|if\s+|whether)\b/i;

  function pickSessionDrills(uid) {
    const C = window.ETS_CURRICULUM;
    const basePool = (C && C.unit_drills[uid]) || [];
    const reviewed = (C && C.reviewed_choices && C.reviewed_choices[uid]) || [];
    const rawPool = [...reviewed, ...basePool];
    const pool = rawPool.map((it, i) => Object.assign({ _id: itemId(uid, it, i), _perm: shuffle([0, 1, 2]) }, it));
    const u = ST.units[uid] || {};
    const seenSet = new Set(Array.isArray(u.seen) ? u.seen : []);
    // Если юнит был сдан до расширения банка (seen пустой, но bestOk >= 1), помечаем первые 10 как уже виденные
    if (seenSet.size === 0 && (u.bestOk || 0) >= 1 && pool.length > 20) {
      for (let i = 0; i < Math.min(10, pool.length); i++) seenSet.add(pool[i]._id);
    }
    const recentSet = new Set(Array.isArray(u.recent) ? u.recent.slice(-30) : []);
    const missedSet = new Set(Array.isArray(u.missed) ? u.missed : []);
    const usedStems = new Set();

    const takeKindFrom = (srcPool, sSet, rSet, mSet, kind, need, preferCue) => {
      const ofKind = srcPool.filter((x) => x.kind === kind);
      const sortCue = (arr) => preferCue ? [...shuffle(arr.filter((x) => CLEAR_CUE_RE.test(x.q || ""))), ...shuffle(arr.filter((x) => !CLEAR_CUE_RE.test(x.q || "")))] : shuffle(arr);
      const b1 = sortCue(ofKind.filter((x) => !sSet.has(x._id) && !rSet.has(x._id)));
      const b2 = sortCue(ofKind.filter((x) => mSet.has(x._id) && !rSet.has(x._id)));
      const b3 = sortCue(ofKind.filter((x) => sSet.has(x._id) && !mSet.has(x._id) && !rSet.has(x._id)));
      const b4 = sortCue(ofKind.filter((x) => rSet.has(x._id)));
      const ordered = [...b1, ...b2, ...b3, ...b4];
      const picked = [];
      for (const item of ordered) {
        if (picked.length >= need) break;
        const stem = questionStem(item.q);
        if (stem && usedStems.has(stem)) continue;
        usedStems.add(stem);
        picked.push(item);
      }
      if (picked.length < need) {
        for (const item of ordered) {
          if (picked.length >= need) break;
          if (!picked.includes(item)) picked.push(item);
        }
      }
      return picked;
    };

    const takeKind = (kind, need) => takeKindFrom(pool, seenSet, recentSet, missedSet, kind, need, false);
    if (uid === "t-fs" && basePool.some(item => item.id.startsWith("t-fs_context_v1_"))) {
      return [...takeKind("mcq", 6), ...takeKind("type", 4)];
    }
    const ownReviewed = pool.filter(item => reviewed.some(question => question.id === item.id));
    const focusedChoices = takeKindFrom(ownReviewed, seenSet, recentSet, missedSet, "mcq", 2, false);
    const fallbackChoices = count => takeKindFrom(
      pool.filter(item => !focusedChoices.includes(item)), seenSet, recentSet, missedSet, "mcq", count, false
    );

    // Если есть парная тема — подмешиваем 2 скрытых контрастных вопроса (1 mcq + 1 type)
    const partner = CONTRAST_PAIRS[uid];
    const pRaw = (partner && C && C.unit_drills[partner]) || [];
    const pReviewed = (partner && C && C.reviewed_choices && C.reviewed_choices[partner]) || [];
    if (partner && pRaw.length >= 10) {
      const pName = (C.unit_names && C.unit_names[partner]) || partner;
      const pPool = [...pReviewed, ...pRaw].map((it, i) => Object.assign({
        _id: itemId(partner, it, i),
        _perm: shuffle([0, 1, 2]),
        _contrast: true,
        _contrastUid: partner,
        _contrastName: pName,
      }, it));
      const pu = ST.units[partner] || {};
      const pSeen = new Set(Array.isArray(pu.seen) ? pu.seen : []);
      const pRecent = new Set(Array.isArray(pu.recent) ? pu.recent.slice(-30) : []);
      const pMissed = new Set(Array.isArray(pu.missed) ? pu.missed : []);

      const reviewedContrast = pPool.filter(item => pReviewed.some(question => question.id === item.id) ||
        (partner === "t-fs" && item.kind === "mcq" && item.id.startsWith("t-fs_context_v1_")));
      const cMcq = takeKindFrom(reviewedContrast.length ? reviewedContrast : pPool, pSeen, pRecent, pMissed, "mcq", 1, true);
      const cType = takeKindFrom(pPool, pSeen, pRecent, pMissed, "type", 1, true);
      const mcqs = shuffle([...focusedChoices, ...fallbackChoices(4 - cMcq.length - focusedChoices.length), ...cMcq]);
      const fixes = takeKind("fix", 3);
      const types = shuffle([...takeKind("type", 3 - cType.length), ...cType]);
      const chosen = [...mcqs, ...fixes, ...types];
      if (chosen.length) return chosen;
    }

    const chosen = [...shuffle([...focusedChoices, ...fallbackChoices(4 - focusedChoices.length)]), ...takeKind("fix", 3), ...takeKind("type", 3)];
    return chosen.length ? chosen : shuffle(pool).slice(0, 10);
  }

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
    const C = window.ETS_CURRICULUM;
    const bankIds = new Set([
      ...((C && C.unit_drills[uid]) || []),
      ...((C && C.reviewed_choices && C.reviewed_choices[uid]) || [])
    ].map((question, index) => itemId(uid, question, index)));
    const poolLen = bankIds.size || 10;
    const u = ST.units[uid] || { ruleRead: false, bestOk: 0, bestTypeOk: 0, lastOk: null, lastPct: null, passedAt: 0, retained: false, seen: [], missed: [] };
    const seenCount = Array.isArray(u.seen) ? new Set(u.seen.filter(id => bankIds.has(id))).size : 0;
    const diagOk = ST.diag.answers[uid];
    const isPerfect = (u.bestOk || 0) >= 10;
    const isPassed = !!u.ruleRead && (u.bestOk || 0) >= 9 && (u.bestTypeOk || 0) >= 2;
    if (isPassed && u.retained) {
      return { code: "retained", perfect: isPerfect, label: isPerfect ? "10/10 ✓✓ Закреплён" : "Закреплён ✓✓", cls: "p-ok", color: "#22C55E", pct: 100, seenCount, poolLen, u };
    }
    if (isPerfect || isPassed) {
      const hoursSince = u.passedAt ? (Date.now() - u.passedAt) / 3600000 : 0;
      const lbl = isPerfect
        ? (hoursSince >= 36 ? "10/10 ✓ · ждёт 48ч" : "10/10 ✓ ИДЕАЛ")
        : (hoursSince >= 36 ? "9/10 ✓ · ждёт 48ч" : `Пройден (${u.bestOk}/10) ✓`);
      return {
        code: isPerfect ? "perfect" : "passed",
        perfect: isPerfect,
        label: lbl,
        cls: "p-ok",
        color: isPerfect ? "#22C55E" : "var(--ok)",
        pct: Math.round(((u.bestOk || 0) / 10) * 100),
        seenCount,
        poolLen,
        u,
      };
    }
    if ((u.lastOk != null && u.lastOk < 9) || diagOk === false) {
      return { code: "weak", perfect: false, label: diagOk === false && u.lastOk == null ? "Приоритет ⚠" : `Повторить (${u.lastOk || 0}/10)`, cls: "p-bad", color: "var(--bad)", pct: u.lastOk != null ? u.lastOk * 10 : 10, seenCount, poolLen, u };
    }
    if (diagOk === true) {
      return { code: "diag_ok", perfect: false, label: "Диагн. + · сдай 10/10", cls: "p-warn", color: "var(--warn)", pct: 25, seenCount, poolLen, u };
    }
    return { code: "new", perfect: false, label: "Не пройден (0/10)", cls: "", color: "var(--mut)", pct: 0, seenCount, poolLen, u };
  }

  function summaryStats() {
    const C = window.ETS_CURRICULUM;
    if (!C) return { total: 24, mastered: 0, retained: 0, perfect: 0, weak: [], dueRetention: [] };
    const ids = Object.keys(C.unit_drills);
    let mastered = 0, retained = 0, perfect = 0;
    const weak = [], dueRetention = [];
    ids.forEach((id) => {
      const s = unitStatus(id);
      if (s.perfect) perfect++;
      if (s.code === "retained") { mastered++; retained++; }
      else if (s.code === "passed" || s.code === "perfect") {
        mastered++;
        dueRetention.push({ id, name: C.unit_names[id], passedAt: s.u.passedAt || 0 });
      } else if (s.code === "weak") {
        weak.push({ id, name: C.unit_names[id], pct: s.pct });
      }
    });
    return { total: ids.length, mastered, retained, perfect, weak, dueRetention };
  }

  function openUnitLesson(uid, directStart) {
    UI.sub = "unit";
    UI.activeUnit = uid;
    UI.sessionDrills = pickSessionDrills(uid);
    UI.unitStage = directStart ? "drill" : "rule";
    UI.drillIdx = 0;
    UI.drillAns = null;
    UI.drillSessionOk = 0;
    UI.drillTypeOk = 0;
    if (directStart) {
      const prev = ST.units[uid] || { ruleRead: true, bestOk: 0, bestTypeOk: 0, lastOk: null, passedAt: 0, retained: false, seen: [], missed: [] };
      ST.units[uid] = Object.assign({}, prev, { ruleRead: true });
      saveState(ST);
    }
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
      return c === "passed" || c === "perfect" || c === "weak";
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

  function isoOfTs(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function readLabSafe() {
    try { return JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}"); }
    catch (e) { return {}; }
  }

  /* Автоматический подсчёт прогресса любого шага очереди за указанный день */
  function stepProgress(s, isoDate) {
    if (!s) return { done: false, cur: 0, need: 1 };
    const day = isoDate || isoOfTs(Date.now());
    if (s.type === "unit" && s.unit) {
      const code = unitStatus(s.unit).code;
      const ok = code === "perfect" || code === "passed" || code === "retained";
      return { done: ok || !!ST.stepsDone[s.k], cur: ok ? 1 : 0, need: 1 };
    }
    if (s.type === "review" && s.unit) {
      const u = ST.units[s.unit] || {};
      const doneToday = isoOfTs(u.lastAttemptAt) === day && (u.lastOk || 0) >= 8;
      // Совместимость со старым объединённым ключом dX_rev_u1_u2
      const legacyDone = Object.keys(ST.stepsDone || {}).some((k) => k.startsWith("d") && k.includes("_rev_") && k.includes(s.unit) && ST.stepsDone[k]);
      const ok = !!ST.stepsDone[s.k] || doneToday || legacyDone;
      return { done: ok, cur: ok ? 1 : 0, need: 1 };
    }
    if (s.type === "diag") {
      const cnt = Object.keys((ST.diag && ST.diag.answers) || {}).length;
      const ok = !!(ST.diag && ST.diag.done) || cnt >= 24 || !!ST.stepsDone[s.k];
      return { done: ok, cur: Math.min(24, cnt), need: 24 };
    }
    const g = s.goal;
    if (g && g.k) {
      const lab = readLabSafe();
      const onDay = (arr) => (Array.isArray(arr) ? arr : []).filter((x) => x && isoOfTs(x.ts) === day);
      let cur = 0;
      if (g.k === "external_mock") {
        const done = (lab.calib || []).some(x => x.date === day && x.source && completeBenchmark(x));
        return {done, cur:Number(done), need:1};
      }
      else if (g.k === "mock_full") {
        const done = (lab.studioLog || []).some(x => x.kind === "mock_full" && x.id === g.id);
        return {done, cur:Number(done), need:1};
      }
      else if (g.k === "sec_mock") {
        // Автозачёт отдельной секции боевого пробника (R/L/W/S) из S.sectionMocks[mid][sec]
        const rec = lab.sectionMocks && lab.sectionMocks[g.mid] && lab.sectionMocks[g.mid][g.sec];
        const done = !!(rec && (Number.isFinite(rec.band6) || Number.isFinite(rec.correct) || Number.isFinite(rec.basOk) || Number.isInteger(rec.lnr) || Number.isInteger(rec.ti) || rec.ts));
        return { done, cur: Number(done), need: 1 };
      }
      else if (g.k === "sec_mock_all") {
        // Автозачёт полного 4-секционного пробника (засчитывается по мере сдачи R, L, W, S — и подряд, и по отдельности)
        const m = (lab.sectionMocks && lab.sectionMocks[g.mid]) || {};
        const doneCnt = ["r", "l", "w", "s"].filter((sec) => {
          const rec = m[sec];
          return !!(rec && (Number.isFinite(rec.band6) || Number.isFinite(rec.correct) || Number.isFinite(rec.basOk) || Number.isInteger(rec.lnr) || Number.isInteger(rec.ti) || rec.ts));
        }).length;
        return { done: doneCnt >= 4, cur: doneCnt, need: 4, pct: Math.round((doneCnt / 4) * 100) };
      }
      else if (g.k === "email") cur = new Set(onDay(lab.email).map((x) => x.id || x.ts)).size;
      else if (g.k === "disc") cur = new Set(onDay(lab.disc).map((x) => x.id || x.ts)).size;
      else if (g.k === "bas") cur = onDay(lab.bas).length;
      else if (g.k === "metro") cur = onDay(lab.metro).length;
      else if (g.k === "lnr") {
        const attempts = onDay(lab.lnr);
        cur = g.distinct ? new Set(attempts.map(x => x.id || x.ts)).size : attempts.length;
      }
      else if (g.k === "ti") cur = onDay(lab.ti).length;
      else if (g.k === "vocab") {
        const revCnt = onDay(lab.studioLog).filter((x) => x.kind === "vocab_rev" && x.complete !== false).reduce((s, x) => s + Math.max(1, Number(x.max || 1)), 0);
        const addCnt = (Array.isArray(lab.vocab) ? lab.vocab : []).filter((x) => x && !x.deleted && isoOfTs(x.ts) === day).length;
        cur = revCnt + addCnt;
      }
      else if (g.k === "vocab_rev") {
        cur = onDay(lab.studioLog).filter((x) => x.kind === "vocab_rev" && x.complete !== false).reduce((s, x) => s + Math.max(1, Number(x.max || 1)), 0);
      }
      else if (g.k === "phrase_cards") {
        const pc = (lab && lab.phraseCards) || {};
        cur = Object.entries(pc).filter(([id, card]) => {
          if (!card || isoOfTs(card.updatedAt) !== day) return false;
          if (g.group === "top20") return id.startsWith("lr") || id.startsWith("ti");
          if (g.group === "speaking") return id.startsWith("s") || id.startsWith("lr") || id.startsWith("ti");
          return true;
        }).length;
      }
      else if (g.k.startsWith("anchors_")) {
        const cat = g.k.slice(8); // email | disc | speaking | all
        const pm = (lab && lab.phraseMastery) || {};
        const list = (window.ETS_ANCHORS && window.ETS_ANCHORS.list) || [];
        cur = list.filter((x) => (cat === "all" || x.cat === cat) && Number(pm[x.id] || 0) >= 1).length;
      }
      else if (g.k === "lnr_walk") {
        // Каждая пройденная фраза в наушниках (Speaking → 🎧 В наушниках) пишется в studioLog с kind: "lnr_walk"
        const wLogs = onDay(lab.studioLog).filter((x) => x.kind === "lnr_walk");
        cur = wLogs.reduce((sum, x) => sum + Math.max(1, Number(x.count || 1)), 0);
      }
      else if (g.k === "detail_gym") {
        // Тренажёр простых деталей на 4.0–4.5 (с опциональным фильтром g.track: disc | email | interview)
        const dLogs = onDay(lab.studioLog).filter((x) => x.kind === "detail_gym" && x.complete !== false && (!g.track || x.track === g.track));
        cur = new Set(dLogs.map((x) => x.id)).size;
      }
      else if (g.k === "phrase_context") {
        // Поддерживаем фильтр g.mode ("grammar" | "brief" | "slots" | "builder" | "sprint"), чтобы карточки Грамматики не зачитывались как Бриф 45 с!
        const cLogs = onDay(lab.studioLog).filter((x) => x.kind === "phrase_context" && x.complete !== false && (!g.mode || x.mode === g.mode));
        cur = new Set(cLogs.map((x) => x.id)).size;
      }
      else if (g.k.startsWith("read_") || g.k.startsWith("list_") || g.k.startsWith("playbook_") || g.k.startsWith("tips_") || g.k.startsWith("write_drill_") || g.k === "walk") {
        const logs = onDay(lab.studioLog).filter((x) => x.kind === g.k);
        cur = new Set(logs.filter(row=>row.complete!==false).map((x) => x.id)).size;
      }
      const need = g.need || g.at || 1;
      const base = Number(g.base || 0);
      const effCur = base > 0 ? Math.max(0, cur - base) : cur;
      // Автозачёт при достижении порога >= 90% (напр. 9/10), чтобы не отмечать вручную
      const autoOk = g.at ? (cur >= g.at) : (need >= 2 ? (effCur / need >= 0.9) : (effCur >= need));
      const ok = autoOk || !!ST.stepsDone[s.k];
      if (g.at) return { done: ok, cur: cur >= g.at ? 1 : 0, need: 1, totalToday: cur };
      return { done: ok, cur: Math.min(need, effCur), need, pct: Math.round((Math.min(need, effCur) / need) * 100) };
    }
    return { done: !!ST.stepsDone[s.k], cur: ST.stepsDone[s.k] ? 1 : 0, need: 1 };
  }

  function isStepDone(s, isoDate) {
    return stepProgress(s, isoDate).done;
  }

  /* Разворачивает крупные шаги дня (напр. «2 письма + BaS 10») в чёткую цепочку атомарных заданий с автозачётом! */
  function expandStepsToQueue(steps) {
    const out = [];
    let emailNum = 0, discNum = 0;
    for (const s of steps || []) {
      const txt = String(s.t || "");
      const low = txt.toLowerCase();
      if (s.type === "unit" || s.type === "review" || s.type === "diag" || s.type === "retention") {
        out.push(s);
        continue;
      }
      const added = [];
      // 1. Письма Email
      const em = txt.match(/(\d+)\s*письм/i);
      if (em || s.tab === "email") {
        const n = em ? Number(em[1]) : 1;
        for (let i = 0; i < n; i++) {
          emailNum++;
          added.push({
            k: `${s.k}_em${emailNum}`,
            type: "app",
            tab: "email",
            fresh: true,
            goal: { k: "email", at: emailNum },
            t: `15 мин · Email #${emailNum} (новая тема + AI-оценка)`,
            d: emailNum === 1 ? "Напиши первое письмо (можно в режиме «Учусь · ∞» с подсказками) и нажми «Оценить»." : "Напиши ещё одно письмо на новую тему — засчитается автоматически после оценки!",
          });
        }
      }
      // 2. Academic Discussion
      const dm = txt.match(/(\d+)\s*пост/i);
      if (dm || s.tab === "disc") {
        const n = dm ? Number(dm[1]) : 1;
        for (let i = 0; i < n; i++) {
          discNum++;
          added.push({
            k: `${s.k}_dc${discNum}`,
            type: "app",
            tab: "disc",
            fresh: true,
            goal: { k: "disc", at: discNum },
            t: `15 мин · Discussion #${discNum} (новая тема + AI-оценка)`,
            d: "Выбери позицию, сошлись на студента по имени, добавь пример и оцени нейросетью.",
          });
        }
      }
      // 3. Speaking Listen & Repeat / Take an Interview
      if (s.tab === "speaking" || /listen\s*&?\s*repeat|take an interview/i.test(txt)) {
        if (/listen\s*&?\s*repeat/i.test(txt) || (!/interview/i.test(txt) && s.tab === "speaking")) {
          const lm = txt.match(/(\d+)\s*сет/i);
          const n = lm ? Number(lm[1]) : 2;
          added.push({
            k: `${s.k}_lnr`,
            type: "app",
            tab: "speaking",
            submode: "lnr",
            sec: "S",
            mins: n * 7,
            goal: { k: "lnr", need: n },
            t: `${n * 7} мин · Speaking · Listen & Repeat (${n} сета)`,
            d: "Слушай живого носителя и повторяй вслух в микрофон — засчитается автоматически.",
          });
        }
        if (/interview/i.test(txt)) {
          added.push({
            k: `${s.k}_ti`,
            type: "app",
            tab: "speaking",
            submode: "ti",
            sec: "S",
            mins: 20,
            goal: { k: "ti", need: 1 },
            t: "20 мин · Speaking · Take an Interview (4 × 45 с)",
            d: "4 вопроса с ответом за 45 секунд (старт в первые 5 с) + AI/Whisper разбор.",
          });
        }
      }
      // 4. Build a Sentence
      const bm = txt.match(/bas\s*\((\d+)\)/i);
      if (bm || s.tab === "bas") {
        const n = bm ? Number(bm[1]) : 10;
        added.push({
          k: `${s.k}_bas`,
          type: "app",
          tab: "bas",
          goal: { k: "bas", need: n },
          t: `15 мин · Build a Sentence (${n} заданий)`,
          d: "Собери предложения из максимально перемешанных слов (тема скрыта до проверки).",
        });
      }
      // 5. Reading Studio
      if (s.tab === "reading" || /daily life|c-test|academic passage/i.test(txt)) {
        const rdl = txt.match(/(\d+)\s*daily life/i);
        const rct = txt.match(/(\d+)\s*c-test/i);
        const rac = txt.match(/(\d+)\s*academic/i);
        if (rdl) added.push({ k: `${s.k}_rdl`, type: "app", tab: "reading", submode: "daily", goal: { k: "read_daily", need: Number(rdl[1]) }, t: `15 мин · Reading · Daily Life (${rdl[1]} текста)`, d: "Ответь на вопросы по коротким повседневным текстам." });
        if (rct) added.push({ k: `${s.k}_rct`, type: "app", tab: "reading", submode: "ctw", goal: { k: "read_ctw", need: Number(rct[1]) }, t: `10 мин · Reading · C-Test (${rct[1]} текст)`, d: "Допиши пропущенные половинки слов и нажми «Проверить»." });
        if (rac) added.push({ k: `${s.k}_rac`, type: "app", tab: "reading", submode: "academic", goal: { k: "read_academic", need: Number(rac[1]) }, t: `15 мин · Reading · Academic (${rac[1]} текст)`, d: "Прочитай академический отрывок и ответь на вопросы." });
      }
      // 6. Listening Studio
      if (s.tab === "listening" || /choose a response|announcement|conversation|academic talk/i.test(txt)) {
        const lc = txt.match(/(\d+)\s*choose/i);
        const la = txt.match(/(\d+)\s*announcement/i);
        const lcv = txt.match(/(\d+)\s*conversation/i);
        const lt = txt.match(/(\d+)\s*(?:academic\s+)?talk/i);
        if (lc) added.push({ k: `${s.k}_lc`, type: "app", tab: "listening", submode: "choose", sec: "L", mins: 10, goal: { k: "list_choose", need: Number(lc[1]) }, t: `10 мин · Listening · Choose a Response (${lc[1]})`, d: "Слушай реплику и выбирай естественный ответ (без Echo Trap!)." });
        if (la) added.push({ k: `${s.k}_la`, type: "app", tab: "listening", submode: "announcements", sec: "L", mins: 8, goal: { k: "list_announcements", need: Number(la[1]) }, t: `8 мин · Listening · Announcements (${la[1]})`, d: "Короткие кампусные объявления + вопросы." });
        if (lcv) added.push({ k: `${s.k}_lcv`, type: "app", tab: "listening", submode: "conversations", sec: "L", mins: 8, goal: { k: "list_conversations", need: Number(lcv[1]) }, t: `8 мин · Listening · Conversations (${lcv[1]})`, d: "Диалог 2 носителей + вопросы (кликабельные слова в транскрипте)." });
        if (lt) added.push({ k: `${s.k}_lt`, type: "app", tab: "listening", submode: "talks", sec: "L", mins: 9, goal: { k: "list_talks", need: Number(lt[1]) }, t: `9 мин · Listening · Academic Talk (${lt[1]})`, d: "Академическая мини-лекция + вопросы." });
      }
      // 7. Walk Mode + Metro
      if (s.type === "walk" || /наушники/i.test(low)) {
        const wn = txt.match(/(\d+)\s*эпизод/i);
        added.push({ k: `${s.k}_w`, type: "walk", tab: "walk", goal: { k: "walk", need: wn ? Number(wn[1]) : 1 }, t: `12 мин · 🎧 В наушники (Walk Mode, ${wn ? wn[1] : 1} эп.)`, d: "Прослушай на прогулке/в дороге и повторяй вслух на шаге shadowing." });
      }
      if (s.tab === "metro" || /метро/i.test(low)) {
        added.push({ k: `${s.k}_m`, type: "app", tab: "metro", goal: { k: "metro", need: 8 }, t: `8 мин · Метро (8 адаптивных карточек)`, d: "Быстрая серия без звука — слабые темы выпадают чаще." });
      }

      if (added.length) added.forEach((a) => out.push(a));
      else out.push(s);
    }
    return out;
  }

  function getExtraMasteredForDate(isoDate, plannedUnits) {
    const C = window.ETS_CURRICULUM;
    if (!C) return [];
    const planned = new Set(plannedUnits || []);
    return Object.keys(C.unit_drills).filter((uid) => {
      if (planned.has(uid)) return false;
      const st = unitStatus(uid);
      if (st.code !== "perfect" && st.code !== "passed" && st.code !== "retained") return false;
      // Показываем только юниты, реально сданные ИМЕННО в этот день (чтобы не путать со вчерашними!)
      return isoOfTs(st.u.passedAt) === isoDate;
    });
  }

  function stepMinutes(s) {
    if (!s) return 0;
    if (Number.isFinite(s.mins)) return s.mins;
    const m = String(s.t || "").match(/(\d+)\s*мин/i);
    return m ? Number(m[1]) : 10;
  }

  function fmtHoursRu(totalMins) {
    const m = Math.max(0, Math.round(totalMins || 0));
    const h = Math.floor(m / 60);
    const r = m % 60;
    if (!h) return `${r} мин`;
    return r ? `${h} ч ${r} мин (${m} мин)` : `${h} ч (${m} мин)`;
  }

  /* Собирает полноценный плотный день на ~3.5–4 часа (все 4 секции и все 12 типов заданий TOEFL iBT 2026) */
  function buildDenseAll12Steps(base, rawSteps, isoDate) {
    const day = base.day;
    const isLight = day === 0 || day === 4 || day === 11 || day === 16;
    const isMock = day === 3 || day === 17;
    // День 1 (2026-12-17) не переписываем, чтобы сохранить историю закрытых ключей
    if (isoDate < "2026-12-18" || isoDate > "2027-01-12" || isLight || isMock) {
      const exp = expandStepsToQueue(rawSteps);
      const tot = exp.reduce((a, s) => a + stepMinutes(s), 0);
      return { steps: exp, totalMins: tot, all12: false };
    }
    const grammarSteps = (rawSteps || [])
      .filter((s) => s.type === "unit" || s.type === "review" || s.type === "diag" || s.type === "retention")
      .map((s) => Object.assign({}, s, { sec: "G", mins: stepMinutes(s) }));
    const p = `d${day}_f`;
    const core = [
      // Writing — все 3 типа (45 мин)
      { k: `${p}_bas`, type: "app", tab: "bas", sec: "W", mins: 12, goal: { k: "bas", need: 10 },
        t: "12 мин · Writing · Build a Sentence (10 адаптивных)",
        d: "10 перемешанных предложений — общий таймер 6:00 (≈36 с/пункт), старт сразу при появлении слов." },
      { k: `${p}_em1`, type: "app", tab: "email", sec: "W", mins: 15, fresh: true, goal: { k: "email", at: 1 },
        t: "15 мин · Writing · Email (новая тема + разбор)",
        d: "7 мин пиши (цель 115–145 слов, все 3 пункта!) + 8 мин разбор красных правок и жёлтых вставок." },
      { k: `${p}_dc1`, type: "app", tab: "disc", sec: "W", mins: 18, fresh: true, goal: { k: "disc", at: 1 },
        t: "18 мин · Writing · Academic Discussion (новая тема + разбор)",
        d: "10 мин пост (тезис → реакция на студента по имени → пример, 110–145 слов) + 8 мин разбор." },
      // Speaking — оба типа (35 мин)
      { k: `${p}_lnr`, type: "app", tab: "speaking", submode: "lnr", sec: "S", mins: 15, goal: { k: "lnr", need: 2 },
        t: "15 мин · Speaking · Listen & Repeat (2 сета = 14 фраз)",
        d: "Слушай живого носителя один раз (скрой текст) и повторяй в микрофон без долгих пауз." },
      { k: `${p}_ti`, type: "app", tab: "speaking", submode: "ti", sec: "S", mins: 20, goal: { k: "ti", need: 1 },
        t: "20 мин · Speaking · Take an Interview (4 × 45 с)",
        d: "4 вопроса интервью с таймером 45 с (старт в первые 5 с, отвечай на обе части!) + оценка." },
      // Reading — все 3 типа (35 мин)
      { k: `${p}_rct`, type: "app", tab: "reading", submode: "ctw", sec: "R", mins: 10, goal: { k: "read_ctw", need: 2 },
        t: "10 мин · Reading · C-Test · Complete the Words (2 текста)",
        d: "20 пропущенных половинок слов (следи за окончаниями -s/-ed/-ing и орфографией)." },
      { k: `${p}_rdl`, type: "app", tab: "reading", submode: "daily", sec: "R", mins: 12, goal: { k: "read_daily", need: 2 },
        t: "12 мин · Reading · Read in Daily Life (2 текста)",
        d: "Короткие бытовые тексты (письма, объявления, расписания). Новые слова кликай в словарь!" },
      { k: `${p}_rac`, type: "app", tab: "reading", submode: "academic", sec: "R", mins: 13, goal: { k: "read_academic", need: 1 },
        t: "13 мин · Reading · Academic Passage (1 текст)",
        d: "Академический отрывок + разбор каждого ответа. Незнакомые слова сразу в «🔖 Словарь»." },
      // Listening — все 4 типа (35 мин)
      { k: `${p}_lc`, type: "app", tab: "listening", submode: "choose", sec: "L", mins: 10, goal: { k: "list_choose", need: 10 },
        t: "10 мин · Listening · Choose a Response (10 реплик)",
        d: "10 коротких реплик носителей (осторожно с ловушкой Echo Trap!)." },
      { k: `${p}_la`, type: "app", tab: "listening", submode: "announcements", sec: "L", mins: 8, goal: { k: "list_announcements", need: 2 },
        t: "8 мин · Listening · Announcements (2 объявления)",
        d: "Кампусные объявления + вопросы. Сначала слушай без транскрипта!" },
      { k: `${p}_lcv`, type: "app", tab: "listening", submode: "conversations", sec: "L", mins: 8, goal: { k: "list_conversations", need: 1 },
        t: "8 мин · Listening · Conversations (1 диалог)",
        d: "Живой диалог 2 носителей + вопросы (потом открой расшифровку и выпиши новые слова)." },
      { k: `${p}_lt`, type: "app", tab: "listening", submode: "talks", sec: "L", mins: 9, goal: { k: "list_talks", need: 1 },
        t: "9 мин · Listening · Academic Talk (1 мини-лекция)",
        d: "Академическая лекция с заметками + вопросы на понимание структуры." },
      // Словарь + Walk Mode + Метро (22 мин)
      { k: `${p}_voc`, type: "app", tab: "vocab", sec: "V", mins: 8, goal: { k: "vocab", need: 5 },
        t: "8 мин · 🔖 Словарь (добавить/повторить 5 слов) + ⚡ Фразы",
        d: "Прогони карточки/написание в «Словаре» (засчитается после 5 добавленных или повторенных слов)." },
      { k: `${p}_w`, type: "walk", tab: "walk", sec: "V", mins: 6, goal: { k: "walk", need: 1 },
        t: "6 мин · 🎧 Walk Mode (1 эпизод с субтитрами)",
        d: "Прослушай один новый эпизод до конца. Текущая фраза видна на экране." },
      { k: `${p}_m`, type: "app", tab: "metro", sec: "V", mins: 8, goal: { k: "metro", need: 10 },
        t: "8 мин · Метро (10 адаптивных карточек)",
        d: "Финальный блиц без звука — алгоритм чаще даёт твои слабые конструкции." },
    ];
    // Если грамматических шагов нет (финальная неделя 03–12.01), добавляем второе письмо и ещё 10 BaS до полных 3.5 ч
    if (!grammarSteps.length) {
      core.splice(2, 0, {
        k: `${p}_em2`, type: "app", tab: "email", sec: "W", mins: 15, fresh: true, goal: { k: "email", at: 2 },
        t: "15 мин · Writing · Email #2 (на таймер 7 мин)",
        d: "Боевой прогон второго письма строго за 7 минут (115–145 слов)."
      });
    }
    const all = [...grammarSteps, ...core];
    const totalMins = all.reduce((a, s) => a + stepMinutes(s), 0);
    return { steps: all, totalMins, all12: true };
  }

  function completeBenchmark(entry) {
    return ["R", "L", "W", "S"].every(key => Number.isFinite(entry[key]) && entry[key] >= 1
      && entry[key] <= 6 && Number.isInteger(entry[key] * 2));
  }

  function recentTaskRatio(rows, day, scoreKey, max, minItems) {
    const recent = new Map();
    for (const row of (rows || []).slice().sort((a, b) => b.ts - a.ts)) {
      const date = isoOfTs(row.ts);
      if (!date || date >= day || !Number.isFinite(row[scoreKey])) continue;
      const id = row.id || row.ts;
      if (!recent.has(id)) recent.set(id, row[scoreKey] / max);
      if (recent.size === 3) break;
    }
    return recent.size < minItems ? null : [...recent.values()].reduce((sum, score) => sum + score, 0) / recent.size;
  }

  /* Вычисляет живой радар всех 4 секций и слабейших подтипов (включая результаты ЗА СЕГОДНЯ!) */
  function computeSkillRadar(day) {
    const lab = readLabSafe();
    const upto = (ts) => { const d = isoOfTs(ts); return !!d && d <= day; };
    const mockSections = (lab.studioLog || []).filter((x) => x.kind === "mock_section" && upto(x.ts)).sort((a, b) => b.ts - a.ts);
    const mockR = mockSections.find((x) => x.section === "r");
    const mockL = mockSections.find((x) => x.section === "l");
    const recent = (lab.studioLog || []).filter((row) => upto(row.ts) && Number.isFinite(row.correct) && row.max > 0).sort((a, b) => b.ts - a.ts);
    const practiceRatio = (kinds, fallback) => {
      const sample = recent.filter((row) => kinds.includes(row.kind)).slice(0, 6);
      const count = sample.reduce((n, row) => n + row.max, 0);
      return count >= 6 ? sample.reduce((n, row) => n + row.correct, 0) / count : fallback;
    };
    const mockRatio = (m, label, fallback) => {
      const entry = m && m.byType && m.byType[label];
      return (entry && entry.max > 0) ? entry.correct / entry.max : fallback;
    };
    const avgScoresRatio = (rows, defaultMax, fallback) => {
      const vals = [];
      const needItems = Math.round(defaultMax / 5);
      for (const row of (rows || []).slice().sort((a, b) => (b.ts || 0) - (a.ts || 0))) {
        if (!upto(row.ts)) continue;
        const nums = Array.isArray(row.scores) ? row.scores.filter((v) => Number.isFinite(v)) : [];
        // Учитываем ТОЛЬКО полные сеты Speaking (7/7 LnR или 4/4 Interview) — обрывки 1/7 не завышают секцию!
        if (Number.isFinite(row.total) && row.total >= 0 && (!Array.isArray(row.scores) || nums.length >= needItems)) {
          vals.push(Math.min(1, row.total / defaultMax));
        } else if (nums.length >= needItems) {
          vals.push(Math.min(1, nums.reduce((a, b) => a + b, 0) / defaultMax));
        }
        if (vals.length >= 3) break;
      }
      return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : fallback;
    };
    const avgBandRatio = (rows, fallback) => {
      const vals = [];
      // Берём ТОЛЬКО первые оценённые AI-попытки по каждому заданию (офлайн-подсказки и неоценённые тексты в расчёт НЕ попадают!)
      const seenIds = new Set();
      for (const row of (rows || []).slice().sort((a, b) => (b.ts || 0) - (a.ts || 0))) {
        if (!upto(row.ts)) continue;
        if (row.status === "ungraded" || row.ai === false) continue;
        if (Number(row.words || 0) > 0 && Number(row.words) < 35) continue;
        if (row.id && seenIds.has(row.id)) continue;
        if (Number.isFinite(row.raw5) && row.raw5 >= 0 && row.raw5 <= 5) {
          if (row.id) seenIds.add(row.id);
          vals.push(row.raw5 / 5);
        }
        if (vals.length >= 3) break;
      }
      return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : fallback;
    };

    // Смешиваем свежую тренировку (65%) с последним боевым пробником (35%), чтобы лёгкая тренировка не завышала реальный балл!
    const blendMock = (prac, mockVal) => (mockVal !== null ? (0.65 * prac + 0.35 * mockVal) : prac);
    const mCtw = mockR ? mockRatio(mockR, "Complete the Words", null) : null;
    const mDaily = mockR ? mockRatio(mockR, "Read in Daily Life", null) : null;
    const mAcad = mockR ? mockRatio(mockR, "Read an Academic Passage", null) : null;
    const mTalks = mockL ? mockRatio(mockL, "Academic Talk", null) : null;
    const mAnn = mockL ? mockRatio(mockL, "Announcement", null) : null;
    const mConv = mockL ? mockRatio(mockL, "Conversation", null) : null;
    const mChoose = mockL ? mockRatio(mockL, "Listen and Choose a Response", null) : null;

    const ctw = blendMock(practiceRatio(["read_ctw"], mCtw ?? 0.45), mCtw);
    const daily = blendMock(practiceRatio(["read_daily"], mDaily ?? 0.85), mDaily);
    const academic = blendMock(practiceRatio(["read_academic"], mAcad ?? 0.50), mAcad);
    const talks = blendMock(practiceRatio(["list_talks"], mTalks ?? 0.25), mTalks);
    const ann = blendMock(practiceRatio(["list_announcements"], mAnn ?? 0.30), mAnn);
    const conv = blendMock(practiceRatio(["list_conversations"], mConv ?? 0.65), mConv);
    const choose = blendMock(practiceRatio(["list_choose"], mChoose ?? 0.85), mChoose);
    const basRows = (lab.bas || []).filter((row) => upto(row.ts)).slice(-30);
    const basAcc = basRows.length >= 6 ? basRows.filter((r) => r.ok).length / basRows.length : 0.45;
    const emailAcc = avgBandRatio(lab.email, 0.50);
    const discAcc = avgBandRatio(lab.disc, 0.48);
    const lnrAcc = avgScoresRatio(lab.lnr, 35, 0.50);
    const tiAcc = avgScoresRatio(lab.ti, 20, 0.45);

    const toBand = (ratio, secKey) => {
      if (window.ETS_CHECK && ETS_CHECK.sectionRatioToBand) return ETS_CHECK.sectionRatioToBand(secKey, ratio);
      if (window.ETS_CHECK && ETS_CHECK.ratioToBand) return ETS_CHECK.ratioToBand(ratio, secKey);
      const c = Math.max(0, Math.min(1, Number(ratio) || 0));
      return c <= 0 ? 0 : Math.min(6, Math.max(1.0, Math.round(12 * c) / 2));
    };
    // Реальные веса сложности TOEFL 2026: Reading (C-Test/Complete the Words 45% + Academic 40% + Daily Life 15%)
    const rRatio = 0.45 * ctw + 0.40 * academic + 0.15 * daily;
    const lRatio = 0.38 * talks + 0.27 * ann + 0.20 * conv + 0.15 * choose;
    const wRatio = 0.35 * basAcc + 0.30 * emailAcc + 0.35 * discAcc;
    const sRatio = 0.50 * lnrAcc + 0.50 * tiAcc;

    // Приблизительный тренировочный пересчёт в шкалу 1–6 (ETS не публикует закрытую формулу перевода сырых баллов в 1–6)
    const rBand = toBand(rRatio, "R");
    const lBand = toBand(lRatio, "L");
    const wBand = toBand(wRatio, "W");
    const sBand = toBand(sRatio, "S");
    // Официальное правило ETS 2026: Overall = среднее 4 секций, округлённое к ближайшим 0.5
    const overall = Math.round((rBand + lBand + wBand + sBand) / 2) / 2;

    const sub = { ctw, daily, academic, talks, ann, conv, choose, basAcc, emailAcc, discAcc, lnrAcc, tiAcc };
    const subBand = {
      ctw: toBand(ctw, "R"), daily: toBand(daily, "R"), academic: toBand(academic, "R"),
      talks: toBand(talks, "L"), ann: toBand(ann, "L"), conv: toBand(conv, "L"), choose: toBand(choose, "L"),
      bas: toBand(basAcc, "W"), email: toBand(emailAcc, "W"), disc: toBand(discAcc, "W"),
      lnr: toBand(lnrAcc, "S"), ti: toBand(tiAcc, "S"),
    };
    const sec = {
      R: { key: "R", name: "Reading", score: Math.min(ctw, academic), avg: rRatio, band: rBand, weakLabel: ctw <= academic ? `Complete the Words ${subBand.ctw.toFixed(1)}/6` : `Academic ${subBand.academic.toFixed(1)}/6` },
      L: { key: "L", name: "Listening", score: Math.min(talks, ann), avg: lRatio, band: lBand, weakLabel: talks <= ann ? `Talks ${subBand.talks.toFixed(1)}/6` : `Announcements ${subBand.ann.toFixed(1)}/6` },
      W: { key: "W", name: "Writing", score: Math.min(basAcc, discAcc, emailAcc), avg: wRatio, band: wBand, weakLabel: basAcc <= discAcc ? `BaS ${subBand.bas.toFixed(1)}/6` : `Discussion ${subBand.disc.toFixed(1)}/6` },
      S: { key: "S", name: "Speaking", score: Math.min(lnrAcc, tiAcc), avg: sRatio, band: sBand, weakLabel: lnrAcc <= tiAcc ? `Repeat ${subBand.lnr.toFixed(1)}/6` : `Interview ${subBand.ti.toFixed(1)}/6` },
    };
    const sorted = Object.values(sec).sort((a, b) => a.score - b.score);
    return { sec, sub, subBand, sorted, overall, bands: { R: rBand, L: lBand, W: wBand, S: sBand, overall } };
  }

  function getFocusOverride(isoDate) {
    return (ST.focusOverrides && ST.focusOverrides[isoDate]) || "auto";
  }
  function setFocusOverride(isoDate, sec) {
    ST.focusOverrides = ST.focusOverrides || {};
    if (!sec || sec === "auto") delete ST.focusOverrides[isoDate];
    else ST.focusOverrides[isoDate] = sec;
    saveState(ST);
  }

  function examDayPlan(day, base) {
    if (day < "2026-12-22" || day > "2027-01-30") return null;
    const radar = computeSkillRadar(day);
    const { sub, sorted } = radar;
    const weekday = new Date(day + "T12:00:00").getDay();
    const step = (id, tab, sec, mins, title, d, goal, options = {}) => ({
      k: day + "-" + id, type: "app", tab, sec, mins, t: mins + " мин · " + title, d, goal, ...options,
    });
    const plan = (title, overrideNote, steps, meta = {}) => {
      const totalMins = steps.reduce((sum, item) => sum + item.mins, 0);
      return {
        ...base, phase: title, title, overrideNote, isOverride: true, steps, plannedUnits: [],
        all12: false, totalMins, hours: fmtHoursRu(totalMins), ...meta
      };
    };

    // Особые контрольные дни финиша (31.12, 01.01 и 04.01 теперь ведутся единым календарём Blocked Mastery в blockSchedule ниже)
    if (day === "2027-01-09") {
      return plan("🔥 09.01 · Генеральная репетиция Home Edition (внешний ETS TestReady, ~2 ч 45 мин)", "За 3–5 дней до слота проходим второй независимый сквозной вариант за один заход без перерыва + разбираем записи Speaking ушами (в день полного пробника сам пробник заменяет основную нагрузку!).", [
        step("m09-warm", "speaking", "S", 10, "🎧 Разминка · 15 фраз в наушниках (затем снять!)",
          "Разогрев перед сквозным экзаменом.",
          { k: "lnr_walk", need: 15 }, { submode: "walk" }),
        step("m09-mock", "calib", "R/L/W/S", 100, "🎯 Генеральный сквозной пробник Home Edition (ETS TestReady · 90 мин без перерыва)",
          "Полная имитация реального дня: динамики, маркерный файл, тишина, строго без пауз. Внеси реальные R/L/W/S в «Замеры».",
          { k: "external_mock", need: 1 }, { type: "external-mock", url: "https://toefltestready.org/" }),
        step("m09-rev", "analytics", "G", 35, "🔍 Точный разбор всех потерь + прослушка записей Speaking",
          "Прослушай ушами свои слабые ответы, проверь пропуски пунктов в Writing и ловушки в Talks — это единственное, что полируем 10–11.01.", null),
        step("m09-cards", "vocab", "V", 15, "🃏 Вечер · Карточки EN ⇄ RU (30 огоньков)",
          "Лёгкая поддержка активной лексики без перегруза.",
          { k: "vocab_rev", need: 30 }),
      ], { focusMain: "MOCK", focusSupport: sorted[0].key });
    }
    if (day === "2027-01-11") {
      return plan("⚡ 11.01 · Финишная настройка + техпроверка Home Edition (2 ч 25 мин)", "За 2 дня до оплаченного слота 13.01 (10:00) снижаем объём, чтобы голова была свежей! Только самые ценные упражнения + полная проверка ноутбука (VPN OFF!), комнаты и IDVaaS.", [
        step("t11-lnr", "speaking", "S", 22, "🎤 Speaking · Listen & Repeat (3 свежих сета + прослушка слабых фраз)",
          "Чёткая дикция, спокойный ритм; прослушай свои записи на #5–#7 и переговори 2 худшие фразы.",
          { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
        step("t11-ti", "speaking", "S", 22, "🎙 Speaking · Take an Interview (2 свежих сета без суфлёра + прослушка)",
          "Ответ на обе части вопроса, конкретный пример, чёткая разборчивая речь без длинных пауз.",
          { k: "ti", need: 2 }, { submode: "ti", fresh: true }),
        step("t11-ctw", "reading", "R", 18, "📖 Reading · 3 текста Complete the Words (правило 2 проходов)",
          "Поддерживаем точность по клеткам и окончаниям (-s/-ed).",
          { k: "read_ctw", need: 3 }, { submode: "ctw" }),
        step("t11-talks", "listening", "L", 16, "🎧 Listening · 2 лекции Academic Talks (динамики + 4 колонки, 1 прослушивание)",
          "Поддерживаем тонус заметок без наушников.",
          { k: "list_talks", need: 2 }, { submode: "talks" }),
        step("t11-w", "email", "W", 15, "✉️ Writing · 1 Email (7:00 + 60 с проверки всех подпунктов и опечаток)",
          "Проверь по цитатам, что ответил на КАЖДЫЙ подвопрос задания.",
          { k: "email", at: 1 }, { fresh: true }),
        step("t11-d", "disc", "W", 18, "💬 Writing · 1 Academic Discussion (точка на 8:30 + 90 с чистки)",
          "Глубина довода и конкретный пример важнее заученных связок.",
          { k: "disc", at: 1 }, { fresh: true }),
        step("t11-equip", "calib", "G", 20, "💻 Проверка техники Home Edition (VPN OFF!) + IDVaaS + 4 кода ETS",
          "① Выключи полностью AdGuard VPN и Cloudflare WARP; ② прогони ETS Secure Test Browser & ProctorU Equipment Check (камера, микрофон, динамики); ③ убедись, что IDVaaS пройден (крайний срок — сегодня до 10:00!); ④ проверь 4 кода (0999 SFU, 2451 AUBG, 3477 Швеция, 0069 CEU).", null),
        step("t11-cards", "vocab", "V", 15, "🃏 Вечер · Карточки EN ⇄ RU (30 огоньков)",
          "Спокойный повтор без перегруза.",
          { k: "vocab_rev", need: 30 }),
      ], { focusMain: "S", focusSupport: "W" });
    }
    if (day === "2027-01-12") {
      return plan("🌿 12.01 · Предэкзаменационная разгрузка (60 мин — завтра TOEFL в 10:00!)", "За день до TOEFL НЕЛЬЗЯ решать по 5 часов — переутомлённый мозг теряет 0.5–1.0 балла на Listen & Repeat и Listening! Только короткий тонус, шпаргалки, проверка стола и сон 8+ часов с 22:00.", [
        step("tap-hacks", "speaking", "S", 12, "⚡ Просмотр шпаргалок: ТОП-5 деталей + каркас Email/Discussion",
          "Спокойно пролистай 4 блока Interview, ТОП-5 деталей и формулу 3 пунктов Email.",
          { k: "tips_speaking", need: 1 }, { submode: "hacks" }),
        step("tap-lnr", "speaking", "S", 12, "🎤 2 спокойных сета Listen & Repeat (ритм без напряжения)",
          "Чистое произношение и уверенность в голосе.",
          { k: "lnr", need: 2, distinct: true }, { submode: "lnr", fresh: true }),
        step("tap-ti", "speaking", "S", 10, "🎙 1 спокойный сет Take an Interview (4 × 45 с)",
          "Лёгкий прогон уверенной связной речи.",
          { k: "ti", need: 1 }, { submode: "ti", fresh: true }),
        step("tap-walk", "speaking", "S", 10, "🎧 15 фраз в наушниках (лёгкий разогрев слуха)",
          "То же самое сделаешь завтра утром за 45 минут ДО старта TOEFL!",
          { k: "lnr_walk", need: 15 }, { submode: "walk" }),
        step("tap-equip", "calib", "G", 15, "✅ Финальный чек-лист Home Edition (паспорт, стол, VPN OFF, коды до 22:00)",
          "Проверь: ① паспорт на столе; ② белый лист в прозрачном файле + свежий маркер + салфетка; ③ AdGuard VPN и WARP полностью отключены; ④ 4 бесплатных кода ETS (0999 SFU и др.) финально проверены ДО 22:00; ⑤ отбой в 22:00!", null),
      ], { focusMain: "PREP", focusSupport: "" });
    }
    if (day === "2027-01-13") {
      return plan("🏆 13.01 · ДЕНЬ ЭКЗАМЕНА TOEFL iBT Home Edition (10:00 Минск!)", "Официальный оплаченный слот #1947901270351285 · 10:00 AM GMT+3! Утром — только 20 мин мягкого разогрева голоса и ушей (08:30–08:50), ничего нового не зубрим. В 09:35 — запуск чек-ина.", [
        step("ex13-walk", "speaking", "S", 10, "🎧 08:30 · Лёгкий разогрев слуха (10 фраз Listen & Repeat)",
          "Включаем английский слух и артикуляцию без усталости.",
          { k: "lnr_walk", need: 10 }, { submode: "walk" }),
        step("ex13-lnr", "speaking", "S", 10, "🎤 08:40 · 1 разогревочный сет Listen & Repeat вслух",
          "Разговариваем голос на полной громкости через микрофон ноутбука.",
          { k: "lnr", need: 1, distinct: true }, { submode: "lnr", fresh: true }),
        step("ex13-checkin", "calib", "G", 15, "🚀 09:30 · Старт Home Edition (VPN OFF · паспорт · пустой стол · тишина)",
          "Проверь перед запуском ETS Secure Test Browser: ① AdGuard VPN и WARP полностью выгружены; ② на столе ТОЛЬКО ноутбук, мышь, паспорт и маркерный файл с салфеткой; ③ наушники убраны из комнаты, телефон убран после скана; ④ дверь закрыта. Спокойно забираем 4.5+ / 4.0+!", null),
      ], { focusMain: "EXAM", focusSupport: "" });
    }

    const tipsStep = (secKey, mins = 12) => {
      const map = {
        R: ["reading", "⚡ Лайфхаки Reading: автопилот C-Test по числу букв + Academic", "Изучи таблицу «начало слова + число штрихов» (th__, wh___, be_____) и суффиксы — затем сразу применяй на практике!"],
        L: ["listening", "⚡ Лайфхаки Listening: 4 колонки заметок для Talks и Announcements", "Выучи сигналы-триггеры (moved to, due to, for example, however) — они вытащат тебя с 20% до 75%+!"],
        W: ["writing", "⚡ Лайфхаки Writing + аварийные фразы (Email 7:00 / Discussion 10:00)", "Повтори формулу 3 пунктов + 1 мин вычитки опечаток + готовые связки, если в голове пусто."],
        S: ["speaking", "⚡ Лайфхаки Speaking: Чанкинг LNR + Аварийный каркас 0–5–18–35–45 с", "Повтори старт-подушки и переход «As for the second part...», чтобы никогда не молчать."],
      }[secKey];
      return step("tips-" + map[0], "tips", secKey, mins, map[1], map[2], { k: "tips_" + map[0], need: 1 }, { tipsSection: map[0] });
    };

    const readingCtw = (id, mins, need) => step(id, "reading", "R", mins, `Complete the Words · C-Test (${need} текста с точными слотами букв)`,
      "Сначала считай штрихи (_ = ровно 1 буква!), смотри часть речи и суффикс. На 10 пропусков — 3:00 (старт сразу, как на TOEFL). После проверки смотри разбор промахов.",
      { k: "read_ctw", need }, { submode: "ctw" });
    const readingAcad = (id, mins, need) => step(id, "reading", "R", mins, `Read an Academic Passage (${need} текста)`,
      "Читай вопрос до абзаца, ищи перефраз, проверяй осторожность (may/likely vs always).",
      { k: "read_academic", need }, { submode: "academic" });
    const listTalk = (id, mins, need) => step(id, "listening", "L", mins, `Listening · Academic Talks (${need} лекции с блокнотом заметок)`,
      "Пиши 2–3 слова в 4 поля (Тема | Причина→Следствие | Пример | However) прямо во время аудио! Потом сверь золотые триггеры.",
      { k: "list_talks", need }, { submode: "talks" });
    const listAnn = (id, mins, need) => step(id, "listening", "L", mins, `Listening · Announcements (${need} объявления по схеме Было → Стало)`,
      "Заполняй 4 поля в блокноте: Было → Стало, Где/Когда, Обязательно (!), Причина.",
      { k: "list_announcements", need }, { submode: "announcements" });
    const speakLnr = (id, mins, need = 1, distinct = false) => step(id, "speaking", "S", mins, `Speaking · Listen & Repeat (${distinct ? "1 новый сет" : need + " сет"} · чанкинг 3 блоков)`,
      "Дели длинную фразу на 3 картинки [Условие | Действие | Место/Время]. Забыл 1 слово — НИКОГДА не останавливайся!",
      { k: "lnr", need, distinct }, { submode: "lnr", fresh: true });
    const speakTi = (id, mins, need = 1) => step(id, "speaking", "S", mins, `Speaking · Take an Interview (${need} сет × 45 с + аварийный каркас)`,
      "Старт на 1-й секунде с подушкой, закрой ОБЕ части вопроса, пример из жизни, точка на 40-й сек.",
      { k: "ti", need }, { submode: "ti", fresh: true });
    const writeAnchors = (cat, id, mins, need = 8) => step(id, "phrases", cat === "speaking" ? "S" : "W", mins,
      `⚡ Выучи ${need}+ фраз-выручалочек (${cat === "email" ? "Email" : cat === "disc" ? "Discussion" : "Speaking"})`,
      "Вбей готовые связки в память в тренажёре (Ур. 1 → Ур. 2) — экономят 50+ слов и спасают, если в голове пусто!",
      { k: "anchors_" + cat, need }, { anchorCat: cat, anchorMode: "drill1" });
    const writeBas = (id, mins, need = 10) => step(id, "bas", "W", mins, `Writing · Build a Sentence (${need} адаптивных)`,
      "Сначала основа (кто + глагол). В косвенных вопросах — прямой порядок! Слабые конструкции выпадают чаще.",
      { k: "bas", need });
    const writeEmail = (id, mins, at = 1) => step(id, "email", "W", mins, `Writing · Email #${at} (7:00 + 1 мин вычитка + AI)`,
      "Примени выученные фразы, дай конкретные дату/час/действие, последнюю минуту чисти опечатки и запятые.",
      { k: "email", at }, { fresh: true });
    const writeDisc = (id, mins, at = 1) => step(id, "disc", "W", mins, `Writing · Academic Discussion #${at} (10:00 + вычитка + AI)`,
      "Тезис → имя студента → 1 пример → оговорка. На 8:30 ставь точку и вычитай опечатки (никаких обрывов!).",
      { k: "disc", at }, { fresh: true });

    // Проверяем, остался ли последний несданный юнит грамматики (например c-con)
    const C = window.ETS_CURRICULUM;
    const remGrammar = C ? Object.keys(C.unit_drills).filter((uid) => {
      const c = unitStatus(uid).code;
      return c !== "perfect" && c !== "passed" && c !== "retained";
    }) : [];
    const grammarTail = remGrammar.length ? [{
      k: `${day}-u-${remGrammar[0]}`, type: "unit", unit: remGrammar[0], tab: "course", sec: "G", mins: 12,
      t: `12 мин · 🧩 Финал грамматики (${24 - remGrammar.length + 1}/24): ${(C.unit_names && C.unit_names[remGrammar[0]]) || remGrammar[0]}`,
      d: "Добиваем последний юнит матрицы (Despite vs Although, However) — и 24/24 закрыты!"
    }] : [];

    // =========================================================================
    // С 23.12 вечер — СТРАТЕГИЯ «КРАСНЫЕ ДЫРЫ ПО ОЧЕРЕДИ» (без разбрасывания!):
    //   23.12 вечер (1 ч) + 24.12 + 25.12 → 48-часовой прорыв Speaking (2.5 → 4.0)
    //   26.12 + 27.12 → Reading (только CTW 60% + Academic 20%) + 25 мин Speaking
    //   28.12 + 29.12 → Writing (BaS слабые теги + Discussion + Email) + 25 мин Speaking
    //   30.12 → Listening (только Academic Talks + Announcements) + 25 мин Speaking
    //   31.12+ → Авто-приоритет оставшихся красных подмодулей по живому радару!
    // =========================================================================
    if (day === "2026-12-23") {
      // Игнорируем старый утренний Доп #1 (до 19:00), который уже отработал до Полного среза №2 — в вечерний спринт попадают только свежие допы после 19:00!
      const eveCutoff = Date.parse("2026-12-23T19:00:00+03:00");
      const savedExtras23 = (ST.extraRounds && Array.isArray(ST.extraRounds[day]))
        ? ST.extraRounds[day].filter((rd) => rd && Number(rd.ts || 0) >= eveCutoff)
        : [];
      const extra23 = [];
      savedExtras23.forEach((rd) => { if (rd && Array.isArray(rd.steps)) rd.steps.forEach((stItem) => extra23.push(stItem)); });
      const eveSteps = [
        step("eve23-tips", "tips", "S", 20, "⚡ Теория Speaking 2026: Метод первых букв + 3 дежурные истории",
          "Разбери и законспектируй «Метод первых букв» (для фраз #4–#7 Listen & Repeat, где сейчас 1/5) и 3 универсальные истории для Q3–Q4 Interview.",
          { k: "tips_speaking", need: 1, base: 0 }, { tipsSection: "speaking" }),
        step("eve23-anchors", "phrases", "S", 12, "🧠 Выучить 5 новых взрослых стартов Interview (покажет строго 0→5 новых)",
          "Вбей в речевой автомат 5 свежих стартов Q1–Q4 («Thinking about my own experience…», «There are clearly valid arguments…», «Looking at the bigger picture…»). Тренажёр теперь подаёт строго невыученные фразы первыми!",
          { k: "anchors_speaking", need: 5, base: 15 }, { anchorCat: "speaking", anchorMode: "drill1" }),
        step("eve23-lnr", "speaking", "S", 12, "🎤 Listen & Repeat · 2 свежих сета (14 фраз · ~6 мин/сет · Метод первых букв!)",
          "Без наушников (динамики ноутбука!) + маркерная доска или лист в прозрачном файле + стираемый маркер (как на Home Edition!). На фразах #4–#7 пиши первую букву каждого слова — цель: 22+/35!",
          { k: "lnr", need: 2, distinct: true, base: 3 }, { submode: "lnr", fresh: true }),
        step("eve23-ti", "speaking", "S", 10, "🎙 Take an Interview · 1 свежий сет (4 × 45 с · 3 мин запись + 7 мин разбор)",
          "На Q1 ты уже брал 4/5! Теперь удержи 3–4/5 на ВСЕХ 4 вопросах: взрослый старт без паузы + 2-я часть вопроса + дежурная история на Q3–Q4.",
          { k: "ti", need: 1, base: 4 }, { submode: "ti", fresh: true }),
        ...extra23,
      ];
      return plan(
        "🔥 Вечерний спринт (~55 мин): ТОЛЬКО Speaking (2.5 → 4.0)",
        "✓ Утренняя сессия, Доп #1 и Полный срез №2 (R 3.5 · L 4.0 · W 3.0 · S 2.5) полностью сохранены в истории и аналитике! Тайминги откалиброваны под твой реальный темп — на остаток вечера ровно ~30 минут.",
        eveSteps,
        { focusMain: "S", focusSupport: "", radar, deepMode: true, extraRoundCount: savedExtras23.length }
      );
    }

    if (day >= "2026-12-24") {
      // Календарь глубокого закрытия «1 ФОРМАТ В ДЕНЬ ДО 4.5–5.0 + 20% ПОДДЕРЖКА БАЗЫ» (28.12 → 11.01)
      const blockSchedule = {
        "2026-12-24": "S1",
        "2026-12-25": "S2",
        "2026-12-26": "S3",
        "2026-12-27": "M3",
        "2026-12-28": "P28", // ✅ Дневной план закрыт + 🌙 Вечерний старт Take an Interview (простыми словами!)
        "2026-12-29": "P29", // 🎙 День 1/3: TAKE AN INTERVIEW (самое сложное — закрываем первым на 15–16/20!)
        "2026-12-30": "P30", // ✉️ День 2/3: WRITE AN EMAIL + BUILD A SENTENCE (закрываем на 4.5 простыми словами!)
        "2026-12-31": "P31", // 💬 День 3/3: ACADEMIC DISCUSSION (закрываем на 4.5 простыми словами · компактно ~2 ч!)
        "2027-01-01": "P01", // 🔥 01.01 · Ударный 4.5-часовой марафон по 4 секциям (L-проверка → Speaking → Reading → Writing в таймере!)
        "2027-01-02": "P02", // 🎧🔥 02.01 · Перезагрузка LISTENING (Метод 2+2 + Стрелки-пары) + Reading + Writing/Speaking (~3 ч 40 мин)
        "2027-01-03": "P03", // 🔥 03.01 · 3-ВОЛНОВОЙ ДОЖИМ ПЕРЕД ARNO #2 (4 ч 50 мин: 10:00 Speaking + Email 5:30 + BaS + Academic 2+2!)
        "2027-01-04": "P04", // 🎯 04.01 · КОНТРОЛЬНЫЙ ARNO MOCK #2 (10:00 — точное время экзамена!)
        "2027-01-05": "P05", // ✍️ 05.01 · ДЕНЬ WRITING 4.5–5.0 (40 BaS + 4 Email 5:30 + 3 Discussion 8:30 + поддержка S/L · ~5 ч)
        "2027-01-06": "P06", // 📖 06.01 · ДЕНЬ READING 4.5–5.0 (5 Academic 2+2 + 5 CTW 2:30 + 3 Daily + S/W · ~5 ч)
        "2027-01-07": "P07", // 🎤 07.01 · ДЕНЬ SPEAKING 4.5+ (запас прочности над 4.0!) + LISTENING 5.0 (~5 ч)
        "2027-01-08": "P08", // 🔥 08.01 · ГЕНЕРАЛЬНЫЙ МИКС ВСЕХ 12 ФОРМАТОВ В ТЕМПЕ ЭКЗАМЕНА (~5 ч)
        "2027-01-10": "P10", // 🔬 10.01 · ХИРУРГИЧЕСКАЯ ШЛИФОВКА ОШИБОК ПРОБНИКА #3 (~3 ч 30 мин)
        "2027-01-11": "RL",
      };
      const dayOffset = Math.max(0, Math.round((Date.parse(day) - Date.parse("2026-12-22")) / 86400000));
      const slot = blockSchedule[day];
      let main = (slot === "P30" || slot === "P31" || slot === "P05") ? "W"
        : (slot === "P02") ? "L"
        : (slot === "P28" || slot === "P29" || slot === "P01" || slot === "P04" || slot === "P07" || slot === "P08" || slot === "P10" || slot === "M3" || slot === "SW") ? "S"
        : (slot === "P03" || slot === "P06" || slot === "RL") ? "R"
        : (slot ? slot[0] : (sorted[0].band < 4.0 ? sorted[0].key : ["S", "R", "W", "L"][dayOffset % 4]));
      const support = main === "S" ? "" : "S";

      const deepSteps = [];
      if (slot === "P28") {
        // 28.12 — ✅ Дневной план закрыт + 🔥 Вечерняя 90-мин прокачка TAKE AN INTERVIEW ВСЛУХ (грамматика в речи → детали → бриф → 3 боевых сета!)
        deepSteps.push(
          step("p28-wd1", "writing", "W", 20, "✓ Днём · Каркас Discussion по частям (12/12)",
            "Закрыто днём!",
            { k: "write_drill_disc", need: 12 }, { submode: "wdrill", track: "disc", stage: "1" }),
          step("p28-disc-3", "disc", "W", 36, "✓ Днём · Боевые Discussion (выход на 4.5/6!)",
            "Закрыто днём!",
            { k: "disc", at: 3 }, { fresh: true }),
          step("p28-m-lnr", "speaking", "S", 14, "✓ Днём · Listen & Repeat (уже 20 → 23 → 20/35!)",
            "Закрыто днём!",
            { k: "lnr", need: 2, distinct: true }, { submode: "lnr", fresh: true }),
          step("p28-m-cards", "vocab", "V", 12, "✓ Днём · 30 новых слов Arno в DuoCards (80 свайпов!)",
            "Закрыто днём!",
            { k: "vocab_rev", need: 30 }),
          step("p28-eve-grm", "speaking", "S", 20, "🔥 Вечер 1/4 (20 мин) · 🎤 Грамматика В РЕЧИ вслух (12 карточек · микрофон 15 с!)",
            "Ставим 6 классических конструкций прямо в РОТ (Even though, If I had to choose I would, Over the past year I have, I used to, While…, Before I… had): нажимай 🎤 и произноси вслух — Whisper + Qwen проверят всю грамматику целиком!",
            { k: "phrase_context", mode: "grammar", need: 12 }, { submode: "context", ctxMode: "grammar" }),
          step("p28-eve-dg-int", "speaking", "S", 20, "🔥 Вечер 2/4 (20 мин) · 🎯 Простые детали Interview ВСЛУХ (12 карточек · микрофон 20 с!)",
            "Без сложных слов и понтов: наговаривай в микрофон 1–2 живые фразы по формуле [КТО/ГДЕ + ЧТО + ЦИФРА + РЕЗУЛЬТАТ] — убирает паузы и «воздух»!",
            { k: "detail_gym", track: "interview", need: 12 }, { submode: "details", track: "interview" }),
          step("p28-eve-brf", "speaking", "S", 15, "🔥 Вечер 3/4 (15 мин) · 🎙 Бриф → Ответ 45 с (4 карточки Q2–Q4 под Whisper + Qwen)",
            "Склеиваем в 45 секунд: прямой ответ (5с) → классическая конструкция + причина (15с) → простой пример с цифрой (20с) → короткая точка (3–5 слов)!",
            { k: "phrase_context", mode: "brief", need: 4 }, { submode: "context", ctxMode: "brief" }),
          step("p28-eve-ti", "speaking", "S", 35, "🔥 Вечер 4/4 (35 мин) · 🎙 Боевая серия: 3 полных сета Take an Interview (12 × 45 с → 14–15/20!)",
            "Закрепляем все 6 конструкций и простые детали в реальном таймере ETS — цель: поднять Language Use с 2.0 до 3.5–4.0 и общий балл Interview до 14–15/20!",
            { k: "ti", need: 3 }, { submode: "ti", fresh: true })
        );
      } else if (slot === "P29") {
        // 29.12 — 🎙 ДЕНЬ 1/3: TAKE AN INTERVIEW (перенос остатка с вечера 28.12 · 2 ч ровно, можно 2 захода по 1 ч!)
        deepSteps.push(
          step("p29-grm-warm", "speaking", "S", 8, "🔥 Старт (8 мин) · 🎤 Разминка грамматики В РЕЧИ (4 карточки · микрофон 15 с)",
            "Вчера закрыл 16/16 на 4–5/5 под Qwen! Быстро прогони 4 карточки голосом, чтобы 6 классических конструкций сразу сели в рот перед боевыми ответами.",
            { k: "phrase_context", mode: "grammar", need: 4 }, { submode: "context", ctxMode: "grammar" }),
          step("p29-dg-int", "speaking", "S", 20, "🎯 Часть 1 (20 мин) · Простые детали Interview ВСЛУХ (12 карточек · микрофон 20 с!)",
            "Перенесено с вечера 28.12: доводим до автомата простую подачу примера с цифрой (без сложных слов и пауз): КТО/ГДЕ + ЧТО + ЦИФРА + РЕЗУЛЬТАТ!",
            { k: "detail_gym", track: "interview", need: 12 }, { submode: "details", track: "interview" }),
          step("p29-brf", "speaking", "S", 24, "🎙 Часть 2 (24 мин) · Бриф → Ответ 45 с (5 карточек Q2–Q4 под Whisper + Qwen!)",
            "Перенесено с вечера 28.12 (теперь виден полный разбор Qwen + темп и ошибки!): 0–6с Ответ → 6–18с Причина + конструкция → 18–37с Простой пример с цифрой → 37–45с короткая точка (3–5 слов).",
            { k: "phrase_context", mode: "brief", need: 5 }, { submode: "context", ctxMode: "brief" }),
          step("p29-ti-4", "speaking", "S", 42, "🎙 БОЕВАЯ СЕРИЯ (42 мин) · 4 полных сета Take an Interview → пробиваем 14–16/20!",
            "Лучше 2 сета в 1-м заходе + перерыв + 2 сета во 2-м. Простой живой английский + 1–2 классические конструкции + конкретная цифра в каждом ответе + закрываем 2-ю часть вопроса!",
            { k: "ti", need: 4 }, { submode: "ti", fresh: true }),
          step("p29-m-lnr", "speaking", "S", 14, "🎤 Поддержка (14 мин) · 2 сета Listen & Repeat (закрепить 20–23 → 23–25/35!)",
            "Вчера уже взял 23/35 (4.0/6)! Закрепляем #1–#4 на 17+/20 без потерь a/the/-s.",
            { k: "lnr", need: 2, distinct: true }, { submode: "lnr", fresh: true }),
          step("p29-m-cards", "vocab", "V", 12, "🃏 Словарь (12 мин) · 30 карточек DuoCards EN ⇄ RU",
            "Лёгкое повторение базового активного словаря (можно с телефона).",
            { k: "vocab_rev", need: 30 }),
          step("p29-bonus-lnr", "speaking", "S", 12, "⚡ Доп 1/3 (12 мин) · 🎤 2 новых ETS-сета Listen & Repeat (новые карты v15 · B1–B2!)",
            "Тестируем 2 свежие карты (Океанариум + Общежитие) на честной сложности ETS 5→15 слов без редких слов — цель: 22–25/35 (4.0/6)!",
            { k: "lnr", need: 2, base: 2, distinct: true }, { submode: "lnr", fresh: true }),
          step("p29-bonus-bas", "bas", "W", 10, "⚡ Доп 2/3 (10 мин) · 🧩 10 быстрых Build a Sentence (таймер ≤ 30 с/фразу!)",
            "Лёгкий тихий разгон для Writing без нагрузки на голос — цель: 9–10/10 без пустых ответов.",
            { k: "bas", need: 10 }, { basDeep: true }),
          step("p29-bonus-email", "email", "W", 10, "⚡ Доп 3/3 (10 мин) · ✉️ 1 боевой Write an Email (разогрев перед завтрашним днём!)",
            "7:00 → в 5:50 СТОП + 70 с вычитки без spellcheck. Все 3 буллета с простыми конкретными деталями → 4.0–4.5!",
            { k: "email", at: 1 }, { fresh: true })
        );
      } else if (slot === "P30") {
        // 30.12 — ✉️ ДЕНЬ 2/3: WRITE AN EMAIL + BUILD A SENTENCE (закрываем Email на 4.5 простыми точными словами!)
        deepSteps.push(
          step("p30-can-could", "writing", "W", 6, "⚖️ Старт (6 мин) · Can vs Could — 12 быстрых задач (раз и навсегда!)",
            "Закрываем вчерашний вопрос про «Could you share...» vs «Can you...», согласование после «I wanted to ask», гипотезы и прошлое — чтобы в Email сразу был тон 5/5!",
            { k: "write_drill_can_could", need: 10 }, { submode: "wdrill", track: "can_could", stage: "all" }),
          step("p30-dg-em", "writing", "W", 12, "🎯 Часть 1 · Простые детали Email (8 карточек · размеры, приметы, 2 времени!)",
            "Быстро закрепляем конкретные цифры и приметы (без «нецелевых конструкций» — Qwen уже исправлен на честные 5/5!).",
            { k: "detail_gym", track: "email", need: 8 }, { submode: "details", track: "email" }),
          step("p30-em-slots", "writing", "W", 12, "💎 Часть 2 · Вставь 6 золотых фраз в живой Email (6 писем × 3 слота!)",
            "Точно как в Take an Interview вчера! Вкликиваем 6 супер-юзабельных фраз (I am writing to ask whether… / First, I wanted to mention… / If that does not work…) прямо в письма на 5/5.",
            { k: "write_drill_email_slots", need: 6 }, { submode: "wdrill", track: "email_slots", stage: "all" }),
          step("p30-em-brief", "writing", "W", 20, "⚡ Часть 3 · Русский бриф → Собери 3 Email по 6 фразам (проверка Qwen!)",
            "Аналог вчерашнего «Бриф → 45 с»! По готовому русскому брифу за 5 мин собираешь полное письмо из своих 6 золотых фраз — Qwen проверяет по ETS и говорит, что поправить до 5/5!",
            { k: "write_drill_email_brief", need: 3 }, { submode: "wdrill", track: "email_brief", stage: "all" }),
          step("p30-email-3", "email", "W", 26, "✉️ БОЕВАЯ СЕРИЯ · 3 полных Write an Email (7:00 → в 5:50 СТОП + 70 с вычитки!)",
            "Простые ясные фразы + конкретика в КАЖДОМ из 3 буллетов → железобетонные 4.5–5.0!",
            { k: "email", at: 3 }, { fresh: true }),
          step("p30-bas-20", "bas", "W", 18, "🧩 Скоростной Build a Sentence · 20 предложений строго по темпометру ≤ 30 с/фразу!",
            "Выводим скорость BaS на 9/10 без пустых ответов.",
            { k: "bas", need: 20 }, { basDeep: true }),
          step("p30-ti-chk", "speaking", "S", 12, "🎙 Контроль вчерашнего · 1 сет Take an Interview (подтвердить 14–16/20!)",
            "Вчера пробил 14→15/20 (4.0–4.5/6, темп 100+ сл/мин)! Закрепляем результат через 24 часа — отвечаем строго на ОБЕ части вопроса без лишней воды.",
            { k: "ti", need: 1 }, { submode: "ti", fresh: true }),
          step("p30-m-lnr", "speaking", "S", 12, "🎤 Поддержка (20%) · 2 свежих ETS-сета Listen & Repeat (новая серия v15 · 5→15 слов)",
            "Сначала 30 с разминки голосом, потом 2 новых эталонных ETS-сета без книжных слов — цель: 22–25/35 (4.0/6)!",
            { k: "lnr", need: 2, distinct: true }, { submode: "lnr", fresh: true }),
          step("p30-m-cards", "vocab", "V", 12, "🃏 Словарь · 30 карточек DuoCards EN ⇄ RU",
            "Быстрое повторение.",
            { k: "vocab_rev", need: 30 }),
          // === ВЕЧЕРНИЙ БЛОК 30.12 (~1 ч 45 мин — 2 ч: добиваем Email на 4.5–5.0 + поднимаем Listening & Reading + закрепляем Interview & BaS) ===
          step("p30-eve-brief", "writing", "W", 20, "🌙 Вечер 1/8 (20 мин) · ⚡ Оставшиеся 3 «Бриф → Email» (wd-eb-4..6 · 0 опечаток и 0 «ask about»!)",
            "Днём взял 5/5, 5/5, 4/5! На последних 3 брифах выжигаем 2 блохи: пиши «ask whether» (БЕЗ about!) и оставляй 60 с на вычитку букв (compuret/phoone/acounts)!",
            { k: "write_drill_email_brief", need: 3, base: 3 }, { submode: "wdrill", track: "email_brief", stage: "all" }),
          step("p30-eve-email", "email", "W", 12, "🌙 Вечер 2/8 (12 мин) · ✉️ Контрольный боевой Email #4 (4.5–5.0 с 1-й попытки!)",
            "Прочитай ВСЕ 3 буллета по смыслу (не додумывай незнакомые термины), 5:45 письмо + 75 с вычитки каждой буквы — цель: чистые 4.5–5.0 с первого раза!",
            { k: "email", at: 4 }, { fresh: true }),
          step("p30-eve-conv", "listening", "L", 12, "🌙 Вечер 3/8 (12 мин) · 💬 Listening · 2 новых Conversations (главный резерв до 4.5–5.0!)",
            "Слушай 1 раз через динамики: лови цель разговора и развороты «actually / instead / wait». Цель: ≥ 80%!",
            { k: "list_conversations", need: 2 }, { submode: "conversations" }),
          step("p30-eve-talks", "listening", "L", 16, "🌙 Вечер 4/8 (16 мин) · 🎧 Listening · 2 новых Academic Talks (38% веса Listening!)",
            "Через динамики + 4 колонки на маркерном файле [Тема | Причина→ | Пример | !However]. Цель: вытянуть Talks с 1/3 на стабильные 2–3/3!",
            { k: "list_talks", need: 2 }, { submode: "talks" }),
          step("p30-eve-ctw", "reading", "R", 14, "🌙 Вечер 5/8 (14 мин) · 📖 Reading · 3 новых Complete the Words (таймер 2:30 + окончания -s/-ed!)",
            "Возвращаем тонус Reading после паузы: сначала читаем до точки, затем считаем клетки и проверяем -s/-ed. Цель: ≥ 7–8/10!",
            { k: "read_ctw", need: 3 }, { submode: "ctw" }),
          step("p30-eve-acad", "reading", "R", 10, "🌙 Вечер 6/8 (10 мин) · 📘 Reading · 1 новый Academic Passage (темпометр ≤ 55 с/вопрос)",
            "Держим темп без пустых последних вопросов (как в Arno).",
            { k: "read_academic", need: 1 }, { submode: "academic" }),
          step("p30-eve-ti", "speaking", "S", 14, "🌙 Вечер 7/8 (14 мин) · 🎙 Контроль Take an Interview (+1 сет → вернуть 14–15/20!)",
            "Закрепляем вчерашние 14–15/20 (днём было 13/20): прямой ответ на ОБЕ части вопроса + 1 конкретная цифра/деталь без пауз!",
            { k: "ti", need: 1, base: 1 }, { submode: "ti", fresh: true }),
          step("p30-eve-bas", "bas", "W", 10, "🌙 Вечер 8/8 (10 мин) · 🧩 Build a Sentence (+10 · добиваем «прямой вопрос» до 9–10/10!)",
            "Днём 3 из 4 ошибок были в одном теге — прямых вопросах (вспомогательный глагол перед подлежащим!). Добиваем до 9–10/10!",
            { k: "bas", need: 10, base: 20 }, { basDeep: true }),
          step("p30-eve-ctw-ets", "reading", "R", 9, "🔬 Финал · 3 новых ETS Complete the Words (калибровка v14.27 · без редких C2-слов!)",
            "Быстрая честная проверка нового C-Test (72–81 слово, каждое 2-е слово по правилу ETS) — закрываем день спокойно и объективно! Цель: ≥ 7–8/10.",
            { k: "read_ctw", need: 3, base: 4 }, { submode: "ctw" })
        );
      } else if (slot === "P31") {
        // 31.12 — 💬🎧 ДЕНЬ 3/3: ACADEMIC DISCUSSION + ПРОВЕРКА НОВОГО ETS-LISTENING (v14.26 · ~2 ч!)
        deepSteps.push(
          step("p31-dg-disc", "writing", "W", 22, "🎯 Часть 1 · Простые детали Discussion (15 из 24 карточек · 4 линзы 4.5!)",
            "Никаких C2-слов! Отрабатываем простые примеры через 4 линзы (Время, Деньги, Учёба, Город) по формуле [КТО + ЧТО + ЦИФРА + РЕЗУЛЬТАТ]!",
            { k: "detail_gym", track: "disc", need: 15 }, { submode: "details", track: "disc" }),
          step("p31-disc-3", "disc", "W", 36, "💬 БОЕВАЯ СЕРИЯ · 3 полных Academic Discussion (10:00 → в 8:30 СТОП + 90 с вычитки!)",
            "Ровно твой 1 единый каркас («In my view, [тезис], so I strongly agree…») + 1 простой пример с цифрой → стабильные 4.5 на всех 3 постах!",
            { k: "disc", at: 3 }, { fresh: true }),
          step("p31-email-chk", "email", "W", 12, "✉️ Контроль вчерашнего · 1 боевой Email (7:00 → подтвердить 4.5!)",
            "Фиксируем весь Writing (Email + Discussion + BaS) на 4.5!",
            { k: "email", at: 1 }, { fresh: true }),
          step("p31-list-conv", "listening", "L", 12, "💬 Проверка нового ETS-Listening · 2 Conversations (перефраз + конкурентные ловушки!)",
            "После v14.26 очевидные совпадения слов убраны — проверяем реальный уровень понимания диалогов на честных вариантах ETS! Цель: ≥ 75–80%.",
            { k: "list_conversations", need: 2 }, { submode: "conversations" }),
          step("p31-list-talks", "listening", "L", 15, "🎧 Проверка нового ETS-Listening · 2 Academic Talks (4 колонки + перефраз!)",
            "Проверяем лекции на обновлённой психометрике ETS: слушай 1 раз через динамики, лови перефразированную суть и причину/пример. Цель: ≥ 2–3/3!",
            { k: "list_talks", need: 2 }, { submode: "talks" }),
          step("p31-list-ann", "listening", "L", 6, "📢 Проверка нового ETS-Listening · 2 Announcements (обновлённые ловушки!)",
            "Быстрая сверка объявлений с близкими вариантами-дистракторами.",
            { k: "list_announcements", need: 2 }, { submode: "announcements" }),
          step("p31-m-lnr", "speaking", "S", 14, "🎤 Поддержка · 2 сета Listen & Repeat",
            "Держим слух и речь свежими (цель: ≥ 22/35).",
            { k: "lnr", need: 2, distinct: true }, { submode: "lnr", fresh: true }),
          step("p31-cards", "vocab", "V", 10, "🃏 Словарь · 25 карточек DuoCards",
            "Лёгкий повтор перед Новым годом!",
            { k: "vocab_rev", need: 25 })
        );
      } else if (slot === "P01") {
        // 01.01 — 🔥 Ударный 4.5-часовой марафон по всем 4 секциям (чередуем каналы: Слух → Голос → Глаза → Письмо в жёстком таймере ETS!)
        deepSteps.push(
          step("p01-list-conv", "listening", "L", 18, "🎧 Волна 1А (свежая голова!) · 3 новых Conversations (проверка после вчерашней усталости!)",
            "Делаем Listening ПЕРВЫМ, пока голова свежая! Слушай 1 раз через динамики: лови цель разговора и развороты «actually / instead / wait». Цель: ≥ 5/6!",
            { k: "list_conversations", need: 3 }, { submode: "conversations" }),
          step("p01-list-talks", "listening", "L", 24, "🎧 Волна 1Б · 3 новых Academic Talks (динамики + 4 колонки · берегись ловушек на 180°!)",
            "Рисуй 4 колонки [Тема | Причина→ | Пример | !However]. Вчера вечером ошибки были из-за перевёртышей («more than» vs «fewer than», «without» vs «needed») — перепроверяй знак! Цель: ≥ 75%.",
            { k: "list_talks", need: 3 }, { submode: "talks" }),
          step("p01-list-ann", "listening", "L", 10, "📢 Волна 1В · 2 новых Announcements (стрелка «Было → Стало»)",
            "Фиксируй новое время/место, исключения и обязательное действие. Цель: 3–4/4 (закрываем сомнения по Listening на 4.5–5.0!).",
            { k: "list_announcements", need: 2 }, { submode: "announcements" }),
          step("p01-lnr-4", "speaking", "S", 32, "🎤 Волна 2А · 4 новых ETS-сета Listen & Repeat (фиксируем прорыв 4.0–4.5: 24–27/35!)",
            "Вчера уже взял 25/35 (4.0) и 27/35 (4.5) на эталонных ETS v15! Цель: #1–#4 на 17+/20 без потерь a/the/-s, на #5–#7 держи 3 смысловых блока без бормотания.",
            { k: "lnr", need: 4, distinct: true }, { submode: "lnr", fresh: true }),
          step("p01-ti-2", "speaking", "S", 24, "🎙 Волна 2Б · 2 новых сета Take an Interview (8 × 45 с → держим 15–16/20!)",
            "Уже стабильные 4.0! Прямой ответ на ОБЕ части вопроса + 1 классическая связка + 1 простой пример с цифрой + короткая точка. Без длинных пауз!",
            { k: "ti", need: 2 }, { submode: "ti", fresh: true }),
          step("p01-walk-20", "speaking", "S", 12, "🎧 Перерыв между волнами · 20 фраз Listen & Repeat в наушниках",
            "Глаза отдыхают 12–15 минут, пока слух закрепляет длинные фразы #4–#7 в спокойном режиме.",
            { k: "lnr_walk", need: 20 }, { submode: "walk" }),
          step("p01-ctw-5", "reading", "R", 28, "📖 Волна 3А · 5 новых Complete the Words (строго 2:30/текст + проверка -s/-ed → 7–8/10!)",
            "Сначала читай фразу до точки, потом считай клетки и проверяй окончания (-s/-ed/-ing). Вчера на калиброванных ETS ты уже брал 7–9/10 — закрепляем стабильность!",
            { k: "read_ctw", need: 5 }, { submode: "ctw" }),
          step("p01-acad-3", "reading", "R", 28, "📘 Волна 3Б · 3 новых Academic Passages (жёсткий темпометр ≤ 55 с/вопрос · 0 пропусков!)",
            "На Arno баллы съели 2 пропуска по таймеру. Держим жёсткий темп и дожимаем все вопросы с запасом 30 секунд. Цель: ≥ 75–80%!",
            { k: "read_academic", need: 3 }, { submode: "academic" }),
          step("p01-daily-2", "reading", "R", 10, "📄 Волна 3В · 2 новых Read in Daily Life (честные дистракторы → 90–100%!)",
            "Быстрая проверка бытовых текстов — забираем максимум без потерь по невнимательности.",
            { k: "read_daily", need: 2 }, { submode: "daily" }),
          step("p01-recheck-conv", "listening", "L", 10, "🔬 Контроль починенного Listening (v129) · 2 новых Conversations (2 разных голоса!)",
            "Теперь диалоги звучат двумя реальными голосами с паузой 450 мс и честными вариантами ETS — проверяем настоящий уровень без аудио-бага! Цель: 3–4/4.",
            { k: "list_conversations", need: 2, base: 3 }, { submode: "conversations" }),
          step("p01-recheck-talks", "listening", "L", 14, "🔬 Контроль починенного Listening (v129) · 2 новых Academic Talks (устная речь + стрелки-пары!)",
            "Перекалиброванные устные лекции ETS без обрыва на робот-голос! Обязательно пиши стрелки-пары [1) X → A | 2) Y → B], чтобы не путать механизмы! Цель: 6–7/8.",
            { k: "list_talks", need: 2, base: 3 }, { submode: "talks" }),
          step("p01-bas-30", "bas", "W", 28, "🧩 Волна 4А · 30 Build a Sentence (3 × 10 строго ≤ 30 с/фразу → с 67% до 85%+!)",
            "Главный быстрый резерв Writing! Следи за порядком слов в прямых vs косвенных вопросах, пассиве и условных. Цель: 8–9/10 в каждом сете.",
            { k: "bas", need: 30 }, { basDeep: true }),
          step("p01-email-2", "email", "W", 24, "✉️ Волна 4Б · 2 боевых Write an Email (СТРОГО В ТАЙМЕРЕ 7:00 · точка в 5:50!)",
            "Главное условие: уложиться в реальные 7:00 без перебора времени! В 5:50 стоп, 70 с чистим опечатки и a/the, раскрываем ВСЕ 3 буллета с конкретикой → 4.0–4.5!",
            { k: "email", at: 2 }, { fresh: true }),
          step("p01-disc-2", "disc", "W", 30, "💬 Волна 4В · 2 боевых Academic Discussion (СТРОГО 10:00 · 115–135 слов · точка в 8:30!)",
            "Не пиши короче 110 слов (вчера пост на 95 слов просел до 3.5)! Твой 1 единый каркас + 1 конкретный пример с цифрой + 90 с вычитки → 4.0–4.5!",
            { k: "disc", at: 2 }, { fresh: true }),
          step("p01-cards", "vocab", "V", 10, "🃏 Финал дня · DuoCards (+30 вечером к твоим утренним 170 → 200 за день!)",
            "Утром ты уже пробил 170 повторений — красава! Вечером перед сном спокойно добей последние 30 карточек.",
            { k: "vocab_rev", need: 200 })
        );
      } else if (slot === "P02") {
        // 02.01 — 🎧🔥 ДЕНЬ ПЕРЕЗАГРУЗКИ LISTENING (Метод 2+2 + Стрелки-пары) + Reading на чистом таймере + точечный Writing/Speaking (~3 ч 40 мин)
        deepSteps.push(
          step("p02-l-hacks", "listening", "L", 15, "⚡ ШАГ 1 (СВЕЖАЯ ГОЛОВА!) · Лайфхаки Listening: Метод «2 + 2» + 8 карточек «Охотник за ловушками»",
            "Пройди все 8 интерактивных карточек в Лайфхаках Listening: отработаешь отсев 2 мусорных вариантов (крайности + Word Salad) и поимку ловушки 180° / Подмены пары!",
            { k: "tips_listening", need: 1 }, { submode: "hacks" }),
          step("p02-l-conv", "listening", "L", 20, "💬 Listening · 4 новых Conversations (2 голоса + стрелка «Было ❌ → Стало ✅» + метод 2+2)",
            "Лови «Wait / Actually / Instead» и проверяй дату/время старта! Цель: ≥ 7/8 (5.0).",
            { k: "list_conversations", need: 4 }, { submode: "conversations" }),
          step("p02-l-talks", "listening", "L", 24, "🎧 Listening · 3 новых Academic Talks (динамики + 4 строчки стрелок-пар + метод 2+2)",
            "НЕ пиши целые слова — только 4 строчки со знаками [+/−] и стрелками! Вчера на свежую голову ты уже взял 3/4 (5.0) — закрепляем стабильные ≥ 9/12!",
            { k: "list_talks", need: 3 }, { submode: "talks" }),
          step("p02-l-ann", "listening", "L", 12, "📢 Listening · 2 новых Announcements (триггеры moved to / except / due to → 4/4!)",
            "Стрелка старое → новое + обведи исключение (except/unless).",
            { k: "list_announcements", need: 2 }, { submode: "announcements" }),
          step("p02-l-choose", "listening", "L", 10, "⚡ Listening · 10 Choose a Response (анти-эхо → 8–9/10!)",
            "Не ведись на повтор слов из вопроса — выбирай живое намерение!",
            { k: "list_choose", need: 10 }, { submode: "choose" }),
          step("p02-r-ctw", "reading", "R", 24, "📖 Reading · 4 новых Complete the Words (2 прохода + проверка -s/-ed → 7–8/10!)",
            "Сначала читай фразу до точки, затем клетки, в конце 20 с проверяй окончания.",
            { k: "read_ctw", need: 4 }, { submode: "ctw" }),
          step("p02-r-acad", "reading", "R", 22, "📘 Reading · 2 новых Academic Passages (чистый таймер 6:00 + метод 2+2 → ≥ 8/10!)",
            "Проверяем реальный уровень на новом спокойном таймере v130 без ложного красного на Q1!",
            { k: "read_academic", need: 2 }, { submode: "academic" }),
          step("p02-w-bas", "bas", "W", 15, "🧩 Writing · 15 Build a Sentence (добиваем «пассив» + держим ≤ 25 с/фразу!)",
            "Вчера ты выдал 8/10 и 9/10 (23/30!), и 4 из 7 промахов были на пассиве (be + V3) — дочищаем его до 90%!",
            { k: "bas", need: 15 }, { basDeep: true }),
          step("p02-w-email", "email", "W", 14, "✉️ Writing · 1 боевой Write an Email (СТРОГО 7:00 · скучные детали · 70 с вычитки!)",
            "Сначала перепроверь вчерашнее письмо (таймаут уже 240 с!), затем напиши 1 свежее: стоп на 5:50, 70 с лови опечатки (internship/deadline/studying) → 4.5–5.0!",
            { k: "email", at: 1 }, { fresh: true }),
          step("p02-w-disc", "disc", "W", 16, "💬 Writing · 1 боевой Academic Discussion (СТРОГО 10:00 · 115–135 слов · точка в 8:30!)",
            "Твой 1 каркас + 1 конкретный пример с цифрой + 90 с вычитки → 4.0–4.5!",
            { k: "disc", at: 1 }, { fresh: true }),
          step("p02-s-lnr", "speaking", "S", 14, "🎤 Speaking (поддержка 4.0–4.5!) · 2 свежих сета Listen & Repeat",
            "Speaking уже идёт с опережением (6 сетов подряд 4.0–4.5!) — спокойно держим ритм и дикцию в тонусе.",
            { k: "lnr", need: 2, distinct: true }, { submode: "lnr", fresh: true }),
          step("p02-s-ti", "speaking", "S", 12, "🎙 Speaking (поддержка 4.0–4.5!) · 1 свежий сет Take an Interview",
            "4 × 45 с без суфлёра — закрепляем уверенный темп.",
            { k: "ti", need: 1 }, { submode: "ti", fresh: true }),
          step("p02-cards", "vocab", "V", 12, "🃏 Словарь · 40 карточек DuoCards",
            "Поддерживаем активную лексику.",
            { k: "vocab_rev", need: 40 }),
          step("p02-equip", "calib", "G", 15, "✓ Техника Home Edition · Equipment Check ПРОЙДЕН без VPN!",
            "Оборудование, камера, микрофон, динамики и чистая сеть без VPN проверены! Осталось только настроить ракурс Pixel как 2-й камеры.", null),
          // === ВОЛНА 2 (Дневной 3-часовой блок · 02.01 · добиваем Email 5:45 + BaS вопросы + закрепляем 4.5–5.5!) ===
          step("p02-w2-bas", "bas", "W", 22, "🧩 Волна 2 · 20 Build a Sentence (добиваем прямые и косвенные вопросы → 17+/20!)",
            "Пассив утром уже 0 ошибок! Осталась 1 тема (5 из 6 промахов): косвенный вопрос («where the library is» БЕЗ does/did) vs прямой («Where does the bus stop?»).",
            { k: "bas", need: 20, base: 20 }, { basDeep: true }),
          step("p02-w2-email", "email", "W", 30, "✉️ Волна 2 · 3 боевых Write an Email (ЖЕЛЕЗНЫЙ СТОП в 5:45 + 75 с вычитки → 4.5–5.0!)",
            "Утром оба письма вылезли за 7:00 (обрыв на «Plea» и опечатки relly/appoointment/kithen). Пиши короче и проще, в 5:45 СТОП — 75 с проверяй все слова из 3 буллетов и опечатки!",
            { k: "email", need: 3, base: 2 }, { fresh: true }),
          step("p02-w2-disc", "disc", "W", 26, "💬 Волна 2 · 2 боевых Academic Discussion (чистим до 4.5–5.0 · строго ≤ 9:45!)",
            "Утром уже 4.5 (132 сл., 9:55)! Убери 3 мелочи: НЕ пиши «In my view, I believe» вместе; НЕ начинай новое предложение с «Because...»; вычитывай forward/factor.",
            { k: "disc", need: 2, base: 1 }, { fresh: true }),
          step("p02-w2-ctw", "reading", "R", 24, "📖 Волна 2 · 4 новых Complete the Words (закрепляем утренние 8–10/10!)",
            "Утром уже 10/10, 8/10, 9/10! Держим правило 2 проходов и проверку окончаний -s/-ed.",
            { k: "read_ctw", need: 4, base: 4 }, { submode: "ctw" }),
          step("p02-w2-acad", "reading", "R", 22, "📘 Волна 2 · 2 новых Academic Passages (метод 2+2 на чистом таймере → 4–5/5!)",
            "На втором тексте утром уже взял 4/5 (5.0) — закрепляем стабильность перед моком 4 января!",
            { k: "read_academic", need: 2, base: 2 }, { submode: "academic" }),
          step("p02-w2-conv", "listening", "L", 10, "💬 Волна 2 · 2 новых Conversations (закрепляем утренние 2/2 = 6.0!)",
            "Стрелка «Было ❌ → Стало ✅» + метод 2+2 → держим 3–4/4.",
            { k: "list_conversations", need: 2, base: 4 }, { submode: "conversations" }),
          step("p02-w2-talks", "listening", "L", 14, "🎧 Волна 2 · 2 новых Academic Talks (закрепляем утренние 10/12 = 5.5!)",
            "4 строчки стрелок-пар + метод 2+2 → держим 6–8/8!",
            { k: "list_talks", need: 2, base: 3 }, { submode: "talks" }),
          step("p02-w2-lnr", "speaking", "S", 14, "🎤 Волна 2 · 2 новых сета Listen & Repeat (усложнённые v15 → держим 24–27/35!)",
            "Фиксируем 10 сетов подряд на 4.0–4.5!",
            { k: "lnr", need: 2, distinct: true, base: 2 }, { submode: "lnr", fresh: true }),
          step("p02-w2-ti", "speaking", "S", 12, "🎙 Волна 2 · 1 боевой сет Take an Interview (4 × 45 с → ровно по теме вопроса!)",
            "Следи за Q1: отвечай ровно на то, что спросили (не съезжай на учёбу, если вопрос про новости/отдых!) → 14–16/20.",
            { k: "ti", need: 1, base: 1 }, { submode: "ti", fresh: true }),
          step("p02-w2-cards", "vocab", "V", 12, "🃏 Финал дня · DuoCards (добиваем до 70 повторений за день!)",
            "Спокойно прокрути остаток карточек перед вечерним отдыхом.",
            { k: "vocab_rev", need: 70 })
        );
      } else if (slot === "P03") {
        // 03.01 — 🔥 3-ВОЛНОВОЙ ДОЖИМ ПЕРЕД ARNO MOCK #2 (4 ч 50 мин · 3 волны с паузами, старт в 10:00 — точное время экзамена!)
        deepSteps.push(
          // ВОЛНА 1 (10:00–12:00 · 115 мин · ПИК МОЗГА = ТОЧНОЕ ВРЕМЯ ЭКЗАМЕНА!)
          step("p03-s-lnr", "speaking", "S", 22, "☀️ Волна 1 (10:00!) · 3 свежих Listen & Repeat (на свежую голову → 25–28/35!)",
            "Тренируем голос ровно в 10:00 — время твоего экзамена 13 января! Береги #1–#4 на 17–19/20 без потерь a/the/-s.",
            { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("p03-s-ti", "speaking", "S", 22, "☀️ Волна 1 · 2 боевых Take an Interview (4 × 45 с · строго по теме → 15–16/20!)",
            "Выходим с граничных 13/20 на уверенный запас 15–16/20 (4.5)! 2 с проверь главный вопрос, 1 пример с цифрой + 1 грамматическая база.",
            { k: "ti", need: 2 }, { submode: "ti", fresh: true }),
          step("p03-w-bas", "bas", "W", 24, "☀️ Волна 1 · 25 Build a Sentence (52% всех твоих ошибок = прямые/косвенные вопросы!)",
            "17 из 33 промахов за 5 дней — ТОЛЬКО вопросы! Прямой: Where does…? / Did you…? | Косвенный: Can you tell me what time it closes? (лишнее does остаётся в банке!). Цель: 21+/25.",
            { k: "bas", need: 25 }, { basDeep: true }),
          step("p03-w-email", "email", "W", 30, "☀️ Волна 1 · 3 боевых Write an Email (ЗАКОН 0:30 → 5:30 СТОП → 1:30 вычитки → 4.5–5.0!)",
            "11 из 13 прошлых писем шли до 7:00 без вычитки! Сегодня строго: 0:30 выпиши 3 главных слова буллетов → к 5:30 закончи 105–115 слов → 90 СЕКУНД чисть опечатки и проверяй все 3 слова!",
            { k: "email", need: 3 }, { fresh: true }),
          // ВОЛНА 2 (14:00–16:00 · 110 мин · ПОСЛЕ ОБЕДА И ПАУЗЫ 1.5–2 Ч!)
          step("p03-r-acad", "reading", "R", 38, "🌤 Волна 2 (14:00) · 4 новых Academic Passages (вопрос → 2 строки в тексте → отсев 2+2 → ≥ 15/20!)",
            "Единственное узкое место Reading (58% при CTW 80% и Daily 100%)! НЕ отвечай по памяти — пальцем находи 2 строки и выкидывай 2 мусорных варианта.",
            { k: "read_academic", need: 4 }, { submode: "academic" }),
          step("p03-r-ctw", "reading", "R", 24, "🌤 Волна 2 · 4 новых Complete the Words (закрепляем вчерашние 8–10/10!)",
            "Правило 2 проходов + 20 с проверка окончаний -s/-ed/-ing → держим 80%+.",
            { k: "read_ctw", need: 4 }, { submode: "ctw" }),
          step("p03-l-conv", "listening", "L", 10, "🌤 Волна 2 · 2 новых Conversations (поддержка твоих 5.0!)",
            "Стрелка Было ❌ → Стало ✅ + метод 2+2 → 3–4/4.",
            { k: "list_conversations", need: 2 }, { submode: "conversations" }),
          step("p03-l-talks", "listening", "L", 22, "🌤 Волна 2 · 3 новых Academic Talks (стрелки-пары + метод 2+2 → ≥ 10/12!)",
            "4 строчки заметок со знаками [+/−] — держим элитный Listening 5.0–5.5!",
            { k: "list_talks", need: 3 }, { submode: "talks" }),
          step("p03-l-ann", "listening", "L", 8, "🌤 Волна 2 · 2 новых Announcements (держим 4/4!)",
            "Триггеры moved to / except / due to → 4/4.",
            { k: "list_announcements", need: 2 }, { submode: "announcements" }),
          // ВОЛНА 3 (17:30–18:45 · 70 мин · ЛЁГКОЕ ЗАКРЕПЛЕНИЕ БЕЗ ПЕРЕГРУЗА!)
          step("p03-w-disc", "disc", "W", 28, "🌙 Волна 3 (17:30) · 2 боевых Academic Discussion (стоп в 8:30 + 90 с чистки → 4.5–5.0!)",
            "Уже 4 из 5 последних на 4.5! Убери опечатки и слабый пример — доводим до стабильных 4.5–5.0.",
            { k: "disc", need: 2 }, { fresh: true }),
          step("p03-w-bas2", "bas", "W", 14, "🌙 Волна 3 · 15 Build a Sentence (вечерний контроль вопросов → 13+/15!)",
            "Закрепляем прямой/косвенный вопрос на автомате (≤ 22 с/фразу).",
            { k: "bas", need: 15, base: 25 }, { basDeep: true }),
          step("p03-walk", "speaking", "S", 14, "🌙 Волна 3 · 20 фраз Listen & Repeat в наушниках (глаза отдыхают!)",
            "Спокойная слуховая память на #5–#7 перед сном.",
            { k: "lnr_walk", need: 20 }, { submode: "walk" }),
          step("p03-m-cards", "vocab", "V", 14, "🃏 Финал до 19:00 · 50 карточек DuoCards + отбой в 22:00!",
            "После 19:00 не грузи мозг — завтра ровно в 10:00 боевой контрольный Arno Mock #2!",
            { k: "vocab_rev", need: 50 })
        );
      } else if (slot === "P04") {
        // 04.01 — 🎯 КОНТРОЛЬНЫЙ НЕЗАВИСИМЫЙ ПРОБНИК #2 (Arno Mock #2 ровно в 10:00 · проверка 4.5 / 4.0+!)
        deepSteps.push(
          step("p04-warm", "speaking", "S", 10, "🎤 09:40 · Разминка перед моком · 1 сет Listen & Repeat (НЕ писать тест спросонья!)",
            "Главный урок Arno #1: 10 минут разминки до старта сразу дают +0.5 в Speaking и Listening!",
            { k: "lnr", need: 1, distinct: true }, { submode: "lnr", fresh: true }),
          step("p04-mock", "calib", "R/L/W/S", 95, "🎯 10:00 · КОНТРОЛЬНЫЙ ПОЛНЫЙ ПРОБНИК #2 (Arno Mock #2 · строго режим Home Edition!)",
            "Динамики (без наушников!), лист в файле + стираемый маркер, строго по таймеру без пауз! Внеси реальные R/L/W/S в «Замеры» и скинь мне отчёт — разберём каждую ошибку и откалибруем 5–8 января!",
            { k: "external_mock", need: 1 }, { type: "external-mock", url: "https://toefltestready.org/" }),
          step("p04-rev", "analytics", "G", 35, "🔍 После обеда · Точный разбор всех ошибок Arno Mock #2 + сравнение с 28.12",
            "Фиксируем прогресс с 28.12 (тогда было R 3.5 / L 4.5 / W 3.0 / S 3.5) и выписываем 3 точечные мишени на 5–8 января!", null),
          step("p04-cards", "vocab", "V", 15, "🃏 Вечер · 40 карточек DuoCards + лёгкий отдых",
            "После полного пробника мозгу нужно восстановление — завтра начинается 4-дневный чемпионский рывок!",
            { k: "vocab_rev", need: 40 })
        );
      } else if (slot === "P05") {
        // 05.01 — ✍️ ДЕНЬ WRITING 4.5–5.0 (главный рычаг SFU · ~4 ч 55 мин в 3 волны!)
        deepSteps.push(
          step("p05-s-lnr", "speaking", "S", 22, "☀️ Волна 1 (10:00) · 3 свежих Listen & Repeat (утренний пик → 25–28/35!)",
            "Поддерживаем Speaking ровно в экзаменационные 10:00.",
            { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("p05-s-ti", "speaking", "S", 22, "☀️ Волна 1 · 2 боевых Take an Interview (держим 15–16/20!)",
            "Чёткая структура 0–5–16–38–43 с + 1 грамматическая база.",
            { k: "ti", need: 2 }, { submode: "ti", fresh: true }),
          step("p05-w-bas1", "bas", "W", 22, "☀️ Волна 1 · 25 Build a Sentence (добиваем вопросы и сложные связки → 22+/25!)",
            "Выходим на стабильные 85–90% при скорости ≤ 22 с/фразу.",
            { k: "bas", need: 25 }, { basDeep: true }),
          step("p05-w-em1", "email", "W", 28, "☀️ Волна 1 · 3 боевых Write an Email (ЗАКОН 5:30 СТОП + 90 с вычитки → 4.5–5.0!)",
            "Цель: минимум 2 из 3 писем на 4.5–5.0 с 0–1 опечаткой и 100% закрытием всех 3 буллетов!",
            { k: "email", need: 3 }, { fresh: true }),
          step("p05-w-disc", "disc", "W", 42, "🌤 Волна 2 (14:00) · 3 боевых Academic Discussion (стоп в 8:30 + 90 с чистки → 4.5–5.0!)",
            "120–140 слов, сильный конкретный механизм/пример, ноль обрывов и опечаток.",
            { k: "disc", need: 3 }, { fresh: true }),
          step("p05-w-em2", "email", "W", 12, "🌤 Волна 2 · +1 контрольный Email (4-й за день · строго ≤ 6:50!)",
            "Контрольное закрепление привычки 5:30 + 90 с проверки.",
            { k: "email", need: 1, base: 3 }, { fresh: true }),
          step("p05-l-talks", "listening", "L", 22, "🌤 Волна 2 · 3 новых Academic Talks (держим 5.0–5.5!)",
            "Стрелки-пары + метод 2+2.",
            { k: "list_talks", need: 3 }, { submode: "talks" }),
          step("p05-r-ctw", "reading", "R", 20, "🌤 Волна 2 · 3 новых Complete the Words (поддержка 80%+)",
            "Тонус Reading без перегруза.",
            { k: "read_ctw", need: 3 }, { submode: "ctw" }),
          step("p05-w-bas2", "bas", "W", 15, "🌙 Волна 3 (17:30) · 15 Build a Sentence (итого 40 за день → 85%+!)",
            "Вечерний спринт на скорость и точность.",
            { k: "bas", need: 15, base: 25 }, { basDeep: true }),
          step("p05-walk", "speaking", "S", 14, "🌙 Волна 3 · 20 фраз Listen & Repeat в наушниках",
            "Слуховая память на #5–#7.",
            { k: "lnr_walk", need: 20 }, { submode: "walk" }),
          step("p05-cards", "vocab", "V", 15, "🃏 Вечер · 50 карточек DuoCards",
            "Закрепляем академический словарь.",
            { k: "vocab_rev", need: 50 })
        );
      } else if (slot === "P06") {
        // 06.01 — 📖 ДЕНЬ READING 4.5–5.0 (Academic Passages 2+2 + CTW 2:30 + Daily · ~4 ч 55 мин в 3 волны!)
        deepSteps.push(
          step("p06-s-lnr", "speaking", "S", 22, "☀️ Волна 1 (10:00) · 3 свежих Listen & Repeat (утренний тонус → 4.5!)",
            "Свежим голосом в 10:00.",
            { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("p06-r-acad1", "reading", "R", 30, "☀️ Волна 1 · 3 новых Academic Passages (вопрос → 2 строки → метод 2+2 → ≥ 12/15!)",
            "Выходим на стабильные 4/5 в каждом тексте без спешки и без гадания по памяти!",
            { k: "read_academic", need: 3 }, { submode: "academic" }),
          step("p06-r-ctw1", "reading", "R", 24, "☀️ Волна 1 · 4 новых Complete the Words (ритм 2:30 → 8–9/10!)",
            "2 прохода + 20 с проверка окончаний -s/-ed.",
            { k: "read_ctw", need: 4 }, { submode: "ctw" }),
          step("p06-r-daily", "reading", "R", 14, "☀️ Волна 1 · 3 новых Read in Daily Life (держим 9/9 = 6.0!)",
            "Быстрые 100% без потерь по невнимательности.",
            { k: "read_daily", need: 3 }, { submode: "daily" }),
          step("p06-r-acad2", "reading", "R", 22, "🌤 Волна 2 (14:00) · +2 новых Academic Passages (итого 5 за день → ≥ 80%!)",
            "Закрепляем безошибочный поиск доказательства в тексте.",
            { k: "read_academic", need: 2, base: 3 }, { submode: "academic" }),
          step("p06-s-ti", "speaking", "S", 22, "🌤 Волна 2 · 2 боевых Take an Interview (держим 15–16/20!)",
            "Спокойная связная речь без длинных пауз.",
            { k: "ti", need: 2 }, { submode: "ti", fresh: true }),
          step("p06-w-email", "email", "W", 20, "🌤 Волна 2 · 2 боевых Write an Email (5:30 стоп + 90 с вычитки → 4.5–5.0!)",
            "Поддерживаем чистую вычитку без опечаток.",
            { k: "email", need: 2 }, { fresh: true }),
          step("p06-l-talks", "listening", "L", 22, "🌤 Волна 2 · 3 новых Academic Talks (стрелки-пары → 5.0–5.5!)",
            "Поддерживаем элитный Listening.",
            { k: "list_talks", need: 3 }, { submode: "talks" }),
          step("p06-w-bas", "bas", "W", 18, "🌙 Волна 3 (17:30) · 20 Build a Sentence (цель: 17+/20!)",
            "Поддержка скорости и порядка слов.",
            { k: "bas", need: 20 }, { basDeep: true }),
          step("p06-r-ctw2", "reading", "R", 12, "🌙 Волна 3 · +2 Complete the Words (итого 6 за день!)",
            "Контрольная точность по клеткам.",
            { k: "read_ctw", need: 2, base: 4 }, { submode: "ctw" }),
          step("p06-cards", "vocab", "V", 15, "🃏 Вечер · 50 карточек DuoCards",
            "Закрепляем словарь.",
            { k: "vocab_rev", need: 50 })
        );
      } else if (slot === "P07") {
        // 07.01 — 🎤 ДЕНЬ SPEAKING 4.5+ (запас прочности над 4.0!) + LISTENING 5.0 (~4 ч 45 мин в 3 волны!)
        deepSteps.push(
          step("p07-s-lnr1", "speaking", "S", 28, "☀️ Волна 1 (10:00) · 4 свежих Listen & Repeat + прослушка и повтор худших #5–#7!",
            "Пробиваем стабильные 26–29/35 (4.5)! После каждого сета слушай ушами #5–#7 и вслух переговаривай 2 слабые фразы.",
            { k: "lnr", need: 4, distinct: true }, { submode: "lnr", fresh: true }),
          step("p07-s-ti1", "speaking", "S", 34, "☀️ Волна 1 · 3 боевых Take an Interview (с прослушкой → пробиваем 15–16/20!)",
            "Главная цель дня: поднять Interview с 13–14/20 до стабильных 15–16/20 (4.5) через 4 грамматические базы + обе части вопроса!",
            { k: "ti", need: 3 }, { submode: "ti", fresh: true }),
          step("p07-l-talks", "listening", "L", 22, "☀️ Волна 1 · 3 новых Academic Talks (стрелки-пары + 2+2 → ≥ 10/12!)",
            "Фиксируем Listening 5.0–5.5.",
            { k: "list_talks", need: 3 }, { submode: "talks" }),
          step("p07-l-ann", "listening", "L", 12, "🌤 Волна 2 (14:00) · 3 новых Announcements (было → стало → 6/6!)",
            "100% на триггерах moved to / except / due to.",
            { k: "list_announcements", need: 3 }, { submode: "announcements" }),
          step("p07-l-choose", "listening", "L", 12, "🌤 Волна 2 · 12 Choose a Response (анти-эхо → 11+/12!)",
            "Быстрая реакция на живое намерение.",
            { k: "list_choose", need: 12 }, { submode: "choose" }),
          step("p07-w-em", "email", "W", 20, "🌤 Волна 2 · 2 боевых Email (5:30 + 90 с вычитки → 4.5–5.0!)",
            "Закрепляем чистый тайминг Writing.",
            { k: "email", need: 2 }, { fresh: true }),
          step("p07-w-disc", "disc", "W", 16, "🌤 Волна 2 · 1 боевой Academic Discussion (≤ 9:45 → 4.5–5.0!)",
            "Поддержка Discussion.",
            { k: "disc", at: 1 }, { fresh: true }),
          step("p07-r-acad", "reading", "R", 22, "🌤 Волна 2 · 2 новых Academic Passages (метод 2+2 → 8+/10!)",
            "Поддерживаем прогресс Reading.",
            { k: "read_academic", need: 2 }, { submode: "academic" }),
          step("p07-s-lnr2", "speaking", "S", 14, "🌙 Волна 3 (17:30) · +2 спокойных Listen & Repeat (итого 6 сетов!)",
            "Контрольный ритм без напряжения.",
            { k: "lnr", need: 2, base: 4, distinct: true }, { submode: "lnr", fresh: true }),
          step("p07-walk", "speaking", "S", 18, "🌙 Волна 3 · 30 фраз Listen & Repeat в наушниках",
            "Глубокое закрепление длинных конструкций #5–#7.",
            { k: "lnr_walk", need: 30 }, { submode: "walk" }),
          step("p07-cards", "vocab", "V", 15, "🃏 Вечер · 50 карточек DuoCards",
            "Повтор словаря.",
            { k: "vocab_rev", need: 50 })
        );
      } else if (slot === "P08") {
        // 08.01 — 🔥 ГЕНЕРАЛЬНЫЙ МИКС ВСЕХ 12 ФОРМАТОВ (репетиция переключения R → L → W → S в 10:00 · ~4 ч 40 мин!)
        deepSteps.push(
          step("p08-r-ctw", "reading", "R", 24, "☀️ 10:00 · Блок R (как на экзамене!) · 4 CTW + темп 2:30",
            "Тренируем реальный порядок секций TOEFL: Reading → Listening → Writing → Speaking!",
            { k: "read_ctw", need: 4 }, { submode: "ctw" }),
          step("p08-r-acad", "reading", "R", 22, "☀️ Блок R · 2 Academic Passages (метод 2+2 → 8+/10)",
            "Ноль пропусков, запас 30 секунд.",
            { k: "read_academic", need: 2 }, { submode: "academic" }),
          step("p08-r-daily", "reading", "R", 10, "☀️ Блок R · 2 Read in Daily Life (6/6)",
            "Быстрый финиш Reading.",
            { k: "read_daily", need: 2 }, { submode: "daily" }),
          step("p08-l-talks", "listening", "L", 22, "☀️ Блок L · 3 Academic Talks + 2 Announcements (динамики + файл)",
            "Сразу переключаемся на Listening без раскачки!",
            { k: "list_talks", need: 3 }, { submode: "talks" }),
          step("p08-l-ann", "listening", "L", 10, "☀️ Блок L · 2 Announcements + 8 Choose (90%+)",
            "Закрываем Listening на 5.0.",
            { k: "list_announcements", need: 2 }, { submode: "announcements" }),
          step("p08-w-bas", "bas", "W", 18, "🌤 Волна 2 (14:00) · Блок W · 20 Build a Sentence (85%+)",
            "Переход в Writing в боевом ритме.",
            { k: "bas", need: 20 }, { basDeep: true }),
          step("p08-w-em", "email", "W", 20, "🌤 Блок W · 2 боевых Email (5:30 + 90 с вычитки → 4.5–5.0)",
            "Чистота, все 3 буллета, 0–1 опечатка.",
            { k: "email", need: 2 }, { fresh: true }),
          step("p08-w-disc", "disc", "W", 26, "🌤 Блок W · 2 боевых Academic Discussion (≤ 9:45 → 4.5–5.0)",
            "Закрепляем стабильные 4.5–5.0 перед завтрашним Пробником #3!",
            { k: "disc", need: 2 }, { fresh: true }),
          step("p08-s-lnr", "speaking", "S", 22, "🌤 Блок S · 3 свежих Listen & Repeat (цель: 25–28/35)",
            "Уверенная дикция даже в конце имитации экзамена.",
            { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("p08-s-ti", "speaking", "S", 22, "🌤 Блок S · 2 боевых Take an Interview (15–16/20)",
            "Полная готовность к завтрашней генеральной репетиции!",
            { k: "ti", need: 2 }, { submode: "ti", fresh: true }),
          step("p08-cards", "vocab", "V", 14, "🃏 Вечер · 40 карточек DuoCards + отбой в 22:00!",
            "Завтра в 10:00 — генеральный независимый Пробник #3!",
            { k: "vocab_rev", need: 40 })
        );
      } else if (slot === "P10") {
        // 10.01 — 🔬 ХИРУРГИЧЕСКАЯ ШЛИФОВКА ОШИБОК ПРОБНИКА #3 (~3 ч 20 мин)
        deepSteps.push(
          step("p10-s-lnr", "speaking", "S", 22, "☀️ 10:00 · 3 свежих Listen & Repeat + повтор худших фраз",
            "Точим чёткость и ритм за 3 дня до экзамена.",
            { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("p10-s-ti", "speaking", "S", 22, "☀️ 2 боевых Take an Interview (прослушка записей → 15–16/20)",
            "Убираем все шероховатости из Пробника #3.",
            { k: "ti", need: 2 }, { submode: "ti", fresh: true }),
          step("p10-w-bas", "bas", "W", 18, "☀️ 20 Build a Sentence (90% точности)",
            "Чистый автомат порядка слов.",
            { k: "bas", need: 20 }, { basDeep: true }),
          step("p10-w-em", "email", "W", 20, "🌤 2 боевых Email (5:30 стоп + 90 с вычитки → 4.5–5.0)",
            "Доводим до 100% безошибочности.",
            { k: "email", need: 2 }, { fresh: true }),
          step("p10-w-disc", "disc", "W", 16, "🌤 1 боевой Academic Discussion (4.5–5.0)",
            "Чистый пост в таймере.",
            { k: "disc", at: 1 }, { fresh: true }),
          step("p10-r-acad", "reading", "R", 24, "🌤 2 Academic Passages + 3 Complete the Words",
            "Контроль точности и темпа Reading.",
            { k: "read_academic", need: 2 }, { submode: "academic" }),
          step("p10-l-talks", "listening", "L", 16, "🌤 2 Academic Talks (стрелки-пары → 5.0)",
            "Поддержка Listening без перегруза.",
            { k: "list_talks", need: 2 }, { submode: "talks" }),
          step("p10-ping", "calib", "G", 5, "📱 30-сек страховка SFU: уточнить у Максимыча и Оскара Соломоновича, будут ли на связи 14–22 янв",
            "Просто 1 сообщение: «14-го скину финальную памятку по SFU, вы будете на связи с 14 по 22 января?» — чтобы после TOEFL с 14-го сразу закрыть обе рекомендации без сюрпризов!", null),
          step("p10-cards", "vocab", "V", 12, "🃏 Вечер · 35 карточек DuoCards",
            "Спокойное завершение дня.",
            { k: "vocab_rev", need: 35 })
        );
      } else if (slot === "SW") {
        // 02.01 / 08.01 / 10.01 — Двойной день «Speaking (с прослушкой!) + Боевой Writing» (~3 ч 55 мин, без 6-часового перегруза)
        deepSteps.push(
          step("sw-lnr1", "speaking", "S", 28, "🎤 Утро · Listen & Repeat (3 новых сета + прослушка и повтор худших фраз)",
            "Свежей головой через динамики! После каждого сета обязательно прослушай свои записи на #5–#7 (проверь разборчивость и окончания) и вслух переговори 2 слабые фразы.",
            { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("sw-ti1", "speaking", "S", 32, "🎙 Утро · Take an Interview (3 новых сета БЕЗ суфлёра + прослушка)",
            "Чёткий прямой ответ на обе части вопроса + 1 конкретный пример из жизни без длинных пауз. Перезапиши 1 самый слабый ответ после прослушки!",
            { k: "ti", need: 3 }, { submode: "ti", fresh: true }),
          step("sw-ctw", "reading", "R", 20, "📖 Пауза для голоса · Reading Complete the Words (4 свежих текста)",
            "Поддерживаем сырую точность по клеткам и окончаниям (-s/-ed), пока связки отдыхают.",
            { k: "read_ctw", need: 4 }, { submode: "ctw" }),
          step("sw-talks", "listening", "L", 22, "🎧 Пауза для голоса · Listening Academic Talks (3 лекции · 1 прослушивание)",
            "Через динамики ноутбука + 4 колонки на маркерном файле [Тема | Причина | Пример | !However].",
            { k: "list_talks", need: 3 }, { submode: "talks" }),
          step("sw-lnr2", "speaking", "S", 16, "🎤 Днём · Listen & Repeat (+2 новых сета · закрепление после паузы)",
            "Фокус на точной передаче смысла и разборчивости, без бормотания.",
            { k: "lnr", need: 2, base: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("sw-bas", "bas", "W", 22, "🧩 Вечер · Writing · Build a Sentence (25 адаптивных · проверка по контексту)",
            "Следи за порядком слов в косвенных вопросах, пассиве и согласовании с учётом исходной реплики.",
            { k: "bas", need: 25 }, { basDeep: true }),
          step("sw-email", "email", "W", 15, "✉️ Вечер · Боевой Write an Email (7:00 + 60 с проверки подпунктов)",
            "Проверь по тексту каждый подвопрос задания (время, условия, конкретная просьба) — вежливый текст с пропущенным подпунктом теряет баллы!",
            { k: "email", at: 1 }, { fresh: true }),
          step("sw-disc", "disc", "W", 18, "💬 Вечер · Боевой Academic Discussion (точка на 8:30 + 90 с чистки)",
            "Развивай главный аргумент конкретным примером — глубина мысли важнее количества шаблонных связок.",
            { k: "disc", at: 1 }, { fresh: true }),
          step("sw-cards", "vocab", "V", 18, "🃏 Вечер · Двусторонние карточки EN ⇄ RU (40 огоньков)",
            "20 EN→RU + 20 RU→EN по формуле DuoCards + SM-2.",
            { k: "vocab_rev", need: 40 }),
          step("sw-walk", "speaking", "S", 18, "🎧 В дороге / перед сном · В наушниках (+20 фраз: #5–#7 или 4/3/2)",
            "Закрепляем слуховую память без нагрузки на голос.",
            { k: "lnr_walk", need: 20 }, { submode: "walk" })
        );
      } else if (slot === "RL") {
        // 03.01 / 11.01 — День «Speaking №1 + Reading & Listening + Writing» (~3 ч 55 мин)
        deepSteps.push(
          step("rl-lnr", "speaking", "S", 25, "🎤 Старт дня (свежая голова!) · Listen & Repeat (3 новых сета + прослушка)",
            "Через динамики: чёткость коротких #1–#4, чанкинг #5–#7, обязательная прослушка сомнительных записей.",
            { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("rl-ti", "speaking", "S", 30, "🎙 Старт дня · Take an Interview (3 новых сета БЕЗ суфлёра)",
            "Развёрнутый ответ на обе части вопроса + конкретный пример; прослушай и переговори 1 слабый ответ.",
            { k: "ti", need: 3 }, { submode: "ti", fresh: true }),
          step("rl-ctw", "reading", "R", 30, "📖 Reading · Complete the Words (6 новых текстов · правило 2 проходов)",
            "Сначала контекст предложения до точки, потом служебные слова/окончания, потом корни по клеткам.",
            { k: "read_ctw", need: 6 }, { submode: "ctw" }),
          step("rl-acad", "reading", "R", 24, "📘 Reading · Academic Passages (3 новых текста · 5:30 таймер)",
            "Разбирай близкие дистракторы: отличая точную причину от следствия и области действия.",
            { k: "read_academic", need: 3 }, { submode: "academic" }),
          step("rl-talks", "listening", "L", 30, "🎧 Listening · Academic Talks (4 новых лекции · 1 прослушивание + 4 колонки)",
            "Динамики + маркерный файл [Тема | Причина | Пример | !However].",
            { k: "list_talks", need: 4 }, { submode: "talks" }),
          step("rl-ann", "listening", "L", 15, "📢 Listening · Announcements (3 новых объявления · Было → Стало)",
            "Фиксируем изменения, время/место и исключения.",
            { k: "list_announcements", need: 3 }, { submode: "announcements" }),
          step("rl-email", "email", "W", 15, "✉️ Вечер · Write an Email (7:00 + 60 с проверки подпунктов)",
            "Проверь раскрытие КАЖДОГО подпункта задания конкретикой + 0 опечаток.",
            { k: "email", at: 1 }, { fresh: true }),
          step("rl-disc", "disc", "W", 18, "💬 Вечер · Academic Discussion (10:00 · точка 8:30 + 90 с чистки)",
            "Чёткая позиция + развитие довода конкретным примером + чистый язык.",
            { k: "disc", at: 1 }, { fresh: true }),
          step("rl-cards", "vocab", "V", 18, "🃏 Вечер · Карточки EN ⇄ RU (40 огоньков)",
            "Закрепление слов в обе стороны.",
            { k: "vocab_rev", need: 40 }),
          step("rl-walk", "speaking", "S", 18, "🎧 В наушниках (+20 фраз · #5–#7 или 4/3/2)",
            "Вечерняя слуховая память.",
            { k: "lnr_walk", need: 20 }, { submode: "walk" })
        );
      } else if (slot === "M3") {
        // 27.12 — День полного сквозного Пробника №3 Home Edition (~2 ч 58 мин: 90-мин экзамен + глубокий разбор ошибок и прослушка аудио + закрепление)
        deepSteps.push(
          step("m3-warm", "speaking", "S", 10, "🎧 Утренняя разминка · В наушниках (15 фраз LnR) — потом СНЯТЬ наушники!",
            "Короткий разогрев слуха и артикуляции до пробника. Сам Пробник №3 пишем строго через динамики + маркерный файл, как на Home Edition!",
            { k: "lnr_walk", need: 15 }, { submode: "walk" }),
          step("m3-full", "tests", "R/L/W/S", 90, "🔥 Сквозной Пробник №3 Home Edition (4 секции подряд БЕЗ перерыва · ~90 мин)",
            "Обновлён по аудиту Codex (v14.0): случайный A/B/C/D, сбалансированные длины, C-Test 85 сл., 49 живых MP3, Lower M2 = 7 мин! Прогресс считается 0→4 секций автоматически (если нужно пройти по отдельным секциям — они в «Тесты»).",
            { k: "sec_mock_all", mid: "diag_20261227_c" }, { fullHome: "diag_20261227_c" }),
          step("m3-rev", "analytics", "G", 30, "✓ Разбор ошибок Пробника №3 + прослушка записей Speaking",
            "Пробник #3 полностью проверен Qwen + Whisper, ошибки разобраны (зачтено автоматически после старта дожима LnR).",
            { k: "lnr", need: 1, base: 1 }),
          step("m3-lnr", "speaking", "S", 15, "🎤 Дожим после разбора · 2 свежих сета Listen & Repeat (исправляем ошибки из пробника)",
            "Отрабатываем именно то, что просело в Пробнике №3, без перегруза.",
            { k: "lnr", need: 2, base: 1, distinct: true }, { submode: "lnr", fresh: true }),
          step("m3-cards", "vocab", "V", 18, "🃏 Вечер · Двусторонние карточки EN ⇄ RU (40 огоньков: 20 EN→RU + 20 RU→EN)",
            "Спокойное закрепление активного словаря в обе стороны (DuoCards + SM-2).",
            { k: "vocab_rev", need: 40 }),
          step("m3-walk", "speaking", "S", 15, "🎧 В дороге / перед сном · В наушниках (+20 фраз: #5–#7 или 4/3/2)",
            "Слуховая память без нагрузки на голос.",
            { k: "lnr_walk", need: 20, base: 15 }, { submode: "walk" }),
          // === ВЕЧЕРНИЙ ДОЖИМ 27.12 (~60 мин: Фразы в контексте и примеры + 2 LnR + 2 Interview + 15 BaS) ===
          step("m3-eve-ctx", "speaking", "S", 15, "🧩 Вечер #1 (новое!) · Фразы в контексте и сборка примеров (6 заданий)",
            "3 живых режима: вставь связку в реальный ответ (разбор ловушек) → отличи «воду» 2/5 от примера 5/5 и собери свой пример с деталями → 20-сек спринт вслух с обязательной фразой! Делай ПЕРВЫМ, чтобы сразу перенести фразы в Interview.",
            { k: "phrase_context", need: 6 }, { submode: "context" }),
          step("m3-eve-lnr", "speaking", "S", 13, "🎤 Вечер #2 · Listen & Repeat (+2 новых сета · закрепляем 22–24/35!)",
            "Сегодня ты уже выдал серию 22, 20, 21/35! Цель этих 2 сетов: удержать #1–#4 на 16+/20 (дотянуть #4 с 2 до 4!) и пробить 23+/35.",
            { k: "lnr", need: 2, base: 4, distinct: true }, { submode: "lnr", fresh: true }),
          step("m3-eve-ti", "speaking", "S", 20, "🎙 Вечер #3 · Take an Interview (+2 новых сета · применяем фразы и примеры из Шага #1!)",
            "Закрепляем сегодняшние 13/20 → 14/20! В каждом ответе используй связку примера из Шага #1 («Just last month, for example…» / «A good case in point is…») + 1 конкретную цифру/деталь.",
            { k: "ti", need: 2, base: 1 }, { submode: "ti", fresh: true }),
          step("m3-eve-bas", "bas", "W", 12, "🧩 Вечер #4 (голос отдыхает) · Build a Sentence (+15 адаптивных предложений)",
            "Спокойный финал вечера: 15 свежих предложений по слабым грамматическим тегам (косвенные вопросы и перфект). Цель: ≥ 80–90%!",
            { k: "bas", need: 15, base: 10 }, { basDeep: true })
        );
      } else if (slot === "S3") {
        // 26.12 — Полноценный 5–6-часовой день с приоритетом Speaking №1 (3 волны, 2.5 часа!) + сохраняем сделанное утром как ✓!
        deepSteps.push(
          step("s3-am-ctw", "reading", "R", 40, "✓ Утро · Complete the Words (8 текстов)",
            "Утренний блок уже засчитан (8/8 текстов)! Дальше C-Test сегодня не гоним — переходим к главному: 3 волны Speaking и новые тексты v12 без повторов.",
            { k: "read_ctw", need: 8 }, { submode: "ctw" }),
          step("s3-am-walk", "speaking", "S", 20, "✓ Утро · 🎧 В наушниках · Разминка Listen & Repeat (30+ фраз)",
            "Утренняя сессия в наушниках уже закрыта (54 фразы ✓)! Это разогрело слух перед боевыми сетами с микрофоном.",
            { k: "lnr_walk", need: 30 }, { submode: "walk" }),
          step("s3-w1-lnr", "speaking", "S", 28, "🎤 Волна 1А (ПРИОРИТЕТ #1) · Listen & Repeat (4 НОВЫХ сета v12)",
            "Без наушников (динамики ноутбука)! Короткие #1–#4 — БЕЗ маркера (синхронный шёпот, цель 17+/20), длинные #5–#7 — 3 чанка на файле. В банке 18 свежих сетов без повторов! Цель: ≥ 23/35 (4.0/6).",
            { k: "lnr", need: 4, distinct: true }, { submode: "lnr", fresh: true }),
          step("s3-w1-ti", "speaking", "S", 40, "🎙 Волна 1Б (главный рычаг!) · Take an Interview (4 НОВЫХ сета × 45 с)",
            "16 свежих тем v12 без повторов! Держи 4 блока: прямой выбор за 5 с → 1 причина → 1 простой бытовой пример → 2-я часть вопроса. Цель: вывести с 3.0 на стабильные 14–15/20 (4.0/6)!",
            { k: "ti", need: 4 }, { submode: "ti", fresh: true }),
          step("s3-acad", "reading", "R", 35, "📘 Пауза для голоса · Reading Academic Passages (4 НОВЫХ текста v12)",
            "Банк расширен с 6 до 24 текстов — 18 абсолютно новых академических статей без единого повтора! Таймер 5:30, незнакомые слова кликай в Словарь. Цель: ≥ 75% (4.5/6).",
            { k: "read_academic", need: 4 }, { submode: "academic" }),
          step("s3-w2-lnr", "speaking", "S", 28, "🎤 Волна 2А · Listen & Repeat (ещё 4 НОВЫХ сета v12)",
            "После паузы голос свежий! Сразу разбирай красные пропуски в «Оригинал vs Как ты повторил» и вслух переговаривай 2 худшие фразы. Цель: пробить 24+/35!",
            { k: "lnr", need: 4, base: 4, distinct: true }, { submode: "lnr", fresh: true }),
          step("s3-w2-ti", "speaking", "S", 30, "🎙 Волна 2Б · Take an Interview (ещё 3 НОВЫХ сета × 45 с · БЕЗ суфлёра)",
            "Выключи телесуфлёр и работай по своим 14 фразам на автопилоте! Короткие законченные фразы без пауз — темп 120+ сл/мин. Цель: ≥ 14/20!",
            { k: "ti", need: 3, base: 4 }, { submode: "ti", fresh: true }),
          step("s3-talks", "listening", "L", 32, "🎧 Пауза для голоса · Listening Academic Talks (4 НОВЫХ лекции v12)",
            "Банк расширен с 8 до 24 лекций — 16 абсолютно новых! Через динамики + 4 колонки на маркерном файле [Тема | Причина→ | Пример | !However]. Цель: ≥ 75% → Listening 4.5–5.0!",
            { k: "list_talks", need: 4 }, { submode: "talks" }),
          step("s3-ann", "listening", "L", 15, "📢 Listening · Announcements (3 НОВЫХ объявления v12)",
            "15 свежих кампусных объявлений без повторов: схема «Было → Стало», дата/время и исключения. Цель: ≥ 85%!",
            { k: "list_announcements", need: 3 }, { submode: "announcements" }),
          step("s3-bas", "bas", "W", 20, "🧩 Вечер · Writing · Build a Sentence (25 адаптивных заданий)",
            "Когда голос отдыхает вечером, добиваем слабые грамматические теги на скорости ≤ 35 с/вопрос. Цель: ≥ 80%!",
            { k: "bas", need: 25 }, { basDeep: true }),
          step("s3-email", "email", "W", 15, "✉️ Вечер · Write an Email (1 новое письмо · 7:00 + 60 с чистки + AI)",
            "Все 3 пункта с конкретикой, стоп на 6:00 и вычитка артиклей/опечаток. Цель: ≥ 4/5 (4.5/6)!",
            { k: "email", at: 1 }, { fresh: true }),
          step("s3-disc", "disc", "W", 18, "💬 Вечер · Academic Discussion (1 новый пост · 10:00 + 90 с чистки + AI)",
            "Чёткий тезис + реакция на студента по имени + конкретный пример + точка ровно на 8:30. Цель: ≥ 4/5 (4.5/6)!",
            { k: "disc", at: 1 }, { fresh: true }),
          step("s3-w3-walk", "speaking", "S", 20, "🎧 Волна 3 (вечер/прогулка) · В наушниках: 4/3/2 Интервью + Чанкинг #5–#7 (+20 фраз)",
            "Переключи режим на «🎙 4/3/2 Интервью» или «🧩 #5–#7» в плеере на телефоне/ноуте — закрепляем беглость перед сном без усталости!",
            { k: "lnr_walk", need: 20, base: 54 }, { submode: "walk" }),
          step("s3-cards", "vocab", "V", 15, "🃏 Перед сном · 40 свайпов слов в DuoCards (Карточки)",
            "Закрепи академические слова из сегодняшних текстов Academic Passages и лекций перед сном.",
            { k: "vocab_rev", need: 40 })
        );
      } else if (slot === "S1") {
        deepSteps.push(
          step("s1-pb", "phrases", "S", 20, "🏆 Разбор эталонов Speaking 6.0 + тактика 4 блоков (Playbook)",
            "Прослушай живые эталоны на 6.0, обрати внимание на ритм (120 сл/мин), переходы и закрытие обеих частей вопроса.",
            { k: "playbook_speaking", need: 1 }, { anchorCat: "speaking", anchorMode: "playbook" }),
          step("s1-cards", "cards", "S", 15, "🃏 Карточки SRS: 14 главных фраз Speaking (4 блока по памяти)",
            "Прогони 14 универсальных фраз (Intro · Main Reason · Example · Conclusion) вслух — зачтётся автоматически от 6+ карточек!",
            { k: "phrase_cards", need: 6 }, { cardsGroup: "core14" }),
          step("s1-lnr-v2", "speaking", "S", 25, "🎤 Listen & Repeat · 4 свежих сета по новой ETS-шкале (#1–#4 шепот / #5–#7 буквы!)",
            "Перезамер по честной шкале ETS 2026! Без наушников (динамики ноутбука): на #1–#4 НЕ пиши — тихо шепчи синхронно (Shadow Whispering), на #5–#7 чиркай первые буквы 4–6 ключевых слов + цифры. Цель: ≥ 23/35 (4.0/6)!",
            { k: "lnr", need: 4, distinct: true, base: 1 }, { submode: "lnr", fresh: true }),
          step("s1-ti-v2", "speaking", "S", 30, "🎙 Take an Interview · 3 свежих сета (12 × 45 с · конструктор 4 блоков)",
            "1-й сет с телесуфлёром, 2-й и 3-й — ВЫКЛЮЧИ суфлёр и работай по своим 14 фразам (4 блока). Прямой выбор в первые 6 с! Цель: ≥ 13/20 (3.5–4.0) и 110+ wpm!",
            { k: "ti", need: 3, base: 1 }, { submode: "ti", fresh: true }),
          step("s1-ctw", "reading", "R", 24, "🎯 Переключение (голос отдыхает) · Reading C-Test (4 свежих текста · 60% веса Reading!)",
            "После Speaking не сажаем связки — сразу бьём в красную дыру №2: считай штрихи _, проверяй окончания -s/-ed (0 частичных баллов). Цель: ≥ 70%!",
            { k: "read_ctw", need: 4 }, { submode: "ctw" }),
          step("s1-walk", "walk", "L", 12, "🎧 В пути · 2 эпизода носителей (удобно с телефона в дороге!)",
            "Проговаривай ключевые фразы вполголоса (shadowing) в наушниках.",
            { k: "walk", need: 2 }),
          step("s1-eve-lnr", "speaking", "S", 20, "🔥 Вечерний спринт #1 · Listen & Repeat (3 новых сета · правильная лесенка 5→16 слов!)",
            "В v8.2 теперь под каждым сетом сразу видно «Оригинал vs Как ты повторил» с красной подсветкой пропусков, а длины идут строго по нарастающей. Цель: пробить ≥ 23/35 (4.0/6)!",
            { k: "lnr", need: 3, distinct: true, base: 6 }, { submode: "lnr", fresh: true }),
          step("s1-eve-ti", "speaking", "S", 20, "🔥 Вечерний спринт #2 · Take an Interview (2 новых сета по темам TOEFL 2026)",
            "Сразу проверяй «Вопрос + Твой ответ» под блоком! Q1 — описание («In my everyday routine…», НЕ «lean toward»!), Q2–Q4 — чёткий выбор + 4 блока на 120+ wpm. Цель: ≥ 13/20 (3.5–4.0/6).",
            { k: "ti", need: 2, base: 5 }, { submode: "ti", fresh: true }),
          step("s1-eve-ctw", "reading", "R", 24, "🔥 Вечерний спринт #3 · Reading C-Test (4 новых текста · правило 2 проходов!)",
            "Голос отдыхает! Сначала дочитай предложение целиком до точки → закрой служебные слова (because/unlike/only/in/of/along) → потом корни по клеткам. Цель: ≥ 7/10 (4.5/6) на 3 из 4!",
            { k: "read_ctw", need: 4, base: 6 }, { submode: "ctw" }),
          step("s1-eve-talks", "listening", "L", 22, "🔥 Вечерний спринт #4 · Listening Academic Talks (3 лекции · 4 колонки на доске)",
            "Закрываем единственное слабое место в Listening: слушай через динамики (без наушников), фиксируй [Тема | Причина | Пример | !However]. Цель: ≥ 75% (4.5+).",
            { k: "list_talks", need: 3, base: 2 }, { submode: "talks" }),
          step("s1-eve-cards", "vocab", "V", 15, "🔥 Финал перед сном · 30+ свайпов в TOEFL Cards (на Pixel или ноуте, без лимита!)",
            "Все твои 234 слова из DuoCards (Учить/Пройдено/Выучено) + 83 слова с ноута уже объединены и синхронизированы. 30 свайпов перед сном закрепят лексику за ночь!",
            { k: "vocab_rev", need: 30, base: 10 })
        );
      } else if (slot === "S2") {
        // 25.12 — 4-часовая фокусная программа по биоритмам (свежая голова: Speaking → Reading → Listening → вечер: Writing + TOEFL Cards)
        deepSteps.push(
          step("s2-lnr-am", "speaking", "S", 25, "🎤 Блок 1А (свежая голова!) · Listen & Repeat (4 сета · лесенка 5→16 слов)",
            "Делай ПЕРВЫМ, пока память свежая! Без наушников. После каждого сета смотри красные пропуски в «Оригинал vs Как ты повторил» и проговори вслух 2 худшие фразы. Цель: пробить ≥ 23/35 (4.0/6)!",
            { k: "lnr", need: 4, distinct: true }, { submode: "lnr", fresh: true }),
          step("s2-ti-am", "speaking", "S", 30, "🎙 Блок 1Б · Take an Interview (3 сета × 45 с · БЕЗ суфлёра · темы 2026)",
            "Держи темп 120+ wpm! На описательный Q1 — «In my everyday routine…», на Q2–Q4 — прямой выбор + причина + пример + 2-я часть вопроса. Разбирай «Вопрос + Твой ответ» после каждого сета. Цель: ≥ 13–14/20 (3.5–4.0/6).",
            { k: "ti", need: 3 }, { submode: "ti", fresh: true }),
          step("s2-ctw", "reading", "R", 30, "📖 Блок 2А (голос отдыхает) · Reading C-Test (5 текстов · правило 2 проходов!)",
            "Сначала дочитай предложение до точки → закрой служебные слова (because/unlike/only/in/of/along) → потом корни по клеткам. Цель: ≥ 7/10 (4.5/6) в среднем!",
            { k: "read_ctw", need: 5 }, { submode: "ctw" }),
          step("s2-acad", "reading", "R", 25, "📘 Блок 2Б · Academic Passages (2 текста в таймере 5:30 + клик слов в Словарь)",
            "Все незнакомые академические слова кликай прямо в тексте — они автоматически улетят в TOEFL Cards на Pixel.",
            { k: "read_academic", need: 2 }, { submode: "academic" }),
          step("s2-talks", "listening", "L", 35, "🎧 Блок 3А (после перерыва!) · Listening Academic Talks (4 лекции · 4 колонки)",
            "Через динамики ноутбука (без наушников!) с маркерной доской/файлом: [Тема | Причина → | Пример | !However]. Цель: ≥ 70–75% (4.0–4.5/6)!",
            { k: "list_talks", need: 4 }, { submode: "talks" }),
          step("s2-ann", "listening", "L", 15, "📢 Блок 3Б · Listening Announcements (2 объявления кампуса)",
            "Фиксируй на доске: что изменилось, дату/время, куда идти и исключение (но/однако). Цель: ≥ 80%.",
            { k: "list_announcements", need: 2 }, { submode: "announcements" }),
          step("s2-bas", "bas", "W", 20, "🧩 Блок 4А (вечер) · Build a Sentence (15 адаптивных заданий на слабые теги)",
            "Вечером, когда уши и голос устали, Writing идёт отлично! Цель: ≥ 80% (12+/15).",
            { k: "bas", need: 15 }, { basDeep: true }),
          step("s2-email", "email", "W", 15, "✉️ Блок 4Б · Write an Email (7:00 строго + 60 с вычитка + AI Qwen)",
            "Раскрой все 3 пункта с конкретикой, проверь опечатки на 6:00 и сравни с эталоном 6.0. Цель: ≥ 4/5 (4.5–5.0/6).",
            { k: "email", at: 1 }, { fresh: true }),
          step("s2-disc", "disc", "W", 20, "💬 Блок 4В · Academic Discussion (10:00 · точка в 8:30 + 90 с чистки + AI)",
            "Чёткий тезис + реакция на студента + пример из жизни + точка ровно на 8:30! Цель: ≥ 4/5 (4.5–5.0/6).",
            { k: "disc", at: 1 }, { fresh: true }),
          step("s2-cards", "vocab", "V", 20, "🔥 Блок 5 (перед сном / в дороге) · 60 свайпов в TOEFL Cards + колода «Кампус»",
            "Добавь в TOEFL Cards на Pixel колоду «🏛 Кампус и быт» (55 слов — закроет kiosk/receipt/syllabus/stipend в Listen & Repeat!) и прогони 45 свайпов + 15 слов в режиме C-Test.",
            { k: "vocab_rev", need: 60 }),
          // === ВЕЧЕРНИЙ МАРАФОН 25.12 (финальная тактика: L 5.0 · R 4.5 · W 4.5 · S 4.0 = TI 14–15/20 + LnR 22–24/35) ===
          step("s2-eve-spk-hacks", "speaking", "S", 10, "🌙 Вечер #0 · ⚡ Топ-20 конструкций Speaking (LnR + Interview · прослушай 🔊)",
            "Прогони вслух 10 самых популярных каркасов Listen & Repeat и 10 связок Take an Interview прямо в «Speaking → Лайфхаки» перед практикой!",
            { k: "tips_speaking", need: 1 }, { submode: "hacks" }),
          step("s2-eve-ti", "speaking", "S", 40, "🌙 Вечер #1 (главный рычаг!) · Take an Interview (+3 сета × 45 с)",
            "Самый быстрый путь к Speaking 4.0: выводим Interview с 11/20 на 14–15/20! Правило: короткие законченные фразы (8–14 сл.), 1 причина + 1 простой бытовой/учебный пример (БЕЗ политики и философии!), закрой 2-ю часть вопроса. После каждого сета проговори худший ответ заново!",
            { k: "ti", need: 3, base: 3 }, { submode: "ti", fresh: true }),
          step("s2-eve-lnr", "speaking", "S", 40, "🌙 Вечер #2 · Listen & Repeat (+4 сета · #1–#4 БЕЗ МАРКЕРА → 17/20!)",
            "Клад баллов — короткие #1–#4: НЕ бери маркер, смотри в подсвеченную зону, тихо шепчи синхронно, береги a/the, предлоги и -s/-ed (цель 5+4+4+4 = 17/20!). На #5–#7: 4–5 первых букв на файл, НИКАКОГО бормотания — забыл слово, выброси/замени синонимом и чётко закончи цельное предложение! Цель: 21–24/35.",
            { k: "lnr", need: 4, distinct: true, base: 9 }, { submode: "lnr", fresh: true }),
          step("s2-eve-ctw", "reading", "R", 35, "🌙 Вечер #3 (голос отдыхает) · Reading C-Test (+5 текстов v9.2 → R 4.5!)",
            "Daily (5.0) и Academic (75%) уже в норме — бьём 100% в единственную преграду до Reading 4.5! В v9.2 тексты строго уровня B1–B2 как в ETS. Цель: стабильные 7–8/10 (4.5–5.0)!",
            { k: "read_ctw", need: 5, base: 5 }, { submode: "ctw" }),
          step("s2-eve-talks", "listening", "L", 22, "🌙 Вечер #4А (козырь L → 5.0!) · Listening Academic Talks (+3 лекции)",
            "С Listening 5.0 для Overall 4.5 хватит даже трёх 4.0! Слушай через динамики + 4 колонки на листе в прозрачном файле с маркером. Цель: закрепить ≥ 75–80% (5.0/6)!",
            { k: "list_talks", need: 3, base: 4 }, { submode: "talks" }),
          step("s2-eve-ann", "listening", "L", 10, "🌙 Вечер #4Б · Listening Announcements (+2 объявления · Было → Стало)",
            "Быстрый добив Listening до 5.0: фиксируй маркером что изменилось, дату/время и исключения. Цель: 100% (2/2)!",
            { k: "list_announcements", need: 2, base: 2 }, { submode: "announcements" }),
          step("s2-eve-bas", "bas", "W", 30, "🌙 Вечер #5 · Writing · Build a Sentence (+30 официальных ETS v9.2)",
            "3 сета на 70 официальных ETS-заданиях и коротких вопросах. Поднимаем с 50% до стабильных 8–9/10 (4.5–5.0) быстрее 35 с/пункт!",
            { k: "bas", need: 30, base: 20 }, { basDeep: true }),
          step("s2-eve-email", "email", "W", 15, "🌙 Вечер #6А · Writing · Боевой Email #2 (7:00 + 60 с чистки + быстрый AI)",
            "Раскрой все 3 пункта конкретно (не общими фразами!), на 6:00 стоп и 60 с вычищай опечатки и артикли a/an/the. Цель: ≥ 3.5–4.0/5 (4.5–5.0/6)!",
            { k: "email", at: 2 }, { fresh: true }),
          step("s2-eve-disc", "disc", "W", 20, "🌙 Вечер #6Б · Writing · Боевой Discussion #2 (10:00 + 90 с чистки + AI)",
            "На СВОЮ позицию напиши минимум 2–3 содержательных предложения (не только филлеры!), точку поставь на 8:30 и 90 с чисти опечатки и артикли! Цель: ≥ 3.5–4.0/5 (4.5–5.0/6).",
            { k: "disc", at: 2 }, { fresh: true }),
          step("s2-eve-cards", "cards", "S", 10, "🌙 Вечер #7 (перед сном) · 🃏 Карточки: Топ-10 LnR + Топ-10 Interview (10+ шт.)",
            "Закрепи в памяти 10 самых популярных каркасов Listen & Repeat и 10 связок Interview прямо в Карточках с озвучкой носителя!",
            { k: "phrase_cards", group: "top20", need: 10 }, { cardsGroup: "lnr_top10" })
        );
      } else if (main === "R") {
        deepSteps.push(
          step("deep-ctw", "reading", "R", 48, "🎯 Deep Drill · Complete the Words (8 текстов = 80 пропусков · ~6 мин/текст)",
            "Никакого Daily Life (у тебя там уже 5.0)! Бьём строго в C-Test: считай штрихи _, проверяй -s/-ed (0 частичных баллов!). Цель: ≥ 70% → Hard Module 2!",
            { k: "read_ctw", need: 8 }, { submode: "ctw" }),
          step("deep-acad", "reading", "R", 38, "📖 Deep Drill · Academic Passages (4 текста в таймере 5:30 + словарь C1)",
            "4 академических отрывка подряд; все незнакомые академические слова сразу кликай в «🔖 Словарь».",
            { k: "read_academic", need: 4 }, { submode: "academic" })
        );
      } else if (main === "W") {
        deepSteps.push(
          step("deep-bas", "bas", "W", 45, "🎯 Deep Drill · Build a Sentence (40 заданий · ~1 мин/шт · 5 слабых тегов до 80%+)",
            "Добиваем пассив, инфинитив/герундий, условные, перфект и согласование — поднимаем с 4/10 до стабильных 8/10!",
            { k: "bas", need: 40 }, { basDeep: true }),
          step("deep-dc", "disc", "W", 45, "✍️ Deep Drill · Academic Discussion (3 поста по 10:00 · точка в 8:30!)",
            "Жёсткое правило: 1 чёткая позиция, точка ровно на 8:30 и 90 с чистки русизмов/опечаток (никаких обрывов!). Цель: 3.5–4/5.",
            { k: "disc", at: 3 }, { fresh: true }),
          step("deep-em", "email", "W", 24, "✍️ Deep Drill · Write an Email (2 письма по 7:00 · точка в 5:45!)",
            "Все 3 подпункта (включая конкретное оборудование/время!), деловой тон и 75 с вычитки опечаток. Цель: 4/5.",
            { k: "email", at: 2 }, { fresh: true })
        );
      } else if (main === "L") {
        deepSteps.push(
          step("deep-talks", "listening", "L", 50, "🎧 Deep Drill · Academic Talks (6 лекций · ~8 мин/лекция · 4 колонки на доске/файле)",
            "Никакого Choose a Response (у тебя там 13/15)! Без наушников (через динамики) рисуй 4 колонки [Тема | Причина→ | Пример | !However] на физической маркерной доске или листе в прозрачном файле.",
            { k: "list_talks", need: 6 }, { submode: "talks" }),
          step("deep-ann", "listening", "L", 24, "📢 Deep Drill · Announcements (4 объявления · ~6 мин/шт · стрелка «Было → Стало»)",
            "Поднимаем с 3/8 до 6–7/8: фиксируй новое время/место, исключения и обязательное действие.",
            { k: "list_announcements", need: 4 }, { submode: "announcements" })
        );
      } else {
        deepSteps.push(
          step("deep-lnr-big", "speaking", "S", 20, "🎤 Deep Drill · Listen & Repeat (3 свежих сета · Метод первых букв)",
            "Удерживаем и поднимаем точность на длинных фразах #4–#7.",
            { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("deep-ti-big", "speaking", "S", 30, "🎙 Deep Drill · Take an Interview (3 свежих сета × 45 с)",
            "12 вопросов без пауз, темп 115–130 сл/мин, обе части вопроса + пример.",
            { k: "ti", need: 3 }, { submode: "ti", fresh: true }),
          step("deep-w-combo", "bas", "W", 35, "🎯 Дожим Build a Sentence (30 заданий по слабым тегам)",
            "Закрепляем слабые грамматические конструкции на скорости.",
            { k: "bas", need: 30 }, { basDeep: true })
        );
      }

      // В дни R / W / L ставим «Золотой час Speaking» ПЕРВЫМ (кроме самодостаточных фокусных дней P28..P04 и RL, где своя пропорция 80/20 уже задана!)
      if (main !== "S" && !["P28","P29","P30","P31","P01","P02","P03","P04","P05","P06","P07","P08","P10","RL"].includes(slot)) {
        deepSteps.unshift(
          step("keep-lnr", "speaking", "S", 25, "🎤 Золотой час Speaking · Listen & Repeat (3 НОВЫХ сета + прослушка слабых фраз)",
            "Всегда начинаем со Speaking свежей головой! После каждого сета прослушай свои записи на #5–#7 и переговори 2 слабые фразы вслух.",
            { k: "lnr", need: 3, distinct: true }, { submode: "lnr", fresh: true }),
          step("keep-ti", "speaking", "S", 30, "🎙 Золотой час Speaking · Take an Interview (3 НОВЫХ сета БЕЗ суфлёра + прослушка)",
            "Ответ на обе части вопроса + 1 конкретный пример без длинных пауз; прослушай и переговори 1 самый слабый ответ.",
            { k: "ti", need: 3 }, { submode: "ti", fresh: true })
        );
        if (main !== "W") {
          deepSteps.push(
            step("keep-w-bas", "bas", "W", 15, "🧩 Поддержка Writing · Build a Sentence (15 адаптивных · проверка по реплике)",
              "Держим грамматическую точность каждый день до экзамена.",
              { k: "bas", need: 15 }, { basDeep: true }),
            main === "R"
              ? step("keep-w-em", "email", "W", 15, "✉️ Поддержка Writing · 1 боевой Email (7:00 + 60 с проверки подпунктов)",
                  "Проверь по цитатам, что закрыты ВСЕ подвопросы задания, и вычитай опечатки.",
                  { k: "email", at: 1 }, { fresh: true })
              : step("keep-w-dc", "disc", "W", 18, "💬 Поддержка Writing · 1 Academic Discussion (точка 8:30 + 90 с чистки)",
                  "Глубокий аргумент + конкретный пример важнее количества связок.",
                  { k: "disc", at: 1 }, { fresh: true })
          );
        }
        deepSteps.push(
          step("keep-vocab", "vocab", "V", 18, "🃏 Вечер · Двусторонние карточки EN ⇄ RU (40 огоньков)",
            "20 EN→RU + 20 RU→EN по формуле DuoCards + SM-2 с недельным контролем.",
            { k: "vocab_rev", need: 40 }),
          step("keep-lnr-eve", "speaking", "S", 18, "🎧 Вечерняя волна · В наушниках (+20 фраз: #5–#7 или 4/3/2 Интервью)",
            "Закрепление слуховой памяти и темпа речи вечером или в дороге без повторов.",
            { k: "lnr_walk", need: 20 }, { submode: "walk" })
        );
      }

      if (!["S1","S2","S3","M3","P28","P29","P30","P31","P01","P02","P03","P04","P05","P06","P07","P08","P10","SW","RL"].includes(slot)) {
        deepSteps.push(
          step("daily-cards", "cards", "S", 10, "🃏 Карточки фраз: Топ-10 LnR + Топ-10 Interview (10 фраз)",
            "Ежедневный прогон популярных конструкций Listen & Repeat и Take an Interview вслух с озвучкой носителя.",
            { k: "phrase_cards", group: "top20", need: 10 }, { cardsGroup: "lnr_top10" })
        );
      }

      const savedExtras = (ST.extraRounds && Array.isArray(ST.extraRounds[day])) ? ST.extraRounds[day] : [];
      savedExtras.forEach((rd) => {
        if (rd && Array.isArray(rd.steps)) rd.steps.forEach((stItem) => deepSteps.push(stItem));
      });
      const titlesBySlot = {
        S1: "🔥 48-ч Прорыв Speaking · День 1 (2.5 → 4.0)",
        S2: "🔥 25.12 · День выполнен ✓ + 🌙 Вечер под тактику L 5.0 / R 4.5 / W 4.5 / S 4.0 (3 ч 42 мин)",
        S3: "🔥 26.12 · Полный день (~5 ч остаток): Speaking №1 (3 волны) + НОВЫЕ банки v12 без повторов",
        M3: "🎯 27.12 · Сквозной Пробник №3 (v14.0 · честные ключи и длины) + Разбор аудио и ошибок",
        P28: "🔥 28.12 · Днём ✓ + Вечер 90 мин: TAKE AN INTERVIEW ВСЛУХ (грамматика в речи → детали → 3 сета!)",
        P29: "🎙 29.12 · ДЕНЬ 1/3: TAKE AN INTERVIEW (разминка → детали → бриф 45 с → 4 сета на 14–16/20 · 2 ч)",
        P30: "✉️ 30.12 · ДЕНЬ 2/3: WRITE AN EMAIL + BaS (простые детали + 1 схема → 4.5!)",
        P31: "💬🎧 31.12 · ДЕНЬ 3/3: ACADEMIC DISCUSSION + Проверка нового ETS-Listening (~2 ч)",
        P01: "🔥 01.01 · Ударный 4.5-ч марафон (L свежей головой → Speaking 4.5 → Reading → Writing в таймере!)",
        P02: "🎧 02.01 · ПЕРЕЗАГРУЗКА LISTENING (Метод 2+2 + Стрелки-пары) + Reading + Writing/Speaking (~3 ч 45 мин)",
        P03: "🔥 03.01 · 3-ВОЛНОВОЙ ДОЖИМ ПЕРЕД ARNO #2 (4 ч 50 мин: 10:00 Speaking + Email 5:30 + BaS + Academic 2+2!)",
        P04: "🎯 04.01 · КОНТРОЛЬНЫЙ ARNO MOCK #2 (10:00 — точное время экзамена!)",
        P05: "✍️ 05.01 · ДЕНЬ WRITING 4.5–5.0 (40 BaS + 4 Email 5:30 + 3 Discussion 8:30 + S/L · ~4 ч 55 мин)",
        P06: "📖 06.01 · ДЕНЬ READING 4.5–5.0 (5 Academic 2+2 + 6 CTW 2:30 + 3 Daily + S/W · ~4 ч 55 мин)",
        P07: "🎤 07.01 · ДЕНЬ SPEAKING 4.5+ (запас прочности над 4.0!) + LISTENING 5.0 (~4 ч 45 мин)",
        P08: "🔥 08.01 · ГЕНЕРАЛЬНЫЙ МИКС ВСЕХ 12 ФОРМАТОВ (реальный порядок R → L → W → S в 10:00!)",
        P10: "🔬 10.01 · ХИРУРГИЧЕСКАЯ ШЛИФОВКА ОШИБОК ПРОБНИКА #3 (~3 ч 20 мин)",
        SW: "🏆 SFU-день · Speaking (с прослушкой!) + Боевой Writing + EN⇄RU (~3 ч 55 мин)",
        RL: "🏆 SFU-день · Speaking №1 (55 мин) + Reading & Listening + Writing (~3 ч 55 мин)",
        R: "🏆 SFU-день · Золотой час Speaking (55 мин) + Reading (CTW + Academic) + Writing (~4 ч)",
        W: "🏆 SFU-день · Золотой час Speaking (55 мин) + Writing (BaS + Disc + Email) + EN⇄RU (~4 ч)",
        L: "🏆 SFU-день · Золотой час Speaking (55 мин) + Listening (Talks + Ann) + Writing (~4 ч)",
      };
      const namesDeep = { R: "Reading", L: "Listening", W: "Writing", S: "Speaking" };
      const deepTitle = titlesBySlot[slot] || `🏆 SFU-фокус: ${namesDeep[main]}`;
      const whyBySlot = {
        P28: "Днём закрыто на ура (12/12 + Discussion 4.5/6 + LnR 20–23/35 + 80 слов)! На вечер ровно 90 минут 100% ГОЛОСОМ в самое сложное — Take an Interview: 20 мин Грамматика В РЕЧИ (микрофон 15 с!) → 20 мин Простые детали вслух → 15 мин Бриф 45 с → 35 мин 3 боевых сета!",
        P29: "Вчера закрыл 16/16 Грамматики В РЕЧИ на 4–5/5 под Qwen! Сегодня добиваем перенесённый блок Take an Interview за 2 часа (2 захода по 1 ч): 4× разогрев грамматики → 12× простые детали вслух → 5× Бриф 45 с → 4× боевых сета на 14–16/20 + 2× LnR!",
        P30: "День 2 из 3 (Write an Email + BaS): 15× конкретных деталей (размеры, приметы, 2 времени) → 8× единая схема → 3× боевых Email на 4.5 + 20× скоростной BaS + 1× контроль Interview!",
        P31: "День 3 из 3 (Academic Discussion · компактно перед Новым годом): 15× простых деталей через 4 линзы → 3× боевых Discussion строго по 1 схеме на 4.5 + 1× контроль Email!",
        P01: "Полный боевой день (~4 ч 38 мин, 4 чередующихся волны): ① Проверяем Listening на свежую голову после вчерашней усталости → ② Закрепляем прорыв Speaking (4× LnR + 2× Interview) → ③ Дожимаем Reading по таймеру → ④ Выводим BaS на 85%+ и пишем Email/Discussion строго в 7:00 и 10:00!",
        P02: "Главный фокус на свежую голову — возвращаем Listening на 4.5–5.0 через метод «2 + 2» (8 интерактивных карточек ловушек → 4 Conv + 3 Talks + 2 Ann + 10 Choose) → затем чистый Reading на новом таймере, 15 BaS (пассив), 1 Email + 1 Discussion в таймере и лёгкая поддержка Speaking!",
        P03: "3 умные волны с перерывами (~4 ч 50 мин, старт в 10:00 — как на экзамене!): ① Утро: свежий Speaking + 25 BaS (вопросы!) + 3 Email со стопом 5:30 → ② День: 4 Academic (метод 2+2) + 4 CTW + Listening 5.0 → ③ Вечер: 2 Discussion + 15 BaS + Walk + 50 карточек!",
        P04: "Ровно в 10:00 сдаём независимый Arno Mock #2 (после 10-мин разминки!) в боевом режиме Home Edition и сверяем прогресс с 28.12!",
        P05: "Закрываем главный риск Writing раз и навсегда: 40 BaS (85%+), 4 Email строго со стопом 5:30 + 90 с вычитки, 3 Discussion со стопом 8:30 — плюс утренний Speaking и 3 Talks!",
        P06: "Выводим Reading на железобетонные 4.5–5.0: 5 Academic Passages методом 2+2 + 6 CTW за 2:30 + 3 Daily Life — плюс Speaking, 2 Email и Listening!",
        P07: "Поднимаем Speaking с границы 4.0 на уверенные 4.5 (запас +2 балла!): 6 LnR + 3 Interview с прослушкой записей + 30 Walk + поддержка Listening 5.0 и Writing!",
        P08: "Репетиция переключения мозга в реальном порядке TOEFL (R → L → W → S, старт в 10:00) накануне генерального Пробника #3!",
        P10: "Убираем последние 2–3 шероховатости после вчерашнего Пробника #3 без перегруза + короткий 30-сек пинг рекомендателям SFU!",
      };
      const whyDeep = whyBySlot[slot] || (slot === "M3"
          ? "Утром свежей головой пройди обновлённый Пробник №3 (v14.0: случайные A/B/C/D, равные длины, C-Test 85 слов, Lower M2 = 7 мин) — лучше одним 90-мин заходом Home Edition без перерыва! В день полного пробника сам тест + 30-мин разбор ошибок и прослушка своих записей Speaking заменяют лишние дриллы."
          : (slot === "SW"
            ? "Фокус на Speaking (с обязательной прослушкой и повтором слабых записей!) и Writing (проверка каждого подпункта по цитате + развитие аргумента). Внешнюю готовность к SFU (≥ 4.5 overall и каждая ≥ 4.0) подтверждаем на ETS TestReady 31.12, 04.01 и 09.01."
            : (slot === "RL"
              ? "Удар по сырой точности Reading (CTW + Academic) и Listening (Talks + Announcements с 1 прослушиванием) + утренний Speaking с прослушкой и вечерний Writing."
              : (slot === "S3"
                ? "✓ Утро (8/8 C-Test + 54 фразы в наушниках) сохранено! Дальше ~5 часов с фокусом №1 на Speaking (2.5 часа: 8 НОВЫХ LnR + 7 НОВЫХ Interview + вечерние наушники), между волнами — новые Academic Passages, Academic Talks, Announcements и вечерний Writing. Все банки расширены (+151 новое задание v12), повторы выключены!"
                : (slot === "S2"
                  ? "✓ Дневные 10 блоков закрыты! Вечерний план (3 ч 42 мин) перестроен строго под финальную тактику: ① Take an Interview 14–15/20 (главный рычаг!) → ② LnR #1–#4 без маркера (17/20) + цельные фразы #5–#7 → ③ только Reading C-Test v9.2 → ④ Listening Talks+Ann на 5.0 → ⑤ BaS ETS + боевые Email/Discussion с 60–90 с вычитки → ⑥ Cards."
                  : (slot === "S1"
                    ? "Все силы на 48 часов в главную дыру — Speaking (не разбрасываемся!). Как только пробиваем 4.0, идём по очереди: Reading CTW → Writing → Listening Talks."
                    : `Стартуем со Speaking свежей головой (с прослушкой слабых записей!) + глубокий блок ${namesDeep[main]} (${radar.sec[main].weakLabel}) + вечерний Writing + двусторонние карточки EN⇄RU.`))))));
      return plan(deepTitle, whyDeep, [...deepSteps, ...grammarTail], {
        focusMain: main,
        focusSupport: support,
        radar,
        deepMode: true,
        extraRoundCount: savedExtras.length,
      });
    }

    let main, support;
    if (day === "2026-12-22") {
      // 22.12: Reading + добивка Listening/Repeat
      main = "R";
      support = "L";
    } else {
      const rot = ["R", "W", "S", "L"];
      const baseMain = rot[dayOffset % 4];
      main = (sorted[0].score < 0.42 && dayOffset % 2 === 1) ? sorted[0].key : baseMain;
      support = (sorted.find((x) => x.key !== main) || sorted[0]).key;
    }

    const buildMainSteps = (k) => {
      if (k === "R") return [
        tipsStep("R", 15),
        readingCtw("r-ctw", 35, 4),
        readingAcad("r-acad", 30, 2),
      ];
      if (k === "L") return [
        tipsStep("L", 15),
        listTalk("l-talks", 35, 3),
        listAnn("l-ann", 25, 3),
      ];
      if (k === "W") return [
        tipsStep("W", 12),
        writeAnchors(sub.discAcc <= sub.emailAcc ? "disc" : "email", "w-anc", 18, 8),
        writeBas("w-bas", 18, 10),
        writeEmail("w-em1", 15, 1),
        writeDisc("w-dc1", 18, 1),
      ];
      return [
        tipsStep("S", 12),
        writeAnchors("speaking", "s-anc", 18, 8),
        speakLnr("s-lnr", 20, 2),
        speakTi("s-ti", 25, 2),
      ];
    };

    const buildSupportSteps = (k) => {
      if (k === "L") return [
        listTalk("sup-talk", 25, 2),
        listAnn("sup-ann", 15, 2),
        speakLnr("sup-lnr", 15, day === "2026-12-22" ? 3 : 1, day === "2026-12-22"),
      ];
      if (k === "R") return [
        readingCtw("sup-ctw", 25, 3),
        readingAcad("sup-acad", 18, 1),
      ];
      if (k === "S") return [
        speakLnr("sup-lnr", 18, day === "2026-12-22" ? 3 : 1, day === "2026-12-22"),
        speakTi("sup-ti", 20, 1),
      ];
      return [
        writeBas("sup-bas", 15, 10),
        sub.discAcc <= sub.emailAcc ? writeDisc("sup-dc", 18, 1) : writeEmail("sup-em", 15, 1),
      ];
    };

    const labNow = readLabSafe();
    const vocabItems = (Array.isArray(labNow.vocab) ? labNow.vocab : []).filter((x) => x && x.en && !x.deleted);
    const vocabTail = (day >= "2026-12-23" && vocabItems.length > 0) ? [
      step("vocab-rev", "vocab", "V", 6, `🔖 Повтор личного Словаря (${Math.min(5, vocabItems.length)} слов)`,
        "Прогони карточки или ручной ввод слов, которые ты сам выделил в текстах — система запомнит интервалы.",
        { k: "vocab", need: Math.min(5, vocabItems.length) })
    ] : [];

    const extraSteps = [];
    const savedExtras = (ST.extraRounds && Array.isArray(ST.extraRounds[day])) ? ST.extraRounds[day] : [];
    savedExtras.forEach((rd) => {
      if (rd && Array.isArray(rd.steps)) rd.steps.forEach((stItem) => extraSteps.push(stItem));
    });

    const names = { R: "Reading", L: "Listening + Repeat", W: "Writing", S: "Speaking" };
    const steps = [...buildMainSteps(main), ...buildSupportSteps(support), ...grammarTail, ...vocabTail, ...extraSteps];
    const autoWhy = `Главный фокус дня: ${names[main]} (${radar.sec[main].weakLabel}) · Авто-добивка слабого: ${names[support]} (${radar.sec[support].weakLabel}). Сильные блоки (Daily Life ${Math.round(sub.daily * 100)}%, Choose ${Math.round(sub.choose * 100)}%) не тратят твоё время.`;
    return plan(`Фокус: ${names[main]} + добивка ${names[support]}`, autoWhy, steps, {
      focusMain: main,
      focusSupport: support,
      radar,
      extraRoundCount: savedExtras.length,
    });
  }

  /* Автоматическая генерация доп-раунда «Есть ещё время сегодня» под самые слабые места прямо сейчас */
  function countTodayMetric(kind, day) {
    const lab = readLabSafe();
    const onDay = (arr) => (Array.isArray(arr) ? arr : []).filter((x) => x && isoOfTs(x.ts) === day);
    if (kind === "email") return new Set(onDay(lab.email).map((x) => x.id || x.ts)).size;
    if (kind === "disc") return new Set(onDay(lab.disc).map((x) => x.id || x.ts)).size;
    if (kind === "bas") return onDay(lab.bas).length;
    if (kind === "lnr") return new Set(onDay(lab.lnr).map((x) => x.id || x.ts)).size;
    if (kind === "ti") return onDay(lab.ti).length;
    if (kind === "vocab") {
      const revCnt = onDay(lab.studioLog).filter((x) => x.kind === "vocab_rev" && x.complete !== false).reduce((s, x) => s + Math.max(1, Number(x.max || 1)), 0);
      const addCnt = (Array.isArray(lab.vocab) ? lab.vocab : []).filter((x) => x && !x.deleted && isoOfTs(x.ts) === day).length;
      return revCnt + addCnt;
    }
    if (kind === "lnr_walk") {
      return onDay(lab.studioLog).filter((x) => x.kind === "lnr_walk").reduce((s, x) => s + Math.max(1, Number(x.count || 1)), 0);
    }
    return new Set(onDay(lab.studioLog).filter((x) => x.kind === kind && x.complete !== false).map((x) => x.id)).size;
  }

  function buildAdaptiveExtraRound(day) {
    const radar = computeSkillRadar(day);
    const { sub } = radar;
    const prevRounds = (ST.extraRounds && Array.isArray(ST.extraRounds[day])) ? ST.extraRounds[day] : [];
    const rNum = prevRounds.length + 1;
    const prevKinds = new Set((prevRounds[prevRounds.length - 1]?.steps || []).map((s) => s.goal?.k || s.tab));
    const mk = (id, tab, sec, mins, title, d, goal, opts = {}) => ({
      k: `${day}-ex${rNum}-${id}`, type: "app", tab, sec, mins,
      t: `${mins} мин · 🔥 Доп #${rNum} · ${title}`, d, goal, extraRound: rNum, ...opts,
    });

    // 1. Самый слабый объективный блок (Reading/Listening), которого не было в прошлом доп-раунде
    const objCandidates = [
      { k: "read_ctw", score: sub.ctw, build: () => mk("ctw", "reading", "R", 12, "Complete the Words (+2 свежих текста)", "Авто-подбор: C-Test — самый быстрый рост баллов Reading. Считай штрихи и окончания!", { k: "read_ctw", need: 2, base: countTodayMetric("read_ctw", day) }, { submode: "ctw" }) },
      { k: "list_talks", score: sub.talks, build: () => mk("talk", "listening", "L", 16, "Listening · Academic Talks (+2 лекции)", "Авто-подбор: 4 колонки заметок на доске/файле (Тема | Причина | Пример | However) + таймер 30 с.", { k: "list_talks", need: 2, base: countTodayMetric("list_talks", day) }, { submode: "talks" }) },
      { k: "list_announcements", score: sub.ann, build: () => mk("ann", "listening", "L", 12, "Listening · Announcements (+2 объявления)", "Авто-подбор: схема «Было → Стало» + ловушки исключений.", { k: "list_announcements", need: 2, base: countTodayMetric("list_announcements", day) }, { submode: "announcements" }) },
      { k: "read_academic", score: sub.academic, build: () => mk("acad", "reading", "R", 10, "Read an Academic Passage (+1 текст · 5:30)", "Авто-подбор: академический текст в боевом таймере + выписывай красные слова C1 в Словарь.", { k: "read_academic", need: 1, base: countTodayMetric("read_academic", day) }, { submode: "academic" }) },
    ].sort((a, b) => (a.score + (prevKinds.has(a.k) ? 0.18 : 0)) - (b.score + (prevKinds.has(b.k) ? 0.18 : 0)));

    // 2. Самый слабый продуктивный блок (Writing / Speaking)
    const prodCandidates = [
      { k: "bas", score: sub.basAcc, build: () => mk("bas", "bas", "W", 12, "Build a Sentence (+10 адаптивных)", "Авто-подбор: слабые конструкции выпадают чаще, общий таймер 6:00 (≈36 с/пункт).", { k: "bas", need: 10, base: countTodayMetric("bas", day) }) },
      { k: "lnr", score: sub.lnrAcc, build: () => mk("lnr", "speaking", "S", 6, "Speaking · Listen & Repeat (+1 новый сет)", "Авто-подбор: метод первых букв + чанкинг 3 блоков на длинных фразах.", { k: "lnr", need: 1, distinct: true, base: countTodayMetric("lnr", day) }, { submode: "lnr", fresh: true }) },
      { k: "ti", score: sub.tiAcc, build: () => mk("ti", "speaking", "S", 10, "Speaking · Take an Interview (+1 сет × 45 с)", "Авто-подбор: аварийный каркас 0–5–18–35–45 с + автооценка Qwen.", { k: "ti", need: 1, base: countTodayMetric("ti", day) }, { submode: "ti", fresh: true }) },
      { k: "email", score: sub.emailAcc, build: () => mk("em", "email", "W", 12, "Writing · Email (+1 письмо за 7:00 + AI)", "Авто-подбор: боевой таймер 7 минут, все 3 пункта с конкретикой + 1 мин вычитка.", { k: "email", need: 1, base: countTodayMetric("email", day) }, { fresh: true }) },
      { k: "disc", score: sub.discAcc, build: () => mk("dc", "disc", "W", 15, "Writing · Academic Discussion (+1 пост 10:00 + AI)", "Авто-подбор: тезис → реакция на студента → пример → точка на 8:30.", { k: "disc", need: 1, base: countTodayMetric("disc", day) }, { fresh: true }) },
    ].sort((a, b) => (a.score + (prevKinds.has(a.k) ? 0.18 : 0)) - (b.score + (prevKinds.has(b.k) ? 0.18 : 0)));

    const picked = [objCandidates[0].build(), prodCandidates[0].build()];

    // 3. Третий шаг: если есть слова на повтор в Словаре — повтор Словаря; иначе 2-й слабый объективный или «В пути»
    const labNow = readLabSafe();
    const vocabList = (Array.isArray(labNow.vocab) ? labNow.vocab : []).filter((x) => x && x.en && !x.deleted);
    if (vocabList.length >= 3 && !prevKinds.has("vocab")) {
      picked.push(mk("voc", "vocab", "V", 5, `🔖 Повтор своего Словаря (+${Math.min(5, vocabList.length)} слов)`, "Закрепляем сложные слова, которые ты сам выделил в текстах.", { k: "vocab", need: Math.min(5, vocabList.length), base: countTodayMetric("vocab", day) }));
    } else if (!prevKinds.has("walk")) {
      picked.push(mk("walk", "walk", "L", 6, "🎧 В пути · 1 свежий эпизод (носитель + анализ)", "Активное прослушивание в наушниках с проверкой ловушек и разбором C1-слов.", { k: "walk", need: 1, base: countTodayMetric("walk", day) }));
    } else {
      picked.push(objCandidates[1].build());
    }

    const totalMins = picked.reduce((a, s) => a + s.mins, 0);
    const reason = `${radar.sorted[0].name} (${radar.sorted[0].weakLabel}) + ${radar.sorted[1].name} (${radar.sorted[1].weakLabel})`;
    return { round: rNum, ts: Date.now(), totalMins, reason, steps: picked };
  }

  function previewExtraRound(day) {
    return buildAdaptiveExtraRound(day);
  }

  function addExtraRound(day) {
    const rd = buildAdaptiveExtraRound(day);
    ST.extraRounds = ST.extraRounds || {};
    const list = Array.isArray(ST.extraRounds[day]) ? ST.extraRounds[day].slice() : [];
    list.push(rd);
    ST.extraRounds[day] = list;
    saveState(ST);
    return rd;
  }

  function getDayPlan(isoDate) {
    const C = window.ETS_CURRICULUM;
    if (!C || !C.course_30) return null;
    const exact = C.course_30.find((d) => d.date === isoDate);
    const sorted = C.course_30.slice().sort((a, b) => a.date.localeCompare(b.date));
    let base = exact || sorted[0];
    if (!exact) {
      for (const d of sorted) {
        if (d.date <= isoDate) base = d;
      }
    }

    const examPlan = examDayPlan(isoDate, base);
    if (examPlan) return examPlan;

    // Оперативное переопределение дня из daily_overrides.json (меняется мгновенно без правки кода)
    const ovr = LIVE_OVERRIDES && LIVE_OVERRIDES.days && LIVE_OVERRIDES.days[isoDate];
    if (ovr && Array.isArray(ovr.steps) && ovr.steps.length) {
      const steps = ovr.steps.map((s) => Object.assign({}, s, { mins: stepMinutes(s) }));
      const totalMins = steps.reduce((a, s) => a + stepMinutes(s), 0);
      return Object.assign({}, base, {
        phase: ovr.phase || base.phase,
        title: ovr.title || base.title,
        overrideNote: ovr.note || "",
        isOverride: true,
        steps,
        plannedUnits: [],
        totalMins,
        all12: false,
        hours: fmtHoursRu(totalMins),
      });
    }

    // Умная адаптация под опережение графика:
    // - Юнит, сданный СЕГОДНЯ (isoDate), остаётся зелёным ✓ (не перегружаем память лишними темами в тот же день!).
    // - Юнит, сданный РАНЕЕ (до isoDate), на будущий день превращается в быстрый 5-мин повтор (10 новых без правила),
    //   а на его место автоматически подставляется следующий ещё несданный юнит (с приоритетом на ошибки диагностики!).
    const baseUnits = Array.isArray(base.units) ? base.units : [];
    if (!baseUnits.length) {
      const built = buildDenseAll12Steps(base, base.steps, isoDate);
      return Object.assign({}, base, {
        steps: built.steps,
        totalMins: built.totalMins,
        all12: built.all12,
        hours: built.all12 ? `${fmtHoursRu(built.totalMins)} · все 12 типов TOEFL` : base.hours,
      });
    }

    const todoUnits = Object.keys(C.unit_drills).filter((uid) => {
      const c = unitStatus(uid).code;
      return c !== "perfect" && c !== "passed" && c !== "retained";
    });
    // Приоритет: сначала ошибки диагностики, потом условные/косвенные, потом по порядку
    todoUnits.sort((a, b) => {
      const aw = ST.diag.answers[a] === false ? 0 : (a === "c-cond" || a === "c-ind-if" ? 1 : 2);
      const bw = ST.diag.answers[b] === false ? 0 : (b === "c-cond" || b === "c-ind-if" ? 1 : 2);
      return aw - bw;
    });
    // Юниты, уже сданные именно СЕГОДНЯ (для ретроактивного зачёта при первой фиксации дня)
    const passedTodayUnits = Object.keys(C.unit_drills).filter((uid) => {
      if (baseUnits.includes(uid)) return false;
      const ust = unitStatus(uid);
      const ok = ust.code === "perfect" || ust.code === "passed" || ust.code === "retained";
      return ok && isoOfTs(ust.u.passedAt) === isoDate;
    }).sort((a, b) => (ST.units[a]?.passedAt || 0) - (ST.units[b]?.passedAt || 0));

    ST.lockedPlans = ST.lockedPlans || {};
    const dayLock = Object.assign({}, ST.lockedPlans[isoDate] || {});
    let lockDirty = false;

    const usedReplacements = new Set(baseUnits);
    Object.values(dayLock).forEach((u) => { if (u) usedReplacements.add(u); });
    const nextSteps = [];
    const reviewUnits = [];
    const finalPlannedUnits = new Set();
    let replacedAny = false;

    for (const s of base.steps) {
      if (s.type === "unit" && s.unit) {
        const ust = unitStatus(s.unit);
        const done = ust.code === "perfect" || ust.code === "passed" || ust.code === "retained";
        const passedDay = isoOfTs(ust.u.passedAt);
        // Если тема была сдана В ДРУГОЙ (более ранний) день — фиксируем 1 замену на весь день (не крутим карусель!)
        if (done && passedDay && passedDay < isoDate) {
          reviewUnits.push(s.unit);
          let repl = dayLock[s.k] || "";
          if (!repl) {
            repl = passedTodayUnits.find((u) => !usedReplacements.has(u)) || todoUnits.find((u) => !usedReplacements.has(u)) || "";
            if (repl) {
              dayLock[s.k] = repl;
              lockDirty = true;
              usedReplacements.add(repl);
            }
          }
          if (repl) {
            replacedAny = true;
            finalPlannedUnits.add(repl);
            const rName = C.unit_names[repl] || repl;
            const isDiagWeak = ST.diag.answers[repl] === false;
            nextSteps.push({
              k: `${s.k}_auto_${repl}`,
              type: "unit",
              unit: repl,
              sec: "G",
              mins: 20,
              tab: "course",
              t: `20 мин · Новая тема (вместо сданной заранее): ${rName}${isDiagWeak ? " ⚠" : ""}`,
              d: `«${C.unit_names[s.unit]}» ты уже сдал заранее! Переходим к ${isDiagWeak ? "слабой теме диагностики" : "следующему юниту"}: правило → 10 свежих заданий. Тема зафиксирована на весь день.`,
            });
            continue;
          }
        }
        finalPlannedUnits.add(s.unit);
      }
      nextSteps.push(s);
    }

    if (lockDirty) {
      ST.lockedPlans[isoDate] = dayLock;
      saveState(ST);
    }

    // 1 пункт = 1 тема: каждый быстрый повтор выносим отдельной строкой со своим автозачётом
    if (reviewUnits.length) {
      const revSteps = reviewUnits.map((ruid) => {
        finalPlannedUnits.add(ruid);
        const rName = C.unit_names[ruid] || ruid;
        return {
          k: `d${base.day}_rev_${ruid}`,
          type: "review",
          unit: ruid,
          sec: "G",
          mins: 8,
          tab: "course",
          t: `8 мин · ⚡ Повтор: ${rName} (10 новых без правила)`,
          d: `Короткое закрепление темы «${rName}», сданной заранее — 10 свежих вопросов (засчитается при ≥ 8/10).`,
        };
      });
      nextSteps.unshift(...revSteps);
    }

    const built = buildDenseAll12Steps(base, (!replacedAny && !reviewUnits.length) ? base.steps : nextSteps, isoDate);
    return Object.assign({}, base, {
      steps: built.steps,
      plannedUnits: Array.from(finalPlannedUnits),
      totalMins: built.totalMins,
      all12: built.all12,
      hours: built.all12 ? `${fmtHoursRu(built.totalMins)} · все 12 типов TOEFL` : fmtHoursRu(built.totalMins),
      title: built.all12
        ? `Плотный прогон: все 4 секции (12 типов)${replacedAny ? " · план дня зафиксирован" : ""}`
        : (replacedAny ? base.title + " · план дня зафиксирован" : base.title),
    });
  }

  /* =========================================================================
     1. УРОК ОДНОГО ЮНИТА: ПРАВИЛО -> 10 АНТИ-УГАДАЙ ЗАДАНИЙ -> ЖЁСТКИЙ ИТОГ
     ========================================================================= */
  function viewUnitLesson() {
    const C = window.ETS_CURRICULUM;
    const uid = UI.activeUnit;
    const rule = findRuleObject(uid);
    if (!UI.sessionDrills || !UI.sessionDrills.length) UI.sessionDrills = pickSessionDrills(uid);
    const drills = UI.sessionDrills;
    const poolLen = (C && C.unit_drills[uid] && C.unit_drills[uid].length) || drills.length;
    const name = (C && C.unit_names[uid]) || uid;
    const st = unitStatus(uid);
    const unseenLeft = Math.max(0, poolLen - st.seenCount);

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
              return `<div class="kv"><span><button class="sm ghost" style="padding:2px 7px;margin-right:6px" data-cusay="${esc(en)}">▶︎</button><b style="color:var(--ink)">${esc(en)}</b></span>${ru ? `<span class="sub" style="text-align:right">${esc(ru)}</span>` : ""}</div>`;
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
          ${rule && rule.trap ? `<div class="note" style="margin-top:8px;color:var(--warn-ink)"><b>⚠ Главная ловушка TOEFL:</b> ${esc(rule.trap)}</div>` : ""}
        </div>
        ${
          rule && Array.isArray(rule.guide) && rule.guide.length
            ? `<div style="display:grid;gap:10px;margin:12px 0">
                ${rule.guide
                  .map(
                    (sec) => `<div class="qbox" style="margin:0;padding:12px 14px">
                      <div style="font-weight:700;color:var(--gold);margin-bottom:8px">${esc(sec.title)}</div>
                      <div style="display:grid;gap:6px">
                        ${(sec.rows || [])
                          .map(
                            ([k, v]) => `<div style="font-size:13.5px;line-height:1.55"><b style="color:var(--ink)">${esc(k)}:</b> <span style="color:var(--ink-soft)">${esc(v)}</span></div>`
                          )
                          .join("")}
                      </div>
                    </div>`
                  )
                  .join("")}
              </div>`
            : ""
        }
        <div class="qbox">
          <div style="font-weight:700;color:var(--gold-matte);margin-bottom:8px">Примеры носителя (кликни ▶︎)</div>
          ${exHtml}
        </div>
        <div class="note" style="margin-top:10px">
          <b>Как устроен экзамен юнита (без угадывания):</b> в банке темы <b>${poolLen} уникальных вопросов</b> (новых осталось: <b>${unseenLeft}</b>). На каждый заход система выбирает <b>10 свежих без повторов</b>: ${uid==="t-fs"?"1–6 выбор будущей формы по контексту · 7–10 ручной ввод":"1–4 выбор · 5–7 исправление · 8–10 ручной ввод"}. ${uid!=="t-fs" && CONTRAST_PAIRS[uid] ? ` Внутри спрятаны <b>2 контрастных вопроса</b> из парной темы («${esc((C && C.unit_names[CONTRAST_PAIRS[uid]]) || CONTRAST_PAIRS[uid])}») — читай маркеры контекста, чтобы не решать на автомате!` : ""} При <b>10/10</b> блок подсвечивается <b>ярко-зелёным</b>!
        </div>
        <div class="row" style="margin-top:14px">
          <button id="cuStartDrill">✓ Правило выучил → Начать 10 новых заданий</button>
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
        const perm = Array.isArray(item._perm) ? item._perm : optPerm(UI.drillIdx * 7 + uid.length);
        inputUi = `<div class="metro-options">
          ${perm
            .map((origIdx, dispIdx) => {
              const isCorrect = origIdx === item.ans;
              const isPicked = UI.drillAns === origIdx;
              const style =
                UI.drillAns !== null
                  ? isCorrect
                    ? "border-color:var(--ok);background:var(--ok-bg);color:var(--ok-ink);font-weight:600"
                    : isPicked
                    ? "border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink)"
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
        const contrastBadge = item._contrast
          ? `<span class="pill" style="background:rgba(167,139,250,.18);color:#C4B5FD;border:1px solid rgba(167,139,250,.48);font-size:11.5px">🔀 Контраст · ${esc(item._contrastName)}</span>`
          : "";
        feedbackHtml = `<div class="res ${isOk ? "ok" : "bad"}">
          <div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <b>${isOk ? "Верно ✓" : "Ошибка · Правильный ответ: " + esc(rightText)}</b>
            ${contrastBadge}
          </div>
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
        <div class="qbox" style="font-size:16.5px;color:var(--ink);line-height:1.6">${esc(item.q)}</div>
        ${inputUi}
        ${feedbackHtml}
      </div>`;
    }

    // Summary stage
    const isPerfectNow = UI.drillSessionOk === drills.length;
    const passed = UI.drillSessionOk >= 9 && UI.drillTypeOk >= 2;
    const nextTodo = Object.keys(C.unit_drills).find((id) => {
      if (id === uid) return false;
      const c = unitStatus(id).code;
      return c === "weak" || c === "new" || c === "diag_ok";
    });
    const resStyle = isPerfectNow
      ? "border:2px solid #22C55E;background:linear-gradient(135deg,rgba(16,185,129,.24),rgba(34,197,94,.08));box-shadow:0 0 28px rgba(34,197,94,.28)"
      : "";
    return `<div class="card">
      ${stepBar}
      <div class="res ${passed ? "ok" : "bad"}" style="${resStyle}">
        <div class="big" style="color:${passed ? "#22C55E" : "var(--gold)"}">${ETS_CHECK.formatPracticeBand(UI.drillSessionOk,drills.length)}</div>
        <h3 style="margin:6px 0">${isPerfectNow ? "Юнит «" + esc(name) + "» пройден без ошибок ✓" : passed ? "Юнит «" + esc(name) + "» ПРОЙДЕН ЧЕСТНО ✓" : "Тему ещё нужно закрепить. Проверь ошибки в заданиях и ручном вводе."}</h3>
        <div class="note" style="color:var(--ink)">${
          passed
            ? `Отличный результат! Пройдено уникальных вопросов в этой теме: <b>${st.seenCount} / ${poolLen}</b>. Через 48 часов тема появится в «🔁 Отложенная проверка» (ручной ввод без вариантов).`
            : `Не страшно — именно так мы убираем угадывание. Пройдено уникальных: <b>${st.seenCount} / ${poolLen}</b>. На следующую попытку система подберёт <b>10 других вопросов</b>!`
        }</div>
      </div>
      ${passed ? `<div class="big-next-wrap done-step" style="margin-top:14px">
        <div class="big-next-sub">✓ Тема «${esc(name)}» закрыта!</div>
        <button id="cuNextPlan" class="big-next-btn done-step">▶︎ Продолжить дальше по плану →</button>
      </div>` : ""}
      <div class="row" style="margin-top:12px">
        <button id="cuMoreNew" ${passed ? 'class="sm ghost"' : ""}>🎲 Ещё 10 новых вопросов${unseenLeft > 0 ? ` (осталось ${unseenLeft})` : " (новый круг)"}</button>
        ${!passed ? `<button class="sm ghost" id="cuRetryUnit">Перечитать правило</button>` : ""}
        <button class="sm ghost" id="cuBackMatrix2">Матрица всех 24 юнитов</button>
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
          <div class="big" style="color:var(--ok)">${ETS_CHECK.formatPracticeBand(UI.retOkCount,UI.retQueue.length)}</div>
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
      <div class="qbox" style="font-size:16.5px;color:var(--ink)">${esc(item.q)}</div>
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
          <div class="sub">Диагностика помогает найти слабые темы. Навыки подтверждаются в заданиях с ручным вводом.</div></div>
          <span class="pill ${pct >= 75 ? "p-ok" : "p-warn"}">${ETS_CHECK.formatPracticeBand(okList.length,qs.length)}</span>
        </div>
        <div class="qbox-gold">
          <b>Что это даёт:</b> красные темы (${badList.length}) берём с особым вниманием, но проходим по плану <b>все 24 юнита (ровно по 2 юнита в день, 17–31 декабря)</b>, чтобы полностью исключить эффект угадывания.
        </div>
        ${
          badList.length
            ? `<h3 style="color:#F87171">Ошибки на диагностике (${badList.length}) — особый контроль</h3>
               <div class="row" style="margin-bottom:14px">${badList
                 .map((q) => `<button class="sm" style="background:rgba(239,68,68,.18);color:#F87171;border:1px solid rgba(239,68,68,.45)" data-openunit="${esc(q.unit)}">⚠ ${esc(q.unitName)} →</button>`)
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
    if (!UI.diagPerm || UI.diagPermIdx !== UI.diagIdx) {
      UI.diagPerm = shuffle([0, 1, 2]);
      UI.diagPermIdx = UI.diagIdx;
    }
    const perm = UI.diagPerm;
    return `<div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:8px">
        <div><h2 style="margin:0">Входная диагностика грамматики (24 темы)</h2>
        <div class="sub">Предварительный срез. Даже если ответишь верно — тема всё равно пойдёт в системный курс (10 анти-угадай заданий).</div></div>
        <span class="pill p-acc">Вопрос ${UI.diagIdx + 1} / ${qs.length}</span>
      </div>
      <div class="bar" style="margin-bottom:14px"><i style="width:${Math.round(((UI.diagIdx + (UI.diagPicked !== null ? 1 : 0)) / qs.length) * 100)}%;background:var(--gold)"></i></div>
      <div class="qbox" style="font-size:17px;color:var(--ink)">${esc(q.q)}</div>
      <div class="metro-options">
        ${perm
          .map((origIdx, dispIdx) => {
            const isCorrect = origIdx === q.ans;
            const isPicked = UI.diagPicked === origIdx;
            const style =
              UI.diagPicked !== null
                ? isCorrect
                  ? "border-color:var(--ok);background:var(--ok-bg);color:var(--ok-ink);font-weight:600"
                  : isPicked
                  ? "border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink)"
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
      let boxStyle = "margin:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;transition:all .22s ease;";
      if (s.perfect || s.code === "retained") {
        boxStyle += "border:1.5px solid #22C55E;background:linear-gradient(135deg,rgba(16,185,129,.22),rgba(34,197,94,.07));box-shadow:0 0 22px rgba(34,197,94,.22);";
      } else if (s.code === "passed") {
        boxStyle += "border:1.5px solid rgba(34,197,94,.62);background:rgba(16,185,129,.10);box-shadow:0 0 12px rgba(34,197,94,.12);";
      } else if (s.code === "weak") {
        boxStyle += "border-color:rgba(239,68,68,.5);";
      } else {
        boxStyle += "border-color:var(--line);";
      }
      const isGreen = s.perfect || s.code === "passed" || s.code === "retained";
      const leftNew = Math.max(0, s.poolLen - s.seenCount);
      return `<div class="qbox" style="${boxStyle}">
        <div class="row" style="justify-content:space-between;align-items:flex-start;gap:6px">
          <b style="color:${isGreen ? "#86EFAC" : "#fff"};font-size:14px">${isGreen ? "✓ " : ""}${esc(name)}</b>
          <span class="pill ${s.cls}">${esc(s.label)}</span>
        </div>
        <div class="sub">Правило: ${s.u.ruleRead ? "✓" : "○"} · Лучший: <b style="color:${isGreen ? "#4ADE80" : "#fff"}">${s.u.bestOk || 0}/10</b> · Ввод: <b>${s.u.bestTypeOk || 0}/3</b> · Банк: <b>${s.seenCount}/${s.poolLen}</b></div>
        <div class="bar"><i style="width:${s.pct}%;background:${s.color}"></i></div>
        <div class="row" style="gap:6px">
          <button class="sm ${s.code === "weak" || s.code === "new" ? "" : "ghost"}" style="flex:1" data-openunit="${esc(uid)}">${isGreen ? "📘 Правило" : "▶︎ Правило + 10"}</button>
          <button class="sm ghost" data-directunit="${esc(uid)}" title="Сразу 10 новых вопросов без повторов">🎲 +10${leftNew < s.poolLen && leftNew > 0 ? ` (${leftNew})` : ""}</button>
        </div>
      </div>`;
    };

    const totalQ = totalBankCount();
    return `<div class="card">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <div>
          <h2 style="margin:0">Матрица мастерства · 24 юнита · ${totalQ.toLocaleString("ru-RU")} уникальных заданий</h2>
          <div class="sub">На каждый заход даются <b>10 свежих вопросов без повторов</b>. При сдаче <b>9–10/10</b> блок сразу подсвечивается <b>зелёным</b>!</div>
        </div>
        <div class="row">
          <span class="pill p-ok">Идеал 10/10: ${stAll.perfect}/24</span>
          <span class="pill p-acc">Пройдено ≥9/10: ${stAll.mastered}/24</span>
          <span class="pill p-ok">48ч ✓✓: ${stAll.retained}/24</span>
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
          <div class="kv"><span>Оплаченный TOEFL Home</span><b style="color:#4ADE80">13.01.2027, 10:00 (#1947901270351285)</b></div>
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
                (s) => {
                  const done = !!ST.stepsDone[s.k] || (s.type === "unit" && s.unit && ["perfect", "passed", "retained"].includes(unitStatus(s.unit).code));
                  return `<div class="task" style="${done ? "border-color:rgba(34,197,94,.6);background:rgba(16,185,129,.12);border-radius:10px;padding:8px 10px" : ""}">
              <input type="checkbox" data-cstepchk="${esc(s.k)}" ${done ? "checked" : ""}>
              <div style="flex:1"><div class="t" style="${done ? "color:#86EFAC" : ""}">${done ? "✓ " : ""}${esc(s.t)}</div><div class="d">${esc(s.d)}</div></div>
              <button class="sm ghost" data-launchstep="${esc(s.k)}" data-steptype="${esc(s.type)}" data-stepunit="${esc(s.unit || "")}" data-steptab="${esc(s.tab || "today")}">${done ? "Повторить" : "Открыть →"}</button>
            </div>`;
                }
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
          <div class="sub">Идеал 10/10: <b style="color:#4ADE80">${st.perfect}/24</b> · Пройдено ≥9/10: <b style="color:var(--ok)">${st.mastered}/24</b> · 48ч ✓✓: <b style="color:var(--ok)">${st.retained}/24</b></div>
        </div>
      </div>
      <div class="row">
        <button class="sm ${UI.sub === "matrix" ? "" : "ghost"}" data-cusub="matrix">🧩 Матрица 24 юнитов (${totalBankCount().toLocaleString("ru-RU")} заданий)</button>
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
      b.onclick = () => { openUnitLesson(b.dataset.openunit, false); rerender(); window.scrollTo(0, 0); };
    });
    document.querySelectorAll("[data-directunit]").forEach((b) => {
      b.onclick = () => { openUnitLesson(b.dataset.directunit, true); rerender(); window.scrollTo(0, 0); };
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

    const recordItemSeen = (uid, item, isOk) => {
      const prev = ST.units[uid] || { ruleRead: true, bestOk: 0, bestTypeOk: 0, lastOk: null, passedAt: 0, retained: false, seen: [], recent: [], missed: [], attempts: 0 };
      const id = item._id || item.id || item.q.slice(0, 24);
      const seen = new Set(Array.isArray(prev.seen) ? prev.seen : []);
      const missed = new Set(Array.isArray(prev.missed) ? prev.missed : []);
      const recent = (Array.isArray(prev.recent) ? prev.recent : []).filter((x) => x !== id);
      recent.push(id);
      seen.add(id);
      if (isOk) missed.delete(id); else missed.add(id);
      const poolLen = (C.unit_drills[uid] && C.unit_drills[uid].length) || 60;
      ST.units[uid] = Object.assign({}, prev, {
        seen: seen.size >= poolLen ? recent.slice(-20) : Array.from(seen),
        recent: recent.slice(-30),
        missed: Array.from(missed),
      });
      saveState(ST);
    };

    const sd = document.getElementById("cuStartDrill");
    if (sd) sd.onclick = () => {
      const uid = UI.activeUnit;
      const prev = ST.units[uid] || { ruleRead: true, bestOk: 0, bestTypeOk: 0, lastOk: null, passedAt: 0, retained: false, seen: [], missed: [], attempts: 0 };
      ST.units[uid] = Object.assign({}, prev, { ruleRead: true });
      saveState(ST);
      UI.sessionDrills = pickSessionDrills(uid);
      UI.unitStage = "drill"; UI.drillIdx = 0; UI.drillAns = null; UI.drillSessionOk = 0; UI.drillTypeOk = 0;
      rerender(); window.scrollTo(0, 0);
    };
    const rr = document.getElementById("cuReviewRule");
    if (rr) rr.onclick = () => { UI.unitStage = "rule"; rerender(); };

    document.querySelectorAll("[data-cuopt]").forEach((b) => {
      b.onclick = () => {
        if (UI.drillAns !== null) return;
        const item = UI.sessionDrills[UI.drillIdx];
        UI.drillAns = Number(b.dataset.cuopt);
        const ok = UI.drillAns === item.ans;
        if (ok) UI.drillSessionOk++;
        recordItemSeen(item._contrastUid || UI.activeUnit, item, ok);
        rerender();
      };
    });

    const submitType = () => {
      const inp = document.getElementById("cuTypeInput");
      if (!inp || UI.drillAns !== null) return;
      const item = UI.sessionDrills[UI.drillIdx];
      const val = inp.value.trim();
      if (!val) return;
      const ok = item.accept.some((a) => normAns(a) === normAns(val));
      UI.drillAns = { text: val, ok };
      if (ok) { UI.drillSessionOk++; UI.drillTypeOk++; }
      recordItemSeen(item._contrastUid || UI.activeUnit, item, ok);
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
      const drills = UI.sessionDrills;
      UI.drillAns = null;
      if (UI.drillIdx + 1 >= drills.length) {
        const prev = ST.units[uid] || { ruleRead: true, bestOk: 0, bestTypeOk: 0, retained: false, seen: [], missed: [], attempts: 0 };
        const passedNow = (UI.drillSessionOk >= 9 && UI.drillTypeOk >= 2) || UI.drillSessionOk === drills.length;
        ST.units[uid] = Object.assign({}, prev, {
          ruleRead: true,
          bestOk: Math.max(prev.bestOk || 0, UI.drillSessionOk),
          bestTypeOk: Math.max(prev.bestTypeOk || 0, UI.drillTypeOk),
          lastOk: UI.drillSessionOk,
          lastAttemptAt: Date.now(),
          passedAt: passedNow ? (prev.passedAt || Date.now()) : prev.passedAt || 0,
          retained: passedNow ? !!prev.retained : false,
          attempts: (prev.attempts || 0) + 1,
        });
        // Автоматически помечаем шаг этого юнита (и если это был быстрый повтор) как выполненный!
        if (passedNow && C.course_30) {
          C.course_30.forEach((d) => {
            (d.steps || []).forEach((s) => {
              if (s.type === "unit" && s.unit === uid) ST.stepsDone[s.k] = true;
            });
          });
        }
        if (UI.activeReviewStepKey) {
          ST.stepsDone[UI.activeReviewStepKey] = true;
          UI.activeReviewStepKey = null;
        }
        saveState(ST);
        UI.unitStage = "summary";
      } else UI.drillIdx++;
      rerender();
    };
    const np = document.getElementById("cuNextPlan");
    if (np) np.onclick = () => { if (window.ETS_LAUNCH_NEXT) window.ETS_LAUNCH_NEXT(); else goTab("today"); };
    const mn = document.getElementById("cuMoreNew");
    if (mn) mn.onclick = () => { openUnitLesson(UI.activeUnit, true); rerender(); window.scrollTo(0, 0); };
    const ru = document.getElementById("cuRetryUnit");
    if (ru) ru.onclick = () => { openUnitLesson(UI.activeUnit, false); rerender(); window.scrollTo(0, 0); };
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
    openQuickReview: (uid, stepKey) => { UI.activeReviewStepKey = stepKey || null; openUnitLesson(uid, true); },
    openDiagnostic,
    openRetention,
    getDayPlan,
    getExtraMasteredForDate,
    isStepDone,
    stepProgress,
    summaryStats,
    unitStatus,
    loadState: () => ST,
    reloadState: () => { ST = loadState(); },
    markStepDone: (k) => { ST.stepsDone[k] = true; saveState(ST); },
    getMascot: () => ST.mascot || "",
    setMascot: (id) => { ST.mascot = String(id || ""); ST.mascotUpdatedAt = Date.now(); saveState(ST); },
    setLiveOverrides,
    getLiveOverrides: () => LIVE_OVERRIDES,
    getSkillRadar: computeSkillRadar,
    getLiveBands: (day) => computeSkillRadar(day || isoOfTs(Date.now())).bands,
    getFocusOverride,
    setFocusOverride,
    previewExtraRound,
    addExtraRound,
  };
})();
