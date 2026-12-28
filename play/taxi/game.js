'use strict';
Play(P=>{
  const {g:c,box:B,dot:D,text:T,T:tr,clamp}=P;
  const ink='#1c2536',gold='#ffda55',cream='#fff1cc',jade='#19766b';
  const unit=58,left=21,top=143;
  const palette=['#ef4938','#46b4e0','#f9a447','#7ec565','#bc94ee','#f76b97','#f0d059','#47cfb8','#83a0f7','#f5d6a8'];
  // [column, row, length, vertical]. Each map starts with the red cab.
  const plans=[
    [[0,2,2,0],[3,1,2,1],[0,0,2,0],[4,0,2,0],[0,3,2,1],[2,4,3,0],[5,3,3,1],[1,5,2,0]],
    [[0,2,2,0],[2,1,2,1],[4,2,2,1],[0,0,2,0],[3,0,3,0],[1,3,2,1],[2,5,3,0],[5,3,2,1]],
    [[0,2,2,0],[3,1,2,1],[1,0,3,0],[2,3,2,0],[5,1,3,1],[0,3,2,1],[1,5,3,0],[4,3,2,1]],
    [[0,2,2,0],[3,1,2,1],[1,0,3,0],[2,3,2,0],[5,1,3,1],[0,3,2,1],[1,5,2,0],[3,4,2,1],[4,4,2,0],[4,0,2,0]],
    [[0,2,2,0],[2,1,2,1],[1,0,3,0],[2,3,2,0],[4,1,3,1],[4,4,2,0],[5,0,2,1],[1,4,2,1],[3,5,3,0],[0,4,2,1]]
  ];
  let cars,round,exitRow,secs,selected,drag,won,moves,blocked,layout;
  function restore(){
    cars=layout.map(([x,y,n,v],i)=>({x,y,n,v,i,offset:0,blink:0}));
    selected=round===0?1:0;drag=null;moves=0;blocked=0;
  }
  function load(){
    const pattern=round<plans.length?round:2+(round-2)%3;
    const mirror=round>=plans.length&&Math.floor((round-2)/3)%2;
    layout=plans[pattern].map(([x,y,n,v])=>[x,mirror?6-y-(v?n:1):y,n,v]);
    exitRow=layout[0][1];restore();
  }
  function contains(q,x,y){
    return x>=q.x&&y>=q.y&&x<q.x+(q.v?1:q.n)&&y<q.y+(q.v?q.n:1);
  }
  function bounds(q){
    const p=q.v?q.y:q.x;
    const vacant=k=>!cars.some(b=>b!==q&&contains(b,q.v?q.x:k,q.v?k:q.y));
    let a=p,b=p+q.n-1;
    while(a>0&&vacant(a-1))a--;
    while(b<5&&vacant(b+1))b++;
    return [a-p,b+1-q.n-p];
  }
  function finish(q,shift){
    if(!q||won||secs<=0)return;
    const [a,b]=bounds(q),n=clamp(Math.round(shift),a,b);
    if(n===0){
      if(Math.abs(shift)>.38){q.blink=.3;blocked=.65;P.tone(152,.09,'triangle',.11,94)}
      return;
    }
    q[q.v?'y':'x']+=n;q.offset-=n*unit;moves++;blocked=0;
    P.tone(243+Math.abs(n)*40,.086,'triangle',.15,453);
    if(q.i===0&&q.x===4){
      P.add(1);won=.65;P.good(6);drag=null;
      P.burst(366,top+(exitRow+.5)*unit,[gold,'#68f1b5','#ffb5a2','#fff8ce'],21,130);
      P.note(tr('出車！ +1','On the road! +1'),204,top+(exitRow+.5)*unit,'#ffe582',24);
    }
  }
  function line(x,y,u,v,f,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=w;c.stroke();
  }
  function triangle(x,y,k,f){
    c.beginPath();c.moveTo(x+k*6,y);c.lineTo(x-k*4,y-6);c.lineTo(x-k*4,y+6);c.closePath();c.fillStyle=f;c.fill();
  }
  function cone(x,y){
    B(x-13,y+8,26,7,3,ink);B(x-12,y+8,24,4,1,'#ff9149');
    c.beginPath();c.moveTo(x-8,y+8);c.lineTo(x-2,y-11);c.lineTo(x+2,y-11);c.lineTo(x+8,y+8);
    c.closePath();c.fillStyle='#fb6336';c.fill();c.strokeStyle=ink;c.lineWidth=1.6;c.stroke();
    line(x-4,y+1,x+4,y+1,cream,4);
  }
  function lot(t){
    c.fillStyle='#214c4d';c.fillRect(-25,-130,450,910);
    for(let j=-2;j<16;j++){
      line(0,j*48,400,j*48,'#377061',2);
      for(let k=0;k<5;k++)line(k*104+j%2*52,j*48,k*104+j%2*52,(j+1)*48,'#377061',2);
    }
    B(7,120,376,399,13,'#233239',ink,3);
    B(8,119,374,393,13,'#839795',ink,2.7);
    B(17,137,356,360,7,'#414e59',ink,2.6);
    for(let x=0;x<6;x++)for(let y=0;y<6;y++){
      const a=left+x*unit,b=top+y*unit;
      if(y===exitRow)B(a,b,unit,unit,0,'#f5c65026');
      else if((x+y)%2===0)B(a,b,unit,unit,0,'#ffffff07');
      line(a+4,b,a+11,b,'#adb4ad',1.7);line(a,b+4,a,b+11,'#adb4ad',1.7);
      line(a+unit-4,b+unit,a+unit-11,b+unit,'#909c9f',1.4);
    }
    for(let i=0;i<16;i++){
      const x=20+i*22;
      line(x,129,x+9,125,ink,5);line(x,505,x+9,501,ink,5);
      line(x+8,130,x+16,126,gold,4);line(x+8,506,x+16,502,gold,4);
    }
    const y=top+(exitRow+.5)*unit;
    B(369,y-28,59,56,0,'#337961');
    line(371,y-28,414,y-28,gold,4);line(371,y+28,414,y+28,gold,4);
    for(let j=0;j<2;j++)triangle(376+13*j+Math.sin(t*5)*2,y,1,cream);
    if(bounds(cars[0])[1]+cars[0].x===4){
      for(let j=cars[0].x+2;j<6;j++)triangle(left+j*unit+29+3*Math.sin(t*6),y,1,'#ffc338');
    }
    B(10,63,380,46,13,ink);B(14,65,372,38,9,'#fff1c9');
    B(20,69,60,30,6,'#105ca5',ink,1.5);T('P',50,85,23,'white');
    T(tr('的士出閘','TAXI EXIT'),194,85,21,ink);
    B(301,69,74,30,6,jade,ink,1.4);T(tr('出口 →','OUT →'),338,85,15,'white');
  }
  function car(q,t){
    const size=unit*q.n-7,half=size/2,front=q.i===0,truck=q.n===3;
    const slide=drag&&drag.id===q.i?drag.delta*unit:q.offset;
    const dx=left+(q.x+(q.v?.5:q.n*.5))*unit+(q.v?0:slide)+(front&&won?(1-won/.65)*194:0);
    const dy=top+(q.y+(q.v?q.n*.5:.5))*unit+(q.v?slide:0);
    const colour=palette[q.i];
    c.save();c.translate(dx,dy);if(q.v)c.rotate(Math.PI/2);
    if(q.blink&&!P.calm)c.translate(Math.sin(q.blink*61)*3,0);
    B(-half+2,-18,size,48,11,'#0e1825a9');
    if(q.i===selected&&!won)B(-half-1,-26,size+2,52,12,null,q.blink?'#ff7346':'#ffee76',3.7);
    for(const k of [-1,1])for(const j of [-1,1])B(k*(half-18)-9,j*22-4,18,8,2,'#141d2a');
    B(-half,-23,size,46,10,colour,ink,2.6);
    line(-half+9,-19,half-10,-19,'#ffffff80',2.2);
    line(-half+8,19,half-8,19,'#32172842',2.5);
    for(const k of [-1,1]){
      B(half-6,k*12-4,5,9,2,'#fff7b1',ink,1.2);
      B(-half+1,k*12-4,5,9,2,'#e02c25',ink,1.2);
    }
    if(truck){
      B(-half+4,-20,size-52,40,4,'#d4e8df',ink,2);
      for(let j=-half+14;j<half-50;j+=10)line(j,-15,j,15,'#a0b8b5',4);
      B(half-29,-18,16,36,5,'#21435c',ink,1.7);
      line(half-25,6,half-17,-5,'#8ad4df',3);
    }else{
      B(-half+14,-19,size-34,38,9,'#27465b',ink,2.1);
      B(-half+25,-17,size-57,34,5,front?'#fff7e8':colour,ink,2);
      for(const k of [-1,1]){
        line(half-29,k*11,half-23,k*6,'#8ed0d8',2.7);
        B(half-30,k*22-3,8,6,2,colour,ink,1.5);
      }
      if(front){
        B(-24,-11,43,22,5,'#ffecac',ink,1.7);T('TAXI',-2,1,14,ink);
        triangle(42,0,1,'white');
      }else{
        line(-half+19,-9,-half+19,7,'#87bdca',2);
        B(-13,-11,22,22,6,'#ffffff42');
      }
    }
    if(q.i===selected&&!front&&!drag){
      for(const k of [-1,1])triangle(k*(half-11),0,k,'#fff8e1');
    }
    c.restore();
  }
  return {
    reset(){round=0;secs=22;won=0;load()},
    tap(x,y){
      if(won||secs<=0)return;
      if(x>=292&&x<=382&&y>=548&&y<618){restore();P.tone(370,.12);return}
      const q=cars.find(a=>contains(a,(x-left)/unit,(y-top)/unit));
      if(!q)return;
      selected=q.i;
      drag={id:q.i,from:q.v?y:x,delta:0,raw:0,limits:bounds(q)};
    },
    move(x,y){
      if(!drag||won)return;
      const q=cars[drag.id];
      drag.raw=((q.v?y:x)-drag.from)/unit;
      drag.delta=clamp(drag.raw,...drag.limits);
    },
    release(){
      if(!drag)return;
      const q=cars[drag.id],raw=drag.raw;
      q.offset=drag.delta*unit;drag=null;finish(q,raw);
    },
    key(k,repeat){
      if(repeat||won||drag)return;
      if(k===' '||k==='Enter'){selected=(selected+1)%cars.length;return}
      if(k==='r'||k==='R'){restore();return}
      const q=cars[selected],n=q.v?{ArrowUp:-1,ArrowDown:1}[k]:{ArrowLeft:-1,ArrowRight:1}[k];
      if(n)finish(q,n);
    },
    update(dt){
      secs=Math.max(0,secs-dt);blocked=Math.max(0,blocked-dt);
      for(const a of cars){a.offset*=Math.exp(-18*dt);a.blink=Math.max(0,a.blink-dt)}
      if(won>0&&(won-=dt)<=0){round++;won=0;load()}
      if(secs<=0)P.over();
    },
    draw(g,t){
      c.lineJoin=c.lineCap='round';if(P.calm)t=0;
      lot(t);for(const q of cars)if(q.i!==selected)car(q,t);car(cars[selected],t);
      if(round===0&&!moves&&!drag){
        const x=left+unit*3.5,y=top+unit*.5+3*Math.sin(t*5);
        line(x,y+17,x,y-13,gold,5);line(x,y-13,x-9,y-4,gold,5);line(x,y-13,x+9,y-4,gold,5);
      }
      P.meter(secs/22,secs<=5?'#ff7465':gold,13);
      T(tr('第 '+(round+1)+' 個停車場','CAR PARK '+(round+1)),23,43,18,cream,'left');
      T(secs.toFixed(1)+'s',376,43,20,secs<5?'#ff9c90':gold,'right');
      B(13,533,374,87,14,ink);B(16,531,368,84,12,cream,ink,2.5);
      const free=cars[0].x+bounds(cars[0])[1]===4;
      const hint=won?tr('開錶喇！','Meter on!'):blocked?tr('有車擋住！','Blocked!'):free?tr('紅的向右出閘！','Slide the taxi right!'):
        !round?tr('先將藍車推上去','Slide the blue car up'):tr('沿車身方向拖動','Slide along each lane');
      T(hint,159,557,P.en?18:20,blocked?'#b52b27':jade);
      T(tr('清條路畀紅的，向右出閘','Clear a path to the right exit'),159,589,15,ink);
      B(294,548,80,51,10,jade,ink);T(tr('還原','Reset'),334,575,17,'#fff');
      cone(29,559);cone(273,559);
    }
  };
});
