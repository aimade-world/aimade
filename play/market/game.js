window.Games.market=function(canvas,api){
 const c=canvas.getContext('2d'),ink='#392529',milk='#fff2ca',red='#db4226',jade='#076351',gold='#ffca42',accent=['#128575','#df472e','#246ba5','#885aa4'][api.skin&3];
 c.setTransform(2,0,0,2,0,0);c.lineJoin=c.lineCap='round';
 let seed=api.seed>>>0,raf=0,done=false,mode='start',s={points:0,paid:20,price:13,put:0,life:40,last:-3,act:'',coin:-1,id:1,miss:0},history=[],t0=0,t=0,resolve;
 function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>6)%n}
 function b(x,y,w,h,r,f,s=ink,l=2.5){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke()}}
 function d(x,y,w,h,f,s=ink,l=2){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke()}}
 function line(arr,f=ink,l=2.6,fill=''){c.beginPath();for(const p of arr)c.lineTo(...p);if(fill){c.closePath();c.fillStyle=fill;c.fill()}c.strokeStyle=f;c.lineWidth=l;c.stroke()}
 function tx(a,x,y,r,col=ink,w=900){c.font=w+' '+r+'px "Noto Sans HK","PingFang HK","Microsoft JhengHei",sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle=col;c.fillText(a,x,y)}
 function fruit(x,y,k){
   c.save();c.translate(x,y);c.rotate(Math.sin(x+y)*.15);const a=['#fa623c','#ffb22d','#85bb3f'][k];d(0,0,15,14,a,ink,1.6);
   d(-6,-5,4,2.3,'#fff4c488',null);line([[0,-9],[3,-16]],ink,2);d(-2,-13,5,2.8,'#2e8851',ink,1.2);
   if(k===1)for(let i=0;i<4;i++)d(i*3-5,6+i%2*2,.8,.8,'#b4600d',null);c.restore()
 }
 function cat(tm,happy){
   c.save();c.translate(200,188+Math.sin(4*tm)*2-(happy?6:0));
   const col=['#ffb441','#f99970','#87c0d5','#bea7eb'][api.skin&3];
   for(let i of [-1,1]){
    const p=i*44;
    line([[p,-4],[p,-60],[p-i*34,-23]],ink,3,col);line([[p-i*5,-20],[p-i*6,-47],[p-i*20,-30]],'#c56246',1.5,'#ff9286')
   }
   d(0,-2,53,40,col,ink,3);d(0,9,39,24,milk,null);
   for(let i=-1;i<=1;i++)line([[i*11,-36],[i*10,-29+(i===0?5:0)]],'#af5f2a',4);
   for(let i of [-1,1]){
    const x=i*21;
    if(happy||tm%3<.12)line([[x-5,-5],[x,-10],[x+5,-5]],ink,3.5);
    else{d(x,-6,4.5,6.8,ink,null);d(x-1,-9,1.6,1.6,'white',null)}
    d(i*31,5,8,4,'#ff8370',null);
    line([[0,6],[i*5,11],[i*11,8]],ink,2.4);
    for(let j=0;j<2;j++)line([[38*i,7*j],[57*i,12*j-3]],ink,1.6);
   }
   d(0,1,4.2,3,ink,null);
   b(-33,26,66,41,12,accent);d(0,33,8,8,gold);d(0,34,2,2,ink,null);
   for(let i of [-1,1]){d(i*31,48,13,10,milk);line([[i*31,50],[i*31,57]])}
   c.restore()
 }
 function paint(a,tm,first=false){
   c.fillStyle='#a8dab8';c.fillRect(0,0,400,600);
   for(let j=0;j<5;j++)for(let i=0;i<9;i++)b(i*48,j*46+58,47,45,1,'#92c7ab','#629b83',1);
   for(let i=-1;i<11;i++)b(i*40,0,40,97,16,i%2?milk:red,ink,1.4);
   b(12,10,376,62,13,ink);b(20,18,89,46,9,gold,null);tx(a.points+' 單',64,39,23);
   tx('街市找續王',199,40,25,milk);tx(a.life.toFixed(1)+'s',340,40,23,a.life<8?'#ff9071':gold);
   for(let x of [31,370]){
    line([[x,93],[x,118]],ink,3);d(x,140,23,26,red);b(x-18,115,36,14,6,red);
    d(x,154,17,8,gold,ink,2);d(x,154,9,6,'#ffefb0',null)
   }
   const age=tm-a.last,ok=a.act==='ok'&&age<.66,wrong=a.act==='no'&&age<.63;
   for(let side of [0,1]){
    let start=side?251:1;for(let i=0;i<5;i++)for(let j=1;j>=0;j--)fruit(start+i*28+14,216-22*j+Math.cos(i*1.7)*2,(i+side+j)%3);
    b(start-3,222,150,29,3,'#be642e');b(start,228,142,6,1,'#efae5c',null);
   }
   cat(tm,ok);
   b(-4,244,408,364,2,'#d3834d');for(let y=265;y<607;y+=48)b(0,y,400,2,0,'#9e5835',null);
   for(let side of [0,1]){
     const x=side?204:14;b(x,255,181,99,12,milk);
     tx(side?'客人畀':'貨品價錢',x+90,278,17);tx('$'+(side?a.paid:a.price),x+90,318,41,side?jade:red);
   }
   b(14,367,371,55,12,wrong?red:ok?jade:ink);
   const stat=ok?'啱數！ ＋1 單':wrong?'找多咗！ 扣 2 秒':'已找　$'+a.put;
   tx(stat,200,393,25,ok||wrong?'white':gold);
   for(let i=0;i<4;i++){
    const v=[1,2,5,10][i],x=62+i*92,y=478+(a.coin===i&&age<.13?5:0);
    d(x,484,39,38,ink);d(x,y,39,38,i===3?gold:'#e0e5e2',ink,3);
    d(x,y,32,31,i===3?'#ffed9c':'#f8faf5',i===3?'#ac7525':'#9d9997',2);
    for(let j=0;j<20;j++){
     const u=Math.PI*j/10;
     d(x+35*Math.cos(u),y+34*Math.sin(u),1,1,'#917042',null)
    }
    tx('$'+v,x,y-2,i===3?24:29)
   }
   b(15,534,370,50,9,milk);tx('撳銀仔找續　·　啱數自動過關',200,557,18);
   if(first){
     b(16,342,368,239,16,ink);b(16,336,368,239,16,milk);
     tx('廿蚊買十三蚊嘢',200,371,27,jade);
     tx('要找幾多？',200,405,28,red);
     tx('撳銀仔湊夠 $7，就做完第一單。',200,446,17);
     tx('限時 40 秒，找多咗扣 2 秒。',200,474,16);
     b(40,505,320,54,12,accent);tx('開檔喇！',200,530,25,'#fff9df')
   }
   if(mode==='replay'){b(134,85,132,33,12,ink);tx('精彩重播',200,100,17,gold)}
 }

 function stamp(){history.push({...s,ts:t});if(history.length>700)history.shift()}
 function round(){s.id++;s.put=0;s.paid=[10,20,50,100][rand(Math.min(4,2+Math.floor(s.points/3)))];s.price=s.paid-1-rand(Math.min(s.paid-1,10+3*s.points))}
 function down(e){
  if(e.button>0||done)return;e.preventDefault();
  const h=performance.now()/1000;
  if(mode==='start'){mode='play';t0=h;t=0;api.sfx('pop');stamp();return}
  if(mode!=='play')return;
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*400,y=(e.clientY-r.top)/r.height*600;
  if(y<427||y>527||x<16||x>=384)return;
  t=h-t0;if(t+2*s.miss>=40||((s.act==='ok'||s.act==='no')&&t-s.last<.26))return;
  let j=Math.floor((x-16)/92);s.put+=[1,2,5,10][j];s.coin=j;s.last=t;s.act='tap';
  if(s.put===s.paid-s.price){s.points++;s.act='ok';api.sfx('win');round()}
  else if(s.put>s.paid-s.price){s.miss++;s.put=0;s.act='no';api.sfx('hit')}
  else api.sfx('step');
  stamp()
 }
 let end=0,from=0;
 function replay(){return new Promise(fn=>{if(done){fn();return}resolve=fn;mode='replay';from=performance.now()/1000;raf=requestAnimationFrame(frame)})}
 function frame(ms){
   if(done)return;let a=s;
   if(mode==='play'){
    t=Math.max(0,ms/1000-t0);s.life=Math.max(0,40-t-s.miss*2);
    if(s.life<=0){end=t;paint(s,t);mode='done';api.sfx('lose');api.finish(s.points,'40 秒做咗 '+s.points+' 單，找錯 '+s.miss+' 次。',replay);return}
   }else if(mode==='replay'){
     t=Math.max(0,end-5.6)+Math.max(0,ms/1000-from);
     const state=history.findLast(k=>k.ts<=t)||history[0];
     a={...state,life:Math.max(0,40-t-state.miss*2)};
     if(t>=end){paint(s,t);mode='done';resolve?.();resolve=null;return}
   }else t=ms/1000;
   paint(a,t,mode==='start');raf=requestAnimationFrame(frame)
 }
 canvas.addEventListener('pointerdown',down);raf=requestAnimationFrame(frame);
 return {destroy(){done=true;cancelAnimationFrame(raf);canvas.removeEventListener('pointerdown',down);resolve?.()}};
};
