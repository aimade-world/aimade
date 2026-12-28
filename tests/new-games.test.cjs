'use strict';
// The ten games added on 2026-12-29, each played by a simple bot that reads the game's own peek().
// A sensible player has to be able to score, careless play has to end the round, and even a machine playing
// as fast as the rules allow has to stay inside the score limit the database will apply.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const sql=read('supabase/migrations/20261229_arcade_ten_more_games.sql');
const limit=slug=>{const m=sql.match(new RegExp(`\\('${slug}',([\\d.]+),([\\d.]+),(\\d+)\\)`));assert(m,slug+' has no row');return {base:+m[1],per:+m[2],max:+m[3]}};
// The same numbers every run, so a failure can be repeated.
function seeded(seed){let a=seed>>>0;return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
function load(slug,seed=1){
  const random=seeded(seed),keys={};let score=0,over=false,def;
  const ctx=new Proxy({},{get:(t,k)=>k in t?t[k]:typeof k!=='string'?undefined:/Gradient$/.test(k)?()=>({addColorStop(){}}):()=>{},set:(t,k,v)=>(t[k]=v,true)});
  const real={W:400,H:640,T:zh=>zh,en:0,calm:false,g:ctx,keys,rand:(a,b)=>a+random()*(b-a),pick:a=>a[Math.floor(random()*a.length)],clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
    add(n){assert(Number.isInteger(n)&&n>=0,slug+' added '+n);score+=n},over(){over=true}};
  Object.defineProperty(real,'score',{get:()=>score});
  const P=new Proxy(real,{get:(t,k)=>k in t||typeof k!=='string'?t[k]:()=>{}}),maths=Object.create(Math);maths.random=random;
  vm.runInNewContext(read(`play/${slug}/game.js`),{Play:make=>{def=make(P)},Math:maths});def.reset();
  return {def,keys,ctx,random,get score(){return score},get over(){return over}};
}
// One round at 60 frames a second. Returns the final score and the largest amount by which the score ever
// ran ahead of base + per_second x seconds (zero or less means the limit was never reached).
function play(slug,bot,seconds,seed){
  const G=load(slug,seed),L=limit(slug);let ahead=-Infinity,t=0;
  for(let f=0;f<seconds*60&&!G.over;f++){t=f/60;bot(G,t);if(G.over)break;G.def.update(1/60);if(f%30===0)G.def.draw(G.ctx,t);ahead=Math.max(ahead,G.score-L.base-L.per*t)}
  return {score:G.score,over:G.over,secs:t,ahead,max:L.max};
}
const far=(a,b)=>Math.abs(((a-b)%6.2832+9.4248)%6.2832-3.1416);
const every=(G,secs,t)=>{if(t<(G.next||0))return false;G.next=t+secs;return true};
// pace is the seconds between moves: about .3 for a person, close to nothing for a machine.
const BOTS={
  cans:()=>(G,t)=>{const s=G.def.peek();G.def.tap(200,300);G.def.move(s.ball.x+Math.sin(t*1.3)*24)},
  junction:()=>(G,t)=>{
    const s=G.def.peek(),red=s.green==='v'?'h':'v',busy=s.q.some((q,i)=>s.LANES[i].ax===s.green&&q.some(c=>c.p>s.LANES[i].stop-56&&c.p<s.LANES[i].stop+s.B+s.L+6));
    let wait=0,queued=0,mine=0;s.q.forEach((q,i)=>q.forEach(c=>{if(s.LANES[i].ax===red){wait=Math.max(wait,c.wait);if(c.v===0)queued++}else if(c.p<=s.LANES[i].stop)mine++}));
    if(t>=(G.hold||0)&&((wait>1.5||queued>=2&&!mine)&&!busy||wait>s.pat-.35)){G.def.tap(200,300);G.hold=t+.5}
  },
  pinwheel:pace=>(G,t)=>{const s=G.def.peek();if(s.fly||s.done||s.cool>0||t<(G.next||0))return;const a=((1.5708-(s.rot+s.w*s.lead))%6.2832+6.2832)%6.2832;if(s.pins.every(p=>far(p.a,a)>s.GAP+.05)){G.def.tap(200,300);G.next=t+pace}},
  alley:pace=>(G,t)=>{
    if(!every(G,pace,t))return;const s=G.def.peek();if(s.done)return;const from=new Map([[s.me,-1]]),todo=[s.me];
    while(todo.length){const c=todo.shift();for(const x of s.near(c))if(!from.has(x)&&s.open.has(s.key(c,x))){from.set(x,c);todo.push(x)}}
    let c=s.exit;while(from.get(c)!==s.me)c=from.get(c);const d=c-s.me;G.def.key(d===1?'ArrowRight':d===-1?'ArrowLeft':d>0?'ArrowDown':'ArrowUp');
  },
  scaffold:pace=>(G,t)=>{if(!every(G,pace,t))return;const s=G.def.peek(),next=s.rows[1].s;G.def.tap((next?-next:s.side)<0?100:300,300)},
  boba:pace=>(G,t)=>{
    const s=G.def.peek();if(s.ball||s.cur==null||!every(G,pace,t))return;let best=-1.57,top=-1;
    for(let a=-2.95;a<=-.19;a+=.03){const w=s.path(a);if(!w.cell)continue;const [r,c]=w.cell,k=s.id(r,c);s.grid.set(k,s.cur);const n=s.group(r,c,v=>v===s.cur).size;s.grid.delete(k);const v=(n>=3?n*10:n)-r*.3;if(v>top){top=v;best=a}}
    s.set(best);s.fire();
  },
  rps:pace=>(G,t)=>{const s=G.def.peek();if(s.pause>0){G.seen=null;return}G.seen??=t;if(t-G.seen<pace)return;G.def.key(String(s.order.indexOf(s.want)+1));G.seen=null},
  mirror:pace=>(G,t)=>{const s=G.def.peek();if(s.done||!every(G,pace,t))return;for(const [k,m] of s.sol)if(s.mir.get(k)!==m){s.flip(k);return}},
  hopscotch:pace=>(G,t)=>{if(!every(G,pace,t))return;const r=G.def.peek().active;if(r)G.def.tap([72,200,328][r.need.find(x=>!r.got.includes(x))],300)},
  goldfish:pace=>(G,t)=>{
    const s=G.def.peek();if(s.down||s.torn>0||!every(G,pace,t))return;let best=null,n=0;G.since??=t;
    const at=o=>({x:o.x+Math.cos(o.a)*s.KIND[o.k].v*.2,y:o.y+Math.sin(o.a)*s.KIND[o.k].v*.2});
    for(const f of s.fish){const p=at(f),c=s.fish.filter(o=>{const q=at(o);return Math.hypot(q.x-p.x,q.y-p.y)<s.NR-12}).length;if(c>n){n=c;best=p}}
    if(best&&(n>=2||t-G.since>1.5)){G.def.tap(best.x,best.y);G.def.release();G.since=t}else G.next=t+.05;
  }
};
// [a person's pace, what that player should at least reach in 60 seconds, a machine's pace]
const PLAN={cans:[0,25,0],junction:[0,50,0],pinwheel:[.3,60,0],alley:[.3,25,.03],scaffold:[.2,150,.02],boba:[.8,60,.1],rps:[.5,40,0],mirror:[1,50,.02],hopscotch:[.2,100,.04],goldfish:[.4,60,.26]};
test('The ten new games are in the list, each with a score limit',()=>{const games=require('../play/games.js');for(const slug in PLAN){assert(games.some(g=>g.slug===slug),slug);const L=limit(slug);assert(L.per>0&&L.max>=2000,slug)}assert.equal(Object.keys(BOTS).length,10)});
for(const slug in PLAN){
  const [human,least,machine]=PLAN[slug];
  test(`${slug}: a sensible player scores, and no fixed score ends the round`,()=>{
    const r=play(slug,BOTS[slug](human),60,7);assert(r.score>=least,`${slug} bot reached only ${r.score}`);
    // Whatever ends a round, it is not a target: the machine goes past the person's score in the same game.
    const m=play(slug,BOTS[slug](machine),240,7);assert(m.score>r.score,`${slug} machine ${m.score} did not pass ${r.score}`);
  });
  test(`${slug}: the fastest play the rules allow stays inside the score limit`,()=>{
    for(const seed of [3,11]){const r=play(slug,BOTS[slug](machine),240,seed);assert(r.ahead<=0,`${slug} ran ${r.ahead.toFixed(1)} ahead of its limit`);assert(r.score<r.max,slug+' reached hard_max')}
  });
  test(`${slug}: careless play ends the round`,()=>{
    const G=load(slug,5),r=G.random,KEYS=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter','1','2','3'];let f=0;
    for(;f<300*60&&!G.over;f++){const x=r()*440-20,y=r()*700-30;if(r()<.1){G.def.tap?.(x,y);G.def.move?.(x,y)}if(r()<.2)G.def.move?.(x,y);if(r()<.06)G.def.release?.();if(r()<.05){const k=KEYS[Math.floor(r()*KEYS.length)];G.keys[k]=true;G.def.key?.(k,false)}if(r()<.05)for(const k in G.keys)delete G.keys[k];G.def.update(1/60)}
    assert(G.over,slug+' was still going after 300 seconds of random play');
  });
}
