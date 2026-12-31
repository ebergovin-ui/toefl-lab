/* TOEFL_VOCAB.js — мгновенный перевод любого выделенного/нажатого английского слова
   и личный словарь с интервальным повторением (Leitner 0→5: 0/1/3/7/14/30 дней).
   Слова хранятся в localStorage["toefl_lab_v1"].vocab и синхронизируются через TOEFL_SYNC.js. */
window.ETS_VOCAB = (function () {
  "use strict";

  const LAB_KEY = "toefl_lab_v1";
  const CACHE_KEY = "toefl_tr_cache_v1";
  const INTERVALS_DAYS = [0, 1, 2, 4, 7, 7];
  // Полная прогрессия DuoCards (фаза обучения) + SM-2 с недельным защитным потолком (по умолчанию 7 дней)
  const SRS_LEARNING_MIN = [1.5, 30, 720, 2880]; // 90с → 30м → 12ч → 2д
  const EF_DEFAULT = 2.5;
  const EF_MIN = 1.3;
  const EF_MAX = 3.0;
  const DEFAULT_MAX_IVL_DAYS = 7; // раз в неделю, чтобы слова не забывались до экзамена
  const DEFAULT_CARD_DIR = "both"; // both (EN⇄RU) | en2ru | ru2en

  /* Встроенный базовый словарь (работает мгновенно и офлайн в метро + служит для дистракторов в квизе) */
  const BUILTIN = {
    "rehearsal": { ru: "репетиция", pos: "noun" },
    "audition": { ru: "прослушивание", pos: "noun" },
    "submission": { ru: "подача, отправленная работа", pos: "noun" },
    "submit": { ru: "отправлять, подавать (заявку/работу)", pos: "verb" },
    "workbench": { ru: "верстак, рабочий стол", pos: "noun" },
    "freshman": { ru: "первокурсник", pos: "noun" },
    "ran over": { ru: "затянулось дольше расписания", pos: "phrase" },
    "power supply": { ru: "блок питания", pos: "noun" },
    "tripped": { ru: "сработал (автомат), выбило", pos: "verb" },
    "wrapping up": { ru: "заканчивать, сворачиваться", pos: "phrase" },
    "calibrated": { ru: "откалиброванный", pos: "adj" },
    "spare": { ru: "запасной, свободный", pos: "adj" },
    "cabinet": { ru: "шкаф, шкафчик", pos: "noun" },
    "huge": { ru: "огромный, очень кстати", pos: "adj" },
    "almond": { ru: "миндальный", pos: "adj" },
    "pastry": { ru: "выпечка", pos: "noun" },
    "pastries": { ru: "выпечка, слойки", pos: "noun" },
    "tray": { ru: "поднос, противень", pos: "noun" },
    "oven": { ru: "духовка, печь", pos: "noun" },
    "swap": { ru: "обменять, заменить", pos: "verb" },
    "inquire": { ru: "уточнять, запрашивать", pos: "verb" },
    "upcoming": { ru: "предстоящий, ближайший", pos: "adj" },
    "confirm": { ru: "подтверждать", pos: "verb" },
    "whether": { ru: "ли (в косвенном вопросе)", pos: "conj" },
    "available": { ru: "доступный, свободный", pos: "adj" },
    "appreciate": { ru: "ценить, быть признательным", pos: "verb" },
    "convenience": { ru: "удобство", pos: "noun" },
    "compelling": { ru: "убедительный", pos: "adj" },
    "perspective": { ru: "точка зрения, взгляд", pos: "noun" },
    "overlooks": { ru: "упускает из виду", pos: "verb" },
    "overlook": { ru: "упускать из виду", pos: "verb" },
    "sharply": { ru: "резко, заметно", pos: "adv" },
    "approach": { ru: "подход, метод", pos: "noun" },
    "primarily": { ru: "главным образом, в первую очередь", pos: "adv" },
    "cramming": { ru: "зубрёжка в последнюю ночь", pos: "noun" },
    "vanished": { ru: "исчезло", pos: "verb" },
    "spacing": { ru: "интервальный, распределённый", pos: "noun" },
    "retrieve": { ru: "извлекать (из памяти)", pos: "verb" },
    "retrieval": { ru: "извлечение (из памяти)", pos: "noun" },
    "strengthens": { ru: "укрепляет, усиливает", pos: "verb" },
    "pathway": { ru: "путь, связь (нейронная)", pos: "noun" },
    "outperform": { ru: "превосходить по результату", pos: "verb" },
    "consistently": { ru: "стабильно, последовательно", pos: "adv" },
    "especially": { ru: "особенно", pos: "adv" },
    "international": { ru: "международный", pos: "adj" },
    "participating": { ru: "участвовать", pos: "verb" },
    "participate": { ru: "участвовать", pos: "verb" },
    "campus": { ru: "кампус, студенческий городок", pos: "noun" },
    "casual": { ru: "неформальный, свободный", pos: "adj" },
    "believe": { ru: "верить, считать, полагать", pos: "verb" },
    "forward": { ru: "вперёд (look forward — ждать с нетерпением)", pos: "adv" },
    "overall": { ru: "в целом, в общем", pos: "adv" },
    "unfortunately": { ru: "к сожалению", pos: "adv" },
    "however": { ru: "однако, тем не менее", pos: "adv" },
    "therefore": { ru: "поэтому, следовательно", pos: "adv" },
    "furthermore": { ru: "более того, к тому же", pos: "adv" },
    "moreover": { ru: "более того", pos: "adv" },
    "whereas": { ru: "тогда как, в то время как", pos: "conj" },
    "although": { ru: "хотя, несмотря на то что", pos: "conj" },
    "despite": { ru: "несмотря на", pos: "prep" },
    "deadline": { ru: "крайний срок", pos: "noun" },
    "extension": { ru: "продление (срока)", pos: "noun" },
    "refund": { ru: "возврат денег", pos: "noun" },
    "receipt": { ru: "чек, квитанция", pos: "noun" },
    "schedule": { ru: "расписание, график", pos: "noun" },
    "reschedule": { ru: "перенести (по времени)", pos: "verb" },
    "equipment": { ru: "оборудование", pos: "noun" },
    "maintenance": { ru: "обслуживание, ремонт", pos: "noun" },
    "fee": { ru: "взнос, плата", pos: "noun" },
    "discount": { ru: "скидка", pos: "noun" },
    "requirements": { ru: "требования", pos: "noun" },
    "require": { ru: "требовать", pos: "verb" },
    "allowed": { ru: "разрешено, допустимо", pos: "adj" },
    "eligible": { ru: "имеющий право, подходящий", pos: "adj" },
    "mandatory": { ru: "обязательный", pos: "adj" },
    "optional": { ru: "необязательный, по выбору", pos: "adj" },
    "temporary": { ru: "временный", pos: "adj" },
    "permanent": { ru: "постоянный", pos: "adj" },
    "evidence": { ru: "доказательства, данные", pos: "noun" },
    "assumption": { ru: "предположение", pos: "noun" },
    "drawback": { ru: "недостаток, минус", pos: "noun" },
    "impervious": { ru: "непроницаемый (для воды/влаги)", pos: "adj" },
    "rather": { ru: "скорее, вернее (НЕ ration!)", pos: "adv" },
    "overwhelm": { ru: "переполнять, захлёстывать, перегружать", pos: "verb" },
    "severe": { ru: "сильный, суровый, серьёзный", pos: "adj" },
    "layer": { ru: "слой, пласт (НЕ layout!)", pos: "noun" },
    "aquifer": { ru: "водоносный слой, подземный резервуар", pos: "noun" },
    "downward": { ru: "вниз, направленный вниз (НЕ downtown!)", pos: "adv" },
    "trapped": { ru: "запертый, в ловушке", pos: "adj" },
    "extract": { ru: "извлекать, добывать", pos: "verb" },
    "aesthetician": { ru: "специалист по эстетике, искусствовед", pos: "noun" },
    "possess": { ru: "обладать, владеть", pos: "verb" },
    "theory": { ru: "теория", pos: "noun" },
    "achieve": { ru: "достигать, добиваться", pos: "verb" },
    "established": { ru: "устоявшийся, установленный", pos: "adj" },
    "context": { ru: "контекст, обстановка (НЕ contact!)", pos: "noun" },
    "culturally": { ru: "культурно, в культурном отношении", pos: "adv" },
    "promptly": { ru: "быстро, незамедлительно (= quickly, НЕ completely!)", pos: "adv" },
    "internship": { ru: "стажировка (in-ter-N-ship!)", pos: "noun" },
    "firm": { ru: "фирма, компания (НЕ farm!)", pos: "noun" },
    "effectively": { ru: "эффективно (НИКОГДА не affectionately!)", pos: "adv" },
    "prior registration": { ru: "предварительная регистрация", pos: "phrase" },
    "towel": { ru: "полотенце (/ˈtaʊəl/, НЕ owl!)", pos: "noun" },
    "hallway": { ru: "коридор, холл", pos: "noun" },
    "wipe down": { ru: "протирать (поверхность/тренажёр)", pos: "verb" },
    "associate": { ru: "сотрудник, специалист (на стойке)", pos: "noun" },
    "perimeter": { ru: "периметр, внешняя граница", pos: "noun" },
    "liability": { ru: "юридическая ответственность", pos: "noun" },
    "carry forward": { ru: "переносить (остаток на след. период)", pos: "verb" },
    "run ideas past": { ru: "обсудить идеи с кем-то", pos: "phrase" },
    "celestial body": { ru: "небесное тело (планета, астероид)", pos: "noun" },
    "benefit": { ru: "преимущество, польза", pos: "noun" },
    "significant": { ru: "значительный, существенный", pos: "adj" },
    "crucial": { ru: "решающий, критически важный", pos: "adj" },
    "reliable": { ru: "надёжный", pos: "adj" },
    "efficient": { ru: "эффективный", pos: "adj" },
    "sufficient": { ru: "достаточный", pos: "adj" },
    "concerning": { ru: "касательно, относительно", pos: "prep" },
    "regarding": { ru: "относительно, по поводу", pos: "prep" },
    "clarify": { ru: "уточнить, прояснить", pos: "verb" },
    "estimate": { ru: "оценка; оценивать", pos: "verb" },
    "maintain": { ru: "поддерживать, сохранять", pos: "verb" },
    "reduce": { ru: "снижать, уменьшать", pos: "verb" },
    "increase": { ru: "увеличивать, повышать", pos: "verb" },
    "occur": { ru: "происходить, случаться", pos: "verb" },
    "prevent": { ru: "предотвращать", pos: "verb" },
    "encourage": { ru: "поощрять, побуждать", pos: "verb" },
    "provide": { ru: "предоставлять, обеспечивать", pos: "verb" },
    "announce": { ru: "объявлять, сообщать", pos: "verb" },
    "attend": { ru: "посещать, присутствовать", pos: "verb" },
    "delay": { ru: "задержка; задерживать", pos: "noun" },
    "issue": { ru: "проблема; выпуск (журнала)", pos: "noun" },
    "certain": { ru: "уверенный; определённый", pos: "adj" },
    "uncertain": { ru: "неуверенный", pos: "adj" },
    "ubiquitous": { ru: "повсеместный, вездесущий", pos: "adj" },
    "ambiguous": { ru: "двусмысленный, неясный", pos: "adj" },
    "plausible": { ru: "правдоподобный, вероятный", pos: "adj" },
    "mitigate": { ru: "смягчать, ослаблять", pos: "verb" },
    "exacerbate": { ru: "усугублять, обострять", pos: "verb" },
    "resilient": { ru: "устойчивый, живучий", pos: "adj" },
    "unprecedented": { ru: "беспрецедентный, невиданный", pos: "adj" },
    "discrepancy": { ru: "расхождение, несоответствие", pos: "noun" },
    "corroborate": { ru: "подтверждать (фактами)", pos: "verb" },
    "hypothesis": { ru: "гипотеза", pos: "noun" },
    "empirical": { ru: "эмпирический, опытный", pos: "adj" },
    "cognitive": { ru: "когнитивный, познавательный", pos: "adj" },
    "nocturnal": { ru: "ночной (об активности)", pos: "adj" },
    "sediment": { ru: "осадочные породы, осадок", pos: "noun" },
    "erosion": { ru: "эрозия, разрушение", pos: "noun" },
    "deteriorate": { ru: "ухудшаться, разрушаться", pos: "verb" },
    "proliferate": { ru: "быстро распространяться, размножаться", pos: "verb" },
    "indigenous": { ru: "коренной, местный", pos: "adj" },
    "predominant": { ru: "преобладающий", pos: "adj" },
    "susceptible": { ru: "восприимчивый, уязвимый", pos: "adj" },
    "viable": { ru: "жизнеспособный, осуществимый", pos: "adj" },
    "coherent": { ru: "связный, последовательный", pos: "adj" },
    "contemporary": { ru: "современный", pos: "adj" },
    "deplete": { ru: "истощать (ресурсы)", pos: "verb" },
    "diminish": { ru: "уменьшаться, ослабевать", pos: "verb" },
    "fluctuate": { ru: "колебаться, меняться", pos: "verb" },
    "foster": { ru: "способствовать, поощрять", pos: "verb" },
    "hinder": { ru: "препятствовать, мешать", pos: "verb" },
    "implement": { ru: "внедрять, реализовывать", pos: "verb" },
    "incentive": { ru: "стимул, мотивация", pos: "noun" },
    "inevitable": { ru: "неизбежный", pos: "adj" },
    "inherent": { ru: "присущий, неотъемлемый", pos: "adj" },
    "inhibit": { ru: "подавлять, сдерживать", pos: "verb" },
    "intricate": { ru: "сложный, запутанный", pos: "adj" },
    "negligible": { ru: "незначительный, ничтожный", pos: "adj" },
    "obstacle": { ru: "препятствие", pos: "noun" },
    "offset": { ru: "компенсировать, уравновешивать", pos: "verb" },
    "perceive": { ru: "воспринимать", pos: "verb" },
    "persistent": { ru: "устойчивый, настойчивый", pos: "adj" },
    "phenomenon": { ru: "явление, феномен", pos: "noun" },
    "preliminary": { ru: "предварительный", pos: "adj" },
    "prevail": { ru: "преобладать, побеждать", pos: "verb" },
    "prominent": { ru: "выдающийся, заметный", pos: "adj" },
    "redundant": { ru: "избыточный, лишний", pos: "adj" },
    "reinforce": { ru: "укреплять, подкреплять", pos: "verb" },
    "reluctant": { ru: "неохотный, колеблющийся", pos: "adj" },
    "replenish": { ru: "восполнять, пополнять", pos: "verb" },
    "replicate": { ru: "воспроизводить, повторять", pos: "verb" },
    "retain": { ru: "удерживать, сохранять", pos: "verb" },
    "rigorous": { ru: "строгий, тщательный", pos: "adj" },
    "scarce": { ru: "дефицитный, скудный", pos: "adj" },
    "simultaneous": { ru: "одновременный", pos: "adj" },
    "sparse": { ru: "редкий, разбросанный", pos: "adj" },
    "stringent": { ru: "строгий, жёсткий (о правилах)", pos: "adj" },
    "subsequent": { ru: "последующий", pos: "adj" },
    "substantial": { ru: "существенный, значительный", pos: "adj" },
    "subtle": { ru: "тонкий, едва заметный", pos: "adj" },
    "suppress": { ru: "подавлять, сдерживать", pos: "verb" },
    "surplus": { ru: "избыток, излишек", pos: "noun" },
    "sustain": { ru: "поддерживать, выдерживать", pos: "verb" },
    "tentative": { ru: "предварительный, пробный", pos: "adj" },
    "threshold": { ru: "порог, предел", pos: "noun" },
    "trigger": { ru: "вызывать, запускать (реакцию)", pos: "verb" },
    "undermine": { ru: "подрывать, ослаблять", pos: "verb" },
    "utilize": { ru: "использовать, применять", pos: "verb" },
    "versatile": { ru: "универсальный, многосторонний", pos: "adj" },
    "vicinity": { ru: "окрестности, близость", pos: "noun" },
    "volatile": { ru: "нестабильный, изменчивый", pos: "adj" },
    "vulnerable": { ru: "уязвимый", pos: "adj" },
    "widespread": { ru: "широко распространённый", pos: "adj" },
    "nevertheless": { ru: "тем не менее", pos: "adv" },
    "consequently": { ru: "следовательно, в результате", pos: "adv" },
    "infer": { ru: "делать вывод, заключать", pos: "verb" },
    "imply": { ru: "подразумевать, намекать", pos: "verb" },
    "distinguish": { ru: "различать, отличать", pos: "verb" },
    "evaluate": { ru: "оценивать", pos: "verb" },
    "accumulate": { ru: "накапливать", pos: "verb" },
    "allocate": { ru: "распределять, выделять", pos: "verb" },
    "compensate": { ru: "компенсировать", pos: "verb" },
    "constrain": { ru: "ограничивать, сдерживать", pos: "verb" },
    "contradict": { ru: "противоречить", pos: "verb" },
    "derive": { ru: "происходить, извлекать", pos: "verb" },
    "eliminate": { ru: "устранять, исключать", pos: "verb" },
    "facilitate": { ru: "облегчать, способствовать", pos: "verb" },
    "incorporate": { ru: "включать в состав, объединять", pos: "verb" },
    "manipulate": { ru: "манипулировать, управлять", pos: "verb" },
    "prohibit": { ru: "запрещать", pos: "verb" },
    "restrict": { ru: "ограничивать", pos: "verb" },
    "stabilize": { ru: "стабилизировать", pos: "verb" },
  };

  /* 3-уровневый классификатор сложности слов TOEFL (🔴 C1 сложные · 🟡 B2 академические · 🟢 уже в словаре) */
  const COMMON_BASIC = new Set((
    "a about above across act action actually add address after again against age ago agree air all allow almost alone along already also although always am among amount an and animal another answer any anyone anything appear apple area arm around arrive art article artist as ask at attack attention August autumn available avoid away " +
    "back bad bag ball bank bar base basic be bear beat beautiful became because become bed been before began begin behind being believe belong below beside best better between big bill bird bit black block blood blue board boat body book born both bottom box boy break bring brother brought brown build building built bus business busy but buy by " +
    "call came camp campus can cannot car card care careful carry case cat catch cause center central century certain chair chance change chapter character charge check child children choice choose church circle city class clean clear clearly climb clock close closed cloth clothes cloud club coat coffee cold collect college color come common community company compare complete computer concern condition consider continue control cook cool copy corner correct cost could country couple course court cover create cross crowd cry cup current cut " +
    "dad daily dance danger dark data date daughter day dead deal dear death debate December decide decision deep degree delay depend describe design desk detail develop development did die difference different difficult dinner direct direction director discover discuss discussion disease distance do doctor does dog dollar done door double doubt down draw dream dress drink drive drop dry due during " +
    "each ear early earth east easy eat economic economy edge education effect effective effort eight either else email empty end energy enjoy enough enter entire environment equal especially establish even evening event ever every everybody everyone everything evidence exact exactly example except excited exercise exist expect experience explain express extra eye " +
    "face fact factor fail fair fall family famous far farm fast father favor fear February feed feel feeling feet fell felt few field fight figure fill film final finally financial find fine finger finish fire firm first fish five fix flat flight floor flow flower fly focus follow food foot football for force foreign forest forget form formal former forward found four free Friday friend friendly from front fruit full fun function future " +
    "gain game garden gas gate gather general generally get girl give given glad glass global go goal god going gold gone good got government grade grand grant grass great green ground group grow growth guard guess guest guide gun guy " +
    "habit had hair half hall hand handle hang happen happy hard hardly has hat have he head health hear heard heart heat heavy held help her here herself high hill him himself his history hit hold hole holiday home hope horse hospital hot hotel hour house how however huge human hundred hungry hurry hurt husband " +
    "I ice idea ideal identify if ill image imagine immediate immediately impact important impossible improve in include including income increase indeed independent indicate individual industry information inside instead institution interest interesting international internet into introduce island issue it item its itself " +
    "January job join joint journal journey joy judge July jump June just keep kept key kick kid kill kind king kitchen knee knew knife knock know knowledge known " +
    "lab laboratory lack lady lake land language large largely last late later latest laugh law lay lead leader learn least leave led left leg legal less lesson let letter level library lie life lift light like likely limit line link lip list listen little live local location lock long look lose loss lost lot loud love low lower luck lucky lunch " +
    "machine made magazine main mainly major make male man manage manager manner many map March mark market marry mass master match material math matter may maybe May me meal mean meaning meant measure media medical meet meeting member memory mention message metal method middle might mile military milk million mind mine minute mirror miss mistake mix model modern moment Monday money month mood moon more morning most mother motor mountain mouse mouth move movement movie much music must my myself " +
    "name narrow nation national native natural nature near nearly necessary neck need negative neighbor neither network never new news newspaper next nice night nine no nobody noise none nor normal north nose not note nothing notice November now number nurse " +
    "object obvious occasion occur ocean October of off offer office officer official often oh oil ok okay old on once one only onto open operate opinion opportunity opposite or order ordinary organization organize original other otherwise ought our ourselves out outside over own owner " +
    "pack page paid pain paint pair paper parent park part particular particularly partner party pass passage past path patient pattern pay payment peace people per percent perfect perform performance perhaps period person personal phone photo physical pick picture piece place plan plane planet plant plastic plate play player please pleasure plenty plus pocket poem point police policy political poor popular population position positive possible post pot potato pound power practice prepare present president press pressure pretty prevent previous price pride primary prince print private prize probably problem process produce product production professional professor program project promise proper properly property protect prove provide public pull purpose push put " +
    "quality quarter queen question quick quickly quiet quietly quite " +
    "race radio rain raise range rapid rare rarely rate rather reach react reaction read reader ready real reality realize really reason receive recent recently recognize recommend record red reduce refer reflect region regular relate relation relationship relative release relevant relief religion remain remember remove rent repair repeat replace reply report represent request require research reserve resident resource respect respond response responsibility rest restaurant result return reveal review rich ride right ring rise risk river road rock role roll roof room root rough round route row rule run running rush " +
    "sad safe safety said sail sake salad salary sale salt same sample sand sat Saturday save saw say scale scene schedule scheme school science scientific scientist score screen sea search season seat second secret section sector secure see seed seem seen select self sell send senior sense sentence separate September series serious seriously serve service session set settle seven several severe sex shadow shake shall shape share sharp she sheet shelf shell shift shine ship shirt shock shoe shoot shop shore short shortly shot should shoulder shout show shut sick side sight sign signal silence silent silly silver similar simple simply since sing single sir sister sit site situation six size skill skin sky sleep slide slight slightly slip slow slowly small smart smell smile smoke smooth snow so social society soft software soil solar soldier solid solution solve some somebody somehow someone something sometimes somewhat somewhere son song soon sorry sort sound source south southern space spare speak speaker special specific speech speed spend spent spirit split spoke sport spot spread spring square stable staff stage stand standard star start state statement station status stay steady steal steam steel step stick still stock stomach stone stood stop store storm story straight strange stranger strategy street strength stress stretch strike string strong strongly structure struggle student studio study stuff style subject submit success successful such sudden suddenly suffer suggest suggestion suit summer sun Sunday super supply support suppose sure surely surface surprise surround survey survive suspect sweet swim switch symbol system " +
    "table tail take taken talk tall tank tape target task taste tax tea teach teacher team tear technical technique technology telephone television tell temperature ten tend term terrible test text than thank thanks that the their them themselves then theory there therefore these they thick thin thing think third thirteen thirty this those though thought thousand threat three through throughout throw Thursday thus ticket tie tight time tiny tip tired title to today toe together told tomorrow ton tone tongue tonight too took tool tooth top topic total totally touch tough tour toward towards tower town track trade tradition traditional traffic train training transfer transport travel treat treatment tree trend trial trick trip trouble truck true truly trust truth try Tuesday turn twelve twenty twice twin two type typical " +
    "ugly unable uncle under understand union unique unit unite university unless unlike until unusual up upon upper urban us use used useful user usual usually " +
    "vacation valley valuable value variety various vary vast vegetable vehicle version very via victim victory video view village violence violent virtual virus visit visitor visual voice volume vote " +
    "wage wait wake walk wall want war warm warn wash waste watch water wave way we weak wealth wear weather web website wedding Wednesday week weekend weigh weight welcome well went were west western wet what whatever wheel when whenever where whereas wherever whether which while white who whole whom whose why wide widely wife wild will willing win wind window wine wing winner winter wire wise wish with within without witness woman women won wonder wonderful wood wooden word work worker working world worry worse worst worth would wound wrap write writer writing written wrong wrote " +
    "yard yeah year yellow yes yesterday yet you young your yourself youth zero zone"
  ).toLowerCase().split(/\s+/));

  const HARD_C1 = new Set((
    "ubiquitous ambiguous plausible mitigate exacerbate resilient unprecedented discrepancy corroborate paradigm hypothesis synthesis cognitive empirical metabolism symbiotic predator canopy glacier isotope tectonic subterranean luminescence propulsion anomaly deteriorate proliferate scrutinize substantiate ephemeral indigenous obsolete predominant rudimentary susceptible tangible viable arbitrary coherent concise conducive contemporary deplete diminish elaborate emerge enhance fluctuate foster fundamental hinder implement incentive inevitable infer inherent inhibit initiate innovate integral intricate intrinsic marginal mechanism methodology negligible notion nuance obstacle offset optimal paradox perceive persistent phenomenon posture pragmatic precedent preliminary prevail prominent proportion prospect radical rational reconcile redundant refine reinforce reluctant remedy replenish replicate retain reveal rigorous scarce scope sequence simultaneous skeptical sparse spectrum spontaneous stagnant stimulate stringent subsequent substantial subtle supplement suppress surplus sustain tentative threshold trajectory transition trigger trivial undergo underlie undermine uniform utilize valid variable versatile vicinity vigorous volatile vulnerable widespread accumulate allocate compensate constrain contradict derive eliminate facilitate incorporate manipulate prohibit restrict stabilize " +
    "abundant accelerate accommodate accomplish accuracy acquire adaptation adequate adjacent advocate aesthetic affiliate aggregate albeit alleviate alter alternative altitude analogy ancestor anecdote apparatus apparent appendix appreciable apprehend arbitrary archaeology arid articulate ascertain aspire assemble assert assess assimilate assumption astonish attain attribute audible augment authentic autonomous auxiliary avalanche aversion baffle barren behalf beneficial benign bias biodiversity bioluminescence biosphere bizarre bleak bolster botanical boundary brevity brittle catalyst catastrophe cease celestial census chronic chronological circulate cite civic clarity classify climax coalition coincide collaborate collapse collateral colleague collective collide combustion commemorate commerce commodity communal compact comparable compatible compel compelling compile complement compliance component composite comprehensive comprise compulsory conceal concede conceive concentrate conception concise conclude concrete concurrent condemn condense conduct confer confine confirm conflict conform confront confuse congestion congregation conjecture consecutive consensus consequence conservation conservative considerable consist consistent consolidate conspicuous constant constitute constrain construct consult consume consumption contagious contaminate contemplate contend content contest context contiguous continent contingent continual continuous contract contradict contrary contrast contribute controversy convene convenient convention converge converse convert convey convict convince cooperate coordinate cope cordial core corporate correlate correspond corridor corrupt cosmic costly council counsel counterpart countless credible crisis criterion critical critique crucial crude cruise crumble cultivate cumulative curb curiosity currency curriculum curtail cushion custody custom cynical " +
    "debris decade decay deceive decent deception decisive declare decline decompose decorate decrease decree dedicate deduce deem defect defend defer deficiency deficit define definite definitive deflect degrade delegate deliberate delicate delight delineate deliver delusion demise democracy demographic demolish demonstrate denote dense density depart depict deplete deploy deposit depress deprive deputy derive descend descent describe desert deserve designate desirable desolate despair despise despite destination destiny destroy detach detail detain detect deteriorate determine detest devastate deviate device devise devoid devote devout diagnose diagram dialect dialogue dictate differ differentiate diffuse digest digital dignity dilemma diligent dilute dimension diminish dine diplomatic dire discard discern discharge discipline disclose discomfort disconnect discontinue discount discourse discreet discrepancy discrete discriminate disdain disease disguise disgust dish dismal dismiss disorder dispatch disperse displace display dispose dispute disregard disrupt disseminate dissent dissipate dissolve distant distinct distinguish distort distract distress distribute district disturb diverge diverse divert divide divine division divorce doctrine document dogma domain domestic dominant dominate donate doom dormant dose double doubt drastic drawback dread dreary drift drought dubious duration dwell dwindle dynamic"
  ).toLowerCase().split(/\s+/));

  const MID_B2 = new Set((
    "abandon abstract academic access accommodate accompany account accurate achieve acknowledge acquire adapt adequate adjust administration adopt adult advance advantage adventure advertise advise affect afford agency agenda agent aggressive agriculture aid aim aircraft alarm album alcohol alert alien align allege allocate allow ally alter alternative amateur amaze ambition amend amid ample analyze ancestor ancient anger angle anniversary announce annual anonymous anticipate anxiety anxious anyway apart apartment apologize apparent appeal appear appetite applaud apply appoint appreciate approach appropriate approval approve approximate arbitrary architect architecture archive area argue argument arise armed army arrange array arrest arrival arrive arrow article artificial artistic ascend aside aspect assault assert assess asset assign assist associate assume assure astonish athlete atmosphere atom attach attack attain attempt attend attitude attorney attract attribute auction audience audio audit audition author authority authorize auto automatic autumn auxiliary avail available avenue average avoid await awake award aware awareness awkward axis " +
    "background backup badge balance balcony ban band bang banner bare barely bargain bark barrel barrier base basement basic basin basis basket batch bath battery battle bay beach beam bean bear beard beast beat beauty behalf behave behavior behind belief believe bell belong beloved below belt bench bend beneath beneficial benefit beside besides bet betray better between beverage beyond bias bicycle bid bill billion bind biology bird birth birthday biscuit bishop bit bite bitter bizarre blade blame blank blanket blast blaze bleed blend bless blind blink block blond blood bloom blossom blow blue blueprint bluff blunt blur blush board boast boat body boil bold bolt bomb bond bone bonus book boom boost boot border bore born borrow boss both bother bottle bottom bounce bound boundary bow bowl box boy boycott brace bracket brain brake branch brand brass brave breach bread break breakfast breast breath breathe breed breeze brew brick bride bridge brief bright brilliant bring brisk broad broadcast brochure broke bronze brook broom brother brow brown browse bruise brush brutal bubble buck bucket bud budget buffer bug build bulb bulk bull bullet bulletin bully bunch bundle burden bureau bureaucracy burial burn burst bury bus bush business bust busy butcher butter button buy buzz bypass " +
    "cab cabin cabinet cable cafe cage cake calculate calendar calf call calm calorie camel camera camp campaign campus can canal cancel cancer candidate candle candy cane cannon canoe canopy canvas canyon cap capable capacity cape capital capitalism captain caption capture car carbon card care career careful careless cargo carpet carriage carrier carrot carry cart cartoon carve case cash casino cast castle casual casualty cat catalog catastrophe catch category cater cathedral catholic cattle cause caution cautious cave cease ceiling celebrate celebrity cell cellar cement cemetery census cent center central century ceramic cereal ceremony certain certainty certificate certify chain chair chairman chalk challenge chamber champion championship chance chancellor change channel chaos chap chapel chapter character characteristic characterize charge charity charm chart charter chase chat cheap cheat check cheek cheer cheese chef chemical chemistry cheque cherish cherry chest chew chick chicken chief child childhood chill chimney chin china chip choir choke choose chop chord chorus chosen chronic chunk church cigar cigarette cinema circle circuit circular circulate circumstance circus cite citizen citizenship city civic civil civilian civilization claim clamp clan clap clarify clarity clash clasp class classic classical classification classify classroom clause claw clay clean clear clearance clerk clever click client cliff climate climb cling clinic clinical clip clock clockwise clog clone close closet cloth clothe clothing cloud cloudy club clue clump clumsy cluster clutch coach coal coalition coast coat cocktail code coefficient coffee coffin coil coin coincide cold collaborate collapse collar colleague collect collection collective collector college collision colonial colony color column comb combat combination combine come comedy comfort comfortable comic command commander commemorate commence commend comment commerce commercial commission commit commitment committee commodity common communicate communication communism communist community commute compact companion company comparable compare comparison compartment compass compassion compatible compel compensate compete competence competent competition competitive competitor compile complain complaint complement complete complex complexity compliance complicate complication compliment comply component compose composer composition compound comprehensive compress comprise compromise compulsory compute computer comrade con conceal concede conceive concentrate concentration concept conception concern concert concession conclude conclusion concrete condemn condense condition conduct conductor cone confer conference confess confession confidence confident confidential confine confirm conflict conform confront confuse confusion congratulate congress connect connection conquer conscience conscious consciousness consecutive consensus consent consequence consequently conservation conservative consider considerable consideration consist consistent console consolidate constant constitute constitution constrain constraint construct construction consult consultant consume consumer consumption contact contain container contaminate contemplate contemporary contend content contest context continent continue continuous contract contradict contrary contrast contribute contribution control controversial controversy convenience convenient convention conventional conversation converse conversion convert convey convict conviction convince cook cookie cool cooperate cooperation cooperative coordinate cop cope copper copy copyright cord core corn corner corporate corporation correct correspond corridor corrupt corruption cost costume cozy cottage cotton couch cough could council counsel count counter counterpart country countryside county couple courage course court courtesy cousin cover coverage cow coward crack cradle craft cram crane crash crate crawl crazy cream create creation creative creativity creator creature credit creed creek creep crew cricket crime criminal cripple crisis crisp criterion critic critical criticism criticize crop cross crouch crow crowd crown crucial crude cruel cruise crumb crumble crunch crush crust cry crystal cube cue cuff cultivate cultural culture cup cupboard curb cure curiosity curious curl currency current curriculum curse curtain curve cushion custom customer cut cute cycle cylinder"
  ).toLowerCase().split(/\s+/));

  function wordStems(k) {
    const out = [k];
    if (k.endsWith("ies") && k.length > 4) out.push(k.slice(0, -3) + "y");
    if (k.endsWith("ied") && k.length > 4) out.push(k.slice(0, -3) + "y");
    if (k.endsWith("es") && k.length > 4) out.push(k.slice(0, -2));
    if (k.endsWith("s") && k.length > 3) out.push(k.slice(0, -1));
    if (k.endsWith("ed") && k.length > 4) { out.push(k.slice(0, -2)); out.push(k.slice(0, -1)); }
    if (k.endsWith("ing") && k.length > 5) { out.push(k.slice(0, -3)); out.push(k.slice(0, -3) + "e"); }
    if (k.endsWith("ly") && k.length > 5) out.push(k.slice(0, -2));
    if (k.endsWith("er") && k.length > 5) out.push(k.slice(0, -2));
    if (k.endsWith("est") && k.length > 5) out.push(k.slice(0, -3));
    return out;
  }

  function classifyWordDifficulty(cleanWord) {
    const k = normKey(cleanWord);
    if (!k || k.length < 4 || /'/.test(k)) return "";
    const stems = wordStems(k);
    // Базовые слова A1-B1 НИКОГДА не подсвечиваем, чтобы текст оставался чистым
    for (const s of stems) {
      if (COMMON_BASIC.has(s)) return "";
    }
    for (const s of stems) {
      if (HARD_C1.has(s)) return "hard";
    }
    if (BUILTIN[k] || stems.some((s) => BUILTIN[s])) return "mid";
    for (const s of stems) {
      if (MID_B2.has(s)) return "mid";
    }
    // Редкие длинные научные/академические слова, которых нет в базовом словаре A1-B1
    if (/(ology|graphy|metry|tious|cious|eous|escence|ification|aneous|atory|phobia|pathy|bility|ization|isation|metric|scopic|logical)$/.test(k)) {
      return "hard";
    }
    if (k.length >= 11 && !/^[A-Z]/.test(cleanWord)) return "hard";
    if (k.length >= 9 && !/^[A-Z]/.test(cleanWord)) return "mid";
    return "";
  }

  function legendHtml() {
    return `<div class="vocab-legend">
      <span><b class="vw vw-hard" style="pointer-events:none">красным</b> — сложные C1</span>
      <span><b class="vw vw-mid" style="pointer-events:none">жёлтым</b> — академические B2</span>
      <span><b class="vw vw-saved" style="pointer-events:none">зелёным</b> — в твоём словаре</span>
      <span style="opacity:.85">· кликни слово → перевод и «+ В словарь»</span>
    </div>`;
  }

  const VS = {
    sub: "list", // list | cards | quiz | type
    filter: "all", // all | due | learned
    q: "",
    // состояние тренировки
    queue: [],
    idx: 0,
    flipped: false,
    answered: null, // { ok, picked/text, correct }
    quizOpts: [],
    sessionOk: 0,
    sessionTotal: 0,
    editingId: null,
  };

  let _onChanged = null;
  let _popEl = null;
  let _pillEl = null;
  let _popReqId = 0;
  let _popState = null; // { en, ru, ipa, pos, audio, ctx, src }
  let _inited = false;
  let _savedSetCache = null;
  let _vocabCache = null;      // in-memory кэш массива vocab (убирает 10+ JSON.parse 450КБ на каждый свайп!)
  let _activeCache = null;     // in-memory кэш активных слов
  let _byIdCache = null;       // O(1) поиск слова по id
  let _metaCache = null;       // in-memory кэш vocabMeta
  let _pendingLogs = [];       // отложенная пачка vocab_rev для записи в studioLog
  let _flushTimer = null;
  let _notifyTimer = null;
  let _curWordAudio = null;

  function _rebuildActiveCaches() {
    const raw = _vocabCache || [];
    const act = [];
    const map = new Map();
    for (let i = 0; i < raw.length; i++) {
      const x = raw[i];
      if (x && x.en && !x.deleted) {
        act.push(x);
        if (x.id) map.set(x.id, x);
      }
    }
    _activeCache = act;
    _byIdCache = map;
    _savedSetCache = null;
  }

  function flushNow() {
    clearTimeout(_flushTimer);
    _flushTimer = null;
    if (_vocabCache === null && _metaCache === null && !_pendingLogs.length) return;
    try {
      const lab = JSON.parse(localStorage.getItem(LAB_KEY) || "{}");
      if (_vocabCache !== null) lab.vocab = _vocabCache;
      if (_metaCache !== null) {
        lab.vocabMeta = _metaCache;
        lab.days = lab.days && typeof lab.days === "object" ? lab.days : {};
        lab.days.__cardsMeta = _metaCache;
      }
      if (_pendingLogs.length) {
        lab.studioLog = Array.isArray(lab.studioLog) ? lab.studioLog : [];
        for (let i = 0; i < _pendingLogs.length; i++) lab.studioLog.push(_pendingLogs[i]);
        if (lab.studioLog.length > 2500) lab.studioLog = lab.studioLog.slice(-2500);
        _pendingLogs = [];
      }
      localStorage.setItem(LAB_KEY, JSON.stringify(lab));
    } catch (e) {}
  }

  function schedulePersist(notifyNow) {
    clearTimeout(_flushTimer);
    _flushTimer = setTimeout(() => {
      flushNow();
      if (typeof _onChanged === "function") {
        try { _onChanged(_vocabCache || readVocabRaw()); } catch (e) {}
      } else if (window.ETS_SYNC && typeof window.ETS_SYNC.schedulePush === "function") {
        try { window.ETS_SYNC.schedulePush(); } catch (e) {}
      }
    }, notifyNow ? 80 : 420);
  }

  if (typeof window !== "undefined") {
    window.addEventListener("pagehide", flushNow);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushNow(); });
  }

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function normEn(s) {
    return String(s || "")
      .replace(/[’‘`]/g, "'")
      .replace(/^[^A-Za-z]+|[^A-Za-z']+$/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normKey(s) {
    return normEn(s).toLowerCase();
  }

  /* Автоимпорт 30 слов, пропущенных или с ошибками на пробнике Arno Mock #1 (28.12.2026).
     Выполняется ровно 1 раз на каждом устройстве и мгновенно доступен в TOEFL Lab и DuoCards (даже офлайн)! */
  const ARNO_SEED_KEY = "toefl_seed_arno1_20261228";
  const ARNO_SEED_WORDS = [
    ["impervious", "непроницаемый (для воды/влаги)", "/ɪmˈpɜːr.vi.əs/", "adj", "Concrete roads are impervious surfaces that stop rainwater from soaking into soil."],
    ["rather", "скорее, вернее; вместо того чтобы (НЕ ration!)", "/ˈræð.ər/", "adv", "Rain runs off asphalt rather than soaking into the ground."],
    ["severe", "сильный, суровый, серьёзный", "/səˈvɪr/", "adj", "Severe flooding occurred after three days of non-stop rain."],
    ["layer", "слой, пласт (НЕ layout — макет!)", "/ˈleɪ.ər/", "noun", "Groundwater filters slowly through layers of sand and gravel."],
    ["aquifer", "водоносный слой, подземный резервуар воды", "/ˈæk.wɪ.fər/", "noun", "Many farms pump fresh water directly from deep underground aquifers."],
    ["downward", "вниз, направленный вниз (НЕ downtown!)", "/ˈdaʊn.wərd/", "adv", "Gravity pulls rainwater downward through tiny cracks in the rock."],
    ["trapped", "запертый, оказавшийся в ловушке", "/træpt/", "adj", "Water can remain trapped between dense clay layers for centuries."],
    ["extract", "извлекать, добывать (воду, ресурсы, данные)", "/ɪkˈstrækt/", "verb", "Engineers use deep wells to extract groundwater during dry periods."],
    ["possess", "обладать, владеть (свойством/качеством)", "/pəˈzes/", "verb", "Critics argued that artworks must possess specific visual qualities."],
    ["achieve", "достигать, добиваться (achieves — 3-е лицо!)", "/əˈtʃiːv/", "verb", "An object achieves the status of art within a museum context."],
    ["established", "устоявшийся, установленный, признанный", "/ɪˈstæb.lɪʃt/", "adj", "The gallery follows established guidelines set by the art community."],
    ["context", "контекст, среда, обстановка (НЕ contact!)", "/ˈkɑːn.tekst/", "noun", "Placing an object in a museum context changes how viewers interpret it."],
    ["culturally", "культурно, в культурном отношении", "/ˈkʌl.tʃər.əl.i/", "adv", "What people value as art is culturally shaped over time."],
    ["promptly", "быстро, незамедлительно (= quickly, НЕ completely!)", "/ˈprɑːmpt.li/", "adv", "The automatic door opens promptly when a person approaches."],
    ["internship", "стажировка (пиши с N: in-ter-N-ship!)", "/ˈɪn.tɜːrn.ʃɪp/", "noun", "I received an offer for a summer internship at a local marketing firm."],
    ["firm", "фирма, компания (НЕ farm — ферма!)", "/fɜːrm/", "noun", "She accepted a junior analyst position at a consulting firm."],
    ["effectively", "эффективно (НИКОГДА не путай с affectionately — ласково!)", "/ɪˈfek.tɪv.li/", "adv", "A structured study plan helps me learn grammar much more effectively."],
    ["prior registration", "предварительная регистрация", "/ˈpraɪ.ər ˌredʒ.ɪˈstreɪ.ʃən/", "phrase", "Group exercise classes require prior registration at the front desk."],
    ["towel", "полотенце (читается /ˈtaʊəl/, НЕ owl!)", "/ˈtaʊ.əl/", "noun", "You must bring your own towel to the swimming pool."],
    ["hallway", "коридор, холл", "/ˈhɔːl.weɪ/", "noun", "Lockers are available for daily use in the main hallway."],
    ["wipe down", "протирать (поверхность/тренажёр после себя)", "/waɪp daʊn/", "verb", "Please wipe down the equipment immediately after your workout."],
    ["associate", "сотрудник, специалист (на стойке/в офисе)", "/əˈsoʊ.si.ət/", "noun", "If you have questions about your membership, speak to a front desk associate."],
    ["liability", "юридическая ответственность (за ущерб)", "/ˌlaɪ.əˈbɪl.ə.ti/", "noun", "The disclaimer limits the repair shop's liability for lost files."],
    ["carry forward", "переносить (остаток на следующий период)", "/ˈkær.i ˈfɔːr.wərd/", "verb", "Unused Dining Dollars carry forward to the next semester."],
    ["run ideas past", "обсудить идеи с кем-то, посоветоваться", "/rʌn aɪˈdɪəz pæst/", "phrase", "Maybe you should run your paper ideas past the teaching assistant."],
  ];

  let _arnoSeeded = false;
  function maybeSeedArnoWords(arr) {
    if (_arnoSeeded) return false;
    _arnoSeeded = true;
    try {
      if (localStorage.getItem(ARNO_SEED_KEY) === "1") return false;
      const now = Date.now();
      const byKey = new Map();
      arr.forEach((x, idx) => {
        if (x && x.en) byKey.set(normKey(x.en), idx);
      });
      let changed = false;
      ARNO_SEED_WORDS.forEach((row, idx) => {
        const [en, ru, ipa, pos, ctx] = row;
        const k = normKey(en);
        if (!k) return;
        const hitIdx = byKey.get(k);
        if (hitIdx !== undefined) {
          const prev = arr[hitIdx];
          // Слово из ошибок Arno возвращаем в активное повторение, дополняя переводом и контекстом
          arr[hitIdx] = Object.assign({}, prev, {
            en,
            ru: ru || prev.ru || "",
            ipa: ipa || prev.ipa || "",
            pos: pos || prev.pos || "",
            ctx: ctx || prev.ctx || "",
            src: "Arno Mock #1",
            deleted: false,
            box: 0,
            due: now,
            updatedAt: now + idx,
          });
          changed = true;
        } else {
          arr.push({
            id: "arno1_" + now.toString(36) + "_" + idx,
            en,
            ru,
            ipa,
            pos,
            audio: "",
            ctx,
            src: "Arno Mock #1",
            box: 0,
            due: now,
            ok: 0,
            bad: 0,
            deleted: false,
            ts: now + idx,
            updatedAt: now + idx,
          });
          byKey.set(k, arr.length - 1);
          changed = true;
        }
      });
      localStorage.setItem(ARNO_SEED_KEY, "1");
      return changed;
    } catch (e) {
      return false;
    }
  }

  /* Одноразовая идемпотентная очистка словаря от 31.12.2026:
     - Убирает 122 битых выделения, дубля и не-TOEFL слов ТОЛЬКО из активных карточек («Учить» и «Пройдено»).
     - Карточки в «Выучено» (wordBucket === "learned") НИКОГДА не трогает!
     - Исправляет 10 опасных опечаток в английском (с tombstone, чтобы опечатка не воскресла с телефона) и 16 неточных переводов. */
  const VOCAB_CLEAN_TS = 1798718800000;
  const VOCAB_REMOVE_EN = new Set([
    // Битые выделения и случайные обрывки текстов
    "became smaller but remained visible", "would crowd the caf", "while we rest", "bowls a",
    "demand climbs after", "power grids often", "course drop forms", "department chair directly",
    "freezes during an assignment", "be filled near", "herb courtyard", "be allowed to mine",
    "is immediate proof", "that students spot recurring", "the curtain", "rushing through",
    "steady metronome", "clean cozy kennels", "currently lack outlets", "leaking sink",
    "regarding trigger", "shed autumn leaves", "retrieving a nearly forgotten", "low incoming waves",
    "cushion coastal neighborhoods from", "of crop seeds", "still sprout reliably", "shaded cisterns",
    "ead over to the cafe", "assignment b", "foraging honeybee", "waggle phase",
    "second source", "empty spot", "renewed at this counter", "leave an",
    "counter daily", "outdoor patio upstairs",
    // Дубли и лишние формы уже существующих / выученных слов
    "adjusting", "adjustments", "courtyard", "leftover", "maintaining", "overwhelm",
    "fluently", "requirements", "rises", "issue", "responsibility", "urgent problem",
    "current position", "scatter", "noticeably", "restoring", "tidal", "crowd",
    "interns", "commuters",
    // Не-TOEFL: узкая экзотика, интернет-сленг, редкий C2 и A1/когнат-балласт
    "cortical", "garden shears", "beetle", "plasterwork", "ornate", "spines",
    "aesthetician", "celestial body", "far-fetched", "outlandish", "excruciating", "wishy-washy",
    "clunky", "sketchy", "preposterous", "condescending", "petty", "unhinged",
    "reclining", "coatroom", "woven", "ridges", "slant", "shielded",
    "janitor", "toggle", "ladders", "lawn", "scoreboard", "prescription", "dawn",
    "above", "empty", "through", "back row", "flash drives", "inside", "leaf",
    "description", "appears", "thick", "trivial", "interpret", "theory", "perimeter",
    "brochures", "archive", "packets", "moths", "blossoms", "meadows", "gutters",
    "dusk", "marshes", "turquoise", "bedrock", "riverbed", "clay", "grasses",
    "trunk", "below ground", "thousands", "floor", "customers",
  ]);
  const VOCAB_RENAME_EN = {
    "notiied": ["notified", "уведомлён"],
    "obvios": ["obvious", "очевидный"],
    "enxity": ["anxiety", "тревожность, беспокойство"],
    "where as": ["whereas", "тогда как, в то время как"],
    "before hand": ["beforehand", "заранее"],
    "if you could grand": ["if you could grant", "если бы вы могли предоставить / одобрить"],
    "counts toward my intership": ["counts toward my internship", "засчитывается в мою стажировку"],
    "soall things considered, that is why i feel this approach works best": ["So, all things considered, that is why I feel this approach works best", null],
    "there are clearly valid arguments on both sides, but overall l would say that": ["There are clearly valid arguments on both sides, but overall I would say that", null],
    "thinking about ny own experience, i would definitely lean toward": ["Thinking about my own experience, I would definitely lean toward", null],
  };
  const VOCAB_FIX_RU = {
    "sacrifice": "жертвовать, идти на жертву",
    "assignment": "задание (учебное)",
    "relatable": "близкий, понятный (жизненный)",
    "exposure": "воздействие, подверженность",
    "prerequisite": "обязательное предварительное условие (курс)",
    "besides this": "кроме этого",
    "incur": "нести (расходы, штраф)",
    "complain": "жаловаться",
    "essential": "существенный, необходимый",
    "rent": "аренда (краткосрочная)",
    "assigned": "назначены, распределены",
    "lanes": "полосы движения; дорожки",
    "showcase": "демонстрировать; витрина",
    "backup": "резерв, запасной вариант",
    "shelved": "отложенный в долгий ящик",
    "discreet": "незаметный, тактичный",
  };

  function applyVocabCleanup(arr) {
    if (!Array.isArray(arr) || !arr.length) return false;
    let changed = false;
    const activeByEn = new Map();
    for (const w of arr) {
      if (w && !w.deleted && w.en) activeByEn.set(normKey(w.en), w);
    }
    const tombstones = [];
    for (const w of arr) {
      if (!w || w.deleted || !w.en) continue;
      // Строгая защита: слова из «Выучено» НЕ трогаем никогда!
      if (wordBucket(w) === "learned") continue;
      const k = normKey(w.en);
      const upd = Number(w.updatedAt || w.ts || 0);
      if (VOCAB_REMOVE_EN.has(k) && upd < VOCAB_CLEAN_TS) {
        w.deleted = true;
        w.updatedAt = VOCAB_CLEAN_TS;
        changed = true;
        continue;
      }
      if (VOCAB_RENAME_EN[k] && upd < VOCAB_CLEAN_TS) {
        const [newEn, newRu] = VOCAB_RENAME_EN[k];
        const newKey = normKey(newEn);
        const tomb = Object.assign({}, w, {
          id: String(w.id || k) + "_typo_tomb",
          en: w.en,
          deleted: true,
          updatedAt: VOCAB_CLEAN_TS,
        });
        tombstones.push(tomb);
        const existing = activeByEn.get(newKey);
        if (existing && existing !== w) {
          w.deleted = true;
          w.updatedAt = VOCAB_CLEAN_TS;
        } else {
          w.en = newEn;
          if (newRu) w.ru = newRu;
          w.updatedAt = VOCAB_CLEAN_TS;
          activeByEn.set(newKey, w);
        }
        changed = true;
        continue;
      }
      if (VOCAB_FIX_RU[k] && upd < VOCAB_CLEAN_TS && w.ru !== VOCAB_FIX_RU[k]) {
        w.ru = VOCAB_FIX_RU[k];
        w.updatedAt = VOCAB_CLEAN_TS;
        changed = true;
      }
    }
    if (tombstones.length) {
      for (const t of tombstones) arr.push(t);
    }
    return changed;
  }

  function readVocabRaw() {
    if (_vocabCache !== null) return _vocabCache;
    try {
      const lab = JSON.parse(localStorage.getItem(LAB_KEY) || "{}");
      _vocabCache = Array.isArray(lab.vocab) ? lab.vocab : [];
    } catch (e) {
      _vocabCache = [];
    }
    const seeded = maybeSeedArnoWords(_vocabCache);
    const cleaned = applyVocabCleanup(_vocabCache);
    _rebuildActiveCaches();
    if (seeded || cleaned) {
      try { flushNow(); } catch (e) {}
    }
    return _vocabCache;
  }

  function writeVocabRaw(arr, opts) {
    _vocabCache = Array.isArray(arr) ? arr : [];
    _rebuildActiveCaches();
    if (opts && opts.deferred) {
      schedulePersist(false);
    } else {
      flushNow();
      clearTimeout(_notifyTimer);
      _notifyTimer = setTimeout(() => {
        if (typeof _onChanged === "function") {
          try { _onChanged(_vocabCache); } catch (e) {}
        }
      }, 60);
    }
    if (!(window.ETS_WORD_CARDS && window.ETS_WORD_CARDS.isOpenSession && window.ETS_WORD_CARDS.isOpenSession())) {
      refreshSavedMarks();
    }
  }

  function activeItems() {
    if (_activeCache === null) readVocabRaw();
    return _activeCache;
  }

  function findById(id) {
    if (!id) return null;
    if (_byIdCache === null) readVocabRaw();
    return _byIdCache.get(id) || null;
  }

  function savedKeySet() {
    if (!_savedSetCache) {
      _savedSetCache = new Set(activeItems().map((x) => normKey(x.en)));
    }
    return _savedSetCache;
  }

  function invalidateCache() {
    // Сначала сбрасываем несохранённые свайпы, если были, затем перечитываем свежее из localStorage (после Gist-sync)
    flushNow();
    _vocabCache = null;
    _activeCache = null;
    _byIdCache = null;
    _metaCache = null;
    _savedSetCache = null;
    if (!(window.ETS_WORD_CARDS && window.ETS_WORD_CARDS.isOpenSession && window.ETS_WORD_CARDS.isOpenSession())) {
      refreshSavedMarks();
    }
  }

  function clampNum(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function stepToBox(side) {
    if (!side) return 0;
    const st = Number(side.step) || 0;
    const ivl = Number(side.ivlMin) || 0;
    if (st <= 0 && (Number(side.reps) || 0) === 0) return 0;
    if (st === 1 || ivl < 720) return 1;
    if (st === 2 || ivl < 2880) return 2;
    if (st === 3 || ivl < 5 * 1440) return 3;
    if (st === 4 || ivl < 7 * 1440) return 4;
    return 5;
  }

  function getMaxIntervalDays(meta) {
    const m = meta || readVocabMeta();
    const d = Number(m.maxIntervalDays);
    return Number.isFinite(d) && d >= 1 && d <= 60 ? d : DEFAULT_MAX_IVL_DAYS;
  }

  function getCardDir(meta) {
    const m = meta || readVocabMeta();
    return (m.cardDir === "en2ru" || m.cardDir === "ru2en" || m.cardDir === "both") ? m.cardDir : DEFAULT_CARD_DIR;
  }

  /* Автоматическая инициализация и мягкая миграция двустороннего SRS (EN→RU и RU→EN) */
  function ensureSrs(item, now, maxIvlDays) {
    const t = now || Date.now();
    const maxMin = (maxIvlDays || getMaxIntervalDays()) * 1440;
    const b = Number(item.box) || 0;
    const prev = item.srs && typeof item.srs === "object" ? item.srs : null;

    const normSide = (raw, fallback) => {
      if (!raw || typeof raw !== "object") return fallback;
      return {
        step: Math.max(0, Math.min(5, Number(raw.step) || 0)),
        reps: Math.max(0, Number(raw.reps) || 0),
        ef: clampNum(Number.isFinite(Number(raw.ef)) ? Number(raw.ef) : EF_DEFAULT, EF_MIN, EF_MAX),
        ivlMin: Math.max(0, Number(raw.ivlMin) || 0),
        due: Number.isFinite(Number(raw.due)) ? Number(raw.due) : t,
        ok: Math.max(0, Number(raw.ok) || 0),
        bad: Math.max(0, Number(raw.bad) || 0),
        lapses: Math.max(0, Number(raw.lapses) || 0),
        lastAt: Number(raw.lastAt) || 0,
      };
    };

    const enIvl = b === 0 ? 0 : (b === 1 ? 720 : (b === 2 ? 2880 : Math.min(maxMin, 7 * 1440)));
    const enStep = b === 0 ? 0 : (b === 1 ? 2 : (b === 2 ? 3 : 4));
    const enDue = b >= 3
      ? Math.min(item.due || (t + enIvl * 60000), t + maxMin * 60000)
      : (item.due || t);

    const enDefault = {
      step: enStep,
      reps: b,
      ef: EF_DEFAULT,
      ivlMin: enIvl,
      due: enDue,
      ok: Number(item.ok) || 0,
      bad: Number(item.bad) || 0,
      lapses: Number(item.bad) || 0,
      lastAt: Number(item.updatedAt) || 0,
    };
    // Для уже «выученных» из DuoCards слов даём обратную проверку RU→EN (due=now), не сбрасывая статус «Выучено»
    const ruDefault = b >= 3
      ? { step: 3, reps: 2, ef: EF_DEFAULT, ivlMin: 2880, due: t, ok: 0, bad: 0, lapses: 0, lastAt: 0 }
      : (b >= 1
        ? { step: 1, reps: 1, ef: EF_DEFAULT, ivlMin: 30, due: t, ok: 0, bad: 0, lapses: 0, lastAt: 0 }
        : { step: 0, reps: 0, ef: EF_DEFAULT, ivlMin: 0, due: t, ok: 0, bad: 0, lapses: 0, lastAt: 0 });

    return {
      en2ru: normSide(prev && prev.en2ru, enDefault),
      ru2en: normSide(prev && prev.ru2en, ruDefault),
    };
  }

  /* Кривая забывания Эббингауза R(t) = exp(-Δt / S), где в точке due сохранение ≈ 70% */
  function sideRetention(side, now) {
    if (!side) return 0;
    if (!(side.reps > 0) && !(side.step > 0)) return 0;
    if (!side.lastAt || !(side.ivlMin > 0)) return 0.68;
    const elapsedMin = Math.max(0, ((now || Date.now()) - side.lastAt) / 60000);
    const stability = Math.max(1.5, side.ivlMin / 0.3567);
    return clampNum(Math.exp(-elapsedMin / stability), 0, 1);
  }

  function wordRetention(item, now) {
    const srs = ensureSrs(item, now);
    return Math.min(sideRetention(srs.en2ru, now), sideRetention(srs.ru2en, now));
  }

  /* Формула DuoCards (90с→30м→12ч→2д) + SM-2 (EF', I(n)=I(n-1)*EF') + недельный защитный потолок */
  function computeNextSide(side, rating, maxIvlDays, now) {
    const t = now || Date.now();
    const capDays = Number.isFinite(maxIvlDays) && maxIvlDays >= 1 ? maxIvlDays : getMaxIntervalDays();
    const capMin = capDays * 1440;
    const s = Object.assign({ step: 0, reps: 0, ef: EF_DEFAULT, ivlMin: 0, due: t, ok: 0, bad: 0, lapses: 0, lastAt: 0 }, side || {});
    const q = rating === "again" ? 1 : (rating === "hard" ? 3 : (rating === "easy" ? 5 : 4));

    // Обновление фактора лёгкости по классической формуле SM-2
    const efDelta = 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02);
    const nextEf = Math.round(clampNum(s.ef + efDelta, EF_MIN, EF_MAX) * 100) / 100;

    let nextStep = s.step;
    let nextReps = s.reps;
    let nextIvlMin = s.ivlMin;
    let nextOk = s.ok;
    let nextBad = s.bad;
    let nextLapses = s.lapses;

    if (rating === "again") {
      nextStep = 0;
      nextReps = 0;
      nextIvlMin = SRS_LEARNING_MIN[0]; // 90 секунд (внутри сессии + короткое закрепление)
      nextBad += 1;
      nextLapses += 1;
    } else if (rating === "hard") {
      nextOk += 1;
      nextReps = Math.max(1, s.reps);
      if (s.step === 0) {
        nextStep = 1;
        nextIvlMin = 15; // 15 минут
      } else if (s.step === 1) {
        nextStep = 1;
        nextIvlMin = 180; // 3 часа
      } else {
        nextStep = s.step;
        nextIvlMin = Math.min(capMin, Math.round(Math.max(720, s.ivlMin || 720) * 1.2));
      }
    } else if (rating === "easy") {
      nextOk += 1;
      nextReps = Math.max(2, s.reps + 1);
      nextStep = Math.min(5, Math.max(4, s.step + 2));
      const baseDays = Math.max(2, (s.ivlMin || 1440) / 1440);
      const sm2Days = Math.max(Math.min(4, capDays), baseDays * nextEf * 1.3);
      nextIvlMin = Math.round(Math.min(capDays, Math.round(sm2Days * 10) / 10) * 1440);
    } else {
      // rating === "good"
      nextOk += 1;
      nextReps = s.reps + 1;
      if (s.step === 0) {
        nextStep = 1;
        nextIvlMin = SRS_LEARNING_MIN[1]; // 30 минут
      } else if (s.step === 1) {
        nextStep = 2;
        nextIvlMin = SRS_LEARNING_MIN[2]; // 12 часов
      } else if (s.step === 2) {
        nextStep = 3;
        nextIvlMin = SRS_LEARNING_MIN[3]; // 2 дня
      } else {
        nextStep = Math.min(5, s.step + 1);
        const prevDays = Math.max(2, (s.ivlMin || 2880) / 1440);
        const sm2Days = Math.round(prevDays * nextEf * 10) / 10;
        nextIvlMin = Math.round(Math.min(capDays, sm2Days) * 1440);
      }
    }

    return {
      step: nextStep,
      reps: nextReps,
      ef: nextEf,
      ivlMin: nextIvlMin,
      due: t + Math.round(nextIvlMin * 60000),
      ok: nextOk,
      bad: nextBad,
      lapses: nextLapses,
      lastAt: t,
    };
  }

  function formatIntervalMin(ivlMin) {
    const m = Number(ivlMin) || 0;
    if (m <= 0) return "сейчас";
    if (m < 2) return Math.round(m * 60) + "с";
    if (m < 60) return Math.round(m) + "м";
    if (m < 1440) {
      const h = Math.round(m / 60);
      return h + "ч";
    }
    const d = Math.round((m / 1440) * 10) / 10;
    return (Number.isInteger(d) ? d : d.toFixed(1)) + "д";
  }

  function formatDueIn(dueTs, now) {
    const t = now || Date.now();
    if (!dueTs || dueTs <= t) return "сейчас";
    return "ч/з " + formatIntervalMin((dueTs - t) / 60000);
  }

  function previewIntervals(item, dir) {
    const now = Date.now();
    const d = dir === "ru2en" ? "ru2en" : "en2ru";
    const cap = getMaxIntervalDays();
    const side = ensureSrs(item, now, cap)[d];
    return {
      again: formatIntervalMin(computeNextSide(side, "again", cap, now).ivlMin),
      hard: formatIntervalMin(computeNextSide(side, "hard", cap, now).ivlMin),
      good: formatIntervalMin(computeNextSide(side, "good", cap, now).ivlMin),
      easy: formatIntervalMin(computeNextSide(side, "easy", cap, now).ivlMin),
    };
  }

  function isSideDue(item, dir, now) {
    const t = now || Date.now();
    const srs = ensureSrs(item, t);
    const side = srs[dir === "ru2en" ? "ru2en" : "en2ru"];
    return !side.due || side.due <= t;
  }

  function isDue(item, now, dir) {
    const t = now || Date.now();
    if (dir === "en2ru" || dir === "ru2en") return isSideDue(item, dir, t);
    const srs = ensureSrs(item, t);
    return (!srs.en2ru.due || srs.en2ru.due <= t) || (!srs.ru2en.due || srs.ru2en.due <= t);
  }

  function wordBucket(item) {
    const srs = ensureSrs(item);
    const minBox = Math.min(stepToBox(srs.en2ru), stepToBox(srs.ru2en));
    if (minBox === 0) return "learn";
    if (minBox <= 2) return "passed";
    return "learned";
  }

  /* Строит умную двустороннюю очередь { id, dir } по кривой забывания (DuoCards + SM-2) */
  function buildStudyQueue(pool, opts) {
    const o = opts || {};
    const now = Date.now();
    const dirMode = o.dirMode || getCardDir();
    const limit = o.limit || 20;
    const preferLaptop = !!o.preferLaptop;
    const isLaptopFn = o.isLaptopFn || (() => false);

    const tasks = [];
    for (const item of pool) {
      if (!item || !item.id) continue;
      const srs = ensureSrs(item, now);
      const hasRu = !!(item.ru && String(item.ru).trim() && String(item.ru).trim() !== "(без перевода)");
      const wantEn = dirMode === "both" || dirMode === "en2ru" || !hasRu;
      const wantRu = (dirMode === "both" || dirMode === "ru2en") && hasRu;

      const enDue = !srs.en2ru.due || srs.en2ru.due <= now;
      const ruDue = !srs.ru2en.due || srs.ru2en.due <= now;
      const lap = preferLaptop && isLaptopFn(item) ? 1 : 0;

      if (wantEn) {
        tasks.push({
          id: item.id,
          dir: "en2ru",
          due: enDue,
          ret: sideRetention(srs.en2ru, now),
          step: srs.en2ru.step,
          dueTs: srs.en2ru.due || 0,
          lap,
          ts: item.ts || 0,
        });
      }
      if (wantRu) {
        tasks.push({
          id: item.id,
          dir: "ru2en",
          due: ruDue,
          ret: sideRetention(srs.ru2en, now),
          step: srs.ru2en.step,
          dueTs: srs.ru2en.due || 0,
          lap,
          ts: item.ts || 0,
        });
      }
    }

    const sortFn = (a, b) => {
      if (a.due !== b.due) return a.due ? -1 : 1;
      if (a.due && b.due) {
        const aUrg = a.step === 0 && a.ret === 0 ? 1 : 0;
        const bUrg = b.step === 0 && b.ret === 0 ? 1 : 0;
        // Повторы, которые вот-вот забудутся (due с reps>0), чуть раньше новых слов
        if (aUrg !== bUrg) return aUrg - bUrg;
        if (Math.abs(a.ret - b.ret) > 0.08) return a.ret - b.ret;
        if (a.lap !== b.lap) return b.lap - a.lap;
        return a.dueTs - b.dueTs;
      }
      return (a.ret - b.ret) || (a.dueTs - b.dueTs);
    };

    if (dirMode !== "both") {
      tasks.sort(sortFn);
      return tasks.slice(0, limit).map((tk) => ({ id: tk.id, dir: tk.dir }));
    }

    // В режиме «Оба (EN⇄RU)» строго балансируем ~50/50 EN→RU и RU→EN (как в DuoCards!),
    // чтобы обратные карточки RU→EN всегда шли вперемешку с EN→RU, а не застревали в хвосте очереди.
    const enList = tasks.filter((t) => t.dir === "en2ru").sort(sortFn);
    const ruList = tasks.filter((t) => t.dir === "ru2en").sort(sortFn);

    const picked = [];
    const lastPos = new Map();
    const takeNext = (arr) => {
      // Ищем первую карточку, которая не повторяет то же слово ближе 3 шагов
      for (let i = 0; i < arr.length; i++) {
        const lp = lastPos.get(arr[i].id);
        if (lp === undefined || picked.length - lp >= 3) {
          return arr.splice(i, 1)[0];
        }
      }
      return arr.length ? arr.shift() : null;
    };

    let wantRuTurn = false;
    while (picked.length < limit && (enList.length || ruList.length)) {
      let tk = null;
      if (wantRuTurn) {
        tk = takeNext(ruList) || takeNext(enList);
      } else {
        tk = takeNext(enList) || takeNext(ruList);
      }
      if (!tk) break;
      lastPos.set(tk.id, picked.length);
      picked.push({ id: tk.id, dir: tk.dir });
      wantRuTurn = !wantRuTurn;
    }
    return picked;
  }

  function dueCount() {
    const now = Date.now();
    return activeItems().filter((x) => isDue(x, now)).length;
  }

  function totalCount() {
    return activeItems().length;
  }

  function findItem(en) {
    const k = normKey(en);
    if (!k) return null;
    return activeItems().find((x) => normKey(x.en) === k) || null;
  }

  function upsertWord(data) {
    const en = normEn(data.en);
    const k = normKey(en);
    if (!k) return null;
    const now = Date.now();
    const raw = readVocabRaw();
    const idx = raw.findIndex((x) => x && normKey(x.en) === k);
    let item;
    if (idx >= 0) {
      const prev = raw[idx];
      item = Object.assign({}, prev, {
        en: en,
        ru: String(data.ru || prev.ru || "").trim(),
        ipa: String(data.ipa || prev.ipa || "").trim(),
        pos: String(data.pos || prev.pos || "").trim(),
        audio: String(data.audio || prev.audio || "").trim(),
        ctx: String(data.ctx || prev.ctx || "").trim().slice(0, 180),
        src: String(data.src || prev.src || "").trim(),
        deleted: false,
        box: prev.deleted ? 0 : (Number(prev.box) || 0),
        due: prev.deleted ? now : (prev.due || now),
        updatedAt: now,
      });
      raw[idx] = item;
    } else {
      item = {
        id: "v_" + now.toString(36) + "_" + Math.random().toString(36).slice(2, 6),
        en: en,
        ru: String(data.ru || "").trim(),
        ipa: String(data.ipa || "").trim(),
        pos: String(data.pos || "").trim(),
        audio: String(data.audio || "").trim(),
        ctx: String(data.ctx || "").trim().slice(0, 180),
        src: String(data.src || "").trim(),
        box: 0,
        due: now,
        ok: 0,
        bad: 0,
        deleted: false,
        ts: now,
        updatedAt: now,
      };
      raw.push(item);
    }
    writeVocabRaw(raw);
    return item;
  }

  function removeWord(enOrId) {
    const k = normKey(enOrId);
    const raw = readVocabRaw();
    const idx = raw.findIndex((x) => x && (x.id === enOrId || normKey(x.en) === k));
    if (idx < 0) return;
    // Оставляем надгробие deleted:true, чтобы удаление не воскресло при синхронизации с Gist
    raw[idx] = Object.assign({}, raw[idx], { deleted: true, updatedAt: Date.now() });
    writeVocabRaw(raw);
  }

  function localDateKey(ts) {
    const d = ts ? new Date(ts) : new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function shiftDateKey(key, deltaDays) {
    const [y, m, d] = String(key).split("-").map(Number);
    const dt = new Date(y, (m || 1) - 1, (d || 1) + deltaDays);
    return localDateKey(dt.getTime());
  }

  function readVocabMeta() {
    if (_metaCache !== null) return _metaCache;
    try {
      const lab = JSON.parse(localStorage.getItem(LAB_KEY) || "{}");
      const rawM = lab.vocabMeta && typeof lab.vocabMeta === "object" ? lab.vocabMeta : null;
      const bakM = lab.days && lab.days.__cardsMeta && typeof lab.days.__cardsMeta === "object" ? lab.days.__cardsMeta : null;
      const hasRaw = rawM && (Object.keys(rawM.flamesByDate || {}).length > 0 || Number(rawM.streakOffset || 0) > 0 || Number(rawM.totalReviews || 0) > 0);
      const m = hasRaw ? rawM : (bakM || rawM || {});
      _metaCache = {
        flamesByDate: m.flamesByDate && typeof m.flamesByDate === "object" ? Object.assign({}, m.flamesByDate) : {},
        streakOffset: Number(m.streakOffset || 0),
        streakAnchorDate: String(m.streakAnchorDate || ""),
        streakUpdatedAt: Number(m.streakUpdatedAt || 0),
        dailyGoal: Number(m.dailyGoal || 50),
        goalUpdatedAt: Number(m.goalUpdatedAt || 0),
        maxIntervalDays: Number(m.maxIntervalDays || DEFAULT_MAX_IVL_DAYS),
        cardDir: (m.cardDir === "en2ru" || m.cardDir === "ru2en" || m.cardDir === "both") ? m.cardDir : DEFAULT_CARD_DIR,
        srsCfgUpdatedAt: Number(m.srsCfgUpdatedAt || 0),
        totalReviews: Number(m.totalReviews || 0),
        updatedAt: Number(m.updatedAt || 0),
      };
      return _metaCache;
    } catch (e) {
      _metaCache = { flamesByDate: {}, streakOffset: 0, streakAnchorDate: "", streakUpdatedAt: 0, dailyGoal: 50, goalUpdatedAt: 0, maxIntervalDays: DEFAULT_MAX_IVL_DAYS, cardDir: DEFAULT_CARD_DIR, srsCfgUpdatedAt: 0, totalReviews: 0, updatedAt: 0 };
      return _metaCache;
    }
  }

  function writeVocabMeta(meta, opts) {
    _metaCache = Object.assign({}, meta, { updatedAt: Date.now() });
    if (opts && opts.deferred) {
      schedulePersist(false);
    } else {
      flushNow();
      if (typeof _onChanged === "function") {
        try { _onChanged(readVocabRaw()); } catch (e) {}
      } else if (window.ETS_SYNC && typeof window.ETS_SYNC.schedulePush === "function") {
        try { window.ETS_SYNC.schedulePush(); } catch (e) {}
      }
    }
  }

  function getFlamesToday() {
    const meta = readVocabMeta();
    return Number((meta.flamesByDate || {})[localDateKey()] || 0);
  }

  function computeStreak(meta) {
    const m = meta || readVocabMeta();
    const fl = m.flamesByDate || {};
    const todayKey = localDateKey();
    const yestKey = shiftDateKey(todayKey, -1);
    let cursor = (Number(fl[todayKey] || 0) > 0) ? todayKey : yestKey;
    let chain = 0;
    let touchesAnchor = false;
    const anchor = m.streakAnchorDate || "";
    while (Number(fl[cursor] || 0) > 0 && chain < 2000) {
      if (anchor && cursor === anchor) touchesAnchor = true;
      chain++;
      cursor = shiftDateKey(cursor, -1);
    }
    if (anchor && (touchesAnchor || anchor === todayKey || anchor === yestKey)) {
      return chain + Math.max(0, Number(m.streakOffset || 0));
    }
    return chain;
  }

  function recordFlame(delta) {
    const inc = Math.max(1, Number(delta || 1));
    const meta = readVocabMeta();
    const todayKey = localDateKey();
    meta.flamesByDate[todayKey] = (Number(meta.flamesByDate[todayKey] || 0)) + inc;
    meta.totalReviews = Math.max(Number(meta.totalReviews || 0) + inc, Object.values(meta.flamesByDate).reduce((a, b) => a + (Number(b) || 0), 0));
    writeVocabMeta(meta);
    return meta;
  }

  function setTransferredStreak(days) {
    const target = Math.max(0, Math.min(3650, Math.floor(Number(days) || 0)));
    const meta = readVocabMeta();
    const todayKey = localDateKey();
    const fl = meta.flamesByDate || {};
    let cur = (Number(fl[todayKey] || 0) > 0) ? todayKey : shiftDateKey(todayKey, -1);
    let rawChain = 0;
    while (Number(fl[cur] || 0) > 0 && rawChain < 2000) {
      rawChain++;
      cur = shiftDateKey(cur, -1);
    }
    meta.streakOffset = Math.max(0, target - rawChain);
    meta.streakAnchorDate = todayKey;
    meta.streakUpdatedAt = Date.now();
    writeVocabMeta(meta);
    return computeStreak(meta);
  }

  function setDailyGoal(goal) {
    const g = Math.max(10, Math.min(1000, Math.floor(Number(goal) || 50)));
    const meta = readVocabMeta();
    meta.dailyGoal = g;
    meta.goalUpdatedAt = Date.now();
    writeVocabMeta(meta);
    return g;
  }

  function setMaxIntervalDays(days) {
    const d = clampNum(Math.round(Number(days) || DEFAULT_MAX_IVL_DAYS), 1, 60);
    const meta = readVocabMeta();
    meta.maxIntervalDays = d;
    meta.srsCfgUpdatedAt = Date.now();
    writeVocabMeta(meta);
    return d;
  }

  function setCardDir(dir) {
    const v = (dir === "en2ru" || dir === "ru2en" || dir === "both") ? dir : DEFAULT_CARD_DIR;
    const meta = readVocabMeta();
    meta.cardDir = v;
    meta.srsCfgUpdatedAt = Date.now();
    writeVocabMeta(meta);
    return v;
  }

  function getVocabStats() {
    const meta = readVocabMeta();
    const todayKey = localDateKey();
    const all = activeItems();
    const now = Date.now();
    const maxIvl = getMaxIntervalDays(meta);
    const last7 = [];
    for (let i = 6; i >= 0; i--) {
      const k = shiftDateKey(todayKey, -i);
      last7.push({ date: k, label: k.slice(8, 10) + "." + k.slice(5, 7), flames: Number((meta.flamesByDate || {})[k] || 0) });
    }
    // Один проход по активным словам (вместо 5 проходов + 3x ensureSrs на слово)
    let dueEn2Ru = 0, dueRu2En = 0, dueWords = 0, learnedWords = 0, laptopWords = 0, retSum = 0, retCnt = 0;
    for (let i = 0; i < all.length; i++) {
      const x = all[i];
      const srs = ensureSrs(x, now, maxIvl);
      const enD = !srs.en2ru.due || srs.en2ru.due <= now;
      const ruD = !srs.ru2en.due || srs.ru2en.due <= now;
      if (enD) dueEn2Ru++;
      if (ruD) dueRu2En++;
      if (enD || ruD) dueWords++;
      if (Math.min(stepToBox(srs.en2ru), stepToBox(srs.ru2en)) >= 3) learnedWords++;
      if (srs.en2ru.reps > 0 || srs.ru2en.reps > 0) {
        retSum += Math.min(sideRetention(srs.en2ru, now), sideRetention(srs.ru2en, now));
        retCnt++;
      }
      if (!x.deck && !String(x.src || "").startsWith("Колода:") && String(x.src || "") !== "Топ-60 TOEFL 2026") laptopWords++;
    }
    return {
      flamesToday: Number((meta.flamesByDate || {})[todayKey] || 0),
      streak: computeStreak(meta),
      dailyGoal: meta.dailyGoal || 50,
      maxIntervalDays: maxIvl,
      cardDir: getCardDir(meta),
      totalReviews: meta.totalReviews || 0,
      totalWords: all.length,
      dueWords,
      dueEn2Ru,
      dueRu2En,
      avgRetention: retCnt ? Math.round((retSum / retCnt) * 100) : 0,
      learnedWords,
      laptopWords,
      last7,
    };
  }

  function gradeWord(id, rating, dir) {
    // rating: "again" | "hard" | "good" | "easy"; dir: "en2ru" | "ru2en"
    // Ультрабыстрая in-memory обработка (0 JSON.parse / 0 синхронных localStorage на свайп!)
    const raw = readVocabRaw();
    const idx = raw.findIndex((x) => x && x.id === id);
    if (idx < 0) return null;
    const it = Object.assign({}, raw[idx]);
    const now = Date.now();
    const maxIvl = getMaxIntervalDays();
    const srs = ensureSrs(it, now, maxIvl);
    const sideKey = dir === "ru2en" ? "ru2en" : "en2ru";
    const nextSide = computeNextSide(srs[sideKey], rating, maxIvl, now);
    srs[sideKey] = nextSide;

    it.srs = srs;
    it.box = Math.min(stepToBox(srs.en2ru), stepToBox(srs.ru2en));
    it.due = Math.min(srs.en2ru.due || now, srs.ru2en.due || now);
    if (rating === "again") it.bad = (Number(it.bad) || 0) + 1;
    else it.ok = (Number(it.ok) || 0) + 1;
    it.updatedAt = now;

    raw[idx] = it;
    // Обновляем только одну ссылку в кэшах без полного перебора
    if (_byIdCache) _byIdCache.set(it.id, it);
    if (_activeCache) {
      const ai = _activeCache.findIndex((x) => x && x.id === it.id);
      if (ai >= 0) _activeCache[ai] = it;
    }

    // Обновляем огонёк в памяти и ставим единый отложенный flush (420 мс)
    const meta = readVocabMeta();
    const todayKey = localDateKey();
    meta.flamesByDate[todayKey] = (Number(meta.flamesByDate[todayKey] || 0)) + 1;
    meta.totalReviews = Number(meta.totalReviews || 0) + 1;
    meta.updatedAt = now;
    _metaCache = meta;

    _pendingLogs.push({ kind: "vocab_rev", id: it.id + "_" + now, wordId: it.id, dir: sideKey, rating, ivlMin: nextSide.ivlMin, ef: nextSide.ef, ts: now, complete: true });
    schedulePersist(false);

    if (window.ETS_REFRESH_BANNER && !(window.ETS_WORD_CARDS && window.ETS_WORD_CARDS.isOpenSession && window.ETS_WORD_CARDS.isOpenSession())) {
      try { window.ETS_REFRESH_BANNER(); } catch (e) {}
    }
    return { item: it, side: nextSide, dir: sideKey, nextLabel: formatIntervalMin(nextSide.ivlMin) };
  }

  /* ---------------- Кэш и быстрый перевод (CORS) ---------------- */
  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); }
    catch (e) { return {}; }
  }

  function writeCache(k, val) {
    try {
      const c = readCache();
      c[k] = Object.assign({ ts: Date.now() }, val);
      const keys = Object.keys(c);
      if (keys.length > 500) {
        keys.sort((a, b) => (c[a].ts || 0) - (c[b].ts || 0));
        keys.slice(0, keys.length - 450).forEach((ok) => delete c[ok]);
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(c));
    } catch (e) {}
  }

  async function fetchJsonTimeout(url, ms) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms || 4500);
    try {
      const r = await fetch(url, { signal: ctrl.signal });
      clearTimeout(t);
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      clearTimeout(t);
      return null;
    }
  }

  async function lookupTranslation(enRaw) {
    const en = normEn(enRaw);
    const k = normKey(en);
    if (!k) return { en: "", ru: "", ipa: "", pos: "", audio: "", source: "none" };

    // 1. Уже сохранено в словаре пользователя
    const saved = findItem(en);
    if (saved && saved.ru) {
      return { en: saved.en, ru: saved.ru, ipa: saved.ipa || "", pos: saved.pos || "", audio: saved.audio || "", source: "vocab" };
    }
    // 2. Встроенный офлайн-словарь
    const b = BUILTIN[k] || BUILTIN[k.replace(/s$/, "")] || null;
    // 3. Локальный кэш переводов
    const cache = readCache()[k];
    if (cache && cache.ru) {
      return { en, ru: cache.ru, ipa: cache.ipa || "", pos: cache.pos || (b && b.pos) || "", audio: cache.audio || "", source: "cache" };
    }

    let ru = (b && b.ru) || "";
    let ipa = "";
    let pos = (b && b.pos) || "";
    let audio = "";
    let source = b ? "offline" : "";

    const isSingle = !k.includes(" ") && k.length <= 28;
    const tasks = [];

    if (!ru) {
      // Основной быстрый CORS-переводчик (clients5.google.com)
      tasks.push(
        fetchJsonTimeout("https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=ru&q=" + encodeURIComponent(en), 4000).then(async (d) => {
          let tr = "";
          if (Array.isArray(d)) {
            if (typeof d[0] === "string") tr = d[0];
            else if (Array.isArray(d[0]) && typeof d[0][0] === "string") tr = d[0][0];
          }
          if (tr && normKey(tr) !== k) {
            ru = tr.trim();
            source = "google";
            return;
          }
          // Резерв: MyMemory (CORS=*)
          const mm = await fetchJsonTimeout("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(en) + "&langpair=en|ru", 4500);
          const mtr = mm && mm.responseData && mm.responseData.translatedText;
          if (mtr && !/MYMEMORY WARNING/i.test(mtr) && normKey(mtr) !== k) {
            ru = String(mtr).trim();
            source = "mymemory";
          }
        })
      );
    }

    if (isSingle && navigator.onLine !== false) {
      tasks.push(
        fetchJsonTimeout("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(k), 3500).then((d) => {
          if (!Array.isArray(d) || !d[0]) return;
          const entry = d[0];
          const ph = entry.phonetic || ((entry.phonetics || []).find((p) => p && p.text) || {}).text || "";
          const au = ((entry.phonetics || []).find((p) => p && p.audio && p.audio.startsWith("http")) || {}).audio || "";
          const mp = ((entry.meanings || [])[0] || {}).partOfSpeech || "";
          if (ph) ipa = ph;
          if (au) audio = au;
          if (mp && !pos) pos = mp;
        })
      );
    }

    await Promise.all(tasks);
    if (ru) writeCache(k, { ru, ipa, pos, audio });
    return { en, ru, ipa, pos, audio, source: source || "none" };
  }

  function speakWord(text, audioUrl) {
    if (_curWordAudio) {
      try { _curWordAudio.pause(); _curWordAudio.currentTime = 0; } catch (_) {}
      _curWordAudio = null;
    }
    if (audioUrl) {
      try {
        const a = new Audio(audioUrl);
        _curWordAudio = a;
        a.play().catch(() => speakFallback(text));
        return;
      } catch (e) {}
    }
    speakFallback(text);
  }

  function speakFallback(text) {
    if (window.AndroidLab && typeof window.AndroidLab.speak === "function") {
      try { window.AndroidLab.speak(String(text || "")); return; } catch (e) {}
    }
    if (window.ETS_STUDIOS && typeof ETS_STUDIOS.speakNeural === "function") {
      try { ETS_STUDIOS.speakNeural(text, "en-US-JennyNeural", "-4%"); return; } catch (e) {}
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "en-US";
        u.rate = 0.92;
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
  }

  /* ---------------- Обёртка английских слов для клика (Reading / Subtitles / Listening) ---------------- */
  function wrapWords(rawText) {
    const s = String(rawText == null ? "" : rawText);
    const saved = savedKeySet();
    // Экранируем и оборачиваем только латинские слова длиной >= 2 (с 3-цветной подсветкой сложности TOEFL!)
    return s.replace(/([&<>"])|([A-Za-z][A-Za-z'’-]{1,})/g, (m, special, word) => {
      if (special) return esc(special);
      const clean = word.replace(/^'+|'+$/g, "");
      if (clean.length < 2) return esc(word);
      const k = normKey(clean);
      const isSav = saved.has(k);
      const tier = isSav ? "" : classifyWordDifficulty(clean);
      const cls = isSav ? "vw vw-saved" : (tier === "hard" ? "vw vw-hard" : (tier === "mid" ? "vw vw-mid" : "vw"));
      const ttl = isSav
        ? "Уже в твоём словаре (клик — посмотреть перевод)"
        : (tier === "hard" ? "Сложное слово TOEFL (C1) — клик для перевода и в Словарь" : (tier === "mid" ? "Важное слово TOEFL (B2) — клик, если не уверен" : ""));
      return `<span class="${cls}" data-vw="${esc(clean)}"${ttl ? ` title="${ttl}"` : ""}>${esc(word)}</span>`;
    });
  }

  function refreshSavedMarks() {
    const saved = savedKeySet();
    document.querySelectorAll(".vw[data-vw]").forEach((el) => {
      const k = normKey(el.dataset.vw);
      const isSav = saved.has(k);
      el.classList.toggle("vw-saved", isSav);
      if (isSav) {
        el.classList.remove("vw-hard", "vw-mid");
      } else {
        const tier = classifyWordDifficulty(el.dataset.vw);
        el.classList.toggle("vw-hard", tier === "hard");
        el.classList.toggle("vw-mid", tier === "mid");
      }
    });
  }

  function extractContext(node, word) {
    try {
      let el = node && node.nodeType === 3 ? node.parentElement : node;
      while (el && el !== document.body && ["SPAN", "B", "I", "EM", "STRONG", "MARK", "U"].includes(el.tagName)) {
        el = el.parentElement;
      }
      const txt = (el && el.innerText ? el.innerText : "").replace(/\s+/g, " ").trim();
      if (!txt || txt.length > 1500) return "";
      const sents = txt.split(/(?<=[.!?])\s+/);
      const low = word.toLowerCase();
      const hit = sents.find((s) => s.toLowerCase().includes(low)) || "";
      return hit.length > 165 ? hit.slice(0, 162).trim() + "…" : hit;
    } catch (e) {
      return "";
    }
  }

  /* ---------------- Всплывающее окно перевода ---------------- */
  function ensurePopover() {
    if (!_popEl) {
      _popEl = document.createElement("div");
      _popEl.id = "vocabPopover";
      _popEl.className = "vpop hidden";
      _popEl.setAttribute("role", "dialog");
      document.body.appendChild(_popEl);
    }
    if (!_pillEl) {
      _pillEl = document.createElement("button");
      _pillEl.id = "vocabMiniPill";
      _pillEl.type = "button";
      _pillEl.className = "vpill hidden";
      _pillEl.textContent = "🌐 Перевести";
      document.body.appendChild(_pillEl);
    }
  }

  function hidePopover() {
    if (_popEl) _popEl.classList.add("hidden");
    if (_pillEl) _pillEl.classList.add("hidden");
    _popState = null;
  }

  function positionBox(box, rect) {
    box.classList.remove("hidden");
    const bw = box.offsetWidth || 290;
    const bh = box.offsetHeight || 140;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let left = rect.left + rect.width / 2 - bw / 2;
    left = Math.max(10, Math.min(vw - bw - 10, left));
    let top = rect.bottom + 8;
    if (top + bh > vh - 10 && rect.top - bh - 8 > 10) {
      top = rect.top - bh - 8;
    }
    top = Math.max(10, Math.min(vh - bh - 10, top));
    box.style.left = Math.round(left) + "px";
    box.style.top = Math.round(top) + "px";
  }

  async function openPopover(enRaw, rect, ctx, src) {
    const en = normEn(enRaw);
    if (!en || en.length < 2 || en.length > 52) return;
    // Не открываем для чисто русских слов
    if (!/[A-Za-z]/.test(en)) return;
    ensurePopover();
    if (_pillEl) _pillEl.classList.add("hidden");

    const reqId = ++_popReqId;
    const existing = findItem(en);
    _popState = { en, ru: existing ? existing.ru : "", ipa: existing ? existing.ipa : "", pos: existing ? existing.pos : "", audio: existing ? existing.audio : "", ctx: ctx || "", src: src || "" };

    renderPopover(true);
    positionBox(_popEl, rect);

    const res = await lookupTranslation(en);
    if (reqId !== _popReqId || !_popState) return;
    _popState.ru = res.ru || _popState.ru || "";
    _popState.ipa = res.ipa || _popState.ipa || "";
    _popState.pos = res.pos || _popState.pos || "";
    _popState.audio = res.audio || _popState.audio || "";
    _popState.source = res.source;
    renderPopover(false);
    positionBox(_popEl, rect);
  }

  function renderPopover(loading) {
    if (!_popEl || !_popState) return;
    const st = _popState;
    const saved = findItem(st.en);
    const tier = classifyWordDifficulty(st.en);
    const tierBadge = tier === "hard"
      ? `<span class="pill" style="font-size:10px;padding:1px 6px;background:rgba(239,68,68,.2);color:#FCA5A5;border:1px solid rgba(239,68,68,.5)">C1 сложное</span>`
      : (tier === "mid" ? `<span class="pill" style="font-size:10px;padding:1px 6px;background:rgba(250,204,21,.16);color:#FDE047;border:1px solid rgba(250,204,21,.45)">B2 академ.</span>` : "");
    const meta = [st.pos, st.ipa].filter(Boolean).join(" · ");
    _popEl.innerHTML = `
      <div class="vpop-head">
        <div style="min-width:0">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><div class="vpop-en">${esc(st.en)}</div>${tierBadge}</div>
          ${meta ? `<div class="vpop-meta">${esc(meta)}</div>` : ""}
        </div>
        <div style="display:flex;gap:4px;flex-shrink:0">
          <button type="button" class="vpop-ico" id="vpSpeak" title="Произнести">🔊</button>
          <button type="button" class="vpop-ico" id="vpClose" title="Закрыть">✕</button>
        </div>
      </div>
      <div class="vpop-body">
        ${loading && !st.ru
          ? `<div class="sub" style="padding:4px 0">⏳ Перевожу…</div>`
          : `<input type="text" id="vpRu" class="vpop-in" value="${esc(st.ru)}" placeholder="Введи перевод (если офлайн)…">
             ${!st.ru ? `<div class="sub" style="font-size:11px;margin-top:3px;color:#FBBF24">Нет сети — можно вписать перевод вручную и сохранить.</div>` : ""}`}
        ${st.ctx ? `<div class="vpop-ctx">«${esc(st.ctx)}»</div>` : ""}
      </div>
      <div class="vpop-foot">
        ${saved
          ? `<button type="button" class="sm vpop-save-ok" id="vpSave">✓ В словаре (обновить)</button>
             <button type="button" class="sm ghost" id="vpDel" style="color:#F87171">Удалить</button>`
          : `<button type="button" class="sm" id="vpSave">+ В словарь</button>`}
      </div>`;

    const sp = document.getElementById("vpSpeak");
    if (sp) sp.onclick = () => speakWord(st.en, st.audio);
    const cl = document.getElementById("vpClose");
    if (cl) cl.onclick = hidePopover;
    const inp = document.getElementById("vpRu");
    if (inp) {
      inp.oninput = () => { st.ru = inp.value; };
      inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); const sv = document.getElementById("vpSave"); if (sv) sv.click(); } };
    }
    const sv = document.getElementById("vpSave");
    if (sv) sv.onclick = () => {
      const val = (document.getElementById("vpRu") || {}).value || st.ru || "";
      upsertWord({ en: st.en, ru: val.trim() || "(без перевода)", ipa: st.ipa, pos: st.pos, audio: st.audio, ctx: st.ctx, src: st.src });
      renderPopover(false);
    };
    const dl = document.getElementById("vpDel");
    if (dl) dl.onclick = () => {
      removeWord(st.en);
      renderPopover(false);
    };
  }

  function isInteractiveTarget(el) {
    if (!el || !el.closest) return false;
    return !!el.closest("button, a, input, select, textarea, label, .chunk, .cc, .vpop, .vpill, .modal-bg");
  }

  function init() {
    if (_inited) return;
    _inited = true;
    ensurePopover();

    // 1. Клик по слову .vw (в Reading, субтитрах Walk Mode, транскриптах Listening)
    document.addEventListener("click", (e) => {
      if (_popEl && _popEl.contains(e.target)) return;
      if (_pillEl && _pillEl.contains(e.target)) return;
      const vw = e.target && e.target.closest ? e.target.closest(".vw[data-vw]") : null;
      const sel = window.getSelection ? String(window.getSelection().toString() || "").trim() : "";
      if (vw && !sel) {
        e.stopPropagation();
        const word = vw.dataset.vw;
        const ctx = extractContext(vw, word);
        openPopover(word, vw.getBoundingClientRect(), ctx, "текст");
        return;
      }
      if (!sel) hidePopover();
    }, true);

    // 2. Выделение любого английского слова или короткой фразы мышкой / пальцем в ЛЮБОМ тексте сайта
    const handleSelection = (e) => {
      if (_popEl && e.target && _popEl.contains(e.target)) return;
      if (_pillEl && e.target && _pillEl.contains(e.target)) return;
      if (e.target?.closest?.("[data-exam]")) { hidePopover(); return; }

      // Если выделение внутри textarea (редактор письма) — показываем только маленькую пилюлю «🌐 Перевести», чтобы не мешать редактированию
      if (e.target && e.target.tagName === "TEXTAREA") {
        const ta = e.target;
        const s = ta.selectionStart, en = ta.selectionEnd;
        if (typeof s === "number" && typeof en === "number" && en > s && en - s <= 48) {
          const piece = normEn(ta.value.slice(s, en));
          const wc = piece ? piece.split(/\s+/).length : 0;
          if (piece.length >= 2 && wc >= 1 && wc <= 5 && /[A-Za-z]/.test(piece)) {
            const rect = { left: e.clientX || ta.getBoundingClientRect().left + 80, right: e.clientX || ta.getBoundingClientRect().left + 80, top: (e.clientY || ta.getBoundingClientRect().top) - 10, bottom: (e.clientY || ta.getBoundingClientRect().top) + 4, width: 10, height: 14 };
            ensurePopover();
            if (_popEl) _popEl.classList.add("hidden");
            _pillEl.onclick = (ev) => {
              ev.stopPropagation();
              openPopover(piece, _pillEl.getBoundingClientRect(), "", "письмо");
            };
            positionBox(_pillEl, rect);
            return;
          }
        }
        if (_pillEl) _pillEl.classList.add("hidden");
        return;
      }

      if (isInteractiveTarget(e.target)) return;
      setTimeout(() => {
        const sel = window.getSelection ? window.getSelection() : null;
        if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
        const raw = sel.toString().trim();
        if (!raw || raw.includes("\n") || raw.length > 52) return;
        const piece = normEn(raw);
        const wc = piece ? piece.split(/\s+/).length : 0;
        if (piece.length < 2 || wc < 1 || wc > 5 || !/[A-Za-z]/.test(piece)) return;
        // Игнорируем чисто служебные кириллические выделения
        if (/[А-Яа-яЁё]/.test(piece)) return;
        const range = sel.getRangeAt(0);
        const selected = range.commonAncestorContainer;
        const element = selected.nodeType === 1 ? selected : selected.parentElement;
        if (element?.closest("[data-exam]")) return;
        const rect = range.getBoundingClientRect();
        if (!rect || (rect.width === 0 && rect.height === 0)) return;
        const ctx = extractContext(range.commonAncestorContainer, piece);
        openPopover(piece, rect, ctx, "выделение");
      }, 20);
    };

    document.addEventListener("mouseup", handleSelection);
    document.addEventListener("touchend", handleSelection);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") hidePopover(); });
    window.addEventListener("scroll", () => { if (_pillEl) _pillEl.classList.add("hidden"); }, { passive: true });
  }

  /* ---------------- Вкладка «🔖 Словарь» ---------------- */
  function startDrill(mode, includeAll) {
    VS.sub = mode;
    const all = activeItems();
    const now = Date.now();
    let pool = includeAll ? all.slice() : all.filter((x) => isDue(x, now));
    if (!pool.length && includeAll) pool = all.slice();
    // Перемешиваем
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    VS.queue = pool.slice(0, 15).map((x) => x.id);
    VS.idx = 0;
    VS.flipped = false;
    VS.answered = null;
    VS.sessionOk = 0;
    VS.sessionTotal = 0;
    prepQuizOpts();
  }

  function prepQuizOpts() {
    VS.quizOpts = [];
    if (VS.sub !== "quiz") return;
    const cur = currentDrillItem();
    if (!cur) return;
    const correctRu = (cur.ru || "").trim() || "(без перевода)";
    const distPool = [];
    activeItems().forEach((x) => {
      if (x.id !== cur.id && x.ru && x.ru.trim() !== correctRu) distPool.push(x.ru.trim());
    });
    Object.values(BUILTIN).forEach((b) => {
      if (b.ru && b.ru !== correctRu && !distPool.includes(b.ru)) distPool.push(b.ru);
    });
    for (let i = distPool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = distPool[i]; distPool[i] = distPool[j]; distPool[j] = t;
    }
    const opts = [{ ru: correctRu, ok: true }, ...distPool.slice(0, 3).map((ru) => ({ ru, ok: false }))];
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = opts[i]; opts[i] = opts[j]; opts[j] = t;
    }
    VS.quizOpts = opts;
  }

  function currentDrillItem() {
    const id = VS.queue[VS.idx];
    if (!id) return null;
    return activeItems().find((x) => x.id === id) || null;
  }

  function dotsHtml(box) {
    const b = Math.max(0, Math.min(5, Number(box) || 0));
    let out = "";
    for (let i = 0; i < 5; i++) {
      out += `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:3px;background:${i < b ? (b >= 3 ? "#4ADE80" : "var(--gold)") : "rgba(255,255,255,.16)"}"></span>`;
    }
    return `<span title="Уровень закрепления: ${b}/5">${out}</span>`;
  }

  function dueLabel(item, now) {
    const b = Number(item.box) || 0;
    if (b >= 3 && item.due > now) return `<span class="pill p-ok" style="font-size:10.5px">Выучено ✓</span>`;
    if (isDue(item, now)) return `<span class="pill" style="font-size:10.5px;background:rgba(245,196,81,.18);color:var(--gold);border:1px solid var(--gold-border)">Повторить</span>`;
    const hrs = Math.max(1, Math.round((item.due - now) / 3600000));
    return `<span class="sub" style="font-size:11px">через ${hrs < 24 ? hrs + " ч" : Math.round(hrs / 24) + " д"}</span>`;
  }

  // Топ-60 высокочастотных академических слов реального TOEFL iBT 2026 (AWL + частые слова C-Test / Academic Reading)
  const TOEFL_TOP_60 = [
    ["significant","значительный, существенный","adj"],["gradual","постепенный","adj"],["evidence","доказательства, данные","noun"],
    ["adapt","адаптироваться, приспосабливаться","verb"],["sustain","поддерживать, выдерживать","verb"],["preserve","сохранять, оберегать","verb"],
    ["decline","снижаться, идти на спад; спад","verb"],["expand","расширяться, увеличивать","verb"],["consume","потреблять, расходовать","verb"],
    ["reliable","надёжный","adj"],["efficient","эффективный","adj"],["abundant","обильный, богатый","adj"],
    ["scarce","дефицитный, скудный","adj"],["fluctuate","колебаться, меняться","verb"],["mitigate","смягчать, ослаблять","verb"],
    ["absorb","поглощать, впитывать","verb"],["corrode","разъедать, ржаветь","verb"],["cumulative","накопительный, совокупный","adj"],
    ["viable","жизнеспособный, реальный","adj"],["predominant","преобладающий","adj"],["substantial","существенный, значительный","adj"],
    ["contemporary","современный","adj"],["inevitable","неизбежный","adj"],["fundamental","фундаментальный, основной","adj"],
    ["underlying","лежащий в основе, скрытый","adj"],["crucial","решающий, критически важный","adj"],["trigger","запускать, вызывать","verb"],
    ["constrain","ограничивать, сдерживать","verb"],["offset","компенсировать, уравновешивать","verb"],["retain","удерживать, сохранять в памяти","verb"],
    ["acquire","приобретать, усваивать","verb"],["derive","происходить, извлекать","verb"],["adjacent","соседний, примыкающий","adj"],
    ["moderate","умеренный","adj"],["distinct","отчётливый, отдельный","adj"],["relevant","уместный, относящийся к делу","adj"],
    ["consistent","последовательный, стабильный","adj"],["subsequent","последующий","adj"],["persistent","устойчивый, настойчивый","adj"],
    ["conventional","обычный, традиционный","adj"],["allocate","распределять, выделять","verb"],["implement","внедрять, реализовывать","verb"],
    ["eliminate","устранять, исключать","verb"],["facilitate","облегчать, способствовать","verb"],["incorporate","включать в состав","verb"],
    ["prohibit","запрещать","verb"],["restrict","ограничивать","verb"],["reinforce","укреплять, подкреплять","verb"],
    ["diminish","уменьшаться, ослабевать","verb"],["surplus","избыток, излишек","noun"],["threshold","порог, предел","noun"],
    ["drawback","недостаток, минус","noun"],["incentive","стимул, мотивация","noun"],["hypothesis","гипотеза","noun"],
    ["empirical","эмпирический, опытный","adj"],["cognitive","когнитивный, познавательный","adj"],["habitat","среда обитания","noun"],
    ["sediment","осадок, осадочные породы","noun"],["moisture","влага, влажность","noun"],["rural","сельский, загородный","adj"]
  ];

  function importToeflTop60() {
    const existing = new Set(activeItems().map((x) => String(x.en || "").trim().toLowerCase()));
    let added = 0;
    for (const [en, ru, pos] of TOEFL_TOP_60) {
      if (existing.has(en.toLowerCase())) continue;
      upsertWord({ en, ru, pos, src: "Топ-60 TOEFL 2026" });
      existing.add(en.toLowerCase());
      added++;
    }
    return added;
  }

  function deckWordIndex() {
    const map = new Map();
    const decks = Array.isArray(window.ETS_CARDS_DECKS) ? window.ETS_CARDS_DECKS : [];
    for (const d of decks) {
      for (const row of (d.words || [])) {
        const k = normKey(row[0]);
        if (k && !map.has(k)) map.set(k, { ru: row[1], pos: row[2] || "", ctx: row[3] || "" });
      }
    }
    return map;
  }

  function importDeck(deckId) {
    const decks = Array.isArray(window.ETS_CARDS_DECKS) ? window.ETS_CARDS_DECKS : [];
    const deck = decks.find((d) => d.id === deckId);
    if (!deck) return { added: 0, total: 0, title: "" };
    const existing = new Set(activeItems().map((x) => normKey(x.en)));
    let added = 0;
    const raw = readVocabRaw();
    const now = Date.now();
    for (let i = 0; i < (deck.words || []).length; i++) {
      const [en, ru, pos, ctx] = deck.words[i];
      const k = normKey(en);
      if (!k || existing.has(k)) continue;
      existing.add(k);
      const prevIdx = raw.findIndex((x) => x && normKey(x.en) === k);
      const entry = {
        id: prevIdx >= 0 ? raw[prevIdx].id : ("v_" + now.toString(36) + "_" + i + "_" + Math.random().toString(36).slice(2, 5)),
        en: normEn(en),
        ru: String(ru || "").trim(),
        ipa: "",
        pos: String(pos || "").trim(),
        audio: "",
        ctx: String(ctx || "").trim().slice(0, 180),
        src: "Колода: " + deck.title,
        deck: deck.id,
        box: 0,
        due: now,
        ok: 0,
        bad: 0,
        deleted: false,
        ts: now + i,
        updatedAt: now + i,
      };
      if (prevIdx >= 0) raw[prevIdx] = entry;
      else raw.push(entry);
      added++;
    }
    if (added > 0) writeVocabRaw(raw);
    return { added, total: (deck.words || []).length, title: deck.title };
  }

  function parseImportLines(rawText) {
    const lines = String(rawText || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const parsed = [];
    for (const line of lines) {
      // Пропускаем заголовки таблиц типа "English\tЗначение" или строки разделителей Markdown
      if (/^\|?[\s:-]+\|/.test(line) || /^(english|word|front|термин)\s*[\t,;|]/i.test(line)) continue;
      let clean = line.replace(/^[-*•\d.)]+\s+/, "").trim();
      let en = "", ru = "", ctx = "";
      if (clean.includes("\t")) {
        const parts = clean.split("\t").map((s) => s.trim());
        en = parts[0] || ""; ru = parts[1] || ""; ctx = parts[2] || "";
      } else if (clean.startsWith("|") && clean.endsWith("|")) {
        const parts = clean.slice(1, -1).split("|").map((s) => s.trim());
        en = parts[0] || ""; ru = parts[1] || ""; ctx = parts[2] || "";
      } else if (/\s+[—–-]\s+/.test(clean)) {
        const parts = clean.split(/\s+[—–-]\s+/);
        en = parts[0].trim(); ru = parts.slice(1).join(" — ").trim();
      } else if (clean.includes(";")) {
        const parts = clean.split(";").map((s) => s.trim());
        en = parts[0] || ""; ru = parts[1] || ""; ctx = parts[2] || "";
      } else if (clean.includes(",") && /[А-Яа-яЁё]/.test(clean.slice(clean.indexOf(",")))) {
        const i = clean.indexOf(",");
        en = clean.slice(0, i).trim(); ru = clean.slice(i + 1).trim();
      } else {
        en = clean;
      }
      en = en.replace(/^["'`]+|["'`]+$/g, "").trim();
      ru = ru.replace(/^["'`]+|["'`]+$/g, "").trim();
      if (en && /[A-Za-z]/.test(en) && en.length <= 100) {
        parsed.push({ en, ru, ctx });
      }
    }
    return parsed;
  }

  async function importBulkText(rawText, sourceLabel) {
    const rows = parseImportLines(rawText);
    if (!rows.length) return { added: 0, skipped: 0, translated: 0 };
    const existing = new Set(activeItems().map((x) => normKey(x.en)));
    const deckIdx = deckWordIndex();
    const raw = readVocabRaw();
    const now = Date.now();
    let added = 0, skipped = 0, translated = 0;
    const needNet = [];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const k = normKey(r.en);
      if (!k || existing.has(k)) { skipped++; continue; }
      existing.add(k);
      let ru = r.ru;
      let pos = "";
      let ctx = r.ctx || "";
      if (!ru) {
        const b = BUILTIN[k] || deckIdx.get(k);
        if (b && b.ru) { ru = b.ru; pos = b.pos || ""; if (!ctx && b.ctx) ctx = b.ctx; translated++; }
      }
      const prevIdx = raw.findIndex((x) => x && normKey(x.en) === k);
      const item = {
        id: prevIdx >= 0 ? raw[prevIdx].id : ("v_" + now.toString(36) + "_imp_" + i),
        en: normEn(r.en),
        ru: ru || "",
        ipa: "",
        pos,
        audio: "",
        ctx: String(ctx || "").slice(0, 180),
        src: sourceLabel || "Импорт Anki / DuoCards",
        box: 0,
        due: now,
        ok: 0,
        bad: 0,
        deleted: false,
        ts: now + i,
        updatedAt: now + i,
      };
      if (prevIdx >= 0) raw[prevIdx] = item;
      else raw.push(item);
      if (!item.ru) needNet.push(item);
      added++;
    }
    if (added > 0) writeVocabRaw(raw);
    // Допереводим до 25 слов без перевода в фоне через встроенный lookupTranslation
    for (const item of needNet.slice(0, 25)) {
      try {
        const res = await lookupTranslation(item.en);
        if (res && res.ru) {
          upsertWord({ en: item.en, ru: res.ru, ipa: res.ipa, pos: res.pos, audio: res.audio, src: item.src });
          translated++;
        }
      } catch (e) {}
    }
    return { added, skipped, translated };
  }

  function exportTsv() {
    return activeItems().map((x) => [x.en, x.ru || "", x.ctx || ""].join("\t")).join("\n");
  }

  function viewVocab() {
    const all = activeItems();
    const now = Date.now();
    const due = all.filter((x) => isDue(x, now));
    const learned = all.filter((x) => (Number(x.box) || 0) >= 3);
    const stats = getVocabStats();
    const decks = Array.isArray(window.ETS_CARDS_DECKS) ? window.ETS_CARDS_DECKS : [];
    const savedKeys = savedKeySet();

    const subTabs = [
      ["list", `📋 Список (${all.length})`],
      ["cards", `🃏 Карточки${due.length ? " (" + due.length + ")" : ""}`],
      ["quiz", "⚡ Выбор (4 вар.)"],
      ["type", "⌨️ Написать EN"],
    ];

    let body = "";
    if (VS.sub === "list") {
      const ql = VS.q.trim().toLowerCase();
      let list = all.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0));
      if (VS.filter === "due") list = list.filter((x) => isDue(x, now));
      else if (VS.filter === "learned") list = list.filter((x) => (Number(x.box) || 0) >= 3);
      if (ql) list = list.filter((x) => x.en.toLowerCase().includes(ql) || (x.ru || "").toLowerCase().includes(ql));

      body = `
        <div class="qbox" style="margin-bottom:12px;border-color:var(--gold-border);background:var(--gold-soft)">
          <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div>
              <div style="font-size:14.5px;font-weight:800;color:var(--ink)">🔥 TOEFL Cards · Безлимитные карточки (синхронизировано с Pixel)</div>
              <div class="sub" style="margin-top:2px">Сегодня: <b style="color:var(--gold)">🔥 ${stats.flamesToday} / ∞</b> · Серия: <b style="color:var(--ok-ink)">☀️ ${stats.streak} дн.</b> · С ноута: <b>${stats.laptopWords}</b> сл. · Каждое слово отсюда автоматически попадает в приложение на телефоне!</div>
            </div>
            <a href="cards.html" class="sm" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:10px;background:var(--gold);color:#141517;font-weight:800;text-decoration:none">📱 Открыть TOEFL Cards</a>
          </div>
        </div>

        <div class="qbox" style="margin-bottom:12px">
          <div style="font-size:13px;font-weight:700;color:var(--gold);margin-bottom:8px">+ Добавить слово вручную</div>
          <div class="row" style="gap:8px;align-items:stretch">
            <input id="vAddEn" placeholder="Английское слово или фраза (напр. rehearsal)" style="flex:1;min-width:170px">
            <button type="button" class="sm ghost" id="vAddTrBtn" title="Автоперевод">🌐</button>
            <input id="vAddRu" placeholder="Перевод на русский" style="flex:1;min-width:170px">
            <button type="button" class="sm" id="vAddSaveBtn">Добавить</button>
          </div>
          <div class="sub" style="margin-top:6px">Во всех текстах (Reading, Listening, Speaking, субтитры Walk Mode) сложные слова TOEFL подчёркнуты: <b class="vw vw-hard" style="pointer-events:none">красным</b> (C1), <b class="vw vw-mid" style="pointer-events:none">жёлтым</b> (B2) и <b class="vw vw-saved" style="pointer-events:none">зелёным</b> (в словаре). Кликни слово → оно улетит и на телефон!</div>
        </div>

        ${decks.length ? `<details style="margin-bottom:12px;padding:10px 13px;border-radius:12px;border:1px solid var(--line);background:var(--surface-sub)">
          <summary style="cursor:pointer;font-weight:700;color:var(--gold);font-size:13.5px">📚 Колоды слов TOEFL iBT 2026 (${decks.reduce((a, d) => a + (d.words || []).length, 0)} слов и фраз) — добавить в 1 клик</summary>
          <div style="display:grid;gap:8px;margin-top:10px">
            ${decks.map((d) => {
              const total = (d.words || []).length;
              const have = (d.words || []).filter((w) => savedKeys.has(normKey(w[0]))).length;
              return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:9px 11px;border-radius:10px;border:1px solid var(--line);background:var(--bg-card)">
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:13.5px;color:var(--ink)">${d.icon} ${esc(d.title)} <span class="pill" style="font-size:10.5px;margin-left:4px">${have}/${total}</span></div>
                  <div class="sub" style="margin-top:2px">${esc(d.desc)}</div>
                </div>
                <button type="button" class="sm ${have >= total ? "ghost" : ""}" data-vdeck="${esc(d.id)}">${have >= total ? "✓ Все добавлены" : `+ Добавить (${total - have})`}</button>
              </div>`;
            }).join("")}
          </div>
        </details>` : ""}

        <details style="margin-bottom:12px;padding:10px 13px;border-radius:12px;border:1px solid var(--line);background:var(--surface-sub)">
          <summary style="cursor:pointer;font-weight:700;color:var(--ink);font-size:13.5px">📥 Импорт своих слов из Anki / DuoCards (списком или файлом)</summary>
          <div class="sub" style="margin:6px 0">Вставь слова в любом формате: <code>word[TAB]перевод</code>, <code>word — перевод</code> или просто по одному английскому слову в строке (переведу сам!).</div>
          <textarea id="vBulkText" rows="4" placeholder="mitigate — смягчать, ослаблять&#10;prerequisite&#9;обязательное условие&#10;fluctuate" style="width:100%"></textarea>
          <div class="row" style="margin-top:8px;gap:8px;flex-wrap:wrap">
            <button type="button" class="sm" id="vBulkRun">📥 Импортировать и синхронизировать</button>
            <label class="sm ghost" style="display:inline-flex;align-items:center;cursor:pointer;padding:6px 12px;border-radius:9px;border:1px solid var(--line-strong)">📂 Из .txt / .csv / .tsv<input type="file" id="vBulkFile" accept=".txt,.csv,.tsv" hidden></label>
          </div>
        </details>

        <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:10px">
          <input id="vSearch" value="${esc(VS.q)}" placeholder="🔍 Поиск по словарю…" style="max-width:260px">
          <div class="row" style="gap:6px;flex-wrap:wrap">
            ${[["all", "Все"], ["due", `На повтор (${due.length})`], ["learned", `Выучено (${learned.length})`]]
              .map(([k, l]) => `<button type="button" class="sm ${VS.filter === k ? "" : "ghost"}" data-vfilt="${k}">${l}</button>`).join("")}
            <button type="button" class="sm ghost" id="vImportTop60" style="border-color:var(--gold-border);color:var(--gold)">🎯 +Топ-60 слов TOEFL 2026</button>
          </div>
        </div>
        ${VS.importMsg ? `<div class="res ok" style="margin-bottom:10px">${esc(VS.importMsg)}</div>` : ""}

        ${!list.length
          ? `<div class="qbox" style="text-align:center;padding:24px">
               <div style="font-size:15px;font-weight:600;color:var(--ink)">${all.length ? "По этому фильтру слов нет" : "Твой словарь пока пуст"}</div>
               <div class="sub" style="margin-top:4px">${all.length ? "Сбрось поиск или выбери «Все»." : "Выделяй незнакомые слова в Reading, субтитрах Walk Mode или письмах — и повторяй их по системе интервального повторения."}</div>
             </div>`
          : `<div style="display:grid;gap:7px">
               ${list.map((x) => {
                 if (VS.editingId === x.id) {
                   return `<div class="qbox-gold" style="margin:0;padding:10px 12px">
                     <div class="row" style="gap:8px">
                       <input id="vEditEn" value="${esc(x.en)}" style="flex:1">
                       <input id="vEditRu" value="${esc(x.ru)}" style="flex:1">
                       <button type="button" class="sm" data-veditsave="${esc(x.id)}">Сохранить</button>
                       <button type="button" class="sm ghost" id="vEditCancel">✕</button>
                     </div>
                   </div>`;
                 }
                 return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:11px;border:1px solid var(--line);background:var(--surface-sub)">
                   <div style="min-width:0;flex:1">
                     <div class="row" style="gap:8px;align-items:baseline">
                       <button type="button" class="sm ghost" style="padding:2px 7px;min-height:28px" data-vspeak="${esc(x.id)}" title="Озвучить">🔊</button>
                       <b style="font-size:15px;color:var(--ink)">${esc(x.en)}</b>
                       ${x.ipa ? `<span class="sub" style="font-size:12px">${esc(x.ipa)}</span>` : ""}
                       <span style="color:var(--gold);font-size:14px;font-weight:600">— ${esc(x.ru)}</span>
                     </div>
                     ${x.ctx ? `<div class="sub" style="margin-top:4px;font-style:italic">«${esc(x.ctx)}»</div>` : ""}
                   </div>
                   <div class="row" style="gap:8px;flex-shrink:0;align-items:center">
                     ${dotsHtml(x.box)}
                     ${dueLabel(x, now)}
                     <button type="button" class="sm ghost" style="padding:3px 8px;min-height:28px" data-vedit="${esc(x.id)}" title="Изменить">✎</button>
                     <button type="button" class="sm ghost" style="padding:3px 8px;min-height:28px;color:var(--bad-ink)" data-vdel="${esc(x.id)}" title="Удалить">✕</button>
                   </div>
                 </div>`;
               }).join("")}
             </div>`}`;
    } else if (!all.length) {
      body = `<div class="qbox" style="text-align:center;padding:26px">
        <div style="font-size:15px;font-weight:700;color:var(--ink)">Сначала добавь хотя бы 1–3 слова в словарь</div>
        <div class="sub" style="margin-top:6px">В Reading или субтитрах Walk Mode нажми на любое английское слово — или добавь вручную во вкладке «Список».</div>
        <button type="button" class="sm" style="margin-top:12px" data-vsub="list">← Перейти к списку</button>
      </div>`;
    } else {
      const cur = currentDrillItem();
      if (!cur) {
        const nextActionHtml = window.ETS_NEXT_ACTION
          ? window.ETS_NEXT_ACTION.renderCard("vocab", "", "ещё круг слов", "vBigNext")
          : "";
        const vocBand = VS.sessionTotal && window.ETS_CHECK ? ETS_CHECK.practiceBand(VS.sessionOk, VS.sessionTotal) : null;
        body = `<div class="qbox" style="text-align:center;padding:26px;border:1.5px solid var(--ok-border);background:var(--ok-bg)">
          <div class="big" style="color:var(--ok-ink)">${VS.sessionTotal ? (vocBand !== null ? `${vocBand.toFixed(1)} / 6 (${VS.sessionOk}/${VS.sessionTotal} ✓)` : `${VS.sessionOk} / ${VS.sessionTotal} ✓`) : "На сегодня всё повторено ✓"}</div>
          <div class="note" style="margin-top:6px">${VS.sessionTotal ? "Отличная работа! Интервалы повторения обновлены и синхронизированы." : "Все твои слова запланированы на следующие дни. Можешь прогнать все слова для закрепления или идти дальше по плану!"}</div>
          <div class="row" style="justify-content:center;margin-top:14px">
            <button type="button" class="sm ghost" id="vDrillAll">↻ Повторить все слова (${Math.min(15, all.length)})</button>
            <button type="button" class="sm ghost" data-vsub="list">← К списку</button>
          </div>
        </div>
        ${nextActionHtml}`;
      } else if (VS.sub === "cards") {
        const nextWordNum = VS.idx + 2;
        const isLastCard = VS.idx + 1 >= VS.queue.length;
        const cardNextLabel = isLastCard
          ? `✓ Завершить повторение (${VS.queue.length}/${VS.queue.length}) →`
          : `▶︎ Следующее слово (${nextWordNum} из ${VS.queue.length}) →`;
        const gradeMeta = VS.answered && VS.answered.grade
          ? {
              again: { cls: "bad", txt: "Записали: вернётся через 5 мин для закрепления" },
              hard: { cls: "ok", txt: "Засчитано: Трудно · следующий повтор через 12 ч" },
              good: { cls: "ok", txt: `Засчитано: Знаю ✓ · следующий повтор через ${INTERVALS_DAYS[Math.min(5, Number(cur.box) || 1)]} д` },
            }[VS.answered.grade]
          : null;
        body = `<div class="qbox" style="text-align:center;padding:26px 18px">
          <div class="row" style="justify-content:space-between;margin-bottom:14px">
            <span class="sub">Карточка ${VS.idx + 1} из ${VS.queue.length}</span>
            ${dotsHtml(cur.box)}
          </div>
          <div style="font-size:28px;font-weight:800;color:var(--ink);margin-bottom:6px">${esc(cur.en)}</div>
          <div class="row" style="justify-content:center;gap:8px;margin-bottom:12px">
            ${cur.pos ? `<span class="pill" style="font-size:11px">${esc(cur.pos)}</span>` : ""}
            ${cur.ipa ? `<span class="sub">${esc(cur.ipa)}</span>` : ""}
            <button type="button" class="sm ghost" id="vCardSpeak">🔊 Озвучить</button>
          </div>
          ${cur.ctx ? `<div class="note" style="font-style:italic;max-width:540px;margin:0 auto 18px">«${esc(cur.ctx)}»</div>` : ""}
          ${!VS.flipped
            ? `<div class="row" style="justify-content:center;gap:8px">
                 <button type="button" id="vCardFlip">Показать перевод</button>
                 <button type="button" class="sm ghost" id="vDrillSkip">${isLastCard ? "Пропустить →" : "Следующее слово →"}</button>
               </div>`
            : `<div style="padding:14px 18px;border-radius:12px;background:var(--gold-soft);border:1px solid var(--gold-border);margin:0 auto 16px;max-width:460px">
                 <div style="font-size:21px;font-weight:700;color:var(--gold)">${esc(cur.ru)}</div>
               </div>
               ${!VS.answered
                 ? `<div class="row" style="justify-content:center;gap:8px">
                      <button type="button" class="sm ghost" style="border-color:var(--bad-border);color:var(--bad-ink)" data-vgrade="again">Не помню (5 мин)</button>
                      <button type="button" class="sm ghost" style="border-color:var(--warn-border);color:var(--warn-ink)" data-vgrade="hard">Трудно (12 ч)</button>
                      <button type="button" class="sm" style="background:var(--ok);color:#fff;font-weight:700" data-vgrade="good">Знаю (+${INTERVALS_DAYS[Math.min(5, (cur.box || 0) + 1)]} д)</button>
                    </div>`
                 : `${gradeMeta ? `<div class="res ${gradeMeta.cls}" style="max-width:460px;margin:0 auto 12px">${esc(gradeMeta.txt)}</div>` : ""}
                    <button type="button" id="vDrillNext" class="big-next-btn ${isLastCard ? "done-step" : ""}" style="max-width:460px;margin:0 auto">${cardNextLabel}</button>`}`}
        </div>`;
      } else if (VS.sub === "quiz") {
        const isLastQ = VS.idx + 1 >= VS.queue.length;
        const nextQLabel = isLastQ
          ? `✓ Завершить повторение (${VS.queue.length}/${VS.queue.length}) →`
          : `▶︎ Следующее слово (${VS.idx + 2} из ${VS.queue.length}) →`;
        body = `<div class="qbox" style="padding:22px 18px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <span class="sub">Вопрос ${VS.idx + 1} из ${VS.queue.length}</span>
            ${dotsHtml(cur.box)}
          </div>
          <div class="row" style="gap:10px;align-items:center;margin-bottom:6px">
            <span style="font-size:24px;font-weight:800;color:var(--ink)">${esc(cur.en)}</span>
            <button type="button" class="sm ghost" id="vCardSpeak">🔊</button>
          </div>
          ${cur.ctx ? `<div class="sub" style="font-style:italic;margin-bottom:14px">«${esc(cur.ctx)}»</div>` : ""}
          <div class="metro-options">
            ${VS.quizOpts.map((o, oi) => {
              let st = "text-align:left;";
              if (VS.answered) {
                if (o.ok) st += "border-color:var(--ok);background:var(--ok-bg);color:var(--ok-ink);font-weight:600;";
                else if (VS.answered.picked === oi) st += "border-color:var(--bad);background:var(--bad-bg);color:var(--bad-ink);";
              }
              return `<button type="button" class="ghost" style="${st}" data-vqopt="${oi}" ${VS.answered ? "disabled" : ""}><b>${String.fromCharCode(65 + oi)}.</b> ${esc(o.ru)}</button>`;
            }).join("")}
          </div>
          ${VS.answered ? `<button type="button" id="vDrillNext" class="big-next-btn ${isLastQ ? "done-step" : ""}" style="margin-top:12px">${nextQLabel}</button>` : ""}
        </div>`;
      } else if (VS.sub === "type") {
        const isLastT = VS.idx + 1 >= VS.queue.length;
        const nextTLabel = isLastT
          ? `✓ Завершить повторение (${VS.queue.length}/${VS.queue.length}) →`
          : `▶︎ Следующее слово (${VS.idx + 2} из ${VS.queue.length}) →`;
        const maskedCtx = cur.ctx ? cur.ctx.replace(new RegExp(cur.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig"), "_____") : "";
        const hint = cur.en.length > 2 ? cur.en[0] + "·".repeat(Math.min(8, cur.en.length - 1)) : cur.en[0] + "·";
        body = `<div class="qbox" style="padding:22px 18px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <span class="sub">Слово ${VS.idx + 1} из ${VS.queue.length} · подсказка: <code>${esc(hint)}</code></span>
            ${dotsHtml(cur.box)}
          </div>
          <div style="font-size:22px;font-weight:700;color:var(--gold);margin-bottom:6px">${esc(cur.ru)}</div>
          ${maskedCtx ? `<div class="sub" style="font-style:italic;margin-bottom:14px">«${esc(maskedCtx)}»</div>` : ""}
          <div class="row" style="gap:8px">
            <input id="vTypeIn" autocomplete="off" spellcheck="false" placeholder="Напиши по-английски…" style="flex:1;max-width:340px" ${VS.answered ? `value="${esc(VS.answered.text)}" disabled` : ""}>
            ${!VS.answered ? `<button type="button" id="vTypeCheck">Проверить</button>` : ""}
          </div>
          ${VS.answered ? `
            <div class="res ${VS.answered.ok ? "ok" : "bad"}" style="margin-top:12px">
              <b>${VS.answered.ok ? "Верно ✓" : "Правильно: " + esc(cur.en)}</b>
              <button type="button" class="sm ghost" id="vCardSpeak" style="margin-left:8px">🔊</button>
            </div>
            <button type="button" id="vDrillNext" class="big-next-btn ${isLastT ? "done-step" : ""}" style="margin-top:12px">${nextTLabel}</button>` : ""}
        </div>`;
      }
    }

    return `<div class="card">
      <div class="row" style="justify-content:space-between;align-items:center;margin-bottom:12px">
        <div>
          <h2 style="margin:0">🔖 Личный словарь и повторение</h2>
          <div class="sub">Интервальное повторение (Leitner: 1 → 3 → 7 → 14 → 30 дней) · синхронизируется между ПК и Pixel.</div>
        </div>
        <div class="row" style="gap:6px">
          <span class="pill p-acc">Всего: ${all.length}</span>
          ${due.length ? `<span class="pill" style="background:rgba(245,196,81,.2);color:var(--gold);border:1px solid var(--gold-border)">Повторить: ${due.length}</span>` : `<span class="pill p-ok">На сегодня: 0 ✓</span>`}
          <span class="pill p-ok">Выучено: ${learned.length}</span>
        </div>
      </div>
      <div class="row" style="gap:6px;margin-bottom:14px">
        ${subTabs.map(([k, l]) => `<button type="button" class="sm ${VS.sub === k ? "" : "ghost"}" data-vsub="${k}">${l}</button>`).join("")}
      </div>
      ${body}
    </div>`;
  }

  function wireVocab(rerender) {
    document.querySelectorAll("[data-vsub]").forEach((b) => {
      b.onclick = () => {
        const m = b.dataset.vsub;
        if (m === "list") { VS.sub = "list"; rerender(); }
        else { startDrill(m, false); rerender(); }
      };
    });
    const da = document.getElementById("vDrillAll");
    if (da) da.onclick = () => { startDrill(VS.sub, true); rerender(); };

    // Ручное добавление
    const trBtn = document.getElementById("vAddTrBtn");
    if (trBtn) trBtn.onclick = async () => {
      const en = (document.getElementById("vAddEn") || {}).value || "";
      if (!en.trim()) return;
      trBtn.textContent = "⏳";
      const r = await lookupTranslation(en);
      trBtn.textContent = "🌐";
      const ri = document.getElementById("vAddRu");
      if (ri && r.ru) ri.value = r.ru;
    };
    const saveNew = async () => {
      const enIn = document.getElementById("vAddEn");
      const ruIn = document.getElementById("vAddRu");
      if (!enIn) return;
      const en = normEn(enIn.value);
      if (!en) return;
      let ru = ruIn ? ruIn.value.trim() : "";
      let meta = {};
      if (!ru) {
        meta = await lookupTranslation(en);
        ru = meta.ru || "";
      }
      upsertWord({ en, ru: ru || "(без перевода)", ipa: meta.ipa, pos: meta.pos, audio: meta.audio, src: "вручную" });
      rerender();
    };
    const sb = document.getElementById("vAddSaveBtn");
    if (sb) sb.onclick = saveNew;
    const ae = document.getElementById("vAddEn");
    if (ae) ae.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); saveNew(); } };
    const ar = document.getElementById("vAddRu");
    if (ar) ar.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); saveNew(); } };

    // Поиск и фильтры
    const sr = document.getElementById("vSearch");
    if (sr) sr.oninput = () => { VS.q = sr.value; rerender(); const s2 = document.getElementById("vSearch"); if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); } };
    document.querySelectorAll("[data-vfilt]").forEach((b) => { b.onclick = () => { VS.filter = b.dataset.vfilt; rerender(); }; });
    const imp60 = document.getElementById("vImportTop60");
    if (imp60) imp60.onclick = () => {
      const added = importToeflTop60();
      VS.importMsg = added > 0
        ? `Добавлено ${added} новых высокочастотных слов TOEFL 2026! Можно сразу запускать Карточки или Ввод.`
        : "Все 60 базовых академических слов TOEFL 2026 уже есть в твоём словаре ✓";
      rerender();
    };
    document.querySelectorAll("[data-vdeck]").forEach((b) => {
      b.onclick = () => {
        const res = importDeck(b.dataset.vdeck);
        VS.importMsg = res.added > 0
          ? `Колода «${res.title}»: добавлено ${res.added} слов (уже синхронизируется с TOEFL Cards на телефоне!).`
          : `Все слова из колоды «${res.title}» уже есть в твоём словаре ✓`;
        rerender();
      };
    });
    const bulkBtn = document.getElementById("vBulkRun");
    if (bulkBtn) bulkBtn.onclick = async () => {
      const ta = document.getElementById("vBulkText");
      const txt = (ta ? ta.value : "").trim();
      if (!txt) return;
      bulkBtn.disabled = true;
      bulkBtn.textContent = "⏳ Импортирую…";
      const res = await importBulkText(txt, "Импорт Anki / DuoCards");
      VS.importMsg = `Импортировано: +${res.added} слов (дублей пропущено: ${res.skipped}${res.translated ? `, автопереведено: ${res.translated}` : ""}) — синхронизируется с телефоном!`;
      rerender();
    };
    const bulkFile = document.getElementById("vBulkFile");
    if (bulkFile) bulkFile.onchange = () => {
      const f = bulkFile.files && bulkFile.files[0];
      if (!f) return;
      const fr = new FileReader();
      fr.onload = () => {
        const ta = document.getElementById("vBulkText");
        if (ta) ta.value = String(fr.result || "");
      };
      fr.readAsText(f);
    };

    // Список: озвучка, правка, удаление
    document.querySelectorAll("[data-vspeak]").forEach((b) => {
      b.onclick = () => {
        const it = activeItems().find((x) => x.id === b.dataset.vspeak);
        if (it) speakWord(it.en, it.audio);
      };
    });
    document.querySelectorAll("[data-vedit]").forEach((b) => { b.onclick = () => { VS.editingId = b.dataset.vedit; rerender(); }; });
    const ec = document.getElementById("vEditCancel");
    if (ec) ec.onclick = () => { VS.editingId = null; rerender(); };
    document.querySelectorAll("[data-veditsave]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.veditsave;
        const raw = readVocabRaw();
        const i = raw.findIndex((x) => x && x.id === id);
        if (i >= 0) {
          raw[i] = Object.assign({}, raw[i], {
            en: normEn((document.getElementById("vEditEn") || {}).value || raw[i].en),
            ru: ((document.getElementById("vEditRu") || {}).value || raw[i].ru).trim(),
            updatedAt: Date.now(),
          });
          writeVocabRaw(raw);
        }
        VS.editingId = null;
        rerender();
      };
    });
    document.querySelectorAll("[data-vdel]").forEach((b) => { b.onclick = () => { removeWord(b.dataset.vdel); rerender(); }; });

    // Тренажёры
    const cs = document.getElementById("vCardSpeak");
    if (cs) cs.onclick = () => { const cur = currentDrillItem(); if (cur) speakWord(cur.en, cur.audio); };
    const fl = document.getElementById("vCardFlip");
    if (fl) fl.onclick = () => { VS.flipped = true; rerender(); };
    const advanceWord = () => {
      VS.idx++;
      VS.flipped = false;
      VS.answered = null;
      prepQuizOpts();
      rerender();
    };
    const sk = document.getElementById("vDrillSkip");
    if (sk) sk.onclick = advanceWord;
    document.querySelectorAll("[data-vgrade]").forEach((b) => {
      b.onclick = () => {
        if (VS.answered) return;
        const cur = currentDrillItem();
        if (!cur) return;
        const g = b.dataset.vgrade;
        gradeWord(cur.id, g);
        VS.sessionTotal++;
        if (g !== "again") VS.sessionOk++;
        VS.answered = { ok: g !== "again", grade: g };
        rerender();
      };
    });
    document.querySelectorAll("[data-vqopt]").forEach((b) => {
      b.onclick = () => {
        if (VS.answered) return;
        const cur = currentDrillItem();
        if (!cur) return;
        const oi = Number(b.dataset.vqopt);
        const opt = VS.quizOpts[oi];
        const ok = !!(opt && opt.ok);
        VS.answered = { ok, picked: oi };
        gradeWord(cur.id, ok ? "good" : "again");
        VS.sessionTotal++;
        if (ok) VS.sessionOk++;
        rerender();
      };
    });
    const checkType = () => {
      if (VS.answered) return;
      const cur = currentDrillItem();
      const inp = document.getElementById("vTypeIn");
      if (!cur || !inp) return;
      const val = inp.value.trim();
      if (!val) return;
      const ok = normKey(val) === normKey(cur.en);
      VS.answered = { ok, text: val };
      gradeWord(cur.id, ok ? "good" : "again");
      VS.sessionTotal++;
      if (ok) VS.sessionOk++;
      rerender();
    };
    const tc = document.getElementById("vTypeCheck");
    if (tc) tc.onclick = checkType;
    const ti = document.getElementById("vTypeIn");
    if (ti && !VS.answered) {
      setTimeout(() => ti.focus(), 30);
      ti.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); checkType(); } };
    }
    const dn = document.getElementById("vDrillNext");
    if (dn) {
      dn.onclick = advanceWord;
      // Сразу переводим фокус на кнопку «Следующее слово», чтобы работал Enter на клавиатуре
      setTimeout(() => { try { dn.focus({ preventScroll: true }); } catch (e) {} }, 20);
    }
    const vbn = document.getElementById("vBigNext");
    if (vbn && window.ETS_NEXT_ACTION) {
      window.ETS_NEXT_ACTION.wire("vBigNext", "vocab", "", () => {
        startDrill(VS.sub === "list" ? "cards" : VS.sub, true);
        rerender();
      });
    }
  }

  function openReview(mode) {
    const all = activeItems();
    if (!all.length) {
      VS.sub = "list";
      return;
    }
    const m = mode || (VS.sub === "list" ? "cards" : VS.sub);
    const hasDue = all.some((x) => isDue(x, Date.now()));
    startDrill(m, !hasDue);
  }

  return {
    init,
    viewVocab,
    wireVocab,
    openReview,
    wrapWords,
    classifyWordDifficulty,
    legendHtml,
    lookupTranslation,
    upsertWord,
    removeWord,
    gradeWord,
    ensureSrs,
    computeNextSide,
    sideRetention,
    wordRetention,
    wordBucket,
    stepToBox,
    previewIntervals,
    formatIntervalMin,
    formatDueIn,
    isSideDue,
    buildStudyQueue,
    getMaxIntervalDays,
    setMaxIntervalDays,
    getCardDir,
    setCardDir,
    activeItems,
    findById,
    flushNow,
    getFlamesToday,
    readVocabRaw,
    isDue,
    speakWord,
    getVocabStats,
    setTransferredStreak,
    setDailyGoal,
    recordFlame,
    importDeck,
    importBulkText,
    exportTsv,
    dueCount,
    totalCount,
    invalidateCache,
    applyVocabCleanup,
    setOnChanged: (fn) => { _onChanged = fn; },
    hidePopover,
    BUILTIN,
  };
})();
