/* TOEFL_BANK_V12_L.js — расширение банка Listening v12.0 (без повторов!):
   +16 Academic Talks (итого 24), +15 Announcements (итого 24),
   +14 Conversations (итого 18), +15 Choose a Response (итого 45).
   Сбалансированная длина вариантов ответов (~25% длинных верных), живые голоса US/UK/CA/AU. */
(function () {
  "use strict";
  const M = window.ETS_MEGA;
  if (!M || !M.listening) return;

  const NEW_TALKS = [
    {
      id: "v12-lt1",
      title: "How Urban Trees Reduce Storm Flooding",
      voice: "en-US-ChristopherNeural",
      script: "When heavy rain hits a city covered in concrete and asphalt, water has nowhere to soak in, so storm drains overflow within minutes. Urban hydrologists increasingly look to street trees as a surprisingly effective first line of defense. A single mature oak canopy can intercept thousands of liters of rain each year simply on its leaves and bark, slowing droplets before they ever strike the pavement. Meanwhile, tree roots loosen compacted urban soil underneath sidewalks, creating tiny channels that pull runoff underground. However, city arborists warn that street trees need spacious soil trenches rather than cramped concrete squares; without enough root room, trees die young and offer minimal flood protection.",
      questions: [
        { q: "How does a tree canopy help curb sudden urban flooding?", options: ["It loosens packed ground beneath paved urban walkways", "Its leaves and branches hold rain aloft, slowing water's arrival", "It channels heavy storm drainage away from city districts", "It keeps mature tree bark dry during sudden street floods"], ans: 1, why: "Крона перехватывает тысячи литров дождя на листьях и коре и замедляет его попадание на асфальт." },
        { q: "What role do tree roots play beneath city sidewalks?", options: ["They collect thousands of liters of falling rain overhead", "They loosen packed ground so storm runoff sinks below", "They press sidewalk dirt tightly underneath asphalt lanes", "They widen cramped concrete squares around nearby sewers"], ans: 1, why: "Корни рыхлят уплотнённую почву и создают каналы, уводящие сток под землю." },
        { q: "What concern do city arborists raise at the end of the talk?", options: ["Mature oak canopies stop rainwater from reaching dark soil", "Cramped planting spots cut street trees' lifespans and value", "Spacious earth beds cause nearby storm drains to back up faster", "Arborists advise paving over weak roots on busy lanes"], ans: 1, why: "Без просторных почвенных траншей деревья гибнут молодыми и почти не защищают от паводков." }
      ]
    },
    {
      id: "v12-lt2",
      title: "Why Old Violin Varnishes Matter Less Than Wood",
      voice: "en-GB-RyanNeural",
      script: "For over two centuries, musicians and collectors have debated the secret behind the rich tone of eighteenth-century Italian violins made by Antonio Stradivari. Many popular stories credited a mysterious lost varnish recipe. Yet recent acoustic tests and chemical analyses challenge that romantic legend. When researchers examined surviving wood samples, they found that spruce trees growing in the Alps during the cold seventeenth century formed unusually tight, uniform annual rings, producing stiff yet lightweight soundboards. Furthermore, blind listening trials with professional soloists revealed that players could rarely distinguish top modern violins from historic Stradivari instruments when they could not see which one they were playing.",
      questions: [
        { q: "What did popular accounts traditionally credit for Stradivari violins' rich tone?", options: ["Unusually tight tree rings grown across Alpine mountain slopes", "A vanished varnish formula applied to historic instruments", "Chemical coating trials conducted on surviving old timber", "Secret playing habits kept by Italian court musicians"], ans: 1, why: "Популярные легенды приписывали звучание загадочному утраченному рецепту лака." },
        { q: "How did cold seventeenth-century weather affect the Alpine spruce used in these violins?", options: ["It formed tight, even rings that kept spruce plates light and rigid", "It helped lock Stradivari's famous varnish onto older frames", "It yielded wide, loose annual rings and heavier wooden boards", "It made modern concert violins sound thin during blind trials"], ans: 0, why: "Холодный климат сформировал плотные ровные годовые кольца — жёсткую и лёгкую древесину." },
        { q: "What did blind listening trials with professional soloists demonstrate?", options: ["Chemical analyses quickly separated old coating from spruce", "Musicians reliably picked out Italian violins by sound alone", "Unseen, expert violinists rarely told old from modern", "Modern instruments lacked the rich tone of antique boards"], ans: 2, why: "В слепых прослушиваниях профи редко отличали старинные скрипки от лучших современных." }
      ]
    },
    {
      id: "v12-lt3",
      title: "How Desert Beetles Harvest Fog",
      voice: "en-US-JennyNeural",
      script: "Along Namibia's arid Atlantic coast, annual rainfall is nearly zero, yet dense ocean fog rolls inland almost every morning. One small darkling beetle turns that passing mist into drinking water through a remarkable shell design. Climbing to the crest of a sand dune at dawn, the beetle faces the breeze and tilts its back upward. Microscopic bumps on its wing covers have water-attracting tips surrounded by waxy, water-repelling troughs. Tiny fog droplets stick to the bumps, merge into a heavy bead, and then roll smoothly down the waxy channels straight toward the beetle's mouth. Inspired by this insect, engineers are now designing textured fog-catching meshes to supply drinking water to remote dry villages.",
      questions: [
        { q: "Why does the Namib beetle climb to a dune crest at dawn?", options: ["To inspect textured nets set up beside arid coastal towns", "To angle its back where coastal fog blows past the dune", "To shield its waxy shell from infrequent Atlantic rainfall", "To drink damp drops pooled in sandy ground below"], ans: 1, why: "На рассвете на гребне дюны жук поворачивается навстречу ветру, чтобы ловить утренний туман." },
        { q: "How does the beetle's shell direct moisture toward its mouth?", options: ["Dawn coastal winds push airborne moisture straight to its jaw", "Water-binding bumps pool fog into beads that slide down waxy grooves", "Waxy ridges push mist away while flat troughs soak it up", "Tiny wing channels absorb sparse coastal rain all night long"], ans: 1, why: "Гидрофильные бугорки собирают капли, которые затем скатываются по восковым желобкам ко рту." },
        { q: "What human technology has been modeled on the darkling beetle?", options: ["Slanted dune walls that redirect dense mist toward towns", "Textured nets that harvest fog for remote arid villages", "Waxy roof coatings that keep coastal moisture off houses", "Microscopic coastal pipes that gather sparse annual rain"], ans: 1, why: "Инженеры создают текстурированные сетки для сбора питьевой воды из тумана для засушливых деревень." }
      ]
    },
    {
      id: "v12-lt4",
      title: "The Psychology of the Spacing Effect",
      voice: "en-CA-LiamNeural",
      script: "Suppose you have four hours to study vocabulary before an exam next Friday. Should you study all four hours on Thursday night, or spend thirty minutes a day over eight days? Cognitive psychologists have tested this question for more than a century, and the answer is overwhelmingly consistent: spaced practice beats cramming almost every time. Why does spreading sessions out work so well? Each time you pause for a day and nearly forget an item, your brain has to work harder to retrieve it. That effortful retrieval actually strengthens the memory trace far more than rereading a fresh page five times in one sitting. However, students often misjudge cramming as effective simply because material feels familiar right after marathon reading—even though most of it fades within forty-eight hours.",
      questions: [
        { q: "Why does spacing out study sessions strengthen long-term memory more than cramming?", options: ["Reviewing fresh pages repeatedly cements long recall", "Struggling to retrieve nearly faded items deepens memory", "Daily thirty-minute reviews stop learners from forgetting", "Single marathon sessions greatly raise total study exposure"], ans: 1, why: "Усилие по извлечению почти забытого материала после паузы сильнее укрепляет след в памяти." },
        { q: "Why are students frequently misled into thinking cramming works well?", options: ["Effortful recall feels easier during marathon study blocks", "Instant familiarity after heavy reading masks rapid fade", "Most crammed terms stay sharp well past forty-eight hours", "Psychologists seldom tested single four-hour review nights"], ans: 1, why: "Сразу после долгого перечитывания материал кажется знакомым, хотя быстро выветривается за 48 часов." },
        { q: "What study strategy does the speaker endorse?", options: ["Reviewing each new vocabulary sheet five times at once", "Distributing short study sessions across multiple separate days", "Packing all four review hours into the final evening", "Waiting forty-eight hours after an exam to check weak items"], ans: 1, why: "Разбивать подготовку на короткие регулярные сессии по дням вместо зубрёжки накануне." }
      ]
    },
    {
      id: "v12-lt5",
      title: "Why Birds Fly in a V-Formation",
      voice: "en-AU-NatashaNeural",
      script: "Anyone watching geese migrate in autumn has noticed their crisp V-shaped formations across the sky. For years, aerodynamics researchers calculated that each bird flapping its wings creates a rolling pocket of rising air—called upwash—just behind and to the side of its wingtips. By positioning itself in that sweet spot, the trailing goose gets free lift and burns significantly less energy. Recent GPS trackers strapped to migrating ibises confirmed an even finer trick: birds time their wingbeats deliberately so their wingtips trace the exact undulating path of the bird ahead. Just as importantly, because the lead bird receives no upwash benefit, flock members regularly take turns at the front so no single individual exhausts itself.",
      questions: [
        { q: "How does a trailing bird conserve energy in a V-formation?", options: ["It rotates into the front slot on long autumn journeys", "It rides rising air lift generated off a neighbor's wingtips", "It coasts directly behind the leader without flapping wings", "It glides inside downward currents tracked on migrating ibis trips"], ans: 1, why: "Птица позади ловит восходящий поток воздуха (upwash) от концов крыльев соседа впереди." },
        { q: "What additional behavior did GPS tracking of ibises uncover?", options: ["Migrating ibises swap front positions far more often than geese", "Flyers synchronize their wingbeats to trace the partner right ahead", "Trailing flyers offset wing strokes to clear the wake ahead", "Front flyers produce extra upwash during brisk seasonal trips"], ans: 1, why: "Птицы намеренно синхронизируют взмахи крыльев, точно повторяя волнообразную траекторию впереди летящей." },
        { q: "Why do birds in the flock periodically switch who flies at the tip?", options: ["Only rested leaders can match wingbeat rhythms for everyone", "Flying at the front lacks upwash lift and drains stamina", "The front goose captures the strongest rising air in flight", "Rear geese lose lift while keeping the formation"], ans: 1, why: "Вожак не получает подъёмной силы от восходящего потока и быстрее устаёт, поэтому птицы сменяют друг друга." }
      ]
    },
    {
      id: "v12-lt6",
      title: "Vertical Farming: Promise and Limits",
      voice: "en-US-AriaNeural",
      script: "Inside converted city warehouses, vertical farms grow stacked trays of lettuce, basil, and strawberries under tuned LED lights without soil or pesticides. Because water circulates in a closed hydroponic loop, vertical farms use up to ninety-five percent less water than open desert fields and deliver crisp greens to downtown grocery stores within hours of harvest. Yet agricultural economists point out a major catch: while leafy herbs thrive indoors, energy-hungry staple crops such as wheat, rice, and corn remain far too expensive to grow under artificial lighting. As a result, most experts view vertical farms as a smart supplement for fresh urban produce rather than a replacement for traditional farmland.",
      questions: [
        { q: "What resource advantage of indoor vertical farms does the speaker highlight?", options: ["Tuned indoor lamps consume far less power than open farms", "Recirculating hydroponic loops lower farm water demands", "Stacked warehouse beds recycle field soil without any waste", "Converted urban buildings produce wheat and rice much faster"], ans: 1, why: "Замкнутый гидропонный контур сокращает расход воды до 95% по сравнению с открытыми полями." },
        { q: "Why are crops like wheat, rice, and corn seldom grown in vertical warehouses?", options: ["Closed irrigation loops supply too little moisture for herbs", "Running indoor lighting for staple grains costs too much", "Grain crops fail indoors without regular chemical pesticides", "City grocery shops already stock plenty of dry staples"], ans: 1, why: "Энергоёмкие злаки слишком дорого выращивать под искусственным освещением." },
        { q: "How do agricultural specialists generally characterize vertical farming's role?", options: ["A cheaper total substitute for open desert grain fields", "A useful supplement for local produce alongside open farmland", "A short-lived warehouse trend ill-suited to berries or herbs", "A pesticide-free model aimed primarily at corn and wheat"], ans: 1, why: "Как разумное дополнение для свежей городской зелени, а не замену обычным сельхозполям." }
      ]
    },
    {
      id: "v12-lt7",
      title: "How Medieval Guilds Maintained Quality",
      voice: "en-GB-SoniaNeural",
      script: "In medieval European towns, craftsmen such as bakers, weavers, and silversmiths belonged to strict trade associations called guilds. While modern observers sometimes remember guilds mainly for limiting outside competition, they also served a vital consumer-protection role in an era without government inspection agencies. Guild wardens routinely checked workshop scales, tested silver purity, and fined bakers who sold underweight loaves. To earn the rank of master and open an independent shop, a young artisan first spent years as an apprentice learning fundamentals, then traveled as a paid journeyman, and finally submitted a 'masterpiece' judged by senior peers. That demanding ladder kept technical standards remarkably reliable across generations.",
      questions: [
        { q: "How did medieval guilds safeguard local buyers in the absence of public regulators?", options: ["Senior masters forced traveling workers to discount fresh bread", "Guild officers verified bakers' scales and penalized short goods", "Trade groups welcomed outside rivals to curb local silver costs", "Town monitors referred dishonest bakers to public regulators"], ans: 1, why: "Смотрители гильдий проверяли весы, пробу серебра и штрафовали пекарей за недовес." },
        { q: "What final hurdle did a journeyman have to clear before opening an independent shop?", options: ["Clearing routine shop weight checks run by town wardens", "Getting a masterpiece endorsed by experienced guild peers", "Completing several extra years as a starting workshop trainee", "Confirming no outside weaver operated anywhere in town"], ans: 1, why: "После подмастерья нужно было представить «шедевр» на оценку старшим мастерам." },
        { q: "What balanced conclusion does the speaker draw about medieval guilds?", options: ["Their sole duty was verifying pure silver and fining bakers", "Though curbing outsiders, guilds kept standards dependable", "Blocking outside competition slowly ruined workshop standards", "Public inspection boards later copied their apprentice track"], ans: 1, why: "Несмотря на ограничение конкуренции, гильдии поколениями поддерживали надёжные стандарты ремесла." }
      ]
    },
    {
      id: "v12-lt8",
      title: "Why Some Lakes Turn Bright Pink",
      voice: "en-US-GuyNeural",
      script: "Visitors flying over Western Australia's Lake Hillier often do a double take: the water looks as vividly pink as strawberry milkshake, even when scooped into a clear glass. Unlike temporary algae blooms that cloud freshwater ponds, Lake Hillier keeps its bright hue year-round. Microbiologists sampling its ultra-salty water discovered that the color comes primarily from salt-loving microorganisms, especially a microalga called Dunaliella salina and red-pigmented halobacteria. To protect themselves from intense ultraviolet sunlight and extreme salt levels, these organisms synthesize orange-red carotenoid pigments—the same family of molecules that colors carrots. Because the lake's salinity rivals that of the Dead Sea, fish cannot live there, leaving the pink microbes free to thrive without grazing predators.",
      questions: [
        { q: "What accounts for Lake Hillier's permanent pink appearance?", options: ["Brief seasonal blooms resembling those inside freshwater ponds", "Salt-tolerant microbes that generate reddish natural pigments", "Optical sunlight effects that vanish inside a clear glass", "Harsh ultraviolet rays tinting coastal water pink in summer"], ans: 1, why: "Солелюбивые микроорганизмы (Dunaliella salina и галобактерии) вырабатывают красно-оранжевые пигменты." },
        { q: "Why do the lake's microorganisms manufacture orange-red pigments?", options: ["To deter hungry grazing fish from consuming surface algae", "As a biological shield against intense sunlight and salt", "To dilute extreme lake brine closer to normal pond levels", "To preserve their vivid milkshake shade inside glass jars"], ans: 1, why: "Каротиноидные пигменты защищают их от жёсткого ультрафиолета и экстремальной солёности." },
        { q: "Why can these microorganisms flourish in Lake Hillier without being consumed?", options: ["Harsh salinity levels prevent aquatic predators from surviving there", "Strong ultraviolet rays kill off local fish near the shoreline", "Their orange pigments make local microalgae bitter to fish", "Temporary coastal blooms block fish from entering salty bays"], ans: 0, why: "Из-за экстремальной солёности уровня Мёртвого моря рыбы и другие хищники там не выживают." }
      ]
    },
    {
      id: "v12-lt9",
      title: "How Passive Solar Houses Save Energy",
      voice: "en-US-ChristopherNeural",
      script: "When most people hear the phrase 'solar home,' they picture shiny solar panels on a roof. Today, though, let's look at a much older and simpler idea called passive solar design. Instead of using electric panels or machines, it uses building shape, windows, and heavy materials to control temperature. So, how does it work in the Northern Hemisphere? Architects place large windows on the south-facing wall under a carefully measured roof overhang. In winter, the sun stays low in the sky. Because of that angle, sunlight passes under the roof edge and warms thick stone, tile, or concrete floors. Architects call these floors thermal mass, which simply means heavy material that stores heat well. The floor absorbs warmth all afternoon and slowly releases it into the house after sunset. In summer, however, the midday sun climbs much higher in the sky. As a result, that exact same roof overhang casts shade across the windows and keeps rooms cool. There is one catch, though. Passive solar design only brings big savings when the south side has open sunlight. So shaded city lots or very cloudy regions still need a regular heating system.",
      questions: [
        { q: "What is the professor's main purpose in this talk?", options: ["To compare roof solar panels with traditional home heating systems", "To argue that stone floors are cheaper than wooden floors", "To explain how building design can naturally regulate indoor temperatures", "To show why modern city homes need larger south-facing windows"], ans: 2, why: "Главная цель лекции — объяснить, как пассивный солнечный дизайн естественным образом регулирует температуру в доме за счёт формы, окон и материалов." },
        { q: "How does the roof overhang work during different seasons in the Northern Hemisphere?", options: ["It lets low winter sunlight enter while shading windows in summer", "It blocks low winter sunlight while letting summer heat pass inside", "It collects midday summer sunlight and releases that warmth at night", "It moves up and down automatically as the sun changes position"], ans: 0, why: "Зимой низкое солнце проходит под козырёк в окна, а летом высокое полуденное солнце затеняется тем же козырьком." },
        { q: "Why does the professor mention thick stone, tile, or concrete floors?", options: ["To show which materials hold up the weight of roof overhangs", "To explain why summer heat stays trapped inside south-facing windows", "To compare older stone houses with buildings that use solar panels", "To give examples of surfaces that store daytime heat for night"], ans: 3, why: "Каменные, плиточные и бетонные полы приведены как примеры тепловой массы (thermal mass), накапливающей дневное тепло и отдающей его вечером." },
        { q: "What limitation of passive solar houses does the professor point out?", options: ["Heavy concrete floors lose all their stored warmth right before sunset", "Shaded properties and cloudy areas still require standard backup heating", "Roof overhangs do not work well on south-facing walls in winter", "Large glass windows prevent electric solar panels from working properly"], ans: 1, why: "Пассивный дизайн экономит много энергии только при открытом южном солнце; в затенённых или пасмурных местах всё равно нужно обычное отопление." }
      ]
    },
    {
      id: "v12-lt10",
      title: "How Crows Use Tools and Plan Ahead",
      voice: "en-GB-RyanNeural",
      script: "For many years, scientists believed that complex toolmaking and multi-step planning belonged almost only to humans and great apes. However, one surprising island bird, the New Caledonian crow, has changed that view. In the wild, these crows do not just pick up random sticks. Instead, they actually make specialized tools. For example, they strip bark from twigs to form small hooks. They also tear tough leaves into thin strips to pull insects out of rotting branches. Now, what really amazed researchers happened during controlled lab puzzles. In one famous study, scientists put a piece of meat inside a clear box. A bird could reach the meat only with a long stick, which was locked inside a barred tube. Nearby lay a short stick that could not reach the food, but could pull out the longer stick. Without any prior practice, several crows took the short stick, freed the long one, and got the food. Of course, researchers still debate how much comes from flexible thinking and how much comes from natural instinct. Even so, the results clearly show that advanced planning evolved independently in birds.",
      questions: [
        { q: "What is the main focus of the talk?", options: ["Why island birds prefer eating wild insects over laboratory food", "Evidence that a crow species makes tools and plans ahead", "How great apes originally learned to make hooks from twigs", "Why scientists stopped studying problem-solving behavior in great apes"], ans: 1, why: "Основная тема лекции — способность новокаледонских ворон изготавливать инструменты и планировать действия на несколько шагов вперёд." },
        { q: "Why does the professor mention hooked twigs and torn leaves?", options: ["To prove that crows only use tools inside laboratory experiments", "To show that wild crows copy behavior from great apes", "To argue that natural branches work better than laboratory sticks", "To show crows actually shape tools instead of using random sticks"], ans: 3, why: "Крючки из веток и полоски из листьев показывают, что в дикой природе вороны сами изготавливают орудия, а не берут случайные палки." },
        { q: "What was especially impressive about the crows in the two-stick puzzle?", options: ["Several birds solved the multi-step task on their first try", "The birds used the longer stick first to reach the shorter one", "Every bird learned the trick after days of careful practice", "The birds carved wooden hooks onto the sticks during testing"], ans: 0, why: "Несколько ворон без предварительной тренировки с первой попытки выполнили всю цепочку действий." },
        { q: "What question do scientists still debate about these crows?", options: ["Whether wild crows are able to pull insects from rotting wood", "Whether clear food boxes and barred tubes confuse most island birds", "How much of their skill comes from flexible thinking versus instinct", "Whether great apes can solve the two-stick puzzle faster than crows"], ans: 2, why: "Учёные до сих пор спорят, какая часть этого умения объясняется гибким мышлением, а какая — врождённым инстинктом." }
      ]
    },
    {
      id: "v12-lt11",
      title: "Why Coastal Mangroves Protect Shorelines",
      voice: "en-AU-NatashaNeural",
      script: "Along warm tropical coasts, tangled forests of mangrove trees grow right where salty ocean water meets muddy river mouths. Most land trees would quickly die in that salty mud. So, how do mangroves survive there? First, special filters in their roots keep most of the salt out before water enters the tree. Second, wet coastal mud contains very little oxygen. To solve this, mangroves send up upright roots above the mud, almost like tiny snorkels taking in air. Besides being tough plants, mangroves give coastal towns strong protection from storms. During hurricanes and cyclones, their tangled wall of tall roots slows down incoming waves. In fact, a wide mangrove forest can cut wave height by up to two-thirds before water reaches homes inland. Those calm, sheltered roots also trap soil and provide safe nurseries for young fish and crabs. Sadly, over recent decades, people have cleared huge mangrove areas for shrimp farms and beach resorts. Now, facing high storm repair costs, many countries are replanting young mangroves. Ecologists warn, though, that replanted trees fail unless planners restore natural ocean tides rather than planting on dry ground.",
      questions: [
        { q: "What is the professor mainly explaining in this talk?", options: ["How commercial shrimp farms changed water flow in river deltas", "Why beach resorts rely on young fish and coastal crabs", "How upright breathing roots differ from ordinary inland tree branches", "How mangroves survive salty coasts and protect towns from storms"], ans: 3, why: "Лекция объясняет, как мангры выживают в солёных прибрежных зонах и защищают города от штормовых волн." },
        { q: "Why does the professor compare some mangrove roots to tiny snorkels?", options: ["To show how tall tangled roots slow down strong storm waves", "To explain how the trees take in air above low-oxygen mud", "To explain how root filters remove dissolved salt from ocean water", "To show how underwater roots hide young fish and small crabs"], ans: 1, why: "Сравнение с трубками для ныряния (snorkels) поясняет, как вертикальные корни поднимаются над бедным кислородом илом, чтобы брать воздух." },
        { q: "How do healthy mangrove forests protect communities located inland?", options: ["They drink up all incoming ocean water before storms arrive", "They turn dry coastal banks into profitable commercial shrimp ponds", "Their tangled roots greatly reduce wave height during major storms", "Their root filters take salt out of heavy hurricane rainwater"], ans: 2, why: "Сплетённые корни мангров гасят силу штормовых волн, уменьшая их высоту до двух третей ещё до того, как вода дойдёт до домов." },
        { q: "What warning do ecologists give about replanting mangrove forests?", options: ["Young trees will not survive unless natural tidal flow is restored", "Replanted mangroves grow too slowly to shelter crabs or young fish", "New mangrove seedlings filter far less ocean salt than older trees", "Planting young mangroves costs cities more than repairing hurricane damage"], ans: 0, why: "Экологи предупреждают, что высаженные саженцы погибнут, если не восстановить естественные приливы вместо посадки на сухих берегах." }
      ]
    },
    {
      id: "v12-lt12",
      title: "The Economics of 'Freemium' Software",
      voice: "en-US-JennyNeural",
      script: "If you use cloud storage, music streaming, or design apps, you already know the freemium business model. The name simply combines 'free' and 'premium.' In this model, a basic app is free, while extra tools or storage require a monthly subscription. At first, that sounds risky: why pay server bills for millions of users who never spend a cent? Economists point out two major advantages. First, because the starter version costs nothing, people try it easily and recommend it to friends. That word-of-mouth growth saves companies a great deal of money on advertising. For example, when one student shares a cloud folder with classmates, everyone in the group tries the app automatically. Second, once people save personal projects and build daily habits in the free app, they already trust it. Paying to upgrade then feels much less risky than buying software they have never tested. Still, finding the right balance is tricky, since only two to five percent of free users ever pay. If the free version is too limited, people stop using it before they get hooked. Yet if it offers too much for free, almost nobody upgrades, and server costs can overwhelm the business.",
      questions: [
        { q: "What is the main topic of the professor's lecture?", options: ["The benefits and financial risks of offering free basic software", "Why cloud storage companies spend huge budgets on online advertising", "How music streaming apps lower their monthly server operating costs", "Why most college students avoid sharing design files with classmates"], ans: 0, why: "Лекция объясняет преимущества и финансовые риски модели freemium, когда базовая версия программы бесплатна, а расширенная продаётся по подписке." },
        { q: "Why does the professor mention sharing a cloud folder with classmates?", options: ["To explain why paying subscribers often cancel advanced design tools", "To show why student groups cause the highest server bills", "To illustrate how everyday use attracts new users without advertising", "To prove that most cloud storage users upgrade within weeks"], ans: 2, why: "Пример с общей папкой показывает, как обычное использование сервиса привлекает новых пользователей без затрат на рекламу." },
        { q: "Why does upgrading to a paid plan feel less risky for regular free users?", options: ["They already trust the app from daily use and saved work", "Recommendations from friends lower the cost of their monthly subscription", "The free starter plan already includes nearly every paid feature", "Software companies guarantee a full refund for all monthly plans"], ans: 0, why: "Пользователи уже хранят там свои проекты и привыкли к программе каждый день, поэтому доверяют ей." },
        { q: "What problem happens if a company's free version is too generous?", options: ["New users abandon the app before forming daily work habits", "The company must spend much more money on traditional ads", "Paying customers stop sharing cloud folders with friends and classmates", "Too few users pay to cover the company's server expenses"], ans: 3, why: "Если бесплатный тариф даёт слишком много, почти никто не переходит на платный, и доходы не покрывают расходы на серверы." }
      ]
    },
    {
      id: "v12-lt13",
      title: "How Ice Cores Reveal Past Climates",
      voice: "en-CA-LiamNeural",
      script: "How do climate scientists learn what Earth's air was like half a million years ago? Since no weather logs exist, they travel to the freezing centers of Greenland and Antarctica, where snow never melts. Every winter, fresh snow piles up and slowly packs down into solid annual layers of ice. By drilling straight down, teams pull up long frozen cylinders called ice cores. Some cores reach three kilometers deep and preserve a climate record going back eight hundred thousand years. So, how do researchers actually read this frozen history? They look at two main clues. First, as soft snow turns into solid ice, it traps tiny bubbles of ancient air. In the lab, scientists crush small slices inside a vacuum to measure past carbon dioxide and methane levels directly. Second, they measure oxygen isotopes, which are simply heavier and lighter forms of oxygen atoms inside the frozen water. Because those atoms evaporate differently depending on global warmth, their ratio acts like a natural thermometer. There is one catch, though: air bubbles seal shut centuries after the snow falls. Because of that delay, scientists must carefully match each gas age with the ice around it.",
      questions: [
        { q: "What is the main subject of the talk?", options: ["Why Greenland receives much heavier winter snowfall than Antarctica does", "How deep polar ice cores preserve clues about past climates", "How modern weather logs replaced older methods of studying methane", "Why ancient air slowly leaks out of frozen polar layers"], ans: 1, why: "Основная тема лекции — как глубокие ледяные керны из Гренландии и Антарктиды сохраняют данные о древнем климате и атмосфере." },
        { q: "How do scientists measure ancient carbon dioxide and methane levels?", options: ["By crushing ice samples in a vacuum to test trapped air", "By comparing heavy and light oxygen atoms inside melted snow", "By counting annual frozen snow layers down to three kilometers", "By recording how quickly polar ice warms up during winter"], ans: 0, why: "Учёные измельчают образцы льда в вакууме, чтобы напрямую измерить состав древнего воздуха из запечатанных пузырьков." },
        { q: "Why does the professor call oxygen isotopes a natural thermometer?", options: ["They heat up laboratory chambers whenever ice slices are crushed", "They show how long loose snow took to trap air bubbles", "They hold carbon dioxide inside polar ice during freezing winters", "Their ratio in frozen water shows how warm Earth once was"], ans: 3, why: "Соотношение тяжёлых и лёгких атомов кислорода зависит от температуры испарения, поэтому показывает древние температуры Земли." },
        { q: "What challenge do scientists face when dating ice-core records?", options: ["Summer melting frequently erases annual snow bands in central Antarctica", "Air bubbles close off centuries later than the surrounding snow", "Deep drilling equipment destroys most microscopic air bubbles during collection", "Changing methane levels alter oxygen ratios inside frozen water layers"], ans: 1, why: "Пузырьки воздуха окончательно запечатываются на столетия позже выпадения снега, поэтому возраст газа и окружающего льда приходится отдельно согласовывать." }
      ]
    },
    {
      id: "v12-lt14",
      title: "Why Cinema Sound Designers Use Foley",
      voice: "en-US-AriaNeural",
      script: "Next time you watch a movie, listen to footsteps on gravel, a rustling coat, or a cup hitting a table. You might assume microphones picked up all those everyday sounds right on the film set. In reality, almost none of them survive into the finished movie. Film sets are surprisingly loud, filled with humming generators, camera fans, and busy crew members. Because of that noise, sound crews aim microphones almost entirely at the actors' voices. Everything else gets rebuilt later by specialists called Foley artists, named after Hollywood pioneer Jack Foley. They watch the edited movie in a quiet studio and perform everyday sounds live to match the video. Now, here is what surprises students most: real objects often sound flat or fake through a microphone. For example, to recreate footsteps on snow, an artist might squeeze cornstarch inside a leather bag. Similarly, the sound of gentle rain often comes from bacon frying softly in a pan. Recording dialogue and sound effects on separate tracks brings another big advantage. Studios can easily dub a movie into dozens of foreign languages without losing a single footstep or door slam.",
      questions: [
        { q: "What is the professor's primary focus in this talk?", options: ["How Jack Foley designed directional microphones for outdoor movie shoots", "Why sound engineers avoid recording noisy wool coats on set", "Why movies recreate everyday sounds inside quiet recording studios", "How studios translate spoken movie lines during live film shoots"], ans: 2, why: "Лекция объясняет, почему бытовые звуки в кино записывают заново в тихой студии (фоли-артисты), а не оставляют со съёмочной площадки." },
        { q: "Why are background sounds from a film set rarely kept in the final movie?", options: ["Studio workers cannot match live footsteps with edited movie scenes", "Actors dislike wearing noisy heavy coats near overhead film microphones", "Directors erase on-set recordings so international actors can rewrite lines", "Equipment and crew noise force sound teams to focus on speech"], ans: 3, why: "Из-за шума генераторов, вентиляторов камер и съёмочной группы микрофоны на площадке направляют почти исключительно на голоса актёров." },
        { q: "Why does the professor mention cornstarch in leather and frying bacon?", options: ["To show how sound crews hide generator noise during filming", "To show that substitute props often sound better than real ones", "To compare Jack Foley's older techniques with modern digital microphones", "To explain why winter snow scenes cost more to film outdoors"], ans: 1, why: "Крахмал в кожаном мешочке и жарящийся бекон показывают, что заменители часто звучат через микрофон убедительнее настоящих снега и дождя." },
        { q: "What extra benefit comes from keeping Foley effects separate from dialogue?", options: ["Film crews no longer need special microphones on loud sets", "Studios no longer need actors to speak lines during shoots", "Foreign-language versions keep every original sound effect intact", "Power generators and camera fans sound quieter in edited scenes"], ans: 2, why: "Раздельные дорожки позволяют дублировать фильм на десятки языков, полностью сохраняя все шаги и фоновые звуки." }
      ]
    },
    {
      id: "v12-lt15",
      title: "How Public Libraries Evolved Into Community Hubs",
      voice: "en-GB-SoniaNeural",
      script: "About twenty years ago, many tech writers predicted that smartphones, search engines, and e-books would soon leave public libraries empty. Yet recent city attendance data show the opposite, with visits holding steady or even rising in many places. So, why were those early predictions wrong? Simply put, public libraries quietly broadened what they offer the community. Printed books and quiet study rooms are still central, of course. However, modern branches also serve as active neighborhood hubs. For example, many libraries lend laptops and portable Wi-Fi hotspots to families without reliable home internet. Others host weekly language practice circles for newcomers, or run free resume workshops and 3-D printing classes. Urban sociologists often describe libraries as 'third places.' In other words, they are welcoming indoor spaces outside home and work where anyone can spend hours without buying anything. Still, this wider mission creates real pressure on library staff. Librarians now take on tough technical and social support duties, often while city budgets remain tight. That reminds local governments that thriving community centers still depend on steady public funding.",
      questions: [
        { q: "What is the main point of the talk?", options: ["Printed book collections are quickly disappearing from most city libraries", "Smartphones and e-books caused a sharp drop in library visits", "City budget cuts have forced libraries to charge entry fees", "Public libraries stayed popular by expanding into active community centers"], ans: 3, why: "Главная мысль лекции: вопреки прогнозам, публичные библиотеки остались востребованными, расширив свою роль до общественных центров." },
        { q: "Why does the professor mention lending Wi-Fi hotspots and hosting resume workshops?", options: ["To show why quiet study rooms are no longer needed", "To prove that local governments recently raised most library budgets", "To give examples of modern library services beyond lending books", "To explain why tech writers expected e-books to become unpopular"], ans: 2, why: "Выдача Wi-Fi-роутеров и карьерные воркшопы приводятся как примеры современных услуг библиотек помимо выдачи книг." },
        { q: "Why do urban sociologists call public libraries 'third places'?", options: ["They keep quiet study rooms open strictly for city employees", "Anyone can stay inside for hours without having to buy anything", "They connect home internet networks with small neighborhood coffee shops", "They welcome newcomers to town more often than longtime residents"], ans: 1, why: "«Третье место» — это открытое пространство вне дома и работы, где каждый может проводить часы, не покупая ничего и не платя за вход." },
        { q: "What ongoing challenge for libraries does the professor mention at the end?", options: ["Staff handle wider community needs despite having limited city budgets", "Local families hesitate to borrow laptops or join language groups", "Busy 3-D printing classes disturb visitors inside quiet study rooms", "Search engines and smartphones continue reducing daily library branch visits"], ans: 0, why: "Библиотекарям приходится выполнять всё больше технической и социальной работы при ограниченных городских бюджетах." }
      ]
    },
    {
      id: "v12-lt16",
      title: "How Salt Marshes Trap Carbon ('Blue Carbon')",
      voice: "en-US-GuyNeural",
      script: "When most people think about nature trapping carbon to slow climate change, giant tropical rainforests come to mind first. Yet coastal scientists highlight a less famous natural helper called 'blue carbon.' That term means carbon stored by ocean-side habitats, especially salt marshes—muddy coastal grasslands flooded twice daily by tides. Surprisingly, a healthy salt marsh can store carbon underground several times faster than an inland forest of the same size. So, why does that happen? On a dry forest floor, fallen leaves sit in air rich in oxygen. Because of that oxygen, microbes break the leaves down quickly and send most of the carbon back into the air. In wet marsh mud, however, there is very little oxygen. As a result, dead grass roots rot very slowly, piling up in thick soil layers that trap carbon for centuries. In addition, rising tides wash in fresh mud and bury older plant layers even deeper. This also explains why conserving salt marshes is so urgent. When developers drain or dig through a marsh for shipping lanes, oxygen suddenly reaches the buried mud. That exposure breaks down the old layers and quickly sends centuries of stored carbon back into the atmosphere.",
      questions: [
        { q: "What is the main topic of this talk?", options: ["How coastal marshes store carbon and why damaging them harms climate", "Why tropical rainforests store more carbon per acre than coastal marshes", "How new shipping lanes improve daily tide flow through coastal bays", "Why forest microbes break down dead roots slower than ocean microbes"], ans: 0, why: "Лекция объясняет, как приливные солёные болота накапливают углерод в почве и почему их осушение опасно для климата." },
        { q: "Why does dead plant material last much longer in salt marshes than in dry forests?", options: ["Marsh grasses grow taller and have thicker leaves than forest trees", "Daily ocean tides push extra oxygen deep into buried grass roots", "Dry woodland floors have almost no microbes that break down leaves", "Wet marsh mud lacks oxygen, which slows down plant decay greatly"], ans: 3, why: "В мокром болотном иле крайне мало кислорода, поэтому отмершие корни разлагаются очень медленно и углерод удерживается веками." },
        { q: "Why does the professor mention fresh mud brought in by rising tides?", options: ["To show how ocean tides wash dead grass out of shipping lanes", "To explain why inland forest soil buries fallen leaves much faster", "To add another way marshes bury old plant matter even deeper", "To argue that digging shipping channels helps thicken coastal marsh soil"], ans: 2, why: "Свежий ил от приливов дополнительно засыпает старые растительные остатки и ещё надёжнее консервирует углерод." },
        { q: "What happens when a salt marsh is drained or dug up for development?", options: ["Coastal grasses grow twice as fast along the newly opened lanes", "Air reaches the buried mud and releases long-stored carbon quickly", "Fresh mud seals off old soil layers from incoming ocean air", "The marsh starts storing carbon at the same speed as forests"], ans: 1, why: "При осушении или раскопке кислород попадает в старый ил, и накопленный за столетия углерод быстро возвращается в атмосферу." }
      ]
    }
  ];

  const NEW_ANNOUNCEMENTS = [
    {
      id: "v12-la1",
      title: "Dining Hall Early Closure for Staff Training",
      voice: "en-US-JennyNeural",
      script: "Attention residents. This Friday, the West Commons Dining Hall will close early at 5:30 p.m. instead of 8:00 p.m. for mandatory kitchen safety training. Students on meal plans can eat dinner at East Bistro, which will extend its hours until 9:30 p.m. Grab-and-go boxed meals will also be available at West Commons from 4:00 to 5:30 p.m. Regular hours resume Saturday morning.",
      questions: [
        { q: "Why is West Commons shutting its doors earlier than usual on Friday?", options: ["Resident diners are shifting to East Bistro all weekend", "Food workers must finish mandatory kitchen safety instruction", "Employees need the hall to pack boxed lunches until 8:00", "The campus hall is trialing shorter regular Friday hours"], ans: 1, why: "Персонал должен пройти обязательный инструктаж по технике безопасности на кухне." },
        { q: "What dinner option is open to meal-plan students at 7:30 p.m. Friday?", options: ["Getting dinner at East Bistro while it stays open later", "Grabbing a packed meal box from West Commons counter", "Sitting down in West Commons ahead of an 8:00 closing", "Waiting until West Commons reopens for late service at 9:30"], ans: 0, why: "East Bistro продлевает работу до 21:30 для студентов с планом питания." }
      ]
    },
    {
      id: "v12-la2",
      title: "Campus Shuttle Reroute During Marathon",
      voice: "en-GB-SoniaNeural",
      script: "Good morning, riders. Because the City Half-Marathon closes River Road this Sunday from 7:00 a.m. to 1:00 p.m., the Express Bus to Downtown Station will depart from Gate C instead of the Main Arch. Buses will still run every twenty minutes, though trips may take ten minutes longer due to detour traffic. Normal departure from the Main Arch resumes at 1:30 p.m.",
      questions: [
        { q: "Where should riders board the Downtown Express at 10:00 a.m. Sunday?", options: ["From the Main Arch before normal routes halt", "At the relocated Gate C express pickup", "Along River Road beside the race barricades", "Outside Downtown Station until 1:30 Sunday"], ans: 1, why: "С 7:00 до 13:00 отправление временно перенесено на Gate C." },
        { q: "How does the race detour change Sunday morning shuttle service?", options: ["Shuttles depart twice as fast instead of every twenty", "Detour traffic could slow each ride by around ten minutes", "All rides toward Downtown Station halt until early afternoon", "Gate C stays blocked for riders until 1:00 Sunday"], ans: 1, why: "Интервал остаётся 20 минут, но дорога может занять на 10 минут дольше из-за объезда." }
      ]
    },
    {
      id: "v12-la3",
      title: "Gym Locker Clean-Out Notice",
      voice: "en-US-GuyNeural",
      script: "Attention Fitness Center members. All rented semester lockers must be emptied and padlocks removed by 6:00 p.m. this Sunday, December 13, ahead of winter sanitization. Any locks remaining Monday morning will be cut, and unclaimed items will be held at the Equipment Desk for fourteen days before being donated. Day-use lockers on the upper level remain available all week.",
      questions: [
        { q: "What will happen to belongings left locked in semester lockers past Sunday evening?", options: ["Workers will shift abandoned bags into upper-level day lockers", "Staff will cut remaining locks and store items briefly before donation", "Unclaimed gear will be sent to charity first thing Monday morning", "Members receive fourteen extra days ahead of winter cleaning"], ans: 1, why: "В понедельник утром замки срежут, а вещи подержат на Equipment Desk 14 дней перед передачей на благотворительность." },
        { q: "Which storage option remains open to gym members throughout the coming week?", options: ["Overnight storage bins kept behind the Equipment Desk", "Day-use lockers located on the upper building floor", "Rented semester lockers cleared early before December 13", "Unclaimed bins held unlocked for fourteen days"], ans: 1, why: "Дневные шкафчики на верхнем уровне остаются доступны всю неделю." }
      ]
    },
    {
      id: "v12-la4",
      title: "Guest Author Talk Relocated",
      voice: "en-CA-LiamNeural",
      script: "A quick update for tonight's lecture by journalist Marcus Reed. Because more than three hundred students registered—far exceeding the seats in Humanities 105—the talk has been moved to the Main Auditorium across the quad. Start time stays 7:00 p.m., and doors open at 6:30. Books will be signed in the auditorium lobby right after the Q&A.",
      questions: [
        { q: "Why did organizers transfer tonight's event to a different venue?", options: ["Humanities 105 lacks lobby space for after-talk autographs", "More attendees registered than Humanities 105 can seat", "Fewer than three hundred readers signed up for tonight's event", "Marcus Reed asked to start an earlier session by the quad"], ans: 1, why: "Зарегистрировалось более 300 человек — мест в Humanities 105 не хватило." },
        { q: "What takes place at 6:30 p.m. at the Main Auditorium?", options: ["Journalist Marcus Reed begins speaking on the stage", "Doors unlock so guests can enter the Main Auditorium", "The author begins signing copies out in the main lobby", "Guests gather by the quad before the lecture"], ans: 1, why: "В 18:30 открываются двери аудитории, а сама лекция начнётся в 19:00." }
      ]
    },
    {
      id: "v12-la5",
      title: "Student Health Center Flu Shot Clinic",
      voice: "en-AU-NatashaNeural",
      script: "The Student Health Center is hosting a walk-in flu vaccine clinic this Tuesday and Wednesday from 10:00 a.m. to 4:00 p.m. in the Student Union Ballroom. No appointment is required, and vaccines are free for all enrolled students—just bring your student ID card and wear a short-sleeved shirt. Students needing other prescriptions should still visit the main Health Center building.",
      questions: [
        { q: "What must an enrolled student bring to get a flu vaccine at the ballroom?", options: ["A signed prescription from a campus health doctor", "Their valid student ID card at the ballroom clinic", "Confirmation of a Tuesday or Wednesday appointment slot", "Payment to cover the standard flu vaccine fee"], ans: 1, why: "Запись и оплата не нужны — достаточно показать студенческий ID." },
        { q: "Where should a student go on Tuesday to pick up a different prescription?", options: ["To the Student Union Ballroom during walk-in hours", "To the main Health Center building as usual", "To the Ballroom desk after Wednesday afternoon hours", "To the Student Union lobby to schedule appointments"], ans: 1, why: "За другими рецептами нужно обращаться в основное здание Student Health Center." }
      ]
    },
    {
      id: "v12-la6",
      title: "Computer Lab Software Maintenance",
      voice: "en-US-ChristopherNeural",
      script: "Please note that all desktop workstations in Science Hall Lab 302 will restart automatically tonight at 11:00 p.m. for a scheduled operating-system update. Any unsaved files left open will be lost, so please back up your work to cloud storage or a flash drive before 10:45 p.m. The lab will reopen as usual at 7:30 a.m. tomorrow; meanwhile, the 24-hour computers in the Main Library remain unaffected.",
      questions: [
        { q: "What are Lab 302 users asked to do before 10:45 p.m.?", options: ["Run the scheduled system update manually before 11:00 p.m.", "Back up their open files online or onto a flash drive", "Leave open projects running until the lab reopens tomorrow", "Move their desktop computers over to the Main Library"], ans: 1, why: "В 23:00 компьютеры перезагрузятся и несохранённые файлы пропадут, поэтому нужно сохранить их в облако или на флешку." },
        { q: "Which campus computers will remain available after 11:00 p.m. tonight?", options: ["The Lab 302 desktops right after they restart", "The 24-hour computers located in the Main Library", "No campus computers until 7:30 a.m. tomorrow morning", "Science Hall laptops connected to campus cloud backups"], ans: 1, why: "Круглосуточные компьютеры в главной библиотеке обновление не затронет." }
      ]
    },
    {
      id: "v12-la7",
      title: "Library Silent Floor Policy Reminder",
      voice: "en-GB-RyanNeural",
      script: "Friendly reminder to everyone studying in the Main Library during midterms: the fourth floor is designated strictly for silent individual work. Phone calls, video meetings, and group discussions are not permitted on floor four, even with headphones. If you need to collaborate or join an online call, please head down to the second-floor group zone or reserve a glass study booth on the first floor.",
      questions: [
        { q: "What is not allowed on the fourth floor of the Main Library?", options: ["Reserving a first-floor study booth during midterm exam week", "Making calls or holding group discussions, even with headphones", "Listening quietly with headphones while studying alone for midterms", "Reading textbooks silently on floor four for several hours"], ans: 1, why: "На 4-м этаже запрещены звонки, видеовстречи и групповые обсуждения даже в наушниках." },
        { q: "Where should students go if they need to join an online call?", options: ["To any quiet fourth-floor desk while wearing noise-canceling headphones", "To the second-floor group area or a first-floor booth", "To a private corner room up on the fourth floor", "Outside the library entrance until midterm exams are over"], ans: 1, why: "Для звонков и совместной работы нужно спуститься в зону 2-го этажа или забронировать стеклянную кабинку на 1-м." }
      ]
    },
    {
      id: "v12-la8",
      title: "Botanical Greenhouse Winter Hours",
      voice: "en-US-AriaNeural",
      script: "Starting November 1, the Campus Botanical Greenhouse switches to winter hours: Tuesday through Sunday from 10:00 a.m. to 4:00 p.m., closed Mondays for plant care. Free guided tours depart Saturdays at 11:00 a.m. and 2:00 p.m. Please remember that flash photography is not allowed, and backpacks larger than a handbag must be stored in the free entrance lockers to protect delicate orchids along the narrow paths.",
      questions: [
        { q: "Why is the botanical greenhouse closed every Monday?", options: ["Tour guides lead free public walks from morning to afternoon", "Staff close the greenhouse on Mondays to care for the plants", "Winter schedules keep the building closed until Tuesday afternoon", "Entrance lockers are cleaned and repaired every Monday morning"], ans: 1, why: "По понедельникам оранжерея закрыта для ухода за растениями (plant care)." },
        { q: "Why must visitors leave large backpacks in the entrance lockers?", options: ["To keep camera flashes from disturbing Saturday guided tours", "To avoid bumping delicate orchids along the narrow paths", "Because handbags and small cameras are banned indoors too", "To help visitors move faster once winter hours begin"], ans: 1, why: "Большие рюкзаки оставляют в камерах хранения, чтобы не задеть хрупкие орхидеи на узких дорожках." }
      ]
    },
    {
      id: "v12-la9",
      title: "Student Art Exhibition Submissions",
      voice: "en-US-JennyNeural",
      script: "Calling all student photographers, painters, and sculptors! Submissions for the Spring Campus Art Show are now open through Friday, March 12 at 5:00 p.m. Each student may submit up to two pieces online—do not drop off physical artwork yet. Selected artists will be notified by March 19 and asked to deliver framed works to the Gallery Annex on March 24.",
      questions: [
        { q: "How should students submit their artwork before the March 12 deadline?", options: ["By bringing framed pieces directly to the Gallery Annex", "By sending up to two artwork entries online first", "By dropping off unframed paintings before Friday at five", "By waiting until March 19 to send their files"], ans: 1, why: "До 12 марта каждый студент подаёт до двух работ онлайн, приносить оригиналы пока нельзя." },
        { q: "What happens on March 24 according to the announcement?", options: ["Online entries for the Spring Art Show close at five", "Student artists find out whose pieces have been chosen", "Selected artists bring their framed pieces to the gallery", "Students upload digital copies before the art show opens"], ans: 2, why: "Отобранные авторы приносят оформленные работы в Gallery Annex 24 марта." }
      ]
    },
    {
      id: "v12-la10",
      title: "Campus Parking Lot Closure",
      voice: "en-CA-LiamNeural",
      script: "Important parking alert for Thursday, April 8. Lot B behind the Athletics Arena will be closed from 6:00 a.m. to 4:00 p.m. to accommodate visiting teams for the regional track meet. Students holding Lot B permits may park in the West Garage at no extra charge all day Thursday. Any cars left in Lot B after 6:00 a.m. risk being towed at the owner's expense.",
      questions: [
        { q: "Why will Lot B be closed for most of Thursday, April 8?", options: ["Tow trucks need room to clear cars near the arena", "Visiting teams for a regional track meet need the space", "West Garage drivers are moving behind the arena until four", "Maintenance workers are replacing permit gates early Thursday morning"], ans: 1, why: "Парковку закрывают для приехавших команд региональных соревнований по лёгкой атлетике." },
        { q: "Where can Lot B permit holders park for free on Thursday?", options: ["Behind the Athletics Arena between 6:00 a.m. and 4:00 p.m.", "Inside the West Garage for free all day on Thursday", "In the West Garage after buying a special daily ticket", "Next to the visiting teams once afternoon races are finished"], ans: 1, why: "Владельцы пропусков Lot B могут бесплатно парковаться в West Garage весь четверг." }
      ]
    },
    {
      id: "v12-la11",
      title: "Bookstore Extended Finals Return Window",
      voice: "en-GB-SoniaNeural",
      script: "Good news for students with rented textbooks: because two final exams were postponed due to snow, the Campus Bookstore has extended the rental return deadline from Friday, December 18 to Monday, December 21 at 5:00 p.m. If you have already left town, you can print a prepaid shipping label from your bookstore account—packages postmarked by December 21 will have no late fees.",
      questions: [
        { q: "Why did the Campus Bookstore extend the textbook return deadline by three days?", options: ["Most students had already left town before December 18", "Snow forced two final exams to be postponed until later", "Bad weather stopped staff from printing shipping labels", "Students asked for extra time to avoid late fees"], ans: 1, why: "Из-за снегопада перенесли два итоговых экзамена, поэтому срок возврата продлили до 21 декабря." },
        { q: "How can students who have already left campus avoid late fees?", options: ["By making sure packages arrive back on campus by Friday", "By mailing books with a prepaid label by December 21", "By paying standard postage before the rescheduled final exams", "By extending their textbook rentals through the bookstore website"], ans: 1, why: "Нужно распечатать предоплаченный ярлык из аккаунта и отправить посылку со штемпелем до 21 декабря." }
      ]
    },
    {
      id: "v12-la12",
      title: "Language Exchange Coffee Hour",
      voice: "en-AU-NatashaNeural",
      script: "Want to practice speaking Spanish, French, Japanese, or English in a relaxed setting? Join the International Center's Language Coffee Hour every Wednesday from 4:00 to 5:30 p.m. in the Atrium Lounge. Tables are labeled by language and open to all skill levels, from total beginners to fluent speakers. Free coffee and tea are served—just bring your own reusable mug if you have one.",
      questions: [
        { q: "Who is welcome to join the Wednesday sessions?", options: ["Only advanced students who speak all four languages fluently", "Students at any skill level, including complete beginners", "International Center members who reserve a table beforehand", "Anyone who buys coffee or tea at the Atrium Lounge"], ans: 1, why: "Встречи открыты для всех уровней владения языком — от новичков до свободно говорящих." },
        { q: "What are students encouraged to bring if they have one?", options: ["Printed signs showing which language they want to practice", "Their own reusable mug to use for free coffee or tea", "Extra coffee or snacks to share with their table", "Small change to pay for drinks during the event"], ans: 1, why: "Кофе и чай бесплатны, а участников просят по возможности принести свою многоразовую кружку." }
      ]
    },
    {
      id: "v12-la13",
      title: "Science Museum Free Student Night",
      voice: "en-US-GuyNeural",
      script: "This Thursday evening, the City Science Museum is hosting its monthly Free Student Night from 5:00 to 9:00 p.m. General exhibits are free with any university ID, and the new Planetarium Dome show costs just three dollars instead of the usual twelve. Tickets for the 7:00 p.m. planetarium show often sell out early, so stop by the ticket counter as soon as you arrive.",
      questions: [
        { q: "What costs three dollars during Thursday's student night?", options: ["General museum exhibits when you show a student ID", "Admission to the museum's new Planetarium Dome show", "Discounted main-hall admission instead of the usual twelve", "A monthly museum pass purchased after five o'clock"], ans: 1, why: "Основные залы бесплатны по студенческому ID, а новое шоу в куполе планетария стоит $3 вместо $12." },
        { q: "What does the speaker advise for students who want to see the 7:00 p.m. show?", options: ["Visit the general exhibits first before going to the counter", "Pick up planetarium tickets at the counter right upon arrival", "Pay the regular twelve dollars to guarantee a seat", "Show a university ID at the dome entrance at seven"], ans: 1, why: "Билеты на сеанс в 19:00 быстро раскупают, поэтому советуют подойти к кассе сразу по приходе." }
      ]
    },
    {
      id: "v12-la14",
      title: "Campus Mailroom Holiday Hours",
      voice: "en-US-ChristopherNeural",
      script: "Attention all residence hall students. Next week before winter break, the Campus Mailroom will extend pickup hours until 7:00 p.m. Monday through Thursday to help clear holiday package deliveries. Please wait for the 'Ready for Pickup' email rather than tracking alerts from delivery carriers, since staff need a few hours to log incoming boxes. Unclaimed packages will be stored safely until dorms reopen on January 10.",
      questions: [
        { q: "When should residents go to pick up a package?", options: ["As soon as a delivery company sends a tracking alert", "After receiving a mailroom email saying it is ready", "Only after 7:00 p.m. from Monday through Thursday night", "Right before student dorms reopen on January 10"], ans: 1, why: "Нужно дождаться письма «Ready for Pickup» от почтового отделения, а не уведомления курьерской службы." },
        { q: "What will happen to packages that are not picked up before winter break?", options: ["Delivery companies will return them straight to the senders", "Staff will store them safely until dorms reopen January 10", "Mailroom workers will discard leftover boxes on Thursday evening", "Students must pay an extra fee before winter break ends"], ans: 1, why: "Незабранные посылки безопасно сохранят до открытия общежитий 10 января." }
      ]
    },
    {
      id: "v12-la15",
      title: "Outdoor Movie Night Moved Indoors",
      voice: "en-US-AriaNeural",
      script: "Quick weather update for tonight's Campus Cinema screening! Because evening temperatures are forecast to drop near freezing with gusty wind, tonight's 8:00 p.m. movie has moved from the South Lawn into the Student Center Theater. Admission stays free, popcorn is still provided, and folding blankets are no longer needed—though please remember no glass containers inside the theater.",
      questions: [
        { q: "Why was tonight's movie moved to a different location?", options: ["Students brought glass bottles onto the South Lawn", "Near-freezing temperatures and gusty winds are expected", "Unusually warm weather changed the outdoor movie schedule", "Free popcorn attracted a larger crowd than expected"], ans: 1, why: "Прогнозируются почти нулевые температуры и порывистый ветер, поэтому показ перенесли в помещение." },
        { q: "What rule must students follow inside the Student Center Theater?", options: ["Folding blankets must be placed over the theater seats", "No glass bottles or containers are allowed inside the theater", "Free popcorn and outside snacks cannot be brought inside", "Students arriving after 8:00 p.m. must pay for tickets"], ans: 1, why: "В зал Student Center Theater запрещено проносить стеклянную тару." }
      ]
    }
  ];

  const NEW_CONVERSATIONS = [
    {
      id: "v12-lv1",
      title: "Missing Library Book Fine",
      turns: [
        { voice: "en-US-GuyNeural", text: "Hi, I got an email saying I owe twenty dollars for an overdue history book, but I dropped it in the outside return slot on Tuesday night." },
        { voice: "en-US-JennyNeural", text: "Let me check your account. Hmm, it still shows checked out—sometimes thick hardcovers slide toward the back of the bin and miss the morning scan. Let me walk over and check the cart." },
        { voice: "en-US-GuyNeural", text: "Thanks! I'm hoping to register for spring classes tonight, and the email mentioned a registration hold." },
        { voice: "en-US-JennyNeural", text: "Good news—it was sitting right on the reshelving shelf! I'll clear the fine right now and lift the hold so you can register tonight." }
      ],
      questions: [
        { q: "Why is the student especially eager to clear up the overdue notice today?", options: ["He plans to return another hardcover book tonight", "A library hold could keep him from registering tonight", "The twenty-dollar fine will double after Tuesday night", "He needs to check out the same book again"], ans: 1, why: "В письме предупредили о блокировке регистрации, а он планирует записаться на весенние курсы сегодня вечером." },
        { q: "Where did the librarian find the missing history book?", options: ["Stuck at the back of the return bin", "Sitting on the reshelving shelf inside the library", "Hidden at the bottom of the morning cart", "Still left on the student's desk at home"], ans: 1, why: "Книга уже лежала на полке для расстановки (reshelving shelf)." }
      ]
    },
    {
      id: "v12-lv2",
      title: "Switching Lab Sections",
      turns: [
        { voice: "en-US-AriaNeural", text: "Professor Patel, do you have a minute? I'm enrolled in your Thursday afternoon chemistry lab, but my part-time campus job just shifted my hours to Thursdays." },
        { voice: "en-US-ChristopherNeural", text: "Let's see. The Tuesday lab is completely full, unfortunately. What about Wednesday morning at nine?" },
        { voice: "en-US-AriaNeural", text: "Wednesday at nine works great—I don't have class until eleven." },
        { voice: "en-US-ChristopherNeural", text: "Perfect. Two seats just opened in Wednesday's section. Email the department secretary today and copy me so she can process the swap before Friday's lab quiz." }
      ],
      questions: [
        { q: "Why does the student want to switch out of her Thursday chemistry lab?", options: ["She wants to skip Friday's chemistry lab quiz", "Her campus job recently moved her shifts to Thursdays", "She heard the Thursday lab section is already full", "Only two seats remain open in the Tuesday section"], ans: 1, why: "Смены на её кампусной подработке перенесли на четверг, из-за чего возникло совпадение с лабораторной." },
        { q: "What should the student do next to finish switching sections?", options: ["Check later to see if Tuesday spots open up", "Email the department secretary today and copy the professor", "Wait for Professor Patel to email her before Friday", "Ask her campus supervisor to change her work shifts"], ans: 1, why: "Нужно сегодня написать секретарю кафедры с копией профессору Пателю." }
      ]
    },
    {
      id: "v12-lv3",
      title: "Printing Poster Before Deadline",
      turns: [
        { voice: "en-GB-RyanNeural", text: "Excuse me, I uploaded my poster file for the undergraduate showcase tomorrow morning, and I wanted to check if it's ready." },
        { voice: "en-GB-SoniaNeural", text: "Oh, I'm glad you stopped by—we tried emailing you an hour ago. The chart resolution was quite low, so the axis labels would print blurry at full poster size." },
        { voice: "en-GB-RyanNeural", text: "Yikes! I have the original high-resolution PDF on my laptop right here. If I send it over in ten minutes, can it still be printed before you close at six?" },
        { voice: "en-GB-SoniaNeural", text: "Sure—bring it on a USB drive or email it directly to the print desk before four o'clock, and I'll bump it to the front of the queue." }
      ],
      questions: [
        { q: "Why did the print shop not print the student's poster yet?", options: ["He uploaded his PDF after the four o'clock deadline", "The low-resolution chart labels would look blurry when printed", "The undergraduate showcase was moved to tomorrow at six", "The print desk only accepts files on USB drives"], ans: 1, why: "Разрешение графика оказалось слишком низким — подписи осей вышли бы размытыми на большом постере." },
        { q: "What does the staff member offer to do if he sends the new file on time?", options: ["Keep the print shop open past six o'clock tonight", "Move his poster to the front of the print line", "Fix the blurry chart labels on his original file", "Deliver his finished poster directly to the morning showcase"], ans: 1, why: "Если файл поступит до 16:00, она перенесёт заказ в начало очереди, чтобы успеть до закрытия в 18:00." }
      ]
    },
    {
      id: "v12-lv4",
      title: "Campus Café Order Mix-Up",
      turns: [
        { voice: "en-US-JennyNeural", text: "Hi, I ordered an oat-milk latte and a spinach wrap, and the cup label says whole milk—I'm lactose intolerant." },
        { voice: "en-CA-LiamNeural", text: "Oh, I'm really sorry about that! We had two similar tickets back to back. Let me remake your oat-milk latte right away—it'll take just a minute." },
        { voice: "en-US-JennyNeural", text: "No worries, thanks! By the way, is the wrap heated or served cold?" },
        { voice: "en-CA-LiamNeural", text: "Usually cold, though I'm happy to press it on the grill for thirty seconds while your drink finishes—and take a free cookie for the wait." }
      ],
      questions: [
        { q: "Why did the student bring her drink back to the counter?", options: ["Her latte was served cold instead of warm", "It had whole milk, which she cannot drink", "The cup listed oat milk instead of dairy", "The barista gave her the wrong spinach wrap"], ans: 1, why: "Напиток сделали на обычном молоке вместо овсяного, а у студентки непереносимость лактозы." },
        { q: "Besides remaking her drink, what else does the barista offer?", options: ["To reprint both drink tickets and fix the mix-up", "To heat her wrap and give her a free cookie", "To trade her cold lunch for a steamed milk drink", "To replace her spinach wrap with a hot cheese sandwich"], ans: 1, why: "Он предлагает подрумянить ролл на гриле 30 секунд и угощает бесплатным печеньем за ожидание." }
      ]
    },
    {
      id: "v12-lv5",
      title: "Planning a Group Presentation",
      turns: [
        { voice: "en-US-GuyNeural", text: "Hey Maya, I finished the slides on coastal erosion, so we're at fourteen slides total. Are we still rehearsing tonight at seven?" },
        { voice: "en-AU-NatashaNeural", text: "Wait—didn't Sam say he has orchestra rehearsal until eight? Plus, fourteen slides might push us past the ten-minute time limit." },
        { voice: "en-US-GuyNeural", text: "Good point. What if we trim the background graphs to two slides and meet tomorrow at noon in Study Room 3 instead?" },
        { voice: "en-AU-NatashaNeural", text: "Noon tomorrow works for both me and Sam! Let's each time our own section tonight so tomorrow's run-through stays under nine minutes." }
      ],
      questions: [
        { q: "Why do the students decide not to practice together at seven tonight?", options: ["The slides on coastal erosion are not finished yet", "Their teammate Sam has orchestra practice until eight o'clock", "Study Room 3 is already booked until tomorrow afternoon", "Maya needs tonight to write two extra background slides"], ans: 1, why: "У их партнёра по проекту Сэма репетиция оркестра до восьми вечера." },
        { q: "How do the students plan to adjust their slide presentation?", options: ["By letting Maya present Sam's coastal erosion slides instead", "By trimming background graphs to stay under ten minutes", "By adding two more graphs to reach fourteen slides", "By asking the professor for more than ten minutes"], ans: 1, why: "Они сократят вводные графики до двух слайдов, чтобы уложиться в 10-минутный регламент." }
      ]
    },
    {
      id: "v12-lv6",
      title: "Gym Membership Freeze Over Summer",
      turns: [
        { voice: "en-US-AriaNeural", text: "Hi, I'm going home for two months this summer—can I pause my campus gym membership instead of canceling it?" },
        { voice: "en-US-ChristopherNeural", text: "Yes, students can freeze a pass for up to ninety days once per year, and there's no restart fee when you return in September." },
        { voice: "en-US-AriaNeural", text: "Awesome! Does it take effect immediately? I'd still like to swim until Friday when my flight leaves." },
        { voice: "en-US-ChristopherNeural", text: "You can pick your exact start date right on this form—just set it for Saturday, and your billing will pause automatically until September first." }
      ],
      questions: [
        { q: "What is one advantage of freezing the gym membership instead of canceling it?", options: ["Students can pause a membership twice during one year", "There is no fee to restart it in September", "Students can still use the pool all summer long", "Billing stops right away without filling out a form"], ans: 1, why: "При заморозке не взимается плата за возобновление абонемента в сентябре." },
        { q: "When will the student have her membership freeze begin?", options: ["On September first, after her summer trip has ended", "On Saturday, after she finishes swimming through Friday", "Right away today, before her final swims this week", "Ninety days after she gets back for fall classes"], ans: 1, why: "Она хочет поплавать до пятничного вылета, поэтому поставит начало паузы на субботу." }
      ]
    },
    {
      id: "v12-lv7",
      title: "Lost Student ID Card",
      turns: [
        { voice: "en-CA-LiamNeural", text: "Hi, I think I left my student ID card on a table in the Science Café—nobody turned it in there. Can I get a replacement?" },
        { voice: "en-US-JennyNeural", text: "Sure, we can print a new one in five minutes, though replacement cards cost fifteen dollars. Before we deactivate your old one, did you check the main Lost and Found at the Security Desk?" },
        { voice: "en-CA-LiamNeural", text: "Oh, I didn't realize café staff send found cards over there! Where is the Security Desk?" },
        { voice: "en-US-JennyNeural", text: "Just across the courtyard in the Administration Building, first door on the left. If it's not there, come right back before four and I'll print a new one for you." }
      ],
      questions: [
        { q: "Why does the worker suggest checking the Security Desk before making a new card?", options: ["Printing a replacement card takes too long before four", "Finding his old card will save him fifteen dollars", "Security officers must cancel lost cards before replacement", "The Administration Building prints free student IDs next door"], ans: 1, why: "Найденные в кафе карты передают в бюро находок службы безопасности — если она там, не придётся платить $15." },
        { q: "What will the student probably do if the Lost and Found does not have his card?", options: ["Search the Science Café tables again for his card", "Come back before four o'clock for a new card", "Wait until after four so his old card works", "Ask Security Desk staff to print a replacement card"], ans: 1, why: "Он вернётся сюда до 16:00, чтобы ему за пять минут напечатали новую карту." }
      ]
    },
    {
      id: "v12-lv8",
      title: "Choosing an Elective Course",
      turns: [
        { voice: "en-GB-SoniaNeural", text: "Hi Dr. Alvarez, I need one humanities elective for next term and I'm torn between Urban Architecture and Environmental History." },
        { voice: "en-US-GuyNeural", text: "Both are great classes. Urban Architecture has weekly walking tours downtown, which students love, though it includes a heavy drafting project." },
        { voice: "en-GB-SoniaNeural", text: "Hmm, I already have two big lab courses this spring, so a heavy project might stretch my schedule thin. What's the workload like in Environmental History?" },
        { voice: "en-US-GuyNeural", text: "Mainly short weekly readings, lively seminar discussions, and two medium essays—no final exam. That might pair much more smoothly with your lab classes." }
      ],
      questions: [
        { q: "Why is the student hesitant to take Urban Architecture?", options: ["The weekly walking tours conflict with her morning classes", "Its large drafting project could overload her busy schedule", "It requires two long essays plus a hard final exam", "It does not count toward her humanities elective credit"], ans: 1, why: "У неё уже два тяжёлых лабораторных курса, а большой чертёжный проект перегрузит расписание." },
        { q: "Why does Dr. Alvarez think Environmental History fits her schedule better?", options: ["It offers downtown walking tours with no outside readings", "It has short readings, discussions, two essays, and no final", "It allows her to drop one of her lab courses", "It replaces regular essays with a single final exam"], ans: 1, why: "Там короткие еженедельные тексты, семинары, два средних эссе и нет итогового экзамена." }
      ]
    },
    {
      id: "v12-lv9",
      title: "Borrowing an Audio Recorder for Interview",
      turns: [
        { voice: "en-AU-NatashaNeural", text: "Hi, I need to borrow a portable voice recorder for a journalism interview downtown tomorrow afternoon." },
        { voice: "en-GB-RyanNeural", text: "We have two handheld recorders left, and they come with a foam windscreen—super helpful if you're interviewing outdoors." },
        { voice: "en-AU-NatashaNeural", text: "Oh, good call—we're meeting in a courtyard café, so wind could definitely be an issue. How long can I keep it?" },
        { voice: "en-GB-RyanNeural", text: "Standard loans are forty-eight hours, so just bring it back by Friday at four, and remember to copy your audio files off the memory card before returning it because we wipe cards right away." }
      ],
      questions: [
        { q: "Why is the student glad the recorder comes with a foam windscreen?", options: ["Her interview is outside, where wind might ruin audio", "It keeps the memory card safe during the loan", "Indoor cafés downtown often echo without a foam cover", "Only two handheld recorders are available for tomorrow afternoon"], ans: 0, why: "Интервью пройдёт на улице в кафе во дворике, где ветер может испортить запись." },
        { q: "What must the student remember to do before returning the recorder on Friday?", options: ["Remove the foam windscreen so staff can clean it", "Copy her recordings off the card before staff erase it", "Ask staff to keep her memory card past Friday", "Reserve both handheld recorders for forty-eight extra hours"], ans: 1, why: "Нужно скопировать аудиофайлы с карты памяти, так как при возврате её сразу форматируют." }
      ]
    },
    {
      id: "v12-lv10",
      title: "Tutoring Schedule Adjustment",
      turns: [
        { voice: "en-US-GuyNeural", text: "Hey Clara, thanks for tutoring me in calculus this week. Could we move our usual Thursday session to Wednesday afternoon next week? I have a physics midterm Thursday morning." },
        { voice: "en-US-AriaNeural", text: "Let me glance at my calendar. Wednesday from two to three is taken, but I'm free right after at three-thirty in the Math Lounge." },
        { voice: "en-US-GuyNeural", text: "Three-thirty Wednesday is awesome. Should I bring the practice integration problems?" },
        { voice: "en-US-AriaNeural", text: "Yes—try the first five on your own beforehand and star whichever steps trip you up so we use our hour efficiently." }
      ],
      questions: [
        { q: "Why does the student want to move next week's calculus tutoring session?", options: ["Clara is already busy on Thursday between two and three", "He has a physics midterm exam early Thursday morning", "His calculus test was moved from Wednesday to Thursday", "The Math Lounge hosts group workshops every Thursday afternoon"], ans: 1, why: "У него в четверг утром промежуточный экзамен по физике." },
        { q: "How does Clara ask him to prepare before Wednesday's meeting?", options: ["Bring his physics review sheets to the Math Lounge", "Try five problems beforehand and mark any confusing steps", "Finish every practice integration problem before Wednesday afternoon", "Arrive at two o'clock to look over her calendar"], ans: 1, why: "Она просит заранее попробовать решить первые пять задач и отметить трудные шаги." }
      ]
    },
    {
      id: "v12-lv11",
      title: "Dorm Room Heater Repair",
      turns: [
        { voice: "en-US-JennyNeural", text: "Hi, I put in a maintenance ticket on Monday because the radiator in Room 412 keeps rattling loudly all night, and nobody has stopped by yet." },
        { voice: "en-US-ChristopherNeural", text: "Let me pull up ticket 412. Ah—the technician came by yesterday at eleven, knocked, and noted no answer; since you hadn't checked the 'permission to enter' box, he couldn't go in." },
        { voice: "en-US-JennyNeural", text: "Oh! I was in class at eleven—I completely missed that checkbox on the form." },
        { voice: "en-US-ChristopherNeural", text: "No problem at all. I can update your permission right now and put you on tomorrow morning's ten o'clock route—bleeding air out of the radiator usually takes five minutes." }
      ],
      questions: [
        { q: "Why was the radiator in Room 412 not fixed during yesterday's visit?", options: ["The repair worker came at ten instead of eleven", "Nobody answered, and entry permission was not checked", "The student forgot to submit her request on Monday", "The broken radiator needed parts that were out of stock"], ans: 1, why: "Её не было в комнате в 11:00, а галочка разрешения на вход без жильца не стояла." },
        { q: "How does the staff member expect the technician to fix the noisy radiator?", options: ["By signing the permission form and coming after eleven", "By letting trapped air out, which takes five minutes", "By turning off the heater in Room 412 overnight", "By replacing the old radiator with a new heater"], ans: 1, why: "Стравливание воздуха из радиатора обычно занимает около пяти минут." }
      ]
    },
    {
      id: "v12-lv12",
      title: "Museum Student Discount Tickets",
      turns: [
        { voice: "en-GB-RyanNeural", text: "Hi, I'm trying to buy two student tickets for Saturday's impressionist exhibit, but the website is charging full adult price." },
        { voice: "en-AU-NatashaNeural", text: "Ah, our online checkout applies the student discount only to general admission. Special touring exhibits require verifying a current student ID in person at the ticket window." },
        { voice: "en-GB-RyanNeural", text: "Got it—do Saturday afternoon slots usually sell out before we can walk up?" },
        { voice: "en-AU-NatashaNeural", text: "Early afternoon gets busy, yes, though if you arrive before eleven in the morning, we always hold a batch of same-day student tickets for just eight dollars." }
      ],
      questions: [
        { q: "Why did the museum website charge full adult price for the tickets?", options: ["Discounted Saturday afternoon tickets had already sold out", "Special exhibits require checking a student ID in person", "The website never offers student discounts on general admission", "The eight-dollar student rate applies only to single tickets"], ans: 1, why: "На специальные гастрольные выставки студенческую скидку оформляют только лично в кассе по ID." },
        { q: "What does the worker recommend for Saturday's visit?", options: ["Buy general admission online and upgrade inside the museum", "Arrive before eleven to get an eight-dollar student ticket", "Visit in the early afternoon when lines are shorter", "Pay full adult price online to avoid midday crowds"], ans: 1, why: "Если прийти до 11 утра, на кассе всегда держат квоту билетов в день визита для студентов по $8." }
      ]
    },
    {
      id: "v12-lv13",
      title: "Volunteering at Campus Garden",
      turns: [
        { voice: "en-US-AriaNeural", text: "Hi! I saw the poster about volunteering at the campus vegetable garden—do I need gardening experience to join?" },
        { voice: "en-CA-LiamNeural", text: "Not at all! Half our crew had never planted a seed before September. We show everyone how to weed, harvest, and compost during Saturday work mornings." },
        { voice: "en-US-AriaNeural", text: "Sounds fun! What should I wear, and do you provide gloves?" },
        { voice: "en-CA-LiamNeural", text: "We have plenty of clean gloves and tools in the shed—just wear closed-toe shoes you don't mind getting muddy and bring a hat. Plus volunteers take home a bag of fresh greens afterward!" }
      ],
      questions: [
        { q: "How does Liam reassure the student about having no gardening experience?", options: ["Experienced volunteers do all the weeding and harvesting alone", "Many volunteers started as beginners and learn on Saturdays", "Only students who joined in September can plant seeds", "New helpers attend weekday training classes before Saturday shifts"], ans: 1, why: "Половина команды пришла без опыта, и всех обучают прямо на субботних сменах." },
        { q: "What extra perk do volunteers receive after a Saturday shift?", options: ["A clean pair of work gloves from the shed", "A bag of fresh greens to take home afterward", "Free closed-toe shoes and hats for muddy garden work", "Packets of vegetable seeds to plant in the spring"], ans: 1, why: "После работы волонтёры забирают домой пакет свежей зелени." }
      ]
    },
    {
      id: "v12-lv14",
      title: "Joining a Campus Running Club",
      turns: [
        { voice: "en-US-GuyNeural", text: "Hey, are you with the Campus Running Club? I'd like to start running again, though I'm definitely not fast enough for marathon pace." },
        { voice: "en-GB-SoniaNeural", text: "You'd fit right in! We split into three pace groups every Tuesday and Thursday at five-thirty—including a relaxed beginner five-kilometer loop with zero pressure." },
        { voice: "en-US-GuyNeural", text: "That's a relief. Where do you meet, and is there a semester fee?" },
        { voice: "en-GB-SoniaNeural", text: "We meet by the clock tower fountain, and your first two runs are totally free so you can try it out; after that it's just ten dollars for the whole semester to cover race snacks and reflective vests." }
      ],
      questions: [
        { q: "Why is the student hesitant to join the running club at first?", options: ["He does not want to pay the ten-dollar fee", "He worries he is not fast enough for marathon pace", "He cannot make Tuesday or Thursday five-thirty practices", "He has never run near the clock tower fountain"], ans: 1, why: "Он сомневается, что бегает достаточно быстро для марафонского темпа." },
        { q: "How does the club make workouts welcoming for beginners?", options: ["By offering a relaxed beginner group at an easy pace", "By giving new runners free reflective vests on day one", "By asking all three groups to run at marathon pace", "By making the entire semester free for first-time runners"], ans: 0, why: "Клуб делит участников на три группы по темпу, включая спокойный 5-километровый маршрут для новичков." }
      ]
    }
  ];

  const NEW_CHOOSE = [
    { id: "v12-lc1", prompt: "Would you mind lowering the volume on your laptop? I'm trying to finish a reading.", options: ["Sorry about that—I'll plug in my headphones right now.", "No, I don't think the library reading room closes until ten.", "Sure, you can borrow my laptop once I finish this chapter.", "Actually, I finished reading the entire article before lunch."], ans: 0, why: "Вежливая просьба 'Would you mind...?' требует согласия и действия (надеть наушники), а не разговора о библиотеке или чтении." },
    { id: "v12-lc2", prompt: "Do you happen to know where the campus post office moved?", options: ["Yes, I need to mail an express package home before noon.", "I think it relocated to the Student Union basement.", "No, the shipping rates didn't change much this semester.", "I happen to check my campus mailbox every afternoon."], ans: 1, why: "Прямой ответ на вопрос о новом расположении; остальные варианты — Echo Traps на mail / happen / campus." },
    { id: "v12-lc3", prompt: "Are we still meeting at the coffee shop, or should we grab a quiet library room?", options: ["Yes, I usually grab a coffee before heading to class.", "Let's use the library—it's much quieter for studying.", "No, I left my library card back at the coffee shop.", "Actually, our group meeting already started ten minutes ago."], ans: 1, why: "Вопрос с выбором 'A or B?' требует выбрать один из вариантов, а не отвечать Yes/No." },
    { id: "v12-lc4", prompt: "I can't get the classroom projector to detect my tablet.", options: ["I thought yesterday's guest lecture in here was really helpful.", "Try switching the display input over to HDMI two.", "Actually, I brought my own tablet to take notes today.", "No, the projector screen automatically lowers from the ceiling."], ans: 1, why: "Практическая подсказка для решения технической проблемы." },
    { id: "v12-lc5", prompt: "Did Professor Lin say the lab report is due Monday or Wednesday?", options: ["She pushed the submission deadline back to Wednesday evening.", "Yes, everyone in our lab section really likes her lectures.", "No, Professor Lin holds office hours on Monday mornings.", "I finished writing the first half of my report yesterday."], ans: 0, why: "Альтернативный вопрос (Monday or Wednesday) требует уточнения дня, а не ответа Yes/No." },
    { id: "v12-lc6", prompt: "Thanks so much for lending me your umbrella yesterday!", options: ["You're welcome—I'm really glad it kept you dry.", "Actually, the forecast says it might rain again tomorrow.", "No, I didn't borrow your umbrella from the lecture hall.", "Sure, I can lend you my extra umbrella this afternoon."], ans: 0, why: "Естественный ответ на благодарность ('You're welcome...')." },
    { id: "v12-lc7", prompt: "Should I bring cash for the museum cafeteria, or do they take cards?", options: ["Yes, student ID cards get you free museum admission.", "Just bring a card—they went completely cashless.", "No, I usually pack my own lunch before museum trips.", "Actually, the cafeteria opens right after ten o'clock."], ans: 1, why: "Прямой ответ на вопрос о способе оплаты (принимают только карты); вариант с ID card — Echo Trap." },
    { id: "v12-lc8", prompt: "Have you had a chance to look over my draft introduction yet?", options: ["Not yet, sorry—I'll send you my notes tonight.", "Yes, I introduced myself to the new teaching assistant.", "Actually, essay introductions should stay clear and brief.", "No, I already turned in my own history draft yesterday."], ans: 0, why: "Прямой ответ о статусе проверки черновика и сроке." },
    { id: "v12-lc9", prompt: "Is this seat taken, or may I sit here?", options: ["Yes, I've already taken that introductory class last fall.", "Sorry, my friend is sitting here—he just stepped out.", "No, the back row usually fills up before the lecture starts.", "Actually, I prefer sitting near the front window myself."], ans: 1, why: "Вежливый ответ, что место занято другом; вариант 1 — ловушка на слове taken." },
    { id: "v12-lc10", prompt: "How long does it take to walk from the dorms to the swimming pool?", options: ["It's open until nine o'clock every weekday evening.", "Roughly ten minutes if you cut across the park.", "Yes, I usually swim laps for about forty minutes.", "No, the new dorms are much closer to the dining hall."], ans: 1, why: "Вопрос 'How long does it take...?' спрашивает время в пути, а не часы работы или длительность плавания." },
    { id: "v12-lc11", prompt: "Why is the main walkway near the biology building fenced off?", options: ["Yes, biology midterms are scheduled for early next week.", "Crews are digging up a broken water pipe underneath.", "No, I walked right past the courtyard on my way in.", "Actually, the orange safety fence went up this morning."], ans: 1, why: "Вопрос 'Why...?' требует причины перекрытия дорожки, а не констатации факта." },
    { id: "v12-lc12", prompt: "Would you rather take the eight a.m. train or sleep in and catch the ten?", options: ["Yes, early train tickets usually cost a bit less online.", "Let's take the ten so we don't have to rush.", "No, I didn't sleep very well before the trip either.", "Actually, the main station is right across the river bridge."], ans: 1, why: "Вопрос с выбором 'Would you rather A or B?' требует чётко выбрать один из поездов." },
    { id: "v12-lc13", prompt: "Could you show me how to reserve a group study room on the app?", options: ["Sure—just tap Spaces and pick an open time slot.", "Yes, the new study rooms have much larger whiteboards.", "No, I actually prefer studying alone in my dorm room.", "Actually, the campus app just updated on Tuesday night."], ans: 0, why: "Прямая пошаговая помощь в ответ на вежливую просьбу." },
    { id: "v12-lc14", prompt: "Did you remember to turn in the permission slip for Saturday's field trip?", options: ["Yes, Saturday's weather forecast looks warm and sunny.", "Oh no—thanks for reminding me, I'll submit it now!", "No, the chartered bus leaves from the south parking lot.", "Actually, I joined a similar geology field trip last fall."], ans: 1, why: "Естественная реакция на напоминание о документе." },
    { id: "v12-lc15", prompt: "How was the career fair? Was it worth waiting in line?", options: ["Definitely—I spoke with three helpful recruiters there.", "Yes, the entry line stretched all the way down the lobby.", "Actually, career fairs are held twice every academic year.", "No, I spent two hours updating my resume last night."], ans: 0, why: "Прямая оценка мероприятия в ответ на 'How was it? Was it worth...?'" }
  ];

  const balanceAns = (qs, seedStart) => {
    let s = seedStart;
    qs.forEach((q) => {
      if (!q || !Array.isArray(q.options) || q.options.length !== 4) return;
      const target = s % 4;
      s++;
      if (q.ans === target) return;
      const tmp = q.options[target];
      q.options[target] = q.options[q.ans];
      q.options[q.ans] = tmp;
      q.ans = target;
    });
  };
  // v12-lt9..16 (ETS 2026 · 4 вопроса) имеют вручную сбалансированные нецикличные позиции A/B/C/D
  NEW_TALKS.slice(0, 8).forEach((it, i) => balanceAns(it.questions, i * 3));
  NEW_ANNOUNCEMENTS.forEach((it, i) => balanceAns(it.questions, i * 2 + 1));
  NEW_CONVERSATIONS.forEach((it, i) => balanceAns(it.questions, i * 2 + 2));
  balanceAns(NEW_CHOOSE, 3);

  const pushUnique = (target, items) => {
    const ids = new Set(target.map((x) => String(x.id)));
    items.forEach((it) => { if (!ids.has(String(it.id))) target.push(it); });
  };
  pushUnique(M.listening.talks, NEW_TALKS);
  pushUnique(M.listening.announcements, NEW_ANNOUNCEMENTS);
  pushUnique(M.listening.conversations, NEW_CONVERSATIONS);
  pushUnique(M.listening.choose, NEW_CHOOSE);
})();
