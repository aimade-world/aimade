'use strict';
const fs=require('node:fs'),path=require('node:path');
const data=JSON.parse(fs.readFileSync(path.join(__dirname,'../play/manlei/runs.json'),'utf8'));
const where=i=>i?'/en/play/':'/play/';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// The three highest different scores recorded for a game: the targets a visitor is invited to beat.
const rank=g=>[...new Set(data[g.slug]||[])].sort((a,b)=>b-a).slice(0,3).map(s=>({s}));
function stats(g,i){
 const a=rank(g);if(!a.length)return '';
 const u=where(i)+g.slug+'/';
 return '<section class="trials"><h3>'+(i?'Scores to beat':'萬利遊戲 · 挑戰分數')+'</h3>'+
 '<ol>'+a.map((x,k)=>'<li><a href="'+u+'?c='+x.s+'"><b>'+String(k+1).padStart(2,'0')+'</b> '+(i?'Beat':'挑戰')+' <strong>'+x.s+' '+esc(g.unit[i])+' ↗</strong></a></li>').join('')+'</ol>'+
 '<p>'+(i?'Pick a score and try to beat it.':'撳分數接受挑戰。')+'</p></section>';
}
function patch(page,g,i,V){
 const u=where(i)+'manlei/';
 return page.replace(/^<link [^\n]*fonts\.(?:googleapis|gstatic)\.com[^\n]*\n/gm,'')
 .replace(" https://fonts.googleapis.com; font-src https://fonts.gstatic.com;","; font-src 'self';")
 .replace('<script defer src="/play/engine.js','<script defer src="/play/manlei/locale.js?v='+V+'"></script>\n<script defer src="/play/engine.js')
 .replace('</head>','<link rel="stylesheet" href="/play/manlei/wan.css?v='+V+'">\n</head>')
 .replace('<div id="board" hidden></div>', '<a class="ml-back" href="'+u+'">← '+(i?'More by 萬利遊戲':'萬利遊戲 · 揀其他遊戲')+'</a>'+stats(g,i)+'<div id="board" hidden></div>')
 .replace(/<img [^>]*loading="lazy"[^>]*>/g,'')
 .replace('<a href="/"><svg','<a href="'+u+'"><svg');
}
function gallery(games,i,V){
 const list=games.filter(g=>g.by==='萬利遊戲'),base=where(i),self=base+'manlei/',other=where(1-i)+'manlei/',site='https://aimade.world';
 const title=i?'萬利遊戲 · Hong Kong Arcade':'萬利遊戲 · 香港十連玩';
 const desc=i?'Pick a game from Hong Kong, beat the score and send the link to a friend.':'斬燒味、影維港、冰室滑杯。十款香港小遊戲，玩完直接傳分數畀朋友挑戰。';
 const card=(g,k)=>{
   const name=esc(g.title[i]),u=base+g.slug+'/',a=rank(g),top=a[0]?.s;
   return '<article><a class="tile" href="'+u+'"><img width="1200" height="630" src="/play/'+g.slug+'/cover.jpg?v='+V+'" alt="" '+(k>5?'loading="lazy"':'')+'><div class="tileline"><h2>'+name+'</h2><span>'+esc(g.tag[i])+'</span></div><p>'+esc(g.line[i])+'</p></a>'+
    (top?'<a class="beat" href="'+u+'?c='+top+'"><span>'+(i?'Target':'目標分數')+'</span><b>'+(i?'Beat ':'挑戰 ')+top+' '+esc(g.unit[i])+' ↗</b></a>':'')+'</article>';
 };
 return `<!doctype html>
<html lang="${i?'en':'zh-Hant'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#14122e">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'">
<title>${title} · AIMade</title>
<meta name="author" content="萬利遊戲">
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:type" content="website">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${site}/play/shutter/cover.jpg">
<meta property="og:url" content="${site+self}">
<link rel="canonical" href="${site+self}">
<link rel="alternate" hreflang="zh-Hant" href="${site}/play/manlei/">
<link rel="alternate" hreflang="en" href="${site}/en/play/manlei/">
<link rel="stylesheet" href="/play/manlei/wan.css?v=${V}">
</head>
<body class="manlei"><main>
<nav><a href="/">← AIMade</a><a href="${other}">${i?'中文':'English'} ⇄</a></nav>
<header><div class="awning"></div><div class="shop">
<div class="caption"><span>香 港</span><b>MAN LEI &nbsp; ★ &nbsp; ARCADE</b><span>遊 戲</span></div>
<h1><span>萬利</span>遊戲</h1>
<p>${i?'Ten Hong Kong games. Send your best score to a friend.':'一齊玩返鋪，睇吓邊個勁啲！'}</p></div></header>
<div class="division"><h2>${i?'Pick a game':'揀隻玩吓'}</h2><span>${i?'10 games · No login':'10 款遊戲 · 免登入'}</span></div>
<div class="tiles">${list.map(card).join('\n')}</div>
<footer>${desc}<br><a href="/">AIMade ↗</a></footer>
</main></body></html>
`;
}
module.exports={gallery,patch};
