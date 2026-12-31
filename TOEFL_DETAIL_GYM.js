/* TOEFL_DETAIL_GYM.js — Минималистичный тренажёр генерации ПРОСТЫХ деталей на 4.0–4.5 (v14.11).
   Основан на реальных методиках ETS 2026, TST Prep и Reddit r/ToeflAdvice:
   - Для 4.0–4.5 НЕ нужны сложные C2-слова — нужны ПРОСТЫЕ, ЗРИМЫЕ ДЕТАЛИ!
   - Единая формула: [КТО / ГДЕ] + [ЧТО КОНКРЕТНО + ЦИФРА/ФАКТ] + [РЕЗУЛЬТАТ].
   - 60 уникальных коротких тренировок (24 Discussion + 18 Email + 18 Take an Interview).
   - Для Interview есть кнопка микрофона 🎤 (20 с → локальный Whisper распознаёт голос прямо в поле!).
   Автоматически пишет выполнение в studioLog (kind: "detail_gym", track: "disc"|"email"|"interview"). */
window.ETS_DETAIL_GYM = (function () {
  "use strict";

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const STYLE_ID = "etsDetailGymStyle";
  const CSS = `
.dg-wrap{display:grid;gap:12px}
.dg-bar{display:flex;flex-wrap:wrap;gap:7px;align-items:center}
.dg-pill{padding:7px 13px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg-card);color:var(--ink);font-size:13px;font-weight:800;cursor:pointer;min-height:36px;box-shadow:none}
.dg-pill.on{background:var(--ets-teal);color:#FFFFFF;border-color:var(--ets-teal)}
.dg-rule{padding:10px 13px;border-radius:11px;background:var(--surface-sub);border:1px solid var(--line);font-size:12.8px;line-height:1.5;color:var(--ink-soft)}
.dg-rule b{color:var(--ink)}
.dg-card{background:var(--bg-card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;box-shadow:var(--card-shadow);display:grid;gap:11px}
.dg-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.dg-tag{font-size:11.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--gold)}
.dg-bad{padding:11px 13px;border-radius:11px;background:var(--bad-bg);border:1px solid var(--bad-border);color:var(--bad-ink);font-size:14px;line-height:1.45}
.dg-bad b{font-size:11.5px;text-transform:uppercase;letter-spacing:.04em;display:block;margin-bottom:3px}
.dg-ask{padding:10px 13px;border-radius:11px;background:var(--gold-soft);border:1px solid var(--gold-border);color:var(--ink);font-size:13.5px;line-height:1.45}
.dg-chips{display:flex;flex-wrap:wrap;gap:6px}
.dg-chip{padding:5px 10px;border-radius:999px;border:1px solid var(--line-strong);background:var(--surface-sub);color:var(--ink);font-size:12.2px;font-weight:700;cursor:pointer;min-height:30px;box-shadow:none}
.dg-chip:hover{background:var(--ets-teal);color:#FFFFFF;border-color:var(--ets-teal)}
.dg-ta{width:100%;min-height:84px;padding:11px 13px;border-radius:12px;border:1.5px solid var(--line-strong);background:var(--bg-card);color:var(--ink);font:14.5px/1.55 'Inter',sans-serif;resize:vertical}
.dg-ta:focus{outline:none;border-color:var(--ets-teal)}
.dg-checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:7px}
.dg-chk{padding:7px 10px;border-radius:9px;font-size:12.5px;font-weight:700;border:1px solid var(--line)}
.dg-chk.ok{background:var(--ok-bg);border-color:var(--ok-border);color:var(--ok-ink)}
.dg-chk.warn{background:var(--warn-bg);border-color:var(--warn-border);color:var(--warn-ink)}
.dg-good{padding:11px 13px;border-radius:11px;background:var(--ok-bg);border:1px solid var(--ok-border);color:var(--ok-ink);font-size:14px;line-height:1.5}
.dg-rec{background:var(--bad);border-color:var(--bad);color:#FFFFFF}
`;

  function ensureStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* =========================================================================
     Универсальные детекторы простых деталей уровня 4.0–4.5 (без заумных слов!)
     ========================================================================= */
  // Цифры, размеры, даты, время, цены, дни недели, конкретные цвета/люди/места
  const RE_FACT = /\b(\d+|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|forty|fifty|hundred|half|percent|%|dollars?|\$|euros?|cents?|mm|cm|inches?|hours?|minutes?|mins?|seconds?|days?|weeks?|months?|years?|tomorrow|today|tonight|yesterday|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|morning|afternoon|evening|night|a\.?m\.?|p\.?m\.?|room\s+\d+|floor|black|white|blue|red|green|gray|grey|small|medium|large|size\s+[smlx]|nike|adidas|apple|youtube|github|python|zoom|gmail|whatsapp|chrome|edge|canvas|student\s+id|id\s+card|last\s+(?:week|month|year|semester|summer|winter|friday|tuesday|monday)|every\s+(?:day|morning|week|evening|night|saturday|sunday|month))\b/i;

  // Связка результата / объяснения / конкретной просьбы
  const RE_EFFECT = /\b(so|because|since|as|while|whereas|instead|but|which|when|if|helps?|helped|saves?|saved|cuts?|dropped|keeps?|allows?|allowed|makes?|made|lets?|means?|can|could|would|need|want|wanted|result|faster|easier|cheaper|better|less|more|avoid|finish|finished|passed|check|bring|send|meet|fix|replace|refund|borrow|open|opens|ready|pick up|worked|works|stopped|started|learned|understood|gives?|takes?|costs?|shows?|tested|clear|cleared|with\s+white|with\s+a)\b/i;

  // Слова-паразиты «воздуха», которые нельзя оставлять без замены на конкретику
  const RE_VAGUE = /\b(bad things?|good things?|nice things?|some things?|many things?|specific dimensions|sometime next week|something bad|very good for society|very interesting)\b/i;

  // Хелпер компактного создания карточки: проверяет 3 простых критерия деталей
  function mk(id, track, lens, topic, bad, ask, chips, good45, mustRe, mustLabel, minWords) {
    return { id, track, lens, topic, bad, ask, chips, good45, mustRe, mustLabel, minWords: minWords || 13 };
  }

  /* =========================================================================
     1. DISCUSSION (24 карточки · 4 линзы: Время, Деньги, Учёба/Работа, Стресс/Город)
     Все эталоны — ПРОСТОЙ, живой B1+/B2 английский на твёрдые 4.5–5.0!
     ========================================================================= */
  const DISC_ITEMS = [
    mk("dg-d01", "disc", "⏱ Время", "Онлайн-уроки vs очные занятия",
      "Online classes save a lot of time for students.",
      "Преврати в живой пример (КТО + ЦИФРА времени + РЕЗУЛЬТАТ). Можно выдумать правдоподобную цифру!",
      ["For instance, last month", "saved 40 minutes every morning", "so I could review"],
      "For instance, when I took an online math course last semester, I saved 40 minutes of bus travel every day, so I had extra time to do homework.",
      /\b(bus|commute|travel|train|walk|home|class|course|lecture|homework|sleep|study|video)\b/i,
      "Есть бытовая деталь (дорога / урок / дом / видео)"),

    mk("dg-d02", "disc", "💰 Деньги", "Курс личных финансов в вузе",
      "A finance class helps young people with money.",
      "Назови 1 конкретную трату + цифру (аренда, карта, еда, долг) и простой результат!",
      ["For instance, a first-year student", "$150 a month", "instead of paying late fees"],
      "For instance, when my cousin learned to make a simple monthly budget in college, she stopped ordering fast food every night and saved $150 a month for rent.",
      /\b(budget|rent|loan|debt|credit|card|food|coffee|bank|tax|save|saved|spend|spent|bill|bills)\b/i,
      "Есть финансовая деталь (бюджет / аренда / еда / карта / долг)"),

    mk("dg-d03", "disc", "🎓 Учёба", "ИИ-инструменты при написании эссе",
      "AI helps students improve their writing.",
      "Покажи простой шаг: [пишешь сам] → [что именно проверил ИИ] → [результат за неделю/экзамен]!",
      ["For instance, when I write", "check my grammar and articles", "within two weeks"],
      "For instance, after I write a practice essay myself, I ask an AI tool to highlight my missing articles and verb mistakes, so I make half as many errors on my next test.",
      /\b(draft|essay|grammar|mistake|mistakes|error|errors|article|articles|spelling|sentence|test|quiz|homework)\b/i,
      "Есть учебная деталь (черновик / ошибки / артикли / тест)"),

    mk("dg-d04", "disc", "🏙 Город", "Автобусные полосы вместо парковок",
      "Dedicated bus lanes are good for city traffic.",
      "Дай конкретное время в пути БЫЛО → СТАЛО (например, 45 → 20 минут) + реакцию людей!",
      ["For instance, after my city added", "dropped from 45 minutes to 20", "so my neighbor stopped driving"],
      "For instance, after my city added a bus lane on the main street last year, my morning trip to school dropped from 40 minutes to 20, so many drivers switched to the bus.",
      /\b(bus|lane|street|road|avenue|traffic|school|work|car|cars|driver|drivers|trip|commute|ride)\b/i,
      "Есть транспортная деталь (автобус / полоса / дорога / машины)"),

    mk("dg-d05", "disc", "🏛 Здания", "Модернизация старых зданий (твой пост!)",
      "It is fine to install air conditioners indoors.",
      "Разверни твою же идею с кондиционерами: ГДЕ именно + КАК поставили + какой РЕЗУЛЬТАТ для людей/туристов!",
      ["For instance, our 100-year-old library", "added quiet AC units inside", "so 40 students can study in July"],
      "For instance, our 90-year-old city library installed quiet AC units and new windows inside without changing the stone walls, so 40 students can study there comfortably even in July.",
      /\b(library|school|museum|wall|walls|window|windows|room|rooms|heat|heating|summer|winter|tourist|tourists|student|students|old|historic)\b/i,
      "Есть конкретное здание и эффект (библиотека / стены / окна / лето)"),

    mk("dg-d06", "disc", "💼 Работа", "Портфолио на GitHub vs резюме",
      "GitHub is better than a normal resume for finding a job.",
      "Покажи глазами рекрутера: ЧТО именно он откроет за 5 минут и ПОЧЕМУ позовёт на интервью!",
      ["For instance, when a student uploads", "a Python project with photos", "in five minutes"],
      "For instance, when a student uploads a real Python project with test photos to GitHub, a manager can check their actual skills in five minutes instead of guessing from a one-page resume.",
      /\b(code|project|python|manager|recruiter|company|employer|interview|resume|cv|skill|skills|photo|photos|website|app)\b/i,
      "Есть рабочая деталь (код / проект / рекрутер / резюме)"),

    mk("dg-d07", "disc", "🧠 Фокус", "Запрет телефонов в классе",
      "Phones distract students during school lessons.",
      "Назови конкретное действие с телефоном (уведомления, чат, игры) + что поменялось в классе!",
      ["For instance, when our physics teacher", "put phones in a box", "grades went up"],
      "For instance, when our physics teacher asked everyone to leave phones in a box during class last month, I stopped checking messages every 5 minutes and finally understood the formulas.",
      /\b(phone|phones|message|messages|notification|chat|app|screen|teacher|class|lesson|box|desk|focus|grade|grades|formula)\b/i,
      "Есть конкретика урока и телефона (сообщения / коробка / урок)"),

    mk("dg-d08", "disc", "🌿 Экология", "Плата за пластиковые пакеты в магазине",
      "A fee for plastic bags reduces pollution.",
      "Назови конкретную цену пакета (например, 20 центов) + как изменилась привычка покупателей!",
      ["For instance, when my local supermarket", "charged 20 cents per bag", "brought a cloth bag"],
      "For instance, when my local supermarket started charging 20 cents for each plastic bag, almost everyone in my building started carrying a reusable cloth bag in their backpack within two weeks.",
      /\b(bag|bags|plastic|cloth|reusable|shop|store|supermarket|grocery|backpack|checkout|trash|waste|buy|buying)\b/i,
      "Есть деталь магазина и привычки (супермаркет / пакет / рюкзак)"),

    mk("dg-d09", "disc", "⏱ Время", "4-дневная рабочая неделя",
      "A four-day workweek makes employees happier and more productive.",
      "Покажи на конкретном графике (Пн–Чт + свободная пятница): как человек работает и что делает в пятницу!",
      ["For instance, if office workers", "finish tasks from Monday to Thursday", "use Friday to rest"],
      "For instance, when a small IT team in my city switched to Monday through Thursday, workers wasted less time in long meetings and used Friday for doctor visits and rest, so output stayed 100% the same.",
      /\b(office|worker|workers|team|meeting|meetings|friday|rest|doctor|family|energy|focus|task|tasks|schedule|hour|hours)\b/i,
      "Есть деталь графика работы (встречи / пятница / команда / задачи)"),

    mk("dg-d10", "disc", "🚀 Наука", "Добыча на астероидах (твой пост из Arno!)",
      "Mining asteroids can cause bad things for our planet.",
      "Убери «bad things» и дай 1 простой реалистичный научный риск (обломки, спутники связи, научные образцы) + цифру/пример!",
      ["For instance, commercial mining", "could leave metal debris in orbit", "damage weather satellites"],
      "For instance, if private companies drill into asteroids without strict rules, flying rocks and metal debris could hit weather and GPS satellites that millions of people rely on every day.",
      /\b(space|orbit|satellite|satellites|gps|weather|rock|rocks|debris|sample|samples|scientist|scientists|probe|research|rules|law|laws)\b/i,
      "Есть реалистичная научная деталь (спутники / орбита / образцы / законы)"),

    mk("dg-d11", "disc", "🎓 Учёба", "Обязательное волонтёрство в школе",
      "Volunteering teaches teenagers useful life skills.",
      "Назови конкретное место (приют, парк, пожилые соседи) + сколько часов + какой реальный навык!",
      ["For instance, last summer I spent", "10 hours at an animal shelter", "learned teamwork"],
      "For instance, when my friend Alex spent 10 hours helping at a local food bank last summer, he learned how to organize deliveries and talk politely with strangers.",
      /\b(shelter|park|hospital|library|bank|elderly|neighbor|neighbors|clean|cleanup|tree|trees|teamwork|organize|event|community|help|helping)\b/i,
      "Есть конкретное место волонтёрства и навык"),

    mk("dg-d12", "disc", "💰 Деньги", "Бесплатные музеи для всех",
      "Free museums help more people learn about history.",
      "Укажи цену билета ($15–$20) и семью/студента: почему бесплатный вход меняет поведение!",
      ["For instance, a family of four", "saves $60 on tickets", "visit twice a month"],
      "For instance, when museum tickets cost $15 each, a family of four pays $60 just to enter, so free Sunday admission lets working parents bring their kids to art and history exhibits.",
      /\b(ticket|tickets|museum|family|families|parent|parents|kid|kids|child|children|student|students|art|history|exhibit|visit|free)\b/i,
      "Есть деталь цены и посетителей (билеты / семья / студенты / музей)"),

    mk("dg-d13", "disc", "🏙 Город", "Городские парки vs библиотеки",
      "Libraries are better than parks for local residents.",
      "Дай простой практический контраст (погода: зима/дождь + бесплатный Wi-Fi / тёплые столы)!",
      ["For instance, during five months of winter", "free Wi-Fi and warm desks", "prepare for exams"],
      "For instance, in cities with five months of cold winter and rain, parks stay empty, while a public library gives teenagers and elderly people free Wi-Fi, books, and warm study desks all year.",
      /\b(winter|rain|cold|snow|weather|wifi|wi-fi|internet|book|books|desk|desks|warm|quiet|park|parks|library|year|shade|heat)\b/i,
      "Есть конкретный городской фактор (зима / дождь / Wi-Fi / столы)"),

    mk("dg-d14", "disc", "💼 Работа", "Удалённая работа vs офис для новичков",
      "Working in an office helps new employees learn faster.",
      "Опиши конкретную 5-минутную ситуацию новичка в офисе vs ожидание ответа в чате!",
      ["For instance, when a new engineer", "walk over to a senior teammate", "in two minutes instead of waiting"],
      "For instance, when a junior designer gets stuck on a software bug in the office, she can ask a senior teammate at the next desk and solve it in 5 minutes instead of waiting 3 hours for an email reply.",
      /\b(desk|teammate|coworker|boss|manager|mentor|question|bug|email|chat|office|junior|new|solve|ask|reply)\b/i,
      "Есть конкретная офисная ситуация (коллега / вопрос / чат / 5 минут)"),

    mk("dg-d15", "disc", "🧠 Фокус", "Школьные занятия с 9:00 вместо 8:00",
      "Starting school later is better for teenagers' health.",
      "Укажи время подъёма/сна (например, 6:30 vs 7:30, 8 часов сна) + влияние на первый урок!",
      ["For instance, getting 45 extra minutes of sleep", "stay awake in first-period math", "fewer absences"],
      "For instance, when a high school moved its start time from 8:00 AM to 8:45 AM, students got an extra 45 minutes of sleep and made fewer careless mistakes during first-period math tests.",
      /\b(sleep|awake|tired|alarm|morning|period|lesson|math|physics|test|exam|focus|late|absent|bus)\b/i,
      "Есть деталь сна и первого урока (сон / утро / урок / тест)"),

    mk("dg-d16", "disc", "🎓 Учёба", "Оценки по проектам вместо одного финального экзамена",
      "Projects are a better way to test students than final exams.",
      "Сравни 1 стрессовый день экзамена (2 часа) с реальным проектом за 2 недели!",
      ["For instance, in a two-week lab project", "build a working prototype", "instead of memorizing facts for one day"],
      "For instance, when my biology class graded a two-week lab project instead of one 90-minute exam, students who got nervous during timed tests could still prove their real understanding.",
      /\b(project|lab|exam|test|grade|memorize|nervous|stress|prototype|report|presentation|understand|skill|skills)\b/i,
      "Есть контраст проекта и экзамена (проект / стресс / запоминание)"),

    mk("dg-d17", "disc", "💰 Деньги", "Ремонт электроники vs покупка новой",
      "Repairing old devices is much better than buying new ones.",
      "Сравни цену ремонта (например, замена батареи за $30) с ценой нового телефона ($700)!",
      ["For instance, replacing a laptop battery", "costs $40 instead of $800", "works two more years"],
      "For instance, when my phone battery slowed down after two years, replacing it at a local repair shop cost $35 instead of $700 for a new phone, and it worked like new for two more years.",
      /\b(battery|screen|phone|laptop|computer|repair|fix|shop|new|old|waste|trash|buy|buying|price|cost)\b/i,
      "Есть конкретная поломка и сравнение цены (батарея / экран / цена)"),

    mk("dg-d18", "disc", "🏙 Город", "Велодорожки и прокат велосипедов",
      "Bike lanes are useful for people living in big cities.",
      "Приведи конкретную дистанцию (3–5 км) + время или деньги на проезде!",
      ["For instance, for a short 3-kilometer trip", "takes 12 minutes by bike", "no parking fee"],
      "For instance, for a 3-kilometer trip to campus, riding a bike on a safe lane takes only 12 minutes, costs nothing for parking, and gives students daily exercise.",
      /\b(bike|bicycle|lane|kilometer|km|mile|miles|parking|campus|work|exercise|safe|traffic|helmet|ride|riding)\b/i,
      "Есть деталь поездки на велосипеде (дистанция / парковка / велодорожка)"),

    mk("dg-d19", "disc", "🎓 Учёба", "Учить второй иностранный язык в школе",
      "Learning a foreign language is very important today.",
      "Назови конкретную пользу для учёбы или работы (английский/испанский, статьи, стипендия, общение с клиентами)!",
      ["For instance, knowing English lets", "read engineering articles and apply", "win a university scholarship"],
      "For instance, when my older brother learned German in high school, he could read engineering manuals directly and won a summer internship in Munich that paid $1,200 a month.",
      /\b(english|spanish|german|french|chinese|language|university|scholarship|job|internship|article|articles|client|clients|travel|study)\b/i,
      "Есть конкретный язык и измеримый плюс (вуз / работа / статьи)"),

    mk("dg-d20", "disc", "🧠 Фокус", "Ограничение соцсетей для подростков",
      "Social media can be harmful for young teenagers.",
      "Назови конкретную привычку (скроллить 3 часа до полуночи) + прямой эффект на сон или учёбу!",
      ["For instance, scrolling short videos", "for three hours before midnight", "tired next morning"],
      "For instance, many 14-year-olds scroll short videos until 1:00 AM every night, which leaves them exhausted in class and cuts their reading concentration in half.",
      /\b(video|videos|scroll|scrolling|tiktok|instagram|screen|sleep|midnight|night|tired|homework|grade|grades|focus|hour|hours)\b/i,
      "Есть конкретная привычка в соцсетях и последствие"),

    mk("dg-d21", "disc", "💼 Работа", "Оплачиваемые vs бесплатные стажировки",
      "Companies should pay interns for their work.",
      "Объясни через реальные расходы студента (проезд, обед, жильё = $400/мес): кто выпадает без оплаты!",
      ["For instance, without a small stipend", "pay for rent and bus tickets", "low-income students cannot apply"],
      "For instance, a student who has to pay $300 a month for rent and bus passes simply cannot accept an unpaid summer internship, so only wealthy families get early career experience.",
      /\b(rent|food|lunch|bus|ticket|pay|paid|unpaid|salary|stipend|intern|interns|internship|family|families|wealthy|rich|poor|afford)\b/i,
      "Есть конкретный расход студента (аренда / еда / проезд / зарплата)"),

    mk("dg-d22", "disc", "🌿 Экология", "Налог на дешёвые авиабилеты vs инвестиции в поезда",
      "Trains are much better than planes for short trips.",
      "Сравни 300-км маршрут: поезд (из центра в центр за 2.5 часа без досмотра) vs аэропорт!",
      ["For instance, on a 300-kilometer route", "skip two hours of airport security", "arrive in the city center"],
      "For instance, on a 300-kilometer trip between two cities, a fast train takes 2.5 hours from city center to city center, while flying wastes two extra hours in airport security lines.",
      /\b(train|trains|plane|planes|flight|airport|security|check-in|center|station|ticket|carbon|fuel|route|trip|city|cities)\b/i,
      "Есть конкретное сравнение поезда и самолёта (аэропорт / центр / время)"),

    mk("dg-d23", "disc", "🎓 Учёба", "Маленькие группы (15 чел.) vs огромные лекции (200 чел.)",
      "Small university classes are better than big lecture halls.",
      "Покажи конкретную разницу для студента: задать вопрос прямо на паре + личная обратная связь!",
      ["For instance, in a class of 15 students", "ask a question immediately", "instead of sitting silently"],
      "For instance, in a seminar of 15 students, I can raise my hand and ask the professor to explain a hard physics step right away, whereas in a hall of 200 people most students stay silent.",
      /\b(professor|teacher|question|questions|hand|hall|seminar|group|feedback|silent|shy|explain|student|students|discuss)\b/i,
      "Есть конкретное действие на паре (вопрос / обратная связь / зал)"),

    mk("dg-d24", "disc", "⏱ Время", "Обязательные уроки программирования в школе",
      "Every high school student should learn basic coding.",
      "Покажи простой пример НЕ для программиста (автоматизировать таблицу в Excel за 5 минут вместо 2 часов)!",
      ["For instance, even a biology student", "write a 10-line Python script", "sort 500 lab numbers in seconds"],
      "For instance, even a biology or business student can write a 10-line Python script to clean 500 rows of lab data in seconds instead of fixing every cell by hand for two hours.",
      /\b(python|code|coding|script|excel|data|table|spreadsheet|automate|lab|business|biology|file|files|row|rows|cell|cells|computer)\b/i,
      "Есть прикладной пример кода (скрипт / таблица / данные)"),
  ];

  /* =========================================================================
     2. EMAIL (18 карточек · Конкретные детали для всех 3 буллетов ETS!)
     Убираем «specific dimensions» и «sometime next week» навсегда!
     ========================================================================= */
  const EMAIL_ITEMS = [
    mk("dg-e01", "email", "📐 Размеры", "Фото на визу (твоё письмо mega-e012!)",
      "I need official visa photos with specific dimensions for a university application.",
      "НЕ пиши «specific dimensions»! Назови точный размер (35×45 mm или 2×2 inches) + 1 требование (белый фон / матовая бумага)!",
      ["35 by 45 millimeters", "plain white background", "two printed and one digital copy"],
      "First, I wanted to share the exact photo rules: I need two printed copies and one digital file measuring 35 by 45 millimeters on a plain white background.",
      /\b(mm|millimeters?|cm|inches?|2x2|35x45|35\s*(?:by|x|×)\s*45|2\s*(?:by|x|×)\s*2|background|white|matte|digital|printed|passport|visa)\b/i,
      "Указаны реальные параметры фото (размер / фон / формат)"),

    mk("dg-e02", "email", "🧥 Приметы", "Потерянная куртка (твой Пробник #3!)",
      "I lost my jacket in the locker room. It is very important because it is expensive.",
      "Опиши 2 ЗРИМЫЕ приметы (цвет + размер / бренд / карман / нашивка), чтобы работник сразу её узнал!",
      ["a black Nike jacket, size M", "two white stripes on the sleeves", "small blue keychain inside the pocket"],
      "First, I wanted to share two clear details about my jacket: it is a black Nike windbreaker in size M with white stripes on the sleeves and a small university pin on the left pocket.",
      /\b(black|blue|red|green|white|gray|grey|size|nike|adidas|hood|zipper|stripe|stripes|pocket|logo|pin|tag|sleeve|sleeves|brand)\b/i,
      "Названы зримые приметы (цвет / размер / полосы / карман / бренд)"),

    mk("dg-e03", "email", "📅 2 времени", "Перенос пропущенного инструктажа / встречи",
      "I would like to attend a makeup session sometime next week.",
      "Никакого «sometime next week»! Назови 2 КОНКРЕТНЫХ дня недели и часа + вежливую гибкость!",
      ["Wednesday at 4:00 PM or Friday at 2:00 PM", "If that option does not fit your schedule"],
      "In addition, I would like to suggest meeting either on Wednesday at 4:00 PM or on Friday at 2:00 PM. If that option does not fit your schedule, I would be happy to adjust to another time.",
      /\b(monday|tuesday|wednesday|thursday|friday|saturday).{1,40}\b(monday|tuesday|wednesday|thursday|friday|saturday)\b/i,
      "Названы 2 конкретных дня недели + время"),

    mk("dg-e04", "email", "🔧 Поломка", "Сломанное отопление / кран в общежитии",
      "There is a problem in my dorm room. Please fix it soon.",
      "Назови номер комнаты, корпус, ЧТО именно сломалось и С КАКОГО ДНЯ — вежливо!",
      ["Room 215 in Oak Hall", "radiator has been completely cold", "since Monday evening"],
      "First, I wanted to share one specific detail regarding Room 215 in Oak Hall: the heater has stayed completely cold since Monday night, and the room drops below 14 degrees.",
      /\b(room|hall|dorm|floor|heater|heating|radiator|sink|shower|leak|water|cold|broken|light|lock|door)\b/i,
      "Есть точное место (комната/корпус) и суть поломки"),

    mk("dg-e05", "email", "💼 Стажировка", "Зачёт стажировки (твоё письмо из Arno!)",
      "I got an internship at a company and want to ask if it counts for my degree.",
      "Назови роль (junior analyst), название фирмы, часы в неделю (20–25 ч) и даты (June–August)!",
      ["as a junior data analyst at BrightWave", "25 hours per week from June to August"],
      "First, I wanted to share one specific detail regarding this offer: I will work 25 hours per week as a junior analyst at BrightWave Marketing from June 15 to August 20.",
      /\b(analyst|assistant|engineer|intern|developer|programmer|coder|software|designer|marketing|firm|company|lab|hours?|week|june|july|august|september|summer)\b/i,
      "Названы роль, компания и график/даты стажировки"),

    mk("dg-e06", "email", "📚 Улучшение", "Предложение для библиотеки кампуса",
      "I think the library should be better for students.",
      "Предложи 1 ЗРИМОЕ улучшение (розетки, лампы, часы до 22:00, переговорки) + конкретную пользу!",
      ["adding 10 extra power outlets", "extending hours until 10:00 PM", "as it would help students with laptops"],
      "In addition, I would like to suggest extending second-floor study hours until 10:00 PM during exam weeks, as it would give students without quiet rooms at home a calm place to prepare.",
      /\b(outlet|outlets|plug|lamp|lamps|light|hours?|10|9|11|evening|night|room|rooms|desk|desks|chair|chairs|wifi|wi-fi|quiet|printer|laptop)\b/i,
      "Названо 1 конкретное улучшение (розетки / часы / столы / лампы)"),

    mk("dg-e07", "email", "🩺 Справка", "Пропуск квиза по болезни",
      "I cannot come to class tomorrow because I am sick.",
      "Уточни конкретно: какой тест/день пропускаешь + факт справки от врача + что уже повторил сам!",
      ["Thursday's physics quiz", "high fever and a signed doctor's note", "can email a scanned copy"],
      "First, I wanted to share one specific detail regarding Thursday's physics quiz: I caught a 39-degree fever yesterday and have a signed doctor's note from the campus clinic, which I can send as a PDF.",
      /\b(quiz|exam|test|lab|fever|flu|clinic|doctor|note|certificate|pdf|scan|scanned|attached|thursday|tuesday|monday|wednesday|friday)\b/i,
      "Есть название теста/дня и упоминание справки от врача"),

    mk("dg-e08", "email", "📦 Заказ", "Ошибочная доставка учебника из магазина",
      "You sent me the wrong book. I need the right one.",
      "Укажи номер заказа (#4821), ЧТО пришло и ЧТО ты заказывал + попроси замену до пятницы!",
      ["Order #4821 placed on Monday", "received Biology 101 instead of Physics 101", "before Friday's lab"],
      "First, I wanted to share one specific detail regarding Order #4821: I ordered the Physics 101 textbook on Monday, but the box contained a Chemistry workbook instead.",
      /\b(order|#|number|receipt|book|textbook|edition|workbook|wrong|damaged|exchange|replace|refund|physics|math|chemistry|biology)\b/i,
      "Указан номер заказа/товар и в чём именно ошибка"),

    mk("dg-e09", "email", "🎸 Клуб", "Бронирование аудитории под мероприятие",
      "Our club wants to book a room for our meeting next week.",
      "Укажи точный день/время, сколько человек придёт (25–30) и какое оборудование нужно (проектор/столы)!",
      ["Room 204 on Friday from 4:00 to 6:00 PM", "around 25 students", "a projector and two power strips"],
      "First, I wanted to share one specific detail regarding our photography club showcase: we expect 25 students on Friday from 4:00 to 6:00 PM and will need a projector and four long tables.",
      /\b(room|hall|projector|screen|microphone|table|tables|chair|chairs|student|students|member|members|guest|guests|club|meeting|event|showcase)\b/i,
      "Есть число людей, время и нужное оборудование"),

    mk("dg-e10", "email", "❓ Двойной вопрос", "Часы выдачи И студенческий билет",
      "Can I pick up my lost laptop? Please reply.",
      "Склей ОБА вопроса (часы выдачи + нужен ли student ID) в 1 вежливый косвенный вопрос с прямым порядком слов!",
      ["Could you please let me know when the desk opens", "and whether I need to bring my student ID?"],
      "Could you please let me know when the lost-and-found desk opens tomorrow and whether I need to bring my student ID card to pick up the laptop?",
      /\bcould you (?:please )?let me know\b.+\b(whether|if)\b.+\b(id|card|receipt|passport|proof)\b/i,
      "Есть «Could you please let me know» + оба подвопроса (время + ID)"),

    mk("dg-e11", "email", "📝 Документы", "Справка о зачислении / выписка оценок",
      "I need a school document for a scholarship.",
      "Укажи ТОЧНО: какой документ, на каком языке, с печатью/PDF и к какой дате дедлайна!",
      ["an official grade transcript in English", "stamped PDF copy", "before January 15"],
      "First, I wanted to share one specific detail regarding my request: I need an official grade transcript for grades 10 and 11 in English with the school stamp before January 15.",
      /\b(transcript|certificate|letter|stamp|stamped|signed|english|pdf|copy|deadline|scholarship|university|application|grades?)\b/i,
      "Названы точный документ, формат (печать/PDF) и дедлайн"),

    mk("dg-e12", "email", "🤝 Альтернатива", "Вежливый отказ другу с полезной заменой",
      "Sorry, I cannot help with Saturday's festival because I am busy.",
      "Назови конкретную причину (семейный ужин / поездка) + предложи конкретную помощь ЗАРАНЕЕ (в пятницу)!",
      ["my grandfather's birthday out of town", "help set up posters on Friday afternoon"],
      "First, I wanted to share the reason: my family is driving out of town for my grandfather's 70th birthday on Saturday. However, I would be happy to print flyers or help set up tables on Friday afternoon.",
      /\b(family|birthday|trip|visit|exam|work|shift|friday|thursday|poster|posters|flyer|flyers|table|tables|online|prepare|setup|set up)\b/i,
      "Есть конкретная причина И помощь в другой день"),

    mk("dg-e13", "email", "💻 Техподдержка", "Не открывается файл / портал курса",
      "The website for our class does not work. Please help.",
      "Укажи ТОЧНО: какой файл/раздел (Week 4 CSV / Canvas), какую ошибку видишь и что ты уже попробовал (другой браузер)!",
      ["Week 4 homework PDF on Canvas", "shows Error 404", "tried both Chrome and Edge"],
      "First, I wanted to share one specific detail regarding the issue: when I click the Week 4 lab PDF on Canvas, it shows an Error 404 page, and I already tested it in both Chrome and Edge.",
      /\b(canvas|portal|link|file|pdf|csv|video|login|password|error|404|browser|chrome|edge|refresh|week|assignment|homework)\b/i,
      "Указаны конкретный файл/ошибка и что уже проверил сам"),

    mk("dg-e14", "email", "🚌 Экскурсия", "Вопросы по поездке от кафедры",
      "I want to join the field trip. Tell me the details.",
      "Задай 2 конкретных вопроса в 1 фразе: сколько стоит поездка (`costs`) и где встречаемся (`we meet`) — прямой порядок слов!",
      ["Could you please let me know how much the bus ticket costs", "and where the group meets on Saturday?"],
      "Could you please let me know how much the bus ticket costs for students and where the group meets on Saturday morning?",
      /\bcould you (?:please )?let me know\b.+\b(cost|costs|fee|price|pay)\b.+\b(where|meet|meets|bus|depart|leave|time)\b/i,
      "Есть 2 конкретных вопроса (цена + место/время) с прямым порядком"),

    mk("dg-e15", "email", "🍽 Столовая", "Отзыв о новом меню в столовой кампуса",
      "The food in the cafeteria is good, but please add more options.",
      "Похвали 1 конкретное блюдо + предложи 1 конкретную новинку (например, горячий суп после 18:00 или овощной салат)!",
      ["enjoy the grilled chicken wrap", "add one warm vegetarian soup after 6:00 PM"],
      "First, I really enjoy the fresh sandwiches at lunch. In addition, I would like to suggest keeping one warm vegetarian soup option available after 6:00 PM, as many students finish lab classes late.",
      /\b(soup|salad|sandwich|chicken|pasta|fruit|breakfast|lunch|dinner|vegetarian|vegan|hot|warm|fresh|menu|price|cafe|cafeteria)\b/i,
      "Есть конкретное блюдо и конкретное предложение"),

    mk("dg-e16", "email", "🧪 Лаборатория", "Запрос рекомендательного письма преподавателю",
      "Could you write a recommendation letter for my university application?",
      "Напомни 1 конкретный проект, который ты делал у этого преподавателя + точный дедлайн (January 20)!",
      ["my economics research paper from October", "online form due by January 20"],
      "First, I wanted to share one specific detail to make this easier: the university asks about my seminar research project from October, and their short online reference form is due by January 20.",
      /\b(project|lab|course|class|grade|research|robot|robotics|physics|form|link|deadline|due|january|february|cv|resume)\b/i,
      "Напомнил конкретный проект/предмет и указал дедлайн"),

    mk("dg-e17", "email", "🏋️ Спортзал", "Заморозка абонемента на каникулы",
      "I will be away for vacation and want to pause my gym membership.",
      "Укажи точные даты отъезда/возврата + спроси, есть ли комиссия за заморозку!",
      ["away from December 29 to January 18", "whether there is any freeze fee"],
      "First, I wanted to share my exact dates: I will be visiting my family from December 29 to January 18. Could you please let me know whether I can freeze my membership without an extra fee?",
      /\b(freeze|pause|hold|membership|fee|charge|cost|date|dates|january|december|july|august|vacation|holiday|away|return)\b/i,
      "Есть конкретные даты и вопрос об условиях/оплате"),

    mk("dg-e18", "email", "🎤 Гость", "Приглашение выпускника выступить в клубе",
      "Please come to our club to talk about your job.",
      "Назови тему выступления (20 минут + Q&A), 2 варианта даты и формат (очно или Zoom)!",
      ["a 20-minute talk about your design career", "either Tuesday or Thursday at 5:00 PM", "in person or on Zoom"],
      "In addition, I would like to suggest a short 20-minute talk about your career path followed by Q&A on either Tuesday or Thursday at 5:00 PM, in person or on Zoom.",
      /\b(talk|speech|session|q&a|career|startup|zoom|online|person|campus|club|minutes?|tuesday|thursday|wednesday|friday|monday)\b/i,
      "Есть тема, длительность и формат/даты выступления"),
  ];

  /* =========================================================================
     3. TAKE AN INTERVIEW (18 карточек · быстрые 20-сек примеры на 4.0–4.5!)
     Все 4 шага воронки ETS: Q1 Рутина · Q2 Выбор · Q3 Мнение · Q4 Будущее
     Можно печатать ИЛИ проговаривать вслух (🎤 Whisper)!
     ========================================================================= */
  const INTERVIEW_ITEMS = [
    mk("dg-i01", "interview", "Q1 · Рутина", "Как ты обычно добираешься до школы / на учёбу?",
      "I usually take the bus to school. It is normal and convenient.",
      "Добавь 3 простых факта (транспорт + сколько минут + что делаешь в дороге, например слушаешь слова) — за 2 фразы!",
      ["Every morning I take Bus 100", "takes about 25 minutes", "review English flashcards on my phone"],
      "Every morning I take the metro and a short bus ride, which takes about 25 minutes. During the trip, I put on my headphones and review 20 English flashcards on my phone.",
      /\b(bus|metro|subway|train|walk|bike|car|headphones|music|podcast|flashcards|read|phone|stop|station)\b/i,
      "Есть конкретный транспорт и занятие в дороге"),

    mk("dg-i02", "interview", "Q1 · Рутина", "Какое место в городе ты любишь посещать в свободное время?",
      "I like going to a park near my house because it is nice and quiet.",
      "Назови КОНКРЕТНОЕ занятие в этом месте + с кем и как часто (например, бегаю 30 минут по субботам)!",
      ["a quiet park near the river", "jog for 30 minutes every Saturday", "clear my head after exams"],
      "I really enjoy a quiet park near the river about 10 minutes from my apartment. Almost every Saturday morning, I go jogging there for 30 minutes to clear my head after a busy week of classes.",
      /\b(park|river|lake|cafe|library|pool|gym|jog|run|swim|walk|read|coffee|friend|friends|bench|tree|trees)\b/i,
      "Есть конкретное место и зримое занятие"),

    mk("dg-i03", "interview", "Q1 · Рутина", "Каким приложением или гаджетом ты пользуешься каждый день?",
      "I use my laptop every day because it helps me study.",
      "Назови 1 конкретную программу/функцию + сколько времени экономишь!",
      ["I use a flashcard app on my phone", "15 minutes every evening", "remember 30 new words"],
      "I use a simple flashcard app on my phone for 15 minutes every evening. It tracks which English words I forget and shows them again the next day, so I don't waste time reviewing easy words.",
      /\b(app|phone|laptop|calendar|notes|timer|youtube|python|fusion|cad|flashcard|flashcards|track|tracks|alarm|playlist)\b/i,
      "Названа конкретная функция гаджета/приложения"),

    mk("dg-i04", "interview", "Q1 · Рутина", "Как ты обычно отдыхаешь после сложного учебного дня?",
      "After school I like to relax at home and do some fun things.",
      "Убери «fun things»! Назови 1 конкретное действие (плавание 45 мин / сборка модели / прогулка с музыкой) + эффект!",
      ["go to the local swimming pool", "swim for 45 minutes", "sleep much better at night"],
      "Twice a week after heavy physics classes, I go to the local pool and swim for 45 minutes. It removes all the neck tension from sitting at a desk and helps me sleep much better.",
      /\b(swim|swimming|pool|walk|run|gym|music|guitar|game|games|cook|tea|book|movie|3d|printer|sleep|tension|desk)\b/i,
      "Названо конкретное хобби/действие и эффект"),

    mk("dg-i05", "interview", "Q2 · Выбор", "Учиться одному в тишине или в группе с одноклассниками?",
      "I prefer studying alone because I can focus better.",
      "Подкрепи 1 микро-историей из учёбы (например, вчера готовился к физике 2 часа без болтовни)!",
      ["For instance, last Tuesday before my physics test", "solved 15 problems in two hours", "without side conversations"],
      "I prefer studying alone because I stay focused. For instance, before my physics quiz last Tuesday, I solved 15 practice problems in two hours at my desk without getting pulled into side conversations.",
      /\b(physics|math|english|test|quiz|exam|problem|problems|desk|library|quiet|talk|chat|conversation|partner|group)\b/i,
      "Есть конкретный учебный пример (предмет / задачи / результат)"),

    mk("dg-i06", "interview", "Q2 · Выбор", "Покупать вещи онлайн или в обычном магазине?",
      "I prefer shopping online because it is faster and cheaper.",
      "Приведи 1 конкретную покупку (кроссовки / деталь для 3D-принтера / наушники) + цифру цены или времени!",
      ["For instance, last month I bought", "compared five prices in 10 minutes", "saved $25"],
      "I prefer buying electronics online because comparing prices takes minutes. Last month I needed a new computer mouse, checked five stores in 10 minutes, and saved $20 compared to the mall.",
      /\b(mouse|phone|shoes|jacket|book|laptop|headphones|part|parts|store|mall|price|prices|review|reviews|delivery|ship|shipping)\b/i,
      "Названа конкретная покупка и выигрыш в цене/времени"),

    mk("dg-i07", "interview", "Q2 · Выбор", "Смотреть фильмы дома или в кинотеатре?",
      "I like watching movies at home because it is more comfortable.",
      "Добавь 2 зримые детали (пауза / субтитры / тишина / цена билета $12)!",
      ["pause the movie anytime", "turn on English subtitles", "save $15 on tickets"],
      "I prefer watching movies at home because I control everything. For example, last weekend I watched a sci-fi film with English subtitles, paused twice to make tea, and saved $15 on tickets.",
      /\b(subtitle|subtitles|pause|screen|sound|popcorn|ticket|tickets|sofa|tea|snack|loud|crowd|quiet|home|theater|cinema)\b/i,
      "Есть конкретные детали просмотра (субтитры / пауза / билеты)"),

    mk("dg-i08", "interview", "Q2 · Выбор", "Жить в большом мегаполисе или в маленьком тихом городе?",
      "I prefer living in a big city because there are more opportunities.",
      "Назови 2 КОНКРЕТНЫЕ возможности (метро, библиотеки, музеи, стажировки, университеты)!",
      ["access to major libraries and universities", "metro gets me anywhere in 30 minutes"],
      "I prefer a big city because of the learning opportunities. In a major city, I can take the subway for 25 minutes to reach public libraries and attend career workshops that small towns simply don't have.",
      /\b(metro|subway|university|lab|labs|club|workshop|job|internship|museum|hospital|park|quiet|traffic|rent|city|town)\b/i,
      "Названы конкретные возможности города (метро / лаба / вуз)"),

    mk("dg-i09", "interview", "Q2 · Выбор", "Готовить еду дома или заказывать доставку?",
      "Cooking at home is better because it is healthier and cheaper.",
      "Сравни 1 реальный ужин (дома за 20 минут и $3 vs доставка за $15)!",
      ["cook pasta and chicken in 20 minutes", "costs about $3 instead of $15"],
      "Cooking at home saves a lot of money. For instance, I can make chicken and rice in 20 minutes for about $3, whereas ordering the same meal online costs $14 and often arrives cold.",
      /\b(cook|cooking|pasta|rice|chicken|egg|eggs|salad|soup|meal|dinner|breakfast|kitchen|delivery|cold|healthy|fresh|cheap)\b/i,
      "Есть конкретное блюдо и сравнение цены/времени"),

    mk("dg-i10", "interview", "Q3 · Мнение", "Почему сегодня всё больше людей работают удалённо?",
      "Remote work is popular because technology is good now.",
      "Дай 1 конкретный инструмент (Zoom/Slack) + 1 конкретную выгоду (экономия 2 часов дороги в день)!",
      ["video tools like Zoom", "save two hours of daily traffic", "companies spend less on office rent"],
      "Mostly because tools like Zoom and cloud docs make teamwork easy from anywhere. For example, my uncle works from home as a developer and saves almost two hours of daily traffic, while his company saves on office rent.",
      /\b(zoom|slack|cloud|internet|laptop|traffic|commute|rent|office|home|family|developer|company|companies|meeting|meetings)\b/i,
      "Есть конкретный инструмент или причина (Zoom / пробки / аренда)"),

    mk("dg-i11", "interview", "Q3 · Мнение", "Нужно ли школьникам подрабатывать летом?",
      "Summer jobs are useful because teenagers learn responsibility.",
      "Приведи простой пример летней работы (кафе, библиотека, курьер, репетиторство) + чему именно научился!",
      ["worked at a local cafe in July", "learned to handle customers and save $400"],
      "Yes, because earning your own money teaches real discipline. For instance, last July I worked part-time at a neighborhood coffee shop, which taught me how to handle busy shifts and manage my own budget.",
      /\b(cafe|shop|store|repair|print|printed|tutor|client|clients|customer|customers|deadline|deadlines|budget|boss|team|earn|earned|money)\b/i,
      "Назван конкретный вид подработки и навык"),

    mk("dg-i12", "interview", "Q3 · Мнение", "Как искусственный интеллект изменит образование через 5 лет?",
      "AI will change schools a lot and help teachers and students.",
      "Назови 1 конкретную задачу, которую ИИ возьмёт на себя (проверка тестов за 5 секунд / персональный план повторения)!",
      ["grade routine math quizzes in 5 seconds", "give every student a personal practice plan"],
      "I think AI will act like a personal tutor for every student. For example, teachers will grade 30 routine math quizzes in seconds and spend more time guiding real lab experiments.",
      /\b(tutor|teacher|teachers|quiz|quizzes|homework|feedback|lab|experiment|practice|plan|explain|grammar|math|grade|grading)\b/i,
      "Есть конкретный учебный сценарий применения ИИ"),

    mk("dg-i13", "interview", "Q3 · Мнение", "Стоит ли городам инвестировать больше денег в спортплощадки?",
      "Sports facilities are good for people's health in the city.",
      "Покажи конкретный эффект: бесплатный турник/корт во дворе → подростки двигаются вместо телефонов!",
      ["a free basketball court in my neighborhood", "30 teenagers play there every evening", "instead of sitting on phones"],
      "Definitely, because free outdoor courts get teenagers off their screens. Right after our district renovated a small basketball court last spring, about 25 local kids started playing there every evening after school.",
      /\b(court|field|gym|pool|track|basketball|football|soccer|run|running|screen|screens|phone|phones|teenager|teenagers|kid|kids|district|yard)\b/i,
      "Есть конкретный спорт-объект и зримый результат"),

    mk("dg-i14", "interview", "Q3 · Мнение", "Полезно ли путешествовать в другие страны молодым людям?",
      "Traveling abroad is interesting because you see new cultures.",
      "Дай 1 конкретный пример из поездки (конференция, общение на английском, еда, навигация в новом городе)!",
      ["when I visited another country for a student exchange", "spoke English all week", "became much more confident"],
      "Yes, because it forces you to solve real problems independently. For example, when a friend traveled abroad for a summer exchange, speaking English with students from 20 countries made him far more confident.",
      /\b(india|trip|flight|conference|competition|country|countries|airport|metro|hotel|food|english|language|confident|independent|student|students)\b/i,
      "Есть конкретный момент из поездки и личный вывод"),

    mk("dg-i15", "interview", "Q4 · 2 части", "Какой навык ты хочешь прокачать в следующем году — И как именно будешь это делать?",
      "Next year I want to improve my programming skills because they are useful.",
      "ЗАКРОЙ ОБЕ ЧАСТИ! ① Какой конкретный навык + ② КАК именно (сколько минут в день / какой проект)!",
      ["improve my public speaking and presentation skills", "practice 30 minutes every evening", "give two talks at our campus club"],
      "Next year I want to strengthen my public speaking and presentation skills. To do that, I plan to practice for 30 minutes every evening and present two short talks at our campus club by June.",
      /\b(plan|practice|every|daily|minutes?|hours?|build|course|book|video|project|c\+\+|python|ros|english|speak|speaking|write|cad)\b/i,
      "Закрыты ОБЕ части: конкретный навык И конкретный план действий"),

    mk("dg-i16", "interview", "Q4 · 2 части", "Как изменятся автомобили через 10 лет — И хотел бы ты иметь такую машину?",
      "Cars will be electric and smart in the future. Yes, I want it.",
      "ЗАКРОЙ ОБЕ ЧАСТИ! ① 1 конкретная фишка (зарядка за 10 мин / автопилот в пробках) + ② ПОЧЕМУ ты хочешь/не хочешь!",
      ["charge in 10 minutes and drive on highways", "I would definitely want one to save on gas"],
      "In ten years, most cars will be electric with fast 10-minute charging and safe highway autopilot. I would definitely want one because it cuts fuel costs in half and makes long winter drives much less tiring.",
      /\b(battery|charge|charging|autopilot|self-driving|fuel|gas|quiet|safe|highway|traffic|cost|costs|solar)\b/i,
      "Закрыты ОБЕ части: конкретная технология (зарядка/автопилот/топливо) И твоя причина"),

    mk("dg-i17", "interview", "Q4 · 2 части", "Какую экологическую проблему твой город должен решить первой — И как это сделать?",
      "My city has too much pollution. The government should fix it.",
      "ЗАКРОЙ ОБЕ ЧАСТИ! ① 1 конкретная проблема (пробки/мусор) + ② 1 конкретный шаг (контейнеры, электробусы, штрафы)!",
      ["plastic waste in apartment yards", "put clear recycling bins near every entrance"],
      "I think our city should focus on cutting bus and car exhaust in the center first. The easiest step is replacing older diesel buses with electric ones and adding two more dedicated bus lanes.",
      /\b(plastic|trash|waste|recycle|recycling|bin|bins|exhaust|air|bus|buses|electric|tree|trees|lane|lanes|fine|fines|park|parks|center)\b/i,
      "Закрыты ОБЕ части: конкретная проблема И конкретная мера"),

    mk("dg-i18", "interview", "Q4 · 2 части", "Если бы ты мог открыть маленький бизнес в кампусе, что бы это было — И кто были бы клиенты?",
      "I would open a small shop for students because they need many things.",
      "ЗАКРОЙ ОБЕ ЧАСТИ! ① Конкретный сервис (экспресс-3D-печать / ремонт ноутбуков / кофе у библиотеки) + ② КТО клиенты и ПОЧЕМУ придут!",
      ["a 3D-printing and laptop-repair desk", "engineering students before project deadlines"],
      "I would open a fast 3D-printing and laptop-repair corner near the engineering building. My main clients would be students who break a project part two nights before a deadline and need a $5 replacement fast.",
      /\b(print|printing|3d|repair|laptop|coffee|cafe|snack|tutor|bike|notes|engineering|student|students|client|clients|deadline|building|library)\b/i,
      "Закрыты ОБЕ части: конкретная идея И конкретные клиенты"),
  ];

  const ALL = { disc: DISC_ITEMS, email: EMAIL_ITEMS, interview: INTERVIEW_ITEMS };

  /* ---------------- Состояние тренажёра ---------------- */
  const ST = {
    track: "disc", // disc | email | interview
    queue: [],
    idx: 0,
    text: "",
    checked: null,
    showGood: false,
    // Запись голоса для Interview (20 с → локальный Whisper)
    recOn: false,
    recSec: 20,
    recTimer: null,
    recBusy: false,
    recStatus: "",
    mr: null,
    chunks: [],
    stream: null,
  };

  let mountEl = null;
  let onRecordCb = null;

  function doneIds(track) {
    const out = new Set();
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      (lab.studioLog || []).forEach((x) => {
        if (x && x.kind === "detail_gym" && x.id && (!track || x.track === track)) out.add(String(x.id));
      });
    } catch (_) {}
    return out;
  }

  function doneToday(track) {
    const out = new Set();
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      const localDay = (ts) => {
        const d = new Date(ts || 0);
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      };
      const td = localDay(Date.now());
      (lab.studioLog || []).forEach((x) => {
        if (x && x.kind === "detail_gym" && x.id && localDay(x.ts) === td && (!track || x.track === track)) out.add(String(x.id));
      });
    } catch (_) {}
    return out;
  }

  function buildQueue(track) {
    ST.track = ALL[track] ? track : (ST.track || "disc");
    const pool = ALL[ST.track].slice();
    const seen = doneIds(ST.track);
    const fresh = pool.filter((x) => !seen.has(x.id));
    const old = pool.filter((x) => seen.has(x.id));
    ST.queue = fresh.length ? [...fresh, ...old] : pool;
    ST.idx = 0;
    resetItem();
  }

  function curItem() {
    if (!ST.queue.length) buildQueue(ST.track);
    return ST.queue[ST.idx % ST.queue.length] || DISC_ITEMS[0];
  }

  function stopRec(abort) {
    if (ST.recTimer) { clearInterval(ST.recTimer); ST.recTimer = null; }
    if (abort && ST.mr && ST.mr.state === "recording") {
      try { ST.mr.onstop = null; ST.mr.stop(); } catch (_) {}
    }
    if (ST.stream) {
      try { ST.stream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      ST.stream = null;
    }
    ST.recOn = false;
  }

  function resetItem() {
    stopRec(true);
    ST.text = "";
    ST.checked = null;
    ST.aiCheck = null;
    ST.aiBusy = false;
    ST.showGood = false;
    ST.recSec = 20;
    ST.recBusy = false;
    ST.recStatus = "";
  }

  function evaluate(item, text) {
    const raw = String(text || "").trim();
    const wc = (raw.match(/[A-Za-z0-9']+/g) || []).length;
    const noVague = !RE_VAGUE.test(raw);
    const hasTopicDetail = item.mustRe ? item.mustRe.test(raw) : true;
    const hasFact = RE_FACT.test(raw);
    const hasEffect = RE_EFFECT.test(raw) && wc >= (item.minWords || 13);
    // Быстрый детектор явных грамматических ошибок (чтобы кривой английский НЕ получал молчаливые 3/3!)
    const hasGrammarTrap = /\b(much\s+more\s+easier|more\s+(?:better|easier|worse|bigger)|i\s+has|had\s+went|have\s+went|buyed|affectionately)\b|\b(even though|although|while)\b[^.!?]+\bbut\b|\bif\s+[a-z]+\s+would\b/i.test(raw);

    const results = [
      { label: item.mustLabel + (noVague ? "" : " (убери общие «bad/good things»!)"), ok: hasTopicDetail && noVague },
      { label: "Есть конкретная цифра / дата / время / размер / имя", ok: hasFact },
      { label: `Есть логика/результат и объём (≥ ${item.minWords || 13} слов · сейчас ${wc})`, ok: hasEffect },
    ];
    if (hasGrammarTrap) {
      results.push({ label: "Грамматическая ловушка! Проверь форму глагола / сравнение (had gone, bought, much easier, I have, без «Even though…but»)", ok: false });
    }
    const okCnt = results.filter((r) => r.ok).length;
    const maxCnt = results.length;
    const passed = okCnt === maxCnt && !hasGrammarTrap;
    // Не блокируем переход навсегда, если синоним не попал в regex — главное не меньше 10 слов и без явной ловушки
    const canAdvance = (passed || (okCnt >= 2 && wc >= 10 && noVague)) && !hasGrammarTrap;
    return { okCnt, maxCnt, wc, results, passed, canAdvance, hasGrammarTrap };
  }

  async function runAiGrammarCheck(item) {
    const raw = String(ST.text || "").trim();
    if (!raw || ST.aiBusy) return;
    ST.aiBusy = true;
    ST.aiCheck = null;
    ST.aiSec = 0;
    render();
    const secTick = setInterval(() => {
      ST.aiSec = (ST.aiSec || 0) + 1;
      const btn = mountEl && mountEl.querySelector("#dgAiBtn");
      if (btn) btn.textContent = `⏳ Qwen проверяет (${ST.aiSec} с)…`;
    }, 1000);
    try {
      const base = (window.ETS_AI && ETS_AI.loadCfg ? ETS_AI.loadCfg().serverUrl : "").replace(/\/$/, "");
      const ctrl = new AbortController();
      // Увеличенный таймаут (120 с): локальная Strata может прогревать кэш или ждать очередь
      const tm = setTimeout(() => ctrl.abort(), 120000);
      const resp = await fetch(base + "/api/check-grammar-sentence", {
        method: "POST",
        signal: ctrl.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: raw,
          mode: "detail",
          question: item.topic + ": " + item.ask,
          pattern: "Any accurate English tense with concrete details (no forced tense)",
          target_label: "Clean TOEFL Detail Sentence",
          is_spoken: ST.track === "interview",
        }),
      });
      clearTimeout(tm);
      clearInterval(secTick);
      let d = null;
      try { d = await resp.json(); } catch (_) {}
      if (resp.ok && d && d.ok) {
        ST.aiCheck = d;
        ST.aiBusy = false;
        render();
        return;
      }
      const srvErr = (d && d.error) ? String(d.error) : "";
      ST.aiCheck = { error: srvErr ? `Ошибка локального Qwen: ${srvErr}` : "Локальный Qwen сейчас недоступен (порт 8080)." };
    } catch (err) {
      clearInterval(secTick);
      const aborted = err && err.name === "AbortError";
      ST.aiCheck = {
        error: aborted
          ? "Локальный Qwen не ответил за 120 с — нажми ещё раз, базовая проверка деталей работает выше."
          : "Нет связи с локальным сервером TOEFL Lab (порт 7878) — запусти Start-TOEFL-Lab.bat.",
      };
    }
    ST.aiBusy = false;
    render();
  }

  function recordDone(item, okCnt) {
    if (!item) return;
    const entry = {
      kind: "detail_gym",
      track: item.track,
      id: item.id,
      correct: Number(okCnt || 3),
      max: 3,
      ts: Date.now(),
      complete: true,
    };
    if (typeof onRecordCb === "function") {
      try { onRecordCb(entry); } catch (_) {}
    }
  }

  async function toggleMic() {
    if (ST.recOn) {
      if (ST.mr && ST.mr.state === "recording") {
        try { ST.mr.stop(); } catch (_) {}
      }
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      ST.recStatus = "Микрофон недоступен в этом браузере — просто напечатай 1–2 фразы!";
      render();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      ST.stream = stream;
      ST.chunks = [];
      const mr = new MediaRecorder(stream);
      ST.mr = mr;
      ST.recOn = true;
      ST.recSec = 20;
      ST.recStatus = "🎙 Говори 1–2 простые фразы с деталями (20 с)…";
      mr.ondataavailable = (e) => { if (e.data && e.data.size > 0) ST.chunks.push(e.data); };
      mr.onstop = async () => {
        stopRec(false);
        const blob = new Blob(ST.chunks, { type: mr.mimeType || "audio/webm" });
        ST.recBusy = true;
        ST.recStatus = "⏳ Распознаю речь через локальный Whisper…";
        render();
        try {
          const reader = new FileReader();
          const b64 = await new Promise((res, rej) => {
            reader.onload = () => res(String(reader.result || "").split(",")[1] || "");
            reader.onerror = rej;
            reader.readAsDataURL(blob);
          });
          const base = (window.ETS_AI && ETS_AI.loadCfg ? ETS_AI.loadCfg().serverUrl : "").replace(/\/$/, "");
          const tCtrl = new AbortController();
          const tTm = setTimeout(() => tCtrl.abort(), 25000);
          const resp = await fetch(base + "/api/transcribe", {
            method: "POST",
            signal: tCtrl.signal,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ audio_b64: b64, mime: blob.type || "audio/webm" }),
          });
          clearTimeout(tTm);
          const data = await resp.json();
          const tr = String(data.text || data.transcript || "").trim();
          if (tr) {
            ST.text = tr;
            ST.checked = evaluate(curItem(), tr);
            ST.recStatus = "✓ Распознано! Проверь 3 критерия деталей ниже.";
          } else {
            ST.recStatus = "Речь не распознана — попробуй чуть громче или напечатай.";
          }
        } catch (_) {
          ST.recStatus = "Локальный Whisper недоступен — просто напечатай 1–2 фразы!";
        }
        ST.recBusy = false;
        render();
      };
      mr.start();
      ST.recTimer = setInterval(() => {
        ST.recSec = Math.max(0, ST.recSec - 1);
        const btn = document.getElementById("dgMicBtn");
        if (btn) btn.textContent = `⏹ Стоп (${ST.recSec} с)`;
        if (ST.recSec <= 0 && ST.mr && ST.mr.state === "recording") {
          try { ST.mr.stop(); } catch (_) {}
        }
      }, 1000);
      render();
    } catch (_) {
      ST.recStatus = "Нет доступа к микрофону — просто напечатай 1–2 фразы!";
      render();
    }
  }

  function render() {
    if (!mountEl || !mountEl.isConnected) return;
    ensureStyles();
    const item = curItem();
    const todayAll = doneToday(null).size;
    const doneTr = doneIds(ST.track).size;
    const totalTr = ALL[ST.track].length;
    const chk = ST.checked;

    mountEl.innerHTML = `<div class="dg-wrap">
      <div class="card" style="padding:13px 16px;display:grid;gap:10px">
        <div class="dg-top">
          <div>
            <h2 style="margin:0;font-size:16.5px">🎯 Тренажёр простых деталей на 4.0–4.5 (60 заданий)</h2>
            <div class="sub" style="margin-top:2px">Без заумных слов! Учимся за 20 секунд превращать «воздух» в 1–2 зримых факта</div>
          </div>
          <div class="row" style="gap:6px">
            <span class="pill ${todayAll >= 10 ? "p-ok" : "p-acc"}">Сегодня: ${todayAll}</span>
            <span class="pill">Пройдено: ${doneTr}/${totalTr}</span>
          </div>
        </div>

        <div class="dg-bar">
          <button type="button" class="dg-pill ${ST.track === "disc" ? "on" : ""}" data-dg-tr="disc">💬 Discussion (${DISC_ITEMS.length})</button>
          <button type="button" class="dg-pill ${ST.track === "email" ? "on" : ""}" data-dg-tr="email">✉️ Email (${EMAIL_ITEMS.length})</button>
          <button type="button" class="dg-pill ${ST.track === "interview" ? "on" : ""}" data-dg-tr="interview">🎙 Interview (${INTERVIEW_ITEMS.length})</button>
          <button type="button" class="sm ghost" id="dgSkipBtn" style="margin-left:auto">Пропустить ↷</button>
        </div>

        <div class="dg-rule">
          <b>Золотое правило ETS на 4.0–4.5:</b> экзаменатор <b>не проверяет правдивость</b>! Спокойно придумывай любую правдоподобную цифру, имя, размер или цену по формуле: <b>[КТО / ГДЕ] + [ЧТО КОНКРЕТНО + ЦИФРА] + [ПРОСТОЙ РЕЗУЛЬТАТ]</b>.
        </div>
      </div>

      <div class="dg-card">
        <div class="dg-top">
          <span class="dg-tag">${esc(item.lens)} · ${esc(item.topic)}</span>
          <span class="sub" style="font-weight:700">Карточка ${(ST.idx % ST.queue.length) + 1} из ${ST.queue.length}</span>
        </div>

        <div class="dg-bad">
          <b>❌ Слабо («воздух» на 2.5–3.0):</b>
          ${esc(item.bad)}
        </div>

        <div class="dg-ask">
          <b>🎯 Задание:</b> ${esc(item.ask)}
        </div>

        <div>
          <div class="sub" style="margin-bottom:5px;font-weight:700">Опорные детали (можно кликнуть, чтобы вставить, или придумать свои!):</div>
          <div class="dg-chips">
            ${(item.chips || []).map((c, ci) => `<button type="button" class="dg-chip" data-dg-chip="${ci}">+ ${esc(c)}</button>`).join("")}
          </div>
        </div>

        <textarea class="dg-ta" id="dgTa" placeholder="${ST.track === "interview" ? "Напиши 1–2 простые фразы ИЛИ нажми «🎤 Сказать вслух (20 с)»…" : "Напиши 1–2 простых предложения с конкретной деталью и цифрой…"}">${esc(ST.text)}</textarea>

        <div class="row" style="gap:8px;flex-wrap:wrap">
          ${ST.track === "interview" ? `<button type="button" class="sm ${ST.recOn ? "dg-rec" : "ghost"}" id="dgMicBtn" ${ST.recBusy ? "disabled" : ""}>${ST.recOn ? `⏹ Стоп (${ST.recSec} с)` : "🎤 Сказать вслух (20 с)"}</button>` : ""}
          <button type="button" class="sm" id="dgCheckBtn">✓ Проверить детали</button>
          <button type="button" class="sm ghost" id="dgAiBtn" ${ST.aiBusy ? "disabled" : ""}>${ST.aiBusy ? "⏳ Qwen проверяет…" : "🤖 Грамматика (Qwen)"}</button>
          <button type="button" class="sm ghost" id="dgModelBtn">${ST.showGood ? "▲ Скрыть пример" : "💡 Простой пример на 4.5"}</button>
          ${chk && chk.canAdvance ? `<button type="button" class="sm" id="dgNextBtn" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">✓ Зачесть и дальше →</button>` : ""}
        </div>

        ${ST.recStatus ? `<div class="sub" style="font-weight:700;color:var(--ets-teal)">${esc(ST.recStatus)}</div>` : ""}

        ${chk ? `
          <div class="dg-checks">
            ${chk.results.map((r) => `<div class="dg-chk ${r.ok ? "ok" : "warn"}">${r.ok ? "✓" : "⚠"} ${esc(r.label)}</div>`).join("")}
          </div>
        ` : ""}

        ${ST.aiCheck ? (ST.aiCheck.error ? `<div class="dg-bad">${esc(ST.aiCheck.error)}</div>` : `
          <div class="dg-good" style="display:grid;gap:8px;${ST.aiCheck.score_5 >= 4.5 && ST.aiCheck.grammar_ok ? "" : (ST.aiCheck.score_5 >= 4 ? "background:var(--surface-sub);border-color:var(--ets-teal);color:var(--ink)" : "background:var(--warn-bg);border-color:var(--warn-border);color:var(--ink)")}">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <b style="font-size:15px">Оценка TOEFL: ${ST.aiCheck.score_5}/5</b>
              <span class="pill ${ST.aiCheck.score_5 >= 4.5 ? "p-ok" : (ST.aiCheck.score_5 >= 4 ? "p-acc" : "")}">${ST.aiCheck.score_5 >= 4.5 ? "Отлично" : (ST.aiCheck.score_5 >= 4 ? "Зачёт 4.0+" : "Подправить")}</span>
              ${ST.aiCheck.verdict_ru ? `<span style="color:var(--ink)">${esc(ST.aiCheck.verdict_ru)}</span>` : ""}
            </div>
            ${(ST.aiCheck.errors && ST.aiCheck.errors.length) ? `
              <div style="padding:8px 11px;border-radius:10px;background:var(--bg-card);border:1px solid var(--line);display:grid;gap:5px">
                <b style="font-size:12.5px;color:var(--ink)">Что поправить (${ST.aiCheck.errors.length}):</b>
                ${ST.aiCheck.errors.map((e) => `<div style="font-size:13.5px"><b style="color:var(--bad-ink)">✕ ${esc(e.wrong)}</b> → <b style="color:var(--ok-ink)">${esc(e.fix)}</b>${e.why_ru ? ` <span class="sub">— ${esc(e.why_ru)}</span>` : ""}</div>`).join("")}
              </div>
            ` : (ST.aiCheck.score_5 >= 5 ? `<div style="font-size:13.5px"><b>✓ Ошибок нет — так и пиши на экзамене!</b></div>` : "")}
            ${ST.aiCheck.score_5 < 5 && ST.aiCheck.how_to_5_ru ? `<div style="padding:7px 10px;border-radius:9px;background:var(--bg-card);border:1px solid var(--gold-border);font-size:13.5px"><b>💡 По смыслу:</b> ${esc(ST.aiCheck.how_to_5_ru)}</div>` : ""}
            ${ST.aiCheck.corrected && ST.aiCheck.corrected.trim() !== (ST.text || "").trim() ? `
              <div style="padding:8px 11px;border-radius:10px;background:var(--bg-card);border:1px solid var(--ok-border);font-size:13.8px;line-height:1.5">
                <b style="color:var(--ok-ink);display:block;margin-bottom:2px">✏️ Твой вариант без ошибок (5/5):</b>
                ${esc(ST.aiCheck.corrected)}
              </div>
            ` : ""}
            ${ST.aiCheck.score_5 < 5 && (ST.aiCheck.natural_example || item.good45) ? `
              <div style="padding:8px 11px;border-radius:10px;background:var(--surface-sub);border:1px solid var(--line);font-size:13.5px;line-height:1.5">
                <b style="color:var(--ets-teal);display:block;margin-bottom:2px">💡 Как просто сказать на 5/5 (пример):</b>
                ${esc(ST.aiCheck.natural_example || item.good45)}
              </div>
            ` : ""}
          </div>
        `) : ""}

        ${ST.showGood ? `
          <div class="dg-good">
            <b style="display:block;margin-bottom:3px">✅ Простой рабочий пример на 4.5–5.0 (обычные слова!):</b>
            ${esc(item.good45)}
          </div>
        ` : ""}
      </div>
    </div>`;

    wire(item);
  }

  function goNext(markDone, item) {
    if (markDone && item) recordDone(item, ST.checked ? ST.checked.okCnt : 3);
    ST.idx = (ST.idx + 1) % Math.max(1, ST.queue.length);
    resetItem();
    render();
  }

  function wire(item) {
    if (!mountEl) return;
    mountEl.querySelectorAll("[data-dg-tr]").forEach((b) => {
      b.onclick = () => {
        if (ST.track === b.dataset.dgTr) return;
        buildQueue(b.dataset.dgTr);
        render();
      };
    });
    mountEl.querySelector("#dgSkipBtn")?.addEventListener("click", () => goNext(false, item));
    const ta = mountEl.querySelector("#dgTa");
    if (ta) {
      ta.addEventListener("input", () => { ST.text = ta.value; });
    }
    mountEl.querySelectorAll("[data-dg-chip]").forEach((b) => {
      b.onclick = () => {
        const chunk = (item.chips || [])[Number(b.dataset.dgChip)] || "";
        const prev = (ST.text || "").trim();
        ST.text = prev ? (prev + " " + chunk + " ") : (chunk + " ");
        render();
        const tEl = mountEl.querySelector("#dgTa");
        if (tEl) { tEl.focus(); tEl.selectionStart = tEl.selectionEnd = tEl.value.length; }
      };
    });
    mountEl.querySelector("#dgMicBtn")?.addEventListener("click", () => toggleMic());
    mountEl.querySelector("#dgCheckBtn")?.addEventListener("click", () => {
      const val = (mountEl.querySelector("#dgTa")?.value || ST.text || "").trim();
      ST.text = val;
      ST.checked = evaluate(item, val);
      render();
    });
    mountEl.querySelector("#dgAiBtn")?.addEventListener("click", () => {
      const val = (mountEl.querySelector("#dgTa")?.value || ST.text || "").trim();
      ST.text = val;
      ST.checked = evaluate(item, val);
      void runAiGrammarCheck(item);
    });
    mountEl.querySelector("#dgModelBtn")?.addEventListener("click", () => {
      ST.showGood = !ST.showGood;
      render();
    });
    mountEl.querySelector("#dgNextBtn")?.addEventListener("click", () => goNext(true, item));
  }

  function mount(container, onRecord) {
    mountEl = container;
    onRecordCb = onRecord || null;
    if (!ST.queue.length) buildQueue(ST.track);
    render();
  }

  function unmount() {
    stopRec(true);
    mountEl = null;
  }

  return {
    mount,
    unmount,
    setTrack: (tr) => { buildQueue(tr || "disc"); if (mountEl) render(); },
    evaluate,
    totalItems: () => DISC_ITEMS.length + EMAIL_ITEMS.length + INTERVIEW_ITEMS.length,
    ALL,
  };
})();
