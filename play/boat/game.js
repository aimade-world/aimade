'use strict';
Play(P=>{
  const {W,H,g,box,dot}=P,WIN=.15,BEST=.07,DX=292,DY=318;
  let clock,due,hitThis,drummed,stamina,combo,dist,speed,stroke,glow,glowC;
  const tempo=()=>Math.max(.42,.8-P.score*.004);
  function tap(){
    const d=Math.abs(clock-due);
    if(hitThis||d>WIN){stamina-=.1;combo=0;glow=.25;glowC='#ff8a7a';P.tone(150,.08,'square',.05);P.note(P.T('亂了拍子','Off the beat'),W/2,214,'#ffb3a6',20);return}
    hitThis=true;combo++;stroke=1;const best=d<=BEST,n=best?(combo>=8?3:2):1;P.add(n);speed=Math.min(1,speed+(best?.22:.12));if(best)stamina=Math.min(1,stamina+.04);
    glow=.25;glowC=best?'#ffd23f':'#fff';P.tone(best?520:400,.1,'triangle',.1);P.note(best?(n>2?P.T('一鼓作氣 +3','All together +3'):P.T('齊 +2','In time +2')):'+1',DX,DY-78,best?'#ffd23f':'#fff',best?24:22);
  }
  return {
    reset(){clock=0;due=1.4;hitThis=false;drummed=false;stamina=1;combo=0;dist=0;speed=.3;stroke=0;glow=0;glowC='#fff'},
    tap,
    update(dt){
      clock+=dt;stroke=Math.max(0,stroke-dt*3);speed=Math.max(.15,speed-dt*.25);dist+=speed*dt*110;glow-=dt;
      if(!drummed&&clock>=due){drummed=true;P.tone(92,.16,'sine',.3)}
      if(clock>due+WIN){
        if(!hitThis){stamina-=.22;combo=0;P.note(P.T('漏了一拍','Missed a beat'),W/2,214,'#ffb3a6',20)}
        due+=tempo();hitThis=false;drummed=false;
      }
      if(stamina<=0)P.over();
    },
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,330);sky.addColorStop(0,'#58b3e8');sky.addColorStop(1,'#d9f2ff');g.fillStyle=sky;g.fillRect(-20,-110,W+40,460);
      for(let i=0;i<9;i++){const h=50+(i*53)%90,x=((i*64-dist*.12)%576+576)%576-70;g.fillStyle='#9cc7e0';g.fillRect(x,300-h,52,h)}
      g.fillStyle='#1f8f6b';g.fillRect(-20,296,W+40,10);g.fillStyle='#1c6fa8';g.fillRect(-20,306,W+40,H);
      g.fillStyle='#ffffff30';for(let i=0;i<12;i++)g.fillRect(((i*83-dist*(.6+i%3*.3))%520+520)%520-60,330+i*24,46,3);
      for(let i=0;i<3;i++){const x=((i*260-dist)%780+780)%780-60;box(x-3,470,6,58,0,'#fff');g.fillStyle=i%2?'#e2371f':'#ffd23f';g.beginPath();g.moveTo(x+3,470);g.lineTo(x+34,480);g.lineTo(x+3,492);g.fill()}
      // The boat: tail on the left, drum and dragon head on the right.
      const bob=P.calm?0:Math.sin(t*4)*2,y=372+bob;
      g.fillStyle='#b3261e';g.beginPath();g.moveTo(34,y);g.lineTo(336,y);g.quadraticCurveTo(350,y+24,318,y+30);g.lineTo(60,y+30);g.quadraticCurveTo(30,y+24,34,y);g.fill();box(40,y+4,294,6,3,'#ffd23f');
      g.fillStyle='#2fa36b';g.beginPath();g.moveTo(330,y+6);g.quadraticCurveTo(372,y-8,362,y-40);g.lineTo(386,y-30);g.lineTo(376,y-12);g.lineTo(392,y-6);g.quadraticCurveTo(372,y+22,336,y+24);g.fill();dot(370,y-26,4,'#fff');dot(371,y-26,2,'#1c1a26');g.strokeStyle='#ffd23f';g.lineWidth=4;g.beginPath();g.moveTo(360,y-38);g.lineTo(352,y-54);g.stroke();
      g.fillStyle='#2fa36b';g.beginPath();g.moveTo(40,y+8);g.quadraticCurveTo(10,y-4,14,y-30);g.lineTo(28,y-8);g.fill();
      for(let i=0;i<5;i++){const x=78+i*40,a=-.5+stroke*1.1;g.strokeStyle='#8a5a2b';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(x+6,y-18);g.lineTo(x+6-Math.sin(a)*44,y-18+Math.cos(a)*44);g.stroke();box(x-11,y-26,22,28,8,i%2?'#ffd23f':'#fff');dot(x,y-36,10,'#ffd2ad')}
      box(DX-15,y-30,30,30,6,'#8a5a2b');box(DX-17,y-32,34,7,3,'#fff3e0');dot(DX-34,y-34,10,'#ffd2ad');box(DX-45,y-24,22,26,8,'#e2371f');
      // The ring closes on the drum; tap when the two meet.
      const left=due-clock,R=36;g.lineWidth=6;g.strokeStyle=glow>0?glowC:'#ffffffb0';g.beginPath();g.arc(DX,DY,R,0,6.3);g.stroke();
      if(left>-WIN&&!hitThis){g.strokeStyle='#ffd23f';g.lineWidth=5;g.globalAlpha=Math.min(1,1.3-Math.abs(left));g.beginPath();g.arc(DX,DY,R+Math.max(-10,left)/tempo()*86,0,6.3);g.stroke();g.globalAlpha=1}
      P.meter(stamina,stamina<.3?'#ff5a5a':'#7be07b',26);P.text(Math.floor(dist/10)+' m',W-24,56,18,'#fff','right');if(combo>1)P.text(P.T(`連續 ${combo} 拍`,`${combo} in a row`),24,56,18,'#fff','left');
      if(P.score<4)P.text(P.T('光圈合上鼓的一刻，點一下','Tap as the ring closes on the drum'),W/2,560,16,'#fff');
    },
    peek:()=>({left:due-clock,hitThis,stamina,combo})
  };
});
