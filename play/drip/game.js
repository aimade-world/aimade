'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,COL=[36,102,168,232,298,364],TOP=118,FOOT=584;
  let me,drops,warn,things,clock,wait,treat,shield,pools,walk,wet;
  const drop=c=>{warn.push({c,t:Math.max(.32,.62-clock*.004)})};
  function person(x,t){
    const face=Math.sign(me.v)||1,moving=Math.abs(me.v)>20,s=moving?Math.sin(walk*13)*9:0;
    g.save();g.translate(x,FOOT);if(shield){g.beginPath();g.arc(0,-84,38,Math.PI,0);g.closePath();g.fillStyle='#ffcf33';g.fill();g.fillStyle='#e8a800';for(const a of [-26,0,26]){g.beginPath();g.arc(a,-84,6,Math.PI,0);g.fill()}g.strokeStyle='#0f1222';g.lineWidth=3;g.beginPath();g.moveTo(0,-84);g.lineTo(13*face,-34);g.stroke()}
    g.strokeStyle='#26304f';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(-5,-20);g.lineTo(-5-s,-3);g.moveTo(5,-20);g.lineTo(5+s,-3);g.stroke();
    box(-14,-48,28,32,9,'#fff');g.fillStyle='#d8321f';g.beginPath();g.moveTo(-3,-47);g.lineTo(3,-47);g.lineTo(4,-29);g.lineTo(0,-24);g.lineTo(-4,-29);g.fill();
    box(13*face-(face<0?8:0),-42,8,20,4,'#26304f');dot(0,-60,14,'#ffd2ad');g.beginPath();g.arc(0,-63,14.5,Math.PI,0);g.fillStyle='#1c1a26';g.fill();
    if(wet){g.strokeStyle='#0f1222';g.lineWidth=2;for(const a of [-5,5]){g.beginPath();g.moveTo(a-2.5,-60);g.lineTo(a+2.5,-55);g.moveTo(a+2.5,-60);g.lineTo(a-2.5,-55);g.stroke()}}else{dot(4*face-3,-58,1.9,'#0f1222');dot(4*face+4,-58,1.9,'#0f1222')}g.restore();
  }
  function tea(x,y){g.save();g.translate(x,y);g.beginPath();g.moveTo(-12,-16);g.lineTo(12,-16);g.lineTo(9,18);g.lineTo(-9,18);g.closePath();g.fillStyle='#c9661c';g.fill();dot(-3,-4,6,'#ffe04a');box(1,3,8,8,2,'#ffffffa0');box(-6,-28,3.5,18,2,'#d8321f');box(-13,-19,26,5,2,'#fff');g.restore()}
  return {hover:true,
    reset(){me={x:W/2,to:W/2,v:0};drops=[];warn=[];things=[];pools=[];clock=0;wait=.7;treat=4;shield=false;walk=0;wet=false},
    move(x){me.to=clamp(x,18,W-18)},
    update(dt){
      clock+=dt;walk+=dt;if(P.keys.ArrowLeft)me.to=clamp(me.x-46,18,W-18);if(P.keys.ArrowRight)me.to=clamp(me.x+46,18,W-18);
      const d=me.to-me.x;me.v=clamp(d*14,-430,430);me.x+=me.v*dt;
      if((wait-=dt)<0){wait=Math.max(.2,.86-clock*.011);const near=COL.map((x,i)=>[Math.abs(x-me.x),i]).sort((a,b)=>a[0]-b[0]);drop(Math.random()<.45?near[0][1]:Math.floor(rand(0,6)));if(clock>22&&Math.random()<.45)drop(Math.floor(rand(0,6)))}
      warn=warn.filter(w=>{if((w.t-=dt)>0)return true;drops.push({x:COL[w.c]+rand(-9,9),y:TOP+10,v:130+Math.min(150,clock*2.4)});return false});
      if((treat-=dt)<0){treat=rand(4.5,7.5);things.push({x:rand(40,W-40),y:-10,k:!shield&&Math.random()<.28?'umbrella':'tea'})}
      drops=drops.filter(p=>{p.v+=430*dt;p.y+=p.v*dt;
        const guard=shield&&Math.abs(p.x-me.x)<38&&p.y>FOOT-118&&p.y<FOOT-70;if(guard){shield=false;P.tone(700,.12,'square',.06,300);P.burst(p.x,p.y,['#9fe0ff','#ffcf33'],14);P.note(P.T('擋住了','Blocked'),me.x,FOOT-140,'#ffcf33',22);return false}
        if(Math.abs(p.x-me.x)<19&&p.y>FOOT-76&&p.y<FOOT-8){wet=true;P.burst(p.x,p.y,['#6fd0ff','#fff'],26,220);P.over();return false}
        if(p.y>FOOT+4){pools.push({x:p.x,t:1.4});P.add(1);P.tone(rand(900,1100),.04,'sine',.04);return false}return true});
      things=things.filter(i=>{i.y+=150*dt;if(Math.abs(i.x-me.x)<30&&i.y>FOOT-80){if(i.k==='tea'){P.add(5);P.note('+5',i.x,FOOT-100,'#ffe04a',28);P.good(5)}else{shield=true;P.good(9);P.note(P.T('有傘了','Covered'),i.x,FOOT-120,'#ffcf33',22)}return false}return i.y<FOOT+10});
      pools=pools.filter(p=>(p.t-=dt)>0);
    },
    draw(g,t){
      g.fillStyle='#f4a9a0';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#e58d85';for(let y=-6;y<520;y+=132)g.fillRect(-20,y+118,W+40,8);
      for(let r=0;r<4;r++)COL.forEach((x,i)=>{const y=r*132+142;if(y>470)return;box(x-23,y,46,66,3,'#fff3e4');const open=(i*7+r*3)%5;box(x-19,y+4,38,58,2,open===0?'#ffe08a':'#4c7a94');g.fillStyle='#fff3e4';g.fillRect(x-1.5,y+4,3,58);g.fillRect(x-19,y+30,38,3);if(open===2){['#fff','#ffcf33','#6fb7e8'].forEach((c,k)=>box(x-20+k*14,y+68,11,17,2,c));g.fillStyle='#0f1222';g.fillRect(x-24,y+66,48,2)}});
      g.fillStyle='#d6756d';g.fillRect(-20,-110,W+40,154);P.text(P.T('冷氣大樓','COOL MANSIONS'),W/2,24,17,'#fff3e4');
      COL.forEach((x,i)=>{const w=warn.find(w=>w.c===i),j=w&&!P.calm?Math.sin(t*60)*2:0;box(x-25+j,62,50,46,5,'#eef1f4','#b9c1cc',2);dot(x-6+j,85,15,'#ccd4dd');g.save();g.translate(x-6+j,85);g.rotate(t*7+i);g.strokeStyle='#8c97a6';g.lineWidth=3;for(let a=0;a<3;a++){g.rotate(2.094);g.beginPath();g.moveTo(0,0);g.lineTo(0,11);g.stroke()}g.restore();for(let k=0;k<4;k++){g.fillStyle='#b9c1cc';g.fillRect(x+13+j,72+k*7,8,2.5)}if(w){g.beginPath();g.ellipse(x+j,TOP-6,5,Math.max(1,9*(1-w.t/.62)),0,0,6.3);g.fillStyle='#2f9be0';g.fill()}});
      g.fillStyle='#5d6475';g.fillRect(-20,532,W+40,260);g.fillStyle='#7c8496';g.fillRect(-20,532,W+40,10);g.fillStyle='#ffcf33';for(let x=-8;x<W+20;x+=66)g.fillRect(x,618,38,6);
      pools.forEach(p=>{g.globalAlpha=Math.min(1,p.t);g.beginPath();g.ellipse(p.x,FOOT+6,20-p.t*7,5,0,0,6.3);g.fillStyle='#8fd4f7';g.fill();g.globalAlpha=1});
      things.forEach(i=>{if(i.k==='tea')tea(i.x,i.y);else{g.beginPath();g.arc(i.x,i.y,20,Math.PI,0);g.closePath();g.fillStyle='#ffcf33';g.fill();g.strokeStyle='#0f1222';g.lineWidth=3;g.beginPath();g.moveTo(i.x,i.y);g.lineTo(i.x,i.y+20);g.stroke()}});
      drops.forEach(p=>{g.beginPath();g.moveTo(p.x,p.y-17);g.quadraticCurveTo(p.x+10,p.y-1,p.x+8,p.y+3);g.arc(p.x,p.y+3,8,0,Math.PI);g.quadraticCurveTo(p.x-10,p.y-1,p.x,p.y-17);g.fillStyle='#2f9be0';g.fill();dot(p.x-2.5,p.y+2,2.4,'#d6f1ff')});
      person(me.x,t);
    },
    peek:()=>({drops,me,wet})
  };
});
