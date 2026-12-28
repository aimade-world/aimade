'use strict';
Play(P=>{
  const {W,H,g,box,dot}=P,TOP=124,ROW=492,GAP=92,TOL=30,DOWN=640,REACH=ROW-34-TOP;
  let x,ph,y,state,toys,lives,held,belt;
  const mk=x=>{const r=Math.random(),s=P.score;return {x,k:s>=4&&r<.18?'bad':r<.3?'gold':'toy',c:P.pick(['#ff7aa8','#6fb7ff','#8fe08a','#c79bff','#ffb35c']),gone:false}};
  const lose=why=>{lives--;P.bad();P.shake(6);P.note(why+' −1',W/2,220,'#ffb3a6',24);if(lives<=0)P.over()};
  function toy(t,x,y){
    if(t.k==='bad'){dot(x,y,24,'#6f8f2f');g.fillStyle='#4f6b1f';for(let i=0;i<10;i++){const a=i*.628;g.beginPath();g.moveTo(x+Math.cos(a)*18,y+Math.sin(a)*18);g.lineTo(x+Math.cos(a+.3)*31,y+Math.sin(a+.3)*31);g.lineTo(x+Math.cos(a+.6)*18,y+Math.sin(a+.6)*18);g.fill()}dot(x-7,y-3,3,'#1c1a26');dot(x+7,y-3,3,'#1c1a26');return}
    const c=t.k==='gold'?'#ffd23f':t.c;dot(x-17,y-20,10,c);dot(x+17,y-20,10,c);dot(x,y,25,c);dot(x,y+7,11,'#ffffffb0');dot(x-9,y-5,3.4,'#1c1a26');dot(x+9,y-5,3.4,'#1c1a26');dot(x,y+3,3,'#1c1a26');
    if(t.k==='gold'){g.fillStyle='#fff';g.beginPath();for(let i=0;i<10;i++){const a=i*.628-1.57,r=i%2?5:11;g.lineTo(x+Math.cos(a)*r,y-36+Math.sin(a)*r)}g.fill()}
  }
  return {
    reset(){ph=0;x=W/2;y=TOP;state='swing';lives=3;held=null;belt=36;toys=[];for(let i=0;i<6;i++)toys.push(mk(40+i*GAP))},
    tap(){if(state==='swing'){state='down';P.tone(240,.1,'square',.05)}},
    update(dt){
      belt=Math.min(120,36+P.score*1.6);
      for(const t of toys){t.x-=belt*dt;if(t.x<-46)Object.assign(t,mk(t.x+6*GAP))}
      if(state==='swing'){ph+=dt*Math.min(3.3,1.5+P.score*.035);x=W/2+Math.sin(ph)*150}
      else if(state==='down'){
        if((y+=DOWN*dt)<ROW-34)return;y=ROW-34;state='up';
        const t=toys.filter(t=>!t.gone&&Math.abs(t.x-x)<TOL).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];if(t){t.gone=true;held=t;P.tone(520,.08,'triangle',.1)}
      }else if((y-=520*dt)<=TOP){
        y=TOP;state='swing';
        if(!held)lose(P.T('夾空了','Empty claw'));else if(held.k==='bad')lose(P.T('夾到榴槤','That was a durian'));
        else{const n=held.k==='gold'?3:1;P.add(n);P.good(n*3);P.note('+'+n,x,TOP+70,'#ffd23f',30);P.burst(x,TOP+50,[held.k==='gold'?'#ffd23f':held.c,'#fff'],n*8)}
        held=null;
      }
    },
    draw(g,t){
      g.fillStyle='#2a1f4d';g.fillRect(-20,-110,W+40,H+220);box(14,84,W-28,478,26,'#3b2c6b');box(26,96,W-52,454,18,'#1b1436');
      g.fillStyle='#ffffff10';for(let i=0;i<3;i++){g.beginPath();g.moveTo(60+i*110,96);g.lineTo(120+i*110,96);g.lineTo(40+i*110,550);g.lineTo(-20+i*110,550);g.fill()}
      box(26,104,W-52,10,5,'#8c93a3');
      // The belt carries the toys to the left while the claw is on its way down.
      box(26,ROW+26,W-52,24,0,'#4a3f7a');g.fillStyle='#6a5fa0';for(let i=-1;i<9;i++){const bx=26+((i*46-t*belt)%414+414)%414;if(bx<W-40)g.fillRect(bx,ROW+26,14,24)}
      g.save();g.beginPath();g.rect(26,96,W-52,454);g.clip();toys.forEach(o=>{if(!o.gone)toy(o,o.x,ROW)});g.restore();
      g.strokeStyle='#c9ced6';g.lineWidth=4;g.beginPath();g.moveTo(x,108);g.lineTo(x,y);g.stroke();box(x-16,y-6,32,14,5,'#c9ced6');
      const open=held||state==='up'?.25:.75;g.strokeStyle='#c9ced6';g.lineWidth=7;g.lineCap='round';for(const s of [-1,1]){g.beginPath();g.moveTo(x+s*10,y+6);g.lineTo(x+s*(14+open*22),y+24);g.lineTo(x+s*(10+open*8),y+46);g.stroke()}
      if(held)toy(held,x,y+44);
      box(60,574,W-120,40,14,'#e2371f');P.text(P.T('點一下落爪','Tap to drop'),W/2,594,17,'#fff');
      P.hearts(lives,3,30,56);
    },
    peek:()=>({x,y,state,toys,TOL,belt,ph,time:REACH/DOWN})
  };
});
