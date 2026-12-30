/* TOEFL_BANK_V16_ETS_FRESH.js — 100% нейтральный ETS TOEFL iBT 2026 свежий банк без личных отсылок (v14.25):
   - +64 Build a Sentence (v16-bas1..64): живые бытовые и кампусные диалоги ETS, разрывные и сплошные шаблоны, ~50% с 1 точечным дистрактором ETS (как в pt1..tt5)
   - +16 Complete the Words (v16-ctw1..16): 75–92 слова, ровно 10 пропусков C-Test ETS
   - +6 Read in Daily Life (v16-rd1..6): афиши, расписания, кампусные письма
   - +12 Listening Academic Talks (v16-lt1..12): сбалансированные по длине варианты, голоса US/UK/CA/AU
   - +10 Listening Announcements (v16-la1..10): «Было → Стало», даты/места/исключения
   - +12 Speaking Take an Interview (v16-ti1..12): 48 вопросов Q1→Q4 на классические темы TOEFL 2026 */
(function () {
  "use strict";
  const M = window.ETS_MEGA;
  if (!M) return;
  if (!Array.isArray(M.bas)) M.bas = [];
  if (!M.reading) M.reading = {};
  if (!Array.isArray(M.reading.ctw)) M.reading.ctw = [];
  if (!Array.isArray(M.reading.daily)) M.reading.daily = [];
  if (!M.listening) M.listening = {};
  if (!Array.isArray(M.listening.talks)) M.listening.talks = [];
  if (!Array.isArray(M.listening.announcements)) M.listening.announcements = [];
  if (!Array.isArray(M.speaking_ti)) M.speaking_ti = [];

  /* Вспомогательный конструктор заданий Build a Sentence в точном формате ETS */
  function mkBas(id, tags, ctx, tpl, expectedGroups, decoy, note) {
    const flat = expectedGroups.reduce((a, g) => a.concat(g), []);
    const sizes = expectedGroups.map((g) => g.length);
    const chunks = decoy ? flat.concat([decoy]) : flat.slice();
    // Детерминированное перемешивание блоков без совпадения с исходным порядком
    let seed = 0;
    for (let i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) >>> 0;
    const shuf = chunks.slice();
    for (let i = shuf.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      const t = shuf[i]; shuf[i] = shuf[j]; shuf[j] = t;
    }
    let gi = 0;
    const answer = tpl
      .replace(/\{(\d+)\}/g, () => (expectedGroups[gi++] || []).join(" "))
      .replace(/\s+([?.!,])/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
    return {
      id,
      test: "ETS Fresh v16",
      ctx,
      tpl,
      chunks: shuf,
      sizes,
      expected: expectedGroups,
      answer,
      tags,
      note,
    };
  }

  /* =========================================================================
     1. +64 BUILD A SENTENCE (100% нейтральные живые диалоги ETS TOEFL iBT 2026)
     ========================================================================= */
  const NEW_BAS = [
    // --- Прямые вопросы (12) ---
    mkBas("v16-bas1", ["прямой вопрос"],
      "I just booked my train ticket to Boston for Friday.",
      "{5} from Central Station?",
      [["what", "time", "does", "it", "depart"]],
      "departs",
      "Прямой вопрос с does: после does глагол всегда в базовой форме (depart, не departs)."),
    mkBas("v16-bas2", ["прямой вопрос"],
      "We finally moved into our new apartment near the park.",
      "{5} on the lease?",
      [["how", "long", "did", "you", "sign"]],
      "signed",
      "Прямой вопрос в Past Simple: did + подлежащее + V1 (sign, не signed)."),
    mkBas("v16-bas3", ["прямой вопрос"],
      "The campus cafeteria changed its breakfast menu this semester.",
      "{6} on weekday mornings?",
      [["what", "hot", "dishes", "do", "they", "serve"]],
      null,
      "Прямой вопрос: Wh-фраза + do + подлежащее + V1."),
    mkBas("v16-bas4", ["прямой вопрос"],
      "My sister is opening a small bakery downtown next month.",
      "{6} in that neighborhood?",
      [["why", "did", "she", "choose", "a", "location"]],
      "chose",
      "После вспомогательного did нужен инфинитив choose, не chose."),
    mkBas("v16-bas5", ["прямой вопрос"],
      "I heard the regional museum has a special photography show.",
      "{6} until Sunday evening?",
      [["how", "much", "do", "student", "tickets", "cost"]],
      "costs",
      "Tickets во множественном числе → do student tickets cost (без -s!)."),
    mkBas("v16-bas6", ["прямой вопрос"],
      "Our hiking club is heading up to Pine Ridge tomorrow.",
      "{6} for the trail?",
      [["what", "kind", "of", "shoes", "should", "we wear"]],
      "to wear",
      "После модального should идёт чистый глагол wear без to."),
    mkBas("v16-bas7", ["прямой вопрос"],
      "Professor Morales moved our office hours to another floor.",
      "{5} in Science Hall?",
      [["which", "room", "is", "she", "using"]],
      "are",
      "С подлежащим she согласуется is, а не are."),
    mkBas("v16-bas8", ["прямой вопрос"],
      "I left my winter coat at the dry cleaner's yesterday.",
      "{6} for pickup?",
      [["when", "will", "it", "be", "ready", "again"]],
      null,
      "Прямой вопрос о будущем: when + will + подлежащее + be + прилагательное."),
    mkBas("v16-bas9", ["прямой вопрос"],
      "The city orchestra is playing an outdoor concert tonight.",
      "{6} before the show?",
      [["how", "early", "should", "we", "arrive", "there"]],
      null,
      "Порядок слов в вопросе: how early + should + we + arrive + there."),
    mkBas("v16-bas10", ["прямой вопрос"],
      "I signed up for an evening watercolor class at the studio.",
      "{6} on the first day?",
      [["what", "supplies", "do", "students", "need", "to bring"]],
      "bringing",
      "После глагола need в данном значении ставится to + V1 (need to bring)."),
    mkBas("v16-bas11", ["прямой вопрос"],
      "My dentist appointment was rescheduled to next Wednesday.",
      "{5} for next week?",
      [["have", "you", "already", "confirmed", "your appointment"]],
      "confirm",
      "Present Perfect вопрос: Have + you + already + V3 (confirmed)."),
    mkBas("v16-bas12", ["прямой вопрос"],
      "We are thinking about renting bikes along the riverfront.",
      "{5} from here?",
      [["how", "far", "is", "the rental", "shop"]],
      null,
      "Устойчивый вопрос о расстоянии: How far is the rental shop from here?"),

    // --- Косвенные вопросы (12) ---
    mkBas("v16-bas13", ["косвенный вопрос", "прямой вопрос"],
      "The campus shuttle looks delayed because of the rain.",
      "{2} tell me {4}?",
      [["could", "you"], ["when", "the next", "bus", "arrives"]],
      "does",
      "Косвенный вопрос: после could you tell me when идёт прямой порядок (the next bus arrives), БЕЗ does!"),
    mkBas("v16-bas14", ["косвенный вопрос"],
      "I missed yesterday's literature seminar because of a cold.",
      "Do you know {5} for Friday?",
      [["which", "chapter", "the professor", "assigned", "us"]],
      "did",
      "После Do you know ставим прямой порядок слов без did!"),
    mkBas("v16-bas15", ["косвенный вопрос"],
      "They are renovating the main reading room this week.",
      "I wonder {5} on Monday.",
      [["whether", "the third", "floor", "will", "reopen"]],
      null,
      "После I wonder whether подлежащее (the third floor) стоит перед will reopen."),
    mkBas("v16-bas16", ["косвенный вопрос", "прямой вопрос"],
      "My cousin recommended a great seafood restaurant by the harbor.",
      "{3} {4} a reservation?",
      [["do", "you", "know"], ["if", "we", "need", "to make"]],
      "do we",
      "В косвенном вопросе после if нужен прямой порядок we need, не do we."),
    mkBas("v16-bas17", ["косвенный вопрос"],
      "I submitted my study abroad application yesterday afternoon.",
      "She asked me {5} in the spring.",
      [["which", "courses", "I", "planned", "to take"]],
      "did I",
      "В косвенной речи после asked me порядок прямой (I planned), без did."),
    mkBas("v16-bas18", ["косвенный вопрос"],
      "The campus bookstore is running a textbook buyback event.",
      "Could you explain {5} used copies?",
      [["how", "the store", "calculates", "prices", "for"]],
      "does",
      "После Could you explain how порядок прямой: the store calculates, без does."),
    mkBas("v16-bas19", ["косвенный вопрос"],
      "The flight attendant announced a brief gate change.",
      "Nobody is sure {5} yet.",
      [["why", "our", "departure", "was", "delayed"]],
      "was our",
      "После Nobody is sure why идёт прямой порядок (our departure was delayed)."),
    mkBas("v16-bas20", ["косвенный вопрос"],
      "I want to apply for a locker at the recreation center.",
      "Can you tell me {5} for one semester?",
      [["how", "much", "a locker", "costs", "students"]],
      "does",
      "В косвенном вопросе после how much глагол costs идёт после подлежащего a locker, без does."),
    mkBas("v16-bas21", ["косвенный вопрос"],
      "Our choir rehearsal might move to a larger auditorium.",
      "Let me check {5} this evening.",
      [["where", "the director", "wants", "us", "to meet"]],
      null,
      "Прямой порядок после where: the director wants us to meet."),
    mkBas("v16-bas22", ["косвенный вопрос"],
      "I left my umbrella in the lecture hall after history class.",
      "Do you happen to know {5}?",
      [["where", "the lost", "and found", "office", "is"]],
      "is the",
      "Глагол is в косвенном вопросе уходит в самый конец: where the lost and found office is."),
    mkBas("v16-bas23", ["косвенный вопрос"],
      "The hotel clerk mentioned a complimentary airport shuttle.",
      "I forgot to ask {5} in the morning.",
      [["how", "often", "the airport", "shuttle", "leaves"]],
      "does",
      "После forgot to ask how often порядок прямой (the airport shuttle leaves), без does."),
    mkBas("v16-bas24", ["косвенный вопрос"],
      "Our theater group is holding auditions for the winter play.",
      "Could you let me know {5}?",
      [["whether", "prior", "stage", "experience", "is required"]],
      "is",
      "Косвенный вопрос с пассивом: whether + подлежащее (prior stage experience) + is required."),

    // --- Относительные придаточные (10) ---
    mkBas("v16-bas25", ["относительное придаточное"],
      "How did you like the coffee shop across from the station?",
      "The barista {5} was incredibly friendly.",
      [["who", "made", "our", "morning", "lattes"]],
      "which",
      "Для людей всегда используем who, а не which."),
    mkBas("v16-bas26", ["относительное придаточное"],
      "Did you finish reading the history book I lent you?",
      "The chapter {5} caught my attention most.",
      [["that", "described", "ancient", "trade", "routes"]],
      "who",
      "Для неодушевлённого существительного (chapter) нужен that/which, не who."),
    mkBas("v16-bas27", ["относительное придаточное"],
      "Why did you pick that quiet neighborhood for your apartment?",
      "It is right beside a park {5}.",
      [["where", "local", "runners", "gather", "every morning"]],
      "which",
      "Для места действия («где собираются») нужен союз where (без предлога in)."),
    mkBas("v16-bas28", ["относительное придаточное"],
      "Have you met the new advisor in the biology department?",
      "Yes, she is the professor {5} yesterday.",
      [["whose", "research", "paper", "won", "an award"]],
      "who",
      "Притяжательное «чья статья» передаётся через whose + существительное."),
    mkBas("v16-bas29", ["относительное придаточное"],
      "Are we still going to that bakery we visited last month?",
      "The fresh pastries {5} always sell out quickly.",
      [["that", "they", "bake", "before", "noon"]],
      "them",
      "В относительном придаточном лишнее местоимение them в конце не ставится!"),
    mkBas("v16-bas30", ["относительное придаточное"],
      "What made the guided tour of the castle so memorable?",
      "The guide {5} knew dozens of local legends.",
      [["who", "led", "our", "afternoon", "group"]],
      "which",
      "Относительное придаточное к человеку (the guide) вводится через who."),
    mkBas("v16-bas31", ["относительное придаточное"],
      "Did you find a quiet spot to study for finals?",
      "I love the corner room {5}.",
      [["whose", "tall", "windows", "overlook", "the garden"]],
      null,
      "Whose относится не только к людям, но и к предметам/комнатам («чьи высокие окна»)."),
    mkBas("v16-bas32", ["относительное придаточное"],
      "Which laptop backpack did you end up buying?",
      "I picked the waterproof one {5} warranty.",
      [["that", "comes", "with", "a", "five-year"]],
      "come",
      "One в единственном числе → глагол comes с окончанием -s."),
    mkBas("v16-bas33", ["относительное придаточное"],
      "How was the student film festival last night?",
      "The documentary {5} received a standing ovation.",
      [["which", "covered", "coastal", "bird", "migration"]],
      "who",
      "Для фильма (documentary) нужен which/that, не who."),
    mkBas("v16-bas34", ["относительное придаточное"],
      "Who organizes the weekly language exchange on campus?",
      "It is run by volunteers {5}.",
      [["who", "have", "recently", "studied", "abroad"]],
      "has",
      "Volunteers во множественном числе → who have recently studied (не has)."),

    // --- Пассивный залог (10) ---
    mkBas("v16-bas35", ["пассив"],
      "Why is the main bridge downtown closed to cars today?",
      "Several steel cables {5} by engineers.",
      [["are", "being", "inspected", "right", "now"]],
      "inspecting",
      "Present Continuous Passive: are + being + V3 (inspected)."),
    mkBas("v16-bas36", ["пассив"],
      "Have the final exam rooms been posted on the portal yet?",
      "Yes, the updated schedule {5} this morning.",
      [["was", "uploaded", "by", "the", "registrar"]],
      "were",
      "Schedule в единственном числе → was uploaded (не were)."),
    mkBas("v16-bas37", ["пассив"],
      "Can we still submit essays for the campus writing contest?",
      "All entries {5} Friday evening.",
      [["must", "be", "submitted", "online", "before"]],
      "submitting",
      "Пассив с модальным глаголом: must + be + V3 (submitted)."),
    mkBas("v16-bas38", ["пассив"],
      "The dining hall looks much brighter than it did last fall.",
      "The entire ceiling {5} during winter break.",
      [["was", "repainted", "and", "fitted", "with skylights"]],
      null,
      "Past Simple Passive с однородными причастиями: was repainted and fitted."),
    mkBas("v16-bas39", ["пассив"],
      "Did the courier deliver our printed concert posters?",
      "Not yet, though the boxes {5} afternoon.",
      [["should", "be", "delivered", "later", "this"]],
      "deliver",
      "После should be всегда требуется 3-я форма глагола (delivered)."),
    mkBas("v16-bas40", ["пассив"],
      "How does the library handle rare nineteenth-century maps?",
      "Every fragile map {5} drawers.",
      [["is", "stored", "flat", "in", "climate-controlled"]],
      "are",
      "Every + существительное всегда требует глагола в единственном числе (is stored)."),
    mkBas("v16-bas41", ["пассив"],
      "Are tickets still available for Saturday's botanical tour?",
      "Unfortunately, every spot {5} by yesterday noon.",
      [["had", "already", "been", "booked", "completely"]],
      "was",
      "Past Perfect Passive (до момента в прошлом by yesterday noon): had already been booked."),
    mkBas("v16-bas42", ["пассив"],
      "What happened to the broken bench near the fountain?",
      "It {5} by a brand-new cedar one.",
      [["has", "just", "been", "replaced", "today"]],
      "replacing",
      "Present Perfect Passive: has + just + been + V3 (replaced)."),
    mkBas("v16-bas43", ["пассив"],
      "When will we hear back about the summer fellowship?",
      "All applicants {5} by email next Tuesday.",
      [["will", "be", "notified", "of", "the results"]],
      "notify",
      "Future Simple Passive: will + be + V3 (notified)."),
    mkBas("v16-bas44", ["пассив"],
      "Why are those vintage violins kept inside glass cases?",
      "They {5} from sudden humidity changes.",
      [["need", "to", "be", "protected", "constantly"]],
      "protect",
      "Пассивный инфинитив после need: need to be protected."),

    // --- Условные предложения (8) ---
    mkBas("v16-bas45", ["условное"],
      "Are we still planning a picnic by the lake tomorrow?",
      "If it {5}, we will meet indoors instead.",
      [["starts", "raining", "heavily", "before", "noon"]],
      "will start",
      "First Conditional: внутри if-части НИКОГДА не ставим will — только Present Simple (starts)!"),
    mkBas("v16-bas46", ["условное"],
      "Why didn't you take the express train to the airport?",
      "If I {5}, I would have arrived earlier.",
      [["had", "left", "home", "twenty", "minutes sooner"]],
      "would leave",
      "Third Conditional (прошлое): If + had + V3, ... would have + V3."),
    mkBas("v16-bas47", ["условное"],
      "Do you think the bookstore still has used textbooks?",
      "Unless we {5}, the cheapest copies will sell out.",
      [["go", "there", "right", "after", "this class"]],
      "will go",
      "После unless (= if not) тоже нельзя ставить will — только Present Simple (go)."),
    mkBas("v16-bas48", ["условное"],
      "Would you ever live in a city without public transit?",
      "If I {5}, I would miss taking the subway.",
      [["moved", "to", "a", "car-only", "suburb"]],
      "would move",
      "Second Conditional: в части с if стоит Past Simple (moved), без would!"),
    mkBas("v16-bas49", ["условное"],
      "I am worried my suitcase might be too heavy for the flight.",
      "If you {5}, you can weigh it downstairs.",
      [["want", "to", "be", "completely", "certain"]],
      null,
      "First Conditional с модальным can: If + Present Simple (want to be), ... can + V1."),
    mkBas("v16-bas50", ["условное"],
      "Did Sarah manage to catch the last ferry back?",
      "She would have missed it if {5}.",
      [["the boat", "had", "not", "waited", "five minutes"]],
      "would not",
      "Third Conditional в обратном порядке: would have V3 + if + had (not) V3."),
    mkBas("v16-bas51", ["условное"],
      "Should I bring a jacket to the evening harbor cruise?",
      "Even if {5}, the breeze feels chilly offshore.",
      [["the", "afternoon", "stays", "warm", "and sunny"]],
      "will stay",
      "После even if для будущего времени используется Present Simple (stays), не will."),
    mkBas("v16-bas52", ["условное"],
      "How could the library make finals week less stressful?",
      "If they {5}, more students could study calmly.",
      [["kept", "the", "quiet", "wing", "open later"]],
      "keep",
      "Second Conditional (could study) требует Past Simple в if-части (kept)."),

    // --- Модальные глаголы (6) ---
    mkBas("v16-bas53", ["модальный глагол"],
      "Why isn't David answering his phone this afternoon?",
      "He {5} library basement.",
      [["might", "still", "be", "studying", "in the"]],
      "to be",
      "После модального might частица to не ставится (might still be studying)."),
    mkBas("v16-bas54", ["модальный глагол"],
      "The ground outside is completely soaked this morning.",
      "It {5} while we were asleep.",
      [["must", "have", "rained", "heavily", "overnight"]],
      "rain",
      "Логический вывод о прошлом: must + have + V3 (must have rained)."),
    mkBas("v16-bas55", ["модальный глагол"],
      "Do you want to eat dinner out or cook at home?",
      "Honestly, I {5} a simple soup tonight.",
      [["would", "rather", "stay", "in", "and make"]],
      "to stay",
      "После would rather всегда идёт чистый глагол без to (would rather stay)."),
    mkBas("v16-bas56", ["модальный глагол"],
      "I forgot to back up my slides before the laptop froze.",
      "You really {5} online earlier.",
      [["should", "have", "saved", "a backup", "copy"]],
      "save",
      "Сожаление о прошлом: should + have + V3 (should have saved)."),
    mkBas("v16-bas57", ["модальный глагол"],
      "Are we required to wear formal clothes to the reception?",
      "No, guests {5} everyday clothing.",
      [["are", "welcome", "to", "wear", "casual"]],
      null,
      "Устойчивая вежливая конструкция: be welcome to + V1."),
    mkBas("v16-bas58", ["модальный глагол"],
      "How did Maya speak French so smoothly on our trip?",
      "She {5} in Montreal during high school.",
      [["must", "have", "practiced", "every", "single day"]],
      "practice",
      "Догадка о прошлом: must have + V3 (practiced)."),

    // --- Инфинитив и герундий (6) ---
    mkBas("v16-bas59", ["инфинитив/герундий"],
      "Are you excited about the autumn hiking trip next week?",
      "Yes, I am really {5} again.",
      [["looking", "forward", "to", "seeing", "the mountains"]],
      "see",
      "Классическая ловушка ETS: look forward to + V-ing (seeing, НЕ see!)."),
    mkBas("v16-bas60", ["инфинитив/герундий"],
      "How do you stay focused while writing long essays?",
      "I avoid {5} until I finish a page.",
      [["checking", "my", "phone", "or", "email"]],
      "to check",
      "После avoid всегда используется герундий V-ing (avoid checking)."),
    mkBas("v16-bas61", ["инфинитив/герундий"],
      "What did the hotel receptionist recommend for rainy afternoons?",
      "She suggested {5} the maritime museum nearby.",
      [["visiting", "the", "new", "exhibit", "at"]],
      "to visit",
      "После suggest никогда не ставится to + V1 — только V-ing (suggested visiting)."),
    mkBas("v16-bas62", ["инфинитив/герундий"],
      "Did your roommate remember to lock the balcony door?",
      "Yes, I reminded {5} before we left.",
      [["him", "to", "close", "it", "tightly"]],
      "closing",
      "Конструкция remind somebody + to + V1 (reminded him to close)."),
    mkBas("v16-bas63", ["инфинитив/герундий"],
      "Is the historic lighthouse trail worth the uphill walk?",
      "Definitely, the ocean view is {5}.",
      [["well", "worth", "climbing", "those", "steps for"]],
      "to climb",
      "После worth всегда ставится герундий V-ing (worth climbing)."),
    mkBas("v16-bas64", ["инфинитив/герундий"],
      "Why did you decide to take the morning train instead?",
      "I wanted {5} highway traffic.",
      [["to", "avoid", "sitting", "in", "heavy"]],
      "to sit",
      "Цепочка want + to V1 + avoid + V-ing: wanted to avoid sitting.")
  ];

  /* =========================================================================
     2. +16 COMPLETE THE WORDS (C-Test ETS: 72–88 слов, ровно 10 пропусков!)
     ========================================================================= */
  const NEW_CTW = [
    { id: "v16-ctw1", title: "How Ocean Currents Shape Climate", text: "Warm ocean currents act like massive conveyor belts that move heat from the equator toward northern coastlines. In t{he} North Atla{ntic}, steady war{m} water ke{eps} many Euro{pean} harbors ice-f{ree} even dur{ing} harsh win{ter} months. Scien{tists} monitor sal{t} levels carefully because melting polar ice can gradually slow these vital currents. Even modest shifts in circulation could cool regional winters and alter rainfall patterns across western Europe for decades." },
    { id: "v16-ctw2", title: "Why Roman Concrete Lasts Centuries", text: "Ancient Roman piers built along the Mediterranean have survived pounding saltwater waves for nearly two thousand years. Mod{ern} steel-reinforced conc{rete} often cra{cks} within dec{ades} when sea{water} corrodes bur{ied} bars. Rom{an} builders mi{xed} volcanic a{sh} with li{me}, creating a mineral bond that actually strengthens as seawater seeps into tiny fractures. Materials engineers now study those ancient recipes to design longer-lasting coastal breakwaters with lower carbon emissions." },
    { id: "v16-ctw3", title: "Monarch Butterfly Migration", text: "Every autumn, millions of monarch butterflies fly thousands of kilometers from southern Canada to cool mountain forests in central Mexico. Remar{kably}, no sin{gle} butterfly ma{kes} the en{tire} round tr{ip} alive. Inst{ead}, several sum{mer} generations tra{vel} north in sta{ges}, relying o{n} an internal sun compass to locate the exact groves their ancestors used. Protecting native milkweed along roadside corridors remains essential for sustaining future migrations." },
    { id: "v16-ctw4", title: "The Role of REM Sleep", text: "During a typical eight-hour night, the human brain cycles smoothly through light rest, deep recovery, and vivid dreaming stages. Resea{rchers} find th{at} deep sl{eep} restores mu{scle} tissue a{nd} clears meta{bolic} waste, wh{ile} dreaming he{lps} organize emot{ional} memories. Ski{pping} the final two hours of sleep cuts dream time sharply and weakens creative problem-solving the next day. Consistent bedtimes therefore protect both physical health and academic focus." },
    { id: "v16-ctw5", title: "Why Coral Reefs Bleach", text: "Brightly colored coral reefs get both their vivid hues and most of their daily nutrition from microscopic algae living inside their tissues. Wh{en} ocean temper{atures} stay unusu{ally} high f{or} several we{eks}, stressed cor{als} expel th{ese} tiny part{ners} and tu{rn} chalky wh{ite}. If cooler water returns quickly, bleached reefs can recover; prolonged heat, however, causes lasting damage. Marine biologists are currently testing heat-tolerant coral strains in coastal nurseries." },
    { id: "v16-ctw6", title: "Community Rooftop Gardens", text: "Across crowded metropolitan districts, residents are turning flat unused rooftops into productive vegetable and herb gardens. Plan{ting} lightweight so{il} beds insul{ates} upper apart{ments} from sum{mer} heat a{nd} absorbs he{avy} rainwater bef{ore} it flo{ods} street dra{ins}. Neighbors also share fresh tomatoes and basil while transforming empty concrete spaces into welcoming gathering spots. Before starting a garden, building owners always verify that roof beams can support wet soil safely." },
    { id: "v16-ctw7", title: "How Stone Arches Carry Weight", text: "Before structural steel existed, architects spanned wide rivers using semicircular stone arches constructed without a drop of mortar. Ea{ch} wedge-shaped st{one} pushes out{ward} and down{ward} against i{ts} neighbors, transfe{rring} heavy ro{ad} loads saf{ely} into so{lid} foundation pi{ers}. A central keystone locks the curve tightly together so traffic weight actually increases overall stability. Many Roman and medieval bridges built on this simple principle still carry pedestrians today." },
    { id: "v16-ctw8", title: "Preserving Historic Paper Documents", text: "Libraries and archives face a constant battle to prevent nineteenth-century newspapers and letters from turning brittle and yellow. Pa{per} made fr{om} wood pu{lp} contains nat{ural} acids th{at} slowly br{eak} down pl{ant} fibers ov{er} decades. Conserv{ators} store frag{ile} volumes in cool, low-humidity vaults and digitize popular pages so readers rarely need to handle originals. High-resolution scans also allow historians worldwide to examine rare letters without traveling." },
    { id: "v16-ctw9", title: "How Glaciers Carve Valleys", text: "Although mountain glaciers appear frozen solid from a distance, their immense weight forces bottom ice layers to creep slowly downhill. As t{he} river o{f} ice adva{nces}, embedded boul{ders} scrape bed{rock} beneath i{t} like gi{ant} sandp{aper}. Ov{er} thousands o{f} years, this steady grinding widens narrow V-shaped stream canyons into broad U-shaped valleys framed by steep cliffs. Geologists can read scratches left on valley walls to reconstruct the exact path of ancient ice." },
    { id: "v16-ctw10", title: "Why Salt Marshes Protect Coasts", text: "Coastal salt marshes were once dismissed as muddy wasteland and drained for real estate development along many shorelines. Ecolog{ists} now rec{ognize} these gra{ssy} wetlands a{s} natural sto{rm} barriers th{at} soak u{p} surging ti{des} dur{ing} hurri{canes}. Dense marsh grasses also filter agricultural runoff and serve as sheltered nurseries for young fish, shrimp, and wading birds. Restoring tidal creeks often costs far less than repairing concrete seawalls after major storms." },
    { id: "v16-ctw11", title: "Early Maps and Trade Routes", text: "Centuries before aerial photography, Mediterranean sailors compiled remarkably accurate coastal charts known as portolan maps. Rat{her} than sho{wing} inland moun{tains} or bor{ders}, these parch{ment} sheets focu{sed} tightly o{n} harbor en{trances}, shallow sa{nd} bars, a{nd} compass bearings. Merchants prized them so highly that captains kept updated editions locked inside waterproof wooden chests. Today, surviving portolan charts help historians trace busy medieval shipping networks across southern Europe." },
    { id: "v16-ctw12", title: "Geothermal Heating in Iceland", text: "Sitting directly atop an active volcanic ridge gives Iceland abundant underground heat close to the surface. Mu{nicipal} utilities pu{mp} naturally hea{ted} water thr{ough} insulated pi{pes} to wa{rm} nearly ni{ne} out o{f} ten ho{mes} natio{nwide}. Surplus warm water is even circulated underneath downtown sidewalks in Reykjavik to melt winter snow without spreading corrosive road salt. Greenhouses powered by the same geothermal steam grow fresh tomatoes and cucumbers throughout dark Arctic winters." },
    { id: "v16-ctw13", title: "How Songbirds Learn Local Dialects", text: "Much like human infants acquiring regional accents, young songbirds are not born knowing their species' complete melody. Dur{ing} a crit{ical} spring win{dow}, nestlings lis{ten} closely t{o} adult tut{ors} nearby a{nd} practice soft{ly} until th{eir} notes ma{tch}. As a result, sparrows living just fifty kilometers apart often sing noticeably distinct local dialects. Ornithologists even track how these bird songs drift slowly across decades much like spoken human slang." },
    { id: "v16-ctw14", title: "Why Solar Eclipses Are Temporary", text: "A total solar eclipse occurs only because of a remarkable cosmic coincidence in sizes and distances. The Sun i{s} roughly fo{ur} hundred ti{mes} wider th{an} our Mo{on}, yet al{so} four hun{dred} times far{ther} away fr{om} our pla{net}. Because the Moon is slowly drifting outward by four centimeters each year, distant future viewers will eventually see only partial ring eclipses. Astronomers measure that tiny drift accurately by bouncing laser beams off reflectors left on the lunar surface." },
    { id: "v16-ctw15", title: "The Global Spread of Tea", text: "For over a millennium, tea leaves were harvested and brewed almost exclusively inside East Asia before ocean trade linked distant continents. Por{tuguese} and Du{tch} ships fi{rst} carried dri{ed} chests t{o} Europe i{n} the sevent{eenth} century, wh{ere} high pri{ces} made t{ea} a luxury drink. Later, fast sailing clippers cut delivery times dramatically and turned afternoon tea into an everyday custom. Each region eventually developed distinct brewing rituals, from spiced chai to iced sweet tea." },
    { id: "v16-ctw16", title: "Urban Noise and Wildlife Behavior", text: "Constant traffic rumble along major highways affects far more than the sleep quality of nearby human neighborhoods. Biolo{gists} recording fo{rest} birds ne{ar} busy ro{ads} discovered th{at} several spe{cies} sing a{t} higher pit{ches} to be he{ard} over lo{w} engine noise. Switching to quieter electric buses and planting dense roadside hedges helps restore natural soundscapes for wildlife. Even frogs near city ponds have been observed adjusting their evening calls during rush hour." }
  ];

  /* =========================================================================
     3. +6 READ IN DAILY LIFE (афиши, письма, графики — 3 вопроса)
     ========================================================================= */
  const NEW_DAILY = [
    {
      id: "v16-rd1",
      title: "Notice · Campus Recreation Locker Renewal",
      text: "RECREATION CENTER LOCKER NOTICE\nFall Semester Deadline: Friday, December 11 at 6:00 p.m.\n\nAll semester locker rentals expire on December 11. Students keeping the same locker for Spring may renew online through the Rec Portal for $15 starting December 1. Non-renewed lockers must be emptied and locks removed by 6:00 p.m. on December 11; staff will cut remaining locks on December 12 and hold items at the front desk for 30 days.",
      questions: [
        { q: "How can students keep their current locker for the Spring term?", options: ["Pay cash at the front desk on December 12", "Renew online via the Rec Portal for $15", "Leave their lock attached after finals end", "Submit a paper form to Housing Services"], ans: 1, why: "Продление происходит онлайн через Rec Portal за $15 начиная с 1 декабря." },
        { q: "What will staff do on December 12 with non-renewed lockers?", options: ["Extend the rental automatically for $15", "Donate all contents immediately to charity", "Cut remaining locks and hold items 30 days", "Transfer belongings to the main library"], ans: 2, why: "12 декабря замки срежут, а вещи будут хранить на стойке 30 дней." },
        { q: "When does online Spring renewal open?", options: ["December 1", "December 11", "December 12", "January 11"], ans: 0, why: "Продление открывается 1 декабря." }
      ]
    },
    {
      id: "v16-rd2",
      title: "Email · Campus Orchestra Audition Reschedule",
      text: "From: Prof. Laura Chen, Orchestra Director\nSubject: Updated Audition Rooms for Sunday\n\nHi everyone,\nBecause piano tuning in Recital Hall 101 will run longer than expected this Sunday, woodwind and brass auditions are shifting upstairs to Room 210. String auditions remain in Room 104 as originally scheduled. Warm-up rooms open 45 minutes before your slot—please bring two printed copies of your solo piece for the jury. Email me by Friday if your time conflicts with a lab exam.",
      questions: [
        { q: "Why were woodwind and brass auditions moved to Room 210?", options: ["Room 101 had a broken air conditioner", "Piano tuning in Room 101 will take longer", "String players requested a larger stage", "The music library closed on Sunday"], ans: 1, why: "Настройка рояля в зале 101 займёт больше времени, чем планировалось." },
        { q: "Which group stays in its original audition room?", options: ["Woodwind players", "Brass players", "String players", "Percussionists"], ans: 2, why: "Струнники (String auditions) остаются в комнате 104 по старому расписанию." },
        { q: "What should auditioning students bring for the jury?", options: ["A recording on a USB drive", "Two printed copies of their solo piece", "Their own folding music stand", "A signed note from a music tutor"], ans: 1, why: "Нужно принести две распечатанные копии сольной пьесы." }
      ]
    },
    {
      id: "v16-rd3",
      title: "Flyer · City Library Museum Pass Program",
      text: "CITY PUBLIC LIBRARY · FREE MUSEUM PASSES\n\nCardholders 16 and older may borrow one free family pass per month to the Art Museum, Botanical Gardens, or Maritime Center. Each pass admits up to two adults and two youth. Passes are reserved online up to 14 days in advance and sent as a printable or mobile barcode—no physical pickup required. Cancellations must be made at least 24 hours ahead so other residents can book the slot.",
      questions: [
        { q: "How do cardholders receive a reserved museum pass?", options: ["By picking up a plastic card at reception", "As a printable or mobile barcode online", "By regular postal mail within five days", "At the museum ticket booth on arrival"], ans: 1, why: "Пропуск приходит в виде штрих-кода (на телефон или для печати), забирать физически не нужно." },
        { q: "How many free passes can one cardholder borrow each month?", options: ["One pass per month", "Two passes per month", "Four passes per month", "Unlimited passes on weekdays"], ans: 0, why: "Ограничение — один бесплатный пропуск в месяц." },
        { q: "Why should unused passes be canceled at least 24 hours early?", options: ["To avoid a $10 late return fine", "So other residents can reserve the slot", "To receive a bonus pass next month", "Because barcodes expire automatically"], ans: 1, why: "Чтобы другие жители могли забронировать освободившееся окно." }
      ]
    },
    {
      id: "v16-rd4",
      title: "Notice · Dining Hall Allergy-Free Station",
      text: "COMMONS DINING SERVICES · NEW SIMPLE ZONE\n\nStarting Monday, West Commons will open the Simple Zone—a dedicated pantry free of peanuts, tree nuts, gluten, and shellfish. Students with documented food allergies may request free keycard access at the Dining Office (Room 112) Monday through Friday, 9:00 a.m.–4:00 p.m. To prevent cross-contact, guests are asked not to bring outside dishes or unwashed utensils into the station.",
      questions: [
        { q: "How do eligible students gain access to the Simple Zone?", options: ["By paying an extra $25 meal fee", "By requesting keycard access in Room 112", "By showing a doctor's note to cashiers", "By reserving lunch tables a day ahead"], ans: 1, why: "Нужно бесплатно активировать доступ по ключ-карте в офисе Dining Office (Room 112)." },
        { q: "Why are outside dishes prohibited inside the Simple Zone?", options: ["Space on the counter is very limited", "To prevent allergen cross-contact", "Only compostable plates are allowed", "Staff do not wash personal containers"], ans: 1, why: "Чтобы избежать перекрёстного контакта с аллергенами (cross-contact)." },
        { q: "When is the Dining Office open for access requests?", options: ["Daily from 8:00 a.m. to 8:00 p.m.", "Weekdays from 9:00 a.m. to 4:00 p.m.", "Saturdays only from 10:00 a.m. to noon", "Monday evenings after dinner"], ans: 1, why: "С понедельника по пятницу с 9:00 до 16:00." }
      ]
    },
    {
      id: "v16-rd5",
      title: "Schedule · Intercity Express Bus Holiday Service",
      text: "VALLEY EXPRESS BUS · WINTER HOLIDAY SERVICE\n• Dec 24 & Dec 31: Regular weekday departures until 6:00 p.m.; evening trips after 6:00 p.m. canceled.\n• Dec 25 & Jan 1: Sunday schedule (buses every 90 minutes, 8:30 a.m.–7:00 p.m.).\n• Baggage: One suitcase under the bus plus one carry-on free; extra bags $5.\n\nAdvance seat reservations are strongly advised for Dec 23 and Jan 3, when campus return traffic peaks.",
      questions: [
        { q: "What changes on December 24 and December 31?", options: ["No buses operate at all", "Evening departures after 6:00 p.m. are canceled", "Buses run every 90 minutes all morning", "Carry-on bags cost an extra five dollars"], ans: 1, why: "Обычное расписание действует до 18:00, вечерние рейсы после 18:00 отменены." },
        { q: "How frequently do buses run on January 1?", options: ["Every 30 minutes", "Every 60 minutes", "Every 90 minutes", "Only twice a day"], ans: 2, why: "1 января действует воскресный график — каждые 90 минут." },
        { q: "Why are advance reservations recommended for January 3?", options: ["Ticket booths close for inventory", "Student return traffic reaches a peak", "Drivers check winter passes only online", "Half of the bus fleet is under repair"], ans: 1, why: "Пик возвращения студентов на кампус (campus return traffic peaks)." }
      ]
    },
    {
      id: "v16-rd6",
      title: "Email · Peer Tutoring Sign-Up Confirmation",
      text: "From: Academic Success Center\nSubject: Your Weekly Calculus Study Partner\n\nHello,\nYou have been matched with senior tutor Maya Alvarez for weekly 50-minute Calculus I sessions on Tuesdays at 3:00 p.m. in Library Study Room 3B. Your first session begins next Tuesday, October 6. Please bring lecture notes and two homework problems you found tricky. If you need to reschedule, notify Maya at least 12 hours ahead; two unexcused absences pause automatic weekly bookings.",
      questions: [
        { q: "What should the student bring to Tuesday's tutoring session?", options: ["A printed syllabus and blank quiz paper", "Lecture notes and two challenging problems", "A signed permission form from the professor", "A graphing calculator rented from Room 3B"], ans: 1, why: "Нужно принести конспект лекций и две сложные задачи из домашки." },
        { q: "How far in advance must a student give notice to reschedule?", options: ["At least 2 hours", "At least 12 hours", "At least 48 hours", "One full week"], ans: 1, why: "Нужно предупредить минимум за 12 часов." },
        { q: "What happens after two unexcused missed sessions?", options: ["The student pays a $20 administrative fee", "Automatic weekly bookings are paused", "Tutoring moves to an online video group", "The student is reassigned to Friday morning"], ans: 1, why: "После двух пропусков без предупреждения автоматическая еженедельная бронь приостанавливается." }
      ]
    }
  ];

  /* =========================================================================
     4. +12 LISTENING · ACADEMIC TALKS (голоса US/UK/CA/AU, 3 сбаланс. вопроса)
     ========================================================================= */
  const NEW_TALKS = [
    {
      id: "v16-lt1",
      title: "Why Ancient Aqueducts Used Gentle Slopes",
      voice: "en-US-ChristopherNeural",
      script: "When tourists see towering Roman stone aqueducts crossing deep valleys, they often assume the entire water channel ran high above ground. In reality, more than eighty percent of a typical aqueduct was buried inside covered stone trenches to protect drinking water from summer heat and contamination. The toughest engineering challenge was keeping a remarkably gentle downward slope—sometimes dropping just twenty centimeters per kilometer. If the slope became too steep, rushing water eroded the mortar lining within a few seasons; if it flattened out too much, stagnant water grew algae and deposited heavy mineral crust. Using simple wooden water levels, Roman surveyors maintained that precise gradient across fifty kilometers of hilly terrain.",
      questions: [
        { q: "Where did most of a typical Roman aqueduct actually run?", options: ["High across tall stone bridges over valleys", "Inside covered underground stone trenches", "Through hollow wooden pipes along trade roads", "Down steep natural mountain river channels"], ans: 1, why: "Более 80% канала шло под землёй в закрытых каменных траншеях от жары и загрязнений." },
        { q: "What problem occurred if an aqueduct slope was too steep?", options: ["Mineral crust quickly sealed off the pipes", "Algae multiplied in slow standing water", "Fast water eroded the mortar lining", "Surveyors could not measure total length"], ans: 2, why: "Слишком быстрая вода за несколько сезонов размывала раствор на стенках." },
        { q: "What happened if the gradient became too flat?", options: ["Water froze solid during mild autumns", "Stagnant water built up algae and crust", "Underground stone arches collapsed inward", "Water leaked upward through valley floors"], ans: 1, why: "Застоявшаяся вода цвела водорослями и зарастала минеральным осадком." }
      ]
    },
    {
      id: "v16-lt2",
      title: "How Octopus Skin Changes Color Instantly",
      voice: "en-GB-SoniaNeural",
      script: "An octopus gliding across a coral reef can match speckled sand, dark kelp, or bright rock in less than a second. Surprisingly, marine biologists discovered that octopuses are actually color-blind in their eyes—yet they still produce stunningly accurate camouflage. The secret lies in thousands of tiny elastic pigment sacs called chromatophores embedded just beneath the skin. Tiny muscles tug each sac wide open to flash red, yellow, or brown, or relax it to a pinpoint dot. Beneath those sacs sit reflective cells that bounce ambient blue and green seawater light back out. Recent experiments even found light-sensitive proteins inside the skin itself, allowing an octopus's arms to sense brightness changes directly without waiting for instructions from the brain.",
      questions: [
        { q: "What surprising fact about octopus vision does the speaker mention?", options: ["Octopuses cannot focus clearly underwater", "Octopuses are color-blind in their eyes", "Octopuses see best in total midnight darkness", "Octopuses have light sensors only near their beaks"], ans: 1, why: "Учёные обнаружили, что глаза осьминогов не различают цвета, несмотря на идеальный камуфляж." },
        { q: "How do chromatophores change the skin's appearance?", options: ["By releasing colored ink into nearby water", "Tiny muscles stretch or shrink pigment sacs", "Reflective scales rotate toward bright sunlight", "Blood flow warms and cools outer skin layers"], ans: 1, why: "Крошечные мышцы растягивают или сжимают эластичные пигментные мешочки (хроматофоры)." },
        { q: "What did recent experiments discover inside octopus skin?", options: ["Extra chemical sensors that taste coral", "Light-sensitive proteins that detect brightness", "Hollow air pockets used for silent floating", "Thick wax coatings that block cold currents"], ans: 1, why: "В самой коже нашли светочувствительные белки, реагирующие на освещённость без мозга." }
      ]
    },
    {
      id: "v16-lt3",
      title: "The Economics of the Anchoring Effect",
      voice: "en-US-AriaNeural",
      script: "Imagine walking into a coat store and seeing a wool jacket priced at six hundred dollars right beside the entrance. You have no intention of spending that much, yet ten minutes later a two-hundred-dollar jacket on the next rack suddenly feels like an amazing bargain. Behavioral economists call this mental shortcut the anchoring effect. Once our mind absorbs an initial number—even an arbitrary or extreme one—we unconsciously judge every following price relative to that starting anchor rather than its true underlying value. Real estate agents, restaurant menus, and online subscription pages all rely on anchoring: placing one premium luxury option at the top makes the middle tier appear far more reasonable to buyers.",
      questions: [
        { q: "Why does the speaker mention a six-hundred-dollar coat by the store entrance?", options: ["To show that winter wool prices are rising", "To illustrate how an initial number skews judgment", "To argue that small shops overcharge tourists", "To explain why shoppers prefer online stores"], ans: 1, why: "Первая высокая цена служит «якорем», на фоне которого куртка за $200 кажется выгодной." },
        { q: "What is the core mechanism of the anchoring effect?", options: ["People judge later numbers against a first reference", "Buyers compare prices across five different websites", "Shoppers ignore numbers printed in small gray font", "Consumers always select the most expensive brand"], ans: 0, why: "Мозг подсознательно оценивает все следующие числа относительно первого увиденного якоря." },
        { q: "How do subscription pages commonly apply this principle?", options: ["By hiding annual prices until final checkout", "By placing a pricey top tier above the middle plan", "By offering identical discounts every single Friday", "By limiting shoppers to only two basic packages"], ans: 1, why: "Дорогой премиум-тариф сверху делает средний тариф визуально намного более разумным." }
      ]
    },
    {
      id: "v16-lt4",
      title: "Why Tree Rings Reveal Past Droughts",
      voice: "en-CA-LiamNeural",
      script: "Every spring and summer, trees in temperate climates add a fresh layer of woody growth just beneath their bark, forming concentric rings visible when a trunk is cut—or sampled safely with a thin hollow drill. Because tree growth responds directly to moisture and warmth, wide rings generally record wet, favorable growing seasons, while razor-thin rings mark severe droughts or unusually cold summers. Dendrochronologists overlap ring patterns from living ancient pines with beams preserved inside historic farmhouses and archaeological sites. By matching shared sequences of thick and thin years like barcodes, scientists have extended continuous regional rainfall records back more than eight thousand years—far earlier than any written weather diary.",
      questions: [
        { q: "What does a very narrow tree ring typically indicate?", options: ["A warm spring with heavy afternoon rain", "A period of severe drought or cold summer", "Damage caused by borrowing a core sample", "Rapid soil fertilization by nearby rivers"], ans: 1, why: "Тонкие кольца фиксируют сильную засуху или необычно холодное лето." },
        { q: "How do researchers extend climate records beyond living trees?", options: ["By measuring leaf sizes pressed in museums", "By matching ring patterns with old wooden beams", "By comparing modern weather maps with paintings", "By planting new pine seeds in ancient dry lakes"], ans: 1, why: "Учёные стыкуют «штрих-коды» колец живых сосен со старыми балками из исторических зданий." },
        { q: "How do scientists study rings in living trees without cutting them down?", options: ["By scanning trunks with handheld X-ray lamps", "By taking a thin sample with a hollow drill", "By peeling back one vertical strip of bark", "By counting major branches from ground level"], ans: 1, why: "Образец берут безопасно тонким полым буром (thin hollow drill)." }
      ]
    },
    {
      id: "v16-lt5",
      title: "How Concert Halls Shape Acoustics",
      voice: "en-GB-RyanNeural",
      script: "Have you ever wondered why an orchestra sounds warm and enveloping in one concert hall yet harsh or muddy in another? Acoustic engineers focus heavily on a property called reverberation time—the brief interval it takes for a sound wave to bounce off walls and fade away. For solo lectures or spoken theater, a short reverberation under one second keeps every syllable crisp. Symphonic music, however, thrives around two seconds, allowing string notes to blend smoothly in the air. Interestingly, traditional shoebox-shaped halls with ornate balconies often outperform sleek fan-shaped arenas: narrow parallel side walls bounce early reflections straight into listeners' ears from left and right, creating a rich sense of spaciousness.",
      questions: [
        { q: "What reverberation time works best for spoken lectures?", options: ["Roughly three full seconds of gentle echo", "Less than one second so words stay crisp", "Exactly two seconds for warm vocal blending", "Zero reflection using completely open roofs"], ans: 1, why: "Для речи нужна короткая реверберация (менее 1 секунды), чтобы слоги оставались чёткими." },
        { q: "Why do narrow shoebox-shaped halls often sound richer for orchestras?", options: ["Smooth ceilings block high violin frequencies", "Parallel side walls send early lateral reflections", "Wooden floors vibrate faster than stone stages", "Fewer seats absorb sound near the entrance"], ans: 1, why: "Параллельные боковые стены дают ранние боковые отражения и ощущение объёма." },
        { q: "What is reverberation time?", options: ["The delay before sound reaches the back row", "How long a sound takes to bounce and fade", "The time musicians need to tune instruments", "The volume difference between brass and strings"], ans: 1, why: "Это короткий интервал, за который звуковая волна отражается от стен и затухает." }
      ]
    },
    {
      id: "v16-lt6",
      title: "How Mycorrhizal Fungi Help Forests Share Nutrients",
      voice: "en-AU-NatashaNeural",
      script: "Walk through a quiet pine forest and each tree seems to stand as an independent competitor for sunlight and soil water. Beneath the fallen needles, however, forest ecologists have mapped vast underground networks of hair-thin fungal threads called mycorrhizae that wrap around tree roots. This partnership benefits both sides: fungi cannot make their own sugars from sunlight, so trees feed them up to a third of their photosynthetic carbon. In return, microscopic fungal filaments explore tiny soil pores that coarse tree roots cannot reach, delivering scarce phosphorus and nitrogen back to the tree. Even more remarkably, isotope tracing shows that carbon can flow through shared fungal links from sunlit mature trees toward shaded saplings struggling on the dark forest floor.",
      questions: [
        { q: "What do trees supply to mycorrhizal fungi?", options: ["Phosphorus absorbed from deep bedrock cracks", "Sugars produced through photosynthesis", "Rainwater stored inside outer trunk bark", "Nitrogen filtered directly from forest air"], ans: 1, why: "Грибы не фотосинтезируют, поэтому деревья отдают им часть выработанных сахаров/углерода." },
        { q: "Why are fungi better than tree roots at gathering soil minerals?", options: ["Fungal threads penetrate tiny pores roots miss", "Fungi grow exclusively during snowy winters", "Tree roots reject phosphorus during dry months", "Fungi convert fallen needles directly into water"], ans: 0, why: "Тончайшие нити грибницы проникают в микропоры почвы, недоступные толстым корням." },
        { q: "What did isotope tracing reveal about mature trees and saplings?", options: ["Old trees block saplings from all underground water", "Carbon can move from sunlit trees to shaded saplings", "Saplings supply fungi with twice as much sugar", "Fungal networks break apart once autumn arrives"], ans: 1, why: "Углерод способен перетекать по грибным связям от освещённых взрослых деревьев к затенённым саженцам." }
      ]
    },
    {
      id: "v16-lt7",
      title: "Why Airports Put Shops After Security",
      voice: "en-US-JennyNeural",
      script: "Anyone passing through a modern international airport notices an intriguing layout: immediately beyond the security screening lanes, walkways often curve gently through brightly lit duty-free shops and cafés before reaching the boarding gates. Airport planners call this strategy the 'golden hour' design. Research on traveler psychology shows that passengers feel highest stress while checking bags and waiting in security queues; during that anxious phase, they barely notice storefronts at all. The moment they clear security and see their gate number on the monitor, stress drops sharply—creating roughly forty to sixty relaxed minutes when travelers are far more willing to browse books, grab coffee, or buy gifts. Curving the corridor slightly also keeps distant shops continuously in view.",
      questions: [
        { q: "Why do passengers rarely shop before going through airport security?", options: ["Stores outside security charge double taxes", "Stress during check-in and queues distracts them", "Baggage carts cannot fit inside terminal cafés", "Airlines prohibit carrying snacks past screening"], ans: 1, why: "До досмотра пассажиры испытывают стресс в очередях и почти не замечают витрины." },
        { q: "What does the term 'golden hour' refer to in airport planning?", options: ["The first morning hour when cheap flights board", "The relaxed wait after clearing security checks", "A late-evening discount window at duty-free shops", "The sixty minutes required to unload luggage"], ans: 1, why: "Это спокойные 40–60 минут после прохождения досмотра, когда стресс падает." },
        { q: "Why do planners curve main passenger corridors slightly?", options: ["To slow down rolling luggage carts safely", "To keep upcoming storefronts continuously visible", "To reduce loud engine noise from the runway", "To shorten the walk to international gates"], ans: 1, why: "Плавный изгиб коридора постоянно держит витрины магазинов в поле зрения идущих." }
      ]
    },
    {
      id: "v16-lt8",
      title: "How Peat Bogs Preserve Ancient Artifacts",
      voice: "en-GB-SoniaNeural",
      script: "Most wooden tools, woven wool cloaks, and leather shoes from two thousand years ago decayed into dust long before archaeologists could study them. Yet across northern Europe, waterlogged peat bogs have yielded intact Iron Age boats, carved bowls, and finely stitched boots that look only decades old. Three natural conditions work together inside a bog to halt decay. First, thick layers of stagnant water seal out oxygen, starving the aerobic bacteria and fungi that normally break down organic fibers. Second, decaying sphagnum moss releases mild organic acids that create a natural pickling environment. Finally, cool northern ground temperatures slow chemical reactions to a crawl—turning bogs into accidental time capsules of everyday ancient life.",
      questions: [
        { q: "Why are organic objects rarely found intact at ordinary archaeological sites?", options: ["Ancient builders recycled all wooden furniture", "Bacteria and fungi normally break them down", "Heavy winter plows crushed shallow pottery layers", "Dry desert sand dissolves wool within weeks"], ans: 1, why: "В обычной почве аэробные бактерии и грибы быстро разлагают дерево, кожу и ткань." },
        { q: "How does stagnant bog water help preserve ancient leather and wood?", options: ["By sealing out oxygen needed for decay", "By freezing artifacts solid twelve months a year", "By coating objects in hard volcanic mineral salt", "By washing away acidic leaves each spring"], ans: 0, why: "Толстый слой стоячей воды перекрывает доступ кислорода к бактериям разложения." },
        { q: "What role does sphagnum moss play inside a peat bog?", options: ["It traps warm summer sunlight near the bottom", "It releases mild acids that act like a pickle", "It absorbs excess rain so the ground stays dry", "It strengthens fragile wooden planks with roots"], ans: 1, why: "Разлагающийся сфагнум выделяет слабые кислоты, создавая естественную консервирующую среду." }
      ]
    },
    {
      id: "v16-lt9",
      title: "The Paradox of Choice in Everyday Decisions",
      voice: "en-US-GuyNeural",
      script: "Most consumers assume that having thirty varieties of jam or fifty streaming shows to choose from is always better than having six. Yet a famous supermarket experiment challenged that assumption. On one weekend, shoppers encountered a tasting table displaying twenty-four jam flavors; on another weekend, the table offered only six. Although more passersby stopped to look at the large display, ten times as many shoppers actually purchased a jar from the smaller six-flavor table! Psychologists call this the paradox of choice: when options multiply past a comfortable threshold, people worry about making the wrong selection, feel mental fatigue comparing tiny differences, and often walk away buying nothing—or feel less satisfied afterward with whichever item they picked.",
      questions: [
        { q: "What happened at the tasting table with twenty-four jam flavors?", options: ["It attracted fewer browsers than the small display", "More people stopped, but far fewer bought jam", "Shoppers spent three times more money overall", "Store staff ran out of tasting spoons quickly"], ans: 1, why: "Большая витрина привлекала больше взглядов, но покупок было в 10 раз меньше, чем у 6 вкусов." },
        { q: "Why can too many options reduce customer satisfaction?", options: ["Stores raise prices whenever selection expands", "People feel decision fatigue and regret doubts", "Smaller brands hide ingredients on tiny labels", "Shoppers forget which flavors they tasted first"], ans: 1, why: "Возникает умственная усталость и сомнения, не прогадал ли с выбором." },
        { q: "What general conclusion does the speaker draw from the experiment?", options: ["Retailers should offer only one flavor per item", "Beyond a point, extra choices can hinder decisions", "Supermarket samples rarely influence real sales", "Online stores avoid choice overload completely"], ans: 1, why: "После определённого порога избыток вариантов мешает принять решение." }
      ]
    },
    {
      id: "v16-lt10",
      title: "Why High-Altitude Bakeries Adjust Recipes",
      voice: "en-CA-LiamNeural",
      script: "If you bake a chocolate cake using a sea-level recipe in a mountain town like Denver—more than sixteen hundred meters above sea level—you may pull a collapsed, dry loaf out of the oven. The culprit is lower atmospheric pressure. With less air weight pressing down on the batter, gas bubbles from baking powder expand far faster, causing the cake to rise rapidly before its flour and egg structure has finished setting; once bubbles burst, the center sinks flat. At the same time, water boils at a lower temperature in the mountains and evaporates more quickly, drying out the crumb. Experienced mountain bakers counter both effects by trimming baking powder slightly, raising oven heat a bit to set structure sooner, and adding a couple of extra tablespoons of liquid.",
      questions: [
        { q: "Why do cakes often collapse when baked at high altitude with sea-level recipes?", options: ["Mountain ovens heat unevenly near the door", "Gas bubbles expand before the structure sets", "Cold mountain air chills melted butter quickly", "Local wheat flour contains too little protein"], ans: 1, why: "Из-за низкого давления пузырьки газа раздуваются раньше, чем тесто успевает схватиться." },
        { q: "How does lower air pressure affect moisture during baking?", options: ["Water boils at a lower temperature and dries faster", "Steam stays trapped inside causing soggy crusts", "Liquid ingredients freeze slowly inside mixers", "Sugar crystals fail to dissolve in warm milk"], ans: 0, why: "Вода кипит при более низкой температуре и быстрее испаряется, пересушивая выпечку." },
        { q: "Which adjustment do mountain bakers make to prevent drying and collapse?", options: ["Double the baking powder and cool the oven", "Use less leavening and add a little extra liquid", "Bake for twice as long at a very low heat", "Replace all eggs with melted vegetable oil"], ans: 1, why: "Уменьшают разрыхлитель, чуть повышают температуру духовки и добавляют пару ложек жидкости." }
      ]
    },
    {
      id: "v16-lt11",
      title: "How Bioluminescence Works in Deep-Sea Fish",
      voice: "en-US-ChristopherNeural",
      script: "Below two hundred meters in the open ocean, sunlight fades into permanent twilight, yet nearly three-quarters of deep-sea animals manufacture their own cool blue-green light—a chemical reaction known as bioluminescence. Unlike an incandescent bulb, which wastes most of its energy as heat, a biological reaction between a light-emitting molecule and an enzyme converts almost all energy cleanly into visible glow. Deep-sea creatures use this living light in surprisingly clever ways. Some predators dangle glowing lures to attract curious prey, while hatchetfish line their undersides with faint lights tuned to match the dim glow filtering down from above—erasing their dark silhouette so hunters swimming underneath cannot spot them.",
      questions: [
        { q: "How does bioluminescence differ from an incandescent lightbulb?", options: ["It produces blue light only in warm shallows", "It converts energy to light with almost no heat", "It requires sunlight stored during midday hours", "It glows brightly for only a few seconds once"], ans: 1, why: "Биолюминесценция почти не тратит энергию на тепло — это «холодный» свет." },
        { q: "How do hatchetfish use faint lights along their undersides?", options: ["To guide schools toward underwater volcanoes", "To erase their shadow from predators below", "To stun fast-swimming squid with bright flashes", "To locate sunken driftwood on the seafloor"], ans: 1, why: "Подсветка брюшка маскирует их тёмный силуэт от хищников, смотрящих снизу вверх." },
        { q: "Roughly what share of deep-sea animals produce their own light?", options: ["About ten percent", "Roughly one quarter", "Nearly three quarters", "Only rare shark species"], ans: 2, why: "Почти три четверти (nearly three-quarters) глубоководных животных." }
      ]
    },
    {
      id: "v16-lt12",
      title: "Why Roundabouts Cut Intersection Accidents",
      voice: "en-AU-NatashaNeural",
      script: "Drivers encountering a modern circular roundabout for the first time sometimes feel nervous about merging without a traffic light. Yet transportation studies across Europe and North America consistently report that converting a four-way signalized intersection into a roundabout cuts fatal and serious-injury crashes by more than seventy percent. Two geometric factors explain the drop. First, the curved entry forces every car to slow to roughly twenty-five kilometers per hour, giving drivers extra time to react. Second, eliminating left turns across oncoming traffic removes high-speed head-on and T-bone collisions—the deadliest types of intersection crashes. Roundabouts also save electricity and keep traffic moving smoothly during power outages, although engineers must design clear crosswalks slightly back from the circle so pedestrians can cross safely.",
      questions: [
        { q: "Why do roundabouts drastically reduce severe crashes?", options: ["Traffic lights inside them cycle twice as fast", "Slower entry speeds and no high-speed cross turns", "Heavy trucks are banned from circular streets", "Drivers must come to a full five-second stop"], ans: 1, why: "Изогнутый въезд снижает скорость до ~25 км/ч и убирает опасные встречные и боковые столкновения." },
        { q: "What operational advantage do roundabouts have over traffic signals?", options: ["They require half as much paving asphalt", "They keep functioning during power outages", "They allow highway speeds through town centers", "They never need painted white lane markings"], ans: 1, why: "Кольцо не зависит от электричества и спокойно работает при отключении света." },
        { q: "What design detail do engineers include for pedestrians?", options: ["Elevated steel bridges over every single lane", "Crosswalks set slightly back from the circle", "Flashing red sirens mounted on central trees", "Underground tunnels beneath each entry road"], ans: 1, why: "Пешеходные переходы отодвигают чуть назад от самого кольца для безопасности." }
      ]
    }
  ];

  /* =========================================================================
     5. +10 LISTENING · ANNOUNCEMENTS («Было → Стало», даты/места/правила)
     ========================================================================= */
  const NEW_ANN = [
    {
      id: "v16-la1",
      title: "Library Printer Maintenance Notice",
      voice: "en-US-JennyNeural",
      script: "Attention library visitors. The color printers on the first floor will be offline tomorrow morning from 8:00 to 11:30 for software upgrades. Black-and-white printers on the second floor will stay open as usual, and students who need color copies before noon can use the Student Union Copy Desk with their campus printing balance at no extra fee.",
      questions: [
        { q: "Which printers will be unavailable tomorrow morning?", options: ["Second-floor black-and-white units", "First-floor color printers", "Student Union copy machines", "Third-floor poster plotters"], ans: 1, why: "С 8:00 до 11:30 обновляют цветные принтеры на первом этаже." },
        { q: "Where can students print in color before noon tomorrow?", options: ["On the second floor of the library", "At the Student Union Copy Desk", "In the Residence Hall lobby", "Only after 1:00 p.m."], ans: 1, why: "В Student Union Copy Desk по обычному кампусному балансу без доплаты." }
      ]
    },
    {
      id: "v16-la2",
      title: "History Lecture Room Relocation",
      voice: "en-GB-RyanNeural",
      script: "Quick update for students enrolled in Modern European History 202. Because heating pipes in Auditorium B are being repaired today, our 2:00 p.m. lecture will meet in Humanities Hall, Room 315 instead. Please bring your syllabus, as Professor Grant will hand out midterm review guides during the last ten minutes of class.",
      questions: [
        { q: "Why was today's History 202 lecture moved?", options: ["Another department booked Auditorium B", "Heating pipes in Auditorium B are under repair", "Room 315 has better video screens", "Attendance dropped below thirty students"], ans: 1, why: "В Auditorium B ремонтируют трубы отопления." },
        { q: "What will Professor Grant distribute at the end of class?", options: ["Graded essays from last week", "Midterm review guides", "Sign-up sheets for museum trips", "New course textbooks"], ans: 1, why: "В последние 10 минут раздадут материалы для подготовки к midterm." }
      ]
    },
    {
      id: "v16-la3",
      title: "Campus Farmers Market Opening Day",
      voice: "en-US-AriaNeural",
      script: "The spring Campus Farmers Market returns this Thursday from 11:00 a.m. to 3:00 p.m. on the North Quad. Local growers will sell fresh berries, honey, bread, and potted herbs. Please note that while most stands accept debit cards, two small orchard stands are cash-only—an ATM is located just inside the Dining Commons entrance.",
      questions: [
        { q: "When and where does the Farmers Market take place?", options: ["Fridays on the South Lawn", "Thursdays on the North Quad", "Saturdays inside Dining Commons", "Wednesdays by the Bookstore"], ans: 1, why: "В четверг с 11:00 до 15:00 на North Quad." },
        { q: "Why does the speaker mention an ATM inside Dining Commons?", options: ["The market charges a cash entry fee", "Two small orchard stands take cash only", "Card readers broke across campus today", "Reusable bags cost two dollars in coins"], ans: 1, why: "Два небольших стенда с фруктами принимают только наличные." }
      ]
    },
    {
      id: "v16-la4",
      title: "Swimming Pool Early Closure",
      voice: "en-CA-LiamNeural",
      script: "Please note a schedule adjustment at the Campus Aquatics Center. This Friday, the main lap pool will close two hours early at 6:00 p.m. so staff can set up lane timers for Saturday's collegiate swim meet. The weight room and indoor running track upstairs will remain open until their regular 10:00 p.m. closing time.",
      questions: [
        { q: "Why is the lap pool closing at 6:00 p.m. on Friday?", options: ["Lifeguards have a mandatory meeting", "Staff are setting up timers for a swim meet", "Water temperature filters need cleaning", "The building closes early for a holiday"], ans: 1, why: "Персонал устанавливает таймеры дорожек для субботних соревнований." },
        { q: "Which facilities stay open until 10:00 p.m. on Friday?", options: ["The lap pool and diving well", "The weight room and indoor track", "Only the ground-floor locker rooms", "None of the sports facilities"], ans: 1, why: "Тренажёрный зал и беговая дорожка наверху работают как обычно до 22:00." }
      ]
    },
    {
      id: "v16-la5",
      title: "Student ID Card Photo Update",
      voice: "en-US-GuyNeural",
      script: "Reminder to all graduating seniors and transfer students whose campus ID cards expire in May: you can upload a fresh headshot through the Campus Card portal starting today instead of waiting in line at the Registrar's Office. Approved cards will be ready for pickup three business days later—just bring your old card to swap it at no cost.",
      questions: [
        { q: "How can students avoid waiting in line to renew their ID?", options: ["Mail a printed photo to Housing", "Upload a headshot on the Campus Card portal", "Visit the office before 7:00 a.m.", "Ask their academic advisor to submit it"], ans: 1, why: "Можно загрузить фото онлайн через Campus Card portal." },
        { q: "What must students bring when picking up the new card?", options: ["Ten dollars for a renewal fee", "Their old campus ID card", "Two printed passport photos", "A copy of their class schedule"], ans: 1, why: "Нужно принести старую карту, чтобы бесплатно обменять её." }
      ]
    },
    {
      id: "v16-la6",
      title: "Evening Shuttle Extra Stop Added",
      voice: "en-AU-NatashaNeural",
      script: "Starting Monday, the Evening Safe-Ride Shuttle is adding a new stop directly outside the East Wing Music Building at fifteen and forty-five minutes past every hour from 7:00 p.m. until midnight. Students do not need to book ahead—simply show your student ID to the driver when boarding.",
      questions: [
        { q: "How often will the Evening Shuttle stop at the Music Building?", options: ["Every fifteen minutes", "Every thirty minutes", "Once every hour", "Only upon phone request"], ans: 1, why: "В :15 и :45 каждого часа = каждые 30 минут." },
        { q: "What is required to ride the Evening Shuttle?", options: ["An advance online seat booking", "Showing a valid student ID", "A two-dollar transit token", "A music department pass"], ans: 1, why: "Бронь не нужна — достаточно показать студенческий ID водителю." }
      ]
    },
    {
      id: "v16-la7",
      title: "Career Center Resume Review Drop-In",
      voice: "en-GB-SoniaNeural",
      script: "Preparing for next week's Summer Internship Fair? The Career Center is hosting quick fifteen-minute resume reviews this Wednesday from 1:00 to 4:30 p.m. in the Student Center Atrium. No appointment is needed, though please bring a printed copy so advisors can mark edits directly in pen.",
      questions: [
        { q: "Why should students bring a printed copy of their resume?", options: ["Advisors keep a copy for employers", "Advisors can mark edits in pen", "Laptops are prohibited in the Atrium", "Printers nearby are out of paper"], ans: 1, why: "Чтобы консультанты могли сразу делать правки ручкой на листе." },
        { q: "How long does each drop-in resume review last?", options: ["Ten minutes", "Fifteen minutes", "Thirty minutes", "Forty-five minutes"], ans: 1, why: "Быстрый разбор длится 15 минут." }
      ]
    },
    {
      id: "v16-la8",
      title: "Dormitory Fire Drill Announcement",
      voice: "en-US-ChristopherNeural",
      script: "Attention Cedar Hall residents. Campus Safety will conduct a brief, scheduled fire alarm drill tomorrow morning at 10:15 a.m. When the alarm sounds, please leave your room promptly using the stairs—never the elevator—and assemble on the East Lawn until staff give the all-clear, which usually takes about ten minutes.",
      questions: [
        { q: "Where should Cedar Hall residents gather during the drill?", options: ["Inside the main entrance lobby", "On the East Lawn", "Across Oak Avenue by the library", "In the basement laundry lounge"], ans: 1, why: "Нужно собраться на East Lawn до отбоя." },
        { q: "What are residents specifically instructed NOT to use?", options: ["The front glass doors", "The building elevator", "The east stairwell", "Their room keycards"], ans: 1, why: "Спускаться только по лестнице, ни в коем случае не на лифте." }
      ]
    },
    {
      id: "v16-la9",
      title: "Book Club Meeting Moved to Café",
      voice: "en-US-JennyNeural",
      script: "Heads-up for members of the Campus Book Club: because the library's second-floor lounge is hosting a faculty reception tonight, our 6:30 p.m. discussion of this month's novel has moved across the plaza to Maple Leaf Café. We reserved the back patio table, and everyone gets ten percent off hot drinks with a student card.",
      questions: [
        { q: "Why did the Book Club move its meeting tonight?", options: ["The library closed early for repairs", "A faculty reception is using the lounge", "The café invited the club for free cake", "Too many new members signed up"], ans: 1, why: "В лаунже на 2-м этаже библиотеки сегодня проходит приём для преподавателей." },
        { q: "What perk is offered to students at Maple Leaf Café?", options: ["Free pastries for club members", "Ten percent off hot drinks", "A free copy of next month's book", "Reserved parking behind the plaza"], ans: 1, why: "Скидка 10% на горячие напитки по студенческому билету." }
      ]
    },
    {
      id: "v16-la10",
      title: "Study Abroad Scholarship Deadline Reminder",
      voice: "en-US-AriaNeural",
      script: "Final reminder from the Global Education Office: applications for Fall Study Abroad Travel Grants close this Friday at 5:00 p.m. sharp. Your faculty recommendation letter may arrive up to three days later, but your personal essay and budget sheet must be uploaded by Friday's deadline to remain eligible.",
      questions: [
        { q: "Which document may be submitted up to three days after Friday?", options: ["The personal essay", "The faculty recommendation letter", "The travel budget sheet", "The passport scan"], ans: 1, why: "Рекомендательное письмо преподавателя может прийти на 3 дня позже." },
        { q: "What must be uploaded by Friday at 5:00 p.m.?", options: ["Only the online registration name", "The personal essay and budget sheet", "Flight receipts and hotel bookings", "Two academic transcripts"], ans: 1, why: "Личное эссе и таблица бюджета обязательны строго до 17:00 пятницы." }
      ]
    }
  ];

  /* =========================================================================
     6. +12 SPEAKING · TAKE AN INTERVIEW (48 живых вопросов Q1→Q4, 100% ETS)
     ========================================================================= */
  const NEW_TI = [
    {
      id: "v16-ti1",
      src: "Public Libraries & Study Spaces",
      official: false,
      scenario: "You are taking part in an online interview about public libraries and quiet study places.",
      questions: [
        "Hi there. Tell me about the place where you usually go to read or study—what makes it work well for you?",
        "When preparing for an important exam, do you prefer studying in a silent public library or at home in your own room? Why?",
        "Many libraries today lend tools, host workshops, and offer co-working rooms in addition to books. Do you think expanding into community hubs is a smart change, or should libraries stay focused on quiet reading?",
        "In an age when almost every book can be downloaded instantly, why do cities still spend public money maintaining physical libraries?"
      ],
      speaker: { voice: "en-US-AriaNeural", name: "Hannah Brooks", role: "Education Researcher", accent: "US · Natural", initials: "HB", hue: "#0EA5E9" }
    },
    {
      id: "v16-ti2",
      src: "Morning Routines & Productivity",
      official: false,
      scenario: "You are taking part in an online interview about daily schedules and energy habits.",
      questions: [
        "Welcome! Walk me through your typical morning routine on a weekday—what is the first hour of your day usually like?",
        "Do you get more demanding work done early in the morning or late in the evening? Give reasons for your answer.",
        "Some high schools have moved their start times forty-five minutes later so teenagers can sleep more. What are the main advantages and possible drawbacks of starting school later?",
        "Looking at modern work culture, should employers let workers pick their own start and finish hours as long as they complete their tasks?"
      ],
      speaker: { voice: "en-GB-RyanNeural", name: "Oliver Bennett", role: "Workplace Trends", accent: "UK · Clear", initials: "OB", hue: "#6366F1" }
    },
    {
      id: "v16-ti3",
      src: "Cooking at Home vs Dining Out",
      official: false,
      scenario: "You are taking part in an online interview about food habits and cooking.",
      questions: [
        "Let's talk about food. How often do you cook meals yourself, and what is one dish you enjoy making or eating regularly?",
        "When meeting friends on the weekend, do you prefer eating at a local restaurant or cooking a meal together at home? Why?",
        "Food delivery apps have made ordering dinner effortless, yet many people say they spend far more money and eat less healthily. How do delivery apps change everyday eating habits?",
        "Do you think basic cooking and nutrition should be a required high school class, or is it better learned at home from family?"
      ],
      speaker: { voice: "en-CA-LiamNeural", name: "Noah Mercer", role: "Lifestyle Survey", accent: "Canada · Warm", initials: "NM", hue: "#10B981" }
    },
    {
      id: "v16-ti4",
      src: "Local Festivals & Community Events",
      official: false,
      scenario: "You are taking part in an online interview about neighborhood events and cultural festivals.",
      questions: [
        "Thanks for joining me. Tell me about a public festival, concert, or community event you attended recently—what stood out to you?",
        "Do you enjoy large city-wide festivals with thousands of visitors, or smaller neighborhood gatherings? Why?",
        "Hosting major outdoor festivals often brings noise, traffic, and extra trash to nearby streets. How can city organizers keep big events enjoyable for both visitors and local residents?",
        "How important are shared public celebrations for helping people from different backgrounds feel connected to their city?"
      ],
      speaker: { voice: "en-AU-NatashaNeural", name: "Grace Turner", role: "Cultural Studies", accent: "Australia · Clear", initials: "GT", hue: "#F59E0B" }
    },
    {
      id: "v16-ti5",
      src: "Smartphones, Focus & Digital Breaks",
      official: false,
      scenario: "You are taking part in an online interview about smartphone habits and concentration.",
      questions: [
        "Hi! Which apps or features on your smartphone do you rely on most during a normal school or work day?",
        "When you need to focus deeply on a tough task, do you keep your phone nearby on silent or put it in another room? Why?",
        "More universities and schools are asking students to lock phones away during lectures. Do you think strict phone bans improve learning, or should students learn to manage distractions themselves?",
        "Over the next decade, do you expect people to spend even more time on screens, or will 'digital detox' habits become mainstream?"
      ],
      speaker: { voice: "en-US-ChristopherNeural", name: "Dr. Daniel Reed", role: "Media & Focus Lab", accent: "US · Academic", initials: "DR", hue: "#8B5CF6" }
    },
    {
      id: "v16-ti6",
      src: "Group Projects & Teamwork",
      official: false,
      scenario: "You are taking part in an online interview about working in teams versus working independently.",
      questions: [
        "Let's discuss teamwork. Tell me about a group assignment or team activity you worked on—what role did you usually take?",
        "For an important grade or deadline, do you prefer completing a project independently or collaborating with two or three teammates? Why?",
        "One common complaint about student group projects is that some members contribute far less than others. What practical steps can teachers or teams use to keep group work fair?",
        "In most modern careers, is strong teamwork more valuable than being a brilliant individual specialist, or do organizations need both equally?"
      ],
      speaker: { voice: "en-US-JennyNeural", name: "Claire Dawson", role: "Campus Research", accent: "US · Clear", initials: "CD", hue: "#EC4899" }
    },
    {
      id: "v16-ti7",
      src: "Learning Practical Skills Outside Class",
      official: false,
      scenario: "You are taking part in an online interview about self-directed learning and hobbies.",
      questions: [
        "Welcome! Tell me about a practical skill you taught yourself outside of regular classes—how did you get started?",
        "When learning something completely new, do you prefer watching short video tutorials or taking a structured course with an instructor? Why?",
        "Free online courses allow anyone with internet access to study almost any subject. Why do so many people still drop out before finishing self-paced online classes?",
        "Do you think employers in the future will care more about formal university degrees or about proven skills people learned independently?"
      ],
      speaker: { voice: "en-GB-SoniaNeural", name: "Dr. Emma Shaw", role: "Lifelong Learning", accent: "UK · Natural", initials: "ES", hue: "#14B8A6" }
    },
    {
      id: "v16-ti8",
      src: "Public Transit & Daily Commuting",
      official: false,
      scenario: "You are taking part in an online interview about getting around the city.",
      questions: [
        "Hi there. How do you usually travel around your city each day, and how do you pass the time during your commute?",
        "For trips inside a busy city, would you rather ride a subway or bus, or travel by bicycle or on foot? Why?",
        "Some European cities have tested making public buses and trains completely free for residents. What might be the benefits and hidden challenges of fare-free public transit?",
        "What single change to streets or transit would make your own city much easier and more pleasant to get around?"
      ],
      speaker: { voice: "en-US-GuyNeural", name: "Mark Reynolds", role: "Urban Mobility", accent: "US · Natural", initials: "MR", hue: "#3B82F6" }
    },
    {
      id: "v16-ti9",
      src: "Roommates, Dorms & Independent Living",
      official: false,
      scenario: "You are taking part in an online interview about student housing and living arrangements.",
      questions: [
        "Let's talk about housing. What are the most important qualities you look for in a comfortable place to live while studying?",
        "In your first year of university, would you prefer sharing a campus dorm room with a roommate or renting a small private studio alone? Why?",
        "Living with someone from a very different background can occasionally cause friction over noise, cleaning, or schedules. What habits help roommates solve disagreements peacefully?",
        "Overall, how much does living away from home during college shape a young person's independence and confidence?"
      ],
      speaker: { voice: "en-US-AriaNeural", name: "Rachel Kim", role: "Student Life Survey", accent: "US · Warm", initials: "RK", hue: "#F97316" }
    },
    {
      id: "v16-ti10",
      src: "Museums, Art & Free Culture",
      official: false,
      scenario: "You are taking part in an online interview about museums and cultural venues.",
      questions: [
        "Thanks for chatting with me. Tell me about a museum, gallery, or historic site you remember visiting—what made it interesting?",
        "When visiting a museum, do you prefer walking through freely at your own pace or joining a guided tour with an expert? Why?",
        "Some museums use interactive touchscreens and virtual reality to attract younger visitors, while others prefer minimal rooms focused strictly on original objects. Which approach works better?",
        "Should major national museums always offer free general admission for everyone, or is a modest ticket fee better for funding new exhibits?"
      ],
      speaker: { voice: "en-GB-RyanNeural", name: "Arthur Ellis", role: "Arts & Heritage", accent: "UK · Academic", initials: "AE", hue: "#A855F7" }
    },
    {
      id: "v16-ti11",
      src: "Volunteering & Helping the Community",
      official: false,
      scenario: "You are taking part in an online interview about volunteer work and civic involvement.",
      questions: [
        "Hi! Have you ever volunteered your time for a school, neighborhood, or community cause—or is there one you would like to join?",
        "If you had five free hours this weekend to help out locally, would you rather work outdoors cleaning a park or tutor younger students indoors? Why?",
        "Some high schools require students to complete forty hours of community service before graduating. Does making volunteering mandatory build good habits, or does it take away genuine motivation?",
        "How can local organizations make it easier for busy university students to contribute meaningfully even with tight schedules?"
      ],
      speaker: { voice: "en-CA-LiamNeural", name: "Lucas Patel", role: "Civic Engagement", accent: "Canada · Clear", initials: "LP", hue: "#059669" }
    },
    {
      id: "v16-ti12",
      src: "Books, Audiobooks & Reading Habits",
      official: false,
      scenario: "You are taking part in an online interview about reading formats and entertainment.",
      questions: [
        "Welcome! What kind of books, articles, or podcasts do you enjoy most when you have free time to relax?",
        "When reading for pleasure, do you prefer holding a printed paper book, reading on an e-reader, or listening to an audiobook? Why?",
        "Many teachers worry that short-form social media videos are making it harder for teenagers to read long novels patiently. Do you see that happening among people your age?",
        "In the long run, what habits or school practices actually inspire young people to keep reading after they finish formal education?"
      ],
      speaker: { voice: "en-AU-NatashaNeural", name: "Sophie Hayes", role: "Literacy Research", accent: "Australia · Warm", initials: "SH", hue: "#E11D48" }
    }
  ];

  /* Детерминированное перемешивание позиций A/B/C/D, чтобы верный ответ равномерно распределялся (~25% на каждую букву) */
  function balanceOptions(items) {
    let seq = 0;
    for (const item of items) {
      for (const q of (item.questions || [])) {
        if (!Array.isArray(q.options) || q.options.length !== 4) continue;
        const target = seq % 4;
        seq++;
        const perm = [0, 1, 2, 3];
        const cur = q.ans;
        // Меняем правильный вариант на целевую позицию target, остальные стабильно перемешиваем
        const wrong = perm.filter((idx) => idx !== cur);
        const shift = (seq * 7) % 3;
        const rotWrong = wrong.slice(shift).concat(wrong.slice(0, shift));
        const newOpts = [];
        let wi = 0;
        for (let k = 0; k < 4; k++) {
          newOpts.push(k === target ? q.options[cur] : q.options[rotWrong[wi++]]);
        }
        q.options = newOpts;
        q.ans = target;
      }
    }
  }
  balanceOptions(NEW_DAILY);
  balanceOptions(NEW_TALKS);
  balanceOptions(NEW_ANN);

  /* Добавляем без дубликатов по ID */
  const pushUnique = (target, items) => {
    const have = new Set(target.map((x) => x && x.id));
    for (const it of items) {
      if (it && it.id && !have.has(it.id)) {
        target.push(it);
        have.add(it.id);
      }
    }
  };

  pushUnique(M.bas, NEW_BAS);
  pushUnique(M.reading.ctw, NEW_CTW);
  pushUnique(M.reading.daily, NEW_DAILY);
  pushUnique(M.listening.talks, NEW_TALKS);
  pushUnique(M.listening.announcements, NEW_ANN);
  pushUnique(M.speaking_ti, NEW_TI);

  window.ETS_BANK_V16_FRESH = {
    bas: NEW_BAS,
    ctw: NEW_CTW,
    daily: NEW_DAILY,
    talks: NEW_TALKS,
    announcements: NEW_ANN,
    ti: NEW_TI,
  };
})();
