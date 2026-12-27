/* TOEFL_CONTEXT_DRILL.js — Интерактивный тренажёр «Фразы в контексте и сборка примеров» (v14.4).
   Учит НЕ зубрить фразы списком, а мгновенно вставлять их в живой ответ и строить конкретные примеры на 4–5/5
   для Take an Interview и Academic Discussion / Email.
   3 боевых режима (24 уникальных задания):
   1) slots   — «Вставь фразу в живой ответ» (8 ответов × 3 слота с разбором ловушек + озвучка)
   2) builder — «Вода vs Пример на 5/5 + Собери свой пример» (8 тем: выбор сильного примера + конструктор своего)
   3) sprint  — «20-сек Спринт: прикрути пример к фразе» (8 тем + 4 универсальные сюжетные опоры + таймер + эталон) */
window.ETS_CONTEXT_DRILL = (function () {
  "use strict";

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const STYLE_ID = "etsContextDrillStyle";
  const CSS = `
.cd-wrap{display:grid;gap:12px}
.cd-top{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.cd-modes{display:flex;flex-wrap:wrap;gap:6px}
.cd-mbtn{padding:7px 12px;border-radius:10px;border:1px solid var(--line);background:var(--surface-sub);color:var(--mut);font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:none;min-height:34px}
.cd-mbtn.on{background:var(--ets-teal);color:#FFFFFF;border-color:var(--ets-teal)}
.cd-card{background:var(--bg-card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;box-shadow:var(--card-shadow)}
.cd-qbox{padding:12px 14px;border-radius:12px;background:var(--gold-soft);border:1px solid var(--gold-border);margin-bottom:12px}
.cd-qtag{font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--gold)}
.cd-qtext{font-size:15.5px;font-weight:700;color:var(--ink);margin-top:4px;line-height:1.45}
.cd-ans{font-size:15px;line-height:1.85;color:var(--ink);padding:14px 16px;border-radius:12px;background:var(--surface-sub);border:1px solid var(--line);margin-bottom:12px}
.cd-blank{display:inline-block;padding:2px 9px;margin:0 2px;border-radius:8px;border:1.5px dashed var(--ets-teal);background:var(--bg-card);color:var(--ets-teal);font-weight:800;cursor:pointer;transition:all .15s}
.cd-blank.active{border-style:solid;box-shadow:0 0 0 3px var(--gold-glow);background:var(--gold-soft)}
.cd-blank.ok{border-style:solid;border-color:var(--ok);background:var(--ok-bg);color:var(--ok-ink)}
.cd-blank.bad{border-style:solid;border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink)}
.cd-opts{display:grid;gap:8px;margin-top:8px}
.cd-opt{width:100%;text-align:left;padding:11px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg-card);color:var(--ink);font-size:14px;line-height:1.45;cursor:pointer;box-shadow:none;min-height:auto;transition:border-color .14s,background .14s}
.cd-opt:hover:not(:disabled){border-color:var(--ets-teal);background:var(--bg-hover);transform:none;filter:none;box-shadow:none}
.cd-opt.ok{border-color:var(--ok);background:var(--ok-bg);color:var(--ok-ink);font-weight:700}
.cd-opt.bad{border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink)}
.cd-opt-ru{display:block;font-size:12px;color:var(--mut);margin-top:2px;font-weight:500}
.cd-why{margin-top:8px;padding:10px 12px;border-radius:10px;font-size:13px;line-height:1.45}
.cd-why.ok{background:var(--ok-bg);border:1px solid var(--ok-border);color:var(--ok-ink)}
.cd-why.bad{background:var(--bad-bg);border:1px solid var(--bad-border);color:var(--bad-ink)}
.cd-formula{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.cd-fchip{padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:var(--surface-sub);border:1px solid var(--line);color:var(--ink)}
.cd-fchip b{color:var(--ets-teal)}
.cd-starters{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.cd-stbtn{padding:6px 11px;border-radius:999px;border:1px solid var(--gold-border);background:var(--gold-soft);color:var(--ink);font-size:12.5px;font-weight:700;cursor:pointer;min-height:32px;box-shadow:none}
.cd-stbtn:hover{background:var(--ets-teal);color:#FFFFFF;border-color:var(--ets-teal)}
.cd-stbtn.picked{background:var(--ets-teal);color:#FFFFFF;border-color:var(--ets-teal)}
.cd-ta{width:100%;min-height:86px;padding:11px 13px;border-radius:12px;border:1.5px solid var(--line-strong);background:var(--bg-card);color:var(--ink);font:14.5px/1.55 'Inter',sans-serif;resize:vertical}
.cd-ta:focus{outline:none;border-color:var(--ets-teal)}
.cd-timer-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 14px;border-radius:12px;background:var(--surface-sub);border:1px solid var(--line);margin:10px 0}
.cd-clock{font-family:'JetBrains Mono',monospace;font-size:24px;font-weight:900;color:var(--ets-teal)}
.cd-clock.low{color:var(--bad)}
.cd-stories{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:7px;margin-top:8px}
.cd-story{padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--surface-sub);font-size:12px;line-height:1.4;color:var(--ink-soft)}
.cd-story b{display:block;color:var(--ink);font-size:12.5px;margin-bottom:2px}
.cd-check-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:7px;margin-top:10px}
.cd-chk{padding:7px 10px;border-radius:9px;font-size:12.5px;font-weight:700;border:1px solid var(--line)}
.cd-chk.ok{background:var(--ok-bg);border-color:var(--ok-border);color:var(--ok-ink)}
.cd-chk.warn{background:var(--warn-bg);border-color:var(--warn-border);color:var(--warn-ink)}
`;

  function ensureStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* =========================================================================
     РЕЖИМ 1: «Вставь фразу в живой ответ» (8 реальных тем TOEFL × 3 слота)
     ========================================================================= */
  const SLOT_ITEMS = [
    {
      id: "ctx-slot-1",
      mode: "slots",
      badge: "Speaking Q1 · Описание рутины",
      question: "Describe a typical busy weekday for you and explain how you manage your tasks.",
      segments: [
        "",
        " I start my morning at seven and write down three main priorities on paper. ",
        " I had two major tests and a lab deadline on the same Thursday, so I broke the work into forty-minute blocks. ",
        " I feel much calmer and rarely miss a deadline.",
      ],
      slots: [
        {
          role: "Слот 1 · Описание (НЕ выбор!)",
          answer: 0,
          options: [
            { en: "In my everyday routine,", ru: "В моей обычной рутине…", okWhy: "Точно! Вопрос просит ОПИСАТЬ обычный день — здесь нужна фраза описания, а не выбора." },
            { en: "If I had to choose, I would strongly lean toward", ru: "Если бы пришлось выбирать, я бы склонился к…", why: "Ловушка! В вопросе НЕТ выбора A или B — эта фраза собьёт логику на Q1." },
            { en: "At the end of the day,", ru: "В конечном счёте…", why: "Это фраза для финального вывода на 40-й секунде, а не для старта." },
            { en: "While Maya makes a good point,", ru: "Хотя Майя приводит хороший аргумент…", why: "Это шаблон для Academic Discussion, на интервью собеседника Maya нет." },
          ],
        },
        {
          role: "Слот 2 · Запуск конкретного примера",
          answer: 1,
          options: [
            { en: "On the other hand, we have to remember that", ru: "С другой стороны, надо помнить, что…", why: "Дальше идёт личная история про прошлый месяц, а не противоположный аргумент." },
            { en: "Just last month, for example,", ru: "Буквально в прошлом месяце, например,…", okWhy: "Идеально! Мгновенно запускает живую историю в Past Simple с конкретным днём (Thursday)." },
            { en: "In conclusion, I definitely believe that", ru: "В заключение я точно считаю, что…", why: "Слишком рано для вывода — здесь начинается пример." },
            { en: "Could you please let me know whether", ru: "Не могли бы вы сообщить мне, возможно ли…", why: "Это вежливая фраза для Write an Email." },
          ],
        },
        {
          role: "Слот 3 · Эффект / итог из примера",
          answer: 2,
          options: [
            { en: "Off the top of my head, I would say", ru: "Навскидку я бы сказал…", why: "Это стартовый филлер, когда вопрос застал врасплох, не вывод." },
            { en: "To give you a quick example,", ru: "Чтобы привести быстрый пример…", why: "Пример уже рассказан выше — теперь нужен его результат." },
            { en: "Because of that habit,", ru: "Благодаря этой привычке…", okWhy: "Супер! Логично связывает конкретный случай с личным результатом в конце ответа." },
            { en: "The first and biggest reason is", ru: "Первая и главная причина…", why: "Конец ответа, а не ввод первой причины." },
          ],
        },
      ],
    },
    {
      id: "ctx-slot-2",
      mode: "slots",
      badge: "Speaking Q2 · Выбор A или B",
      question: "Would you rather study alone in a quiet room or study with classmates in a group? Why?",
      segments: [
        "",
        " study alone in a quiet room, at least when I am learning a brand-new topic. ",
        " I can control my own pace and pause whenever something is confusing. ",
        " when I prepared for my physics exam last term, studying alone for two hours let me finish twice as many practice problems as in a group.",
      ],
      slots: [
        {
          role: "Слот 1 · Чёткий выбор за 5 секунд",
          answer: 1,
          options: [
            { en: "In my everyday routine, I sometimes", ru: "В моей рутине я иногда…", why: "Размыто! Вопрос требует чёткого выбора (Would you rather A or B?)." },
            { en: "If I had to choose, I would definitely prefer to", ru: "Если бы пришлось выбирать, я бы точно предпочёл…", okWhy: "Идеально! Сразу даёт прямой выбор + Second Conditional (плюс к грамматике)." },
            { en: "Looking back on it, that taught me to", ru: "Оглядываясь назад, это научило меня…", why: "Это вывод после примера, а не начало ответа." },
            { en: "As for the second part of your question,", ru: "Что касается второй части вопроса…", why: "Мы ещё не ответили на первую часть!" },
          ],
        },
        {
          role: "Слот 2 · Главная причина",
          answer: 0,
          options: [
            { en: "The primary reason I see it that way is simply that", ru: "Главная причина, почему я так считаю, просто в том, что…", okWhy: "Отлично! Взрослая связка на 11 слов без пауз и «because because»." },
            { en: "For all of these reasons, I think", ru: "По всем этим причинам я думаю…", why: "Причины ещё не названы — это фраза для концовки." },
            { en: "Just last week, for example,", ru: "Буквально на прошлой неделе, например…", why: "Дальше идёт общее объяснение (control my own pace), а не история из прошлой недели." },
            { en: "I look forward to hearing from you because", ru: "С нетерпением жду ответа, потому что…", why: "Это подпись для Write an Email." },
          ],
        },
        {
          role: "Слот 3 · Ввод личного примера",
          answer: 2,
          options: [
            { en: "At the end of the day, what matters most is", ru: "В конечном счёте важнее всего…", why: "Дальше стоит конкретное «when I prepared for my physics exam last term» — нужен мостик к примеру!" },
            { en: "On the other hand, some people argue that", ru: "С другой стороны, некоторые спорят, что…", why: "Дальше не контраргумент, а подтверждающий личный пример." },
            { en: "A good example from my own routine is", ru: "Хороший пример из моей рутины — это…", okWhy: "В точку! Плавно сшивает причину с конкретным случаем (physics exam, two hours)." },
            { en: "To put it another way,", ru: "Другими словами…", why: "Это перефраз, если забыл слово, а здесь начинается реальный пример." },
          ],
        },
      ],
    },
    {
      id: "ctx-slot-3",
      mode: "slots",
      badge: "Speaking Q3 · Двухчастный вопрос!",
      question: "Do you think public libraries are still useful today, and how could they attract more young visitors?",
      segments: [
        "",
        " public libraries are still valuable because they give everyone free access to quiet space and reliable sources. ",
        " last winter our school library hosted a free workshop on exam writing, and almost thirty students showed up. ",
        " libraries could attract more young people by adding evening study rooms and high-speed charging desks.",
      ],
      slots: [
        {
          role: "Слот 1 · Взвешенный старт Q3",
          answer: 2,
          options: [
            { en: "I am writing to ask for some information about", ru: "Я пишу, чтобы спросить информацию о…", why: "Это старт электронного письма (Email)." },
            { en: "Looking back on it, that taught me that", ru: "Оглядываясь назад, это научило меня…", why: "Нельзя оглядываться назад в первом предложении до примера." },
            { en: "The way I see it, there is no doubt that", ru: "Как я это вижу, нет сомнений, что…", okWhy: "Живой естественный старт носителя для вопроса с мнением (Do you think…)." },
            { en: "Just yesterday, I went to", ru: "Буквально вчера я ходил в…", why: "Нельзя начинать Q3 с примера без прямого ответа «да/нет»." },
          ],
        },
        {
          role: "Слот 2 · Конкретный пример (уровень 5.5)",
          answer: 0,
          options: [
            { en: "A good case in point is when", ru: "Наглядный пример — когда…", okWhy: "Сильный оборот C1! Идеально подходит перед «last winter our school library hosted…»." },
            { en: "As a result, students can", ru: "В результате студенты могут…", why: "Дальше идёт пример из прошлой зимы, а не следствие." },
            { en: "On the other hand, libraries are", ru: "С другой стороны, библиотеки…", why: "Здесь подтверждение тезиса, а не контраст." },
            { en: "So overall, that is why", ru: "Так что в целом вот почему…", why: "Слишком рано для вывода — впереди ещё 2-я часть вопроса!" },
          ],
        },
        {
          role: "Слот 3 · Закрываем 2-ю часть вопроса!",
          answer: 1,
          options: [
            { en: "The first and biggest reason for me is", ru: "Первая и главная причина…", why: "Ты уже ответил на 1-ю часть — пора перейти ко 2-й («how could they attract»)." },
            { en: "As for the second part of your question, I would say that", ru: "Что касается второй части вопроса, я бы сказал, что…", okWhy: "ГЛАВНЫЙ ЛАЙФХАК Take an Interview! Показывает экзаменатору, что ты закрыл ОБЕ части." },
            { en: "For instance, in my own experience,", ru: "Например, по моему опыту…", why: "Дальше идёт предложение решения («adding evening study rooms»), а не пример из прошлого." },
            { en: "Personally, it helps me feel relaxed because", ru: "Лично мне это помогает расслабиться…", why: "Не отвечает на вопрос «как привлечь молодых посетителей»." },
          ],
        },
      ],
    },
    {
      id: "ctx-slot-4",
      mode: "slots",
      badge: "Speaking Q4 · Общество и технологии",
      question: "Some people think smartphones make teenagers less social, while others say phones help them stay connected. What do you think?",
      segments: [
        "",
        " smartphones actually help teenagers stay connected when used with clear limits. ",
        " when my friend moved to another city last summer, we kept talking every weekend and even solved homework together online. ",
        " finding a healthy balance between screen time and face-to-face meetings.",
      ],
      slots: [
        {
          role: "Слот 1 · Взвешенный старт для Q4 (2 стороны)",
          answer: 0,
          options: [
            { en: "There are clearly valid arguments on both sides, but overall I would say that", ru: "У обеих сторон есть веские аргументы, но в целом я бы сказал, что…", okWhy: "Идеально для Q4 «Some people think X, while others say Y» — зрелый академический старт!" },
            { en: "In my everyday routine, I usually", ru: "В моей рутине я обычно…", why: "Вопрос не про твой распорядок дня, а про спор двух точек зрения." },
            { en: "I would really appreciate it if", ru: "Я был бы очень признателен, если бы…", why: "Это вежливая просьба из Write an Email." },
            { en: "Because of that, I feel confident that", ru: "Из-за этого я уверен, что…", why: "Нельзя начинать ответ с «Because of that» — ещё не было причины!" },
          ],
        },
        {
          role: "Слот 2 · Личный пример для Q4",
          answer: 2,
          options: [
            { en: "So overall, that is the main reason why", ru: "Так что в целом вот главная причина…", why: "Это закрытие ответа, а впереди история про друга." },
            { en: "Looking at the bigger picture,", ru: "Если смотреть на картину шире…", why: "История про конкретного друга — это сужение к примеру, а не широкая картина." },
            { en: "To give you a quick example from my own life,", ru: "Чтобы привести быстрый пример из моей жизни…", okWhy: "Безупречно! Мгновенно переводит абстрактный Q4 в живую историю про переезд друга." },
            { en: "Unlike Alex, I believe that", ru: "В отличие от Алекса, я считаю…", why: "На устном интервью нет студента Алекса." },
          ],
        },
        {
          role: "Слот 3 · Взрослая точка на 40-й секунде",
          answer: 1,
          options: [
            { en: "The first reason is simply that", ru: "Первая причина просто в том, что…", why: "Это конец ответа, после него идёт «finding a healthy balance…»." },
            { en: "At the end of the day, what matters most is", ru: "В конечном счёте важнее всего…", okWhy: "Грамматически и по смыслу 10/10: «what matters most is finding a healthy balance»!" },
            { en: "Just last month, for example,", ru: "Буквально в прошлом месяце, например…", why: "На 40-й секунде уже не начинаем новый пример — закрываем мысль." },
            { en: "Off the top of my head,", ru: "Навскидку…", why: "Неподходящий тон для финального вывода." },
          ],
        },
      ],
    },
    {
      id: "ctx-slot-5",
      mode: "slots",
      badge: "Academic Discussion · Реакция + пример",
      question: "Professor: Should cities invest more money in public buses or in expanding highways for private cars? (Maya supports highways.)",
      segments: [
        "",
        " investing in modern public buses is the smarter choice for most growing cities. ",
        " when my city added a dedicated bus lane along the main avenue last year, my morning trip to school dropped from forty minutes to twenty-five. ",
        " buses reduce traffic jams and air pollution for everyone, not just car owners.",
      ],
      slots: [
        {
          role: "Слот 1 · Мягкий контраст с другим студентом",
          answer: 1,
          options: [
            { en: "I agree with Maya that highways are great, so", ru: "Я согласен с Майей про шоссе, поэтому…", why: "Дальше ты защищаешь АВТОБУСЫ — это противоречит согласию с Майей!" },
            { en: "While Maya makes a good point about drivers' convenience, I still think that", ru: "Хотя Майя приводит хороший довод про удобство водителей, я всё же считаю, что…", okWhy: "Идеальная реакция в Discussion: уважительно упомянул Майю по имени и чётко заявил свою позицию." },
            { en: "Off the top of my head, I would probably say", ru: "Навскидку я бы, пожалуй, сказал…", why: "Слишком разговорно для письменного Academic Discussion." },
            { en: "I am writing to let you know that", ru: "Я пишу, чтобы сообщить вам, что…", why: "Это шаблон для Email, не для дискуссии." },
          ],
        },
        {
          role: "Слот 2 · Конкретный пример с цифрами",
          answer: 0,
          options: [
            { en: "For example, in my own experience as a student,", ru: "Например, по моему собственному опыту ученика,…", okWhy: "Точно! Сразу даёт личную конкретику с цифрами (40 мин → 25 мин) — за это ETS ставит 4–5/5." },
            { en: "For all of these reasons,", ru: "По всем этим причинам…", why: "Это концовка, а дальше идёт конкретный случай." },
            { en: "What I am trying to say is", ru: "То, что я пытаюсь сказать…", why: "Это устный филлер, в письменном Discussion выглядит небрежно." },
            { en: "Please let me know if", ru: "Пожалуйста, дайте знать, если…", why: "Это фраза для Email." },
          ],
        },
        {
          role: "Слот 3 · Вывод (долгосрочный эффект)",
          answer: 2,
          options: [
            { en: "As for the second part of your question,", ru: "Что касается второй части вопроса…", why: "В этом вопросе нет второй части — нужен итог." },
            { en: "I have not thought about that much before, but", ru: "Я раньше об этом особо не думал, но…", why: "Недопустимо для письменного академического поста." },
            { en: "In the long run, the benefits are much bigger because", ru: "В долгосрочной перспективе плюсы намного больше, потому что…", okWhy: "Сильное зрелое завершение для Academic Discussion!" },
            { en: "In my everyday routine,", ru: "В моей обычной рутине…", why: "Не подходит для обобщающего вывода про весь город." },
          ],
        },
      ],
    },
    {
      id: "ctx-slot-6",
      mode: "slots",
      badge: "Academic Discussion · Зрелый баланс",
      question: "Professor: Should high schools allow students to use AI tools when writing essays? (Liam says ban AI completely.)",
      segments: [
        "",
        " schools should teach students how to use AI responsibly instead of banning it completely. ",
        " when I write practice essays in English, using a tool to spot grammar mistakes after I finish my own draft helps me remember the rules much faster. ",
        " clear guidelines on citing help and doing the main writing independently.",
      ],
      slots: [
        {
          role: "Слот 1 · Реакция на Лиама",
          answer: 2,
          options: [
            { en: "I hope you are doing well, and I think", ru: "Надеюсь, у тебя всё хорошо, и я думаю…", why: "Дружеское приветствие из Email неуместно в Academic Discussion." },
            { en: "Just last month, for example,", ru: "Буквально в прошлом месяце…", why: "Не начинай пост с примера без тезиса!" },
            { en: "Unlike Liam, I believe the long-term impact matters much more, so", ru: "В отличие от Лиама, я считаю, что долгосрочный эффект важнее, поэтому…", okWhy: "Блестяще! Сразу видна дискуссия с однокурсником + ясная позиция." },
            { en: "At the end of the day,", ru: "В конечном счёте…", why: "Разговорная концовка, не лучший старт." },
          ],
        },
        {
          role: "Слот 2 · Пример из учёбы",
          answer: 1,
          options: [
            { en: "For all of these reasons,", ru: "По всем этим причинам…", why: "Дальше идёт реальный учебный пример, а не вывод." },
            { en: "For instance, in my own study routine,", ru: "Например, в моей собственной учёбе,…", okWhy: "Точно! Переводит спор в конкретную практику (проверка грамматики после черновика)." },
            { en: "On the other hand, some schools", ru: "С другой стороны, некоторые школы…", why: "Здесь аргумент В ПОЛЬЗУ своей позиции, а не против." },
            { en: "Could you please reply before Friday", ru: "Не могли бы вы ответить до пятницы…", why: "Это дедлайн из Email." },
          ],
        },
        {
          role: "Слот 3 · Зрелый баланс на Band 5.5–6.0",
          answer: 0,
          options: [
            { en: "The key is not to ban technology, but to set", ru: "Ключ не в том, чтобы запретить технологию, а в том, чтобы задать…", okWhy: "Конструкция на Band 6.0! Идеально стыкуется с «clear guidelines…»." },
            { en: "Looking back on it, that experience taught me", ru: "Оглядываясь назад, этот опыт научил меня…", why: "Грамматически не стыкуется с «clear guidelines» (нужен глагол set)." },
            { en: "What I mean is, it is the kind of thing", ru: "Я имею в виду, это такая штука…", why: "Слишком разговорно для письменной работы." },
            { en: "First of all, I strongly agree that", ru: "Прежде всего я полностью согласен…", why: "Это начало текста, а не финальное предложение." },
          ],
        },
      ],
    },
    {
      id: "ctx-slot-7",
      mode: "slots",
      badge: "Speaking Q2 · Спортивный / личный опыт",
      question: "Do you prefer learning a practical skill from a video tutorial or from an instructor in person?",
      segments: [
        "",
        " learn a practical skill from an instructor in person, especially at the beginning. ",
        " a teacher can spot small mistakes immediately before they turn into bad habits. ",
        " when I started swimming laps regularly, my coach fixed my breathing technique in five minutes, whereas watching videos for two weeks had not helped at all.",
      ],
      slots: [
        {
          role: "Слот 1 · Взрослый старт с выбором",
          answer: 0,
          options: [
            { en: "Thinking about my own experience, I would definitely lean toward learning to", ru: "Опираясь на свой опыт, я бы однозначно склонился к тому, чтобы учиться…", okWhy: "Сильный взрослый старт! Сразу даёт чёткую позицию без воды." },
            { en: "I have not thought about that, so goodbye", ru: "Я не думал об этом, так что пока", why: "Очевидно неверно — никогда не уходи от ответа!" },
            { en: "As a result, people can", ru: "В результате люди могут…", why: "Это следствие, а не выбор." },
            { en: "While Liam makes a good point,", ru: "Хотя Лиам приводит хороший довод…", why: "На интервью нет Лиама." },
          ],
        },
        {
          role: "Слот 2 · Главная причина",
          answer: 2,
          options: [
            { en: "Just last month, for example,", ru: "Буквально в прошлом месяце…", why: "Дальше общее правило («a teacher can spot small mistakes»), пример будет в слоте 3." },
            { en: "So overall, that is why", ru: "Так что в целом вот почему…", why: "Слишком рано для вывода." },
            { en: "The main reason I feel this way is that", ru: "Главная причина, по которой я так считаю, в том, что…", okWhy: "Универсальная рабочая фраза — работает на 100% тем Speaking и Discussion!" },
            { en: "In addition to that, on the other hand,", ru: "В дополнение к этому, с другой стороны…", why: "Противоречивая склейка двух разных связок." },
          ],
        },
        {
          role: "Слот 3 · Конкретная история с контрастом",
          answer: 1,
          options: [
            { en: "At the end of the day,", ru: "В конечном счёте…", why: "Дальше идёт живая история про плавание (5 minutes vs 2 weeks) — нужен ввод примера." },
            { en: "To give a clear example from my own life,", ru: "Чтобы привести понятный пример из моей жизни,…", okWhy: "Идеально! Контраст «5 минут с тренером vs 2 недели по видео» — готовый 5/5 на экзамене." },
            { en: "As for the second part of your question,", ru: "Что касается второй части вопроса…", why: "В этом вопросе только одна часть." },
            { en: "On the other hand,", ru: "С другой стороны…", why: "Пример подтверждает твой выбор, а не спорит с ним." },
          ],
        },
      ],
    },
    {
      id: "ctx-slot-8",
      mode: "slots",
      badge: "Write an Email · Все 3 буллета без потерь!",
      question: "Email the campus lab coordinator: (1) explain why you missed the safety briefing, (2) suggest two times to take it, (3) ask what documents to bring.",
      segments: [
        "",
        " yesterday's lab safety briefing because I had an unexpected doctor's appointment in the afternoon. ",
        " either on Wednesday at four or on Friday at two, whichever fits your schedule better. ",
        " what specific forms or ID cards I should bring with me to the session?",
      ],
      slots: [
        {
          role: "Слот 1 · Цель письма + Буллет #1",
          answer: 1,
          options: [
            { en: "The way I see it, I missed", ru: "Как я это вижу, я пропустил…", why: "Слишком неформально и странно для делового письма." },
            { en: "I am writing to let you know why I missed", ru: "Я пишу, чтобы сообщить вам, почему я пропустил…", okWhy: "Идеальный деловой старт! Сразу закрывает цель письма и 1-й буллет задания." },
            { en: "For example, in my own experience,", ru: "Например, по моему опыту…", why: "В Email не нужны эссейные связки примеров." },
            { en: "There are valid arguments on both sides about", ru: "У обеих сторон есть аргументы насчёт…", why: "Это фраза для Academic Discussion." },
          ],
        },
        {
          role: "Слот 2 · Буллет #2 (2 конкретных времени!)",
          answer: 0,
          options: [
            { en: "To make up the session, I am available", ru: "Чтобы наверстать занятие, я свободен…", okWhy: "Чётко и конкретно! Вместе с «either on Wednesday at four or on Friday at two» закрывает буллет #2 на 100%." },
            { en: "Looking back on it, I learned", ru: "Оглядываясь назад, я понял…", why: "Это вывод из истории Speaking, не предложение времени." },
            { en: "In my opinion, Wednesday is better because", ru: "По моему мнению, среда лучше, потому что…", why: "Задание просит предложить ДВА варианта времени, а не спорить." },
            { en: "As a result, I missed", ru: "В результате я пропустил…", why: "Не переходит к предложению времени." },
          ],
        },
        {
          role: "Слот 3 · Буллет #3 (вежливый косвенный вопрос)",
          answer: 2,
          options: [
            { en: "Tell me fast", ru: "Скажите мне быстро…", why: "Грубый императив снижает балл за Social Conventions в Email!" },
            { en: "So overall, I need", ru: "Так что в целом мне нужно…", why: "Не задаёт вопрос координатору." },
            { en: "Could you also please let me know", ru: "Не могли бы вы также сообщить мне…", okWhy: "Золотой стандарт TOEFL Email! Вежливый косвенный вопрос закрывает буллет #3 на максимум." },
            { en: "On the one hand, I should bring", ru: "С одной стороны, мне следует принести…", why: "Здесь нужен вопрос, а не рассуждение." },
          ],
        },
      ],
    },
  ];

  /* =========================================================================
     РЕЖИМ 2: «Вода vs Пример на 5/5 + Собери свой пример» (8 боевых тем)
     ========================================================================= */
  const BUILDER_ITEMS = [
    {
      id: "ctx-bld-1",
      mode: "builder",
      topic: "Учёба · Дедлайны и планирование",
      question: "Does breaking a large assignment into small daily steps lead to better results?",
      thesis: "Yes — it lowers stress and leaves time to fix mistakes before the deadline.",
      choices: [
        {
          ok: false,
          text: "For example, many students in schools and universities have big assignments, and planning is very good for them because they can finish everything well.",
          why: "Вода (2/5): ни одного конкретного факта, слова «many students / very good / everything» ничего не доказывают.",
        },
        {
          ok: true,
          text: "Just last month, for example, I had to write a ten-page physics report in two weeks. Instead of waiting until Sunday night, I wrote one section every evening for thirty minutes, which left two full days to double-check all my graphs.",
          why: "Пример на 5/5! Есть [якорь: Just last month, for example] + [конкретика: 10-page physics report, 30 min/evening] + [результат: 2 full days to double-check].",
        },
        {
          ok: false,
          text: "In conclusion, time management is one of the most important skills in modern society for every student and worker.",
          why: "Не пример (2/5): это просто повтор тезиса общими словами.",
        },
      ],
      starters: [
        "Just last month, for example, I had to",
        "A good example from my own routine is when I",
        "For instance, last semester when I was preparing for",
      ],
      promptHint: "Допиши 1–2 предложения про СВОЙ случай (экзамен, проект, подготовка к тесту): [Когда?] + [Какой шаг делал?] + [Какой результат?]",
      sampleModels: [
        "Just last month, for example, I had to prepare for a math test with twelve chapters. By solving ten problems every morning for a week, I finished early and scored ninety percent.",
        "A good example from my own routine is when I split my TOEFL practice into short daily blocks of thirty minutes. Because of that, my listening accuracy improved in just two weeks.",
      ],
    },
    {
      id: "ctx-bld-2",
      mode: "builder",
      topic: "Работа / навыки · Подработка для старшеклассников",
      question: "Should high school or university students take a part-time job or freelance work while studying?",
      thesis: "Yes, as long as it is limited to a few hours a week, because it teaches real responsibility.",
      choices: [
        {
          ok: true,
          text: "A good case in point is when I started repairing equipment for local customers on weekends. Talking directly with clients and keeping strict delivery dates taught me far more about budgeting and communication than any textbook.",
          why: "Пример на 5/5! Конкретное занятие (repairing equipment on weekends) + реальные навыки (clients, delivery dates, budgeting).",
        },
        {
          ok: false,
          text: "For instance, working is useful for young people because money is important and experience helps in future careers.",
          why: "Вода (2/5): это просто перефразированный тезис, а не пример.",
        },
        {
          ok: false,
          text: "To give a simple example, some students work in shops or cafes, while other students prefer to study at home.",
          why: "Слабо (2.5/5): перечисление мест без истории, действия и вывода.",
        },
      ],
      starters: [
        "A good case in point is when I",
        "To give you a quick example from my own life, last year I",
        "For example, in my own experience,",
      ],
      promptHint: "Прикрути 1 конкретный случай: ремонт/помощь/подработка/волонтёрство → [сколько часов или что делал?] → [чему это научило?]",
      sampleModels: [
        "To give you a quick example from my own life, last year I spent five hours every weekend helping neighbors fix small appliances. Looking back on it, managing orders and deadlines made me much more organized at school too.",
        "A good case in point is when my older cousin worked at a campus cafe for ten hours a week. He earned enough to pay for his textbooks and learned how to stay calm during rush hours.",
      ],
    },
    {
      id: "ctx-bld-3",
      mode: "builder",
      topic: "Технологии · Учёба онлайн vs в классе",
      question: "Are online courses as effective as traditional in-person classes?",
      thesis: "Online courses are great for flexibility, yet live classes keep students much more accountable.",
      choices: [
        {
          ok: false,
          text: "For example, online courses use computers and the internet, so people can watch lectures anywhere they want.",
          why: "Слишком очевидно (2.5/5): просто определение онлайн-курсов, нет живой ситуации и эффекта.",
        },
        {
          ok: false,
          text: "On the other hand, technology is changing education very fast in the twenty-first century.",
          why: "Вода (2/5): штамп про XXI век без примера.",
        },
        {
          ok: true,
          text: "To give you a quick example from my own life, I signed up for a free online coding course last autumn, but after three weeks I kept postponing the videos. Once I joined a live weekly class, having a real instructor made me finish every assignment on time.",
          why: "Пример на 5/5! Чёткий контраст (online → postponed after 3 weeks vs live weekly class → finished on time).",
        },
      ],
      starters: [
        "To give you a quick example from my own life, last autumn I",
        "A good example from my own routine is when I took",
        "Just last semester, for example, I tried",
      ],
      promptHint: "Опиши 1 курс/урок (онлайн или очный): [что учил?] + [что пошло хорошо/плохо?] + [какой вывод?]",
      sampleModels: [
        "Just last semester, for example, I tried watching recorded math lectures at home, and I checked my phone every five minutes. When I switched to an in-person study group, I stayed focused for the whole hour.",
        "A good example from my own routine is when I used an online app to review English vocabulary on the bus. That flexibility let me practice twenty minutes a day without losing study time.",
      ],
    },
    {
      id: "ctx-bld-4",
      mode: "builder",
      topic: "Город и транспорт · Велодорожки и автобусы",
      question: "Should cities spend more money on public transportation or on building more parking lots?",
      thesis: "Public transportation is the better investment because it moves far more people in less space.",
      choices: [
        {
          ok: true,
          text: "For example, when our city opened a new metro line near my neighborhood two years ago, my commute to the city center dropped from fifty minutes by bus to twenty minutes. Because of that, even my parents started leaving the car at home on weekdays.",
          why: "Пример на 5/5! Конкретный маршрут + цифры (50 мин → 20 мин) + реальное изменение поведения семьи.",
        },
        {
          ok: false,
          text: "For instance, buses and trains are good for the environment and help reduce traffic in big cities.",
          why: "Не пример (2.5/5): это второй аргумент, а не конкретный случай.",
        },
        {
          ok: false,
          text: "Everyone knows that cars cause pollution and parking lots are always full during rush hour.",
          why: "Вода (2/5): общее утверждение «everyone knows».",
        },
      ],
      starters: [
        "For example, in my own city, when",
        "Just last week, for example, when I took",
        "A good case in point is my daily trip to",
      ],
      promptHint: "Приведи пример про дорогу в школу/центр: [автобус/метро/велосипед] + [сколько минут занимает] + [почему это лучше/удобнее].",
      sampleModels: [
        "A good case in point is my daily trip to school: taking the subway takes exactly eighteen minutes even during heavy rain, whereas driving the same route often takes forty minutes in traffic.",
        "Just last week, for example, I rode a bus in a dedicated lane downtown and arrived fifteen minutes early while cars next to us barely moved.",
      ],
    },
    {
      id: "ctx-bld-5",
      mode: "builder",
      topic: "Здоровье и привычки · Спорт во время экзаменов",
      question: "Is it better for students to keep exercising during exam week or spend every free minute studying?",
      thesis: "Short regular workouts actually improve memory and focus much more than non-stop cramming.",
      choices: [
        {
          ok: false,
          text: "For example, sport is very healthy and doctors always recommend exercising every day.",
          why: "Вода (2/5): штамп «sport is healthy / doctors recommend».",
        },
        {
          ok: true,
          text: "A good example from my own routine is swimming for forty minutes after a long day of exam prep. Whenever I skip the pool and stare at notes all evening, I forget half the formulas by morning, whereas a quick workout resets my concentration.",
          why: "Пример на 5/5! Личная привычка (40 мин плавания) + сравнение «с ней vs без неё» + конкретный эффект (formulas).",
        },
        {
          ok: false,
          text: "At the end of the day, both studying and health are very important for young people.",
          why: "Нет позиции и нет примера (2/5).",
        },
      ],
      starters: [
        "A good example from my own routine is when I",
        "Just last month, for example, during exam week I",
        "To give you a quick example from my own life, whenever I",
      ],
      promptHint: "Расскажи коротко про прогулку, плавание или зал во время учёбы: [сколько минут?] + [что происходит с головой потом?]",
      sampleModels: [
        "Just last month, for example, during exam week I went for a thirty-minute swim every second evening. After returning home, I solved practice tests much faster and slept far better.",
        "To give you a quick example from my own life, whenever I study for three hours straight without a walk, my focus drops completely. Taking a twenty-minute walk outside immediately clears my head.",
      ],
    },
    {
      id: "ctx-bld-6",
      mode: "builder",
      topic: "Командная работа · Групповые проекты",
      question: "Do students learn more from group projects or from individual assignments?",
      thesis: "Group projects work best when roles are clear, because each person brings a different strength.",
      choices: [
        {
          ok: false,
          text: "For example, teamwork is good because two heads are better than one and students can help each other.",
          why: "Клише (2/5): пословица вместо реального примера.",
        },
        {
          ok: false,
          text: "In my opinion, individual assignments are sometimes easier when you do not want to talk to teammates.",
          why: "Не пример — просто ещё одно мнение.",
        },
        {
          ok: true,
          text: "Just last semester, for example, three of us built a science exhibition model in five days. I handled the measurements while my teammates prepared the slides and tested the display, and splitting the tasks let us finish a day ahead of schedule.",
          why: "Пример на 5/5! Чёткие роли (measurements / slides / testing) + срок (5 days, a day ahead of schedule).",
        },
      ],
      starters: [
        "Just last semester, for example, my classmates and I",
        "A good case in point is when our team had to",
        "For example, in my own experience as a student, when I worked with",
      ],
      promptHint: "Вспомни любой совместный проект/презентацию: [сколько человек?] + [кто за что отвечал?] + [что получилось в итоге?]",
      sampleModels: [
        "A good case in point is when our team had to prepare a history presentation in four days. One classmate researched dates, another designed clear charts, and I practiced the speech, so we earned the highest score in class.",
        "Just last semester, for example, my lab partner and I divided a physics experiment into data recording and calculations. Checking each other's numbers caught two mistakes right away.",
      ],
    },
    {
      id: "ctx-bld-7",
      mode: "builder",
      topic: "Покупки и экология · Ремонт vs покупка нового",
      question: "When an everyday item breaks, is it better to repair it or buy a brand-new replacement?",
      thesis: "Repairing is usually smarter because it saves money and cuts down on unnecessary waste.",
      choices: [
        {
          ok: true,
          text: "To give you a quick example from my own life, last spring a plastic gear inside a friend's device snapped. Instead of throwing away a hundred-dollar item, I printed a tiny replacement part in twenty minutes for less than one dollar, and it still works today.",
          why: "Пример на 5/5! Конкретные цифры ($100 vs $1, 20 minutes) мгновенно доказывают тезис про экономию и экологию!",
        },
        {
          ok: false,
          text: "For example, repairing things is better for nature because factories produce a lot of trash every year.",
          why: "Не пример (2.5/5): общий экологический факт без конкретной ситуации.",
        },
        {
          ok: false,
          text: "Many people buy new phones and gadgets every year because companies advertise new models.",
          why: "Общее наблюдение (2/5), не доказывает выгоду ремонта.",
        },
      ],
      starters: [
        "To give you a quick example from my own life, last year",
        "A good case in point is when my",
        "Just last month, for example, I fixed",
      ],
      promptHint: "Приведи случай ремонта (велосипед, наушники, деталь, катушка, стул): [что сломалось?] + [цена/время ремонта vs нового] + [итог].",
      sampleModels: [
        "Just last month, for example, I fixed a loose bearing in an old fishing reel in fifteen minutes instead of buying a new one for eighty dollars. Looking back on it, learning basic repairs saves a surprising amount of money.",
        "A good case in point is when my backpack zipper broke before a trip. Spending five dollars at a local repair shop kept a sturdy bag working for two more years.",
      ],
    },
    {
      id: "ctx-bld-8",
      mode: "builder",
      topic: "Университет · Обязательные предметы вне специальности",
      question: "Should university students be required to take classes outside their main major?",
      thesis: "Yes — taking one or two outside courses broadens how you solve problems in your own field.",
      choices: [
        {
          ok: false,
          text: "For instance, universities offer many interesting subjects like art, history, and economics for students.",
          why: "Вода (2/5): просто перечень предметов, не объясняет пользу.",
        },
        {
          ok: true,
          text: "A good case in point is an engineering student taking a public speaking or design class. Even if you build a brilliant project, learning how to present your ideas clearly in five minutes is often what convinces judges or employers to support it.",
          why: "Пример на 5/5! Показан конкретный перенос навыка из внешней дисциплины (public speaking → 5-minute pitch for judges).",
        },
        {
          ok: false,
          text: "In my opinion, studying only your major can be boring after four years at university.",
          why: "Слабое мнение (2/5) без примера.",
        },
      ],
      starters: [
        "A good case in point is when a student in",
        "For example, in my own experience, taking a class in",
        "To give a simple example from everyday life, even if you study",
      ],
      promptHint: "Покажи, как 1 предмет вне специальности помогает в главном деле: [какой предмет?] + [как конкретно пригодился?]",
      sampleModels: [
        "For example, in my own experience, taking a short course in graphic design helped me turn dense physics data into clean slides for a competition. Because of that, the judges understood my work immediately.",
        "To give a simple example from everyday life, even if you study computer science, learning basic economics helps you understand whether a product is actually affordable for users.",
      ],
    },
  ];

  /* =========================================================================
     РЕЖИМ 3: «20-сек Спринт: прикрути пример к фразе» (8 карточек + 4 сюжета)
     ========================================================================= */
  const STORY_BANK = [
    { icon: "📚", title: "Учёба / экзамен", hint: "Готовился к тесту по физике/английскому: разбил на блоки по 30 мин → сдал лучше." },
    { icon: "🏊", title: "Спорт / плавание", hint: "40 минут в бассейне после учёбы или помощь тренера за 5 минут вместо видео." },
    { icon: "🚌", title: "Город / дорога", hint: "Дорога в школу: 20 мин на метро/выделенке vs 40 мин в пробке на машине." },
    { icon: "🔧", title: "Ремонт / свой проект", hint: "Починил вещь / напечатал деталь за 20 мин за $1 вместо покупки новой за $80." },
  ];

  const SPRINT_ITEMS = [
    {
      id: "ctx-spr-1",
      mode: "sprint",
      badge: "Спринт #1 · Личный пример (15–20 с)",
      question: "Do you prefer waking up early to get work done or staying up late at night?",
      mustPhrase: "A good example from my own routine is when I…",
      mustRu: "Хороший пример из моей рутины — когда я…",
      model: "If I had to choose, I would definitely prefer waking up early. A good example from my own routine is when I review English flashcards at seven in the morning for twenty minutes: my head is completely clear, so I remember twice as many words as I do at midnight.",
    },
    {
      id: "ctx-spr-2",
      mode: "sprint",
      badge: "Спринт #2 · Закрыть 2-ю часть вопроса",
      question: "How often do you visit local parks, and what one improvement would make parks better for teenagers?",
      mustPhrase: "As for the second part of your question, I would say that…",
      mustRu: "Что касается второй части вопроса, я бы сказал, что…",
      model: "In my everyday routine, I usually walk through the nearby park twice a week after school to clear my head. As for the second part of your question, I would say that adding bright evening lighting and a few outdoor pull-up bars would encourage way more teenagers to visit.",
    },
    {
      id: "ctx-spr-3",
      mode: "sprint",
      badge: "Спринт #3 · Прошлый месяц + Past Simple",
      question: "Is it better to ask for help immediately when you are stuck, or try to solve a problem on your own first?",
      mustPhrase: "Just last month, for example, I had to…",
      mustRu: "Буквально в прошлом месяце, например, мне пришлось…",
      model: "Thinking about my own experience, I prefer trying on my own for twenty minutes first. Just last month, for example, I had to solve a tricky physics problem for class; struggling with it briefly helped me understand the exact step I missed when my teacher explained it later.",
    },
    {
      id: "ctx-spr-4",
      mode: "sprint",
      badge: "Спринт #4 · Взвешенный старт Q4",
      question: "Some people believe museums should be free for everyone, while others think ticket fees help maintain quality. What is your view?",
      mustPhrase: "There are clearly valid arguments on both sides, but overall I would say that…",
      mustRu: "У обеих сторон есть веские аргументы, но в целом я бы сказал, что…",
      model: "There are clearly valid arguments on both sides, but overall I would say that museums should be free at least for students and one day a week for everyone. A good case in point is when our class visited a science museum on a free Sunday — half my classmates went back again with their families.",
    },
    {
      id: "ctx-spr-5",
      mode: "sprint",
      badge: "Спринт #5 · Уровень C1 «A good case in point»",
      question: "Do you think learning a second language is easier through apps or through real conversations?",
      mustPhrase: "A good case in point is when…",
      mustRu: "Наглядный пример — когда…",
      model: "The way I see it, apps are great for vocabulary, but real speaking builds true fluency. A good case in point is when I practiced repeating short spoken sentences out loud for twenty minutes a day: within one week my speaking speed jumped noticeably.",
    },
    {
      id: "ctx-spr-6",
      mode: "sprint",
      badge: "Спринт #6 · Вывод из примера на 32-й сек",
      question: "Have you ever learned an important lesson from making a mistake?",
      mustPhrase: "Looking back on it, that experience really taught me how to…",
      mustRu: "Оглядываясь назад, этот опыт реально научил меня тому, как…",
      model: "Yes, definitely. Just last week, I rushed through a timed reading test and left ten easy questions unanswered at the end. Looking back on it, that experience really taught me how to check the clock after every passage instead of getting stuck on one hard word.",
    },
    {
      id: "ctx-spr-7",
      mode: "sprint",
      badge: "Спринт #7 · Спасатель на неожиданный вопрос",
      question: "If your city could build either a new sports stadium or a modern science center, which should it choose?",
      mustPhrase: "Looking at the bigger picture, I think the more practical approach here is…",
      mustRu: "Если смотреть шире, думаю, более практичный подход здесь — это…",
      model: "Looking at the bigger picture, I think the more practical approach here is building a modern science center. Unlike a stadium used only on match days, a science center can host school workshops and student exhibitions every single day of the year.",
    },
    {
      id: "ctx-spr-8",
      mode: "sprint",
      badge: "Спринт #8 · Взрослая концовка без обрыва",
      question: "Do you think students spend too much time preparing for standardized tests instead of practical projects?",
      mustPhrase: "At the end of the day, what matters most is…",
      mustRu: "В конечном счёте важнее всего…",
      model: "I think tests teach useful discipline, yet hands-on projects show what you can actually build. Just last spring, building a physical prototype taught me more teamwork than any exam. At the end of the day, what matters most is finding a healthy balance between the two.",
    },
  ];

  const ALL_ITEMS = [...SLOT_ITEMS, ...BUILDER_ITEMS, ...SPRINT_ITEMS];

  /* ---------------- Состояние тренажёра ---------------- */
  const ST = {
    mode: "mix", // mix | slots | builder | sprint
    queue: [],
    idx: 0,
    // Режим slots
    activeSlot: 0,
    picks: {},      // slotIdx -> optIdx
    slotDone: false,
    // Режим builder
    bldChoice: null,
    bldStarter: "",
    bldText: "",
    bldCheck: null,
    bldShowModels: false,
    bldAiLoading: false,
    bldAiResult: "",
    // Режим sprint
    sprSec: 20,
    sprRunning: false,
    sprTimer: null,
    sprText: "",
    sprShowModel: false,
    sprDone: false,
    // Статистика текущей сессии
    sessionDone: 0,
    sessionGoal: 6,
  };

  let mountEl = null;
  let onRecordCb = null;

  function stopSprintTimer() {
    if (ST.sprTimer) { clearInterval(ST.sprTimer); ST.sprTimer = null; }
    ST.sprRunning = false;
  }

  function doneIdsToday() {
    const out = new Set();
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      const todayIso = new Date().toISOString().slice(0, 10);
      const localDay = (ts) => {
        const d = new Date(ts || 0);
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      };
      const td = localDay(Date.now());
      (lab.studioLog || []).forEach((x) => {
        if (x && x.kind === "phrase_context" && (localDay(x.ts) === td || String(x.ts || "").startsWith(todayIso))) {
          if (x.id) out.add(String(x.id));
        }
      });
    } catch (_) {}
    return out;
  }

  function doneIdsAllTime() {
    const out = new Set();
    try {
      const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
      (lab.studioLog || []).forEach((x) => {
        if (x && x.kind === "phrase_context" && x.id) out.add(String(x.id));
      });
    } catch (_) {}
    return out;
  }

  function buildQueue(mode) {
    const m = mode || ST.mode || "mix";
    ST.mode = m;
    const seenAll = doneIdsAllTime();
    let pool = [];
    if (m === "slots") pool = SLOT_ITEMS.slice();
    else if (m === "builder") pool = BUILDER_ITEMS.slice();
    else if (m === "sprint") pool = SPRINT_ITEMS.slice();
    else {
      // В миксе чередуем 1 slots → 1 builder → 1 sprint, чтобы мозг переключался и не уставал!
      const maxLen = Math.max(SLOT_ITEMS.length, BUILDER_ITEMS.length, SPRINT_ITEMS.length);
      for (let i = 0; i < maxLen; i++) {
        if (SLOT_ITEMS[i]) pool.push(SLOT_ITEMS[i]);
        if (BUILDER_ITEMS[i]) pool.push(BUILDER_ITEMS[i]);
        if (SPRINT_ITEMS[i]) pool.push(SPRINT_ITEMS[i]);
      }
    }
    const fresh = pool.filter((x) => !seenAll.has(x.id));
    const old = pool.filter((x) => seenAll.has(x.id));
    ST.queue = fresh.length ? [...fresh, ...old] : pool;
    ST.idx = 0;
    resetItemState();
  }

  function resetItemState() {
    stopSprintTimer();
    ST.activeSlot = 0;
    ST.picks = {};
    ST.slotDone = false;
    ST.bldChoice = null;
    ST.bldStarter = "";
    ST.bldText = "";
    ST.bldCheck = null;
    ST.bldShowModels = false;
    ST.bldAiLoading = false;
    ST.bldAiResult = "";
    ST.sprSec = 20;
    ST.sprText = "";
    ST.sprShowModel = false;
    ST.sprDone = false;
  }

  function curItem() {
    if (!ST.queue.length) buildQueue(ST.mode);
    return ST.queue[ST.idx % ST.queue.length] || ALL_ITEMS[0];
  }

  function recordComplete(item, correct, max) {
    if (!item) return;
    ST.sessionDone++;
    const entry = {
      kind: "phrase_context",
      id: item.id,
      mode: item.mode,
      correct: Number(correct || 1),
      max: Number(max || 1),
      ts: Date.now(),
      complete: true,
    };
    if (typeof onRecordCb === "function") {
      try { onRecordCb(entry); } catch (_) {}
    }
  }

  function speakText(text) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return;
    if (window.ETS_VOCAB && typeof window.ETS_VOCAB.speakWord === "function") {
      window.ETS_VOCAB.speakWord(clean, "");
      return;
    }
    if (typeof speechSynthesis !== "undefined") {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = "en-US";
        u.rate = 0.96;
        speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  function wrapVocab(text) {
    if (window.ETS_VOCAB && typeof window.ETS_VOCAB.wrapWords === "function") {
      return window.ETS_VOCAB.wrapWords(text);
    }
    return esc(text);
  }

  /* Быстрая локальная проверка собственного примера (0 мс) */
  function evaluateUserExample(text, item) {
    const raw = String(text || "").trim();
    const words = raw.match(/[A-Za-z']+/g) || [];
    const low = raw.toLowerCase();
    const hasStarter =
      (item.starters || []).some((st) => low.includes(st.toLowerCase().slice(0, 14))) ||
      /\b(for example|for instance|case in point|last month|last week|last year|last semester|my own experience|own routine|to give)\b/i.test(low);
    const hasDetail =
      /\b(last|yesterday|ago|when i|minutes?|hours?|days?|weeks?|months?|years?|two|three|four|five|ten|twenty|thirty|forty|fifty|hundred|\d+|exam|class|school|bus|metro|swim|pool|coach|team|partner|repair|fix|project|client|lab|library)\b/i.test(low);
    const hasPastOrAction = /\b(had|went|did|built|fixed|wrote|spent|worked|started|finished|saved|learned|noticed|dropped|switched|helped|used|prepared|studied|was|were)\b/i.test(low);
    const hasFluff = /\b(in modern society|many people in the world|everyone knows that|very good for people)\b/i.test(low);
    const lenOk = words.length >= 16;

    const score =
      (hasStarter ? 1 : 0) +
      (hasDetail ? 1 : 0) +
      (hasPastOrAction ? 1 : 0) +
      (lenOk ? 1 : 0) +
      (!hasFluff ? 1 : 0);

    let verdict = "";
    if (score >= 5) verdict = "Отличный конкретный пример на 4.5–5/5! Есть фраза-якорь, живая деталь и действие — запомни этот каркас и смело используй на интервью.";
    else if (score >= 4) verdict = "Хороший рабочий пример (4/5)! Добавь ещё 1 цифру или конкретный итог («because of that…»), и будет 5/5.";
    else if (score >= 2) verdict = "Пока ближе к общим словам (2.5–3/5). Уточни «когда именно?» (last month / last week) и «что конкретно случилось?» — сравни с готовыми примерами ниже.";
    else verdict = "Слишком коротко или без конкретики. Выбери одну из кнопок-стартов сверху и допиши 1–2 предложения про реальный случай.";

    return { words: words.length, hasStarter, hasDetail, hasPastOrAction, lenOk, hasFluff, score, verdict };
  }

  /* ---------------- Рендер каждого из 3 режимов ---------------- */
  function renderSlotsBody(item) {
    const allPickedOk = item.slots.every((sl, idx) => ST.picks[idx] === sl.answer);
    // Текст ответа с кликабельными слотами
    let ansHtml = "";
    for (let i = 0; i < item.segments.length; i++) {
      if (item.segments[i]) ansHtml += wrapVocab(item.segments[i]);
      if (i < item.slots.length) {
        const sl = item.slots[i];
        const picked = ST.picks[i];
        const isAct = ST.activeSlot === i;
        let cls = "cd-blank" + (isAct ? " active" : "");
        let txt = `[ ${i + 1}. Выбери фразу ]`;
        if (picked != null) {
          const ok = picked === sl.answer;
          cls += ok ? " ok" : " bad";
          txt = sl.options[picked].en;
        }
        ansHtml += `<button type="button" class="${cls}" data-cd-slot="${i}">${esc(txt)}</button>`;
      }
    }

    const curSlot = item.slots[ST.activeSlot] || item.slots[0];
    const pickedCur = ST.picks[ST.activeSlot];
    const fullEnglish = item.segments.reduce((acc, seg, i) => {
      acc += seg;
      if (i < item.slots.length) acc += item.slots[i].options[item.slots[i].answer].en;
      return acc;
    }, "");

    return `
      <div class="cd-qbox">
        <div class="cd-qtag">${esc(item.badge)} · Режим 1: Вставь фразу в контекст</div>
        <div class="cd-qtext">${wrapVocab(item.question)}</div>
      </div>

      <div class="cd-ans">${ansHtml}</div>

      ${!allPickedOk ? `
        <div style="font-size:13px;font-weight:800;color:var(--ink);margin-bottom:4px">
          ${esc(curSlot.role)} — выбери точную фразу под этот контекст:
        </div>
        <div class="cd-opts">
          ${curSlot.options.map((o, oi) => {
            let cls = "cd-opt";
            if (pickedCur === oi) cls += (oi === curSlot.answer ? " ok" : " bad");
            return `<button type="button" class="${cls}" data-cd-opt="${oi}">
              <div>${esc(o.en)}</div>
              <span class="cd-opt-ru">${esc(o.ru)}</span>
            </button>`;
          }).join("")}
        </div>
        ${pickedCur != null ? `
          <div class="cd-why ${pickedCur === curSlot.answer ? "ok" : "bad"}">
            <b>${pickedCur === curSlot.answer ? "✓ Точно в цель!" : "✕ Не подходит в этот контекст:"}</b>
            ${esc(pickedCur === curSlot.answer ? curSlot.options[pickedCur].okWhy : curSlot.options[pickedCur].why)}
          </div>
        ` : ""}
      ` : `
        <div class="cd-why ok">
          <b>🏆 Все 3 фразы вставлены идеально!</b> Теперь обязательно <b>прослушай 🔊 и проговори вслух</b> весь собранный ответ 1 раз, чтобы мозг запомнил связки в ритме речи!
        </div>
        <div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">
          <button type="button" class="sm" id="cdSpeakFull">🔊 Прослушать готовый ответ</button>
          <button type="button" class="sm" id="cdNextItem" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">Дальше → следующее задание</button>
        </div>
      `}
      <input type="hidden" id="cdFullEnglishVal" value="${esc(fullEnglish)}">
    `;
  }

  function renderBuilderBody(item) {
    const picked = ST.bldChoice;
    const isRightChoice = picked != null && item.choices[picked] && item.choices[picked].ok;
    const chk = ST.bldCheck;

    return `
      <div class="cd-qbox">
        <div class="cd-qtag">🧱 Режим 2: Вода vs Пример на 5/5 · ${esc(item.topic)}</div>
        <div class="cd-qtext">${wrapVocab(item.question)}</div>
        <div class="sub" style="margin-top:5px;color:var(--ink-soft)"><b>Тезис:</b> ${wrapVocab(item.thesis)}</div>
      </div>

      <div style="font-size:13px;font-weight:800;color:var(--ink);margin-bottom:4px">
        Шаг 1 · Какой пример получит <b>5/5 на TOEFL</b> (а какие два — «вода» на 2/5)?
      </div>
      <div class="cd-opts">
        ${item.choices.map((c, ci) => {
          let cls = "cd-opt";
          if (picked != null) {
            if (c.ok) cls += " ok";
            else if (picked === ci) cls += " bad";
          }
          return `<button type="button" class="${cls}" data-cd-bld="${ci}" ${isRightChoice ? "disabled" : ""}>
            <div><b>${String.fromCharCode(65 + ci)}.</b> ${esc(c.text)}</div>
          </button>`;
        }).join("")}
      </div>

      ${picked != null ? `
        <div class="cd-why ${item.choices[picked].ok ? "ok" : "bad"}">
          <b>${item.choices[picked].ok ? "✓ Верно!" : "✕ Это слабый вариант:"}</b> ${esc(item.choices[picked].why)}
        </div>
      ` : ""}

      ${isRightChoice ? `
        <hr class="sep" style="margin:14px 0">
        <div style="font-size:13.5px;font-weight:800;color:var(--ink)">
          Шаг 2 · Собери СВОЙ короткий пример (1–2 предложения) по формуле ETS:
        </div>
        <div class="cd-formula">
          <span class="cd-fchip"><b>1.</b> Фраза-якорь</span>
          <span class="cd-fchip"><b>2.</b> Когда / Кто</span>
          <span class="cd-fchip"><b>3.</b> Деталь / Цифра</span>
          <span class="cd-fchip"><b>4.</b> Итог</span>
        </div>
        <div class="sub" style="margin-bottom:6px">${esc(item.promptHint)}</div>
        <div class="cd-starters">
          ${item.starters.map((st, si) => `<button type="button" class="cd-stbtn ${ST.bldStarter === st ? "picked" : ""}" data-cd-starter="${si}">+ ${esc(st)}…</button>`).join("")}
        </div>
        <textarea class="cd-ta" id="cdBldTa" placeholder="Кликни на любую фразу-старт выше и допиши 1–2 предложения про реальный случай…">${esc(ST.bldText)}</textarea>
        <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">
          <button type="button" class="sm" id="cdCheckExample">✓ Проверить мой пример</button>
          <button type="button" class="sm ghost" id="cdToggleModels">${ST.bldShowModels ? "▲ Скрыть 2 готовых примера" : "💡 Показать 2 готовых примера на 5/5"}</button>
          ${chk ? `<button type="button" class="sm ghost" id="cdSpeakMine">🔊 Озвучить мой текст</button>` : ""}
          ${chk && chk.score >= 3 ? `<button type="button" class="sm" id="cdNextItem" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">Зачесть и дальше →</button>` : ""}
        </div>

        ${chk ? `
          <div class="cd-why ${chk.score >= 4 ? "ok" : "bad"}" style="margin-top:10px">
            <b>Оценка примера: ${chk.score}/5 (${chk.words} слов)</b> — ${esc(chk.verdict)}
            <div class="cd-check-grid">
              <div class="cd-chk ${chk.hasStarter ? "ok" : "warn"}">${chk.hasStarter ? "✓" : "⚠"} Фраза-якорь примера</div>
              <div class="cd-chk ${chk.hasDetail ? "ok" : "warn"}">${chk.hasDetail ? "✓" : "⚠"} Конкретика / цифра / время</div>
              <div class="cd-chk ${chk.hasPastOrAction ? "ok" : "warn"}">${chk.hasPastOrAction ? "✓" : "⚠"} Живое действие (Past)</div>
              <div class="cd-chk ${chk.lenOk ? "ok" : "warn"}">${chk.lenOk ? "✓" : "⚠"} Длина ≥ 16 слов (${chk.words})</div>
            </div>
          </div>
        ` : ""}

        ${ST.bldShowModels ? `
          <div class="qbox" style="margin-top:10px">
            <b style="color:var(--ok-ink)">💡 2 готовых примера на 5/5 (проговори лучший вслух!):</b>
            ${item.sampleModels.map((m, mi) => `
              <div style="margin-top:8px;padding:9px 11px;border-radius:10px;background:var(--bg-card);border:1px solid var(--line);display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
                <span style="font-size:13.5px;line-height:1.5;color:var(--ink)">${wrapVocab(m)}</span>
                <button type="button" class="sm ghost" data-cd-say-model="${mi}" style="flex-shrink:0">🔊</button>
              </div>
            `).join("")}
          </div>
        ` : ""}
      ` : ""}
    `;
  }

  function renderSprintBody(item) {
    return `
      <div class="cd-qbox">
        <div class="cd-qtag">⚡ Режим 3: 20-сек Спринт вслух · ${esc(item.badge)}</div>
        <div class="cd-qtext">${wrapVocab(item.question)}</div>
      </div>

      <div style="padding:12px 14px;border-radius:12px;border:1.5px solid var(--ets-teal);background:var(--bg-card);margin-bottom:10px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <div>
            <div class="sub" style="font-size:11px;font-weight:800;color:var(--ets-teal);text-transform:uppercase">Обязательная фраза в этом ответе:</div>
            <div style="font-size:16px;font-weight:900;color:var(--ink);margin-top:2px">«${esc(item.mustPhrase)}»</div>
            <div class="sub" style="font-size:12px;margin-top:2px">${esc(item.mustRu)}</div>
          </div>
          <button type="button" class="sm ghost" id="cdSpeakPhrase">🔊 Фраза</button>
        </div>
      </div>

      <div class="cd-timer-bar">
        <div>
          <div class="sub" style="font-size:11.5px">Нажми «Старт 20 с» и проговори вслух: <b>позиция + фраза + 1 короткий пример</b> (или набросай 1–2 фразы ниже)</div>
        </div>
        <div class="row" style="gap:8px;align-items:center">
          <span class="cd-clock ${ST.sprSec <= 5 ? "low" : ""}" id="cdSprClock">0:${String(ST.sprSec).padStart(2, "0")}</span>
          <button type="button" class="sm" id="cdSprToggle">${ST.sprRunning ? "⏸ Пауза" : (ST.sprSec < 20 ? "▶ Продолжить" : "▶ Старт 20 с")}</button>
          <button type="button" class="sm ghost" id="cdSprReset">↺</button>
        </div>
      </div>

      <div style="font-size:12px;font-weight:800;color:var(--mut);margin-top:8px">4 дежурные истории (подгони любую под вопрос за 3 секунды!):</div>
      <div class="cd-stories">
        ${STORY_BANK.map((st) => `<div class="cd-story"><b>${st.icon} ${esc(st.title)}</b>${esc(st.hint)}</div>`).join("")}
      </div>

      <textarea class="cd-ta" id="cdSprTa" style="margin-top:10px;min-height:66px" placeholder="(Необязательно — можно просто говорить вслух!) Либо набросай здесь 1–2 предложения с этой фразой…">${esc(ST.sprText)}</textarea>

      <div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">
        <button type="button" class="sm ghost" id="cdToggleSprModel">${ST.sprShowModel ? "▲ Скрыть эталон 5/5" : "💡 Сравнить с эталоном 5/5"}</button>
        <button type="button" class="sm" id="cdSprPass" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">✓ Проговорил с фразой — дальше →</button>
      </div>

      ${ST.sprShowModel ? `
        <div class="qbox" style="margin-top:10px">
          <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px">
            <b style="color:var(--ok-ink)">🏆 Живой эталон на 5/5 (прослушай ритм!):</b>
            <button type="button" class="sm ghost" id="cdSpeakSprModel">🔊 Прослушать</button>
          </div>
          <div style="font-size:14px;line-height:1.6;color:var(--ink)">${wrapVocab(item.model)}</div>
        </div>
      ` : ""}
    `;
  }

  function render() {
    if (!mountEl || !mountEl.isConnected) return;
    ensureStyles();
    const item = curItem();
    const todayCnt = doneIdsToday().size;
    const allCnt = doneIdsAllTime().size;
    const modes = [
      ["mix", "🔥 Микс (все 3)"],
      ["slots", "🎯 1. Вставь в ответ (8)"],
      ["builder", "🧱 2. Сборка примера (8)"],
      ["sprint", "⚡ 3. Спринт 20 с (8)"],
    ];

    const body =
      item.mode === "slots" ? renderSlotsBody(item)
      : item.mode === "builder" ? renderBuilderBody(item)
      : renderSprintBody(item);

    const nextBanner = (todayCnt >= ST.sessionGoal && window.ETS_NEXT_ACTION)
      ? window.ETS_NEXT_ACTION.renderCard("speaking", "context", "ещё контекстное задание", "cdPlanNextBtn")
      : "";

    mountEl.innerHTML = `<div class="cd-wrap">
      <div class="card" style="padding:12px 15px">
        <div class="cd-top">
          <div>
            <h2 style="margin:0;font-size:16.5px">🧩 Фразы в контексте и сборка примеров</h2>
            <div class="sub" style="margin-top:2px">Учимся встраивать универсальные фразы прямо в живые ответы и приводить конкретные примеры на 4.5–5/5</div>
          </div>
          <div class="row" style="gap:6px">
            <span class="pill ${todayCnt >= ST.sessionGoal ? "p-ok" : "p-acc"}">Сегодня: ${todayCnt}/${ST.sessionGoal}</span>
            <span class="pill">Пройдено: ${allCnt}/${ALL_ITEMS.length}</span>
          </div>
        </div>
        <div class="cd-modes" style="margin-top:10px">
          ${modes.map(([k, lbl]) => `<button type="button" class="cd-mbtn ${ST.mode === k ? "on" : ""}" data-cd-mode="${k}">${lbl}</button>`).join("")}
          <button type="button" class="cd-mbtn" id="cdSkipBtn" title="Пропустить и открыть следующее">Пропустить ↷</button>
        </div>
      </div>

      ${nextBanner}

      <div class="cd-card">
        <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px">
          <span class="sub" style="font-weight:700">Задание ${(ST.idx % ST.queue.length) + 1} из ${ST.queue.length}</span>
          <span class="sub">Клик по любому сложному слову → перевод и в Словарь</span>
        </div>
        ${body}
      </div>
    </div>`;

    wire(item);
  }

  function goNext(markDone, item, correct, max) {
    if (markDone && item) recordComplete(item, correct, max);
    ST.idx = (ST.idx + 1) % Math.max(1, ST.queue.length);
    resetItemState();
    render();
  }

  function wire(item) {
    if (!mountEl) return;
    mountEl.querySelectorAll("[data-cd-mode]").forEach((b) => {
      b.onclick = () => {
        if (ST.mode === b.dataset.cdMode) return;
        buildQueue(b.dataset.cdMode);
        render();
      };
    });
    mountEl.querySelector("#cdSkipBtn")?.addEventListener("click", () => goNext(false));

    if (mountEl.querySelector("#cdPlanNextBtn") && window.ETS_NEXT_ACTION) {
      window.ETS_NEXT_ACTION.wire("cdPlanNextBtn", "speaking", "context", () => goNext(false));
    }

    if (item.mode === "slots") {
      mountEl.querySelectorAll("[data-cd-slot]").forEach((b) => {
        b.onclick = () => {
          ST.activeSlot = Number(b.dataset.cdSlot);
          render();
        };
      });
      mountEl.querySelectorAll("[data-cd-opt]").forEach((b) => {
        b.onclick = () => {
          const oi = Number(b.dataset.cdOpt);
          const sl = item.slots[ST.activeSlot];
          ST.picks[ST.activeSlot] = oi;
          if (oi === sl.answer) {
            // Переходим к следующему незакрытому слоту автоматически
            const nextUnsolved = item.slots.findIndex((s, idx) => ST.picks[idx] !== s.answer);
            if (nextUnsolved >= 0) {
              ST.activeSlot = nextUnsolved;
            } else if (!ST.slotDone) {
              ST.slotDone = true;
              recordComplete(item, item.slots.length, item.slots.length);
            }
          }
          render();
        };
      });
      mountEl.querySelector("#cdSpeakFull")?.addEventListener("click", () => {
        const txt = mountEl.querySelector("#cdFullEnglishVal")?.value || "";
        speakText(txt);
      });
      mountEl.querySelector("#cdNextItem")?.addEventListener("click", () => goNext(false));
    } else if (item.mode === "builder") {
      mountEl.querySelectorAll("[data-cd-bld]").forEach((b) => {
        b.onclick = () => {
          ST.bldChoice = Number(b.dataset.cdBld);
          render();
        };
      });
      const ta = mountEl.querySelector("#cdBldTa");
      if (ta) {
        ta.oninput = () => { ST.bldText = ta.value; };
      }
      mountEl.querySelectorAll("[data-cd-starter]").forEach((b) => {
        b.onclick = () => {
          const st = item.starters[Number(b.dataset.cdStarter)] || "";
          ST.bldStarter = st;
          const cur = (ST.bldText || "").trim();
          if (!cur || item.starters.some((x) => cur.startsWith(x))) {
            ST.bldText = st + " ";
          } else {
            ST.bldText = st + " " + cur;
          }
          render();
          const t2 = mountEl.querySelector("#cdBldTa");
          if (t2) { t2.focus(); t2.setSelectionRange(t2.value.length, t2.value.length); }
        };
      });
      mountEl.querySelector("#cdCheckExample")?.addEventListener("click", () => {
        const val = (mountEl.querySelector("#cdBldTa")?.value || ST.bldText || "").trim();
        ST.bldText = val;
        ST.bldCheck = evaluateUserExample(val, item);
        render();
      });
      mountEl.querySelector("#cdToggleModels")?.addEventListener("click", () => {
        ST.bldShowModels = !ST.bldShowModels;
        render();
      });
      mountEl.querySelector("#cdSpeakMine")?.addEventListener("click", () => speakText(ST.bldText));
      mountEl.querySelectorAll("[data-cd-say-model]").forEach((b) => {
        b.onclick = () => speakText(item.sampleModels[Number(b.dataset.cdSayModel)] || "");
      });
      mountEl.querySelector("#cdNextItem")?.addEventListener("click", () => {
        goNext(true, item, ST.bldCheck ? ST.bldCheck.score : 4, 5);
      });
    } else if (item.mode === "sprint") {
      mountEl.querySelector("#cdSpeakPhrase")?.addEventListener("click", () => speakText(item.mustPhrase));
      const ta = mountEl.querySelector("#cdSprTa");
      if (ta) ta.oninput = () => { ST.sprText = ta.value; };
      mountEl.querySelector("#cdSprToggle")?.addEventListener("click", () => {
        if (ST.sprRunning) {
          stopSprintTimer();
          render();
          return;
        }
        if (ST.sprSec <= 0) ST.sprSec = 20;
        ST.sprRunning = true;
        render();
        ST.sprTimer = setInterval(() => {
          ST.sprSec = Math.max(0, ST.sprSec - 1);
          const cl = document.getElementById("cdSprClock");
          if (cl) {
            cl.textContent = "0:" + String(ST.sprSec).padStart(2, "0");
            cl.classList.toggle("low", ST.sprSec <= 5);
          }
          if (ST.sprSec <= 0) {
            stopSprintTimer();
            ST.sprShowModel = true;
            render();
          }
        }, 1000);
      });
      mountEl.querySelector("#cdSprReset")?.addEventListener("click", () => {
        stopSprintTimer();
        ST.sprSec = 20;
        render();
      });
      mountEl.querySelector("#cdToggleSprModel")?.addEventListener("click", () => {
        ST.sprShowModel = !ST.sprShowModel;
        render();
      });
      mountEl.querySelector("#cdSpeakSprModel")?.addEventListener("click", () => speakText(item.model));
      mountEl.querySelector("#cdSprPass")?.addEventListener("click", () => {
        goNext(true, item, 1, 1);
      });
    }
  }

  function mount(container, onRecord) {
    mountEl = container;
    onRecordCb = onRecord || null;
    if (!ST.queue.length) buildQueue(ST.mode);
    render();
  }

  function unmount() {
    stopSprintTimer();
    mountEl = null;
  }

  return {
    mount,
    unmount,
    setMode: (m) => { buildQueue(m); render(); },
    totalItems: () => ALL_ITEMS.length,
    SLOT_ITEMS,
    BUILDER_ITEMS,
    SPRINT_ITEMS,
  };
})();
