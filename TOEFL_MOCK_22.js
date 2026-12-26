/* Original assessment material. This form is reserved for the full mock. */
(() => {
  "use strict";
  const id = "neutral_20261222_a";
  let questionNumber = 0;
  // Нециклический сбалансированный выбор позиции ключа (+ случайная перестановка на попытку в TOEFL_LAB.html)
  const posPool = [3, 1, 2, 0, 0, 2, 1, 3, 2, 0, 3, 1, 1, 3, 0, 2, 0, 1, 3, 2, 2, 3, 1, 0, 1, 2, 0, 3, 3, 0, 2, 1, 0, 3, 1, 2, 2, 1, 3, 0, 1, 0, 2, 3, 3, 2, 0, 1, 0, 2, 3, 1, 3, 1, 0, 2, 2, 0, 1, 3, 1, 3, 2, 0, 0, 1, 2, 3];
  const q = (prompt, correct, ...distractors) => {
    const options = [correct, ...distractors];
    const n = questionNumber++;
    const answer = posPool[n % posPool.length] % options.length;
    options.splice(answer, 0, options.shift());
    return {prompt, options, answer};
  };
  const text = (passage, ...questions) => ({kind:passage.length>700?"Read an Academic Passage":"Read in Daily Life", passage, questions});
  const audio = (kind, script, ...questions) => ({kind, script:[script].flat(), questions});
  const cloze = source => {
    const questions = [];
    const legacy = [];
    const passage = source.replace(/\[([a-z]+):(\d+)\]/gi, (_, word, keep) => {
      legacy.push({word, keep:Number(keep)});
      return word;
    });
    const firstEnd = passage.indexOf(".") + 1;
    const tokens = [...passage.slice(firstEnd).matchAll(/[a-z]+/gi)];
    let end = 0;
    const fragments = [];
    for(const match of tokens.filter((_, i)=>i%2===0).slice(0,10)){
      const word = match[0];
      const keep = Math.floor(word.length/2);
      const offset = firstEnd + match.index;
      const prefix = word.slice(0,keep);
      fragments.push(passage.slice(end,offset), {prefix});
      questions.push({prompt:"Complete the word: " + prefix + "…", answer:word.slice(keep), word});
      end = offset + word.length;
    }
    fragments.push(passage.slice(end));
    return {kind:"Complete the Words", fragments, questions, legacy};
  };
  const reading = [
    cloze("Public gardens are often designed for people as well as plants. The main path may [appear:3] to take the most direct route, but gentle curves can make visitors slow down. Benches are [placed:3] near shade so that people can rest [during:3] the hottest hours. Some gardens also [provide:3] small signs that [identify:4] unfamiliar species. These choices can [encourage:4] visitors to pay [attention:4] to details they might [otherwise:4] miss. Over time, the layout can [influence:3] how a neighborhood uses the space."),
    cloze("For centuries, sailors needed a way to keep fresh water on long voyages. Wooden barrels were [common:3], but their contents could become [unsafe:3] if the barrels were poorly [sealed:3]. Some crews [collected:4] rain when weather conditions [allowed:3] them to do so. Others stopped at islands to [replace:3] supplies before [continuing:4] their journeys. Although modern ships use different [methods:3], careful planning remains [essential:3] because the demand for water is [constant:4]."),
    cloze("A museum label can [change:3] the way visitors interpret an object. Each short description may [mention:3] who made it and when, while a longer one can [explain:3] how it was used. Curators sometimes [include:3] several viewpoints when evidence is [limited:3]. The goal is to [offer:2] context without [overwhelming:4] visitors with details. Labels are often [revised:3] when new research [reveals:3] information that was [previously:4] unavailable."),
    text("NOTICE FROM THE GARDEN OFFICE\nTools may be borrowed from the shed on weekdays between 9 a.m. and 4 p.m. Bring your member card. Returns after 4 p.m. go in the covered rack outside the office. Please wipe soil from the tools before returning them.",
      q("What does a borrower need to bring?", "A member card", "A receipt", "A padlock", "A copy of the notice"),
      q("What is the rack for?", "Late tool drop-off", "Leaving cards for the office", "Collecting tools before nine", "Keeping spare soil dry")),
    text("FRIDAY CONCERT UPDATE\nThe performance will take place in the smaller hall because the main hall is being painted. The concert still begins at 7:30. Existing tickets remain valid. Seating in the smaller hall is unassigned, and doors open at 7:00.",
      q("What has changed?", "The concert room", "The opening time", "The date of the concert", "The ticket price"),
      q("Why might someone arrive at 7:00?", "To pick a better seat", "To exchange an old ticket", "To hear the start of the concert", "To see the main hall before it closes")),
    text("LENA: Can we meet at the bakery at five to plan our fundraiser?\nMALIK: They close at five on Thursdays. The community room is free from five fifteen. I can bring the draft budget.\nJUNE: I'll reserve the room. Lena, could you send us the list of volunteers before we meet?\nLENA: Sure. I'll send it right after my last class.",
      q("Where will the group probably meet?", "In the community room", "Inside the bakery", "In Lena's classroom", "At the market"),
      q("What will Malik bring?", "A draft budget", "The list of volunteers", "A room reservation form", "Supplies for the fundraiser"),
      q("What will Lena do before the meeting?", "Send a list to the group", "Reserve a meeting space", "Ask the bakery to stay open", "Collect money from volunteers")),
    text("SUBJECT: Book collection\nThank you for donating books to the neighborhood fair. Because space is limited, we can accept novels and children's books, but we already have enough travel guides. You may leave donations at the library desk through Tuesday. If a box is too heavy to carry, email us by Monday and a volunteer may be available to pick it up.",
      q("Which books are no longer needed?", "Travel guides", "Novels", "Children's books", "All used books"),
      q("When is the last day for leaving donations at the desk?", "Tuesday", "Sunday", "Monday", "Wednesday"),
      q("Who should contact the organizers by Monday?", "Donors needing lifting help", "People who want to purchase books", "Volunteers working at the desk", "Everyone who plans to donate")),
    text("In some coastal wetlands, sunlight can evaporate water from shallow pools faster than rain replaces it. As water leaves, dissolved salts remain, so the pools grow saltier. A plant that thrives at the pool's edge may struggle only a few meters away if the ground there is lower and remains wet for longer. Its roots are exposed to salt for a greater part of the day. Researchers once mapped such variation by collecting soil from a regular grid. The maps were useful, but sampling only at fixed points often missed very narrow changes. More recently, teams have combined field samples with photographs taken repeatedly from above. The images do not show salt directly. They help researchers identify differences in surface moisture and plant cover that can guide further sampling. A spring photograph alone can be misleading: after several weeks without rain, the same patch of ground may look quite different. For that reason, recent projects compare photographs from multiple seasons before drawing conclusions about the boundaries between plant communities.",
      q("What happens as water evaporates from a shallow pool?", "Salt becomes more concentrated", "The remaining water becomes colder", "New salt dissolves from nearby roots", "The soil loses all of its moisture"),
      q("Why might low-lying ground be difficult for a nearby species?", "Its roots may be exposed to salt for longer", "It is always drier than higher ground", "It gets more sunlight in the spring", "Its soil contains no useful minerals"),
      q("The word “variation” in the passage is closest in meaning to", "Differences", "Movement", "Growth", "Damage"),
      q("What is the role of the photographs?", "They help decide where to collect more samples", "They provide a direct measurement of salt", "They replace measurements taken on the ground", "They reveal the age of plants"),
      q("Why compare photographs from different seasons?", "A single image may reflect temporary conditions", "Different plants disappear permanently each season", "Older pictures are always more accurate", "Cameras cannot capture plants during dry weather")),
    text("Before the nineteenth century, many urban shops advertised their businesses with pictures displayed above their doors. A sign shaped like a key might identify a metalworker, while a painted animal might mark an inn. Such signs made shops easy to recognize even for people who could not read. As cities grew, however, signs acquired another role: they helped customers explain where a shop was. Someone could direct a visitor to a bakery two doors beyond a familiar sign. The introduction of numbered addresses made this task simpler, yet picture signs did not immediately disappear. Owners valued them because customers associated the images with particular services or locations.\n\nSurviving signs are now an important resource for historians, but interpreting them requires caution. [A] A shop sign may have been moved, repainted, or handed down when a business changed owners. [B] Historians therefore compare the objects with property records and old advertisements. [C] If the sources agree, they can draw more confident conclusions about what a sign once meant and where it was displayed. [D]",
      q("Why were picture signs useful to some customers?", "They recognized shops visually", "They showed the exact price of each service", "They listed every nearby street", "They explained how a product was made"),
      q("What additional function did signs acquire as cities grew?", "They served as reference points for directions", "They became a legal replacement for shop licenses", "They indicated each shop's opening hours", "They were used to number houses"),
      q("Why did owners keep some signs after addresses were introduced?", "Shoppers knew those signs well", "The city banned shops from removing signs", "Numbered addresses were understandable only to visitors", "Painted signs were cheaper than building repairs"),
      q("Why does the author mention that signs may have been repainted?", "To show why current looks can mislead", "To explain why the colors lasted for so long", "To show that historians prefer painted signs", "To suggest that signs were usually made from paper"),
      {prompt:"Where would the following sentence best fit in the passage?", sentence:"As a result, its current location or appearance may tell only part of its story.", options:["A","B","C","D"], answer:1}),
  ];
  const choices = [
    ["Do you happen to know when the next bus leaves?", "There's one in about ten minutes.", "The seats were comfortable.", "I left my jacket on it.", "It goes past the lake."],
    ["Would you mind keeping an eye on my bag?", "Of course. I'll be right here.", "It fits under the table.", "Mine is heavier.", "I bought it last week."],
    ["Has the guest speaker arrived yet?", "Not yet, but she's on her way.", "Her talk was very clear.", "I sent her a thank-you note.", "There were plenty of seats."],
    ["How did the soup turn out?", "Better than I expected, actually.", "We used the larger bowl.", "The groceries are downstairs.", "It's the second page of the menu."],
    ["I'm not sure this chair will fit through the doorway.", "We could try turning it sideways.", "The doorway was painted last year.", "That chair is usually available.", "I sat there yesterday."],
    ["Should I return the tickets to the box office?", "Yes, unless you'd rather exchange them.", "The play starts at eight.", "The ticket has my name on it.", "The office has been renovated."],
    ["Who was supposed to collect the keys?", "Nora offered to pick them up.", "They're made of brass.", "The door was already open.", "It closes automatically."],
    ["Could you remind me what I owe you?", "Just seven dollars for lunch.", "I owe her an apology.", "I paid at the counter.", "Breakfast is included."],
    ["I don't think I'll make it to the walk this morning.", "No worries. There's another one next week.", "The path is along the river.", "I walk to campus most days.", "The forecast changed last night."],
    ["Is this seat taken?", "No, go ahead.", "I brought two cushions.", "That row looks comfortable.", "The balcony is upstairs."],
    ["What made you choose the afternoon class?", "The morning one conflicts with my work.", "I taught that class last year.", "Class ended ten minutes ago.", "The classroom is on the third floor."],
    ["Can we put the boxes in the hall for now?", "Only if we leave room for people to pass.", "Those are the smallest ones.", "The hall has white walls.", "I brought the boxes yesterday."],
    ["Didn't you say the café was closed on Mondays?", "It used to be, but the hours changed.", "The coffee was too strong for me.", "I usually order tea there.", "Monday works for our group."],
    ["How long are you planning to stay?", "Until the last presentation is over.", "It takes an hour to get here.", "We stayed across the street.", "The presentation covered several topics."],
    ["Could we talk about this after the meeting?", "Sure. I'll wait by the entrance.", "Everyone enjoyed the meeting.", "That happened before I arrived.", "I filled out the attendance sheet."],
  ];
  const listening = choices.map(([script, ...answers]) => audio("Listen and Choose a Response", script, q("Choose the best response.", ...answers)));
  const conv = (lines, ...questions) => audio("Conversation", lines, ...questions);
  const ann = (script, ...questions) => audio("Announcement", script, ...questions);
  const talk = (script, ...questions) => audio("Academic Talk", script, ...questions);
  listening.push(
    conv(["I booked a study room for Friday afternoon, but one person in my group can only come at noon. Is there anything earlier?",
      "The large rooms are all booked at noon. There is a smaller one, but it holds only four people.",
      "We have six. Could we split into two groups?",
      "You could. But a large room usually opens at noon when the language club cancels. Leave your name and I can send a message by Thursday."],
      q("What does the student want to change?", "The time of a reservation", "The number of people in the class", "The end date of the semester", "The subject of a meeting"),
      q("Why is the smaller room unsuitable for the whole group?", "It cannot seat six people", "It closes at noon", "It has no study tables", "It is reserved for a language club"),
      q("What does the employee offer to do?", "Notify the student about a possible opening", "Cancel the club's booking at once", "Move the group into two rooms", "Provide the student's phone number to the club")),
    conv(["Our history assignment is due Friday, and the newspaper archive only lets me see the headings.",
      "Are you using the public site? The university library has a subscription with full articles.",
      "I tried my student login, but it says it needs a library account.",
      "Open the library website first and follow its link to the archive. If you go straight to the newspaper, your student login won't be recognized."],
      q("What does the student need?", "Full newspaper articles", "An extension from the professor", "Instructions for publishing an essay", "A copy of the course syllabus"),
      q("What is the student currently able to see?", "Article headlines", "Entire articles", "The archive for Friday only", "Only photographs"),
      q("How should the student reach the archive?", "Through the university library website", "By using the public newspaper homepage", "Through a classmate's account", "By filling out a form in person")),
    conv(["I saw that the walking club is visiting the northern trail on Sunday. I wanted to join, but I don't own hiking boots.",
      "Ordinary shoes should be fine if they have good grip. The path gets muddy around the bridge.",
      "Is the group leaving from the sports center?",
      "Usually, yes. This Sunday we're meeting at the east bus stop because the sports center lot is being resurfaced."],
      q("What is the student's initial concern?", "Whether special footwear is needed", "Whether the hike costs money", "Whether the trail is open on weekdays", "Whether the group accepts new members"),
      q("What difficulty might walkers encounter?", "Mud near the bridge", "Heavy traffic along the footpath", "A steep climb at the start", "A closed entrance to the trail"),
      q("Where should the student go on Sunday?", "The east bus stop", "The sports center entrance", "The northern parking lot", "The bridge over the stream")),
    conv(["My landlord asked which small changes would make the apartment easier to use. I'm thinking of asking for more kitchen shelves.",
      "Do you actually lack shelf space, or is it mostly hard to reach what you have?",
      "The top shelf is too high, but I hardly use the space under the counter.",
      "A sliding drawer down there might help more. You could see everything without pulling out the pots in front."],
      q("Why are the speakers discussing the apartment?", "The landlord invited suggestions", "The renter is planning to move", "The lease is about to expire", "Some kitchen shelves have broken"),
      q("What is inconvenient about the existing storage?", "The upper shelf is hard to reach", "The lower shelf is too narrow", "A drawer cannot be opened", "The pots are too large for any cupboard"),
      q("What change is suggested?", "Adding a drawer that slides out", "Raising the counter", "Moving the pots to another room", "Installing a taller cupboard")),
    ann("Here is a reminder from the music department. The last rehearsal will take place on Wednesday instead of Thursday. The rehearsal room is unchanged. Please arrive ten minutes early so the director can distribute new copies of the final piece.",
      q("What change is being announced?", "The rehearsal has moved to an earlier day", "The rehearsal will take place in another room", "The director has canceled the final piece", "The rehearsal will be ten minutes shorter"),
      q("Why should participants arrive early?", "To receive replacement music", "To collect concert tickets", "To practice in another room", "To meet the new director")),
    ann("Because of repairs to the main footbridge, the path along the west shore will close on Saturday morning. Walkers can still reach the picnic area from the eastern entrance. The bicycle rental shop at the west gate will remain open, but bicycles are not permitted on the temporary walking path.",
      q("How can walkers get to the picnic area on Saturday?", "From the eastern entrance", "Across the main bridge", "Through the rental shop", "By following the bicycle lane"),
      q("What does the speaker say about bicycles?", "They cannot be used on the temporary path", "They cannot be rented this Saturday", "They must be returned to the east gate", "They may be taken across the closed bridge")),
    ann("The community center is collecting winter coats next week. Please bring clean adult or children's coats to the front desk between Monday and Thursday. The center has enough hats and scarves. Volunteers who want to help sort the coats should come on Friday morning.",
      q("What items should donors bring?", "Clean coats", "Hats", "Scarves", "Blankets"),
      q("What happens on Friday?", "Volunteers sort the coats", "The desk begins accepting donations", "Children can exchange coats", "The center closes for the winter")),
    ann("The dining hall will offer a special menu tomorrow to mark the end of the spring term. Holders of regular meal plans need no extra ticket. Anyone paying separately should buy a ticket online by eight tonight. The doors will open at the usual time.",
      q("Who must buy a ticket?", "People paying separately", "All meal plan holders", "Anyone arriving after eight", "Only visitors from other campuses"),
      q("What stays the same tomorrow?", "When the doors open", "The selection of meals", "The online ticket deadline", "The reason for the event")),
    talk("Today we will look at how trees affect the temperature of city streets. Most people immediately think of shade, and shade is important: it reduces the amount of sunlight that reaches walls and pavement. But leaves can cool the air in another way. Trees take up water through their roots. Some of that water evaporates from the leaves, using heat from the surrounding air. The strength of this effect depends on weather conditions and on the supply of water. A thirsty tree may conserve water by closing tiny openings on its leaves, so less evaporative cooling occurs. It is therefore risky to assume that planting the same number of trees will produce identical results in two different neighborhoods. To find out where more trees are likely to help, researchers measure street temperatures at different times and compare them with soil conditions. A temperature taken at midday may mainly reflect shade, whereas an evening reading can show how much heat the street surface retained throughout the day.",
      q("What is the main purpose of the talk?", "To explain mechanisms of cooling by city trees", "To describe how roots damage pavement", "To compare parks with private gardens", "To explain why temperature records are seldom useful"),
      q("How does evaporation from leaves affect nearby air?", "It uses heat from the air", "It blocks evaporation from the soil", "It makes the roots absorb less heat", "It increases the amount of sunlight"),
      q("Why might a tree close openings on its leaves?", "To conserve water", "To create more shade", "To absorb heat from pavement", "To make its leaves larger"),
      q("Why are evening temperature readings useful?", "They can indicate how much heat surfaces retained", "They measure how much shade there is at noon", "They identify which species needs less water", "They show how quickly trees are growing")),
    talk("Suppose you work in a local archive and a visitor brings in an old family photograph. There is no date on the back. You might try to date it by studying the clothes, the photographer's name, or the kind of paper used. Each clue has limits. Clothes can remain in style for years, and a photographer may keep using cards printed with an old address. A better strategy is to combine several independent clues. Imagine that the photograph shows a shop whose sign mentions a proprietor. A directory tells you that the proprietor took over in eighteen ninety-two. That date gives you an earliest possibility. A different source, perhaps a street map marking the building as demolished in nineteen ten, can narrow the upper end of the range. Notice that neither source tells you the exact year. Instead, they give you boundaries. Archivists record that interval and explain which sources they used. That makes it easier to revise the estimate if new information appears.",
      q("What does the speaker mainly describe?", "How archivists estimate when a photograph was taken", "How antique photographs are restored", "How local shops selected photographers", "How family archives protect private records"),
      q("Why might the photographer's address be misleading?", "The photographer could reuse cards printed earlier", "Old addresses were never printed on cards", "A street map shows only new addresses", "Photographers often copied store signs"),
      q("What does the date when a proprietor took over establish?", "An earliest possible date for the photograph", "The date the photograph was donated", "The latest year the building stood", "The year the photographer retired"),
      q("Why record the sources alongside the estimate?", "To help later researchers revise it if needed", "To prevent the photograph from being copied", "To make the photograph easier to sell", "To show that the exact year is already known")),
    talk("When biologists count birds in a forest, hearing a bird can be as useful as seeing it. But the number of calls they hear is not always a good estimate of the number of birds. One individual may call repeatedly while other individuals remain silent. Researchers sometimes address this by making recordings at several points and comparing the times at which similar calls were detected. If the same call reaches two microphones a fraction of a second apart, the delay can help estimate where it originated. This approach is easiest in open areas where sound travels directly. In a forest, nearby surfaces may reflect a call, and the echo can make an automatic detector report an extra event. Field teams reduce the problem by checking a sample of recordings manually and by keeping microphones at consistent heights. These measures do not make the count exact. They do make it easier to compare surveys from the same location across different weeks.",
      q("What problem motivates the method described in the talk?", "One bird may be counted multiple times through its calls", "Recording equipment cannot detect high sounds", "Birds change their species during the year", "It is impossible to see any birds in a forest"),
      q("What can differences in arrival time help researchers estimate?", "Where a call came from", "How old a bird is", "How fast a bird is flying", "Which tree will attract birds next"),
      q("How can echoes affect an automatic detector?", "They can cause a false extra report", "They always block the original call", "They make microphone heights inconsistent", "They remove noise from the recording"),
      q("Why use the same microphone heights?", "To make surveys easier to compare", "To prevent birds from singing repeatedly", "To eliminate every echo", "To measure the exact number of trees")),
  );

  const sentence = (n, ctx, words, tags, distractor) => {
    const parts = words.split("|");
    const expected = parts.slice(1);
    return {
      id:id+"-bas-"+n, test:"Контрольный вариант", n, ctx,
      tpl:parts[0]+" "+expected.map(()=>"{1}").join(" ")+([2,7].includes(n) ? "?" : "."),
      chunks:distractor ? [...expected,distractor] : expected.slice(),
      sizes:expected.map(()=>1), expected:expected.map(chunk=>[chunk]), tags,
    };
  };
  const bas = [
    sentence(1,"Why are you bringing a second umbrella?","I'm bringing it|in case|one of|our guests|forgets|to bring|one",["условное"],"forget"),
    sentence(2,"Is the exhibition open on bank holidays?","Could you tell me|whether|the exhibition|opens|on bank holidays",["косвенный вопрос"],"does open"),
    sentence(3,"Who repaired the wooden bench?","It|was repaired|by|a volunteer|from the neighborhood",["пассив"],"has repaired"),
    sentence(4,"Why was the stop crowded this morning?","Several passengers|had been waiting|for nearly|an hour|when|the bus arrived",["прошедшее время"],"the bus arrives"),
    sentence(5,"How will the museum notify people whose entries are selected?","The winners|whose|work is selected|will receive|a letter|next week",["относительное придаточное"],"who"),
    sentence(6,"Are you going to buy another suitcase?","I would|rather borrow|one|than pay for|a new one",["герундий / инфинитив"],"rather borrowing"),
    sentence(7,"You said the painting is difficult to find.","Where in|the gallery|did|you say|the painting|was",["косвенный вопрос"],"did you said"),
    sentence(8,"Will the entrance be ready by noon?","It|should have been|cleared|by now|but a delivery|was delayed",["модальный глагол"],"should have be"),
    sentence(9,"How can we make the book exchange more convenient?","Unless|it rains,|we could|put a second table|just outside|the entrance",["условное"],"it will rain,"),
    sentence(10,"Why did the group choose the afternoon session?","None of|the morning times|was convenient|for anyone|in the group",["согласование"],"were convenience"),
  ];
  const form = {
    id, label:"Новый контрольный пробник · 22 декабря", privateMock:true,
    reading, listening, bas,
    email:{
      id:id+"-email", to:"The volunteer coordinator", subject:"A change to your shift",
      situation:"You signed up to help at a community book sale this Saturday. A change in your schedule means that you can no longer work during the morning. You would still like to take part.",
      bullets:["Explain why you are writing.", "Offer a specific alternative time and describe what you could do then.", "Ask how you should confirm the change."], minutes:7,
    },
    discussion:{
      id:id+"-discussion", question:"Your professor is teaching a class on city planning. Should cities close one street to cars each weekend to create space for public activities? Why or why not?",
      comments:["Amara: Yes. Many residents have nowhere nearby to meet, and a car-free street could offer space for small events or outdoor games.",
        "Rafael: I would keep streets open. Closing a road regularly could make deliveries harder for local shops, even if residents enjoy the events."], minutes:10,
    },
    lnr:{
      id:id+"-lnr", scenario:"You are helping at the information desk of a public art gallery. Listen to the coordinator and repeat each sentence.",
      lines:["The afternoon tour begins upstairs.","Leave the empty trays beside the information counter.",
        "The lift is just beyond the room with the blue curtains.",
        "Anyone with a group ticket can use the side entrance this morning.",
        "Please return borrowed umbrellas before the gallery closes at six.",
        "Visitors who arrive after the introduction may join the guide in the next room.",
        "If a guest asks about the artist's early paintings, hand them the leaflet with the yellow border."],
    },
    ti:{
      id:id+"-ti", scenario:"An interviewer is studying how people spend time in public parks.",
      questions:["When you visit a public park, what do you usually go there to do, and why?",
        "Some visitors prefer quiet corners, while others want spaces for group activities. Which kind of space would you use more often?",
        "Think of a public place you enjoy. What small change would make it better, and who would benefit?",
        "If a town could pay for either better paths in several parks or one new large park, which would you choose, and why?"],
     },
  };
  form.lnr.audio = form.lnr.lines.map((_,i)=>"audio/mock-22/r"+i+"-0.mp3");
  form.ti.audio = form.ti.questions.map((_,i)=>"audio/mock-22/i"+i+"-0.mp3");
  window.ETS_SURPRISE_MOCK = form;
  window.ETS_DATA.tests.unshift(form);
})();
