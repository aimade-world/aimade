'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,MAX=132,BODY=50,LINE=['#d8321f','#0f7a5c','#2458f0','#8a3ea8','#e98a15'],DOOR={y:176,h:178},START=556;
  let train,slide,phase,rate,wobble,cycles,run,n,stuck,gone;
  const gap=()=>slide?0:MAX*clamp(.5+.82*Math.sin(phase),0,1);
  const arrive=()=>{train=n%LINE.length;slide=W+40;phase=-Math.PI/2;rate=Math.min(5.4,2.15+n*.15)*rand(.92,1.12);wobble=n>5?rand(.25,Math.min(.6,.2+n*.02)):0;cycles=0;run=null;gone=false};
  function me(x,y,s=1,hurt){
    g.save();g.translate(x,y);g.scale(s,s);const k=run?Math.sin(run.t*46)*10:0;g.strokeStyle='#26304f';g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(-7,-18);g.lineTo(-8,2+k);g.moveTo(7,-18);g.lineTo(8,2-k);g.stroke();
    box(-22,-66,44,52,15,'#ffb020');box(-15,-60,30,38,9,'#d8321f');box(-9,-46,18,14,4,'#a92f1e');dot(0,-80,18,'#1c1a26');if(hurt)P.text('×_×',0,-80,14,'#fff');g.restore();
  }
  return {
    reset(){n=0;stuck=0;arrive()},
    tap(){if(!slide&&!run&&!gone){run={t:0};P.tone(300,.12,'square',.05,620)}},
    update(dt){
      if(slide>0){slide=Math.max(0,slide-Math.max(140,slide*5)*dt);if(!slide){slide=0;P.tone(880,.1,'sine',.12);P.tone(660,.16,'sine',.12,0,.12)}return}
      if(slide<0){slide-=(500-slide*4)*dt;if(slide<-W-60)arrive();return}
      const before=Math.sin(phase);if(!(run&&run.in))phase+=rate*(1+wobble*Math.sin(phase*2.3))*dt;else phase+=(Math.PI*1.5-phase%(Math.PI*2)+Math.PI*2)%(Math.PI*2)*Math.min(1,dt*7);
      if(!run&&before>0&&Math.sin(phase)<=0){cycles++;[0,.1,.2].forEach(d=>P.tone(1180,.06,'square',.045,0,d))}
      if(!run&&cycles>=5&&gap()===0){gone=true;P.note(P.T('車開走了','Train left'),W/2,300,'#fff',28);P.over();return}
      if(run){run.t+=dt;
        if(!run.in&&run.t>=.27){const room=gap()-BODY;
          if(room<0){stuck=1;P.burst(W/2,DOOR.y+DOOR.h-40,['#ffd23f','#fff','#d8321f'],24,240);P.over();return}
          run.in=true;const tight=room<26,pts=tight?3:room<52?2:1;n++;P.add(pts);P.note(tight?P.T('極限！+3','So tight! +3'):'+'+pts,W/2,150,tight?'#ffd23f':'#fff',tight?32:26);P.good(pts*3)}
        if(run.in&&run.t>.85){run=null;slide=-1}}
    },
    draw(g,t){
      g.fillStyle='#dfe5ea';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#cfd7de';for(let x=-20;x<W+20;x+=40)g.fillRect(x,-110,2,230);for(let y=-90;y<120;y+=30)g.fillRect(-20,y,W+40,2);
      box(70,18,260,46,8,'#0f1222');P.text(gone?P.T('列車已開出','Departed'):slide?P.T('列車即將到站','Train arriving'):gap()>0&&Math.cos(phase)<0?P.T('請勿靠近車門','Stand clear of the doors'):P.T('請先讓乘客下車','Let passengers off first'),200,42,17,gone||(!slide&&Math.cos(phase)<0)?'#ff8a7a':'#ffd23f','center',700);
      g.fillStyle='#262c3a';g.fillRect(-20,100,W+40,262);
      const open=gap(),x=slide;g.save();g.translate(x,0);
      box(-40,112,W+80,246,22,'#eef1f4');g.fillStyle=LINE[train];g.fillRect(-40,298,W+80,20);g.fillStyle='#c3cbd5';g.fillRect(-40,342,W+80,14);
      [[2,58],[340,58]].forEach(([wx,ww],k)=>{box(wx,158,ww,92,12,'#31506b');box(wx+5,163,ww-10,82,9,'#7fb4d1');dot(wx+22+k*8,214,12,'#2b3a4d');box(wx+8+k*8,226,29,24,9,'#2b3a4d')});
      // Interior, then the runner once inside, then the doors on top
      box(200-MAX/2-6,DOOR.y-8,MAX+12,DOOR.h+16,8,'#aeb8c4');g.save();g.beginPath();g.rect(200-MAX/2,DOOR.y,MAX,DOOR.h);g.clip();g.fillStyle='#fff2cf';g.fillRect(200-MAX/2,DOOR.y,MAX,DOOR.h);g.fillStyle='#d9c28f';g.fillRect(200-MAX/2,DOOR.y+140,MAX,40);g.fillStyle='#e98a15';g.fillRect(200-MAX/2,DOOR.y+84,MAX,16);[-34,0,34].forEach(a=>{g.fillStyle='#8c97a6';g.fillRect(199+a,DOOR.y,2.5,20);g.strokeStyle='#8c97a6';g.lineWidth=3;g.beginPath();g.arc(200+a,DOOR.y+27,7,0,6.3);g.stroke()});
      if(run?.in||slide<0)me(200,DOOR.y+DOOR.h-14,.86);
      const leaf=(MAX-open)/2;[[200-MAX/2,1],[200+MAX/2-leaf,-1]].forEach(([lx,dir])=>{g.fillStyle='#dfe5ea';g.fillRect(lx,DOOR.y,leaf,DOOR.h);if(leaf>16)box(dir>0?lx+leaf-Math.min(leaf-6,46)-6:lx+6,DOOR.y+20,Math.min(leaf-12,46),72,8,'#7fb4d1');g.fillStyle='#0f1222';g.fillRect(dir>0?lx+leaf-4:lx,DOOR.y,4,DOOR.h);g.fillStyle=LINE[train];g.fillRect(lx,DOOR.y+122,leaf,20)});g.restore();
      const warn=!slide&&Math.cos(phase)<0&&open>0;dot(200,DOOR.y-20,7,warn&&Math.sin(t*22)>0?'#ff3b2f':'#7d2a25');g.restore();
      g.fillStyle='#b8a78a';g.fillRect(-20,360,W+40,H);g.fillStyle='#a6957a';for(let y=430;y<H+110;y+=56)g.fillRect(-20,y,W+40,2);for(let k=-3;k<5;k++){g.beginPath();g.moveTo(200+k*66,360);g.lineTo(200+k*123,H+140);g.strokeStyle='#a6957a';g.lineWidth=2;g.stroke()}g.fillStyle='#ffd23f';g.fillRect(-20,372,W+40,18);g.fillStyle='#d6a800';for(let k=0;k<26;k++)dot(k*16+4,381,3.4,'#d6a800');
      if(!(run?.in)&&slide>=0){const p=run?Math.min(1,run.t/.27):0,y=START-(START-(DOOR.y+DOOR.h+34))*p;g.beginPath();g.ellipse(200,y+6,26,7,0,0,6.3);g.fillStyle='#0f122233';g.fill();me(200,y,1-.1*p,stuck)}
      if(n===0&&!run&&!slide)P.text(P.T('門開夠闊就點','Tap when it is wide enough'),200,612,17,'#3b3323','center',700);
    },
    peek:()=>({gap:gap(),phase,rate,run,slide,BODY})
  };
});
