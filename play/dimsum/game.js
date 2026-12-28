'use strict';
Play(P=>{
  const {W,H,g,box,dot,pick}=P,SIDE=[['gow','bao'],['siu','tart']],ROW=[[440,1.3],[348,1.02],[272,.84],[210,.68],[160,.56]];
  let line,fly,time,flip,swapAt,flash,slide;
  // White pieces start on the left and yellow ones on the right; flip is 1 while the baskets are swapped.
  const kinds=()=>P.score>=25?['gow','siu','bao','tart']:['gow','siu'],sideOf=k=>(SIDE[0].includes(k)?0:1)^flip;
  function food(k,x,y,s){
    g.save();g.translate(x,y);g.scale(s,s);
    if(k==='gow'){g.beginPath();g.ellipse(0,6,25,19,0,Math.PI,0);g.closePath();g.fillStyle='#fdf6f0';g.fill();g.beginPath();g.ellipse(0,4,15,9,0,Math.PI,0);g.fillStyle='#ffc9b8';g.fill();g.strokeStyle='#d9c9be';g.lineWidth=2;for(const a of [-14,-7,0,7,14]){g.beginPath();g.moveTo(a,-11+Math.abs(a)*.3);g.lineTo(a*1.25,-3);g.stroke()}}
    if(k==='siu'){g.beginPath();g.moveTo(-20,-9);g.lineTo(-15,20);g.lineTo(15,20);g.lineTo(20,-9);g.closePath();g.fillStyle='#ffd83d';g.fill();g.strokeStyle='#d9a400';g.lineWidth=2;for(const a of [-9,0,9]){g.beginPath();g.moveTo(a,-6);g.lineTo(a*.75,19);g.stroke()}g.beginPath();g.ellipse(0,-10,20,10,0,0,6.3);g.fillStyle='#f0a58a';g.fill();dot(0,-12,5,'#ff6a1f')}
    if(k==='bao'){dot(0,0,23,'#fffaf0');g.fillStyle='#b8402a';g.beginPath();g.moveTo(0,-10);g.lineTo(5,-3);g.lineTo(12,0);g.lineTo(5,4);g.lineTo(0,11);g.lineTo(-5,4);g.lineTo(-12,0);g.lineTo(-5,-3);g.closePath();g.fill();g.strokeStyle='#e8dcc8';g.lineWidth=2;g.beginPath();g.arc(0,0,23,.5,2.6);g.stroke()}
    if(k==='tart'){dot(0,0,23,'#d9a05b');dot(0,0,17,'#ffd84a');dot(-5,-5,5,'#fff3a8');g.strokeStyle='#b97d3a';g.lineWidth=2;for(let a=0;a<12;a++){g.beginPath();g.moveTo(Math.cos(a*.524)*18,Math.sin(a*.524)*18);g.lineTo(Math.cos(a*.524)*23,Math.sin(a*.524)*23);g.stroke()}}
    g.restore();
  }
  const send=d=>{
    const k=line.shift();line.push(pick(kinds()));slide=1;
    if(sideOf(k)===d){
      P.add(1);time=Math.min(10,time+Math.max(.3,.55-P.score*.004));P.tone(d?660:520,.06,'triangle',.1);fly.push({k,d,t:0});
      if(P.score>=swapAt){flip^=1;swapAt=P.score+10+Math.floor(Math.random()*6);flash=1;P.good(8);P.note(P.T('換邊！','Swap!'),W/2,300,'#ffd23f',34)}
    }else{time-=2.5;P.bad();P.shake(6);P.note(P.T('放錯 −2.5 秒','Wrong −2.5s'),W/2,300,'#ffb3a6',22)}
  };
  function basket(x,d){
    box(x-58,486,116,70,14,'#c98a45');box(x-58,486,116,14,7,'#a86c2e');box(x-58,524,116,10,0,'#a86c2e');box(x-50,474,100,16,8,'#e8c58a');
    const mine=kinds().filter(k=>sideOf(k)===d);box(x-52,572,104,50,14,flash>0?'#ffd23f':'#fff7e6');mine.forEach((k,i)=>food(k,x+(i-(mine.length-1)/2)*44,598,.72));
    P.text(d?'▶':'◀',x,452,24,'#ffffff80');
  }
  return {
    reset(){line=Array.from({length:5},()=>pick(['gow','siu']));fly=[];time=10;flip=0;swapAt=12;flash=0;slide=0},
    tap(x){send(x<W/2?0:1)},
    key(k,again){if(again)return;if(k==='ArrowLeft')send(0);if(k==='ArrowRight')send(1)},
    update(dt){
      time-=dt*(1+Math.min(1,P.score*.008));flash=Math.max(0,flash-dt*1.4);slide=Math.max(0,slide-dt*9);
      fly=fly.filter(f=>(f.t+=dt*5)<1);if(time<=0)P.over();
    },
    draw(g){
      g.fillStyle='#7a3b1d';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#8f4a26';for(let y=-100;y<760;y+=44)g.fillRect(-20,y,W+40,3);
      box(138,96,124,400,22,'#e8c58a');box(148,106,104,380,16,'#f6e3b8');
      for(let i=ROW.length-1;i>=0;i--){const a=ROW[i],b=ROW[i+1]||[120,.46],y=a[0]+(b[0]-a[0])*slide,s=a[1]+(b[1]-a[1])*slide;g.globalAlpha=i===4?1-slide:1;food(line[i],W/2,y,s*1.25);g.globalAlpha=1}
      basket(70,0);basket(330,1);
      fly.forEach(f=>{const x=W/2+(f.d?130:-130)*f.t,y=440+56*f.t-Math.sin(f.t*Math.PI)*70;food(f.k,x,y,1.4-f.t*.6)});
      P.meter(time/10,time<3?'#ff5a5a':'#ffd23f',38);
    },
    peek:()=>({line,flip,time,sideOf})
  };
});
