window.Games.cafe = function(canvas, api) {
  'use strict';
  const ctx = canvas.getContext('2d'), tau = Math.PI * 2;
  const ink='#39271d', milk='#fff8df', red='#da3b2b', teal='#11685c', gold='#ffd64e';
  const uniform=['#128575','#e34a32','#3c74b5','#905ab0'][api.skin%4] || teal;
  const tables=[[52,227],[348,227],[52,431],[348,431]], counter=[200,329];
  const names=['A','B','C','D'], colors=['#6770b0','#c05879','#388fa6','#9e673e'];
  const fps=60, end=10*fps, shifts=5, replayStart=end-6*fps;
  let c=ctx, state='intro', dead=false, raf=0, last=0, elapsed=0, inter=0;
  let shift=0, n=0, score=0, spills=0, direct=0, order=0, seed=api.seed>>>0;
  let p, goal=null, pointer=null, tape=[], history=[], fx=[], resolveReplay;
  const dist=(a,b)=>Math.hypot(a.x-b[0],a.y-b[1]);
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function paint(fill,stroke,w){
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
  }
  function rect(x,y,w,h,r,f,b=ink,z=2){
    c.beginPath(); c.roundRect(x,y,w,h,r); paint(f,b,z);
  }
  function oval(x,y,w,h,f,b=ink,z=2){
    c.beginPath(); c.ellipse(x,y,w,h,0,0,tau); paint(f,b,z);
  }
  function line(x,y,u,v,f=ink,z=2){
    c.beginPath(); c.moveTo(x,y); c.lineTo(u,v); paint(null,f,z);
  }
  function path(points,f,b=ink,z=2){
    c.beginPath(); for(const [u,v] of points)c.lineTo(u,v); c.closePath(); paint(f,b,z);
  }
  function txt(s,x,y,size,f=ink,outline=null,w=3){
    c.font='900 '+size+'px "PingFang HK","Microsoft JhengHei","Noto Sans TC",sans-serif';
    c.textAlign='center'; c.textBaseline='middle';
    if(outline){c.strokeStyle=outline;c.lineWidth=w;c.strokeText(s,x,y)}
    c.fillStyle=f;c.fillText(s,x,y);
  }
  function star(x,y,r,f=gold){
    let pts=[];
    for(let i=0;i<10;i++){
      let a=tau*i/10-Math.PI/2,q=i%2?r*.55:r;
      pts.push([x+q*Math.cos(a),y+q*Math.sin(a)]);
    }
    path(pts,f,ink,2);
    line(x-3,y-2,x-1,y-4,milk,1.6);
  }
  function food(x,y,s,kind=0){
    c.save(); c.translate(x,y); c.scale(s,s);
    oval(0,2,17,6,'#b7d5cc',ink,1.9);
    oval(0,0,17,6,milk,ink,1.8);
    if(kind%3===0){
      oval(0,-3,12,6,'#d17731',ink,1.6);
      oval(0,-6,12,7,'#ffbe3c',ink,1.6);
      for(let i=-1;i<2;i++){
        line(i*5-3,-9,i*5+3,-3,'#b86725',1.4);
        line(i*5-3,-3,i*5+3,-9,'#b86725',1.4);
      }
      line(-6,-9,-3,-10,'#fff6a5',2.2);
    }else if(kind%3===1){
      oval(9,-7,5,5,milk,ink,1.8); oval(9,-7,2,2,'#b2743a',null);
      rect(-9,-13,18,16,5,milk,ink,1.9);
      oval(0,-13,9,3.5,'#a05028',ink,1.5);
      line(-7,-3,7,-3,teal,2); line(-4,-14,0,-14,'#f9bc77',1.5);
    }else{
      oval(0,-5,13,8,'#de743d',ink,1.5);
      oval(2,-7,10,6,'#ffffed',ink,1.2);
      oval(4,-8,4.3,3.4,'#ffb40e','#c87512',1);
      oval(-9,-2,3.3,2,'#55923d',null);
    }
    c.restore();
  }
  function booth(x,y,i){
    c.save();c.translate(x,y);
    const edge=i%2?1:-1;
    rect(-48,-63,96,132,15,'#71421f26',null);
    for(let k of [-1,1]){
      rect(-47,k*46-14,94,32,10,'#803120');
      rect(-47,k*46-18,94,30,9,'#ca4535');
      rect(-42,k*46-13,84,9,4,'#f47854',null);
      for(let j=-1;j<=1;j++)line(j*22,k*46-17,j*22,k*46+10,'#922b20',1.8);
    }
    rect(-44,-28,88,68,12,'#874124');
    rect(-44,-34,88,68,11,'#e29942');
    rect(-40,-30,80,59,8,'#ffebbb','#a36b35',1.4);
    for(let j=-1;j<2;j++)line(-37,11+j*19,37,11+j*19,'#efd19b',1.2);
    oval(0,1,22,17,milk,'#bca578',1.7);
    oval(0,1,18,13,null,'#75a095',1.4);
    txt(names[i],0,3,18,teal);
    const u=edge*27;
    rect(u-6,-21,11,16,3,red,ink,1.5);
    rect(u-4,-26,7,6,2,'#ffcd54',ink,1.4);
    line(u-3,-15,u+2,-15,'#fff0be',3);
    line(u-5,6,u-5,24,ink,1.8);line(u-1,6,u-1,24,ink,1.8);
    c.restore();
  }
  function room(){
    rect(0,0,400,600,0,'#e9ddaf',null);
    for(let i=0;i<10;i++)for(let j=0;j<11;j++){
      let x=i*40,y=133+j*40;
      rect(x+1,y+1,38,38,2,(i+j)%2?'#f8eac7':'#fff3d7',null);
      path([[x-6,y],[x,y-6],[x+6,y],[x,y+6]],'#9ac1a2',null);
    }
    rect(-3,58,406,85,0,'#93c3ae');
    for(let i=0;i<17;i++)line(i*25,61,i*25,137,'#70aa92',1.5);
    for(let j=1;j<=3;j++)line(0,61+j*23,400,61+j*23,'#70aa92',1.5);
    rect(-4,130,408,27,4,'#55261224',null);
    rect(-4,124,408,24,3,'#95542e');
    rect(-4,118,408,17,4,'#d48036');
    line(0,121,400,121,'#ffbf66',3);
    for(let i=0;i<18;i++)line(i*24,136,i*24,147,'#69331e',2);
    for(let side of [-1,1]){
      let x=200+side*161;
      line(x,59,x,86,ink,2.8);
      oval(x,92,11,9,'#fff8ab');
      path([[x-24,91],[x-12,76],[x+12,76],[x+24,91]],'#e8442d');
      rect(x-25,89,50,5,2,'#ad2c20');
      for(let j=0;j<3;j++)oval(x,120-j*4,21,4,milk,ink,1.6);
      food(200+side*106,117,1.12,side===1?1:2);
    }
    rect(120,71,160,54,7,'#863625',ink,2.7);
    rect(120,68,160,52,6,red,ink,2.7);
    rect(124,72,152,44,4,null,'#ffd66a',1.5);
    txt('茶 記 得 我 一 個',200,95,19,milk);
    for(const u of [113,287])for(let j=0;j<3;j++)oval(u,76+j*14,2.5,2.5,gold,ink,1);
    tables.forEach(([x,y],i)=>booth(x,y,i));
    oval(203,338,49,42,'#723b2430',null);
    oval(200,334,47,41,'#884328');
    oval(200,327,47,41,'#e4a04d');
    oval(200,327,42,36,'#fff0c9','#9c6334',1.7);
    food(182,328,.93,1);food(214,324,1,0);
    rect(167,339,66,23,7,teal);
    txt('攞 餐',200,351,14,milk);
  }
  const bg=document.createElement('canvas');
  bg.width=800;bg.height=1200;c=bg.getContext('2d');c.scale(2,2);
  c.lineJoin=c.lineCap='round';room();c=ctx;

  function waiter(a,i,anim){
    const ghost=i>=0, shirt=ghost?colors[i]:uniform, tripped=anim<a.stun;
    const step=a.walk?Math.sin(anim*.45):0;
    c.save();c.translate(a.x,a.y);
    if(ghost)c.globalAlpha=.69;
    oval(1,7,20,7,'#66260e40',null);
    if(tripped)c.rotate(.42*Math.sin(anim*.34));
    if(!ghost && anim<a.safe && !tripped)oval(0,-10,25,28,'#ffec7259','#fff4aa',2.5);
    for(let k of [-1,1]){
      oval(k*7,4+step*3*k,5.5,5,ink);
      oval(k*15,-7-step*k*1.6,5,6,'#ffcc98');
    }
    rect(-14,-19,28,22,7,milk,ink,2.3);
    rect(-11,-15,22,18,4,shirt,ink,1.7);
    line(-5,-5,5,-5,'#ffffffae',1.7);
    c.translate(0,-Math.abs(step)*2);
    for(let k of [-1,1])oval(k*17,-24,4.8,5,'#ffb97e');
    oval(0,-26,18,17,'#ffce99',ink,2.4);
    oval(0,-37,18.5,10,'#493024');
    oval(-10,-34,8,4,'#493024',null);
    rect(-19,-45,37,11,5,shirt);
    rect(-21,-39,42,6,3,shirt);
    line(-11,-42,-3,-42,'#ffffffa1',2);
    for(let k of [-1,1]){
      oval(k*11,-19,3.7,2,'#f48965',null);
      const x=k*7+a.face*1.5;
      if(tripped){line(x-2,-26,x+2,-22);line(x-2,-22,x+2,-26)}
      else oval(x,-24,2.1,3.2,ink,null);
    }
    if(tripped)oval(0,-17,3.5,3.5,red,ink,1.4);
    else {c.beginPath();c.arc(0,-20,3.5,.14,3);paint(null,ink,1.9)}
    if(a.dish)food(a.face*19,-7,1,a.kind);
    if(ghost){
      oval(-14,-43,9,9,shirt,ink,1.7);
      txt(i+1,-14,-42,12,'#fff');
    }
    c.restore();
  }
  function header(a,k){
    rect(-4,-4,408,65,0,teal,ink,3);
    rect(10,8,87,34,9,'#0a4e44','#377f6c',1.7);
    txt('第 '+(shift+1)+' / 5 更',54,26,15,milk);
    const hot=k>420;
    txt(((end-k)/fps).toFixed(1)+' 秒',200,25,25,hot?'#ff9d83':milk);
    rect(297,8,93,34,9,'#0a4e44','#377f6c',1.7);
    food(316,27,.75,2);txt(a.score+' 碟',357,26,17,gold);
    rect(12,47,376,7,3,'#073c35',null);
    const len=376*(1-k/end);
    if(len>1)rect(12,47,len,7,3,hot?'#ff7053':gold,null);
  }
  function target(a,k){
    const [x,y]=a.dish?tables[a.table]:counter,b=Math.sin(k*.105);
    const dx=x-a.x,dy=y-a.y,d=Math.hypot(dx,dy);
    if(d>78){
      const u=dx/d,v=dy/d;
      c.setLineDash([3,9]);c.lineDashOffset=-k*.53;
      line(a.x+u*29,a.y+v*29,x-u*40,y-v*40,'#926226aa',3.6);
      c.setLineDash([]);
      c.save();c.translate(x-u*55,y-v*55);c.rotate(Math.atan2(v,u));
      path([[-5,-7],[6,0],[-5,7]],gold,ink,1.8);c.restore();
    }
    oval(x,y,47+b*2,40+b*2,'#ffdd512b','#ef8c0d',3.2);
    oval(x,y,44+b*2,37+b*2,null,'#fff19c',2.7);
    if(a.dish){
      star(x,y-3+b*3,20);
      rect(x-28,y-65+b*3,56,22,8,gold);
      txt('送呢枱',x,y-53+b*3,13);
    }else{
      rect(x-33,y-68+b*3,66,24,8,gold);
      txt('返嚟攞',x,y-55+b*3,14);
    }
  }
  function intro(){
    rect(13,474,374,120,17,'#51301d');
    rect(13,470,374,120,17,milk,ink,3);
    txt('拖住伙記送餐去 ★ 枱',200,492,20,teal);
    txt('返中間攞餐。下一更，要避開上一更嘅你！',200,517,14);
    rect(67,536,266,47,14,'#8e3320',ink,2.5);
    rect(67,531,266,47,14,red,ink,2.5);
    txt('開工喇！',200,555,22,milk);
    star(104,554,11);star(296,554,11);
  }
  function footer(a,k){
    rect(-4,514,408,90,4,teal,ink,3);
    const hint=k<a.stun?'瀉咗！返去攞過啦':a.dish?'送去 '+names[a.table]+' 枱，跟住粒星！':'返中間攞下一碟';
    txt(hint,200,538,19,gold);
    if(state==='replay')txt('精彩重播  •  最後 6 秒',200,572,16,milk);
    else if(shift===0)txt('拖住行，或者撳一下目的地',200,570,15,milk);
    else txt('自己送咗 '+a.direct+' 碟   ·   分身送咗 '+(a.score-a.direct)+' 碟   ·   瀉咗 '+a.spills+' 次',200,571,14,milk);
  }
  function effects(k){
    for(const e of fx){
      const f=(k-e.k)/58;if(f<0||f>=1)continue;
      const {x,y,bad,who}=e;
      c.save(); c.globalAlpha=Math.min(1,(1-f)*3);
      if(bad){
        for(let i=0;i<10;i++){
          let a=i*2.4,d=10+f*(32+i*2);
          oval(x+d*Math.cos(a),y-10+d*.65*Math.sin(a)-32*f*(1-f),4,3,i%2?'#ab5023':'#ffad2c',ink,1);
        }
        c.save();c.translate(x+(x>200?-1:1)*48*f,y-22-120*f*(1-f));c.rotate(f*7);food(0,0,.9,e.kind);c.restore();
        const bx=clamp(x,77,323),by=y-71-f*23;
        rect(bx-68,by-13,136,27,9,red);
        txt('撞到第 '+who+' 更嘅我！',bx,by+1,14,milk);
      }else{
        txt(who?'分身 +1':'+1',x,y-22-f*41,who?15:24,who?'#fff7ec':gold,ink,3.5);
        if(!who){star(x-25*f,y-30-f*28,5);star(x+26*f,y-30-f*28,6)}
      }
      c.restore();
    }
  }
  function draw(t){
    const a=tape[n]||p, anim=state==='intro'?Math.floor(t*.06):n;
    c.save();c.scale(2,2);c.lineCap=c.lineJoin='round';
    c.drawImage(bg,0,0,400,600);
    target(a,anim);
    for(let j=0;j<history.length;j++){
      const old=history[j][n];
      if(anim>6){
        for(let q=3;q>=1;q--){
          const h=history[j][Math.max(0,n-q*4)];
          oval(h.x,h.y,5-q,5-q,colors[j]+'aa',null);
        }
      }
      waiter(old,j,anim);
    }
    waiter(a,-1,anim);
    if(state==='intro'){
      const by=258+Math.sin(anim*.08)*3;
      rect(179,by-14,42,23,7,gold);txt('你',200,by-2,15);
      path([[193,by+8],[200,by+15],[207,by+8]],gold,ink,1.6);
    }
    effects(n);header(a,n);
    if(state==='intro')intro();else footer(a,n);
    if(state==='pause'){
      rect(30,238,340,112,16,'#492714');
      rect(30,233,340,112,16,milk,ink,3);
      txt('第 '+(shift+2)+' 更就嚟開工！',200,265,23,red);
      txt('多咗個分身幫你送餐',200,299,18,teal);
      txt('捧住餐嗰陣小心撞親！',200,323,14);
    }
    c.restore();
  }

  function nextTable(previous){
    seed = (Math.imul(seed,1664525)+1013904223)>>>0;
    return (previous+1+Math.floor(seed/4294967296*3))%4;
  }
  function snapshot(served=false){
    tape[n]={...p,served,score,spills,direct};
  }
  function newShift(){
    n=0; order=0; tape=[]; fx=[]; goal=null; pointer=null;
    const table=((api.seed>>>0)%4+shift)%4;
    p={x:200,y:329,face:table%2?1:-1,walk:false,dish:true,kind:shift%3,
       table,stun:0,safe:0};
    snapshot();
  }
  function tick(){
    n++;
    let served=false;
    p.walk=false;
    if(goal && n>=p.stun){
      const [x,y]=goal;
      const d=dist(p,goal),step=(250+shift*9)/fps;
      if(Math.abs(x-p.x)>1)p.face=x<p.x?-1:1;
      p.walk=d>1;
      if(d<=step){p.x=x;p.y=y;goal=null}
      else {p.x+=(x-p.x)*step/d;p.y+=(y-p.y)*step/d}
    }
    // Each ghost contributes only deliveries made by the player in that shift.
    for(let j=0;j<history.length;j++){
      const old=history[j][n];
      if(old.served){
        score++;
        fx.push({k:n,x:old.x,y:old.y,who:j+1});
        api.sfx('step');
      }
      if(p.dish && old.walk && n>=p.safe && dist(p,counter)>61 &&
          Math.hypot(p.x-old.x,p.y-old.y)<27){
        spills++; p.dish=false; p.walk=false; p.stun=n+19; p.safe=n+87; goal=null;
        fx.push({k:n,x:p.x,y:p.y,bad:true,who:j+1,kind:p.kind});
        api.sfx('hit');
      }
    }
    if(p.dish && dist(p,tables[p.table])<44){
      served=true;score++;direct++;order++;
      p.dish=false;p.walk=false;goal=null;
      fx.push({k:n,x:p.x,y:p.y,who:0});
      p.table=nextTable(p.table);api.sfx('pop');
    }else if(!p.dish && n>=p.stun && dist(p,counter)<39){
      p.walk=false;p.dish=true;p.kind=(shift+order)%3;goal=null;
      api.sfx('step');
    }
    snapshot(served);
    if(n===end){
      goal=null;pointer=null;
      if(shift+1<shifts){
        state='pause';inter=0;api.sfx('win');
      }else{
        state='done';draw(0);
        api.sfx(score>0?'win':'lose');
        api.finish(score,'自己送咗 '+direct+' 碟，分身幫手送咗 '+(score-direct)+' 碟，撞瀉咗 '+spills+' 次。',replay);
      }
    }
  }
  function replay(){
    if(dead || state!=='done')return Promise.resolve();
    return new Promise(resolve=>{
      resolveReplay=resolve;state='replay';n=replayStart;last=0;elapsed=0;draw(0);
      raf=requestAnimationFrame(loop);
    });
  }
  function loop(now){
    if(dead || state==='done')return;
    const dt=last?Math.min(.12,(now-last)/1000):0;last=now;
    if(state==='pause'){
      inter+=dt;
      if(inter>1.5){
        history.push(tape);shift++;newShift();elapsed=0;
        state='play';api.sfx('pop');
      }
    }else if(state==='play'||state==='replay'){
      elapsed+=dt;
      while(elapsed>=1/fps && (state==='play'||state==='replay')){
        elapsed-=1/fps;
        if(state==='play')tick();
        else{
          n++;
          for(const e of fx)if(e.k===n)api.sfx(e.bad?'hit':e.who?'step':'pop');
          if(n===end){
            draw(now);state='done';resolveReplay();resolveReplay=null;return;
          }
        }
      }
    }
    if(state==='done'||dead)return;
    draw(now);raf=requestAnimationFrame(loop);
  }
  function pos(e){
    const b=canvas.getBoundingClientRect();
    return [(e.clientX-b.left)*400/b.width,(e.clientY-b.top)*600/b.height];
  }
  function move(e){
    if(state!=='play'||e.pointerId!==pointer)return;
    const [x,y]=pos(e), target=p.dish?tables[p.table]:counter;
    goal=Math.abs(x-target[0])<52 && y-target[1]>-70 && y-target[1]<45
      ?target:[clamp(x,24,376),clamp(y,177,492)];
  }
  function down(e){
    if(e.button>0||pointer!==null)return;
    if(state==='intro'){
      const [x,y]=pos(e);
      if(y<466 || x<12 || x>388)return;
      e.preventDefault();state='play';elapsed=0;last=0;api.sfx('pop');return;
    }
    if(state!=='play')return;
    e.preventDefault();pointer=e.pointerId;
    if(canvas.setPointerCapture)canvas.setPointerCapture(pointer);
    move(e);
  }
  function up(e){if(e.pointerId===pointer)pointer=null}
  const listeners={pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up};
  const oldTouch=canvas.style.touchAction;
  canvas.style.touchAction='none';
  for(const name in listeners)canvas.addEventListener(name,listeners[name]);
  newShift();draw(0);raf=requestAnimationFrame(loop);
  return {destroy(){
    dead=true;cancelAnimationFrame(raf);
    for(const name in listeners)canvas.removeEventListener(name,listeners[name]);
    canvas.style.touchAction=oldTouch;
    if(resolveReplay){resolveReplay();resolveReplay=null}
  }};
};
