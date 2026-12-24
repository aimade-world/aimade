'use strict';
Play(P=>{
  const {W,H,g,box,dot,clamp,rand}=P,D=46,BASE=H-74,PAINT=[['#0f7a5c','#0b5c45'],['#d8432e','#a92f1e'],['#e9a820','#bd8310'],['#2a6fc4','#1d529a'],['#e8dcc0','#c2b391'],['#8a3ea8','#672a80']];
  const SKY=[[0,'#8fd8e6','#f2f6e4'],[14,'#ff9d6c','#ffe0a8'],[28,'#4b2c73','#e0728a'],[42,'#0d1238','#38306f'],[999,'#0d1238','#38306f']];
  const towers=Array.from({length:13},(_,i)=>({x:i*34-14,w:rand(24,40),h:rand(60,210)})),stars=Array.from({length:46},()=>[rand(0,W),rand(0,H*.7),rand(.6,1.8)]);
  let stack,cur,falling,cam,combo,dead;
  const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
  const yOf=i=>BASE-(i+1)*D+cam;
  const next=()=>{const n=stack.length,w=stack.at(-1).w,side=n%2?1:-1;cur={w,x:side<0?-w*.35:W-w*.65,v:side*-1*Math.min(330,135+n*5.5),c:n%PAINT.length}};
  function deck(x,y,w,c,pole){
    const [a,b]=PAINT[c];box(x,y+1,w,D-2,7,a);box(x,y+D-13,w,12,5,b);
    g.fillStyle='#ffffffd9';g.fillRect(x+3,y+D-15,Math.max(0,w-6),2.5);
    const n=Math.max(1,Math.floor((w-10)/27)),gap=(w-n*20)/(n+1);if(w>24)for(let i=0;i<n;i++){const wx=x+gap+i*(20+gap);box(wx,y+8,20,19,3,stack.length>20?'#ffe48a':'#d9f2f7');g.fillStyle='#ffffff80';g.fillRect(wx+3,y+11,3,12)}
    if(pole){g.strokeStyle='#0f1222';g.lineWidth=3;g.beginPath();g.moveTo(x+w/2-12,y);g.lineTo(x+w/2+6,y-14);g.lineTo(x+w/2+22,y-14);g.stroke()}
  }
  return {
    reset(){stack=[{x:90,w:220,c:0}];falling=[];cam=0;combo=0;dead=false;next()},
    tap(){
      if(dead)return;const top=stack.at(-1),d=cur.x-top.x,over=cur.w-Math.abs(d),y=yOf(stack.length);
      if(over<7){dead=true;falling.push({x:cur.x,y,w:cur.w,c:cur.c,vx:d>0?60:-60,vy:0});cur=null;P.over();return}
      let x=cur.x,w=cur.w;
      if(Math.abs(d)<6){x=top.x;combo++;if(combo%3===0){const grow=Math.min(18,220-w);w+=grow;x=clamp(x-grow/2,6,W-w-6)}P.note(combo>1?P.T('完美','Perfect')+' ×'+combo:P.T('完美','Perfect'),x+w/2,y-14,'#ffe48a',24);P.good(combo+2);P.burst(x+w/2,y+D,['#fff','#ffe48a'],10,120)}
      else{combo=0;const cut=Math.abs(d);w=over;if(d>0)falling.push({x:x+w,y,w:cut,c:cur.c,vx:70,vy:0});else{falling.push({x,y,w:cut,c:cur.c,vx:-70,vy:0});x=top.x}P.good(0)}
      stack.push({x,w,c:cur.c});P.add(1);next();
    },
    update(dt){if(cur){cur.x+=cur.v*dt;if(cur.x<-cur.w*.4)cur.v=Math.abs(cur.v);if(cur.x>W-cur.w*.6)cur.v=-Math.abs(cur.v)}this.after(dt)},
    after(dt){cam+=(Math.max(0,(stack.length-5)*D)-cam)*Math.min(1,dt*6);falling.forEach(f=>{f.vy+=900*dt;f.y+=f.vy*dt;f.x+=f.vx*dt});falling=falling.filter(f=>f.y<H+80)},
    draw(g){
      const n=stack.length,i=SKY.findIndex((s,k)=>n<SKY[k+1][0]),t=clamp((n-SKY[i][0])/(SKY[i+1][0]-SKY[i][0]),0,1),sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,mix(SKY[i][1],SKY[i+1][1],t));sky.addColorStop(1,mix(SKY[i][2],SKY[i+1][2],t));g.fillStyle=sky;g.fillRect(-20,-110,W+40,H+220);
      if(n>24){g.globalAlpha=clamp((n-24)/14,0,1);stars.forEach(s=>dot(s[0],s[1],s[2],'#fff'));g.globalAlpha=1}
      const sun=130+cam*.12;if(sun<H)dot(306,sun,38,n>22?'#fff3c9':'#fff8df');
      const far=cam*.22;g.fillStyle='#0f122226';towers.forEach(b=>g.fillRect(b.x,BASE-b.h*1.25+far,b.w,H));g.fillStyle='#0f12223d';towers.forEach((b,k)=>g.fillRect(b.x+16,BASE-b.h*.7+cam*.4,b.w*.9,H));
      const ground=BASE+cam;if(ground<H+20){g.fillStyle='#474d5c';g.fillRect(-20,ground,W+40,H);g.fillStyle='#8c93a3';g.fillRect(-20,ground+13,W+40,4);g.fillRect(-20,ground+30,W+40,4);const b=stack[0];[.2,.8].forEach(p=>{dot(b.x+b.w*p,ground+3,11,'#0f1222');dot(b.x+b.w*p,ground+3,4,'#b9becb')})}
      stack.forEach((s,k)=>{const y=yOf(k);if(y<H+110&&y>-D-110)deck(s.x,y,s.w,s.c)});falling.forEach(f=>deck(f.x,f.y,f.w,f.c));if(cur)deck(cur.x,yOf(stack.length)-4,cur.w,cur.c,true);
    },
    peek:()=>({top:stack.at(-1),cur})
  };
});
