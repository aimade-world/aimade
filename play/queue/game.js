'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P;
  let n,cards,time,boards,bad,badT,cur,keyed;
  function deal(){
    n=boards<2?3:boards<5?4:5;const pool=new Set();while(pool.size<n*n)pool.add(Math.floor(rand(1,100)));
    cards=[...pool].sort(()=>Math.random()-.5).map(v=>({v,gone:0,tilt:rand(-.06,.06)}));cur=[0,0];bad=-1;
  }
  const geo=()=>{const s=Math.min(360/n,112);return {s,x:(W-s*n)/2,y:384-s*n/2}};
  const choose=k=>{
    const c=cards[k];if(!c||c.gone)return;
    if(c.v!==Math.min(...cards.filter(c=>!c.gone).map(c=>c.v))){bad=k;badT=.35;time-=2;P.bad();P.shake(5);P.note(P.T('−2 秒','−2s'),W/2,150,'#ffb3a6',24);return}
    c.gone=1;P.add(1);time=Math.min(30,time+Math.max(.45,.9-P.score*.006));P.tone(440+cards.filter(c=>c.gone).length*22,.06,'triangle',.1);
    if(cards.every(c=>c.gone)){boards++;P.add(n);P.good(10);P.note(P.T(`全部叫完 +${n}`,`All served +${n}`),W/2,210,'#ffd23f',26);P.burst(W/2,384,['#ffd23f','#fff','#7fe0c8'],26,260);deal()}
  };
  return {
    reset(){time=20;boards=0;badT=0;keyed=false;deal()},
    tap(x,y){const o=geo(),cx=Math.floor((x-o.x)/o.s),cy=Math.floor((y-o.y)/o.s);if(cx>=0&&cy>=0&&cx<n&&cy<n)choose(cy*n+cx)},
    key(k,again){
      const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];
      if(d){keyed=true;cur=[(cur[0]+d[0]+n)%n,(cur[1]+d[1]+n)%n]}else if((k===' '||k==='Enter')&&!again){keyed=true;choose(cur[1]*n+cur[0])}
    },
    update(dt){badT-=dt;cards.forEach(c=>{if(c.gone)c.gone=Math.max(.01,c.gone-dt*5)});if((time-=dt)<=0)P.over()},
    draw(g){
      g.fillStyle='#0f4a45';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#135b54';for(let x=-20;x<W+20;x+=40)g.fillRect(x,-110,20,H+220);
      box(40,54,W-80,74,12,'#0b0b12','#2a2a33',4);P.text(P.T('由小到大叫號','Smallest number first'),W/2,80,22,'#ff5a4a');P.text(P.T(`已叫 ${P.score} 位`,`${P.score} served`),W/2,108,14,'#ffb3a6',undefined,700);
      P.meter(time/30,time<6?'#ff5a5a':'#ffd23f',26);
      const o=geo(),pad=Math.max(3,o.s*.06);
      cards.forEach((c,k)=>{
        if(c.gone&&c.gone<.02)return;const x=o.x+(k%n+.5)*o.s,y=o.y+((k/n|0)+.5)*o.s,w=o.s-pad*2;
        g.save();g.translate(x,y);g.rotate(c.tilt);g.globalAlpha=c.gone||1;if(c.gone)g.scale(1+(1-c.gone)*.3,1+(1-c.gone)*.3);
        box(-w/2,-w/2,w,w,o.s*.1,k===bad&&badT>0?'#ff8a7a':'#fff7e6');box(-w/2,-w/2,w,w*.22,o.s*.1,'#e2371f');for(let i=0;i<5;i++)dot(-w/2+w*(i+.5)/5,w/2,w*.045,'#0f4a45');
        P.text(c.v,0,w*.1,o.s*.42,'#2b2440');g.restore();g.globalAlpha=1;
      });
      if(keyed)box(o.x+cur[0]*o.s+1,o.y+cur[1]*o.s+1,o.s-2,o.s-2,o.s*.14,null,'#38e1ff',4);
    },
    peek:()=>({cards,n,geo})
  };
});
