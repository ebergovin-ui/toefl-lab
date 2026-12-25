/* TOEFL_LNR_WALK.js — карманный режим «Listen & Repeat · В наушниках» (TOEFL iBT 2026).
   100% живые голоса носителей (Edge Neural MP3: US / UK / CA / AU), ноль роботизированного TTS.
   4 научно обоснованных режима:
   1. echo   — Эхо-контроль: Слушай → BEEP → твой повтор → контрольный повтор эталона → закрепление (лучший для прогулки!)
   2. chunks — Сборка длинных #5–#7 (Чанкинг): Чанк 1 → пауза → Чанк 2 → пауза → Вся фраза → BEEP → повтор → эхо
   3. exam   — Боевой марафон 1×: 1 прослушивание → BEEP → пауза как на TOEFL → следующая фраза (без повторений сцен)
   4. top10  — Топ-10 каркасов LnR (5-минутная разминка)
   Работает при выключенном экране телефона (keep-alive audio + Media Session API с кнопок наушников) и офлайн в метро. */
window.ETS_LNR_WALK = (function () {
  "use strict";

  const STATE_KEY = "toefl_lnr_walk_v1";
  const CACHE_PREFIX = "toefl-lnr-walk-audio-v1";

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* Генерация микро-WAV тишины (0.5 с, 8 кГц, 16-бит PCM) для keep-alive аудиосессии на выключенном экране Android */
  function makeSilentWavUrl() {
    const sr = 8000, samples = 4000;
    const buf = new ArrayBuffer(44 + samples * 2);
    const v = new DataView(buf);
    const str = (off, s) => { for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); };
    str(0, "RIFF"); v.setUint32(4, 36 + samples * 2, true); str(8, "WAVE");
    str(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, "data"); v.setUint32(40, samples * 2, true);
    return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
  }

  /* Короткий чистый тон через Web Audio (BEEP для старта ответа, мягкий ding для контрольного эха) */
  let _audioCtx = null;
  function getAudioCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!_audioCtx) _audioCtx = new AC();
    if (_audioCtx.state === "suspended") _audioCtx.resume().catch(() => {});
    return _audioCtx;
  }

  function playTone(freq, durSec, gainVal = 0.14) {
    return new Promise((resolve) => {
      try {
        const ctx = getAudioCtx();
        if (!ctx) return resolve();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + durSec + 0.02);
        setTimeout(resolve, Math.round(durSec * 1000) + 35);
      } catch (_) {
        resolve();
      }
    });
  }

  async function playCue(type) {
    if (type === "beep") {
      // Экзаменационный BEEP (как на TOEFL Speaking)
      await playTone(880, 0.14, 0.15);
    } else if (type === "echo") {
      // Мягкий двойной сигнал — «сейчас слушай эталон и сверься»
      await playTone(587, 0.09, 0.09);
      await playTone(740, 0.11, 0.09);
    } else if (type === "next") {
      // Тихий мягкий переход к следующей фразе
      await playTone(440, 0.07, 0.06);
    }
  }

  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATE_KEY) || "{}");
      return Object.assign(
        {
          mode: "echo",       // "echo" | "chunks" | "exam" | "top10" | "ti432"
          pauseScale: 1.0,    // 0.85 | 1.0 | 1.3
          rate: 1.0,          // 0.92 | 1.0 | 1.08
          hideText: true,     // по умолчанию режим «только уши»
          doneScenes: [],     // ID пройденных сцен (не повторяем, пока не пройдём все 25)
          doneChunks: [],
          doneTi: [],         // ID пройденных вопросов 4/3/2 Интервью
          sceneIdx: 0,
          lineIdx: 0,
          chunkIdx: 0,
          topIdx: 0,
          tiIdx: 0,
          totalHeard: 0,
        },
        raw
      );
    } catch (_) {
      return {
        mode: "echo", pauseScale: 1.0, rate: 1.0, hideText: true,
        doneScenes: [], doneChunks: [], doneTi: [], sceneIdx: 0, lineIdx: 0, chunkIdx: 0, topIdx: 0, tiIdx: 0, totalHeard: 0,
      };
    }
  }

  let ST = loadPrefs();
  function savePrefs() {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(ST)); } catch (_) {}
  }

  /* Состояние живого плеера */
  let playing = false;
  let runToken = 0;
  let phaseLabel = "Готов к прогулке";
  let phaseKind = "idle"; // idle | listen | speak | verify | chunk
  let countdownSec = 0;
  let countdownTotal = 0;
  let currentItemMeta = null;
  let tempRevealText = false;
  let mainAudio = null;
  let keepAliveAudio = null;
  let silentWavUrl = null;
  let wakeLock = null;
  let activeRoot = null;
  let onLoggedCallback = null;
  let cacheStatus = { running: false, done: 0, total: 0, cachedCount: null };

  function data() {
    return window.ETS_LNR_WALK_DATA || { scenes: [], chunks: [], top10: [], interviews: [] };
  }

  function allAudioUrls() {
    const d = data();
    const set = new Set();
    (d.scenes || []).forEach((s) => (s.lines || []).forEach((l) => l.audio && set.add(l.audio)));
    (d.chunks || []).forEach((c) => {
      if (c.a1) set.add(c.a1);
      if (c.a2) set.add(c.a2);
      if (c.aFull) set.add(c.aFull);
    });
    (d.top10 || []).forEach((t) => t.audio && set.add(t.audio));
    (d.interviews || []).forEach((q) => q.audio && set.add(q.audio));
    return Array.from(set);
  }

  async function checkCachedCount() {
    if (!("caches" in window)) return;
    try {
      const urls = allAudioUrls();
      const cache = await caches.open(CACHE_PREFIX);
      const keys = await cache.keys();
      cacheStatus.total = urls.length;
      cacheStatus.cachedCount = keys.length;
      updateUi();
    } catch (_) {}
  }

  async function downloadOfflinePack() {
    if (cacheStatus.running || !("caches" in window)) return;
    const urls = allAudioUrls();
    cacheStatus = { running: true, done: 0, total: urls.length, cachedCount: cacheStatus.cachedCount || 0 };
    updateUi();
    try {
      const cache = await caches.open(CACHE_PREFIX);
      let idx = 0;
      const worker = async () => {
        while (idx < urls.length) {
          const u = urls[idx++];
          try {
            const existing = await cache.match(u);
            if (!existing) {
              const resp = await fetch(u);
              if (resp && resp.ok) await cache.put(u, resp.clone());
            }
          } catch (_) {}
          cacheStatus.done++;
          if (cacheStatus.done % 6 === 0 || cacheStatus.done === urls.length) updateUi();
        }
      };
      await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
      const keys = await cache.keys();
      cacheStatus.cachedCount = keys.length;
    } finally {
      cacheStatus.running = false;
      updateUi();
    }
  }

  function ensureKeepAlive(on, title) {
    try {
      // Если запущено внутри нативного Android APK (TOEFL Lab на Pixel) — включаем foreground wake-lock!
      if (window.AndroidLab && typeof window.AndroidLab.setCoachKeepAlive === "function") {
        try { window.AndroidLab.setCoachKeepAlive(!!on, String(title || "Speaking · В наушниках")); } catch (_) {}
      }
      if (on) {
        if (!silentWavUrl) silentWavUrl = makeSilentWavUrl();
        if (!keepAliveAudio) {
          keepAliveAudio = new Audio(silentWavUrl);
          keepAliveAudio.loop = true;
          keepAliveAudio.volume = 0.002;
        }
        keepAliveAudio.play().catch(() => {});
        if (navigator.wakeLock && !wakeLock) {
          navigator.wakeLock.request("screen").then((wl) => { wakeLock = wl; }).catch(() => {});
        }
      } else {
        if (keepAliveAudio) { keepAliveAudio.pause(); }
        if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
      }
    } catch (_) {}
  }

  function updateMediaSession(title, artist) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: title || "Listen & Repeat · В наушниках",
        artist: artist || "TOEFL iBT 2026 · Живые голоса носителей",
        album: "BERNETICS TOEFL Lab",
        artwork: [{ src: "icon-192.png", sizes: "192x192", type: "image/png" }],
      });
      navigator.mediaSession.playbackState = playing ? "playing" : "paused";
      navigator.mediaSession.setActionHandler("play", () => startPlayback());
      navigator.mediaSession.setActionHandler("pause", () => stopPlayback());
      navigator.mediaSession.setActionHandler("nexttrack", () => skipItem(1));
      navigator.mediaSession.setActionHandler("previoustrack", () => repeatCurrent());
    } catch (_) {}
  }

  function playMp3(url, playbackRate, token) {
    return new Promise(async (resolve, reject) => {
      if (token !== runToken) return resolve(false);
      let objectUrl = null;
      let playSrc = url;
      // Сначала ищем в нашем офлайн-кэше (мгновенно в метро без сети!)
      if ("caches" in window) {
        try {
          const cache = await caches.open(CACHE_PREFIX);
          const hit = await cache.match(url);
          if (hit) {
            objectUrl = URL.createObjectURL(await hit.blob());
            playSrc = objectUrl;
          }
        } catch (_) {}
      }
      if (token !== runToken) {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        return resolve(false);
      }
      if (!mainAudio) mainAudio = new Audio();
      const cleanup = () => {
        mainAudio.onended = null;
        mainAudio.onerror = null;
        if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
      };
      mainAudio.pause();
      mainAudio.src = playSrc;
      mainAudio.playbackRate = playbackRate || 1.0;
      mainAudio.onended = () => { cleanup(); resolve(true); };
      mainAudio.onerror = () => { cleanup(); reject(new Error("Не удалось загрузить аудио " + url)); };
      try {
        await mainAudio.play();
      } catch (e) {
        cleanup();
        reject(e);
      }
    });
  }

  function waitPause(seconds, label, kind, token) {
    return new Promise((resolve) => {
      const totalMs = Math.max(800, Math.round(seconds * 1000));
      const start = Date.now();
      phaseLabel = label;
      phaseKind = kind;
      countdownTotal = Math.ceil(totalMs / 1000);
      countdownSec = countdownTotal;
      updateUi();

      const step = () => {
        if (token !== runToken || !playing) return resolve(false);
        const rem = totalMs - (Date.now() - start);
        if (rem <= 0) {
          countdownSec = 0;
          updateUi();
          return resolve(true);
        }
        const nextSec = Math.ceil(rem / 1000);
        if (nextSec !== countdownSec) {
          countdownSec = nextSec;
          updateUi();
        }
        setTimeout(step, 160);
      };
      setTimeout(step, 160);
    });
  }

  function getCurrentTarget() {
    const d = data();
    if (ST.mode === "chunks") {
      const arr = d.chunks || [];
      if (!arr.length) return null;
      const idx = ((ST.chunkIdx % arr.length) + arr.length) % arr.length;
      ST.chunkIdx = idx;
      const c = arr[idx];
      return {
        kind: "chunks",
        title: `Чанкинг #${idx + 1} из ${arr.length} · ${c.scene}`,
        sub: `Фраза #${c.lineNum} (${c.words} сл.) · ${c.accent}`,
        text: c.full,
        p1: c.p1,
        p2: c.p2,
        words: c.words,
        accent: c.accent,
        item: c,
      };
    }
    if (ST.mode === "top10") {
      const arr = d.top10 || [];
      if (!arr.length) return null;
      const idx = ((ST.topIdx % arr.length) + arr.length) % arr.length;
      ST.topIdx = idx;
      const t = arr[idx];
      return {
        kind: "top10",
        title: `Каркас ${idx + 1}/10 · ${t.tag}`,
        sub: `${t.words} сл. · ${t.accent}`,
        text: t.en,
        ru: t.ru,
        words: t.words,
        accent: t.accent,
        item: t,
      };
    }
    if (ST.mode === "ti432") {
      const arr = d.interviews || [];
      if (!arr.length) return null;
      const idx = ((ST.tiIdx % arr.length) + arr.length) % arr.length;
      ST.tiIdx = idx;
      const q = arr[idx];
      return {
        kind: "ti432",
        title: `4/3/2 Интервью ${idx + 1}/${arr.length} · ${q.qtype}`,
        sub: `${q.topic} · ${q.accent} · раунды 45с → 35с → 25с`,
        text: q.en,
        ru: "Каркас: " + q.hint,
        words: q.words,
        accent: q.accent,
        item: q,
      };
    }
    // echo или exam: 25 сцен × 7 фраз по нарастающей
    const scenes = d.scenes || [];
    if (!scenes.length) return null;
    const sIdx = ((ST.sceneIdx % scenes.length) + scenes.length) % scenes.length;
    ST.sceneIdx = sIdx;
    const sc = scenes[sIdx];
    const lines = sc.lines || [];
    const lIdx = Math.max(0, Math.min(lines.length - 1, ST.lineIdx || 0));
    ST.lineIdx = lIdx;
    const ln = lines[lIdx];
    return {
      kind: ST.mode,
      title: `${sc.title} · Фраза ${lIdx + 1}/${lines.length}`,
      sub: `${ln.words} сл. · ${sc.accent} · сцена ${sIdx + 1}/${scenes.length}`,
      text: ln.text,
      scenario: sc.scenario,
      words: ln.words,
      lineNum: lIdx + 1,
      totalLines: lines.length,
      sceneId: sc.id,
      accent: sc.accent,
      item: ln,
      scene: sc,
    };
  }

  function advanceCursor(delta) {
    const d = data();
    tempRevealText = false;
    if (ST.mode === "chunks") {
      const len = (d.chunks || []).length || 1;
      ST.chunkIdx = (ST.chunkIdx + delta + len) % len;
    } else if (ST.mode === "top10") {
      const len = (d.top10 || []).length || 1;
      ST.topIdx = (ST.topIdx + delta + len) % len;
    } else if (ST.mode === "ti432") {
      const arr = d.interviews || [];
      const len = arr.length || 1;
      const curQ = arr[ST.tiIdx % len];
      if (delta > 0 && curQ) {
        if (!Array.isArray(ST.doneTi)) ST.doneTi = [];
        if (!ST.doneTi.includes(curQ.id)) ST.doneTi.push(curQ.id);
        if (ST.doneTi.length >= len) ST.doneTi = [];
        if (typeof onLoggedCallback === "function") {
          onLoggedCallback({ mode: "ti432", sceneId: curQ.id, title: curQ.topic, count: 3 });
        }
      }
      ST.tiIdx = (ST.tiIdx + delta + len) % len;
    } else {
      const scenes = d.scenes || [];
      if (!scenes.length) return;
      const sc = scenes[ST.sceneIdx % scenes.length];
      const maxL = (sc.lines || []).length;
      let nextL = ST.lineIdx + delta;
      if (nextL >= maxL) {
        // Сцена полностью пройдена — фиксируем её и прыгаем к следующей НЕпройденной сцене!
        if (!ST.doneScenes.includes(sc.id)) ST.doneScenes.push(sc.id);
        if (ST.doneScenes.length >= scenes.length) ST.doneScenes = [];
        const nextFreshIdx = scenes.findIndex((s, i) => i > ST.sceneIdx && !ST.doneScenes.includes(s.id));
        const anyFreshIdx = scenes.findIndex((s) => !ST.doneScenes.includes(s.id));
        ST.sceneIdx = nextFreshIdx >= 0 ? nextFreshIdx : (anyFreshIdx >= 0 ? anyFreshIdx : (ST.sceneIdx + 1) % scenes.length);
        ST.lineIdx = 0;
        if (typeof onLoggedCallback === "function") {
          onLoggedCallback({ mode: ST.mode, sceneId: sc.id, title: sc.title, count: maxL });
        }
      } else if (nextL < 0) {
        ST.sceneIdx = (ST.sceneIdx - 1 + scenes.length) % scenes.length;
        ST.lineIdx = 0;
      } else {
        ST.lineIdx = nextL;
      }
    }
    savePrefs();
  }

  async function runLoop(token) {
    while (playing && token === runToken) {
      const target = getCurrentTarget();
      if (!target) { stopPlayback(); return; }
      currentItemMeta = target;
      updateMediaSession(target.title, `${target.sub} · ${ST.mode.toUpperCase()}`);
      if (window.AndroidLab && typeof window.AndroidLab.setCoachKeepAlive === "function") {
        try { window.AndroidLab.setCoachKeepAlive(true, target.title); } catch (_) {}
      }
      updateUi();

      const wc = Math.max(4, target.words || 8);
      const baseSpeakSec = Math.min(13, Math.max(4.0, wc * 0.54 + 2.3)) * ST.pauseScale;

      try {
        if (ST.mode === "ti432") {
          const q = target.item;
          // 1) Слушаем вопрос интервьюера 1 раз (живой голос носителя)
          phaseLabel = "🎧 Слушай вопрос интервьюера"; phaseKind = "listen"; countdownSec = 0; updateUi();
          if (!(await playMp3(q.audio, ST.rate, token))) return;
          // Раунд 1: 45 секунд (боевой формат TOEFL)
          await playCue("beep");
          if (!(await waitPause(45, "🎤 Раунд 1/3 (45 с): Intro → Причина → Пример → Вывод", "speak", token))) return;
          // Раунд 2: 35 секунд (тот же вопрос — плотнее, без «эээ» и пауз!)
          await playCue("echo");
          if (!(await waitPause(3.0, "⚡ Раунд 2/3: скажи ТО ЖЕ САМОЕ за 35 с — без пауз!", "verify", token))) return;
          await playCue("beep");
          if (!(await waitPause(35, "🎤 Раунд 2/3 (35 с): быстрее, без запинок!", "speak", token))) return;
          // Раунд 3: 25 секунд (чистый автопилот!)
          await playCue("echo");
          if (!(await waitPause(2.8, "🔥 Финальный спринт 3/3: главная мысль + пример за 25 с!", "verify", token))) return;
          await playCue("beep");
          if (!(await waitPause(25, "🎤 Раунд 3/3 (25 с): молниеносный автопилот!", "speak", token))) return;
          await playCue("echo");
          if (!(await waitPause(2.0, "✓ Вопрос отработан! Следующий…", "idle", token))) return;

        } else if (ST.mode === "chunks") {
          const c = target.item;
          // 1) Чанк 1
          phaseLabel = "🧩 Слушай 1-ю половину"; phaseKind = "chunk"; countdownSec = 0; updateUi();
          if (!(await playMp3(c.a1, ST.rate, token))) return;
          await playCue("beep");
          const p1Sec = Math.max(3.0, (c.p1.split(/\s+/).length * 0.55 + 1.6) * ST.pauseScale);
          if (!(await waitPause(p1Sec, "🎤 Повтори 1-ю половину", "speak", token))) return;

          // 2) Чанк 2
          phaseLabel = "🧩 Слушай 2-ю половину"; phaseKind = "chunk"; countdownSec = 0; updateUi();
          if (!(await playMp3(c.a2, ST.rate, token))) return;
          await playCue("beep");
          const p2Sec = Math.max(3.0, (c.p2.split(/\s+/).length * 0.55 + 1.6) * ST.pauseScale);
          if (!(await waitPause(p2Sec, "🎤 Повтори 2-ю половину", "speak", token))) return;

          // 3) Сборка всей фразы целиком
          await playCue("echo");
          phaseLabel = "🎧 Теперь ВСЮ фразу целиком"; phaseKind = "listen"; countdownSec = 0; updateUi();
          if (!(await playMp3(c.aFull, ST.rate, token))) return;
          await playCue("beep");
          if (!(await waitPause(baseSpeakSec, "🎤 Собери ВСЮ фразу целиком!", "speak", token))) return;

          // 4) Контрольное эхо (сверка)
          await playCue("echo");
          phaseLabel = "🔁 Сверка с носителем"; phaseKind = "verify"; countdownSec = 0; updateUi();
          if (!(await playMp3(c.aFull, Math.min(1.0, ST.rate * 0.95), token))) return;
          if (!(await waitPause(1.8, "✓ Готово → следующая", "idle", token))) return;

        } else if (ST.mode === "echo" || ST.mode === "top10") {
          const audioUrl = target.item.audio;
          // 1) Первое прослушивание (боевой темп)
          phaseLabel = "🎧 Слушай носителя (1×)"; phaseKind = "listen"; countdownSec = 0; updateUi();
          if (!(await playMp3(audioUrl, ST.rate, token))) return;
          await playCue("beep");
          if (!(await waitPause(baseSpeakSec, "🎤 Повторяй вслух (как на TOEFL)!", "speak", token))) return;

          // 2) Мгновенная сверка ухом (на длинных фразах #5-#7 чуть чётче 0.94×)
          await playCue("echo");
          const verifyRate = (wc >= 11 && ST.rate >= 0.98) ? 0.94 : ST.rate;
          phaseLabel = "🔁 Сверка — слушай, что пропустил"; phaseKind = "verify"; countdownSec = 0; updateUi();
          if (!(await playMp3(audioUrl, verifyRate, token))) return;
          await playCue("beep");
          const fixSec = Math.max(3.2, baseSpeakSec * 0.85);
          if (!(await waitPause(fixSec, "🎤 Закрепи начисто (без ошибок)!", "speak", token))) return;

        } else {
          // Боевой марафон 1× (1-в-1 TOEFL без второго шанса)
          phaseLabel = "🎧 Слушай (боевой 1×)"; phaseKind = "listen"; countdownSec = 0; updateUi();
          if (!(await playMp3(target.item.audio, ST.rate, token))) return;
          await playCue("beep");
          if (!(await waitPause(baseSpeakSec, "🎤 Повторяй сразу после сигнала!", "speak", token))) return;
        }
      } catch (err) {
        phaseLabel = "⚠ Нет сети для MP3 — нажми «Скачать офлайн» с Wi-Fi";
        phaseKind = "idle";
        stopPlayback(true);
        updateUi();
        return;
      }

      if (!playing || token !== runToken) return;
      ST.totalHeard = (ST.totalHeard || 0) + 1;
      await playCue("next");
      advanceCursor(1);
      if (!(await waitPause(0.8, "Следующая фраза…", "idle", token))) return;
    }
  }

  function startPlayback() {
    if (playing) return;
    getAudioCtx();
    // Синхронно разблокируем единый HTMLAudioElement внутри клика (критично для Chrome на Android при выключенном экране!)
    try {
      if (!silentWavUrl) silentWavUrl = makeSilentWavUrl();
      if (!mainAudio) {
        mainAudio = new Audio(silentWavUrl);
        mainAudio.preservesPitch = true;
      }
      mainAudio.src = silentWavUrl;
      mainAudio.play().catch(() => {});
    } catch (_) {}
    playing = true;
    runToken++;
    ensureKeepAlive(true);
    updateUi();
    void runLoop(runToken);
  }

  function stopPlayback(keepLabel) {
    playing = false;
    runToken++;
    if (mainAudio) { try { mainAudio.pause(); } catch (_) {} }
    ensureKeepAlive(false);
    if (!keepLabel) { phaseLabel = "На паузе"; phaseKind = "idle"; }
    countdownSec = 0;
    if ("mediaSession" in navigator) {
      try { navigator.mediaSession.playbackState = "paused"; } catch (_) {}
    }
    updateUi();
  }

  function skipItem(delta) {
    const wasPlaying = playing;
    if (wasPlaying) {
      runToken++;
      if (mainAudio) { try { mainAudio.pause(); } catch (_) {} }
    }
    advanceCursor(delta);
    currentItemMeta = getCurrentTarget();
    updateUi();
    if (wasPlaying) void runLoop(runToken);
  }

  function repeatCurrent() {
    const wasPlaying = playing;
    runToken++;
    if (mainAudio) { try { mainAudio.pause(); } catch (_) {} }
    updateUi();
    if (wasPlaying) void runLoop(runToken);
    else startPlayback();
  }

  function setMode(m) {
    if (!["echo", "chunks", "exam", "top10", "ti432"].includes(m)) return;
    const was = playing;
    if (was) stopPlayback();
    ST.mode = m;
    tempRevealText = false;
    savePrefs();
    currentItemMeta = getCurrentTarget();
    updateUi();
  }

  function pickScene(idx) {
    const was = playing;
    if (was) stopPlayback();
    ST.sceneIdx = Math.max(0, Number(idx) || 0);
    ST.lineIdx = 0;
    tempRevealText = false;
    savePrefs();
    currentItemMeta = getCurrentTarget();
    updateUi();
  }

  function renderHtml() {
    const d = data();
    const target = getCurrentTarget();
    const scenes = d.scenes || [];
    const totalFiles = allAudioUrls().length;
    const doneScCnt = (ST.doneScenes || []).length;
    const modeCards = [
      ["echo", "⚡ Эхо-контроль", "LnR: Слушай → повтор → сверка с носителем → закрепление (лучший!)"],
      ["chunks", "🧩 Сборка #5–#7", "Длинные 11–16 сл.: 1-я часть → 2-я часть → целиком (пробивает потолок!)"],
      ["exam", "🎯 Боевой 1×", "1-в-1 TOEFL LnR: 1 прослушивание → BEEP → пауза → дальше без повторов"],
      ["top10", "🧱 Топ-10 каркасов", "3-минутный разогрев артикуляции и слуха перед занятием/экзаменом"],
      ["ti432", "🎙 4/3/2 Интервью", "16 вопросов TOEFL: отвечай 45 с → 35 с → 25 с подряд (убирает «эээ»!)"],
    ];

    const phaseBg = phaseKind === "speak"
      ? "border-color:var(--ok-border);background:var(--ok-bg)"
      : (phaseKind === "verify" ? "border-color:var(--gold-border);background:var(--gold-soft)"
      : (phaseKind === "listen" || phaseKind === "chunk" ? "border-color:var(--info-border);background:var(--info-bg)" : ""));

    const showTxt = !ST.hideText || tempRevealText || ST.mode === "top10";

    const cacheLabel = cacheStatus.running
      ? `⏳ Загрузка офлайн: ${cacheStatus.done} / ${cacheStatus.total}…`
      : (cacheStatus.cachedCount >= totalFiles && totalFiles > 0
          ? `✓ Офлайн готово (${cacheStatus.cachedCount} MP3 · работает в метро)`
          : `📥 Скачать офлайн для метро (${totalFiles} MP3 · ~7 МБ)`);

    return `<div class="card" id="lnrWalkCard">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:10px">
        <div>
          <h2 style="margin:0">🎧 Speaking · В наушниках (LnR + 4/3/2 Интервью)</h2>
          <div class="sub" style="margin-top:3px">100% живые голоса носителей TOEFL (US · UK · CA · AU) · работает с выключенным экраном и кнопок наушников · пройдено: <b>${ST.totalHeard || 0}</b></div>
        </div>
        <button type="button" class="sm ${cacheStatus.cachedCount >= totalFiles && totalFiles > 0 ? "ghost" : ""}" id="lwDownloadOffline" ${cacheStatus.running ? "disabled" : ""}>${esc(cacheLabel)}</button>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-bottom:12px">
        ${modeCards.map(([k, title, desc]) => `
          <button type="button" data-lw-mode="${k}" style="text-align:left;padding:10px 12px;border-radius:11px;border:1.5px solid ${ST.mode===k?"var(--gold)":"var(--line)"};background:${ST.mode===k?"var(--gold-soft)":"var(--surface-sub)"};cursor:pointer;color:var(--ink)">
            <div style="font-weight:800;font-size:13.5px;color:${ST.mode===k?"var(--gold)":"var(--ink)"}">${title}</div>
            <div class="sub" style="font-size:11.5px;margin-top:3px;line-height:1.35">${desc}</div>
          </button>`).join("")}
      </div>

      <div class="qbox" id="lwStage" style="padding:16px;text-align:center;${phaseBg}">
        <div class="sub" style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em">${esc(target ? target.title : "Нет данных")}</div>
        <div class="sub" style="font-size:11.5px;margin-top:2px">${esc(target ? target.sub : "")}</div>

        <div style="font-size:20px;font-weight:900;margin:12px 0 4px;color:var(--ink)" id="lwPhaseLbl">${esc(phaseLabel)}</div>
        <div style="font-size:32px;font-weight:900;min-height:40px;color:${phaseKind==="speak"?"var(--ok-ink)":"var(--gold)"}" id="lwCountdown">${countdownSec > 0 ? `${countdownSec} с` : (playing ? "●" : "—")}</div>

        ${target ? (showTxt
          ? `<div style="margin:10px auto 4px;max-width:620px;padding:10px 14px;border-radius:10px;background:var(--bg-card);border:1px solid var(--line);font-size:15.5px;line-height:1.55;color:var(--ink);font-weight:600">
              ${ST.mode === "chunks" && target.p1 ? `<div class="sub" style="font-size:12px;margin-bottom:4px">Чанк 1: <b>${esc(target.p1)}</b> · Чанк 2: <b>${esc(target.p2)}</b></div>` : ""}
              <div>${esc(target.text)}</div>
              ${target.ru ? `<div class="sub" style="margin-top:4px;font-size:12.5px">${esc(target.ru)}</div>` : ""}
            </div>`
          : `<div style="margin:10px 0 4px"><button type="button" class="sm ghost" id="lwPeekText">👁 Подсмотреть фразу (текст скрыт для тренировки уха)</button></div>`)
          : ""}

        <div class="row" style="justify-content:center;gap:10px;margin-top:14px;flex-wrap:wrap">
          <button type="button" class="sm ghost" id="lwRepeatBtn" style="min-height:46px;padding:0 16px;font-size:14px">🔁 Ещё раз</button>
          <button type="button" id="lwPlayBtn" style="min-height:50px;min-width:170px;padding:0 24px;font-size:16px;font-weight:800;border-radius:12px">${playing ? "⏸ Пауза" : "▶ Старт в наушники"}</button>
          <button type="button" class="sm ghost" id="lwNextBtn" style="min-height:46px;padding:0 16px;font-size:14px">⏭ Дальше</button>
        </div>
      </div>

      <div class="row" style="gap:10px;margin-top:12px;flex-wrap:wrap;align-items:center;justify-content:space-between">
        <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center">
          <span class="sub" style="font-size:12px">Пауза:</span>
          ${[[0.85, "Быстро"], [1.0, "Норма"], [1.3, "Спокойно"]].map(([v, l]) =>
            `<button type="button" class="sm ${ST.pauseScale===v?"":"ghost"}" data-lw-pause="${v}">${l}</button>`).join("")}
        </div>
        <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center">
          <span class="sub" style="font-size:12px">Темп носителя:</span>
          ${[[0.92, "0.92×"], [1.0, "1.0× TOEFL"], [1.08, "1.08×"]].map(([v, l]) =>
            `<button type="button" class="sm ${ST.rate===v?"":"ghost"}" data-lw-rate="${v}">${l}</button>`).join("")}
        </div>
        <label class="row" style="gap:6px;cursor:pointer;font-size:12.5px">
          <input type="checkbox" id="lwHideTxt" ${ST.hideText ? "checked" : ""}>
          <span>Скрывать текст (только ухо)</span>
        </label>
      </div>

      ${(ST.mode === "echo" || ST.mode === "exam") && scenes.length ? `
        <div class="row" style="gap:8px;margin-top:12px;align-items:center;flex-wrap:wrap">
          <span class="sub" style="font-size:12px">Сцена (пройдено ${doneScCnt}/${scenes.length}):</span>
          <select id="lwScenePick" style="max-width:340px">
            ${scenes.map((s, i) => `<option value="${i}" ${i === ST.sceneIdx ? "selected" : ""}>${ST.doneScenes.includes(s.id) ? "✓ " : ""}${i + 1}. ${esc(s.title)} (${esc(s.accent)})</option>`).join("")}
          </select>
        </div>` : ""}

      <div class="sub" style="margin-top:10px;font-size:12px;line-height:1.45">
        💡 <b>Как тренироваться на прогулке (20–25 мин):</b> 1) нажми <b>«Скачать офлайн»</b> по Wi-Fi дома → 2) включи <b>«Эхо-контроль»</b> или <b>«Сборка #5–#7»</b> → 3) заблокируй Pixel и убери в карман. Проговаривай фразы вполголоса/шёпотом сразу после <b>BEEP</b>, затем слушай сверку и повторяй второй раз уже без ошибок. Тап по наушнику: <b>Пауза / Следующая / Повтор</b>.
      </div>
    </div>`;
  }

  function updateUi() {
    if (!activeRoot || !activeRoot.isConnected) return;
    activeRoot.innerHTML = renderHtml();
    wireEvents(activeRoot);
  }

  function wireEvents(root) {
    root.querySelectorAll("[data-lw-mode]").forEach((b) => {
      b.onclick = () => setMode(b.dataset.lwMode);
    });
    root.querySelectorAll("[data-lw-pause]").forEach((b) => {
      b.onclick = () => { ST.pauseScale = Number(b.dataset.lwPause) || 1.0; savePrefs(); updateUi(); };
    });
    root.querySelectorAll("[data-lw-rate]").forEach((b) => {
      b.onclick = () => { ST.rate = Number(b.dataset.lwRate) || 1.0; savePrefs(); updateUi(); };
    });
    const ht = root.querySelector("#lwHideTxt");
    if (ht) ht.onchange = () => { ST.hideText = !!ht.checked; tempRevealText = false; savePrefs(); updateUi(); };
    const pk = root.querySelector("#lwPeekText");
    if (pk) pk.onclick = () => { tempRevealText = true; updateUi(); };
    const pb = root.querySelector("#lwPlayBtn");
    if (pb) pb.onclick = () => (playing ? stopPlayback() : startPlayback());
    const rb = root.querySelector("#lwRepeatBtn");
    if (rb) rb.onclick = () => repeatCurrent();
    const nb = root.querySelector("#lwNextBtn");
    if (nb) nb.onclick = () => skipItem(1);
    const sp = root.querySelector("#lwScenePick");
    if (sp) sp.onchange = () => pickScene(sp.value);
    const dl = root.querySelector("#lwDownloadOffline");
    if (dl) dl.onclick = () => void downloadOfflinePack();
  }

  function mount(container, onLogged) {
    activeRoot = container;
    onLoggedCallback = onLogged || null;
    if (cacheStatus.cachedCount === null) void checkCachedCount();
    updateUi();
  }

  function unmount() {
    activeRoot = null;
  }

  return {
    mount,
    unmount,
    stop: stopPlayback,
    start: startPlayback,
    isPlaying: () => playing,
  };
})();
