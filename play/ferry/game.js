'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,SHIP=100,SEA=404,LEN=124;
  let x,v,from,pier,zone,time,hold,still,cur,foam,won;
  // x is the ferry's gangway in world units. The camera keeps it at SHIP on screen.
  function next(){const s=P.score;from=x;pier=x+rand(520,820);zone=Math.max(40,92-s*2.2);cur=s<4?0:-rand(8,Math.min(34,8+s*1.2));still=0}
  const sx=w=>SHIP+w-x;
  return {
    reset(){x=0;v=0;time=25;hold=false;foam=[];won=0;next()},
    tap(){hold=true},release(){hold=false},key(){},
    update(dt){
      const on=hold||P.keys[' ']||P.keys.ArrowRight;time-=dt;won-=dt;v+=((on?175:0)-v*.95+cur)*dt;x+=v*dt;
      if(on&&Math.random()<dt*24)foam.push({x:x-LEN/2-4,y:rand(-4,8),t:.8});foam=foam.filter(f=>(f.t-=dt)>0);
      const off=x-pier;
      if(Math.abs(off)<zone/2&&Math.abs(v)<30){if((still+=dt)>.6){const best=Math.abs(off)<zone*.2;P.add(best?2:1);time=Math.min(25,time+Math.max(3,8-P.score*.35));P.good(best?10:4);P.note(best?P.T('正中 +2','Dead centre +2'):P.T('泊好了 +1','Docked +1'),SHIP,SEA-120,'#ffd23f',24);P.burst(SHIP,SEA-30,['#ffd23f','#fff','#7fe0c8'],best?20:12);won=.8;next()}}
      else still=0;
      if(off>zone/2+60){time-=5;P.bad();P.shake(6);P.note(P.T('衝過頭了 −5 秒','Overshot −5s'),SHIP,SEA-120,'#ffb3a6',22);next()}
      if(time<=0)P.over();
    },
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,SEA);sky.addColorStop(0,'#0c1445');sky.addColorStop(1,'#4a2f73');g.fillStyle=sky;g.fillRect(-20,-110,W+40,SEA+110);dot(318,96,26,'#fff3c9');
      // Skyline: two layers that slide past at different speeds.
      for(const [k,c,h0] of [[.12,'#1d1a4d',150],[.3,'#131038',100]]){const o=-((x*k)%60);for(let i=-1;i<9;i++){const n=Math.floor(x*k/60)+i,h=h0*(.45+((n*7919)%13+13)%13/13*.75),bx=o+i*60;g.fillStyle=c;g.fillRect(bx,SEA-h,52,h);g.fillStyle='#ffcf6b';for(let r=0;r<h/22-1;r++)if(((n*31+r*17)%5+5)%5<2)g.fillRect(bx+10+(r%2)*22,SEA-h+10+r*22,7,9)}}
      g.fillStyle='#0b3a5a';g.fillRect(-20,SEA,W+40,H+120);g.strokeStyle='#ffffff26';g.lineWidth=2;g.lineCap='round';
      for(let r=0;r<7;r++){const o=-((x*(1+r*.08)+(P.calm?0:t*14))%64);for(let i=-1;i<8;i++){g.beginPath();g.moveTo(o+i*64+r*23%40,SEA+26+r*34);g.lineTo(o+i*64+r*23%40+22,SEA+26+r*34);g.stroke()}}
      if(cur<0){g.globalAlpha=.5;for(let i=0;i<3;i++)P.text('◀',300-i*30-(P.calm?0:(t*40)%30),SEA+70,18,'#9fe0ff');g.globalAlpha=1;P.text(P.T('逆流','Head current'),330,SEA+98,14,'#9fe0ff',undefined,700)}
      // The pier and its landing zone.
      const px=sx(pier);if(px<W+140){box(px-zone/2-40,SEA-30,zone+80,22,4,'#7a4a24');for(const a of [-zone/2-30,0,zone/2+30])box(px+a-5,SEA-10,10,60,3,'#5b3a1e');box(px-zone/2,SEA-36,zone,10,3,'#ffd23f');box(px-zone*.2,SEA-36,zone*.4,10,3,'#7be07b');box(px-40,SEA-92,80,56,6,'#e8dcc0');box(px-48,SEA-104,96,16,5,'#b3261e');P.text(P.T('碼頭','PIER'),px,SEA-64,18,'#26304f')}
      // The ferry.
      const bob=P.calm?0:Math.sin(t*2)*2;foam.forEach(f=>{g.globalAlpha=f.t;dot(sx(f.x)-(.8-f.t)*30,SEA+6+f.y,5,'#fff');g.globalAlpha=1});
      g.save();g.translate(SHIP,SEA+bob);g.fillStyle='#0f7a5c';g.beginPath();g.moveTo(-LEN/2,-16);g.lineTo(LEN/2,-16);g.lineTo(LEN/2-14,12);g.lineTo(-LEN/2+10,12);g.closePath();g.fill();box(-LEN/2+6,-40,LEN-18,26,5,'#fff7e6');for(let i=0;i<6;i++)box(-LEN/2+14+i*16,-34,10,12,2,'#ffcf6b');box(-LEN/2+16,-56,LEN-44,18,5,'#fff7e6');box(-8,-78,18,24,3,'#0f7a5c');box(-8,-78,18,7,2,'#ffd23f');
      g.fillStyle='#ffd23f';g.beginPath();g.moveTo(-7,-28);g.lineTo(7,-28);g.lineTo(0,-18);g.fill();g.restore();
      if(still>0){box(SHIP-30,SEA-110,60,9,4,'#0000004d');box(SHIP-30,SEA-110,60*Math.min(1,still/.6),9,4,'#7be07b')}
      // Distance left and the time bar.
      P.meter(time/25,time<7?'#ff5a5a':'#ffd23f',26);const left=Math.max(0,pier-x-zone/2),p=clamp((x-from)/(pier-from),0,1);
      box(30,64,W-60,8,4,'#ffffff30');box(W-52,58,22,20,4,'#ffd23f');dot(30+p*(W-82),68,9,'#7be07b');P.text(won>0?P.T('開往下一個碼頭','On to the next pier'):left>0?P.T(`距離碼頭 ${Math.round(left/4)} 米`,`${Math.round(left/4)} m to the pier`):P.T('停定！','Hold it there!'),W/2,100,18,'#fff');
    },
    peek:()=>({x,v,pier,zone,cur,still})
  };
});
