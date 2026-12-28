'use strict';
Play(P=>{
  const {W,H,g,box,dot,rand,clamp}=P,PAD={x:24,y:262,w:352,h:190},BAR={x:24,y:474,w:352,h:42},OK={x:24,y:542,w:352,h:64};
  let round,phase,clock,aim,mix,grab,got,done,lives,passed;
  const rgb=({h,s,v})=>[5,3,1].map(n=>{const k=(n+h/60)%6;return Math.round(255*(v-v*s*Math.max(0,Math.min(k,4-k,1))))}),css=c=>`rgb(${rgb(c).join()})`;
  // Perceptual distance (OKLab), so the score matches what the eye sees rather than raw RGB steps.
  const lab=c=>{const [r,q,b]=rgb(c).map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4),l=Math.cbrt(.4122*r+.5363*q+.0515*b),m=Math.cbrt(.2119*r+.6807*q+.1074*b),s=Math.cbrt(.0883*r+.2817*q+.63*b);return [.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s]};
  const match=(a,b)=>{const x=lab(a),y=lab(b);return Math.round(100*Math.exp(-((Math.hypot(...x.map((v,i)=>v-y[i]))/.2)**1.3)))};
  // No fixed number of rounds. The pass mark climbs with every round, and the third round under it ends the game.
  const need=()=>Math.min(92,50+(round-1)*3);
  const deal=()=>{round++;phase='look';clock=3;aim={h:rand(0,360),s:rand(.35,.95),v:rand(.5,.96)};mix={h:rand(0,360),s:.5,v:.75}};
  const inside=(r,x,y)=>x>=r.x-8&&x<=r.x+r.w+8&&y>=r.y-6&&y<=r.y+r.h+6;
  const confirm=()=>{if(phase==='mix'){got=match(aim,mix);passed=got>=need();P.add(got);phase='show';clock=0;if(passed){P.good(Math.round(got/9));if(got>=90)P.burst(W/2,140,[css(aim),'#fff','#ffd23f'],26,240)}else{lives--;P.bad();P.shake(5)}}else if(phase==='show'&&clock>.45){if(lives<=0){if(!done){done=true;P.over()}}else deal()}};
  const ink=c=>{const [r,q,b]=rgb(c);return r*.3+q*.59+b*.11>150?'#0f1222':'#fff'};
  const praise=n=>n>=95?P.T('神眼！','Eagle eye!'):n>=80?P.T('非常接近','So close'):n>=55?P.T('有點感覺','Not bad'):P.T('差遠了','Way off');
  return {
    reset(){round=0;lives=3;passed=true;done=false;grab=null;got=0;deal()},
    tap(x,y){if(phase==='look')return;if(phase==='show'||inside(OK,x,y)){confirm();return}grab=inside(PAD,x,y)?'pad':inside(BAR,x,y)?'bar':null},
    move(x,y){if(phase!=='mix')return;if(grab==='pad'){mix.s=clamp((x-PAD.x)/PAD.w,0,1);mix.v=1-clamp((y-PAD.y)/PAD.h,0,1)}else if(grab==='bar')mix.h=clamp((x-BAR.x)/BAR.w,0,.9999)*360},
    release(){grab=null},
    key(k){if(phase==='mix'){if(k==='ArrowLeft')mix.h=(mix.h+356)%360;if(k==='ArrowRight')mix.h=(mix.h+4)%360;if(k==='ArrowUp')mix.v=clamp(mix.v+.03,0,1);if(k==='ArrowDown')mix.v=clamp(mix.v-.03,0,1);if(k==='-')mix.s=clamp(mix.s-.03,0,1);if(k==='='||k==='+')mix.s=clamp(mix.s+.03,0,1)}if(k===' '||k==='Enter')confirm()},
    update(dt){if(phase==='look'){const s=Math.ceil(clock);clock-=dt;if(Math.ceil(clock)<s)P.tone(clock>0?500:760,.08,'sine',.12);if(clock<=0)phase='mix'}else if(phase==='show')clock+=dt},
    draw(g){
      g.fillStyle='#fff7ee';g.fillRect(-20,-110,W+40,H+220);
      if(phase==='look'){g.fillStyle=css(aim);g.fillRect(-20,-110,W+40,H+220);const c=ink(aim);P.text(P.T('記住這個顏色','Remember this colour'),W/2,250,26,c);P.text(Math.max(1,Math.ceil(clock)),W/2,340,104,c);P.text(P.T(`第 ${round} 題　${need()} 分及格`,`Round ${round} · ${need()} to pass`),W/2,48,20,c);return}
      P.text(P.T(`第 ${round} 題　${need()} 分及格`,`Round ${round} · ${need()} to pass`),24,34,17,'#0f1222','left');P.hearts(lives,3,W-88,33);
      if(phase==='mix'){
        box(24,62,352,176,24,css(mix));P.text(P.T('你調的顏色','Your mix'),W/2,150,22,ink(mix));
        box(PAD.x,PAD.y,PAD.w,PAD.h,16,css({h:mix.h,s:1,v:1}));let a=g.createLinearGradient(PAD.x,0,PAD.x+PAD.w,0);a.addColorStop(0,'#fff');a.addColorStop(1,'#fff0');box(PAD.x,PAD.y,PAD.w,PAD.h,16,a);a=g.createLinearGradient(0,PAD.y,0,PAD.y+PAD.h);a.addColorStop(0,'#0000');a.addColorStop(1,'#000');box(PAD.x,PAD.y,PAD.w,PAD.h,16,a);
        const px=PAD.x+mix.s*PAD.w,py=PAD.y+(1-mix.v)*PAD.h;dot(px,py,17,'#fff');dot(px,py,15,'#0f1222');dot(px,py,12.5,css(mix));
        a=g.createLinearGradient(BAR.x,0,BAR.x+BAR.w,0);for(let i=0;i<=6;i++)a.addColorStop(i/6,css({h:i*60%360,s:1,v:1}));box(BAR.x,BAR.y,BAR.w,BAR.h,21,a);const hx=BAR.x+mix.h/360*BAR.w;box(hx-9,BAR.y-6,18,BAR.h+12,9,css({h:mix.h,s:1,v:1}),'#fff',4);box(hx-11,BAR.y-8,22,BAR.h+16,11,null,'#0f1222',2);
        box(OK.x,OK.y,OK.w,OK.h,32,'#0f1222');P.text(P.T('就是這個色','That’s it'),W/2,OK.y+33,21,'#fff');
      }else{
        g.save();g.beginPath();g.roundRect(24,62,352,300,24);g.clip();g.fillStyle=css(aim);g.fillRect(24,62,176,300);g.fillStyle=css(mix);g.fillRect(200,62,176,300);g.restore();P.text(P.T('原本','Target'),112,330,18,ink(aim));P.text(P.T('你調的','Yours'),288,330,18,ink(mix));
        P.text(Math.round(got*Math.min(1,clock/.4)),W/2,430,92,'#0f1222');P.text(praise(got),W/2,494,22,'#d9480f');P.text(passed?P.T(`過了 ${need()} 分及格線`,`Over the ${need()} pass mark`):P.T(`未夠 ${need()} 分，扣一顆心`,`Under ${need()}. One heart gone`),W/2,522,15,passed?'#1f8a4c':'#c92a2a',undefined,700);box(OK.x,OK.y,OK.w,OK.h,32,'#0f1222');P.text(lives<=0?P.T('看總分','See total'):P.T('下一題','Next'),W/2,OK.y+33,21,'#fff');
      }
    },
    peek:()=>({phase,aim,mix,round,clock,lives,need:need()})
  };
});
