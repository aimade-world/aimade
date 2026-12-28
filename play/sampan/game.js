'use strict';
Play(P=>{
  const {g:c,box:B,dot:D,text:T,T:tr,clamp}=P;
  const tau=Math.PI*2,ink='#172c43',cream='#fff6d7',gold='#ffdf57',red='#d3392e';
  const cargo=['#ef5c51','#ffa834','#46c8aa','#96c5ff','#f193bb','#b598f0'];
  const rail=535,r=10;
  let time,level,bat,aim,x,y,vx,vy,waiting,balls,crates,trail,bounce;
  function load(){
    crates=[];
    for(let j=0;j<4;j++)for(let i=0;i<6;i++){
      crates.push({x:20+i*60,y:193+j*36,w:55,h:29,col:(i+j*2+level)%6,hit:false});
    }
  }
  function serve(){
    waiting=.52;trail=[];x=bat;y=rail-r-4;
    vx=balls%2?-96:96;vy=-330;
  }
  function line(x,y,u,v,f,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke();
  }
  function poly(pts,f,b=ink,w=2){
    c.beginPath();for(const p of pts)c.lineTo(...p);
    c.closePath();c.fillStyle=f;c.fill();if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}
  }
  function curve(x,y,u,v,m,n,f,w){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(u,v,m,n);c.strokeStyle=f;c.lineWidth=w;c.stroke();
  }
  function skyline(t){
    const sky=c.createLinearGradient(0,-90,0,182);
    sky.addColorStop(0,'#594478');sky.addColorStop(.65,'#fa9272');sky.addColorStop(1,'#ffd492');
    c.fillStyle=sky;c.fillRect(-20,-115,440,314);
    D(257,110,58,'#ffe2a54a');D(257,110,41,'#ffec9e');D(257,110,33,'#fff4b6');
    for(let k=0;k<2;k++){
      const x=100+k*32+Math.sin(t)*5,y=79-k*11;
      curve(x-9,y-3,x-3,y-6,x,y+1,ink,2);
      curve(x,y+1,x+3,y-6,x+10,y-4,ink,2);
    }
    for(let j=0;j<2;j++)for(let i=-1;i<17;i++){
      const x=i*30+j*12,y=98+j*39+(i*31+91)%37;
      const f=j?'#344161':'#765077';
      B(x,y,29,184-y,1,f);B(x+6,y-9,13,11,1,f);
      for(let k=0;k<3;k++)for(let l=0;l<3;l++){
        if(y+9+l*11<181)B(x+4+k*8,y+4+l*11,4,6,1,(i+k+l)%3?'#edb773':'#ffe8a1');
      }
    }
    B(32,81,25,103,4,'#515578');B(36,72,17,13,3,'#515578');line(45,57,45,76,'#435371',2);
    for(let i=0;i<3;i++)line(37+i*7,88,37+i*7,180,'#9f94a6',2.2);
    poly([[102,179],[102,90],[138,125],[138,179]],'#36506e',null);
    for(let j=0;j<2;j++){
      line(102,90+j*33,138,125+j*33,'#9fadc0',2);line(102,156-j*33,138,125-j*33,'#9fadc0',2);
    }
    line(102,76,102,166,'#9fadc0',2);
    const sea=c.createLinearGradient(0,176,0,683);
    sea.addColorStop(0,'#4193a4');sea.addColorStop(.52,'#107d89');sea.addColorStop(1,'#064660');
    c.fillStyle=sea;c.fillRect(-25,176,460,594);
    line(0,177,400,177,'#a9dcd5',2);
    for(let j=0;j<22;j++)for(let i=0;i<5;i++){
      const a=(i*103+j*31+Math.sin(t*1.1+j)*8)%470-45,b=188+j*22;
      curve(a,b,a+12,b+5,a+26,b,'#b6e8d642',2.4);
      line(a+28,b,a+39,b-1,'#9ce2cd66',1.7);
    }
    for(let j=0;j<13;j++){
      const u=258+22*Math.sin(t+j),w=18+17*Math.cos(j*2+t);
      line(u-w,185+j*15,u+w,185+j*15,'#fff3a763',2);
    }
    // A junk under red sails crosses the skyline.
    const u=278+Math.sin(t*.5)*20,v=176+Math.sin(t*2)*2;
    c.save();c.translate(u,v);
    line(-6,1,-6,-99,ink,3);line(34,-4,34,-70,ink,2);
    for(const [a,h,w] of [[-5,87,58],[35,61,34]]){
      poly([[a-w,-21],[a-w*.8,-h*.65],[a,-h],[a+4,-18]],'#c83a35',ink,1.9);
      for(let k=1;k<4;k++){
        const d=k/4;
        line(a+3,-18-(h-18)*d,a-(1-d*.84)*w,-20-(h-18)*d,'#792634',1.8);
      }
      line(a+1,-23,a,-h+6,'#ffad5d',2);
    }
    poly([[-69,-16],[-16,-10],[59,-19],[45,0],[-54,0]],'#512d31',ink,2.3);
    line(-54,-9,42,-9,'#fbb861',2);line(-46,4,44,4,'#c2f2dc',2.4);c.restore();
  }
  function container(q){
    const {x,y,w,h,col}=q;
    B(x+2,y+5,w,h,5,'#1038568a');
    B(x,y,w,h,4,cargo[col],ink,2.2);
    B(x+2,y+2,w-4,4,2,'#fff9b788');
    B(x+1,y+h-6,w-2,5,2,'#43182945');
    for(let j=0;j<5;j++){
      const u=x+8+j*10;
      line(u,y+7,u,y+21,'#35243e47',3);
      line(u+2,y+7,u+2,y+20,'#fff8db87',1.7);
    }
    if((q.x+q.y)%7<2){
      B(x+17,y+7,21,14,2,cream,ink,1.3);
      line(x+27,y+10,x+27,y+18,ink,1.5);
      curve(x+22,y+15,x+27,y+23,x+32,y+15,ink,1.6);line(x+24,y+13,x+30,y+13,ink,1.4);
    }
  }
  function lifeRing(x,y,r,t){
    c.save();c.translate(x,y);c.rotate(t);
    D(0,0,r+1.8,ink);D(0,0,r,cream);
    for(let j=0;j<4;j++){
      c.beginPath();c.moveTo(0,0);c.arc(0,0,r,j*tau/4,j*tau/4+.8);
      c.fillStyle='#f44126';c.fill();
    }
    D(0,0,r*.46,ink);D(0,0,r*.28,'#56c2bc');
    c.restore();
  }
  function boat(t){
    c.save();c.translate(bat,rail+Math.sin(t*4)*1.3+bounce*10);
    for(const k of [-1,1]){
      curve(k*16,32,k*43,46,k*68,29,'#93e8d5',3.5);
      curve(k*27,41,k*41,53,k*59,40,'#69c7cd',2);
    }
    B(-49,1,98,19,6,'#ffdf79',ink,3);
    poly([[-53,12],[53,12],[38,38],[-38,38]],'#cc582e',ink,2.8);
    line(-40,19,40,19,'#8b3320',3);line(-33,29,33,29,'#8b3320',2.7);
    B(-24,4,48,25,6,'#ffe0a1',ink,2);
    B(-20,8,17,14,2,'#215773',ink,1.5);B(3,8,17,14,2,'#215773',ink,1.5);
    line(-14,16,-8,11,'#8edece',2);line(8,16,13,11,'#8edece',2);
    for(let k of [-1,1])lifeRing(k*35,22,7,.3);
    B(-51,-2,102,8,3,bounce>0?'#f8fff4':'#ffde46',ink,2.2);c.restore();
  }
  function advance(dt){
    x+=vx*dt;y+=vy*dt;
    if(x<r+4||x>396-r){
      x=clamp(x,r+4,396-r);vx=-vx;P.tone(240,.07,'triangle',.08);
    }
    if(y<r+65){y=r+65;vy=Math.abs(vy)}
    if(vy>0&&y+r>=rail&&y+r<=rail+8&&Math.abs(x-bat)<=56){
      const side=clamp((x-bat)/52,-1,1),theta=side*1.01;
      const speed=Math.min(550,358+7*P.score);
      vx=speed*Math.sin(theta);vy=-speed*Math.cos(theta);y=rail-r-.2;
      bounce=.18;P.tone(430,.12,'triangle',.13,835);P.burst(x,rail,['#b0fff0','#fff'],6,56);
    }
    if(y>584){
      P.burst(x,566,['#7fdadd','#edfff4'],10,75);P.bad();balls++;serve();return;
    }
    for(const q of crates){
      if(q.hit)continue;
      const u=clamp(x,q.x,q.x+q.w),v=clamp(y,q.y,q.y+q.h);
      const dx=x-u,dy=y-v,d2=dx*dx+dy*dy;
      if(d2>=r*r)continue;
      if(Math.abs(dx)>Math.abs(dy))vx=dx<0?-Math.abs(vx):Math.abs(vx);
      else vy=dy<0?-Math.abs(vy):Math.abs(vy);
      q.hit=true;P.add(1);P.tone(478+q.col*43,.089,'triangle',.15,720);
      P.burst(u,v,[cargo[q.col],cream,gold],9,108);
      P.note('+1',q.x+27,q.y+10,'#fffad7',18);
      if(crates.every(a=>a.hit)){
        level++;load();serve();P.good(10);
        P.note(tr('清晒！','All clear!'),200,430,gold,24);
      }
      break;
    }
  }
  return {
    reset(){time=20;level=balls=bounce=0;bat=aim=200;load();serve()},
    hover:true,
    move(u){aim=clamp(u,55,345)},
    update(dt){
      time=Math.max(0,time-dt);bounce=Math.max(0,bounce-dt);
      aim=clamp(aim+dt*360*(Number(!!P.keys.ArrowRight)-Number(!!P.keys.ArrowLeft)),55,345);
      const k=Math.max(1,Math.ceil(dt*180)),step=dt/k;
      for(let n=0;n<k;n++){
        bat+=clamp(aim-bat,-1100*step,1100*step);
        if(waiting>0){waiting-=step;x=bat;y=rail-r-4}
        else advance(step);
      }
      trail.push({x,y});if(trail.length>9)trail.shift();
      if(time<=0)P.over();
    },
    draw(g,t){
      if(P.calm)t=0;
      c.lineCap=c.lineJoin='round';skyline(t);
      for(const q of crates)if(!q.hit)container(q);
      if(!P.calm)trail.forEach((p,i)=>D(p.x,p.y,2+i*.62,'#fff6bc65'));
      if(waiting>0){
        for(let j=1;j<=6;j++)D(x+j*vx*.037,y+j*vy*.037,2.4,'#fff5c1ce');
      }
      lifeRing(x,y,r,t*3);boat(t);
      P.meter(time/20,time<5?'#ff6960':gold,11);
      B(17,29,366,37,15,'#142844e6',ink,1.7);
      T(tr('避風塘','SHELTER'),32,49,16,cream,'left');
      T(tr('貨櫃 '+P.score,P.score+' crates'),200,49,18,gold);
      T(time.toFixed(1)+'s',366,49,18,time<5?'#ff8c7a':cream,'right');
      const hint=waiting>0&&balls?tr('再開波！','New buoy!'):tr('左右拖舢舨，接住救生圈','Drag the boat to return the buoy');
      B(26,588,348,40,14,'#102e46dc','#79c1bb',1.7);
      T(hint,200,609,17,cream);
    }
  };
});
