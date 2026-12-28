'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P;
  let phase,timer,limit,lives,react,bait,dim,rest,tick,walk;
  const arm=()=>{phase='wait';timer=rand(1.1,3.2);limit=Math.max(.28,.7-P.score*.012);bait=P.score>=5&&Math.random()<.45?rand(.4,timer-.35):0;dim=0;tick=0};
  const lose=why=>{lives--;P.bad();P.shake(6);P.note(why+' −1',W/2,446,'#ffb3a6',22);if(lives<=0)P.over();else{phase='rest';rest=.9}};
  function man(x,y,on,c,go){
    g.fillStyle=on?c:'#3a3f4d';g.strokeStyle=g.fillStyle;g.lineCap='round';g.lineWidth=13;g.beginPath();g.arc(x,y-42,13,0,6.3);g.fill();
    g.beginPath();g.moveTo(x,y-22);g.lineTo(x,y+14);if(go){g.moveTo(x,y+14);g.lineTo(x-18,y+46);g.moveTo(x,y+14);g.lineTo(x+16,y+46);g.moveTo(x,y-14);g.lineTo(x-20,y+4);g.moveTo(x,y-14);g.lineTo(x+20,y-2)}else{g.moveTo(x-5,y+14);g.lineTo(x-5,y+46);g.moveTo(x+5,y+14);g.lineTo(x+5,y+46);g.moveTo(x-14,y-14);g.lineTo(x-14,y+10);g.moveTo(x+14,y-14);g.lineTo(x+14,y+10)}g.stroke();
  }
  return {
    reset(){lives=3;walk=0;arm()},
    tap(){
      if(phase==='wait')lose(P.T('衝紅燈','Jumped the red'));
      else if(phase==='go'){const fast=react<.22,n=fast?2:1;P.add(n);P.good(fast?10:4);walk=1;P.note((fast?P.T('閃電 ','Lightning '):'')+react.toFixed(2)+P.T(' 秒 +',' s +')+n,W/2,446,fast?'#ffd23f':'#7be07b',22);phase='rest';rest=.7}
    },
    update(dt){
      walk=Math.max(0,walk-dt*1.6);
      if(phase==='wait'){
        timer-=dt;dim-=dt;if((tick-=dt)<=0){tick=1;P.tone(760,.03,'square',.03)}
        // A flicker of the red man is not a green light.
        if(bait&&timer<=bait){bait=0;dim=.2;P.tone(900,.05,'square',.04)}
        if(timer<=0){phase='go';react=0;tick=0;P.tone(1250,.07,'square',.06)}
      }else if(phase==='go'){if((tick-=dt)<=0){tick=.12;P.tone(1250,.02,'square',.03)}if((react+=dt)>limit)lose(P.T('太慢了','Too slow'))}
      else if(phase==='rest'&&(rest-=dt)<=0)arm();
    },
    draw(g,t){
      g.fillStyle='#22364c';g.fillRect(-20,-110,W+40,H+220);for(let i=0;i<7;i++){const h=150+(i*71)%170;g.fillStyle='#1a2a3d';g.fillRect(i*62-20,360-h,54,h);g.fillStyle='#ffcf6b';for(let r=0;r<4;r++)if((i+r)%3)g.fillRect(i*62-8+r%2*22,372-h+r*30,8,10)}
      g.fillStyle='#3a3f4d';g.fillRect(-20,360,W+40,400);g.fillStyle='#b9becb';g.fillRect(-20,516,W+40,300);g.fillStyle='#ffd23f';for(let i=0;i<7;i++)g.fillRect(-10+i*62,380,40,122);
      box(W/2-8,300,16,230,0,'#1c1a26');box(W/2-74,44,148,292,24,'#1c1a26');box(W/2-62,56,124,128,16,'#0b0f18');box(W/2-62,196,124,128,16,'#0b0f18');
      const go=phase==='go',red=phase==='wait'&&dim<=0||phase==='rest'&&!walk;
      man(W/2,128,red,'#ff4a3d',false);man(W/2,268,go||walk>0,'#3dff8a',true);
      if(go){box(W/2-62,340,124,8,4,'#0b0f18');box(W/2-62,340,124*Math.max(0,1-react/limit),8,4,'#3dff8a')}
      for(let i=0;i<4;i++){const x=70+i*86,y=560-walk*46-(i%2)*8;box(x-13,y,26,40,10,['#e2371f','#ffd23f','#38a3ff','#c79bff'][i]);dot(x,y-12,12,'#ffd2ad')}
      P.hearts(lives);if(P.score<3)P.text(P.T('綠公仔一亮就點','Tap the moment the green man lights up'),W/2,618,16,'#2b2440');
    },
    peek:()=>({phase,react,limit})
  };
});
