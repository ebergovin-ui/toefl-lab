/* Original TOEFL-style drills for the December sprint. */
(() => {
  const bank = window.ETS_MEGA;
  if (!bank) return;

  const question = (q, options, ans, why) => ({q, options, ans, why});
  const recording = (id, title, script, questions, voice = "en-US") => ({
    id:"sprint-"+id, title, script, questions, voice
  });
  const cloze = (id, title, first, rest) => {
    let wordIndex = 0;
    let gaps = 0;
    const text = rest.replace(/[A-Za-z]+/g, word => {
      if (wordIndex++ % 2 !== 0 || word.length < 2 || gaps >= 10) return word;
      gaps++;
      const midpoint = Math.floor(word.length / 2);
      return word.slice(0, midpoint)+"{"+word.slice(midpoint)+"}";
    });
    return {id:"sprint-"+id,title,text:first+" "+text};
  };

  bank.reading.ctw.push(
    cloze("ctw-1","Community archives",
      "Local archives often rely on donations of personal documents.",
      "Families sometimes bring boxes containing letters, photographs, and notebooks that have been stored for decades. Each item can help explain how a neighborhood changed over time. Staff record who owned the material and when it was created. They also ask permission before making copies available online. This careful process means that a small collection can take several months to prepare for public use."),
    cloze("ctw-2","Shaded playgrounds",
      "The temperature of a playground depends partly on the materials used.",
      "Dark surfaces usually absorb more energy from sunlight than lighter surfaces do. This difference becomes important on clear summer afternoons, when children may touch equipment that has been exposed for several hours. Some councils install shade above the most frequently used areas. Others plant trees, which take longer to grow but can eventually protect a wider area and provide shelter for birds."),
    cloze("ctw-3","Shared kitchens",
      "Shared kitchens give small food businesses access to expensive equipment.",
      "Instead of buying ovens and refrigerators, owners reserve time in a space managed by another organization. This arrangement reduces the cost of trying a new product. It also requires careful scheduling, especially when several businesses need the same equipment before a holiday. Most kitchens ask users to clean their workstations and label all ingredients before the next group arrives."),
    cloze("ctw-4","River crossings",
      "Bridges can change how nearby communities develop.",
      "Before a permanent crossing is built, people may depend on ferries or long journeys by road. A new bridge can make it easier to reach schools, workplaces, and shops on the opposite bank. However, a crossing may also bring more traffic into streets that were once quiet. Local planners often compare these effects before choosing where the bridge should meet the existing road system."),
    cloze("ctw-5","Paper records",
      "Some organizations keep printed records alongside their digital files.",
      "Printed copies are useful when staff need access during a temporary loss of computer service. The disadvantage is that paper takes up space and can be difficult to update. To reduce confusion, some offices print only files that change infrequently. They mark every copy with a date so that employees know which version they are using when a question arises.")
  );

  bank.reading.ctw.push(
    cloze("ctw-6","Street names","Street names can contain clues to the history of a town.",
      "Early maps often named roads after activities carried out nearby. A street leading to a market might keep its name even after the market moved, while newer roads were sometimes named by local officials. This can make street names valuable evidence for historians. To understand what a name originally meant, researchers compare several maps and check whether the same spelling appeared in documents from the time."),
    cloze("ctw-7","Repair cafés","Some neighborhoods hold regular events where people can repair household items.",
      "Volunteers bring simple tools and show visitors how to look for common faults. The idea is to teach basic skills while keeping useful objects out of the rubbish. A broken lamp may require only a new switch, for example. Organizers still turn away items that cannot be repaired safely with the equipment available in a public hall."),
    cloze("ctw-8","Sound maps","Researchers can collect information about an area by recording its sounds.",
      "One project asked residents to record short audio clips during their evening walks. The results showed that some streets remained surprisingly quiet even near a busy road. Buildings and changes in elevation appeared to block much of the traffic noise. The team repeated the recordings in different weather to find out whether those quiet locations remained consistent throughout the year."),
    cloze("ctw-9","Museum furniture","Museums sometimes place simple seats near large paintings.",
      "Visitors who stop to rest may spend longer looking at a single work. This gives them time to notice details that are easy to miss while moving through a gallery. However, a seat placed too close to a narrow doorway can interrupt the flow of people. Designers therefore observe visitors before deciding how many seats to install and where to place them."),
    cloze("ctw-10","Urban heat islands","Large cities are often noticeably warmer at night than nearby rural areas.",
      "Concrete walls and asphalt roads absorb solar heat throughout the afternoon and release it slowly after sunset. Tall buildings can also block gentle breezes that would normally carry warm air away from narrow streets. Adding reflective rooftops and shaded tree corridors helps lower surface temperatures during summer heat waves."),
    cloze("ctw-11","Tidal turbines","Engineers have tested underwater turbines in narrow channels with strong coastal currents.",
      "Because ocean tides follow predictable astronomical cycles, tidal stations can estimate electricity output years in advance. Unlike wind turbines on land, submerged blades move slowly enough to avoid harming most passing fish. However, salt water gradually corrodes metal parts, which increases the cost of regular underwater maintenance."),
    cloze("ctw-12","Nocturnal pollinators","Many flowering plants depend on night-flying insects rather than daytime bees.",
      "Moths often locate pale blossoms by following strong fragrances that become noticeable only after dark. Artificial streetlights along rural highways can confuse these insects and draw them away from nearby meadows. Switching to shielded downward lamps reduces glare while keeping roads safe for evening drivers."),
    cloze("ctw-13","Ancient ink preservation","Conservators examine historic manuscripts carefully before displaying them under gallery lights.",
      "Certain iron-based inks slowly react with moisture in the air and weaken the surrounding paper fibers over centuries. Keeping display cases at stable humidity slows this chemical decay without altering the original writing. Specialists also rotate fragile pages every few months to limit cumulative exposure to light."),
    cloze("ctw-14","Mountain fog nets","Dry coastal villages sometimes harvest fresh drinking water directly from passing clouds.",
      "Tall mesh panels placed along windy ridges trap tiny droplets as humid marine air moves inland. The collected water trickles down into narrow gutters and flows through pipes into covered storage tanks. Although a single net yields modest amounts, an entire row of panels can supply a small school year-round."),
    cloze("ctw-15","Acoustic hall design","Concert halls rely on carefully angled surfaces to carry music cleanly to every listener.",
      "Wooden wall panels scatter high notes evenly across balconies instead of creating sharp echoes near the back row. Curved ceilings above the stage also reflect sound back toward the musicians so they can hear one another clearly. Before opening a new hall, engineers measure reflections using brief test tones in both empty and full rooms."),
    cloze("ctw-16","Coastal salt marshes","Tidal marshes protect low-lying towns during strong autumn storms.",
      "Dense marsh grasses slow incoming waves and trap loose sediment carried by high tides. Over many seasons, these accumulated layers gradually raise the wetland surface and cushion coastal neighborhoods from flooding. Restoring drained marshes is often less expensive than building concrete seawalls along the entire shoreline."),
    cloze("ctw-17","Seed vaults","Agricultural institutes store backup samples of crop seeds in cold underground chambers.",
      "Freezing dried grains at low temperatures keeps them viable for decades in case disease or drought destroys regional harvests. Staff periodically test small batches to confirm that the stored seeds still sprout reliably. Keeping duplicate collections in separate countries protects vital food varieties from local power failures."),
    cloze("ctw-18","Glacial rock flour","Mountain streams fed by melting glaciers often display a striking turquoise color.",
      "As heavy ice sheets slide across bedrock, they grind stone into fine mineral powder known as rock flour. These microscopic particles remain suspended in meltwater rather than sinking quickly to the riverbed. When sunlight strikes the cloudy stream, the suspended dust scatters blue and green wavelengths back to observers."),
    cloze("ctw-19","Transit signal priority","Several bus networks use wireless sensors to shorten delays at crowded intersections.",
      "When a bus running behind schedule approaches a traffic light, a small transmitter alerts the roadside controller. The system can hold a green signal for several extra seconds so the vehicle clears the crossing smoothly. Because priority activates only for late buses, side streets rarely experience noticeable congestion."),
    cloze("ctw-20","Rooftop rainwater tanks","Apartment buildings in arid climates increasingly collect rain from flat roofs for garden irrigation.",
      "First-flush diverters discard the initial dusty runoff before clean water enters shaded cisterns below ground. Using stored rain for courtyards and trees reduces summer demand on municipal drinking supplies. Simple mesh screens over the intake pipes keep leaves and insects out of the storage reservoir."),
    cloze("ctw-21","Geothermal greenhouses","Farmers in volcanic regions warm glass greenhouses using hot water pumped from underground wells.",
      "Circulating natural heat through floor pipes allows growers to raise tomatoes and peppers even during freezing winters. Compared with burning fossil fuels, geothermal heating keeps indoor temperatures steady at a much lower operating cost. Engineers monitor water pressure carefully to ensure that the underground reservoir refills naturally."),
    cloze("ctw-22","Bridge wind dampers","Long suspension bridges must remain steady when strong gusts sweep across open valleys.",
      "Deck edges are shaped like smooth airplane wings so wind flows cleanly past rather than lifting the roadway. Inside the steel towers, heavy pendulums swing in the opposite direction to absorb unwanted vibration. Sensors attached to the cables send continuous measurements to engineers during severe coastal storms."),
    cloze("ctw-23","Library climate control","University rare-book rooms maintain cooler temperatures than ordinary study halls.",
      "Excess heat accelerates paper yellowing and causes leather bindings to become brittle over time. Rather than cooling an entire library equally, engineers isolate special collections behind sealed glass doors. Readers who request fragile volumes wait briefly while items adjust gradually to normal room humidity."),
    cloze("ctw-24","Protected bike lanes","Cities often separate cyclists from fast traffic using low curbs or parked cars.",
      "Physical barriers encourage cautious riders, including children and older adults, to choose bicycles for short daily errands. Painted lines alone rarely prevent delivery vans from stopping inside the cycling space during rush hour. Clear markings at intersections also help turning drivers notice approaching riders well in advance."),
    cloze("ctw-25","Desert stone terraces","Ancient farmers in rocky hills built low stone walls across narrow seasonal channels.",
      "Whenever rare rainstorms swept down the slopes, the stacked stones slowed the rushing water and trapped fertile soil behind them. Moisture soaked deep into the level ground instead of evaporating quickly on exposed rock. Many of these simple terraces still support hardy olive and fig trees hundreds of years later."),
    cloze("ctw-26","Spaced memory practice","Cognitive scientists have repeatedly compared last-minute cramming with spaced study sessions.",
      "Although intensive review before a test can feel productive, much of the stored information fades within several days. By contrast, spreading shorter sessions across weeks forces the brain to retrieve facts just as they begin to weaken. Because each successful recall strengthens neural pathways, students retain complex ideas much more reliably."),
    cloze("ctw-27","Pricing psychology","Economists often study how subtle changes in menu labels influence customer decisions.",
      "When restaurants list three size options instead of two, many shoppers automatically avoid the cheapest choice and select the middle price. Unlike simple discounts, adding a costly premium item shifts what buyers perceive as reasonable. Retailers therefore test display layouts carefully before launching seasonal campaigns across regional stores."),
    cloze("ctw-28","Coral reef recovery","Marine biologists closely monitor damaged reefs after unusually warm ocean summers.",
      "When sea temperatures rise sharply, stressed corals expel the microscopic algae that normally supply their energy and color. Although prolonged heat can kill entire colonies, cooler currents allow surviving patches to recover gradually over several years. Protecting nearby fish populations also prevents fast-growing seaweed from crowding out young coral larvae."),
    cloze("ctw-29","Ancient salt trade","Archaeologists have traced early desert caravan routes by analyzing mineral traces on pottery.",
      "Because salt was essential for preserving meat and fish in warm climates, inland towns traded grain and woven cloth for coastal blocks. Along these long journeys, oasis settlements grew into busy markets with shared warehouses and wells. Written tax records confirm that merchants maintained consistent seasonal schedules for centuries."),
    cloze("ctw-30","Exoplanet atmospheres","Astronomers analyze starlight passing through distant planetary atmospheres to identify chemical gases.",
      "As a planet crosses directly in front of its host star, distinct molecules absorb narrow wavelengths of light. By comparing these dark spectral bands with laboratory measurements, researchers can detect water vapor, methane, or carbon dioxide. However, thick cloud layers often block deeper signals and limit what space telescopes can observe."),
    cloze("ctw-31","Hybrid work offices","Sociologists examining remote employment have noticed major shifts in how companies design offices.",
      "Because many employees now handle quiet individual writing tasks at home, traditional rows of closed desks often remain empty. Instead, managers convert floor space into shared meeting rooms where teams gather two or three days per week. Surveys indicate that clear core hours reduce scheduling frustration across different departments."),
    cloze("ctw-32","Bilingual attention","Linguists studying bilingual adults have explored how managing two languages shapes daily focus.",
      "Whenever fluent speakers hold a conversation, both vocabulary systems remain active in the mind at the same time. To prevent accidental mixing, the brain continuously suppresses the unused language while selecting words from the target one. Several studies suggest that this constant practice improves flexibility when switching rapidly between competing tasks."),
    cloze("ctw-33","Circadian light cycles","Medical researchers emphasize that exposure to bright morning sunlight regulates human sleep schedules.",
      "Specialized cells in the eye detect blue light early in the day and signal the brain to lower melatonin levels. Conversely, staring at bright screens late at night delays this natural rhythm and reduces deep restorative sleep. Simple habits such as dimming household lamps an hour before bed can substantially improve morning alertness."),
    cloze("ctw-34","Volcanic farmland","Geologists note that communities frequently settle near dormant volcanoes despite obvious natural hazards.",
      "Over thousands of years, weathered volcanic ash breaks down into porous soil rich in potassium, phosphorus, and trace minerals. Because this fertile earth holds moisture well while draining excess rain, local farmers achieve abundant crop yields. Careful monitoring networks now help authorities issue early warnings whenever underground seismic activity increases."),
    cloze("ctw-35","Grid battery storage","Energy planners are installing large battery banks to balance electricity from wind and solar farms.",
      "Because sunlight peaks around midday while household demand climbs after sunset, power grids often waste surplus afternoon generation. Storing extra energy in modular batteries allows utilities to release steady power during evening peaks without starting gas plants. Falling manufacturing costs have made utility storage a practical option for coastal cities.")
  );

  bank.reading.academic.push(
    {id:"sprint-academic-1",title:"How paperback libraries travelled",text:
      "Some rural libraries began by lending crates of books to shops and post offices. Instead of building a library in every village, a central organization delivered a small selection of books to each location. Residents could borrow a volume during an ordinary shopping trip. A delivery driver returned every few weeks to collect the old crate and leave a different one. Each village therefore gained access to many more titles than could fit on one shelf. The system had a practical weakness. Drivers often followed the same route and exchanged crates according to a fixed timetable. If a book arrived in a village after the school term ended, it might sit unused until the driver returned. Several libraries addressed this problem by asking local volunteers to request themes before deliveries. The requests helped central librarians plan the contents of each crate. The change preserved the low cost of the original system while making the selection more relevant to readers.",
      questions:[
        question("What was the main advantage of exchanging crates?",["A larger selection was available over time","Each village could keep all its books","Drivers could make fewer visits","Books no longer needed to be catalogued"],0,"Rotation increased the number of titles available without increasing the shelf space."),
        question("Why might a book sit unused?",["It could be too large for the crate","It could be expensive to borrow","It could arrive when local readers did not need it","It could be sold by a shopkeeper"],2,"One example is a book arriving after the school term."),
        question("The word “relevant” is closest in meaning to",["Recent","Related to readers’ needs","Expensive","Easy to carry"],1,"The selection better matched the themes local people wanted."),
        question("What did the volunteers change?",["The route between villages","The price of borrowing a book","The information used to select books","The number of crates a driver could carry"],2,"Volunteers supplied requests before the books were chosen."),
        question("What does the final sentence suggest?",["Popular books required expensive new shelves","The solution improved usefulness without a large new expense","The central library abandoned deliveries","Every village began buying books"],1,"The change preserved the system’s low cost.")
      ]},
    {id:"sprint-academic-2",title:"Why market roofs extend beyond the stalls",text:
      "Many outdoor markets have roofs that extend well beyond the edges of their stalls. At first, the extra space might seem wasteful. The visible purpose of a roof is to cover goods, and the roof could do that without reaching into the walkway. However, shoppers are also affected by heat and rain. An extended roof allows them to inspect goods while standing in a comfortable place. This matters particularly at stalls where a sale takes longer, such as a stall that sells fabric by the metre. Roof design can also influence how visitors move through a market. An uninterrupted strip of shade may encourage people to walk along one row before they turn into another. Yet shade alone does not explain all such patterns. Stall size, entrances, and the locations of popular sellers also influence the route visitors take. To learn the effect of roof design specifically, researchers compared several similar walkways before and after one of the roofs was extended.",
      questions:[
        question("What benefit of extended roofs does the author emphasize first?",["Goods can be stacked higher","Shoppers can examine goods under cover","More stalls can fit in the market","Fabric sellers can work without waiting"],1,"The shopper’s standing area is the first additional benefit."),
        question("Why does the author mention fabric sold by the metre?",["To describe weather damage to a product","To illustrate a sale that may take extra time","To explain a standard unit of measure","To identify the main business at markets"],1,"The fabric stall is an example of a longer transaction."),
        question("The word “uninterrupted” is closest in meaning to",["Temporary","Crowded","Continuous","Unusually wide"],2,"The strip continues along the row without breaks."),
        question("What affects the route visitors take besides shade?",["The colour of the roof","The construction material of the stalls","The weather forecast for the following day","The location of popular sellers"],3,"Popular sellers influence routes along with entrances and stall size."),
        question("Why compare similar walkways before and after a change?",["To isolate one design factor","To determine which market sells the most fabric","To replace observations of visitor routes","To measure the total area of the market"],0,"The comparison looks for effects linked to extending a roof.")
      ]},
    {id:"sprint-academic-3",title:"The age of a city tree",text:
      "The diameter of a tree often provides a rough clue to its age. In the same location, a wide trunk generally belongs to an older tree than a narrow trunk of the same species. But trees in different places can grow at very different rates. A young tree with abundant water and little competition may grow faster than a much older tree planted beside a paved street. For this reason, a simple measurement cannot always tell city officials when a tree was planted. Researchers can sometimes obtain better estimates by examining historic photographs. A single photograph can establish that a tree already existed at a particular date. A series of photographs can be more informative. If an earlier image shows an empty planting site and a later image shows a small tree, the planting probably occurred between the two dates. The method still requires care, since an object similar in appearance could be a different tree planted in the same place after the original was removed.",
      questions:[
        question("What main problem is discussed?",["Why cities pave areas near trees","How trunk size can give a misleading age estimate","Why some photographs show only wide trees","How to decide which species grows in a city"],1,"The passage explains the limits of trunk size and offers another source."),
        question("Why can a young tree have a wider trunk than an older one?",["It may have had more favorable growing conditions","It is necessarily a different species","Its trunk contains more rings","It was photographed in a different season"],0,"Water and competition can change growth rates."),
        question("What does one dated photograph showing a tree establish?",["The exact planting date","The species’ average rate of growth","That the tree existed by that date","That the tree never grew taller"],2,"The photo is evidence of presence on a particular date."),
        question("Why is the final warning important?",["Older photographs are always hard to date","Two different trees might occupy that spot over time","Different cities use different planting methods","The trees must have different species"],1,"The last sentence warns about replacement at the same site."),
        question("Which second source is most directly useful for narrowing down the planting date?",["A list of common urban species","The width of a tree in another city","A photograph showing the empty site at an earlier date","An undated drawing of the planting site"],2,"The empty site and later visible tree bound the likely date.")
      ]}
  );

  const repeat = (id, src, scenario, lines) => ({
    id:"sprint-"+id, src, scenario, lines, official:false,
    speaker:{voice:"en-US-AriaNeural",name:"Campus staff",role:src,accent:"US"}
  });
  bank.speaking_lnr.push(
    repeat("repeat-1","Community greenhouse","You are helping at a community greenhouse. Listen to the coordinator and repeat each sentence.",[
      "The greenhouse opens at nine.",
      "Put the empty pots near the sink.",
      "Please water the seedlings on the middle shelf.",
      "You can borrow a pair of gloves from the front desk.",
      "Leave the wooden crates outside until the delivery driver arrives.",
      "The plants that need extra shade are marked with a blue label.",
      "If you are unsure how much water to use, check the instructions posted beside the door."
    ]),
    repeat("repeat-2","City Wildlife Zoo Guide","You are learning to guide new visitors through the city zoo. Listen to the supervisor and repeat each sentence.",[
      "The zoo opens at nine.",
      "Please stay behind the wooden fences.",
      "Giraffes and rhinos live along the left path.",
      "No outside snacks or drinks are allowed near the enclosures.",
      "Bears, lions, and gray wolves can be seen across the bridge.",
      "Children registered for summer camp should meet beside the tent before ten.",
      "If you need a printed park map or lost item help, visit the information booth near the gate."
    ]),
    repeat("repeat-3","Campus Botanical Park Tour","You are helping welcome guests to the campus botanical garden. Listen to the guide and repeat each sentence.",[
      "The garden gate opens early.",
      "Notice boards are posted by the entrance.",
      "Please leave empty flower pots beside the sink.",
      "Young seedlings are arranged neatly on the wooden shelving rack.",
      "You can pick up free maps and gardening gloves at the desk.",
      "Wooden supply crates along the stone walkway will be collected later this afternoon.",
      "Visitors looking for a quiet rest may sit on the benches surrounding the central stone fountain."
    ]),
    repeat("repeat-4","City Art Museum Guided Tour","You are training as a volunteer at the city art museum. Listen to the guide and repeat each sentence.",[
      "The museum closes at six.",
      "Large backpacks must be stored in lockers.",
      "Guided tours in English start every hour downstairs.",
      "Visitors may take photographs without flash in the main gallery.",
      "The special sculpture exhibition on the second floor requires a separate ticket.",
      "Please remind guests not to touch the wooden frames or lean against display cases.",
      "If anyone needs an audio guide in another language, direct them to the desk near the north entrance."
    ]),
    repeat("repeat-5","Campus Dorm Check-In","You are helping new students check in at campus housing. Listen to the coordinator and repeat each sentence.",[
      "Welcome to the residence hall.",
      "Please show your student identification card first.",
      "Your room key also unlocks the laundry room downstairs.",
      "Students who need a parking permit should visit the housing office.",
      "Do not leave bicycles in the hallway because they block the fire exit.",
      "Maintenance requests for broken lamps or heaters can be submitted online at any time.",
      "If you lose your electronic key card after nine o'clock, contact the resident advisor on duty immediately."
    ]),
    repeat("repeat-6","Botanical Garden Orientation","You are assisting visitors at a university botanical garden. Listen to the staff member and repeat each sentence.",[
      "The glasshouse opens at nine.",
      "Please stay on the marked stone paths.",
      "Free maps of the garden are beside the gate.",
      "The tropical plants inside the main dome require very high humidity.",
      "School groups should gather near the central fountain ten minutes before their tour.",
      "Visitors are welcome to sit on the benches, though picnics are allowed only on the lawn.",
      "If you want to attend the afternoon lecture on desert plants, sign up at the reception desk before noon."
    ]),
    repeat("repeat-7","University Science Exhibit","You are helping visitors at a university science exhibit. Listen to the supervisor and repeat each sentence.",[
      "The planetarium show starts soon.",
      "Please silence your mobile phone before entering.",
      "Interactive displays on the right are safe to touch.",
      "The astronomy workshop will be held in room two twelve today.",
      "Students with valid campus badges receive a discount at the science bookstore.",
      "Because seating inside the dome is limited, visitors should arrive at least fifteen minutes early.",
      "If one of the touchscreens stops responding during the demonstration, notify the technician standing near the exit."
    ]),
    repeat("repeat-8","Campus Shuttle & Parking","You are working at the campus transit office. Listen to the dispatcher and repeat each sentence.",[
      "The shuttle runs every ten minutes.",
      "Bus passes are renewed at this counter.",
      "The evening route stops directly outside the science library.",
      "Passengers carrying heavy boxes should board through the wide middle doors.",
      "Temporary visitor parking permits are valid only in the west garage until Friday.",
      "Because of road construction on Oak Avenue, the morning shuttle will depart five minutes earlier.",
      "If you leave an umbrella or notebook on the bus, check the lost items shelf behind the main desk."
    ]),
    repeat("repeat-9","Campus Dining Hall","You are training as a student host at the university dining hall. Listen to the manager and repeat each sentence.",[
      "Hot breakfast ends at ten.",
      "Please return your tray to the conveyor.",
      "Vegetarian meals are prepared at the middle station.",
      "Students with food allergies can check every ingredient list online.",
      "Reusable coffee cups earn a small discount at the espresso counter daily.",
      "During busy lunch hours, extra seating is open on the covered outdoor patio upstairs.",
      "If you would like to add dining dollars to your meal plan, visit the cashier desk near the exit."
    ]),
    repeat("repeat-10","Academic Advising Office","You are helping new freshmen check in at the advising center. Listen to the advisor and repeat each sentence.",[
      "Walk-in hours start at nine.",
      "Please sign in on the front tablet.",
      "Your assigned advisor is listed on your portal.",
      "Course drop forms must be signed before the Friday deadline.",
      "Students planning to switch majors should bring a draft four-year study schedule.",
      "Because registration week fills up quickly, book your thirty-minute advising appointment early next month.",
      "If you need permission to enroll in an advanced seminar without the prerequisite, email the department chair directly."
    ]),
    repeat("repeat-11","Student Computer Lab","You are orienting students in the campus computer lab. Listen to the coordinator and repeat each sentence.",[
      "Log in with your email.",
      "Headphones are required for all video clips.",
      "Color printing costs ten cents per single page.",
      "Please save your files before shutting down the desktop computer.",
      "Workstations in the back row have updated software for video and graphic editing.",
      "Never leave personal flash drives unattended when stepping away for a short coffee break.",
      "If a monitor goes blank or freezes during an assignment, note the station number and inform the assistant."
    ]),
    repeat("repeat-12","University Sports Stadium","You are volunteering as an usher at a campus stadium event. Listen to the supervisor and repeat each sentence.",[
      "Gate B opens at five.",
      "Student seating is located in Section Twelve.",
      "Large backpacks are not permitted inside the stadium.",
      "Refillable water bottles can be filled near the south entrance.",
      "First-aid staff are stationed directly behind the main scoreboard during every game.",
      "Because parking near the field fills early, fans are encouraged to take the free shuttle.",
      "In the event of heavy lightning, remain calm and wait for announcements inside the covered concrete concourse."
    ]),
    repeat("repeat-13","Art & Design Studio","You are assisting at the campus art and design studio. Listen to the coordinator and repeat each sentence.",[
      "Wash brushes before you leave.",
      "Cutting mats are stored under the counter.",
      "Spray paint may only be used outside today.",
      "Heavy clay bowls need three full days to dry completely.",
      "Students may reserve the photography lighting area for two hours each afternoon.",
      "Please label every unfinished sculpture clearly with your full name and course section number.",
      "Before locking the studio doors at ten o'clock, switch off the overhead lights and check every water tap."
    ])
  );

  // Реальные темы Take an Interview (TOEFL iBT 2026: Q1 личный опыт -> Q2 выбор -> Q3 мнение -> Q4 будущее/общество)
  const interview = (id, src, scenario, questions) => ({
    id: "sprint-" + id, src, scenario, questions, official: false,
    speaker: { voice: "en-US-GuyNeural", name: "TOEFL Interviewer", role: src, accent: "US" }
  });
  bank.speaking_ti = bank.speaking_ti || [];
  bank.speaking_ti.push(
    interview("ti-1", "Remote Work & Daily Schedule", "A researcher is interviewing you about daily schedules, commuting, and remote work.", [
      "Tell me about how you usually organize your mornings on a busy weekday. What part of your routine matters most?",
      "If you had a choice, would you prefer working or studying from home every day, or commuting to a shared building? Why?",
      "Some companies require all employees to return to the office five days a week. Do you think that is a good policy? Explain your view.",
      "How do you think flexible remote schedules will change the design of cities and neighborhoods over the next twenty years?"
    ]),
    interview("ti-2", "Smartphones, Reading & Focus", "An interviewer is asking you about digital habits, reading, and avoiding distractions.", [
      "Describe a piece of technology or an app that you use almost every day. How does it help you?",
      "When you read long articles or textbooks, do you prefer printed paper or a digital screen? Why?",
      "Do you think schools and universities should restrict smartphone use during classes, or let students manage their own focus?",
      "Looking ahead, do you think constant access to instant information makes people better learners or harms deep concentration?"
    ]),
    interview("ti-3", "Public Parks & Urban Transport", "A city planner is interviewing you about living in cities, parks, and transportation.", [
      "Describe a public place in your city, such as a park or square, where you like to spend time. What makes it enjoyable?",
      "For daily travel around a city, do you prefer public transportation or walking and cycling? Explain why.",
      "If a city has a limited budget, should it invest more money in expanding public transit or building new parks and green spaces?",
      "Why do you think reliable public infrastructure is becoming so important as more people move into large cities?"
    ]),
    interview("ti-4", "Learning Skills & Online Courses", "An education researcher is asking you about learning difficult skills and modern courses.", [
      "Tell me about a practical skill you learned outside of regular school classes. What helped you improve the most?",
      "When preparing for a major project or exam, do you prefer working independently or collaborating in a small team? Why?",
      "Should universities require every student to take a hands-on course in data analysis or programming, regardless of their major?",
      "In what ways do you think online courses and interactive AI tools will change traditional university classrooms in the future?"
    ]),
    interview("ti-5", "Tourism, Culture & Shopping Habits", "A journalist is interviewing you about travel, local culture, and how people shop today.", [
      "Tell me about a memorable trip or local place you visited recently. What stood out to you the most?",
      "When buying something important, do you prefer shopping online or visiting a physical store in person? Why?",
      "Some popular historic cities charge extra daily fees to tourists to reduce crowding. Do you agree with this approach?",
      "Overall, do you think international tourism helps preserve local traditions, or does it gradually make cities look too similar?"
    ])
  );

  bank.listening.talks.push(
    recording("talk-1", "The afternoon bakery study",
      "An economist wanted to know whether showing a bakery's daily closing time would reduce the amount of bread left over. In the first week, a sign said that bread was available while supplies lasted. In the second week, it also told customers the exact time at which unsold bread would be discounted. Customers bought more bread late in the day, but some customers who had previously bought bread at full price simply waited for the discount. So lower waste did not necessarily mean higher profit. To separate the effect of the sign from the effect of the discount itself, the researcher suggested a third week with the same discount but no sign. A comparison would only be fair if the bakery made roughly the same number of loaves each week.", [
        question("What was the economist initially trying to measure?",["Whether the discount could be larger","Whether information could reduce leftovers","Whether customers liked the bread","Whether production costs were rising"],1,"The opening sentence names the closing-time information and leftover bread."),
        question("What did some regular customers do in the second week?",["They stopped buying bread entirely","They ordered bread at another shop","They bought more bread in the morning","They waited to pay a lower price"],3,"Some of the people who previously paid full price waited for the discount."),
        question("Why is the third week proposed?",["To test the contribution of the sign","To give employees time to bake more","To shift customers to the morning","To compare two discount amounts"],0,"The price reduction stays the same while the sign is removed."),
        question("What should stay roughly the same across weeks?",["The number of returning customers","The amount of bread left unsold","The bakery's bread production","The time the first customer arrives"],2,"The final sentence specifies the number of loaves made.")
      ]),
    recording("talk-2", "Mapping a city's night sky",
      "A team studying light pollution asked volunteers to count how many stars they could see near their homes. Early results suggested that one neighborhood had a much darker sky than the rest of the city. But most observations from that neighborhood had been made in winter, when darkness fell before many household lights were switched on. Most of the other neighborhoods were sampled later in the evening. The researchers therefore repeated the survey at the same time after sunset, on clear nights without bright moonlight. The differences between neighborhoods became smaller, though they did not disappear. An advantage of involving volunteers was that the study covered many more locations than the team could have visited. The challenge was making the observations comparable.", [
        question("What made the early comparison difficult to interpret?",["The workers disagreed on the names of stars","The observations came from different cities","Neighborhoods had been sampled under different conditions","Some volunteers recorded the number of streetlights"],2,"The times and household-light conditions differed."),
        question("What changed in the second survey?",["People observed after a consistent interval from sunset","The researchers observed only in the brightest neighborhood","Volunteers counted only stars near the moon","Every volunteer used a telescope"],0,"The repeat survey fixed the time after sunset."),
        question("What happened to the observed differences?",["They became greater","They could no longer be measured","They moved to a different city","They became smaller but remained visible"],3,"The differences did not disappear after conditions were matched."),
        question("Why did the team involve volunteers?",["To test whether they could recognize planets","To cover more places","To collect notes on household energy bills","To compare winter with summer"],1,"The advantage given is geographic coverage.")
      ], "en-GB"),
    recording("talk-3", "An old train timetable",
      "A historian studying a small town found that a paper timetable listed six trains a day, yet many residents remembered using only one or two. The timetable gave the advertised schedule, but it did not show whether services were regularly cancelled. One possible source of evidence was ticket sales. Those records showed how many tickets were purchased, but tickets were sometimes valid for several days and did not identify the specific train taken. Letters of complaint offered a different clue. Several letters from the same month mentioned repeated cancellations of the first morning train. The historian treated that as evidence of a recurring problem while looking for maintenance records to determine how long it lasted.", [
        question("What contrast is introduced at the start of the talk?",["Ticket prices changed despite a promise","A printed schedule offered more services than people remembered using","Some trains ran to a different destination","Records gave two names for the same station"],1,"The published six services contrast with residents' use of one or two."),
        question("Why were ticket sales insufficient?",["Only staff members could buy tickets","The records covered a different town","They did not identify which service passengers used","The tickets listed the wrong departure station"],2,"A ticket could be valid on multiple days and was not tied to a specific train."),
        question("What did the letters suggest?",["One early service was cancelled repeatedly","The last evening service was overcrowded","Residents wanted cheaper tickets","A new platform had just opened"],0,"Several letters described the first morning train repeatedly being cancelled."),
        question("Why look at maintenance records next?",["To find who bought the tickets","To estimate how long cancellations lasted","To redesign the printed timetable","To learn how fast the trains travelled"],1,"The historian already had evidence of recurrence and wanted the duration.")
      ]),
    recording("talk-4", "Storing seeds for restoration",
      "When a restoration team collects seeds, it can be tempting to take most of them from the strongest plants. Those plants may produce many seeds, so collection is fast. However, the new population could inherit too little genetic variety if the seeds all come from a few individuals. One project addressed this by collecting a small amount from many plants and keeping samples from different sites in separate envelopes. Later, the researchers discovered that seeds from a hillside tolerated dry soil better in their greenhouse than seeds from the valley. Because the samples had been kept separate, they could trace the difference back to the collection sites. They still needed to test whether the greenhouse result held outdoors.", [
        question("What drawback of collecting mostly from strong plants is mentioned?",["The resulting population may have too little genetic variation","The seeds may all require more water","The collectors may damage the envelopes","The collection process takes longer"],0,"A few source plants could limit genetic variety."),
        question("How did the team organize the samples?",["By the original plants' height","By the week they sprouted","By the place where they were collected","By the color of their envelopes"],2,"Samples from different sites were kept separate."),
        question("What appeared in the greenhouse?",["Valley seeds stopped growing in all soils","Hillside seeds tolerated dry soil better","Plants from both sites needed identical watering","Hillside plants produced fewer seeds than expected"],1,"The comparison concerned how well plants handled dry soil."),
        question("What has yet to be checked?",["Whether the envelopes can be reused","Whether the hillside was originally wetter","Whether seeds can be collected from strong plants","Whether the same result occurs outdoors"],3,"The final line states the remaining outdoor test.")
      ], "en-GB")
  );

  bank.listening.announcements.push(
    recording("ann-1", "Ceramics workshop materials",
      "If you signed up for the ceramics workshop, please note that the class still begins at six on Wednesday. The entrance on King Street will be closed that evening, so come in through the courtyard. You do not need to bring clay. The studio will provide it. Please bring a container to carry your finished piece home.", [
        question("What has changed?",["The start time","The materials offered","The entrance to use","The day of the workshop"],2,"The class stays at six on Wednesday; the entrance changes."),
        question("What should participants bring?",["A container","Clay","A printed receipt","Tools for cutting"],0,"The studio provides the clay and asks participants for a container.")
      ]),
    recording("ann-2", "Campus plant exchange",
      "Tomorrow's plant exchange will take place inside the student center because rain is expected. Tables will open at noon as advertised. Anyone bringing a plant should attach a label with its name and basic care information. You can attend even if you do not have a plant to exchange. A few seedlings will be available for first-time participants.", [
        question("Why was the location changed?",["No tables were available","Rain is expected","The plant labels were missing","Too few students signed up"],1,"Expected rain is the reason given for moving indoors."),
        question("What information should people put on their own plants?",["Their own name and email address","The price they paid","The hours they are available","The plant's name and care instructions"],3,"The announcement asks for the name and basic care details.")
      ], "en-GB"),
    recording("ann-3", "Museum audio guide returns",
      "The museum is changing how visitors return audio guides. From Monday, please drop used guides in the marked box near the exit. The information desk will continue to give guides out as usual. If your guide stops working while you are still visiting, take it back to the desk and ask for a replacement.", [
        question("What is changing on Monday?",["Where visitors collect guides","How visitors return guides","When the museum closes","Which guides are free"],1,"Only returning a used guide changes."),
        question("What should a visitor do with a broken guide during a visit?",["Leave it in the marked box and finish the visit","Ask another visitor to exchange guides","Get another one at the information desk","Report it when booking a new visit"],2,"The replacement is available at the desk.")
      ])
  );
})();
