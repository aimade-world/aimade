'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,pick,clamp}=P,ROW=322,X=W/2,KINDS=['ball','siu','crab','tofu'];
  let items,order,step,lives,time,limit,thrust,hit,wave;
  function snack(k,x,y,s=1){
    g.save();g.translate(x,y);g.scale(s,s);
    if(k==='ball'){dot(0,0,21,'#f3b23a');dot(-3,-3,17,'#ffd06a');g.strokeStyle='#b9701a';g.lineWidth=3;for(const a of [-7,1,9]){g.beginPath();g.arc(a,4,9,.3,1.6);g.stroke()}}
    if(k==='siu'){g.beginPath();g.moveTo(-19,-9);g.lineTo(-14,19);g.lineTo(14,19);g.lineTo(19,-9);g.closePath();g.fillStyle='#ffd83d';g.fill();g.strokeStyle='#d9a400';g.lineWidth=2;for(const a of [-9,0,9]){g.beginPath();g.moveTo(a,-6);g.lineTo(a*.75,18);g.stroke()}g.beginPath();g.ellipse(0,-10,19,10,0,0,6.3);g.fillStyle='#f0a58a';g.fill();dot(0,-12,5,'#ff6a1f')}
    if(k==='crab'){box(-21,-14,42,28,9,'#fff4ec');box(-21,-14,42,11,6,'#ff5238');g.strokeStyle='#ffc6b8';g.lineWidth=2;for(const a of [-9,2,12]){g.beginPath();g.moveTo(a,-2);g.lineTo(a-3,13);g.stroke()}}
    if(k==='tofu'){box(-19,-19,38,38,7,'#c98a45');box(-15,-15,30,30,5,'#e8b672');[[-7,-6],[6,-8],[8,6],[-6,8]].forEach(p=>dot(p[0],p[1],2.6,'#b87a37'))}
    g.restore();
  }
  const newOrder=()=>{const n=P.score<3?3:P.score<9?4:5;order=Array.from({length:n},()=>pick(KINDS));step=0;limit=Math.max(6.5,14-P.score*.35)+(n-3);time=limit};
  const lose=(x,y)=>{lives--;P.bad();P.shake(6);P.note('−1',x,y,'#ffb3a6',30);if(lives<=0)P.over()};
  const speed=()=>Math.min(300,96+P.score*8);
  const spawn=x=>items.push({x,k:Math.random()<.46?order[step]:pick(KINDS)});
  return {
    reset(){items=[];lives=3;thrust=0;hit=false;wave=0;newOrder();for(let x=W+30;x<W+360;x+=80)spawn(x)},
    tap(){if(thrust<=0){thrust=.24;hit=false;P.tone(330,.07,'square',.05,520)}},
    update(dt){
      wave+=dt;items.forEach(i=>i.x-=speed()*dt);items=items.filter(i=>i.x>-40);const edge=Math.max(...items.map(i=>i.x),0);if(edge<W+40)spawn(edge+80);
      if(thrust>0){thrust-=dt;if(!hit&&thrust<.15){hit=true;const i=items.findIndex(i=>Math.abs(i.x-X)<27);
        if(i>=0){const got=items[i];items.splice(i,1);
          if(got.k===order[step]){step++;P.good(step);P.burst(X,ROW,['#ffd06a','#fff'],8,120);if(step===order.length){P.add(1);P.note(P.T('好！','Nice!'),X,250,'#ffd83d',34);P.burst(X,480,['#ffd83d','#ff5238','#fff'],22,220);newOrder()}}
          else lose(X,ROW-40)}
        else P.note(P.T('落空','Miss'),X,ROW-40,'#fff',20)}}
      time-=dt;if(time<=0&&lives>0){lose(X,200);if(lives>0)newOrder()}
    },
    draw(g,t){
      g.fillStyle='#5b1410';g.fillRect(-20,-110,W+40,H+220);
      for(let i=0;i<9;i++){g.fillStyle=i%2?'#fff3e0':'#d8321f';g.beginPath();g.roundRect(i*46-8,-110,46,164,[0,0,23,23]);g.fill()}
      [44,356].forEach((x,i)=>{const s=Math.sin(t*1.6+i)*3;g.strokeStyle='#2a0705';g.lineWidth=2;g.beginPath();g.moveTo(x,50);g.lineTo(x+s,84);g.stroke();g.beginPath();g.ellipse(x+s,106,21,24,0,0,6.3);g.fillStyle='#ff4a2e';g.fill();g.beginPath();g.ellipse(x+s,106,10,24,0,0,6.3);g.fillStyle='#ff7a52';g.fill();box(x+s-10,80,20,6,2,'#ffd83d');box(x+s-10,127,20,6,2,'#ffd83d')});
      // Order ticket
      box(86,72,228,112,14,'#fff8ea');P.text(P.T('下一串','Next order'),104,92,14,'#5b1410','left');for(let i=0;i<3;i++)P.text('♥',298-i*20,92,18,i<lives?'#d8321f':'#e3d6bf');
      const gap=Math.min(48,206/order.length),x0=200-gap*(order.length-1)/2;order.forEach((k,i)=>{g.globalAlpha=i<step?.25:1;if(i===step)box(x0+i*gap-22,112,44,46,10,'#ffe48a');snack(k,x0+i*gap,135,.78);g.globalAlpha=1});
      box(100,168,200,7,4,'#eadfca');box(100,168,200*clamp(time/limit,0,1),7,4,time<3?'#d8321f':'#0f7a5c');
      // Steaming tray
      box(-20,ROW-48,W+40,96,0,'#8d949f');box(-20,ROW-39,W+40,78,0,'#f0c987');g.fillStyle='#e2b266';for(let i=0;i<12;i++){const x=((i*44-wave*speed()*.5)%480+480)%480-40;g.beginPath();g.ellipse(x,ROW+(i%3-1)*22,13,4,0,0,6.3);g.fill()}
      g.strokeStyle='#ffffff2e';g.lineWidth=7;g.lineCap='round';for(let i=0;i<5;i++){const x=40+i*80,y=ROW-54-(t*26+i*17)%34;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+10,y-9,x-10,y-18,x,y-27);g.stroke()}
      g.setLineDash([5,6]);g.strokeStyle='#5b141080';g.lineWidth=2;g.beginPath();g.moveTo(X,ROW-36);g.lineTo(X,ROW+36);g.stroke();g.setLineDash([]);
      items.forEach(i=>snack(i.k,i.x,ROW+Math.sin(t*3+i.x*.03)*2));
      // Counter and skewer
      g.fillStyle='#8a4b24';g.fillRect(-20,ROW+48,W+40,H);g.fillStyle='#733b1a';for(let y=ROW+76;y<H+20;y+=38)g.fillRect(-20,y,W+40,3);
      const lift=thrust>0?Math.sin((1-Math.max(0,thrust)/.24)*Math.PI)*92:0,tip=400-lift;box(X-2.5,tip+6,5,230,2,'#f0d9a8');g.beginPath();g.moveTo(X-2.5,tip+8);g.lineTo(X,tip-4);g.lineTo(X+2.5,tip+8);g.fillStyle='#f0d9a8';g.fill();
      order.slice(0,step).forEach((k,i)=>snack(k,X,tip+46+(step-1-i)*39,.92));
      box(X-17,tip+226,34,60,14,'#f2b48c');
      if(P.score<1&&step<1)P.text(P.T('亮起那款來到虛線就點','Tap when it reaches the dashes'),200,612,15,'#ffe9cf','center',700);
    },
    peek:()=>({items,need:order[step],X})
  };
});
