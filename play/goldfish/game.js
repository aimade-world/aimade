'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,X0=22,X1=378,Y0=100,Y1=566,NR=40,WEAR=.16,SINK=.25;
  // Small gold ones, quick red-and-white ones worth two, and heavy black ones worth three.
  const KIND=[{r:13,pts:1,wt:.02,v:48,c:'#ff8a1f',f:'#ffb866'},{r:13,pts:2,wt:.03,v:86,c:'#f4f4f4',f:'#e2371f'},{r:19,pts:3,wt:.07,v:30,c:'#2b2440',f:'#57507a'}];
  let fish,net,down,paper,lives,byKey,spawn,torn,wet,up;
  const quick=()=>1+Math.min(1,P.score*.006);
  function born(inside){
    const r=Math.random(),k=r<.6?0:r<.85?1:2,e=Math.floor(rand(0,4)),x=inside?rand(X0+30,X1-30):e===0?X0+4:e===1?X1-4:rand(X0,X1),y=inside?rand(Y0+30,Y1-30):e===2?Y0+4:e===3?Y1-4:rand(Y0,Y1);
    fish.push({x,y,k,a:Math.atan2(333-y,200-x)+rand(-.8,.8),ph:rand(0,6)});
  }
  function tear(){torn=.5;down=false;lives--;P.bad();P.shake(7);P.note(P.T('紙網穿了','The net tore'),net.x,net.y-50,'#ffb3a6',22);P.burst(net.x,net.y,['#fff','#e6eef5'],14,160);if(lives<=0)P.over();else paper=1}
  function dip(x,y){if(down||torn>0)return;net.x=clamp(x,X0,X1);net.y=clamp(y,Y0,Y1);down=true;wet=0;up=false;P.tone(260,.05,'sine',.07)}
  // The net needs a moment to sink, so a quick dab still stays under long enough for the fish to notice.
  function lift(){
    if(!down)return;if(wet<SINK){up=true;return}down=false;
    const got=fish.filter(f=>Math.hypot(f.x-net.x,f.y-net.y)<NR-4),wt=got.reduce((n,f)=>n+KIND[f.k].wt,0);
    if(!got.length){paper-=.03;P.tone(200,.05,'triangle',.05);if(paper<=0)tear();return}
    // A net carrying more than its paper can bear tears, and everything in it swims off.
    // Each extra fish in the same scoop wins a little paper back, so scooping a group is what keeps a net alive.
    if(wt>paper){tear();return}
    const pts=got.reduce((n,f)=>n+KIND[f.k].pts,0);fish=fish.filter(f=>!got.includes(f));paper=Math.min(1,paper-wt+(got.length-1)*.04);
    P.add(pts);P.good(Math.min(12,got.length*3));P.note('+'+pts,net.x,net.y-44,'#ffd23f',got.length>1?30:24);P.burst(net.x,net.y,['#9fe0ff','#fff'],10,150);
  }
  return {
    hover:true,
    reset(){fish=[];for(let i=0;i<12;i++)born(true);net={x:200,y:330};down=false;paper=1;lives=3;byKey=false;spawn=1;torn=0;wet=0;up=false},
    tap(x,y){dip(x,y)},move(x,y){net.x=clamp(x,X0,X1);net.y=clamp(y,Y0,Y1)},release(){lift()},
    key(){},
    update(dt){
      torn-=dt;const kx=(P.keys.ArrowRight?1:0)-(P.keys.ArrowLeft?1:0),ky=(P.keys.ArrowDown?1:0)-(P.keys.ArrowUp?1:0);net.x=clamp(net.x+kx*280*dt,X0,X1);net.y=clamp(net.y+ky*280*dt,Y0,Y1);
      if(P.keys[' ']&&!byKey){byKey=true;dip(net.x,net.y)}else if(!P.keys[' ']&&byKey){byKey=false;lift()}
      if(down){wet+=dt;if((paper-=WEAR*dt)<=0)tear();else if(up&&wet>=SINK)lift()}
      if(fish.length<Math.min(15,12+P.score/40)&&(spawn-=dt)<=0){born(false);spawn=.55}
      const q=quick(),shy=Math.min(4,1.2+P.score*.02);
      fish.forEach(f=>{
        const K=KIND[f.k],dx=f.x-net.x,dy=f.y-net.y,near=down&&dx*dx+dy*dy<90*90;f.ph+=dt*(near?14:8);
        // Fish drift about, turn back from the glass, edge away from a net that is in the water, and otherwise keep loose company.
        let want=null,rate=3;if(f.x<X0+26||f.x>X1-26||f.y<Y0+26||f.y>Y1-26)want=Math.atan2(333-f.y,200-f.x);else if(near){want=Math.atan2(dy,dx);rate=shy}
        else{let sx=0,sy=0,n=0;for(const o of fish)if(o!==f&&Math.abs(o.x-f.x)<110&&Math.abs(o.y-f.y)<110){sx+=o.x;sy+=o.y;n++}if(n&&Math.hypot(sx/n-f.x,sy/n-f.y)>26){want=Math.atan2(sy/n-f.y,sx/n-f.x);rate=1.3}}
        f.a+=rand(-1,1)*2.2*dt;if(want!==null){const d=((want-f.a)%6.2832+9.4248)%6.2832-3.1416;f.a+=clamp(d,-1,1)*rate*dt}
        const v=K.v*q*(near?1.5:1);f.x=clamp(f.x+Math.cos(f.a)*v*dt,X0+4,X1-4);f.y=clamp(f.y+Math.sin(f.a)*v*dt,Y0+4,Y1-4);
      });
    },
    draw(g,t){
      g.fillStyle='#7a4a22';g.fillRect(-20,-110,W+40,H+220);box(X0-12,Y0-12,X1-X0+24,Y1-Y0+24,22,'#c9ced6');
      const water=g.createLinearGradient(0,Y0,0,Y1);water.addColorStop(0,'#3fa6dc');water.addColorStop(1,'#1f6fae');box(X0,Y0,X1-X0,Y1-Y0,14,water);
      g.strokeStyle='#ffffff30';g.lineWidth=3;g.lineCap='round';for(let i=0;i<7;i++){const x=50+(i*53)%300,y=140+(i*97)%390,w=P.calm?0:Math.sin(t*1.5+i)*8;g.beginPath();g.moveTo(x+w,y);g.quadraticCurveTo(x+18+w,y-8,x+36+w,y);g.stroke()}
      const ring=(x,y,r,a)=>{g.strokeStyle='#8a5a2b';g.lineWidth=7;g.beginPath();g.moveTo(x+r*.7,y+r*.7);g.lineTo(x+r*.7+46,y+r*.7+46);g.stroke();dot(x,y,r-3,`rgba(255,255,255,${a})`);g.strokeStyle='#e2371f';g.lineWidth=6;g.beginPath();g.arc(x,y,r,0,6.2832);g.stroke()};
      if(down)ring(net.x,net.y,NR,.12+paper*.3);
      fish.forEach(f=>{const K=KIND[f.k],r=K.r,wag=P.calm?0:Math.sin(f.ph)*.5;g.save();g.translate(f.x,f.y);g.rotate(f.a);
        g.fillStyle='#0000002a';g.beginPath();g.ellipse(3,6,r*1.2,r*.6,0,0,6.3);g.fill();
        g.save();g.translate(-r*.9,0);g.rotate(wag);g.fillStyle=K.f;g.beginPath();g.moveTo(0,0);g.lineTo(-r*1.1,-r*.75);g.lineTo(-r*.8,0);g.lineTo(-r*1.1,r*.75);g.closePath();g.fill();g.restore();
        g.fillStyle=K.c;g.beginPath();g.ellipse(0,0,r*1.15,r*.62,0,0,6.3);g.fill();g.fillStyle=K.f;g.beginPath();g.ellipse(-r*.1,0,r*.5,r*.34,0,0,6.3);g.fill();dot(r*.72,-r*.26,2.2,'#0f1222');dot(r*.72,r*.26,2.2,'#0f1222');g.restore()});
      // Out of the water the net shows how much paper is left; a torn net flashes.
      if(!down&&(torn<=0||Math.floor(t*16)%2)){g.fillStyle='#00000030';g.beginPath();g.ellipse(net.x+8,net.y+12,NR,NR*.8,0,0,6.3);g.fill();ring(net.x,net.y,NR+3,torn>0?.1:.25+paper*.65)}
      P.meter(paper,paper<.25?'#ff5a5a':'#fff',22);P.text(P.T('紙網','Net'),W/2,48,14,'#ffe9c9');P.hearts(lives,3,28,62);
      if(P.score<3)P.text(P.T('按住落網，等魚游入圈再放手撈起','Hold to dip the net, let go when fish are inside the ring'),W/2,612,P.en?12:14,'#ffe9c9');
    },
    peek:()=>({fish,net,down,paper,NR,KIND,dip,lift,torn})
  };
});
