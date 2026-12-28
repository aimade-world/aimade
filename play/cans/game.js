'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,COLS=6,CW=60,CH=28,X0=20,Y0=64,PY=586,R=9,TOP=50,LIMIT=472,TINT=['#e2371f','#1f9d55','#ff9a1f','#2a6fc4'];
  let cans,off,px,ball,lives,wait,next,spin;
  const speed=()=>Math.min(560,330+P.score*1.5),width=()=>Math.max(60,88-P.score*.1),gap=()=>Math.max(3.4,7.5-P.score*.02);
  // A silver can takes two hits. They turn up more often as the score climbs.
  const row=()=>Array.from({length:COLS},()=>Math.random()<.15?null:Math.random()<Math.min(.3,.04+P.score*.002)?{k:4,hp:2}:{k:Math.floor(rand(0,4)),hp:1});
  function launch(){const a=rand(-.5,.5),s=speed();ball.vx=s*Math.sin(a);ball.vy=-s*Math.cos(a);ball.stuck=false;P.tone(420,.06,'triangle',.08)}
  function hitCan(){
    const r0=Math.floor((ball.y-Y0-off)/CH),c0=Math.floor((ball.x-X0)/CW);
    for(let r=r0-1;r<=r0+1;r++)for(let c=c0-1;c<=c0+1;c++){
      const can=cans[r]?.[c];if(!can)continue;
      const x=X0+c*CW+2,y=Y0+r*CH+off+2,nx=clamp(ball.x,x,x+CW-4),ny=clamp(ball.y,y,y+CH-4),dx=ball.x-nx,dy=ball.y-ny;
      if(dx*dx+dy*dy>=R*R)continue;
      if(Math.abs(dx)>Math.abs(dy))ball.vx=Math.sign(dx)*Math.abs(ball.vx);else if(dy)ball.vy=Math.sign(dy)*Math.abs(ball.vy);else ball.vy=-ball.vy;
      if(--can.hp<=0){cans[r][c]=null;P.add(1);P.tone(520+c*40,.06,'triangle',.08);P.burst(x+CW/2,y+CH/2,[can.k<4?TINT[can.k]:'#c9ced6','#fff'],8,150)}else P.tone(240,.05,'square',.05);
      return true;
    }
    return false;
  }
  return {
    hover:true,
    reset(){cans=Array.from({length:5},row);off=0;px=W/2;ball={x:px,y:PY-R-7,vx:0,vy:0,stuck:true};lives=3;wait=.9;next=gap();spin=0},
    tap(){if(ball.stuck)launch()},
    move(x){px=clamp(x,width()/2,W-width()/2)},
    update(dt){
      const pw=width(),k=(P.keys.ArrowRight?1:0)-(P.keys.ArrowLeft?1:0);if(k)px+=k*520*dt;px=clamp(px,pw/2,W-pw/2);
      off=Math.min(0,off+CH*5*dt);if((next-=dt)<=0){cans.unshift(row());off=-CH;next=gap();P.tone(150,.12,'sine',.08)}
      while(cans.length&&cans.at(-1).every(c=>!c))cans.pop();
      if(Y0+cans.length*CH+off>LIMIT){P.note(P.T('罐堆到線了','The cans reached the line'),W/2,LIMIT-30,'#ffb3a6',22);P.over();return}
      if(ball.stuck){ball.x=px;ball.y=PY-R-7;if((wait-=dt)<=0)launch();return}
      const s=speed();spin+=dt*ball.vx/20;
      // The ball moves a few pixels at a time, so it cannot pass through a can between two frames.
      for(let left=s*dt;left>0;left-=5){
        const d=Math.min(5,left),n=Math.hypot(ball.vx,ball.vy)||1;if(Math.abs(ball.vy)<n*.28)ball.vy=(ball.vy<0?-1:1)*n*.28;
        const m=Math.hypot(ball.vx,ball.vy);ball.vx*=s/m;ball.vy*=s/m;ball.x+=ball.vx/s*d;ball.y+=ball.vy/s*d;
        if(ball.x<R){ball.x=R;ball.vx=Math.abs(ball.vx)}else if(ball.x>W-R){ball.x=W-R;ball.vx=-Math.abs(ball.vx)}
        if(ball.y<TOP+R){ball.y=TOP+R;ball.vy=Math.abs(ball.vy)}
        if(ball.vy>0&&ball.y>PY-R-6&&ball.y<PY+6&&Math.abs(ball.x-px)<pw/2+R){const a=clamp((ball.x-px)/(pw/2),-1,1)*1.05;ball.vx=s*Math.sin(a);ball.vy=-s*Math.cos(a);ball.y=PY-R-6;P.tone(300,.05,'triangle',.07)}
        if(ball.y>H+40){lives--;P.bad();P.shake(6);if(lives<=0){P.over();return}ball.stuck=true;wait=.9;return}
        hitCan();
      }
    },
    draw(g,t){
      g.fillStyle='#1b2440';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#232e52';for(let i=0;i<7;i++)g.fillRect(-20,TOP+i*96,W+40,48);
      g.fillStyle='#0f1730';g.fillRect(-20,-110,W+40,TOP+110);
      g.strokeStyle='#ff5a5a90';g.lineWidth=2;g.setLineDash([8,8]);g.beginPath();g.moveTo(0,LIMIT);g.lineTo(W,LIMIT);g.stroke();g.setLineDash([]);
      cans.forEach((line,r)=>line.forEach((can,c)=>{if(!can)return;const x=X0+c*CW+2,y=Y0+r*CH+off+2,w=CW-4,h=CH-4,col=can.k<4?TINT[can.k]:can.hp>1?'#c9ced6':'#8f97a6';
        box(x,y,w,h,7,col);box(x+8,y+7,w-16,h-14,3,can.k<4?'#fff':'#eef1f4');box(x+4,y+3,w-8,3,2,'#ffffff70');if(can.k===4&&can.hp<2){g.strokeStyle='#5d6779';g.lineWidth=2;g.beginPath();g.moveTo(x+18,y+4);g.lineTo(x+26,y+12);g.lineTo(x+20,y+h-4);g.stroke()}}));
      const pw=width();box(px-pw/2,PY-6,pw,13,6,'#f3dcaa');box(px-pw/2,PY+2,pw,5,3,'#c9a86a');
      // The red and white striped plastic ball every playground has.
      g.save();g.translate(ball.x,ball.y);g.rotate(spin);dot(0,0,R,'#e2371f');g.strokeStyle='#fff';g.lineWidth=2.5;for(const a of [-.9,0,.9]){g.beginPath();g.ellipse(0,0,R*Math.abs(Math.sin(a))+.5,R,0,-1.57,1.57,a<0);g.stroke()}g.restore();
      P.hearts(lives,3,28,26);
      if(P.score<4)P.text(P.T('左右拖動木板接波，打走汽水罐','Drag the board to keep the ball up and clear the cans'),W/2,614,P.en?12:14,'#cfd8ff');
    },
    peek:()=>({ball,px,cans,PY,LIMIT,rows:cans.length})
  };
});
