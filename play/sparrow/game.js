'use strict';
Play(P=>{
  const {g,T,box,clamp}=P, W=9,H=10,S=40,left=20,top=130,tau=Math.PI*2;
  const ink='#3e2931',teal='#096655',cream='#fff4ce',gold='#ffd14a',red='#b93532';
  const dirs=[[1,0],[0,1],[-1,0],[0,-1]], fans=[[1,1],[7,1],[4,3],[1,7],[7,7],[4,8]];
  const X=x=>left+(x+.5)*S,Y=y=>top+(y+.5)*S;
  let flock,previous,food,heading,queue,clock,elapsed,lives,step,pause,point,closed,flash,lastCrash,ended;
  const period=()=>Math.max(.155,.324-.012*P.score);
  function nest(){
    flock=[[3,5],[2,5],[1,5],[0,5]];previous=[];heading=0;queue=[];point=null;step=0;
  }
  function reset(){
    clock=18;elapsed=0;lives=3;pause=.36;flash=0;closed=ended=false;lastCrash=null;
    food=[[6,5],[2,2],[6,8]];nest();
  }
  const has=(a,x,y)=>a.some(p=>p[0]===x&&p[1]===y);
  function refill(){
    const free=[];
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      if(j===5&&i<4||has(flock,i,j)||has(food,i,j)||has(fans,i,j))continue;
      free.push([i,j]);
    }
    // Keep the next tart clear of the bird's beak and the nest.
    const far=free.filter(([x,y])=>Math.abs(x-flock[0][0])+Math.abs(y-flock[0][1])>2);
    food.push(P.pick(far.length?far:free));
  }
  function turn(d){
    if(ended||queue.length>=2)return;
    const tail=queue.length?queue[queue.length-1]:heading;
    if((d-tail)%2!==0)queue.push(d);
  }
  function move(x,y){
    if(!point)return;
    const dx=x-point.x,dy=y-point.y;
    if(Math.max(Math.abs(dx),Math.abs(dy))<17)return;
    turn(Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3));point={x,y};
  }
  function key(k,repeat){
    if(repeat)return;
    const i=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(k);
    if(i>=0)turn(i);
  }
  function finish(){
    if(ended)return;
    ended=true;P.over();
  }
  function crash(x,y,why){
    lives--;flash=.58;lastCrash={x:X(clamp(x,0,W-1)),y:Y(clamp(y,0,H-1))};
    P.note(why,200,306,'#ffefe6',23);
    P.burst(lastCrash.x,lastCrash.y,['#fc7451',cream,gold],14,114);
    if(lives<=0){finish();return}
    P.shake(6);P.bad();nest();pause=.79;
  }
  function hop(){
    if(queue.length)heading=queue.shift();
    const [dx,dy]=dirs[heading];
    let x=flock[0][0]+dx,y=flock[0][1]+dy;
    if(closed&&(x<0||y<0||x>=W||y>=H)){
      crash(x,y,T('撞到圍欄！','Fence!'));return;
    }
    x=(x+W)%W;y=(y+H)%H;
    const eat=food.findIndex(a=>a[0]===x&&a[1]===y);
    if(has(fans,x,y)){crash(x,y,T('撞到風扇！','Watch the fan!'));return}
    if(has(eat<0?flock.slice(0,-1):flock,x,y)){
      crash(x,y,T('撞到自己條尾！','Mind your tail!'));return;
    }
    previous=flock.slice();flock.unshift([x,y]);
    if(eat<0){flock.pop();return}
    food.splice(eat,1);P.add(1);P.good(P.score%8+2);clock+=2;
    P.burst(X(x),Y(y),['#ffb72b','#fff4ae','#f48235'],14,107);
    P.note(T('+1 撻  +2 秒','+1 tart  +2s'),clamp(X(x),90,310),Y(y)-29,gold,18);
    // The oldest chicks leave the nest periodically, keeping long runs playable.
    if(flock.length>=12){
      for(const [a,b] of flock.slice(4))P.burst(X(a),Y(b),[cream,gold],3,70);
      flock.length=4;P.note(T('雀仔飛走喇！','The chicks fly off!'),200,273,'#aaffd0',21);
    }
    refill();
  }
  function update(dt){
    if(ended)return;
    clock=Math.max(0,clock-dt);elapsed+=dt;
    if(clock<=0){P.note(T('夠鐘返巢！','Back to the nest!'),200,301,gold,23);finish();return}
    if(!closed&&elapsed>=10){
      closed=true;P.tone(195,.16,'triangle',.12,124);
      P.note(T('封邊喇！','Fences up!'),200,122,'#ffcf8d',19);
    }
    flash=Math.max(0,flash-dt);
    if(pause>0){pause=Math.max(0,pause-dt);return}
    step+=dt;
    while(step>=period()&&!ended&&!pause){step-=period();hop()}
  }
  function paint(fill,w=0,border=ink){
    if(fill){g.fillStyle=fill;g.fill()}
    if(w){g.lineWidth=w;g.strokeStyle=border;g.stroke()}
  }
  function ellipse(x,y,rx,ry,f,w=0,a=0,b=ink){
    g.beginPath();g.ellipse(x,y,rx,ry,a,0,tau);paint(f,w,b);
  }
  function line(x,y,a,b,w=2,col=ink){
    g.beginPath();g.moveTo(x,y);g.lineTo(a,b);paint(null,w,col);
  }
  function poly(pts,f,w=0,b=ink){
    g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
    g.closePath();paint(f,w,b);
  }
  function txt(s,x,y,n,col,max){
    g.fillStyle=col;g.font='900 '+n+'px "Space Grotesk","Noto Sans TC",system-ui,sans-serif';
    g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,max);
  }
  function star(x,y,r,col){
    poly([x,y-r,x+r*.27,y-r*.25,x+r,y,x+r*.27,y+r*.25,x,y+r,x-r*.27,y+r*.25,x-r,y,x-r*.27,y-r*.25],col);
  }
  function tart(x,y,k,t){
    g.save();g.translate(x,y);g.scale(k,k);
    ellipse(1,5,18,15,'#66362c38');
    g.beginPath();
    for(let i=0;i<100;i++){
      const a=tau*i/100,r=16.3+Math.sin(12*a)*1.2;
      g.lineTo(Math.sin(a)*r,Math.cos(a)*r);
    }
    g.closePath();paint('#ee8834',2.2);
    ellipse(0,-1,14.5,14.4,'#ffe0a4',1.1,0,'#c0651f');
    ellipse(0,-1,11.8,11.5,'#ffb91c',1.5,0,'#e28620');
    ellipse(-2,-4,8.8,7,'#ffdb49');
    ellipse(-5,-7,4,1.9,'#fffbe6',0,-.48);
    for(const [a,b] of [[5,4],[7,0],[0,5]])ellipse(a,b,1.4,1,'#ee9419');
    star(11,-13,4+1.7*Math.sin(5*t),'#fffdec');
    g.restore();
  }
  function bird(x,y,d,k,t,lead){
    g.save();g.translate(x,y);
    if(d===2)g.scale(-1,1);else if(d===1||d===3)g.rotate(d===1?Math.PI/2:-Math.PI/2);
    g.scale(k,k);
    const flap=3*Math.sin(t*14+x*.014);
    poly([-10,2,-23,-3,-22,9,-11,8],'#885132',2);
    ellipse(-6,-6,10,6,lead?'#75402d':'#c78c54',2,.32);
    ellipse(-1,2,17.4,15.6,lead?'#b76c39':'#e7a95d',2.4);
    ellipse(3,6,12,9.6,'#ffe7ae');
    if(lead){
      poly([-1,2,-11,5,-20,14,-11,14,-9,19,0,10],red,1.9);
      box(-6,3,18,7,3,red,ink,1.4);
    }
    ellipse(5,-5,13.6,12.6,lead?'#92502b':'#d79854',2);
    ellipse(6,-1.7,12.3,8.9,cream);
    poly([15,-6,24,-2,15,2],'#ffb230',1.7);
    if(lead&&t%3.4>3.27)line(6,-6,13,-5,2.4);
    else{ellipse(9,-5,4.2,4.7,'#37212c');ellipse(10,-6.5,1.6,1.6,'#fffdec')}
    ellipse(2,0,3.2,2.1,lead?'#533338':'#ee8762');
    g.beginPath();g.moveTo(-2,3);g.bezierCurveTo(-2,18+flap,-19,15+flap,-20,4+flap);
    g.quadraticCurveTo(-10,-5,-2,3);paint(lead?'#8c4e30':'#ce8744',2);
    line(-14,6+flap*.4,-9,9+flap*.5,2,'#f5b668');
    line(-5,-14,1,-16,2.3,'#efad67');
    g.restore();
  }
  function fan(x,y,t){
    box(x-17,y-13,35,33,5,'#738388',ink,2.4);
    box(x-17,y-18,34,32,5,'#ebe4c6',ink,2.1);
    ellipse(x,y-3,12.4,12.4,'#394c54',1.5);
    g.save();g.translate(x,y-3);g.rotate(t*3.8);
    for(let i=0;i<4;i++){ellipse(1,-6,3.2,5.1,'#9bc2bf',0,.5);g.rotate(tau/4)}
    ellipse(0,0,3.2,3.2,'#ffac3b',1.1);g.restore();
    for(let i=-1;i<=1;i++)line(x+9*i-3,y+15,x+9*i+1,y+19,3.8,red);
  }
  function rooftop(t){
    const sky=g.createLinearGradient(0,-99,0,146);
    sky.addColorStop(0,'#61bcce');sky.addColorStop(.69,'#ffbb84');sky.addColorStop(1,'#ffe28b');
    g.fillStyle=sky;g.fillRect(-16,-115,432,865);
    ellipse(266,76,38,38,'#ffe184');ellipse(266,76,29,29,'#fff2ac');
    for(let i=0;i<6;i++){
      const x=(i*97+t*5)%510-50,y=-47+i%4*37;
      ellipse(x,y,36,7,'#fff2d5bd');ellipse(x-8,y-4,16,9,'#fff2d5bd');
    }
    poly([-9,80,36,43,98,92,171,60,194,80,245,73,335,110,369,63,430,76,430,140,-9,140],'#938b88');
    for(let i=0;i<18;i++){
      const x=i*25-13,y=59+(i*31)%42;
      box(x,y,24,138-y,0,['#497488','#6c8a91','#a3685e'][i%3]);
      box(x+6,y-5,10,6,0,'#636875');
      for(let j=0;j<6;j++)box(x+4+j%2*9,y+6+Math.floor(j/2)*12,5,7,0,(j+i)%4?'#f8c581':'#a8d5cc');
    }
    box(207,48,20,75,0,'#48697c');
    for(let i=0;i<3;i++){
      line(208,48+22*i,226,70+22*i,1.6,'#c2d4c4');line(226,48+22*i,208,70+22*i,1.6,'#c2d4c4');
    }
    line(207,48,207,27,2,'#5a7589');line(226,48,226,20,2,'#5a7589');
    // Rope, clips and washing above the parapet.
    g.beginPath();g.moveTo(-5,66);g.quadraticCurveTo(85,99,167,65);paint(null,1.8);
    for(let j=0;j<4;j++){
      g.save();g.translate(15+34*j,73+Math.sin(j)*8);g.rotate(Math.sin(t*2+j)*.095);
      box(0,1,23,25+j%2*6,1,[red,cream,'#e3a02b',teal][j],1.6);
      line(2,17,21,17,3,'#fff0bb99');line(5,-2,5,5,3,ink);line(17,-2,17,5,3,ink);g.restore();
    }
    // Rooftop bricks extend underneath the phone's bottom safe area.
    box(-16,534,432,233,0,'#b75440');
    for(let j=0;j<10;j++){
      line(-16,547+j*22,416,547+j*22,2,'#f99964');
      for(let i=0;i<7;i++){const x=i*69+j%2*34;line(x,547+j*22,x,569+j*22,2,'#f99964')}
    }
    box(3,117,394,433,12,'#643f36',3,ink);
    box(3,112,394,433,12,'#e8ba83',3,ink);
    box(17,127,366,406,5,'#194d4e',2);
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const x=left+i*S,y=top+j*S;
      box(x+.5,y+.5,39.2,39.2,2,(i+j)%2?'#b8e4c6':'#98d2b5');
      line(x+4,y+2.8,x+36,y+2.8,1.4,'#fff8d672');
      if((i*5+j*3)%7===1){line(x+9,y+12,x+12,y+9,1.5,'#639e8c77');line(x+12,y+15,x+18,y+9,1.3,'#639e8c77')}
    }
    const warn=!closed&&elapsed>=7;
    for(let edge=0;edge<4;edge++){
      g.save();g.translate([20,380,380,20][edge],[130,130,530,530][edge]);g.rotate(edge*Math.PI/2);
      const wide=edge%2?400:360;
      if(closed||warn){
        box(0,-13,wide,10,2,closed||Math.sin(t*12)>0?red:'#fa9944',ink,1.7);
        for(let j=6;j<wide-9;j+=22)line(j,-5,j+7,-11,3.5,cream);
      }else for(let j=1;j<wide/40;j+=2){
        const x=j*40;poly([x-6,-6,x,-12,x+6,-6],teal,1.1,teal);
      }
      g.restore();
    }
  }
  function draw(c,now){
    const t=P.calm?0:now;
    g.save();g.lineJoin='round';g.lineCap='round';rooftop(t);
    for(const [x,y] of fans)fan(X(x),Y(y),t);
    for(const [x,y] of food)tart(X(x),Y(y)+Math.sin(4*t+x)*1.4,1,t);
    const f=P.calm||pause?1:clamp(step/period()*1.5,0,1);
    for(let i=flock.length-1;i>=0;i--){
      const cur=flock[i],prev=previous[i],dx=prev?cur[0]-prev[0]:0,dy=prev?cur[1]-prev[1]:0;
      const smooth=prev&&Math.abs(dx)+Math.abs(dy)===1;
      const x=X(cur[0])-(smooth?dx*(1-f):0),y=Y(cur[1])-(smooth?dy*(1-f):0);
      const d=!i||!smooth?heading:dx>0?0:dy>0?1:dx<0?2:3;
      ellipse(x+2,y+10,i?13:19,i?5:7,'#18463a49');
      bird(x,y-(P.calm?0:Math.sin(f*Math.PI)*4),d,i?.69:1.02,t,i===0);
    }
    if(flash>0&&lastCrash){
      for(let i=0;i<5;i++){
        const a=t*4+i*tau/5;star(lastCrash.x+Math.cos(a)*19,lastCrash.y+Math.sin(a)*19,8,gold);
      }
    }
    if(elapsed<1.6&&!queue.length&&heading===0){
      const x=X(flock[0][0])+36+Math.sin(t*7)*3,y=Y(5);
      if(x<260)poly([x-6,y-10,x+6,y,x-6,y+10],cream,2,teal);
    }
    box(14,13,148,45,14,cream,2.7,ink);
    tart(39,35,.79,t);txt(T(P.score+' 個',P.score+' tarts'),104,36,20,ink,92);
    box(240,13,146,45,14,cream,2.7,ink);
    P.hearts(lives,3,281,36);
    box(151,4,98,61,18,teal,3,ink);box(156,9,88,51,14,null,1.2,'#97d994');
    txt(Math.ceil(clock)+T(' 秒','s'),200,36,24,clock<=4?'#ffb28b':cream,83);
    box(15,566,370,61,12,ink);box(15,562,370,61,12,teal,2.7,ink);
    txt(T('上下左右掃，跟住蛋撻飛！','Swipe to steer. Chase the tarts!'),200,582,18,cream,345);
    const hint=closed?T('紅邊會撞親，避開風扇同雀尾','Dodge the fences, fans and your tail'):
      elapsed>=7?T('小心！仲有 '+Math.ceil(10-elapsed)+' 秒封邊','Fences up in '+Math.ceil(10-elapsed)+'s!'):
      T('頭 10 秒可以穿邊　·　每撻加 2 秒','Wrap for 10s   •   Each tart adds 2s');
    txt(hint,200,606,15,gold,351);g.restore();
  }
  return {reset,update,draw,tap(x,y){point={x,y}},move,release(){point=null},key};
});
