/* The coordinates are in the game's 400-unit logical space. */
window.BusArt=(()=>{
  'use strict';
  const ink='#352638', chalk='#fff6d8', PI=Math.PI, period=760;
  const fonts='"Noto Sans HK","PingFang HK","Microsoft JhengHei",sans-serif';
  function tools(c){
    c.lineJoin=c.lineCap='round';
    function finish(f,s,w=1){
      if(f){c.fillStyle=f;c.fill()}
      if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
    }
    const box=(x,y,w,h,r,f,s,n)=>{
      c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);finish(f,s,n);
    };
    const el=(x,y,u,v,f,s,n,a=0)=>{
      c.beginPath();c.ellipse(x,y,u,v,a,0,2*PI);finish(f,s,n);
    };
    const path=(arr,f,s,n)=>{
      c.beginPath();
      for(let i=0;i<arr.length;i+=2)c.lineTo(arr[i],arr[i+1]);
      if(f)c.closePath();finish(f,s,n);
    };
    const line=(arr,s,w)=>path(arr,null,s,w);
    const arc=(x,y,r,a,b,color,w)=>{c.beginPath();c.arc(x,y,r,a,b);finish(null,color,w)};
    const text=(v,x,y,size,color,font=fonts,weight=900)=>{
      c.textAlign='center';c.textBaseline='middle';c.font=weight+' '+size+'px '+font;c.fillStyle=color;c.fillText(v,x,y)
    };
    function gradient(top,bottom,...colors){
      const g=c.createLinearGradient(0,top,0,bottom);
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
    }
    return {box,el,path,line,arc,text,gradient};
  }
  const scenes=[
    ['#2baedd','#78dcf4','#fef5c0','#8fcdbb','#75afaf','#6294a3','#51738e','#397591','#2ba7b0','#fff9c7','#fff7e5'],
    ['#816fc2','#ff9f83','#ffe38c','#ce8690','#bc7e8e','#ac6f84','#905a76','#805b87','#d47674','#fff7b0','#ffecbc'],
    ['#112350','#32377b','#b675a0','#484781','#363667','#384275','#252957','#22254b','#175389','#fff4ad','#c9bef1']
  ];
  let cache=null;
  function layer(h,draw){
    const a=document.createElement('canvas');
    a.width=period*2;a.height=h*2;
    const c=a.getContext('2d');c.scale(2,2);draw(c);return a;
  }
  function createSky(c,p,m){
    const {box,el,line,path,gradient}=tools(c);
    box(0,0,period,258,0,gradient(30,230,p[0],p[1],p[2]));
    const sy=[116,150,117][m];
    el(255,sy,34,34,'#fffcb326');el(255,sy,26,26,'#fffcb359');el(255,sy,21,21,p[9]);
    if(m===2)for(let i=0;i<65;i++){
      const x=(i*213)%749,y=6+(i*61)%158;
      el(x,y,.5+i%3*.2,.5+i%3*.2,'#fff7d3ed');
      if(!(i%5)){line([x,y-2,x,y+2],chalk,.7);line([x-2,y,x+2,y],chalk,.7)}
    }
  }
  function createClouds(c,p,m){
    const {box,el}=tools(c);
    c.globalAlpha=m===2?.16:.84;
    for(const [x,y,s] of [[155,126,.76],[314,108,.92],[28,155,.88],[427,151,1.1],[612,124,1],[690,149,.56]]){
      c.save();c.translate(x,y);c.scale(s,s);
      el(-16,-3,17,9,p[10]);el(5,-8,18,15,p[10]);el(24,-5,13,9,p[10]);
      box(-48,-2,98,9,5,p[10]);box(-27,10,53,3,2,p[10]);box(34,10,10,3,2,p[10]);
      c.restore();
    }
  }
  function createHarbour(c,p,m){
    const {box,line,path,gradient}=tools(c);
    const night=m===2;
    const ridge=[0,173,43,168,80,141,102,152,128,145,155,164,176,177,205,164,231,173,270,168,302,147,320,154,353,159,375,141,427,164,487,158,545,163,585,154,635,145,670,168,720,158,760,173,760,240,0,240];
    path(ridge,p[3]);
    for(let i=0,x=0;x<period;i++){
      const h=28+(i*73)%38,w=8+i*19%13,y=226-h;
      box(x,y,w,h,0,i%3?p[4]:p[5]);
      box(x+2,y-4,w*.5,4,0,p[4]);box(x+w-3,y,3,h,0,'#57385722');
      for(let j=y+3;j<224;j+=5)box(x+2,j,w-5,1.7,0,night&&j%5>2?'#ffc45d94':'#ffe7af61');
      x+=w+1;
    }
    // Twinned spires and faceted triangular trusses above the harbour.
    for(const x of [178,536]){
      line([x+11,164,x+11,120],p[6],1.6);line([x+20,152,x+20,120],p[6],1.6);
      path([x,228,x,143,x+10,153,x+10,133,x+29,150,x+29,227],p[6]);
      const truss=night?'#8ef8ff':'#daedef';
      path([x,143,x+29,169,x,195],'#ddf5ef45');
      line([x,143,x+29,169,x,195,x+29,222],truss,1.5);
      line([x+29,150,x+10,133,x+10,153,x,169,x+29,195,x,222],truss,1.5);
      line([x+29,150,x+29,224],truss,1.2);line([x,143,x,222],truss,1.2);
    }
    for(const x of [223,634]){
      box(x-2,153,21,73,4,p[7]);box(x,137,17,80,5,p[7]);box(x+2,131,13,67,2,p[7]);
      for(let j=1;j<17;j+=3)box(x+j,135+Math.abs(8-j),1.3,74,0,night?'#95c6f999':'#c8f7ed88');
      for(let j=151;j<220;j+=18)box(x-1,j,19,2,0,p[7]);
    }
    for(let i=0,x=1;x<period;i++){
      const h=9+(i*89)%26,w=8+i*27%9+4,y=226-h;
      box(x,y,w,h,1,p[6]);box(x+1,y-1,w-4,2,0,p[7]);
      for(let j=0;j<3;j++)box(x+j*4+2,y+3,1.85,h-5,0,night&&i%2?'#ffdf8588':'#b4fff661');
      x+=w+2;
    }
    box(0,225,period,20,0,gradient(225,244,p[8],p[5]));
    for(let i=0;i<86;i++)box((i*97)%735,226+(i*11)%17,i%14+5,.86,0,'#ffecbf9e');
    box(0,244,period,14,0,night?'#655880':'#f4cb98');
    for(let x=0;x<period;x+=19){
      box(x,232,2,16,0,'#39445a');box(x,232,.7,15,0,'#d8d2bf');
    }
    for(let y of [233,240]){box(0,y,period,2,0,'#3c445b');box(0,y,period,.7,0,'#fff0ba')}
  }
  function createStores(c,p,m){
    const {box,line,path,el,text,gradient}=tools(c),night=m===2;
    const frame='#49374a',trim='#fff2bf';
    function facade(x,w,wall,base,store,word){
      const sides='#4b384535';
      box(x,0,w,252,0,wall,frame,1.5);
      for(let j=4;j<w;j+=7)box(x+j,0,.6,178,0,sides);
      for(let y=34;y<182;y+=37){
        const cols=Math.max(2,Math.floor(w/30)),u=(w-12)/cols;
        for(let i=0;i<cols;i++){
          const a=x+6+u*i,j=u-4,lit=(i+Math.round(y/37))%3!==0;
          box(a-1,y-2,j+2,25,0,sides);
          box(a,y,j,21,.5,night&&lit?'#ffcb6d':'#527587',frame,1);
          path([a+1,y+1,a+j-1,y+1,a+1,y+19],'#fcf9c345');
          line([a+1,y+7,a+j-1,y+7],wall,1.6);line([a+j*.5,y,a+j*.5,y+21],wall,1.3);
          if((i+Math.round(y/37))%2===1){
            box(a+2,y+16,15,9,1,'#ddd4b0',frame,.85);
            el(a+7,y+20.5,3,3,'#7a7f76');box(a+11.5,y+18,3,5,0,'#978e7e');
          }
        }
        box(x+1,y+26,w-2,4,0,sides);box(x-1,y+25,w+2,2.4,.4,wall,frame,.7);
      }
      box(x,0,w,175,0,night?'#16104467':m?'#ff654227':'#fffbee10');
      box(x+w-7,0,7,181,0,sides);
      box(x,178,w,74,0,base,frame,1.4);
      box(x+5,208,w-10,42,1,gradient(209,248,night?'#ffab58':'#544450',night?'#f9e28f':'#587578'),frame,1.5);
      for(let i=8;i<w-12;i+=15){
        box(x+i,215,10,2,1,'#ffe78e');
        box(x+i,219,9,20,1,i%2?'#854449':'#375654');
        if(i%2)for(let j=0;j<3;j++)box(x+i+1,222+j*6,7,3,1,'#faca7b');
      }
      box(x+4,237,w*.54,12,1,base,frame);
      box(x+4,236,w*.54,2,0,trim,frame);
      box(x+6,240,w*.54-4,6,0,'#ffffff39');
      box(x+3,249,w-6,3,0,frame);
      box(x-1,178,w+2,24,1,store,frame,1.6);
      box(x+2,181,w-4,18,0,null,trim,.85);
      text(word,x+w/2,189.5,Math.min(15,(w-8)/word.length),trim);
      const n=Math.round(w/9),u=w/n;
      for(let i=0;i<n;i++){
        const col=i%2===0?store:trim;
        path([x+i*u,202,x+(i+1)*u,202,x+(i+1)*u,209,x+i*u,209],col);
        box(x+i*u,205,u,8,3,col,frame,.65);
      }
      box(x,210,w,4,0,'#341e2828');
    }
    function neon(x,y,word,bg,fg,w=25){
      const h=(w-6)*word.length+12;
      line([x-13,y+9,x+w+8,y+9],frame,3);line([x-13,y+h-9,x+w+8,y+h-9],frame,3);
      box(x+3,y+3,w,h,4,'#512d35b5',ink,1.7);
      if(night){c.shadowColor=bg;c.shadowBlur=22}
      box(x,y,w,h,4,bg,ink,1.7);
      c.shadowBlur=0;
      box(x+3,y+3,w-6,h-6,2,null,fg,1.1);
      for(let i=0;i<word.length;i++)text(word[i],x+w/2,y+6+(w-6)*(i+.47),w-8,fg);
    }
    facade(0,64,'#efbd84','#d86c44','#a2343c','金記燒味');
    facade(64,70,'#8ac5ac','#1b9180','#207265','港灣冰室');
    facade(317,89,'#f7c28c','#f69a44','#a93839','吉祥茶樓');
    facade(406,65,'#a0c2bc','#e78841','#306579','明記麵家');
    facade(471,58,'#e4a08e','#cf4543','#25776b','找換店');
    facade(685,75,'#94bab5','#a23b45','#356782','大眾餅家');
    neon(39,93,'燒味','#b32a38','#ffec92',23);
    neon(114,102,'冰室','#08766e','#fff5af',29);
    neon(303,98,'大茶樓','#c42f3e','#ffec89',27);
    neon(405,84,'麵家','#276275','#ffefae',26);
    neon(508,97,'找換','#b64142','#fff1a3',25);
    neon(672,126,'餅家','#277d73','#feecc0',24);
    box(0,252,period,6,0,m===2?'#554967':'#e3c296',frame,1);
    box(0,257,period,3,0,m===2?'#332e50':'#826565');
    for(let x=0;x<period;x+=40)box(x,253,1,5,0,'#584950');
    if(m)box(0,0,period,260,0,m===1?'#ff65401c':'#17084922');
  }
  function createStreet(c,m){
    const {box,line,path,gradient}=tools(c);
    const night=m===2;
    box(0,0,period,76,0,gradient(0,76,night?'#282948':'#68637a',night?'#4c4567':'#8c8793'));
    box(0,0,period,7,0,'#14133322');
    for(let i=0;i<period;i+=95)box(i+8,29,51,3,1,'#fff6cf98');
    for(let i=0;i<2;i++)box(0,62+i*5,period,2.5,0,night?'#dd9539':'#ffce43');
    box(0,75,period,65,0,night?'#827396':m?'#edaa85':'#efc99f');
    box(0,74,period,5,0,night?'#b1899f':'#fff0bc','#584052',1);
    for(let i=0;i<4;i++){
      const y=79+i*16;
      box(0,y,period,1.2,0,'#772e3c44');box(0,y+1,period,1,0,'#fffbd845');
      for(let x=38*(i%2);x<period;x+=76){
        line([x,y,x+5,y+16],'#7835494a',1.2);
        if((x+2*i)%5===0)path([x+7,y+2,x+70,y+2,x+74,y+14,x+11,y+14],'#ffe69336');
      }
    }
    for(let i=0;i<90;i++){
      const x=i*213%751,y=80+i*29%55;box(x,y,2+i%4,1,0,'#85432b29');
    }
  }
  function city(c,t,scroll,level){
    const m=Math.floor(Math.max(0,level-1)/3)%3,p=scenes[m];
    if(cache?.mode!==m)cache={
      mode:m,sky:layer(260,s=>createSky(s,p,m)),clouds:layer(260,s=>createClouds(s,p,m)),
      harbour:layer(260,s=>createHarbour(s,p,m)),stores:layer(260,s=>createStores(s,p,m)),
      street:layer(140,s=>createStreet(s,m))
    };
    c.save();c.beginPath();c.rect(0,0,400,400);c.clip();
    function draw(a,dx,y=0){
      let l=((Math.round(dx*2)/2)%period+period)%period;
      const n=Math.min(period-l,400);
      c.drawImage(a,l*2,0,n*2,a.height,0,y,n,a.height/2);
      if(n<400)c.drawImage(a,0,0,(400-n)*2,a.height,n,y,400-n,a.height/2);
    }
    draw(cache.sky,0);draw(cache.clouds,scroll*.04+(t%380)*2);
    draw(cache.harbour,scroll*.17);draw(cache.stores,scroll*.53);draw(cache.street,scroll,260);
    c.restore();
  }
  function bus(c,x,y,t,route,opening,speed,level){
    c.save();c.translate(x-170,y-113);
    const {box,el,line,path,arc,text,gradient}=tools(c);
    const gold=level%2===0;
    const red=gold?'#ed9d2f':'#da3029',hi=gold?'#ffdc6c':'#ff6250',lo=gold?'#ce681e':'#a51c29';
    const paint=gradient(3,95,hi,red,red,lo);
    const glass=gradient(10,42,'#1c324c','#304c67','#5b8694');
    const lower=gradient(58,91,'#304063','#6b9b9e');
    const night=Math.floor((level-1)/3)%3===2;
    el(87,109,86,6,'#20172952');
    if(speed>.08){
      for(let i=0;i<4;i++){
        const a=((t*3+.31*i)%1)*20;
        box(-36+a,24+i*19,28-i*3,1.8,1,'#fff9cfb0');
      }
    }
    const bounce=Math.sin(t*15)*.55*speed;
    c.save();c.translate(0,bounce);
    // Roof fairing, rear overhang, and rounded windscreen end.
    box(16,0,89,8,4,red,ink,2);
    box(26,.8,67,2,.8,hi);
    box(3,89,160,15,6,'#302233',ink,2);
    c.beginPath();c.moveTo(2,13);c.quadraticCurveTo(2,4,12,4);c.lineTo(150,4);
    c.quadraticCurveTo(167,4,168,20);c.lineTo(169,92);
    c.quadraticCurveTo(169,101,159,101);c.lineTo(6,101);
    c.quadraticCurveTo(1,101,1,94);c.closePath();
    c.fillStyle=paint;c.fill();c.lineWidth=2.7;c.strokeStyle=ink;c.stroke();
    line([6,10,10,7,148,7,156,9],gold?'#ffefad':'#ff9c72',2);
    box(4,12,152,30,4,ink,ink,1.5);
    // Passengers behind the tinted upper deck windows.
    const seats=[11,31,51,71,91,111,131];
    function passenger(a,b,j){
      const person=['#ffb644','#ea6656','#58c6a6','#f5978b'][(j+level)%4];
      const skin=['#ffddab','#f6b085','#ffce97'][(j+level)%3];
      box(a-8,b,5,11,2,'#203347');
      el(a,b+9,7.5,6.5,person,ink,1.2);
      el(a,b,6.4,6.4,ink);el(a+1.3,b+1.5,5,4.7,skin,ink,.8);
      path([a-5,b+1,a-3,b-5,a+2,b-5,a+6,b-2,a+3,b-1,a+2,b-2,a-1,b+1,a-1,b-1],ink);
      if(j%2===0)el(a-4.5,b-4.1,3.2,3.2,ink);
      el(a+3.9,b+1,1,1.35,ink);
      el(a+1.3,b+3,1.45,.75,'#ff9374');
    }
    c.save();
    box(6,14,148,26,3,glass);c.clip();
    for(let i=0;i<seats.length;i++){
      const start=seats[i];
      if(i!==1&&i!==5)passenger(start+6,30+Math.sin(i+2*t)*.6,i);
      else box(start+1,28,5,15,2,'#23364f');
    }
    for(let a of [9,55,102,144]){
      path([a,14,a+10,14,a-5,40,a-15,40],'#d2f0ff36');
      path([a+12,14,a+15,14,a,40,a-3,40],'#d2f0ff42');
    }
    if(night)box(6,14,148,26,0,'#ffd27036');
    for(let i=0;i<6;i++)box(26+i*20,12,2.6,30,0,ink);
    box(6,19,149,1.6,0,'#263044cc');box(6,14,149,1.25,0,'#c8ecec9a');
    c.restore();
    // Continuous black front lightbox and driver's windscreen.
    path([155,13,162,13,166,20,167,83,153,83,153,18],ink,ink,1);
    path([158,16,161,16,164,22,165,40,158,40],glass);
    path([157,57,165,57,165,81,157,81],lower);
    line([158,60,161,60,161,73],'#e4f5f34a',2);
    line([165,65,168,64,171,69],ink,2);box(169,68,4,7,1.5,red,ink,1.1);
    // Cream side flash with a wing symbol.
    box(2.6,43,151,12,.5,'#fff2c3');
    box(3,54,150,1.5,0,'#cd6821');
    path([8,46,21,46,24,49,13,49],red);
    path([14,50,25,50,30,46,34,46,27,53,18,53],lo);
    text('港島快線',55,48.7,9.1,lo);
    for(let j=0;j<3;j++)path([84+j*8,53,90+j*8,45,94+j*8,45,88+j*8,53],gold?'#c16823':'#e39627');
    box(119,42.7,36,12.5,1.5,ink);
    text(String(route),137,49,String(route).length>3?9:11,'#ffcc48','Arial');
    box(5,57,52,23,2.5,lower,ink,1.8);
    c.save();box(6,58,50,21,2,null);c.clip();
    passenger(16,71,3);passenger(43,70,2);
    path([25,58,34,58,22,79,13,79],'#f5fffc33');
    line([30,58,30,80],ink,2.6);line([5,63,57,63],ink,1.3);
    c.restore();
    box(59,56,26,43,1.8,ink,ink,1.5);
    for(const a of [61,73]){
      box(a,58,10,37,1,lower);
      box(a,59,1.2,32,0,'#a4ced7');
      box(a,76,10,2,0,'#e8bb45');box(a,89,10,6,0,'#253443');
    }
    box(87,57,34,23,2,lower,ink,1.8);
    c.save();box(88,58,32,21,1,null);c.clip();
    passenger(98,70,5);
    path([106,58,115,58,105,79,96,79],'#f5fffc33');
    line([105,58,105,80],ink,2);line([88,63,120,63],ink,1.4);
    c.restore();
    // Front boarding doors slide apart to reveal lit steps.
    box(123,56,30,44,1.6,ink,ink,1.7);
    box(125,58,26,40,1,'#4b3841');
    line([127,91,127,61,132,61], '#ffca46',1.6);
    for(let j=0;j<3;j++)box(125,87+j*4,26,2,0,'#ffc657');
    c.save();box(124,57,28,41,0,null);c.clip();
    for(let j=0;j<2;j++){
      const a=124+j*14+(j?1:-1)*opening*13;
      box(a,57,14,42,1,ink);box(a+1,58,12,36,1,lower);box(a+2,59,1.4,33,0,'#bdf8ff6b');
      path([a+12,65,a+12,70,a+1,84,a+1,79],'#bdefff49');
      box(a+1,76,12,1.9,0,'#e7c64c');box(a+1,90,12,5,0,'#253443');
    }
    c.restore();
    box(122,99,33,2,0,'#f2a53d');
    box(2,84,5,10,1,'#8c2027',ink,.8);box(2.3,86,4,3,0,'#ffcb64');
    box(156,85,11,6,2,'#fff5bb',ink,1.1);box(162,86,4,4,1,'#ffae31');
    if(night)path([166,86,236,63,237,108,166,91],'#fff59851');
    box(157,94,10,4,1,'#ffdc62',ink,1);
    for(let i=0;i<4;i++)line([8,83+i*2.4,16,83+i*2.4],ink,1.2);
    for(const a of [54,88,118,154])box(a,93,3,1.9,.6,'#ffdf6f');
    c.restore();
    for(let a of [27,49,104]){
      el(a,101.5,11.9,11.5,'#252336',ink,1.3);
      el(a,102,7.2,7.2,'#c2c2b3','#101b2e',1.2);
      el(a,102,4.8,4.8,'#73717d',ink,.8);
      el(a,102,2.4,2.4,chalk,ink,.8);
      arc(a,101.5,9.6,3.7,5.5,'#576172',1.35);
      for(let j=0;j<6;j++){
        const r=j*PI/3+(speed>.05?t*16:0);
        el(a+5.2*Math.sin(r),102+5.2*Math.cos(r),.88,.88,ink);
      }
    }
    c.restore();
  }
  function stop(c,x,y,route){
    c.save();c.translate(x,y);
    const {el,box,text,line}=tools(c);
    el(2,0,14,3,'#4d263954');
    box(-3,-72,6,69,1,'#cc3832',ink,1.8);
    box(-2,-71,1.5,65,0,'#ff9b70');
    box(-7,-7,14,6,1,'#52424c',ink,1.8);
    box(-11,-60,22,32,2,'#fff4d1',ink,1.6);
    box(-10,-58.6,20,6,.7,'#26706d');
    for(let i=0;i<5;i++){
      const y=-50+i*4.3;
      box(-8,y,4,2,.5,'#ca3938');box(-2,y,10-i%3,1.6,.5,'#65606b');
    }
    el(0,-78,17,17,'#e13433',ink,2.2);
    el(0,-78,13.7,13.7,'#fff6d8');
    box(-10,-87,20,7,2,'#c72f2f');
    text('巴士',0,-83.5,6.25,'#fff7dc');
    text(String(route),0,-74,String(route).length>3?8.6:11.3,ink,'Arial');
    line([-6,-68.4,6,-68.4],'#d1322d',1);
    c.restore();
  }
  function runner(c,x,y,phase,pose,skin){
    c.save();c.translate(x,y);
    const {box,el,path,line,arc,gradient}=tools(c);
    const run=pose==='run',sad=pose==='sad',win=pose==='win';
    skin=(Number(skin)||0)%4;
    const cat=skin===1,hardhat=skin===2,star=skin===3;
    const hair=['#362432','#884726','#372d3d','#413173'][skin];
    const hairLight=['#725066','#df8143','#665056','#8766c6'][skin];
    const jacket=['#fffdf1','#ff7882','#ffad29','#7edfc4'][skin];
    const clothShadow=['#96becd','#ce4151','#da7732','#3caa90'][skin];
    const pants=['#273d5a','#4a3449','#2f4764','#5b438c'][skin];
    const tie=['#df3031','#ffdc56','#ffe67a','#ee4383'][skin];
    const peach=['#ffcc97','#ffd6ae','#e9a36c','#ffc180'][skin];
    const sweep=run?Math.cos(phase):0, lift=run?Math.sin(phase):0;
    const bob=run?-2.65*sweep*sweep:win?-3+2*Math.sin(phase*2):0;
    const slant=run?4.3:sad?1.8:win?-1.2:0;
    el(0,0,run?18:14,3.1,'#66393d55');
    if(run){
      for(let j=0;j<3;j++){
        const a=phase+j*2.1,dx=-18-7*Math.sin(a);
        el(dx,-3-Math.abs(Math.cos(a)*2),2.5+(j%2),2,'#ffffdaac');
      }
      line([-26,-18,-20,-18],'#fffacf',1.8);
    }
    function limb(pts,color,w=5.1){
      line(pts,ink,w+3.6);line(pts,color,w);
    }
    function leg(s){
      const swing=run?s*sweep:0;
      const raise=run?Math.max(0,s*lift):0;
      const footX=run?11.9*swing:s*5,footY=-3.3-8.7*raise+(win?bob:0);
      const hipX=s*2.4,hipY=-17+bob;
      const kneeX=run?(hipX+footX)*.5+2.2+6*raise:s*4;
      const kneeY=(hipY+footY)*.5-2.8*raise-Math.max(0,swing)*1.2;
      limb([hipX,hipY,kneeX,kneeY,footX,footY-1],s>0?'#2d2a45':pants,4.7);
      c.save();c.translate(footX,footY);c.rotate(run?-.7*raise-.17*swing:0);
      box(-3.3,-2.6,10,5.2,2.4,'#423548',ink,1.7);
      line([-2,1.5,5,1.5],star?'#ffdf5c':'#f9e6c9',1.3);
      c.restore();
    }
    leg(1);leg(-1);
    c.translate(0,bob);
    function arm(near){
      const side=near?-1:1;
      let handX=run?(near?-10:11)-sweep*side*7:side*10;
      let handY=run?(near?-17-Math.max(0,sweep)*8:-25+sweep*6):-16;
      let elbowX=run?(near?-10:8)-sweep*side*5:side*9,elbowY=-21;
      if(win){handX=side*21;handY=-44;elbowX=side*16;elbowY=-33}
      if(sad){handX=side*8+2;handY=-14;elbowX=side*9+1}
      const sx=slant+side*4,sy=-28;
      limb([sx,sy,elbowX,elbowY,handX,handY],peach,3.75);
      limb([sx,sy,elbowX,elbowY],jacket,4.65);
      if(near){
        c.save();c.translate(handX-2,handY+3);c.rotate(win?.65:run?.25*sweep-.32:0);
        box(-3,-2,6,4,.8,null,ink,1.6);
        box(-7,1,14,9,1.5,'#764739',ink,1.8);
        box(-7,1,14,4.4,1.2,'#b26a44',ink,1.1);
        box(-1.5,4,3,2.5,.6,'#ffd354',ink,.9);
        c.restore();
      }
      el(handX,handY,3.1,3.15,peach,ink,1.6);
      el(handX+1.6,handY-1.4,1.36,1.1,peach);
    }
    arm(false);
    // Shirt, belt and a tie blowing backwards.
    path([slant-6,-32,slant+5,-32,8,-18,6,-15,-6,-15,-7,-18],jacket,ink,2);
    path([slant-5,-27,slant+1,-23,6,-19,-5,-18],clothShadow);
    box(-6.4,-18.2,13,3,1,ink);box(2.5,-17.6,3,2,0,'#ffcf52');
    if(hardhat)line([-4,-22,6,-22],'#fff395',2);
    path([slant-4,-31,slant+3,-26,slant+5,-31],chalk,ink,1.1);
    if(run){
      path([slant+2,-29,slant+6,-28,12,-25,9,-22,3,-23,1,-26,5,-26],tie,ink,1.25);
    }else path([slant+1,-29,slant+5,-29,slant+5,-22,slant+2,-20,slant,-22],tie,ink,1);
    arm(true);
    // Oversized face and windswept quiff.
    c.translate(slant+1,sad?-44:-46.5);
    c.rotate(sad?.21:run?-.065+.05*lift:win?-.1:0);
    el(-1.5,-2,17,15.9,hair,ink,2.3);
    if(cat){
      for(const j of [-1,1]){
        c.save();c.translate(j*10-2,-12);c.rotate(j*.35);
        path([-7,3,0,-12,8,2],hair,ink,2);path([-4,1,0,-8,5,1],'#ffad9d');c.restore();
      }
    }
    el(2,1,16.3,14.5,gradient(-6,15,'#ffe2b2',peach,hardhat?'#d18651':'#f8ac76'),ink,2.1);
    c.beginPath();c.moveTo(-12,6);c.quadraticCurveTo(-10,6,-8,2);
    c.lineTo(-8,-3);c.lineTo(-3,-1);c.lineTo(-3,-5);
    c.quadraticCurveTo(6,-2,10,-8);c.lineTo(17,-4);
    c.quadraticCurveTo(16,-9,13,-11);c.lineTo(15,-14);
    c.quadraticCurveTo(9,-13,5,-16);c.quadraticCurveTo(0,-20,-10,-16);
    c.lineTo(-17,-18);c.lineTo(-14,-14);c.lineTo(-21,-13);
    c.lineTo(-17,-9);c.lineTo(-21,-7);c.lineTo(-17,-4);
    c.quadraticCurveTo(-17,4,-12,6);c.fillStyle=hair;c.fill();c.lineWidth=2;c.strokeStyle=ink;c.stroke();
    path([-14,-9,-8,-14,1,-15,5,-12,-3,-12,-8,-9,-7,-12],hairLight);
    el(-11.5,5,4.1,4.3,peach,ink,1.8);arc(-11.4,5.2,1.5,PI,PI*1.9,'#c46a4f',1.4);
    if(hardhat){
      c.save();c.rotate(-.06);el(-1,-9,16.4,12.2,'#ffcf32',ink,2);
      box(-4,-22.7,7.7,13,3,'#ffdd54',ink,1.8);
      box(-18.8,-10.5,38.5,5.5,2.5,'#ffd239',ink,2);
      line([-15,-8,16,-8],'#ffe774',1.6);c.restore();
    }
    for(const [j,u] of [[-1,1],[1,13]]){
      if(win)arc(u,3.2,2.55,PI,PI*2,ink,1.9);
      else{
        el(u,2.2,2.04,3.25,'#2d202e');el(u+.8,1.1,.7,.83,'#fff9d3');
        line([u-j*2.5,sad?-1.6:run?-4.2:-3.3,u+j*2,sad?-3.6:run?-1.6:-3.2],ink,1.66);
      }
      el(u+1.7*j,6.1,2.8,1.5,'#ee8272');
    }
    if(cat)for(let k=0;k<2;k++)line([-6,5+k*3,-2,6+k*2],hair,1);
    if(star){
      line([-10,0,16,0],ink,1.5);
      for(const u of [1,13]){
        box(u-4.8,-1.5,9.6,6.8,2.4,'#234468',ink,1.6);
        line([u-1.7,3,u+1.3,-.3],'#8beae9',1.6);
      }
    }
    if(sad){
      arc(7,11,3.4,3.42,6.06,ink,1.8);
      el(-.1,7,1.7,3.1,'#7eddfa','#3b647f',.8);
    }else if(win||run){
      const w=win?4.4:3,h=win?3.8:3;
      el(7,9,w,h,'#842b33',ink,1.6);
      el(7,10.1,w*.66,h*.35,'#ff9182');
    }else arc(7,6.5,3.5,.25,2.87,ink,1.7);
    if(run||sad){
      c.save();c.translate(-18,-3+(run?Math.sin(phase)*1.65:0));c.rotate(.35);
      path([0,-6,-2.6,0,-2,2,0,3,2.6,2,2.8,0],'#82e8fd',ink,1.2);
      el(-.8,0,.7,1.1,'white');c.restore();
    }
    if(win){
      for(const [u,v] of [[18,-15],[-21,-17],[24,-6]]){
        path([u-3,v,u-1,v-1,u,v-5,u+1,v-1,u+3,v,u+1,v+1,u,v+5,u-1,v+1],'#ffeb42',ink,1);
      }
    }
    c.restore();
  }
  return {city,bus,stop,runner};
})();
