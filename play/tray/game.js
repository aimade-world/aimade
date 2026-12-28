'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,BASE=500;
  let bx,px,tx,tv,next,bump,said,sayX,fallen;
  const n=()=>Math.min(9,3+Math.floor(P.score/4)),L=()=>50+n()*24,pull=()=>Math.min(14,6+P.score*.1);
  return {hover:true,
    reset(){bx=px=tx=W/2;tv=rand(-8,8);next=3;bump=rand(2,3.5);said=0;sayX=0;fallen=0},
    move(x){px=clamp(x,50,W-50)},
    update(dt){
      if(P.keys.ArrowLeft)px=clamp(px-330*dt,50,W-50);if(P.keys.ArrowRight)px=clamp(px+330*dt,50,W-50);
      bx+=(px-bx)*Math.min(1,dt*14);said-=dt;
      // The top of the stack keeps falling away from the hand. Get the hand back under it.
      tv+=pull()*(tx-bx)*dt;tv*=1-.5*dt;tx+=tv*dt;
      if((bump-=dt)<=0){const s=Math.random()<.5?-1:1;tv+=s*Math.min(80,26+P.score*1.8);bump=rand(1.6,3.2);said=.8;sayX=clamp(bx-s*96,70,W-70);P.tone(200,.08,'square',.05)}
      if((next-=dt)<=0){next=3;P.add(1);P.good(P.score%8);P.note(P.T('送到 +1','Served +1'),bx,BASE-L()-64,'#ffd23f',22)}
      if(Math.abs(tx-bx)>L()*.62){fallen=tx>bx?1:-1;P.over()}
    },
    after(dt){tv+=fallen*900*dt;tx+=tv*dt},
    draw(g,t){
      g.fillStyle='#7c1a12';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#8f2318';for(let i=0;i<6;i++)g.fillRect(i*80-20,-110,40,H+220);
      for(let i=0;i<5;i++){const x=40+i*80;g.strokeStyle='#3a0805';g.lineWidth=2;g.beginPath();g.moveTo(x,-110);g.lineTo(x,40);g.stroke();dot(x,58,18,'#ffcf5c');dot(x,58,9,'#fff3c4')}
      for(const [x,y] of [[70,250],[330,300],[90,400]]){g.beginPath();g.ellipse(x,y,58,22,0,0,6.3);g.fillStyle='#f4e9d2';g.fill();box(x-6,y,12,60,0,'#5d452f');dot(x-16,y-6,10,'#d9a25a');dot(x+14,y-4,8,'#fff')}
      g.fillStyle='#4a0d12';g.fillRect(-20,BASE+96,W+40,200);
      const k=n(),lean=tx-bx,danger=Math.abs(lean)/(L()*.62);
      // The waiter, the tray, then the steamers leaning from the hand to the top.
      g.strokeStyle='#fff';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(bx-22,BASE+66);g.lineTo(bx-36,BASE+12);g.moveTo(bx+22,BASE+66);g.lineTo(bx+36,BASE+12);g.stroke();box(bx-26,BASE+56,52,90,16,'#fff');box(bx-13,BASE+62,26,84,6,'#1c1a26');dot(bx-36,BASE+8,8,'#ffd2ad');dot(bx+36,BASE+8,8,'#ffd2ad');dot(bx,BASE+38,17,'#ffd2ad');g.beginPath();g.arc(bx,BASE+34,17.5,3.3,6.1);g.fillStyle='#1c1a26';g.fill();box(bx-52,BASE-4,104,10,5,'#c9ced6');
      for(let i=0;i<k;i++){const x=bx+lean*(i+.5)/k,y=BASE-26-i*24;box(x-38,y,76,22,6,'#a86a2c');box(x-38,y,76,8,4,'#e9bd7a');box(x-38,y+12,76,3,0,'#8f5a22')}
      const topX=bx+lean,topY=BASE-26-k*24;box(topX-40,topY+10,80,12,6,'#e9bd7a');dot(topX,topY+8,7,'#8f5a22');
      if(danger>.55&&!fallen)P.text('!',topX,topY-22,34,'#ffd23f');
      if(said>0){box(sayX-52,BASE-40,104,34,12,'#fff');P.text(P.T('借借！','Coming through!'),sayX,BASE-23,P.en?12:16,'#2b2440')}
      if(P.score<1)P.text(P.T('手要追住最頂那一籠','Keep your hand under the top steamer'),W/2,150,16,'#fff7e6');
    },
    peek:()=>({tx,bx,tv,L:L()})
  };
});
