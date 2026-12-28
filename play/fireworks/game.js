'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,pick}=P,BASE=566,HUES=[['#ff5fb0','#ffd1e8'],['#ffd23f','#fff3c4'],['#38e1ff','#d6f8ff'],['#7be07b','#dcffdc'],['#ff7a3d','#ffd9c4'],['#b18cff','#e8dcff']];
  let rockets,lives,wait,booms;
  const launch=()=>{const x=rand(50,W-50);rockets.push({x0:x+rand(-46,46),x,y1:rand(120,330),t:0,T:Math.max(.95,1.7-P.score*.012),c:pick(HUES)})};
  // A rocket climbs, hangs for a moment at its ring, then fizzles out.
  const pos=(r,t=r.t)=>{const k=Math.max(0,Math.min(1,t/r.T)),e=1-(1-k)*(1-k),late=Math.max(0,t-r.T-.3);return {x:r.x0+(r.x-r.x0)*e,y:BASE+(r.y1-BASE)*e+late*late*260}};
  return {
    reset(){rockets=[];booms=[];lives=3;wait=.5},
    tap(x,y){
      let best=null,d=54;for(const r of rockets){if(r.t>r.T+.4)continue;const p=pos(r),k=Math.hypot(p.x-x,p.y-y);if(k<d){d=k;best=r}}
      if(!best){P.tone(170,.04,'square',.03);return}
      const p=pos(best),top=best.t>=best.T*.86;rockets.splice(rockets.indexOf(best),1);P.add(top?2:1);booms.push({x:p.x,y:p.y,c:best.c,t:0,big:top});
      P.burst(p.x,p.y,[best.c[0],best.c[1],'#fff'],top?34:14,top?300:170);P.tone(top?180:240,.3,'sawtooth',.07,60);P.good(top?9:2);if(top)P.note(P.T('最高點 +2','At the top +2'),p.x,p.y-40,'#ffd23f',22);
    },
    update(dt){
      if((wait-=dt)<0){launch();wait=Math.max(.42,1.15-P.score*.01)*rand(.7,1.3)}
      rockets=rockets.filter(r=>{if((r.t+=dt)<r.T+.85)return true;if(lives>0){lives--;P.bad();P.shake(5);P.note(P.T('沒有開花 −1','Fizzled −1'),r.x,pos(r).y-20,'#ffb3a6',20);if(lives<=0)P.over()}return false});
      booms=booms.filter(b=>(b.t+=dt)<.7);
    },
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,BASE);sky.addColorStop(0,'#070a24');sky.addColorStop(1,'#231a4d');g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);
      for(let i=0;i<34;i++)dot((i*113)%W,(i*71)%420-60,i%5?1:1.8,'#ffffff70');
      for(let i=0;i<9;i++){const h=70+(i*53)%110,x=i*48-14;g.fillStyle='#120e33';g.fillRect(x,BASE-h,42,h);g.fillStyle='#ffcf6b';for(let r=0;r<h/20-1;r++)if((i*3+r*7)%5<2)g.fillRect(x+8+(r%2)*18,BASE-h+9+r*20,6,8)}
      g.fillStyle='#0b2545';g.fillRect(-20,BASE,W+40,200);g.fillStyle='#ffffff14';for(let i=0;i<10;i++)g.fillRect((i*83)%W,BASE+12+i*7,36,2);
      box(70,BASE-6,60,12,4,'#3a2a1a');box(270,BASE-6,60,12,4,'#3a2a1a');
      booms.forEach(b=>{const k=b.t/.7,n=b.big?18:10,len=(b.big?92:46)*(1-(1-k)*(1-k));g.globalAlpha=1-k;g.lineCap='round';g.lineWidth=b.big?4:3;for(let i=0;i<n;i++){const a=i/n*6.2832,c=Math.cos(a),s=Math.sin(a);g.strokeStyle=b.c[i%2];g.beginPath();g.moveTo(b.x+c*len*.45,b.y+s*len*.45+k*k*20);g.lineTo(b.x+c*len,b.y+s*len+k*k*34);g.stroke()}g.globalAlpha=1});
      rockets.forEach(r=>{
        const p=pos(r),q=pos(r,r.t-.1),k=Math.min(1,r.t/r.T),gone=r.t>r.T+.3;
        if(!gone){g.beginPath();g.arc(r.x,r.y1,13+(1-k)*42,0,6.3);g.strokeStyle=r.c[0];g.globalAlpha=.35+k*.5;g.lineWidth=k>=.86?5:2.5;g.stroke();g.globalAlpha=1}
        g.globalAlpha=gone?.35:1;g.strokeStyle=r.c[1];g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(q.x,q.y);g.lineTo(p.x,p.y);g.stroke();dot(p.x,p.y,gone?4:7,r.c[0]);dot(p.x,p.y,3,'#fff');g.globalAlpha=1});
      P.hearts(lives);
    },
    peek:()=>({rockets,pos,lives})
  };
});
