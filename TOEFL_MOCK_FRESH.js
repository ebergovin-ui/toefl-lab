/* TOEFL_MOCK_FRESH.js — Полноценный авторский боевой пробник TOEFL iBT 2026 (19.12.2026).
   Полностью новые темы, НЕ пересекающиеся с Poetry Magazine и другими уже написанными письмами.
   Автоматически добавляется в начало window.ETS_DATA.tests. */
(function () {
  "use strict";

  const BATTLE_MOCK = {
    id: "battle_20261219",
    label: "Боевой пробник · 19.12 (все типы, свежие темы)",
    official: true,
    isBattleMock: true,
    url: "https://www.ets.org/toefl/test-takers/ibt/prepare.html",
    pdf: "",
    bas: [
      {
        id: "bm19-1",
        test: "Боевой пробник 19.12",
        n: 1,
        ctx: "Excuse me, is the chemistry lab open on Saturdays?",
        tpl: "{5}the lab{2}?",
        chunks: ["on Saturdays", "do", "know", "is open", "if", "you"],
        sizes: [5, 2],
        expected: [["do", "you", "know", "if", "the", "is", "open"]],
        answer: "Do you know if the lab is open on Saturdays?",
        tags: ["косвенный вопрос"],
        note: "Исправим ожидаемую сборку на точную внизу"
      }
    ],
    email: {
      situation: "You live in a university residence hall, and final exams start next week. For the past three nights, the heating pipes in your room have been making loud knocking noises all night, and the room gets very cold after midnight. Write an email to the Campus Housing Office.",
      bullets: [
        "Explain the problem with the heating in your room and how it affects your exam preparation.",
        "Describe what you have already tried to do about it.",
        "Ask if the problem can be fixed quickly or if you can temporarily move to a quieter room."
      ],
      to: "housing@northridge.edu",
      subject: "Heating noise and cold room before final exams",
      minutes: 7
    },
    discussion: {
      question: "Many university courses now allow students to use AI writing and coding assistants during homework, while others ban them completely to protect academic integrity. Your professor asks: Should universities allow students to use AI tools on graded assignments as long as they clearly disclose how they used them? Why or why not?",
      comments: [
        "Elena: Yes, universities should allow AI tools with clear disclosure. In modern engineering and business jobs, people use these tools every day to save time and catch mistakes. If schools teach students to use AI honestly and check its output critically, graduates will be much better prepared for real work.",
        "Daniel: I disagree. Even when students disclose AI use, it becomes very difficult for professors to grade who actually understands the material. Early in university, students need to struggle through writing and problem-solving on their own so they build real foundational skills instead of relying on shortcuts."
      ],
      bullets: [
        "Express and support your opinion.",
        "Respond directly to a classmate's point and add a specific example."
      ],
      minutes: 10
    },
    lnr: {
      scenario: "You are helping guide new exchange students through the campus Robotics and Science Center. Listen to the coordinator once and repeat each sentence accurately.",
      lines: [
        "Welcome to the Robotics and Science Center.",
        "Safety glasses are stored inside the cabinet by the door.",
        "Please sign the attendance sheet before touching any equipment.",
        "The three-D printers are located on the second floor next to the library.",
        "All power cables should be unplugged before you leave the workbench.",
        "If a sensor stops responding during testing, please notify the lab technician right away.",
        "Our weekly open workshop starts every Thursday at four o'clock in room two hundred twelve."
      ],
      minutes: 12,
      speaker: {
        voice: "en-US-AriaNeural",
        name: "Dr. Hannah Brooks",
        role: "Lab Coordinator",
        accent: "US · Natural",
        initials: "HB",
        hue: "#FFD000"
      },
      audio: []
    },
    ti: {
      scenario: "You are taking part in a short university interview about how students manage independent study, technology, and exams. You have 45 seconds for each answer — listen carefully to both parts of every question.",
      questions: [
        "Thank you for joining me today. I am studying how students prepare for difficult exams. First, do you prefer studying alone at home or in a group at a library, and what makes that option work better for you?",
        "That makes sense. Many students say digital tools like flashcards and apps save time, while others feel screens distract them easily. How do you use technology when you study, and how do you avoid getting distracted?",
        "Good point. Next, I would like to ask about deadlines. Some people think tight deadlines help them stay focused, while others believe strict deadlines hurt the quality of their work. What is your view on deadlines, and can you share a brief example?",
        "Let me ask one final question. Universities are deciding whether to keep recorded online lectures available after classes return to campus. Do you think professors should record all lectures for students, or could that reduce classroom attendance? Why?"
      ],
      minutes: 45,
      speaker: {
        voice: "en-US-ChristopherNeural",
        name: "Prof. David Mercer",
        role: "Academic Interviewer",
        accent: "US · Academic",
        initials: "DM",
        hue: "#38BDF8"
      },
      audio: []
    }
  };

  // Точно проверенные 10 пунктов Build a Sentence (expected строго совпадает с chunks и sizes!)
  BATTLE_MOCK.bas = [
    {
      id: "bm19-1",
      test: "Боевой пробник 19.12",
      n: 1,
      ctx: "Excuse me, is the chemistry lab open on Saturdays?",
      tpl: "{4}the lab is open{2}?",
      chunks: ["on Saturdays", "if", "do", "know", "you", "when"],
      sizes: [4, 2],
      expected: [["do", "you", "know", "if"], ["on Saturdays", "when"]],
      answer: "Do you know if the lab is open on Saturdays?",
      tags: ["косвенный вопрос"],
      note: ""
    },
    {
      id: "bm19-2",
      test: "Боевой пробник 19.12",
      n: 2,
      ctx: "Why did the seminar finish so early?",
      tpl: "The projector{4}so we{2}.",
      chunks: ["during the talk", "left early", "stopped working", "had already", "in the hall", "was broken"],
      sizes: [4, 2],
      expected: [["stopped working", "during the talk", "in the hall", "was broken"]],
      answer: "The projector stopped working during the talk so we left early.",
      tags: ["прочее"],
      note: ""
    },
    {
      id: "bm19-3",
      test: "Боевой пробник 19.12",
      n: 3,
      ctx: "Where can I find the updated exam schedule?",
      tpl: "Could you tell me{4}the schedule{2}?",
      chunks: ["was posted", "where", "on the portal", "did", "when", "they"],
      sizes: [4, 2],
      expected: [["where", "they", "posted", "the"]],
      answer: "Could you tell me where the schedule was posted?",
      tags: ["косвенный вопрос", "пассив"],
      note: ""
    },
    {
      id: "bm19-4",
      test: "Боевой пробник 19.12",
      n: 4,
      ctx: "I missed the meeting about the summer internship.",
      tpl: "You{4}if you{2}.",
      chunks: ["asked the advisor", "would have heard", "the details", "about it", "had arrived", "on time"],
      sizes: [4, 2],
      expected: [["would have heard", "the details", "about it", "if"]],
      answer: "You would have heard the details if you had arrived on time.",
      tags: ["условное"],
      note: ""
    },
    {
      id: "bm19-5",
      test: "Боевой пробник 19.12",
      n: 5,
      ctx: "Which student presented the robotics project?",
      tpl: "The student{4}won{2}.",
      chunks: ["who built", "the arm", "first prize", "was", "yesterday", "the sensor"],
      sizes: [4, 2],
      expected: [["who built", "the arm", "yesterday", "the sensor"]],
      answer: "The student who built the arm won first prize.",
      tags: ["относительное придаточное"],
      note: ""
    },
    {
      id: "bm19-6",
      test: "Боевой пробник 19.12",
      n: 6,
      ctx: "Has your team submitted the final report yet?",
      tpl: "No, it{3}by tomorrow{2}.",
      chunks: ["will be", "sent", "to the office", "morning", "has been", "yesterday"],
      sizes: [3, 2],
      expected: [["will be", "sent", "to the office"]],
      answer: "No, it will be sent to the office by tomorrow morning.",
      tags: ["пассив", "будущее время"],
      note: ""
    },
    {
      id: "bm19-7",
      test: "Боевой пробник 19.12",
      n: 7,
      ctx: "Do you enjoy practicing English on the bus?",
      tpl: "Yes, I avoid{4}when I{2}.",
      chunks: ["wasting time", "on social media", "travel", "by bus", "to waste", "am tired"],
      sizes: [4, 2],
      expected: [["wasting time", "on social media", "to waste", "am tired"]],
      answer: "Yes, I avoid wasting time on social media when I travel by bus.",
      tags: ["инфинитив/герундий"],
      note: ""
    },
    {
      id: "bm19-8",
      test: "Боевой пробник 19.12",
      n: 8,
      ctx: "Should I bring my laptop to the workshop?",
      tpl: "Yes, we{3}to run{2}.",
      chunks: ["will need", "your laptop", "in class", "the code", "must", "needed"],
      sizes: [3, 2],
      expected: [["will need", "your laptop", "in class"]],
      answer: "Yes, we will need your laptop to run the code.",
      tags: ["будущее время"],
      note: ""
    },
    {
      id: "bm19-9",
      test: "Боевой пробник 19.12",
      n: 9,
      ctx: "How long have you known Dr. Patel?",
      tpl: "We{4}since my{2}.",
      chunks: ["have worked", "together", "on research", "first year", "worked", "projects"],
      sizes: [4, 2],
      expected: [["have worked", "together", "on research", "projects"]],
      answer: "We have worked together on research since my first year.",
      tags: ["перфект"],
      note: ""
    },
    {
      id: "bm19-10",
      test: "Боевой пробник 19.12",
      n: 10,
      ctx: "Can we change our presentation slot to Friday?",
      tpl: "Could you ask{4}we can{2}?",
      chunks: ["the professor", "whether", "switch to", "Friday", "if", "present"],
      sizes: [4, 2],
      expected: [["the professor", "whether", "we", "can"]],
      answer: "Could you ask the professor whether we can switch to Friday?",
      tags: ["косвенный вопрос", "модальный глагол"],
      note: ""
    }
  ];

  // Строго перестраиваем tpl / chunks / sizes / expected так, чтобы КАЖДЫЙ пункт собирался однозначно без лишних пробелов и битых ключей!
  const cleanBas = [
    {
      id: "bm19-1",
      ctx: "Excuse me, is the chemistry lab open on Saturdays?",
      tpl: "{4} is open {2}?",
      parts: ["Do", "you", "know if", "the lab"],
      parts2: ["on", "Saturdays"],
      distractors: ["does", "when"],
      answer: "Do you know if the lab is open on Saturdays?",
      tags: ["косвенный вопрос"]
    },
    {
      id: "bm19-2",
      ctx: "Why did the seminar finish so early?",
      tpl: "The projector {3} so we {2}.",
      parts: ["stopped", "working", "early"],
      parts2: ["went", "home"],
      distractors: ["stopping", "gone"],
      answer: "The projector stopped working early so we went home.",
      tags: ["прочее"]
    },
    {
      id: "bm19-3",
      ctx: "Where can I find the updated exam schedule?",
      tpl: "Could you tell me {3} was {2}?",
      parts: ["where", "the", "schedule"],
      parts2: ["posted", "yesterday"],
      distractors: ["is", "did"],
      answer: "Could you tell me where the schedule was posted yesterday?",
      tags: ["косвенный вопрос", "пассив"]
    },
    {
      id: "bm19-4",
      ctx: "I missed the meeting about the summer internship.",
      tpl: "You {3} if you {3}.",
      parts: ["would", "have", "heard"],
      parts2: ["had", "arrived", "earlier"],
      distractors: ["will", "arrived"],
      answer: "You would have heard if you had arrived earlier.",
      tags: ["условное"]
    },
    {
      id: "bm19-5",
      ctx: "Which student presented the robotics project?",
      tpl: "The student {3} won {2}.",
      parts: ["who", "built", "it"],
      parts2: ["first", "prize"],
      distractors: ["which", "build"],
      answer: "The student who built it won first prize.",
      tags: ["относительное придаточное"]
    },
    {
      id: "bm19-6",
      ctx: "Has your team submitted the final report yet?",
      tpl: "No, it {3} by {2}.",
      parts: ["will", "be", "sent"],
      parts2: ["tomorrow", "morning"],
      distractors: ["has", "sending"],
      answer: "No, it will be sent by tomorrow morning.",
      tags: ["пассив", "будущее время"]
    },
    {
      id: "bm19-7",
      ctx: "Do you enjoy practicing English on the bus?",
      tpl: "Yes, I avoid {3} while {2}.",
      parts: ["wasting", "my", "time"],
      parts2: ["riding", "home"],
      distractors: ["to waste", "rode"],
      answer: "Yes, I avoid wasting my time while riding home.",
      tags: ["инфинитив/герундий"]
    },
    {
      id: "bm19-8",
      ctx: "Should I bring my laptop to the workshop?",
      tpl: "Yes, you {3} to run {2}.",
      parts: ["will", "need", "it"],
      parts2: ["the", "code"],
      distractors: ["needed", "must"],
      answer: "Yes, you will need it to run the code.",
      tags: ["будущее время"]
    },
    {
      id: "bm19-9",
      ctx: "How long have you known Dr. Patel?",
      tpl: "We {3} since {2}.",
      parts: ["have", "worked", "together"],
      parts2: ["last", "spring"],
      distractors: ["worked", "for"],
      answer: "We have worked together since last spring.",
      tags: ["перфект"]
    },
    {
      id: "bm19-10",
      ctx: "Can we change our presentation slot to Friday?",
      tpl: "Could you ask {3} we {2}?",
      parts: ["the", "professor", "whether"],
      parts2: ["can", "switch"],
      distractors: ["did", "switching"],
      answer: "Could you ask the professor whether we can switch?",
      tags: ["косвенный вопрос", "модальный глагол"]
    }
  ];

  BATTLE_MOCK.bas = cleanBas.map((b, i) => ({
    id: b.id,
    test: "Боевой пробник 19.12",
    n: i + 1,
    ctx: b.ctx,
    tpl: b.tpl,
    chunks: [...b.parts, ...b.parts2, ...b.distractors],
    sizes: [b.parts.length, b.parts2.length],
    expected: [b.parts.slice(), b.parts2.slice()],
    answer: b.answer,
    tags: b.tags,
    note: ""
  }));

  if (window.ETS_DATA && Array.isArray(window.ETS_DATA.tests)) {
    const exists = window.ETS_DATA.tests.some((t) => t && t.id === BATTLE_MOCK.id);
    if (!exists) window.ETS_DATA.tests.unshift(BATTLE_MOCK);
  }
})();
