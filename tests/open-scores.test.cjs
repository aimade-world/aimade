// No game stops at a fixed score, so every weekly board can keep moving. These bots read each game's state and
// play well past the old targets (5 colour rounds, 20 buns, 12 glasses, 12 baskets, 5 extra dumplings).
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8').replace(/\r\n/g,'\n'),noop=()=>{};
const paper=()=>new Proxy({},{get:(o,k)=>k in o?o[k]:/Gradient$/.test(String(k))?()=>({addColorStop:noop}):noop,set:(o,k,v)=>(o[k]=v,true)});

function colour(exact,rounds){
  let score=0,over=false,def,played=0,seed=20261230;const g=paper();
  // The same colours every run: a grey target would make the opposite colour a near miss and the result a matter of luck.
  const random=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};
  const P=new Proxy({W:400,H:640,T:zh=>zh,g,keys:{},rand:(a,b)=>a+random()*(b-a),clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),add(n){score+=n},over(){over=true}},{get:(o,k)=>k in o?o[k]:noop});
  vm.runInNewContext(read('play/colour/game.js'),{Play:make=>{def=make(P)}});def.reset();
  for(let f=0;f<60*600&&!over&&played<rounds;f++){
    const s=def.peek();
    if(s.phase==='mix'){Object.assign(s.mix,exact?s.aim:{h:(s.aim.h+180)%360,s:1-s.aim.s,v:1-s.aim.v});def.key('Enter');played++}
    else if(s.phase==='show'&&s.clock>.5)def.key('Enter');
    def.update(1/60);def.draw(g,f/60);
  }
  for(let f=0;f<60;f++){if(def.peek().phase==='show'&&def.peek().clock>.5)def.key('Enter');def.update(1/60)}
  return {score,over,played};
}
test('Colour Memory has no last round: a sharp eye plays on, three misses end it',()=>{
  const sharp=colour(true,12);assert.equal(sharp.over,false);assert.equal(sharp.score,1200);
  const poor=colour(false,12);assert.equal(poor.over,true);assert.equal(poor.played,3);
});

// The street arcade games keep their state private, so the test adds one line that exposes it.
function food(id,seconds){
  const raf=new Map();let clock=1000,nextId=0,score;
  const target=()=>{const L=new Map();return {addEventListener(k,f){if(!L.has(k))L.set(k,new Set());L.get(k).add(f)},removeEventListener(k,f){L.get(k)?.delete(f)},fire(k,p){for(const f of L.get(k)||[])f({type:k,target:this,...p})}}};
  const sheet=()=>{const c=Object.assign(target(),{style:{},width:800,height:1200,tabIndex:0,getBoundingClientRect:()=>({left:0,top:0,width:400,height:600}),setPointerCapture:noop,releasePointerCapture:noop,focus:noop,getAttribute:()=>null,setAttribute:noop,removeAttribute:noop}),g=paper();g.canvas=c;g.measureText=s=>({width:String(s).length*15});c.getContext=()=>g;return c};
  const canvas=sheet(),win=Object.assign(target(),{Games:{},performance:{now:()=>clock},requestAnimationFrame(f){raf.set(++nextId,f);return nextId},cancelAnimationFrame(k){raf.delete(k)}});
  const hook="const s={score:0,life:3,t:0,phase:'idle',final:false};",src=read('play/club/foodgames.js');assert(src.includes(hook));
  vm.runInNewContext(src.replace(hook,hook+'window.__s=s;'),{window:win,document:{activeElement:canvas,querySelector:()=>null,createElement:sheet},navigator:{},performance:win.performance,requestAnimationFrame:win.requestAnimationFrame,cancelAnimationFrame:win.cancelAnimationFrame});
  const game=win.Games[id](canvas,{en:false,seed:33,skin:0,target:0,daily:false,custom:null,code:'',sfx:noop,finish(v){score=v}}),s=win.__s;
  const touch=(phase,x,y)=>canvas.fire('pointer'+phase,{button:0,pointerId:1,pointerType:'touch',isPrimary:true,clientX:x,clientY:y,cancelable:true,preventDefault:noop}),tap=(x,y)=>{touch('down',x,y);touch('up',x,y)};
  let held=false,want=0;
  for(let f=0;f<seconds*60&&score===undefined;f++){
    if(id==='tower'){
      if(s.phase==='idle'||s.phase==='move'){const seat=s.stack.length?s.stack.at(-1).x+Math.sin(s.angle)*Math.min(225,42*s.stack.length):200,y=433-s.score*49+s.cam;
        if(Math.abs(s.x+122*s.speed*Math.cos(s.phase0)*.055*Math.sqrt(Math.max(8,y-s.y)/770)-seat)<7)tap(200,300)}
    }else if(id==='tea'){
      if(!held&&(s.phase==='idle'||s.phase==='ready')){touch('down',200,545);held=true;want=0}
      else if(held&&s.phase==='pour'){if(!want){let lo=.12,hi=4;for(let i=0;i<40;i++){const m=(lo+hi)/2;m*s.rate+.043*(1-Math.exp(-m*2.8))<s.aim?lo=m:hi=m}want=lo}if(s.age>=want-1/120){touch('up',200,545);held=false}}
      else if(s.phase!=='pour')held=false;
    }else if(s.phase==='idle')tap(200,300);
    else if(s.phase==='pick'&&s.age>.2){const n=s.items.indexOf(s.target),cols=s.count===4?2:3,rows=s.count/cols;tap(200+(n%cols-(cols-1)/2)*(cols===2?169:121),312+(Math.floor(n/cols)-(rows-1)/2)*(rows===2?167:117))}
    clock+=1000/60;for(const [k,fn] of [...raf])if(raf.delete(k))fn(clock);
  }
  const reached=s.score;game.destroy();return {reached,finished:score!==undefined};
}
test('Bun Tower, Milk Tea and Dim Sum Shuffle run past their old targets',()=>{
  for(const [id,old,seconds] of [['tower',20,60],['tea',12,90],['dimsum',12,150]]){const r=food(id,seconds);assert(r.reached>old+3,`${id} reached ${r.reached}`);assert.equal(r.finished,false,id+' ended while the bot was still winning')}
});
test('Fishball Bank Shot takes twelve extra dumplings and its code still fits a link',()=>{
  const src=read('play/fishshot/game.js'),G=vm.runInNewContext(src.slice(src.indexOf('const Game = ('),src.indexOf('const Food = ('))+';Game');
  let shot=null;for(let a=0;a<720&&!shot;a++)for(let p=3;p<32;p++)if(G.run([],{a,p}).hit){shot={a,p};break}
  assert(shot,'the opening table has a shot');
  // Pack the table greedily, keeping the known shot open, the way a careful player would.
  const list=[];for(let y=367;y>=158&&list.length<12;y-=11)for(let x=46;x<=354&&list.length<12;x+=11){const q={x,y};if(G.legal(list,q)&&G.run([...list,q],shot).hit)list.push(q)}
  assert(list.length>5,'more than the old five fit: '+list.length);
  const code=G.encode(list,shot,1),back=G.decode(code);assert(back&&back.list.length===list.length,'code survives a round trip');
  assert(code.length<=40,'fits the 40 characters a challenge link carries');assert.match(code,/^FB[-A-Z2-9]{5,37}$/);
  assert(read('play/club/shell.js').includes('/^FB[-A-Z2-9]{5,37}$/'),'the code box accepts the longer codes');
});
test('The limits in the database leave room above the old targets',()=>{
  const sql=read('supabase/migrations/20261228_arcade_open_scores.sql'),max=slug=>Number(sql.match(new RegExp(`\\('${slug}',[\\d.]+,[\\d.]+,(\\d+)\\)`))[1]);
  assert(max('colour')>500&&max('tower')>20&&max('tea')>12&&max('baskets')>12&&max('fishshot')===1300);
});
