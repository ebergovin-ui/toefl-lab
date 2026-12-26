/* TOEFL_MOCK_23.js — Полностью свежий диагностический вариант №2 (формат ETS TOEFL iBT 2026).
   Ноль пересечений с TOEFL_MOCK_22, TOEFL_MEGA_BANK и предыдущими тренировками.
   Поддерживает отдельный запуск каждой секции (Reading 50 вопр. / Listening 47 вопр. / Writing 12 заданий). */
(() => {
  "use strict";
  const id = "diag_20261223_b";
  let questionNumber = 0;
  // Нециклический сбалансированный выбор позиции ключа (+ случайная перестановка на попытку в TOEFL_LAB.html)
  const posPool = [1, 3, 0, 2, 2, 0, 3, 1, 0, 2, 1, 3, 3, 1, 2, 0, 1, 0, 2, 3, 3, 2, 0, 1, 0, 3, 1, 2, 2, 1, 3, 0, 1, 2, 0, 3, 2, 3, 1, 0, 0, 1, 3, 2, 3, 0, 2, 1, 1, 3, 2, 0, 2, 0, 1, 3, 3, 1, 0, 2, 0, 2, 3, 1, 2, 1, 0, 3];
  const q = (prompt, correct, ...distractors) => {
    const options = [correct, ...distractors];
    const n = questionNumber++;
    const answer = posPool[n % posPool.length] % options.length;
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
    // [0] CTW #1 (Module 1) — Urban Rain Gardens
    cloze(
      "Many modern cities build small rain gardens beside busy sidewalks to control sudden flooding. These shallow basins capture runoff before dirty water reaches local streams and rivers. Native plants grow deep roots that loosen heavy soil and absorb extra moisture during intense storms. Even modest neighborhood plots can noticeably reduce pressure on underground drainage pipes."
    ),
    // [1] CTW #2 (Module 1) — Early Glassmaking & Trade
    cloze(
      "Early glassmakers discovered that heating pure sand with plant ash produced clear, workable material. Merchants soon carried small bottles and colored beads across distant maritime routes. Local workshops gradually adapted foreign techniques to match regional tastes and available minerals. Because finished vessels survived burial remarkably well, archaeologists still trace ancient commercial networks through glass fragments."
    ),
    // [2] CTW #3 (Module 2) — Migratory River Fish
    cloze(
      "Several species of river fish travel hundreds of kilometers each spring to reach calm breeding grounds. Young fish memorize faint chemical scents in their native stream before swimming toward open oceans. Years later, adult fish follow those familiar odors back upstream despite strong currents. Hydroelectric dams often block traditional passages unless engineers install bypass channels."
    ),
    // [3] Daily Life #1 (Module 1 · 2 вопр.)
    text(
      "CAMPUS BICYCLE LOCKER NOTICE\nLockers behind the north dormitories will be cleaned and repainted next Wednesday between 8 a.m. and 3 p.m. Please remove bicycles, helmets, and personal locks by Tuesday at 9 p.m. Items left inside will be moved to the security office. Temporary racks remain available beside the chemistry building.",
      q("What must locker users do by Tuesday night?", "Take all personal items out of the lockers", "Register their bicycles at the security office", "Return their keys to the chemistry building", "Move the temporary racks behind the dormitories"),
      q("Where can cyclists park their bikes during the work?", "Next to the chemistry building", "Inside the security office", "Behind the north dormitories", "Near the main dining hall")
    ),
    // [4] Daily Life #2 (Module 2 · 2 вопр.)
    text(
      "MUSEUM EVENING LECTURE UPDATE\nBecause of unusually high registration, Thursday's talk on medieval maps has been moved from the basement classroom to the second-floor auditorium. The starting time remains 6:30 p.m., and admission is still free for students with valid identification. Copies of the speaker's handout will be distributed at the entrance starting at 6:00.",
      q("Why was the lecture moved to another room?", "More people signed up than expected", "The basement classroom is being repaired", "The speaker requested a larger screen", "Students asked for an earlier starting time"),
      q("What begins at 6:00 p.m.?", "Handing out printed materials at the door", "Checking student identification at the basement", "The main presentation on medieval maps", "Registration for next month's lectures")
    ),
    // [5] Daily Life #3 (Module 1 · 3 вопр.)
    text(
      "SAM: Did everyone finish checking the survey charts for tomorrow's presentation?\nCLARA: Almost. I noticed two spelling mistakes on slide six, so I'm fixing them now. Could someone print five handouts for the instructors?\nOMAR: I'm already near the library printer, so I'll print them right after I download the updated slides.\nSAM: Great. Let's meet outside Room 208 ten minutes early to test the adapter.",
      q("What is Clara working on right now?", "Correcting typos on one of the slides", "Writing new survey questions", "Booking Room 208 for the presentation", "Testing the projector adapter"),
      q("What does Omar need before printing the handouts?", "The revised slide file from Clara", "Approval from the instructors", "Extra paper from the library desk", "The room key from Sam"),
      q("Why does Sam suggest arriving ten minutes early?", "To check that the display connection works", "To practice reading the handouts aloud", "To ask the instructors for extra time", "To rearrange the desks in Room 208")
    ),
    // [6] Daily Life #4 (Module 2 · 3 вопр.)
    text(
      "SUBJECT: Spring Seed Exchange\nThank you for signing up for Saturday's neighborhood seed exchange at the botanical greenhouse. Tables open at 10 a.m. You do not need to bring seeds in order to participate, though labeled packets of herbs or vegetables are always welcome. Please avoid bringing store-bought packets that expired more than three years ago, as older seeds rarely sprout reliably. Light refreshments will be served on the patio until noon.",
      q("Who is allowed to take part in the exchange?", "Anyone who registered, even without seeds to trade", "Only residents who bring fresh vegetable packets", "Members of the botanical greenhouse staff", "People who arrive before 10 a.m."),
      q("Why are very old commercial seed packets discouraged?", "They are unlikely to germinate well", "Their labels are usually too faded to read", "They take up too much table space", "They are prohibited inside the greenhouse"),
      q("Where will snacks be offered?", "Out on the patio", "Inside the main seed storage room", "At the registration desk", "In the greenhouse parking area")
    ),
    // [7] Academic Passage #1 (Module 1 · 5 вопр.) — Subglacial Lakes
    text(
      "Beneath Antarctica's thick ice sheet lie hundreds of liquid lakes cut off from sunlight and surface air for thousands, and in some cases millions, of years. At first glance, liquid water in one of the coldest places on Earth seems paradoxical. Two physical factors make it possible. First, the immense weight of several kilometers of overlying ice lowers the freezing point of water slightly. Second, gentle heat rising from Earth's rocky crust warms the base of the ice sheet, while the ice above acts like an insulating blanket that traps that warmth.\n\nBecause these buried lakes are isolated from modern weather, researchers value them both as records of past climate and as testing grounds for life under extreme conditions. However, reaching the water creates an obvious dilemma: ordinary metal drills carry surface microbes and lubricating fluids that could permanently contaminate the very ecosystem scientists hope to study. To reduce this risk, recent expeditions have relied on hot-water drills fed by filtered, ultraviolet-sterilized meltwater. Even with such safeguards, teams first map a lake's depth and water circulation using airborne radar and seismic waves before deciding whether drilling is justified.",
      q("What is the main topic of the first paragraph?", "How liquid lakes can persist beneath Antarctic ice", "Why Antarctic surface temperatures fluctuate seasonally", "How researchers first discovered frozen glaciers", "Why Earth's crust cools rapidly under deep ice"),
      q("According to the passage, what role does the thick layer of ice above a lake play?", "It helps retain geothermal heat from below", "It brings fresh oxygen down from the surface", "It prevents seismic waves from reaching the lake", "It raises the freezing point of the buried water"),
      q("The word “dilemma” in the second paragraph is closest in meaning to", "Difficult problem", "Unexpected reward", "Routine procedure", "Sudden delay"),
      q("Why do recent expeditions use ultraviolet-sterilized meltwater for drilling?", "To avoid introducing outside organisms into the lake", "To melt deeper rock layers beneath the sediment", "To make airborne radar readings unnecessary", "To keep metal drills from freezing inside the ice"),
      q("Why do scientists survey a lake with radar and seismic waves before drilling?", "To understand its structure before risking intrusion", "To warm the lake water prior to sampling", "To locate lubricating fluids left by earlier teams", "To measure surface wind speeds above the site")
    ),
    // [8] Academic Passage #2 (Module 2 · 5 вопр. с insert-sentence) — Acoustic Mirrors
    text(
      "Long before modern electronic radar existed, coastal engineers in early twentieth-century Britain experimented with massive concrete dishes known as acoustic mirrors. Built facing the sea, these curved walls were designed to catch the faint hum of approaching aircraft engines and focus the sound waves toward a single listening point. An operator standing with a stethoscope or microphone at that focal point could sometimes hear a plane fifteen or twenty kilometers away—well before it became visible to human observers. In calm weather, the mirrors offered a surprisingly effective early-warning tool.\n\nNevertheless, acoustic mirrors had severe practical limitations that soon led to their abandonment. [A] Background noise from breaking waves, passing ships, and strong coastal winds frequently masked the sound of distant engines. [B] Moreover, aircraft speeds were rising rapidly during the 1930s, leaving defenders too little time to react even after a sound was detected. [C] When radio-based radar proved able to track fast planes accurately in fog and storms, military planners stopped building new mirrors. [D] Today, the surviving concrete shells stand mostly as monuments to an era when engineers pushed simple physical geometry to its limits.",
      q("How did an acoustic mirror help operators hear distant aircraft?", "Its curved concrete surface concentrated incoming sound waves", "It amplified electronic signals sent from the aircraft", "It blocked engine noise from reaching nearby towns", "It rotated automatically to follow airplanes across the sky"),
      q("Under what condition did acoustic mirrors work best?", "When coastal weather was quiet", "When ships passed close to the shore", "When airplanes flew at very high speeds", "During heavy rainstorms and thick fog"),
      q("Why did faster airplanes weaken the usefulness of acoustic mirrors?", "Operators had too short a warning window to respond", "Faster engines produced no sound waves at all", "Concrete walls cracked from loud engine vibrations", "Microphones could not operate near fast aircraft"),
      q("Why does the author mention radio-based radar in the second paragraph?", "To explain what ultimately replaced acoustic mirrors", "To argue that radar was originally inspired by concrete walls", "To show why radar failed during coastal storms", "To compare the construction cost of two concrete structures"),
      {
        prompt: "Where would the following sentence best fit in the passage?",
        sentence: "Because sound travels far more slowly than radio waves, a fast aircraft could cover several kilometers before its engine noise even reached the coast.",
        options: ["A", "B", "C", "D"],
        answer: 2,
      }
    ),
  ];

  // ===================== LISTENING (47 вопросов: 15 Choose + 4 Conv(12) + 4 Ann(8) + 3 Talk(12)) =====================
  const choices = [
    ["Do you know if the campus post office is open on Saturdays?", "It closes at noon on Saturdays.", "I sent a postcard to my cousin.", "The package was surprisingly light.", "It's across from the bookstore."],
    ["Would you mind turning the volume down a bit?", "Sorry—I'll use my headphones.", "The speaker is on the top shelf.", "I listened to it yesterday morning.", "This song is almost five minutes long."],
    ["Did you get a chance to look over my lab draft?", "Yes, I left notes in the margins.", "The lab starts at two thirty.", "I borrowed the microscope earlier.", "We submitted the form last semester."],
    ["I can't seem to find the charger for this tablet.", "Try the gray backpack's side pocket.", "The battery lasts about eight hours.", "That tablet has a brighter screen.", "I bought a new cable last winter."],
    ["Should we reserve a larger table for the study group?", "Probably—two more people are coming.", "The table is made of dark oak.", "We studied that chapter last week.", "The café closes at nine o'clock."],
    ["Who's leading the orientation tour for transfer students?", "I think Maya volunteered to handle it.", "The tour covers three main buildings.", "They arrived on campus yesterday.", "Orientation starts right after lunch."],
    ["How did your presentation go this afternoon?", "Smoothly, though Q&A ran long.", "I prepared twelve slides in total.", "The seminar room was quite warm.", "It was scheduled for two o'clock."],
    ["Are you still planning to take the early train tomorrow?", "No, I switched to the nine o'clock.", "The station is five blocks away.", "Tickets were cheaper last summer.", "That train stops at four towns."],
    ["Could you help me carry these folders upstairs?", "Sure, hand me the heavier stack.", "The folders are sorted by year.", "My office is on the second floor.", "I printed those copies this morning."],
    ["Didn't Professor Lin cancel office hours today?", "No, she moved them online.", "Her office is down the hall.", "I really liked yesterday's lecture.", "We have a quiz next Monday."],
    ["Why are so many students lined up outside the gym?", "Getting wristbands for tonight's show.", "The gym opens at six every morning.", "I forgot my running shoes at home.", "Basketball practice ended an hour ago."],
    ["Is there enough time to grab coffee before the seminar?", "Only if we go to the kiosk downstairs.", "I usually prefer tea in the evening.", "The seminar lasts ninety minutes.", "They raised the prices last month."],
    ["What did you think of the new exhibit at the art center?", "Great lighting, though a bit crowded.", "The art center is free on Tuesdays.", "I took a painting class last fall.", "It's located near the south gate."],
    ["Could we move our rehearsal from Thursday to Friday?", "Friday works if we wrap up by six.", "We practiced the second scene twice.", "The auditorium has better acoustics.", "Thursday is usually my busiest day."],
    ["Have you heard whether the scholarship results are out yet?", "Not yet—emails go out next week.", "I filled out the application in March.", "The scholarship covers textbooks too.", "Several seniors applied this year."],
  ];

  const listening = choices.map(([script, ...answers]) =>
    audio("Listen and Choose a Response", script, q("Choose the best response.", ...answers))
  );
  const conv = (lines, ...questions) => audio("Conversation", lines, ...questions);
  const ann = (script, ...questions) => audio("Announcement", script, ...questions);
  const talk = (script, ...questions) => audio("Academic Talk", script, ...questions);

  listening.push(
    // [15] Conversation #1 (Module 1 · 3 вопр.)
    conv(
      [
        "Hi, I submitted a research poster file online yesterday morning, and I was hoping to pick it up before the symposium at four.",
        "Let me check the queue. Hmm, I see your order, but it's flagged as paused because the margins were slightly narrower than our printer allows.",
        "Oh no—is there any way to adjust it here so it still finishes in time?",
        "If you scale it down by three percent on that kiosk computer and resend it, I can move your job to the front of the express printer. It'll be ready in about forty minutes.",
      ],
      q("Why hasn't the student's poster been printed yet?", "Its margins did not meet the printer requirements", "The student forgot to upload the file yesterday", "The copy center ran out of poster paper", "The symposium was moved to another day"),
      q("What does the staff member tell the student to do?", "Slightly reduce the poster's scale and resubmit it", "Wait until tomorrow morning for standard printing", "Ask the symposium organizer for extra time", "Print the poster in smaller sections at the library"),
      q("How long will the express print take once resent?", "Roughly forty minutes", "Until four o'clock tomorrow", "Less than ten minutes", "About two hours")
    ),
    // [16] Conversation #2 (Module 1 · 3 вопр.)
    conv(
      [
        "Professor Grant, I noticed our geology field trip overlaps with my afternoon chemistry quiz next Friday.",
        "Thanks for catching that early. How long does the chemistry quiz usually take?",
        "Only twenty minutes, right at two o'clock, but the field bus doesn't get back to campus until three thirty.",
        "Tell your chemistry instructor I can send a brief confirmation email today. Most departments let students take a short quiz during Monday office hours when it conflicts with a required field trip.",
      ],
      q("What problem does the student bring up?", "A required trip conflicts with a scheduled quiz", "The geology bus leaves too early in the morning", "The chemistry quiz has been made much longer", "The student missed last Friday's field trip"),
      q("When is the field trip bus expected back on campus?", "At three thirty", "At two o'clock", "Twenty minutes after lunch", "On Monday morning"),
      q("How does Professor Grant offer to help?", "By emailing the chemistry instructor", "By returning the bus to campus an hour early", "By excusing the student from the geology trip", "By grading the chemistry quiz during office hours")
    ),
    // [17] Conversation #3 (Module 2 · 3 вопр.)
    conv(
      [
        "Excuse me, I'm recording interviews for a student podcast this weekend. Can I check out one of the handheld microphones?",
        "Sure, as long as you completed the short audio equipment orientation. Have you taken that yet?",
        "I finished the online quiz last month, though I haven't borrowed anything since then.",
        "Let me look up your ID—yes, you're cleared. Just remember that weekend loans have to come back by ten a.m. Monday, and you'll need to bring your own memory card.",
      ],
      q("What requirement does the worker check first?", "Whether the student completed equipment orientation", "Whether the student is enrolled in a journalism course", "Whether the podcast has faculty sponsorship", "Whether the student returned an earlier microphone"),
      q("When must the student return the microphone?", "By ten a.m. on Monday", "Before the media desk closes on Friday", "On Sunday evening", "At the end of the semester"),
      q("What item is NOT included with the loan?", "A memory card", "A handheld microphone", "An orientation checklist", "A protective battery cover")
    ),
    // [18] Conversation #4 (Module 2 · 3 вопр.)
    conv(
      [
        "I'm thinking about switching out of my statistics seminar and taking an environmental policy course instead.",
        "Before you drop it, have you checked whether statistics is a prerequisite for your third-year research methods class?",
        "Oh—I assumed any math elective counted for that requirement.",
        "Actually, only the applied statistics seminar satisfies it. If you still want policy this term, you could audit it without credit, or wait and take it next spring when your schedule is lighter.",
      ],
      q("Why does the advisor caution the student against dropping statistics?", "It is required before a later research methods course", "The enrollment deadline already passed yesterday", "Environmental policy has no remaining seats", "The student needs a higher math grade first"),
      q("What mistaken assumption had the student made?", "That any math elective would fulfill the prerequisite", "That environmental policy was only offered in spring", "That auditing a course gives full degree credit", "That the statistics seminar was optional for seniors"),
      q("What is one option the advisor suggests for taking environmental policy?", "Auditing the course or enrolling next spring", "Replacing research methods with policy", "Taking both courses during summer break", "Asking the math department for a waiver")
    ),
    // [19] Announcement #1 (Module 1 · 2 вопр.)
    ann(
      "Attention riders of the blue campus shuttle. Due to water pipe repairs along Oak Avenue, the shuttle will bypass the Arts Center stop for the rest of the week. Riders should board instead at the temporary sign in front of the Student Union, two minutes further down the loop. Service frequency remains every fifteen minutes.",
      q("Why is the blue shuttle skipping the Arts Center stop?", "Pipes are being repaired on Oak Avenue", "The Arts Center is closed for renovations", "There are not enough shuttle drivers this week", "A student event is blocking the main entrance"),
      q("What remains unchanged during the detour?", "How often the shuttle arrives", "The exact boarding location near the Arts Center", "The length of the walking path along Oak Avenue", "The color of the shuttle serving the loop")
    ),
    // [20] Announcement #2 (Module 2 · 2 вопр.)
    ann(
      "Please note an update from Facilities Management for the Science Hall. Technicians will inspect the main passenger elevator tomorrow morning from nine until eleven thirty. During that window, anyone needing step-free access to the third-floor laboratories should use the service elevator at the east end of the corridor. A staff member will be stationed there to unlock it.",
      q("How long will the main elevator inspection last?", "Two and a half hours", "All day tomorrow", "From eleven thirty until two", "For the entire week"),
      q("How can people reach the third floor without stairs during the inspection?", "Via the east-end service elevator", "By entering through the basement loading ramp", "By waiting until technicians finish at noon", "By taking the bridge from the neighboring building")
    ),
    // [21] Announcement #3 (Module 2 · 2 вопр.)
    ann(
      "Here is a reminder for students entering the annual campus photography contest. Because the student gallery is hosting an extra exhibit this Friday, the deadline to submit digital files has been extended to next Monday at five p.m. Each participant may submit up to three images, and printed copies are no longer required for the first round of judging.",
      q("What change is announced for the photography contest?", "Entrants have extra time to submit digital files", "The maximum number of photos has been reduced to one", "Participants must now drop off framed prints on Friday", "The student gallery canceled this year's contest"),
      q("What is no longer necessary for the initial round?", "Printed copies of the photographs", "Digital image files", "Student identification numbers", "Short captions describing each photo")
    ),
    // [22] Announcement #4 (Module 2 · 2 вопр.)
    ann(
      "The campus bookstore will run its end-of-term textbook buyback from Wednesday through Friday in the lobby tent rather than at the usual checkout counters. Bring your student ID along with any course books that are free of water damage. Books with light pencil notes are still accepted, though loose-leaf editions cannot be repurchased.",
      q("Where will the textbook buyback take place?", "In a tent in the lobby", "At the regular bookstore checkout counters", "Outside the main library entrance", "In the student union basement"),
      q("Which textbooks will the bookstore refuse to buy back?", "Loose-leaf editions or water-damaged books", "Books containing light pencil notes", "Textbooks purchased at the start of the semester", "Any science books from introductory classes")
    ),
    // [23] Academic Talk #1 (Module 1 · 4 вопр.) — Fog-Harvesting Desert Beetles
    talk(
      "In the Namib Desert, rainfall is extremely rare, yet coastal fog rolls inland almost every morning. One small beetle living there survives by turning its own back into a water collector. When fog arrives, the beetle climbs to the crest of a sand dune and tilts its body forward into the breeze. Under a microscope, its wing covers are not smooth at all—they are covered with tiny bumps. The peak of each bump attracts water, allowing microscopic fog droplets to merge into larger beads. Meanwhile, the shallow valleys surrounding the bumps repel water, creating slick channels. Once a droplet grows heavy enough to overcome the wind, it rolls neatly along those water-repelling grooves straight toward the beetle's mouth. Materials engineers have studied this two-part surface closely. Simply copying the bumps isn't enough; what makes the system efficient is pairing water-attracting peaks with water-shedding channels so droplets detach quickly instead of evaporating back into dry desert air.",
      q("What is the main focus of the talk?", "How a desert beetle's shell surface collects drinking water from fog", "Why coastal fog forms more often in deserts than in forests", "How sand dunes protect insects from strong afternoon winds", "Why most desert insects migrate toward the ocean each spring"),
      q("What happens on the tops of the tiny bumps on the beetle's back?", "Tiny fog droplets gather and combine into bigger drops", "Water is pushed away into the surrounding sand", "Sunlight warms the shell to prevent freezing", "Wind blows dust off the beetle's wings"),
      q("What is the function of the water-repelling areas between the bumps?", "They guide heavy droplets smoothly toward the beetle's mouth", "They absorb moisture directly through the beetle's skin", "They hold droplets in place until sunset", "They trap dry sand to weigh down the beetle"),
      q("What key lesson have engineers drawn from studying this beetle?", "Mixing water-attracting and repelling zones speeds release", "Smooth metal sheets capture more fog than textured surfaces", "Artificial collectors work only if heated from behind", "Large droplets evaporate faster than tiny droplets in desert air")
    ),
    // [24] Academic Talk #2 (Module 2 · 4 вопр.) — Self-Healing Roman Concrete
    talk(
      "Many modern concrete seawalls begin to crack and crumble within a few decades of saltwater exposure, whereas several ancient Roman harbors have stood intact for nearly two thousand years. For a long time, researchers credited this durability primarily to volcanic ash mixed into the mortar. Recently, however, closer chemical imaging revealed another crucial detail: tiny white chunks of lime scattered throughout Roman concrete. Earlier engineers assumed these lime fragments were just signs of sloppy mixing. Now scientists recognize them as deliberate results of mixing dry quicklime at very high temperatures. When a microscopic crack later forms in a Roman wall and rainwater or seawater seeps in, the water dissolves part of those trapped lime chunks. That calcium-rich solution flows into the crack and quickly recrystallizes, sealing the gap before it can widen. Understanding this self-healing chemistry has practical value today—not because modern builders want to copy Roman harbors exactly, but because longer-lasting concrete would reduce how often roads and bridges must be replaced, cutting cement production emissions.",
      q("What recent shift in understanding does the speaker describe?", "Lime chunks are now seen as useful, not accidental", "Volcanic ash is no longer believed to exist in Roman harbors", "Modern seawalls last longer than ancient Roman concrete structures", "Roman builders mixed concrete only during cold winter months"),
      q("How do the tiny lime chunks help repair a small crack?", "Water dissolves them and the resulting mineral fills the gap", "They expand when heated by sunlight to push walls back together", "They block all rainwater from ever touching the concrete", "They turn into volcanic ash after contact with saltwater"),
      q("What did earlier engineers mistakenly think about the lime fragments?", "That they came from careless or uneven mixing", "That they were decorative stones added for color", "That they had been deposited by ocean waves later", "That they made concrete lighter for tall roofs"),
      q("Why is this discovery important for modern construction?", "Longer-lasting concrete could cut rebuilding emissions", "It allows builders to stop using water when mixing cement", "It eliminates the need to inspect bridges for cracks", "It proves ancient concrete was cheaper than steel")
    ),
    // [25] Academic Talk #3 (Module 2 · 4 вопр.) — Trade Markets and Regional Dialects
    talk(
      "Linguists often assume that mountains or rivers are the main boundaries separating regional dialects. Yet historical studies show that everyday trade patterns can shape speech just as strongly. Consider two farming villages situated only ten kilometers apart across flat terrain. If farmers from the western village routinely travel north to sell grain at one market town, while eastern villagers visit a different market to the south, the two communities may gradually develop noticeably different pronunciations and vocabulary. People spend hours negotiating prices, sharing news, and arranging marriages at their regular market, so linguistic habits flow along commercial routes rather than simple straight-line distance. Interestingly, the reverse also happens when new roads or railways connect previously separate markets. Speakers from different regions suddenly interact every week, and strongly local expressions tend to fade in favor of broader regional terms that everyone understands immediately. That is why dialect maps frequently mirror old trade networks long after the original markets themselves have disappeared.",
      q("What is the main point of the talk?", "Trade routes strongly shape regional dialects", "Mountain ranges prevent neighboring villages from ever trading", "Modern railways have completely eliminated regional accents", "Farmers generally speak more formally than market merchants"),
      q("Why might two nearby villages on flat ground develop different speech habits?", "Their residents regularly visit different market towns", "They grow completely different kinds of grain", "One village refuses to allow outside visitors", "They speak unrelated languages from the start"),
      q("What tends to happen when new transportation links connect previously separate markets?", "Local words give way to broader terms", "Each village invents more distinct local slang", "Travelers stop talking during market negotiations", "Old dialect maps become impossible to draw"),
      q("Why do dialect maps often resemble historical trade networks?", "Speech patterns persisted along routes where people interacted regularly", "Mapmakers copied old railway schedules directly onto language charts", "Trade towns required visitors to take formal language classes", "Markets were always built exactly on dialect borders")
    )
  );

  // ===================== WRITING (12 заданий: 10 BaS + 1 Email + 1 Discussion · 23 мин) =====================
  const sentence = (n, ctx, words, tags, distractor) => {
    const parts = words.split("|");
    const expected = parts.slice(1);
    return {
      id: id + "-bas-" + n,
      test: "Диагностический срез №2 (23.12)",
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
    sentence(1, "Is the science library open late tonight?", "Do you know|whether|the science library|closes|at nine tonight", ["косвенный вопрос"], "does close"),
    sentence(2, "Who created the posters for the music festival?", "They|were designed|by|two students|from the art department", ["пассив"], "have designed"),
    sentence(3, "Why didn't Daniel bring up the budget issue?", "He|avoided|mentioning|the cost|during|the first meeting", ["инфинитив/герундий"], "to mention"),
    sentence(4, "Will we still hold the picnic outdoors tomorrow?", "Provided that|the rain|stops|by noon,|we can eat|on the lawn", ["условное"], "will stop"),
    sentence(5, "Which lab technician helped fix the microscope?", "The technician|whose|office is|next to ours|fixed it|yesterday", ["относительное придаточное"], "who"),
    sentence(6, "Did you manage to catch Professor Patel after class?", "She|had already left|the building|by the time|I reached|the hallway", ["перфект"], "leaves"),
    sentence(7, "Why hasn't Leo replied to our group message yet?", "He|might have|forgotten|to check|his phone|after practice", ["модальный глагол"], "might have forget"),
    sentence(8, "You mentioned an engineering workshop tomorrow.", "Could you remind me|what time|the workshop|starts|tomorrow morning", ["косвенный вопрос"], "does the workshop start"),
    sentence(9, "Did either of the draft reports include the updated table?", "Neither of|the two reports|was ready|for review|this morning", ["согласование"], "were ready"),
    sentence(10, "How do you feel about joining the summer research program?", "I am really|looking forward|to attending|the first orientation|next week", ["инфинитив/герундий"], "to attend"),
  ];

  const form = {
    id,
    label: "Диагностический срез №2 · 23 декабря (отдельно R / L / W)",
    privateMock: true,
    sectionMock: true,
    audioDir: "audio/mock-23",
    reading,
    listening,
    bas,
    email: {
      id: id + "-email",
      to: "Campus Media Coordinator",
      subject: "Room conflict for Friday's film club screening",
      situation:
        "You reserved a lecture room along with a projector and speakers for your student film club screening this Friday evening. You just received an email saying that the room is now needed for a rescheduled departmental exam. You still want to hold the screening this week.",
      bullets: [
        "Explain why you are writing and refer to your Friday booking.",
        "Propose a specific alternative room or time and state what equipment you still need.",
        "Ask when they can confirm the updated reservation.",
      ],
      minutes: 7,
    },
    discussion: {
      id: id + "-discussion",
      question:
        "Your professor is teaching a class on public policy. Some cities are considering removing cash fare boxes from buses and trains so that riders pay only by bank card or smartphone. Should public transit systems stop accepting cash completely? Why or why not?",
      comments: [
        "Nadia: Yes. Cash slows down boarding at busy stops and costs transit agencies a lot of money to collect and count. Moving fully to cards and phones makes buses faster and more reliable for everyone.",
        "Tomas: I think cities should keep a cash option. Elderly riders, tourists, and people without bank accounts or smartphones still depend on public transit, and removing cash could unfairly exclude them.",
      ],
      minutes: 10,
    },
    lnr: {
      id: id + "-lnr",
      scenario: "You are helping orient new visitors at a university marine biology research center. Listen to the guide and repeat each sentence accurately.",
      lines: [
        "Welcome to the coastal research center.",
        "Please leave your backpacks beside the main desk.",
        "The observation deck overlooks the harbor on the second floor.",
        "Visitors are welcome to photograph the displays without using camera flash.",
        "The afternoon feeding demonstration begins at two thirty near the outdoor pool.",
        "Students who brought field notebooks may borrow waterproof clipboards from the storage cabinet.",
        "If anyone notices a leaking valve near the seawater tanks, please alert the laboratory technician right away.",
      ],
      speaker: { voice: "en-US-AriaNeural", name: "Dr. Claire Morgan", role: "Research Center Guide" },
    },
    ti: {
      id: id + "-ti",
      scenario: "An interviewer is conducting a short study on how people learn new practical skills outside the classroom.",
      questions: [
        "First, when you want to learn a completely new practical skill on your own, do you prefer following step-by-step video tutorials or experimenting through trial and error, and why?",
        "Many learners say that practicing a little every day works better than doing one long session on the weekend. Which schedule fits you better, and what helps you stay consistent?",
        "Think about a skill you picked up outside of school classes. What was the hardest part at the beginning, and how did you get past it?",
        "Finally, some people believe universities should give academic credit for practical skills students learn independently, while others think credit should only come from formal courses. What is your view, and why?",
      ],
      speaker: { voice: "en-US-ChristopherNeural", name: "Prof. Martin Hale", role: "Academic Interviewer" },
    },
  };
  form.lnr.audio = form.lnr.lines.map((_, i) => "audio/mock-23/r" + i + "-0.mp3");
  form.ti.audio = form.ti.questions.map((_, i) => "audio/mock-23/i" + i + "-0.mp3");

  window.ETS_SECTION_MOCKS = Array.isArray(window.ETS_SECTION_MOCKS) ? window.ETS_SECTION_MOCKS : [];
  window.ETS_SECTION_MOCKS.unshift(form);
  window.ETS_SECTION_MOCK = form;
  window.ETS_DATA.tests.unshift(form);
})();
