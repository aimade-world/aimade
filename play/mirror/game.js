'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,CAP=60,D=[[0,-1],[1,0],[0,1],[-1,0]];
  let cols,rows,s,ox,oy,mir,sol,src,goal,beam,time,done,solved,cur;
  // Directions are up, right, down, left. Mirror 0 leans like "/", mirror 1 like "\".
  const turn=(m,d)=>m?[3,2,1,0][d]:[1,0,3,2][d],xy=i=>[ox+(i%cols+.5)*s,oy+((i/cols|0)+.5)*s];
  const next=(i,d)=>{const c=i%cols+D[d][0],r=(i/cols|0)+D[d][1];return c<0||r<0||c>=cols||r>=rows?-1:r*cols+c};
  // Follow the light from the sun until it leaves the yard.
  function trace(){
    let i=src,d=2,hits=0;const [x0,y0]=xy(src),pts=[[x0,oy-30]];
    for(let n=0;n<200;n++){
      if(mir.has(i)){d=turn(mir.get(i),d);hits++;pts.push(xy(i))}
      const j=next(i,d);if(j<0){const [x,y]=xy(i);pts.push([x+D[d][0]*(s/2+16),y+D[d][1]*(s/2+16)]);return {pts,hits,ok:i===goal.i&&d===goal.d}}
      i=j;
    }
    return {pts,hits,ok:false};
  }
  function deal(){
    const n=solved;[cols,rows]=n<3?[5,6]:n<8?[6,7]:[6,8];s=Math.min(336/cols,424/rows);ox=(W-cols*s)/2;oy=128+(424-rows*s)/2;
    const turns=Math.min(8,3+(n>>1)),least=turns-1;
    // Lay a path that never crosses itself and put a mirror at each bend, so there is always an answer.
    for(let tries=0;;tries++){
      sol=new Map();const seen=new Set();let i=Math.floor(rand(0,cols)),d=2,made=0;src=i;
      for(;;){
        seen.add(i);
        if(made<turns&&Math.random()<.42){const opts=[(d+1)%4,(d+3)%4].filter(e=>{const j=next(i,e);return j<0?made+1>=least:!seen.has(j)});if(opts.length){const e=P.pick(opts);sol.set(i,turn(0,d)===e?0:1);d=e;made++}}
        const j=next(i,d);if(j<0){goal={i,d};break}if(seen.has(j)){made=-1;break}i=j;
      }
      if(made>=least||tries>300&&made>0){
        mir=new Map();sol.forEach((m,k)=>mir.set(k,Math.random()<.6?1-m:m));
        for(let k=Math.min(8,1+(n/1.5|0)),t=0;k>0&&t<200;t++){const c=Math.floor(rand(0,cols*rows));if(!seen.has(c)&&!mir.has(c)){mir.set(c,Math.random()<.5?0:1);k--}}
        if(trace().ok){const k=sol.keys().next().value;mir.set(k,1-mir.get(k))}
        break;
      }
    }
    beam=trace();done=0;
  }
  function flip(i){
    if(done||!mir.has(i))return;mir.set(i,1-mir.get(i));beam=trace();P.tone(520,.04,'triangle',.07);
    if(beam.ok){const add=1+8*Math.exp(-solved/22);P.add(beam.hits);P.good(Math.min(12,beam.hits+4));time=Math.min(CAP,time+add);solved++;done=.9;const p=beam.pts.at(-1);P.burst(p[0],p[1],['#ff8ad1','#ffd23f','#fff'],22,220);P.note(P.T(`反射 ${beam.hits} 次 +${beam.hits}`,`${beam.hits} bounces +${beam.hits}`),W/2,96,'#ffd23f',22)}
  }
  return {
    reset(){time=45;solved=0;cur=-1;deal()},
    tap(x,y){const c=Math.floor((x-ox)/s),r=Math.floor((y-oy)/s);if(c>=0&&r>=0&&c<cols&&r<rows)flip(r*cols+c)},
    key(k,again){
      if(k===' '||k==='Enter'){if(!again&&cur>=0)flip(cur);return}
      const d={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[k];if(d===undefined)return;if(cur<0||cur>=cols*rows){cur=src;return}const j=next(cur,d);if(j>=0)cur=j;
    },
    update(dt){if(done){if((done-=dt)<=0)deal();return}if((time-=dt)<=0)P.over()},
    draw(g,t){
      g.fillStyle='#31405e';g.fillRect(-20,-110,W+40,H+220);P.meter(time/CAP,time<8?'#ff5a5a':'#ffd23f',26);
      P.text(P.T(`第 ${solved+1} 個天井`,`Yard ${solved+1}`),W/2,58,18,'#fff');
      box(ox-8,oy-8,cols*s+16,rows*s+16,12,'#1f2a40');
      for(let i=0;i<cols*rows;i++){const [x,y]=xy(i);box(x-s/2+2,y-s/2+2,s-4,s-4,7,(i%cols+(i/cols|0))%2?'#e9dcc0':'#f3e8d0')}
      const [sx]=xy(src),glow=P.calm?0:Math.sin(t*4)*2;dot(sx,oy-34,17+glow,'#ffd23f60');dot(sx,oy-34,12,'#ffd23f');
      // The pot the light has to reach. It flowers once the beam arrives.
      const [gx0,gy0]=xy(goal.i),gx=gx0+D[goal.d][0]*(s/2+20),gy=gy0+D[goal.d][1]*(s/2+20);
      g.strokeStyle='#4f9a52';g.lineWidth=4;g.beginPath();g.moveTo(gx,gy+6);g.lineTo(gx,gy-8);g.stroke();box(gx-10,gy+4,20,13,4,'#c56a3a');
      if(beam.ok){for(let k=0;k<5;k++)dot(gx+Math.cos(k*1.257)*7,gy-12+Math.sin(k*1.257)*7,5,'#ff8ad1');dot(gx,gy-12,4,'#ffd23f')}else dot(gx,gy-11,5,'#66b36a');
      g.lineCap='round';g.lineJoin='round';for(const [w,c] of [[13,'#ffd23f40'],[5,beam.ok?'#fff6c4':'#ffd23f']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();beam.pts.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}
      // Mirrors in red octagonal frames, like the ones hung over doorways.
      mir.forEach((m,i)=>{const [x,y]=xy(i),r=s*.36,q=s*.3;g.fillStyle='#b3261e';g.beginPath();for(let k=0;k<8;k++){const a=k*.7854+.3927;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.fill();dot(x,y,r*.74,'#ffd23f');dot(x,y,r*.6,'#cfe9f7');
        g.strokeStyle='#2b2440';g.lineWidth=Math.max(6,s*.11);g.beginPath();g.moveTo(x-q,y+(m?-q:q));g.lineTo(x+q,y+(m?q:-q));g.stroke();g.strokeStyle='#eaf7ff';g.lineWidth=Math.max(2.5,s*.045);g.beginPath();g.moveTo(x-q,y+(m?-q:q));g.lineTo(x+q,y+(m?q:-q));g.stroke()});
      if(cur>=0&&cur<cols*rows){const [x,y]=xy(cur);box(x-s/2+3,y-s/2+3,s-6,s-6,8,null,'#38e1ff',3)}
      P.text(P.T('點鏡子轉方向，把陽光反射到花盆','Tap a mirror to turn it. Bounce the sunlight to the pot'),W/2,604,P.en?12:14,'#d6e0f5');
    },
    peek:()=>({mir,sol,cols,rows,done,beam,flip,time})
  };
});
