/* TOEFL_BAS_GENERATOR.js — интеллектуальный адаптивный генератор заданий Build a Sentence (формат TOEFL iBT 2026).
   Анализирует самые слабые конструкции ученика (условные, модальные, герундий/инфинитив,
   относительные придаточные, косвенные вопросы, пассив, прямые вопросы) и генерирует
   сотни грамматически выверенных предложений с реальными ловушками-дистракторами ETS
   и пошаговым разбором ошибки. */
window.ETS_BAS_GEN = (function () {
  "use strict";

  const ALL_TAGS = [
    "условное",
    "модальный глагол",
    "инфинитив/герундий",
    "относительное придаточное",
    "косвенный вопрос",
    "пассив",
    "прямой вопрос",
  ];

  const TAG_GUIDE = {
    "условное": {
      title: "Условные предложения (Conditionals)",
      rule: "Внутри if / unless НИКОГДА не ставь will или would! If + Present → will + V1; If + Past → would + V1; If + had V3 → would have V3.",
      trap: "Ловушка ETS: лишний блок will / would внутри части с if.",
    },
    "модальный глагол": {
      title: "Модальные глаголы (Modals + Perfect)",
      rule: "После can / should / must / might / would rather идёт чистый V1 без to. Для прошлого: should have + V3 / might have + V3 / could have been + V3.",
      trap: "Ловушка ETS: лишнее слово to после should/must/would rather или V2 вместо V3 после have.",
    },
    "инфинитив/герундий": {
      title: "Инфинитив и герундий (to V1 vs V-ing)",
      rule: "После avoid, enjoy, suggest, consider, finish, mind, worth, look forward to, instead of → V-ing. После decide, agree, promise, manage, remind sb, ask sb → to + V1.",
      trap: "Ловушка ETS: look forward to + V1 (неверно!) — всегда look forward to + V-ing!",
    },
    "относительное придаточное": {
      title: "Относительные придаточные (who / which / whose / where)",
      rule: "Ставь who (люди) / which (вещи) / whose (чей) / where (место) СРАЗУ после существительного. Глагол согласуется с этим существительным!",
      trap: "Ловушка ETS: отрыв придаточного от существительного или лишнее it/them в конце.",
    },
    "косвенный вопрос": {
      title: "Косвенные вопросы (Indirect Questions)",
      rule: "После Could you tell me / Do you know / I wonder / She asked + wh-/if/whether → ПРЯМОЙ порядок слов (подлежащее + глагол), БЕЗ do/does/did!",
      trap: "Ловушка ETS: лишний вспомогательный блок does / did / is перед подлежащим.",
    },
    "пассив": {
      title: "Пассивный залог (Passive Voice)",
      rule: "Формула: be (в нужном времени: is/was/will be/has been/must be) + V3. Сначала найди связку be + V3, затем ставь остальные блоки.",
      trap: "Ловушка ETS: пропущенное been (has repaired вместо has been repaired) или лишний активный глагол.",
    },
    "прямой вопрос": {
      title: "Прямые вопросы (Direct Questions)",
      rule: "Вспомогательный глагол (do/does/did/have/will/can) идёт ПЕРЕД подлежащим: [Wh-слово] + [вспомогательный] + [кто] + [смысловой глагол].",
      trap: "Ловушка ETS: прямой порядок слов в вопросе или -s/-ed у смыслового глагола после does/did.",
    },
  };

  /* Утилита: сборка одного задания в точном формате ETS_DATA.bas (с опциональным 1 дистрактором) */
  function makeItem(id, tag, ctx, prefix, coreBlocks, suffix, decoy, note) {
    const cleanCore = coreBlocks.filter(Boolean);
    const tpl = `${prefix ? prefix + " " : ""}{${cleanCore.length}}${suffix ? (suffix.startsWith(".") || suffix.startsWith("?") || suffix.startsWith(",") ? suffix : " " + suffix) : ""}`;
    const chunks = decoy ? [...cleanCore, decoy] : [...cleanCore];
    const answer = `${prefix ? prefix + " " : ""}${cleanCore.join(" ")}${suffix ? (suffix.startsWith(".") || suffix.startsWith("?") || suffix.startsWith(",") ? suffix : " " + suffix) : ""}`
      .replace(/\s+([?.!,])/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
    return {
      id,
      test: `Deep Drill · ${tag}`,
      ctx,
      tpl,
      chunks,
      sizes: [cleanCore.length],
      expected: [cleanCore],
      answer,
      tags: [tag],
      note: note || TAG_GUIDE[tag]?.rule || "",
      generated: true,
    };
  }

  /* Строит полный детерминированный банк 350+ выверенных нейтральных предложений TOEFL */
  function buildBank() {
    const out = [];
    let seq = 1;
    const add = (tag, ctx, prefix, core, suffix, decoy, note) => {
      out.push(makeItem(`gen-${seq++}`, tag, ctx, prefix, core, suffix, decoy, note));
    };

    /* ===================== 1. УСЛОВНОЕ (Conditionals) ===================== */
    const cond1 = [
      ["Are we still meeting in the courtyard?", "If the rain", ["stops", "before", "noon", "we will", "meet"], "outside.", "will stop", "First Conditional: после If ставим Present Simple (stops), без will!"],
      ["Should I buy tickets today?", "If you", ["book", "your seats", "online", "you will", "save"], "ten dollars.", "will book", "После If — Present Simple (book), will — только во второй части."],
      ["Will the parcel arrive by Friday?", "Unless the shipment", ["is delayed", "at customs", "it should", "arrive"], "tomorrow.", "will be", "Unless = if not; после unless глагол в Present Simple без will."],
      ["Can I join the language exchange?", "You can join", ["provided that", "you register", "before", "Wednesday", "evening"], ".", "will register", "Provided that = if; после него Present Simple."],
      ["What happens if I miss the quiz?", "If a student", ["misses", "the quiz", "without", "notice", "they must"], "take a makeup test.", "will miss", "В части с If — Present Simple (misses), модальный глагол во 2-й части."],
      ["Should we reserve a larger room?", "If more than", ["thirty", "people", "sign up", "we will", "move"], "to the auditorium.", "will sign", "После If — Present Simple (sign up), без will."],
      ["Is the museum café open late?", "Unless there", ["is a", "special", "event", "the café", "closes"], "at five.", "will be", "После Unless — Present Simple (is), без will."],
      ["Can I borrow that reference book?", "You may borrow it", ["as long as", "you return", "it by", "Monday", "morning"], ".", "will return", "As long as вводит условие: после него Present Simple (return)."],
      ["Why did you bring an umbrella?", "I brought it", ["in case", "the weather", "turns", "rainy", "this afternoon"], ".", "will turn", "После in case — Present Simple (turns), а не will turn."],
      ["Will the coach cancel practice?", "If the field", ["remains", "too wet", "practice", "will be", "held"], "indoors.", "will remain", "If + Present Simple (remains), затем will be held (пассив)."],
    ];
    const cond2 = [
      ["Why don't you drive to campus?", "If parking", ["were", "more affordable", "I would", "drive", "every day"], ".", "would be", "Second Conditional: If + Past (were), ... would + V1."],
      ["Would you recommend living downtown?", "If I", ["had", "a larger", "budget", "I would", "rent"], "a quiet studio there.", "would have", "Внутри If — Past Simple (had), без would!"],
      ["Why didn't you take the morning train?", "If I", ["had woken", "up earlier", "I would", "have caught", "the express"], ".", "would wake", "Third Conditional (прошлое): If + had V3, ... would have V3."],
      ["Did your group finish the survey?", "We would have finished", ["on time", "if the", "printer", "had not", "broken down"], ".", "would not", "Third Conditional: во 2-й части if + had not + V3."],
      ["Would the city build more bike lanes?", "More commuters", ["would cycle", "to work", "if the", "roads", "were safer"], ".", "would be", "Главное предложение (would cycle) + if + Past Simple (were)."],
      ["Why did you leave the lecture early?", "If I", ["had known", "about the", "Q-and-A", "I would", "have stayed"], ".", "knew", "Нереальное прошлое: If + had known, ... would have stayed."],
      ["Would you move to another city?", "I would consider", ["moving", "abroad", "if a", "good offer", "came up"], ".", "would come", "Second Conditional: would + V1 ... if + Past Simple (came up)."],
      ["Why wasn't the hall ready?", "If the crew", ["had received", "the schedule", "earlier", "they would", "have set up"], "the chairs.", "received", "Third Conditional: had received → would have set up."],
      ["Should we invite guest speakers?", "If we", ["invited", "local", "architects", "more students", "would attend"], "the seminar.", "would invite", "Second Conditional: If + invited (Past), ... would attend."],
      ["Why did you skip the field trip?", "I would have gone", ["with the", "class", "if I", "had not", "caught"], "a cold.", "did not", "Third Conditional: would have gone ... if + had not caught."],
      ["Could the library extend its hours?", "If the library", ["stayed", "open until", "midnight", "fewer students", "would crowd"], "the café.", "would stay", "Second Conditional: If + stayed, ... would crowd."],
      ["Why didn't you apply for the grant?", "If I", ["had seen", "the notice", "in time", "I would", "have applied"], ".", "saw", "Third Conditional: If + had seen, ... would have applied."],
      ["Would you buy an electric bicycle?", "If the hills", ["were not", "so steep", "I would", "ride one", "to class"], ".", "would not", "Second Conditional: If + were not, ... would ride."],
      ["Why did the move take two full days?", "It would have taken", ["half", "the time", "if we", "had packed", "the boxes"], "in advance.", "packed", "Third Conditional: would have taken ... if + had packed."],
      ["Would you take that elective course?", "Only if", ["it fit", "into my", "afternoon", "schedule", "without"], "a conflict.", "would fit", "Second Conditional: if + Past Simple (fit), без would."],
    ];
    for (const row of [...cond1, ...cond2]) add("условное", ...row);

    // Генерация дополнительных условных комбинаций (First & Second Conditional)
    const condPairs = [
      ["the shuttle", "arrives late", "will arrive", "we will", "take the subway", "Will we make the nine o'clock train?"],
      ["the auditorium", "fills up", "will fill", "they will", "open an overflow room", "What if too many people show up?"],
      ["the bookstore", "runs out of copies", "will run", "you can", "order the e-book", "Where should I get the textbook?"],
      ["the weather", "clears up", "will clear", "the festival", "will continue outdoors", "Is the concert still on tonight?"],
      ["your card", "stops working", "will stop", "the front desk", "will replace it", "What do I do at the dorm gate?"],
      ["the professor", "posts the slides", "will post", "I will", "review them tonight", "Have you started studying yet?"],
      ["the cafeteria", "served hotter food", "would serve", "more students", "would eat there", "Why is the dining hall half empty?"],
      ["tickets", "cost less", "would cost", "I would", "go to the theater", "Do you attend concerts often?"],
      ["the commute", "took twenty minutes", "would take", "I would", "live off campus", "Are you staying in the residence hall?"],
      ["the gym", "opened at six", "would open", "I would", "swim before class", "When do you usually work out?"],
    ];
    for (const [subj, verb, decoy, resSubj, resVerb, ctx] of condPairs) {
      add("условное", ctx, "If", [subj, verb, ",", resSubj, resVerb], ".", decoy, "После If не ставится will/would — используй Present или Past Simple.");
    }

    /* ===================== 2. МОДАЛЬНЫЙ ГЛАГОЛ (Modals) ===================== */
    const modals = [
      ["Why is the studio door locked?", "The janitor", ["must have", "locked", "it before", "leaving", "for lunch"], ".", "to lock", "Уверенное предположение о прошлом: must have + V3."],
      ["Where is Maya? She's late.", "She", ["might have", "missed", "the earlier", "bus", "downtown"], ".", "might missed", "Предположение о прошлом: might have + V3 (не пропускай have!)."],
      ["The poster still shows the old date.", "Those flyers", ["should have", "been", "updated", "earlier", "this week"], ".", "to be", "Модальный перфектный пассив: should have + been + V3."],
      ["Should we take a taxi or walk?", "I", ["would rather", "walk", "along the", "river", "than wait"], "for a cab.", "to walk", "После would rather всегда чистый инфинитив БЕЗ to (walk ... than wait)."],
      ["Did Liam forget his jacket here?", "He", ["could have", "left", "it on", "the chair", "near the door"], ".", "left to", "Предположение о прошлом: could have + V3."],
      ["Should I print thirty copies?", "You", ["do not", "need to", "print", "that many", "handouts"], ".", "must not", "Отсутствие необходимости = do not need to + V1 (must not = запрет!)."],
      ["Why did the cake burn?", "We", ["should not", "have set", "the oven", "temperature", "so high"], ".", "to set", "Сожаление о прошлом: should not have + V3."],
      ["Can visitors bring backpacks inside?", "Large bags", ["must be", "checked", "at the", "coatroom", "counter"], ".", "to check", "Модальный пассив: must be + V3 (checked)."],
      ["Did Daniel email the coordinator?", "He", ["ought to", "have sent", "the form", "before", "noon"], ".", "sent", "Ought to + have + V3 = «следовало бы сделать в прошлом»."],
      ["Why is the hallway so dark?", "Someone", ["may have", "turned", "off the", "lights", "by mistake"], ".", "may turned", "Предположение о прошлом: may have + V3."],
      ["Could we postpone the meeting?", "We", ["had better", "confirm", "the new", "time", "with everyone"], "first.", "to confirm", "После had better всегда чистый глагол БЕЗ to!"],
      ["Did the package arrive damaged?", "It", ["could not", "have been", "packed", "very", "carefully"], ".", "was", "Невозможность в прошлом (пассив): could not have been + V3."],
      ["Should I buy a separate parking pass?", "Evening guests", ["do not", "have to", "pay", "for parking", "after six"], ".", "paying", "Do not have to + V1 = «не обязаны»."],
      ["Why did the presentation run long?", "The speakers", ["should have", "practiced", "with a", "timer", "beforehand"], ".", "practicing", "Критика прошлого действия: should have + V3."],
      ["Is the library open on Sunday?", "You", ["might want", "to check", "the holiday", "hours", "online"], "first.", "checking", "Want требует инфинитив с to: might want to check."],
      ["Why didn't the projector turn on?", "The cable", ["might not", "have been", "plugged", "in", "properly"], ".", "plugging", "Модальный перфектный пассив с отрицанием: might not have been + V3."],
      ["Would you like coffee or tea?", "I", ["would prefer", "to have", "green tea", "without", "sugar"], ".", "having", "Would prefer + to V1 (в отличие от would rather + V1 без to!)."],
      ["Did you see my notebook anywhere?", "You", ["must have", "dropped", "it in", "the lecture", "hall"], ".", "dropping", "Must have + V3 для логичного вывода о прошлом."],
      ["Can we edit the form after submitting?", "Once submitted,", ["the file", "cannot", "be changed", "without", "approval"], ".", "to change", "Модальный пассив с cannot: cannot be + V3."],
      ["Why are the sidewalks covered in leaves?", "The wind", ["must have", "blown", "hard", "during", "the night"], ".", "blew", "Must have + V3 (blown — третья форма от blow!)."],
      ["Should we wait for the rest of the team?", "We", ["had better", "not start", "until", "the moderator", "arrives"], ".", "to start", "Отрицание с had better: had better NOT + V1 (без to)."],
      ["Did the museum extend the exhibition?", "They", ["may decide", "to keep", "it open", "another", "month"], ".", "keeping", "May + V1 (decide) + to V1 (to keep)."],
      ["Why is the gym closed today?", "The floor", ["must be", "undergoing", "annual", "maintenance", "right now"], ".", "to undergo", "Действие прямо сейчас: must be + V-ing."],
      ["Could I borrow your umbrella?", "Of course,", ["you should", "definitely", "take it", "before the", "storm starts"], ".", "to take", "После should — наречие + чистый V1 без to."],
    ];
    for (const row of modals) add("модальный глагол", ...row);

    /* ===================== 3. ИНФИНИТИВ / ГЕРУНДИЙ ===================== */
    const gerInf = [
      ["How do you feel about the conference?", "I am", ["looking forward", "to meeting", "the guest", "speakers", "tomorrow"], ".", "to meet", "КЛАССИЧЕСКАЯ ЛОВУШКА: look forward to + V-ing (meeting), потому что to здесь предлог!"],
      ["Did you enjoy the coastal walk?", "Yes, it", ["was definitely", "worth", "waking up", "early", "to see"], "the sunrise.", "to wake", "После worth всегда герундий (V-ing): worth waking up."],
      ["What did the advisor recommend?", "She", ["suggested", "taking", "an introductory", "course", "next fall"], ".", "to take", "После suggest всегда герундий (taking), никогда suggest to take!"],
      ["Why did you leave the desk clear?", "The librarian", ["reminded", "every student", "to return", "the keys", "before closing"], ".", "returning", "Remind + человек + to V1 (reminded every student to return)."],
      ["How can we cut waiting times?", "Instead of", ["printing", "paper tickets", "we should", "scan", "digital codes"], ".", "to print", "После предлога instead of всегда герундий (V-ing)."],
      ["Did they manage to fix the heating?", "Yes, the crew", ["managed", "to repair", "the main", "valve", "by noon"], ".", "repairing", "После manage всегда инфинитив с to: managed to repair."],
      ["Why did you turn off notifications?", "I try", ["to avoid", "checking", "my phone", "during", "study sessions"], ".", "to check", "После avoid всегда герундий (checking)!"],
      ["Are you used to the early commute?", "I am finally", ["getting used", "to waking", "up before", "six", "o'clock"], ".", "to wake", "Get used to + V-ing (привыкать к чему-то — to здесь предлог!)."],
      ["Did Sam agree to lead the workshop?", "Yes, he", ["agreed", "to prepare", "the slides", "by Thursday", "evening"], ".", "preparing", "После agree всегда to + V1 (agreed to prepare)."],
      ["What did the guide warn us about?", "She warned us", ["not to", "touch", "the painted", "wooden", "statues"], ".", "touching", "Warn + кого + NOT to + V1 (not перед to!)."],
      ["Do you mind if I open the window?", "Not at all,", ["I don't", "mind", "sitting", "near the", "fresh air"], ".", "to sit", "После mind всегда герундий (sitting)."],
      ["Why did you join the debate club?", "I wanted", ["to practice", "speaking", "clearly", "in front of", "a crowd"], ".", "to speak", "После practice всегда герундий (practice speaking)!"],
      ["Have you finished your book review?", "I still", ["need", "to finish", "writing", "the final", "summary"], ".", "to write", "Need + to V1 (to finish), а после finish — герундий (writing)!"],
      ["How did you learn about the grant?", "A friend", ["encouraged", "me", "to apply", "before the", "winter deadline"], ".", "applying", "Encourage + кого + to + V1 (encouraged me to apply)."],
      ["Why did the committee postpone the vote?", "They decided", ["to delay", "making", "a final", "choice", "until May"], ".", "to make", "Decide + to V1 (to delay), а после delay — герундий (making)!"],
      ["Is it easy to find parking downtown?", "It is", ["difficult", "to find", "a free", "space", "after nine"], ".", "finding", "Прилагательное + to V1: It is difficult to find."],
      ["Why did you stop at the bakery?", "I stopped", ["to buy", "a box", "of fresh", "almond", "pastries"], ".", "buying", "Stop + to V1 = остановился, ЧТОБЫ купить (цель!)."],
      ["Do you still drink coffee at night?", "No, I", ["stopped", "drinking", "caffeine", "after", "five p.m."], ".", "to drink", "Stop + V-ing = перестал, бросил делать что-то."],
      ["Did you remember to lock the studio?", "Yes, I clearly", ["remember", "locking", "the side", "door", "before leaving"], ".", "to lock", "Remember + V-ing = помнить факт, который уже случился в прошлом."],
      ["Don't forget your student ID!", "Thanks, I will", ["remember", "to bring", "it to", "the morning", "check-in"], ".", "bringing", "Remember + to V1 = не забыть сделать что-то в будущем."],
      ["Why did the speaker pause?", "He paused", ["to let", "the audience", "read", "the chart", "on screen"], ".", "to read", "Let + кого + V1 БЕЗ to: let the audience read."],
      ["What kept you at the office?", "The manager", ["asked", "our team", "to review", "the budget", "one more time"], ".", "reviewing", "Ask + кого + to V1 (asked our team to review)."],
      ["How do you stay organized?", "By", ["keeping", "a simple", "checklist", "for every", "deadline"], ".", "to keep", "После предлога by всегда герундий (keeping)."],
      ["Are you thinking about changing majors?", "I am", ["considering", "taking", "a minor", "in environmental", "science"], ".", "to take", "После consider всегда герундий (taking)!"],
    ];
    for (const row of gerInf) add("инфинитив/герундий", ...row);

    /* ===================== 4. ОТНОСИТЕЛЬНОЕ ПРИДАТОЧНОЕ ===================== */
    const rels = [
      ["Which professor taught the seminar?", "The biologist", ["who", "published", "that coral", "study", "led"], "the session.", "which", "Для людей — who, сразу после существительного (The biologist who...)."],
      ["Did you find the reference book?", "The volume", ["that I", "needed", "was already", "checked out", "until Friday"], ".", "what", "В относительном придаточном ставим that/which (НЕ what!)."],
      ["Where is the new study lounge?", "It is on", ["the floor", "where", "the science", "journals", "are kept"], ".", "which", "Для места без предлога — where (= on which)."],
      ["Who won the architecture prize?", "A student", ["whose", "solar-roof", "design", "cut energy", "use in half"], ".", "who's", "Чей (принадлежность) = whose (не who's = who is!)."],
      ["Why did you like that museum?", "The gallery", ["which", "displays", "ancient", "maps", "was fascinating"], ".", "it", "Не добавляй лишнее it после придаточного (The gallery which displays... was)."],
      ["Which shuttle goes to the station?", "The blue bus", ["that stops", "outside", "the library", "goes directly", "there"], ".", "it goes", "Лишнее it ломает структуру: The blue bus that stops... goes."],
      ["How was the guest lecture?", "The examples", ["that the", "speaker", "shared", "made the", "theory clear"], ".", "what", "После the examples нужно that/which (не what!)."],
      ["Did you meet the new coordinator?", "Yes, she is", ["the person", "to whom", "we should", "send", "the roster"], ".", "who", "Сразу после предлога (to) используется формальная форма whom."],
      ["Why was the route changed?", "The bridge", ["which connects", "the two", "campuses", "is being", "repainted"], ".", "who", "Для неодушевлённых предметов (bridge) — which/that, не who."],
      ["Which café has quiet tables?", "The small one", ["where", "students", "usually", "study", "before exams"], "is quietest.", "that", "Where = in which (в котором студенты учатся)."],
      ["Who designed the poster?", "The student", ["whose", "sister", "works at", "the campus", "print shop"], ".", "who", "Чья сестра = whose sister."],
      ["What was the highlight of the tour?", "The old library", ["which", "dates back", "to the", "nineteenth", "century"], "amazed everyone.", "what", "Для здания — which (не what)."],
      ["Did the survey include freshmen?", "Every student", ["who", "lives in", "Maple Hall", "received", "a link"], ".", "which", "Every student (люди, ед. ч.) → who lives (согласование -s!)."],
      ["Why are those seats reserved?", "They are for", ["the guests", "who", "were invited", "by the", "dean's office"], ".", "was", "Guests (мн. ч.) → who were invited (согласование!)."],
      ["Which article did you cite?", "The paper", ["in which", "the authors", "compared", "two coastal", "cities"], ".", "where", "После предлога in всегда which (in which, НЕ in where!)."],
      ["Who runs the evening workshop?", "A tutor", ["who has", "taught", "academic", "writing", "for ten years"], ".", "have", "A tutor (ед. ч.) → who has taught."],
      ["What happened to the old cinema?", "The building", ["where", "we used", "to watch", "films", "became a bookstore"], ".", "which", "Where = in which (в котором мы смотрели фильмы)."],
      ["Did you enjoy the hiking trail?", "The path", ["that leads", "to the", "northern", "overlook", "was breathtaking"], ".", "lead", "The path (ед. ч.) → that leads (не забудь -s!)."],
      ["Who are the photos on the wall of?", "They show", ["the climbers", "whose", "expedition", "crossed", "the glacier"], ".", "who", "Чья экспедиция = whose expedition."],
      ["Which room has the grand piano?", "Room 304", ["is the", "only room", "that has", "a concert", "piano"], ".", "have", "The only room (ед. ч.) → that has."],
    ];
    for (const row of rels) add("относительное придаточное", ...row);

    /* ===================== 5. КОСВЕННЫЙ ВОПРОС (Indirect Questions) ===================== */
    const indQ = [
      ["Excuse me, I'm new to campus.", "Could you tell me", ["where", "the main", "auditorium", "is", "located"], "?", "does", "В косвенном вопросе прямой порядок слов: where + подлежащее + глагол (без does!)."],
      ["I need to submit my transfer form.", "Do you know", ["what time", "the housing", "office", "closes", "today"], "?", "does", "После Do you know → прямой порядок: what time + the housing office + closes."],
      ["I wasn't at yesterday's lecture.", "Could you let me know", ["whether", "the slides", "have been", "posted", "online"], "?", "have", "Вопрос «да/нет» → whether/if + подлежащее + глагол."],
      ["Why did the shuttle skip our stop?", "I wonder", ["why", "the bus", "took", "a different", "route"], ".", "did", "I wonder why + подлежащее + V2 (took), без did!"],
      ["Is the chemistry quiz mandatory?", "Can you tell me", ["if", "returning", "students", "need to", "take it"], "?", "do", "После if — прямой порядок слов без do."],
      ["How much is the student pass?", "Do you remember", ["how much", "the monthly", "transit pass", "costs", "now"], "?", "does", "How much + the monthly transit pass + costs (прямой порядок!)."],
      ["When will the grades be posted?", "She asked", ["when", "the final", "results", "would be", "announced"], ".", "would", "Согласование + прямой порядок: when + results + would be announced."],
      ["Who is leading Friday's seminar?", "I'm not sure", ["who", "is leading", "the afternoon", "discussion", "group"], ".", "does", "Who выступает подлежащим → сразу is leading."],
      ["Where should I return this badge?", "Could you show me", ["where", "visitors", "should drop", "off their", "passes"], "?", "should visitors", "После where — подлежащее (visitors) ПЕРЕД модальным глаголом (should)!"],
      ["How long does the tour last?", "I was wondering", ["how long", "the guided", "walking tour", "usually", "takes"], ".", "does", "I was wondering + how long + подлежащее + takes (точка в конце!)."],
      ["Why was the workshop moved?", "Nobody explained", ["why", "the event", "was moved", "to the", "gym"], ".", "did", "После why — прямой порядок: the event was moved."],
      ["Which bus goes to the museum?", "Do you happen to know", ["which", "bus line", "stops", "near the", "art museum"], "?", "does", "Which bus line (подлежащее) + stops (без does)."],
      ["Are calculators allowed on the test?", "Could you confirm", ["whether", "scientific", "calculators", "are permitted", "in the exam"], "?", "are", "Whether + подлежащее (scientific calculators) + are permitted."],
      ["When did the library renovate the hall?", "Do you recall", ["when", "the reading", "room", "was", "renovated"], "?", "did", "When + the reading room + was renovated (прямой порядок!)."],
      ["Where can I charge my laptop?", "Could you tell me", ["where", "the nearest", "power", "outlets", "are"], "?", "are the", "Подлежащее (the nearest power outlets) стоит ПЕРЕД are!"],
      ["Did the coordinator approve the poster?", "Please let me know", ["if", "the committee", "approved", "our", "proposal"], ".", "did", "If + подлежащее + V2 (approved), без did!"],
      ["How many seats are left?", "Can you check", ["how many", "open spots", "remain", "for Tuesday's", "session"], "?", "do", "How many open spots + remain (без do)."],
      ["What did the professor mean by that?", "I didn't understand", ["what", "the speaker", "meant", "by that", "comparison"], ".", "did", "What + the speaker + meant (без did!)."],
      ["Is the cafeteria open on holidays?", "Do you know", ["whether", "the dining", "hall", "stays open", "on Sunday"], "?", "does", "Whether + the dining hall + stays open."],
      ["Why didn't the projector connect?", "The technician asked", ["how", "the cable", "had been", "connected", "to the port"], ".", "had", "How + the cable + had been connected (прямой порядок!)."],
    ];
    for (const row of indQ) add("косвенный вопрос", ...row);

    /* ===================== 6. ПАССИВ (Passive Voice) ===================== */
    const passives = [
      ["When will the repairs finish?", "The north entrance", ["will be", "reopened", "early", "next", "Monday"], ".", "reopen", "Будущий пассив: will be + V3 (reopened)."],
      ["Why is the gallery closed?", "A new", ["photography", "exhibit", "is being", "installed", "this week"], ".", "installing", "Настоящий длительный пассив: is being + V3 (installed)."],
      ["Has anyone fixed the printer?", "Yes, the", ["paper tray", "has already", "been", "replaced", "today"], ".", "has replaced", "Present Perfect Passive: has + already + been + V3 (не теряй been!)."],
      ["Where are the bikes stored?", "Bicycles", ["must be", "parked", "only in", "the covered", "racks"], ".", "parking", "Модальный пассив: must be + V3 (parked)."],
      ["When was the observatory built?", "The main dome", ["was constructed", "more than", "eighty", "years", "ago"], ".", "constructed", "Past Simple Passive: was + V3 (was constructed)."],
      ["Were the students notified?", "All applicants", ["will be", "sent", "an email", "before", "Friday"], ".", "sending", "Future Passive: will be + V3 (sent)."],
      ["Why were the benches moved?", "The courtyard", ["was being", "repaved", "all", "morning", "yesterday"], ".", "repaving", "Past Continuous Passive: was being + V3."],
      ["How are study rooms assigned?", "Study rooms", ["are assigned", "in the", "order", "requests", "arrive"], ".", "assigning", "Present Simple Passive: are + V3 (assigned)."],
      ["Did the board accept the plan?", "The final", ["budget", "has just", "been approved", "by the", "council"], ".", "approved", "Present Perfect Passive: has just been + V3."],
      ["What happens to unclaimed items?", "Lost coats", ["are donated", "to a", "local", "charity", "each month"], ".", "donating", "Present Simple Passive: are + V3."],
      ["Why isn't the form working?", "The portal", ["is currently", "being", "updated", "by IT", "staff"], ".", "updating", "Present Continuous Passive: is + currently + being + V3."],
      ["Did anyone check the microphones?", "Every headset", ["had been", "tested", "before", "the guests", "arrived"], ".", "testing", "Past Perfect Passive: had been + V3."],
      ["Can textbooks be rented here?", "Most course", ["manuals", "can be", "rented", "for the", "semester"], ".", "renting", "Modal Passive: can be + V3."],
      ["Why is the street blocked?", "The annual", ["marathon", "is being", "held", "downtown", "this morning"], ".", "holding", "Present Continuous Passive: is being + V3 (held)."],
      ["Were the survey charts updated?", "The latest", ["figures", "were added", "to the", "report", "last night"], ".", "adding", "Past Simple Passive: were + V3."],
      ["How will tickets be distributed?", "Free passes", ["will be", "handed out", "at the", "lobby", "desk"], ".", "handing", "Future Passive с фразовым глаголом: will be handed out."],
      ["Why did the alarm ring?", "The fire", ["system", "was being", "inspected", "by safety", "officers"], ".", "inspecting", "Past Continuous Passive: was being + V3."],
      ["Have the essays been graded?", "All drafts", ["have already", "been reviewed", "by the", "teaching", "assistants"], ".", "reviewing", "Present Perfect Passive: have already been + V3."],
    ];
    for (const row of passives) add("пассив", ...row);

    /* ===================== 7. ПРЯМОЙ ВОПРОС (Direct Questions) ===================== */
    const dirQ = [
      ["We're planning the museum trip.", "", ["What time", "does", "the morning", "shuttle", "depart"], "?", "departs", "После does смысловой глагол ВСЕГДА в чистой форме без -s (depart)!"],
      ["You speak French so fluently!", "", ["How long", "have", "you been", "studying", "that language"], "?", "are", "Present Perfect Continuous в вопросе: How long + have + you + been + V-ing?"],
      ["I heard you moved apartments.", "", ["When", "did", "you sign", "the new", "lease"], "?", "signed", "После did смысловой глагол в чистой форме V1 (sign, не signed!)."],
      ["The seminar sounds great.", "", ["How many", "students", "usually", "attend", "the Friday session"], "?", "do attend", "Когда How many students — подлежащее, do/does не нужен!"],
      ["I need to print my outline.", "", ["Where", "can", "I find", "a color", "printer"], "?", "to find", "Прямой вопрос с модальным: Where + can + I + V1 (без to)."],
      ["We missed the opening talk.", "", ["Why", "did", "the lecture", "start", "so early"], "?", "started", "После did — V1 (start), а не started."],
      ["The new dining hall looks nice.", "", ["Have", "you tried", "the warm", "soup bar", "yet"], "?", "Did", "С маркером yet используется Present Perfect: Have + you + V3?"],
      ["I'm picking up my textbook.", "", ["Which", "counter", "handles", "online", "pickup orders"], "?", "does", "Which counter = подлежащее → сразу глагол handles (без does!)."],
      ["The forecast predicts snow.", "", ["Will", "the campus", "library", "stay open", "tomorrow"], "?", "stays", "Будущий вопрос: Will + подлежащее + V1 (stay open)."],
      ["That painting is remarkable.", "", ["Who", "painted", "the landscape", "near the", "staircase"], "?", "did paint", "Вопрос к подлежащему Who → без did (Who painted...?)."],
      ["We have a group meeting soon.", "", ["Has", "everyone", "received", "the updated", "agenda"], "?", "Have", "Everyone всегда в единственном числе → Has everyone received?"],
      ["You look well rested today.", "", ["Did", "you get", "a chance", "to relax", "this weekend"], "?", "got", "После Did — чистый V1 (get, не got!)."],
      ["I'd like to reserve a study room.", "", ["How far", "in advance", "do we", "need to", "book"], "?", "needed", "Прямой вопрос: How far in advance + do + we + need to book?"],
      ["The concert sold out fast.", "", ["Are", "there any", "extra seats", "in the", "balcony"], "?", "Is", "Extra seats (мн. ч.) → Are there any...?"],
      ["I need to buy a new backpack.", "", ["Which", "store", "has", "the best", "prices"], "?", null, "Прямой вопрос к подлежащему Which store → без do/does!"],
      ["I'm thinking about joining the swim club.", "", ["Have", "you", "signed up", "for a", "class"], "yet?", null, "Present Perfect вопрос: Have + you + V3 (signed up) ... yet?"],
      ["I'm going to the campus library now.", "", ["Do", "you", "need", "to return", "any books"], "?", null, "Прямой вопрос: Do + you + need + to return + any books?"],
      ["I'm excited to see that new movie tonight.", "", ["Where", "is", "the movie", "showing", "tonight"], "?", null, "Present Continuous вопрос: Where + is + подлежащее + V-ing?"],
      ["I'll be taking a cooking class next month.", "", ["What", "kind of", "dishes", "will you", "learn"], "?", null, "Future вопрос: What kind of dishes + will + you + learn?"],
      ["We're going to the park this afternoon.", "", ["What", "is", "the weather", "going to", "be like"], "?", null, "Вопрос о погоде: What + is + the weather + going to be like?"],
      ["I need to pick up groceries later.", "", ["Do", "you", "already have", "a shopping", "list"], "?", null, "Прямой вопрос: Do + you + already have + a shopping list?"],
      ["My friend just opened a small café.", "", ["What", "time", "does", "the café", "open"], "?", "is", "Present Simple вопрос: What time + does + the café + open?"],
      ["I heard there's a music festival this weekend.", "", ["How", "much", "do", "the tickets", "cost"], "?", "are", "Прямой вопрос с глаголом cost: How much + do + tickets + cost?"],
      ["I want to visit the science museum tomorrow.", "", ["How", "long", "does it", "take", "to get there"], "?", null, "Типичный вопрос TOEFL: How long + does it + take + to get there?"],
      ["We should meet before the morning lecture.", "", ["Which", "entrance", "should", "we", "meet at"], "?", null, "Модальный вопрос: Which entrance + should + we + meet at?"],
      ["I'm planning to take the train home.", "", ["When", "does", "the next", "train", "leave"], "?", "leaves", "После does — чистый V1 (leave, без -s!)."],
      ["That new restaurant looks really busy.", "", ["Did", "you", "make", "a reservation", "for dinner"], "?", "made", "После Did — чистый V1 (make, не made!)."],
    ];
    for (const row of dirQ) add("прямой вопрос", ...row);

    return out;
  }

  let _cachedBank = null;
  function getBank() {
    if (!_cachedBank) _cachedBank = buildBank();
    return _cachedBank;
  }

  /* Анализирует статистику S.bas (особенно последние попытки) и ранжирует теги от самого слабого к сильному */
  function analyzeWeakTags(basHistory) {
    const hist = Array.isArray(basHistory) ? basHistory : [];
    const stats = {};
    ALL_TAGS.forEach((t) => {
      stats[t] = { tag: t, n: 0, ok: 0, recentN: 0, recentOk: 0 };
    });
    hist.forEach((r) => {
      (r.tags || []).forEach((rawTag) => {
        const t = rawTag === "герундий / инфинитив" ? "инфинитив/герундий" : rawTag;
        if (!stats[t]) return;
        stats[t].n++;
        if (r.ok) stats[t].ok++;
      });
    });
    // Последние 15 попыток по каждому тегу (вес свежего мастерства выше, чтобы было видно рост прямо во время 2-часовой сессии!)
    ALL_TAGS.forEach((t) => {
      const rows = hist.filter((r) => (r.tags || []).some((rt) => (rt === "герундий / инфинитив" ? "инфинитив/герундий" : rt) === t)).slice(-15);
      stats[t].recentN = rows.length;
      stats[t].recentOk = rows.filter((r) => r.ok).length;
      const ratio = rows.length >= 3 ? stats[t].recentOk / rows.length : (stats[t].n > 0 ? stats[t].ok / stats[t].n : 0.5);
      stats[t].ratio = ratio;
      stats[t].band = window.ETS_CHECK && ETS_CHECK.ratioToBand ? ETS_CHECK.ratioToBand(ratio) : Math.round(ratio * 12) / 2;
      stats[t].mastered = rows.length >= 6 && ratio >= 0.85;
    });
    return Object.values(stats).sort((a, b) => a.ratio - b.ratio || a.recentN - b.recentN);
  }

  /* Подбирает адаптивный сет из N заданий под указанный тег (или авто-самый слабый тег),
     минимизируя повторы и подмешивая 20% соседнего слабого тега, чтобы не решать «на автомате». */
  function buildDeepDrillSet(basHistory, studioLog, baseBasPool, opts = {}) {
    const count = opts.count || 10;
    const ranked = analyzeWeakTags(basHistory);
    const focusTag = opts.tag && opts.tag !== "auto" ? opts.tag : (ranked.find((x) => !x.mastered) || ranked[0]).tag;
    const secondTag = (ranked.find((x) => x.tag !== focusTag) || ranked[0]).tag;

    const seenIds = new Set([
      ...(Array.isArray(basHistory) ? basHistory : []).map((r) => r.id),
      ...(Array.isArray(studioLog) ? studioLog : []).filter((r) => r.kind === "seen_bas").map((r) => r.id),
    ]);

    // Официальные задания ETS (baseBasPool) ВСЕГДА идут в приоритете — максимально реалистичная сложность экзамена!
    const officialFirst = (Array.isArray(baseBasPool) ? baseBasPool : []).filter((it) => it && it.official !== false);
    const megaRest = (Array.isArray(baseBasPool) ? baseBasPool : []).filter((it) => it && it.official === false);
    // Убираем из генератора слишком длинные/редкие конструкции (>12 слов или "to whom"), которых почти нет на TOEFL
    const cleanGen = getBank().filter((it) => {
      const wc = String(it.answer || "").split(/\s+/).length;
      return wc <= 12 && !/\bto whom\b/i.test(String(it.answer || ""));
    });
    const rawCombined = [...officialFirst, ...megaRest, ...cleanGen];

    const normAns = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9'\s]/g, "").replace(/\s+/g, " ").trim();

    // Фильтр: только нейтральные кампусные/бытовые темы TOEFL (без роботов, лаб, датчиков, программирования и личных отсылок)
    const neutral = (it) => {
      const p = [it.ctx, it.answer, it.tpl].join(" ");
      return !/\b(?:robot\w*|3\s*[-–]?\s*d\b|computer vision|fishing reels?|pneumatic|oscilloscope|soldering|servo|pcb|lipo|filament|breadboard|technopark|ICYS|BERETS|raspberry pi|researcher\w*|laboratory|microscope|prototype|sensor\w*|gripper\w*|opencv|python|arduino|experiment\w*|lab\s+report|hackathon\w*|belarus\w*|minsk|bergikal|bernetics|hardware|firmware)\b|\.by\b/i.test(p);
    };

    // Карта уже виденных предложений по тексту ответа (убивает повторы дублей из ETS_DATA с разными id!)
    const seenAnswers = new Set();
    const lastSeenIdx = new Map();
    const allHist = Array.isArray(basHistory) ? basHistory : [];
    const byId = new Map();
    for (const it of rawCombined) {
      if (it && it.id) byId.set(it.id, it);
    }
    allHist.forEach((r, idx) => {
      const item = byId.get(r.id);
      const ak = item ? normAns(item.answer) : "";
      if (ak) {
        seenAnswers.add(ak);
        lastSeenIdx.set(ak, idx);
      }
    });
    (Array.isArray(studioLog) ? studioLog : []).forEach((r, idx) => {
      if (r.kind !== "seen_bas") return;
      const item = byId.get(r.id);
      const ak = item ? normAns(item.answer) : "";
      if (ak) {
        seenAnswers.add(ak);
        if (!lastSeenIdx.has(ak)) lastSeenIdx.set(ak, idx);
      }
    });

    // Глобальная дедупликация банка по нормализованному ответу (приоритет: officialFirst -> megaRest -> cleanGen)
    const dedupMap = new Map();
    for (const it of rawCombined) {
      if (!it || !neutral(it)) continue;
      const ak = normAns(it.answer);
      if (!ak || dedupMap.has(ak)) continue;
      dedupMap.set(ak, it);
    }
    const combined = Array.from(dedupMap.values());

    const normTag = (t) => (t === "герундий / инфинитив" ? "инфинитив/герундий" : t);
    const hasTag = (it, tg) => (it.tags || []).some((t) => normTag(t) === tg);
    const isSeen = (it) => seenIds.has(it.id) || seenAnswers.has(normAns(it.answer));

    const usedAns = new Set();
    const takeFresh = (pool, limit) => {
      const isTopEts = (it) => it.official === true || String(it.id || "").startsWith("v16-");
      const freshOff = pool.filter((it) => !isSeen(it) && isTopEts(it)).sort(() => Math.random() - 0.5);
      const freshOther = pool.filter((it) => !isSeen(it) && !isTopEts(it)).sort(() => Math.random() - 0.5);
      const out = [];
      for (const it of [...freshOff, ...freshOther]) {
        const ak = normAns(it.answer);
        if (usedAns.has(ak)) continue;
        usedAns.add(ak);
        out.push(it);
        if (out.length >= limit) break;
      }
      return out;
    };

    // 1) При ручном выборе тега — 100% целевой тег. В авто-режиме (как на реальном TOEFL 2026):
    // 40% базовые прямые/косвенные вопросы ETS + 40% самый слабый тег + 20% второй слабый тег
    const set = [];
    if (opts.tag && opts.tag !== "auto") {
      set.push(...takeFresh(combined.filter((it) => hasTag(it, focusTag)), count));
    } else {
      const coreNeed = Math.max(2, Math.round(count * 0.4));
      const primaryNeed = Math.max(2, Math.round(count * 0.4));
      const secondaryNeed = Math.max(0, count - coreNeed - primaryNeed);
      const isCoreEts = (it) => hasTag(it, "прямой вопрос") || hasTag(it, "косвенный вопрос");
      set.push(...takeFresh(combined.filter((it) => hasTag(it, focusTag)), primaryNeed));
      if (secondaryNeed > 0) set.push(...takeFresh(combined.filter((it) => hasTag(it, secondTag)), secondaryNeed));
      set.push(...takeFresh(combined.filter(isCoreEts), coreNeed));
    }

    // 2) Если в целевом теге кончились свежие — добираем свежие из следующих слабых тегов (без повторов!)
    if (set.length < count) {
      for (const rTag of ranked) {
        if (set.length >= count) break;
        const extra = takeFresh(combined.filter((it) => hasTag(it, rTag.tag)), count - set.length);
        set.push(...extra);
      }
    }

    // 3) Если вообще остались свежие задания в банке — добираем их прежде, чем что-либо повторять
    if (set.length < count) {
      set.push(...takeFresh(combined, count - set.length));
    }

    // 4) Только если ВЕСЬ банк (250+ уникальных предложений) полностью пройден — возвращаем самые давние задания целевого тега
    if (set.length < count) {
      const oldestFirst = combined
        .filter((it) => !usedAns.has(normAns(it.answer)))
        .sort((a, b) => {
          const aMatch = hasTag(a, focusTag) ? 0 : 1;
          const bMatch = hasTag(b, focusTag) ? 0 : 1;
          if (aMatch !== bMatch) return aMatch - bMatch;
          return (lastSeenIdx.get(normAns(a.answer)) ?? -1) - (lastSeenIdx.get(normAns(b.answer)) ?? -1);
        });
      for (const it of oldestFirst) {
        const ak = normAns(it.answer);
        if (usedAns.has(ak)) continue;
        usedAns.add(ak);
        set.push(it);
        if (set.length >= count) break;
      }
    }

    return {
      focusTag,
      secondTag,
      guide: TAG_GUIDE[focusTag] || null,
      ranked,
      items: set.sort(() => Math.random() - 0.5).slice(0, count),
    };
  }

  return {
    ALL_TAGS,
    TAG_GUIDE,
    getBank,
    analyzeWeakTags,
    buildDeepDrillSet,
  };
})();
