/* TOEFL_CHARTS.js — Наглядные столбчатые графики подразделов с оптимальными планками SFU
   и классические X/Y-графики динамики по ВСЕМ результатам за всё время (с 12.12.2026 по сегодня)
   для вкладки «Прогресс» (Характеристика) и каждого из 4 разделов (Reading, Listening, Writing, Speaking). */
window.ETS_CHARTS = (function () {
  "use strict";

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* Оптимальная стратегия SFU (4.5 Overall, каждая секция ≥ 4.0):
     Reading 4.5 + Listening 4.5 + Writing 4.0 + Speaking 4.0 = 17.0 / 4 = 4.25 → 4.5 Overall! */
  const SUBMODULES = [
    // Reading (цель секции: 4.5)
    { key: "read_ctw", sec: "R", secId: "reading", subKey: "ctw", name: "Complete the Words", short: ["Complete", "Words"], color: "#2563EB", target: 4.5, targetHint: "≥ 75% (Module 2 Hard)", mockKey: "Complete the Words" },
    { key: "read_daily", sec: "R", secId: "reading", subKey: "daily", name: "Read in Daily Life", short: ["Daily", "Life"], color: "#3B82F6", target: 5.0, targetHint: "≥ 80% (твоя сильная)", mockKey: "Read in Daily Life" },
    { key: "read_academic", sec: "R", secId: "reading", subKey: "academic", name: "Academic Passages", short: ["Academic", "Read"], color: "#1D4ED8", target: 4.5, targetHint: "≥ 72% (6–7 из 9)", mockKey: "Read an Academic Passage" },

    // Listening (цель секции: 4.5)
    { key: "list_choose", sec: "L", secId: "listening", subKey: "choose", name: "Choose a Response", short: ["Choose", "Resp."], color: "#059669", target: 5.0, targetHint: "≥ 80% (бытовой слух)", mockKey: "Listen and Choose a Response" },
    { key: "list_conversations", sec: "L", secId: "listening", subKey: "conversations", name: "Conversations", short: ["Conver-", "sations"], color: "#10B981", target: 4.5, targetHint: "≥ 75% (диалоги)", mockKey: "Conversation" },
    { key: "list_announcements", sec: "L", secId: "listening", subKey: "announcements", name: "Announcements", short: ["Announ-", "cements"], color: "#0D9488", target: 4.5, targetHint: "≥ 75% (объявления)", mockKey: "Announcement" },
    { key: "list_talks", sec: "L", secId: "listening", subKey: "talks", name: "Academic Talks", short: ["Academic", "Talks"], color: "#047857", target: 4.5, targetHint: "≥ 72% (лекции)", mockKey: "Academic Talk" },

    // Writing (цель секции: 4.0)
    { key: "write_bas", sec: "W", secId: "writing", subKey: "bas", name: "Build a Sentence", short: ["Build", "Sent."], color: "#D97706", target: 4.5, targetHint: "≥ 75–80% (8/10)", mockKey: null },
    { key: "write_email", sec: "W", secId: "writing", subKey: "email", name: "Write an Email", short: ["Write", "Email"], color: "#F59E0B", target: 4.0, targetHint: "≥ 3.5–4/5 (3 буллета)", mockKey: null },
    { key: "write_disc", sec: "W", secId: "writing", subKey: "disc", name: "Academic Discussion", short: ["Academic", "Disc."], color: "#B45309", target: 4.0, targetHint: "≥ 3.5–4/5 (пример)", mockKey: null },

    // Speaking (цель секции: 4.0)
    { key: "spk_lnr", sec: "S", secId: "speaking", subKey: "lnr", name: "Listen & Repeat", short: ["Listen &", "Repeat"], color: "#DC2626", target: 4.0, targetHint: "≥ 23/35 (#1–#4 на 16+)", mockKey: null },
    { key: "spk_ti", sec: "S", secId: "speaking", subKey: "ti", name: "Take an Interview", short: ["Take", "Interview"], color: "#E11D48", target: 4.0, targetHint: "≥ 13–14/20 (Q3–Q4 ≥ 3)", mockKey: null },
  ];

  const SEC_META = {
    R: { id: "reading", title: "Reading", icon: "📖", target: 4.5, color: "#2563EB" },
    L: { id: "listening", title: "Listening", icon: "🎧", target: 4.5, color: "#059669" },
    W: { id: "writing", title: "Writing", icon: "✍️", target: 4.0, color: "#D97706" },
    S: { id: "speaking", title: "Speaking", icon: "🎤", target: 4.0, color: "#DC2626" },
  };

  /* Подтверждённая стартовая точка из Magoosh TOEFL Test 1 (12.12.2026) */
  const MAGOOSH_TS = new Date(2026, 11, 12, 11, 20, 0).getTime();
  const MAGOOSH_BASELINES = {
    read_daily: { ts: MAGOOSH_TS, correct: 11, max: 13, band: 5.0, rawLabel: "11/13 (85%)", label: "Magoosh Test 1", isBaseline: true },
    read_academic: { ts: MAGOOSH_TS, correct: 0, max: 5, band: 1.0, rawLabel: "0/5 (не успел)", label: "Magoosh Test 1", isBaseline: true },
    list_choose: { ts: MAGOOSH_TS, correct: 11, max: 15, band: 4.5, rawLabel: "11/15 (73%)", label: "Magoosh Test 1", isBaseline: true },
    list_announcements: { ts: MAGOOSH_TS, correct: 3, max: 8, band: 3.0, rawLabel: "3/8 (38%)", label: "Magoosh Test 1", isBaseline: true },
    write_bas: { ts: MAGOOSH_TS, correct: 5, max: 10, band: 3.5, rawLabel: "5/10 (50%)", label: "Magoosh Test 1", isBaseline: true },
    write_email: { ts: MAGOOSH_TS, band: 3.5, raw5: 3, rawLabel: "3/5", label: "Magoosh Test 1", isBaseline: true },
    write_disc: { ts: MAGOOSH_TS, band: 2.5, raw5: 2, rawLabel: "2/5", label: "Magoosh Test 1", isBaseline: true },
    spk_lnr: { ts: MAGOOSH_TS, band: 2.5, rawLabel: "2.5/5", label: "Magoosh Test 1", isBaseline: true },
    spk_ti: { ts: MAGOOSH_TS, band: 2.5, rawLabel: "2.5/5", label: "Magoosh Test 1", isBaseline: true },
  };

  function practiceBand(c, m, sec) {
    if (window.ETS_CHECK && typeof window.ETS_CHECK.practiceBand === "function") {
      const b = window.ETS_CHECK.practiceBand(c, m, sec);
      if (Number.isFinite(b)) return b;
    }
    if (!(m > 0)) return null;
    const r = Math.max(0, Math.min(1, c / m));
    return Math.max(1, Math.min(6, Math.round((1 + r * 5) * 2) / 2));
  }

  function raw5ToBand(raw5) {
    if (window.ETS_CHECK && typeof window.ETS_CHECK.raw5ToApproxBand === "function") {
      const b = window.ETS_CHECK.raw5ToApproxBand(raw5);
      if (Number.isFinite(b)) return b;
    }
    if (!Number.isFinite(raw5)) return null;
    return Math.max(1, Math.min(6, Math.round((raw5 + 0.5) * 2) / 2));
  }

  function fmtDateShort(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    return String(d.getDate()).padStart(2, "0") + "." + String(d.getMonth() + 1).padStart(2, "0");
  }

  function fmtDateTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    return (
      fmtDateShort(ts) +
      " " +
      String(d.getHours()).padStart(2, "0") +
      ":" +
      String(d.getMinutes()).padStart(2, "0")
    );
  }

  function isoDay(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }

  function roundHalf(v) {
    return Math.max(0, Math.min(6, Math.round(v * 2) / 2));
  }

  /* Собирает ВСЕ исторические точки за всё время для всех 12 подразделов */
  function collectAllSubmoduleData(state) {
    const S = state || {};
    const log = Array.isArray(S.studioLog) ? S.studioLog : [];
    const sm = S.sectionMocks && typeof S.sectionMocks === "object" ? S.sectionMocks : {};
    const result = {};

    // Вспомогательная выгрузка из sectionMocks.byType
    const mockPtsBySub = {};
    for (const [mid, mObj] of Object.entries(sm)) {
      if (!mObj || typeof mObj !== "object") continue;
      for (const secLower of ["r", "l"]) {
        const sv = mObj[secLower];
        if (!sv || !sv.byType || typeof sv.byType !== "object") continue;
        const ts = sv.ts || Date.now();
        for (const sub of SUBMODULES) {
          if (!sub.mockKey) continue;
          const bt = sv.byType[sub.mockKey];
          if (bt && Number.isFinite(bt.correct) && bt.max > 0) {
            const b = practiceBand(bt.correct, bt.max, sub.sec);
            mockPtsBySub[sub.key] ||= [];
            mockPtsBySub[sub.key].push({
              ts,
              dateIso: isoDay(ts),
              val: b,
              correct: bt.correct,
              max: bt.max,
              rawLabel: `${bt.correct}/${bt.max} (${Math.round((100 * bt.correct) / bt.max)}%)`,
              label: `Пробник ${fmtDateShort(ts)}`,
              isMock: true,
            });
          }
        }
      }
    }

    for (const sub of SUBMODULES) {
      const pts = [];
      const base = MAGOOSH_BASELINES[sub.key];
      if (base) {
        pts.push(Object.assign({ dateIso: isoDay(base.ts), val: base.band }, base));
      }

      if (sub.sec === "R" || sub.sec === "L") {
        // Все записи из studioLog + sectionMocks
        for (const row of log) {
          if (!row || row.kind !== sub.key) continue;
          if (!Number.isFinite(row.correct) || !(row.max > 0)) continue;
          const ts = row.ts || row.updatedAt || 0;
          if (!ts) continue;
          const b = practiceBand(row.correct, row.max, sub.sec);
          if (!Number.isFinite(b)) continue;
          pts.push({
            ts,
            dateIso: isoDay(ts),
            val: b,
            correct: row.correct,
            max: row.max,
            rawLabel: `${row.correct}/${row.max} (${Math.round((100 * row.correct) / row.max)}%)`,
            label: String(row.id || sub.name),
          });
        }
        if (mockPtsBySub[sub.key]) pts.push(...mockPtsBySub[sub.key]);
      } else if (sub.key === "write_bas") {
        // Группируем все S.bas за всё время в реальные сессии (пауза > 20 мин или смена дня = новая точка)
        const purgedWins = [
          { kind: "bas", fromTs: 1798299290000, toTs: 1798300420000 },
          ...(Array.isArray(S.purgedWindows) ? S.purgedWindows : []),
        ].filter((w) => w && w.kind === "bas" && Number.isFinite(w.fromTs) && Number.isFinite(w.toTs));
        const isPurgedBas = (ts) => purgedWins.some((w) => ts >= w.fromTs && ts <= w.toTs);
        const items = (Array.isArray(S.bas) ? S.bas : [])
          .filter((x) => x && x.ts && !isPurgedBas(x.ts))
          .slice()
          .sort((a, b) => (a.ts || 0) - (b.ts || 0));
        const sessions = [];
        let cur = null;
        for (const it of items) {
          const day = isoDay(it.ts);
          if (!cur || cur.day !== day || it.ts - cur.lastTs > 20 * 60 * 1000 || cur.n >= 10) {
            if (cur && cur.n >= 3) sessions.push(cur);
            cur = { day, ts: it.ts, lastTs: it.ts, ok: 0, n: 0 };
          }
          cur.n++;
          if (it.ok) cur.ok++;
          cur.lastTs = it.ts;
        }
        if (cur && cur.n >= 3) sessions.push(cur);
        for (const s of sessions) {
          const b = practiceBand(s.ok, s.n, "W");
          pts.push({
            ts: s.lastTs,
            dateIso: s.day,
            val: b,
            correct: s.ok,
            max: s.n,
            rawLabel: `${s.ok}/${s.n} (${Math.round((100 * s.ok) / s.n)}%)`,
            label: `Сет BAS (${s.n} шт.)`,
          });
        }
      } else if (sub.key === "write_email" || sub.key === "write_disc") {
        const arr = Array.isArray(S[sub.subKey]) ? S[sub.subKey] : [];
        // Убираем технические дубли одного id в один день: оставляем лучшую/AI-оценённую запись дня
        const sorted = arr
          .filter((r) => r && r.ts && r.status !== "ungraded" && (r.words == null || r.words >= 35))
          .slice()
          .sort((a, b) => (a.ts || 0) - (b.ts || 0));
        const byIdDay = new Map();
        for (const r of sorted) {
          const hasRaw5 = Number.isFinite(r.raw5) && r.raw5 >= 0 && r.raw5 <= 5;
          const hasBand = Number.isFinite(r.band6) || Number.isFinite(r.band);
          if (!hasRaw5 && !hasBand) continue;
          const val = hasRaw5
            ? raw5ToBand(r.raw5)
            : Number.isFinite(r.band6)
            ? r.band6
            : r.band;
          if (!Number.isFinite(val) || val <= 0) continue;
          const isAi = r.ai === true || r.graderSource === "local_llm" || r.graderSource === "gemini";
          const dk = `${r.id || r.ts}|${isoDay(r.ts)}`;
          const prev = byIdDay.get(dk);
          if (!prev || (isAi && !prev.isAi) || (isAi === prev.isAi && r.ts >= prev.ts)) {
            byIdDay.set(dk, {
              ts: r.ts,
              dateIso: isoDay(r.ts),
              val,
              raw5: hasRaw5 ? r.raw5 : null,
              isAi,
              rawLabel: hasRaw5
                ? `${r.raw5}/5 · ${r.words || "?"} сл.${isAi ? " (AI)" : ""}`
                : `${val.toFixed(1)}/6 · ${r.words || "?"} сл.`,
              label: String(r.subject || r.id || sub.name).slice(0, 34),
            });
          }
        }
        pts.push(...Array.from(byIdDay.values()));
      } else if (sub.key === "spk_lnr" || sub.key === "spk_ti") {
        const isLnr = sub.key === "spk_lnr";
        const maxPts = isLnr ? 35 : 20;
        const minAnswered = isLnr ? 4 : 2;
        const arr = (Array.isArray(S[sub.subKey]) ? S[sub.subKey] : [])
          .filter((r) => r && r.ts)
          .slice()
          .sort((a, b) => (a.ts || 0) - (b.ts || 0));
        const dedup = [];
        for (const r of arr) {
          const nums = Array.isArray(r.scores) ? r.scores.filter((x) => Number.isFinite(x)) : [];
          let sum = null;
          let den = maxPts;
          if (nums.length >= minAnswered) {
            sum = nums.reduce((a, b) => a + b, 0);
            den = isLnr ? Math.max(35, nums.length * 5) : nums.length * 5;
          } else if (Number.isFinite(r.total) && r.total >= (isLnr ? 8 : 5) && !Array.isArray(r.scores)) {
            sum = r.total;
            den = maxPts;
          }
          if (sum === null || !(den > 0)) continue;
          // Скрываем очевидные технические дубли-клики с тем же id и тем же баллом в течение 15 минут (как баг 21.12)
          const last = dedup[dedup.length - 1];
          if (last && last._id && last._id === r.id && last.correct === sum && Math.abs(r.ts - last.ts) < 15 * 60 * 1000) {
            continue;
          }
          const b = practiceBand(sum, den, "S");
          dedup.push({
            _id: r.id,
            ts: r.ts,
            dateIso: isoDay(r.ts),
            val: b,
            correct: sum,
            max: den,
            answered: nums.length || (isLnr ? 7 : 4),
            rawLabel: `${sum}/${den} (${Math.round((100 * sum) / den)}%)`,
            label: String(r.id || sub.name),
          });
        }
        pts.push(...dedup);
      }

      pts.sort((a, b) => (a.ts || 0) - (b.ts || 0));

      // Расчёт честного текущего балла (currentBand) по последним реальным попыткам
      const realPts = pts.filter((p) => !p.isBaseline);
      let currentBand = null;
      let currentSubTxt = "нет данных";

      if (sub.sec === "R" || sub.sec === "L") {
        // Берём последние до 6 записей (но если их мало и суммарно < 5 вопросов, добираем более ранние реальные)
        let slice = realPts.slice(-6);
        let sumC = slice.reduce((a, p) => a + (p.correct || 0), 0);
        let sumM = slice.reduce((a, p) => a + (p.max || 0), 0);
        if (sumM < 5 && realPts.length > slice.length) {
          slice = realPts;
          sumC = slice.reduce((a, p) => a + (p.correct || 0), 0);
          sumM = slice.reduce((a, p) => a + (p.max || 0), 0);
        }
        if (sumM === 0 && pts.length) {
          sumC = pts[0].correct || 0;
          sumM = pts[0].max || 0;
        }
        if (sumM > 0) {
          currentBand = practiceBand(sumC, sumM, sub.sec);
          currentSubTxt = `${Math.round((100 * sumC) / sumM)}% (${sumC}/${sumM})`;
        }
      } else if (sub.key === "write_bas") {
        // Последние 30 пунктов S.bas (наиболее честный текущий уровень, без удалённых сессий)
        const purgedWins = [
          { kind: "bas", fromTs: 1798299290000, toTs: 1798300420000 },
          ...(Array.isArray(S.purgedWindows) ? S.purgedWindows : []),
        ].filter((w) => w && w.kind === "bas" && Number.isFinite(w.fromTs) && Number.isFinite(w.toTs));
        const isPurgedBas = (ts) => purgedWins.some((w) => ts >= w.fromTs && ts <= w.toTs);
        const basAll = (Array.isArray(S.bas) ? S.bas : [])
          .filter((x) => x && !isPurgedBas(x.ts))
          .slice()
          .sort((a, b) => (a.ts || 0) - (b.ts || 0));
        const last30 = basAll.slice(-30);
        if (last30.length) {
          const ok = last30.filter((x) => x.ok).length;
          currentBand = practiceBand(ok, last30.length, "W");
          currentSubTxt = `${Math.round((100 * ok) / last30.length)}% (${ok}/${last30.length})`;
        } else if (pts.length) {
          currentBand = pts[pts.length - 1].val;
          currentSubTxt = pts[pts.length - 1].rawLabel;
        }
      } else if (sub.key === "write_email" || sub.key === "write_disc") {
        const aiOnly = realPts.filter((p) => p.isAi);
        const pool = aiOnly.length ? aiOnly.slice(-3) : realPts.slice(-3);
        const src = pool.length ? pool : pts.slice(-1);
        if (src.length) {
          const avg = src.reduce((a, p) => a + p.val, 0) / src.length;
          currentBand = roundHalf(avg);
          const avg5 = src.filter((p) => Number.isFinite(p.raw5));
          currentSubTxt = avg5.length
            ? `${(avg5.reduce((a, p) => a + p.raw5, 0) / avg5.length).toFixed(1)}/5 (AI)`
            : `${currentBand.toFixed(1)}/6`;
        }
      } else if (sub.key === "spk_lnr" || sub.key === "spk_ti") {
        const isLnr = sub.key === "spk_lnr";
        const fullOnly = realPts.filter((p) => (isLnr ? p.answered >= 6 : p.answered >= 4));
        const pool = (fullOnly.length ? fullOnly : realPts).slice(-5);
        if (pool.length) {
          const sumC = pool.reduce((a, p) => a + (p.correct || 0), 0);
          const sumM = pool.reduce((a, p) => a + (p.max || 0), 0);
          currentBand = practiceBand(sumC, sumM, "S");
          const avgRaw = Math.round((sumC / sumM) * (isLnr ? 35 : 20));
          currentSubTxt = `ср. ${avgRaw}/${isLnr ? 35 : 20}`;
        } else if (pts.length) {
          currentBand = pts[pts.length - 1].val;
          currentSubTxt = pts[pts.length - 1].rawLabel;
        }
      }

      const firstVal = pts.length ? pts[0].val : null;
      const deltaAll =
        Number.isFinite(currentBand) && Number.isFinite(firstVal)
          ? Math.round((currentBand - firstVal) * 10) / 10
          : null;
      const gap = Number.isFinite(currentBand) ? Math.round((sub.target - currentBand) * 10) / 10 : sub.target;

      result[sub.key] = {
        meta: sub,
        points: pts,
        realCount: realPts.length,
        currentBand,
        currentSubTxt,
        deltaAll,
        gap,
        reached: Number.isFinite(currentBand) && currentBand >= sub.target,
      };
    }

    return result;
  }

  /* 1. Столбчатый SVG-график «Все 12 подразделов vs Оптимальная планка SFU» для Характеристики */
  function renderOverviewBarChart(allData) {
    const W = 760;
    const H = 264;
    const padL = 36;
    const padR = 18;
    const padT = 36;
    const padB = 58;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yOf = (v) => padT + plotH * (1 - Math.max(0, Math.min(6, v)) / 6);

    // Позиции 12 столбцов с небольшими зазорами между 4 секциями
    const groups = [
      { sec: "R", keys: ["read_ctw", "read_daily", "read_academic"] },
      { sec: "L", keys: ["list_choose", "list_conversations", "list_announcements", "list_talks"] },
      { sec: "W", keys: ["write_bas", "write_email", "write_disc"] },
      { sec: "S", keys: ["spk_lnr", "spk_ti"] },
    ];
    const totalCols = 12;
    const groupGap = 18;
    const totalGaps = groupGap * (groups.length - 1);
    const colSlot = (plotW - totalGaps) / totalCols;
    const barW = Math.min(36, colSlot * 0.64);

    let cursorX = padL;
    const slots = [];
    const groupBands = [];

    for (const g of groups) {
      const gStart = cursorX;
      for (const k of g.keys) {
        const cx = cursorX + colSlot / 2;
        slots.push({ key: k, cx, x: cx - barW / 2, w: barW, d: allData[k] });
        cursorX += colSlot;
      }
      const gEnd = cursorX;
      groupBands.push({ sec: g.sec, x1: gStart, x2: gEnd, mid: (gStart + gEnd) / 2 });
      cursorX += groupGap;
    }

    const barColorOf = (d) => {
      if (!Number.isFinite(d.currentBand)) return "#94A3B8";
      if (d.gap <= 0) return "#16A34A";
      if (d.gap <= 0.5) return "#F59E0B";
      return "#DC2626";
    };

    const reachedList = SUBMODULES.map((s) => allData[s.key]).filter((d) => d.reached);
    const closeList = SUBMODULES.map((s) => allData[s.key]).filter((d) => !d.reached && d.gap <= 0.5);
    const urgentList = SUBMODULES.map((s) => allData[s.key]).filter((d) => !d.reached && d.gap > 0.5);

    const svg = `<svg class="bar-chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Столбчатый график всех 12 подразделов TOEFL с оптимальными планками">
      <!-- Лёгкая подсветка 4 секций -->
      ${groupBands
        .map((gb, gi) => {
          const sm = SEC_META[gb.sec];
          const sep =
            gi > 0
              ? `<line x1="${(gb.x1 - groupGap / 2).toFixed(1)}" y1="${padT - 12}" x2="${(gb.x1 - groupGap / 2).toFixed(1)}" y2="${(H - padB + 4).toFixed(1)}" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 3"/>`
              : "";
          return `${sep}
            <rect x="${(gb.x1 + 2).toFixed(1)}" y="${padT}" width="${(gb.x2 - gb.x1 - 4).toFixed(1)}" height="${plotH}" rx="8" fill="${sm.color}" opacity="0.045"/>
            <text x="${gb.mid.toFixed(1)}" y="15" text-anchor="middle" font-size="11" font-weight="800" fill="${sm.color}">${sm.icon} ${sm.title} · цель ${sm.target.toFixed(1)}</text>`;
        })
        .join("")}

      <!-- Горизонтальная сетка и ось Y (0..6) -->
      ${[0, 1, 2, 3, 4, 5, 6]
        .map((t) => {
          const y = yOf(t).toFixed(1);
          const isFour = t === 4;
          return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${isFour ? "var(--mut)" : "var(--line)"}" stroke-width="${isFour ? "1.1" : "1"}" stroke-dasharray="${isFour ? "2 3" : ""}" opacity="${isFour ? "0.55" : "0.9"}"/>
            <text x="${padL - 7}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" font-size="10" font-weight="${isFour ? "800" : "600"}" fill="var(--mut)">${t}</text>`;
        })
        .join("")}
      <!-- Классические оси Y и X со стрелками -->
      <line x1="${padL}" y1="${padT - 8}" x2="${padL}" y2="${H - padB}" stroke="var(--ink-soft)" stroke-width="1.4"/>
      <polygon points="${padL},${padT - 12} ${padL - 3.5},${padT - 5} ${padL + 3.5},${padT - 5}" fill="var(--ink-soft)"/>
      <line x1="${padL}" y1="${H - padB}" x2="${W - padR + 4}" y2="${H - padB}" stroke="var(--ink-soft)" stroke-width="1.4"/>
      <polygon points="${W - padR + 8},${H - padB} ${W - padR + 1},${H - padB - 3.5} ${W - padR + 1},${H - padB + 3.5}" fill="var(--ink-soft)"/>

      <!-- 12 столбцов + зона дотягивания + оптимальная планка -->
      ${slots
        .map((sl) => {
          const d = sl.d;
          const m = d.meta;
          const cur = Number.isFinite(d.currentBand) ? d.currentBand : 0;
          const col = barColorOf(d);
          const yCur = yOf(cur);
          const yBase = yOf(0);
          const yTgt = yOf(m.target);
          const hCur = Math.max(cur > 0 ? 4 : 0, yBase - yCur);
          const hTgt = Math.max(0, yBase - yTgt);
          const gapHtml =
            !d.reached && hTgt > hCur
              ? `<rect x="${sl.x.toFixed(1)}" y="${yTgt.toFixed(1)}" width="${sl.w.toFixed(1)}" height="${(yCur - yTgt).toFixed(1)}" rx="5" fill="${col}" opacity="0.14" stroke="${col}" stroke-width="1" stroke-dasharray="3 2"/>`
              : "";
          const badgeY = Math.min(yCur, yTgt) - 6;
          const statusTxt = d.reached ? "✓" : `-${d.gap.toFixed(1)}`;
          const statusCol = d.reached ? "#16A34A" : d.gap <= 0.5 ? "#B45309" : "#DC2626";
          const tip = `${m.name}: сейчас ${Number.isFinite(d.currentBand) ? d.currentBand.toFixed(1) : "—"}/6 (${d.currentSubTxt}) · Оптимальная планка: ${m.target.toFixed(1)}/6 (${m.targetHint}) · Всего точек: ${d.points.length}`;
          return `<g class="bar-col-hit" data-bar-sub="${m.key}" style="cursor:pointer">
            <title>${esc(tip)}</title>
            ${gapHtml}
            ${hCur > 0 ? `<rect x="${sl.x.toFixed(1)}" y="${yCur.toFixed(1)}" width="${sl.w.toFixed(1)}" height="${hCur.toFixed(1)}" rx="5" fill="${col}" opacity="0.92"/>` : ""}
            <!-- Оптимальная планка (жирная зелёная отсечка поверх столбца) -->
            <line x1="${(sl.x - 4).toFixed(1)}" y1="${yTgt.toFixed(1)}" x2="${(sl.x + sl.w + 4).toFixed(1)}" y2="${yTgt.toFixed(1)}" stroke="#0F766E" stroke-width="2.6" stroke-linecap="round"/>
            <circle cx="${(sl.x - 4).toFixed(1)}" cy="${yTgt.toFixed(1)}" r="2" fill="#0F766E"/>
            <circle cx="${(sl.x + sl.w + 4).toFixed(1)}" cy="${yTgt.toFixed(1)}" r="2" fill="#0F766E"/>
            <!-- Подпись текущего балла -->
            <text x="${sl.cx.toFixed(1)}" y="${Math.max(padT - 2, badgeY).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="900" fill="var(--ink)">${Number.isFinite(d.currentBand) ? d.currentBand.toFixed(1) : "—"}</text>
            <!-- Подпись планки внутри или рядом -->
            <text x="${sl.cx.toFixed(1)}" y="${(H - padB + 13).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">${esc(m.short[0])}</text>
            <text x="${sl.cx.toFixed(1)}" y="${(H - padB + 24).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ink)">${esc(m.short[1])}</text>
            <text x="${sl.cx.toFixed(1)}" y="${(H - padB + 36).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="${statusCol}">${statusTxt} <tspan fill="var(--mut)" font-weight="600">/ ${m.target.toFixed(1)}</tspan></text>
          </g>`;
        })
        .join("")}
    </svg>`;

    return `<div class="card sub-bar-card">
      <div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;margin-bottom:8px">
        <div>
          <h2 style="margin:0">📊 Все 12 подразделов TOEFL vs оптимальная планка SFU</h2>
          <div class="sub" style="margin-top:2px">Цветной столбец — твой текущий уровень · <b>бирюзовая черта</b> — оптимальная планка для <b>4.5 Overall</b> (<code>R 4.5 · L 4.5 · W 4.0 · S 4.0</code>) · клик по столбцу открывает его график</div>
        </div>
        <div class="bar-legend-pills">
          <span class="pill p-ok">✓ Взято: ${reachedList.length}/12</span>
          <span class="pill p-warn">🟡 Ещё +0.5: ${closeList.length}</span>
          <span class="pill p-bad">🔴 Приоритет +1.0: ${urgentList.length}</span>
        </div>
      </div>
      <div class="bar-scroll-wrap">${svg}</div>
      <div class="bar-priority-grid">
        ${urgentList.length ? `<div class="bar-prio-box prio-red"><b>🔴 Дотянуть в первую очередь (+1.0):</b> ${urgentList.map((d) => `<span>${esc(d.meta.name)} <b>${Number.isFinite(d.currentBand) ? d.currentBand.toFixed(1) : "—"} → ${d.meta.target.toFixed(1)}</b></span>`).join(" · ")}</div>` : ""}
        ${closeList.length ? `<div class="bar-prio-box prio-amber"><b>🟡 В полушаге от цели (+0.5):</b> ${closeList.map((d) => `<span>${esc(d.meta.name)} <b>${d.currentBand.toFixed(1)} → ${d.meta.target.toFixed(1)}</b></span>`).join(" · ")}</div>` : ""}
        ${reachedList.length ? `<div class="bar-prio-box prio-ok"><b>✅ Планка взята (поддерживать):</b> ${reachedList.map((d) => `<span>${esc(d.meta.name)} <b>${d.currentBand.toFixed(1)}/${d.meta.target.toFixed(1)}</b></span>`).join(" · ")}</div>` : ""}
      </div>
    </div>`;
  }

  /* 2. Классический X/Y-график (ось X = все попытки за всё время, ось Y = 0..6, точки + линия + тренд + планка) */
  function renderSubmoduleXYCard(subData, opts) {
    const o = opts || {};
    const m = subData.meta;
    const pts = subData.points || [];
    const compact = !!o.compact;
    const W = compact ? 340 : 380;
    const H = compact ? 154 : 168;
    const padL = 30;
    const padR = 16;
    const padT = 18;
    const padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yOf = (v) => padT + plotH * (1 - Math.max(0, Math.min(6, v)) / 6);
    const xOf = (i) => {
      if (pts.length <= 1) return padL + plotW / 2;
      return padL + (i / (pts.length - 1)) * plotW;
    };

    const yTgt = yOf(m.target);
    const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(p.val).toFixed(1)}`).join(" ");
    const areaPath =
      pts.length >= 2
        ? `${linePath} L${xOf(pts.length - 1).toFixed(1)},${yOf(0).toFixed(1)} L${xOf(0).toFixed(1)},${yOf(0).toFixed(1)} Z`
        : "";

    // Плавный тренд (скользящее среднее по 4 точкам), если замеров ≥ 6 — сразу виден реальный вектор!
    let trendPath = "";
    if (pts.length >= 6) {
      const win = Math.min(4, Math.max(3, Math.floor(pts.length / 4)));
      const tPts = pts.map((_, i) => {
        const from = Math.max(0, i - win + 1);
        let s = 0;
        for (let j = from; j <= i; j++) s += pts[j].val;
        return { i, v: s / (i - from + 1) };
      });
      trendPath = tPts.map((tp, idx) => `${idx === 0 ? "M" : "L"}${xOf(tp.i).toFixed(1)},${yOf(tp.v).toFixed(1)}`).join(" ");
    }

    // Выбираем 3–5 непересекающихся меток дат на оси X
    const xIdx = [];
    if (pts.length === 1) xIdx.push(0);
    else if (pts.length <= 5) {
      for (let i = 0; i < pts.length; i++) xIdx.push(i);
    } else {
      const steps = 4;
      for (let s = 0; s <= steps; s++) {
        const idx = Math.round((s * (pts.length - 1)) / steps);
        if (!xIdx.includes(idx)) xIdx.push(idx);
      }
    }

    const gradId = `xyg_${m.key}_${compact ? "c" : "f"}`;
    const curVal = Number.isFinite(subData.currentBand) ? subData.currentBand : null;
    const statusBadge = subData.reached
      ? `<span class="xy-pill ok">✓ цель ${m.target.toFixed(1)}</span>`
      : `<span class="xy-pill ${subData.gap <= 0.5 ? "warn" : "bad"}">ещё +${subData.gap.toFixed(1)} до ${m.target.toFixed(1)}</span>`;
    const deltaBadge =
      subData.deltaAll !== null && pts.length >= 2
        ? `<span class="xy-delta ${subData.deltaAll > 0 ? "up" : subData.deltaAll < 0 ? "down" : ""}">${subData.deltaAll > 0 ? "+" : ""}${subData.deltaAll.toFixed(1)}</span>`
        : "";
    const lastPt = pts.length ? pts[pts.length - 1] : null;
    const defaultInspect = lastPt
      ? `Последний: ${fmtDateTime(lastPt.ts)} · ${lastPt.label} · ${lastPt.rawLabel} → ${lastPt.val.toFixed(1)}/6 (всего точек: ${pts.length})`
      : "Пока нет замеров — сделай первую попытку";

    const rDot = pts.length > 24 ? 2.6 : pts.length > 12 ? 3.2 : 3.8;

    return `<div class="xy-card ${o.active ? "active" : ""}" id="xycard_${m.key}_${compact ? "s" : "a"}" data-xy-sub="${m.key}">
      <div class="xy-head">
        <div class="xy-title-wrap">
          <div class="xy-title">${esc(m.name)}</div>
          <div class="xy-sub">${esc(subData.currentSubTxt)} · планка <b>${m.target.toFixed(1)}</b> (${esc(m.targetHint)})</div>
        </div>
        <div class="xy-right">
          <div class="xy-val-row">
            <b class="xy-val" style="color:${curVal !== null ? (subData.reached ? "var(--ok-ink)" : subData.gap <= 0.5 ? "var(--warn-ink)" : "var(--bad-ink)") : "var(--mut)"}">${curVal !== null ? curVal.toFixed(1) : "—"}</b><span class="sub" style="font-size:11px">/6</span>${deltaBadge}
          </div>
          ${statusBadge}
        </div>
      </div>

      ${
        pts.length
          ? `<svg class="xy-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="График ${esc(m.name)}">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${m.color}" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="${m.color}" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        <!-- Сетка Y (0, 2, 4, 6) -->
        ${[0, 1, 2, 3, 4, 5, 6]
          .map((t) => {
            const y = yOf(t).toFixed(1);
            const showNum = t % 2 === 0;
            return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--line)" stroke-width="${showNum ? 1 : 0.6}" opacity="${showNum ? 0.9 : 0.45}"/>` +
              (showNum ? `<text x="${padL - 6}" y="${(Number(y) + 3.2).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--mut)">${t}</text>` : "");
          })
          .join("")}
        <!-- Классические оси X и Y со стрелками -->
        <line x1="${padL}" y1="${padT - 8}" x2="${padL}" y2="${H - padB}" stroke="var(--ink-soft)" stroke-width="1.35"/>
        <polygon points="${padL},${padT - 12} ${padL - 3},${padT - 5} ${padL + 3},${padT - 5}" fill="var(--ink-soft)"/>
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR + 5}" y2="${H - padB}" stroke="var(--ink-soft)" stroke-width="1.35"/>
        <polygon points="${W - padR + 9},${H - padB} ${W - padR + 2},${H - padB - 3} ${W - padR + 2},${H - padB + 3}" fill="var(--ink-soft)"/>
        <text x="${padL + 5}" y="${padT - 5}" font-size="8.5" font-weight="700" fill="var(--mut)">Y · балл</text>
        <text x="${W - padR}" y="${(H - padB - 4).toFixed(1)}" text-anchor="end" font-size="8.5" font-weight="700" fill="var(--mut)">X · попытки (${pts.length})</text>

        <!-- Оптимальная планка цели -->
        <line x1="${padL}" y1="${yTgt.toFixed(1)}" x2="${W - padR}" y2="${yTgt.toFixed(1)}" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.9"/>
        <text x="${W - padR}" y="${(yTgt - 4).toFixed(1)}" text-anchor="end" font-size="9" font-weight="800" fill="#0F766E">Планка ${m.target.toFixed(1)}</text>

        <!-- Заливка и ломаная через все точки -->
        ${areaPath ? `<path d="${areaPath}" fill="url(#${gradId})"/>` : ""}
        ${pts.length >= 2 ? `<path d="${linePath}" fill="none" stroke="${m.color}" stroke-width="${pts.length > 20 ? 1.5 : 2}" stroke-linecap="round" stroke-linejoin="round" opacity="${trendPath ? 0.55 : 0.95}"/>` : ""}
        ${trendPath ? `<path d="${trendPath}" fill="none" stroke="${m.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` : ""}

        <!-- Все точки за всё время -->
        ${pts
          .map((p, idx) => {
            const cx = xOf(idx).toFixed(1);
            const cy = yOf(p.val).toFixed(1);
            const isLast = idx === pts.length - 1;
            const info = `${fmtDateTime(p.ts)} · ${p.label} · ${p.rawLabel} → ${p.val.toFixed(1)}/6`;
            const showLabel = isLast || (idx === 0 && pts.length <= 14) || pts.length <= 6;
            const labelHtml = showLabel
              ? `<text x="${cx}" y="${Math.max(padT + 4, yOf(p.val) - 6.5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--ink)">${p.val.toFixed(1)}</text>`
              : "";
            if (p.isBaseline) {
              const s = 4.2;
              return `<polygon class="xy-dot" data-xy-info="${esc(info)}" points="${cx},${(yOf(p.val) - s).toFixed(1)} ${(Number(cx) + s).toFixed(1)},${cy} ${cx},${(yOf(p.val) + s).toFixed(1)} ${(Number(cx) - s).toFixed(1)},${cy}" fill="#FFFFFF" stroke="${m.color}" stroke-width="2"><title>${esc(info)}</title></polygon>${labelHtml}`;
            }
            if (p.isMock) {
              return `<rect class="xy-dot" data-xy-info="${esc(info)}" x="${(Number(cx) - 3.6).toFixed(1)}" y="${(yOf(p.val) - 3.6).toFixed(1)}" width="7.2" height="7.2" rx="1.5" fill="#FFD000" stroke="${m.color}" stroke-width="1.8"><title>${esc(info)}</title></rect>${labelHtml}`;
            }
            return `<circle class="xy-dot" data-xy-info="${esc(info)}" cx="${cx}" cy="${cy}" r="${isLast ? rDot + 1.3 : rDot}" fill="${isLast ? m.color : "var(--bg-card)"}" stroke="${m.color}" stroke-width="${isLast ? 2.2 : 1.8}"><title>${esc(info)}</title></circle>${labelHtml}`;
          })
          .join("")}

        <!-- Даты по оси X -->
        ${xIdx
          .map((idx) => {
            const x = xOf(idx).toFixed(1);
            return `<line x1="${x}" y1="${H - padB}" x2="${x}" y2="${H - padB + 4}" stroke="var(--ink-soft)" stroke-width="1"/>
              <text x="${x}" y="${H - 7}" text-anchor="middle" font-size="9" fill="var(--mut)">${fmtDateShort(pts[idx].ts)}</text>`;
          })
          .join("")}
      </svg>`
          : `<div class="sub" style="padding:28px 0;text-align:center">Пока нет результатов — график появится сразу после первой попытки.</div>`
      }

      <div class="xy-foot">
        <span class="xy-inspect" data-xy-out>${esc(defaultInspect)}</span>
        ${o.showJump ? `<button type="button" class="sm ghost xy-jump" data-xy-jump="${m.secId}:${m.subKey}">Тренировать →</button>` : ""}
      </div>
    </div>`;
  }

  /* 3. Полный блок для вкладки «Прогресс» (Характеристика): Столбчатый график + Галерея X/Y по всем 12 подразделам */
  let analyticsFilter = "all"; // "all" | "R" | "L" | "W" | "S"

  function renderAnalyticsBlocks(state) {
    const allData = collectAllSubmoduleData(state);
    const barHtml = renderOverviewBarChart(allData);

    const visibleSubs = SUBMODULES.filter((s) => analyticsFilter === "all" || s.sec === analyticsFilter);
    const filterBtns = [
      ["all", "Все (12)"],
      ["R", "📖 Reading (3)"],
      ["L", "🎧 Listening (4)"],
      ["W", "✍️ Writing (3)"],
      ["S", "🎤 Speaking (2)"],
    ];

    const galleryHtml = `<div class="card" id="xyGalleryCard">
      <div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
        <div>
          <h2 style="margin:0">📈 Классические X/Y-графики всех подразделов (за всё время)</h2>
          <div class="sub" style="margin-top:2px">Ось X — все попытки с 12.12 по сегодня · Ось Y — балл 0–6 · ромб ◆ = Magoosh 12.12 · квадрат ■ = пробник · жирная линия = тренд · нажми на любую точку для расшифровки</div>
        </div>
        <div class="sec-sub-seg" role="tablist" aria-label="Фильтр графиков подразделов">
          ${filterBtns.map(([k, lbl]) => `<button type="button" role="tab" class="${analyticsFilter === k ? "on" : ""}" data-xy-filter="${k}">${lbl}</button>`).join("")}
        </div>
      </div>
      <div class="xy-grid">
        ${visibleSubs.map((s) => renderSubmoduleXYCard(allData[s.key], { compact: false, showJump: true })).join("")}
      </div>
    </div>`;

    return barHtml + galleryHtml;
  }

  /* 4. Встроенная панель классических X/Y-графиков прямо ВНУТРИ каждого из 4 разделов */
  function isSectionChartsOpen(secId) {
    try {
      const v = localStorage.getItem("toefl_sec_charts_" + secId);
      return v === null ? true : v === "1";
    } catch (_) {
      return true;
    }
  }
  function toggleSectionCharts(secId) {
    const next = !isSectionChartsOpen(secId);
    try {
      localStorage.setItem("toefl_sec_charts_" + secId, next ? "1" : "0");
    } catch (_) {}
    return next;
  }

  function renderSectionXYPanel(state, secId, activeSubKey) {
    const allData = collectAllSubmoduleData(state);
    const subs = SUBMODULES.filter((s) => s.secId === secId);
    if (!subs.length) return "";
    const open = isSectionChartsOpen(secId);
    const totalPts = subs.reduce((a, s) => a + (allData[s.key]?.points?.length || 0), 0);

    return `<div class="sec-xy-wrap" data-sec-xy="${secId}">
      <div class="sec-xy-bar">
        <span>📈 <b>Графики подразделов за всё время (X/Y)</b> · точек: <b>${totalPts}</b> · нажми на точку, чтобы увидеть точную дату и балл</span>
        <button type="button" class="sm ghost" data-sec-xy-toggle="${secId}">${open ? "▲ Свернуть графики" : "▼ Показать графики"}</button>
      </div>
      ${
        open
          ? `<div class="xy-grid xy-grid-sec">
        ${subs.map((s) => renderSubmoduleXYCard(allData[s.key], { compact: true, active: activeSubKey === s.subKey, showJump: false })).join("")}
      </div>`
          : ""
      }
    </div>`;
  }

  /* Возвращает оптимальную планку и данные подраздела (для карточек в renderSectionSubProgress) */
  function getSubTargetInfo(state, secId, subKey) {
    const sub = SUBMODULES.find((s) => s.secId === secId && s.subKey === subKey);
    if (!sub) return null;
    const allData = collectAllSubmoduleData(state);
    return allData[sub.key] || null;
  }

  /* Интерактивность графиков: клик по точке, клик по столбцу, фильтр секций, сворачивание, переход в практику */
  function wire(root, handlers) {
    if (!root) return;
    const h = handlers || {};

    // Наведение / тап по любой точке X/Y графика
    root.querySelectorAll(".xy-card").forEach((card) => {
      const out = card.querySelector("[data-xy-out]");
      if (!out) return;
      card.querySelectorAll(".xy-dot").forEach((dot) => {
        const show = () => {
          const info = dot.getAttribute("data-xy-info");
          if (info) out.textContent = info;
        };
        dot.addEventListener("pointerenter", show);
        dot.addEventListener("click", (ev) => {
          ev.stopPropagation();
          show();
        });
      });
    });

    // Фильтр галереи в «Прогрессе»
    root.querySelectorAll("[data-xy-filter]").forEach((btn) => {
      btn.onclick = () => {
        analyticsFilter = btn.getAttribute("data-xy-filter") || "all";
        if (typeof h.onRerender === "function") h.onRerender();
      };
    });

    // Клик по столбцу в панорамном барчарте → прокрутить к его X/Y графику
    root.querySelectorAll("[data-bar-sub]").forEach((el) => {
      el.onclick = () => {
        const key = el.getAttribute("data-bar-sub");
        const sub = SUBMODULES.find((s) => s.key === key);
        if (!sub) return;
        if (analyticsFilter !== "all" && analyticsFilter !== sub.sec) {
          analyticsFilter = sub.sec;
          if (typeof h.onRerender === "function") h.onRerender();
          setTimeout(() => {
            const target = document.getElementById("xycard_" + key + "_a");
            if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 40);
          return;
        }
        const target = document.getElementById("xycard_" + key + "_a");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("xy-flash");
          setTimeout(() => target.classList.remove("xy-flash"), 900);
        }
      };
    });

    // Переход из X/Y графика в «Прогрессе» прямо к тренировке подраздела
    root.querySelectorAll("[data-xy-jump]").forEach((btn) => {
      btn.onclick = () => {
        const [secId, subKey] = (btn.getAttribute("data-xy-jump") || "").split(":");
        if (typeof h.onJump === "function") h.onJump(secId, subKey);
      };
    });

    // Свернуть/развернуть графики внутри раздела
    root.querySelectorAll("[data-sec-xy-toggle]").forEach((btn) => {
      btn.onclick = () => {
        const secId = btn.getAttribute("data-sec-xy-toggle");
        toggleSectionCharts(secId);
        if (typeof h.onRerender === "function") h.onRerender();
      };
    });
  }

  return {
    SUBMODULES,
    SEC_META,
    MAGOOSH_BASELINES,
    collectAllSubmoduleData,
    renderOverviewBarChart,
    renderSubmoduleXYCard,
    renderAnalyticsBlocks,
    renderSectionXYPanel,
    getSubTargetInfo,
    wire,
  };
})();
