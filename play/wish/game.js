'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,HOME={x:W/2,y:552},G=900,LEAF=[[70,150,70],[150,100,80],[250,100,84],[330,150,72],[110,210,70],[200,180,90],[290,214,70]];
  let drag,shot,goal,wind,lives,hung,clock;
  const rad=()=>Math.max(18,34-P.score*.5);
  function next(){goal={x:rand(60,W-60),y:rand(120,270)};wind=P.score<3?0:rand(-1,1)*Math.min(220,60+P.score*8);shot=null}
  // Pull back like a slingshot: the throw goes the opposite way, and a longer pull is a harder throw.
  const power=()=>{const dx=drag.x0-drag.x,dy=drag.y0-drag.y,len=Math.hypot(dx,dy),k=Math.min(len,160)/(len||1)*6.2;return {vx:dx*k,vy:dy*k,len}};
  function fly(dt){
    shot.vx+=wind*dt;shot.vy+=G*dt;shot.x+=shot.vx*dt;shot.y+=shot.vy*dt;shot.r+=dt*9;const d=Math.hypot(shot.x-goal.x,shot.y-goal.y);
    if(d<rad()){const best=d<rad()*.4;P.add(best?2:1);P.good(best?10:4);P.note(best?P.T('正中 +2','Bullseye +2'):'+1',goal.x,goal.y-36,'#ffd23f',26);P.burst(goal.x,goal.y,['#ff8a1f','#e2371f','#ffd23f'],16);hung.push({x:goal.x,y:goal.y});if(hung.length>14)hung.shift();next()}
    else if(shot.y>H+40||shot.x<-60||shot.x>W+60){lives--;P.bad();P.shake(5);P.note(P.T('落空 −1','Missed −1'),W/2,340,'#ffb3a6',24);shot=null;if(lives<=0)P.over()}
  }
  function charm(x,y,r){g.save();g.translate(x,y);g.rotate(r);box(-7,6,14,26,2,'#e2371f');box(-4,10,8,3,1,'#ffd23f');dot(0,0,10,'#ff8a1f');dot(-3,-3,3,'#ffc27a');g.restore()}
  return {
    reset(){lives=3;hung=[];clock=0;drag=null;next()},
    tap(x,y){if(!shot)drag={x0:x,y0:y,x,y}},
    move(x,y){if(drag){drag.x=x;drag.y=y}},
    release(){if(!drag||shot)return;const p=power();drag=null;if(p.len<24||p.vy>-80)return;shot={x:HOME.x,y:HOME.y,vx:p.vx,vy:p.vy,r:0};P.tone(300,.12,'triangle',.08,600)},
    update(dt){clock+=dt;for(let i=0;i<3&&shot;i++)fly(dt/3)},
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,H);sky.addColorStop(0,'#2a2f6b');sky.addColorStop(1,'#f08a5d');g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);
      g.fillStyle='#3a2a1a';g.beginPath();g.moveTo(172,600);g.lineTo(186,250);g.lineTo(214,250);g.lineTo(232,600);g.fill();g.strokeStyle='#3a2a1a';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(196,290);g.lineTo(110,200);g.moveTo(204,290);g.lineTo(296,206);g.moveTo(200,260);g.lineTo(200,150);g.stroke();
      LEAF.forEach((l,i)=>dot(l[0],l[1],l[2],i%2?'#2f6b3f':'#35794a'));LEAF.forEach(l=>dot(l[0]-18,l[1]-16,l[2]*.45,'#3f8a55'));
      g.fillStyle='#4a3524';g.fillRect(-20,596,W+40,160);g.fillStyle='#5d452f';g.fillRect(-20,596,W+40,8);
      hung.forEach((h,i)=>{g.strokeStyle='#e2371f';g.lineWidth=2;g.beginPath();g.moveTo(h.x,h.y-16);g.lineTo(h.x,h.y);g.stroke();charm(h.x,h.y,P.calm?0:Math.sin(t*2+i)*.12)});
      const r=rad(),pulse=P.calm?0:Math.sin(t*5)*2;g.beginPath();g.arc(goal.x,goal.y,r+pulse,0,6.3);g.fillStyle='#ffd23f30';g.fill();g.strokeStyle='#ffd23f';g.lineWidth=3;g.stroke();dot(goal.x,goal.y,r*.4,'#ffd23f80');
      if(wind){const s=wind>0?1:-1,n=1+Math.min(2,Math.floor(Math.abs(wind)/75));P.text(P.T('風','Wind')+' '+(s>0?'▶':'◀').repeat(n),W/2,44,20,'#fff')}
      // The child on the ground, the pull line and the first part of the flight path.
      dot(HOME.x-34,HOME.y+2,15,'#ffd2ad');box(HOME.x-48,HOME.y+14,28,36,10,'#38a3ff');g.strokeStyle='#ffd2ad';g.lineWidth=7;g.beginPath();g.moveTo(HOME.x-28,HOME.y+22);g.lineTo(HOME.x-6,HOME.y+4);g.stroke();
      if(drag&&!shot){const p=power(),k=Math.min(p.len,160)/(p.len||1),px=HOME.x-(drag.x0-drag.x)*k,py=HOME.y-(drag.y0-drag.y)*k;g.strokeStyle='#ffffffb0';g.lineWidth=3;g.beginPath();g.moveTo(HOME.x,HOME.y);g.lineTo(px,py);g.stroke();
        let x=HOME.x,y=HOME.y,vx=p.vx,vy=p.vy;for(let i=1;i<=21;i++){vx+=wind/60;vy+=G/60;x+=vx/60;y+=vy/60;if(i%3===0)dot(x,y,3,'#ffffffc0')}charm(px,py,0)}
      else if(!shot)charm(HOME.x,HOME.y,0);
      if(shot)charm(shot.x,shot.y,shot.r);
      if(P.score<2&&!shot&&!drag)P.text(P.T('向後拉，放手拋上樹','Pull back and let go to throw'),W/2,470,17,'#fff');
      P.hearts(lives);
    },
    peek:()=>({goal,wind,shot,HOME,G,rad})
  };
});
