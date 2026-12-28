'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,BX=[76,200,324],BY=506,BG=['#14633a','#8a1f2c','#1f4f96'],SKIN='#ffd2ad',EDGE='#2b2440';
  let foe,rule,order,time,max,lives,pause,shown,streak;
  // 0 rock, 1 paper, 2 scissors: each one beats the one before it. rule 0 = win, 1 = lose on purpose, 2 = draw.
  const want=()=>(foe+[1,2,0][rule])%3;
  function deal(){
    let f;do f=Math.floor(rand(0,3));while(f===foe&&Math.random()<.6);foe=f;const n=P.score,r=Math.random();
    rule=n<5?0:n<20?(r<.5?0:1):r<.4?0:r<.8?1:2;order=[0,1,2];if(n>=35)order.sort(()=>Math.random()-.5);
    // Thinking time shrinks for ever, quickly at first and then more gently.
    max=.5+2.1*Math.exp(-n/45);time=max;shown=null;
  }
  function answer(k){
    if(pause>0)return;const ok=k===want();shown={k,ok};pause=.28;
    if(ok){P.add(1);P.good(streak++)}else miss(P.T('出錯 −1','Wrong −1'));
  }
  function miss(text){lives--;streak=0;pause=.5;P.bad();P.shake(6);P.note(text,W/2,400,'#ffb3a6',24);if(lives<=0)P.over()}
  // A hand drawn from simple strokes: a fist, plus four fingers for paper or two for scissors.
  function hand(k,x,y,s,up){
    g.save();g.translate(x,y);g.scale(s,up?s:-s);g.lineCap='round';
    const finger=(x0,x1,len,w)=>{g.strokeStyle=EDGE;g.lineWidth=w+5;g.beginPath();g.moveTo(x0,-6);g.lineTo(x1,-len);g.stroke();g.strokeStyle=SKIN;g.lineWidth=w;g.beginPath();g.moveTo(x0,-6);g.lineTo(x1,-len);g.stroke()};
    if(k===1)for(let i=0;i<4;i++)finger(-18+i*12,-24+i*16,[42,50,50,42][i],10);
    if(k===2){finger(-8,-20,50,11);finger(8,20,50,11)}
    box(-26,-12,52,44,16,SKIN,EDGE,2.5);
    if(k!==1){g.strokeStyle='#e0a988';g.lineWidth=2.5;g.beginPath();for(let i=k?2:0;i<4;i++){g.moveTo(-15+i*10,-6);g.lineTo(-15+i*10,6)}g.stroke()}
    g.strokeStyle=EDGE;g.lineWidth=13;g.beginPath();g.moveTo(-26,14);g.lineTo(-34,k===1?-2:10);g.stroke();g.strokeStyle=SKIN;g.lineWidth=9;g.beginPath();g.moveTo(-24,14);g.lineTo(-34,k===1?-2:10);g.stroke();
    g.restore();
  }
  return {
    reset(){lives=3;pause=0;streak=0;foe=-1;deal()},
    tap(x,y){if(y>BY-70)answer(order[x<138?0:x<262?1:2])},
    key(k,again){if(again)return;const i={1:0,2:1,3:2,ArrowLeft:0,ArrowDown:1,ArrowUp:1,ArrowRight:2}[k];if(i!==undefined)answer(order[i])},
    update(dt){
      if(pause>0){if((pause-=dt)<=0&&lives>0)deal();return}
      if((time-=dt)<=0)miss(P.T('太慢 −1','Too slow −1'));
    },
    draw(g,t){
      g.fillStyle=BG[rule];g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#00000026';for(let i=0;i<9;i++){g.beginPath();g.moveTo(200,250);g.arc(200,250,700,i*.698,i*.698+.349);g.closePath();g.fill()}
      P.meter(time/max,time<max*.3?'#ff5a5a':'#ffd23f',26);P.hearts(lives,3,28,56);
      box(70,84,260,62,20,'#fff');P.text([P.T('贏佢！','WIN'),P.T('輸畀佢！','LOSE'),P.T('打和！','DRAW')][rule],W/2,116,38,BG[rule]);
      dot(200,268,96,'#ffffff24');hand(foe,200,262,2.1,false);P.text(P.T('對手出','They play'),W/2,386,16,'#ffffffc0');
      order.forEach((k,i)=>{const x=BX[i],hit=shown&&shown.k===k;box(x-54,BY-58,108,130,22,hit?(shown.ok?'#7be07b':'#ff8a7a'):'#fff7e6',EDGE,3);hand(k,x+4,BY+16,1.05,true);P.text(String(i+1),x-38,BY-40,14,'#8a7f70')});
      if(P.score<4)P.text(P.T('看清楚要贏還是要輸，再出拳','Check whether to win or lose, then play your hand'),W/2,612,P.en?12:14,'#fff');
    },
    peek:()=>({foe,rule,order,want:want(),pause,time})
  };
});
