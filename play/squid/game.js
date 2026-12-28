'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,X=W/2,TOP=140,SEA=154;
  let y,down,sq,jel,got,time,spawn,sting,clock;
  const add=()=>{const dir=Math.random()<.5?1:-1,deep=rand(0,1),big=deep>.72;sq.push({x:dir>0?-30:W+30,y:214+deep*370,v:dir*(rand(46,96)+Math.min(60,P.score*1.5))*(big?.8:1),big,ph:rand(0,6)})};
  const jelly=()=>{const dir=Math.random()<.5?1:-1;jel.push({x:dir>0?-30:W+30,y:rand(240,560),v:dir*rand(22,44),ph:rand(0,6)})};
  function squid(s,x,y){
    const k=s.big?1.5:1,f=s.v>0?1:-1;g.save();g.translate(x,y);g.scale(f*k,k);
    g.globalAlpha=.22;dot(0,0,22,'#ffd9e6');g.globalAlpha=1;g.strokeStyle=s.big?'#ffb199':'#ffd9e6';g.lineWidth=2.5;g.lineCap='round';
    for(const a of [-5,-1.6,1.6,5]){g.beginPath();g.moveTo(-10,a);g.quadraticCurveTo(-18,a+Math.sin(s.ph+a)*4,-26,a*1.4);g.stroke()}
    g.beginPath();g.ellipse(4,0,15,9,0,0,6.3);g.fillStyle=s.big?'#ffb199':'#ffd9e6';g.fill();g.beginPath();g.moveTo(12,-8);g.lineTo(22,0);g.lineTo(12,8);g.closePath();g.fill();
    dot(-6,-3,2.6,'#1c1a26');dot(-6,3,2.6,'#1c1a26');g.restore();
  }
  return {
    reset(){y=TOP;down=false;sq=[];jel=[];got=[];time=30;spawn=0;sting=0;clock=0;for(let i=0;i<4;i++){add();sq[i].x=rand(30,W-30)}},
    tap(){down=true},release(){down=false},key(){},
    update(dt){
      clock+=dt;time-=dt;sting-=dt;y=clamp(y+(down||P.keys[' ']||P.keys.ArrowDown?250:-290)*dt,TOP,612);
      if((spawn-=dt)<0){spawn=rand(.5,1.1);if(sq.length<7)add();if(jel.length<Math.min(5,1+Math.floor(P.score/8)))jelly()}
      sq=sq.filter(s=>{s.x+=s.v*dt;s.ph+=dt*6;if(got.length<3&&sting<=0&&Math.abs(s.x-X)<(s.big?26:20)&&Math.abs(s.y-y)<(s.big?24:18)){got.push(s);P.tone(620+got.length*120,.08,'triangle',.1);return false}return s.x>-50&&s.x<W+50});
      jel=jel.filter(j=>{j.x+=j.v*dt;j.ph+=dt*2;const jy=j.y+Math.sin(j.ph)*26;
        if(sting<=0&&y>TOP+10&&Math.abs(j.x-X)<24&&Math.abs(jy-y)<26){sting=1.2;time-=6;got=[];P.bad();P.shake(7);P.note(P.T('被水母螫到 −6 秒','Stung! −6s'),X,y-30,'#e0b3ff',20)}
        return j.x>-50&&j.x<W+50});
      if(y<=TOP&&got.length){const n=got.length,pts=n*(n+1)/2+got.filter(s=>s.big).length;P.add(pts);time=Math.min(30,time+pts*Math.max(.25,1.4-P.score*.012));P.good(n*3);P.note('+'+pts,X,TOP-40,'#ffd23f',30);P.burst(X,TOP,['#fff','#ffd23f','#9fe0ff'],12+n*4);got=[]}
      if(time<=0)P.over();
    },
    draw(g,t){
      g.fillStyle='#0b1030';g.fillRect(-20,-110,W+40,SEA+110);for(let i=0;i<26;i++)dot((i*97)%W,(i*53)%130-40,i%4?1:1.7,'#ffffff90');dot(330,40,22,'#fff3c9');dot(322,34,22,'#0b1030');
      for(let i=0;i<14;i++)dot(10+i*30,SEA-4,1.6,i%3?'#ffcf6b':'#9fe0ff');
      const sea=g.createLinearGradient(0,SEA,0,H);sea.addColorStop(0,'#0e4468');sea.addColorStop(1,'#04121f');g.fillStyle=sea;g.fillRect(-20,SEA,W+40,H+120);
      g.fillStyle='#fff0a00f';g.beginPath();g.moveTo(X-30,SEA);g.lineTo(X+30,SEA);g.lineTo(X+190,H+110);g.lineTo(X-190,H+110);g.fill();
      const bob=P.calm?0:Math.sin(t*1.6)*2;
      g.strokeStyle='#ffffff90';g.lineWidth=1.5;g.beginPath();g.moveTo(X,TOP-22+bob);g.lineTo(X,y);g.stroke();
      jel.forEach(j=>{const jy=j.y+Math.sin(j.ph)*26;g.globalAlpha=.85;g.strokeStyle='#d9b3ff';g.lineWidth=2.5;g.lineCap='round';for(const a of [-10,-3.5,3.5,10]){g.beginPath();g.moveTo(j.x+a,jy+2);g.quadraticCurveTo(j.x+a+Math.sin(j.ph*2+a)*5,jy+16,j.x+a,jy+28);g.stroke()}g.beginPath();g.ellipse(j.x,jy+2,19,17,0,Math.PI,0);g.closePath();g.fillStyle='#b06cff';g.fill();g.beginPath();g.ellipse(j.x,jy,10,8,0,Math.PI,0);g.fillStyle='#e6ccff';g.fill();g.globalAlpha=1});
      sq.forEach(s=>squid(s,s.x,s.y));
      got.forEach((s,i)=>squid({...s,v:1},X+(i-(got.length-1)/2)*20,y+20+(s.big?6:0)));
      box(X-4,y-12,8,22,4,sting>0?'#b06cff':'#ff5fb0');dot(X,y-6,2.4,'#fff');g.strokeStyle='#dfe5ee';g.lineWidth=2;g.beginPath();g.moveTo(X-7,y+6);g.lineTo(X-3,y+12);g.moveTo(X+7,y+6);g.lineTo(X+3,y+12);g.stroke();
      // The boat and its lamp sit on top of the water line.
      g.save();g.translate(X,SEA+bob);g.fillStyle='#7a4a24';g.beginPath();g.moveTo(-74,-20);g.lineTo(74,-20);g.lineTo(56,6);g.lineTo(-56,6);g.closePath();g.fill();box(-74,-24,148,7,3,'#a86c2e');box(-34,-50,46,28,5,'#e8dcc0');box(-26,-44,14,12,2,'#26304f');
      g.strokeStyle='#3a2a1a';g.lineWidth=3;g.beginPath();g.moveTo(34,-22);g.lineTo(34,-66);g.lineTo(0,-36);g.stroke();g.globalAlpha=.25;dot(34,-70,26,'#fff3a8');g.globalAlpha=1;dot(34,-70,9,'#fff8cf');g.restore();
      P.meter(time/30,time<8?'#ff5a5a':'#9fe0ff',-6+16);
    },
    peek:()=>({y,sq,jel,got,X,TOP})
  };
});
