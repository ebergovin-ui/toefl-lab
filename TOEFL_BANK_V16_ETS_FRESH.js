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
      script: "When people see tall Roman stone arches crossing wide valleys, they often assume ancient aqueducts were mostly raised bridges. Actually, historians point out that over eighty percent of a typical Roman water channel ran underground in covered stone channels. Putting the water below ground had clear benefits. It kept drinking water safe from summer heat, falling dirt, and damage during wars. Now, the real achievement was not building tall stone arches. It was keeping a gentle, steady downward slope using gravity alone, without any pumps. For example, look at the famous aqueduct near Nîmes in southern France. Across one full kilometer, the floor of the channel dropped only about twenty centimeters. So, why did that exact slope matter so much? Well, if the channel sloped too steeply, fast water quickly wore down the waterproof lining inside. On the other hand, if the slope was too flat, slow water grew algae and left thick layers of minerals that blocked the flow. Using simple wooden frames filled with water, Roman builders kept that careful balance for fifty kilometers. Still, workers had to climb down shafts regularly to scrape mineral buildup off the walls.",
      questions: [
        { q: "What is the professor mainly explaining in this talk?", options: ["Why Roman engineers preferred stone bridges over underground water channels", "How Roman aqueducts moved water using tunnels and gentle slopes", "Why builders in southern France needed pumps to cross valleys", "How ancient cities removed algae from their public drinking water"], ans: 1, why: "Лекция объясняет, как римские акведуки в основном шли в подземных каналах и подавали воду самотёком за счёт точного пологого уклона." },
        { q: "Why did Roman builders place most of an aqueduct underground?", options: ["To protect the water supply from heat, dirt, and outside damage", "To stop fast-moving water from wearing down tall stone arches", "To make water flow much faster across flat open valleys", "To help wooden measuring frames stay level over long hills"], ans: 0, why: "Закрытые подземные каналы защищали питьевую воду от летней жары, падающего мусора и повреждений во время войн." },
        { q: "Why does the professor mention the aqueduct near Nîmes in southern France?", options: ["To show how gentle a slope Roman builders were able to keep", "To give an example where steep slopes destroyed a channel lining", "To describe an ancient bridge that depended on early water pumps", "To point out a channel that closed because of mineral buildup"], ans: 0, why: "Акведук возле Нима (падение всего около 20 см на километр) иллюстрирует, насколько пологий и точный уклон удерживали римские строители." },
        { q: "What regular maintenance did Roman aqueducts still need after construction?", options: ["Builders had to replace wooden sighting frames every few seasons", "Crews raised flat channel floors to prevent algae from growing", "Workers went down shafts to clear hardened minerals from the walls", "Guards watched tall stone bridges to repair seasonal water leaks"], ans: 2, why: "Даже при точном уклоне рабочим приходилось регулярно спускаться через шахты и счищать минеральный налёт со стенок." }
      ]
    },
    {
      id: "v16-lt2",
      title: "How Octopus Skin Changes Color Instantly",
      voice: "en-GB-SoniaNeural",
      script: "Watch an octopus swim over a rocky reef, and in less than a second its skin can change from spotted sand to dark seaweed or pale rock. Marine biologists find this ability especially puzzling. Why? Because octopus eyes have only one type of light sensor, which means the animals are basically color-blind. Even so, they match the colors around them with surprising accuracy. So, how does this work? Just below the surface, an octopus has layers of special cells. First, there are thousands of tiny elastic pockets of color called chromatophores. Microscopic muscles pull each pocket wide open to show red, yellow, or brown. When those muscles relax, the pocket shrinks back into a tiny hidden dot. Directly beneath them are mirror-like cells that reflect blue and green light from the surrounding water. Even more surprising, lab studies have found light-sensing proteins right inside the skin itself. In other words, an octopus's arms can sense changes in light directly, without waiting for instructions from the brain. Still, scientists do not yet fully understand how an animal without color vision matches background colors so well.",
      questions: [
        { q: "What is the main topic of the professor's lecture?", options: ["Why rocky coral reefs attract so many color-blind ocean predators", "How octopus eyes detect red and yellow colors under seawater", "How special layers in octopus skin produce rapid color changes", "Why lab scientists doubt that octopuses can hide on reefs"], ans: 2, why: "Лекция посвящена многослойному строению кожи осьминога (хроматофорам, отражающим клеткам и светочувствительным белкам), позволяющему мгновенно менять цвет." },
        { q: "How do chromatophores change the colors visible on an octopus?", options: ["Mirror-like cells push blue liquid into pockets near the surface", "Relaxed muscles pull the pockets wider to display bright colors", "Sensors in the eyes send color patterns directly onto rocks", "Tiny muscles stretch color pockets open or let them shrink"], ans: 3, why: "Микроскопические мышцы растягивают эластичные пигментные карманы (хроматофоры) или расслабляются, позволяя им сжаться обратно в точку." },
        { q: "Why does the professor mention light-sensing proteins in octopus skin?", options: ["To prove that octopus eyes actually have several color sensors", "To explain how mirror-like cells bounce green light back outward", "To show why camouflaged arms react more slowly than brains", "To show that the arms can detect light without brain signals"], ans: 3, why: "Светочувствительные белки в самой коже показывают, что щупальца способны улавливать изменения света напрямую, не дожидаясь сигнала от мозга." },
        { q: "What question remains unanswered at the end of the talk?", options: ["Whether tiny muscles can open red and brown pockets quickly", "How octopuses match surrounding colors without normal color vision", "Why mirror-like cells work only near dark coastal seaweed", "Whether brain signals can ever stop skin cells from reacting"], ans: 1, why: "Учёные до сих пор не до конца понимают, как животное без обычного цветового зрения так точно подбирает оттенки фона." }
      ]
    },
    {
      id: "v16-lt3",
      title: "The Economics of the Anchoring Effect",
      voice: "en-US-AriaNeural",
      script: "Imagine walking into a clothing store and seeing a wool winter coat by the entrance for six hundred dollars. Right away, you decide that is way over your budget. Ten minutes later, though, you spot a two-hundred-dollar jacket on the next rack, and it suddenly feels like a great deal. Economists call this mental habit the anchoring effect. Once our minds see an opening number, even an unusually high one, we treat it as a reference point. Then we judge later prices against it instead of asking what an item is truly worth. Lab studies show something even stranger. In one classic experiment, people spun a rigged wheel that landed on a high or low number. Afterward, those who got a high number guessed much larger figures for completely unrelated trivia questions. Naturally, businesses use this effect all the time. For example, a restaurant menu may put one very expensive steak at the top. Similarly, a software website often places a costly premium plan next to a middle option so the standard price looks fair. Keep in mind, though, that simply knowing about anchoring rarely stops it. That is why careful shoppers set their spending limit before walking inside.",
      questions: [
        { q: "What is the professor's main purpose in this talk?", options: ["To explain how a first number influences later price judgments", "To explain why expensive wool coats are placed near doors", "To compare sales methods used by restaurants and clothing stores", "To prove that learning economics removes common shopping mistakes"], ans: 0, why: "Главная цель лекции — объяснить эффект якорения: первая увиденная цифра влияет на то, как мы оцениваем все последующие цены." },
        { q: "Why does the professor mention a classic experiment with a rigged wheel?", options: ["To suggest that people who play games spend more money", "To explain why restaurant menus put costly steaks at the top", "To show that even a random starting number affects later estimates", "To argue that shoppers ignore unrelated facts while comparing prices"], ans: 2, why: "Опыт с подкрученным колесом доказывает, что даже случайное, не связанное с вопросом стартовое число сдвигает последующие оценки." },
        { q: "How do software websites commonly use the anchoring effect?", options: ["They hide expensive plans until visitors pick a monthly budget", "They show the lowest price first to sell luxury packages", "They display a high-priced plan so the middle one looks reasonable", "They ask customers to set a spending limit before browsing"], ans: 2, why: "Дорогой премиальный тариф рядом со средним служит якорем, из-за чего стандартный тариф кажется разумным и выгодным." },
        { q: "What practical advice does the professor give at the end?", options: ["Learning how anchoring works will completely prevent pricing mistakes", "Checking two different racks shows a jacket's true market value", "High opening prices only influence people with little shopping experience", "Deciding on a clear budget beforehand helps limit the effect"], ans: 3, why: "Так как одно знание об эффекте редко отменяет его, внимательные покупатели заранее определяют свой лимит расходов до входа в магазин." }
      ]
    },
    {
      id: "v16-lt4",
      title: "Why Tree Rings Reveal Past Droughts",
      voice: "en-CA-LiamNeural",
      script: "When historians look for rainfall records from a thousand years ago, written weather notes almost never exist. Fortunately, forests in seasonal climates keep their own accurate calendar. Every spring and summer, a tree adds a fresh layer of wood just under its bark, forming yearly rings. To study these rings without cutting down old trees, scientists use a thin hollow drill called an increment borer. It pulls out a pencil-thin sample of wood and leaves the living tree healthy. Now, how do researchers read past weather from those rings? Because trees need water and warmth to grow, wide rings usually mean rainy, comfortable summers. Narrow rings, on the other hand, point to dry years or unusually cold weather. To look further back than a single tree's lifetime, scientists use a method called cross-dating. That means matching overlapping patterns of wide and narrow rings, much like lining up unique barcodes. By linking living mountain pines with old wooden beams from historic houses, researchers have built drought records going back over eight thousand years. There is one limit, though. Tropical trees near the equator rarely form clear rings, because warm year-round weather removes distinct growing seasons.",
      questions: [
        { q: "What is the main focus of this talk?", options: ["Why written weather diaries are rare in cool forest regions", "How early builders chose mountain timber for historic stone houses", "Why tropical forest trees grow much faster than mountain pines", "How scientists trace past droughts using yearly tree growth rings"], ans: 3, why: "Основная тема — как учёные восстанавливают историю прошлых засух и климата по годичным кольцам деревьев." },
        { q: "How do scientists inspect the rings of a living tree without harming it?", options: ["By scanning barcode-like patterns across the tree's outer bark", "By removing a small core of wood with a hollow tool", "By peeling away only the newest layer of spring wood", "By comparing photos of fallen branches with old house beams"], ans: 1, why: "С помощью тонкого полого бура (increment borer) исследователи извлекают образец древесины толщиной с карандаш, не вредя дереву." },
        { q: "Why does the professor compare overlapping tree-ring patterns to barcodes?", options: ["To explain why narrow rings indicate unusually rainy summer weather", "To show how matching patterns link living trees with older wood", "To explain how hollow drills date timber without taking samples", "To contrast historic wooden houses with modern written weather notes"], ans: 1, why: "Сравнение со штрих-кодами поясняет метод cross-dating: совпадение чередований широких и узких колец позволяет состыковать живые деревья со старинными балками." },
        { q: "What geographic limit on tree-ring research does the professor mention?", options: ["Trees in warm equatorial climates seldom develop distinct annual rings", "Mountain pines seldom live long enough to show regional droughts", "Wooden beams older than eight thousand years lose their rings", "Cold northern weather stops trees from growing bark each spring"], ans: 0, why: "У тропических деревьев вблизи экватора круглый год тепло, поэтому без выраженных сезонов роста чёткие годичные кольца почти не образуются." }
      ]
    },
    {
      id: "v16-lt5",
      title: "How Concert Halls Shape Acoustics",
      voice: "en-GB-RyanNeural",
      script: "Have you ever noticed how an orchestra sounds warm and full in one concert hall, yet flat or unclear in another? When sound engineers design a hall, one number matters most. It is called reverberation time, which is how long sound waves bounce off the walls and ceiling before fading away. The best time depends on the event onstage. For spoken talks or theater, engineers want sound to fade in under one second so every word stays clear. For an orchestra, though, about two seconds works best, because it lets violin and cello notes blend together smoothly. Now, here is a surprising lesson from history. Many nineteenth-century rectangular halls, often called shoebox halls, still sound better for music than wide modern fan-shaped halls. Why? Because narrow parallel walls send early sound waves back toward both sides of a listener's head, creating a rich, full feeling. Wide fan-shaped walls, by contrast, push sound toward the back instead of the sides. Today, multi-use halls solve the problem with a flexible design. They use movable curtains and adjustable ceiling panels to change the sound in minutes between a morning talk and an evening concert.",
      questions: [
        { q: "What is the professor mainly discussing in this lecture?", options: ["Why nineteenth-century violins sounded louder than modern string instruments", "How stage actors speak clearly inside wide fan-shaped concert halls", "How room shape and sound fade time affect hall acoustics", "Why builders stopped adding side balconies to modern music venues"], ans: 2, why: "Лекция объясняет, как время реверберации (затухания звука) и форма зала определяют качество звучания речи и оркестра." },
        { q: "According to the professor, why do spoken talks need a shorter reverberation time than concerts?", options: ["Long echoes prevent string instruments from blending smoothly in midair", "Faster sound fade keeps spoken words clear and easy to follow", "Spoken words bounce off parallel walls much too loudly for audiences", "Most public talks take place in narrow nineteenth-century music halls"], ans: 1, why: "Быстрое затухание звука (меньше секунды) не даёт звукам накладываться друг на друга и сохраняет чёткость каждого произнесённого слова." },
        { q: "Why does the professor compare rectangular shoebox halls with wide fan-shaped halls?", options: ["To explain how close parallel walls deliver richer sound from the sides", "To argue that wide halls keep spoken talks under one second", "To prove that narrow halls block sound from reaching back seats", "To explain why modern engineers avoid building rectangular concert halls"], ans: 0, why: "Узкие параллельные стены посылают ранние отражения к слушателям с обеих сторон, создавая объёмное звучание, тогда как веерные стены уводят звук назад." },
        { q: "How do modern multi-use halls adjust one room for both speeches and concerts?", options: ["They seat orchestra audiences much closer to the side walls", "They adjust curtains and ceiling panels to change room acoustics", "They turn parallel walls outward before every evening music show", "They depend on microphones instead of changing room sound levels"], ans: 1, why: "Современные универсальные залы используют подвижные шторы и регулируемые потолочные панели, чтобы быстро перенастраивать акустику." }
      ]
    },
    {
      id: "v16-lt6",
      title: "How Mycorrhizal Fungi Help Forests Share Nutrients",
      voice: "en-AU-NatashaNeural",
      script: "Walk through a quiet pine forest, and each tree seems to compete on its own for sunlight, space, and water. Below the ground, however, forest scientists have found an active natural marketplace. Wrapped around and growing into tree roots are huge underground networks of hair-thin fungal threads called mycorrhizae. This partnership works like a two-way trade. Fungi cannot make their own sugar from sunlight the way green plants do. So trees send up to thirty percent of the sugar they make down to their fungal partners. In return, the tiny fungal threads reach into narrow soil spaces that thicker tree roots cannot enter. There, they collect important minerals like phosphorus and nitrogen and carry them back up to the trees. Even more interesting, tracking studies show that neighboring trees often connect to the same fungal network. Through those shared threads, carbon can move from tall, sunny trees to shaded young trees struggling below. Journalists nicknamed this system the 'wood wide web.' Still, scientists warn against thinking of fungi as generous helpers. In reality, fungi send more minerals to whichever trees pay them the most sugar in return.",
      questions: [
        { q: "What is the main topic of the talk?", options: ["The underground nutrient exchange between forest trees and root fungi", "Why pine trees drop needles to block nearby young seedlings", "How journalists first discovered plant sugar inside thin soil threads", "Why tall pine trees stop taking water from forest soil"], ans: 0, why: "Основная тема лекции — взаимовыгодный подземный обмен сахарами и минералами между лесными деревьями и микоризными грибами." },
        { q: "Why are mycorrhizal fungi better at gathering certain soil minerals than tree roots alone?", options: ["They use sunlight to pull extra nitrogen directly from pine needles", "They turn thirty percent of soil water into fresh plant sugar", "They help shaded young trees grow faster toward bright upper sunlight", "Their thin threads reach tiny soil gaps that wider roots cannot"], ans: 3, why: "Тончайшие грибные нити проникают в микроскопические поры почвы, куда не могут добраться более толстые корни деревьев, и добывают там фосфор и азот." },
        { q: "Why does the professor mention the nickname 'wood wide web'?", options: ["To prove that forest fungi help struggling trees out of kindness", "To explain how tree roots connect directly without any fungal threads", "To describe shared fungal networks that move carbon between linked trees", "To argue that small shaded trees supply sugar to tall pines"], ans: 2, why: "Журналистское прозвище 'wood wide web' описывает общую подземную грибную сеть, по которой углерод может передаваться от одних деревьев к другим." },
        { q: "What common misunderstanding about forest fungi does the professor correct at the end?", options: ["That root fungi deliver phosphorus and nitrogen to pine trees", "That scientists can track carbon moving through shared underground threads", "That forest trees pass part of their sugar down underground", "That fungi share minerals generously rather than for sugar payoffs"], ans: 3, why: "Учёные предупреждают, что грибы — не бескорыстные помощники: они направляют больше минералов тем деревьям, которые отдают им больше сахара." }
      ]
    },
    {
      id: "v16-lt7",
      title: "Why Airports Put Shops After Security",
      voice: "en-US-JennyNeural",
      script: "Next time you fly through a large airport, look closely at the path right after you pick up your bags from the security belt. Notice that the main walkway rarely leads straight to the gates? Instead, it curves gently past brightly lit shops, bookstores, and cafés. Airport designers call this layout the 'golden hour' strategy. Studies of air travelers show a clear shift in mood during every trip. Before security, people are carrying heavy bags, checking in, and waiting in long lines. During that stage, stress is high, and travelers focus only on getting through the checkpoint. Because of that narrow focus, they walk right past shops before security without even noticing what is for sale. Once they clear security and see their gate number on a screen, however, their stress drops quickly. That relief creates a calm period of forty to sixty minutes when travelers are happy to browse, grab coffee, or buy snacks. Curving the walkway also keeps store fronts facing people as they walk ahead. Still, designers must keep gate signs clearly visible so travelers never feel lost or trapped.",
      questions: [
        { q: "What is the professor mainly explaining in this lecture?", options: ["Why large airports need wider security lines for passenger bags", "How passenger stress levels shape where airports place their shops", "Why airport bookstores close about forty minutes before each flight", "How overhead flight screens reduce wait times at check-in desks"], ans: 1, why: "Лекция объясняет, как изменение уровня стресса пассажиров до и после досмотра определяет расположение магазинов и изогнутую планировку в аэропортах." },
        { q: "Why do shops located before airport security get far fewer customers?", options: ["Travelers feel too stressed in lines to notice nearby stores", "Curved hallways before security block shops from passing travelers' view", "Areas before security do not include coffee shops or bookstores", "Flight gate screens are shown only inside the check-in area"], ans: 0, why: "До досмотра пассажиры заняты багажом и очередями, испытывают высокий стресс и просто не замечают витрины магазинов." },
        { q: "What does the 'golden hour' mean in airport design?", options: ["A relaxed time after security when travelers feel ready to shop", "The busy hour passengers spend checking bags and waiting in line", "The final boarding stage right after airplane doors have been closed", "The midday period when airport hallways turn down their bright lights"], ans: 0, why: "«Золотой час» — это спокойный период в 40–60 минут после прохождения досмотра и проверки гейта, когда стресс спадает и люди готовы делать покупки." },
        { q: "Why does the professor mention keeping gate signs clearly visible?", options: ["To show why airports are replacing curved paths with straight halls", "To explain how shops guide passengers past airport coffee stands", "To show how architects slow fast crowds near security lines", "To note a design rule that keeps passengers from feeling lost"], ans: 3, why: "Хорошая видимость указателей на выходы к самолётам нужна для того, чтобы изогнутый торговый проход не заставлял пассажиров чувствовать себя потерянными или запертыми." }
      ]
    },
    {
      id: "v16-lt8",
      title: "How Peat Bogs Preserve Ancient Artifacts",
      voice: "en-GB-SoniaNeural",
      script: "When archaeologists dig up ancient towns, they mostly find stone tools, clay pots, and metal items. Softer materials—like wool clothes, wooden bowls, and leather shoes—usually rot away within a few years. Yet across Ireland, Denmark, and northern Britain, wet peat bogs have preserved wooden boats, butter containers, and stitched clothing for over two thousand years. So, how does a muddy swamp act like a museum? Three natural conditions work together. First, deep, still bog water keeps out oxygen from the air. Without oxygen, the bacteria and fungi that normally break down wood and cloth cannot survive. Second, thick layers of decaying moss release mild natural acids, somewhat like weak vinegar. Those acids preserve leather and slow down the chemical breakdown of soft tissue. Third, cool northern ground temperatures slow decay even further. Together, these conditions turn bogs into rare time capsules of everyday ancient life. There is one surprising catch, though. While those same bog acids protect skin, hair, and wool very well, they slowly dissolve the calcium in bones. As a result, buried bones often turn soft and bendable, or disappear completely.",
      questions: [
        { q: "What is the main subject of this talk?", options: ["Why ancient stone tools last longer than clay pots in Europe", "How early craftspeople sewed wool clothing and leather winter shoes", "Why archaeologists prefer digging in wet swamps instead of dry towns", "The natural conditions that keep soft ancient objects from rotting"], ans: 3, why: "Основная тема — три природных условия (отсутствие кислорода, мягкие кислоты мха и прохладная почва), благодаря которым торфяники консервируют мягкие органические находки." },
        { q: "How does still bog water help keep wooden tools and cloth from rotting?", options: ["It washes mild moss acids off buried leather and wool", "It keeps northern ground frozen solid throughout the whole year", "It blocks the oxygen that decay-causing bacteria need to survive", "It covers buried wooden bowls in a hard mineral coating"], ans: 2, why: "Стоячая болотная вода перекрывает доступ кислорода из воздуха, без которого не выживают бактерии и грибы, разрушающие дерево и ткань." },
        { q: "Why does the professor compare the chemicals from decaying moss to weak vinegar?", options: ["To explain why ancient people stored butter containers in swamps", "To show how still water keeps air away from moss", "To illustrate the mild acid that helps protect soft materials", "To contrast wet bog sites with dry clay pottery finds"], ans: 2, why: "Сравнение со слабым уксусом наглядно поясняет действие мягких природных кислот мха, которые дубят кожу и замедляют распад тканей." },
        { q: "What surprising limitation of bog preservation does the professor mention?", options: ["Cool northern soil causes wool clothing to break apart quickly", "Acidic bog water softens buried bones or dissolves them away", "Common soil fungi still destroy wooden boats within several years", "Decaying moss layers damage stone blades and baked clay bowls"], ans: 1, why: "Неожиданный минус кислой среды торфяников: отлично сохраняя кожу, волосы и шерсть, кислоты растворяют кальций в костях, делая их мягкими или полностью разрушая." }
      ]
    },
    {
      id: "v16-lt9",
      title: "The Paradox of Choice in Everyday Decisions",
      voice: "en-US-GuyNeural",
      script: "Ask most people whether having thirty kinds of jam or fifty TV shows is better than having six, and they will quickly say more choice is better. However, a famous study at a California grocery store challenged that idea. Over two weekends, researchers set up a free jam-tasting table. On one day, the table held twenty-four kinds of jam. On another day, it offered only six. As you might expect, the larger display drew more attention: sixty percent of passing shoppers stopped to taste, compared with forty percent at the smaller table. Here is the surprising part, though. Only three percent of visitors at the twenty-four-jam table actually bought a jar. Meanwhile, thirty percent of people at the six-jam table made a purchase—ten times higher! Psychologists call this the paradox of choice. That means once there are too many options, comparing small differences feels tiring. People worry about making the wrong pick, so they either walk away without buying or feel less satisfied afterward. Later studies added one important detail, though. Choice overload mostly affects casual shoppers, while experienced buyers who already know what they like still enjoy wide selections.",
      questions: [
        { q: "What is the professor mainly explaining in this talk?", options: ["Why California grocery stores sell expensive jams faster on weekends", "How too many choices can reduce sales and lower satisfaction", "Why streaming services limit weekly releases to six new shows", "How free food samples bring more passing shoppers into stores"], ans: 1, why: "Лекция объясняет «парадокс выбора»: избыток вариантов утомляет покупателей, снижает число покупок и уменьшает удовлетворённость выбором." },
        { q: "What unexpected result appeared when researchers compared the two tasting tables?", options: ["The smaller table drew fewer tasters but led to far more sales", "The larger display attracted fewer visitors and produced higher jar sales", "Shoppers tasting twenty-four jams bought ten times as many jars", "Passersby avoided the six-jam table because the selection looked small"], ans: 0, why: "К столику с 6 видами джема подходило меньше людей (40% против 60%), но покупали там в 10 раз чаще (30% против 3%)." },
        { q: "Why does the professor mention feeling less satisfied after a purchase?", options: ["To explain why sixty percent of passing shoppers stopped to taste", "To show why experienced buyers avoid small grocery tasting tables", "To prove that cheaper fruit jams cause less buyer regret", "To note a negative effect of choosing from too many options"], ans: 3, why: "Снижение удовлетворённости после покупки приводится как одно из негативных последствий перегрузки выбором, наряду с отказом от покупки." },
        { q: "What detail did later studies add to the paradox of choice?", options: ["Casual shoppers buy much faster when thirty flavors are displayed", "Choice overload disappears whenever stores hand out free food samples", "Experienced shoppers with clear tastes still enjoy having many options", "Six options produce better sales even among experienced specialty buyers"], ans: 2, why: "Поздние исследования уточнили, что перегрузка выбором сильнее всего мешает обычным покупателям, а опытные покупатели с ясными предпочтениями всё равно рады широкому выбору." }
      ]
    },
    {
      id: "v16-lt10",
      title: "Why High-Altitude Bakeries Adjust Recipes",
      voice: "en-CA-LiamNeural",
      script: "Suppose a skilled baker moves from a coastal town up to Denver, Colorado, over sixteen hundred meters above sea level. She bakes her favorite chocolate cake using the exact same recipe. Surprisingly, the cake rises very fast in the oven and then sinks into a heavy, dry center. So, what went wrong? The answer comes down to simple physics: lower air pressure. High in the mountains, there is less air pressing down on the cake batter. Because of that, gas bubbles from the baking powder expand much faster than normal. The cake puffs up before the oven heat has time to firm up the flour and egg structure. When those stretched bubbles pop, the middle collapses. At the same time, lower air pressure lowers the boiling point of water. As a result, liquid turns to steam earlier, leaving the cake dry and overly sweet as sugar concentrates. Mountain bakers fix these problems together. They use slightly less baking powder, raise the oven heat so the cake sets sooner, and add extra milk or water. They also cut a little sugar, since sugar weakens gluten, the protein network supporting the cake.",
      questions: [
        { q: "What is the main topic of this talk?", options: ["Why coastal bakers prefer chocolate cakes over mountain bread recipes", "How extra sugar changes cake protein strength near sea level", "How lower mountain air pressure affects baking and recipe adjustments", "Why ovens in Colorado heat unevenly compared with coastal ovens"], ans: 2, why: "Лекция объясняет, как пониженное атмосферное давление в горах портит обычную выпечку и как пекари корректируют рецепты." },
        { q: "Why does a sea-level cake often sink in the middle at high altitude?", options: ["Cooler boiling water stops flour and eggs from mixing smoothly", "Extra milk makes rising baking-powder gas bubbles much too heavy", "Stronger mountain air crushes fragile cake bubbles inside the oven", "Gas bubbles expand and burst before the cake structure firms up"], ans: 3, why: "При низком давлении пузырьки газа из разрыхлителя слишком быстро раздуваются и лопаются до того, как успеет схватиться каркас из муки и яиц." },
        { q: "Why does the professor mention that water boils at a lower temperature in the mountains?", options: ["To show why mountain bakers lower oven heat early on", "To explain why high-altitude cakes lose moisture and turn dry", "To clarify how gas escapes from dry baking powder mixes", "To argue that Denver bakeries need special steam ovens instead"], ans: 1, why: "Из-за более низкой точки кипения жидкость раньше превращается в пар, и торт получается сухим, а сахар в нём становится слишком концентрированным." },
        { q: "Besides reducing baking powder and adding liquid, why do mountain bakers use slightly less sugar?", options: ["Sugar lowers air pressure inside a heated mountain oven", "Extra sugar stops gas bubbles from expanding during baking", "Less sugar prevents excess sweetness and keeps gluten stronger", "Sugar traps extra steam and makes the cake center soggy"], ans: 2, why: "Уменьшение сахара одновременно убирает лишнюю сладость от испарения влаги и укрепляет клейковину (глютен), так как сахар ослабляет белковый каркас теста." }
      ]
    },
    {
      id: "v16-lt11",
      title: "How Bioluminescence Works in Deep-Sea Fish",
      voice: "en-US-ChristopherNeural",
      script: "Go deeper than two hundred meters in the open ocean, and bright sunlight fades into dim blue water where plants can no longer grow. Yet ocean studies show that about three-quarters of the animals living in this dark middle zone make their own blue-green light. Scientists call this ability bioluminescence, meaning living things produce light through a chemical reaction. Think of it as nature's cold lamp. A traditional electric light bulb wastes nearly ninety percent of its energy as heat. By contrast, when deep-sea fish mix a light-making chemical called luciferin with a helper protein called luciferase, almost all the energy becomes clean light. Now, why do deep-sea animals spend energy to glow? They use it in very different ways. Some hunters, like anglerfish, hang a glowing lure right in front of their mouths to draw curious prey close enough to catch. Other fish use light to hide. Take the tiny hatchetfish, which uses a trick called counter-illumination. Predators swimming below normally see a fish as a dark shadow against dim light from above. By turning on faint lights along their bellies to match that overhead light, hatchetfish erase their own shadow.",
      questions: [
        { q: "What is the professor's main focus in this talk?", options: ["How deep-sea animals make cold light to hunt and hide", "Why ocean plants stop growing below two hundred meters deep", "How anglerfish swim faster than smaller hunters in dark water", "Why electric light bulbs shine warmer colors than ocean fish"], ans: 0, why: "Лекция объясняет, как глубоководные животные вырабатывают холодный биолюминесцентный свет и используют его для охоты и маскировки." },
        { q: "Why does the professor compare bioluminescence to a traditional electric light bulb?", options: ["To show that deep-sea creatures produce bright white electric glare", "To highlight how little energy the natural light wastes as heat", "To explain why fish spend ninety percent of their calories glowing", "To argue that deep-sea chemicals need electric currents to shine"], ans: 1, why: "Сравнение с обычной лампой накаливания (теряющей почти 90% энергии на тепло) подчёркивает, что биолюминесценция почти всю энергию превращает в чистый свет." },
        { q: "How do hatchetfish use faint lights on their bellies to avoid predators below?", options: ["They dangle bright lures to attract smaller fish toward their mouths", "They flash sudden blue beams that temporarily blind deep-sea hunters", "They bounce strong sunlight down below two hundred meters deep", "They match dim overhead light so their dark shadow disappears"], ans: 3, why: "Рыбы-топорики подбирают слабое свечение на брюшке под тусклый свет сверху (контриллюминация), благодаря чему их тёмный силуэт исчезает." },
        { q: "What does the talk say about how common bioluminescence is in the middle ocean zone?", options: ["About seventy-five percent of animals at that depth produce light", "Only deep-sea hunters such as anglerfish have glowing body parts", "Almost all deep species rely on ocean plants to fuel luciferin", "Fewer than two hundred ocean fish can adjust their belly lights"], ans: 0, why: "В лекции говорится, что около трёх четвертей (75%) животных этой тёмной средней зоны океана способны вырабатывать собственный свет." }
      ]
    },
    {
      id: "v16-lt12",
      title: "Why Roundabouts Cut Intersection Accidents",
      voice: "en-AU-NatashaNeural",
      script: "Drivers using a circular roundabout for the first time often feel nervous about entering moving traffic without a traffic light. Yet safety studies across Europe, Australia, and North America show surprising results. Replacing a standard four-way intersection with a single-lane roundabout cuts fatal and serious crashes by more than seventy percent. Two simple design features explain why. First, the curved entry lanes force every arriving car to slow down to about twenty-five kilometers per hour. That slower speed gives drivers more time to react and makes any crash much less severe. Second, all cars travel in one direction around a center island. Because of that, drivers never have to turn left across oncoming lanes, which removes deadly head-on and side-impact crashes. Roundabouts offer other practical benefits as well. They lower power and repair costs, and traffic keeps moving smoothly even when a city loses electricity. Of course, roundabouts do not fit every location. They need slightly more space at road corners than simple traffic lights. Also, engineers place crosswalks one car-length back from the circle so walkers cross where drivers are still looking straight ahead.",
      questions: [
        { q: "What is the main point of the talk?", options: ["Traffic lights keep drivers much calmer than single-lane circular intersections", "European cities remove signals mainly to save money during blackouts", "Curved entry lanes help drivers merge faster without slowing down", "Roundabouts reduce serious crashes through design while having some limits"], ans: 3, why: "Главная мысль: круговые развязки резко сокращают тяжёлые ДТП за счёт геометрии и скорости, но требуют чуть больше места и продуманных переходов." },
        { q: "How does one-way circular traffic prevent the deadliest intersection crashes?", options: ["It lets drivers turn left at speeds above twenty-five kilometers", "It uses tall center poles to block opposing traffic lanes", "It removes left turns across oncoming cars and head-on crashes", "It removes the need for painted crosswalks near busy corners"], ans: 2, why: "Одностороннее движение вокруг центрального островка убирает левые повороты через встречный поток, исключая лобовые и боковые столкновения." },
        { q: "Why does the professor mention city power outages?", options: ["To warn that circular lanes turn unsafe whenever lights fail", "To show an extra practical advantage over electric traffic signals", "To explain why traffic poles need less land at corners", "To prove that seventy percent of crashes happen without power"], ans: 1, why: "Отключения электричества упомянуты как дополнительный практический плюс: без светофоров круговое движение продолжает работать плавно." },
        { q: "Why do engineers place crosswalks slightly back from the roundabout circle?", options: ["So pedestrians cross while drivers look straight down the lane", "So cars can speed up before entering the circular lane", "To save extra corner space for wider single-lane center islands", "To keep walkers away from power lines running to signals"], ans: 0, why: "Пешеходный переход относят на длину машины от кольца, чтобы люди переходили дорогу там, где водители ещё смотрят прямо вперёд." }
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
      script: "Attention, library visitors. The color printers on the first floor will be offline tomorrow morning from 8:00 to 11:30 for software updates. Black-and-white printers on the second floor will work as usual. If you need color copies before noon, you can use the Student Union Copy Desk with your campus printing balance at no extra charge.",
      questions: [
        { q: "Which printers will be out of service tomorrow morning?", options: ["The black-and-white printers on the second floor", "The color printers on the library's first floor", "The color printers at the Student Union desk", "All printers inside the library until twelve noon"], ans: 1, why: "На обновление ПО с 8:00 до 11:30 отключат только цветные принтеры на первом этаже библиотеки; ч/б принтеры на 2-м этаже работают как обычно." },
        { q: "What can students do if they need color copies before noon?", options: ["Print in color on the second floor for free", "Wait until noon when the second-floor printers reopen", "Pay an extra fee at the Student Union desk", "Use the Student Union desk with their campus balance"], ans: 3, why: "Для цветной печати до полудня можно воспользоваться Student Union Copy Desk по обычному кампусному счёту без дополнительной платы." }
      ]
    },
    {
      id: "v16-la2",
      title: "History Lecture Room Relocation",
      voice: "en-GB-RyanNeural",
      script: "Quick update for students in Modern European History 202. Workers are repairing the heating pipes in Auditorium B today. Because of that, our 2:00 p.m. lecture will meet in Humanities Hall, Room 315 instead. Please bring your syllabus, since Professor Grant will hand out midterm review guides during the last ten minutes of class.",
      questions: [
        { q: "Why has today's History 202 lecture been moved?", options: ["A special review session was booked in Room 315", "Too many students signed up for Auditorium B", "The usual hall is having its heating pipes repaired", "Workers are repairing heating pipes in Humanities Hall"], ans: 2, why: "Лекцию перенесли из Auditorium B в Humanities Hall 315, потому что в обычной аудитории сегодня ремонтируют трубы отопления." },
        { q: "What will happen during the last ten minutes of today's class?", options: ["Professor Grant will pass out midterm review guides", "Students will turn in their printed course syllabus", "The class will walk back over to Auditorium B", "The professor will collect students' old review notes"], ans: 0, why: "В последние 10 минут занятия профессор Грант раздаст материалы для подготовки к промежуточному экзамену." }
      ]
    },
    {
      id: "v16-la3",
      title: "Campus Farmers Market Opening Day",
      voice: "en-US-AriaNeural",
      script: "The spring Campus Farmers Market returns this Thursday from 11:00 a.m. to 3:00 p.m. on the North Quad. Local growers will sell fresh berries, honey, bread, and potted herbs. Most stands accept debit cards, so shopping is easy. However, two small fruit stands take cash only, and an ATM is located just inside the Dining Commons entrance.",
      questions: [
        { q: "When and where will the Campus Farmers Market take place?", options: ["This Thursday from 11:00 to 3:00 on the North Quad", "This Thursday morning right inside the Dining Commons", "Every spring Thursday after 3:00 p.m. on the Quad", "All day Thursday outside the Dining Commons entrance"], ans: 0, why: "Ярмарка пройдёт в этот четверг с 11:00 до 15:00 на North Quad; в Dining Commons находится только банкомат." },
        { q: "Why does the speaker mention the ATM inside Dining Commons?", options: ["Most local stands on the Quad refuse debit cards", "Fresh potted herbs must be paid for in cash", "Two small fruit stands accept only cash payments", "Card readers stop working outside the Dining Commons"], ans: 2, why: "Банкомат упомянут потому, что два небольших фруктовых стенда принимают только наличные, хотя большинство точек берёт карты." }
      ]
    },
    {
      id: "v16-la4",
      title: "Swimming Pool Early Closure",
      voice: "en-CA-LiamNeural",
      script: "Please note a schedule change at the Campus Aquatics Center. This Friday, the main lap pool will close two hours early at 6:00 p.m. Staff need that time to set up lane timers for Saturday's college swim meet. The upstairs weight room and indoor running track will stay open until their regular 10:00 p.m. closing time.",
      questions: [
        { q: "Why will the main lap pool close earlier than usual on Friday?", options: ["The entire Aquatics Center closes early at 6:00 p.m.", "Saturday's college swim meet was moved to Friday", "Repairs on the indoor track affect the pool area", "Staff need to set up timers for Saturday's meet"], ans: 3, why: "Главный бассейн закроют в пятницу в 18:00, чтобы персонал успел установить таймеры на дорожках к субботним соревнованиям." },
        { q: "What will stay open until 10:00 p.m. on Friday?", options: ["The main lap pool once the timers are ready", "The upstairs weight room and indoor running track", "Only the warm-up lanes set up for Saturday's swim meet", "Every pool on the ground floor on regular hours"], ans: 1, why: "До обычного закрытия в 22:00 продолжат работать тренажёрный зал и крытая беговая дорожка на верхнем этаже." }
      ]
    },
    {
      id: "v16-la5",
      title: "Student ID Card Photo Update",
      voice: "en-US-GuyNeural",
      script: "Here is a reminder for seniors and transfer students whose campus ID cards expire in May. Starting today, you can upload a new photo on the Campus Card portal. That way, you can skip the line at the Registrar's Office. Your new card will be ready for pickup in three business days—just bring your old card to trade it in for free.",
      questions: [
        { q: "How can students with expiring IDs avoid waiting at the Registrar's Office?", options: ["By picking up their new card three days early", "By trading in their expired ID card in May", "By uploading a new photo through the online portal", "By asking another senior to submit their card form"], ans: 2, why: "Чтобы не стоять в очереди в Registrar's Office, можно загрузить новое фото через онлайн-портал Campus Card." },
        { q: "What must students bring when picking up their new ID card?", options: ["A printed photo for the Registrar's Office staff", "Their old campus ID card for a free swap", "A small fee to cover three days of processing", "A transfer form proving their card ends in May"], ans: 1, why: "При получении новой карты нужно принести старую кампусную карту для бесплатного обмена." }
      ]
    },
    {
      id: "v16-la6",
      title: "Evening Shuttle Extra Stop Added",
      voice: "en-AU-NatashaNeural",
      script: "Starting Monday, the Evening Safe-Ride Shuttle is adding a new stop right outside the East Wing Music Building. Buses will stop there at fifteen and forty-five minutes past every hour from 7:00 p.m. until midnight. You do not need to book ahead—just show your student ID to the driver when you board.",
      questions: [
        { q: "How often will the Evening Shuttle stop outside the Music Building?", options: ["Every fifteen minutes from 7:00 p.m. until midnight", "Every thirty minutes from 7:00 p.m. until midnight", "Once every forty-five minutes after seven o'clock", "Once every hour whenever a student books ahead"], ans: 1, why: "Автобус останавливается в :15 и :45 каждого часа, то есть каждые 30 минут с 19:00 до полуночи." },
        { q: "What do students need to do to ride the Evening Shuttle?", options: ["Show their student ID card to the bus driver", "Book a shuttle seat online before 7:00 p.m. Monday", "Wait inside the main Music Building lobby before boarding", "Confirm their online reservation with the shuttle driver"], ans: 0, why: "Предварительная запись не нужна — достаточно показать студенческий билет водителю при посадке." }
      ]
    },
    {
      id: "v16-la7",
      title: "Career Center Resume Review Drop-In",
      voice: "en-GB-SoniaNeural",
      script: "Getting ready for next week's Summer Internship Fair? The Career Center is offering quick fifteen-minute resume reviews this Wednesday from 1:00 to 4:30 p.m. in the Student Center Atrium. You do not need an appointment to attend. Please bring a printed copy so advisors can write suggestions directly on the page in pen.",
      questions: [
        { q: "Why does the Career Center ask students to bring a printed resume?", options: ["Employers at the fair will collect paper copies today", "It proves that a student booked a Wednesday time slot", "Staff will keep every copy on file until 4:30 p.m.", "Advisors want to write their edits directly on the page"], ans: 3, why: "Распечатанная копия нужна для того, чтобы консультанты могли вписывать правки и советы ручкой прямо на листе." },
        { q: "What does the announcement say about Wednesday's resume reviews?", options: ["They take place during next week's internship fair", "Students must reserve a time between 1:00 and 4:30", "The fifteen-minute reviews do not require an appointment", "Advisors host forty-five-minute meetings in the Atrium"], ans: 2, why: "Короткие 15-минутные разборы резюме пройдут в эту среду без предварительной записи; сама ярмарка стажировок — на следующей неделе." }
      ]
    },
    {
      id: "v16-la8",
      title: "Dormitory Fire Drill Announcement",
      voice: "en-US-ChristopherNeural",
      script: "Attention, Cedar Hall residents. Campus Safety will run a short, planned fire drill tomorrow morning at 10:15 a.m. When the alarm goes off, please leave your room right away using the stairs—never the elevator. Meet on the East Lawn and wait until staff give the all-clear, which usually takes about ten minutes.",
      questions: [
        { q: "What should Cedar Hall residents do when the fire alarm sounds tomorrow?", options: ["Use the stairs to exit and gather on East Lawn", "Stay inside their rooms until staff give the all-clear", "Take the elevator down to the lobby at 10:15 a.m.", "Sign their names with Campus Safety before walking outside"], ans: 0, why: "При сигнале тревоги нужно сразу спуститься по лестнице и собраться на East Lawn до отбоя." },
        { q: "What are residents specifically told NOT to do during the drill?", options: ["Leave their dorm rooms before 10:15 tomorrow morning", "Walk down the stairs as soon as alarms sound", "Stand on the East Lawn for about ten minutes", "Use the building elevator instead of taking the stairs"], ans: 3, why: "Жильцам строго запрещено пользоваться лифтом во время учебной пожарной тревоги — выходить нужно только по лестнице." }
      ]
    },
    {
      id: "v16-la9",
      title: "Book Club Meeting Moved to Café",
      voice: "en-US-JennyNeural",
      script: "Quick note for Campus Book Club members. Because the library's second-floor lounge is hosting a faculty reception tonight, our 6:30 p.m. book discussion has moved across the plaza to Maple Leaf Café. We reserved the large table on the back patio for our group. Everyone gets ten percent off hot drinks when showing a student card.",
      questions: [
        { q: "Why was tonight's Book Club meeting moved to Maple Leaf Café?", options: ["Members preferred sitting out on the café's back patio", "A faculty reception is using the regular library lounge", "The library closes its second-floor study lounge at 6:30", "Members wanted a ten-percent discount on evening hot drinks"], ans: 1, why: "Встречу перенесли в кафе, потому что обычный лаунж на втором этаже библиотеки сегодня занят приёмом для преподавателей." },
        { q: "What benefit will Book Club members get at Maple Leaf Café?", options: ["Free entry to the evening faculty reception at the library", "Ten percent off copies of this month's club novel", "Free hot drinks while sitting on the back patio", "Ten percent off hot drinks with a student ID card"], ans: 3, why: "По студенческому билету участники клуба получают скидку 10% на горячие напитки, а не бесплатные напитки и не скидку на книгу." }
      ]
    },
    {
      id: "v16-la10",
      title: "Study Abroad Scholarship Deadline Reminder",
      voice: "en-US-AriaNeural",
      script: "Final reminder from the Global Education Office. Applications for Fall Study Abroad Travel Grants close this Friday at 5:00 p.m. sharp. Your professor's recommendation letter can arrive up to three days late, but your personal essay and budget sheet must be uploaded by Friday's deadline to stay eligible.",
      questions: [
        { q: "Which part of the application may arrive up to three days after Friday?", options: ["The student's personal essay for the grant", "The completed budget sheet for the trip", "A recommendation letter from a professor", "The main eligibility form from Global Education"], ans: 2, why: "На три дня позже крайнего срока допускается только рекомендательное письмо от преподавателя." },
        { q: "What must applicants upload by 5:00 p.m. this Friday to stay eligible?", options: ["Both their personal statement and their travel budget", "Their professor's recommendation letter and their personal essay", "Every required document, including the professor's recommendation letter", "Only their budget sheet while uploading the essay later"], ans: 0, why: "Чтобы сохранить право на грант, до 17:00 пятницы необходимо загрузить и личное эссе (personal statement), и смету расходов (budget)." }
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
  // Позиции A/B/C/D в NEW_ANN (2 вопроса на объявление, ETS 2026) также вручную сбалансированы и нецикличны (5/5/5/5)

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
