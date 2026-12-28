'use strict';
const fs=require('node:fs'),path=require('node:path');
const data=JSON.parse(fs.readFileSync(path.join(__dirname,'../play/manlei/runs.json'),'utf8'));
const where=i=>i?'/en/play/':'/play/';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const rank=g=>(data[g.slug]||[]).map((v,j)=>({s:v,r:j+1})).sort((a,b)=>b.s-a.s||a.r-b.r);
function stats(g,i){
 const a=rank(g);if(!a.length)return '';
 const u=where(i)+g.slug+'/';
 return '<section class="trials"><h3>'+(i?'AI playtest rankings':'萬利遊戲 · AI 試玩榜')+'<span>'+a.length+(i?' rounds':' 局')+'</span></h3>'+
 '<ol>'+a.slice(0,3).map(x=>'<li><a href="'+u+'?c='+x.s+'"><b>'+String(1+a.findIndex(entry=>entry.s===x.s)).padStart(2,'0')+'</b> '+(i?'Round '+x.r:'第 '+x.r+' 局')+' <strong>'+x.s+' '+esc(g.unit[i])+' ↗</strong></a></li>').join('')+'</ol>'+
 '<p>'+(i?'Ties share a rank. Pick a score to beat. Playtests stay off the player leaderboard.':'撳成績接受挑戰，同分並列。試玩紀錄唔計入玩家榜。')+'</p></section>';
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
 const total=list.reduce((n,g)=>n+rank(g).length,0);
 const card=(g,k)=>{
   const name=esc(g.title[i]),u=base+g.slug+'/',a=rank(g),top=a[0]?.s;
   return '<article><a class="tile" href="'+u+'"><img width="1200" height="630" src="/play/'+g.slug+'/cover.jpg?v='+V+'" alt="" '+(k>5?'loading="lazy"':'')+'><div class="tileline"><h2>'+name+'</h2><span>'+esc(g.tag[i])+'</span></div><p>'+esc(g.line[i])+'</p></a>'+
    (top?'<a class="beat" href="'+u+'?c='+top+'"><span>'+(i?a.length+' AI rounds':'AI 試玩 '+a.length+' 局')+'</span><b>'+(i?'Beat ':'挑戰 ')+top+' '+esc(g.unit[i])+' ↗</b></a>':'')+'</article>';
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
<footer>${total?(i?total+' developer AI playtests. These results are separate from visitor counts and public rankings.':'開發者 AI 合共試玩 '+total+' 局，獨立記錄。玩家遊玩次數同公開排行榜另計。'):desc}<br><a href="/">AIMade ↗</a></footer>
</main></body></html>
`;
}
module.exports={gallery,patch};
