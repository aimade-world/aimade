'use strict';
Play(P=>{
  const {g,box,dot,text,rand,T}=P;
  const ink='#48291f',paper='#fff5cf',gold='#ffd449',jade='#006b5a',red='#c33a2b';
  const x=i=>54+i%5*73,y=i=>170+Math.floor(i/5)*73;
  let time,board,trail,hold,tip,wait,fall,hint,idle,cursor,streak,pops,done,dragByKey;
  const pick=()=>Math.floor(rand(0,5));
  const neighbour=(a,b)=>Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5))===1;
  function pair(){
    for(let i=0;i<25;i++)for(let j of [i+1,i+5])
      if(j<25&&neighbour(i,j)&&board[i]===board[j])return [i,j];
    return null
  }
  function ready(){
    if(!pair()){
      const i=5*Math.floor(rand(0,5))+Math.floor(rand(0,4));
      board[i+1]=board[i]
    }
    hint=pair();idle=0
  }
  function at(a,b){
    const col=Math.round((a-54)/73),row=Math.round((b-170)/73);
    if(col<0||col>4||row<0||row>4)return -1;
    const i=row*5+col;return Math.hypot(a-x(i),b-y(i))<=35?i:-1
  }
  function extend(i){
    if(i<0||!trail.length||!neighbour(i,trail.at(-1)))return;
    if(i===trail.at(-2)){trail.pop();P.tone(280,.06);return}
    if(board[i]!==board[trail[0]]||trail.includes(i))return;
    trail.push(i);P.tone(360+Math.min(12,trail.length)*38,.075,'triangle',.1)
  }
  function start(i,key=false){
    if(wait>0||done||i<0)return;
    hold=true;dragByKey=key;tip=[x(i),y(i)];trail=[i];idle=0;
    if(!key)cursor=-1;
    P.tone(326,.07)
  }
  function move(a,b){
    if(!hold||dragByKey||done)return;
    // Fill in skipped samples from quick swipes, preserving the path order.
    const [u,v]=tip,n=Math.min(52,Math.max(1,Math.ceil(Math.hypot(a-u,b-v)/15)));
    for(let k=1;k<=n;k++)extend(at(u+(a-u)*k/n,v+(b-v)*k/n));
    tip=[a,b]
  }
  function collect(){
    if(done||!hold)return;
    hold=dragByKey=false;
    const n=trail.length;
    if(n<2){trail=[];return}
    const bonus=n>=4,extra=n>=5;
    const points=n+(bonus?3:0);
    streak=bonus?streak+1:0;
    time+=extra?.8:0;
    P.add(points);P.good(n);
    const last=trail.at(-1);
    P.note('+'+points+(extra?'   +0.8s':''),P.clamp(x(last),85,315),y(last)-22,'#fff6a6',24);
    for(const i of trail){
      pops.push({i,age:0,type:board[i]});
      P.burst(x(i),y(i),['#fff6b1','#ffce4f','#ff9667'],4,98)
    }
    // Gravity acts independently on each column. An offset retains every old position.
    const next=Array(25),drop=Array(25).fill(0);
    for(let col=0;col<5;col++){
      let out=20+col;
      for(let i=20+col;i>=0;i-=5){
        if(trail.includes(i))continue;
        next[out]=board[i];drop[out]=(out-i)/5;out-=5
      }
      const count=Math.floor(out/5)+1;
      for(let i=out;i>=0;i-=5){next[i]=pick();drop[i]=count}
    }
    board=next;fall=drop;wait=.34;trail=[];ready()
  }
  function path(p,f,b=ink,z=2){
    g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
    if(f){g.closePath();g.fillStyle=f;g.fill()}
    if(b){g.strokeStyle=b;g.lineWidth=z;g.stroke()}
  }
  const line=(p,b=ink,z=2)=>path(p,null,b,z);
  function oval(a,b,u,v,f,s=ink,z=2,rot=0){
    g.beginPath();g.ellipse(a,b,u,v,rot,0,6.2832);
    if(f){g.fillStyle=f;g.fill()}if(s){g.lineWidth=z;g.strokeStyle=s;g.stroke()}
  }
  function grad(a,b,...colors){
    const d=g.createLinearGradient(0,a,0,b);colors.forEach((col,i)=>d.addColorStop(i/(colors.length-1),col));return d
  }
  function face(lift,cheer){
    for(let s of [-1,1]){
      const a=s*7;
      if(cheer)line([a-2,lift,a,lift-2,a+2,lift],ink,2);
      else{oval(a,lift,1.9,2.6,'#341a21',null);dot(a+.5,lift-.9,.68,'white')}
      oval(s*12,lift+3,3,1.7,'#fd9266',null)
    }
    g.beginPath();g.arc(0,lift+2,3,.17,2.97);g.strokeStyle=ink;g.lineWidth=1.7;g.stroke()
  }
  function snack(i,a,b,size,cheer){
    g.save();g.translate(a,b);g.scale(size,size);
    oval(0,16,25,7,'#4c1e173f',null);
    if(i===0){
      // Pleated char siu bun.
      oval(0,2,25,20,grad(-17,20,'#ffffff','#ffefd3','#ecb978'),ink,2.4);
      for(let j=-2;j<=2;j++)line([j*3,-17,j*7,-13,j*8,-8],'#d5a36d',1.9);
      oval(0,-16,8,4,'#f7d191','#b77940',1.5);
      path([-5,-16,0,-20,5,-16,3,-14,-4,-14],'#b84729',null);
      line([-13,-10,-18,-6],'white',3);face(4,cheer)
    }else if(i===1){
      // Golden siu mai with a red roe crown.
      path([-22,-11,22,-11,19,15,11,20,-13,20,-20,14],grad(-8,17,'#ffd842','#ffb72c','#ee8e20'),ink,2.2);
      for(let j of [-15,-8,9,16])line([j,-2,j+1,16],'#e58920',1.5);
      oval(0,-10,23,12,gold,ink,2.2);oval(0,-11,18,8,'#f9a359','#ad591a',1.4);
      for(let j=0;j<7;j++)oval(j*5-15,-9+j%2*5,3.7,3,j%2?'#ffd554':'#ffcc80',null);
      for(let [u,v] of [[-4,-15],[4,-14],[0,-18]]){oval(u,v,4,4,'#f35d1b','#ab3d18',1.4);dot(u-1,v-1,1.1,paper)}
      oval(12,-14,4,3,'#75b645','#537339',1.2);face(7,cheer)
    }else if(i===2){
      // Pink longevity peach buns with folded green leaves.
      for(let d of [-1,1])oval(d*15,14,15,7,'#89b947',ink,1.8,-d*.48);
      g.beginPath();g.moveTo(-2,-24);g.bezierCurveTo(-9,-13,-24,-12,-22,5);
      g.bezierCurveTo(-21,26,20,26,22,7);g.bezierCurveTo(25,-11,6,-15,-2,-24);
      g.fillStyle=grad(-23,20,'#f74770','#ff99ad','#ffd7ab');g.fill();
      g.strokeStyle=ink;g.lineWidth=2.4;g.stroke();
      line([-2,-21,2,-12,1,-5],'#d44660',1.8);oval(-11,-6,5,2.4,'#ffded1',null,0,-.69);
      face(4,cheer)
    }else if(i===3){
      // Lotus leaf sticky rice parcel.
      box(-21,-18,42,37,8,grad(-18,19,'#b2da6f','#70b663','#42946a'),ink,2.5);
      path([-20,-14,-4,-2,-20,12],'#75a64a','#407342',1.2);
      path([20,-14,4,-2,20,12],'#81be70','#407342',1.2);
      for(let j of [-1,1])line([j*14,-16,j*14,16],'#f3d878',2);
      line([-20,-8,20,-8],'#f5e49b',2);
      for(let s of [-1,1])oval(s*4,-12,6,3.2,'#79ad54','#f8d679',1.9,-s*.55);
      face(5,cheer)
    }else{
      // Honey-glazed egg tart, fluted pastry shell.
      oval(0,5,25,16,'#b45623',ink,2.4);
      for(let j=-3;j<=3;j++)oval(j*6,13-j*j*.55,4.7,6,'#eb9327','#973f17',1.5);
      oval(0,-2,26,17,'#f6ac45',ink,2.2);
      oval(0,-2,21,13,'#ffdf48','#9d5518',1.5);
      oval(-8,-9,7,2,'#fff7b4',null);dot(3,-10,1.7,'#fff6ae');face(-2,cheer)
    }
    g.restore()
  }
  function room(){
    box(-20,-110,440,860,0,'#125445');
    for(let a=-1;a<8;a++)for(let b=-2;b<14;b++)box(a*59+1,b*59+1,56,56,5,(a+b)%2?'#176858':'#156354');
    box(13,126,374,385,35,'#512818',ink,3);
    box(13,114,374,386,35,'#cd722f',ink,3);
    box(16,116,368,375,31,'#f8c978','#80401e',2);
    box(23,124,354,361,23,'#ad572c','#72351f',2);
    for(let j=0;j<5;j++){
      for(let u=0;u<5;u++){
        const a=54+73*u,b=170+j*73;
        oval(a,b+4,34,35,'#7c3e25',null);
        oval(a,b,34,34,'#f9cb7d','#733d26',2);
        oval(a,b,29,29,'#edb96a','#bb7136',1.4);
        for(let v=-2;v<=2;v++){
          const z=Math.sqrt(27*27-81*v*v);
          line([a-z,b+v*9,a+z,b+v*9],'#d4964d',1.3);
        }
        for(let n=0;n<4;n++){
          const t=n*1.5708+.7;
          oval(a+Math.cos(t)*31,b+Math.sin(t)*31,2.5,1.7,'#966339',null,1,t)
        }
      }
    }
    for(let side of [-1,1]){
      const a=200+side*158;
      line([a,42,a,65],ink,2);
      oval(a,80,18,22,red,ink,2.3);
      oval(a,80,10,22,'#f25c29',gold,1.1);
      box(a-9,56,18,6,2,gold,ink,1.4);box(a-9,99,18,6,2,gold,ink,1.4);
      line([a,105,a,112],gold,3)
    }
  }
  function draw(g,t){
    g.save();g.lineJoin=g.lineCap='round';room();
    box(16,7,368,37,12,'#152f2f',ink,1.8);
    text(time.toFixed(1)+'s',61,25,18,time<4?'#ff997b':paper);
    box(106,20,258,11,5,'#031c19');box(106,20,258*Math.min(1,time/18),11,5,time<4?'#ff603d':gold);
    box(73,56,254,47,10,red,ink,2.5);
    box(77,60,246,39,7,null,'#fecd62',1.6);
    text(T('點 心 拉 拉 鏈','DIM SUM LINK'),200,79,23,paper);
    const linked=new Set(trail);
    for(let i of trail)oval(x(i),y(i),33,33,'#fffbc8','#ffdb3b',3.4);
    for(let i=1;i<trail.length;i++){
      const u=trail[i-1],v=trail[i];
      const p=[x(u),y(u),x(v),y(v)];
      line(p,ink,17);line(p,gold,12);line(p,paper,3)
    }
    if(hold&&!dragByKey){
      const i=trail.at(-1);
      line([x(i),y(i),P.clamp(tip[0],18,382),P.clamp(tip[1],121,490)],'#fffec8a8',8)
    }
    g.save();g.beginPath();g.rect(17,127,366,364);g.clip();
    for(let i=0;i<25;i++){
      const k=linked.has(i),bright=idle>2.2&&!hold&&hint.includes(i);
      const wobble=P.calm?0:Math.sin(t*5+i*.8);
      const d=fall[i]*73*Math.pow(wait/.34,2);
      if(bright||cursor===i)oval(x(i),y(i),31+wobble,31+wobble,null,cursor===i?'white':'#fff5a5',4);
      snack(board[i],x(i),y(i)-d+wobble*(k?2:.7),k?1.12:1,k)
    }
    g.restore();
    for(let p of pops){
      g.save();g.globalAlpha=1-p.age/.28;
      snack(p.type,x(p.i),y(p.i)-p.age*140,1.08-p.age*2,true);g.restore()
    }
    box(18,524,364,95,18,'#652b1d',ink,2.6);
    box(18,519,364,94,18,paper,ink,2.6);
    text(hold?T('連到 ','Linked ')+trail.length+(trail.length>=4?'   +3!':''):T('拖住相同點心，放手上菜！','Link matching treats, then let go!'),200,544,P.en?18:21,jade);
    box(32,562,336,38,11,jade,ink,1.7);
    text(T('4 件加 3 分　·　5 件再加 0.8 秒','4+ earns 3 extra pts   ·   5+ adds 0.8s'),200,581,P.en?15:16,paper);
    g.restore()
  }
  return {
    reset(){
      time=18;done=hold=dragByKey=false;streak=wait=idle=0;cursor=-1;tip=null;
      board=Array.from({length:25},pick);
      // A guaranteed first link right in the middle makes the gesture discoverable.
      board[11]=board[12]=board[13]=0;
      board[0]=1;board[2]=2;board[4]=3;board[21]=4;
      fall=Array(25).fill(0);pops=[];trail=[];ready();hint=[11,12,13];idle=2.5
    },
    tap(a,b){start(at(a,b))},move,release:collect,
    key(k,repeat){
      if(repeat||done)return;
      if(k===' '||k==='Enter'){if(hold)collect();else start(cursor<0?12:cursor,true);return}
      const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}[k];if(!d)return;
      if(cursor<0)cursor=12;
      const next=cursor+d;
      if(next<0||next>24||!neighbour(cursor,next))return;
      if(hold){extend(next);cursor=trail.at(-1)}else cursor=next
    },
    update(dt){
      if(done)return;
      time=Math.max(0,time-dt);wait=Math.max(0,wait-dt);idle+=dt;
      for(let p of pops)p.age+=dt;
      pops=pops.filter(p=>p.age<.28);
      if(!time){done=true;hold=false;trail=[];P.over()}
    },
    draw,peek:()=>({board,trail,wait,time,hint,streak,done})
  }
});
