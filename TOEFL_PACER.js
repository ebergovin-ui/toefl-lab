/* TOEFL_PACER.js — Универсальный «⏱ Темпометр ETS» (v14.6).
   Тренирует внутреннее чувство времени на всех 12 форматах TOEFL iBT 2026:
   - Build a Sentence: 0–20с (зелёный) → 20–30с (жёлтый) → 30с+ (красный: жми Next, не оставляй пустых!)
   - Reading CTW (2:30 цель / 3:00 лимит), Daily Life (40с/вопрос), Academic Passage (55с/вопрос — успеть Q4–Q5!)
   - Listening Choose (12с цель / 15с лимит), Conv/Ann/Talks (22с цель / 30с лимит)
   - Write an Email (7:00: 0:45 План → 5:50 Пишем → 1:10 ВЫЧИТКА!)
   - Academic Discussion (10:00: 1:00 План → 8:30 Пишем → 1:30 ВЫЧИТКА!)
   - Take an Interview (45с: 0–6с Ответ → 6–18с Причина+Грамматика → 18–37с Пример → 37–45с Короткая точка!) */
window.ETS_PACER = (function () {
  "use strict";

  const STYLE_ID = "etsPacerStyle";
  const CSS = `
.ets-pacer{margin:0 0 12px;padding:9px 13px;border-radius:11px;border:1px solid var(--line);background:var(--surface-sub);transition:border-color .2s,background .2s}
.ets-pacer.p-green{border-color:var(--ok-border);background:var(--ok-bg)}
.ets-pacer.p-amber{border-color:var(--warn-border);background:var(--warn-bg)}
.ets-pacer.p-red{border-color:var(--bad-border);background:var(--bad-bg)}
.ets-pacer.p-blue{border-color:var(--info-border);background:var(--info-bg)}
.ets-pacer.p-purple{border-color:var(--gold-border);background:var(--gold-soft)}
.ets-pacer-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12.5px;line-height:1.35}
.ets-pacer-msg{font-weight:800;color:var(--ink)}
.ets-pacer.p-green .ets-pacer-msg{color:var(--ok-ink)}
.ets-pacer.p-amber .ets-pacer-msg{color:var(--warn-ink)}
.ets-pacer.p-red .ets-pacer-msg{color:var(--bad-ink)}
.ets-pacer.p-blue .ets-pacer-msg{color:var(--info-ink)}
.ets-pacer.p-purple .ets-pacer-msg{color:var(--gold)}
.ets-pacer-meta{font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;color:var(--mut);white-space:nowrap}
.ets-pacer-track{height:6px;border-radius:999px;background:rgba(15,23,42,.1);overflow:hidden;margin-top:6px;position:relative}
[data-theme="dark"] .ets-pacer-track{background:rgba(255,255,255,.12)}
.ets-pacer-fill{height:100%;border-radius:999px;transition:width .25s linear,background .2s}
.ets-pacer.p-green .ets-pacer-fill{background:var(--ok)}
.ets-pacer.p-amber .ets-pacer-fill{background:var(--warn)}
.ets-pacer.p-red .ets-pacer-fill{background:var(--bad)}
.ets-pacer.p-blue .ets-pacer-fill{background:var(--ets-teal)}
.ets-pacer.p-purple .ets-pacer-fill{background:var(--gold)}
.ets-pacer-segs{display:grid;gap:4px;margin-top:6px}
.ets-pacer-seg{padding:3px 6px;border-radius:6px;font-size:11px;font-weight:700;text-align:center;background:rgba(15,23,42,.05);color:var(--mut);border:1px solid transparent;transition:all .18s}
[data-theme="dark"] .ets-pacer-seg{background:rgba(255,255,255,.06)}
.ets-pacer-seg.on{background:var(--bg-card);color:var(--ink);border-color:var(--ets-teal);box-shadow:0 1px 3px rgba(0,0,0,.08)}
.ets-pacer-seg.done{opacity:.55}
`;

  function ensureStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function fmt(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function shell(id, initialMsg, initialMeta) {
    ensureStyles();
    return `<div class="ets-pacer p-blue" id="${id}">
      <div class="ets-pacer-top">
        <span class="ets-pacer-msg" data-pacer-msg>${initialMsg || "⏱ Темпометр ETS готов"}</span>
        <span class="ets-pacer-meta" data-pacer-meta>${initialMeta || ""}</span>
      </div>
      <div class="ets-pacer-track"><div class="ets-pacer-fill" data-pacer-fill style="width:0%"></div></div>
      <div class="ets-pacer-segs" data-pacer-segs hidden></div>
    </div>`;
  }

  function paint(id, tone, msg, meta, pct, segs) {
    const el = typeof id === "string" ? document.getElementById(id) : id;
    if (!el) return;
    ensureStyles();
    el.className = "ets-pacer p-" + (tone || "blue");
    const mEl = el.querySelector("[data-pacer-msg]");
    const tEl = el.querySelector("[data-pacer-meta]");
    const fEl = el.querySelector("[data-pacer-fill]");
    const sEl = el.querySelector("[data-pacer-segs]");
    if (mEl) mEl.textContent = msg;
    if (tEl) tEl.textContent = meta || "";
    if (fEl) fEl.style.width = Math.max(0, Math.min(100, Math.round(pct || 0))) + "%";
    if (sEl) {
      if (Array.isArray(segs) && segs.length) {
        sEl.hidden = false;
        sEl.style.gridTemplateColumns = `repeat(${segs.length}, minmax(0, 1fr))`;
        sEl.innerHTML = segs.map((s) => `<span class="ets-pacer-seg ${s.state || ""}">${s.label}</span>`).join("");
      } else {
        sEl.hidden = true;
      }
    }
  }

  /* 1. Build a Sentence: лимит на 1 предложение — цель 20с, жёлтый 20–30с, красный 30с+ */
  function updateBas(id, itemSec, avgSec, qIdx, totalQ) {
    const s = Math.max(0, Math.floor(itemSec || 0));
    const avgTxt = Number.isFinite(avgSec) && avgSec > 0 ? ` · ср. ${Math.round(avgSec)} с` : "";
    const meta = `Фраза ${qIdx + 1}/${totalQ}: ${s} с / цель 30 с${avgTxt}`;
    let tone = "green", msg = "🟢 Отличный темп — сначала собери «Кто + Глагол», затем хвост";
    if (s >= 30) {
      tone = "red";
      msg = "🔴 СТОП 30 с! Ставь лучший вариант и жми Next — не оставляй последние пустыми!";
    } else if (s >= 20) {
      tone = "amber";
      msg = "🟡 20+ с — дособирай предложение, через 10 с пора идти дальше";
    }
    paint(id, tone, msg, meta, (s / 36) * 100, [
      { label: "0–20с · Ядро", state: s < 20 ? "on" : "done" },
      { label: "20–30с · Финал", state: s >= 20 && s < 30 ? "on" : (s >= 30 ? "done" : "") },
      { label: "30с+ · Жми Next!", state: s >= 30 ? "on" : "" },
    ]);
  }

  /* 2. Reading Complete the Words: оптимальный темп 2:30 (15с/пропуск), лимит 3:00 */
  function updateCtw(id, elapsedSec, limitSec, filledCount, totalBlanks) {
    const el = Math.max(0, Math.floor(elapsedSec || 0));
    const lim = Math.max(120, limitSec || 180);
    const opt = Math.min(lim - 20, Math.max(100, totalBlanks * 15));
    const meta = `${fmt(el)} / цель ${fmt(opt)} · заполнено ${filledCount}/${totalBlanks}`;
    let tone = "green", msg = "🟢 1-й проход: закрывай лёгкие слова и считай клетки";
    if (el >= opt) {
      tone = "red";
      msg = "🔴 Финишная вычитка! Проверь окончания (-s/-ed) и похожие слова (layers≠layout, context≠contact)!";
    } else if (el >= Math.round(opt * 0.6)) {
      tone = "amber";
      msg = "🟡 2-й проход: добивай оставшиеся корни по контексту предложения";
    }
    paint(id, tone, msg, meta, (el / lim) * 100, [
      { label: "0–1:30 · Лёгкие", state: el < Math.round(opt * 0.6) ? "on" : "done" },
      { label: "1:30–2:30 · Корни", state: el >= Math.round(opt * 0.6) && el < opt ? "on" : (el >= opt ? "done" : "") },
      { label: "2:30–3:00 · -s/-ed!", state: el >= opt ? "on" : "" },
    ]);
  }

  /* 3. Reading Daily Life и Academic Passage — общий таймер модуля как на реальном TOEFL 2026!
        На Q1 заложено время на первичное чтение всего текста (~1:45 для Academic, ~1:05 для Daily),
        а на Q2–Q5 текст уже прочитан (цель 45–60 с для Academic, 35–50 с для Daily). */
  function updateReadingQ(id, mode, qElapsedSec, totalElapsedSec, limitSec, qIdx, totalQ) {
    const qs = Math.max(0, Math.floor(qElapsedSec || 0));
    const tot = Math.max(0, Math.floor(totalElapsedSec || 0));
    const lim = Math.max(120, Math.floor(limitSec || (mode === "daily" ? 180 : 360)));
    const left = Math.max(0, lim - tot);
    const isFirst = qIdx === 0;
    const isDaily = mode === "daily";
    const readPhaseEnd = isDaily ? 65 : 105; // 1:05 для Daily, 1:45 для Academic (чтение + Q1)
    const finStart = Math.max(readPhaseEnd + 30, lim - (isDaily ? 30 : 60));

    const warnQ = isDaily ? (isFirst ? 55 : 35) : (isFirst ? 95 : 45);
    const redQ = isDaily ? (isFirst ? 80 : 50) : (isFirst ? 130 : 60);
    const meta = `Общий таймер: ${fmt(tot)} / ${fmt(lim)} · Вопрос ${qIdx + 1}/${totalQ}: ${fmt(qs)}`;

    let tone = "green";
    let msg = isFirst
      ? (isDaily
          ? "🟢 Общий таймер TOEFL · спокойно прочитай текст (30–40 с) и ответь на Q1"
          : "🟢 Общий таймер TOEFL · спокойно прочитай текст (60–80 с) и ответь на Q1")
      : (isDaily
          ? "🟢 В темпе · текст уже знаком, сверь точную деталь (осторожно с NOT!)"
          : "🟢 В темпе · текст уже прочитан, сканируй нужный абзац (~45–55 с)");

    if (left <= 45) {
      tone = "red";
      msg = `🔴 Осталось ${left} с на весь текст! Закрой все оставшиеся вопросы без пропусков!`;
    } else if (qs >= redQ) {
      tone = "red";
      msg = isFirst
        ? `🔴 ${fmt(qs)} на текст + Q1 — пора выбрать лучший вариант и перейти к Q2!`
        : `🔴 ${qs} с на вопрос — выбирай лучший из 2 и жми Next, береги общий таймер!`;
    } else if (qs >= warnQ) {
      tone = "amber";
      msg = isFirst
        ? `🟡 ${fmt(qs)} — завершай чтение и закрывай Q1 (на Q2–Q${totalQ} пойдёт быстрее!)`
        : `🟡 ${qs} с — отсеки 2 лишних варианта и принимай решение!`;
    }

    paint(id, tone, msg, meta, (tot / lim) * 100, [
      { label: `0–${fmt(readPhaseEnd)} · Текст + Q1`, state: tot < readPhaseEnd ? "on" : "done" },
      { label: `${fmt(readPhaseEnd)}–${fmt(finStart)} · Q2–Q${totalQ}`, state: tot >= readPhaseEnd && tot < finStart ? "on" : (tot >= finStart ? "done" : "") },
      { label: `${fmt(finStart)}–${fmt(lim)} · Финиш`, state: tot >= finStart ? "on" : "" },
    ]);
  }

  /* 4. Listening (после окончания аудио): Choose 12с / 15с, остальные 22с / 30с */
  function updateListeningQ(id, mode, elapsedSec, limitSec) {
    const s = Math.max(0, Math.floor(elapsedSec || 0));
    const opt = mode === "choose" ? 11 : 20;
    const lim = limitSec || (mode === "choose" ? 15 : 30);
    const meta = `Ответ: ${s} с / цель ${opt} с (лимит ${lim} с)`;
    let tone = "green", msg = "🟢 В темпе — выбирай по смыслу и намерению спикера (избегай Echo-ловушки)";
    if (s >= opt) {
      tone = "red";
      msg = "🔴 Пора жать ответ! Первое свежее впечатление в Listening почти всегда точнее!";
    } else if (s >= Math.round(opt * 0.65)) {
      tone = "amber";
      msg = "🟡 Сравни 2 лучших варианта и фиксируй ответ";
    }
    paint(id, tone, msg, meta, (s / lim) * 100);
  }

  /* 5. Writing Email (7:00) и Academic Discussion (10:00) — жёсткая фаза ВЫЧИТКИ в конце! */
  function updateWriting(id, tab, elapsedSec, totalSec, wordCount, started) {
    const isEmail = tab === "email";
    const tot = totalSec || (isEmail ? 420 : 600);
    const planEnd = isEmail ? 45 : 60;
    const proofStart = isEmail ? 350 : 510; // Email: 5:50 (70с вычитки), Disc: 8:30 (90с вычитки!)
    const targetWords = isEmail ? "115–130" : "120–140";
    if (!started) {
      paint(id, "blue",
        isEmail
          ? "⏱ Темпометр 7:00: 0:45 План (3 буллета и тон!) → 5:05 Пишем → 1:10 ТОЛЬКО ВЫЧИТКА!"
          : "⏱ Темпометр 10:00: 1:00 План (свой аргумент) → 7:30 Пишем → 1:30 ТОЛЬКО ВЫЧИТКА!",
        `Цель: ${targetWords} слов`, 0, [
          { label: isEmail ? "0:00–0:45 План" : "0:00–1:00 План", state: "" },
          { label: isEmail ? "0:45–5:50 Пишем" : "1:00–8:30 Пишем", state: "" },
          { label: isEmail ? "5:50–7:00 Вычитка!" : "8:30–10:00 Вычитка!", state: "" },
        ]);
      return;
    }
    const el = Math.max(0, Math.floor(elapsedSec || 0));
    const left = Math.max(0, tot - el);
    const meta = `Прошло ${fmt(el)} · осталось ${fmt(left)} · ${wordCount}/${targetWords} сл.`;
    let tone = "green", msg = "";
    if (el < planEnd) {
      tone = "blue";
      msg = isEmail
        ? "🔵 Фаза 1 · План (до 0:45): проверь все 3 буллета и тон (НЕ пиши «issue / unfortunately» на позитив!)"
        : "🔵 Фаза 1 · План (до 1:00): выбери чёткую позицию + 1 реалистичный аргумент с примером";
    } else if (el < proofStart) {
      tone = el >= proofStart - 45 ? "amber" : "green";
      msg = isEmail
        ? (el >= proofStart - 45 ? "🟡 Через 45 с фаза вычитки — заканчивай 3-й буллет и подпись!" : "🟢 Фаза 2 · Пишем письмо: закрывай буллеты 1 → 2 → 3 с конкретными деталями")
        : (el >= proofStart - 60 ? "🟡 Скоро 8:30 — завершай пример и пиши чистую короткую концовку!" : "🟢 Фаза 2 · Пишем пост: имя однокурсника + свой новый довод + 1 живой пример");
    } else {
      tone = "red";
      msg = isEmail
        ? "🔴 СТОП ПИСАТЬ! Вычитка (70 с): проверь все 3 буллета + опечатки (internship, firm, out, it)!"
        : "🔴 СТОП ПИСАТЬ! Вычитка (90 с): проверь -s (nobody knows), артикли, полную последнюю фразу и убери «bad things»!";
    }
    paint(id, tone, msg, meta, (el / tot) * 100, [
      { label: isEmail ? "0:00–0:45 План" : "0:00–1:00 План", state: el < planEnd ? "on" : "done" },
      { label: isEmail ? "0:45–5:50 Пишем" : "1:00–8:30 Пишем", state: el >= planEnd && el < proofStart ? "on" : (el >= proofStart ? "done" : "") },
      { label: isEmail ? "5:50–7:00 Вычитка!" : "8:30–10:00 Вычитка!", state: el >= proofStart ? "on" : "" },
    ]);
  }

  /* 6. Speaking Take an Interview (45 с) — 4 живых этапа без обрыва концовки! */
  function updateInterview45(id, elapsedSec, active) {
    if (!active) {
      paint(id, "blue", "⏱ Темпометр 45 с: 0–6с Ответ → 6–18с Причина + грамматика → 18–37с Пример → 37–45с Короткая точка", "45 с · 0 с подготовки", 0, [
        { label: "0–6с Ответ", state: "" },
        { label: "6–18с Причина", state: "" },
        { label: "18–37с Пример", state: "" },
        { label: "37–45с Точка!", state: "" },
      ]);
      return;
    }
    const el = Math.max(0, Math.min(45, Number(elapsedSec || 0)));
    const left = Math.max(0, Math.ceil(45 - el));
    const meta = `Прошло ${Math.floor(el)} с · осталось 0:${String(left).padStart(2, "0")}`;
    let tone = "green", msg = "🟢 0–6 с · Прямой ответ простыми словами (без запинок)";
    if (el >= 37) {
      tone = "purple";
      msg = "🟣 37–45 с · КОРОТКАЯ ТОЧКА (3–5 слов: «So yeah, that works best for me.») — НЕ обрывайся!";
    } else if (el >= 18) {
      tone = "blue";
      msg = "🔵 18–37 с · Живой бытовой пример (когда + деталь + итог) · если 2 вопроса — закрой 2-й!";
    } else if (el >= 6) {
      tone = "amber";
      msg = "🟡 6–18 с · Главная причина + 1 грамматика (had already / have noticed / if… would / whereas)";
    }
    paint(id, tone, msg, meta, (el / 45) * 100, [
      { label: "0–6с Ответ", state: el < 6 ? "on" : "done" },
      { label: "6–18с Причина", state: el >= 6 && el < 18 ? "on" : (el >= 18 ? "done" : "") },
      { label: "18–37с Пример", state: el >= 18 && el < 37 ? "on" : (el >= 37 ? "done" : "") },
      { label: "37–45с Точка!", state: el >= 37 ? "on" : "" },
    ]);
  }

  return {
    shell,
    paint,
    updateBas,
    updateCtw,
    updateReadingQ,
    updateListeningQ,
    updateWriting,
    updateInterview45,
  };
})();
