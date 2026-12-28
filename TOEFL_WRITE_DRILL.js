/* TOEFL_WRITE_DRILL.js — Интерактивный пошаговый конструктор Writing по частям (v14.9).
   Два полноценных мастер-класса (32 уникальных упражнения: 16 Academic Discussion + 16 Write an Email):
   - Трек "disc" (Academic Discussion):
       Этап 1 · Позиция + связь с однокурсником (4)
       Этап 2 · Свой НОВЫЙ аргумент (4)
       Этап 3 · Конкретный пример / механизм на 5/5 (4)
       Этап 4 · 60-сек Вычитка «Убийцы баллов» (4)
   - Трек "email" (Write an Email):
       Этап 1 · Тон и старт письма (4)
       Этап 2 · Все 3 буллета и скрытые подвопросы (4)
       Этап 3 · Вежливый косвенный вопрос + детали (4)
       Этап 4 · 60-сек Вычитка опечаток (4)
   Автоматически фиксирует выполнение в studioLog (kind: "write_drill_disc" / "write_drill_email"). */
window.ETS_WRITE_DRILL = (function () {
  "use strict";

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const STYLE_ID = "etsWriteDrillStyle";
  const CSS = `
.wd-wrap{display:grid;gap:12px}
.wd-tracks{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.wd-tbtn{padding:8px 14px;border-radius:11px;border:1.5px solid var(--line);background:var(--surface-sub);color:var(--ink);font-size:13px;font-weight:800;cursor:pointer;min-height:36px;box-shadow:none}
.wd-tbtn.on{background:var(--ets-teal);color:#FFFFFF;border-color:var(--ets-teal)}
.wd-stages{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.wd-sbtn{padding:6px 11px;border-radius:9px;border:1px solid var(--line);background:var(--bg-card);color:var(--mut);font-size:12px;font-weight:700;cursor:pointer;min-height:32px;box-shadow:none}
.wd-sbtn.on{background:var(--gold-soft);color:var(--gold);border-color:var(--gold-border)}
.wd-card{background:var(--bg-card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;box-shadow:var(--card-shadow)}
.wd-prompt{padding:12px 14px;border-radius:12px;background:var(--gold-soft);border:1px solid var(--gold-border);margin-bottom:12px}
.wd-tag{font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--gold)}
.wd-q{font-size:15px;font-weight:700;color:var(--ink);margin-top:4px;line-height:1.45}
.wd-sub{font-size:13px;color:var(--ink-soft);margin-top:5px;line-height:1.45}
.wd-opts{display:grid;gap:8px;margin-top:8px}
.wd-opt{width:100%;text-align:left;padding:11px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg-card);color:var(--ink);font-size:13.8px;line-height:1.45;cursor:pointer;box-shadow:none;min-height:auto}
.wd-opt:hover:not(:disabled){border-color:var(--ets-teal);background:var(--bg-hover)}
.wd-opt.ok{border-color:var(--ok);background:var(--ok-bg);color:var(--ok-ink);font-weight:700}
.wd-opt.bad{border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink)}
.wd-why{margin-top:8px;padding:10px 12px;border-radius:10px;font-size:13px;line-height:1.45}
.wd-why.ok{background:var(--ok-bg);border:1px solid var(--ok-border);color:var(--ok-ink)}
.wd-why.bad{background:var(--bad-bg);border:1px solid var(--bad-border);color:var(--bad-ink)}
.wd-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.wd-chip{padding:6px 11px;border-radius:999px;border:1px solid var(--gold-border);background:var(--gold-soft);color:var(--ink);font-size:12.5px;font-weight:700;cursor:pointer;min-height:32px;box-shadow:none}
.wd-chip:hover{background:var(--ets-teal);color:#FFFFFF;border-color:var(--ets-teal)}
.wd-ta{width:100%;min-height:92px;padding:11px 13px;border-radius:12px;border:1.5px solid var(--line-strong);background:var(--bg-card);color:var(--ink);font:14.5px/1.55 'Inter',sans-serif;resize:vertical}
.wd-ta:focus{outline:none;border-color:var(--ets-teal)}
.wd-checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:7px;margin-top:10px}
.wd-chk{padding:7px 10px;border-radius:9px;font-size:12.5px;font-weight:700;border:1px solid var(--line)}
.wd-chk.ok{background:var(--ok-bg);border-color:var(--ok-border);color:var(--ok-ink)}
.wd-chk.warn{background:var(--warn-bg);border-color:var(--warn-border);color:var(--warn-ink)}
.wd-draft{padding:11px 13px;border-radius:11px;background:var(--surface-sub);border:1px solid var(--line);font-size:13.8px;line-height:1.55;color:var(--ink);white-space:pre-wrap;margin:8px 0}
.wd-pbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px 13px;border-radius:11px;background:var(--surface-sub);border:1px solid var(--line);margin-bottom:10px}
.wd-clock{font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:900;color:var(--ets-teal)}
.wd-clock.low{color:var(--bad)}
`;

  function ensureStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* =========================================================================
     ТРЕК 1: ACADEMIC DISCUSSION ПО ЧАСТЯМ (16 заданий = 4 этапа × 4 темы)
     ========================================================================= */
  const DISC_DRILLS = [
    // --- Этап 1: Позиция + связь с однокурсником (4) ---
    {
      id: "wd-d1-1", track: "disc", stage: "1", type: "choice_write",
      badge: "Этап 1 · Позиция + связь с однокурсником",
      question: "Professor: Should universities require all students to take at least one course in personal finance?",
      context: "Maya: Yes, young adults struggle with budgets and debt. | Liam: No, universities should focus only on academic majors.",
      step1Title: "Шаг 1 · Выбери ЧИСТЫЙ старт на 5/5 (лови тавтологии и неверную сторону!):",
      choices: [
        { ok: false, text: "In my view, I believe that personal finance is a good thing, and I agree with Liam that everyone should learn budgeting.", why: "Две ошибки сразу: «In my view, I believe» (тавтология!) + ты сказал «agree with Liam», хотя Лиам ПРОТИВ курса!" },
        { ok: true, text: "In my view, requiring a basic personal finance course is a smart investment, so I strongly agree with Maya's point about helping students avoid debt.", why: "Идеал 5/5! Чёткая позиция, без тавтологии, правильная опора на Майю по смыслу." },
        { ok: false, text: "Personal finance is very important in modern society for many people around the world.", why: "Вода (2/5): нет ни прямого ответа профессору, ни упоминания однокурсника." },
      ],
      starters: [
        "In my view, universities should require a personal finance course, so I strongly agree with Maya's point that",
        "While Liam raises a fair concern about academic focus, I believe requiring personal finance is more practical because",
      ],
      hint: "Напиши 1 чистую стартовую фразу (14+ слов) с именем Maya или Liam и БЕЗ «In my view, I believe»!",
      model: "While Liam raises a fair concern about keeping degrees focused on academic majors, I believe a short mandatory finance course is essential because almost every graduate must manage rent, taxes, and student loans.",
      checkRules: [
        { label: "Упомянут однокурсник (Maya / Liam)", test: (t) => /\b(maya|liam)\b/i.test(t) },
        { label: "Нет тавтологии «In my view, I believe»", test: (t) => !/\bin my view,?\s+i\s+(believe|think)\b/i.test(t) },
        { label: "Есть ясная позиция (should / believe / agree)", test: (t) => /\b(should|agree|believe|support|essential|important|practical|smart)\b/i.test(t) },
        { label: "Полная фраза (≥ 14 слов)", test: (t, w) => w >= 14 },
      ],
    },
    {
      id: "wd-d1-2", track: "disc", stage: "1", type: "choice_write",
      badge: "Этап 1 · Позиция + мягкий контраст",
      question: "Professor: Should city centers ban private cars and allow only public transit, bikes, and pedestrians?",
      context: "Elena: Yes, it cuts pollution and makes streets safer. | Sam: No, families and delivery workers rely on cars.",
      step1Title: "Шаг 1 · Какой старт показывает зрелый баланс уровня 5/5?",
      choices: [
        { ok: true, text: "While Sam raises a fair concern about families and deliveries, I believe restricting private cars in downtown areas is the better long-term choice.", why: "Чистые 5/5! Мягкая уступка «While Sam raises…» + ясная позиция — золотой стандарт ETS." },
        { ok: false, text: "I think Elena is right and Sam is also right, so both options are good.", why: "Уход от выбора! Профессор задал вопрос «Should city centers ban…?» — займи ясную сторону!" },
        { ok: false, text: "In my point of view, I think cars are bad things for cities.", why: "Тавтология «In my point of view, I think» + разговорное «bad things» + нет имени студента." },
      ],
      starters: [
        "While Sam raises a fair concern about deliveries, I believe limiting private cars in city centers is wiser because",
        "In my view, keeping city centers car-free is much safer, so I strongly agree with Elena's point about",
      ],
      hint: "Собери 1 стартовое предложение (14+ слов) с именем Elena или Sam — без «bad things» и тавтологии!",
      model: "In my view, restricting private cars in downtown streets is a smart policy, so I strongly agree with Elena's point about cleaner air and pedestrian safety.",
      checkRules: [
        { label: "Упомянут однокурсник (Elena / Sam)", test: (t) => /\b(elena|sam)\b/i.test(t) },
        { label: "Нет «In my view, I believe» / «bad things»", test: (t) => !/\bin my (point of )?view,?\s+i\s+(believe|think)\b|\bbad things\b/i.test(t) },
        { label: "Чёткая позиция по теме", test: (t) => /\b(car|transit|downtown|city|restrict|ban|limit|pedestrian|agree|believe)\b/i.test(t) },
        { label: "Полная фраза (≥ 14 слов)", test: (t, w) => w >= 14 },
      ],
    },
    {
      id: "wd-d1-3", track: "disc", stage: "1", type: "choice_write",
      badge: "Этап 1 · Позиция в сложной теме (как космос на Arno!)",
      question: "Professor: Should private companies be allowed to mine asteroids in space for profit?",
      context: "Megan: Yes, private funding speeds up space innovation. | David: No, space should stay a shared scientific commons like Antarctica.",
      step1Title: "Шаг 1 · Исправляем реальный старт из твоего Arno! Какой вариант на 5/5?",
      choices: [
        { ok: false, text: "In my view, I believe that celestial bodies should be protected as to Antarctica, so I agree with David.", why: "Две реальные ошибки из Arno: «In my view, I believe» (тавтология) и «as to Antarctica» (нужно «like Antarctica»!)." },
        { ok: true, text: "In my view, celestial bodies should be protected as a shared scientific commons like Antarctica, so I strongly agree with David's concern about corporate monopolies.", why: "Идеал 5/5! Чистая грамматика («like Antarctica»), без тавтологии, ясная связь с Дэвидом." },
        { ok: false, text: "Megan says private companies are fast, and space mining is very interesting for science.", why: "Нет собственной позиции — просто пересказ Меган." },
      ],
      starters: [
        "In my view, space resources should remain protected like Antarctica, so I strongly agree with David's point about",
        "While David raises a valid concern about monopolies, I believe regulated private mining is practical because",
      ],
      hint: "Напиши чистый старт (14+ слов) про астероиды с именем David или Megan — используй «like Antarctica», НЕ «as to»!",
      model: "While David raises a fair concern about corporate monopolies, I believe tightly regulated private space mining could accelerate clean technology if governments enforce clear international rules.",
      checkRules: [
        { label: "Упомянут однокурсник (David / Megan)", test: (t) => /\b(david|megan)\b/i.test(t) },
        { label: "Нет «as to» и нет «In my view, I believe»", test: (t) => !/\bas to antarctica\b|\bin my view,?\s+i\s+(believe|think)\b/i.test(t) },
        { label: "Ясная позиция", test: (t) => /\b(should|agree|believe|protect|regulate|allow|ban|mining|space)\b/i.test(t) },
        { label: "Полная фраза (≥ 14 слов)", test: (t, w) => w >= 14 },
      ],
    },
    {
      id: "wd-d1-4", track: "disc", stage: "1", type: "choice_write",
      badge: "Этап 1 · Позиция о 4-дневной рабочей неделе",
      question: "Professor: Should companies switch from a five-day workweek to a four-day workweek with the same pay?",
      context: "Chloe: Yes, rested workers are far more productive. | Ben: No, customer-facing firms would lose revenue and miss deadlines.",
      step1Title: "Шаг 1 · Выбери лучший старт для Academic Discussion:",
      choices: [
        { ok: false, text: "Dear Professor, I am writing to tell you that a four-day week is nice.", why: "Это старт для Write an Email! В Academic Discussion НИКОГДА не пишем «Dear Professor»!" },
        { ok: false, text: "Chloe is right because four days is less than five days.", why: "Слишком примитивно и нет нового смысла." },
        { ok: true, text: "While Ben makes a fair point about customer-facing businesses, I believe a four-day workweek is far more effective for knowledge-based teams.", why: "5/5! Мягкая уступка + умное уточнение (knowledge-based teams) сразу задают высокий уровень." },
      ],
      starters: [
        "While Ben raises a fair concern about client deadlines, I believe a four-day workweek works better because",
        "In my view, a four-day schedule boosts focus, so I strongly agree with Chloe's point about",
      ],
      hint: "Напиши 1 сильный старт (14+ слов) с именем Chloe или Ben — без «Dear Professor»!",
      model: "In my view, switching to a four-day workweek is a practical move for modern offices, so I strongly agree with Chloe's point that rested employees work with higher focus.",
      checkRules: [
        { label: "Упомянут однокурсник (Chloe / Ben)", test: (t) => /\b(chloe|ben)\b/i.test(t) },
        { label: "Нет «Dear Professor» и тавтологий", test: (t) => !/\bdear professor\b|\bin my view,?\s+i\s+(believe|think)\b/i.test(t) },
        { label: "Есть ясная позиция", test: (t) => /\b(four-day|workweek|schedule|agree|believe|effective|productive|practical)\b/i.test(t) },
        { label: "Полная фраза (≥ 14 слов)", test: (t, w) => w >= 14 },
      ],
    },

    // --- Этап 2: Свой НОВЫЙ аргумент (4) ---
    {
      id: "wd-d2-1", track: "disc", stage: "2", type: "choice_write",
      badge: "Этап 2 · Свой НОВЫЙ аргумент (убиваем «вирусы и bad things»!)",
      question: "Professor: Should private companies be allowed to mine asteroids in space for profit?",
      context: "David already mentioned corporate monopolies and inequality. You need ONE NEW logical argument against private mining!",
      step1Title: "Шаг 1 · Какой НОВЫЙ аргумент получит 5/5 на ETS (а какой утопит пост в 2.5/6)?",
      choices: [
        { ok: false, text: "Building on that, nobody know what is inside such thing, and there can be viruses or other bad things for our planet.", why: "Реальная причина 2.5/6 на Arno: выдуманный аргумент про вирусы, «nobody know» (-s!) и разговорное «bad things»!" },
        { ok: true, text: "Building on that, one crucial factor that has not been mentioned yet is that unregulated commercial mining could destroy pristine scientific samples before researchers ever study how the solar system formed.", why: "5/5! Реальный научный аргумент, взрослый словарь (unregulated, pristine scientific samples), не повторяет Дэвида!" },
        { ok: false, text: "Also, rich companies will create monopolies and make global inequality even worse.", why: "Повтор! Это слово в слово аргумент Дэвида — ETS снижает балл, если нет СВОЕГО фактора." },
      ],
      starters: [
        "Building on that, one crucial factor that has not been mentioned yet is that",
        "Another major drawback that David did not mention is that",
      ],
      hint: "Сформулируй 1 РЕАЛИСТИЧНЫЙ новый аргумент (15+ слов): научная ценность, космический мусор, расходы на контроль или отсутствие законов — БЕЗ «bad things / good things»!",
      model: "Building on that, one crucial factor that has not been mentioned yet is that commercial extraction could leave hazardous debris in orbit, putting vital weather and communication satellites at risk.",
      checkRules: [
        { label: "Ввод нового довода (Building on / Another / Crucial)", test: (t) => /\b(building on|crucial|factor|another|moreover|furthermore|beyond|addition)\b/i.test(t) },
        { label: "Нет разговорного мусора (bad/good things, such thing)", test: (t) => !/\b(bad things?|good things?|such thing)\b/i.test(t) },
        { label: "Согласование верно (нет «nobody know»)", test: (t) => !/\b(nobody|everyone|someone)\s+know\b/i.test(t) },
        { label: "Развёрнутая мысль (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },
    {
      id: "wd-d2-2", track: "disc", stage: "2", type: "choice_write",
      badge: "Этап 2 · Свой НОВЫЙ аргумент про ИИ в школах",
      question: "Professor: Should high schools allow students to use AI tools when drafting essays?",
      context: "Anna: Yes, AI helps students brainstorm faster. | Mark: No, students will cheat instead of thinking.",
      step1Title: "Шаг 1 · Какой довод добавляет РЕАЛЬНУЮ глубину (не повторяет Anna и Mark)?",
      choices: [
        { ok: true, text: "Building on that, one crucial factor that has not been mentioned yet is that universities and employers already expect graduates to verify and edit AI output critically rather than avoid it completely.", why: "5/5! Новый угол (будущая карьера и критическая проверка AI) — мощнее простого «brainstorm faster»!" },
        { ok: false, text: "AI is a very modern technology and can help students brainstorm ideas much faster.", why: "Повтор аргумента Анны без нового фактора." },
        { ok: false, text: "AI can be dangerous and cause many bad things for education in the future.", why: "Пустая вода («dangerous / bad things») без конкретного механизма." },
      ],
      starters: [
        "Building on that, one crucial factor that has not been mentioned yet is that",
        "Another important point to consider is that",
      ],
      hint: "Напиши 1 новый аргумент (15+ слов): проверка своих ошибок, равный доступ для учеников без репетиторов, или навык критической проверки ИИ!",
      model: "Building on that, one crucial factor that has not been mentioned yet is that guided AI feedback gives students from lower-income families instant grammar help that previously required expensive private tutors.",
      checkRules: [
        { label: "Связка нового довода", test: (t) => /\b(building on|crucial|factor|another|important|beyond|furthermore)\b/i.test(t) },
        { label: "Нет «bad/good things»", test: (t) => !/\b(bad things?|good things?)\b/i.test(t) },
        { label: "Конкретная идея (feedback/skill/career/tutor/edit/critical)", test: (t) => /\b(feedback|grammar|tutor|career|job|employer|university|critical|verify|edit|skill|equal|access|mistake|rule)\b/i.test(t) },
        { label: "Полная мысль (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },
    {
      id: "wd-d2-3", track: "disc", stage: "2", type: "choice_write",
      badge: "Этап 2 · Свой НОВЫЙ аргумент про удалённую учёбу",
      question: "Professor: Are online university courses just as effective as traditional in-person classes?",
      context: "Sara: Online saves commuting time and costs. | Tom: In-person is better for focus and discussions.",
      step1Title: "Шаг 1 · Какой новый аргумент сильнее всех?",
      choices: [
        { ok: false, text: "Online classes are good because students do not need to take the bus every day.", why: "Повтор аргумента Сары («saves commuting time»)." },
        { ok: false, text: "In-person classes are nice because classrooms have teachers and students.", why: "Трюизм (2/5) — очевидный факт без аргумента." },
        { ok: true, text: "Building on that, one crucial factor that has not been mentioned yet is that recorded online lectures allow students to pause, replay complex formulas, and learn at their own pace.", why: "5/5! Чёткий учебный механизм (pause & replay complex formulas) — совершенно новый довод!" },
      ],
      starters: [
        "Building on that, one crucial factor that has not been mentioned yet is that",
        "Beyond saving travel time, another clear advantage is that",
      ],
      hint: "Добавь СВОЙ фактор (15+ слов) — например: запись лекций на паузу, доступ к лабораториям/практике вживую, или живой нетворкинг!",
      model: "Building on that, one crucial factor that has not been mentioned yet is that in-person courses give science and engineering students hands-on access to lab equipment that no video screen can replace.",
      checkRules: [
        { label: "Связка нового довода", test: (t) => /\b(building on|crucial|factor|another|beyond|moreover)\b/i.test(t) },
        { label: "Нет «bad/good things»", test: (t) => !/\b(bad things?|good things?)\b/i.test(t) },
        { label: "Конкретная учебная деталь", test: (t) => /\b(record|replay|pause|pace|lab|equipment|hands-on|network|peer|mentor|project|formula|question)\b/i.test(t) },
        { label: "Развёрнутая мысль (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },
    {
      id: "wd-d2-4", track: "disc", stage: "2", type: "choice_write",
      badge: "Этап 2 · Свой НОВЫЙ аргумент про городские налоги и парки",
      question: "Professor: Should cities spend surplus funds on expanding public parks or upgrading public libraries?",
      context: "Noah: Parks improve physical health and exercise. | Mia: Libraries offer free books and study rooms.",
      step1Title: "Шаг 1 · Выбери свежий нетривиальный аргумент (5/5):",
      choices: [
        { ok: true, text: "Building on that, one crucial factor that has not been mentioned yet is that modern libraries serve residents year-round regardless of freezing winters or heavy rain, providing free internet and job-training workshops.", why: "5/5! Убийственный практический аргумент: круглогодичность (зима/дождь) + бесплатный интернет и воркшопы!" },
        { ok: false, text: "Libraries are important because people like reading books in quiet rooms.", why: "Повтор Мии без новизны." },
        { ok: false, text: "Parks have trees and green grass, which is a good thing for society.", why: "Банальность + «good thing»." },
      ],
      starters: [
        "Building on that, one crucial factor that has not been mentioned yet is that",
        "Another practical factor that deserves attention is that",
      ],
      hint: "Напиши СВОЙ довод (15+ слов): круглый год / погода, охлаждение города летом (тень деревьев), бесплатный Wi-Fi, или рост стоимости района!",
      model: "Building on that, one crucial factor that has not been mentioned yet is that urban tree canopy lowers summer street temperatures and reduces stormwater runoff during heavy downpours.",
      checkRules: [
        { label: "Связка нового довода", test: (t) => /\b(building on|crucial|factor|another|moreover|beyond)\b/i.test(t) },
        { label: "Нет «good/bad things»", test: (t) => !/\b(bad things?|good things?)\b/i.test(t) },
        { label: "Конкретный городской эффект", test: (t) => /\b(winter|weather|rain|summer|temperature|shade|internet|wifi|workshop|year-round|drainage|heat|community|elderly|children)\b/i.test(t) },
        { label: "Полная мысль (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },

    // --- Этап 3: Конкретный пример / механизм на 5/5 (4) ---
    {
      id: "wd-d3-1", track: "disc", stage: "3", type: "choice_write",
      badge: "Этап 3 · Пример / механизм на 5/5 (GitHub vs CV)",
      question: "Thesis: Online portfolios on GitHub prove real skills better than a traditional CV.",
      context: "Нужно раскрыть этот тезис за 1–2 конкретных предложения (механизм ИЛИ живой пример с фактами)!",
      step1Title: "Шаг 1 · Какое раскрытие мгновенно поднимает пост с 3/5 до 5/5?",
      choices: [
        { ok: false, text: "In practical terms, this means that a person can work for companies that accept GitHub or LinkedIn.", why: "Слабо (3/5): просто пересказ вопроса без механизма — ПОЧЕМУ GitHub убедительнее резюме?" },
        { ok: true, text: "For instance, when an engineering student uploads a clean Python robotics project to GitHub, recruiters can inspect actual code and documentation in five minutes instead of trusting vague bullet points on paper.", why: "Чистые 5/5! Конкретный объект (Python robotics project), действие рекрутера (inspect code in 5 minutes) и контраст с бумажным резюме!" },
        { ok: false, text: "For example, many programmers in modern society use GitHub because technology is growing fast.", why: "Вода (2/5): ни одного факта или механизма." },
      ],
      starters: [
        "For instance, when a candidate uploads",
        "In practical terms, this means that recruiters can",
      ],
      hint: "Напиши 1–2 конкретных предложения (18+ слов): [Кто] + [какой конкретный проект/действие] + [какой результат/контраст с бумажным CV]!",
      model: "In practical terms, this means that hiring managers can verify real problem-solving ability before the first interview. For instance, a student who posts documented 3D-printed prototypes and test logs immediately stands out from fifty applicants with identical resumes.",
      checkRules: [
        { label: "Якорь примера / механизма (For instance / In practical terms)", test: (t) => /\b(for instance|for example|in practical terms|specifically|case in point)\b/i.test(t) },
        { label: "Есть конкретика (code/project/recruiter/portfolio/minutes/applicant)", test: (t) => /\b(code|project|recruiter|manager|portfolio|github|linkedin|interview|resume|cv|prototype|repository|minutes?|five|ten|fifty|\d+)\b/i.test(t) },
        { label: "Есть механизм / результат (verify/inspect/prove/compare/save/stand out)", test: (t) => /\b(verify|inspect|review|prove|show|demonstrate|compare|save|stand out|invite|hire|trust|see)\b/i.test(t) },
        { label: "Достаточная глубина (≥ 18 слов)", test: (t, w) => w >= 18 },
      ],
    },
    {
      id: "wd-d3-2", track: "disc", stage: "3", type: "choice_write",
      badge: "Этап 3 · Пример / механизм про общественный транспорт",
      question: "Thesis: Dedicated bus lanes persuade commuters to leave private cars at home.",
      context: "Подкрепи тезис конкретным механизмом или примером с цифрами!",
      step1Title: "Шаг 1 · Какой пример даёт 5/5?",
      choices: [
        { ok: true, text: "For instance, when my city introduced a dedicated bus lane along the main avenue last year, my morning commute to school dropped from forty minutes to twenty-two, which convinced several neighbors to stop driving downtown.", why: "5/5! Чёткие цифры (40 мин → 22 мин) + реальный эффект на поведение людей (stopped driving downtown)!" },
        { ok: false, text: "For example, buses are good for the environment and reduce traffic for many residents.", why: "Это повтор тезиса (2.5/5), а не пример." },
        { ok: false, text: "In practical terms, people can sit on a bus instead of sitting in a car.", why: "Очевидный факт без доказательства эффективности." },
      ],
      starters: [
        "For instance, when my city added",
        "In practical terms, this means that commuters who previously spent",
      ],
      hint: "Напиши 1–2 фразы (18+ слов) с цифрами (время/деньги: 40 → 20 минут, цена парковки) и результатом!",
      model: "In practical terms, predictable arrival times matter far more than ticket prices. For instance, if a rapid bus cuts a daily commute from forty-five minutes to twenty, even car owners gladly switch during rush hour.",
      checkRules: [
        { label: "Якорь примера / механизма", test: (t) => /\b(for instance|for example|in practical terms|specifically)\b/i.test(t) },
        { label: "Есть цифра или конкретное время/место", test: (t) => /\b(\d+|twenty|thirty|forty|fifty|ten|fifteen|half|minutes?|hours?|dollars?|avenue|metro|subway|downtown|rush hour|school|lane)\b/i.test(t) },
        { label: "Есть явный эффект (dropped/cut/saved/switched/reduced)", test: (t) => /\b(drop|dropped|cut|save|saved|switch|switched|reduce|reduced|avoid|faster|quicker|convince)\b/i.test(t) },
        { label: "Достаточная глубина (≥ 18 слов)", test: (t, w) => w >= 18 },
      ],
    },
    {
      id: "wd-d3-3", track: "disc", stage: "3", type: "choice_write",
      badge: "Этап 3 · Пример / механизм про учёбу с ИИ",
      question: "Thesis: Using AI as a proofreading coach after writing your own draft accelerates language learning.",
      context: "Покажи на конкретном примере (например, из твоей подготовки к TOEFL!), как это работает!",
      step1Title: "Шаг 1 · Какой пример получит 5/5?",
      choices: [
        { ok: false, text: "For example, AI tools are very smart and students like using them on laptops.", why: "Вода (2/5) — нет механизма обучения." },
        { ok: false, text: "In practical terms, AI writes the essay and students get a high grade quickly.", why: "Это противоречит твоему же тезису («after writing your own draft»)!" },
        { ok: true, text: "For instance, when I finish a timed English essay myself and then ask an AI tool to explain my recurring article and verb-agreement slips, I stop repeating those exact mistakes within a week.", why: "5/5! Чёткий пошаговый механизм: сначала свой черновик → разбор повторяющихся ошибок → измеримый результат за неделю!" },
      ],
      starters: [
        "For instance, when I write a practice essay first and then",
        "In practical terms, this means that a student who",
      ],
      hint: "Напиши 1–2 предложения (18+ слов): [пишешь сам] → [что проверяет ИИ] → [какой конкретный результат]!",
      model: "For instance, when a student drafts a physics explanation independently and uses an AI tutor only to spot unclear logic or missing steps, they retain the method far better than by copying ready-made answers.",
      checkRules: [
        { label: "Якорь примера / механизма", test: (t) => /\b(for instance|for example|in practical terms|specifically)\b/i.test(t) },
        { label: "Есть учебная конкретика (draft/grammar/mistake/essay/math/physics)", test: (t) => /\b(draft|essay|grammar|mistake|error|article|spelling|homework|math|physics|exam|week|days?)\b/i.test(t) },
        { label: "Есть результат обучения", test: (t) => /\b(learn|remember|retain|improve|fix|spot|understand|faster|better|avoid|stop)\b/i.test(t) },
        { label: "Достаточная глубина (≥ 18 слов)", test: (t, w) => w >= 18 },
      ],
    },
    {
      id: "wd-d3-4", track: "disc", stage: "3", type: "choice_write",
      badge: "Этап 3 · Пример / механизм про налог на одноразовый пластик",
      question: "Thesis: Charging a small fee for disposable plastic bags changes shopper behavior faster than awareness campaigns.",
      context: "Покажи механизм или пример с конкретной ценой и привычкой покупателей!",
      step1Title: "Шаг 1 · Выбери раскрытие на 5/5:",
      choices: [
        { ok: true, text: "In practical terms, even a fifteen-cent charge creates an immediate reminder at checkout: after paying extra twice, most shoppers start keeping two reusable tote bags in their backpack or car trunk.", why: "5/5! Точная сумма (15 cents) + психологический механизм (reminder at checkout) + конкретная бытовая привычка!" },
        { ok: false, text: "For example, plastic pollution is a huge problem for oceans and animals.", why: "Не доказывает, почему именно плата работает лучше рекламных кампаний!" },
        { ok: false, text: "For instance, shops sell bags and customers buy groceries every day.", why: "Нет аргументации." },
      ],
      starters: [
        "In practical terms, even a small ten-cent fee",
        "For instance, after local supermarkets started charging",
      ],
      hint: "Напиши 1–2 фразы (18+ слов) с конкретной ценой/привычкой и результатом!",
      model: "For instance, when supermarkets in my neighborhood began charging twenty cents per plastic bag, almost everyone started bringing a foldable cloth bag within a month, whereas years of posters had barely reduced waste.",
      checkRules: [
        { label: "Якорь примера / механизма", test: (t) => /\b(for instance|for example|in practical terms|specifically)\b/i.test(t) },
        { label: "Конкретика (cent/fee/checkout/supermarket/reusable/cloth bag)", test: (t) => /\b(cent|cents|dollar|fee|charge|checkout|supermarket|store|shop|reusable|cloth|tote|backpack|month|week|\d+)\b/i.test(t) },
        { label: "Показано изменение поведения", test: (t) => /\b(bring(?:ing|s)?|brought|keep(?:ing|s)?|remember(?:ing|ed|s)?|switch(?:ing|ed|es)?|drop(?:ped|ping|s)?|reduc(?:e|ed|es|ing)|cut(?:s|ting)?|stop(?:ped|ping|s)?|habits?|behaviors?|shoppers?|chang(?:e|ed|es|ing))\b/i.test(t) },
        { label: "Достаточная глубина (≥ 18 слов)", test: (t, w) => w >= 18 },
      ],
    },

    // --- Этап 4: 60-сек Вычитка «Убийцы баллов» (4) ---
    {
      id: "wd-d4-1", track: "disc", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (реальные ошибки из твоего Arno!)",
      question: "Исправь ВСЕ 4 ошибки в тексте ниже за 60 секунд (прямо в поле ввода!):",
      context: "Подсказка: ищи тавтологию в старте, «as to», согласование глагола с «nobody» и сломанную концовку!",
      brokenText: "In my view, I believe that asteroids should be protected as to Antarctica, so I agree with David's point about corporate monopolies. Building on that, nobody know how mining could disturb delicate orbits. For instance, uncontrolled dust clouds could damage scientific probes studying early solar history. Therefore, protecting these bodies as shared commons, is the best way.",
      model: "In my view, asteroids should be protected like Antarctica, so I agree with David's point about corporate monopolies. Building on that, nobody knows how mining could disturb delicate orbits. For instance, uncontrolled dust clouds could damage scientific probes studying early solar history. Therefore, protecting these bodies as shared commons is the best way forward.",
      bugs: [
        { label: "Убрана тавтология «In my view, I believe»", fixed: (t) => !/\bin my view,?\s+i\s+believe\b/i.test(t) },
        { label: "Исправлено «as to Antarctica» → «like / similar to Antarctica»", fixed: (t) => !/\bas to antarctica\b/i.test(t) && /\b(like|similar to)\s+antarctica\b/i.test(t) },
        { label: "Исправлено «nobody know» → «nobody knows»", fixed: (t) => /\bnobody\s+knows\b/i.test(t) },
        { label: "Убрана лишняя запятая перед «is» в концовке (целая фраза!)", fixed: (t) => !/commons,\s+is\b/i.test(t) },
      ],
    },
    {
      id: "wd-d4-2", track: "disc", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (опечатки и артикли из GitHub-поста!)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи 2 опечатки (outweight / tht) и 2 пропущенных артикля (a / the)!",
      brokenText: "In my view, personal branding on GitHub is more valuable than a traditional CV, so I agree with Grace that long-term benefits outweight the initial effort. Building on tht, ideal solution is to keep both profiles updated. In practical terms, this means that person can showcase real code on GitHub while using a resume for HR screening.",
      model: "In my view, personal branding on GitHub is more valuable than a traditional CV, so I agree with Grace that long-term benefits outweigh the initial effort. Building on that, the ideal solution is to keep both profiles updated. In practical terms, this means that a person can showcase real code on GitHub while using a resume for HR screening.",
      bugs: [
        { label: "Исправлено «outweight» → «outweigh»", fixed: (t) => /\boutweigh\b/i.test(t) && !/\boutweight\b/i.test(t) },
        { label: "Исправлено «tht» → «that»", fixed: (t) => !/\btht\b/i.test(t) && /\bbuilding on that\b/i.test(t) },
        { label: "Добавлен артикль «the ideal solution»", fixed: (t) => /\bthe\s+ideal\s+solution\b/i.test(t) },
        { label: "Добавлен артикль «a person / candidates»", fixed: (t) => !/\bthat\s+person\s+can\b/i.test(t) },
      ],
    },
    {
      id: "wd-d4-3", track: "disc", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (разговорный стиль и «much more easier»)",
      question: "Найди и исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи двойную сравнительную, «affectionately», «bad things» и «Even though… but»!",
      brokenText: "Even though online tools can distract students, but I still think guided AI use makes grammar practice much more easier. Building on that, checking drafts helps teenagers study more affectionately. Without clear rules, copying essays causes bad things for learning, so teachers should require rough drafts.",
      model: "Even though online tools can distract students, I still think guided AI use makes grammar practice much easier. Building on that, checking drafts helps teenagers study more effectively. Without clear rules, copying essays causes serious setbacks for learning, so teachers should require rough drafts.",
      bugs: [
        { label: "Убрано «but» после «Even though»", fixed: (t) => !/\beven though\b[^.!?]+\bbut\b/i.test(t) },
        { label: "Исправлено «much more easier» → «much easier»", fixed: (t) => !/\bmore\s+easier\b/i.test(t) && /\beasier\b/i.test(t) },
        { label: "Исправлено «affectionately» → «effectively»", fixed: (t) => !/\baffectionately\b/i.test(t) && /\beffectively\b/i.test(t) },
        { label: "Заменено разговорное «bad things» на академическое слово", fixed: (t) => !/\bbad things\b/i.test(t) },
      ],
    },
    {
      id: "wd-d4-4", track: "disc", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (опечатки, согласование и пунктуация)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Проверь: «for instanse», «everyone need», «however» и заглавную «i»!",
      brokenText: "In my view, expanding public buses is smarter than building wider highways. For instanse, when our avenue added a bus lane, i saved twenty minutes every morning. Admittedly, drivers want faster roads, however, adding lanes rarely solves traffic. In the long run, everyone need reliable transit.",
      model: "In my view, expanding public buses is smarter than building wider highways. For instance, when our avenue added a bus lane, I saved twenty minutes every morning. Admittedly, drivers want faster roads; however, adding lanes rarely solves traffic. In the long run, everyone needs reliable transit.",
      bugs: [
        { label: "Исправлено «instanse» → «instance»", fixed: (t) => !/\binstanse\b/i.test(t) && /\binstance\b/i.test(t) },
        { label: "Заглавная «I saved» (не маленькая «i»)", fixed: (t) => !/(^|[^A-Za-z])i\s+saved/.test(t) && /\bI\s+saved\b/.test(t) },
        { label: "Точка или точка с запятой перед «however» (нет comma splice!)", fixed: (t) => !/roads,\s*however,/i.test(t) },
        { label: "Исправлено «everyone need» → «everyone needs»", fixed: (t) => /\beveryone\s+needs\b/i.test(t) },
      ],
    },
  ];

  /* =========================================================================
     ТРЕК 2: WRITE AN EMAIL ПО ЧАСТЯМ (16 заданий = 4 этапа × 4 темы)
     ========================================================================= */
  const EMAIL_DRILLS = [
    // --- Этап 1: Тон и старт письма (4) ---
    {
      id: "wd-e1-1", track: "email", stage: "1", type: "choice_write",
      badge: "Этап 1 · Тон и старт (исправляем реальный случай из Arno!)",
      question: "Scenario: You just received a dream summer internship offer at a marketing firm. Email your academic advisor Dr. Miller to ask if it counts toward your degree requirement.",
      context: "Это ПОЗИТИВНАЯ новость + деловой запрос. Какой тон правильный?",
      step1Title: "Шаг 1 · Выбери старт с правильным тоном (5/5):",
      choices: [
        { ok: false, text: "Dear Dr. Miller, I am writing to let you know about a brief issue with my practical experience. Unfortunately, I received an internship offer.", why: "Реальная ошибка из Arno! Оффер мечты — НЕ «brief issue» и НЕ «Unfortunately»! Шаблон сломал регистр." },
        { ok: true, text: "Dear Dr. Miller, I am writing to share exciting news about a summer internship offer I just received at a local marketing firm and to ask whether it can fulfill my degree's practical experience requirement.", why: "Чистые 5/5! Идеальный позитивный деловой тон + сразу понятна цель письма." },
        { ok: false, text: "Hi Miller! I got a job at a marketing farm, can it count for credits?", why: "Слишком фамильярно («Hi Miller!»), опечатка «farm» вместо «firm», нет официального тона." },
      ],
      starters: [
        "Dear Dr. Miller,\n\nI am writing to ask whether a summer internship offer I recently received at a local marketing firm can",
        "Dear Dr. Miller,\n\nI hope you are doing well. I am writing regarding a summer internship offer I just accepted at",
      ],
      hint: "Напиши приветствие (с запятой!) + 1–2 стартовых предложения с правильным позитивным тоном — БЕЗ «issue / unfortunately» и БЕЗ «farm / intership»!",
      model: "Dear Dr. Miller,\n\nI am writing to share that I recently received a summer internship offer as a junior analyst at a local marketing firm, and I would like to ask whether this role fulfills my major's practical experience requirement.",
      checkRules: [
        { label: "Формальное приветствие с запятой (Dear Dr. Miller,)", test: (t) => /dear\s+dr\.?\s*miller,/i.test(t) },
        { label: "НЕТ неуместных «issue / unfortunately»", test: (t) => !/\b(brief issue|unfortunately)\b/i.test(t) },
        { label: "Верная орфография (internship + firm)", test: (t) => /\binternship\b/i.test(t) && !/\bintership\b|\bfarm\b/i.test(t) },
        { label: "Полный старт (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },
    {
      id: "wd-e1-2", track: "email", stage: "1", type: "choice_write",
      badge: "Этап 1 · Тон при жалобе / проблеме в общежитии",
      question: "Scenario: The heating in your dorm room has been broken for three days during freezing weather. Email the Housing Office politely to report the issue.",
      context: "Здесь РЕАЛЬНАЯ проблема — нужен вежливый, но твёрдый деловой тон.",
      step1Title: "Шаг 1 · Выбери лучший деловой старт (5/5):",
      choices: [
        { ok: true, text: "Dear Housing Office,\n\nI am writing to report an urgent issue with the heating system in my dorm room (Room 304, Maple Hall), which has not been working since Monday evening.", why: "5/5! Вежливо, конкретно (номер комнаты, корпус, с какого дня) и правильный тон для проблемы." },
        { ok: false, text: "Hello, my room is freezing and this is unacceptable! Fix it today.", why: "Грубый императив («Fix it today!») режет балл за Social Conventions в ETS Email!" },
        { ok: false, text: "Dear Housing Office, I am very excited to tell you that my heater broke.", why: "Неадекватный радостный тон для поломки." },
      ],
      starters: [
        "Dear Housing Office,\n\nI am writing to report an issue with the heating in my room",
        "Dear Housing Team,\n\nI am writing to let you know about an ongoing heating problem in",
      ],
      hint: "Напиши приветствие с запятой + вежливое сообщение о проблеме с конкретной деталью (номер комнаты / с какого дня)!",
      model: "Dear Housing Office,\n\nI am writing to let you know about a heating issue in Room 215 of Oak Hall, where the radiator has remained completely cold for the past three days.",
      checkRules: [
        { label: "Вежливое приветствие с запятой", test: (t) => /dear\s+[a-z\s.]+,/i.test(t) },
        { label: "Чёткое описание проблемы (report / issue / problem / heating)", test: (t) => /\b(report|issue|problem|broken|working|heating|radiator)\b/i.test(t) },
        { label: "Нет грубого приказа («Fix it now»)", test: (t) => !/\bfix it\b|\bunacceptable\b/i.test(t) },
        { label: "Полный старт (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },
    {
      id: "wd-e1-3", track: "email", stage: "1", type: "choice_write",
      badge: "Этап 1 · Вежливый отказ другу / руководителю клуба",
      question: "Scenario: Your friend Anna invited you to help organize the campus music festival on Saturday, but you have a family event out of town. Write a warm, polite decline.",
      context: "Письмо другу — полуформальный тёплый тон (БЕЗ «Dear Sir or Madam»!).",
      step1Title: "Шаг 1 · Выбери естественный полуформальный старт (5/5):",
      choices: [
        { ok: false, text: "Dear Sir or Madam, I formally decline your invitation to the musical event.", why: "Слишком канцелярский тон для друга! ETS проверяет соответствие регистра адресату." },
        { ok: false, text: "Hi Anna, I can't come Saturday. Bye.", why: "Слишком сухо и грубо — нет благодарности за приглашение и причины." },
        { ok: true, text: "Hi Anna,\n\nThank you so much for inviting me to help with Saturday's music festival! Unfortunately, I won't be able to make it because my family is traveling out of town for my grandfather's birthday.", why: "5/5! Идеальный дружеский регистр: благодарность + мягкое «Unfortunately» (здесь УМЕСТНО!) + конкретная причина." },
      ],
      starters: [
        "Hi Anna,\n\nThanks so much for inviting me to help with the music festival! Unfortunately,",
        "Dear Anna,\n\nThank you for asking me to join the festival team this Saturday. Sadly,",
      ],
      hint: "Напиши тёплый старт другу (Hi/Dear Anna,) + благодарность + вежливую причину отказа (≥ 16 слов)!",
      model: "Hi Anna,\n\nThank you so much for thinking of me for Saturday's music festival! Unfortunately, I have a family gathering out of town that afternoon, so I won't be able to volunteer in person.",
      checkRules: [
        { label: "Тёплое приветствие с запятой (Hi/Dear Anna,)", test: (t) => /(hi|dear)\s+anna,/i.test(t) },
        { label: "Есть благодарность (thank / thanks)", test: (t) => /\b(thank|thanks)\b/i.test(t) },
        { label: "Есть причина (family / town / event / because)", test: (t) => /\b(family|town|event|because|gathering|trip|unable|won't|cannot)\b/i.test(t) },
        { label: "Полный старт (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },
    {
      id: "wd-e1-4", track: "email", stage: "1", type: "choice_write",
      badge: "Этап 1 · Просьба о переносе экзамена / дедлайна",
      question: "Scenario: You caught a high fever and have a doctor's note, so you will miss Thursday's physics quiz. Email Professor Carter to explain and request a makeup date.",
      context: "Формальный уважительный тон к профессору + конкретный факт (справка от врача).",
      step1Title: "Шаг 1 · Выбери лучший старт (5/5):",
      choices: [
        { ok: true, text: "Dear Professor Carter,\n\nI am writing to inform you that I have come down with a high fever and will be unable to attend Thursday's physics quiz, though I have a doctor's note documenting my illness.", why: "5/5! Вежливый академический тон, конкретная причина и упоминание справки." },
        { ok: false, text: "Hey Carter, I'm sick so move my quiz to next week please.", why: "Неуважительное обращение + приказ «move my quiz»." },
        { ok: false, text: "Dear Professor Carter, I am writing to share exciting news about my fever.", why: "Нелепый тон для болезни." },
      ],
      starters: [
        "Dear Professor Carter,\n\nI am writing to let you know that I will unfortunately miss Thursday's physics quiz because",
        "Dear Professor Carter,\n\nI am writing to inform you that due to a sudden fever, I will be unable to attend",
      ],
      hint: "Напиши приветствие с запятой + объяснение пропуска с упоминанием справки от врача (≥ 16 слов)!",
      model: "Dear Professor Carter,\n\nI am writing to let you know that I have a high fever and a signed doctor's note advising rest, so I will unfortunately miss Thursday's physics quiz.",
      checkRules: [
        { label: "Формальное приветствие (Dear Professor Carter,)", test: (t) => /dear\s+professor\s+carter,/i.test(t) },
        { label: "Указана причина (fever / ill / sick / doctor)", test: (t) => /\b(fever|ill|sick|doctor|medical|note)\b/i.test(t) },
        { label: "Вежливый регистр (без «Hey / move my quiz»)", test: (t) => !/\bhey\b|\bmove my quiz\b/i.test(t) },
        { label: "Полный старт (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },

    // --- Этап 2: Все 3 буллета и скрытые подвопросы (4) ---
    {
      id: "wd-e2-1", track: "email", stage: "2", type: "choice_write",
      badge: "Этап 2 · Поймай пропущенный 3-й буллет (как в Arno!)",
      question: "Bullets: (1) Describe your marketing internship details, (2) Ask if it fulfills the practical requirement, (3) Request the approval steps and required paperwork.",
      context: "Черновик письма:\n«Dear Dr. Miller, I just received a summer internship offer as a social media analyst at BrightWave Marketing (25 hours/week). Could you please let me know whether this position fulfills our major's practical experience requirement? Thank you, Yahor»",
      step1Title: "Шаг 1 · Какой обязательный пункт ПРОПУЩЕН в этом черновике (и срезал бы балл до 3.5)?",
      choices: [
        { ok: false, text: "Пропущено описание стажировки (Буллет #1).", why: "Буллет #1 на месте: названа роль (social media analyst), компания (BrightWave) и часы (25 h/wk)." },
        { ok: true, text: "Пропущен запрос про шаги одобрения и нужные документы (Буллет #3)!", why: "В точку! Именно пропуск 3-го буллета отнял у тебя целый балл в Arno — всегда ставь галочку напротив КАЖДОГО пункта!" },
        { ok: false, text: "Пропущен вопрос о зачёте практики (Буллет #2).", why: "Буллет #2 уже закрыт фразой «whether this position fulfills…»." },
      ],
      starters: [
        "If it qualifies, could you also please let me know what approval steps and paperwork I need to",
        "In addition, could you outline the official approval process and tell me which forms I should",
      ],
      hint: "Допиши 1–2 вежливых предложения, которые на 100% закрывают Буллет #3 (и шаги одобрения, И документы/формы)!",
      model: "If the internship qualifies, could you also please outline the approval steps and let me know which specific forms or employer letters I need to submit before the deadline?",
      checkRules: [
        { label: "Спросил про шаги / процедуру (steps / process / procedure)", test: (t) => /\b(steps?|process|procedure|approval|approve)\b/i.test(t) },
        { label: "Спросил про документы / формы (paperwork / forms / documents)", test: (t) => /\b(paperwork|forms?|documents?|letters?|submit)\b/i.test(t) },
        { label: "Вежливый вопрос со знаком «?»", test: (t) => /\?/.test(t) && /\b(could|would|please|let me know)\b/i.test(t) },
        { label: "Полная фраза (≥ 12 слов)", test: (t, w) => w >= 12 },
      ],
    },
    {
      id: "wd-e2-2", track: "email", stage: "2", type: "choice_write",
      badge: "Этап 2 · Двойной буллет (2 скрытых подвопроса в одном пункте!)",
      question: "Bullets: (1) Explain when/where you lost your jacket, (2) Describe two identifying details, (3) Ask about lost-and-found pickup hours AND whether you need to bring your student ID.",
      context: "Черновик:\n«I left my black Nike jacket with white stripes in the men's locker room after Saturday's game. Could you please let me know what the lost-and-found pickup hours are next week?»",
      step1Title: "Шаг 1 · Что забыл ученик (из-за чего ETS поставит 3.5 вместо 5.0)?",
      choices: [
        { ok: true, text: "Забыл ВТОРУЮ половину Буллета #3 — спросить, нужно ли брать с собой студенческий билет (student ID)!", why: "Точно! ETS обожает класть ДВА подвопроса в один буллет через слово «AND» — всегда проверяй обе половины!" },
        { ok: false, text: "Забыл описать цвет куртки.", why: "Цвет и полосы указаны («black Nike jacket with white stripes»)." },
        { ok: false, text: "Забыл указать место пропажи.", why: "Место указано («men's locker room after Saturday's game»)." },
      ],
      starters: [
        "Could you also please let me know whether I need to bring my student ID when",
        "Additionally, I would like to ask whether a student ID card is required to",
      ],
      hint: "Допиши 1 вежливое предложение про student ID (прямой порядок слов после «whether» + знак «?» в конце)!",
      model: "Additionally, could you please let me know whether I need to bring my student ID card or any other proof of ownership when I come to pick it up?",
      checkRules: [
        { label: "Упомянут student ID", test: (t) => /\bstudent\s+id\b|\bid\s+card\b/i.test(t) },
        { label: "Косвенный вопрос с «whether / if»", test: (t) => /\b(whether|if)\b/i.test(t) },
        { label: "Прямой порядок слов (нет «whether do I»)", test: (t) => !/\b(whether|if)\s+(do|does|did)\b/i.test(t) },
        { label: "Полная фраза (≥ 10 слов)", test: (t, w) => w >= 10 },
      ],
    },
    {
      id: "wd-e2-3", track: "email", stage: "2", type: "choice_write",
      badge: "Этап 2 · Конкретика в Буллете #2 (2 варианта времени!)",
      question: "Bullets: (1) Explain why you missed the lab safety briefing, (2) Suggest TWO specific times to make it up, (3) Ask what items to bring.",
      context: "Черновик:\n«I missed Tuesday's safety briefing because of a sudden dentist appointment. I would like to attend a makeup session sometime next week. Could you let me know what equipment or ID I should bring?»",
      step1Title: "Шаг 1 · Почему Буллет #2 здесь зачтут только как «partial»?",
      choices: [
        { ok: false, text: "Не объяснена причина пропуска.", why: "Причина указана (sudden dentist appointment)." },
        { ok: false, text: "Нет вопроса про вещи.", why: "Вопрос про equipment/ID на месте." },
        { ok: true, text: "Написано расплывчатое «sometime next week» вместо ДВУХ конкретных дней и часов!", why: "В точку! Если задание просит «two specific times», назови прямо 2 дня и времени (например, Wednesday at 4 PM or Friday at 2 PM)!" },
      ],
      starters: [
        "To make up the briefing, I am available either on Wednesday at 4:00 PM or on",
        "Would it be possible to reschedule for Tuesday at 2:00 PM or Thursday at",
      ],
      hint: "Напиши 1 конкретное предложение с ДВУМЯ днями и часами + гибкость («whichever fits your schedule better»)!",
      model: "To make up the safety briefing, I am available either on Wednesday at 4:00 PM or on Friday at 2:00 PM, whichever fits your schedule better.",
      checkRules: [
        { label: "Названы 2 конкретных дня недели", test: (t) => (t.match(/\b(monday|tuesday|wednesday|thursday|friday|saturday)\b/gi) || []).length >= 2 },
        { label: "Указано время (часы / AM / PM)", test: (t) => /\b(\d{1,2}(:\d{2})?\s*(a\.?m\.?|p\.?m\.?)?|morning|afternoon|noon|two|three|four|five)\b/i.test(t) },
        { label: "Вежливая подача", test: (t) => /\b(available|possible|schedule|convenient|either|or)\b/i.test(t) },
        { label: "Полная фраза (≥ 12 слов)", test: (t, w) => w >= 12 },
      ],
    },
    {
      id: "wd-e2-4", track: "email", stage: "2", type: "choice_write",
      badge: "Этап 2 · Конкретное предложение + его польза",
      question: "Bullets: (1) Praise one aspect of the campus library, (2) Suggest ONE specific improvement and explain how it helps students, (3) Offer to join a student feedback meeting.",
      context: "Черновик:\n«I really appreciate the quiet third-floor reading zone. I think the library should be better for students. I would also be happy to join next week's feedback meeting.»",
      step1Title: "Шаг 1 · Какой пункт провален из-за «воды»?",
      choices: [
        { ok: true, text: "Буллет #2 («library should be better») — нет ни КОНКРЕТНОГО улучшения, ни объяснения пользы!", why: "Абсолютно верно! Всегда называй 1 зримую вещь (розетки, продление часов до 22:00, переговорки) + конкретный плюс!" },
        { ok: false, text: "Буллет #1 — не похвалил библиотеку.", why: "Похвала есть («quiet third-floor reading zone»)." },
        { ok: false, text: "Буллет #3 — не предложил участие.", why: "Участие предложено («happy to join next week's feedback meeting»)." },
      ],
      starters: [
        "In addition, I would like to suggest extending evening hours until 10:00 PM during exam weeks, as this would",
        "One specific improvement I would suggest is adding more power outlets along the window desks, because",
      ],
      hint: "Напиши 1–2 конкретных предложения для Буллета #2: [конкретная идея] + [как именно поможет студентам]!",
      model: "In addition, I would like to suggest adding extra power outlets and desk lamps on the second floor, as this would allow more students to study comfortably on their laptops during exam week.",
      checkRules: [
        { label: "Вежливое предложение (suggest / recommend / improvement)", test: (t) => /\b(suggest|recommend|improvement|propose|idea|adding|extending)\b/i.test(t) },
        { label: "Конкретная деталь (hours/outlets/rooms/lighting/wifi/desks)", test: (t) => /\b(hours?|outlets?|charg|rooms?|lamps?|light|wifi|desks?|computers?|booths?|10|9|evening)\b/i.test(t) },
        { label: "Объяснена польза (because / as / so that / allow / help)", test: (t) => /\b(because|as |since |so that|allow|help|enable)\b/i.test(t) },
        { label: "Полная фраза (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },

    // --- Этап 3: Вежливый косвенный вопрос + порядок слов (4) ---
    {
      id: "wd-e3-1", track: "email", stage: "3", type: "choice_write",
      badge: "Этап 3 · Косвенный вопрос (золотой стандарт Email!)",
      question: "Преврати два прямых вопроса в ОДИН вежливый косвенный вопрос: «When does the pickup desk open? Do I need a receipt?»",
      context: "Главное правило ETS: после «Could you please let me know + when/where/whether» ВСЕГДА прямой порядок слов (БЕЗ do/does/did)!",
      step1Title: "Шаг 1 · Какой вариант грамматически безупречен (5/5)?",
      choices: [
        { ok: false, text: "Could you please let me know when does the pickup desk open and do I need a receipt?", why: "Частая ошибка! Внутри косвенного вопроса НЕЛЬЗЯ ставить «does / do» — правильно «when the pickup desk opens and whether I need»!" },
        { ok: true, text: "Could you please let me know when the pickup desk opens and whether I need to bring my receipt?", why: "Безупречно (5/5)! Прямой порядок слов (`desk opens`, `I need`), `whether`, и знак `?` в самом конце!" },
        { ok: false, text: "Tell me when the pickup desk opens and if I need a receipt.", why: "Слишком грубый приказ («Tell me») — режет Social Conventions." },
      ],
      starters: [
        "Could you please let me know when the pickup desk opens and whether",
        "I would appreciate it if you could let me know when",
      ],
      hint: "Напиши свой вежливый косвенный вопрос про часы работы и чек/квитанцию (БЕЗ «does/do» внутри + знак «?» в конце)!",
      model: "Could you please let me know when the pickup desk opens tomorrow and whether I need to bring my original receipt?",
      checkRules: [
        { label: "Вежливая рамка (Could you please / Would you)", test: (t) => /\b(could you|would you|appreciate it if)\b/i.test(t) },
        { label: "Прямой порядок слов (нет «when does / whether do»)", test: (t) => !/\b(when|where|whether|if)\s+(do|does|did)\b/i.test(t) },
        { label: "Есть «whether / if» + «receipt»", test: (t) => /\b(whether|if)\b/i.test(t) && /\breceipt\b/i.test(t) },
        { label: "Знак «?» в конце вопроса", test: (t) => /\?\s*$/.test(t.trim()) },
      ],
    },
    {
      id: "wd-e3-2", track: "email", stage: "3", type: "choice_write",
      badge: "Этап 3 · Косвенный вопрос про регистрацию и оплату",
      question: "Сделай вежливый косвенный вопрос: «How much does the workshop cost? Where is it located?»",
      context: "Следи за 3-м лицом (`costs`, `is located`) и отсутствием `does`!",
      step1Title: "Шаг 1 · Выбери грамматический идеал (5/5):",
      choices: [
        { ok: true, text: "Could you also please let me know how much the workshop costs and where it is located?", why: "5/5! «how much the workshop costs» + «where it is located» — чистый прямой порядок слов!" },
        { ok: false, text: "Could you let me know how much does the workshop cost and where is it located?", why: "Две инверсии («does ... cost» и «is it») внутри косвенного вопроса — грамматическая ошибка!" },
        { ok: false, text: "How much the workshop costs and where it is located?", why: "Без вежливой рамки получился обрывок без вспомогательного глагола." },
      ],
      starters: [
        "Could you also please let me know how much the workshop costs and where",
        "Would you mind letting me know how much the session costs and",
      ],
      hint: "Напиши вежливый косвенный вопрос про стоимость (`costs`) и место (`it is located / held`) + знак «?»!",
      model: "Could you also please let me know how much the workshop costs for students and where the session will be held?",
      checkRules: [
        { label: "Вежливая рамка", test: (t) => /\b(could you|would you)\b/i.test(t) },
        { label: "НЕТ инверсии («does ... cost» / «is it»)", test: (t) => !/\bhow much\s+does\b|\bwhere\s+is\s+it\b/i.test(t) },
        { label: "Упомянуты стоимость и место", test: (t) => /\b(cost|costs|fee|price)\b/i.test(t) && /\b(where|room|building|located|held)\b/i.test(t) },
        { label: "Знак «?» в конце", test: (t) => /\?\s*$/.test(t.trim()) },
      ],
    },
    {
      id: "wd-e3-3", track: "email", stage: "3", type: "choice_write",
      badge: "Этап 3 · Вежливый запрос с предложением альтернативы",
      question: "Попроси перенести встречу на четверг и вежливо добавь гибкость, если четверг неудобен.",
      context: "Комбинация «Would it be possible to…» + «If that time does not fit your schedule…» = мгновенные 5/5 за Register!",
      step1Title: "Шаг 1 · Какая связка звучит как настоящий B2+/C1?",
      choices: [
        { ok: false, text: "If Thursday will not work for you, I can come other day.", why: "Ошибка времени: после «If» НЕ ставим «will»! И пропущен артикль «another day»." },
        { ok: false, text: "I want to move our meeting to Thursday. Let me know.", why: "Слишком резко («I want to move…»)." },
        { ok: true, text: "Would it be possible to move our meeting to Thursday at 3:00 PM? If that time does not fit your schedule, I would be happy to adjust to another afternoon.", why: "Эталон 5/5! Вежливая просьба + чистый «If + Present Simple (does not fit)» + готовность подстроиться." },
      ],
      starters: [
        "Would it be possible to reschedule our meeting to Thursday at 3:00 PM? If that does not fit your schedule,",
        "Could we possibly move our meeting to Thursday afternoon? If that option does not work for you,",
      ],
      hint: "Напиши 2 вежливых предложения: просьба о четверге + гибкость через «If that does not…» (БЕЗ «if ... will»!)!",
      model: "Would it be possible to reschedule our appointment to Thursday at 2:30 PM? If that time does not fit your schedule, I would be happy to meet at any other time that works for you.",
      checkRules: [
        { label: "Вежливая просьба (Would it be possible / Could we)", test: (t) => /\b(would it be possible|could we|could you)\b/i.test(t) },
        { label: "Упомянут четверг (Thursday)", test: (t) => /\bthursday\b/i.test(t) },
        { label: "Гибкость через «If» БЕЗ «will»", test: (t) => /\bif\b/i.test(t) && !/\bif\b[^.!?]{0,40}\bwill\b/i.test(t) },
        { label: "Полная связка (≥ 18 слов)", test: (t, w) => w >= 18 },
      ],
    },
    {
      id: "wd-e3-4", track: "email", stage: "3", type: "choice_write",
      badge: "Этап 3 · Идеальное закрытие и подпись письма",
      question: "Напиши безупречную концовку делового письма (благодарность + «look forward to…» + подпись).",
      context: "Главная ловушка ETS: «I look forward to HEARING» (-ing!), а НЕ «to hear»! И запятая после «Best regards,»!",
      step1Title: "Шаг 1 · Выбери безошибочный финал (5/5):",
      choices: [
        { ok: false, text: "Thanks for help. I look forward to hear from you soon. Best regards Yahor.", why: "3 ошибки в 2 строках: «to hear» (нужно «hearing»!), нет запятой после «Best regards,», нет переноса строки." },
        { ok: true, text: "Thank you very much for your time and assistance. I look forward to hearing from you soon.\n\nBest regards,\nYahor", why: "Золотой стандарт ETS (5/5)! «hearing», вежливая благодарность, запятая после «Best regards,» и имя с новой строки." },
        { ok: false, text: "At the end of the day, that is why I need your answer. Goodbye.", why: "Устный филлер из Speaking неуместен в Email!" },
      ],
      starters: [
        "Thank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      ],
      hint: "Набери вручную чистый финал письма: благодарность + «look forward to hearing» + «Best regards,» + имя с новой строки!",
      model: "Thank you very much for your time and guidance. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      checkRules: [
        { label: "Вежливая благодарность (Thank you)", test: (t) => /\bthank you\b/i.test(t) },
        { label: "Верный герундий «look forward to hearing» (НЕ «to hear»!)", test: (t) => /\blook forward to hearing\b/i.test(t) && !/\bto hear\b/i.test(t) },
        { label: "Запятая после «Best regards, / Sincerely,»", test: (t) => /\b(best regards|sincerely|kind regards),/i.test(t) },
        { label: "Есть имя в подписи", test: (t) => /\b(yahor|egor)\b/i.test(t) },
      ],
    },

    // --- Этап 4: 60-сек Вычитка опечаток Email (4) ---
    {
      id: "wd-e4-1", track: "email", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (реальные опечатки из твоего Arno!)",
      question: "Исправь ВСЕ 4 опечатки в этом письме за 60 секунд:",
      context: "Ищи: intership, marketing farm, find oud, if was!",
      brokenText: "Dear Dr. Miller,\n\nYesterday I received an offer for a summer intership at a local marketing farm, and if was my dream opportunity. I would like to find oud whether this role fulfills our major's practical experience requirement and what forms I should submit.\n\nBest regards,\nYahor",
      model: "Dear Dr. Miller,\n\nYesterday I received an offer for a summer internship at a local marketing firm, and it was my dream opportunity. I would like to find out whether this role fulfills our major's practical experience requirement and what forms I should submit.\n\nBest regards,\nYahor",
      bugs: [
        { label: "Исправлено «intership» → «internship»", fixed: (t) => /\binternship\b/i.test(t) && !/\bintership\b/i.test(t) },
        { label: "Исправлено «marketing farm» → «marketing firm»", fixed: (t) => /\bmarketing\s+firm\b/i.test(t) && !/\bfarm\b/i.test(t) },
        { label: "Исправлено «if was» → «it was»", fixed: (t) => /\bit\s+was\b/i.test(t) && !/\bif\s+was\b/i.test(t) },
        { label: "Исправлено «find oud» → «find out»", fixed: (t) => /\bfind\s+out\b/i.test(t) && !/\bfind\s+oud\b/i.test(t) },
      ],
    },
    {
      id: "wd-e4-2", track: "email", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (пунктуация и косвенный вопрос)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи: отсутствие запятой после приветствия, «when does ... open», «to hear», отсутствие запятой в подписи!",
      brokenText: "Dear Sports Manager\n\nI left my blue backpack in Locker Room B after Friday's practice. Could you please let me know when does the lost-and-found desk open tomorrow?\n\nI look forward to hear from you soon.\n\nBest regards\nYahor",
      model: "Dear Sports Manager,\n\nI left my blue backpack in Locker Room B after Friday's practice. Could you please let me know when the lost-and-found desk opens tomorrow?\n\nI look forward to hearing from you soon.\n\nBest regards,\nYahor",
      bugs: [
        { label: "Запятая после «Dear Sports Manager,»", fixed: (t) => /dear\s+sports\s+manager,/i.test(t) },
        { label: "Прямой порядок «when the lost-and-found desk opens»", fixed: (t) => !/\bwhen\s+does\b/i.test(t) && /\bdesk\s+opens\b/i.test(t) },
        { label: "Исправлено «to hear» → «to hearing»", fixed: (t) => /\bto\s+hearing\b/i.test(t) && !/\bto\s+hear\b/i.test(t) },
        { label: "Запятая после «Best regards,»", fixed: (t) => /\bbest\s+regards,/i.test(t) },
      ],
    },
    {
      id: "wd-e4-3", track: "email", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (типичные опечатки под таймером)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи: «wrining», «availible», «wheter», «If it will not fit»!",
      brokenText: "Dear Professor Brooks,\n\nI am wrining to ask wheter I could take the lab safety test on Wednesday at 4:00 PM, as I am availible all afternoon. If it will not fit your schedule, I can easily adjust to Friday.\n\nBest regards,\nYahor",
      model: "Dear Professor Brooks,\n\nI am writing to ask whether I could take the lab safety test on Wednesday at 4:00 PM, as I am available all afternoon. If it does not fit your schedule, I can easily adjust to Friday.\n\nBest regards,\nYahor",
      bugs: [
        { label: "Исправлено «wrining» → «writing»", fixed: (t) => /\bwriting\b/i.test(t) && !/\bwrining\b/i.test(t) },
        { label: "Исправлено «wheter» → «whether»", fixed: (t) => /\bwhether\b/i.test(t) && !/\bwheter\b/i.test(t) },
        { label: "Исправлено «availible» → «available»", fixed: (t) => /\bavailable\b/i.test(t) && !/\bavailible\b/i.test(t) },
        { label: "Убрано «will» после «If» («If it does not fit»)", fixed: (t) => !/\bif\s+it\s+will\s+not\b/i.test(t) && /\bdoes\s+not\s+fit\b/i.test(t) },
      ],
    },
    {
      id: "wd-e4-4", track: "email", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (тон, артикли и знак вопроса)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи: «Unfortunately» в поздравлении, «our group do not», потерянный знак «?», маленькую «i»!",
      brokenText: "Dear Club Coordinator,\n\nUnfortunately, i am excited to share that our robotics team won first place and would like to book room 204 for a showcase. At the moment, our group do not have a projector. Could you please let me know whether we can borrow one for Friday.\n\nBest regards,\nYahor",
      model: "Dear Club Coordinator,\n\nI am excited to share that our robotics team won first place and would like to book Room 204 for a showcase. At the moment, our group does not have a projector. Could you please let me know whether we can borrow one for Friday?\n\nBest regards,\nYahor",
      bugs: [
        { label: "Убрано неуместное «Unfortunately»", fixed: (t) => !/\bunfortunately\b/i.test(t) },
        { label: "Заглавная «I am excited»", fixed: (t) => !/(^|[^A-Za-z])i\s+am\s+excited/.test(t) && /\bI\s+am\s+excited\b/.test(t) },
        { label: "Исправлено «our group do not» → «our group does not»", fixed: (t) => /\bour\s+group\s+does\s+not\b/i.test(t) },
        { label: "Знак «?» в конце вопроса про проектор", fixed: (t) => /friday\?/i.test(t) },
      ],
    },
  ];

  /* ---------------- Состояние тренажёра ---------------- */
  const ST = {
    track: "disc", // disc | email
    stage: "all",  // all | 1 | 2 | 3 | 4
    queue: [],
    idx: 0,
    choice: null,
    text: "",
    checked: null,
    showModel: false,
    // 60-сек таймер для этапа 4 (Вычитка)
    sec: 60,
    timer: null,
  };

  let mountEl = null;
  let onRecordCb = null;

  function stopTimer() {
    if (ST.timer) { clearInterval(ST.timer); ST.timer = null; }
  }

  function allForTrack(tr) {
    return tr === "email" ? EMAIL_DRILLS : DISC_DRILLS;
  }

  function doneIds(track) {
    const out = new Set();
    const kind = track === "email" ? "write_drill_email" : "write_drill_disc";
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      (lab.studioLog || []).forEach((x) => {
        if (x && x.kind === kind && x.id) out.add(String(x.id));
      });
    } catch (_) {}
    return out;
  }

  function doneToday(track) {
    const out = new Set();
    const kind = track === "email" ? "write_drill_email" : "write_drill_disc";
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      const localDay = (ts) => {
        const d = new Date(ts || 0);
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      };
      const td = localDay(Date.now());
      (lab.studioLog || []).forEach((x) => {
        if (x && x.kind === kind && x.id && localDay(x.ts) === td) out.add(String(x.id));
      });
    } catch (_) {}
    return out;
  }

  function buildQueue(track, stage) {
    ST.track = track || ST.track || "disc";
    ST.stage = stage || ST.stage || "all";
    const all = allForTrack(ST.track);
    const pool = ST.stage === "all" ? all.slice() : all.filter((x) => x.stage === ST.stage);
    const seen = doneIds(ST.track);
    const fresh = pool.filter((x) => !seen.has(x.id));
    const old = pool.filter((x) => seen.has(x.id));
    ST.queue = fresh.length ? [...fresh, ...old] : pool;
    ST.idx = 0;
    resetItem();
  }

  function curItem() {
    if (!ST.queue.length) buildQueue(ST.track, ST.stage);
    return ST.queue[ST.idx % ST.queue.length] || DISC_DRILLS[0];
  }

  function resetItem() {
    stopTimer();
    ST.choice = null;
    ST.checked = null;
    ST.showModel = false;
    ST.sec = 60;
    const it = ST.queue[ST.idx % Math.max(1, ST.queue.length)];
    ST.text = it && it.type === "proofread" ? it.brokenText : "";
  }

  function startProofTimer() {
    stopTimer();
    ST.sec = 60;
    ST.timer = setInterval(() => {
      ST.sec = Math.max(0, ST.sec - 1);
      const cl = document.getElementById("wdProofClock");
      if (cl) {
        cl.textContent = "0:" + String(ST.sec).padStart(2, "0");
        cl.classList.toggle("low", ST.sec <= 15);
      }
      if (ST.sec <= 0) stopTimer();
    }, 1000);
  }

  function recordDone(item, okCnt, maxCnt) {
    if (!item) return;
    const entry = {
      kind: item.track === "email" ? "write_drill_email" : "write_drill_disc",
      id: item.id,
      stage: item.stage,
      correct: Number(okCnt || 1),
      max: Number(maxCnt || 1),
      ts: Date.now(),
      complete: true,
    };
    if (typeof onRecordCb === "function") {
      try { onRecordCb(entry); } catch (_) {}
    }
  }

  function evaluateWrite(item, text) {
    const raw = String(text || "").trim();
    const wc = (raw.match(/[A-Za-z']+/g) || []).length;
    if (item.type === "proofread") {
      const results = (item.bugs || []).map((b) => ({ label: b.label, ok: !!b.fixed(raw) }));
      const okCnt = results.filter((r) => r.ok).length;
      return { okCnt, maxCnt: results.length, wc, results, passed: okCnt >= results.length - 1 && okCnt >= 3 };
    }
    const results = (item.checkRules || []).map((r) => ({ label: r.label, ok: !!r.test(raw, wc) }));
    const okCnt = results.filter((r) => r.ok).length;
    return { okCnt, maxCnt: results.length, wc, results, passed: okCnt >= results.length - 1 && okCnt >= 3 };
  }

  function renderBody(item) {
    if (item.type === "proofread") {
      const chk = ST.checked;
      return `
        <div class="wd-prompt">
          <div class="wd-tag">${esc(item.badge)}</div>
          <div class="wd-q">${esc(item.question)}</div>
          <div class="wd-sub">${esc(item.context)}</div>
        </div>
        <div class="wd-pbar">
          <span class="sub" style="font-weight:700;color:var(--ink)">🔍 Режим реальной вычитки ETS (последние 60 с!): найди и исправь все 4 ошибки прямо в тексте</span>
          <span class="wd-clock ${ST.sec <= 15 ? "low" : ""}" id="wdProofClock">0:${String(ST.sec).padStart(2, "0")}</span>
        </div>
        <textarea class="wd-ta" id="wdTa" style="min-height:130px">${esc(ST.text)}</textarea>
        <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">
          <button type="button" class="sm" id="wdCheckBtn">✓ Проверить вычитку</button>
          <button type="button" class="sm ghost" id="wdToggleModel">${ST.showModel ? "▲ Скрыть эталон 5/5" : "💡 Показать чистый эталон 5/5"}</button>
          ${chk && chk.passed ? `<button type="button" class="sm" id="wdNextBtn" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">✓ Зачесть и дальше →</button>` : ""}
        </div>
        ${chk ? `
          <div class="wd-why ${chk.okCnt === chk.maxCnt ? "ok" : "bad"}">
            <b>Поймано ошибок: ${chk.okCnt} из ${chk.maxCnt}</b> ${chk.okCnt === chk.maxCnt ? "— безупречная вычитка на 5/5!" : "— добей оставшиеся оранжевые пункты прямо в тексте выше!"}
            <div class="wd-checks">
              ${chk.results.map((r) => `<div class="wd-chk ${r.ok ? "ok" : "warn"}">${r.ok ? "✓" : "⚠"} ${esc(r.label)}</div>`).join("")}
            </div>
          </div>
        ` : ""}
        ${ST.showModel ? `
          <div class="qbox" style="margin-top:10px">
            <b style="color:var(--ok-ink)">🏆 Чистый эталон 5/5:</b>
            <div class="wd-draft" style="background:var(--bg-card)">${esc(item.model)}</div>
          </div>
        ` : ""}
      `;
    }

    const picked = ST.choice;
    const rightPicked = picked != null && item.choices[picked] && item.choices[picked].ok;
    const chk = ST.checked;

    return `
      <div class="wd-prompt">
        <div class="wd-tag">${esc(item.badge)}</div>
        <div class="wd-q">${esc(item.question)}</div>
        <div class="wd-sub" style="white-space:pre-wrap">${esc(item.context)}</div>
      </div>

      <div style="font-size:13px;font-weight:800;color:var(--ink);margin-bottom:4px">${esc(item.step1Title)}</div>
      <div class="wd-opts">
        ${item.choices.map((c, ci) => {
          let cls = "wd-opt";
          if (picked != null) {
            if (c.ok) cls += " ok";
            else if (picked === ci) cls += " bad";
          }
          return `<button type="button" class="${cls}" data-wd-pick="${ci}" ${rightPicked ? "disabled" : ""}><b>${String.fromCharCode(65 + ci)}.</b> ${esc(c.text)}</button>`;
        }).join("")}
      </div>

      ${picked != null ? `
        <div class="wd-why ${item.choices[picked].ok ? "ok" : "bad"}">
          <b>${item.choices[picked].ok ? "✓ Точно!" : "✕ Ловушка:"}</b> ${esc(item.choices[picked].why)}
        </div>
      ` : ""}

      ${rightPicked ? `
        <hr class="sep" style="margin:14px 0">
        <div style="font-size:13.5px;font-weight:800;color:var(--ink)">Шаг 2 · Наработай руку — напиши этот блок сам (1–2 предложения):</div>
        <div class="sub" style="margin:4px 0 6px">${esc(item.hint)}</div>
        <div class="wd-chips">
          ${(item.starters || []).map((st, si) => `<button type="button" class="wd-chip" data-wd-st="${si}">+ ${esc(st.slice(0, 58))}…</button>`).join("")}
        </div>
        <textarea class="wd-ta" id="wdTa" placeholder="Кликни на каркас выше и допиши свою мысль — проверим мгновенно…">${esc(ST.text)}</textarea>
        <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">
          <button type="button" class="sm" id="wdCheckBtn">✓ Проверить блок</button>
          <button type="button" class="sm ghost" id="wdToggleModel">${ST.showModel ? "▲ Скрыть эталон" : "💡 Показать эталон 5/5"}</button>
          ${chk && chk.passed ? `<button type="button" class="sm" id="wdNextBtn" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">✓ Зачесть и дальше →</button>` : ""}
        </div>

        ${chk ? `
          <div class="wd-why ${chk.okCnt === chk.maxCnt ? "ok" : "bad"}">
            <b>Чек-лист блока: ${chk.okCnt} из ${chk.maxCnt} (${chk.wc} слов)</b> ${chk.okCnt === chk.maxCnt ? "— железный уровень 5/5!" : "— поправь оранжевые пункты выше и проверь снова."}
            <div class="wd-checks">
              ${chk.results.map((r) => `<div class="wd-chk ${r.ok ? "ok" : "warn"}">${r.ok ? "✓" : "⚠"} ${esc(r.label)}</div>`).join("")}
            </div>
          </div>
        ` : ""}

        ${ST.showModel ? `
          <div class="qbox" style="margin-top:10px">
            <b style="color:var(--ok-ink)">🏆 Эталонный блок 5/5:</b>
            <div class="wd-draft" style="background:var(--bg-card)">${esc(item.model)}</div>
          </div>
        ` : ""}
      ` : ""}
    `;
  }

  function render() {
    if (!mountEl || !mountEl.isConnected) return;
    ensureStyles();
    const item = curItem();
    const tDone = doneToday(ST.track).size;
    const aDone = doneIds(ST.track).size;
    const totalTr = allForTrack(ST.track).length;
    const stageLabels = ST.track === "email"
      ? [["all", "Все этапы (16)"], ["1", "1. Тон и старт (4)"], ["2", "2. 3 буллета (4)"], ["3", "3. Вопросы (4)"], ["4", "4. Вычитка 60с (4)"]]
      : [["all", "Все этапы (16)"], ["1", "1. Позиция + имя (4)"], ["2", "2. Новый довод (4)"], ["3", "3. Пример 5/5 (4)"], ["4", "4. Вычитка 60с (4)"]];

    mountEl.innerHTML = `<div class="wd-wrap">
      <div class="card" style="padding:13px 16px">
        <div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <div>
            <h2 style="margin:0;font-size:16.5px">🧩 Конструктор Writing по частям (набиваем руку на 5/5)</h2>
            <div class="sub" style="margin-top:2px">Отрабатываем каждый блок структуры отдельно, потом собираем полные боевые тексты без ошибок и «воды»</div>
          </div>
          <div class="row" style="gap:6px">
            <span class="pill ${tDone >= 6 ? "p-ok" : "p-acc"}">Сегодня: ${tDone}</span>
            <span class="pill">Пройдено: ${aDone}/${totalTr}</span>
          </div>
        </div>

        <div class="wd-tracks">
          <button type="button" class="wd-tbtn ${ST.track === "disc" ? "on" : ""}" data-wd-track="disc">💬 Academic Discussion (16)</button>
          <button type="button" class="wd-tbtn ${ST.track === "email" ? "on" : ""}" data-wd-track="email">✉️ Write an Email (16)</button>
        </div>

        <div class="wd-stages">
          ${stageLabels.map(([k, lbl]) => `<button type="button" class="wd-sbtn ${ST.stage === k ? "on" : ""}" data-wd-stage="${k}">${lbl}</button>`).join("")}
          <button type="button" class="wd-sbtn" id="wdSkipBtn">Пропустить ↷</button>
        </div>
      </div>

      <div class="wd-card">
        <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">
          <span class="sub" style="font-weight:700">Упражнение ${(ST.idx % ST.queue.length) + 1} из ${ST.queue.length}</span>
          <span class="sub">${ST.track === "email" ? "Цель: Email 4.5–5/5" : "Цель: Discussion 4.5–5/5"}</span>
        </div>
        ${renderBody(item)}
      </div>
    </div>`;

    wire(item);
    if (item.type === "proofread" && !ST.timer) startProofTimer();
  }

  function goNext(markDone, item) {
    if (markDone && item) {
      recordDone(item, ST.checked ? ST.checked.okCnt : 4, ST.checked ? ST.checked.maxCnt : 4);
    }
    const nextIdx = ST.idx + 1;
    // Если этап 1/2/3 пройден до конца — плавно переходим на следующий этап (1→2, 2→3, 3→4), без зацикливания
    if (nextIdx >= ST.queue.length && ["1", "2", "3"].includes(ST.stage)) {
      buildQueue(ST.track, String(Number(ST.stage) + 1));
      render();
      return;
    }
    ST.idx = nextIdx % Math.max(1, ST.queue.length);
    resetItem();
    render();
  }

  function wire(item) {
    if (!mountEl) return;
    mountEl.querySelectorAll("[data-wd-track]").forEach((b) => {
      b.onclick = () => {
        if (ST.track === b.dataset.wdTrack) return;
        buildQueue(b.dataset.wdTrack, "all");
        render();
      };
    });
    mountEl.querySelectorAll("[data-wd-stage]").forEach((b) => {
      b.onclick = () => {
        if (ST.stage === b.dataset.wdStage) return;
        buildQueue(ST.track, b.dataset.wdStage);
        render();
      };
    });
    mountEl.querySelector("#wdSkipBtn")?.addEventListener("click", () => goNext(false));
    mountEl.querySelectorAll("[data-wd-pick]").forEach((b) => {
      b.onclick = () => {
        ST.choice = Number(b.dataset.wdPick);
        render();
      };
    });
    mountEl.querySelectorAll("[data-wd-st]").forEach((b) => {
      b.onclick = () => {
        const st = (item.starters || [])[Number(b.dataset.wdSt)] || "";
        ST.text = st + (st.endsWith(" ") || st.endsWith("\n") ? "" : " ");
        render();
        const ta2 = mountEl.querySelector("#wdTa");
        if (ta2) { ta2.focus(); ta2.setSelectionRange(ta2.value.length, ta2.value.length); }
      };
    });
    const ta = mountEl.querySelector("#wdTa");
    if (ta) ta.oninput = () => { ST.text = ta.value; };
    mountEl.querySelector("#wdCheckBtn")?.addEventListener("click", () => {
      const val = (mountEl.querySelector("#wdTa")?.value || ST.text || "").trim();
      ST.text = val;
      ST.checked = evaluateWrite(item, val);
      if (ST.checked.passed && item.type === "proofread") stopTimer();
      render();
    });
    mountEl.querySelector("#wdToggleModel")?.addEventListener("click", () => {
      ST.showModel = !ST.showModel;
      render();
    });
    mountEl.querySelector("#wdNextBtn")?.addEventListener("click", () => goNext(true, item));
  }

  function mount(container, onRecord) {
    mountEl = container;
    onRecordCb = onRecord || null;
    if (!ST.queue.length) buildQueue(ST.track, ST.stage);
    render();
  }

  function unmount() {
    stopTimer();
    mountEl = null;
  }

  return {
    mount,
    unmount,
    setTrack: (tr, stage) => { buildQueue(tr, stage || "all"); if (mountEl) render(); },
    totalItems: () => DISC_DRILLS.length + EMAIL_DRILLS.length,
    DISC_DRILLS,
    EMAIL_DRILLS,
  };
})();
