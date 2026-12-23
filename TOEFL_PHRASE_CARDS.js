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
    ["s13","speaking","Interview Q1–Q2 · Взрослый старт","Thinking about my own experience, I would definitely lean toward…","Если опираться на мой собственный опыт, я бы однозначно склонился к…"],
    ["s14","speaking","Interview Q1–Q2 · Выбор в жизни","When I look at how this plays out in everyday life, I tend to prefer…","Если посмотреть, как это работает в обычной жизни, я склоняюсь к…"],
    ["s15","speaking","Interview Q3–Q4 · Взвешенный старт","There are clearly valid arguments on both sides, but overall I'd say that…","У обеих сторон явно есть веские аргументы, но в целом я бы сказал, что…"],
    ["s16","speaking","Interview Q4 · Широкий взгляд","Looking at the bigger picture, I think the more practical approach here is…","Если смотреть на картину шире, думаю, более практичный подход здесь — это…"],
    ["s17","speaking","Interview · Спасатель (+5 сек!)","I haven't actually given this much thought before, so off the top of my head I'd say…","Честно говоря, я особо не задумывался об этом раньше, так что навскидку я бы сказал…"],
    ["s18","speaking","Interview · Блок 2 (причина)","The primary reason I see it that way is simply that…","Главная причина, по которой я так это вижу, просто в том, что…"],
    ["s19","speaking","Interview · Блок 4 (взрослая точка)","So all things considered, that's why I feel this approach works best.","Так что, с учётом всего сказанного, именно поэтому такой подход работает лучше всего."],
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
  ].map(([id, group, usage, en, ru]) => ({id, group, usage, en, ru}));

  const day = 86400000;
  const intervals = [1, 3, 7, 14, 30];
  const groups = [["all","Все"],["speaking","Speaking"],["writing","Writing"]];
  const session = {group:"all", reverse:false, queue:null, shown:false, reviewing:false, done:new Set(), audio:null};

  function stopAudio(){
    session.audio?.abort();
    session.audio=null;
  }

  function schedule(progress, force=false){
    const now=Date.now();
    const pool=entries.filter(card=>session.group==="all" || card.group===session.group);
    const due=pool.filter(card=>force || (progress[card.id]?.due || 0)<=now);
    due.sort((a,b)=>(progress[a.id]?.due ?? now)-(progress[b.id]?.due ?? now));
    const first=due.slice(0,8);
    if(session.group==="all" && first.length===8 && first.every(card=>card.group===first[0].group)){
      const other=due.filter(card=>card.group!==first[0].group).slice(0,4);
      if(other.length) first.splice(8-other.length,other.length,...other);
    }
    session.queue=first;
    session.shown=false;
    session.reviewing=force;
    session.done=new Set();
  }

  function view(progress={}){
    if(session.queue===null) schedule(progress);
    const card=session.queue[0];
    const lang=session.reverse?"en":"ru";
    const translation=session.reverse?"ru":"en";
    return `<section class="card phrase-deck">
      <h1>Карточки с фразами</h1>
      <div class="phrase-controls" aria-label="Колода">
        ${groups.map(([key,label])=>`<button type="button" class="ghost" data-phrase-group="${key}" aria-pressed="${session.group===key}">${label}</button>`).join("")}
        <button type="button" class="ghost phrase-direction" id="phraseDirection" aria-label="Поменять направление перевода">${session.reverse?"EN → RU":"RU → EN"}</button>
      </div>
      ${card ? `
        <div class="phrase-study" aria-live="polite">
          <p class="sub">${card.usage} · осталось ${session.queue.length}</p>
          <p class="phrase-text" lang="${lang}">${card[lang]}</p>
          ${session.shown ? `<p class="phrase-translation" lang="${translation}">${card[translation]}</p>
            <button type="button" class="ghost sm" id="phraseAudio">Прослушать английский</button><span class="sub" id="phraseAudioStatus" role="status"></span>`
            : `<p class="sub">Вспомни перевод, затем открой ответ.</p>`}
        </div>
        <div class="phrase-actions">
          ${session.shown ? `<button type="button" class="ghost" id="phraseAgain">Повторить</button><button type="button" id="phraseKnow">Помню</button>`
            : `<button type="button" id="phraseReveal">Показать перевод</button>`}
        </div>`
        : `<div class="phrase-study"><h2>${session.done.size?"Подборка пройдена":"На сегодня всё"}</h2>
          ${session.done.size?`<p class="sub">Повторено фраз: ${session.done.size}. Трудные вернутся раньше.</p>`:""}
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
    pick("phraseDirection").onclick=()=>{stopAudio(); session.reverse=!session.reverse; session.shown=false; rerender();};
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
      const card=session.queue.shift();
      if(!card) return;
      const level=known ? Math.min(intervals.length,(progress[card.id]?.level || 0)+1) : 0;
      const now=Date.now();
      update(card.id,{level, updatedAt:now, due:now+(known?intervals[level-1]*day:10*60000)});
      if(known) session.done.add(card.id);
      else session.queue.push(card);
      session.shown=false;
      rerender();
      pick("phraseReveal")?.focus({preventScroll:true});
    };
    pick("phraseAgain").onclick=()=>grade(false);
    pick("phraseKnow").onclick=()=>grade(true);
    pick("phraseAudio").onclick=async event=>{
      const button=event.currentTarget;
      stopAudio();
      const controller=new AbortController();
      session.audio=controller;
      button.disabled=true;
      try{await window.ETS_PLAY_EXAM_PROMPT(session.queue[0].en,{signal:controller.signal});}
      catch{const status=pick("phraseAudioStatus"); if(status && !controller.signal.aborted) status.textContent="Проверь английский голос в настройках устройства.";}
      finally{if(session.audio===controller) session.audio=null; button.disabled=false;}
    };
  }
  return {view,wire,stopAudio};
})();
