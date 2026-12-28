'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,X=W/2,TOP=306,BOT=546,WT=154,WB=112;
  let level,goal,rate,pour,done,lives,hold,armed,wob,clock;
  function next(){level=0;pour=0;done=0;goal=rand(.35,.9);rate=rand(.42,.7)+Math.min(.6,P.score*.012);wob=P.score>=12?rand(.03,.07):0}
  const target=()=>goal+(wob?Math.sin(clock*2.4)*wob:0),yOf=v=>BOT-(BOT-TOP)*v;
  function judge(){
    const d=Math.abs(level-target()),pts=level>1?0:d<=.02?3:d<=.05?2:d<=.1?1:0;done=.9;
    if(pts){P.add(pts);P.good(pts*3);P.note(pts===3?P.T('完美 +3','Perfect +3'):'+'+pts,X,TOP-34,'#ffd23f',pts===3?28:30);if(pts===3)P.burst(X,TOP,['#ffd23f','#fff','#c98b5a'],18)}
    else{lives--;P.bad();P.shake(6);P.note(level>1?P.T('滿瀉了','Spilled'):level<target()?P.T('太少了','Too little'):P.T('太多了','Too much'),X,TOP-34,'#ffb3a6',24);if(lives<=0)P.over()}
  }
  const glass=()=>{g.beginPath();g.moveTo(X-WT/2,TOP-14);g.lineTo(X+WT/2,TOP-14);g.lineTo(X+WB/2,BOT);g.lineTo(X-WB/2,BOT);g.closePath()};
  return {
    reset(){lives=3;clock=0;hold=false;armed=true;next()},
    tap(){hold=true},release(){hold=false},key(){},
    update(dt){
      clock+=dt;const on=hold||P.keys[' ']||P.keys.ArrowDown;if(!on)armed=true;
      if(done>0){if((done-=dt)<=0&&lives>0){next();armed=!on}return}
      if(on&&armed){pour+=dt;level+=rate*(1+pour*.35)*dt;if(level>1.04)judge()}else if(pour>0)judge();
    },
    draw(g,t){
      g.fillStyle='#f3ead7';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#2f8f6b';for(let y=-104;y<200;y+=44)for(let x=-18+((y+104)/44&1)*22;x<W+20;x+=44)g.fillRect(x,y,40,40);
      g.fillStyle='#8a5a2b';g.fillRect(-20,BOT+8,W+40,300);g.fillStyle='#a8713a';g.fillRect(-20,BOT+8,W+40,12);
      const pouring=pour>0&&!done,v=Math.min(level,1.03),ty=yOf(target());
      // Tea fills the glass from the bottom; anything over the rim runs down the side.
      g.save();glass();g.clip();g.fillStyle='#ffffff66';g.fillRect(0,TOP-20,W,BOT);g.fillStyle='#c98b5a';g.fillRect(0,yOf(v),W,BOT);g.fillStyle='#e0a878';g.fillRect(0,yOf(v),W,6);g.restore();
      glass();g.strokeStyle='#ffffff';g.lineWidth=5;g.lineJoin='round';g.stroke();
      if(level>1){g.fillStyle='#c98b5a';g.fillRect(X-WT/2-8,TOP-14,8,90);g.fillRect(X+WT/2,TOP-14,8,120)}
      g.fillStyle='#7be07b55';g.fillRect(X-WT/2-4,ty-(BOT-TOP)*.05,WT+8,(BOT-TOP)*.1);g.setLineDash([9,7]);g.strokeStyle='#1f8a4c';g.lineWidth=4;g.beginPath();g.moveTo(X-WT/2-16,ty);g.lineTo(X+WT/2+16,ty);g.stroke();g.setLineDash([]);
      for(const s of [-1,1]){g.fillStyle='#1f8a4c';g.beginPath();g.moveTo(X+s*(WT/2+18),ty);g.lineTo(X+s*(WT/2+34),ty-10);g.lineTo(X+s*(WT/2+34),ty+10);g.fill()}
      // The pot tips while you pour.
      if(pouring){g.fillStyle='#c98b5a';g.fillRect(X-5,196,10,yOf(v)-196)}
      g.save();g.translate(X+86,170);g.rotate(pouring?-.5:-.12);box(-58,-44,104,84,22,'#c9ced6');box(-58,-44,104,18,9,'#aab1bd');g.strokeStyle='#8c93a3';g.lineWidth=11;g.lineCap='round';g.beginPath();g.arc(52,0,26,-1.2,1.2);g.stroke();g.fillStyle='#c9ced6';g.beginPath();g.moveTo(-56,-8);g.lineTo(-100,10);g.lineTo(-96,24);g.lineTo(-56,22);g.fill();dot(-6,-52,9,'#2b2440');g.restore();
      if(P.score<4)P.text(P.T('倒到綠線就放手','Let go at the green line'),X,BOT+52,18,'#fff7e6');
      P.hearts(lives);
    },
    peek:()=>({level,target:target(),done,rate})
  };
});
