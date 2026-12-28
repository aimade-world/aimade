'use strict';
// Shared shell for the games that run on AIMade: canvas sizing, loop, input, sound, score, best score and sharing.
// A game file calls Play({reset,update,draw,tap,move,key}) and talks back through the object it receives.
(()=>{
const W=400,H=640,$=id=>document.getElementById(id);
const games=window.AIMadeGames,slug=document.body.dataset.game,info=games.find(g=>g.slug===slug);
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
// The page's own language decides the text (play/ is Chinese, en/play/ is English). A saved choice for the
// other language moves to that page's twin; opening an English page first makes English the saved choice.
const en=document.documentElement.lang==='en'?1:0,base=i=>(i?'/en':'')+'/play/',pref=store.get('aimade_lang');
if(pref===(en?'zh':'en')){window.Play=()=>{};location.replace(base(1-en)+slug+'/'+location.search);return}
if(en&&pref!=='en')store.set('aimade_lang','en');
const T=(zh,e)=>en?e:zh,tx=p=>p[en],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// A challenge link carries a friend's score as ?c=. Only a plain number from 1 to 99999 is accepted.
const dare=(()=>{const c=new URLSearchParams(location.search).get('c')||'';return /^[1-9]\d{0,4}$/.test(c)?Number(c):0})();
const BEST='aimade_best_v1:'+slug,readBest=()=>Math.max(0,Number(store.get(BEST))||0);
const canvas=$('game'),g=canvas.getContext('2d'),panel=$('panel');
let bleed=0,round=null,def=null,state='ready',score=0,shake=0,bits=[],notes=[],last=0,muted=store.get('aimade_mute')===true,audio=null,overAt=0,scale=1;

function fit(){
  const box=$('stage').getBoundingClientRect(),s=Math.min(box.width/W,box.height/H),dpr=Math.min(window.devicePixelRatio||1,2.5);
  // Tall phones show up to 100 extra units of scenery above and below the 400 x 640 play area.
  bleed=Math.min(100,Math.max(0,(box.height/s-H)/2));const h=H+bleed*2;
  canvas.style.width=W*s+'px';canvas.style.height=h*s+'px';canvas.width=Math.round(W*s*dpr);canvas.height=Math.round(h*s*dpr);scale=canvas.width/W;
}
function tone(freq,dur=.12,type='triangle',vol=.16,to=0,wait=0){
  if(muted||!audio)return;const t=audio.currentTime+wait,o=audio.createOscillator(),v=audio.createGain();
  o.type=type;o.frequency.setValueAtTime(freq,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);
  v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(v).connect(audio.destination);o.start(t);o.stop(t+dur);
}
function wake(){try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume()}catch{}}
const api={W,H,T,en,calm,g,tone,
  rand:(a,b)=>a+Math.random()*(b-a),pick:a=>a[Math.floor(Math.random()*a.length)],clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
  get score(){return score},add(n){score+=n;$('score').textContent=score},
  good(n=0){tone(520*2**(Math.min(n,12)/12),.13);tone(780*2**(Math.min(n,12)/12),.16,'triangle',.1,0,.05)},bad(){tone(190,.28,'sawtooth',.12,70)},
  shake(n){if(!calm)shake=n},
  burst(x,y,colors,n=14,power=170){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=power*(.3+Math.random()*.7);bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-power*.4,r:2+Math.random()*4,c:colors[i%colors.length],t:.7})}},
  note(text,x,y,color='#fff',size=26){notes.push({text,x,y,color,size,t:.9})},
  box(x,y,w,h,r,fill,stroke,line=2){g.beginPath();g.roundRect(x,y,Math.max(0,w),Math.max(0,h),Math.min(r,Math.max(0,w)/2,Math.max(0,h)/2));if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=line;g.stroke()}},
  dot(x,y,r,fill){g.beginPath();g.arc(x,y,Math.max(0,r),0,6.2832);g.fillStyle=fill;g.fill()},
  text(s,x,y,size,color,align='center',weight=900){g.font=`${weight} ${size}px "Space Grotesk","Noto Sans TC",system-ui,sans-serif`;g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;g.fillText(s,x,y)},
  heart(x,y,s,fill){g.beginPath();g.moveTo(x,y+s*.9);g.bezierCurveTo(x-s*1.6,y-s*.2,x-s*.7,y-s*1.2,x,y-s*.4);g.bezierCurveTo(x+s*.7,y-s*1.2,x+s*1.6,y-s*.2,x,y+s*.9);g.fillStyle=fill;g.fill()},
  hearts(n,max=3,x=28,y=32){for(let i=0;i<max;i++)api.heart(x+i*30,y,11,i<n?'#ff5a5a':'#0000004d')},
  meter(v,color='#ffd23f',y=16){api.box(20,y,W-40,10,5,'#0000004d');api.box(20,y,(W-40)*Math.max(0,Math.min(1,v)),10,5,color)},
  over(){if(state!=='play')return;state='over';overAt=performance.now();api.bad();api.shake(9);try{navigator.vibrate?.(60)}catch{}setTimeout(showOver,750)}
};
function start(){wake();round=api_.start(slug);score=0;bits=[];notes=[];shake=0;$('score').textContent=0;def.reset();state='play';panel.hidden=true;document.body.dataset.state='play';canvas.focus({preventScroll:true});window.scrollTo(0,0)}
const api_=window.AIMadeBoard,NAME='aimade_player_name',savedName=()=>{const n=store.get(NAME);return typeof n==='string'?n:''};
const button=(label,cls,fn)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.addEventListener('click',fn);return b};
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
function showReady(){
  document.body.dataset.state='ready';const best=readBest(),card=el('div','card');
  card.append(el('h2','',tx(info.title)));if(info.by)card.append(el('p','maker',T('開發者：','By ')+info.by));card.append(el('p','',tx(info.how)));if(dare)card.append(el('p','dare',T(`朋友拿到 ${dare} ${info.unit[0]}，贏過他！`,`A friend scored ${dare} ${info.unit[1]}. Beat it!`)));if(best)card.append(el('p','best',`${T('你的最佳','Your best')} ${best} ${tx(info.unit)}`));
  const go=button(T('開始玩','Play'),'go',start);card.append(go);panel.replaceChildren(card);panel.hidden=false;go.focus({preventScroll:true});
}
function showOver(){
  document.body.dataset.state='over';const old=readBest(),record=score>old;if(record)store.set(BEST,score);
  const card=el('div','card');card.append(el('p','kicker',record?T('新紀錄！','New record!'):tx(info.title)),el('p','big',score),el('p','unit',tx(info.unit)),el('p','best',record?(old?`${T('上次最佳','Previous best')} ${old}`:T('第一個紀錄，記下了。','First score saved.')):`${T('你的最佳','Your best')} ${old}`));
  if(dare)card.append(el('p','dare',score>dare?T(`你贏了朋友的 ${dare}！`,`You beat your friend’s ${dare}!`):score===dare?T(`和朋友打和，都是 ${dare}。`,`Level with your friend on ${dare}.`):T(`朋友是 ${dare}，還差 ${dare-score}。`,`Your friend has ${dare}. ${dare-score} to go.`)));
  const again=button(T('再玩一次','Play again'),'go',start),share=button(score>0?T('挑戰朋友','Challenge a friend'):T('分享遊戲','Share this game'),'alt',shareScore),row=el('div','row');row.append(again,share);
  const rank=el('div','rank');if(score>0&&api_.live)joinBoard(rank,score,round);
  const next=el('div','next');next.append(el('p','',T('換一款玩','Try another')));const list=el('div','next-list');
  games.filter(x=>x.slug!==slug).sort(()=>Math.random()-.5).slice(0,3).forEach(x=>{const a=el('a');a.href=base(en)+x.slug+'/';const i=el('img');i.src='/play/'+x.slug+'/cover.jpg';i.alt='';i.width=120;i.height=63;a.append(i,el('span','',tx(x.title)));list.append(a)});
  next.append(list);card.append(rank,row,next);panel.replaceChildren(card);panel.hidden=false;again.focus({preventScroll:true});if(record)[0,.1,.2].forEach((d,i)=>tone(523*[1,1.26,1.5][i],.2,'triangle',.14,0,d));
}
// First time: ask for a name. After that the same name is used and the row updates by itself.
function joinBoard(box,points,ticket){
  const send=async name=>{
    box.replaceChildren(el('p','',T('正在登上排行榜…','Adding you to the board…')));
    try{
      const id=await ticket;if(!id)throw Error('arcade_offline');const r=await api_.submit(id,name,points);store.set(NAME,name);
      const p=el('p','place',r.rank<=100?T(`本週第 ${r.rank} 名`,`No. ${r.rank} this week`):T('已記錄','Saved')),change=button(T('改名','Change name'),'link',()=>{store.set(NAME,'');box.replaceChildren(el('p','',T('下一局會再問你的名字。','You will be asked again after the next round.')))});
      box.replaceChildren(p,el('p','small',T(`以「${name}」上榜`,`Playing as ${name}`)),change);showBoard();
    }catch(e){
      if(e.message==='arcade_name'){store.set(NAME,'');ask(T('這個名字不能用。請用 1 至 12 個字，不要用網址或電話。','That name cannot be used. Try 1 to 12 letters, no links or phone numbers.'));return}
      box.replaceChildren(el('p','small',e.message==='arcade_rate'?T('這個網絡玩得太多了，稍後再上榜。','Too many rounds from this network. Try again later.'):T('這次未能上榜，成績已存在這個瀏覽器。','Could not reach the board. Your best is saved in this browser.')));
    }
  };
  const ask=problem=>{
    const form=el('form','join'),label=el('label','',T('登上排行榜','Join the board')),input=el('input'),go=el('button','',T('上榜','Join'));
    input.id='playerName';label.htmlFor=input.id;input.maxLength=12;input.required=true;input.autocomplete='nickname';input.placeholder=T('你的暱稱','Your nickname');go.type='submit';
    form.append(label,input,go,el('p','small',problem||T('暱稱會公開，請勿用真實姓名。','Nicknames are public. Please do not use your real name.')));
    form.addEventListener('submit',e=>{e.preventDefault();const name=input.value.trim().replace(/\s+/g,' ');if(name)send(name)});box.replaceChildren(form);if(problem)input.focus();
  };
  Promise.resolve(ticket).then(id=>id?(savedName()?send(savedName()):ask()):box.replaceChildren(el('p','small',T('這次未能上榜，成績已存在這個瀏覽器。','Could not reach the board. Your best is saved in this browser.'))));
}
let boardData=null,boardSpan='week';
function drawBoard(){
  const box=$('board');if(!boardData){box.hidden=true;return}box.hidden=false;
  const tabs=el('div','tabs');for(const [k,label] of [['week',T('本週','This week')],['all',T('歷來','All time')]]){const b=button(label,'',()=>{boardSpan=k;drawBoard()});b.setAttribute('aria-pressed',String(k===boardSpan));tabs.append(b)}
  const rows=Array.isArray(boardData[boardSpan])?boardData[boardSpan]:[],list=el('ol');rows.forEach(r=>{const li=el('li');li.append(el('span','',r.name),el('b','',r.score));list.append(li)});
  box.replaceChildren(el('h2','',T('排行榜','Leaderboard')),tabs,rows.length?list:el('p','',T('還沒有人上榜，第一名等你。','No scores yet. First place is open.')));
}
async function showBoard(){const d=await api_.board(slug);if(d){boardData=d;drawBoard()}}
async function shareScore(e){
  // The link carries the score, so whoever opens it sees what there is to beat.
  const url='https://aimade.world'+base(en)+slug+'/'+(score>0?'?c='+score:''),text=score>0?T(`我在《${info.title[0]}》拿到 ${score} ${info.unit[0]}，你贏得了我嗎？`,`I scored ${score} ${info.unit[1]} in ${info.title[1]}. Can you beat me?`):T(`《${info.title[0]}》：${info.line[0]}`,`${info.title[1]}: ${info.line[1]}`),b=e.currentTarget;
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({text,url});return}catch(err){if(err.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(text+' '+url);b.textContent=T('已複製，去貼上吧','Copied. Paste it anywhere')}catch{b.textContent=T('未能複製，請複製網址','Copy failed. Copy the address instead')}
}
function frame(now){
  const dt=Math.min((now-last)/1000||0,1/30);last=now;
  if(state==='play')def.update(dt);else if(state==='over')def.after?.(dt);
  bits=bits.filter(b=>(b.t-=dt)>0);bits.forEach(b=>{b.vy+=520*dt;b.x+=b.vx*dt;b.y+=b.vy*dt});notes=notes.filter(n=>(n.t-=dt)>0);notes.forEach(n=>n.y-=46*dt);shake=Math.max(0,shake-26*dt);
  g.setTransform(scale,0,0,scale,0,bleed*scale);g.save();if(shake)g.translate(api.rand(-shake,shake),api.rand(-shake,shake));
  def.draw(g,now/1000);
  bits.forEach(b=>{g.globalAlpha=Math.min(1,b.t*2.5);api.dot(b.x,b.y,b.r,b.c)});g.globalAlpha=1;
  notes.forEach(n=>{g.globalAlpha=Math.min(1,n.t*2.5);g.lineJoin='round';g.font=`900 ${n.size}px "Space Grotesk","Noto Sans TC",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.strokeStyle='#0f1222cc';g.strokeText(n.text,n.x,n.y);g.fillStyle=n.color;g.fillText(n.text,n.x,n.y)});g.globalAlpha=1;
  g.restore();requestAnimationFrame(frame);
}
const at=e=>{const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*W/r.width-bleed]};
let held=false;
canvas.addEventListener('pointerdown',e=>{if(state!=='play'||!e.isPrimary)return;e.preventDefault();wake();held=true;try{canvas.setPointerCapture(e.pointerId)}catch{}const p=at(e);def.tap?.(...p);def.move?.(...p)});
canvas.addEventListener('pointermove',e=>{if(state==='play'&&e.isPrimary&&(held||e.pointerType==='mouse'&&def.hover))def.move?.(...at(e))});
for(const k of ['pointerup','pointercancel'])canvas.addEventListener(k,()=>{held=false;def?.release?.()});
api.keys={};
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;const nav=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter'].includes(e.key);
  if(state!=='play'||e.target.closest?.('button,a,input'))return;if(nav)e.preventDefault();api.keys[e.key]=true;
  if(def.key)def.key(e.key,e.repeat);else if([' ','Enter'].includes(e.key)&&!e.repeat){wake();def.tap?.(W/2,H/2)}
});
addEventListener('keyup',e=>{api.keys[e.key]=false});addEventListener('blur',()=>{api.keys={};held=false});
function paintMute(){$('mute').setAttribute('aria-pressed',String(muted));$('mute').setAttribute('aria-label',T('靜音','Mute'));$('mute').dataset.off=muted}
$('mute').addEventListener('click',()=>{muted=!muted;store.set('aimade_mute',muted);paintMute();wake()});
$('langLink')?.addEventListener('click',()=>store.set('aimade_lang',en?'zh':'en'));
window.Play=make=>{def=make(api);def.reset();paintMute();fit();new ResizeObserver(fit).observe($('stage'));showReady();showBoard();api_.visit(slug);api_.stay(slug);requestAnimationFrame(frame);window.PlayState={get state(){return state},get score(){return score},def,start}};
})();
