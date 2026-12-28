'use strict';
// A vertical street of neon signs. A match beneath the falling sign takes priority.
Play(P=>{
 const {g,box,text,dot,T,clamp,pick}=P, ink='#130e29',cream='#fff3cc',yellow='#ffda58';
 const word=['茶','冰','麵','酒','樓','金','港','旺','發','星','龍','王'];
 const colors=['#ff6785','#64e5ff','#ffc954','#a692ff','#4ef7b2','#ff964f','#e99bff'];
 const X=i=>54+73*i,Y=n=>515-65*n;
 let columns,now,next,time,done,fall,mark,burst,combo,clock;
 const choose=()=>pick([1,1,2,2,3]);
 function reset(){
   columns=[[3,1],[2],[1,3,2],[1],[2,1]];now=1;next=2;mark=2;time=21;done=false;clock=burst=combo=0;fall=null;
 }
 function tile(x,y,n,s=1){
   const c=colors[(n-1)%colors.length];
   g.save();g.translate(x,y);g.scale(s,s);
   box(-32,-27,64,61,10,'#07061a');
   box(-31,-29,62,58,9,'#271740',c,2);
   box(-26,-24,52,48,6,c+'25',c,1);
   if(!P.calm){g.shadowColor=c;g.shadowBlur=8}
   text(word[(n-1)%word.length],-3,0,32,c);
   g.shadowBlur=0;dot(23,-20,11,c);text(n,23,-20,12,ink);g.restore();
 }
 function finish(){done=true;P.over()}
 function land(col){
   const a=columns[col];let level=now;combo=0;
   for(;;){
     let row=a.length;
     const under=row>0&&a[row-1]===level;
     const other=[col-1,col+1].find(k=>columns[k]?.[row]===level);
     if(!under&&other==null)break;
     if(under)a.pop();else columns[other].splice(row,1);
     combo++;level++;P.burst(X(col),Y(a.length),[cream,colors[(level-1)%7]],7,120);
   }
   if(combo){
     const n=combo*(combo+1);
     P.add(n);time+=Math.min(1.4,combo*.35);P.good(combo);
     P.note((combo>1?combo+'×  ':'')+'+'+n,X(col),Y(a.length)-35,yellow,22);
   }else P.tone(260,.06);
   a.push(level);burst=.19;now=next;next=choose();
   if(columns.every(q=>q.length>=6))finish();
 }
 function drop(i){
   if(done||fall||time<=0)return;
   if(columns[i].length>=6){P.note(T('滿','FULL'),X(i),179,'#ff8a8a',18);P.bad();return}
   mark=i;fall={i,t:0,y:Y(columns[i].length)};
 }
 function tap(x){drop(clamp(Math.floor((x-17)/73),0,4))}
 function key(k,repeat){if(!repeat&&/^[1-5]$/.test(k))drop(Number(k)-1)}
 function update(dt){
   if(done)return;
   time-=dt;clock+=dt;burst-=dt;
   if(fall){fall.t+=dt;if(fall.t>=.24){land(fall.i);fall=null}}
   if(!done&&time<=0&&!fall)finish();
 }
 function draw(){
   const bg=g.createLinearGradient(0,0,0,705);bg.addColorStop(0,'#132550');bg.addColorStop(.6,'#68254e');bg.addColorStop(1,'#16253c');
   box(0,-100,400,840,0,bg);
   for(let i=0;i<11;i++){
     let h=90+((i*59)%177);
     box(39*i-7,306-h,43,h+270,0,i%2?'#161339':'#221c3e');
     for(let j=0;j<9;j++)box(39*i,313-h+j*19,22,7,0,j%4?'#69445c':'#ffc779');
   }
   for(let j=0;j<3;j++){
     box(0,575+j*21,400,7,1,'#a34f72');
     for(let i=0;i<6;i++)box(i*72,578+j*21,42,3,1,'#f99782');
   }
   box(14,12,372,98,15,ink,'#7950a3',2);
   text(T('倒數','TIME'),61,38,15,'#bfb2da');
   text(Math.ceil(Math.max(0,time))+'s',61,73,31,time<4?'#fc6c77':yellow);
   text(T('落呢塊','DROP'),150,59,16,cream);tile(214,59,now,1.02);
   text(T('下塊','NEXT'),310,33,13,'#d6c9eb');tile(311,72,next,.64);
   box(12,121,376,442,16,'#100c29e8','#7a609c');
   for(let i=0;i<5;i++){
     const x=X(i),a=columns[i],hint=a[a.length-1]===now&&a.length<6&&!fall;
     box(x-34,132,68,417,9,hint?'#47314d':'#241b43',hint?yellow:'#493861',1.5);
     text(hint?'▼':String(i+1),x,150+Math.sin(clock*6)*(hint?3:0),16,hint?yellow:'#bfb6d9');
     for(let j=0;j<6;j++){
       const y=Y(j);if(j<a.length)tile(x,y,a[j],i===mark&&burst>0&&j===a.length-1?1+.07*Math.sin(burst*16):1);
       else{box(x-21,y-19,42,38,6,'#302952');dot(x,y,3,'#5b4b74')}
     }
   }
   if(fall)tile(X(fall.i),130+(fall.y-130)*(fall.t/.24)**2,now);
   box(19,578,362,48,12,ink,'#f889b5',2);
   text(T('撳一行落牌，撞到同款就升級','Tap a column. Match signs to upgrade.'),200,602,T(18,15),cream);
 }
 return {reset,draw,update,tap,key};
});
