'use strict';
// Home page wall for AIMade's own games. The list lives in play/games.js; app.js decides when it shows.
window.AIMadeArcade=(()=>{
  const words={title:['打開就玩。','Open and play.'],sub:['AIMade 用 AI 做的小遊戲。免下載、免登入，手機也可以。','Little games AIMade built with AI. No download, no account, fine on a phone.'],random:['隨機玩一款','Surprise me'],play:['開始玩','Play'],best:['最佳','Best']};
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const games=()=>(Array.isArray(window.AIMadeGames)?window.AIMadeGames:[]).filter(g=>/^[a-z0-9-]+$/.test(g?.slug||''));
  const best=slug=>{try{return Math.max(0,Number(JSON.parse(localStorage.getItem('aimade_best_v1:'+slug)))||0)}catch{return 0}};
  function html(i){
    const list=games();if(!list.length)return '';const t=k=>esc(words[k][i]);
    return `<div class="arcade-head"><div><h1>${t('title')}</h1><p>${t('sub')}</p></div><button class="btn" type="button" data-arcade="random">${t('random')}</button></div><div class="wall">${list.map((g,n)=>{const b=best(g.slug);return `<a class="play-card" href="/play/${g.slug}/"><img src="/play/${g.slug}/cover.jpg" alt="" width="1200" height="630"${n>2?' loading="lazy"':''}><span class="play-body"><strong>${esc(g.title[i])}</strong><span class="play-line">${esc(g.line[i])}</span><span class="play-meta"><span>${esc(g.tag[i])}</span>${b?`<span>${t('best')} ${b}</span>`:''}</span>${n?'':`<span class="btn primary play-go">${t('play')}</span>`}</span></a>`}).join('')}</div>`;
  }
  function render(show,lang){const box=document.getElementById('arcade');if(!box)return;const out=show?html(lang==='en'?1:0):'';box.hidden=!out;if(box.innerHTML!==out)box.innerHTML=out}
  document.addEventListener('click',e=>{if(!e.target.closest?.('[data-arcade=random]'))return;const list=games();if(list.length)location.href='/play/'+list[Math.floor(Math.random()*list.length)].slug+'/'});
  return {render,html};
})();
