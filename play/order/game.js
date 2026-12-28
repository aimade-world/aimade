'use strict';
Play(P=>{
  const {W,H,g,box,dot}=P,ITEMS=[['奶茶','Milk tea','#c98b5a'],['菠蘿包','Pineapple bun','#f2b233'],['蛋撻','Egg tart','#ffcf3f'],['公仔麵','Noodles','#e2371f'],['西多士','French toast','#e08a2e'],['檸茶','Lemon tea','#8a4a1f']];
  const cell=i=>({x:22+i%2*186,y:172+(i/2|0)*150,w:170,h:134});
  let seq,phase,idx,timer,lit,litT,miss;
  const on=()=>Math.max(.26,.56-seq.length*.02);
  const flash=(i,t)=>{lit=i;litT=t;P.tone(262*2**([0,2,4,7,9,12][i]/12),t*.9,'triangle',.13)};
  const grow=()=>{seq.push(Math.floor(P.rand(0,6)));phase='show';idx=0;timer=.7};
  function press(i){
    if(phase!=='input')return;
    if(i!==seq[idx]){miss=seq[idx];lit=i;litT=99;phase='lost';P.over();return}
    flash(i,.22);
    if(++idx===seq.length){P.add(1);P.good(seq.length);P.note(P.T('落單成功','Order in'),W/2,132,'#1f8a4c',24);phase='pause';timer=.8}
  }
  function icon(i,x,y){
    if(i===0){g.strokeStyle='#b3a98f';g.lineWidth=6;g.beginPath();g.arc(x+22,y,11,-1.3,1.3);g.stroke();box(x-20,y-22,40,44,8,'#fff','#b3a98f',3);box(x-15,y-13,30,30,5,'#c98b5a');box(x-27,y+22,54,6,3,'#b3a98f')}
    else if(i===1){dot(x,y,26,'#d98f24');dot(x,y-2,23,'#f8c655');g.strokeStyle='#d98f24';g.lineWidth=3;for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(x-18,y+k*12);g.lineTo(x+18,y+k*12-8);g.moveTo(x+k*12,y-20);g.lineTo(x+k*12+6,y+18);g.stroke()}}
    else if(i===2){g.beginPath();g.ellipse(x,y+4,30,20,0,0,6.3);g.fillStyle='#d9a25a';g.fill();g.beginPath();g.ellipse(x,y,23,13,0,0,6.3);g.fillStyle='#ffd23f';g.fill();dot(x-8,y-4,4,'#fff3c4')}
    else if(i===3){g.fillStyle='#ffd23f';g.strokeStyle='#ffd23f';g.lineWidth=5;for(let k=0;k<3;k++){g.beginPath();g.arc(x-14+k*14,y-8,9,3.14,0);g.stroke()}g.beginPath();g.arc(x,y-4,30,0,3.14);g.fillStyle='#e2371f';g.fill();box(x-14,y+22,28,7,3,'#a92f1e')}
    else if(i===4){box(x-25,y-24,50,48,10,'#b9701a');box(x-21,y-20,42,40,7,'#f2b233');box(x-9,y-9,18,16,3,'#fff3c4')}
    else{box(x-17,y-26,34,54,6,'#ffffff55');box(x-13,y-12,26,36,4,'#a5551f');dot(x+12,y-20,13,'#ffd23f');dot(x+12,y-20,8,'#fff3a0');g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(x-6,y-34);g.lineTo(x-2,y+14);g.stroke()}
  }
  return {
    reset(){seq=[];lit=-1;litT=0;miss=-1;grow()},
    tap(x,y){for(let i=0;i<6;i++){const c=cell(i);if(x>=c.x&&x<=c.x+c.w&&y>=c.y&&y<=c.y+c.h)press(i)}},
    key(k,again){const n='123456'.indexOf(k);if(n>=0&&!again)press(n)},
    update(dt){
      if(litT>0&&(litT-=dt)<=0)lit=-1;
      if(phase==='show'&&(timer-=dt)<=0){if(idx<seq.length){flash(seq[idx++],on());timer=on()+.12}else{phase='input';idx=0}}
      else if(phase==='pause'&&(timer-=dt)<=0)grow();
    },
    draw(g,t){
      g.fillStyle='#f3ead7';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#2f8f6b';g.fillRect(-20,-110,W+40,206);g.fillStyle='#26785a';for(let i=0;i<11;i++)g.fillRect(-20+i*40,-110,20,206);
      // The customer and what they are doing: reading the order out, or waiting for you to repeat it.
      dot(62,66,30,'#ffd2ad');g.beginPath();g.arc(62,58,31,3.3,6.1);g.fillStyle='#4a3524';g.fill();dot(52,64,3.5,'#1c1a26');dot(72,64,3.5,'#1c1a26');g.strokeStyle='#1c1a26';g.lineWidth=3;g.beginPath();g.arc(62,74,8,.2,2.9);g.stroke();
      box(108,30,270,72,18,'#fff');g.beginPath();g.moveTo(110,58);g.lineTo(94,66);g.lineTo(110,76);g.fillStyle='#fff';g.fill();
      const say=phase==='show'?P.T('聽清楚，我要…','Listen, I would like…'):phase==='input'?P.T('到你落單','Your turn'):phase==='lost'?P.T('落錯單了','Wrong order'):P.T('再加一樣','One more thing');
      P.text(say,243,52,19,'#2b2440');for(let i=0;i<seq.length;i++)dot(243+(i-(seq.length-1)/2)*Math.min(14,230/seq.length),82,4,phase==='input'&&i<idx||phase==='pause'?'#1f8a4c':phase==='show'&&i<idx?'#e2371f':'#c9c2ae');
      for(let i=0;i<6;i++){const c=cell(i),it=ITEMS[i],hot=lit===i,want=miss===i;
        box(c.x,c.y+6,c.w,c.h,22,'#00000026');box(c.x,c.y-(hot?0:4),c.w,c.h,22,hot?it[2]:'#fff',want?'#1f8a4c':hot?'#2b2440':'#e2d6bd',want?6:3);
        icon(i,c.x+c.w/2,c.y+52-(hot?0:4));P.text(P.T(it[0],it[1]),c.x+c.w/2,c.y+108-(hot?0:4),17,hot&&i!==1&&i!==2?'#fff':'#2b2440');P.text(String(i+1),c.x+18,c.y+16,12,'#b3a98f')}
      if(phase==='lost')P.text(P.T('綠框才是下一樣','The green one was next'),W/2,150,16,'#1f8a4c');
    },
    peek:()=>({seq,phase,idx,cell})
  };
});
