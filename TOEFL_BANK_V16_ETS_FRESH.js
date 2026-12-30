/* TOEFL_BANK_V16_ETS_FRESH.js — 100% нейтральный ETS TOEFL iBT 2026 свежий банк без личных отсылок (v14.25):
   - +80 Build a Sentence (v16-bas1..80): живые бытовые и кампусные диалоги ETS, разрывные и сплошные шаблоны, ~50% с 1 точечным дистрактором ETS (как в pt1..tt5)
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
    const cleanAnswer = answer ? answer.charAt(0).toUpperCase() + answer.slice(1) : answer;
    return {
      id,
      test: "ETS Fresh v16",
      ctx,
      tpl,
      chunks: shuf,
      sizes,
      expected: expectedGroups,
      answer: cleanAnswer,
      tags,
      note,
    };
  }

  /* =========================================================================
     1. +80 BUILD A SENTENCE (точная калибровка под ETS TOEFL iBT 2026:
        ~35% с 1 дистрактором как в официальных pt1/pt2/tt1..tt5, ~28% разрывные шаблоны,
        100% живая бытовая и кампусная лексика без надуманных фраз!)
     ========================================================================= */
  const NEW_BAS = [
    // --- Прямые вопросы (18 · основа официального TOEFL 2026!) ---
    mkBas("v16-bas1", ["прямой вопрос"],
      "I just booked my train ticket to Boston for Friday.",
      "{5} from Central Station?",
      [["what", "time", "does", "the train", "leave"]],
      "leaves",
      "Прямой вопрос с does: после does глагол всегда в базовой форме (leave, не leaves)."),
    mkBas("v16-bas2", ["прямой вопрос"],
      "We finally moved into our new apartment near the park.",
      "{5}?",
      [["how", "long", "is", "your", "lease"]],
      null,
      "Прямой вопрос с глаголом to be: How long + is + подлежащее."),
    mkBas("v16-bas3", ["прямой вопрос"],
      "The campus cafeteria updated its breakfast menu this semester.",
      "{6}?",
      [["what", "kind", "of", "food", "do they", "serve"]],
      null,
      "Прямой вопрос: What kind of food + do they + serve?"),
    mkBas("v16-bas4", ["прямой вопрос"],
      "My sister is opening a small bakery downtown next month.",
      "{2} she {3}?",
      [["why", "did"], ["choose", "that", "neighborhood"]],
      "chose",
      "После вспомогательного did нужен инфинитив choose, не chose."),
    mkBas("v16-bas5", ["прямой вопрос"],
      "I heard the city museum has a new photography exhibit.",
      "{5}?",
      [["how", "much", "do", "student tickets", "cost"]],
      "costs",
      "Student tickets во множественном числе → do student tickets cost (без -s)."),
    mkBas("v16-bas6", ["прямой вопрос"],
      "Our hiking club is heading up to the lake tomorrow.",
      "{6}?",
      [["what", "kind", "of", "shoes", "should we", "wear"]],
      null,
      "После модального should идёт чистый глагол wear без to."),
    mkBas("v16-bas7", ["прямой вопрос"],
      "Professor Morales moved our office hours to another floor.",
      "{5} in Science Hall?",
      [["which", "room", "is", "she", "using"]],
      "are",
      "С подлежащим she согласуется is, а не are."),
    mkBas("v16-bas8", ["прямой вопрос"],
      "I dropped off my winter coat at the cleaner's yesterday.",
      "{6}?",
      [["when", "will", "it", "be", "ready", "to pick up"]],
      null,
      "Естественный прямой вопрос о будущем: When will it be ready to pick up?"),
    mkBas("v16-bas9", ["прямой вопрос"],
      "The university orchestra is playing an outdoor concert tonight.",
      "{5} before the show?",
      [["how", "early", "should", "we", "arrive"]],
      null,
      "Порядок слов в вопросе: How early + should + we + arrive?"),
    mkBas("v16-bas10", ["прямой вопрос"],
      "I signed up for an evening drawing class at the studio.",
      "{6}?",
      [["what", "supplies", "do", "we", "need", "to bring"]],
      null,
      "После need ставится to + V1: What supplies do we need to bring?"),
    mkBas("v16-bas11", ["прямой вопрос"],
      "My dentist appointment was moved to next Wednesday.",
      "{2} your {3} yet?",
      [["have", "you"], ["confirmed", "the", "new time"]],
      "confirm",
      "Present Perfect вопрос: Have + you + V3 (confirmed)."),
    mkBas("v16-bas12", ["прямой вопрос"],
      "We are thinking about renting bikes along the river.",
      "{5} from here?",
      [["how", "far", "is", "the rental", "shop"]],
      null,
      "Устойчивый вопрос о расстоянии: How far is the rental shop from here?"),
    mkBas("v16-bas65", ["прямой вопрос"],
      "I'm planning to take the early bus to the airport.",
      "{2} it {3}?",
      [["how", "long does"], ["take", "to get", "there"]],
      null,
      "Классический вопрос ETS: How long does it take to get there?"),
    mkBas("v16-bas66", ["прямой вопрос"],
      "Our study group is meeting at the library this evening.",
      "{5}?",
      [["which", "floor", "are", "you", "meeting on"]],
      null,
      "Предлог в конце вопроса: Which floor are you meeting on?"),
    mkBas("v16-bas67", ["прямой вопрос"],
      "I just finished reading the novel you lent me.",
      "{5}?",
      [["what", "did", "you", "think of", "the ending"]],
      null,
      "Прямой вопрос в Past Simple: What did you think of the ending?"),
    mkBas("v16-bas68", ["прямой вопрос"],
      "We're organizing a welcome dinner for the new exchange students.",
      "{2} you {4}?",
      [["how", "many people"], ["are", "expecting", "to", "come"]],
      null,
      "Разрывной вопрос ETS: How many people are you expecting to come?"),
    mkBas("v16-bas69", ["прямой вопрос"],
      "The recreation center starts swimming lessons next week.",
      "{5}?",
      [["when", "does", "online", "registration", "open"]],
      "opens",
      "После does глагол всегда в первой форме: open (не opens)."),
    mkBas("v16-bas70", ["прямой вопрос"],
      "I heard you're looking for a part-time job on campus.",
      "{2} any {3} yet?",
      [["have", "you applied for"], ["positions", "at the", "library"]],
      null,
      "Present Perfect вопрос с разрывным шаблоном: Have you applied for any positions at the library yet?"),

    // --- Косвенные вопросы (18 · главный маркер ETS TOEFL 2026!) ---
    mkBas("v16-bas13", ["косвенный вопрос", "прямой вопрос"],
      "The campus shuttle looks delayed because of the rain.",
      "{2} tell me {4}?",
      [["could", "you"], ["when", "the next", "bus", "arrives"]],
      "does",
      "Косвенный вопрос: после could you tell me when идёт прямой порядок (the next bus arrives), БЕЗ does!"),
    mkBas("v16-bas14", ["косвенный вопрос"],
      "I missed yesterday's seminar because of a cold.",
      "Do you know {5}?",
      [["which", "chapter", "the professor", "assigned", "for Friday"]],
      "did",
      "После Do you know ставим прямой порядок слов без did!"),
    mkBas("v16-bas15", ["косвенный вопрос"],
      "They are repairing the main reading room this week.",
      "I wonder {5}.",
      [["whether", "the", "third floor", "will", "reopen Monday"]],
      null,
      "После I wonder whether подлежащее стоит перед will reopen."),
    mkBas("v16-bas16", ["косвенный вопрос", "прямой вопрос"],
      "My cousin recommended a nice seafood place by the harbor.",
      "{3} {4} a table?",
      [["do", "you", "know"], ["if", "we", "need", "to reserve"]],
      "do we",
      "В косвенном вопросе после if нужен прямой порядок we need, не do we."),
    mkBas("v16-bas17", ["косвенный вопрос"],
      "I submitted my study abroad form yesterday afternoon.",
      "She asked me {5}.",
      [["which", "courses", "I", "planned", "to take"]],
      "did I",
      "В косвенной речи после asked me порядок прямой (I planned), без did."),
    mkBas("v16-bas18", ["косвенный вопрос"],
      "The campus bookstore is buying back used textbooks today.",
      "{2} explain {4}?",
      [["could", "you"], ["how", "they", "set", "the prices"]],
      "do",
      "После Could you explain how порядок прямой: they set the prices, без do."),
    mkBas("v16-bas19", ["косвенный вопрос"],
      "The airline just announced a gate change for our flight.",
      "Nobody knows {5}.",
      [["why", "our", "flight", "was", "delayed"]],
      "was our",
      "После Nobody knows why идёт прямой порядок: our flight was delayed."),
    mkBas("v16-bas20", ["косвенный вопрос"],
      "I'd like to rent a locker at the gym.",
      "Can you tell me {5}?",
      [["how", "much", "a locker", "costs", "per semester"]],
      "does",
      "В косвенном вопросе после how much глагол costs идёт после подлежащего a locker, без does."),
    mkBas("v16-bas21", ["косвенный вопрос"],
      "Our choir rehearsal might move to a larger room.",
      "Let me check {5}.",
      [["where", "the director", "wants", "us", "to meet"]],
      null,
      "Прямой порядок после where: the director wants us to meet."),
    mkBas("v16-bas22", ["косвенный вопрос"],
      "I left my umbrella in the lecture hall after class.",
      "{2} know {4}?",
      [["do", "you"], ["where", "the lost-and-found", "office", "is"]],
      null,
      "Глагол is в косвенном вопросе уходит в конец: where the lost-and-found office is."),
    mkBas("v16-bas23", ["косвенный вопрос"],
      "The hotel offers a free shuttle to the airport.",
      "I forgot to ask {5}.",
      [["how", "often", "the", "shuttle", "runs"]],
      null,
      "После forgot to ask how often порядок прямой: the shuttle runs."),
    mkBas("v16-bas24", ["косвенный вопрос"],
      "The drama club is holding auditions for the winter play.",
      "{3} know {3}?",
      [["could", "you", "let me"], ["if", "any experience", "is required"]],
      null,
      "Косвенный вопрос с пассивом: if + подлежащее + is required."),
    mkBas("v16-bas71", ["косвенный вопрос"],
      "Professor Park sent an email about the midterm schedule.",
      "{3} {3} been moved?",
      [["do", "you", "know"], ["whether", "the exam", "has"]],
      null,
      "Разрывной косвенный вопрос ETS: Do you know whether the exam has been moved?"),
    mkBas("v16-bas72", ["косвенный вопрос"],
      "I'm trying to sign up for the weekend museum trip.",
      "I'm calling to check {5}.",
      [["if", "there", "are", "still", "seats available"]],
      null,
      "Косвенный вопрос после check if: there are still seats available."),
    mkBas("v16-bas73", ["косвенный вопрос"],
      "Our guest speaker arrives at the station tomorrow morning.",
      "He asked {5}.",
      [["who", "would", "meet", "him", "at the station"]],
      null,
      "Косвенный вопрос в прошедшем времени: He asked who would meet him at the station."),
    mkBas("v16-bas74", ["косвенный вопрос"],
      "The coffee shop near the library changed its hours.",
      "Can you tell me {5}?",
      [["what", "time", "it", "closes", "on Sundays"]],
      "does",
      "После Can you tell me what time ставим прямой порядок it closes, без does."),
    mkBas("v16-bas75", ["косвенный вопрос"],
      "I noticed the computer lab door was locked earlier.",
      "Do you happen to know {5}?",
      [["when", "the", "lab", "will", "reopen"]],
      null,
      "Прямой порядок после when: the lab will reopen."),
    mkBas("v16-bas76", ["косвенный вопрос"],
      "We need to order lunch for the workshop volunteers.",
      "She wants to know {5}.",
      [["how", "many", "people", "will be", "attending"]],
      null,
      "Косвенный вопрос: how many people will be attending."),

    // --- Относительные придаточные (10) ---
    mkBas("v16-bas25", ["относительное придаточное"],
      "How did you like the coffee shop across from the station?",
      "The barista {5} was really friendly.",
      [["who", "made", "our", "morning", "coffee"]],
      "which",
      "Для людей всегда используем who, а не which."),
    mkBas("v16-bas26", ["относительное придаточное"],
      "Did you finish reading the history book I lent you?",
      "The chapter {5} was my favorite.",
      [["that", "described", "ancient", "trade", "routes"]],
      null,
      "Для неодушевлённого существительного (chapter) используем that/which."),
    mkBas("v16-bas27", ["относительное придаточное"],
      "Why did you pick that neighborhood for your apartment?",
      "It is right beside a park {5}.",
      [["where", "local", "runners", "meet", "every morning"]],
      null,
      "Для места действия («где встречаются») нужен союз where."),
    mkBas("v16-bas28", ["относительное придаточное"],
      "Have you met the new advisor in the biology department?",
      "Yes, she is the professor {5}.",
      [["whose", "article", "won", "an award", "last week"]],
      "who",
      "Притяжательное «чья статья» передаётся через whose + существительное."),
    mkBas("v16-bas29", ["относительное придаточное"],
      "Are we still going to that bakery we visited last month?",
      "The pastries {4} always sell out {1}.",
      [["that", "they", "bake", "each morning"], ["fast"]],
      "them",
      "В относительном придаточном лишнее местоимение them не ставится!"),
    mkBas("v16-bas30", ["относительное придаточное"],
      "What made the guided tour of the castle so memorable?",
      "The guide {5} knew great local stories.",
      [["who", "led", "our", "afternoon", "group"]],
      null,
      "Относительное придаточное к человеку (the guide) вводится через who."),
    mkBas("v16-bas31", ["относительное придаточное"],
      "Did you find a quiet place to study for finals?",
      "I like the corner room {5}.",
      [["that", "has", "big", "windows", "facing the park"]],
      null,
      "Определительное придаточное: the corner room that has big windows facing the park."),
    mkBas("v16-bas32", ["относительное придаточное"],
      "Which backpack did you end up buying?",
      "I picked the one {5}.",
      [["that", "comes", "with", "a five-year", "warranty"]],
      "come",
      "One в единственном числе → глагол comes с окончанием -s."),
    mkBas("v16-bas33", ["относительное придаточное"],
      "How was the student film festival last night?",
      "The documentary {4} won {2}.",
      [["that", "we", "watched", "first"], ["the top", "prize"]],
      null,
      "Разрывной шаблон ETS с относительным придаточным: The documentary that we watched first won the top prize."),
    mkBas("v16-bas34", ["относительное придаточное"],
      "Who runs the weekly language exchange on campus?",
      "It is organized by students {5}.",
      [["who", "have", "recently", "studied", "abroad"]],
      "has",
      "Students во множественном числе → who have recently studied (не has)."),

    // --- Пассивный залог (10) ---
    mkBas("v16-bas35", ["пассив"],
      "Why is the main bridge downtown closed to cars today?",
      "Several cables {4} by {1}.",
      [["are", "currently", "being", "inspected"], ["engineers"]],
      "inspecting",
      "Present Continuous Passive: are currently being inspected."),
    mkBas("v16-bas36", ["пассив"],
      "Have the final exam rooms been posted on the portal yet?",
      "Yes, the schedule {5}.",
      [["was", "posted", "online", "early", "this morning"]],
      "were",
      "Schedule в единственном числе → was posted (не were)."),
    mkBas("v16-bas37", ["пассив"],
      "Can we still submit essays for the campus writing contest?",
      "All entries {5}.",
      [["must", "be", "submitted", "before", "Friday evening"]],
      null,
      "Пассив с модальным глаголом: must + be + V3 (submitted)."),
    mkBas("v16-bas38", ["пассив"],
      "The dining hall looks much brighter than it did last fall.",
      "The entire ceiling {5}.",
      [["was", "repainted", "during", "the winter", "break"]],
      null,
      "Past Simple Passive: was repainted during the winter break."),
    mkBas("v16-bas39", ["пассив"],
      "Did the courier deliver our printed concert posters?",
      "Not yet, though they {5}.",
      [["should", "be", "delivered", "later", "this afternoon"]],
      "deliver",
      "После should be всегда требуется 3-я форма глагола (delivered)."),
    mkBas("v16-bas40", ["пассив"],
      "How does the library protect its oldest maps?",
      "Every map {5}.",
      [["is", "stored", "in", "a special", "cabinet"]],
      "are",
      "Every + существительное всегда требует глагола в единственном числе (is stored)."),
    mkBas("v16-bas41", ["пассив"],
      "Are tickets still available for Saturday's garden tour?",
      "Unfortunately, all spots {5}.",
      [["were", "already", "booked", "by", "yesterday afternoon"]],
      null,
      "Past Simple Passive: all spots were already booked by yesterday afternoon."),
    mkBas("v16-bas42", ["пассив"],
      "What happened to the broken bench near the fountain?",
      "It {4} with {2}.",
      [["has", "just", "been", "replaced"], ["a new", "one"]],
      null,
      "Present Perfect Passive: It has just been replaced with a new one."),
    mkBas("v16-bas43", ["пассив"],
      "When will we hear back about the summer internship?",
      "All applicants {5}.",
      [["will", "be", "notified", "by email", "next Tuesday"]],
      null,
      "Future Simple Passive: will + be + V3 (notified)."),
    mkBas("v16-bas44", ["пассив"],
      "Why are those old violins kept inside glass cases?",
      "They {5}.",
      [["need", "to be", "protected", "from", "humidity"]],
      "protect",
      "Пассивный инфинитив после need: need to be protected."),

    // --- Условные предложения (8 · только естественные разговорные фразы ETS!) ---
    mkBas("v16-bas45", ["условное"],
      "Are we still planning a picnic by the lake tomorrow?",
      "If it {3}, we {2} indoors.",
      [["starts", "raining", "tomorrow"], ["will", "meet"]],
      "will start",
      "First Conditional: внутри if-части НИКОГДА не ставим will — только Present Simple (starts)."),
    mkBas("v16-bas46", ["условное"],
      "Why didn't you take the express train to the airport?",
      "If I {5}, I would have caught it.",
      [["had", "left", "home", "ten minutes", "earlier"]],
      null,
      "Third Conditional (прошлое): If + had + V3, ... would have + V3."),
    mkBas("v16-bas47", ["условное"],
      "Do you think the bookstore still has used textbooks?",
      "Unless we {4}, they {2}.",
      [["go", "there", "right", "after class"], ["will", "sell out"]],
      null,
      "После unless (= if not) не ставится will — только Present Simple (go)."),
    mkBas("v16-bas48", ["условное"],
      "Would you ever move to a town without public transit?",
      "If I {5}, I would miss the subway.",
      [["lived", "in", "a small", "town", "like that"]],
      "would live",
      "Second Conditional: в части с if стоит Past Simple (lived), без would!"),
    mkBas("v16-bas49", ["условное"],
      "I am worried my suitcase might be too heavy for the flight.",
      "If you {5}, you can weigh it downstairs.",
      [["want", "to", "be", "completely", "sure"]],
      null,
      "First Conditional с модальным can: If + Present Simple (want to be), ... can + V1."),
    mkBas("v16-bas50", ["условное"],
      "Did Sarah manage to catch the last ferry back?",
      "She would have missed it if {5}.",
      [["the ferry", "had", "not", "waited", "for her"]],
      null,
      "Third Conditional в обратном порядке: would have V3 + if + had not V3."),
    mkBas("v16-bas51", ["условное"],
      "Should I bring a jacket to the evening boat tour?",
      "Even if {4}, it {2} cold later.",
      [["the", "afternoon", "is", "warm"], ["will", "get"]],
      null,
      "После even if для будущего времени используется Present Simple (is), а во второй части — will get."),
    mkBas("v16-bas52", ["условное"],
      "How could the library make exam week less stressful?",
      "If the library {5}, more students could study there.",
      [["stayed", "open", "a bit", "later", "at night"]],
      "stays",
      "Second Conditional (could study) требует Past Simple в if-части (stayed)."),

    // --- Модальные глаголы (8) ---
    mkBas("v16-bas53", ["модальный глагол"],
      "Why isn't David answering his phone this afternoon?",
      "He {5}.",
      [["might", "be", "studying", "in the", "library"]],
      null,
      "После модального might частица to не ставится: might be studying."),
    mkBas("v16-bas54", ["модальный глагол"],
      "The streets outside are completely wet this morning.",
      "It {5} while we were asleep.",
      [["must", "have", "rained", "heavily", "last night"]],
      "rain",
      "Логический вывод о прошлом: must + have + V3 (must have rained)."),
    mkBas("v16-bas55", ["модальный глагол"],
      "Do you want to eat dinner out or cook at home?",
      "Honestly, I {5}.",
      [["would", "rather", "stay", "home", "tonight"]],
      "to stay",
      "После would rather всегда идёт чистый глагол без to (would rather stay)."),
    mkBas("v16-bas56", ["модальный глагол"],
      "I forgot to save my slides before the laptop froze.",
      "You really {5}.",
      [["should", "have", "saved", "a backup", "copy"]],
      null,
      "Сожаление о прошлом: should + have + V3 (should have saved)."),
    mkBas("v16-bas57", ["модальный глагол"],
      "Do we need to wear formal clothes to the reception?",
      "No, guests {5}.",
      [["are", "welcome", "to wear", "casual", "clothes"]],
      null,
      "Устойчивая вежливая конструкция: be welcome to + V1."),
    mkBas("v16-bas58", ["модальный глагол"],
      "How does Maya speak French so smoothly?",
      "She {5} during high school.",
      [["must", "have", "practiced", "a lot", "in class"]],
      null,
      "Догадка о прошлом: must have + V3 (practiced)."),
    mkBas("v16-bas77", ["модальный глагол"],
      "I'm not sure whether the bus runs after midnight.",
      "We {5} just to be safe.",
      [["should", "check", "the schedule", "before", "we leave"]],
      null,
      "Модальный совет: should + V1 (check) без to."),
    mkBas("v16-bas78", ["модальный глагол"],
      "Did Alex pick up the keys from the front desk?",
      "He {5}, because the door is unlocked.",
      [["must", "have", "picked", "them", "up"]],
      null,
      "Фразовый глагол с местоимением в середине: must have picked them up."),

    // --- Инфинитив и герундий (8) ---
    mkBas("v16-bas59", ["инфинитив/герундий"],
      "Are you excited about the hiking trip next week?",
      "Yes, I am really {5}.",
      [["looking", "forward", "to", "seeing", "the mountains"]],
      "see",
      "Классическая ловушка ETS: look forward to + V-ing (seeing, НЕ see!)."),
    mkBas("v16-bas60", ["инфинитив/герундий"],
      "How do you stay focused while writing long papers?",
      "I avoid {5} while I work.",
      [["checking", "my", "phone", "or", "email"]],
      "to check",
      "После avoid всегда используется герундий V-ing (avoid checking)."),
    mkBas("v16-bas61", ["инфинитив/герундий"],
      "What did the hotel clerk recommend for a rainy afternoon?",
      "She suggested {5}.",
      [["visiting", "the", "new", "art", "museum"]],
      "to visit",
      "После suggest никогда не ставится to + V1 — только V-ing (suggested visiting)."),
    mkBas("v16-bas62", ["инфинитив/герундий"],
      "Did your roommate remember to lock the front door?",
      "Yes, I reminded {5}.",
      [["him", "to", "lock", "it", "before leaving"]],
      null,
      "Конструкция remind somebody + to + V1 (reminded him to lock it)."),
    mkBas("v16-bas63", ["инфинитив/герундий"],
      "Is the historic lighthouse trail worth the walk?",
      "Definitely, the ocean view is {5}.",
      [["well", "worth", "making", "the", "climb"]],
      null,
      "После worth всегда ставится герундий V-ing (worth making)."),
    mkBas("v16-bas64", ["инфинитив/герундий"],
      "Why did you decide to take the morning train instead?",
      "I wanted {5}.",
      [["to", "avoid", "sitting", "in", "heavy traffic"]],
      null,
      "Цепочка want + to V1 + avoid + V-ing: wanted to avoid sitting."),
    mkBas("v16-bas79", ["инфинитив/герундий"],
      "Have you heard back from the volunteer coordinator?",
      "She promised {5}.",
      [["to", "send", "the", "schedule", "by Friday"]],
      null,
      "После promise используется инфинитив с to: promised to send."),
    mkBas("v16-bas80", ["инфинитив/герундий"],
      "Why did you stop going to the evening fitness class?",
      "I had trouble {5} after work.",
      [["getting", "there", "on", "time", "every Tuesday"]],
      null,
      "Устойчивая конструкция have trouble + V-ing: had trouble getting there.")
  ];

  /* =========================================================================
     2. +16 COMPLETE THE WORDS (C-Test ETS: 72–88 слов, ровно 10 пропусков!)
     ========================================================================= */
  const NEW_CTW = [
    { id: "v16-ctw1", title: "How Ocean Currents Shape Climate", text: "Warm ocean currents act like massive natural conveyor belts that carry heat from tropical waters toward northern coastlines. In t{he} northern oc{ean}, this ste{ady} flow o{f} warm wa{ter} keeps ma{ny} busy coa{stal} harbors op{en} throughout t{he} cold win{ter} months. Climate scientists carefully track ocean salt levels because melting polar ice can gradually weaken these powerful currents. Even modest changes in circulation could bring colder winters and shift seasonal rainfall patterns across entire coastal regions for decades." },
    { id: "v16-ctw2", title: "Why Ancient Concrete Lasts Centuries", text: "Ancient stone harbors built along coastal seas have survived pounding saltwater waves for nearly two thousand years. Modern buil{ding} concrete of{ten} develops ser{ious} cracks wit{hin} several dec{ades} because oc{ean} salt slo{wly} damages t{he} steel ba{rs} hidden ins{ide}. By contrast, ancient builders mixed volcanic dust with natural mineral powders to create a dense material that actually grows stronger over time. Today, civil engineers study those historical recipes to design durable coastal walls with much lower carbon emissions." },
    { id: "v16-ctw3", title: "Monarch Butterfly Migration", text: "Every autumn, millions of monarch butterflies travel thousands of kilometers southward to spend the winter in cool mountain forests. Remarkably, n{o} single ins{ect} lives lo{ng} enough t{o} complete t{he} entire ret{urn} journey ba{ck} north i{n} the spr{ing}. Instead, sev{eral} younger generations move forward in gradual stages, using an internal solar compass to locate the exact valleys their ancestors visited. Protecting wild flowering plants along rural roadsides remains essential for supporting these delicate travelers each year." },
    { id: "v16-ctw4", title: "The Role of Dream Sleep", text: "During a typical eight-hour night, the human brain cycles smoothly through light rest, deep physical recovery, and vivid dreaming stages. Studies sh{ow} that de{ep} sleep rep{airs} tired mus{cle} tissue a{nd} builds da{ily} energy, wh{ile} vivid dre{ams} help t{he} mind orga{nize} emotional memories. Cutting off the final two hours of rest sharply reduces dream time and weakens creative problem-solving the following morning. Keeping consistent bedtime hours therefore protects both physical health and strong academic focus throughout the semester." },
    { id: "v16-ctw5", title: "Why Coral Reefs Turn White", text: "Brightly colored coral reefs get both their vivid colors and most of their daily food from tiny organisms living inside their tissues. When t{he} ocean wa{ter} stays t{oo} warm f{or} several we{eks}, stressed cor{als} push o{ut} these hel{pful} partners a{nd} turn pa{le} white. If cooler water returns quickly enough, damaged reefs can slowly recover their color and resume normal growth. Marine biologists are currently testing stronger coral varieties in sheltered coastal nurseries to help protect fragile reefs." },
    { id: "v16-ctw6", title: "Community Rooftop Gardens", text: "Across crowded urban neighborhoods, city residents are turning flat unused rooftops into productive vegetable and herb gardens. Adding sha{llow} beds o{f} soil he{lps} to pro{tect} upper flo{ors} from t{he} summer he{at} and abs{orbs} heavy ra{in} before i{t} floods street drains. Neighbors also share fresh tomatoes and herbs while transforming empty concrete roofs into welcoming social gathering places. Before planting any garden, building owners always verify that existing roof beams can safely support wet soil." },
    { id: "v16-ctw7", title: "How Stone Arches Carry Weight", text: "Long before structural steel existed, architects crossed wide rivers using curved stone arches built without strong modern glue. Each sha{ped} stone pus{hes} out a{nd} down aga{inst} its neig{hbors}, carrying t{he} heavy lo{ad} safely do{wn} into t{he} solid gro{und} below. A central top stone locks the entire curve tightly together so extra weight from crossing travelers actually increases overall stability. Many historic stone bridges designed with this simple geometric principle still carry daily foot traffic today." },
    { id: "v16-ctw8", title: "Preserving Historic Paper Documents", text: "Libraries and museums face a constant challenge to prevent old newspapers and handwritten letters from turning brittle and yellow. Paper th{at} is ma{de} from wo{od} fibers cont{ains} natural ac{ids} that slo{wly} weaken t{he} pages ov{er} several dec{ades}. Library speci{alists} store valuable volumes in cool, dry storage rooms and create digital copies so readers rarely need to touch fragile pages. Clear online scans also allow university historians worldwide to examine rare historical letters without traveling." },
    { id: "v16-ctw9", title: "How Glaciers Carve Valleys", text: "Although mountain glaciers look completely frozen and still from a distance, their immense weight forces bottom ice layers to slide slowly downhill. As th{is} massive ri{ver} of i{ce} moves for{ward}, trapped ro{cks} scrape aga{inst} the so{lid} stone sur{face} beneath i{t} like ro{ugh} heavy paper. Over thousands of years, steady grinding widens narrow river canyons into broad curved valleys bordered by steep rocky cliffs. Geologists study long scratches left on valley walls to map the exact path of ancient ice." },
    { id: "v16-ctw10", title: "Why Salt Marshes Protect Coasts", text: "Coastal salt marshes were once dismissed as muddy wasteland and frequently drained for housing construction along busy shorelines. Today, scien{tists} view th{ese} coastal wetl{ands} as nat{ural} storm barr{iers} that c{an} absorb hi{gh} tides dur{ing} severe oc{ean} storms. De{nse} marsh plants also filter farm runoff and serve as sheltered nurseries for young fish, crabs, and wading birds. Restoring natural coastal wetlands often costs far less than rebuilding damaged concrete walls after major ocean storms." },
    { id: "v16-ctw11", title: "Early Maps and Trade Routes", text: "Centuries before modern satellites existed, skilled sailors drew remarkably accurate coastal maps to guide trading ships safely between ports. Instead o{f} showing inl{and} hills o{r} borders, th{ese} early s{ea} charts foc{used} closely o{n} harbor entr{ances}, shallow sa{ndy} areas, a{nd} wind patterns. Sea captains valued accurate maps so highly that crews kept updated copies locked inside waterproof wooden boxes. Today, surviving navigation charts help historians trace busy medieval shipping networks across coastal regions." },
    { id: "v16-ctw12", title: "Geothermal Heating in Cold Climates", text: "Volcanic regions near active underground heat sources enjoy an abundant supply of naturally warm water close to the surface. Local util{ities} pump th{is} heated wa{ter} through cov{ered} metal pi{pes} to wa{rm} nearly nin{ety} percent o{f} homes acr{oss} the reg{ion}. Extra warm water even flows beneath busy downtown sidewalks to melt winter snow safely without spreading harmful road salt. Large glass greenhouses heated by the same natural steam grow fresh tomatoes and cucumbers throughout dark winter months." },
    { id: "v16-ctw13", title: "How Songbirds Learn Local Dialects", text: "Much like young children picking up regional accents, newborn songbirds are not born knowing their complete adult melody. During a sh{ort} spring per{iod}, young bi{rds} listen clo{sely} to t{he} adult sin{gers} nearby a{nd} practice qui{etly} until th{eir} own no{tes} match. As a result, sparrows living just fifty kilometers apart often perform noticeably distinct local songs. Field researchers even track how these bird melodies shift gradually across generations much like everyday human speech." },
    { id: "v16-ctw14", title: "Why Solar Eclipses Are Temporary", text: "A total solar eclipse happens only because of a remarkable cosmic match between the sizes and distances of two objects. Our st{ar} is rou{ghly} four hun{dred} times wi{der} than t{he} moon, y{et} also fo{ur} hundred ti{mes} farther aw{ay} from o{ur} planet. Because the moon is slowly moving outward by a few centimeters each year, distant future viewers will eventually see only partial ring eclipses. Astronomers measure that gradual shift accurately by bouncing laser beams off mirrors placed on the lunar surface." },
    { id: "v16-ctw15", title: "The Global Spread of Tea", text: "For more than a thousand years, tea leaves were grown and brewed almost entirely inside eastern regions before ocean trade connected distant continents. Early tra{ding} ships fi{rst} carried dr{ied} boxes o{f} tea west{ward} during t{he} seventeenth cen{tury}, when hi{gh} prices ma{de} the dr{ink} a rare luxury. Later, faster sailing ships shortened delivery times dramatically and turned afternoon tea into an ordinary daily habit. Each culture eventually created its own distinct brewing style, from spiced milk blends to iced summer tea." },
    { id: "v16-ctw16", title: "Urban Noise and Wildlife Behavior", text: "Constant traffic rumble along major highways affects far more than the nighttime sleep quality of nearby human neighborhoods. Biologists w{ho} record for{est} birds ne{ar} busy ro{ads} found th{at} many com{mon} species si{ng} at hig{her} notes t{o} be he{ard} above engine noise. Introducing quieter electric buses and planting thick rows of roadside trees helps restore calmer sound environments for local animals. Even small frogs living near city ponds adjust the timing of their evening calls during heavy rush hour." }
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
        { q: "How can students keep their current locker for the Spring term?", options: ["By visiting the front desk on December 12", "By paying a $15 Spring fee on the portal", "By removing their lock before 6:00 p.m.", "By letting their Fall rental continue free"], ans: 1, why: "Чтобы сохранить шкафчик на весну, нужно оплатить $15 онлайн через Rec Portal; вариант со снятием замка относится к тем, кто не продлевает аренду." },
        { q: "What will staff do on December 12 with non-renewed lockers?", options: ["Bill $15 for Spring access via the Rec Portal", "Throw out unclaimed locker items right away", "Clear locked units and store items 30 days", "Extend expired Fall rentals for another month"], ans: 2, why: "12 декабря сотрудники срежут оставшиеся замки (clear locked units) и сохранят вещи на стойке 30 дней; продления на месяц или немедленной утилизации нет." },
        { q: "When does online Spring locker renewal become available?", options: ["Starting on the first day of December", "On Friday, December 11 at 6:00 p.m.", "On December 12 after locks come off", "Thirty days after the Fall deadline"], ans: 0, why: "Онлайн-продление открывается 1 декабря (first day of December); 11 декабря — крайний срок осенней аренды, а 12 декабря уже срезают замки." }
      ]
    },
    {
      id: "v16-rd2",
      title: "Email · Campus Orchestra Audition Reschedule",
      text: "From: Prof. Laura Chen, Orchestra Director\nSubject: Updated Audition Rooms for Sunday\n\nHi everyone,\nBecause piano tuning in Recital Hall 101 will run longer than expected this Sunday, woodwind and brass auditions are shifting upstairs to Room 210. String auditions remain in Room 104 as originally scheduled. Warm-up rooms open 45 minutes before your slot—please bring two printed copies of your solo piece for the jury. Email me by Friday if your time conflicts with a lab exam.",
      questions: [
        { q: "Why were woodwind and brass auditions moved to Room 210?", options: ["String players need Recital Hall 101 instead", "Work on the Hall 101 piano will take extra time", "Several students have a Sunday exam conflict", "Upstairs practice areas cannot open on Sunday"], ans: 1, why: "Прослушивания духовых перенесли наверх в ауд. 210, потому что настройка рояля в Recital Hall 101 займёт больше времени; струнники остаются в ауд. 104." },
        { q: "What is true about students auditioning on strings?", options: ["They are moving upstairs into Room 210 Sunday", "They must contact Prof. Chen before Friday", "They will keep their original Room 104 venue", "They arrive 45 minutes after warm-up begins"], ans: 2, why: "Прослушивания струнников остаются в исходной комнате 104; писать профессору до пятницы нужно лишь при совпадении с лабораторным экзаменом." },
        { q: "What are auditioning students asked to bring with them?", options: ["Written proof of a Friday lab conflict", "Two paper copies of their solo music", "An updated schedule for Sunday's rooms", "Extra solo sheets for the warm-up space"], ans: 1, why: "Нужно принести две распечатанные копии сольной пьесы (two paper copies of their solo music) для жюри, а не для комнаты разыгрывания." }
      ]
    },
    {
      id: "v16-rd3",
      title: "Flyer · City Library Museum Pass Program",
      text: "CITY PUBLIC LIBRARY · FREE MUSEUM PASSES\n\nCardholders 16 and older may borrow one free family pass per month to the Art Museum, Botanical Gardens, or Maritime Center. Each pass admits up to two adults and two youth. Passes are reserved online up to 14 days in advance and sent as a printable or mobile barcode—no physical pickup required. Cancellations must be made at least 24 hours ahead so other residents can book the slot.",
      questions: [
        { q: "How do library cardholders obtain a reserved museum pass?", options: ["They collect a physical pass 14 days ahead", "They get a mobile or printable digital code", "They pick it up right at the Art Museum desk", "They verify pickup at least 24 hours beforehand"], ans: 1, why: "Пропуск приходит в цифровом виде (штрих-код для телефона или печати), физически забирать его не нужно; 14 дней — окно бронирования, а 24 часа — срок отмены." },
        { q: "What borrowing rule applies to eligible library cardholders?", options: ["Eligible patrons get one free pass each month", "Each patron can hold two family passes a month", "Cardholders under 16 may check out a free pass", "Reserved passes must be used within 14 days"], ans: 0, why: "Действует лимит — один бесплатный пропуск в месяц для читателей от 16 лет; цифра «два» относится к числу взрослых и детей по одному пропуску." },
        { q: "Why must cardholders cancel an unused reservation at least 24 hours ahead?", options: ["To keep their monthly family pass eligibility", "So other residents have a chance to book it", "Because mobile barcodes deactivate automatically", "So staff can stop physical pass pickup in time"], ans: 1, why: "Отмена за 24 часа нужна, чтобы освободить слот для других горожан (other residents); о потере месячного лимита в объявлении не говорится." }
      ]
    },
    {
      id: "v16-rd4",
      title: "Notice · Dining Hall Allergy-Free Station",
      text: "COMMONS DINING SERVICES · NEW SIMPLE ZONE\n\nStarting Monday, West Commons will open the Simple Zone—a dedicated pantry free of peanuts, tree nuts, gluten, and shellfish. Students with documented food allergies may request free keycard access at the Dining Office (Room 112) Monday through Friday, 9:00 a.m.–4:00 p.m. To prevent cross-contact, guests are asked not to bring outside dishes or unwashed utensils into the station.",
      questions: [
        { q: "How can eligible students get permission to enter the Simple Zone?", options: ["By bringing clean dishes into West Commons", "By signing up at no cost inside Room 112", "By paying for a Simple Zone badge on Monday", "By showing allergy papers to pantry staff"], ans: 1, why: "Студенты с подтверждённой аллергией оформляют бесплатный доступ по ключ-карте в Dining Office (Room 112), а не за плату и не прямо в кладовой." },
        { q: "Why are outside dishes and unwashed utensils not allowed in the station?", options: ["Because West Commons runs this area on Mondays", "To keep allergens from mixing with safe food", "Because keycard access excludes personal dishes", "Because Dining Office staff cannot wash items"], ans: 1, why: "Запрет нужен, чтобы избежать перекрёстного попадания аллергенов (cross-contact), а не потому, что персонал не моет посуду." },
        { q: "When can students visit the Dining Office to submit an access request?", options: ["Only on Monday when the new pantry opens", "Monday through Friday from nine until four", "Every single day from 9:00 a.m. to 4:00 p.m.", "On weekdays after 4:00 p.m. in Room 112"], ans: 1, why: "Офис принимает заявки по будням с 9:00 до 16:00 (Monday through Friday); выходные и время после 16:00 не подходят." }
      ]
    },
    {
      id: "v16-rd5",
      title: "Schedule · Intercity Express Bus Holiday Service",
      text: "VALLEY EXPRESS BUS · WINTER HOLIDAY SERVICE\n• Dec 24 & Dec 31: Regular weekday departures until 6:00 p.m.; evening trips after 6:00 p.m. canceled.\n• Dec 25 & Jan 1: Sunday schedule (buses every 90 minutes, 8:30 a.m.–7:00 p.m.).\n• Baggage: One suitcase under the bus plus one carry-on free; extra bags $5.\n\nAdvance seat reservations are strongly advised for Dec 23 and Jan 3, when campus return traffic peaks.",
      questions: [
        { q: "How does bus service change on December 24 and December 31?", options: ["Buses switch to the 90-minute Sunday timetable", "Regular buses run by day, then stop after six", "Every weekday departure is suspended all day", "Evening riders must book seats after 6:00 p.m."], ans: 1, why: "24 и 31 декабря автобусы ходят по обычному буднему графику до 18:00, а вечерние рейсы отменены; интервал 90 минут действует 25 декабря и 1 января." },
        { q: "What is true about bus travel on January 1?", options: ["Evening departures after 6:00 p.m. are dropped", "Regular weekday buses run from 8:30 to 7:00", "Sunday-schedule coaches run every 90 minutes", "Campus return traffic peaks throughout the day"], ans: 2, why: "1 января действует воскресное расписание: автобусы ходят каждые 90 минут с 8:30 до 19:00; отмена после 18:00 касается 24 и 31 декабря." },
        { q: "Why does the notice advise booking seats ahead for January 3?", options: ["Coaches follow a reduced 90-minute holiday plan", "Campus return demand peaks as students head back", "Evening departures after 6:00 p.m. are dropped", "Extra luggage under the bus carries a $5 fee"], ans: 1, why: "3 января ожидается пик пассажиропотока из-за возвращения студентов на кампус (campus return traffic peaks), а не сокращённый праздничный график." }
      ]
    },
    {
      id: "v16-rd6",
      title: "Email · Peer Tutoring Sign-Up Confirmation",
      text: "From: Academic Success Center\nSubject: Your Weekly Calculus Study Partner\n\nHello,\nYou have been matched with senior tutor Maya Alvarez for weekly 50-minute Calculus I sessions on Tuesdays at 3:00 p.m. in Library Study Room 3B. Your first session begins next Tuesday, October 6. Please bring lecture notes and two homework problems you found tricky. If you need to reschedule, notify Maya at least 12 hours ahead; two unexcused absences pause automatic weekly bookings.",
      questions: [
        { q: "What should the student bring to Tuesday's tutoring session?", options: ["Printed proof of weekly Room 3B reservations", "Lecture notes and two challenging exercises", "A 12-hour reschedule note signed by Maya", "All completed Calculus I sheets from October 6"], ans: 1, why: "На занятие нужно принести конспект лекций и две сложные задачи из домашнего задания (two challenging exercises), а не всю выполненную работу." },
        { q: "What rule applies when a student needs to reschedule a session?", options: ["Email the Success Center before October 6", "Notify Maya at least half a day beforehand", "Cancel the Study Room 3B slot 50 minutes prior", "Ask Maya to pause upcoming weekly slots"], ans: 1, why: "О переносе нужно предупредить именно Майю минимум за 12 часов (half a day beforehand); 50 минут — это длительность занятия." },
        { q: "What happens if a student misses two sessions without giving notice?", options: ["Maya shifts future meetings out of Room 3B", "Recurring weekly bookings are temporarily paused", "The student loses Calculus tutoring permanently", "The student must alert Maya 12 hours afterward"], ans: 1, why: "После двух пропусков без уважительной причины автоматическое еженедельное бронирование временно приостанавливается (temporarily paused), а не отменяют курс навсегда." }
      ]
    }
  ];

  /* =========================================================================
     4. +12 LISTENING · ACADEMIC TALKS (голоса US/UK/CA/AU, 4 сбаланс. вопроса · ETS 2026)
     ========================================================================= */
  const NEW_TALKS = [
    {
      id: "v16-lt1",
      title: "Why Ancient Aqueducts Used Gentle Slopes",
      voice: "en-US-ChristopherNeural",
      script: "When travelers admire towering Roman stone arches striding across deep Mediterranean valleys, they naturally assume ancient aqueducts were mostly raised bridges. Actually, civil historians point out that over eighty percent of a typical Roman water channel ran underground inside covered stone conduits. Burying the channel protected city drinking water from scorching summer evaporation, falling debris, and enemy sabotage. Now, the real engineering marvel was not building tall stone arcades—it was keeping a remarkably gentle, uninterrupted downward slope purely by gravity, without mechanical pumps. On long routes like the famous aqueduct at Nîmes in southern France, the channel dropped barely twenty centimeters over an entire kilometer. Why was such precision critical? Well, if the grade tilted too steeply, fast-moving torrents scoured away the waterproof mortar lining within just a few seasons. Conversely, if the floor flattened out too much, sluggish water turned stagnant, grew algae, and deposited thick calcium crust that choked the pipe. Using simple wooden sighting frames filled with water, Roman surveyors held that delicate balance across fifty kilometers of hills—though maintenance crews still had to climb down inspection shafts regularly to chip mineral scale off the walls.",
      questions: [
        { q: "What is the professor mainly explaining in this talk?", options: ["Why Roman surveyors preferred raised stone arches over deep tunnels", "How Roman water channels relied on tunnels and exact grades", "Why southern France required mechanical pumps for valley routes", "How ancient cities filtered algae out of drinking supplies"], ans: 1, why: "Лекция объясняет, как римские акведуки в основном шли под землёй и поддерживали точный пологий уклон самотёком." },
        { q: "Why did Roman builders place most of an aqueduct below the ground surface?", options: ["To stop fast torrents from scouring stone arches overhead", "To help wooden sighting frames measure deep valley floors", "To increase water speed across flat sections near cities", "To shield supplies from heat loss, dirt, and willful damage"], ans: 3, why: "Подземные закрытые каналы защищали питьевую воду от летнего испарения, мусора и вражеского саботажа." },
        { q: "Why does the professor mention the aqueduct at Nîmes in southern France?", options: ["To show how slight a drop ancient surveyors held", "To give a case where steep grades stripped mortar fast", "To illustrate a bridge built with early mechanical pumps", "To point out a conduit abandoned due to calcium crust"], ans: 0, why: "Акведук в Ниме (перепад всего ~20 см на километр) иллюстрирует поразительно малый и точный уклон." },
        { q: "What ongoing upkeep did Roman aqueducts still require despite accurate engineering?", options: ["Surveyors had to rebuild wooden sighting frames across hills yearly", "Crews periodically raised flat floors to stop algae", "Workers entered shafts to clear hardened mineral scale", "Guards patrolled towering stone bridges to seal seasonal leaks"], ans: 2, why: "Даже при точном уклоне рабочим приходилось регулярно спускаться через смотровые шахты, чтобы сбивать известковый налёт со стенок." }
      ]
    },
    {
      id: "v16-lt2",
      title: "How Octopus Skin Changes Color Instantly",
      voice: "en-GB-SoniaNeural",
      script: "Watch an octopus glide across a rocky coral reef, and within a split second its skin can shift from speckled sand to dark swaying kelp or pale limestone. What genuinely puzzles marine biologists is a biological paradox: octopus eyes contain only one type of light-receptor pigment, meaning they are effectively color-blind—yet their camouflage matches surrounding hues with astonishing accuracy. So how do they pull that off? Look closely beneath the surface, and you find layered biological machinery. Thousands of tiny elastic pigment pouches called chromatophores sit just under the skin. Microscopic muscles tug each pouch wide open to flash red, yellow, or brown, or relax so it snaps back into an invisible dot. Directly underneath sit mirror-like cells that reflect ambient blue and green ocean light outward, letting the animal blend seamlessly with local water tones. Even more surprising, laboratory experiments revealed light-sensing proteins embedded right inside the skin itself. In other words, an octopus's arms can register local brightness shifts directly, without waiting for signals from the brain. Still, researchers do not yet fully understand how octopuses judge background hue so reliably without conventional color vision.",
      questions: [
        { q: "What is the main topic of the professor's lecture?", options: ["Why rocky coral reef kelp attracts color-blind ocean predators", "How octopus eyes detect red and yellow light under seawater", "How layered skin lets octopuses copy shades fast", "Why laboratory studies question whether octopuses use disguise"], ans: 2, why: "Лекция посвящена многослойному устройству кожи осьминога (хроматофоры, отражающие клетки, светочувствительные белки), обеспечивающему мгновенную маскировку." },
        { q: "How do chromatophores change the visible shades on an octopus's body?", options: ["Tiny muscular contractions stretch or shrink pigment sacs", "Reflective cells beneath the skin pump blue ink into pouches", "Relaxed fibers open wider to display red and yellow dots", "Brain receptors beam color cues straight onto pale limestone"], ans: 0, why: "Микроскопические мышцы растягивают эластичные пигментные мешочки (хроматофоры) или расслабляются, сжимая их обратно в точку." },
        { q: "Why does the professor discuss light-sensing proteins found inside octopus skin?", options: ["To prove that octopus eyes actually contain several color pigments", "To show how mirror cells reflect green ocean water", "To explain why camouflaged arms react slower than central brains", "To demonstrate that limbs can sense brightness on their own"], ans: 3, why: "Светочувствительные белки в самой коже показывают, что щупальца способны самостоятельно улавливать изменения яркости без команд мозга." },
        { q: "What scientific puzzle remains unresolved according to the end of the talk?", options: ["Whether tiny muscles can open red and brown sacs swiftly", "How an animal lacking color sight matches tones so reliably", "Why mirror cells only scatter ambient light near dark kelp", "Whether brain signals can ever override skin readings"], ans: 1, why: "Учёные до сих пор не до конца понимают, как животное без обычного цветового зрения так точно подбирает оттенки фона." }
      ]
    },
    {
      id: "v16-lt3",
      title: "The Economics of the Anchoring Effect",
      voice: "en-US-AriaNeural",
      script: "Imagine walking into a winter clothing shop and spotting a tailored wool coat right by the entrance priced at six hundred dollars. You immediately decide that is way over budget. Yet ten minutes later, when you see a two-hundred-dollar jacket on the next rack, it suddenly feels like an irresistible bargain. Behavioral economists call this mental shortcut the anchoring effect. Once our minds register an initial number—even an arbitrary or outrageous one—we unconsciously judge every later price relative to that starting reference point rather than estimating the item's objective value. What researchers found in classic lab experiments is even stranger: participants who first spun a rigged roulette wheel landing on a high number later guessed significantly larger figures for completely unrelated trivia questions! Naturally, retailers and service platforms harness anchoring everywhere. For example, restaurant menus often list one ultra-expensive specialty steak near the top, and software websites display a pricey premium tier beside a middle plan so the standard package looks reasonable by comparison. Interestingly, economists note that simply knowing about anchoring rarely eliminates it—which is why savvy shoppers decide their maximum budget before stepping inside.",
      questions: [
        { q: "What is the professor's primary purpose in this talk?", options: ["To show how an opening figure skews later worth estimates", "To explain why wool coats cost more near entrances", "To compare pricing tactics across restaurants and clothing shops", "To prove that studying economics eliminates biased buying habits"], ans: 0, why: "Главная цель лекции — объяснить психологический эффект якорения: первая увиденная цифра искажает все последующие оценки стоимости." },
        { q: "Why does the professor bring up a classic experiment with a rigged roulette wheel?", options: ["To show that casino players spend more on luxury clothing", "To clarify why menus place specialty steaks near the top", "To prove that even meaningless starting digits warp judgment", "To argue that shoppers ignore unrelated trivia while buying"], ans: 2, why: "Опыт с подкрученной рулеткой показывает, что даже совершенно случайное и несвязанное с темой число всё равно сдвигает последующие оценки." },
        { q: "How do online software sites commonly apply the anchoring principle?", options: ["They hide pricey premium tiers until buyers check their budget", "They show a costly top option so mid-tiers seem fair", "They list their cheapest package first to sell luxury tiers", "They let shoppers pick a strict budget cap before browsing"], ans: 1, why: "Дорогой премиальный тариф рядом со средним служит «якорем», делая стандартный пакет более разумным и привлекательным." },
        { q: "What practical takeaway does the professor offer at the conclusion?", options: ["Picking a spending cap beforehand helps counter the bias", "Learning how anchoring operates completely cures pricing errors", "Comparing two store racks reveals a coat's real worth", "High starting numbers only influence inexperienced shoppers"], ans: 0, why: "Поскольку одно лишь знание об эффекте редко отменяет его, разумные покупатели заранее определяют свой максимальный бюджет до входа в магазин." }
      ]
    },
    {
      id: "v16-lt4",
      title: "Why Tree Rings Reveal Past Droughts",
      voice: "en-CA-LiamNeural",
      script: "When historians look for rainfall records from a thousand years ago, written weather diaries rarely exist. Fortunately, temperate forests keep their own remarkably faithful calendar. Every spring and summer, trees in seasonal climates add a fresh band of woody cells just beneath the bark, producing concentric annual rings. Rather than chopping down ancient trees to see them, researchers use a thin hollow drill called an increment borer to pull out a pencil-thin core, leaving the tree unharmed. Because cell expansion depends heavily on water and warmth, wide bands generally record lush, rainy summers, whereas razor-thin rings signal harsh drought or unseasonably cold spells. Now, how do dendrochronologists push climate timelines back beyond any single tree's lifespan? They use a clever technique called cross-dating. Scientists match overlapping sequences of thick and thin rings—much like aligning unique barcodes—connecting living mountain pines with preserved timber beams inside historic farmhouses and ancient cliff dwellings. Using that bridge, labs have built uninterrupted regional drought timelines stretching back over eight thousand years. Still, specialists caution that tropical trees near the equator rarely form crisp rings, because steady year-round warmth eliminates distinct growing seasons.",
      questions: [
        { q: "What is the main focus of this talk?", options: ["Why written weather diaries are scarce in temperate zones", "How ancient builders selected timber for cliff dwellings", "Why tropical forests grow faster than mountain pines", "How labs extract long-term climate history from annual wood growth"], ans: 3, why: "Основная тема — как дендрохронологи считывают историю засух и климата по годичным кольцам деревьев на тысячи лет назад." },
        { q: "How do researchers inspect rings inside living ancient pines without killing them?", options: ["By scanning natural barcode patterns across the outer bark", "By extracting a slim core with a hollow tool", "By peeling off only the single newest spring layer inside", "By matching photographs of fallen limbs with house beams"], ans: 1, why: "Учёные извлекают тонкий, как карандаш, образец древесины с помощью полого бура (increment borer), не повреждая дерево." },
        { q: "Why does the professor compare overlapping ring sequences to unique barcodes?", options: ["To show why narrow bands mark unusually rainy summers", "To explain how increment borers date timber without taking cores", "To contrast historic wooden farmhouses with modern weather diaries", "To illustrate how shared patterns join live and old wood"], ans: 3, why: "Сравнение со штрих-кодами поясняет метод перекрёстного датирования (cross-dating), стыкующий кольца живых деревьев со старинными балками." },
        { q: "What geographic limit on tree-ring climate dating does the professor mention?", options: ["Mountain pines rarely survive long enough for long regional timelines", "Historic beams older than eight thousand years lose thin bands", "Equatorial trees seldom form crisp bands due to steady heat", "Cold northern spells stop temperate trees making bark"], ans: 2, why: "У тропических деревьев вблизи экватора круглый год тёплый климат без выраженных сезонов, поэтому чёткие годичные кольца почти не образуются." }
      ]
    },
    {
      id: "v16-lt5",
      title: "How Concert Halls Shape Acoustics",
      voice: "en-GB-RyanNeural",
      script: "Have you ever noticed how a symphony orchestra sounds lush and enveloping in one auditorium yet dry or muddy in another? When acoustic engineers design a hall, one metric stands above almost all others: reverberation time—the brief interval it takes for sound waves bouncing off walls and ceilings to fade into silence. Crucially, the ideal duration depends on what is happening onstage. For spoken lectures or stage drama, engineers aim for a brisk decay under one second so rapid consonants stay razor-sharp. Symphonic music, however, blooms around two full seconds, letting violin and cello notes blend smoothly midair. Now, here is a surprising lesson from architectural history. Many nineteenth-century 'shoebox' halls—narrow rectangles lined with ornate side balconies—still outperform sleek modern fan-shaped arenas. Why? Because closely spaced parallel walls bounce early reflections straight into listeners' left and right ears, creating an immersive sense of warmth and width. By contrast, wide fanning walls scatter sound toward the back instead of sideways. Even so, modern multi-purpose halls have found an ingenious compromise: motorized acoustic curtains and adjustable ceiling canopies that reshape reverberation in minutes between a morning speech and an evening symphony.",
      questions: [
        { q: "What is the professor mainly discussing in this lecture?", options: ["Why nineteenth-century violins sound louder than modern strings", "How stage actors project spoken consonants inside wide fan arenas", "How room shape and sound decay guide hall acoustics", "Why ornate side balconies fell out of favor in modern venues"], ans: 2, why: "Лекция посвящена тому, как время реверберации и форма зала определяют качество звучания речи и симфонической музыки." },
        { q: "According to the professor, why do spoken lectures need a shorter reverberation time than orchestras?", options: ["Long echoes prevent violin and cello notes from blending smoothly", "Brief sound decay keeps individual spoken words clear and crisp", "Rapid consonants bounce sideways off parallel walls too loudly", "Lecturers perform mostly inside narrow nineteenth-century halls"], ans: 1, why: "Короткое затухание (менее секунды) не даёт звукам наслаиваться и сохраняет чёткость согласных и слогов в речи." },
        { q: "Why does the professor contrast traditional shoebox halls with wide fan-shaped arenas?", options: ["To show why close parallel walls send richer side sound to guests", "To argue that fan arenas keep spoken lectures under one second", "To prove that ornate balconies block waves from back seats", "To explain why engineers stopped building rectangular venues"], ans: 0, why: "Сравнение показывает преимущество узких параллельных стен: они быстро посылают боковые отражения к слушателям, создавая объём, тогда как веерные стены уводят звук назад." },
        { q: "How do contemporary multi-use venues adapt one space for both speeches and concerts?", options: ["They seat orchestral guests closer to side balconies", "They angle parallel walls outward before every evening symphony", "They rely on microphones instead of adjusting hall reverberation", "They shift powered drapes and ceiling panels to tune decay"], ans: 3, why: "Современные многофункциональные залы используют моторизованные акустические шторы и подвижные потолочные экраны для быстрой настройки реверберации." }
      ]
    },
    {
      id: "v16-lt6",
      title: "How Mycorrhizal Fungi Help Forests Share Nutrients",
      voice: "en-AU-NatashaNeural",
      script: "Stroll through a quiet pine forest, and every tree looks like a solitary rival competing fiercely for sunlight, space, and soil moisture. Beneath the carpet of fallen needles, however, forest ecologists have uncovered an intricate biological marketplace. Wrapped around and woven directly inside tree roots are vast underground webs of hair-thin fungal filaments called mycorrhizae. This partnership is a classic mutual trade. Because fungi lack chlorophyll and cannot manufacture sugars from sunlight, trees pump up to thirty percent of their photosynthetic carbon straight down to their fungal partners. In exchange, microscopic fungal threads penetrate tiny soil crevices far narrower than coarse tree roots can enter, scavenging scarce phosphorus and nitrogen and delivering those minerals upward. Even more striking, isotope-tracing studies show that when neighboring trees link into the same fungal web, carbon can move from sunlit canopy giants toward struggling shaded seedlings below—a pattern journalists famously nicknamed the 'wood wide web.' That said, ecologists today urge caution against overly romantic metaphors: fungi are not generous charities; they actively route nutrients toward whichever host roots offer the best sugar payoff in return.",
      questions: [
        { q: "What is the main topic of the talk?", options: ["The underground trade linking woodland trees and root fungi", "Why pine trees drop thick needles to block competing forest seedlings", "How journalists discovered chlorophyll inside hair-thin soil threads", "Why tall pines stop absorbing moisture from needles"], ans: 0, why: "Основная тема — взаимовыгодный обмен питательными веществами между деревьями и микоризными грибами под землёй." },
        { q: "Why are mycorrhizal filaments better at collecting certain soil minerals than tree roots alone?", options: ["They produce extra chlorophyll to pull nitrogen from pine needles", "They convert up to thirty percent of soil moisture into pure sugar", "They anchor shaded seedlings closer to bright canopy sunlight", "Their tiny strands enter gaps coarse roots cannot reach"], ans: 3, why: "Тончайшие нити грибницы проникают в микропоры почвы, недоступные для более толстых корней деревьев, добывая фосфор и азот." },
        { q: "Why does the professor mention the nickname 'wood wide web'?", options: ["To prove that forest fungi act purely as selfless charities below", "To explain how tree roots weave together without fungal filaments", "To label shared root links that shift carbon among trees", "To argue that shaded seedlings feed sugar to tall pines"], ans: 2, why: "Прозвище 'wood wide web' относится к общей грибной сети, по которой углерод может перетекать от освещённых взрослых деревьев к затенённым саженцам." },
        { q: "What misconception about forest fungi does the professor correct at the end?", options: ["That mycorrhizae supply phosphorus and nitrogen to pine roots", "That fungi share nutrients out of kindness instead of mutual gain", "That isotope studies can trace carbon moving beneath needles", "That trees transfer part of their sunlight-made sugars below"], ans: 1, why: "Экологи предостерегают от романтизации: грибы не благотворители, они направляют минералы тем деревьям, которые выгоднее платят сахарами." }
      ]
    },
    {
      id: "v16-lt7",
      title: "Why Airports Put Shops After Security",
      voice: "en-US-JennyNeural",
      script: "Next time you fly through a modern international hub, pay attention to the floor plan right after you collect your shoes and laptop from the security belt. Notice how the main walkway rarely runs straight to the departure gates? Instead, it sweeps in a gentle curve straight through brightly lit duty-free shops, bookstores, and cafés. Terminal architects and retail psychologists refer to this layout as the 'golden hour' strategy. Behavioral studies of air travelers reveal a sharp emotional curve during every trip. While hauling luggage to check-in counters and waiting in long security queues, passengers experience peak anxiety and tunnel vision—meaning they walk straight past pre-security storefronts without even registering what is for sale. The instant they clear screening and confirm their boarding gate on an overhead monitor, however, stress plummets. That relief opens a relaxed window of roughly forty to sixty minutes when travelers feel ready to browse gifts, buy snacks, or treat themselves to coffee. Meanwhile, curving the corridor gently prevents a monotonous hallway and keeps upcoming storefronts continuously facing oncoming foot traffic—though designers must still keep clear sightlines to gate signs so anxious flyers never feel trapped or disoriented.",
      questions: [
        { q: "What is the professor mainly explaining in this lecture?", options: ["Why international hubs need wider security lanes for laptops", "How traveler psychology guides shop layouts past terminal checkpoints", "Why duty-free shops close roughly forty minutes before takeoff", "How overhead flight monitors reduce delays at check-in lines"], ans: 1, why: "Лекция объясняет, как психология пассажиров после досмотра определяет расположение и изогнутую планировку магазинов в аэропортах." },
        { q: "Why do airport stores located before security checkpoints attract far fewer buyers?", options: ["Curved pre-security hallways hide storefronts from oncoming walkers", "Pre-security zones lack cafés, bookstores, and shops", "Flyers feel too tense in lines to notice nearby displays", "Overhead flight monitors are visible only inside check-in lobbies"], ans: 2, why: "До контроля пассажиры испытывают пик стресса и «туннельное зрение» из-за багажа и очередей, поэтому почти не замечают витрины." },
        { q: "What does the 'golden hour' refer to in terminal design?", options: ["The hectic hour travelers spend clearing check-in and bag drops", "A calm post-screening spell ripe for casual browsing", "The final boarding period right after cabin doors close tightly", "The busy midday shift when duty-free corridors dim bright lights"], ans: 1, why: "«Золотой час» — это спокойный интервал (40–60 минут) после досмотра и проверки гейта, когда стресс падает и люди охотнее покупают." },
        { q: "Why does the professor mention clear sightlines to departure gate signs?", options: ["To show why curving corridors are being replaced by straight halls", "To explain how shops nudge travelers past cafés", "To illustrate how architects slow fast foot traffic near queues", "To note a layout safeguard keeping flyers from feeling lost"], ans: 3, why: "Чёткая видимость указателей на выходы к самолётам нужна, чтобы изогнутый торговый маршрут не вызывал у пассажиров тревоги и ощущения ловушки." }
      ]
    },
    {
      id: "v16-lt8",
      title: "How Peat Bogs Preserve Ancient Artifacts",
      voice: "en-GB-SoniaNeural",
      script: "Archaeologists excavating ancient settlements usually find only stone blades, fired pottery, and corroded metal, because softer organic objects—woven wool cloaks, carved wooden bowls, and leather boots—rot into soil within years. Yet across Ireland, Denmark, and northern Britain, waterlogged peat bogs have astonished historians by preserving Iron Age boats, butter casks, and finely stitched garments that appear almost freshly made after two thousand years. How does a muddy swamp act like a museum vault? Three natural factors lock together. First, dense stagnant water seals out atmospheric oxygen, starving the aerobic bacteria and fungi that normally digest plant and animal fibers. Second, thick mats of decaying sphagnum moss release weak organic acids—similar to mild vinegar—which tan leather and suppress microbial enzymes. Third, chilly northern ground temperatures slow down chemical breakdown dramatically. Together, these conditions turn bogs into priceless accidental time capsules of ordinary daily life. There is, however, one ironic drawback to that acidity: while bog acids preserve skin, hair, and wool remarkably well, they gradually dissolve calcium phosphate, often turning buried animal and human bones soft and rubbery—or erasing skeletons completely.",
      questions: [
        { q: "What is the main subject of this talk?", options: ["Why ancient stone blades outlast Iron Age pottery across Europe", "How northern artisans stitched wool cloaks and boots", "The natural conditions that halt organic decay inside swamps", "Why archaeologists excavate peat swamps more often than dry towns"], ans: 2, why: "Основная тема — три природных фактора (отсутствие кислорода, кислоты мха и холод), благодаря которым торфяники консервируют древнюю органику." },
        { q: "How does stagnant bog water help stop wooden tools and cloth from decaying?", options: ["It rinses weak organic acids off buried leather and wool", "It freezes northern ground solid across all four seasons", "It coats buried wooden bowls in tough calcium phosphate", "It seals off air needed by microbes that digest soft fibers"], ans: 3, why: "Стоячая вода перекрывает доступ кислорода и лишает аэробные бактерии и грибы возможности разлагать органические волокна." },
        { q: "Why does the professor compare compounds from decaying sphagnum moss to mild vinegar?", options: ["To illustrate the gentle acidity that slows rot", "To explain why villagers stored butter casks in swamps", "To contrast bog preservation with dry pottery sites", "To show how stagnant water blocks oxygen near moss"], ans: 0, why: "Сравнение со слабым уксусом поясняет действие мягких органических кислот сфагнума, которые дубят кожу и подавляют ферменты микробов." },
        { q: "What surprising limitation of peat-bog preservation does the professor describe?", options: ["Chilly northern soil makes woven wool cloaks crumble once dug up", "Aerobic fungi still break down wooden boats within years", "Acidic swamp chemistry softens or erases skeletal remains", "Sphagnum moss corrodes stone blades and fired clay bowls"], ans: 2, why: "Ироничный минус кислой среды торфяников: отлично сохраняя кожу и шерсть, кислоты вымывают кальций и размягчают или полностью растворяют кости." }
      ]
    },
    {
      id: "v16-lt9",
      title: "The Paradox of Choice in Everyday Decisions",
      voice: "en-US-GuyNeural",
      script: "Ask almost any shopper whether having thirty flavors of jam or fifty streaming series is better than having six, and they will quickly say more choice means more freedom. Yet a famous behavioral study at an upscale California grocery store turned that intuition upside down. Over two weekends, researchers set up a jam-tasting booth: on one day it displayed twenty-four gourmet varieties, and on another day only six. Sure enough, sixty percent of passing shoppers stopped to sample the huge display, compared with forty percent at the smaller table. Here is the twist, though: among people who stopped at the twenty-four-jar table, barely three percent actually bought jam, whereas thirty percent of visitors at the six-jar table made a purchase—a tenfold jump in sales! Psychologists call this the paradox of choice. Once alternatives pass a comfortable threshold, comparing tiny trade-offs drains mental energy, triggers fear of picking wrong, and leads buyers either to freeze and walk away or to second-guess their purchase afterward. Still, later follow-up studies revealed a nuance: choice overload strikes hardest among unfamiliar browsers, whereas experienced connoisseurs who already know their preferences genuinely enjoy large assortments.",
      questions: [
        { q: "What is the professor mainly illustrating in this talk?", options: ["Why upscale California supermarkets sell gourmet varieties faster", "How excessive options can stall buying and lower content", "Why streaming platforms limit weekly releases to six new shows", "How free food tasting booths boost store foot traffic on weekends"], ans: 1, why: "Лекция объясняет «парадокс выбора»: избыток альтернатив вызывает усталость, паралич решения и снижение удовлетворённости покупкой." },
        { q: "What unexpected contrast emerged between the two jam-tasting displays?", options: ["The smaller booth drew fewer tasters yet converted far more buyers", "The larger display attracted fewer browsers and higher jar sales", "Visitors sampling twenty-four jams bought ten times as many jars", "Shoppers ignored the six-flavor booth because varieties felt limited"], ans: 0, why: "К стенду с 6 вкусами подходило меньше людей (40% против 60%), но долю покупок он дал в 10 раз выше (30% против 3%)." },
        { q: "Why does the professor mention second-guessing a purchase afterward?", options: ["To explain why sixty percent of shoppers stopped to taste jam", "To show why connoisseurs avoid shopping at small tasting booths", "To prove cheaper gourmet jars cause less regret", "To note a lingering downside of weighing too many picks"], ans: 3, why: "Сомнения после покупки — один из негативных эффектов перегрузки выбором, когда покупатель боится, что среди десятков вариантов был лучше." },
        { q: "What qualification did later research add to the paradox of choice?", options: ["Seasoned enthusiasts with clear tastes truly welcome wide arrays", "Unfamiliar browsers buy eagerly when thirty flavors appear", "Overload disappears completely whenever free samples sit out", "Six jam jars convert best even among experienced shoppers"], ans: 0, why: "Последующие исследования уточнили: перегрузка выбором сильнее всего бьёт по новичкам, тогда как знатоки с чёткими предпочтениями ценят большой ассортимент." }
      ]
    },
    {
      id: "v16-lt10",
      title: "Why High-Altitude Bakeries Adjust Recipes",
      voice: "en-CA-LiamNeural",
      script: "Suppose an accomplished pastry chef moves from a coastal city up to Denver, Colorado—more than sixteen hundred meters above sea level—and bakes a favorite chocolate cake using the exact same recipe. Surprisingly, the cake often puffs up dramatically in the oven, then collapses into a dense, dry crater. What went wrong? Food scientists point straight to physics: lower atmospheric pressure. High in the mountains, the air column overhead is thinner, so less external pressure presses down on rising batter. As a result, carbon dioxide bubbles released by baking powder expand far faster than usual. The cake inflates rapidly before heat finishes firming up the flour-and-egg framework; once overstretched pockets pop, the center caves in. Meanwhile, thinner air also lowers water's boiling point, causing liquid to steam off earlier and leaving the crumb parched and overly sweet as sugar concentrates. Experienced mountain bakers solve all three effects together: they reduce baking powder slightly, raise oven heat briefly so protein structures set sooner, add extra tablespoons of milk or water, and trim a bit of sugar—since sugar actually weakens gluten strands.",
      questions: [
        { q: "What is the main topic of this talk?", options: ["Why coastal chefs prefer chocolate recipes over mountain loaves", "How concentrated sugar alters gluten strength at sea level", "How thinner mountain air disrupts baking and how cooks adapt recipes", "Why ovens in Colorado heat unevenly compared with coastal kitchens"], ans: 2, why: "Лекция объясняет, как пониженное атмосферное давление в горах портит стандартную выпечку и какими корректировками рецепта это исправляют." },
        { q: "Why does a standard sea-level cake frequently sink in the middle at high elevation?", options: ["Cooler boiling water stops flour and eggs from mixing evenly", "Extra milk makes rising carbon dioxide bubbles overly heavy", "Stronger mountain air crushes fragile pockets during baking", "Gas swells and bursts before the batter sets firm"], ans: 3, why: "При низком давлении пузырьки газа раздуваются и лопаются слишком быстро — до того, как успеет схватиться каркас из муки и яиц." },
        { q: "Why does the professor mention that water boils at a lower temperature in the mountains?", options: ["To show why mountain cooks lower oven heat early", "To explain why high-elevation cakes lose fluid and turn dry", "To clarify how carbon dioxide escapes from dry baking powder", "To argue that Denver kitchens need sealed steam ovens for pastry"], ans: 1, why: "Более низкая точка кипения воды приводит к раннему испарению влаги, из-за чего мякиш пересыхает и сахар концентрируется." },
        { q: "Besides cutting leavening and adding liquid, why do mountain bakers reduce sugar slightly?", options: ["Sugar drops atmospheric pressure in mountain ovens", "Extra sugar stops carbon dioxide bubbles from expanding too fast", "Sugar traps excess steam and leaves the cake crumb soggy inside", "Cutting sugar curbs sweetness and keeps gluten stronger"], ans: 3, why: "Уменьшение сахара одновременно компенсирует его концентрацию при испарении влаги и укрепляет каркас теста, так как сахар ослабляет нити клейковины." }
      ]
    },
    {
      id: "v16-lt11",
      title: "How Bioluminescence Works in Deep-Sea Fish",
      voice: "en-US-ChristopherNeural",
      script: "Drop below two hundred meters in the open ocean, and bright sunlight fades into an endless blue twilight where photosynthesis stops completely. Yet marine expeditions have found that roughly three-quarters of animals living in this dark midwater zone generate their own eerie blue-green glow—a biochemical process called bioluminescence. Think of it as nature's most efficient cold lamp. Whereas a classic incandescent bulb wastes nearly ninety percent of its electricity as heat, mixing a light-emitting compound called luciferin with an enzyme called luciferase converts almost all released energy cleanly into visible light. Why do deep-sea creatures invest precious calories into glowing? Survival functions vary dramatically. Some stealthy predators, like anglerfish, dangle glowing lures in front of their jaws to draw curious prey within striking range. Even cleverer is a defensive tactic called counter-illumination used by tiny hatchetfish. Looking upward from deeper water, predators normally spot dark silhouettes against dim daylight overhead. By tuning faint light organs along their bellies to match that exact downward brightness, hatchetfish effectively erase their own shadow—turning a bright beam into an invisibility cloak.",
      questions: [
        { q: "What is the professor's primary focus in this talk?", options: ["How marine life makes cold glow to hunt and hide", "Why photosynthesis stops two hundred meters below waves", "How anglerfish outswim smaller hunters in dark water", "Why incandescent bulbs emit warmer tones than luciferin"], ans: 0, why: "Лекция объясняет биохимический механизм эффективного холодного свечения глубоководных животных и его роли в охоте и маскировке." },
        { q: "Why does the professor compare bioluminescence to a classic incandescent bulb?", options: ["To show that living sea creatures generate bright white glare", "To stress how little energy the organic reaction wastes as heat", "To explain why deep fish spend ninety percent of calories glowing", "To argue that marine enzymes require electric currents to shine"], ans: 1, why: "Сравнение с лампой накаливания (теряющей ~90% энергии на тепло) подчёркивает, что биолюминесценция почти всю энергию превращает в чистый свет." },
        { q: "How do hatchetfish use light organs along their undersides to avoid hunters below?", options: ["They dangle bright belly lures to pull smaller fish near jaws", "They flash sudden blue beams that temporarily blind deep hunters", "They match dim overhead brightness to erase their dark outline", "They reflect strong ocean sunlight below two hundred meters"], ans: 2, why: "Рыбы-топорики подстраивают слабое свечение на брюшке под тусклый свет сверху (контриллюминация), стирая собственный тёмный силуэт." },
        { q: "What does the talk indicate about how widespread bioluminescence is in the midwater zone?", options: ["Only stealthy deep predators like anglerfish possess glowing organs", "Roughly seventy-five percent of animals at that depth make living glow", "Almost every deep species relies on photosynthesis to fuel luciferin", "Fewer than two hundred deep-ocean fish can tune belly brightness"], ans: 1, why: "Около трёх четвертей (~75%) животных этой глубоководной сумеречной зоны способны вырабатывать собственный свет." }
      ]
    },
    {
      id: "v16-lt12",
      title: "Why Roundabouts Cut Intersection Accidents",
      voice: "en-AU-NatashaNeural",
      script: "Drivers encountering a modern circular roundabout for the first time often feel uneasy about merging into moving traffic without a red or green signal. Yet traffic safety studies across Europe, Australia, and North America report striking numbers: replacing a standard four-way signalized intersection with a single-lane roundabout cuts fatal and severe-injury collisions by more than seventy percent. Two straightforward geometric features drive that safety gain. First, curved entry lanes physically compel every approaching car to slow down to roughly twenty-five kilometers per hour, giving motorists extra reaction time and dramatically softening any impact. Second, because all vehicles travel one way around a central island, left turns across oncoming traffic disappear entirely—eliminating high-speed head-on and side-impact T-bone crashes, the deadliest accidents at normal crossroads. On top of safety, roundabouts slash electricity and maintenance costs and keep traffic flowing smoothly during city power outages. Naturally, roundabouts are not a universal cure-all: they require slightly more land at corners than compact signal poles, and engineers must position striped crosswalks a car-length back from the entry ring so pedestrians cross safely while drivers look straight ahead.",
      questions: [
        { q: "What is the main point of the talk?", options: ["Circular roads cut severe crashes via layout yet involve trade-offs", "Signalized crossroads keep drivers calmer than circular lanes", "European cities remove traffic lights mainly to cut storm power bills", "Curved entry lanes allow motorists to merge faster without slowing down"], ans: 0, why: "Главная мысль: круговые развязки резко снижают тяжёлые ДТП благодаря своей геометрии, хотя требуют чуть больше места и грамотных пешеходных переходов." },
        { q: "How does one-way circular movement eliminate the most dangerous intersection crashes?", options: ["It lets drivers turn left above twenty-five kilometers per hour", "It relies on central traffic poles to separate opposing lanes", "It removes the need for striped crosswalks near busy corners", "It bars crossing opposite lanes, ending head-on hits"], ans: 3, why: "Одностороннее движение вокруг островка убирает левые повороты через встречный поток, исключая лобовые и боковые (T-bone) столкновения." },
        { q: "Why does the professor mention city power outages?", options: ["To warn that circular lanes turn unsafe whenever lights fail", "To explain why compact signal poles need less corner land", "To highlight an extra practical benefit over electric traffic lights", "To prove that seventy percent of crashes happen in blackouts"], ans: 2, why: "Упоминание отключений электроэнергии иллюстрирует дополнительный практический плюс: без светофоров движение на кольце продолжает идти плавно." },
        { q: "Why do engineers place pedestrian crosswalks slightly back from the roundabout ring?", options: ["So walkers cross where motorists still look forward, not sideways", "So cars can accelerate past twenty-five kilometers per hour before merging", "To save corner space needed for wide single-lane circular islands", "To keep pedestrians away from electricity lines powering signs"], ans: 0, why: "Переход выносят на длину машины от кольца, чтобы пешеходы переходили дорогу там, где водители смотрят прямо вперёд, а не в сторону при вливании в поток." }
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
        { q: "Which printing equipment will be out of service tomorrow morning?", options: ["The upstairs black-and-white library units", "The downstairs machines that print in color", "The machines at the Student Union counter", "Every library printer until noon for updates"], ans: 1, why: "На обновление ПО с 8:00 до 11:30 уходят только цветные принтеры на первом этаже (downstairs machines that print in color); ч/б принтеры на 2-м этаже работают как обычно." },
        { q: "What option is available for students needing color copies before noon?", options: ["Printing on the library's upper level free", "Using the Student Union desk on regular credit", "Waiting until 11:30 when upper printers open", "Paying a surcharge at the Student Union desk"], ans: 1, why: "Для цветной печати до полудня можно воспользоваться Student Union Copy Desk по обычному кампусному счёту (regular credit) без доплаты." }
      ]
    },
    {
      id: "v16-la2",
      title: "History Lecture Room Relocation",
      voice: "en-GB-RyanNeural",
      script: "Quick update for students enrolled in Modern European History 202. Because heating pipes in Auditorium B are being repaired today, our 2:00 p.m. lecture will meet in Humanities Hall, Room 315 instead. Please bring your syllabus, as Professor Grant will hand out midterm review guides during the last ten minutes of class.",
      questions: [
        { q: "Why has today's History 202 lecture been relocated?", options: ["A special review session required Room 315", "The usual hall needs work on its heating lines", "Humanities Hall is undergoing pipe work at 2:00", "History 202 enrollment outgrew Auditorium B"], ans: 1, why: "Лекцию перенесли из Auditorium B в Humanities Hall 315 из-за ремонта труб отопления (work on its heating lines), а не из-за нехватки мест." },
        { q: "What will happen during the final ten minutes of today's class?", options: ["Students will turn in their course syllabus", "Prof. Grant will pass out midterm study sheets", "The class will move back to Auditorium B soon", "The professor will gather old review sheets"], ans: 1, why: "В последние 10 минут профессор Грант раздаст материалы для подготовки к промежуточному экзамену (midterm study sheets)." }
      ]
    },
    {
      id: "v16-la3",
      title: "Campus Farmers Market Opening Day",
      voice: "en-US-AriaNeural",
      script: "The spring Campus Farmers Market returns this Thursday from 11:00 a.m. to 3:00 p.m. on the North Quad. Local growers will sell fresh berries, honey, bread, and potted herbs. Please note that while most stands accept debit cards, two small orchard stands are cash-only—an ATM is located just inside the Dining Commons entrance.",
      questions: [
        { q: "When and where will the Campus Farmers Market take place?", options: ["Early Thursday right inside Dining Commons", "Late morning until three Thursday on North Quad", "Every spring Thursday past 3:00 p.m. on North Quad", "All day this Thursday by the Dining Commons"], ans: 1, why: "Ярмарка пройдёт в этот четверг с 11:00 до 15:00 на North Quad; в Dining Commons находится только банкомат." },
        { q: "Why does the speaker mention the ATM inside Dining Commons?", options: ["Most local booths on the Quad reject debit cards", "Two small orchard booths take cash exclusively", "Buying fresh herbs requires cash at the gate", "Card machines fail outside the Dining Commons"], ans: 1, why: "Банкомат упомянут потому, что два небольших фруктовых стенда (two small orchard booths) принимают только наличные, хотя большинство точек берёт карты." }
      ]
    },
    {
      id: "v16-la4",
      title: "Swimming Pool Early Closure",
      voice: "en-CA-LiamNeural",
      script: "Please note a schedule adjustment at the Campus Aquatics Center. This Friday, the main lap pool will close two hours early at 6:00 p.m. so staff can set up lane timers for Saturday's collegiate swim meet. The weight room and indoor running track upstairs will remain open until their regular 10:00 p.m. closing time.",
      questions: [
        { q: "Why will the main lap pool close earlier than usual on Friday?", options: ["The entire Aquatics building shuts at 6:00 p.m.", "Workers must set up racing timers for Saturday", "Saturday's swim competition shifted to Friday", "Repairs on the upstairs track affect the pool"], ans: 1, why: "Бассейн закроют в пятницу в 18:00, чтобы персонал успел установить таймеры на дорожках (set up racing timers) к субботним соревнованиям." },
        { q: "What stays open until 10:00 p.m. at the Aquatics Center on Friday?", options: ["The main lap pool once timing gear is ready", "The upper-floor strength room and indoor track", "Only the warm-up lanes for the swim meet", "All ground-level pools on a regular schedule"], ans: 1, why: "До обычного закрытия в 22:00 продолжат работать тренажёрный зал и беговая дорожка наверху (strength room and indoor track)." }
      ]
    },
    {
      id: "v16-la5",
      title: "Student ID Card Photo Update",
      voice: "en-US-GuyNeural",
      script: "Reminder to all graduating seniors and transfer students whose campus ID cards expire in May: you can upload a fresh headshot through the Campus Card portal starting today instead of waiting in line at the Registrar's Office. Approved cards will be ready for pickup three business days later—just bring your old card to swap it at no cost.",
      questions: [
        { q: "How can students with expiring IDs avoid waiting at the Registrar's Office?", options: ["By collecting an approved card three days early", "By submitting a new photo via the Card portal", "By trading in their expired ID card during May", "By asking graduating seniors to file card forms"], ans: 1, why: "Чтобы не стоять в очереди в Registrar's Office, можно уже сегодня загрузить новое фото через Campus Card portal." },
        { q: "What must students bring when collecting their replacement ID card?", options: ["A printed portrait for the Registrar's Office", "Their old campus card for a free exchange", "Payment for three business days of processing", "Transfer forms proving their card ends in May"], ans: 1, why: "При получении новой карты нужно просто принести старую (old campus card) для бесплатного обмена; платить за оформление не требуется." }
      ]
    },
    {
      id: "v16-la6",
      title: "Evening Shuttle Extra Stop Added",
      voice: "en-AU-NatashaNeural",
      script: "Starting Monday, the Evening Safe-Ride Shuttle is adding a new stop directly outside the East Wing Music Building at fifteen and forty-five minutes past every hour from 7:00 p.m. until midnight. Students do not need to book ahead—simply show your student ID to the driver when boarding.",
      questions: [
        { q: "How often will the Evening Shuttle stop outside the Music Building?", options: ["Every fifteen minutes until midnight on weekdays", "Every thirty minutes from seven until midnight", "Once every forty-five minutes after sunset", "Once an hour whenever students book a ride"], ans: 1, why: "Автобус останавливается в :15 и :45 каждого часа, то есть каждые 30 минут с 19:00 до полуночи, а не каждые 15 или 45 минут." },
        { q: "What do students need to do in order to ride the Evening Shuttle?", options: ["Book a seat online before 7:00 p.m. on Monday", "Show a valid student ID upon getting aboard", "Wait indoors inside the Music Building lobby", "Confirm their shuttle booking with the driver"], ans: 1, why: "Предварительная бронь не нужна — достаточно показать водителю студенческий ID при посадке (upon getting aboard)." }
      ]
    },
    {
      id: "v16-la7",
      title: "Career Center Resume Review Drop-In",
      voice: "en-GB-SoniaNeural",
      script: "Preparing for next week's Summer Internship Fair? The Career Center is hosting quick fifteen-minute resume reviews this Wednesday from 1:00 to 4:30 p.m. in the Student Center Atrium. No appointment is needed, though please bring a printed copy so advisors can mark edits directly in pen.",
      questions: [
        { q: "Why does the Career Center ask students to bring a printed resume?", options: ["Internship Fair hosts collect paper copies", "Advisors want to note changes directly in ink", "It confirms a student made a Wednesday appointment", "Staff file every resume copy until 4:30 p.m."], ans: 1, why: "Распечатка нужна, чтобы консультанты могли сразу писать правки на листе ручкой (note changes directly in ink), а не для сдачи работодателям." },
        { q: "What detail is given about Wednesday's resume review sessions?", options: ["They happen during next week's hiring fair", "Fifteen-minute reviews need no prior booking", "Students must reserve a 1:00–4:30 appointment", "Advisors run 45-minute meetings in the Atrium"], ans: 1, why: "Короткие 15-минутные разборы проходят в эту среду без предварительной записи (no prior booking); ярмарка стажировок будет на следующей неделе." }
      ]
    },
    {
      id: "v16-la8",
      title: "Dormitory Fire Drill Announcement",
      voice: "en-US-ChristopherNeural",
      script: "Attention Cedar Hall residents. Campus Safety will conduct a brief, scheduled fire alarm drill tomorrow morning at 10:15 a.m. When the alarm sounds, please leave your room promptly using the stairs—never the elevator—and assemble on the East Lawn until staff give the all-clear, which usually takes about ten minutes.",
      questions: [
        { q: "What should Cedar Hall residents do when the fire alarm sounds tomorrow?", options: ["Stay inside their room until staff give all-clear", "Take the stairs out and meet on the East Lawn", "Ride the elevator down right at 10:15 a.m.", "Sign in with Campus Safety before exiting"], ans: 1, why: "При сигнале тревоги нужно быстро спуститься по лестнице и собраться на East Lawn; оставаться в комнате или ехать на лифте нельзя." },
        { q: "What are residents specifically warned against doing during the drill?", options: ["Leaving their dorm rooms before 10:15 a.m.", "Riding the elevator instead of taking the stairs", "Using the stairs right when the alarm sounds", "Waiting on the East Lawn past ten full minutes"], ans: 1, why: "Жильцам строго запрещено пользоваться лифтом (riding the elevator) во время учебной тревоги — эвакуироваться нужно только по лестнице." }
      ]
    },
    {
      id: "v16-la9",
      title: "Book Club Meeting Moved to Café",
      voice: "en-US-JennyNeural",
      script: "Heads-up for members of the Campus Book Club: because the library's second-floor lounge is hosting a faculty reception tonight, our 6:30 p.m. discussion of this month's novel has moved across the plaza to Maple Leaf Café. We reserved the back patio table, and everyone gets ten percent off hot drinks with a student card.",
      questions: [
        { q: "Why was tonight's Campus Book Club discussion moved to Maple Leaf Café?", options: ["Members preferred the café's back patio seating", "A faculty event is occupying the usual lounge", "The library closes its upper lounge at 6:30", "Members sought 10 percent off drinks nearby"], ans: 1, why: "Встречу перенесли, потому что обычный лаунж на 2-м этаже библиотеки занят приёмом для преподавателей (faculty event); скидка и столик в кафе — детали нового места." },
        { q: "What benefit will book club members receive at Maple Leaf Café?", options: ["Free admission to the library faculty reception", "A ten-percent discount on warm drinks with ID", "A discount on this month's novel with a card", "Complimentary hot beverages out on the back patio"], ans: 1, why: "По студенческому билету в кафе дают скидку 10% на горячие напитки (ten-percent discount on warm drinks), а не бесплатные напитки и не скидку на книгу." }
      ]
    },
    {
      id: "v16-la10",
      title: "Study Abroad Scholarship Deadline Reminder",
      voice: "en-US-AriaNeural",
      script: "Final reminder from the Global Education Office: applications for Fall Study Abroad Travel Grants close this Friday at 5:00 p.m. sharp. Your faculty recommendation letter may arrive up to three days later, but your personal essay and budget sheet must be uploaded by Friday's deadline to remain eligible.",
      questions: [
        { q: "Which part of the grant application has a three-day grace period after Friday?", options: ["The applicant's personal essay upload", "The endorsement letter from faculty", "The completed grant budget outline", "The Global Education eligibility form"], ans: 1, why: "На три дня позже крайнего срока может прийти только рекомендательное письмо от преподавателя (endorsement letter from faculty); эссе и бюджет сдаются строго до пятницы." },
        { q: "What must applicants upload by 5:00 p.m. this Friday to stay eligible?", options: ["Their faculty endorsement letter and essay", "Their personal statement and budget plan", "Every grant document, including references", "Only the budget form, mailing essays later"], ans: 1, why: "Чтобы сохранить право на грант, до 17:00 пятницы нужно обязательно загрузить личное эссе и смету расходов (personal statement and budget plan)." }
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
  // Позиции A/B/C/D в NEW_TALKS (4 вопроса на лекцию, ETS 2026) уже вручную сбалансированы и нецикличны (12/12/12/12)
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
