'use strict';
Play(P=>{
  const {W,H,g,box,dot}=P,NUM='一二三四五六七八九',TW=84,TH=104,GAP=8;
  const SPOT=[[[0,0]],[[0,-1],[0,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[1,1]],[[-1,-1.2],[1,-1.2],[-1,-.4],[1,-.4],[-1,.4],[1,.4],[-1,1.2],[1,1.2]],[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]]];
  const FACE=[...[0,1,2,3,4,5,6,7,8].map(n=>({k:'wan',n})),...[...'東南西北中發'].map(c=>({k:'word',c})),...[0,1,2,3,4,5,6,7,8].map(n=>({k:'dot',n}))];
  let cols,rows,tiles,open,time,board,peek,lock,streak,cur,keyed;
  function deal(){
    [cols,rows]=board<1?[4,3]:board<3?[4,4]:[4,5];const faces=[...FACE].sort(()=>Math.random()-.5).slice(0,cols*rows/2);
    tiles=[...faces,...faces].sort(()=>Math.random()-.5).map(f=>({f,up:false,done:false,flip:1}));open=[];peek=1.1;lock=0;cur=[0,0];
  }
  const geo=()=>({x:(W-cols*TW-(cols-1)*GAP)/2,y:78+(5-rows)*(TH+GAP)/2});
  const back=()=>{open.forEach(i=>tiles[i].up=false);open=[];lock=0};
  function choose(k){
    const t=tiles[k];if(!t||peek>0||t.up||t.done)return;if(lock>0)back();t.up=true;open.push(k);P.tone(520,.05,'triangle',.08);if(open.length<2)return;
    const [a,b]=open.map(i=>tiles[i]);
    if(a.f!==b.f){streak=0;lock=.7;return}
    a.done=b.done=true;open=[];streak++;const pts=streak>1?2:1;P.add(pts);P.good(Math.min(11,streak*3));const o=geo();P.note(pts>1?P.T('連對 +2','Streak +2'):'+1',o.x+(k%cols+.5)*(TW+GAP),o.y+(k/cols|0)*(TH+GAP),'#ffd23f',24);
    if(tiles.every(t=>t.done)){board++;time=Math.min(60,time+15);P.note(P.T('清枱 +15 秒','Cleared +15s'),W/2,300,'#7be07b',28);P.burst(W/2,340,['#ffd23f','#fff','#7be07b'],28,260);deal()}
  }
  function face(f){
    if(f.k==='wan'){P.text(NUM[f.n],0,-20,36,'#1d3f8f');P.text('萬',0,24,32,'#c62828')}
    else if(f.k==='word')P.text(f.c,0,2,52,f.c==='中'?'#c62828':f.c==='發'?'#1f8a4c':'#1d3f8f');
    else SPOT[f.n].forEach((s,i)=>{const r=f.n?10:22;dot(s[0]*24,s[1]*30,r,['#1d3f8f','#c62828','#1f8a4c'][i%3]);dot(s[0]*24,s[1]*30,r*.42,'#fff7e6')});
  }
  return {
    reset(){time=45;board=0;streak=0;keyed=false;deal()},
    tap(x,y){const o=geo(),cx=Math.floor((x-o.x+GAP/2)/(TW+GAP)),cy=Math.floor((y-o.y+GAP/2)/(TH+GAP));if(cx>=0&&cy>=0&&cx<cols&&cy<rows)choose(cy*cols+cx)},
    key(k,again){
      const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];
      if(d){keyed=true;cur=[(cur[0]+d[0]+cols)%cols,(cur[1]+d[1]+rows)%rows]}else if((k===' '||k==='Enter')&&!again){keyed=true;choose(cur[1]*cols+cur[0])}
    },
    update(dt){
      if(peek>0)peek-=dt;else time-=dt;if(lock>0&&(lock-=dt)<=0)back();
      tiles.forEach(t=>{const to=t.up||t.done||peek>0?1:0;t.flip+=Math.max(-dt*7,Math.min(dt*7,to-t.flip))});if(time<=0)P.over();
    },
    draw(g){
      g.fillStyle='#14533a';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#185f43';for(let i=0;i<12;i++)g.fillRect(-20,-100+i*70,W+40,34);
      P.meter(time/60,time<10?'#ff5a5a':'#ffd23f',26);P.text(peek>0?P.T('記住它們的位置','Remember where they are'):P.T('翻出兩隻一樣的牌','Turn over two that match'),W/2,54,17,'#fff7e6',undefined,700);
      const o=geo();
      tiles.forEach((t,k)=>{
        const x=o.x+k%cols*(TW+GAP)+TW/2,y=o.y+(k/cols|0)*(TH+GAP)+TH/2,w=Math.abs(t.flip*2-1);g.save();g.translate(x,y);g.scale(Math.max(.04,w),1);
        box(-TW/2,-TH/2+5,TW,TH,10,'#0d3b29');
        if(t.flip>.5){box(-TW/2,-TH/2,TW,TH-5,10,t.done?'#e9f7d8':'#fff7e6');face(t.f)}else{box(-TW/2,-TH/2,TW,TH-5,10,'#1f8a4c');box(-TW/2+9,-TH/2+9,TW-18,TH-23,6,null,'#7be0a0',2);dot(0,-2,9,'#7be0a0')}
        g.restore();
      });
      if(keyed)box(o.x+cur[0]*(TW+GAP)-3,o.y+cur[1]*(TH+GAP)-3,TW+6,TH+6,12,null,'#38e1ff',4);
    },
    peek:()=>({tiles,cols,rows,geo,TW,TH,GAP,waiting:peek>0})
  };
});
