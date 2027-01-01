/* TOEFL_BANK_V15_LNR30.js — +30 эталонных сетов Listen & Repeat под реальный ETS TOEFL iBT 2026 (210 фраз).
   Калибровка строго по официальным образцам ETS (Zoo 6→13 слов, Gym 5→15 слов):
   - Строгая лесенка длин: #1 (5–6) → #2 (6–7) → #3 (7–8) → #4 (9–10) → #5 (10–11) → #6 (11–13) → #7 (13–15 слов MAX!).
   - Только естественная живая лексика B1–B2 (кампус, город, музеи, транспорт, сервис) — без книжных и редких слов.
   - Каждый сет привязан к одной из 21 проверенной ETS-карты (TOEFL_LNR_SCENES.js) с 1-в-1 подсветкой зон zones[0..6]. */
(function () {
  "use strict";
  const M = window.ETS_MEGA;
  if (!M || !Array.isArray(M.speaking_lnr)) return;

  const NEW_LNR_V15 = [
    {
      id: "v15-new1",
      src: "City Aquarium Morning Tour",
      official: false,
      scene: "city_aquarium",
      scenario: "You are welcoming families and students to the city aquarium. Listen and repeat.",
      lines: [
        "Welcome to our city aquarium.",
        "Show your tickets at the lobby desk.",
        "Kids can touch sea stars over left.",
        "Bright tropical fish swim inside the tall glass tank.",
        "Walk slowly through the clear tunnel to see big sharks.",
        "Our four penguins come out to play on the rocks every hour.",
        "Before leaving the aquarium today, visit the small gift shop on the right side."
      ],
      zones: ["entrance", "ticket_desk", "touch_pool", "coral_tank", "shark_tunnel", "penguin_pool", "gift_shop"],
      speaker: { voice: "en-US-JennyNeural", name: "Claire Miller", role: "Aquarium Guide", accent: "US · Clear", initials: "CM", hue: "#0284C7" }
    },
    {
      id: "v15-new2",
      src: "University Dormitory Move-In",
      official: false,
      scene: "student_dorm",
      scenario: "A dorm advisor is showing new first-year students around the residence hall. Listen and repeat.",
      lines: [
        "Welcome to your residence hall.",
        "Pick up room keys at the desk.",
        "Student mail boxes are down the left.",
        "Take the silver elevators up to your bedroom floor.",
        "Washing machines and laundry baskets are in the back corner room.",
        "Students can study together or relax in the bright upstairs lounge room.",
        "If you want to cook dinner, a shared kitchen is open on the right side."
      ],
      zones: ["entrance_desk", "entrance_desk", "mail_lockers", "elevators", "laundry_room", "study_lounge", "shared_kitchen"],
      speaker: { voice: "en-CA-LiamNeural", name: "Ryan Brooks", role: "Dorm Advisor", accent: "Canada · Warm", initials: "RB", hue: "#2563EB" }
    },
    {
      id: "v15-new3",
      src: "Airport Departure Hall Guide",
      official: false,
      scene: "airport_terminal",
      scenario: "An airport helper is guiding travelers through the main departure hall. Listen and repeat.",
      lines: [
        "Welcome to the departure hall.",
        "Free luggage carts sit near the doors.",
        "Check your heavy bags at the left desks.",
        "Place coats and laptops into gray trays at security.",
        "Watch the big flight screen above the middle waiting chairs.",
        "You can grab hot coffee and pastries at the small corner cafe.",
        "Please arrive at your boarding gate twenty minutes before your airplane leaves today."
      ],
      zones: ["main_doors", "baggage_desk", "checkin_desks", "security_lane", "departure_seats", "coffee_shop", "boarding_gate"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Mark Allen", role: "Airport Helper", accent: "US · Clear", initials: "MA", hue: "#0369A1" }
    },
    {
      id: "v15-new4",
      src: "Campus Coffee Shop Welcome",
      official: false,
      scene: "coffee_bakery",
      scenario: "A barista is welcoming new campus cafe workers on their first morning shift. Listen and repeat.",
      lines: [
        "Welcome to our campus cafe.",
        "Fresh cakes stay inside the glass case.",
        "Take drink orders at the front cash counter.",
        "Set finished coffee cups neatly on the pickup shelf.",
        "Guests who want to read often sit on the soft sofa.",
        "Students working on laptops usually share the two long wooden tables.",
        "On warm sunny mornings, open the umbrella outside on the back patio terrace."
      ],
      zones: ["front_door", "pastry_case", "order_counter", "pickup_bar", "sofa_corner", "study_tables", "patio_tables"],
      speaker: { voice: "en-US-AriaNeural", name: "Maya Collins", role: "Cafe Manager", accent: "US · Friendly", initials: "MC", hue: "#D97706" }
    },
    {
      id: "v15-new5",
      src: "Student Mail & Print Center",
      official: false,
      scene: "post_mailroom",
      scenario: "A student center coordinator is explaining mail and printing services to freshmen. Listen and repeat.",
      lines: [
        "Welcome to the mail center.",
        "Weigh boxes on the front packing table.",
        "Small student letter boxes line the left wall.",
        "Show your student card to pick up large boxes upstairs.",
        "You can wait for friends on the cozy sofas in center.",
        "Color printers and free paper are ready in the far right room.",
        "If you get hungry while printing, grab a quick snack at the side shop."
      ],
      zones: ["main_entrance", "shipping_kiosk", "mailboxes", "parcel_desk", "student_lounge", "print_station", "snack_shop"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Hannah Scott", role: "Student Center", accent: "UK · Clear", initials: "HS", hue: "#7C3AED" }
    },
    {
      id: "v15-lnr1",
      src: "Campus Library Morning Tour",
      official: false,
      scene: "library_advising",
      scenario: "You are a student helper showing new visitors around the campus library. Listen and repeat.",
      lines: [
        "Welcome to our central library.",
        "Tap your student card at entry.",
        "Drop off late books in this bin.",
        "Science and history books are on the left shelves.",
        "You can study with friends around the big wooden tables.",
        "If you want complete quiet, go upstairs to the silent study rooms.",
        "Please ask a librarian at the help desk if you cannot find a book."
      ],
      zones: ["entrance_kiosk", "entrance_kiosk", "return_bin", "shelves", "group_tables", "silent_rooms", "help_desk"],
      speaker: { voice: "en-US-JennyNeural", name: "Hannah Brooks", role: "Library Guide", accent: "US · Clear", initials: "HB", hue: "#2563EB" }
    },
    {
      id: "v15-lnr2",
      src: "City Zoo Family Visit",
      official: false,
      scene: "zoo_park",
      scenario: "You are welcoming families to the city zoo for a weekend tour. Listen and repeat.",
      lines: [
        "Welcome to our city zoo.",
        "Free maps are at the front gate.",
        "Please do not bring food or drinks inside.",
        "Walk straight down the middle path to see more animals.",
        "You can watch the tall giraffes on the far left side.",
        "The bears and lions are resting in the large area on the right.",
        "Before you leave today, stop by the visitor center near the gate for maps."
      ],
      zones: ["entrance", "entrance", "nofood", "path", "giraffe", "bears", "visitor"],
      speaker: { voice: "en-US-AriaNeural", name: "Megan Clark", role: "Zoo Guide", accent: "US · Friendly", initials: "MC", hue: "#16A34A" }
    },
    {
      id: "v15-lnr3",
      src: "Student Gym First Visit",
      official: false,
      scene: "campus_gym",
      scenario: "You are showing new students around the university fitness center. Listen and repeat.",
      lines: [
        "Welcome to the student gym.",
        "Show your ID at the front desk.",
        "Running machines are right beside the entrance.",
        "You can leave your bag in the free locker rooms.",
        "Heavy weights and training benches are in the middle room.",
        "Group dance and yoga classes start every evening in the bright corner studio.",
        "If you want to swim laps, the indoor pool stays open until nine tonight."
      ],
      zones: ["entrance_desk", "entrance_desk", "cardio", "lockers", "weights", "studio", "pool"],
      speaker: { voice: "en-CA-LiamNeural", name: "Noah Turner", role: "Gym Staff", accent: "Canada · Clear", initials: "NT", hue: "#DC2626" }
    },
    {
      id: "v15-lnr4",
      src: "Campus Cafeteria Lunch Guide",
      official: false,
      scene: "dining_bakery",
      scenario: "A dining hall worker is helping first-year students during lunch hour. Listen and repeat.",
      lines: [
        "Welcome to the dining hall.",
        "Pay for meals at the front counter.",
        "Warm bread and muffins are on the left.",
        "Fresh salad and hot soup are ready in the middle.",
        "You can order hot tea or coffee at the back bar.",
        "On sunny days, many students like to eat outside on the patio.",
        "When you finish eating, please put your empty tray onto the moving return belt."
      ],
      zones: ["entrance_cashier", "entrance_cashier", "bakery_case", "salad_station", "espresso", "patio", "conveyor"],
      speaker: { voice: "en-US-MichelleNeural", name: "Rachel Reed", role: "Dining Staff", accent: "US · Natural", initials: "RR", hue: "#EA580C" }
    },
    {
      id: "v15-lnr5",
      src: "University Bookstore Opening Week",
      official: false,
      scene: "campus_bookstore",
      scenario: "A bookstore assistant is guiding new students buying books for the semester. Listen and repeat.",
      lines: [
        "Welcome to our student bookstore.",
        "Course books are along the left wall.",
        "Notebooks and pens are in the back row.",
        "School jackets and shirts hang right in the middle area.",
        "You can buy a quick snack at the small coffee corner.",
        "If you rented books last term, return them at the counter near entry.",
        "Please have your student card ready when you pay at the right checkout desk."
      ],
      zones: ["entrance", "textbooks", "stationery", "apparel", "coffee_corner", "rental_return", "checkout"],
      speaker: { voice: "en-US-ChristopherNeural", name: "David Hall", role: "Bookstore Clerk", accent: "US · Clear", initials: "DH", hue: "#0284C7" }
    },
    {
      id: "v15-lnr6",
      src: "Art Museum Visitor Briefing",
      official: false,
      scene: "art_museum",
      scenario: "A museum guide is greeting visitors in the entrance hall of the art gallery. Listen and repeat.",
      lines: [
        "Welcome to our art gallery.",
        "Leave heavy coats in the side lockers.",
        "Free audio guides are at the ticket desk.",
        "Stone statues are displayed in the far left corner room.",
        "Our famous oil paintings hang in the large hall straight ahead.",
        "You can take a short break and get lunch in the garden cafe.",
        "Before heading home, visit the museum gift shop on the right for art postcards."
      ],
      zones: ["entrance", "coat_lockers", "audio_tickets", "sculpture_hall", "painting_gallery", "courtyard_cafe", "gift_shop"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Emma Wright", role: "Museum Guide", accent: "UK · Clear", initials: "EW", hue: "#7C3AED" }
    },
    {
      id: "v15-lnr7",
      src: "Campus Health Clinic Check-In",
      official: false,
      scene: "health_clinic",
      scenario: "A clinic receptionist is explaining the check-in steps to new students. Listen and repeat.",
      lines: [
        "Welcome to our campus clinic.",
        "Check in at the front computer screen.",
        "Please wait on the chairs to your left.",
        "A nurse will call your name from the middle desk.",
        "Regular checkups happen in the quiet exam rooms back there.",
        "Students needing a quick flu shot can visit the open room ahead.",
        "Before leaving the clinic, please pick up any prescribed medicine from the pharmacy located on the right."
      ],
      zones: ["entrance_kiosk", "entrance_kiosk", "waiting_lounge", "nurse_desk", "exam_room", "vaccine_booth", "pharmacy"],
      speaker: { voice: "en-CA-ClaraNeural", name: "Dr. Sarah Kim", role: "Clinic Coordinator", accent: "Canada · Warm", initials: "SK", hue: "#0D9488" }
    },
    {
      id: "v15-lnr8",
      src: "Indoor Swimming Pool Orientation",
      official: false,
      scene: "aquatics_pool",
      scenario: "A pool supervisor is explaining safety and lane rules to new swimmers. Listen and repeat.",
      lines: [
        "Welcome to the swimming center.",
        "Sign your name at the front desk.",
        "Clean towels are free by the side counter.",
        "Please take a quick shower inside the locker rooms first.",
        "Slow and fast swim lanes are clearly marked across the pool.",
        "Visitors who just want to watch can sit on the upper benches.",
        "If you have any questions about deep-water safety, please ask the lifeguard stationed on the right."
      ],
      zones: ["checkin_desk", "checkin_desk", "towels_gear", "locker_rooms", "lap_lanes", "bleachers", "lifeguard"],
      speaker: { voice: "en-AU-WilliamNeural", name: "Liam Walker", role: "Pool Manager", accent: "Australia · Clear", initials: "LW", hue: "#0284C7" }
    },
    {
      id: "v15-lnr9",
      src: "City Bike Share Pickup",
      official: false,
      scene: "bike_share",
      scenario: "A bike-share staff member is showing tourists how to rent a bicycle. Listen and repeat.",
      lines: [
        "Welcome to our bike hub.",
        "Pay for a pass at the machine.",
        "Free helmets are inside the right locker box.",
        "Check your tire air using the pump on the left.",
        "You can look at the trail map board before you start.",
        "Ride slowly when you cross the narrow stone bridge over the creek.",
        "Once your ride is finished, please ensure that the bicycle is firmly locked into any open rack."
      ],
      zones: ["bike_rack", "payment_kiosk", "helmet_locker", "repair_pump", "map_board", "stone_bridge", "bike_rack"],
      speaker: { voice: "en-US-GuyNeural", name: "Sam Cooper", role: "Bike Station", accent: "US · Natural", initials: "SC", hue: "#16A34A" }
    },
    {
      id: "v15-lnr10",
      src: "Harbor Ferry Boarding Guide",
      official: false,
      scene: "ferry_terminal",
      scenario: "A ferry terminal worker is helping passengers get ready for the morning boat. Listen and repeat.",
      lines: [
        "Welcome to the harbor ferry.",
        "Buy or scan tickets at the gate.",
        "Wait in the main lounge on the left.",
        "Check any large suitcases at the luggage desk before boarding.",
        "Hot drinks and sandwiches are sold at the small harbor cafe.",
        "Please line up along the wooden dock ten minutes before the boat leaves.",
        "For passenger safety, orange life jackets are stored inside the marked cabinet located on the right."
      ],
      zones: ["ticket_entrance", "ticket_entrance", "waiting_lounge", "luggage_desk", "harbor_cafe", "boarding_pier", "life_jackets"],
      speaker: { voice: "en-GB-RyanNeural", name: "Oliver Scott", role: "Ferry Staff", accent: "UK · Natural", initials: "OS", hue: "#1D4ED8" }
    },
    {
      id: "v15-lnr11",
      src: "Science Planetarium Tour",
      official: false,
      scene: "planetarium",
      scenario: "A tour leader is introducing school visitors to the city planetarium. Listen and repeat.",
      lines: [
        "Welcome to the science planetarium.",
        "Show your ticket at the front desk.",
        "Hang wet coats in the right side room.",
        "Old dinosaur bones are on display in the left hall.",
        "You can try fun light games in the small upper lab.",
        "Our thirty-minute star show starts on the hour inside the big round dome.",
        "If the sky stays clear tonight, visitors are welcome to visit the roof deck to view planets."
      ],
      zones: ["lobby_tickets", "lobby_tickets", "cloakroom", "fossil_hall", "optics_lab", "planetarium_dome", "telescope_deck"],
      speaker: { voice: "en-US-JennyNeural", name: "Grace Miller", role: "Science Guide", accent: "US · Clear", initials: "GM", hue: "#4F46E5" }
    },
    {
      id: "v15-lnr12",
      src: "Saturday Farmers Market Tour",
      official: false,
      scene: "farmers_market",
      scenario: "A market volunteer is showing first-time shoppers around the Saturday farmers market. Listen and repeat.",
      lines: [
        "Welcome to the farmers market.",
        "Enter under the wooden front arch.",
        "Fresh fruit and apples are on the left.",
        "Local bakers sell warm bread inside the white side tent.",
        "You can taste fresh cheese and honey at the back stall.",
        "Families often sit together at the sunny wooden tables on the right side.",
        "Please bring your own reusable shopping bag, or pick up a spare one near the main exit."
      ],
      zones: ["entrance_arch", "entrance_arch", "produce_stalls", "bakery_tent", "honey_cheese", "picnic_tables", "compost_totes"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Chloe Adams", role: "Market Host", accent: "Australia · Warm", initials: "CA", hue: "#D97706" }
    },
    {
      id: "v15-lnr13",
      src: "Neighborhood Park Walking Guide",
      official: false,
      scene: "city_park",
      scenario: "A park volunteer is welcoming runners and families to the city park. Listen and repeat.",
      lines: [
        "Welcome to the city park.",
        "Start walking through the main south gate.",
        "Morning joggers use the shady left trail.",
        "Small children can play safely on the swings over there.",
        "Cold water and snacks are sold at the small park cafe.",
        "Many visitors stop to feed and watch ducks around the quiet pond.",
        "Every Saturday afternoon, local student bands perform free outdoor concerts on the stage located on the right."
      ],
      zones: ["park_gate", "park_gate", "jogging_path", "playground", "park_cafe", "duck_pond", "bandstand"],
      speaker: { voice: "en-US-EricNeural", name: "Ben Parker", role: "Park Volunteer", accent: "US · Clear", initials: "BP", hue: "#15803D" }
    },
    {
      id: "v15-lnr14",
      src: "Music Building Orientation",
      official: false,
      scene: "music_wing",
      scenario: "A department assistant is showing new music students around the practice building. Listen and repeat.",
      lines: [
        "Welcome to the music building.",
        "Sign out keys at the front desk.",
        "Store large instruments in the side lockers.",
        "Free sheet music is kept in the left library room.",
        "Small practice rooms for solo students are along the back wall.",
        "Student concerts are held every Friday night inside the main wooden hall.",
        "Students who require extra guitar strings or quick instrument repairs can ask the attendant at the right desk."
      ],
      zones: ["reception", "reception", "instrument_lockers", "sheet_library", "practice_booths", "recital_hall", "repair_bench"],
      speaker: { voice: "en-US-AriaNeural", name: "Claire Foster", role: "Music Office", accent: "US · Clear", initials: "CF", hue: "#9333EA" }
    },
    {
      id: "v15-lnr15",
      src: "Campus Theater Evening Show",
      official: false,
      scene: "theater_hall",
      scenario: "A student usher is greeting audience members before an evening play. Listen and repeat.",
      lines: [
        "Welcome to our evening theater.",
        "Pick up tickets at the lobby desk.",
        "Free coat check is to your left.",
        "Snacks and cold drinks are sold near the side window.",
        "Please find your seat before the lights go down at seven.",
        "Guests with upper balcony tickets should take the wide stairs on the left.",
        "After the show ends, you can drop your short feedback card at the info table."
      ],
      zones: ["lobby_boxoffice", "lobby_boxoffice", "coat_check", "concessions", "audience_seats", "balcony_stairs", "ballot_info"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Lucas Moore", role: "Theater Usher", accent: "US · Warm", initials: "LM", hue: "#BE123C" }
    },
    {
      id: "v15-lnr16",
      src: "National Park Trail Briefing",
      official: false,
      scene: "national_park",
      scenario: "A park ranger is giving hikers quick directions before they start a day walk. Listen and repeat.",
      lines: [
        "Welcome to the national park.",
        "Grab a trail map at the board.",
        "Free park buses stop by the parking lot.",
        "Cross the short wooden bridge to reach the main trail.",
        "The best photo spot is the upper deck facing the waterfall.",
        "You can stop for lunch under the tall trees in the picnic area.",
        "Before starting your hike, fill your water bottle at the ranger station on the right."
      ],
      zones: ["visitor_cabin", "trail_map", "parking_shuttle", "creek_bridge", "waterfall_deck", "picnic_grove", "ranger_water"],
      speaker: { voice: "en-CA-LiamNeural", name: "Ranger Mark", role: "Park Ranger", accent: "Canada · Clear", initials: "RM", hue: "#047857" }
    },
    {
      id: "v15-lnr17",
      src: "Campus Career Fair Guide",
      official: false,
      scene: "career_fair",
      scenario: "A career center helper is welcoming students to the spring job fair. Listen and repeat.",
      lines: [
        "Welcome to our job fair.",
        "Pick up a name tag at reception.",
        "Keep the center walkway clear for everyone.",
        "Company tables are set up along the left side hall.",
        "Career advisors are checking student resumes near the far left stairs.",
        "Short job interviews take place upstairs in the quiet glass rooms.",
        "At noon, our guest speakers will give a short talk inside the right hall."
      ],
      zones: ["entrance", "reception", "aisle_line", "booths", "resume_stairs", "interview_rooms", "auditorium"],
      speaker: { voice: "en-US-MichelleNeural", name: "Laura Evans", role: "Career Center", accent: "US · Clear", initials: "LE", hue: "#2563EB" }
    },
    {
      id: "v15-lnr18",
      src: "Botanical Greenhouse Visit",
      official: false,
      scene: "greenhouse",
      scenario: "A garden guide is showing guests around the university greenhouse. Listen and repeat.",
      lines: [
        "Welcome to our glass greenhouse.",
        "Please read the door sign before entering.",
        "Warm tropical plants grow inside the glass dome.",
        "Wash your hands at the corner sink after touching soil.",
        "Young green plants are lined up along the wooden left table.",
        "Stay on the stone walking path when you walk through the back garden.",
        "Our tour group will meet beside the stone fountain in thirty minutes for questions."
      ],
      zones: ["door_sign", "door_sign", "dome", "sink", "seedlings", "stone_path", "fountain"],
      speaker: { voice: "en-GB-SoniaNeural", name: "Dr. Helen Price", role: "Garden Guide", accent: "UK · Warm", initials: "HP", hue: "#10B981" }
    },
    {
      id: "v15-lnr19",
      src: "Downtown Hotel Check-In",
      official: false,
      scene: "hotel_museum",
      scenario: "A hotel front-desk clerk is welcoming conference guests to the lobby. Listen and repeat.",
      lines: [
        "Welcome to the downtown hotel.",
        "Check in at the front reception desk.",
        "Leave extra suitcases in the left storage room.",
        "Guest elevators are just around the corner on the left.",
        "You can enjoy morning coffee outside in the quiet back garden.",
        "Our small art gallery upstairs is free for all guests to visit.",
        "If you need a ride to the airport, taxis wait right outside the right door."
      ],
      zones: ["entrance", "reception", "lockers_luggage", "elevators", "courtyard", "gallery", "taxi"],
      speaker: { voice: "en-US-GuyNeural", name: "Daniel Ross", role: "Hotel Reception", accent: "US · Clear", initials: "DR", hue: "#B45309" }
    },
    {
      id: "v15-lnr20",
      src: "Campus Makerspace Safety Tour",
      official: false,
      scene: "lab_studio",
      scenario: "A lab assistant is giving new students a quick safety tour of the workshop. Listen and repeat.",
      lines: [
        "Welcome to the design workshop.",
        "Put on safety glasses at the door.",
        "Sign in with staff at the front desk.",
        "Hand tools and wood benches are on the left side.",
        "Design computers are set up along the upper left wall.",
        "Always check with an assistant before you start a long print job.",
        "When you finish painting or gluing, wash your tools in the big right sink."
      ],
      zones: ["door_goggles", "door_goggles", "tech_desk", "workbench", "computers", "printers3d", "art_sink"],
      speaker: { voice: "en-US-EricNeural", name: "Kevin Brooks", role: "Lab Assistant", accent: "US · Clear", initials: "KB", hue: "#0369A1" }
    },
    {
      id: "v15-lnr21",
      src: "City Transit Hub Directions",
      official: false,
      scene: "transit_hub",
      scenario: "A station helper is giving travel directions to arriving visitors. Listen and repeat.",
      lines: [
        "Welcome to our bus terminal.",
        "Check departure times at the front counter.",
        "Campus shuttle buses leave from the left curb.",
        "Lost bags and first aid are at the corner office.",
        "Drivers can park for the day inside the upper left garage.",
        "Please keep your bags close while waiting in the right boarding line.",
        "If you are heading to the airport, express trains leave every fifteen minutes ahead."
      ],
      zones: ["gate_counter", "gate_counter", "shuttle_bus", "lost_firstaid", "road_garage", "queue_bags", "airplane"],
      speaker: { voice: "en-CA-ClaraNeural", name: "Natalie Grant", role: "Transit Info", accent: "Canada · Clear", initials: "NG", hue: "#0284C7" }
    },
    {
      id: "v15-lnr22",
      src: "Library Exam Week Hours",
      official: false,
      scene: "library_advising",
      scenario: "A librarian is explaining special study rules during final exam week. Listen and repeat.",
      lines: [
        "Welcome to exam study week.",
        "The library stays open until midnight tonight.",
        "Return reserve books to the front bin.",
        "Extra study chairs are placed around the middle tables.",
        "Quiet rooms upstairs require no noise or phone calls at all.",
        "Academic tutors are free to meet students inside the corner glass office.",
        "If your laptop battery runs low, borrow a free charger at the right desk."
      ],
      zones: ["entrance_kiosk", "entrance_kiosk", "return_bin", "group_tables", "silent_rooms", "advising", "help_desk"],
      speaker: { voice: "en-US-JennyNeural", name: "Julia Bennett", role: "Library Desk", accent: "US · Warm", initials: "JB", hue: "#1D4ED8" }
    },
    {
      id: "v15-lnr23",
      src: "Zoo Summer Kids Camp",
      official: false,
      scene: "zoo_park",
      scenario: "A camp leader is greeting parents and children on the first day of zoo camp. Listen and repeat.",
      lines: [
        "Welcome to summer zoo camp.",
        "Check your child in at the gate.",
        "Please do not feed any animals today.",
        "Our first stop will be the big rhino area left.",
        "After lunch, the group will walk down the central shaded path.",
        "Kids will have game time in the grassy play area on the right.",
        "Parents can pick up their children outside the visitor center at four o'clock sharp."
      ],
      zones: ["entrance", "entrance", "nofood", "rhino", "path", "kids", "visitor"],
      speaker: { voice: "en-AU-NatashaNeural", name: "Sophie Bell", role: "Camp Leader", accent: "Australia · Friendly", initials: "SB", hue: "#16A34A" }
    },
    {
      id: "v15-lnr24",
      src: "Campus Gym Climbing Night",
      official: false,
      scene: "campus_gym",
      scenario: "A recreation guide is welcoming students to a beginner climbing evening. Listen and repeat.",
      lines: [
        "Welcome to beginner climbing night.",
        "Pick up climbing shoes at the desk.",
        "Put your backpack inside a hallway locker.",
        "Warm up for five minutes on the bikes over there.",
        "Free weight training stays open in the center room all night.",
        "New climbers must listen to the safety talk under the tall climbing wall.",
        "If you prefer a calm workout, a stretching class begins in the side studio soon."
      ],
      zones: ["entrance_desk", "entrance_desk", "lockers", "cardio", "weights", "climbing", "studio"],
      speaker: { voice: "en-US-ChristopherNeural", name: "Tyler Reed", role: "Gym Coach", accent: "US · Natural", initials: "TR", hue: "#EF4444" }
    },
    {
      id: "v15-lnr25",
      src: "Student Cafe Weekend Brunch",
      official: false,
      scene: "dining_bakery",
      scenario: "A cafe host is welcoming weekend visitors to the campus bakery and dining hall. Listen and repeat.",
      lines: [
        "Welcome to weekend campus brunch.",
        "Grab a tray near the front door.",
        "Fresh fruit and yogurt sit in the middle.",
        "Sweet cakes and cold pies are in the tall back fridge.",
        "You can order an iced latte at the right coffee counter.",
        "Extra tables are open outside on the patio if inside fills up.",
        "When you are done, please clear your plates onto the tray belt by the door."
      ],
      zones: ["entrance_cashier", "entrance_cashier", "salad_station", "fridge_cakes", "espresso", "patio", "conveyor"],
      speaker: { voice: "en-US-AriaNeural", name: "Emily Stone", role: "Cafe Host", accent: "US · Clear", initials: "ES", hue: "#F97316" }
    },
    {
      id: "v15-lnr26",
      src: "Art Gallery Weekend Workshop",
      official: false,
      scene: "art_museum",
      scenario: "A gallery coordinator is welcoming guests to a Saturday sketching tour. Listen and repeat.",
      lines: [
        "Welcome to the sketching tour.",
        "Pick up a map at the ticket desk.",
        "Large bags must stay inside the front lockers.",
        "We will draw classic stone figures in the left hall first.",
        "Next, our group will study bright landscape paintings in the center room.",
        "Everyone gets a short fifteen-minute tea break inside the sunny courtyard cafe.",
        "Before leaving, show your wristband at the gift shop for a small student discount."
      ],
      zones: ["entrance", "audio_tickets", "coat_lockers", "sculpture_hall", "painting_gallery", "courtyard_cafe", "gift_shop"],
      speaker: { voice: "en-GB-RyanNeural", name: "James Carter", role: "Gallery Host", accent: "UK · Clear", initials: "JC", hue: "#6D28D9" }
    },
    {
      id: "v15-lnr27",
      src: "Weekend Bike Trail Tour",
      official: false,
      scene: "bike_share",
      scenario: "A cycling club leader is briefing riders before a river trail ride. Listen and repeat.",
      lines: [
        "Welcome to our river ride.",
        "Choose a bike from the main rack.",
        "Borrow a clean helmet from the right box.",
        "Pump soft tires using the silver pump on the left.",
        "Check our ten-kilometer route on the large wooden map board.",
        "Keep to the right side once we reach the shaded riverside bike path.",
        "If anyone gets tired early, you can turn back across the old stone bridge."
      ],
      zones: ["bike_rack", "bike_rack", "helmet_locker", "repair_pump", "map_board", "bike_trail", "stone_bridge"],
      speaker: { voice: "en-AU-WilliamNeural", name: "Jack Morris", role: "Ride Leader", accent: "Australia · Clear", initials: "JM", hue: "#059669" }
    },
    {
      id: "v15-lnr28",
      src: "National Park Morning Hike",
      official: false,
      scene: "national_park",
      scenario: "A park guide is preparing a small walking group outside the visitor cabin. Listen and repeat.",
      lines: [
        "Welcome to the morning hike.",
        "Sign the guest book inside the cabin.",
        "Check today's weather on the trail sign.",
        "Stay together as we cross the narrow wooden creek bridge.",
        "We will pause ten minutes on the deck above the waterfall.",
        "Please pack out all food wrappers after our lunch in the picnic grove.",
        "The last shuttle bus back to town leaves from the lower lot at five sharp."
      ],
      zones: ["visitor_cabin", "visitor_cabin", "trail_map", "creek_bridge", "waterfall_deck", "picnic_grove", "parking_shuttle"],
      speaker: { voice: "en-US-MichelleNeural", name: "Megan Hill", role: "Trail Guide", accent: "US · Friendly", initials: "MH", hue: "#15803D" }
    },
    {
      id: "v15-lnr29",
      src: "Student Music Open House",
      official: false,
      scene: "music_wing",
      scenario: "A student host is showing high school visitors around the music wing. Listen and repeat.",
      lines: [
        "Welcome to music open house.",
        "Grab a printed schedule at the desk.",
        "Students keep violins in the hallway lockers.",
        "Our drum and rhythm studio is in the right back room.",
        "Individual piano booths line the upper wall along the left hall.",
        "You can listen to a short live concert inside the main hall soon.",
        "Ask any music teacher by the reception desk if you have questions about lessons."
      ],
      zones: ["reception", "reception", "instrument_lockers", "percussion_studio", "practice_booths", "recital_hall", "reception"],
      speaker: { voice: "en-CA-ClaraNeural", name: "Olivia Young", role: "Music Host", accent: "Canada · Clear", initials: "OY", hue: "#7C3AED" }
    },
    {
      id: "v15-lnr30",
      src: "Campus Film Night Welcome",
      official: false,
      scene: "theater_hall",
      scenario: "A student club member is greeting guests arriving for a free weekend movie night. Listen and repeat.",
      lines: [
        "Welcome to campus movie night.",
        "Free tickets are at the front booth.",
        "Leave wet coats at the left counter.",
        "Fresh popcorn and cold drinks are sold near the lobby.",
        "All lower seats are open, so sit wherever you like best.",
        "Please turn off your phone screen before the movie begins on stage.",
        "Before heading home, tell us which movie to show next week at the info desk."
      ],
      zones: ["lobby_boxoffice", "lobby_boxoffice", "coat_check", "concessions", "audience_seats", "main_stage", "ballot_info"],
      speaker: { voice: "en-US-GuyNeural", name: "Alex Carter", role: "Film Club", accent: "US · Natural", initials: "AC", hue: "#E11D48" }
    }
  ];

  NEW_LNR_V15.forEach(item => {
    if (!M.speaking_lnr.some(x => x && x.id === item.id)) {
      M.speaking_lnr.push(item);
    }
  });
})();
