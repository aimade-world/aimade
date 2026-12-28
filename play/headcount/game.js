'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,IN=96,OUT=304,FLOOR=432,TINT=['#ff7a59','#ffd23f','#7fd1ff','#b693ff','#7be0a0','#ff9ecb'];
  let phase,t,count,start,plan,endAt,walkers,round,lives,opts,right,picked;
  // One tram: show who is on board, hide them, let people on and off, then ask.
  function begin(){
    start=count=Math.floor(rand(1,4+Math.min(4,round)));const n=4+Math.min(20,round),gap=Math.max(.26,.85-round*.05);let c=count,at=1.6;plan=[];
    for(let i=0;i<n;i++){if(round>=4&&Math.random()<.2)plan.push({at:at-gap*.4,d:0});const d=c>0&&Math.random()<.42?-1:1;c+=d;plan.push({at,d});at+=gap*rand(.7,1.3)}
    endAt=at+1.2;phase='watch';t=0;walkers=[];picked=-1;
  }
  function ask(){const s=new Set([count]);while(s.size<4){const v=count+Math.floor(rand(-3,4));if(v>=0)s.add(v)}opts=[...s].sort((a,b)=>a-b);phase='ask'}
  const choose=i=>{
    if(phase!=='ask'||opts[i]==null)return;picked=i;right=opts[i]===count;phase='tell';t=0;
    if(right){P.add(1);P.good(P.score%10);round++}else{lives--;P.bad();P.shake(6);if(lives<=0)P.over()}
  };
  function person(x,y,c,s=1){g.save();g.translate(x,y);g.scale(s,s);box(-11,-34,22,30,9,c);dot(0,-44,11,'#ffd2ad');g.beginPath();g.arc(0,-46,11.5,Math.PI,0);g.fillStyle='#1c1a26';g.fill();g.restore()}
  return {
    reset(){round=0;lives=3;begin()},
    tap(x,y){if(y>500&&y<590)choose(Math.floor((x-14)/93))},
    key(k,again){const i='1234'.indexOf(k);if(i>=0&&k.length===1&&!again)choose(i)},
    update(dt){
      t+=dt;
      if(phase==='watch'){
        while(plan.length&&plan[0].at<=t){const e=plan.shift();count+=e.d;walkers.push({x:e.d<0?OUT:-24,d:e.d,c:TINT[Math.floor(rand(0,6))]})}
        const sp=Math.min(330,150+round*10)*dt;walkers=walkers.filter(w=>{w.x+=sp;return w.d>0?w.x<IN:w.x<W+30});if(t>=endAt)ask();
      }else if(phase==='tell'&&t>1.4&&lives>0)begin();
    },
    draw(g,time){
      g.fillStyle='#bfe6f2';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#a9d3e0';for(let i=0;i<8;i++)g.fillRect(i*56-20,150-(i*53)%90,46,300);
      g.fillStyle='#8c93a3';g.fillRect(-20,FLOOR,W+40,340);g.fillStyle='#b9becb';g.fillRect(-20,FLOOR,W+40,10);g.fillStyle='#7a8192';g.fillRect(-20,FLOOR+54,W+40,4);
      const clear=phase==='tell'||(phase==='watch'&&t<1.3),seen=phase==='tell'?count:start;
      g.strokeStyle='#0f1222';g.lineWidth=3;g.beginPath();g.moveTo(190,188);g.lineTo(214,166);g.lineTo(250,166);g.stroke();
      box(60,188,280,244,18,'#0f7a5c');box(60,306,280,126,10,'#0b5c45');box(66,300,268,8,0,'#fff3d6');box(60,418,280,14,5,'#083f30');
      for(let i=0;i<5;i++){const x=76+i*51;box(x,206,44,62,6,clear?'#d9f2f7':'#26304f');if(clear&&i<seen)person(x+22,270,TINT[i],.8)}
      for(let i=0;i<3;i++){const x=128+i*51;box(x,322,44,62,6,clear?'#d9f2f7':'#26304f');if(clear&&i+5<seen)person(x+22,386,TINT[(i+2)%6],.8)}
      box(IN-18,318,36,100,5,'#0f1222');box(OUT-18,318,36,100,5,'#0f1222');P.text('▲',IN,306,11,'#ffd23f');P.text('▼',OUT,306,11,'#ffd23f');
      dot(110,436,15,'#0f1222');dot(110,436,5,'#8f86b5');dot(290,436,15,'#0f1222');dot(290,436,5,'#8f86b5');
      walkers.forEach(w=>person(w.x,(w.d?FLOOR+26:FLOOR+50)+(P.calm?0:Math.abs(Math.sin(w.x*.12))*-4),w.c,w.d?1:1.12));
      const say=phase==='ask'?P.T('現在車上有多少人？','How many are on board now?'):phase==='tell'?(right?P.T('答對了！','Correct!'):P.T(`是 ${count} 人`,`It was ${count}`)):t<1.3?P.T(`開車時車上有 ${start} 人`,`${start} on board to begin with`):P.T('數著上車和下車的人','Count who gets on and off');
      box(30,86,W-60,56,16,'#0f1222');P.text(say,W/2,114,20,phase==='tell'?(right?'#7be07b':'#ff8a7a'):'#fff');
      if(phase==='ask'||phase==='tell')opts.forEach((v,i)=>{const ok=phase==='tell'&&v===count,no=phase==='tell'&&i===picked&&!right;box(20+i*93,506,82,76,16,ok?'#7be07b':no?'#ff8a7a':'#fff7e6','#0f1222',3);P.text(v,61+i*93,545,34,'#0f1222')});
      P.hearts(lives);P.text(P.T(`第 ${round+1} 班`,`Tram ${round+1}`),W-22,34,16,'#0f1222','right');
    },
    peek:()=>({phase,count,opts})
  };
});
