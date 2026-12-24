// Writes play/<slug>/index.html for every entry in play/games.js, plus the game addresses in sitemap.xml.
// Run after editing the list: node tools/build-play.cjs   (add --check to verify without writing)
const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..'),games=require('../play/games.js'),V='20261225a';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const page=g=>{const url=`https://aimade.world/play/${g.slug}/`,title=esc(g.title[0]),line=esc(g.line[0]);return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src https://ulntmokjyvbxmkdejagt.supabase.co; object-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#0e0a20">
<title>${title}｜免費網頁小遊戲 · AIMade</title>
<meta name="description" content="${line}免下載、免登入，手機和電腦都能玩。">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${title}｜打開就玩">
<meta property="og:description" content="${line}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}cover.jpg">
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
<header class="bar"><div class="side"><a href="/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span id="homeLabel">更多遊戲</span></a></div><output id="score" aria-label="分數 / Score">0</output><div class="side"><button type="button" id="mute" aria-pressed="false" aria-label="靜音"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path class="wave" d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/><path class="cross" d="M17 10l4 4M21 10l-4 4"/></svg></button></div></header>
<main>
<div id="stage"><canvas id="game" tabindex="0" role="img" aria-label="${title}"></canvas><div id="panel"><div class="card"><h2>${title}</h2><noscript><p>這個遊戲需要 JavaScript。</p></noscript></div></div></div>
<section class="about"><div id="board" hidden></div><h1 id="aboutTitle">${title}</h1><p id="aboutLine">${line}</p><h2 id="howLabel">玩法</h2><p id="aboutHow">${esc(g.how[0])}</p><h2 id="moreLabel">更多遊戲</h2><ul class="more">${games.filter(x=>x!==g).map(x=>`<li><a href="/play/${x.slug}/"><img src="/play/${x.slug}/cover.jpg" alt="" width="1200" height="630" loading="lazy"><span data-more="${x.slug}">${esc(x.title[0])}</span></a></li>`).join('')}</ul><p class="made" id="madeNote">AIMade 用 AI 製作。你選擇上榜，成績才會送出。</p></section>
</main>
</body></html>
`};
const map=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').replace(/\r\n/g,'\n').replace(/<url>\n<loc>https:\/\/aimade\.world\/play\/[\s\S]*?<\/url>\n/g,'').replace('</urlset>',games.map(g=>`<url>\n<loc>https://aimade.world/play/${g.slug}/</loc>\n<changefreq>monthly</changefreq>\n<priority>0.8</priority>\n</url>\n`).join('')+'</urlset>');
const files=[...games.map(g=>[`play/${g.slug}/index.html`,page(g)]),['sitemap.xml',map]],check=process.argv.includes('--check');let stale=0;
for(const [file,text] of files){const full=path.join(root,file),now=fs.existsSync(full)?fs.readFileSync(full,'utf8').replace(/\r\n/g,'\n'):'';if(now===text)continue;if(check){stale++;console.error('stale',file)}else{fs.writeFileSync(full,text);console.log('wrote',file)}}
if(stale)process.exitCode=1;
