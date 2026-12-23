/* TOEFL_ADAPTIVE.js — адаптивные контекстные подсказки для Write an Email и Academic Discussion.
   Подстраивает обращение, регистр, цель письма, пункты задания и переходы под КОНКРЕТНОГО адресата
   и ситуацию из текущего задания (а не под шаблон вроде "Dear Mr. Brown" или "First/Second/Finally"). */
window.ETS_ADAPTIVE = (function () {
  "use strict";

  function cleanTo(to) {
    return String(to || "").trim();
  }

  function smartTitle(str) {
    // Поднимает первую букву только у слов в начале или после пробела (не ломает Registrar's, Co-op, QuickFix, HR!)
    return String(str || "")
      .trim()
      .split(/\s+/)
      .map((w) => (w && /^[a-z]/.test(w) ? w[0].toUpperCase() + w.slice(1) : w))
      .join(" ");
  }

  function detectEmailContext(it) {
    const to = cleanTo(it.to);
    const subj = String(it.subject || "").trim();
    const sit = String(it.situation || "").trim();
    const lowTo = to.toLowerCase();
    const lowSit = sit.toLowerCase();

    let register = "Полуформальный / деловой";
    let greetings = [];
    let greetNotes = [];
    let closing = "Best regards,\nYahor";

    const addG = (g, note) => {
      if (g && !greetings.includes(g)) {
        greetings.push(g);
        greetNotes.push(note);
      }
    };

    const NOT_PERSON_LAST = /^(classmates|everyone|students|group|team|editor|manager|coordinator|administration|management|office|desk|support|service|center|centre|department|committee|jury|lab|fablab|shop|store|bakery|cafe|bistro|restaurant|hotel|hostel|clinic|gym|club|society|orchestra|library|museum|studio|salon|corner|laundry|airline|airlines|delivery|repair|cleaners|florist|workshop|storeroom|storage|admin|hr|lead|chair|supervisor|director|advisor|adviser|technician|organizer|organiser|host|reception|concierge|maintainer|recruiter|founder|client|mentor|coworker|roommate|classmate|partner|tenant|landlord|nutritionist|librarian|driver|staff|share|found|admissions|insurance|supplier|provider|council|board|union|kitchen|press|media|room|helpdesk|bank|pharmacy|station|airport|transit|post)$/i;

    const titleMatch = to.match(/\b(Mr\.?|Ms\.?|Mrs\.?|Dr\.?|Prof\.?|Professor)\s+([A-Z][a-zA-Z'-]+)/);
    const rolePersonMatch = to.match(/^(.+?)\s+([A-Z][a-z]{2,14})$/);
    const IS_HUMAN_ROLE = /\b(roommate|classmate|partner|teammate|coworker|colleague|friend|neighbor|neighbour|flatmate|peer|tenant|tutor|instructor|assistant|mentor|manager|recruiter|founder|client|supervisor|lead|leader|coach|coordinator|advisor|adviser|director|editor|owner|developer|engineer|representative|member|student|captain|president)$/i;

    // 1. В адресате есть титул + фамилия (например, "Mr. Williams" или "Landlord Mr. Kovacs")
    if (titleMatch) {
      const person = `${titleMatch[1]} ${titleMatch[2]}`;
      register = "Формальный (личное обращение по фамилии)";
      addG(`Dear ${person},`, `«Уважаемый(ая) ${person},» — всегда обращаемся по фамилии, без должности (без Landlord)`);
      closing = "Sincerely,\nYahor Biarhovin";
    }
    // 2. Одно имя (Kevin, Maria, Alex)
    else if (/^[A-Z][a-z]{2,14}$/.test(to) && !NOT_PERSON_LAST.test(to)) {
      register = "Дружелюбно-деловой (знакомый / коллега)";
      addG(`Hi ${to},`, `«Привет, ${to},» — естественно для знакомого, однокурсника или коллеги`);
      addG(`Dear ${to},`, `«Дорогой(ая) ${to},» — чуть более вежливый нейтральный вариант`);
      closing = "Best,\nYahor";
    }
    // 3. Роль + личное имя (Roommate Daniel, Classmate Clara, HR Recruiter Elena, Mentor James, TA Maya...)
    else if (rolePersonMatch && IS_HUMAN_ROLE.test(rolePersonMatch[1].trim()) && !NOT_PERSON_LAST.test(rolePersonMatch[2]) && !lowTo.includes("@")) {
      const roleLow = rolePersonMatch[1].toLowerCase();
      const fname = rolePersonMatch[2];
      const isPeer = /roommate|classmate|friend|neighbor|neighbour|partner|teammate|coworker|colleague|flatmate|peer|buddy|student|tenant/i.test(roleLow);
      if (isPeer) {
        register = "Дружелюбно-деловой (ровесник / коллега)";
        addG(`Hi ${fname},`, `«Привет, ${fname},» — на английском не пишут «Dear Roommate ${fname}», просто имя!`);
        addG(`Hello ${fname},`, `«Здравствуй, ${fname},» — чуть спокойнее и нейтральнее`);
        closing = "Best,\nYahor";
      } else {
        register = "Вежливый деловой (по имени)";
        addG(`Dear ${fname},`, `«Уважаемый(ая) ${fname},» — корректно, без нагромождения должности перед именем`);
        addG(`Hello ${fname},`, `«Здравствуйте, ${fname},» — современный деловой тон`);
        closing = "Best regards,\nYahor";
      }
    }
    // 4. Группа однокурсников / студентов
    else if (/\b(classmates|everyone|students|group|teammates)\b/i.test(lowTo) && !lowTo.includes("@")) {
      register = "Нейтральный (обращение к группе)";
      addG("Hi everyone,", "«Привет всем,» — лучший вариант для письма группе однокурсников");
      addG(`Dear ${smartTitle(to)},`, `«Уважаемые ${smartTitle(to)},» — чуть более официально`);
      closing = "Best,\nYahor";
    }
    // 5. Email-адрес вида role@domain.com (НИКОГДА не лепим склеенный домен без пробелов!)
    else if (lowTo.includes("@")) {
      register = "Формальный (организация / отдел)";
      const [localPart, domainPart] = to.split("@");
      const localLow = localPart.toLowerCase();
      const domKey = domainPart.split(".")[0].toLowerCase();

      if (localLow.includes("editor")) {
        addG("Dear Editor,", "«Уважаемый редактор,» — ты пишешь редактору (из адреса editor@), идеальный вариант ETS!");
        addG("Dear Editorial Team,", "«Уважаемая редакция,» — универсально, если не знаешь конкретного человека");
        if (domKey === "sunshinepoetrymagazine") {
          addG("Dear Sunshine Poetry Magazine Team,", "«Уважаемая команда журнала Sunshine Poetry Magazine,» — с пробелами");
        }
      } else if (localLow.includes("sales")) {
        addG("Dear Sales Team,", "«Уважаемый отдел продаж,» — из адреса sales@");
        addG("Dear Customer Support Team,", "«Уважаемая служба поддержки,» — запасной вариант");
      } else if (localLow.includes("mentor")) {
        addG("Dear Mentoring Coordinator,", "«Уважаемый координатор программы наставничества,» — из адреса mentoring@");
        addG("Dear Engineering Faculty Team,", "«Уважаемая команда инженерного факультета,» — альтернатива");
      } else if (localLow.includes("event")) {
        addG("Dear Events Team,", "«Уважаемая команда организаторов,» — из адреса events@");
        addG("Dear Event Organizers,", "«Уважаемые организаторы мероприятия,» — альтернатива");
      } else if (localLow.includes("international")) {
        addG("Dear International Office,", "«Уважаемый международный отдел,» — из адреса international@");
        addG("Dear Admissions Team,", "«Уважаемая приёмная комиссия,» — альтернатива");
      } else if (localLow.includes("summer") || localLow.includes("program")) {
        addG("Dear Program Coordinator,", "«Уважаемый координатор программы,» — из адреса программы");
        addG("Dear Admissions Committee,", "«Уважаемая приёмная комиссия,» — альтернатива");
      } else if (localLow.includes("open.day") || localLow.includes("admissions")) {
        addG("Dear Admissions Coordinator,", "«Уважаемый координатор приёмной комиссии,» — лучший вариант");
        addG("Dear Physics Department Team,", "«Уважаемая команда кафедры физики,» — альтернатива");
      } else if (localLow.includes("hello") || localLow.includes("info") || localLow.includes("support")) {
        if (domKey === "hackathon") {
          addG("Dear Hackathon Team,", "«Уважаемая команда хакатона,» — из адреса hackathon.by");
          addG("Dear Hackathon Organizers,", "«Уважаемые организаторы хакатона,» — альтернатива");
        } else {
          addG("Dear Support Team,", "«Уважаемая команда поддержки,» — безопасно и естественно");
          addG("Dear Sir or Madam,", "«Уважаемые дамы и господа,» — строгий официальный вариант");
        }
      } else {
        const roleClean = smartTitle(localPart.replace(/[._-]+/g, " "));
        addG(`Dear ${roleClean} Team,`, `«Уважаемая команда ${roleClean},» — взято из начала адреса ${localPart}@`);
        addG("Dear Sir or Madam,", "«Уважаемые дамы и господа,» — официальный запасной вариант");
      }
      closing = "Thank you for your time and assistance.\nBest regards,\nYahor";
    }
    // 6. Должность или организация без @ (строгие границы слов \b, без дублей Team/Manager!)
    else if (to) {
      register = "Формальный (должность / организация)";
      const titled = smartTitle(to);
      const isAlreadyRoleOrDept = /\b(manager|coordinator|technician|organizer|organiser|host|reception|concierge|admin|desk|office|department|center|centre|committee|jury|support|service|lab|fablab|room|storeroom|lead|chair|supervisor|director|advisor|adviser|driver|staff|team|administration|management|nutritionist|librarian|counselor|coach|owner|landlord|maintainer|recruiter|founder|editor|keeper|secretary|registrar|dean|admissions|helpdesk|found)\b/i.test(lowTo);
      const isVenue = /\b(bakery|cafe|coffee shop|restaurant|bistro|hotel|hostel|shop|store|museum|library|club|gym|clinic|studio|laundry|cleaners|florist|bank|pharmacy|airline|airlines|cinema|theater|theatre|salon|kitchen|delivery|repair)\b/i.test(lowTo);

      if (isVenue && !isAlreadyRoleOrDept) {
        addG(`Dear ${titled} Team,`, `«Уважаемая команда ${titled},» — самый естественный и современный вариант`);
        addG(`Dear ${titled} Manager,`, `«Уважаемый менеджер ${titled},» — идеально, если просишь возврат/решение проблемы`);
      } else {
        addG(`Dear ${titled},`, `«Уважаемый(ая) ${titled},» — прямое вежливое обращение к указанному адресату`);
        addG("Dear Sir or Madam,", "«Уважаемые дамы и господа,» — официальный вариант, если имя неизвестно");
      }
      closing = "Thank you for your time.\nBest regards,\nYahor";
    } else {
      addG("Dear Manager,", "«Уважаемый менеджер,» — нейтральное обращение");
      addG("Dear Sir or Madam,", "«Уважаемые дамы и господа,» — официальный запасной вариант");
    }

    // Определяем коммуникативную цель по ситуации, чтобы подсказать живое начало (а не один шаблон)
    let openingHint = subj
      ? `I am writing regarding "${subj}".`
      : "I am writing to share a quick update and ask for your help.";
    let askHint = "Could you please let me know if this works for you?";

    if (/thank|appreciat|informative|liked it/i.test(lowSit)) {
      openingHint = "I am writing to thank you for the recent session and ask a quick follow-up question.";
      askHint = "Would it be possible for you to share any additional resources or recommendations?";
    } else if (/disappointed|problem|issue|concern|maintenance|not been participating/i.test(lowSit)) {
      openingHint = subj
        ? `I am writing to follow up on ${subj.toLowerCase()} and explain what happened.`
        : "I am writing to bring a recent issue to your attention and suggest a practical solution.";
      askHint = "Could you let me know how we can resolve this by [specific day/time]?";
    } else if (/invite|study group/i.test(lowSit)) {
      openingHint = "I am organizing a group for our upcoming exam and would love for you to join us.";
      askHint = "Please let me know by [day] if you can make it so I can book a room.";
    } else if (/recommend|business trip/i.test(lowSit)) {
      openingHint = "I heard you recently visited the city for work, and I would really appreciate your advice before my trip.";
      askHint = "Could you share a couple of suggestions when you have a moment this week?";
    } else if (/borrow|workspace|schedule conflict|register|apply|order|mentor/i.test(lowSit)) {
      openingHint = subj
        ? `I am writing regarding ${subj.toLowerCase()}.`
        : "I am writing to ask about the arrangements and clarify a few details.";
      askHint = "Would it be possible to confirm this by [day/date]?";
    }

    // Извлекаем реальные пункты задания из it.bullets или из текста ситуации
    let requirements = [];
    if (Array.isArray(it.bullets) && it.bullets.length) {
      requirements = it.bullets.map((b) => String(b).trim()).filter(Boolean);
    } else {
      // Ищем конструкцию "Explain ..., request ..., and ask ..." в ситуации
      const tail = sit.split(/write (?:an email )?to [^.]+\./i)[1] || sit;
      const parts = tail
        .replace(/In your email,?\s*/i, "")
        .replace(/do the following:?\s*/i, "")
        .split(/,\s*(?:and\s+)?|\.\s+/)
        .map((s) => s.replace(/^and\s+/i, "").replace(/\.$/, "").trim())
        .filter((s) => s.length > 10);
      requirements = parts.slice(0, 3);
    }

    if (!requirements.length) {
      requirements = [
        "Объяснить контекст и суть ситуации",
        "Дать конкретную деталь / предложение",
        "Сформулировать понятную просьбу или вопрос",
      ];
    }

    return {
      register,
      greetings,
      greetNotes,
      openingHint,
      requirements,
      askHint,
      closing,
    };
  }

  function detectDiscussionContext(it) {
    const comments = Array.isArray(it.comments) ? it.comments : [];
    const names = [];
    comments.forEach((c) => {
      const m = String(c).match(/^([A-Z][a-z]+)\s*[:—-]/);
      if (m) names.push(m[1]);
    });
    const peerA = names[0] || "the first student";
    const peerB = names[1] || "the other student";

    return {
      register: "Академическая дискуссия (университетский форум)",
      peerA,
      peerB,
      steps: [
        {
          k: "stance",
          label: "Чёткая позиция в 1-м предложении",
          sample: "In my view, [твоя позиция], primarily because [главная причина].",
        },
        {
          k: "engage",
          label: `Живая реакция на ${peerA}${names[1] ? " / " + peerB : ""}`,
          sample: `While ${peerA} makes a valid point about …, I think this overlooks …`,
        },
        {
          k: "example",
          label: "Свой конкретный аргумент + пример (не повтор чужого!)",
          sample: "For instance, in my own experience with …, this led to …",
        },
        {
          k: "wrap",
          label: "Короткий вывод (1 фраза)",
          sample: "For these reasons, … is the more practical approach overall.",
        },
      ],
    };
  }

  /* Живой индикатор прогресса БЕЗ привязки к шаблонным словам First/Second/Finally:
     проверяет естественные признаки структуры (приветствие, объём, абзацы, просьба/вопрос, подпись). */
  function liveEmailStatus(text, ctx) {
    const t = String(text || "").trim();
    const wc = (t.match(/[A-Za-z']+/g) || []).length;
    const lines = t.split(/\n+/).map((s) => s.trim()).filter(Boolean);
    const hasGreeting = /^(dear|hi|hello|good morning|good afternoon|to whom)/i.test(t);
    const hasQuestionOrRequest = /\?|could you|would it be|can you|please |i would appreciate|let me know|would you/i.test(t);
    const hasClosing = /(best regards|sincerely|kind regards|regards|best,|thank you|thanks,|yours truly|look forward)/i.test(t);
    const hasBody = wc >= 55;
    const goodLength = wc >= 95 && wc <= 170;

    return {
      wc,
      checks: [
        { label: `Приветствие (${ctx.greetings[0]})`, ok: hasGreeting },
        { label: "Основная часть и раскрытие пунктов (95–150 слов)", ok: goodLength, partial: hasBody && !goodLength },
        { label: "Конкретная просьба / вопрос адресату", ok: hasQuestionOrRequest },
        { label: "Вежливое закрытие и подпись", ok: hasClosing },
      ],
    };
  }

  function liveDiscStatus(text, ctx) {
    const t = String(text || "").trim();
    const wc = (t.match(/[A-Za-z']+/g) || []).length;
    const sents = t.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 5);
    const hasStance = sents.length >= 1 && wc >= 15;
    const hasPeerRef =
      (ctx.peerA !== "the first student" && new RegExp("\\b" + ctx.peerA + "\\b", "i").test(t)) ||
      (ctx.peerB !== "the other student" && new RegExp("\\b" + ctx.peerB + "\\b", "i").test(t)) ||
      /(other student|classmate|point about|argument|agree|disagree|while |although )/i.test(t);
    const hasSupport = /(because|since|for example|for instance|such as|when i|in my|this helps|this leads|as a result)/i.test(t);
    const goodLength = wc >= 100 && wc <= 180;

    return {
      wc,
      checks: [
        { label: "Чёткая позиция в начале", ok: hasStance },
        { label: `Связь с аргументом (${ctx.peerA})`, ok: hasPeerRef },
        { label: "Причина и конкретный пример", ok: hasSupport },
        { label: "Объём академического поста (100–150 слов)", ok: goodLength, partial: wc >= 65 && !goodLength },
      ],
    };
  }

  function buildAdaptiveDraft(kind, it) {
    if (kind === "email") {
      const ctx = detectEmailContext(it);
      return `${ctx.greetings[0]}\n\n${ctx.openingHint}\n\n[Пункт 1: ${ctx.requirements[0] || "опиши ситуацию"}]\n\n[Пункт 2: ${ctx.requirements[1] || "добавь детали"}]\n\n[Пункт 3: ${ctx.requirements[2] || ctx.askHint}]\n\n${ctx.closing}`;
    }
    const ctx = detectDiscussionContext(it);
    return `In my view, [твоя чёткая позиция], mainly because [главная причина].\n\nWhile ${ctx.peerA} raises a good point about …, I believe [твой новый аргумент]. For example, [конкретный пример из жизни или учёбы].\n\nTherefore, [короткий итог в 1 фразу].`;
  }

  /* =========================================================================
     ПОШАГОВЫЕ ПРОСТЫЕ АДАПТИВНЫЕ ПОДСКАЗКИ (для кнопки «💡 Подсказка»)
     Возвращает массив шагов: для каждого — 3 простых варианта именно под ЭТУ тему и счётчик +N слов!
     ========================================================================= */
  function countWords(s) {
    return (String(s || "").replace(/\[[^\]]*\]/g, "").match(/[A-Za-z']+/g) || []).length;
  }

  function opt(en, ru, mode) {
    return { en, ru, words: countWords(en), mode: mode || "append" };
  }

  function cleanBulletTail(b) {
    return String(b || "")
      .replace(/^(mention|explain|request|ask|ask whether|ask if|thank them for|thank|suggest|apologize for|apologize|describe|confirm|offer|invite|state|share|tell them about|tell)\s+/i, "")
      .replace(/\.$/, "")
      .trim();
  }

  function optionsForBullet(bullet, idx) {
    const raw = String(bullet || "").trim();
    const low = raw.toLowerCase();
    const tail = cleanBulletTail(raw);
    const shortTail = tail.length > 55 ? tail.slice(0, 52) + "…" : tail;
    const lead = idx === 0 ? "" : idx === 1 ? "Also, " : "In addition, ";

    if (/^thank/i.test(low)) {
      return [
        opt(`First of all, I want to thank you very much for ${shortTail || "[за что именно]"}.`, "Тёплая благодарность за этот пункт", "append"),
        opt(`Thank you so much for ${shortTail || "[за помощь/доставку]"} — it really helped us.`, "Живая благодарность + эффект", "append"),
        opt(`I really appreciate your effort with ${shortTail || "[деталь]"}.`, "Коротко и вежливо", "append"),
      ];
    }
    if (/^apolog/i.test(low)) {
      return [
        opt(`I am really sorry for ${shortTail || "[что случилось]"} and any trouble this caused.`, "Искреннее простое извинение", "append"),
        opt(`Please accept my apologies for the delay regarding ${shortTail || "[ситуация]"}.`, "Чуть более официально", "append"),
        opt(`Sorry about ${shortTail || "[проблема]"} — it will not happen again.`, "Просто и по-дружески", "append"),
      ];
    }
    if (/^ask (whether|if)|whether /i.test(low)) {
      return [
        opt(`${lead}Could you please let me know whether ${shortTail || "[вопрос без does/is впереди]"}?`, "Идеальный вежливый косвенный вопрос (whether)", "append"),
        opt(`I would also like to ask if ${shortTail || "[суть вопроса]"}.`, "Очень простой и естественный вариант", "append"),
        opt(`Could you quickly check whether it is possible to [действие]?`, "Универсальный вариант", "append"),
      ];
    }
    if (/^ask/i.test(low)) {
      return [
        opt(`${lead}Could you please tell me more about ${shortTail || "[деталь]"}?`, "Вежливый вопрос (+9 слов)", "append"),
        opt(`I would also like to know ${shortTail || "[что именно уточнить]"}.`, "Простая формула без лишних слов", "append"),
        opt(`Can you let me know when you have a chance about ${shortTail || "[тема]"}?`, "Чуть мягче и проще", "append"),
      ];
    }
    if (/^request|ask for|refund|earlier|extension|reschedul|change|replace/i.test(low)) {
      return [
        opt(`${lead}I would really appreciate it if you could arrange ${shortTail || "[что просишь]"}.`, "Сильная простая просьба (Band 5.5–6.0!)", "append"),
        opt(`Would it be possible for me to get ${shortTail || "[что именно]"}?`, "Очень вежливо и естественно", "append"),
        opt(`Could you please help me with ${shortTail || "[просьба]"}?`, "Коротко и понятно", "append"),
      ];
    }
    if (/^explain|describe|damage|problem|issue|reason|why/i.test(low)) {
      return [
        opt(`${lead}I wanted to explain that ${shortTail || "[что именно произошло]"}.`, "Спокойное и чёткое объяснение", "append"),
        opt(`Unfortunately, when we checked it, [опиши 1 конкретный факт].`, "Сразу даёт живую конкретику (ETS это любит!)", "append"),
        opt(`The main reason for this is that [твоя простая причина].`, "Готовая простая связка (+9 слов)", "append"),
      ];
    }
    if (/^suggest|propose|offer|recommend|idea|solution/i.test(low)) {
      return [
        opt(`${lead}Maybe we could solve this by [твоё простое предложение — глагол с -ing].`, "Мягкое и практичное предложение", "append"),
        opt(`If that works for you, I would be happy to [что ты готов сделать].`, "Проактивный и вежливый тон", "append"),
        opt(`One easy idea might be to [простой шаг].`, "Коротко и дружелюбно", "append"),
      ];
    }
    // Универсальный вариант для mention / share / state / invite / др.
    return [
      opt(`${lead}I wanted to mention ${shortTail || "[деталь по этому пункту]"}.`, "Простое и естественное начало", "append"),
      opt(`To give you a bit of background, [1 короткое предложение по сути].`, "Даёт контекст и сразу +9 слов", "append"),
      opt(`For this part, [твоя простая мысль с конкретной датой или числом].`, "Добавь дату/время — ETS любит детали", "append"),
    ];
  }

  function getStepHints(kind, it, text) {
    const t = String(text || "").trim();
    const wc = countWords(t);
    const sents = t.split(/[.!?\n]+/).map((s) => s.trim()).filter((s) => s.length > 6);

    if (kind === "email") {
      const ctx = detectEmailContext(it);
      const subj = String(it.subject || "").trim();
      const subjLow = subj ? subj.charAt(0).toLowerCase() + subj.slice(1) : "this matter";
      const isFriendly = /дружелюбно|группе/i.test(ctx.register);

      const greetOpts = ctx.greetings.slice(0, 3).map((g, i) =>
        opt(g, (ctx.greetNotes && ctx.greetNotes[i]) || (i === 0 ? "Лучший вариант именно для этого адресата" : "Альтернативное вежливое обращение"), "greet")
      );
      if (greetOpts.length < 2) {
        greetOpts.push(opt(isFriendly ? "Hello there," : "Dear Manager,", "Запасной нейтральный вариант", "greet"));
      }
      if (isFriendly && !greetOpts.some((x) => /hope you/i.test(x.en))) {
        greetOpts.push(opt(`${ctx.greetings[0]}\n\nI hope you are doing well and having a great week.`, "Приветствие + тёплая строка (+12 слов!)", "greet"));
      }

      const openOpts = [
        opt(isFriendly
          ? `I wanted to send you a quick message about ${subjLow}.`
          : `I am writing to ask for some information about ${subjLow}.`, "Простая и точная цель письма", "append"),
        opt(ctx.openingHint, "Адаптировано под тон задания", "append"),
        opt(`I am sending you this email regarding ${subjLow} to share a quick update.`, "Универсально и делово", "append"),
      ];

      // Приветствие засчитывается только когда дописано целиком (есть запятая или перенос строки после 2+ слов!)
      const hasGreet = /^(dear|hi|hello|good morning|good afternoon|to whom)\s+[^,\n]{2,}(?:,|\n)/i.test(t);
      const hasOpen = sents.length >= 2 && wc >= 14;
      const hasB1 = wc >= 34;
      const hasB2 = wc >= 58;
      const hasB3 = wc >= 82;
      const hasAsk = /\?|could you|would it be|can you|please let me know|i would really appreciate|reply/i.test(t) && wc >= 60;
      const hasClose = /(best regards|sincerely|kind regards|best,|yours truly|look forward)/i.test(t);

      const reqs = ctx.requirements.slice(0, 3);
      const steps = [
        { title: "Приветствие", goalRu: `Кому пишем: ${it.to || "адресату"} (${ctx.register}).`, done: hasGreet, options: greetOpts },
        { title: "Цель письма", goalRu: "Сразу в 1-й фразе скажи, зачем пишешь — экзаменатор проверяет это первым.", done: hasOpen, options: openOpts },
        { title: "Пункт 1", goalRu: `Раскрой по смыслу: «${reqs[0] || "главная деталь"}».`, done: hasB1, options: optionsForBullet(reqs[0], 0) },
        { title: "Пункт 2", goalRu: `Раскрой по смыслу: «${reqs[1] || "вторая деталь"}».`, done: hasB2, options: optionsForBullet(reqs[1], 1) },
        { title: "Пункт 3", goalRu: `Раскрой по смыслу: «${reqs[2] || "третья деталь"}».`, done: hasB3, options: optionsForBullet(reqs[2], 2) },
        {
          title: "Просьба / срок",
          goalRu: "Вежливо попроси об ответе и (если уместно) укажи простой срок.",
          done: hasAsk,
          options: [
            opt(ctx.askHint, "Подходит под эту ситуацию", "append"),
            opt("Please let me know if you need any more details from me.", "Очень полезная и вежливая (+11 слов)", "append"),
            opt("If possible, could you please reply to me before Friday afternoon?", "Мягкий срок (поменяй день недели)", "append"),
          ],
        },
        {
          title: "Финал и подпись",
          goalRu: "Поблагодари и закрой письмо — это сразу даёт +12–16 лёгких слов!",
          done: hasClose,
          options: [
            opt(isFriendly
              ? "Thanks so much for your help!\n\nBest,\nYahor"
              : "Thank you very much for your time and help. I look forward to hearing from you soon.\n\nBest regards,\nYahor", "Золотой финал TOEFL (+18 слов!)", "append"),
            opt(ctx.closing, "Классический короткий финал", "append"),
            opt("I really appreciate your quick help with this.\n\nKind regards,\nYahor", "Тёплый и аккуратный вариант", "append"),
          ],
        },
      ];
      let activeIdx = steps.findIndex((s) => !s.done);
      if (activeIdx < 0) activeIdx = steps.length - 1;
      return { steps, activeIdx, ctx, wc, targetMin: 105, targetMax: 150 };
    }

    // ACADEMIC DISCUSSION (5 шагов)
    const ctx = detectDiscussionContext(it);
    const hasStance = wc >= 16;
    const hasPeer = (ctx.peerA !== "the first student" && new RegExp("\\b" + ctx.peerA + "\\b", "i").test(t)) ||
      (ctx.peerB !== "the other student" && new RegExp("\\b" + ctx.peerB + "\\b", "i").test(t)) ||
      /agree|makes a good point|while |disagree/i.test(t);
    const hasReason = wc >= 50 && /(reason|because|since|important|another|also)/i.test(t);
    const hasEx = /(for example|for instance|such as|experience|in my life|when i)/i.test(t);
    const hasWrap = wc >= 95 && /(for these reasons|for all of these|overall|therefore|in conclusion|in short)/i.test(t);

    const steps = [
      {
        title: "Твоя позиция",
        goalRu: "В 1-й же фразе ясно скажи, какую сторону выбираешь (не сиди на двух стульях!).",
        done: hasStance,
        options: [
          opt("In my opinion, the better choice here is clearly [твоя позиция].", "Самый простой и чёткий старт", "append"),
          opt("I strongly believe that [кто] should [что делать] because [главный плюс].", "Уверенный тезис сразу с причиной", "append"),
          opt("Overall, I think [твоя позиция] is much more helpful in everyday life.", "Очень естественно и просто", "append"),
        ],
      },
      {
        title: `Реакция на ${ctx.peerA}`,
        goalRu: `Упомяни ${ctx.peerA}${ctx.peerB !== "the other student" ? " или " + ctx.peerB : ""} по имени и коротко свяжи со своей мыслью.`,
        done: hasPeer,
        options: [
          opt(`I agree with ${ctx.peerA} that [1 их мысль], and I would also like to add that [твоё дополнение].`, "Согласие + своя мысль (+14 слов!)", "append"),
          opt(`While ${ctx.peerA} makes a good point, I still think that [почему ты видишь иначе].`, "Вежливое несогласие (+11 слов)", "append"),
          opt(`Unlike ${ctx.peerB !== "the other student" ? ctx.peerB : ctx.peerA}, I believe that [твой взгляд] matters much more.`, "Чёткое противопоставление", "append"),
        ],
      },
      {
        title: "Главная причина",
        goalRu: "Добавь свою причину (не повторяй слово в слово аргументы студентов!).",
        done: hasReason,
        options: [
          opt("The main reason I feel this way is that [объясни простыми словами].", "Идеальная фраза (+9 слов)", "append"),
          opt("In addition to that, it helps people save a lot of time and effort.", "Плюс про время и силы (+14 слов)", "append"),
          opt("In the long run, the benefits are much bigger than the small downsides.", "Взрослая простая фраза (+13 слов)", "append"),
        ],
      },
      {
        title: "Простой пример",
        goalRu: "Приведи 1 короткий, живой пример из учёбы или обычной жизни.",
        done: hasEx,
        options: [
          opt("For example, in my own experience as a student, [что случилось у тебя].", "Личный пример (+10 слов — ETS обожает!)", "append"),
          opt("To give a simple example from everyday life, when people [действие], they [результат].", "Универсальный пример (+12 слов)", "append"),
          opt("As a result, it becomes much easier to [полезный итог].", "Показывает результат примера", "append"),
        ],
      },
      {
        title: "Короткий вывод",
        goalRu: "Закрой ответ одной ясной финальной фразой.",
        done: hasWrap,
        options: [
          opt("For all of these reasons, I definitely think [повтори выбор своими словами].", "Чистая концовка (+9 слов)", "append"),
          opt("Therefore, [твоя позиция] is the smartest and most practical option overall.", "Академично и просто (+10 слов)", "append"),
          opt("That is why I fully support this idea.", "Если осталось мало времени", "append"),
        ],
      },
    ];
    let activeIdx = steps.findIndex((s) => !s.done);
    if (activeIdx < 0) activeIdx = steps.length - 1;
    return { steps, activeIdx, ctx, wc, targetMin: 105, targetMax: 160 };
  }

  /* Словарь сильных нативных филлеров и связок Band 6.0 для подсветки и разбора в идеальном тексте */
  const BAND6_FILLER_BANK = [
    { rx: /\bI(?:'m| am) writing to (?:inquire|ask|let you know|follow up|request|thank you)[^.,;!?]{0,42}/i, role: "Живой деловой старт — сразу задаёт цель письма и естественный тон (Band 6.0)" },
    { rx: /\bTo give you (?:a bit of |some )?(?:quick )?context\b/i, role: "Нативный филлер-переход: плавно вводит детали без школьного «First, Second»" },
    { rx: /\bSpecifically,\b/i, role: "Связка-усилитель: сигнализирует экзаменатору, что дальше идёт конкретика" },
    { rx: /\bWould it be possible (?:for you )?to\b/i, role: "Вежливая модальная просьба (сразу +балл за Register и Grammar)" },
    { rx: /\bCould you (?:please )?let me know (?:whether|if|when|what|how|where)\b/i, role: "Косвенный вопрос (прямой порядок слов после when/whether — золотой маркер Band 6.0!)" },
    { rx: /\bIf possible,\b/i, role: "Мягкий деловой филлер вежливости — снимает резкость просьбы" },
    { rx: /\bTo make (?:things|this) as convenient as possible\b/i, role: "Взрослая дипломатичная формула — резко выделяет письмо на 5.5–6.0" },
    { rx: /\bIn light of this,\b|\bWith that in mind,\b/i, role: "Сильная логическая связка причины и следующего шага (Cohesion 6.0)" },
    { rx: /\bPlease let me know if you need any (?:additional|further) (?:information|details)\b/i, role: "Готовый естественный филлер перед подписью (+11 слов без воды)" },
    { rx: /\bI(?:'d| would) (?:really |greatly )?appreciate (?:your|it if)\b/i, role: "Вежливая благодарность/просьба уровня C1" },
    { rx: /\bIn my view,\b|\bFrom my perspective,\b/i, role: "Уверенная академическая позиция с 1-й строки (живее, чем шаблонное I think)" },
    { rx: /\bWhile [A-Z][a-z]+ (?:raises|makes) a (?:valid|fair|good) point\b/i, role: "Зрелая реакция на однокурсника с уступкой (главный маркер Band 6.0 в Discussion)" },
    { rx: /\bI agree with [A-Z][a-z]+ that\b/i, role: "Живое включение в учебную дискуссию по имени" },
    { rx: /\bOn top of that,\b|\bBeyond that,\b|\bIn addition to this,\b/i, role: "Плавный нативный переход ко 2-му аргументу" },
    { rx: /\bA clear example of this\b|\bFor instance,\b|\bTo give a concrete example,\b/i, role: "Маркер конкретного примера — закрывает ось Development на максимум" },
    { rx: /\bAdmittedly,\b|\bOf course, there may be\b/i, role: "Зрелая оговорка (concession) — отличает 6.0 от плоского «только за»" },
    { rx: /\bFor all of these reasons,\b|\bAll things considered,\b/i, role: "Спокойный уверенный финал без обрыва текста" },
  ];

  function extractFillers(text, tab) {
    const src = String(text || "");
    const found = [];
    const seen = new Set();
    for (const item of BAND6_FILLER_BANK) {
      const m = src.match(item.rx);
      if (m && m[0]) {
        const phr = m[0].trim();
        const key = phr.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          found.push({ phrase: phr, role: item.role });
        }
      }
      if (found.length >= 5) break;
    }
    return found;
  }

  /* Превращает пункт задания Email в естественное развёрнутое предложение Band 6.0 */
  function idealBulletSentence(req, idx, ctx) {
    const s = String(req || "").trim().replace(/\.$/, "");
    const low = s.toLowerCase();
    if (/^explain why\b/i.test(low)) {
      const rest = s.replace(/^explain why\s+/i, "").replace(/\byou\b/gi, "I").replace(/\byour\b/gi, "my");
      return `To give you a bit of context, the main reason ${rest} is that it is required before I can complete the process by the end of this week.`;
    }
    if (/lease start|start date|when your lease|move[- ]in/i.test(low)) {
      return `Specifically, my lease began on September 1st for Apartment 4B, and my tenancy agreement is currently active for the full academic year.`;
    }
    if (/^mention\b|^state\b|^introduce\b|^describe\b|^share\b/i.test(low)) {
      const rest = s.replace(/^(?:mention|state|introduce|describe|share)\s+/i, "").replace(/\byou\b/gi, "I").replace(/\byour\b/gi, "my");
      return `Specifically, I wanted to share a clear detail regarding ${rest}, so that everything is straightforward on your side.`;
    }
    if (/stop by|pick up|drop by|get it signed|meet/i.test(low)) {
      return `To make this as convenient as possible, could you please let me know when I could stop by to get this taken care of? I am free either Thursday afternoon after 2:00 p.m. or Friday morning between 9:00 and 11:30 a.m.`;
    }
    if (/^ask\s+(?:whether|if|when|where|what|how|which|who)\b/i.test(low)) {
      const m = s.match(/^ask\s+(whether|if|when|where|what|how|which|who)\s+(.+)$/i);
      const clause = (m[2] || "").replace(/\byou\b/gi, "I").replace(/\byour\b/gi, "my");
      return `With that in mind, could you please let me know ${m[1].toLowerCase()} ${clause}?`;
    }
    if (/^ask\b/i.test(low)) {
      const rest = s.replace(/^ask\s+(?:about|for)?\s*/i, "").replace(/\byou\b/gi, "I").replace(/\byour\b/gi, "my");
      return `With that in mind, would it be possible to clarify ${rest} so I can plan accordingly?`;
    }
    if (/^offer\b|^suggest\b|^propose\b/i.test(low)) {
      const rest = s.replace(/^(?:offer|suggest|propose)\s+/i, "").replace(/\byou\b/gi, "I").replace(/\byour\b/gi, "my");
      return `To make things as convenient as possible, I would be happy to arrange ${rest} — for example, on Thursday at 3:00 p.m. or Friday at 10:00 a.m.`;
    }
    if (/^explain\b/i.test(low)) {
      const rest = s.replace(/^explain\s+/i, "").replace(/\byou\b/gi, "I").replace(/\byour\b/gi, "my");
      return `${idx === 0 ? "To give you a bit of context, " : "In addition to this, "}I wanted to briefly explain ${rest} so you have the complete picture.`;
    }
    return `${idx === 0 ? "To give you a bit of context, " : "Specifically, "}I wanted to address ${s.toLowerCase()} in detail and confirm the best next step.`;
  }

  /* Генерирует полный эталонный Band 6.0 ответ + разбор филлеров (как резерв, если AI офлайн или не прислал идеал) */
  function buildIdealSample(tab, it) {
    if (!it) return { text: "", fillers: [] };
    if (tab === "email") {
      const ctx = detectEmailContext(it);
      const greet = (ctx.greetings && ctx.greetings[0]) || "Dear Sir or Madam,";
      const subj = String(it.subject || "").trim();
      const sit = String(it.situation || "").trim();
      const reqs = (Array.isArray(it.bullets) && it.bullets.length ? it.bullets : ctx.requirements || []).slice(0, 3);
      const intro = subj
        ? `I am writing to inquire regarding "${subj}" and ask for your brief assistance.`
        : `I am writing to follow up on ${sit ? sit.replace(/\.$/, "").toLowerCase() : "a quick practical request"} and ask for your assistance.`;
      const p1 = reqs[0] ? idealBulletSentence(reqs[0], 0, ctx) : (sit ? `To give you a bit of context, ${sit}` : "");
      const p2 = reqs[1] ? idealBulletSentence(reqs[1], 1, ctx) : "";
      const p3 = reqs[2] ? idealBulletSentence(reqs[2], 2, ctx) : "Could you please let me know what works best on your schedule this week?";
      const closeLine = "Please let me know if you need any additional details from my side. I would greatly appreciate your help with this.";
      const sign = ctx.closing || "Best regards,\nYahor";
      const parts = [greet, "", intro + (p1 ? " " + p1 : ""), [p2, p3].filter(Boolean).join(" "), closeLine, "", sign].filter((x, i, a) => x !== "" || (i > 0 && a[i - 1] !== ""));
      const text = parts.join("\n").replace(/\n{3,}/g, "\n\n").trim();
      return { text, fillers: extractFillers(text, "email") };
    }
    const ctx = detectDiscussionContext(it);
    const peerA = ctx.peerA || "the first student";
    const peerB = ctx.peerB !== "the other student" ? ctx.peerB : "";
    const qClean = String(it.question || "this issue").replace(/\?+$/, "").trim();
    const text =
      `In my view, taking a balanced yet proactive approach to this question is clearly the most practical option. ` +
      `While ${peerA} raises a valid point about the immediate concerns${peerB ? `, I tend to agree more with ${peerB} that long-term results matter most` : ", this overlooks how much people benefit from structured solutions in the long run"}. ` +
      `Specifically, focusing on measurable everyday outcomes helps both individuals and communities adapt much faster. ` +
      `For instance, in my own experience as a student working on demanding team schedules, setting clear priorities early prevented unnecessary stress and noticeably improved our final results. ` +
      `Admittedly, there may be minor drawbacks during the initial transition, yet these can easily be managed with clear guidelines and regular feedback. ` +
      `For all of these reasons, I strongly believe the long-term benefits clearly outweigh the short-term challenges.`;
    return { text, fillers: extractFillers(text, "disc") };
  }

  return {
    detectEmailContext,
    detectDiscussionContext,
    liveEmailStatus,
    liveDiscStatus,
    buildAdaptiveDraft,
    getStepHints,
    extractFillers,
    buildIdealSample,
  };
})();
