/* TOEFL_LNR_SCENES.js (v13.0) — 21 реальная панорамная иллюстрация ETS TOEFL iBT 2026 + фотореалистичный интервьюер:
   1. Listen & Repeat: 21 проверенная панорамная карта в стиле ETS (monochrome pen-and-ink),
      где за 1.1 с ДО фразы нужная зона на картинке плавно «вспыхивает» в полном цвете + бирюзовой
      подсветкой ETS (#28A69A) и фирменной стрелкой-указателем (1-в-1 как на реальном TOEFL 2026!).
      Каждое предложение каждого сета привязано к конкретной визуальной зоне (item.scene + item.zones[i] или SET_CONFIG).
   2. Take an Interview: фотореалистичный студийный интервьюер (idle + speaking кадры),
      синхронизированный с живым голосом Edge-TTS через Web Audio AnalyserNode.
   3. Listening Speaker Portrait: фотореалистичный портрет спикера для Listening (ETS Overview pp. 9–10).
*/
window.ETS_SPEAKING_SCENES = (function () {
  "use strict";

  const ASSET_BASE = "assets/scenes/";

  /* Точные, визуально выверенные по координатной сетке зоны (в % от 960x720) для всех 21 ETS-карт */
  const SCENE_ZONES = {
    career_fair: {
      img: "career_fair.jpg",
      zones: {
        entrance:        { cx: 50, cy: 76, rx: 14, ry: 15, arrow: "up" },
        reception:       { cx: 28, cy: 76, rx: 14, ry: 14, arrow: "left" },
        booths:          { cx: 27, cy: 56, rx: 17, ry: 13, arrow: "left" },
        resume_stairs:   { cx: 22, cy: 36, rx: 17, ry: 14, arrow: "up-left" },
        interview_rooms: { cx: 61, cy: 25, rx: 21, ry: 15, arrow: "up-right" },
        aisle_line:      { cx: 53, cy: 50, rx: 12, ry: 14, arrow: "up" },
        auditorium:      { cx: 80, cy: 56, rx: 16, ry: 17, arrow: "right" }
      }
    },
    greenhouse: {
      img: "greenhouse.jpg",
      zones: {
        dome:       { cx: 29, cy: 25, rx: 22, ry: 19, arrow: "up-left" },
        sink:       { cx: 17, cy: 80, rx: 15, ry: 15, arrow: "left" },
        seedlings:  { cx: 27, cy: 56, rx: 18, ry: 13, arrow: "left" },
        gloves_desk:{ cx: 77, cy: 68, rx: 14, ry: 12, arrow: "right" },
        crates:     { cx: 65, cy: 52, rx: 13, ry: 11, arrow: "up-right" },
        blue_tags:  { cx: 28, cy: 40, rx: 19, ry: 10, arrow: "up-left" },
        door_sign:  { cx: 47, cy: 71, rx: 17, ry: 18, arrow: "up" },
        fountain:   { cx: 73, cy: 27, rx: 20, ry: 15, arrow: "up-right" },
        stone_path: { cx: 84, cy: 49, rx: 13, ry: 15, arrow: "right" }
      }
    },
    zoo_park: {
      img: "zoo_park.jpg",
      zones: {
        entrance:   { cx: 50, cy: 78, rx: 16, ry: 17, arrow: "up" },
        nofood:     { cx: 22, cy: 78, rx: 10, ry: 14, arrow: "left" },
        visitor:    { cx: 83, cy: 72, rx: 15, ry: 16, arrow: "right" },
        rhino:      { cx: 23, cy: 56, rx: 19, ry: 16, arrow: "left" },
        giraffe:    { cx: 28, cy: 26, rx: 22, ry: 17, arrow: "up-left" },
        bears:      { cx: 71, cy: 48, rx: 23, ry: 16, arrow: "right" },
        kids:       { cx: 74, cy: 23, rx: 18, ry: 14, arrow: "up-right" },
        path:       { cx: 48, cy: 47, rx: 12, ry: 16, arrow: "up" }
      }
    },
    campus_gym: {
      img: "campus_gym.jpg",
      zones: {
        entrance_desk: { cx: 48, cy: 70, rx: 15, ry: 17, arrow: "up" },
        cardio:        { cx: 22, cy: 70, rx: 16, ry: 18, arrow: "left" },
        pool:          { cx: 26, cy: 36, rx: 17, ry: 18, arrow: "up-left" },
        weights:       { cx: 50, cy: 34, rx: 14, ry: 16, arrow: "up" },
        climbing:      { cx: 74, cy: 24, rx: 15, ry: 16, arrow: "up-right" },
        lockers:       { cx: 77, cy: 45, rx: 15, ry: 13, arrow: "right" },
        studio:        { cx: 76, cy: 70, rx: 17, ry: 16, arrow: "right" }
      }
    },
    library_advising: {
      img: "library_advising.jpg",
      zones: {
        entrance_kiosk:{ cx: 53, cy: 70, rx: 14, ry: 15, arrow: "up" },
        return_bin:    { cx: 38, cy: 67, rx: 12, ry: 14, arrow: "left" },
        shelves:       { cx: 22, cy: 49, rx: 16, ry: 16, arrow: "left" },
        silent_rooms:  { cx: 38, cy: 23, rx: 18, ry: 13, arrow: "up-left" },
        group_tables:  { cx: 54, cy: 41, rx: 16, ry: 14, arrow: "up" },
        advising:      { cx: 81, cy: 44, rx: 15, ry: 16, arrow: "up-right" },
        help_desk:     { cx: 70, cy: 60, rx: 12, ry: 13, arrow: "right" }
      }
    },
    lab_studio: {
      img: "lab_studio.jpg",
      zones: {
        door_goggles:  { cx: 55, cy: 69, rx: 14, ry: 18, arrow: "up" },
        tech_desk:     { cx: 36, cy: 72, rx: 14, ry: 15, arrow: "left" },
        workbench:     { cx: 23, cy: 55, rx: 15, ry: 14, arrow: "left" },
        computers:     { cx: 26, cy: 36, rx: 19, ry: 14, arrow: "up-left" },
        planetarium:   { cx: 53, cy: 25, rx: 15, ry: 15, arrow: "up" },
        printers3d:    { cx: 73, cy: 31, rx: 15, ry: 15, arrow: "up-right" },
        art_sink:      { cx: 78, cy: 60, rx: 16, ry: 17, arrow: "right" }
      }
    },
    dining_bakery: {
      img: "dining_bakery.jpg",
      zones: {
        entrance_cashier:{ cx: 54, cy: 68, rx: 14, ry: 16, arrow: "up" },
        conveyor:        { cx: 30, cy: 73, rx: 16, ry: 14, arrow: "left" },
        bakery_case:     { cx: 28, cy: 52, rx: 15, ry: 13, arrow: "left" },
        fridge_cakes:    { cx: 36, cy: 27, rx: 14, ry: 14, arrow: "up-left" },
        salad_station:   { cx: 51, cy: 36, rx: 14, ry: 14, arrow: "up" },
        espresso:        { cx: 73, cy: 35, rx: 15, ry: 14, arrow: "up-right" },
        patio:           { cx: 80, cy: 63, rx: 17, ry: 18, arrow: "right" }
      }
    },
    hotel_museum: {
      img: "hotel_museum.jpg",
      zones: {
        entrance:        { cx: 48, cy: 72, rx: 15, ry: 16, arrow: "up" },
        taxi:            { cx: 83, cy: 79, rx: 15, ry: 13, arrow: "right" },
        lockers_luggage: { cx: 21, cy: 68, rx: 16, ry: 17, arrow: "left" },
        reception:       { cx: 29, cy: 50, rx: 13, ry: 12, arrow: "left" },
        elevators:       { cx: 23, cy: 33, rx: 15, ry: 15, arrow: "up-left" },
        gallery:         { cx: 52, cy: 26, rx: 17, ry: 16, arrow: "up" },
        courtyard:       { cx: 79, cy: 29, rx: 16, ry: 15, arrow: "up-right" },
        rooms_laundry:   { cx: 74, cy: 56, rx: 18, ry: 16, arrow: "right" }
      }
    },
    transit_hub: {
      img: "transit_hub.jpg",
      zones: {
        gate_counter: { cx: 54, cy: 78, rx: 17, ry: 15, arrow: "up" },
        lost_firstaid:{ cx: 18, cy: 73, rx: 15, ry: 15, arrow: "left" },
        shuttle_bus:  { cx: 26, cy: 52, rx: 16, ry: 13, arrow: "left" },
        road_garage:  { cx: 26, cy: 23, rx: 19, ry: 16, arrow: "up-left" },
        stadium:      { cx: 56, cy: 28, rx: 17, ry: 17, arrow: "up" },
        airplane:     { cx: 83, cy: 30, rx: 16, ry: 16, arrow: "up-right" },
        queue_bags:   { cx: 82, cy: 62, rx: 16, ry: 15, arrow: "right" }
      }
    },
    /* === 12 новых уникальных ETS-карт (v13.0, проверены по координатной сетке 10–90%) === */
    health_clinic: {
      img: "health_clinic.jpg",
      zones: {
        entrance_kiosk: { cx: 53, cy: 71, rx: 14, ry: 14, arrow: "up" },
        waiting_lounge: { cx: 22, cy: 73, rx: 16, ry: 15, arrow: "left" },
        nurse_desk:     { cx: 34, cy: 48, rx: 13, ry: 12, arrow: "left" },
        exam_room:      { cx: 31, cy: 25, rx: 13, ry: 13, arrow: "up-left" },
        vaccine_booth:  { cx: 56, cy: 27, rx: 12, ry: 13, arrow: "up" },
        pharmacy:       { cx: 78, cy: 36, rx: 14, ry: 14, arrow: "up-right" },
        checkout_desk:  { cx: 78, cy: 66, rx: 13, ry: 13, arrow: "right" }
      }
    },
    campus_bookstore: {
      img: "campus_bookstore.jpg",
      zones: {
        entrance:      { cx: 60, cy: 74, rx: 12, ry: 15, arrow: "up" },
        rental_return: { cx: 38, cy: 73, rx: 13, ry: 13, arrow: "left" },
        textbooks:     { cx: 21, cy: 48, rx: 15, ry: 17, arrow: "left" },
        stationery:    { cx: 40, cy: 28, rx: 13, ry: 13, arrow: "up-left" },
        apparel:       { cx: 55, cy: 30, rx: 13, ry: 15, arrow: "up" },
        coffee_corner: { cx: 79, cy: 36, rx: 13, ry: 14, arrow: "up-right" },
        checkout:      { cx: 79, cy: 62, rx: 12, ry: 12, arrow: "right" }
      }
    },
    art_museum: {
      img: "art_museum.jpg",
      zones: {
        entrance:         { cx: 53, cy: 78, rx: 14, ry: 15, arrow: "up" },
        coat_lockers:     { cx: 24, cy: 74, rx: 14, ry: 14, arrow: "left" },
        audio_tickets:    { cx: 19, cy: 50, rx: 14, ry: 14, arrow: "left" },
        sculpture_hall:   { cx: 20, cy: 24, rx: 15, ry: 14, arrow: "up-left" },
        painting_gallery: { cx: 52, cy: 23, rx: 16, ry: 14, arrow: "up" },
        courtyard_cafe:   { cx: 77, cy: 37, rx: 16, ry: 14, arrow: "up-right" },
        gift_shop:        { cx: 79, cy: 69, rx: 14, ry: 14, arrow: "right" }
      }
    },
    aquatics_pool: {
      img: "aquatics_pool.jpg",
      zones: {
        checkin_desk: { cx: 43, cy: 79, rx: 14, ry: 12, arrow: "up" },
        towels_gear:  { cx: 31, cy: 63, rx: 12, ry: 11, arrow: "left" },
        locker_rooms: { cx: 18, cy: 48, rx: 13, ry: 13, arrow: "left" },
        bleachers:    { cx: 34, cy: 22, rx: 17, ry: 12, arrow: "up-left" },
        lap_lanes:    { cx: 56, cy: 50, rx: 22, ry: 16, arrow: "up" },
        diving_well:  { cx: 75, cy: 27, rx: 15, ry: 13, arrow: "up-right" },
        lifeguard:    { cx: 81, cy: 58, rx: 11, ry: 12, arrow: "right" }
      }
    },
    bike_share: {
      img: "bike_share.jpg",
      zones: {
        bike_rack:     { cx: 52, cy: 73, rx: 17, ry: 14, arrow: "up" },
        payment_kiosk: { cx: 25, cy: 75, rx: 10, ry: 14, arrow: "left" },
        repair_pump:   { cx: 18, cy: 53, rx: 10, ry: 12, arrow: "left" },
        map_board:     { cx: 22, cy: 29, rx: 12, ry: 14, arrow: "up-left" },
        stone_bridge:  { cx: 52, cy: 29, rx: 15, ry: 12, arrow: "up" },
        bike_trail:    { cx: 82, cy: 29, rx: 14, ry: 13, arrow: "up-right" },
        helmet_locker: { cx: 82, cy: 67, rx: 13, ry: 13, arrow: "right" }
      }
    },
    ferry_terminal: {
      img: "ferry_terminal.jpg",
      zones: {
        ticket_entrance: { cx: 55, cy: 71, rx: 13, ry: 14, arrow: "up" },
        waiting_lounge:  { cx: 31, cy: 74, rx: 16, ry: 14, arrow: "left" },
        luggage_desk:    { cx: 18, cy: 48, rx: 14, ry: 14, arrow: "left" },
        harbor_cafe:     { cx: 30, cy: 28, rx: 14, ry: 13, arrow: "up-left" },
        boarding_pier:   { cx: 56, cy: 36, rx: 14, ry: 15, arrow: "up" },
        ferry_boat:      { cx: 77, cy: 29, rx: 17, ry: 16, arrow: "up-right" },
        life_jackets:    { cx: 81, cy: 64, rx: 13, ry: 14, arrow: "right" }
      }
    },
    planetarium: {
      img: "planetarium.jpg",
      zones: {
        lobby_tickets:    { cx: 52, cy: 72, rx: 15, ry: 15, arrow: "up" },
        museum_shop:      { cx: 25, cy: 75, rx: 15, ry: 14, arrow: "left" },
        fossil_hall:      { cx: 24, cy: 48, rx: 16, ry: 13, arrow: "left" },
        optics_lab:       { cx: 26, cy: 23, rx: 16, ry: 14, arrow: "up-left" },
        planetarium_dome: { cx: 56, cy: 29, rx: 18, ry: 18, arrow: "up" },
        telescope_deck:   { cx: 82, cy: 29, rx: 13, ry: 14, arrow: "up-right" },
        cloakroom:        { cx: 78, cy: 64, rx: 14, ry: 13, arrow: "right" }
      }
    },
    farmers_market: {
      img: "farmers_market.jpg",
      zones: {
        entrance_arch:  { cx: 58, cy: 74, rx: 15, ry: 15, arrow: "up" },
        produce_stalls: { cx: 23, cy: 75, rx: 18, ry: 15, arrow: "left" },
        bakery_tent:    { cx: 18, cy: 48, rx: 15, ry: 15, arrow: "left" },
        flower_booth:   { cx: 29, cy: 23, rx: 14, ry: 13, arrow: "up-left" },
        honey_cheese:   { cx: 56, cy: 24, rx: 13, ry: 14, arrow: "up" },
        picnic_tables:  { cx: 79, cy: 42, rx: 16, ry: 14, arrow: "up-right" },
        compost_totes:  { cx: 83, cy: 71, rx: 13, ry: 14, arrow: "right" }
      }
    },
    city_park: {
      img: "city_park.jpg",
      zones: {
        park_gate:    { cx: 50, cy: 84, rx: 16, ry: 13, arrow: "up" },
        park_cafe:    { cx: 21, cy: 77, rx: 15, ry: 14, arrow: "left" },
        jogging_path: { cx: 18, cy: 52, rx: 14, ry: 12, arrow: "left" },
        duck_pond:    { cx: 23, cy: 26, rx: 18, ry: 14, arrow: "up-left" },
        fountain:     { cx: 50, cy: 33, rx: 15, ry: 13, arrow: "up" },
        bandstand:    { cx: 81, cy: 34, rx: 16, ry: 17, arrow: "up-right" },
        playground:   { cx: 78, cy: 74, rx: 16, ry: 15, arrow: "right" }
      }
    },
    music_wing: {
      img: "music_wing.jpg",
      zones: {
        reception:          { cx: 52, cy: 75, rx: 12, ry: 12, arrow: "up" },
        instrument_lockers: { cx: 31, cy: 67, rx: 14, ry: 14, arrow: "left" },
        sheet_library:      { cx: 17, cy: 49, rx: 14, ry: 15, arrow: "left" },
        practice_booths:    { cx: 26, cy: 24, rx: 16, ry: 14, arrow: "up-left" },
        recital_hall:       { cx: 58, cy: 29, rx: 18, ry: 16, arrow: "up" },
        percussion_studio:  { cx: 82, cy: 36, rx: 14, ry: 14, arrow: "up-right" },
        repair_bench:       { cx: 79, cy: 63, rx: 14, ry: 14, arrow: "right" }
      }
    },
    theater_hall: {
      img: "theater_hall.jpg",
      zones: {
        lobby_boxoffice: { cx: 50, cy: 71, rx: 14, ry: 13, arrow: "up" },
        coat_check:      { cx: 25, cy: 71, rx: 13, ry: 13, arrow: "left" },
        concessions:     { cx: 15, cy: 52, rx: 12, ry: 12, arrow: "left" },
        balcony_stairs:  { cx: 31, cy: 40, rx: 12, ry: 16, arrow: "up-left" },
        main_stage:      { cx: 54, cy: 29, rx: 16, ry: 16, arrow: "up" },
        audience_seats:  { cx: 76, cy: 40, rx: 18, ry: 16, arrow: "up-right" },
        ballot_info:     { cx: 76, cy: 70, rx: 12, ry: 13, arrow: "right" }
      }
    },
    national_park: {
      img: "national_park.jpg",
      zones: {
        visitor_cabin:   { cx: 54, cy: 74, rx: 15, ry: 13, arrow: "up" },
        parking_shuttle: { cx: 22, cy: 82, rx: 16, ry: 13, arrow: "left" },
        trail_map:       { cx: 26, cy: 55, rx: 10, ry: 12, arrow: "left" },
        creek_bridge:    { cx: 29, cy: 36, rx: 12, ry: 10, arrow: "up-left" },
        waterfall_deck:  { cx: 55, cy: 27, rx: 14, ry: 16, arrow: "up" },
        picnic_grove:    { cx: 81, cy: 36, rx: 13, ry: 12, arrow: "up-right" },
        ranger_water:    { cx: 83, cy: 74, rx: 11, ry: 12, arrow: "right" }
      }
    },
    /* === 5 новых ETS-карт v14.19 (проверены по координатной сетке 10–90%) === */
    city_aquarium: {
      img: "city_aquarium.jpg",
      zones: {
        entrance:     { cx: 58, cy: 79, rx: 11, ry: 13, arrow: "up" },
        ticket_desk:  { cx: 47, cy: 64, rx: 10, ry: 10, arrow: "up" },
        touch_pool:   { cx: 26, cy: 74, rx: 16, ry: 14, arrow: "left" },
        coral_tank:   { cx: 17, cy: 44, rx: 14, ry: 16, arrow: "left" },
        shark_tunnel: { cx: 31, cy: 23, rx: 15, ry: 14, arrow: "up-left" },
        penguin_pool: { cx: 60, cy: 26, rx: 17, ry: 16, arrow: "up" },
        cafe_tables:  { cx: 82, cy: 41, rx: 13, ry: 13, arrow: "up-right" },
        gift_shop:    { cx: 79, cy: 67, rx: 15, ry: 15, arrow: "right" }
      }
    },
    student_dorm: {
      img: "student_dorm.jpg",
      zones: {
        entrance_desk:  { cx: 51, cy: 68, rx: 13, ry: 16, arrow: "up" },
        mail_lockers:   { cx: 18, cy: 65, rx: 13, ry: 14, arrow: "left" },
        elevators:      { cx: 34, cy: 49, rx: 10, ry: 12, arrow: "left" },
        laundry_room:   { cx: 26, cy: 32, rx: 13, ry: 13, arrow: "up-left" },
        study_lounge:   { cx: 56, cy: 24, rx: 16, ry: 15, arrow: "up" },
        shared_kitchen: { cx: 80, cy: 34, rx: 14, ry: 14, arrow: "up-right" },
        courtyard:      { cx: 78, cy: 67, rx: 17, ry: 15, arrow: "right" }
      }
    },
    airport_terminal: {
      img: "airport_terminal.jpg",
      zones: {
        main_doors:      { cx: 54, cy: 78, rx: 13, ry: 14, arrow: "up" },
        baggage_desk:    { cx: 29, cy: 75, rx: 13, ry: 12, arrow: "left" },
        checkin_desks:   { cx: 23, cy: 53, rx: 14, ry: 14, arrow: "left" },
        security_lane:   { cx: 33, cy: 30, rx: 13, ry: 12, arrow: "up-left" },
        departure_seats: { cx: 56, cy: 29, rx: 15, ry: 15, arrow: "up" },
        coffee_shop:     { cx: 76, cy: 40, rx: 14, ry: 14, arrow: "up-right" },
        boarding_gate:   { cx: 78, cy: 68, rx: 18, ry: 15, arrow: "right" }
      }
    },
    coffee_bakery: {
      img: "coffee_bakery.jpg",
      zones: {
        front_door:    { cx: 53, cy: 75, rx: 11, ry: 15, arrow: "up" },
        pastry_case:   { cx: 27, cy: 63, rx: 10, ry: 12, arrow: "left" },
        order_counter: { cx: 28, cy: 48, rx: 15, ry: 14, arrow: "left" },
        pickup_bar:    { cx: 35, cy: 33, rx: 8, ry: 11, arrow: "up-left" },
        sofa_corner:   { cx: 51, cy: 31, rx: 13, ry: 13, arrow: "up" },
        study_tables:  { cx: 65, cy: 47, rx: 14, ry: 13, arrow: "up-right" },
        patio_tables:  { cx: 78, cy: 66, rx: 14, ry: 15, arrow: "right" }
      }
    },
    post_mailroom: {
      img: "post_mailroom.jpg",
      zones: {
        main_entrance:  { cx: 55, cy: 76, rx: 14, ry: 14, arrow: "up" },
        shipping_kiosk: { cx: 28, cy: 60, rx: 12, ry: 12, arrow: "left" },
        mailboxes:      { cx: 19, cy: 47, rx: 13, ry: 13, arrow: "left" },
        parcel_desk:    { cx: 36, cy: 31, rx: 13, ry: 13, arrow: "up-left" },
        student_lounge: { cx: 58, cy: 35, rx: 14, ry: 14, arrow: "up" },
        print_station:  { cx: 79, cy: 39, rx: 13, ry: 13, arrow: "up-right" },
        snack_shop:     { cx: 75, cy: 60, rx: 12, ry: 14, arrow: "right" }
      }
    }
  };

  /* 1-в-1 привязка каждого существующего и v12 набора Listen & Repeat к точной картинке и 7 зонам по исходному порядку фраз */
  const SET_CONFIG = {
    "mega-l17":              { scene: "career_fair",      seq: ["entrance", "reception", "booths", "resume_stairs", "interview_rooms", "aisle_line", "auditorium"] },
    "tt1-l0":                { scene: "career_fair",      seq: ["entrance", "reception", "auditorium", "interview_rooms", "booths", "reception", "aisle_line"] },
    "mega-l4":               { scene: "career_fair",      seq: ["entrance", "reception", "booths", "reception", "auditorium", "aisle_line", "interview_rooms"] },

    "sprint-repeat-1":       { scene: "greenhouse",       seq: ["dome", "sink", "seedlings", "gloves_desk", "crates", "blue_tags", "door_sign"] },
    "sprint-repeat-2":       { scene: "zoo_park",         seq: ["entrance", "rhino", "giraffe", "nofood", "bears", "kids", "visitor"] },
    "sprint-repeat-3":       { scene: "greenhouse",       seq: ["door_sign", "door_sign", "sink", "seedlings", "gloves_desk", "crates", "fountain"] },
    "sprint-repeat-6":       { scene: "greenhouse",       seq: ["dome", "stone_path", "door_sign", "dome", "fountain", "fountain", "gloves_desk"] },

    "pt1-l0":                { scene: "zoo_park",         seq: ["giraffe", "bears", "path", "nofood", "rhino", "kids", "visitor"] },
    "tt4-l0":                { scene: "national_park",    seq: ["visitor_cabin", "trail_map", "creek_bridge", "waterfall_deck", "picnic_grove", "ranger_water", "parking_shuttle"] },

    "pt2-l0":                { scene: "campus_gym",       seq: ["entrance_desk", "cardio", "weights", "lockers", "studio", "studio", "entrance_desk"] },
    "tt5-l0":                { scene: "campus_gym",       seq: ["cardio", "weights", "studio", "pool", "cardio", "lockers", "studio"] },
    "mega-l14":              { scene: "campus_gym",       seq: ["entrance_desk", "cardio", "pool", "weights", "lockers", "climbing", "entrance_desk"] },

    "tt2-l0":                { scene: "library_advising", seq: ["entrance_kiosk", "entrance_kiosk", "entrance_kiosk", "help_desk", "shelves", "group_tables", "return_bin"] },
    "mega-l1":               { scene: "library_advising", seq: ["entrance_kiosk", "silent_rooms", "return_bin", "shelves", "group_tables", "help_desk", "silent_rooms"] },
    "mega-l11":              { scene: "campus_bookstore", seq: ["entrance", "textbooks", "textbooks", "checkout", "rental_return", "rental_return", "checkout"] },
    "mega-l12":              { scene: "library_advising", seq: ["entrance_kiosk", "entrance_kiosk", "help_desk", "advising", "advising", "silent_rooms", "advising"] },
    "sprint-repeat-10":      { scene: "library_advising", seq: ["entrance_kiosk", "entrance_kiosk", "advising", "help_desk", "advising", "advising", "help_desk"] },

    "battle_20261219-l0":    { scene: "lab_studio",       seq: ["door_goggles", "door_goggles", "tech_desk", "printers3d", "workbench", "tech_desk", "planetarium"] },
    "mega-l2":               { scene: "dining_bakery",    seq: ["entrance_cashier", "espresso", "bakery_case", "conveyor", "espresso", "patio", "fridge_cakes"] },
    "mega-l16":              { scene: "lab_studio",       seq: ["tech_desk", "computers", "computers", "printers3d", "computers", "printers3d", "tech_desk"] },
    "diag_20261223_b-lnr":   { scene: "lab_studio",       seq: ["door_goggles", "tech_desk", "planetarium", "planetarium", "art_sink", "tech_desk", "printers3d"] },
    "sprint-repeat-7":       { scene: "planetarium",      seq: ["planetarium_dome", "lobby_tickets", "optics_lab", "telescope_deck", "museum_shop", "planetarium_dome", "lobby_tickets"] },
    "sprint-repeat-11":      { scene: "lab_studio",       seq: ["computers", "computers", "printers3d", "computers", "computers", "computers", "tech_desk"] },
    "sprint-repeat-13":      { scene: "lab_studio",       seq: ["art_sink", "workbench", "door_goggles", "art_sink", "workbench", "art_sink", "door_goggles"] },

    "mega-l3":               { scene: "dining_bakery",    seq: ["entrance_cashier", "bakery_case", "fridge_cakes", "bakery_case", "entrance_cashier", "bakery_case", "entrance_cashier"] },
    "sprint-repeat-9":       { scene: "dining_bakery",    seq: ["bakery_case", "conveyor", "salad_station", "salad_station", "espresso", "patio", "entrance_cashier"] },

    "tt3-l0":                { scene: "hotel_museum",     seq: ["entrance", "reception", "elevators", "courtyard", "lockers_luggage", "rooms_laundry", "reception"] },
    "mega-l13":              { scene: "hotel_museum",     seq: ["reception", "reception", "courtyard", "elevators", "lockers_luggage", "rooms_laundry", "taxi"] },
    "neutral_20261222_a-lnr":{ scene: "art_museum",       seq: ["painting_gallery", "audio_tickets", "coat_lockers", "entrance", "coat_lockers", "sculpture_hall", "gift_shop"] },
    "sprint-repeat-4":       { scene: "art_museum",       seq: ["entrance", "coat_lockers", "audio_tickets", "painting_gallery", "sculpture_hall", "painting_gallery", "audio_tickets"] },
    "sprint-repeat-5":       { scene: "hotel_museum",     seq: ["entrance", "reception", "rooms_laundry", "reception", "lockers_luggage", "rooms_laundry", "reception"] },

    "mega-l10":              { scene: "transit_hub",      seq: ["gate_counter", "gate_counter", "queue_bags", "airplane", "airplane", "gate_counter", "airplane"] },
    "mega-l15":              { scene: "transit_hub",      seq: ["shuttle_bus", "shuttle_bus", "gate_counter", "stadium", "gate_counter", "shuttle_bus", "shuttle_bus"] },
    "sprint-repeat-8":       { scene: "transit_hub",      seq: ["shuttle_bus", "gate_counter", "shuttle_bus", "shuttle_bus", "road_garage", "road_garage", "lost_firstaid"] },
    "sprint-repeat-12":      { scene: "transit_hub",      seq: ["gate_counter", "stadium", "queue_bags", "gate_counter", "lost_firstaid", "road_garage", "stadium"] },

    /* Точные привязки для всех 18 сетов v12-lnr1..18 (каждое предложение -> точная зона!) */
    "v12-lnr1":              { scene: "greenhouse",       seq: ["dome", "dome", "stone_path", "blue_tags", "gloves_desk", "seedlings", "fountain"] },
    "v12-lnr2":              { scene: "health_clinic",    seq: ["entrance_kiosk", "entrance_kiosk", "nurse_desk", "waiting_lounge", "vaccine_booth", "pharmacy", "checkout_desk"] },
    "v12-lnr3":              { scene: "campus_bookstore", seq: ["entrance", "textbooks", "textbooks", "rental_return", "checkout", "checkout", "rental_return"] },
    "v12-lnr4":              { scene: "art_museum",       seq: ["entrance", "coat_lockers", "painting_gallery", "audio_tickets", "painting_gallery", "sculpture_hall", "gift_shop"] },
    "v12-lnr5":              { scene: "aquatics_pool",    seq: ["checkin_desk", "lap_lanes", "locker_rooms", "towels_gear", "checkin_desk", "diving_well", "checkin_desk"] },
    "v12-lnr6":              { scene: "bike_share",       seq: ["bike_rack", "payment_kiosk", "repair_pump", "payment_kiosk", "bike_trail", "bike_rack", "bike_rack"] },
    "v12-lnr7":              { scene: "ferry_terminal",   seq: ["boarding_pier", "boarding_pier", "ticket_entrance", "ferry_boat", "harbor_cafe", "ferry_boat", "ferry_boat"] },
    "v12-lnr8":              { scene: "planetarium",      seq: ["planetarium_dome", "planetarium_dome", "planetarium_dome", "planetarium_dome", "lobby_tickets", "planetarium_dome", "telescope_deck"] },
    "v12-lnr9":              { scene: "farmers_market",   seq: ["entrance_arch", "bakery_tent", "compost_totes", "produce_stalls", "produce_stalls", "bakery_tent", "entrance_arch"] },
    "v12-lnr10":             { scene: "theater_hall",     seq: ["lobby_boxoffice", "coat_check", "audience_seats", "main_stage", "concessions", "balcony_stairs", "audience_seats"] },
    "v12-lnr11":             { scene: "national_park",    seq: ["visitor_cabin", "trail_map", "ranger_water", "waterfall_deck", "picnic_grove", "waterfall_deck", "ranger_water"] },
    "v12-lnr12":             { scene: "hotel_museum",     seq: ["entrance", "reception", "reception", "reception", "reception", "lockers_luggage", "reception"] },
    "v12-lnr13":             { scene: "music_wing",       seq: ["reception", "practice_booths", "reception", "practice_booths", "sheet_library", "practice_booths", "recital_hall"] },
    "v12-lnr14":             { scene: "library_advising", seq: ["entrance_kiosk", "advising", "advising", "advising", "advising", "help_desk", "advising"] },
    "v12-lnr15":             { scene: "library_advising", seq: ["entrance_kiosk", "return_bin", "silent_rooms", "silent_rooms", "help_desk", "silent_rooms", "help_desk"] },
    "v12-lnr16":             { scene: "theater_hall",     seq: ["lobby_boxoffice", "main_stage", "audience_seats", "ballot_info", "main_stage", "audience_seats", "ballot_info"] },
    "v12-lnr17":             { scene: "lab_studio",       seq: ["door_goggles", "door_goggles", "door_goggles", "tech_desk", "computers", "workbench", "computers"] },
    "v12-lnr18":             { scene: "national_park",    seq: ["visitor_cabin", "picnic_grove", "visitor_cabin", "ranger_water", "ranger_water", "picnic_grove", "trail_map"] }
  };

  function resolveSceneKey(item) {
    if (item && item.scene && SCENE_ZONES[item.scene]) return item.scene;
    if (item && item.id && SET_CONFIG[item.id]) return SET_CONFIG[item.id].scene;
    const t = String(((item && item.src) || "") + " " + ((item && item.scenario) || "")).toLowerCase();
    if (/clinic|health|nurse|medical|pharmacy/.test(t)) return "health_clinic";
    if (/bookstore|textbook/.test(t)) return "campus_bookstore";
    if (/art museum|art gallery|sculpture|painting/.test(t)) return "art_museum";
    if (/aquatic|swimming pool|lifeguard|lap swim/.test(t)) return "aquatics_pool";
    if (/bike-share|bicycle|cycling/.test(t)) return "bike_share";
    if (/ferry|harbor|pier|boat/.test(t)) return "ferry_terminal";
    if (/planetarium|astronomy|telescope|fossil|science museum|science exhibit/.test(t)) return "planetarium";
    if (/farmers market|produce stall|market volunteer/.test(t)) return "farmers_market";
    if (/city park|public park|duck pond|bandstand|playground/.test(t)) return "city_park";
    if (/music|conservatory|practice room|recital|piano|orchestra/.test(t)) return "music_wing";
    if (/theater|theatre|film|screening|cinema|concert hall|auditorium/.test(t)) return "theater_hall";
    if (/national park|ranger|trailhead|waterfall|nature reserve|hiking|camping/.test(t)) return "national_park";
    if (/greenhouse|botanical|conservatory/.test(t)) return "greenhouse";
    if (/zoo|wildlife/.test(t)) return "zoo_park";
    if (/gym|fitness|climbing/.test(t)) return "campus_gym";
    if (/career|orientation|conference/.test(t)) return "career_fair";
    if (/bakery|dining|cafe|café|coffee|commons/.test(t)) return "dining_bakery";
    if (/hotel|residence|housing|dorm|mailroom|post office/.test(t)) return "hotel_museum";
    if (/bus|transit|shuttle|flight|airport|stadium|parking/.test(t)) return "transit_hub";
    if (/lab|radio|computer|art and design|workshop|studio/.test(t)) return "lab_studio";
    return "library_advising";
  }

  /* Семантический подбор зоны по тексту фразы — защита, если вдруг нет явного item.zones или SET_CONFIG */
  function matchZoneByText(sceneKey, lineText) {
    const t = String(lineText || "").toLowerCase();
    const zones = SCENE_ZONES[sceneKey] && SCENE_ZONES[sceneKey].zones;
    if (!zones) return null;
    const keys = Object.keys(zones);
    const rules = [
      ["dome", /dome|conservatory|glasshouse|tropical|palm|humidity/],
      ["stone_path", /walkway|stone path|path|trail/],
      ["fountain", /fountain|bench|courtyard|lawn|picnic/],
      ["sink", /sink|wash|empty pot|water tap/],
      ["seedlings", /seedling|shelf|shelving|orchid|cactus/],
      ["blue_tags", /blue label|shade|cactus|desert/],
      ["gloves_desk", /glove|map|front desk|reception/],
      ["crates", /crate|delivery/],
      ["door_sign", /door|notice|gate|posted|sign/],
      ["pharmacy", /pharmacy|prescription|medicine/],
      ["vaccine_booth", /vaccine|shot|flu/],
      ["exam_room", /exam|doctor|stethoscope/],
      ["nurse_desk", /nurse|card|triage/],
      ["waiting_lounge", /wait|lounge|seat|chair/],
      ["checkout_desk", /follow-up|appointment|checkout|before you leave/],
      ["entrance_kiosk", /welcome|kiosk|sign in|tablet|entrance/],
      ["textbooks", /textbook|course|shelv|used cop/],
      ["rental_return", /rent|return|refund|order/],
      ["stationery", /notebook|pen|stationery|suppl/],
      ["apparel", /hoodie|shirt|sweater|apparel/],
      ["coffee_corner", /coffee|espresso|pastry|café|cafe/],
      ["checkout", /receipt|checkout|counter|pay/],
      ["coat_lockers", /coat|locker|backpack/],
      ["audio_tickets", /audio|headset|ticket|tour|reception/],
      ["sculpture_hall", /sculpture|statue|marble/],
      ["painting_gallery", /painting|portrait|gallery|frame|flash/],
      ["courtyard_cafe", /courtyard|cafe|café|garden|tea/],
      ["gift_shop", /gift shop|souvenir|bookshop/],
      ["lap_lanes", /lap|lane|swim/],
      ["diving_well", /diving|water-polo|deep/],
      ["locker_rooms", /shower|locker|changing/],
      ["towels_gear", /kickboard|buoy|towel|equipment/],
      ["bleachers", /spectator|bleacher|viewer|watch/],
      ["lifeguard", /lifeguard|safety|whistle/],
      ["checkin_desk", /welcome|front desk|goggle|token|card/],
      ["payment_kiosk", /scan|code|pass|kiosk|app/],
      ["repair_pump", /tire|pump|pressure|repair|tool/],
      ["bike_trail", /lane|trail|ride|path|helmet/],
      ["stone_bridge", /bridge|river|creek/],
      ["map_board", /map|route|board/],
      ["helmet_locker", /helmet|lock|bench/],
      ["bike_rack", /bike|dock|wheel|station|welcome/],
      ["ferry_boat", /ferry|deck|cabin|wind|bicycle|boat/],
      ["harbor_cafe", /coffee|snack|tea/],
      ["boarding_pier", /pier|board|departure|gate/],
      ["luggage_desk", /luggage|bag|lost/],
      ["life_jackets", /life jacket|vest|safety/],
      ["ticket_entrance", /ticket|counter|entrance/],
      ["planetarium_dome", /dome|planetarium|star|seat|light|show/],
      ["telescope_deck", /telescope|astronomer|rooftop|sky/],
      ["fossil_hall", /dinosaur|fossil|skeleton/],
      ["optics_lab", /interactive|touch|optics|experiment/],
      ["museum_shop", /bookstore|shop|souvenir/],
      ["cloakroom", /coat|locker|group|bag/],
      ["lobby_tickets", /welcome|ticket|entry|exit|phone/],
      ["bakery_tent", /bakery|pastry|bread|croissant/],
      ["produce_stalls", /apple|berry|berries|vegetable|fruit|farm stand/],
      ["flower_booth", /flower|bouquet|plant/],
      ["honey_cheese", /honey|cheese|jam|sample/],
      ["picnic_tables", /picnic|table|tree|sit/],
      ["compost_totes", /bag|reusable|compost|recycl/],
      ["entrance_arch", /welcome|information|recipe|market/],
      ["duck_pond", /pond|duck|water|willow/],
      ["jogging_path", /jog|run|cycl|path|loop/],
      ["park_cafe", /cafe|café|coffee|snack/],
      ["bandstand", /concert|band|music|pavilion|stage/],
      ["playground", /playground|child|swing|kid/],
      ["park_gate", /welcome|gate|entrance/],
      ["practice_booths", /piano|booth|practice|room|loud|reservation/],
      ["recital_hall", /recital|grand piano|concert|stage/],
      ["sheet_library", /sheet|stand|score|library/],
      ["instrument_lockers", /locker|violin|cello|case|instrument/],
      ["percussion_studio", /drum|percussion|ensemble|rehearsal/],
      ["repair_bench", /tune|tuning|repair|string/],
      ["main_stage", /stage|curtain|director|intermission|act|screen|film/],
      ["audience_seats", /seat|row|phone|applause|lights/],
      ["balcony_stairs", /balcony|stair/],
      ["concessions", /snack|water|popcorn|drink|lobby/],
      ["coat_check", /coat|program|usher/],
      ["ballot_info", /vote|ballot|box/],
      ["lobby_boxoffice", /welcome|ticket|theater|showcase/],
      ["trail_map", /map|mile|trail/],
      ["ranger_water", /water|bottle|ranger|report|desk/],
      ["waterfall_deck", /overlook|waterfall|ridge|lake|view/],
      ["creek_bridge", /bridge|creek|stream/],
      ["picnic_grove", /wrapper|food|picnic|wildlife|camping|tent/],
      ["parking_shuttle", /parking|shuttle|bus|car/],
      ["visitor_cabin", /welcome|visitor|cabin|center/]
    ];
    for (const [zk, re] of rules) {
      if (zones[zk] && re.test(t)) return zk;
    }
    return keys[0] || null;
  }

  function resolveZone(item, activeIdx) {
    const sceneKey = resolveSceneKey(item);
    const sceneObj = SCENE_ZONES[sceneKey] || SCENE_ZONES.career_fair;
    const keys = Object.keys(sceneObj.zones);
    let zoneKey = null;
    // 1. Приоритет №1: прямая привязка item.zones[activeIdx] (сортируется вместе с lines в normalizeLnrProgression!)
    if (item && Array.isArray(item.zones) && item.zones[activeIdx] && sceneObj.zones[item.zones[activeIdx]]) {
      zoneKey = item.zones[activeIdx];
    }
    // 2. Приоритет №2: таблица SET_CONFIG по исходному индексу _origIdx
    if (!zoneKey) {
      const cfg = item && item.id && SET_CONFIG[item.id];
      const origIdx = Array.isArray(item && item._origIdx) ? item._origIdx : null;
      const srcIdx = (origIdx && Number.isInteger(origIdx[activeIdx])) ? origIdx[activeIdx] : activeIdx;
      if (cfg && cfg.seq[srcIdx] && sceneObj.zones[cfg.seq[srcIdx]]) {
        zoneKey = cfg.seq[srcIdx];
      }
    }
    // 3. Приоритет №3: умный семантический подбор по тексту конкретной фразы (НИКОГДА не случайный цикл!)
    if (!zoneKey && item && Array.isArray(item.lines) && item.lines[activeIdx]) {
      zoneKey = matchZoneByText(sceneKey, item.lines[activeIdx]);
    }
    if (!zoneKey || !sceneObj.zones[zoneKey]) zoneKey = keys[0];
    return {
      sceneKey,
      zoneKey,
      img: ASSET_BASE + sceneObj.img,
      zone: sceneObj.zones[zoneKey] || sceneObj.zones[keys[0]]
    };
  }

  /* Фирменная стрелка ETS (чёрная с толстой бирюзовой обводкой #38A89D — 1-в-1 как на скрине Егора!) */
  function etsArrowSvg(zone) {
    let ax = zone.cx, ay = Math.min(90, zone.cy + zone.ry + 6), rot = 0;
    if (zone.cy > 66) { ay = Math.max(10, zone.cy - zone.ry - 6); rot = 180; }
    else if (zone.cx < 24) { ax = Math.min(88, zone.cx + zone.rx + 5); ay = zone.cy; rot = -90; }
    else if (zone.cx > 78) { ax = Math.max(12, zone.cx - zone.rx - 5); ay = zone.cy; rot = 90; }
    return `<g transform="translate(${ax * 9.6}, ${ay * 7.2}) rotate(${rot})" class="ets-arrow-bob">
      <path d="M0 -34 L22 -4 L9 -4 L9 32 L-9 32 L-9 -4 L-22 -4 Z"
            fill="#111827" stroke="#3FA396" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/>
    </g>`;
  }

  /* Рендер реальной ETS-иллюстрации Listen & Repeat с цветным прожектором + бирюзовой стрелкой */
  function renderLnrMap(item, activeIdx, phase) {
    const hasActive = Number.isInteger(activeIdx) && activeIdx >= 0 && activeIdx < 7;
    const info = resolveZone(item, hasActive ? activeIdx : 0);
    const z = info.zone;
    const clipStyle = hasActive
      ? `clip-path:ellipse(${z.rx}% ${z.ry}% at ${z.cx}% ${z.cy}%);opacity:1`
      : `clip-path:ellipse(0% 0% at 50% 50%);opacity:0`;

    const overlaySvg = hasActive
      ? `<svg viewBox="0 0 960 720" class="ets-scene-overlay" aria-hidden="true">
          <ellipse cx="${z.cx * 9.6}" cy="${z.cy * 7.2}" rx="${z.rx * 9.6}" ry="${z.ry * 7.2}"
                   fill="rgba(40,166,154,0.10)" stroke="#28A69A" stroke-width="6" class="ets-scene-halo"/>
          ${etsArrowSvg(z)}
        </svg>`
      : "";

    const phaseText = phase === "focus" ? "Обрати внимание на подсвеченную зону…"
      : phase === "listen" ? "Слушай фразу внимательно (1 раз)"
      : phase === "pause" ? "Пауза ETS — удержи фразу в голове…"
      : phase === "record" ? "Говори — повторяй вслух!"
      : phase === "intro" ? "Слушай введение сценария…"
      : phase === "done" ? "Все 7 фраз завершены"
      : "";

    return `<div class="ets-scene-stage ${phase || "idle"}">
      <div class="ets-scene-canvas">
        <img src="${info.img}" alt="TOEFL Listen and Repeat illustration" class="ets-scene-base" draggable="false">
        <img src="${info.img}" alt="" aria-hidden="true" class="ets-scene-color" style="${clipStyle}" draggable="false">
        ${overlaySvg}
      </div>
      ${phaseText ? `<div class="ets-scene-status ${phase}">${phaseText}</div>` : ""}
    </div>`;
  }

  /* Фотореалистичный видео-фрейм интервьюера для Take an Interview (1-в-1 как ETS Overview p. 20) */
  function isFemaleSpeaker(speaker) {
    const s = String((speaker && speaker.name) || "") + " " + String((speaker && speaker.voice) || "");
    if (/\b(guy|ryan|william|mark|david|james|daniel|michael|alex|male|man|liam|christopher|arthur|leo|noah)\b/i.test(s)) return false;
    return true;
  }

  function renderInterviewerFrame(speaker, phase, qIndex) {
    const tag = isFemaleSpeaker(speaker) ? "f" : "m";
    const idleSrc = `${ASSET_BASE}interviewer_${tag}_idle.jpg`;
    const talkSrc = `${ASSET_BASE}interviewer_${tag}_talk.jpg`;
    const isSpeaking = phase === "listen" || phase === "intro";
    const isRec = phase === "record";
    return `<div class="ets-photo-video ${phase || "idle"}" data-ti-video>
      <div class="ets-photo-viewport ${isSpeaking ? "speaking" : (isRec ? "listening" : "idle")}">
        <img src="${idleSrc}" alt="TOEFL Interviewer" class="ets-photo-layer ets-photo-idle" draggable="false">
        <img src="${talkSrc}" alt="" aria-hidden="true" class="ets-photo-layer ets-photo-talk" data-ti-talk-img style="opacity:${isSpeaking ? 0.5 : 0}" draggable="false">
      </div>
    </div>`;
  }

  /* Фотореалистичный спикер для Listening (1-в-1 как ETS Overview pp. 9–10) */
  function renderListeningPortrait(mode, playing) {
    const isConv = /conversation/i.test(String(mode || ""));
    if (isConv) {
      return `<div class="ets-listen-photos dual ${playing ? "playing" : ""}">
        <img src="${ASSET_BASE}interviewer_f_idle.jpg" alt="Speaker 1" draggable="false">
        <img src="${ASSET_BASE}interviewer_m_idle.jpg" alt="Speaker 2" draggable="false">
      </div>`;
    }
    const isMale = /talk|lecture|announce/i.test(String(mode || ""));
    const src = `${ASSET_BASE}interviewer_${isMale ? "m" : "f"}_${playing ? "talk" : "idle"}.jpg`;
    return `<div class="ets-listen-photos single ${playing ? "playing" : ""}">
      <img src="${src}" alt="Speaker" draggable="false">
    </div>`;
  }

  let activeLipRaf = 0;
  let activeAudioCtx = null;

  function stopInterviewerTalk() {
    if (activeLipRaf) { cancelAnimationFrame(activeLipRaf); activeLipRaf = 0; }
    document.querySelectorAll("[data-ti-talk-img]").forEach((img) => { img.style.opacity = "0"; });
  }

  function startInterviewerTalk(audioEl) {
    stopInterviewerTalk();
    let analyser = null;
    let dataArr = null;
    try {
      if (audioEl && (window.AudioContext || window.webkitAudioContext)) {
        if (!activeAudioCtx) activeAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (activeAudioCtx.state === "suspended") activeAudioCtx.resume().catch(() => {});
        if (!audioEl._etsSourceNode) {
          audioEl._etsSourceNode = activeAudioCtx.createMediaElementSource(audioEl);
          audioEl._etsAnalyser = activeAudioCtx.createAnalyser();
          audioEl._etsAnalyser.fftSize = 256;
          audioEl._etsSourceNode.connect(audioEl._etsAnalyser);
          audioEl._etsAnalyser.connect(activeAudioCtx.destination);
        }
        analyser = audioEl._etsAnalyser;
        dataArr = new Uint8Array(analyser.frequencyBinCount);
      }
    } catch (_) {
      analyser = null;
    }

    const t0 = performance.now();
    let smooth = 0;
    const loop = (now) => {
      const img = document.querySelector("[data-ti-talk-img]");
      if (!img) { activeLipRaf = 0; return; }
      let target = 0;
      if (analyser && dataArr) {
        analyser.getByteFrequencyData(dataArr);
        let sum = 0;
        for (let i = 2; i < 28; i++) sum += dataArr[i];
        const avg = sum / 26;
        target = avg > 14 ? Math.min(1, (avg - 12) / 55) : 0;
      } else {
        const sec = (now - t0) / 1000;
        const phrasePause = (Math.sin(sec * 1.35) > -0.55) ? 1 : 0;
        target = phrasePause * (0.5 + 0.5 * Math.sin(sec * 21.5 + Math.sin(sec * 7.1)));
      }
      smooth = smooth * 0.55 + target * 0.45;
      img.style.opacity = smooth.toFixed(2);
      activeLipRaf = requestAnimationFrame(loop);
    };
    activeLipRaf = requestAnimationFrame(loop);
  }

  return {
    renderLnrMap,
    renderInterviewerFrame,
    renderListeningPortrait,
    startInterviewerTalk,
    stopInterviewerTalk,
    resolveSceneKey,
    resolveZone,
    SCENE_ZONES
  };
})();
