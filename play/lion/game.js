'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,FLOOR=610,HOME=92;
  let poles,at,cam,charge,hold,armed,jump,fall;
  const add=()=>{const p=poles.at(-1),s=P.score;poles.push({x:p.x+rand(100,Math.min(250,150+s*4)),w:Math.max(34,72-s*1.1),top:rand(404,484),green:s>=3&&Math.random()<.25})};
  function lion(x,y,squash,air){
    g.save();g.translate(x,y);g.scale(1+squash*.18,1-squash*.26);
    box(-30,-34,46,30,12,'#e2371f');for(let i=0;i<3;i++)box(-26+i*13,-34,6,30,0,'#ffd23f');g.strokeStyle='#e2371f';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(-22,-6);g.lineTo(-22-(air?8:0),0);g.moveTo(4,-6);g.lineTo(4+(air?8:0),0);g.stroke();
    dot(14,-36,23,'#e2371f');dot(14,-36,17,'#ffd23f');box(0,-30,30,16,7,'#fff7e6');dot(6,-44,6.5,'#fff');dot(22,-44,6.5,'#fff');dot(7,-44,3,'#1c1a26');dot(23,-44,3,'#1c1a26');dot(15,-25,3,'#1c1a26');
    g.fillStyle='#fff7e6';g.beginPath();g.arc(14,-58,7,0,6.3);g.fill();g.strokeStyle='#2fa36b';g.lineWidth=4;g.beginPath();g.moveTo(-2,-56);g.lineTo(-10,-66);g.moveTo(30,-56);g.lineTo(38,-66);g.stroke();g.restore();
  }
  return {
    reset(){poles=[{x:HOME,w:78,top:440}];for(let i=0;i<5;i++)add();poles.forEach(p=>p.green=false);at=0;cam=0;charge=0;hold=false;armed=true;jump=null;fall=null},
    tap(){hold=true},release(){hold=false},key(){},
    update(dt){
      const on=hold||P.keys[' ']||P.keys.ArrowUp,a=poles[at];cam+=(a.x-HOME-cam)*Math.min(1,dt*6);if(!on)armed=true;
      if(jump){
        if((jump.t+=dt/.55)<1)return;const x=jump.x,p=poles[jump.to];jump=null;
        if(!p){fall={x,y:a.top,v:0};P.over();return}
        const mid=Math.abs(x-p.x)<p.w*.18,pts=mid?(p.green?4:2):1;at=poles.indexOf(p);p.landed=x-p.x;P.add(pts);P.good(mid?9:3);P.burst(x,p.top,mid?['#ffd23f','#fff','#2fa36b']:['#fff','#ffd23f'],mid?18:8,150);
        if(mid)P.note(p.green?P.T('採青 +4','Lettuce +4'):P.T('正中 +2','Centre +2'),x-cam,p.top-96,'#ffd23f',24);if(mid)p.green=false;while(poles.length-at<6)add();return;
      }
      if(on&&armed)charge=Math.min(1,charge+dt*.9);
      else if(charge>0){const from=a.x+(a.landed||0),d=40+charge*300,x=from+d;jump={from,x,d,t:0,to:poles.findIndex((p,k)=>k>at&&Math.abs(x-p.x)<=p.w/2+4)};charge=0;armed=false;P.tone(260,.15,'triangle',.08,620)}
    },
    after(dt){if(fall){fall.v+=1500*dt;fall.y+=fall.v*dt}},
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,FLOOR);sky.addColorStop(0,'#7c1a12');sky.addColorStop(1,'#e2562f');g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);
      for(let i=0;i<7;i++){const x=((i*90-cam*.3)%630+630)%630-60,s=P.calm?0:Math.sin(t*2+i)*3;g.strokeStyle='#5b1410';g.lineWidth=2;g.beginPath();g.moveTo(x,-110);g.lineTo(x+s,96+i%3*26);g.stroke();g.beginPath();g.ellipse(x+s,116+i%3*26,15,19,0,0,6.3);g.fillStyle='#ffcf5c';g.fill();g.beginPath();g.ellipse(x+s,116+i%3*26,7,19,0,0,6.3);g.fillStyle='#fff3c4';g.fill()}
      g.fillStyle='#4a0d12';g.fillRect(-20,FLOOR,W+40,150);
      poles.forEach((p,k)=>{const x=p.x-cam;if(x<-80||x>W+80)return;box(x-p.w/2+5,p.top+10,p.w-10,FLOOR-p.top,3,'#b3261e');box(x-p.w/2+5,p.top+40,p.w-10,8,0,'#ffd23f');box(x-p.w/2,p.top,p.w,14,5,'#ffd23f');box(x-p.w*.18,p.top,p.w*.36,5,2,'#fff7e6');
        if(p.green){g.strokeStyle='#fff7e6';g.lineWidth=2;g.beginPath();g.moveTo(x,-110);g.lineTo(x,p.top-128);g.stroke();dot(x,p.top-116,14,'#2fa36b');dot(x-5,p.top-120,8,'#6fd69a')}});
      const a=poles[at];
      if(fall)lion(fall.x-cam,fall.y,0,true);
      else if(jump){const k=Math.min(1,jump.t),p=poles[jump.to],y0=a.top,y1=p?p.top:a.top+40;lion(jump.from+jump.d*k-cam,y0+(y1-y0)*k-Math.sin(k*Math.PI)*(70+jump.d*.22),0,true)}
      else{lion(a.x+(a.landed||0)-cam,a.top,charge,false);if(charge>0){const bx=a.x+(a.landed||0)-cam-40;box(bx,a.top-112,80,10,5,'#0000004d');box(bx,a.top-112,80*charge,10,5,'#ffd23f')}}
      if(P.score<3&&!jump&&!fall)P.text(P.T('按住蓄力，放手跳','Hold to charge, let go to jump'),W/2,560,17,'#fff7e6');
    },
    peek:()=>({poles,at,charge,jump})
  };
});
