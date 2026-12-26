/* TOEFL_BANK_V14_LNR30.js — +30 реалистичных ETS-сетов Listen & Repeat формата TOEFL iBT 2026 (210 предложений).
   Максимально близки к реальным кампусным и городским темам ETS 2026.
   Каждый сет привязан к одной из 21 визуально проверенной ETS-карты (scene) и содержит
   массив zones[0..6], точно совпадающий со смыслом каждого предложения.
   Строгая ETS-лесенка длин: #1 (5–6) → #2 (6–7) → #3 (7–8) → #4 (9–10) → #5 (11–12) → #6 (13–14) → #7 (15–16 слов). */
(function () {
  "use strict";
  const M = window.ETS_MEGA;
  if (!M || !Array.isArray(M.speaking_lnr)) return;

  const NEW_LNR_V14 = [
    {
      id: "v14-lnr1",
      src: "Campus Library Study Rooms",
      official: false,
      scene: "library_advising",
      scenario: "A head librarian is introducing incoming exchange students to library study zones. Listen and repeat.",
      lines: [
        "Welcome to the university library.",
        "Return borrowed books at the bin.",
        "Silent desks are upstairs behind the glass.",
        "You may reserve a group table for two hours.",
        "Textbooks for introductory science classes sit on the main left shelves.",
        "If you need help citing sources for an essay, visit the reference help desk.",
        "Students needing academic tutoring or schedule advice can book a meeting inside the corner office."
      ],
      zones: ["entrance_kiosk", "return_bin", "silent_rooms", "group_tables", "shelves", "help_desk", "advising"],
      speaker: { voice: "en-US-JennyNeural", name: "Claire Bennett", role: "Head Librarian", accent: "US · Clear", initials: "CB", hue: "#2563EB" }
    },
    {
      id: "v14-lnr2",
      src: "Freshman Orientation Check-In",
      official: false,
      scene: "career_fair",
      scenario: "An orientation leader is guiding new freshmen through registration day in the student hall. Listen and repeat.",
      lines: [
        "Welcome to freshman orientation day.",
        "Collect your welcome packet at reception.",
        "Student clubs have booths along the floor.",
        "Peer mentors review class schedules near the north stairs.",
        "Please step aside along the hallway if you stop to text friends.",
        "Short advising meetings take place upstairs inside the glass rooms overlooking the main lobby.",
        "At eleven o'clock, the university dean will welcome every new student inside the right auditorium."
      ],
      zones: ["entrance", "reception", "booths", "resume_stairs", "aisle_line", "interview_rooms", "auditorium"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Ryan Brooks", role: "Orientation Leader", accent: "US · Natural", initials: "RB", hue: "#0284C7" }
    },
    {
      id: "v14-lnr3",
      src: "University Gym Evening Classes",
      official: false,
      scene: "campus_gym",
      scenario: "A recreation coordinator is briefing students signing up for evening fitness classes. Listen and repeat.",
      lines: [
        "Check in at the counter.",
        "Lockers are free with personal locks.",
        "Warm up first on the cardio treadmills.",
        "Please wipe sweat off benches inside the weight area.",
        "Lap lanes inside the indoor pool open for students at six sharp.",
        "Evening stretching and dance classes take place inside the bright studio beside the front entrance.",
        "Before trying the tall climbing wall upstairs, sign a quick waiver form with the staff member."
      ],
      zones: ["entrance_desk", "lockers", "cardio", "weights", "pool", "studio", "climbing"],
      speaker: { voice: "en-CA-LiamNeural", name: "Coach Evan Grant", role: "Fitness Center", accent: "Canada · Warm", initials: "EG", hue: "#EF4444" }
    },
    {
      id: "v14-lnr4",
      src: "Campus Dining Allergy & Meal Guide",
      official: false,
      scene: "dining_bakery",
      scenario: "A dining coordinator is explaining meal stations and return rules to new freshmen. Listen and repeat.",
      lines: [
        "Welcome to the student cafeteria.",
        "Tap your campus ID at entry.",
        "Gluten-free rolls are in the bakery case.",
        "Fresh greens and hot soup rotate daily at center.",
        "You can request oat or almond milk at the corner espresso counter.",
        "During pleasant weather, students enjoy taking their lunch outside under the wooden patio roof.",
        "Before leaving the dining hall, scrape leftover food and slide trays onto the return conveyor."
      ],
      zones: ["entrance_cashier", "entrance_cashier", "bakery_case", "salad_station", "espresso", "patio", "conveyor"],
      speaker: { voice: "en-US-AriaNeural", name: "Maya Collins", role: "Campus Dining", accent: "US · Clear", initials: "MC", hue: "#EA580C" }
    },
    {
      id: "v14-lnr5",
      src: "Botanical Greenhouse Guided Tour",
      official: false,
      scene: "greenhouse",
      scenario: "A botany instructor is welcoming tour guests to the campus glasshouse and garden. Listen and repeat.",
      lines: [
        "Welcome to the botanical conservatory.",
        "Read safety notices beside the gate.",
        "Rare orchids bloom inside the glass dome.",
        "Please stay strictly along the paved garden walkways.",
        "Young herb seedlings are grown on the long wooden potting table.",
        "Volunteers should borrow clean gloves at the desk before moving any heavy wooden crates.",
        "After the forty-minute greenhouse walk, our group will gather for questions by the stone fountain."
      ],
      zones: ["dome", "door_sign", "dome", "stone_path", "seedlings", "gloves_desk", "fountain"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Dr. Alice Ward", role: "Botanical Garden", accent: "UK · Clear", initials: "AW", hue: "#10B981" }
    },
    {
      id: "v14-lnr6",
      src: "City Wildlife Park School Trip",
      official: false,
      scene: "zoo_park",
      scenario: "A zoo educator is briefing college volunteers helping with a weekend zoo visit. Listen and repeat.",
      lines: [
        "Welcome to the wildlife park.",
        "Stop by the booth for maps.",
        "Outside snacks are prohibited near animal fences.",
        "Visitors love watching the tall giraffes on the left.",
        "Please keep children back from the barrier around the gray rhino pool.",
        "Walk down the central gravel path to reach the bear and lion habitats.",
        "Afternoon storytelling sessions for young kids start at three o'clock beside the shaded camp tent."
      ],
      zones: ["entrance", "visitor", "nofood", "giraffe", "rhino", "bears", "kids"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Sophie Turner", role: "Wildlife Park", accent: "Australia · Clear", initials: "ST", hue: "#D97706" }
    },
    {
      id: "v14-lnr7",
      src: "Campus Health Checkup Orientation",
      official: false,
      scene: "health_clinic",
      scenario: "A front-desk nurse is explaining how routine visits work at the student medical clinic. Listen and repeat.",
      lines: [
        "Welcome to Campus Health Services.",
        "Enter your birthdate on the tablet.",
        "Take a seat inside the waiting lounge.",
        "The triage nurse will check your temperature at reception.",
        "Doctor consultations take place inside the private exam rooms on the left.",
        "Walk-in vaccine appointments run every Thursday afternoon inside the screened center medical booth.",
        "Before exiting the building, collect your printed prescription at the pharmacy window near checkout."
      ],
      zones: ["entrance_kiosk", "entrance_kiosk", "waiting_lounge", "nurse_desk", "exam_room", "vaccine_booth", "pharmacy"],
      speaker: { voice: "en-US-JennyNeural", name: "Nurse Emily Hart", role: "Student Health", accent: "US · Warm", initials: "EH", hue: "#0284C7" }
    },
    {
      id: "v14-lnr8",
      src: "Campus Bookstore Fall Supplies",
      official: false,
      scene: "campus_bookstore",
      scenario: "A bookstore clerk is helping new students locate supplies and rental counters. Listen and repeat.",
      lines: [
        "Welcome to the student bookstore.",
        "Course textbooks fill the left shelves.",
        "Binders and calculators are near the back.",
        "School jackets and hats hang in the middle rack.",
        "Students returning last semester's rented books should use the lower left desk.",
        "If you need a quick study break, fresh muffins are sold at the coffee bar.",
        "Please have your student discount card ready before stepping up to the front checkout register."
      ],
      zones: ["entrance", "textbooks", "stationery", "apparel", "rental_return", "coffee_corner", "checkout"],
      speaker: { voice: "en-GB-RyanNeural", name: "Thomas Hayes", role: "Campus Bookstore", accent: "UK · Natural", initials: "TH", hue: "#B45309" }
    },
    {
      id: "v14-lnr9",
      src: "Art Museum Weekend Visitor Guide",
      official: false,
      scene: "art_museum",
      scenario: "A museum staff member is greeting Saturday guests at the city art museum. Listen and repeat.",
      lines: [
        "Welcome to the City Museum.",
        "Store large bags inside free lockers.",
        "Borrow a digital audio guide at reception.",
        "Ancient stone sculptures fill the bright corner hall upstairs.",
        "Please stay behind the floor tape while viewing our historic oil paintings.",
        "Cold drinks and sandwiches are served outdoors beside the fountain in the garden courtyard.",
        "Before heading down the front steps, stop inside the gift shop for museum exhibition catalogs."
      ],
      zones: ["entrance", "coat_lockers", "audio_tickets", "sculpture_hall", "painting_gallery", "courtyard_cafe", "gift_shop"],
      speaker: { voice: "en-US-GuyNeural", name: "Marcus Reed", role: "Art Museum", accent: "US · Clear", initials: "MR", hue: "#7C3AED" }
    },
    {
      id: "v14-lnr10",
      src: "Aquatics Center Swim Team Intro",
      official: false,
      scene: "aquatics_pool",
      scenario: "An aquatics supervisor is orienting visiting students before an open swim session. Listen and repeat.",
      lines: [
        "Welcome to the campus pool.",
        "Swipe your ID through the turnstile.",
        "Changing rooms are down the left corridor.",
        "Pick up clean towels and kickboards from the shelf.",
        "Please swim counterclockwise when sharing a lap lane with other students.",
        "Diving boards on the far side remain closed whenever the lifeguard is off duty.",
        "Guests who prefer staying dry may watch practice from the upper wooden spectator bleachers."
      ],
      zones: ["checkin_desk", "checkin_desk", "locker_rooms", "towels_gear", "lap_lanes", "diving_well", "bleachers"],
      speaker: { voice: "en-US-AriaNeural", name: "Coach Nora Kim", role: "Aquatics Center", accent: "US · Clear", initials: "NK", hue: "#0369A1" }
    },
    {
      id: "v14-lnr11",
      src: "Bike-Share Commuter Safety",
      official: false,
      scene: "bike_share",
      scenario: "A campus transit guide is showing newcomers how to borrow a city bike safely. Listen and repeat.",
      lines: [
        "Welcome to the bike dock.",
        "Pay with any card at the kiosk.",
        "Inflate soft tires at the repair pump.",
        "Borrow a sanitized helmet from the bench locker nearby.",
        "Check route distances on the wooden map board before riding out.",
        "Follow the paved trail across the stone bridge to avoid busy downtown car lanes.",
        "When your commute ends, push the bike back into an open dock until it clicks."
      ],
      zones: ["bike_rack", "payment_kiosk", "repair_pump", "helmet_locker", "map_board", "stone_bridge", "bike_rack"],
      speaker: { voice: "en-CA-LiamNeural", name: "Daniel Foster", role: "Bike-Share Guide", accent: "Canada · Clear", initials: "DF", hue: "#16A34A" }
    },
    {
      id: "v14-lnr12",
      src: "Harbor Ferry Commuter Rules",
      official: false,
      scene: "ferry_terminal",
      scenario: "A terminal agent is briefing morning commuters before boarding the harbor ferry. Listen and repeat.",
      lines: [
        "Welcome to the ferry terminal.",
        "Purchase round-trip passes at the window.",
        "Seats are available in the waiting lounge.",
        "Oversized suitcases belong on the left baggage storage rack.",
        "Grab a hot tea or sandwich at the harbor cafe before boarding.",
        "Please walk slowly down the wooden pier once the boarding turnstiles unlock at eight.",
        "Emergency life jackets are demonstrated beside the pier gate and stored under every boat bench."
      ],
      zones: ["ticket_entrance", "ticket_entrance", "waiting_lounge", "luggage_desk", "harbor_cafe", "boarding_pier", "life_jackets"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Harbor Agent Kate", role: "Ferry Terminal", accent: "UK · Natural", initials: "HK", hue: "#0284C7" }
    },
    {
      id: "v14-lnr13",
      src: "Planetarium Weekend Science Tour",
      official: false,
      scene: "planetarium",
      scenario: "A museum host is guiding weekend visitors through the science center and planetarium. Listen and repeat.",
      lines: [
        "Welcome to the Science Center.",
        "Check coats inside the right cloakroom.",
        "Examine the dinosaur skeleton in the gallery.",
        "Test light prisms at the hands-on optics tables upstairs.",
        "Our main planetarium film begins inside the central star dome at noon.",
        "After sunset, volunteers open the rooftop terrace so guests can view Jupiter through telescopes.",
        "Before leaving the lobby, browse astronomy books and pocket star charts in the museum shop."
      ],
      zones: ["lobby_tickets", "cloakroom", "fossil_hall", "optics_lab", "planetarium_dome", "telescope_deck", "museum_shop"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Dr. Alan Price", role: "Planetarium", accent: "US · Clear", initials: "AP", hue: "#4F46E5" }
    },
    {
      id: "v14-lnr14",
      src: "Saturday Farmers Market Tour",
      official: false,
      scene: "farmers_market",
      scenario: "A market organizer is welcoming first-time shoppers at the neighborhood farmers market. Listen and repeat.",
      lines: [
        "Welcome to the neighborhood market.",
        "Enter beneath the wooden welcome arch.",
        "Seasonal berries and greens fill the stalls.",
        "Warm cinnamon rolls sell out early under the tent.",
        "Local beekeepers offer free honey tastings beside the center cheese stand.",
        "If you brought lunch, relax with friends at the shaded picnic tables under the trees.",
        "Please drop fruit peels into the green compost bin or borrow a spare cloth bag."
      ],
      zones: ["entrance_arch", "entrance_arch", "produce_stalls", "bakery_tent", "honey_cheese", "picnic_tables", "compost_totes"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Lily Morales", role: "Farmers Market", accent: "Australia · Warm", initials: "LM", hue: "#16A34A" }
    },
    {
      id: "v14-lnr15",
      src: "City Park Summer Activities",
      official: false,
      scene: "city_park",
      scenario: "A city guide is introducing visiting students to afternoon activities in the public park. Listen and repeat.",
      lines: [
        "Welcome to Central City Park.",
        "Meet friends beside the stone fountain.",
        "Morning runners use the shaded outer track.",
        "Ducks gather near the wooden dock across the pond.",
        "Iced drinks and fresh fruit cups are sold at the park cafe.",
        "Families with small kids usually spend the afternoon near the wooden playground swings.",
        "Every Friday at six, free brass band concerts play live on the wooden amphitheater stage."
      ],
      zones: ["park_gate", "fountain", "jogging_path", "duck_pond", "park_cafe", "playground", "bandstand"],
      speaker: { voice: "en-US-JennyNeural", name: "Rachel Kim", role: "Park Guide", accent: "US · Clear", initials: "RK", hue: "#10B981" }
    },
    {
      id: "v14-lnr16",
      src: "Music Wing Student Recital Prep",
      official: false,
      scene: "music_wing",
      scenario: "A music staff member is orienting visiting performers before an evening student recital. Listen and repeat.",
      lines: [
        "Welcome to the music conservatory.",
        "Request practice keys at front reception.",
        "Leave large instrument cases inside wooden lockers.",
        "Extra music stands are kept in the sheet library.",
        "Soundproof piano booths on the left are open for quiet warm-ups.",
        "Drummers should store sticks inside the padded percussion studio before joining the full rehearsal.",
        "If a violin bridge slips before tonight's recital, ask our technician at the repair bench."
      ],
      zones: ["reception", "reception", "instrument_lockers", "sheet_library", "practice_booths", "percussion_studio", "repair_bench"],
      speaker: { voice: "en-GB-RyanNeural", name: "Martin Cole", role: "Music Wing", accent: "UK · Clear", initials: "MC", hue: "#9333EA" }
    },
    {
      id: "v14-lnr17",
      src: "Theater Festival Guest Briefing",
      official: false,
      scene: "theater_hall",
      scenario: "A house coordinator is welcoming audience members to a student play festival. Listen and repeat.",
      lines: [
        "Welcome to the autumn festival.",
        "Show digital tickets at the booth.",
        "Hang raincoats at the free coat check.",
        "Bottled water and popcorn are sold near the lobby.",
        "Upper balcony guests should take the wide curved staircase on the left.",
        "Please refrain from recording video once the actors step beneath the red stage curtains.",
        "Before heading home, vote for your favorite short play using the wooden box by reception."
      ],
      zones: ["lobby_boxoffice", "lobby_boxoffice", "coat_check", "concessions", "balcony_stairs", "main_stage", "ballot_info"],
      speaker: { voice: "en-US-GuyNeural", name: "David Ross", role: "Theater Hall", accent: "US · Natural", initials: "DR", hue: "#E11D48" }
    },
    {
      id: "v14-lnr18",
      src: "National Park Trail Safety Talk",
      official: false,
      scene: "national_park",
      scenario: "A park naturalist is briefing hikers outside the national park cabin before departure. Listen and repeat.",
      lines: [
        "Welcome to Cedar Creek Park.",
        "Shuttle buses stop near the lot.",
        "Check trail conditions on the wooden board.",
        "Fill reusable water bottles beside the small ranger station.",
        "Watch your footing when crossing the damp wooden bridge over the stream.",
        "Most hikers pause for photos on the wooden overlook deck facing the tall waterfall.",
        "After eating sandwiches inside the pine picnic grove, make sure no crumbs remain on benches."
      ],
      zones: ["visitor_cabin", "parking_shuttle", "trail_map", "ranger_water", "creek_bridge", "waterfall_deck", "picnic_grove"],
      speaker: { voice: "en-CA-LiamNeural", name: "Ranger Sam Cole", role: "National Park", accent: "Canada · Warm", initials: "SC", hue: "#15803D" }
    },
    {
      id: "v14-lnr19",
      src: "Hotel Conference Guest Arrival",
      official: false,
      scene: "hotel_museum",
      scenario: "A hotel receptionist is welcoming university visitors arriving for a weekend symposium. Listen and repeat.",
      lines: [
        "Welcome to the Campus Hotel.",
        "Check in smoothly at front reception.",
        "Drop heavy suitcases inside the luggage room.",
        "Take the left elevators straight to your guest floor.",
        "Morning coffee and fresh fruit are served inside the sunlit garden courtyard.",
        "Guests staying more than three nights may use the laundry machines beside the first-floor rooms.",
        "If you need an airport taxi before six tomorrow, please notify our desk before ten tonight."
      ],
      zones: ["entrance", "reception", "lockers_luggage", "elevators", "courtyard", "rooms_laundry", "taxi"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Hannah Clark", role: "Campus Hotel", accent: "UK · Clear", initials: "HC", hue: "#B45309" }
    },
    {
      id: "v14-lnr20",
      src: "Transit Station Game-Day Guide",
      official: false,
      scene: "transit_hub",
      scenario: "A transit supervisor is directing visiting students during a busy campus game weekend. Listen and repeat.",
      lines: [
        "Welcome to the transit center.",
        "Tap student cards at the gate.",
        "Free campus buses leave every ten minutes.",
        "Overflow cars should park inside the concrete garage.",
        "Lost phones and first-aid bandages are handled at the corner booth.",
        "Security staff check all backpacks quickly inside the covered screening lane before entry.",
        "Fans walking toward the outdoor stadium should cross only at the painted white pedestrian crosswalk."
      ],
      zones: ["gate_counter", "gate_counter", "shuttle_bus", "road_garage", "lost_firstaid", "queue_bags", "stadium"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Officer Paul Diaz", role: "Transit Hub", accent: "US · Clear", initials: "PD", hue: "#0D9488" }
    },
    {
      id: "v14-lnr21",
      src: "Campus Print & Media Center",
      official: false,
      scene: "lab_studio",
      scenario: "A lab assistant is orienting journalism students inside the campus computer and art studio. Listen and repeat.",
      lines: [
        "Welcome to the Media Center.",
        "Check in at the staff desk.",
        "Desktop workstations sit along the left wall.",
        "Please save large projects to cloud storage before leaving.",
        "Clean paint brushes and ceramic tools thoroughly inside the deep right sink.",
        "Shared wooden workbenches must be wiped completely clear at the end of every class period.",
        "If any workstation screen freezes or disconnects, write down the number and inform the staff desk."
      ],
      zones: ["door_goggles", "tech_desk", "computers", "computers", "art_sink", "workbench", "tech_desk"],
      speaker: { voice: "en-US-AriaNeural", name: "Tessa Nguyen", role: "Media Center", accent: "US · Clear", initials: "TN", hue: "#F97316" }
    },
    {
      id: "v14-lnr22",
      src: "University Library Research Day",
      official: false,
      scene: "library_advising",
      scenario: "An academic librarian is welcoming undergraduate researchers to a Saturday workshop. Listen and repeat.",
      lines: [
        "Welcome to Saturday research day.",
        "Scan your ID at the entrance.",
        "Printed encyclopedias line the left wooden shelves.",
        "Book a silent room upstairs for focused reading.",
        "Large tables in the center hall work best for three-person teams.",
        "If you cannot download a journal article, bring the title to our help desk.",
        "Writing advisors inside the glass corner office review thesis outlines every afternoon until four."
      ],
      zones: ["entrance_kiosk", "entrance_kiosk", "shelves", "silent_rooms", "group_tables", "help_desk", "advising"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Dr. Fiona Shaw", role: "Research Library", accent: "Australia · Clear", initials: "FS", hue: "#1D4ED8" }
    },
    {
      id: "v14-lnr23",
      src: "Campus Bakery Morning Shift",
      official: false,
      scene: "dining_bakery",
      scenario: "A cafe supervisor is training a new student worker before the morning breakfast rush. Listen and repeat.",
      lines: [
        "Welcome to our campus bakery.",
        "Place warm muffins in the case.",
        "Keep frosted cakes inside the back fridge.",
        "Clean espresso pitchers after every steamed milk order.",
        "Remind students to return dirty trays smoothly onto the left conveyor belt.",
        "When the indoor tables fill up, unlock the side door leading to the outdoor patio.",
        "Before handing change at the front cashier counter, double-check whether the student used meal points."
      ],
      zones: ["entrance_cashier", "bakery_case", "fridge_cakes", "espresso", "conveyor", "patio", "entrance_cashier"],
      speaker: { voice: "en-US-JennyNeural", name: "Elena Park", role: "Campus Bakery", accent: "US · Warm", initials: "EP", hue: "#D97706" }
    },
    {
      id: "v14-lnr24",
      src: "Greenhouse Weekend Plant Sale",
      official: false,
      scene: "greenhouse",
      scenario: "A horticulture student is guiding shoppers attending the annual campus plant sale. Listen and repeat.",
      lines: [
        "Welcome to our plant sale.",
        "Price lists hang beside the doorway.",
        "Rinse empty clay pots at the sink.",
        "Small culinary herbs sit across the wooden seedling bench.",
        "Indoor shade plants are clearly marked with blue tags inside the dome.",
        "You can borrow cardboard boxes or ask for care tips at the front desk.",
        "After paying for your plants, walk along the stone path to admire our courtyard fountain."
      ],
      zones: ["dome", "door_sign", "sink", "seedlings", "blue_tags", "gloves_desk", "fountain"],
      speaker: { voice: "en-GB-RyanNeural", name: "Owen Turner", role: "Horticulture Club", accent: "UK · Natural", initials: "OT", hue: "#059669" }
    },
    {
      id: "v14-lnr25",
      src: "Health Clinic Travel Vaccines",
      official: false,
      scene: "health_clinic",
      scenario: "A nurse is explaining pre-travel health checks for students studying abroad next term. Listen and repeat.",
      lines: [
        "Welcome to the travel clinic.",
        "Check in on the lobby tablet.",
        "Relax inside the corner waiting room.",
        "Bring your vaccine record straight to the nurse desk.",
        "Travel shots are administered quickly inside the middle booth after review.",
        "Basic motion-sickness tablets and first-aid kits can be picked up at the glass pharmacy.",
        "Before leaving today, ask the checkout clerk to stamp your signed international health clearance form."
      ],
      zones: ["entrance_kiosk", "entrance_kiosk", "waiting_lounge", "nurse_desk", "vaccine_booth", "pharmacy", "checkout_desk"],
      speaker: { voice: "en-US-AriaNeural", name: "Nurse Grace Lin", role: "Travel Clinic", accent: "US · Clear", initials: "GL", hue: "#0EA5E9" }
    },
    {
      id: "v14-lnr26",
      src: "Art Museum School Docent Briefing",
      official: false,
      scene: "art_museum",
      scenario: "A curator is training student docents before a group of high school visitors arrives. Listen and repeat.",
      lines: [
        "Meet school groups at entrance.",
        "Place heavy student backpacks inside lockers.",
        "Hand out audio receivers at the desk.",
        "Begin the forty-minute walk inside the marble sculpture hall.",
        "Remind students never to use camera flash inside the framed painting room.",
        "During the midday break, teachers may take students outside to the sunlit courtyard benches.",
        "Please gather all returned headsets before letting students browse prints inside the museum gift shop."
      ],
      zones: ["entrance", "coat_lockers", "audio_tickets", "sculpture_hall", "painting_gallery", "courtyard_cafe", "gift_shop"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Curator Emma Bell", role: "Art Museum", accent: "UK · Clear", initials: "EB", hue: "#6D28D9" }
    },
    {
      id: "v14-lnr27",
      src: "Farmers Market Cooking Demo",
      official: false,
      scene: "farmers_market",
      scenario: "A market chef is greeting visitors gathering for a Saturday morning seasonal cooking demo. Listen and repeat.",
      lines: [
        "Welcome to today's cooking demo.",
        "Grab a recipe sheet at the arch.",
        "All fresh vegetables came from nearby stalls.",
        "Fresh basil and flowers grow right behind the booth.",
        "Try pairing warm sourdough bread from the bakery with local clover honey.",
        "Guests are welcome to bring tasting plates over to the shaded wooden picnic tables.",
        "When you finish tasting, please toss paper napkins cleanly into the green compost bin nearby."
      ],
      zones: ["entrance_arch", "entrance_arch", "produce_stalls", "flower_booth", "honey_cheese", "picnic_tables", "compost_totes"],
      speaker: { voice: "en-US-GuyNeural", name: "Chef Lucas Meyer", role: "Market Kitchen", accent: "US · Warm", initials: "LM", hue: "#15803D" }
    },
    {
      id: "v14-lnr28",
      src: "Planetarium School Field Trip",
      official: false,
      scene: "planetarium",
      scenario: "A science teacher is guiding students arriving at the university planetarium for a morning trip. Listen and repeat.",
      lines: [
        "Stay together inside the lobby.",
        "Hang wet jackets in the cloakroom.",
        "Look closely at the fossil bones first.",
        "Spin the brass pendulum gently inside the optics room.",
        "Take seats near the center row when the planetarium dome doors open.",
        "Weather permitting, we will climb up to the rooftop deck to inspect solar filters.",
        "Every student will have ten minutes inside the gift shop before our return bus departs."
      ],
      zones: ["lobby_tickets", "cloakroom", "fossil_hall", "optics_lab", "planetarium_dome", "telescope_deck", "museum_shop"],
      speaker: { voice: "en-CA-LiamNeural", name: "Mr. Jordan Vance", role: "Science Educator", accent: "Canada · Clear", initials: "JV", hue: "#4338CA" }
    },
    {
      id: "v14-lnr29",
      src: "Career Fair Networking Tips",
      official: false,
      scene: "career_fair",
      scenario: "A placement advisor is giving quick instructions to students entering the internship fair. Listen and repeat.",
      lines: [
        "Welcome to the internship fair.",
        "Print your name tag at reception.",
        "Keep resumes flat while visiting company booths.",
        "Career counselors edit cover letters up the stairs.",
        "Please avoid blocking the main center aisle while waiting to speak.",
        "Students invited for twenty-minute chats should head upstairs to the glass interview rooms.",
        "Don't miss the final salary negotiation workshop starting promptly at four inside the right auditorium."
      ],
      zones: ["entrance", "reception", "booths", "resume_stairs", "aisle_line", "interview_rooms", "auditorium"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Megan Brooks", role: "Career Advisor", accent: "Australia · Clear", initials: "MB", hue: "#0284C7" }
    },
    {
      id: "v14-lnr30",
      src: "National Park Sunset Walk",
      official: false,
      scene: "national_park",
      scenario: "A park guide is preparing evening hikers for a guided sunset walk to the overlook. Listen and repeat.",
      lines: [
        "Gather outside the visitor cabin.",
        "Check our route on the map board.",
        "Top off water bottles near the ranger booth.",
        "Walk single file across the narrow wooden creek bridge.",
        "Keep cameras strapped tightly while leaning near the waterfall overlook railing.",
        "On the way back, we will pause briefly by the quiet pine picnic tables.",
        "Our last evening shuttle leaves the lower parking lot exactly twenty minutes after sunset tonight."
      ],
      zones: ["visitor_cabin", "trail_map", "ranger_water", "creek_bridge", "waterfall_deck", "picnic_grove", "parking_shuttle"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Ranger Alex Shaw", role: "National Park", accent: "US · Clear", initials: "AS", hue: "#166534" }
    }
  ];

  const existing = new Set(M.speaking_lnr.map((x) => String(x.id)));
  NEW_LNR_V14.forEach((it) => {
    if (!existing.has(String(it.id))) M.speaking_lnr.push(it);
  });
})();
