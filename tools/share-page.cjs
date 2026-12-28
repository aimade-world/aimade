// The creators' page (share/ and en/share/): why and how to list a game. tools/build-play.cjs writes it.
// Plain HTML with no scripts. Every claim here must stay true to what the site does: free, link only,
// public at once, newest first on the home wall, email verified once at sign-up.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S={lang:['zh-Hant','en'],locale:['zh_HK','en_US'],other:['English','中文'],
  title:['上架你的 AI 遊戲｜免費展示、找人試玩 · AIMade','List your AI-made game – free showcase, find playtesters · AIMade'],
  desc:['用 AI 做了遊戲？貼上連結、寫一句介紹，幾分鐘就能上架到 AIMade 遊戲廳。免費，不用上傳程式碼，遊戲仍然放在你自己的網址。','Made a game with AI? Paste its link, add one line about it, and it is listed on the AIMade arcade in minutes. Free, with no code upload: the game stays on your own site.'],
  og:['你用 AI 做的遊戲，放上來讓人玩','Made a game with AI? Put it where people can play it'],
  kicker:['給用 AI 做遊戲的人','FOR PEOPLE WHO MAKE GAMES WITH AI'],
  h1:['你做的遊戲，值得有人玩。','Your game deserves players.'],
  lead:['AIMade 是 AI 作品的遊戲廳。貼上遊戲連結、寫一句介紹，就能上架。免費，程式碼不用交出來。','AIMade is an arcade for AI-made work. Paste your game’s link, add one line about it, and it is listed. It is free, and your code stays with you.'],
  go:['上架我的遊戲','List my game'],look:['先看看遊戲廳','See the arcade first'],
  shots:['遊戲廳現有的遊戲。你的遊戲會和它們排在一起。','Games already in the arcade. Yours will sit beside them.'],
  gainsTitle:['上架之後','What you get'],
  gains:[
    [['首頁的位置','你的遊戲會出現在首頁「全部遊戲」，和遊戲廳現有的遊戲輪流排列，卡片上有你的名字，最新上架的排最前。'],['A place on the home page','Your game joins “All games” on the home page, taking turns with the games already there, with your name on its card, newest first.']],
    [['自己的作品頁','有封面、介紹和你用過的 AI 工具。訪客可以讚好、收藏，再一按就去到你的遊戲。'],['A page of its own','With a cover, a description and the AI tools you used. Visitors can like it, save it and open your game in one tap.']],
    [['找人試玩','還在開發？標示「測試版」並勾選「正在找測試者」，作品會掛上「找人試玩」。'],['Find playtesters','Still building? Mark it “Beta” and tick “Feedback and testers welcome”, and it carries a “Testers welcome” label.']],
    [['遊戲仍然是你的','我們只連去你的網址，不會複製、託管或改動你的遊戲。你隨時可以修改或下架。'],['It stays yours','We only link to your address. We do not copy, host or change your game, and you can edit or unlist it at any time.']]],
  stepsTitle:['三步上架','Three steps'],
  steps:[['用電郵註冊帳戶，驗證電郵一次。','Create an account with your email and verify it once.'],['貼上遊戲網址，寫名稱和一句介紹，作品類型選「遊戲」。','Paste your game’s address, add a name and one line about it, and choose “Games” as the type.'],['按「確認並發布」，遊戲即時公開。封面圖可以之後再補。','Press “Publish creation” and it is public at once. You can add a cover image later.']],
  fitsTitle:['什麼遊戲都可以','What fits'],
  fits:[['網頁遊戲：itch.io、GitHub Pages、Vercel、Netlify，或任何打得開的公開網址。','Browser games: itch.io, GitHub Pages, Vercel, Netlify or any public address that opens.'],['手機遊戲：App Store、Google Play 或 TestFlight 連結。','Mobile games: an App Store, Google Play or TestFlight link.'],['用什麼 AI 做都可以：Claude、ChatGPT、Gemini、Cursor……','Any AI tool counts: Claude, ChatGPT, Gemini, Cursor and the rest.'],['不是遊戲？工具、網頁、圖片、影片和 Prompt 也可以分享。','Not a game? Tools, web pages, images, videos and prompts are welcome too.']],
  faqTitle:['常見問題','Questions'],
  faq:[
    [['要付費嗎？','不用。瀏覽和分享都免費。'],['Does it cost anything?','No. Browsing and sharing are free.']],
    [['要上傳遊戲檔案嗎？','不用，只需要一個打得開的網址。Android APK 可以在作品頁另外上傳，需要經過審核。'],['Do I upload my game files?','No. All we need is an address that opens. An Android APK can be added on the work page and is reviewed first.']],
    [['遊戲還沒做完，可以放嗎？','可以。標示「測試版」，並寫清楚目前玩得到什麼。'],['My game is not finished. Can I list it?','Yes. Mark it “Beta” and say what can be played so far.']],
    [['現在有多少玩家？','老實說，網站剛起步，訪客還不多。好處是現在上架的遊戲最當眼。'],['How many players are there?','Honestly, the site is new and visitors are still few. The upside is that games listed now get the most visible spots.']],
    [['有什麼不能放？','侵權、詐騙、惡意程式或違法的內容。詳情見服務條款。'],['What is not allowed?','Anything that infringes rights, scams people, carries malware or breaks the law. The terms of service have the details.']]],
  endTitle:['準備好了？','Ready?'],arcade:['遊戲廳','Arcade'],terms:['服務條款','Terms'],privacy:['隱私政策','Privacy'],contact:['聯絡我們','Contact'],foot:['上架你的遊戲','List your game']};
const path=i=>(i?'/en':'')+'/share/';
// The form link sets the language and starts the form as a game; app.js reads both once.
const form=i=>`/?lang=${i?'en':'zh'}&amp;new=game#upload`;
function page(i,{SITE,V,games}){const url=SITE+path(i),home=i?'/?lang=en':'/',o=1-i,t=k=>esc(S[k][i]);return `<!DOCTYPE html>
<html lang="${S.lang[i]}">
<head>
<meta charset="UTF-8">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#17122e">
<title>${t('title')}</title>
<meta name="description" content="${t('desc')}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="zh-Hant" href="${SITE+path(0)}">
<link rel="alternate" hreflang="en" href="${SITE+path(1)}">
<link rel="alternate" hreflang="x-default" href="${SITE+path(0)}">
<meta property="og:site_name" content="AIMade">
<meta property="og:locale" content="${S.locale[i]}">
<meta property="og:title" content="${t('og')}">
<meta property="og:description" content="${t('desc')}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='26' fill='%230f1222'/><text x='50' y='72' font-size='60' text-anchor='middle' fill='%23ffffff' font-family='Arial,sans-serif' font-weight='bold'>A</text></svg>">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700;900&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/share/share.css?v=${V}">
</head>
<body>
<header class="wrap top"><a class="brand" href="${home}"><span class="mark">A</span>AIMade</a><a class="lang" href="${path(o)}" hreflang="${S.lang[o]}" lang="${S.lang[o]}">${S.other[i]}</a></header>
<main class="wrap">
<section class="hero"><p class="kicker">${t('kicker')}</p><h1>${t('h1')}</h1><p class="lead">${t('lead')}</p><div class="actions"><a class="btn primary" href="${form(i)}">${t('go')}</a><a class="btn" href="${home}">${t('look')}</a></div></section>
<ul class="shots">${games.slice(0,3).map(g=>`<li><img src="/play/${g.slug}/cover.jpg" alt="${esc(g.title[i])}" width="1200" height="630"></li>`).join('')}</ul><p class="note">${t('shots')}</p>
<h2>${t('gainsTitle')}</h2><ul class="gains">${S.gains.map(g=>`<li><strong>${esc(g[i][0])}</strong><span>${esc(g[i][1])}</span></li>`).join('')}</ul>
<h2>${t('stepsTitle')}</h2><ol class="steps">${S.steps.map(s=>`<li>${esc(s[i])}</li>`).join('')}</ol>
<h2>${t('fitsTitle')}</h2><ul class="fits">${S.fits.map(s=>`<li>${esc(s[i])}</li>`).join('')}</ul>
<h2>${t('faqTitle')}</h2>${S.faq.map(q=>`<details><summary>${esc(q[i][0])}</summary><p>${esc(q[i][1])}</p></details>`).join('')}
<section class="end"><h2>${t('endTitle')}</h2><div class="actions"><a class="btn primary" href="${form(i)}">${t('go')}</a></div></section>
</main>
<footer class="wrap"><a href="${home}">${t('arcade')}</a><a href="/terms.html">${t('terms')}</a><a href="/privacy.html">${t('privacy')}</a><a href="mailto:hello@aimade.world">${t('contact')}</a></footer>
</body></html>
`}
module.exports={page,path,words:S};
