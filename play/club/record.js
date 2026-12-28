/* Captures only the game canvas. No camera, microphone, storage or network. */
window.recordArcade = async function (canvas, replay, title, scoreText) {
  'use strict';
  const unavailable = '呢個瀏覽器未支援錄製遊戲短片，試吓用新版 Chrome 或 Safari。';
  const failed = '今次錄唔到短片，請留喺遊戲畫面再試。';
  const clip = document.createElement('canvas');
  clip.width = 720;
  clip.height = 1280;
  if (!window.MediaRecorder || !clip.captureStream || !window.File) throw new Error(unavailable);
  if (!canvas?.width || !canvas?.height || typeof replay !== 'function') throw new Error('暫時未有重播可以錄製。');
  const c = clip.getContext('2d', {alpha:false});
  if (!c) throw new Error(unavailable);

  const ink = '#302334', jade = '#087664', paper = '#fff5d6', gold = '#ffdb43', red = '#d83729';
  const font = '"Noto Sans HK","PingFang HK","Microsoft JhengHei",system-ui,sans-serif';
  function panel(x,y,w,h,r,color,edge=ink,weight=4){
    c.beginPath();
    if (c.roundRect) c.roundRect(x,y,w,h,r);
    else c.rect(x,y,w,h);
    c.fillStyle=color; c.fill();
    if(edge){ c.strokeStyle=edge; c.lineWidth=weight; c.stroke() }
  }
  function words(value,x,y,size,width,color,outline=false){
    const text=String(value);
    c.font='950 '+size+'px '+font;
    const scale=Math.min(1,width/Math.max(1,c.measureText(text).width));
    c.font='950 '+Math.floor(size*scale)+'px '+font;
    c.lineJoin='round'; c.textBaseline='middle'; c.textAlign='center';
    if(outline){
      c.strokeStyle=ink; c.lineWidth=8;
      c.strokeText(text,x,y+3,width); c.strokeText(text,x,y,width);
    }
    c.fillStyle=color; c.fillText(text,x,y,width);
  }
  function spark(x,y,r){
    c.beginPath(); c.moveTo(x-r,y);
    c.quadraticCurveTo(x,y,x,y-r*1.4); c.quadraticCurveTo(x,y,x+r,y);
    c.quadraticCurveTo(x,y,x,y+r*1.4); c.quadraticCurveTo(x,y,x-r,y);
    c.fillStyle=gold; c.fill();
  }
  // Keep lettering outside the playfield and preserve the source aspect ratio.
  const fit=Math.min(688/canvas.width,1032/canvas.height);
  const w=Math.round(canvas.width*fit),h=Math.round(canvas.height*fit);
  const x=Math.floor((720-w)/2),y=Math.floor((1280-h)/2);
  c.fillStyle='#074b42'; c.fillRect(0,0,720,1280);
  for(let j=0;j<1280;j+=64)for(let i=0;i<720;i+=64){
    panel(i+1,j+1,62,62,3,'#4ba687',null);
    panel(i+3,j+3,60,60,3,((i+j)/64)%3?jade:'#107f6a',null);
  }
  const wash=c.createLinearGradient(0,0,0,1280);
  wash.addColorStop(0,'#fff8b918');wash.addColorStop(1,'#10193133');
  c.fillStyle=wash;c.fillRect(0,0,720,1280);
  c.save();c.translate(145,56);c.rotate(-.037);
  panel(-116,-34,232,74,13,ink);
  panel(-116,-39,232,74,13,red);
  panel(-108,-31,216,58,7,red,paper,2);
  words('街坊機舖',0,-4,41,198,paper);
  c.restore();
  spark(288,42,11);spark(681,68,12);
  words(title,484,52,54,355,paper,true);
  panel(x-10,y-7,w+20,h+20,22,ink);
  panel(x-10,y-10,w+20,h+20,22,red);
  panel(x-5,y-5,w+10,h+10,17,gold,ink,3);
  panel(22,1180,676,87,15,ink);
  panel(22,1175,676,87,15,paper);
  panel(414,1184,273,69,11,gold,ink,3);
  words(scoreText||'挑戰完成',218,1216,44,358,red);
  words('你又得唔得？',552,1216,37,254,ink);
  c.beginPath();
  if(c.roundRect)c.roundRect(x,y,w,h,12);else c.rect(x,y,w,h);
  c.clip();
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  const paint=()=>c.drawImage(canvas,x,y,w,h);
  paint();

  let stream,rec,raf=0,timer=0,stopping=false,problem=null,finished;
  const parts=[];
  const done=new Promise(resolve=>{finished=resolve});
  function abort(){
    problem=new Error(failed);
    finished();
  }
  const clean=()=>{
    cancelAnimationFrame(raf);clearTimeout(timer);
    window.removeEventListener('pagehide',abort);
    if(rec){
      rec.ondataavailable=rec.onerror=rec.onstop=null;
      try{if(rec.state!=='inactive')rec.stop()}catch{}
    }
    if(stream)for(const track of stream.getTracks())track.stop();
  };
  try{
    try{stream=clip.captureStream(30)}catch{throw new Error(unavailable)}
    if(!stream.getVideoTracks().length)throw new Error(unavailable);
    const formats=['video/mp4;codecs=avc1.42E01F','video/mp4','video/webm;codecs=vp8','video/webm',''];
    let format='';
    for(const mime of formats){
      try{
        if(mime&&MediaRecorder.isTypeSupported&&!MediaRecorder.isTypeSupported(mime))continue;
        const opts={videoBitsPerSecond:4100000};
        if(mime)opts.mimeType=mime;
        const candidate=new MediaRecorder(stream,opts);
        candidate.ondataavailable=e=>{if(e.data?.size)parts.push(e.data)};
        candidate.onerror=abort;
        candidate.onstop=()=>{if(!stopping)abort();else finished()};
        candidate.start();
        rec=candidate;format=mime;
        break;
      }catch{}
    }
    if(!rec)throw new Error(unavailable);
    timer=setTimeout(abort,45000);
    window.addEventListener('pagehide',abort,{once:true});
    let previous=-100;
    function frame(t){
      if(t-previous>=30){
        try{paint()}catch{abort();return}
        previous=t;
      }
      raf=requestAnimationFrame(frame);
    }
    paint();raf=requestAnimationFrame(frame);
    // Keep replay() synchronous at invocation so games retain the user's gesture.
    await Promise.race([Promise.resolve(replay()),done]);
    if(problem||rec.state==='inactive')throw problem||new Error(failed);
    paint();
    await Promise.race([new Promise(resolve=>setTimeout(resolve,390)),done]);
    if(problem||rec.state==='inactive')throw problem||new Error(failed);
    stopping=true;rec.stop();
    await done;
    if(problem||!parts.length)throw problem||new Error(failed);
    const mime=(parts[0].type||rec.mimeType||format||'video/webm').split(';')[0].toLowerCase();
    const ext=mime.includes('mp4')?'mp4':'webm';
    const name=String(title||'街坊機舖').replace(/[^a-z0-9\u3400-\u9fff！_-]/gi,'').slice(0,30)||'街坊機舖';
    return new File(parts,name+'-'+Date.now()+'.'+ext,{type:mime});
  }catch(error){
    if(error?.message===unavailable)throw error;
    throw new Error(failed);
  }finally{clean()}
};
