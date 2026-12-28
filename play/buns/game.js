'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,BY=556;
  let bx,tx,buns,lives,wait,lastX;
  const lose=(why,x)=>{lives--;P.bad();P.shake(6);P.note(why+' −1',clamp(x,90,W-90),470,'#ffb3a6',22);if(lives<=0)P.over()};
  // The next bun never lands further away than the bag can travel in the time between the two.
  function spawn(gap){
    const s=P.score,r=Math.random(),k=s>=8&&r<.22?'bad':r<.32?'gold':'bun',reach=250*gap+60;
    lastX=clamp(lastX+rand(-reach,reach),40,W-40);buns.push({x:lastX,y:150,k,v:Math.min(430,190+s*3.2)*(k==='gold'?1.25:1),r:rand(0,6)});
  }
  function bun(b){
    g.save();g.translate(b.x,b.y);g.rotate(Math.sin(b.r)*.25);
    if(b.k==='bad'){dot(0,0,19,'#3a2a1a');dot(-5,-5,6,'#5d452f');g.strokeStyle='#8c93a3';g.lineWidth=3;g.beginPath();g.moveTo(-6,-22);g.quadraticCurveTo(-14,-32,-4,-40);g.moveTo(8,-22);g.quadraticCurveTo(0,-32,10,-40);g.stroke()}
    else{dot(0,2,20,b.k==='gold'?'#d9a400':'#e6d7c3');dot(0,0,19,b.k==='gold'?'#ffd23f':'#fffaf2');dot(-6,-7,5,'#ffffffc0');box(-8,-6,16,14,3,null,'#e2371f',3);dot(0,1,2.6,'#e2371f')}
    g.restore();
  }
  return {hover:true,
    reset(){bx=tx=lastX=W/2;buns=[];lives=3;wait=.8},
    move(x){tx=clamp(x,44,W-44)},
    update(dt){
      if(P.keys.ArrowLeft)tx=clamp(tx-460*dt,44,W-44);if(P.keys.ArrowRight)tx=clamp(tx+460*dt,44,W-44);
      bx+=(tx-bx)*Math.min(1,dt*18);
      if((wait-=dt)<=0){wait=Math.max(.4,1.05-P.score*.012)*rand(.85,1.15);spawn(wait)}
      buns=buns.filter(b=>{
        b.y+=b.v*dt;b.r+=dt*3;
        if(b.y>BY-18&&b.y<BY+16&&Math.abs(b.x-bx)<48){
          if(b.k==='bad')lose(P.T('燒焦包','Burnt bun'),b.x);
          else{const n=b.k==='gold'?3:1;P.add(n);P.good(n*3+P.score%5);P.note('+'+n,b.x,BY-44,'#ffd23f',n>1?30:24);P.burst(b.x,BY-10,['#fffaf2','#ffd23f','#e2371f'],n*6,140)}
          return false}
        if(b.y>H+30){if(b.k==='bun')lose(P.T('跌了一個','Dropped one'),b.x);return false}
        return true});
    },
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,H);sky.addColorStop(0,'#151a3d');sky.addColorStop(1,'#3b2a5c');g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);
      for(let i=0;i<9;i++){const x=i*50-8,s=P.calm?0:Math.sin(t*2+i)*2;g.strokeStyle='#00000055';g.lineWidth=2;g.beginPath();g.moveTo(x,-110);g.lineTo(x+s,20+i%3*18);g.stroke();dot(x+s,34+i%3*18,12,i%2?'#e2371f':'#ffcf5c')}
      // The bun tower the buns tumble from.
      g.fillStyle='#5d452f';g.beginPath();g.moveTo(W/2,60);g.lineTo(W/2+62,176);g.lineTo(W/2-62,176);g.fill();
      for(let r=0;r<7;r++)for(let c=0;c<=r;c++){const x=W/2+(c-r/2)*17,y=76+r*15;dot(x,y,8.5,'#fffaf2');dot(x,y,2,'#e2371f')}
      box(W/2-80,172,160,12,4,'#3a2a1a');
      g.fillStyle='#2a1f3d';g.fillRect(-20,BY+34,W+40,200);
      buns.forEach(bun);
      // The red, white and blue bag.
      g.save();g.translate(bx,BY);g.beginPath();g.moveTo(-50,-12);g.lineTo(50,-12);g.lineTo(42,40);g.lineTo(-42,40);g.closePath();g.fillStyle='#f4f4f8';g.fill();g.clip();g.fillStyle='#d32f2f';for(let i=-3;i<4;i+=2)g.fillRect(i*17-6,-12,12,52);g.fillStyle='#2a6fc4';for(let i=-2;i<4;i+=2)g.fillRect(i*17-2,-12,4,52);g.fillRect(-50,10,100,5);g.restore();
      g.strokeStyle='#f4f4f8';g.lineWidth=5;g.beginPath();g.arc(bx-22,BY-14,13,3.14,0);g.stroke();g.beginPath();g.arc(bx+22,BY-14,13,3.14,0);g.stroke();
      P.hearts(lives);
    },
    peek:()=>({buns,bx,BY})
  };
});
