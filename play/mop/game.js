'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,CAP=60;
  let cols,rows,cells,path,sol,time,s,ox,oy,done;
  const near=i=>[i-cols,i+cols,i%cols?i-1:-1,(i+1)%cols?i+1:-1].filter(n=>n>=0&&n<cols*rows);
  // A random walk that never crosses itself. The tiles it covers become the floor, so every room can be finished.
  function walk(len){
    for(let tries=0;tries<60;tries++){
      const p=[Math.floor(rand(0,cols*rows))],seen=new Set(p);let steps=0;
      const go=()=>{if(p.length===len)return true;if(++steps>3000)return false;
        const opts=near(p.at(-1)).filter(n=>!seen.has(n)).map(n=>[near(n).filter(m=>!seen.has(m)).length+Math.random(),n]).sort((a,b)=>a[0]-b[0]);
        for(const [,n] of opts){p.push(n);seen.add(n);if(go())return true;p.pop();seen.delete(n)}return false};
      if(go())return p;
    }
    return walk(len-1);
  }
  function deal(){
    const n=P.score;[cols,rows]=n<2?[4,4]:n<5?[4,5]:n<9?[5,5]:[5,6];s=Math.min(340/cols,440/rows);ox=(W-cols*s)/2;oy=118+(440-rows*s)/2;
    sol=walk(cols*rows-Math.floor(rand(2,n<2?4:6)));cells=new Set(sol);path=[sol[0]];done=0;
  }
  const at=(x,y)=>{const c=Math.floor((x-ox)/s),r=Math.floor((y-oy)/s);return c<0||r<0||c>=cols||r>=rows?-1:r*cols+c};
  function step(i){
    const head=path.at(-1);if(done||i<0||!cells.has(i)||i===head||!near(head).includes(i))return false;
    if(i===path.at(-2)){path.pop();P.tone(300,.03,'triangle',.05);return true}
    if(path.includes(i))return false;
    path.push(i);P.tone(420+path.length*12,.03,'triangle',.06);
    if(path.length===cells.size){const add=Math.max(5,11-P.score*.25);P.add(1);P.good(8);time=Math.min(CAP,time+add);done=.7;P.note(P.T(`洗好 +${add|0} 秒`,`Clean +${add|0}s`),W/2,96,'#7be07b',24);P.burst(W/2,330,['#9fe0ff','#fff','#7be07b'],24,240)}
    return true;
  }
  // A fast drag can skip tiles, so walk towards the pointer one tile at a time.
  function reach(i){for(let k=0;k<8&&i>=0;k++){const h=path.at(-1),dc=i%cols-h%cols,dr=(i/cols|0)-(h/cols|0);if(!dc&&!dr)return;if(!step(Math.abs(dc)>=Math.abs(dr)?h+Math.sign(dc):h+Math.sign(dr)*cols))return}}
  return {
    reset(){time=45;deal()},
    tap(x,y){const i=at(x,y),k=path.indexOf(i);if(!done&&k>=0&&k<path.length-1){path.length=k+1;P.tone(300,.05,'triangle',.05)}},
    move(x,y){reach(at(x,y))},
    key(k){const h=path.at(-1),d={ArrowLeft:h%cols?-1:0,ArrowRight:(h+1)%cols?1:0,ArrowUp:-cols,ArrowDown:cols}[k];if(d)step(h+d);else if(k==='Backspace'&&path.length>1&&!done)path.pop()},
    update(dt){if(done){if((done-=dt)<=0)deal();return}if((time-=dt)<=0)P.over()},
    draw(g,t){
      g.fillStyle='#22364c';g.fillRect(-20,-110,W+40,H+220);P.meter(time/CAP,time<8?'#ff5a5a':'#ffd23f',26);
      P.text(P.T(`還有 ${cells.size-path.length} 格`,`${cells.size-path.length} tiles left`),W/2,58,18,'#fff');
      const xy=i=>[ox+(i%cols+.5)*s,oy+((i/cols|0)+.5)*s];
      for(let i=0;i<cols*rows;i++){const [x,y]=xy(i),wet=path.includes(i);
        if(!cells.has(i)){box(x-s/2+3,y-s/2+3,s-6,s-6,10,'#1a2a3d');box(x-s*.26,y-s*.2,s*.52,s*.44,6,'#8a5a2b');box(x-s*.26,y-s*.2,s*.52,s*.12,4,'#a8713a');continue}
        box(x-s/2+3,y-s/2+3,s-6,s-6,10,wet?'#9fe0ff':'#8b8474');if(wet)box(x-s/2+10,y-s/2+10,s*.3,5,3,'#ffffffb0');else{dot(x-s*.18,y+s*.1,4,'#6f6a5c');dot(x+s*.2,y-s*.16,5,'#6f6a5c');dot(x+s*.05,y+s*.22,3,'#6f6a5c')}}
      g.strokeStyle='#2a6fc4';g.lineWidth=Math.max(8,s*.16);g.lineCap='round';g.lineJoin='round';g.beginPath();path.forEach((i,k)=>{const [x,y]=xy(i);k?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();
      const [sx,sy]=xy(path[0]);dot(sx,sy,s*.16,'#2a6fc4');const [hx,hy]=xy(path.at(-1));
      box(hx-s*.3,hy-s*.06,s*.6,s*.26,6,'#fff');box(hx-s*.3,hy+s*.12,s*.6,s*.08,3,'#c9ced6');g.strokeStyle='#8a5a2b';g.lineWidth=5;g.beginPath();g.moveTo(hx,hy-s*.04);g.lineTo(hx+s*.2,hy-s*.42);g.stroke();
      P.text(P.T('一筆拖過每一格；拖回上一格可以退一步','Drag through every tile once. Drag back to undo a step'),W/2,596,P.en?12:14,'#cfe0f2');
    },
    peek:()=>({sol,path,cells,cols,rows,xy:i=>[ox+(i%cols+.5)*s,oy+((i/cols|0)+.5)*s],done})
  };
});
