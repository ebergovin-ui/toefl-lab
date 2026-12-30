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
      script: "When people hear the phrase 'solar home,' they usually picture gleaming photovoltaic panels bolted onto a roof. Today, though, let's look at a much older, simpler strategy called passive solar architecture. Instead of relying on mechanical pumps or electrical wiring, passive solar buildings use geometry, window placement, and heavy interior materials to capture winter heat and block summer glare without a single moving part. Here is how that works in the Northern Hemisphere. Designers install expansive double-glazed windows along the south-facing wall beneath a carefully calculated roof overhang. During winter, the sun tracks low across the sky, so direct rays pass right underneath the eaves and strike thick stone, tile, or concrete floors—what architects call thermal mass. Those dense surfaces soak up warmth all afternoon and radiate it gently into rooms long after sunset. In July, however, the midday sun rides high overhead, and that exact same overhang casts deep shade across the glass, keeping interiors cool. Of course, there is a trade-off: passive solar design only delivers major savings when a site has clear southern exposure, meaning densely shaded urban lots or frequently overcast regions still require conventional backup heating.",
      questions: [
        { q: "What is the professor's main purpose in this talk?", options: ["To compare photovoltaic panel output across northern cities", "To show why concrete floors outperform standard glass walls", "To explain how home layout regulates indoor climate naturally", "To argue that mechanical heaters work best on shaded urban lots"], ans: 2, why: "Главная цель лекции — объяснить, как пассивная солнечная архитектура регулирует температуру за счёт геометрии, окон и теплоёмких материалов без механики." },
        { q: "How does the roof overhang respond to changing seasons in the Northern Hemisphere?", options: ["It lets low cold-season rays enter while shading glass in midsummer", "It blocks low winter rays while welcoming overhead light in July", "It absorbs midday summer glare and releases warmth after dark", "It shifts mechanically as the sun changes angle across the sky"], ans: 0, why: "Зимой низкое солнце свободно проходит под козырёк, а летом высокое полуденное солнце полностью им затеняется." },
        { q: "Why does the professor mention thick stone, tile, or concrete floors?", options: ["To show how heavy eaves stay supported above south-facing glass", "To clarify why double-glazed windows remain cooler during July", "To contrast older home construction with mechanical pump setups", "To illustrate dense floors that hold daytime heat for night"], ans: 3, why: "Тяжёлые полы приведены как пример тепловой массы (thermal mass), накапливающей дневное солнечное тепло и отдающей его вечером." },
        { q: "What limitation of passive solar housing does the professor point out?", options: ["Thick interior slabs release stored warmth too quickly before dusk", "Shaded plots or cloudy zones still need regular backup units", "Roof overhangs cannot shade south windows in northern areas", "Photovoltaic roof panels interfere with double-glazed wall glass"], ans: 1, why: "Пассивный дизайн даёт большой эффект только при открытой южной стороне; на затенённых или пасмурных участках всё равно нужно обычное отопление." }
      ]
    },
    {
      id: "v12-lt10",
      title: "How Crows Use Tools and Plan Ahead",
      voice: "en-GB-RyanNeural",
      script: "For decades, comparative psychologists assumed that complex toolmaking and multi-step planning belonged almost exclusively to humans and great apes. Yet a remarkable island bird—the New Caledonian crow—has forced researchers to rethink that assumption. In the wild, these crows do not simply grab random sticks; they actively manufacture specialized tools. For example, they strip bark from twigs to carve tiny hooks, and they tear stepped strips from tough pandanus leaves to fish beetle larvae out of narrow rotting branches. What really stunned scientists, however, emerged in controlled laboratory puzzles. In one celebrated experiment, researchers placed a piece of meat inside a clear box that could only be reached with a long stick—but that long stick was locked inside a separate barred tube. Nearby sat a short stick, too small for the food box yet just right for pulling out the longer rod. Without any prior trial-and-error coaching, several crows picked up the short stick, retrieved the long one, and immediately extracted the reward. Now, researchers still debate how much of this stems from flexible reasoning versus inherited instincts, yet the study proved that sophisticated planning evolved independently in birds.",
      questions: [
        { q: "What is the main focus of the talk?", options: ["Why island birds prefer beetle larvae over laboratory food rewards", "Evidence that one crow species makes tools and solves puzzles", "How great apes taught New Caledonian crows to trim pandanus strips", "Why comparative psychologists stopped studying primate toolmaking"], ans: 1, why: "Основная тема лекции — способность новокаледонских ворон изготавливать инструменты и решать многошаговые задачи на планирование." },
        { q: "Why does the professor mention pandanus leaves and carved twigs?", options: ["To prove birds only use tools when food sits inside barred tubes", "To show that wild crows copy foraging habits from great apes", "To argue that natural forest branches work better than laboratory rods", "To show these birds craft gear instead of using random scraps"], ans: 3, why: "Ветки с крючками и вырезанные ступеньками листья пандана иллюстрируют, что вороны целенаправленно изготавливают орудия, а не берут случайные палки." },
        { q: "What made the crows' performance in the two-stick puzzle especially notable?", options: ["Several subjects chained tool steps on their very first try", "The birds used the longer rod first to free the shorter twig", "Every crow needed lengthy trial-and-error practice beforehand", "The birds bent laboratory rods into hooks to reach meat"], ans: 0, why: "Несколько ворон без предварительных проб и ошибок сразу выполнили цепочку действий: короткая палка → длинная палка → еда." },
        { q: "What open question do scientists still discuss regarding this behavior?", options: ["Whether wild crows can pull beetle larvae from decaying wood", "Whether clear boxes and barred tubes confuse island songbirds", "How far adaptable thought versus built-in traits drives their skill", "Whether great apes can match crows on multi-step food puzzles"], ans: 2, why: "Учёные до сих пор спорят, какая доля этих навыков объясняется гибким мышлением, а какая — врождёнными инстинктами." }
      ]
    },
    {
      id: "v12-lt11",
      title: "Why Coastal Mangroves Protect Shorelines",
      voice: "en-AU-NatashaNeural",
      script: "Along tropical coastlines, tangled forests of mangrove trees thrive right where salty ocean tides collide with muddy river deltas. Now, most land trees would quickly dry out or suffocate in such harsh conditions. So how do mangroves survive? First, specialized membranes in their underground roots filter out most dissolved salt before water even enters the trunk. Second, because dense tidal mud holds almost no oxygen, mangroves send up vertical breathing roots—like miniature snorkels—above the silt to pull in air directly. Beyond this biological toughness, mangroves provide extraordinary protection for coastal towns. During cyclones, their dense lattice of arching prop roots disrupts incoming storm surges, cutting wave height by up to two-thirds before floodwaters strike homes inland. What is more, those calm sheltered roots trap sediment and serve as vital nurseries for juvenile fish and crabs. Unfortunately, over recent decades, widespread clearing for commercial shrimp farms and beachfront resorts has wiped out vast mangrove belts. Recognizing the rising cost of storm damage, many tropical nations are now replanting native seedlings—though ecologists caution that restored forests only survive when planners restore natural tidal flow rather than planting saplings on dry embankments.",
      questions: [
        { q: "What is the professor mainly explaining in this talk?", options: ["How shrimp farms reshaped tropical river deltas", "Why beachfront resorts depend heavily on juvenile fish and crabs", "How vertical mangrove roots differ from ordinary dryland roots", "How mangroves survive salty shores and shield nearby towns"], ans: 3, why: "Лекция посвящена тому, как мангры выживают в солёных приливных зонах и защищают прибрежные города от штормовых волн." },
        { q: "Why does the professor compare certain mangrove roots to miniature snorkels?", options: ["To show how arching prop stems slow approaching cyclone waves", "To clarify how trees gather air above oxygen-poor mud", "To explain how specialized root membranes block ocean salt", "To illustrate how submerged branches shelter young fish and crabs"], ans: 1, why: "Сравнение с трубками для ныряния (snorkels) поясняет, как вертикальные дыхательные корни поднимаются над лишённым кислорода илом за воздухом." },
        { q: "How do intact mangrove belts protect communities located further inland?", options: ["They absorb all salty tidal water before it enters deltas", "They replace dry embankments with raised commercial ponds", "Their tangled root barrier sharply weakens approaching surges", "Their trunk membranes remove salt from cyclone floodwaters"], ans: 2, why: "Плотная решётка ходульных корней гасит энергию штормового нагона, снижая высоту волн до двух третей." },
        { q: "What warning do ecologists give about mangrove replanting projects?", options: ["Restored trees fail unless regular ocean circulation returns", "Native seedlings grow too slowly to shelter crabs or juvenile fish", "Replanted trees filter less dissolved salt than old forests", "Coastal towns spend far more on seedlings than on storm repairs"], ans: 0, why: "Экологи предупреждают: высаженные саженцы не приживаются на сухих насыпях без восстановления естественного приливного водообмена." }
      ]
    },
    {
      id: "v12-lt12",
      title: "The Economics of 'Freemium' Software",
      voice: "en-US-JennyNeural",
      script: "If you use cloud storage, music streaming, or digital design apps, you have almost certainly encountered the freemium business model—a blend of 'free' and 'premium.' Under this strategy, a company gives away a basic version at zero cost while charging a recurring subscription for advanced tools or extra capacity. At first glance, that sounds risky: why pay server bills for millions of people who may never spend a cent? Economists highlight two major advantages. First, removing upfront price friction allows an app to spread rapidly through personal recommendations, slashing customer acquisition and advertising costs dramatically. For instance, when one person shares a cloud folder with classmates, every recipient tries the platform automatically. Second, once users store personal projects and build daily routines inside the free tier, upgrading feels low-risk because they already trust the software. However, the economics walk a razor's edge. Typically, only two to five percent of free users convert into paying subscribers. If the starter tier is too stingy, people abandon the app before getting hooked; yet if it is too generous, almost nobody sees a reason to pay—leaving the company buried under server expenses.",
      questions: [
        { q: "What is the main topic of the professor's lecture?", options: ["How no-cost starter tiers fuel app growth yet create pricing risks", "Why cloud storage companies spend heavily on glossy advertising", "How music streaming apps cut recurring monthly server fees", "Why most digital design users refuse to share files with peers"], ans: 0, why: "Лекция разбирает экономику модели freemium: почему бесплатный базовый тариф ускоряет рост, но требует тонкого баланса ограничений." },
        { q: "Why does the professor mention sharing a cloud folder with classmates?", options: ["To explain why paying subscribers cancel advanced design tools", "To show why firms face steep bills from students", "To show how normal usage recruits newcomers without ads", "To prove that cloud platforms convert over half of free recipients"], ans: 2, why: "Пример с общей папкой иллюстрирует, как продукт сам распространяется через рекомендации и использование без затрат на рекламу." },
        { q: "Why does switching to a paid tier feel safer for long-time free users?", options: ["Daily habits and saved work have already built trust", "Personal recommendations cut their recurring monthly subscription", "Basic versions already include nearly every advanced tool", "Upgrading removes upfront price friction for new recipients"], ans: 0, why: "Пользователи уже хранят свои проекты в сервисе, привыкли к нему и доверяют платформе, поэтому переход на платный тариф кажется малорискованным." },
        { q: "What financial danger arises if a company's free tier is overly generous?", options: ["Newcomers abandon the service before developing daily work routines", "Customer acquisition and ad expenses rise quickly", "Paying subscribers stop sharing folders with their outside peers", "Too few buyers upgrade to cover hosting unpaid accounts"], ans: 3, why: "При слишком щедром бесплатном тарифе почти никто не видит смысла платить, и компанию захлёстывают расходы на серверы." }
      ]
    },
    {
      id: "v12-lt13",
      title: "How Ice Cores Reveal Past Climates",
      voice: "en-CA-LiamNeural",
      script: "When climate scientists want to know what Earth's atmosphere looked like half a million years ago, they cannot consult thermometers or weather logs. Instead, glaciologists travel to the high interior plateaus of Greenland and Antarctica, where temperatures stay below freezing all year. Every winter, fresh snow settles on top without ever melting, slowly compacting under its own weight into crisp annual bands of solid ice. By drilling deep vertical cylinders called ice cores—some stretching over three kilometers downward—teams recover an unbroken environmental archive reaching back eight hundred thousand years. Now, how do researchers actually read this frozen record? Two clues work side by side. First, as fluffy snow turns into solid ice, it seals off microscopic bubbles of ancient air. Crushing small slices in a vacuum lets labs measure historical carbon dioxide and methane levels directly. Second, subtle shifts in oxygen isotopes inside the frozen water molecules act as a natural thermometer, since heavier and lighter atoms evaporate differently depending on global warmth. Still, glaciologists remind us that bubbles seal shut centuries after the snow falls, so scientists must carefully align gas dates with surrounding ice layers.",
      questions: [
        { q: "What is the main subject of the talk?", options: ["Why Greenland plateaus experience heavier snowfall than Antarctica", "How drilled polar cylinders preserve past climate clues", "How modern thermometers replaced historical greenhouse gas logs", "Why ancient air escapes from deep ice bands over eight centuries"], ans: 1, why: "Основная тема — как ледяные керны из Гренландии и Антарктиды служат архивом древней атмосферы и температур." },
        { q: "How do laboratories determine historical greenhouse gas concentrations from an ice core?", options: ["By freeing and testing sealed air pockets under vacuum", "By comparing ratios of heavy and light oxygen atoms in meltwater", "By counting vertical annual snow bands down three kilometers", "By tracking how fast polar ice warms in winter"], ans: 0, why: "Учёные измельчают образцы в вакууме, чтобы напрямую измерить состав древнего воздуха (CO2 и метан) из запечатанных пузырьков." },
        { q: "Why does the professor refer to oxygen isotopes as a natural thermometer?", options: ["They warm vacuum chambers when ice gets crushed", "They show how long snow remained fluffy before sealing air inside", "They trap carbon dioxide inside freezing polar plateaus each winter", "Their ratio in frozen water reflects Earth's past warmth"], ans: 3, why: "Соотношение тяжёлых и лёгких изотопов кислорода в замёрзшей воде зависит от температуры при испарении и отражает древний климат." },
        { q: "What methodological challenge do glaciologists face when dating ice-core records?", options: ["Summer thaws erase annual snow layers near the plateau interior", "Trapped gas pockets close off centuries after the surrounding snow", "Drills over three kilometers long crush microscopic air bubbles", "Methane levels shift oxygen ratios inside ancient water atoms"], ans: 1, why: "Пузырьки воздуха окончательно запечатываются на столетия позже выпадения самого снега, поэтому возраст газа и окружающего льда нужно тщательно согласовывать." }
      ]
    },
    {
      id: "v12-lt14",
      title: "Why Cinema Sound Designers Use Foley",
      voice: "en-US-AriaNeural",
      script: "Next time you watch a suspenseful movie scene, listen closely to the crunch of boots on gravel, the rustle of a wool coat, or the clink of a ceramic mug. You might assume microphones captured all of those crisp details right on the film set. In reality, almost none of them survived production. Film sets are surprisingly loud environments packed with humming power generators, whirring camera fans, and crew movement, so on-set audio engineers point directional microphones almost exclusively at actors' voices. Everything else gets rebuilt afterward by specialists called Foley artists—named after Hollywood pioneer Jack Foley—who perform everyday movements live in a soundproof studio while watching the edited footage. What fascinates students most is that authentic items often sound flat or unconvincing through a microphone. For example, to recreate footsteps on crisp winter snow, an artist might squeeze cornstarch inside a leather pouch, while gentle rain often comes from bacon sizzling softly in a pan. Beyond boosting realism, recording dialogue and sound effects on separate tracks lets studios easily dub movies into dozens of international languages without losing a single footstep or door slam.",
      questions: [
        { q: "What is the professor's primary focus in this talk?", options: ["How Jack Foley invented directional microphones for outdoor shoots", "Why crews cut noisy wool coats on busy film sets", "Why movies recreate ordinary ambient sounds in quiet studios", "How studios translate spoken dialogue during live film shoots"], ans: 2, why: "Лекция объясняет, почему бытовые звуки в кино записываются заново фоли-артистами в студии, а не берутся с шумной съёмочной площадки." },
        { q: "Why are ambient noises on a live film set rarely kept in the finished movie?", options: ["Soundproof studios cannot sync footsteps with edited movie clips", "Actors refuse to wear noisy wool coats near directional booms", "On-set audio tracks must stay blank for international dubbing", "Loud gear forces crews to capture only spoken lines"], ans: 3, why: "Из-за шума генераторов, вентиляторов камер и съёмочной группы микрофоны на площадке направляют почти исключительно на реплики актёров." },
        { q: "Why does the professor mention cornstarch in leather and sizzling bacon?", options: ["To show how crew members mask humming generator noise on set", "To illustrate that fake props often sound truer than real ones", "To compare Jack Foley's early methods with modern studio microphones", "To explain why winter snow scenes cost more to dub overseas"], ans: 1, why: "Крахмал в кожаном мешочке и шкварчащий бекон показывают, что заменители часто звучат в микрофоне убедительнее настоящих снега и дождя." },
        { q: "What extra commercial advantage comes from keeping Foley sounds separate from dialogue?", options: ["Film crews no longer need directional microphones during shoots", "Studios can skip hiring actors to re-record crisp footsteps", "Foreign dubbed releases preserve every original effect track cleanly", "Power generators and camera fans sound quieter in edited scenes"], ans: 2, why: "Раздельные дорожки диалогов и эффектов позволяют переводить и дублировать фильмы на десятки языков, сохраняя все шаги и шумы." }
      ]
    },
    {
      id: "v12-lt15",
      title: "How Public Libraries Evolved Into Community Hubs",
      voice: "en-GB-SoniaNeural",
      script: "Roughly twenty years ago, technology commentators widely predicted that smartphones, instant search engines, and e-books would soon turn public libraries into empty relics. Yet look at recent municipal attendance data, and you see the opposite: in many cities, visitor counts have held steady or even climbed. Why did that forecast miss the mark? Simply put, libraries quietly reinvented their mission. While printed collections and silent study rooms remain central, modern branches operate as versatile civic hubs. For instance, many lend out laptops and portable Wi-Fi hotspots to households without reliable home internet, host weekly language-conversation circles for recent immigrants, and run free resume workshops or three-D printing classes. Urban sociologists frequently describe libraries as vital 'third places'—welcoming indoor spaces distinct from both home and work where residents of any income can spend hours without feeling pressured to buy a coffee or pay admission. Of course, this broader role brings real operational challenges: librarians now shoulder demanding social and technical support duties, often while municipal budgets stay tight—reminding cities that thriving community spaces still require sustained public funding.",
      questions: [
        { q: "What is the main point of the talk?", options: ["Printed book collections are quickly disappearing from city branches", "Smartphones and e-books sharply lowered urban library visitor counts", "Municipal funding cuts forced libraries to charge admission fees", "Libraries stayed vital by growing into civic centers"], ans: 3, why: "Главная мысль: вопреки прогнозам об устаревании, публичные библиотеки сохранили востребованность, превратившись в многофункциональные общественные центры." },
        { q: "Why does the professor mention lending portable Wi-Fi hotspots and hosting resume workshops?", options: ["To show why silent reading rooms are no longer popular", "To prove that city governments raised branch budgets", "To illustrate modern neighborhood programs beyond book lending", "To explain why technology writers expected e-books to fail"], ans: 2, why: "Выдача Wi-Fi-роутеров и карьерные мастер-классы иллюстрируют, как современные библиотеки вышли далеко за рамки простой выдачи книг." },
        { q: "Why do urban sociologists classify public libraries as important 'third places'?", options: ["They reserve silent study rooms mainly for staff", "Anyone can spend hours indoors without having to buy anything", "They combine home internet routers with cozy neighborhood cafés", "They draw recent immigrants far more steadily than longtime locals"], ans: 1, why: "«Третье место» — это открытое помещение вне дома и работы, где люди с любым доходом могут проводить время без необходимости что-либо покупать." },
        { q: "What ongoing challenge for libraries does the professor note at the end?", options: ["Staff handle wider community needs despite tight city funds", "Residents hesitate to borrow laptops or join language circles", "Three-D printing classes push visitors out of silent rooms", "Search engines and smartphones continue shrinking branch visits"], ans: 0, why: "На библиотекарей ложится всё больше технической и социальной поддержки при ограниченных городских бюджетах." }
      ]
    },
    {
      id: "v12-lt16",
      title: "How Salt Marshes Trap Carbon ('Blue Carbon')",
      voice: "en-US-GuyNeural",
      script: "When most people think about ecosystems that capture carbon naturally to slow climate warming, towering tropical rainforests come to mind first. Yet coastal ecologists point to a far less famous powerhouse they call 'blue carbon'—especially tidal salt marshes, those muddy coastal grasslands flooded twice a day by ocean tides. Surprisingly, hectare for hectare, a healthy salt marsh can lock carbon underground several times faster than an inland forest. Here is why. On a dry woodland floor, fallen leaves sit in oxygen-rich air, so microbes break them down quickly and send most of that carbon straight back into the sky. In waterlogged marsh mud, however, oxygen is extremely scarce. As a result, tangled dead grass roots decompose extraordinarily slowly, piling up in thick peat layers that seal carbon away for centuries. Moreover, incoming tides continuously wash in fresh silt, burying older plant matter even deeper. That also explains why environmental policy focuses urgently on conservation: when developers drain or dredge a salt marsh for shipping channels, exposed mud suddenly meets oxygen—rapidly releasing centuries of stored greenhouse gas back into the atmosphere.",
      questions: [
        { q: "What is the main topic of this talk?", options: ["How tidal wetlands lock carbon underground and why disturbing them harms climate", "Why tropical rainforests trap more carbon per hectare than coastal grass", "How commercial shipping lanes improve daily tide flow through muddy bays", "Why dry forest microbes digest roots slower than ocean bacteria"], ans: 0, why: "Лекция объясняет, как приливные солёные болота эффективно удерживают углерод в почве и почему их осушение опасно для климата." },
        { q: "Why does dead plant matter stay preserved far longer in salt marshes than in dry forests?", options: ["Marsh grasses grow taller and drop tougher leaves than upland trees", "Twice-daily ocean tides carry extra oxygen deep into buried roots", "Dry woodland floors lack microbes capable of breaking down foliage", "Wet coastal mud lacks air, stalling organic decay"], ans: 3, why: "В заболоченном иле крайне мало кислорода, поэтому разложение корней идёт очень медленно и углерод запирается в торфяных слоях на века." },
        { q: "Why does the professor mention fresh silt brought in by incoming tides?", options: ["To show how ocean water clears dead grass out of shipping lanes", "To explain why forest soil traps leaves faster", "To add another process burying aging plant beds deeper down", "To argue that coastal dredging increases natural marsh peat depth"], ans: 2, why: "Приливный ил дополнительно засыпает отмершие корни и ещё глубже консервирует старый органический углерод." },
        { q: "What happens when a salt marsh is drained or dredged for development?", options: ["Tidal grasses grow twice as fast across newly opened bays", "Air reaches wet soil and vents long-stored carbon upward", "Silt blocks incoming oxygen from older peat beds", "Coastal marshes begin storing carbon at the exact forest rate"], ans: 1, why: "При осушении или дноуглублении ил контактирует с кислородом, и накопленный за столетия углерод быстро высвобождается обратно в атмосферу." }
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
        { q: "What must an enrolled student present to receive a vaccine at the ballroom?", options: ["A signed doctor's prescription from the Health Center", "Their valid campus student ID card for free entry", "Proof of a reserved Tuesday or Wednesday time slot", "Cash covering the walk-in clinic's standard fee"], ans: 1, why: "Запись и оплата не нужны — достаточно показать студенческий ID." },
        { q: "Where should a student go on Tuesday to handle unrelated medication refills?", options: ["To the Student Union hall during weekday walk-in hours", "To the primary campus Health Center rather than the ballroom", "To the ballroom desk once Wednesday walk-in times finish", "To the Student Union lobby to reserve a doctor visit"], ans: 1, why: "За другими рецептами нужно обращаться в основное здание Student Health Center." }
      ]
    },
    {
      id: "v12-la6",
      title: "Computer Lab Software Maintenance",
      voice: "en-US-ChristopherNeural",
      script: "Please note that all desktop workstations in Science Hall Lab 302 will restart automatically tonight at 11:00 p.m. for a scheduled operating-system update. Any unsaved files left open will be lost, so please back up your work to cloud storage or a flash drive before 10:45 p.m. The lab will reopen as usual at 7:30 a.m. tomorrow; meanwhile, the 24-hour computers in the Main Library remain unaffected.",
      questions: [
        { q: "What action are Lab 302 users urged to take prior to 10:45 p.m.?", options: ["Begin the scheduled system upgrade manually before 11:00", "Copy open documents onto online space or a flash drive", "Leave unfinished work open until regular 7:30 reopening", "Transfer work to Main Library terminals prior to closing"], ans: 1, why: "В 23:00 компьютеры перезагрузятся и несохранённые файлы пропадут, поэтому нужно сохранить их в облако или на флешку." },
        { q: "Which campus computing option stays accessible after 11:00 p.m. tonight?", options: ["Desktop computers in Lab 302 right after rebooting", "Round-the-clock terminals inside the Main Library", "No campus computers until regular 7:30 a.m. opening", "Science Hall terminals using remote backups"], ans: 1, why: "Круглосуточные компьютеры в главной библиотеке обновление не затронет." }
      ]
    },
    {
      id: "v12-la7",
      title: "Library Silent Floor Policy Reminder",
      voice: "en-GB-RyanNeural",
      script: "Friendly reminder to everyone studying in the Main Library during midterms: the fourth floor is designated strictly for silent individual work. Phone calls, video meetings, and group discussions are not permitted on floor four, even with headphones. If you need to collaborate or join an online call, please head down to the second-floor group zone or reserve a glass study booth on the first floor.",
      questions: [
        { q: "What behavior violates the rules on the fourth floor of the Main Library?", options: ["Booking a first-floor booth for quiet midterm exam review", "Holding group talks or virtual calls, even while wearing headphones", "Wearing headphones silently while reading alone for midterms", "Studying solo on floor four without visiting downstairs rooms"], ans: 1, why: "На 4-м этаже запрещены звонки, видеовстречи и групповые обсуждения даже в наушниках." },
        { q: "Where may students go if they must take an online video call?", options: ["To any quiet fourth-floor desk while keeping headsets on", "Downstairs to the collaborative area or a glass booth", "To an enclosed corner room reserved up on the fourth level", "Outside the Main Library doors until midterm week ends"], ans: 1, why: "Для звонков и совместной работы нужно спуститься в зону 2-го этажа или забронировать стеклянную кабинку на 1-м." }
      ]
    },
    {
      id: "v12-la8",
      title: "Botanical Greenhouse Winter Hours",
      voice: "en-US-AriaNeural",
      script: "Starting November 1, the Campus Botanical Greenhouse switches to winter hours: Tuesday through Sunday from 10:00 a.m. to 4:00 p.m., closed Mondays for plant care. Free guided tours depart Saturdays at 11:00 a.m. and 2:00 p.m. Please remember that flash photography and backpacks larger than a handbag must be left in the free entrance lockers to protect delicate orchids along the narrow paths.",
      questions: [
        { q: "Why does the botanical greenhouse shut its doors every Monday?", options: ["Guides run free public tours between 10:00 a.m. and 4:00 p.m.", "Staff close the greenhouse to carry out routine plant care", "Winter schedules keep the dome shut until Tuesday afternoon", "Free entrance lockers stay shut until Tuesday opens"], ans: 1, why: "По понедельникам оранжерея закрыта для ухода за растениями (plant care)." },
        { q: "Why must visitors stow oversized bags in the entrance lockers?", options: ["To stop bright flashes from interrupting Saturday guided tours", "To prevent visitors from brushing delicate orchids on narrow aisles", "Because small handbags are also banned along greenhouse paths", "To speed visitor entry once winter hours start in November"], ans: 1, why: "Большие рюкзаки оставляют в камерах хранения, чтобы не задеть хрупкие орхидеи на узких дорожках." }
      ]
    },
    {
      id: "v12-la9",
      title: "Student Art Exhibition Submissions",
      voice: "en-US-JennyNeural",
      script: "Calling all student photographers, painters, and sculptors! Submissions for the Spring Campus Art Show are now open through Friday, March 12 at 5:00 p.m. Each student may submit up to two pieces online—do not drop off physical artwork yet. Selected artists will be notified by March 19 and asked to deliver framed works to the Gallery Annex on March 24.",
      questions: [
        { q: "How are students supposed to enter their work before the March 12 cutoff?", options: ["By carrying framed originals over to the Gallery Annex", "By submitting digital files for at most two pieces", "By dropping off original paintings prior to Friday 5:00", "By waiting for March 19 results before sending works"], ans: 1, why: "До 12 марта каждый студент подаёт до двух работ онлайн, приносить оригиналы пока нельзя." },
        { q: "What occurs on March 24 according to the announcement?", options: ["Online entries for the Spring Art Show shut at 5:00 p.m.", "Painters and sculptors learn who made the final roster", "Chosen entrants deliver finished works to the gallery", "Students upload digital prints before the show opens"], ans: 2, why: "Отобранные авторы приносят оформленные работы в Gallery Annex 24 марта." }
      ]
    },
    {
      id: "v12-la10",
      title: "Campus Parking Lot Closure",
      voice: "en-CA-LiamNeural",
      script: "Important parking alert for Thursday, April 8. Lot B behind the Athletics Arena will be closed from 6:00 a.m. to 4:00 p.m. to accommodate visiting teams for the regional track meet. Students holding Lot B permits may park in the West Garage at no extra charge all day Thursday. Any cars left in Lot B after 6:00 a.m. risk being towed at the owner's expense.",
      questions: [
        { q: "Why will Lot B be unavailable throughout most of Thursday, April 8?", options: ["Campus trucks are clearing towed cars near the arena", "Visiting athletes competing in a regional meet need the lot", "Garage commuters are shifting behind the arena until 4:00", "Maintenance crews are upgrading permit gates Thursday morning"], ans: 1, why: "Парковку закрывают для приехавших команд региональных соревнований по лёгкой атлетике." },
        { q: "Where can Lot B pass holders leave their vehicles free of charge on Thursday?", options: ["Behind the arena strictly between 6:00 and 4:00 p.m.", "Inside the West Garage throughout the entire day", "Inside the West Garage after buying a special ticket", "Beside visiting teams once afternoon races conclude"], ans: 1, why: "Владельцы пропусков Lot B могут бесплатно парковаться в West Garage весь четверг." }
      ]
    },
    {
      id: "v12-la11",
      title: "Bookstore Extended Finals Return Window",
      voice: "en-GB-SoniaNeural",
      script: "Good news for students with rented textbooks: because two final exams were postponed due to snow, the Campus Bookstore has extended the rental return deadline from Friday, December 18 to Monday, December 21 at 5:00 p.m. If you have already left town, you can print a prepaid shipping label from your bookstore account—packages postmarked by December 21 incur zero late fees.",
      questions: [
        { q: "Why did the Campus Bookstore push the textbook return cutoff back by three days?", options: ["Most renters had already traveled home prior to December 18", "Heavy snow caused two final exams to be rescheduled for later", "Bad weather kept staff from printing account shipping labels", "Renters requested extra days to avoid normal late charges"], ans: 1, why: "Из-за снегопада перенесли два итоговых экзамена, поэтому срок возврата продлили до 21 декабря." },
        { q: "How can students who have already departed campus avoid overdue charges?", options: ["By making sure returned parcels reach campus by December 18", "By mailing volumes using an account label dated Dec. 21", "By paying standard postage ahead of rescheduled final exams", "By renewing rentals through their bookstore page"], ans: 1, why: "Нужно распечатать предоплаченный ярлык из аккаунта и отправить посылку со штемпелем до 21 декабря." }
      ]
    },
    {
      id: "v12-la12",
      title: "Language Exchange Coffee Hour",
      voice: "en-AU-NatashaNeural",
      script: "Want to practice speaking Spanish, French, Japanese, or English in a relaxed setting? Join the International Center's Language Coffee Hour every Wednesday from 4:00 to 5:30 p.m. in the Atrium Lounge. Tables are labeled by language and open to all skill levels, from total beginners to fluent speakers. Free coffee and tea are served—just bring your own reusable mug if you have one.",
      questions: [
        { q: "Who is welcome to participate in the Wednesday sessions?", options: ["Only advanced speakers already fluent in four tongues", "Learners of every skill level, newcomers included", "International Center members who book spots beforehand", "Anyone purchasing warm drinks inside the Atrium Lounge"], ans: 1, why: "Встречи открыты для всех уровней владения языком — от новичков до свободно говорящих." },
        { q: "What are attendees invited to carry along if possible?", options: ["Printed table cards naming their chosen language", "A personal washable cup for the free coffee or tea", "Their own coffee or snacks to share across the lounge", "Small cash to cover drinks during the coffee hour"], ans: 1, why: "Кофе и чай бесплатны, а участников просят по возможности принести свою многоразовую кружку." }
      ]
    },
    {
      id: "v12-la13",
      title: "Science Museum Free Student Night",
      voice: "en-US-GuyNeural",
      script: "This Thursday evening, the City Science Museum is hosting its monthly Free Student Night from 5:00 to 9:00 p.m. General exhibits are free with any university ID, and the new Planetarium Dome show costs just three dollars instead of the usual twelve. Tickets for the 7:00 p.m. planetarium show often sell out early, so stop by the ticket counter as soon as you arrive.",
      questions: [
        { q: "What requires a three-dollar charge during Thursday's event?", options: ["General exhibit admission when showing a campus ID", "Entry to the new Planetarium Dome presentation", "Discounted main-hall entry instead of twelve dollars", "Monthly museum passes purchased after five"], ans: 1, why: "Основные залы бесплатны по студенческому ID, а новое шоу в куполе планетария стоит $3 вместо $12." },
        { q: "What does the speaker recommend for anyone hoping to catch the 7:00 p.m. show?", options: ["Touring general exhibits first before visiting the box office", "Securing planetarium passes at the counter immediately upon arrival", "Paying the regular twelve-dollar rate to lock in the 7:00 slot", "Showing a university ID directly at the dome door near 7:00"], ans: 1, why: "Билеты на сеанс в 19:00 быстро раскупают, поэтому советуют подойти к кассе сразу по приходе." }
      ]
    },
    {
      id: "v12-la14",
      title: "Campus Mailroom Holiday Hours",
      voice: "en-US-ChristopherNeural",
      script: "Attention all residence hall students. Next week before winter break, the Campus Mailroom will extend pickup hours until 7:00 p.m. Monday through Thursday to help clear holiday package deliveries. Please wait for the 'Ready for Pickup' email rather than tracking alerts from delivery carriers, since staff need a few hours to log incoming boxes. Unclaimed packages will be stored safely until dorms reopen on January 10.",
      questions: [
        { q: "When should residents head over to collect an incoming parcel?", options: ["Right after a delivery carrier sends a tracking notice", "Once a mailroom email confirms their parcel is logged", "Strictly after 7:00 p.m. during Monday–Thursday evenings", "Right before student housing reopens on January 10 dawn"], ans: 1, why: "Нужно дождаться письма «Ready for Pickup» от почтового отделения, а не уведомления курьерской службы." },
        { q: "What will happen to boxes that remain uncollected before winter break?", options: ["Carriers will ship unlogged holiday parcels back to senders", "They remain safely stored until housing opens January 10", "Workers will clear out leftover boxes past Thursday evening", "Residents must confirm carrier alerts prior to leave"], ans: 1, why: "Незабранные посылки безопасно сохранят до открытия общежитий 10 января." }
      ]
    },
    {
      id: "v12-la15",
      title: "Outdoor Movie Night Moved Indoors",
      voice: "en-US-AriaNeural",
      script: "Quick weather update for tonight's Campus Cinema screening! Because evening temperatures are forecast to drop near freezing with gusty wind, tonight's 8:00 p.m. movie has moved from the South Lawn into the Student Center Theater. Admission stays free, popcorn is still provided, and folding blankets are no longer needed—though please remember no glass containers inside the theater.",
      questions: [
        { q: "Why has tonight's Campus Cinema showing changed locations?", options: ["Too many viewers carried glass bottles onto the South Lawn", "Forecast freezing chill and brisk wind make outdoor viewing harsh", "Unusually mild evening weather shifted the South Lawn lineup", "Free entry and popcorn brought bigger crowds than expected"], ans: 1, why: "Прогнозируются почти нулевые температуры и порывистый ветер, поэтому показ перенесли в помещение." },
        { q: "What restriction must moviegoers observe inside the Student Center Theater?", options: ["Folding blankets must be spread across theater seats", "Glass bottles or jars are banned inside the theater", "Free popcorn and outside snacks are forbidden indoors", "Arriving past 8:00 requires paid movie admission"], ans: 1, why: "В зал Student Center Theater запрещено проносить стеклянную тару." }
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
        { q: "Why is the student especially eager to resolve the overdue notice today?", options: ["He plans to return another hardcover at the side chute tonight", "An active registration hold could block him from enrolling tonight", "The overdue penalty doubles if left unpaid past Tuesday", "He hopes to borrow the same history text again for spring"], ans: 1, why: "В письме предупредили о блокировке регистрации, а он планирует записаться на весенние курсы сегодня вечером." },
        { q: "Where did the staff member locate the missing history volume?", options: ["Wedged far inside the outside chute from Tuesday", "Placed on the reshelving rack ready to be shelved", "Sitting unchecked at the bottom of the morning cart", "Still checked out on the student's dorm desk"], ans: 1, why: "Книга уже лежала на полке для расстановки (reshelving shelf)." }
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
        { q: "Why does the student ask to change out of her Thursday lab section?", options: ["She hopes to avoid taking Friday's chemistry lab quiz", "Her part-time work schedule moved onto Thursdays", "She heard the Thursday section is totally full now", "Only two spaces remained in Tuesday's lab section"], ans: 1, why: "Смены на её кампусной подработке перенесли на четверг, из-за чего возникло совпадение с лабораторной." },
        { q: "What step must the student take next to complete the section transfer?", options: ["Wait to see if spots open in Tuesday's closed class", "Write to the office staff today and copy her professor", "Wait for Professor Patel to notify her before Friday", "Ask her campus employer to change her hours prior to Friday"], ans: 1, why: "Нужно сегодня написать секретарю кафедры с копией профессору Пателю." }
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
        { q: "Why did the print shop hold off on printing the student's poster?", options: ["He submitted his PDF file after the four o'clock cutoff", "Weak chart quality would leave enlarged labels blurry", "The student showcase was delayed until tomorrow at six", "The desk accepts poster files solely via USB memory stick"], ans: 1, why: "Разрешение графика оказалось слишком низким — подписи осей вышли бы размытыми на большом постере." },
        { q: "What does the employee agree to do once she receives the revised file on time?", options: ["Keep the print shop open past six for his upload", "Move his revised poster ahead in the print queue before six", "Sharpen the blurry chart text on his earlier copy", "Bring his completed display to the morning showcase"], ans: 1, why: "Если файл поступит до 16:00, она перенесёт заказ в начало очереди, чтобы успеть до закрытия в 18:00." }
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
        { q: "Why did the customer bring her beverage back to the counter?", options: ["Her coffee arrived cold instead of pressed on the grill", "Her latte had whole dairy milk she cannot digest", "The label listed oat milk when she ordered dairy milk", "Staff mixed up her ticket and handed out a wrong wrap"], ans: 1, why: "Напиток сделали на обычном молоке вместо овсяного, а у студентки непереносимость лактозы." },
        { q: "Besides preparing a replacement drink, what does the barista offer?", options: ["Reprinting cup tickets and sorting two similar orders", "Heating her wrap on the grill plus a complimentary snack", "Swapping her cold lunch for a steamed milk beverage", "Exchanging her spinach wrap for a hot lactose-free sandwich"], ans: 1, why: "Он предлагает подрумянить ролл на гриле 30 секунд и угощает бесплатным печеньем за ожидание." }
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
        { q: "Why do the speakers decide against rehearsing together at seven tonight?", options: ["Several erosion slides still need editing before seven", "Their partner Sam is busy with orchestra until eight p.m.", "Study Room 3 stays booked until tomorrow afternoon", "Maya needs tonight to shorten the talk under nine"], ans: 1, why: "У их партнёра по проекту Сэма репетиция оркестра до восьми вечера." },
        { q: "How do the students plan to adjust their presentation deck?", options: ["By shifting Sam's erosion segment to Maya overnight", "By cutting background charts to fit their time cap", "By adding two background charts to hit fourteen slides", "By pushing their ten-minute cap past eleven minutes"], ans: 1, why: "Они сократят вводные графики до двух слайдов, чтобы уложиться в 10-минутный регламент." }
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
        { q: "What benefit does pausing the pass offer when the student returns to campus?", options: ["She can pause her membership twice in one season", "No restart fee applies when she comes back in September", "She keeps campus pool access throughout both away months", "Billing stops right away without signing any campus sheet"], ans: 1, why: "При заморозке не взимается плата за возобновление абонемента в сентябре." },
        { q: "When will the student schedule her membership pause to take effect?", options: ["On September first, once seasonal dues stop automatically", "On Saturday, right after her final Friday swim before departure", "Right away today, skipping her last swims before Friday", "Ninety days after she returns from her lengthy break"], ans: 1, why: "Она хочет поплавать до пятничного вылета, поэтому поставит начало паузы на субботу." }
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
        { q: "Why does the employee advise stopping by the Security Desk before issuing a new card?", options: ["Issuing a replacement badge takes too long before four", "Locating his old ID avoids a fifteen-dollar charge", "Security officers must cancel his café ID beforehand", "Administration staff print free campus IDs next door"], ans: 1, why: "Найденные в кафе карты передают в бюро находок службы безопасности — если она там, не придётся платить $15." },
        { q: "What will the student likely do if the Lost and Found does not have his card?", options: ["Check the Science Café tables again for his old pass", "Head back prior to 4:00 p.m. to get a fresh card", "Wait past four o'clock so his old card stays active", "Ask Security staff to issue a new badge quickly"], ans: 1, why: "Он вернётся сюда до 16:00, чтобы ему за пять минут напечатали новую карту." }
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
        { q: "What makes the student hesitant to enroll in Urban Architecture?", options: ["Downtown field tours clash directly with her morning classes", "Its demanding drafting project could strain her busy spring", "It assigns two long essays alongside a tough final test", "It fails to fulfill her humanities elective requirement"], ans: 1, why: "У неё уже два тяжёлых лабораторных курса, а большой чертёжный проект перегрузит расписание." },
        { q: "Why does Dr. Alvarez think Environmental History would suit her schedule better?", options: ["Popular downtown walking trips with zero outside reading", "Manageable readings, class discussions, and two papers", "Swapping both heavy lab subjects for relaxed seminar chats", "Skipping essays entirely in favor of one single final exam"], ans: 1, why: "Там короткие еженедельные тексты, семинары, два средних эссе и нет итогового экзамена." }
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
        { q: "Why is the student glad the handheld recorder includes a foam cover?", options: ["Her outdoor café interview could suffer from stray wind noise", "It protects the memory slot during her weekend loan", "Indoor downtown journalism chats often echo without padding", "Only two handheld devices remain free for tomorrow"], ans: 0, why: "Интервью пройдёт на улице в кафе во дворике, где ветер может испортить запись." },
        { q: "What precaution must the student take before bringing the device back Friday?", options: ["Detach the foam windscreen so workers can wash it early", "Save her audio files elsewhere before staff erase the card", "Ask desk workers to hold her memory chip past Friday evening", "Reserve both handheld devices for forty-eight extra hours"], ans: 1, why: "Нужно скопировать аудиофайлы с карты памяти, так как при возврате её сразу форматируют." }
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
        { q: "Why does the student request moving next week's calculus meeting?", options: ["Clara is already booked Thursday between two and three", "A physics test falls early next Thursday morning", "His calculus test shifted from Wednesday to Thursday", "The Math Lounge hosts group workshops each Thursday"], ans: 1, why: "У него в четверг утром промежуточный экзамен по физике." },
        { q: "How does Clara want him to prepare before they meet on Wednesday?", options: ["Bring his physics study sheets to the Math Lounge", "Work through five problems first and mark tricky steps", "Finish every integration exercise prior to Wednesday", "Show up at two o'clock to check Clara's weekly calendar"], ans: 1, why: "Она просит заранее попробовать решить первые пять задач и отметить трудные шаги." }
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
        { q: "Why did the repair visit fail to resolve the problem in Room 412?", options: ["The worker stopped by at ten rather than Monday eleven", "No one answered, and entry permission was left unchecked", "The resident forgot to file ticket 412 earlier Monday", "The loud radiator needed over five minutes of repair work"], ans: 1, why: "Её не было в комнате в 11:00, а галочка разрешения на вход без жильца не стояла." },
        { q: "How does the staff member expect the technician to silence the heater?", options: ["By signing the entry checkbox and returning past eleven", "By letting trapped air out of the radiator in five minutes", "By shutting down Room 412's heater throughout the night", "By swapping out the noisy unit on Monday's ten route"], ans: 1, why: "Стравливание воздуха из радиатора обычно занимает около пяти минут." }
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
        { q: "Why did the website quote the full adult rate for the student's tickets?", options: ["Reduced Saturday afternoon exhibit passes had already sold out", "Special touring shows require checking a student ID on site", "Online checkout never offers student savings on general entry", "The eight-dollar student discount works only for single buyers"], ans: 1, why: "На специальные гастрольные выставки студенческую скидку оформляют только лично в кассе по ID." },
        { q: "What advice does the museum worker give for Saturday's visit?", options: ["Buy general entry online and upgrade at the desk", "Show up prior to eleven for a held same-day $8 pass", "Stop by early afternoon when exhibit crowds thin out", "Pay full adult pricing online ahead of midday crowds"], ans: 1, why: "Если прийти до 11 утра, на кассе всегда держат квоту билетов в день визита для студентов по $8." }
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
        { q: "How does Liam reassure the student about joining with no prior background?", options: ["Veteran helpers handle all weeding and harvesting alone", "Half the crew started as novices and learn skills on Saturdays", "Only members who joined back in September can harvest", "The garden poster asks beginners to attend weekday talks"], ans: 1, why: "Половина команды пришла без опыта, и всех обучают прямо на субботних сменах." },
        { q: "What bonus do helpers receive at the end of a garden shift?", options: ["A fresh pair of work gloves kept from the tool room", "A complimentary bag of freshly picked greens", "Free closed-toe boots and hats for muddy shifts", "Spare vegetable seeds to plant next spring"], ans: 1, why: "После работы волонтёры забирают домой пакет свежей зелени." }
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
        { q: "Why does the man initially hesitate to sign up for the running club?", options: ["He hesitates over paying the ten-dollar semester dues", "He worries he lacks the speed for marathon-pace runs", "He cannot attend Tuesday or Thursday 5:30 meetups", "He has never jogged near the clock tower fountain yet"], ans: 1, why: "Он сомневается, что бегает достаточно быстро для марафонского темпа." },
        { q: "How does the club make the workouts welcoming for less-experienced runners?", options: ["By running a relaxed beginner tier at an easy tempo", "By giving new joggers free reflective vests on day one", "By requiring all three squads to keep marathon speed", "By waiving the ten-dollar semester fee for newcomers"], ans: 0, why: "Клуб делит участников на три группы по темпу, включая спокойный 5-километровый маршрут для новичков." }
      ]
    }
  ];

  const NEW_CHOOSE = [
    { id: "v12-lc1", prompt: "Would you mind lowering the volume on your laptop? I'm trying to finish a reading.", options: ["Sorry about that—I'll plug my headphones in right now.", "Yes, the main reading room stays open until ten.", "I bought this laptop last autumn at the bookstore.", "The reading assignment is three chapters tonight."], ans: 0, why: "Вежливое согласие на просьбу уменьшить звук." },
    { id: "v12-lc2", prompt: "Do you happen to know where the campus post office moved?", options: ["I mailed a package home from downtown today.", "It relocated to the Student Union basement.", "Postage rates went up slightly this semester.", "Yes, I check my campus inbox every day."], ans: 1, why: "Прямой ответ на вопрос о новом расположении почты." },
    { id: "v12-lc3", prompt: "Are we still meeting at the coffee shop, or should we grab a quiet library room?", options: ["That corner coffee shop stays quiet after noon.", "Let's try the library—it's way less noisy.", "I forgot my library card back at the coffee shop.", "Yes, our meeting at the library started already."], ans: 1, why: "Чёткий выбор одного из двух предложенных вариантов." },
    { id: "v12-lc4", prompt: "I can't get the classroom projector to detect my tablet.", options: ["Yesterday's guest lecture in this room was great.", "Try switching the display input over to HDMI 2.", "Most tablets weigh much less than laptops do.", "Yes, the white screen hangs on the front wall."], ans: 1, why: "Практическая подсказка для решения проблемы с проектором." },
    { id: "v12-lc5", prompt: "Did Professor Lin say the lab report is due Monday or Wednesday?", options: ["She pushed the deadline back to Wednesday evening.", "The lab room sits beside the third-floor stairs.", "Yes, everyone in our section likes her lectures.", "Monday morning is usually my busiest day of all."], ans: 0, why: "Уточнение дедлайна (перенесли на вечер среды)." },
    { id: "v12-lc6", prompt: "Thanks so much for lending me your umbrella yesterday!", options: ["The forecast says it might rain again tomorrow.", "No problem at all—I'm really glad it helped!", "I left my blue jacket on the morning shuttle.", "Those folding umbrellas were half price."], ans: 1, why: "Естественный вежливый ответ на благодарность." },
    { id: "v12-lc7", prompt: "Should I bring cash for the museum cafeteria, or do they take cards?", options: ["The landscape paintings upstairs were wonderful.", "Just a card—they went totally cashless.", "I usually pack my lunch before going downtown.", "The museum main entrance opens promptly at ten."], ans: 1, why: "Прямой ответ о способе оплаты (принимают только карты)." },
    { id: "v12-lc8", prompt: "Have you had a chance to look over my draft introduction yet?", options: ["Not yet, sorry—I'll send my notes tonight.", "Essay introductions should stay brief and clear.", "I double-spaced my history draft last night.", "Yes, your paper topic sounds interesting."], ans: 0, why: "Естественный ответ о статусе проверки черновика." },
    { id: "v12-lc9", prompt: "Is this seat taken, or may I sit here?", options: ["I'm waiting outside the lobby for my brother.", "Sorry, my friend is sitting here—he stepped out.", "The lecture hall looks completely full today.", "Yes, I already took that class last autumn."], ans: 1, why: "Вежливый ответ, что место занято другом." },
    { id: "v12-lc10", prompt: "How long does it take to walk from the dorms to the swimming pool?", options: ["The indoor campus pool stays open until nine p.m.", "Roughly ten minutes if you cut across the park.", "I prefer swimming laps early in the morning.", "Yes, swimming is great exercise for endurance."], ans: 1, why: "Точный ответ о времени ходьбы." },
    { id: "v12-lc11", prompt: "Why is the main walkway near the biology building fenced off?", options: ["Midterm biology exams start early next week.", "Crews are repairing a broken water pipe.", "I walked past the south courtyard on my way in.", "The temporary safety fence is bright orange."], ans: 1, why: "Прямое объяснение причины перекрытия дорожки." },
    { id: "v12-lc12", prompt: "Would you rather take the eight a.m. train or sleep in and catch the ten?", options: ["Tickets for the eight a.m. train cost less online.", "Let's go with the ten so we don't have to rush.", "I didn't get enough sleep last night either.", "The main train station sits across the bridge."], ans: 1, why: "Ясный выбор из двух предложенных поездов." },
    { id: "v12-lc13", prompt: "Could you show me how to reserve a group study room on the app?", options: ["Sure—just tap 'Spaces' and choose an open time slot.", "The new glass study rooms have large whiteboards.", "I concentrate much better studying alone at home.", "Yes, the campus mobile app updated last Tuesday."], ans: 0, why: "Прямая пошаговая помощь в ответ на просьбу." },
    { id: "v12-lc14", prompt: "Did you remember to turn in the permission slip for Saturday's field trip?", options: ["Saturday's forecast looks unusually sunny.", "Oh no—thanks for reminding me, I'll go now!", "The chartered bus leaves from the south lot.", "I joined a similar geology trip last autumn."], ans: 1, why: "Естественная реакция на напоминание." },
    { id: "v12-lc15", prompt: "How was the career fair? Was it worth waiting in line?", options: ["Definitely—I met three great recruiters.", "The entry line stretched across the main lobby.", "I spent two hours updating my resume last night.", "Career fairs happen twice every academic year."], ans: 0, why: "Прямая оценка мероприятия в ответ на вопрос." }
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
