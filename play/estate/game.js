'use strict';
Play(P=>{
  const {g:c,box:B,dot:D,text:T,T:tr}=P;
  const ink='#1b2245',cream='#fff3cf',gold='#ffda56',teal='#0c6d69';
  const span=103, pos=i=>[97+span*(i%3),328+span*(Math.floor(i/3)-1)];
  const crosses=Array.from({length:9},(_,i)=>{
    let mask=1<<i;
    if(i%3)mask|=1<<(i-1);
    if(i%3!==2)mask|=1<<(i+1);
    if(i>=3)mask|=1<<(i-3);
    if(i<6)mask|=1<<(i+3);
    return mask;
  });
  const folders=[[4],[0,8],[2,6],[1,3,7]],lights=['#fff27a','#ffcf64','#ffe181'];
  let state,answer,clock,rest,stage,quiet,flash,cursor,keyed,turns;
  function level(){
    state=answer=turns=0;quiet=0;cursor=4;keyed=false;
    flash=Array(9).fill(0);
    const seq=folders[stage]||[];
    if(seq.length){
      for(const i of seq){state^=crosses[i];answer|=1<<i}
    }else{
      const ids=[0,1,2,3,4,5,6,7,8],count=Math.min(6,3+Math.floor((stage-4)/3));
      for(let k=0;k<count;k++){
        const i=ids.splice(Math.floor(P.rand(0,ids.length)),1)[0];
        state^=crosses[i];answer|=1<<i;
      }
    }
  }
  function hint(){
    for(let i=0;i<9;i++)if(answer&(1<<i))return i;
    return -1;
  }
  function toggle(i){
    if(clock<=0||rest>0)return;
    turns++;quiet=0;
    // Keep a parity mask of remaining switches. Toggling a switch twice cancels it.
    answer^=1<<i;state^=crosses[i];
    for(let k=0;k<9;k++)if(crosses[i]&(1<<k))flash[k]=.34;
    P.tone(330+(8-i)*38,.093,'triangle',.13,700);
    if(state===0){
      rest=.56;stage++;P.add(1);P.good(Math.min(11,stage+1));
      P.burst(202,311,['#ffe66c','#82fae3','#fffef2','#ff9598'],19,165);
      P.note(tr('熄晒！ +1','Lights out! +1'),200,323,'#ffed8e',25);
    }
  }
  function line(x,y,u,v,f=ink,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=f;c.stroke();
  }
  function arc(x,y,r,a,b,f,w){
    c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=f;c.lineWidth=w;c.stroke();
  }
  function glow(x,y,r){
    const a=c.createRadialGradient(x,y,0,x,y,r);
    a.addColorStop(0,'#ffef96a3');a.addColorStop(1,'#ffe88f00');
    D(x,y,r,a);
  }
  function house(x,y,h,t){
    B(x,y,58,h,2,'#29305f');B(x+12,y-14,34,16,2,'#242953');
    for(let a=0;a<3;a++)for(let k=0;k<20;k++){
      if(k*21>h-25)break;
      B(x+7+a*16,y+9+k*21,9,12,1,(a+3*k+t)%5===1?'#ffcf72':'#464e7c');
    }
  }
  function backdrop(t){
    const sky=c.createLinearGradient(0,-80,0,630);
    sky.addColorStop(0,'#111736');sky.addColorStop(.56,'#42488b');sky.addColorStop(1,'#d47978');
    c.fillStyle=sky;c.fillRect(-30,-125,460,895);
    for(let i=0;i<58;i++){
      const x=i*97%408,y=(i*47)%302-90;
      const r=1+.55*Math.sin(t*2+i);
      D(x,y,r,'#fff7ca');
      if(i%5===1){line(x-3,y,x+3,y,cream,1);line(x,y-4,x,y+4,cream,1)}
    }
    glow(338,90,59);D(338,90,28,'#ffe793');D(348,81,23,'#2c3261');
    house(-13,155,553,0);house(361,191,592,2);
    B(94,83,78,66,5,'#668c96',ink,3);B(90,79,87,11,4,'#90bcbc',ink,3);
    B(101,94,10,38,3,'#99bebb');B(92,112,84,6,2,'#466876');
    line(281,124,281,67,ink,4);
    for(let k=0;k<3;k++)line(258+k*4,70+k*9,306-k*4,75+k*9,'#c6e6e9',2.4);
    D(281,66,4,'#ff8b68');
    B(22,128,356,650,2,'#9ec2b2',ink,4);
    B(29,134,342,600,0,'#bdd2b0');
    for(let u=0;u<6;u++)B(30,141+u*103,340,27,1,u%2?'#4f938a':'#65aa9d');
    for(const x of [27,363]){
      B(x,152,10,545,4,'#6f8e86',ink,1.7);
      for(let j=0;j<5;j++)B(x-2,160+j*104,14,7,1,'#8eaba1',ink,1.2);
    }
    B(13,122,374,28,6,'#407c78',ink,3);B(14,116,372,15,4,'#a2d5bd',ink,3);
    B(121,100,158,52,9,'#175358',ink,3);B(126,105,148,42,6,null,'#fcdd8d',1.8);
    T(tr('晚 安 邨','MOON ESTATE'),200,127,P.en?16:21,cream);
    for(const x of [57,257]){
      B(x,502,83,56,5,'#8eabb0',ink,2.6);
      B(x+2,502,78,49,4,'#ece4c8',ink,1.8);
      D(x+25,527,17,'#405d6b');D(x+25,527,13,'#819697');
      for(let j=0;j<7;j++){
        const a=j*.898+t*.6;line(x+25,527,x+25+Math.cos(a)*10,527+Math.sin(a)*10,'#496374',3);
      }
      for(let j=0;j<5;j++)line(x+50,514+j*6,x+71,514+j*6,'#587185',2);
    }
    B(151,498,98,90,3,'#397273',ink,3);B(159,506,82,78,2,'#244354',ink,2);
    line(200,507,200,571,'#66868d',2);
    for(const x of [183,217])B(x-10,517,20,28,2,'#7cbdc0');
    B(5,558,390,21,4,'#5a9e91',ink,3);
    B(-5,648,410,120,3,'#365a59',ink,3);
  }
  function room(i,t){
    const [x,y]=pos(i),lit=!!(state&(1<<i)),pulse=flash[i];
    c.save();c.translate(x,y);
    if(pulse>0&&!P.calm){const zoom=1+.05*Math.sin(pulse*9.24);c.scale(zoom,zoom)}
    if(lit)glow(0,0,72);
    B(-46,-44,92,90,5,'#487476',ink,2.7);
    B(-43,-44,86,84,4,'#f9e2b0',ink,2);
    const light=c.createLinearGradient(0,-38,0,31);
    light.addColorStop(0,lit?lights[i%3]:'#34406c');light.addColorStop(1,lit?'#ffac4d':'#21284d');
    B(-36,-37,72,69,2,light,ink,2.4);
    // Curtains, pendant lights and a sleeping cat give every flat its own silhouette.
    for(let k of [-1,1]){
      const q=lit?(i%2?'#ba604b':'#e47d48'):'#414471';
      c.beginPath();c.moveTo(k*35,-35);c.lineTo(k*21,-35);
      c.quadraticCurveTo(22*k,-7,32*k,0);c.lineTo(24*k,28);c.lineTo(35*k,28);c.fillStyle=q;c.fill();
      line(32*k,-1,35*k,-1,lit?'#ffe695':'#7485a5',2);
    }
    if(lit){
      line(0,-36,0,-25,'#995439',2);
      D(0,-16,13,'#fff7b576');D(0,-16,8,'#fffbe1');B(-5,-26,10,5,2,'#89542f');
      for(let j=0;j<3;j++){const a=2.3+j*2.1;line(13*Math.cos(a),-16+12*Math.sin(a),16*Math.cos(a),-16+15*Math.sin(a),'#fff8bb',2)}
    }else{
      line(-22,-8,-8,-24,'#46527d',2.7);line(-11,-11,2,-25,'#46527d',1.7);
    }
    const silhouette=lit?'#673a37':'#131f38';
    if(i%3===1){
      D(5,26,14,silhouette);D(-6,16,11,silhouette);
      for(const k of [-1,1]){
        c.beginPath();c.moveTo(-6+11*k,14);c.lineTo(-6+10*k,1);c.lineTo(-6+k,10);c.fillStyle=silhouette;c.fill();
        if(lit)D(-6+k*4,16,1.5,'#fff1a1');
        else arc(-6+4*k,17,2,Math.PI*1.08,Math.PI*1.93,'#73819d',1.2);
      }
      arc(19,17,7,-1.4,1.8,silhouette,4);
    }else if(i%3===0){
      B(-16,19,15,11,2,silhouette);
      for(let j=-1;j<=1;j++){line(-9,19,-9+j*8,9+j*j*5,silhouette,3);D(-9+j*8,9+j*j*5,4,silhouette)}
      B(11,16,6,15,1,silhouette);B(19,20,5,11,1,silhouette);
    }else{
      B(-16,9,32,23,2,silhouette);B(-12,12,24,12,1,lit?'#d47746':'#2d3559');
      line(-2,9,5,2,silhouette);line(-2,9,-7,4,silhouette);
    }
    B(-38,28,76,5,1,ink);B(-48,35,96,11,3,'#e7d7ac',ink,2.5);
    if(pulse>0){c.globalAlpha=pulse/.34;B(-45,-43,90,87,5,null,'#fffceb',4);c.globalAlpha=1}
    if(keyed&&i===cursor)B(-48,-47,96,96,7,null,'#a1ffff',3.5);
    c.restore();
  }
  return {
    reset(){stage=0;clock=20;rest=0;level()},
    tap(x,y){
      if(x>=281&&x<385&&y>=571&&y<=629&&!rest){quiet=4;P.tone(800,.1);return}
      const a=Math.round((x-97)/span),b=Math.round((y-225)/span);
      if(a>=0&&a<3&&b>=0&&b<3){keyed=false;toggle(a+b*3)}
    },
    key(k,repeat){
      const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];
      if(dir){keyed=true;cursor=P.clamp(cursor%3+dir[0],0,2)+3*P.clamp(Math.floor(cursor/3)+dir[1],0,2)}
      else if(!repeat&&(k===' '||k==='Enter'))toggle(cursor);
      else if(k==='h'||k==='H')quiet=4;
    },
    update(dt){
      clock=Math.max(0,clock-dt);quiet+=dt;
      if(rest>0&&(rest-=dt)<=0){rest=0;level()}
      for(let k=0;k<9;k++)flash[k]=Math.max(0,flash[k]-dt);
      if(clock<=0)P.over();
    },
    draw(g,t){
      t=P.calm?0:t;c.lineJoin=c.lineCap='round';backdrop(t);
      for(let i=0;i<9;i++)room(i,t);
      const h=hint(),show=!rest&&h>=0&&(quiet>2.5||(!stage&&!turns));
      if(show){
        const [x,y]=pos(h),r=1.7*Math.sin(t*5);
        B(x-46-r,y-45-r,92+2*r,91+2*r,7,null,'#00ffcf',4);
        B(x-26,y+24,52,21,7,'#76ffda',ink,1.8);
        T(tr('撳我','TAP'),x,y+35,13,ink);
      }
      P.meter(clock/20,clock<5?'#ff755e':gold,14);
      B(20,34,360,34,13,'#161a36d9', '#7784b5',1.3);
      T(tr('第 '+(stage+(rest?0:1))+' 座','BLOCK '+(stage+(rest?0:1))),35,52,16,cream,'left');
      T(tr('屋邨熄燈','Lights Out'),200,52,18,'#ffdb66');
      T(clock.toFixed(1)+'s',365,52,18,clock<5?'#ff9a92':cream,'right');
      B(13,571,374,56,13,ink);B(16,573,368,50,10,'#fef1cc');
      T(rest?tr('晚安，下一座！','Good night!'):tr('撳一格，連上下左右一齊轉','Tap to flip a cross of lights'),148,590,16,teal);
      T(tr('全部熄燈就過關','Turn every light off'),148,611,14,ink);
      B(283,579,94,38,8,teal,ink,2);T(tr('提示','Hint'),330,599,18,'#fff9d7');
    }
  };
});
