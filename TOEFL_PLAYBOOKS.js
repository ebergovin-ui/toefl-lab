/* TOEFL_PLAYBOOKS.js — Энциклопедия эталонных ответов Band 6.0, тайминг-карт и лайфхаков
   для TOEFL iBT 2026 (Write an Email, Academic Discussion, Take an Interview, Listen & Repeat).
   Каждый пример размечен по ролям: [a] = боевая фраза-якорь (экономит время), [d] = конкретика/пункт (+балл). */
window.ETS_PLAYBOOKS = (function () {
  "use strict";

  const EMAIL = {
    title: "Write an Email · Как стабильно брать 5.5–6.0 за 7 минут",
    timing: [
      ["0:00 – 0:40", "Прочитай ситуацию, адресата и 3 пункта. Сразу отметь в голове: формальный (Dear Manager, / Dear Professor Lin,) или дружеский (Hi Maya,)."],
      ["0:40 – 1:20", "Напиши приветствие + 1-ю фразу цели из якорей (экономит 15 слов и задаёт тон)."],
      ["1:20 – 5:15", "Раскрой строго ВСЕ 3 пункта задания (1 пункт = 2 коротких ясных предложения + 1 конкретная деталь: дата, время, место, номер)."],
      ["5:15 – 6:00", "Закрывающий блок из якорей: благодарность + «I look forward to hearing from you soon.» + «Best regards, Yahor»."],
      ["6:00 – 7:00", "ЗОЛОТАЯ МИНУТА ВЫЧИТКИ (+1.0 балла!): проверь 5 вещей — заглавная I, опечатки (writing/believe/the/situation), артикли a/the, согласование (group does, not do), запятые после Dear..., и Best regards, + знак «?» в вопросах!"]
    ],
    hacks: [
      ["Экономия 60 слов без шаблонов", "Первое и последнее предложения + связки вопросов (Could you please let me know whether..., I would really appreciate it if you could...) берут на себя половину письма. Мозг тратит силы только на 3 конкретных факта."],
      ["Никогда не выдумывай названия", "Если в задании нет имени директора или названия компании — пиши «Dear Manager,», «Dear Housing Office,», «Dear Editor,», «Dear Lab Instructor Sara,»."],
      ["Правило «2 конкретики»", "Если в пункте просят «offer two times» или «explain the problem», ОБЯЗАТЕЛЬНО дай конкретные дни/часы (Wednesday at 4:00 p.m. or Friday at 2:00 p.m.) — абстрактное «free time» стоит -1.0 балла!"],
      ["Пунктуация писем = лёгкие +0.5", "После приветствия — ЗАПЯТАЯ (Dear Sara,). После подписи — ЗАПЯТАЯ (Best regards,). После любого вопроса (Could you please let me know...?) — ВОПРОСИТЕЛЬНЫЙ ЗНАК."]
    ],
    donts: [
      "НЕ пиши механические «First, ... Second, ... Finally, ...» в обычном письме — лучше живые переходы («Also, ...», «In addition, ...», «Could you please also let me know...»).",
      "НЕ оставляй письмо короче 100 слов и НЕ обрывай последнее предложение — лучше 115 чистых слов без опечаток, чем 160 с ошибками.",
      "НЕ ставь обратный порядок в косвенных вопросах: «Could you tell me when the lab opens?» (НЕ «when does the lab open?»)."
    ],
    samples: [
      {
        title: "1. Доп. занятие в лаборатории (разбор твоего кейса с осциллографом!)",
        meta: "Формальный · Кому: Lab Instructor Sara · 122 слова · Band 6.0",
        prompt: "Пункты: (1) Какой навык был сложным, (2) Предложить 2 времени для группы, (3) Спросить о доступности лаборатории на этой неделе.",
        parts: [
          ["a", "Dear Lab Instructor Sara,"],
          ["n", "\n\n"],
          ["a", "I am writing to ask for some information about"],
          ["n", " scheduling an extra practice session after Tuesday's lab. "],
          ["d", "Several students in our group struggled with calibrating the oscilloscope and reading voltage waveforms accurately"],
          ["n", ", and we want to master this skill before next week's test.\n\n"],
          ["a", "Could you please let me know whether it is possible to"],
          ["n", " book the lab for one hour later this week? "],
          ["a", "We are available either on Wednesday at 4:00 p.m. or on Friday at 2:00 p.m."],
          ["n", " "],
          ["a", "I would really appreciate it if you could send me"],
          ["n", " a quick confirmation of which time works better for you.\n\n"],
          ["a", "Thank you very much for your time and help.\nI look forward to hearing from you very soon.\nBest regards,"],
          ["n", "\nYahor"]
        ],
        why6: "Раскрыты ВСЕ 3 пункта с конкретикой (calibrating + reading voltage waveforms; два точных времени — Wednesday 4:00 p.m. / Friday 2:00 p.m.), ноль опечаток, правильные запятые и знак «?», косвенный вопрос и Second Conditional."
      },
      {
        title: "2. Проблема с отоплением в общежитии (из боевого пробника 19.12)",
        meta: "Формальный · Кому: Campus Housing Office · 128 слов · Band 6.0",
        prompt: "Пункты: (1) Объяснить проблему и влияние на экзамены, (2) Что уже попробовал сделать, (3) Попросить починить или временно переселить.",
        parts: [
          ["a", "Dear Campus Housing Office,"],
          ["n", "\n\n"],
          ["a", "I am writing to let you know about a serious problem with"],
          ["n", " the heating in my dorm room (Room 314). "],
          ["d", "For the past three nights, the pipes have been knocking loudly and the room turns freezing after midnight"],
          ["n", ", which makes it impossible for me to sleep or prepare for next week's final exams.\n\n"],
          ["a", "I have already tried"],
          ["n", " "],
          ["d", "adjusting the thermostat and bleeding the radiator valve, as suggested in the residence handbook, but the issue still continues"],
          ["n", ". "],
          ["a", "I was wondering if you could possibly help me arrange"],
          ["n", " an urgent repair tomorrow, or let me move temporarily to a quieter room until exams end?\n\n"],
          ["a", "Please let me know if you need any more details from me.\nThank you very much for your time and quick reply.\nBest regards,"],
          ["n", "\nYahor"]
        ],
        why6: "Идеальное Present Perfect Continuous («have been knocking»), конкретный номер комнаты, вежливый Past Continuous («I was wondering if...»), чёткое покрытие всех 3 пунктов."
      },
      {
        title: "3. Сбой онлайн-формы подачи стихов (Poetry Magazine)",
        meta: "Полуформальный · Кому: Editor · 119 слов · Band 6.0",
        prompt: "Пункты: (1) Что нравится в журнале, (2) Описать проблему с формой, (3) Уточнить статус заявки.",
        parts: [
          ["a", "Dear Editor,"],
          ["n", "\n\n"],
          ["a", "I am writing to ask for some information about"],
          ["n", " two poems I submitted to your new poetry magazine yesterday. First, "],
          ["d", "I really enjoy how your magazine highlights young writers and publishes short notes about each poem's inspiration"],
          ["n", ".\n\nUnfortunately, when I clicked Submit on the online form, "],
          ["d", "the page froze for a minute and then returned to a blank screen without showing a confirmation message"],
          ["n", ". "],
          ["a", "Could you please let me know whether"],
          ["n", " my two files were actually received under my email address, or if I should send them again? "],
          ["a", "If possible, could you please reply to me before Friday afternoon?"],
          ["n", "\n\n"],
          ["a", "Thank you very much for your time and help.\nBest regards,"],
          ["n", "\nYahor"]
        ],
        why6: "Живой, естественный тон, конкретная деталь про журнал, чёткий Past Simple в описании сбоя, косвенный вопрос с whether."
      },
      {
        title: "4. Запрос на отмену/перенос заказа в пекарне",
        meta: "Формальный · Кому: Bakery Manager · 121 слово · Band 6.0",
        prompt: "Пункты: (1) Указать детали заказа, (2) Объяснить причину переноса, (3) Уточнить, изменится ли цена.",
        parts: [
          ["a", "Dear Bakery Manager,"],
          ["n", "\n\n"],
          ["a", "I am writing to ask whether it is possible to"],
          ["n", " change the pickup date for my birthday cake order. "],
          ["a", "For your reference,"],
          ["n", " "],
          ["d", "my order number is #482 for a chocolate berry cake originally scheduled for this Saturday at noon"],
          ["n", ".\n\nDue to an unexpected change in my sister's flight schedule, our family celebration has been moved to next Tuesday. "],
          ["a", "I would really appreciate it if you could"],
          ["n", " reschedule the pickup to Tuesday at 3:00 p.m. instead. "],
          ["a", "I would also like to check"],
          ["n", " "],
          ["d", "whether this date change will involve any additional fee"],
          ["n", ".\n\n"],
          ["a", "Please let me know if you need any more details from me.\nThank you very much for your time and help.\nBest regards,"],
          ["n", "\nYahor"]
        ],
        why6: "Пассив («has been moved»), чёткий номер заказа и время, ноль лишней воды, мягкий деловой тон."
      },
      {
        title: "5. Благодарность приглашённому спикеру",
        meta: "Формальный · Кому: Dr. Patel · 116 слов · Band 6.0",
        prompt: "Пункты: (1) Поблагодарить и назвать конкретный момент лекции, (2) Задать вопрос по теме, (3) Попросить слайды или список литературы.",
        parts: [
          ["a", "Dear Dr. Patel,"],
          ["n", "\n\n"],
          ["a", "I am writing to thank you very much for"],
          ["n", " your inspiring guest lecture on soft robotics at our school yesterday. "],
          ["d", "I found your demonstration of pneumatic grippers handling fragile objects especially fascinating"],
          ["n", ", since I am currently building a small sorting arm myself.\n\n"],
          ["a", "Could you please let me know"],
          ["n", " "],
          ["d", "which pressure sensors you recommend for low-cost student prototypes"],
          ["n", "? Also, "],
          ["a", "I would really appreciate it if you could send me"],
          ["n", " the slide deck or one introductory paper on actuator modeling.\n\n"],
          ["a", "Thank you very much for your time and help.\nI look forward to hearing from you very soon.\nBest regards,"],
          ["n", "\nYahor"]
        ],
        why6: "Личный контекст делает письмо живым и убедительным, отличный косвенный вопрос и вежливая просьба."
      },
      {
        title: "6. Дружеское письмо однокурснику про совместный проект",
        meta: "Дружеский тон · Кому: Alex · 118 слов · Band 6.0",
        prompt: "Пункты: (1) Рассказать, какую часть ты уже сделал, (2) Попросить прислать графики, (3) Предложить 2 времени для созвона.",
        parts: [
          ["a", "Hi Alex,"],
          ["n", "\n\n"],
          ["a", "I hope you are doing well and having a great week."],
          ["n", " I just wanted to give you a quick update on our physics presentation for Monday. "],
          ["d", "I have already finished writing the experiment section and checking all the calculation tables"],
          ["n", ", so our main data looks really solid.\n\n"],
          ["a", "Could you please send me"],
          ["n", " "],
          ["d", "the updated pressure-force graphs by tomorrow evening"],
          ["n", " so I can place them on the slides? Also, let's do a quick 15-minute call to practice our transitions. "],
          ["a", "I am free either on Saturday at 5:00 p.m. or on Sunday morning around 11:00."],
          ["n", "\n\nLet me know which slot works better for you!\nBest,\nYahor"]
        ],
        why6: "Правильный ДРУЖЕСКИЙ регистр (Hi Alex, / Best, — ETS проверяет, отличаешь ли ты тон письма другу от письма декану!)."
      }
    ]
  };

  const DISC = {
    title: "Academic Discussion · Формула 5.5–6.0 за 10 минут",
    timing: [
      ["0:00 – 1:15", "Прочитай вопрос профессора и 2 поста студентов. Выбери ПРОСТУЮ позицию (не самую умную, а ту, на которую сразу приходит 1 конкретный пример!)."],
      ["1:15 – 2:15", "Блок 1 (20 слов): чёткий тезис с 1-й фразы («In my opinion, ...»)."],
      ["2:15 – 3:45", "Блок 2 (30 слов): реакция на 1–2 студентов ПО ИМЕНИ («I agree with Elena that..., while Daniel makes a fair point about...»)."],
      ["3:45 – 7:00", "Блок 3 (55 слов): ТВОЙ новый аргумент + 1 конкретный пример из жизни / учёбы / технологии («For instance, ... As a result, ...»)."],
      ["7:00 – 8:30", "Блок 4 (25 слов): оговорка/баланс + точка («The key is not to..., but to... For all of these reasons, ...»)."],
      ["8:30 – 10:00", "ЗОЛОТЫЕ 90 СЕКУНД ВЫЧИТКИ: допиши оборванное предложение (НИКОГДА не сдавай обрыв!), поправь опечатки (about, education, people, believe), убери двойное подлежащее («AI it is» → «AI is»)!"]
    ],
    hacks: [
      ["Главная ошибка, которая стоила тебе 1.5 балла сегодня", "Обрыв на полуслове и опечатки. Лучше на 8:30 поставить красивую короткую точку на 125 словах и 90 секунд вычистить все опечатки — это сразу 5.0–5.5 вместо 3.0!"],
      ["Упомяни имя студента — и добавь СВОЁ", "Не пересказывай чужой пост целиком! 1 короткая ссылка («While Daniel worries about shortcuts, ...») + 2–3 предложения ТВОЕГО нового аргумента и примера."],
      ["1 сложная грамматика = +0.5 балла", "Вставь ровно ОДИН Second Conditional («If universities banned AI completely, students would miss...») или «Despite + V-ing / Although» — алгоритм ETS сразу видит диапазон B2–C1."],
      ["Универсальные примеры из твоей жизни", "Проекты по робототехнике/коду, подготовка к экзаменам, работа в команде, спорт (плавание) — они всегда конкретные и честные, придумывать статистику с потолка не нужно."]
    ],
    donts: [
      "НЕ ставь два подлежащих подряд: «AI it is useful» — грубая ошибка (нужно «AI is useful»).",
      "НЕ ставь «to» после модальных: «should to combine» — ошибка (нужно «should combine»).",
      "НЕ пиши меньше 110 слов и НЕ сдавай текст без завершённого последнего предложения."
    ],
    samples: [
      {
        title: "1. ИИ-инструменты в курсовых (разбор твоего кейса про Elena & Daniel!)",
        meta: "141 слово · Band 6.0 · Тема: AI disclosure in university assignments",
        prompt: "Вопрос: Должны ли университеты разрешить AI-помощников при честном раскрытии использования? (Elena — за, Daniel — против).",
        parts: [
          ["a", "In my opinion, universities should allow students to"],
          ["n", " use AI assistants on graded assignments as long as they clearly explain how the tool was used. "],
          ["a", "I agree with Elena that"],
          ["n", " modern engineers and analysts rely on AI daily, so banning it creates an unrealistic gap between campus and industry. "],
          ["a", "While Daniel makes a good point"],
          ["n", " about building core skills, "],
          ["a", "the key is not to ban it, but to set clear rules for"],
          ["n", " verification.\n\n"],
          ["a", "For instance, when students work on a coding or lab project,"],
          ["n", " "],
          ["d", "an AI tool can quickly debug syntax errors, while the student still has to defend the physics and architecture orally in front of the professor"],
          ["n", ". "],
          ["a", "If schools banned this completely, students would miss an essential skill"],
          ["n", " — checking AI output critically. "],
          ["a", "For all of these reasons, I definitely think that"],
          ["n", " guided AI use with full transparency is the smartest path."]
        ],
        why6: "Чёткий тезис, живая реакция на ОБОИХ студентов, конкретный пример с устной защитой кода, Second Conditional, чистая орфография и сильная концовка."
      },
      {
        title: "2. Обязательное волонтёрство в старшей школе",
        meta: "132 слова · Band 6.0 · Тема: Mandatory high school volunteering",
        prompt: "Вопрос: Должны ли школы требовать обязательные часы волонтёрства для выпуска?",
        parts: [
          ["a", "I strongly believe that"],
          ["n", " high schools should encourage volunteering rather than making it a strict graduation requirement. "],
          ["a", "While Maya makes a good point"],
          ["n", " that community work builds empathy, forcing teenagers to collect hours often destroys genuine motivation.\n\n"],
          ["a", "The main reason I feel this way is that"],
          ["n", " many eleventh- and twelfth-grade students already balance intense exam prep, competitions, or family duties. "],
          ["a", "For example, in my own experience as a high school student,"],
          ["n", " "],
          ["d", "voluntary tutoring of younger kids in physics worked far better than mandatory cleanups where classmates only waited for a signature"],
          ["n", ". "],
          ["a", "As a result,"],
          ["n", " offering optional extra credit or scholarship points rewards true initiative without adding unfair stress. "],
          ["a", "For all of these reasons, I definitely think that"],
          ["n", " volunteering should remain voluntary."]
        ],
        why6: "Личный пример бьёт в цель, чёткое противопоставление, естественные связки (As a result, While..., The main reason...)."
      },
      {
        title: "3. Удалённая работа vs офис для молодых специалистов",
        meta: "134 слова · Band 6.0 · Тема: Remote work vs office",
        prompt: "Вопрос: Полезно ли молодым сотрудникам работать полностью удалённо?",
        parts: [
          ["a", "In my opinion, the better choice here is clearly to"],
          ["n", " use a hybrid schedule rather than fully remote work, especially for junior employees. "],
          ["a", "I agree with Liam that"],
          ["n", " working from home saves commuting hours and boosts deep focus on solo tasks. However, "],
          ["a", "in addition to that, I would also like to add that"],
          ["n", " beginners learn fastest by observing experienced teammates directly.\n\n"],
          ["a", "To give a simple example from everyday life,"],
          ["n", " "],
          ["d", "solving a stubborn hardware or software bug often takes five minutes beside a senior engineer's desk, whereas waiting for chat replies can stall a project for half a day"],
          ["n", ". "],
          ["a", "In the long run, the benefits are much bigger than the"],
          ["n", " minor inconvenience of commuting two or three days a week. Therefore, a hybrid model combines efficiency with real mentorship."]
        ],
        why6: "Контрастное слово whereas, точный прикладной пример, зрелый вывод без шаблонов."
      },
      {
        title: "4. Запрет смартфонов в школьных классах",
        meta: "128 слов · Band 6.0 · Тема: Banning smartphones in classrooms",
        prompt: "Вопрос: Нужно ли полностью запретить смартфоны во время школьных уроков?",
        parts: [
          ["a", "I strongly believe that"],
          ["n", " smartphones should be kept away during class lessons unless a teacher explicitly asks students to use them. "],
          ["a", "Unlike Claire, I think the long-term impact matters much more"],
          ["n", " than occasional convenience.\n\n"],
          ["a", "The main reason I feel this way is that"],
          ["n", " constant notifications fracture attention span even when a phone simply sits face-up on a desk. "],
          ["a", "For example, in my own experience as a high school student,"],
          ["n", " "],
          ["d", "putting my phone in another room during physics problem sets immediately cut my solving time by nearly a third"],
          ["n", ". "],
          ["a", "Of course, there may be a few small downsides, such as"],
          ["n", " not checking a dictionary instantly, yet school tablets or printed notes solve that easily. "],
          ["a", "For all of these reasons, I definitely think that"],
          ["n", " phone-free classrooms improve real learning."]
        ],
        why6: "Чёткая оговорка («Of course, there may be...»), конкретная цифра из опыта, идеальный объём."
      },
      {
        title: "5. Бесплатный общественный транспорт в городах",
        meta: "130 слов · Band 6.0 · Тема: Free public transit",
        prompt: "Вопрос: Стоит ли городам делать общественный транспорт бесплатным за счёт налогов?",
        parts: [
          ["a", "In my opinion, the better choice here is clearly to"],
          ["n", " keep low fares while investing tax money into faster, cleaner buses and metro lines. "],
          ["a", "While Sofia makes a good point"],
          ["n", " that free transit helps low-income residents, removing all ticket revenue often reduces maintenance budgets.\n\n"],
          ["a", "The main reason I feel this way is that"],
          ["n", " drivers rarely switch to buses simply because a ride is free; they switch when transit is reliable and punctual. "],
          ["a", "To give a simple example from everyday life,"],
          ["n", " "],
          ["d", "most commuters happily pay a modest fare for a clean metro that arrives every three minutes, but avoid a free bus that comes late and overcrowded"],
          ["n", ". "],
          ["a", "As a result,"],
          ["n", " targeted discounts for students and seniors paired with strong service quality work far better than making every ride free."]
        ],
        why6: "Сильный контрастный аргумент, параллельная структура предложения, ни одной грамматической ошибки."
      },
      {
        title: "6. Групповые проекты vs индивидуальные оценки",
        meta: "131 слово · Band 6.0 · Тема: Grading group projects",
        prompt: "Вопрос: Справедливо ли ставить одну общую оценку всей команде за групповой проект?",
        parts: [
          ["a", "I strongly believe that"],
          ["n", " professors should split group project grades into a shared team score and an individual contribution score. "],
          ["a", "I agree with Marcus that"],
          ["n", " teamwork mirrors real engineering workplaces, yet a single shared grade often rewards passive members.\n\n"],
          ["a", "For instance, when students work on a coding or lab project,"],
          ["n", " "],
          ["d", "one teammate may build, calibrate, and program the entire prototype while another barely attends meetings"],
          ["n", ". "],
          ["a", "If schools graded only the final product without tracking individual tasks, motivated students would feel"],
          ["n", " burned out and resentful. Adding a short contribution log and individual Q&A at the defense takes five minutes and keeps grading fair. "],
          ["a", "For all of these reasons, I definitely think that"],
          ["n", " mixed grading is the fairest approach."]
        ],
        why6: "Твой родной жизненный опыт (прототип + защита), Second Conditional, абсолютно естественный академический английский."
      }
    ]
  };

  const SPEAKING = {
    title: "Speaking · Take an Interview (45 с) + Listen & Repeat на 5.5–6.0",
    timing: [
      ["0:00 – 0:06", "ВЗРОСЛЫЙ СТАРТ БЕЗ ПАУЗЫ! Вместо детского «interesting question» включай длинный старт (Q1–Q2: «Thinking about my own experience, I would definitely lean toward…»; Q3–Q4: «There are clearly valid arguments on both sides, but overall I'd say that…») + прямой выбор."],
      ["0:06 – 0:18", "ПРИЧИНА #1: одно ясное объяснение («The primary reason I see it that way is simply that…»)."],
      ["0:18 – 0:35", "КОНКРЕТНЫЙ ПРИМЕР + 2-Я ЧАСТЬ ВОПРОСА: («A good example from my own routine is when…» и «As for the second part of your question…»)."],
      ["0:35 – 0:45", "ВЗРОСЛАЯ ТОЧКА: увидел 5–6 секунд — спокойно закрывай («So all things considered, that's why I feel this approach works best.»)."]
    ],
    hacks: [
      ["Почему ты получил 9/20 (3.0) сегодня и как взять 16/20 (4.5–5.0)", "Короткие ответы на 15–20 секунд и пропущенная вторая часть вопроса! В Take an Interview почти КАЖДЫЙ вопрос состоит из 2 частей (например: «Do you prefer X or Y, AND what makes it work better?»). Повторяй про себя фразу «As for the second part...» — она сразу удваивает балл за Topic Development!"],
      ["Не идеальная грамматика, а ПОТОК РЕЧИ", "В TOEFL Speaking 1–2 мелкие оговорки в беглой 40-секундной речи = 4.5–5.0, а идеальная 12-секундная фраза с 5-секундным молчанием = 2.5! Забыл слово → обходи через «What I mean is, it is the kind of thing that...»."],
      ["МЕТОД ПЕРВЫХ БУКВ для Listen & Repeat (#4–#7, топ-приём TOEFL 2026!)", "На длинных фразах (10–17 слов) у всех проваливается кратковременная память — и ты сам это увидел (5/5 на коротких и 1/5 на длинных). Положи на стол маркерную доску или белый лист в прозрачном файле + тонкий стираемый маркер (обычная бумага на Home Edition ЗАПРЕЩЕНА!). Пока слушаешь — быстро чиркай ПЕРВУЮ БУКВУ каждого слова и цифры («The afternoon feeding demonstration begins at two thirty» → «T a f d b a 2:30»). Перед сигналом BEEP пробеги глазами по доске — мозг мгновенно восстановит фразу! После ответа быстро смахни салфеткой. Пропустил 1 слово — НИКОГДА не замолкай!"],
      ["Заготовь 3 «дежурные истории» на ВСЕ темы", "Почти любой вопрос интервью можно закрыть одной из 3 твоих реальных историй: (1) подготовка к физике/TOEFL, (2) сборка робота BERETS в технопарке, (3) тренировки по плаванию. Не надо придумывать сюжет с нуля за 2 секунды!"]
    ],
    donts: [
      "НЕ молчи первые 5 секунд и не повторяй школьное «interesting question» — сразу включай «Thinking about my own experience…» или «There are clearly valid arguments on both sides…».",
      "НЕ останавливайся на 20-й секунде — если мысль кончилась, сразу добавь «A good example from my own routine is when…» и расскажи мини-пример.",
      "В Listen & Repeat НЕ замолкай, если забыл середину — скажи всё, что запомнил, ровным уверенным голосом."
    ],
    samples: [
      {
        title: "1. Учёба дома в одиночку vs в группе (из твоего пробника 19.12!)",
        meta: "Take an Interview · ~98 слов · 42 сек · Band 6.0",
        prompt: "Вопрос (2 части!): Do you prefer studying alone at home or in a group at a library, AND what makes that option work better for you?",
        parts: [
          ["a", "If I had to choose, I would definitely prefer to"],
          ["n", " study alone at home when I am preparing for tough exams. "],
          ["a", "The first and biggest reason for me is simply that"],
          ["n", " "],
          ["d", "I can control my pace and spend extra time on my weakest grammar topics without slowing anyone else down"],
          ["n", ". "],
          ["a", "As for the second part of your question,"],
          ["n", " quiet focus makes a huge difference. "],
          ["a", "Just last month, for example, I had to prepare for"],
          ["n", " "],
          ["d", "a physics competition, and studying alone let me test formulas and take short breaks on my own schedule"],
          ["n", ". "],
          ["a", "So overall, that is the main reason why I feel this way."]
        ],
        why6: "Ответ на ОБЕ части вопроса, ровный темп ~100 слов (ровно 40–43 секунды), живой пример про физику, красивая точка."
      },
      {
        title: "2. Технологии в учёбе и борьба с отвлечениями (из твоего пробника 19.12!)",
        meta: "Take an Interview · ~102 слова · 43 сек · Band 6.0",
        prompt: "Вопрос (2 части!): How do you use technology when you study, AND how do you avoid getting distracted?",
        parts: [
          ["a", "When I look at how this plays out in everyday life, I tend to think"],
          ["n", " digital tools are amazing if you use them carefully. "],
          ["d", "When I study English or physics, I mostly use flashcard apps, timed mock tests, and audio recordings on my laptop"],
          ["n", " because they give me instant feedback. "],
          ["a", "As for the second part of your question,"],
          ["n", " avoiding distractions takes one strict habit. "],
          ["a", "To give you a quick example from my own life,"],
          ["n", " "],
          ["d", "I put my phone in another room and turn off browser notifications for forty-five-minute blocks"],
          ["n", ". "],
          ["a", "Personally, it helps me stay much more focused and relaxed."],
          ["n", " So overall, technology helps most when you set clear boundaries."]
        ],
        why6: "Прямой ответ на обе половины, ноль пауз, естественные связки, 43 секунды чистой речи."
      },
      {
        title: "3. Жёсткие дедлайны — помогают или мешают? (из твоего пробника 19.12!)",
        meta: "Take an Interview · ~99 слов · 42 сек · Band 6.0",
        prompt: "Вопрос (2 части!): What is your view on tight deadlines, AND can you share a brief example?",
        parts: [
          ["a", "It really depends on the situation, though in most cases I prefer"],
          ["n", " having clear, reasonably tight deadlines. "],
          ["a", "On the one hand,"],
          ["n", " extreme panic can hurt quality, "],
          ["a", "on the other hand, we also have to remember that"],
          ["n", " without a firm date, people easily procrastinate. "],
          ["a", "Just last month, for example, I had to"],
          ["n", " "],
          ["d", "finish building and calibrating a robotic sorting arm in twenty-four days at a science camp"],
          ["n", ". Knowing the exact presentation day pushed me to plan every step carefully instead of wasting time. "],
          ["a", "Because of that, I feel a lot more confident when I"],
          ["n", " work toward a concrete deadline."]
        ],
        why6: "Твоя реальная история из Технопарка (24 дня!), баланс «on the one hand / on the other hand», попадание в обе части."
      },
      {
        title: "4. Записи онлайн-лекций в университете (из твоего пробника 19.12!)",
        meta: "Take an Interview · ~96 слов · 41 сек · Band 6.0",
        prompt: "Вопрос: Should professors record all lectures for students, or could that reduce classroom attendance? Why?",
        parts: [
          ["a", "Honestly, I think"],
          ["n", " professors should definitely keep recording their lectures. "],
          ["a", "The first and biggest reason for me is simply that"],
          ["n", " "],
          ["d", "technical subjects like math or computer science move fast, and rewatching a five-minute explanation can save hours of confusion"],
          ["n", ". "],
          ["a", "Of course,"],
          ["n", " a few students might skip morning classes, "],
          ["a", "but another thing that is really important to me is that"],
          ["n", " live lectures still offer Q&A and lab discussions that videos cannot replace. "],
          ["a", "So overall, that is the main reason why I feel this way."]
        ],
        why6: "Сразу закрывает возражение про посещаемость, живой пример про сложные тех. предметы, сильный вывод."
      },
      {
        title: "5. Жизнь в большом городе — энергия или усталость?",
        meta: "Take an Interview · ~94 слова · 40 сек · Band 6.0",
        prompt: "Вопрос: What kind of reaction do you have to big cities, and why do you think you react that way?",
        parts: [
          ["a", "Thinking about my own experience, I would definitely say that"],
          ["n", " big cities give me energy rather than draining me. "],
          ["a", "The first and biggest reason for me is simply that"],
          ["n", " "],
          ["d", "growing up in Minsk, I got used to having science clubs, libraries, and sports pools all within one metro ride"],
          ["n", ". "],
          ["a", "Another thing that is really important to me is that"],
          ["n", " cities surround you with ambitious people, which motivates me to keep improving. Even when traffic gets noisy, a quick walk in a park resets my head. "],
          ["a", "So overall, that is the main reason why I feel this way."]
        ],
        why6: "Абсолютно честный личный ответ про Минск, крутой темп и живые детали."
      },
      {
        title: "6. Listen & Repeat · Тренажёр чанкинга (как запоминать длинные фразы 6–7)",
        meta: "Метод 3 смысловых блоков · Пример 16 слов → 5/5 баллов",
        prompt: "Длинная фраза из пробника: «Our weekly open workshop starts every Thursday at four o'clock in room two hundred twelve.»",
        parts: [
          ["a", "[Блок 1 · Что?] Our weekly open workshop"],
          ["n", "  |  "],
          ["d", "[Блок 2 · Когда?] starts every Thursday at four o'clock"],
          ["n", "  |  "],
          ["a", "[Блок 3 · Где?] in room two hundred twelve."],
          ["n", "\n\nЕсли разбить так, мозг держит не 15 слов, а всего 3 картинки: (воркшоп) → (четверг 4 часа) → (кабинет 212). Нажми «▶︎ Слушать» и повтори именно 3 плавными группами с паузами-вдохами!"]
        ],
        why6: "Точно так же дели любую 6–7-ю фразу: [Кто/Условие] | [Главное действие] | [Где/Когда]. Если выпало 1 мелкое слово (like «in» или «the») — НЕ сбивай ритм, договаривай до конца!"
      }
    ]
  };

  return { email: EMAIL, disc: DISC, speaking: SPEAKING };
})();
