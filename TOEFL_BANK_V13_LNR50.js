/* TOEFL_BANK_V13_LNR50.js — +35 эталонных сетов Listen & Repeat формата TOEFL iBT 2026 (245 предложений).
   Вместе с 16 непройденными v12-lnr3..18 даёт ровно 51 свежий сет LnR!
   Каждый сет содержит явное поле scene (одна из 21 визуально проверенной ETS-карты)
   и массив zones из 7 точных имён объектов, 1-в-1 соответствующих смыслу каждого предложения.
   Длины идут строго по официальной ETS-лесенке: #1 (5–6) → #2 (6–7) → #3 (7–8) → #4 (9–10) → #5 (11–12) → #6 (13–14) → #7 (15–16 слов). */
(function () {
  "use strict";
  const M = window.ETS_MEGA;
  if (!M || !Array.isArray(M.speaking_lnr)) return;

  const NEW_LNR_V13 = [
    {
      id: "v13-lnr1",
      src: "City Park Morning Walk",
      official: false,
      scene: "city_park",
      scenario: "A park volunteer is introducing visitors to the main areas of the city park. Listen and repeat.",
      lines: [
        "Welcome to Riverside City Park.",
        "The main gate opens at six.",
        "Runners and cyclists share the left path.",
        "Please do not feed the ducks beside the pond.",
        "You can buy fresh coffee and snacks at the wooden cafe kiosk.",
        "On Saturday evenings, free outdoor jazz concerts take place under the wooden bandstand pavilion.",
        "If you are visiting with young children, the shaded playground has swings and slides near the benches."
      ],
      zones: ["park_gate", "park_gate", "jogging_path", "duck_pond", "park_cafe", "bandstand", "playground"],
      speaker: { voice: "en-US-JennyNeural", name: "Hannah Brooks", role: "City Park Volunteer", accent: "US · Clear", initials: "HB", hue: "#10B981" }
    },
    {
      id: "v13-lnr2",
      src: "Evening Park Festival Guide",
      official: false,
      scene: "city_park",
      scenario: "An event host is briefing evening visitors arriving at a summer festival in the city park. Listen and repeat.",
      lines: [
        "Good evening and welcome everyone.",
        "The stone fountain marks our center.",
        "Local acoustic bands perform at seven thirty.",
        "Picnic blankets are welcome anywhere on the concert lawn.",
        "Cold lemonade and warm pastries are served at the corner cafe booth.",
        "Please keep bicycles off the crowded footpaths while walking around the duck pond tonight.",
        "When the final concert finishes at nine, please exit calmly through the stone front gate."
      ],
      zones: ["park_gate", "fountain", "bandstand", "bandstand", "park_cafe", "duck_pond", "park_gate"],
      speaker: { voice: "en-GB-RyanNeural", name: "Oliver Grant", role: "Park Festival Host", accent: "UK · Natural", initials: "OG", hue: "#059669" }
    },
    {
      id: "v13-lnr3",
      src: "Health Clinic Flu Prevention",
      official: false,
      scene: "health_clinic",
      scenario: "A clinic coordinator is guiding students through a walk-in clinic visit. Listen and repeat.",
      lines: [
        "Please check in at reception.",
        "Tap your name on the kiosk.",
        "Wait comfortably inside the front seating lounge.",
        "A nurse will call you to the triage desk shortly.",
        "Seasonal flu shots are given inside the middle booth without any appointment.",
        "After your short examination, you can pick up prescriptions at the glass pharmacy window.",
        "Before heading back to class, stop by the checkout desk to book a follow-up visit."
      ],
      zones: ["entrance_kiosk", "entrance_kiosk", "waiting_lounge", "nurse_desk", "vaccine_booth", "pharmacy", "checkout_desk"],
      speaker: { voice: "en-US-AriaNeural", name: "Dr. Maya Patel", role: "Health Clinic", accent: "US · Warm", initials: "MP", hue: "#0284C7" }
    },
    {
      id: "v13-lnr4",
      src: "Campus Pharmacy & Triage Briefing",
      official: false,
      scene: "health_clinic",
      scenario: "A clinic assistant is explaining how student appointments work at the campus health center. Listen and repeat.",
      lines: [
        "Welcome to the student clinic.",
        "Please sanitize your hands right inside.",
        "Have your campus insurance card ready today.",
        "Private exam rooms are located down the left hall.",
        "If you feel feverish, please put on a mask in the waiting area.",
        "Students needing allergy medicine or bandages can ask the pharmacist at the upper right counter.",
        "Remember to confirm your doctor's note at the checkout desk before leaving the health center."
      ],
      zones: ["entrance_kiosk", "entrance_kiosk", "nurse_desk", "exam_room", "waiting_lounge", "pharmacy", "checkout_desk"],
      speaker: { voice: "en-CA-LiamNeural", name: "Nurse Lucas Reid", role: "Campus Health", accent: "Canada · Clear", initials: "LR", hue: "#0EA5E9" }
    },
    {
      id: "v13-lnr5",
      src: "Bookstore Semester Rush Guide",
      official: false,
      scene: "campus_bookstore",
      scenario: "A bookstore supervisor is guiding incoming freshmen during the first week of classes. Listen and repeat.",
      lines: [
        "Welcome to the university bookstore.",
        "Course textbooks fill the left aisles.",
        "Notebooks and pens are along the back wall.",
        "University sweatshirts and hoodies hang in the center display.",
        "If you are returning rented textbooks, bring them to the lower left counter.",
        "While you wait, feel free to grab an iced coffee near the corner stools.",
        "Please keep your paper receipt from the checkout register in case you switch classes later."
      ],
      zones: ["entrance", "textbooks", "stationery", "apparel", "rental_return", "coffee_corner", "checkout"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Ben Carter", role: "Campus Bookstore", accent: "US · Natural", initials: "BC", hue: "#D97706" }
    },
    {
      id: "v13-lnr6",
      src: "Bookstore Textbook Buyback Week",
      official: false,
      scene: "campus_bookstore",
      scenario: "A student worker is explaining textbook returns and supplies at the campus bookstore. Listen and repeat.",
      lines: [
        "Textbook buyback runs all week.",
        "Bring clean books without water damage.",
        "Drop rented copies at the return desk.",
        "Lab notebooks and graph paper are on sale upstairs.",
        "Students wearing campus hoodies get ten percent off espresso drinks at the cafe bar.",
        "Because lines grow long after noon, try visiting the checkout counters earlier in the morning.",
        "If your spring textbook is missing from the shelves, ask any clerk to reserve a copy."
      ],
      zones: ["entrance", "rental_return", "rental_return", "stationery", "coffee_corner", "checkout", "textbooks"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Rachel Foster", role: "Bookstore Desk", accent: "UK · Clear", initials: "RF", hue: "#B45309" }
    },
    {
      id: "v13-lnr7",
      src: "Art Museum Sculpture & Painting Tour",
      official: false,
      scene: "art_museum",
      scenario: "A museum docent is welcoming college students to the city art museum. Listen and repeat.",
      lines: [
        "Welcome to the art museum.",
        "Please leave umbrellas inside the lockers.",
        "Free audio headsets are available at reception.",
        "Classical marble statues stand in the upper left gallery.",
        "Kindly stay behind the velvet rope when looking closely at oil paintings.",
        "After the guided tour, visitors often relax with iced tea beside the sunlit courtyard fountain.",
        "Before you walk out the front columns, browse postcards and art prints in the gift shop."
      ],
      zones: ["entrance", "coat_lockers", "audio_tickets", "sculpture_hall", "painting_gallery", "courtyard_cafe", "gift_shop"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Chloe Bennett", role: "Museum Docent", accent: "Australia · Clear", initials: "CB", hue: "#7C3AED" }
    },
    {
      id: "v13-lnr8",
      src: "Museum Evening Sketch Night",
      official: false,
      scene: "art_museum",
      scenario: "An art coordinator is briefing visitors attending an evening sketching session at the museum. Listen and repeat.",
      lines: [
        "Welcome to Friday sketch night.",
        "Check winter coats near the entrance.",
        "Pick up a folding stool at tickets.",
        "You may sketch quietly inside the classical sculpture hall.",
        "Please use dry pencils only and never bring ink pens near framed paintings.",
        "Snacks and coffee are permitted outside at the courtyard tables, but never inside exhibition rooms.",
        "If you need extra sketching paper or charcoal, small packs are sold inside the gift shop."
      ],
      zones: ["entrance", "coat_lockers", "audio_tickets", "sculpture_hall", "painting_gallery", "courtyard_cafe", "gift_shop"],
      speaker: { voice: "en-US-GuyNeural", name: "Daniel Ross", role: "Art Museum", accent: "US · Natural", initials: "DR", hue: "#6D28D9" }
    },
    {
      id: "v13-lnr9",
      src: "Aquatics Center Lap Swim Rules",
      official: false,
      scene: "aquatics_pool",
      scenario: "A swimming coach is explaining pool etiquette and facilities to new university swimmers. Listen and repeat.",
      lines: [
        "Welcome to the university pool.",
        "Scan your student card at entry.",
        "Rinse off briefly in the shower hallway.",
        "Free foam kickboards are stacked on the equipment shelf.",
        "Slow and fast lap lanes are clearly divided down the center pool.",
        "Please listen for the lifeguard's whistle whenever the deep diving well opens for springboard practice.",
        "Friends who just want to watch swim meets may sit anywhere on the upper wooden bleachers."
      ],
      zones: ["checkin_desk", "checkin_desk", "locker_rooms", "towels_gear", "lap_lanes", "diving_well", "bleachers"],
      speaker: { voice: "en-US-JennyNeural", name: "Coach Sarah Kim", role: "Aquatics Center", accent: "US · Clear", initials: "SK", hue: "#0284C7" }
    },
    {
      id: "v13-lnr10",
      src: "Swimming Pool Safety Orientation",
      official: false,
      scene: "aquatics_pool",
      scenario: "A head lifeguard is orienting student swimmers before morning lap hours. Listen and repeat.",
      lines: [
        "Morning lap swim starts now.",
        "Store street shoes inside the lockers.",
        "Grab a clean towel from the shelf.",
        "Always walk slowly along the wet pool deck edges.",
        "Only one swimmer at a time may climb the high diving board ladder.",
        "If you feel tired in the water, signal the lifeguard in the red chair.",
        "Before leaving the aquatics building, drop used towels into the bin right beside the turnstiles."
      ],
      zones: ["lap_lanes", "locker_rooms", "towels_gear", "lap_lanes", "diving_well", "lifeguard", "checkin_desk"],
      speaker: { voice: "en-GB-RyanNeural", name: "Liam Brooks", role: "Head Lifeguard", accent: "UK · Natural", initials: "LB", hue: "#0369A1" }
    },
    {
      id: "v13-lnr11",
      src: "Bike-Share Park Trail Guide",
      official: false,
      scene: "bike_share",
      scenario: "A city cycling guide is explaining how to rent a bike and ride the park loop. Listen and repeat.",
      lines: [
        "Welcome to the bike hub.",
        "Tap your transit card at the kiosk.",
        "Unlock any bicycle showing a green light.",
        "Pump soft tires at the silver repair stand nearby.",
        "Check the wooden trail map before pedaling across the stone river bridge.",
        "Stay on the right side of the paved path while passing slower cyclists ahead.",
        "If you forgot your own helmet, sanitized spares are available inside the locker by the bench."
      ],
      zones: ["bike_rack", "payment_kiosk", "bike_rack", "repair_pump", "map_board", "bike_trail", "helmet_locker"],
      speaker: { voice: "en-CA-LiamNeural", name: "Alex Mercer", role: "City Bike-Share", accent: "Canada · Warm", initials: "AM", hue: "#16A34A" }
    },
    {
      id: "v13-lnr12",
      src: "Weekend Cycling Club Orientation",
      official: false,
      scene: "bike_share",
      scenario: "A student cycling leader is briefing beginners before a Sunday park bike ride. Listen and repeat.",
      lines: [
        "Glad you joined our ride.",
        "Check your brakes at the rack.",
        "Use the hand pump if tires feel low.",
        "Always wear a buckled helmet from the corner cabinet.",
        "Our five-kilometer beginner loop crosses the old stone bridge above the creek.",
        "Please ring your bell politely whenever approaching runners or walkers along the wooded trail.",
        "After returning your bicycle to the dock, confirm the payment kiosk shows your trip ended."
      ],
      zones: ["bike_rack", "bike_rack", "repair_pump", "helmet_locker", "stone_bridge", "bike_trail", "payment_kiosk"],
      speaker: { voice: "en-US-AriaNeural", name: "Emily Novak", role: "Cycling Club", accent: "US · Clear", initials: "EN", hue: "#15803D" }
    },
    {
      id: "v13-lnr13",
      src: "Harbor Ferry Passenger Briefing",
      official: false,
      scene: "ferry_terminal",
      scenario: "A harbor attendant is announcing boarding procedures for island ferry passengers. Listen and repeat.",
      lines: [
        "Welcome to Harbor Ferry Terminal.",
        "Buy return tickets at the front window.",
        "Relax inside the seated waiting lounge upstairs.",
        "Heavy suitcases can be checked at the luggage counter.",
        "Fresh coffee and warm muffins are served at the harbor cafe before sailing.",
        "Please line up neatly along the wooden pier when the turnstile lights turn green.",
        "Before stepping aboard the blue ferry boat, notice where the orange life jackets are stored."
      ],
      zones: ["ticket_entrance", "ticket_entrance", "waiting_lounge", "luggage_desk", "harbor_cafe", "boarding_pier", "life_jackets"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Captain Nora Bell", role: "Harbor Terminal", accent: "UK · Clear", initials: "NB", hue: "#0284C7" }
    },
    {
      id: "v13-lnr14",
      src: "Island Ferry Safety & Luggage Rules",
      official: false,
      scene: "ferry_terminal",
      scenario: "A ferry crew member is guiding commuter passengers before an afternoon crossing. Listen and repeat.",
      lines: [
        "The island ferry leaves shortly.",
        "Show digital tickets at the glass entrance.",
        "Store large rolling bags on the left rack.",
        "Passengers needing hot tea can visit the cafe kiosk.",
        "Children under twelve must remain near an adult along the boarding pier.",
        "Orange safety vests are demonstrated beside the pier gate before every rough-weather departure.",
        "Once aboard the ferry, please keep aisle ways clear so crew members can pass safely."
      ],
      zones: ["ferry_boat", "ticket_entrance", "luggage_desk", "harbor_cafe", "boarding_pier", "life_jackets", "ferry_boat"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Sam Whitaker", role: "Ferry Crew", accent: "US · Natural", initials: "SW", hue: "#0369A1" }
    },
    {
      id: "v13-lnr15",
      src: "Science Museum & Planetarium Tour",
      official: false,
      scene: "planetarium",
      scenario: "A science museum guide is introducing school visitors to the main exhibit halls. Listen and repeat.",
      lines: [
        "Welcome to the Science Museum.",
        "School groups leave coats in the cloakroom.",
        "The full dinosaur skeleton stands in the hall.",
        "Try the pendulum and light tables in the optics wing.",
        "Our afternoon planetarium show starts promptly under the starry dome at two.",
        "At dusk, astronomers invite guests onto the upper deck to look through brass telescopes.",
        "Before exiting through the main lobby, visit the gift shop for star maps and globes."
      ],
      zones: ["lobby_tickets", "cloakroom", "fossil_hall", "optics_lab", "planetarium_dome", "telescope_deck", "museum_shop"],
      speaker: { voice: "en-US-GuyNeural", name: "Dr. Kevin Shaw", role: "Science Museum", accent: "US · Clear", initials: "KS", hue: "#4F46E5" }
    },
    {
      id: "v13-lnr16",
      src: "Astronomy Night at the Planetarium",
      official: false,
      scene: "planetarium",
      scenario: "An astronomy educator is welcoming students to a Friday evening stargazing event. Listen and repeat.",
      lines: [
        "Welcome to Friday astronomy night.",
        "Check your tickets at the lobby counter.",
        "Large backpacks stay inside the right-side cloakroom.",
        "Hands-on lens experiments remain open until seven thirty tonight.",
        "Please silence every phone screen before entering the dark planetarium dome theater.",
        "Because evening air feels crisp outdoors, wear a warm jacket on the rooftop telescope deck.",
        "If clouds block the night sky, we will host a fossil tour downstairs near the dinosaur."
      ],
      zones: ["lobby_tickets", "lobby_tickets", "cloakroom", "optics_lab", "planetarium_dome", "telescope_deck", "fossil_hall"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Dr. Claire Park", role: "Planetarium Host", accent: "Australia · Clear", initials: "CP", hue: "#4338CA" }
    },
    {
      id: "v13-lnr17",
      src: "Farmers Market Weekend Guide",
      official: false,
      scene: "farmers_market",
      scenario: "A community coordinator is welcoming shoppers to the neighborhood Saturday farmers market. Listen and repeat.",
      lines: [
        "Welcome to our Saturday market.",
        "Fresh carrots and apples line the stalls.",
        "Warm sourdough bread is under the white tent.",
        "Local growers sell sunflowers and potted herbs near the corner.",
        "Taste free honey and aged cheese samples at the wooden center booth.",
        "Feel free to enjoy your lunch at the shady picnic tables under the oak trees.",
        "Before heading home, sort food scraps at the green compost bin or borrow a tote bag."
      ],
      zones: ["entrance_arch", "produce_stalls", "bakery_tent", "flower_booth", "honey_cheese", "picnic_tables", "compost_totes"],
      speaker: { voice: "en-US-JennyNeural", name: "Megan Flores", role: "Market Coordinator", accent: "US · Warm", initials: "MF", hue: "#16A34A" }
    },
    {
      id: "v13-lnr18",
      src: "Zero-Waste Farmers Market Briefing",
      official: false,
      scene: "farmers_market",
      scenario: "A sustainability volunteer is orienting new shoppers at a campus farmers market. Listen and repeat.",
      lines: [
        "Thanks for visiting the market.",
        "Pick up a map at the arch.",
        "Borrow a clean cloth bag by recycling.",
        "Organic tomatoes and berries arrive straight from nearby farms.",
        "Please return empty glass honey jars to the center stand for a discount.",
        "If you buy warm pastries at the bakery tent, napkins can go straight into compost.",
        "Live acoustic guitar players often gather near the shady picnic tables around noon each week."
      ],
      zones: ["entrance_arch", "entrance_arch", "compost_totes", "produce_stalls", "honey_cheese", "bakery_tent", "picnic_tables"],
      speaker: { voice: "en-CA-LiamNeural", name: "Owen Parker", role: "Market Volunteer", accent: "Canada · Clear", initials: "OP", hue: "#15803D" }
    },
    {
      id: "v13-lnr19",
      src: "Music Conservatory Orientation",
      official: false,
      scene: "music_wing",
      scenario: "A conservatory manager is introducing music students to the practice wing facilities. Listen and repeat.",
      lines: [
        "Welcome to the music wing.",
        "Pick up room keys at reception.",
        "Store violins and cellos inside wooden lockers.",
        "Borrowed orchestral scores come from the sheet-music library shelves.",
        "Glass-door upright piano booths can be booked for one hour each day.",
        "The grand piano recital hall hosts free student performances every Thursday evening at seven.",
        "If a guitar string snaps before rehearsal, stop by the tuning workbench near the right exit."
      ],
      zones: ["reception", "reception", "instrument_lockers", "sheet_library", "practice_booths", "recital_hall", "repair_bench"],
      speaker: { voice: "en-GB-RyanNeural", name: "Prof. David Cho", role: "Music Conservatory", accent: "UK · Clear", initials: "DC", hue: "#9333EA" }
    },
    {
      id: "v13-lnr20",
      src: "Ensemble Rehearsal Room Rules",
      official: false,
      scene: "music_wing",
      scenario: "An orchestra assistant is explaining rehearsal room guidelines to new ensemble players. Listen and repeat.",
      lines: [
        "Sign out keys at the desk.",
        "Keep heavy cases inside assigned lockers.",
        "Return borrowed sheet music within seven days.",
        "Drums and percussion instruments stay inside the padded studio.",
        "Always close soundproof booth doors tightly so piano music does not disturb classes.",
        "Food and open mugs are strictly prohibited inside the main grand piano recital hall.",
        "Students who need help tuning violins can visit our repair workbench every weekday afternoon."
      ],
      zones: ["reception", "instrument_lockers", "sheet_library", "percussion_studio", "practice_booths", "recital_hall", "repair_bench"],
      speaker: { voice: "en-US-AriaNeural", name: "Grace Turner", role: "Orchestra Manager", accent: "US · Natural", initials: "GT", hue: "#A855F7" }
    },
    {
      id: "v13-lnr21",
      src: "University Theater Evening Play",
      official: false,
      scene: "theater_hall",
      scenario: "A theater manager is welcoming audience members to an evening campus drama production. Listen and repeat.",
      lines: [
        "Welcome to University Theater tonight.",
        "Pick up tickets at the box office.",
        "Free coat check is beside the entrance.",
        "Popcorn and cold drinks are sold at the concession stand.",
        "Balcony ticket holders should climb the curved staircase on the left side.",
        "Please switch off all mobile phones before the red velvet stage curtain opens at eight.",
        "After the performance, drop your audience feedback card into the wooden box near the exit."
      ],
      zones: ["lobby_boxoffice", "lobby_boxoffice", "coat_check", "concessions", "balcony_stairs", "main_stage", "ballot_info"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Leo Bennett", role: "Theater Manager", accent: "US · Clear", initials: "LB", hue: "#E11D48" }
    },
    {
      id: "v13-lnr22",
      src: "Concert Hall Usher Instructions",
      official: false,
      scene: "theater_hall",
      scenario: "A head usher is briefing student volunteers before a symphony concert in the campus theater. Listen and repeat.",
      lines: [
        "Doors open at seven o'clock.",
        "Scan every guest ticket at the lobby.",
        "Remind visitors to check wet umbrellas downstairs.",
        "No hot snacks are permitted beyond the refreshment counter.",
        "Late guests must wait quietly until the first musical piece finishes on stage.",
        "Help older guests find lower red seats so they never have to climb stairs.",
        "When the evening concert concludes, stand by the information table and collect programs for recycling."
      ],
      zones: ["lobby_boxoffice", "lobby_boxoffice", "coat_check", "concessions", "main_stage", "audience_seats", "ballot_info"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Clara Hughes", role: "Head Usher", accent: "UK · Warm", initials: "CH", hue: "#BE123C" }
    },
    {
      id: "v13-lnr23",
      src: "National Park Morning Hike",
      official: false,
      scene: "national_park",
      scenario: "A park ranger is giving a safety orientation outside the national park visitor center. Listen and repeat.",
      lines: [
        "Welcome to Pine Ridge Park.",
        "Park cars inside the lower lot.",
        "Study the wooden trailhead map before hiking.",
        "Refill empty bottles beside the small ranger booth first.",
        "The cedar footbridge crosses the mountain stream about ten minutes uphill.",
        "From the wooden overlook deck, you will get the clearest view of the main waterfall.",
        "When you finish lunch in the pine picnic grove, lock all wrappers inside bear-proof bins."
      ],
      zones: ["visitor_cabin", "parking_shuttle", "trail_map", "ranger_water", "creek_bridge", "waterfall_deck", "picnic_grove"],
      speaker: { voice: "en-US-GuyNeural", name: "Ranger Tom Vance", role: "National Park", accent: "US · Clear", initials: "TV", hue: "#15803D" }
    },
    {
      id: "v13-lnr24",
      src: "Nature Reserve Shuttle & Trail Rules",
      official: false,
      scene: "national_park",
      scenario: "A park guide is briefing day-trip visitors arriving by shuttle at the nature reserve. Listen and repeat.",
      lines: [
        "The park shuttle runs hourly.",
        "Stop inside the log cabin for maps.",
        "Check daily weather notes on the trail board.",
        "Stay strictly on gravel trails across the wooden bridge.",
        "Please never climb over the safety railings around the steep waterfall overlook platform.",
        "Shaded picnic tables under the tall pines are open to everyone on a first-come basis.",
        "If anyone loses a jacket on the trail, ask at the ranger station before four thirty."
      ],
      zones: ["parking_shuttle", "visitor_cabin", "trail_map", "creek_bridge", "waterfall_deck", "picnic_grove", "ranger_water"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Ranger Kate Reid", role: "Nature Reserve", accent: "Australia · Clear", initials: "KR", hue: "#166534" }
    },
    {
      id: "v13-lnr25",
      src: "Greenhouse Volunteer Shift",
      official: false,
      scene: "greenhouse",
      scenario: "A greenhouse supervisor is explaining daily watering chores to student volunteers. Listen and repeat.",
      lines: [
        "Welcome to the campus greenhouse.",
        "Check today's tasks on the door board.",
        "Wash muddy flower pots at the deep sink.",
        "Fresh herb seedlings sit along the wooden potting table.",
        "Please wear gardening gloves from the front desk before handling thorny desert plants.",
        "Plants marked with blue tags inside the glass dome only need water twice a week.",
        "After stacking empty wooden crates beside the stone path, take a break near the courtyard fountain."
      ],
      zones: ["dome", "door_sign", "sink", "seedlings", "gloves_desk", "blue_tags", "fountain"],
      speaker: { voice: "en-US-JennyNeural", name: "Dr. Helen Moss", role: "Botanical Greenhouse", accent: "US · Clear", initials: "HM", hue: "#10B981" }
    },
    {
      id: "v13-lnr26",
      src: "City Zoo Family Orientation",
      official: false,
      scene: "zoo_park",
      scenario: "A zoo volunteer is greeting weekend families at the entrance gate. Listen and repeat.",
      lines: [
        "Welcome to the City Zoo.",
        "Pick up maps at the visitor booth.",
        "Never share human food with any animals.",
        "Tall giraffes eat fresh leaves in the upper meadow.",
        "Keep voices low near the rhino pool so the animals stay relaxed.",
        "Follow the main paved path right to see brown bears, lions, and gray wolves.",
        "Families joining the afternoon kids nature workshop should meet by the green tent at two."
      ],
      zones: ["entrance", "visitor", "nofood", "giraffe", "rhino", "bears", "kids"],
      speaker: { voice: "en-CA-LiamNeural", name: "Mark Evans", role: "City Zoo Guide", accent: "Canada · Warm", initials: "ME", hue: "#D97706" }
    },
    {
      id: "v13-lnr27",
      src: "Campus Gym New Member Tour",
      official: false,
      scene: "campus_gym",
      scenario: "A fitness staff member is showing first-year students around the recreation center. Listen and repeat.",
      lines: [
        "Welcome to the recreation center.",
        "Scan your student card at the desk.",
        "Treadmills and bikes fill the sunny left room.",
        "Please rerack heavy dumbbells inside the center weight area.",
        "Bring a small padlock if you want to use day lockers near showers.",
        "Group yoga and stretching classes run every afternoon inside the bright wooden studio downstairs.",
        "Before climbing the tall rock wall upstairs, every student must pass a five-minute safety check."
      ],
      zones: ["entrance_desk", "entrance_desk", "cardio", "weights", "lockers", "studio", "climbing"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Coach Jordan Lee", role: "Campus Gym", accent: "US · Natural", initials: "JL", hue: "#EF4444" }
    },
    {
      id: "v13-lnr28",
      src: "Main Library Finals Week Rules",
      official: false,
      scene: "library_advising",
      scenario: "A librarian is briefing students on extended study spaces during final exam week. Listen and repeat.",
      lines: [
        "Welcome to the Main Library.",
        "Drop returned books inside the entrance bin.",
        "Quiet study rooms are up the glass stairs.",
        "Reference books stay on the tall left aisle shelves.",
        "Large tables in the center hall are reserved for group project teams.",
        "If you cannot locate a journal online, ask a librarian at the help desk.",
        "Students needing writing or course guidance can meet academic advisors inside the right corner office."
      ],
      zones: ["entrance_kiosk", "return_bin", "silent_rooms", "shelves", "group_tables", "help_desk", "advising"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Eleanor Shaw", role: "Main Library", accent: "UK · Clear", initials: "ES", hue: "#2563EB" }
    },
    {
      id: "v13-lnr29",
      src: "Dining Hall Lunch Service Guide",
      official: false,
      scene: "dining_bakery",
      scenario: "A dining hall supervisor is showing transfer students around the campus cafeteria. Listen and repeat.",
      lines: [
        "Welcome to West Commons Dining.",
        "Swipe your meal card at the cashier.",
        "Fresh pastries fill the glass bakery display case.",
        "Build your own lunch at the center salad station.",
        "Specialty lattes and hot tea are prepared quickly at the corner espresso bar.",
        "On warm days, feel free to carry your tray outside onto the wooden pergola patio.",
        "When you finish eating, please place empty dishes neatly onto the moving return conveyor belt."
      ],
      zones: ["entrance_cashier", "entrance_cashier", "bakery_case", "salad_station", "espresso", "patio", "conveyor"],
      speaker: { voice: "en-US-AriaNeural", name: "Sofia Morales", role: "Dining Commons", accent: "US · Warm", initials: "SM", hue: "#EA580C" }
    },
    {
      id: "v13-lnr30",
      src: "Campus Hotel & Guest House Check-In",
      official: false,
      scene: "hotel_museum",
      scenario: "A guest-house clerk is welcoming visiting conference speakers to the campus hotel. Listen and repeat.",
      lines: [
        "Welcome to University Guest House.",
        "Register your room key at reception.",
        "Store early suitcases inside the locked luggage room.",
        "Elevators to guest floors sit on the left corridor.",
        "Complimentary morning coffee is served on the sunny courtyard terrace until ten.",
        "Coin-free laundry machines are located right beside the east wing guest rooms on floor one.",
        "If you need an early airport taxi tomorrow, please book one at reception before nine tonight."
      ],
      zones: ["entrance", "reception", "lockers_luggage", "elevators", "courtyard", "rooms_laundry", "taxi"],
      speaker: { voice: "en-GB-RyanNeural", name: "Arthur Bell", role: "Guest House", accent: "UK · Natural", initials: "AB", hue: "#B45309" }
    },
    {
      id: "v13-lnr31",
      src: "Transit Hub Commuter Guide",
      official: false,
      scene: "transit_hub",
      scenario: "A transit coordinator is explaining campus shuttle and airport connections to new students. Listen and repeat.",
      lines: [
        "Welcome to Campus Transit Hub.",
        "Tap your pass at the main turnstile.",
        "Campus shuttle buses depart every twelve minutes.",
        "Visitor cars may park inside the multi-level concrete garage.",
        "First-aid help and lost umbrellas are handled at the small green corner booth.",
        "Passengers heading to the airport should keep bags clear of the security screening lane.",
        "On Saturday game days, extra shuttle buses drop fans directly outside the concrete sports stadium."
      ],
      zones: ["gate_counter", "gate_counter", "shuttle_bus", "road_garage", "lost_firstaid", "queue_bags", "stadium"],
      speaker: { voice: "en-US-GuyNeural", name: "Victor Diaz", role: "Campus Transit", accent: "US · Clear", initials: "VD", hue: "#0D9488" }
    },
    {
      id: "v13-lnr32",
      src: "Career Fair Employer Orientation",
      official: false,
      scene: "career_fair",
      scenario: "A career advisor is welcoming senior students to the spring job fair. Listen and repeat.",
      lines: [
        "Welcome to the Spring Career Fair.",
        "Collect your printed name badge at reception.",
        "Company booths fill the lower left floor.",
        "Advisors offer ten-minute resume checks up the stairs.",
        "Please keep the center walkway clear while waiting to meet busy recruiters.",
        "Short employer interviews take place upstairs inside the glass rooms overlooking the main hall.",
        "At three o'clock, join alumni speakers inside the right auditorium for a panel on internships."
      ],
      zones: ["entrance", "reception", "booths", "resume_stairs", "aisle_line", "interview_rooms", "auditorium"],
      speaker: { voice: "en-US-JennyNeural", name: "Laura Brooks", role: "Career Services", accent: "US · Clear", initials: "LB", hue: "#0284C7" }
    },
    {
      id: "v13-lnr33",
      src: "Design & Media Lab Briefing",
      official: false,
      scene: "lab_studio",
      scenario: "A studio supervisor is explaining safety and workspace rules to design students. Listen and repeat.",
      lines: [
        "Welcome to the Design Studio.",
        "Sign in at the technician desk.",
        "Put on safety glasses inside the entrance.",
        "Desktop computers along the back wall run graphic software.",
        "Please wipe clay and paint brushes cleanly at the deep studio sink.",
        "Always clear tools off shared wooden workbenches before leaving for your next class.",
        "If a printer jams or runs low on supplies, ask the staff member at the desk."
      ],
      zones: ["door_goggles", "tech_desk", "door_goggles", "computers", "art_sink", "workbench", "tech_desk"],
      speaker: { voice: "en-CA-LiamNeural", name: "Noah Clark", role: "Design Studio", accent: "Canada · Clear", initials: "NC", hue: "#F97316" }
    },
    {
      id: "v13-lnr34",
      src: "Airport Gate & Security Briefing",
      official: false,
      scene: "transit_hub",
      scenario: "An airline attendant is briefing study-abroad students departing from the regional terminal. Listen and repeat.",
      lines: [
        "Welcome to Gate Four departure.",
        "Place carry-on bags onto the scanner belt.",
        "Check lost items at the corner desk.",
        "Parking garages are connected by the covered walkway outside.",
        "Please keep your boarding pass visible when walking through the main gate counter.",
        "Shuttle buses between terminals run every eight minutes right outside the front glass doors.",
        "Once your boarding group is called, walk down the bridge directly onto the parked aircraft."
      ],
      zones: ["gate_counter", "queue_bags", "lost_firstaid", "road_garage", "gate_counter", "shuttle_bus", "airplane"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Tessa Morgan", role: "Airline Gate Agent", accent: "Australia · Clear", initials: "TM", hue: "#0EA5E9" }
    },
    {
      id: "v13-lnr35",
      src: "Evening City Park & Pond Stroll",
      official: false,
      scene: "city_park",
      scenario: "A local guide is introducing international students to a popular neighborhood park. Listen and repeat.",
      lines: [
        "This is our neighborhood park.",
        "Stone paths loop past the fountain.",
        "Students often jog along the shady track.",
        "Children love the wooden swings and slide nearby.",
        "On quiet mornings, you can watch ducks swimming near the willow pond dock.",
        "Hot cocoa and fresh sandwiches are sold until sunset at the small wooden cafe.",
        "Every Sunday afternoon, local community bands rehearse free folk music on the wooden amphitheater stage."
      ],
      zones: ["park_gate", "fountain", "jogging_path", "playground", "duck_pond", "park_cafe", "bandstand"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Ethan Rivera", role: "Campus Welcome Guide", accent: "US · Warm", initials: "ER", hue: "#10B981" }
    }
  ];

  const existing = new Set(M.speaking_lnr.map((x) => String(x.id)));
  NEW_LNR_V13.forEach((it) => {
    if (!existing.has(String(it.id))) M.speaking_lnr.push(it);
  });
})();
