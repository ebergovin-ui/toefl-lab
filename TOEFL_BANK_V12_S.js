/* TOEFL_BANK_V12_S.js — расширение банка Speaking v12.0 (без повторов!):
   +18 свежих сетов Listen & Repeat (строгая лесенка ETS: 4–6 → 14–16 слов, итого 43+ сета)
   +16 свежих сетов Take an Interview (4 вопроса Q1–Q4 на бытовые/учебные темы TOEFL 2026, итого 35+ сетов). */
(function () {
  "use strict";
  const M = window.ETS_MEGA;
  if (!M) return;
  if (!Array.isArray(M.speaking_lnr)) M.speaking_lnr = [];
  if (!Array.isArray(M.speaking_ti)) M.speaking_ti = [];

  const NEW_LNR = [
    {
      id: "v12-lnr1",
      src: "Botanical Conservatory Tour",
      official: false,
      scenario: "You are guiding visitors through a university botanical greenhouse. Listen and repeat.",
      lines: [
        "Welcome to the glass conservatory.",
        "Tropical palms grow in the center room.",
        "Please stay on the stone walkways at all times.",
        "The desert cactus room stays warm and dry year-round.",
        "If you need a printed plant map, ask at the desk.",
        "Photography is welcome throughout the garden, although camera tripods are not permitted inside.",
        "After we finish exploring the orchid gallery, we will walk outside to the herb courtyard."
      ],
      speaker: { voice: "en-US-JennyNeural", name: "Claire Dawson", role: "Botanical Conservatory Tour", accent: "US · Clear", initials: "CD", hue: "#10B981" }
    },
    {
      id: "v12-lnr2",
      src: "Student Health Clinic Check-In",
      official: false,
      scenario: "A nurse is explaining check-in procedures at the campus health clinic. Listen and repeat.",
      lines: [
        "Welcome to the health center.",
        "Please sign in at the tablet kiosk.",
        "Have your student card ready for the nurse.",
        "Walk-in visits are open every weekday morning until noon.",
        "If you need a routine vaccine, check the schedule on the left wall.",
        "Prescription pickups take place at the pharmacy window across from the waiting lounge.",
        "Before you leave today, please make sure to confirm your follow-up appointment at the front counter."
      ],
      speaker: { voice: "en-GB-SoniaNeural", name: "Nurse Emma Shaw", role: "Student Health Clinic", accent: "UK · Natural", initials: "ES", hue: "#0284C7" }
    },
    {
      id: "v12-lnr3",
      src: "Campus Bookstore Orientation",
      official: false,
      scenario: "A store manager is welcoming new students to the campus bookstore. Listen and repeat.",
      lines: [
        "Welcome to the campus bookstore.",
        "Required textbooks are sorted by course code.",
        "Used copies are placed on the lower shelves.",
        "You can rent most introductory books for one full semester.",
        "Don't forget to keep your receipt in case you drop a class.",
        "During the first week of term, our checkout counters stay open until seven o'clock.",
        "If a required title is temporarily out of stock, we can order it for pickup within three days."
      ],
      speaker: { voice: "en-US-GuyNeural", name: "Daniel Carter", role: "Campus Bookstore", accent: "US · Friendly", initials: "DC", hue: "#F59E0B" }
    },
    {
      id: "v12-lnr4",
      src: "Art Gallery Audio Welcome",
      official: false,
      scenario: "A curator is welcoming guests to a city art museum gallery. Listen and repeat.",
      lines: [
        "Welcome to the modern gallery.",
        "Coat lockers are right beside the entrance.",
        "Please keep a safe distance from every painting.",
        "Audio guides are available free of charge at reception.",
        "On your right, you will see portraits from the nineteenth century.",
        "Although sketching with pencils is allowed, ink pens and flash cameras are strictly prohibited.",
        "Before exiting through the gift shop, remember to drop your headset into the return bin."
      ],
      speaker: { voice: "en-AU-NatashaNeural", name: "Olivia Grant", role: "Art Gallery Curator", accent: "Australia · Clear", initials: "OG", hue: "#8B5CF6" }
    },
    {
      id: "v12-lnr5",
      src: "Campus Aquatics Center",
      official: false,
      scenario: "A lifeguard is orienting new members at the university swimming pool. Listen and repeat.",
      lines: [
        "Welcome to the aquatics center.",
        "Lap lanes are marked by swimming speed.",
        "Please shower quickly before entering the pool deck.",
        "Kickboards and pull buoys are stored in the blue bin.",
        "Locker tokens can be borrowed at reception using your student card.",
        "Every Wednesday evening, the diving area closes early for university water-polo club practice.",
        "If you forget your swim goggles, inexpensive pairs are sold at the main front desk."
      ],
      speaker: { voice: "en-CA-LiamNeural", name: "Liam Brooks", role: "Aquatics Center", accent: "Canada · Natural", initials: "LB", hue: "#0EA5E9" }
    },
    {
      id: "v12-lnr6",
      src: "City Bike-Share Briefing",
      official: false,
      scenario: "A transit coordinator is showing newcomers how to use the bike-share dock. Listen and repeat.",
      lines: [
        "Welcome to the bike station.",
        "Scan the code to unlock a bike.",
        "Check the tire pressure before riding away.",
        "Each standard pass covers unlimited thirty-minute trips all day.",
        "Please adjust the seat height before merging onto the bike lane.",
        "When you finish your ride, push the front wheel firmly until the green light flashes.",
        "If a station dock happens to be completely full, the app gives you fifteen extra minutes free."
      ],
      speaker: { voice: "en-US-AriaNeural", name: "Hannah Reyes", role: "Campus Transit", accent: "US · Natural", initials: "HR", hue: "#14B8A6" }
    },
    {
      id: "v12-lnr7",
      src: "Harbor Ferry Terminal",
      official: false,
      scenario: "A ferry attendant is guiding passengers before boarding a harbor boat. Listen and repeat.",
      lines: [
        "Welcome to the ferry pier.",
        "Boarding begins ten minutes before departure.",
        "Keep your ticket ready at Gate Two.",
        "Bicycles should be parked in the lower deck racks.",
        "Hot coffee and snacks are sold inside the main passenger cabin.",
        "Please hold the metal handrails carefully when walking up to the open upper deck.",
        "Because harbor winds can feel chilly, we recommend bringing a light jacket even on sunny afternoons."
      ],
      speaker: { voice: "en-GB-RyanNeural", name: "Owen Mitchell", role: "Harbor Ferry Terminal", accent: "UK · Clear", initials: "OM", hue: "#3B82F6" }
    },
    {
      id: "v12-lnr8",
      src: "Planetarium Dome Show",
      official: false,
      scenario: "A host is welcoming guests inside a science museum planetarium dome. Listen and repeat.",
      lines: [
        "Welcome to the planetarium dome.",
        "Reclining seats give the clearest overhead view.",
        "Please turn off bright phone screens right now.",
        "Today's forty-minute show explores seasonal stars and distant moons.",
        "Once the main lights dim, late entry is not permitted for safety.",
        "If you need to step outside early, follow the dim floor lights along the aisle.",
        "After the presentation ends, feel free to stay and ask our astronomer questions near the console."
      ],
      speaker: { voice: "en-US-ChristopherNeural", name: "Dr. Alan Price", role: "Planetarium Host", accent: "US · Clear", initials: "AP", hue: "#6366F1" }
    },
    {
      id: "v12-lnr9",
      src: "Saturday Farmers Market",
      official: false,
      scenario: "A market volunteer is orienting visitors at a neighborhood farmers market. Listen and repeat.",
      lines: [
        "Welcome to the Saturday market.",
        "Fresh bakery stalls line the north walkway.",
        "Bring a reusable bag whenever you shop.",
        "Most farm stands now accept both cash and tap cards.",
        "Free apple samples are available near the center oak tree.",
        "If you arrive after eleven o'clock, popular pastries and berries may already be sold out.",
        "Don't forget to stop by the information tent to pick up this month's seasonal recipe card."
      ],
      speaker: { voice: "en-US-JennyNeural", name: "Megan Foster", role: "Farmers Market", accent: "US · Warm", initials: "MF", hue: "#22C55E" }
    },
    {
      id: "v12-lnr10",
      src: "Community Theater Ushers",
      official: false,
      scenario: "A house manager is briefing guests entering a campus theater hall. Listen and repeat.",
      lines: [
        "Welcome to the campus theater.",
        "Programs are available from any hallway usher.",
        "Silence your phone before the curtain rises.",
        "There will be a fifteen-minute intermission after the first act.",
        "Bottled water is fine inside, though snacks must stay in the lobby.",
        "Guests seated in the balcony should use the east staircase for faster exit afterward.",
        "Please remain seated until the house lights come back up at the end of the final scene."
      ],
      speaker: { voice: "en-GB-SoniaNeural", name: "Charlotte Bell", role: "Theater Manager", accent: "UK · Natural", initials: "CB", hue: "#EC4899" }
    },
    {
      id: "v12-lnr11",
      src: "National Park Visitor Center",
      official: false,
      scenario: "A park ranger is giving a morning trail briefing at a visitor center. Listen and repeat.",
      lines: [
        "Welcome to the visitor center.",
        "Trail maps hang beside the exit door.",
        "Fill your water bottle before starting the hike.",
        "The lake overlook trail takes roughly ninety minutes round trip.",
        "Please pack out all food wrappers to keep local wildlife safe.",
        "Afternoon thunderstorms form quickly above the ridge, so plan to descend before three o'clock.",
        "If you spot fallen branches blocking any path, kindly report the mile marker at the ranger desk."
      ],
      speaker: { voice: "en-CA-LiamNeural", name: "Ranger Sam Cole", role: "Park Visitor Center", accent: "Canada · Clear", initials: "SC", hue: "#16A34A" }
    },
    {
      id: "v12-lnr12",
      src: "Campus Post Office Counter",
      official: false,
      scenario: "A clerk is explaining package pickup rules at the student mailroom. Listen and repeat.",
      lines: [
        "Welcome to the student mailroom.",
        "Package pickup runs until five every weekday.",
        "Show your photo ID at the counter.",
        "Wait for our pickup email before walking over here.",
        "Outgoing stamps and padded envelopes are sold at window two.",
        "Large parcels that cannot fit in lockers are stored on the back shelves for two weeks.",
        "Before leaving for winter break, make sure to update your forwarding address in the student portal."
      ],
      speaker: { voice: "en-US-GuyNeural", name: "Kevin Ross", role: "Campus Mailroom", accent: "US · Clear", initials: "KR", hue: "#EA580C" }
    },
    {
      id: "v12-lnr13",
      src: "Music Practice Rooms",
      official: false,
      scenario: "A music coordinator is orienting students to the rehearsal rooms. Listen and repeat.",
      lines: [
        "Welcome to the practice wing.",
        "Small piano rooms are on floor two.",
        "Reserve a one-hour slot through the online calendar.",
        "Please keep doors closed whenever you play loud instruments.",
        "Music stands should stay inside the rooms rather than in hallways.",
        "Students without a reservation may use any empty room after fifteen minutes past the hour.",
        "Before locking up for the evening, remember to close the piano lid and turn off the stand lamp."
      ],
      speaker: { voice: "en-AU-NatashaNeural", name: "Grace Turner", role: "Music Wing", accent: "Australia · Natural", initials: "GT", hue: "#A855F7" }
    },
    {
      id: "v12-lnr14",
      src: "Study Abroad Desk",
      official: false,
      scenario: "An advisor is introducing international exchange options to freshmen. Listen and repeat.",
      lines: [
        "Welcome to the global office.",
        "Program brochures are sorted by country region.",
        "Spring exchange applications close on November first.",
        "Most partner universities offer classes taught entirely in English.",
        "Drop-in advising hours run every Tuesday and Thursday afternoon from two to four.",
        "You can request travel grants when you submit your main exchange application form.",
        "Before booking an individual appointment, please watch the ten-minute orientation video posted on our website.",
      ],
      speaker: { voice: "en-US-AriaNeural", name: "Nadia Brooks", role: "Global Programs", accent: "US · Natural", initials: "NB", hue: "#0D9488" }
    },
    {
      id: "v12-lnr15",
      src: "Historical Archive Reading Room",
      official: false,
      scenario: "An archivist is explaining rules for inspecting rare historical documents. Listen and repeat.",
      lines: [
        "Welcome to the special archive.",
        "Leave coats and backpacks in hallway lockers.",
        "Only pencils and laptops are permitted inside.",
        "Rare letters must rest flat on the foam cradles.",
        "Staff will bring requested folders to your desk within fifteen minutes.",
        "Although silent phone photos are allowed, flash lighting harms fragile ink and old paper.",
        "When you finish reviewing a historical box, simply raise your hand so an archivist can check it in."
      ],
      speaker: { voice: "en-GB-RyanNeural", name: "Arthur Evans", role: "Historical Archive", accent: "UK · Clear", initials: "AE", hue: "#B45309" }
    },
    {
      id: "v12-lnr16",
      src: "Student Film Screening Check-In",
      official: false,
      scenario: "An event organizer is welcoming guests to an annual student film festival. Listen and repeat.",
      lines: [
        "Welcome to the film showcase.",
        "Tonight's program features six short documentaries.",
        "Free seating is open across the lower rows.",
        "Audience voting ballots are tucked inside your printed program.",
        "After the final credits roll, student directors will answer questions on stage.",
        "Please hold your applause until each film finishes so nobody misses the closing dialogue.",
        "Don't forget to drop your favorite film vote into the lobby box before heading home tonight."
      ],
      speaker: { voice: "en-US-ChristopherNeural", name: "Leo Bennett", role: "Film Showcase", accent: "US · Natural", initials: "LB", hue: "#E11D48" }
    },
    {
      id: "v12-lnr17",
      src: "Campus Radio Studio Tour",
      official: false,
      scenario: "A station manager is showing new student volunteers around the campus radio booth. Listen and repeat.",
      lines: [
        "Welcome to the radio studio.",
        "The red hallway light means live broadcast.",
        "Never open the booth door during live music.",
        "New hosts complete two short training shifts before going solo.",
        "You can schedule interview guests through the shared studio calendar online.",
        "Keep drinks well away from the mixing desk so accidental spills never damage audio faders.",
        "Once your weekly show wraps up, please log every song title into the station playlist sheet."
      ],
      speaker: { voice: "en-US-JennyNeural", name: "Tessa Morgan", role: "Campus Radio", accent: "US · Clear", initials: "TM", hue: "#F97316" }
    },
    {
      id: "v12-lnr18",
      src: "Outdoor Equipment Rental Shop",
      official: false,
      scenario: "An outdoor club leader is explaining weekend camping gear rentals. Listen and repeat.",
      lines: [
        "Welcome to the outdoor shop.",
        "Tents and sleeping bags rent by weekend.",
        "Pick up reserved gear on Friday afternoon.",
        "Every rental includes a quick checklist of parts and poles.",
        "Please wipe mud off boots and tents before returning them Monday.",
        "If rain soaked your tent during the trip, tell us so we can dry it.",
        "Students who join our beginner hiking trip next Saturday will receive fifty percent off all weekend gear rentals.",
      ],
      speaker: { voice: "en-CA-LiamNeural", name: "Noah Clark", role: "Outdoor Gear Shop", accent: "Canada · Warm", initials: "NC", hue: "#059669" }
    }
  ];

  // +16 свежих сетов Take an Interview (4 вопроса Q1–Q4, бытовые/учебные/общественные темы TOEFL 2026)
  const NEW_TI = [
    {
      id: "v12-ti1",
      src: "Cooking & Daily Meals",
      official: false,
      scenario: "You are taking part in an online interview about everyday food habits and cooking.",
      questions: [
        "Thanks for joining me today. First, how often do you cook meals yourself, and what is one dish you enjoy making or eating?",
        "When you have a busy weekday, do you prefer preparing simple food at home or eating at a café or cafeteria? Why?",
        "Some people enjoy following exact recipes step by step, while others like experimenting with ingredients. What are the benefits of each style?",
        "Finally, do you think high schools should offer a practical cooking and nutrition class for every student? Why or why not?"
      ],
      speaker: { voice: "en-US-JennyNeural", name: "Laura Brooks", role: "Food & Lifestyle Research", accent: "US · Clear", initials: "LB", hue: "#F59E0B" }
    },
    {
      id: "v12-ti2",
      src: "Music & Live Concerts",
      official: false,
      scenario: "You are taking part in an online interview about how people listen to music.",
      questions: [
        "Let's talk about music. When during the day do you usually listen to music, and how does it affect your mood or concentration?",
        "Would you rather listen to recorded music at home through good headphones or attend a crowded live concert? Explain your choice.",
        "Streaming apps make millions of songs available instantly, yet some listeners feel people pay less attention to whole albums. How has streaming changed the way people enjoy music?",
        "Looking more broadly, should cities spend public funds supporting free outdoor concerts and local musicians, or prioritize other services?"
      ],
      speaker: { voice: "en-GB-RyanNeural", name: "Oliver Ward", role: "Arts & Media Survey", accent: "UK · Natural", initials: "OW", hue: "#6366F1" }
    },
    {
      id: "v12-ti3",
      src: "Parks & Urban Green Spaces",
      official: false,
      scenario: "You are taking part in an online interview about city parks and outdoor spaces.",
      questions: [
        "Hi there. Tell me about a park or outdoor spot near where you live—how often do you visit it and what do you usually do there?",
        "When relaxing outdoors, do you prefer a quiet wooded path or a lively park with sports courts and cafés? Why?",
        "Cities often have to decide between building new housing on open land or preserving public green spaces. What should planners consider when making that choice?",
        "In the long run, how important are green spaces for the health and sense of community in modern cities?"
      ],
      speaker: { voice: "en-AU-NatashaNeural", name: "Chloe Adams", role: "Urban Living Study", accent: "Australia · Clear", initials: "CA", hue: "#10B981" }
    },
    {
      id: "v12-ti4",
      src: "Travel & Exploring New Places",
      official: false,
      scenario: "You are taking part in an online interview about travel preferences and tourism.",
      questions: [
        "Welcome! First, tell me about a memorable trip or day excursion you took—what made that place stand out to you?",
        "When visiting a new city, do you prefer planning a detailed daily itinerary in advance or exploring spontaneously without a strict schedule? Why?",
        "Popular historic towns sometimes struggle with huge crowds of tourists during summer. What are the main benefits and drawbacks of tourism for local residents?",
        "Do you think traveling abroad is necessary to understand other cultures, or can people learn just as much through books, films, and local communities?"
      ],
      speaker: { voice: "en-CA-LiamNeural", name: "Ethan Moore", role: "Travel Research", accent: "Canada · Warm", initials: "EM", hue: "#0EA5E9" }
    },
    {
      id: "v12-ti5",
      src: "Sports, Movement & Fitness",
      official: false,
      scenario: "You are taking part in an online interview about everyday physical activity and sports.",
      questions: [
        "Let's talk about staying active. What kind of physical activity or sport do you enjoy most, and how do you fit it into a busy week?",
        "Do you prefer individual activities like swimming, running, or cycling, or team sports played with a group? Why?",
        "Many people buy fitness trackers or apps to count daily steps and workouts. Do these tools genuinely help build lasting habits, or can they add unnecessary pressure?",
        "Finally, should universities make fitness centers and sports clubs completely free for all students, even if it slightly raises general fees?"
      ],
      speaker: { voice: "en-US-GuyNeural", name: "Mark Reynolds", role: "Health & Campus Life", accent: "US · Natural", initials: "MR", hue: "#14B8A6" }
    },
    {
      id: "v12-ti6",
      src: "Learning Foreign Languages",
      official: false,
      scenario: "You are taking part in an online interview about language learning methods.",
      questions: [
        "Thanks for speaking with me. Besides your native language, what strategies have helped you most when learning a foreign language?",
        "To improve speaking skills faster, do you think it is better to study grammar rules carefully first or jump straight into real conversations despite mistakes? Why?",
        "Translation apps are getting very accurate on smartphones. How might instant translation tools affect people's motivation to study foreign languages?",
        "Looking ahead, should primary schools introduce a second language in the very first grade, or wait until students are older?"
      ],
      speaker: { voice: "en-GB-SoniaNeural", name: "Dr. Claire Hunt", role: "Language Education", accent: "UK · Clear", initials: "CH", hue: "#8B5CF6" }
    },
    {
      id: "v12-ti7",
      src: "Weather & Seasonal Routines",
      official: false,
      scenario: "You are taking part in an online interview about seasons and how weather shapes daily life.",
      questions: [
        "Hi! Which season of the year do you enjoy most where you live, and how does your daily routine change during that season?",
        "If you could choose where to live for college, would you prefer a place with four distinct seasons or mild warm weather all year? Why?",
        "Cold, dark winter months can make it harder for students to stay energetic and motivated. What practical habits help people stay productive during gloomy weather?",
        "On a wider scale, how should cities design public streets and transit stations so residents stay comfortable during both hot summers and snowy winters?"
      ],
      speaker: { voice: "en-US-AriaNeural", name: "Rachel Kim", role: "Everyday Environment", accent: "US · Natural", initials: "RK", hue: "#3B82F6" }
    },
    {
      id: "v12-ti8",
      src: "Shopping: Local Stores vs Online",
      official: false,
      scenario: "You are taking part in an online interview about shopping habits.",
      questions: [
        "Let's discuss shopping. When you need clothes, books, or everyday supplies, how do you usually decide where to buy them?",
        "Do you prefer visiting local physical shops in person or ordering items online with home delivery? Give reasons for your answer.",
        "Fast online delivery is very convenient, yet it increases packaging waste and hurts some neighborhood shops. How should consumers balance convenience with supporting local businesses?",
        "Ten years from now, what kind of physical stores do you think will still attract people to visit in person, and why?"
      ],
      speaker: { voice: "en-US-ChristopherNeural", name: "David Grant", role: "Consumer Trends", accent: "US · Clear", initials: "DG", hue: "#EC4899" }
    },
    {
      id: "v12-ti9",
      src: "Photography & Preserving Memories",
      official: false,
      scenario: "You are taking part in an online interview about taking photos and remembering experiences.",
      questions: [
        "Welcome! How often do you take photos on your phone, and what kinds of moments do you usually like to capture?",
        "Do you prefer printing favorite photos or keeping an album, or storing everything digitally in the cloud? Why?",
        "At concerts or scenic viewpoints, some people spend so much time filming that they barely watch with their own eyes. Does taking lots of photos enhance or distract from an experience?",
        "Overall, do you think having thousands of digital photos makes our memories clearer, or makes individual moments feel less special?"
      ],
      speaker: { voice: "en-AU-NatashaNeural", name: "Sophie Patel", role: "Digital Culture", accent: "Australia · Clear", initials: "SP", hue: "#F97316" }
    },
    {
      id: "v12-ti10",
      src: "Volunteering & Community Projects",
      official: false,
      scenario: "You are taking part in an online interview about community service and volunteering.",
      questions: [
        "Thanks for joining. Have you ever volunteered or helped organize a school or neighborhood event? Tell me what that experience was like.",
        "If you had a free Saturday to volunteer, would you rather help with an environmental cleanup outdoors or tutor younger students indoors? Why?",
        "Some high schools require a set number of community-service hours for graduation, while others keep volunteering voluntary. What are the pros and cons of making it mandatory?",
        "How does participating in community projects benefit young people as they prepare for university and future careers?"
      ],
      speaker: { voice: "en-CA-LiamNeural", name: "Ben Harper", role: "Civic Engagement", accent: "Canada · Clear", initials: "BH", hue: "#22C55E" }
    },
    {
      id: "v12-ti11",
      src: "Morning vs Evening Productivity",
      official: false,
      scenario: "You are taking part in an online interview about personal energy cycles and daily schedules.",
      questions: [
        "Let's talk about daily schedules. At what time of day do you feel sharpest and get your best work done, and why?",
        "Would you rather have all your classes scheduled early in the morning so your afternoons are free, or start later in the morning and finish in the evening?",
        "Research suggests teenagers naturally fall asleep later, yet many schools start very early. What challenges might arise if a city shifted high school start times an hour later?",
        "In general, how much flexibility should universities and workplaces give people to choose their own working hours?"
      ],
      speaker: { voice: "en-US-JennyNeural", name: "Emily Carter", role: "Work & Study Habits", accent: "US · Clear", initials: "EC", hue: "#EAB308" }
    },
    {
      id: "v12-ti12",
      src: "Museums, History & Architecture",
      official: false,
      scenario: "You are taking part in an online interview about museums and historic buildings.",
      questions: [
        "Hi there. Tell me about a museum, exhibition, or historic building you have visited—what caught your interest most?",
        "When visiting a museum, do you prefer exploring quietly at your own pace or joining a guided tour with an expert? Explain why.",
        "Many cities debate whether to preserve old historic buildings or replace them with modern, energy-efficient apartments. How should communities strike a balance?",
        "Should national museums make admission free for all visitors year-round, or charge tickets to fund better exhibitions?"
      ],
      speaker: { voice: "en-GB-RyanNeural", name: "James Cooper", role: "Heritage & Culture", accent: "UK · Natural", initials: "JC", hue: "#B45309" }
    },
    {
      id: "v12-ti13",
      src: "Friendship & Keeping in Touch",
      official: false,
      scenario: "You are taking part in an online interview about friendships and communication.",
      questions: [
        "Welcome! What qualities do you value most in a close friend, and how do you usually spend time together?",
        "When catching up with a friend who lives far away, do you prefer sending quick text messages throughout the week or having one longer phone or video call? Why?",
        "Moving to a new city for university means leaving old friends behind while meeting new people. What helps students build genuine friendships in an unfamiliar place?",
        "Do you think social media makes it easier to maintain real friendships, or does it mostly create shallow connections?"
      ],
      speaker: { voice: "en-US-AriaNeural", name: "Hannah Lin", role: "Social Psychology", accent: "US · Natural", initials: "HL", hue: "#EC4899" }
    },
    {
      id: "v12-ti14",
      src: "Hands-On Skills vs Theory in School",
      official: false,
      scenario: "You are taking part in an online interview about education and practical skills.",
      questions: [
        "Thanks for talking with me. Tell me about a practical skill—outside regular textbooks—that you learned and found genuinely useful.",
        "In a university course, do you learn better through structured lectures and reading, or through hands-on workshops and group projects? Why?",
        "Some educators argue that focusing too heavily on practical job skills leaves students with weaker theoretical foundations. How do theory and hands-on practice support each other?",
        "What is one practical life skill that every student should learn before graduating high school, and why is it so essential?"
      ],
      speaker: { voice: "en-US-GuyNeural", name: "Prof. Tom Ellis", role: "Education Research", accent: "US · Friendly", initials: "TE", hue: "#0284C7" }
    },
    {
      id: "v12-ti15",
      src: "Living Spaces: Apartments vs Houses",
      official: false,
      scenario: "You are taking part in an online interview about housing and living environments.",
      questions: [
        "Let's talk about where people live. What is one feature of your room or study desk that helps you feel comfortable and focused?",
        "During university, would you prefer living in a campus dormitory with a roommate or renting a small private studio off campus? Why?",
        "Sharing living space with roommates can lower rent and build friendships, yet it can also lead to friction over noise or chores. What rules make shared housing work smoothly?",
        "As cities grow denser, do you think compact apartment neighborhoods with walkable shops provide a better quality of life than spread-out suburbs?"
      ],
      speaker: { voice: "en-GB-SoniaNeural", name: "Dr. Sarah Bell", role: "Housing & Design", accent: "UK · Clear", initials: "SB", hue: "#6366F1" }
    },
    {
      id: "v12-ti16",
      src: "News, Media & Staying Informed",
      official: false,
      scenario: "You are taking part in an online interview about how people follow news and current events.",
      questions: [
        "Welcome! How do you usually keep up with news or science updates, and how much time do you spend checking the news each day?",
        "When learning about a major event, do you prefer reading an in-depth written article or watching a short summary video? Why?",
        "Short social-media clips spread news rapidly, yet misinformation also travels quickly online. What habits should students use to verify whether a story is trustworthy?",
        "Overall, do you think constant access to breaking news makes citizens better informed, or mostly creates unnecessary stress?"
      ],
      speaker: { voice: "en-US-ChristopherNeural", name: "Michael Reid", role: "Media Literacy", accent: "US · Clear", initials: "MR", hue: "#0D9488" }
    }
  ];

  const pushUnique = (target, items) => {
    const ids = new Set(target.map((x) => String(x.id)));
    items.forEach((it) => { if (!ids.has(String(it.id))) target.push(it); });
  };
  pushUnique(M.speaking_lnr, NEW_LNR);
  pushUnique(M.speaking_ti, NEW_TI);
})();
