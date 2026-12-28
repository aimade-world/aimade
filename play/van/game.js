/* 有落呀！ 400 x 600 logical pixels. All distances and sound levels stay local. */
window.Games.van = function (canvas, api) {
  'use strict';
  const c = canvas.getContext('2d'), ink = '#39271d', red = '#c53829',
    cream = '#fff1c7', teal = '#006958', gold = '#ffcd42', white = '#fffcdf',
    font = '"PingFang HK","Microsoft JhengHei","Noto Sans HK",sans-serif',
    seed = api.seed >>> 0, clamp = (v,a,b) => Math.max(a,Math.min(b,v)),
    mod = (x,n) => (x%n+n)%n, frac = n => {
      let x = Math.imul((n+seed) ^ 0x93f82d9, 0x45d9f3b);
      x = Math.imul(x ^ x>>>16, 0x45d9f3b);
      return ((x ^ x>>>16)>>>0)/4294967296;
    };
  const stops = ['佐敦','油麻地','旺角','太子','深水埗','長沙灣','荔枝角','美孚'];
  const shops = ['金鳳冰室','大眾茶餐廳','好彩餅家','永發電器','新記粥麵','華興押','日日鮮果'];
  const paint = ['#c63527','#007e72','#287ba4','#8d3f65'][api.skin & 3];
  const door = 164, brake = .86;
  let state = {time:0,road:0,phase:'intro',score:0,d:160,speed:0,age:0,
    name:stops[seed%8],low:.36,high:.8,power:0,hold:false,mic:false,
    line:'',why:'',outcome:'',tol:47,ready:false,raw:0};
  let dead=false, pointer=null, finished=false, frame, last=0, track=[], movie=null;
  let stream, audio, meter, samples, request=0, pending=false, warning='';
  let silence=0, onset=0, peak=0, noise=.006;
  const oldTouch = canvas.style.touchAction;
  canvas.style.touchAction='none';
  function path(fill,width=0,stroke=ink){
    if(fill){c.fillStyle=fill;c.fill()}
    if(width){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
  }
  function box(x,y,w,h,r,fill,b=0,col=ink){
    c.beginPath();
    if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);
    path(fill,b,col);
  }
  function oval(x,y,w,h,fill,b=0,col=ink){
    c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);path(fill,b,col);
  }
  function line(x,y,a,b,width=2,col=ink){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);path(null,width,col);
  }
  function poly(points,fill,width=0,col=ink){
    c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    c.closePath();path(fill,width,col);
  }
  function txt(str,x,y,size,fill=ink,max=390,weight=900){
    c.font=weight+' '+size+'px '+font;c.fillStyle=fill;
    c.textAlign='center';c.textBaseline='middle';c.fillText(str,x,y,max);
  }
  function tag(x,y,w,h,color,title,size,fg=white){
    box(x,y+4,w,h,12,ink);
    box(x,y,w,h,12,color,2.8);
    line(x+13,y+4,x+w-13,y+4,2,'#ffffff59');
    txt(title,x+w/2,y+h/2+1,size,fg,w-10);
  }
  function sky(s){
    const g=c.createLinearGradient(0,0,0,220);
    g.addColorStop(0,'#61c4cc');g.addColorStop(1,'#ffe3aa');
    box(0,0,400,300,0,g);
    oval(316,91,29,29,'#ffda6e');oval(316,91,23,23,'#fff1a6');
    for(let i=0;i<4;i++){
      let x=mod(137*i-s.road*.047+30,535)-54,y=69+(i%2)*31;
      oval(x,y,33,7,'#fff4d4');oval(x+10,y-5,14,12,'#fff4d4');
      oval(x-8,y-3,12,9,'#fff4d4');
    }
    for(let i=0;i<11;i++){
      const n=i+Math.floor(s.road*.15/46),x=i*46-mod(s.road*.15,46),y=80+frac(n+15)*66;
      box(x,y,44,120,0,'#669a9b');box(x+5,y-6,12,6,0,'#669a9b');
      for(let k=0;k<4;k++)box(x+4+k*10,y+6,5,94,0,'#87b4b0');
    }
    c.beginPath();c.moveTo(0,89);c.quadraticCurveTo(215,153,400,83);path(null,1.3,'#63584a');
    for(let i=4;i>=-1;i--){
      const n=i+Math.floor(s.road*.59/139);
      const x=i*139-mod(s.road*.59,139);
      if(x<401&&x>-157)building(x,117+Math.floor(frac(n+82)*39),n);
    }
    box(0,283,400,19,0,'#d7ba94');box(0,301,400,8,0,'#f9dea9',1.8);
    for(let i=0;i<12;i++){
      const x=i*42-mod(s.road,42);line(x,301,x-3,308,1.5,'#977959');
      line(x,300,x+3,289,1,'#ba9a78');
    }
  }
  function tunnel(s){
    const edge=s.phase==='braking'?411-s.age*610:-120-s.age*140;
    c.save();c.beginPath();c.rect(edge,0,850,320);c.clip();
    box(0,0,400,320,0,'#293245');
    box(0,173,400,105,0,'#616778');
    for(let k=0;k<6;k++)line(0,173+k*18,400,173+k*18,1.4,'#363a4c');
    for(let i=-1;i<8;i++){
      const x=edge+85*i;
      line(x,0,x,277,4,'#404960');
      box(x+10,78,64,10,3,'#f6c951',2);
      box(x+15,81,54,4,2,white);
      poly([x+10,85,x+74,85,x+101,276,x-16,276],'#fff7ae1f');
    }
    box(0,258,400,10,0,gold);box(0,284,400,16,0,'#50596b');
    line(0,309,400,309,6,'#e6e4ba');
    box(edge,0,22,309,0,'#c8c2ad',3);
    for(let j=0;j<7;j++)poly([edge,2+j*48,edge+22,22+j*48,edge+22,42+j*48,edge,j*48+22],red);
    box(248,181,122,62,7,teal,2.5);box(252,185,114,54,5,null,1.6,white);
    txt('隧道入口',308,202,20,white);txt('TUNNEL   →',308,226,14,gold);
    c.restore();
  }
  function particles(s){
    const happy=s.phase==='won',panic=s.outcome==='loud'&&(s.phase==='braking'||s.phase==='lost');
    if(!happy&&!panic)return;
    const t=s.age+(panic&&s.phase==='lost'?.3:0);
    for(let i=0;i<(happy?21:9);i++){
      const x=123+(frac(31+i)-.5)*420*t;
      const y=253-(175+frac(98+i)*137)*t+228*t*t;
      if(y>257)continue;
      c.save();c.translate(x,y);c.rotate(t*(i%2?6:-4)+i);
      if(happy)box(-3,-6,6,12,1,[gold,'#ff7464','#fff7ce','#66e4b6'][i%4],1);
      else if(i%2){
        poly([-9,-11,9,-11,6,12,-6,12],'#f4d399',2);
        box(-11,-14,22,5,2,red,1.7);line(1,-15,4,-22,3,teal);
        oval(0,0,4,4,red);
      }else txt('！',0,0,24,gold);
      c.restore();
    }
  }
  function building(x,y,n){
    const palette=['#efb777','#c6d8b4','#f0d49b','#f3a984','#9fc7bf'];
    const hue=[teal,red,'#b33823','#255577','#9f4839','#16705d'][mod(n,6)];
    const trim='#694b34';
    box(x,y,139,285-y,0,palette[mod(n,5)],1.8,trim);
    box(x-1,y-4,141,6,1,'#ffe7b4',1.5,trim);
    box(x+5,y+2,3,196-y,0,'#998764');
    for(let j=0;j<2;j++){
      let wy=y+j*33+8;if(wy>179)break;
      for(let i=0;i<4;i++){
        let wx=x+i*31+11;
        box(wx,wy,25,20,1,'#387983',1.6,trim);
        poly([wx+2,wy+1,wx+14,wy+1,wx+2,wy+15],'#8bc1bc');
        line(wx+12,wy,wx+12,wy+20,1.4,trim);
        line(wx,wy+7,wx+25,wy+7,1.5,trim);
        box(wx-2,wy+19,29,3,1,'#ffdc9e',1,trim);
        if((i+j+n)%3===0){
          box(wx+10,wy+13,15,10,1,'#fff2cc',1.3,trim);
          oval(wx+15,wy+18,3,3,'#9c997f');line(wx+20,wy+15,wx+20,wy+21,1.6,trim);
        }
      }
    }
    box(x,201,139,85,0,'#685342',1.5,trim);
    box(x+5,232,129,51,0,'#23606a');
    for(let j=0;j<5;j++){
      box(x+9+j*25,235,21,21,1,j%2?'#e3b577':'#ffd784');
      line(x+7+j*25,230,x+7+j*25,282,2.5,'#f3bc71');
    }
    box(x,198,139,29,2,hue,2,trim);
    box(x+4,201,131,23,1,null,1,'#ffdd84');
    txt(shops[mod(n+(seed%7),7)],x+69,213,18,white,125);
    for(let j=0;j<10;j++){
      const wx=x+j*13.9;
      box(wx,227,14,11,0,j%2?cream:hue);
      oval(wx+7,237,7,5,j%2?cream:hue,1.1,trim);
    }
    if(n%2===0){
      line(x+119,148,x+145,148,3,trim);line(x+119,184,x+145,184,3,trim);
      box(x+128,138,28,63,4,'#fecc53',2.1,trim);
      box(x+131,141,22,57,2,red);
      const name=['茶餐廳','大排檔','小食店'][mod(n,3)];
      for(let j=0;j<3;j++)txt(name[j],x+142,152+j*17,15,white);
    }
  }
  function road(s){
    box(0,309,400,132,0,'#59616a');
    line(0,313,400,313,3,gold);line(0,319,400,319,3,gold);
    for(let i=0;i<7;i++){
      let x=i*95-mod(s.road,95);
      poly([x,396,x+52,396,x+48,401,x-4,401],'#f4e4c6');
      line(x+38,329,x+52,329,2,'#48535f');
      line(x+9,381,x+31,381,2,'#69737f');
    }
    const x=door+s.d;
    if(x>-75&&x<471){
      const col=s.phase==='won'?'#61e09a':gold;
      box(x-47,322,94,66,6,'#ffdb5c26');
      c.setLineDash([10,5]);box(x-47,322,94,66,6,null,3,col);c.setLineDash([]);
      box(x-4,220,8,81,2,'#eee1b5',2);
      box(x-10,291,20,9,3,'#918c7e',2);
      oval(x,196,29,29,white,2.8);oval(x,196,24,24,red,1.5);
      txt('站',x,197,26,white);
      box(x-43,219,86,29,6,white,2.3);txt(s.name,x,234,18,ink,80);
      const y=381+Math.sin(s.time*8)*3;
      poly([x-13,y,x+13,y,x,y-14],col,2);
    }
  }
  function person(x,y,hat,shout,skin){
    box(x-9,y+8,18,15,6,hat?teal:gold,1.5);
    oval(x,y,10,11,skin,1.8);
    c.beginPath();c.moveTo(x-10,y+2);c.bezierCurveTo(x-14,y-11,x-3,y-16,x+8,y-10);
    c.lineTo(x+10,y-6);c.lineTo(x,y-5);c.lineTo(x-7,y-1);c.lineTo(x-7,y+4);
    path(ink);
    if(hat){box(x-11,y-13,21,8,4,red,1.4);box(x,y-8,14,3,1,red,1)}
    oval(x+5,y,1.7,2,ink);oval(x-1,y,1.3,1.7,ink);
    if(shout)oval(x+3,y+6,3.2,3.5,'#a03129',1.3);
    else line(x+3,y+6,x+6,y+5,1.4);
    oval(x-4,y+4,2.8,1.6,'#ea8c66');
  }
  function minibus(s){
    const driving=s.phase==='run'||s.phase==='braking', bump=driving?Math.sin(s.road*.095)*1.4:Math.sin(s.time*4)*.45;
    const shake=s.phase==='braking'&&s.outcome==='loud'?Math.sin(s.age*43)*5:0;
    c.save(); c.translate(12+shake,245+bump);
    oval(104,115,106,9,'#302b30a8');
    for(const x of [39,163]){
      oval(x,103,18,18,ink);oval(x,103,12,12,'#adae9f',1.6);oval(x,103,5,5,'#665b4e',1);
      for(let j=0;j<5;j++){
        const a=s.road/18+Math.PI*.4*j;
        oval(x+8*Math.cos(a),103+8*Math.sin(a),1.6,1.6,ink);
      }
    }
    c.beginPath();c.moveTo(3,94);c.lineTo(3,34);c.quadraticCurveTo(4,13,24,13);
    c.lineTo(165,13);c.quadraticCurveTo(180,13,185,29);c.lineTo(194,62);
    c.lineTo(204,69);c.lineTo(207,96);c.quadraticCurveTo(206,103,198,103);
    c.lineTo(184,103);c.bezierCurveTo(183,75,143,75,142,103);
    c.lineTo(61,103);c.bezierCurveTo(60,75,19,75,18,103);
    c.lineTo(7,103);c.quadraticCurveTo(2,103,3,94);path('#ffebaf',3.3);
    box(4,61,190,7,0,paint);box(5,70,194,2,0,paint);
    line(65,97,136,97,2,'#a58252');box(5,78,6,13,1,'#fe4e23',1.6);
    for(let j=0;j<4;j++){
      const x=10+j*32;
      box(x,28,29,31,3,'#28636a',2);
      c.save();c.clip();
      const jump=s.outcome==='loud'&&s.phase==='braking'?Math.sin(s.age*Math.PI/.30):0;
      person(x+14+4*jump,47+(j%2)*2-jump*7,false,jump>0||j===2&&(s.hold||s.phase==='braking'),j%2?'#f8c580':'#ffd4a1');
      poly([x,29,x+12,29,x,48],'#9adbd388');c.restore();
      line(x,34,x+29,34,1.5);
    }
    box(139,27,27,72,3,'#ffe8ae',2.1);
    box(142,31,21,43,2,'#306270',1.6);
    line(152,31,152,97,1.6);line(158,49,158,59,1.8,white);
    poly([169,29,180,29,190,60,169,60],'#194958',2.1);
    c.save();c.clip();person(176,47,true,false,'#edb578');c.restore();
    line(192,43,199,43,2.5);box(197,40,6,15,2,'#506470',1.9);
    box(189,77,12,8,2,'#ffda46',1.7);
    box(186,94,22,6,2,'#7c8b8f',2);
    box(62,74,73,19,3,white,1.2);
    txt('公共小型巴士',98.5,81,9.4,paint,70);
    txt('PUBLIC LIGHT BUS',98.5,89,5.8,paint,68);
    c.beginPath();c.moveTo(1,25);c.quadraticCurveTo(3,4,22,4);c.lineTo(164,4);
    c.quadraticCurveTo(182,4,186,25);c.closePath();path('#d83526',3);
    line(17,8,153,8,2.5,'#ff8a57');box(115,0,61,21,4,ink,2);txt(s.name,145,11,14,gold,57);
    txt('港 九 線',58,16,12,white);
    if(s.hold){
      for(let i=0;i<3;i++){
        let x=81+i*7;line(x,0,x+(i-1)*(7+6*s.power),-9-s.power*14,3,gold);
      }
    }
    c.restore();
  }
  function gauge(s){
    const x=24, w=352, y=466;
    box(x-2,y-2,w+4,25,8,ink,1.5);
    c.save();box(x,y,w,21,6,'#f29b52');c.clip();
    box(x+s.low*w,y,(s.high-s.low)*w,21,0,'#11a878');
    box(x+s.high*w,y,(1-s.high)*w,21,0,'#e84a39');
    for(let i=1;i<20;i++)line(x+i*w/20,y,x+i*w/20,y+(i%5===0?7:4),1.1,'#fff4cd8c');
    c.restore();
    const at=x+s.power*w;
    box(at-3,y-4,6,29,2,white,2);
    poly([at-8,y-7,at+8,y-7,at,y+3],gold,2);
    txt('太細聲',x+s.low*w/2,502,14,'#96501b');
    txt('啱啱好',x+(s.low+s.high)*w/2,502,14,teal);
    txt('太大聲',x+(1+s.high)*w/2,502,14,red);
  }
  function micIcon(x,y,col){
    box(x-4,y-10,8,14,4,col);
    c.beginPath();c.arc(x,y,8,0,Math.PI);path(null,2.2,col);
    line(x,y+8,x,y+12,2,col);line(x-4,y+12,x+4,y+12,2,col);
  }
  function draw(s,replaying=false){
    c.save();c.setTransform(1,0,0,1,0,0);c.scale(2,2);
    c.lineCap='round';c.lineJoin='round';
    sky(s);road(s);
    if(s.outcome==='late')tunnel(s);
    minibus(s);particles(s);
    const intro=s.phase==='intro', running=s.phase==='run', won=s.phase==='won';
    const inBand=s.power>=s.low&&s.power<=s.high;
    const distance=Math.ceil(Math.max(0,s.d)*.16);
    // Road sign
    box(11,12,378,53,12,'#39271d77');
    box(11,9,378,52,12,teal,2.8);box(16,14,368,42,8,null,1.4,'#a4dcc0');
    box(21,19,51,32,6,gold,2);txt('小巴',46,36,18);
    txt(s.name,128,36,23,white,98);
    line(187,20,187,50,1.5,'#9bd2b2');
    if(replaying)txt('重播',232,35,17,gold);
    else if(intro)txt('有落請嗌',232,35,14,white);
    else txt(won?'到站':distance>0?distance+' 米':'過站',232,35,18,gold,77);
    line(277,20,277,50,1.5,'#9bd2b2');
    txt('落咗 '+s.score+' 站',329,35,16,white,91);

    let message='',color=cream;
    if(intro)message='唔嗌停，就過站㗎喇！';
    else if(!running){
      message=s.line;
      if(won)color='#c3f4bf';
    }else if(s.hold){
      if(s.power>s.high){message='嘩！太大聲喇！';color='#ffd2b2'}
      else if(inBand){
        message=s.mic&&pointer===null?'收聲！':'放手！';
        color='#c5f8bc';
      }else message=s.mic&&pointer===null?'聽到你喇！':'繼續撳住…';
    }else if(s.ready){
      message=s.mic?'嗌「有落！」':'依家撳實！';color=gold;
    }
    if(message){
      const w=Math.max(151,Math.min(350,message.length*23+40));
      const bx=200-w/2,by=80+Math.sin(s.time*5)*1.6;
      box(bx+2,by+4,w,51,15,'#39271d6b');
      box(bx,by,w,51,15,color,2.8);
      poly([147,by+50,137,by+67,175,by+50],color,2.6);
      line(147,by+49,175,by+49,4,color);
      txt(message,200,by+26,23,ink,w-17);
    }
    if(running&&s.ready&&!s.hold){
      const flourish=4+Math.sin(s.time*16)*3;
      for(let j=0;j<3;j++)line(231,270+12*j,247+flourish,265+17*j,4,gold);
    }
    // The timing window shown under the front door is independent of voice power.
    if(!intro){
      box(5,383,390,29,8,'#302f31');
      const center=door+s.speed*brake/2*(running?1:s.phase==='braking'?Math.max(0,1-s.age/brake)**2:0);
      box(center-s.tol,387,2*s.tol,21,5,'#009e79');
      txt('落車位',center,398,13,white,2*s.tol-8);
      const z=clamp(door+s.d,16,384);
      poly([z-11,379,z+11,379,z,394],gold,1.7);
      line(z,394,z,407,3,gold);
      if(z>center+s.tol+50)txt('車站',z-31,399,13,gold);
    }
    box(-5,424,410,192,13,ink);box(-5,419,410,190,13,cream,3);
    for(let i=0;i<23;i++)box(i*18,424,10,3,1,'#bd643f78');
    if(intro){
      txt('① 見到「依家撳實」就長撳紅掣',200,449,18,ink,365);
      txt('② 聲量入綠格就放手，叫司機停車',200,475,17,teal,361);
      txt(pending?'等緊咪高峰許可，亦可以直接撳掣玩':
        warning||'想真嗌？開咪後只喺本機量音量，唔錄音',200,502,13,warning?red:'#74563d',366,700);
      tag(17,520,220,60,red,'撳掣上車',24);
      tag(247,520,136,60,teal,'',16);
      micIcon(268,548,white);
      txt(pending?'等緊…':'開咪上車',327,550,18,white,95);
    }else{
      gauge(s);
      let label,btn,hue;
      if(running){
        label=s.hold?(s.mic&&pointer===null?'講完就停聲':'聲量入綠格就放手') :
          s.ready?(s.mic?'嗌「有落呀！」，或者撳實紅掣':'撳實，聲量入綠格就放手'):
          s.mic?'見到提示先嗌「有落呀！」':'等「依家撳實」先出手';
        btn=s.hold?(inBand?(s.mic&&pointer===null?'啱啱好！':'放手！'):'有落呀…'):
          s.ready?'撳實嗌停！':'等埋個站…';
        hue=s.hold&&inBand?teal:s.ready||s.hold?red:'#93513d';
      }else{
        label=s.phase==='braking'&&s.outcome==='ok'?'司機收到…':s.why;
        btn=won?'落車成功！':s.phase==='braking'?
          (s.outcome==='soft'||s.outcome==='late'?'架車繼續行…':'收掣中…'):'過唔到呢關';
        hue=won?teal:red;
      }
      txt(label,200,444,17,won?teal:ink,368);
      const pressed=s.hold&&pointer!==null;
      const width=s.mic&&running?282:366;
      tag(17,pressed?526:520,width,pressed?54:60,hue,btn,24);
      if(s.mic&&running){
        tag(309,520,74,60,'#fff7db','',10);
        micIcon(346,538,teal);
        txt('閂咪',346,566,13);
      }
    }
    c.restore();
  }

  function stopMic(){
    request++;pending=false;
    if(stream)stream.getTracks().forEach(t=>t.stop());
    if(audio&&audio.state!=='closed')audio.close().catch(()=>{});
    stream=audio=meter=samples=null;state.mic=false;
  }
  async function openMic(){
    if(pending||dead)return;
    pending=true;warning='';
    const ticket=++request;
    try{
      if(!navigator.mediaDevices?.getUserMedia)throw Error('unsupported');
      audio=new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state==='suspended')await audio.resume();
      if(dead||ticket!==request)return;
      const mic=await navigator.mediaDevices.getUserMedia({audio:{
        autoGainControl:false,echoCancellation:true,noiseSuppression:true
      }});
      if(dead||request!==ticket){mic.getTracks().forEach(t=>t.stop());return}
      stream=mic;meter=audio.createAnalyser();meter.fftSize=1024;
      audio.createMediaStreamSource(stream).connect(meter);
      samples=new Float32Array(meter.fftSize);
      pending=false;state.mic=true;begin();
    }catch(e){
      if(ticket!==request||dead)return;
      stopMic();warning='開唔到咪，撳左邊紅掣一樣玩到！';
    }
  }
  function readVoice(dt){
    const s=state;
    if(!s.mic||!meter||pointer!==null)return;
    meter.getFloatTimeDomainData(samples);
    let sum=0;for(const v of samples)sum+=v*v;
    const rms=Math.sqrt(sum/samples.length);
    if(!s.ready){noise+=Math.min(dt*3,1)*(Math.min(.024,rms)-noise);return}
    const loud=rms>Math.max(.007,noise*2.5);
    if(loud){onset+=dt;silence=0}else{silence+=dt;if(!s.hold)onset=0}
    if(onset>.045)s.hold=true;
    if(!s.hold)return;
    // Use a peak over the whole phrase so normal pauses do not lose power.
    peak=Math.max(peak,rms);
    s.power=clamp((20*Math.log10(Math.max(.0001,peak))+50)/47,0,1);
    if(silence>.155||s.power>=.995)release();
  }
  function begin(){
    let s=state, i=s.score;
    s.phase='run';s.age=0;s.hold=s.ready=false;pointer=null;
    s.name=stops[(seed+i)%8];s.why=s.line=s.outcome='';
    s.power=s.raw=onset=peak=silence=0;
    s.speed=Math.min(180,83+i*10+frac(17*i+8)*10);
    s.d=Math.round(397+frac(i+13)*90+s.speed*.52);
    s.tol=Math.max(27,49-i*3);
    const center=.56+(frac(i+610)-.5)*.082;
    const width=Math.max(.104,.216-i*.014)+(s.mic?.045:0);
    s.low=center-width;s.high=center+width;
    api.sfx('step');
  }
  function release(){
    const s=state;
    if(s.phase!=='run'||!s.hold)return;
    s.hold=false;pointer=null;
    let err=s.d-s.speed*brake/2;
    if(s.power<s.low)result('soft','師傅聽唔到！','太細聲，司機照踩油');
    else if(s.power>s.high)result('loud','成車人彈起！','太大聲，嚇到司機急煞');
    else if(err>s.tol)result('early','未到喎，靚仔！','叫早咗，仲要行一段路');
    else if(err<-s.tol)result('late','入咗隧道喇！','叫得太遲，下一站先落');
    else result('ok','唔該晒，師傅！','時機同聲量都啱啱好');
  }
  function result(outcome,line,why){
    const s=state;
    pointer=null;s.hold=false;s.outcome=outcome;s.line=line;s.why=why;
    s.phase='braking';s.age=0;
    if(outcome!=='ok')stopMic();
    api.sfx(outcome==='ok'?'pop':'hit');
  }
  function advance(dt){
    const s=state;s.time+=dt;s.age+=dt;
    if(s.phase==='run'){
      let delta=s.speed*dt;s.road+=delta;s.d-=delta;
      const until=s.d/s.speed-brake/2;
      if(!s.ready&&until<=(s.low+s.high)*.55+.28){
        s.ready=true;
        if(!s.mic)api.sfx('pop');
      }
      if(pointer!==null){
        s.raw+=dt;s.power=Math.min(1,s.raw/1.10);
        if(s.power>=1)release();
      }else readVoice(dt);
      if(s.phase==='run'&&until<-(s.tol/s.speed+.10))
        result('late','入咗隧道喇！','叫得太遲，下一站先落');
    }else if(s.phase==='braking'){
      const rolling=s.outcome==='soft'||s.outcome==='late',stop=s.outcome==='loud'?.30:brake;
      const t=Math.min(stop,s.age),u=Math.max(0,s.age-dt);
      const step=s.speed*(t-u)*(rolling?1:1-(t+u)/(2*stop));
      s.road+=step;s.d-=step;
      if(t>=stop){
        s.phase=s.outcome==='ok'?'won':'lost';s.age=0;
        if(s.phase==='won'){s.score++;api.sfx('win')}else api.sfx('lose');
      }
    }else if(s.phase==='won'&&s.age>=1.28)begin();
    if(s.phase!=='intro'){
      if(!track.length||s.time-track[track.length-1].time>=.028)track.push({...s});
      while(track.length&&track[0].time<s.time-7.15)track.shift();
    }
  }
  function localPoint(e){
    const r=canvas.getBoundingClientRect();
    return [(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*600/r.height];
  }
  function press(id,x,y){
    if(finished||dead||pointer!==null)return;
    const s=state;
    if(s.phase==='intro'){
      if(y>=509&&y<=599){
        if(x>=243)openMic();
        else{stopMic();begin()}
      }
      return;
    }
    if(s.phase!=='run')return;
    if(s.mic&&y>=509&&x>=306){
      stopMic();s.hold=false;s.power=s.raw=0;api.sfx('step');return;
    }
    pointer=id;s.hold=true;s.power=s.raw=0;
  }
  function down(e){
    if(e.button!==0||!e.isPrimary)return;
    e.preventDefault();
    press(e.pointerId,...localPoint(e));
    if(pointer===e.pointerId)canvas.setPointerCapture(e.pointerId);
  }
  function up(e){
    if(pointer===e.pointerId)release();
  }
  function cancel(e){
    if(pointer===e.pointerId){pointer=null;state.hold=false;state.raw=state.power=0}
  }
  function key(e){
    if(finished||dead||e.code!=='Space'||e.altKey||e.ctrlKey||e.metaKey||
        /INPUT|BUTTON|TEXTAREA|SELECT/.test(e.target?.tagName))return;
    e.preventDefault();
    if(e.type==='keydown'){if(!e.repeat)press('key',150,552)}
    else if(pointer==='key')release();
  }
  function replay(){
    if(dead||!finished||!track.length)return Promise.resolve();
    if(movie)return movie.promise;
    let resolve;
    const promise=new Promise(r=>resolve=r);
    movie={index:0,elapsed:0,resolve,promise,
      duration:Math.max(4,track[track.length-1].time-track[0].time)};
    last=0;frame=requestAnimationFrame(tick);
    return promise;
  }
  function tick(t){
    if(dead)return;
    const dt=last?clamp((t-last)*.001,0,.06):0;last=t;
    if(movie){
      movie.elapsed+=dt;
      const now=track[0].time+movie.elapsed;
      while(movie.index+1<track.length&&track[movie.index+1].time<=now)movie.index++;
      draw(track[movie.index],true);
      if(movie.elapsed>=movie.duration){
        const done=movie.resolve;movie=null;done();return;
      }
    }else{
      advance(dt);draw(state);
      if(state.phase==='lost'&&state.age>=1.05){
        finished=true;stopMic();
        api.finish(state.score,state.name+' ｜ '+state.why,replay);
        return;
      }
    }
    frame=requestAnimationFrame(tick);
  }
  const listeners=[
    [canvas,'pointerdown',down],[canvas,'pointerup',up],
    [canvas,'pointercancel',cancel],[canvas,'lostpointercapture',cancel],
    [window,'keydown',key],[window,'keyup',key]
  ];
  for(const [el,ev,fn] of listeners)el.addEventListener(ev,fn);
  draw(state);frame=requestAnimationFrame(tick);
  return {destroy(){
    if(dead)return;
    dead=true;stopMic();cancelAnimationFrame(frame);
    for(const [el,ev,fn] of listeners)el.removeEventListener(ev,fn);
    canvas.style.touchAction=oldTouch;
    if(movie){movie.resolve();movie=null}
  }};
};
