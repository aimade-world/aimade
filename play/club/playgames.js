/* Three games share a logical 400 × 600 canvas and a short, in-memory action replay.
   Only compact game states are retained. No frame capture, audio or network access. */
(()=>{
'use strict';
const ink='#302338',cream='#fff4d4',white='#fffbee',gold='#ffd348',green='#087465',red='#d8392b';
const skins=['#128575','#e34a32','#3c74b5','#905ab0'];
const tau=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const mix=(a,b,f)=>a+(b-a)*f,ease=v=>(v=clamp(v),v*v*(3-2*v));
function mount(canvas,api,factory){
  let c=canvas.getContext('2d'),seed=api.seed>>>0;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const color=skins[api.skin&3];
  function paint(fill,stroke,w=1.7){
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
  }
  function box(x,y,w,h,r,f,b=ink,z){
    c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,b,z)
  }
  function oval(x,y,u,v,f,b=ink,z,a=0){
    c.beginPath();c.ellipse(x,y,u,v,a,0,tau);paint(f,b,z)
  }
  function path(p,f,b=ink,z){
    c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
    if(f)c.closePath();paint(f,b,z)
  }
  const line=(p,b=ink,z=2)=>path(p,null,b,z);
  function arc(x,y,r,a,b,col=ink,z=1.7){c.beginPath();c.arc(x,y,r,a,b);paint(null,col,z)}
  function grad(y0,y1,...colors){
    let g=c.createLinearGradient(0,y0,0,y1);
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
  }
  function text(s,x,y,n,f=ink,b=null,z=3,max=380){
    c.textAlign='center';c.textBaseline='middle';
    c.font='900 '+n+'px "Noto Sans HK","PingFang HK","Microsoft JhengHei",sans-serif';
    if(b){c.strokeStyle=b;c.lineWidth=z;c.strokeText(s,x,y,max)}
    c.fillStyle=f;c.fillText(s,x,y,max)
  }
  function banner(s,x,y,n,f=cream){
    text(s,x,y+2,n,ink,ink,6);text(s,x,y,n,f,ink,5.5)
  }
  function motif(x,y,size,shade=gold){
    c.beginPath();c.moveTo(x,y-size);
    for(let k=1;k<8;k++){
      const a=k*tau/8,r=(k%2?.27:1)*size;c.lineTo(x+Math.sin(a)*r,y-Math.cos(a)*r)
    }
    c.closePath();paint(shade,ink,1.1);
  }
  function capsule(x,y,w,h,s,n,fill=cream,fg=ink){
    box(x-w/2,y-h/2,w,h,h/2,fill,ink,2.4);
    text(s,x,y-.5,n,fg,null,1,w-14)
  }
  function button(x,y,w,h,s,n=21,bg=red,active=false){
    box(x,y+5,w,h,13,ink,ink,2.7);
    const v=active?4:0;
    box(x,y+v,w,h,13,bg,ink,2.7);
    line([x+12,y+v+5,x+w-12,y+v+5],'#fff8cd59',2.5);
    text(s,x+w/2,y+v+h/2,n,bg===cream||bg===gold?ink:white)
  }
  function intro(a,b,cta){
    box(12,458,376,132,20,ink);
    box(12,453,376,132,20,cream,ink,3);
    text(a,200,477,20,green);text(b,200,503,15,ink,null,0,354);
    button(64,522,272,48,cta,23);
    motif(91,546,10);motif(309,546,10)
  }
  function heart(x,y,lit){
    c.save();c.translate(x,y);
    c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-20,-4,-7,-14,0,-6);
    c.bezierCurveTo(7,-14,20,-4,0,9);c.closePath();
    paint(lit?'#ff6150':'#514259',lit?'#ffb173':'#827188',1.3);
    if(lit)oval(-5,-3,2,1.4,'#ffe7b6',null);
    c.restore()
  }
  function header(label,score,unit,lives){
    box(-3,-4,406,62,0,ink);
    box(10,9,119,38,10,gold,null);
    text(label,69.5,28,17,ink,null,0,107);
    text(score+' '+unit,201,28,24,cream,null,0,117);
    for(let i=0;i<3;i++)heart(309+i*29,28,i<lives)
  }
  function chips(x,y,age,good){
    if(age<0||age>.72)return;
    const q=age/.72;
    c.save();c.globalAlpha=1-q*q;
    for(let i=0;i<11;i++){
      const a=i*2.39,r=16+q*(36+i*6);
      c.save();c.translate(x+Math.cos(a)*r,y+Math.sin(a)*r+70*q*q-41*q);c.rotate(i+age*7);
      box(-2,-3.4,4.2,7,1,good?[gold,'#67d9c1','#fe7a4f'][i%3]:i%2?'#f87547':cream,ink,.9);c.restore()
    }
    c.restore()
  }
  function sky(){
    box(0,0,400,255,0,grad(30,233,'#38b3dc','#9ce5eb','#ffebaa'),null);
    oval(291,95,34,34,'#fff9a746',null);oval(291,95,23,23,'#fff6a8',null);
    for(let [x,y,r] of [[120,99,.88],[262,125,.72],[364,85,.76],[20,121,.81]]){
      c.save();c.translate(x,y);c.scale(r,r);
      oval(-19,-1,14,10,white,null);oval(-2,-6,17,16,white,null);oval(17,-1,14,11,white,null);
      box(-41,-1,85,10,6,white,null);box(-25,13,45,2,1,white,null);c.restore()
    }
  }
  // Build a crisp static layer on demand, then restore the live context.
  function backdrop(fn,w=400,h=600){
    const image=document.createElement('canvas'),live=c;
    image.width=w*2;image.height=h*2;c=image.getContext('2d');
    c.scale(2,2);c.lineJoin=c.lineCap='round';fn(c);c=live;
    return (x=0,y=0)=>c.drawImage(image,x,y,w,h)
  }
  const state={phase:'intro',t:0,clock:0,score:0,lives:3};
  const kit={get ctx(){return c},rand,color,box,oval,path,line,arc,grad,text,banner,motif,capsule,button,
    intro,header,chips,sky,backdrop,sound:kind=>api.sfx(kind)};
  const game=factory(kit,state);
  const history=[];
  let dead=false,last=null,raf=0,mode='live',replayTime=0,resolveReplay,seek=0,contact=null;
  function draw(s,replaying=false){
    c.save();c.setTransform(2,0,0,2,0,0);c.lineJoin=c.lineCap='round';
    game.draw(s);
    if(replaying)capsule(200,28,115,36,'精彩重播',17,red,white);
    c.restore();
  }
  function replay(){
    if(dead||mode!=='done'||!history.length)return Promise.resolve();
    return new Promise(resolve=>{
      resolveReplay=resolve;mode='replay';replayTime=0;seek=0;last=null;
      draw(history[0],true);raf=requestAnimationFrame(loop);
    })
  }
  function loop(ms){
    if(dead||mode==='done')return;
    let dt=last===null?0:clamp((ms-last)/1000,0,.22);last=ms;
    if(mode==='replay'){
      replayTime+=dt;
      const start=history[0].t,end=history[history.length-1].t;
      const span=clamp(end-start,4.1,6.15);
      const t=start+(end-start)*clamp(replayTime/span);
      while(seek+1<history.length&&history[seek+1].t<=t+.00001)seek++;
      draw(history[seek],true);
      if(replayTime>span+.22){
        mode='done';resolveReplay();resolveReplay=null;return
      }
    }else{
      state.clock+=dt;
      if(state.phase!=='intro'){
        state.t+=dt;game.tick(state,dt);
        if(!history.length||state.t-history[history.length-1].t>=.026||state.phase==='ended'){
          history.push({...state});
          while(history.length>1&&history[1].t<state.t-6.08)history.shift()
        }
      }
      draw(state);
      if(state.phase==='ended'){
        mode='done';api.finish(state.score,game.summary(state),replay);return
      }
    }
    raf=requestAnimationFrame(loop)
  }
  function start(){
    last=null;game.start(state);api.sfx('pop');
  }
  function pos(e){
    const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*400/b.width,(e.clientY-b.top)*600/b.height]
  }
  function down(e){
    if(e.button>0||dead||mode!=='live'||contact)return;
    const [x,y]=pos(e);e.preventDefault();
    if(state.phase==='intro'){if(y>=452)start();return}
    if(game.swipe){
      contact={id:e.pointerId,x,y};
      if(canvas.setPointerCapture)canvas.setPointerCapture(e.pointerId);
    }
    game.input(state,x,y)
  }
  function swipe(e){
    if(!contact||contact.id!==e.pointerId||mode!=='live')return;
    const [x,y]=pos(e),dx=x-contact.x,dy=y-contact.y;
    if(Math.hypot(dx,dy)>24)game.swipe(state,dx,dy);
  }
  function up(e){if(contact?.id===e.pointerId){swipe(e);contact=null}}
  function cancel(e){if(contact?.id===e.pointerId)contact=null}
  function key(e){
    if(dead||mode!=='live'||e.repeat||document.querySelector('dialog[open]')||document.activeElement?.tagName==='BUTTON')return;
    if(state.phase==='intro'&&['Enter','Space'].includes(e.code)){e.preventDefault();start();return}
    if(state.phase!=='intro'&&game.key?.(state,e.code))e.preventDefault()
  }
  const handlers={pointerdown:down,pointermove:swipe,pointerup:up,pointercancel:cancel,lostpointercapture:cancel};
  const touch=canvas.style.touchAction;
  canvas.style.touchAction='none';
  for(const [type,fn] of Object.entries(handlers))canvas.addEventListener(type,fn);
  window.addEventListener('keydown',key);
  draw(state);raf=requestAnimationFrame(loop);
  return {destroy(){
    dead=true;cancelAnimationFrame(raf);
    for(const [type,fn] of Object.entries(handlers))canvas.removeEventListener(type,fn);
    window.removeEventListener('keydown',key);canvas.style.touchAction=touch;
    if(resolveReplay){resolveReplay();resolveReplay=null}
  }}
}
function tram(K,S){
  const {rand,color,box,oval,path,line,arc,grad,text,banner,motif,capsule,button,intro,header,chips,sky,backdrop,sound}=K;
  const c=K.ctx;
  function estate(g,x,y,w,h,wall,store,label){
    box(x,y,w,h,0,wall,ink,1.3);
    box(x+w-8,y,8,h,0,'#542a4254',null);
    const cols=Math.max(2,Math.floor(w/16)),step=(w-5)/cols;
    for(let b=y+5;b<y+h-35;b+=23){
      for(let i=0;i<cols;i++){
        const a=x+i*step+3;
        box(a,b,step-4,12,.5,'#416079','#673e42',.8);
        path([a,b,a+step-4,b,a,b+10],'#9fded571',null);
        line([a,b+4,a+step-4,b+4],wall,1);
        if((b+i)%2===0){box(a+1,b+10,8,5,.5,'#ffe8b7',ink,.65);oval(a+4,b+12.5,1.7,1.7,'#755a58',null)}
      }
      box(x,b+16,w,3,0,'#613c3833',null);line([x,b+15,x+w,b+15],'#ffe4ba',1);
    }
    const by=y+h;
    box(x,by-34,w,34,0,store,ink,1.1);
    box(x+3,by-18,w-6,17,0,'#425062',ink,1);
    for(let i=6;i<w-6;i+=9)box(x+i,by-15,5,11,0,'#ffbd5b',null);
    text(label,x+w/2,by-26,Math.min(12,(w-2)/label.length),cream);
    for(let a=0;a<w-4;a+=6)box(x+a,by-21,6,6,1.4,a%12?cream:store,ink,.55)
  }
  const city=backdrop(g=>{
    sky();
    path([0,122,58,132,118,109,169,130,195,127,230,136,325,103,400,118,400,181,0,181],'#87bbb0',null);
    for(let a=84,i=0;a<326;a+=13,i++){
      const h=29+i*17%31;box(a,175-h,12,h,0,i%2?'#6996a9':'#7ca6b2',null);
      for(let j=178-h;j<171;j+=6)line([a+1,j,a+9,j],'#cff0d080',1.8)
    }
    box(198,100,18,74,3,'#55778e',null);box(201,91,12,40,3,'#55778e',null);
    for(let i=201;i<215;i+=4)line([i,100,i,164],'#96bfd1',1.5);
    for(let y=112;y<166;y+=22)line([198,y,215,y],'#385770',1.7);
    box(0,167,400,350,0,grad(166,490,'#9e9996','#847d83','#716777'),null);
    for(let d of [-1,1]){
      const v=d===1?400:0;
      path([200+45*d,167,v,245,v,465,200+61*d,167],'#e8bf94',ink,1);
      line([200+56*d,167,v,436],'#ffdd67',2.1);
      line([200+58*d,167,v,414],'#ffdd67',1.5);
    }
    estate(g,114,113,35,68,'#f1a273','#ad3a28','茶樓');
    estate(g,254,104,37,79,'#c6bd8f','#21646c','冰室');
    estate(g,69,74,51,135,'#b0cee1','#318489','新記五金');
    estate(g,288,83,55,122,'#da9b89','#ba3b27','小食皇');
    estate(g,-9,30,83,214,'#f2b983','#b63934','得意百貨');
    estate(g,330,35,78,210,'#a6cdbe','#287173','茶餐廳');
    for(const [x,y,s,bg,fg] of [[53,82,'餅家','#d44231','#fff1b1'],[108,123,'藥房','#257e73','#fff5a1'],[311,68,'港島茶樓','#be332e','#ffec96']]){
      const w=23,h=19*s.length+9;
      line([x-8,y+7,x+32,y+7],ink,2);line([x-8,y+h-6,x+32,y+h-6],ink,2);
      box(x+3,y+3,w,h,3,ink);box(x,y,w,h,3,bg);
      box(x+2,y+2,w-4,h-4,2,null,fg,.9);
      for(let i=0;i<s.length;i++)text(s[i],x+w/2,y+13+i*19,16,fg);
    }
    for(let s of [-1,1]){
      line([200+s*183,262,200+s*183,71,200+s*107,92],ink,3.3);
      line([200+s*78,194,200+s*78,123,200+s*35,133],ink,1.8);
      line([200+s*102,45,200+s*28,157],ink,1.6);
      line([200+s*118,45,200+s*28,157],ink,1);
      for(let k of [-1,1]){
        const x=200+s*27+k*8,X=200+s*125+k*32;
        line([x,167,X,497],'#3a3544',5.7);line([x,167,X,497],'#d6c8b6',2.35);
      }
    }
    line([15,75,130,106,270,106,385,75],ink,1.7);
    line([122,123,167,133,233,133,278,123],ink,1.3)
  });
  function tramCar(x,y,rot,clock,hurt){
    c.save();c.translate(x,y);c.rotate(rot);
    oval(0,1,55,9,'#2a203b71',null);
    line([-9,-123,-23,-154,-15,-172],ink,3.2);
    line([-5,-123,-18,-154,-12,-172],ink,1.6);
    line([-26,-172,-2,-172],ink,3.2);
    box(-31,-8,62,12,4,'#232236');box(-43,-121,86,115,8,color,ink,3);
    box(-43,-121,86,68,7,cream,ink,2);
    box(-47,-124,94,10,5,'#6a4930',ink,2.2);
    box(-45,-124,90,4,2,'#e8aa59',null);
    box(-21,-137,42,15,4,cream,ink,2.3);text('118',0,-129,13,ink);
    for(let y of [-110,-60]){
      box(-39,y,78,34,3,'#944b29',ink,1.4);
      for(let j=-1;j<=1;j++){
        const x=25*j;
        box(x-11,y+2.5,22,27,1.7,grad(y,y+32,'#243c5f','#77b0c5'),ink,1);
        if(j!==0||y===-110){
          oval(x,y+22,7,7,ink,null);
          oval(x,y+24,5.7,4.6,'#ffc691',null);
          for(let s of [-1,1])oval(x+s*2.5,y+23.5,1,1.3,ink,null);
        }
        path([x-10,y+4,x+7,y+4,x-10,y+20],'#eefcff3d',null);
        line([x-11,y+11,x+11,y+11],'#603c2f',1.6)
      }
    }
    box(-45,-77,90,17,1.5,color,ink,1.7);
    box(-33,-75,66,13,1.6,ink,null);text('堅 尼 地 城',0,-68.5,10.5,'#ffe69c');
    box(-40,-28,80,2,0,'#ffec95',null);
    for(let j of [-1,1]){
      oval(j*32,-17,5,5,hurt?'#fff07a':'#fe5632',ink,1.8);
      oval(j*32-1,-19,1.5,1.2,cream,null);
      line([j*41,-61,j*49,-60,j*51,-46],ink,2);
      box(j*51-2,-52,5,10,1.5,'#6f96ae');
    }
    text('叮 叮',0,-17,12,white);
    box(-44,-8,88,5,2,'#55403f',ink,1.9);
    if(hurt){
      const d=2*Math.sin(clock*17);
      for(let j=0;j<4;j++)oval(-33+j*21,-135-(j%2)*11+d,9,10,'#fff4ce',ink,1.3);
      banner('哎呀！',0,-150,21,gold)
    }
    c.restore()
  }
  function works(x,y,k){
    c.save();c.translate(x,y);c.scale(k,k);
    oval(0,0,39,7,'#3c223d62',null);
    for(let j of [-1,1]){
      box(j*23-3,-44,6,43,1,'#eb802b',ink,2.1);box(j*23-8,-4,16,6,2,ink);
      oval(j*23,-44,5.5,5.5,'#ffcb39',ink,2);
      oval(j*23-2,-46,2,2,white,null)
    }
    box(-34,-36,68,23,3,'#ffce39',ink,2.6);
    for(let j=0;j<4;j++){
      const x=-32+j*15;
      path([x,-15,x+9,-34,x+17,-34,x+8,-15],ink,null)
    }
    oval(0,-42,14,14,red,ink,2.2);
    box(-9,-45,18,6,2,white,null);
    c.restore()
  }
  function person(x,y,k,clock,index){
    c.save();c.translate(x,y);c.scale(k,k);
    oval(0,1,17,4,'#3c223d66',null);
    for(let s of [-1,1])line([s*5,-16,s*5,-2,s*7,-2],ink,5);
    line([7,-24,16,-23,19,-32+4*Math.sin(clock*8+index)],ink,7);
    line([7,-24,16,-23,19,-32+4*Math.sin(clock*8+index)],'#ffc79a',3.7);
    box(-10,-28,20,18,5,[gold,'#ff8ca4','#8fdbfb'][index%3],ink,2);
    line([-8,-20,-14,-13],ink,5);oval(-14,-12,3,3,'#ffc389');
    if(index%3===1)oval(-5,-50,7,6,ink);
    oval(0,-36,14,14,ink);oval(0,-33,12.5,11,'#ffce9a',ink,1.7);
    path([-12,-40,-5,-46,7,-46,13,-38,6,-41,4,-39,2,-42,-6,-38,-5,-41],ink,null);
    for(let s of [-1,1])oval(s*5,-34,1.7,2.2,ink,null);
    arc(0,-31,3,.05,3.1,ink,1.5);c.restore()
  }
  function group(x,y,k,id,t){
    const count=id.people;
    for(let i=0;i<count;i++){
      const dx=(i-(count-1)/2)*23*k;
      person(x+dx,y+(i%2)*5*k,k*(count>1?.83:1),t,i)
    }
    const a=clamp(k,.75,1.1);
    capsule(x,y-70*k,56*a,23*a,'+'+count+' 人',14*a,gold);
  }
  function makeRows(){
    let rows=[],previous=1,repeat=0;
    for(let i=0;i<512;i++){
      const lane=i===0?-1:repeat>0?-previous:rand()>.5?1:-1;
      repeat=lane===previous?repeat+1:0;
      previous=lane;
      rows.push({lane,people:1+Math.floor(3*rand())})
    }
    return rows
  }
  const rows=makeRows(),row=n=>rows[n%rows.length];
  Object.assign(S,{lane:-1,pos:-1,wave:0,progress:.14,age:10,hit:false,award:0,passes:0,flash:0});
  function input(s,x){
    if(s.phase!=='play')return;
    const dir=x<200?-1:1;
    if(dir!==s.lane){s.lane=dir;sound('step')}
  }
  function tick(s,dt){
    s.age+=dt;s.pos=mix(s.pos,s.lane,clamp(dt*14));
    if(s.phase==='crash'){if(s.age>.88){s.phase='ended';sound('lose')}return}
    const rate=1/(.61+1.31*Math.exp(-s.wave*.083));
    s.progress+=dt*rate;
    if(s.progress>=1){
      const current=row(s.wave);
      s.hit=current.lane!==s.lane;s.award=s.hit?0:current.people;s.flash=current.lane;
      s.progress-=1;s.age=0;s.wave++;
      if(s.hit){
        s.lives--;sound('hit');if(s.lives===0)s.phase='crash';
      }else{s.passes++;s.score+=current.people;sound('pop')}
    }
  }
  function draw(s){
    const demo=s.phase==='intro',hurt=s.hit&&s.age<.48;
    city();
    for(let j=0;j<9;j++){
      const a=((s.progress*4+j)%9)/9,b=a*a,y=169+b*300;
      line([200,y,200,y+2+18*b],'#ffecba96',1+3*b);
      for(let side of [-1,1]){
        const x=200+side*(27+94*b);
        line([x-4-9*b,y,x+4+9*b,y],'#493d4766',1+1.7*b)
      }
    }
    const rx=200+91*s.pos;
    const jig=hurt?Math.sin(s.age*50)*4:1.3*Math.sin(s.clock*8);
    if(s.phase!=='crash'){
      const a=demo?.78:s.progress,b=.42*a+.58*a*a;
      const level=row(s.wave),x=level.lane*(29+44*b),y=185+b*138,k=.45+.66*b;
      const scale=demo?1.11:k;
      group(200+x,y,scale,level,s.clock);
      works(200-x,y,scale)
    }
    tramCar(rx+jig,438+jig*.38,(s.lane-s.pos)*.075-jig*.004,s.clock,hurt);
    if(s.age<.73){
      const x=200+s.flash*74;
      chips(x,278,s.age,!s.hit);
      banner(s.hit?'撞到喇！':'+'+s.award+' 人',200,184-31*s.age,27,s.hit?'#ffa488':gold);
    }
    header('叮叮轉軌',s.score,'人',s.lives);
    if(demo){intro('左右轉軌，接人避路障','撳畫面左邊或者右邊轉軌，撞三次就收工。','開車喇！');return}
    box(-3,459,406,145,1,cream,ink,3);
    const msg=s.phase==='crash'?'今日收工！':s.hit&&s.age<.48?'小心路障！':'下一站　'+(row(s.wave).lane===-1?'左軌':'右軌')+'有乘客';
    text(msg,200,484,19,hurt?red:green);
    for(let j=0;j<2;j++){
      const selected=(j===1?1:-1)===s.lane;
      button(13+j*193,508,181,68,j?'右 軌':'左 軌',26,selected?gold:green,selected);
    }
  }
  return {draw,input,tick,start(s){s.phase='play'},
    key(s,key){if(key==='ArrowLeft'||key==='ArrowRight'){input(s,key==='ArrowLeft'?0:400);return true}},
    summary:s=>'沿途停咗 '+s.passes+' 次，接到 '+s.score+' 位乘客！'}
}
window.Games.tram=(canvas,api)=>mount(canvas,api,tram);
function keeper(K,S){
  const {rand,color,box,oval,path,line,arc,grad,text,banner,motif,capsule,button,intro,header,chips,sky,backdrop,sound}=K;
  const c=K.ctx;
  const ground=backdrop(g=>{
    sky();
    // Multicolour housing blocks, balconies, railings and distant trees.
    for(const [x,y,w] of [[-12,53,110],[100,83,105],[205,67,66],[275,48,125]]){
      box(x+5,y-8,w-20,10,1,'#e0b9a7',ink,1);
      box(x,y,w,183,0,'#f5ddaf','#5e514f',1.2);
      box(x+w-8,y+1,8,171,0,'#a28678',null);
      const col=Math.floor((w-12)/14);
      for(let j=0;j<9;j++){
        const h=j*17+y+2;
        box(x,h,w-8,17,0,['#eba183','#f7c483','#fada8b','#abbf79','#7ec3bc','#94aecf'][j%6],null);
        for(let i=0;i<col;i++){
          const a=x+5+14*i;
          box(a,h+4,10,9,0,'#4c6876','#66545d',.65);
          path([a,h+4,a+9,h+4,a,h+11],'#ffffff57',null);
          line([a+5,h+4,a+5,h+13],'#d8dcd1',.9);
          if((j+i)%4===0){
            box(a-1,h+10,8,4,0,'#efe4bd','#53444f',.7);oval(a+2,h+12,1.3,1.4,'#6a716a',null)
          }
          if((j*13+i*7)%11===0){
            line([a,h+11,a+11,h+11],'#5b424b',1);box(a+2,h+11,4,5,0,'#da504a',null);
          }
        }
        box(x,h+15,w-6,2,0,'#fae8c8',null);
      }
    }
    for(let i=0;i<18;i++){
      const x=i*24,y=176+12*Math.cos(i*1.73);
      oval(x,y,21,24,'#307a59','#3a584e',1.5);
      oval(x-3,y-11,17,14,'#68aa68',null);
      oval(x-8,y-18,9,5,'#a3c85d',null)
    }
    box(0,167,400,85,0,'#253b5766',null);
    for(let x=-50;x<=450;x+=14){
      line([x,167,x+55,226],'#364b5c7d',1);
      line([x,167,x-55,226],'#364b5c7d',1)
    }
    for(let x=12;x<405;x+=54)line([x,163,x,224],'#374753',3);
    line([0,166,400,166],'#394b52',3);
    box(0,227,400,254,0,grad(226,470,'#57afa0','#38947e','#208274'),null);
    box(0,221,400,13,0,'#bf6143','#544450',1.6);
    for(let i=0;i<19;i++){
      const x=i*22,y=210+i%3*2;
      box(x-8,y,17,12,5,[gold,'#c85647','#739dd6','#f5f2d1'][i%4],ink,1);
      oval(x,y-7,9,10,ink,ink,1);oval(x,y-5,8,7,'#ffcc96',ink,1.1);
      for(const v of [-1,1])oval(x+v*3,y-5,1,1.6,ink,null);
      if(i%2===1){line([x+6,y+3,x+12,y-10],ink,4);line([x+6,y+3,x+12,y-10],'#ffc390',2)}
    }
    box(138,124,124,36,5,'#fbdb86',ink,2.5);box(142,128,116,28,3,green,ink,1.5);
    text('街 坊 盃',200,142,18,cream);
    for(const j of [151,249])motif(j,142,6);
    // Hard court and a receding goal net.
    for(let j=0;j<7;j++)box(0,239+j*40,400,20,0,'#163b4310',null);
    for(let j=0;j<80;j++)line([(j*29)%390,244+j*53%216,(j*29)%390+5,244+j*53%216],'#18353919',1);
    line([0,344,400,344],white,4);
    line([-2,414,402,414],'#fff9d0',2.5);
    oval(200,439,5,3,white,null);
    path([29,183,371,183,371,345,29,345],'#152c4d62',null);
    path([29,183,371,183,336,202,64,202],'#f1e8ae44',null);
    path([29,345,65,300,335,300,371,345],'#173e5444',null);
    for(let i=0;i<=24;i++){
      const x=30+i*340/24,X=65+i*270/24;
      line([x,183,X,202,X,300,x,344],'#f4fff57f',1.15)
    }
    for(let i=0;i<10;i++)line([30,183+i*17.7,65,202+i*10.8,335,202+i*10.8,370,183+i*17.7],'#f4fff58c',1.1);
    for(const x of [30,370]){
      oval(x,345,12,5,'#1c474c94',null);
      line([x,345,x,183],ink,12);line([x,345,x,183],cream,8);line([x-2,345,x-2,183],'#fff',2);
      line([x,302,x,334],red,8)
    }
    line([30,183,370,183],ink,12);line([30,183,370,183],cream,8);line([30,181,370,181],'white',2)
  });
  function ball(x,y,size,spin){
    c.save();c.translate(x,y);c.rotate(spin);c.scale(size/16,size/16);
    oval(0,0,16,16,grad(-14,16,'#fffefa','#fef1d6','#b6becc'),ink,2.2);
    for(let i=0;i<5;i++){
      c.rotate(tau/5);
      line([0,-5,0,-12],ink,1.2);
      path([-4,-15,0,-16,4,-15,3,-12,0,-10,-3,-12],ink,null);
    }
    path([0,-6,6,-2,3.6,5,-3.6,5,-6,-2],ink,null);
    oval(-7,-7,3,1.4,'#ffffffb5',null,0,-.6);c.restore()
  }
  function glove(x,y,s){
    c.save();c.translate(x,y);c.scale(s,1);
    box(-6,-5,12,12,3,gold,ink,2);
    box(-8,-12,16,13,5,white,ink,1.8);
    oval(-7,-4,3.8,5,white,ink,1.5,-.4);
    for(let j=-1;j<2;j++)line([j*4-2,-11,j*4-2,-7],'#998169',.9);
    box(-5,1,10,3,1,color,null);
    c.restore()
  }
  function limb(points,col,w){
    line(points,ink,w+3.3);line(points,col,w)
  }
  function goalie(x,y,lean,jump,catching,miss,t){
    oval(x,343,29-10*jump,5.5,'#153b4c66',null);
    c.save();c.translate(x,y);c.rotate(lean*.72);
    for(let j of [-1,1]){
      const foot=13*j-lean*7;
      limb([6*j,16,14*j,23,foot,31-5*jump],'#20385c',7);
      box(foot-6,29-5*jump,14,7,3,gold,ink,1.8)
    }
    box(-15,-11,30,31,8,color,ink,2.3);
    path([-13,-6,0,-1,13,-6,13,-1,0,5,-13,-1],cream,null);
    box(-13,12,26,8,2,ink,null);text('1',0,5,11,white);
    for(let j of [-1,1]){
      let gx=j*(26-14*catching),gy=-7-19*jump-21*catching+2*Math.sin(t*6);
      if(miss){gx=19*j;gy=14}
      limb([11*j,-5,22*j,gy/2+4,gx,gy],color,7);
    }
    oval(0,-21,19,19,ink);oval(0,-17,18,16,'#ffcd94',ink,2.2);
    path([-17,-20,-18,-30,-14,-38,-10,-34,-5,-41,3,-37,12,-39,17,-27,15,-20,10,-28,5,-24,4,-27,-7,-23,-7,-27],ink,null);
    box(-19,-29,38,5,2,color,ink,1.5);box(-6,-28,11,2,1,cream,null);
    for(let j of [-1,1]){
      const a=7*j;oval(a,-17,2,3,ink,null);
      oval(11*j,-12,3,1.7,'#fa8366',null);
      line([a-3*j,miss?-23:-20,a+3*j,miss?-20:-23],ink,1.8);
    }
    if(miss)arc(0,-6,3,3.2,6.2);else arc(0,-11,3,.1,3);
    for(let j of [-1,1]){
      const gx=j*(26-14*catching),gy=-7-19*jump-21*catching+2*Math.sin(t*6);
      glove(miss?19*j:gx,miss?14:gy,j)
    }
    c.restore()
  }
  function striker(kick,n){
    c.save();c.translate(157+12*kick,432);
    oval(1,0,29,6,'#17444785',null);
    limb([-6,-18,-8,-8,-13,-1],ink,6);limb([6,-18,15,-11,21+kick*11,-3-kick*14],ink,6);
    box(-19,-4,13,6,2,cream);box(17+kick*11,-6-kick*14,14,6,2,cream);
    for(let j of [-1,1])limb([j*10,-29,j*22,-21-10*kick],'#f6b16d',5);
    box(-15,-34,30,23,6,'#d6452e',ink,2);
    text(9+n%3,0,-21,14,white);
    oval(-1,-44,17,16,'#54323b',ink,2.1);
    path([-16,-45,-20,-55,-13,-53,-10,-63,-4,-57,9,-63,14,-56,18,-49,7,-41,-2,-44,-10,-40],'#54323b',ink,1.5);
    line([-11,-52,-4,-55,2,-53],'#955246',2);
    c.restore()
  }
  function next(s){
    const dir=s.round===0?-1:Math.floor(rand()*3)-1;
    s.aim=dir;s.height=rand()<.46?236:275;
    s.flight=.46+.86*Math.exp(-s.round*.108);
    s.wind=.3+.53*Math.exp(-s.round*.082);
    s.age=0;s.pos=0;s.lane=0;s.phase='shot';
  }
  Object.assign(S,{round:0,aim:-1,lane:0,pos:0,height:238,age:0,hit:false,flight:1.25,wind:.74});
  function choose(s,q){
    if(s.phase!=='shot'||q===s.lane)return;
    s.lane=q;sound('step');
  }
  function tick(s,dt){
    s.age+=dt;
    if(s.phase==='shot'){
      s.pos=mix(s.pos,s.lane,clamp(dt*17));
      if(s.age>=s.wind+s.flight){
        s.pos=s.lane;s.hit=s.aim===s.lane;s.phase='result';s.age=0;
        if(s.hit){s.score++;sound('pop')}
        else{s.lives--;sound('hit')}
      }
    }else if(s.phase==='result'&&s.age>.82){
      if(!s.lives){s.phase='ended';sound('lose')}
      else{s.round++;next(s)}
    }
  }
  function draw(s){
    const demo=s.phase==='intro',feedback=s.phase==='result'||s.phase==='ended';
    const reveal=demo||s.age>=s.wind*.7||feedback;
    const q=feedback?1:clamp((s.age-s.wind)/s.flight);
    const dest=200+s.aim*111,dive=ease((q-.17)/.76),lift=dive*(feedback?1-ease(s.age/.56):1);
    const px=200+s.pos*104,py=307-(307-(s.height+30))*lift;
    const t=s.clock;
    ground();
    if(reveal&&!feedback){
      const r=26+Math.sin(t*10)*3;
      oval(dest,s.height,r+5,r+5,'#ffb92370',ink,2.1);
      oval(dest,s.height,r,r,null,gold,5);
      oval(dest,s.height,r-7,r-7,'#ffd53d33',white,1.5);
      for(let j of [-1,1]){
        line([dest+j*(r-6),s.height,dest+j*(r+6),s.height],white,3);
        line([dest,s.height+j*(r-6),dest,s.height+j*(r+6)],white,3)
      }
    }
    goalie(px,py,s.pos*lift,lift,feedback&&s.hit?1:0,feedback&&!s.hit,t);
    striker(Math.sin(Math.PI*clamp(q*2.2)),s.round);
    const fly=u=>[mix(201,dest,u)+s.aim*Math.sin(Math.PI*u)*19,mix(426,s.height,u)-Math.sin(Math.PI*u)*52];
    if(q>0&&!feedback){
      for(let j=8;j>0;j--){
        const [x,y]=fly(clamp(q-j*.013));
        oval(x,y,13-j,13-j,'#ffdc5988',null)
      }
    }
    let [bx,by]=fly(q);
    if(feedback){
      if(s.hit){bx=px+14*lift*s.pos;by=py-30}
      else{by=s.height+65*ease(s.age/.85)-18*Math.sin(s.age*8);bx=dest-s.aim*s.age*18}
      chips(dest,s.height,s.age,s.hit);
      banner(s.hit?'靚救！':'失咗一球！',200,116,33,s.hit?gold:'#ff9991');
    }
    ball(bx,by,18-q*6.5,q*6);
    if(!feedback&&!demo&&!reveal)capsule(200,104,117,34,'準備！',19,gold);
    header('屋邨神龍',s.score,'球',s.lives);
    if(demo){intro('睇實黃圈，撲走十二碼！','撳左、中、右，或者橫掃撲波。失三球完場。','開波喇！');return}
    box(-3,453,406,151,1,cream,ink,3);
    const lane=['左','中','右'][s.aim+1];
    const msg=feedback?(s.hit?'接實咗，繼續！':'差少少！'):reveal?('撲'+lane+'間！').replace('左間','左邊').replace('右間','右邊'):'睇實黃圈！';
    text(msg,200,479,21,feedback&&!s.hit?red:green);
    for(let j=0;j<3;j++){
      const chosen=s.lane===j-1;
      button(12+128*j,505,120,69,['左','中','右'][j],27,chosen?gold:green,chosen)
    }
  }
  return {draw,tick,start:next,input(s,x){choose(s,x<134?-1:x>266?1:0)},
    swipe(s,dx,dy){choose(s,Math.abs(dx)>Math.abs(dy)*.65?Math.sign(dx):0)},
    key(s,key){
      if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(key)){choose(s,key==='ArrowLeft'?-1:key==='ArrowRight'?1:0);return true}
    },
    summary:s=>'擋到 '+s.score+' 球十二碼，救出率 '+Math.round(100*s.score/(s.score+3))+'%。'}
}
window.Games.keeper=(canvas,api)=>mount(canvas,api,keeper);
function mahjong(K,S){
  const {rand,color,box,oval,path,line,arc,grad,text,banner,motif,capsule,button,intro,chips,backdrop,sound}=K;
  const c=K.ctx;
  const blue='#224c91',vermilion='#c93026',jade='#057055',felt='#006855',brass='#edb854';
  const table=backdrop(g=>{
    box(0,0,400,600,0,grad(0,600,'#6a3928','#b76d40','#74402c'),null);
    for(let j=0;j<8;j++){
      const x=j*57;
      line([x,0,x,600],'#5125376f',1.3);
      for(let a=x+2;a<x+56;a+=8)line([a,0,a+4,143,a-1,313,a+4,600],'#ffb04a39',1.4)
    }
    box(9,10,382,578,23,'#814327',ink,3);
    box(12,13,376,572,21,brass,'#fcf0ad',1);
    box(16,17,368,562,20,'#533630','#562c24',2);
    box(18,20,364,556,18,grad(20,576,'#064d43','#068671','#106856','#06463f'),ink,2.2);
    box(24,26,352,544,13,null,'#ffdb7866',1.3);
    for(let a=30;a<570;a+=5)line([21,a,377,a-1],'#07352b13',1);
    for(let j=0;j<4;j++){
      g.save();g.translate(j%2?379:21,j>1?576:20);
      g.scale(j%2?-1:1,j>1?-1:1);
      line([-13,25,-13,3,-7,-12,21,-12],ink,4);
      path([-13,24,-13,0,-9,-9,-1,-12,24,-12,20,-4,6,-3,-1,3,-5,20],brass,ink,1.7);
      oval(-6,-5,2.8,2.8,'#99532d',ink,1.2);
      g.restore()
    }
    for(let r=0;r<4;r++)oval(200,292,108+5*r,108+5*r,null,'#fff5bf17',1.5);
    for(let j=0;j<8;j++){
      const a=j*tau/8;
      oval(200+38*Math.sin(a),292+38*Math.cos(a),27,55,'#ddf38809','#e7ffc41f',1.8,-a)
    }
    text('喜',200,290,72,'#e2fdc120');
  });
  function flower(x,y,r,col){
    oval(x,y,r,r,cream,col,1.8);
    for(let i=0;i<8;i++){
      const a=i*tau/8;
      oval(x+.62*r*Math.sin(a),y+.62*r*Math.cos(a),.14*r,.27*r,col,null,0,-a)
    }
    oval(x,y,.25*r,.25*r,col,null)
  }
  function spots(count){
    if(count===1){
      flower(0,0,20,blue);flower(0,0,10,jade);
      oval(0,0,4,4,vermilion,null);return
    }
    if(count===2){flower(0,-14,11,jade);flower(0,14,11,blue);return}
    if(count===3){flower(11,-21,9,blue);flower(0,0,9,vermilion);flower(-11,21,9,jade);return}
    if(count===4||count===5){
      for(let x of [-12,12])for(let y of [-18,18])flower(x,y,8.7,x*y<0?jade:blue);
      if(count===5)flower(0,0,8,vermilion);
      return
    }
    for(let x of [-11,11])for(let i=0;i<4;i++)flower(x,-24+i*16,6.8,blue);
  }
  function bamboo(x,y,h,col){
    c.save();c.translate(x,y);
    box(-2.6,-h/2,5.2,h,2.5,col,null);
    for(let j of [-1,0,1])box(-4,j*(h/2-2)-1.6,8,3.2,1.5,col,null);
    line([-1.1,-h/2+4,-1.1,-3],'#fff8dfb2',1);
    line([-1.1,3,-1.1,h/2-4],'#fff8dfb2',1);
    c.restore()
  }
  function face(kind){
    if(kind<=5||kind===8){spots(kind);return}
    if(kind===6||kind===7){
      const n=kind===6?2:3;
      for(let i=0;i<n;i++){
        bamboo((i-(n-1)/2)*15,-15,23,kind===7?jade:blue);
        bamboo((i-(n-1)/2)*15,15,23,jade)
      }
    }else if(kind===9){
      box(-18,-27,36,54,2,null,blue,3);
      box(-13,-22,26,44,1,null,blue,1);
      for(let y of [-23,23])line([-12,y,12,y],blue,1);
    }else if(kind===10){
      box(-17,-11,34,23,1,null,vermilion,5.9);
      line([0,-25,0,25],vermilion,5.9);
    }else if(kind===11){
      text('發',0,-1,44,jade);
    }else if(kind===12){
      text('東',0,-2,44,blue);
    }else if(kind===13||kind===14){
      text(kind===13?'五':'一',0,-15,28,blue);text('萬',0,13,30,vermilion)
    }else{
      for(let n=0;n<3;n++)bamboo((n-1)*15,13,22,jade);
      bamboo(0,-15,23,vermilion)
    }
  }
  function back(){
    box(-26,-35,52,70,5,color,null);
    box(-23,-32,46,64,4,null,'#ffe696',1.4);
    box(-21,-30,42,60,3,null,'#ffeda277',.9);
    for(let j=0;j<4;j++){
      c.save();c.scale(j%2?-1:1,j>1?-1:1);
      line([18,17,18,26,11,26,11,21,14,21,14,23],'#ffeeaf',1.3);
      line([7,26,7,20,0,20],'#ffeeaf',1.2);
      c.restore()
    }
    for(let j=0;j<8;j++){
      const a=j*tau/8;
      oval(8*Math.sin(a),8*Math.cos(a),3.8,8.4,null,'#ffebaa',1.2,-a)
    }
    oval(0,0,5.3,5.3,'#ffec99',null);
    oval(0,0,3,3,color,null);
  }
  function tile(x,y,size,kind,flip,selected=false,bump=0,cursor=false){
    const squeeze=Math.max(.056,Math.abs(Math.cos(flip*Math.PI)));
    c.save();c.translate(x,y-bump);c.scale(size,size);
    box(-28*squeeze+1,-32+bump,59*squeeze,79,9,'#182d2899',null);
    c.scale(squeeze,1);
    if(selected||cursor)box(-33,-42,66,89,11,null,cursor?'#fff9c6':gold,3);
    box(-29,-32,58,77,8,color,ink,2.1);
    box(-29,-36,58,76,8,'#deb57d',ink,1.3);
    box(-29,-38,58,76,8,grad(-36,39,'#fffef3','#fff5d6','#fbe3ba'),ink,1.8);
    box(-26,-35,52,70,6,null,'#e9c797',1);
    if(flip<.5)back();else face(kind);
    if(selected){box(-27,-36,54,72,6,null,gold,3);motif(23,-31,7)}
    c.restore()
  }
  function arrange(pairs){
    const kinds=Array.from({length:15},(_,i)=>i+1);
    const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
    const items=shuffle(kinds).slice(0,pairs);
    return shuffle([...items,...items])
  }
  function layout(s,i){
    const cols=Math.max(4,s.deck.length/4),rows=s.deck.length/cols;
    const dx=344/cols,dy=361/rows;
    return [200+(i%cols-(cols-1)/2)*dx,294+(Math.floor(i/cols)-(rows-1)/2)*dy,Math.min(dx/68,dy/92),dx,dy]
  }
  Object.assign(S,{deck:[10,1,11,2,3,11,10,4,4,3,2,1],cleared:0,first:-1,second:-1,pairs:0,
    round:1,time:45,age:0,mark:0,flash:0,hits:0,peak:0,misses:0,keyboard:-1});
  function deal(s){
    s.deck=arrange(Math.min(12,4+s.round*2));s.cleared=0;s.first=s.second=-1;s.pairs=0;s.age=0;
    s.preview=Math.max(1.25,2.45-(s.round-1)*.24);s.phase='peek';s.keyboard=-1
  }
  function open(s,i){
    if(s.phase!=='pick'||s.first===i||s.cleared&(1<<i))return;
    if(s.first===-1){s.first=i;s.mark=s.t;sound('step');return}
    s.second=i;s.age=0;s.phase='compare';s.good=s.deck[s.first]===s.deck[i];sound('step');
    if(s.good){
      s.score++;s.pairs++;s.hits++;s.peak=Math.max(s.peak,s.hits)
    }else{s.hits=0;s.misses++}
  }
  function input(s,x,y){
    if(s.phase!=='pick')return;
    s.keyboard=-1;
    for(let i=0;i<s.deck.length;i++){
      const [u,v,sc,dx,dy]=layout(s,i);
      if(Math.abs(x-u)<dx/2&&Math.abs(y-v)<dy/2){open(s,i);return}
    }
  }
  function key(s,k){
    if(s.phase!=='pick')return;
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter','Space'].includes(k))return;
    const n=s.deck.length,cols=Math.max(4,n/4);
    if(k==='Space'||k==='Enter'){if(s.keyboard>=0)open(s,s.keyboard);else s.keyboard=0}
    else if(s.keyboard<0)s.keyboard=0;
    else s.keyboard=(s.keyboard+n+({ArrowUp:-cols,ArrowDown:cols,ArrowLeft:-1,ArrowRight:1})[k])%n;
    return true
  }
  function tick(s,dt){
    s.age+=dt;
    if(s.phase==='end'){
      if(s.age>.75)s.phase='ended';
      return
    }
    if(s.phase==='peek'){
      if(s.age>=s.preview+.22){s.age=0;s.phase='pick';sound('pop')}
      return
    }
    if(s.phase==='clear'){
      if(s.age>.95){s.round++;deal(s)}
      return
    }
    s.time=Math.max(0,s.time-dt);
    if(!s.time){s.phase='end';s.age=0;sound(s.score?'win':'lose');return}
    if(s.phase==='compare'){
      const a=s.age-dt;
      if(a<.12&&s.age>=.12)sound(s.good?'pop':'hit');
      if(s.age>=(s.good?.4:.74)){
        if(s.good)s.cleared|=1<<s.first|1<<s.second;
        s.first=s.second=-1;s.phase='pick';
        if(s.pairs*2===s.deck.length){sound('win');s.phase='clear';s.age=0}
      }
    }
  }
  function draw(s){
    table();
    const demo=s.phase==='intro',peek=s.phase==='peek',end=s.phase==='end'||s.phase==='ended';
    const done=s.phase==='clear',comparing=s.phase==='compare';
    box(31,30,338,49,13,'#152939',ink,2.3);
    box(36,35,97,39,9,gold,null);text('第 '+s.round+' 枱',84,54,16);
    text(Math.ceil(s.time)+' 秒',202,54,23,s.time<8?'#ff9082':white);
    text(s.score+' 對',311,54,21,gold);
    box(32,85,336,8,4,ink,null);
    if(s.time>0)box(33,86,334*s.time/45,6,3,s.time<8?'#ff776a':gold,null);
    for(let i=0;i<s.deck.length;i++){
      const [x,y,size]=layout(s,i);
      if(s.cleared&(1<<i)){
        box(x-28*size,y-35*size,56*size,74*size,9,'#0a322850','#fff6bf30',1.5);
        line([x-7,y,x-1,y+6,x+9,y-6],'#fff4b635',2.7);continue
      }
      const first=s.first===i,second=s.second===i,selected=first||second;
      let flip=peek?1-ease((s.age-s.preview)/.22):first?ease((s.t-s.mark)/.145):second?ease(s.age/.145):0;
      if(comparing&&selected&&!s.good&&s.age>.53)flip=1-ease((s.age-.53)/.21);
      let offset=0,bump=selected?4:0,scale=size;
      if(comparing&&selected&&s.good){
        const q=ease((s.age-.2)/.2);scale*=1-.46*q;bump+=15*q;
      }else if(comparing&&selected&&!s.good&&s.age>.15&&s.age<.5)offset=Math.sin(s.age*60)*2.8;
      if(demo){
        const row=Math.floor(i/4),mid=158+row*112;
        tile(x,mid+Math.sin(s.clock*2+i)*1.8,1.12,s.deck[i],i===0||i===11||i===8||i===3?0:1,false);
      }else{
        tile(x+offset,y,scale,s.deck[i],flip,selected,bump,s.keyboard===i);
        if(comparing&&s.good&&selected)chips(x,y,Math.max(0,s.age-.1),true)
      }
    }
    if(demo){intro('揭兩隻相同嘅牌，配成一對！','先記住牌面，再鬥快配對。45 秒內清多幾枱！','開牌喇！');return}
    if(done||end){
      box(45,249,310,86,18,cream,ink,3);
      text(end?'夠鐘喇！':'清枱！',200,274,26,red);
      text(end?'配到 '+s.score+' 對！':'下一枱有 '+Math.min(12,6+2*s.round)+' 對牌',200,310,18,green)
    }
    const msg=peek?'記住牌面！':done?'繼續下一枱！':end?'時間到！':comparing?s.good?'啱喇！　+1 對':'唔同喎，再嚟！':s.first===-1?'撳一隻牌揭開':'搵埋另一隻！';
    text(msg,200,501,21,cream);
    if(peek){
      box(95,529,210,12,6,ink,null);
      if(s.age<s.preview)box(97,531,206*clamp(1-s.age/s.preview),8,4,gold,null)
    }else{
      text('呢枱 '+s.pairs+' / '+s.deck.length/2+' 對　·　連中 '+s.hits+' 對',200,535,16,gold)
    }
  }
  return {draw,input,key,tick,start:deal,summary:s=>'配到 '+s.score+' 對，最叻連中 '+s.peak+' 對，配錯 '+s.misses+' 次。'}
}
window.Games.mahjong=(canvas,api)=>mount(canvas,api,mahjong);
})();
