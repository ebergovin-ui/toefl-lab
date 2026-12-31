/* TOEFL_CONTEXT_DRILL.js — Интерактивный тренажёр «Take an Interview 16/20 · Фразы, Грамматика и Бриф 45 с» (v14.5).
   5 боевых режимов (46 уникальных заданий), заточенных под выход на 4–5/5 в каждом из 4 вопросов интервью (16/20):
   1) grammar — «💎 Грамматика 4→5/5» (10 заданий: Present Perfect, Past Perfect, Second Conditional, Whereas/Even though)
   2) brief   — «🎙 Бриф → Ответ 45 с» (12 реальных тем ETS Q1–Q4: краткий русский бриф + грамматический бустер + живой микрофон + проверка Whisper/Qwen!)
   3) slots   — «🎯 Вставь фразу в живой ответ» (8 ответов × 3 слота с разбором ловушек + озвучка)
   4) builder — «🧱 Вода vs Пример на 5/5 + Собери свой пример» (8 тем)
   5) sprint  — «⚡ 20-сек Спринт: прикрути пример к фразе» (8 тем + 4 сюжетные опоры) */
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
.cd-flat{padding:11px 13px;border-radius:11px;background:var(--warn-bg);border:1px solid var(--warn-border);margin-bottom:10px;font-size:14px;line-height:1.5;color:var(--ink)}
.cd-flat-lbl{font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--warn-ink);margin-bottom:3px}
.cd-gbox{padding:12px 14px;border-radius:12px;border:1.5px solid var(--ets-teal);background:var(--bg-card);margin:10px 0}
.cd-gbox-tag{font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--ets-teal)}
.cd-gbox-pat{font-size:15.5px;font-weight:800;color:var(--ink);margin-top:3px}
.cd-brief-list{display:grid;gap:7px;margin:10px 0}
.cd-brief-row{display:flex;gap:9px;align-items:flex-start;padding:9px 11px;border-radius:10px;background:var(--surface-sub);border:1px solid var(--line);font-size:13.5px;line-height:1.45;color:var(--ink)}
.cd-brief-num{flex-shrink:0;padding:2px 8px;border-radius:999px;background:var(--ets-teal);color:#FFFFFF;font-size:11.5px;font-weight:800;margin-top:1px}
.cd-rec-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 14px;border-radius:12px;background:var(--surface-sub);border:1.5px solid var(--line-strong);margin:10px 0}
.cd-rec-bar.live{border-color:var(--bad);background:var(--bad-bg)}
.cd-rec-dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--bad);margin-right:6px;vertical-align:middle}
.cd-ai-card{margin-top:12px;padding:13px 15px;border-radius:12px;border:1.5px solid var(--line-strong);background:var(--bg-card)}
.cd-ai-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px}
.cd-ai-score{font-family:'Unbounded',sans-serif;font-size:18px;font-weight:800;color:var(--ets-teal)}
.cd-ai-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:7px;margin:8px 0}
.cd-ai-cell{padding:8px 10px;border-radius:9px;background:var(--surface-sub);border:1px solid var(--line);font-size:12.5px;line-height:1.4}
.cd-ai-cell b{display:block;color:var(--ink);margin-bottom:2px}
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

  /* =========================================================================
     РЕЖИМ 4: «💎 Грамматика 4→5/5 для Interview» (10 заготовленных баз!)
     Прокачиваем плоский Present Simple (3/5) до естественных конструкций C1:
     Present Perfect / Continuous, Past Perfect, Second Conditional, Whereas / Even though.
     ========================================================================= */
  const GRAMMAR_META = {
    present_perfect: { label: "Present Perfect (have/has + V3 / been + -ing)", short: "Present Perfect" },
    past_perfect: { label: "Past Perfect (had + V3)", short: "Past Perfect" },
    second_cond: { label: "Second Conditional (If + Past → would + V1)", short: "Second Conditional" },
    contrast: { label: "Contrast (Even though / While / Whereas)", short: "Even though / While" },
    used_to: { label: "Used to (Раньше vs Сейчас · без much more easier!)", short: "I used to …" },
  };

  function detectGrammar(text, kind) {
    const t = String(text || "");
    const adv = "(?:(?:never|ever|always|already|barely|hardly|just|really|actually|not|n't|previously|before|almost|recently|often|mostly|definitely|completely|noticeably|steadily|gradually|personally|even|still|truly|yet|only|simply|totally|fully|nearly|once|twice)\\s+){0,2}";
    const v3 = "(?:been(?:\\s+[a-z]+ing)?|[a-z]+(?:ed|en|wn|nt|pt|lt|ft|ht)|made|done|had|seen|found|felt|built|kept|met|led|read|spent|sent|bought|brought|taught|caught|thought|fought|sought|become|come|begun|run|swum|gone|given|taken|grown|known|shown|chosen|spoken|written|driven|eaten|broken|fallen|gotten|learned|learnt|paid|said|told|sold|held|lost|won|understood|stood|sat|put|cut|set|cost|drunk|rung|sung|hung|worn|torn|sworn|hidden|ridden|bitten|forgotten|forgiven|frozen|stolen|woken|risen|beaten|shaken|mistaken|thrown|blown|flown|drawn|heard|meant|left|overcome|noticed|helped|changed|improved|realized|started|tried|worked|used|lived|studied|played|cooked|walked|traveled|travelled|decided|saved|gained|developed)";
    if (kind === "present_perfect") {
      return new RegExp(`(?:\\b(?:have|has|haven't|hasn't)|'(?:ve|s))\\s+${adv}${v3}\\b`, "i").test(t);
    }
    if (kind === "past_perfect") {
      // Исключаем «had to + V1» (модальное «пришлось» — это Past Simple, а НЕ Past Perfect!)
      const cleaned = t.replace(/\bhad\s+to\s+[a-z]+\b/gi, "");
      return new RegExp(`(?:\\b(?:had|hadn't)|'d)\\s+${adv}${v3}\\b`, "i").test(cleaned);
    }
    if (kind === "second_cond") {
      return /\bif\b[^.!?]{2,160}\b(would|could|might|'d)\b|\b(would|could|might|'d)\b[^.!?]{2,160}\bif\b/i.test(t);
    }
    if (kind === "contrast") {
      return /\b(whereas|even though|although|while|despite|even if|on the other hand|compared to|unlike)\b/i.test(t);
    }
    if (kind === "used_to") {
      return /\bused\s+to\s+[a-z]+\b/i.test(t);
    }
    return false;
  }

  const GRAMMAR_ITEMS = [
    {
      id: "ctx-grm-1",
      mode: "grammar",
      badge: "Q1 Рутина · Present Perfect Continuous",
      grammarType: "present_perfect",
      question: "What kind of exercise do you do regularly, and how does it help you?",
      flatAnswer: "I swim at the local pool three times a week. It helps me feel strong and less stressed after school.",
      pattern: "I've been [V-ing] for about [time], and it has really helped me [result].",
      patternRu: "Я занимаюсь [этим] уже около [срока], и это реально помогло мне [итог] — сразу связывает прошлое и настоящее!",
      choices: [
        {
          ok: true,
          text: "I've been swimming laps three times a week for about two years, and it has really helped me clear my head after tough school days.",
          why: "Идеал 5/5! Present Perfect Continuous (I've been swimming … for two years) + Present Perfect (it has really helped) — звучит как живой носитель!",
        },
        {
          ok: false,
          text: "I am swimming laps three times a week since two years, and it helped me yesterday.",
          why: "Две частые ошибки: для длительности с прошлым нельзя «am swimming» (нужно «have been swimming»), и перед «two years» ставится «for», а не «since».",
        },
        {
          ok: false,
          text: "I have swimmed laps three times a week, so swimming is very useful for health.",
          why: "Неправильная форма глагола (swim → swam → swum, не swimmed) + пустая концовка.",
        },
      ],
      starter: "I've been practicing English every day for about",
      promptHint: "Скажи 1 предложение про свою привычку (плавание, зал, программирование, готовка, английский) через «I've been [V-ing] … and it has really helped me…»!",
      modelOwn: "I've been studying English for over an hour every day for the past month, and it has noticeably improved how fast I react in conversations.",
    },
    {
      id: "ctx-grm-2",
      mode: "grammar",
      badge: "Q1 Привычка · Ever since + Present Perfect",
      grammarType: "present_perfect",
      question: "How often do you cook at home, and what do you usually make?",
      flatAnswer: "I cook dinner twice a week. Usually I make pasta because it is quick and cheap.",
      pattern: "Ever since I started [V-ing], I've noticed that [benefit].",
      patternRu: "С тех пор как я начал [делать Х], я заметил, что [плюс]. Универсальная база для 90% вопросов Q1!",
      choices: [
        {
          ok: false,
          text: "Ever since I have started cooking, I noticed that pasta is cheaper.",
          why: "Времена перепутаны местами! После «Ever since» идёт Past Simple (started), а в главной части — Present Perfect (I've noticed)!",
        },
        {
          ok: true,
          text: "I cook simple dinners about twice a week, mostly pasta or grilled chicken. Ever since I started cooking regularly, I've noticed that I save money and eat much healthier.",
          why: "Чистые 5/5! Точная частота (twice a week) + конкретное блюдо + идеальная связка «Ever since I started…, I've noticed that…».",
        },
        {
          ok: false,
          text: "Since I cook pasta every week, I am saving money now and I like it.",
          why: "Грамматически простовато (3.5/5) и без эффекта Present Perfect, который сразу поднимает Language Use до 5/5.",
        },
      ],
      starter: "Ever since I started",
      promptHint: "Собери 1 живую фразу про себя: «Ever since I started [Past Simple], I've noticed that [Present Perfect]…»",
      modelOwn: "Ever since I started planning my study blocks the night before, I've noticed that I waste far less time in the morning.",
    },
    {
      id: "ctx-grm-3",
      mode: "grammar",
      badge: "Q3–Q4 Тренд · Over the past few years + Present Perfect",
      grammarType: "present_perfect",
      question: "Do you think social media helps people stay closer to friends and family?",
      flatAnswer: "Yes, social media helps people talk every day even when they live far away.",
      pattern: "Over the past few years, [topic] has completely changed how people [verb].",
      patternRu: "За последние несколько лет [тема] полностью изменила то, как люди [делают Х]. Мгновенно спасает вопросы Q3–Q4 про общество!",
      choices: [
        {
          ok: true,
          text: "Over the past few years, messaging apps have completely changed how I stay close to relatives abroad—we share quick voice notes every weekend instead of calling once a year.",
          why: "5/5 на Q3/Q4! Взрослый маркер «Over the past few years» + Present Perfect («have completely changed») + живой контраст с прошлым!",
        },
        {
          ok: false,
          text: "Over the past few years, messaging apps completely changed how people talk last year.",
          why: "Конфликт маркеров времени: «Over the past few years» требует Present Perfect (have changed), а не Past Simple с «last year».",
        },
        {
          ok: false,
          text: "In modern society, social media is changing everything for everyone in the world.",
          why: "Классическая «вода» (2/5): ноль конкретики и общие штампы.",
        },
      ],
      starter: "Over the past few years,",
      promptHint: "Скажи 1 фразу про любой тренд (ИИ, онлайн-учёба, электротранспорт, соцсети): «Over the past few years, X has/have completely changed how…»",
      modelOwn: "Over the past few years, AI study tools have completely changed how students check their grammar and prepare for international exams.",
    },
    {
      id: "ctx-grm-4",
      mode: "grammar",
      badge: "Q1–Q2 Личный опыт · Past Perfect («до того как…»)",
      grammarType: "past_perfect",
      question: "Tell me about a skill or hobby you started recently. Why did you keep doing it?",
      flatAnswer: "Last year I started 3D printing. Before that I did not know it is so useful for fixing things.",
      pattern: "Before I tried [X], I had never realized how [adjective + clause].",
      patternRu: "До того как я попробовал [Х], я никогда не осознавал, насколько… — самый естественный и красивый способ вставить Past Perfect в разговор!",
      choices: [
        {
          ok: true,
          text: "Last year I got into 3D printing small replacement parts. Before I tried it myself, I had never realized how easy it is to fix broken gear at home instead of buying new items.",
          why: "5/5! Идеальная цепочка времён: Past Simple (tried) + более раннее состояние в Past Perfect (I had never realized) + живая бытовая деталь!",
        },
        {
          ok: false,
          text: "Before I had tried 3D printing, I never realized it was useful.",
          why: "Past Perfect стоит не в том месте! Более раннее действие — «не осознавал ДО пробы», значит: Before I tried (Past Simple), I had never realized (Past Perfect).",
        },
        {
          ok: false,
          text: "Before I tried it, I have never realized how useful 3D printing was.",
          why: "Ошибка времени: «have never realized» — это Present Perfect, а нам нужно прошлое ДО момента в прошлом → «had never realized»!",
        },
      ],
      starter: "Before I tried",
      promptHint: "Вставь Past Perfect в свою историю: «Before I tried [X], I had never realized how…»",
      modelOwn: "Before I tried timed speaking practice, I had never realized how quickly forty-five seconds actually disappear.",
    },
    {
      id: "ctx-grm-5",
      mode: "grammar",
      badge: "Q2–Q3 Переломный момент · I had always assumed…, until…",
      grammarType: "past_perfect",
      question: "Some people believe working or studying in a team is slower than working alone. Do you agree?",
      flatAnswer: "I used to think teams are slow, but then we did a physics project and finished early.",
      pattern: "I had always assumed that [myth], until I actually [Past Simple experience].",
      patternRu: "Я всегда думал, что [миф], пока сам не [столкнулся с опытом]. Блестяще работает на Q3 «Some people believe X — do you agree?»!",
      choices: [
        {
          ok: false,
          text: "I always had been assuming teams are slow until I will try it.",
          why: "Лишний Continuous с глаголом состояния assume + «will» после «until» (в прошлом нужно «until I actually tried»).",
        },
        {
          ok: true,
          text: "Honestly, I had always assumed that group projects wasted time, until I actually teamed up with two classmates for a lab report and we cut the research time in half.",
          why: "Шикарный ответ на 5/5! «I had always assumed…, until I actually…» звучит абсолютно живо, естественно и сразу закрывает и мнение, и пример!",
        },
        {
          ok: false,
          text: "I have always assumed teams are slow, until last month I worked in a group.",
          why: "Если миф уже разрушился в прошлом («until last month»), нужен Past Perfect — «I had always assumed», а не Present Perfect.",
        },
      ],
      starter: "I had always assumed that",
      promptHint: "Разрушь любой миф из своего опыта: «I had always assumed that …, until I actually …»",
      modelOwn: "I had always assumed that waking up at six would make me exhausted, until I actually tried it for a week and got twice as much done.",
    },
    {
      id: "ctx-grm-6",
      mode: "grammar",
      badge: "Q1–Q2 История про результат · By the time…, I had already…",
      grammarType: "past_perfect",
      question: "Describe a time when good preparation helped you succeed at school or work.",
      flatAnswer: "I prepared for my physics competition for two weeks. When the competition started, I knew all the formulas.",
      pattern: "By the time [event happened], I had already [V3 + result].",
      patternRu: "К тому моменту, как [событие началось], я уже [успел сделать Х]. Автоматический +1 балл за синтаксис в любой истории!",
      choices: [
        {
          ok: true,
          text: "Before our spring physics contest, I practiced two problems every evening. By the time the exam day arrived, I had already solved every major question type, so I stayed totally calm.",
          why: "Эталонный Past Perfect (5/5)! «By the time + Past Simple, S + had already + V3» — одна из самых надёжных и простых в речи конструкций C1.",
        },
        {
          ok: false,
          text: "By the time the exam day had arrived, I already solved all questions.",
          why: "Снова перевёрнутый порядок: «had already solved» случилось РАНЬШЕ экзамена, поэтому Past Perfect идёт во второй части, а после «By the time» — Past Simple!",
        },
        {
          ok: false,
          text: "When the exam came, I have already solved many problems and I was happy.",
          why: "Нельзя смешивать «When the exam came» (прошлое) с «have already solved» (настоящее) — нужно «had already solved».",
        },
      ],
      starter: "By the time",
      promptHint: "Напиши 1 фразу про подготовку/поездку/дедлайн: «By the time [Past Simple], I had already [V3]…»",
      modelOwn: "By the time my teammates arrived at the lab, I had already tested the sensor and printed two spare brackets.",
    },
    {
      id: "ctx-grm-7",
      mode: "grammar",
      badge: "Q2 Выбор A или B · Second Conditional (If I had to choose…)",
      grammarType: "second_cond",
      question: "When choosing a future job, would you prefer higher pay or a more flexible schedule? Why?",
      flatAnswer: "I prefer a flexible schedule because I want time for my family and sports.",
      pattern: "If I had to pick just one, I'd definitely go with [A], because it would let me [benefit].",
      patternRu: "Если бы пришлось выбрать одно, я бы точно выбрал [А], потому что это позволило бы мне… — сразу 2 части Second Conditional без усилий!",
      choices: [
        {
          ok: true,
          text: "If I had to pick just one, I'd definitely go with a flexible schedule, because it would let me work during my most productive hours and still have energy for sports.",
          why: "5/5! Чёткий выбор + Second Conditional (If I had to…, I'd… because it would let me…) + конкретное объяснение!",
        },
        {
          ok: false,
          text: "If I would have to pick one, I would prefer flexible schedule.",
          why: "Классическая ловушка ETS! После «If» НИКОГДА не ставим «would» — правильно «If I had to pick», а «would» только во второй части!",
        },
        {
          ok: false,
          text: "If I choose flexible schedule, I will be happy every day.",
          why: "First Conditional + пропущен артикль «a» + слишком общий ответ («be happy») без деталей.",
        },
      ],
      starter: "If I had to pick just one, I'd",
      promptHint: "Ответь на любой выбор A/B за 1 фразу: «If I had to pick just one, I'd …, because it would …»",
      modelOwn: "If I had to pick just one, I'd choose studying in a quiet library, because it would help me finish my homework in half the time.",
    },
    {
      id: "ctx-grm-8",
      mode: "grammar",
      badge: "Q3–Q4 Советы обществу · If companies/schools offered…, people would…",
      grammarType: "second_cond",
      question: "What could companies or schools do to help people maintain a healthier work-life balance?",
      flatAnswer: "Companies should give people remote days. Then workers will not be so tired.",
      pattern: "If [schools/cities/companies] offered [solution], [people] would [concrete result].",
      patternRu: "Если бы [школы/города/компании] предлагали [решение], [люди] бы [получили результат]. Идеальный шаблон для Q4!",
      choices: [
        {
          ok: false,
          text: "If companies would offer remote days, workers will save time on transport.",
          why: "Обе части с ошибкой: после «If» нужен Past Simple (offered, без would), а во второй части — «would save», а не «will save».",
        },
        {
          ok: true,
          text: "If more companies offered even two remote days a week, employees would save hours of commuting and actually have time to exercise or cook at home.",
          why: "Отличные 5/5 на Q4! Конкретное решение (two remote days a week) + чистый Second Conditional + 2 бытовые детали!",
        },
        {
          ok: false,
          text: "Companies must do good programs so workers have good balance in life.",
          why: "Слишком расплывчато (2.5/5): что за «good programs»? Нет ни механизма, ни сильной грамматики.",
        },
      ],
      starter: "If cities invested more in",
      promptHint: "Предложи 1 улучшение для города/школы/компаний через Second Conditional: «If [кто] [Past Simple], [люди] would…»",
      modelOwn: "If schools added shorter practical workshops every Friday, students would stay far more engaged and remember concepts much longer.",
    },
    {
      id: "ctx-grm-9",
      mode: "grammar",
      badge: "Q2–Q3 Сравнение · Whereas (взрослая замена «and / but»)",
      grammarType: "contrast",
      question: "Do you prefer exercising outdoors in a park or indoors at a gym?",
      flatAnswer: "I like parks because of fresh air. Gyms have machines, so they are good in winter.",
      pattern: "Whereas [A] is great for [X], [B] makes much more sense when [Y].",
      patternRu: "В то время как [А] отлично для [Х], [Б] гораздо разумнее, когда [Y]. Одно слово «whereas» мгновенно переводит 2 простых предложения в синтаксис 5/5!",
      choices: [
        {
          ok: true,
          text: "Whereas an indoor gym is great for structured strength workouts in winter, running outdoors in a park feels much more refreshing because of the fresh air and changing scenery.",
          why: "Чистые 5/5! Одно сложноподчинённое предложение с «Whereas» вместо двух обрубков — ровно то, за что ETS поднимает Language Use!",
        },
        {
          ok: false,
          text: "Whereas gyms have good machines. Parks have fresh air too.",
          why: "Ошибка структуры: «Whereas» требует ОДНОГО предложения из двух частей через запятую — нельзя ставить точку после первой части!",
        },
        {
          ok: false,
          text: "I like parks and gyms are also good, so both are nice for sport.",
          why: "Уход от выбора + слишком простая грамматика (2.5–3/5).",
        },
      ],
      starter: "Whereas",
      promptHint: "Сравни любые 2 варианта в ОДНОМ предложении через «Whereas [А] …, [Б] …»!",
      modelOwn: "Whereas cooking at home takes about thirty minutes of effort, ordering delivery is convenient only when I have zero time before a deadline.",
    },
    {
      id: "ctx-grm-10",
      mode: "grammar",
      badge: "Q3–Q4 Зрелый баланс · Even though (уступка + контраст)",
      grammarType: "contrast",
      question: "Some people think modern eating habits are healthier than in the past, while others disagree. What do you think?",
      flatAnswer: "Fast food is everywhere now, so it is bad. But people also have more healthy choices in stores.",
      pattern: "Even though [drawback / other side], I still think [my point] because [reason].",
      patternRu: "Несмотря на то что [минус / другая сторона], я всё равно считаю [свой тезис], потому что… — самый живой способ ответить на Q3/Q4!",
      choices: [
        {
          ok: false,
          text: "Even though fast food is everywhere, but people can still buy healthy food.",
          why: "Частая ошибка русскоязычных! «Even though» и «but» НЕЛЬЗЯ ставить вместе в одном предложении — убери «but»!",
        },
        {
          ok: true,
          text: "Even though ultra-processed snacks are everywhere today, I still think people can eat healthier than in the past because nutrition labels and fresh produce are available year-round.",
          why: "5/5! Чистая уступка «Even though…, I still think…» (без лишнего «but») + конкретные детали (nutrition labels, fresh produce year-round)!",
        },
        {
          ok: false,
          text: "Despite fast food is popular, healthy eating is possible.",
          why: "Грамматическая ошибка: после «Despite» ставится существительное/герундий (Despite the popularity of fast food), а перед целым предложением нужно «Even though / Although»!",
        },
      ],
      starter: "Even though",
      promptHint: "Собери 1 фразу-уступку на любую тему Q3/Q4: «Even though [проблема], I still think…» (БЕЗ «but»!)",
      modelOwn: "Even though smartphones can easily distract teenagers during homework, I still think they do more good than harm when you turn off notifications.",
    },
    {
      id: "ctx-grm-11",
      mode: "grammar",
      badge: "Q1–Q2 Раньше vs Сейчас · I used to … (анти-Arno!)",
      grammarType: "used_to",
      question: "How has your way of studying for exams changed over the past few years?",
      flatAnswer: "Before I studied late at night. Now I study in the morning and it is much more easier.",
      pattern: "I used to [V1], but once I started [V-ing], it became much easier to [V1].",
      patternRu: "Раньше я [делал], но как только начал [делать], стало гораздо проще… (Запомни: MUCH EASIER, без more!)",
      choices: [
        { ok: false, text: "I used to studying at night, and now studying is much more easier for me.", why: "Две ошибки: после «used to» нужен инфинитив V1 (used to study), и НЕЛЬЗЯ говорить «much more easier» (только «much easier»!)." },
        { ok: true, text: "I used to study late at night, but once I started reviewing flashcards for 20 minutes every morning, remembering new words became much easier.", why: "4.5–5/5 простыми словами! Чистое «used to study» + «much easier» + конкретика «20 minutes every morning»!" },
        { ok: false, text: "I use to study late, so now I study affectionately in the morning.", why: "Ошибка «use to» (нужно «used to») и ложный друг «affectionately» вместо «effectively»!" },
      ],
      starter: "I used to",
      promptHint: "Скажи в микрофон 1 простую фразу про любую свою привычку: «I used to [V1], but now… much easier / faster»!",
      modelOwn: "I used to cram the night before physics tests, but once I started solving five problems every evening, preparing became much easier.",
    },
    {
      id: "ctx-grm-12",
      mode: "grammar",
      badge: "Q2 Выбор · If I had to choose, I would …",
      grammarType: "second_cond",
      question: "Would you prefer to live in a big city or a small quiet town?",
      flatAnswer: "I want to live in a big city because there are many universities and jobs.",
      pattern: "If I had to choose, I would pick [выбор] because [простая причина + деталь].",
      patternRu: "Если бы пришлось выбирать, я бы выбрал…, потому что… — самая универсальная фраза на 100% вопросов Q2!",
      choices: [
        { ok: false, text: "If I would have to choose, I will pick a big city because of labs.", why: "Ловушка! После «If» НЕ ставим «would» — правильно «If I had to choose, I would pick…»!" },
        { ok: true, text: "If I had to choose, I would definitely pick a big city because I can reach universities and robotics labs in 25 minutes by metro.", why: "Идеал 4.5–5/5! Простые слова, правильный Second Conditional и живая деталь (25 minutes by metro)!" },
        { ok: false, text: "If I choose big city, it would be good for many things.", why: "Смешаны времена и «many things» без конкретики." },
      ],
      starter: "If I had to choose, I would",
      promptHint: "Скажи вслух 1 фразу выбора на любую тему (город/деревня, дом/кино, онлайн/офлайн): «If I had to choose, I would… because…»!",
      modelOwn: "If I had to choose, I would prefer studying alone because I can finish 15 math problems in one hour without distractions.",
    },
    {
      id: "ctx-grm-13",
      mode: "grammar",
      badge: "Q1–Q3 Личный опыт · Over the past year, I have …",
      grammarType: "present_perfect",
      question: "What useful skill or habit have you developed recently?",
      flatAnswer: "Last year I learn Python and now I use it for projects.",
      pattern: "Over the past year, I have [V3], which has helped me [результат].",
      patternRu: "За последний год я [сделал], что помогло мне… — живой Present Perfect (БЕЗ «I has»!).",
      choices: [
        { ok: false, text: "Over the past year, I has already learned Python for my projects.", why: "Твоя реальная оговорка из Arno! С «I» ВСЕГДА «I have» (или «I've»), НИКОГДА «I has»!" },
        { ok: true, text: "Over the past year, I have practiced English for an hour every day, which has helped me speak much faster without freezing.", why: "Идеал 4.5–5/5! «I have practiced» + «which has helped me» — простые слова, мощная грамматика!" },
        { ok: false, text: "Over the past year, I am learning Python and it is nice.", why: "Present Continuous вместо Present Perfect — теряешь балл за разнообразие времён." },
      ],
      starter: "Over the past year, I have",
      promptHint: "Скажи вслух про любой навык (английский, плавание, Python, 3D-печать): «Over the past year, I have [V3]…»!",
      modelOwn: "Over the past year, I have built two small robotics projects with Python, which has helped me solve real engineering problems much faster.",
    },
    {
      id: "ctx-grm-14",
      mode: "grammar",
      badge: "Q2–Q3 Простое сравнение · While A …, B …",
      grammarType: "contrast",
      question: "Do you prefer buying things online or shopping in a regular store?",
      flatAnswer: "Online shopping is cheap. Regular stores let you touch things. I like online.",
      pattern: "While [вариант A] lets you [плюс A], [вариант B] saves you [плюс B].",
      patternRu: "В то время как [A] даёт…, [B] экономит… — заменяет 2 рубленных предложения одной красивой фразой!",
      choices: [
        { ok: false, text: "While shopping in a store lets you try clothes, but online shopping is cheaper.", why: "Лишнее «but»! После «While» запятой достаточно — слово «but» убираем!" },
        { ok: true, text: "While regular stores let you try on a jacket right away, online shops let me compare five prices in 10 minutes and save $20.", why: "4.5–5/5! Простейшие слова + идеальное сравнение + живые цифры (5 prices, 10 minutes, $20)!" },
        { ok: false, text: "Online is good and store is also good for some things.", why: "Плоский синтаксис и «some things»." },
      ],
      starter: "While",
      promptHint: "Скажи вслух 1 сравнение без «but»: «While [A]…, [B]…» (онлайн vs магазин, поезд vs самолёт, дом vs офис)!",
      modelOwn: "While watching movies at a cinema gives you a huge screen, watching at home lets me pause anytime and turn on English subtitles.",
    },
    {
      id: "ctx-grm-15",
      mode: "grammar",
      badge: "Q1–Q2 Живой поворот · Before I tried it, I had already …",
      grammarType: "past_perfect",
      question: "Tell me about a time you tried something new that surprised you.",
      flatAnswer: "I went to a coding club. Before that, I think it was boring, but I liked it.",
      pattern: "Before I [Past Simple], I had assumed / had never [V3], so I was surprised when…",
      patternRu: "До того как я [сделал], я думал / никогда не [делал] — простейший Past Perfect для живых историй!",
      choices: [
        { ok: false, text: "Before I tried 3D printing, I has already thought it was too hard.", why: "Опять «I has»! Для прошлого до прошлого всегда «I had» (I had thought / I had never tried)!" },
        { ok: true, text: "Before I joined my school robotics club last year, I had never written real C++ code, so I was amazed when my arm worked on the first day.", why: "Чистые 5/5! Простой естественный «had never written» + живая эмоция!" },
        { ok: false, text: "Before I join the club, I never write code.", why: "Нет прошедшего времени вообще (Present Simple вместо Past Simple + Past Perfect)." },
      ],
      starter: "Before I",
      promptHint: "Скажи вслух 1 короткую историю: «Before I [Past], I had never / had assumed [V3]…»!",
      modelOwn: "Before I started using flashcards on the bus, I had never realized how many words you can learn in just 15 minutes a day.",
    },
    {
      id: "ctx-grm-16",
      mode: "grammar",
      badge: "Q3–Q4 Мягкое условие · If schools / cities [Past], people would …",
      grammarType: "second_cond",
      question: "How could your city encourage more people to use public transport or bikes?",
      flatAnswer: "The city should build more bus lanes so people take the bus more.",
      pattern: "If our city [Past Simple], far more people would [V1] instead of [V-ing].",
      patternRu: "Если бы наш город [сделал], намного больше людей стали бы [делать] вместо… — идеальный ответ на Q4!",
      choices: [
        { ok: false, text: "If our city would add bus lanes, people would take buses more.", why: "После «If» НЕ ставим «would»! Только Past Simple: «If our city added bus lanes, people would…»!" },
        { ok: true, text: "If our city added two more dedicated bus lanes on the main avenues, far more commuters would leave their cars at home to save 20 minutes every morning.", why: "Чистые 5/5! Просто, понятно, точная грамматика «If + added → would leave» + цифра «20 minutes»!" },
        { ok: false, text: "If city add bus lane, people will happy.", why: "Пропущены артикль, глагол «be» и согласование." },
      ],
      starter: "If our city",
      promptHint: "Скажи вслух предложение на Q4: «If our city / schools [Past Simple], more people would [V1]…»!",
      modelOwn: "If schools started at 8:45 AM instead of 8:00 AM, teenagers would get an extra 45 minutes of sleep and focus much better in class.",
    },
  ];

  /* =========================================================================
     РЕЖИМ 5: «🎙 Бриф → Ответ 45 с» (12 самых частых тем TOEFL 2026 Q1–Q4!)
     Короткий русский бриф (что сказать + 1 грамматический бустер) → живая
     запись 45 секунд (или текст) → проверка Whisper + Qwen + эталон 5/5
     с короткой живой концовкой (БЕЗ тяжёлых эссейных выводов!).
     ========================================================================= */
  const BRIEF_ITEMS = [
    {
      id: "ctx-brf-1",
      mode: "brief",
      stage: "Q1 · Личная рутина (как в ETS PT2: Exercise)",
      question: "What kind of physical activity or exercise do you do regularly, and how does it fit into your weekly schedule?",
      grammarType: "present_perfect",
      booster: "I've been [V-ing] for about [time], and it has really helped me…",
      boosterRu: "Present Perfect Continuous — связывает твою привычку и эффект",
      brief: [
        "Сразу назови вид спорта + точную частоту (например: плавание/зал 3 раза в неделю вечером).",
        "Вставь Present Perfect: как давно занимаешься и какой конкретный эффект (лучше сон, меньше стресса после уроков).",
        "Короткая живая точка (3–5 слов, без эссе!): «So yeah, it keeps me balanced.»",
      ],
      model: "In my normal week, I go swimming at a local pool about three times a week, usually right after school on Monday, Wednesday, and Friday. I've been keeping up this routine for almost two years, and it has really helped me clear my head after tough physics classes. On days when I'm super busy, I just do a shorter thirty-minute session so I don't break the habit. So yeah, it's honestly the best way for me to recharge.",
    },
    {
      id: "ctx-brf-2",
      mode: "brief",
      stage: "Q1 · Личная рутина (как в ETS PT4: Food)",
      question: "How often do you cook at home, and what is one meal you especially enjoy making?",
      grammarType: "present_perfect",
      booster: "Ever since I started [V-ing], I've noticed that…",
      boosterRu: "Ever since + Past Simple → Present Perfect (живой контраст)",
      brief: [
        "Точная частота (2–3 раза в неделю / по выходным) + конкретное блюдо (паста, омлет, курица с овощами).",
        "Объясни ПОЧЕМУ именно это блюдо (быстро — 15 минут, дёшево, можно менять соус) + фраза «Ever since I started…».",
        "Короткий финал: «That's basically my go-to meal.»",
      ],
      model: "I usually cook at home about three times a week, mostly on weekends or evenings when I get back early. My favorite thing to make is garlic chicken pasta because it only takes twenty minutes and doesn't leave a pile of dirty dishes. Ever since I started making my own dinners last year, I've noticed that I spend way less money and actually feel more energetic than when I grab fast food. So yeah, pasta is definitely my go-to.",
    },
    {
      id: "ctx-brf-3",
      mode: "brief",
      stage: "Q1 · Личный опыт (учёба / свободное время)",
      question: "Tell me about a hobby or practical project you enjoy doing in your free time. Why do you like it?",
      grammarType: "past_perfect",
      booster: "Before I tried [X], I had never realized how…",
      boosterRu: "Past Perfect — сразу поднимает грамматику с 3/5 до 5/5!",
      brief: [
        "Назови 1 конкретное занятие (3D-печать, ремонт катушек/техники, сборка роботов, спорт).",
        "Вставь Past Perfect («Before I tried it, I had never realized how…») + 1 свежий случай (что именно сделал/починил недавно).",
        "Короткий финал без пафоса: «That's why I really enjoy it.»",
      ],
      model: "In my free time, I really enjoy designing and 3D-printing small replacement parts at home. Before I bought my first printer last year, I had never realized how satisfying it is to fix a broken item yourself instead of throwing it away. Just last week, for instance, a plastic bracket on my desk lamp snapped, and I modeled and printed a stronger one in forty minutes for less than a dollar. It's practical and fun, so I love doing it.",
    },
    {
      id: "ctx-brf-4",
      mode: "brief",
      stage: "Q2 · Выбор A или B (как в ETS PT1: Work-Life Balance)",
      question: "When you have a major school or work project, do you prefer working steadily a little each day or doing most of it in one long session? Why?",
      grammarType: "past_perfect",
      booster: "By the time [deadline arrived], I had already [V3]…",
      boosterRu: "Past Perfect в примере про прошлый экзамен/проект",
      brief: [
        "Чёткий выбор за 5 секунд: по чуть-чуть каждый день (или длинной сессией — выбирай то, о чём легче сказать!).",
        "1 причина (мозг не выгорает, остаётся время на проверку ошибок) + живой пример с «By the time…, I had already…».",
        "Короткая живая точка: «So breaking it up works way better for me.»",
      ],
      model: "I definitely prefer working steadily for thirty to forty minutes a day rather than pulling one huge session at the end. When I rush everything on the last night, I miss silly mistakes and get stressed out. For example, last month I had a big lab report due on Friday, and I wrote one section each evening. By the time Thursday night arrived, I had already finished the draft and only needed to polish the charts. Breaking it up just works way better for me.",
    },
    {
      id: "ctx-brf-5",
      mode: "brief",
      stage: "Q2 · Выбор A или B (как в ETS PT5: Career Choices)",
      question: "If you had to choose between a job with a very high salary or a job you genuinely enjoy doing every day, which would you pick? Why?",
      grammarType: "second_cond",
      booster: "If I had to pick, I'd definitely go with…, because it would…",
      boosterRu: "Second Conditional — идеальное попадание в вопрос «If you had to choose…»",
      brief: [
        "Сразу прямой выбор (например: любимое дело, если зарплаты хватает на нормальную жизнь).",
        "Объясни через Second Conditional: что БЫ случилось на скучной работе (выгорание через год) vs в интересной (быстрый рост и деньги придут позже).",
        "1 конкретный пример (инженерия / спорт / учёба) + короткая точка.",
      ],
      model: "If I had to pick between the two, I'd definitely choose a job I genuinely enjoy, as long as it covers my basic living costs. We spend forty hours a week at work, so if I hated what I was doing, I would burn out within a year no matter how big the paycheck was. On the other hand, when you actually care about engineering or solving real problems, you naturally improve faster and better pay usually follows anyway. So yeah, enjoyment wins for me.",
    },
    {
      id: "ctx-brf-6",
      mode: "brief",
      stage: "Q2 · Выбор A или B (как в ETS PT2: Exercise Alone vs Group)",
      question: "Do you prefer learning or practicing a new skill on your own or with a group of other people? Why?",
      grammarType: "contrast",
      booster: "Whereas [A] is great for…, [B] works much better when…",
      boosterRu: "Whereas — связывает оба варианта в одно сильное предложение C1!",
      brief: [
        "Чёткий выбор (например: на старте — один / или с тренером, а потом в группе).",
        "Вставь «Whereas…» чтобы сравнить оба варианта одной красивой фразой.",
        "Прикрути 1 личный случай (подготовка к экзамену / спортзал / проект) + простая концовка.",
      ],
      model: "Personally, I prefer practicing a new skill on my own at first, and then joining a group later. Whereas working with other people is great for staying motivated, practicing alone works much better when I'm still figuring out the basics and need to go at my own pace. For instance, when I started preparing for my English test, doing timed drills alone let me spot my exact weak areas without feeling rushed. That's basically why I like starting solo.",
    },
    {
      id: "ctx-brf-7",
      mode: "brief",
      stage: "Q3 🔥 Мнение / Тренд (главная зона роста! · как ETS PT1)",
      question: "Some people believe that working from home makes employees more productive, while others think it makes teamwork harder. What is your opinion?",
      grammarType: "contrast",
      booster: "Even though [drawback], I still think… because…",
      boosterRu: "Even though (БЕЗ «but»!) — идеальная база для любого Q3 «Some people believe…»",
      brief: [
        "Сразу займи сторону (например: удалёнка повышает продуктивность для индивидуальных задач, лучше гибрид).",
        "Вставь «Even though…» (признай 1 минус: сложнее быстро обсудить идею вживую, НО перевесь своим плюсом: нет 2 часов дороги).",
        "Приведи КОНКРЕТНЫЙ бытовой пример (учёба/проект: 1 час дома без шума vs 40 мин дороги) + короткая точка!",
      ],
      model: "Even though working remotely can make quick brainstorming a bit harder, I still think it boosts overall productivity for most people. First, skipping a daily commute easily saves an hour or two of energy that employees can put directly into focused work. In my own experience doing a group robotics project, we got way more done when everyone coded their part quietly at home and we only met in person once a week to assemble the hardware. So a flexible mix makes the most sense.",
    },
    {
      id: "ctx-brf-8",
      mode: "brief",
      stage: "Q3 🔥 Мнение / Тренд (как в ETS PT3: Social Media)",
      question: "Some people argue that social media makes young people feel more isolated, while others say it helps them build stronger communities. Do you agree or disagree?",
      grammarType: "past_perfect",
      booster: "I had always assumed that…, until I actually…",
      boosterRu: "Past Perfect — превращает абстрактный спор Q3 в живую личную историю на 4–5/5!",
      brief: [
        "Дай ясную позицию: соцсети помогают, если ты не просто листаешь ленту, а общаешься по интересам.",
        "Вставь «I had always assumed that… until I actually…» (например: думал, что онлайн-чаты пустые, пока не нашёл группу по 3D-печати / подготовке к экзаменам / старого друга в другом городе).",
        "Упомяни 1 живую деталь (обмен файлами / созвон раз в неделю) + короткий финал.",
      ],
      model: "I think it really depends on how you use it, because active communities actually bring people closer. Honestly, I had always assumed that online groups were pretty superficial, until I joined a small forum for students building DIY electronics. People from different countries helped me troubleshoot a sensor bug in ten minutes, and I still message two of them every week. So when you use social media to share real hobbies instead of just scrolling, it definitely connects people.",
    },
    {
      id: "ctx-brf-9",
      mode: "brief",
      stage: "Q3 🔥 Мнение / Тренд (как в ETS PT4: Food Habits)",
      question: "Do you think people today have healthier eating habits than people did twenty or thirty years ago? Why or why not?",
      grammarType: "present_perfect",
      booster: "Over the past few years, [X] has completely changed how people…",
      boosterRu: "Present Perfect — зрелый взгляд на изменения во времени для Q3!",
      brief: [
        "Чёткий ответ (например: сегодня возможностей больше, но в среднем люди едят хуже из-за быстрого темпа и доставки — ИЛИ наоборот, выбирай что проще!).",
        "Вставь «Over the past few years, … has completely changed how people…» (доставка фастфуда ИЛИ доступность инфы о калориях и свежих овощей).",
        "Назови 2 зримых примера из обычного магазина/жизни + короткая точка.",
      ],
      model: "In some ways we have better options today, but overall I think eating habits were actually simpler and healthier thirty years ago. Over the past few years, food delivery apps and ready-made snacks have completely changed how busy families eat—it's just too tempting to order burgers or heat up frozen meals after a long day. Even though supermarkets now offer fresh produce year-round, most people still choose convenience when they're tired. So I don't think we're eating much healthier on average.",
    },
    {
      id: "ctx-brf-10",
      mode: "brief",
      stage: "Q4 🔥 Будущее + 2 подвопроса (как ETS PT1/PT5: Tech & Jobs)",
      question: "Looking to the future, how do you think technology like AI will change the way students learn, and what is one skill that will still require human teachers?",
      grammarType: "second_cond",
      booster: "If schools used AI for…, students would… / As for the second part…",
      boosterRu: "Second Conditional + «As for the second part» → гарантированно закрывает ОБЕ части Q4!",
      brief: [
        "Часть 1 (как ИИ изменит учёбу): быстрая проверка ошибок и личные тренировки (вставь Second Conditional: «If schools used…»).",
        "Часть 2 (ОБЯЗАТЕЛЬНО на 22–25-й сек!): «As for the second part…» — что останется за живым учителем (мотивация, работа в команде, живая обратная связь).",
        "1 короткая деталь (например: учитель замечает, когда ученик стесняется задать вопрос) — и сразу точка!",
      ],
      model: "I think AI is going to make basic practice much more personalized. If schools used AI tools to check homework drafts or generate custom math exercises, students would fix their weak spots way faster instead of waiting a week for grades. As for the second part, human teachers will always be essential for motivation and teamwork. An app can correct a grammar mistake, sure, but only a real teacher notices when a student is losing confidence and knows how to encourage them.",
    },
    {
      id: "ctx-brf-11",
      mode: "brief",
      stage: "Q4 🔥 Общество + 2 подвопроса (как ETS PT2/PT3: Public Spaces)",
      question: "What makes a city neighborhood pleasant to live in, and what is one change local governments should make to improve daily life for residents?",
      grammarType: "second_cond",
      booster: "If cities invested more in…, residents would…",
      boosterRu: "Конкретная инфраструктура + Second Conditional = стабильные 4–5/5 на Q4!",
      brief: [
        "Часть 1 (что делает район приятным): назови 2–3 зримых элемента (тихие зелёные дорожки, транспорт в 5 минутах, хорошее освещение).",
        "Часть 2 (что нужно улучшить властям): скажи «As for one change…» + вставь Second Conditional («If cities added dedicated bus/bike lanes, people would…»).",
        "Короткий личный штрих (как у тебя сократилась дорога в школу) + простая точка.",
      ],
      model: "To me, a pleasant neighborhood comes down to green spaces, quiet streets, and reliable public transport within a five-minute walk. When you can grab groceries or reach a park without driving, daily life immediately feels less stressful. As for one change local governments should make, if cities added more dedicated bus and bike lanes, residents would spend far less time stuck in traffic and the air would be much cleaner. In my city, one new bus lane cut my morning ride almost in half.",
    },
    {
      id: "ctx-brf-12",
      mode: "brief",
      stage: "Q4 🔥 Будущее + 2 подвопроса (как ETS PT5: Career & Skills)",
      question: "Some experts predict people will switch careers several times during their lives. Do you think that is a positive trend, and how can young people prepare for it?",
      grammarType: "contrast",
      booster: "Even though switching careers sounds risky, … / To prepare for that…",
      boosterRu: "Уступка + чёткий переход ко 2-й части вопроса = 4–5/5 без запинок!",
      brief: [
        "Часть 1 (плюс или минус?): «Even though switching careers sounds stressful, I think it's mostly positive» — люди находят своё и не застревают на 40 лет.",
        "Часть 2 (как молодёжи готовиться?): «To prepare for that…» — качать переносимые навыки (английский, общение, базовое программирование / решение задач).",
        "1 короткий пример (навык презентации или Python нужен в любой сфере) — и точка!",
      ],
      model: "Even though switching careers can sound risky at first, I actually think it's a positive trend because industries evolve so fast and nobody wants to feel trapped in one job for forty years. Trying two or three different roles lets you combine skills in creative ways. To prepare for that, young people should focus on transferable skills—like clear communication, English, and basic data analysis—rather than just memorizing narrow facts. Those core skills stay valuable no matter what field you move into.",
    },
  ];

  const ALL_ITEMS = [...GRAMMAR_ITEMS, ...BRIEF_ITEMS, ...SLOT_ITEMS, ...BUILDER_ITEMS, ...SPRINT_ITEMS];

  /* ---------------- Состояние тренажёра ---------------- */
  const ST = {
    mode: "mix", // mix | grammar | brief | slots | builder | sprint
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
    // Режим grammar (4→5/5 · микрофон 15 с + полная AI-проверка всей грамматики!)
    grmChoice: null,
    grmText: "",
    grmCheck: null,
    grmAiLoading: false,
    grmShowModel: false,
    grmRecOn: false,
    grmRecSec: 15,
    grmRecTimer: null,
    grmRecBusy: false,
    grmRecStatus: "",
    grmMr: null,
    grmStream: null,
    grmChunks: [],
    // Режим brief (45 с с микрофоном и Qwen)
    brSec: 45,
    brRecording: false,
    brTimer: null,
    brStream: null,
    brRecorder: null,
    brChunks: [],
    brBlob: null,
    brAudioUrl: "",
    brText: "",
    brShowModel: false,
    brAiLoading: false,
    brAiResult: null,
    brAiError: "",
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

  function stopGrmRec(abort) {
    if (ST.grmRecTimer) { clearInterval(ST.grmRecTimer); ST.grmRecTimer = null; }
    if (abort && ST.grmMr && ST.grmMr.state === "recording") {
      try { ST.grmMr.onstop = null; ST.grmMr.stop(); } catch (_) {}
    }
    ST.grmMr = null;
    if (ST.grmStream) {
      try { ST.grmStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      ST.grmStream = null;
    }
    ST.grmRecOn = false;
  }

  async function toggleGrmMic(item) {
    if (ST.grmRecOn) {
      if (ST.grmMr && ST.grmMr.state === "recording") {
        try { ST.grmMr.stop(); } catch (_) {}
      }
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      ST.grmRecStatus = "Микрофон недоступен — напечатай фразу и проговори её вслух!";
      render();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      ST.grmStream = stream;
      ST.grmChunks = [];
      const mr = new MediaRecorder(stream);
      ST.grmMr = mr;
      ST.grmRecOn = true;
      ST.grmRecSec = 15;
      ST.grmRecStatus = "🎙 Произнеси 1 живую фразу вслух с этой конструкцией (15 с)…";
      mr.ondataavailable = (e) => { if (e.data && e.data.size > 0) ST.grmChunks.push(e.data); };
      mr.onstop = async () => {
        stopGrmRec(false);
        const blob = new Blob(ST.grmChunks, { type: mr.mimeType || "audio/webm" });
        ST.grmRecBusy = true;
        ST.grmRecStatus = "⏳ Распознаю твою речь через Whisper…";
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
            ST.grmText = tr;
            ST.grmRecStatus = "✓ Распознано! Проверяю ВСЮ грамматику через Qwen…";
            ST.grmRecBusy = false;
            render();
            await runGrammarFullCheck(tr, item, true);
            return;
          } else {
            ST.grmRecStatus = "Речь не распознана — скажи чуть громче или напечатай.";
          }
        } catch (_) {
          ST.grmRecStatus = "Локальный Whisper недоступен — напечатай фразу в поле выше.";
        }
        ST.grmRecBusy = false;
        render();
      };
      mr.start();
      ST.grmRecTimer = setInterval(() => {
        ST.grmRecSec = Math.max(0, ST.grmRecSec - 1);
        const btn = document.getElementById("cdGrmMicBtn");
        if (btn) btn.textContent = `⏹ Стоп (${ST.grmRecSec} с)`;
        if (ST.grmRecSec <= 0 && ST.grmMr && ST.grmMr.state === "recording") {
          try { ST.grmMr.stop(); } catch (_) {}
        }
      }, 1000);
      render();
    } catch (_) {
      ST.grmRecStatus = "Нет доступа к микрофону — напечатай фразу в поле выше.";
      render();
    }
  }

  function stopBriefMedia(keepBlob) {
    stopGrmRec(true);
    if (ST.brTimer) { clearInterval(ST.brTimer); ST.brTimer = null; }
    if (ST.brRecorder && ST.brRecorder.state === "recording") {
      try { ST.brRecorder.onstop = null; ST.brRecorder.stop(); } catch (_) {}
    }
    ST.brRecorder = null;
    if (ST.brStream) {
      try { ST.brStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      ST.brStream = null;
    }
    ST.brRecording = false;
    if (!keepBlob) {
      if (ST.brAudioUrl) {
        try { URL.revokeObjectURL(ST.brAudioUrl); } catch (_) {}
        ST.brAudioUrl = "";
      }
      ST.brBlob = null;
      ST.brChunks = [];
    }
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
    if (m === "grammar") pool = GRAMMAR_ITEMS.slice();
    else if (m === "brief") pool = BRIEF_ITEMS.slice();
    else if (m === "slots") pool = SLOT_ITEMS.slice();
    else if (m === "builder") pool = BUILDER_ITEMS.slice();
    else if (m === "sprint") pool = SPRINT_ITEMS.slice();
    else {
      // В миксе в приоритете новые боевые Interview-упражнения (Бриф 45 с + Грамматика 4→5), перемешанные со слотами, примерами и спринтами!
      const maxLen = Math.max(BRIEF_ITEMS.length, GRAMMAR_ITEMS.length, SLOT_ITEMS.length, BUILDER_ITEMS.length, SPRINT_ITEMS.length);
      for (let i = 0; i < maxLen; i++) {
        if (GRAMMAR_ITEMS[i]) pool.push(GRAMMAR_ITEMS[i]);
        if (BRIEF_ITEMS[i]) pool.push(BRIEF_ITEMS[i]);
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
    stopBriefMedia(false);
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
    ST.grmChoice = null;
    ST.grmText = "";
    ST.grmCheck = null;
    ST.grmAiLoading = false;
    ST.grmShowModel = false;
    ST.grmRecSec = 15;
    ST.grmRecBusy = false;
    ST.grmRecStatus = "";
    ST.brSec = 45;
    ST.brText = "";
    ST.brShowModel = false;
    ST.brAiLoading = false;
    ST.brAiResult = null;
    ST.brAiError = "";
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
    const hasGrammarTrap = /\b(much\s+more\s+easier|more\s+(?:better|easier|worse|bigger)|i\s+has|had\s+went|have\s+went|buyed|affectionately)\b|\b(even though|although|while)\b[^.!?]+\bbut\b|\bif\s+[a-z]+\s+would\b/i.test(raw);
    const lenOk = words.length >= 16;

    let score =
      (hasStarter ? 1 : 0) +
      (hasDetail ? 1 : 0) +
      (hasPastOrAction ? 1 : 0) +
      (lenOk ? 1 : 0) +
      (!hasFluff ? 1 : 0);
    if (hasGrammarTrap) score = Math.min(score, 3);

    let verdict = "";
    if (hasGrammarTrap) verdict = "Есть конкретика, но поймана грамматическая ошибка (проверь: had gone, bought, much easier, I have, без «Even though…but» / «If…would»)!";
    else if (score >= 5) verdict = "Отличный конкретный пример на 4.5–5/5! Есть фраза-якорь, живая деталь и действие — запомни этот каркас и смело используй на интервью.";
    else if (score >= 4) verdict = "Хороший рабочий пример (4/5)! Добавь ещё 1 цифру или конкретный итог («because of that…»), и будет 5/5.";
    else if (score >= 2) verdict = "Пока ближе к общим словам (2.5–3/5). Уточни «когда именно?» (last month / last week) и «что конкретно случилось?» — сравни с готовыми примерами ниже.";
    else verdict = "Слишком коротко или без конкретики. Выбери одну из кнопок-стартов сверху и допиши 1–2 предложения про реальный случай.";

    return { words: words.length, hasStarter, hasDetail, hasPastOrAction, lenOk, hasFluff, hasGrammarTrap, score, verdict };
  }

  /* Полная AI-проверка всей грамматики предложения через локальный Qwen (+ честный офлайн-резерв) */
  async function runGrammarFullCheck(text, item, isSpoken) {
    const raw = String(text || "").trim();
    if (!raw) return;
    ST.grmAiLoading = true;
    ST.grmCheck = null;
    render();
    const meta = GRAMMAR_META[item.grammarType] || { label: item.grammarType, short: item.grammarType };
    try {
      const base = (window.ETS_AI && ETS_AI.loadCfg ? ETS_AI.loadCfg().serverUrl : "").replace(/\/$/, "");
      const ctrl = new AbortController();
      // Увеличенный таймаут (120 с): локальная Strata может прогревать кэш или ждать очередь
      const tm = setTimeout(() => ctrl.abort(), 120000);
      const resp = await fetch(base + "/api/check-grammar-sentence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          text: raw,
          mode: "target",
          question: item.question,
          pattern: item.pattern,
          target_label: meta.label,
          is_spoken: !!isSpoken,
        }),
      });
      clearTimeout(tm);
      if (resp.ok) {
        const d = await resp.json();
        if (d && d.ok) {
          const words = (raw.match(/[A-Za-z']+/g) || []).length;
          ST.grmCheck = {
            ai: true,
            words,
            score: Number(d.score_5 || 0),
            hasTarget: !!d.used_target,
            cleanOk: !!d.grammar_ok,
            lenOk: words >= 10,
            detectedTense: d.detected_tense || "",
            errors: Array.isArray(d.errors) ? d.errors : [],
            corrected: d.corrected || "",
            naturalExample: d.natural_example || "",
            targetVersion: d.target_version || "",
            howTo5: d.how_to_5_ru || "",
            verdict: d.verdict_ru || "",
          };
          ST.grmAiLoading = false;
          if (isSpoken) ST.grmRecStatus = "✓ Готово! Полная проверка грамматики ниже.";
          render();
          return;
        }
      }
    } catch (_) {}
    ST.grmAiLoading = false;
    ST.grmCheck = evaluateGrammarSentence(raw, item);
    if (isSpoken) ST.grmRecStatus = "⚠ Локальный Qwen недоступен — показана базовая офлайн-проверка.";
    render();
  }

  /* Офлайн-резерв (если сервер/Qwen недоступны): честный, без обвала до 2/5 и без халявных 5/5! */
  function evaluateGrammarSentence(text, item) {
    const raw = String(text || "").trim();
    const words = raw.match(/[A-Za-z']+/g) || [];
    const hasTarget = detectGrammar(raw, item.grammarType);
    const hasOtherComplex = detectGrammar(raw, "present_perfect") || detectGrammar(raw, "past_perfect") || detectGrammar(raw, "second_cond") || detectGrammar(raw, "contrast") || detectGrammar(raw, "used_to");
    const lenOk = words.length >= 10;
    const trapEvenThoughBut = /\b(even though|although|while)\b[^.!?]+\bbut\b/i.test(raw);
    const trapIfWould = /\bif\s+[a-z]+\s+would\b/i.test(raw);
    const trapArno = /\bmuch\s+more\s+easier\b|\bi\s+has\b|\baffectionately\b|\bhad\s+went\b|\bhave\s+went\b|\bbuyed\b/i.test(raw);
    const cleanOk = !trapEvenThoughBut && !trapIfWould && !trapArno;
    let score = 3.5;
    if (!cleanOk) score = 2.5;
    else if (hasTarget && lenOk) score = 4.5;
    else if (hasOtherComplex && lenOk) score = 4.0;
    else if (!lenOk) score = 3.0;
    let verdict = "";
    if (trapArno) verdict = "Поймана реальная грамматическая ошибка! Проверь: «much easier» (без more), «I have» (не I has), «had gone» (не had went), «effectively».";
    else if (trapEvenThoughBut) verdict = "Попалась ловушка! Убери «but» после «Even though / Although / While».";
    else if (trapIfWould) verdict = "Попалась ловушка! После «If» нужен Past Simple (без «would»).";
    else if (hasTarget && lenOk) verdict = "Офлайн-проверка (без Qwen): целевая конструкция есть и базовых ловушек нет (≈ 4.5/5).";
    else if (hasOtherComplex && lenOk) verdict = `Офлайн-проверка: использована другая сложная конструкция (на TOEFL зачтут ≈ 4/5!), но в этой карточке тренируем именно ${(GRAMMAR_META[item.grammarType] || {}).short || "целевую форму"}.`;
    else verdict = `Офлайн-проверка: целевая конструкция (${(GRAMMAR_META[item.grammarType] || {}).short || ""}) не найдена — проверь формулу выше!`;
    return { ai: false, words: words.length, hasTarget, lenOk, cleanOk, errors: [], corrected: "", targetVersion: "", detectedTense: "", score, verdict };
  }

  /* Локальный офлайн-резерв для режима 5 «Бриф 45 с» (если сервер 7878 недоступен) */
  function evaluateBriefLocal(text, item) {
    const raw = String(text || "").trim();
    const words = raw.match(/[A-Za-z']+/g) || [];
    const hasGrammar = detectGrammar(raw, item.grammarType);
    const hasDetail = /\b(last|yesterday|ago|minutes?|hours?|days?|weeks?|months?|years?|twice|three|two|four|five|ten|twenty|thirty|forty|fifty|\d+|for example|for instance|school|class|exam|pool|swim|bus|project|work|team|home|app|pasta|bike)\b/i.test(raw);
    const lenOk = words.length >= 45;
    let score = 2;
    if (words.length >= 30 && hasDetail) score = 3;
    if (words.length >= 48 && hasDetail && hasGrammar) score = 4;
    if (words.length >= 65 && hasDetail && hasGrammar) score = 5;
    return {
      score_5: score,
      transcript: raw,
      verdict: `Офлайн-оценка (${words.length} слов): ${lenOk ? "объём хороший" : "ответа пока маловато для 45 с (цель 55–85 слов)"}; ${hasDetail ? "есть конкретные детали" : "добавь 1 живую деталь/пример"}. Для полной проверки Whisper + Qwen убедись, что сервер 7878 онлайн.`,
      next_step: hasGrammar
        ? "Переслушай запись и убедись, что нет пауз длиннее 1 секунды — концовка может быть короткой (3–5 слов)!"
        : `Попробуй вставить бустер «${item.booster}» — это сразу добавит +0.5–1 балл за грамматику.`,
      _offline: true,
    };
  }

  /* ---------------- Рендер 5 режимов ---------------- */
  function renderGrammarBody(item) {
    const picked = ST.grmChoice;
    const isRight = picked != null && item.choices[picked] && item.choices[picked].ok;
    const meta = GRAMMAR_META[item.grammarType] || { label: item.grammarType, short: item.grammarType };
    const chk = ST.grmCheck;

    return `
      <div class="cd-qbox">
        <div class="cd-qtag">💎 Режим 1: Грамматика 4→5/5 · ${esc(item.badge)}</div>
        <div class="cd-qtext">${wrapVocab(item.question)}</div>
      </div>

      <div class="cd-flat">
        <div class="cd-flat-lbl">⚠ Плоский ответ уровня 3/5 (только Present Simple):</div>
        <div>«${esc(item.flatAnswer)}»</div>
      </div>

      <div class="cd-gbox">
        <div class="cd-gbox-tag">🎯 Заготовленная база · ${esc(meta.label)}</div>
        <div class="cd-gbox-pat">${esc(item.pattern)}</div>
        <div class="sub" style="margin-top:3px">${esc(item.patternRu)}</div>
      </div>

      <div style="font-size:13px;font-weight:800;color:var(--ink);margin-bottom:4px">
        Шаг 1 · Выбери грамматически безупречный апгрейд на <b>5/5</b> (остерегайся частых ловушек!):
      </div>
      <div class="cd-opts">
        ${item.choices.map((c, ci) => {
          let cls = "cd-opt";
          if (picked != null) {
            if (c.ok) cls += " ok";
            else if (picked === ci) cls += " bad";
          }
          return `<button type="button" class="${cls}" data-cd-grm="${ci}" ${isRight ? "disabled" : ""}>
            <div><b>${String.fromCharCode(65 + ci)}.</b> ${esc(c.text)}</div>
          </button>`;
        }).join("")}
      </div>

      ${picked != null ? `
        <div class="cd-why ${item.choices[picked].ok ? "ok" : "bad"}">
          <b>${item.choices[picked].ok ? "✓ Точно в цель (5/5)!" : "✕ Ловушка:"}</b> ${esc(item.choices[picked].why)}
        </div>
      ` : ""}

      ${isRight ? `
        <hr class="sep" style="margin:14px 0">
        <div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <div style="font-size:13.5px;font-weight:800;color:var(--ink)">Шаг 2 · ПРОГОВОРИ эту конструкцию ВСЛУХ в микрофон (15 с) — тренируем именно речь!</div>
          <button type="button" class="sm ghost" id="cdSpeakGrmBest">🔊 Прослушать эталон</button>
        </div>
        <div class="sub" style="margin-bottom:6px">${esc(item.promptHint)}</div>
        <div class="cd-starters">
          <button type="button" class="cd-stbtn" id="cdGrmInsertBase">+ ${esc(item.starter)}…</button>
        </div>
        <textarea class="cd-ta" id="cdGrmTa" style="min-height:74px" placeholder="Нажми «🎤 Сказать вслух (15 с)» и произнеси 1 живую фразу — или напечатай вручную…">${esc(ST.grmText)}</textarea>
        <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">
          <button type="button" class="sm" id="cdGrmMicBtn" style="${ST.grmRecOn ? "background:var(--bad);border-color:var(--bad);color:#FFFFFF" : "background:var(--ets-teal);border-color:var(--ets-teal);color:#FFFFFF"}" ${ST.grmRecBusy ? "disabled" : ""}>${ST.grmRecOn ? `⏹ Стоп (${ST.grmRecSec} с)` : "🎤 Сказать вслух (15 с)"}</button>
          <button type="button" class="sm ghost" id="cdGrmCheck">✓ Проверить текст</button>
          <button type="button" class="sm ghost" id="cdGrmToggleModel">${ST.grmShowModel ? "▲ Скрыть пример" : "💡 Простой пример"}</button>
          ${chk ? `<button type="button" class="sm ghost" id="cdGrmSpeakMine">🔊 Озвучить мою фразу</button>` : ""}
          <button type="button" class="sm" id="cdNextItem" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">Зачесть и дальше →</button>
        </div>
        ${ST.grmRecStatus ? `<div class="sub" style="margin-top:6px;font-weight:700;color:var(--ets-teal)">${esc(ST.grmRecStatus)}</div>` : ""}

        ${ST.grmAiLoading ? `
          <div class="cd-why ok" style="margin-top:10px">
            <b>🤖 Qwen проверяет ВСЮ грамматику твоего предложения (времена, артикли, предлоги, порядок слов)…</b>
          </div>
        ` : ""}

        ${chk ? `
          <div class="cd-why ${chk.score >= 4 ? "ok" : "bad"}" style="margin-top:10px">
            <b>${chk.ai ? "🤖 Полная проверка грамматики" : "⚡ Базовая проверка"}: ${chk.score}/5 (${chk.words} слов${chk.detectedTense ? " · " + esc(chk.detectedTense) : ""})</b> — ${esc(chk.verdict)}
            <div class="cd-check-grid">
              <div class="cd-chk ${chk.cleanOk ? "ok" : "warn"}">${chk.cleanOk ? "✓ Грамматика чистая" : `⚠ Ошибок: ${(chk.errors || []).length || 1}`}</div>
              <div class="cd-chk ${chk.hasTarget ? "ok" : "warn"}">${chk.hasTarget ? "✓" : "ℹ"} Цель: ${esc(meta.short)}</div>
              <div class="cd-chk ${chk.lenOk ? "ok" : "warn"}">${chk.lenOk ? "✓" : "⚠"} Объём (${chk.words}/10+ сл.)</div>
            </div>
            ${(chk.errors && chk.errors.length) ? `
              <div style="margin-top:8px;display:grid;gap:5px">
                ${chk.errors.map((e) => `<div style="padding:6px 9px;border-radius:8px;background:var(--bg-card);border:1px solid var(--bad-border);font-size:12.8px">
                  <b style="color:var(--bad-ink)">✕ ${esc(e.wrong)}</b> → <b style="color:var(--ok-ink)">${esc(e.fix)}</b>
                  ${e.why_ru ? `<span class="sub"> · ${esc(e.why_ru)}</span>` : ""}
                </div>`).join("")}
              </div>
            ` : ""}
            ${chk.score < 5 && chk.howTo5 ? `
              <div style="margin-top:8px;padding:7px 10px;border-radius:8px;background:var(--bg-card);border:1px solid var(--gold-border);font-size:13px;line-height:1.5">
                <b style="color:var(--gold)">💡 По смыслу:</b> ${esc(chk.howTo5)}
              </div>
            ` : ""}
            ${chk.corrected && chk.corrected.toLowerCase().trim() !== (ST.grmText || "").toLowerCase().trim() ? `
              <div style="margin-top:8px;padding:7px 10px;border-radius:8px;background:var(--bg-card);border:1px solid var(--ok-border);display:flex;justify-content:space-between;gap:8px;align-items:center">
                <div style="font-size:13px"><b style="color:var(--ok-ink)">✏️ Твоя фраза без ошибок (5/5):</b> ${esc(chk.corrected)}</div>
                <button type="button" class="sm ghost" id="cdGrmSpeakCorr" style="flex-shrink:0">🔊</button>
              </div>
            ` : ""}
            ${!chk.hasTarget && chk.targetVersion ? `
              <div style="margin-top:6px;padding:7px 10px;border-radius:8px;background:var(--bg-card);border:1px solid var(--gold-border);display:flex;justify-content:space-between;gap:8px;align-items:center">
                <div style="font-size:13px"><b style="color:var(--gold)">🎯 Твоя же идея с ${esc(meta.short)} (повтори вслух!):</b> ${esc(chk.targetVersion)}</div>
                <button type="button" class="sm ghost" id="cdGrmSpeakTarget" style="flex-shrink:0">🔊</button>
              </div>
            ` : ""}
            ${chk.score < 5 && chk.naturalExample ? `
              <div style="margin-top:6px;padding:7px 10px;border-radius:8px;background:var(--surface-sub);border:1px solid var(--line);font-size:13px;line-height:1.5">
                <b style="color:var(--ets-teal)">💡 Как просто сказать на 5/5 (пример):</b> ${esc(chk.naturalExample)}
              </div>
            ` : ""}
          </div>
        ` : ""}

        ${ST.grmShowModel ? `
          <div class="qbox" style="margin-top:10px;display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
            <div><b style="color:var(--ok-ink)">💡 Ещё один живой пример:</b><div style="margin-top:4px;font-size:14px;line-height:1.5">${wrapVocab(item.modelOwn)}</div></div>
            <button type="button" class="sm ghost" id="cdGrmSpeakModelOwn" style="flex-shrink:0">🔊</button>
          </div>
        ` : ""}
      ` : ""}
    `;
  }

  function renderBriefBody(item) {
    const meta = GRAMMAR_META[item.grammarType] || { label: item.grammarType, short: item.grammarType };
    const ai = ST.brAiResult;
    const transcriptForCheck = (ai && ai.transcript) || ST.brText || "";
    const usedBooster = transcriptForCheck ? detectGrammar(transcriptForCheck, item.grammarType) : false;

    return `
      <div class="cd-qbox">
        <div class="row" style="justify-content:space-between;align-items:center;gap:8px">
          <div class="cd-qtag">🎙 Режим 2: Бриф → Ответ 45 с · ${esc(item.stage)}</div>
          <button type="button" class="sm ghost" id="cdBrSpeakQ" style="min-height:28px;padding:4px 9px">🔊 Вопрос</button>
        </div>
        <div class="cd-qtext">${wrapVocab(item.question)}</div>
      </div>

      <div style="font-size:12.5px;font-weight:800;color:var(--ink)">Твой краткий бриф (что сказать за 45 с — без тяжёлого вывода!):</div>
      <div class="cd-brief-list">
        ${item.brief.map((b, bi) => `
          <div class="cd-brief-row">
            <span class="cd-brief-num">Шаг ${bi + 1}</span>
            <span>${esc(b)}</span>
          </div>
        `).join("")}
      </div>

      <div class="cd-gbox">
        <div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <div>
            <div class="cd-gbox-tag">💎 Грамматический бустер на 4–5/5 · ${esc(meta.short)}</div>
            <div class="cd-gbox-pat">«${esc(item.booster)}»</div>
            <div class="sub" style="margin-top:2px">${esc(item.boosterRu)}</div>
          </div>
          <button type="button" class="sm ghost" id="cdBrSpeakBoost">🔊</button>
        </div>
      </div>

      ${window.ETS_PACER ? window.ETS_PACER.shell("brPacer", "⏱ Темпометр 45 с: 0–6с Ответ → 6–18с Причина + грамматика → 18–37с Пример → 37–45с Точка!", "45 с · 0 с подготовки") : ""}

      <div class="cd-rec-bar ${ST.brRecording ? "live" : ""}">
        <div>
          <div style="font-size:13px;font-weight:800;color:var(--ink)">
            ${ST.brRecording ? `<span class="cd-rec-dot"></span>Идёт запись ответа…` : (ST.brBlob ? "✓ Запись готова — можно проверить или перезаписать" : "Нажми «Записать 45 с» и ответь вслух по брифу выше")}
          </div>
          <div class="sub" style="font-size:12px;margin-top:2px">Концовка на Interview может быть короткой (3–6 слов) — главное 1 живой пример и без пауз!</div>
        </div>
        <div class="row" style="gap:8px;align-items:center">
          <span class="cd-clock ${ST.brSec <= 7 ? "low" : ""}" id="cdBrClock">0:${String(ST.brSec).padStart(2, "0")}</span>
          ${!ST.brRecording
            ? `<button type="button" class="sm" id="cdBrRecStart" style="background:var(--bad);border-color:var(--bad);color:#FFFFFF">🎙 ${ST.brBlob ? "Перезаписать" : "Записать 45 с"}</button>`
            : `<button type="button" class="sm" id="cdBrRecStop" style="background:var(--ink);border-color:var(--ink);color:#FFFFFF">⏹ Стоп и проверить</button>`}
        </div>
      </div>

      ${ST.brAudioUrl ? `
        <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0">
          <audio controls src="${ST.brAudioUrl}" style="height:36px;max-width:100%"></audio>
          <button type="button" class="sm" id="cdBrGradeAudio" ${ST.brAiLoading ? "disabled" : ""}>${ST.brAiLoading ? "⏳ Проверяю Whisper + Qwen…" : "🤖 Проверить запись (Qwen)"}</button>
        </div>
      ` : ""}

      <textarea class="cd-ta" id="cdBrTa" style="min-height:72px;margin-top:6px" placeholder="(Опционально) Если неудобно говорить вслух — набросай ответ текстом и нажми «Проверить текст»…">${esc(ST.brText)}</textarea>

      <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">
        <button type="button" class="sm ghost" id="cdBrGradeText" ${ST.brAiLoading ? "disabled" : ""}>${ST.brAiLoading ? "⏳ Проверяю…" : "📝 Проверить текст (Qwen)"}</button>
        <button type="button" class="sm ghost" id="cdBrToggleModel">${ST.brShowModel ? "▲ Скрыть эталон 5/5" : "💡 Эталон 5/5 (живая концовка)"}</button>
        <button type="button" class="sm" id="cdNextItem" style="background:var(--ok);border-color:var(--ok);color:#FFFFFF">✓ Зачесть и дальше →</button>
      </div>

      ${ST.brAiError ? `<div class="cd-why bad" style="margin-top:8px">⚠ ${esc(ST.brAiError)}</div>` : ""}

      ${ai ? `
        <div class="cd-ai-card">
          <div class="cd-ai-head">
            <div>
              <div class="sub" style="font-size:11px;font-weight:800;text-transform:uppercase">${ai._offline ? "Локальная экспресс-оценка" : "Проверка ETS Interview (Whisper + Qwen)"}</div>
              <div class="cd-ai-score">${ai.score_5 != null ? `${ai.score_5} / 5` : "Оценено"}</div>
            </div>
            <span class="pill ${usedBooster ? "p-ok" : "p-warn"}">${usedBooster ? `✓ Бустер ${meta.short} засчитан!` : `⚠ Бустер ${meta.short} не попал — вставь на повторе!`}</span>
          </div>
          ${ai.transcript ? `<div style="font-size:13.5px;line-height:1.5;padding:9px 11px;border-radius:9px;background:var(--surface-sub);border:1px solid var(--line);margin-bottom:8px"><b>Что ты сказал:</b> ${esc(ai.transcript)}</div>` : ""}
          ${(ai.wpm || ai.long_pauses != null) ? `<div class="sub" style="margin-bottom:6px;font-weight:700">⏱ Темп: ${ai.wpm ? `${ai.wpm} сл/мин` : "—"}${ai.long_pauses != null ? ` · длинных пауз ≥0.9 с: ${ai.long_pauses}` : ""}${ai.max_pause_sec ? ` · макс. пауза: ${ai.max_pause_sec} с` : ""}</div>` : ""}
          ${ai.verdict ? `<div style="font-size:13.5px;line-height:1.5;margin-bottom:6px"><b>Разбор:</b> ${esc(ai.verdict)}</div>` : ""}
          ${(Array.isArray(ai.errors) && ai.errors.length) ? `
            <div style="margin:6px 0 8px;display:grid;gap:5px">
              ${ai.errors.map((e) => `<div style="padding:6px 9px;border-radius:8px;background:var(--bad-bg);border:1px solid var(--bad-border);font-size:12.8px">
                <b style="color:var(--bad-ink)">✕ ${esc(e.said || e.wrong || "")}</b> → <b style="color:var(--ok-ink)">${esc(e.better || e.fix || "")}</b>
                ${(e.tip || e.why_ru) ? `<span class="sub"> · ${esc(e.tip || e.why_ru)}</span>` : ""}
              </div>`).join("")}
            </div>
          ` : ""}
          ${(ai.delivery || ai.language || ai.content) ? `
            <div class="cd-ai-grid">
              ${ai.delivery ? `<div class="cd-ai-cell"><b>Delivery (${esc(ai.delivery.score ?? "—")})</b>${esc(ai.delivery.note || "")}</div>` : ""}
              ${ai.language ? `<div class="cd-ai-cell"><b>Language (${esc(ai.language.score ?? "—")})</b>${esc(ai.language.note || "")}</div>` : ""}
              ${ai.content ? `<div class="cd-ai-cell"><b>Content (${esc(ai.content.score ?? "—")})</b>${esc(ai.content.note || "")}</div>` : ""}
            </div>
          ` : ""}
          ${ai.next_step ? `<div class="cd-why ok"><b>🎯 Что усилить на перезаписи:</b> ${esc(ai.next_step)}</div>` : ""}
        </div>
      ` : ""}

      ${ST.brShowModel ? `
        <div class="qbox" style="margin-top:10px">
          <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px">
            <b style="color:var(--ok-ink)">🏆 Живой эталон 5/5 (обрати внимание на короткую естественную концовку!):</b>
            <button type="button" class="sm ghost" id="cdBrSpeakModel">🔊 Прослушать</button>
          </div>
          <div style="font-size:14px;line-height:1.6;color:var(--ink)">${wrapVocab(item.model)}</div>
        </div>
      ` : ""}
    `;
  }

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
        <div class="cd-qtag">${esc(item.badge)} · Режим 3: Вставь фразу в контекст</div>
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
        <div class="cd-qtag">🧱 Режим 4: Вода vs Пример на 5/5 · ${esc(item.topic)}</div>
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
        <div class="cd-qtag">⚡ Режим 5: 20-сек Спринт вслух · ${esc(item.badge)}</div>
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
      ["mix", "🔥 Микс (все 5)"],
      ["grammar", `💎 Грамматика 4→5 (${GRAMMAR_ITEMS.length})`],
      ["brief", `🎙 Бриф → 45 с (${BRIEF_ITEMS.length})`],
      ["slots", `🎯 Вставь в ответ (${SLOT_ITEMS.length})`],
      ["builder", `🧱 Сборка примера (${BUILDER_ITEMS.length})`],
      ["sprint", `⚡ Спринт 20 с (${SPRINT_ITEMS.length})`],
    ];

    const body =
      item.mode === "grammar" ? renderGrammarBody(item)
      : item.mode === "brief" ? renderBriefBody(item)
      : item.mode === "slots" ? renderSlotsBody(item)
      : item.mode === "builder" ? renderBuilderBody(item)
      : renderSprintBody(item);

    const nextBanner = (todayCnt >= ST.sessionGoal && window.ETS_NEXT_ACTION)
      ? window.ETS_NEXT_ACTION.renderCard("speaking", "context", "ещё задание на 16/20", "cdPlanNextBtn")
      : "";

    mountEl.innerHTML = `<div class="cd-wrap">
      <div class="card" style="padding:12px 15px">
        <div class="cd-top">
          <div>
            <h2 style="margin:0;font-size:16.5px">🧩 Interview 16/20 · Грамматика, Бриф 45 с и Фразы</h2>
            <div class="sub" style="margin-top:2px">Прокачиваем Take an Interview до <b>4+4+4+4 = 16/20</b>: Present/Past Perfect, Second Conditional, живые примеры и бриф-ответы под микрофон</div>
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

  async function gradeBriefAnswer(item, useTextOnly) {
    if (ST.brAiLoading) return;
    ST.brAiLoading = true;
    ST.brAiError = "";
    render();
    try {
      const txt = (ST.brText || "").trim();
      if (useTextOnly && !txt) {
        ST.brAiError = "Сначала напиши ответ в поле выше или запиши голосом 45 с.";
        ST.brAiLoading = false;
        render();
        return;
      }
      if (window.ETS_AI && typeof window.ETS_AI.gradeSpeaking === "function") {
        const payload = {
          kind: "ti",
          scenario: item.stage,
          question: item.question,
        };
        if (!useTextOnly && ST.brBlob) {
          payload.audio_b64 = await window.ETS_AI.blobToBase64(ST.brBlob);
          payload.mime_type = ST.brBlob.type || "audio/webm";
        } else {
          payload.review_transcript = txt;
        }
        const resp = await window.ETS_AI.gradeSpeaking(payload);
        const res = (resp && (resp.result || resp.review)) || null;
        if (res && (res.score_5 != null || res.verdict || res.transcript || (res.feedback && res.feedback.verdict))) {
          // Распаковываем вложенный объект res.feedback и res.metrics с локального сервера, чтобы разбор/ошибки/совет ВСЕГДА отображались!
          const fb = (res.feedback && typeof res.feedback === "object") ? res.feedback : {};
          const met = (res.metrics && typeof res.metrics === "object") ? res.metrics : {};
          ST.brAiResult = {
            score_5: res.score_5 != null ? res.score_5 : (fb.score_5 != null ? fb.score_5 : null),
            transcript: res.transcript || txt || "",
            verdict: res.verdict || fb.verdict || "",
            next_step: res.next_step || fb.next_step || "",
            errors: Array.isArray(res.errors) && res.errors.length ? res.errors : (Array.isArray(fb.errors) ? fb.errors : []),
            delivery: res.delivery || fb.delivery || null,
            language: res.language || fb.language || null,
            content: res.content || fb.content || null,
            wpm: met.wpm || null,
            long_pauses: met.long_pauses != null ? met.long_pauses : null,
            max_pause_sec: met.max_pause_sec || null,
            _offline: false,
          };
          if (ST.brAiResult.transcript && !ST.brText) ST.brText = ST.brAiResult.transcript;
          ST.brAiLoading = false;
          render();
          return;
        }
        // Если сервер офлайн, но текст есть — даём честную локальную экспресс-оценку
        if (txt) {
          ST.brAiResult = evaluateBriefLocal(txt, item);
          ST.brAiLoading = false;
          render();
          return;
        }
        ST.brAiError = (resp && resp.reason) || "Локальный сервер проверки недоступен — запусти Start-TOEFL-Lab.bat или проверь текст.";
      } else if (txt) {
        ST.brAiResult = evaluateBriefLocal(txt, item);
      } else {
        ST.brAiError = "AI-проверка недоступна офлайн — набросай текст в поле выше для экспресс-проверки.";
      }
    } catch (err) {
      ST.brAiError = "Ошибка проверки: " + String(err && err.message ? err.message : err);
    }
    ST.brAiLoading = false;
    render();
  }

  async function startBriefRecording(item) {
    if (ST.brRecording) return;
    stopBriefMedia(false);
    ST.brAiResult = null;
    ST.brAiError = "";
    ST.brSec = 45;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      ST.brAiError = "Микрофон недоступен в этом браузере — можно тренироваться через текстовое поле ниже.";
      render();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find(
        (t) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)
      ) || "";
      const rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      ST.brStream = stream;
      ST.brRecorder = rec;
      ST.brChunks = [];
      ST.brRecording = true;

      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) ST.brChunks.push(ev.data);
      };
      rec.onstop = () => {
        const blob = new Blob(ST.brChunks, { type: rec.mimeType || mime || "audio/webm" });
        if (ST.brStream) {
          try { ST.brStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
          ST.brStream = null;
        }
        if (ST.brTimer) { clearInterval(ST.brTimer); ST.brTimer = null; }
        ST.brRecording = false;
        ST.brRecorder = null;
        if (blob.size > 0) {
          ST.brBlob = blob;
          if (ST.brAudioUrl) { try { URL.revokeObjectURL(ST.brAudioUrl); } catch (_) {} }
          ST.brAudioUrl = URL.createObjectURL(blob);
          render();
          // Сразу запускаем автоматическую проверку Whisper + Qwen!
          void gradeBriefAnswer(item, false);
        } else {
          render();
        }
      };

      rec.start();
      render();
      if (window.ETS_PACER) window.ETS_PACER.updateInterview45("brPacer", 0, true);
      ST.brTimer = setInterval(() => {
        ST.brSec = Math.max(0, ST.brSec - 1);
        const cl = document.getElementById("cdBrClock");
        if (cl) {
          cl.textContent = "0:" + String(ST.brSec).padStart(2, "0");
          cl.classList.toggle("low", ST.brSec <= 7);
        }
        if (window.ETS_PACER) window.ETS_PACER.updateInterview45("brPacer", 45 - ST.brSec, true);
        if (ST.brSec <= 0) {
          if (ST.brRecorder && ST.brRecorder.state === "recording") {
            try { ST.brRecorder.stop(); } catch (_) {}
          }
        }
      }, 1000);
    } catch (err) {
      stopBriefMedia(false);
      ST.brAiError = "Нет доступа к микрофону (" + String(err && err.message ? err.message : err) + "). Можно ввести ответ текстом ниже.";
      render();
    }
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

    if (item.mode === "grammar") {
      mountEl.querySelectorAll("[data-cd-grm]").forEach((b) => {
        b.onclick = () => {
          ST.grmChoice = Number(b.dataset.cdGrm);
          render();
        };
      });
      const ta = mountEl.querySelector("#cdGrmTa");
      if (ta) ta.oninput = () => { ST.grmText = ta.value; };
      mountEl.querySelector("#cdSpeakGrmBest")?.addEventListener("click", () => {
        const best = item.choices.find((c) => c.ok);
        if (best) speakText(best.text);
      });
      mountEl.querySelector("#cdGrmInsertBase")?.addEventListener("click", () => {
        ST.grmText = item.starter + " ";
        render();
        const t2 = mountEl.querySelector("#cdGrmTa");
        if (t2) { t2.focus(); t2.setSelectionRange(t2.value.length, t2.value.length); }
      });
      mountEl.querySelector("#cdGrmMicBtn")?.addEventListener("click", () => { void toggleGrmMic(item); });
      mountEl.querySelector("#cdGrmCheck")?.addEventListener("click", () => {
        const val = (mountEl.querySelector("#cdGrmTa")?.value || ST.grmText || "").trim();
        ST.grmText = val;
        void runGrammarFullCheck(val, item, false);
      });
      mountEl.querySelector("#cdGrmSpeakCorr")?.addEventListener("click", () => {
        if (ST.grmCheck && ST.grmCheck.corrected) speakText(ST.grmCheck.corrected);
      });
      mountEl.querySelector("#cdGrmSpeakTarget")?.addEventListener("click", () => {
        if (ST.grmCheck && ST.grmCheck.targetVersion) speakText(ST.grmCheck.targetVersion);
      });
      mountEl.querySelector("#cdGrmToggleModel")?.addEventListener("click", () => {
        ST.grmShowModel = !ST.grmShowModel;
        render();
      });
      mountEl.querySelector("#cdGrmSpeakMine")?.addEventListener("click", () => speakText(ST.grmText));
      mountEl.querySelector("#cdGrmSpeakModelOwn")?.addEventListener("click", () => speakText(item.modelOwn));
      mountEl.querySelector("#cdNextItem")?.addEventListener("click", () => {
        goNext(true, item, ST.grmCheck ? ST.grmCheck.score : 4, 5);
      });
    } else if (item.mode === "brief") {
      mountEl.querySelector("#cdBrSpeakQ")?.addEventListener("click", () => speakText(item.question));
      mountEl.querySelector("#cdBrSpeakBoost")?.addEventListener("click", () => speakText(item.booster));
      mountEl.querySelector("#cdBrSpeakModel")?.addEventListener("click", () => speakText(item.model));
      const ta = mountEl.querySelector("#cdBrTa");
      if (ta) ta.oninput = () => { ST.brText = ta.value; };
      mountEl.querySelector("#cdBrRecStart")?.addEventListener("click", () => { void startBriefRecording(item); });
      mountEl.querySelector("#cdBrRecStop")?.addEventListener("click", () => {
        if (ST.brRecorder && ST.brRecorder.state === "recording") {
          try { ST.brRecorder.stop(); } catch (_) {}
        }
      });
      mountEl.querySelector("#cdBrGradeAudio")?.addEventListener("click", () => { void gradeBriefAnswer(item, false); });
      mountEl.querySelector("#cdBrGradeText")?.addEventListener("click", () => {
        ST.brText = (mountEl.querySelector("#cdBrTa")?.value || ST.brText || "").trim();
        void gradeBriefAnswer(item, true);
      });
      mountEl.querySelector("#cdBrToggleModel")?.addEventListener("click", () => {
        ST.brShowModel = !ST.brShowModel;
        render();
      });
      mountEl.querySelector("#cdNextItem")?.addEventListener("click", () => {
        const sc = ST.brAiResult && Number.isFinite(Number(ST.brAiResult.score_5)) ? Number(ST.brAiResult.score_5) : 4;
        goNext(true, item, sc, 5);
      });
    } else if (item.mode === "slots") {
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
    stopBriefMedia(false);
    mountEl = null;
  }

  return {
    mount,
    unmount,
    setMode: (m) => { buildQueue(m); render(); },
    totalItems: () => ALL_ITEMS.length,
    detectGrammar,
    evaluateGrammarSentence,
    GRAMMAR_ITEMS,
    BRIEF_ITEMS,
    SLOT_ITEMS,
    BUILDER_ITEMS,
    SPRINT_ITEMS,
  };
})();
