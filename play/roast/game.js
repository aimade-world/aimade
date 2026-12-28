'use strict';
Play(P=>{
  const {g,box,dot,text,T,clamp}=P;
  const ink='#45221f',ivory='#fff2ca',jade='#096658',gold='#ffd64a',red='#c93725',blade=208,mark=149;
  let time,age,head,run,served,cool,slices,delay,result,fresh,done;
  const speed=()=>83+Math.min(116,served*3.5);
  function poly(points,fill,border=ink,n=2){
    g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
    if(fill){g.closePath();g.fillStyle=fill;g.fill()}
    if(border){g.lineWidth=n;g.strokeStyle=border;g.stroke()}
  }
  const line=(pts,col=ink,n=2)=>poly(pts,null,col,n);
  function oval(x,y,rx,ry,fill,border=ink,n=2,a=0){
    g.beginPath();g.ellipse(x,y,rx,ry,a,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill()}
    if(border){g.lineWidth=n;g.strokeStyle=border;g.stroke()}
  }
  function grad(y,h,...colors){
    const a=g.createLinearGradient(0,y,0,y+h);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a;
  }
  function chop(){
    if(done||cool>0)return;
    const dx=head-mark,gap=Math.abs(dx);
    const points=gap<=7?3:gap<=19?1:0;
    if(points){
      run++;served++;P.add(points);P.good(run);
      const bonus=run%4===0;
      if(bonus)time+=1;
      result=points===3?T('靚刀！','Perfect!'):T('啱啱好','Nice cut!');
      P.note('+'+points+(bonus?'   +1s':''),175,287,points===3?'#ffef82':'#afffd3',24);
      P.burst(blade,321,['#ffc849','#ff923e','#fff5bd'],11,125)
    }else{
      run=0;P.bad();P.shake(3);
      result=dx>0?T('太薄，慢少少','Too thin! Wait'):T('太厚，早啲斬','Too thick! Earlier');
      P.note(dx>0?T('薄','Thin'):T('厚','Thick'),147,290,'#ffd3bf',21);
    }
    if(head<blade-6)slices.push({x:(head+blade)/2,w:blade-head,t:0,ok:!!points,slot:served%5});
    head=blade;delay=0;cool=.22;fresh=.58;
    P.tone(146,.062,'triangle',.2,56)
  }
  function animate(dt){
    age+=dt;cool=Math.max(0,cool-dt);fresh=Math.max(0,fresh-dt);
    slices.forEach(a=>a.t+=dt);slices=slices.filter(a=>a.t<.43)
  }
  function stall(){
    box(-20,-110,440,860,0,'#1d7062');
    for(let i=-1;i<=8;i++)for(let j=-2;j<14;j++)box(i*51+1,j*57+1,49,55,2,(i+j)%2?'#358b79':'#308573');
    for(let x of [28,62,331,368]){
      const k=x%9;line([x,-95,x,83+k,x-9,92+k,x,101+k],ink,4);line([x,-95,x,84+k,x-6,92+k,x,99+k],'#dbd9bc',1.7);
      oval(x,120+k,15,35,'#b43221',ink,2.5);
      oval(x-4,114+k,8,21,'#e85327',null);oval(x-5,103+k,3,7,'#ffba52',null);
      line([x-9,125+k,x+4,129+k],'#88281b',3.2);line([x-7,134+k,x+5,137+k],'#85231b',3)
    }
    box(85,67,230,74,10,'#622c24',ink,3);
    box(85,61,230,73,10,red,ink,3);box(91,67,218,60,7,null,'#f6b349',2);
    text(T('金 牌 燒 味','ROAST SHOP'),200,96,P.en?23:28,ivory);
    for(const x of [102,298])dot(x,97,3.5,gold);
    box(-10,157,420,470,3,'#90412b',ink,3);
    for(let i=0;i<6;i++)box(i*74-20,162,73,451,0,i%2?'#b35932':'#ad502d','#85351c',1);
    box(12,181,376,412,35,'#62311d',ink,3);
    box(12,169,376,405,35,'#b25a2d',ink,3);
    box(12,162,376,407,35,grad(162,403,'#f4b567','#ffd28b','#eba75c'),ink,3);
    box(22,172,356,387,28,null,'#b16334',2.5);box(25,175,350,381,26,null,'#ffe199',2);
    for(let j=0;j<62;j++){
      const x=35+(j*97)%290,y=186+j*157%351;
      line([x,y,x+17+j%17,y+1,x+36+j%8,y],'#a95d292c',1.2);
    }
  }
  function pork(x,y,w,h){
    // Caramelised crust, a pale fat ribbon and the marbled cut face.
    box(x,y,w,h,13,grad(y,h,'#fd982c','#e35120','#b53119'),ink,2.6);
    box(x+.9,y+h*.54,w-1.8,h*.45,11,'#e47849',ink,1.7);
    box(x+.9,y+h*.53,w-1.8,h*.16,6,'#ffe3a5',ink,1.3);
    box(x+.9,y+1,w-1.8,h*.57,10,grad(y,h*.56,'#ffbd41','#d95616','#bb3e15'),'#843014',1.8);
    g.save();g.clip();
    for(let j=0;j<3;j++)for(let i=0;i<w/10;i++){
      const a=x+3+i*11+(j%2)*5,b=y+8+j*13+(i*j)%4;
      oval(a,b,4,3,(i+j)%3?'#f98527':'#af3916',null);
      oval(a-1,b-1,1.8,1,'#ffce6a',null)
    }
    g.restore();
    for(let i=10;i<w-10;i+=26)line([x+i,y+h*.78,x+i+8,y+h*.86,x+i+16,y+h*.8],'#ffb477',3.4);
    if(w>24)line([x+8,y+6,x+17,y+4],'#fff1ac',2.6)
  }
  function cleaver(t){
    const action=cool>0?Math.sin(Math.PI*cool/.22):0;
    g.save();g.translate(blade,265+action*105-(P.calm?0:3*Math.sin(t*4)));
    g.rotate(.04-.06*action);
    // Broad steel blade in perspective, narrow edge aligned to the cut.
    poly([0,0,-5,-88,34,-116,80,-83,52,-41],grad(-108,108,'#ebfbfb','#8a99a2','#e6efeb'),ink,3);
    poly([0,0,52,-41,58,-52,0,-14],'#fffdf3',ink,1.6);
    line([3,-73,30,-96],'#f2ffed',5);line([5,-64,14,-72],'#ffffffbf',2);
    oval(5,-85,3.8,4,ink,null);
    g.translate(66,-79);g.rotate(-.58);
    box(-12,-10,28,20,3,'#afb1a3',ink,2.4);box(9,-12,82,24,8,'#743723',ink,3);
    box(9,-12,9,24,2,'#dca13d',ink,1.4);line([26,-6,79,-6],'#b1673f',3);
    for(let x of [33,65])oval(x,1,3.3,3.3,'#f1c368',ink,1.2);
    g.restore()
  }
  function plate(){
    oval(200,502,134,51,'#8c4a3166',null);
    oval(200,494,135,51,'#dad9c0',ink,2.6);oval(200,487,135,50,ivory,ink,2.5);
    oval(200,487,127,44,null,'#31647d',2.2);oval(200,487,115,37,null,'#86a7a9',1.4);
    for(let i=0;i<12;i++){
      const a=i*6.28/12;
      oval(200+121*Math.cos(a),487+40*Math.sin(a),4,1.7,'#32657e',null,1,a+1.57)
    }
    for(let i=0;i<4;i++){
      const x=126+i*49;
      oval(x,489,33,23,'#ffffe7','#d7bea0',1.2);
      for(let j=0;j<5;j++)line([x-11+j*5,483+j%2*6,x-8+j*5,481+j%2*6],'#e8d5a5',1.7)
    }
    for(let j of [-1,1]){
      let x=200+j*90;
      for(let i=0;i<3;i++)oval(x+j*4,479+i*8,14,10,'#89bd44','#386936',1.5,j*.51)
    }
    for(let i=0;i<Math.min(5,served);i++){
      g.save();g.translate(136+i*32,481);g.rotate(-.2);pork(-18,-16,36,33);g.restore()
    }
  }
  return {
    reset(){time=18;age=0;head=158;delay=.47;run=served=cool=fresh=0;done=false;slices=[];result=''},
    tap:chop,
    update(dt){
      if(done)return;
      animate(dt);time-=dt;
      if(time<=0){time=0;done=true;P.over();return}
      if(delay>0)delay-=dt;else head-=speed()*dt;
      if(head<69){head=blade;run=0;result=T('走咗一塊！','Missed!');fresh=.5;P.tone(134,.1)}
    },
    after:animate,
    draw(g,t){
      g.save();g.lineCap=g.lineJoin='round';
      stall();
      box(34,195,112,42,12,jade,ink,2.4);
      text(T('連斬 ','Streak ')+run,90,215,18,ivory);
      for(let j=0;j<4;j++)box(39+j*26,243,23,8,4,j<run%4?gold:'#955533',ink,1.2);
      plate();
      const good=Math.abs(head-mark)<=19;
      box(42,294,344,100,18,'#8542223a',null);
      box(mark-19,269,38,147,7,good?'#5deb7dbf':'#55b96880','#1f733b',2);
      line([mark,273,mark,414],'#fff7be',2);
      poly([mark-8,270,mark+8,270,mark,279],ivory,ink,1.4);
      pork(head,304,420-head,78);
      line([blade,273,blade,392],ink,4.3);line([blade,273,blade,392],ivory,2);
      line([head,299,head,391],good?'#1b713a':ink,3);
      poly([head,300,head-8,287,head+8,287],good?'#8dfa97':ivory,ink,1.7);
      for(let i=0;i<12;i++)line([blade-i*12,401,blade-i*12,401+(i%5?5:10)],ink,1.6);
      for(const a of slices){
        const f=a.t/.43;
        g.save();g.translate(a.x+((a.ok?136+a.slot*32:-58)-a.x)*f,342+146*f-42*Math.sin(Math.PI*f));
        g.rotate(f*(a.ok?-.2:-1.4));pork(-a.w/2,-35,a.w,70-30*f);g.restore()
      }
      cleaver(t);
      box(42,412,316,31,15,good?jade:ink,ink,1.8);
      text(fresh?result:T('肉頭入綠格，撳一下！','Tap when the tip reaches green!'),200,427,P.en?15:17,ivory);
      box(32,577,336,56,16,ink,null);box(32,572,336,54,15,red,ink,3);
      line([50,578,349,578],'#f47348',3);
      text(T('斬料！','CHOP!'),200,599,26,ivory);
      box(18,8,364,40,14,'#23342e',ink,2);
      text(time.toFixed(1)+'s',64,28,20,time<4?'#ff9e79':ivory);
      box(109,22,252,12,6,'#15302b');box(109,22,252*clamp(time/18,0,1),12,6,time<4?'#f05b41':gold);
      g.restore()
    },
    peek:()=>({head,mark,run,cool,time,speed:speed(),done})
  };
});
