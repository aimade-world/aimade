'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,X=110,GROUND=600,ROOF=44,HALF=34;
  let y,vy,hold,pipes,packets,dead,tilt;
  const gap=()=>Math.max(124,196-P.score*2),speed=()=>Math.min(300,150+P.score*2.6);
  function add(x){const gp=gap(),c=rand(ROOF+60+gp/2,GROUND-60-gp/2);pipes.push({x,c,gp,done:false,k:Math.floor(rand(0,3))});if(Math.random()<.35)packets.push({x:x+115,y:clamp(c+rand(-110,110),ROOF+40,GROUND-40)})}
  return {
    reset(){y=300;vy=0;hold=false;pipes=[];packets=[];dead=false;tilt=0;for(let i=0;i<3;i++)add(480+i*230)},
    tap(){hold=true;P.tone(330,.05,'triangle',.05)},release(){hold=false},key(){},
    update(dt){
      const up=hold||P.keys[' ']||P.keys.ArrowUp,v=speed();vy=clamp(vy+(up?-940:720)*dt,-310,380);y+=vy*dt;tilt+=(vy/500-tilt)*Math.min(1,dt*8);
      for(const p of pipes){p.x-=v*dt;if(!p.done&&p.x<X-HALF){p.done=true;P.add(1);P.tone(600,.05,'triangle',.07)}}
      if(pipes[0].x<-60){pipes.shift();add(pipes.at(-1).x+230)}
      packets=packets.filter(k=>{k.x-=v*dt;if(Math.hypot(k.x-X,k.y-y)<26){P.add(2);P.good(8);P.note('+2',X+30,y-30,'#ffd23f',26);return false}return k.x>-30});
      if(y<ROOF+8||y>GROUND-8||pipes.some(p=>Math.abs(p.x-X)<HALF+8&&Math.abs(y-p.c)>p.gp/2-9)){dead=true;P.burst(X,y,['#fff','#ffd23f','#9fe0ff'],18);P.over()}
    },
    after(dt){vy+=900*dt;y=Math.min(GROUND-6,y+vy*dt);tilt=Math.min(1.2,tilt+dt*3)},
    draw(g,t){
      const sky=g.createLinearGradient(0,-100,0,GROUND);sky.addColorStop(0,'#6fb7ff');sky.addColorStop(1,'#d6efff');g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);
      for(let i=0;i<8;i++){const h=120+(i*67)%160;g.fillStyle='#a9cdee';g.fillRect(i*58-20,GROUND-h,50,h)}
      g.fillStyle='#4a5060';g.fillRect(-20,-110,W+40,ROOF+110);g.fillStyle='#3a3f4d';g.fillRect(-20,ROOF-6,W+40,6);
      for(const p of pipes){
        const top=p.c-p.gp/2,bot=p.c+p.gp/2,x=p.x-HALF;
        // Above: a hanging shop sign. Below: an old tenement.
        box(p.x-5,ROOF,10,Math.max(0,top-ROOF-40),0,'#3a3f4d');box(x,Math.max(ROOF,top-170),HALF*2,Math.min(170,top-ROOF),8,['#e2371f','#1f8a4c','#2a6fc4'][p.k]);box(x+7,Math.max(ROOF,top-170)+7,HALF*2-14,Math.min(170,top-ROOF)-14,5,null,'#ffd23f',3);
        box(x,bot,HALF*2,GROUND-bot,4,['#e9c9a0','#c9d6c0','#e6c4c4'][p.k]);box(x-4,bot,HALF*2+8,10,3,'#8a6a4a');for(let r=0;bot+22+r*34<GROUND-20;r++)for(let c=0;c<2;c++)box(x+9+c*28,bot+22+r*34,20,22,3,'#26304f');
      }
      for(const k of packets){box(k.x-11,k.y-15,22,30,4,'#e2371f');dot(k.x,k.y-3,5,'#ffd23f')}
      g.fillStyle='#5d6779';g.fillRect(-20,GROUND,W+40,150);g.fillStyle='#ffffff50';for(let i=0;i<9;i++)g.fillRect(((i*60-t*speed())%540+540)%540-40,GROUND+18,30,5);
      g.save();g.translate(X,y);g.rotate(clamp(tilt,-.6,1.2));g.beginPath();g.moveTo(22,0);g.lineTo(-18,-12);g.lineTo(-10,0);g.lineTo(-18,12);g.closePath();g.fillStyle='#fff';g.fill();g.beginPath();g.moveTo(22,0);g.lineTo(-10,0);g.lineTo(-14,9);g.closePath();g.fillStyle='#c9d6e6';g.fill();g.restore();
      if(P.score<2&&!dead)P.text(P.T('按住上升，放手下滑','Hold to climb, let go to glide'),W/2,GROUND+52,16,'#fff');
    },
    peek:()=>({y,vy,pipes,X,HALF,packets})
  };
});
