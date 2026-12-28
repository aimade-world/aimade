window.Games.bus=function(canvas,api){
'use strict';
const c=canvas.getContext('2d'),A=window.BusArt,ink='#302334',red='#d83729',yellow='#ffdb43',cream='#fff3cc',jade='#087664';
c.setTransform(2,0,0,2,0,0);
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const sec=()=>performance.now()/1000;
const routes=['1A','6X','2','12A','88','9','18P','28','72X','8P','21','112'];
const stops=['尖沙咀碼頭','旺角街市','銅鑼灣','觀塘碼頭','沙田站','石澳','北角碼頭','樂華邨','大埔墟','小西灣','紅磡站','長沙灣'];
const rand=(i)=>{let x=(api.seed+Math.imul(i+17,2246822519))>>>0; x=Math.imul(x^(x>>>16),0x7feb352d);return ((x^(x>>>15))>>>0)/4294967296};
function levelData(n){
  const index=(n-1+(api.daily?api.seed:0))%routes.length;
  let steps=n===1?20:n===2?40:40+7*(n-2)+Math.round(5*rand(n));
  if(api.daily)steps+=Math.floor(4*rand(2*n));
  const rate=n===1?2:n===2?4:4+6.8*(1-Math.exp(-(n-2)*.104));
  if(api.custom) return {n,steps:api.custom.steps,time:api.custom.time,route:routes[index],stop:stops[index]};
  const time=n<3?10:Math.round(10*steps/rate)/10;
  return {n,steps,time,route:routes[index],stop:stops[index]};
}
let n=1,L=levelData(1),state='idle',taps=[],start=0,stop=0,raf,killed=false,last=-1,playing=false,replayBegin=0,replayDone=null;
const detail=(won)=>won?'第 '+n+' 架用咗 '+stop.toFixed(2)+' 秒，跑足 '+L.steps+' 步！':'第 '+n+' 架差 '+(L.steps-taps.length)+' 步就趕到！';
function box(x,y,w,h,r,f,s=ink,sw=2.5){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(s){c.lineWidth=sw;c.strokeStyle=s;c.stroke()}}
function txt(text,x,y,size,color=ink,bold=900,align='center'){
 c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
 c.font=bold+' '+size+'px "Noto Sans HK","PingFang HK","Microsoft JhengHei",sans-serif';c.fillText(text,x,y);
}
function big(text,x,y,size,color){
 c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';c.font='950 '+size+'px "Noto Sans HK","PingFang HK","Microsoft JhengHei",sans-serif';
 c.strokeStyle=ink;c.lineWidth=6;c.strokeText(text,x,y+2);c.strokeText(text,x,y);c.fillStyle=color;c.fillText(text,x,y)
}
function button(label,x,y,w,h,col,down,size){
 box(x,y+5,w,h,16,ink);let d=down?4:0;
 box(x,y+d,w,h,16,col);box(x+12,y+5+d,w-24,3,2,'#ffffff50',null);
 txt(label,x+w/2,y+h/2+d-1,size,col===red||col===jade?'#fff9db':ink,960);
}
function liveFinish(won){
  state='result';let score=api.custom?(won?Math.round(stop*100):0):(won?n:n-1);
  api.finish(score,detail(won),replay);
}
function action(x,y){
  const t=sec();if(killed||playing)return;
  if(state==='next'){
    if(y<474)return;
    if(x<163){ liveFinish(true);return }
    n++;L=levelData(n);state='idle';taps=[];stop=start=0;api.sfx('pop');return;
  }
  if(state==='idle'){state='run';start=t;taps=[]}
  if(state!=='run'||t-start>=L.time)return;
  taps.push(t-start);api.sfx('step');
  if(taps.length===L.steps){
    state='success';stop=t-start;api.sfx('win');
  }
}
function pointer(e){
 if(e.button!==0)return;
 e.preventDefault();const r=canvas.getBoundingClientRect();action(400*(e.clientX-r.left)/r.width,600*(e.clientY-r.top)/r.height);
}
function key(e){
 if(e.repeat||!['Space','Enter'].includes(e.code)||document.querySelector('dialog[open]')||document.activeElement.tagName==='BUTTON')return;
 e.preventDefault();action(288,531);
}
canvas.addEventListener('pointerdown',pointer);window.addEventListener('keydown',key);
function draw(t,elapsed,steps,scene){
  const ratio=steps/L.steps,won=steps===L.steps,age=elapsed-(won?stop:L.time),late=scene==='failed'||(scene==='result'&&!won);
  const left=Math.max(0,L.time-(won?stop:elapsed)),lastTap=steps?taps[steps-1]:-2,dt=elapsed-lastTap;
  const travel=steps?Math.max(0,steps-1+ease(dt/.087)):0;
  const run=travel/L.steps,scroll=travel*5.2;
  c.save();c.beginPath();c.rect(0,0,400,399);c.clip();
  A.city(c,t,scroll,L.n);
  const stopX=355+(1-run)*9;
  A.stop(c,stopX,351,L.route);
  let approach=Math.max(elapsed/L.time,run);
  let busX=181+147*ease(approach);
  if(won)busX=328+290*ease((age-1)/.81);
  if(late)busX=328+270*ease(age/.84);
  let open=won?ease(age/.25)*(1-ease((age-.78)/.25)):0;
  A.bus(c,busX,333,t,L.route,open,state==='idle'?0:1-open,L.n);
  const boarding=won?ease((age-.16)/.48):0;
  const px=43+253*run,py=376-50*boarding;
  const pose=late?'sad':won&&age>.10?'win':(steps>0&&dt<.26?'run':'idle');
  if(boarding<1){
    c.save();c.translate(px,py);let size=1-boarding*.48;c.scale(size,size);c.globalAlpha=1-Math.pow(boarding,5);
    A.runner(c,0,0,(travel*.5+Math.min(dt,.19)*1.6)*Math.PI*2,pose,api.skin);c.restore();
  }
  if(steps&&dt<.22&&!won&&!late){
    c.save();c.globalAlpha=1-dt/.22;big('+1',px,286-65*dt,20,yellow);c.restore();
  }
  c.restore();
  // Bus destination plate and clock
  box(11,11,378,64,14,ink);box(18,18,69,50,9,yellow,null);
  txt(L.route,52,41,28,ink,1000);
  txt('第 '+n+' 架',99,30,14,'#ffde6b',820,'left');txt(L.stop,99,52,20,'#fffbda',910,'left');
  txt('剩餘時間',331,29,14,'#f9eaca',750);txt(left.toFixed(1)+'s',331,52,25,left<=3?'#ff7662':'#fdfaa7',930);
  if(scene==='idle'||scene==='next'||scene==='success'||scene==='failed'){
    const title=scene==='idle'?(api.custom?'自訂路線':n===1?'趕巴士！':'再追一架！'):late?'走咗喇！':'趕得切！';
    c.save();c.translate(200,126+2*Math.sin(3*t));c.rotate(-.045);big(title,0,0,46,cream);c.restore();
    let s=scene==='idle'?L.time+' 秒內跑 '+L.steps+' 步':late?'差 '+(L.steps-steps)+' 步！':stop.toFixed(2)+' 秒上車！';
    const w=Math.max(152,s.length*14+18);box(200-w/2,165,w,35,17,late?red:yellow);txt(s,200,181,17,late?'white':ink);
  }
  if(scene==='run'&&left<3)big('快啲呀！',200,130,28,Math.floor(t*5)%2?yellow:cream);
  box(-5,395,410,215,0,cream,ink,3);
  txt('A',24,419,19,jade,990);txt('B',376,419,19,red,990);
  box(43,409,314,21,10,'#eacf9e',ink,2);
  if(ratio>0)box(46,412,Math.max(4,308*ratio),15,7,jade,null);
  for(let i=1;i<10;i++)box(46+30.8*i,414,1.5,11,0,'#fff7ce85',null);
  if(scene==='next'){
    const next=levelData(n+1);
    txt('下一架　'+next.time+' 秒跑 '+next.steps+' 步',200,458,21);
    button('結算分享',14,488,140,84,jade,false,20);
    button('繼續第 '+(n+1)+' 架',165,488,221,84,yellow,false,24);
  }else{
    txt('已趕到 '+(won?n:n-1)+' 架',20,456,17,jade,880,'left');
    txt(steps+' / '+L.steps+' 步',379,454,24,ink,970,'right');
    let label=scene==='idle'?'撳我開跑！':late?'下次追得切！':won?'上車喇！':'連撳！連撳！';
    button(label,16,479,368,76,won?jade:red,dt<.074,32);
    txt(scene==='idle'?'每撳一下跑一步，第一下開始計時':scene==='run'?'撳畫面任何位置都跑到':'第 '+n+' 架　'+L.route+'　'+L.stop,200,578,15,ink,760);
  }
  if(playing){box(13,82,82,31,8,red);txt('重播中',54,96,15,'white')}
}
function replay(){
 return new Promise(resolve=>{if(killed){resolve();return}playing=true;replayBegin=sec();replayDone=resolve;last=0;});
}
function loop(ts){
 if(killed)return;
 raf=requestAnimationFrame(loop);const t=ts/1000;
 if(playing){
   const e=Math.max(0,stop-5.1)+Math.max(0,t-replayBegin);let i=taps.findIndex(x=>x>e);if(i<0)i=taps.length;
   draw(t,e,i,e>=stop?(taps.length===L.steps?'success':'failed'):'run');
   if(e>=stop+1.6){playing=false;replayDone();replayDone=null}return;
 }
 if(state==='result')return;
 if((state==='idle'||state==='next')&&t-last<.04)return;last=t;
 const elapsed=state==='idle'?0:Math.max(0,t-start);
 if(state==='run'&&elapsed>=L.time){state='failed';stop=L.time;api.sfx('lose')}
 if(state==='failed'&&elapsed-stop>1.17){liveFinish(false);return}
 if(state==='success'&&elapsed-stop>1.77){
    if(api.custom){liveFinish(true);return}
    state='next';
 }
 draw(t,elapsed,taps.length,state);
}
loop(performance.now());
return {destroy(){killed=true;cancelAnimationFrame(raf);replayDone?.();canvas.removeEventListener('pointerdown',pointer);window.removeEventListener('keydown',key)}};
};
