/* Original reference examples matching the 2026 TOEFL iBT task types. */
(() => {
  const sections = [
    {
      id: "writing", title: "Writing",
      tasks: [
        {
          title: "Build a Sentence",
          key: "Сначала определи, где вопрос, а где часть предложения.",
          steps: [
            "Собери основу: кто или что + действие. В прямом вопросе вспомогательный глагол может стоять перед подлежащим. Внутри косвенного вопроса используй обычный порядок слов.",
            "Ищи пары: модальный глагол + начальная форма, have + V3, be + V3 для пассива. Закрепи связку, затем ставь остальные блоки.",
            "В самом конце проверь согласование и знак препинания. Если остался лишний блок, попробуй заменить им один спорный блок, а не добавлять его в конец."
          ],
          phrases: [
            ["Прямой вопрос", "Where does the shuttle stop?", "Где останавливается автобус?"],
            ["Косвенный вопрос с where", "Could you tell me where the shuttle stops?", "Подскажите, где останавливается автобус?"],
            ["Косвенный вопрос «да или нет»", "Do you know whether the office is open?", "Вы знаете, открыт ли офис?"],
            ["Выразить предпочтение", "I would rather walk than wait.", "Я бы предпочёл пойти пешком, чем ждать."],
            ["Условие с unless", "Unless it rains, we can meet outside.", "Если дождя не будет, можем встретиться на улице."],
            ["Модальный глагол + перфектный пассив", "The signs should have been removed.", "Таблички уже должны были убрать."]
          ],
          check: "Внутри where / whether / if подлежащее стоит перед глаголом. Вопросительный порядок остаётся у внешней части."
        },
        {
          title: "Write an Email",
          key: "Приветствие → цель → все 3 пункта с конкретикой → вежливый финал (7:00).",
          steps: [
            "Разбери 3 глагола-команды: Explain (причина), Offer / Suggest (КОНКРЕТНЫЙ день, час и оборудование/действие!), Ask (вежливый косвенный вопрос). Если просят перечислить, какое оборудование нужно — назови его явно!",
            "ЖЕЛЕЗНЫЙ ТАЙМИНГ 7:00: 0:45 план → 5:00 текст (115–135 слов) → в 5:45 СТОП и 1:15 ОБЯЗАТЕЛЬНАЯ вычитка опечаток (whether, film, believe, writing, forward, заглавная I, запятые после Dear..., Best regards, и знак ? в конце вопроса).",
            "КОНТРОЛЬ ТОНА (важно!): никогда не пиши резких/неформальных вопросов координатору или профессору (НЕ «Is it true, or it is a fake?», а «Could you please confirm whether the room is still available?»)."
          ],
          phrases: [
            ["Приветствие (по адресату)", "Dear Ms. Lee, / Dear Volunteer Coordinator, / Hi Maya,", "Нет имени в задании — пиши должность! Всегда запятая."],
            ["Аварийный старт (цель)", "I'm writing to ask whether it would be possible to…", "Косвенный вопрос с 1-й строки (+балл за грамматику)."],
            ["Аварийный старт (проблема/перенос)", "I'm writing to let you know that I won't be able to… due to an unexpected schedule conflict.", "Сразу объясняет причину без выдумывания длинной истории."],
            ["Конкретная замена (день + час + дело)", "Instead, I can cover the Thursday shift at 2:00 p.m. and help with registration.", "Закрывает требования «offer an alternative time and action»!"],
            ["Если нет деталей — мягкая связка", "Please let me know if you need any additional information from me before then.", "Добавляет +13 естественных слов и показывает ответственность."],
            ["Уточнить следующий шаг", "Could you please let me know how I should confirm this change?", "Идеальный финальный вопрос — не забудь знак «?»."],
            ["Завершение", "Thank you very much for your time and help. Best regards,", "Чистый стандарт Band 6.0 (после Best regards — запятая)."]
          ],
          check: "Сверь по пальцам все 3 пункта: если просили время + действие — назвал ли ты ДЕНЬ, ЧАС и ЧТО СДЕЛАЕШЬ? Проверь, нет ли опечатки belive / wrining."
        },
        {
          title: "Write for an Academic Discussion",
          key: "Тезис в 1-й фразе → реакция на студента → личный пример → оговорка → точка (10:00).",
          steps: [
            "ОДНА ЧЁТКАЯ ПОЗИЦИЯ ОТ НАЧАЛА ДО КОНЦА! Не переобувайся по ходу текста (если пишешь «I agree with Tomas», твой пример обязан доказывать позицию Томаса, а не Нади!). Выбирай сторону, на которую за 5 секунд приходит простой пример.",
            "ЖЕЛЕЗНЫЙ ТАЙМИНГ 10:00: 1:00 план → 7:30 текст (120–145 слов) → в 8:30 СТАВЬ ТОЧКУ и 1:30 чисти ошибки! Оборванная на полуслове последняя фраза мгновенно роняет балл на 2.0–2.5.",
            "СТОП-РУСИЗМЫ (лови при вычитке!): НИКАКОЙ запятой перед that («I think that», НЕ «I think, that»); example (НЕ simple), life (НЕ live), remove / phase out (НЕ delete cash boxes), flagship phones (НЕ flagmans), Tomas's opinion (не забывай 's!).",
            "Добавь ровно 1 сложную конструкцию (Second Conditional «If cities removed..., older riders would...» или «Despite + V-ing») — алгоритм ETS сразу даёт бонус за Grammar."
          ],
          phrases: [
            ["Чёткий тезис", "In my opinion, the better choice here is clearly to…", "Прямая позиция с первых слов — база оценки Content."],
            ["Согласие + своё дополнение", "I agree with Maya that…, and I would also add that…", "Показывает диалог с классом, а не шаблонное эссе."],
            ["Мягкий контраст с оппонентом", "While Ben raises a fair concern about…, I still believe that…", "Взрослый академический переход (+0.5 за Organization)."],
            ["Аварийный пример (если пусто в голове)", "For example, if a city closed one main street on Sundays, local families and small cafes would immediately benefit.", "Гипотетический пример через If + Past, would + V1 работает на ЛЮБОЙ теме!"],
            ["Зрелая оговорка (уровень 6.0)", "Of course, there may be minor drawbacks, such as…, yet these can be managed by…", "Отличает 5.5–6.0 от плоского «за/против»."],
            ["Быстрая точка на 8:30", "For all of these reasons, I definitely think that the long-term benefits outweigh the drawbacks.", "Гарантирует законченную концовку и +15 слов."]
          ],
          check: "Последнее предложение закончено? Убрал «AI it is», «should to», «belive»? Есть имя студента и 1 конкретный пример?"
        }
      ]
    },
    {
      id: "speaking", title: "Speaking",
      tasks: [
        {
          title: "Listen and Repeat",
          key: "#1–#4: тихий шепот (Shadowing) БЕЗ записей · #5–#7: первые буквы 4–6 ключевых слов · НИКОГДА не замолкай!",
          steps: [
            "ФРАЗЫ #1–#4 (короткие/средние, до 9 слов — ТОП-метод 5–6/6 с r/ToeflAdvice!): НЕ ПИШИ на них буквы — запись на коротких фразах отвлекает мозг, и ты теряешь вторую половину! Вместо этого беззвучно проговаривай слова губами синхронно за диктором (Shadow Whispering) и крути звук в голове до BEEP. Перед стартом глянь на тему сцены (библиотека / зал / музей) — мозг заранее ждёт нужную лексику!",
            "ФРАЗЫ #5–#7 (длинные 10–17 слов): используй физическую маркерную доску или белый лист в прозрачном файле + стираемый маркер (обычная бумага на Home Edition ЗАПРЕЩЕНА!). Не пытайся успеть записать все 16 букв — чиркай ПЕРВЫЕ БУКВЫ только 4–6 ключевых существительных/глаголов + цифры («2:30», «room 212»), а отрицания (NO / NOT) обводи!",
            "КАК ОЦЕНИВАЕТ РЕАЛЬНЫЙ ETS 2026 (0–5 за фразу): 5 = точный повтор слово в слово; 4 = весь смысл сохранён (1–2 мелких артикля, окончание -s/-ed или плавное самоисправление прощаются!); 3 = большая часть смысла есть, но выпали ключевые слова или сбилось отрицание; 2 = только кусок фразы. Никогда не замолкай — ровный повтор с 1 мелкой потерей = 4/5 (Band 4.5–5.0)!"
          ],
          phrases: [
            ["Блок 1 · Ввод / условие", "Please make sure… / If you need… / Guests who arrive early…", "Держи первую конструкцию как единый шаблон."],
            ["Блок 2 · Действие + объект", "check the schedule / return the badge / notify the technician", "Сразу визуализируй действие как кадр в кино."],
            ["Блок 3 · Срок / время", "by Friday afternoon / before noon / every Thursday at four", "Концовка почти всегда = время или место."],
            ["Блок 3 · Место", "beside the front desk / on the second floor / near the side entrance", "Представь точку на карте комнаты."],
            ["Отрицание (держи жёстко!)", "Do not leave… / Avoid touching… / You won't need to…", "Потерял «not» = обратный смысл и сразу -2 балла."]
          ],
          check: "Начинай говорить через 0.5 секунды после сигнала — пока звуковой след ещё свеж в оперативной памяти! Не добавляй «Well...» или «He said...»."
        },
        {
          title: "Take an Interview",
          key: "Филлеры без тишины + каркас 0–5–18–35–45 с + правило «Никаких рестартов» (цель: 115–135 сл/мин!).",
          steps: [
            "0–6 с (ВЗРОСЛЫЙ СТАРТ БЕЗ ДЕТСКИХ КЛИШЕ!): вместо шаблонного «That's a really interesting question» используй длинный взрослый заход на 10–14 слов: Q1–Q2 → «Thinking about my own experience, I would definitely lean toward…», Q3–Q4 → «There are clearly valid arguments on both sides, but overall I'd say that…» — покупает 3–4 сек мышления и звучит на Band 6.0!",
            "6–18 с: 1 чёткая причина («The primary reason I see it that way is simply that…»). НЕ перезапускай предложение из-за мелкой оговорки — AI сильнее штрафует остановки, чем 1 артикль!",
            "18–35 с (СТРАХОВКА ДЛЯ Q3–Q4!): именно на 3–4-м вопросах заканчиваются идеи. Держи в кармане 3 универсальных примера — (1) учёба/подготовка к экзаменам, (2) командный инженерный проект/программирование, (3) тренировки/привычки каждый день — они ложатся на 90% любых тем! И всегда добавляй «As for the second part of your question…».",
            "35–45 с + СТОП-ОГОВОРКИ: не говори «much more easier» (просто «much easier») и «simple exam» (чётко «example»!). Тренируй технику 3-2-1 (45 с → 35 с → 25 с), чтобы поднять темп с 85–95 до 115–130 сл/мин. На 40-й секунде точка: «So all things considered, that's why I feel this approach works best.»"
          ],
          phrases: [
            ["Блок 1 · Intro (0–7 с · личный опыт)", "Thinking about my own experience, I would definitely lean toward…", "Сразу после фразы на 5–6-й с ОБЯЗАТЕЛЬНО назови прямой выбор!"],
            ["Блок 1 · Intro (0–7 с · выбор A / B)", "If I had to choose, I would definitely prefer to…", "Даёт Second Conditional и чёткий выбор за 4 секунды."],
            ["Блок 1 · Intro (0–7 с · спор Q3–Q4)", "There are clearly valid arguments on both sides, but overall I'd say that…", "Задаёт академический тон 5.5–6.0 — сразу назови свою сторону!"],
            ["Блок 1 · Intro (аварийная · +5 с!)", "I haven't actually given this much thought before, so off the top of my head I'd say…", "Если вопрос странный/сложный — покупает 5 секунд без пауз и мычания!"],
            ["Блок 2 · Main Reason (7–18 с · №1)", "The primary reason I see it that way is simply that…", "Универсальная связка для 1-й главной причины под любую тему."],
            ["Блок 2 · Main Reason (главный плюс)", "The way I see it, the biggest advantage here is that…", "Живой нативный переход к главной выгоде."],
            ["Блок 2 · Main Reason (усиление)", "On top of that, what really makes a difference for me is…", "Если 1-я причина вышла короткой — сразу усиливает аргумент."],
            ["Блок 3 · Example (18–37 с · история)", "A good example from my own routine is when I had to…", "Запускает 1 из 3 дежурных историй (учёба / робототехника / плавание)."],
            ["Блок 3 · Example (2-я часть вопроса)", "As for the second part of your question, I would say that…", "Закрывает главную ловушку 2-частных вопросов TOEFL 2026!"],
            ["Блок 3 · Example (мысль кончилась)", "Actually, come to think of it, there is another important reason why…", "Если идея закончилась на 22-й секунде — мгновенно открывает 2-й аргумент."],
            ["Блок 3 · Example (забыл слово)", "To put it another way, it makes the whole process much smoother.", "Обходит забытое слово без паузы и перезапуска предложения."],
            ["Блок 4 · Conclusion (37–45 с · №1)", "So all things considered, that is why I feel this approach works best.", "Спокойная точка на 38–40-й секунде — без обрыва записи!"],
            ["Блок 4 · Conclusion (спор Q3–Q4)", "At the end of the day, what matters most is finding a balance.", "Универсальная взрослая концовка для тем про общество/технологии."],
            ["Блок 4 · Conclusion (после истории)", "Looking back on it, that experience really taught me how to…", "Связывает твою микроисторию с финальным выводом."]
          ],
          check: "Цель темпа: 90–110 слов за 45 с (115–135 сл/мин), ноль пауз дольше 2 секунд, закрыты ОБЕ части вопроса!"
        }
      ]
    },
    {
      id: "listening", title: "Listening",
      tasks: [
        {
          title: "Listen and Choose a Response",
          key: "Поймай намерение говорящего и выбери естественную реакцию.",
          steps: [
            "С первых слов определи, ждут ли дату, место, согласие, помощь или подтверждение.",
            "Если в варианте повторено слово из аудио, проверь, отвечает ли он на саму просьбу или вопрос.",
            "Если два ответа подходят по теме, проверь время, местоимение и то, кто должен выполнить действие."
          ],
          phrases: [
            ["Вежливая просьба", "Would you mind checking…?", "Не могли бы вы проверить…?"],
            ["Естественное согласие", "Sure, I’ll take a look.", "Конечно, я посмотрю."],
            ["Предложение", "Why don’t we…?", "Почему бы нам не…?"],
            ["Вопрос с ожиданием подтверждения", "You’ve already sent it, haven’t you?", "Ты ведь уже отправил это?"],
            ["Сообщение о проблеме", "I can’t seem to find…", "Никак не могу найти…"]
          ],
          check: "Мысленно поставь ответ сразу после услышанной реплики. Получается естественный диалог?"
        },
        {
          title: "Listen to a Conversation",
          key: "Кто чего хочет → что мешает → о чём договорились.",
          steps: [
            "Запиши цель разговора в несколько слов. Следи, кому принадлежит каждое предложение.",
            "Отметь разворот после but / actually / instead. Первый предложенный вариант часто меняют.",
            "К концу разговора запиши решение и того, кто должен сделать следующий шаг."
          ],
          phrases: [
            ["Причина обращения", "I’m calling about… / I was hoping to…", "Звоню по поводу… / Я надеялся…"],
            ["Ограничение", "The only problem is…", "Проблема в том, что…"],
            ["Альтернатива", "Could we do it on Thursday instead?", "Можем перенести это на четверг?"],
            ["Окончательная договорённость", "That works. I’ll send you the details.", "Подходит. Я пришлю подробности."]
          ],
          check: "Если в вопросе спрашивают what will they probably do next, ищи итог разговора и конкретного исполнителя."
        },
        {
          title: "Listen to an Announcement",
          key: "Схема 4 колонок (БЫЛО → СТАЛО | ГДЕ | ОБЯЗАТЕЛЬНО | ПОЧЕМУ) — спасает с 2/8 до 7/8!",
          steps: [
            "На Home Edition заранее положи перед ноутбуком маркерную доску (или белый лист в прозрачном файле) и разбей её на 4 метки: [1. Было → Стало] [2. Где/Когда] [3. Что делать!] [4. Причина]. Экранного блокнота на реальном TOEFL нет!",
            "ГЛАВНАЯ ЛОВУШКА ANNOUNCEMENT: диктор называет СТАРОЕ время/место и НОВОЕ — в вопросе всегда ловят на путанице! Пиши стрелкой: «10am → 2pm», «Hall A → Rm 204».",
            "Обязательно лови слова-триггеры исключений («except», «still», «no longer», «instead») — именно по ним строят 2-й и 3-й вопросы."
          ],
          phrases: [
            ["Смена времени/места (пиши стрелку →)", "has been moved to… / rescheduled for… / will now take place in…", "Сразу фиксируй новое значение!"],
            ["Что НЕ изменилось (частая ловушка!)", "will go ahead as planned / remains unchanged / still opens at…", "Часто спрашивают: «Что осталось по-старому?»"],
            ["Обязательное действие (ставь !)", "make sure to bring… / please sign up by… / you are required to…", "Ответ на вопрос «What should students do?»"],
            ["Отмена требования", "You no longer need to… / tickets are not required…", "Не попадись на старое правило."],
            ["Причина (пиши 2 слова)", "due to maintenance / because of construction / owing to weather", "Ответ на «Why is the change happening?»"]
          ],
          check: "Если в аудио прозвучали две даты или два кабинета — проверь по стрелке, какой из них НОВЫЙ."
        },
        {
          title: "Listen to an Academic Talk",
          key: "Схема 4 меток (ТЕМА | ПРОБЛЕМА | ПРИМЕР «ex» | ПОВОРОТ «HOWEVER») — спасает с 2/12 до 9+/12!",
          steps: [
            "Первые 10 секунд — САМЫЕ ВАЖНЫЕ: профессор называет тему и вопрос. Запиши 3 слова темы, НЕ пиши полные фразы (иначе пропустишь следующие 2 предложения!).",
            "Слушай 4 сигнала, на которых ВСЕГДА сидят вопросы TOEFL: (1) «Why?» / причина, (2) «For example / Consider» (зачем упомянул пример?), (3) «However / Yet / But» (ограничение/разворот!), (4) Финальное предложение (вывод или следующий шаг эксперимента).",
            "ЛОвушка: неправильные варианты часто берут реальное слово из примера, но искажают его роль. Всегда спрашивай себя: «КАКУЮ идею доказывал этот пример?»"
          ],
          phrases: [
            ["Первые 10 сек · Тема (пиши T:)", "Today we're looking at… / One puzzle researchers noticed is…", "Ответ на вопрос #1 (Main topic)."],
            ["Причина → Следствие (пиши →)", "This leads to… / As a result… / Because of this…", "Ответ на вопрос про механизм."],
            ["Пример (пиши ex: + ЗАЧЕМ)", "Take… for example. / Consider what happens when…", "Вопрос «Why does the speaker mention X?» → иллюстрирует прошлую мысль!"],
            ["Поворот / слабое место (пиши !НО)", "However… / Yet this alone doesn't explain… / One drawback is…", "Почти всегда здесь сидит вопрос о проблеме или исключении!"],
            ["Осторожный вывод (пиши =)", "This suggests that… / To test this further, researchers…", "Осторожные слова (suggests, may) = правильный ответ (не always!)."]
          ],
          check: "Запомни: в Academic Talk 80% вопросов — про СВЯЗИ (почему? зачем этот пример? в чём ограничение?), а не про мелкие числа."
        }
      ]
    },
    {
      id: "reading", title: "Reading",
      tasks: [
        {
          title: "Complete the Words",
          key: "АВТОПИЛОТ: 1) Посчитай ТОЧНОЕ число букв (штрихов _) → 2) Часть речи по соседям → 3) Суффикс!",
          steps: [
            "ЭТО 60% ВСЕГО READING (30 из 50 вопросов + адаптивный роутер Модуля 1!). На реальном TOEFL 2026 пропускают не только предлоги, но и академические корни по теме (биология, история, геология, экономика).",
            "СЧИТАЙ ШТРИХИ (_) ПЕРВЫМ ДЕЛОМ! Каждый штрих = ровно 1 буква: «we__» (2 буквы) → were/well/week, а «we___» (3 буквы) → weeks! Длина сразу отсекает 90% лишних слов.",
            "ПРАВИЛО 0 ЧАСТИЧНЫХ БАЛЛОВ ETS: забыл одну букву -s (множественное число после many/several/these) или -ed (Past Simple по 1-му предложению!) → сразу 0 баллов за весь пропуск. Всегда проверяй окончания в конце абзаца!",
            "Тайминг ~2:30 на абзац: за 60 с забей служебные слова и очевидные корни, за 90 с добей академические слова по смыслу и суффиксам (-tion/-ment/-ive/-al/-ly), и НИКОГДА не оставляй пустых полей."
          ],
          phrases: [
            ["th + 2 / 3 штриха", "th[ey] · th[at] · th[is] · th[an]  |  th[eir] · th[ere] · th[ese] · th[ose]", "Главные служебные слова TOEFL (2 или 3 буквы!)."],
            ["wh + 2 / 3 / 5 штрихов", "wh[en] · wh[at]  |  wh[ich] · wh[ere] · wh[ile]  |  wh[ether]", "Смотри грамматику: место→where, вещь→which, выбор→whether."],
            ["Союзы и связки (на автомате!)", "be[cause] · be[fore] · be[tween]  |  ho[wever] · al[though] · th[erefore]", "5–7 букв после начала — мгновенно узнаются по длине!"],
            ["Предлоги (2–4 штриха)", "wi[th] · wi[thin] · wi[thout] · fr[om] · in[to] · du[ring] · am[ong] · th[rough]", "Если перед существительным — почти всегда предлог."],
            ["Глаголы-помощники", "ha[ve] · ha[s] · ha[d] · we[re] · wo[uld] · co[uld] · sh[ould] · mi[ght]", "После модального всегда V1; после have/has/be всегда V3!"],
            ["Суффиксы СУЩЕСТВИТЕЛЬНЫХ (после a/the/this/of)", "-tion · -ment · -ity · -ance · -ence · -ness  (ex: import[ance], inform[ation])", "Если перед словом артикль или прилагательное → нужно существительное."],
            ["Суффиксы ПРИЛАГАТЕЛЬНЫХ (перед сущ. или после is/very)", "-al · -ive · -ous · -ic · -ful · -able  (ex: diff[erent], signi[ficant])", "Описывает следующее слово → прилагательное."],
            ["Суффикс НАРЕЧИЯ (рядом с глаголом/прил.)", "-ly  (ex: usu[ally], qui[ckly], signifi[cantly], freq[uently])", "Отвечает на «как?» → почти всегда заканчивается на -ly."],
            ["Топ академических корней TOEFL", "re[search] · re[sult] · re[quire] · de[velop] · de[pend] · pr[ovide] · pr[ocess] · im[prove]", "Попадаются чуть ли не в каждом 2-м C-Test абзаце!"]
          ],
          check: "Прочитай слово целиком вслух про себя: проверь множественное число после many/several/some и время (-ed/-s/-ing). Префикс повторно НЕ печатай!"
        },
        {
          title: "Read in Daily Life",
          key: "Найди цель сообщения и конкретное действие адресата.",
          steps: [
            "Быстро просмотри заголовок, отправителя и адресата. Затем читай вопрос и ищи нужный фрагмент.",
            "Для даты или требования проверь область действия правила: для кого, с какого дня, до какого часа и при каком условии.",
            "Сравни ответ со строкой в тексте. У правильного варианта часто другие слова при том же смысле."
          ],
          phrases: [
            ["Крайний срок", "by noon / no later than Friday", "к полудню / не позже пятницы"],
            ["Дата начала", "effective Monday / starting next week", "начиная с понедельника / со следующей недели"],
            ["Условие и исключение", "only if… / unless…", "только если… / если только не…"],
            ["Ограничение по наличию", "subject to availability", "при наличии свободных мест или товара"],
            ["Предупреждение", "Please note that…", "Обратите внимание, что…"]
          ],
          check: "Перед выбором даты спроси себя, когда начинается событие, а когда закрывается регистрация. В тексте могут быть обе."
        },
        {
          title: "Read an Academic Passage",
          key: "Найди фразу-доказательство и учитывай, какой именно вопрос задан.",
          steps: [
            "Для main idea ищи общий тезис, для detail — нужный фрагмент, для inference — самый осторожный вывод, который из текста следует.",
            "Для vocabulary подставь вариант в оригинальное предложение. Для why does the author mention… определи роль примера по соседним фразам.",
            "При вставке предложения проверь связку в обе стороны: к чему относятся this / these и логично ли читается следующее предложение. Для NOT / EXCEPT исключи утверждения, подтверждённые текстом."
          ],
          phrases: [
            ["Поворот в аргументе", "however / although / nevertheless", "однако / хотя / тем не менее"],
            ["Вывод", "therefore / consequently", "поэтому / вследствие этого"],
            ["Осторожное утверждение", "may indicate / tends to / is likely to", "может указывать / имеет тенденцию / вероятно"],
            ["Пример, а не тезис", "for instance / such as", "например / такие как"],
            ["Ссылка назад", "this finding / these changes / such cases", "этот вывод / эти изменения / такие случаи"]
          ],
          check: "Сохрани степень уверенности автора. Если в тексте may, ответ с always требует более сильного доказательства."
        }
      ]
    },
    {
      id: "home", title: "Home Edition (1-в-1)",
      tasks: [
        {
          title: "Что ОБЯЗАТЕЛЬНО на столе и что ЗАПРЕЩЕНО (официальные правила ETS 2026)",
          key: "БЕЗ наушников · БЕЗ обычной бумаги · ТОЛЬКО доска/файл + стираемый маркер · БЕЗ перерыва (~90 мин)!",
          steps: [
            "ЗАМЕТКИ (критично!): обычная бумага, тетрадь и ручка на TOEFL iBT Home Edition СТРОГО ЗАПРЕЩЕНЫ (бумагу дают только в офлайн-центрах!), а экранного блокнота в программе ETS НЕТ. Разрешено ровно одно из двух: (1) маленькая маркерная доска + стираемый маркер + тряпочка/салфетка, ИЛИ (2) ОДИН чистый белый лист А4 внутри прозрачного файла (мультифоры) + стираемый маркер + салфетка. В конце экзамена проктор попросит стереть всё на камеру!",
            "ЗВУК И МИКРОФОН (критично!): ЛЮБЫЕ наушники, вкладыши и гарнитуры на Home Edition СТРОГО ЗАПРЕЩЕНЫ (оба уха должны быть открыты и видны проктору!). Звук идёт только через динамики ноутбука, голос — через микрофон ноутбука (тренируйся ДОМА именно так, без наушников, чтобы привыкнуть к акустике!).",
            "ПОРЯДОК И ПЕРЕРЫВ: в новом TOEFL 2026 перерыва 10 минут НЕТ — тест идёт ~90 минут подряд: Reading (~30 мин) → Listening (~29 мин) → Writing (23 мин) → Speaking (~8 мин). Воду и туалет — строго ДО запуска проктора!",
            "ИНТЕРФЕЙС 1-В-1 ПО СЕКЦИЯМ: Reading — есть кнопки Back, Next, Hide Time и экран Review (сетка всех вопросов внутри активного модуля), но после завершения Module 1 назад вернуться нельзя; Listening — аудио 1 раз, Back и Review НЕТ, переходим только вперёд; Writing — Build a Sentence 6:00 без Back, Email 7:00 и Discussion 10:00 с Cut/Paste/Undo/Redo/Hide Word Count и БЕЗ проверки орфографии; Speaking — 0 с подготовки, сигнал BEEP, запись 8–12 с (LnR) и 45 с (Interview)."
          ],
          phrases: [
            ["Заметки на Home Edition", "Whiteboard OR 1 blank sheet inside a transparent sheet protector + erasable marker", "Купи 2 тонких стираемых маркера (чёрный/синий) и прозрачный файл уже сейчас и тренируйся на них каждый день!"],
            ["Аудио на Home Edition", "Built-in laptop speakers + microphone ONLY (NO headphones/earbuds!)", "Тренируй Listening и Speaking через динамики ASUS TUF — проверь громкость заранее."],
            ["Комната и стол", "Closed door · Empty desk · Phone in another room · Ears visible", "Никаких мониторов, наклеек, бумажек или открытых дверей за спиной."],
            ["Конец экзамена", "Erase whiteboard / sheet protector completely on webcam for the proctor", "Не закрывай тест, пока проктор не подтвердит, что доска чистая!"]
          ],
          check: "Прямо сегодня положи на стол белый лист в прозрачном файле (или мини-доску) + тонкий стираемый маркер и сними наушники — так на экзамене не будет ни одного сюрприза!"
        }
      ]
    }
  ];

  const escape = value => String(value).replace(/[&<>"']/g, char =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);

  const openTasks = {};
  function taskKey(secId, title) { return secId + "::" + title; }
  function renderTask(secId, task, index) {
    const key = taskKey(secId, task.title);
    const isOpen = (key in openTasks) ? openTasks[key] : (index === 0);
    return `<details class="tips-task" data-tip-key="${escape(key)}" ${isOpen ? "open" : ""}>
      <summary><span>${escape(task.title)}</span><small>${escape(task.key)}</small></summary>
      <div class="tips-body">
        <ol>${task.steps.map(step => `<li>${escape(step)}</li>`).join("")}</ol>
        <div class="tips-rows">
          ${task.phrases.map(([label, phrase, meaning]) => `<div class="tips-row">
            <div><b>${escape(label)}</b><small>${escape(meaning)}</small></div>
            <span lang="en" data-tips-answer>${escape(phrase)}</span>
            <button class="sm ghost" type="button" data-tips-reveal hidden aria-expanded="false">Показать фразу</button>
          </div>`).join("")}
        </div>
        <p class="tips-check"><b>Самопроверка.</b> ${escape(task.check)}</p>
      </div>
    </details>`;
  }

  let initialSection = "reading";
  function openSection(secId) {
    if (sections.some(s => s.id === secId)) initialSection = secId;
  }

  function view() {
    return `<div class="toefl-tips">
      <header class="tips-intro">
        <h1>Лайфхаки TOEFL iBT 2026 (структура и автопилот)</h1>
        <p>Точные алгоритмы, шпаргалка C-Test по буквам, триггеры аудирования и аварийные фразы, если в голове пусто.</p>
        <div class="tips-controls">
          <div class="tips-nav">${sections.map((section) =>
            `<button class="sm ghost" type="button" data-tips-section="${section.id}" aria-pressed="${section.id === initialSection}">${section.title}</button>`).join("")}</div>
          <button class="sm ghost" type="button" data-tips-recall aria-pressed="false">Вспомнить фразы</button>
        </div>
      </header>
      ${sections.map((section) => `<section data-tips-panel="${section.id}" ${section.id === initialSection ? "" : "hidden"} aria-label="${section.title}">
        ${section.tasks.map((task, idx) => renderTask(section.id, task, idx)).join("")}
      </section>`).join("")}
      ${window.ETS_NEXT_ACTION ? window.ETS_NEXT_ACTION.renderCard("tips", initialSection, "следующее задание", "tipsBigNext") : ""}
      <footer class="tips-sources">
        <a href="https://www.ets.org/toefl/test-takers/ibt/about/content.html?version=after-jan-2026" target="_blank" rel="noopener">Формат ETS</a>
        <a href="https://www.ets.org/pdfs/toefl/toefl-ibt-teachers-resources-practice-test-1.pdf" target="_blank" rel="noopener">Примеры заданий ETS</a>
      </footer>
    </div>`;
  }

  function wire(root) {
    const nav = [...root.querySelectorAll("[data-tips-section]")];
    const panels = [...root.querySelectorAll("[data-tips-panel]")];
    const recall = root.querySelector("[data-tips-recall]");
    const revealButtons = [...root.querySelectorAll("[data-tips-reveal]")];
    nav.forEach(button => button.addEventListener("click", () => {
      initialSection = button.dataset.tipsSection;
      nav.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      panels.forEach(panel => { panel.hidden = panel.dataset.tipsPanel !== button.dataset.tipsSection; });
    }));
    root.querySelectorAll("details[data-tip-key]").forEach(el => el.addEventListener("toggle", () => {
      openTasks[el.dataset.tipKey] = el.open;
    }));
    revealButtons.forEach(button => button.addEventListener("click", () => {
      const answer = button.parentElement.querySelector("[data-tips-answer]");
      const show = answer.hidden;
      answer.hidden = !show;
      button.textContent = show ? "Скрыть фразу" : "Показать фразу";
      button.setAttribute("aria-expanded", String(show));
    }));
    recall.addEventListener("click", () => {
      const active = recall.getAttribute("aria-pressed") === "false";
      recall.setAttribute("aria-pressed", String(active));
      recall.textContent = active ? "Открыть все фразы" : "Вспомнить фразы";
      revealButtons.forEach(button => {
        button.hidden = !active;
        button.textContent = "Показать фразу";
        button.setAttribute("aria-expanded", "false");
        button.parentElement.querySelector("[data-tips-answer]").hidden = active;
      });
    });
    const bigNext = root.querySelector("#tipsBigNext");
    if (bigNext) {
      bigNext.addEventListener("click", () => {
        try {
          const lab = JSON.parse(localStorage.getItem("toefl_lab_v1") || "{}");
          lab.studioLog = Array.isArray(lab.studioLog) ? lab.studioLog : [];
          lab.studioLog.push({ kind: "tips_" + initialSection, id: "opened", ts: Date.now(), complete: true });
          localStorage.setItem("toefl_lab_v1", JSON.stringify(lab));
        } catch (e) {}
        if (window.ETS_LAUNCH_NEXT) window.ETS_LAUNCH_NEXT();
      });
    }
  }

  window.ETS_TIPS = {view, wire, openSection};
})();
