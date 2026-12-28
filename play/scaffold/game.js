'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,RH=78,BASE=500,GAIN=.075;
  let side,rows,time,cool,slide,climbed,hit;
  // One level of the building. s is the side something sticks out on: -1 left, 1 right, 0 nothing.
  const level=()=>({s:Math.random()<Math.max(.1,.26-P.score*.001)?0:Math.random()<.5?-1:1,k:Math.floor(rand(0,3))});
  function climb(d){
    if(cool>0||hit)return;side=d;rows.shift();rows.push(level());climbed++;slide=1;cool=.08;
    if(rows[0].s===d){hit=true;P.note(P.T('撞到了','Ouch'),200+d*70,BASE-70,'#ffb3a6',24);P.over();return}
    P.add(1);time=Math.min(1,time+GAIN);P.tone(380+(P.score%10)*24,.035,'triangle',.06);
  }
  return {
    reset(){side=-1;rows=[{s:0,k:0},{s:0,k:0}];while(rows.length<9)rows.push(level());time=1;cool=0;slide=0;climbed=0;hit=false},
    tap(x){climb(x<W/2?-1:1)},
    key(k,again){if(again)return;const d={ArrowLeft:-1,a:-1,A:-1,ArrowRight:1,d:1,D:1}[k];if(d)climb(d)},
    update(dt){
      cool-=dt;slide=Math.max(0,slide-dt*14);
      // Daylight runs out faster the higher you get; every level climbed wins a little back.
      if(P.score>0&&(time-=dt*(.14+P.score*.0012))<=0){P.note(P.T('天黑收工','Out of daylight'),W/2,BASE-120,'#ffb3a6',24);P.over()}
    },
    draw(g,t){
      const dusk=1-time,sky=g.createLinearGradient(0,-100,0,H);sky.addColorStop(0,`rgb(${90+dusk*60|0},${170-dusk*90|0},${230-dusk*120|0})`);sky.addColorStop(1,`rgb(${255-dusk*40|0},${225-dusk*90|0},${190-dusk*70|0})`);g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);
      const Y=i=>BASE-(i+slide)*RH;
      // The building face behind the scaffold: one row of windows per level.
      box(86,-110,228,H+220,0,'#e9dcc0');
      for(let i=-2;i<9;i++){const y=Y(i),n=climbed+i;box(86,y+RH/2-3,228,6,0,'#cdbd9c');for(const x of [104,256]){box(x,y-RH/2+14,40,RH-34,4,(n*7+x)%3?'#7fb4d1':'#ffe08a');box(x+18,y-RH/2+14,4,RH-34,0,'#e9dcc0')}}
      // Bamboo poles and ties.
      for(const x of [178,222]){box(x-5,-110,10,H+220,0,'#c9a24a');for(let i=-2;i<10;i++)box(x-6,Y(i)+RH/2-22,12,3,1,'#9c7a2e')}
      for(let i=-2;i<10;i++){const y=Y(i)+RH/2;box(160,y-5,80,9,4,'#d8b35a');box(174,y-8,8,15,2,'#2b2440');box(218,y-8,8,15,2,'#2b2440')}
      rows.forEach((r,i)=>{if(!r.s)return;const y=Y(i),x=r.s<0?96:226,w=78;
        if(r.k===0){box(x,y-24,w,46,7,'#eef1f4','#aab4c2',3);dot(x+(r.s<0?26:w-26),y-1,15,'#cbd4de');dot(x+(r.s<0?26:w-26),y-1,5,'#5d6779');for(let j=0;j<3;j++)box(x+(r.s<0?48:8),y-14+j*10,22,4,2,'#aab4c2')}
        else if(r.k===1){box(x,y-22,w,42,6,'#e2371f');box(x+5,y-17,w-10,32,4,null,'#ffd23f',3);P.text(P.T('押','PAWN'),x+w/2,y,P.en?15:22,'#ffd23f')}
        else{box(x,y+8,w,9,3,'#8a5a2b');for(let j=0;j<3;j++){const px=x+14+j*25;box(px-9,y-8,18,17,4,'#c56a3a');dot(px,y-14,10,'#4f9a52');dot(px-6,y-18,6,'#66b36a')}}
      });
      // The worker, in a hard hat, on the side last tapped.
      const x=200+side*62,y=BASE+16,lean=hit?side*.5:0;g.save();g.translate(x,y);g.rotate(lean);
      g.strokeStyle='#26304f';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(-7,0);g.lineTo(-9,22);g.moveTo(7,0);g.lineTo(9,22);g.stroke();
      g.strokeStyle='#ffd2ad';g.lineWidth=8;g.beginPath();g.moveTo(-side*8,-26);g.lineTo(-side*32,-40);g.stroke();
      box(-15,-38,30,40,10,'#2a6fc4');box(-15,-14,30,5,0,'#ffd23f');dot(0,-50,13,'#ffd2ad');g.fillStyle='#ffd23f';g.beginPath();g.arc(0,-53,14,3.1416,0);g.fill();box(-17,-55,34,5,2,'#ffd23f');dot(-side*5,-49,2.2,'#1c1a26');g.restore();
      P.meter(time,time<.25?'#ff5a5a':'#ffd23f',26);
      if(P.score<4){box(30,566,340,44,14,'#0f1222cc');P.text(P.T('點左邊或右邊向上爬，避開伸出來的東西','Tap left or right to climb. Dodge whatever sticks out'),W/2,588,P.en?12:14,'#fff')}
    },
    peek:()=>({rows,side,time,cool})
  };
});
