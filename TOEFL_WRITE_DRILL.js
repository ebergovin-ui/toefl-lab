/* TOEFL_WRITE_DRILL.js — Интерактивный пошаговый конструктор Writing по частям (v14.10).
   Строго ОДНА универсальная схема на 100% тем (слово в слово как в TOEFL_HACKS.js и подсказках редактора):
   - Трек "disc" (Academic Discussion · 16 заданий = 4 этапа × 4 контекста):
       1. In my view, [тезис], so I strongly agree with [Name]'s point about [идея].
       2. Building on that, one crucial factor that has not been mentioned yet is that [новый довод].
       3. In practical terms, this means that [механизм]. For instance, when [пример], the result is [результат].
       4. Вычитка за 60 с (тексты строго в твоём же каркасе + финал Therefore, I firmly believe...).
   - Трек "email" (Write an Email · 16 заданий = 4 этапа × 4 контекста):
       1. Dear [Name / Team], + I am writing to ask whether... / let you know about a brief issue with...
       2. First, I wanted to share one specific detail regarding... / In addition, I would like to suggest..., as it would...
       3. Could you please let me know whether/when...? + If that option does not fit your schedule... + Thank you very much... Best regards, Yahor
       4. Вычитка за 60 с (тексты строго в твоём же каркасе EMAIL_TOP8).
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
.wd-frame{margin-top:10px;padding:10px 13px;border-radius:12px;background:var(--surface-sub);border:1px solid var(--line);font-size:12.6px;line-height:1.55;color:var(--ink-soft)}
.wd-frame b{color:var(--ink)}
.wd-frame code{font-family:'JetBrains Mono',monospace;font-size:12px;background:var(--bg-card);padding:1px 5px;border-radius:5px;border:1px solid var(--line);color:var(--ets-teal)}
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
.wd-email-box{padding:14px 16px;border-radius:12px;background:var(--surface-sub);border:1px solid var(--line);font-size:14.2px;line-height:1.8;color:var(--ink);white-space:pre-wrap;margin-bottom:12px}
.wd-blank{display:inline-block;padding:2px 9px;margin:0 2px;border-radius:8px;border:1.5px dashed var(--ets-teal);background:var(--bg-card);color:var(--ets-teal);font-weight:800;cursor:pointer;line-height:1.45;transition:all .14s}
.wd-blank.active{border-style:solid;box-shadow:0 0 0 3px var(--gold-glow);background:var(--gold-soft)}
.wd-blank.ok{border-style:solid;border-color:var(--ok);background:var(--ok-bg);color:var(--ok-ink)}
.wd-blank.bad{border-style:solid;border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink)}
.wd-brief-list{margin:8px 0 0;padding-left:18px;display:grid;gap:5px;font-size:13.8px;line-height:1.45;color:var(--ink)}
`;

  function ensureStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* =========================================================================
     ТРЕК 1: ACADEMIC DISCUSSION — ЕДИНАЯ СХЕМА НА 100% ТЕМ (16 заданий)
     1) In my view, [тезис], so I strongly agree with [Name]'s point about [идея].
     2) Building on that, one crucial factor that has not been mentioned yet is that [свой довод].
     3) In practical terms, this means that [механизм]. For instance, when [пример], the result is [результат].
     4) Therefore, I firmly believe that [тезис] is the most effective way forward.
     ========================================================================= */
  const DISC_DRILLS = [
    // --- Этап 1: Единый старт «In my view, [тезис], so I strongly agree with [Name]'s point about...» (4) ---
    {
      id: "wd-d1-1", track: "disc", stage: "1", type: "choice_write",
      badge: "Этап 1 · Единый старт (тема: курс личных финансов)",
      question: "Professor: Should universities require all students to take at least one course in personal finance?",
      context: "Maya: Yes, young adults struggle with budgets and debt. | Liam: No, universities should focus only on academic majors.",
      step1Title: "Шаг 1 · Выбери ПРАВИЛЬНУЮ подстановку в твой единый каркас (лови тавтологию и неверного студента!):",
      choices: [
        { ok: false, text: "In my view, I strongly agree with Liam that universities should require personal finance to avoid debt.", why: "Две ошибки сразу: ① «In my view, I strongly agree» подряд без тезиса звучит как тавтология (ставь тезис в середину: «In my view, [тезис], so I strongly agree…»); ② ты выбрал Liam, а Liam ПРОТИВ курса!" },
        { ok: true, text: "In my view, requiring a basic personal finance course is essential for graduates, so I strongly agree with Maya's point about helping students avoid debt.", why: "Идеал 5/5 строго по твоей схеме! Тезис стоит между «In my view,» и «so I strongly agree with Maya's point about…» — ни грамма тавтологии!" },
        { ok: false, text: "In my view, I believe that personal finance is a good thing in modern society.", why: "Тавтология «In my view, I believe», разговорное «good thing» и нет имени однокурсника!" },
      ],
      starters: [
        "In my view, requiring a personal finance course is essential, so I strongly agree with Maya's point about",
      ],
      hint: "Заполни ТВОЙ единый каркас (≥ 15 слов): «In my view, [тезис], so I strongly agree with Maya's (или Liam's) point about [их мысль].» — БЕЗ «In my view, I strongly agree / I believe» подряд!",
      model: "In my view, requiring a short personal finance course is essential for every graduate, so I strongly agree with Maya's point about managing budgets and avoiding debt.",
      checkRules: [
        { label: "Старт «In my view, [тезис]» (БЕЗ «I believe / I strongly agree» сразу после запятой!)", test: (t) => /^in my view,\s+/i.test(t.trim()) && !/\bin my view,?\s+i\s+(believe|think|strongly agree|agree)\b/i.test(t) },
        { label: "Связка «so I strongly agree with» (или «agree with»)", test: (t) => /\b(so\s+i\s+strongly\s+agree\s+with|i\s+strongly\s+agree\s+with|agree\s+with)\b/i.test(t) },
        { label: "Упомянут однокурсник (Maya / Liam)", test: (t) => /\b(maya|liam)\b/i.test(t) },
        { label: "Полная фраза (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },
    {
      id: "wd-d1-2", track: "disc", stage: "1", type: "choice_write",
      badge: "Этап 1 · Единый старт (тема: машины в центре города)",
      question: "Professor: Should city centers ban private cars and allow only public transit, bikes, and pedestrians?",
      context: "Elena: Yes, it cuts pollution and makes streets safer. | Sam: No, families and delivery workers rely on cars.",
      step1Title: "Шаг 1 · Выбери чистую подстановку твоего единого каркаса (5/5):",
      choices: [
        { ok: true, text: "In my view, restricting private cars in city centers is a smart long-term policy, so I strongly agree with Elena's point about cleaner air and safer streets.", why: "5/5! Одна и та же идеальная конструкция — меняется только контекст (Elena + cleaner air and safer streets)!" },
        { ok: false, text: "In my view, both Elena and Sam are right, so I strongly agree with everyone.", why: "Уход от позиции! Всегда выбирай ОДНОГО студента, чью сторону легче доказать." },
        { ok: false, text: "In my view, I strongly agree with Elena because cars are bad things for cities.", why: "Повтор «In my view, I strongly agree» без тезиса + разговорное «bad things»." },
      ],
      starters: [
        "In my view, restricting private cars in downtown streets is a smart policy, so I strongly agree with Elena's point about",
      ],
      hint: "Подставь эту тему в ТВОЙ единый каркас (≥ 15 слов): «In my view, [тезис], so I strongly agree with Elena's (или Sam's) point about [их мысль].»",
      model: "In my view, restricting private cars in downtown streets is a smart policy, so I strongly agree with Elena's point about cleaner air and pedestrian safety.",
      checkRules: [
        { label: "Старт «In my view, [тезис]» без тавтологии", test: (t) => /^in my view,\s+/i.test(t.trim()) && !/\bin my view,?\s+i\s+(believe|think|strongly agree|agree)\b/i.test(t) },
        { label: "Связка «so I strongly agree with»", test: (t) => /\b(so\s+i\s+strongly\s+agree\s+with|strongly\s+agree\s+with|agree\s+with)\b/i.test(t) },
        { label: "Упомянут однокурсник (Elena / Sam)", test: (t) => /\b(elena|sam)\b/i.test(t) },
        { label: "Полная фраза (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },
    {
      id: "wd-d1-3", track: "disc", stage: "1", type: "choice_write",
      badge: "Этап 1 · Единый старт (тема космоса из твоего Arno!)",
      question: "Professor: Should private companies be allowed to mine asteroids in space for profit?",
      context: "Megan: Yes, private funding speeds up space innovation. | David: No, space should stay a shared scientific commons like Antarctica.",
      step1Title: "Шаг 1 · Исправляем реальный старт из Arno в ТВОЁМ едином каркасе (5/5):",
      choices: [
        { ok: false, text: "In my view, I believe that asteroids should be protected as to Antarctica, so I strongly agree with David.", why: "Две ошибки из Arno: тавтология «In my view, I believe» и неверное «as to Antarctica» (нужно «like Antarctica»!)." },
        { ok: true, text: "In my view, asteroids should be protected as a shared scientific commons like Antarctica, so I strongly agree with David's point about preventing corporate monopolies.", why: "Идеал 5/5! Твоя же схема, чистая грамматика («like Antarctica»), без тавтологии!" },
        { ok: false, text: "In my view, Megan says private companies are fast, so space is interesting.", why: "Нет ясной позиции и сломан каркас «so I strongly agree with [Name]'s point about…»." },
      ],
      starters: [
        "In my view, space resources should remain protected like Antarctica, so I strongly agree with David's point about",
      ],
      hint: "Подставь тему космоса в ТВОЙ единый каркас (≥ 15 слов) с именем David или Megan — используй «like Antarctica», НЕ «as to»!",
      model: "In my view, space resources should remain protected like Antarctica, so I strongly agree with David's point about keeping celestial bodies as a shared scientific commons.",
      checkRules: [
        { label: "Старт «In my view, [тезис]» без тавтологии", test: (t) => /^in my view,\s+/i.test(t.trim()) && !/\bin my view,?\s+i\s+(believe|think|strongly agree|agree)\b/i.test(t) },
        { label: "Связка «so I strongly agree with»", test: (t) => /\b(so\s+i\s+strongly\s+agree\s+with|strongly\s+agree\s+with|agree\s+with)\b/i.test(t) },
        { label: "Упомянут David или Megan и нет «as to antarctica»", test: (t) => /\b(david|megan)\b/i.test(t) && !/\bas to antarctica\b/i.test(t) },
        { label: "Полная фраза (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },
    {
      id: "wd-d1-4", track: "disc", stage: "1", type: "choice_write",
      badge: "Этап 1 · Единый старт (тема: 4-дневная рабочая неделя)",
      question: "Professor: Should companies switch from a five-day workweek to a four-day workweek with the same pay?",
      context: "Chloe: Yes, rested workers are far more productive. | Ben: No, customer-facing firms would lose revenue and miss deadlines.",
      step1Title: "Шаг 1 · Подставь эту тему в ТВОЙ единый каркас (5/5):",
      choices: [
        { ok: false, text: "Dear Professor, I am writing to say a four-day workweek is better.", why: "Это старт для Write an Email! В Discussion ВСЕГДА начинаем с «In my view, [тезис], so I strongly agree with…»!" },
        { ok: false, text: "In my view, I strongly agree with Chloe because four days is shorter.", why: "Тавтология «In my view, I strongly agree» без тезиса в середине + примитивное объяснение." },
        { ok: true, text: "In my view, switching to a four-day workweek is a practical move for modern offices, so I strongly agree with Chloe's point about higher employee productivity.", why: "Чистые 5/5! Четвёртый раз подряд одна и та же схема — рука уже запоминает её на автомате!" },
      ],
      starters: [
        "In my view, switching to a four-day workweek is a practical move, so I strongly agree with Chloe's point about",
      ],
      hint: "Напиши старт строго по ТВОЕМУ единому каркасу (≥ 15 слов) с именем Chloe или Ben — без «Dear Professor»!",
      model: "In my view, switching to a four-day workweek is a practical move for modern offices, so I strongly agree with Chloe's point about higher focus and productivity.",
      checkRules: [
        { label: "Старт «In my view, [тезис]» без тавтологии и без «Dear»", test: (t) => /^in my view,\s+/i.test(t.trim()) && !/\bdear professor\b|\bin my view,?\s+i\s+(believe|think|strongly agree|agree)\b/i.test(t) },
        { label: "Связка «so I strongly agree with»", test: (t) => /\b(so\s+i\s+strongly\s+agree\s+with|strongly\s+agree\s+with|agree\s+with)\b/i.test(t) },
        { label: "Упомянут однокурсник (Chloe / Ben)", test: (t) => /\b(chloe|ben)\b/i.test(t) },
        { label: "Полная фраза (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },

    // --- Этап 2: Единый ввод СВОЕГО нового аргумента «Building on that, one crucial factor that has not been mentioned yet is that...» (4) ---
    {
      id: "wd-d2-1", track: "disc", stage: "2", type: "choice_write",
      badge: "Этап 2 · Единый Блок 2 (тема космоса — без «вирусов и bad things»!)",
      question: "Professor: Should private companies be allowed to mine asteroids in space for profit?",
      context: "David уже сказал про корпоративные монополии. Добавь ОДИН СВОЙ новый реалистичный фактор через единый Блок 2!",
      step1Title: "Шаг 1 · Выбери сильное продолжение ТВОЕЙ схемы (5/5):",
      choices: [
        { ok: false, text: "Building on that, nobody know what is inside such thing, and there can be viruses or other bad things for our planet.", why: "Реальная причина 2.5/6 на Arno: выдумка про вирусы, «nobody know» (-s!) и разговорное «bad things»!" },
        { ok: true, text: "Building on that, one crucial factor that has not been mentioned yet is that unregulated commercial mining could destroy pristine scientific samples before researchers study how the solar system formed.", why: "5/5! Твоя же единая фраза «Building on that, one crucial factor that has not been mentioned yet is that…» + сильный научный довод!" },
        { ok: false, text: "Building on that, one crucial factor that has not been mentioned yet is that rich companies will create monopolies.", why: "Повтор аргумента Дэвида! После «has not been mentioned yet» ОБЯЗАТЕЛЬНО идёт НОВЫЙ фактор!" },
      ],
      starters: [
        "Building on that, one crucial factor that has not been mentioned yet is that",
      ],
      hint: "Допиши ТВОЮ единую фразу (≥ 16 слов) РЕАЛИСТИЧНЫМ новым фактором (научные образцы, космический мусор на орбите, риск для спутников) — БЕЗ «bad things / good things»!",
      model: "Building on that, one crucial factor that has not been mentioned yet is that commercial extraction could leave hazardous debris in orbit, putting vital weather and communication satellites at risk.",
      checkRules: [
        { label: "Единая связка «Building on that, one crucial factor…»", test: (t) => /\bbuilding on that\b/i.test(t) && /\bcrucial factor\b/i.test(t) },
        { label: "Нет «bad/good things» и «such thing»", test: (t) => !/\b(bad things?|good things?|such thing)\b/i.test(t) },
        { label: "Верное согласование (нет «nobody know»)", test: (t) => !/\b(nobody|everyone|someone)\s+know\b/i.test(t) },
        { label: "Развёрнутая мысль (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },
    {
      id: "wd-d2-2", track: "disc", stage: "2", type: "choice_write",
      badge: "Этап 2 · Единый Блок 2 (тема: ИИ в школах)",
      question: "Professor: Should high schools allow students to use AI tools when drafting essays?",
      context: "Anna: Yes, AI helps students brainstorm faster. | Mark: No, students will cheat instead of thinking.",
      step1Title: "Шаг 1 · Какой новый довод в ТВОЕЙ схеме даёт 5/5?",
      choices: [
        { ok: true, text: "Building on that, one crucial factor that has not been mentioned yet is that universities and employers already expect graduates to verify and edit AI output critically rather than avoid it completely.", why: "5/5! Твоя же связка + новый угол (требования вузов и работодателей) — не повторяет Анну и Марка!" },
        { ok: false, text: "Building on that, one crucial factor that has not been mentioned yet is that AI helps students brainstorm ideas faster.", why: "Повтор Анны слово в слово — ETS снижает балл за отсутствие новой мысли!" },
        { ok: false, text: "Building on that, AI can cause many bad things for education in the future.", why: "Пустая вода («bad things») без конкретного фактора." },
      ],
      starters: [
        "Building on that, one crucial factor that has not been mentioned yet is that",
      ],
      hint: "Допиши ТВОЮ единую фразу (≥ 16 слов) новым доводом: обратная связь по грамматике, равный доступ без дорогих репетиторов или навык проверки ИИ для карьеры!",
      model: "Building on that, one crucial factor that has not been mentioned yet is that guided AI feedback gives students from lower-income families instant grammar help that previously required expensive private tutors.",
      checkRules: [
        { label: "Единая связка «Building on that, one crucial factor…»", test: (t) => /\bbuilding on that\b/i.test(t) && /\bcrucial factor\b/i.test(t) },
        { label: "Нет «bad/good things»", test: (t) => !/\b(bad things?|good things?)\b/i.test(t) },
        { label: "Конкретная идея (feedback/grammar/career/tutor/edit/critical)", test: (t) => /\b(feedback|grammar|tutor|career|job|employer|university|critical|verify|edit|skill|equal|access|mistake|rule)\b/i.test(t) },
        { label: "Полная мысль (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },
    {
      id: "wd-d2-3", track: "disc", stage: "2", type: "choice_write",
      badge: "Этап 2 · Единый Блок 2 (тема: онлайн-курсы vs очные пары)",
      question: "Professor: Are online university courses just as effective as traditional in-person classes?",
      context: "Sara: Online saves commuting time and costs. | Tom: In-person is better for focus and discussions.",
      step1Title: "Шаг 1 · Какой новый аргумент в ТВОЕЙ схеме самый сильный (5/5)?",
      choices: [
        { ok: false, text: "Building on that, one crucial factor that has not been mentioned yet is that online students do not need to take the bus every day.", why: "Повтор аргумента Сары («saves commuting time»)." },
        { ok: false, text: "Building on that, in-person classes are nice because classrooms have teachers and desks.", why: "Трюизм (2/5) — очевидный факт без аргумента." },
        { ok: true, text: "Building on that, one crucial factor that has not been mentioned yet is that recorded online lectures allow students to pause, replay complex formulas, and learn at their own pace.", why: "5/5! Твоя же связка + конкретный учебный механизм (pause & replay complex formulas)!" },
      ],
      starters: [
        "Building on that, one crucial factor that has not been mentioned yet is that",
      ],
      hint: "Допиши ТВОЮ единую фразу (≥ 16 слов): запись лекций на паузу, доступ к лабораториям/оборудованию вживую или нетворкинг!",
      model: "Building on that, one crucial factor that has not been mentioned yet is that in-person courses give science and engineering students hands-on access to lab equipment that no video screen can replace.",
      checkRules: [
        { label: "Единая связка «Building on that, one crucial factor…»", test: (t) => /\bbuilding on that\b/i.test(t) && /\bcrucial factor\b/i.test(t) },
        { label: "Нет «bad/good things»", test: (t) => !/\b(bad things?|good things?)\b/i.test(t) },
        { label: "Конкретная учебная деталь", test: (t) => /\b(record|replay|pause|pace|lab|equipment|hands-on|network|peer|mentor|project|formula|question)\b/i.test(t) },
        { label: "Развёрнутая мысль (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },
    {
      id: "wd-d2-4", track: "disc", stage: "2", type: "choice_write",
      badge: "Этап 2 · Единый Блок 2 (тема: парки vs библиотеки)",
      question: "Professor: Should cities spend surplus funds on expanding public parks or upgrading public libraries?",
      context: "Noah: Parks improve physical health and exercise. | Mia: Libraries offer free books and study rooms.",
      step1Title: "Шаг 1 · Выбери лучший новый фактор в ТВОЕЙ схеме (5/5):",
      choices: [
        { ok: true, text: "Building on that, one crucial factor that has not been mentioned yet is that modern libraries serve residents year-round regardless of freezing winters or heavy rain, providing free internet and workshops.", why: "5/5! Четвёртый раз подряд одна и та же связка + сильный практический фактор (погода/круглый год + Wi-Fi)!" },
        { ok: false, text: "Building on that, one crucial factor that has not been mentioned yet is that libraries offer free books.", why: "Повтор Мии без новизны." },
        { ok: false, text: "Building on that, parks have green grass, which is a good thing.", why: "Банальность + «good thing»." },
      ],
      starters: [
        "Building on that, one crucial factor that has not been mentioned yet is that",
      ],
      hint: "Допиши ТВОЮ единую фразу (≥ 16 слов): круглый год/зима/дождь, тень деревьев в летнюю жару, бесплатный Wi-Fi или воркшопы!",
      model: "Building on that, one crucial factor that has not been mentioned yet is that urban tree canopy lowers summer street temperatures and reduces stormwater runoff during heavy downpours.",
      checkRules: [
        { label: "Единая связка «Building on that, one crucial factor…»", test: (t) => /\bbuilding on that\b/i.test(t) && /\bcrucial factor\b/i.test(t) },
        { label: "Нет «good/bad things»", test: (t) => !/\b(bad things?|good things?)\b/i.test(t) },
        { label: "Конкретный городской эффект", test: (t) => /\b(winter|weather|rain|summer|temperature|shade|internet|wifi|workshop|year-round|drainage|heat|community|elderly|children)\b/i.test(t) },
        { label: "Полная мысль (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },

    // --- Этап 3: Единый Блок 3 «In practical terms, this means that... For instance, when..., the result is...» (4) ---
    {
      id: "wd-d3-1", track: "disc", stage: "3", type: "choice_write",
      badge: "Этап 3 · Единый Блок 3 (Механизм + Пример: GitHub vs CV)",
      question: "Thesis: Online portfolios on GitHub prove real skills better than a traditional CV.",
      context: "Отрабатываем ТВОЮ единую связку Блока 3: «In practical terms, this means that [механизм]. For instance, when [пример], the result is [результат].»",
      step1Title: "Шаг 1 · Какая подстановка в ТВОЮ связку поднимает пост до 5/5?",
      choices: [
        { ok: false, text: "In practical terms, this means that a person can work for companies that accept GitHub.", why: "Слабо (3/5): пересказ вопроса без механизма и без конкретного примера «For instance, when…»." },
        { ok: true, text: "In practical terms, this means that recruiters can verify real coding ability before the interview. For instance, when an engineering student uploads a documented Python robotics project to GitHub, the result is immediate proof of skill instead of vague resume bullets.", why: "Чистые 5/5! Точно твоя связка «In practical terms, this means that… For instance, when…, the result is…» с живой конкретикой!" },
        { ok: false, text: "For example, many programmers use GitHub because technology is growing fast.", why: "Вода (2/5): ни механизма, ни конкретной ситуации." },
      ],
      starters: [
        "In practical terms, this means that recruiters can verify real skills before the interview. For instance, when",
      ],
      hint: "Напиши 2 фразы строго по ТВОЕЙ связке (≥ 20 слов): «In practical terms, this means that [механизм]. For instance, when [конкретный проект/действие], the result is [результат].»",
      model: "In practical terms, this means that hiring managers can verify real problem-solving ability before the first interview. For instance, when a student uploads documented 3D-printed prototypes and test logs to GitHub, the result is an instant advantage over fifty identical resumes.",
      checkRules: [
        { label: "Единая связка «In practical terms, this means that…»", test: (t) => /\bin practical terms\b/i.test(t) },
        { label: "Единый ввод примера «For instance,»", test: (t) => /\bfor instance\b/i.test(t) },
        { label: "Конкретика (code/project/recruiter/github/resume/prototype)", test: (t) => /\b(code|coding|project|recruiter|manager|portfolio|github|interview|resume|cv|prototype|repository|minutes?|fifty|\d+)\b/i.test(t) },
        { label: "Достаточная глубина (≥ 20 слов)", test: (t, w) => w >= 20 },
      ],
    },
    {
      id: "wd-d3-2", track: "disc", stage: "3", type: "choice_write",
      badge: "Этап 3 · Единый Блок 3 (Механизм + Пример: общественный транспорт)",
      question: "Thesis: Dedicated bus lanes persuade commuters to leave private cars at home.",
      context: "Подставь эту тему в ТВОЮ единую связку: «In practical terms, this means that… For instance, when…, the result is…»",
      step1Title: "Шаг 1 · Какой вариант даёт 5/5?",
      choices: [
        { ok: true, text: "In practical terms, this means that predictable arrival times beat traffic jams every morning. For instance, when my city added a dedicated bus lane on the main avenue, the result was that my commute dropped from forty minutes to twenty-two.", why: "5/5! Твоя же связка + точные цифры (40 мин → 22 мин)!" },
        { ok: false, text: "In practical terms, this means that buses are good for the environment and reduce traffic.", why: "Повтор тезиса (2.5/5) без примера и цифр." },
        { ok: false, text: "For instance, people sit on a bus instead of driving a car.", why: "Нет механизма и нет доказательства эффективности." },
      ],
      starters: [
        "In practical terms, this means that commuters save time every rush hour. For instance, when",
      ],
      hint: "Собери 2 фразы по ТВОЕЙ связке (≥ 20 слов) с цифрами (например, 45 → 20 минут)!",
      model: "In practical terms, this means that predictable arrival times matter far more than ticket prices. For instance, when a rapid bus lane cuts a daily commute from forty-five minutes to twenty, the result is that even car owners switch during rush hour.",
      checkRules: [
        { label: "Единая связка «In practical terms»", test: (t) => /\bin practical terms\b/i.test(t) },
        { label: "Единый ввод примера «For instance»", test: (t) => /\bfor instance\b/i.test(t) },
        { label: "Цифра или конкретное время/место", test: (t) => /\b(\d+|twenty|thirty|forty|fifty|ten|fifteen|half|minutes?|hours?|avenue|metro|downtown|rush hour|school|lane)\b/i.test(t) },
        { label: "Достаточная глубина (≥ 20 слов)", test: (t, w) => w >= 20 },
      ],
    },
    {
      id: "wd-d3-3", track: "disc", stage: "3", type: "choice_write",
      badge: "Этап 3 · Единый Блок 3 (Механизм + Пример: учёба с ИИ)",
      question: "Thesis: Using AI as a proofreading coach after writing your own draft accelerates language learning.",
      context: "Подставь свой опыт подготовки к TOEFL в ТВОЮ единую связку Блока 3!",
      step1Title: "Шаг 1 · Какой вариант даёт 5/5?",
      choices: [
        { ok: false, text: "In practical terms, this means that AI tools are smart and students like laptops.", why: "Вода (2/5) — нет механизма обучения." },
        { ok: false, text: "In practical terms, this means that AI writes the whole essay so students get a high grade.", why: "Противоречит тезису («after writing your own draft»)!" },
        { ok: true, text: "In practical terms, this means that learners catch recurring patterns instead of guessing blindly. For instance, when I finish a timed essay myself and review my article slips with AI, the result is far fewer mistakes within a week.", why: "5/5! Чёткий механизм + твой реальный пример + измеримый результат!" },
      ],
      starters: [
        "In practical terms, this means that students spot recurring grammar patterns quickly. For instance, when",
      ],
      hint: "Напиши 2 фразы по ТВОЕЙ связке (≥ 20 слов): «In practical terms, this means that… For instance, when…, the result is…»",
      model: "In practical terms, this means that students fix weak grammar patterns instead of repeating them blindly. For instance, when a student drafts an essay independently and uses an AI coach only to check missing articles, the result is faster improvement within a week.",
      checkRules: [
        { label: "Единая связка «In practical terms»", test: (t) => /\bin practical terms\b/i.test(t) },
        { label: "Единый ввод примера «For instance»", test: (t) => /\bfor instance\b/i.test(t) },
        { label: "Учебная конкретика (draft/essay/grammar/mistake/article/week)", test: (t) => /\b(draft|essay|grammar|mistake|error|article|spelling|homework|math|physics|exam|week|days?)\b/i.test(t) },
        { label: "Достаточная глубина (≥ 20 слов)", test: (t, w) => w >= 20 },
      ],
    },
    {
      id: "wd-d3-4", track: "disc", stage: "3", type: "choice_write",
      badge: "Этап 3 · Единый Блок 3 (Механизм + Пример: плата за пластиковые пакеты)",
      question: "Thesis: Charging a small fee for disposable plastic bags changes shopper behavior faster than awareness campaigns.",
      context: "Подставь эту тему в ТВОЮ единую связку: «In practical terms, this means that… For instance, when…, the result is…»",
      step1Title: "Шаг 1 · Выбери эталон 5/5 строго в ТВОЕЙ схеме:",
      choices: [
        { ok: true, text: "In practical terms, this means that even a small charge creates an immediate reminder at checkout. For instance, when local supermarkets began charging twenty cents per plastic bag, the result was that most shoppers switched to reusable cloth bags within a month.", why: "5/5! Четвёртый раз подряд ровно одна твоя конструкция — с ценой (20 cents) и поведением покупателей!" },
        { ok: false, text: "In practical terms, this means that plastic pollution harms oceans and animals.", why: "Не доказывает, почему плата работает лучше рекламных постеров!" },
        { ok: false, text: "For instance, stores sell bags and customers buy food every day.", why: "Нет аргументации." },
      ],
      starters: [
        "In practical terms, this means that even a twenty-cent charge reminds shoppers immediately. For instance, when",
      ],
      hint: "Напиши 2 фразы по ТВОЕЙ связке (≥ 20 слов) с ценой (15–20 cents) и привычкой покупателей!",
      model: "In practical terms, this means that even a small checkout fee triggers an immediate habit change. For instance, when supermarkets in my neighborhood began charging twenty cents per plastic bag, the result was that almost everyone started bringing a reusable cloth bag within a month.",
      checkRules: [
        { label: "Единая связка «In practical terms»", test: (t) => /\bin practical terms\b/i.test(t) },
        { label: "Единый ввод примера «For instance»", test: (t) => /\bfor instance\b/i.test(t) },
        { label: "Конкретика (cent/fee/checkout/supermarket/reusable/cloth bag)", test: (t) => /\b(cent|cents|dollar|fee|charge|checkout|supermarket|store|shop|reusable|cloth|tote|backpack|month|week|\d+)\b/i.test(t) },
        { label: "Достаточная глубина (≥ 20 слов)", test: (t, w) => w >= 20 },
      ],
    },

    // --- Этап 4: 60-сек Вычитка «Убийцы баллов» (ВСЕ 4 текста строго в твоей единой схеме!) (4) ---
    {
      id: "wd-d4-1", track: "disc", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (твой единый каркас · ошибки из Arno!)",
      question: "Исправь ВСЕ 4 ошибки в тексте ниже за 60 секунд (прямо в поле ввода!):",
      context: "Ищи: тавтологию в старте, «as to», согласование «nobody know» и лишнюю запятую в финале «Therefore, I firmly believe…»!",
      brokenText: "In my view, I believe that asteroids should be protected as to Antarctica, so I strongly agree with David's point about corporate monopolies. Building on that, one crucial factor that has not been mentioned yet is that nobody know how mining could disturb delicate orbits. For instance, uncontrolled dust clouds could damage scientific probes. Therefore, I firmly believe that protecting space as shared commons, is the most effective way forward.",
      model: "In my view, asteroids should be protected like Antarctica, so I strongly agree with David's point about corporate monopolies. Building on that, one crucial factor that has not been mentioned yet is that nobody knows how mining could disturb delicate orbits. For instance, uncontrolled dust clouds could damage scientific probes. Therefore, I firmly believe that protecting space as shared commons is the most effective way forward.",
      bugs: [
        { label: "Убрана тавтология «In my view, I believe»", fixed: (t) => !/\bin my view,?\s+i\s+believe\b/i.test(t) },
        { label: "Исправлено «as to Antarctica» → «like / similar to Antarctica»", fixed: (t) => !/\bas to antarctica\b/i.test(t) && /\b(like|similar to)\s+antarctica\b/i.test(t) },
        { label: "Исправлено «nobody know» → «nobody knows»", fixed: (t) => /\bnobody\s+knows\b/i.test(t) },
        { label: "Убрана лишняя запятая перед «is» в концовке", fixed: (t) => !/commons,\s+is\b/i.test(t) },
      ],
    },
    {
      id: "wd-d4-2", track: "disc", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (твой единый каркас · опечатки и артикли!)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи 2 опечатки (outweight / tht) и 2 пропущенных артикля (the / a)!",
      brokenText: "In my view, personal branding on GitHub is more valuable than a traditional CV, so I strongly agree with Grace's point that long-term benefits outweight the initial effort. Building on tht, one crucial factor that has not been mentioned yet is that ideal solution is to keep both profiles updated. In practical terms, this means that person can showcase real code on GitHub. Therefore, I firmly believe that maintaining an online portfolio is the most effective way forward.",
      model: "In my view, personal branding on GitHub is more valuable than a traditional CV, so I strongly agree with Grace's point that long-term benefits outweigh the initial effort. Building on that, one crucial factor that has not been mentioned yet is that the ideal solution is to keep both profiles updated. In practical terms, this means that a person can showcase real code on GitHub. Therefore, I firmly believe that maintaining an online portfolio is the most effective way forward.",
      bugs: [
        { label: "Исправлено «outweight» → «outweigh»", fixed: (t) => /\boutweigh\b/i.test(t) && !/\boutweight\b/i.test(t) },
        { label: "Исправлено «tht» → «that»", fixed: (t) => !/\btht\b/i.test(t) && /\bbuilding on that\b/i.test(t) },
        { label: "Добавлен артикль «the ideal solution»", fixed: (t) => /\bthe\s+ideal\s+solution\b/i.test(t) },
        { label: "Добавлен артикль «a person / candidates»", fixed: (t) => !/\bthat\s+person\s+can\b/i.test(t) },
      ],
    },
    {
      id: "wd-d4-3", track: "disc", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (твой единый каркас · личный анти-лист Arno!)",
      question: "Найди и исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи: «In my view, I strongly agree» подряд без тезиса, «much more easier», «affectionately» и «bad things»!",
      brokenText: "In my view, I strongly agree with Anna's point about AI tutors making grammar practice much more easier. Building on that, one crucial factor that has not been mentioned yet is that reviewing drafts helps teenagers study more affectionately. In practical terms, copying essays causes bad things for learning, so teachers should require rough drafts. Therefore, I firmly believe that guided AI feedback is the most effective way forward.",
      model: "In my view, guided AI tools make grammar practice much easier, so I strongly agree with Anna's point about faster feedback. Building on that, one crucial factor that has not been mentioned yet is that reviewing drafts helps teenagers study more effectively. In practical terms, copying essays causes serious setbacks for learning, so teachers should require rough drafts. Therefore, I firmly believe that guided AI feedback is the most effective way forward.",
      bugs: [
        { label: "Убрана тавтология «In my view, I strongly agree» подряд", fixed: (t) => !/\bin my view,?\s+i\s+strongly\s+agree\b/i.test(t) },
        { label: "Исправлено «much more easier» → «much easier»", fixed: (t) => !/\bmore\s+easier\b/i.test(t) && /\beasier\b/i.test(t) },
        { label: "Исправлено «affectionately» → «effectively»", fixed: (t) => !/\baffectionately\b/i.test(t) && /\beffectively\b/i.test(t) },
        { label: "Заменено разговорное «bad things» на академическое слово", fixed: (t) => !/\bbad things\b/i.test(t) },
      ],
    },
    {
      id: "wd-d4-4", track: "disc", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (твой единый каркас · опечатки и согласование)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Проверь: «for instanse», маленькую «i», «everyone need» и «firmly believes»!",
      brokenText: "In my view, expanding public buses is smarter than widening highways, so I strongly agree with Elena's point about lower traffic. Building on that, one crucial factor that has not been mentioned yet is that everyone need reliable morning transit. For instanse, when our avenue added a bus lane, i saved twenty minutes daily. Therefore, I firmly believes that dedicated bus lanes are the most effective way forward.",
      model: "In my view, expanding public buses is smarter than widening highways, so I strongly agree with Elena's point about lower traffic. Building on that, one crucial factor that has not been mentioned yet is that everyone needs reliable morning transit. For instance, when our avenue added a bus lane, I saved twenty minutes daily. Therefore, I firmly believe that dedicated bus lanes are the most effective way forward.",
      bugs: [
        { label: "Исправлено «everyone need» → «everyone needs»", fixed: (t) => /\beveryone\s+needs\b/i.test(t) },
        { label: "Исправлено «instanse» → «instance»", fixed: (t) => !/\binstanse\b/i.test(t) && /\binstance\b/i.test(t) },
        { label: "Заглавная «I saved» (не маленькая «i»)", fixed: (t) => !/(^|[^A-Za-z])i\s+saved/.test(t) && /\bI\s+saved\b/.test(t) },
        { label: "Исправлено «I firmly believes» → «I firmly believe»", fixed: (t) => /\bi\s+firmly\s+believe\b/i.test(t) && !/\bi\s+firmly\s+believes\b/i.test(t) },
      ],
    },
  ];

  /* =========================================================================
     ТРЕК 2: WRITE AN EMAIL — ЕДИНАЯ СХЕМА НА 100% ПИСЕМ (16 заданий)
     1) Dear [Name / Team],
     2) Запрос/новость: I am writing to ask whether... / share...
        Проблема/отказ: I am writing to let you know about a brief issue with...
     3) First, I wanted to share one specific detail regarding [тема]: [факт].
     4) In addition, I would like to suggest [идея / 2 времени], as it would [польза].
     5) Could you please let me know whether/when [подлежащее + глагол]?
        (+ If that option does not fit your schedule, I would be happy to adjust to another time.)
     6) Thank you very much for your time and help. I look forward to hearing from you soon.
        Best regards, / Yahor
     ========================================================================= */
  const EMAIL_DRILLS = [
    // --- Этап 1: Единый старт «Dear [Name], + I am writing to…» (позитив vs проблема!) (4) ---
    {
      id: "wd-e1-1", track: "email", stage: "1", type: "choice_write",
      badge: "Этап 1 · Единый старт Email (запрос по позитивной новости — случай из Arno!)",
      question: "Scenario: You just received a summer internship offer at a marketing firm. Email Dr. Miller to ask whether it fulfills your degree's practical experience requirement.",
      context: "Запрос / позитивная новость → берём первую ветку твоей единой схемы: «Dear Dr. Miller, I am writing to ask whether…» (БЕЗ «brief issue / Unfortunately»!).",
      step1Title: "Шаг 1 · Выбери правильный старт строго по ТВОЕЙ схеме (5/5):",
      choices: [
        { ok: false, text: "Dear Dr. Miller,\n\nI am writing to let you know about a brief issue with my practical experience. Unfortunately, I got an internship offer.", why: "Реальная ловушка из Arno! Оффер мечты — НЕ проблема! Для запроса/позитива берём ветку «I am writing to ask whether…»!" },
        { ok: true, text: "Dear Dr. Miller,\n\nI am writing to ask whether a summer internship offer I just received at a local marketing firm can fulfill my major's practical experience requirement.", why: "Идеал 5/5! Ровно твоя схема «Dear [Name], + I am writing to ask whether…» — чистый тон, ноль ошибок!" },
        { ok: false, text: "Hi Miller! I got a job at a marketing farm, can it count for credits?", why: "Фамильярное «Hi Miller!», опечатка «farm» вместо «firm», сломан формат." },
      ],
      starters: [
        "Dear Dr. Miller,\n\nI am writing to ask whether a summer internship offer I recently received at a local marketing firm can",
      ],
      hint: "Напиши старт строго по ТВОЕЙ схеме (≥ 16 слов): «Dear Dr. Miller,» + «I am writing to ask whether…» (БЕЗ «issue / unfortunately / intership / farm»!).",
      model: "Dear Dr. Miller,\n\nI am writing to ask whether a summer internship offer I recently received at a local marketing firm can fulfill my major's practical experience requirement.",
      checkRules: [
        { label: "Единое приветствие «Dear Dr. Miller,»", test: (t) => /dear\s+dr\.?\s*miller,/i.test(t) },
        { label: "Единая ветка запроса «I am writing to ask whether…»", test: (t) => /\bi am writing to ask whether\b/i.test(t) },
        { label: "НЕТ «brief issue / unfortunately» и верные «internship / firm»", test: (t) => !/\b(brief issue|unfortunately|intership|farm)\b/i.test(t) && /\binternship\b/i.test(t) },
        { label: "Полный старт (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },
    {
      id: "wd-e1-2", track: "email", stage: "1", type: "choice_write",
      badge: "Этап 1 · Единый старт Email (реальная проблема в общежитии)",
      question: "Scenario: The heating in your dorm room (Room 215, Oak Hall) has been broken for three days. Email the Housing Office.",
      context: "Здесь РЕАЛЬНАЯ проблема → берём вторую ветку твоей схемы: «Dear Housing Office, I am writing to let you know about a brief issue with…»!",
      step1Title: "Шаг 1 · Выбери лучший старт по ТВОЕЙ единой схеме (5/5):",
      choices: [
        { ok: true, text: "Dear Housing Office,\n\nI am writing to let you know about a brief issue with the heating in Room 215 of Oak Hall, where the radiator has been cold for three days.", why: "5/5! Ровно твоя схема «Dear [Team], + I am writing to let you know about a brief issue with…» + конкретная комната и срок!" },
        { ok: false, text: "Hello, my room is freezing and this is unacceptable! Fix it today.", why: "Грубый тон («Fix it today!») режет балл за Social Conventions!" },
        { ok: false, text: "Dear Housing Office,\n\nI am writing to ask whether my heater is broken for three days.", why: "Странно спрашивать, сломана ли батарея — о поломке сообщаем через «let you know about a brief issue with…»." },
      ],
      starters: [
        "Dear Housing Office,\n\nI am writing to let you know about a brief issue with the heating in",
      ],
      hint: "Напиши старт строго по ТВОЕЙ схеме (≥ 16 слов): «Dear Housing Office,» + «I am writing to let you know about a brief issue with…» + номер комнаты!",
      model: "Dear Housing Office,\n\nI am writing to let you know about a brief issue with the heating in Room 215 of Oak Hall, where the radiator has remained completely cold for three days.",
      checkRules: [
        { label: "Единое приветствие «Dear Housing Office,»", test: (t) => /dear\s+housing\s+(office|team),/i.test(t) },
        { label: "Единая ветка проблемы «I am writing to let you know about a brief issue with…»", test: (t) => /\bi am writing to let you know about a brief issue with\b/i.test(t) },
        { label: "Есть деталь (heating / radiator / room)", test: (t) => /\b(heating|radiator|room|hall|cold|days?)\b/i.test(t) },
        { label: "Полный старт (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },
    {
      id: "wd-e1-3", track: "email", stage: "1", type: "choice_write",
      badge: "Этап 1 · Единый старт Email (вежливый отказ руководителю клуба / другу)",
      question: "Scenario: Anna invited you to volunteer at Saturday's campus music festival, but you have a family gathering out of town. Write a polite decline.",
      context: "Отмена участия = небольшая накладка в расписании → та же ветка «Dear Anna, I am writing to let you know about a brief scheduling issue…»!",
      step1Title: "Шаг 1 · Выбери чистый старт строго по ТВОЕЙ схеме (5/5):",
      choices: [
        { ok: false, text: "Dear Sir or Madam, I formally reject your musical invitation.", why: "Нелепый канцеляризм («Dear Sir or Madam» для Анны + «reject»)." },
        { ok: false, text: "Hi Anna, I can't come Saturday. Bye.", why: "Слишком сухо и грубо — нет благодарности и объяснения." },
        { ok: true, text: "Dear Anna,\n\nThank you for inviting me to Saturday's music festival. I am writing to let you know about a brief scheduling issue, as I have a family gathering out of town that afternoon.", why: "5/5! Та же самая единая фраза «I am writing to let you know about a brief… issue» мягко и вежливо закрыла отказ!" },
      ],
      starters: [
        "Dear Anna,\n\nThank you for inviting me to Saturday's music festival. I am writing to let you know about a brief scheduling issue with",
      ],
      hint: "Напиши старт по ТВОЕЙ схеме (≥ 16 слов): «Dear Anna,» + благодарность + «I am writing to let you know about a brief… issue» + причина (family gathering)!",
      model: "Dear Anna,\n\nThank you for inviting me to Saturday's music festival. I am writing to let you know about a brief scheduling issue, as I have a family gathering out of town and will be unable to attend.",
      checkRules: [
        { label: "Приветствие с запятой «Dear Anna,» (или «Hi Anna,»)", test: (t) => /(dear|hi)\s+anna,/i.test(t) },
        { label: "Единая фраза «I am writing to let you know about a brief…»", test: (t) => /\bi am writing to let you know about a brief\b/i.test(t) },
        { label: "Указана причина (family / town / gathering)", test: (t) => /\b(family|town|gathering|event|trip|unable|attend)\b/i.test(t) },
        { label: "Полный старт (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },
    {
      id: "wd-e1-4", track: "email", stage: "1", type: "choice_write",
      badge: "Этап 1 · Единый старт Email (просьба о переносе квиза по болезни)",
      question: "Scenario: You caught a high fever (with a doctor's note) and will miss Thursday's physics quiz. Email Professor Carter to ask about a makeup quiz.",
      context: "Здесь запрос к профессору → твоя первая ветка «Dear Professor Carter, I am writing to ask whether it would be possible to…»!",
      step1Title: "Шаг 1 · Выбери эталон 5/5 строго в ТВОЕЙ схеме:",
      choices: [
        { ok: true, text: "Dear Professor Carter,\n\nI am writing to ask whether it would be possible to take a makeup physics quiz next week, as I have a high fever and a signed doctor's note.", why: "5/5! Точная формула из твоей шпаргалки «I am writing to ask whether it would be possible to…» + конкретная причина!" },
        { ok: false, text: "Hey Carter, I'm sick so move my quiz to next week please.", why: "Неуважительное «Hey Carter» и приказ «move my quiz»." },
        { ok: false, text: "Dear Professor Carter, I am very excited to share my high fever.", why: "Абсурдный радостный тон для болезни." },
      ],
      starters: [
        "Dear Professor Carter,\n\nI am writing to ask whether it would be possible to reschedule Thursday's physics quiz, as",
      ],
      hint: "Напиши старт строго по ТВОЕЙ схеме (≥ 16 слов): «Dear Professor Carter,» + «I am writing to ask whether it would be possible to…» + причина (fever + doctor's note)!",
      model: "Dear Professor Carter,\n\nI am writing to ask whether it would be possible to reschedule Thursday's physics quiz, as I have a high fever and a signed doctor's note advising rest.",
      checkRules: [
        { label: "Единое приветствие «Dear Professor Carter,»", test: (t) => /dear\s+professor\s+carter,/i.test(t) },
        { label: "Единая формула «I am writing to ask whether it would be possible to…»", test: (t) => /\bi am writing to ask whether it would be possible to\b/i.test(t) },
        { label: "Есть причина (fever / doctor / note)", test: (t) => /\b(fever|doctor|medical|note|ill|sick)\b/i.test(t) },
        { label: "Полный старт (≥ 16 слов)", test: (t, w) => w >= 16 },
      ],
    },

    // --- Этап 2: Все 3 буллета строго через твои Блоки 3–5 EMAIL_TOP8 (4) ---
    {
      id: "wd-e2-1", track: "email", stage: "2", type: "choice_write",
      badge: "Этап 2 · Поймай пропущенный 3-й буллет и закрой ЕДИНОЙ фразой (случай Arno!)",
      question: "Bullets: (1) Describe your marketing internship details, (2) Ask if it fulfills the practical requirement, (3) Request the approval steps and required paperwork.",
      context: "Черновик:\n«Dear Dr. Miller, I am writing to ask whether my summer internship at BrightWave Marketing fulfills our practical experience requirement. First, I wanted to share one specific detail regarding this role: I will work 25 hours per week as a junior analyst. Best regards, Yahor»",
      step1Title: "Шаг 1 · Какой обязательный пункт ПРОПУЩЕН (и срезал балл в Arno)?",
      choices: [
        { ok: false, text: "Пропущено описание стажировки (Буллет #1).", why: "Буллет #1 есть («25 hours per week as a junior analyst at BrightWave»)." },
        { ok: true, text: "Пропущен Буллет #3 — запрос про шаги одобрения и нужные документы (approval steps & paperwork)!", why: "Точно! Закрываем его ТВОЕЙ единой фразой Блока 5: «Could you please let me know…?»!" },
        { ok: false, text: "Пропущен вопрос о зачёте практики (Буллет #2).", why: "Буллет #2 уже закрыт в старте." },
      ],
      starters: [
        "Could you please let me know what approval steps I need to follow and whether",
      ],
      hint: "Допиши Буллет #3 строго ТВОЕЙ единой фразой (≥ 12 слов): «Could you please let me know [шаги одобрения + какие формы/документы нужны]?»",
      model: "Could you please let me know what approval steps I need to follow and whether any specific paperwork or employer forms are required before the deadline?",
      checkRules: [
        { label: "Единая формула «Could you please let me know…»", test: (t) => /\bcould you please let me know\b/i.test(t) },
        { label: "Закрыты шаги / одобрение (steps / process / approval)", test: (t) => /\b(steps?|process|procedure|approval|approve)\b/i.test(t) },
        { label: "Закрыты документы / формы (paperwork / forms / documents)", test: (t) => /\b(paperwork|forms?|documents?|letters?|submit)\b/i.test(t) },
        { label: "Знак «?» в конце и ≥ 12 слов", test: (t, w) => /\?\s*$/.test(t.trim()) && w >= 12 },
      ],
    },
    {
      id: "wd-e2-2", track: "email", stage: "2", type: "choice_write",
      badge: "Этап 2 · Двойной буллет (закрываем «First, I wanted to share…» + «Could you please let me know…»)",
      question: "Bullets: (1) Explain when/where you lost your jacket, (2) Describe two identifying details, (3) Ask about pickup hours AND whether you need your student ID.",
      context: "Черновик:\n«First, I wanted to share one specific detail regarding my jacket: it is a black Nike jacket with white stripes left in Locker Room B on Saturday. Could you please let me know when the lost-and-found desk opens?»",
      step1Title: "Шаг 1 · Какая ПОЛОВИНА Буллета #3 потерялась?",
      choices: [
        { ok: true, text: "Потерялась вторая половина Буллета #3 — вопрос, нужно ли приносить студенческий билет (student ID)!", why: "В точку! Всегда проверяй слово «AND» в буллете и закрывай оба вопроса через «Could you please let me know whether…?»!" },
        { ok: false, text: "Не указан цвет куртки.", why: "Цвет и полосы указаны." },
        { ok: false, text: "Не указано место пропажи.", why: "Указаны Locker Room B и суббота." },
      ],
      starters: [
        "Could you please let me know whether I need to bring my student ID when",
      ],
      hint: "Закрой вторую половину Буллета #3 строго ТВОЕЙ фразой (≥ 11 слов): «Could you please let me know whether [прямой порядок слов + student ID]?»",
      model: "Could you please let me know whether I need to bring my student ID card when I come to pick up the jacket?",
      checkRules: [
        { label: "Единая формула «Could you please let me know whether…»", test: (t) => /\bcould you please let me know whether\b/i.test(t) },
        { label: "Упомянут student ID", test: (t) => /\bstudent\s+id\b|\bid\s+card\b/i.test(t) },
        { label: "Прямой порядок слов (нет «whether do I»)", test: (t) => !/\bwhether\s+(do|does|did)\b/i.test(t) },
        { label: "Знак «?» в конце и ≥ 11 слов", test: (t, w) => /\?\s*$/.test(t.trim()) && w >= 11 },
      ],
    },
    {
      id: "wd-e2-3", track: "email", stage: "2", type: "choice_write",
      badge: "Этап 2 · Конкретика в Буллете #2 через ЕДИНЫЙ Блок 4 («In addition, I would like to suggest…»)",
      question: "Bullets: (1) Explain why you missed the lab briefing, (2) Suggest TWO specific times to make it up, (3) Ask what to bring.",
      context: "Черновик:\n«First, I wanted to share one specific detail regarding Tuesday's briefing: I missed it due to an urgent dentist visit. I would like to attend sometime next week. Could you please let me know what items I need to bring?»",
      step1Title: "Шаг 1 · Почему Буллет #2 здесь даёт только «partial» (и как исправить ТВОЕЙ фразой)?",
      choices: [
        { ok: false, text: "Не указана причина пропуска.", why: "Причина есть (urgent dentist visit)." },
        { ok: false, text: "Нет вопроса про вещи.", why: "Вопрос про вещи есть." },
        { ok: true, text: "«Sometime next week» — вода! Нужно назвать ДВА конкретных дня и часа через твой Блок 4: «In addition, I would like to suggest…, as it would…»!", why: "Точно! Одна и та же конструкция «In addition, I would like to suggest…» идеально подаёт и идеи, и 2 слота времени!" },
      ],
      starters: [
        "In addition, I would like to suggest meeting either on Wednesday at 4:00 PM or on Friday at 2:00 PM, as it would",
      ],
      hint: "Напиши Буллет #2 строго по ТВОЕМУ Блоку 4 (≥ 14 слов): «In addition, I would like to suggest [2 дня и времени], as it would [удобство/польза].»",
      model: "In addition, I would like to suggest rescheduling the briefing for Wednesday at 4:00 PM or Friday at 2:00 PM, as it would allow me to complete the safety test before Monday's lab.",
      checkRules: [
        { label: "Единая формула «In addition, I would like to suggest…»", test: (t) => /\bin addition,\s+i would like to suggest\b/i.test(t) },
        { label: "Названы 2 конкретных дня недели", test: (t) => (t.match(/\b(monday|tuesday|wednesday|thursday|friday|saturday)\b/gi) || []).length >= 2 },
        { label: "Указано время + «as it would»", test: (t) => /\b(\d{1,2}(:\d{2})?\s*(a\.?m\.?|p\.?m\.?)?|morning|afternoon)\b/i.test(t) && /\bas\s+(it|this)\s+would\b/i.test(t) },
        { label: "Полная фраза (≥ 14 слов)", test: (t, w) => w >= 14 },
      ],
    },
    {
      id: "wd-e2-4", track: "email", stage: "2", type: "choice_write",
      badge: "Этап 2 · Конкретное предложение + польза через ЕДИНЫЙ Блок 4",
      question: "Bullets: (1) Praise one aspect of the campus library, (2) Suggest ONE specific improvement and explain how it helps students, (3) Offer to join a feedback meeting.",
      context: "Черновик:\n«First, I wanted to share one specific detail regarding the third-floor reading zone: the quiet atmosphere really helps during finals. I think the library should be better for students.»",
      step1Title: "Шаг 1 · Какой буллет провален и чем его закрыть?",
      choices: [
        { ok: true, text: "Буллет #2 («should be better») — пустая вода! Закрываем ТВОИМ Блоком 4: «In addition, I would like to suggest [конкретное улучшение], as it would [польза].»", why: "Идеально! Блок 4 из твоей шпаргалки закрывает все предложения в Email на 100%!" },
        { ok: false, text: "Буллет #1 — нет похвалы.", why: "Похвала есть (quiet third-floor reading zone)." },
        { ok: false, text: "Нет подписи.", why: "Вопрос про содержание буллета — именно «should be better» не даёт конкретики." },
      ],
      starters: [
        "In addition, I would like to suggest adding extra power outlets on the second floor, as it would",
      ],
      hint: "Напиши Буллет #2 строго по ТВОЕМУ Блоку 4 (≥ 15 слов): «In addition, I would like to suggest [розетки / часы до 22:00 / лампы], as it would [конкретная польза].»",
      model: "In addition, I would like to suggest adding extra power outlets and desk lamps on the second floor, as it would allow more students to study comfortably on their laptops during exam week.",
      checkRules: [
        { label: "Единая формула «In addition, I would like to suggest…»", test: (t) => /\bin addition,\s+i would like to suggest\b/i.test(t) },
        { label: "Конкретная деталь (hours/outlets/rooms/lamps/wifi/desks)", test: (t) => /\b(hours?|outlets?|charg|rooms?|lamps?|light|wifi|desks?|computers?|booths?|10|9|evening)\b/i.test(t) },
        { label: "Связка пользы «as it would» (или «as this would»)", test: (t) => /\bas\s+(it|this)\s+would\b/i.test(t) },
        { label: "Полная фраза (≥ 15 слов)", test: (t, w) => w >= 15 },
      ],
    },

    // --- Этап 3: Единый Блок 5–8 (Косвенный вопрос + Гибкость + Финал) (4) ---
    {
      id: "wd-e3-1", track: "email", stage: "3", type: "choice_write",
      badge: "Этап 3 · Единый Блок 5 («Could you please let me know…?» · часы и чек)",
      question: "Склей два прямых вопроса в ТВОЙ единый Блок 5: «When does the pickup desk open? Do I need a receipt?»",
      context: "Правило ETS: после «Could you please let me know + when/whether» ВСЕГДА прямой порядок слов (БЕЗ does/do) + знак «?» в конце!",
      step1Title: "Шаг 1 · Выбери грамматический идеал строго в ТВОЕЙ формуле (5/5):",
      choices: [
        { ok: false, text: "Could you please let me know when does the pickup desk open and do I need a receipt?", why: "Ошибка порядка слов! Внутри косвенного вопроса НЕЛЬЗЯ писать «does / do» — только «when the pickup desk opens and whether I need»!" },
        { ok: true, text: "Could you please let me know when the pickup desk opens and whether I need to bring my receipt?", why: "Безупречно (5/5)! Ровно твоя формула Блока 5, прямой порядок слов и знак «?» в конце!" },
        { ok: false, text: "Tell me when the pickup desk opens and if I need a receipt.", why: "Грубый приказ «Tell me» режет Register." },
      ],
      starters: [
        "Could you please let me know when the pickup desk opens and whether",
      ],
      hint: "Напиши вопрос строго по ТВОЕМУ Блоку 5: «Could you please let me know when… and whether…?» (БЕЗ «does/do» + знак «?» в конце!).",
      model: "Could you please let me know when the pickup desk opens tomorrow and whether I need to bring my original receipt?",
      checkRules: [
        { label: "Единая формула «Could you please let me know…»", test: (t) => /\bcould you please let me know\b/i.test(t) },
        { label: "Прямой порядок слов (нет «when does / whether do»)", test: (t) => !/\b(when|where|whether|if)\s+(do|does|did)\b/i.test(t) },
        { label: "Есть «whether» и «receipt»", test: (t) => /\bwhether\b/i.test(t) && /\breceipt\b/i.test(t) },
        { label: "Знак «?» в конце вопроса", test: (t) => /\?\s*$/.test(t.trim()) },
      ],
    },
    {
      id: "wd-e3-2", track: "email", stage: "3", type: "choice_write",
      badge: "Этап 3 · Единый Блок 5 («Could you please let me know…?» · цена и место)",
      question: "Подставь в ТВОЙ единый Блок 5: «How much does the workshop cost? Where is it located?»",
      context: "Та же самая формула «Could you please let me know…»! Следи за «costs» и «it is located» (БЕЗ does / is it)!",
      step1Title: "Шаг 1 · Выбери идеал 5/5:",
      choices: [
        { ok: true, text: "Could you please let me know how much the workshop costs and where it is located?", why: "5/5! Точная твоя формула Блока 5 + чистый прямой порядок («the workshop costs», «it is located»)!" },
        { ok: false, text: "Could you please let me know how much does the workshop cost and where is it located?", why: "Две инверсии («does… cost» и «is it») внутри косвенного вопроса!" },
        { ok: false, text: "How much the workshop costs and where it is located?", why: "Без «Could you please let me know» получился обрывок." },
      ],
      starters: [
        "Could you please let me know how much the workshop costs and where",
      ],
      hint: "Напиши строго по ТВОЕМУ Блоку 5: «Could you please let me know how much… costs and where it is located/held?»",
      model: "Could you please let me know how much the workshop costs for students and where it is located?",
      checkRules: [
        { label: "Единая формула «Could you please let me know…»", test: (t) => /\bcould you please let me know\b/i.test(t) },
        { label: "НЕТ инверсии («does… cost» / «where is it»)", test: (t) => !/\bhow much\s+does\b|\bwhere\s+is\s+it\b/i.test(t) },
        { label: "Упомянуты стоимость (costs/fee) и место (where/located/held)", test: (t) => /\b(cost|costs|fee|price)\b/i.test(t) && /\b(where|room|building|located|held)\b/i.test(t) },
        { label: "Знак «?» в конце", test: (t) => /\?\s*$/.test(t.trim()) },
      ],
    },
    {
      id: "wd-e3-3", track: "email", stage: "3", type: "choice_write",
      badge: "Этап 3 · Единый Блок 5 + Блок 6 (Вопрос + Гибкость расписания)",
      question: "Спроси, подходит ли четверг в 15:00, и добавь ТВОЙ единый Блок 6 про гибкость, если время не подходит.",
      context: "Ровно две фразы из твоей шпаргалки: «Could you please let me know whether Thursday at 3:00 PM works for you? If that option does not fit your schedule, I would be happy to adjust to another time.»",
      step1Title: "Шаг 1 · Какая связка 100% верна по грамматике и стилю (5/5)?",
      choices: [
        { ok: false, text: "If that option will not fit your schedule, I can come other day.", why: "После «If» НЕ ставим «will»! И нужен артикль «another day»." },
        { ok: false, text: "I want to meet on Thursday at 3:00 PM. Let me know.", why: "Слишком резко («I want to…»)." },
        { ok: true, text: "Could you please let me know whether Thursday at 3:00 PM works for you? If that option does not fit your schedule, I would be happy to adjust to another time.", why: "Эталон 5/5 слово в слово из твоей шпаргалки EMAIL_TOP8 (Блок 5 + Блок 6)!" },
      ],
      starters: [
        "Could you please let me know whether Thursday at 3:00 PM works for you? If that option does not fit your schedule, I would be happy to adjust to",
      ],
      hint: "Напиши связку Блок 5 + Блок 6 (≥ 18 слов): «Could you please let me know whether Thursday…?» + «If that option does not fit your schedule, I would be happy to adjust…» (БЕЗ «if ... will»!).",
      model: "Could you please let me know whether Thursday at 3:00 PM works for you? If that option does not fit your schedule, I would be happy to adjust to another time.",
      checkRules: [
        { label: "Единый Блок 5 «Could you please let me know whether…»", test: (t) => /\bcould you please let me know whether\b/i.test(t) },
        { label: "Упомянут четверг (Thursday)", test: (t) => /\bthursday\b/i.test(t) },
        { label: "Единый Блок 6 «If that option does not fit…» (БЕЗ will!)", test: (t) => /\bif\b/i.test(t) && !/\bif\b[^.!?]{0,40}\bwill\b/i.test(t) && /\badjust|another\b/i.test(t) },
        { label: "Полная связка (≥ 18 слов)", test: (t, w) => w >= 18 },
      ],
    },
    {
      id: "wd-e3-4", track: "email", stage: "3", type: "choice_write",
      badge: "Этап 3 · Единый Блок 7 + Блок 8 (Финал и подпись на 100% писем)",
      question: "Набери дословно ТВОЙ единый финал и подпись из шпаргалки EMAIL_TOP8.",
      context: "Главная ловушка ETS: «I look forward to HEARING» (-ing!), а НЕ «to hear»! И запятая после «Best regards,»!",
      step1Title: "Шаг 1 · Выбери безошибочный единый финал (5/5):",
      choices: [
        { ok: false, text: "Thanks for help. I look forward to hear from you soon. Best regards Yahor.", why: "3 ошибки: «to hear» (нужно «hearing»!), нет запятой после «Best regards,», имя в той же строке." },
        { ok: true, text: "Thank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor", why: "Твой золотой финал на 100% писем TOEFL! Выучил один раз — и закрываешь любое письмо за 6 секунд!" },
        { ok: false, text: "Therefore, I firmly believe that you will reply soon. Goodbye.", why: "Это финал из Academic Discussion — в Email пишем «Thank you very much… Best regards, Yahor»!" },
      ],
      starters: [
        "Thank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      ],
      hint: "Набери вручную ТВОЙ единый финал без единой опечатки: «Thank you very much for your time and help. I look forward to hearing from you soon.» + «Best regards,» + «Yahor»!",
      model: "Thank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      checkRules: [
        { label: "Единая благодарность «Thank you very much for your time and help.»", test: (t) => /\bthank you very much for your time\b/i.test(t) },
        { label: "Верный герундий «look forward to hearing» (НЕ «to hear»!)", test: (t) => /\blook forward to hearing\b/i.test(t) && !/\bto hear\b/i.test(t) },
        { label: "Запятая после «Best regards,»", test: (t) => /\bbest regards,/i.test(t) },
        { label: "Есть имя в подписи (Yahor)", test: (t) => /\b(yahor|egor)\b/i.test(t) },
      ],
    },

    // --- Этап 4: 60-сек Вычитка опечаток Email (ВСЕ 4 письма строго в твоей единой схеме EMAIL_TOP8!) (4) ---
    {
      id: "wd-e4-1", track: "email", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (твой каркас EMAIL_TOP8 · ошибки из Arno!)",
      question: "Исправь ВСЕ 4 опечатки в этом письме за 60 секунд:",
      context: "Ищи: intership, marketing farm, if was, find oud!",
      brokenText: "Dear Dr. Miller,\n\nI am writing to ask whether a summer intership offer at a local marketing farm fulfills my major's requirement. First, I wanted to share one specific detail regarding this role: if was my dream offer for 25 hours per week. Could you please let me know how I can find oud what forms to submit?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      model: "Dear Dr. Miller,\n\nI am writing to ask whether a summer internship offer at a local marketing firm fulfills my major's requirement. First, I wanted to share one specific detail regarding this role: it was my dream offer for 25 hours per week. Could you please let me know how I can find out what forms to submit?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      bugs: [
        { label: "Исправлено «intership» → «internship»", fixed: (t) => /\binternship\b/i.test(t) && !/\bintership\b/i.test(t) },
        { label: "Исправлено «marketing farm» → «marketing firm»", fixed: (t) => /\bmarketing\s+firm\b/i.test(t) && !/\bfarm\b/i.test(t) },
        { label: "Исправлено «if was» → «it was»", fixed: (t) => /\bit\s+was\b/i.test(t) && !/\bif\s+was\b/i.test(t) },
        { label: "Исправлено «find oud» → «find out»", fixed: (t) => /\bfind\s+out\b/i.test(t) && !/\bfind\s+oud\b/i.test(t) },
      ],
    },
    {
      id: "wd-e4-2", track: "email", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (твой каркас · пунктуация и косвенный вопрос)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи: отсутствие запятой после приветствия, «when does ... open», «to hear», отсутствие запятой после «Best regards»!",
      brokenText: "Dear Sports Manager\n\nI am writing to let you know about a brief issue with my lost backpack. First, I wanted to share one specific detail regarding the bag: I left my blue backpack in Locker Room B on Friday. Could you please let me know when does the lost-and-found desk open tomorrow?\n\nThank you very much for your time and help. I look forward to hear from you soon.\n\nBest regards\nYahor",
      model: "Dear Sports Manager,\n\nI am writing to let you know about a brief issue with my lost backpack. First, I wanted to share one specific detail regarding the bag: I left my blue backpack in Locker Room B on Friday. Could you please let me know when the lost-and-found desk opens tomorrow?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      bugs: [
        { label: "Запятая после «Dear Sports Manager,»", fixed: (t) => /dear\s+sports\s+manager,/i.test(t) },
        { label: "Прямой порядок «when the lost-and-found desk opens»", fixed: (t) => !/\bwhen\s+does\b/i.test(t) && /\bdesk\s+opens\b/i.test(t) },
        { label: "Исправлено «to hear» → «to hearing»", fixed: (t) => /\bto\s+hearing\b/i.test(t) && !/\bto\s+hear\b/i.test(t) },
        { label: "Запятая после «Best regards,»", fixed: (t) => /\bbest\s+regards,/i.test(t) },
      ],
    },
    {
      id: "wd-e4-3", track: "email", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (твой каркас · опечатки под таймером)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи: «wrining», «wheter», «availible», «If that option will not fit»!",
      brokenText: "Dear Professor Brooks,\n\nI am wrining to ask wheter it would be possible to take the lab safety test on Wednesday at 4:00 PM. First, I wanted to share one specific detail regarding my schedule: I am availible all afternoon. If that option will not fit your schedule, I would be happy to adjust to another time.\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      model: "Dear Professor Brooks,\n\nI am writing to ask whether it would be possible to take the lab safety test on Wednesday at 4:00 PM. First, I wanted to share one specific detail regarding my schedule: I am available all afternoon. If that option does not fit your schedule, I would be happy to adjust to another time.\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      bugs: [
        { label: "Исправлено «wrining» → «writing»", fixed: (t) => /\bwriting\b/i.test(t) && !/\bwrining\b/i.test(t) },
        { label: "Исправлено «wheter» → «whether»", fixed: (t) => /\bwhether\b/i.test(t) && !/\bwheter\b/i.test(t) },
        { label: "Исправлено «availible» → «available»", fixed: (t) => /\bavailable\b/i.test(t) && !/\bavailible\b/i.test(t) },
        { label: "Убрано «will» после «If» («If that option does not fit»)", fixed: (t) => !/\bif\s+that\s+option\s+will\s+not\b/i.test(t) && /\bdoes\s+not\s+fit\b/i.test(t) },
      ],
    },
    {
      id: "wd-e4-4", track: "email", stage: "4", type: "proofread",
      badge: "Этап 4 · 60-сек Вычитка (твой каркас · тон, согласование и знак «?»)",
      question: "Исправь ВСЕ 4 ошибки за 60 секунд:",
      context: "Ищи: неуместное «Unfortunately», маленькую «i», «our group do not», потерянный знак «?»!",
      brokenText: "Dear Club Coordinator,\n\nUnfortunately, i am writing to ask whether our debate team can book Room 204 after winning first place. First, I wanted to share one specific detail regarding our setup: our group do not have a projector. Could you please let me know whether we can borrow one for Friday.\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      model: "Dear Club Coordinator,\n\nI am writing to ask whether our debate team can book Room 204 after winning first place. First, I wanted to share one specific detail regarding our setup: our group does not have a projector. Could you please let me know whether we can borrow one for Friday?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor",
      bugs: [
        { label: "Убрано неуместное «Unfortunately» из позитивного письма", fixed: (t) => !/\bunfortunately\b/i.test(t) },
        { label: "Заглавная «I am writing»", fixed: (t) => !/(^|[^A-Za-z])i\s+am\s+writing/.test(t) && /\bI\s+am\s+writing\b/.test(t) },
        { label: "Исправлено «our group do not» → «our group does not»", fixed: (t) => /\bour\s+group\s+does\s+not\b/i.test(t) },
        { label: "Знак «?» в конце вопроса про проектор", fixed: (t) => /friday\?/i.test(t) },
      ],
    },
  ];

  /* =====================================================================
     ТРЕК 3: CAN vs COULD (12 боевых задач TOEFL: Email, Discussion, Interview)
     ===================================================================== */
  const CAN_COULD_DRILLS = [
    {
      id: "wd-cc-1", track: "can_could", stage: "1", type: "quiz",
      badge: "Can vs Could · 1/12 · Вежливая просьба профессору (твой пример!)",
      question: "Как правильно и вежливо спросить профессора: «Сможете ли вы поделиться своим жизненным опытом в термодинамике с нашим классом?»",
      context: "Обращение к преподавателю в официальном Email (TOEFL Write an Email).",
      step1Title: "Выбери лучший вариант для TOEFL 4.5–5.0:",
      choices: [
        { text: "Could you share your experience in thermodynamics with our class?", ok: true, why: "Идеально! Could you + глагол (share) — золотой стандарт вежливой просьбы профессору. И опыт (experience) здесь существительное, а глагол — share (поделиться)." },
        { text: "Can you experience in thermodynamics with our class?", ok: false, why: "Две ошибки: 1) после Can/Could нужен глагол действия (share), а experience как глагол значит «испытать на себе»; 2) Can звучит слишком разговорно для профессора." },
        { text: "Could you to share your experience in thermodynamics with our class?", ok: false, why: "После модальных глаголов can / could частица to НИКОГДА не ставится! Правильно: Could you share..." },
      ],
    },
    {
      id: "wd-cc-2", track: "can_could", stage: "1", type: "quiz",
      badge: "Can vs Could · 2/12 · Согласование после «I wanted to ask» (из твоего письма!)",
      question: "Закончи фразу в письме профессору: «First, I wanted to ask whether you ___ share extra practice problems.»",
      context: "Когда старт в прошедшем вежливом времени (I wanted to ask / I was wondering), модальный глагол тоже сдвигается в вежливую форму.",
      step1Title: "Что поставить в пропуск?",
      choices: [
        { text: "could", ok: true, why: "Точно! После «I wanted to ask whether...» нужен could — одновременно и грамматическое согласование времён, и вежливый тон для Email." },
        { text: "can", ok: false, why: "Не грубая ошибка, но после прошедшего «I wanted to ask» и в письме профессору гораздо точнее и выше по регистру именно «could»." },
        { text: "can to", ok: false, why: "После can/could никогда не ставится to." },
      ],
    },
    {
      id: "wd-cc-3", track: "can_could", stage: "1", type: "quiz",
      badge: "Can vs Could · 3/12 · Финальный вопрос в Email",
      question: "Ты пишешь координатору лаборатории, чтобы уточнить, подойдёт ли время завтра в 17:00. Какой вариант даёт 5/5 за регистр?",
      context: "В TOEFL Email оценивается тон (formal / polite register) и пунктуация.",
      step1Title: "Выбери идеальную строку:",
      choices: [
        { text: "Could you please let me know whether tomorrow at 5:00 p.m. works for you?", ok: true, why: "Безупречно! Could you please let me know whether... + прямой порядок слов + знак «?» в конце." },
        { text: "Can you tell me if tomorrow at 5:00 p.m. works for you.", ok: false, why: "Два минуса: 1) Can you tell me — резковато для официального письма; 2) в конце стоит точка вместо «?»." },
        { text: "Could you please let me know does tomorrow at 5:00 p.m. work for you?", ok: false, why: "В косвенном вопросе после let me know нужен прямой порядок слов без does: whether tomorrow ... works." },
      ],
    },
    {
      id: "wd-cc-4", track: "can_could", stage: "1", type: "quiz",
      badge: "Can vs Could · 4/12 · Вопрос про ассистента (TA) — без обрубка!",
      question: "Ты хочешь вежливо добавить в Email: «Кроме того, сможет ли ассистент (TA) ответить на пару вопросов?»",
      context: "Ловушка из сегодняшнего письма: после «In addition,» обязательно нужно полное главное предложение!",
      step1Title: "Выбери грамматически полное предложение:",
      choices: [
        { text: "In addition, could you let me know if a TA could answer a few questions?", ok: true, why: "Отлично! Полное главное предложение (could you let me know) + косвенный вопрос (if a TA could answer...)." },
        { text: "In addition, if a TA might be able to answer a few questions?", ok: false, why: "Это фрагмент (обрубок): после «In addition,» сразу идёт придаточное с if без главного предложения!" },
        { text: "In addition, can a TA to answer a few questions?", ok: false, why: "Лишнее to после can + разговорный тон." },
      ],
    },
    {
      id: "wd-cc-5", track: "can_could", stage: "2", type: "quiz",
      badge: "Can vs Could · 5/12 · Реальная возможность СЕЙЧАС → CAN!",
      question: "Ты пишешь в Email о факте расписания вашей группы: «Наша группа из 5 студентов может встретиться завтра в 17:00 в аудитории 204.»",
      context: "Здесь НЕ просьба и НЕ гипотеза «если бы» — а реальный факт вашей готовности прямо сейчас.",
      step1Title: "Что точнее: can или could?",
      choices: [
        { text: "Our group of five students can meet tomorrow at 5:00 p.m. in Room 204.", ok: true, why: "Верно! Реальная способность/готовность сейчас или по факту расписания → CAN." },
        { text: "Our group of five students could meet yesterday at 5:00 p.m.", ok: false, why: "Смешано вчерашнее время с будущей встречей." },
        { text: "Our group of five students cans meet tomorrow at 5:00 p.m.", ok: false, why: "Модальные глаголы НИКОГДА не получают окончание -s (никаких cans / coulds!)." },
      ],
    },
    {
      id: "wd-cc-6", track: "can_could", stage: "2", type: "quiz",
      badge: "Can vs Could · 6/12 · Мягкое предложение варианта в Email → COULD!",
      question: "Ты мягко предлагаешь запасной вариант времени: «Если четверг не подходит, мы могли бы перенести встречу на пятницу в 15:00.»",
      context: "Предложение идеи без давления («мы могли бы…») — классический случай для COULD.",
      step1Title: "Выбери естественную фразу:",
      choices: [
        { text: "If Thursday does not work, we could move the session to Friday at 3:00 p.m.", ok: true, why: "Идеально! Could для мягкого предложения («мы могли бы перенести») звучит вежливо и естественно." },
        { text: "If Thursday will not work, we can moving the session to Friday.", ok: false, why: "Две ошибки: после if не ставим will, а после can нужен инфинитив move (без -ing)." },
        { text: "If Thursday does not work, we could moved the session to Friday.", ok: false, why: "После could всегда базовая форма глагола (move), а не V2/V3 (moved)!" },
      ],
    },
    {
      id: "wd-cc-7", track: "can_could", stage: "2", type: "quiz",
      badge: "Can vs Could · 7/12 · Общее правило / факт на кампусе → CAN!",
      question: "Объявление в библиотеке (Listen & Repeat / Daily Life): «Студенты могут бесплатно брать ноутбуки на стойке на два часа.»",
      context: "Постоянное действующее правило/право в настоящем времени.",
      step1Title: "Какой вариант звучит как настоящий ETS?",
      choices: [
        { text: "Students can borrow laptops from the front desk for two hours.", ok: true, why: "Точно! Постоянное правило/разрешение сейчас → CAN." },
        { text: "Students could borrowing laptops from the front desk for two hours.", ok: false, why: "После could нельзя ставить -ing (borrowing), плюс для действующего правила нужен can." },
        { text: "Students can to borrow laptops from the front desk for two hours.", ok: false, why: "Лишнее to после can!" },
      ],
    },
    {
      id: "wd-cc-8", track: "can_could", stage: "2", type: "quiz",
      badge: "Can vs Could · 8/12 · Просьба близкому другу → CAN (нормально!)",
      question: "В TOEFL Email ты пишешь СВОЕМУ ДРУГУ (не профессору!): «Можешь захватить мои конспекты по физике завтра?»",
      context: "С другом/одногруппником разговорный «Can you...» полностью уместен (хотя «Could you...» тоже работает).",
      step1Title: "Выбери живую фразу для друга:",
      choices: [
        { text: "Can you bring my physics notes to class tomorrow?", ok: true, why: "Да! В неформальном письме другу Can you + глагол звучит живо и естественно." },
        { text: "Can you to bring my physics notes tomorrow?", ok: false, why: "После can никогда не ставится to." },
        { text: "Do you can bring my physics notes tomorrow?", ok: false, why: "С модальными can/could НИКОГДА не используется вспомогательный do/does! Вопрос строится напрямую: Can you...?" },
      ],
    },
    {
      id: "wd-cc-9", track: "can_could", stage: "3", type: "quiz",
      badge: "Can vs Could · 9/12 · Гипотеза в Academic Discussion → COULD!",
      question: "В Academic Discussion ты пишешь про возможный эффект реформы: «Бесплатный общественный транспорт мог бы сократить пробки на 20%.»",
      context: "Когда речь о гипотетическом результате («могло бы помочь / могло бы снизить»), в академическом письме нужен COULD (мягче и точнее, чем категоричное can).",
      step1Title: "Выбери сильный академический вариант (4.5–5.0):",
      choices: [
        { text: "Free public transit could reduce city traffic by twenty percent.", ok: true, why: "Блестяще! Could показывает взвешенную академическую гипотезу («могло бы снизить»), что очень ценят проверяющие TOEFL Discussion." },
        { text: "Free public transit could reduces city traffic by twenty percent.", ok: false, why: "После could глагол всегда в базовой форме: reduce (без -s!)." },
        { text: "Free public transit can reduced city traffic by twenty percent.", ok: false, why: "После can нельзя ставить -ed (reduced)." },
      ],
    },
    {
      id: "wd-cc-10", track: "can_could", stage: "3", type: "quiz",
      badge: "Can vs Could · 10/12 · Способность В ПРОШЛОМ (Take an Interview) → COULD!",
      question: "В Take an Interview ты рассказываешь о своём опыте: «Два года назад я с трудом мог говорить по-английски 30 секунд.»",
      context: "Общая способность (или неспособность) в прошлом → COULD / COULD NOT (couldn't).",
      step1Title: "Как сказать правильно?",
      choices: [
        { text: "Two years ago, I could barely speak English for thirty seconds.", ok: true, why: "Верно! Общая способность в прошлом («мог / не мог») — это всегда COULD." },
        { text: "Two years ago, I can barely speak English for thirty seconds.", ok: false, why: "Can относится только к настоящему — с «Two years ago» нужен прошедший could!" },
        { text: "Two years ago, I could barely spoke English for thirty seconds.", ok: false, why: "После could глагол стоит в начальной форме (speak), не spoke!" },
      ],
    },
    {
      id: "wd-cc-11", track: "can_could", stage: "3", type: "quiz",
      badge: "Can vs Could · 11/12 · Second Conditional (Interview / Discussion) → COULD!",
      question: "В Take an Interview: «Если бы у студентов было меньше домашних заданий, они могли бы уделять больше времени реальным проектам.»",
      context: "Второе условное (If + Past Simple, ... could/would + V1) — одна из 6 золотых конструкций на 4.5–5.0!",
      step1Title: "Выбери верную пару:",
      choices: [
        { text: "If students had less homework, they could spend more time on real projects.", ok: true, why: "Точно! После «If + Past Simple (had)» во второй части нужен «could + V1 (could spend)», а НЕ can!" },
        { text: "If students had less homework, they can spend more time on real projects.", ok: false, why: "Нарушено согласование Second Conditional: с «had» (гипотеза) нельзя ставить «can», нужен «could»." },
        { text: "If students have less homework, they could spent more time on real projects.", ok: false, why: "После could никогда не ставится V2 (spent) — только базовая форма spend." },
      ],
    },
    {
      id: "wd-cc-12", track: "can_could", stage: "3", type: "quiz",
      badge: "Can vs Could · 12/12 · Однократный успех в прошлом (продвинутая ловушка!)",
      question: "В Interview ты рассказываешь о конкретном разовом случае на прошлой неделе: «Вчера автобус сломался, но я всё-таки сумел добраться до экзамена вовремя.»",
      context: "В отрицании «не смог» подходит couldn't, но для КОНКРЕТНОГО разового успеха в прошлом («сумел один раз преодолеть трудность») носители говорят «was able to / managed to», а не просто «could».",
      step1Title: "Выбери самый естественный вариант:",
      choices: [
        { text: "Yesterday the bus broke down, but I was still able to reach the exam on time.", ok: true, why: "Высший пилотаж! Разовое достижение в прошлом («сумел несмотря на поломку») → was able to / managed to." },
        { text: "Yesterday the bus broke down, but I can still reach the exam on time.", ok: false, why: "Yesterday — прошлое, can здесь грамматически неверен." },
        { text: "Yesterday the bus broke down, but I did could reach the exam on time.", ok: false, why: "С модальным could никогда не ставится did!" },
      ],
    },
  ];

  /* =====================================================================
     ТРЕК 4: 🎯 EMAIL SLOTS — Вставь 6 золотых фраз в живой Email на 5/5 (8 × 3 слота)
     Точный аналог тренажёра Slots из Take an Interview — впечатывает универсальные фразы в руку!
     ===================================================================== */
  const EMAIL_SLOTS_DRILLS = [
    {
      id: "wd-es-1", track: "email_slots", stage: "1", type: "slots",
      badge: "Email Slots · 1/8 · Профессору (учебная группа перед экзаменом)",
      scenario: "Кому: Professor Patel · Тема: Study group before finals (просим практикум + вопрос про TA)",
      parts: [
        "Dear Professor Patel,\n\n",
        " to organize a small study group review session tomorrow at 5:00 p.m.\n\n",
        " five students from our section plan to review Chapters 4 and 5 together in Library Room 204. ",
        " a teaching assistant could also stop by for fifteen minutes to answer a few thermodynamics questions?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
      ],
      slots: [
        {
          label: "1. Старт запроса",
          options: [
            { text: "I am writing to ask whether it would be possible", ok: true, why: "Идеально! Золотая фраза №1 для любого запроса профессору — вежливо, без «ask about whether»." },
            { text: "I am writing to ask about whether it would be possible", ok: false, why: "Ловушка из твоего письма! После «ask» предлог «about» перед «whether» не ставится." },
            { text: "I write you to ask can we", ok: false, why: "Разговорный стиль + неправильный порядок слов (нужно I am writing to ask whether…)." },
          ],
        },
        {
          label: "2. Первый факт (деталь)",
          options: [
            { text: "First, I wanted to mention that", ok: true, why: "Золотая фраза №2! Просто, естественно и сразу вводит конкретную деталь (5 студентов, главы 4–5, аудитория 204)." },
            { text: "First, unfortunately I have an issue because", ok: false, why: "Ловушка тона: учебная группа — это не проблема, слово «unfortunately / issue» здесь неуместно." },
            { text: "First, I want to saying that", ok: false, why: "После want to всегда инфинитив (say / mention), без -ing!" },
          ],
        },
        {
          label: "3. Вежливый вопрос про TA",
          options: [
            { text: "Could you please let me know whether", ok: true, why: "Золотая фраза №5! Полное главное предложение + косвенный вопрос — никаких обрубков!" },
            { text: "In addition, if", ok: false, why: "Ловушка из вчерашнего письма: после «In addition,» идёт обрубок с if без главного глагола!" },
            { text: "Can you tell me does", ok: false, why: "Can резковато для профессора, плюс does ломает прямой порядок слов в косвенном вопросе." },
          ],
        },
      ],
    },
    {
      id: "wd-es-2", track: "email_slots", stage: "1", type: "slots",
      badge: "Email Slots · 2/8 · Координатору (зачёт стажировки — классический TOEFL!)",
      scenario: "Кому: Internship Coordinator · Тема: Academic credit for my summer marketing internship",
      parts: [
        "Dear Internship Coordinator,\n\n",
        " my current position can count toward my degree internship credit.\n\n",
        " I have been working as a marketing assistant at BrightWave Media since last September, and I work 20 hours per week preparing campaign reports. ",
        " what supervisor forms I need to submit and what the final deadline is?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
      ],
      slots: [
        {
          label: "1. Старт запроса",
          options: [
            { text: "I am writing to ask whether", ok: true, why: "Золотая фраза №1 — коротко, вежливо и сразу по делу!" },
            { text: "I am writing to ask that", ok: false, why: "Для вопроса «можно ли / зачтут ли» нужен «whether / if», а не «that»." },
            { text: "Hello, I want to know can", ok: false, why: "Слишком неформально + сломан порядок слов." },
          ],
        },
        {
          label: "2. Конкретная деталь о работе",
          options: [
            { text: "First, I wanted to mention that", ok: true, why: "Точно! После этой фразы идеально ложится и Present Perfect Continuous, и Past Simple." },
            { text: "First, I am very sorry to inform you that", ok: false, why: "Тон извинения не подходит — ты рассказываешь о хорошей работе!" },
            { text: "First, because", ok: false, why: "После «First,» не начинай с «because» без главной части предложения." },
          ],
        },
        {
          label: "3. Вопрос о документах и сроке",
          options: [
            { text: "In addition, could you please let me know", ok: true, why: "Идеальная связка №4+5! Прямой порядок слов после «let me know what ... is»." },
            { text: "In addition, please tell me what is the final deadline", ok: false, why: "В косвенном вопросе глагол «is» уходит в конец (what the final deadline is), плюс «could you» вежливее." },
            { text: "In addition, what forms I need", ok: false, why: "Нет главного вопроса (нужно could you let me know what forms…)." },
          ],
        },
      ],
    },
    {
      id: "wd-es-3", track: "email_slots", stage: "1", type: "slots",
      badge: "Email Slots · 3/8 · Менеджеру общежития (проблема с отоплением)",
      scenario: "Кому: Dormitory Manager · Тема: Heating issue in Room 215 (проблема + время визита мастера)",
      parts: [
        "Dear Dormitory Manager,\n\n",
        " the heater in Room 215 of Oak Hall has stayed completely cold since Monday night.\n\n",
        " the room temperature drops below 14 degrees every evening, which makes it difficult to study. ",
        " sending a technician on Wednesday after 3:00 p.m., when I will be in my room to open the door. If that does not work for you, I would be happy to adjust to another time.\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
      ],
      slots: [
        {
          label: "1. Старт о проблеме",
          options: [
            { text: "I am writing to let you know that", ok: true, why: "Золотая фраза №1Б! Идеальна, когда сообщаешь о проблеме, поломке или переносе." },
            { text: "I am writing to ask whether", ok: false, why: "Ты не спрашиваешь, холодная ли батарея — ты сообщаешь факт («let you know that»)." },
            { text: "I am writing because of", ok: false, why: "После «because of» нужно существительное, а дальше идёт целое предложение с подлежащим и глаголом." },
          ],
        },
        {
          label: "2. Деталь (цифра + эффект)",
          options: [
            { text: "First, I wanted to mention that", ok: true, why: "Чётко вводит конкретную цифру (14 degrees) и реальное последствие." },
            { text: "First, I demand you fix it because", ok: false, why: "Слово «demand» звучит грубо — в TOEFL Email за резкий тон снижают балл!" },
            { text: "First, I wanted mentioning that", ok: false, why: "После wanted всегда to + V1 (wanted to mention)." },
          ],
        },
        {
          label: "3. Предложение времени (+ V-ing!)",
          options: [
            { text: "In addition, I would like to suggest", ok: true, why: "Золотая фраза №3! После «suggest» как раз идёт глагол с -ing («suggest sending a technician…») — чистые 5/5!" },
            { text: "In addition, I suggest to send", ok: false, why: "Ловушка! После «suggest» НИКОГДА не ставится «to send» — только «suggest sending» или «suggest that you send»." },
            { text: "In addition, I demand you start", ok: false, why: "Слово «demand» звучит резко — в TOEFL Email за командный тон снижают балл!" },
          ],
        },
      ],
    },
    {
      id: "wd-es-4", track: "email_slots", stage: "1", type: "slots",
      badge: "Email Slots · 4/8 · Профессору (перенос квиза по болезни + гибкость)",
      scenario: "Кому: Professor Brooks · Тема: Makeup quiz request (болезнь + 2 варианта времени + коронная гибкость)",
      parts: [
        "Dear Professor Brooks,\n\n",
        " I missed Tuesday's physics quiz because of a high fever, and I have a doctor's note from the campus clinic.\n\n",
        " I have already reviewed all lecture slides from Week 6, and I would like to suggest taking the makeup quiz either on Thursday at 4:00 p.m. or on Friday at 2:00 p.m. ",
        "\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
      ],
      slots: [
        {
          label: "1. Старт о пропуске",
          options: [
            { text: "I am writing to let you know that", ok: true, why: "Чистый, спокойный и деловой старт для объяснения пропуска." },
            { text: "I am writing to ask whether", ok: false, why: "Дальше идёт утверждение факта («I missed…»), а не вопрос." },
            { text: "Hey Professor, sorry that", ok: false, why: "Слишком разговорно («Hey») для письма профессору." },
          ],
        },
        {
          label: "2. Факт ответственности",
          options: [
            { text: "First, I wanted to mention that", ok: true, why: "Золотая фраза №2 — показывает ответственность (уже повторил слайды Week 6)." },
            { text: "First, I tell you that", ok: false, why: "«I tell you» звучит неестественно в письменном английском." },
            { text: "First, I was mention that", ok: false, why: "Ошибка формы глагола (нужно wanted to mention)." },
          ],
        },
        {
          label: "3. Коронная фраза гибкости (как «If I had to choose»!)",
          options: [
            { text: "If that does not work for you, I would be happy to adjust to another time.", ok: true, why: "Золотая фраза №5! Твой аналог «If I had to choose…» для Email — вежливое условное предложение + идеальный тон 5/5!" },
            { text: "If that will not work for you, I will happy to change.", ok: false, why: "2 ошибки: после «If» не ставим «will» (нужно «does not work»), и пропущен глагол «be» перед «happy»!" },
            { text: "So you must pick one of these two times.", ok: false, why: "«You must» звучит как ультиматум профессору — режет балл за тон!" },
          ],
        },
      ],
    },
    {
      id: "wd-es-5", track: "email_slots", stage: "2", type: "slots",
      badge: "Email Slots · 5/8 · Библиотеке (предложение улучшить зал)",
      scenario: "Кому: Library Director · Тема: Suggestion for second-floor study area (розетки + часы + польза)",
      parts: [
        "Dear Library Director,\n\n",
        " adding ten extra power outlets and extending second-floor study hours until 10:00 p.m. during exam weeks.\n\n",
        " nearly half of the desks on the second floor currently lack outlets, so many students have to leave once their laptops run out of battery. ",
        " students without a quiet room at home would have a reliable evening space to prepare for finals.\n\nCould you please let me know whether there is a student feedback form I should complete to submit this idea officially?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
      ],
      slots: [
        {
          label: "1. Старт с предложением",
          options: [
            { text: "I am writing to suggest", ok: true, why: "Чёткий старт + идеальная стыковка с герундием «adding»!" },
            { text: "I am writing to suggest to", ok: false, why: "После suggest нельзя ставить «to» перед глаголом!" },
            { text: "I am writing to complain about", ok: false, why: "По смыслу ты вносишь конструктивное предложение, а не скандальную жалобу." },
          ],
        },
        {
          label: "2. Конкретный факт",
          options: [
            { text: "First, I wanted to mention that", ok: true, why: "Сразу даёт живую конкретику (половина столов без розеток)!" },
            { text: "First, everyone know that", ok: false, why: "Ошибка согласования (everyone knows) + звучит неаккуратно." },
            { text: "First, in my view, I strongly agree that", ok: false, why: "Это фраза из Academic Discussion, в деловом Email она не к месту." },
          ],
        },
        {
          label: "3. Польза предложения",
          options: [
            { text: "In addition, this change would be helpful because", ok: true, why: "Логично раскрывает пользу предложения перед финальным вопросом!" },
            { text: "In addition, it is very good thing because", ok: false, why: "Пропущен артикль «a» + слишком примитивно («very good thing»)." },
            { text: "In addition, why not because", ok: false, why: "Сломанная грамматика." },
          ],
        },
      ],
    },
    {
      id: "wd-es-6", track: "email_slots", stage: "2", type: "slots",
      badge: "Email Slots · 6/8 · Студенческому клубу (бронь комнаты — позитивный повод!)",
      scenario: "Кому: Club Coordinator · Тема: Booking Room 204 for our photography club exhibition",
      parts: [
        "Dear Club Coordinator,\n\n",
        " to reserve Room 204 next Friday from 4:00 p.m. to 6:00 p.m. for our photography club exhibition.\n\n",
        " our four-member team recently won first place in a regional photo contest, and we expect about twenty-five students to attend our presentation. ",
        " we can also borrow a portable projector for the presentation? If that time does not work for you, I would be happy to adjust.\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
      ],
      slots: [
        {
          label: "1. Старт запроса",
          options: [
            { text: "I am writing to ask whether it would be possible", ok: true, why: "Вежливо, чисто, 100% подходит под позитивный запрос!" },
            { text: "Unfortunately, I am writing to report a brief issue", ok: false, why: "Опасная ловушка! Ты выиграл конкурс — «Unfortunately / issue» полностью ломает тон письма." },
            { text: "I write to ask if possible", ok: false, why: "Телеграфный стиль без подлежащего (нужно whether it would be possible)." },
          ],
        },
        {
          label: "2. Деталь о команде и гостях",
          options: [
            { text: "First, I wanted to mention that", ok: true, why: "Отлично вводит 2 цифры (4 человека, ~25 зрителей) простым языком." },
            { text: "First, I want mention that", ok: false, why: "Забыта частица «to» после «want»!" },
            { text: "First, as you already know nothing about", ok: false, why: "Невежливо и неестественно." },
          ],
        },
        {
          label: "3. Вежливый вопрос про проектор",
          options: [
            { text: "Could you please let me know whether", ok: true, why: "Золотая фраза №4! Чёткий вежливый вопрос про проектор." },
            { text: "Can you to tell me if", ok: false, why: "После can никогда не ставится to!" },
            { text: "Let me know now if", ok: false, why: "«Let me know now» звучит требовательно и грубо." },
          ],
        },
      ],
    },
    {
      id: "wd-es-7", track: "email_slots", stage: "2", type: "slots",
      badge: "Email Slots · 7/8 · Бюро находок (потерянная куртка в спортзале)",
      scenario: "Кому: Recreation Center Staff · Тема: Lost black jacket in locker room",
      parts: [
        "Dear Recreation Center Staff,\n\n",
        " anyone has turned in a jacket I accidentally left in the men's locker room yesterday around 6:30 p.m.\n\n",
        " it is a black Nike windbreaker in size M with two white stripes on the sleeves and a small blue keychain in the left pocket. ",
        " when the lost-and-found desk is open tomorrow and whether I need to bring my student ID?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
      ],
      slots: [
        {
          label: "1. Старт запроса",
          options: [
            { text: "I am writing to ask whether", ok: true, why: "Золотая фраза №1 — идеально стыкуется с «anyone has turned in…»!" },
            { text: "I am writing to ask about whether", ok: false, why: "Лишний предлог «about» перед «whether»!" },
            { text: "I am writing to know did", ok: false, why: "Неправильный порядок слов и неверный глагол." },
          ],
        },
        {
          label: "2. Зримые приметы",
          options: [
            { text: "First, I wanted to mention that", ok: true, why: "Легко вводит все зримые детали (black Nike, M, white stripes, keychain)." },
            { text: "First, it is very important because it is expensive, so", ok: false, why: "Вода без примет — работник не сможет опознать куртку." },
            { text: "First, I wanted to mention what", ok: false, why: "Для введения факта нужен союз «that», не «what»." },
          ],
        },
        {
          label: "3. Косвенный вопрос про часы и ID",
          options: [
            { text: "Could you please let me know", ok: true, why: "Золотая фраза №5! Идеально сочетается с «when the desk is open…»." },
            { text: "Could you please let me know when does", ok: false, why: "После let me know нужен прямой порядок слов (when the desk is open, без does!)." },
            { text: "Please tell me when opens", ok: false, why: "Нет подлежащего перед глаголом + резковато." },
          ],
        },
      ],
    },
    {
      id: "wd-es-8", track: "email_slots", stage: "2", type: "slots",
      badge: "Email Slots · 8/8 · Фотостудии (визовые фото 35×45 мм)",
      scenario: "Кому: Campus Photo Studio · Тема: Visa photo appointment inquiry",
      parts: [
        "Dear Campus Photo Studio Team,\n\n",
        " to book a short appointment this Friday afternoon for official visa photos.\n\n",
        " I need two printed copies and one digital file measuring 35 by 45 millimeters on a plain white background. ",
        " how much the package costs and whether the digital copy can be emailed the same day?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
      ],
      slots: [
        {
          label: "1. Старт запроса",
          options: [
            { text: "I am writing to ask whether it would be possible", ok: true, why: "Золотая фраза №1 — 100% попадание под запись на услугу!" },
            { text: "I am writing to ask can I", ok: false, why: "В косвенном вопросе нужен whether + прямой порядок слов." },
            { text: "I write to book now", ok: false, why: "Слишком резко и неформально." },
          ],
        },
        {
          label: "2. Точные размеры (без «specific dimensions»!)",
          options: [
            { text: "First, I wanted to mention that", ok: true, why: "Просто и чётко вводит конкретные параметры: 35×45 mm, white background, 2 printed + 1 digital." },
            { text: "First, I need specific dimensions because", ok: false, why: "Ловушка! «Specific dimensions» без цифр — это вода." },
            { text: "First, I am mentioning that", ok: false, why: "Неестественное время (намного лучше «I wanted to mention that»)." },
          ],
        },
        {
          label: "3. Вопрос о цене и сроке",
          options: [
            { text: "Could you please let me know", ok: true, why: "Золотая фраза №5! Держит идеальный прямой порядок слов («how much the package costs»)." },
            { text: "Could you please let me know how much does", ok: false, why: "Лишнее «does» в косвенном вопросе!" },
            { text: "In addition, how much it costs", ok: false, why: "Обрубок без главного глагола!" },
          ],
        },
      ],
    },
  ];

  /* =====================================================================
     ТРЕК 5: ⚡ РУССКИЙ БРИФ → СОБЕРИ EMAIL ЗА 5 МИН (6 реальных сценариев под Qwen!)
     Точный аналог вчерашнего «Бриф → 45 с», который вывел Interview на 14–15/20!
     ===================================================================== */
  const EMAIL_ANCHOR_CHIPS = [
    { lbl: "1А. Запрос (whether possible)", text: "I am writing to ask whether it would be possible to " },
    { lbl: "1Б. Сообщить факт/проблему", text: "I am writing to let you know that " },
    { lbl: "2. Факт / деталь", text: "First, I wanted to mention that " },
    { lbl: "3. Предложение + польза", text: "In addition, I would like to suggest , as it would " },
    { lbl: "4. Вежливый вопрос", text: "Could you please let me know whether ?" },
    { lbl: "5. Гибкость (коронная!)", text: "If that does not work for you, I would be happy to adjust to another time." },
    { lbl: "6. Готовый финал (автомат)", text: "\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor" },
  ];

  const EMAIL_BRIEF_DRILLS = [
    {
      id: "wd-eb-1", track: "email_brief", stage: "1", type: "brief",
      badge: "Бриф → Email · 1/6 · Профессору (перенос лабораторной)",
      to: "Professor Carter",
      subject: "Rescheduling Tuesday physics lab",
      scenario: "You have a fever and will miss Tuesday's physics lab. Write to Professor Carter to explain your absence, propose two makeup times, and ask if you should complete any online tasks beforehand.",
      bullets: [
        "Explain why you will miss Tuesday's lab (fever + doctor's note)",
        "Suggest two specific makeup times and offer flexibility",
        "Ask whether you should complete any preparation or online work beforehand"
      ],
      ruBrief: [
        "Кому: Professor Carter · Тема: перенос лабораторной по физике во вторник",
        "Буллет 1 (факт): пропустишь лабу во вторник из-за высокой температуры, есть справка из клиники (doctor's note).",
        "Буллет 2 (2 времени + гибкость): предложи отработать в четверг в 16:00 или в пятницу в 14:00 + добавь коронную фразу гибкости.",
        "Буллет 3 (вежливый вопрос): спроси, нужно ли заранее сделать онлайн-задание или прочитать главу 5."
      ],
      model: "Dear Professor Carter,\n\nI am writing to let you know that I will miss Tuesday's physics lab because of a high fever.\n\nFirst, I wanted to mention that I visited the campus clinic this morning and have an official doctor's note for my absence. In addition, I would like to suggest making up the lab either on Thursday at 4:00 p.m. or on Friday at 2:00 p.m. If that does not work for you, I would be happy to adjust to another time. Could you please let me know whether I should complete any online tasks or read Chapter 5 beforehand?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
    },
    {
      id: "wd-eb-2", track: "email_brief", stage: "1", type: "brief",
      badge: "Бриф → Email · 2/6 · Общежитию (протекает кран в комнате)",
      to: "Dormitory Manager",
      subject: "Leaking sink in Room 308",
      scenario: "The bathroom sink in your dorm room has been leaking since Tuesday morning. Write to the dormitory manager to describe the exact problem and room, suggest a time for maintenance, and ask whether you need to be present.",
      bullets: [
        "State your room/building and describe the leak clearly",
        "Suggest a specific time for a repair technician to visit",
        "Ask whether you need to be in the room during the repair"
      ],
      ruBrief: [
        "Кому: Dormitory Manager · Тема: протекает кран в комнате 308 (корпус North Hall)",
        "Буллет 1 (факт): со вторника утра подтекает раковина в комнате 308, на полу уже собирается вода.",
        "Буллет 2 (время + гибкость): предложи прислать мастера в среду после 15:00 или в четверг утром + фраза гибкости.",
        "Буллет 3 (вопрос): уточни, нужно ли тебе лично быть в комнате во время ремонта."
      ],
      model: "Dear Dormitory Manager,\n\nI am writing to let you know that the bathroom sink in Room 308 of North Hall has been leaking since Tuesday morning.\n\nFirst, I wanted to mention that water is slowly collecting on the floor under the pipe, so I placed a towel there temporarily. In addition, I would like to suggest sending a technician on Wednesday after 3:00 p.m. or on Thursday morning. If that does not work for you, I would be happy to adjust to another time. Could you please let me know whether I need to be in the room during the repair?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
    },
    {
      id: "wd-eb-3", track: "email_brief", stage: "1", type: "brief",
      badge: "Бриф → Email · 3/6 · Координатору (зачёт стажировки)",
      to: "Academic Advisor",
      subject: "Internship credit inquiry",
      scenario: "You have been working part-time as a marketing assistant and want to know if it counts for internship credit. Write to your academic advisor describing your job details, asking if it qualifies, and asking what documents and deadline apply.",
      bullets: [
        "Describe your role, company name, start date, and weekly hours",
        "Ask whether this position qualifies for academic internship credit",
        "Ask what documents you must submit and what the deadline is"
      ],
      ruBrief: [
        "Кому: Academic Advisor · Тема: зачёт стажировки за частичную занятость",
        "Буллет 1 (факт): работаешь marketing assistant в GreenLeaf Media с прошлого сентября, 20 часов в неделю (готовишь отчёты для клиентов).",
        "Буллет 2 (вопрос 1): спроси, подходит ли эта позиция для зачёта 3 академических кредитов.",
        "Буллет 3 (вопрос 2): уточни, какие формы/письмо от руководителя нужно сдать и какой крайний срок."
      ],
      model: "Dear Academic Advisor,\n\nI am writing to ask whether my current part-time job can count toward my degree internship credit.\n\nFirst, I wanted to mention that I have been working as a marketing assistant at GreenLeaf Media since last September, and I work 20 hours per week preparing client reports for our team. In addition, could you please let me know whether this position qualifies for three academic credits? Finally, could you tell me what forms or supervisor letters I need to submit and what the final deadline is?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
    },
    {
      id: "wd-eb-4", track: "email_brief", stage: "2", type: "brief",
      badge: "Бриф → Email · 4/6 · Библиотеке (предложение улучшений)",
      to: "Library Coordinator",
      subject: "Study room improvement suggestion",
      scenario: "You noticed students struggle to find outlets and late-night seating in the campus library. Write to the library coordinator to describe the problem, suggest two practical improvements with their benefit, and ask how to submit a formal proposal.",
      bullets: [
        "Describe the specific problem on the second floor",
        "Suggest practical improvements and explain how they help students",
        "Ask whether there is a form or committee meeting for student suggestions"
      ],
      ruBrief: [
        "Кому: Library Coordinator · Тема: предложение по улучшению 2-го этажа библиотеки",
        "Буллет 1 (факт): почти у половины столов на 2-м этаже нет розеток, и у студентов садятся ноутбуки уже через 2 часа.",
        "Буллет 2 (предложение + польза): предложи добавить 8 розеток и продлить работу до 22:00 в неделю экзаменов (as it would help…).",
        "Буллет 3 (вопрос): спроси, есть ли форма или студенческий комитет, куда можно подать это предложение."
      ],
      model: "Dear Library Coordinator,\n\nI am writing to suggest two practical improvements for the second-floor study area during exam weeks.\n\nFirst, I wanted to mention that nearly half of the desks on the second floor lack power outlets, so many students have to leave after two hours when their laptops run out of battery. In addition, I would like to suggest adding eight power strips and extending study hours until 10:00 p.m., as it would give students a calm place to prepare for finals. Could you please let me know whether there is an official form where I can submit this proposal?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
    },
    {
      id: "wd-eb-5", track: "email_brief", stage: "2", type: "brief",
      badge: "Бриф → Email · 5/6 · Организатору воркшопа (опоздание)",
      to: "Workshop Organizer",
      subject: "Late arrival for Saturday workshop",
      scenario: "You registered for a Saturday coding workshop but will miss the first 30 minutes due to a math test. Write to explain the conflict, suggest how you will catch up quietly, and ask if you should install any software beforehand.",
      bullets: [
        "Explain the schedule conflict and exact arrival time",
        "Suggest a practical way to catch up without interrupting",
        "Ask whether you should install any tools or software before arriving"
      ],
      ruBrief: [
        "Кому: Workshop Organizer · Тема: опоздание на субботний воркшоп",
        "Буллет 1 (факт): пропустишь первые 30 минут в субботу (придёшь в 10:30 вместо 10:00) из-за экзамена по математике.",
        "Буллет 2 (решение): предложи заранее изучить стартовые слайды и тихо сесть сзади, чтобы никому не мешать.",
        "Буллет 3 (вопрос): уточни, нужно ли заранее установить на ноутбук какие-то программы."
      ],
      model: "Dear Workshop Organizer,\n\nI am writing to let you know that I will miss the first thirty minutes of Saturday's coding workshop because of a math test.\n\nFirst, I wanted to mention that my test ends at 10:15 a.m., so I can arrive by 10:30 a.m. In addition, I would like to suggest reviewing the opening slides in advance and sitting quietly in the back row, as it would let me catch up without interrupting the group. Could you please let me know whether I should install any software on my laptop before arriving?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
    },
    {
      id: "wd-eb-6", track: "email_brief", stage: "2", type: "brief",
      badge: "Бриф → Email · 6/6 · Спортцентру (забытый рюкзак)",
      to: "Gym Manager",
      subject: "Lost backpack near treadmills",
      scenario: "You accidentally left your backpack at the campus gym yesterday evening. Write to describe the exact time/place and clear identifying details, and ask about lost-and-found pickup hours and ID requirements.",
      bullets: [
        "State where and when you left the backpack",
        "Give 2-3 clear visual details so staff can identify it",
        "Ask when the lost-and-found desk opens and whether student ID is required"
      ],
      ruBrief: [
        "Кому: Gym Manager · Тема: забытый рюкзак в спортзале",
        "Буллет 1 (где/когда): вчера около 18:30 забыл рюкзак возле беговых дорожек (treadmills).",
        "Буллет 2 (приметы): чёрный рюкзак Adidas, сбоку синяя бутылка воды, внутри тетрадь по физике.",
        "Буллет 3 (вопрос): спроси, во сколько завтра открывается стол находок и нужен ли студенческий ID."
      ],
      model: "Dear Gym Manager,\n\nI am writing to ask whether anyone has turned in a backpack I accidentally left near the treadmills yesterday around 6:30 p.m.\n\nFirst, I wanted to mention that it is a black Adidas backpack with a blue water bottle in the side pocket and a physics notebook inside. Could you please let me know when the lost-and-found desk opens tomorrow and whether I need to bring my student ID card to pick it up?\n\nThank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor"
    },
  ];

  /* ---------------- Состояние тренажёра ---------------- */
  const ST = {
    track: "email_slots", // email_slots | email_brief | can_could | email | disc
    stage: "all",  // all | 1 | 2 | 3 | 4
    queue: [],
    idx: 0,
    choice: null,
    activeSlot: 0,
    slotPicks: {},
    text: "",
    checked: null,
    aiBusy: false,
    aiRes: null,
    showModel: false,
    sec: 60,
    timer: null,
    briefCache: {}, // Кэш черновиков и статусов Qwen по ID брифа, чтобы возврат из раздела «Проверки» восстанавливал всё!
  };

  let mountEl = null;
  let onRecordCb = null;

  function stopTimer() {
    if (ST.timer) { clearInterval(ST.timer); ST.timer = null; }
  }

  function allForTrack(tr) {
    if (tr === "email") return EMAIL_DRILLS;
    if (tr === "email_slots") return EMAIL_SLOTS_DRILLS;
    if (tr === "email_brief") return EMAIL_BRIEF_DRILLS;
    if (tr === "can_could") return CAN_COULD_DRILLS;
    return DISC_DRILLS;
  }

  function kindForTrack(track) {
    if (track === "email") return "write_drill_email";
    if (track === "email_slots") return "write_drill_email_slots";
    if (track === "email_brief") return "write_drill_email_brief";
    if (track === "can_could") return "write_drill_can_could";
    return "write_drill_disc";
  }

  function doneIds(track) {
    const out = new Set();
    const kind = kindForTrack(track);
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
    const kind = kindForTrack(track);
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
    ST.track = track || ST.track || "email_slots";
    ST.stage = stage || ST.stage || "all";
    const all = allForTrack(ST.track);
    let pool = ST.stage === "all" ? all.slice() : all.filter((x) => x.stage === ST.stage);
    if (!pool.length) { ST.stage = "all"; pool = all.slice(); }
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
    ST.activeSlot = 0;
    ST.slotPicks = {};
    ST.checked = null;
    ST.showModel = false;
    const it = ST.queue[ST.idx % Math.max(1, ST.queue.length)];
    const cached = it && it.type === "brief" ? ST.briefCache[it.id] : null;
    ST.aiBusy = !!(cached && cached.aiBusy);
    ST.aiRes = cached ? (cached.aiRes || null) : null;
    ST.sec = it && it.type === "brief" ? 300 : 60;
    ST.text = it && it.type === "proofread"
      ? it.brokenText
      : (it && it.type === "brief"
        ? (cached && typeof cached.text === "string" ? cached.text : `Dear ${it.to},\n\n`)
        : "");
  }

  function startBriefTimer() {
    stopTimer();
    if (ST.sec <= 0) ST.sec = 300;
    ST.timer = setInterval(() => {
      ST.sec = Math.max(0, ST.sec - 1);
      const cl = document.getElementById("wdBriefClock");
      if (cl) {
        const mm = Math.floor(ST.sec / 60);
        const ss = String(ST.sec % 60).padStart(2, "0");
        cl.textContent = `${mm}:${ss}`;
        cl.classList.toggle("low", ST.sec <= 60);
      }
      if (ST.sec <= 0) stopTimer();
    }, 1000);
  }

  async function runBriefAiGrade(item) {
    const raw = String(ST.text || "").trim();
    const curCache = ST.briefCache[item.id];
    if (!raw || ST.aiBusy || (curCache && curCache.aiBusy)) return;
    const startedAt = Date.now();
    ST.aiBusy = true;
    ST.aiRes = null;
    ST.briefCache[item.id] = { text: raw, aiBusy: true, aiRes: null, startedAt };
    stopTimer();
    // Регистрируем активную проверку в едином разделе «Проверки»
    window.ETS_EXTRA_PENDING = window.ETS_EXTRA_PENDING || {};
    const jobKey = "brief:" + item.id;
    window.ETS_EXTRA_PENDING[jobKey] = {
      key: jobKey,
      type: "wdrill_brief",
      id: item.id,
      title: `Бриф → Email · ${item.to}: ${item.subject}`,
      words: (raw.match(/[A-Za-z0-9']+/g) || []).length,
      startedAt,
    };
    window.ETS_REFRESH_QUEUE_UI?.();
    render();
    const promptObj = { to: item.to, subject: item.subject, situation: item.scenario, bullets: item.bullets };
    const elapsed = Math.max(0, 300 - ST.sec);
    let finalRes = null;
    try {
      if (window.ETS_AI && typeof ETS_AI.gradeWriting === "function") {
        const g = await ETS_AI.gradeWriting("email", promptObj, raw, elapsed);
        if (g && g.ai && g.result && Number.isFinite(Number(g.result.raw_5))) {
          finalRes = g.result;
        } else {
          finalRes = { error: (g && g.reason) || "Локальный Qwen не ответил — попробуй ещё раз или сверь письмо с эталоном 5/5 ниже." };
        }
      } else {
        const base = (window.ETS_AI && ETS_AI.loadCfg ? ETS_AI.loadCfg().serverUrl : "").replace(/\/$/, "");
        const ctrl = new AbortController();
        const tm = setTimeout(() => ctrl.abort(), 240000);
        const resp = await fetch(base + "/api/grade-writing", {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind: "email", elapsed_sec: elapsed, prompt: promptObj, text: raw }),
        });
        clearTimeout(tm);
        if (resp.ok) {
          const d = await resp.json();
          const res = d && (d.result || d);
          if (d && (d.ai || d.ok) && res && Number.isFinite(Number(res.raw_5))) {
            finalRes = res;
          }
        }
        if (!finalRes) finalRes = { error: "Локальный Qwen не ответил — проверь, что сервер запущен, или сверь письмо с эталоном 5/5 ниже." };
      }
    } catch (_) {
      finalRes = { error: "Таймаут Qwen — попробуй ещё раз или сверь письмо с эталоном 5/5 ниже." };
    }
    ST.briefCache[item.id] = { text: raw, aiBusy: false, aiRes: finalRes, startedAt, finishedAt: Date.now() };
    if (window.ETS_EXTRA_PENDING) delete window.ETS_EXTRA_PENDING[jobKey];
    window.ETS_EXTRA_DONE = window.ETS_EXTRA_DONE || [];
    window.ETS_EXTRA_DONE.unshift({
      key: jobKey + ":" + Date.now(),
      type: "wdrill_brief",
      id: item.id,
      title: `Бриф → Email · ${item.to}: ${item.subject}`,
      raw5: finalRes && !finalRes.error ? Number(finalRes.raw_5) : null,
      verdict: finalRes && !finalRes.error ? (finalRes.verdict || "") : (finalRes?.error || "Ошибка проверки"),
      error: !!(finalRes && finalRes.error),
      ts: Date.now(),
    });
    if (window.ETS_EXTRA_DONE.length > 20) window.ETS_EXTRA_DONE.length = 20;
    const active = curItem();
    if (active && active.id === item.id) {
      ST.aiRes = finalRes;
      ST.aiBusy = false;
      render();
    }
    window.ETS_REFRESH_QUEUE_UI?.();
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
      kind: kindForTrack(item.track),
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

  function frameCheatHtml(track) {
    if (track === "email_slots" || track === "email_brief") {
      return `<div class="wd-frame">
        <b>💎 Твои 6 ЗОЛОТЫХ ФРАЗ Email (аналог «If I had to choose…» — подходят на 100% писем TOEFL!):</b><br>
        1. <b>Запрос:</b> <code>I am writing to ask whether it would be possible to [действие].</code> · <b>Факт/проблема:</b> <code>I am writing to let you know that [факт].</code><br>
        2. <b>Деталь/контекст:</b> <code>First, I wanted to mention that [1 конкретный факт + цифра/дата].</code><br>
        3. <b>Предложение + польза:</b> <code>In addition, I would like to suggest [V-ing / 2 времени], as it would [польза].</code><br>
        4. <b>Вежливый вопрос:</b> <code>Could you please let me know whether [подлежащее + глагол]?</code><br>
        5. <b>Коронная гибкость:</b> <code>If that does not work for you, I would be happy to adjust to another time.</code><br>
        6. <b>Финал-автомат:</b> <code>Thank you very much for your time and help. I look forward to hearing from you soon. Best regards, Yahor</code>
      </div>`;
    }
    if (track === "can_could") {
      return `<div class="wd-frame">
        <b>⚖️ Шпаргалка CAN vs COULD за 30 секунд (все 4 случая TOEFL):</b><br>
        1. <b>Вежливая просьба</b> (Email профессору / незнакомцу) → <code>COULD</code>: <i>Could you share your experience...? · Could you please let me know...?</i><br>
        2. <b>После «I wanted to ask / wondered»</b> → <code>COULD</code>: <i>I wanted to ask whether you could share...</i><br>
        3. <b>Гипотеза («могло бы») или прошлое</b> → <code>COULD</code>: <i>This policy could save time. · Last year I could barely speak.</i><br>
        4. <b>Реальный факт / правило СЕЙЧАС или другу</b> → <code>CAN</code>: <i>We can meet at 5 p.m. · Students can borrow laptops.</i><br>
        <b>⛔ 3 запрета:</b> после <code>can/could</code> НЕТ <code>to</code>, НЕТ <code>-s/-ed/-ing</code> и НЕТ <code>do/did</code>! Всегда чистый глагол: <code>Could you share...</code>
      </div>`;
    }
    if (track === "email") {
      return `<div class="wd-frame">
        <b>🎯 Твоя ЕДИНАЯ схема Email (на 100% писем — учим 1 раз!):</b><br>
        1. <code>Dear [Name / Team],</code><br>
        2. Запрос: <code>I am writing to ask whether [запрос]…</code> · Проблема/отказ: <code>I am writing to let you know about a brief issue with [тема].</code><br>
        3. <code>First, I wanted to share one specific detail regarding [тема]: [факт].</code><br>
        4. <code>In addition, I would like to suggest [идея / 2 времени], as it would [польза].</code><br>
        5. <code>Could you please let me know whether/when [подлежащее + глагол]?</code> · <code>If that option does not fit your schedule, I would be happy to adjust to another time.</code><br>
        6. <code>Thank you very much for your time and help. I look forward to hearing from you soon. Best regards, Yahor</code>
      </div>`;
    }
    return `<div class="wd-frame">
      <b>🎯 Твоя ЕДИНАЯ схема Discussion (на 100% тем — всегда соглашайся с 1 из 2 студентов!):</b><br>
      1. <code>In my view, [твой тезис], so I strongly agree with [Name]'s point about [их идея].</code> <i>(тезис в середину — без «In my view, I strongly agree» подряд!)</i><br>
      2. <code>Building on that, one crucial factor that has not been mentioned yet is that [твой НОВЫЙ довод].</code><br>
      3. <code>In practical terms, this means that [механизм]. For instance, when [конкретный пример], the result is [результат].</code><br>
      4. <code>Therefore, I firmly believe that [короткий тезис] is the most effective way forward.</code> <i>(точка ровно на 8:30!)</i>
    </div>`;
  }

  function renderBody(item) {
    if (item.type === "slots") {
      const slots = item.slots || [];
      const curS = Math.min(ST.activeSlot || 0, slots.length - 1);
      const slot = slots[curS];
      const pickIdx = ST.slotPicks[curS];
      const allOk = slots.every((sl, si) => {
        const p = ST.slotPicks[si];
        return p != null && sl.options[p] && sl.options[p].ok;
      });
      let emailHtml = "";
      for (let i = 0; i < item.parts.length; i++) {
        emailHtml += esc(item.parts[i]);
        if (i < slots.length) {
          const sl = slots[i];
          const p = ST.slotPicks[i];
          const chosen = p != null ? sl.options[p] : null;
          let cls = "wd-blank";
          if (i === curS) cls += " active";
          if (chosen) cls += chosen.ok ? " ok" : " bad";
          const txt = chosen ? chosen.text : `[${sl.label}]`;
          emailHtml += `<span class="${cls}" data-wd-slot="${i}">${esc(txt)}</span>`;
        }
      }
      return `
        <div class="wd-prompt">
          <div class="wd-tag">${esc(item.badge)}</div>
          <div class="wd-q">${esc(item.scenario)}</div>
          <div class="wd-sub">Кликай на пунктирные пропуски (1 → 2 → 3) и вставляй нужную золотую фразу, чтобы собрать письмо на 5/5!</div>
        </div>
        <div class="wd-email-box">${emailHtml}</div>
        ${slot ? `
          <div style="font-size:13px;font-weight:800;color:var(--ink);margin-bottom:4px">Выбери вставку для пропуска «${esc(slot.label)}»:</div>
          <div class="wd-opts">
            ${slot.options.map((opt, oi) => {
              let cls = "wd-opt";
              if (pickIdx != null) {
                if (opt.ok && (pickIdx === oi || slot.options[pickIdx]?.ok)) cls += " ok";
                else if (pickIdx === oi && !opt.ok) cls += " bad";
              }
              return `<button type="button" class="${cls}" data-wd-slot-opt="${oi}"><b>${String.fromCharCode(65 + oi)}.</b> ${esc(opt.text)}</button>`;
            }).join("")}
          </div>
          ${pickIdx != null && slot.options[pickIdx] ? `
            <div class="wd-why ${slot.options[pickIdx].ok ? "ok" : "bad"}">
              <b>${slot.options[pickIdx].ok ? "✓ Идеально!" : "✕ Ловушка:"}</b> ${esc(slot.options[pickIdx].why)}
            </div>
          ` : ""}
        ` : ""}
        ${allOk ? `
          <div class="row" style="margin-top:12px;gap:8px;align-items:center">
            <button type="button" class="sm" id="wdNextBtn" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">✓ Письмо собрано на 5/5 · Следующее →</button>
          </div>
        ` : ""}
      `;
    }

    if (item.type === "brief") {
      const wc = ((ST.text || "").match(/[A-Za-z0-9']+/g) || []).length;
      const mm = Math.floor(ST.sec / 60);
      const ss = String(ST.sec % 60).padStart(2, "0");
      const ai = ST.aiRes;
      const band6 = (ai && Number.isFinite(Number(ai.raw_5)) && window.ETS_CHECK && ETS_CHECK.raw5ToApproxBand)
        ? ETS_CHECK.raw5ToApproxBand(Number(ai.raw_5)) : null;
      const canFinish = (ai && !ai.error) || wc >= 80;
      return `
        <div class="wd-prompt">
          <div class="wd-tag">${esc(item.badge)}</div>
          <div class="wd-q">To: ${esc(item.to)} · Subject: ${esc(item.subject)}</div>
          <ol class="wd-brief-list">${(item.ruBrief || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ol>
        </div>
        <div class="wd-pbar">
          <span class="sub" style="font-weight:700;color:var(--ink)">⏱ Собери письмо за 4 мин + 60 с вычитки (без spellcheck!) · Слов: <b id="wdBriefWc">${wc}</b> <span class="sub">(цель 95–130)</span></span>
          <div class="row" style="gap:8px;align-items:center">
            <span class="wd-clock ${ST.sec <= 60 ? "low" : ""}" id="wdBriefClock">${mm}:${ss}</span>
            <button type="button" class="sm ghost" id="wdBriefTimerBtn">${ST.timer ? "⏸ Пауза" : "▶ Таймер 5:00"}</button>
          </div>
        </div>
        <div class="sub" style="font-weight:700;margin-bottom:4px">💎 Вставить золотую фразу (постепенно пиши уже по памяти!):</div>
        <div class="wd-chips">
          ${EMAIL_ANCHOR_CHIPS.map((ch, ci) => `<button type="button" class="wd-chip" data-wd-anchor="${ci}">+ ${esc(ch.lbl)}</button>`).join("")}
        </div>
        <textarea class="wd-ta" id="wdTa" spellcheck="false" autocomplete="off" style="min-height:175px" placeholder="Dear ${esc(item.to)},\n\nI am writing to…">${esc(ST.text)}</textarea>
        <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">
          <button type="button" class="sm" id="wdBriefAiBtn" ${ST.aiBusy || wc < 25 ? "disabled" : ""}>${ST.aiBusy ? "⏳ Qwen оценивает по рубрике ETS…" : "🤖 Проверить через Qwen (как на TOEFL)"}</button>
          <button type="button" class="sm ghost" id="wdToggleModel">${ST.showModel ? "▲ Скрыть эталон 5/5" : "💡 Показать эталон 5/5"}</button>
          <button type="button" class="sm" id="wdNextBtn" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF;${canFinish ? "" : "display:none"}">✓ Зачесть и следующий бриф →</button>
        </div>
        ${ai ? (ai.error ? `<div class="wd-why bad">${esc(ai.error)}</div>` : `
          <div class="wd-why ${Number(ai.raw_5) >= 4 ? "ok" : "bad"}" style="margin-top:10px">
            <b>🤖 Qwen · ETS Email: ${ai.raw_5}/5${band6 !== null ? ` (~${band6.toFixed(1)}/6)` : ""}</b> — ${esc(ai.verdict || "")}
            ${Array.isArray(ai.bullet_check) && ai.bullet_check.length ? `
              <div class="wd-checks">
                ${ai.bullet_check.map((b) => `<div class="wd-chk ${b.status === "done" ? "ok" : "warn"}">${b.status === "done" ? "✓" : "⚠"} ${esc(b.requirement)} ${b.note ? `(${esc(b.note)})` : ""}</div>`).join("")}
              </div>
            ` : ""}
            ${Array.isArray(ai.errors) && ai.errors.length ? `
              <div style="margin-top:8px;display:grid;gap:4px">
                ${ai.errors.map((e) => `<div><b style="color:var(--bad-ink)">✕ ${esc(e.original)}</b> → <b style="color:var(--ok-ink)">${esc(e.fix)}</b> <span class="sub">· ${esc(e.reason || "")}</span></div>`).join("")}
              </div>
            ` : `<div style="margin-top:6px"><b>✓ Грамматика и орфография чистые!</b></div>`}
            ${Number(ai.raw_5) < 5 && ai.next_step ? `<div style="margin-top:8px;padding:6px 9px;border-radius:8px;background:var(--bg-card);border:1px solid var(--gold-border)"><b>🎯 Что изменить, чтобы было 5/5:</b> ${esc(ai.next_step)}</div>` : ""}
          </div>
        `) : ""}
        ${ST.showModel ? `
          <div class="qbox" style="margin-top:10px">
            <b style="color:var(--ok-ink)">🏆 Эталон 5/5 (строго на твоих 6 золотых фразах):</b>
            <div class="wd-draft" style="background:var(--bg-card)">${esc(item.model)}</div>
          </div>
        ` : ""}
      `;
    }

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
        <textarea class="wd-ta" id="wdTa" spellcheck="false" autocomplete="off" style="min-height:130px">${esc(ST.text)}</textarea>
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
            <b style="color:var(--ok-ink)">🏆 Чистый эталон 5/5 (строго в твоей схеме):</b>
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

      ${rightPicked && item.type === "quiz" ? `
        <div class="row" style="margin-top:10px">
          <button type="button" class="sm" id="wdNextBtn" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">✓ Понятно, дальше →</button>
        </div>
      ` : ""}

      ${rightPicked && item.type !== "quiz" ? `
        <hr class="sep" style="margin:14px 0">
        <div style="font-size:13.5px;font-weight:800;color:var(--ink)">Шаг 2 · Набей руку в СВОЕЙ схеме — заполни под этот контекст:</div>
        <div class="sub" style="margin:4px 0 6px">${esc(item.hint)}</div>
        <div class="wd-chips">
          ${(item.starters || []).map((st, si) => `<button type="button" class="wd-chip" data-wd-st="${si}">+ Вставить каркас: ${esc(st.slice(0, 68))}…</button>`).join("")}
        </div>
        <textarea class="wd-ta" id="wdTa" spellcheck="false" autocomplete="off" placeholder="Кликни на свой каркас выше и допиши под этот контекст (без автопроверки орфографии, как на TOEFL)…">${esc(ST.text)}</textarea>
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
            <b style="color:var(--ok-ink)">🏆 Эталонный блок 5/5 (строго в твоей схеме):</b>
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
      ? [["all", "Все этапы (16)"], ["1", "1. Старт (4)"], ["2", "2. 3 буллета (4)"], ["3", "3. Вопрос+Финал (4)"], ["4", "4. Вычитка 60с (4)"]]
      : (ST.track === "email_slots"
        ? [["all", "Все 8 писем × 3 слота"], ["1", "Запросы и проблемы (4)"], ["2", "Идеи, клуб, находки (4)"]]
        : (ST.track === "email_brief"
          ? [["all", "Все 6 брифов"], ["1", "База: перенос/ремонт/стажировка (3)"], ["2", "Плюс: библиотека/воркшоп/рюкзак (3)"]]
          : (ST.track === "can_could"
            ? [["all", "Все 12 задач"], ["1", "1. Email просьбы (4)"], ["2", "2. Факт vs Совет (4)"], ["3", "3. Гипотеза и Прошлое (4)"]]
            : [["all", "Все этапы (16)"], ["1", "1. In my view… (4)"], ["2", "2. Building on that… (4)"], ["3", "3. In practical terms… (4)"], ["4", "4. Вычитка 60с (4)"]])));

    mountEl.innerHTML = `<div class="wd-wrap">
      <div class="card" style="padding:13px 16px">
        <div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <div>
            <h2 style="margin:0;font-size:16.5px">🧩 Конструктор Writing · 6 золотых фраз Email + Discussion на 4.5–5.0</h2>
            <div class="sub" style="margin-top:2px">Точно как в Take an Interview: сначала вкликиваем 6 фраз в живые письма (Slots), потом собираем по русскому брифу под Qwen!</div>
          </div>
          <div class="row" style="gap:6px">
            <span class="pill ${tDone >= 6 ? "p-ok" : "p-acc"}">Сегодня: ${tDone}</span>
            <span class="pill">Пройдено: ${aDone}/${totalTr}</span>
          </div>
        </div>

        <div class="wd-tracks">
          <button type="button" class="wd-tbtn ${ST.track === "email_slots" ? "on" : ""}" data-wd-track="email_slots">🎯 Вставь фразы в Email (8×3)</button>
          <button type="button" class="wd-tbtn ${ST.track === "email_brief" ? "on" : ""}" data-wd-track="email_brief">⚡ Бриф → Email (6 · Qwen)</button>
          <button type="button" class="wd-tbtn ${ST.track === "can_could" ? "on" : ""}" data-wd-track="can_could">⚖️ Can vs Could (12)</button>
          <button type="button" class="wd-tbtn ${ST.track === "email" ? "on" : ""}" data-wd-track="email">✉️ Email по частям (16)</button>
          <button type="button" class="wd-tbtn ${ST.track === "disc" ? "on" : ""}" data-wd-track="disc">💬 Discussion (16)</button>
        </div>

        <div class="wd-stages">
          ${stageLabels.map(([k, lbl]) => `<button type="button" class="wd-sbtn ${ST.stage === k ? "on" : ""}" data-wd-stage="${k}">${lbl}</button>`).join("")}
          <button type="button" class="wd-sbtn" id="wdSkipBtn">Пропустить ↷</button>
        </div>

        ${frameCheatHtml(ST.track)}
      </div>

      <div class="wd-card">
        <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">
          <span class="sub" style="font-weight:700">Упражнение ${(ST.idx % ST.queue.length) + 1} из ${ST.queue.length}</span>
          <span class="sub">${ST.track === "disc" ? "Цель: Discussion 4.5–5/5" : "Цель: Email 4.5–5/5"}</span>
        </div>
        ${renderBody(item)}
      </div>
    </div>`;

    wire(item);
    if (item.type === "proofread" && !ST.timer) startProofTimer();
  }

  function goNext(markDone, item) {
    if (markDone && item) {
      let okCnt = 4, maxCnt = 4;
      if (item.type === "slots") {
        okCnt = (item.slots || []).length || 3;
        maxCnt = okCnt;
      } else if (item.type === "brief") {
        okCnt = (ST.aiRes && Number.isFinite(Number(ST.aiRes.raw_5))) ? Number(ST.aiRes.raw_5) : 4;
        maxCnt = 5;
      } else if (ST.checked) {
        okCnt = ST.checked.okCnt;
        maxCnt = ST.checked.maxCnt;
      }
      recordDone(item, okCnt, maxCnt);
    }
    const nextIdx = ST.idx + 1;
    // Если этап 1/2/3 пройден до конца и существует следующий этап — плавно переходим на него (без пустой очереди!)
    if (nextIdx >= ST.queue.length && ["1", "2", "3"].includes(ST.stage)) {
      const nextStage = String(Number(ST.stage) + 1);
      if (allForTrack(ST.track).some((x) => x.stage === nextStage)) {
        buildQueue(ST.track, nextStage);
        render();
        return;
      }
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
        buildQueue(ST.track, b.dataset.wdStage);
        render();
      };
    });
    mountEl.querySelector("#wdSkipBtn")?.addEventListener("click", () => goNext(false, item));

    mountEl.querySelectorAll("[data-wd-pick]").forEach((b) => {
      b.onclick = () => {
        ST.choice = Number(b.dataset.wdPick);
        render();
      };
    });

    const ta = mountEl.querySelector("#wdTa");
    if (ta) {
      ta.addEventListener("input", () => {
        ST.text = ta.value;
        if (item && item.type === "brief") {
          const wcNow = ((ST.text || "").match(/[A-Za-z0-9']+/g) || []).length;
          const wcEl = mountEl.querySelector("#wdBriefWc");
          if (wcEl) wcEl.textContent = String(wcNow);
          const aiBtn = mountEl.querySelector("#wdBriefAiBtn");
          if (aiBtn) aiBtn.disabled = ST.aiBusy || wcNow < 25;
          const nextBtn = mountEl.querySelector("#wdNextBtn");
          if (nextBtn) {
            const canFin = (ST.aiRes && !ST.aiRes.error) || wcNow >= 80;
            nextBtn.style.display = canFin ? "" : "none";
          }
        }
      });
    }
    mountEl.querySelectorAll("[data-wd-st]").forEach((b) => {
      b.onclick = () => {
        const st = (item.starters || [])[Number(b.dataset.wdSt)] || "";
        ST.text = st + (st.endsWith(" ") || st.endsWith("\n") ? "" : " ");
        render();
        const tEl = mountEl.querySelector("#wdTa");
        if (tEl) { tEl.focus(); tEl.selectionStart = tEl.selectionEnd = tEl.value.length; }
      };
    });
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
    mountEl.querySelectorAll("[data-wd-slot]").forEach((b) => {
      b.onclick = () => {
        ST.activeSlot = Number(b.dataset.wdSlot) || 0;
        render();
      };
    });
    mountEl.querySelectorAll("[data-wd-slot-opt]").forEach((b) => {
      b.onclick = () => {
        const curS = Math.min(ST.activeSlot || 0, (item.slots || []).length - 1);
        const oi = Number(b.dataset.wdSlotOpt);
        ST.slotPicks[curS] = oi;
        const okNow = item.slots?.[curS]?.options?.[oi]?.ok;
        if (okNow) {
          const nextOpen = (item.slots || []).findIndex((sl, si) => {
            const p = ST.slotPicks[si];
            return !(p != null && sl.options[p] && sl.options[p].ok);
          });
          if (nextOpen >= 0) ST.activeSlot = nextOpen;
        }
        render();
      };
    });
    mountEl.querySelectorAll("[data-wd-anchor]").forEach((b) => {
      b.onclick = () => {
        const ch = EMAIL_ANCHOR_CHIPS[Number(b.dataset.wdAnchor)];
        if (!ch) return;
        const prev = ST.text || "";
        const sep = prev && !prev.endsWith(" ") && !prev.endsWith("\n") && !ch.text.startsWith("\n") ? " " : "";
        ST.text = prev + sep + ch.text;
        render();
        const tEl = mountEl.querySelector("#wdTa");
        if (tEl) { tEl.focus(); tEl.selectionStart = tEl.selectionEnd = tEl.value.length; }
      };
    });
    mountEl.querySelector("#wdBriefTimerBtn")?.addEventListener("click", () => {
      if (ST.timer) { stopTimer(); render(); }
      else { startBriefTimer(); render(); }
    });
    mountEl.querySelector("#wdBriefAiBtn")?.addEventListener("click", () => {
      const val = (mountEl.querySelector("#wdTa")?.value || ST.text || "").trim();
      ST.text = val;
      void runBriefAiGrade(item);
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

  function openBriefById(briefId) {
    buildQueue("email_brief", "all");
    const pos = ST.queue.findIndex((x) => x && x.id === briefId);
    if (pos >= 0) {
      ST.idx = pos;
      resetItem();
    }
    if (mountEl) render();
  }

  return {
    mount,
    unmount,
    setTrack: (tr, stage) => { buildQueue(tr, stage || "all"); if (mountEl) render(); },
    openBriefById,
    totalItems: () => DISC_DRILLS.length + EMAIL_DRILLS.length + CAN_COULD_DRILLS.length + EMAIL_SLOTS_DRILLS.length + EMAIL_BRIEF_DRILLS.length,
    DISC_DRILLS,
    EMAIL_DRILLS,
    CAN_COULD_DRILLS,
    EMAIL_SLOTS_DRILLS,
    EMAIL_BRIEF_DRILLS,
  };
})();
