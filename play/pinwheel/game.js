'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand}=P,CX=200,CY=250,R=84,LEN=56,GAP=.23,FROM=548,SPEED=2200,TINT=['#ffd23f','#38e1ff','#7be07b','#ff9a5c','#fff','#ff8ad1'];
  let rot,w,dir,turn,wob,pins,need,level,fly,lives,cool,done,clock,lost;
  // How far apart two angles are, going the short way round.
  const far=(a,b)=>Math.abs(((a-b)%6.2832+9.4248)%6.2832-3.1416),placed=()=>pins.filter(p=>!p.pre).length;
  function setup(){
    need=Math.min(11,7+level);pins=[];const pre=Math.min(5,1+(level>>1));
    for(let tries=0;pins.length<pre&&tries<200;tries++){const a=rand(0,6.2832);if(pins.every(p=>far(p.a,a)>.6))pins.push({a,pre:true,c:'#c9ced6'})}
    dir=Math.random()<.5?1:-1;turn=level>=3?rand(2.5,5):Infinity;wob=level>=5?.45:0;done=0;
  }
  const pace=()=>Math.min(3.3,1.5+level*.16);
  function land(){
    const a=((1.5708-rot)%6.2832+6.2832)%6.2832,c=TINT[placed()%TINT.length];fly=null;
    if(pins.some(p=>far(p.a,a)<GAP)){lives--;lost={x:CX,y:CY+R+LEN,vx:rand(-160,160),vy:-120,c,t:1};P.bad();P.shake(6);P.note(P.T('撞到了 −1','Clash −1'),CX,CY+R+90,'#ffb3a6',22);if(lives<=0)P.over();return}
    pins.push({a,c});P.add(1);P.tone(480+placed()*26,.06,'triangle',.08);
    if(placed()>=need){level++;done=.9;P.good(8);P.burst(CX,CY,TINT,30,260);P.note(P.T('轉運！','Lucky!'),CX,CY-R-70,'#ffd23f',30)}
  }
  return {
    reset(){rot=0;w=0;level=0;lives=3;cool=0;fly=null;clock=0;lost=null;setup()},
    tap(){if(!fly&&cool<=0&&!done){fly={y:FROM};cool=.12;P.tone(300,.04,'triangle',.05)}},
    update(dt){
      clock+=dt;cool-=dt;if(lost&&(lost.t-=dt)<=0)lost=null;else if(lost){lost.vy+=900*dt;lost.x+=lost.vx*dt;lost.y+=lost.vy*dt}
      if(done){rot+=9*dt;if((done-=dt)<=0)setup();return}
      if((turn-=dt)<=0){dir=-dir;turn=rand(2,4.5)}
      w+=(dir*pace()*(1+wob*Math.sin(clock*1.9))-w)*Math.min(1,dt*5);rot+=w*dt;
      if(fly&&(fly.y-=SPEED*dt)<=CY+R)land();
    },
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,H);sky.addColorStop(0,'#7a1420');sky.addColorStop(1,'#3a0a14');g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);
      for(let i=0;i<3;i++){const x=140+i*60,y=-14+(i%2)*14;g.strokeStyle='#ffd23f60';g.lineWidth=2;g.beginPath();g.moveTo(x,-110);g.lineTo(x,y);g.stroke();box(x-16,y,32,40,14,'#e2371f');box(x-10,y-4,20,6,2,'#ffd23f');box(x-10,y+38,20,6,2,'#ffd23f')}
      const pin=(x,y,a,c,len=LEN)=>{const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len;g.strokeStyle='#f3dcaa';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();
        g.save();g.translate(ex,ey);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(-4,-9);g.lineTo(10,0);g.lineTo(-4,9);g.closePath();g.fill();g.restore()};
      pins.forEach(p=>{const a=p.a+rot;pin(CX+Math.cos(a)*R,CY+Math.sin(a)*R,a,p.c)});
      // The wheel: four folded paper vanes on a gold disc.
      dot(CX,CY,R+4,'#b8860b');dot(CX,CY,R,'#ffd23f');g.save();g.translate(CX,CY);g.rotate(rot);
      for(let i=0;i<4;i++){g.rotate(1.5708);g.fillStyle=['#e2371f','#1f9d55','#2a6fc4','#ff7a1f'][i];g.beginPath();g.moveTo(0,0);g.lineTo(R-10,0);g.lineTo(R*.42,R*.42);g.closePath();g.fill();g.fillStyle='#ffffff40';g.beginPath();g.moveTo(0,0);g.lineTo(R*.42,R*.42);g.lineTo(R*.2,R*.5);g.closePath();g.fill()}
      g.restore();dot(CX,CY,13,'#7a1420');dot(CX,CY,7,'#ffd23f');
      g.strokeStyle='#ffffff30';g.lineWidth=2;g.setLineDash([5,9]);g.beginPath();g.moveTo(CX,CY+R+LEN+8);g.lineTo(CX,FROM-8);g.stroke();g.setLineDash([]);
      const c=TINT[placed()%TINT.length];if(fly)pin(CX,fly.y,1.5708,c);else if(!done)pin(CX,FROM,1.5708,c);if(lost){g.globalAlpha=Math.max(0,lost.t);pin(lost.x,lost.y,1.5708+lost.vx/200,lost.c);g.globalAlpha=1}
      const left=Math.max(0,need-placed());for(let i=0;i<left;i++)dot(36+(i%7)*20,560+(i/7|0)*20,6,'#ffd23f');
      P.hearts(lives,3,28,32);P.text(P.T(`第 ${level+1} 個風車`,`Wheel ${level+1}`),W-24,32,17,'#ffe9a8','right');
      if(P.score<4)P.text(P.T('點一下插旗，不要撞到已經插好的','Tap to pin a flag. Do not hit one that is already there'),W/2,440,P.en?12:14,'#ffe9a8');
    },
    peek:()=>({rot,w,pins,fly,done,cool,need,GAP,far,lead:(FROM-CY-R)/SPEED})
  };
});
