'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,POS=[0,1,2,3,4,5].map(i=>({x:108+i%2*184,y:206+(i/2|0)*152})),R=60;
  const STAGE=[[0,'#fff3c4'],[.7,'#f6c544'],[1,'#e39a1c'],[1.28,'#5a3212']],CELLS=[[0,0],...[0,1,2,3,4,5].map(a=>[Math.cos(a*1.047)*19,Math.sin(a*1.047)*19]),...[0,1,2,3,4,5,6,7,8,9,10,11].map(a=>[Math.cos(a*.5236)*37,Math.sin(a*.5236)*37])];
  let pans,lives,puffs;
  const open=()=>P.score>=10?6:4,fill=p=>{p.s='wait';p.t=rand(.35,1.3)};
  const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
  const shade=v=>{let i=STAGE.slice(1).findIndex(s=>v<s[0]);if(i<0)i=2;const a=STAGE[i],b=STAGE[i+1];return mix(a[1],b[1],Math.max(0,Math.min(1,(v-a[0])/(b[0]-a[0]))))};
  return {
    reset(){lives=3;puffs=[];pans=POS.map((_,i)=>({s:'wait',t:.3+(i%4)*.5,v:0,dur:1}))},
    tap(x,y){
      const i=POS.findIndex(p=>Math.hypot(x-p.x,y-p.y)<R+10),p=pans[i];if(!p||i>=open()||p.s!=='cook')return;
      const q=POS[i];
      if(p.v<.7){P.tone(200,.1,'square',.06);P.note(P.T('未熟','Too soon'),q.x,q.y-44,'#fff',20)}
      else if(p.v<=1){const best=p.v>.88;P.add(best?2:1);P.good(best?9:3);P.note(best?P.T('金黃 +2','Golden +2'):'+1',q.x,q.y-44,'#ffd23f',best?24:28);P.burst(q.x,q.y,['#f2b233','#fff3c4','#fff'],best?18:10)}
      else{P.tone(180,.1,'sawtooth',.05);P.note(P.T('過火了','Overdone'),q.x,q.y-44,'#d8c9b8',20)}
      fill(p);
    },
    update(dt){
      pans.forEach((p,i)=>{
        if(i>=open()||lives<=0)return;
        if(p.s==='wait'){if((p.t-=dt)<=0){p.s='cook';p.v=0;p.dur=rand(3.2,5)*Math.max(.38,1-P.score*.008)}}
        else if((p.v+=dt/p.dur)>1.28){const q=POS[i];for(let k=0;k<6;k++)puffs.push({x:q.x+rand(-24,24),y:q.y+rand(-10,10),t:rand(.6,1.1)});lives--;P.bad();P.shake(6);P.note(P.T('燒焦 −1','Burnt −1'),q.x,q.y-44,'#ffb3a6',22);fill(p);p.t+=.6;if(lives<=0)P.over()}
      });
      puffs=puffs.filter(f=>{f.y-=44*dt;return (f.t-=dt)>0});
    },
    draw(g,t){
      g.fillStyle='#3b2413';g.fillRect(-20,-110,W+40,H+220);
      for(let i=-1;i<8;i++){g.fillStyle=i%2?'#fff3e0':'#e2371f';g.beginPath();g.moveTo(i*58,-110);g.lineTo(i*58+58,-110);g.lineTo(i*58+58,66);g.arc(i*58+29,66,29,0,Math.PI);g.closePath();g.fill()}
      box(16,116,W-32,H-136,22,'#59381f');box(26,126,W-52,H-156,16,'#6e4727');
      POS.forEach((q,i)=>{
        const p=pans[i],shut=i>=open();box(q.x+(i%2?48:-76),q.y-9,28,18,8,'#1f1f27');dot(q.x,q.y,R+7,'#1f1f27');dot(q.x,q.y,R,shut?'#2a2a33':'#3a3a46');
        if(shut){P.text(P.T('10 分開爐','Opens at 10'),q.x,q.y,16,'#8c8c9c',undefined,700);return}
        const hot=p.s==='cook';CELLS.forEach(c=>dot(q.x+c[0],q.y+c[1],hot?9.5:7,hot?shade(p.v):'#2a2a33'));
        if(!hot)return;
        const ready=p.v>=.7&&p.v<=1,pulse=ready&&!P.calm?Math.sin(t*14)*2:0;g.beginPath();g.arc(q.x,q.y,R+2+pulse,-1.5708,-1.5708+6.2832*Math.min(1,p.v/1.28));g.strokeStyle=p.v<.7?'#ffffffb0':ready?'#7be07b':'#ff5a5a';g.lineWidth=ready?8:6;g.lineCap='round';g.stroke();
        if(ready)CELLS.slice(0,7).forEach(c=>dot(q.x+c[0]-3,q.y+c[1]-3,2.6,'#fff7d6'));
      });
      puffs.forEach(f=>{g.globalAlpha=Math.min(.6,f.t);dot(f.x,f.y,14,'#9a9aa8');g.globalAlpha=1});
      P.hearts(lives,3,28,96);
    },
    peek:()=>({pans,POS,open})
  };
});
