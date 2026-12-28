/* TOEFL_CHECK.js — автоматическая проверка Writing и Speaking по правилам TOEFL.
   Не ETS-оценка: это прозрачная система объективных проверок (все пункты раскрыты, объём,
   структура, типовые ошибки, связность, темп речи). Каждая проверка показывается в отчёте,
   поэтому результат можно проверить глазами.
   Шкала 1–6 с шагом 0.5 — та же, что у нового TOEFL iBT. */
window.ETS_CHECK = (function(){
  "use strict";

  const STOP = new Set(("a an the of to in on at for with and or but is are was were be been being do does did have has had "+
    "i you he she it we they me him her them my your his its our their this that these those as by from not no so if then than there here "+
    "what which who whom whose when where why how all any some each every more most other another such own same too very can will just should now "+
    "would could may might must shall about into over under again further once because while during before after above below up down out off").split(" "));

  const CONNECTORS = ["because","however","therefore","moreover","furthermore","in addition","additionally","for example","for instance",
    "first","second","third","finally","although","though","while","since","whereas","nevertheless","nonetheless","as a result","consequently",
    "that is why","in contrast","on the other hand","in other words","to sum up","overall"];

  const ACADEMIC = new Set(("furthermore moreover consequently therefore whereas nevertheless additionally specifically particularly significantly "+
    "essential crucial demonstrate illustrate indicate enhance facilitate efficient comprehensive fundamental substantial compelling prevalent "+
    "significant viable feasible implement advocate sustain mitigate leverage comprehensive framework criterion constraints implications").split(" "));

  /* смысловые группы: синонимы и формулировки, которыми одно и то же требование
     описывается в письме. Используются для проверки «раскрыт ли пункт задания». */
  const CONCEPTS = [
    ["editor","editors","newsletter","manager","coordinator"],
    ["magazine","magazine","publication","journal","newsletter","poetry","issue"],
    ["like","like","love","enjoy","enjoyed","interesting","favorite","favourite","appeal","prefer","recommended","recommend","good","great","excellent","fancy"],
    ["problem","problem","issue","issues","trouble","difficult","difficulty","not work","doesn't work","dont work","cannot","could not","couldn't","unable","fail","failed","error","broken","stuck","delay","problematic","wrong","lost","lost the","missing","never arrived","never received"],
    ["experience","experienced","encounter","happened","went wrong","face","faced"],
    ["status","status","received","receive","arrived","arrival","confirm","confirmation","track","tracking","update","pending","processed","checked","check"],
    ["submission","submissions","submit","submitted","poems","poem","manuscript","form"],
    ["subscribe","subscribe","subscription","membership","join","sign up","order","buy","purchase","copy","renew"],
    ["time","time","deadline","date","when","schedule","duration","length","timeframe","friday","monday","thursday","wednesday","tuesday","tomorrow","today","week"],
    ["price","price","cost","fee","budget","money","afford","discount","payment","pay"],
    ["place","place","location","room","venue","where","address","building","floor"],
    ["change","change","switch","move","reschedule","postpone","another","different"],
    ["cancel","cancel","cancellation","refund","return","delete","withdraw"],
    ["available","available","availability","free","open","book","reserve","reservation","slot","openings"],
    ["thanks","thank","appreciate","grateful","kindly"],
    ["solution","solution","fix","resolve","alternative","workaround","workaround","second attempt","paper","email instead","in person"],
    ["research","research","project","study","experiment","data","analysis","survey","lab","laboratory"],
    ["team","team","group","we","our","collaboration","partner","supervisor","manager","coworker"],
    ["technology","technology","software","hardware","tool","app","platform","device","website","system","server","database"],
    ["ai","ai","artificial","intelligence","model","algorithm","neural","automation","chatbot","machine learning"],
    ["environment","environment","climate","carbon","sustainability","green","energy","recycling","waste","pollution"],
    ["health","health","exercise","fitness","diet","sleep","stress","mental","medical","hospital","doctor","nutrition","workout","gym"],
    ["city","city","town","village","urban","population","capital","metro","infrastructure"],
    ["culture","culture","custom","tradition","society","language","history","art","music","musical","guitar","piano","instrument","orchestra","band","sing","literature"],
    ["background","background","experience","experienced","history","years","participate","participating","played"],
    ["education","education","school","university","student","study","course","learning","teacher","exam","grade","degree"],
    ["work","work","job","career","office","employer","company","companies","business","profession","internship","internships","intern","interns","salary"],
    ["resume","resume","resumes","cv","portfolio","cover letter"],
    ["upload","upload","uploaded","attach","submit","send","bring"],
    ["advance","advance","beforehand","earlier","ahead","prior","before"],
    ["major","major","field","specialization","specializing","degree","engineering","robotics","computer"],
    ["travel","travel","trip","journey","tour","flight","hotel","vacation","visit","abroad"],
    ["food","food","restaurant","cook","meal","cuisine","dinner","recipe","eat","coffee"],
    ["meeting","meeting","call","appointment","interview","conference","session","workshop","lecture","seminar","presentation","webinar"],
    ["help","help","support","assist","advice","guidance","instruction","explain","instructions","guidelines","policy","rules"],
    ["plan","plan","arrange","organize","organise","prepare","schedule","outline","steps","procedure"],
    ["important","important","matter","matters","crucial","key","significant","essential","benefit","advantage","goal","aim","purpose","impact","improve","improvement"],
    ["example","example","instance","case","such as","like when","last"],
    ["opinion","opinion","think","believe","view","argue","agree","disagree","perspective","stance","position","in my view","personally","i feel","i think","i believe"],
    ["reason","because","since","reason","therefore","thus","so that","due to","as a result","hence"]
  ];
  const INSTR = new Set(("tell describe ask explain discuss mention state share inform say write make give provide request express support contribute respond reply contact "+
    "editor editors instructor teacher professor let know us your my about what following points point below above also add additional more brief briefly detail details "+
    "clarify summarize opinion contributions contribution words original own words thing things way ways").split(" "));
  const GENERIC_BULLET = new Set(("opinion discussion contribution words express support own original").split(" "));

  /* ---------------- утилиты ---------------- */
  const words = t => (t||"").toLowerCase().match(/[a-z][a-z'’-]*/g)||[];
  const stem = w => w.replace(/(ies)$/,"y").replace(/(sses|shes|ches|xes)$/,"s").replace(/([^s])s$/,"$1").replace(/(ing|ed)$/,"");
  const sentences = t => (t||"").replace(/\s+/g," ").split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(s=>s.length>1);
  const has = (t,re)=>re.test(t);
  const uniq = a => Array.from(new Set(a));
  const round5 = v => Math.max(1, Math.min(6, Math.round(v*2)/2));

  /* ---------------- грамматические правила ---------------- */
  const RULES = [
    {re:/\b(i|we|they|you)\s+is\b/i, msg:"подлежащее и глагол не согласованы", fix:"am / are"},
    {re:/\b(we|they|you)\s+was\b/i, msg:"подлежащее и глагол не согласованы", fix:"were"},
    {re:/\b(he|she|it)\s+(are|were)\b/i, msg:"подлежащее и глагол не согласованы", fix:"he/she/it → is/was"},
    {re:/\bthere\s+is\s+(\w+\s+)?(many|several|few|two|three|four|five|six|seven|eight|nine|ten|numerous|various|multiple)\b/i, msg:"there is + множественное число", fix:"there are"},
    {re:/\bpeople\s+(is|was|has)\b/i, msg:"people всегда во множественном числе", fix:"people are / people have"},
    {re:/\bmuch\s+(people|students|books|cars|friends|days|hours|years|questions|problems|reasons|examples|things|ideas|mistakes|words|options)\b/i, msg:"much + исчисляемое во мн. ч.", fix:"many $1"},
    {re:/\b(informations|advices|equipments|furnitures|softwares|researches|homeworks|staffs|peoples)\b/i, msg:"неисчисляемое во множественном числе", fix:"information, advice, equipment, research"},
    {re:/\bmore\s+(better|worse|bigger|easier|higher|larger|cheaper|harder|faster|slower)\b/i, msg:"двойное сравнение", fix:"$1"},
    {re:/\bmost\s+(best|worst|easiest|hardest|biggest|smallest)\b/i, msg:"двойное превосходство", fix:"the $1"},
    {re:/\bmore\s+easier\b/i, msg:"двойное сравнение", fix:"easier"},
    {re:/\bcan\s+able\s+to\b/i, msg:"can able to", fix:"can / be able to"},
    {re:/\b(want|need|plan|decided|hope|intend|offer|wish|expect|choose|try|manage)\s+(?!to\b)(me\s+|us\s+|you\s+)?(see|go|make|take|know|apply|join|send|write|visit|attend|get|buy|use|meet|learn|start|ask|request|prepare|choose|understand|discuss|try)\b/i, msg:"после want/need/plan нужен to", fix:"want to see"},
    {re:/\bwould like\s+(see|go|make|take|know|apply|join|send|write|visit|attend|get|buy|use|meet|learn|start|ask|request|prepare|choose|understand|discuss|try|suggest|share|thank|apologize|confirm|schedule|reschedule)\b/i, msg:"после would like перед глаголом нужен to", fix:"would like to $1"},
    {re:/\blook forward to\s+(hear|see|meet|receive|work|discuss|read|get|learn|know)\b/i, msg:"look forward to + глагол без -ing", fix:"look forward to hearing / to seeing"},
    {re:/\bto\s+to\b/i, msg:"двойное to", fix:"to"},
    {re:/\b(am|is|are)\s+not\s+agree\b/i, msg:"agree не работает с am", fix:"do not agree"},
    {re:/\bam\s+agree\b/i, msg:"agree не работает с am", fix:"do agree"},
    {re:/\bdont\b/i, msg:"пропущен апостроф", fix:"don't"},
    {re:/\bdoesnt\b/i, msg:"пропущен апостроф", fix:"doesn't"},
    {re:/\bdidnt\b/i, msg:"пропущен апостроф", fix:"didn't"},
    {re:/\bcant\b/i, msg:"пропущен апостроф", fix:"can't"},
    {re:/\bcouldnt\b/i, msg:"пропущен апостроф", fix:"couldn't"},
    {re:/\bwouldnt\b/i, msg:"пропущен апостроф", fix:"wouldn't"},
    {re:/\bshouldnt\b/i, msg:"пропущен апостроф", fix:"shouldn't"},
    {re:/\bisnt\b/i, msg:"пропущен апостроф", fix:"isn't"},
    {re:/\barent\b/i, msg:"пропущен апостроф", fix:"aren't"},
    {re:/\bwasnt\b/i, msg:"пропущен апостроф", fix:"wasn't"},
    {re:/\bwerent\b/i, msg:"пропущен апостроф", fix:"weren't"},
    {re:/\bim\b(?![a-z])/i, msg:"пропущен апостроф", fix:"I'm"},
    {re:/\bive\b(?![a-z])/i, msg:"пропущен апостроф", fix:"I've"},
    {re:/\byour\s+(welcome|right|going|not|able|wrong)\b/i, msg:"your / you're", fix:"you're"},
    {re:/\btheir\s+(going|not|are)\b/i, msg:"their / they're", fix:"they're"},
    {re:/\bits\s+(important|not|clear|possible|easy|hard|true|best|useless)\b/i, msg:"its / it's", fix:"it's"},
    {re:/\b(more|less|rather|greater|fewer|smaller|other|another|less)\s+then\b/i, msg:"then / than", fix:"than"},
    {re:/\bhave\s+(an?\s+)?affect\b/i, msg:"affect / effect", fix:"have an effect"},
    {re:/\bdiscuss\s+about\b/i, msg:"лишний about", fix:"discuss"},
    {re:/\bmention\s+about\b/i, msg:"лишний about", fix:"mention"},
    {re:/\bexplain\s+me\b/i, msg:"нужен to", fix:"explain to me"},
    {re:/\bcontact\s+to\b/i, msg:"лишний to", fix:"contact"},
    {re:/\bmarried\s+with\b/i, msg:"married with", fix:"married to"},
    {re:/\bdepends?\s+of\b/i, msg:"предлог после depend — всегда on!", fix:"depends on / depend on"},
    {re:/\bcan\s+not\s+longer\b/i, msg:"неверное отрицание", fix:"can no longer"},
    {re:/\bdear\s+the\s+/i, msg:"артикль the после Dear не ставится", fix:"Dear Volunteer Coordinator,"},
    {re:/\b(belive|beleive)\b/i, msg:"частая опечатка", fix:"believe"},
    {re:/\bwold\b/i, msg:"частая опечатка", fix:"would"},
    {re:/\bgouverments?\b/i, msg:"частая опечатка", fix:"governments / government"},
    {re:/\b(opion|opibion)\b/i, msg:"частая опечатка", fix:"opinion"},
    {re:/\brason\b/i, msg:"частая опечатка", fix:"reason"},
    {re:/\bactiviti\b/i, msg:"частая опечатка", fix:"activity"},
    {re:/\bwrining\b/i, msg:"частая опечатка", fix:"writing"},
    {re:/\bsitiation\b/i, msg:"частая опечатка", fix:"situation"},
    {re:/\binstrustor\b/i, msg:"частая опечатка", fix:"instructor"},
    {re:/\bon\s+the\s+ther\s+hsnd\b/i, msg:"опечатка", fix:"on the other hand"},
    {re:/\b(AI|it|this|that)\s+it\s+is\b/i, msg:"двойное подлежащее (убери it)", fix:"AI is / this is"},
    {re:/\bunderstand\s+[A-Z][a-z]+\s+to\b/i, msg:"«тоже» пишется too (две o)!", fix:"... too"},
    {re:/\b(since|for)\s+(\w+)\s+(\w+)\s+ago\b/i, msg:"since/for не сочетается с ago", fix:"two years ago / for two years"},
    {re:/(?<!\b(?:have|has|had|'ve|'s|'d)\s)\b(worked|studied|lived|attended|visited|traveled|travelled)\b[^.!?]{0,20}\bsince\b/i, msg:"since + прошедшее время", fix:"have $1 since"},
    {re:/\b(am|is|are)\s+\w+ing\s+since\b/i, msg:"since требует Present Perfect", fix:"have been working since"},
    {re:/\byesterday\b[^.!?]{0,25}\b(i|we)\s+(go|work|study|visit|meet|call|write|finish|send)\b/i, msg:"вчера — прошедшее время", fix:"I went / I called"},
    {re:/\btomorrow\b[^.!?]{0,25}\b(i|we)\s+(went|came|did|saw)\b/i, msg:"завтра — будущее время", fix:"I will go"},
    {re:/\balthough\b[^.!?]{0,60}\bbut\b/i, msg:"although + but", fix:"одно из двух: although или but"},
    {re:/\bbecause\b[^.!?]{0,60}\bso\b/i, msg:"because + so", fix:"одно из двух: because или so"},
    {re:/\bdespite\b[^.!?]{0,60}\bhowever\b/i, msg:"despite + however", fix:"одно из двух"},
    {re:/\b(don't|doesn't|didn't|can't|won't|cannot)\s+\w+\s+no\b/i, msg:"двойное отрицание", fix:"don't … any"},
    {re:/\bno\s+(one|body|thing)\s+(?:can't|cannot|won't|didn't|doesn't|haven't|hasn't|never)\b/i, msg:"двойное отрицание", fix:"no one can / nobody has"},
    {re:/\beach\s+of\s+the\s+\w+\s+have\b/i, msg:"each of … have", fix:"has"},
    {re:/\bnumber\s+of\s+\w+\s+are\b/i, msg:"the number of … are", fix:"is"},
    {re:/\ba\s+(hour|honest|honor)\b/i, msg:"a + звук гласной", fix:"an hour / an honest"},
    {re:/\ban\s+(?!hour|honest|honor|heir|hourly|honestly|honesty|mba\b|ngo\b|led\b|lcd\b|mri\b|sms\b|html\b|mp3\b|fbi\b|nfl\b|sos\b|x-?ray\b)[bcdfghjklmnpqrstvwxyz]\w+/i, msg:"an + согласный звук", fix:"a university / a book"},
    {re:/\ba\s+(apple|email|error|exam|exercise|event|idea|item|island|english|example|email)\b/i, msg:"a + звук гласной", fix:"an error / an idea"},
    {re:/\bthe\s+most\s+unique\b/i, msg:"most + абсолютная степень", fix:"unique"},
    {re:/\bvery\s+unique\b/i, msg:"unique не требует very", fix:"unique"},
    {re:/\bto\s+say\s+shorter\b/i, msg:"калька с русского", fix:"in short"},
    {re:/\bhave\s+been\s+participated\b/i, msg:"participate — активный залог, не пассив", fix:"have participated"},
    {re:/\blook\s+forward\s+for\s+hearing\s+you\b/i, msg:"устойчивая фраза: to + -ing + from you", fix:"look forward to hearing from you"},
    {re:/\blook\s+forward\s+for\b/i, msg:"нужен предлог to, а не for", fix:"look forward to"},
    {re:/\band\s+than\b/i, msg:"than = сравнение, then = затем", fix:"and then"},
    {re:/\bAlso,\s+Could\b/, msg:"после запятой с маленькой буквы", fix:"Also, could"},
    {re:/\b(inquire|know|ask|tell\s+me)\s+witch\b/i, msg:"опечатка: witch = ведьма, which = какой", fix:"inquire which"},
    {re:/\bwitch\s+(companies|ones?|time|day|room|events?|of|projects?|program|course|students?|teams?)\b/i, msg:"опечатка: witch = ведьма, which = какой", fix:"which $1"},
    {re:/\bmore\s+better\b/i, msg:"двойное сравнение", fix:"better"}
  ];

  /* Частые опечатки для офлайн-резерва (точные замены для подсветки в тексте) */
  const TYPOS = {
    "especcially":"especially","especialy":"especially","expecially":"especially",
    "inernational":"international","internationall":"international",
    "campuse":"campus","belive":"believe","beleive":"believe","forvard":"forward","foward":"forward",
    "additon":"addition","adition":"addition","recieve":"receive","receve":"receive","definately":"definitely",
    "seperate":"separate","occured":"occurred","untill":"until","tommorow":"tomorrow","tomorow":"tomorrow",
    "enviroment":"environment","goverment":"government","diferent":"different","intresting":"interesting",
    "wich":"which","becuase":"because","becouse":"because","thier":"their","freind":"friend","langauge":"language",
    "begining":"beginning","commitee":"committee","recomend":"recommend","requirment":"requirement",
    "requirments":"requirements","auditon":"audition","rehersal":"rehearsal","shedule":"schedule",
    "calender":"calendar","neccessary":"necessary","necesary":"necessary","accomodation":"accommodation",
    "adress":"address","bussiness":"business","studing":"studying","writting":"writing","tought":"thought",
    "allways":"always","finaly":"finally","usualy":"usually","probly":"probably","maby":"maybe","particpate":"participate",
    "recruting":"recruiting","intership":"internship","interships":"internships","possiple":"possible",
    "phisics":"physics","competitiona":"competitions","compettitions":"competitions","mem":"me",
    "thw":"the","teh":"the","atending":"attending","publshed":"published","coordintor":"coordinator","engeneering":"engineering",
    "impotite":"impolite","instanse":"instance","throught":"through","wheather":"whether","fouder":"founder","fot":"for"
  };

  const DOUBLE_OK = new Set(["had","that","very","no","so","in","mm","ha"]);

  /* ---------------- текст: разбор ---------------- */
  function analyseText(text){
    const raw = text||"";
    const low = raw.toLowerCase();
    const w = words(raw);
    const sents = sentences(raw);
    const errs = [];
    const ERRS_W={ "Грамматика":1, "Орфография":0.9, "Регистр":0.8, "Повтор":0.5, "Пробел":0.4, "Пунктуация":0.6 };
    const push=(type,msg,fix,quote)=>errs.push({type,msg,fix:fix||"",quote:quote||"",w:ERRS_W[type]||0.7});

    // частые опечатки (точное совпадение для подсветки прямо в тексте)
    const seenTypo = new Set();
    const toksAll = raw.match(/\b[A-Za-z]+\b/g)||[];
    for(const tk of toksAll){
      const lo = tk.toLowerCase();
      if(TYPOS[lo] && !seenTypo.has(lo)){
        seenTypo.add(lo);
        push("Орфография", "опечатка", TYPOS[lo], tk);
      }
    }
    // повтор слова
    const toks = raw.match(/[A-Za-z']+/g)||[];
    for(let i=0;i<toks.length-1;i++){
      const a=toks[i].toLowerCase(), b=toks[i+1].toLowerCase();
      if(a===b && a.length>1 && !DOUBLE_OK.has(a)) push("Повтор","слово продублировано: «"+a+"»", a, a+" "+b);
    }
    // пробелы и знаки
    const noSpAfter = raw.match(/[A-Za-z][.!?][A-Z]/);
    if(noSpAfter){
      const q = noSpAfter[0];
      push("Пробел","пропущен пробел после знака препинания", q[0]+q[1]+" "+q[2], q);
    }
    if(/\s[,.;!?]/.test(raw)) push("Пробел","пробел перед знаком препинания","убери пробел");
    if(/\w {2,}\w/.test(raw)) push("Пробел","двойной пробел","один пробел");
    // «Best regards,\nYahor» в конце письма не требует точки
    const trimmed = raw.trim();
    const endsWithSign = /(best regards|sincerely|kind regards|regards|thank you|thanks|yours sincerely|yours truly),?\s*\n+\s*[A-Z][a-z]+(\s+[A-Z][a-z]+)?$/i.test(trimmed);
    if(trimmed && !endsWithSign && !/[.!?»\"]\s*$/.test(trimmed)) push("Пунктуация","нет завершающего знака в конце","поставь точку");
    // «i» строчными (exact quote " i " или ", i ")
    const badI = raw.match(/(^|[^\w'])i(?=[^\w']|$)/g);
    if(badI) push("Регистр","«i» строчными буквами ("+badI.length+"×)","I","i");
    // калька «at all» в утвердительном предложении
    sents.forEach(s=>{
      if(/\bat all\b/i.test(s) && !/\b(not|n't|no|never|nothing|hardly|without)\b/i.test(s) && !/\?\s*$/.test(s)){
        push("Грамматика","«at all» используется только в отрицаниях и вопросах","overall","at all");
      }
    });
    // предложения с маленькой буквы
    sents.forEach(s=>{
      const m=s.match(/^["'«(]?([a-zа-я])/);
      if(m) push("Регистр","предложение начинается со строчной буквы","с большой буквы", s.slice(0,40));
    });
    // грамматические правила
    const matchedSpans = [];
    RULES.forEach(r=>{
      const m = raw.match(r.re);
      if(m){
        const st = m.index != null ? m.index : raw.indexOf(m[0]);
        const en = st + m[0].length;
        if(matchedSpans.some(([a,b])=>Math.max(a,st)<Math.min(b,en))) return;
        matchedSpans.push([st,en]);
        const fixStr = String(r.fix||"").replace(/\$1/g, m[1]||"");
        push("Грамматика", r.msg, fixStr, m[0]);
      }
    });

    const lens = sents.map(s=>words(s).length).filter(n=>n>0);
    const avg = lens.length? Math.round(lens.reduce((a,b)=>a+b,0)/lens.length):0;
    const maxLen = lens.length? Math.max.apply(null,lens):0;
    const shortSents = lens.filter(n=>n<6).length;
    const longSents = lens.filter(n=>n>32).length;
    const starts = sents.map(s=>(s.match(/^["'«(]*([A-Za-z]+)/)||[,""])[1].toLowerCase());
    const startCounts = {}; starts.forEach(x=>{ if(x) startCounts[x]=(startCounts[x]||0)+1; });
    const topStart = Object.keys(startCounts).sort((a,b)=>startCounts[b]-startCounts[a])[0]||"";
    const sameStart = starts.length>=3 && startCounts[topStart]/starts.length>0.6;

    const lowW = w.map(stem);
    const uniqW = uniq(lowW);
    const ttr = w.length? uniqW.length/w.length : 0;
    const conn = CONNECTORS.filter(c=>low.indexOf(c)>=0);
    const acad = uniqW.filter(x=>ACADEMIC.has(x)).length;
    const rep = {};
    lowW.forEach(x=>{ if(x.length>5 && !STOP.has(x)) rep[x]=(rep[x]||0)+1; });
    const repeats = Object.keys(rep).filter(k=>rep[k]>=4).sort((a,b)=>rep[b]-rep[a]).slice(0,5).map(k=>({word:k,n:rep[k]}));
    const details = (raw.match(/\b\d+(\.\d+)?\b/g)||[]).length + (raw.match(/\b(19|20)\d{2}\b/g)||[]).length;

    return {raw, low, w, sents, errs, lens, avg, maxLen, shortSents, longSents, sameStart, topStart,
      ttr, conn, acad, repeats, details, uniqW};
  }

  /* ---------------- покрытие пунктов задания ---------------- */
  function conceptGroups(bullet){
    const bw = words(bullet).filter(x=>!STOP.has(x) && x.length>2 && !INSTR.has(x));
    if(!bw.length) return [];
    const groups=[], seen={};
    bw.forEach(w=>{
      let gid=-1;
      CONCEPTS.forEach((g,gi)=>{ if(gid<0 && g.some(x=>x===w || (x.length>4 && w.length>4 && (x.startsWith(w)||w.startsWith(x))))) gid=gi; });
      if(gid>=0){ if(!seen["c"+gid]){ seen["c"+gid]=1; groups.push(CONCEPTS[gid]); } }
      else { if(!seen["l"+w]){ seen["l"+w]=1; groups.push([w]); } }
    });
    return groups;
  }
  function conceptHit(group, textLow){
    return group.some(x=>{
      if(x.indexOf(" ")>-1) return textLow.indexOf(x)>=0;
      if(x.length>4) return textLow.indexOf(x)>=0 || textLow.indexOf(stem(x))>=0;
      return new RegExp("\\b"+x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b").test(textLow);
    });
  }
  function bulletCoverage(bullet, text, lowText){
    const raw = words(bullet).filter(x=>!STOP.has(x) && x.length>2 && !INSTR.has(x));
    // общие пункты дискуссии («выскажите мнение») проверяются через структуру, а не через лексику
    if(raw.length && raw.every(x=>GENERIC_BULLET.has(x))) return {covered:true, matched:0, total:0, evidence:"", generic:true};
    const groups = conceptGroups(bullet);
    if(!groups.length) return {covered:true, matched:0, total:0, evidence:"", generic:true};
    const hit = groups.map(g=>conceptHit(g, lowText));
    const matched = hit.filter(Boolean).length;
    const covered = matched>=Math.ceil(groups.length*0.5) && matched>0;
    let best="", bestN=-1;
    sentences(text).forEach(s=>{
      const sl=s.toLowerCase();
      const n=groups.reduce((acc,g)=>acc+(conceptHit(g,sl)?1:0),0);
      if(n>bestN){ bestN=n; best=s.trim(); }
    });
    return {covered, matched, total:groups.length, evidence:best.slice(0,180)};
  }

  function contentWords(sentence){
    return words(sentence).filter(x=>!STOP.has(x) && x.length>2);
  }

  /* ---------------- Writing ---------------- */
  function checkWriting(text, task, kind, skelItems){
    const kind2 = kind||"email";
    const a = analyseText(text);
    const bullets = (task&&task.bullets)||[];
    const topicSentence = kind2==="email" ? ((task&&task.situation)||"") : ((task&&task.question)||"");
    const topicWords = contentWords(topicSentence).slice(0,8);
    const tSet = new Set(words(text).map(stem));
    const topicHit = topicWords.filter(x=> tSet.has(stem(x))).length;
    const topicRatio = topicWords.length? topicHit/topicWords.length : 0;

    const bul = bullets.map(b=>{
      const c = bulletCoverage(b, text, a.low);
      return {text:b, covered:c.covered, matched:c.matched, total:c.total, evidence:c.evidence, generic:!!c.generic};
    });
    // в дискуссии пункты задания общие («выскажите мнение») — там проверяем структуру, а не лексику
    const realBul = bul.filter(b=>!b.generic);
    const useBul = realBul.length? realBul : [];
    const coveredCount = useBul.length? useBul.filter(b=>b.covered).length : (a.sents.length>=3?1:0);
    const allCovered = useBul.length? coveredCount===useBul.length : a.sents.length>=3;

    // структура: используем детектор каркаса из приложения, если он есть
    let struct = {done:[], missing:[]};
    if(typeof window.__etsSkelCheck === "function") struct = window.__etsSkelCheck(text, kind2);

    const wc = a.w.length;
    const lenScore = kind2==="email" ? (wc>=100&&wc<=155?0 : wc>=85&&wc<=180?0.5 : wc>=70?1 : wc>=50?1.5 : 2.5)
                                   : (wc>=100?0 : wc>=85?0.5 : wc>=70?1 : wc>=50?1.5 : 2.5);
    const errSum = a.errs.reduce((s,e)=>s+(e.w||0.7),0);
    const errDensity = wc? (errSum/wc*100) : 0;
    let errPenalty = 0;
    if(errDensity>0 && errDensity<=1) errPenalty=0;
    else if(errDensity<=2) errPenalty=0.5;
    else if(errDensity<=3.5) errPenalty=1;
    else if(errDensity<=5.5) errPenalty=1.5;
    else if(errDensity<=8) errPenalty=2.5;
    else errPenalty=3.5;
    let varietyPenalty = 0;
    if(a.ttr>=0.55) varietyPenalty=0;
    else if(a.ttr>=0.45) varietyPenalty=0.5;
    else if(a.ttr>=0.38) varietyPenalty=1;
    else varietyPenalty=1.5;
    const sentPenalty = (a.avg>=12&&a.avg<=22) ? 0 : (a.avg>=9&&a.avg<=26 ? 0.5 : 1);
    let taskBase = allCovered ? 6 : (coveredCount===2?4.5: coveredCount===1?3:1.5);
    if(taskBase===6 && lenScore>0) taskBase=5;
    const taskScore = Math.max(1, taskBase - lenScore*0.8);
    const ling = Math.max(1, 6 - errPenalty - varietyPenalty - sentPenalty - lenScore*0.3);
    const discPenalty = a.conn.length>=5?0 : a.conn.length>=3?0.5 : a.conn.length>=1?1:1.5;
    const structPenalty = struct.missing.length? Math.min(2, struct.missing.length*0.5) : 0;
    const startPenalty = a.sameStart?0.5:0;
    const disc = Math.max(1, 6 - discPenalty - structPenalty - startPenalty - lenScore*0.3);
    const detailPenalty = a.details>=3?0 : a.details>=1?0.5:1;
    const topic = Math.max(1, 6 - lenScore*1.0 - detailPenalty - (topicRatio<0.35?0.5:0));

    const traits = {
      task: round5(taskScore),
      ling: round5(ling),
      disc: round5(disc),
      topic: round5(topic)
    };
    // Офлайн-проверка НЕ выставляет официальный или тренировочный балл (нет анализа смысла/тона/аргументации) —
    // возвращаем только диагностические подсказки (опечатки, пункты, длина, повторы), band = null!
    const trimmedEnd = String(text || "").trim();
    const cutOff = trimmedEnd.length > 20 && !/[.!?]["')»]?$/.test(trimmedEnd);
    const notes = [];
    if(cutOff) notes.push("Текст оборван на полуслове — на реальном TOEFL это сразу режет балл.");
    if(!allCovered) notes.push("Не все пункты задания раскрыты — это главный источник потери баллов.");
    if(wc<(kind2==="email"?100:90)) notes.push("Текст короткий: "+wc+" слов. ETS ждёт развёрнутый ответ ("+(kind2==="email"?"110–140":"100–130")+" слов).");
    if(a.errs.length) notes.push("Ошибок найдено: "+a.errs.length+" ("+errDensity.toFixed(1)+" на 100 слов).");
    if(!a.conn.length) notes.push("Нет связующих слов — текст читается как набор фраз.");
    if(a.sameStart) notes.push("Почти все предложения начинаются с «"+a.topStart+"» — добавь разнообразия.");
    if(struct.missing.length) notes.push("Не хватает блоков структуры: "+struct.missing.join(", ")+".");
    return {kind:kind2, words:wc, sentences:a.sents.length, avgSent:a.avg, maxSent:a.maxLen,
      ttr:Math.round(a.ttr*100)/100, errors:a.errs, bullets:bul, coveredCount, bulTotal:useBul.length, struct, traits,
      band:null, diagnosticOnly:true, cutOff, notes,
      connectors:a.conn, repeats:a.repeats, details:a.details, topicRatio:Math.round(topicRatio*100)/100};
  }

  /* ---------------- Speaking: метрики аудио ---------------- */
  function analyseAudio(arrayBuffer){
    return new Promise(resolve=>{
      try{
        const AC = window.AudioContext||window.webkitAudioContext;
        if(!AC) return resolve(null);
        const ctx = new AC();
        ctx.decodeAudioData(arrayBuffer.slice(0), buf=>{
          const ch = buf.getChannelData(0);
          const sr = buf.sampleRate;
          const win = Math.floor(sr*0.02);
          const rms=[];
          for(let i=0;i+win<ch.length;i+=win){
            let s=0; for(let j=0;j<win;j++) s+=ch[i+j]*ch[i+j];
            rms.push(Math.sqrt(s/win));
          }
          const peak = Math.max.apply(null, rms.concat([0.0001]));
          const thresh = Math.max(0.006, peak*0.14);
          let inSilence=true, silStart=0, sil=0, speech=0, total=rms.length;
          const pauses=[];
          rms.forEach((v,i)=>{
            const loud = v>thresh;
            if(loud){ speech++; if(inSilence){ inSilence=false; const d=(i-silStart)*0.02; if(d>=0.35) pauses.push(Math.round(d*10)/10); } }
            else { if(!inSilence){ inSilence=true; silStart=i; } }
          });
          if(inSilence) sil=0;
          const dur = buf.duration;
          const speechTime = speech*0.02;
          resolve({duration:Math.round(dur*100)/100, speechTime:Math.round(speechTime*100)/100,
            silence:Math.round((dur-speechTime)*100)/100, pauses:pauses, pauseCount:pauses.length,
            longestPause:pauses.length?Math.max.apply(null,pauses):0, sr});
        }, ()=>resolve(null));
      }catch(e){ resolve(null); }
    });
  }

  function compareTranscript(tr, reference){
    if(!tr) return null;
    const norm = s => (s||"").toLowerCase().replace(/[^a-z' ]/g," ").split(/\s+/).filter(Boolean).map(stem);
    const t = norm(tr), r = norm(reference);
    if(!r.length) return null;
    const tSet = new Set(t);
    const missing = r.filter(x=>!tSet.has(x));
    const rSet = new Set(r);
    const extra = t.filter(x=>!rSet.has(x));
    const hit = r.length-missing.length;
    return {accuracy:Math.round(hit/r.length*100), matched:hit, total:r.length, missing:missing.slice(0,12), extra:extra.slice(0,8), words:t.length};
  }

  /* ---------------- Speaking: оценка ---------------- */
  function checkSpeaking(o){
    const kind = o.kind||"lnr";
    const ref = o.reference||"";
    const refWords = words(ref).length;
    const cmp = o.transcript ? compareTranscript(o.transcript, ref) : null;
    const au = o.audio||null;
    const notes=[], metrics={};
    let flu=6, pron=6, comp=6;

    if(kind==="lnr"){
      if(cmp){
        metrics.accuracy = cmp.accuracy;
        metrics.missing = cmp.missing;
        comp = cmp.accuracy>=90?6 : cmp.accuracy>=78?5 : cmp.accuracy>=65?4 : cmp.accuracy>=50?3 : cmp.accuracy>=30?2 : 1;
        notes.push("Распознано слов: "+cmp.matched+" из "+cmp.total+" ("+cmp.accuracy+" %).");
        if(cmp.missing.length) notes.push("Не услышано/не произнесено: "+cmp.missing.slice(0,6).join(", ")+".");
      }else{
        comp = 4.5;
        notes.push("Речь не распознана автоматически (нет сервиса распознавания) — оценка точности приблизительная, по времени и паузам.");
      }
      if(au){
        metrics.duration=au.duration; metrics.pauses=au.pauseCount; metrics.longestPause=au.longestPause;
        const rate = au.speechTime>0? refWords/au.speechTime : 0;
        metrics.wordsPerSec = Math.round(rate*10)/10;
        const pausePenalty = au.pauseCount>4? 1.5 : au.pauseCount>2? 1 : au.pauseCount>0? 0.5 : 0;
        const longPausePenalty = au.longestPause>1.2? 1 : au.longestPause>0.7? 0.5 : 0;
        flu = Math.max(1, 6 - pausePenalty - longPausePenalty);
        if(refWords){
          const expected = refWords/2.6;
          const ratio = au.speechTime/expected;
          if(ratio<0.55) notes.push("Говорил заметно короче эталона ("+Math.round(ratio*100)+" % времени) — скорее всего, потерял часть фразы.");
          else if(ratio>1.5) notes.push("Говорил в "+Math.round(ratio)+" раза дольше эталона — слишком много пауз.");
        }
        pron = Math.max(1, 6 - pausePenalty*0.5 - longPausePenalty*0.5);
      }else{
        flu=5; pron=5;
        notes.push("Аудио не найдено — оценка только по распознанному тексту.");
      }
    }else{
      // Take an Interview
      const txt = (o.transcript||"").toLowerCase();
      const hasThesis = /\b(in my opinion|i believe|i think|in my view|personally|the main reason|what i mean)\b/.test(txt);
      const hasReason = /\bbecause\b|\bsince\b|\bthe reason\b|\bwhat matters\b|\bimportant\b/.test(txt);
      const hasExample = /\bfor example\b|\bfor instance\b|\bin my project\b|\bin my school\b|\blast year\b|\bi once\b|\bwe built\b|\bmy team\b|\bfor example when\b/.test(txt);
      const hasConcl = /\btherefore\b|\bfor this reason\b|\bin conclusion\b|\bthat is why\b|\bin the end\b|\boverall\b/.test(txt);
      metrics.structure = {thesis:hasThesis, reason:hasReason, example:hasExample, conclusion:hasConcl};
      let sPen = 0;
      if(!hasThesis) sPen+=1; if(!hasReason) sPen+=0.5; if(!hasExample) sPen+=1;
      // По официальной рубрике ETS 2026 в Take an Interview формальный вывод НЕ обязателен — штраф не ставим!
      comp = Math.max(1, 6 - sPen);
      if(!hasThesis) notes.push("Нет чёткой позиции в начале — ответь прямо в первые 5 секунд.");
      if(!hasExample) notes.push("Нет конкретного примера — это ключевая часть ответа.");
      if(cmp) metrics.words = cmp.words;
      if(au){
        metrics.duration=au.duration; metrics.pauses=au.pauseCount; metrics.longestPause=au.longestPause;
        const pausePenalty = au.pauseCount>4? 1.5 : au.pauseCount>2? 1 : au.pauseCount>0? 0.5 : 0;
        const longPausePenalty = au.longestPause>1.2? 1 : au.longestPause>0.7? 0.5 : 0;
        const wpm = au.speechTime>0? Math.round((au.speechTime>0 && cmp? cmp.words:0)/au.speechTime*60) : 0;
        metrics.wpm = wpm;
        if(cmp && wpm){
          if(wpm<90) notes.push("Темп "+wpm+" слов/мин — медленно, речь звучит неуверенно.");
          else if(wpm>175) notes.push("Темп "+wpm+" слов/мин — слишком быстро, риск смазать произношение.");
        }
        flu = Math.max(1, 6 - pausePenalty - longPausePenalty);
        pron = Math.max(1, 6 - pausePenalty*0.6 - longPausePenalty*0.4);
      }else{ flu=5; pron=5; }
    }
    const traits = {flu:round5(flu), pron:round5(pron), comp:round5(comp)};
    const band = round5((traits.flu+traits.pron+traits.comp)/3);
    return {kind, traits, band, metrics, notes, transcript:o.transcript||""};
  }

  /* ---------------- секционный пересчёт по официальной таблице ETS 2026 ---------------- */
  function basBand(raw){ return practiceBand(raw, 10, "W") ?? 1; }
  function lnrBand(raw){ return practiceBand(raw, 35, "S") ?? 1; }
  function tiBand(raw){ return practiceBand(raw, 20, "S") ?? 1; }
  function writingBand(basRaw, emailBand, discBand){
    const parts=[basBand(basRaw||0), emailBand||1, discBand||1];
    return round5(parts.reduce((a,b)=>a+b,0)/parts.length);
  }
  function speakingBand(lnrRaw, tiBandV){ return round5((lnrBand(lnrRaw||0)+tiBand(tiBandV||0))/2); }
  function overallBand(bands){ return round5(bands.reduce((a,b)=>a+b,0)/bands.length); }

  /* ---------------- пооценка одной реплики LnR и одного ответа TI ---------------- */
  function scoreLnrLine(reference, audio, transcript){
    const refWords = words(reference).length;
    const cmp = transcript ? compareTranscript(transcript, reference) : null;
    let score = 0; const why = [];
    if(cmp){
      score = cmp.accuracy>=95?5 : cmp.accuracy>=88?4.5 : cmp.accuracy>=78?4 : cmp.accuracy>=65?3
            : cmp.accuracy>=50?2.5 : cmp.accuracy>=35?1.5 : cmp.accuracy>=18?1 : 0;
      why.push("слов совпало: "+cmp.matched+" из "+cmp.total+" ("+cmp.accuracy+" %)");
      if(cmp.missing.length) why.push("не услышано: "+cmp.missing.slice(0,5).join(", "));
    }
    if(audio){
      const expected = Math.max(1, refWords/2.6);
      const ratio = audio.speechTime/expected;
      why.push("речь "+audio.speechTime+" с (эталон ≈ "+Math.round(expected)+" с), пауз "+audio.pauseCount);
      if(!cmp){
        score = ratio>=0.95&&audio.pauseCount<=1?4.5 : ratio>=0.8?4 : ratio>=0.65?3.5 : ratio>=0.5?2.5 : ratio>=0.3?1.5 : 0.5;
        why.push("оценка по времени и паузам (речь не распознана)");
      }
      if(audio.pauseCount>2){ score=Math.max(0, score-0.5); why.push("много пауз — теряется беглость"); }
      if(audio.longestPause>1.2){ score=Math.max(0, score-0.5); why.push("длинная пауза "+audio.longestPause+" с"); }
    }else if(!cmp){
      why.push("нет записи и нет распознавания речи");
    }
    return {score:Math.max(0, Math.min(5, score)), why};
  }

  function scoreTiAnswer(transcript, audio){
    // Офлайн-режим НЕ выставляет балл за наличие слов-маркеров вроде «for example» и НЕ ставит балл по объёму слов:
    // возвращаем только объективные технические метрики записи, score = null (требуется AI-оценка).
    const why = [];
    const wc = words(transcript||"").length;
    if(!transcript) why.push("нет расшифровки речи");
    if(audio){
      why.push("речь "+audio.speechTime+" с из 45 · пауз "+audio.pauseCount+(audio.longestPause?(" (макс "+audio.longestPause+" с)"):""));
    } else why.push("нет аудиозаписи");
    if(wc) why.push("слов: "+wc+" (для балла 0–5 нужна AI-проверка смысла и аргументации)");
    return {score:null, diagnosticOnly:true, why};
  }

  /* Версия калибровки оценщика (фиксируется в каждой новой записи истории) */
  const GRADER_VERSION = "v12.0-ets2026-audited";

  /* Приблизительный тренировочный ориентир для ОДНОГО письменного/устного задания по сырому баллу 0–5.
     ВАЖНО: ETS НЕ публикует формулу «один текст 0–5 → секция 1–6». Одно задание не может выставлять секционный балл 6.0!
     Потолок одного задания: идеальные 5/5 → 6.0, 4.5→5.0, 4→4.5, 3.5→4.0, 3→3.5... */
  function raw5ToApproxBand(raw5) {
    if (!Number.isFinite(raw5) || raw5 < 0 || raw5 > 5) return null;
    if (raw5 <= 0) return 1.0;
    if (raw5 >= 4.95) return 6.0;
    const approx = Math.min(5.5, Math.max(1.0, Math.round((raw5 + 0.5) * 2) / 2));
    return approx;
  }

  /* Сверка пропуска Complete the Words с учётом допустимой орфографии UK/US и проверенных альтернатив */
  const CTW_SPELLING_EQUIV = [
    ["color","colour"],["colors","colours"],["colored","coloured"],["colorful","colourful"],
    ["center","centre"],["centers","centres"],["centered","centred"],
    ["favorite","favourite"],["favorites","favourites"],["favor","favour"],["favorable","favourable"],
    ["neighbor","neighbour"],["neighbors","neighbours"],["neighborhood","neighbourhood"],
    ["behavior","behaviour"],["behaviors","behaviours"],["honor","honour"],["labor","labour"],
    ["program","programme"],["programs","programmes"],["catalog","catalogue"],
    ["canceled","cancelled"],["canceling","cancelling"],["traveled","travelled"],["traveling","travelling"],
    ["labeled","labelled"],["modeled","modelled"],["theater","theatre"],["meter","metre"],["meters","metres"],
    ["organization","organisation"],["organizations","organisations"],["organize","organise"],["organized","organised"],
    ["analyze","analyse"],["analyzed","analysed"],["realize","realise"],["realized","realised"],
    ["recognize","recognise"],["recognized","recognised"],["minimize","minimise"],["maximize","maximise"],
    ["practice","practise"],["defense","defence"],["license","licence"],
    ["dialogue","dialog"],["focused","focussed"],["modeling","modelling"],["counselor","counsellor"],
    ["fulfill","fulfil"],["enrollment","enrolment"],["aging","ageing"],["gray","grey"]
  ];
  function ctwMatch(prefix, givenSuffix, expectedSuffix, alts) {
    const clean = (s) => String(s || "").trim().toLowerCase();
    const g = clean(givenSuffix);
    const e = clean(expectedSuffix);
    if (!g) return false;
    if (g === e) return true;
    if (Array.isArray(alts) && alts.some((a) => clean(a) === g)) return true;
    const p = clean(prefix);
    if (p) {
      const fullG = p + g;
      const fullE = p + e;
      for (const [us, uk] of CTW_SPELLING_EQUIV) {
        if ((fullG === us && fullE === uk) || (fullG === uk && fullE === us)) return true;
      }
    }
    return false;
  }

  /* Справочная таблица ETS Table 3 (Updated TOEFL iBT Test Overview, стр. 21):
     соответствие секционных баллов 1–6 ↔ старая шкала 0–30.
     ВНИМАНИЕ: ETS НЕ публикует формулу перевода сырых баллов 0–30 / 0–20 / 0–55 в 1–6!
     В тренажёре эта таблица используется как ПРИБЛИЗИТЕЛЬНЫЙ тренировочный ориентир для целой секции. */
  const ETS_CONCORDANCE_30 = {
    R: [[28.5,6.0],[26.5,5.5],[23.5,5.0],[21.5,4.5],[17.5,4.0],[11.5,3.5],[5.5,3.0],[3.5,2.5],[2.5,2.0],[1.5,1.5],[0,1.0]],
    L: [[27.5,6.0],[25.5,5.5],[21.5,5.0],[19.5,4.5],[16.5,4.0],[12.5,3.5],[8.5,3.0],[5.5,2.5],[3.5,2.0],[1.5,1.5],[0,1.0]],
    W: [[28.5,6.0],[26.5,5.5],[23.5,5.0],[20.5,4.5],[16.5,4.0],[14.5,3.5],[12.5,3.0],[10.5,2.5],[6.5,2.0],[2.5,1.5],[0,1.0]],
    S: [[27.5,6.0],[26.5,5.5],[24.5,5.0],[22.5,4.5],[19.5,4.0],[17.5,3.5],[15.5,3.0],[12.5,2.5],[9.5,2.0],[4.5,1.5],[0,1.0]],
  };

  function sectionRatioToBand(section, ratio) {
    if (!Number.isFinite(ratio)) return null;
    const c = Math.max(0, Math.min(1, ratio));
    if (c <= 0) return 0;
    const key = String(section || "").toUpperCase().slice(0, 1);
    const tbl = ETS_CONCORDANCE_30[key];
    if (tbl) {
      const pts30 = c * 30;
      for (const [minPts, band] of tbl) {
        if (pts30 >= minPts) return band;
      }
      return 1.0;
    }
    // Общая нейтральная таблица ETS для отдельных упражнений без привязки к секции
    const pts30 = c * 30;
    for (const [minPts, band] of ETS_CONCORDANCE_30.W) {
      if (pts30 >= minPts) return band;
    }
    return 1.0;
  }

  function ratioToBand(ratio, section) {
    return sectionRatioToBand(section, ratio);
  }

  function practiceBand(earned, possible, section) {
    if (!Number.isFinite(earned) || !Number.isFinite(possible) ||
        possible <= 0 || earned < 0 || earned > possible) return null;
    return sectionRatioToBand(section, earned / possible);
  }

  function formatBand(band) {
    if (!Number.isFinite(band)) return "—";
    return `${band.toFixed(1)} / 6`;
  }

  function bandColor(band) {
    if (!Number.isFinite(band)) return "var(--mut)";
    if (band >= 4.0) return "var(--ok-ink)";
    if (band >= 3.0) return "var(--warn-ink)";
    return "var(--bad-ink)";
  }

  function formatPracticeBand(earned, possible, section) {
    const band = practiceBand(earned, possible, section);
    return band === null ? "—" : `${band.toFixed(1)} / 6`;
  }

  return {GRADER_VERSION, raw5ToApproxBand, ctwMatch, practiceBand, sectionRatioToBand, ratioToBand, formatBand, bandColor, formatPracticeBand, checkWriting, checkSpeaking, analyseAudio, compareTranscript, basBand, lnrBand, tiBand,
    writingBand, speakingBand, overallBand, analyseText, bulletCoverage, round5, words, sentences,
    scoreLnrLine, scoreTiAnswer, CONNECTORS, RULES};
})();
