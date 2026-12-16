/* TOEFL_ADAPTIVE.js — адаптивные контекстные подсказки для Write an Email и Academic Discussion.
   Подстраивает обращение, регистр, цель письма, пункты задания и переходы под КОНКРЕТНОГО адресата
   и ситуацию из текущего задания (а не под шаблон вроде "Dear Mr. Brown" или "First/Second/Finally"). */
window.ETS_ADAPTIVE = (function () {
  "use strict";

  function cleanTo(to) {
    return String(to || "").trim();
  }

  function detectEmailContext(it) {
    const to = cleanTo(it.to);
    const subj = String(it.subject || "").trim();
    const sit = String(it.situation || "").trim();
    const lowTo = to.toLowerCase();
    const lowSit = sit.toLowerCase();

    let register = "Полуформальный / деловой";
    let greetings = [];
    let closing = "Best regards,\nYahor";

    // 1. Конкретное имя с титулом (Mr. Williams, Ms. Clark, Dr. ..., Prof. ...)
    if (/^(mr\.?|ms\.?|mrs\.?|dr\.?|prof\.?|professor)\s+[a-z]/i.test(to)) {
      register = "Формальный (личное обращение)";
      greetings = [`Dear ${to},`];
      closing = "Sincerely,\nYahor Biarhovin";
    }
    // 2. Одно имя коллеги / однокурсника (Kevin, Maria, Alex)
    else if (/^[A-Z][a-z]+$/.test(to) && !/^(classmates|editor|manager|coordinator|team|administration)$/i.test(to)) {
      register = "Дружелюбно-деловой (коллега / однокурсник)";
      greetings = [`Hi ${to},`, `Dear ${to},`];
      closing = "Best,\nYahor";
    }
    // 3. Группа однокурсников / студентов
    else if (/classmates|everyone|students|group|team/i.test(lowTo) && !lowTo.includes("@")) {
      register = "Нейтральный (обращение к группе)";
      greetings = ["Hi everyone,", `Dear ${to},`];
      closing = "Best,\nYahor";
    }
    // 4. Email-адрес вида role@domain.com
    else if (lowTo.includes("@")) {
      register = "Формальный (организация / отдел)";
      const [localPart, domainPart] = to.split("@");
      const localLow = localPart.toLowerCase();
      const orgRaw = domainPart.split(".")[0].replace(/[-_]+/g, " ");
      const orgName = orgRaw.replace(/\b\w/g, (c) => c.toUpperCase());

      if (localLow.includes("editor")) {
        greetings = ["Dear Editor,", `Dear ${orgName} Editorial Team,`];
      } else if (localLow.includes("sales")) {
        greetings = ["Dear Sales Team,", `Dear ${orgName} Administration,`];
      } else if (localLow.includes("mentor")) {
        greetings = ["Dear Mentoring Coordinator,", "Dear Engineering Faculty Team,"];
      } else if (localLow.includes("event")) {
        greetings = ["Dear Events Team,", "Dear Workshop Organizers,"];
      } else if (localLow.includes("international")) {
        greetings = ["Dear International Office,", "Dear Admissions Team,"];
      } else if (localLow.includes("summer") || localLow.includes("program")) {
        greetings = ["Dear Program Coordinator,", "Dear Admissions Committee,"];
      } else if (localLow.includes("open.day") || localLow.includes("admissions")) {
        greetings = ["Dear Admissions Coordinator,", "Dear Physics Department Team,"];
      } else if (localLow.includes("hello") || localLow.includes("info") || localLow.includes("support")) {
        greetings = [`Dear ${orgName} Team,`, `Dear Administration of ${orgName},`];
      } else {
        const roleClean = localPart.replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        greetings = [`Dear ${roleClean} Team,`, `Dear Administration of ${orgName},`];
      }
      closing = "Thank you for your time and assistance.\nBest regards,\nYahor";
    }
    // 5. Должность или организация без @ (Lab coordinator, Workshop organiser, Bakery manager, etc.)
    else if (to) {
      register = "Формальный (должность / организация)";
      const titled = to.replace(/\b\w/g, (c) => c.toUpperCase());
      if (/bakery|baker|cafe|restaurant|hotel|shop|store|company|museum|library|club/i.test(lowTo)) {
        greetings = [`Dear Administration of ${titled},`, `Dear ${titled} Manager,`];
      } else {
        greetings = [`Dear ${titled},`, `Dear Sir or Madam,`];
      }
      closing = "Thank you for your time.\nBest regards,\nYahor";
    } else {
      greetings = ["Dear Manager,", "To Whom It May Concern,"];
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

  return {
    detectEmailContext,
    detectDiscussionContext,
    liveEmailStatus,
    liveDiscStatus,
    buildAdaptiveDraft,
  };
})();
