'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,RH=96,CX=[72,200,328],LINE=572,SQ=92;
  let rows,lives,count,kid,hop,wrong,going;
  const speed=()=>P.score<110?150+P.score*3:Math.min(820,480+(P.score-110)*.5);
  // A row of chalk squares: one to hop on, or now and then two to land on with both feet.
  function add(y){const a=Math.floor(rand(0,3)),two=P.score>=15&&Math.random()<.2;rows.unshift({y,need:two?[a,(a+1+Math.floor(rand(0,2)))%3]:[a],got:[],n:++count})}
  const active=()=>{for(let i=rows.length-1;i>=0;i--)if(!rows[i].done)return rows[i].y>-20?rows[i]:null;return null};
  const lose=(text,x,y)=>{lives--;P.bad();P.shake(6);P.note(text,x,y,'#ffb3a6',22);if(lives<=0)P.over()};
  function press(k){
    const r=active();if(!r)return;
    if(!r.need.includes(k)||r.got.includes(k)){wrong={k,t:.25};lose(P.T('踩錯格 −1','Wrong square −1'),CX[k],Math.min(520,r.y));return}
    r.got.push(k);kid={r,k};hop=1;going=true;
    if(r.got.length===r.need.length){r.done=true;P.add(1);P.tone(420+(P.score%8)*40,.05,'triangle',.07)}else P.tone(360,.04,'triangle',.05);
  }
  return {
    reset(){rows=[];count=0;lives=3;kid=null;hop=0;wrong=null;going=false;for(let y=330;y>-RH;y-=RH)add(y)},
    tap(x){press(x<133?0:x<267?1:2)},
    key(k,again){if(again)return;const i={ArrowLeft:0,1:0,a:0,A:0,ArrowDown:1,ArrowUp:1,2:1,s:1,S:1,ArrowRight:2,3:2,d:2,D:2}[k];if(i!==undefined)press(i)},
    update(dt){
      // Nothing moves until the first hop, so there is time to read the yard.
      const v=going?speed()*dt:0;hop=Math.max(0,hop-dt*5);if(wrong&&(wrong.t-=dt)<=0)wrong=null;
      rows.forEach(r=>{r.y+=v;if(!r.done&&r.y-RH/2>LINE){r.done=true;r.lost=true;lose(P.T('漏了一格 −1','Missed a row −1'),W/2,LINE-60)}});
      rows=rows.filter(r=>r.y<H+220);while(rows[0].y>-RH/2)add(rows[0].y-RH);
    },
    draw(g,t){
      g.fillStyle='#8d9088';g.fillRect(-20,-110,W+40,H+220);g.fillStyle='#868980';for(let i=0;i<14;i++)g.fillRect((i*97)%W,-90+(i*151)%820,38,5);
      g.strokeStyle='#ffffff38';g.lineWidth=3;for(const x of [136,264]){g.beginPath();g.moveTo(x,-110);g.lineTo(x,H+110);g.stroke()}
      const now=active();
      rows.forEach(r=>r.need.forEach(k=>{const x=CX[k],hit=r.got.includes(k),on=r===now&&!hit;
        box(x-SQ/2,r.y-SQ/2+4,SQ,SQ-8,6,hit?'#ffd23f55':r.lost?'#ff5a5a30':on?'#ffffff30':'#ffffff14',r.lost?'#ff8a7a':'#fffdf2',on?5:3.5);
        P.text(String(r.n),x,r.y+2,34,hit?'#ffe9a8':'#fffdf2')}));
      if(wrong){box(CX[wrong.k]-SQ/2,LINE-SQ-30,SQ,SQ,6,`rgba(255,90,90,${wrong.t*2})`)}
      g.strokeStyle='#ff5a5a';g.lineWidth=4;g.setLineDash([12,10]);g.beginPath();g.moveTo(0,LINE);g.lineTo(W,LINE);g.stroke();g.setLineDash([]);
      // The kid stands on the last square hopped on and rides it down the yard.
      const x=kid?CX[kid.k]:W/2,y=(kid?Math.min(kid.r.y,H+60):606)-Math.sin(hop*3.1416)*22;
      g.fillStyle='#00000030';g.beginPath();g.ellipse(x,(kid?kid.r.y:606)+26,18,6,0,0,6.3);g.fill();
      g.strokeStyle='#26304f';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(x-6,y+8);g.lineTo(x-8,y+24);g.moveTo(x+6,y+8);g.lineTo(x+8,y+24-(hop>0?8:0));g.stroke();
      box(x-14,y-22,28,32,10,'#e2371f');dot(x,y-34,13,'#ffd2ad');g.fillStyle='#1c1a26';g.beginPath();g.arc(x,y-37,13.5,3.1416,0);g.fill();dot(x-12,y-30,5,'#1c1a26');dot(x+12,y-30,5,'#1c1a26');
      P.hearts(lives,3,28,32);
      if(P.score<4){box(34,62,332,40,12,'#0f1222b0');P.text(P.T('由最低一行開始，點有格那一欄','Start from the lowest row and tap the column with a square'),W/2,83,P.en?12:14,'#fff')}
    },
    peek:()=>({rows,active:active(),LINE,v:speed()})
  };
});
