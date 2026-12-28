'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,R=20,RH=34,TOP=58,SX=200,SY=588,COLS=9,ROWS=16,LIMIT=12,SPEED=840,TINT=['#7a4a22','#ffc21a','#ff6f9f','#58b368','#8a6fe0','#f4efe4'],SHINE=['#a86f3d','#ffe08a','#ffb0c8','#8fd69b','#b9a6f2','#ffffff'];
  let grid,par,ball,cur,next,ang,armed,shots,falls;
  // Rows are staggered like oranges on a stall. `par` remembers which rows sit half a pearl to the right.
  const id=(r,c)=>r*16+c,odd=r=>(r+par)&1,X=(r,c)=>30+c*40+odd(r)*20,Y=r=>TOP+R+r*RH;
  const around=(r,c)=>{const o=odd(r);return [[r,c-1],[r,c+1],[r-1,c-1+o],[r-1,c+o],[r+1,c-1+o],[r+1,c+o]].filter(([a,b])=>a>=0&&a<ROWS&&b>=0&&b<COLS)};
  const kinds=()=>P.score<40?4:P.score<140?5:6,allowed=()=>P.score<60?7:P.score<200?6:5;
  const fresh=()=>{const live=[...new Set(grid.values())];return live.length?P.pick(live):Math.floor(rand(0,kinds()))};
  function addRow(){const moved=new Map();grid.forEach((v,k)=>moved.set(k+16,v));grid=moved;par^=1;for(let c=0;c<COLS;c++)grid.set(id(0,c),Math.floor(rand(0,kinds())))}
  // Every pearl joined to (r,c) through `ok` neighbours.
  function group(r,c,ok){const seen=new Set([id(r,c)]),todo=[[r,c]];while(todo.length){const [a,b]=todo.pop();for(const [x,y] of around(a,b)){const k=id(x,y);if(!seen.has(k)&&grid.has(k)&&ok(grid.get(k))){seen.add(k);todo.push([x,y])}}}return seen}
  // Where a pearl fired at this angle ends up: the free place nearest to where it first touches something.
  function path(a){
    let x=SX,y=SY,vx=Math.cos(a),vy=Math.sin(a);const pts=[[x,y]];
    for(let n=0;n<400;n++){
      x+=vx*6;y+=vy*6;if(x<10+R){x=10+R;vx=-vx;pts.push([x,y])}else if(x>390-R){x=390-R;vx=-vx;pts.push([x,y])}
      let stop=y<=TOP+R;if(!stop)for(const k of grid.keys()){const dx=X(k>>4,k&15)-x,dy=Y(k>>4)-y;if(dx*dx+dy*dy<35*35){stop=true;break}}
      if(stop){let best=null,bd=1e9;for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){if(grid.has(id(r,c))||r&&!around(r,c).some(([p,q])=>grid.has(id(p,q))))continue;const d=(X(r,c)-x)**2+(Y(r)-y)**2;if(d<bd){bd=d;best=[r,c]}}pts.push([x,y]);return {pts,cell:best}}
    }
    return {pts,cell:null};
  }
  function fire(){if(ball||cur==null)return;const way=path(ang);if(!way.cell)return;ball={pts:way.pts,cell:way.cell,i:0,x:SX,y:SY,c:cur};cur=null;P.tone(360,.05,'triangle',.07)}
  function settle(){
    const [r,c]=ball.cell,col=ball.c;grid.set(id(r,c),col);ball=null;shots++;
    const same=group(r,c,v=>v===col);
    if(same.size>=3){
      same.forEach(k=>{grid.delete(k);P.burst(X(k>>4,k&15),Y(k>>4),[TINT[col],SHINE[col]],5,130)});
      // Anything no longer hanging from the top row drops as well.
      const held=new Set();for(let i=0;i<COLS;i++)if(grid.has(id(0,i))&&!held.has(id(0,i)))group(0,i,()=>true).forEach(k=>held.add(k));
      let loose=0;[...grid.keys()].forEach(k=>{if(!held.has(k)){falls.push({x:X(k>>4,k&15),y:Y(k>>4),vy:0,c:grid.get(k)});grid.delete(k);loose++}});
      P.add(same.size+loose);P.good(Math.min(12,same.size+loose));P.note('+'+(same.size+loose),X(r,c),Y(r)-10,'#ffd23f',loose?30:24);
    }else P.tone(220,.05,'triangle',.06);
    if(!grid.size){P.add(10);P.note(P.T('清枱 +10','Cleared +10'),W/2,240,'#7be07b',28);for(let i=0;i<4;i++)addRow();shots=0}
    else if(shots>=allowed()){addRow();shots=0;P.tone(150,.12,'sine',.08)}
    if([...grid.keys()].some(k=>k>>4>=LIMIT)){P.note(P.T('滿到杯口了','Up to the brim'),W/2,440,'#ffb3a6',24);P.over();return}
    cur=next;next=fresh();
  }
  const aim=(x,y)=>{if(y<SY-12)ang=clamp(Math.atan2(y-SY,x-SX),-2.97,-.17)};
  return {
    hover:true,
    reset(){grid=new Map();par=0;for(let i=0;i<5;i++)addRow();ball=null;ang=-1.5708;armed=false;shots=0;falls=[];cur=fresh();next=fresh()},
    tap(x,y){aim(x,y);armed=true},move(x,y){aim(x,y)},release(){if(armed){armed=false;fire()}},
    key(k,again){if(k==='ArrowLeft')ang=clamp(ang-.035,-2.97,-.17);else if(k==='ArrowRight')ang=clamp(ang+.035,-2.97,-.17);else if(!again&&[' ','Enter','ArrowUp'].includes(k))fire()},
    update(dt){
      falls=falls.filter(f=>{f.vy+=1500*dt;f.y+=f.vy*dt;return f.y<H+140});
      if(!ball)return;
      // Fly along the worked-out path, corner to corner.
      for(let left=SPEED*dt;left>0;){const p=ball.pts[ball.i+1];if(!p){settle();return}const dx=p[0]-ball.x,dy=p[1]-ball.y,d=Math.hypot(dx,dy);if(d<=left){ball.x=p[0];ball.y=p[1];ball.i++;left-=d}else{ball.x+=dx/d*left;ball.y+=dy/d*left;left=0}}
    },
    draw(g,t){
      g.fillStyle='#2b1d14';g.fillRect(-20,-110,W+40,H+220);box(6,TOP-6,388,H+120,18,'#4a3220');box(10,TOP-2,380,H+120,14,'#f2dcc0');
      g.fillStyle='#e9cba6';for(let i=0;i<6;i++)g.fillRect(10,TOP+60+i*90,380,36);
      const y=Y(LIMIT)-R;g.strokeStyle='#e2371f90';g.lineWidth=2;g.setLineDash([8,8]);g.beginPath();g.moveTo(10,y);g.lineTo(390,y);g.stroke();g.setLineDash([]);
      const pearl=(x,y,c,r=R)=>{dot(x,y,r-1,TINT[c]);dot(x-r*.28,y-r*.3,r*.3,SHINE[c]);g.strokeStyle='#00000030';g.lineWidth=2;g.beginPath();g.arc(x,y,r-2,0,6.2832);g.stroke()};
      grid.forEach((c,k)=>pearl(X(k>>4,k&15),Y(k>>4),c));falls.forEach(f=>pearl(f.x,f.y,f.c));
      if(cur!=null&&!ball){const way=path(ang);g.fillStyle='#4a322080';way.pts.forEach((p,i)=>{if(!i)return;const q=way.pts[i-1],d=Math.hypot(p[0]-q[0],p[1]-q[1]);for(let s=i>1?0:34;s<d;s+=22)dot(q[0]+(p[0]-q[0])*s/d,q[1]+(p[1]-q[1])*s/d,3.5,'#4a322090')});if(way.cell){g.strokeStyle='#4a3220a0';g.lineWidth=2;g.setLineDash([4,5]);g.beginPath();g.arc(X(...way.cell),Y(way.cell[0]),R-2,0,6.2832);g.stroke();g.setLineDash([])}}
      // The fat straw the pearls are fired from.
      g.save();g.translate(SX,SY);g.rotate(ang+1.5708);box(-13,-46,26,60,8,'#ff7a1f');box(-13,-46,8,60,4,'#ffa45c');g.restore();
      if(ball)pearl(ball.x,ball.y,ball.c);else if(cur!=null)pearl(SX,SY,cur);
      if(next!=null){P.text(P.T('下一粒','Next'),70,600,13,'#6b4a2e');pearl(110,598,next,13)}
      const left=allowed()-shots;P.text(P.T('加一行前','Shots to new row'),P.en?262:290,584,12,'#6b4a2e','left');for(let i=0;i<left;i++)dot(296+i*13,604,4,'#6b4a2e');
      if(P.score<3)P.text(P.T('瞄準放手：三粒同色相連就會爆','Aim and let go. Three of a colour together pop'),W/2,540,P.en?12:14,'#6b4a2e');
    },
    peek:()=>({grid,cur,ang,ball,path,group,id,set:a=>{ang=a},fire,shots,LIMIT})
  };
});
