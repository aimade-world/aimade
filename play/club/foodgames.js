;(() => {
'use strict';
const PI=Math.PI, TAU=PI*2, clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mix=(a,b,q)=>a+(b-a)*q, smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x));
const ink='#39271d', cream='#fff6d9', red='#cb362a', jade='#136e60', gold='#ffd353';
const skins=[['#136e60','#0c4c45','#8edab7'],['#ca4334','#872922','#ffaf85'],
             ['#3266a0','#1d4472','#91cdf1'],['#87569e','#5a356e','#e7bae7']];
function register(id,title,unit,create){
window.Games[id]=function(canvas,api){
  const ctx=canvas.getContext('2d'), [accent,dark,light]=skins[api.skin&3];
  let c=ctx, seed=(api.seed>>>0)^({tower:918734,tea:230495,dimsum:583938}[id]);
  function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  const sound=s=>api.sfx(s);
  function fill(f,b,w){
    if(f){c.fillStyle=f;c.fill()}
    if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}
  }
  function R(x,y,w,h,r,f,b=ink,z=2){
    c.beginPath();c.roundRect(x,y,w,h,r);fill(f,b,z);
  }
  function E(x,y,w,h,f,b=ink,z=2,a=0){
    c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);fill(f,b,z);
  }
  function O(x,y,r,f,b=ink,z=2){E(x,y,r,r,f,b,z)}
  function L(x,y,u,v,f=ink,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);fill(null,f,w);
  }
  function Q(x,y,u,v,i,j,f=ink,w=2){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(u,v,i,j);fill(null,f,w);
  }
  function P(points,f,b=ink,w=2){
    c.beginPath();for(const p of points)c.lineTo(...p);c.closePath();fill(f,b,w);
  }
  function T(s,x,y,z,f=ink,b=null,w=3,max=390){
    c.font='900 '+z+'px "PingFang HK","Microsoft JhengHei","Noto Sans TC",sans-serif';
    c.textBaseline='middle';c.textAlign='center';
    if(b){c.lineWidth=w;c.strokeStyle=b;c.strokeText(s,x,y,max)}
    c.fillStyle=f;c.fillText(s,x,y,max);
  }
  function grad(y,h,...cols){
    const g=c.createLinearGradient(0,y,0,y+h);
    cols.forEach((f,i)=>g.addColorStop(i/(cols.length-1),f));return g;
  }
  function at(x,y,scale,angle,fn){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);fn();c.restore();
  }
  function star(x,y,r,col=gold){
    const pts=[];
    for(let i=0;i<10;i++){
      const a=PI*i/5-PI/2,v=i%2?.5:1;
      pts.push([x+r*v*Math.cos(a),y+r*v*Math.sin(a)]);
    }
    P(pts,col,ink,1.4);L(x-1,y-r*.38,x+1,y-r*.18,cream,1.6);
  }
  function shine(x,y,r,col=cream){
    at(x,y,r,0,()=>{c.beginPath();c.moveTo(0,-1);
      for(let i=0;i<4;i++){c.quadraticCurveTo(.09,-.09,1,0);c.rotate(PI/2)}
      fill(col,null,0)});
  }
  function face(x,y,r,happy=false){
    at(x,y,r,0,()=>{
      for(const k of [-1,1]){
        E(15*k,4,5,3,'#f68055',null);
        if(happy)Q(9*k-3,.5,9*k,-5,9*k+3,.5,ink,2.5);
        else{E(k*9,-1,2.3,3.3,ink,null);O(k*9-.4,-2,.7,'#fff',null)}
      }
      Q(-3.5,3,0,happy?11:8,3.5,3,ink,2.2);
    });
  }
  function confetti(x,y,t){
    if(t<0||t>1)return;
    c.save();c.globalAlpha=1-t*t;
    for(let i=0;i<17;i++){
      const a=i*2.4,d=32+t*(60+i*3);
      at(x+d*Math.sin(a),y+d*.5*Math.cos(a)-t*(1-t)*111,1,a+t*6,
        ()=>R(-2,-4,5,9,1,[red,gold,accent,'#fff8ca'][i%4],null));
    }c.restore();
  }
  function tag(x,y,w,text,col=accent,fg=cream,size=16){
    R(x-w/2,y-15,w,32,10,ink);
    R(x-w/2,y-18,w,32,10,col);
    T(text,x,y,size,fg,null,0,w-10);
  }
  function cache(draw){
    const canvas=document.createElement('canvas');
    canvas.width=800;canvas.height=1200;
    c=canvas.getContext('2d');c.scale(2,2);c.lineCap=c.lineJoin='round';
    draw();c=ctx;return canvas;
  }
  function heart(x,y,full){
    at(x,y,1,0,()=>{
      c.beginPath();c.moveTo(0,10);
      c.bezierCurveTo(-3,7,-16,-1,-9,-8);
      c.quadraticCurveTo(-4,-12,0,-6);c.quadraticCurveTo(5,-12,9,-8);
      c.bezierCurveTo(16,-1,3,7,0,10);fill(full?'#ff6c60':dark,ink,1.8);
      if(full)E(-5,-4,2,1.4,'#ffe5bc',null,0,-.6);
    });
  }
  function hud(s,replaying){
    R(-4,-4,408,62,3,dark,ink,3);R(-3,-4,406,56,3,accent,ink,2);
    for(let i=0;i<3;i++)heart(22+i*25,26,i<s.life);
    T(replaying?'精彩重播':title,200,28,20,cream,null,0,196);
    R(306,8,85,36,12,dark,ink,1.5);
    T(s.score+' '+unit,348,28,18,gold);
  }
  function footer(s,top,sub,col=accent){
    R(-6,510,412,96,4,dark,ink,3);
    R(10,517,380,75,14,ink);
    R(10,514,380,75,14,cream,ink,2.7);
    for(const x of [31,369])star(x,537,8);
    T(top,200,538,21,col,null,0,320);
    T(sub,200,570,15,ink,null,0,360);
  }
  const s={score:0,life:3,t:0,phase:'idle',final:false};
  let pending=null,replaying=false,resolveReplay=null,dead=false,stopped=false;
  let raf=0,last=0,elapsed=0,pointer=null,replayTime=0;
  const tape=[];
  function finish(summary){if(!pending){s.final=true;pending={summary,until:s.t+1.25}}}
  const game=create({ctx,s,accent,dark,light,rnd,shuffle,sound,finish,R,E,O,L,Q,P,T,grad,at,star,shine,face,confetti,tag,cache,footer});
  function paint(a){
    c.save();c.setTransform(2,0,0,2,0,0);c.lineCap=c.lineJoin='round';
    c.drawImage(game.bg,0,0,400,600);
    game.draw(a);
    hud(a,replaying);
    c.restore();
  }
  function remember(){
    tape.push(JSON.parse(JSON.stringify(s)));
    if(tape.length>314)tape.shift();
  }
  function loop(ts){
    if(dead||stopped)return;
    const dt=last?Math.min(.12,Math.max(0,(ts-last)/1000)):0;
    last=ts;
    if(replaying){
      replayTime+=dt;
      paint(tape[Math.round((tape.length-1)*Math.min(1,replayTime/5.2))]);
      if(replayTime>=5.2){
        stopped=true;replaying=false;
        const resolve=resolveReplay;resolveReplay=null;resolve();return;
      }
    }else{
      elapsed+=dt;
      while(elapsed>=1/60){
        elapsed-=1/60;s.t+=1/60;game.step(1/60);
        if(s.phase!=='idle')remember();
      }
      paint(s);
      if(pending&&s.t>=pending.until){
        stopped=true;pointer=null;
        api.finish(s.score,pending.summary,replay);return;
      }
    }
    raf=requestAnimationFrame(loop);
  }
  function replay(){
    if(dead||!stopped||replaying||!tape.length)return Promise.resolve();
    return new Promise(resolve=>{
      resolveReplay=resolve;replaying=true;stopped=false;replayTime=0;last=0;
      paint(tape[0]);raf=requestAnimationFrame(loop);
    });
  }
  function down(e){
    if(dead||pending||replaying||pointer!==null||e.button>0)return;
    e.preventDefault();pointer=e.pointerId;
    if(canvas.setPointerCapture)canvas.setPointerCapture(pointer);
    const b=canvas.getBoundingClientRect();
    game.down(400*(e.clientX-b.left)/b.width,600*(e.clientY-b.top)/b.height);
  }
  function up(e){
    if(e.pointerId!==pointer)return;
    pointer=null;
    if(game.up&&!pending)game.up();
  }
  const handlers={pointerdown:down,pointerup:up,pointercancel:up,lostpointercapture:up};
  const oldTouch=canvas.style.touchAction;
  canvas.style.touchAction='none';
  for(const k in handlers)canvas.addEventListener(k,handlers[k]);
  paint(s);raf=requestAnimationFrame(loop);
  return {destroy(){
    dead=true;cancelAnimationFrame(raf);
    for(const k in handlers)canvas.removeEventListener(k,handlers[k]);
    canvas.style.touchAction=oldTouch;
    if(resolveReplay){resolveReplay();resolveReplay=null}
  }};
};
}
register('tower','菠蘿包疊疊樂','個',({ctx:c,s,accent,dark,light,rnd,sound,finish,R,E,O,L,Q,P,T,grad,at,star,shine,face,confetti,tag,cache,footer})=>{
  const bg=cache(()=>{
    R(0,0,400,600,0,grad(58,420,'#144951','#428987','#f6ab63'),null);
    for(let i=0;i<35;i++)shine((i*97)%400,92+(i*47)%194,i%3+2,'#fff4b8');
    O(310,165,56,'#fff1a526',null);O(310,165,44,'#ffe49a',null);O(310,165,38,'#fff0bc',null);
    for(const [x,y,k] of [[22,156,.85],[248,222,.66],[118,199,.45]]){
      at(x,y,k,0,()=>{
        L(-48,0,47,0,'#f8ddb563',5);L(-39,-9,27,-9,'#f8ddb563',6);
        Q(-10,-12,12,-51,27,-12,'#f8ddb563',5);
      });
    }
    for(let layer=0;layer<2;layer++){
      for(let i=-1;i<10;i++){
        const x=i*48+layer*17,y=272+layer*89+((i*31+layer*55+198)%99);
        const tone=layer?'#174448':'#346966';
        R(x,y,47,250,2,tone,null);
        R(x+12,y-12,20,15,2,tone,null);L(x+19,y-28,x+19,y,tone,2);
        for(let j=0;j<7;j++)for(let k=0;k<3;k++){
          R(x+6+k*13,y+7+j*17,7,9,1,(i+j*17+k*3)%4===1?'#ffce7d':'#6aaca084',null);
        }
      }
    }
    for(let k=0;k<2;k++){
      const x=k?353:10,y=k?255:201;
      R(x+3,y+5,34,115,5,'#242d31');R(x,y,34,115,5,k?'#166557':'#b33432');
      R(x+3,y+3,28,109,3,null,'#ffc96e',1.2);
      [...(k?'新鮮出爐':'港式餅家')].forEach((a,j)=>T(a,x+17,y+20+j*25,19,'#ffeeb0'));
    }
    for(let i=0;i<12;i++){
      const f=i%2?cream:'#e05842';
      R(i*35-10,47,35,39,14,f);R(i*35-10,47,35,26,0,f,null);
      L(i*35-10,58,i*35-10,72,ink,1.7);
    }
    R(0,56,400,7,0,'#6936205c',null);
  });
  function bun(x,y,angle,squash,happy,kind){
    at(x,y,1,angle,()=>{
      c.scale(1+.25*squash,1-squash);
      R(-61,-9,122,35,17,grad(-9,35,'#f69a42','#ae4e1a'),ink,2.8);
      Q(-50,14,0,29,50,14,'#ffbb52',2);
      if(kind%3===1){
        P([[-51,3],[8,20],[52,6],[6,-5]],'#ffde51',ink,2.2);
        L(-29,6,7,15,'#fff19b',3);
      }
      function cap(){
        c.beginPath();c.moveTo(-63,1);
        c.bezierCurveTo(-62,-20,-38,-39,0,-39);
        c.bezierCurveTo(40,-39,62,-21,63,1);
        c.bezierCurveTo(61,18,-58,19,-63,1);c.closePath();
      }
      cap();c.fillStyle=grad(-38,52,'#fff395','#ffbe35','#dd7120');c.fill();
      c.save();c.clip();
      for(let k=-4;k<=4;k++)for(let j of [-1,1]){
        Q(k*26,-48,k*28+22*j,-16,k*25+55*j,18,'#c2661f',3.5);
        Q(k*26,-50,k*28+22*j,-18,k*25+55*j,16,'#ffe178',1.5);
      }
      E(0,-4,29,15,'#ffbd3c',null);
      c.restore();cap();c.strokeStyle=ink;c.lineWidth=2.8;c.stroke();
      E(-24,-29,11,3,'#fff7ba',null,0,-.28);O(-40,-20,2.7,'#fff3a7',null);
      face(0,-5,1.25,happy);
    });
  }
  Object.assign(s,{stack:[],x:200,y:145,v:0,vx:0,angle:0,omega:0,cam:0,
    phase0:0,age:0,perfect:0,note:'',roll:0,goal:0,
    speed:1.63,hitY:433,side:1});
  function base(a){return 433-a.score*49+a.cam}
  function support(a){
    return a.stack.length?a.stack[a.stack.length-1].x+Math.sin(a.angle)*Math.min(225,42*a.stack.length):200;
  }
  function next(){
    s.phase='move';s.age=0;s.side=rnd()<.5?-1:1;
    s.phase0=s.side*1.38;s.speed=Math.min(4.15,1.62+s.score*.134+rnd()*.19);
    s.x=200+122*Math.sin(s.phase0);s.y=143;s.roll=0;
  }
  function down(){
    if(!['idle','move'].includes(s.phase))return;
    s.phase='drop';s.age=0;s.v=42;s.vx=122*s.speed*Math.cos(s.phase0)*.055;
    s.hitY=base(s);s.roll=0;sound('step');
  }
  function step(dt){
    s.age+=dt;
    const goalCam=Math.max(0,s.score*49-224);
    s.cam=mix(s.cam,goalCam,1-Math.exp(-10*dt));
    s.omega+=(-64*(s.angle-s.goal)-5.6*s.omega)*dt;s.angle+=s.omega*dt;
    if(['idle','move'].includes(s.phase)){
      s.phase0+=s.speed*dt;
      s.x=200+122*Math.sin(s.phase0);s.y=144+5*Math.sin(s.phase0*2);
    }else if(s.phase==='drop'){
      s.v+=1540*dt;s.y+=s.v*dt;s.x+=s.vx*dt;
      if(s.y>=base(s)){
        const target=support(s),dx=s.x-target;
        s.y=base(s);s.age=0;s.hitY=s.y;
        const lean=clamp(s.goal*.61+dx*.00072,-.083,.083);
        const overhang=s.stack.slice(-3).reduce((sum,q)=>sum+q.dx,dx);
        if(Math.abs(dx)>80-s.score*.76||Math.abs(overhang)>159){
          s.phase='fall';s.life--;s.side=dx>=0?1:-1;
          s.v=-172;s.vx=158*s.side;s.omega=-.22*s.side;
          s.note=Math.abs(dx)>65?'接唔住！':'太斜喇！';sound('hit');
          if(s.life===0)finish('疊到 '+s.score+' 個菠蘿包，正中 '+s.perfect+' 次。');
        }else{
          s.stack.push({x:s.x-Math.sin(s.angle)*Math.min(225,42*(s.score+1)),dx,kind:s.score});
          s.score++;s.phase='land';s.goal=lean;s.omega+=dx*.006;
          const exact=Math.abs(dx)<13;if(exact)s.perfect++;
          s.note=exact?'正中！ +1':Math.abs(dx)>52?'好險！ +1':'接到！ +1';
          sound(exact?'win':'pop');
          if(s.score>=20){s.note='滿載！';finish('疊滿 20 個菠蘿包，正中 '+s.perfect+' 次！')}
        }
      }
    }else if(s.phase==='fall'){
      s.v+=1510*dt;s.y+=s.v*dt;s.x+=s.vx*dt;s.roll+=s.side*dt*6.8;
      if(s.age>.9&&!s.final)next();
    }else if(s.phase==='land'&&s.age>.47&&!s.final)next();
  }
  function draw(a){
    const y=base(a),seat=support(a),holding=a.phase==='idle'||a.phase==='move';
    c.save();c.beginPath();c.rect(0,58,400,456);c.clip();
    const cam=a.cam;
    if(cam<92){
      at(0,cam,1,0,()=>{
        R(-5,452,410,85,3,'#c15237',ink,3);
        for(let i=0;i<20;i++)R(i*22,454,11,65,0,'#ef9263',null);
        for(let i=0;i<4;i++)R(0,458+i*20,400,10,0,'#ffdd9c75',null);
        E(203,472,111,18,'#6f382973',null);
        E(200,463,110,19,'#b6d6c5',ink,3);
        E(200,456,112,18,cream,ink,3);
        E(200,456,94,12,null,accent,2.8);
      });
    }
    if(holding){
      const tx=a.x+122*a.speed*Math.cos(a.phase0)*.055*Math.sqrt(Math.max(8,y-a.y)/770);
      c.save();c.setLineDash([3,8]);L(tx,a.y+31,tx,y+2,'#fff7cebf',2.8);c.restore();
      E(tx,y+17,47,6,'#23141335',null);
      L(seat-60,y+23,seat+60,y+23,'#c8ff97',3);
      for(const k of [-1,1])L(seat+k*60,y+16,seat+k*60,y+23,'#c8ff97',3);
      L(a.x,46,a.x,a.y-45,ink,9);L(a.x-1,46,a.x-1,a.y-45,'#eda04e',4);
      for(const k of [-1,1]){
        Q(a.x,a.y-51,a.x+k*68,a.y-55,a.x+k*61,a.y+3,ink,10);
        Q(a.x,a.y-51,a.x+k*68,a.y-55,a.x+k*61,a.y+3,'#c7d6cc',5);
      }
      O(a.x,a.y-51,10,accent,ink,2.6);O(a.x,a.y-51,4,gold,ink,1.3);
    }
    for(let j=Math.max(0,a.stack.length-7);j<a.stack.length;j++){
      const q=a.stack[j],x=q.x+Math.sin(a.angle)*Math.min(225,42*(j+1));
      const peak=a.phase==='land'&&j===a.stack.length-1;
      bun(x,433-j*49+cam,a.angle+q.dx*.0007,peak?.18*Math.sin(Math.min(1,a.age*4.5)*PI):0,peak,q.kind);
    }
    if(a.phase!=='land'){
      if(a.phase==='drop')for(const k of [-1,1])L(a.x+42*k,a.y-44,a.x+43*k,a.y-69,'#fff6c8c0',3);
      bun(a.x,a.y,a.roll,0,false,a.score);
    }
    if(a.phase==='land'){
      confetti(a.x,a.hitY-9,a.age);
      tag(200,118,146,a.note,accent,cream,19);
    }
    if(a.phase==='fall')tag(200,124,150,a.note,red,cream,19);
    c.restore();
    if(a.final)footer(a,a.life?'廿個包，出爐！':'個包跌咗落地！','總共 '+a.score+' 個　·　正中 '+a.perfect+' 次',a.life?accent:red);
    else if(a.phase==='fall')footer(a,'仲有 '+a.life+' 次機會','等下一個包對準先撳。',red);
    else footer(a,a.phase==='idle'?'撳一下，放低個包！':'對準下面，再撳一下','疊滿 20 個就贏　·　太偏會跌落嚟');
  }
  return {bg,step,draw,down};
});
register('tea','奶茶七分滿','杯',({ctx:c,s,accent,dark,light,rnd,sound,finish,R,E,O,L,Q,P,T,grad,at,star,shine,face,confetti,tag,cache,footer})=>{
  const bg=cache(()=>{
    R(0,0,400,600,0,'#49847c',null);
    for(let y=54;y<=451;y+=39)for(let x=-20;x<410;x+=44){
      R(x,y,42,37,3,grad(y,38,'#b9e1c7','#8bc6ac'),null);
      L(x+4,y+3,x+36,y+3,'#e5f6d7',1.3);
    }
    R(-4,406,408,136,0,grad(406,85,'#f8bf72','#e58e42'),ink,3);
    for(let j=0;j<6;j++)L(0,421+j*17,400,421+j*17,'#b7642a',1.6);
    for(let i=0;i<9;i++)L(i*65-87,514,200+(i-4)*44,407,'#c37432',1.3);
    R(-5,488,410,31,2,'#955130');R(-3,485,406,9,2,'#ffcb77');
    R(-12,170,425,20,2,'#6b4027');R(-12,167,425,11,2,'#efb660');
    for(const x of [35,91,310,367]){
      const f=x<60||x>320?accent:red;
      R(x-19,108,38,59,7,f,ink,2.3);
      R(x-20,104,40,10,4,'#fff1b7',ink,2);
      R(x-19,121,38,34,1,cream,ink,1.3);
      T(x<200?'茶':'奶',x,139,20,f);L(x-13,118,x-13,106,'#ffffff8a',2.5);
    }
    for(let k=0;k<2;k++){
      const x=k?350:22,y=330;
      at(x,y,1,0,()=>{
        for(let i=0;i<3;i++){
          const o=i*23;
          R(-17,o,46,25,7,cream,ink,2.1);
          E(6,o+1,23,7,'#efdbae',ink,2);
          E(6,o+1,17,4,null,'#c39757',1.3);
          L(-15,o+15,27,o+15,red,2);
        }
      });
    }
    E(200,460,140,22,'#71382055',null);
    E(201,451,137,24,'#c7dcd1',ink,2.5);
    E(201,444,138,25,cream,ink,2.8);
    E(201,444,124,20,null,accent,2);
    R(127,41,145,57,10,dark,ink,3);
    R(136,41,127,55,12,'#67857b',ink,2.3);
    R(179,71,42,49,7,grad(71,49,'#ffd566','#b06929'),ink,2.6);
    R(171,89,58,20,7,'#f4bb58',ink,3);
    L(180,94,214,94,'#ffe598',3);
    E(200,120,21,7,'#784122',ink,2);
    E(200,119,14,3.9,'#371e13',null);
    for(const k of [-1,1]){
      L(200+k*91,63,200+k*91,82,ink,2.3);
      O(200+k*91,85,4,gold,ink,2);
    }
  });
  Object.assign(s,{aim:.70,tol:.085,rate:.34,age:0,liquid:0,foam:0,open:0,
    travel:.285,total:0,perfect:0,ok:false,over:false,held:0});
  function next(){
    let aim=s.aim;
    for(let i=0;i<12&&Math.abs(aim-s.aim)<.095;i++)aim=(9+Math.floor(rnd()*10))*.05;
    s.aim=aim;s.age=0;s.liquid=0;s.foam=0;s.open=0;s.held=0;s.phase='ready';
    s.tol=Math.max(.039,.085-s.score*.0042);
    s.rate=.325+Math.min(.18,s.score*.016)+rnd()*.047;
    s.travel=.255+rnd()*.075;s.over=false;
  }
  function down(){
    if(s.phase!=='idle'&&s.phase!=='ready')return;
    s.phase='pour';s.age=0;s.held=0;sound('step');
  }
  function up(){
    if(s.phase!=='pour')return;
    if(s.age<.115){
      s.phase='tap';s.age=0;s.open=0;s.liquid=0;s.foam=0;return;
    }
    s.held=s.age;s.phase='settle';s.age=0;sound('pop');
  }
  function finishCup(){
    s.total++;s.age=0;s.phase='judge';
    const gap=Math.abs(s.liquid+s.foam-s.aim);
    s.ok=gap<=s.tol+1e-9;
    if(s.ok){
      s.score++;if(gap<=.016)s.perfect++;
      sound(gap<=.016?'win':'pop');
    }else{s.life--;sound('hit')}
    if(s.score>=12||!s.life)finish('斟啱 '+s.score+' 杯，當中 '+s.perfect+' 杯啱啱好！');
  }
  function step(dt){
    s.age+=dt;
    if(s.phase==='tap'&&s.age>.65){s.phase='ready';s.age=0}
    if(s.phase==='pour'||s.phase==='settle'){
      const pouring=s.phase==='pour';
      const total=pouring?s.age:s.held+s.age;
      const arrived=Math.max(0,Math.min(pouring?s.age:s.held,total-s.travel));
      s.liquid=arrived*s.rate;
      s.foam=.043*(1-Math.exp(-arrived*2.8));
      s.open=clamp(total/s.travel,0,1);
      if(pouring&&s.liquid+s.foam>1.015){s.held=s.age;s.phase='settle';s.age=0}
      if(s.liquid+s.foam>1)s.over=true;
      if(s.phase==='settle'&&s.age>s.travel+.3)finishCup();
    }else if(s.phase==='judge'&&s.age>1.3&&!s.final)next();
  }
  const bottom=438,capacity=215;
  function silhouette(){
    c.beginPath();c.moveTo(101,219);c.lineTo(122,426);
    c.quadraticCurveTo(124,444,145,445);c.lineTo(255,445);
    c.quadraticCurveTo(276,444,278,426);c.lineTo(299,219);c.closePath();
  }
  function draw(a){
    const on=a.phase==='pour'||a.phase==='settle',judged=a.phase==='judge';
    const f=Math.min(1,a.liquid+a.foam),y=bottom-capacity*f,top=bottom-capacity*a.aim;
    const w=88+f*12;
    const wave=on&&a.liquid>0?Math.sin(a.t*19)*3:Math.sin(a.t*3)*.8;
    const total=Math.min(100,Math.round((a.liquid+a.foam)*100));
    const label=Math.round(a.aim*100)+'%';
    c.save();
    if(judged&&!a.ok&&a.age<.26)c.translate(Math.sin(a.age*72)*5,0);
    c.save();silhouette();c.fillStyle='#fffaf0ba';c.fill();c.clip();
    R(90,219,220,233,0,grad(218,220,'#fffbdf5c','#ffe6b95c'),null);
    if(a.liquid>0){
      R(96,y+2,210,246,0,grad(y,217,'#e39a50','#b8632a','#9a4e23'),null);
      for(let i=0;i<9;i++){
        const x=129+i*18,v=y+8+((i*13+Math.floor(26*a.t))%57);
        E(x,v,2.5+(i%2),2,'#f9d28a63',null);
      }
      E(200,y+a.foam*capacity,w,9,'#c27938',null);
      E(200,y+4,w+3,12,'#ffdc94','#a15b28',1.5);
      E(200,y,w+1,11,'#fff0be',null);
      E(200,y,w-7,7,'#dda265',null);
      for(let i=-5;i<=5;i++){
        const r=4.2+(i+6)%3,py=y-1+Math.sin(i*1.4+a.t*4)*1.6;
        O(200+i*15,py,r,'#fff6cf','#f5d8a0',1);
      }
      if(on&&a.liquid>0)E(200,y+wave,17,4.5,'#a05a2b',null);
    }
    const lo=bottom-capacity*(a.aim+a.tol),hi=bottom-capacity*(a.aim-a.tol);
    R(88,lo,220,hi-lo,0,'#a7fc8060',null);
    L(88,lo,312,lo,'#3d9554',1.7);L(88,hi,312,hi,'#3d9554',1.7);
    c.setLineDash([8,7]);L(90,top,310,top,dark,2.8);c.setLineDash([]);
    L(113,229,131,424,'#ffffffac',7);L(286,238,273,371,'#ffffff93',3);
    c.restore();silhouette();c.strokeStyle=ink;c.lineWidth=3.3;c.stroke();
    E(200,220,99,15,'#fffeee5a',ink,3);
    E(200,220,91,10,null,'#fff6dc',2.6);
    Q(128,436,200,453,273,436,'#e3edce',5);
    for(let i=1;i<=9;i++){
      const y0=bottom-i*.1*capacity,x0=276+i*2;
      L(x0-11,y0,x0-2,y0,ink,i%2?1.7:2.4);
    }
    if(on&&a.open>0){
      const tail=a.phase==='pour'?0:clamp(a.age/a.travel,0,1);
      const upper=121+tail*tail*(y-121),lower=121+a.open*a.open*(y-121);
      if(lower>upper+1){
        const x=200+Math.sin(a.t*20);
        P([[x-10,upper],[x+10,upper],[204,lower],[196,lower]],'#b96026','#8a4921',1.3);
        L(x-4,upper,x-2,lower,'#f8ac59',3);
        if(a.open===1){
          for(let i=0;i<5;i++){
            const t=(a.t*3.7+i*.23)%1;
            O(199+(i%2?1:-1)*(13+22*t),y-t*(1-t)*85,2.2+t,'#ffe295','#bd7233',.9);
          }
        }
      }
    }else if(!judged){
      E(200,126+Math.sin(a.t*4),5,6,'#ae5724',ink,1.6);
      O(199,125,1.6,'#ffcd68',null);
    }
    if(a.over){
      for(let k of [-1,1]){
        L(200+95*k,220,200+88*k,274,'#bc5e26',9);
        O(200+88*k,275,5,'#bc5e26',null);
        E(200+91*k,446,29,8,'#b7622a','#934321',1);
      }
    }
    R(163,382,74,41,17,cream,ink,2.4);
    R(168,387,64,31,14,light,dark,1.6);
    face(200,401,1.28,judged&&a.ok);
    c.restore();
    P([[293,top],[315,top-11],[315,top+11]],dark,ink,1.6);
    tag(351,top+2,80,label,dark,cream,18);
    if(f>0){
      tag(51,y+4,73,(a.over?'滿瀉':total+'%'),judged&&!a.ok?red:'#ffdd64',judged&&!a.ok?cream:ink,16);
      P([[87,y-6],[101,y],[87,y+6]],gold,ink,1.8);
    }
    const prompt=a.aim===.7?'七分滿':label;
    if(judged){
      const text=a.ok?Math.abs(a.liquid+a.foam-a.aim)<=.016?'啱啱好！':'斟得靚！':a.over?'瀉晒喇！':f<a.aim?'斟少咗！':'斟多咗！';
      tag(200,166,158,text,a.ok?accent:red,cream,21);
      if(a.ok)confetti(200,172,a.age);
      footer(a,a.final?(a.life?'十二杯，收工！':'今日收檔喇！'):a.ok?'成功！ +1 杯':'差 '+Math.abs(Math.round(100*(a.liquid+a.foam-a.aim)))+'%，再嚟過',
        a.final?'斟啱 '+a.score+' 杯　·　完美 '+a.perfect+' 杯':'目標 '+label+'　·　你斟咗 '+Math.round(100*(a.liquid+a.foam))+'%',a.ok?accent:red);
    }else{
      tag(66,79,118,'目標 '+prompt,gold,ink,16);
      tag(333,79,113,'第 '+(a.total+1)+' 杯',accent,cream,16);
      footer(a,a.phase==='tap'?'撳耐少少先！':a.phase==='pour'?'放手就會停！':a.phase==='settle'?'等奶茶落晒…':'撳住斟奶茶，放手停！',
        '預早放手，連奶泡斟到綠線內　·　目標 12 杯');
    }
  }
  return {bg,down,up,step,draw};
});
register('dimsum','點心記憶王','籠',({ctx:c,s,accent,dark,light,rnd,shuffle,sound,finish,R,E,O,L,Q,P,T,grad,at,star,shine,face,confetti,tag,cache,footer})=>{
  const bg=cache(()=>{
    R(0,0,400,600,0,'#922d25',null);
    for(let i=-11;i<12;i++){
      L(i*38,56,i*38+453,509,'#a94033',1.7);
      L(i*38,56,i*38-453,509,'#a94033',1.7);
    }
    for(let i=0;i<11;i++)for(let j=0;j<12;j++)shine(i*38,56+j*38,3,'#ffce6959');
    R(6,132,388,371,30,'#6d201e',ink,2.7);
    R(6,126,388,371,30,grad(127,370,'#f2a744','#e68439','#ce5b27'),ink,2.6);
    R(12,132,376,359,26,'#ab4627','#ffcf78',2.4);
    R(17,137,366,349,22,'#d97437',ink,1.8);
    for(let i=0;i<11;i++){
      const y=152+i*31;
      L(23,y,377,y,'#bf5929',1.2);
      for(let j=0;j<6;j++){
        const x=j*54+36;
        Q(x,y+10,x+22,y+5,x+42,y+11,'#f29b4e61',2);
        Q(x+5,y+19,x+14,y+23,x+31,y+17,'#9a4b2242',1.7);
      }
    }
    for(const x of [24,376])for(const y of [144,480])O(x,y,4.4,gold,ink,1.6);
  });
  const names=['蝦餃','燒賣','叉燒包','蛋撻','春卷','小豬包','菜餃','芝麻球','紅豆糕'];
  function dish(i,x,y,k){
    at(x,y,k,0,()=>{
      E(2,6,32,24,'#80431a42',null);
      if(i===0){
        for(let j of [1,-1]){
          at(j*8,-j*10,.9,j*.34,()=>{
            E(0,2,29,15,'#ffd5b6',ink,2.6);
            E(0,0,25,11,'#ffa285',null);
            c.beginPath();c.moveTo(-29,0);c.bezierCurveTo(-20,-28,22,-25,29,0);
            c.quadraticCurveTo(0,-9,-29,0);c.fillStyle='#fff7db';c.fill();
            c.strokeStyle=ink;c.lineWidth=2;c.stroke();
            for(let u=-2;u<=2;u++)Q(u*8,-12+u*u,u*6-4,-9,u*8,-2,'#c99771',1.7);
            Q(-21,3,0,20,22,1,'#fff7e7',4);
          });
        }
      }else if(i===1){
        for(const [x,y] of [[-15,-10],[15,-9],[0,15]]){
          at(x,y,1,0,()=>{
            R(-16,-11,32,24,7,'#eea528',ink,1.8);
            for(let j=-1;j<=1;j++)L(9*j,-5,9*j,10,'#ffde4e',3);
            const pts=[];
            for(let j=0;j<20;j++)pts.push([(j%2?14:18)*Math.cos(j*PI/10),-7+(j%2?10:14)*Math.sin(j*PI/10)]);
            P(pts,'#ffdf69',ink,1.8);E(0,-7,11,7,'#ff9363','#b85e28',1.3);
            O(-4,-9,3,'#fa4b28','#993b21',1.1);O(2,-7,3.5,'#8cbb42','#4d6026',1.4);
          });
        }
      }else if(i===2){
        E(0,0,32,29,grad(-29,58,'#fffef2','#fff7d8','#e5bf8b'),ink,2.5);
        for(let j=0;j<9;j++)at(0,-6,1,j*TAU/9,()=>Q(2,0,10,-8,4,-18,'#d8ac79',2.2));
        O(0,-7,6,'#f38772','#a3442a',1.6);O(-1,-9,1.8,'#ffe7af',null);
        face(0,10,.8);
      }else if(i===3){
        let pts=[];
        for(let j=0;j<40;j++)pts.push([(j%2?30:34)*Math.cos(j*PI/20),(j%2?26:30)*Math.sin(j*PI/20)]);
        P(pts,'#d87620',ink,2.5);E(0,-2,28,24,'#ffc731','#8d451e',2);
        E(0,-4,24,21,grad(-25,42,'#ffe774','#ffb718'),'#ef8c1c',1.7);
        E(-9,-16,8,3,'#fff9b2',null,0,-.4);face(0,2,1.05,true);
      }else if(i===4){
        at(0,0,1,-.46,()=>{
          for(const [x,y] of [[-5,-16],[5,16],[0,0]]){
            R(x-30,y-9,60,19,8,grad(y-9,19,'#fff0a2','#ffc455','#c87221'),ink,2);
            E(x+23,y,6,8,'#be6829',ink,1.4);E(x+23,y,3,4,'#84a137',null);
            L(x-17,y-7,x-7,y+7,'#c37122',1.6);L(x-24,y-3,x-18,y-3,'#ffefbb',2);
          }
        });
      }else if(i===5){
        E(0,1,30,28,grad(-25,55,'#fff2dd','#ffc3c6','#e68283'),ink,2.4);
        for(let k of [-1,1]){
          E(k*20,-19,12,9,'#f58a90',ink,2,k*.42);
          O(k*12,-2,3,ink,null);E(k*19,8,5,3,'#ff8983',null);
        }
        E(0,10,11,8,'#fe9293',ink,2);E(-4,10,1.7,3,ink,null);E(4,10,1.7,3,ink,null);
      }else if(i===6){
        for(let j of [-1,1]){
          at(j*12,2,1,j*.3,()=>{
            E(0,0,15,30,grad(-30,60,'#dcff89','#83bf49','#418340'),ink,2.4);
            L(0,-22,0,24,'#366431',1.8);
            for(let k=-1;k<=1;k++){
              Q(0,k*11,6,k*11,11,k*11-8,'#effea3',1.7);
              Q(0,k*11,-6,k*11,-11,k*11-8,'#effea3',1.7);
            }
          });
        }
      }else if(i===7){
        for(let j=0;j<3;j++)at((j-1)*16,j===1?13:-12,1,j,()=>{
          O(0,0,18,grad(-18,36,'#ffdb66','#cc6b22'),ink,2);
          for(let l=0;l<17;l++)E(Math.cos(2.4*l)*Math.sqrt(12*l),Math.sin(2.4*l)*Math.sqrt(12*l),2.3,1.2,'#fff0bc',null,0,l);
        });
      }else{
        R(-28,-24,56,50,9,'#a94c58',ink,2);
        for(let j=0;j<3;j++)R(-28,-15+13*j,56,5,1,'#ffe2ba',null);
        R(-28,-26,56,27,7,'#f8ab9e',ink,2);
        for(let j=-1;j<=1;j++){
          E(15*j,-14,j?5:7,4,'#93313a',ink,1.4,j*.4);
          E(15*j-1,-15,2,1,'#ffafa0',null);
        }
      }
    });
  }
  function basket(x,y,r,type,closed,hilite,num,t){
    at(x,y,r/50,0,()=>{
      E(3,10,49,45,'#5a281456',null);
      E(0,4,48,45,'#b46b28',ink,2.6);
      E(0,0,48,44,'#e7a644',ink,2.5);
      E(0,0,42,38,'#a75c20','#7b471b',2);
      E(0,2,39,35,'#ffe29a',ink,1.8);
      for(let j=-2;j<=2;j++){
        const b=Math.sqrt(33*33-j*j*121);
        L(j*11,-b,j*11,b,'#db9d4c',3);
      }
      E(0,2,35,31,'#fff2bd','#cf8b3b',1.5);
      if(closed<1) {
        dish(type,0,1,.94);
        for(const k of [-1,1]){
          Q(k*20,-27,k*16+Math.sin(t*3)*7,-36,k*20,-46+Math.sin(t*4+k)*3,'#fff7deaa',3.7);
        }
      }
      if(closed>.001){
        c.save();c.globalAlpha*=Math.min(1,closed*1.6);
        at(0,-4-(1-closed)*31,1+.13*(1-closed),0,()=>{
          E(0,3,48,44,'#b6712c',ink,2.4);
          E(0,-1,48,44,grad(-45,88,'#ffdf84','#e8ae4c','#cf8136'),ink,2.6);
          E(0,-2,40,36,'#f4bb52','#8d4f21',2);
          c.save();c.clip();
          for(let j=-7;j<=7;j++){
            L(-49,j*12-49,49,j*12+49,'#ae672a',2);
            L(-49,j*12+49,49,j*12-49,'#b1702b',2);
            L(-49,j*12-47,49,j*12+51,'#ffdf8b',2.4);
          }
          c.restore();
          for(const k of [-1,1])for(const b of [-1,1])L(k*30,b*26,k*35,b*30,'#93501d',2);
          E(0,1,19,17,accent,ink,2.1);E(0,-1,18,16,cream,ink,1.6);
          T(num,0,.5,18,dark);
        });
        c.restore();
      }
      if(hilite)E(0,0,51,47,null,hilite,4);
    });
  }
  function configure(){
    const count=s.score<2?4:s.score<6?6:9;
    s.count=count;s.items=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,count);
    s.target=s.items[Math.floor(rnd()*count)];s.picked=-1;
    s.show=2.4-.065*s.score;s.limit=Math.max(3.6,6.3-.25*s.score);
    s.swaps=[];s.idx=0;
    const N=1+Math.floor(s.score/3),special=Math.floor(rnd()*N);
    const forecast=s.items.slice();
    for(let i=0;i<N;i++){
      const a=i===special?forecast.indexOf(s.target):Math.floor(rnd()*count);
      const b=(a+1+Math.floor(rnd()*(count-1)))%count;
      s.swaps.push([a,b]);[forecast[a],forecast[b]]=[forecast[b],forecast[a]];
    }
    s.duration=.85-Math.min(.37,.032*s.score);s.age=0;
  }
  configure();
  function pos(a,n){
    const cols=a.count===4?2:3,rows=a.count/cols,dx=cols===2?169:121,dy=rows===2?167:117;
    return [200+(n%cols-(cols-1)/2)*dx,312+(Math.floor(n/cols)-(rows-1)/2)*dy];
  }
  function radius(a){return a.count===4?68:a.count===6?56:52}
  function mark(n){
    s.picked=n;s.ok=s.items[n]===s.target;s.age=0;s.phase='result';
    if(s.ok){s.score++;sound('win')}else{s.life--;sound('hit')}
    if(s.score>=12||s.life===0)finish('認啱 '+s.score+' 籠點心，最後一輪有 '+s.count+' 籠。');
  }
  function down(x,y){
    if(s.phase==='idle'){s.phase='memorize';s.age=0;sound('pop');return}
    if(s.phase!=='pick')return;
    for(let n=0;n<s.items.length;n++){
      const [u,v]=pos(s,n);
      if(Math.hypot(x-u,(y-v)*1.06)<radius(s)+3){mark(n);return}
    }
  }
  function change(phase){s.phase=phase;s.age=0}
  function step(dt){
    s.age+=dt;
    if(s.phase==='memorize'&&s.age>=s.show){change('close');sound('step')}
    else if(s.phase==='close'&&s.age>.52)change('swap');
    else if(s.phase==='swap'&&s.age>=s.duration){
      const [a,b]=s.swaps[s.idx++];
      [s.items[a],s.items[b]]=[s.items[b],s.items[a]];sound('step');
      change(s.idx===s.swaps.length?'pick':'swap');
    }else if(s.phase==='pick'&&s.age>s.limit)mark(-1);
    else if(s.phase==='result'&&s.age>1.5&&!s.final){configure();change('memorize');sound('pop')}
  }
  function draw(a){
    const play=a.phase==='pick',right=a.items.indexOf(a.target),result=a.phase==='result';
    const swinging=a.phase==='swap'&&a.swaps[a.idx],rad=radius(a);
    const open=['idle','memorize'].includes(a.phase);
    const closed=open?0:a.phase==='close'?smooth(a.age/.37):1;
    R(18,65,364,55,16,'#5c251f');
    R(18,62,364,54,16,cream,ink,2.6);
    dish(a.target,61,89,.69);
    T('搵出',119,91,18,dark);T(names[a.target],184,91,23,red);
    R(257,72,112,34,11,accent,ink,1.8);
    T(play?'仲有 '+Math.max(0,Math.ceil(a.limit-a.age))+' 秒':result?(a.ok?'叻叻！':'睇清楚'):'第 '+(a.score+1)+' 關',313,91,16,cream);
    function drawOne(i){
      let [x,y]=pos(a,i),lift=1,n=i+1;
      if(swinging&&swinging.includes(i)){
        const u=smooth(a.age/a.duration),mid=Math.sin(u*PI);
        const [tx,ty]=pos(a,swinging[0]===i?swinging[1]:swinging[0]);
        const d=Math.hypot(tx-x,ty-y),off=mid*Math.min(51,.37*d);
        x=mix(x,tx,u)-(ty-y)/d*off;
        y=mix(y,ty,u)+(tx-pos(a,i)[0])/d*off;
        x=clamp(x,46,354);y=clamp(y,177,444);
        lift=1+.06*mid;n='•';
      }
      let lid=closed,hue=null;
      if(result&&(i===right||i===a.picked)){
        lid=1-smooth(a.age/.31);hue=i===right?'#baff64':'#ff5549';
      }
      if(i===right&&open)hue='#fff5b5';
      basket(x,y,rad*lift,a.items[i],lid,hue,n,a.t);
      if(result&&i===right){
        star(x+rad*.58,y-rad*.65,13);
        if(a.ok)confetti(x,y,a.age);
      }
    }
    for(let i=0;i<a.count;i++)if(!swinging||!swinging.includes(i))drawOne(i);
    if(swinging)for(let i of swinging)drawOne(i);
    if(a.phase==='memorize'||play){
      const w=360*(1-clamp(a.age/(play?a.limit:a.show),0,1));
      R(18,496,364,9,4,ink,null);if(w>0)R(20,498,w,5,2,w<80?'#ff7761':gold,null);
    }
    if(result){
      footer(a,a.final?(a.life?'十二關過晒喇！':'今日飲到呢度！'):a.ok?'搵到喇！ +1 籠':a.picked===-1?'夠鐘喇！':'開錯籠喇！',
        names[a.target]+' 喺 '+(right+1)+' 號位　·　你搵到 '+a.score+' 籠',a.ok?accent:red);
    }else if(a.phase==='idle')footer(a,'撳一下開始，記住位置！','睇實邊兩籠換位，搵返'+names[a.target]+'　·　過 12 關');
    else if(open)footer(a,'記實'+names[a.target]+'喺邊度！','就嚟冚蓋，睇住發光嗰籠。');
    else if(play)footer(a,'撳開裝住'+names[a.target]+'嗰籠！','撳一下揭曉，揀啱就過關。');
    else footer(a,'睇實，換緊位！','換位 '+Math.min(a.idx+1,a.swaps.length)+' / '+a.swaps.length+'　·　停低先可以揀');
  }
  return {bg,step,draw,down};
});
})();
