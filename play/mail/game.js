'use strict';
Play(P=>{
  const {g,box,dot,text,T,clamp,rand}=P;
  const ink='#282441',cream='#fff3d3',gold='#ffcf4e';
  const colors=['#d64734','#007b68','#3759ac'];
  const labels=[T('港島','HK Island'),T('九龍','Kowloon'),T('新界','New Terr.')];
  const short=['HK','KLN','NT'];
  const districts=[
    [T('中環','Central'),T('灣仔','Wan Chai'),T('北角','North Point'),T('香港仔','Aberdeen')],
    [T('旺角','Mong Kok'),T('觀塘','Kwun Tong'),T('尖沙咀','Tsim Sha Tsui'),T('九龍城','Kowloon City')],
    [T('沙田','Sha Tin'),T('元朗','Yuen Long'),T('大埔','Tai Po'),T('屯門','Tuen Mun')]
  ];
  const xs=[72,200,328],ys=[257,148,257],cx=200,cy=398;
  let time,age,run,card,drag,dx,dy,fly,done,history,flash,won;
  const next=k=>({k,name:P.pick(districts[k])});
  function route(){
    if(Math.hypot(dx,dy)<39)return -1;
    if(-dy>Math.abs(dx)*.86)return 1;
    if(Math.abs(dx)>Math.max(32,dy*.8))return dx<0?0:2;
    return -1
  }
  function send(k){
    if(done||fly||k<0)return;
    drag=null;won=k===card.k;history=k;flash=.38;
    fly={a:cx+dx,b:cy+dy,k,t:0};
    if(won){
      run++;const bonus=run%5===0;
      P.add(bonus?3:1);P.good(run);
      if(bonus)time+=1.25;
      P.note(bonus?'+3  +1.25s':'+1',xs[k],ys[k]-30,bonus?'#fff990':'#deff93',bonus?21:26);
      P.burst(xs[k],ys[k],['#ffed82','#ffe8ba','#75efa8'],13,123)
    }else{
      run=0;P.bad();P.shake(3);
      P.note(T('錯區！','Wrong bin!'),xs[k],ys[k]-27,'#ffb9ad',20)
    }
  }
  function step(dt){
    flash=Math.max(0,flash-dt);
    if(!fly)return;
    fly.t+=dt;
    if(fly.t>=.21){
      fly=null;dx=dy=0;
      card=next(Math.floor(rand(0,3)))
    }
  }
  function poly(p,f,b=ink,w=2){
    g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
    if(f){g.closePath();g.fillStyle=f;g.fill()}
    if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}
  }
  const line=(p,b=ink,n=1.8)=>poly(p,null,b,n);
  function oval(x,y,u,v,f,s=ink,z=1.8,a=0){
    g.beginPath();g.ellipse(x,y,u,v,a,0,Math.PI*2);
    if(f){g.fillStyle=f;g.fill()}if(s){g.lineWidth=z;g.strokeStyle=s;g.stroke()}
  }
  function grad(y0,y1,...cs){
    const m=g.createLinearGradient(0,y0,0,y1);cs.forEach((col,j)=>m.addColorStop(j/(cs.length-1),col));return m
  }
  function skyline(t){
    box(-30,-120,460,880,0,grad(-25,268,'#6dc7d8','#ffd6aa','#ff997e'));
    dot(312,94,40,'#fff6a434');dot(312,94,31,'#fff6a460');dot(312,94,23,'#fffaca');
    for(let a of [30,93,372]){
      const u=a+5*Math.sin(t*.6+a);
      oval(u,66,16,11,'#fff9e7',null);oval(u+21,68,11,7,'#fff9e7',null);box(u-27,70,69,6,3,'#fff9e7')
    }
    poly([-20,157,15,119,70,139,130,112,240,144,289,126,318,135,350,122,430,161,430,240,-20,240],'#86adab',null);
    for(let i=0;i<25;i++){
      const x=17*i-4,h=28+i*47%47+i*39%44;
      box(x,191-h,15,h,1,i%2?'#516c84':'#62879a');
      for(let j=197-h;j<190;j+=6)box(x+2,j,9,2,0,j%3?'#ffda8c96':'#ffde9780')
    }
    line([89,142,89,84,98,84,98,120],'#4d556e',1.7);
    poly([75,187,75,108,86,119,86,96,110,115,110,190],'#395676',null);
    line([76,110,110,140,75,169,95,187],'#bde5df',1.8);
    line([86,96,110,116,75,143,110,172],'#bde5df',1.8);
    box(276,111,17,80,4,'#406987');box(279,106,11,44,2,'#406987');
    for(let i=0;i<4;i++)box(278+i*4,114,1,64,0,'#b2dad9');
    box(-12,187,431,144,0,grad(187,310,'#6bc5c3','#30929f','#367595'));
    for(let j=0;j<40;j++)box((j*73)%397-5,190+j*29%73,9+j%15,1.5,1,'#fff8ca93');
    // Tiny crossing ferry behind the letter boxes.
    g.save();g.translate(200+Math.sin(t*.42)*90,226+1.2*Math.cos(4*t));
    poly([-31,-4,31,-4,22,6,-23,6],'#264947',ink,1);
    box(-22,-15,44,12,3,cream,ink,1.4);box(-24,-17,48,4,1,'#287866',ink,1.4);
    for(let i=0;i<6;i++)box(-19+i*7,-13,4,6,1,'#26545e');
    line([-31,7,31,7],cream,1.8);g.restore();
    box(-24,276,450,500,0,'#93492b',ink,2.8);
    for(let i=0;i<9;i++){
      const y=281+i*58;
      box(-16,y,430,56,1,i%2?'#dc884c':'#d17c47','#844529',1);
      line([-30,y+2,430,y+2],'#facd7b',2);
      for(let j=0;j<7;j++)line([j*69-5,y+16+j%3*9,j*69+28,y+15+j%3*9,j*69+42,y+17+j%3*9],'#8b3c3136',1.8)
    }
  }
  function landmark(k,x,y,scale=1){
    g.save();g.translate(x,y);g.scale(scale,scale);
    if(k===0){
      line([1,-16,1,9],ink,1.6);
      poly([0,-14,-10,-9,-14,2,0,2],cream,ink,1.2);
      poly([3,-11,11,-4,13,2,3,2],gold,ink,1.1);
      poly([-16,5,16,5,10,10,-11,10],ink,null);
    }else if(k===1){
      box(-6,-10,12,22,1,'#f4a978',ink,1.5);
      poly([-8,-10,0,-16,8,-10],gold,ink,1.3);
      oval(0,-5,4,4,cream,ink,1);line([0,-7,0,-5,2,-5],ink,1);
      line([-2,2,-2,8],ink);line([2,2,2,8],ink);
    }else{
      dot(10,-9,4,gold);
      poly([-16,9,-5,-12,5,9],cream,ink,1.4);
      poly([-6,9,6,-6,16,9],'#8adc99',ink,1.5);
    }
    g.restore()
  }
  function arrow(k,x,y,shade){
    g.save();g.translate(x,y);g.rotate((k-1)*Math.PI/2);
    poly([-4,10,-4,-2,-10,-2,0,-13,10,-2,4,-2,4,10],shade,ink,1.6);g.restore()
  }
  function slot(k){
    const active=route()===k&&drag,react=flash>0&&history===k;
    g.save();g.translate(xs[k],ys[k]+(react?3*Math.sin(flash*20):0));
    oval(0,53,60,9,'#431b2e59',null);
    if(active||react)box(-62,-70,124,131,23,react&&!won?'#fa7b64':gold,ink,2.7);
    box(-55,-54,110,108,13,colors[k],ink,2.6);
    box(-55,-15,110,69,13,'#05082c23');
    box(-55,37,110,16,7,'#00062a42',ink,1.6);
    box(-58,-63,116,29,13,colors[k],ink,2.6);
    box(-50,-56,100,5,2,'#ffffff66');
    box(-58,-44,116,11,4,colors[k],ink,2);
    oval(0,-49,24,16,colors[k],ink,2.2);landmark(k,0,-48,.86);
    box(-46,-30,92,24,5,cream,ink,1.9);
    text(labels[k],0,-18,P.en?14:16,colors[k]);
    box(-46,-3,92,12,5,ink,'#150c28',1.5);
    line([-41,6,41,6],'#ffffff49',1.5);
    arrow(k,-31,25,gold);text(short[k],11,24,17,'#fffaf1');
    for(let a of [-1,1])dot(a*44,45,2.4,'#fadc8a');
    g.restore()
  }
  function envelope(x,y,r,scale){
    const {k,name}=card,col=colors[k];
    g.save();g.translate(x,y);g.rotate(r);g.scale(scale,scale);
    box(-103,-60,216,137,10,'#361f3963');
    box(-108,-68,216,136,9,cream,ink,3);
    g.save();g.clip();
    for(let j=-10;j<10;j++){
      const a=14*j;
      poly([a-57,68,a+26,-68,a+35,-68,a-48,68],j%2?'#e54e3a':'#286595',null)
    }
    g.restore();
    box(-101,-61,202,122,5,'#fff8d9',ink,1.2);
    box(-92,-51,95,38,5,col,ink,1.8);
    text(short[k],-46,-32,24,'#fff8dc');
    // Perforated stamp, matching district symbol and a little circular postmark.
    box(42,-51,45,43,3,col,ink,1.6);
    for(let j=0;j<6;j++)for(let a of [0,1]){
      dot(46+j*7,-51+a*43,1.7,'#fff8d9');dot(42+a*45,-47+j*7,1.7,'#fff8d9');
    }
    landmark(k,64,-29,1.04);
    oval(26,-23,18,18,null,'#43324fa6',1.8);
    oval(26,-23,14,14,null,'#43324fa6',.8);
    text('HK',26,-24,10,'#43324fa6');
    box(-92,-2,184,54,5,'#ffedbf',col,1.4);
    text(labels[k],0,13,P.en?19:21,col);
    text(name,0,37,16,ink);
    g.restore()
  }
  return {
    reset(){
      time=18;run=age=dx=dy=flash=0;history=-1;done=won=false;drag=fly=null;card=next(0)
    },
    tap(x,y){if(!done&&!fly){drag={x,y};dx=dy=0}},
    move(x,y){if(!done&&drag){dx=x-drag.x;dy=y-drag.y}},
    release(){if(!done&&drag){const k=route();drag=null;if(k===-1)dx=dy=0;else send(k)}},
    key(k,repeat){if(!repeat&&!drag)send(({ArrowLeft:0,ArrowUp:1,ArrowRight:2,1:0,2:1,3:2})[k]??-1)},
    update(dt){
      if(done)return;
      step(dt);age+=dt;time=Math.max(0,time-dt);
      if(!time){done=true;drag=null;P.over()}
    },
    after:step,
    draw(g,t){
      g.save();g.lineCap=g.lineJoin='round';skyline(P.calm?0:t);
      for(let i=0;i<3;i++)slot(i);
      for(let i=0;i<3;i++){
        g.save();g.translate(cx,cy+16-i*3);g.rotate(.022*(i-1));
        box(-106,-64,212,132,8,'#dbbc98',ink,1.7);g.restore()
      }
      if(fly){
        const u=clamp(fly.t/.21,0,1),s=u*u*(3-2*u);
        envelope(fly.a+(xs[fly.k]-fly.a)*s,fly.b+(ys[fly.k]-fly.b)*s-40*Math.sin(u*Math.PI),(fly.k-1)*.25*(1-u),1-.95*u)
      }else{
        const v=drag?0:P.calm?0:2*Math.sin(4*t);
        envelope(cx+clamp(dx,-147,147),cy+clamp(dy,-251,114)+v,clamp(dx/700,-.28,.28),1);
      }
      box(24,495,352,123,17,'#412738',ink,2);
      box(24,490,352,123,17,cream,ink,2.6);
      text(T('睇信封顏色，掃去同色郵筒','Flick to the matching postbox'),200,513,P.en?17:19,ink);
      for(let k=0;k<3;k++){
        const a=91+k*109;
        box(a-50,535,100,38,9,colors[k],ink,2);
        arrow(k,a-31,554,gold);text(short[k],a+12,553,18,cream);
      }
      text(T('連中 5 封，嗰封值 3 分，再加 1.25 秒！','Every fifth in a row earns 3 pts and 1.25s!'),200,592,P.en?14:15,ink);
      box(14,8,372,43,13,ink);
      text(time.toFixed(1)+'s',63,29,20,time<4?'#ff9378':cream);
      box(108,23,130,12,6,'#140f27');box(108,23,130*clamp(time/18,0,1),12,6,time<4?'#f46246':gold);
      text(T('連中 ','Streak ')+run,312,28,17,gold);
      g.restore()
    },
    peek:()=>({card,time,run,fly,done})
  }
});
