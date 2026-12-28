'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,L=40,BX=164,BY=324,B=72,V=210,TINT=['#e2371f','#ffd23f','#38a3ff','#7be07b','#ff9a5c','#f4f4f4','#c79bff'];
  // Four one-way lanes, keeping left. p is how far a car's nose has travelled from its start; `stop` is p at the stop line.
  const LANES=[{x:216,y:-40,dx:0,dy:1,stop:BY+40,ax:'v',len:H+80+L},{x:184,y:H+40,dx:0,dy:-1,stop:H+40-BY-B,ax:'v',len:H+80+L},
    {x:-40,y:342,dx:1,dy:0,stop:BX+40,ax:'h',len:W+80+L},{x:W+40,y:378,dx:-1,dy:0,stop:W+40-BX-B,ax:'h',len:W+80+L}];
  let q,tm,green,lives,flash;
  const base=()=>Math.max(.95,4.2-P.score*.02),patience=()=>Math.max(3.2,9-P.score*.025);
  // The space a car covers: from its nose back by its length, 24 wide.
  const rect=(c,ln)=>{const nx=ln.x+ln.dx*c.p,ny=ln.y+ln.dy*c.p,tx=nx-ln.dx*L,ty=ny-ln.dy*L;return [Math.min(nx,tx)-(ln.dx?0:12),Math.min(ny,ty)-(ln.dy?0:12),Math.max(nx,tx)+(ln.dx?0:12),Math.max(ny,ty)+(ln.dy?0:12)]};
  const lose=(text,x,y)=>{lives--;P.bad();P.shake(7);P.note(text,x,y,'#ffb3a6',20);if(lives<=0)P.over()};
  const flip=to=>{if(to&&to===green)return;green=green==='v'?'h':'v';P.tone(green==='v'?620:500,.07,'square',.06)};
  return {
    reset(){q=[[],[],[],[]];tm=LANES.map(()=>rand(.3,2.4));green='v';lives=3;flash=0},
    tap(){flip()},
    key(k,again){if(again)return;if(k===' '||k==='Enter')flip();else if(k==='ArrowUp'||k==='ArrowDown')flip('v');else if(k==='ArrowLeft'||k==='ArrowRight')flip('h')},
    update(dt){
      flash-=dt;
      LANES.forEach((ln,i)=>{
        if((tm[i]-=dt)<=0){const last=q[i].at(-1);if(last&&last.p<L+16)tm[i]=.3;else{q[i].push({p:0,v:V,c:P.pick(TINT),wait:0});tm[i]=rand(.7,1.3)*base()}}
        const go=green===ln.ax;let lead=null,head=true;
        q[i]=q[i].filter(c=>{
          c.v=Math.min(V,c.v+520*dt);let lim=lead?lead.p-L-12:Infinity;if(!go&&c.p<=ln.stop)lim=Math.min(lim,ln.stop);
          const np=c.p+c.v*dt;if(np>lim){c.p=Math.max(c.p,lim);c.v=0}else c.p=np;
          // Only the car at the front of a red light loses patience.
          if(c.p<=ln.stop&&head){head=false;if(!go&&c.p>ln.stop-2&&(c.wait+=dt)>patience()){c.wait=0;lose(P.T('等到發火 −1','Kept waiting −1'),ln.x+ln.dx*c.p+(ln.dx?0:ln.x<200?-60:60),ln.y+ln.dy*c.p+(ln.dy?0:ln.y<360?-34:40))}}
          if(!c.done&&c.p>ln.stop+B+L){c.done=true;P.add(1);P.tone(560+P.score%8*30,.04,'triangle',.05)}
          lead=c;return c.p<ln.len;
        });
      });
      // Two cars from crossing roads in the box at once is a crash.
      const inBox=i=>q[i].filter(c=>c.p>LANES[i].stop&&c.p<LANES[i].stop+B+L);
      for(const a of [0,1])for(const b of [2,3])for(const ca of inBox(a))for(const cb of inBox(b)){
        if(ca.hit||cb.hit)continue;const ra=rect(ca,LANES[a]),rb=rect(cb,LANES[b]);
        if(ra[0]<rb[2]-3&&rb[0]<ra[2]-3&&ra[1]<rb[3]-3&&rb[1]<ra[3]-3){ca.hit=cb.hit=true;flash=.3;P.burst(BX+B/2,BY+B/2,['#ffd23f','#ff7a1f','#fff'],22,240);lose(P.T('撞車 −1','Crash −1'),BX+B/2,BY-30)}
      }
      for(let i=0;i<4;i++)q[i]=q[i].filter(c=>!c.hit);
    },
    draw(g,t){
      g.fillStyle='#8fb37a';g.fillRect(-20,-110,W+40,H+220);
      for(const [x,y,w,h] of [[-20,-110,BX-6+20,BY-6+110],[BX+B+6,-110,W,BY-6+110],[-20,BY+B+6,BX-6+20,H],[BX+B+6,BY+B+6,W,H]])box(x,y,w,h,0,'#c9c2b2');
      for(let i=0;i<12;i++){const x=[40,110,290,360][i%4],y=[90,200,470,560][(i/4|0)+i%2];dot(x,y,17,'#4f9a52');dot(x-6,y-6,7,'#66b36a')}
      g.fillStyle='#3a3f4d';g.fillRect(BX,-110,B,H+220);g.fillRect(-20,BY,W+40,B);
      g.strokeStyle='#ffffffb0';g.lineWidth=3;g.setLineDash([14,14]);g.beginPath();g.moveTo(200,-110);g.lineTo(200,BY-8);g.moveTo(200,BY+B+8);g.lineTo(200,H+110);g.moveTo(-20,360);g.lineTo(BX-8,360);g.moveTo(BX+B+8,360);g.lineTo(W+20,360);g.stroke();g.setLineDash([]);
      // The yellow box: no stopping inside.
      g.strokeStyle='#ffd23f';g.lineWidth=3;g.strokeRect(BX+3,BY+3,B-6,B-6);g.lineWidth=2;g.beginPath();for(let i=1;i<4;i++){const d=i*B/4;g.moveTo(BX+d,BY+3);g.lineTo(BX+3,BY+d);g.moveTo(BX+B-d,BY+B-3);g.lineTo(BX+B-3,BY+B-d);g.moveTo(BX+B-d,BY+3);g.lineTo(BX+B-3,BY+d);g.moveTo(BX+d,BY+B-3);g.lineTo(BX+3,BY+B-d)}g.stroke();
      g.fillStyle='#fff';g.fillRect(200,BY-5,36,4);g.fillRect(BX,BY+B+1,36,4);g.fillRect(BX-5,BY,4,36);g.fillRect(BX+B+1,BY+36,4,36);
      LANES.forEach((ln,i)=>q[i].forEach(c=>{
        const [x0,y0,x1,y1]=rect(c,ln),w=x1-x0,h=y1-y0;box(x0+2,y0+3,w,h,7,'#00000040');box(x0,y0,w,h,7,c.c);
        const nx=ln.x+ln.dx*(c.p-13),ny=ln.y+ln.dy*(c.p-13);box(nx-(ln.dx?5:9),ny-(ln.dy?5:9),ln.dx?10:18,ln.dy?10:18,3,'#1c2a3a');box(ln.x+ln.dx*(c.p-27)-(ln.dx?6:8),ln.y+ln.dy*(c.p-27)-(ln.dy?6:8),ln.dx?12:16,ln.dy?12:16,4,'#ffffff55');
        if(c.wait>patience()*.4){const k=c.wait/patience(),bx=ln.dx?ln.x+ln.dx*(c.p-20):ln.x+(ln.x<200?-30:30),by=ln.dy?ln.y+ln.dy*(c.p-20):ln.y+(ln.y<360?-28:28);dot(bx,by,13,k>.75?'#ff5a5a':'#ffd23f');P.text('!',bx,by+1,18,'#2b2440')}
      }));
      for(const [x,y,ax] of [[BX+B+18,BY-18,'v'],[BX-18,BY+B+18,'v'],[BX-18,BY-18,'h'],[BX+B+18,BY+B+18,'h']]){box(x-11,y-11,22,22,7,'#1c1a26');dot(x,y,7,green===ax?'#3dff8f':'#ff4a4a')}
      if(flash>0){g.fillStyle=`rgba(255,255,255,${flash*1.6})`;g.fillRect(-20,-110,W+40,H+220)}
      P.hearts(lives,3,28,32);
      if(P.score<4){box(40,566,320,46,14,'#0f1222cc');P.text(P.T('點一下轉燈，等黃格沒有車才轉','Tap to switch the lights once the yellow box is clear'),W/2,589,P.en?12:14,'#fff')}
    },
    peek:()=>({q,green,LANES,B,L,pat:patience()})
  };
});
