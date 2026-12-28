window.Games.fish = function(canvas, api){
'use strict';
const board=canvas, ctx=canvas.getContext('2d'), skin=api.skin&3;
const Game = (() => {
  'use strict';
  const W=400,H=560, start={x:200,y:447},goal={x:200,y:81},first={x:200,y:257};
  const R=18, D=31, step=1/240, letters='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  function snap(x,y) {
    return {x:46+11*Math.round((x-46)/11), y:158+11*Math.round((y-158)/11)};
  }
  function legal(list,q){
    const all=[first,...list,q];
    if(!(q.x>=46 && q.x<=354 && q.y>=158 && q.y<=367 &&
      dist(q,goal)>85 && [first,...list].every(p=>dist(p,q)>=67)))return false;
    const connected=new Set(all.filter(p=>p.x<=2*R+D));
    for(const a of connected){
      if(a.x>=W-2*R-D)return false;
      for(const b of all)if(dist(a,b)<=2*(R+D))connected.add(b);
    }
    return true;
  }
  function aim(dx,dy) {
    return {a:(Math.round(Math.atan2(dx,-dy)*360/Math.PI)+720)%720,
      p:Math.min(31,Math.round(Math.hypot(dx,dy)/3.1))};
  }
  function run(list,shot){
    let {x,y}=start,rad=shot.a*Math.PI/360, v=669+shot.p*9;
    let vx=v*Math.sin(rad),vy=-v*Math.cos(rad), len=0,hit=false;
    const points=[{x,y,len}], events=[],obstacles=[first,...list];
    for(let i=1;i<=900;i++) {
      v=Math.hypot(vx,vy);
      if(v<12)break;
      x+=vx*step; y+=vy*step; len+=v*step;
      if (Math.hypot(x-goal.x,y-goal.y)<34){
        hit=true;points.push({x,y,len});break;
      }
      let wall=false;
      if(x<R || x>W-R) { x=x<R?2*R-x:2*(W-R)-x;vx*=-.955;wall=true; }
      if(y<R || y>H-R) { y=y<R?2*R-y:2*(H-R)-y;vy*=-.955;wall=true; }
      if(wall)events.push({i,x,y,kind:'wall'});
      for(let j=0;j<obstacles.length;j++) {
        const q=obstacles[j], dx=x-q.x,dy=y-q.y,rr=D+R,d=Math.hypot(dx,dy);
        if(d>=rr)continue;
        const nx=dx/d,ny=dy/d,normal=vx*nx+vy*ny;
        x=q.x+nx*rr;y=q.y+ny*rr;
        if(normal>=0)continue;
        vx-=1.98*normal*nx;vy-=1.98*normal*ny;
        events.push({i,x,y,kind:'bump',j});
      }
      points.push({x,y,len});
      const k=1-326*step/v;
      vx*=k;vy*=k;
    }
    return {points,events,hit,shot};
  }
  function encode(list,shot,count){
    const pair=v=>letters[v>>5]+letters[v%32];
    const raw=list.map(q=>letters[(q.x-46)/11]+letters[(q.y-158)/11]).join('')+
      pair(shot.a)+letters[shot.p]+pair(Math.min(count,1023));
    return 'FB-'+raw.match(/.{1,4}/g).join('-');
  }
  function decode(str){
    let s=str.trim().split('#').pop().toUpperCase().replace(/[\s-]/g,'');
    if(!/^FB[A-HJ-NP-Z2-9]{5,29}$/.test(s)||s.length%2===0)return null;
    const nums=Array.from(s.slice(2),ch=>letters.indexOf(ch)),list=[];
    while(nums.length>5){
      const q={x:46+11*nums.shift(),y:158+11*nums.shift()};
      if(!legal(list,q))return null;
      list.push(q);
    }
    const shot={a:nums[0]*32+nums[1],p:nums[2]},count=nums[3]*32+nums[4];
    if(shot.a>=720||shot.p<3||!count||!run(list,shot).hit)return null;
    return {list,shot,count};
  }
  return {W,H,start,goal,first,R,D,step,snap,legal,aim,run,encode,decode};
})();

const Food = (() => {
  const ink='#492916', tau=2*Math.PI;
  function brush(c,x,y,s=1){
    c.save(); c.translate(x,y); c.scale(s,s);
    c.lineJoin=c.lineCap='round';
    const paint=(fill,w=0,line=ink)=>{
      if(fill){ c.fillStyle=fill; c.fill(); }
      if(w){ c.strokeStyle=line; c.lineWidth=w; c.stroke(); }
    };
    const oval=(x,y,rx,ry,f,w,l,a=0)=>{
      c.beginPath(); c.ellipse(x,y,rx,ry,a,0,tau); paint(f,w,l);
    };
    const dot=(x,y,r,f,w,l)=>oval(x,y,r,r,f,w,l);
    const arc=(x,y,r,a,b,w,l)=>{
      c.beginPath(); c.arc(x,y,r,a,b); paint(null,w,l);
    };
    const curve=(x,y,u,v,p,q,w,l=ink)=>{
      c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(u,v,p,q); paint(null,w,l);
    };
    const glaze=(x,y,r,a,b,d)=>{
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,a); g.addColorStop(.7,b); g.addColorStop(1,d); return g;
    };
    return {paint,oval,dot,arc,curve,glaze};
  }
  function bowl(c,x,y,t,win){
    const {dot,oval,arc,paint,glaze}=brush(c,x,y), blue='#20558e';
    dot(3,5,50,'#531f153b');
    dot(0,0,49.5,glaze(-22,-22,80,'#fffef0','#fff4d5','#dbba93'),3.1);
    dot(0,0,46.5,null,1.4,blue); dot(0,0,39.5,null,1.4,blue);
    for(let i=0;i<16;i++){
      c.save(); c.rotate(i*tau/16);
      oval(0,-43,3,2,blue); dot(0,-43,.85,'#fffae7');
      oval(5.8,-43,2.8,1.05,blue,0,ink,-.19);
      oval(-5.8,-43,2.8,1.05,blue,0,ink,.19);
      c.restore();
    }
    dot(0,0,37,glaze(4,5,40,'#f29832','#df541c','#9f321a'),1.8);
    c.save(); c.clip();
    for(let i=0;i<3;i++){
      arc(-27,3,9+i*4.4,1.55,5.9,3.8,'#ac3e1b');
      arc(-27,3,9+i*4.4,1.55,5.9,2.6,'#ffdc7a');
      arc(25,28,10+i*4.1,2.9,5.3,2.7,'#ffc85d');
    }
    for(const [u,v,r] of [[-26,-12,2],[3,-28,3],[6,-23,1.4],[29,4,2.7],[-9,26,3],[-14,22,1.6],[14,5,1.5]]){
      dot(u,v,r,'#ffad28'); arc(u,v,r*.71,3.6,4.9,1,'#fff19f');
    }
    for(const [u,v,a] of [[-18,-23,-.5],[-10,-26,.4],[-10,-19,-.9],[23,6,-.4],[18,11,.45],[-20,15,.6]]){
      oval(u,v,4.4,3.2,'#91c443',1.4,'#375326',a);
      oval(u,v,2.4,1.35,'#ffe99b',0,ink,a);
    }
    for(const [u,v,a] of [[18,-19,.6],[23,-12,-.35],[-1,25,-.4]]){
      oval(u,v,5.4,3.4,'#ff4433',1.2,'#8e221b',a);
      oval(u,v,2.6,1.45,'#ffcf65',0,ink,a);
    }
    arc(0,0,34,3.55,4.3,1.6,'#fff7bcce');
    arc(0,0,34,4.45,4.9,1.6,'#fff7bcce');
    if(win) arc(0,0,23+5*Math.sin(6*t),0,tau,2,'#fff6bc9a');
    c.restore();
    for(let i=-1;i<2;i++){
      const h=3*Math.sin(3*t+i*2);
      c.save(); c.translate(i*14,-37+(i?3:-3)+h);
      c.beginPath(); c.moveTo(0,0); c.bezierCurveTo(-8,-8,8+h,-12,h,-21);
      paint(null,3.3,'#fffcedb8'); c.restore();
    }
    c.restore();
  }
  function ball(c,x,y,r,t,mode){
    const {dot,oval,curve,arc,paint,glaze}=brush(c,x,y,r/50);
    const edge=3.4+49/r, win=mode==='win', aim=mode==='aim', fly=mode==='fly';
    dot(4,fly?11:6,48,'#64201440');
    if(skin===2){
      for(const k of [-1,1]){
        c.beginPath(); c.moveTo(k*43,-13);c.lineTo(k*39,-51);c.lineTo(k*12,-39);
        paint('#8cdc99',edge);
      }
    }
    const tones=[['#fff28a','#ffbe25','#ed7517'],['#ffe7ea','#ff9ba4','#e56b72'],['#d0ffd3','#80ddae','#47b391'],['#ffe5af','#ff9952','#e1572d']];
    dot(0,0,50-edge/2,glaze(-16,-20,68,...tones[skin]),edge);
    arc(0,0,42,.48,1.56,2.6,'#ffdb54');
    oval(-20,-30,11,5,'#fff9c5',0,ink,-.52); dot(-32,-19,3.2,'#fffbd8');
    for(const [u,v,z] of [[16,-32,2.8],[24,-28,1.6],[-12,32,2.2],[-18,28,1.5],[34,-9,2.1]])
      dot(u,v,z,'#c86120ac');
    const blink=mode==='idle' && t%3.8>3.66;
    for(const k of [-1,1]){
      const u=17*k;
      oval(k*27,10,8.4,5.4,'#ff8359');
      if(win||blink||(skin===1&&k===1&&!aim&&!fly)) curve(u-6,2,u,win?-10:3,u+6,2,4.5);
      else {
        oval(u,0,4.8,aim?5.4:7.6,'#311a17');
        if(!aim) dot(u-1.2,-3.2,1.65,'#fffde6');
        if(aim) curve(u+6*k,-12,u,-10,u-5*k,-7,4);
      }
    }
    if(skin===1){
      oval(21,-34,14,7,'#e94251',3.3,ink,.37);
      oval(36,-30,12,8,'#e94251',3.3,ink,-.46);
      dot(29,-32,6,'#ffdb62',2.8);
    }
    if(skin===2){
      for(const k of [-1,1]){
        curve(k*25,8,k*34,7,k*40,4,3.5);curve(k*25,13,k*34,13,k*40,16,3.5);
      }
    }
    if(skin===3&&!win){
      curve(-18,-4,0,-9,18,-4,5);
      for(const k of [-1,1]){
        oval(k*18,-3,15,11,'#2c2434',3);curve(k*18-5,-1,k*18,-4,k*18+3,-8,3.6,'#cde7e3');
      }
    }
    if(fly) oval(0,12,5.5,6.4,'#582126',2.3);
    else if(win){
      c.beginPath(); c.moveTo(-12,10); c.quadraticCurveTo(0,13,12,10);
      c.bezierCurveTo(10,29,-10,29,-12,10); paint('#5e2821',3.4);
      oval(0,19,6.1,3.2,'#ff8870');
    } else curve(-7,10,0,aim?14:21,7,10,4.1);
    c.restore();
  }
  function dumpling(c,x,y,r,t){
    const {dot,oval,paint,curve,arc,glaze}=brush(c,x,y,r/31);
    function fluted(rad,depth,n,fill,w,line){
      c.beginPath();
      for(let i=0;i<=n*12;i++){
        const a=tau*i/(n*12), d=rad-depth*(1-Math.cos(a*n))*.5;
        c.lineTo(d*Math.cos(a),d*Math.sin(a));
      }
      c.closePath(); paint(fill,w,line);
    }
    c.save(); c.translate(2,3); fluted(31,3.5,11,'#57261749'); c.restore();
    fluted(29.8,3.5,11,glaze(-10,-12,43,'#fff59d','#ffd44d','#e58923'),2.7);
    for(let i=0;i<11;i++){
      c.save(); c.rotate((i+.5)*tau/11);
      curve(26.2,0,19,-1,15,-6,2.1,'#ac541b');
      curve(26,-4,22,-4,19,-8,2.4,'#fff2a0'); c.restore();
    }
    fluted(18,2,8,glaze(-6,-6,24,'#ffd8a0','#ff9761','#df582e'),1.7,'#8c431b');
    curve(-13,0,-8,-11,2,-6,2,'#fff0bc');
    curve(-9,7,-5,13,3,12,1.8,'#d45e32');
    for(const [u,v] of [[-7,3],[6,-6]]){
      dot(u,v,4.4,glaze(u-1,v-2,6,'#eaff74','#9cc631','#59911a'),1.25,'#4e601e');
      dot(u-1.4,v-1.4,1,'#fff9c4');
    }
    for(const [u,v] of [[3,7],[9,4],[3,1]]){
      dot(u,v,3.35,'#ff5527',1.1,'#aa3816'); dot(u-1,v-1,1.1,'#ffdb7f');
    }
    c.restore();
  }
  return {bowl,ball,dumpling};
})();

const {start,goal,first,W,H}=Game, C={ink:'#432419',red:'#c83a21',teal:'#006656',gold:'#ffcf48',ivory:'#fff3cf'};
const tau=2*Math.PI, font='"Noto Sans HK","PingFang HK","Microsoft JhengHei",sans-serif';
function line(c,p,color,w=2){
  c.beginPath();for(const [x,y] of p)c.lineTo(x,y);
  c.lineWidth=w;c.lineJoin=c.lineCap='round';c.strokeStyle=color;c.stroke();
}
function dot(c,x,y,r,color,stroke,w=2){
  c.beginPath();c.arc(x,y,r,0,tau);
  if(color){c.fillStyle=color;c.fill()}
  if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
}
function box(c,x,y,w,h,r,color,stroke,lw=2){
  c.beginPath();c.roundRect(x,y,w,h,r);
  if(color){c.fillStyle=color;c.fill()}
  if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
}
function label(c,str,x,y,size,color,weight=850){
  c.font=weight+' '+size+'px '+font;c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(str,x,y);
}
function spark(c,x,y,r,color){
  c.save();c.translate(x,y);c.scale(r,r);c.fillStyle=color;c.beginPath();c.moveTo(0,-1.2);
  for(let i=0;i<4;i++){c.quadraticCurveTo(.1,-.1,1.2,0);c.rotate(tau/4)}c.fill();c.restore();
}

const tile=document.createElement('canvas');tile.width=800;tile.height=1120;
function table(){
  const c=tile.getContext('2d');c.scale(2,2);
  let bg=c.createRadialGradient(170,205,25,200,210,430);
  bg.addColorStop(0,'#fff9df');bg.addColorStop(.68,'#ffedbd');bg.addColorStop(1,'#ffdc91');
  c.fillStyle=bg;c.fillRect(0,0,W,H);
  c.save();c.translate(200,257);c.fillStyle='#ecae491b';
  for(let i=0;i<24;i++){
    c.rotate(tau/24);c.beginPath();c.moveTo(0,0);c.lineTo(-39,-490);c.lineTo(39,-490);c.fill();
  }
  c.restore();
  let rnd=63; function noise(){rnd=(rnd*16807)%2147483647;return rnd/2147483647}
  for(let i=0;i<18000;i++){
    c.fillStyle=i%2?'#bd641817':'#fffde593';c.fillRect(noise()*W,noise()*H,.3+noise(),.3+noise());
  }
  const edge='#c64727';
  box(c,10,10,380,540,17,null,edge,2);box(c,15,15,370,530,13,null,edge,1);
  for(let sx of [1,-1]){
    c.save();c.translate(sx===1?0:W,0);c.scale(sx,1);
    for(let sy of [1,-1]){
      c.save();c.translate(0,sy===1?0:H);c.scale(1,sy);
      line(c,[[15,69],[25,69],[25,52],[43,52],[43,25],[69,25],[69,15]],edge,2);
      line(c,[[15,43],[34,43],[34,26],[25,26],[25,34]],edge,2);
      line(c,[[52,25],[52,43],[69,43],[69,34],[61,34]],edge,2);
      spark(c,58,59,6,edge);
      c.restore();
    }
    box(c,-11,166,28,184,12,'#204138',C.ink,2.8);
    box(c,-10,164,24,181,11,'#0c9079',C.ink,2.4);
    for(let i=0;i<9;i++)line(c,[[2,188+i*17],[8,181+i*17]],'#8cd7aa',2.6);
    for(let y of [98,420]){
      c.save(); c.translate(y===98?42:57,y);c.globalAlpha=.39;
      line(c,[[0,6],[41,6],[52,-3],[68,-3]],'#d17030',2);
      line(c,[[-3,-1],[25,-1],[34,-10],[46,-10]],'#d17030',2);
      line(c,[[8,13],[48,13]],'#d17030',2);c.restore();
    }
    spark(c,54,134,7,'#e6863f');spark(c,69,127,3,'#df7238');
    spark(c,70,381,5,'#ec9041');
    c.restore();
  }
  for(let r of [86,94,101]){
    c.setLineDash(r===101?[1,7]:[]);dot(c,200,257,r,null,'#cf79242d',r===94?2:1.3);
  }
  c.setLineDash([]);
  for(let ang=0;ang<16;ang++){
    const a=tau*ang/16; spark(c,200+Math.cos(a)*90,257+Math.sin(a)*90,2.7,'#cc772759');
  }
  for(let x of [92,308])spark(c,x,257,8,'#d7882d7a');
  const shadow=c.createLinearGradient(0,0,0,20);shadow.addColorStop(0,'#7e411a53');shadow.addColorStop(1,'#7e411a00');
  c.fillStyle=shadow;c.fillRect(0,0,W,20);
}
table();
function badges(t){
  for(let s of [-1,1]){
    const x=200+s*(63+Math.sin(t*4)*3);
    for(let j=0;j<2;j++){
      const h=x+s*j*9;
      line(ctx,[[h+5*s,74],[h,81],[h+5*s,88]],C.red,3.3);
    }
  }
  spark(ctx,146,42,5+2*Math.sin(t*4),C.red);spark(ctx,253,110,4+2*Math.cos(t*4),C.red);
}
function pill(str,y,bg=C.teal,fg='#fff4d1',size=15){
  const c=ctx;c.font='850 '+size+'px '+font;
  const w=Math.min(350,c.measureText(str).width+32);
  box(c,200-w/2,y-17,w,34,17,bg,C.ink,1.8);label(c,str,200,y-.5,size,fg);
}
function track(data,last,color,span=54){
  const a=data.points;
  ctx.save();ctx.globalAlpha=.8;
  for(let i=0;i<span && i<=last;i+=2){
    const k=last-i,p=a[k];if(p)dot(ctx,p.x,p.y,(1-i/span)*7+.7,color);
  }
  ctx.restore();
}
function preview(path){
  let total=path.events[0]?path.points[path.events[0].i].len+134:300;
  total=Math.min(total,394);
  let length=8;
  for(const p of path.points){
    if(p.len>total)break;
    if(p.len>length){
      dot(ctx,p.x,p.y,3.8,C.teal,'#fff9e3',1.2);length+=15;
    }
  }
  if(path.events.length){
    const p=path.events[0];
    if(path.points[p.i].len<=total)dot(ctx,p.x,p.y,8,'#ffffff60',C.teal);
  }
  const a=path.shot.a*Math.PI/360;
  ctx.save();ctx.translate(start.x,start.y);ctx.rotate(a);
  const end=33+path.shot.p*1.8;
  line(ctx,[[0,0],[0,end]],C.ink,8);line(ctx,[[0,0],[0,end]],C.red,5);
  dot(ctx,0,end,8,C.gold,C.ink);
  ctx.restore();
}
function origin(t,show){
  const {x,y}=start;
  dot(ctx,x,y,31,'#ffdb8e88','#c3602d70',1.8);
  ctx.save();ctx.setLineDash([3,5]);dot(ctx,x,y,26,null,C.red,1.8);ctx.restore();
  if(!show)return;
  for(let s of [-1,1]){
    for(let j=0;j<3;j++){
      const a=26+j*11+4*Math.sin(4*t);dot(ctx,x+a*s,y+a,3,C.red);
    }
    const a=61+4*Math.sin(4*t);
    line(ctx,[[x+(a-9)*s,y+a],[x+a*s,y+a],[x+a*s,y+a-9]],C.red,3);
  }
}
function stagePlace(loc,ok){
  const c=ctx;
  box(c,34,146,332,233,18,'#13856418');
  c.save();c.setLineDash([7,7]);box(c,34,146,332,233,18,null,C.teal,2);c.restore();
  if(loc){
    c.save();c.globalAlpha=.6;Food.dumpling(c,loc.x,loc.y,31,0);c.restore();
    dot(c,loc.x,loc.y,34,null,ok?C.teal:C.red,3);
    if(!ok)line(c,[[loc.x-21,loc.y+22],[loc.x+21,loc.y-22]],C.red,4);
  }
}
function burst(time){
  if(time>1.6)return;
  for(let i=0;i<60;i++){
    const k=i/60,a=tau*k,v=70+((i*107)%209);
    let x=200+Math.cos(a)*v*time,y=85+Math.sin(a)*v*time+206*time*time;
    ctx.save();ctx.translate(x,y);ctx.rotate(7*time+3*i);ctx.globalAlpha=Math.min(1,3*(1.6-time));
    ctx.fillStyle=[C.red,C.teal,'#ffa71a','#ff8f74','#377bc2'][i%5];ctx.fillRect(-2,-4,5,10);ctx.restore();
  }
}

let mode='ready',extras=[],tries=0,proof=false,guest=null,previous=null;
let path,previewPath=null,originPt=null,hover=null,pointer=null,frameStart=0,lastEvent=0,
    winTime=0,missTime=0,tipTime=0,tip='',ghost=null,shine=null,keyboard=null;
let raf=0,dead=false,report=false,resolveReplay=null;
const now=()=>performance.now()/1000;
const offer=typeof api.code==='string'?Game.decode(api.code):null;
const daily=api.daily&&!offer;
function notice(text){tip=text;tipTime=now()+1.7}
function clearAim(){previewPath=null;pointer=null;originPt=null;keyboard=null;hover=null;tipTime=0}
function makeDaily(){
  let seed=api.seed>>>0;
  function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*m/4294967296)}
  const angles=[90,630,74,646,294,426];
  const shot={a:angles[rnd(angles.length)],p:31}, list=[];
  // Check each new layout against the same known shot, so every board has a solution.
  for(let k=0;k<100 && list.length<3;k++){
    const q={x:46+11*rnd(29), y:158+11*rnd(20)};
    if(Game.legal(list,q)&&Game.run([...list,q],shot).hit)list.push(q);
  }
  return list;
}
if(offer){extras=offer.list.slice();guest=offer}
else if(daily)extras=makeDaily();
if(api.code&&!offer)notice('挑戰碼無效，已開新一局');
function header(c){
  c.fillStyle=C.teal;c.fillRect(0,0,400,40);
  line(c,[[0,39],[400,39]],C.ink,2);
  const editor=mode==='place'||(proof&&['ready','miss'].includes(mode));
  if(mode==='replay'){
    label(c,ghost?'對比重播　綠色係你，紅色係上手':'魚蛋入碗　精彩重播',200,21,16,C.ivory);
    return;
  }
  label(c,'出手 '+tries,45,21,15,C.ivory);
  line(c,[[90,10],[90,30]],'#88b494',1.4);
  label(c,'加料 '+extras.length+' 粒',140,21,15,C.gold);
  if(editor){
    const button=(x,s,f)=>{
      box(c,x,4,76,31,8,f,C.ink,1.8);label(c,s,x+38,21,15,C.ink);
    };
    if(proof)button(229,'移位',C.gold);
    else label(c,'擺燒賣',265,21,15,C.ivory);
    button(316,'取消',C.ivory);
  }else{
    const msg=mode==='won'||mode==='splash'?'魚蛋入碗喇！':mode==='fly'?'睇住粒魚蛋！':'拉後放手，彈入碗！';
    label(c,msg,298,21,16,C.ivory);
  }
}
function result(){
  const code=Game.encode(extras,path.shot,tries);
  if(!Game.decode(code)){
    mode='ready';notice('未能驗證，請再試一次');wake();return;
  }
  const points=extras.length*100+Math.max(1,101-tries);
  const msg=(proof?'出題成功！':'')+'出手 '+tries+' 次，反彈 '+path.events.length+' 次入碗。'+
     (guest?'上手用咗 '+guest.count+' 次，重播可以對比路線。':'');
  api.finish(points,msg,replay,{code,add:extras.length<MAX&&room()?add:null,tries});
}
// A challenge code and its link hold up to 12 extra dumplings; the table itself usually fills up first.
const MAX=12;
function room(){
  for(let y=158;y<=367;y+=11)for(let x=46;x<=354;x+=11)if(Game.legal(extras,{x,y}))return true;
  return false;
}
function add(){
  if(dead||mode!=='won'||extras.length>=MAX)return;
  previous={path,tries,guest,proof,extras:extras.slice()};
  ghost=null;guest=null;proof=false;clearAim();mode='place';tries=0;shine=null;
  wake();
}
function cancelEdit(){
  if(!previous)return;
  clearAim();({path,tries,guest,proof,extras}=previous);
  previous=null;ghost=null;shine=null;mode='won';winTime=now()-2;
  cancelAnimationFrame(raf);tick(now());result();
}
function moveEdit(){
  if(!proof||!previous)return;
  clearAim();extras.pop();tries=0;mode='place';proof=false;shine=null;
}
function placeHere(p){
  const q=Game.snap(p.x,p.y);
  if(!Game.legal(extras,q)){hover=null;notice('呢個位唔得，換個位啦！');return}
  clearAim();extras.push(q);mode='ready';proof=true;tries=0;
  shine={t:now(),j:extras.length};api.sfx('pop');
}
function fire(pre){
  if(!pre||pre.shot.p<3){clearAim();mode='ready';notice('向後拉長少少，再放手！');return}
  clearAim();path=pre;mode='fly';tries++;frameStart=now();lastEvent=0;ghost=null;api.sfx('pop');
}
function cursor(e){
  const r=board.getBoundingClientRect();
  return {x:(e.clientX-r.left)*400/r.width,y:(e.clientY-r.top)*600/r.height-40};
}
function dragTo(p){
  previewPath=Game.run(extras,Game.aim(originPt.x-p.x,originPt.y-p.y));
}
function down(e){
  if(e.button>0||pointer!==null||!['place','ready','miss'].includes(mode))return;
  const p=cursor(e);
  e.preventDefault();
  if(p.y<0){
    if(previous&&p.x>=310)cancelEdit();
    else if(proof&&p.x>=221)moveEdit();
    return;
  }
  clearAim();board.focus({preventScroll:true});pointer=e.pointerId;
  if(board.setPointerCapture)board.setPointerCapture(pointer);
  if(mode==='place'){hover=Game.snap(p.x,p.y);return}
  mode='ready';originPt=p;
}
function move(e){
  if(mode==='place'&&(pointer===null||e.pointerId===pointer)){
    const p=cursor(e);hover=p.y>130&&p.y<390?Game.snap(p.x,p.y):null;return;
  }
  if(pointer===e.pointerId&&originPt)dragTo(cursor(e));
}
function up(e){
  if(pointer!==e.pointerId)return;
  pointer=null;const p=cursor(e);
  if(mode==='place'){placeHere(p);return}
  if(originPt){dragTo(p);fire(previewPath)}
}
function key(e){
  if(!['ready','miss','place'].includes(mode)||pointer!==null)return;
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Enter','Escape'].includes(e.key))return;
  e.preventDefault();
  if(e.key==='Escape'){if(previous&&!keyboard)cancelEdit();else clearAim();return}
  if(mode==='place'){
    hover??={x:79,y:323};
    if(e.key===' '||e.key==='Enter'){placeHere(hover);return}
    hover.x=Math.max(46,Math.min(354,hover.x+(e.key==='ArrowLeft'?-11:e.key==='ArrowRight'?11:0)));
    hover.y=Math.max(158,Math.min(367,hover.y+(e.key==='ArrowDown'?11:e.key==='ArrowUp'?-11:0)));
    return;
  }
  mode='ready';keyboard??={a:0,p:26};
  const step=e.shiftKey?1:5;
  keyboard.a=(keyboard.a+720+(e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0))%720;
  keyboard.p=Math.min(31,Math.max(3,keyboard.p+(e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0)));
  previewPath=Game.run(extras,{...keyboard});
  if(e.key===' '||e.key==='Enter')fire(previewPath);
}
function replay(){
  if(dead||mode!=='won')return Promise.resolve();
  return new Promise(resolve=>{
    resolveReplay=resolve;clearAim();mode='replay';ghost=guest?Game.run(extras,guest.shot):null;
    frameStart=now();lastEvent=0;shine=null;wake();
  });
}
function tick(t){
const c=ctx;
  let i=0,gi=0;
  if(mode==='fly'||mode==='replay'){
    const elapsed=t-frameStart;
    const n=mode==='replay'?Math.floor(Math.max(0,elapsed-.25)*Math.max(path.points.length,ghost?.points.length||0)/3.55)
      :Math.max(0,Math.floor(elapsed/Game.step));
    i=Math.min(n,path.points.length-1);
    gi=ghost?Math.min(n,ghost.points.length-1):0;
    while(lastEvent<path.events.length&&path.events[lastEvent].i<=i){
      const e=path.events[lastEvent++];
      api.sfx(e.kind==='bump'?'hit':'step');
      shine={t,...e};
    }
    if(mode==='replay'){
      if(elapsed>=4.8){mode='won';winTime=t-1.8;}
    }else if(i===path.points.length-1){
      if(path.hit){mode='splash';winTime=t;api.sfx('win')}
      else{mode='miss';missTime=t;api.sfx('lose')}
    }
  }
  if(mode==='splash'&&t-winTime>.8){mode='won';report=true;}
  if(mode==='miss'&&t-missTime>.48)mode='ready';
  c.save();c.setTransform(2,0,0,2,0,0);
  header(c);
  c.translate(0,40);c.beginPath();c.rect(0,0,400,560);c.clip();
  c.drawImage(tile,0,0,W,H);
  const success=mode==='won'||mode==='splash'||(mode==='replay'&&i===path.points.length-1);
  badges(t);Food.bowl(c,goal.x,goal.y,t,success);
  if(mode==='place')stagePlace(hover,hover&&Game.legal(extras,hover));
  for(const [j,q] of [first,...extras].entries()){
    const age=shine?t-shine.t:9;
    const r=age<.23&&shine.j===j?31+4*Math.sin(age*27):31;
    if(proof&&j===extras.length&&!success)dot(c,q.x,q.y,35+Math.sin(t*5),null,'#c24620',1.6);
    Food.dumpling(c,q.x,q.y,r,t);
  }
  if(shine&&shine.x&&t-shine.t<.25){
    c.save();c.globalAlpha=1-(t-shine.t)*4;
    dot(c,shine.x,shine.y,18+(t-shine.t)*53,null,'#e75a22',2);c.restore();
  }
  if(mode==='ready'||mode==='place'){
    const aimed=previewPath&&previewPath.shot.p>=3;
    origin(t,mode==='ready'&&!aimed);
    if(aimed)preview(previewPath);
    Food.ball(c,start.x,start.y,aimed?18:19+Math.sin(t*3)*.7,t,aimed?'aim':'idle');
    if(mode==='place')pill('撳虛線框入面擺燒賣',506);
    else if(!aimed){
      let msg='向斜後拉，放手！';
      if(proof)msg='入碗先可以出題';
      else if(guest)msg='上手用咗 '+guest.count+' 次入碗';
      else if(daily&&tries===0)msg='每日挑戰，拉後放手！';
      else if(tries>0)msg=tries%2?'試吓撞枱邊！':daily?'試吓借底邊反彈！':'斜拉 45° 試吓！';
      label(c,msg,200,522,15,C.teal,900);
    }else{
      const p=previewPath.shot.p;
      box(c,137,30,126,12,6,'#fff6db',C.ink,1.8);
      box(c,140,33,120*p/31,6,3,C.teal);
    }
  }else if(mode==='fly'||mode==='replay'){
    const p=path.points[i];
    if(ghost){
      const q=ghost.points[gi];
      track(ghost,gi,'#ce3922',130);dot(c,q.x,q.y,16,'#e53c2388',C.red,2);
    }
    track(path,i,C.teal,mode==='replay'?130:42);
    Food.ball(c,p.x,p.y,18,t,success?'win':'fly');
    if(ghost){
      const q=ghost.points[gi];
      if(Math.hypot(p.x-q.x,p.y-q.y)<35){
        c.save();c.setLineDash([6,4]);dot(c,q.x,q.y,22,null,C.red,2.7);c.restore();
      }
    }
    if(mode==='replay'){
      if(i===path.points.length-1)burst((t-frameStart-0.25)-3.55*i/Math.max(path.points.length,ghost?.points.length||0));
      if(t-frameStart>3.8)pill('魚蛋入碗喇！',457,C.red);
    }
  }else if(success){
    const k=Math.min(1,(t-winTime)*6),p=path.points.at(-1);
    Food.ball(c,p.x+(goal.x-p.x)*k,p.y+(goal.y-p.y)*k+Math.sin(t*4)*2,18+3*k,t,'win');burst(t-winTime);
  }else if(mode==='miss'){
    const p=path.points.at(-1);
    Food.ball(c,p.x,p.y,18,t,'fly');pill('再嚟！',452,C.red);
  }
  if(t<tipTime) pill(tip,400,C.red);
  c.restore();
}

let lastDraw=-1;
function loop(ts){
  if(dead)return;
  if(ts-lastDraw>=32||['fly','replay','splash'].includes(mode)||previewPath||pointer!==null){
    lastDraw=ts;tick(ts/1000);
  }
  if(mode==='won'){
    if(resolveReplay){const done=resolveReplay;resolveReplay=null;ghost=null;done()}
    else if(report){report=false;previous=null;result()}
    return;
  }
  raf=requestAnimationFrame(loop);
}
function wake(){
  cancelAnimationFrame(raf);lastDraw=-1;tick(now());raf=requestAnimationFrame(loop);
}
const lost=e=>{if(pointer===e.pointerId)clearAim()};
const listeners={pointerdown:down,pointermove:move,pointerup:up,pointercancel:lost,lostpointercapture:lost,
  pointerleave:()=>{if(pointer===null)hover=null},keydown:key};
const oldTouch=canvas.style.touchAction,oldTab=canvas.getAttribute('tabindex');
canvas.style.touchAction='none';canvas.tabIndex=0;
for(const name in listeners)canvas.addEventListener(name,listeners[name]);
wake();
return {destroy(){
  dead=true;cancelAnimationFrame(raf);
  for(const name in listeners)canvas.removeEventListener(name,listeners[name]);
  canvas.style.touchAction=oldTouch;
  if(oldTab===null)canvas.removeAttribute('tabindex');else canvas.setAttribute('tabindex',oldTab);
  if(resolveReplay){resolveReplay();resolveReplay=null}
}};
};
