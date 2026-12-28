/* Three pocket games. The replay buffer holds only recent simulation states. */
(() => {
  'use strict';
  const W=400,H=600, ink='#39271d',red='#c83526',jade='#087662',cream='#fff0c6',
    ivory='#fffbe2',gold='#ffcf42',night='#141334',tau=Math.PI*2,
    colors=['#138675','#dc4638','#3376b0','#9961aa'],
    lights=['#55ffcc','#ffa78c','#62deff','#dba3ff'],
    font='"PingFang HK","Microsoft JhengHei","Noto Sans HK",sans-serif',
    clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mod=(n,k)=>(n%k+k)%k,
    ease=n=>{n=clamp(n,0,1);return n*n*(3-2*n)};
  function install(id,create){
    window.Games[id]=(canvas,api)=>{
      const c=canvas.getContext('2d'),seed=api.seed>>>0,skin=api.skin&3;
      let killed=false,finished=false,pointer=null,raf,last=0,film=null,frames=[];
      const before=canvas.style.touchAction;
      canvas.style.touchAction='none';
      function rnd(k){
        let x=(Math.imul(k+435,2654435761)+seed)>>>0;
        x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);
        return ((x^(x>>>16))>>>0)/4294967296;
      }
      function paint(f,w=0,b=ink){
        if(f){c.fillStyle=f;c.fill()}
        if(w){c.lineWidth=w;c.strokeStyle=b;c.stroke()}
      }
      function box(x,y,w,h,r,f,l=0,b=ink){
        c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,l,b);
      }
      function oval(x,y,w,h,f,l=0,b=ink){
        c.beginPath();c.ellipse(x,y,w,h,0,0,tau);paint(f,l,b);
      }
      function line(x,y,a,d,w=2,b=ink){
        c.beginPath();c.moveTo(x,y);c.lineTo(a,d);paint(null,w,b);
      }
      function poly(points,f,w=0,b=ink){
        c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
        c.closePath();paint(f,w,b);
      }
      function arc(x,y,r,a,b,w,col=ink){
        c.beginPath();c.arc(x,y,r,a,b);paint(null,w,col);
      }
      function txt(str,x,y,size,col=ink,max=380,weight=900){
        c.fillStyle=col;c.font=weight+' '+size+'px '+font;
        c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y,max);
      }
      function gradient(y,h,a,b){
        const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g;
      }
      function badge(x,y,w,h,fill,text,size,col=ivory){
        box(x,y+3,w,h,11,ink);box(x,y,w,h,11,fill,2.4);
        line(x+12,y+4,x+w-12,y+4,1.5,'#ffffff5b');
        txt(text,x+w/2,y+h/2+1,size,col,w-12);
      }
      function star(x,y,r,color){
        const points=[];
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4,d=i%2?.36*r:r;
          points.push(x+d*Math.sin(a),y+d*Math.cos(a));
        }
        poly(points,color);
      }
      function fail(s,title,why){
        if(s.phase==='lost')return;
        s.phase='lost';s.age=0;s.message=title;s.reason=why;api.sfx('lose');
      }
      function won(s){s.phase='won';s.age=0;api.sfx('win')}
      const s={phase:'idle',score:0,t:0,age:0,touch:null};
      const game=create({c,skin,rnd,api,s,box,line,oval,poly,arc,txt,paint,gradient,badge,star,fail,won});
      function draw(v,replaying){
        c.save();c.setTransform(2,0,0,2,0,0);c.lineJoin='round';c.lineCap='round';
        game.draw(v);
        if(v.phase==='lost'){
          const y=241-16*ease(v.age*6);
          box(24,y+4,352,114,18,'#21152675');box(24,y,352,114,18,cream,3.2);
          box(30,y+6,340,102,13,null,1.7,red);
          txt(v.message,200,y+39,27,red,313);
          txt(v.reason,200,y+79,16,ink,315);
        }
        if(replaying){
          badge(12,66,74,28,red,'重播中',14);
          // Keep the gesture visible in the clip, including very quick swipes.
          const f=v.touch;
          if(f&&(f.down||v.t-f.t<.58)){
            const u=f.down?0:clamp((v.t-f.t)/.58,0,1);
            c.save();c.globalAlpha=1-u;
            if(Math.hypot(f.x-f.x0,f.y-f.y0)>7){
              line(f.x0,f.y0,f.x,f.y,7,'#131932aa');line(f.x0,f.y0,f.x,f.y,3,ivory);
            }
            oval(f.x,f.y,14+u*10,14+u*10,'#fffcde68',3,ivory);
            oval(f.x,f.y,5,5,gold,1.5);c.restore();
          }
        }
        c.restore();
      }
      function replay(){
        if(!finished||killed||!frames.length)return Promise.resolve();
        if(film)return film.promise;
        let resolve;const promise=new Promise(r=>resolve=r);
        const duration=frames[frames.length-1].t-frames[0].t;
        film={at:0,elapsed:0,span:duration,duration:Math.max(4.1,duration),resolve,promise};
        last=0;raf=requestAnimationFrame(tick);return promise;
      }
      function tick(now){
        if(killed)return;
        const dt=last?clamp((now-last)/1000,0,.08):0;last=now;
        if(film){
          film.elapsed+=dt;
          const playhead=frames[0].t+film.elapsed*film.span/film.duration;
          while(film.at+1<frames.length&&frames[film.at+1].t<=playhead)film.at++;
          draw(frames[film.at],true);
          if(film.elapsed>=film.duration){
            const resolve=film.resolve;film=null;resolve();return;
          }
        }else{
          s.t+=dt;s.age+=dt;
          if(s.phase!=='lost')game.update(s,dt);
          draw(s,false);
          if(!frames.length||s.t-frames[frames.length-1].t>=.031){
            frames.push(JSON.parse(JSON.stringify(s)));
            const windowLength=s.phase==='idle'?1.15:6.65;
            while(frames.length&&frames[0].t<s.t-windowLength)frames.shift();
          }
          if(s.phase==='lost'&&s.age>=1.24){
            finished=true;api.finish(s.score,s.reason,replay);return;
          }
        }
        raf=requestAnimationFrame(tick);
      }
      function handle(e){
        if(finished||killed||s.phase==='lost'||e.isPrimary===false)return;
        const type=e.type;
        if(type==='pointerdown'){
          if(e.button!==0||pointer!==null||s.phase==='won')return;
          pointer=e.pointerId;canvas.setPointerCapture?.(pointer);
        }
        if(e.pointerId!==pointer)return;
        if(e.cancelable)e.preventDefault();
        const r=canvas.getBoundingClientRect();
        const x=clamp((e.clientX-r.left)*W/r.width,0,W),y=clamp((e.clientY-r.top)*H/r.height,0,H);
        const action=type==='pointerdown'?'down':type==='pointermove'?'move':type==='pointerup'?'up':'cancel';
        if(action==='up'||action==='cancel')pointer=null;
        if(action==='down')s.touch={x0:x,y0:y};
        if(s.touch)Object.assign(s.touch,{x,y,down:pointer!==null,t:s.t});
        if(s.phase!=='won')game.input(s,action,x,y);
        if(s.phase==='lost'&&s.touch)s.touch.down=false;
      }
      const listeners=['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'];
      for(const ev of listeners)canvas.addEventListener(ev,handle);
      frames.push(JSON.parse(JSON.stringify(s)));
      draw(s,false);raf=requestAnimationFrame(tick);
      return {destroy(){
        if(killed)return;
        killed=true;cancelAnimationFrame(raf);
        for(const ev of listeners)canvas.removeEventListener(ev,handle);
        canvas.style.touchAction=before;
        if(film){film.resolve();film=null}
        frames=[];
      }};
    };
  }

  // 渡輪泊岸
  install('ferry',({c,skin,rnd,api,s,box,line,oval,poly,arc,txt,paint,gradient,badge,star,fail,won})=>{
    const hull=colors[skin],boatY=415,lanes=[83,200,317],ports=['尖沙咀','中環','灣仔','北角','紅磡','九龍城'];
    function route(v){
      const n=v.score;
      v.speed=Math.min(205,102+n*13);
      v.x=v.aim=200;v.tilt=v.scroll=0;
      v.port=ports[(n+(api.daily?api.seed%6:0))%6];
      v.rows=[];v.age=0;v.next=0;
      const total=3+Math.min(3,Math.floor(n/2));
      const gap=Math.max(181,202-3*n);
      let lane=0;
      for(let i=0;i<total;i++){
        const r=rnd(n*113+i+3);
        lane=n===0&&!api.daily?2:
          i===0?(r>.5?2:0):(lane===1?(r>.5?2:0):1);
        const chosen=n===0?[i===1?0:1]:
          i===0?[1]:[0,1,2].filter(j=>j!==lane);
        v.rows.push({y:184-i*gap,blocked:chosen,free:lane});
      }
      v.dest=lanes[lane];v.dockY=v.rows[total-1].y-241;
      v.tol=Math.max(30,48-2*n);
    }
    route(s);
    function input(v,kind,x){
      if(kind==='cancel')return;
      if(v.phase==='idle'&&kind==='down'){v.phase='run';v.age=0;api.sfx('pop')}
      if(v.phase==='run')v.aim=clamp(x,40,360);
    }
    function update(v,dt){
      if(v.phase==='won'){
        v.x+=(v.dest-v.x)*Math.min(1,dt*8);
        if(v.age>1.35){route(v);v.phase='run'}
        return;
      }
      if(v.phase!=='run')return;
      const dx=clamp(v.aim-v.x,-405*dt,405*dt);
      v.x+=dx;
      v.tilt+=(clamp(dx/Math.max(.001,dt)/420,-1,1)-v.tilt)*Math.min(1,dt*10);
      v.scroll+=v.speed*dt;
      for(const row of v.rows){
        const y=row.y+v.scroll;
        if(Math.abs(y-boatY)>61)continue;
        for(const j of row.blocked){
          if(((lanes[j]-v.x)/43)**2+((y-boatY)/60)**2<1){
            api.sfx('hit');fail(v,'撞到浮標喇！','去'+v.port+'途中撞到浮標，今程要返航。');return;
          }
        }
      }
      while(v.next<v.rows.length&&v.rows[v.next].y+v.scroll>boatY+60){v.next++;api.sfx('step')}
      if(v.dockY+v.scroll>=boatY){
        if(Math.abs(v.x-v.dest)<=v.tol){v.score++;won(v)}
        else fail(v,'泊錯碼頭！','船身要對正'+v.port+'嘅黃色泊位。');
      }
    }
    function skyline(t){
      box(0,0,W,131,0,gradient(0,131,'#6ccedc','#ffefbf'));
      oval(290,76,25,25,'#ffe496');oval(290,76,20,20,'#fff6bd');
      poly([0,103,46,70,82,89,147,52,205,98,237,80,355,105,400,76,400,134,0,134],'#72ae9a');
      for(let i=0;i<24;i++){
        const x=i*18-8,y=82+rnd(i+400)*31;
        const color=['#4a8695','#8db6a8','#448798'][i%3];
        box(x,y,17,135-y,0,color);
        for(let j=0;j<3;j++)box(x+3+j*5,y+4,2,132-y,0,'#c9dfc58c');
      }
      box(65,69,18,62,1,'#38667e',1.2,'#355562');
      poly([65,69,83,55,83,69],'#fff1a8',1,'#355562');
      for(let i=0;i<3;i++){
        line(66,70+i*19,82,89+i*19,1.35,'#ceeee5');
        line(82,70+i*19,66,89+i*19,1.35,'#ceeee5');
      }
      box(225,59,23,72,7,'#387e94',1.3,'#315773');
      for(let i=0;i<3;i++)line(230+i*6,65,230+i*6,128,2,'#99d1cb');
      oval(326,109,19,19,null,2,ivory);
      for(let i=0;i<9;i++){
        const a=i*tau/9+t*.17,x=326+19*Math.sin(a),y=109+19*Math.cos(a);
        line(326,109,x,y,1,ivory);box(x-2.5,y-1,5,4,1,red);
      }
      line(326,108,318,131,2,ivory);line(326,108,335,131,2,ivory);
      for(let i=0;i<3;i++){
        const x=mod(102+i*57+t*9,445)-15,y=75+Math.sin(i*3+t)*8;
        c.beginPath();c.moveTo(x-7,y);c.quadraticCurveTo(x-2,y-3,x,y+3);
        c.quadraticCurveTo(x+3,y-3,x+7,y-1);paint(null,1.5,'#336378');
      }
      line(0,133,400,133,4,ivory);
    }
    function buoy(x,y,t){
      const bob=Math.sin(t*4+x)*2;
      c.save();c.translate(x,y+bob);
      oval(0,11,24,7,'#17466a55');
      arc(0,11,21,.51,2.6,2,'#c7f9e8');
      c.rotate(Math.sin(t*3+x)*.085);
      box(-2,-31,4,24,1,cream,1.5);
      oval(0,-31,5,5,Math.sin(t*7)>0?gold:red,2);
      poly([-8,-17,8,-17,15,7,-15,7],red,2.3);
      poly([-10,-11,10,-11,12,-4,-12,-4],ivory);
      oval(0,7,18,6,red,2.2);line(-10,6,1,6,2,'#ff9874');
      c.restore();
    }
    function pier(v,y){
      const width=v.tol+23;
      c.save();c.translate(v.dest,y);
      box(-width-15,-159,2*width+30,99,5,'#a97542',2.5);
      for(let j=0;j<7;j++)line(-width-10,-153+j*13,width+10,-153+j*13,2,'#714226');
      for(let d of [-1,1]){
        box(d*width-9,-80,18,151,3,'#d29455',2.6);
        for(let i=0;i<6;i++){
          const y2=-72+i*25;
          line(d*width-8,y2,d*width+8,y2,1.4,'#895132');
          oval(d*(width-8),y2+8,6,8,'#38424a',1.7);
          oval(d*(width-8),y2+8,2,4,'#c28c5c');
        }
      }
      box(-v.tol,-56,2*v.tol,119,6,'#ffdc5459');
      c.setLineDash([8,6]);box(-v.tol,-56,2*v.tol,119,6,null,3.5,gold);c.setLineDash([]);
      for(let k=0;k<2;k++){
        let y2=18*k+Math.sin(v.t*7)*4;
        line(-14,y2,0,y2-10,4,gold);line(14,y2,0,y2-10,4,gold);
      }
      badge(-62,-114,124,42,jade,v.port+'碼頭',17);
      c.restore();
    }
    function boat(v){
      c.save();c.translate(v.x,boatY+Math.sin(v.t*4)*1.5);c.rotate(v.tilt*.205);
      if(v.phase==='run'){
        for(let i=0;i<12;i++){
          let f=mod(v.t*1.72+i/12,1);
          for(const k of [-1,1]){
            const x=k*(26+f*34+Math.cos(i*2)*4);
            oval(x,13+f*98,9*(1-f)+1,13*(1-f)+1,'#b8fff0a6');
          }
        }
      }
      oval(4,8,34,58,'#103b525e');
      c.beginPath();c.moveTo(0,-59);c.quadraticCurveTo(35,-53,32,-10);
      c.lineTo(29,39);c.quadraticCurveTo(26,60,0,58);
      c.quadraticCurveTo(-26,60,-29,39);c.lineTo(-32,-10);
      c.quadraticCurveTo(-35,-53,0,-59);c.closePath();paint(hull,3);
      box(-25,-40,50,83,15,ivory,2.2);
      box(-20,-34,40,21,8,'#164657',2);
      for(let i=0;i<3;i++)box(-16+i*12,-30,9,11,2,'#81cdc7');
      box(-17,-11,34,37,5,hull,1.8);
      box(-13,-7,26,29,3,cream,1.4);
      oval(0,6,10,12,red,1.7);oval(0,5,7,7,'#444349',1.7);
      for(const k of [-1,1]){
        for(let j=0;j<4;j++)box(k*21-2,-11+j*10,4,7,1,'#185768');
        oval(k*29,20,4,7,'#25323b',1.4);
        oval(k*12,34,5.5,5.5,null,3,red);
      }
      line(-9,-45,9,-45,2);line(0,-45,0,-54,2);oval(0,-53,2.8,2.8,gold,1);
      txt('港',0,48,10,ivory,23);
      c.restore();
    }
    function draw(v){
      box(0,0,400,600,0,gradient(126,418,'#67d5c9','#148ea6'));
      skyline(v.t);
      c.save();c.beginPath();c.rect(0,134,400,404);c.clip();
      for(let i=0;i<69;i++){
        let y=116+mod(i*67+v.scroll*.92,428),x=mod(i*123+v.t*11,438)-19;
        const w=8+rnd(i)*24;
        line(x,y,x+w,y,1.4+(i%3),i%4?'#d0fff36e':'#1686a054');
        if(i%3===0)line(x+11,y+6,x+w+13,y+6,1.7,'#bdffea99');
      }
      const dy=v.dockY+v.scroll;
      if(dy>55)pier(v,dy);
      for(const row of v.rows){
        const y=row.y+v.scroll;
        if(y>103&&y<574)for(const slot of row.blocked)buoy(lanes[slot],y,v.t);
      }
      boat(v);
      if(v.phase==='idle'){
        const d=4*Math.sin(v.t*4);
        for(const k of [-1,1]){
          let x=200+k*(78+d);line(200+k*45,416,x,416,5,ivory);
          line(x,416,x-10*k,405,5,ivory);line(x,416,x-10*k,427,5,ivory);
        }
        badge(59,263,282,51,jade,'左右拖住開船',25);
        txt('避開紅色浮標，泊入黃色框',200,337,17,ivory,331);
      }
      if(v.phase==='won'){
        badge(83,181,234,51,gold,'順利泊岸！',25,ink);
        for(let i=0;i<15;i++)star(30+i*24,234+Math.sin(i*13+v.t*4)*25,5+i%5,gold);
      }
      c.restore();
      box(10,11,380,47,13,ink);
      box(15,15,87,39,9,hull);txt(v.score+' 程',58,35,21,ivory,78);
      txt('前往 '+v.port,192,35,19,ivory,159);
      txt(Math.max(0,Math.ceil((boatY-dy)*.34))+' 米',337,35,18,gold,86);
      box(-3,526,406,80,10,cream,3);
      txt(v.phase==='won'?'準備開下一程':dy>90?'對正黃框，慢慢泊埋去':'手指左右拖，控制航向',200,548,17,jade);
      line(40,578,360,578,9,'#d8ab72');line(40,576,360,576,3,'#a37044');
      for(let i=0;i<9;i++)line(40+i*40,573,40+i*40,581,1.6,ink);
      oval(v.x,577,16,16,hull,2.6);
      for(let i=0;i<3;i++)line(v.x-5+i*5,571,v.x-5+i*5,583,2,cream);
    }
    return {input,update,draw};
  });

  // 落雨收衫
  install('laundry',({c,skin,rnd,api,s,box,line,oval,poly,arc,txt,paint,gradient,badge,star,fail,won})=>{
    const shirt=colors[skin],ys=[164,292,420],xs=[79,200,321],
      rainbow=[shirt,'#ff7656','#3b86bf','#ffcc37','#b579ba','#59ac85'],
      shades=['#e8b172','#e3cc9d','#9dc5b0'],fur=['#f2a449','#9e9e9c','#e8dcc0'];
    function rack(v){
      const wave=v.wave||0;
      const plain=wave===0&&!api.daily;
      v.wave=wave;v.age=0;v.timer=0;v.done=[-1,-1,-1];v.hintUntil=-1;v.drag=null;
      v.first=Math.max(1.72,3.65-wave*.2);
      v.gap=Math.max(1.28,2.83-wave*.17);
      v.items=[];v.mad=-1;
      for(let row=0;row<3;row++){
        const k=wave*117+row*15;
        const cat=plain?[1,0,2][row]:Math.floor(rnd(k+8)*3);
        for(let j=0;j<3;j++){
          const i=row*3+j;
          const kind=cat===j?'cat':plain?['shirt','','shorts','','socks','shirt','dress','shirt',''][i]:
            ['shirt','shorts','socks','dress'][Math.floor(rnd(k+j)*4)];
          v.items.push({row,x:xs[j],y:ys[row],kind,
            col:kind==='cat'?fur[(row+wave)%3]:rainbow[(i+wave)%6],
            grabbed:-1,from:0,variant:Math.floor(4*rnd(k+j+30))});
        }
      }
    }
    rack(s);
    const nextRow=v=>v.done.findIndex(d=>d<0);
    function leftTime(v){
      const r=nextRow(v);
      return r<0?0:Math.max(0,v.first+v.gap*r-v.timer);
    }
    function input(v,kind,x,y){
      if(kind==='cancel'){v.drag=null;return}
      if(kind==='down'){
        const index=v.items.findIndex(a=>a.grabbed<0&&v.done[a.row]<0&&
          Math.abs(x-a.x)<55&&Math.abs(y-a.y)<54);
        if(index<0)return;
        if(v.phase==='idle'){v.phase='run';v.age=0}
        v.drag={index,x,y,pull:0};return;
      }
      const d=v.drag;
      if(!d)return;
      const item=v.items[d.index];d.pull=clamp(y-d.y,0,35);
      if(d.pull>=28&&d.pull>.48*Math.abs(x-d.x)){
        v.drag=null;
        if(item.kind==='cat'){
          v.mad=d.index;api.sfx('hit');
          fail(v,'喵！咪搞我！','你收咗隻貓，佢依家好嬲。');return;
        }
        item.grabbed=v.t;item.from=d.pull;v.score++;api.sfx('pop');
        if(!v.items.some(a=>a.row===item.row&&a.kind!=='cat'&&a.grabbed<0)){
          v.done[item.row]=v.t;api.sfx('step');
        }
        if(nextRow(v)<0)won(v);
      }else if(kind==='up'){
        if(item.kind!=='cat')v.hintUntil=v.t+.9;
        v.drag=null;
      }
    }
    function update(v,dt){
      if(v.phase==='won'&&v.age>1.36){
        v.wave++;rack(v);v.phase='run';
      }else if(v.phase==='run'){
        v.timer+=dt;
        if(leftTime(v)<=0){
          const missed=v.items.filter(a=>a.row===nextRow(v)&&a.kind!=='cat'&&a.grabbed<0).length;
          v.drag=null;fail(v,'啲衫濕晒喇！','呢層仲有 '+missed+' 件未收，聽日再晾過。');
        }
      }
    }
    function facade(v){
      const k=shades[v.wave%3];
      box(0,0,W,H,0,k);
      for(let j=0;j<26;j++){
        const y=j*22;
        line(0,y,W,y,1,'#9b603529');
        for(let i=0;i<6;i++){
          const x=82*i+(j%2)*41;line(x,y,x,y+22,1,'#9b603529');
        }
      }
      for(const x of [12,388]){
        box(x-6,10,12,540,3,'#78a79a',1.8);
        line(x-3,12,x-3,540,1.8,'#cfddbd');
        for(let j=0;j<4;j++)box(x-9,110+j*126,18,8,2,'#559788',1.7);
      }
      for(let j=0;j<3;j++){
        const y=ys[j];
        for(let i=0;i<3;i++){
          const x=xs[i];
          box(x-52,y-53,104,100,2,'#eff1c1',2.1,'#674329');
          box(x-47,y-48,94,88,0,gradient(y-49,82,'#3f757c','#284758'),1.6);
          poly([x-44,y-45,x+8,y-45,x-44,y+19],'#83b6b349');
          poly([x+8,y-45,x+20,y-45,x-43,y+33,x-43,y+20],'#8cd2cf53');
          line(x,y-47,x,y+40,4,'#f0d58f');
          line(x-46,y-18,x+46,y-18,4,'#f0d58f');
          line(x-44,y+4,x+44,y+4,1,'#f2dda1');
          if((i+j)%2===1){
            for(let d of [-1,1]){
              const a=x+43*d;
              poly([a,y-46,a-20*d,y-46,a-10*d,y+8,a-19*d,y+37,a,y+37],'#d8875e',1.3,'#8b533f');
              line(a,y+7,a-12*d,y+7,4,gold);
            }
          }
          if((i+2*j)%3===2){
            box(x-44,y-45,36,25,2,'#fff4c6',1.6);
            oval(x-32,y-33,8,8,'#92b1a3',1.4);
            for(let b=0;b<4;b++)line(x-21,y-40+b*4,x-12,y-40+b*4,1.6,'#7b826d');
          }
        }
        box(19,y+37,362,13,2,'#9a7958',2);
        box(16,y+35,368,8,2,'#f8d8a3',2);
        box(20,y+51,360,6,0,'#81522c49');
        for(let k=0;k<3;k++)line(29+k*120,y+47,127+k*120,y+47,1,'#cd9966');
        const retract=v.done[j]<0?0:ease((v.t-v.done[j])/.49);
        const end=373-retract*318;
        box(25,y-43,15,19,2,'#8a785f',1.8);
        line(32,y-35,end,y-35,7,ink);
        line(32,y-35,end,y-35,4,'#eed8a6');
        oval(end,y-35,5,5,red,1.6);
        if(v.done[j]>=0&&retract>.9){
          const x=v.items[j*3+2].kind==='cat'?81:320;
          box(x-36,y-20,72,34,7,cream,2);txt('收好喇',x,y-2,17,jade);
        }
      }
    }
    function cat(a,v,i){
      const angry=v.mad===i,dy=angry?-10*Math.abs(Math.sin(v.age*18)):0;
      c.save();c.translate(a.x,a.y+dy);
      const wag=Math.sin(v.t*3+i)*7;
      c.beginPath();c.moveTo(19,26);c.bezierCurveTo(52,32,51,6,39,4+wag);
      paint(null,13,ink);paint(null,8,a.col);
      oval(0,12,27,24,a.col,2.8);
      oval(0,15,16,18,ivory);
      for(const k of [-1,1])oval(k*14,30,9,6,ivory,2.4);
      c.beginPath();c.moveTo(-29,-13);c.lineTo(-26,-39);c.lineTo(-10,-27);
      c.quadraticCurveTo(0,-30,10,-27);c.lineTo(26,-39);c.lineTo(29,-13);
      c.bezierCurveTo(41,24,-41,24,-29,-13);c.closePath();paint(a.col,2.9);
      for(const k of [-1,1]){
        poly([k*24,-31,k*16,-24,k*24,-21],'#ef8670');
        const x=12*k;
        if(v.t%3.8>3.57&&!angry)line(x-4,-6,x+4,-6,2.5);
        else{oval(x,-6,4,4.8,ink);oval(x+1,-7,1.2,1.2,ivory)}
        line(x+6*k,-15,x-6*k,angry?-7:-11,2.9);
        oval(20*k,1,4,2.4,'#e99075');
        for(let j=0;j<2;j++)line(k*22,2+j*3,k*37,-1+j*8,1.6);
      }
      poly([-4,-2,4,-2,0,2],'#9e4c40');
      if(angry)oval(0,7,6,5,red,2);
      else{arc(-3,1,3,0,Math.PI,1.8);arc(3,1,3,0,Math.PI,1.8)}
      if(angry)txt('！',41,-26,29,red);
      c.restore();
    }
    function cloth(a,v,i){
      const held=v.drag&&v.drag.index===i,fly=a.grabbed>=0;
      const f=fly?ease((v.t-a.grabbed)/.43):0;
      if(f>=1)return;
      const x=a.x+(200-a.x)*f,
        y=a.y+(held?v.drag.pull:0)+(fly?a.from+(522-a.y-a.from)*f:0);
      c.save();c.translate(x,y-35);c.rotate((held?0:.055*Math.sin(v.t*4+i))+(i%2?1:-1)*f*.8);
      c.scale(1-f*.59,1-f*.59);c.translate(0,35);
      const color=a.col;
      oval(2,7,34,30,'#10263d38');
      if(a.kind==='shirt'||a.kind==='dress'){
        const dress=a.kind==='dress',w=dress?36:25;
        poly([-11,-30,-26,-25,-43,-9,-31,4,-24,0,-w,33,w,33,24,0,31,4,43,-9,26,-25,11,-30],
          color,2.7);
        line(-38,-12,-27,-2,3,cream);line(38,-12,27,-2,3,cream);
        c.beginPath();c.moveTo(-11,-30);c.quadraticCurveTo(0,-10,11,-30);c.closePath();paint(ivory,2.2);
        if(dress){
          line(-23,2,23,2,5,cream);oval(0,2,5,5,gold,1.6);
          for(let j=-2;j<=2;j++)star(j*12,j%2?13:24,4,ivory);
          line(-31,29,31,29,2,ivory);
        }else if(a.variant%2){
          for(let j=0;j<3;j++)line(-23,j*11,23,j*11,5,ivory);
        }else{
          oval(0,6,13,13,gold,1.8);
          for(const k of [-1,1])oval(k*5,4,1.7,2.7,ink);
          arc(0,6,6,.2,Math.PI-.2,2);
        }
      }else if(a.kind==='shorts'){
        poly([-30,-30,30,-30,36,28,6,28,0,7,-6,28,-36,28],color,2.8);
        box(-30,-30,60,9,1,cream,1.8);
        line(0,-20,0,0,1.4,ink);
        for(const k of [-1,1]){
          line(8*k,22,32*k,22,4,ivory);
          line(16*k,-17,28*k,-5,2,ivory);
        }
        oval(0,-25,3,3,gold,1.3);
      }else{
        for(const k of [-1,1]){
          c.save();c.scale(k,1);
          c.beginPath();c.moveTo(6,-29);c.lineTo(27,-29);c.lineTo(27,9);
          c.bezierCurveTo(52,7,48,34,30,32);c.lineTo(16,31);c.quadraticCurveTo(6,31,6,19);
          c.closePath();paint(color,2.8);
          box(5,-29,23,10,2,cream,1.8);line(8,-10,25,-10,4,cream);
          arc(30,21,9,-Math.PI*.4,Math.PI*.4,5,cream);c.restore();
        }
      }
      if(!fly){
        for(const k of [-1,1]){
          box(17*k-3,-41,6,17,2,'#f4bc5c',1.6);
          oval(17*k,-33,1.3,1.3,ink);
        }
      }
      c.restore();
    }
    function rain(v){
      if(v.phase==='won')return;
      const front=ys[0]+(v.timer-v.first)*128/v.gap;
      if(front<68)return;
      c.save();c.beginPath();c.rect(0,57,400,front-57);c.clip();
      box(0,57,400,front-57,0,gradient(57,Math.max(1,front-57),'#385778a6','#5b9aaf58'));
      for(let i=0;i<84;i++){
        const x=mod(i*137-v.t*86,430),y=mod(i*119+v.t*413,479);
        line(x,y,x-4,y+12,2,'#b8ecffbd');
      }
      c.restore();
      for(let j=0;j<13;j++){
        const x=j*36-12;
        oval(x,front+Math.sin(v.t*4+j)*2,19,4,'#9ce4f0b5');
      }
    }
    function draw(v){
      facade(v);
      for(let i=0;i<v.items.length;i++){
        const a=v.items[i];
        if(a.kind==='cat')cat(a,v,i);else if(a.grabbed<0)cloth(a,v,i);
      }
      rain(v);
      for(let i=0;i<v.items.length;i++){
        const a=v.items[i];
        if(a.grabbed<0)continue;
        cloth(a,v,i);
        if(v.t-a.grabbed<.55){
          const y=a.y-(v.t-a.grabbed)*60;
          oval(a.x,y,20,18,jade,2);txt('+1',a.x,y,18,ivory);
        }
      }
      if(v.phase==='idle'||v.hintUntil>v.t){
        for(const a of v.items){
          if(a.row!==nextRow(v)||a.kind==='cat'||a.grabbed>=0)continue;
          const x=a.x,y=a.y+22+7*Math.sin(v.t*5);
          poly([x-7,y-24,x+7,y-24,x+7,y-11,x+17,y-11,x,y+7,x-17,y-11,x-7,y-11],gold,2.5);
        }
      }
      box(-4,-4,408,83,8,'#354c57',2.5);
      for(let i=-1;i<=12;i++){
        const x=i*36+Math.sin(v.t*2+i)*3;
        oval(x,72,25,14,'#4c7183',2.2,'#2b4658');
        oval(x+4,67,21,11,'#7094a1');
        if(i%2===0){
          let t=mod(v.t*1.7+i*.17,1);line(x,86+t*10,x-2,91+t*10,2.6,'#dcf7fd');
        }
      }
      box(11,10,378,49,12,cream,2.5);
      box(16,15,110,39,8,shirt);txt('收咗 '+v.score+' 件',71,35,18,ivory,100);
      const left=leftTime(v);
      txt(v.phase==='won'?'全部收好！':v.phase==='idle'?'驟雨就到！':'落雨倒數',192,35,16,ink,110);
      txt(v.phase==='won'?'乾爽！':left.toFixed(1)+' 秒',319,35,24,left<1.35?red:jade,112);
      if(v.phase==='won'){
        badge(81,229,238,57,jade,'收晒！下一棚！',25);
        for(let i=0;i<12;i++)star(40+i*29,240+Math.sin(v.t*4+i)*35,7,gold);
      }
      box(-4,494,408,111,9,cream,3);
      for(let i=0;i<19;i++)line(5+22*i,501,15+22*i,501,2,'#ce945b');
      // Woven basket and folded clothes
      for(let i=0;i<3;i++)box(22-i*3,519+8*i,63,11,4,[shirt,gold,'#e78067'][i],1.7);
      poly([12,542,91,542,83,584,20,584],'#df9346',2.5);
      for(let i=0;i<5;i++)line(26+i*13,547,29+i*11,579,3,cream);
      line(18,558,84,558,2.4,'#a5672c');line(20,570,82,570,2.4,'#a5672c');
      box(11,539,81,10,4,'#ffbd61',2);
      txt(v.phase==='won'?'等陣再收下一棚':v.hintUntil>v.t?'撳住件衫向下掃！':'向下掃衫褲，咪搞隻貓！',
        245,530,20,red,285);
      txt(v.phase==='idle'?'由頂層開始，掃第一件就計時':
          '第 '+(v.wave+1)+' 棚　·　仲有 '+v.items.filter(a=>a.kind!=='cat'&&a.grabbed<0).length+' 件',
        245,564,15,ink,286);
    }
    return {input,update,draw};
  });

  // 霓虹急修. A tile's four bits are its top, right, bottom, left ports.
  install('neon',({c,skin,rnd,api,s,box,line,oval,poly,arc,txt,paint,gradient,badge,star,fail,won})=>{
    const light=lights[skin],pink='#ff6a97',yellow='#ffe778',
      signs=['好運冰室','旺角麵家','招財士多','福星茶樓','常滿餅店','九龍餐廳'],
      left=44,top=193,side=312,dx=[0,1,0,-1],dy=[-1,0,1,0],
      rotate=bits=>((bits<<1)&15)|(bits>>3);
    function trace(v){
      const board=v.board,n=v.n,from=v.start*n;
      v.live=Array(n*n).fill(false);
      const queue=[];
      if(board[from]&8){queue.push(from);v.live[from]=true}
      for(let p=0;p<queue.length;p++){
        const i=queue[p];
        for(let k=0;k<4;k++){
          if(!(board[i]&(1<<k)))continue;
          const a=i%n+dx[k],b=Math.floor(i/n)+dy[k],j=a+b*n;
          if(a<0||a>=n||b<0||b>=n||v.live[j])continue;
          if(board[j]&(1<<((k+2)%4))){v.live[j]=true;queue.push(j)}
        }
      }
      const end=v.out*n+n-1;
      return v.live[end]&&!!(board[end]&2);
    }
    function puzzle(v){
      const stage=v.score,n=stage<3?3:4, key=stage*443+133;
      v.n=n;v.limit=Math.max(9,16-stage*.85);v.left=v.limit;
      v.turn=-1;v.age=0;v.moves=0;
      v.name=signs[(stage+(api.daily?api.seed%signs.length:0))%signs.length];
      v.tutorial=!stage&&!api.daily;
      if(v.tutorial){
        v.start=1;v.out=0;v.board=[6,3,10,10,12,3,9,10,12];trace(v);return;
      }
      // Lay a simple, connected path, one column at a time, before scrambling.
      let row=Math.floor(rnd(key)*n);v.start=row;
      const rows=[row*n];
      for(let col=0;col<n;col++){
        if(col!==0)rows.push(row*n+col);
        let offset=rnd(key+col+13)<.18?0:(rnd(key+31+col)>.5?1:-1);
        if(!col&&!offset)offset=1;
        if(row+offset<0||row+offset>=n)offset=-offset;
        if(offset){row+=offset;rows.push(row*n+col)}
      }
      v.out=row;
      const layout=Array.from({length:n*n},(_,i)=>[3,6,9,12,5,10][Math.floor(6*rnd(key+60+i))]);
      const direction=delta=>delta===1?2:delta===-1?8:delta===n?4:1;
      for(let j=0;j<rows.length;j++){
        const i=rows[j];
        layout[i]=(j?direction(rows[j-1]-i):8)|(j===rows.length-1?2:direction(rows[j+1]-i));
      }
      v.board=layout.map((mask,i)=>{
        let turns=Math.floor(4*rnd(key+101+i));
        while(turns--)mask=rotate(mask);
        return mask;
      });
      // A disconnected inlet rules out a board that begins already solved.
      const start=v.start*n;
      while(v.board[start]&8)v.board[start]=rotate(v.board[start]);
      trace(v);
    }
    puzzle(s);
    function input(v,kind,x,y){
      if(kind!=='down'||x<left||y<top||x>=left+side||y>=top+side)return;
      if(v.phase==='idle'){v.phase='run';v.age=0}
      const sideLen=side/v.n;
      const i=Math.floor((x-left)/sideLen)+v.n*Math.floor((y-top)/sideLen);
      v.board[i]=rotate(v.board[i]);v.turn=i;v.turnTime=v.t;v.moves++;
      if(trace(v)){v.score++;won(v)}
      else api.sfx(v.live[i]?'pop':'step');
    }
    function update(v,dt){
      if(v.phase==='won'&&v.age>1.55){puzzle(v);v.phase='run'}
      else if(v.phase==='run'){
        v.left=Math.max(0,v.left-dt);
        if(v.left===0)fail(v,'招牌熄咗！',v.name+'等唔切，今晚提早收舖。');
      }
    }
    function glow(col,strength=10){
      c.shadowColor=col;c.shadowBlur=strength;
    }
    function sign(v){
      const on=v.phase==='won',col=on?light:'#99b0da';
      c.save();
      for(const k of [72,329]){
        line(k,0,k,85,7,night);
        for(let y=8;y<77;y+=15)line(k-1,y,k-1,y+7,1.5,'#838299');
      }
      box(27,69,346,102,20,'#090e26',3,'#070e26');
      glow(on?light:pink,on?24:7);
      box(33,74,334,90,16,null,3.6,on?light:'#c25991');
      box(39,80,322,78,11,null,1.2,on?ivory:'#633977');
      const t=v.t;
      for(let j=0;j<16;j++){
        const bright=on||((j+Math.floor(t*4))%4===0);
        oval(57+j*19,158,2.6,2.6,bright?yellow:'#693c58');
      }
      c.translate(90,119);
      glow(light,on?24:7);
      c.beginPath();c.moveTo(-27,-10);c.lineTo(-27,-31);c.lineTo(-10,-22);
      c.quadraticCurveTo(0,-25,10,-22);c.lineTo(27,-31);c.lineTo(27,-10);
      c.bezierCurveTo(44,33,-44,33,-27,-10);c.closePath();paint('#1b2241',3.5,col);
      for(const k of [-1,1]){
        if(on||t%3.7>3.51)arc(k*12,-4,4,Math.PI,tau,2.7,yellow);
        else oval(k*12,-6,2.6,3.6,yellow);
        line(k*20,4,k*37,1,2.5,pink);line(k*20,9,k*34,12,2.5,pink);
      }
      arc(-4,0,4,0,Math.PI,2.6,col);arc(4,0,4,0,Math.PI,2.6,col);
      oval(0,-2,3,2,pink);
      c.translate(-90,-119);
      glow(on?light:'#1a335b',on?25:3);
      txt(v.name,237,110,39,on?ivory:'#96aac8',203);
      glow(pink,8);txt(on?'★　開 張 大 吉　★':'✦　街 坊 老 字 號　✦',236,141,13,on?yellow:pink,205);
      if(on){
        for(let i=0;i<9;i++)star(22+45*i,67+Math.sin(i+t*6)*12,5+i%4,yellow);
      }
      c.restore();
    }
    function leads(v){
      const size=side/v.n,y1=top+(v.start+.5)*size,y2=top+(v.out+.5)*size,
        col=v.phase==='won'?light:'#7378a7';
      c.save();
      c.beginPath();c.moveTo(352,y2);c.lineTo(373,y2);c.quadraticCurveTo(383,y2,383,y2-10);
      c.lineTo(383,132);c.quadraticCurveTo(383,118,370,118);
      paint(null,11,'#090b27');glow(col,v.phase==='won'?20:0);paint(null,5,col);
      line(17,y1,51,y1,12,'#090b27');line(17,y1,51,y1,5,light);
      oval(18,y1,16,16,'#312449',2,yellow);glow(yellow,7);
      poly([20,y1-12,9,y1+1,17,y1+1,14,y1+12,27,y1-3,20,y1-3],yellow);
      oval(383,y2,12,12,'#211a3f',2,col);
      poly([383,y2-7,377,y2+3,389,y2+3],col);
      c.restore();
    }
    function tile(v,i){
      const size=side/v.n,x=left+(i%v.n+.5)*size,y=top+(Math.floor(i/v.n)+.5)*size,
        r=size/2,mask=v.board[i],on=v.live[i],hint=v.tutorial&&v.phase!=='won'&&
        i===(v.board[3]!==10?3:v.board[4]!==9?4:v.board[1]!==6?1:2);
      c.save();c.translate(x,y);
      box(3-r,4-r,size-6,size-6,11,'#080f29');
      box(3-r,2-r,size-6,size-7,11,on?'#19425a':'#2e335e',1.6,on?light:'#5a5988');
      line(14-r,6-r,r-14,6-r,1.5,'#bfaaff39');
      for(const k of [-1,1]){
        oval((r-13)*k,(r-13)*k,2.7,2.7,'#141536',1,'#696994');
      }
      if(i===v.turn&&v.t-v.turnTime<.13)c.rotate(-Math.PI*.5*(1-ease((v.t-v.turnTime)/.13)));
      const ports=[];
      for(let k=0;k<4;k++)if(mask&(1<<k))ports.push(k);
      const [a,b]=ports;
      c.beginPath();c.moveTo(dx[a]*r,dy[a]*r);
      if(Math.abs(a-b)===2)c.lineTo(dx[b]*r,dy[b]*r);
      else{
        const h=r*.42;
        c.lineTo(dx[a]*h,dy[a]*h);c.quadraticCurveTo(0,0,dx[b]*h,dy[b]*h);
        c.lineTo(dx[b]*r,dy[b]*r);
      }
      paint(null,size*.236,'#0f1336');paint(null,size*.17,on?'#338d97':'#52588c');
      if(on)glow(light,13);
      paint(null,size*.078,on?light:'#b2bfd6');
      if(on)paint(null,2,ivory);
      c.restore();
      if(hint){
        const d=Math.sin(v.t*6)*2;
        c.save();glow(yellow,8);
        box(x-r+6,y-r+6,size-12,size-12,9,null,2.5,yellow);
        oval(x+r-20,y-r+19,12+d,12+d,yellow);
        arc(x+r-20,y-r+19,6,.4,5.4,2,night);
        poly([x+r-13,y-r+12,x+r-13,y-r+20,x+r-20,y-r+18],night);c.restore();
      }
    }
    function draw(v){
      box(0,0,W,H,0,gradient(0,600,'#36244d','#08152e'));
      for(let i=0;i<10;i++){
        let y=39+rnd(i+20)*130,x=i*43-8;
        box(x,y,42,520-y,0,i%2?'#1b2147':'#201d40');
        for(let j=0;j<16;j++){
          const k=i*60+j;
          box(x+7+18*(j%2),y+17*Math.floor(j/2),10,8,1,rnd(k)>.5?'#844468':'#445974');
        }
      }
      sign(v);
      box(37,186,326,327,16,'#111632',3,'#6b669a');
      leads(v);
      for(let i=0;i<v.board.length;i++)tile(v,i);
      box(15,11,370,44,12,'#141434',2,'#6c6487');
      txt(v.score+' 盞',68,34,22,light,88);
      txt('第 '+(v.phase==='won'?v.score:v.score+1)+' 個招牌',201,34,17,ivory,148);
      const warn=v.left<4&&v.phase==='run';
      txt(v.left.toFixed(1)+' 秒',330,34,19,warn?pink:yellow,87);
      box(23,57,354,5,2,'#1b1c40');
      box(23,57,354*v.left/v.limit,5,2,warn?pink:light);
      box(14,526,372,62,13,'#181932',2,'#6d6191');
      txt(v.phase==='won'?'著燈喇！下一間等緊你':v.tutorial?'撳黃框轉電線，接通招牌':'撳方格，電線順時針轉一格',
        200,546,18,v.phase==='won'?light:yellow,345);
      txt(v.phase==='won'?'今次轉咗 '+v.moves+' 下':'由左邊閃電接到右邊箭嘴',200,571,15,ivory,343);
    }
    return {input,update,draw};
  });
})();
