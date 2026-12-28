'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,GROUND=590,LINE=330;
  let cocks,kid,kick,clock;
  const serve=x=>({x,y:150,vx:rand(-50,50),vy:-60,tilt:0});
  function cock(c){
    g.save();g.translate(c.x,c.y);g.rotate(c.tilt);
    [['#ff5fb0',-.5],['#ffd23f',-.17],['#7be0a0',.17],['#6fb7ff',.5]].forEach(([f,a])=>{g.save();g.rotate(a);g.beginPath();g.ellipse(0,-22,5.5,19,0,0,6.3);g.fillStyle=f;g.fill();g.restore()});
    box(-11,-3,22,8,3,'#ffd23f');box(-13,4,26,8,4,'#d32f2f');g.restore();
  }
  return {
    reset(){cocks=[serve(W/2)];kid={x:W/2};kick=0;clock=0},
    tap(x,y){
      // The nearest shuttlecock inside the kicking area takes the kick. Tapping to one side of it sends it the other way.
      let best=null,d=1e9;for(const c of cocks){const k=Math.hypot(c.x-x,c.y-y);if(k<d){d=k;best=c}}
      if(!best||d>Math.max(42,60-P.score*.3)||best.vy<-120||best.y<LINE){P.tone(170,.04,'square',.03);return}
      const low=best.y>480;best.vy=-rand(540,600);best.vx=clamp((best.x-x)*7+rand(-40,40)+best.vx*.3,-250,250);
      P.add(low?2:1);P.good(low?9:P.score%8);kick=.24;kid.x=best.x;P.burst(best.x,best.y+10,low?['#ffd23f','#fff']:['#fff','#9ad17a'],low?14:8,130);if(low)P.note(P.T('險救 +2','Late save +2'),best.x,best.y-36,'#ffd23f',22);
      if(P.score>=20&&cocks.length<2){cocks.push(serve(best.x<W/2?W-80:80));P.note(P.T('第二個毽子！','Second shuttlecock!'),W/2,120,'#fff',24)}
    },
    update(dt){
      clock+=dt;kick-=dt;const grav=Math.min(1350,900+P.score*9);
      for(const c of cocks){c.vy+=grav*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.tilt+=(clamp(c.vx/420,-.6,.6)-c.tilt)*Math.min(1,dt*8);if(c.x<22){c.x=22;c.vx=Math.abs(c.vx)*.8}if(c.x>W-22){c.x=W-22;c.vx=-Math.abs(c.vx)*.8}if(c.y>GROUND-12){c.y=GROUND-12;P.over()}}
      const low=cocks.reduce((a,b)=>a.y>b.y?a:b);kid.x+=(clamp(low.x,40,W-40)-kid.x)*Math.min(1,dt*6);
    },
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,GROUND);sky.addColorStop(0,'#ff9d6c');sky.addColorStop(1,'#ffe0a8');g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);dot(300,150,46,'#fff3c9');
      g.fillStyle='#2f6b3f';for(let i=0;i<7;i++){g.beginPath();g.arc(i*70,470,62+(i*37)%30,0,6.3);g.fill()}g.fillRect(-20,470,W+40,130);
      g.fillStyle='#e8dcc0';for(let x=6;x<W;x+=36)g.fillRect(x,520,6,70);g.fillRect(-20,536,W+40,6);
      g.fillStyle='#3f7d3a';g.fillRect(-20,GROUND,W+40,170);g.fillStyle='#4f9148';g.fillRect(-20,GROUND,W+40,8);
      g.setLineDash([10,10]);g.strokeStyle='#ffffff90';g.lineWidth=2;g.beginPath();g.moveTo(0,LINE);g.lineTo(W,LINE);g.stroke();g.setLineDash([]);
      if(P.score<6)P.text(P.T('落到線下才踢得到','Kick only below the line'),W/2,LINE-16,15,'#7a3b1d',undefined,700);
      // The kid follows the lowest shuttlecock and lifts a leg on every kick.
      const up=kick>0?1:0;g.save();g.translate(kid.x,GROUND);g.strokeStyle='#26304f';g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(-8,-44);g.lineTo(-10,-6);g.moveTo(8,-44);if(up)g.lineTo(34,-58);else g.lineTo(10,-6);g.stroke();
      box(-20,-96,40,56,14,'#fff');box(-20,-96,40,14,7,'#2a6fc4');g.strokeStyle='#ffd2ad';g.lineWidth=9;g.beginPath();g.moveTo(-18,-84);g.lineTo(-34,-64-up*18);g.moveTo(18,-84);g.lineTo(34,-66+up*10);g.stroke();
      dot(0,-116,21,'#ffd2ad');g.beginPath();g.arc(0,-120,22,Math.PI,0);g.fillStyle='#1c1a26';g.fill();dot(-7,-114,2.4,'#1c1a26');dot(7,-114,2.4,'#1c1a26');g.restore();
      cocks.forEach(c=>{g.globalAlpha=.25;g.beginPath();g.ellipse(c.x,GROUND+4,clamp(22-(GROUND-c.y)*.03,6,22),4,0,0,6.3);g.fillStyle='#0f1222';g.fill();g.globalAlpha=1;cock(c)});
    },
    peek:()=>({cocks,LINE,GROUND})
  };
});
