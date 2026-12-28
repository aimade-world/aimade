'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,GAP=9,SCALE=['#ffcc33','#e2371f','#ffcc33','#2fa36b'];
  let seg,ang,to,pearl,gift,bangs,grow,dead;
  const far=min=>{let p;do{p={x:rand(36,W-36),y:rand(70,H-40)}}while(Math.hypot(p.x-seg[0].x,p.y-seg[0].y)<min);return p};
  // Firecrackers move every time a pearl is eaten, and are harmless while they fade in.
  const lay=()=>{const n=Math.min(4,P.score<5?0:1+Math.floor((P.score-5)/7));bangs=Array.from({length:n},()=>({...far(130),t:1.2}))};
  const end=(x,y)=>{dead=true;P.burst(x,y,['#ffcc33','#e2371f','#fff'],30,260);P.over()};
  return {hover:true,
    reset(){seg=Array.from({length:14},(_,i)=>({x:W/2,y:H/2+i*GAP}));ang=-Math.PI/2;to=null;grow=0;gift=null;bangs=[];dead=false;pearl=far(120)},
    move(x,y){to={x,y}},
    update(dt){
      const h=seg[0],sp=Math.min(235,128+P.score*3.2);
      if(P.keys.ArrowLeft||P.keys.ArrowRight){to=null;ang+=(P.keys.ArrowRight?1:-1)*4.4*dt}
      else if(to){if(Math.hypot(to.x-h.x,to.y-h.y)<14)to=null;else{let d=Math.atan2(to.y-h.y,to.x-h.x)-ang;d=Math.atan2(Math.sin(d),Math.cos(d));ang+=clamp(d,-5.2*dt,5.2*dt)}}
      h.x+=Math.cos(ang)*sp*dt;h.y+=Math.sin(ang)*sp*dt;
      if(h.x<14||h.x>W-14){h.x=clamp(h.x,14,W-14);ang=Math.PI-ang;to=null}if(h.y<14||h.y>H-14){h.y=clamp(h.y,14,H-14);ang=-ang;to=null}
      for(let i=1;i<seg.length;i++){const a=seg[i-1],b=seg[i],dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);if(d>GAP){b.x=a.x-dx/d*GAP;b.y=a.y-dy/d*GAP}}
      if(grow>0){grow--;const t=seg.at(-1);seg.push({x:t.x,y:t.y})}
      if(Math.hypot(pearl.x-h.x,pearl.y-h.y)<24){P.add(1);grow+=4;P.good(P.score%12);P.burst(pearl.x,pearl.y,['#fff','#fff6b0','#ffcc33'],14);pearl=far(110);lay();if(!gift&&Math.random()<.3)gift={...far(100),t:5}}
      if(gift){if((gift.t-=dt)<=0)gift=null;else if(Math.hypot(gift.x-h.x,gift.y-h.y)<24){P.add(3);grow+=3;P.good(11);P.note('+3',gift.x,gift.y-24,'#ffd23f',28);P.burst(gift.x,gift.y,['#e2371f','#ffd23f'],16);gift=null}}
      for(const b of bangs){b.t-=dt;if(b.t<=0&&Math.hypot(b.x-h.x,b.y-h.y)<21)return end(b.x,b.y)}
      for(let i=16;i<seg.length;i++)if(Math.hypot(seg[i].x-h.x,seg[i].y-h.y)<11)return end(h.x,h.y);
    },
    draw(g,t){
      g.fillStyle='#4a0d12';g.fillRect(-20,-110,W+40,H+220);g.strokeStyle='#5c151b';g.lineWidth=3;for(let y=-80;y<H+110;y+=64)for(let x=(y/64&1)*32-20;x<W+40;x+=64){g.beginPath();g.arc(x,y,22,0,6.3);g.stroke()}
      box(4,4,W-8,H-8,16,null,'#ffcc3355',4);
      bangs.forEach(b=>{g.globalAlpha=b.t>0?.35+(P.calm?0:.2*Math.sin(t*20)):1;for(let k=-1;k<2;k++)box(b.x-6+k*11,b.y-13+Math.abs(k)*4,10,24,3,'#e2371f');box(b.x-17,b.y-2,34,4,2,'#ffd23f');if(b.t<=0)dot(b.x,b.y-19,3.5+(P.calm?0:Math.sin(t*18)*1.5),'#fff6b0');g.globalAlpha=1});
      if(gift&&(gift.t>1.5||Math.sin(t*16)>0)){box(gift.x-12,gift.y-16,24,32,4,'#e2371f');box(gift.x-12,gift.y-16,24,9,4,'#b3261e');dot(gift.x,gift.y+3,6,'#ffd23f')}
      const glow=P.calm?0:Math.sin(t*6)*2;g.globalAlpha=.25;dot(pearl.x,pearl.y,19+glow,'#fff6b0');g.globalAlpha=1;dot(pearl.x,pearl.y,10,'#fff');dot(pearl.x-3,pearl.y-3,3.5,'#fff6b0');
      const n=seg.length;for(let i=n-1;i>0;i--){const s=seg[i],r=11.5-i/n*5;dot(s.x,s.y,r,SCALE[i&3]);if(i%3===0)dot(s.x,s.y,r*.45,'#fff6b0')}
      const h=seg[0];g.save();g.translate(h.x,h.y);g.rotate(ang);g.strokeStyle='#ffcc33';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-6,-10);g.lineTo(-18,-20);g.moveTo(-6,10);g.lineTo(-18,20);g.moveTo(14,-6);g.quadraticCurveTo(26,-14,30,-6);g.moveTo(14,6);g.quadraticCurveTo(26,14,30,6);g.stroke();
      dot(0,0,15,'#e2371f');box(4,-9,17,18,7,'#ffcc33');dot(2,-8,5.5,'#fff');dot(2,8,5.5,'#fff');dot(3.5,-8,dead?1:2.6,'#1c1a26');dot(3.5,8,dead?1:2.6,'#1c1a26');dot(18,-4,1.6,'#7c1a12');dot(18,4,1.6,'#7c1a12');g.restore();
    },
    peek:()=>({seg,pearl,bangs,gift})
  };
});
