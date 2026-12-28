'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,FH=86,CAP=4,SHIRT=['#e2371f','#ffd23f','#38a3ff','#c79bff','#7be07b','#ff9a5c'];
  const FY=f=>570-f*FH,name=f=>f?String(f):'G';
  let pos,dest,state,door,riders,waiting,lives,wait;
  const lose=(f)=>{lives--;P.bad();P.shake(5);P.note(P.T('等太久，走了 −1','Gave up waiting −1'),250,FY(f)-30,'#ffb3a6',18);if(lives<=0)P.over()};
  function spawn(){
    const free=[0,1,2,3,4,5].filter(f=>waiting.filter(w=>w.f===f).length<3);if(!free.length)return;
    const f=P.pick(free);let to;do to=Math.floor(rand(0,6));while(to===f);const max=Math.max(9,15-P.score*.08);
    waiting.push({f,to,pat:max,max,c:P.pick(SHIRT)});
  }
  // Doors open: riders for this floor get out, then whoever is waiting gets in while there is room.
  function arrive(){
    const f=Math.round(pos),out=riders.filter(r=>r.to===f).length;riders=riders.filter(r=>r.to!==f);
    if(out){P.add(out);P.good(out*3+P.score%5);P.note('+'+out,56,FY(f)-48,'#ffd23f',28)}
    waiting=waiting.filter(w=>w.f!==f||riders.length>=CAP||!riders.push(w));
  }
  const send=f=>{dest=clamp(f,0,5);if(state!=='move'){if(dest!==Math.round(pos))state='move';else{state='door';door=.3;arrive()}}};
  function person(x,y,c,to,k){box(x-12,y-14,24,36,9,c);dot(x,y-26,11,'#ffd2ad');box(x+14,y-41,28,24,7,'#fff','#2b2440',2);P.text(name(to),x+28,y-28,15,'#2b2440');if(k!==undefined){box(x-14,y+26,28,5,2,'#00000040');box(x-14,y+26,28*Math.max(0,k),5,2,k<.3?'#ff5a5a':'#7be07b')}}
  return {
    reset(){pos=dest=0;state='idle';door=0;riders=[];waiting=[];lives=3;wait=.6},
    tap(x,y){send(Math.round((570-y)/FH))},
    key(k,again){if(again)return;const n='g12345'.indexOf(k.toLowerCase());if(n>=0)send(n);else if(k==='0')send(0);else if(k==='ArrowUp')send(dest+1);else if(k==='ArrowDown')send(dest-1)},
    update(dt){
      if((wait-=dt)<=0){spawn();wait=Math.max(1.15,3-P.score*.04)*rand(.8,1.2)}
      waiting=waiting.filter(w=>(w.pat-=dt)>0||(lose(w.f),false));
      if(state==='move'){const d=dest-pos,s=2.8*dt;if(Math.abs(d)<=s){pos=dest;state='door';door=.35;arrive();P.tone(880,.08,'sine',.08)}else pos+=Math.sign(d)*s}
      else if(state==='door'){if((door-=dt)<=0)state=dest!==Math.round(pos)?'move':'idle'}
      else if(waiting.some(w=>w.f===pos)&&riders.length<CAP)arrive();
    },
    draw(g,t){
      g.fillStyle='#e9e4d8';g.fillRect(-20,-110,W+40,H+220);box(8,84,96,534,10,'#3a3f4d');
      for(let f=0;f<6;f++){const y=FY(f);box(104,y+38,W-104,6,0,'#b9b1a0');box(110,y-42,W-124,78,10,f===dest&&state==='move'?'#fff3c4':'#f6f2e8');dot(W-40,y,22,f===dest?'#ffd23f':'#d9d2c2');P.text(name(f),W-40,y+1,22,'#2b2440');
        waiting.filter(w=>w.f===f).forEach((w,i)=>person(136+i*60,y+2,w.c,w.to,w.pat/w.max))}
      const y=FY(pos),open=state==='door'||state==='idle';
      box(16,y-40,80,78,8,'#c9ced6');box(22,y-34,68,66,5,open?'#fffaf0':'#8c93a3');if(!open)box(55,y-34,2,66,0,'#5d6779');
      riders.forEach((r,i)=>{box(27+i%2*32,y-28+(i/2|0)*30,26,24,7,r.c);P.text(name(r.to),40+i%2*32,y-15+(i/2|0)*30,15,'#2b2440')});
      g.strokeStyle='#8c93a3';g.lineWidth=3;g.beginPath();g.moveTo(56,84);g.lineTo(56,y-40);g.stroke();
      P.hearts(lives,3,28,40);P.text(P.T(`車廂 ${riders.length}/${CAP}`,`In the lift ${riders.length}/${CAP}`),W-24,40,16,'#2b2440','right');
      if(P.score<2)P.text(P.T('點樓層：白色牌子是乘客要去的樓層','Tap a floor. The white tag is where each rider wants to go'),W/2,66,P.en?12:14,'#5d6779');
    },
    peek:()=>({pos,dest,state,waiting,riders,CAP})
  };
});
