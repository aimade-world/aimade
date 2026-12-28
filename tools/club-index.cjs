'use strict';

// Static collection landing page. The club marker keeps the main registry in control of membership and order.
const SITE = 'https://aimade.world';
const base = i => i ? '/en/play/' : '/play/';
const path = i => base(i) + 'club/';
const lang = ['zh-Hant', 'en'];
const esc = value => String(value).replace(/[&<>"']/g, ch => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[ch]);

// Small, local illustrations used on the shop sign and the challenge ticket.
const cabinet = `<svg aria-hidden="true" viewBox="0 0 80 90" class="cabinet" stroke="currentColor" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round">
  <g transform="rotate(-8 40 45)">
    <path d="M17 8h46l4 3v18l-5 2v25l7 8v17H12V64l6-8V31l-5-2V11Z" fill="#ec5937"/>
    <rect x="13" y="8" width="54" height="18" rx="4" fill="#ffcb43"/>
    <path d="M23 17h4m26 0h4" fill="none"/>
    <path d="m40 10 2 4.5 5 .8-3.7 3.5.9 5-4.2-2.3-4.2 2.3.9-5-3.7-3.5 5-.8Z" fill="#fff7d6" stroke-width="1.8"/>
    <rect x="22" y="30" width="36" height="24" rx="6" fill="#21433f"/>
    <path d="M32 39v3m16-3v3m-12 4q4 5 8 0" stroke="#baffc8" fill="none"/>
    <path d="M18 57h44l7 10H12Z" fill="#70d1b2"/>
    <path d="M26 62v-6"/><circle cx="26" cy="56" r="4" fill="#ff6250" stroke-width="2.5"/>
    <path d="M48 62h2m6 0h2M34 74h12"/>
  </g>
</svg>`;
const coin = `<svg aria-hidden="true" class="coin" viewBox="0 0 80 90" stroke="currentColor" stroke-width="3" stroke-linejoin="round">
  <g transform="rotate(16 40 42)">
    <rect x="12" y="36" width="57" height="27" rx="8" fill="#efa52c"/>
    <ellipse cx="40.5" cy="61" rx="28.5" ry="13" fill="#ed9327"/>
    <ellipse cx="40.5" cy="54" rx="28.5" ry="13" fill="#ffc134"/>
    <ellipse cx="40.5" cy="46" rx="28.5" ry="13" fill="#fff398"/>
    <ellipse cx="39" cy="36" rx="26" ry="27" fill="#ed842a"/>
    <ellipse cx="37" cy="33" rx="26" ry="27" fill="#ffdb48"/>
    <ellipse cx="37" cy="33" rx="20" ry="21" stroke="#d48924" fill="none" stroke-width="2"/>
    <path d="m37 18 4.3 9.4 10 1.5-7.3 7.2 1.8 10.2-8.8-5-9 5 1.8-10.2-7.2-7.2 10-1.5Z" fill="#fff4b1" stroke-width="2.5"/>
  </g>
  <path d="m65 6 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#fffbe4" stroke-width="2"/>
</svg>`;
const bus = `<svg viewBox="0 0 112 74" aria-hidden="true" class="bus" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M3 28h18M11 38h9M4 48h13" stroke="#ab501d" stroke-width="3"/>
  <g transform="rotate(-5 64 38)">
    <rect x="21" y="7" width="84" height="54" rx="10" fill="#e54a30"/>
    <path d="M27 16h66q6 0 6 6v5H27Zm0 18h72v11H27Z" fill="#9fddda"/>
    <path d="M43 16v11m17-11v11m17-11v11M43 34v11m17-11v11M77 34v23" stroke-width="2.6"/>
    <path d="M27 50h43v5H27Z" fill="#fff1b5" stroke="none"/>
    <circle cx="40" cy="60" r="8" fill="#fff6d9"/><circle cx="88" cy="60" r="8" fill="#fff6d9"/>
    <path d="M40 59v2m48-2v2M98 51h5"/>
    <path d="m30 23 4-4m15 4 4-4m31 23 5-5" stroke-width="2" stroke="#fffef7"/>
  </g>
</svg>`;
const globe = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/></svg>`;
const arrow = `<svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4l6 6-6 6"/></svg>`;

const css = `
*{box-sizing:border-box}
:root{--ink:#38232a;--paper:#fff3ce;--gold:#ffda53;--red:#be3424;--jade:#086759;--edge:2px solid var(--ink)}
body{margin:0;color:var(--ink);min-height:100svh;font:700 16px/1.4 "Noto Sans HK","PingFang HK","Microsoft JhengHei",Arial,sans-serif;background-color:#0b6355;background-image:radial-gradient(ellipse 95% 620px at 50% 10%,#56b99f61,#003f3422 70%),linear-gradient(90deg,#093d3680 1px,#ffffff21 2px,transparent 4px,transparent 96%,#0c403855),linear-gradient(#093d3680 1px,#ffffff21 2px,transparent 4px,transparent 96%,#0c403855);background-size:auto,46px 46px,46px 46px}
a{color:inherit;text-decoration:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
a:focus-visible{outline:3px solid #ffeb7d;outline-offset:5px}
a,svg{flex-shrink:0}
.wrap{width:min(1140px,100%);margin:auto;padding-inline:max(13px,env(safe-area-inset-left)) max(13px,env(safe-area-inset-right))}
header,footer,nav,.shop,.rail,.challenge,.button,.back,.language,.tile,.name{display:flex;align-items:center}
header,footer,.rail{justify-content:space-between}
header{padding-block:max(7px,env(safe-area-inset-top)) 9px;color:var(--paper)}
.back,.language{min-height:42px;gap:6px}
.back{font:900 19px/1 Arial,sans-serif;letter-spacing:-.5px}
.back svg{transform:rotate(180deg)}
.language{padding:0 12px;font-size:14px;line-height:1;background:#064438b5;border:1px solid #9ddabea6;border-radius:22px}
.shop{flex-direction:column;gap:16px}
.sign,.challenge,.tile{position:relative;border:var(--edge);box-shadow:0 4px var(--ink),0 8px 0 #092b2454}
.sign{width:100%;border-width:3px;border-radius:19px;padding:7px;background:repeating-linear-gradient(130deg,#b1271c 0 10px,#db452b 10px 20px);box-shadow:inset 0 0 0 2px #fa7751,0 4px var(--ink),0 8px 0 #092b2454}
.face{min-height:92px;display:grid;grid-template-columns:18% 64% 18%;align-items:center;text-align:center;background:radial-gradient(#9340110c .85px,transparent .95px) 0 0/4px 4px,var(--paper);border:var(--edge);border-radius:11px;padding:3px}
.face svg{width:100%;max-height:74px}
h1{line-height:1.08;margin:0;font-size:clamp(34px,11.8vw,56px);letter-spacing:.025em;color:var(--red);font-weight:1000;transform:rotate(-2deg) skew(-5deg);text-shadow:0 2px var(--paper),1px 4px var(--ink);-webkit-text-stroke:.7px currentColor}
h1 span{color:var(--jade)}
:lang(en) h1{font:1000 clamp(22px,7vw,34px)/.98 Arial,sans-serif;letter-spacing:-.045em}
:lang(en) h1 span{display:block}
.challenge{width:100%;min-height:80px;padding:10px clamp(8px,2vw,16px);gap:clamp(5px,2vw,17px);border-radius:14px;background:linear-gradient(104deg,#ffb834 0%,var(--gold) 38%,#ffe788);isolation:isolate}
.challenge:before{content:"";position:absolute;inset:4px;border-radius:9px;border:1px dashed #874d30a3;z-index:-1}
.bus{width:20%;max-width:110px}
.task{display:flex;flex:1;flex-direction:column;gap:2px;line-height:1.35}
.task strong{font-size:clamp(16px,4.9vw,23px);font-weight:950}
.task small{font-weight:750;font-size:clamp(12px,3.25vw,15px)}
.button{background:var(--red);color:#fff9db;padding:0 9px 0 13px;border:var(--edge);border-radius:11px;box-shadow:0 3px var(--ink);min-height:40px;font-size:16px;font-weight:900;gap:2px}
.rail{gap:11px;margin:25px 1px 12px;color:var(--paper);text-shadow:0 2px #003e34}
.rail h2{font-size:19px;font-weight:950;margin:0;letter-spacing:.02em}
.rail:after{content:"";flex:1;height:3px;border-block:1.5px solid #9fdac0}
.rail span{order:1;font-size:13px;font-weight:750}
ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px 11px;list-style:none;padding:0;margin:0}
li{min-width:0}
.tile{display:flex;flex-direction:column;align-items:stretch;height:100%;background:var(--paper);border-radius:13px;overflow:hidden;transition:transform .15s,box-shadow .15s}
.tile img{width:100%;height:auto;display:block;aspect-ratio:1200/630;object-fit:cover;border-bottom:var(--edge);background:#f1d68d}
.name{padding:9px 8px;gap:5px;flex:1;justify-content:space-between;font-size:clamp(15px,4.3vw,19px);font-weight:950;line-height:1.22;text-wrap:balance;overflow-wrap:anywhere}
:lang(en) .name{font-size:clamp(14px,3.9vw,17px);letter-spacing:-.2px}
.go{display:grid;flex:none;width:25px;height:25px;border-radius:50%;place-items:center;background:var(--red);border:1.7px solid var(--ink);box-shadow:0 1px var(--ink)}
.go:before{display:block;content:"";margin-left:2px;border-block:5px solid transparent;border-left:8px solid #fff6db}
footer{gap:12px;flex-wrap:wrap;color:var(--paper);font-size:14px;padding-block:25px max(25px,env(safe-area-inset-bottom))}
footer a{display:inline-flex;gap:4px;align-items:center;min-height:44px}
footer b{opacity:.85;letter-spacing:.02em;font:900 16px Arial,sans-serif}
@media(max-width:359px){.bus{width:17%}.challenge{gap:6px}.task strong{font-size:15px}.button{padding:0 7px 0 10px;font-size:14px}.button svg{width:14px}.name{padding:7px 6px}.go{width:21px;height:21px}.name{font-size:14px}}
@media(max-width:299px){ul{grid-template-columns:1fr}.bus,.face svg{display:none}.face{display:block;min-height:0;padding:16px 0}.rail{flex-wrap:wrap}.rail:after{display:none}}
@media(min-width:570px){ul{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 16px}.wrap{padding-inline:22px}.rail{margin-top:32px}.challenge{justify-content:center}.task{flex:0 1 auto;min-width:45%}.task strong{font-size:24px}.button{min-height:46px;padding-inline:18px 13px;font-size:18px}}
@media(min-width:820px){header{padding-block:15px 18px}.shop{flex-direction:row;align-items:stretch;gap:22px}.sign{width:46%}.face{height:100%;min-height:111px}.challenge{width:auto;flex:1;gap:10px}.bus{width:21%}.task{flex:1;min-width:0}.task strong{font-size:clamp(19px,2.3vw,24px)}.task small{font-size:14px}.button{padding-inline:12px 8px}.rail h2{font-size:23px}.rail span{font-size:16px}h1{font-size:clamp(42px,5.1vw,59px)}ul{grid-template-columns:repeat(4,minmax(0,1fr));gap:22px 18px}.name{font-size:20px;padding:12px}.go{width:29px;height:29px}.tile{border-radius:16px}}
@media(min-width:1060px){ul{grid-template-columns:repeat(5,minmax(0,1fr))}.name{font-size:19px}.challenge{gap:17px}.button{padding-inline:18px 13px}}
@media(hover:hover){.back:hover,.language:hover,footer a:hover{color:var(--gold)}.tile:hover,.challenge:hover{transform:translateY(-3px);box-shadow:0 6px var(--ink),0 10px #092b2454}.tile:hover .go,.challenge:hover .button{background:var(--jade)}}
.tile:active,.challenge:active{transform:translateY(2px);box-shadow:0 2px var(--ink)}
@media(prefers-reduced-motion:reduce){.tile,.challenge{transition:none;transform:none!important}}
`;

module.exports = (games, i, V) => {
  const club = games.filter(g => g.club);
  const n = club.length, other = 1-i, url = SITE + path(i);
  const home = i ? '/?lang=en' : '/';
  const name = i ? 'Hong Kong Arcade' : '街坊機舖';
  const title = i ? `${name} – ${n} Free Browser Games · AIMade` : `${name}｜${n} 款香港小遊戲 · AIMade`;
  const desc = i
    ? `Catch a bus, serve milk tea and follow the dim sum baskets in ${n} free Hong Kong games. Play in your browser with Cantonese prompts and English guides.`
    : `趕巴士、斟奶茶、搵點心，${n} 款香港街坊小遊戲，手機電腦打開就玩。試吓 10 秒跑 40 步，你快唔快得過 5.60 秒？`;
  const version = encodeURIComponent(V);
  const links = club.map((g, index) => {
    if (!/^[a-z0-9-]+$/.test(g.slug)) throw new Error('Invalid arcade slug');
    return `<li><a class="tile" href="${base(i)}${g.slug}/" title="${esc(g.line[i])}">
      <img src="/play/${g.slug}/cover.jpg?v=${version}" width="1200" height="630" alt="" loading="${index < 6 ? 'eager' : 'lazy'}" decoding="async">
      <span class="name">${esc(g.title[i])}<span aria-hidden="true" class="go"></span></span>
    </a></li>`;
  });
  return `<!DOCTYPE html>
<html lang="${lang[i]}">
<head>
<meta charset="utf-8">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0b6355">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="zh-Hant" href="${SITE + path(0)}">
<link rel="alternate" hreflang="en" href="${SITE + path(1)}">
<link rel="alternate" hreflang="x-default" href="${SITE + path(0)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AIMade">
<meta property="og:locale" content="${i ? 'en_US' : 'zh_HK'}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/play/bus/cover.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<style>${css}</style>
</head>
<body>
<header class="wrap">
  <a class="back" href="${home}" aria-label="${i ? 'Back to AIMade' : '返回 AIMade'}">${arrow}AIMade</a>
  <a class="language" id="langLink" href="${path(other)}" lang="${lang[other]}" hreflang="${lang[other]}">${globe}${i ? '中文' : 'English'}</a>
</header>
<main class="wrap">
  <div class="shop">
    <div class="sign"><div class="face">${cabinet}<h1>${i ? 'Hong Kong <span>Arcade</span>' : '街坊<span>機舖</span>'}</h1>${coin}</div></div>
    <a class="challenge" href="${base(i)}bus/?b=40.10&amp;t=560">
      ${bus}
      <span class="task"><strong>${i ? '40 taps in 10s' : '10 秒跑 40 步'}</strong><small>${i ? 'Can you beat 5.60s?' : '趕巴士！快過 5.60 秒？'}</small></span>
      <span class="button">${i ? 'Race' : '挑戰'}${arrow}</span>
    </a>
  </div>
  <section aria-labelledby="collection">
    <div class="rail"><h2 id="collection">${i ? n + ' games' : n + ' 款遊戲'}</h2><span>${i ? 'Free · No download' : '免費玩 · 免下載'}</span></div>
    <ul>${links.join('\n    ')}</ul>
  </section>
</main>
<footer class="wrap"><b>AIMade</b><a href="${home}">${i ? 'More games' : '更多遊戲'}${arrow}</a></footer>
</body>
</html>
`;
};
