/* TOEFL_MOCK_27.js — Полностью свежий боевой пробник №3 (27 декабря 2026 · формат ETS TOEFL iBT 2026).
   Ноль пересечений с TOEFL_MOCK_22, TOEFL_MOCK_23, TOEFL_MEGA_BANK, V12, V13 и V14.
   Реалистичная сложность и темы ETS 2026 (без завышения и без упрощения):
   Reading 50 вопр. · Listening 47 вопр. · Writing 12 заданий · Speaking 11 заданий (с ETS-картой planetarium). */
(() => {
  "use strict";
  const id = "diag_20261227_c";
  let questionNumber = 0;
  const q = (prompt, correct, ...distractors) => {
    const options = [correct, ...distractors];
    const answer = (questionNumber++ * 3 + 1) % options.length;
    options.splice(answer, 0, options.shift());
    return { prompt, options, answer };
  };
  const text = (passage, ...questions) => ({
    kind: passage.length > 700 ? "Read an Academic Passage" : "Read in Daily Life",
    passage,
    questions,
  });
  const audio = (kind, script, ...questions) => ({
    kind,
    script: [script].flat(),
    questions,
  });

  /* Точный алгоритм ETS Complete the Words: первое предложение целиком, далее каждое 2-е слово (первые 10 слов >= 2 букв),
     оставляем первую половину букв Math.floor(len / 2). */
  const cloze = (passage) => {
    const questions = [];
    const firstEnd = passage.indexOf(".") + 1;
    const tokens = [...passage.slice(firstEnd).matchAll(/[a-z]+/gi)];
    let end = 0;
    const fragments = [];
    const chosen = [];
    for (let i = 0; i < tokens.length && chosen.length < 10; i++) {
      if (i % 2 === 0 && tokens[i][0].length >= 2) {
        chosen.push(tokens[i]);
      }
    }
    for (const match of chosen) {
      const word = match[0];
      const keep = Math.floor(word.length / 2);
      const offset = firstEnd + match.index;
      const prefix = word.slice(0, keep);
      fragments.push(passage.slice(end, offset), { prefix });
      questions.push({
        prompt: "Complete the word: " + prefix + "…",
        answer: word.slice(keep),
        word,
      });
      end = offset + word.length;
    }
    fragments.push(passage.slice(end));
    return { kind: "Complete the Words", fragments, questions };
  };

  // ===================== READING (50 вопросов: 30 CTW + 10 Daily Life + 10 Academic) =====================
  const reading = [
    // [0] CTW #1 (Module 1) — Community Tool Libraries
    cloze(
      "Many neighborhoods now run community tool libraries where residents borrow household equipment instead of buying it. Members pay a modest annual fee to check out drills, ladders, and garden shears for several days. Sharing rarely used items saves apartment storage space and prevents functional tools from ending up in landfills. Volunteers inspect and repair returned items every weekend so the inventory stays safe."
    ),
    // [1] CTW #2 (Module 1) — Roadside Pollinator Strips
    cloze(
      "Highway departments across several regions have begun planting native wildflowers along grassy road shoulders. These narrow strips provide food and shelter for bees and butterflies moving between fragmented habitats. Because native grasses tolerate summer drought well, crews mow the borders far less often than ordinary turf. Lower maintenance costs and healthier insect populations have encouraged neighboring towns to copy the approach."
    ),
    // [2] CTW #3 (Module 2) — Early Mechanical Town Clocks
    cloze(
      "Before mechanical clocks appeared in medieval European squares, most residents measured daily hours by sunlight and church bells. Early iron mechanisms were too large for private homes, so cities mounted them high inside public towers. Shopkeepers and craft guilds quickly adopted fixed opening times based on those regular chimes. Gradually, shared public timekeeping reshaped how urban markets coordinated work and deliveries."
    ),
    // [3] Daily Life #1 (Module 1 · 2 вопр.)
    text(
      "WINTER CAMPUS SHUTTLE UPDATE\nStarting Monday, January 11, the express shuttle between West Residence and the Science Quad will run every ten minutes from 7:30 a.m. until 11:00 a.m. Afternoon service remains every twenty minutes. Riders must show a valid student card when boarding after 8:00 p.m. Real-time arrival maps are available on the campus transit app.",
      q("What changes on January 11?", "Morning express shuttles will arrive more frequently", "The shuttle will stop serving West Residence", "Afternoon buses will run every ten minutes", "Student cards will no longer be checked at night"),
      q("When do passengers need to display their student card?", "After eight in the evening", "Only between 7:30 and 11:00 a.m.", "Whenever they check the transit app", "Only during winter exam week")
    ),
    // [4] Daily Life #2 (Module 2 · 2 вопр.)
    text(
      "SUBJECT: Aquatics Center Pool Schedule\nPlease be aware that the main competition pool will close this Thursday from 1:00 p.m. to 4:00 p.m. for routine filter servicing. Lap swimmers may still use the smaller indoor training pool at no extra charge during those hours. Evening swim lessons at 5:30 p.m. will proceed as normally scheduled. Locker rooms will remain open all afternoon.",
      q("Why is the main pool closing for three hours on Thursday?", "Staff are carrying out standard filter maintenance", "A student swim meet is taking place", "The locker rooms are being repainted", "Evening lessons have been moved earlier"),
      q("What can lap swimmers do between 1:00 p.m. and 4:00 p.m.?", "Swim in the smaller indoor training pool", "Attend the 5:30 p.m. group lesson for free", "Reserve a lane in the main pool online", "Request a partial refund at the front desk")
    ),
    // [5] Daily Life #3 (Module 1 · 3 вопр.)
    text(
      "ELENA: Are we still meeting at the city history museum at ten on Saturday for our seminar report?\nBEN: I just checked their website—they don't open until ten thirty on weekends. Should we push it to ten forty-five?\nPRIYA: That actually helps me. My bus gets downtown at ten twenty, so I can grab our free student passes at the ticket desk right before you arrive.\nELENA: Perfect. Don't forget your notebooks, since photography isn't allowed inside the old map room.",
      q("Why does Ben suggest changing the meeting time?", "The museum opens later on weekends than Elena thought", "Priya's bus was delayed until eleven o'clock", "The old map room is closed before noon", "Ben has another seminar earlier on Saturday"),
      q("What does Priya offer to do before the others get there?", "Pick up student admission passes at the desk", "Print copies of the seminar report outline", "Ask the staff for permission to take photos", "Save seats in the museum café"),
      q("Why does Elena remind the group to bring notebooks?", "Taking pictures is prohibited in the map exhibit", "The museum does not allow smartphones inside", "The professor will collect written notes on Saturday", "Free paper is not available at the ticket desk")
    ),
    // [6] Daily Life #4 (Module 2 · 3 вопр.)
    text(
      "STUDENT ART SUPPLY SWAP\nHave leftover sketchbooks, unused brushes, or extra acrylic tubes from last semester? Bring them to Room 114 in the Design Annex this Friday between noon and 4:00 p.m. For each usable item you drop off, you will receive a voucher to pick a different supply from the tables. Students who have nothing to donate may still browse and take up to two free items after 3:00 p.m. Opened spray paints and glass jars of solvent cannot be accepted for safety reasons.",
      q("How do students earn a voucher at the swap?", "By contributing usable art supplies they no longer need", "By volunteering to organize Room 114 before noon", "By registering through the Design Annex website", "By showing a receipt from last semester's art class"),
      q("What happens after 3:00 p.m.?", "Students without donations may take up to two items", "All remaining supplies are returned to their owners", "Vouchers can be exchanged for bookstore credit", "The Design Annex closes for the weekend"),
      q("Which materials are NOT allowed at the event?", "Opened spray cans and glass containers of solvent", "Half-used sketchbooks and wooden drawing boards", "Extra tubes of acrylic or watercolor paint", "Clean paintbrushes from introductory classes")
    ),
    // [7] Academic Passage #1 (Module 1 · 5 вопр.) — Cool Roofs and Urban Heat Islands
    text(
      "Large cities routinely record temperatures several degrees warmer than nearby rural farmland, a phenomenon known as the urban heat island effect. Dark asphalt streets and conventional black roofs absorb a high percentage of incoming solar radiation throughout the afternoon and release that stored heat slowly after sunset. As a result, buildings require heavier air-conditioning use during summer waves, which raises peak electricity demand and adds waste heat back into the surrounding air.\n\nOne straightforward countermeasure is the installation of cool roofs coated with highly reflective white or light-colored pigments. Rather than soaking up sunlight, a reflective surface bounces a large share of solar energy back into the atmosphere, keeping roof temperatures up to twenty-five degrees Celsius cooler on bright days. Field studies in warm cities show that cool roofs can trim summer cooling bills by ten to twenty percent on single-story buildings such as warehouses and schools. Still, urban planners emphasize that cool roofs are not a universal cure. In regions with long, freezing winters, reflecting sunlight in January can slightly increase heating needs, and airborne dust gradually dims white coatings unless roofs are periodically washed. Even so, when matched to local climate, reflective roofs remain one of the least expensive ways to moderate urban heat.",
      q("What is the main purpose of the first paragraph?", "To explain what causes cities to stay warmer than surrounding areas", "To compare rural farming techniques with modern construction", "To show why air-conditioning units fail during summer storms", "To argue that asphalt roads last longer than light-colored concrete"),
      q("How does a cool roof reduce heat inside a building?", "By reflecting a large portion of incoming sunlight away", "By trapping cool night air under a layer of dark pigment", "By generating electricity to power rooftop cooling fans", "By absorbing afternoon dust before it reaches windows"),
      q("According to the passage, which buildings benefit most clearly in summer?", "Single-story structures like schools and warehouses", "Underground stations located beneath asphalt streets", "Tall residential towers in freezing northern climates", "Older buildings with newly washed glass windows"),
      q("The word “trim” in the second paragraph is closest in meaning to", "Reduce", "Delay", "Measure", "Replace"),
      q("Why do planners caution that cool roofs are not ideal everywhere?", "They may slightly raise winter heating needs and lose brightness from dust", "They are far more expensive to install than any other cooling method", "They prevent rainwater from draining off flat roofs during storms", "They reflect too much heat onto neighboring farmland")
    ),
    // [8] Academic Passage #2 (Module 2 · 5 вопр. с insert-sentence) — Traditional Polynesian Wayfinding
    text(
      "Centuries before European ships carried magnetic compasses across the Pacific, Polynesian navigators routinely sailed double-hulled canoes across thousands of kilometers of open ocean to reach small, distant islands. Rather than relying on written charts or metal instruments, wayfinders memorized vast mental maps built from stars, seabirds, and subtle ocean motion. At night, they tracked stars rising and setting at fixed points along the horizon, switching smoothly to the next guide star as the sky rotated.\n\nDuring daylight or overcast weather, when stars vanished, skilled navigators relied heavily on reading ocean swells. [A] Unlike short, choppy waves kicked up by a passing local breeze, deep ocean swells travel in steady, predictable directions created by distant weather systems. [B] When a swell strikes an island, part of its energy bends around the landmass or bounces back, producing distinct cross-patterns on the water. [C] By sitting quietly inside the hull and sensing how the canoe pitched and rolled, an experienced navigator could detect an island still lying well below the visible horizon. [D] Modern voyages using traditional canoes have confirmed that this body-based sensing system allows remarkably accurate landfall even without a single electronic device.",
      q("How did Polynesian navigators maintain direction during clear nights?", "By following sequences of stars rising and setting on the horizon", "By consulting carved wooden maps kept inside the hull", "By measuring wind speed with hanging stone weights", "By anchoring whenever the night sky rotated"),
      q("How do deep ocean swells differ from ordinary surface waves?", "Swells move steadily from distant weather systems rather than local gusts", "Swells appear only during calm nighttime hours", "Swells travel exclusively toward the nearest continent", "Swells disappear immediately when clouds cover the sun"),
      q("How could a navigator sense an island before seeing it?", "By feeling how reflected and bent swells rocked the canoe", "By listening for loud echoes bouncing off coral reefs", "By tracking sudden changes in ocean water temperature", "By watching the color of the sky above the horizon"),
      q("Why does the author mention modern voyages using traditional canoes?", "To show that ancient wayfinding methods have been verified in practice", "To argue that modern boats are slower than historical vessels", "To explain why electronic compasses often fail in the Pacific", "To suggest that star patterns have shifted significantly over time"),
      {
        prompt: "Where would the following sentence best fit in the passage?",
        sentence: "Navigators learned to distinguish as many as three or four separate swell patterns intersecting beneath the boat at the same time.",
        options: ["A", "B", "C", "D"],
        answer: 2,
      }
    ),
  ];

  // ===================== LISTENING (47 вопросов: 15 Choose + 4 Conv(12) + 4 Ann(8) + 3 Talk(12)) =====================
  const choices = [
    ["Do you happen to know where the campus copy center moved?", "It's in the basement of the library now.", "I printed twenty pages for my essay.", "The color copies cost a bit more.", "They open at eight every weekday."],
    ["Would you mind saving my seat while I refill my water bottle?", "Not at all—take your time.", "The fountain is down the hall.", "I brought my own metal bottle.", "This lecture room fills up quickly."],
    ["Did Professor Davis post the review sheet for Friday's test yet?", "Yes, it went up about an hour ago.", "Friday's test covers three chapters.", "I usually review my notes at night.", "Her office is on the fourth floor."],
    ["I think I left my umbrella in the seminar room.", "I saw a blue one by the door.", "It's supposed to clear up by evening.", "The seminar ended ten minutes early.", "I bought that umbrella last autumn."],
    ["Should we split the research slides evenly before tonight's meeting?", "Good idea—I can take the second half.", "Our presentation lasts twelve minutes.", "We met in the student lounge yesterday.", "The projector worked fine last week."],
    ["Who's organizing the weekend hiking trip for the outdoor club?", "Liam is handling sign-ups this term.", "The trail is about six miles long.", "We went to the state park in October.", "Boots are required on rocky paths."],
    ["How was the guest lecture on urban architecture?", "Really engaging, especially the photo examples.", "It was held in the west auditorium.", "I took an architecture course last year.", "The speaker arrived from Chicago."],
    ["Are you going to renew your locker rental for spring semester?", "Probably not—I mostly study at home now.", "My locker is near the main stairs.", "Rentals cost fifteen dollars a term.", "I forgot the combination once in fall."],
    ["Could you double-check the math on this lab graph?", "Sure, give me a second to look.", "The graph shows temperature over time.", "We ran that experiment on Tuesday.", "Lab reports are due before five."],
    ["Didn't the cafeteria switch to winter hours this week?", "Right, dinner closes at seven thirty now.", "The pasta bar was great today.", "I usually eat lunch around noon.", "It's right beside the bookstore."],
    ["Why is the south entrance to the gym blocked off today?", "They're replacing the automatic sliding doors.", "The basketball court is on level two.", "I forgot to pack a clean towel.", "Membership is free for full-time students."],
    ["Is it too late to add my name to the tutoring schedule?", "No, there's still an opening at four.", "Math tutoring really helped me last term.", "The center is on the third floor.", "Sessions usually last thirty minutes."],
    ["What did you think of the acoustic concert last night?", "Loved the violin solo—super clear sound.", "Tickets sold out two days early.", "I practiced guitar for an hour today.", "The hall seats about three hundred people."],
    ["Could we shift our project check-in from Monday to Tuesday?", "Tuesday afternoon works fine for me.", "We finished the outline last Friday.", "Our project compares two transit routes.", "Monday mornings are always pretty busy."],
    ["Have you heard back about your summer internship application?", "They invited me for an interview Thursday!", "I updated my resume over winter break.", "The office is near the train station.", "Many sophomores applied for that role."],
  ];

  const listening = choices.map(([script, ...answers]) =>
    audio("Listen and Choose a Response", script, q("Choose the best response.", ...answers))
  );
  const conv = (lines, ...questions) => audio("Conversation", lines, ...questions);
  const ann = (script, ...questions) => audio("Announcement", script, ...questions);
  const talk = (script, ...questions) => audio("Academic Talk", script, ...questions);

  listening.push(
    // [15] Conversation #1 (Module 1 · 3 вопр.) — Dorm ID Card Issue
    conv(
      [
        "Hi, my student ID card suddenly stopped unlocking the front door of Maple Hall last night, though it still worked in the dining hall this morning.",
        "That happens pretty often after the weekend system update. Let me scan your card here... Yes, your meal plan is active, but your residence access didn't refresh.",
        "Oh, good—I was worried I'd have to pay for a brand-new card.",
        "No fee at all. I'm resetting the chip right now, and you'll just need to tap it once on the gray reader beside the Maple Hall mailbox within the next two hours so it syncs.",
      ],
      q("Why did the student come to the office?", "Her ID card stopped opening her dormitory door", "Her meal plan was accidentally canceled", "She lost her ID card outside Maple Hall", "She wants to request a new dorm room"),
      q("What caused the problem with the card?", "Residence access failed to refresh after a system update", "The student forgot to pay her housing fee", "The card's magnetic strip was physically damaged", "The dining hall scanner erased her residence data"),
      q("What must the student do within the next two hours?", "Tap her card on the reader near the dorm mailbox", "Pick up a replacement card from security", "Submit a housing form on the campus website", "Test her card at the dining hall entrance")
    ),
    // [16] Conversation #2 (Module 1 · 3 вопр.) — Economics Paper Topic
    conv(
      [
        "Professor Rivera, I'm trying to narrow down my term paper topic for urban economics. I was thinking about writing on how online shopping affects retail stores worldwide.",
        "That's an interesting direction, but 'worldwide' is way too broad for an eight-page paper. You'd end up summarizing general headlines instead of analyzing real data.",
        "That makes sense. What if I focus specifically on independent bookstores in one city over the past five years?",
        "Much better. Even better—check the city business registry in the library database. Comparing store openings and closings in two neighborhoods with different transit access will give you a sharp, concrete argument.",
      ],
      q("What concern does Professor Rivera raise about the student's first idea?", "It is too wide in scope for an eight-page paper", "There are no articles available on online shopping", "Another student already chose the same topic", "It does not relate closely enough to economics"),
      q("How does the student propose narrowing the topic?", "By focusing on independent bookstores in one city", "By interviewing managers of major shipping companies", "By writing only about textbook sales on campus", "By shortening the paper to four pages"),
      q("What source does the professor recommend using?", "The city business registry in the library database", "National television news summaries", "Annual reports from international airlines", "A survey of students in the economics seminar")
    ),
    // [17] Conversation #3 (Module 2 · 3 вопр.) — Borrowing a Video Camera
    conv(
      [
        "Excuse me, I reserved a compact video camera for our documentary class this weekend, and I'm here to pick it up.",
        "Sure—what's your last name? Ah, I see your booking for the standard kit with a tripod. Did your instructor mention you'll need an external microphone if you're filming outdoors?",
        "We're actually shooting interviews in the city park tomorrow afternoon, so wind noise might be an issue.",
        "Then I'd definitely add one of our clip-on microphones. They're free with the camera reservation, and I'll throw in a foam windscreen too. Just bring everything back before noon on Monday.",
      ],
      q("Why does the staff member ask about outdoor filming?", "To check whether the student should add an external microphone", "Because cameras cannot be taken off campus on weekends", "Because tripods are not permitted inside city parks", "To remind the student to purchase a waterproof case"),
      q("What extra items does the worker include with the kit?", "A clip-on microphone and a foam windscreen", "An extra battery charger and a spare lens", "A foldable reflector and a carrying backpack", "A printed manual and a tripod extension"),
      q("When is the equipment due back?", "Before noon on Monday", "By five o'clock Saturday afternoon", "At the end of the documentary class", "Sunday night at the library desk")
    ),
    // [18] Conversation #4 (Module 2 · 3 вопр.) — Peer Tutoring Program
    conv(
      [
        "Hi, I saw a poster saying the Learning Center is looking for student tutors in introductory physics next term. Is it too late to apply?",
        "Not at all—applications stay open until Friday. To qualify, you need at least a B-plus in the course and a brief recommendation note from your instructor.",
        "I got an A last semester, so I'll ask my professor after class today. How many hours a week do tutors usually work?",
        "Most new tutors take two two-hour drop-in blocks a week, and you can choose morning or evening slots once your class schedule is finalized. There's also one paid training workshop the week before classes start.",
      ],
      q("What are the two requirements to become a physics tutor?", "A strong grade in the course and an instructor's note", "Prior teaching experience and senior standing", "Enrollment in a graduate seminar and a written exam", "Two letters from classmates and a sample lesson"),
      q("How many hours per week do new tutors typically work?", "Four hours split into two blocks", "One hour every weekday morning", "Ten hours strictly on weekends", "Six hours during evening exam periods"),
      q("What happens the week before classes begin?", "New tutors attend a paid training workshop", "Drop-in tutoring sessions open for freshmen", "Instructors grade the tutor applications", "Students submit their final semester schedules")
    ),
    // [19] Announcement #1 (Module 1 · 2 вопр.) — Club Fair Moved Indoors
    ann(
      "Attention students planning to attend tomorrow's Spring Club Fair. Because heavy rain and gusty winds are forecast for the afternoon, all sixty club tables are moving from the Central Lawn into the Main Gymnasium. Hours remain eleven a.m. to three p.m., and club leaders may begin setting up displays at nine thirty through the north doors.",
      q("Why has the Spring Club Fair been relocated?", "Bad weather is expected tomorrow afternoon", "The Central Lawn is being reseeded", "More clubs signed up than the lawn could fit", "The Main Gymnasium is celebrating a reopening"),
      q("When can club leaders start setting up their tables?", "At nine thirty in the morning", "At eleven o'clock", "After three in the afternoon", "Starting tonight at eight")
    ),
    // [20] Announcement #2 (Module 2 · 2 вопр.) — Finals Week Dining Hours
    ann(
      "Here is a schedule update from Campus Dining for final exam week. Beginning Sunday night, the North Commons café will stay open until midnight instead of closing at nine, offering hot soup, sandwiches, and coffee. Please note that the hot grill station will still close at eight thirty p.m. Regular hours will resume next Saturday morning.",
      q("What special change is Campus Dining making for exam week?", "Extending North Commons café hours until midnight", "Serving free breakfast to all students on Saturday", "Keeping the hot grill station open twenty-four hours", "Closing North Commons early on Sunday evening"),
      q("Which food station will keep closing at eight thirty p.m.?", "The hot grill station", "The coffee counter", "The sandwich bar", "The soup station")
    ),
    // [21] Announcement #3 (Module 2 · 2 вопр.) — Bike Repair Station
    ann(
      "Cyclists on campus will be glad to hear that a new self-service bicycle repair stand has been installed beside the east entrance of the Main Library. The station includes an air pump, tire levers, and standard wrenches attached by steel cables, and it is free to use at any hour. If you notice a missing or damaged tool, scan the code on the post to alert Facilities.",
      q("Where is the new bicycle repair station located?", "Next to the east entrance of the Main Library", "Inside the campus bookstore basement", "Across from the West Residence bus stop", "Behind the main athletic stadium"),
      q("How should students report a broken tool at the station?", "By scanning the code posted on the stand", "By calling the library circulation desk", "By bringing the tool to the security office", "By emailing the cycling club president")
    ),
    // [22] Announcement #4 (Module 2 · 2 вопр.) — Academic Writing Workshops
    ann(
      "The University Writing Center is opening registration for three free workshops next week on organizing research papers and citing sources accurately. Each session lasts fifty minutes and is capped at twenty students so everyone gets individual feedback on a draft paragraph. Students must sign up online by Thursday afternoon, and bringing a laptop or printed draft is strongly recommended.",
      q("Why is each writing workshop limited to twenty students?", "So instructors can give individual feedback on drafts", "Because the seminar room only has twenty power outlets", "To keep each session under thirty minutes", "Because only freshmen are allowed to register"),
      q("What are participants encouraged to bring to the workshop?", "A laptop or a printed draft paragraph", "A completed final research paper", "Two textbooks from their major", "A signed permission slip from their advisor")
    ),
    // [23] Academic Talk #1 (Module 1 · 4 вопр.) — Autumn Leaf Drop and Nutrient Recycling
    talk(
      "In temperate forests, autumn leaves turn brilliant shades of yellow and red right before falling to the ground. Many people assume leaves simply die when the first cold night hits, yet the process is actually a carefully timed survival strategy. Broad, thin leaves are excellent solar panels in summer, but in winter they become a serious liability: freezing water inside delicate cells causes damage, and snow piling on leafy branches can snap heavy limbs. Long before deep frost arrives, deciduous trees detect shortening daylight hours and begin reclaiming valuable materials from their leaves. First, the tree breaks down green chlorophyll molecules to pull nitrogen and phosphorus back into its woody trunk and roots for storage until spring. As the green pigment fades, yellow and orange pigments that were hidden inside the leaf all summer finally become visible. At the same time, the tree grows a thin cork-like seal at the base of each leaf stem, gently cutting off the flow of water so the leaf detaches cleanly without leaving an open wound. By recycling nutrients ahead of winter, the tree enters spring ready to build a fresh canopy without wasting scarce soil minerals.",
      q("What is the main topic of the talk?", "How and why trees prepare to shed leaves before winter", "Why evergreen needles never change color in cold climates", "How heavy snowfall improves nutrient levels in forest soil", "Why certain pigments make leaves grow faster in summer"),
      q("What signal primarily prompts trees to begin this autumn process?", "Shorter periods of daylight", "A single sudden snowstorm", "Dry soil during late summer", "Rising daytime wind speeds"),
      q("Why do yellow and orange colors appear in autumn leaves?", "The green chlorophyll breaks down, revealing pigments already present", "Cold rain washes new minerals into the surface of each leaf", "The woody trunk pumps orange sap upward into the branches", "Sunlight turns frozen water crystals yellow inside the cells"),
      q("What is the function of the thin cork-like layer at the base of the leaf stem?", "It seals the branch so the leaf falls without leaving an open wound", "It pushes extra nitrogen outward into the falling leaf", "It glues leaves tightly to the branch during autumn windstorms", "It absorbs melted snow directly into the tree trunk")
    ),
    // [24] Academic Talk #2 (Module 2 · 4 вопр.) — Spaced vs. Blocked Practice in Learning
    talk(
      "Suppose you have three hours to practice a new skill—say, solving physics problems or learning vocabulary for an exam. Most learners instinctively choose blocked practice: spending all three hours on one topic in a single stretch until it feels smooth and effortless. Interestingly, cognitive psychology experiments consistently reveal a paradox here. During the study session itself, blocked practice creates faster immediate gains, which tricks learners into feeling highly confident. Yet a week later, students who used spaced practice—spreading those exact same three hours across several shorter sessions separated by sleep—remember dramatically more. Why does spacing feel harder while working better? Researchers explain it through retrieval effort. When you repeat the same item ten seconds after seeing it, the answer is still sitting in short-term working memory, so your brain barely has to work. When you return a day or two later, you have slightly forgotten the item, forcing your brain to reconstruct the memory pathway from scratch. That mild struggle signals the brain to strengthen the connection for long-term storage. In short, smooth performance during practice is often a misleading measure of lasting learning.",
      q("What paradox does the professor highlight in the talk?", "Crammed practice feels easier immediately but leads to weaker long-term recall", "Spaced practice takes twice as many total study hours to show any benefit", "Students remember less after sleeping between two study sessions", "Physics problems are easier to memorize than foreign vocabulary"),
      q("Why does blocked practice make learners feel overly confident?", "Rapid repetition produces quick, smooth performance during the session itself", "Teachers usually give easier questions during long practice sessions", "Short-term working memory never forgets newly studied facts", "Learners receive higher quiz scores a month after blocked practice"),
      q("According to researchers, why does returning after a delay strengthen memory?", "Reconstructing a slightly faded memory forces deeper retrieval effort", "Long delays completely erase distracting background knowledge", "The brain can store new words only during afternoon study blocks", "Shorter sessions reduce the total number of topics students must learn"),
      q("What conclusion does the speaker draw at the end of the talk?", "Effortless practice performance does not guarantee durable learning", "Learners should always study for at least three continuous hours", "Short-term memory is more reliable than long-term storage on exams", "Students should avoid testing themselves until the night before a test")
    ),
    // [25] Academic Talk #3 (Module 2 · 4 вопр.) — Ancient Salt Routes and Inland Cities
    talk(
      "When historians trace why certain inland towns grew wealthy in the ancient world, they often point to gold mines or fertile river valleys. Yet an ordinary everyday mineral—salt—shaped trade maps just as powerfully. Long before mechanical refrigeration existed, salt was indispensable for preserving meat, fish, and dairy through winter months and across long journeys. Because salt deposits occurred only in specific coastal flats, dried lake beds, or underground mines, regions without local sources depended completely on long-distance caravans and river barges. Towns positioned where salt trails crossed major rivers or mountain passes quickly became bustling commercial hubs. Local rulers collected customs fees from passing salt merchants, using that steady revenue to pave roads, build bridges, and maintain storage warehouses. Once travelers gathered regularly to exchange grain, wool, or pottery for salt, artisans and bankers settled in those same crossroads towns. Remarkably, several European and North African cities still carry names rooted in ancient words for salt, preserving the memory of a commodity that once rivaled precious metals in economic importance.",
      q("What is the main point of the talk?", "Trade in salt drove the growth and wealth of many ancient inland cities", "Ancient gold mines were always located beside coastal salt flats", "Mechanical refrigeration first appeared along European river routes", "Most ancient regions produced more salt than they could use"),
      q("Why was salt so essential in the ancient economy?", "It preserved perishable foods for winter and long travel", "It was the primary material used to build river barges", "It replaced grain and wool as the main food for caravans", "It prevented iron bridges from rusting in mountain passes"),
      q("How did crossroads towns benefit financially from passing salt caravans?", "They collected customs fees and invested them in roads and warehouses", "They mined gold directly beneath the salt storage rooms", "They charged farmers to dig private underground lakes", "They banned outside artisans and bankers from settling nearby"),
      q("Why does the speaker mention the modern names of several cities?", "As lasting evidence of how vital the historic salt trade was", "To prove that coastal flats have completely dried up today", "To argue that European and African trade routes never connected", "To show that ancient merchants rarely kept written tax records")
    )
  );

  // ===================== WRITING (12 заданий: 10 BaS + 1 Email + 1 Discussion · 23 мин) =====================
  const sentence = (n, ctx, words, tags, distractor) => {
    const parts = words.split("|");
    const expected = parts.slice(1);
    return {
      id: id + "-bas-" + n,
      test: "Боевой пробник №3 (27.12)",
      n,
      ctx,
      tpl: parts[0] + " " + expected.map(() => "{1}").join(" ") + ([1, 8].includes(n) ? "?" : "."),
      chunks: distractor ? [...expected, distractor] : expected.slice(),
      sizes: expected.map(() => 1),
      expected: expected.map((chunk) => [chunk]),
      tags,
    };
  };

  const bas = [
    sentence(1, "Is the campus bookstore open on Sunday afternoon?", "Do you know|whether|the bookstore|stays open|on Sunday afternoon", ["косвенный вопрос"], "does stay open"),
    sentence(2, "Who painted the mural in the student center?", "It|was painted|by|three seniors|from the art club", ["пассив"], "has painted"),
    sentence(3, "Why did Marcus skip the morning review session?", "He|decided|to spend|more time|revising|his lab notes", ["инфинитив/герундий"], "spending"),
    sentence(4, "Will the outdoor concert still go ahead tonight?", "Unless|the storm|clears up|by six,|they will move|it indoors", ["условное"], "will clear up"),
    sentence(5, "Which librarian helped you locate those archive maps?", "The librarian|who|works on|the third floor|found them|for me", ["относительное придаточное"], "which"),
    sentence(6, "Did you catch the seven o'clock train this morning?", "The train|had already departed|by the time|I reached|the platform", ["перфект"], "already departs"),
    sentence(7, "Why did Nora miss the deadline for the survey?", "She|should have|checked|the email|before|Friday evening", ["модальный глагол"], "should have check"),
    sentence(8, "You mentioned that Dr. Kim rescheduled the seminar.", "Could you tell me|what room|the seminar|has moved|to this week", ["косвенный вопрос"], "has the seminar moved"),
    sentence(9, "Did all the volunteers receive their shift badges?", "Each of|the volunteers|has received|a printed badge|this morning", ["согласование"], "have received"),
    sentence(10, "How do you feel about presenting at the student symposium?", "I am really|looking forward|to sharing|our survey findings|next Friday", ["инфинитив/герундий"], "to share"),
  ];

  const form = {
    id,
    label: "Боевой пробник №3 · 27 декабря (TOEFL iBT 2026 · 4 секции)",
    privateMock: true,
    sectionMock: true,
    audioDir: "audio/mock-27",
    reading,
    listening,
    bas,
    email: {
      id: id + "-email",
      to: "University Sports Center Manager",
      subject: "Lost jacket and locker check after Saturday's game",
      situation:
        "After playing in a student basketball game at the university sports center on Saturday afternoon, you realized on your way home that you left your sports jacket inside the men's locker room. The sports center was already closing when you noticed.",
      bullets: [
        "Explain when and where you left the jacket.",
        "Describe two specific details that will help staff identify it.",
        "Ask about the lost-and-found pickup hours and whether you need to bring your student ID.",
      ],
      minutes: 7,
    },
    discussion: {
      id: id + "-discussion",
      question:
        "Your professor is teaching a class on higher education. Some universities are considering requiring every undergraduate student to complete at least one short community-service project—such as tutoring local schoolchildren or helping at a city park—before graduation. Should universities make community service mandatory for all students? Why or why not?",
      comments: [
        "Hannah: Yes, I support making it mandatory. Even a short twenty-hour project helps students connect with the community outside campus and builds practical teamwork skills that lectures alone cannot teach.",
        "David: I disagree. Many students already balance heavy course loads with part-time jobs to pay tuition. Adding an unpaid graduation requirement could create extra stress, and volunteering works better when people choose it freely.",
      ],
      minutes: 10,
    },
    lnr: {
      id: id + "-lnr",
      scene: "planetarium",
      scenario: "You are welcoming school visitors to a university science planetarium. Listen to the guide and repeat each sentence accurately.",
      lines: [
        "Welcome to the university planetarium.",
        "Leave heavy coats at the cloakroom.",
        "Ancient fossils are displayed in the side hall.",
        "Students may test lenses inside the small optics lab.",
        "Our main star show begins every hour beneath the central dome.",
        "If skies stay clear tonight, guides will open the upper deck telescopes after sunset.",
        "Before leaving the building, please stop by the museum shop to pick up a free sky map.",
      ],
      zones: ["lobby_tickets", "cloakroom", "fossil_hall", "optics_lab", "planetarium_dome", "telescope_deck", "museum_shop"],
      speaker: { voice: "en-US-JennyNeural", name: "Dr. Hannah Brooks", role: "Planetarium Guide" },
    },
    ti: {
      id: id + "-ti",
      scenario: "An interviewer is asking you about daily commuting habits and public transportation in cities.",
      questions: [
        "First, how do you usually travel to school or around your city on a typical weekday, and what do you like or dislike about that commute?",
        "Some people prefer commuting by bus or train so they can read or listen to audio, while others prefer walking or cycling for the exercise. Which option appeals to you more, and why?",
        "What practical improvements would make public transportation or cycling much better for residents in your city? Please give specific examples.",
        "Finally, a few cities have made local buses and trains completely free to encourage people to drive less, even though this increases city taxes. Do you think making public transit free is a good policy? Why or why not?",
      ],
      speaker: { voice: "en-US-ChristopherNeural", name: "Prof. Daniel Reed", role: "Academic Interviewer" },
    },
  };
  form.lnr.audio = form.lnr.lines.map((_, i) => "audio/mock-27/r" + i + "-0.mp3");
  form.ti.audio = form.ti.questions.map((_, i) => "audio/mock-27/i" + i + "-0.mp3");

  window.ETS_SECTION_MOCKS = Array.isArray(window.ETS_SECTION_MOCKS) ? window.ETS_SECTION_MOCKS : [];
  window.ETS_SECTION_MOCKS.unshift(form);
  window.ETS_SECTION_MOCK = form;
  window.ETS_DATA.tests.unshift(form);
})();
