'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,X=90,GY=520;
  let y,vy,air,jumps,hold,obs,next,lives,safe,run;
  const speed=()=>Math.min(460,230+P.score*3);
  function spawn(){const r=Math.random(),k=P.score>=12&&r<.25?'sign':r<.6?'puddle':'cone';obs.push({x:W+70,k,w:k==='puddle'?rand(60,100):k==='sign'?96:28})}
  // A puddle catches feet on the ground, a cone catches low feet, a hanging sign catches anyone in the air.
  const hits=o=>{const d=Math.abs(o.x-X);return o.k==='puddle'?d<o.w/2-8&&!air:o.k==='cone'?d<26&&y>GY-34:d<o.w/2+10&&y<GY-10};
  function jump(){if(jumps>=2)return;vy=jumps?-480:-560;jumps++;air=true;hold=true;P.tone(jumps>1?620:480,.08,'triangle',.08)}
  return {
    reset(){y=GY;vy=0;air=false;jumps=0;hold=false;obs=[];next=1.1;lives=3;safe=0;run=0},
    tap(){jump()},release(){hold=false},
    key(k,again){if(!again&&[' ','ArrowUp','Enter'].includes(k))jump()},
    update(dt){
      const v=speed();run+=dt*v/26;safe-=dt;
      if(air){vy+=(hold&&vy<0||P.keys[' ']&&vy<0?950:1700)*dt;y+=vy*dt;if(y>=GY){y=GY;air=false;jumps=0;vy=0}}
      if((next-=dt)<=0){spawn();next=rand(.78,1.25)}
      obs=obs.filter(o=>{
        o.x-=v*dt;
        if(!o.hit&&safe<=0&&hits(o)){o.hit=true;lives--;safe=1;P.bad();P.shake(6);P.note(o.k==='puddle'?P.T('踩水氹 −1','Splash −1'):o.k==='cone'?P.T('撞雪糕筒 −1','Hit a cone −1'):P.T('撞招牌 −1','Hit the sign −1'),X+60,GY-110,'#ffb3a6',20);if(lives<=0)P.over()}
        if(!o.done&&o.x<X-o.w/2-20){o.done=true;if(!o.hit){P.add(1);P.tone(600,.04,'triangle',.06)}}
        return o.x>-80});
    },
    draw(g,t){
      g.fillStyle='#16233b';g.fillRect(-20,-110,W+40,H+220);
      for(let i=0;i<8;i++){const h=180+(i*83)%200,x=((i*70-run*4)%560+560)%560-70;g.fillStyle='#1d2f4a';g.fillRect(x,GY-h,60,h);g.fillStyle=['#ff4fa3','#38e1ff','#ffd23f'][i%3];g.globalAlpha=.75;g.fillRect(x+40,GY-h+30+i%4*26,14,58);g.globalAlpha=1}
      g.fillStyle='#2a3348';g.fillRect(-20,GY,W+40,300);g.fillStyle='#ffffff18';for(let i=0;i<8;i++)g.fillRect(((i*71-run*26)%568+568)%568-60,GY+26+i%3*30,60,4);
      g.strokeStyle='#cfe6ff50';g.lineWidth=2;for(let i=0;i<22;i++){const p=P.calm?0:(t*520+i*61)%700,x=(i*47)%W,yy=p-60;g.beginPath();g.moveTo(x,yy);g.lineTo(x-8,yy+22);g.stroke()}
      obs.forEach(o=>{
        if(o.k==='puddle'){g.beginPath();g.ellipse(o.x,GY+6,o.w/2,9,0,0,6.3);g.fillStyle='#5aa8e8';g.fill();g.beginPath();g.ellipse(o.x-o.w*.12,GY+4,o.w*.22,3,0,0,6.3);g.fillStyle='#b9dcff';g.fill()}
        else if(o.k==='cone'){g.fillStyle='#ff7a1f';g.beginPath();g.moveTo(o.x,GY-38);g.lineTo(o.x+13,GY);g.lineTo(o.x-13,GY);g.fill();box(o.x-8,GY-22,16,7,0,'#fff');box(o.x-18,GY-4,36,7,3,'#ff7a1f')}
        else{box(o.x-3,-110,6,GY-28,0,'#3a3f4d');box(o.x-o.w/2,GY-118,o.w,56,8,'#e2371f');box(o.x-o.w/2+6,GY-112,o.w-12,44,5,null,'#ffd23f',3);P.text(P.T('小心','MIND'),o.x,GY-90,18,'#ffd23f')}});
      // The runner in a yellow raincoat. Blinks for a moment after a hit.
      if(safe<=0||Math.floor(t*14)%2){const s=air?0:Math.sin(run)*9;g.strokeStyle='#1c6fa8';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(X-5,y-14);g.lineTo(X-5-s,y);g.moveTo(X+5,y-14);g.lineTo(X+5+s,y);g.stroke();box(X-15,y-44,30,34,10,'#ffd23f');dot(X,y-52,13,'#ffd2ad');g.beginPath();g.arc(X,y-55,14,3.14,0);g.fillStyle='#ffd23f';g.fill();dot(X+5,y-52,2.4,'#1c1a26')}
      P.hearts(lives);if(P.score<3)P.text(P.T('點一下跳，空中可以再跳一次','Tap to jump. You can jump once more in the air'),W/2,600,P.en?13:15,'#fff');
    },
    peek:()=>({y,vy,air,jumps,obs,X,GY,v:speed()})
  };
});
