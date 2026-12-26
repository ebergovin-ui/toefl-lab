/* Short bilingual retrieval practice for Speaking and Writing. */
window.ETS_PHRASE_CARDS = (() => {
  "use strict";
  const entries = [
    ["s01","speaking","Выбор","I'd go with the first option because it's more flexible.","Я бы выбрал первый вариант, потому что он более гибкий."],
    ["s02","speaking","Причина","The main reason is that it saves me time.","Главная причина в том, что это экономит мне время."],
    ["s03","speaking","Пример","Let me give you a quick example.","Приведу короткий пример."],
    ["s04","speaking","Личный опыт","I used to feel the same way, but my experience changed my mind.","Раньше я думал так же, но мой опыт заставил меня изменить мнение."],
    ["s05","speaking","Сравнение","I'd rather work in a small group than on my own.","Я предпочёл бы работать в небольшой группе, а не один."],
    ["s06","speaking","Уточнение","It depends on how much time people have.","Это зависит от того, сколько у людей времени."],
    ["s07","speaking","Конкретика","What helped most was getting feedback early.","Больше всего помогло то, что я рано получил обратную связь."],
    ["s08","speaking","Компромисс","That would work well for some people, but it wouldn't suit everyone.","Для некоторых это сработало бы хорошо, но подошло бы не всем."],
    ["s09","speaking","Вторая часть ответа","As for the second question, I'd start with a small change.","Что касается второго вопроса, я бы начал с небольшого изменения."],
    ["s10","speaking","Последствие","That made it easier for everyone to take part.","Благодаря этому всем стало проще участвовать."],
    ["s11","speaking","Альтернатива","If that wasn't possible, I'd try a different approach.","Если бы это было невозможно, я бы попробовал другой подход."],
    ["s12","speaking","Вывод","That's why I'd make the same choice again.","Вот почему я бы снова сделал тот же выбор."],
    ["s13","speaking","Блок 1 · Intro (личный опыт)","Thinking about my own experience, I would definitely lean toward…","Если опираться на мой опыт, я бы однозначно склонился к…",true],
    ["s14","speaking","Interview Q1–Q2 · Выбор в жизни","When I look at how this plays out in everyday life, I tend to prefer…","Если посмотреть, как это работает в обычной жизни, я склоняюсь к…",false],
    ["s15","speaking","Блок 1 · Intro (спор / общество)","There are clearly valid arguments on both sides, but overall I'd say that…","У обеих сторон есть аргументы, но в целом я бы сказал, что…",true],
    ["s16","speaking","Interview Q4 · Широкий взгляд","Looking at the bigger picture, I think the more practical approach here is…","Если смотреть на картину шире, думаю, более практичный подход здесь — это…",false],
    ["s17","speaking","Блок 1 · Intro (аварийная, +5 с)","I haven't actually given this much thought before, so off the top of my head I'd say…","Особо не думал об этом раньше, так что навскидку скажу…",true],
    ["s18","speaking","Блок 2 · Main Reason (№1)","The primary reason I see it that way is simply that…","Главная причина, почему я так считаю, просто в том, что…",true],
    ["s19","speaking","Блок 4 · Conclusion (№1)","So all things considered, that's why I feel this approach works best.","С учётом всего сказанного, именно поэтому этот подход работает лучше всего.",true],
    ["s20","speaking","Блок 1 · Intro (выбор A / B)","If I had to choose, I would definitely prefer to…","Если бы пришлось выбирать, я бы точно предпочёл… (+Second Conditional)",true],
    ["s21","speaking","Блок 2 · Main Reason (плюс)","The way I see it, the biggest advantage here is that…","Как я это вижу, самое большое преимущество здесь в том, что…",true],
    ["s22","speaking","Блок 2 · Main Reason (усиление)","On top of that, what really makes a difference for me is…","Кроме того, что для меня реально решает, так это…",true],
    ["s23","speaking","Блок 3 · Example (из жизни)","A good example from my own routine is when I had to…","Хороший пример из моей практики — когда мне пришлось…",true],
    ["s24","speaking","Блок 3 · Example (2-я часть)","As for the second part of your question, I would say that…","Что касается второй части вашего вопроса, я бы сказал, что…",true],
    ["s25","speaking","Блок 3 · Example (мысль кончилась)","Actually, come to think of it, there is another important reason why…","Вообще-то, если подумать, есть ещё одна важная причина…",true],
    ["s26","speaking","Блок 3 · Example (забыл слово)","To put it another way, it makes the whole process much smoother.","Другими словами, это делает процесс намного проще.",true],
    ["s27","speaking","Блок 4 · Conclusion (спор Q3–Q4)","At the end of the day, what matters most is finding a balance.","В конечном счёте важнее всего найти баланс.",true],
    ["s28","speaking","Блок 4 · Conclusion (после истории)","Looking back on it, that experience really taught me how to…","Оглядываясь назад, этот опыт реально научил меня тому, как…",true],
    ["w01","writing","Discussion · позиция","I would support this policy because it gives students more flexibility.","Я бы поддержал это правило, потому что оно даёт студентам больше гибкости."],
    ["w02","writing","Discussion · ответ на аргумент","I agree with Maya that cost matters, but access is just as important.","Я согласен с Майей, что стоимость важна, но доступность не менее важна."],
    ["w03","writing","Discussion · развитие мысли","Another benefit is that more students could take part.","Ещё одно преимущество в том, что участвовать смогло бы больше студентов."],
    ["w04","writing","Discussion · пример","For instance, a student with a part-time job might only be free in the evening.","Например, студент с подработкой может быть свободен только вечером."],
    ["w05","writing","Discussion · оговорка","This approach could work well, provided that everyone has access to the same resources.","Этот подход мог бы сработать при условии, что у всех есть доступ к одним и тем же ресурсам."],
    ["w06","writing","Discussion · контраргумент","One drawback is that the change could make the service harder to use.","Один из недостатков в том, что после изменения пользоваться услугой может стать сложнее."],
    ["w07","writing","Email · цель","I'm writing to ask whether it would be possible to reschedule our meeting.","Пишу, чтобы узнать, можно ли перенести нашу встречу."],
    ["w08","writing","Email · причина","I have a scheduling conflict and won't be able to attend on Thursday.","У меня накладка в расписании, и я не смогу прийти в четверг."],
    ["w09","writing","Email · предложение","Would Friday afternoon work for you?","Вам подойдёт вторая половина пятницы?"],
    ["w10","writing","Email · уточнение","Could you let me know what I should bring?","Не могли бы вы сказать, что мне нужно взять с собой?"],
    ["w11","writing","Email · следующий шаг","If that time doesn't work, I'm happy to suggest another option.","Если это время вам не подходит, я могу предложить другой вариант."],
    ["w12","writing","Email · завершение","Thank you for your time. I look forward to hearing from you.","Спасибо за уделённое время. Буду ждать вашего ответа."],
    ["lr01","lnr_top10","LnR #1–#2 · Приветствие","Welcome to the science museum, where you can explore interactive exhibits.","Добро пожаловать в музей науки, где вы можете посмотреть интерактивные экспонаты."],
    ["lr02","lnr_top10","LnR #1–#3 · Просьба + before","Please sign in at the front desk before entering the lab.","Пожалуйста, зарегистрируйтесь на стойке перед входом в лабораторию."],
    ["lr03","lnr_top10","LnR #2–#4 · Напоминание","Don't forget to return your headset before you leave the room.","Не забудьте вернуть наушники, прежде чем выйдете из комнаты."],
    ["lr04","lnr_top10","LnR #2–#4 · Расписание","The student lounge is open from eight to six on weekdays.","Студенческая зона отдыха открыта с восьми до шести по будням."],
    ["lr05","lnr_top10","LnR #3–#5 · Условие If →","If you need a locker key, please ask at the reception desk.","Если вам нужен ключ от шкафчика, обратитесь на стойку регистрации."],
    ["lr06","lnr_top10","LnR #3–#5 · Экскурсия","On your left, you'll see the greenhouse, which holds rare tropical plants.","Слева вы увидите теплицу, в которой собраны редкие тропические растения."],
    ["lr07","lnr_top10","LnR #4–#5 · Правило (пассив)","All visitors are required to wear safety glasses inside the workshop.","Все посетители обязаны носить защитные очки внутри мастерской."],
    ["lr08","lnr_top10","LnR #4–#6 · Разрешение","Feel free to stop by my office if you have any questions about the schedule.","Смело заходите в мой кабинет, если будут вопросы по расписанию."],
    ["lr09","lnr_top10","LnR #6–#7 · Контраст","Although photography is allowed here, please keep in mind that flash is prohibited.","Хотя фотосъёмка здесь разрешена, имейте в виду, что вспышка запрещена."],
    ["lr10","lnr_top10","LnR #6–#7 · 3 чанка","After we finish the tour, we'll head over to the cafe so that you can grab a snack.","После экскурсии мы направимся в кафе, чтобы вы могли перекусить."],
    ["ti01","ti_top10","Q1 · Рутина / опыт","In my everyday routine, I usually plan my tasks in the morning so I stay focused.","В моей обычной рутине я планирую дела утром, чтобы сохранять фокус."],
    ["ti02","ti_top10","Q2 · Выбор A или B","If I had to choose, I'd definitely go with studying in small groups over working alone.","Если выбирать, я бы точно предпочёл учёбу в мини-группе работе в одиночку."],
    ["ti03","ti_top10","Q3 · Плюсы / дилемма","There are clear benefits on both sides, but overall I lean toward the practical option.","Плюсы есть с обеих сторон, но в целом я склоняюсь к практичному варианту."],
    ["ti04","ti_top10","Q4 · Общество / тренд","Looking at the bigger picture, I think this approach makes much more sense in the long run.","Если смотреть шире, думаю, такой подход гораздо разумнее в перспективе."],
    ["ti05","ti_top10","Главная причина","The main reason is that it saves a lot of time and reduces unnecessary stress.","Главная причина в том, что это экономит много времени и снижает лишний стресс."],
    ["ti06","ti_top10","Живой пример","For instance, last month when I was preparing for an exam, I noticed a clear difference.","Например, в прошлом месяце при подготовке к экзамену я заметил явную разницу."],
    ["ti07","ti_top10","Итог примера (→ 4/5!)","Because of that, I was able to finish much faster without feeling overwhelmed.","Благодаря этому я смог закончить намного быстрее без перегруза."],
    ["ti08","ti_top10","2-я часть вопроса (25 с)","As for the second part, one challenge is that it takes some discipline at first.","Что касается второй части, сложность в том, что сначала нужна дисциплина."],
    ["ti09","ti_top10","Спасатель при запинке","What I mean is, basically, it makes everyday life much more convenient.","Я имею в виду — проще говоря, это делает повседневную жизнь гораздо удобнее."],
    ["ti10","ti_top10","Чистая точка (38–42 с)","So overall, that's why I feel this approach works best for me.","Так что в целом именно поэтому этот подход работает для меня лучше всего."],
    ["em01","email_top8","Email #1 · Приветствие","Dear Professor Smith, / Dear Admissions Coordinator,","Уважаемый профессор Смит, / Уважаемый координатор,"],
    ["em02","email_top8","Email #2 · Цель письма","I am writing to ask whether it would be possible to reschedule our appointment.","Пишу, чтобы узнать, можно ли перенести нашу встречу."],
    ["em03","email_top8","Email #3 · Буллет #1 (деталь)","First, I wanted to share one specific detail regarding our Friday schedule.","Во-первых, хочу поделиться одной конкретной деталью по расписанию на пятницу."],
    ["em04","email_top8","Email #4 · Буллет #2 (предложение)","In addition, I would like to suggest extending the deadline, as it would improve quality.","Кроме того, хотел бы предложить продлить дедлайн, так как это повысит качество."],
    ["em05","email_top8","Email #5 · Буллет #3 (вопрос)","Could you please let me know whether any additional forms are required?","Не могли бы вы сообщить, требуются ли какие-либо дополнительные формы?"],
    ["em06","email_top8","Email #6 · Гибкость","If that time does not fit your schedule, I would be happy to adjust to another slot.","Если это время вам не подходит, я с радостью подстроюсь под другое окно."],
    ["em07","email_top8","Email #7 · Финал (+V-ing!)","Thank you very much for your time and help. I look forward to hearing from you soon.","Большое спасибо за ваше время и помощь. Буду ждать вашего ответа."],
    ["em08","email_top8","Email #8 · Подпись","Best regards, / Sincerely, (с новой строки имя)","С уважением, / Искренне ваш, (запятая обязательна!)"],
    ["ds01","disc_top8","Discussion #1 · Позиция + студент","In my view, this policy makes sense, so I strongly agree with Maya's point.","На мой взгляд, это правило разумно, поэтому я полностью согласен с Майей."],
    ["ds02","disc_top8","Discussion #2 · Свой новый довод","Building on that, one crucial factor that has not been mentioned yet is long-term cost.","Развивая эту мысль, важный неупомянутый фактор — это долгосрочная стоимость."],
    ["ds03","disc_top8","Discussion #3 · Раскрытие (механизм)","In practical terms, this means that students can save time without losing quality.","На практике это означает, что студенты могут экономить время без потери качества."],
    ["ds04","disc_top8","Discussion #4 · Живой пример","For instance, when campuses offer evening hours, working students attend far more often.","Например, когда кампусы работают вечером, работающие студенты ходят гораздо чаще."],
    ["ds05","disc_top8","Discussion #5 · Ответ оппоненту","Admittedly, Alex is right about the initial cost; however, it can be minimized gradually.","Нужно признать, Алекс прав насчёт стартовых затрат; однако их можно снизить постепенно."],
    ["ds06","disc_top8","Discussion #6 · Условие (C1)","This approach works especially well provided that clear guidelines are shared upfront.","Такой подход работает особенно хорошо при условии, что чёткие правила даны заранее."],
    ["ds07","disc_top8","Discussion #7 · Итог / эффект","As a result, the whole community benefits both in the short term and in the long run.","В результате всё сообщество выигрывает как сразу, так и в долгосрочной перспективе."],
    ["ds08","disc_top8","Discussion #8 · Чистая точка (8:30)","Therefore, I firmly believe that this approach is the most effective way forward.","Поэтому я твёрдо уверен, что такой подход — наиболее эффективный путь вперёд."],
    ["dt01","details_pack","№1 · ~95% тем · 3 конкретных фактора","What makes it really pleasant is three simple things: wide shady paths, clean benches, and quiet corners away from traffic.","Что делает это приятным — 3 простые вещи: широкие тенистые дорожки, чистые скамейки и тихие уголки вдали от машин."],
    ["dt02","details_pack","№2 · ~90% тем · Когда → Действие → Итог","Just last weekend, when I felt tired after studying, I walked there for an hour with an audiobook, and because of that, I felt much more refreshed.","В прошлые выходные, устав после учёбы, я погулял там час с аудиокнигой, и благодаря этому почувствовал себя гораздо свежее."],
    ["dt03","details_pack","№3 · ~85% тем · Люди вокруг и атмосфера","Whenever I go there in the evening, you can see families walking and students jogging by the pond, which creates a calm, welcoming atmosphere.","Когда я прихожу туда вечером, видно гуляющие семьи и бегающих студентов у пруда, что создаёт спокойную, уютную атмосферу."],
    ["dt04","details_pack","№4 · ~75% тем · Q3–Q4 инфраструктура","On a practical level, cities need good evening lighting and safe bike lanes so that residents actually use public spaces every day.","На практике городам нужно хорошее освещение и безопасные велодорожки, чтобы жители реально пользовались парками каждый день."],
    ["dt05","details_pack","№5 · ~65% тем · Мелкий минус + перевес","Of course, one small drawback is that the weather isn't always warm, but overall the fresh air and calm mood easily outweigh it.","Конечно, небольшой минус — погода не всегда тёплая, но в целом свежий воздух и спокойный настрой с лёгкостью перевешивают."],
  ].map(([id, group, usage, en, ru, core14]) => ({id, group, usage, en, ru, core14: !!core14}));

  // Единая прогрессия DuoCards + SM-2 с недельным потолком (90с → 30м → 12ч → 2д → 5д → 7д)
  const PHRASE_STEPS_MIN = [1.5, 30, 720, 2880, 7200, 10080];
  const groups = [
    ["details_pack","🎯 Топ-5 структур деталей"],
    ["lnr_top10","🎤 Топ-10 Listen & Repeat"],
    ["ti_top10","🎙 Топ-10 Interview"],
    ["email_top8","✉️ Email · 8 блоков"],
    ["disc_top8","💬 Discussion · 8 блоков"],
    ["core14","🧱 Speaking 4 блока (14)"],
    ["writing","✍️ Writing (база)"],
    ["all","Все"],
  ];
  // dirMode: "both" (EN⇄RU, чередует обе стороны!) | "ru2en" | "en2ru"
  const session = {group:"lnr_top10", dirMode:"both", queue:null, shown:false, reviewing:false, done:new Set(), audio:null};

  function phraseSideDue(progress, cardId, dir, now){
    const rec = progress[cardId] || {};
    const side = rec.sides && rec.sides[dir];
    if(side && Number.isFinite(side.due)) return side.due;
    if(dir === "ru2en" && Number.isFinite(rec.due)) return rec.due;
    return 0;
  }

  function openGroup(groupId){
    if(groups.some(([k])=>k===groupId)){
      session.group = groupId;
      session.queue = null;
      session.shown = false;
    }
  }

  function stopAudio(){
    session.audio?.abort();
    session.audio=null;
  }

  function schedule(progress, force=false){
    const now=Date.now();
    const pool=entries.filter(card=>session.group==="all" || (session.group==="core14" ? card.core14 : card.group===session.group));
    const dirs = session.dirMode==="both" ? ["en2ru","ru2en"] : [session.dirMode];
    const items = [];
    for(const card of pool){
      for(const dir of dirs){
        const dTs = phraseSideDue(progress, card.id, dir, now);
        if(force || dTs <= now){
          items.push({ card, dir, due: dTs });
        }
      }
    }
    items.sort((a,b)=>(a.due - b.due) || (a.dir==="en2ru" ? -1 : 1));
    const limit = (session.group==="core14" || session.group==="lnr_top10" || session.group==="ti_top10") ? 16 : 10;
    // Разносим парные стороны одной фразы минимум на 2 карточки
    const picked = [], delayed = [], lastPos = new Map();
    for(const it of items){
      if(picked.length >= limit) break;
      const lp = lastPos.get(it.card.id);
      if(lp !== undefined && picked.length - lp < 2){ delayed.push(it); continue; }
      lastPos.set(it.card.id, picked.length);
      picked.push(it);
    }
    for(const it of delayed){ if(picked.length < limit) picked.push(it); }
    session.queue=picked;
    session.shown=false;
    session.reviewing=force;
    session.done=new Set();
  }

  function view(progress={}){
    if(session.queue===null) schedule(progress);
    const cur=session.queue[0];
    const card=cur ? cur.card : null;
    const curDir=cur ? cur.dir : "ru2en";
    const lang=curDir==="en2ru"?"en":"ru";
    const translation=curDir==="en2ru"?"ru":"en";
    const dirLabel = session.dirMode==="both" ? "⇄ Оба (EN⇄RU)" : (session.dirMode==="en2ru" ? "🇬🇧 EN → RU" : "🇷🇺 RU → EN");
    const capDays = window.ETS_VOCAB ? ETS_VOCAB.getMaxIntervalDays() : 7;
    return `<section class="card phrase-deck">
      <div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <h1 style="margin:0">Каркасы и фразы TOEFL</h1>
        <span class="sub">Повтор до 1 раза в ${capDays} дн. · EN ⇄ RU</span>
      </div>
      <div class="phrase-controls" aria-label="Колода">
        ${groups.map(([key,label])=>`<button type="button" class="ghost" data-phrase-group="${key}" aria-pressed="${session.group===key}">${label}</button>`).join("")}
        <button type="button" class="ghost phrase-direction" id="phraseDirection" aria-label="Поменять направление перевода">${dirLabel}</button>
      </div>
      ${card ? `
        <div class="phrase-study" aria-live="polite">
          <p class="sub"><b style="color:${curDir==="en2ru"?"var(--ets-teal)":"#7C3AED"}">${curDir==="en2ru"?"🇬🇧 EN → RU":"🇷🇺 RU → EN"}</b> · ${card.usage} · осталось ${session.queue.length}</p>
          <p class="phrase-text" lang="${lang}">${card[lang]}</p>
          ${session.shown ? `<p class="phrase-translation" lang="${translation}">${card[translation]}</p>
            <button type="button" class="ghost sm" id="phraseAudio">Прослушать английский</button><span class="sub" id="phraseAudioStatus" role="status"></span>`
            : `<p class="sub">${curDir==="en2ru"?"Вспомни перевод на русский, затем открой ответ.":"Произнеси фразу по-английски, затем проверь себя."}</p>`}
        </div>
        <div class="phrase-actions">
          ${session.shown ? `<button type="button" class="ghost" id="phraseAgain">Повторить (90с)</button><button type="button" id="phraseKnow">Помню ✓</button>`
            : `<button type="button" id="phraseReveal">Показать ответ</button>`}
        </div>`
        : `<div class="phrase-study"><h2>${session.done.size?"Подборка пройдена":"На сегодня всё"}</h2>
          ${session.done.size?`<p class="sub">Повторено сторон фраз: ${session.done.size}. Все фразы вернутся не позже чем через ${capDays} дн.</p>`:""}
          <button type="button" class="ghost" id="phraseMore">${session.reviewing?"Ещё один круг":"Продолжить повторение"}</button>
        </div>
        ${window.ETS_NEXT_ACTION ? window.ETS_NEXT_ACTION.renderCard("cards", "", "ещё круг фраз", "phraseBigNext") : ""}`}
    </section>`;
  }

  function wire(root, progress, update, rerender){
    const pick=id=>root.querySelector("#"+id);
    root.querySelectorAll("[data-phrase-group]").forEach(button=>button.onclick=()=>{
      stopAudio(); session.group=button.dataset.phraseGroup; schedule(progress); rerender();
    });
    pick("phraseDirection").onclick=()=>{
      stopAudio();
      const order = ["both", "ru2en", "en2ru"];
      session.dirMode = order[(order.indexOf(session.dirMode)+1)%order.length];
      schedule(progress);
      rerender();
    };
    if(pick("phraseMore")) pick("phraseMore").onclick=()=>{
      schedule(progress);
      if(!session.queue.length) schedule(progress,true);
      rerender();
    };
    if(pick("phraseBigNext") && window.ETS_NEXT_ACTION){
      window.ETS_NEXT_ACTION.wire("phraseBigNext","cards","",()=>{
        schedule(progress);
        if(!session.queue.length) schedule(progress,true);
        rerender();
      });
    }
    if(pick("phraseReveal")) pick("phraseReveal").onclick=()=>{
      session.shown=true; rerender(); pick("phraseAgain")?.focus({preventScroll:true});
    };
    if(!pick("phraseKnow")) return;
    const grade=known=>{
      stopAudio();
      const cur=session.queue.shift();
      if(!cur) return;
      const card=cur.card, dir=cur.dir;
      const now=Date.now();
      const capDays = window.ETS_VOCAB ? ETS_VOCAB.getMaxIntervalDays() : 7;
      const prevRec = progress[card.id] || {};
      const sides = Object.assign({}, prevRec.sides || {});
      const prevSide = sides[dir] || { step: Number(prevRec.level)||0, reps: Number(prevRec.level)||0, ef: 2.5, ivlMin: 0, due: 0 };
      let nextSide;
      if(window.ETS_VOCAB && ETS_VOCAB.computeNextSide){
        nextSide = ETS_VOCAB.computeNextSide(prevSide, known ? "good" : "again", capDays, now);
      } else {
        const st = known ? Math.min(PHRASE_STEPS_MIN.length - 1, (prevSide.step||0) + 1) : 0;
        const ivlMin = Math.min(capDays * 1440, PHRASE_STEPS_MIN[st]);
        nextSide = { step: st, reps: known ? (prevSide.reps||0)+1 : 0, ef: 2.5, ivlMin, due: now + ivlMin * 60000 };
      }
      sides[dir] = nextSide;
      const enDue = sides.en2ru?.due || 0;
      const ruDue = sides.ru2en?.due || 0;
      const minStep = Math.min(sides.en2ru?.step || 0, sides.ru2en?.step || 0);
      update(card.id,{ level: minStep, sides, updatedAt:now, due: Math.min(enDue || nextSide.due, ruDue || nextSide.due) });
      if(known) session.done.add(card.id + ":" + dir);
      else session.queue.splice(Math.min(session.queue.length, 3), 0, cur);
      session.shown=false;
      rerender();
      pick("phraseReveal")?.focus({preventScroll:true});
    };
    pick("phraseAgain").onclick=()=>grade(false);
    pick("phraseKnow").onclick=()=>grade(true);
    pick("phraseAudio").onclick=async event=>{
      const button=event.currentTarget;
      stopAudio();
      const cur=session.queue[0];
      if(!cur) return;
      const controller=new AbortController();
      session.audio=controller;
      button.disabled=true;
      try{await window.ETS_PLAY_EXAM_PROMPT(cur.card.en,{signal:controller.signal});}
      catch{const status=pick("phraseAudioStatus"); if(status && !controller.signal.aborted) status.textContent="Проверь английский голос в настройках устройства.";}
      finally{if(session.audio===controller) session.audio=null; button.disabled=false;}
    };
  }
  return {view,wire,stopAudio,openGroup};
})();
