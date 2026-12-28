'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,CAP=60;
  let cols,rows,s,ox,oy,open,me,exit,food,time,done,mazes,look;
  const key=(a,b)=>a<b?a*1000+b:b*1000+a,near=i=>[i-cols,i+cols,i%cols?i-1:-1,(i+1)%cols?i+1:-1].filter(n=>n>=0&&n<cols*rows);
  function deal(){
    const n=mazes;[cols,rows]=n<2?[6,8]:n<4?[7,9]:n<7?[8,10]:n<11?[9,12]:[10,13];s=Math.min(360/cols,476/rows);ox=(W-cols*s)/2;oy=92+(476-rows*s)/2;
    // Carve passages by walking until stuck and backing up, so every cell can be reached.
    open=new Set();const seen=new Set([0]),stack=[0];
    while(stack.length){const c=stack.at(-1),opts=near(c).filter(x=>!seen.has(x));if(!opts.length){stack.pop();continue}const x=P.pick(opts);open.add(key(c,x));seen.add(x);stack.push(x)}
    // A few extra openings make loops, so there is more than one way through.
    for(let k=0;k<cols*rows*.08;k++){const c=Math.floor(rand(0,cols*rows));open.add(key(c,P.pick(near(c))))}
    me=0;exit=cols*rows-1;food=new Set();while(food.size<2)food.add(Math.floor(rand(1,cols*rows-1)));done=0;look=1;
  }
  const at=(x,y)=>{const c=Math.floor((x-ox)/s),r=Math.floor((y-oy)/s);return c<0||r<0||c>=cols||r>=rows?-1:r*cols+c};
  function step(to){
    if(done||to<0||to>=cols*rows||!open.has(key(me,to))||!near(me).includes(to))return false;
    if(to%cols!==me%cols)look=to%cols>me%cols?1:-1;me=to;P.tone(360,.02,'triangle',.04);
    if(food.delete(me)){P.add(1);P.tone(700,.06,'triangle',.08);P.note('+1',ox+(me%cols+.5)*s,oy+(me/cols|0)*s,'#ffd23f',20)}
    if(me===exit){const add=Math.max(4,5+cols*rows/16-mazes*.3);P.add(3);P.good(6);time=Math.min(CAP,time+add);mazes++;done=.6;P.note(P.T(`搵到魚 +${add|0} 秒`,`Fish found +${add|0}s`),W/2,74,'#7be07b',22);P.burst(ox+(cols-.5)*s,oy+(rows-.5)*s,['#9fe0ff','#fff','#ffd23f'],20,220)}
    return true;
  }
  // Follow the finger one cell at a time: the longer way first, and the other way if a wall blocks it.
  function reach(i){for(let k=0;k<6&&i>=0;k++){const dc=i%cols-me%cols,dr=(i/cols|0)-(me/cols|0);if(!dc&&!dr)return;const a=me+Math.sign(dc),b=me+Math.sign(dr)*cols,first=Math.abs(dc)>=Math.abs(dr);if(!(first?dc&&step(a)||dr&&step(b):dr&&step(b)||dc&&step(a)))return}}
  return {
    reset(){time=45;mazes=0;deal()},
    move(x,y){reach(at(x,y))},
    key(k){const d={ArrowLeft:me%cols?-1:0,ArrowRight:(me+1)%cols?1:0,ArrowUp:-cols,ArrowDown:cols}[k];if(d)step(me+d)},
    update(dt){if(done){if((done-=dt)<=0)deal();return}if((time-=dt)<=0)P.over()},
    draw(g,t){
      g.fillStyle='#1c2230';g.fillRect(-20,-110,W+40,H+220);P.meter(time/CAP,time<8?'#ff5a5a':'#ffd23f',26);
      P.text(P.T(`第 ${mazes+1} 條後巷`,`Alley ${mazes+1}`),W/2,58,18,'#fff');
      const xy=i=>[ox+(i%cols+.5)*s,oy+((i/cols|0)+.5)*s];box(ox-6,oy-6,cols*s+12,rows*s+12,10,'#3f4658');
      for(let i=0;i<cols*rows;i++){const [x,y]=xy(i);box(x-s/2+1,y-s/2+1,s-2,s-2,0,(i%cols+(i/cols|0))%2?'#59607a':'#535a72')}
      g.strokeStyle='#161b28';g.lineWidth=Math.max(4,s*.14);g.lineCap='round';g.beginPath();
      for(let i=0;i<cols*rows;i++){const x=ox+(i%cols)*s,y=oy+(i/cols|0)*s;if((i+1)%cols&&!open.has(key(i,i+1))){g.moveTo(x+s,y);g.lineTo(x+s,y+s)}if(i+cols<cols*rows&&!open.has(key(i,i+cols))){g.moveTo(x,y+s);g.lineTo(x+s,y+s)}}
      g.rect(ox,oy,cols*s,rows*s);g.stroke();
      food.forEach(i=>{const [x,y]=xy(i);dot(x,y,s*.2,'#e79b22');dot(x-s*.03,y-s*.03,s*.16,'#ffc758');dot(x-s*.07,y-s*.08,s*.05,'#ffe5a6')});
      // The fish on its plate, and the cat that wants it.
      const [fx,fy]=xy(exit),b=P.calm?0:Math.sin(t*5)*2;dot(fx,fy,s*.38,'#f4f4f4');g.fillStyle='#38a3ff';g.beginPath();g.ellipse(fx-s*.04,fy+b,s*.2,s*.11,0,0,6.3);g.fill();g.beginPath();g.moveTo(fx+s*.12,fy+b);g.lineTo(fx+s*.27,fy-s*.11+b);g.lineTo(fx+s*.27,fy+s*.11+b);g.closePath();g.fill();dot(fx-s*.13,fy-s*.02+b,s*.025,'#0f1222');
      const [x,y]=xy(me),r=s*.3;g.fillStyle='#ff9a3c';g.beginPath();g.moveTo(x-r,y-r*.3);g.lineTo(x-r*.9,y-r*1.25);g.lineTo(x-r*.2,y-r*.8);g.closePath();g.fill();g.beginPath();g.moveTo(x+r,y-r*.3);g.lineTo(x+r*.9,y-r*1.25);g.lineTo(x+r*.2,y-r*.8);g.closePath();g.fill();
      dot(x,y,r,'#ff9a3c');dot(x,y+r*.35,r*.5,'#ffe3c2');dot(x-r*.4+look*r*.1,y-r*.12,r*.14,'#1c1a26');dot(x+r*.4+look*r*.1,y-r*.12,r*.14,'#1c1a26');dot(x+look*r*.1,y+r*.18,r*.1,'#e2617a');
      P.text(P.T('拖動貓仔行過後巷，搵到碟魚；魚蛋加 1 分','Drag the cat through the alley to the fish. Fishballs are +1'),W/2,606,P.en?12:14,'#cfd6ea');
    },
    peek:()=>({me,exit,cols,rows,open,key,near,food,done,time})
  };
});
