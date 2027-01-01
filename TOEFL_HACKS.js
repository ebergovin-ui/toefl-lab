/* TOEFL_HACKS.js — краткие, одноэкранные, высокоэффективные лайфхаки и топ-конструкции
   для каждого из 4 разделов TOEFL iBT 2026 (Reading, Listening, Writing, Speaking).
   Без воды и простыней: только то, что реально поднимает балл на экзамене. */
window.ETS_HACKS = (function () {
  "use strict";

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* Самые популярные конструкции Listen & Repeat (покрывают ~85% кампусных и экскурсионных фраз ETS 2026) */
  const LNR_TOP10 = [
    { tag: "#1–#2 · Приветствие", en: "Welcome to the science museum, where you can explore interactive exhibits.", trap: "where + can (без лишних слов)", ru: "Добро пожаловать в…, где вы можете…" },
    { tag: "#1–#3 · Просьба + до/после", en: "Please sign in at the front desk before entering the lab.", trap: "at the front desk · before + -ing", ru: "Пожалуйста, сделайте Х перед тем как…" },
    { tag: "#2–#4 · Напоминание", en: "Don't forget to return your headset before you leave the room.", trap: "don't + forget to · before you leave", ru: "Не забудьте сделать Х, прежде чем уйти." },
    { tag: "#2–#4 · Расписание", en: "The student lounge is open from eight to six on weekdays.", trap: "from … to … on (не путай предлоги!)", ru: "Открыто с … до … по будням." },
    { tag: "#3–#5 · Условие If →", en: "If you need a locker key, please ask at the reception desk.", trap: "If + Present → please + V1", ru: "Если вам нужно Х, обратитесь туда-то." },
    { tag: "#3–#5 · Экскурсия по карте", en: "On your left, you'll see the greenhouse, which holds rare tropical plants.", trap: "on your left · you'll see · which + V-s", ru: "Слева вы увидите…, в котором…" },
    { tag: "#4–#5 · Строгое правило", en: "All visitors are required to wear safety glasses inside the workshop.", trap: "are required to + V1 (пассив!)", ru: "Все посетители обязаны…" },
    { tag: "#4–#6 · Вежливое разрешение", en: "Feel free to stop by my office if you have any questions about the schedule.", trap: "Feel free to · any questions about", ru: "Смело заходите, если будут вопросы по…" },
    { tag: "#6–#7 · Контраст (2 чанка)", en: "Although photography is allowed here, please keep in mind that flash is prohibited.", trap: "Although [A], keep in mind that [B]", ru: "Хотя [А], имейте в виду, что [Б]." },
    { tag: "#6–#7 · Маршрут (3 чанка)", en: "After we finish the tour, we'll head over to the cafe so that you can grab a snack.", trap: "After [A] | we'll head to [B] | so that [C]", ru: "После [А] мы пойдём в [Б], чтобы вы могли [В]." },
  ];

  /* Самые популярные конструкции Take an Interview (4 вопроса × 45 с · короткие, живые, без запинок) */
  const TI_TOP10 = [
    { tag: "Q1 · Рутина / опыт", en: "In my everyday routine, I usually [verb] because it keeps my schedule predictable.", ru: "В моей обычной рутине я обычно…, потому что…" },
    { tag: "Q2 · Выбор A или B", en: "If I had to choose, I'd definitely go with [A] over [B].", ru: "Если выбирать, я бы точно выбрал А вместо Б." },
    { tag: "Q3 · Плюсы / дилемма", en: "There are clear benefits on both sides, but overall I lean toward [X].", ru: "Плюсы есть с обеих сторон, но в целом я склоняюсь к Х." },
    { tag: "Q4 · Общество / тренд", en: "Looking at the bigger picture, I think [X] makes much more sense in the long run.", ru: "Если смотреть шире, думаю, Х гораздо разумнее в перспективе." },
    { tag: "Главная причина", en: "The main reason is that it saves a lot of time and reduces stress.", ru: "Главная причина в том, что это экономит время и снижает стресс." },
    { tag: "Живой пример", en: "For instance, last month when I was preparing for an exam, I noticed that…", ru: "Например, в прошлом месяце, когда я готовился к экзамену…" },
    { tag: "Эффект примера (→ 4/5!)", en: "Because of that, I was able to finish much faster without feeling overwhelmed.", ru: "Благодаря этому я смог закончить намного быстрее без перегруза." },
    { tag: "2-я часть вопроса (25 с)", en: "As for the second part, one challenge is that it takes some discipline at first.", ru: "Что касается второй части, одна сложность в том, что…" },
    { tag: "Спасатель при запинке", en: "What I mean is, basically, it makes everyday life much more convenient.", ru: "Я имею в виду — проще говоря, это делает жизнь удобнее." },
    { tag: "Чистая точка (3–6 сл.!)", en: "So yeah, that works best for me. / That's basically why I prefer it.", ru: "Короткая живая концовка! На Interview НЕ нужен длинный вывод как в эссе." },
  ];

  /* 4 грамматические базы для выхода на 4–5/5 в каждом вопросе Take an Interview (16/20) */
  const TI_GRAMMAR4 = [
    { tag: "1. Present Perfect · Q1 / Q3", en: "Ever since I started swimming three times a week, I've noticed I focus much better.", trap: "После Ever since → Past Simple (started), в главной части → Present Perfect (I've noticed)!", ru: "С тех пор как я начал…, я заметил, что…" },
    { tag: "2. Past Perfect · Q1 / Q2 / Q3", en: "Before I tried it myself, I had never realized how practical it actually is.", trap: "Более раннее состояние = had + V3! Также работает: «I had always assumed…, until I actually…»", ru: "До того как я попробовал сам, я никогда не осознавал…" },
    { tag: "3. Second Conditional · Q2 / Q4", en: "If cities invested more in bike lanes, residents would spend far less time in traffic.", trap: "После If НИКОГДА не ставь would! Только If + Past Simple → would + V1.", ru: "Если бы города больше вкладывали в…, жители бы…" },
    { tag: "4. Contrast · Q2 / Q3 / Q4", en: "Even though remote work makes quick chats harder, I still think it boosts productivity.", trap: "НЕ ставь «but» после «Even though / Although»! Для сравнения A vs B юзай «Whereas A…, B…».", ru: "Несмотря на то что…, я всё равно считаю…" },
  ];

  /* ТОП-5 самых универсальных структур деталей для Speaking — строго по убыванию применимости (от 95% к 65% тем)! */
  const DETAIL_PACK = [
    { tag: "№1 · ~95% тем (ЛЮБАЯ тема!) · 3 конкретных фактора", en: "What makes it really pleasant is three simple things: wide shady paths, clean benches, and quiet corners away from traffic.", trap: "Подставляй 3 зримых слова под ЛЮБУЮ тему (парк / учёба / ИИ / транспорт) — мгновенно снимает «мало деталей»!", ru: "Что делает это реально классным — 3 простые вещи: широкие тенистые дорожки, чистые скамейки и тихие уголки вдали от машин." },
    { tag: "№2 · ~90% тем (ЛЮБАЯ тема!) · Мини-кейс: Когда → Действие → Итог", en: "Just last weekend, when I felt tired after studying, I walked there for an hour with an audiobook, and because of that, I felt much more refreshed.", trap: "Всегда 3 звена: когда + конкретное действие + результат («because of that…») — сразу выводит на 4/5!", ru: "Буквально в прошлые выходные, устав после учёбы, я погулял там час с аудиокнигой, и благодаря этому почувствовал себя гораздо свежее." },
    { tag: "№3 · ~85% тем (Место / город / кампус) · Люди и атмосфера", en: "Whenever I go there in the evening, you can see families walking and students jogging by the pond, which creates a calm, welcoming atmosphere.", trap: "Назови 2 группы людей + что они делают + 1 слово об атмосфере — описание места сразу оживает!", ru: "Когда я прихожу туда вечером, видно гуляющие семьи и бегающих студентов у пруда, что создаёт спокойную, уютную атмосферу." },
    { tag: "№4 · ~75% тем (Вопросы Q3–Q4 · общество/школы) · Практическая основа", en: "On a practical level, cities need good evening lighting and safe bike lanes so that residents actually use public spaces every day.", trap: "Спасает сложные Q3–Q4 (выводит с 2/5 на 3–4/5!): называй 2 конкретных элемента инфраструктуры вместо общих слов!", ru: "На практике городам нужно хорошее вечернее освещение и безопасные велодорожки, чтобы жители реально пользовались парками каждый день." },
    { tag: "№5 · ~65% тем (Сравнение A/B и 2-я часть вопроса) · Минус + перевес", en: "Of course, one small drawback is that the weather isn't always warm, but overall the fresh air and calm mood easily outweigh it.", trap: "Идеальная концовка на 30–42 с: честный мелкий минус → «easily outweigh it» (взрослый уровень B2+!).", ru: "Конечно, небольшой минус в том, что погода не всегда тёплая, но в целом свежий воздух и спокойный настрой с лёгкостью перевешивают." },
  ];

  /* Универсальный каркас Write an Email (8 блоков · подходит на 100% писем TOEFL 2026) */
  const EMAIL_TOP8 = [
    { tag: "1. Приветствие", en: "Dear Professor [Name], / Dear [Coordinator / Team],", trap: "Всегда запятая в конце! Не пиши 'Hello' без имени.", ru: "Уважаемый(ая)… (формальное приветствие)." },
    { tag: "2. Цель (запрос / проблема)", en: "Запрос (позитив): I am writing to ask whether it would be possible to [action]. | Проблема: I am writing to let you know about a brief issue with [topic].", trap: "НИКОГДА не пиши «a brief issue / Unfortunately» в позитивных письмах (стажировка, благодарность)!", ru: "Выбирай формулу по смыслу письма — не подставляй «проблему» к хорошей новости!" },
    { tag: "3. Буллет #1 · Конкретика", en: "First, I wanted to share one specific detail regarding [topic]: [fact / date / example].", trap: "Всегда 1 конкретный факт (дата, время, деталь), без общих слов!", ru: "Во-первых, хочу поделиться конкретной деталью по…" },
    { tag: "4. Буллет #2 · Предложение", en: "In addition, I would like to suggest [specific idea], as it would [clear benefit].", trap: "would like to + V1 · as = потому что (уровень B2+)", ru: "Кроме того, я хотел бы предложить…, поскольку это даст…" },
    { tag: "5. Буллет #3 · Вежливый вопрос", en: "Could you please let me know whether [subject + verb]?", trap: "Прямой порядок слов + знак '?' в самом конце!", ru: "Не могли бы вы сообщить, [подлежащее + глагол]?" },
    { tag: "6. Гибкость / альтернатива", en: "If that option does not fit your schedule, I would be happy to adjust to another time.", trap: "If + Present Simple (без will!) → would be happy to", ru: "Если этот вариант не подходит, я с радостью подстроюсь." },
    { tag: "7. Финал + благодарность", en: "Thank you very much for your time and help. I look forward to hearing from you soon.", trap: "look forward to HEARING (-ing! НЕ 'to hear'!)", ru: "Большое спасибо за ваше время и помощь. Буду ждать вашего ответа." },
    { tag: "8. Подпись", en: "Best regards, (новая строка) Yahor", trap: "Запятая после Best regards, имя с новой строки без точки.", ru: "С уважением, Егор." },
  ];

  /* Универсальный каркас Academic Discussion (8 блоков · 110–140 слов · подходит на 100% тем) */
  const DISC_TOP8 = [
    { tag: "1. Позиция + студент (100% тем!)", en: "In my view, [clear stance], so I strongly agree with [Name]'s point about [their idea].", trap: "ОДНА схема на все темы! Выбирай того из 2 студентов, чью сторону легче доказывать. Ставь тезис в середину (НЕ пиши «In my view, I strongly agree» подряд!).", ru: "На мой взгляд…, поэтому я полностью согласен с точкой зрения [Имя] о…" },
    { tag: "2. Свой аргумент (ключ к 5/5!)", en: "Building on that, one crucial factor that has not been mentioned yet is that [my new reason].", trap: "ETS снижает балл, если просто пересказать студента — добавь СВОЙ фактор!", ru: "Развивая эту мысль, важный неупомянутый фактор в том, что…" },
    { tag: "3. Механизм / раскрытие", en: "In practical terms, this means that [group] can [concrete effect] without [drawback].", trap: "Раскрывай причину в 2–3 фразах, не бросай её одной строкой!", ru: "На практике это означает, что [группа] сможет… без…" },
    { tag: "4. Живой пример", en: "For instance, when [specific group] [concrete action], the result is [clear outcome].", trap: "Проверяй орфографию: For instance (НЕ 'instanse')!", ru: "Например, когда… делают…, результатом становится…" },
    { tag: "5. Ответ оппоненту", en: "Admittedly, [Name] is right that [their point]; however, this issue can be minimized by [simple fix].", trap: "Точка с запятой перед however + запятая после (; however,)", ru: "Нужно признать, [Имя] прав(а) в том, что…; однако эту проблему легко снизить…" },
    { tag: "6. Условие / оговорка (C1)", en: "This approach works especially well provided that [clear condition].", trap: "provided that = при условии что (+ Present Simple, без will!)", ru: "Такой подход работает особенно хорошо при условии, что…" },
    { tag: "7. Эффект / следствие", en: "As a result, [main group] benefits both in the short term and in the long run.", trap: "both ... and ... — чистая параллельная конструкция!", ru: "В результате [группа] выигрывает как сразу, так и в перспективе." },
    { tag: "8. Чистая точка (на 8:30!)", en: "Therefore, I firmly believe that [short stance] is the most effective way forward.", trap: "Стоп ровно на 8:30 → 90 секунд ТОЛЬКО на чистку опечаток и артиклей!", ru: "Поэтому я твёрдо уверен, что… — наиболее эффективный путь." },
  ];

  const renderPhraseRow = (item, idx, prefix) => `
    <div class="hk-row">
      <div class="hk-row-main">
        <div class="hk-row-top">
          <span class="hk-tag">${esc(item.tag)}</span>
          ${item.trap ? `<span class="hk-trap">⚠ ${esc(item.trap)}</span>` : ""}
        </div>
        <div class="hk-en">${esc(item.en)}</div>
        <div class="hk-ru">${esc(item.ru)}</div>
      </div>
      <button type="button" class="sm ghost hk-play" data-hk-say="${esc(item.en)}" title="Прослушать носителя">🔊</button>
    </div>`;

  function viewSpeaking() {
    return `<div class="hk-wrap">
      <div class="hk-banner">
        <div>
          <div class="hk-kicker">МАТЕМАТИКА SPEAKING 4.0–4.5 (SFU)</div>
          <div class="hk-big">Take an Interview <b>15–16/20</b> + Listen &amp; Repeat <b>20–22/35</b> = <b style="color:var(--ok-ink)">4.0–4.5 / 6</b></div>
          <div class="sub" style="margin-top:3px">Каждый +1 балл в Interview весит в <b>1.75× больше</b>, чем +1 балл в Listen &amp; Repeat! Стабильные [4, 4, 4, 4] в Interview сразу страхуют длинные фразы #6–#7.</div>
        </div>
        <div class="row" style="gap:6px">
          <button type="button" class="sm" data-hk-cards="details_pack">🎯 Топ-5 структур деталей</button>
          <button type="button" class="sm ghost" data-hk-cards="lnr_top10">🃏 Карточки LnR (10)</button>
          <button type="button" class="sm ghost" data-hk-cards="ti_top10">🃏 Карточки Interview (10)</button>
        </div>
      </div>

      <div class="hk-grid2">
        <div class="card hk-card">
          <div class="hk-head">
            <h2>1. Listen &amp; Repeat · 5 правил</h2>
            <span class="pill p-acc">Цель: 22–24 / 35</span>
          </div>
          <ul class="hk-list">
            <li><b>Клад баллов — короткие #1–#4:</b> каждая фраза стоит 5 баллов. Возьми #1–#4 на <b>5 + 4 + 4 + 4 = 17/20</b> — и для 24/35 на длинных #5–#7 хватит скромных 3 + 2 + 2!</li>
            <li><b>#1–#4 БЕЗ МАРКЕРА:</b> смотри в подсвеченную зону картинки (даёт слово заранее), тихо шепчи за голосом (shadowing) и береги <b>a/the, предлоги (in/on/at/to) и -s/-ed</b>.</li>
            <li><b>#5–#7 — 4–5 первых букв на файл:</b> пиши только якоря + цифры/стрелки (<code>3p</code>, <code>←</code>, <code>✕F</code>). Служебные слова мозг достроит сам.</li>
            <li><b>НИКОГДА не бормочи!</b> Бормотание = <code>1–2/5</code>. Забыл слово → выкинь его или замени простым синонимом по картинке (<code>greenhouse → garden</code>) и <b>чётко закончи цельное предложение</b> = <code>3–4/5</code>!</li>
            <li><b>Самоисправление разрешено:</b> оговорился → спокойно поправься за 0.5 с и договори до точки (по ETS это всё ещё <code>4/5</code>).</li>
            <li><b>Автоматизм на незнакомых словах:</b> если попалось незнакомое слово — не зависай! Повтори его <b>по звучанию (фонетическое эхо)</b> или сохрани весь каркас вокруг него; на тренировке делай <b>Delayed Echo</b> (отложенное эхо через 1 с) на аудио в наушниках.</li>
          </ul>
        </div>

        <div class="card hk-card">
          <div class="hk-head">
            <h2>2. Take an Interview · 45 с на 16/20</h2>
            <span class="pill p-ok">Цель: [4, 4, 4, 4]</span>
          </div>
          <div class="hk-timeline">
            <div><b>0–5 с</b><span>Прямой ответ (без воды)</span></div>
            <div><b>5–16 с</b><span>Причина + 1 сложн. грамматика</span></div>
            <div><b>16–38 с</b><span>Живой пример с деталями</span></div>
            <div><b>38–43 с</b><span>Короткая живая точка!</span></div>
          </div>
          <ul class="hk-list" style="margin-top:10px">
            <li><b>Воронка ETS (в 100% официальных тестов):</b> <b>Q1</b> = твоя рутина/опыт → <b>Q2</b> = выбор A или B для себя → <b>Q3</b> = мнение/тренд (<i>«Some people believe…»</i>) → <b>Q4</b> = будущее/общество (часто <b>2 подвопроса</b>!).</li>
            <li><b>Концовка НЕ обязана быть длинной!</b> Это живой диалог, а не эссе: по рубрике ETS 2026 тяжёлый вывод (<i>«At the end of the day, for all of these reasons…»</i>) НЕ добавляет баллов. Хватит короткой точки на 3–5 слов (<i>«So yeah, that works best for me»</i>) — лучше потрать эти 6 с на 1 конкретную деталь или <b>Present/Past Perfect</b>!</li>
            <li><b>Спасаем Q3–Q4 (главная зона роста):</b> на вопрос про общество не уходи в философию — сразу привяжи к бытовому примеру (учёба/проект, спорт, дорога, ремонт) + закрой 2-ю часть через <i>«As for the second part…»</i>.</li>
            <li><b>Запнулся?</b> Не молчи дольше 0.8 с — вставь <i>«What I mean is, basically…»</i> и закончи мысль простыми словами.</li>
          </ul>
        </div>
      </div>

      <div class="card hk-card" style="border-color:var(--bad-border);background:var(--bad-bg)">
        <div class="hk-head">
          <h2>🚨 Личный анти-лист Speaking (после Arno Mock #1 · поднимает Language Use 2.0 → 4.0!)</h2>
          <span class="pill p-bad">Выжечь навсегда!</span>
        </div>
        <ul class="hk-list">
          <li><b><s>affectionately</s> → <code>effective / effectively</code>:</b> «affectionately» = <i>ласково/нежно</i>! Для работы и учёбы говори ТОЛЬКО <b>more effectively</b>.</li>
          <li><b><s>much more easier</s> → <code>much easier</code>:</b> никогда не ставь <code>more</code> перед словом на <code>-er</code>!</li>
          <li><b><s>I has already known</s> → <code>I had already learned / knew</code>:</b> в Past Perfect всегда <b>had</b> (для всех лиц), а вместо <i>«a person with English speaker»</i> говори <b>an English speaker</b>.</li>
          <li><b>Не ломай чужие длинные шаблоны:</b> если путаешься в <i>«from my own routine»</i> (вышло <i>«other team»</i>) или повторяешь 3 раза <i>«for example, for instance»</i> — говори проще: <b>«For example, last month…»</b>.</li>
          <li><b>Listen &amp; Repeat #1–#4:</b> не глотай артикль <code>the</code> и модальный <code>must</code> — они стоят целый балл на коротких фразах!</li>
        </ul>
      </div>

      <div class="card hk-card" style="border-color:var(--ets-teal)">
        <div class="hk-head">
          <h2>💎 4 грамматические базы для Interview 16/20 (поднимают 3/5 → 4–5/5)</h2>
          <span class="pill p-acc">Вставляй по 1 в каждый ответ!</span>
        </div>
        <div class="sub" style="margin-bottom:8px">По рубрике ETS, разница между 3/5 и 4–5/5 — разнообразие грамматики (не один плоский Present Simple). Выучи эти 4 короткие базы и отработай их в <b>Speaking → 🧩 Фразы в контексте → 💎 Грамматика 4→5</b>!</div>
        <div class="hk-rows">${TI_GRAMMAR4.map((it, i) => renderPhraseRow(it, i, "grm")).join("")}</div>
      </div>

      <div class="card hk-card" style="border-color:var(--gold-border)">
        <div class="hk-head">
          <h2>🎯 ТОП-5 структур деталей (по убыванию: от 95% тем к 65%)</h2>
          <span class="pill p-ok">Выучи только эти 5!</span>
        </div>
        <div class="sub" style="margin-bottom:8px">Первые две структуры закрывают <b>почти любой вопрос TOEFL</b> (парк, учёба, ИИ, привычки, город). Выучи их сверху вниз — и Q3–Q4 перестанут падать в 2/5!</div>
        <div class="hk-rows">${DETAIL_PACK.map((it, i) => renderPhraseRow(it, i, "det")).join("")}</div>
      </div>

      <div class="card hk-card">
        <div class="hk-head">
          <h2>🎤 Топ-10 конструкций Listen &amp; Repeat (85% фраз TOEFL)</h2>
          <span class="sub">Нажми 🔊 — прослушай ритм и повтори вслух</span>
        </div>
        <div class="hk-rows">${LNR_TOP10.map((it, i) => renderPhraseRow(it, i, "lnr")).join("")}</div>
      </div>

      <div class="card hk-card">
        <div class="hk-head">
          <h2>🎙 Топ-10 конструкций Take an Interview (Q1–Q4)</h2>
          <span class="sub">Выучи эти 10 коротких связок — закроют 100% вопросов</span>
        </div>
        <div class="hk-rows">${TI_TOP10.map((it, i) => renderPhraseRow(it, i, "ti")).join("")}</div>
      </div>
    </div>`;
  }

  function viewReading() {
    return `<div class="hk-wrap">
      <div class="hk-banner">
        <div>
          <div class="hk-kicker">ЦЕЛЬ READING: 4.5 / 6</div>
          <div class="hk-big">Главный ключ — <b>Complete the Words ≥ 75%</b> (пробивает Module 1 ≥ 60% → Hard Module 2!)</div>
          <div class="sub" style="margin-top:3px">Daily Life и Academic у тебя уже сильные — не сливай время, держи ритм 3:00 на 10 пропусков C-Test.</div>
        </div>
      </div>

      <div class="hk-grid2">
        <div class="card hk-card">
          <div class="hk-head">
            <h2>1. Complete the Words (C-Test)</h2>
            <span class="pill p-acc">60% веса Reading</span>
          </div>
          <ul class="hk-list">
            <li><b>Правило 2 проходов:</b> сначала дочитай предложение до точки → закрой лёгкие служебные слова → потом добивай смысловые корни.</li>
            <li><b>Считай клетки точно:</b> 1 ячейка = ровно 1 буква. Это моментально отсекает 90% лишних вариантов.</li>
            <li><b>0 частичных баллов за окончания:</b> перед проверкой пробеги глазами все 10 слов на <b>-s / -ed / -ing / множественное число</b>!</li>
            <li><b>Часть речи решает:</b> после <code>a/the/my</code> → существительное; после <code>to</code> → глагол V1; перед существительным → прилагательное.</li>
          </ul>
        </div>

        <div class="card hk-card">
          <div class="hk-head">
            <h2>2. Топ-10 автопилотов по началу слова</h2>
            <span class="pill p-ok">Сразу по числу клеток</span>
          </div>
          <div class="hk-chips">
            <div><code>th__</code> → that / this / they / then</div>
            <div><code>wh___</code> → which / where / while</div>
            <div><code>be_____</code> → because / between</div>
            <div><code>ho_____</code> → however</div>
            <div><code>al______</code> → although</div>
            <div><code>wi_____</code> → without</div>
            <div><code>th_____</code> → through / thought</div>
            <div><code>an_____</code> → another</div>
            <div><code>in______</code> → increase / including</div>
            <div><code>pr_____</code> → provide / process</div>
          </div>
        </div>
      </div>

      <div class="card hk-card">
        <div class="hk-head">
          <h2>3. Academic Passage &amp; Daily Life (4 правила)</h2>
          <span class="sub">Таймер 5:30 · кнопка Review позволяет вернуться</span>
        </div>
        <ul class="hk-list">
          <li><b>Сначала вопрос, потом абзац:</b> не читай весь текст вслепую — найди ключевое слово вопроса и сканируй 2–3 нужные строки.</li>
          <li><b>Ищи перефраз и метод «2 + 2»:</b> сначала выкини 2 мусорных варианта (крайности <code>always / never / only</code> и «словесный салат»), затем из 2 оставшихся проверь знак/пару (<code>Swap Trap</code>) и бери спокойный перефраз!</li>
          <li><b>Красные флаги-ловушки:</b> слова <code>always / never / completely / only / proves</code> в вариантах почти всегда неверны; правильные звучат осторожно (<code>may / likely / suggests / primarily</code>).</li>
          <li><b>Тайминг роутера:</b> застрял больше 60 секунд на 1 вопросе — выбери лучший из 2, отметь и иди дальше (в конце вернёшься через <b>Review</b>).</li>
        </ul>
      </div>
    </div>`;
  }

  /* 8 микро-тренировок «Охотник за ловушками ETS (Метод 2+2)» для Listening */
  const LIST_TRAP_DRILLS = [
    {
      tag: "1/8 · Swap / 180° (как в v12-lt16)",
      audio: "A healthy salt marsh stores carbon underground several times faster than an inland forest. Wet marsh mud has very little oxygen, so dead grass roots rot very slowly.",
      q: "Why do dead plant roots last much longer in salt marshes than in dry forests?",
      opts: [
        "Marsh grasses always grow taller and thicker than forest trees",
        "Daily ocean tides push extra oxygen deep into buried grass roots",
        "Wet marsh mud lacks oxygen, which slows down plant decay greatly",
        "Dry forests never have microbes that can break down fallen leaves"
      ],
      ans: 2,
      trash: "A и D вылетают за 3 с (крайности «always / never» + не было в аудио).",
      duel: "B — ловушка на 180° (в аудио мало кислорода, а в B «extra oxygen»!). C — точный перефраз «very little oxygen → rot very slowly»."
    },
    {
      tag: "2/8 · Вопрос «Why does the professor mention…?»",
      audio: "Real objects often sound flat or fake through a studio microphone. For example, to recreate footsteps on snow, an artist might squeeze cornstarch inside a leather bag.",
      q: "Why does the professor mention squeezing cornstarch inside a leather bag?",
      opts: [
        "To show that substitute props often sound more realistic than real ones",
        "To explain how leather bags protect studio microphones from snow",
        "To compare older outdoor recording methods with modern digital filters",
        "To warn students that cornstarch is difficult to clean in recording rooms"
      ],
      ans: 0,
      trash: "C и D — чистый вымысел (про фильтры и уборку вообще не говорили).",
      duel: "B — Word Salad (знакомые слова leather bag + microphone + snow склеены в чушь!). Правило ETS: ответ на «Why mention?» — в ПРЕДЫДУЩЕЙ фразе («real objects sound fake» → A)."
    },
    {
      tag: "3/8 · Разворот в Conversations (Было → Стало)",
      audio: "M: Are we still rehearsing tonight at seven? W: Wait—Sam has orchestra until eight, and 14 slides might pass the 10-minute limit. M: Let's trim the background graphs to two slides and meet tomorrow at noon instead.",
      q: "When do the students decide to practice together?",
      opts: [
        "Tonight at seven o'clock right after finishing fourteen slides",
        "Tonight at eight o'clock once Sam leaves orchestra rehearsal",
        "Tomorrow at noon after trimming the background graphs",
        "Next week after asking the professor for extra presentation time"
      ],
      ans: 2,
      trash: "D не было в диалоге; A — старый отменённый план (7 tonight).",
      duel: "B — ловушка на цифру из текста (8 часов — это конец оркестра, но встреча НЕ в 8!). После слова «instead» звучит финальное решение: tomorrow at noon (C)."
    },
    {
      tag: "4/8 · Подмена даты старта (Conversations)",
      audio: "Student: Does the gym freeze start right away? I'd still like to swim until Friday when my flight leaves. Staff: Just set the start date for Saturday, and billing pauses automatically until September first.",
      q: "When will the student's membership freeze begin?",
      opts: [
        "Immediately today before her final swim sessions",
        "On Saturday, after she finishes swimming through Friday",
        "On September first, when fall classes begin",
        "Ninety days after she returns from her summer trip"
      ],
      ans: 1,
      trash: "D — словесный салат с «90 дней»; A — отменено (она хочет плавать до пятницы).",
      duel: "C — дата ОКОНЧАНИЯ паузы (Sept 1), а не начала! Стрелка «swim thru Fri → freeze starts Sat» сразу даёт B."
    },
    {
      tag: "5/8 · Announcements: Исключение (except / unless)",
      audio: "Starting Monday, the East Garage closes for repaving until Thursday. Permit holders should park in Lot C instead—except evening lab staff, who may still use the ground level after 6 p.m.",
      q: "Who is still allowed to park in the East Garage during the repairs?",
      opts: [
        "All permit holders who arrive before Monday morning",
        "Evening lab staff using the ground floor after six o'clock",
        "Students who normally park in Lot C on Thursday afternoons",
        "Any driver who leaves the garage before the repaving finishes"
      ],
      ans: 1,
      trash: "A и D содержат крайности («All / Any») и противоречат закрытию гаража.",
      duel: "C — перепутанные пары (Lot C для обычных водителей, а не наоборот). Триггер «except» сразу выводит на B!"
    },
    {
      tag: "6/8 · Main Topic: Слишком узко (Too Narrow)",
      audio: "Coastal salt marshes trap carbon fast because wet mud lacks oxygen. Tides also bury old grass deeper under fresh mud. However, when developers drain marshes for shipping lanes, oxygen enters and releases centuries of stored carbon.",
      q: "What is the main topic of this talk?",
      opts: [
        "How new shipping lanes improve daily tide flow through coastal bays",
        "Why inland rainforests store more carbon per acre than coastal marshes",
        "How coastal marshes trap carbon and why draining them harms the climate",
        "Why rising ocean tides wash fresh mud into underground forest roots"
      ],
      ans: 2,
      trash: "A и D — ложные связи (Word Salad); B — переворот знака на 180°.",
      duel: "На Q1 (Main Topic) верный ответ ETS покрывает ОБЕ части лекции: как работает + почему важно беречь (C)."
    },
    {
      tag: "7/8 · Choose a Response: Анти-Эхо",
      audio: "Woman: Excuse me, is this the line for picking up replacement student ID cards?",
      q: "Choose the most natural response:",
      opts: [
        "Yes, I replaced my library book yesterday afternoon.",
        "Actually, this line is for parking passes—IDs are at Window 4.",
        "No, the student center never prints any cards on campus.",
        "Yes, I really like the design on the new student cards."
      ],
      ans: 1,
      trash: "A и D — классическое Эхо (повторили «replaced / student cards», но не ответили на вопрос!).",
      duel: "C — абсурдная крайность («never»). B даёт живую косвенную поправку («Actually…») и сразу решает проблему говорящей!"
    },
    {
      tag: "8/8 · Подмена пары A ↔ B (Academic Talk)",
      audio: "Unlike bees, which rely on bright colors and sweet nectar, night-blooming cacti attract bats using pale white petals and a strong musty scent.",
      q: "According to the professor, how do night-blooming cacti attract bats?",
      opts: [
        "By producing bright colors that reflect moonlight at night",
        "By using pale petals together with a strong musty odor",
        "By competing directly with bees for sweet daytime nectar",
        "By closing their petals whenever bats fly near the desert"
      ],
      ans: 1,
      trash: "C и D — не было в лекции.",
      duel: "A — классический Swap Trap (приклеили признак ПЧЁЛ «bright colors» к ЛЕТУЧИМ МЫШАМ!). Запись [Bees: bright+sweet | Bats: white+musty] мгновенно даёт B."
    }
  ];

  function viewListening() {
    return `<div class="hk-wrap">
      <div class="hk-banner">
        <div>
          <div class="hk-kicker">ГЛАВНЫЙ КОЗЫРЬ ДЛЯ OVERALL 4.5–5.0</div>
          <div class="hk-big">Метод <b>«Отсев 2 + 2»</b> + микро-заметки <b>«Стрелки-пары»</b> = Listening <b style="color:var(--ok-ink)">4.5–5.0 / 6</b></div>
          <div class="sub" style="margin-top:3px">На реальном TOEFL 80–90% вопросов строятся по одной схеме: <b>2 явных мусорных варианта + 1 ловушка на 180°/подмену + 1 точный перефраз</b>. Слушай через динамики с маркером и файлом!</div>
        </div>
      </div>

      <div class="card hk-card" style="border-color:var(--ets-teal)">
        <div class="hk-head">
          <h2>🎯 Официальная схема ETS · Метод «Отсев 2 + 2» (работает и в Listening, и в Reading!)</h2>
          <span class="pill p-ok">Спасает +1.0–1.5 балла!</span>
        </div>
        <div class="hk-grid2" style="margin-top:8px">
          <div>
            <div style="font-weight:800;color:#F87171;margin-bottom:6px">Шаг 1 (5 с) · Сразу выкидываем 2 «мусорных» варианта:</div>
            <ul class="hk-list">
              <li><b>1. Крайность / вымысел:</b> слова <code>always / never / only / completely / all</code> или тема, которой вообще не было в записи.</li>
              <li><b>2. Эхо / «Словесный салат» (Word Salad):</b> знакомые слова из аудио (<code>14 slides</code>, <code>shipping lanes</code>), но склеены в <b>ложное действие</b>!</li>
            </ul>
          </div>
          <div>
            <div style="font-weight:800;color:#4ADE80;margin-bottom:6px">Шаг 2 (10 с) · Битва 2 оставшихся (где решается 4.0 vs 5.0!):</div>
            <ul class="hk-list">
              <li><b>3. Ловушка 180° / Подмена пары (Swap Trap):</b> перевёрнутый знак (<code>faster than</code> ↔ <code>more than</code>) или скрещённые пары (<code>лес + медленно</code>, <code>болото + много O2</code>).</li>
              <li><b>4. Верный ответ ETS:</b> спокойный <b>перефраз</b> того же смысла простыми словами (<code>very little O2 → lacks oxygen</code>).</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="hk-grid2">
        <div class="card hk-card">
          <div class="hk-head">
            <h2>1. Academic Talks · Стрелки-пары (не пиши предложения!)</h2>
            <span class="pill p-ok">38% веса Listening</span>
          </div>
          <div class="hk-timeline">
            <div><b>1. Тема</b><span>Первые 10 с (2–3 сл.)</span></div>
            <div><b>2. Пары A / B</b><span>Знаки + / − и стрелки</span></div>
            <div><b>3. Пример</b><span>ex: и ЗАЧЕМ назван</span></div>
            <div><b>4. !However</b><span>Поворот и вывод</span></div>
          </div>
          <div class="note" style="margin-top:10px;font-family:monospace;line-height:1.55;background:rgba(15,23,42,.35);padding:8px 10px;border-radius:8px">
            <b>Эталон заметок на всю лекцию (4 строчки → 4/4!):</b><br>
            • Forest (dry, +O2) → fast rot → C back<br>
            • Marsh  (wet, -O2) → slow rot → traps C (faster!)<br>
            • Tides → +mud → buries deeper<br>
            • !Drain/dig → +O2 → old C back to air
          </div>
          <ul class="hk-list" style="margin-top:8px">
            <li><b>Вопрос «Why does the professor mention X?»</b> — ответ ВСЕГДА за <b>1 фразу ДО</b> примера (идея, которую он иллюстрирует, а не сам пример!).</li>
            <li><b>Вопрос №1 (Main Topic):</b> верный ответ покрывает <b>всю лекцию целиком</b> (часто 2 части: <i>как работает + почему важно</i>), а не один пример.</li>
          </ul>
        </div>

        <div class="card hk-card">
          <div class="hk-head">
            <h2>2. 6 слов-сирен в голосе диктора (сразу ставь «!»)</h2>
            <span class="pill p-acc">95% попадут в вопросы</span>
          </div>
          <ul class="hk-list">
            <li><b><code>However / Yet / Surprisingly</code></b> — главный поворот лекции (почти 100% будет вопрос!).</li>
            <li><b><code>So, why does that happen? / The reason is…</code></b> — диктор прямо диктует ответ на вопрос <i>Why…?</i>.</li>
            <li><b><code>For example / Similarly</code></b> — жди вопрос <i>Why does the professor mention…?</i>.</li>
            <li><b><code>Wait— / Actually / Instead</code> (Conversations)</b> — 1-й план отменяется! Рисуй стрелку <code>Было ❌ → Стало ✅</code>.</li>
            <li><b><code>Moved to / Rescheduled / Except / Unless</code> (Announcements)</b> — подмена времени/места и исключение для особой группы.</li>
            <li><b><code>This explains why… / As a result</code></b> — финальный вывод (закрывает Q1 и Q4!).</li>
          </ul>
        </div>
      </div>

      <div class="card hk-card" style="border-color:var(--gold-border)">
        <div class="hk-head">
          <h2>🎮 Мини-тренажёр · Охотник за ловушками ETS (8 карточек «Метод 2+2»)</h2>
          <span class="pill p-acc" id="hk-lt-prog">0 / 8</span>
        </div>
        <div class="sub" style="margin-bottom:10px">Прочитай (или прослушай 🔊) короткий фрагмент, мысленно выкини 2 мусорных варианта и поймай правильный перефраз — сразу увидишь разбор всех 4 ловушек ETS!</div>
        <div id="hk-lt-box"></div>
      </div>
    </div>`;
  }

  function viewWriting() {
    return `<div class="hk-wrap">
      <div class="hk-banner">
        <div>
          <div class="hk-kicker">ЦЕЛЬ WRITING: 4.5 / 6</div>
          <div class="hk-big">Универсальный каркас (8 + 8 фраз) + <b>60–90 с вычитки в конце</b> + BaS ≥ 8/10</div>
          <div class="sub" style="margin-top:3px">Опечатка в ключевом слове (вроде <i>impotite</i> вместо <i>impolite</i>) ломает смысл для AI-оценщика ETS и режет сразу целый балл.</div>
        </div>
        <div class="row" style="gap:6px">
          <button type="button" class="sm" data-hk-cards="email_top8">🃏 Карточки Email (8)</button>
          <button type="button" class="sm ghost" data-hk-cards="disc_top8">🃏 Карточки Discussion (8)</button>
        </div>
      </div>

      <div class="hk-grid2">
        <div class="card hk-card">
          <div class="hk-head">
            <h2>1. Write an Email · Формула 7:00</h2>
            <span class="pill p-ok">30% веса · 110–140 слов</span>
          </div>
          <div class="hk-timeline">
            <div><b>0:00–0:45</b><span>Прочитать 3 пункта</span></div>
            <div><b>0:45–3:00</b><span>Opening + Буллет #1</span></div>
            <div><b>3:00–6:00</b><span>Буллеты #2, #3 + финал</span></div>
            <div><b>6:00–7:00</b><span>ТОЛЬКО вычитка!</span></div>
          </div>
          <ul class="hk-list" style="margin-top:10px">
            <li><b>Конкретика в КАЖДОМ пункте:</b> назови 1 деталь (дату, время, имя, причину) — общие фразы режут балл до 3/5.</li>
            <li><b>Регистр и знаки:</b> запятая после <code>Dear …,</code> и <code>Best regards,</code>; знак <code>?</code> в конце вежливого вопроса.</li>
          </ul>
        </div>

        <div class="card hk-card">
          <div class="hk-head">
            <h2>2. Academic Discussion · Формула 10:00</h2>
            <span class="pill p-acc">35% веса · 110–140 слов</span>
          </div>
          <div class="hk-timeline">
            <div><b>1. Позиция</b><span>Чёткий выбор + имя</span></div>
            <div><b>2. Свой довод</b><span>2–3 фр. (главный вес!)</span></div>
            <div><b>3. Пример</b><span>Факт + результат</span></div>
            <div><b>8:30 Стоп!</b><span>90 с вычитка</span></div>
          </div>
          <ul class="hk-list" style="margin-top:10px">
            <li><b>Правило 25/75:</b> максимум 25–30% текста — связки-рамки из таблицы ниже, минимум <b>70% — конкретика по теме</b>.</li>
            <li><b>Чек-лист 8:30–10:00:</b> 1) опечатки (<code>whether / through / instance</code>), 2) артикли <code>a/an/the</code>, 3) <code>I</code> заглавной, 4) точка в конце.</li>
          </ul>
        </div>
      </div>

      <div class="card hk-card" style="border-color:var(--bad-border);background:var(--bad-bg)">
        <div class="hk-head">
          <h2>🚨 Личный анти-лист Writing (после Arno Mock #1 · быстрые +1.5 балла!)</h2>
          <span class="pill p-bad">Проверяй на вычитке!</span>
        </div>
        <ul class="hk-list">
          <li><b>Правило «скучных деталей» в Email:</b> выдумывай только правдоподобные бытовые факты <b>прямо по 3 пунктам задания</b> (дата, время, отдел, сумма) — никаких случайных сюжетных поворотов вроде «нашёл $100 под кроватью», за уход от темы и странный тон ETS режет балл!</li>
          <li><b>Build a Sentence — пассив + стоп-таймер 30 с:</b> проверяй связку пассива <code>be + V3</code> (<code>was/were/will be + V3</code>, <code>has been + V3</code>); застрял больше 30 с → ставь лучший вариант и <b>СРАЗУ NEXT</b>!</li>
          <li><b>Email — тон + все 3 буллета + орфография:</b> НЕ пиши <code>a brief issue / Unfortunately</code> на позитивный оффер! На вычитке (последние 70 с) проверяй 3-й буллет и коварные слова: <b><code>internship</code></b> (с буквой n!), <b><code>firm</code></b> (не farm!), <b><code>out</code></b> (не oud!), <b><code>it was</code></b> (не if was!).</li>
          <li><b>Discussion — без «вирусов» и <code>bad things</code>:</b> бери только понятный аргумент (экономика / наука / экология / образование), НЕ пиши <i>«In my view, I believe»</i> (выбери что-то одно!), проверяй <b><code>nobody knows</code></b> (-s!) и полное последнее предложение.</li>
        </ul>
      </div>

      <div class="card hk-card">
        <div class="hk-head">
          <h2>✉️ Сводная таблица · Write an Email (8 универсальных блоков)</h2>
          <span class="sub">Закрывают 100% писем ETS · нажми 🔊 чтобы запомнить ритм</span>
        </div>
        <div class="hk-rows">${EMAIL_TOP8.map((it, i) => renderPhraseRow(it, i, "em")).join("")}</div>
      </div>

      <div class="card hk-card">
        <div class="hk-head">
          <h2>💬 Сводная таблица · Academic Discussion (8 универсальных блоков)</h2>
          <span class="sub">Подставляй свою тему в [скобки] — готовый ответ уровня 4.5–5.0 / 5</span>
        </div>
        <div class="hk-rows">${DISC_TOP8.map((it, i) => renderPhraseRow(it, i, "ds")).join("")}</div>
      </div>

      <div class="card hk-card">
        <div class="hk-head">
          <h2>3. Build a Sentence (6:00 · 10 заданий · 35% веса)</h2>
          <span class="sub">36 с/пункт · без кнопки Back</span>
        </div>
        <ul class="hk-list">
          <li><b>Сначала ядро:</b> найди <code>Кто + Глагол</code>, затем хвост (<code>где / когда</code>).</li>
          <li><b>Ловушка #1 — Косвенный вопрос:</b> после <code>Do you know / Could you tell me / I wonder + if / whether / when / where / why</code> <b>ВСЕГДА прямой порядок слов</b> (<code>where the bookstore is</code>, БЕЗ <code>does/did</code>!).</li>
          <li><b>Пассив и герундий:</b> <code>be + V3</code> (<code>will be posted</code>); после предлога → <code>-ing</code> (<code>look forward to hearing</code>).</li>
        </ul>
      </div>
    </div>`;
  }

  function view(section) {
    if (section === "speaking") return viewSpeaking();
    if (section === "reading") return viewReading();
    if (section === "listening") return viewListening();
    if (section === "writing") return viewWriting();
    return viewSpeaking();
  }

  function wire(root, onOpenCards) {
    if (!root) return;
    let activeCtrl = null;
    root.querySelectorAll("[data-hk-say]").forEach((btn) => {
      btn.onclick = async () => {
        if (activeCtrl) { try { activeCtrl.abort(); } catch (_) {} }
        activeCtrl = new AbortController();
        const prev = btn.textContent;
        btn.textContent = "⏳";
        btn.disabled = true;
        try {
          if (window.ETS_PLAY_EXAM_PROMPT) {
            await window.ETS_PLAY_EXAM_PROMPT(btn.dataset.hkSay, { signal: activeCtrl.signal });
          }
        } catch (_) {}
        finally {
          if (btn.isConnected) { btn.textContent = prev; btn.disabled = false; }
        }
      };
    });
    root.querySelectorAll("[data-hk-cards]").forEach((btn) => {
      btn.onclick = () => {
        if (typeof onOpenCards === "function") onOpenCards(btn.dataset.hkCards);
      };
    });

    /* Интерактивный мини-тренажёр «Охотник за ловушками ETS (2+2)» в Лайфхаках Listening */
    const ltBox = root.querySelector("#hk-lt-box");
    const ltProg = root.querySelector("#hk-lt-prog");
    if (ltBox) {
      let ltIdx = 0;
      let ltScore = 0;
      const ltDone = {};
      const renderLt = () => {
        const d = LIST_TRAP_DRILLS[ltIdx];
        const chosen = ltDone[ltIdx];
        const answeredCount = Object.keys(ltDone).length;
        if (ltProg) ltProg.textContent = `${answeredCount} / ${LIST_TRAP_DRILLS.length} (верно: ${ltScore})`;
        ltBox.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">
            <span class="hk-tag">${esc(d.tag)}</span>
            <div style="display:flex;gap:6px">
              <button type="button" class="sm ghost" id="hk-lt-play">🔊 Прослушать фрагмент</button>
              <button type="button" class="sm ghost" id="hk-lt-prev" ${ltIdx === 0 ? "disabled" : ""}>← Назад</button>
              <button type="button" class="sm ghost" id="hk-lt-next" ${ltIdx === LIST_TRAP_DRILLS.length - 1 ? "disabled" : ""}>Дальше →</button>
            </div>
          </div>
          <div style="padding:10px 12px;border-radius:10px;background:rgba(15,23,42,.35);border:1px solid rgba(148,163,184,.25);margin-bottom:10px;font-size:13.5px;line-height:1.5">
            <b>Фрагмент аудио:</b> «${esc(d.audio)}»
          </div>
          <div style="font-weight:700;margin-bottom:8px">${esc(d.q)}</div>
          <div style="display:grid;gap:7px">
            ${d.opts.map((o, i) => {
              const letters = ["A", "B", "C", "D"];
              let st = "";
              if (chosen !== undefined) {
                if (i === d.ans) st = "border-color:#22C55E;background:rgba(34,197,94,.16);color:#DCFCE7";
                else if (i === chosen) st = "border-color:#EF4444;background:rgba(239,68,68,.16);color:#FEE2E2";
                else st = "opacity:.55";
              }
              return `<button type="button" class="opt" data-hk-ltopt="${i}" style="text-align:left;padding:9px 12px;${st}"><b>${letters[i]}.</b> ${esc(o)}</button>`;
            }).join("")}
          </div>
          ${chosen !== undefined ? `
            <div class="res ${chosen === d.ans ? "ok" : "bad"}" style="margin-top:10px;padding:10px 12px;font-size:13px;line-height:1.5">
              <div><b>${chosen === d.ans ? "✅ Верно! Ловушка не сработала." : "❌ Попался в ловушку ETS!"}</b></div>
              <div style="margin-top:4px"><b>Шаг 1 (отсев 2 мусорных):</b> ${esc(d.trash)}</div>
              <div style="margin-top:3px"><b>Шаг 2 (битва последних 2):</b> ${esc(d.duel)}</div>
            </div>` : ""}
        `;
        const playBtn = ltBox.querySelector("#hk-lt-play");
        if (playBtn) {
          playBtn.onclick = async () => {
            if (activeCtrl) { try { activeCtrl.abort(); } catch (_) {} }
            activeCtrl = new AbortController();
            playBtn.disabled = true;
            playBtn.textContent = "⏳ Звучит...";
            try {
              if (window.ETS_PLAY_EXAM_PROMPT) {
                await window.ETS_PLAY_EXAM_PROMPT(d.audio, { signal: activeCtrl.signal });
              }
            } catch (_) {}
            finally {
              if (playBtn.isConnected) { playBtn.disabled = false; playBtn.textContent = "🔊 Прослушать фрагмент"; }
            }
          };
        }
        const prevBtn = ltBox.querySelector("#hk-lt-prev");
        const nextBtn = ltBox.querySelector("#hk-lt-next");
        if (prevBtn) prevBtn.onclick = () => { if (ltIdx > 0) { ltIdx--; renderLt(); } };
        if (nextBtn) nextBtn.onclick = () => { if (ltIdx < LIST_TRAP_DRILLS.length - 1) { ltIdx++; renderLt(); } };
        ltBox.querySelectorAll("[data-hk-ltopt]").forEach((b) => {
          b.onclick = () => {
            if (ltDone[ltIdx] !== undefined) return;
            const pick = Number(b.dataset.hkLtopt);
            ltDone[ltIdx] = pick;
            if (pick === d.ans) ltScore++;
            renderLt();
          };
        });
      };
      renderLt();
    }
  }

  return { view, wire, LNR_TOP10, TI_TOP10, EMAIL_TOP8, DISC_TOP8 };
})();
