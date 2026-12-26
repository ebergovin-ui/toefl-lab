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
        { q: "How do tree canopies help reduce sudden urban flooding?", options: ["They deflect heavy storm winds away from crowded downtown avenues", "They intercept rain on leaves and slow runoff", "They pump excess stormwater directly out of deep municipal sewer pipes", "They keep winter snow layers from freezing solid across city streets"], ans: 1, why: "Крона перехватывает тысячи литров дождя и замедляет попадание воды на асфальт." },
        { q: "What do tree roots do beneath city sidewalks?", options: ["Seal concrete cracks completely against rising underground water", "Loosen soil so rainwater can soak in", "Block loose road gravel from washing into downtown storm drains", "Cool buried electrical transmission cables during humid summers"], ans: 1, why: "Корни рыхлят уплотнённую почву и создают каналы для впитывания стока." },
        { q: "What limitation do city arborists emphasize at the end?", options: ["Mature oak trees shed too many wet leaves into sidewalk drains", "Cramped concrete boxes shorten tree life and impact", "Native street trees grow far too slowly in cold northern cities", "Sidewalk soil retains far too much winter road salt every spring"], ans: 1, why: "Без просторных почвенных траншей деревья гибнут молодыми и плохо защищают от паводков." }
      ]
    },
    {
      id: "v12-lt2",
      title: "Why Old Violin Varnishes Matter Less Than Wood",
      voice: "en-GB-RyanNeural",
      script: "For over two centuries, musicians and collectors have debated the secret behind the rich tone of eighteenth-century Italian violins made by Antonio Stradivari. Many popular stories credited a mysterious lost varnish recipe. Yet recent acoustic tests and chemical analyses challenge that romantic legend. When researchers examined surviving wood samples, they found that spruce trees growing in the Alps during the cold seventeenth century formed unusually tight, uniform annual rings, producing stiff yet lightweight soundboards. Furthermore, blind listening trials with professional soloists revealed that players could rarely distinguish top modern violins from historic Stradivari instruments when they could not see which one they were playing.",
      questions: [
        { q: "What did traditional legends credit for Stradivari violins' sound?", options: ["Rare high-altitude spruce harvested from Alpine mountain ridges", "A secret forgotten varnish recipe", "Specially treated horsehair bow strings imported from Venice", "Unusually thick curved maple backs aged in damp wine cellars"], ans: 1, why: "Популярная легенда приписывала звучание секретному рецепту лака." },
        { q: "How did seventeenth-century cold weather affect Alpine spruce wood?", options: ["It created tight rings and stiff, light wood", "It softened the outer tree bark for much faster hand carving", "It prevented wood-boring beetles from damaging harvested timber", "It naturally darkened the color of finished violin soundboards"], ans: 0, why: "Холодный климат сформировал плотные ровные годовые кольца — жёсткую и лёгкую древесину." },
        { q: "What happened during blind listening tests with professional violinists?", options: ["Nearly every soloist immediately recognized the historic Stradivari", "Modern violins cracked quickly under high concert string tension", "Players rarely distinguished old from modern violins", "Listeners strongly preferred violins coated in fresh mineral oil"], ans: 2, why: "В слепых тестах профи почти не отличали старинные скрипки от лучших современных." }
      ]
    },
    {
      id: "v12-lt3",
      title: "How Desert Beetles Harvest Fog",
      voice: "en-US-JennyNeural",
      script: "Along Namibia's arid Atlantic coast, annual rainfall is nearly zero, yet dense ocean fog rolls inland almost every morning. One small darkling beetle turns that passing mist into drinking water through a remarkable shell design. Climbing to the crest of a sand dune at dawn, the beetle faces the breeze and tilts its back upward. Microscopic bumps on its wing covers have water-attracting tips surrounded by waxy, water-repelling troughs. Tiny fog droplets stick to the bumps, merge into a heavy bead, and then roll smoothly down the waxy channels straight toward the beetle's mouth. Inspired by this insect, engineers are now designing textured fog-catching meshes to supply drinking water to remote dry villages.",
      questions: [
        { q: "Why does the Namib beetle climb to the top of a dune at dawn?", options: ["To warm its wing covers rapidly in direct early-morning sunlight", "To catch morning fog in the breeze", "To stay hidden from hungry ground lizards hunting in the valleys", "To dig deep into cool damp sand left behind by overnight dew"], ans: 1, why: "На рассвете на гребне дюны жук ловит утренний океанский туман." },
        { q: "How does the beetle's shell guide water toward its mouth?", options: ["Spongy pores soak up mist and squeeze it through internal ducts", "Bumps collect droplets that roll down waxy channels", "Tiny leg hairs brush damp sand grains directly toward its head", "Hollow dorsal ridges store liquid reserves for several dry weeks"], ans: 1, why: "Гидрофильные бугорки собирают капли, а восковые желобки скатывают их ко рту." },
        { q: "What practical application has this beetle inspired?", options: ["Lightweight waterproof fabric coatings for alpine expedition tents", "Textured meshes that catch fog for dry villages", "Faster solar-powered irrigation pumps for arid coastal farms", "Portable desalination stills constructed from recycled ocean plastic"], ans: 1, why: "Инженеры создают текстурированные сетки для сбора воды из тумана в засушливых посёлках." }
      ]
    },
    {
      id: "v12-lt4",
      title: "The Psychology of the Spacing Effect",
      voice: "en-CA-LiamNeural",
      script: "Suppose you have four hours to study vocabulary before an exam next Friday. Should you study all four hours on Thursday night, or spend thirty minutes a day over eight days? Cognitive psychologists have tested this question for more than a century, and the answer is overwhelmingly consistent: spaced practice beats cramming almost every time. Why does spreading sessions out work so well? Each time you pause for a day and nearly forget an item, your brain has to work harder to retrieve it. That effortful retrieval actually strengthens the memory trace far more than rereading a fresh page five times in one sitting. However, students often misjudge cramming as effective simply because material feels familiar right after marathon reading—even though most of it fades within forty-eight hours.",
      questions: [
        { q: "Why does spaced study build stronger long-term memory than cramming?", options: ["Shorter evening sessions prevent severe eye strain and headaches", "Effortful recall after a gap reinforces memory", "Sleeping immediately erases unfamiliar technical vocabulary lists", "Eight separate days allow students to recopy every lecture page"], ans: 1, why: "Усилие по извлечению из памяти после паузы (effortful retrieval) сильнее закрепляет след." },
        { q: "Why do many students mistakenly believe cramming works well?", options: ["University instructors usually schedule major exams on Mondays", "Material feels familiar right after marathon reading", "Late-night cramming boosts speaking confidence during interviews", "Introductory textbooks advise reviewing chapters in single blocks"], ans: 1, why: "Сразу после долгого перечитывания материал кажется знакомым, хотя быстро выветривается." },
        { q: "What is the speaker's main recommendation?", options: ["Reread every assigned chapter five times the night before a test", "Spread study into shorter sessions across days", "Skip reviewing difficult terms that already feel slow to recall", "Schedule all academic vocabulary study before seven in the morning"], ans: 1, why: "Разбивать подготовку на короткие регулярные интервалы вместо зубрёжки в один вечер." }
      ]
    },
    {
      id: "v12-lt5",
      title: "Why Birds Fly in a V-Formation",
      voice: "en-AU-NatashaNeural",
      script: "Anyone watching geese migrate in autumn has noticed their crisp V-shaped formations across the sky. For years, aerodynamics researchers calculated that each bird flapping its wings creates a rolling pocket of rising air—called upwash—just behind and to the side of its wingtips. By positioning itself in that sweet spot, the trailing goose gets free lift and burns significantly less energy. Recent GPS trackers strapped to migrating ibises confirmed an even finer trick: birds time their wingbeats deliberately so their wingtips trace the exact undulating path of the bird ahead. Just as importantly, because the lead bird receives no upwash benefit, flock members regularly take turns at the front so no single individual exhausts itself.",
      questions: [
        { q: "How does flying slightly behind another bird save energy?", options: ["It completely blocks chilly northern headwinds during migration", "It catches rising upwash air off the wingtips ahead", "It allows trailing birds to glide continuously without flapping", "It keeps the entire flock aligned accurately with magnetic north"], ans: 1, why: "Птица сзади ловит восходящий поток воздуха (upwash) от концов крыльев впереди летящей." },
        { q: "What new detail did GPS trackers on migrating ibises reveal?", options: ["Migrating flocks change compass direction every twenty minutes", "Birds time wingbeats to match the path ahead", "Young juvenile birds always fly directly at the tip of the V", "Geese travel noticeably faster at night than during midday heat"], ans: 1, why: "Птицы синхронизируют взмахи крыльев, точно повторяя траекторию впереди летящей." },
        { q: "Why do flock members rotate the lead position?", options: ["Only experienced lead birds can spot safe resting lakes below", "The front bird gets no upwash and tires faster", "Sudden high-altitude wind shifts force the formation to flip", "Older geese refuse to fly behind younger seasonal migrants"], ans: 1, why: "Вожак не получает подъёмной силы от потока, поэтому птицы сменяют друг друга." }
      ]
    },
    {
      id: "v12-lt6",
      title: "Vertical Farming: Promise and Limits",
      voice: "en-US-AriaNeural",
      script: "Inside converted city warehouses, vertical farms grow stacked trays of lettuce, basil, and strawberries under tuned LED lights without soil or pesticides. Because water circulates in a closed hydroponic loop, vertical farms use up to ninety-five percent less water than open desert fields and deliver crisp greens to downtown grocery stores within hours of harvest. Yet agricultural economists point out a major catch: while leafy herbs thrive indoors, energy-hungry staple crops such as wheat, rice, and corn remain far too expensive to grow under artificial lighting. As a result, most experts view vertical farms as a smart supplement for fresh urban produce rather than a replacement for traditional farmland.",
      questions: [
        { q: "What is one major environmental advantage of vertical farms?", options: ["They require almost zero electrical power during warm summer months", "Closed water loops cut water use sharply", "They eliminate all regional imports of wheat, rice, and corn", "They generate rich organic compost for municipal neighborhood parks"], ans: 1, why: "Замкнутая гидропоника экономит до 95% воды по сравнению с открытыми полями." },
        { q: "Why are staple grains rarely grown in vertical farms?", options: ["Dense wheat roots quickly clog narrow indoor hydroponic plastic trays", "Artificial lighting costs too much for staple grains", "Urban grocery shoppers strongly prefer frozen imported rice bags", "Tuned LED lamps prevent dry grain seeds from sprouting properly"], ans: 1, why: "Выращивать пшеницу, рис и кукурузу под искусственным светом слишком дорого по энергии." },
        { q: "How do most experts view vertical farming's future role?", options: ["As a complete replacement for open rural farmland worldwide", "As a useful supplement for fresh city greens", "As a temporary novelty restricted mainly to arid desert nations", "As a cheaper industrial source of winter livestock feed grains"], ans: 1, why: "Как разумное дополнение для свежей зелени в городах, а не замену обычным полям." }
      ]
    },
    {
      id: "v12-lt7",
      title: "How Medieval Guilds Maintained Quality",
      voice: "en-GB-SoniaNeural",
      script: "In medieval European towns, craftsmen such as bakers, weavers, and silversmiths belonged to strict trade associations called guilds. While modern observers sometimes remember guilds mainly for limiting outside competition, they also served a vital consumer-protection role in an era without government inspection agencies. Guild wardens routinely checked workshop scales, tested silver purity, and fined bakers who sold underweight loaves. To earn the rank of master and open an independent shop, a young artisan first spent years as an apprentice learning fundamentals, then traveled as a paid journeyman, and finally submitted a 'masterpiece' judged by senior peers. That demanding ladder kept technical standards remarkably reliable across generations.",
      questions: [
        { q: "What consumer-protection role did medieval guilds perform?", options: ["Setting fixed annual land taxes for nearby royal stone castles", "Inspecting product quality, weights, and purity", "Delivering free emergency grain supplies during harsh winters", "Issuing standardized paper currency for visiting foreign merchants"], ans: 1, why: "Смотрители гильдий проверяли весы, пробу серебра и штрафовали за недовес." },
        { q: "What was required before a journeyman could become a master?", options: ["Purchasing private farmland outside the medieval city walls", "Passing a masterpiece review by senior peers", "Serving ten consecutive years inside the municipal town militia", "Paying off a younger apprentice's workshop lodging and travel debts"], ans: 1, why: "Нужно было представить шедевр (masterpiece) на оценку старшим мастерам." },
        { q: "What is the speaker's overall perspective on medieval guilds?", options: ["They blocked every useful form of medieval craft innovation", "Despite limiting rivals, they kept standards reliable", "They operated exclusively for wealthy urban silversmith families", "They collapsed rapidly whenever European trade towns expanded"], ans: 1, why: "Несмотря на ограничение конкуренции, гильдии надёжно поддерживали качество ремесла." }
      ]
    },
    {
      id: "v12-lt8",
      title: "Why Some Lakes Turn Bright Pink",
      voice: "en-US-GuyNeural",
      script: "Visitors flying over Western Australia's Lake Hillier often do a double take: the water looks as vividly pink as strawberry milkshake, even when scooped into a clear glass. Unlike temporary algae blooms that cloud freshwater ponds, Lake Hillier keeps its bright hue year-round. Microbiologists sampling its ultra-salty water discovered that the color comes primarily from salt-loving microorganisms, especially a microalga called Dunaliella salina and red-pigmented halobacteria. To protect themselves from intense ultraviolet sunlight and extreme salt levels, these organisms synthesize orange-red carotenoid pigments—the same family of molecules that colors carrots. Because the lake's salinity rivals that of the Dead Sea, fish cannot live there, leaving the pink microbes free to thrive without grazing predators.",
      questions: [
        { q: "What causes Lake Hillier's permanent pink color?", options: ["Fine red clay washed constantly off surrounding coastal cliffs", "Salt-loving microbes making carotenoid pigments", "Synthetic mineral dyes dumped by nineteenth-century coastal mines", "Seasonal pink pollen blown inland from nearby eucalyptus forests"], ans: 1, why: "Солелюбивые микроорганизмы (Dunaliella salina и галобактерии) вырабатывают красные каротиноиды." },
        { q: "Why do these microorganisms produce red-orange pigments?", options: ["To attract migrating coastal shorebirds during dry summers", "To shield themselves from intense UV and salt", "To warm up freezing winter surface water layers rapidly", "To dissolve thick white salt crusts forming along the lakebed"], ans: 1, why: "Пигменты защищают их от жёсткого ультрафиолета и высокой солёности." },
        { q: "Why do the pink microbes thrive without being eaten?", options: ["Extreme salinity keeps fish from living there", "The shallow coastal lake freezes nearly solid every winter", "Their carotenoid pigments taste extremely bitter to ocean whales", "Fresh underground springs constantly flush larger predators away"], ans: 0, why: "Экстремальная солёность не даёт жить рыбам и другим хищникам." }
      ]
    },
    {
      id: "v12-lt9",
      title: "How Passive Solar Houses Save Energy",
      voice: "en-US-ChristopherNeural",
      script: "When people hear 'solar home,' they usually picture gleaming photovoltaic panels bolted onto a roof. Passive solar architecture takes a simpler approach—using geometry, window placement, and heavy materials to capture winter heat and block summer glare without a single moving part. In the Northern Hemisphere, designers place large double-glazed windows along the south wall beneath a carefully sized roof overhang. During winter, the low sun shines directly beneath the overhang onto thick tile or concrete floors that store warmth until evening. In July, when the sun rides high overhead, the same overhang casts full shade across the glass, keeping rooms naturally cool.",
      questions: [
        { q: "How does passive solar design differ from rooftop solar panels?", options: ["It stores daytime electricity inside insulated basement batteries", "It uses layout, glass, and thermal mass passively", "It operates effectively only inside cloudy northern valleys", "It depends on motor-driven mirrors mounted across sunny yards"], ans: 1, why: "Пассивная солнечная архитектура использует геометрию, окна и теплоёмкие материалы без механики." },
        { q: "What role does the roof overhang play across seasons?", options: ["It channels autumn rainwater directly into buried storage tanks", "It lets in winter sun and blocks summer sun", "It deflects blowing winter snow away from south-facing doors", "It supports lightweight residential wind turbines above attics"], ans: 1, why: "Зимой низкое солнце светит под козырёк, а летом высокое солнце им полностью перекрывается." },
        { q: "Why do passive solar homes often use thick concrete or tile floors?", options: ["They store daytime warmth and release it at night", "They cost noticeably less than woven carpets in humid climates", "They bounce harsh summer glare straight back through north glass", "They insulate quiet bedrooms effectively from busy street noise"], ans: 0, why: "Тяжёлый пол накапливает дневное тепло и отдаёт его вечером." }
      ]
    },
    {
      id: "v12-lt10",
      title: "How Crows Use Tools and Plan Ahead",
      voice: "en-GB-RyanNeural",
      script: "New Caledonian crows have surprised comparative psychologists with problem-solving abilities once thought unique to primates. In the wild, these island birds trim hooked twigs and stepped pandanus leaves to fish beetle larvae out of narrow rotting branches. Even more striking, laboratory tests show that crows can plan several steps ahead. In one famous experiment, researchers placed a desired food reward inside a clear box that could be opened only with a long stick locked inside a separate tube—accessible using a short stick nearby. Without prior trial-and-error training, several crows picked up the short stick, retrieved the long stick, and immediately extracted the food, demonstrating genuine multi-step planning.",
      questions: [
        { q: "How do New Caledonian crows use tools in their natural habitat?", options: ["To crack open hard-shelled clams along rocky ocean coastlines", "To pull insect larvae from narrow branches", "To weave thick damp twigs into weatherproof forest nests", "To chase much larger predatory hawks out of nesting territory"], ans: 1, why: "Они вырезают крючки из веток и листьев, чтобы доставать личинок из гнилой древесины." },
        { q: "What did the two-stick box experiment demonstrate?", options: ["Island crows imitate tool techniques only after watching humans", "Crows can execute multi-step plans for a goal", "Short wooden sticks work much better than curved pandanus leaves", "Wild birds quickly lose interest whenever food sits behind glass"], ans: 1, why: "Вороны применили короткую палку, чтобы достать длинную, и затем пищу — многошаговое планирование." },
        { q: "Why was the experiment's result especially notable?", options: ["The birds solved it without prior training", "No captive primates had ever completed the same tube puzzle", "The crows bent discarded metal wire into makeshift hooks", "Only juvenile island chicks succeeded on their very first attempt"], ans: 0, why: "Птицы решили задачу без предварительного обучения методом проб и ошибок." }
      ]
    },
    {
      id: "v12-lt11",
      title: "Why Coastal Mangroves Protect Shorelines",
      voice: "en-AU-NatashaNeural",
      script: "Along tropical coastlines, tangled forests of mangrove trees thrive right where salty ocean tides meet muddy river deltas. Most terrestrial trees would suffocate or dry out in saltwater, yet mangroves filter salt at their roots and send up breathing roots above the mud to pull in oxygen. Beyond their botanical toughness, mangroves provide extraordinary coastal defense: their dense maze of prop roots breaks up incoming storm waves, cutting wave height by up to two-thirds before surges reach inland towns. Unfortunately, widespread clearing for shrimp ponds and resorts has erased vast mangrove belts, prompting many coastal countries today to replant native seedlings as a cheaper, living alternative to concrete seawalls.",
      questions: [
        { q: "How do mangrove trees survive in muddy, salty coastal waters?", options: ["They push deep taproots straight down into fresh inland aquifers", "They filter salt and use above-mud breathing roots", "They shed all coastal leaves rapidly whenever ocean tides rise", "They rely on offshore coral reefs to block incoming salt spray"], ans: 1, why: "Мангры фильтруют соль корнями и дышат через воздушные корни над илом." },
        { q: "How do mangroves protect inland towns during tropical storms?", options: ["Tangled roots cut incoming storm wave height", "Tall leafy canopies redirect fierce cyclone winds out to sea", "Fallen hardwood trunks create solid natural dams across rivers", "Thick mud flats cool incoming storm surges near sandy beaches"], ans: 0, why: "Густое переплетение ходульных корней гасит высоту штормовых волн до двух третей." },
        { q: "Why are many nations replanting mangroves today?", options: ["Harvested mangrove timber commands extremely high export prices", "Living forests protect shores cheaper than walls", "Commercial shrimp farms require dense shade to cool warm ponds", "International tourists strongly prefer open beaches without walls"], ans: 1, why: "Восстановление мангров — более дешёвая живая альтернатива бетонным дамбам." }
      ]
    },
    {
      id: "v12-lt12",
      title: "The Economics of 'Freemium' Software",
      voice: "en-US-JennyNeural",
      script: "If you use cloud storage, music apps, or design tools, you have encountered the freemium business model—offering a basic tier for zero dollars while charging a monthly fee for advanced features. Why give away a costly product to millions of people who may never pay? Marketing analysts explain two reasons. First, removing upfront price friction lets a product spread rapidly through word of mouth, lowering advertising expenses dramatically. Second, once users store files or build habits inside the free version, upgrading feels low-risk because they already trust the tool. However, the model fails if the free version is either too stingy to hook users or so generous that almost nobody sees a reason to upgrade.",
      questions: [
        { q: "What is one main advantage of offering a free basic tier?", options: ["It removes ongoing server and cloud storage maintenance costs", "Word-of-mouth growth lowers marketing costs", "It guarantees almost every free user upgrades within one month", "It prevents competing startups from copying core app features"], ans: 1, why: "Отсутствие барьера цены ускоряет сарафанное радио и резко снижает расходы на рекламу." },
        { q: "Why do free users often feel comfortable upgrading later?", options: ["They already trust the tool and built habits", "Monthly subscriptions automatically unlock retail laptop discounts", "Free accounts delete all stored personal files after two days", "Technical support teams answer emails only from paid accounts"], ans: 0, why: "Пользователи уже привыкли к сервису, хранят там данные и доверяют ему." },
        { q: "What balancing risk can cause a freemium product to fail?", options: ["Making the free tier too stingy or too generous", "Offering discounted annual billing plans to college students", "Updating the desktop interface more than twice every calendar year", "Permitting offline document access on personal mobile phones"], ans: 0, why: "Если бесплатная версия слишком бедная — не цепляет; если слишком щедрая — никто не платит." }
      ]
    },
    {
      id: "v12-lt13",
      title: "How Ice Cores Reveal Past Climates",
      voice: "en-CA-LiamNeural",
      script: "Deep inside the ice sheets of Greenland and Antarctica, snow falls every winter without ever melting, gradually compressing under its own weight into thick layers of solid ice. When glaciologists drill vertical cylinders called ice cores—some stretching over three kilometers deep—they uncover an unbroken archive reaching back eight hundred thousand years. Tiny air bubbles trapped inside the ice preserve literal samples of ancient atmospheres, allowing labs to measure historical levels of carbon dioxide and methane directly. Meanwhile, subtle shifts in oxygen isotopes inside the frozen water molecules act as a natural thermometer, revealing whether temperatures were warm or glacial when that snow fell.",
      questions: [
        { q: "How do scientists measure ancient greenhouse gas levels from ice cores?", options: ["By analyzing tiny air bubbles sealed in ice", "By weighing dark bands of volcanic ash trapped between layers", "By counting vertical stress cracks formed during summer thaws", "By testing sea-salt crystals blown inland from polar oceans"], ans: 0, why: "Микропузырьки воздуха в слоях льда содержат реальные пробы древней атмосферы." },
        { q: "What tells researchers the temperature when an ancient snow layer fell?", options: ["The exact vertical thickness of each summer pollen stripe", "Oxygen isotope ratios in frozen water", "The subtle color tint of compressed ancient nitrogen bubbles", "The total depth at which loose bedrock fragments first appear"], ans: 1, why: "Соотношение изотопов кислорода в молекулах воды служит природным термометром." },
        { q: "Why do Greenland and Antarctica provide such long climate records?", options: ["Snow builds up for millennia without melting", "Strong polar winds keep northern ice sheets completely dust-free", "Heavy drilling rigs operate much faster on flat coastal glaciers", "Active volcanoes rarely erupt anywhere near polar ice caps"], ans: 0, why: "Снег там накапливается тысячелетиями, не тая, и прессуется в непрерывные слои." }
      ]
    },
    {
      id: "v12-lt14",
      title: "Why Cinema Sound Designers Use Foley",
      voice: "en-US-AriaNeural",
      script: "When you watch an action film or historical drama, almost none of the crisp footsteps, rustling coats, or clinking teacups were captured cleanly on set. Film sets are noisy places filled with generator hum, crew whispers, and camera motors, so microphones focus almost exclusively on clean actors' dialogue. Afterward, specialized sound artists—named Foley artists after Hollywood pioneer Jack Foley—recreate everyday sound effects live in a quiet studio while watching the edited scene. Surprisingly, real objects rarely sound 'real' on a microphone: footsteps on fresh snow are often performed by pressing cornstarch in a leather pouch, while heavy rain may actually be bacon sizzling softly in a pan.",
      questions: [
        { q: "Why aren't footsteps and background props usually kept from the live film set?", options: ["Movie actors always wear silent foam slippers during filming", "Set noise interferes, so mics focus on dialogue", "Wide cinema camera lenses block nearby background audio waves", "Film directors prefer silent footage until final music mixing"], ans: 1, why: "На площадке шумят генераторы и съёмочная группа, поэтому микрофоны пишут чисто диалоги." },
        { q: "What do Foley artists do in the recording studio?", options: ["Compose original orchestral background scores for movie trailers", "Perform everyday sound effects synced to picture", "Remove unwanted regional accents from recorded actors' dialogue", "Digitally restore scratched archival film reels from old vaults"], ans: 1, why: "Они вживую записывают бытовые звуки синхронно с готовым видеорядом." },
        { q: "Why does the speaker mention cornstarch in a leather pouch?", options: ["To show how audio engineers keep delicate studio mics dry", "To show substitutes often sound more real than originals", "To explain why outdoor winter movies cost far more to edit", "To describe a special rain instrument Jack Foley patented"], ans: 1, why: "Крахмал в кожаном мешочке звучит в микрофоне правдоподобнее настоящего снега." }
      ]
    },
    {
      id: "v12-lt15",
      title: "How Public Libraries Evolved Into Community Hubs",
      voice: "en-GB-SoniaNeural",
      script: "Two decades ago, many commentators predicted that smartphones and e-books would render public libraries obsolete. Instead, foot traffic in many modern municipal libraries has held steady or even risen—because libraries quietly reinvented what they offer. Alongside printed books and quiet reading tables, today's branches function as neighborhood civic hubs: they lend laptops and Wi-Fi hotspots to families without home internet, host language-conversation circles for newcomers, and offer free career workshops or digital-design classes. Urban sociologists describe libraries as rare 'third places'—welcoming indoor spaces outside home and work where anyone can spend an afternoon without having to buy a cup of coffee.",
      questions: [
        { q: "What prediction from twenty years ago turned out to be wrong?", options: ["That digital media would make libraries obsolete", "That municipal governments would stop funding local art museums", "That printed daily newspapers would easily outlast public Wi-Fi", "That neighborhood coffee shops would ban remote laptop users"], ans: 0, why: "Предсказание, что смартфоны и электронные книги сделают библиотеки ненужными, не сбылось." },
        { q: "What examples show how modern libraries expanded their services?", options: ["Opening paid gourmet cafés and private short-term hotel rooms", "Lending hotspots and running circles and workshops", "Replacing every printed shelf book with touch-screen tablets", "Charging modest hourly membership fees for quiet reading desks"], ans: 1, why: "Они выдают Wi-Fi роутеры, проводят разговорные клубы и карьерные мастер-классы." },
        { q: "What do sociologists mean by calling libraries a 'third place'?", options: ["They consistently rank third in annual municipal tax budgets", "Free welcoming spaces outside home and work", "They divide visitors cleanly into three separate age brackets", "They physically connect public schools, parks, and rail hubs"], ans: 1, why: "Общественное пространство вне дома и работы, где можно находиться бесплатно, ничего не покупая." }
      ]
    },
    {
      id: "v12-lt16",
      title: "How Salt Marshes Trap Carbon ('Blue Carbon')",
      voice: "en-US-GuyNeural",
      script: "When people talk about storing carbon naturally to slow climate change, towering rainforests usually come to mind first. Yet coastal ecologists emphasize that tidal salt marshes—muddy coastal grasslands flooded twice daily by ocean tides—bury carbon underground at rates several times higher per hectare than typical upland forests. Here is why: in dry forest soils, fallen leaves rot quickly in oxygen-rich air, sending much of their carbon back into the atmosphere. In waterlogged salt-marsh mud, however, oxygen is scarce, so dead grass roots decompose extraordinarily slowly and lock carbon safely away for centuries. Protecting intact marshes from coastal dredging is therefore one of the highest-impact ways to preserve natural carbon sinks.",
      questions: [
        { q: "Why do salt marshes store more carbon per hectare underground than dry forests?", options: ["Coastal marsh grasses grow much taller than tropical canopy trees", "Low-oxygen mud slows decay and traps carbon", "Cold daily ocean tides freeze marsh roots solid every winter", "Salty seawater chemically converts carbon dioxide into white sand"], ans: 1, why: "В заболоченном иле мало кислорода, поэтому корни разлагаются крайне медленно и запирают углерод на века." },
        { q: "What happens to most fallen leaves on a dry forest floor?", options: ["Seasonal storm runoff washes them straight into coastal bays", "Oxygen-rich air speeds decay and releases carbon", "Deep woodland roots pull intact fallen leaves back underground", "Frequent summer wildfires convert every leaf layer into charcoal"], ans: 1, why: "При доступе кислорода листва быстро перегнивает и возвращает углерод в атмосферу." },
        { q: "What threat to salt marshes does the speaker highlight at the end?", options: ["Coastal dredging", "Commercial overfishing of marsh crabs", "Acidic seasonal mountain rainfall", "Heavy autumn shorebird migration"], ans: 0, why: "В финале подчёркивается необходимость защитить болота от береговых дноуглубительных работ (dredging)." }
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
        { q: "Why is West Commons closing early on Friday?", options: ["Aging kitchen water pipes are being completely replaced", "Staff have mandatory safety training", "Electrical power will be shut off across the entire wing", "A visiting alumni banquet reserved the whole dining hall"], ans: 1, why: "Обязательный инструктаж персонала по технике безопасности на кухне." },
        { q: "Where can students get a hot dinner at 7:30 p.m. Friday?", options: ["At East Bistro", "At West Commons dining room", "In the Student Union basement lounge", "Only by ordering off-campus delivery"], ans: 0, why: "East Bistro продлевает работу до 21:30." }
      ]
    },
    {
      id: "v12-la2",
      title: "Campus Shuttle Reroute During Marathon",
      voice: "en-GB-SoniaNeural",
      script: "Good morning, riders. Because the City Half-Marathon closes River Road this Sunday from 7:00 a.m. to 1:00 p.m., the Express Bus to Downtown Station will depart from Gate C instead of the Main Arch. Buses will still run every twenty minutes, though trips may take ten minutes longer due to detour traffic. Normal departure from the Main Arch resumes at 1:30 p.m.",
      questions: [
        { q: "Where will the Downtown Express depart on Sunday morning?", options: ["From the Main Arch bus shelter", "From Gate C", "From the River Road pedestrian bridge", "From Downtown Central Train Station"], ans: 1, why: "Отправление временно перенесено на Gate C." },
        { q: "How will the marathon affect Sunday morning bus trips?", options: ["All downtown express service is canceled until 1:30 p.m.", "Trips may take ten minutes longer", "Campus shuttles depart only once every sixty minutes", "Riders must purchase special weekend detour passes"], ans: 1, why: "Из-за объезда дорога может занять на 10 минут дольше." }
      ]
    },
    {
      id: "v12-la3",
      title: "Gym Locker Clean-Out Notice",
      voice: "en-US-GuyNeural",
      script: "Attention Fitness Center members. All rented semester lockers must be emptied and padlocks removed by 6:00 p.m. this Sunday, December 13, ahead of winter sanitization. Any locks remaining Monday morning will be cut, and unclaimed items will be held at the Equipment Desk for fourteen days before being donated. Day-use lockers on the upper level remain available all week.",
      questions: [
        { q: "What will staff do with locks still on semester lockers Monday morning?", options: ["Automatically renew the locker rental for winter break", "Cut them and store items at the desk", "Move every locked bag directly into upper-level lockers", "Email owners giving them seven extra days to return"], ans: 1, why: "Замки срежут, а вещи будут хранить 14 дней на Equipment Desk." },
        { q: "Which lockers can students still use next week?", options: ["Rented basement semester lockers", "Upper-level day-use lockers", "Reserved varsity poolside team lockers", "None until winter classes begin"], ans: 1, why: "Дневные шкафчики на верхнем уровне остаются открыты." }
      ]
    },
    {
      id: "v12-la4",
      title: "Guest Author Talk Relocated",
      voice: "en-CA-LiamNeural",
      script: "A quick update for tonight's lecture by journalist Marcus Reed. Because more than three hundred students registered—far exceeding the seats in Humanities 105—the talk has been moved to the Main Auditorium across the quad. Start time stays 7:00 p.m., and doors open at 6:30. Books will be signed in the auditorium lobby right after the Q&A.",
      questions: [
        { q: "Why was tonight's lecture moved to the Main Auditorium?", options: ["The main classroom projector broke inside Humanities 105", "Too many students registered for Room 105", "Journalist Marcus Reed requested a larger stage microphone", "An evening seminar class booked Humanities 105 earlier"], ans: 1, why: "Зарегистрировалось более 300 человек — слишком много для Humanities 105." },
        { q: "When do doors open at the Main Auditorium?", options: ["At 6:00 p.m.", "At 6:30 p.m.", "At 7:00 p.m.", "Right after the lobby signing"], ans: 1, why: "Двери открываются в 18:30, начало в 19:00." }
      ]
    },
    {
      id: "v12-la5",
      title: "Student Health Center Flu Shot Clinic",
      voice: "en-AU-NatashaNeural",
      script: "The Student Health Center is hosting a walk-in flu vaccine clinic this Tuesday and Wednesday from 10:00 a.m. to 4:00 p.m. in the Student Union Ballroom. No appointment is required, and vaccines are free for all enrolled students—just bring your student ID card and wear a short-sleeved shirt. Students needing other prescriptions should still visit the main Health Center building.",
      questions: [
        { q: "What do students need to bring to the ballroom clinic?", options: ["A printed online appointment confirmation", "Their student ID card", "A ten-dollar campus clinic fee voucher", "A signed doctor's prescription request"], ans: 1, why: "Запись не нужна — достаточно студенческого ID." },
        { q: "Where should a student go to pick up a regular prescription?", options: ["To the Student Union Ballroom clinic", "To the main Health Center building", "To the central campus bookstore counter", "Only to the evening drop-in desk"], ans: 1, why: "За рецептами нужно идти в основное здание Health Center." }
      ]
    },
    {
      id: "v12-la6",
      title: "Computer Lab Software Maintenance",
      voice: "en-US-ChristopherNeural",
      script: "Please note that all desktop workstations in Science Hall Lab 302 will restart automatically tonight at 11:00 p.m. for a scheduled operating-system update. Any unsaved files left open will be lost, so please back up your work to cloud storage or a flash drive before 10:45 p.m. The lab will reopen as usual at 7:30 a.m. tomorrow; meanwhile, the 24-hour computers in the Main Library remain unaffected.",
      questions: [
        { q: "What should students in Lab 302 do before 10:45 p.m.?", options: ["Switch off all overhead laboratory ceiling lights before leaving", "Back up work to cloud or flash drive", "Send any pending print jobs to the central library desk", "Submit an online maintenance ticket to campus IT staff"], ans: 1, why: "В 23:00 компьютеры перезагрузятся и несохранённые файлы пропадут." },
        { q: "Where can students use computers after 11:00 p.m. tonight?", options: ["Inside Science Hall Lab 302 after midnight", "At the Main Library 24-hour stations", "In the Humanities third-floor seminar rooms", "Nowhere on campus until seven-thirty tomorrow"], ans: 1, why: "Круглосуточные компьютеры в главной библиотеке не затронуты." }
      ]
    },
    {
      id: "v12-la7",
      title: "Library Silent Floor Policy Reminder",
      voice: "en-GB-RyanNeural",
      script: "Friendly reminder to everyone studying in the Main Library during midterms: the fourth floor is designated strictly for silent individual work. Phone calls, video meetings, and group discussions are not permitted on floor four, even with headphones. If you need to collaborate or join an online call, please head down to the second-floor group zone or reserve a glass study booth on the first floor.",
      questions: [
        { q: "What is prohibited on the fourth floor of the library?", options: ["Running personal laptops silently on internal battery power", "Calls, video meetings, and group talk", "Bringing tightly sealed reusable water bottles to desks", "Studying alone for midterm exams after nine in the evening"], ans: 1, why: "Четвёртый этаж строго для тихой индивидуальной работы — никаких звонков и обсуждений." },
        { q: "Where should students go to join an online video meeting?", options: ["To the quiet fourth-floor corner study tables", "Second floor or first-floor glass booth", "Outside the front library courtyard entrance only", "To the historical archive reading room upstairs"], ans: 1, why: "На 2-й этаж (групповая зона) или в стеклянную кабинку на 1-м этаже." }
      ]
    },
    {
      id: "v12-la8",
      title: "Botanical Greenhouse Winter Hours",
      voice: "en-US-AriaNeural",
      script: "Starting November 1, the Campus Botanical Greenhouse switches to winter hours: Tuesday through Sunday from 10:00 a.m. to 4:00 p.m., closed Mondays for plant care. Free guided tours depart Saturdays at 11:00 a.m. and 2:00 p.m. Please remember that flash photography and backpacks larger than a handbag must be left in the free entrance lockers to protect delicate orchids along the narrow paths.",
      questions: [
        { q: "Why is the greenhouse closed on Mondays?", options: ["Guided tours are reserved exclusively for local elementary schools", "Staff perform plant care", "Underground steam heating pipes undergo weekly mechanical repairs", "The free entrance storage lockers are being freshly repainted"], ans: 1, why: "По понедельникам закрыто на уход за растениями (plant care)." },
        { q: "Why must large backpacks be stored in entrance lockers?", options: ["To speed up digital ticket scanning at the garden turnstile", "To protect delicate orchids on narrow paths", "Because entrance lockers are mandatory for all winter jackets", "To keep visitors from carrying bottled water inside the dome"], ans: 1, why: "Чтобы не задеть хрупкие орхидеи на узких дорожках." }
      ]
    },
    {
      id: "v12-la9",
      title: "Student Art Exhibition Submissions",
      voice: "en-US-JennyNeural",
      script: "Calling all student photographers, painters, and sculptors! Submissions for the Spring Campus Art Show are now open through Friday, March 12 at 5:00 p.m. Each student may submit up to two pieces online—do not drop off physical artwork yet. Selected artists will be notified by March 19 and asked to deliver framed works to the Gallery Annex on March 24.",
      questions: [
        { q: "How should students submit artwork by March 12?", options: ["Bring framed pieces to the Gallery Annex", "Upload up to two pieces online", "Email Prof. Morales for an interview", "Mail prints to the Student Union"], ans: 1, why: "Подача онлайн (до 2 работ), физически работы пока приносить не нужно." },
        { q: "When do selected artists bring physical works to the gallery?", options: ["On March 12", "On March 19", "On March 24", "At the opening ceremony"], ans: 2, why: "Отобранные работы нужно принести в Gallery Annex 24 марта." }
      ]
    },
    {
      id: "v12-la10",
      title: "Campus Parking Lot Closure",
      voice: "en-CA-LiamNeural",
      script: "Important parking alert for Thursday, April 8. Lot B behind the Athletics Arena will be closed from 6:00 a.m. to 4:00 p.m. to accommodate visiting teams for the regional track meet. Students holding Lot B permits may park in the West Garage at no extra charge all day Thursday. Any cars left in Lot B after 6:00 a.m. risk being towed at the owner's expense.",
      questions: [
        { q: "Why is Lot B closed on Thursday?", options: ["Snow plows are clearing the lot", "Visiting track teams need the space", "New lighting poles are being installed", "Permit fees are changing"], ans: 1, why: "Парковку отдали под автобусы и команды региональных соревнований по лёгкой атлетике." },
        { q: "Where may Lot B permit holders park for free on Thursday?", options: ["Along Oak Street", "In the West Garage", "In front of the Main Library", "Only off campus"], ans: 1, why: "Владельцы пропусков Lot B могут бесплатно встать в West Garage." }
      ]
    },
    {
      id: "v12-la11",
      title: "Bookstore Extended Finals Return Window",
      voice: "en-GB-SoniaNeural",
      script: "Good news for students with rented textbooks: because two final exams were postponed due to snow, the Campus Bookstore has extended the rental return deadline from Friday, December 18 to Monday, December 21 at 5:00 p.m. If you have already left town, you can print a prepaid shipping label from your bookstore account—packages postmarked by December 21 incur zero late fees.",
      questions: [
        { q: "Why was the textbook return deadline moved to December 21?", options: ["The bookstore computer system crashed", "Two final exams were delayed by snow", "Shipping labels ran out on Friday", "Students petitioned for winter extensions"], ans: 1, why: "Два итоговых экзамена перенесли из-за снегопада." },
        { q: "What can students who already traveled home do?", options: ["Ask a friend to pay a $5 holding fee", "Mail books using a prepaid label by Dec 21", "Keep the books until Spring orientation", "Scan the cover barcode in the app"], ans: 1, why: "Распечатать предоплаченный ярлык и отправить почтой со штемпелем до 21 декабря." }
      ]
    },
    {
      id: "v12-la12",
      title: "Language Exchange Coffee Hour",
      voice: "en-AU-NatashaNeural",
      script: "Want to practice speaking Spanish, French, Japanese, or English in a relaxed setting? Join the International Center's Language Coffee Hour every Wednesday from 4:00 to 5:30 p.m. in the Atrium Lounge. Tables are labeled by language and open to all skill levels, from total beginners to fluent speakers. Free coffee and tea are served—just bring your own reusable mug if you have one.",
      questions: [
        { q: "Who is allowed to join the Language Coffee Hour?", options: ["Only advanced language majors", "Speakers of all levels, including beginners", "International exchange students exclusively", "Students who register a week ahead"], ans: 1, why: "Открыто для всех уровней — от новичков до свободно говорящих." },
        { q: "What are attendees encouraged to bring?", options: ["A bilingual textbook", "Their own reusable mug", "Three dollars for pastries", "A printed grammar sheet"], ans: 1, why: "Кофе и чай бесплатны, просят по возможности принести свою кружку." }
      ]
    },
    {
      id: "v12-la13",
      title: "Science Museum Free Student Night",
      voice: "en-US-GuyNeural",
      script: "This Thursday evening, the City Science Museum is hosting its monthly Free Student Night from 5:00 to 9:00 p.m. General exhibits are free with any university ID, and the new Planetarium Dome show costs just three dollars instead of the usual twelve. Tickets for the 7:00 p.m. planetarium show often sell out early, so stop by the ticket counter as soon as you arrive.",
      questions: [
        { q: "What costs three dollars during Free Student Night?", options: ["General museum admission", "The Planetarium Dome show", "Underground garage parking", "Guided audio headsets"], ans: 1, why: "Основные залы бесплатны, а шоу в планетарии стоит $3 вместо $12." },
        { q: "What does the speaker advise for the 7:00 p.m. planetarium show?", options: ["Buy tickets online a week ahead", "Pick up tickets right upon arrival", "Arrive at 6:55 p.m. at the dome door", "Bring a printed museum coupon"], ans: 1, why: "Билеты быстро кончаются — лучше сразу взять на кассе при входе." }
      ]
    },
    {
      id: "v12-la14",
      title: "Campus Mailroom Holiday Hours",
      voice: "en-US-ChristopherNeural",
      script: "Attention all residence hall students. Next week before winter break, the Campus Mailroom will extend pickup hours until 7:00 p.m. Monday through Thursday to help clear holiday package deliveries. Please wait for the 'Ready for Pickup' email rather than tracking alerts from delivery carriers, since staff need a few hours to log incoming boxes. Unclaimed packages will be stored safely until dorms reopen on January 10.",
      questions: [
        { q: "When should students go to the mailroom to pick up a box?", options: ["As soon as the carrier app says delivered", "After receiving the mailroom's Ready email", "Only between 5:00 and 7:00 p.m.", "Before Monday morning"], ans: 1, why: "Нужно дождаться письма 'Ready for Pickup' от почтового отделения, а не трекера курьера." },
        { q: "What happens to packages not picked up before break?", options: ["They are returned to the sender immediately", "They are stored safely until January 10", "They are moved to the Student Union desk", "A daily storage fee is charged"], ans: 1, why: "Незабранные посылки безопасно хранят до открытия общежитий 10 января." }
      ]
    },
    {
      id: "v12-la15",
      title: "Outdoor Movie Night Moved Indoors",
      voice: "en-US-AriaNeural",
      script: "Quick weather update for tonight's Campus Cinema screening! Because evening temperatures are forecast to drop near freezing with gusty wind, tonight's 8:00 p.m. movie has moved from the South Lawn into the Student Center Theater. Admission stays free, popcorn is still provided, and folding blankets are no longer needed—though please remember no glass containers inside the theater.",
      questions: [
        { q: "Why was the movie screening moved indoors?", options: ["The lawn projector broke", "Forecast freezing temperatures and gusty wind", "A concert booked the South Lawn", "Too few students signed up"], ans: 1, why: "Ожидается похолодание до нуля и порывистый ветер." },
        { q: "What item is prohibited inside the Student Center Theater?", options: ["Popcorn bags", "Glass containers", "Student backpacks", "Winter jackets"], ans: 1, why: "В кинозал нельзя приносить стеклянную тару (no glass containers)." }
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
        { q: "Why was the student worried about the overdue notice?", options: ["He accidentally left the textbook on a city bus yesterday", "It could block his spring class registration", "He needed to check out the same history volume for a paper", "His campus library card had expired before midterms began"], ans: 1, why: "В письме говорилось о блокировке регистрации на весенние курсы." },
        { q: "Where did the librarian find the book?", options: ["Inside a backpack left near his residence hall lounge", "On the library reshelving shelf", "Behind the main campus bookstore checkout counter", "Under a table in the second-floor quiet reading room"], ans: 1, why: "Книга уже лежала на полке для расстановки (reshelving shelf)." }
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
        { q: "Why does the student want to leave the Thursday lab?", options: ["She finds the weekly chemistry lab quizzes overly difficult", "Her campus job shifted to Thursdays", "The Tuesday section includes her regular study group partner", "She recently added a conflicting calculus lecture on Thursday"], ans: 1, why: "Смены на её кампусной подработке перенесли на четверг." },
        { q: "What must the student do next to finalize the switch?", options: ["Wait on the online waitlist until a Tuesday lab seat opens", "Email the secretary and copy Prof. Patel", "Ask her campus job supervisor for Friday afternoon hours", "Submit a signed paper transfer form at the registrar desk"], ans: 1, why: "Написать секретарю кафедры с копией профессору до пятничного теста." }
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
        { q: "Why hasn't the student's poster been printed yet?", options: ["The large-format color plotter ran out of paper earlier today", "The uploaded chart resolution was too low", "He forgot to pay the showcase printing fee at checkout", "His uploaded PDF file arrived past the four o'clock cutoff"], ans: 1, why: "График был в низком разрешении и распечатался бы размыто." },
        { q: "What does the staff member offer to do once he sends the new PDF?", options: ["Deliver the rolled poster directly to his residence hall tonight", "Move it to the front of the queue", "Redraw the blurry chart axis labels in her design program", "Keep the campus print shop open late until eight o'clock"], ans: 1, why: "Она поставит его заказ в начало очереди, если пришлёт файл до 16:00." }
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
        { q: "Why did the student return her coffee?", options: ["It arrived lukewarm after sitting on the pickup counter too long", "It used whole milk instead of oat milk", "She had ordered an iced green tea instead of espresso", "The paper lid leaked coffee onto her lunch wrap bag"], ans: 1, why: "Ей налили обычное молоко вместо овсяного, а у неё непереносимость лактозы." },
        { q: "What does the barista offer in addition to remaking the latte?", options: ["A full refund credited directly back to her campus meal card", "Grilling the wrap and a free cookie", "A complimentary voucher for tomorrow morning's breakfast", "Upgrading her next espresso drink to the largest cup size"], ans: 1, why: "Он предлагает подогреть ролл на гриле и даёт бесплатное печенье." }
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
        { q: "Why do the students postpone tonight's rehearsal?", options: ["Study Room 3 in the library closes early on weeknights", "Sam has orchestra rehearsal until eight", "Maya still needs to finish writing her conclusion slides", "Their geography professor moved the presentation to next week"], ans: 1, why: "У Сэма репетиция оркестра до восьми вечера." },
        { q: "What do they plan to change about the slide deck?", options: ["Insert two short documentary clips from recent coastal storms", "Trim background graphs to fit the limit", "Split the joint presentation across two separate seminar days", "Remove the entire coastal erosion case study from the deck"], ans: 1, why: "Сократить вводные графики, чтобы уложиться в 10-минутный лимит." }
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
        { q: "What is an advantage of freezing the gym membership rather than canceling?", options: ["Members receive two complimentary guest passes for September", "No fee is charged to restart in September", "Monthly billing pauses automatically whenever a student skips", "She retains unlimited indoor pool access throughout summer"], ans: 1, why: "При заморозке нет комиссии за возобновление абонемента в сентябре." },
        { q: "When will the student set the freeze to begin?", options: ["Immediately this afternoon at the front reception desk", "Saturday, after her last Friday swim", "On the first Monday morning of the upcoming calendar month", "Only after she confirms her arrival home by campus email"], ans: 1, why: "Она хочет поплавать до пятницы, поэтому поставит старт заморозки на субботу." }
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
        { q: "Why does the clerk suggest checking the Security Desk first?", options: ["Both card printers at the student services desk are broken", "Found café cards go there, saving $15", "Campus security must approve every replacement photo first", "The Administration Building closes early every Friday at noon"], ans: 1, why: "Карточки из кафе передают туда — если найдётся, не придётся платить $15 за перевыпуск." },
        { q: "What will the student do if Security doesn't have his card?", options: ["Wait until Monday morning to request a free replacement pass", "Return before four to print a new card", "Borrow a temporary paper dining pass from his residence desk", "Submit an online replacement request through the housing portal"], ans: 1, why: "Вернуться до 16:00, чтобы ему за 5 минут напечатали новую карту." }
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
        { q: "Why does the student hesitate about taking Urban Architecture?", options: ["She dislikes walking outdoors downtown during chilly winter rain", "Its heavy project clashes with two lab courses", "It requires an introductory studio art prerequisite she missed", "The weekly seminar lecture meets at eight o'clock on Mondays"], ans: 1, why: "У неё уже два тяжёлых лабораторных курса, а в Urban Architecture большой проектный чертёж." },
        { q: "What makes Environmental History a better fit for her semester?", options: ["It meets online only once a month for short review quizzes", "Short readings, two essays, no final exam", "It fulfills two separate humanities graduation requirements", "Dr. Alvarez teaches every seminar section personally in spring"], ans: 1, why: "Короткие тексты, обсуждения, два средних эссе и без итогового экзамена." }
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
        { q: "Why will the foam windscreen be useful for the student?", options: ["Her interview is at an outdoor courtyard café", "The journalism studio microphone is missing its tabletop stand", "Downtown buses create loud echoing vibrations inside old halls", "Her reporting class requires waterproof gear for rainy days"], ans: 0, why: "Интервью пройдёт на улице в кафе во дворике, где возможен ветер." },
        { q: "What must the student remember to do before returning the recorder?", options: ["Replace the rechargeable AA batteries with brand-new ones", "Copy her audio files off the memory card", "Reset the digital recorder menu back to factory defaults", "Email a typed interview transcript directly to the loan desk"], ans: 1, why: "Скопировать файлы с карты памяти, потому что при возврате её сразу очищают." }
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
        { q: "Why does the student ask to reschedule Thursday's tutoring?", options: ["He plans to catch an evening train home on Wednesday night", "He has a physics midterm Thursday morning", "The campus Math Lounge closes early every Thursday afternoon", "He already completed all his weekly calculus homework early"], ans: 1, why: "У него в четверг утром промежуточный экзамен по физике." },
        { q: "What does Clara ask him to do before Wednesday at 3:30?", options: ["Watch three recorded calculus lecture videos on the portal", "Try the first five problems and star hard steps", "Reserve a private whiteboard study room on the second floor", "Bring his introductory physics laboratory manual to the lounge"], ans: 1, why: "Попробовать решить первые 5 задач и отметить трудные шаги." }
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
        { q: "Why wasn't the student's radiator fixed on Tuesday?", options: ["The building technician ran out of replacement metal valves", "She was out and left entry permission unchecked", "Ticket 412 was accidentally assigned to the wrong residence hall", "Housing maintenance crews do not schedule visits on Tuesdays"], ans: 1, why: "Её не было в комнате, а галочка разрешения на вход без жильца не стояла." },
        { q: "What will likely fix the loud rattling?", options: ["Replacing the entire cast-iron heater beneath her window", "Bleeding trapped air out of the radiator", "Lowering the main fourth-floor hallway thermostat overnight", "Moving her belongings to a quieter room down the corridor"], ans: 1, why: "Стравить воздух из радиатора — занимает около 5 минут." }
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
        { q: "Why didn't the student discount appear during online checkout?", options: ["His university is no longer listed on the museum partner roster", "Special exhibits need an ID check in person", "Student museum discounts apply exclusively on quiet weekdays", "The online ticketing system suffered a brief technical outage"], ans: 1, why: "На спецвыставки студенческая скидка оформляется только лично на кассе по ID." },
        { q: "What does the staff member suggest for Saturday?", options: ["Visiting the museum during late Sunday evening hours instead", "Arriving before eleven for $8 student tickets", "Paying full price online and requesting a partial cash refund", "Joining a free public docent tour starting at three o'clock"], ans: 1, why: "Прийти до 11 утра — для студентов держат квоту билетов в день визита по $8." }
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
        { q: "What does Liam say about needing prior gardening experience?", options: ["New volunteers must complete a short biology seminar first", "None is needed; newcomers learn on Saturdays", "First-time helpers are allowed only to water indoor seedlings", "Students must register alongside an experienced garden partner"], ans: 1, why: "Опыт не нужен — всему учат прямо на субботних сменах." },
        { q: "What perk do garden volunteers receive after working?", options: ["Extra dining-hall meal points credited every Friday evening", "A bag of fresh greens to take home", "A complimentary pair of waterproof rubber gardening boots", "One optional elective lab credit in urban plant ecology"], ans: 1, why: "Волонтёры забирают домой пакет свежей зелени." }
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
        { q: "Why was the student hesitant about joining the running club?", options: ["He works a library front-desk shift every Tuesday evening", "He worried he wasn't fast enough", "He hadn't bought cushioned outdoor running shoes yet", "The annual club membership fee seemed too expensive for him"], ans: 1, why: "Он переживал, что бегает недостаточно быстро для марафонского темпа." },
        { q: "How does the club accommodate slower or newer runners?", options: ["With a relaxed beginner pace group", "By letting newcomers ride campus bicycles alongside the pack", "By scheduling indoor treadmill workouts during chilly months", "By shortening every Tuesday loop to ten quick minutes"], ans: 0, why: "Клуб делится на три группы по темпу, включая спокойный маршрут 5 км для новичков." }
      ]
    }
  ];

  const NEW_CHOOSE = [
    { id: "v12-lc1", prompt: "Would you mind lowering the volume on your laptop? I'm trying to finish a reading.", options: ["Sorry—I'll plug my headphones in.", "Yes, the main reading room stays open until ten tonight.", "I bought this laptop last autumn at the campus tech store.", "The assigned reading for seminar is three chapters long."], ans: 0, why: "Вежливое согласие на просьбу уменьшить звук." },
    { id: "v12-lc2", prompt: "Do you happen to know where the campus post office moved?", options: ["I mailed a package home from downtown yesterday afternoon.", "It's in the Student Union basement now.", "International postage rates went up slightly this semester.", "Yes, I check my campus email inbox every single morning."], ans: 1, why: "Прямой ответ на вопрос о новом расположении почты." },
    { id: "v12-lc3", prompt: "Are we still meeting at the coffee shop, or should we grab a quiet library room?", options: ["The corner café serves really good iced coffee after noon.", "Let's try the library—it's quieter.", "I accidentally left my student library card at home today.", "Yes, our group study meeting started almost an hour ago."], ans: 1, why: "Чёткий выбор одного из двух предложенных вариантов." },
    { id: "v12-lc4", prompt: "I can't get the classroom projector to detect my tablet.", options: ["Yesterday's guest lecture in this room was very informative.", "Try switching the input to HDMI 2.", "Most tablets weigh considerably less than standard laptops.", "Yes, the white projection screen hangs on the front wall."], ans: 1, why: "Практическая подсказка для решения проблемы с проектором." },
    { id: "v12-lc5", prompt: "Did Professor Lin say the lab report is due Monday or Wednesday?", options: ["She moved it to Wednesday night.", "The chemistry lab is on the third floor beside the stairs.", "Yes, everyone in our section really enjoys her lectures.", "Monday morning is usually my busiest day of the whole week."], ans: 0, why: "Уточнение дедлайна (перенесли на вечер среды)." },
    { id: "v12-lc6", prompt: "Thanks so much for lending me your umbrella yesterday!", options: ["The weather forecast says it might rain again tomorrow afternoon.", "No problem—glad you stayed dry!", "I accidentally left my blue jacket on the morning shuttle bus.", "Those folding umbrellas were half price at the bookstore."], ans: 1, why: "Естественный вежливый ответ на благодарность." },
    { id: "v12-lc7", prompt: "Should I bring cash for the museum cafeteria, or do they take cards?", options: ["The modern landscape paintings upstairs were truly impressive.", "Cards only—they went cashless.", "I usually pack my own sandwich before visiting downtown.", "The museum main entrance opens promptly at ten every morning."], ans: 1, why: "Прямой ответ о способе оплаты (принимают только карты)." },
    { id: "v12-lc8", prompt: "Have you had a chance to look over my draft introduction yet?", options: ["Not yet—I'll send notes tonight.", "Academic essay introductions should stay clear and concise.", "I formatted my entire history paper in double spacing yesterday.", "Yes, the research topic you chose sounds genuinely interesting."], ans: 0, why: "Естественный ответ о статусе проверки черновика." },
    { id: "v12-lc9", prompt: "Is this seat taken, or may I sit here?", options: ["I'm waiting outside the main lobby for my older brother.", "Sorry, my friend just stepped out.", "The main lecture auditorium seems completely full this morning.", "Yes, I already took that introductory course last autumn."], ans: 1, why: "Вежливый ответ, что место занято другом." },
    { id: "v12-lc10", prompt: "How long does it take to walk from the dorms to the swimming pool?", options: ["The indoor campus pool stays open until nine every evening.", "About ten minutes through the park.", "I generally prefer swimming laps early in the morning.", "Yes, swimming is wonderful exercise for building endurance."], ans: 1, why: "Точный ответ о времени ходьбы." },
    { id: "v12-lc11", prompt: "Why is the main walkway near the biology building fenced off?", options: ["Midterm biology exams begin across campus early next week.", "Crews are fixing a water pipe.", "I walked past the south courtyard on my way to class today.", "The temporary safety fence is painted bright neon orange."], ans: 1, why: "Прямое объяснение причины перекрытия дорожки." },
    { id: "v12-lc12", prompt: "Would you rather take the eight a.m. train or sleep in and catch the ten?", options: ["Regional train tickets are usually much cheaper when booked online.", "Let's take the ten and not rush.", "I stayed up past midnight reviewing notes for my seminar.", "The central railway station sits right across the stone bridge."], ans: 1, why: "Ясный выбор из двух предложенных поездов." },
    { id: "v12-lc13", prompt: "Could you show me how to reserve a group study room on the app?", options: ["Sure—tap 'Spaces' and pick a slot.", "The new glass study rooms have large wall-mounted whiteboards.", "I usually concentrate much better when studying alone at home.", "Yes, the campus mobile app released an update last week."], ans: 0, why: "Прямая пошаговая помощь в ответ на просьбу." },
    { id: "v12-lc14", prompt: "Did you remember to turn in the permission slip for Saturday's field trip?", options: ["This Saturday's forecast looks unusually sunny and pleasant.", "Oh no—thanks, I'll drop it off now!", "The chartered campus bus departs promptly from the south lot.", "I went on a very similar geological field trip last autumn."], ans: 1, why: "Естественная реакция на напоминание." },
    { id: "v12-lc15", prompt: "How was the career fair? Was it worth waiting in line?", options: ["Yes—I met three great recruiters.", "The entrance line stretched all the way across the main lobby.", "I spent two hours updating my resume layout last night.", "University career fairs are held twice every academic year."], ans: 0, why: "Прямая оценка мероприятия в ответ на вопрос." }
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
  NEW_TALKS.forEach((it, i) => balanceAns(it.questions, i * 3));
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
