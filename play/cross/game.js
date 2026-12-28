'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,pick}=P,LANE=64,PX=W/2,FOOT=474,BANK=12;
  const KINDS=[{len:60,c:'#d32f2f',top:'#f4f4f8'},{len:84,c:'#fff3d6',top:'#2f8f6b'},{len:124,c:'#f0a020',top:'#fff3e0'}];
  let row,best,lanes,time,clock,cam,dead,hop;
  // Every fourth row is pavement. On the road, the space between two vehicles always leaves time to step through.
  function lane(n){
    if(n%4===0)return {safe:true};
    const k=pick(KINDS),v=Math.min(330,rand(80,140)+P.score*1.6),period=k.len+rand(120,220)+v*.5;
    return {dir:Math.random()<.5?-1:1,v,period,off:rand(0,period),k,n:Math.ceil((W+260)/period)};
  }
  const xs=(l,t)=>{const total=l.n*l.period,out=[];for(let i=0;i<l.n;i++)out.push(((l.off+i*l.period+l.dir*l.v*t)%total+total)%total-130);return out};
  const hit=(n,t)=>{const l=lanes[n];return !l.safe&&xs(l,t).some(x=>Math.abs(x-PX)<l.k.len/2+12)};
  const ensure=()=>{while(lanes.length<row+14)lanes.push(lane(lanes.length))};
  function step(){if(dead)return;row++;hop=1;ensure();P.tone(420+row%8*30,.05,'triangle',.07);if(row>best){best=row;P.add(1);time=Math.min(BANK,time+.9)}}
  // Stepping back is a way out of a lane that is about to close. Only new ground scores.
  const back=()=>{if(!dead&&row>0&&row>best-2){row--;hop=1;P.tone(300,.05,'triangle',.06)}};
  return {
    reset(){row=best=0;lanes=[{safe:true}];clock=0;time=BANK;cam=0;dead=false;hop=0;ensure()},
    tap(x,y){y>FOOT+44?back():step()},
    key(k,again){if(again)return;if([' ','ArrowUp','Enter','w','W'].includes(k))step();else if(['ArrowDown','s','S'].includes(k))back()},
    update(dt){
      clock+=dt;hop=Math.max(0,hop-dt*9);cam+=(row*LANE-cam)*Math.min(1,dt*12);
      if(hit(row,clock)){dead=true;P.burst(PX,FOOT,['#fff','#ffd23f','#e2371f'],22,220);P.over()}
      else if((time-=dt)<=0){dead=true;P.note(P.T('行人燈熄了','The crossing light went out'),W/2,300,'#ffb3a6',22);P.over()}
    },
    draw(g,t){
      g.fillStyle='#3a3f4d';g.fillRect(-20,-110,W+40,H+220);
      for(let n=Math.max(0,row-3);n<row+11;n++){
        const l=lanes[n];if(!l)break;const y=FOOT-(n*LANE-cam);
        if(l.safe){g.fillStyle='#b9becb';g.fillRect(-20,y-LANE/2,W+40,LANE);g.fillStyle='#a3a9b8';for(let x=-10;x<W;x+=50)g.fillRect(x,y-LANE/2,3,LANE);g.fillStyle='#ffd23f';g.fillRect(-20,y-LANE/2,W+40,6);g.fillRect(-20,y+LANE/2-6,W+40,6);continue}
        g.fillStyle='#ffffff40';for(let x=-10;x<W;x+=56)g.fillRect(x,y-LANE/2-2,30,4);
        for(const x of xs(l,clock)){const k=l.k,w=k.len;box(x-w/2,y-21,w,42,9,'#00000040');box(x-w/2,y-24,w,42,9,k.c);box(x-w/2+10,y-19,w-20,32,6,k.top);
          const f=x+l.dir*(w/2-9);box(f-5,y-18,10,30,3,'#26304f');dot(f+l.dir*6,y-16,3,'#ffe08a');dot(f+l.dir*6,y+10,3,'#ffe08a')}
      }
      const y=FOOT-(row*LANE-cam)-Math.sin(hop*3.14)*10;g.beginPath();g.ellipse(PX,FOOT-(row*LANE-cam)+14,14,6,0,0,6.3);g.fillStyle='#00000055';g.fill();
      if(!dead){box(PX-12,y-6,24,24,9,'#38a3ff');dot(PX,y-14,11,'#ffd2ad');g.beginPath();g.arc(PX,y-16,11.5,3.14,0);g.fillStyle='#1c1a26';g.fill()}
      P.meter(time/BANK,time<3?'#ff5a5a':'#7be07b',26);
      box(W/2-150,FOOT+62,300,34,12,'#00000059');P.text(P.T('點上面向前　點這裡退後','Tap above to go, here to step back'),W/2,FOOT+79,15,'#fff');
    },
    peek:()=>({row,best,clock,hit,time})
  };
});
