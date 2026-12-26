/* TOEFL_MOCK_27.js — Полностью свежий боевой пробник №3 (27 декабря 2026 · формат ETS TOEFL iBT 2026).
   Ноль пересечений с TOEFL_MOCK_22, TOEFL_MOCK_23, TOEFL_MEGA_BANK, V12, V13 и V14.
   Проверено по аудиту Codex (27.12):
   - нециклические сбалансированные позиции ключей (+ независимое перемешивание на попытку в рантайме);
   - сбалансированные длины вариантов (самый длинный вариант не выдаёт ключ) и конкурирующие дистракторы;
   - C-Test расширен до ~80–90 слов (ориентир ETS 70–100 слов);
   - все 49 аудио-скриптов сохранены 1-в-1 под озвученные MP3 в audio/mock-27/. */
(() => {
  "use strict";
  const id = "diag_20261227_c";
  let questionNumber = 0;
  // Нециклический сбалансированный выбор позиции ключа (без детерминированного цикла A/B/C/D)
  const posPool = [2, 0, 3, 1, 1, 3, 0, 2, 3, 1, 2, 0, 0, 2, 1, 3, 2, 3, 1, 0, 1, 0, 3, 2, 3, 2, 0, 1, 0, 1, 2, 3, 2, 1, 0, 3, 1, 2, 3, 0, 3, 0, 2, 1, 0, 3, 1, 2, 2, 0, 1, 3, 1, 3, 2, 0, 0, 2, 3, 1, 3, 1, 0, 2, 1, 0, 2, 3];
  const q = (prompt, correct, ...distractors) => {
    const options = [correct, ...distractors];
    const n = questionNumber++;
    let answer = posPool[n % posPool.length] % options.length;
    if (options.length !== 4) {
      let h = 2166136261 ^ n;
      for (let i = 0; i < prompt.length; i++) h = Math.imul(h ^ prompt.charCodeAt(i), 16777619);
      answer = (h >>> 0) % options.length;
    }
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

  /* Алгоритм Complete the Words: первое предложение целиком, далее 10 пропусков со 2-го слова второго предложения
     (через одно слово >= 2 букв), оставляем первую половину букв Math.floor(len / 2). */
  const cloze = (passage) => {
    const questions = [];
    const firstEnd = passage.indexOf(".") + 1;
    const tokens = [...passage.slice(firstEnd).matchAll(/[a-z]+/gi)];
    let end = 0;
    const fragments = [];
    const chosen = [];
    for (let i = 1; i < tokens.length && chosen.length < 10; i++) {
      if (i % 2 === 1 && tokens[i][0].length >= 2) {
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
        prefix,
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
    // [0] CTW #1 (Module 1, ~85 слов) — Community Tool Libraries
    cloze(
      "Many neighborhoods now run community tool libraries where residents borrow household equipment instead of buying it. Local members pay a modest annual fee to check out drills, ladders, and garden shears for several days at a time. Sharing rarely used equipment saves apartment storage space and prevents working tools from ending up in landfills. Trained volunteers inspect, clean, and repair returned items every weekend so the shared inventory remains reliable. Several city councils now provide small grants to help new branches open near public transit stations."
    ),
    // [1] CTW #2 (Module 1, ~86 слов) — Roadside Pollinator Strips
    cloze(
      "Highway departments across several regions have begun planting native wildflowers along grassy road shoulders. These narrow roadside strips provide steady food and shelter for bees and butterflies moving between fragmented meadow habitats. Because local wild grasses tolerate dry summer heat well, maintenance crews mow the borders far less often than ordinary park turf. Lower fuel spending and healthier insect populations have encouraged neighboring towns to adopt the same planting schedule. Ecologists monitor selected corridors each spring to measure how quickly rare bee species return."
    ),
    // [2] CTW #3 (Module 2, ~85 слов) — Early Mechanical Town Clocks
    cloze(
      "Before mechanical clocks appeared in medieval European squares, most residents measured daily hours by sunlight and church bells. Those early iron mechanisms were far too heavy for private homes, so city leaders mounted them high inside public stone towers. Local shopkeepers and craft guilds quickly adopted fixed opening schedules based on the regular hourly chimes. Over several decades, shared public timekeeping reshaped how urban markets coordinated wages, shipments, and evening curfews. Even today, historic clock towers remain central landmarks across many European towns."
    ),
    // [3] Daily Life #1 (Module 1 · 2 вопр.)
    text(
      "WINTER CAMPUS SHUTTLE UPDATE\nStarting Monday, January 11, the express shuttle between West Residence and the Science Quad will run every ten minutes from 7:30 a.m. until 11:00 a.m. Afternoon service remains every twenty minutes. Riders must show a valid student card when boarding after 8:00 p.m. Real-time arrival maps are available on the campus transit app.",
      q("What changes on January 11?", "Morning express shuttles will arrive more frequently", "Afternoon buses will switch to ten minutes", "The route will bypass West Residence", "Cards will be checked all morning"),
      q("When must passengers display a valid student card?", "When boarding any shuttle after 8:00 p.m.", "During the busy morning window from 7:30 to 11:00 a.m.", "Whenever afternoon service runs on the twenty-minute schedule", "When checking live arrival maps on the transit app")
    ),
    // [4] Daily Life #2 (Module 2 · 2 вопр.)
    text(
      "SUBJECT: Aquatics Center Pool Schedule\nPlease be aware that the main competition pool will close this Thursday from 1:00 p.m. to 4:00 p.m. for routine filter servicing. Lap swimmers may still use the smaller indoor training pool at no extra charge during those hours. Evening swim lessons at 5:30 p.m. will proceed as normally scheduled. Locker rooms will remain open all afternoon.",
      q("Why is the main pool closing for three hours on Thursday?", "Staff are performing scheduled filter maintenance", "Evening swim instructors need the lanes for group practice", "Maintenance crews are repairing the locker room plumbing", "The smaller indoor training pool is hosting a competition"),
      q("What option is available to lap swimmers between 1:00 and 4:00 p.m.?", "Using the smaller indoor training pool at no extra cost", "Joining the 5:30 p.m. evening lessons without registering", "Reserving lanes in the main pool once locker rooms open", "Requesting a temporary pass for the Friday morning session")
    ),
    // [5] Daily Life #3 (Module 1 · 3 вопр.)
    text(
      "ELENA: Are we still meeting at the city history museum at ten on Saturday for our seminar report?\nBEN: I just checked their website—they don't open until ten thirty on weekends. Should we push it to ten forty-five?\nPRIYA: That actually helps me. My bus gets downtown at ten twenty, so I can grab our free student passes at the ticket desk right before you arrive.\nELENA: Perfect. Don't forget your notebooks, since photography isn't allowed inside the old map room.",
      q("Why does Ben suggest moving the meeting to 10:45?", "The museum opens later on weekends than Elena thought", "Priya's bus will not arrive until 10:45", "Elena needs time to finish the report", "Student passes are only given after 10:30"),
      q("What does Priya plan to do before Elena and Ben arrive?", "Collect free student passes at the ticket desk", "Wait outside the old map room with her notebook", "Check the museum website for weekend tour hours", "Meet Ben at the downtown bus stop at ten twenty"),
      q("Why does Elena remind everyone to bring notebooks?", "Taking photos is prohibited inside the old map room", "The museum charges extra for photo passes", "Ben wants to compare notes before entering", "Staff check seminar outlines at the door")
    ),
    // [6] Daily Life #4 (Module 2 · 3 вопр.)
    text(
      "STUDENT ART SUPPLY SWAP\nHave leftover sketchbooks, unused brushes, or extra acrylic tubes from last semester? Bring them to Room 114 in the Design Annex this Friday between noon and 4:00 p.m. For each usable item you drop off, you will receive a voucher to pick a different supply from the tables. Students who have nothing to donate may still browse and take up to two free items after 3:00 p.m. Opened spray paints and glass jars of solvent cannot be accepted for safety reasons.",
      q("How do students receive a voucher at the swap?", "By dropping off a usable art supply at the tables", "By arriving in Room 114 before noon to help sort", "By browsing the leftover supplies after three o'clock", "By showing proof of enrollment in a Design Annex course"),
      q("What is allowed beginning at 3:00 p.m.?", "Students without donations may take up to two items", "Donors may trade unused vouchers for new sketchbooks", "Staff begin accepting opened spray cans for disposal", "Students may drop off extra acrylic tubes for Monday"),
      q("Which items will staff refuse to accept for safety reasons?", "Opened spray paints and glass jars of solvent", "Used sketchbooks with several missing pages", "Extra acrylic tubes left over from last semester", "Unused brushes brought without original packaging")
    ),
    // [7] Academic Passage #1 (Module 1 · 5 вопр.) — Cool Roofs and Urban Heat Islands
    text(
      "Large cities routinely record temperatures several degrees warmer than nearby rural farmland, a phenomenon known as the urban heat island effect. Dark asphalt streets and conventional black roofs absorb a high percentage of incoming solar radiation throughout the afternoon and release that stored heat slowly after sunset. As a result, buildings require heavier air-conditioning use during summer waves, which raises peak electricity demand and adds waste heat back into the surrounding air.\n\nOne straightforward countermeasure is the installation of cool roofs coated with highly reflective white or light-colored pigments. Rather than soaking up sunlight, a reflective surface bounces a large share of solar energy back into the atmosphere, keeping roof temperatures up to twenty-five degrees Celsius cooler on bright days. Field studies in warm cities show that cool roofs can trim summer cooling bills by ten to twenty percent on single-story buildings such as warehouses and schools. Still, urban planners emphasize that cool roofs are not a universal cure. In regions with long, freezing winters, reflecting sunlight in January can slightly increase heating needs, and airborne dust gradually dims white coatings unless roofs are periodically washed. Even so, when matched to local climate, reflective roofs remain one of the least expensive ways to moderate urban heat.",
      q("What is the main purpose of the first paragraph?", "To explain how urban surfaces and cooling use amplify city heat", "To explain why evening cooling happens faster in cities", "To compare electricity bills on farms and schools", "To describe how white pigments protect dark roads"),
      q("How does a cool roof lower heat buildup in a building?", "By reflecting a large share of incoming solar energy", "By releasing stored afternoon radiation slowly after sunset", "By filtering airborne dust before sunlight reaches the ceiling", "By lowering electricity demand on nearby dark asphalt streets"),
      q("According to the passage, which buildings show clear summer energy savings?", "Single-story buildings such as schools and warehouses", "Multi-story apartment blocks in regions with freezing winters", "Industrial buildings whose dark roofs are washed every summer", "Rural facilities surrounded by unshaded asphalt parking lots"),
      q("The word “trim” in the second paragraph is closest in meaning to", "Reduce", "Extend", "Monitor", "Balance"),
      q("Why do planners note that cool roofs are not ideal in every climate?", "They can slightly raise winter heating needs and dim from dust", "They cost far more than standard cooling systems", "They raise peak power demand on bright afternoons", "They keep roof temperatures too low for schools")
    ),
    // [8] Academic Passage #2 (Module 2 · 5 вопр. с insert-sentence) — Traditional Polynesian Wayfinding
    text(
      "Centuries before European ships carried magnetic compasses across the Pacific, Polynesian navigators routinely sailed double-hulled canoes across thousands of kilometers of open ocean to reach small, distant islands. Rather than relying on written charts or metal instruments, wayfinders memorized vast mental maps built from stars, seabirds, and subtle ocean motion. At night, they tracked stars rising and setting at fixed points along the horizon, switching smoothly to the next guide star as the sky rotated.\n\nDuring daylight or overcast weather, when stars vanished, skilled navigators relied heavily on reading ocean swells. [A] Unlike short, choppy waves kicked up by a passing local breeze, deep ocean swells travel in steady, predictable directions created by distant weather systems. [B] When a swell strikes an island, part of its energy bends around the landmass or bounces back, producing distinct cross-patterns on the water. [C] By sitting quietly inside the hull and sensing how the canoe pitched and rolled, an experienced navigator could detect an island still lying well below the visible horizon. [D] Modern voyages using traditional canoes have confirmed that this body-based sensing system allows remarkably accurate landfall even without a single electronic device.",
      q("How did Polynesian navigators keep their course on clear nights?", "By tracking sequences of stars rising and setting on the horizon", "By comparing written star charts with the flight paths of seabirds", "By steering toward fixed magnetic points along the distant horizon", "By anchoring their double-hulled canoes until the sky rotated back"),
      q("How do deep ocean swells differ from ordinary surface waves?", "They come from distant weather systems rather than local breezes", "They appear mainly during clear nights when guide stars are visible", "They bend only around large continents rather than small islands", "They are shorter and choppier than waves produced by local winds"),
      q("How could a navigator detect an island before it appeared on the horizon?", "By feeling how bent and reflected swells moved the canoe", "By watching how local breezes changed direction near the landmass", "By listening for deep ocean swells striking the wooden double hull", "By measuring the exact distance between passing seabirds and stars"),
      q("Why does the author mention modern voyages in traditional canoes?", "To show that traditional wayfinding has been confirmed in practice", "To compare the speed of ancient canoes with European compass ships", "To explain why electronic navigation devices still rely on ocean swells", "To suggest that overcast weather makes modern landfall less accurate"),
      {
        prompt: "Where would the following sentence best fit in the passage?",
        sentence: "Navigators learned to distinguish as many as three or four separate swell patterns intersecting beneath the boat at the same time.",
        options: ["A", "B", "C", "D"],
        answer: 2,
      }
    ),
  ];

  // ===================== LISTENING (47 вопросов: 15 Choose + 4 Conv(12) + 4 Ann(8) + 3 Talk(12)) =====================
  // Скрипты 100% идентичны озвученным audio/mock-27/l*.mp3; длины и дистракторы сбалансированы.
  const choices = [
    ["Do you happen to know where the campus copy center moved?", "It's in the library basement right now.", "I print essays there on Fridays.", "Color copies cost more yesterday.", "It stayed open until nine."],
    ["Would you mind saving my seat while I refill my water bottle?", "Not at all—take your time.", "The fountain is down the hall.", "I brought my own bottle today.", "This lecture room fills up fast."],
    ["Did Professor Davis post the review sheet for Friday's test yet?", "Yes, it went up about an hour ago.", "Friday's test covers three chapters.", "I plan to review notes tonight.", "Office hours moved to Thursday."],
    ["I think I left my umbrella in the seminar room.", "I saw a blue one by the door.", "The rain should clear up soon.", "Our seminar wrapped up early.", "Maybe check if the doors lock right after class."],
    ["Should we split the research slides evenly before tonight's meeting?", "Good idea—I'll take the second half.", "Our talk lasts twelve minutes.", "We booked a lounge room.", "I already checked that the projector works fine."],
    ["Who's organizing the weekend hiking trip for the outdoor club?", "Liam is handling all sign-ups this term.", "The trail is six miles long.", "We visited that park in October.", "Boots are required on steep paths."],
    ["How was the guest lecture on urban architecture?", "Really engaging, especially the photo examples.", "It moved to the west auditorium.", "I took a design course last fall.", "The speaker flew in from Chicago."],
    ["Are you going to renew your locker rental for spring semester?", "Probably not—I mostly study at home.", "Mine is near the south stairs.", "Spring rentals cost fifteen dollars.", "I had to ask staff to reset my combination."],
    ["Could you double-check the math on this lab graph?", "Sure, give me a second.", "That curve shows cooling.", "We ran trial two Tuesday.", "All printed lab reports are due before five."],
    ["Didn't the cafeteria switch to winter hours this week?", "Right, dinner closes at seven thirty.", "The pasta bar had a long line.", "I usually grab lunch at noon.", "The side entrance next to the bookstore is open."],
    ["Why is the south entrance to the gym blocked off today?", "They're replacing the automatic sliding doors.", "The track is open on level two.", "Use your ID at the west door.", "Peak hours start right after four."],
    ["Is it too late to add my name to the tutoring schedule?", "No, there's an opening at four.", "Physics tutoring helped a lot.", "Desks moved to floor three.", "Each individual session lasts about thirty minutes."],
    ["What did you think of the acoustic concert last night?", "Loved the violin solo—super clear.", "Tickets sold out early.", "I practiced guitar today.", "The recital hall seats around three hundred people."],
    ["Could we shift our project check-in from Monday to Tuesday?", "Tuesday afternoon works fine for me.", "We finished the outline Friday.", "Our slides compare two routes.", "Monday mornings have been packed with labs lately."],
    ["Have you heard back about your summer internship application?", "Yes, I have an interview Thursday!", "My advisor checked my resume.", "Their office is by the station.", "Almost everyone in our sophomore seminar applied."],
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
      q("Why did the student come to the office?", "Her ID card stopped opening her residence hall", "Her card failed at dining", "She wants to pay for a new card", "She lost her Maple Hall mailbox key over the weekend"),
      q("What caused the problem with the card?", "Residence access failed to refresh after an update", "Her meal plan was disconnected", "The update deactivated both dining and dorm access", "The gray door reader had not been reset"),
      q("What must the student do within the next two hours?", "Tap her card on the reader near the mailbox", "Test her card at dining", "Pick up a replacement card once the system finishes updating", "Wait outside Maple Hall for staff")
    ),
    // [16] Conversation #2 (Module 1 · 3 вопр.) — Economics Paper Topic
    conv(
      [
        "Professor Rivera, I'm trying to narrow down my term paper topic for urban economics. I was thinking about writing on how online shopping affects retail stores worldwide.",
        "That's an interesting direction, but 'worldwide' is way too broad for an eight-page paper. You'd end up summarizing general headlines instead of analyzing real data.",
        "That makes sense. What if I focus specifically on independent bookstores in one city over the past five years?",
        "Much better. Even better—check the city business registry in the library database. Comparing store openings and closings in two neighborhoods with different transit access will give you a sharp, concrete argument.",
      ],
      q("What concern does Professor Rivera raise about the first idea?", "Its scope is too wide for an eight-page paper", "Recent headlines skip online retail", "The database lacks retail data", "Five years is too short a window"),
      q("How does the student suggest narrowing the topic?", "Focusing on independent bookstores in one city", "Comparing online retailers across two different countries", "Writing about transit access rather than retail businesses", "Summarizing five years of national retail headlines"),
      q("What source does the professor recommend using?", "The city business registry in the library database", "Published interviews with independent bookstore owners", "Transit ridership charts from the past eight years", "General economic headlines from local city newspapers")
    ),
    // [17] Conversation #3 (Module 2 · 3 вопр.) — Borrowing a Video Camera
    conv(
      [
        "Excuse me, I reserved a compact video camera for our documentary class this weekend, and I'm here to pick it up.",
        "Sure—what's your last name? Ah, I see your booking for the standard kit with a tripod. Did your instructor mention you'll need an external microphone if you're filming outdoors?",
        "We're actually shooting interviews in the city park tomorrow afternoon, so wind noise might be an issue.",
        "Then I'd definitely add one of our clip-on microphones. They're free with the camera reservation, and I'll throw in a foam windscreen too. Just bring everything back before noon on Monday.",
      ],
      q("Why does the staff member ask about outdoor filming?", "To see if the student needs an external microphone", "Cameras cannot leave campus overnight", "To confirm whether the tripod suits park interviews", "Because documentary instructors require a paid audio upgrade"),
      q("What extra items does the worker add to the reservation?", "A clip-on microphone and a foam windscreen", "A spare camera and heavy tripod", "An indoor mic and weekend extension", "A padded carrying case and a wind-resistant tripod stand"),
      q("When must the student return all of the equipment?", "Before noon on Monday", "By tomorrow afternoon after filming", "Friday after class", "By Monday evening when the office closes")
    ),
    // [18] Conversation #4 (Module 2 · 3 вопр.) — Peer Tutoring Program
    conv(
      [
        "Hi, I saw a poster saying the Learning Center is looking for student tutors in introductory physics next term. Is it too late to apply?",
        "Not at all—applications stay open until Friday. To qualify, you need at least a B-plus in the course and a brief recommendation note from your instructor.",
        "I got an A last semester, so I'll ask my professor after class today. How many hours a week do tutors usually work?",
        "Most new tutors take two two-hour drop-in blocks a week, and you can choose morning or evening slots once your class schedule is finalized. There's also one paid training workshop the week before classes start.",
      ],
      q("What are the two requirements to become a physics tutor?", "A B-plus or higher and an instructor's note", "An A grade and prior tutoring", "A finalized class schedule and a Friday interview", "Completion of the training workshop and two references"),
      q("How many hours per week do new tutors typically work?", "Four hours split into two blocks", "Two hours per week", "Five hours Monday to Friday", "Six hours once the introductory physics term begins"),
      q("What takes place the week before classes begin?", "New tutors attend a paid training workshop", "Students submit final forms", "Tutors pick morning shifts", "Professors send recommendation notes to the Learning Center")
    ),
    // [19] Announcement #1 (Module 1 · 2 вопр.) — Club Fair Moved Indoors
    ann(
      "Attention students planning to attend tomorrow's Spring Club Fair. Because heavy rain and gusty winds are forecast for the afternoon, all sixty club tables are moving from the Central Lawn into the Main Gymnasium. Hours remain eleven a.m. to three p.m., and club leaders may begin setting up displays at nine thirty through the north doors.",
      q("Why has the Spring Club Fair been relocated?", "Heavy rain and gusty winds are forecast tomorrow afternoon", "Sixty club tables could not fit on the Central Lawn", "The north doors of the hall are closed for repairs", "Morning setup was moved indoors to shorten hours"),
      q("When can club leaders begin setting up their displays?", "At nine thirty through the north doors", "At eleven a.m. when the gymnasium opens", "Right after the afternoon weather forecast arrives", "Starting at three p.m. inside the Main Gymnasium")
    ),
    // [20] Announcement #2 (Module 2 · 2 вопр.) — Finals Week Dining Hours
    ann(
      "Here is a schedule update from Campus Dining for final exam week. Beginning Sunday night, the North Commons café will stay open until midnight instead of closing at nine, offering hot soup, sandwiches, and coffee. Please note that the hot grill station will still close at eight thirty p.m. Regular hours will resume next Saturday morning.",
      q("What schedule change is Campus Dining making for exam week?", "Keeping North Commons café open until midnight nightly", "Extending hot grill service until nine", "Opening North Commons earlier Saturday", "Serving soup until eight thirty p.m."),
      q("Which food station will continue closing at eight thirty p.m.?", "The hot grill station", "The coffee and sandwich counter", "The entire North Commons café", "The evening hot soup station")
    ),
    // [21] Announcement #3 (Module 2 · 2 вопр.) — Bike Repair Station
    ann(
      "Cyclists on campus will be glad to hear that a new self-service bicycle repair stand has been installed beside the east entrance of the Main Library. The station includes an air pump, tire levers, and standard wrenches attached by steel cables, and it is free to use at any hour. If you notice a missing or damaged tool, scan the code on the post to alert Facilities.",
      q("Where is the new bicycle repair stand located?", "Beside the east entrance of the Main Library", "Inside the library lobby", "Outside Facilities near the steel racks", "Across from the west entrance of the campus library"),
      q("How should students report a missing or damaged tool?", "By scanning the code posted on the stand", "By calling the library desk", "By leaving the cable at Facilities", "By submitting a repair request during weekday library hours")
    ),
    // [22] Announcement #4 (Module 2 · 2 вопр.) — Academic Writing Workshops
    ann(
      "The University Writing Center is opening registration for three free workshops next week on organizing research papers and citing sources accurately. Each session lasts fifty minutes and is capped at twenty students so everyone gets individual feedback on a draft paragraph. Students must sign up online by Thursday afternoon, and bringing a laptop or printed draft is strongly recommended.",
      q("Why is each writing workshop capped at twenty students?", "So every participant gets individual draft feedback", "Because each session lasts only fifty minutes total", "So staff can check all three citation styles in class", "Because online registration closes on Thursday afternoon"),
      q("What are participants encouraged to bring with them?", "A laptop or a printed draft paragraph", "A completed bibliography of all cited sources", "Printed confirmation of their online Thursday signup", "Three separate outlines for upcoming research papers")
    ),
    // [23] Academic Talk #1 (Module 1 · 4 вопр.) — Autumn Leaf Drop and Nutrient Recycling
    talk(
      "In temperate forests, autumn leaves turn brilliant shades of yellow and red right before falling to the ground. Many people assume leaves simply die when the first cold night hits, yet the process is actually a carefully timed survival strategy. Broad, thin leaves are excellent solar panels in summer, but in winter they become a serious liability: freezing water inside delicate cells causes damage, and snow piling on leafy branches can snap heavy limbs. Long before deep frost arrives, deciduous trees detect shortening daylight hours and begin reclaiming valuable materials from their leaves. First, the tree breaks down green chlorophyll molecules to pull nitrogen and phosphorus back into its woody trunk and roots for storage until spring. As the green pigment fades, yellow and orange pigments that were hidden inside the leaf all summer finally become visible. At the same time, the tree grows a thin cork-like seal at the base of each leaf stem, gently cutting off the flow of water so the leaf detaches cleanly without leaving an open wound. By recycling nutrients ahead of winter, the tree enters spring ready to build a fresh canopy without wasting scarce soil minerals.",
      q("What is the main topic of the talk?", "How and why trees prepare to shed autumn leaves", "Why freezing water damages woody trunks in winter", "How deciduous trees absorb extra soil minerals in fall", "Why summer chlorophyll produces yellow and red pigments"),
      q("What cue primarily triggers trees to start this autumn process?", "Shortening hours of daylight", "The first night of freezing temperatures", "Heavy snow accumulating on leafy branches", "Lower levels of nitrogen in winter soil"),
      q("Why do yellow and orange colors become visible in fall?", "Fading green chlorophyll uncovers pigments already inside the leaf", "The tree pumps orange nutrients out of its roots", "Cork-like seals tint water inside the stem", "Cold nights turn chlorophyll into yellow cells"),
      q("What is the role of the thin cork-like seal at the leaf stem?", "It seals the branch so leaves detach cleanly", "It stores nitrogen until spring", "It blocks winter snow on limbs", "It pulls extra water upward before deep frost arrives")
    ),
    // [24] Academic Talk #2 (Module 2 · 4 вопр.) — Spaced vs. Blocked Practice in Learning
    talk(
      "Suppose you have three hours to practice a new skill—say, solving physics problems or learning vocabulary for an exam. Most learners instinctively choose blocked practice: spending all three hours on one topic in a single stretch until it feels smooth and effortless. Interestingly, cognitive psychology experiments consistently reveal a paradox here. During the study session itself, blocked practice creates faster immediate gains, which tricks learners into feeling highly confident. Yet a week later, students who used spaced practice—spreading those exact same three hours across several shorter sessions separated by sleep—remember dramatically more. Why does spacing feel harder while working better? Researchers explain it through retrieval effort. When you repeat the same item ten seconds after seeing it, the answer is still sitting in short-term working memory, so your brain barely has to work. When you return a day or two later, you have slightly forgotten the item, forcing your brain to reconstruct the memory pathway from scratch. That mild struggle signals the brain to strengthen the connection for long-term storage. In short, smooth performance during practice is often a misleading measure of lasting learning.",
      q("What paradox does the professor describe in the talk?", "Blocked practice feels easier now yet yields weaker recall later", "Spaced practice feels effortless yet takes more study hours", "Blocked practice works for physics yet fails on vocabulary", "Students recall more right after sleep than during reviews"),
      q("Why does blocked practice create an illusion of high confidence?", "Rapid repetition produces smooth gains during the session", "Short-term working memory strengthens pathways faster than sleep", "Three-hour sessions eliminate the need for retrieval effort later", "Learners test themselves more frequently during blocked study stretches"),
      q("According to researchers, why does returning after a delay help memory?", "Rebuilding a slightly faded memory forces stronger retrieval effort", "Sleep removes older items from working memory", "Shorter sessions keep answers active ten seconds", "Delays help students focus on one topic"),
      q("What conclusion does the speaker make at the end?", "Smooth practice performance does not guarantee lasting learning", "Learners should spend three hours on each topic before sleeping", "Working memory is more accurate than long-term recall on exams", "Mild struggle during review signals that a method is failing")
    ),
    // [25] Academic Talk #3 (Module 2 · 4 вопр.) — Ancient Salt Routes and Inland Cities
    talk(
      "When historians trace why certain inland towns grew wealthy in the ancient world, they often point to gold mines or fertile river valleys. Yet an ordinary everyday mineral—salt—shaped trade maps just as powerfully. Long before mechanical refrigeration existed, salt was indispensable for preserving meat, fish, and dairy through winter months and across long journeys. Because salt deposits occurred only in specific coastal flats, dried lake beds, or underground mines, regions without local sources depended completely on long-distance caravans and river barges. Towns positioned where salt trails crossed major rivers or mountain passes quickly became bustling commercial hubs. Local rulers collected customs fees from passing salt merchants, using that steady revenue to pave roads, build bridges, and maintain storage warehouses. Once travelers gathered regularly to exchange grain, wool, or pottery for salt, artisans and bankers settled in those same crossroads towns. Remarkably, several European and North African cities still carry names rooted in ancient words for salt, preserving the memory of a commodity that once rivaled precious metals in economic importance.",
      q("What is the main point of the talk?", "Salt trade drove the growth of many ancient inland cities", "Fertile river valleys produced more salt than flats", "Rulers taxed gold caravans to pay for warehouses", "Inland towns declined once dried lake beds emptied"),
      q("Why was salt so critical in the ancient economy?", "It preserved perishable foods through winter and travel", "It was traded exclusively for gold along mountain passes", "It could only be shipped safely by coastal river barges", "It kept stored grain and wool dry inside town warehouses"),
      q("How did crossroads towns benefit directly from salt caravans?", "They used customs fees to fund roads and warehouses", "They mined local salt directly beneath major river bridges", "They required passing merchants to trade only with bankers", "They replaced farming with caravan transport across the region"),
      q("Why does the speaker mention the names of several modern cities?", "As lasting proof of the historic salt trade's importance", "To show where ancient coastal salt flats remain active today", "To illustrate how bankers named new roads after precious metals", "To explain why European routes grew faster than African ones")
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
