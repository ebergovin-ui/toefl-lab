window.ETS_DATA = {
 "meta": {
  "generated": "2026-12-13 (ревизия 2: все 7 официальных тестов ETS)",
  "sources": [
   "ETS TOEFL iBT Full-Length Practice Test 1 (PDF)",
   "ETS TOEFL iBT Full-Length Practice Test 2 (PDF)",
   "ETS TOEFL iBT Teacher Resources Practice Test 1 (PDF)",
   "ETS TOEFL iBT Teacher Resources Practice Test 2 (PDF)",
   "ETS TOEFL iBT Teacher Resources Practice Test 3 (PDF)",
   "ETS TOEFL iBT Teacher Resources Practice Test 4 (PDF)",
   "ETS TOEFL iBT Teacher Resources Practice Test 5 (PDF)"
  ],
  "note": "Задания Build a Sentence, Write an Email, Write for an Academic Discussion, Listen and Repeat и Take an Interview извлечены программно из официальных PDF ETS и снабжены ключами. Промпты с official=false — авторские, для тренировки. Материалы ETS — для личного использования, не распространять.",
  "tagHint": {
   "косвенный вопрос": "Косвенный вопрос: «Do you know / Can you tell me» + вопросительное слово, дальше ПРЯМОЙ порядок слов и вспомогательный глагол в начале.",
   "прямой вопрос": "Прямой вопрос: вспомогательный глагол или вопросительное слово — в начале, порядок слов прямой.",
   "относительное придаточное": "Относительное придаточное: who/which/that + глагол; порядок слов как в обычном предложении.",
   "будущее время": "Будущее время: will + глагол (без 'to'), или going to.",
   "условное": "Условное: if + настоящее время, will в результате.",
   "пассив": "Пассив: be + глагол в прошедшем времени (ended / made / done).",
   "перфект": "Перфект: have/has + прошедшее participle.",
   "модальный глагол": "Модальный глагол: can/could/would/should/must + инфинитив.",
   "инфинитив/герундий": "Инфинитив или герундий: to + глагол / глагол + -ing.",
   "прочее": "Обычная конструкция — проверь порядок слов и форму глагола."
  },
  "testDate": "2027-01-13",
  "sfuDeadline": "2027-01-31",
  "target": {
   "W": 4.5,
   "S": 4.5,
   "R": 4.0,
   "L": 4.0
  }
 },
 "tests": [
  {
   "id": "pt1",
   "label": "Practice Test 1",
   "official": true,
   "pdf": "ets-pdf/toefl-ibt-full-length-practice-test-1.pdf",
   "url": "https://www.ets.org/pdfs/toefl/toefl-ibt-full-length-practice-test-1.pdf",
   "bas": [
    {
     "id": "pt1-1",
     "test": "Practice Test 1",
     "n": 1,
     "ctx": "What was the highlight of your trip?",
     "tpl": "The{6}fantastic.",
     "chunks": [
      "were",
      "the",
      "was",
      "old city",
      "showed us around",
      "who",
      "tour guides"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "tour guides",
       "who",
       "showed us around",
       "the",
       "old city",
       "were"
      ]
     ],
     "answer": "The tour guides who showed us around the old city were fantastic.",
     "tags": [
      "относительное придаточное"
     ],
     "note": ""
    },
    {
     "id": "pt1-2",
     "test": "Practice Test 1",
     "n": 2,
     "ctx": "I heard Anna got a promotion.",
     "tpl": "{4}she will be{2}?",
     "chunks": [
      "a different department",
      "if",
      "moving to",
      "know",
      "do",
      "you"
     ],
     "sizes": [
      4,
      2
     ],
     "expected": [
      [
       "do",
       "you",
       "know",
       "if"
      ],
      [
       "moving to",
       "a different department"
      ]
     ],
     "answer": "Do you know if she will be moving to a different department?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос",
      "будущее время",
      "условное",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "pt1-3",
     "test": "Practice Test 1",
     "n": 3,
     "ctx": "We're planning a trip to the mountains next weekend.",
     "tpl": "{2}tell me{4}?",
     "chunks": [
      "the cabins",
      "available",
      "whether",
      "can",
      "will be",
      "you"
     ],
     "sizes": [
      2,
      4
     ],
     "expected": [
      [
       "can",
       "you"
      ],
      [
       "whether",
       "the cabins",
       "will be",
       "available"
      ]
     ],
     "answer": "Can you tell me whether the cabins will be available?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос",
      "будущее время",
      "модальный глагол"
     ],
     "note": ""
    },
    {
     "id": "pt1-4",
     "test": "Practice Test 1",
     "n": 4,
     "ctx": "I'm looking forward to the concert this weekend.",
     "tpl": "{5}?",
     "chunks": [
      "does",
      "what",
      "time",
      "it",
      "start"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "what",
       "time",
       "does",
       "it",
       "start"
      ]
     ],
     "answer": "What time does it start?",
     "tags": [
      "прямой вопрос"
     ],
     "note": ""
    },
    {
     "id": "pt1-5",
     "test": "Practice Test 1",
     "n": 5,
     "ctx": "The museum exhibition opens next month.",
     "tpl": "{7}?",
     "chunks": [
      "do",
      "you",
      "how",
      "know",
      "tickets",
      "will cost",
      "much"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "do",
       "you",
       "know",
       "how",
       "much",
       "tickets",
       "will cost"
      ]
     ],
     "answer": "Do you know how much tickets will cost?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос",
      "будущее время"
     ],
     "note": ""
    },
    {
     "id": "pt1-6",
     "test": "Practice Test 1",
     "n": 6,
     "ctx": "I'm planning to go to the beach tomorrow.",
     "tpl": "{7}?",
     "chunks": [
      "is",
      "time of year",
      "what",
      "the water",
      "this",
      "like",
      "temperature"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "what",
       "is",
       "the water",
       "temperature",
       "like",
       "this",
       "time of year"
      ]
     ],
     "answer": "What is the water temperature like this time of year?",
     "tags": [
      "прямой вопрос"
     ],
     "note": ""
    },
    {
     "id": "pt1-7",
     "test": "Practice Test 1",
     "n": 7,
     "ctx": "I need to buy groceries today.",
     "tpl": "{6}?",
     "chunks": [
      "list",
      "do",
      "a",
      "have",
      "shopping",
      "you"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "do",
       "you",
       "have",
       "a",
       "shopping",
       "list"
      ]
     ],
     "answer": "Do you have a shopping list?",
     "tags": [
      "прямой вопрос",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "pt1-8",
     "test": "Practice Test 1",
     "n": 8,
     "ctx": "I'll be taking a cooking class this weekend.",
     "tpl": "{5}?",
     "chunks": [
      "learn",
      "what",
      "will",
      "you",
      "recipes"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "what",
       "recipes",
       "will",
       "you",
       "learn"
      ]
     ],
     "answer": "What recipes will you learn?",
     "tags": [
      "прямой вопрос",
      "будущее время"
     ],
     "note": ""
    },
    {
     "id": "pt1-9",
     "test": "Practice Test 1",
     "n": 9,
     "ctx": "What did Maria ask you about the book you're reading?",
     "tpl": "She{7}.",
     "chunks": [
      "she",
      "wanted",
      "a copy",
      "buy",
      "to know",
      "could",
      "where"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "wanted",
       "to know",
       "where",
       "she",
       "could",
       "buy",
       "a copy"
      ]
     ],
     "answer": "She wanted to know where she could buy a copy.",
     "tags": [
      "модальный глагол",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "pt1-10",
     "test": "Practice Test 1",
     "n": 10,
     "ctx": "How did you prepare for the exam?",
     "tpl": "I used{5}.",
     "chunks": [
      "by",
      "the professor",
      "that",
      "the study guide",
      "was provided",
      "it"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "the study guide",
       "that",
       "was provided",
       "by",
       "the professor"
      ]
     ],
     "answer": "I used the study guide that was provided by the professor.",
     "tags": [
      "относительное придаточное",
      "пассив"
     ],
     "note": ""
    }
   ],
   "email": {
    "situation": "A new poetry magazine has asked its readers for submissions, and you decided to submit two of your poems. However, you had a problem using the online submission form, and you are not certain that your submissions were received.",
    "bullets": [
     "Tell the editor what you like about the new magazine.",
     "Describe the problem you experienced.",
     "Ask about the status of your submissions."
    ],
    "to": "editor@sunshinepoetrymagazine.com",
    "subject": "Problem using submission form",
    "minutes": 7
   },
   "discussion": {
    "question": "Volunteerism refers to the act of offering your time and service without financial compensation to benefit a community, organization, or cause. While many people volunteer mainly to help others, some institutions have mandatory volunteer programs. High schools are one example, where students may be required to complete a certain number of volunteer hours to graduate. What do you think? Should high school students be required to do volunteer work? Why or why not?",
    "comments": [
     "Yes, I think high schools should require volunteer hours because it helps students build a sense of civic responsibility. Many teenagers don't naturally think about helping others, and this requirement can introduce them to the idea that their time and effort can make a real difference in the lives of others.",
     "I don't think volunteer hours should be required because many students already have limited free time. Some have part-time jobs or take care of younger siblings after school. Adding a mandatory volunteer requirement could create extra stress and make it harder for those students to balance their existing responsibilities."
    ],
    "bullets": [
     "Express and support your opinion.",
     "Make a contribution to the discussion in your own words."
    ],
    "minutes": 10
   },
   "lnr": {
    "scenario": "You are learning to welcome visitors to the zoo. Listen to your manager and repeat what she says. Repeat only once.",
    "lines": [
     "We have a variety of wildlife.",
     "Bears, wolves, and large cats are to the right.",
     "You can find sea lions and elephants further down the path.",
     "Please, no outside food or drinks, and do not feed the animals.",
     "Avoid banging or tapping on the displays and enclosures.",
     "For those with children, we offer summer camps and educational opportunities.",
     "The visitor's center, located near the front entrance, can give you more information."
    ],
    "minutes": 12,
    "speaker": {
     "voice": "en-US-AriaNeural",
     "name": "Dr. Rachel Lin",
     "role": "Urban Studies Researcher",
     "accent": "US · Natural",
     "initials": "RL",
     "hue": "#FFD000"
    },
    "audio": [
     "audio/lnr_pt1_0_0.mp3",
     "audio/lnr_pt1_0_1.mp3",
     "audio/lnr_pt1_0_2.mp3",
     "audio/lnr_pt1_0_3.mp3",
     "audio/lnr_pt1_0_4.mp3",
     "audio/lnr_pt1_0_5.mp3",
     "audio/lnr_pt1_0_6.mp3"
    ]
   },
   "ti": {
    "scenario": "You have agreed to take part in a research study about urban life. You will have a short online interview with a researcher. The researcher will ask you some questions.",
    "questions": [
     "Thank you for speaking with me today. I’m conducting a study about people’s experiences and perceptions of living in a city. I’d like to ask you some questions. Now, do you currently live in a big city, a small town, or a village?",
     "Great. Cities affect people in different ways. Some people find cities dynamic and exciting. Others find that cities are overwhelming and drain them of energy. What kind of reaction do you have to cities? Why do you think you react in this way?",
     "OK. Next, I’d like to ask your opinion. Some people believe that those who live in cities lead more interesting lives. They would argue, for example, that people who live in cities have more access to professional opportunities and interesting leisure activities. Do you agree that people who live in cities lead more interesting lives? Why or why not?",
     "Good points. Let me ask you one final question. For some time now, researchers have been interested in whether green spaces, such as parks, make people who live in cities happier. Do you think that city governments should create more parks in urban areas to promote a general sense of happiness and life satisfaction? Why or why not?"
    ],
    "minutes": 45,
    "speaker": {
     "voice": "en-US-ChristopherNeural",
     "name": "Prof. Marcus Vance",
     "role": "University Interviewer",
     "accent": "US · Academic",
     "initials": "MV",
     "hue": "#38BDF8"
    },
    "audio": [
     "audio/ti_pt1_0_0.mp3",
     "audio/ti_pt1_0_1.mp3",
     "audio/ti_pt1_0_2.mp3",
     "audio/ti_pt1_0_3.mp3"
    ]
   }
  },
  {
   "id": "pt2",
   "label": "Practice Test 2",
   "official": true,
   "pdf": "ets-pdf/toefl-ibt-full-length-practice-test-2.pdf",
   "url": "https://www.ets.org/pdfs/toefl/toefl-ibt-full-length-practice-test-2.pdf",
   "bas": [
    {
     "id": "pt2-1",
     "test": "Practice Test 2",
     "n": 1,
     "ctx": "I need to buy a new laptop.",
     "tpl": "{5}?",
     "chunks": [
      "has",
      "the best",
      "which",
      "store",
      "deals"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "which",
       "store",
       "has",
       "the best",
       "deals"
      ]
     ],
     "answer": "Which store has the best deals?",
     "tags": [
      "прямой вопрос",
      "относительное придаточное"
     ],
     "note": ""
    },
    {
     "id": "pt2-2",
     "test": "Practice Test 2",
     "n": 2,
     "ctx": "I'm thinking about starting a blog.",
     "tpl": "{5}yet?",
     "chunks": [
      "decided",
      "you",
      "a topic",
      "have",
      "on"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "have",
       "you",
       "decided",
       "on",
       "a topic"
      ]
     ],
     "answer": "Have you decided on a topic yet?",
     "tags": [
      "прямой вопрос"
     ],
     "note": ""
    },
    {
     "id": "pt2-3",
     "test": "Practice Test 2",
     "n": 3,
     "ctx": "I'm going to study at the library this afternoon.",
     "tpl": "{6}?",
     "chunks": [
      "to",
      "do",
      "borrow",
      "any books",
      "you",
      "need"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "do",
       "you",
       "need",
       "to",
       "borrow",
       "any books"
      ]
     ],
     "answer": "Do you need to borrow any books?",
     "tags": [
      "прямой вопрос",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "pt2-4",
     "test": "Practice Test 2",
     "n": 4,
     "ctx": "I'm thinking about getting a pet.",
     "tpl": "{7}?",
     "chunks": [
      "are",
      "you",
      "considering",
      "kind",
      "of",
      "what",
      "animal"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "what",
       "kind",
       "of",
       "animal",
       "are",
       "you",
       "considering"
      ]
     ],
     "answer": "What kind of animal are you considering?",
     "tags": [
      "прямой вопрос",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "pt2-5",
     "test": "Practice Test 2",
     "n": 5,
     "ctx": "I'm excited to see the new science fiction movie tonight.",
     "tpl": "{4}?",
     "chunks": [
      "it",
      "showing",
      "is",
      "where"
     ],
     "sizes": [
      4
     ],
     "expected": [
      [
       "where",
       "is",
       "it",
       "showing"
      ]
     ],
     "answer": "Where is it showing?",
     "tags": [
      "прямой вопрос",
      "пассив",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "pt2-6",
     "test": "Practice Test 2",
     "n": 6,
     "ctx": "I have an interview for a new job next week.",
     "tpl": "{6}?",
     "chunks": [
      "ready",
      "resume",
      "have",
      "you",
      "do",
      "your"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "do",
       "you",
       "have",
       "your",
       "resume",
       "ready"
      ]
     ],
     "answer": "Do you have your resume ready?",
     "tags": [
      "прямой вопрос"
     ],
     "note": ""
    },
    {
     "id": "pt2-7",
     "test": "Practice Test 2",
     "n": 7,
     "ctx": "I need to submit my assignment by tomorrow.",
     "tpl": "{5}?",
     "chunks": [
      "writing",
      "finished",
      "you",
      "it",
      "have"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "have",
       "you",
       "finished",
       "writing",
       "it"
      ]
     ],
     "answer": "Have you finished writing it?",
     "tags": [
      "прямой вопрос",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "pt2-8",
     "test": "Practice Test 2",
     "n": 8,
     "ctx": "I'm planning a trip to Europe this summer.",
     "tpl": "{2}book your{2}?",
     "chunks": [
      "did",
      "flight",
      "you",
      "yet"
     ],
     "sizes": [
      2,
      2
     ],
     "expected": [
      [
       "did",
       "you"
      ],
      [
       "flight",
       "yet"
      ]
     ],
     "answer": "Did you book your flight yet?",
     "tags": [
      "прямой вопрос"
     ],
     "note": ""
    },
    {
     "id": "pt2-9",
     "test": "Practice Test 2",
     "n": 9,
     "ctx": "I just started learning French.",
     "tpl": "{5}?",
     "chunks": [
      "you",
      "taking",
      "are",
      "where",
      "classes"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "where",
       "are",
       "you",
       "taking",
       "classes"
      ]
     ],
     "answer": "Where are you taking classes?",
     "tags": [
      "прямой вопрос",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "pt2-10",
     "test": "Practice Test 2",
     "n": 10,
     "ctx": "Why are you asking about the project deadline?",
     "tpl": "I'm{6}.",
     "chunks": [
      "checking",
      "to see",
      "if",
      "has been",
      "extended",
      "it"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "checking",
       "to see",
       "if",
       "it",
       "has been",
       "extended"
      ]
     ],
     "answer": "I'm checking to see if it has been extended.",
     "tags": [
      "условное",
      "пассив",
      "перфект",
      "инфинитив/герундий"
     ],
     "note": ""
    }
   ],
   "email": {
    "situation": "Your coworker, Kevin, recently recommended a new restaurant for your team to visit. You took the team there, but everyone was disappointed. The food was not as good as expected, and the service was slow. You need to inform Kevin about the situation and discuss future lunch options.",
    "bullets": [
     "Explain what was wrong with the restaurant.",
     "Describe the team's reaction to the visit.",
     "Suggest alternative lunch arrangements."
    ],
    "to": "Kevin",
    "subject": "Team Lunch Experience",
    "minutes": 7
   },
   "discussion": {
    "question": "Today we'll discuss the effects of exercise on mental health. Clearly, regular physical activity can improve mood and reduce stress. On the other hand, some people believe that mental health is primarily influenced by other factors such as genetics and the environment. Which do you believe plays a larger role in mental health? Why?",
    "comments": [
     "I think regular exercise has a significant positive impact on mental health. It can reduce stress, improve mood, and increase overall well-being by releasing endorphins and promoting a healthy lifestyle.",
     "I believe that while exercise is important, other factors like genetics and environment play a larger role in mental health. A supportive environment and good mental health practices are crucial for overall well-being."
    ],
    "bullets": [
     "Express and support your opinion.",
     "Make a contribution to the discussion in your own words."
    ],
    "minutes": 10
   },
   "lnr": {
    "scenario": "You are learning how to guide new students through the campus gym. Listen to the speaker and repeat what she says. Repeat only once.",
    "lines": [
     "Welcome to our campus gym.",
     "Cardio machines are near the entrance.",
     "Free weights are in the back.",
     "All of our locker rooms are equipped with showers and towels.",
     "Our fitness instructors hold exercise classes over here.",
     "You can check the schedule for available classes and timings.",
     "If you have any questions, please seek assistance from the attendants at the help desk."
    ],
    "minutes": 12,
    "speaker": {
     "voice": "en-US-ChristopherNeural",
     "name": "Prof. Marcus Vance",
     "role": "University Interviewer",
     "accent": "US · Academic",
     "initials": "MV",
     "hue": "#38BDF8"
    },
    "audio": [
     "audio/lnr_pt2_0_0.mp3",
     "audio/lnr_pt2_0_1.mp3",
     "audio/lnr_pt2_0_2.mp3",
     "audio/lnr_pt2_0_3.mp3",
     "audio/lnr_pt2_0_4.mp3",
     "audio/lnr_pt2_0_5.mp3",
     "audio/lnr_pt2_0_6.mp3"
    ]
   },
   "ti": {
    "scenario": "You have volunteered for a research study about commuting habits. You will have a short online interview with a researcher. The researcher will ask you some questions. Please answer the interviewer's questions.",
    "questions": [
     "Thank you for joining the study. Today, I'd like to ask you some questions about your commuting habits. First, is it important to live close to your school or work? Why?",
     "I see. Imagine that you could choose to commute by car, which is faster but more expensive, or by public transportation, which is slower but less expensive. Which would you choose, and why?",
     "Interesting. Some people believe that commuting can be stressful and tiring. What do you think are one or two different ways to make commuting more enjoyable? Give reasons for your answer.",
     "Good points. Lastly, considering advances in technology, some people believe that commuting might disappear entirely. How do you think a severe decline in commuting might affect businesses in positive ways and negative ways? Please give one example of each."
    ],
    "minutes": 45,
    "speaker": {
     "voice": "en-CA-LiamNeural",
     "name": "Liam Carter",
     "role": "Campus Program Coordinator",
     "accent": "Canada · Native",
     "initials": "LC",
     "hue": "#10B981"
    },
    "audio": [
     "audio/ti_pt2_0_0.mp3",
     "audio/ti_pt2_0_1.mp3",
     "audio/ti_pt2_0_2.mp3",
     "audio/ti_pt2_0_3.mp3"
    ]
   }
  },
  {
   "id": "tt1",
   "label": "Teacher Resources Test 1",
   "official": true,
   "pdf": "ets-pdf/toefl-ibt-teachers-resources-practice-test-1.pdf",
   "url": "https://www.ets.org/pdfs/toefl/toefl-ibt-teachers-resources-practice-test-1.pdf",
   "bas": [
    {
     "id": "tt1-1",
     "test": "Teacher Resources Test 1",
     "n": 1,
     "ctx": "What did Andre ask you at the party?",
     "tpl": "{6}.",
     "chunks": [
      "wanted",
      "does",
      "he",
      "ended",
      "when",
      "to know",
      "it"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "he",
       "wanted",
       "to know",
       "when",
       "it",
       "ended"
      ]
     ],
     "answer": "He wanted to know when it ended.",
     "tags": [
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt1-2",
     "test": "Teacher Resources Test 1",
     "n": 2,
     "ctx": "Why was the meeting rescheduled?",
     "tpl": "{7}.",
     "chunks": [
      "was moved",
      "to",
      "it",
      "a time",
      "when",
      "everyone",
      "could attend"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "it",
       "was moved",
       "to",
       "a time",
       "when",
       "everyone",
       "could attend"
      ]
     ],
     "answer": "It was moved to a time when everyone could attend.",
     "tags": [
      "пассив",
      "модальный глагол",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt1-3",
     "test": "Teacher Resources Test 1",
     "n": 3,
     "ctx": "I just spoke with the boss about applying for the open position.",
     "tpl": "I am{5}.",
     "chunks": [
      "curious",
      "if",
      "mentioned",
      "any specific requirements",
      "because",
      "he"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "curious",
       "if",
       "he",
       "mentioned",
       "any specific requirements"
      ]
     ],
     "answer": "I am curious if he mentioned any specific requirements.",
     "tags": [
      "условное"
     ],
     "note": ""
    },
    {
     "id": "tt1-4",
     "test": "Teacher Resources Test 1",
     "n": 4,
     "ctx": "Why are you asking about the new restaurant?",
     "tpl": "My{7}.",
     "chunks": [
      "is wondering",
      "it",
      "when",
      "is going",
      "to open",
      "she",
      "friend",
      "Jenna"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "friend",
       "Jenna",
       "is wondering",
       "when",
       "it",
       "is going",
       "to open"
      ]
     ],
     "answer": "My friend Jenna is wondering when it is going to open.",
     "tags": [
      "будущее время",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt1-5",
     "test": "Teacher Resources Test 1",
     "n": 5,
     "ctx": "Do you know anyone who can give me directions to the Big Tree Bistro?",
     "tpl": "{2}Sally{4}.",
     "chunks": [
      "there",
      "to get",
      "how",
      "think",
      "I",
      "where",
      "knows"
     ],
     "sizes": [
      2,
      4
     ],
     "expected": [
      [
       "I",
       "think"
      ],
      [
       "knows",
       "how",
       "to get",
       "there"
      ]
     ],
     "answer": "I think Sally knows how to get there.",
     "tags": [
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt1-6",
     "test": "Teacher Resources Test 1",
     "n": 6,
     "ctx": "What are your plans for the summer?",
     "tpl": "{7}yet.",
     "chunks": [
      "I",
      "don't",
      "I'm",
      "where",
      "to do",
      "going",
      "know",
      "what"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "I",
       "don't",
       "know",
       "what",
       "I'm",
       "going",
       "to do"
      ]
     ],
     "answer": "I don't know what I'm going to do yet.",
     "tags": [
      "будущее время",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt1-7",
     "test": "Teacher Resources Test 1",
     "n": 7,
     "ctx": "What did Ruby ask about the new software?",
     "tpl": "She wanted{7}.",
     "chunks": [
      "help",
      "however",
      "if",
      "it",
      "to know",
      "with",
      "need",
      "you"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "to know",
       "if",
       "you",
       "need",
       "help",
       "with",
       "it"
      ]
     ],
     "answer": "She wanted to know if you need help with it.",
     "tags": [
      "условное",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt1-8",
     "test": "Teacher Resources Test 1",
     "n": 8,
     "ctx": "Why did Gustavo call you this morning?",
     "tpl": "He wanted{7}.",
     "chunks": [
      "where",
      "a leak",
      "could find",
      "he",
      "to know",
      "a plumber",
      "to fix",
      "is"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "to know",
       "where",
       "he",
       "could find",
       "a plumber",
       "to fix",
       "a leak"
      ]
     ],
     "answer": "He wanted to know where he could find a plumber to fix a leak.",
     "tags": [
      "модальный глагол",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt1-9",
     "test": "Teacher Resources Test 1",
     "n": 9,
     "ctx": "I heard that the supervisor was looking for you.",
     "tpl": "She{7}.",
     "chunks": [
      "we",
      "wanted",
      "to finish",
      "finished",
      "to know",
      "when",
      "the project",
      "expect"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "wanted",
       "to know",
       "when",
       "we",
       "expect",
       "the project",
       "to finish"
      ]
     ],
     "answer": "She wanted to know when we expect the project to finish.",
     "tags": [
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt1-10",
     "test": "Teacher Resources Test 1",
     "n": 10,
     "ctx": "Julio said you had a question about the research paper.",
     "tpl": "I'm hoping{5}I might{2}.",
     "chunks": [
      "me",
      "you",
      "can",
      "tell",
      "where",
      "some reliable sources",
      "find"
     ],
     "sizes": [
      5,
      2
     ],
     "expected": [
      [
       "you",
       "can",
       "tell",
       "me",
       "where"
      ],
      [
       "find",
       "some reliable sources"
      ]
     ],
     "answer": "I'm hoping you can tell me where I might find some reliable resources.",
     "tags": [
      "модальный глагол",
      "инфинитив/герундий"
     ],
     "note": "ets-typo"
    }
   ],
   "email": {
    "situation": "You are planning a business trip to another city. Your colleague, Maria, recently traveled to the same city for work. You want to ask her recommendations for places to eat and things to do during your free time.",
    "bullets": [
     "Explain why you are traveling to the city.",
     "Ask for her recommendations about restaurants and activities.",
     "Mention what you'd most like to do and what you'd like to avoid."
    ],
    "to": "Maria",
    "subject": "Recommendations for Upcoming Business Trip",
    "minutes": 7
   },
   "discussion": {
    "question": "More and more people can work remotely on portable electronic devices rather than in a dedicated office. These workers often have more flexibility regarding when and where they work, allowing them to become what are known as \"digital nomads\"-that is, workers who travel regularly and work from different locations, both inside and outside their own countries. Do you think digital nomadism is likely to continue increasing? Why or why not?",
    "comments": [
     "While digital nomadism does offer unparalleled freedom, it's important to note that it heavily relies on strong Internet connectivity. This requirement can significantly limit the destinations one can choose to work from, so digital nomadism probably won't increase globally as much as some people think.",
     "While Claire makes a good point, Internet technologies and speed are always improving, so I think digital nomadism will continue to grow. Why work in a stuffy city office building just so you can afford to travel to someplace beautiful once or twice a year when you could work from such places all year round?"
    ],
    "bullets": [
     "Express and support your opinion.",
     "Make a contribution to the discussion in your own words."
    ],
    "minutes": 10
   },
   "lnr": {
    "scenario": "You are training to assist visitors at a university orientation event. Listen to the speaker and repeat what she says. Repeat only once.",
    "lines": [
     "Welcome to our event.",
     "Get your name badge at the registration desk.",
     "Our event is in the auditorium.",
     "For small group sessions, we will be in the breakout rooms over here.",
     "Snacks can be found in the vending area throughout the event.",
     "Please see the information desk if you need an agenda.",
     "If you want to check session times and locations, please use the schedule provided."
    ],
    "minutes": 12,
    "speaker": {
     "voice": "en-CA-LiamNeural",
     "name": "Liam Carter",
     "role": "Campus Program Coordinator",
     "accent": "Canada · Native",
     "initials": "LC",
     "hue": "#10B981"
    },
    "audio": [
     "audio/lnr_tt1_0_0.mp3",
     "audio/lnr_tt1_0_1.mp3",
     "audio/lnr_tt1_0_2.mp3",
     "audio/lnr_tt1_0_3.mp3",
     "audio/lnr_tt1_0_4.mp3",
     "audio/lnr_tt1_0_5.mp3",
     "audio/lnr_tt1_0_6.mp3"
    ]
   },
   "ti": {
    "scenario": "You have volunteered for a research study about work-life balance. You will have a short online interview with a researcher. The researcher will ask you some questions. Please answer the interviewer's questions.",
    "questions": [
     "Thank you for participating. Today, I'd like to ask you some questions about your work-life balance. First, can you share one or two strategies that you use that you think are effective in managing your work-life balance?",
     "I see. Many companies are now developing programs to help employees manage work-life balance. Would programs like this affect your interest in working for a particular company? Why or why not?",
     "Interesting. Some companies also offer flexible working hours or remote work options to help employees achieve a better work-life balance, but they are concerned that these options would reduce employee attention to tasks or engagement in the workplace. Do you think such programs are a good strategy for companies? Why or why not?",
     "Good points. Lastly, looking to the future, do you think people's attitudes towards work-life balance will change? For example, do you think people will prioritize personal life over work, or work over personal life? Explain your thoughts."
    ],
    "minutes": 45,
    "speaker": {
     "voice": "en-US-JennyNeural",
     "name": "Sarah Bennett",
     "role": "Admissions & Research Lead",
     "accent": "US · Clear",
     "initials": "SB",
     "hue": "#F59E0B"
    },
    "audio": [
     "audio/ti_tt1_0_0.mp3",
     "audio/ti_tt1_0_1.mp3",
     "audio/ti_tt1_0_2.mp3",
     "audio/ti_tt1_0_3.mp3"
    ]
   }
  },
  {
   "id": "tt2",
   "label": "Teacher Resources Test 2",
   "official": true,
   "pdf": "ets-pdf/toefl-ibt-teachers-resources-practice-test-2.pdf",
   "url": "https://www.ets.org/pdfs/toefl/toefl-ibt-teachers-resources-practice-test-2.pdf",
   "bas": [
    {
     "id": "tt2-1",
     "test": "Teacher Resources Test 2",
     "n": 1,
     "ctx": "Are you going to the concert tonight?",
     "tpl": "{7}music.",
     "chunks": [
      "do",
      "kind",
      "of",
      "that",
      "not",
      "like",
      "I"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "I",
       "do",
       "not",
       "like",
       "that",
       "kind",
       "of"
      ]
     ],
     "answer": "I do not like that kind of music.",
     "tags": [
      "относительное придаточное"
     ],
     "note": ""
    },
    {
     "id": "tt2-2",
     "test": "Teacher Resources Test 2",
     "n": 2,
     "ctx": "Did you enjoy the book I lent you?",
     "tpl": "I did not{4}.",
     "chunks": [
      "find",
      "to be",
      "was",
      "very engaging",
      "the story"
     ],
     "sizes": [
      4
     ],
     "expected": [
      [
       "find",
       "the story",
       "to be",
       "very engaging"
      ]
     ],
     "answer": "I did not find the story to be very engaging.",
     "tags": [
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt2-3",
     "test": "Teacher Resources Test 2",
     "n": 3,
     "ctx": "The latest marketing campaign was a tremendous success!",
     "tpl": "{6}can be.",
     "chunks": [
      "realized",
      "I",
      "never",
      "too",
      "social media",
      "how",
      "effective"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "I",
       "never",
       "realized",
       "how",
       "effective",
       "social media"
      ]
     ],
     "answer": "I never realized how effective social media can be.",
     "tags": [
      "модальный глагол"
     ],
     "note": ""
    },
    {
     "id": "tt2-4",
     "test": "Teacher Resources Test 2",
     "n": 4,
     "ctx": "Why was Martha talking to the owner of the garden shop?",
     "tpl": "She wanted{6}.",
     "chunks": [
      "planting",
      "some flowers",
      "start",
      "when",
      "to know",
      "to",
      "so"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "to know",
       "when",
       "to",
       "start",
       "planting",
       "some flowers"
      ]
     ],
     "answer": "She wanted to know when to start planting some flowers.",
     "tags": [
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt2-5",
     "test": "Teacher Resources Test 2",
     "n": 5,
     "ctx": "Evan said you have a question for me.",
     "tpl": "I'd like{6}.",
     "chunks": [
      "to know",
      "where",
      "because",
      "the programming job",
      "you",
      "about",
      "found out"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "to know",
       "where",
       "you",
       "found out",
       "about",
       "the programming job"
      ]
     ],
     "answer": "I'd like to know where you found out about the programming job.",
     "tags": [
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt2-6",
     "test": "Teacher Resources Test 2",
     "n": 6,
     "ctx": "What did you think of the movie?",
     "tpl": "In{6}.",
     "chunks": [
      "was",
      "very",
      "my opinion",
      "it",
      "not",
      "entertaining"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "my opinion",
       "it",
       "was",
       "not",
       "very",
       "entertaining"
      ]
     ],
     "answer": "In my opinion it was not very entertaining.",
     "tags": [
      "пассив",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt2-7",
     "test": "Teacher Resources Test 2",
     "n": 7,
     "ctx": "Do you want to try the new recipe I found?",
     "tpl": "No, I{5}.",
     "chunks": [
      "at cooking",
      "am",
      "good",
      "not",
      "complex dishes"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "am",
       "not",
       "good",
       "at cooking",
       "complex dishes"
      ]
     ],
     "answer": "No, I am not good at cooking complex dishes.",
     "tags": [
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt2-8",
     "test": "Teacher Resources Test 2",
     "n": 8,
     "ctx": "Have you finished reading the novel?",
     "tpl": "{4}yet.",
     "chunks": [
      "reached",
      "I",
      "the last chapter",
      "already",
      "haven't"
     ],
     "sizes": [
      4
     ],
     "expected": [
      [
       "I",
       "haven't",
       "reached",
       "the last chapter"
      ]
     ],
     "answer": "I haven't reached the last chapter yet.",
     "tags": [
      "прочее"
     ],
     "note": ""
    },
    {
     "id": "tt2-9",
     "test": "Teacher Resources Test 2",
     "n": 9,
     "ctx": "Will you attend the seminar tomorrow?",
     "tpl": "I{6}.",
     "chunks": [
      "have",
      "topic",
      "interest",
      "in",
      "that",
      "no",
      "not"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "have",
       "no",
       "interest",
       "in",
       "that",
       "topic"
      ]
     ],
     "answer": "I have no interest in that topic.",
     "tags": [
      "относительное придаточное"
     ],
     "note": ""
    },
    {
     "id": "tt2-10",
     "test": "Teacher Resources Test 2",
     "n": 10,
     "ctx": "Did you buy the groceries I asked for?",
     "tpl": "The store{6}.",
     "chunks": [
      "not",
      "did",
      "have",
      "everything",
      "on",
      "none",
      "the list"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "did",
       "not",
       "have",
       "everything",
       "on",
       "the list"
      ]
     ],
     "answer": "The store did not have everything on the list.",
     "tags": [
      "инфинитив/герундий"
     ],
     "note": ""
    }
   ],
   "email": {
    "situation": "You have been working on a group project with several classmates for a course. One of your group members, Alex, has not been participating actively and has missed several assignments. You want to address this issue and find a solution.",
    "bullets": [
     "Describe the current progress of the group project.",
     "Explain how his lack of participation is affecting the group.",
     "Suggest ways he can contribute to the project moving forward."
    ],
    "to": "Alex",
    "subject": "Group Project Participation",
    "minutes": 7
   },
   "discussion": {
    "question": "Art and media have the power to influence public opinion and behavior on environmental issues. For example, movies and social media can bring attention to climate change and inspire action with powerful words, images, and stories. However, some worry that art and media may oversimplify complex environmental issues or focus too much on negative aspects for dramatic effect. Do you think art and media are an appropriate way to increase public awareness of complex environmental issues? Why or why not?",
    "comments": [
     "It's evident that commercial interests in media can slant the representation of issues like climate change, pushing certain agendas. This bias can mislead the public, overshadowing impartial scientific evidence.",
     "I believe innovative media campaigns and interactive artworks have a unique ability to connect with people on a personal level, driving home the urgency of environmental issues more than dry facts ever could. Such creative expressions can motivate individuals to take immediate action, showcasing practical ways to contribute to environmental sustainability."
    ],
    "bullets": [
     "Express and support your opinion.",
     "Make a contribution to the discussion in your own words."
    ],
    "minutes": 10
   },
   "lnr": {
    "scenario": "You are guiding students through the process of checking out books at the university library. Listen to the speaker and repeat what she says. Repeat only once.",
    "lines": [
     "Welcome to the library.",
     "Our self-checkout station is for quick service.",
     "You can start here to scan your library card.",
     "Student aids are at the help desk in case you need assis tance.",
     "We hope everyone will ensure that books are returned on time.",
     "Check your account online for updates on due dates and fines.",
     "When you are finished reading them, please place all your books in the return bin."
    ],
    "minutes": 12,
    "speaker": {
     "voice": "en-US-JennyNeural",
     "name": "Sarah Bennett",
     "role": "Admissions & Research Lead",
     "accent": "US · Clear",
     "initials": "SB",
     "hue": "#F59E0B"
    },
    "audio": [
     "audio/lnr_tt2_0_0.mp3",
     "audio/lnr_tt2_0_1.mp3",
     "audio/lnr_tt2_0_2.mp3",
     "audio/lnr_tt2_0_3.mp3",
     "audio/lnr_tt2_0_4.mp3",
     "audio/lnr_tt2_0_5.mp3",
     "audio/lnr_tt2_0_6.mp3"
    ]
   },
   "ti": {
    "scenario": "You have volunteered for a research study about exercise habits. You will have a short online interview with a researcher. The researcher will ask you some questions. Please answer the interviewer's questions.",
    "questions": [
     "Thank you for taking part in this study. Today, I'd like to ask you some questions about your exercise habits. First, can you describe the type of exercise you or someone you know typically does regularly, such as running, yoga, or weightlifting? Why?",
     "I see. Some exercise programs are done alone, and some are designed to be done with others. Would you prefer to exercise alone, or would you prefer to exercise with others? Why?",
     "Interesting. Some people believe that exercising outdoors is both more beneficial and more enjoyable than exercising indoors. Do you agree or disagree and why?",
     "Good points. Lastly, I would like to ask about using fitness apps. Some people like to use fitness apps on smart phones to organize their fitness schedules. Do you agree this is a good way to keep track of your exercising goals? Why or why not?"
    ],
    "minutes": 45,
    "speaker": {
     "voice": "en-GB-SoniaNeural",
     "name": "Dr. Clara Hughes",
     "role": "Academic Assessor",
     "accent": "UK · Academic",
     "initials": "CH",
     "hue": "#A78BFA"
    },
    "audio": [
     "audio/ti_tt2_0_0.mp3",
     "audio/ti_tt2_0_1.mp3",
     "audio/ti_tt2_0_2.mp3",
     "audio/ti_tt2_0_3.mp3"
    ]
   }
  },
  {
   "id": "tt3",
   "label": "Teacher Resources Test 3",
   "official": true,
   "pdf": "ets-pdf/toefl-ibt-teachers-resources-practice-test-3.pdf",
   "url": "https://www.ets.org/pdfs/toefl/toefl-ibt-teachers-resources-practice-test-3.pdf",
   "bas": [
    {
     "id": "tt3-1",
     "test": "Teacher Resources Test 3",
     "n": 1,
     "ctx": "I'm planning to study abroad next year.",
     "tpl": "{5}to visit.",
     "chunks": [
      "you",
      "which",
      "planning",
      "countries/ in Europe",
      "are",
      "plan"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "which",
       "countries/ in Europe",
       "are",
       "you",
       "planning"
      ]
     ],
     "answer": "Which countries in Europe are you planning to visit?",
     "tags": [
      "прямой вопрос",
      "относительное придаточное",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt3-2",
     "test": "Teacher Resources Test 3",
     "n": 2,
     "ctx": "I'm excited to go camping this weekend.",
     "tpl": "{6}near the campground?",
     "chunks": [
      "that",
      "you",
      "have",
      "black bears",
      "live",
      "heard"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "have",
       "you",
       "heard",
       "that",
       "black bears",
       "live"
      ]
     ],
     "answer": "Have you heard that black bears live near the campground?",
     "tags": [
      "прямой вопрос",
      "относительное придаточное"
     ],
     "note": ""
    },
    {
     "id": "tt3-3",
     "test": "Teacher Resources Test 3",
     "n": 3,
     "ctx": "I'm planning to take a photography class.",
     "tpl": "{1}type{6}?",
     "chunks": [
      "the",
      "interests",
      "what",
      "more",
      "you",
      "photography",
      "most",
      "of"
     ],
     "sizes": [
      1,
      6
     ],
     "expected": [
      [
       "what"
      ],
      [
       "of",
       "photography",
       "interests",
       "you",
       "the",
       "most"
      ]
     ],
     "answer": "What type of photography interests you the most?",
     "tags": [
      "прямой вопрос"
     ],
     "note": ""
    },
    {
     "id": "tt3-4",
     "test": "Teacher Resources Test 3",
     "n": 4,
     "ctx": "I'm thinking of adopting a dog this summer.",
     "tpl": "{1}breed{5}?",
     "chunks": [
      "which",
      "plan",
      "of dog",
      "you",
      "do",
      "to adopt",
      "planning"
     ],
     "sizes": [
      1,
      5
     ],
     "expected": [
      [
       "which"
      ],
      [
       "of dog",
       "do",
       "you",
       "plan",
       "to adopt"
      ]
     ],
     "answer": "Which breed of dog do you plan to adopt?",
     "tags": [
      "прямой вопрос",
      "относительное придаточное",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt3-5",
     "test": "Teacher Resources Test 3",
     "n": 5,
     "ctx": "I'm going to start writing a biography",
     "tpl": "{1}historical figure{5}?",
     "chunks": [
      "have",
      "about",
      "to write",
      "which",
      "chosen",
      "you",
      "choose"
     ],
     "sizes": [
      1,
      5
     ],
     "expected": [
      [
       "which"
      ],
      [
       "have",
       "you",
       "chosen",
       "to write",
       "about"
      ]
     ],
     "answer": "Which historical figure have you chosen to write about?",
     "tags": [
      "прямой вопрос",
      "относительное придаточное",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt3-6",
     "test": "Teacher Resources Test 3",
     "n": 6,
     "ctx": "I'm moving to a new city next month.",
     "tpl": "{2}you{4}?",
     "chunks": [
      "to move",
      "from here",
      "away",
      "why",
      "have",
      "chosen"
     ],
     "sizes": [
      2,
      4
     ],
     "expected": [
      [
       "why",
       "have"
      ],
      [
       "chosen",
       "to move",
       "away",
       "from here"
      ]
     ],
     "answer": "Why have you chosen to move away from here?",
     "tags": [
      "прямой вопрос",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt3-7",
     "test": "Teacher Resources Test 3",
     "n": 7,
     "ctx": "I'm planning to start a new project at work.",
     "tpl": "{6}?",
     "chunks": [
      "to complete",
      "the new assignment",
      "when",
      "expect",
      "you",
      "do"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "when",
       "do",
       "you",
       "expect",
       "to complete",
       "the new assignment"
      ]
     ],
     "answer": "When do you expect to complete the new assignment?",
     "tags": [
      "прямой вопрос",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt3-8",
     "test": "Teacher Resources Test 3",
     "n": 8,
     "ctx": "I'm going to submit my application today.",
     "tpl": "Have{6}?",
     "chunks": [
      "the position",
      "applied",
      "your coworkers",
      "any",
      "has",
      "of",
      "for"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "any",
       "of",
       "your coworkers",
       "applied",
       "for",
       "the position"
      ]
     ],
     "answer": "Have any of your coworkers applied for the position?",
     "tags": [
      "прямой вопрос"
     ],
     "note": ""
    },
    {
     "id": "tt3-9",
     "test": "Teacher Resources Test 3",
     "n": 9,
     "ctx": "I'm attending a friend's wedding next week.",
     "tpl": "{4}afterward?",
     "chunks": [
      "plan to attend",
      "the wedding reception",
      "you",
      "do"
     ],
     "sizes": [
      4
     ],
     "expected": [
      [
       "do",
       "you",
       "plan to attend",
       "the wedding reception"
      ]
     ],
     "answer": "Do you plan to attend the wedding reception afterward?",
     "tags": [
      "прямой вопрос",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt3-10",
     "test": "Teacher Resources Test 3",
     "n": 10,
     "ctx": "I had a great time at the dinner party last night.",
     "tpl": "Did{5}?",
     "chunks": [
      "serve",
      "they",
      "the main course",
      "before",
      "any appetizers"
     ],
     "sizes": [
      5
     ],
     "expected": [
      [
       "they",
       "serve",
       "any appetizers",
       "before",
       "the main course"
      ]
     ],
     "answer": "Did they serve any appetizers before the main course?",
     "tags": [
      "прямой вопрос"
     ],
     "note": ""
    }
   ],
   "email": {
    "situation": "You are a member of the neighborhood association, and you have noticed that the local park needs some maintenance. You decide to contact the association president, Mr. Williams, to discuss the issues and offer a suggestion.",
    "bullets": [
     "Describe the maintenance issue you have observed in the park.",
     "Explain why it is important to address the issue.",
     "Make a suggestion for how to deal with the issue."
    ],
    "to": "Mr. Williams",
    "subject": "Concern about park maintenance",
    "minutes": 7
   },
   "discussion": {
    "question": "Next week we'll be discussing the impact of urbanization on community life. Urbanization has led to the development of large cities with diverse populations. Some people believe that urbanization fosters a sense of community and cultural exchange, while others think it leads to social isolation and the breakdown of close-knit communities usually found in small towns and villages. What are your thoughts on this and why?",
    "comments": [
     "I believe urbanization fosters a sense of community and cultural exchange. Large cities bring together people from different backgrounds, creating opportunities for cultural interaction and mutual understanding. Urban areas often have vibrant social scenes that encourage community building.",
     "In my opinion, urbanization leads to social isolation and the breakdown of close-knit communities. The fast-paced city life can make it difficult for people to form meaningful connections. Traditional community bonds, often found in smaller towns, tend to weaken in urban settings."
    ],
    "bullets": [
     "Express and support your opinion.",
     "Make a contribution to the discussion in your own words."
    ],
    "minutes": 10
   },
   "lnr": {
    "scenario": "You are being trained to assist customers at a hotel front desk. Listen to your manager and repeat what he says. Repeat only once.",
    "lines": [
     "Welcome, let's get started and check you in.",
     "There is a reception desk over here for you.",
     "The elevators are located just off the main lobby.",
     "Our hotel lounge is available for relaxation.",
     "If needed, we can store your bags in the luggage storage room.",
     "Our amenities and services are listed on the notice boards throughout t",
     "To avoid being charged a late-departure fee, be sure to check out of your"
    ],
    "minutes": 12,
    "speaker": {
     "voice": "en-GB-SoniaNeural",
     "name": "Dr. Clara Hughes",
     "role": "Academic Assessor",
     "accent": "UK · Academic",
     "initials": "CH",
     "hue": "#A78BFA"
    },
    "audio": [
     "audio/lnr_tt3_0_0.mp3",
     "audio/lnr_tt3_0_1.mp3",
     "audio/lnr_tt3_0_2.mp3",
     "audio/lnr_tt3_0_3.mp3",
     "audio/lnr_tt3_0_4.mp3",
     "audio/lnr_tt3_0_5.mp3",
     "audio/lnr_tt3_0_6.mp3"
    ]
   },
   "ti": {
    "scenario": "You have volunteered for a research study about social media use. You will have a short online interview with a researcher. The researcher will ask you some questions. Please answer the interviewer's questions.",
    "questions": [
     "Thank you for participating in this study. Today, I'd like to ask you some questions about how you use social media. First, if you were to choose a social media platform to use most regularly, which one would you choose, and why?",
     "Interesting. Do you think social media is more beneficial for younger people or older people? Why?",
     "Alright. Some people believe that social media can help people stay connected, while others think it can lead to feelings of isolation. What are your thoughts on this? Do you agree or disagree? Why?",
     "Good points. Finally, do you think social media use will continue to grow in the future, or will people start to limit their usage? What factors do you think will most affect future usage of social media? Explain your thoughts."
    ],
    "minutes": 45,
    "speaker": {
     "voice": "en-US-GuyNeural",
     "name": "David Brooks",
     "role": "Lab & Campus Manager",
     "accent": "US · Conversational",
     "initials": "DB",
     "hue": "#FB7185"
    },
    "audio": [
     "audio/ti_tt3_0_0.mp3",
     "audio/ti_tt3_0_1.mp3",
     "audio/ti_tt3_0_2.mp3",
     "audio/ti_tt3_0_3.mp3"
    ]
   }
  },
  {
   "id": "tt4",
   "label": "Teacher Resources Test 4",
   "official": true,
   "pdf": "ets-pdf/toefl-ibt-teachers-resources-practice-test-4.pdf",
   "url": "https://www.ets.org/pdfs/toefl/toefl-ibt-teachers-resources-practice-test-4.pdf",
   "bas": [
    {
     "id": "tt4-1",
     "test": "Teacher Resources Test 4",
     "n": 1,
     "ctx": "Where did you get your shoes?",
     "tpl": "{6}.",
     "chunks": [
      "visited",
      "had",
      "it",
      "last month",
      "the shop",
      "a sale",
      "I"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "the shop",
       "I",
       "visited",
       "last month",
       "had",
       "a sale"
      ]
     ],
     "answer": "The shop I visited last month had a sale.",
     "tags": [
      "прочее"
     ],
     "note": ""
    },
    {
     "id": "tt4-2",
     "test": "Teacher Resources Test 4",
     "n": 2,
     "ctx": "The workshop yesterday was very informative.",
     "tpl": "{7}soon?",
     "chunks": [
      "another one",
      "do",
      "there",
      "if",
      "be",
      "you know",
      "will"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "do",
       "you know",
       "if",
       "there",
       "will",
       "be",
       "another one"
      ]
     ],
     "answer": "Do you know if there will be another one soon?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос",
      "будущее время",
      "условное"
     ],
     "note": ""
    },
    {
     "id": "tt4-3",
     "test": "Teacher Resources Test 4",
     "n": 3,
     "ctx": "The new restaurant downtown has amazing reviews.",
     "tpl": "{7}?",
     "chunks": [
      "know",
      "do",
      "if",
      "has",
      "vegetarian options",
      "have",
      "you",
      "they"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "do",
       "you",
       "know",
       "if",
       "they",
       "have",
       "vegetarian options"
      ]
     ],
     "answer": "Do you know if they have vegetarian options?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос",
      "условное"
     ],
     "note": ""
    },
    {
     "id": "tt4-4",
     "test": "Teacher Resources Test 4",
     "n": 4,
     "ctx": "That was a great movie we watched last night.",
     "tpl": "{1}you{6}?",
     "chunks": [
      "that",
      "by",
      "director",
      "would",
      "like",
      "another film",
      "to see"
     ],
     "sizes": [
      1,
      6
     ],
     "expected": [
      [
       "would"
      ],
      [
       "like",
       "to see",
       "another film",
       "by",
       "that",
       "director"
      ]
     ],
     "answer": "Would you like to see another film by that director?",
     "tags": [
      "прямой вопрос",
      "относительное придаточное",
      "модальный глагол",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt4-5",
     "test": "Teacher Resources Test 4",
     "n": 5,
     "ctx": "I'm planning to visit my grandparents next weekend.",
     "tpl": "{1}you{6}?",
     "chunks": [
      "to the airport",
      "tell me",
      "you",
      "can",
      "need",
      "a lift",
      "whether"
     ],
     "sizes": [
      1,
      6
     ],
     "expected": [
      [
       "can"
      ],
      [
       "tell me",
       "whether",
       "you",
       "need",
       "a lift",
       "to the airport"
      ]
     ],
     "answer": "Can you tell me whether you need a lift to the airport?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос",
      "модальный глагол",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt4-6",
     "test": "Teacher Resources Test 4",
     "n": 6,
     "ctx": "The book you lent me was fascinating.",
     "tpl": "{5}written{1}?",
     "chunks": [
      "has",
      "you know",
      "have",
      "the author",
      "if",
      "other books",
      "do"
     ],
     "sizes": [
      5,
      1
     ],
     "expected": [
      [
       "do",
       "you know",
       "if",
       "the author",
       "has"
      ],
      [
       "other books"
      ]
     ],
     "answer": "Do you know if the author has written other books?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос",
      "условное"
     ],
     "note": ""
    },
    {
     "id": "tt4-7",
     "test": "Teacher Resources Test 4",
     "n": 7,
     "ctx": "The new software update looks promising.",
     "tpl": "On{6}?",
     "chunks": [
      "able",
      "which",
      "the download",
      "website",
      "to find",
      "were you"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "which",
       "website",
       "were you",
       "able",
       "to find",
       "the download"
      ]
     ],
     "answer": "On which website were you able to find the download?",
     "tags": [
      "относительное придаточное",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt4-8",
     "test": "Teacher Resources Test 4",
     "n": 8,
     "ctx": "The new coffee shop downtown is very popular.",
     "tpl": "Is{7}?",
     "chunks": [
      "that",
      "football matches",
      "you can",
      "on screen",
      "watch",
      "where",
      "the one"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "that",
       "the one",
       "where",
       "you can",
       "watch",
       "football matches",
       "on screen"
      ]
     ],
     "answer": "Is that the one where you can watch football matches on screen?",
     "tags": [
      "прямой вопрос",
      "относительное придаточное",
      "пассив",
      "модальный глагол"
     ],
     "note": ""
    },
    {
     "id": "tt4-9",
     "test": "Teacher Resources Test 4",
     "n": 9,
     "ctx": "We had a great time at the concert last night.",
     "tpl": "{7}?",
     "chunks": [
      "that band",
      "is performing",
      "when",
      "how",
      "find out",
      "again",
      "can we"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "how",
       "can we",
       "find out",
       "when",
       "that band",
       "is performing",
       "again"
      ]
     ],
     "answer": "How can we find out when that band is performing again?",
     "tags": [
      "прямой вопрос",
      "относительное придаточное",
      "модальный глагол",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt4-10",
     "test": "Teacher Resources Test 4",
     "n": 10,
     "ctx": "I really enjoyed the hiking trip last weekend.",
     "tpl": "{7}for this month?",
     "chunks": [
      "if",
      "more trips",
      "planned",
      "there are",
      "you",
      "tell me",
      "can"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "can",
       "you",
       "tell me",
       "if",
       "there are",
       "more trips",
       "planned"
      ]
     ],
     "answer": "Can you tell me if there are more trips planned for this month?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос",
      "условное",
      "модальный глагол"
     ],
     "note": ""
    }
   ],
   "email": {
    "situation": "You are a student organizing a study group for an upcoming exam. You want to invite your classmates to join the group and explain to them your ideas about how the group should proceed.",
    "bullets": [
     "Explain the purpose of the study group.",
     "Describe the topics you plan to cover during the study sessions and other ideas you have for the sessions.",
     "Suggest a time and location for the first meeting."
    ],
    "to": "Classmates",
    "subject": "Invitation to join study group",
    "minutes": 7
   },
   "discussion": {
    "question": "Next week we'll be discussing the impact of digital media on traditional forms of communication. Some argue that digital media has had a beneficial effect overall, as it has greatly improved global communication and connectivity. Others believe it has had a largely negative effect, leading to the decline of face-to-face interactions and reduced quality of relationships. What is your opinion on this?",
    "comments": [
     "I believe digital media has primarily had a positive effect. It allows people to stay in touch over long distances with friends and family with whom they may not have had much contact otherwise. The convenience and speed of digital media allow people to communicate with ease.",
     "Although it seems like a good thing on the surface, I think digital media has led to some serious problems. People often spend more time online than engaging in real-life conversations, which can erode social bonds and reduce the quality of communication with others. We need to find a balance between digital and traditional communication."
    ],
    "bullets": [
     "Express and support your opinion.",
     "Make a contribution to the discussion in your own words."
    ],
    "minutes": 10
   },
   "lnr": {
    "scenario": "You are being trained to assist visitors at a nature reserve. Listen to your trainer and repeat what he says. Repeat only once. Repeat only once.",
    "lines": [
     "Welcome to our local nature reserve.",
     "Take a nature walk on our hiking trails.",
     "The picnic area's a perfect place to enjoy your lunch.",
     "The visitor center has helpful information for guests.",
     "The observation tower offers a great view of the forest.",
     "Our restroom facilities are located just beside the entrance.",
     "While you're exploring the grounds, please respect all wildlife and follow the"
    ],
    "minutes": 12,
    "speaker": {
     "voice": "en-US-GuyNeural",
     "name": "David Brooks",
     "role": "Lab & Campus Manager",
     "accent": "US · Conversational",
     "initials": "DB",
     "hue": "#FB7185"
    },
    "audio": [
     "audio/lnr_tt4_0_0.mp3",
     "audio/lnr_tt4_0_1.mp3",
     "audio/lnr_tt4_0_2.mp3",
     "audio/lnr_tt4_0_3.mp3",
     "audio/lnr_tt4_0_4.mp3",
     "audio/lnr_tt4_0_5.mp3",
     "audio/lnr_tt4_0_6.mp3"
    ]
   },
   "ti": {
    "scenario": "You have volunteered for a research study about food preferences. You will have a short online interview with a researcher. The researcher will ask you some questions. Please answer the interviewer's questions.",
    "questions": [
     "Thank you for your participation. Today, I’d like to ask you some questions about your food preferences. First, in your opinion, what kinds of meals do people your age enjoy most? Are they traditional, modern, or something in between?",
     "I see. And what kind of meals do you usually have on busy days—do you cook, eat out, or pick up something ready-made?",
     "Interesting. Many people say that modern life has changed how we eat. Do you think people today have healthier eating habits than in the past? Why or why not?",
     "Good points. I just have one more question. Some people believe that preparing traditional meals at home is an important way to stay connected to one’s culture. Do you agree, or do you think it’s possible to connect with culture in other ways? Why?"
    ],
    "minutes": 45,
    "speaker": {
     "voice": "en-US-AriaNeural",
     "name": "Dr. Rachel Lin",
     "role": "Urban Studies Researcher",
     "accent": "US · Natural",
     "initials": "RL",
     "hue": "#FFD000"
    },
    "audio": [
     "audio/ti_tt4_0_0.mp3",
     "audio/ti_tt4_0_1.mp3",
     "audio/ti_tt4_0_2.mp3",
     "audio/ti_tt4_0_3.mp3"
    ]
   }
  },
  {
   "id": "tt5",
   "label": "Teacher Resources Test 5",
   "official": true,
   "pdf": "ets-pdf/toefl-ibt-teachers-resources-practice-test-5.pdf",
   "url": "https://www.ets.org/pdfs/toefl/toefl-ibt-teachers-resources-practice-test-5.pdf",
   "bas": [
    {
     "id": "tt5-1",
     "test": "Teacher Resources Test 5",
     "n": 1,
     "ctx": "Your presentation yesterday was impressive. Thanks.",
     "tpl": "{6}?",
     "chunks": [
      "you want",
      "of it",
      "me",
      "you",
      "to send",
      "do",
      "a copy"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "do",
       "you want",
       "me",
       "to send",
       "you",
       "a copy"
      ]
     ],
     "answer": "Do you want me to send you a copy?",
     "tags": [
      "прямой вопрос",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt5-2",
     "test": "Teacher Resources Test 5",
     "n": 2,
     "ctx": "I wish I hadn't missed the conference last week.",
     "tpl": "{1}you{6}?",
     "chunks": [
      "the recordings",
      "where",
      "don't",
      "know",
      "the sessions",
      "of",
      "to get"
     ],
     "sizes": [
      1,
      6
     ],
     "expected": [
      [
       "don't"
      ],
      [
       "know",
       "where",
       "to get",
       "the recordings",
       "of",
       "the sessions"
      ]
     ],
     "answer": "Don't you know where to get the recordings of the sessions?",
     "tags": [
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt5-3",
     "test": "Teacher Resources Test 5",
     "n": 3,
     "ctx": "The new yoga class was very relaxing.",
     "tpl": "{7}on Saturdays.",
     "chunks": [
      "are",
      "a few",
      "classes",
      "wonder",
      "I",
      "held",
      "if"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "I",
       "wonder",
       "if",
       "a few",
       "classes",
       "are",
       "held"
      ]
     ],
     "answer": "I wonder if a few classes are held on Saturdays.",
     "tags": [
      "условное"
     ],
     "note": ""
    },
    {
     "id": "tt5-4",
     "test": "Teacher Resources Test 5",
     "n": 4,
     "ctx": "We had a blast at the national park yesterday.",
     "tpl": "{6}all year long?",
     "chunks": [
      "does",
      "it",
      "anybody",
      "whether",
      "is open",
      "know",
      "they"
     ],
     "sizes": [
      6
     ],
     "expected": [
      [
       "does",
       "anybody",
       "know",
       "whether",
       "it",
       "is open"
      ]
     ],
     "answer": "Does anybody know whether it is open all year long?",
     "tags": [
      "прямой вопрос",
      "пассив"
     ],
     "note": ""
    },
    {
     "id": "tt5-5",
     "test": "Teacher Resources Test 5",
     "n": 5,
     "ctx": "The film festival this weekend was amazing.",
     "tpl": "{1}we{6}?",
     "chunks": [
      "they",
      "if",
      "are",
      "can",
      "find out",
      "planning",
      "another one"
     ],
     "sizes": [
      1,
      6
     ],
     "expected": [
      [
       "can"
      ],
      [
       "find out",
       "if",
       "they",
       "are",
       "planning",
       "another one"
      ]
     ],
     "answer": "Can we find out if they are planning another one?",
     "tags": [
      "прямой вопрос",
      "условное",
      "модальный глагол",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt5-6",
     "test": "Teacher Resources Test 5",
     "n": 6,
     "ctx": "The workshop on graphic design was very helpful.",
     "tpl": "{1}you{5}?",
     "chunks": [
      "why",
      "each",
      "tell me",
      "how long",
      "was",
      "workshop session",
      "could"
     ],
     "sizes": [
      1,
      5
     ],
     "expected": [
      [
       "could"
      ],
      [
       "tell me",
       "how long",
       "each",
       "workshop session",
       "was"
      ]
     ],
     "answer": "Could you tell me how long each workshop session was?",
     "tags": [
      "прямой вопрос",
      "модальный глагол"
     ],
     "note": ""
    },
    {
     "id": "tt5-7",
     "test": "Teacher Resources Test 5",
     "n": 7,
     "ctx": "The new art exhibit at the museum is stunning.",
     "tpl": "{7}exhibit information ?",
     "chunks": [
      "would",
      "to know",
      "how",
      "I",
      "you",
      "happen",
      "can get"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "would",
       "you",
       "happen",
       "to know",
       "how",
       "I",
       "can get"
      ]
     ],
     "answer": "Would you happen to know how I can get exhibit information?",
     "tags": [
      "прямой вопрос",
      "модальный глагол",
      "инфинитив/герундий"
     ],
     "note": ""
    },
    {
     "id": "tt5-8",
     "test": "Teacher Resources Test 5",
     "n": 8,
     "ctx": "Let's go to that new gym this afternoon.",
     "tpl": "{7}at this time ?",
     "chunks": [
      "know",
      "you",
      "do",
      "is",
      "usually crowded",
      "if",
      "it"
     ],
     "sizes": [
      7
     ],
     "expected": [
      [
       "do",
       "you",
       "know",
       "if",
       "it",
       "is",
       "usually crowded"
      ]
     ],
     "answer": "Do you know if it is usually crowded at this time?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос",
      "условное"
     ],
     "note": ""
    },
    {
     "id": "tt5-9",
     "test": "Teacher Resources Test 5",
     "n": 9,
     "ctx": "I really enjoyed the documentary we watched yesterday.",
     "tpl": "{4}about{3}?",
     "chunks": [
      "you",
      "how",
      "heard",
      "it",
      "they filmed",
      "any details",
      "have"
     ],
     "sizes": [
      4,
      3
     ],
     "expected": [
      [
       "have",
       "you",
       "heard",
       "any details"
      ],
      [
       "how",
       "they filmed",
       "it"
      ]
     ],
     "answer": "Have you heard any details about how they filmed it?",
     "tags": [
      "прямой вопрос"
     ],
     "note": ""
    },
    {
     "id": "tt5-10",
     "test": "Teacher Resources Test 5",
     "n": 10,
     "ctx": "I'm applying for a position at that new technology hub.",
     "tpl": "{2}know{4}?",
     "chunks": [
      "do",
      "they",
      "have",
      "how many",
      "you",
      "open positions"
     ],
     "sizes": [
      2,
      4
     ],
     "expected": [
      [
       "do",
       "you"
      ],
      [
       "how many",
       "open positions",
       "they",
       "have"
      ]
     ],
     "answer": "Do you know how many open positions they have?",
     "tags": [
      "косвенный вопрос",
      "прямой вопрос"
     ],
     "note": ""
    }
   ],
   "email": {
    "situation": "You recently attended a workshop on digital marketing and found it to be very informative. You want to thank the presenter, Ms. Clark, and ask for additional resources to further your understanding of the topic.",
    "bullets": [
     "Thank her for the workshop.",
     "Provide a detailed explanation of why you found the workshop to be informative.",
     "Ask for additional resources or recommendations for further study."
    ],
    "to": "Ms. Clark",
    "subject": "Appreciation and request for additional resources",
    "minutes": 7
   },
   "discussion": {
    "question": "Human activities like pollution and deforestation harm the environment. Some argue we must reduce or eliminate these actions to mitigate their impact. Others support technologies and initiatives that lessen the damage without stopping the activities- such as pollution cleanup or forest restoration. This alternative approach focuses on managing consequences rather than prevention. What do you think is the most effective way to address environmental issues-eliminating harmful activities or minimizing their impact? Why?",
    "comments": [
     "The best way to protect the environment is to stop harmful activities like pollution and deforestation. If we don't end them, the damage will continue and get worse. Prevention is more effective than trying to fix problems after they happen. Reducing future damage only delays the inevitable destruction these activities cause.",
     "Human development has increased to the extent that stopping all harmful activities in time for it to make a difference would be nearly impossible. Instead, we should focus on smarter solutions that reduce harm. Innovations like carbon capture to reduce climate change help limit damage while allowing progress. This approach supports environmental protection without demanding drastic lifestyle changes."
    ],
    "bullets": [
     "Express and support your opinion.",
     "Make a contribution to the discussion in your own words."
    ],
    "minutes": 10
   },
   "lnr": {
    "scenario": "You are being trained to help customers use gym equipment properly. Listen to your trainer and repeat what he says. Repeat only once.",
    "lines": [
     "Here is how to start and adjust the treadmill.",
     "There are many benches in the weightlifting area.",
     "We do encourage the use of yoga mats for stretching out.",
     "The rowing machine is excellent for a full-body workout.",
     "We have plenty of exercise bikes for cardio training.",
     "Please use the wipes provided at each station for cleaning equipment after use.",
     "If you want to see great results quickly, consider joining our daily fitness classes."
    ],
    "minutes": 12,
    "speaker": {
     "voice": "en-US-AriaNeural",
     "name": "Dr. Rachel Lin",
     "role": "Urban Studies Researcher",
     "accent": "US · Natural",
     "initials": "RL",
     "hue": "#FFD000"
    },
    "audio": [
     "audio/lnr_tt5_0_0.mp3",
     "audio/lnr_tt5_0_1.mp3",
     "audio/lnr_tt5_0_2.mp3",
     "audio/lnr_tt5_0_3.mp3",
     "audio/lnr_tt5_0_4.mp3",
     "audio/lnr_tt5_0_5.mp3",
     "audio/lnr_tt5_0_6.mp3"
    ]
   },
   "ti": {
    "scenario": "You have agreed to participate in a research study about career choices. You will have a short online interview with a researcher. The researcher will ask you some questions. Please answer the interviewer's questions.",
    "questions": [
     "Thank you for taking the time to speak with me. I’d like to ask you some questions about career choices. First, from what you’ve seen, what kinds of careers do people around you tend to pursue? For example, do they work in healthcare, education, technology, or something else?",
     "I see. When choosing a career, is job satisfaction your first priority, or do you focus more on salary? Why?",
     "Interesting. Next, I’d like to get your opinion. In recent years, there has been a trend towards people changing careers multiple times throughout their lives instead of sticking to one profession. What are your thoughts on this trend? Do you think it's helpful or hurtful to workers?",
     "Good points. I just have one more question. Some people believe that artificial intelligence will greatly change the kinds of jobs available in the future. Do you think this trend will continue in your chosen field? Why or why not?"
    ],
    "minutes": 45,
    "speaker": {
     "voice": "en-US-ChristopherNeural",
     "name": "Prof. Marcus Vance",
     "role": "University Interviewer",
     "accent": "US · Academic",
     "initials": "MV",
     "hue": "#38BDF8"
    },
    "audio": [
     "audio/ti_tt5_0_0.mp3",
     "audio/ti_tt5_0_1.mp3",
     "audio/ti_tt5_0_2.mp3",
     "audio/ti_tt5_0_3.mp3"
    ]
   }
  },
  {
   "id": "train",
   "label": "Тренировочные (не ETS)",
   "official": false,
   "bas": [],
   "email": [
    {
     "situation": "Your school robotics club is looking for a new mentor for the students who are preparing for the spring competition. You heard that the university engineering faculty runs a mentoring programme, and you decided to write to them.",
     "bullets": [
      "Explain what your club needs from a mentor.",
      "Describe what the students have already achieved this year.",
      "Ask how a person can apply to the mentoring programme."
     ],
     "to": "mentoring@engfaculty.university.by",
     "subject": "Mentoring for our school robotics club",
     "minutes": 7
    },
    {
     "situation": "You attended a two-day workshop on research methods at the Technopark and liked it a lot, but the sessions started before you could get there from school. You decided to write to the organisers.",
     "bullets": [
      "Tell the organisers what you liked about the workshop.",
      "Describe the problem you had with the schedule.",
      "Ask whether the materials and recordings will be shared afterwards."
     ],
     "to": "events@technopark.by",
     "subject": "Feedback on the research methods workshop",
     "minutes": 7
    },
    {
     "situation": "You are planning to apply to a summer research programme for high school students and your teacher recommended it, but the application form asks for a list of your publications. You have not published anything yet.",
     "bullets": [
      "Explain that your teacher recommended the programme.",
      "Describe the situation with your publications.",
      "Ask whether a school project can be submitted instead."
     ],
     "to": "summer.programme@research-lab.by",
     "subject": "Application question: list of publications",
     "minutes": 7
    },
    {
     "situation": "You want to take part in a hackathon in February, but the registration form asks for a project description. You have an idea about using a phone camera to sort apples by size, which is what you did for your school project.",
     "bullets": [
      "Describe the project you want to present.",
      "Explain what you have already built.",
      "Ask about the technical requirements and the judging criteria."
     ],
     "to": "hello@hackathon.by",
     "subject": "Project description for the February hackathon",
     "minutes": 7
    },
    {
     "situation": "You read on the university website that the physics department runs open days for school students in April, but the registration deadline is the same week you have your school trip.",
     "bullets": [
      "Tell the department what you did at ICYS last year.",
      "Describe the conflict with your school trip.",
      "Ask whether there is another date or an online version."
     ],
     "to": "open.day@physics.university.by",
     "subject": "Can I still register for the April open day?",
     "minutes": 7
    },
    {
     "situation": "You want to order parts for the robot you built for your school project, but the supplier only ships to companies. Your father offered to order them, yet the invoice would then be issued in his name.",
     "bullets": [
      "Explain what parts you need and why.",
      "Describe the problem with the supplier's delivery conditions.",
      "Ask whether there is a way to order as an individual."
     ],
     "to": "sales@robotparts.by",
     "subject": "Order for a student project",
     "minutes": 7
    },
    {
     "situation": "You are writing from the Belarusian Students' Union to a university international office. You want to know whether your international certificates will be accepted for the master's programme, and you are worried that the local registrar might not recognise them.",
     "bullets": [
      "Say who you are and what you are applying for.",
      "Describe your concern about the certificates.",
      "Ask whether they can confirm the requirements in writing."
     ],
     "to": "international@university.by",
     "subject": "Recognition of international certificates",
     "minutes": 7
    },
    {
     "situation": "You read that the university summer school on robotics is full every year, so you decided to contact the coordinator a week after the deadline and ask whether there is any chance.",
     "bullets": [
      "Say what you are applying for and when you found out.",
      "Explain that your application is late.",
      "Ask whether there is a waiting list or a later session."
     ],
     "to": "summer.school@university.by",
     "subject": "Late application for the robotics summer school",
     "minutes": 7
    }
   ],
   "discussion": [
    {
     "question": "Should high school students be required to complete a project that they publish or present publicly? Some people say that public work teaches responsibility and helps other students learn. Others believe that such a requirement adds unfair pressure and discourages students who work slowly.",
     "comments": [
      "Public projects are useful because they give students a deadline and an audience, and it is hard to hide a weak result.",
      "I think the pressure matters more than the benefit. A student who needs three weeks for a simple paper would be crushed by a public deadline."
     ],
     "minutes": 10
    },
    {
     "question": "Is it better to learn programming by writing your own programs from scratch or by modifying and reading code written by others? Some educators argue that starting from a blank screen builds real problem-solving skills, while others say that working with existing code teaches how real projects are actually built.",
     "comments": [
      "Starting from a blank screen is the only way to learn to debug, because when you write the code yourself you know exactly where the mistake is.",
      "Working with existing code teaches something no blank screen can: how other people structure solutions and how to read documentation."
     ],
     "minutes": 10
    },
    {
     "question": "Should universities give admission priority to students from rural schools? Some people think that equal competition is fairest, while others argue that students from small schools have fewer opportunities and should be compensated.",
     "comments": [
      "Opportunity, not place of residence, should decide. A student from a big city with good teachers and a modern lab is not in the same situation as a student from a village school.",
      "Rural students often have to work much harder for the same result, and that effort is exactly what universities should reward."
     ],
     "minutes": 10
    },
    {
     "question": "Do you think it is better to learn a second language from a textbook or from real conversation? Some learners say that a grammar book gives a clear foundation, while others argue that you cannot use a language until you have spoken it with someone.",
     "comments": [
      "A textbook is where the rules live, and without the rules you cannot tell why your own sentences sound wrong.",
      "I learned to argue in English by arguing in English. The textbook was still there, but it never once told me that my tone was too harsh."
     ],
     "minutes": 10
    },
    {
     "question": "Should schools keep homework for the summer holidays? Some parents believe that continuity of the habit matters, while others think that summer should be a real break for rest and hobbies.",
     "comments": [
      "A small daily routine keeps the skill alive, and two months without practice is two months of forgetting.",
      "Rest is not laziness. A student who works all summer comes back tired and learns less in September than a rested one."
     ],
     "minutes": 10
    },
    {
     "question": "Is it better for a student to pick a major that matches their passion or one that leads to a well-paid job? Some people say passion and curiosity matter more for long-term success, while others say the first job is what pays the rent.",
     "comments": [
      "Passion without income is a hobby. The first job does not have to be forever, but it does have to exist.",
      "People who love what they study keep learning after the degree, and that is what actually raises their income over ten years."
     ],
     "minutes": 10
    },
    {
     "question": "Should students be allowed to use a calculator in every maths exam? Some teachers say that the exam should test understanding rather than fast arithmetic, while others believe that mental calculation is a basic skill that has to be tested somewhere.",
     "comments": [
      "Understanding is the point of the exam, and a calculator does not take understanding away.",
      "Without doing arithmetic by hand you never really learn what a decimal place is, and some students are quietly relying on the calculator to hide that."
     ],
     "minutes": 10
    },
    {
     "question": "Do you think a four-hour school day is better for students than a six-hour one? Some parents argue that a longer day gives more time for practice and for teachers to work with weaker students, while others say that teenagers need sleep and free time to recover.",
     "comments": [
      "The extra two hours only help if they are used for something. More hours in a row without a break is just more hours of sitting.",
      "Sleep is when the brain actually consolidates what was learned in the day, so cutting it short quietly costs more than the extra lesson gains."
     ],
     "minutes": 10
    }
   ],
   "lnr": [
    {
     "scenario": "Собственные предложения для отработки произношения.",
     "lines": [
      "Welcome to the city museum. The main exhibition is on the ground floor.",
      "The paintings from the nineteenth century are in hall two.",
      "Please keep your voice low inside the halls.",
      "The café is on the first floor, next to the big window.",
      "Tours start every hour at the information desk.",
      "Do not touch the sculptures in the courtyard.",
      "The museum closes at six on weekdays."
     ],
     "minutes": 12,
     "speaker": {
      "voice": "en-US-ChristopherNeural",
      "name": "Prof. Marcus Vance",
      "role": "University Interviewer",
      "accent": "US · Academic",
      "initials": "MV",
      "hue": "#38BDF8"
     },
     "audio": [
      "audio/lnr_train_0_0.mp3",
      "audio/lnr_train_0_1.mp3",
      "audio/lnr_train_0_2.mp3",
      "audio/lnr_train_0_3.mp3",
      "audio/lnr_train_0_4.mp3",
      "audio/lnr_train_0_5.mp3",
      "audio/lnr_train_0_6.mp3"
     ]
    },
    {
     "scenario": "Собственные предложения для отработки произношения.",
     "lines": [
      "Your order is ready at the front counter in ten minutes.",
      "Please bring your ticket with you when you collect it.",
      "The drink machine is next to the entrance.",
      "We have changed the recipe to include less sugar.",
      "The shop is open until nine this evening.",
      "Ask the staff if you need a receipt.",
      "The bike parking is behind the building."
     ],
     "minutes": 12,
     "speaker": {
      "voice": "en-CA-LiamNeural",
      "name": "Liam Carter",
      "role": "Campus Program Coordinator",
      "accent": "Canada · Native",
      "initials": "LC",
      "hue": "#10B981"
     },
     "audio": [
      "audio/lnr_train_1_0.mp3",
      "audio/lnr_train_1_1.mp3",
      "audio/lnr_train_1_2.mp3",
      "audio/lnr_train_1_3.mp3",
      "audio/lnr_train_1_4.mp3",
      "audio/lnr_train_1_5.mp3",
      "audio/lnr_train_1_6.mp3"
     ]
    },
    {
     "scenario": "Собственные предложения для отработки произношения.",
     "lines": [
      "The meeting has been moved to the small room on the second floor.",
      "Please turn off your phone before you come in.",
      "Tom will present the results of the first experiment.",
      "We will finish by four so everyone has time for questions.",
      "The notes are available on the shared drive.",
      "Bring your own notebook, we have no copies left.",
      "Next week we will start the second part of the project."
     ],
     "minutes": 12,
     "speaker": {
      "voice": "en-US-JennyNeural",
      "name": "Sarah Bennett",
      "role": "Admissions & Research Lead",
      "accent": "US · Clear",
      "initials": "SB",
      "hue": "#F59E0B"
     },
     "audio": [
      "audio/lnr_train_2_0.mp3",
      "audio/lnr_train_2_1.mp3",
      "audio/lnr_train_2_2.mp3",
      "audio/lnr_train_2_3.mp3",
      "audio/lnr_train_2_4.mp3",
      "audio/lnr_train_2_5.mp3",
      "audio/lnr_train_2_6.mp3"
     ]
    }
   ],
   "ti": [
    {
     "scenario": "Собственные вопросы для интервью.",
     "questions": [
      "Why did you choose this project?",
      "Describe a challenge you faced and how you solved it.",
      "What would you do differently now?",
      "How does your project help people?",
      "What would you like to study at university, and why?",
      "Tell me about a recent book or article you read.",
      "What made you want to take part in the hackathon?",
      "How do you decide which tasks to do first when you have a lot of them?",
      "What would you say to someone who thinks teenagers should not work on research projects?",
      "Describe a skill you learned outside of school."
     ],
     "minutes": 45,
     "speaker": {
      "voice": "en-CA-LiamNeural",
      "name": "Liam Carter",
      "role": "Campus Program Coordinator",
      "accent": "Canada · Native",
      "initials": "LC",
      "hue": "#10B981"
     },
     "audio": [
      "audio/ti_train_0_0.mp3",
      "audio/ti_train_0_1.mp3",
      "audio/ti_train_0_2.mp3",
      "audio/ti_train_0_3.mp3",
      "audio/ti_train_0_4.mp3",
      "audio/ti_train_0_5.mp3",
      "audio/ti_train_0_6.mp3",
      "audio/ti_train_0_7.mp3",
      "audio/ti_train_0_8.mp3",
      "audio/ti_train_0_9.mp3"
     ]
    }
   ]
  }
 ]
};
