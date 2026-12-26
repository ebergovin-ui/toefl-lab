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
    { tag: "Чистая точка (38–42 с)", en: "So overall, that's why I feel this approach works best for me.", ru: "Так что в целом именно поэтому этот подход работает для меня лучше всего." },
  ];

  /* Конструктор КОНКРЕТНЫХ ДЕТАЛЕЙ для Speaking (Take an Interview + Listen & Repeat) — закрывает главную причину оценки 3 вместо 4! */
  const DETAIL_PACK = [
    { tag: "1. Место и вид (парк / город / кампус)", en: "What makes it really pleasant is the layout: wide shady paths, clean benches, and quiet green corners away from traffic.", trap: "Дай 2–3 зримые детали (дорожки, лавочки, тишина), не ограничивайся 1 словом!", ru: "Что делает его реально приятным — планировка: широкие тенистые дорожки, чистые скамейки и тихие зелёные уголки вдали от машин." },
    { tag: "2. Атмосфера и люди вокруг", en: "Whenever I go there in the evening, you can see families walking, students jogging, and friends chatting by the pond.", trap: "Назови 2–3 группы людей + что они делают — ответ сразу оживает на 4/5!", ru: "Когда я прихожу туда вечером, видно гуляющие семьи, бегающих студентов и друзей, болтающих у пруда." },
    { tag: "3. Конкретный случай (когда и что делал)", en: "Just last weekend, I went there for an hour after studying to clear my head and listen to an audiobook.", trap: "Привязка «когда + зачем + конкретное действие» вместо пустого «last week».", ru: "Буквально в прошлые выходные я пошёл туда на час после учёбы — проветрить голову и послушать аудиокнигу." },
    { tag: "4. Ощущение и польза (эффект)", en: "After spending even twenty minutes in that calm atmosphere, I feel much more refreshed and ready to focus again.", trap: "Всегда добавляй результат/эффект в конце примера (+0.5–1.0 балла!).", ru: "Даже после 20 минут в такой спокойной атмосфере я чувствую себя свежее и снова готов фокусироваться." },
    { tag: "5. Конкретика про учёбу / инструмент / ИИ", en: "Specifically, instead of just reading passively, I use it to break down a tricky physics problem step by step and check my mistakes.", trap: "На вопрос про технологии/учёбу называй ТОЧНОЕ действие (step by step, check mistakes).", ru: "Конкретно, вместо пассивного чтения я использую это, чтобы разобрать сложную задачу по шагам и проверить ошибки." },
    { tag: "6. Конкретика для Q3–Q4 (плюс + компромисс)", en: "On a practical level, cities need well-maintained public spaces with lighting and bike lanes so people actually use them safely.", trap: "В Q3–Q4 называй 2–3 конкретных элемента инфраструктуры (lighting, bike lanes, public transit)!", ru: "На практике городам нужны ухоженные общественные пространства с освещением и велодорожками, чтобы люди реально пользовались ими." },
    { tag: "7. Детали локаций для Listen & Repeat", en: "Right across from the main entrance, just past the information desk, along the stone walkway, on the second floor.", trap: "Учи эти 4 связки как единые блоки — в LnR они идут почти в каждой 2-й фразе!", ru: "Прямо напротив главного входа · сразу за стойкой информации · вдоль каменной дорожки · на втором этаже." },
    { tag: "8. Детали времени и правил для LnR", en: "Every weekday morning from nine to five · within fifteen minutes · free of charge with your student ID · are not permitted inside.", trap: "Отрицания (not permitted / no longer) и предлоги времени — главный источник потери балла!", ru: "Каждое утро по будням с 9 до 5 · в течение 15 минут · бесплатно по студенческому · внутри не разрешены." },
  ];

  /* Универсальный каркас Write an Email (8 блоков · подходит на 100% писем TOEFL 2026) */
  const EMAIL_TOP8 = [
    { tag: "1. Приветствие", en: "Dear Professor [Name], / Dear [Coordinator / Team],", trap: "Всегда запятая в конце! Не пиши 'Hello' без имени.", ru: "Уважаемый(ая)… (формальное приветствие)." },
    { tag: "2. Цель (запрос / проблема)", en: "I am writing to ask whether it would be possible to [action]. / I am writing to let you know about a brief issue with [topic].", trap: "whether + прямой порядок слов (без does/did!)", ru: "Пишу, чтобы спросить, возможно ли… / сообщить о небольшой проблеме с…" },
    { tag: "3. Буллет #1 · Конкретика", en: "First, I wanted to share one specific detail regarding [topic]: [fact / date / example].", trap: "Всегда 1 конкретный факт (дата, время, деталь), без общих слов!", ru: "Во-первых, хочу поделиться конкретной деталью по…" },
    { tag: "4. Буллет #2 · Предложение", en: "In addition, I would like to suggest [specific idea], as it would [clear benefit].", trap: "would like to + V1 · as = потому что (уровень B2+)", ru: "Кроме того, я хотел бы предложить…, поскольку это даст…" },
    { tag: "5. Буллет #3 · Вежливый вопрос", en: "Could you please let me know whether [subject + verb]?", trap: "Прямой порядок слов + знак '?' в самом конце!", ru: "Не могли бы вы сообщить, [подлежащее + глагол]?" },
    { tag: "6. Гибкость / альтернатива", en: "If that option does not fit your schedule, I would be happy to adjust to another time.", trap: "If + Present Simple (без will!) → would be happy to", ru: "Если этот вариант не подходит, я с радостью подстроюсь." },
    { tag: "7. Финал + благодарность", en: "Thank you very much for your time and help. I look forward to hearing from you soon.", trap: "look forward to HEARING (-ing! НЕ 'to hear'!)", ru: "Большое спасибо за ваше время и помощь. Буду ждать вашего ответа." },
    { tag: "8. Подпись", en: "Best regards, (новая строка) Yahor", trap: "Запятая после Best regards, имя с новой строки без точки.", ru: "С уважением, Егор." },
  ];

  /* Универсальный каркас Academic Discussion (8 блоков · 110–140 слов · подходит на 100% тем) */
  const DISC_TOP8 = [
    { tag: "1. Позиция + студент", en: "In my view, [clear stance], so I strongly agree with [Name]'s point about [their idea].", trap: "Или контраст: While [Name] raises a fair concern about [X], I believe [stance] is more practical.", ru: "На мой взгляд…, поэтому я полностью согласен с точкой зрения [Имя] о…" },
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
          <div class="hk-kicker">МАТЕМАТИКА SPEAKING 4.0 (SFU)</div>
          <div class="hk-big">Take an Interview <b>14–15/20</b> + Listen &amp; Repeat <b>20–22/35</b> = <b style="color:var(--ok-ink)">4.0 / 6</b></div>
          <div class="sub" style="margin-top:3px">Две части весят по 50% и страхуют друг друга. Уверенный Interview сразу снимает давление с длинных фраз #6–#7!</div>
        </div>
        <div class="row" style="gap:6px">
          <button type="button" class="sm" data-hk-cards="details_pack">🎯 Карточки: Детали (8)</button>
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
            <h2>2. Take an Interview · 45 секунд на 4/5</h2>
            <span class="pill p-ok">Цель: 14–15 / 20</span>
          </div>
          <div class="hk-timeline">
            <div><b>0–6 с</b><span>Прямой ответ (без воды)</span></div>
            <div><b>6–18 с</b><span>1 ясная причина</span></div>
            <div><b>18–36 с</b><span>1 живой пример + итог</span></div>
            <div><b>36–43 с</b><span>Вывод и точка</span></div>
          </div>
          <ul class="hk-list" style="margin-top:10px">
            <li><b>Короткие законченные фразы (8–14 слов):</b> не лезь в трёхэтажные предложения! По ETS на <code>4/5</code> важнее понятная логика, чем сложные связки.</li>
            <li><b>Запрет на политику и философию:</b> на ЛЮБОЙ вопрос бери 1 из 3 дежурных бытовых историй — <b>учёба/экзамены</b>, <b>школьный командный проект</b> или <b>дорога/спорт</b>.</li>
            <li><b>Метод «30-секундного спринта»:</b> при отработке отвечай на один и тот же вопрос 2 раза подряд: сначала 45 с, потом то же самое за 30 с быстрее и плотнее (метод 4/3/2) — моментально убирает паузы «э-э» и поднимает беглость до <code>4/5</code>!</li>
            <li><b>Лови 2-ю часть вопроса:</b> если спросили «что лучше и какая сложность» — на 25-й сек обязательно скажи <i>«As for the second part…»</i>.</li>
            <li><b>Запнулся?</b> Не молчи — вставь спасатель <i>«What I mean is, basically…»</i> и закончи мысль простыми словами.</li>
          </ul>
        </div>
      </div>

      <div class="card hk-card" style="border-color:var(--gold-border)">
        <div class="hk-head">
          <h2>🎯 Конструктор деталей (парк, место, люди, учёба · ключ к 4/5 в Interview!)</h2>
          <span class="pill p-ok">Закрывает «мало деталей»</span>
        </div>
        <div class="sub" style="margin-bottom:8px">Формула 4 фильтров за 20 секунд: <b>① Вид / инфраструктура</b> (дорожки, лавочки, освещение) → <b>② Люди вокруг</b> (семьи, студенты) → <b>③ Что делал ты</b> (прошлые выходные, 1 ч) → <b>④ Ощущение / результат</b> (перезагрузка, фокус).</div>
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
          <li><b>Ищи перефраз, а не дословное слово:</b> правильный ответ почти всегда выражает ту же мысль синонимами.</li>
          <li><b>Красные флаги-ловушки:</b> слова <code>always / never / completely / only / proves</code> в вариантах почти всегда неверны; правильные звучат осторожно (<code>may / likely / suggests / primarily</code>).</li>
          <li><b>Тайминг роутера:</b> застрял больше 60 секунд на 1 вопросе — выбери лучший из 2, отметь и иди дальше (в конце вернёшься через <b>Review</b>).</li>
        </ul>
      </div>
    </div>`;
  }

  function viewListening() {
    return `<div class="hk-wrap">
      <div class="hk-banner">
        <div>
          <div class="hk-kicker">ГЛАВНЫЙ КОЗЫРЬ ДЛЯ OVERALL 4.5</div>
          <div class="hk-big">Listening → <b style="color:var(--ok-ink)">5.0 / 6</b> (с ним для Overall 4.5 хватит даже трёх 4.0!)</div>
          <div class="sub" style="margin-top:3px">Тренируйся через динамики (без наушников!) с белым листом в прозрачном файле и стираемым маркером — 1-в-1 как на Home Edition.</div>
        </div>
      </div>

      <div class="hk-grid2">
        <div class="card hk-card">
          <div class="hk-head">
            <h2>1. Academic Talks · 4 колонки на файле</h2>
            <span class="pill p-ok">38% веса Listening</span>
          </div>
          <div class="hk-timeline">
            <div><b>1. Тема</b><span>Первые 10 сек (2–3 сл.)</span></div>
            <div><b>2. Причина →</b><span>Почему / как работает</span></div>
            <div><b>3. Пример</b><span>ex: и ЧТО доказывает</span></div>
            <div><b>4. !However</b><span>Поворот и вывод</span></div>
          </div>
          <ul class="hk-list" style="margin-top:10px">
            <li><b>Не записывай всё подряд:</b> только стрелки и 2–3 слова в каждую колонку — иначе пропустишь следующий абзац.</li>
            <li><b>Вопрос «Why does the professor mention X?»</b> — ответ почти всегда за 1 предложение ДО самого примера!</li>
          </ul>
        </div>

        <div class="card hk-card">
          <div class="hk-head">
            <h2>2. Announcements · «Было → Стало»</h2>
            <span class="pill p-acc">27% веса Listening</span>
          </div>
          <ul class="hk-list">
            <li><b>Рисуй стрелку:</b> <code>старое время/место → новое</code> (ETS обожает спрашивать именно про подмену!).</li>
            <li><b>Лови 4 слова-триггера:</b> <code>moved to</code>, <code>rescheduled</code>, <code>required to (!)</code>, <code>except / unless</code> (исключение!).</li>
            <li><b>Причина (<code>due to / because of</code>):</b> 1–2 слова на полях, об этом спрашивают в каждом втором объявлении.</li>
          </ul>
        </div>
      </div>

      <div class="hk-grid2">
        <div class="card hk-card">
          <div class="hk-head">
            <h2>3. Choose a Response · Анти-Echo Trap</h2>
            <span class="sub">15–20 сек на вопрос</span>
          </div>
          <ul class="hk-list">
            <li><b>Ловушка «Эхо»:</b> вариант, который дословно повторяет слова из аудио, в 80% случаев НЕВЕРНЫЙ.</li>
            <li><b>Слушай НАМЕРЕНИЕ:</b> просьба, вежливый отказ, совет или уточнение — правильный ответ часто косвенный и живой.</li>
          </ul>
        </div>

        <div class="card hk-card">
          <div class="hk-head">
            <h2>4. Conversations · Разворот в финале</h2>
            <span class="sub">Диалог 2 человек</span>
          </div>
          <ul class="hk-list">
            <li><b>Первая идея почти всегда отпадает</b> после слов <code>actually / but / instead</code>.</li>
            <li><b>Вопрос «What will the student do next?»</b> — всегда про последнее решение в финальных 2 репликах.</li>
          </ul>
        </div>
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
  }

  return { view, wire, LNR_TOP10, TI_TOP10, EMAIL_TOP8, DISC_TOP8 };
})();
