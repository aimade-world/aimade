'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,pick}=P,SLOT=Array.from({length:9},(_,i)=>({x:82+i%3*118,y:252+(i/3|0)*132}));
  let pop,lives,wait,slap;
  function spawn(){
    const f=SLOT.map((_,i)=>i).filter(i=>!pop[i]);if(!f.length)return;
    const s=P.score,r=Math.random(),k=s>=3&&r<.2?'good':s>=15&&r<.45?'tough':'bad',life=Math.max(.55,1.7-s*.014);
    pop[pick(f)]={k,t:life,life,hp:k==='tough'?2:1,hurt:0};
  }
  const lose=(x,y)=>{lives--;P.bad();P.shake(6);P.note('−1',x,y-56,'#ffb3a6',30);if(lives<=0)P.over()};
  // A paper figure, feet at +44. Pale ones are villains, dark ones need two hits, golden ones are friends.
  function paper(p){
    const [a,b,ink]=p.k==='good'?['#ffd23f','#e2371f','#7c1a12']:p.k==='tough'?['#4a4168','#17122e','#ff8a7a']:['#f4efe2','#2b2440','#2b2440'];
    g.lineJoin='round';g.lineCap='round';g.lineWidth=4;g.strokeStyle=b;g.fillStyle=a;
    g.beginPath();g.moveTo(-15,-14);g.lineTo(-38,-2);g.lineTo(-34,10);g.lineTo(-17,4);g.lineTo(-24,44);g.lineTo(24,44);g.lineTo(17,4);g.lineTo(34,10);g.lineTo(38,-2);g.lineTo(15,-14);g.closePath();g.fill();g.stroke();
    g.beginPath();g.arc(0,-30,19,0,6.2832);g.fill();g.stroke();
    g.strokeStyle=ink;g.lineWidth=3;g.beginPath();
    if(p.k==='good'){g.arc(-7,-32,3,Math.PI,0);g.moveTo(4,-32);g.arc(7,-32,3,Math.PI,0);g.moveTo(-7,-25);g.quadraticCurveTo(0,-18,7,-25)}
    else{g.moveTo(-12,-38);g.lineTo(-4,-34);g.moveTo(12,-38);g.lineTo(4,-34);g.moveTo(-7,-21);g.quadraticCurveTo(0,-27,7,-21)}
    g.stroke();if(p.k!=='good'){dot(-7,-30,2.2,ink);dot(7,-30,2.2,ink)}
    if(P.en)P.text(p.k==='good'?'★':'✕',0,22,24,ink);else{P.text(p.k==='good'?'貴':'小',0,13,19,ink);P.text('人',0,32,16,ink)}
  }
  return {
    reset(){pop=[];lives=3;wait=.6;slap=null},
    tap(x,y){
      slap={x,y,t:.2};const i=SLOT.findIndex((s,i)=>pop[i]&&Math.abs(x-s.x)<56&&y>s.y-62&&y<s.y+60),p=pop[i];
      if(!p){P.tone(170,.05,'square',.04);return}
      const s=SLOT[i];
      if(p.k==='good'){pop[i]=null;P.burst(s.x,s.y,['#ffd23f','#e2371f'],14);lose(s.x,s.y);return}
      if(--p.hp>0){p.hurt=.16;P.tone(240,.07,'square',.07);P.note(P.T('再打！','Again!'),s.x,s.y-60,'#fff',20);return}
      pop[i]=null;P.add(p.k==='tough'?2:1);P.good(P.score%8);P.burst(s.x,s.y,p.k==='tough'?['#4a4168','#ff8a7a','#fff']:['#f4efe2','#fff','#c9c2ae'],16,200);if(p.k==='tough')P.note('+2',s.x,s.y-60,'#ffd23f',26);
    },
    update(dt){
      if(slap&&(slap.t-=dt)<=0)slap=null;
      if((wait-=dt)<0){spawn();wait=Math.max(.3,1.05-P.score*.011)*rand(.8,1.2)}
      pop.forEach((p,i)=>{if(!p||lives<=0)return;p.hurt-=dt;if((p.t-=dt)>0)return;pop[i]=null;if(p.k!=='good'){P.note(P.T('走了','Got away'),SLOT[i].x,SLOT[i].y-30,'#fff',18);lose(SLOT[i].x,SLOT[i].y)}});
    },
    draw(g,t){
      g.fillStyle='#2a2347';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#17122e';g.fillRect(-20,-110,W+40,196);
      for(let x=-20;x<W+20;x+=40){g.fillStyle=(x/40&1)?'#ffd23f':'#17122e';g.beginPath();g.moveTo(x,86);g.lineTo(x+40,86);g.lineTo(x+28,100);g.lineTo(x-12,100);g.fill()}
      g.fillStyle='#342c57';g.fillRect(-20,100,34,700);g.fillRect(W-14,100,34,700);g.fillStyle='#211a3d';g.fillRect(-20,606,W+40,150);
      [70,200,330].forEach((x,k)=>{const s=P.calm?0:Math.sin(t*2+k)*4;g.strokeStyle='#5b1410';g.lineWidth=3;g.beginPath();g.moveTo(x,100);g.lineTo(x+s,124);g.stroke();g.beginPath();g.ellipse(x+s,144,15,19,0,0,6.3);g.fillStyle='#ff4a2e';g.fill();g.beginPath();g.ellipse(x+s,144,7,19,0,0,6.3);g.fillStyle='#ff8a5c';g.fill();box(x+s-7,123,14,5,2,'#ffd23f');box(x+s-7,161,14,5,2,'#ffd23f')});
      P.text(P.T('打小人','SLIPPER SMASH'),W/2,46,26,'#ffd23f');P.text(P.T('金色的貴人不要打','Leave the golden ones alone'),W/2,190,15,'#b7aed6',undefined,700);
      SLOT.forEach((s,i)=>{box(s.x-48,s.y+40,96,22,8,'#4b4174');box(s.x-40,s.y+34,80,10,5,'#5d528c');const p=pop[i];if(!p)return;const k=Math.max(0,Math.min(1,(p.life-p.t)/.12,p.t/.12));g.save();g.translate(s.x+(p.hurt>0?rand(-4,4):0),s.y);g.scale(k,k);paper(p);g.restore()});
      if(slap){const k=1+slap.t*2;g.save();g.translate(slap.x,slap.y);g.rotate(-.5);g.scale(k,k);box(-17,-34,34,68,16,'#e2371f');box(-13,-30,26,60,13,'#ff8a5c');g.strokeStyle='#fff';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-13,-4);g.quadraticCurveTo(0,-22,13,-4);g.stroke();g.restore()}
      P.hearts(lives);
    },
    peek:()=>({pop,SLOT,lives})
  };
});
