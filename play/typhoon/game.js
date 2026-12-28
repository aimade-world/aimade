'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,CX=W/2,CY=356,RAD=58;
  let aim,things,lives,wait,pair,hurt;
  const half=()=>Math.max(.5,.8-P.score*.004);
  // Everything starts just outside the screen and takes the same time to arrive, whichever side it comes from.
  const send=a=>{const c=Math.cos(a),s=Math.sin(a),d=Math.min(c?Math.abs(220/c):1e9,s?Math.abs((s<0?CY+40:H-CY+40)/s):1e9);things.push({a,d,v:(d-RAD)/Math.max(.8,2.2-P.score*.018),k:Math.floor(rand(0,3)),r:rand(0,6)})};
  return {hover:true,
    reset(){aim=-Math.PI/2;things=[];lives=3;wait=.9;pair=null;hurt=0},
    move(x,y){if(Math.hypot(x-CX,y-CY)>8)aim=Math.atan2(y-CY,x-CX)},
    update(dt){
      hurt-=dt;if(P.keys.ArrowLeft)aim-=4.6*dt;if(P.keys.ArrowRight)aim+=4.6*dt;
      if((wait-=dt)<0){const a=rand(0,6.2832);send(a);wait=Math.max(.26,1.05-P.score*.011)*rand(.75,1.25);if(P.score>=10&&Math.random()<.3)pair={a:a+Math.PI+rand(-.5,.5),t:.38}}
      if(pair&&(pair.t-=dt)<0){send(pair.a);pair=null}
      things=things.filter(o=>{
        o.d-=o.v*dt;o.r+=dt*5;
        if(!o.past&&o.d<=RAD){let d=o.a-aim;d=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)));if(d<=half()){P.add(1);P.tone(rand(500,640),.05,'triangle',.09);P.burst(CX+Math.cos(o.a)*RAD,CY+Math.sin(o.a)*RAD,['#9fe0ff','#fff'],7,120);return false}o.past=true}
        if(o.d<=20){if(lives>0){lives--;hurt=.4;P.bad();P.shake(7);P.note('−1',CX,CY-76,'#ffb3a6',30);if(lives<=0)P.over()}return false}
        return true});
    },
    draw(g,t){
      g.fillStyle='#22364c';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#2c445e';for(let i=0;i<6;i++)g.fillRect(70+i*46,-110,24,H+220);
      g.fillStyle='#ffffff14';for(let i=0;i<7;i++)box(150,60+i*92,100,34,4,'#ffffff12');
      // Wind streaks and puddle rings, so the street looks like it is in a storm.
      g.strokeStyle='#ffffff26';g.lineWidth=2;g.lineCap='round';for(let i=0;i<16;i++){const p=P.calm?0:(t*260+i*97)%520,x=(i*131)%W+p-260,y=(i*59)%H+p*.5-120;g.beginPath();g.moveTo(x,y);g.lineTo(x+34,y+17);g.stroke()}
      for(let i=0;i<4;i++){const k=P.calm?.5:(t*.6+i*.25)%1;g.globalAlpha=1-k;g.beginPath();g.ellipse([60,330,90,310][i],[150,250,540,590][i],8+k*22,3+k*8,0,0,6.3);g.strokeStyle='#9fe0ff';g.stroke();g.globalAlpha=1}
      things.forEach(o=>{const x=CX+Math.cos(o.a)*o.d,y=CY+Math.sin(o.a)*o.d;g.save();g.translate(x,y);
        if(o.k===0){g.rotate(o.a+Math.PI/2);g.beginPath();g.moveTo(0,-18);g.quadraticCurveTo(11,2,0,10);g.quadraticCurveTo(-11,2,0,-18);g.fillStyle='#6fd0ff';g.fill();dot(-2,2,2.6,'#e3f6ff')}
        else if(o.k===1){g.rotate(o.r);g.beginPath();g.ellipse(0,0,15,8,0,0,6.3);g.fillStyle='#6fc46a';g.fill();g.strokeStyle='#2f6b3f';g.lineWidth=2;g.beginPath();g.moveTo(-13,0);g.lineTo(13,0);g.stroke()}
        else{g.rotate(o.r*.6);box(-16,-11,32,22,4,'#e2371f');box(-16,-3,32,6,0,'#fff3e0')}
        g.restore()});
      const a=half();g.beginPath();g.moveTo(CX,CY);g.arc(CX,CY,RAD,aim-a,aim+a);g.closePath();g.fillStyle='#ff5a5a30';g.fill();
      g.beginPath();g.arc(CX,CY,RAD,aim-a,aim+a);g.strokeStyle='#ff5a5a';g.lineWidth=13;g.lineCap='round';g.stroke();g.strokeStyle='#fff';g.lineWidth=2.5;for(let k=-2;k<3;k++){const b=aim+a*k/2.4;g.beginPath();g.moveTo(CX+Math.cos(b)*(RAD-6),CY+Math.sin(b)*(RAD-6));g.lineTo(CX+Math.cos(b)*(RAD+6),CY+Math.sin(b)*(RAD+6));g.stroke()}
      dot(CX,CY,21,hurt>0?'#ff8a7a':'#ffd23f');dot(CX+Math.cos(aim)*4,CY+Math.sin(aim)*4,11,'#1c1a26');dot(CX+Math.cos(aim)*9,CY+Math.sin(aim)*9,6,'#ffd2ad');
      box(W-76,16,58,34,8,'#0f1222');P.text('T10',W-47,34,19,'#ffd23f');P.hearts(lives);
    },
    peek:()=>({aim,things,half,CX,CY,RAD})
  };
});
