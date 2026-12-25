/* TOEFL_LNR_WALK.js — минималистичный карманный плеер «Speaking · В наушниках» (TOEFL iBT 2026).
   100% живые голоса носителей (261 предсгенерированный Edge Neural MP3: US / UK / CA / AU).
   Все 261 MP3 уже вшиты локально в Android APK (и кэшируются офлайн в браузере).
   Нажимаешь «▶ Начать» → автоматически идёт очередь всех непройденных MP3 без повторов,
   с работой на выключенном экране (Android foreground wake-lock + MediaSession с кнопок наушников). */
window.ETS_LNR_WALK = (function () {
  "use strict";

  const STATE_KEY = "toefl_lnr_walk_v2";
  const CACHE_PREFIX = "toefl-lnr-walk-audio-v2";
  const STYLE_ID = "etsLnrWalkStyle";

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const CSS = `
.lw-wrap{max-width:560px;margin:0 auto}
.lw-pills{display:flex;gap:5px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}
.lw-pills::-webkit-scrollbar{display:none}
.lw-pill{
  flex-shrink:0;padding:7px 12px!important;min-height:34px!important;border-radius:999px!important;
  font-size:12.5px!important;font-weight:700!important;
  background:var(--surface-sub)!important;color:var(--mut)!important;
  border:1px solid var(--line)!important;box-shadow:none!important;
}
.lw-pill.on{
  background:var(--ets-teal,#005F6B)!important;color:#FFFFFF!important;border-color:transparent!important;
}
[data-theme="dark"] .lw-pill.on{background:var(--gold,#FFD000)!important;color:#141517!important}
.lw-stage{
  background:var(--bg-card);border:1.5px solid var(--line);border-radius:20px;
  padding:20px 16px 18px;text-align:center;box-shadow:var(--card-shadow);
  transition:border-color .2s,background-color .2s;
}
.lw-stage.st-listen,.lw-stage.st-chunk{border-color:var(--info-border);background:var(--info-bg)}
.lw-stage.st-speak{border-color:var(--ok-border);background:var(--ok-bg)}
.lw-stage.st-verify{border-color:var(--gold-border);background:var(--gold-soft)}
.lw-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;color:var(--mut);font-weight:700;margin-bottom:10px}
.lw-title{font-size:15px;font-weight:800;color:var(--ink);line-height:1.3}
.lw-sub{font-size:12px;color:var(--mut);margin-top:2px}
.lw-phase{font-size:19px;font-weight:900;color:var(--ink);margin:14px 0 4px;line-height:1.25}
.lw-timer{font-family:'JetBrains Mono',monospace;font-size:36px;font-weight:900;line-height:1.1;min-height:42px;color:var(--gold)}
.lw-stage.st-speak .lw-timer{color:var(--ok-ink)}
.lw-controls{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:16px}
.lw-main-btn{
  min-width:176px;height:54px!important;min-height:54px!important;border-radius:999px!important;
  font-size:16px!important;font-weight:900!important;letter-spacing:.03em;padding:0 24px!important;
}
.lw-ico-btn{
  width:48px;height:48px!important;min-height:48px!important;padding:0!important;border-radius:50%!important;
  background:var(--surface-sub)!important;color:var(--ink)!important;border:1px solid var(--line-strong)!important;
  font-size:18px!important;display:inline-flex;align-items:center;justify-content:center;box-shadow:none!important;
}
.lw-sub-panel{
  margin-top:12px;padding:13px 15px;border-radius:16px;
  background:var(--bg-card);border:1.5px solid var(--line-strong);
  text-align:left;box-shadow:0 3px 12px rgba(15,23,42,.05);
}
.lw-sub-hdr{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--mut);margin-bottom:6px;
}
.lw-sub-main{
  font-size:17px;line-height:1.5;font-weight:700;color:var(--ink);word-break:break-word;
}
.lw-sub-ru{font-size:12.5px;color:var(--mut);margin-top:5px;line-height:1.4}
.lw-sub-chunks{display:grid;gap:4px;margin-bottom:7px;font-size:13px;color:var(--mut)}
.lw-sub-chunks .act{color:var(--ets-teal,#005F6B);font-weight:800}
[data-theme="dark"] .lw-sub-chunks .act{color:var(--gold,#FFD000)}
.lw-sub-prev{
  margin-top:9px;padding-top:8px;border-top:1px dashed var(--line);
  font-size:13px;line-height:1.42;color:var(--mut);
}
.lw-sub-prev b{color:var(--ink-soft,var(--mut));font-weight:700}
.lw-settings{
  margin-top:10px;background:var(--bg-card);border:1px solid var(--line);border-radius:14px;padding:10px 14px;
}
.lw-settings summary{cursor:pointer;font-size:13px;font-weight:700;color:var(--mut);list-style:none;display:flex;align-items:center;justify-content:space-between}
.lw-settings summary::-webkit-details-marker{display:none}
.lw-set-body{margin-top:12px;display:grid;gap:10px;padding-top:10px;border-top:1px solid var(--line)}
.lw-set-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12.5px;color:var(--mut)}
`;

  function ensureStyles() {
    if (typeof document === "undefined") return;
    let st = document.getElementById(STYLE_ID);
    if (!st) {
      st = document.createElement("style");
      st.id = STYLE_ID;
      document.head.appendChild(st);
    }
    st.textContent = CSS;
  }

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
    if (type === "beep") await playTone(880, 0.14, 0.15);
    else if (type === "echo") { await playTone(587, 0.09, 0.09); await playTone(740, 0.11, 0.09); }
    else if (type === "next") await playTone(440, 0.07, 0.06);
  }

  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(STATE_KEY) || localStorage.getItem("toefl_lnr_walk_v1") || "{}");
      return Object.assign(
        {
          mode: "echo",       // "echo" | "chunks" | "exam" | "top10" | "ti432"
          pauseScale: 1.0,
          rate: 1.0,
          showSubtitles: true, // по умолчанию субтитры ВСЕГДА видны снизу (можно нажать на любое слово для перевода!)
          doneLines: [],      // "<sceneId>:<idx>" — пройденные фразы LnR (строго без повторов!)
          doneChunks: [],     // "chk01" .. "chk30"
          doneTop: [],        // "top01" .. "top10"
          doneTi: [],         // "ti01" .. "ti16"
          curLineKey: "",     // текущий активный элемент очереди
          curChunkId: "",
          curTopId: "",
          curTiId: "",
          totalHeard: 0,
        },
        raw
      );
    } catch (_) {
      return {
        mode: "echo", pauseScale: 1.0, rate: 1.0, showSubtitles: true,
        doneLines: [], doneChunks: [], doneTop: [], doneTi: [],
        curLineKey: "", curChunkId: "", curTopId: "", curTiId: "", totalHeard: 0,
      };
    }
  }

  let ST = loadPrefs();
  function savePrefs() {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(ST)); } catch (_) {}
  }

  let playing = false;
  let runToken = 0;
  let phaseLabel = "Нажми «Начать»";
  let phaseKind = "idle";
  let activeChunkStep = 0; // 0=все, 1=чанк 1, 2=чанк 2
  let countdownSec = 0;
  let prevSentenceText = "";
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

  function hasNativeBundledAudio() {
    try { return !!(window.AndroidLab && typeof window.AndroidLab.hasBundledLnrAudio === "function" && window.AndroidLab.hasBundledLnrAudio()); }
    catch (_) { return false; }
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

  /* Плоский список всех 175 фраз LnR в строгом порядке сцен (сцена 1 #1→#7, сцена 2 #1→#7, ...) */
  function allLnRLines() {
    const out = [];
    const scenes = data().scenes || [];
    scenes.forEach((sc, si) => {
      (sc.lines || []).forEach((ln, li) => {
        out.push({
          key: `${sc.id}:${li}`,
          sceneId: sc.id,
          sceneIdx: si,
          sceneTitle: sc.title,
          accent: sc.accent,
          lineNum: li + 1,
          totalLines: sc.lines.length,
          text: ln.text,
          words: ln.words,
          audio: ln.audio,
        });
      });
    });
    return out;
  }

  function getModeQueueInfo(mode) {
    const d = data();
    if (mode === "chunks") {
      const list = (d.chunks || []).map((c, i) => ({ id: c.id, idx: i, item: c }));
      const done = Array.isArray(ST.doneChunks) ? ST.doneChunks : (ST.doneChunks = []);
      return { list, done, curField: "curChunkId" };
    }
    if (mode === "top10") {
      const list = (d.top10 || []).map((t, i) => ({ id: t.id, idx: i, item: t }));
      const done = Array.isArray(ST.doneTop) ? ST.doneTop : (ST.doneTop = []);
      return { list, done, curField: "curTopId" };
    }
    if (mode === "ti432") {
      const list = (d.interviews || []).map((q, i) => ({ id: q.id, idx: i, item: q }));
      const done = Array.isArray(ST.doneTi) ? ST.doneTi : (ST.doneTi = []);
      return { list, done, curField: "curTiId" };
    }
    // echo или exam: единая очередь из всех 175 фраз по порядку без повторений
    const list = allLnRLines().map((l, i) => ({ id: l.key, idx: i, item: l }));
    const done = Array.isArray(ST.doneLines) ? ST.doneLines : (ST.doneLines = []);
    return { list, done, curField: "curLineKey" };
  }

  /* Всегда выбирает первый НЕпройденный элемент очереди (если текущий не задан или уже пройден) */
  function pickCurrentEntry(mode) {
    const info = getModeQueueInfo(mode);
    if (!info.list.length) return null;
    const doneSet = new Set(info.done);
    if (doneSet.size >= info.list.length) {
      info.done.length = 0;
      doneSet.clear();
      savePrefs();
    }
    const curId = ST[info.curField];
    let hit = curId && !doneSet.has(curId) ? info.list.find((e) => e.id === curId) : null;
    if (!hit) {
      hit = info.list.find((e) => !doneSet.has(e.id)) || info.list[0];
      ST[info.curField] = hit.id;
      savePrefs();
    }
    return { entry: hit, total: info.list.length, doneCount: doneSet.size };
  }

  /* Отмечает элемент пройденным и переходит к следующему НЕпройденному в очереди */
  function markDoneAndAdvance(markCurrentDone) {
    const info = getModeQueueInfo(ST.mode);
    if (!info.list.length) return false;
    const curId = ST[info.curField];
    if (markCurrentDone && curId && !info.done.includes(curId)) {
      info.done.push(curId);
    }
    const doneSet = new Set(info.done);
    const curPos = info.list.findIndex((e) => e.id === curId);
    let next = null;
    for (let step = 1; step <= info.list.length; step++) {
      const cand = info.list[(Math.max(0, curPos) + step) % info.list.length];
      if (!doneSet.has(cand.id)) { next = cand; break; }
    }
    if (!next) {
      // Весь банк режима пройден целиком!
      ST[info.curField] = "";
      savePrefs();
      return false;
    }
    ST[info.curField] = next.id;
    savePrefs();
    return true;
  }

  function resetCurrentModeProgress() {
    const info = getModeQueueInfo(ST.mode);
    info.done.length = 0;
    ST[info.curField] = info.list[0] ? info.list[0].id : "";
    savePrefs();
    updateUi();
  }

  function getCurrentTarget() {
    const picked = pickCurrentEntry(ST.mode);
    if (!picked) return null;
    const { entry, total, doneCount } = picked;
    const x = entry.item;
    if (ST.mode === "chunks") {
      return {
        id: entry.id,
        pos: entry.idx + 1,
        total,
        doneCount,
        title: x.scene,
        sub: `Чанкинг #${x.lineNum} (${x.words} сл.) · ${x.accent}`,
        text: x.full,
        p1: x.p1,
        p2: x.p2,
        words: x.words,
        item: x,
      };
    }
    if (ST.mode === "top10") {
      return {
        id: entry.id,
        pos: entry.idx + 1,
        total,
        doneCount,
        title: x.tag,
        sub: `${x.words} сл. · ${x.accent}`,
        text: x.en,
        ru: x.ru,
        words: x.words,
        item: x,
      };
    }
    if (ST.mode === "ti432") {
      return {
        id: entry.id,
        pos: entry.idx + 1,
        total,
        doneCount,
        title: `${x.qtype} · ${x.topic}`,
        sub: `${x.accent} · спринт 45 с → 35 с → 25 с`,
        text: x.en,
        ru: "Каркас: " + x.hint,
        words: x.words,
        item: x,
      };
    }
    return {
      id: entry.id,
      pos: entry.idx + 1,
      total,
      doneCount,
      title: `${x.sceneTitle}`,
      sub: `Фраза ${x.lineNum}/${x.totalLines} (${x.words} сл.) · ${x.accent}`,
      text: x.text,
      words: x.words,
      item: x,
    };
  }

  async function checkCachedCount() {
    const urls = allAudioUrls();
    cacheStatus.total = urls.length;
    if (hasNativeBundledAudio()) {
      cacheStatus.cachedCount = urls.length;
      updateUi();
      return;
    }
    if (!("caches" in window)) return;
    try {
      const cache = await caches.open(CACHE_PREFIX);
      const keys = await cache.keys();
      cacheStatus.cachedCount = keys.length;
      updateUi();
      // В обычном браузере мягко подгружаем MP3 в фоне, если кэш неполный
      if (keys.length < urls.length && navigator.onLine && !cacheStatus.running) {
        void downloadOfflinePack(true);
      }
    } catch (_) {}
  }

  async function downloadOfflinePack(silent) {
    if (cacheStatus.running || hasNativeBundledAudio() || !("caches" in window)) return;
    const urls = allAudioUrls();
    cacheStatus = { running: true, done: 0, total: urls.length, cachedCount: cacheStatus.cachedCount || 0 };
    if (!silent) updateUi();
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
          if (!silent && (cacheStatus.done % 12 === 0 || cacheStatus.done === urls.length)) updateUi();
        }
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
      const keys = await cache.keys();
      cacheStatus.cachedCount = keys.length;
    } finally {
      cacheStatus.running = false;
      updateUi();
    }
  }

  function ensureKeepAlive(on, title) {
    try {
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
        if (keepAliveAudio) keepAliveAudio.pause();
        if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
      }
    } catch (_) {}
  }

  function updateMediaSession(title, artist) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: title || "Speaking · В наушниках",
        artist: artist || "TOEFL iBT 2026",
        album: "BERNETICS TOEFL Lab",
        artwork: [{ src: "icon-192.png", sizes: "192x192", type: "image/png" }],
      });
      navigator.mediaSession.playbackState = playing ? "playing" : "paused";
      navigator.mediaSession.setActionHandler("play", () => startPlayback());
      navigator.mediaSession.setActionHandler("pause", () => stopPlayback());
      navigator.mediaSession.setActionHandler("nexttrack", () => skipItem());
      navigator.mediaSession.setActionHandler("previoustrack", () => repeatCurrent());
    } catch (_) {}
  }

  function playMp3(url, playbackRate, token) {
    return new Promise(async (resolve, reject) => {
      if (token !== runToken) return resolve(false);
      let objectUrl = null;
      let playSrc = url;
      // В нативном Android APK файлы /audio/lnr-walk/*.mp3 перехватываются прямо из assets/ мгновенно;
      // в браузере сначала проверяем Cache Storage для офлайна.
      if (!hasNativeBundledAudio() && "caches" in window) {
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
      mainAudio.onerror = () => { cleanup(); reject(new Error("Ошибка аудио: " + url)); };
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
      const totalMs = Math.max(600, Math.round(seconds * 1000));
      const start = Date.now();
      phaseLabel = label;
      phaseKind = kind;
      countdownSec = Math.ceil(totalMs / 1000);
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

  async function runLoop(token) {
    while (playing && token === runToken) {
      const target = getCurrentTarget();
      if (!target) { stopPlayback(); return; }
      activeChunkStep = 0;
      // В медиа-уведомлении на экране блокировки показываем саму фразу — можно подсмотреть даже не разблокируя Pixel!
      updateMediaSession(target.text, `${target.title} · ${target.sub}`);
      if (window.AndroidLab && typeof window.AndroidLab.setCoachKeepAlive === "function") {
        try { window.AndroidLab.setCoachKeepAlive(true, target.text); } catch (_) {}
      }
      updateUi();

      const wc = Math.max(4, target.words || 8);
      const baseSpeakSec = Math.min(13, Math.max(4.0, wc * 0.54 + 2.3)) * ST.pauseScale;

      try {
        if (ST.mode === "ti432") {
          const q = target.item;
          phaseLabel = "🎧 Слушай вопрос"; phaseKind = "listen"; countdownSec = 0; updateUi();
          if (!(await playMp3(q.audio, ST.rate, token))) return;
          await playCue("beep");
          if (!(await waitPause(45, "🎤 Раунд 1/3 (45 с)", "speak", token))) return;
          await playCue("echo");
          if (!(await waitPause(2.8, "⚡ Раунд 2/3 — плотнее за 35 с", "verify", token))) return;
          await playCue("beep");
          if (!(await waitPause(35, "🎤 Раунд 2/3 (35 с)", "speak", token))) return;
          await playCue("echo");
          if (!(await waitPause(2.5, "🔥 Раунд 3/3 — автопилот за 25 с", "verify", token))) return;
          await playCue("beep");
          if (!(await waitPause(25, "🎤 Раунд 3/3 (25 с)", "speak", token))) return;

        } else if (ST.mode === "chunks") {
          const c = target.item;
          activeChunkStep = 1;
          phaseLabel = "🧩 1-я половина"; phaseKind = "chunk"; countdownSec = 0; updateUi();
          if (!(await playMp3(c.a1, ST.rate, token))) return;
          await playCue("beep");
          const p1Sec = Math.max(3.0, (c.p1.split(/\s+/).length * 0.55 + 1.6) * ST.pauseScale);
          if (!(await waitPause(p1Sec, "🎤 Повтори 1-ю половину", "speak", token))) return;

          activeChunkStep = 2;
          phaseLabel = "🧩 2-я половина"; phaseKind = "chunk"; countdownSec = 0; updateUi();
          if (!(await playMp3(c.a2, ST.rate, token))) return;
          await playCue("beep");
          const p2Sec = Math.max(3.0, (c.p2.split(/\s+/).length * 0.55 + 1.6) * ST.pauseScale);
          if (!(await waitPause(p2Sec, "🎤 Повтори 2-ю половину", "speak", token))) return;

          activeChunkStep = 0;
          await playCue("echo");
          phaseLabel = "🎧 Вся фраза целиком"; phaseKind = "listen"; countdownSec = 0; updateUi();
          if (!(await playMp3(c.aFull, ST.rate, token))) return;
          await playCue("beep");
          if (!(await waitPause(baseSpeakSec, "🎤 Собери целиком!", "speak", token))) return;

          await playCue("echo");
          phaseLabel = "🔁 Сверка с носителем"; phaseKind = "verify"; countdownSec = 0; updateUi();
          if (!(await playMp3(c.aFull, Math.min(1.0, ST.rate * 0.95), token))) return;

        } else if (ST.mode === "echo" || ST.mode === "top10") {
          const audioUrl = target.item.audio;
          phaseLabel = "🎧 Слушай носителя"; phaseKind = "listen"; countdownSec = 0; updateUi();
          if (!(await playMp3(audioUrl, ST.rate, token))) return;
          await playCue("beep");
          if (!(await waitPause(baseSpeakSec, "🎤 Повторяй вслух!", "speak", token))) return;

          await playCue("echo");
          const verifyRate = (wc >= 11 && ST.rate >= 0.98) ? 0.94 : ST.rate;
          phaseLabel = "🔁 Сверка с эталоном"; phaseKind = "verify"; countdownSec = 0; updateUi();
          if (!(await playMp3(audioUrl, verifyRate, token))) return;
          await playCue("beep");
          const fixSec = Math.max(3.2, baseSpeakSec * 0.85);
          if (!(await waitPause(fixSec, "🎤 Закрепи начисто!", "speak", token))) return;

        } else {
          phaseLabel = "🎧 Слушай (1× TOEFL)"; phaseKind = "listen"; countdownSec = 0; updateUi();
          if (!(await playMp3(target.item.audio, ST.rate, token))) return;
          await playCue("beep");
          if (!(await waitPause(baseSpeakSec, "🎤 Повторяй!", "speak", token))) return;
        }
      } catch (_) {
        phaseLabel = "⚠ Нет аудио — проверь сеть или нажми «Начать» снова";
        phaseKind = "idle";
        stopPlayback(true);
        updateUi();
        return;
      }

      if (!playing || token !== runToken) return;
      prevSentenceText = target.text || "";
      ST.totalHeard = (ST.totalHeard || 0) + 1;
      if (typeof onLoggedCallback === "function") {
        onLoggedCallback({ mode: ST.mode, sceneId: target.id, title: target.title, count: 1 });
      }
      const hasMore = markDoneAndAdvance(true);
      await playCue("next");
      if (!hasMore) {
        phaseLabel = "🎉 Все фразы режима пройдены!";
        phaseKind = "idle";
        stopPlayback(true);
        updateUi();
        return;
      }
      if (!(await waitPause(0.7, "Следующая…", "idle", token))) return;
    }
  }

  function startPlayback() {
    if (playing) return;
    getAudioCtx();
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

  function skipItem() {
    const cur = getCurrentTarget();
    if (cur && cur.text) prevSentenceText = cur.text;
    const wasPlaying = playing;
    if (wasPlaying) {
      runToken++;
      if (mainAudio) { try { mainAudio.pause(); } catch (_) {} }
    }
    markDoneAndAdvance(true);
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
    if (playing) stopPlayback();
    ST.mode = m;
    prevSentenceText = "";
    activeChunkStep = 0;
    phaseLabel = "Нажми «Начать»";
    phaseKind = "idle";
    savePrefs();
    updateUi();
  }

  function formatSubtitleHtml(text) {
    if (!text) return "";
    if (window.ETS_VOCAB && typeof ETS_VOCAB.wrapWords === "function") {
      try { return ETS_VOCAB.wrapWords(text); } catch (_) {}
    }
    return esc(text);
  }

  function renderHtml() {
    ensureStyles();
    const target = getCurrentTarget();
    const totalFiles = allAudioUrls().length;
    const bundled = hasNativeBundledAudio();
    const modes = [
      ["echo", "⚡ Эхо"],
      ["chunks", "🧩 #5–#7"],
      ["exam", "🎯 1× TOEFL"],
      ["top10", "🧱 Топ-10"],
      ["ti432", "🎙 4/3/2"],
    ];
    const stageCls = phaseKind !== "idle" ? `st-${phaseKind}` : "";
    const showSubs = ST.showSubtitles !== false;
    const remain = target ? Math.max(0, target.total - target.doneCount) : 0;

    return `<div class="lw-wrap" id="lnrWalkCard">
      <div class="lw-pills" role="tablist" aria-label="Режим тренировки в наушниках">
        ${modes.map(([k, lbl]) => `<button type="button" class="lw-pill ${ST.mode === k ? "on" : ""}" data-lw-mode="${k}">${lbl}</button>`).join("")}
      </div>

      <div class="lw-stage ${stageCls}">
        <div class="lw-meta">
          <span>${target ? `Пройдено ${target.doneCount} / ${target.total}` : "Очередь пуста"}</span>
          <span>${target ? `Осталось ${remain} · без повторов` : ""}</span>
        </div>
        <div class="lw-title">${esc(target ? target.title : "Нет данных")}</div>
        <div class="lw-sub">${esc(target ? target.sub : "")}</div>

        <div class="lw-phase" id="lwPhaseLbl">${esc(phaseLabel)}</div>
        <div class="lw-timer" id="lwCountdown">${countdownSec > 0 ? `${countdownSec} с` : (playing ? "●" : "—")}</div>

        <div class="lw-controls">
          <button type="button" class="lw-ico-btn" id="lwRepeatBtn" title="Повторить текущую">🔁</button>
          <button type="button" class="lw-main-btn" id="lwPlayBtn">${playing ? "⏸ Пауза" : "▶ Начать"}</button>
          <button type="button" class="lw-ico-btn" id="lwNextBtn" title="Следующая непройденная">⏭</button>
        </div>
      </div>

      ${target && showSubs ? `
        <div class="lw-sub-panel" id="lwSubPanel" data-vocab-src="Speaking · В наушниках">
          <div class="lw-sub-hdr">
            <span>💬 Субтитры</span>
            <span>тап на слово → перевод</span>
          </div>
          ${ST.mode === "chunks" && target.p1 ? `
            <div class="lw-sub-chunks">
              <div class="${activeChunkStep === 1 ? "act" : ""}">1) ${formatSubtitleHtml(target.p1)}</div>
              <div class="${activeChunkStep === 2 ? "act" : ""}">2) ${formatSubtitleHtml(target.p2)}</div>
            </div>` : ""}
          <div class="lw-sub-main">${formatSubtitleHtml(target.text)}</div>
          ${target.ru ? `<div class="lw-sub-ru">${esc(target.ru)}</div>` : ""}
          ${prevSentenceText && prevSentenceText !== target.text ? `
            <div class="lw-sub-prev"><b>Прошлая:</b> ${formatSubtitleHtml(prevSentenceText)}</div>` : ""}
        </div>` : ""}

      <details class="lw-settings">
        <summary>
          <span>⚙ Настройки · ${ST.rate}× · ${bundled || (cacheStatus.cachedCount >= totalFiles && totalFiles > 0) ? `✓ ${totalFiles} MP3 HD` : `кэш ${cacheStatus.cachedCount || 0}/${totalFiles}`}</span>
          <span>▾</span>
        </summary>
        <div class="lw-set-body">
          <div class="lw-set-row">
            <span>Темп носителя</span>
            <div class="row" style="gap:5px">
              ${[[0.92, "0.92×"], [1.0, "1.0×"], [1.08, "1.08×"]].map(([v, l]) =>
                `<button type="button" class="sm ${ST.rate === v ? "" : "ghost"}" data-lw-rate="${v}">${l}</button>`).join("")}
            </div>
          </div>
          <div class="lw-set-row">
            <span>Пауза на ответ</span>
            <div class="row" style="gap:5px">
              ${[[0.85, "Быстро"], [1.0, "Норма"], [1.3, "Спокойно"]].map(([v, l]) =>
                `<button type="button" class="sm ${ST.pauseScale === v ? "" : "ghost"}" data-lw-pause="${v}">${l}</button>`).join("")}
            </div>
          </div>
          <div class="lw-set-row">
            <label class="row" style="gap:6px;cursor:pointer;margin:0">
              <input type="checkbox" id="lwShowSubs" ${showSubs ? "checked" : ""} style="width:auto">
              <span>Субтитры снизу всегда на виду</span>
            </label>
            <button type="button" class="sm ghost" id="lwResetQueue">↺ Сбросить очередь</button>
          </div>
          ${!bundled ? `<div class="lw-set-row">
            <span>${cacheStatus.running ? `Загрузка HD MP3: ${cacheStatus.done}/${cacheStatus.total}…` : `Офлайн-MP3 в браузере: ${cacheStatus.cachedCount || 0}/${totalFiles}`}</span>
            <button type="button" class="sm ghost" id="lwDownloadOffline" ${cacheStatus.running ? "disabled" : ""}>📥 Загрузить все MP3</button>
          </div>` : `<div class="sub" style="font-size:12px">✓ Все ${totalFiles} MP3 в студийной чёткости (44.1 кГц · 96 кбит/с · -15 LUFS) вшиты прямо в приложение.</div>`}
        </div>
      </details>
    </div>`;
  }

  function updateUi() {
    if (!activeRoot || !activeRoot.isConnected) return;
    const detOpen = !!activeRoot.querySelector(".lw-settings")?.open;
    activeRoot.innerHTML = renderHtml();
    if (detOpen) {
      const d = activeRoot.querySelector(".lw-settings");
      if (d) d.open = true;
    }
    wireEvents(activeRoot);
  }

  function wireEvents(root) {
    root.querySelectorAll("[data-lw-mode]").forEach((b) => { b.onclick = () => setMode(b.dataset.lwMode); });
    root.querySelectorAll("[data-lw-pause]").forEach((b) => {
      b.onclick = () => { ST.pauseScale = Number(b.dataset.lwPause) || 1.0; savePrefs(); updateUi(); };
    });
    root.querySelectorAll("[data-lw-rate]").forEach((b) => {
      b.onclick = () => { ST.rate = Number(b.dataset.lwRate) || 1.0; savePrefs(); updateUi(); };
    });
    const ss = root.querySelector("#lwShowSubs");
    if (ss) ss.onchange = () => { ST.showSubtitles = !!ss.checked; savePrefs(); updateUi(); };
    root.querySelector("#lwPlayBtn")?.addEventListener("click", () => (playing ? stopPlayback() : startPlayback()));
    root.querySelector("#lwRepeatBtn")?.addEventListener("click", () => repeatCurrent());
    root.querySelector("#lwNextBtn")?.addEventListener("click", () => skipItem());
    root.querySelector("#lwResetQueue")?.addEventListener("click", () => resetCurrentModeProgress());
    root.querySelector("#lwDownloadOffline")?.addEventListener("click", () => void downloadOfflinePack(false));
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
