'use strict';
// Home page for the games that run on AIMade: the night street, live numbers, games wall and weekly leaders.
// The list lives in play/games.js; app.js decides when this shows.
window.AIMadeArcade=(()=>{
  const words={title:['打開就玩。','Open and play.'],sub:['免下載、免登入。街上的電車、魚蛋檔、招牌和路人，點一下都是一款遊戲。','No download, no account. The tram, the stall, the sign and the man on the street are all games. Tap one.'],random:['隨機玩一款','Surprise me'],see:['看全部遊戲','See all games'],
    games:['全部遊戲','All games'],best:['你的最佳','Your best'],ranks:['本週榜首','This week’s leaders'],ranksSub:['每週一重新開始，打個暱稱就能上榜。','Resets every Monday. A nickname is all you need.'],open:['第一名等你','First place is open'],
    online:['人在線','online now'],today:['今日到訪','visitors today'],visitors:['累計到訪','visits so far'],all:['款遊戲','games'],times:['{n} 次遊玩','{n} plays'],here:['{n} 人在玩','{n} playing'],
    maker:['用 AI 做了遊戲？放上來讓人玩 →','Made a game with AI? List it here →'],add:['你的遊戲放這裡','Your game goes here'],addLine:['用 AI 做了遊戲？貼上連結就能上架，免費。','Made a game with AI? Paste its link to list it. Free.'],addTag:['上架遊戲','List a game'],foot:['上架你的遊戲','List your game']};
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const games=()=>(Array.isArray(window.AIMadeGames)?window.AIMadeGames:[]).filter(g=>/^[a-z0-9-]+$/.test(g?.slug||''));
  const best=slug=>{try{return Math.max(0,Number(JSON.parse(localStorage.getItem('aimade_best_v1:'+slug)))||0)}catch{return 0}};
  const number=n=>Math.max(0,Math.floor(Number(n)||0)),fmt=n=>number(n).toLocaleString('en'),at=i=>(i?'/en':'')+'/play/',pitch=i=>(i?'/en':'')+'/share/';
  let shared=[],totals=null,asked=0,last=[false,'zh'],shell='';

  // The street. Each character is a link to its game; motion is CSS only and stops for reduced motion.
  function scene(i){
    const R=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:''} fill="${f}"/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,N=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
    const link=(slug,body)=>{const g=games().find(x=>x.slug===slug);return g?`<a href="${at(i)}${slug}/" aria-label="${esc(g.title[i])}">${body}</a>`:body};
    const block=(x,w,h,f,lit)=>R(x,520-h,w,h,0,f)+N(Math.floor(h/46),r=>N(Math.floor((w-14)/30),c=>(r*7+c*5+x)%4===lit?R(x+12+c*30,534-h+r*46,15,22,2,'#ffcf6b'):R(x+12+c*30,534-h+r*46,15,22,2,'#ffffff0d')));
    const neon=(x,y,s,c,cls,size=58)=>`<g class="neon ${cls}" stroke-linejoin="round" font-size="${size}" font-weight="900" text-anchor="middle">${[...s].map((ch,k)=>`<text x="${x}" y="${y+k*(size+8)}" fill="${c}" stroke="${c}" stroke-width="12" opacity=".22">${ch}</text><text x="${x}" y="${y+k*(size+8)}" fill="${c}">${ch}</text>`).join('')}</g>`;
    const lantern=(x,d)=>`<g class="sway" style="transform-origin:${x}px 330px;animation-delay:${d}s"><path d="M${x} 330v14" stroke="#5b1410" stroke-width="3"/><ellipse cx="${x}" cy="364" rx="17" ry="21" fill="#ff4a2e"/><ellipse cx="${x}" cy="364" rx="8" ry="21" fill="#ff8a5c"/>${R(x-8,341,16,5,2,'#ffd23f')}${R(x-8,382,16,5,2,'#ffd23f')}</g>`;
    const tram=(()=>{const win=(x,y,k)=>R(x,y,44,42,6,'#ffe7a6')+(k%3===1?C(x+22,y+24,9,'#3a2a52')+R(x+10,y+32,24,10,5,'#3a2a52'):'');return `<g class="tram"><path d="M176 0l34-30h64" fill="none" stroke="#0e0a20" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${R(0,0,400,104,20,'#0f7a5c')}${R(0,104,400,116,14,'#0b5c45')}${R(8,98,384,9,0,'#fff3d6')}${N(7,k=>win(18+k*54,24,k))}${R(18,128,48,78,6,'#ffe7a6')}${N(4,k=>win(84+k*54,128,k+1))}${R(334,128,48,78,6,'#ffe7a6')}${R(120,70,160,24,5,'#0e0a20')}<text x="200" y="89" text-anchor="middle" font-size="19" font-weight="900" fill="#ffd23f">AIMade</text>${R(0,212,400,14,4,'#083f30')}${C(80,228,20,'#0e0a20')}${C(80,228,7,'#8f86b5')}${C(320,228,20,'#0e0a20')}${C(320,228,7,'#8f86b5')}${C(392,192,9,'#fff6cf')}</g>`})();
    return `<svg class="scene" viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
${C(820,120,62,'#fff0c4')}${C(796,104,10,'#eadba6')}${C(842,138,14,'#eadba6')}${N(40,k=>C(Math.floor(Math.abs(Math.sin(k*12.9898)*43758.5453)%1*1600),Math.floor(Math.abs(Math.sin(k*78.233)*12543.123)%1*255)+8,k%5?1.6:2.6,k%4?'#ffffff70':'#ffffffc0'))}
<g opacity=".55">${N(18,k=>R(k*92-20,520-(120+(k*67)%170),78,300,0,'#2a2054'))}</g>
${block(-10,150,150,'#241b4a',1)}${block(150,120,210,'#2b2158',2)}${block(286,170,130,'#241b4a',3)}${block(470,130,190,'#2b2158',0)}${block(612,216,230,'#241b4a',1)}
${R(1060,40,250,480,0,'#5a2b52')}${N(3,r=>N(3,c=>R(1084+c*76,150+r*112,50,72,4,'#f3d9b8')+R(1089+c*76,155+r*112,40,62,2,(r+c)%3?'#33506e':'#ffd88a')+R(1107+c*76,155+r*112,4,62,0,'#f3d9b8')))}${N(3,c=>R(1080+c*76,84,58,42,5,'#dfe5ee')+C(1101+c*76,105,14,'#aab4c6')+R(1120+c*76,95,13,3,0,'#aab4c6')+R(1120+c*76,103,13,3,0,'#aab4c6')+R(1120+c*76,111,13,3,0,'#aab4c6'))}
${R(1330,90,290,430,0,'#1d1740')}${N(4,r=>N(3,c=>R(1470+c*46,120+r*92,28,48,3,(r*2+c)%3?'#ffffff12':'#ffcf6b')))}
${link('neon',`${R(1352,104,98,300,16,'#0e0a20')}<rect x="1352" y="104" width="98" height="300" rx="16" fill="none" stroke="#38e1ff" stroke-width="5"/>${neon(1401,166,i?'NEON':'霓虹接線','#ff5fb0','',i?58:58)}`)}
<path d="M716 262v30M796 262v30" stroke="#0e0a20" stroke-width="6"/><g class="neon flicker">${R(690,206,132,60,12,'#0e0a20')}<rect x="690" y="206" width="132" height="60" rx="12" fill="none" stroke="#ffd23f" stroke-width="4"/><text x="756" y="248" text-anchor="middle" font-size="34" font-weight="900" fill="#ffd23f">${i?'PLAY':'遊戲廳'}</text></g>
${R(-10,512,1620,14,0,'#6a5f96')}${R(-10,526,1620,100,0,'#2f2753')}${R(-10,534,1620,4,0,'#8f86b5')}
<path d="M0 252H1600" stroke="#0e0a20" stroke-width="2"/>${link('tram',`<g transform="translate(0 288)">${tram}</g>`)}
${R(-10,552,1620,70,0,'#453b70')}${N(20,k=>R(k*84-10,552,2,70,0,'#382f60'))}${R(-10,550,1620,6,0,'#8176ad')}
${link('fishball',`${R(800,440,250,130,6,'#8a3d1e')}${R(800,430,250,18,4,'#c46a35')}${R(812,330,8,110,0,'#5b1410')}${R(1030,330,8,110,0,'#5b1410')}${N(6,k=>`<path d="M${790+k*45} 290h45v34a22.5 22.5 0 0 1-45 0Z" fill="${k%2?'#fff3e0':'#e2371f'}"/>`)}${lantern(838,0)}${lantern(1012,-1.2)}${R(864,374,122,56,10,'#ffcf9c')}${C(925,372,30,'#ffd2ad')}<path d="M893 366a32 32 0 0 1 64 0Z" fill="#fff"/>${C(915,376,3.4,'#1c1a26')}${C(935,376,3.4,'#1c1a26')}<path d="M917 386q8 7 16 0" stroke="#1c1a26" stroke-width="3" fill="none" stroke-linecap="round"/>${N(3,k=>`<g transform="translate(${838+k*28} 414) rotate(${k*8-8})">${R(-1.5,-30,3,54,1,'#f3dcaa')}${C(0,-20,9,'#ffc758')}${C(0,-3,9,'#ff7a52')}${C(0,13,9,'#ffc758')}</g>`)}${N(3,k=>`<path class="steam" style="animation-delay:${-k*.8}s" d="M${968+k*18} 420q9-12 0-24t0-24" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".35"/>`)}<text x="925" y="522" text-anchor="middle" font-size="${i?34:46}" font-weight="900" fill="#ffd23f">${i?'FISHBALLS':'魚蛋'}</text>`)}
${link('drip',`${N(3,k=>`<path class="drop" style="animation-delay:${-k*.7}s" d="M${1120+k*66} 128c3 8 8 13 8 19a8 8 0 0 1-16 0c0-6 5-11 8-19Z" fill="#6fd0ff"/>`)}<g class="walk"><path d="M1178 548l-8 32M1196 548l10 32" stroke="#26304f" stroke-width="16" stroke-linecap="round"/>${R(1160,484,54,70,18,'#fff')}<path d="M1182 485h10l3 34-8 11-8-11Z" fill="#e2371f"/><path d="M1166 498l-26-34M1208 498l26-36" stroke="#ffd2ad" stroke-width="13" stroke-linecap="round"/>${C(1187,452,34,'#ffd2ad')}<path d="M1152 448a35 35 0 0 1 70 0q-16-10-35-3-18-7-35 3Z" fill="#1c1a26"/>${C(1177,456,4,'#1c1a26')}${C(1199,456,4,'#1c1a26')}<ellipse cx="1188" cy="471" rx="6" ry="8" fill="#a3281c"/></g>`)}
</svg>`;
  }
  const stat=(key,n,i)=>`<div${key==='online'?' class="live"':''}><b>${fmt(n)}</b><span>${esc(words[key][i])}</span></div>`;
  // The number of games is always there. The rest are real counts from the backend only: one that is missing or zero
  // is left out, and the two visit counts also wait until they reach FROM, so a young site is not summed up by a small number.
  const FROM={today:100,visitors:1000};
  const stats=i=>stat('all',games().length+shared.length,i)+['online','today','visitors'].filter(k=>number(totals?.[k])>=(FROM[k]||1)).map(k=>stat(k,totals[k],i)).join('');
  // Every card names its maker under the title, whether the game runs here or on a creator's own site.
  // The badge colour comes from the name, so one maker keeps one colour across the wall.
  const tint=name=>[...String(name??'')].reduce((n,ch)=>(n*31+ch.codePointAt(0))%997,7)%6;
  const by=name=>`<span class="play-by"><span class="avatar av${tint(name)}" aria-hidden="true">${esc([...String(name??'').trim()][0]||'A')}</span><span>${esc(name)}</span></span>`;
  const own=i=>games().map((g,n)=>{const b=best(g.slug),live=totals?.games?.[g.slug]||{},p=number(live.plays),on=number(live.online);return `<a class="play-card" href="${at(i)}${g.slug}/"><span class="play-cover"><img src="/play/${g.slug}/cover.jpg" alt="" width="1200" height="630"${n>2?' loading="lazy"':''}>${on?`<span class="on">${esc(words.here[i]).replace('{n}',fmt(on))}</span>`:''}</span><strong>${esc(g.title[i])}</strong>${by(g.by||'AIMade')}<span class="play-line">${esc(g.line[i])}</span><span class="play-meta"><span>${esc(g.tag[i])}</span>${p?`<span>${esc(words.times[i]).replace('{n}',fmt(p))}</span>`:''}${b?`<span>${esc(words.best[i])} ${fmt(b)}</span>`:''}</span></a>`});
  // Creators' games take turns with the ones that run here, so neither group is buried under the other.
  // The last tile invites creators; it is not a game, so the count and the random pick leave it out.
  const add=i=>`<a class="play-card add-game" href="${pitch(i)}"><span class="play-cover"><span class="plus" aria-hidden="true">＋</span></span><strong>${esc(words.add[i])}</strong><span class="play-line">${esc(words.addLine[i])}</span><span class="play-meta"><span>${esc(words.addTag[i])}</span></span></a>`;
  function wall(i){const a=own(i),b=shared.map(x=>x.html),out=[];for(let n=0;n<Math.max(a.length,b.length);n++)out.push(a[n]||'',b[n]||'');return out.join('')+add(i)}
  const count=i=>i?`${games().length+shared.length} games`:`${games().length+shared.length} 款`;
  // Games with a leader this week come first. Open ones only top the list up to six rows.
  const ranks=i=>{const all=games(),led=all.filter(g=>totals?.tops?.[g.slug]);return [...led,...all.filter(g=>!led.includes(g))].slice(0,Math.max(6,led.length)).map(g=>{const t=totals?.tops?.[g.slug];return `<li><a href="${at(i)}${g.slug}/"><img src="/play/${g.slug}/cover.jpg" alt="" width="1200" height="630" loading="lazy"><span><strong>${t?esc(t.name):esc(words.open[i])}</strong><small>${esc(g.title[i])}</small></span>${t?`<b>${fmt(t.score)}</b>`:''}</a></li>`}).join('')};
  function html(i){
    if(!games().length)return '';const t=k=>esc(words[k][i]);
    return `<section class="street">${scene(i)}<div class="street-copy"><h1>${t('title')}</h1><p>${t('sub')}</p><div class="actions"><button class="btn primary big" type="button" data-arcade="random">${t('random')}</button><button class="btn big" type="button" data-arcade="games">${t('see')}</button></div><a class="maker" href="${pitch(i)}">${t('maker')}</a></div></section><div class="stats" id="arcadeStats">${stats(i)}</div><section id="games"><h2>${t('games')} <small id="arcadeCount">${count(i)}</small></h2><a class="ml-set" href="${at(i)}manlei/"><span>萬利遊戲</span> ${i?"10 Hong Kong games":"香港十連玩"} ↗</a><div class="wall" id="arcadeWall">${wall(i)}</div></section><section id="ranks" class="ranks"><h2>${t('ranks')}</h2><p>${t('ranksSub')}</p><ol id="arcadeRanks">${ranks(i)}</ol></section>`;
  }
  // Fresh numbers replace only their own parts, so the street keeps moving.
  function paint(i){for(const [id,part] of [['arcadeStats',stats],['arcadeCount',count],['arcadeWall',wall],['arcadeRanks',ranks]]){const el=document.getElementById(id),out=part(i);if(el&&el.innerHTML!==out)el.innerHTML=out}}
  async function refresh(force){if(!window.AIMadeBoard||!force&&Date.now()-asked<55000)return;asked=Date.now();const d=await window.AIMadeBoard.totals();if(d&&typeof d==='object'){totals=d;if(last[0])paint(last[1]==='en'?1:0)}}
  // The footer's game links are plain HTML for crawlers; here they follow the chosen language.
  const foot=i=>(document.querySelectorAll?.('.footer-games a[data-game]')||[]).forEach(a=>{const g=games().find(x=>x.slug===a.dataset.game);if(g){a.textContent=g.title[i];a.href=at(i)+g.slug+'/'}});
  const footShare=i=>(document.querySelectorAll?.('.footer-games a[data-share]')||[]).forEach(a=>{a.textContent=words.foot[i];a.href=pitch(i)});
  function render(show,lang){last=[show,lang];foot(lang==='en'?1:0);footShare(lang==='en'?1:0);const box=document.getElementById('arcade');if(!box)return;const i=lang==='en'?1:0,key=show?String(i):'';if(show)refresh();if(shell!==key){shell=key;box.innerHTML=show?html(i):''}else if(show)paint(i);box.hidden=!show||!games().length}
  document.addEventListener('click',e=>{const b=e.target.closest?.('[data-arcade]');if(!b)return;if(b.dataset.arcade==='games'){document.getElementById('games')?.scrollIntoView({block:'start',behavior:'smooth'});return}const list=[...games().map(g=>at(last[1]==='en'?1:0)+g.slug+'/'),...shared.map(x=>'#work/'+x.id)];if(list.length)location.href=list[Math.floor(Math.random()*list.length)]});
  // A creator's cover that fails to load leaves the type colour and icon.
  document.addEventListener('error',e=>{if(e.target.matches?.('.play-card .cover img'))e.target.remove()},true);
  // app.js supplies public works of the game type as {id, html}, already escaped.
  function share(list){shared=(Array.isArray(list)?list:[]).filter(x=>/^[0-9a-f-]{36}$/i.test(x?.id||''));if(last[0])paint(last[1]==='en'?1:0)}
  const page=()=>/^#work\//.test(location.hash||'')||/[?&]w=/.test(location.search||'')?'work':'home';
  window.AIMadeBoard?.visit(page());window.AIMadeBoard?.stay?.(page,()=>{if(last[0])refresh(true)});
  return {render,html,share,tint};
})();
