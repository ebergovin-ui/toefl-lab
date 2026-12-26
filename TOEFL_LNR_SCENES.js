/* TOEFL_LNR_SCENES.js (v9.0) — Реальные иллюстрации ETS TOEFL iBT 2026 и фотореалистичный видео-интервьюер:
   1. Listen & Repeat: настоящие панорамные иллюстрации в стиле ETS (monochrome pen-and-ink),
      где за 1.1 с ДО фразы нужная зона на картинке плавно «вспыхивает» в полном цвете + бирюзовой
      подсветкой ETS (#28A69A) и фирменной стрелкой-указателем (1-в-1 как на реальном TOEFL 2026!).
      На картинке НЕТ ни рамок, ни иконок в квадратах, ни текстовых спойлеров!
   2. Take an Interview: фотореалистичный студийный интервьюер (idle + speaking кадры),
      синхронизированный с реальным голосом Edge-TTS через Web Audio AnalyserNode (эффект живого видео!).
   3. Listening Speaker Portrait: фотореалистичный портрет спикера для Listening (как ETS Overview pp. 9-10).
*/
window.ETS_SPEAKING_SCENES = (function () {
  "use strict";

  const ASSET_BASE = "assets/scenes/";

  /* Точные координаты (в % от 960x720) нарисованных объектов на каждой панорамной иллюстрации */
  const SCENE_ZONES = {
    career_fair: {
      img: "career_fair.jpg",
      zones: {
        entrance:        { cx: 50, cy: 76, rx: 14, ry: 15, arrow: "up" },
        reception:       { cx: 28, cy: 76, rx: 14, ry: 14, arrow: "left" },
        booths:          { cx: 27, cy: 56, rx: 17, ry: 13, arrow: "left" },
        resume_stairs:   { cx: 22, cy: 36, rx: 17, ry: 14, arrow: "up-left" },
        interview_rooms: { cx: 61, cy: 25, rx: 21, ry: 15, arrow: "up-right" },
        aisle_line:      { cx: 53, cy: 50, rx: 12, ry: 14, arrow: "up" },
        auditorium:      { cx: 80, cy: 56, rx: 16, ry: 17, arrow: "right" }
      }
    },
    greenhouse: {
      img: "greenhouse.jpg",
      zones: {
        dome:       { cx: 30, cy: 27, rx: 23, ry: 20, arrow: "up-left" },
        sink:       { cx: 17, cy: 80, rx: 15, ry: 15, arrow: "left" },
        seedlings:  { cx: 27, cy: 56, rx: 18, ry: 14, arrow: "left" },
        gloves_desk:{ cx: 77, cy: 68, rx: 14, ry: 12, arrow: "right" },
        crates:     { cx: 66, cy: 51, rx: 14, ry: 11, arrow: "up-right" },
        blue_tags:  { cx: 28, cy: 40, rx: 20, ry: 10, arrow: "up-left" },
        door_sign:  { cx: 47, cy: 71, rx: 18, ry: 19, arrow: "up" },
        fountain:   { cx: 73, cy: 29, rx: 20, ry: 15, arrow: "up-right" },
        stone_path: { cx: 83, cy: 49, rx: 14, ry: 16, arrow: "right" }
      }
    },
    zoo_park: {
      img: "zoo_park.jpg",
      zones: {
        entrance:   { cx: 50, cy: 78, rx: 16, ry: 17, arrow: "up" },
        nofood:     { cx: 22, cy: 78, rx: 10, ry: 14, arrow: "left" },
        visitor:    { cx: 83, cy: 72, rx: 15, ry: 16, arrow: "right" },
        rhino:      { cx: 23, cy: 56, rx: 19, ry: 16, arrow: "left" },
        giraffe:    { cx: 28, cy: 26, rx: 22, ry: 17, arrow: "up-left" },
        bears:      { cx: 71, cy: 48, rx: 23, ry: 16, arrow: "right" },
        kids:       { cx: 74, cy: 23, rx: 18, ry: 14, arrow: "up-right" },
        path:       { cx: 48, cy: 47, rx: 12, ry: 16, arrow: "up" }
      }
    },
    campus_gym: {
      img: "campus_gym.jpg",
      zones: {
        entrance_desk: { cx: 48, cy: 70, rx: 15, ry: 17, arrow: "up" },
        cardio:        { cx: 22, cy: 70, rx: 16, ry: 18, arrow: "left" },
        pool:          { cx: 26, cy: 36, rx: 17, ry: 18, arrow: "up-left" },
        weights:       { cx: 50, cy: 34, rx: 14, ry: 16, arrow: "up" },
        climbing:      { cx: 74, cy: 24, rx: 15, ry: 16, arrow: "up-right" },
        lockers:       { cx: 77, cy: 45, rx: 15, ry: 13, arrow: "right" },
        studio:        { cx: 76, cy: 70, rx: 17, ry: 16, arrow: "right" }
      }
    },
    library_advising: {
      img: "library_advising.jpg",
      zones: {
        entrance_kiosk:{ cx: 53, cy: 70, rx: 14, ry: 15, arrow: "up" },
        return_bin:    { cx: 38, cy: 67, rx: 12, ry: 14, arrow: "left" },
        shelves:       { cx: 22, cy: 49, rx: 16, ry: 16, arrow: "left" },
        silent_rooms:  { cx: 38, cy: 23, rx: 18, ry: 13, arrow: "up-left" },
        group_tables:  { cx: 54, cy: 41, rx: 16, ry: 14, arrow: "up" },
        advising:      { cx: 81, cy: 44, rx: 15, ry: 16, arrow: "up-right" },
        help_desk:     { cx: 70, cy: 60, rx: 12, ry: 13, arrow: "right" }
      }
    },
    lab_studio: {
      img: "lab_studio.jpg",
      zones: {
        door_goggles:  { cx: 55, cy: 69, rx: 14, ry: 18, arrow: "up" },
        tech_desk:     { cx: 36, cy: 72, rx: 14, ry: 15, arrow: "left" },
        workbench:     { cx: 23, cy: 55, rx: 15, ry: 14, arrow: "left" },
        computers:     { cx: 26, cy: 36, rx: 19, ry: 14, arrow: "up-left" },
        planetarium:   { cx: 53, cy: 25, rx: 15, ry: 15, arrow: "up" },
        printers3d:    { cx: 73, cy: 31, rx: 15, ry: 15, arrow: "up-right" },
        art_sink:      { cx: 78, cy: 60, rx: 16, ry: 17, arrow: "right" }
      }
    },
    dining_bakery: {
      img: "dining_bakery.jpg",
      zones: {
        entrance_cashier:{ cx: 54, cy: 68, rx: 14, ry: 16, arrow: "up" },
        conveyor:        { cx: 30, cy: 73, rx: 16, ry: 14, arrow: "left" },
        bakery_case:     { cx: 28, cy: 52, rx: 15, ry: 13, arrow: "left" },
        fridge_cakes:    { cx: 36, cy: 27, rx: 14, ry: 14, arrow: "up-left" },
        salad_station:   { cx: 51, cy: 36, rx: 14, ry: 14, arrow: "up" },
        espresso:        { cx: 73, cy: 35, rx: 15, ry: 14, arrow: "up-right" },
        patio:           { cx: 80, cy: 63, rx: 17, ry: 18, arrow: "right" }
      }
    },
    hotel_museum: {
      img: "hotel_museum.jpg",
      zones: {
        entrance:        { cx: 48, cy: 72, rx: 15, ry: 16, arrow: "up" },
        taxi:            { cx: 83, cy: 79, rx: 15, ry: 13, arrow: "right" },
        lockers_luggage: { cx: 21, cy: 68, rx: 16, ry: 17, arrow: "left" },
        reception:       { cx: 29, cy: 50, rx: 13, ry: 12, arrow: "left" },
        elevators:       { cx: 23, cy: 33, rx: 15, ry: 15, arrow: "up-left" },
        gallery:         { cx: 52, cy: 26, rx: 17, ry: 16, arrow: "up" },
        courtyard:       { cx: 79, cy: 29, rx: 16, ry: 15, arrow: "up-right" },
        rooms_laundry:   { cx: 74, cy: 56, rx: 18, ry: 16, arrow: "right" }
      }
    },
    transit_hub: {
      img: "transit_hub.jpg",
      zones: {
        gate_counter: { cx: 54, cy: 78, rx: 17, ry: 15, arrow: "up" },
        lost_firstaid:{ cx: 18, cy: 73, rx: 15, ry: 15, arrow: "left" },
        shuttle_bus:  { cx: 26, cy: 52, rx: 16, ry: 13, arrow: "left" },
        road_garage:  { cx: 26, cy: 23, rx: 19, ry: 16, arrow: "up-left" },
        stadium:      { cx: 56, cy: 28, rx: 17, ry: 17, arrow: "up" },
        airplane:     { cx: 83, cy: 30, rx: 16, ry: 16, arrow: "up-right" },
        queue_bags:   { cx: 82, cy: 62, rx: 16, ry: 15, arrow: "right" }
      }
    }
  };

  /* 1-в-1 привязка каждого из 35 наборов Listen & Repeat к реальной иллюстрации и 7 конкретным зонам */
  const SET_CONFIG = {
    "mega-l17":              { scene: "career_fair",      seq: ["entrance", "reception", "booths", "resume_stairs", "interview_rooms", "aisle_line", "auditorium"] },
    "tt1-l0":                { scene: "career_fair",      seq: ["entrance", "reception", "auditorium", "interview_rooms", "booths", "reception", "aisle_line"] },
    "mega-l4":               { scene: "career_fair",      seq: ["entrance", "reception", "booths", "resume_stairs", "auditorium", "aisle_line", "interview_rooms"] },

    "sprint-repeat-1":       { scene: "greenhouse",       seq: ["dome", "sink", "seedlings", "gloves_desk", "crates", "blue_tags", "door_sign"] },
    "sprint-repeat-2":       { scene: "zoo_park",         seq: ["entrance", "rhino", "giraffe", "nofood", "bears", "kids", "visitor"] },
    "sprint-repeat-3":       { scene: "greenhouse",       seq: ["door_sign", "door_sign", "sink", "seedlings", "gloves_desk", "crates", "fountain"] },
    "sprint-repeat-6":       { scene: "greenhouse",       seq: ["dome", "stone_path", "gloves_desk", "blue_tags", "fountain", "fountain", "door_sign"] },

    "pt1-l0":                { scene: "zoo_park",         seq: ["giraffe", "bears", "path", "nofood", "rhino", "kids", "visitor"] },
    "tt4-l0":                { scene: "greenhouse",       seq: ["door_sign", "stone_path", "fountain", "gloves_desk", "dome", "door_sign", "blue_tags"] },

    "pt2-l0":                { scene: "campus_gym",       seq: ["entrance_desk", "cardio", "weights", "lockers", "studio", "studio", "entrance_desk"] },
    "tt5-l0":                { scene: "campus_gym",       seq: ["cardio", "weights", "studio", "pool", "cardio", "lockers", "studio"] },
    "mega-l14":              { scene: "campus_gym",       seq: ["entrance_desk", "cardio", "pool", "weights", "lockers", "climbing", "entrance_desk"] },

    "tt2-l0":                { scene: "library_advising", seq: ["entrance_kiosk", "entrance_kiosk", "entrance_kiosk", "help_desk", "shelves", "group_tables", "return_bin"] },
    "mega-l1":               { scene: "library_advising", seq: ["entrance_kiosk", "silent_rooms", "group_tables", "shelves", "group_tables", "help_desk", "silent_rooms"] },
    "mega-l11":              { scene: "library_advising", seq: ["entrance_kiosk", "shelves", "return_bin", "help_desk", "shelves", "return_bin", "advising"] },
    "mega-l12":              { scene: "library_advising", seq: ["entrance_kiosk", "advising", "help_desk", "advising", "advising", "help_desk", "silent_rooms"] },
    "sprint-repeat-10":      { scene: "library_advising", seq: ["entrance_kiosk", "advising", "group_tables", "help_desk", "advising", "advising", "silent_rooms"] },

    "battle_20261219-l0":    { scene: "lab_studio",       seq: ["door_goggles", "door_goggles", "tech_desk", "printers3d", "workbench", "tech_desk", "planetarium"] },
    "mega-l2":               { scene: "dining_bakery",    seq: ["entrance_cashier", "espresso", "bakery_case", "salad_station", "conveyor", "patio", "fridge_cakes"] },
    "mega-l16":              { scene: "lab_studio",       seq: ["tech_desk", "computers", "computers", "tech_desk", "computers", "computers", "tech_desk"] },
    "diag_20261223_b-lnr":   { scene: "lab_studio",       seq: ["door_goggles", "tech_desk", "planetarium", "planetarium", "art_sink", "tech_desk", "printers3d"] },
    "sprint-repeat-7":       { scene: "lab_studio",       seq: ["planetarium", "door_goggles", "planetarium", "computers", "tech_desk", "planetarium", "printers3d"] },
    "sprint-repeat-11":      { scene: "lab_studio",       seq: ["computers", "tech_desk", "computers", "computers", "printers3d", "computers", "tech_desk"] },
    "sprint-repeat-13":      { scene: "lab_studio",       seq: ["art_sink", "workbench", "door_goggles", "art_sink", "planetarium", "art_sink", "art_sink"] },

    "mega-l3":               { scene: "dining_bakery",    seq: ["entrance_cashier", "bakery_case", "fridge_cakes", "bakery_case", "entrance_cashier", "fridge_cakes", "entrance_cashier"] },
    "sprint-repeat-9":       { scene: "dining_bakery",    seq: ["bakery_case", "conveyor", "salad_station", "salad_station", "espresso", "patio", "entrance_cashier"] },

    "tt3-l0":                { scene: "hotel_museum",     seq: ["entrance", "reception", "elevators", "courtyard", "lockers_luggage", "rooms_laundry", "reception"] },
    "mega-l13":              { scene: "hotel_museum",     seq: ["reception", "courtyard", "courtyard", "elevators", "lockers_luggage", "rooms_laundry", "taxi"] },
    "neutral_20261222_a-lnr":{ scene: "hotel_museum",     seq: ["gallery", "reception", "elevators", "entrance", "lockers_luggage", "gallery", "reception"] },
    "sprint-repeat-4":       { scene: "hotel_museum",     seq: ["entrance", "lockers_luggage", "reception", "gallery", "gallery", "gallery", "reception"] },
    "sprint-repeat-5":       { scene: "hotel_museum",     seq: ["entrance", "reception", "rooms_laundry", "taxi", "lockers_luggage", "rooms_laundry", "reception"] },

    "mega-l10":              { scene: "transit_hub",      seq: ["gate_counter", "gate_counter", "queue_bags", "airplane", "airplane", "gate_counter", "airplane"] },
    "mega-l15":              { scene: "transit_hub",      seq: ["shuttle_bus", "shuttle_bus", "gate_counter", "stadium", "gate_counter", "shuttle_bus", "shuttle_bus"] },
    "sprint-repeat-8":       { scene: "transit_hub",      seq: ["shuttle_bus", "gate_counter", "shuttle_bus", "shuttle_bus", "road_garage", "road_garage", "lost_firstaid"] },
    "sprint-repeat-12":      { scene: "transit_hub",      seq: ["gate_counter", "stadium", "queue_bags", "stadium", "lost_firstaid", "road_garage", "stadium"] }
  };

  function resolveSceneKey(item) {
    if (item && item.id && SET_CONFIG[item.id]) return SET_CONFIG[item.id].scene;
    const t = String(((item && item.src) || "") + " " + ((item && item.scenario) || "")).toLowerCase();
    if (/greenhouse|botanical|garden|conservatory/.test(t)) return "greenhouse";
    if (/zoo|wildlife|nature|outdoor film|camping|hiking|outdoor equipment/.test(t)) return "zoo_park";
    if (/gym|fitness|aquatics|pool|recreation|climber|climbing/.test(t)) return "campus_gym";
    if (/career|orientation|conference|film festival|screening|showcase|music|practice room/.test(t)) return "career_fair";
    if (/bakery|dining|cafe|café|coffee|commons|kitchen/.test(t)) return "dining_bakery";
    if (/hotel|museum|gallery|residence|housing|dorm|clinic|health|mailroom/.test(t)) return "hotel_museum";
    if (/bus|transit|shuttle|flight|airport|stadium|bike|bicycle|parking/.test(t)) return "transit_hub";
    if (/lab|robot|radio|science|computer|art and design|marine|it |maker|workshop|studio/.test(t)) return "lab_studio";
    return "library_advising";
  }

  function resolveZone(item, activeIdx) {
    const sceneKey = resolveSceneKey(item);
    const sceneObj = SCENE_ZONES[sceneKey] || SCENE_ZONES.career_fair;
    const keys = Object.keys(sceneObj.zones);
    const cfg = item && item.id && SET_CONFIG[item.id];
    const origIdx = Array.isArray(item && item._origIdx) ? item._origIdx : null;
    const srcIdx = (origIdx && Number.isInteger(origIdx[activeIdx])) ? origIdx[activeIdx] : activeIdx;
    const zoneKey = (cfg && cfg.seq[srcIdx]) ? cfg.seq[srcIdx] : keys[activeIdx % keys.length];
    return {
      sceneKey,
      img: ASSET_BASE + sceneObj.img,
      zone: sceneObj.zones[zoneKey] || sceneObj.zones[keys[0]]
    };
  }

  /* Фирменная стрелка ETS (чёрная с толстой бирюзовой обводкой #38A89D — 1-в-1 как на скрине Егора!) */
  function etsArrowSvg(zone) {
    // Позиционируем стрелку аккуратно рядом с подсвеченной зоной, указывая прямо на неё
    let ax = zone.cx, ay = Math.min(90, zone.cy + zone.ry + 6), rot = 0;
    if (zone.cy > 66) { ay = Math.max(10, zone.cy - zone.ry - 6); rot = 180; }
    else if (zone.cx < 24) { ax = Math.min(88, zone.cx + zone.rx + 5); ay = zone.cy; rot = -90; }
    else if (zone.cx > 78) { ax = Math.max(12, zone.cx - zone.rx - 5); ay = zone.cy; rot = 90; }
    return `<g transform="translate(${ax * 9.6}, ${ay * 7.2}) rotate(${rot})" class="ets-arrow-bob">
      <path d="M0 -34 L22 -4 L9 -4 L9 32 L-9 32 L-9 -4 L-22 -4 Z"
            fill="#111827" stroke="#3FA396" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/>
    </g>`;
  }

  /* Рендер реальной ETS-иллюстрации Listen & Repeat с цветным прожектором + бирюзовой стрелкой */
  function renderLnrMap(item, activeIdx, phase) {
    const hasActive = Number.isInteger(activeIdx) && activeIdx >= 0 && activeIdx < 7;
    const info = resolveZone(item, hasActive ? activeIdx : 0);
    const z = info.zone;
    const clipStyle = hasActive
      ? `clip-path:ellipse(${z.rx}% ${z.ry}% at ${z.cx}% ${z.cy}%);opacity:1`
      : `clip-path:ellipse(0% 0% at 50% 50%);opacity:0`;

    const overlaySvg = hasActive
      ? `<svg viewBox="0 0 960 720" class="ets-scene-overlay" aria-hidden="true">
          <ellipse cx="${z.cx * 9.6}" cy="${z.cy * 7.2}" rx="${z.rx * 9.6}" ry="${z.ry * 7.2}"
                   fill="rgba(40,166,154,0.10)" stroke="#28A69A" stroke-width="6" class="ets-scene-halo"/>
          ${etsArrowSvg(z)}
        </svg>`
      : "";

    const phaseText = phase === "focus" ? "Обрати внимание на подсвеченную зону…"
      : phase === "listen" ? "Слушай фразу внимательно (1 раз)"
      : phase === "pause" ? "Пауза ETS — удержи фразу в голове…"
      : phase === "record" ? "Говори — повторяй вслух!"
      : phase === "intro" ? "Слушай введение сценария…"
      : phase === "done" ? "Все 7 фраз завершены"
      : "";

    return `<div class="ets-scene-stage ${phase || "idle"}">
      <div class="ets-scene-canvas">
        <img src="${info.img}" alt="TOEFL Listen and Repeat illustration" class="ets-scene-base" draggable="false">
        <img src="${info.img}" alt="" aria-hidden="true" class="ets-scene-color" style="${clipStyle}" draggable="false">
        ${overlaySvg}
      </div>
      ${phaseText ? `<div class="ets-scene-status ${phase}">${phaseText}</div>` : ""}
    </div>`;
  }

  /* Фотореалистичный видео-фрейм интервьюера для Take an Interview (1-в-1 как ETS Overview p. 20) */
  function isFemaleSpeaker(speaker) {
    const s = String((speaker && speaker.name) || "") + " " + String((speaker && speaker.voice) || "");
    if (/\b(guy|ryan|william|mark|david|james|daniel|michael|alex|male|man)\b/i.test(s)) return false;
    return true;
  }

  function renderInterviewerFrame(speaker, phase, qIndex) {
    const tag = isFemaleSpeaker(speaker) ? "f" : "m";
    const idleSrc = `${ASSET_BASE}interviewer_${tag}_idle.jpg`;
    const talkSrc = `${ASSET_BASE}interviewer_${tag}_talk.jpg`;
    const isSpeaking = phase === "listen" || phase === "intro";
    const isRec = phase === "record";
    return `<div class="ets-photo-video ${phase || "idle"}" data-ti-video>
      <div class="ets-photo-viewport ${isSpeaking ? "speaking" : (isRec ? "listening" : "idle")}">
        <img src="${idleSrc}" alt="TOEFL Interviewer" class="ets-photo-layer ets-photo-idle" draggable="false">
        <img src="${talkSrc}" alt="" aria-hidden="true" class="ets-photo-layer ets-photo-talk" data-ti-talk-img style="opacity:${isSpeaking ? 0.5 : 0}" draggable="false">
      </div>
    </div>`;
  }

  /* Фотореалистичный спикер для Listening (1-в-1 как ETS Overview pp. 9-10) */
  function renderListeningPortrait(mode, playing) {
    const isConv = /conversation/i.test(String(mode || ""));
    if (isConv) {
      return `<div class="ets-listen-photos dual ${playing ? "playing" : ""}">
        <img src="${ASSET_BASE}interviewer_f_idle.jpg" alt="Speaker 1" draggable="false">
        <img src="${ASSET_BASE}interviewer_m_idle.jpg" alt="Speaker 2" draggable="false">
      </div>`;
    }
    const isMale = /talk|lecture|announce/i.test(String(mode || ""));
    const src = `${ASSET_BASE}interviewer_${isMale ? "m" : "f"}_${playing ? "talk" : "idle"}.jpg`;
    return `<div class="ets-listen-photos single ${playing ? "playing" : ""}">
      <img src="${src}" alt="Speaker" draggable="false">
    </div>`;
  }

  /* Реалистичная синхронизация движений губ/мимики интервьюера с живым звуком голоса (30 fps) */
  let activeLipRaf = 0;
  let activeAudioCtx = null;

  function stopInterviewerTalk() {
    if (activeLipRaf) { cancelAnimationFrame(activeLipRaf); activeLipRaf = 0; }
    document.querySelectorAll("[data-ti-talk-img]").forEach((img) => { img.style.opacity = "0"; });
  }

  function startInterviewerTalk(audioEl) {
    stopInterviewerTalk();
    let analyser = null;
    let dataArr = null;
    try {
      if (audioEl && (window.AudioContext || window.webkitAudioContext)) {
        if (!activeAudioCtx) activeAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (activeAudioCtx.state === "suspended") activeAudioCtx.resume().catch(() => {});
        if (!audioEl._etsSourceNode) {
          audioEl._etsSourceNode = activeAudioCtx.createMediaElementSource(audioEl);
          audioEl._etsAnalyser = activeAudioCtx.createAnalyser();
          audioEl._etsAnalyser.fftSize = 256;
          audioEl._etsSourceNode.connect(audioEl._etsAnalyser);
          audioEl._etsAnalyser.connect(activeAudioCtx.destination);
        }
        analyser = audioEl._etsAnalyser;
        dataArr = new Uint8Array(analyser.frequencyBinCount);
      }
    } catch (_) {
      analyser = null;
    }

    const t0 = performance.now();
    let smooth = 0;
    const loop = (now) => {
      const img = document.querySelector("[data-ti-talk-img]");
      if (!img) { activeLipRaf = 0; return; }
      let target = 0;
      if (analyser && dataArr) {
        analyser.getByteFrequencyData(dataArr);
        // Средняя амплитуда голосового диапазона (300–3000 Гц)
        let sum = 0;
        for (let i = 2; i < 28; i++) sum += dataArr[i];
        const avg = sum / 26;
        target = avg > 14 ? Math.min(1, (avg - 12) / 55) : 0;
      } else {
        // Плавный естественный речевой ритм (~4 слога/сек с микро-паузами)
        const sec = (now - t0) / 1000;
        const phrasePause = (Math.sin(sec * 1.35) > -0.55) ? 1 : 0;
        target = phrasePause * (0.5 + 0.5 * Math.sin(sec * 21.5 + Math.sin(sec * 7.1)));
      }
      smooth = smooth * 0.55 + target * 0.45;
      img.style.opacity = smooth.toFixed(2);
      activeLipRaf = requestAnimationFrame(loop);
    };
    activeLipRaf = requestAnimationFrame(loop);
  }

  return {
    renderLnrMap,
    renderInterviewerFrame,
    renderListeningPortrait,
    startInterviewerTalk,
    stopInterviewerTalk,
    resolveSceneKey,
    SCENE_ZONES
  };
})();
