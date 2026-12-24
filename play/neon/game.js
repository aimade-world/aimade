'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,pick}=P,DIR=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]],HUE=['#ff4fa3','#38e1ff','#ffd23f','#6dff8b','#ff7a3d','#b18cff'],SIZE=[3,4,4,5,5,6,6,7];
  let n,cells,level,time,lit,cur,won,keysUsed;
  const turn=b=>(b<<1|b>>3)&15,cell=(x,y)=>x>=0&&y>=0&&x<n&&y<n?cells[y*n+x]:null;
  const flow=()=>{lit=new Set();const mid=n>>1,todo=[[mid,mid]];lit.add(mid*n+mid);while(todo.length){const [x,y]=todo.pop(),b=cell(x,y).b;for(const [dx,dy,a,o] of DIR){const c=cell(x+dx,y+dy),k=(y+dy)*n+x+dx;if(b&a&&c&&c.b&o&&!lit.has(k)){lit.add(k);todo.push([x+dx,y+dy])}}}};
  function build(){
    n=SIZE[Math.min(level,SIZE.length-1)];cells=Array.from({length:n*n},()=>({b:0,a:0}));const seen=new Set([(n>>1)*n+(n>>1)]);
    // Grow a random tree from the plug so every tile has exactly one way to be powered.
    while(seen.size<n*n){const k=pick([...seen]),x=k%n,y=k/n|0,d=pick(DIR),c=cell(x+d[0],y+d[1]),k2=(y+d[1])*n+x+d[0];if(!c||seen.has(k2)||[...cells[k].b.toString(2)].filter(v=>v==='1').length>2)continue;cells[k].b|=d[2];c.b|=d[3];seen.add(k2)}
    do{cells.forEach(c=>{for(let i=Math.floor(rand(0,4));i--;)c.b=turn(c.b)});flow()}while(lit.size===n*n);
    cur=[n>>1,n>>1];won=0;
  }
  const geo=()=>{const s=Math.min(360/n,96);return {s,x:(W-s*n)/2,y:340-s*n/2}};
  const rotate=(x,y)=>{const c=cell(x,y);if(!c||won)return;c.b=turn(c.b);c.a=-Math.PI/2;const before=lit.size;flow();P.tone(lit.size>before?560+lit.size*9:300,.06,'square',.045);
    if(lit.size===n*n){won=1.05;P.add(1);const bonus=Math.round(5+n*n*.62);time+=bonus;P.note('+'+bonus+P.T(' 秒',' s'),W/2,110,'#ffd23f',28);P.good(6);P.good(10);P.burst(W/2,340,HUE,34,300)}};
  return {
    reset(){level=0;time=40;keysUsed=false;build()},
    tap(x,y){const o=geo();rotate(Math.floor((x-o.x)/o.s),Math.floor((y-o.y)/o.s))},
    key(k){const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(m){keysUsed=true;cur=[(cur[0]+m[0]+n)%n,(cur[1]+m[1]+n)%n]}else if(k===' '||k==='Enter'){keysUsed=true;rotate(...cur)}},
    update(dt){cells.forEach(c=>c.a*=Math.max(0,1-dt*18));if(won){won-=dt;if(won<=0){level++;build()}return}time-=dt;if(time<=0){time=0;P.over()}},
    draw(g,t){
      g.fillStyle='#140f2b';g.fillRect(-20,-110,W+40,H+220);g.strokeStyle='#221a45';g.lineWidth=2;for(let y=-104;y<H+104;y+=26){g.beginPath();g.moveTo(-20,y);g.lineTo(W+20,y);g.stroke();for(let x=Math.abs(y/26%2)*26-26;x<W+20;x+=52){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+26);g.stroke()}}
      const color=HUE[level%HUE.length],o=geo(),R=o.s*n;box(o.x-12,o.y-12,R+24,R+24,18,'#0b0820',won?color:'#3a2f6b',3);
      const wire=(c,x,y,on)=>{g.save();g.translate(x,y);g.rotate(c.a);g.lineCap='round';const legs=[1,2,4,8].filter(b=>c.b&b),path=()=>{g.beginPath();legs.forEach(b=>{const d=DIR.find(d=>d[2]===b);g.moveTo(0,0);g.lineTo(d[0]*o.s*.5,d[1]*o.s*.5)});g.stroke()};
        if(on){const pulse=won&&!P.calm?.6+.4*Math.sin(t*26):1;g.strokeStyle=color;g.globalAlpha=.16*pulse;g.lineWidth=o.s*.42;path();g.globalAlpha=.3*pulse;g.lineWidth=o.s*.27;path();g.globalAlpha=1;g.lineWidth=o.s*.15;path();g.strokeStyle='#fff';g.lineWidth=o.s*.055;path()}else{g.strokeStyle='#5a4f8a';g.lineWidth=o.s*.13;path()}
        if(legs.length===1){dot(0,0,o.s*.21,on?color:'#5a4f8a');dot(0,0,o.s*.12,on?'#fff':'#2b2350')}g.restore()};
      cells.forEach((c,k)=>{const x=k%n,y=k/n|0,cx=o.x+(x+.5)*o.s,cy=o.y+(y+.5)*o.s;box(o.x+x*o.s+2,o.y+y*o.s+2,o.s-4,o.s-4,8,'#19133a');if(keysUsed&&x===cur[0]&&y===cur[1])box(o.x+x*o.s+2,o.y+y*o.s+2,o.s-4,o.s-4,8,null,'#fff',2)});
      cells.forEach((c,k)=>wire(c,o.x+(k%n+.5)*o.s,o.y+((k/n|0)+.5)*o.s,lit.has(k)));
      const mid=(n>>1)+.5;box(o.x+mid*o.s-o.s*.19,o.y+mid*o.s-o.s*.19,o.s*.38,o.s*.38,6,'#fff');P.text('⚡',o.x+mid*o.s,o.y+mid*o.s+1,o.s*.26,'#140f2b');
      P.text(P.T('第 '+(level+1)+' 塊招牌','Sign '+(level+1)),24,38,18,'#fff','left');P.text(Math.ceil(time)+P.T(' 秒',' s'),W-24,38,22,time<10?'#ff6b6b':'#ffd23f','right');box(24,62,W-48,8,4,'#2b2350');box(24,62,(W-48)*Math.min(1,time/60),8,4,time<10?'#ff6b6b':'#ffd23f');
      P.text(P.T('已亮 ','Lit ')+lit.size+' / '+n*n,W/2,592,17,'#cfc6ff','center',700);
    },
    peek:()=>({n,cells,lit,geo:geo(),won,DIR,turn})
  };
});
