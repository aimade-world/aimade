// Writes every game page in both languages (play/<slug>/ and en/play/<slug>/), the creators' page (share/ and
// en/share/, from tools/share-page.cjs), the links in the footer of index.html and the addresses in sitemap.xml.
// Run after editing the list: node tools/build-play.cjs   (add --check to verify without writing)
// V is the cache version of the game files; DAY is the date search engines are told the pages last changed.
const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..'),games=require('../play/games.js'),share=require('./share-page.cjs'),V='20261229ml1',DAY='2026-12-29',SITE='https://aimade.world';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const base=i=>(i?'/en':'')+'/play/',addr=(g,i)=>`${SITE}${base(i)}${g.slug}/`;
const W={lang:['zh-Hant','en'],locale:['zh_HK','en_US'],title:['｜免費網頁小遊戲 · AIMade',' – Free Browser Game, No Download · AIMade'],free:['免下載、免登入，手機和電腦都能玩。',' No download, no account. Plays on phones and computers.'],
  og:['｜打開就玩',' – Play instantly'],home:['更多遊戲','More games'],score:['分數','Score'],mute:['靜音','Mute'],noscript:['這個遊戲需要 JavaScript。','This game needs JavaScript.'],how:['玩法','How to play'],tips:['小貼士','Tips'],
  freeTitle:['免費、免下載','Free, nothing to install'],
  about:[(t,by)=>`《${t}》由${by}用 AI 製作，在 AIMade 上架，是免費網頁小遊戲：不用下載、不用登入，用手機或電腦的瀏覽器打開就能玩。打個暱稱就可以登上每週排行榜，榜單逢星期一重新開始。`,(t,by)=>`${t} is a free browser game made with AI by ${by} and listed on AIMade. There is nothing to download and no account to create: open it on a phone or a computer and play. Add a nickname to join the weekly leaderboard, which starts again every Monday.`],
  byNote:['用 AI 製作 · 在 AIMade 上架','Made with AI · Listed on AIMade'],
  made:[by=>`${by} 用 AI 製作，在 AIMade 上架。你選擇上榜，成績才會送出。`,by=>`Made with AI by ${by} and listed on AIMade. Your score is sent only if you join the board.`],other:['English','中文']};
// The maker's badge: first letter of the name on a colour picked from the name, the same rule as assets/arcade.js.
const tint=name=>[...String(name)].reduce((n,ch)=>(n*31+ch.codePointAt(0))%997,7)%6,badge=name=>`<span class="avatar av${tint(name)}" aria-hidden="true">${esc([...name.trim()][0])}</span>`;
const manlei=require('./manlei.cjs');
const clubPage=require('./club-page.cjs');
const clubIndex=require('./club-index.cjs');
const page=(g,i)=>{const url=addr(g,i),title=esc(g.title[i]),line=esc(g.line[i]),o=1-i;const normal=`<!DOCTYPE html>
<html lang="${W.lang[i]}">
<head>
<meta charset="UTF-8">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src https://ulntmokjyvbxmkdejagt.supabase.co; object-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#0e0a20">
<title>${title}${W.title[i]}</title>
<meta name="description" content="${line}${W.free[i]}">
<meta name="author" content="${esc(g.by)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="zh-Hant" href="${addr(g,0)}">
<link rel="alternate" hreflang="en" href="${addr(g,1)}">
<link rel="alternate" hreflang="x-default" href="${addr(g,0)}">
<meta property="og:site_name" content="AIMade">
<meta property="og:locale" content="${W.locale[i]}">
<meta property="og:title" content="${title}${W.og[i]}">
<meta property="og:description" content="${line}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/play/${g.slug}/cover.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='26' fill='%230f1222'/><text x='50' y='72' font-size='60' text-anchor='middle' fill='%23ffffff' font-family='Arial,sans-serif' font-weight='bold'>A</text></svg>">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700;900&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/play/play.css?v=${V}">
<script defer src="/play/games.js?v=${V}"></script>
<script defer src="/play/board.js?v=${V}"></script>
<script defer src="/play/engine.js?v=${V}"></script>
<script defer src="/play/${g.slug}/game.js?v=${V}"></script>
</head>
<body data-game="${g.slug}" style="--c:${g.color}">
<header class="bar"><div class="side"><a href="/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>${W.home[i]}</span></a></div><output id="score" aria-label="${W.score[i]}">0</output><div class="side"><button type="button" id="mute" aria-pressed="false" aria-label="${W.mute[i]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path class="wave" d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/><path class="cross" d="M17 10l4 4M21 10l-4 4"/></svg></button></div></header>
<main>
<div id="stage"><canvas id="game" tabindex="0" role="img" aria-label="${title}"></canvas><div id="panel"><div class="card"><h2>${title}</h2><noscript><p>${W.noscript[i]}</p></noscript></div></div></div>
<section class="about"><div id="board" hidden></div><h1>${title}</h1><p class="by">${badge(g.by)}<strong>${esc(g.by)}</strong><span>${W.byNote[i]}</span></p><p>${line}</p><h2>${W.how[i]}</h2><p>${esc(g.how[i])}</p><h2>${W.tips[i]}</h2><ul class="tips">${g.tips.map(t=>`<li>${esc(t[i])}</li>`).join('')}</ul><h2>${W.freeTitle[i]}</h2><p>${esc(W.about[i](g.title[i],g.by))}</p><h2>${W.home[i]}</h2><ul class="more">${games.filter(x=>x!==g).map(x=>`<li><a href="${base(i)}${x.slug}/"><img src="/play/${x.slug}/cover.jpg" alt="" width="1200" height="630" loading="lazy"><span>${esc(x.title[i])}</span></a></li>`).join('')}</ul><p class="made">${esc(W.made[i](g.by))} <a id="langLink" href="${base(o)}${g.slug}/" hreflang="${W.lang[o]}" lang="${W.lang[o]}">${W.other[i]}</a></p></section>
</main>
</body></html>
`;return g.by==='萬利遊戲'?manlei.patch(normal.replaceAll('?v='+V,'?v='+V+'b'),g,i,V+'b'):g.club?clubPage(normal,g,i,V):normal};
const text=file=>fs.readFileSync(path.join(root,file),'utf8').replace(/\r\n/g,'\n');
const entry=(g,i)=>`<url>\n<loc>${addr(g,i)}</loc>\n<lastmod>${DAY}</lastmod>\n<changefreq>monthly</changefreq>\n<priority>${i?'0.7':'0.8'}</priority>\n</url>\n`;
const map=text('sitemap.xml').replace(/<url>\n<loc>https:\/\/aimade\.world\/(?:en\/)?(?:play|share)\/[\s\S]*?<\/url>\n/g,'').replace('</urlset>',[0,1].map(i=>`<url>\n<loc>${SITE}${share.path(i)}</loc>\n<lastmod>${DAY}</lastmod>\n<changefreq>monthly</changefreq>\n<priority>${i?'0.8':'0.9'}</priority>\n</url>\n`).join('')+[0,1].map(i=>entry({slug:'manlei'},i)+entry({slug:'club'},i)+games.map(g=>entry(g,i)).join('')).join('')+'</urlset>');
// Plain links in the page source, so a crawler that runs no script still finds every game.
const foot=`<!--games:start--><div class="wrap footer-games" role="navigation" aria-label="遊戲 / Games">${games.map(g=>`<a href="/play/${g.slug}/" data-game="${g.slug}">${esc(g.title[0])}</a>`).join('')}<a href="/share/" data-share>${esc(share.words.foot[0])}</a></div><!--games:end-->`,MARK=/<!--games:start-->[\s\S]*?<!--games:end-->/,home=text('index.html');
if(!MARK.test(home))throw Error('index.html has no <!--games:start--> … <!--games:end--> block');
const files=[...[0,1].map(i=>[base(i).slice(1)+"manlei/index.html",manlei.gallery(games,i,V)]),...[0,1].map(i=>[base(i).slice(1)+"club/index.html",clubIndex(games,i,V)]),...[0,1].flatMap(i=>games.map(g=>[`${base(i).slice(1)}${g.slug}/index.html`,page(g,i)])),...[0,1].map(i=>[`${share.path(i).slice(1)}index.html`,share.page(i,{SITE,V,games})]),['sitemap.xml',map],['index.html',home.replace(MARK,()=>foot)]],check=process.argv.includes('--check');let stale=0;
for(const [file,body] of files){const full=path.join(root,file),now=fs.existsSync(full)?text(file):'';if(now===body)continue;if(check){stale++;console.error('stale',file)}else{fs.mkdirSync(path.dirname(full),{recursive:true});fs.writeFileSync(full,body);console.log('wrote',file)}}
if(stale)process.exitCode=1;
