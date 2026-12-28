'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,pick}=P,LANE=[100,200,300],BY=524;
  let lane,x,cars,gap,road,dead,free;
  const speed=()=>Math.min(540,230+P.score*4);
  // Each row leaves at least one lane free, next to (or the same as) the one before. Sometimes a passenger waits there.
  function row(){
    free=Math.max(0,Math.min(2,free+Math.floor(rand(-1,2))));const two=Math.random()<Math.min(.6,.2+P.score*.01);
    [0,1,2].filter(l=>l!==free).sort(()=>Math.random()-.5).slice(0,two?2:1).forEach(l=>cars.push({l,y:-100,k:Math.floor(rand(0,3)),c:pick(['#2a6fc4','#f0a020','#6b4fa0','#3d9a6b'])}));
    if(Math.random()<.3)cars.push({l:free,y:-100,k:9});
  }
  const turn=d=>{const to=Math.max(0,Math.min(2,lane+d));if(to!==lane){lane=to;P.tone(300,.04,'square',.03)}};
  function car(c){
    const cx=LANE[c.l];
    if(c.k===9){dot(cx,c.y-22,11,'#ffd2ad');box(cx-11,c.y-12,22,30,9,'#38a3ff');g.strokeStyle='#ffd2ad';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(cx+9,c.y-6);g.lineTo(cx+22,c.y-26);g.stroke();box(cx-26,c.y-58,52,22,8,'#fff');P.text(P.T('搭車','Hey!'),cx,c.y-46,13,'#2b2440');return}
    if(c.k===0){box(cx-26,c.y-48,52,96,12,'#d32f2f');box(cx-22,c.y-20,44,44,8,'#e8e8ee');box(cx-18,c.y+6,36,14,4,'#26304f');box(cx-12,c.y-6,24,10,3,'#ffd23f')}
    else if(c.k===1){box(cx-27,c.y-52,54,104,10,c.c);box(cx-21,c.y+22,42,20,5,'#26304f');box(cx-21,c.y-44,42,56,4,'#ffffff30')}
    else{box(cx-30,c.y-62,60,92,6,'#e8dcc0');box(cx-26,c.y+34,52,30,8,c.c);box(cx-20,c.y+44,40,14,4,'#26304f')}
  }
  return {
    reset(){lane=1;free=1;x=LANE[1];cars=[];gap=0;road=0;dead=false},
    tap(px){turn(px<W/2?-1:1)},
    key(k,again){if(again)return;if(k==='ArrowLeft')turn(-1);if(k==='ArrowRight')turn(1)},
    update(dt){
      const v=speed();road=(road+v*dt)%80;x+=(LANE[lane]-x)*Math.min(1,dt*16);
      if((gap-=dt)<=0){row();gap=148/(v*.82)+Math.max(.38,.95-P.score*.008)}
      cars=cars.filter(c=>{
        c.y+=v*.82*dt;
        if(Math.abs(LANE[c.l]-x)<38&&Math.abs(c.y-BY)<(c.k===9?44:c.k===2?82:74)){
          if(c.k===9){P.add(3);P.good(8);P.note('+3',x,BY-80,'#ffd23f',28);return false}
          if(!dead){dead=true;P.burst(x,BY-40,['#fff','#ffd23f','#d32f2f'],26,240);P.over()}return true}
        if(c.y>H+80){if(c.k!==9)P.add(1);return false}return true});
    },
    draw(g){
      g.fillStyle='#3f7d3a';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#b9becb';g.fillRect(34,-110,W-68,H+220);g.fillStyle='#474d5c';g.fillRect(46,-110,W-92,H+220);
      g.fillStyle='#ffffffb0';for(const lx of [150,250])for(let y=-120+road;y<H+110;y+=80)g.fillRect(lx-3,y,6,40);
      g.fillStyle='#ffd23f';g.fillRect(50,-110,4,H+220);g.fillRect(W-54,-110,4,H+220);
      for(let y=-160+road*2%160;y<H+110;y+=160){dot(16,y,15,'#2f6b3f');dot(W-16,y+80,15,'#2f6b3f')}
      cars.forEach(car);
      // The minibus: cream body, red roof.
      g.save();g.translate(x,BY);g.rotate((LANE[lane]-x)*.004);box(-28,-56,56,112,12,'#fff3d6');box(-24,-50,48,60,9,'#d32f2f');box(-21,-46,42,18,5,'#26304f');box(-21,36,42,12,4,'#26304f');box(-16,-22,32,16,4,'#fff3d6');P.text(P.T('小巴','BUS'),0,-14,11,'#d32f2f');dot(-18,52,4,'#ffe08a');dot(18,52,4,'#ffe08a');g.restore();
    },
    peek:()=>({lane,cars,LANE,BY,x})
  };
});
