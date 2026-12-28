'use strict';
// A long exposure needs a steady finger. Water/current speeds are in logical pixels per second.
Play(P=>{
 const {g,box,dot,text,T,clamp,rand}=P, navy='#1a2142',milk='#fff6dc',lime='#bcff69',gold='#ffcc53';
 let t,remain,x,y,elapsed,speed,dir,row,px,py,held,focus,flash,combo,shots,last,ended,keyboard;
 const gradient=(y0,y1,...colors)=>{const f=g.createLinearGradient(0,y0,0,y1);colors.forEach((s,k)=>f.addColorStop(k/(colors.length-1),s));return f};
 const stroke=(v,c,w=2,fill)=>{g.beginPath();v.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));if(fill){g.closePath();g.fillStyle=fill;g.fill()}if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}};
 const poly=(v,c)=>stroke(v,c,0,c);
 function reset(){
   t=elapsed=shots=flash=combo=focus=0;remain=18;held=ended=keyboard=false;px=200;py=354;x=110;y=row=333;dir=1;speed=71;last='';
 }
 function move(a,b){px=clamp(a,12,388);py=clamp(b,50,550)}
 function tap(a,b){if(!ended){keyboard=false;held=true;move(a,b)}}
 function release(){held=false;focus=0}
 function key(k){
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter'].includes(k))return;
   if(!keyboard){keyboard=true;move(x,y)}
 }
 function update(dt){
   if(ended)return;
   if(keyboard){
     const b=P.keys;
     if(held&&!b[' ']&&!b.Enter)release();
     held=!!(b[' ']||b.Enter);
     const dx=Number(!!b.ArrowRight)-Number(!!b.ArrowLeft),dy=Number(!!b.ArrowDown)-Number(!!b.ArrowUp);
     move(px+dx*dt*285,py+dy*dt*285);
   }
   t+=dt;elapsed+=dt;remain-=dt;flash=Math.max(0,flash-dt);
   if(remain<=0){ended=true;P.over();return}
   x+=dir*dt*speed;y=row+Math.sin(t*2.65)*7+Math.sin(t*1.4)*Math.min(26,shots*3);
   if(x<53||x>347){dir*=-1;x=clamp(x,53,347)}
   if(!held||flash>0)return;
   const err=Math.hypot(px-x,py-y);
   if(err>54){focus=0;return}
   focus+=dt;
   if(focus<.38)return;
   const perfect=err<22;combo=perfect?combo+1:0;
   const points=perfect?3+(combo>=3?2:0):1;
   if(perfect)remain+=.6;
   P.add(points);P.good(combo);P.burst(x,y-28,[lime,milk,gold],9,100);
   last=(perfect?T('靚相','SHARP'):T('入鏡','IN FRAME'))+'  +'+points;
   P.note(last,x,y-78,perfect?lime:milk,20);
   flash=.42;shots++;focus=0;elapsed=0;
   row=rand(299,474);speed=Math.min(235,75+shots*8);
   dir=x<200?-1:1;x=dir<0?338:62;
 }
 function sky(){
   const dusk=shots>=5;
   box(0,-110,400,394,0,gradient(-20,282,...(dusk?['#1d2557','#98477d','#ff9572']:['#52b9dc','#ffe2a2','#fa9373'])));
   dot(291,141,67,'#fff4bd33');dot(291,141,52,'#fff7c3');
   for(let i=0;i<8;i++){
     const u=(i*113+4*t)%500-55,v=72+(i*43)%93;
     box(u,v,54,4,2,'#fffff769');box(u+24,v-6,39,3,2,'#fffdee77');
   }
   poly([[0,227],[58,167],[92,205],[163,145],[197,182],[239,175],[314,213],[350,170],[400,211],[400,281],[0,281]],'#797597');
   for(let i=0;i<23;i++){
     const a=i*19-9,h=27+((i*31)%61);
     box(a,266-h,20,h,0,i%2?'#585881':'#444d77');
     for(let j=0;j<h-12;j+=10)box(a+4,271-h+j,12,4,0,(i+j)%3?'#fcbf70':'#aaaec8');
   }
   box(32,127,35,142,1,'#243857');box(37,118,25,9,1,'#243857');box(42,110,15,8,2,'#243857');
   for(let j=0;j<13;j++)box(36,135+j*10,26,4,0,j%3?'#63a6bf':'#ffc24a');
   box(116,161,39,108,0,'#263558');
   poly([[116,161],[155,114],[155,165]],'#263558');
   for(let j=0;j<3;j++){const b=156+j*36;stroke([[116,b],[154,b+36],[116,b+36],[154,b]],'#c7eeea',1.5)}
   stroke([[117,155],[117,119]],navy);stroke([[154,148],[154,88]],navy);
   box(304,178,41,87,1,'#324a70');box(312,160,24,18,2,'#324a70');
   stroke([[324,160],[324,122]],navy,3);
   for(let j=0;j<9;j++)box(309,182+j*9,30,3,1,j%2?'#fec86f':'#74b1bb');
   for(let j=0;j<15;j++){
     const u=245+34*Math.cos(j*.419+t*.06),v=224+34*Math.sin(j*.419+t*.06);
     stroke([[245,224],[u,v]],milk,1);dot(u,v,3,'#fc685a');
   }
   stroke([[223,266],[245,224],[267,266]],milk,4);
   box(0,261,400,13,0,navy);
   box(0,272,400,500,0,gradient(272,604,dusk?'#43789d':'#51c2c7','#214f7c',navy));
   for(let j=0;j<83;j++){
     const u=(j*73+Math.sin(t*1.8+j)*12)%436-18,v=277+j*31%268;
     box(u,v,11+j%26,2+(j%2),1,u>230&&u<320?'#ffd687aa':'#abf7ee5c');
   }
   for(let k=0;k<4;k++){
     const a=(t*18+k*43)%520-30,b=128-Math.sin(k*4)*22;
     stroke([[a-5,b-3],[a,b],[a+6,b-4]],navy,1.5);
   }
 }
 function junk(a,b){
   g.save();g.translate(a,b);g.rotate(.035*Math.sin(t*3));g.scale(dir,1);
   box(-43,32,86,6,3,'#28355266');box(-59,38,37,3,1,milk);box(-72,43,24,3,1,'#fff7dfaa');
   for(const [u,h,w] of [[-29,36,19],[-4,63,31],[23,40,21]]){
     stroke([[u,20],[u,14-h]],navy,3);
     poly([[u,18-h],[u+w*.85,26-h],[u+w,2],[u+2,8]],'#e82f36');
     for(let k=1;k<=4;k++)stroke([[u+1,17-h+(h-10)*k/5],[u+w*.91,24-h+(h-24)*k/5]],'#92213a',1.5);
     poly([[u,12-h],[u-12,15-h],[u,19-h]],'#ffab32');
   }
   box(-38,7,54,11,2,'#6c2837');for(let k=0;k<5;k++)box(-33+k*10,9,6,5,1,gold);
   stroke([[-52,9],[-30,15],[25,14],[54,6],[42,25],[17,31],[-35,30],[-48,21]],navy,2,'#4a2836');
   stroke([[-44,19],[-26,23],[18,22],[43,16]],gold,3);g.restore();
 }
 function draw(){
   g.lineJoin='round';g.lineCap='round';sky();junk(x,y);
   const ax=held||keyboard?px:x,ay=held||keyboard?py:y,locked=held&&Math.hypot(px-x,py-y)<=54;
   const c=flash&&P.calm?gold:locked?lime:milk;
   for(const u of [-1,1])for(const v of [-1,1]){
     let p=ax+u*63,q=ay+v*58;
     const line=[[p-u*16,q],[p,q],[p,q-v*16]];
     stroke(line,navy,6);stroke(line,c,3);
   }
   if(held){dot(px,py,4,c);g.beginPath();g.arc(px,py,32,-1.57,-1.57+Math.PI*2*focus/.38);g.strokeStyle=lime;g.lineWidth=6;g.stroke()}
   if(!P.calm&&flash>.27)box(0,-100,400,850,0,'rgba(255,250,230,'+(flash-.27)*5+')');
   box(14,12,372,44,13,'#131731e8');
   dot(33,34,6,'#ff5859');text(T('維港','HK')+'  •  '+String(shots).padStart(2,'0'),48,34,17,milk,'left');
   text('ISO 400',212,34,13,'#b9c9da');text(Math.max(0,remain).toFixed(1)+'s',368,34,21,remain<4?'#ff9a7c':gold,'right');
   box(0,541,400,210,0,'#101925');box(0,541,400,4,0,'#60717b');
   dot(56,590,32,'#314056');dot(56,590,26,milk);dot(56,590,20,flash?'#fe9a53':'#fa4e46');
   text(keyboard&&!held?T('方向鍵移動，撳實空白鍵','Arrows + hold Space'):held?(locked?T('對焦中…','Focusing…'):T('跟住紅帆船！','Track the red sail!')):T('撳實紅帆船，跟住佢','Hold & follow the red sail'),104,574,18,milk,'left');
   text(T('置中 +3 分  ·  連中 3 張 +5 分','Centre +3   /   Streak of 3  +5'),104,603,14,gold,'left');
   box(106,620,260,4,2,'#3b4753');box(106,620,260*clamp(focus/.38,0,1),4,2,lime);
 }
 return {reset,tap,move,release,key,update,draw};
});
