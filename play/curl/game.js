'use strict';
Play(P=>{
  const {g,T,box,clamp}=P,ink='#37262b',jade='#126854',red='#bd382a',gold='#ffd24c',
    milk='#fff4cc',white='#ffffea',tau=2*Math.PI;
  const start={x:200,y:517},left=47,right=353,far=114,dragLimit=368,friction=684;
  let cup,target,aim,phase,time,age,trail,banks,shots,points,feedback,shake,ending,marks;
  function fresh(){
    cup={...start,vx:0,vy:0,spin:0,twist:0};aim=null;trail=[];banks=0;age=0;phase='aim';
  }
  function reset(){
    time=18;shots=0;points=0;feedback='';shake=0;ending=false;marks=[];
    target={x:200,y:202};fresh();
  }
  function newTarget(){
    // Leave an edge of counter around every scoring ring.
    const previous=target.x;
    let x=P.rand(112,288);
    if(Math.abs(x-previous)<46)x=previous>=200?P.rand(112,149):P.rand(251,288);
    target={x,y:P.rand(183,258)};fresh();
  }
  function tap(x,y){
    if(phase!=='aim'||ending)return;
    aim={x,y,dx:0,dy:0};
  }
  function move(x,y){
    if(!aim||phase!=='aim')return;
    aim.dx=x-aim.x;aim.dy=y-aim.y;
  }
  function vector(){
    if(!aim)return null;
    const distance=Math.hypot(aim.dx,aim.dy);
    if(aim.dy>-12||distance<19)return null;
    const d=2.1*Math.min(distance,dragLimit);
    return {dx:aim.dx/distance,dy:aim.dy/distance,d};
  }
  function release(){
    if(phase!=='aim'||!aim||ending)return;
    const shot=vector();aim=null;
    if(!shot){
      P.note(T('向上掃出杯茶！','Swipe upwards!'),200,430,milk,19);return;
    }
    const speed=Math.sqrt(2*friction*shot.d);
    cup.vx=shot.dx*speed;cup.vy=shot.dy*speed;cup.twist=shot.dx*2;
    phase='slide';age=0;shots++;P.tone(382,.15,'triangle',.08,140);
  }
  function key(k,repeat){
    if(phase!=='aim'||ending)return;
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter',' '].includes(k))return;
    if(!aim)aim={x:200,y:500,dx:0,dy:-150};
    if(k==='ArrowLeft')aim.dx=Math.max(-235,aim.dx-7);
    if(k==='ArrowRight')aim.dx=Math.min(235,aim.dx+7);
    if(k==='ArrowUp')aim.dy=Math.max(-355,aim.dy-7);
    if(k==='ArrowDown')aim.dy=Math.min(-25,aim.dy+7);
    if((k===' '||k==='Enter')&&!repeat)release();
  }
  function cushion(x,y,speed){
    banks++;shake=.15;
    P.tone(235,.065,'triangle',.14,550);
    P.burst(x,y,[milk,gold,'#f8883d'],7,85);
    cup.twist=clamp(speed*.007,-4,4);
  }
  function settle(){
    const d=Math.hypot(cup.x-target.x,cup.y-target.y);
    const base=d<=25?5:d<=54?3:d<=88?1:0;
    points=base+(banks&&base?2:0);phase='score';age=0;
    cup.vx=cup.vy=0;
    marks.unshift({x:cup.x,y:cup.y});if(marks.length>3)marks.pop();
    if(points){
      P.add(points);P.good(points);
      if(base===5)time+=1.8;
      feedback=(banks?T('借邊！','Bank! '):'')+(base===5?T('正中！加 1.8 秒','Bullseye! +1.8s'):
        base===3?T('好準！','Nice shot!'):T('掂到邊！','Just in!'));
      P.note('+'+points,clamp(cup.x,60,340),cup.y-41,gold,28);
      P.burst(cup.x,cup.y,[gold,white,'#f77552','#7ae0ce'],base===5?28:12,150);
    }else{
      feedback=banks?T('彈過龍喇！','Too much bounce!'):
        Math.abs(cup.x-target.x)>88?T('再校準方向','Adjust the angle'):
        cup.y>target.y?T('掃長少少！','Swipe a bit farther!'):T('掃短少少！','Try a shorter swipe!');
      P.note(feedback,200,363,milk,21);P.tone(168,.18,'triangle',.09,90);
    }
  }
  function slide(dt){
    // Constant deceleration gives a stopping distance proportional to swipe length.
    const speed=Math.hypot(cup.vx,cup.vy);
    if(speed<.1){settle();return}
    const used=Math.min(dt,speed/friction),next=Math.max(0,speed-friction*used);
    const travel=(speed+next)*.5*used;
    const x0=cup.x,y0=cup.y;
    cup.x+=travel*cup.vx/speed;cup.y+=travel*cup.vy/speed;
    cup.spin+=cup.twist*used;cup.twist*=1-used*.85;
    cup.vx*=next/speed;cup.vy*=next/speed;
    if(cup.x<left||cup.x>right){
      const rail=cup.x<left?left:right;
      cup.x=2*rail-cup.x;cup.vx*=-.86;cup.vy*=.96;
      cushion(rail===left?24:376,cup.y,cup.vy*(rail===left?1:-1));
    }
    if(cup.y<far){
      cup.y=2*far-cup.y;cup.vy*=-.84;cup.vx*=.96;
      cushion(cup.x,90,-cup.vx);
    }
    if(cup.y>547){cup.y=547;settle();return}
    if(!trail.length||Math.hypot(trail[0].x-x0,trail[0].y-y0)>7){
      trail.unshift({x:x0,y:y0});if(trail.length>14)trail.pop();
    }
    if(next<.1)settle();
  }
  function update(dt){
    if(ending)return;
    age+=dt;time=Math.max(0,time-dt);shake=Math.max(0,shake-dt);
    if(phase==='slide'){
      for(let left=dt;left>1e-7&&phase==='slide';left-=1/120)slide(Math.min(left,1/120));
    }else if(phase==='score'&&age>.52&&time>0)newTarget();
    // A drink already sliding when the bell rings can still score.
    if(!time&&(phase==='aim'||(phase==='score'&&age>.44))){
      ending=true;aim=null;P.over();
    }
  }
  function paint(f,w=0,b=ink){
    if(f){g.fillStyle=f;g.fill()}
    if(w){g.lineWidth=w;g.strokeStyle=b;g.stroke()}
  }
  function ellipse(x,y,rx,ry,f,w=0,b=ink,rot=0){
    g.beginPath();g.ellipse(x,y,rx,ry,rot,0,tau);paint(f,w,b);
  }
  function circle(x,y,r,f,w,b){ellipse(x,y,r,r,f,w,b)}
  function line(x,y,a,b,w=2,col=ink){
    g.beginPath();g.moveTo(x,y);g.lineTo(a,b);paint(null,w,col);
  }
  function arc(x,y,r,start,end,w,col){
    g.beginPath();g.arc(x,y,r,start,end);paint(null,w,col);
  }
  function poly(points,f,w=0,b=ink){
    g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
    g.closePath();paint(f,w,b);
  }
  function txt(str,x,y,size,col,max){
    g.font='900 '+size+'px "Space Grotesk","Noto Sans TC",system-ui,sans-serif';
    g.textBaseline='middle';g.textAlign='center';g.fillStyle=col;g.fillText(str,x,y,max);
  }
  function grad(x,y,u,v,a,b){
    const f=g.createLinearGradient(x,y,u,v);f.addColorStop(0,a);f.addColorStop(1,b);return f;
  }
  function lemon(x,y,r,angle){
    g.save();g.translate(x,y);g.rotate(angle);
    circle(1,1,r+1,'#96502283');
    circle(0,0,r,'#ffcf2b',1.2,'#914310');
    circle(0,0,r*.83,'#fff9bd');
    for(let i=0;i<8;i++){
      g.rotate(tau/8);
      g.beginPath();g.moveTo(r*.2,0);g.arc(0,0,r*.71,-.34,.34);g.closePath();
      paint(i%2?'#ffd13a':'#ffda58');
    }
    arc(0,0,r*.91,3.3,4.7,1.4,'#fffdcf');g.restore();
  }
  function glass(x,y,t){
    const jig=P.calm?0:Math.sin(t*79)*shake*18;
    g.save();g.translate(x+jig,y);g.rotate(cup.spin);
    ellipse(3,7,32,32,'#33605d60');circle(1,2,31,'#d9f5f2',2.8);
    circle(0,0,30,'#e2ffea',1.7);
    circle(0,0,27.4,grad(-15,-22,15,26,'#ec8826','#7c2f11'),1.8,'#4e3729');
    circle(3,2,22,'#f3902b');
    for(let i=0;i<6;i++){
      const a=i*tau/6+.15;
      g.save();g.translate(17*Math.cos(a),17*Math.sin(a));g.rotate(a+.36);
      box(-6,-6,12,12,3,'#fff4cf7d','#fffce898',1.4);
      line(-3,-4,2,-4,1.5,white);g.restore();
    }
    lemon(-5,8,16,.25);
    lemon(8,-5,15,.73);
    for(let i=0;i<6;i++)circle(-21+i*2,-3-i*2,1.3,'#fff4cf');
    // Red striped straw, with the rim across its base.
    g.save();g.translate(11,-10);g.rotate(.46);
    box(-3,-35,7,39,2,white,1.4);
    for(let j=0;j<5;j++)line(-1.8,-5-j*6,2.5,-8-j*6,2.9,red);
    ellipse(.5,-35,3.4,2,'#9e3528',1);g.restore();
    arc(0,0,28.7,2.66,4.42,2.6,white);arc(0,0,29,1.1,1.9,1.8,white);
    g.restore();
  }
  function table(){
    box(-20,-120,440,895,0,grad(0,-90,0,700,'#633522','#bc673f'));
    for(let i=-2;i<9;i++){
      const y=i*100;
      line(-14,y,413,y,3,'#472727');
      for(let j=0;j<6;j++){
        const x=(i*25+j*67)%380;
        ellipse(x,y+j*13+5,42,3,null,1,'#e3a06275');
      }
    }
    // Glazed celadon tiles and a pair of brass-bound wooden cushions.
    box(17,76,366,504,4,'#306b64',3.3);
    for(let i=0;i<7;i++)for(let j=0;j<10;j++){
      const x=25+50*i,y=80+50*j;
      box(x+.7,y+.7,48.6,48.6,2,(i+j)%2?'#a6decb':'#c9e9d5');
      line(x+3,y+3,x+46,y+3,1.4,'#f5ffd9a6');
      line(x+3,y+5,x+3,y+45,1.2,'#e2ffef');
      if((j*5+i*2)%7===5)line(x+9,y+40,x+25,y+25,2,'#ffffff38');
    }
    poly([25,97,157,97,375,314,375,446],'#fff7c037');
    poly([194,97,238,97,375,234,375,278],'#fffcd330');
    for(const x of [1,376]){
      box(x,72,23,509,4,'#9c5335',2.6);
      line(x+4,80,x+4,573,3,'#d78042');line(x+18,81,x+18,574,2,'#54292b');
      for(let i=0;i<9;i++){
        const y=100+i*57;
        circle(x+11.5,y,5,gold,1.4);line(x+9,y-2,x+14,y+2,1.5,'#985323');
      }
    }
    for(let i=0;i<15;i++)box(22+i*24,75,24,14,0,i%2?milk:red);
    line(21,90,379,90,3);line(22,75,378,75,3);
    for(const d of [-1,1]){
      const x=200+d*149;
      line(x,394,x,469,2,'#639b92');
      for(const y of [410,431,452]){
        line(x,y-10,x-8,y-2,3,'#548e86');line(x,y-10,x+8,y-2,3,'#548e86');
      }
    }
    for(const m of marks){
      circle(m.x,m.y,26,null,2.5,'#61867752');arc(m.x,m.y,23,.6,2.3,1.5,'#4783714d');
    }
    g.setLineDash([7,6]);line(33,480,367,480,2,'#548879');g.setLineDash([]);
    circle(200,start.y,38,'#d3edcf',2.3,'#4f8978');circle(200,start.y,34,null,1.6,'#fff8db');
    if(phase==='slide')txt(T('起點','START'),200,start.y,12,'#538b75',60);
  }
  function house(t){
    const {x,y}=target;
    g.save();g.translate(x,y);
    circle(0,3,90,'#235a4d75');
    circle(0,0,88,'#d94c3a',3,ink);circle(0,0,82,null,1.6,milk);
    circle(0,0,59,milk,2.6,ink);circle(0,0,54,jade,2.4,ink);
    circle(0,0,31,milk,2.1,ink);circle(0,0,25,gold,2.3,ink);
    for(let i=0;i<24;i++){
      const a=tau*i/24,r=i%3===0?75:78;
      line(r*Math.cos(a),r*Math.sin(a),81*Math.cos(a),81*Math.sin(a),2.2,milk);
    }
    txt('5',0,1,31,ink,36);
    for(let d of [-1,1]){
      txt('3',d*43,0,18,white,18);txt('1',d*70,0,17,milk,16);
    }
    for(let d of [-1,1])for(let i=-1;i<2;i++){
      const r=i?3:5;circle(i*13,d*(68-Math.abs(i)*2),r,milk);
    }
    if(phase==='aim'&&!P.calm)circle(0,0,92+Math.sin(t*4)*2,null,2,'#fffcafaa');
    if(phase==='score'&&points&&age<.48)circle(0,0,48+age*99,null,4*(.5-age),white);
    g.restore();
  }
  function guide(t){
    const v=vector();
    if(!v){
      const lift=P.calm?0:Math.sin(t*5)*5;
      for(let j=0;j<3;j++){
        const y=398+lift-16*j;
        line(186,y,200,y-11,6,'#155f56');line(200,y-11,214,y,6,'#155f56');
        line(186,y-1,200,y-12,2.5,milk);line(200,y-12,214,y-1,2.5,milk);
      }
      box(100,420,200,34,15,'#fcf4d6',2.2,ink);
      txt(T('向上掃，放手滑杯！','Swipe up to slide!'),200,437,17,jade,188);return;
    }
    // Dots show the opening line of travel, leaving the bank angle to the player.
    let x=cup.x,y=cup.y,vx=v.dx,vy=v.dy;
    for(let i=1;i<=Math.min(15,v.d/14);i++){
      x+=vx*14;y+=vy*14;
      if(x<left||x>right){x=2*(x<left?left:right)-x;vx*=-.86;vy*=.96}
      if(y<far){y=2*far-y;vy*=-.84}
      if(i>2)circle(x,y,Math.max(2,5-i*.15),white,1.8,jade);
    }
  }
  function draw(c,now){
    const t=P.calm?0:now;
    g.save();g.lineJoin='round';g.lineCap='round';table();house(t);
    if(phase==='aim')guide(t);
    if(phase==='slide'&&!P.calm){
      for(let i=1;i<trail.length;i++){
        const a=trail[i];circle(a.x+(i%2?11:-11),a.y,Math.max(1,5-i*.3),'#f8fff8bf');
        if(i%3===0)circle(a.x+18,a.y,2,'#709a9b9b');
      }
    }
    glass(cup.x,cup.y,t);
    // Painted menu fascia
    box(5,5,390,63,13,'#462725',2);
    box(5,2,390,62,13,jade,2.8);
    box(10,7,380,52,10,null,1.5,'#ebd58b');
    lemon(39,33,17.5,-.5);
    txt(T(P.score+' 分',P.score+' pts'),92,33,22,white,72);
    line(136,13,136,53,1.5,'#dddc96');
    txt(T('冰室滑杯','Tea Curling'),201,25,18,white,117);
    txt(T('第 '+(shots+(phase==='aim'?1:0))+' 杯','Shot '+(shots+(phase==='aim'?1:0))),201,46,13,gold,112);
    box(271,13,110,40,8,milk,2);txt(time.toFixed(1)+T(' 秒','s'),326,34,22,time<=4?red:ink,102);
    box(4,577,392,62,11,'#582f25',2);box(5,573,390,62,11,milk,2.8);
    if(phase==='aim'&&aim){
      const power=(vector()?.d||0)/(2.1*dragLimit);
      txt(T('力度','Power'),56,603,16,jade,74);
      box(97,592,280,22,8,'#d5bf8c',2.3);
      if(power>0)box(100,595,274*power,16,6,power>.76?red:jade);
      for(let j=1;j<10;j++)line(100+27.4*j,595,100+27.4*j,601,1.4,milk);
    }else{
      const main=phase==='score'?feedback:phase==='slide'?(banks?T('借邊！入圈再加 2 分','Bank! Land inside for +2'):
        T('睇吓停喺邊…','Where will it stop?')):
        shots?T('借邊入圈，額外加 2 分','Bank into a ring for +2'):T('第一杯試吓向上掃三格','First swipe up three tiles');
      txt(main,200,593,19,phase==='score'&&points?red:jade,360);
      txt(T('停定先計分　·　黃心加 1.8 秒','Score at rest   •   Bullseye adds 1.8s'),200,617,14,ink,358);
    }
    g.restore();
  }
  return {reset,tap,move,release,key,update,draw};
});
