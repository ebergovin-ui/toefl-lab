/* TOEFL_WORD_CARDS.js — минималистичный DuoCards-тренажёр слов без лимитов,
   полностью встроенный внутрь основного приложения TOEFL Lab (вкладка «Карточки»).
   1-в-1 интерфейс DuoCards: меню сразу при входе, безлимитные огоньки 🔥, серия ☀️,
   Учить / Пройдено / Выучено, свайпы, C-Test, Слух, Тест, Колоды (342 слова) и Профиль. */
window.ETS_WORD_CARDS = (function () {
  "use strict";

  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const STYLE_ID = "etsWordCardsStyle";
  const CSS = `
/* Переменные на :root (чтобы фиксированные оверлеи .wc-session / .wc-modal-bg / .wc-toast в body ВСЕГДА имели плотный фон!) */
:root{
  --wc-bg:#F4F8FC;--wc-card:#FFFFFF;--wc-surface:#EEF3F8;
  --wc-line:rgba(15,23,42,.09);--wc-ink:#17212F;--wc-mut:#7A8699;
  --wc-blue:#0099F7;--wc-blue-soft:rgba(0,153,247,.12);
  --wc-green:#18A957;--wc-green-soft:rgba(24,169,87,.13);
  --wc-amber:#E68A00;--wc-amber-soft:rgba(230,138,0,.14);
  --wc-flame:#FF6B00;--wc-flame-soft:rgba(255,107,0,.13);
  --wc-red:#E5484D;--wc-red-soft:rgba(229,72,77,.13);
  --wc-shadow:0 8px 28px rgba(15,23,42,.08);
  --wc-shadow-btn:0 8px 22px rgba(0,153,247,.32);
}
[data-theme="dark"]{
  --wc-bg:#14161C;--wc-card:#1D2029;--wc-surface:#252A36;
  --wc-line:rgba(255,255,255,.09);--wc-ink:#F2F5FA;--wc-mut:#94A0B4;
  --wc-blue:#21A6FF;--wc-blue-soft:rgba(33,166,255,.16);
  --wc-green:#2ECC71;--wc-green-soft:rgba(46,204,113,.16);
  --wc-amber:#FFB020;--wc-amber-soft:rgba(255,176,32,.16);
  --wc-flame:#FF7A1A;--wc-flame-soft:rgba(255,122,26,.17);
  --wc-red:#F87171;--wc-red-soft:rgba(248,113,113,.16);
  --wc-shadow:0 12px 34px rgba(0,0,0,.44);
  --wc-shadow-btn:0 8px 22px rgba(33,166,255,.28);
}

.wc-root{max-width:520px;margin:0 auto;padding:4px 0 74px;color:var(--wc-ink)}
/* Жёсткий сброс глобальных стилей button из TOEFL_LAB.html внутри DuoCards-блоков и оверлеев */
.wc-root button,.wc-session button,.wc-modal-bg button{
  cursor:pointer;font-family:inherit;background:transparent;color:var(--wc-ink);
  border:0;box-shadow:none;padding:0;min-height:auto;letter-spacing:normal;
}
.wc-root button:hover,.wc-session button:hover,.wc-modal-bg button:hover{transform:none;filter:none;box-shadow:none}
.wc-root input,.wc-root textarea,.wc-modal-bg input,.wc-modal-bg textarea{
  width:100%;background:var(--wc-surface);border:1.5px solid var(--wc-line);
  border-radius:14px;padding:11px 14px;color:var(--wc-ink);outline:none;font-size:15px;min-height:auto;
}
.wc-root input:focus,.wc-root textarea:focus,.wc-modal-bg input:focus{border-color:var(--wc-blue);background:var(--wc-card)}

.wc-hero{display:flex;align-items:center;justify-content:center;gap:26px;padding:10px 0 18px}
.wc-root .wc-flame-ring{
  width:116px;height:116px;border-radius:50%;position:relative;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:var(--wc-card);box-shadow:var(--wc-shadow);border:1px solid var(--wc-line);
}
.wc-flame-ring svg{position:absolute;inset:0;width:116px;height:116px;transform:rotate(-90deg);pointer-events:none}
.wc-flame-ico{font-size:30px;line-height:1}
.wc-flame-val{font-size:17px;font-weight:900;color:var(--wc-flame);margin-top:2px;line-height:1.1}
.wc-flame-sub{font-size:10px;font-weight:700;color:var(--wc-mut);letter-spacing:.03em}
.wc-root .wc-sun{
  width:68px;height:68px;border-radius:50%;
  background:radial-gradient(circle,#FFE066 0%,#FFB703 78%);
  box-shadow:0 0 0 8px rgba(255,183,3,.18);
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  color:#7A4100;font-weight:900;font-size:22px;line-height:1;
}
.wc-sun small{font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;margin-top:1px}

.wc-tri{
  background:var(--wc-card);border-radius:20px;box-shadow:var(--wc-shadow);
  display:grid;grid-template-columns:repeat(3,1fr);padding:16px 8px;margin-bottom:16px;
  border:1px solid var(--wc-line);
}
.wc-root .wc-tri-col{
  display:flex;flex-direction:column;align-items:center;gap:4px;position:relative;padding:6px 4px;border-radius:12px;
}
.wc-root .wc-tri-col:active{background:var(--wc-surface)}
.wc-tri-col + .wc-tri-col::before{content:"";position:absolute;left:0;top:14%;bottom:14%;width:1px;background:var(--wc-line)}
.wc-tri-lbl{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.wc-tri-num{font-size:28px;font-weight:900;line-height:1.1}
.wc-blue{color:var(--wc-blue)}
.wc-green{color:var(--wc-green)}
.wc-amber{color:var(--wc-amber)}

.wc-root .wc-cta,.wc-session .wc-cta,.wc-modal-bg .wc-cta{
  width:100%;height:56px;min-height:56px;border-radius:999px;
  background:linear-gradient(180deg,#12A6FF,#008CE6);color:#FFFFFF;
  font-size:15.5px;font-weight:900;letter-spacing:.05em;text-transform:uppercase;
  box-shadow:var(--wc-shadow-btn);display:flex;align-items:center;justify-content:center;gap:8px;
  margin-bottom:14px;padding:0 20px;
}

.wc-mybar{
  background:var(--wc-card);border:1px solid var(--wc-line);border-radius:18px;box-shadow:var(--wc-shadow);
  display:flex;align-items:stretch;overflow:hidden;min-height:54px;margin-bottom:14px;
}
.wc-root .wc-mybar-left{
  flex:1;display:flex;align-items:center;justify-content:space-between;
  padding:0 18px;font-size:15.5px;font-weight:700;color:var(--wc-ink);text-align:left;min-height:54px;
}
.wc-root .wc-mybar-plus{
  width:58px;min-height:54px;border-left:1px solid var(--wc-line);
  display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:400;color:var(--wc-ink);
}
.wc-root .wc-mybar-left:active,.wc-root .wc-mybar-plus:active{background:var(--wc-surface)}

.wc-qstrip{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:4px}
.wc-root .wc-qchip{
  padding:8px 13px;border-radius:999px;background:var(--wc-card);border:1px solid var(--wc-line);
  font-size:12.5px;font-weight:700;color:var(--wc-mut);box-shadow:0 2px 8px rgba(15,23,42,.04);min-height:36px;
}
.wc-qchip b{color:var(--wc-ink)}

.wc-box{background:var(--wc-card);border:1px solid var(--wc-line);border-radius:18px;padding:15px;margin-bottom:11px;box-shadow:0 3px 12px rgba(15,23,42,.04);color:var(--wc-ink)}
.wc-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wc-between{justify-content:space-between}
.wc-sub{font-size:12.5px;color:var(--wc-mut)}
.wc-root .wc-btn-soft,.wc-session .wc-btn-soft,.wc-modal-bg .wc-btn-soft{
  padding:8px 13px;border-radius:12px;background:var(--wc-surface);color:var(--wc-ink);font-size:13px;font-weight:700;min-height:36px;
}
.wc-root .wc-btn-blue,.wc-session .wc-btn-blue,.wc-modal-bg .wc-btn-blue{
  padding:8px 14px;border-radius:12px;background:var(--wc-blue);color:#FFFFFF;font-size:13px;font-weight:800;min-height:36px;
}
.wc-pbar{height:6px;border-radius:999px;background:var(--wc-surface);overflow:hidden;margin:9px 0}
.wc-pbar i{display:block;height:100%;background:var(--wc-blue);border-radius:999px}

.wc-list-item{display:flex;align-items:center;gap:12px;padding:11px 2px;border-bottom:1px solid var(--wc-line)}
.wc-list-item:last-child{border-bottom:0}
.wc-bat{width:10px;height:10px;border-radius:50%;flex-shrink:0}
.wc-bat.learn{background:var(--wc-blue)}
.wc-bat.pass{background:var(--wc-green)}
.wc-bat.done{background:var(--wc-amber)}
.wc-frow{display:flex;gap:6px;overflow-x:auto;padding:8px 0 4px;scrollbar-width:none}
.wc-frow::-webkit-scrollbar{display:none}
.wc-root .wc-fchip{flex-shrink:0;padding:6px 12px;border-radius:999px;background:var(--wc-surface);color:var(--wc-mut);font-size:12.5px;font-weight:700;min-height:32px}
.wc-root .wc-fchip.on{background:var(--wc-blue);color:#FFFFFF}

.wc-chart7{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:106px;margin-top:12px;padding-top:14px}
.wc-bcol{display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end}
.wc-bfill{width:100%;max-width:30px;border-radius:8px 8px 3px 3px;background:linear-gradient(180deg,#FF9F1C,#FF6B00);min-height:4px}
.wc-bval{font-size:11px;font-weight:800;color:var(--wc-flame)}
.wc-blbl{font-size:10.5px;color:var(--wc-mut)}

/* Нижняя панель 1-в-1 как в DuoCards (закреплена внизу, не мешает контенту) */
.wc-bnav{
  position:fixed;left:0;right:0;bottom:0;z-index:90;
  background:var(--wc-card);border-top:1px solid var(--wc-line);
  box-shadow:0 -4px 18px rgba(15,23,42,.08);
  padding:6px 10px max(8px,env(safe-area-inset-bottom));
  display:flex;justify-content:center;
}
.wc-bnav-in{width:100%;max-width:520px;display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
.wc-root .wc-nbtn{
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;
  padding:5px 0;color:var(--wc-mut);font-size:10.5px;font-weight:800;letter-spacing:.03em;text-transform:uppercase;
}
.wc-root .wc-nbtn span{font-size:19px;line-height:1}
.wc-root .wc-nbtn.on{color:var(--wc-blue)}

/* Полноэкранная свайп-сессия — 100% НЕПРОЗРАЧНЫЙ фон поверх всего экрана! */
.wc-session{
  position:fixed;inset:0;z-index:220;background:var(--wc-bg,#F4F8FC);color:var(--wc-ink,#17212F);
  display:flex;flex-direction:column;align-items:center;overflow:hidden;
  padding:max(12px,env(safe-area-inset-top)) 16px max(18px,env(safe-area-inset-bottom));
}
.wc-session-inner{width:100%;max-width:500px;height:100%;display:flex;flex-direction:column}
.wc-sess-top{display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-shrink:0}
.wc-session .wc-top-icon,.wc-modal-bg .wc-top-icon{
  width:38px;height:38px;min-height:38px;border-radius:12px;background:var(--wc-card,#FFFFFF);
  border:1px solid var(--wc-line);display:inline-flex;align-items:center;justify-content:center;font-size:18px;color:var(--wc-mut);
}
.wc-sess-prog{flex:1;height:6px;border-radius:999px;background:var(--wc-surface);overflow:hidden}
.wc-sess-prog i{display:block;height:100%;background:var(--wc-blue);border-radius:999px;transition:width .25s}
.wc-session .wc-sess-pill{
  padding:5px 11px;border-radius:999px;background:var(--wc-card,#FFFFFF);border:1px solid var(--wc-line);
  font-size:12px;font-weight:800;color:var(--wc-ink);white-space:nowrap;min-height:32px;
}
.wc-session .wc-sess-flame{color:var(--wc-flame);background:var(--wc-flame-soft);border-color:transparent;padding:5px 11px;border-radius:999px;font-size:12px;font-weight:800}

.wc-arena{flex:1;display:flex;align-items:center;justify-content:center;position:relative;min-height:0;padding:8px 0}
.wc-fc{
  width:100%;height:100%;max-height:470px;background:var(--wc-card,#FFFFFF);color:var(--wc-ink,#17212F);
  border-radius:28px;border:1px solid var(--wc-line);box-shadow:0 8px 22px rgba(15,23,42,.08);padding:24px 22px;
  display:flex;flex-direction:column;justify-content:space-between;position:relative;
  touch-action:none;user-select:none;will-change:transform,opacity;
  contain:layout style paint;backface-visibility:hidden;-webkit-backface-visibility:hidden;
  transform:translate3d(0,0,0);
  transition:transform .16s cubic-bezier(.22,1,.36,1),opacity .15s;
}
[data-theme="dark"] .wc-fc{box-shadow:0 10px 24px rgba(0,0,0,.36)}
.wc-fc.dragging{transition:none;box-shadow:0 4px 12px rgba(15,23,42,.12)}
.wc-fc.fly-right{transform:translate3d(135%,16px,0) rotate(16deg)!important;opacity:0}
.wc-fc.fly-left{transform:translate3d(-135%,16px,0) rotate(-16deg)!important;opacity:0}
.wc-fc.fly-up{transform:translate3d(0,-130%,0) scale(.94)!important;opacity:0}
.wc-stamp{
  position:absolute;top:20px;padding:6px 14px;border-radius:12px;font-weight:900;font-size:14px;
  letter-spacing:.06em;border:2.5px solid;opacity:0;pointer-events:none;
}
.wc-st-ok{left:20px;color:var(--wc-green);border-color:var(--wc-green);background:var(--wc-green-soft);transform:rotate(-8deg)}
.wc-st-no{right:20px;color:var(--wc-red);border-color:var(--wc-red);background:var(--wc-red-soft);transform:rotate(8deg)}
.wc-st-up{left:50%;transform:translateX(-50%);color:var(--wc-amber);border-color:var(--wc-amber);background:var(--wc-amber-soft)}

.wc-fc-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.wc-fc-badge{font-size:11.5px;font-weight:700;color:var(--wc-mut);background:var(--wc-surface);padding:4px 10px;border-radius:999px;max-width:75%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wc-fc-center{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:12px;padding:10px 4px}
.wc-fc-word{font-size:clamp(26px,7vw,36px);font-weight:900;line-height:1.18;color:var(--wc-ink);word-break:break-word}
.wc-session .wc-fc-speak{width:46px;height:46px;min-height:46px;border-radius:50%;background:var(--wc-blue-soft);color:var(--wc-blue);font-size:21px;display:inline-flex;align-items:center;justify-content:center}
.wc-fc-back{width:100%;padding-top:16px;margin-top:6px;border-top:1px solid var(--wc-line);animation:wcFadeIn .16s ease}
@keyframes wcFadeIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
.wc-fc-ru{font-size:22px;font-weight:800;color:var(--wc-blue);line-height:1.28}
.wc-fc-ctx{font-size:13.5px;color:var(--wc-mut);font-style:italic;margin-top:8px;line-height:1.48}
.wc-fc-hint{font-size:12px;color:var(--wc-mut);text-align:center}

.wc-actions{display:flex;align-items:center;justify-content:center;gap:22px;padding-top:12px;flex-shrink:0}
.wc-act-col{display:flex;flex-direction:column;align-items:center;gap:4px}
.wc-act-ivl{font-size:11px;font-weight:800;color:var(--wc-mut)}
.wc-session .wc-act{width:62px;height:62px;min-height:62px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:25px;font-weight:900;box-shadow:var(--wc-shadow);background:var(--wc-card,#FFFFFF);border:1.5px solid var(--wc-line)}
.wc-session .wc-act-no{color:var(--wc-red)}
.wc-session .wc-act-ok{color:var(--wc-green);width:70px;height:70px;min-height:70px;font-size:29px}
.wc-session .wc-act-star{color:var(--wc-amber);width:52px;height:52px;min-height:52px;font-size:20px}
.wc-dir-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:var(--wc-card);border:1px solid var(--wc-line);border-radius:14px;padding:4px;margin-bottom:12px;box-shadow:0 2px 8px rgba(15,23,42,.04)}
.wc-root .wc-dir-btn{padding:8px 6px;border-radius:10px;font-size:12px;font-weight:800;color:var(--wc-mut);text-align:center}
.wc-root .wc-dir-btn.on{background:var(--wc-blue);color:#FFFFFF}
.wc-dir-badge{font-size:11px;font-weight:900;padding:4px 9px;border-radius:999px;letter-spacing:.02em;white-space:nowrap}
.wc-dir-badge.en2ru{background:var(--wc-blue-soft);color:var(--wc-blue)}
.wc-dir-badge.ru2en{background:rgba(124,58,237,.14);color:#7C3AED}
[data-theme="dark"] .wc-dir-badge.ru2en{background:rgba(167,139,250,.20);color:#C4B5FD}
.wc-srs-pills{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;margin-top:10px;font-size:11px;font-weight:700;color:var(--wc-mut)}
.wc-srs-pill{padding:3px 8px;border-radius:999px;background:var(--wc-surface);color:var(--wc-ink)}
.wc-dual-bat{display:flex;flex-direction:column;gap:3px;flex-shrink:0;align-items:flex-end;font-size:10px;font-weight:800;color:var(--wc-mut)}
.wc-dual-dots{display:flex;align-items:center;gap:4px}
.wc-formula{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11.5px;background:var(--wc-surface);border:1px solid var(--wc-line);border-radius:10px;padding:7px 10px;margin:6px 0;color:var(--wc-ink);overflow-x:auto}
.wc-ivl-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}
.wc-root .wc-ivl-btn{padding:9px 6px;border-radius:12px;background:var(--wc-surface);color:var(--wc-ink);font-size:12px;font-weight:800;text-align:center;border:1.5px solid transparent}
.wc-root .wc-ivl-btn.on{background:var(--wc-blue-soft);border-color:var(--wc-blue);color:var(--wc-blue)}

.wc-qlist{width:100%;display:grid;gap:9px;margin-top:10px}
.wc-session .wc-qopt{width:100%;text-align:left;padding:13px 15px;border-radius:14px;background:var(--wc-surface);font-size:14.5px;font-weight:700;color:var(--wc-ink);border:1.5px solid transparent}
.wc-session .wc-qopt.ok{background:var(--wc-green-soft);border-color:var(--wc-green);color:var(--wc-green)}
.wc-session .wc-qopt.bad{background:var(--wc-red-soft);border-color:var(--wc-red);color:var(--wc-red)}
.wc-ct-row{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:3px;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:22px;font-weight:800}
.wc-ct-in{width:28px!important;height:38px;min-height:38px!important;padding:0!important;text-align:center;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:19px!important;font-weight:800;border-radius:9px!important;border:1.5px solid var(--wc-blue)!important;background:var(--wc-surface)!important;color:var(--wc-ink)!important}
.wc-ct-in.ok{border-color:var(--wc-green)!important;background:var(--wc-green-soft)!important;color:var(--wc-green)!important}
.wc-ct-in.bad{border-color:var(--wc-red)!important;background:var(--wc-red-soft)!important;color:var(--wc-red)!important}

.wc-modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.56);z-index:240;display:flex;align-items:flex-end;justify-content:center}
.wc-sheet{width:100%;max-width:520px;background:var(--wc-card,#FFFFFF);color:var(--wc-ink,#17212F);border-radius:24px 24px 0 0;padding:18px 18px max(22px,env(safe-area-inset-bottom));box-shadow:0 -10px 34px rgba(0,0,0,.28)}
.wc-toast{position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:260;background:#17212F;color:#FFFFFF;padding:9px 16px;border-radius:999px;font-size:13px;font-weight:700;max-width:90vw;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.3)}
`;

  function ensureStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  const ST = {
    tab: "home",        // home | mycards | decks | profile
    session: false,
    source: "smart",    // smart | learn | passed | learned | laptop | deck:<id>
    mode: "swipe",      // swipe | audio | ctest | quiz
    dirMode: "both",    // both (EN⇄RU) | en2ru | ru2en
    queue: [],          // массив { id, dir: "en2ru" | "ru2en" }
    idx: 0,
    flipped: false,
    answered: null,
    quizOpts: [],
    sessFlames: 0,
    listFilter: "all",
    listLimit: 50,
    search: "",
    modal: null,        // null | "add" | "streak"
  };

  let activeRoot = null;
  let toastTimer = null;
  let toastNode = null;
  let searchTimer = null;
  let keyBound = false;

  function toast(msg) {
    if (typeof document === "undefined" || !document.body) return;
    if (!toastNode || !toastNode.isConnected) {
      toastNode = document.createElement("div");
      toastNode.className = "wc-toast";
      document.body.appendChild(toastNode);
    }
    toastNode.textContent = msg;
    toastNode.style.display = "";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { if (toastNode) toastNode.style.display = "none"; }, 1800);
  }

  function isLaptopWord(x) {
    return !x.deck && !String(x.src || "").startsWith("Колода:") && !String(x.src || "").startsWith("DuoCards") && String(x.src || "") !== "Топ-60 TOEFL 2026";
  }

  function buckets() {
    const all = window.ETS_VOCAB ? ETS_VOCAB.activeItems() : [];
    const learn = [], passed = [], learned = [], laptop = [];
    for (const x of all) {
      const bk = (window.ETS_VOCAB && ETS_VOCAB.wordBucket) ? ETS_VOCAB.wordBucket(x) : ((Number(x.box) || 0) === 0 ? "learn" : ((Number(x.box) || 0) <= 2 ? "passed" : "learned"));
      if (bk === "learn") learn.push(x);
      else if (bk === "passed") passed.push(x);
      else learned.push(x);
      if (isLaptopWord(x)) laptop.push(x);
    }
    return { all, learn, passed, learned, laptop };
  }

  function curTask() {
    const entry = ST.queue[ST.idx];
    if (!entry) return null;
    if (typeof entry === "string") return { id: entry, dir: "en2ru" };
    return entry;
  }

  function curItem() {
    const tk = curTask();
    if (!tk || !window.ETS_VOCAB) return null;
    if (typeof ETS_VOCAB.findById === "function") return ETS_VOCAB.findById(tk.id);
    return ETS_VOCAB.activeItems().find((x) => x.id === tk.id) || null;
  }

  function effectiveDir() {
    if (ST.mode === "audio") return "en2ru";
    if (ST.mode === "ctest") return "ru2en";
    const tk = curTask();
    return tk && tk.dir === "ru2en" ? "ru2en" : "en2ru";
  }

  function autoSpeakCurrent(forceSpeak) {
    if (!ST.session || !window.ETS_VOCAB) return;
    const c = curItem();
    if (!c) return;
    const dir = effectiveDir();
    // В режиме RU→EN не озвучиваем английский до переворота, чтобы не спойлерить ответ!
    if (!forceSpeak && (ST.mode === "ctest" || dir === "ru2en")) return;
    setTimeout(() => {
      if (ST.session && curItem()?.id === c.id) ETS_VOCAB.speakWord(c.en, c.audio);
    }, 90);
  }

  function prepQuizOpts() {
    ST.quizOpts = [];
    if (ST.mode !== "quiz" || !window.ETS_VOCAB) return;
    const c = curItem();
    if (!c) return;
    const dir = effectiveDir();
    const items = ETS_VOCAB.activeItems();
    const seen = new Set();
    const dist = [];
    if (dir === "ru2en") {
      // Русский → выбрать английское слово (быстрый O(1) набор без квадратичных проверок)
      const okEn = String(c.en || "").trim();
      seen.add(okEn.toLowerCase());
      const startIdx = items.length ? Math.floor(Math.random() * items.length) : 0;
      for (let k = 0; k < items.length && dist.length < 12; k++) {
        const x = items[(startIdx + k) % items.length];
        if (!x || x.id === c.id) continue;
        const v = String(x.en || "").trim();
        const lv = v.toLowerCase();
        if (v && !seen.has(lv)) { seen.add(lv); dist.push(v); }
      }
      if (dist.length < 3) {
        for (const d of (window.ETS_CARDS_DECKS || [])) {
          for (const row of (d.words || [])) {
            const v = String(row[0] || "").trim();
            const lv = v.toLowerCase();
            if (v && !seen.has(lv)) { seen.add(lv); dist.push(v); }
            if (dist.length >= 12) break;
          }
          if (dist.length >= 12) break;
        }
      }
      for (let i = dist.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [dist[i], dist[j]] = [dist[j], dist[i]]; }
      const opts = [{ val: okEn, ok: true }, ...dist.slice(0, 3).map((val) => ({ val, ok: false }))];
      for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
      ST.quizOpts = opts;
      return;
    }
    const okRu = (c.ru || "").trim() || "(без перевода)";
    seen.add(okRu.toLowerCase());
    const startIdx = items.length ? Math.floor(Math.random() * items.length) : 0;
    for (let k = 0; k < items.length && dist.length < 12; k++) {
      const x = items[(startIdx + k) % items.length];
      if (!x || x.id === c.id || !x.ru) continue;
      const v = x.ru.trim();
      const lv = v.toLowerCase();
      if (v && !seen.has(lv)) { seen.add(lv); dist.push(v); }
    }
    if (dist.length < 3) {
      for (const d of (window.ETS_CARDS_DECKS || [])) {
        for (const row of (d.words || [])) {
          const v = String(row[1] || "").trim();
          const lv = v.toLowerCase();
          if (v && !seen.has(lv)) { seen.add(lv); dist.push(v); }
          if (dist.length >= 12) break;
        }
        if (dist.length >= 12) break;
      }
    }
    for (let i = dist.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [dist[i], dist[j]] = [dist[j], dist[i]]; }
    const opts = [{ val: okRu, ok: true }, ...dist.slice(0, 3).map((val) => ({ val, ok: false }))];
    for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
    ST.quizOpts = opts;
  }

  function ctestSplit(en) {
    const parts = String(en || "").trim().split(/\s+/);
    let ti = 0;
    parts.forEach((p, i) => { if (p.replace(/[^a-zA-Z]/g, "").length > parts[ti].replace(/[^a-zA-Z]/g, "").length) ti = i; });
    const letters = parts[ti].replace(/[^a-zA-Z]/g, "");
    const cut = Math.max(2, Math.floor(letters.length / 2));
    return { parts, ti, pref: letters.slice(0, cut), tail: letters.slice(cut), full: letters };
  }

  function startSession(source, mode, forcedDir) {
    if (!window.ETS_VOCAB) return;
    ST.source = source || "smart";
    if (mode) ST.mode = mode;
    ST.dirMode = forcedDir || (ETS_VOCAB.getCardDir ? ETS_VOCAB.getCardDir() : "both");
    const { all, learn, passed, learned, laptop } = buckets();
    let pool = [];
    if (ST.source === "learn") {
      pool = learn.slice();
    } else if (ST.source === "passed") {
      pool = passed.slice();
    } else if (ST.source === "learned") {
      pool = learned.slice();
    } else if (ST.source === "laptop") {
      pool = laptop.slice();
    } else if (ST.source.startsWith("deck:")) {
      const did = ST.source.slice(5);
      const deck = (window.ETS_CARDS_DECKS || []).find((d) => d.id === did);
      const keys = new Set((deck?.words || []).map((w) => String(w[0]).trim().toLowerCase()));
      pool = all.filter((x) => x.deck === did || keys.has(String(x.en).trim().toLowerCase()));
    } else {
      pool = all.slice();
    }
    if (!pool.length) {
      ETS_VOCAB.importDeck("awl_core");
      pool = ETS_VOCAB.activeItems();
      toast("🔥 Загружено Ядро TOEFL 2026 (80+ слов)");
    }
    const queueDir = ST.mode === "audio" ? "en2ru" : (ST.mode === "ctest" ? "ru2en" : ST.dirMode);
    if (ETS_VOCAB.buildStudyQueue) {
      ST.queue = ETS_VOCAB.buildStudyQueue(pool, {
        dirMode: queueDir,
        limit: 20,
        preferLaptop: ST.source === "smart" || ST.source === "learn" || ST.source === "laptop",
        isLaptopFn: isLaptopWord,
      });
    } else {
      ST.queue = pool.slice(0, 20).map((x) => ({ id: x.id, dir: queueDir === "ru2en" ? "ru2en" : "en2ru" }));
    }
    ST.idx = 0;
    ST.flipped = false;
    ST.answered = null;
    ST.sessFlames = 0;
    ST.session = true;
    prepQuizOpts();
    renderSessionOnly();
    autoSpeakCurrent();
  }

  function gradeCurrent(rating) {
    const c = curItem();
    if (!c || !window.ETS_VOCAB) return;
    const dir = effectiveDir();
    const res = ETS_VOCAB.gradeWord(c.id, rating, dir);
    ST.sessFlames++;
    if (rating === "again") {
      // Правило DuoCards (90 секунд): возвращаем эту же сторону через 3 карточки для немедленного закрепления!
      ST.queue.splice(Math.min(ST.queue.length, ST.idx + 3), 0, { id: c.id, dir });
    } else if (ST.dirMode === "both" && ST.mode !== "audio" && ST.mode !== "ctest" && dir === "en2ru") {
      // После успешного EN→RU проверяем, не пора ли закрепить обратную сторону RU→EN через 4 карточки
      const hasRu = !!(c.ru && String(c.ru).trim() && String(c.ru).trim() !== "(без перевода)");
      const alreadyQueued = ST.queue.slice(ST.idx + 1).some((q) => q && q.id === c.id && q.dir === "ru2en");
      const freshIt = (ETS_VOCAB.findById ? ETS_VOCAB.findById(c.id) : null) || c;
      if (hasRu && !alreadyQueued && ETS_VOCAB.isSideDue && ETS_VOCAB.isSideDue(freshIt, "ru2en", Date.now())) {
        ST.queue.splice(Math.min(ST.queue.length, ST.idx + 4), 0, { id: c.id, dir: "ru2en" });
      }
    }
    if (res && res.nextLabel && rating !== "again") {
      toast(`${dir === "ru2en" ? "🇷🇺→🇬🇧" : "🇬🇧→🇷🇺"} Повтор через ${res.nextLabel}`);
    }
    ST.idx++;
    ST.flipped = false;
    ST.answered = null;
    prepQuizOpts();
    renderSessionOnly();
    autoSpeakCurrent();
  }

  function renderHome() {
    const stats = ETS_VOCAB.getVocabStats();
    const { all, learn, passed, learned, laptop } = buckets();
    const goal = stats.dailyGoal || 50;
    const pct = Math.min(1, stats.flamesToday / goal);
    const circ = 2 * Math.PI * 52;
    const dash = (circ * (1 - pct)).toFixed(1);
    const curDir = stats.cardDir || "both";
    const maxIvl = stats.maxIntervalDays || 7;

    return `
      <div class="wc-hero">
        <button type="button" class="wc-flame-ring" id="wcGoProfileFlame" title="Безлимитные огоньки">
          <svg viewBox="0 0 116 116">
            <circle cx="58" cy="58" r="52" fill="none" stroke="var(--wc-surface)" stroke-width="6"/>
            <circle cx="58" cy="58" r="52" fill="none" stroke="var(--wc-flame)" stroke-width="6" stroke-linecap="round"
              stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dash}"/>
          </svg>
          <div class="wc-flame-ico">🔥</div>
          <div class="wc-flame-val">${stats.flamesToday} / ∞</div>
          <div class="wc-flame-sub">без лимита</div>
        </button>
        <button type="button" class="wc-sun" id="wcOpenStreak" title="Серия дней (нажми, чтобы изменить)">
          <span>${stats.streak}</span>
          <small>дн.</small>
        </button>
      </div>

      <div class="wc-tri">
        <button type="button" class="wc-tri-col" id="wcTriLearn">
          <span class="wc-tri-lbl wc-blue">Учить</span>
          <span class="wc-tri-num wc-blue">${learn.length}</span>
        </button>
        <button type="button" class="wc-tri-col" id="wcTriPass">
          <span class="wc-tri-lbl wc-green">Пройдено</span>
          <span class="wc-tri-num wc-green">${passed.length}</span>
        </button>
        <button type="button" class="wc-tri-col" id="wcTriDone">
          <span class="wc-tri-lbl wc-amber">Выучено</span>
          <span class="wc-tri-num wc-amber">${learned.length}</span>
        </button>
      </div>

      <button type="button" class="wc-cta" id="wcStartBtn">НАЧАТЬ ОБУЧЕНИЕ</button>

      <div class="wc-dir-seg" role="tablist" aria-label="Направление карточек">
        <button type="button" class="wc-dir-btn ${curDir === "both" ? "on" : ""}" data-wc-dir="both">⇄ Оба (EN⇄RU)</button>
        <button type="button" class="wc-dir-btn ${curDir === "en2ru" ? "on" : ""}" data-wc-dir="en2ru">🇬🇧 EN → RU</button>
        <button type="button" class="wc-dir-btn ${curDir === "ru2en" ? "on" : ""}" data-wc-dir="ru2en">🇷🇺 RU → EN</button>
      </div>
      <div class="wc-sub" style="text-align:center;margin:-6px 0 12px;font-size:11.5px">
        К повтору: <b>EN→RU ${stats.dueEn2Ru}</b> · <b>RU→EN ${stats.dueRu2En}</b> · цикл контроля: <b>раз в ${maxIvl} дн.</b>
      </div>

      <div class="wc-mybar">
        <button type="button" class="wc-mybar-left" id="wcOpenMyCards">
          <span>› &nbsp;Мои карточки</span>
          <span class="wc-sub" style="font-weight:700">${all.length}</span>
        </button>
        <button type="button" class="wc-mybar-plus" id="wcQuickAdd" title="Добавить слово">+</button>
      </div>

      <div class="wc-qstrip">
        ${laptop.length ? `<button type="button" class="wc-qchip" id="wcQLaptop">💻 С ноута: <b>${laptop.length}</b></button>` : ""}
        <button type="button" class="wc-qchip" id="wcQRuEn">🇷🇺→🇬🇧 С русского</button>
        <button type="button" class="wc-qchip" id="wcQCtest">⌨️ C-Test</button>
        <button type="button" class="wc-qchip" id="wcQAudio">🎧 На слух</button>
      </div>`;
  }

  function renderMyCardsRows(bks) {
    const { all, learn, passed, learned, laptop } = bks || buckets();
    const q = ST.search.trim().toLowerCase();
    let list = all.slice().sort((a, b) => ((a.box || 0) - (b.box || 0)) || ((b.ts || 0) - (a.ts || 0)));
    if (ST.listFilter === "learn") list = learn;
    else if (ST.listFilter === "passed") list = passed;
    else if (ST.listFilter === "learned") list = learned;
    else if (ST.listFilter === "laptop") list = laptop;
    if (q) list = list.filter((x) => x.en.toLowerCase().includes(q) || (x.ru || "").toLowerCase().includes(q));
    const shown = list.slice(0, ST.listLimit || 50);
    const more = list.length - shown.length;
    const rowsHtml = shown.map((x) => {
      const srs = ETS_VOCAB.ensureSrs ? ETS_VOCAB.ensureSrs(x) : null;
      const enB = srs && ETS_VOCAB.stepToBox ? ETS_VOCAB.stepToBox(srs.en2ru) : (Number(x.box) || 0);
      const ruB = srs && ETS_VOCAB.stepToBox ? ETS_VOCAB.stepToBox(srs.ru2en) : 0;
      const clsOf = (v) => (v === 0 ? "learn" : (v <= 2 ? "pass" : "done"));
      const nextTxt = srs && ETS_VOCAB.formatDueIn ? ETS_VOCAB.formatDueIn(Math.min(srs.en2ru.due || 0, srs.ru2en.due || 0)) : "";
      return `<div class="wc-list-item">
        <button type="button" style="font-size:17px;color:var(--wc-blue);flex-shrink:0;padding:4px" data-wc-sp="${esc(x.id)}">🔊</button>
        <div style="min-width:0;flex:1">
          <div style="font-weight:800;font-size:15px;color:var(--wc-ink)">${esc(x.en)}</div>
          <div class="wc-sub" style="font-size:13.5px">${esc(x.ru || "…")}</div>
        </div>
        <div class="wc-dual-bat" title="Уровень EN→RU (${enB}/5) и RU→EN (${ruB}/5) · повтор ${esc(nextTxt)}">
          <div class="wc-dual-dots"><span>EN</span><span class="wc-bat ${clsOf(enB)}"></span><span>RU</span><span class="wc-bat ${clsOf(ruB)}"></span></div>
          <span>${esc(nextTxt)}</span>
        </div>
        <button type="button" style="color:var(--wc-mut);font-size:15px;padding:6px" data-wc-del="${esc(x.id)}">✕</button>
      </div>`;
    }).join("") || `<div class="wc-sub" style="text-align:center;padding:24px">Ничего не найдено</div>`;
    const moreBtn = more > 0
      ? `<div style="padding:10px 0 6px;text-align:center"><button type="button" class="wc-btn-soft" id="wcShowMoreCards" style="width:100%">Показать ещё ${Math.min(50, more)} (осталось ${more})</button></div>`
      : "";
    return rowsHtml + moreBtn;
  }

  function renderMyCards() {
    const bks = buckets();
    const { all, learn, passed, learned, laptop } = bks;
    return `
      <div class="wc-row wc-between" style="margin-bottom:10px">
        <button type="button" class="wc-btn-soft" id="wcBackHome">← Назад</button>
        <b style="font-size:16px">Мои карточки (${all.length})</b>
        <button type="button" class="wc-btn-blue" id="wcQuickAdd">+ Слово</button>
      </div>
      <input id="wcSearch" value="${esc(ST.search)}" placeholder="🔍 Поиск слова…">
      <div class="wc-frow">
        ${[["all", `Все (${all.length})`], ["learn", `Учить (${learn.length})`], ["passed", `Пройдено (${passed.length})`], ["learned", `Выучено (${learned.length})`], ["laptop", `💻 С ноута (${laptop.length})`]]
          .map(([k, l]) => `<button type="button" class="wc-fchip ${ST.listFilter === k ? "on" : ""}" data-wc-lf="${k}">${l}</button>`).join("")}
      </div>
      <div class="wc-box" id="wcCardsListBox" style="padding:4px 14px;margin-top:8px">
        ${renderMyCardsRows(bks)}
      </div>`;
  }

  function renderDecks() {
    const { all, laptop } = buckets();
    const byKey = new Map(all.map((x) => [String(x.en).trim().toLowerCase(), x]));
    const decks = window.ETS_CARDS_DECKS || [];

    return `
      <div class="wc-box" style="border-color:rgba(0,153,247,.32);background:var(--wc-blue-soft)">
        <div class="wc-row wc-between">
          <div>
            <div style="font-weight:900;font-size:15.5px">💻 Словарь с ноутбука</div>
            <div class="wc-sub" style="color:var(--wc-ink)">Слова из Reading / Listening / Speaking попадают сюда сами.</div>
          </div>
          <b class="wc-blue" style="font-size:18px">${laptop.length}</b>
        </div>
        <div class="wc-row" style="margin-top:10px">
          <button type="button" class="wc-btn-blue" id="wcStudyLaptop">▶︎ Учить</button>
          <button type="button" class="wc-btn-soft" id="wcSyncBtn2">🔄 Обновить</button>
        </div>
      </div>

      <div class="wc-row wc-between" style="margin:12px 2px 8px">
        <b style="font-size:14.5px">Колоды TOEFL iBT 2026</b>
        <button type="button" class="wc-btn-soft" id="wcAddAllDecks" style="color:var(--wc-blue)">+ Все 342 слова</button>
      </div>

      ${decks.map((d) => {
        const total = (d.words || []).length;
        let inV = 0, done = 0;
        for (const w of (d.words || [])) {
          const it = byKey.get(String(w[0]).trim().toLowerCase());
          if (it) { inV++; if ((Number(it.box) || 0) >= 3) done++; }
        }
        const pct = total ? Math.round((done / total) * 100) : 0;
        return `<div class="wc-box">
          <div style="font-weight:800;font-size:15px">${d.icon} ${esc(d.title)}</div>
          <div class="wc-sub" style="margin-top:3px">${esc(d.desc)}</div>
          <div class="wc-pbar"><i style="width:${pct}%"></i></div>
          <div class="wc-row wc-between">
            <span class="wc-sub">В базе: <b>${inV}/${total}</b> · Выучено: <b class="wc-amber">${done}</b></span>
            <div class="wc-row" style="gap:6px">
              ${inV < total ? `<button type="button" class="wc-btn-soft" data-wc-add-deck="${esc(d.id)}">+ Добавить</button>` : ""}
              <button type="button" class="wc-btn-blue" data-wc-run-deck="${esc(d.id)}">Учить</button>
            </div>
          </div>
        </div>`;
      }).join("")}`;
  }

  function renderProfile() {
    const stats = ETS_VOCAB.getVocabStats();
    const maxFl = Math.max(40, ...stats.last7.map((d) => d.flames));
    const maxIvl = stats.maxIntervalDays || 7;
    return `
      <div class="wc-box">
        <div class="wc-sub" style="font-weight:800;color:var(--wc-flame)">БЕЗ ЛИМИТА ОГОНЬКОВ</div>
        <div style="font-size:23px;font-weight:900;margin-top:2px">🔥 ${stats.flamesToday} сегодня · ☀️ ${stats.streak} дн.</div>
        <div class="wc-sub" style="margin-top:3px">Прочность памяти R(t): <b>${stats.avgRetention || 0}%</b> · К повтору: <b>EN→RU ${stats.dueEn2Ru}</b> · <b>RU→EN ${stats.dueRu2En}</b></div>
        <div class="wc-chart7">
          ${stats.last7.map((d) => {
            const h = Math.max(5, Math.round((d.flames / maxFl) * 72));
            return `<div class="wc-bcol"><div class="wc-bval">${d.flames || ""}</div><div class="wc-bfill" style="height:${h}px;opacity:${d.flames ? 1 : .2}"></div><div class="wc-blbl">${d.label}</div></div>`;
          }).join("")}
        </div>
      </div>

      <div class="wc-box">
        <div style="font-weight:800;font-size:14.5px">🔁 Максимальный интервал повторения</div>
        <div class="wc-sub" style="margin-top:2px">Чтобы даже выученные слова не забывались, интервал ограничен потолком <b>I_max</b>:</div>
        <div class="wc-ivl-grid">
          ${[[7, "7 дн. (неделя)"], [14, "14 дн. (2 нед.)"], [30, "30 дн. (месяц)"]].map(([d, lbl]) =>
            `<button type="button" class="wc-ivl-btn ${maxIvl === d ? "on" : ""}" data-wc-maxivl="${d}">${lbl}</button>`
          ).join("")}
        </div>
      </div>

      <details class="wc-box" open>
        <summary style="cursor:pointer;font-weight:800;font-size:14.5px">🧠 Методика и формулы повторения (DuoCards + SM-2)</summary>
        <div class="wc-sub" style="margin-top:8px;line-height:1.5;color:var(--wc-ink)">
          <b>1. Двусторонняя память (EN ⇄ RU):</b> у каждого слова 2 независимых трека — <code>EN→RU</code> (узнавание для Reading/Listening) и <code>RU→EN</code> (активное вспоминание для Speaking/Writing). В «Выучено» слово переходит, только когда закреплены <b>обе стороны</b>.<br>
          <b>2. Быстрые шаги DuoCards (первые 48 ч):</b>
          <div class="wc-formula">Ошибка (◀): 90 сек → 30 мин → 12 ч → 2 дня</div>
          <b>3. Формула SM-2 (долговременная память):</b> после 2 дней интервал растёт с учётом личной сложности слова <code>EF</code> (1.3…3.0):
          <div class="wc-formula">EF' = clamp(1.3..3.0, EF + 0.1 − (5−q)·(0.08 + (5−q)·0.02))<br>I(n) = min(I_max = ${maxIvl} дн., I(n−1) · EF')</div>
          <b>4. Кривая забывания Эббингауза:</b> очередь сортируется по текущей прочности памяти <code>R(t)</code> — первыми идут слова, которые вот-вот забудутся:
          <div class="wc-formula">R(t) = exp(−Δt / S), &nbsp;где S = I / 0.3567 &nbsp;(повтор при R ≈ 70%)</div>
        </div>
      </details>

      <div class="wc-box">
        <div style="font-weight:800;font-size:14.5px;margin-bottom:6px">☀️ Серия дней (Streak)</div>
        <div class="wc-row">
          <input type="number" id="wcStIn" min="0" max="3650" value="${stats.streak}" style="max-width:110px">
          <button type="button" class="wc-btn-blue" id="wcStSave">Сохранить</button>
        </div>
      </div>

      <details class="wc-box">
        <summary style="cursor:pointer;font-weight:800;font-size:14.5px">📥 Импорт слов (CSV / TSV / списком)</summary>
        <div class="wc-sub" style="margin:6px 0">Вставь <code>word — перевод</code>, TSV из Anki/DuoCards или загрузи файл.</div>
        <textarea id="wcBulkTa" rows="3" placeholder="mitigate — смягчать&#10;fluctuate"></textarea>
        <div class="wc-row" style="margin-top:8px">
          <button type="button" class="wc-btn-blue" id="wcBulkRun">Импортировать</button>
          <label class="wc-btn-soft" style="cursor:pointer;display:inline-flex;align-items:center">📂 Файл<input type="file" id="wcBulkFile" accept=".txt,.csv,.tsv" hidden></label>
        </div>
      </details>

      <div class="wc-box">
        <div style="font-weight:800;font-size:14.5px;margin-bottom:6px">☁ Общая синхронизация с ноутбуком</div>
        <div class="wc-row">
          <button type="button" class="wc-btn-blue" id="wcSyncBtn">🔄 Синхронизировать</button>
          <button type="button" class="wc-btn-soft" id="wcExpBtn">⬇ Экспорт .tsv</button>
        </div>
      </div>`;
  }

  function renderSessionOverlay() {
    // O(1) чтение огоньков за сегодня (не гоняем getVocabStats по всем 430 словам на каждом свайпе!)
    const flamesToday = (ETS_VOCAB.getFlamesToday ? ETS_VOCAB.getFlamesToday() : ETS_VOCAB.getVocabStats().flamesToday);
    const cur = curItem();
    const pct = ST.queue.length ? Math.min(100, Math.round((ST.idx / ST.queue.length) * 100)) : 100;
    const modeNames = { swipe: "Свайп", audio: "Слух", ctest: "C-Test", quiz: "Тест" };

    if (!cur) {
      return `<div class="wc-session" id="wcSessionOverlay"><div class="wc-session-inner">
        <div class="wc-sess-top">
          <button type="button" class="wc-top-icon" id="wcCloseSess">✕</button>
          <div class="wc-sess-prog"><i style="width:100%"></i></div>
          <span class="wc-sess-flame">🔥 ${flamesToday}</span>
        </div>
        <div class="wc-arena">
          <div class="wc-box" style="width:100%;text-align:center;padding:34px 20px;border-radius:26px">
            <div style="font-size:48px">🔥</div>
            <div style="font-size:22px;font-weight:900;margin-top:6px">Раунд завершён! +${ST.sessFlames} 🔥</div>
            <div class="wc-sub" style="margin:8px 0 22px">Сегодня уже <b>${flamesToday} огоньков</b> — ограничений нет!</div>
            <button type="button" class="wc-cta" id="wcContSess">ПРОДОЛЖИТЬ ЕЩЁ 20</button>
            <button type="button" class="wc-btn-soft" id="wcCloseSess2" style="width:100%;padding:12px">На главную</button>
          </div>
        </div>
      </div></div>`;
    }

    const dir = effectiveDir();
    const isRu2En = dir === "ru2en";
    const dirNames = { both: "⇄ EN⇄RU", en2ru: "🇬🇧→🇷🇺", ru2en: "🇷🇺→🇬🇧" };
    const pv = (ETS_VOCAB.previewIntervals && cur) ? ETS_VOCAB.previewIntervals(cur, dir) : { again: "90с", good: "12ч", easy: "7д" };
    const srs = (ETS_VOCAB.ensureSrs && cur) ? ETS_VOCAB.ensureSrs(cur) : null;
    const enLv = srs && ETS_VOCAB.stepToBox ? ETS_VOCAB.stepToBox(srs.en2ru) : 0;
    const ruLv = srs && ETS_VOCAB.stepToBox ? ETS_VOCAB.stepToBox(srs.ru2en) : 0;
    const efCur = srs ? srs[dir].ef.toFixed(2) : "2.50";

    let inner = "";
    let footer = "";
    if (ST.mode === "swipe" || ST.mode === "audio") {
      const isAud = ST.mode === "audio";
      const tag = isLaptopWord(cur) ? "💻 С ноута" : (cur.src || "TOEFL 2026");
      const dirBadge = isAud
        ? `<span class="wc-dir-badge en2ru">🎧 Слух → RU</span>`
        : (isRu2En
          ? `<span class="wc-dir-badge ru2en">🇷🇺 RU → EN</span>`
          : `<span class="wc-dir-badge en2ru">🇬🇧 EN → RU</span>`);
      const frontHtml = isAud
        ? `<button type="button" class="wc-fc-speak" id="wcFcSpeak" style="width:68px;height:68px;font-size:28px">🔊</button>
           <div class="wc-sub" id="wcAudHint"${ST.flipped ? " hidden" : ""}>Нажми карточку, чтобы увидеть слово</div>`
        : (isRu2En
          ? `<div class="wc-fc-word" style="font-size:clamp(22px,6.2vw,30px)">${esc(cur.ru || "(без перевода)")}</div>
             <div class="wc-sub" style="font-size:12px">Вспомни перевод на английский</div>`
          : `<div class="wc-fc-word">${esc(cur.en)}</div>
             ${cur.ipa ? `<div class="wc-sub" style="font-size:13px">${esc(cur.ipa)}</div>` : ""}
             <button type="button" class="wc-fc-speak" id="wcFcSpeak">🔊</button>`);
      const backHtml = isRu2En
        ? `<div class="wc-fc-back" id="wcFcBack"${ST.flipped ? "" : " hidden"}>
             <div style="display:flex;align-items:center;justify-content:center;gap:10px">
               <div class="wc-fc-ru" style="font-size:25px">${esc(cur.en)}</div>
               <button type="button" class="wc-fc-speak" id="wcFcSpeak" style="width:38px;height:38px;min-height:38px;font-size:18px">🔊</button>
             </div>
             ${cur.ipa ? `<div class="wc-sub" style="margin-top:2px">${esc(cur.ipa)}</div>` : ""}
             ${cur.ctx ? `<div class="wc-fc-ctx">«${esc(cur.ctx)}»</div>` : ""}
             <div class="wc-srs-pills">
               <span class="wc-srs-pill">EN→RU: ${enLv}/5</span>
               <span class="wc-srs-pill">RU→EN: ${ruLv}/5</span>
               <span class="wc-srs-pill">EF ${efCur}</span>
             </div>
           </div>`
        : `<div class="wc-fc-back" id="wcFcBack"${ST.flipped ? "" : " hidden"}>
             ${isAud ? `<div style="font-size:22px;font-weight:900;margin-bottom:4px;color:var(--wc-ink)">${esc(cur.en)}</div>${cur.ipa ? `<div class="wc-sub" style="margin-bottom:4px">${esc(cur.ipa)}</div>` : ""}` : ""}
             <div class="wc-fc-ru">${esc(cur.ru || "(без перевода)")}</div>
             ${cur.ctx ? `<div class="wc-fc-ctx">«${esc(cur.ctx)}»</div>` : ""}
             <div class="wc-srs-pills">
               <span class="wc-srs-pill">EN→RU: ${enLv}/5</span>
               <span class="wc-srs-pill">RU→EN: ${ruLv}/5</span>
               <span class="wc-srs-pill">EF ${efCur}</span>
             </div>
           </div>`;

      inner = `<div class="wc-fc" id="wcFlashcard">
        <div class="wc-stamp wc-st-ok" id="wcStOk">ЗНАЮ (${esc(pv.good)}) ✓</div>
        <div class="wc-stamp wc-st-no" id="wcStNo">ЕЩЁ (${esc(pv.again)})</div>
        <div class="wc-stamp wc-st-up" id="wcStUp">ВЫУЧЕНО (${esc(pv.easy)}) ★</div>
        <div class="wc-fc-head">
          <div style="display:flex;align-items:center;gap:6px;min-width:0;max-width:80%">
            ${dirBadge}
            <span class="wc-fc-badge">${esc(tag)}</span>
          </div>
          <span class="wc-sub" style="font-weight:700">${ST.idx + 1}/${ST.queue.length}</span>
        </div>
        <div class="wc-fc-center">
          ${frontHtml}
          ${backHtml}
          <div class="wc-fc-hint" id="wcTapHint"${ST.flipped ? " hidden" : ""}>Тапни, чтобы перевернуть · Свайп ◀ / ▶</div>
        </div>
        <div class="wc-fc-hint" style="font-size:11px">◀ ${esc(pv.again)} &nbsp;·&nbsp; ▲ Выучено (${esc(pv.easy)}) &nbsp;·&nbsp; Знаю (${esc(pv.good)}) ▶</div>
      </div>`;
      footer = `<div class="wc-actions">
        <div class="wc-act-col"><button type="button" class="wc-act wc-act-no" data-wc-g="again" title="Ещё раз (${esc(pv.again)})">✕</button><span class="wc-act-ivl">${esc(pv.again)}</span></div>
        <div class="wc-act-col"><button type="button" class="wc-act wc-act-star" data-wc-g="easy" title="Выучено (${esc(pv.easy)})">★</button><span class="wc-act-ivl">${esc(pv.easy)}</span></div>
        <div class="wc-act-col"><button type="button" class="wc-act wc-act-ok" data-wc-g="good" title="Знаю (${esc(pv.good)})">✓</button><span class="wc-act-ivl">${esc(pv.good)}</span></div>
      </div>`;
    } else if (ST.mode === "quiz") {
      inner = `<div class="wc-fc" style="height:auto">
        <div class="wc-fc-head">
          <span class="wc-dir-badge ${isRu2En ? "ru2en" : "en2ru"}">${isRu2En ? "⚡ Тест · RU → EN" : "⚡ Тест · EN → RU"}</span>
          ${(!isRu2En || ST.answered) ? `<button type="button" class="wc-fc-speak" id="wcFcSpeak" style="width:36px;height:36px;min-height:36px;font-size:17px">🔊</button>` : `<span class="wc-sub">${ST.idx + 1}/${ST.queue.length}</span>`}
        </div>
        <div class="wc-fc-center" style="justify-content:flex-start;padding-top:16px">
          <div class="wc-fc-word" style="font-size:24px">${esc(isRu2En ? (cur.ru || "(без перевода)") : cur.en)}</div>
          <div class="wc-qlist">
            ${ST.quizOpts.map((o, i) => {
              let cls = "wc-qopt";
              if (ST.answered) { if (o.ok) cls += " ok"; else if (ST.answered.picked === i) cls += " bad"; }
              return `<button type="button" class="${cls}" data-wc-qo="${i}" ${ST.answered ? "disabled" : ""}>${esc(o.val)}</button>`;
            }).join("")}
          </div>
        </div>
      </div>`;
      footer = ST.answered ? `<button type="button" class="wc-cta" id="wcNextStep" style="margin:12px 0 0">ДАЛЬШЕ →</button>` : "";
    } else {
      const sp = ctestSplit(cur.en);
      const ans = ST.answered;
      inner = `<div class="wc-fc" style="height:auto">
        <div class="wc-fc-head"><span class="wc-dir-badge ru2en">⌨️ C-Test · RU → EN</span><span class="wc-sub">${ST.idx + 1}/${ST.queue.length}</span></div>
        <div class="wc-fc-center" style="padding:18px 0">
          <div class="wc-fc-ru" style="font-size:20px">${esc(cur.ru || "")}</div>
          <div class="wc-ct-row" style="margin-top:8px">
            ${sp.parts.map((p, pi) => {
              if (pi !== sp.ti) return `<span style="margin:0 3px">${esc(p)}</span>`;
              return `<span>${esc(sp.pref)}</span>` + sp.tail.split("").map((ch, ci) => {
                const v = ans ? (ans.chars[ci] || "") : "";
                const cls = ans ? (v.toLowerCase() === ch.toLowerCase() ? "wc-ct-in ok" : "wc-ct-in bad") : "wc-ct-in";
                return `<input type="text" maxlength="1" autocomplete="off" autocapitalize="off" class="${cls}" data-wc-ci="${ci}" value="${esc(v)}" ${ans ? "disabled" : ""}>`;
              }).join("");
            }).join("")}
          </div>
          ${ans ? `<div style="font-weight:800;color:${ans.ok ? "var(--wc-green)" : "var(--wc-red)"};margin-top:8px">${ans.ok ? "✓ Точно!" : `Ответ: ${esc(cur.en)}`}</div>` : ""}
        </div>
      </div>`;
      footer = !ans
        ? `<button type="button" class="wc-cta" id="wcCtCheck" style="margin:12px 0 0">ПРОВЕРИТЬ</button>`
        : `<button type="button" class="wc-cta" id="wcNextStep" style="margin:12px 0 0">ДАЛЬШЕ →</button>`;
    }

    return `<div class="wc-session" id="wcSessionOverlay"><div class="wc-session-inner">
      <div class="wc-sess-top">
        <button type="button" class="wc-top-icon" id="wcCloseSess">✕</button>
        <div class="wc-sess-prog"><i style="width:${pct}%"></i></div>
        ${(ST.mode === "swipe" || ST.mode === "quiz") ? `<button type="button" class="wc-sess-pill" id="wcCycleDir" title="Переключить направление EN⇄RU">${dirNames[ST.dirMode]}</button>` : ""}
        <button type="button" class="wc-sess-pill" id="wcCycleMode">${modeNames[ST.mode]} ▾</button>
        <span class="wc-sess-flame">🔥 ${flamesToday}</span>
      </div>
      <div class="wc-arena">${inner}</div>
      ${footer}
    </div></div>`;
  }

  function renderModalOverlay() {
    if (!ST.modal) return "";
    if (ST.modal === "add") {
      return `<div class="wc-modal-bg" id="wcModalBg"><div class="wc-sheet">
        <div class="wc-row wc-between" style="margin-bottom:12px">
          <b style="font-size:17px">+ Новая карточка</b>
          <button type="button" class="wc-top-icon" id="wcCloseModal">✕</button>
        </div>
        <div class="wc-row" style="margin-bottom:8px">
          <input id="wcMEn" placeholder="Английское слово или фраза" style="flex:1">
          <button type="button" class="wc-btn-soft" id="wcMTr">🌐</button>
        </div>
        <input id="wcMRu" placeholder="Перевод на русский" style="margin-bottom:14px">
        <button type="button" class="wc-cta" id="wcMSave" style="margin:0">ДОБАВИТЬ</button>
      </div></div>`;
    }
    const stats = ETS_VOCAB.getVocabStats();
    return `<div class="wc-modal-bg" id="wcModalBg"><div class="wc-sheet">
      <div class="wc-row wc-between" style="margin-bottom:10px">
        <b style="font-size:17px">☀️ Серия дней (Streak)</b>
        <button type="button" class="wc-top-icon" id="wcCloseModal">✕</button>
      </div>
      <div class="wc-sub" style="margin-bottom:12px">Сейчас: <b>${stats.streak} дн.</b> Можешь скорректировать вручную — синхронизируется с ноутбуком.</div>
      <input type="number" id="wcMSt" min="0" max="3650" value="${stats.streak}" style="margin-bottom:14px">
      <button type="button" class="wc-cta" id="wcMStSave" style="margin:0">СОХРАНИТЬ</button>
    </div></div>`;
  }

  /* Мгновенный переворот карточки (<0.3 мс) БЕЗ перерисовки DOM и БЕЗ JSON.parse */
  function flipCardInPlace() {
    const wasFlipped = ST.flipped;
    ST.flipped = !ST.flipped;
    const backEl = document.getElementById("wcFcBack");
    const hintEl = document.getElementById("wcTapHint");
    const audHint = document.getElementById("wcAudHint");
    if (backEl) {
      backEl.hidden = !ST.flipped;
      if (hintEl) hintEl.hidden = ST.flipped;
      if (audHint) audHint.hidden = ST.flipped;
    } else {
      renderSessionOnly();
    }
    if (!wasFlipped && ST.flipped && effectiveDir() === "ru2en") autoSpeakCurrent(true);
  }

  function wireSwipe() {
    const card = document.getElementById("wcFlashcard");
    if (!card || (ST.mode !== "swipe" && ST.mode !== "audio")) return;
    const stOk = document.getElementById("wcStOk");
    const stNo = document.getElementById("wcStNo");
    const stUp = document.getElementById("wcStUp");
    let sx = 0, sy = 0, dx = 0, dy = 0, on = false, moved = false, committed = false, rafId = 0;

    const applyFrame = () => {
      rafId = 0;
      if (!on) return;
      const rot = Math.max(-16, Math.min(16, dx * 0.055));
      card.style.transform = `translate3d(${dx}px,${dy}px,0) rotate(${rot}deg)`;
      if (stOk) stOk.style.opacity = dx > 25 ? Math.min(1, (dx - 25) / 65) : 0;
      if (stNo) stNo.style.opacity = dx < -25 ? Math.min(1, (-dx - 25) / 65) : 0;
      if (stUp) stUp.style.opacity = (dy < -40 && Math.abs(dx) < 85) ? Math.min(1, (-dy - 40) / 60) : 0;
    };

    const reset = () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      card.classList.remove("dragging");
      card.style.transform = "";
      if (stOk) stOk.style.opacity = 0;
      if (stNo) stNo.style.opacity = 0;
      if (stUp) stUp.style.opacity = 0;
    };
    card.addEventListener("pointerdown", (e) => {
      if (committed || e.target.closest("button")) return;
      on = true; moved = false; sx = e.clientX; sy = e.clientY; dx = 0; dy = 0;
      card.classList.add("dragging");
      try { card.setPointerCapture(e.pointerId); } catch (_) {}
    });
    card.addEventListener("pointermove", (e) => {
      if (!on) return;
      dx = e.clientX - sx; dy = e.clientY - sy;
      if (!moved && (dx * dx + dy * dy) > 64) moved = true;
      if (!moved) return;
      if (!rafId) rafId = requestAnimationFrame(applyFrame);
    });
    const finish = () => {
      if (!on) return;
      on = false;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (!moved) {
        reset();
        flipCardInPlace();
        return;
      }
      if (dx > 76) { committed = true; card.classList.remove("dragging"); card.classList.add("fly-right"); setTimeout(() => gradeCurrent("good"), 155); }
      else if (dx < -76) { committed = true; card.classList.remove("dragging"); card.classList.add("fly-left"); setTimeout(() => gradeCurrent("again"), 155); }
      else if (dy < -82 && Math.abs(dx) < 90) { committed = true; card.classList.remove("dragging"); card.classList.add("fly-up"); setTimeout(() => gradeCurrent("easy"), 155); }
      else reset();
    };
    card.addEventListener("pointerup", finish);
    card.addEventListener("pointercancel", () => { on = false; reset(); });
  }

  async function doSync() {
    if (!window.ETS_SYNC) return;
    toast("🔄 Синхронизирую…");
    if (window.ETS_VOCAB && ETS_VOCAB.flushNow) ETS_VOCAB.flushNow();
    await ETS_SYNC.syncNow();
    if (window.ETS_VOCAB) ETS_VOCAB.invalidateCache();
    render();
    toast("✓ Словарь обновлён!");
  }

  function clearOverlays() {
    if (typeof document === "undefined") return;
    document.querySelectorAll("#wcSessionOverlay, #wcModalBg").forEach((e) => e.remove());
  }

  function wireMyCardsList(box) {
    if (!box) return;
    box.querySelectorAll("[data-wc-sp]").forEach((b) => {
      b.onclick = () => {
        const it = ETS_VOCAB.findById ? ETS_VOCAB.findById(b.dataset.wcSp) : ETS_VOCAB.activeItems().find((x) => x.id === b.dataset.wcSp);
        if (it) ETS_VOCAB.speakWord(it.en, it.audio);
      };
    });
    box.querySelectorAll("[data-wc-del]").forEach((b) => {
      b.onclick = () => {
        ETS_VOCAB.removeWord(b.dataset.wcDel);
        toast("Удалено");
        render();
      };
    });
    box.querySelector("#wcShowMoreCards")?.addEventListener("click", () => {
      ST.listLimit = (ST.listLimit || 50) + 50;
      box.innerHTML = renderMyCardsRows();
      wireMyCardsList(box);
    });
  }

  function wirePage(root) {
    root.querySelectorAll("[data-wc-tab]").forEach((b) => {
      b.onclick = () => { ST.tab = b.dataset.wcTab; ST.session = false; render(); };
    });
    root.querySelector("#wcStartBtn")?.addEventListener("click", () => startSession("smart", "swipe"));
    root.querySelectorAll("[data-wc-dir]").forEach((b) => {
      b.onclick = () => {
        const d = ETS_VOCAB.setCardDir ? ETS_VOCAB.setCardDir(b.dataset.wcDir) : b.dataset.wcDir;
        ST.dirMode = d;
        toast(d === "both" ? "⇄ Режим: оба направления (EN⇄RU)" : (d === "en2ru" ? "🇬🇧→🇷🇺 Только с английского" : "🇷🇺→🇬🇧 Только с русского"));
        render();
      };
    });
    root.querySelector("#wcTriLearn")?.addEventListener("click", () => startSession("learn", "swipe"));
    root.querySelector("#wcTriPass")?.addEventListener("click", () => startSession("passed", "swipe"));
    root.querySelector("#wcTriDone")?.addEventListener("click", () => startSession("learned", "swipe"));
    root.querySelector("#wcOpenMyCards")?.addEventListener("click", () => { ST.tab = "mycards"; ST.listLimit = 50; render(); });
    root.querySelector("#wcQuickAdd")?.addEventListener("click", () => { ST.modal = "add"; renderModalOnly(); setTimeout(() => document.getElementById("wcMEn")?.focus(), 40); });
    root.querySelector("#wcOpenStreak")?.addEventListener("click", () => { ST.modal = "streak"; renderModalOnly(); });
    root.querySelector("#wcGoProfileFlame")?.addEventListener("click", () => { ST.tab = "profile"; render(); });
    root.querySelector("#wcQLaptop")?.addEventListener("click", () => startSession("laptop", "swipe"));
    root.querySelector("#wcQRuEn")?.addEventListener("click", () => startSession("smart", "swipe", "ru2en"));
    root.querySelector("#wcQCtest")?.addEventListener("click", () => startSession("smart", "ctest"));
    root.querySelector("#wcQAudio")?.addEventListener("click", () => startSession("smart", "audio"));

    root.querySelector("#wcBackHome")?.addEventListener("click", () => { ST.tab = "home"; render(); });
    const sr = root.querySelector("#wcSearch");
    if (sr) {
      sr.oninput = () => {
        ST.search = sr.value;
        ST.listLimit = 50;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          const box = root.querySelector("#wcCardsListBox");
          if (box) {
            box.innerHTML = renderMyCardsRows();
            wireMyCardsList(box);
          }
        }, 120);
      };
    }
    root.querySelectorAll("[data-wc-lf]").forEach((b) => {
      b.onclick = () => { ST.listFilter = b.dataset.wcLf; ST.listLimit = 50; render(); };
    });
    wireMyCardsList(root.querySelector("#wcCardsListBox"));

    root.querySelector("#wcStudyLaptop")?.addEventListener("click", () => startSession("laptop", "swipe"));
    root.querySelector("#wcSyncBtn2")?.addEventListener("click", doSync);
    root.querySelector("#wcAddAllDecks")?.addEventListener("click", () => {
      let n = 0; (window.ETS_CARDS_DECKS || []).forEach((d) => { n += ETS_VOCAB.importDeck(d.id).added; });
      toast(n ? `+${n} слов TOEFL 2026 добавлено!` : "Все 6 колод уже добавлены ✓");
      render();
    });
    root.querySelectorAll("[data-wc-add-deck]").forEach((b) => {
      b.onclick = () => {
        const r = ETS_VOCAB.importDeck(b.dataset.wcAddDeck);
        toast(r.added ? `+${r.added} слов добавлено!` : "Уже в словаре ✓");
        render();
      };
    });
    root.querySelectorAll("[data-wc-run-deck]").forEach((b) => {
      b.onclick = () => {
        ETS_VOCAB.importDeck(b.dataset.wcRunDeck);
        startSession("deck:" + b.dataset.wcRunDeck, "swipe");
      };
    });

    root.querySelectorAll("[data-wc-maxivl]").forEach((b) => {
      b.onclick = () => {
        const d = ETS_VOCAB.setMaxIntervalDays ? ETS_VOCAB.setMaxIntervalDays(Number(b.dataset.wcMaxivl)) : 7;
        toast(`🔁 Потолок повторения: раз в ${d} дн.`);
        render();
      };
    });
    root.querySelector("#wcStSave")?.addEventListener("click", () => {
      const n = ETS_VOCAB.setTransferredStreak(Number(document.getElementById("wcStIn")?.value || 0));
      toast(`☀️ Серия: ${n} дн.`);
      render();
    });
    root.querySelector("#wcBulkRun")?.addEventListener("click", async () => {
      const txt = (document.getElementById("wcBulkTa")?.value || "").trim();
      if (!txt) return;
      const r = await ETS_VOCAB.importBulkText(txt, "Импорт DuoCards / Anki");
      toast(`+${r.added} слов импортировано!`);
      render();
    });
    root.querySelector("#wcBulkFile")?.addEventListener("change", (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const fr = new FileReader();
      fr.onload = () => { const ta = document.getElementById("wcBulkTa"); if (ta) ta.value = String(fr.result || ""); };
      fr.readAsText(f);
    });
    root.querySelector("#wcSyncBtn")?.addEventListener("click", doSync);
    root.querySelector("#wcExpBtn")?.addEventListener("click", () => {
      const blob = new Blob([ETS_VOCAB.exportTsv()], { type: "text/tab-separated-values;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "toefl_cards.tsv"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    });
  }

  function wireSession() {
    if (typeof document === "undefined") return;
    const closeSess = () => {
      ST.session = false;
      if (window.ETS_VOCAB && ETS_VOCAB.flushNow) ETS_VOCAB.flushNow();
      document.getElementById("wcSessionOverlay")?.remove();
      render();
    };
    document.getElementById("wcCloseSess")?.addEventListener("click", closeSess);
    document.getElementById("wcCloseSess2")?.addEventListener("click", closeSess);
    document.getElementById("wcContSess")?.addEventListener("click", () => startSession(ST.source, ST.mode, ST.dirMode));
    document.getElementById("wcCycleDir")?.addEventListener("click", () => {
      const order = ["both", "en2ru", "ru2en"];
      const next = order[(order.indexOf(ST.dirMode) + 1) % order.length];
      if (ETS_VOCAB.setCardDir) ETS_VOCAB.setCardDir(next);
      startSession(ST.source, ST.mode, next);
    });
    document.getElementById("wcCycleMode")?.addEventListener("click", () => {
      const order = ["swipe", "audio", "ctest", "quiz"];
      ST.mode = order[(order.indexOf(ST.mode) + 1) % order.length];
      ST.flipped = false; ST.answered = null; prepQuizOpts(); renderSessionOnly(); autoSpeakCurrent();
    });
    const cur = curItem();
    document.getElementById("wcFcSpeak")?.addEventListener("click", (e) => { e.stopPropagation(); if (cur) ETS_VOCAB.speakWord(cur.en, cur.audio); });
    document.querySelectorAll("[data-wc-g]").forEach((b) => { b.onclick = () => gradeCurrent(b.dataset.wcG); });
    document.querySelectorAll("[data-wc-qo]").forEach((b) => {
      b.onclick = () => {
        if (ST.answered || !cur) return;
        const i = Number(b.dataset.wcQo);
        const ok = !!(ST.quizOpts[i] && ST.quizOpts[i].ok);
        const dir = effectiveDir();
        ST.answered = { ok, picked: i };
        ETS_VOCAB.gradeWord(cur.id, ok ? "good" : "again", dir);
        ST.sessFlames++;
        if (!ok) ST.queue.splice(Math.min(ST.queue.length, ST.idx + 3), 0, { id: cur.id, dir });
        renderSessionOnly();
        if (dir === "ru2en") autoSpeakCurrent(true);
      };
    });
    document.getElementById("wcNextStep")?.addEventListener("click", () => {
      ST.idx++; ST.flipped = false; ST.answered = null; prepQuizOpts(); renderSessionOnly(); autoSpeakCurrent();
    });
    const cBoxes = [...document.querySelectorAll("[data-wc-ci]")];
    if (cBoxes.length && !ST.answered) {
      setTimeout(() => { try { cBoxes[0].focus(); } catch (_) {} }, 25);
      cBoxes.forEach((inp, i) => {
        inp.oninput = () => { inp.value = inp.value.replace(/[^a-zA-Z]/g, "").slice(-1); if (inp.value && cBoxes[i + 1]) cBoxes[i + 1].focus(); };
        inp.onkeydown = (e) => {
          if (e.key === "Backspace" && !inp.value && cBoxes[i - 1]) cBoxes[i - 1].focus();
          else if (e.key === "Enter") { e.preventDefault(); document.getElementById("wcCtCheck")?.click(); }
        };
      });
    }
    document.getElementById("wcCtCheck")?.addEventListener("click", () => {
      if (!cur) return;
      const sp = ctestSplit(cur.en);
      const chars = cBoxes.map((b) => b.value || "");
      const ok = chars.join("").toLowerCase() === sp.tail.toLowerCase();
      ST.answered = { ok, chars };
      ETS_VOCAB.gradeWord(cur.id, ok ? "good" : "again", "ru2en");
      ST.sessFlames++;
      if (!ok) ST.queue.splice(Math.min(ST.queue.length, ST.idx + 3), 0, { id: cur.id, dir: "ru2en" });
      renderSessionOnly();
      autoSpeakCurrent(true);
    });
    wireSwipe();
  }

  function wireModal() {
    if (typeof document === "undefined" || !ST.modal) return;
    const closeM = () => { ST.modal = null; document.getElementById("wcModalBg")?.remove(); };
    document.getElementById("wcCloseModal")?.addEventListener("click", closeM);
    document.getElementById("wcModalBg")?.addEventListener("click", (e) => { if (e.target.id === "wcModalBg") closeM(); });
    document.getElementById("wcMTr")?.addEventListener("click", async () => {
      const en = (document.getElementById("wcMEn")?.value || "").trim(); if (!en) return;
      const r = await ETS_VOCAB.lookupTranslation(en);
      if (r.ru && document.getElementById("wcMRu")) document.getElementById("wcMRu").value = r.ru;
    });
    document.getElementById("wcMSave")?.addEventListener("click", async () => {
      const en = (document.getElementById("wcMEn")?.value || "").trim();
      let ru = (document.getElementById("wcMRu")?.value || "").trim();
      if (!en) return;
      if (!ru) { const r = await ETS_VOCAB.lookupTranslation(en); ru = r.ru || "(без перевода)"; }
      ETS_VOCAB.upsertWord({ en, ru, src: "TOEFL Cards" });
      ST.modal = null; document.getElementById("wcModalBg")?.remove(); toast(`✓ ${en} — ${ru}`); render();
    });
    document.getElementById("wcMStSave")?.addEventListener("click", () => {
      const n = ETS_VOCAB.setTransferredStreak(Number(document.getElementById("wcMSt")?.value || 0));
      ST.modal = null; document.getElementById("wcModalBg")?.remove(); toast(`☀️ Серия: ${n} дн.`); render();
    });
  }

  function bindKeys() {
    if (keyBound || typeof document === "undefined") return;
    keyBound = true;
    document.addEventListener("keydown", (e) => {
      if (!ST.session || (ST.mode !== "swipe" && ST.mode !== "audio")) return;
      if (e.code === "Space") {
        e.preventDefault();
        flipCardInPlace();
      }
      else if (e.key === "ArrowRight" || e.key === "3") { e.preventDefault(); gradeCurrent("good"); }
      else if (e.key === "ArrowLeft" || e.key === "1") { e.preventDefault(); gradeCurrent("again"); }
      else if (e.key === "ArrowUp" || e.key === "4") { e.preventDefault(); gradeCurrent("easy"); }
      else if (e.key === "Escape") {
        ST.session = false;
        if (window.ETS_VOCAB && ETS_VOCAB.flushNow) ETS_VOCAB.flushNow();
        document.getElementById("wcSessionOverlay")?.remove();
        render();
      }
    });
  }

  /* Быстрая отрисовка ТОЛЬКО оверлея сессии — не трогает фоновую страницу и не пересчитывает 430 слов */
  function renderSessionOnly() {
    if (typeof document === "undefined" || !document.body) return;
    ensureStyles();
    document.getElementById("wcSessionOverlay")?.remove();
    if (ST.session) {
      document.body.insertAdjacentHTML("beforeend", renderSessionOverlay());
      wireSession();
    }
  }

  function renderModalOnly() {
    if (typeof document === "undefined" || !document.body) return;
    ensureStyles();
    document.getElementById("wcModalBg")?.remove();
    if (ST.modal) {
      document.body.insertAdjacentHTML("beforeend", renderModalOverlay());
      wireModal();
    }
  }

  function render() {
    if (!activeRoot || !activeRoot.isConnected) return;
    ensureStyles();
    const body = ST.tab === "mycards" ? renderMyCards()
      : (ST.tab === "decks" ? renderDecks()
        : (ST.tab === "profile" ? renderProfile() : renderHome()));
    const navTab = ST.tab === "mycards" ? "home" : ST.tab;
    activeRoot.innerHTML = `<div class="wc-root">
      ${body}
      <nav class="wc-bnav" role="tablist" aria-label="Меню DuoCards">
        <div class="wc-bnav-in">
          <button type="button" class="wc-nbtn ${navTab === "home" ? "on" : ""}" data-wc-tab="home"><span>🃏</span>Обучение</button>
          <button type="button" class="wc-nbtn ${navTab === "decks" ? "on" : ""}" data-wc-tab="decks"><span>📚</span>Колоды</button>
          <button type="button" class="wc-nbtn ${navTab === "profile" ? "on" : ""}" data-wc-tab="profile"><span>👤</span>Профиль</button>
        </div>
      </nav>
    </div>`;
    wirePage(activeRoot);
    clearOverlays();
    if (typeof document !== "undefined" && document.body) {
      if (ST.session) {
        document.body.insertAdjacentHTML("beforeend", renderSessionOverlay());
        wireSession();
      }
      if (ST.modal) {
        document.body.insertAdjacentHTML("beforeend", renderModalOverlay());
        wireModal();
      }
    }
  }

  function mount(container) {
    activeRoot = container;
    bindKeys();
    render();
  }

  function goHome() {
    if (ST.session && window.ETS_VOCAB && ETS_VOCAB.flushNow) ETS_VOCAB.flushNow();
    ST.tab = "home";
    ST.session = false;
    ST.modal = null;
    clearOverlays();
  }

  function unmount() {
    if (ST.session && window.ETS_VOCAB && ETS_VOCAB.flushNow) ETS_VOCAB.flushNow();
    ST.session = false;
    ST.modal = null;
    clearOverlays();
    activeRoot = null;
  }

  return {
    mount,
    unmount,
    goHome,
    isOpenSession: () => ST.session,
    refresh: () => { if (activeRoot && activeRoot.isConnected && !ST.session) render(); },
  };
})();
