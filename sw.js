/* sw.js — Service Worker для офлайн-работы BERNETICS TOEFL Lab (в метро и на прогулке)
   при сохранении единого origin (https://ebergovin-ui.github.io/toefl-lab/) и автосинхронизации. */
const CACHE_NAME = "toefl-lab-v2026-12-30-v119";
const LNR_WALK_CACHE = "toefl-lnr-walk-audio-v2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./cards.html",
  "./manifest.json",
  "./manifest-cards.json",
  "./icon-cards-192.png",
  "./icon-cards-512.png",
  "./assets/scenes/career_fair.jpg",
  "./assets/scenes/greenhouse.jpg",
  "./assets/scenes/campus_gym.jpg",
  "./assets/scenes/library_advising.jpg",
  "./assets/scenes/lab_studio.jpg",
  "./assets/scenes/dining_bakery.jpg",
  "./assets/scenes/hotel_museum.jpg",
  "./assets/scenes/transit_hub.jpg",
  "./assets/scenes/zoo_park.jpg",
  "./assets/scenes/health_clinic.jpg",
  "./assets/scenes/campus_bookstore.jpg",
  "./assets/scenes/art_museum.jpg",
  "./assets/scenes/aquatics_pool.jpg",
  "./assets/scenes/bike_share.jpg",
  "./assets/scenes/ferry_terminal.jpg",
  "./assets/scenes/planetarium.jpg",
  "./assets/scenes/farmers_market.jpg",
  "./assets/scenes/city_park.jpg",
  "./assets/scenes/music_wing.jpg",
  "./assets/scenes/theater_hall.jpg",
  "./assets/scenes/national_park.jpg",
  "./assets/scenes/city_aquarium.jpg",
  "./assets/scenes/student_dorm.jpg",
  "./assets/scenes/airport_terminal.jpg",
  "./assets/scenes/coffee_bakery.jpg",
  "./assets/scenes/post_mailroom.jpg",
  "./assets/scenes/interviewer_f_idle.jpg",
  "./assets/scenes/interviewer_f_talk.jpg",
  "./assets/scenes/interviewer_m_idle.jpg",
  "./assets/scenes/interviewer_m_talk.jpg",
  "./TOEFL_LAB_DATA.js",
  "./TOEFL_MOCK_FRESH.js",
  "./TOEFL_MOCK_22.js",
  "./TOEFL_MOCK_23.js",
  "./TOEFL_MOCK_27.js",
  "./TOEFL_CHECK.js",
  "./TOEFL_CHARTS.js",
  "./TOEFL_ADAPTIVE.js",
  "./TOEFL_AI_CLIENT.js",
  "./TOEFL_MEGA_BANK.js",
  "./TOEFL_SPRINT_BANK.js",
  "./TOEFL_BANK_V12_R.js",
  "./TOEFL_BANK_V12_L.js",
  "./TOEFL_BANK_V12_S.js",
  "./TOEFL_BANK_V13_LNR50.js",
  "./TOEFL_BANK_V14_LNR30.js",
  "./TOEFL_BANK_V15_LNR30.js",
  "./TOEFL_BANK_V16_ETS_FRESH.js",
  "./TOEFL_LNR_SCENES.js",
  "./TOEFL_LNR_WALK_DATA.js",
  "./TOEFL_LNR_WALK.js",
  "./TOEFL_SPEECH_QUEUE.js",
  "./TOEFL_TIPS.js",
  "./TOEFL_HACKS.js",
  "./TOEFL_TIPS.css",
  "./TOEFL_TIPS.html",
  "./TOEFL_GRAMMAR_PHRASES.js",
  "./TOEFL_ANCHORS.js",
  "./TOEFL_PHRASE_CARDS.js",
  "./TOEFL_PACER.js",
  "./TOEFL_CONTEXT_DRILL.js",
  "./TOEFL_WRITE_DRILL.js",
  "./TOEFL_DETAIL_GYM.js",
  "./TOEFL_PLAYBOOKS.js",
  "./TOEFL_CARDS_DECKS.js",
  "./TOEFL_VOCAB.js",
  "./TOEFL_WORD_CARDS.js",
  "./TOEFL_WALK_BANK.js",
  "./TOEFL_BAS_GENERATOR.js",
  "./TOEFL_STUDIOS.js",
  "./TOEFL_CURRICULUM.js",
  "./TOEFL_COURSE_UI.js",
  "./TOEFL_MASCOTS.js",
  "./TOEFL_SYNC.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      // Сохраняем офлайн-кэш живых MP3 для режима в наушниках при обновлениях приложения
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== LNR_WALK_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Никогда не кэшируем внешние API (GitHub Gist, Gemini, локальный /api/), version.json и daily_overrides.json
  if (url.origin !== location.origin || url.pathname.includes("/api/") || url.pathname.endsWith("/version.json") || url.pathname.endsWith("/daily_overrides.json")) return;
  if (e.request.method !== "GET") return;

  // Cache-first для живых MP3 режима «Listen & Repeat · В наушниках» (мгновенный старт в метро и без задержек!)
  if (url.pathname.includes("/audio/lnr-walk/")) {
    e.respondWith(
      caches.open(LNR_WALK_CACHE).then((cache) =>
        cache.match(e.request, { ignoreSearch: true }).then((hit) => {
          if (hit) return hit;
          return fetch(e.request).then((resp) => {
            if (resp && resp.status === 200) cache.put(e.request, resp.clone()).catch(() => {});
            return resp;
          });
        })
      )
    );
    return;
  }

  // Network-first для HTML/JS (всегда свежая версия), с мгновенным откатом в кэш в метро!
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, copy)).catch(() => {});
        }
        return resp;
      })
      .catch(() =>
        caches.match(e.request, { ignoreSearch: true }).then((hit) => {
          if (hit) return hit;
          if (e.request.mode === "navigate") return caches.match("./index.html");
          return new Response("", { status: 503, statusText: "Offline" });
        })
      )
  );
});
