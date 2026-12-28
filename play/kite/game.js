'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,KX=250;
  let y,vy,hold,ph,cy,line,acc,birds,birdT,hurt;
  const size=()=>Math.max(70,150-P.score*1.2);
  return {
    reset(){y=cy=310;vy=0;hold=false;ph=0;line=1;acc=0;birds=[];birdT=4;hurt=0},
    tap(){hold=true},release(){hold=false},key(){},
    update(dt){
      const up=hold||P.keys[' ']||P.keys.ArrowUp;vy=clamp(vy+(up?-560:400)*dt,-270,270);y=clamp(y+vy*dt,56,572);if(y<=56||y>=572)vy=0;
      ph+=dt*Math.min(1.3,.5+P.score*.012);cy=clamp(310+150*Math.sin(ph)+60*Math.sin(ph*2.3+1.3),110,510);hurt-=dt;
      // Points only build while the kite is inside the wind; outside it the line goes slack.
      if(Math.abs(y-cy)<size()/2){line=Math.min(1,line+dt*.12);if((acc+=dt)>=.5){acc-=.5;P.add(1);P.tone(500+P.score%12*20,.04,'triangle',.05)}}
      else line-=dt/3;
      if(P.score>=10&&(birdT-=dt)<=0){const d=Math.random()<.5?1:-1;birds.push({x:d>0?-30:W+30,y:clamp(cy+rand(-.5,.5)*size(),70,560),d});birdT=rand(2.6,5.5)}
      birds=birds.filter(b=>{b.x+=b.d*170*dt;if(Math.abs(b.x-KX)<24&&Math.abs(b.y-y)<20){line-=.3;hurt=.4;P.bad();P.shake(5);P.note(P.T('撞到雀仔','Hit a bird'),KX,y-40,'#ffb3a6',20);return false}return b.x>-40&&b.x<W+40});
      if(line<=0)P.over();
    },
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,H);sky.addColorStop(0,'#3d8fe0');sky.addColorStop(1,'#cdeaff');g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);
      for(let i=0;i<4;i++){const x=((i*140-t*8)%560+560)%560-80,yy=90+i*110;dot(x,yy,26,'#ffffffb0');dot(x+28,yy+8,20,'#ffffffb0');dot(x-26,yy+8,18,'#ffffffb0')}
      const h=size(),inside=Math.abs(y-cy)<h/2;g.fillStyle=inside?'#ffffff50':'#ffffff26';g.fillRect(-20,cy-h/2,W+40,h);g.fillStyle='#ffffff90';g.fillRect(-20,cy-h/2,W+40,3);g.fillRect(-20,cy+h/2-3,W+40,3);
      g.strokeStyle='#ffffffa0';g.lineWidth=3;g.lineCap='round';for(let i=0;i<6;i++){const x=((i*90+t*220)%520+520)%520-60,yy=cy-h/2+12+(i*37)%Math.max(1,h-24);g.beginPath();g.moveTo(x,yy);g.lineTo(x+34,yy);g.stroke()}
      g.fillStyle='#4f9a52';g.beginPath();g.ellipse(70,H+40,260,90,0,0,6.3);g.fill();g.fillStyle='#3f8344';g.beginPath();g.ellipse(360,H+60,220,80,0,0,6.3);g.fill();
      box(52,578,22,36,9,'#e2371f');dot(63,566,12,'#ffd2ad');g.strokeStyle='#ffd2ad';g.lineWidth=6;g.beginPath();g.moveTo(70,588);g.lineTo(88,570);g.stroke();
      g.strokeStyle=line<.3?'#ff5a5a':'#ffffff';g.lineWidth=2;g.beginPath();g.moveTo(88,570);g.quadraticCurveTo(150,(570+y)/2+60*(1-line)+20,KX,y);g.stroke();
      birds.forEach(b=>{g.strokeStyle='#1c1a26';g.lineWidth=4;const f=P.calm?0:Math.sin(t*14)*7;g.beginPath();g.moveTo(b.x-14,b.y-f);g.lineTo(b.x,b.y);g.lineTo(b.x+14,b.y-f);g.stroke();dot(b.x+b.d*3,b.y,4,'#1c1a26')});
      g.save();g.translate(KX,y);g.rotate(clamp(vy/600,-.4,.4)-.2);if(hurt>0)g.globalAlpha=.5;
      g.strokeStyle='#ffd23f';g.lineWidth=4;g.beginPath();g.moveTo(0,30);for(let i=1;i<=5;i++)g.lineTo((i%2?9:-9),30+i*13+(P.calm?0:Math.sin(t*8+i)*3));g.stroke();
      g.beginPath();g.moveTo(0,-34);g.lineTo(26,0);g.lineTo(0,30);g.lineTo(-26,0);g.closePath();g.fillStyle='#e2371f';g.fill();g.beginPath();g.moveTo(0,-34);g.lineTo(26,0);g.lineTo(0,0);g.closePath();g.fillStyle='#ff6a4f';g.fill();g.strokeStyle='#fff3e0';g.lineWidth=2;g.beginPath();g.moveTo(0,-34);g.lineTo(0,30);g.moveTo(-26,0);g.lineTo(26,0);g.stroke();g.restore();
      P.meter(line,line<.3?'#ff5a5a':'#ffd23f',26);if(P.score<3)P.text(P.T('按住收線上升，放手下降，留在風帶裡','Hold to rise, let go to sink. Stay in the wind'),W/2,52,P.en?13:15,'#fff');
    },
    peek:()=>({y,vy,cy,h:size(),birds,KX,line})
  };
});
