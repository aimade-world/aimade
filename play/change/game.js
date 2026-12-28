'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,pick}=P,COIN=[1,2,5,10,20,50],PAD=COIN.map((v,i)=>({v,x:78+i%3*122,y:476+(i/3|0)*92}));
  let price,paid,due,given,used,lives,time,limit,face,pile;
  const least=n=>{let c=0;for(const v of [50,20,10,5,2,1]){c+=Math.floor(n/v);n%=v}return c};
  function next(){
    const s=P.score;paid=s<4?pick([10,20]):s<12?pick([20,50]):pick([50,100]);due=Math.floor(rand(1,Math.min(paid,s<4?10:s<12?30:paid)));
    price=paid-due;given=0;used=0;pile=[];limit=Math.max(4,10-s*.1);time=limit;face=Math.floor(rand(0,4));
  }
  const lose=()=>{lives--;P.bad();P.shake(6);if(lives<=0)P.over();else next()};
  const give=v=>{
    given+=v;used++;pile.push(v);P.tone(700+v*8,.05,'square',.05);
    if(given>due){P.note(P.T(`找多了，應找 $${due}`,`Too much. It was $${due}`),W/2,446,'#ffb3a6',22);lose()}
    else if(given===due){const neat=used===least(due);P.add(neat?2:1);P.good(neat?8:3);P.note(neat?P.T('最少錢幣 +2','Fewest coins +2'):'+1',W/2,446,'#ffd23f',neat?24:30);P.burst(W/2,350,['#ffd23f','#fff','#9ad17a'],16);next()}
  };
  function money(v,x,y,s=1){
    g.save();g.translate(x,y);g.scale(s,s);
    if(v>=20){box(-40,-22,80,44,6,v===20?'#5b8dd9':'#4caf7a');box(-34,-16,68,32,4,v===20?'#7ea8ea':'#74c79a');dot(-22,0,9,'#ffffff55')}
    else{dot(0,0,v===1?21:v===2?24:27,v===10?'#c9ced6':'#b9bec8');dot(0,0,v===1?17:v===2?20:23,v===10?'#e8b93e':'#dfe3ea');if(v===2)for(let a=0;a<12;a++)dot(Math.cos(a*.524)*24,Math.sin(a*.524)*24,3.2,'#b9bec8')}
    P.text('$'+v,v>=20?8:0,1,v>=20?22:18,v>=20?'#fff':'#2b2440');g.restore();
  }
  return {
    reset(){lives=3;next()},
    tap(x,y){const p=PAD.find(p=>Math.abs(x-p.x)<58&&Math.abs(y-p.y)<44);if(p)give(p.v)},
    key(k,again){const i='123456'.indexOf(k);if(i>=0&&k.length===1&&!again)give(COIN[i])},
    update(dt){if((time-=dt)<=0){P.note(P.T(`太慢了，應找 $${due}`,`Too slow. It was $${due}`),W/2,446,'#ffb3a6',22);lose()}},
    draw(g){
      g.fillStyle='#1d3b2f';g.fillRect(-20,-110,W+40,H+220);
      for(let i=-1;i<8;i++){g.fillStyle=i%2?'#f4efe2':'#1f8a4c';g.beginPath();g.moveTo(i*58,-110);g.lineTo(i*58+58,-110);g.lineTo(i*58+58,70);g.arc(i*58+29,70,29,0,Math.PI);g.closePath();g.fill()}
      // The customer, a speech bubble with the sum, and how patient they still are.
      const tone=['#ffd2ad','#f0b98d','#ffdcc0','#e3a877'][face],hair=['#1c1a26','#5b3a1e','#8c8c96','#1c1a26'][face];
      box(34,206,84,70,26,['#e2371f','#3f6fe8','#8a4fe0','#f0a020'][face]);dot(76,176,34,tone);g.beginPath();g.arc(76,170,35,Math.PI,0);g.fillStyle=hair;g.fill();dot(64,180,3.4,'#1c1a26');dot(88,180,3.4,'#1c1a26');
      g.strokeStyle='#1c1a26';g.lineWidth=3;g.lineCap='round';g.beginPath();if(time<limit*.35){g.moveTo(68,196);g.quadraticCurveTo(76,190,84,196)}else{g.moveTo(68,192);g.quadraticCurveTo(76,199,84,192)}g.stroke();
      box(132,130,248,112,18,'#fff7e6');g.beginPath();g.moveTo(134,176);g.lineTo(116,186);g.lineTo(134,196);g.fillStyle='#fff7e6';g.fill();
      P.text(P.T(`一共 $${price}`,`That is $${price}`),256,164,24,'#2b2440');P.text(P.T(`給你 $${paid}`,`Here is $${paid}`),256,206,24,'#1f8a4c');
      box(132,250,248,10,5,'#0000004d');box(132,250,248*Math.max(0,time/limit),10,5,time<limit*.35?'#ff5a5a':'#ffd23f');
      // The tray: what has been handed back so far.
      box(20,296,W-40,116,18,'#14291f');P.text(P.T('已找','Given'),70,330,17,'#9ad17a',undefined,700);P.text('$'+given,70,372,34,'#fff');
      pile.slice(-7).forEach((v,i)=>money(v,140+i*36,354,.62));
      PAD.forEach(p=>{box(p.x-56,p.y-40,112,80,16,'#2b5a45','#3f7d62',2);money(p.v,p.x,p.y)});
      P.hearts(lives);
    },
    peek:()=>({due,given,paid,price,PAD})
  };
});
