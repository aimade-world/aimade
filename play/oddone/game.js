'use strict';
Play(P=>{
  const {W,H,g,box,rand,pick}=P,PAIR=['大太','土士','日曰','未末','己已','人入','天夭','鳥烏','刀刁','王玉','白自','田由','千干','目且','木本','免兔','今令','戊戌','石右','甲申','問間','貝見','住往','辛幸','午牛','茶荼','冶治','母毋','侯候','晴睛'];
  let n,odd,ch,time,cur,keyed,bad,badT,show;
  const size=s=>s<3?3:s<8?4:s<15?5:s<24?6:7;
  function build(){n=size(P.score);const p=pick(PAIR),f=Math.random()<.5?1:0;ch=[p[f],p[1-f]];odd=Math.floor(rand(0,n*n));cur=[n>>1,n>>1];bad=-1}
  const geo=()=>{const s=Math.min(364/n,110);return {s,x:(W-s*n)/2,y:356-s*n/2}};
  const choose=k=>{
    const o=geo();
    if(k===odd){P.add(1);time=Math.min(30,time+Math.max(1,2.2-P.score*.04));P.good(P.score%10);P.burst(o.x+(k%n+.5)*o.s,o.y+((k/n|0)+.5)*o.s,['#ffd23f','#fff','#ff5fb0'],14);build()}
    else{bad=k;badT=.35;time-=3;P.bad();P.shake(5);P.note(P.T('−3 秒','−3s'),W/2,120,'#ffb3a6',24)}
  };
  return {
    reset(){time=30;keyed=false;badT=0;show=false;build()},
    tap(x,y){const o=geo(),cx=Math.floor((x-o.x)/o.s),cy=Math.floor((y-o.y)/o.s);if(cx>=0&&cy>=0&&cx<n&&cy<n)choose(cy*n+cx)},
    key(k,again){
      const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];
      if(d){keyed=true;cur=[(cur[0]+d[0]+n)%n,(cur[1]+d[1]+n)%n]}else if((k===' '||k==='Enter')&&!again){keyed=true;choose(cur[1]*n+cur[0])}
    },
    update(dt){badT-=dt;if((time-=dt)<=0){show=true;P.over()}},
    draw(g){
      g.fillStyle='#3a1146';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#4a1a58';for(let i=0;i<9;i++)g.fillRect(-20,-90+i*96,W+40,40);
      P.meter(time/30,time<8?'#ff5a5a':'#ffd23f',38);P.text(P.T('找出不一樣的那個字','Tap the one that is different'),W/2,84,19,'#fff');
      const o=geo(),pad=Math.max(2,o.s*.05);
      for(let k=0;k<n*n;k++){
        const x=o.x+k%n*o.s,y=o.y+(k/n|0)*o.s,hit=k===bad&&badT>0,found=show&&k===odd;
        box(x+pad,y+pad,o.s-pad*2,o.s-pad*2,o.s*.16,found?'#ffd23f':hit?'#ff8a7a':'#fff7e6');P.text(ch[k===odd?1:0],x+o.s/2,y+o.s/2+o.s*.03,o.s*.58,'#2b1035',undefined,700);
      }
      if(keyed)box(o.x+cur[0]*o.s+1,o.y+cur[1]*o.s+1,o.s-2,o.s-2,o.s*.18,null,'#38e1ff',4);
    },
    peek:()=>({n,odd,geo})
  };
});
