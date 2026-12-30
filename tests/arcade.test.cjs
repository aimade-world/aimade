const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{spawnSync}=require('node:child_process');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),games=require('../play/games.js');

test('Generated game pages and sitemap match the game list',()=>{const r=spawnSync(process.execPath,['tools/build-play.cjs','--check'],{cwd:root,encoding:'utf8'});assert.equal(r.status,0,r.stderr)});
test('Every game has its script, cover and both languages',()=>{assert(games.length>=6);for(const g of games){assert.match(g.slug,/^[a-z0-9-]+$/);for(const f of ['game.js','cover.jpg','index.html'])assert(fs.existsSync(path.join(root,'play',g.slug,f)),g.slug+'/'+f);for(const k of ['title','line','how','unit','tag'])assert(g[k].length===2&&g[k].every(Boolean),g.slug+'.'+k);assert(g.tips.length>=2&&g.tips.every(t=>t.length===2&&t.every(Boolean)),g.slug+'.tips')}});
test('Game pages carry their own address and preview, and run no inline or remote script',()=>{for(const g of games)for(const dir of ['play','en/play']){const html=read(`${dir}/${g.slug}/index.html`);assert(html.includes(`<link rel="canonical" href="https://aimade.world/${dir}/${g.slug}/">`));assert(html.includes(`content="https://aimade.world/play/${g.slug}/cover.jpg"`));assert(html.includes("script-src 'self';"));assert(html.includes("connect-src https://ulntmokjyvbxmkdejagt.supabase.co;"));assert(!/<script(?![^>]*\bsrc="\/play\/)/.test(html));assert(!/\son[a-z]+=/i.test(html))}});
test('Best scores stay local: game code makes no network calls',()=>{for(const f of ['play/engine.js','assets/arcade.js',...games.map(g=>`play/${g.slug}/game.js`)])assert.doesNotMatch(read(f),/\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|eval\(/,f)});
function arcade(store={},list=games){const box={hidden:true,innerHTML:''},ctx=vm.createContext({window:{AIMadeGames:list},document:{getElementById:()=>box,addEventListener(){}},localStorage:{getItem:k=>store[k]??null},location:{}});vm.runInContext(read('assets/arcade.js'),ctx);return {box,api:ctx.window.AIMadeArcade}}
test('Wall lists every game, shows a saved best and hides on request',()=>{const {box,api}=arcade({'aimade_best_v1:tram':'12','aimade_best_v1:neon':'{bad'});api.render(true,'zh');assert.equal(box.hidden,false);assert.equal((box.innerHTML.match(/class="play-card"/g)||[]).length,games.length);assert(box.innerHTML.includes('最佳 12'));api.render(true,'en');assert(box.innerHTML.includes('Tram Stacker'));api.render(false,'zh');assert.equal(box.hidden,true);assert.equal(box.innerHTML,'')});
test('Wall escapes text and drops unsafe slugs',()=>{const g=games[0],{box,api}=arcade({},[{...g,title:['<b>x</b>','x']},{...g,slug:'../evil"'}]);api.render(true,'zh');assert(box.innerHTML.includes('&lt;b&gt;x'));assert(!box.innerHTML.includes('evil'))});
test('The site’s own listing is never used as a recommendation',()=>{const src=read('assets/app.js'),fn=src.match(/function isOwnHome\(w\)\{.*\}/)[0],own=vm.runInNewContext(`(${fn})`,{URL});assert.equal(own({link:'https://aimade.world/'}),true);assert.equal(own({link:'https://aimade.world/play/tram/'}),false);assert.equal(own({link:'https://aimade.world.evil.test/'}),false);assert.equal(own({link:null}),false);assert(src.includes('&&!isOwnHome(w))'))});
function board(origin,reply){const calls=[],store=new Map(),ctx=vm.createContext({window:{},location:{origin},AbortController,setTimeout,clearTimeout,crypto:globalThis.crypto,localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},fetch:async(u,o)=>{calls.push([u.split('/').pop(),JSON.parse(o.body)]);const r=reply||{status:200,body:'null'};return {ok:r.status<400,text:async()=>r.body}}});vm.runInContext(read('play/board.js'),ctx);return {api:ctx.window.AIMadeBoard,calls}}
test('Previews read the board but never count visits or rounds',async()=>{const {api,calls}=board('http://localhost:4173');await api.visit('home');await api.start('tram');await api.board('tram');assert.deepEqual(calls.map(c=>c[0]),['arcade_board'])});
test('Browser calls match the database function signatures',async()=>{const {api,calls}=board('https://aimade.world'),sql=read('supabase/migrations/20261224_arcade_scores_and_traffic.sql')+read('supabase/migrations/20261225_arcade_live_numbers.sql');await api.visit('home');await api.start('tram');await api.submit('r','阿樂',3);await api.submit('r','阿樂',4);await api.board('tram');await api.totals();assert.equal(calls[2][1].p_player,calls[3][1].p_player);for(const [fn,body] of calls){const args=sql.match(new RegExp(`create function public\\.${fn}\\(([^)]*)\\)`))[1].match(/p_\w+/g)||[];assert.deepEqual(Object.keys(body).sort(),args.sort(),fn)}});
test('A missing backend stays quiet, and only known reasons reach the player',async()=>{const down=board('https://aimade.world',{status:404,body:'{"message":"secret detail"}'}).api;assert.equal(await down.totals(),null);await assert.rejects(down.submit('r','x',1),/^Error: arcade_offline$/);await assert.rejects(board('https://aimade.world',{status:400,body:'{"message":"arcade_name"}'}).api.submit('r','x',1),/arcade_name/)});
test('Every game has a server-side score limit',()=>{const dir=path.join(root,'supabase/migrations'),sql=fs.readdirSync(dir).filter(f=>f.includes('arcade')).map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n');for(const g of games)assert(sql.includes(`('${g.slug}',`),g.slug)});
test('Counts are real or absent, and leader names are escaped',async()=>{const els={},data={plays:55555,today:1234,visitors:0,online:2,games:{tram:{plays:7,online:1}},tops:{tram:{name:'<i>x',score:9}}},ctx=vm.createContext({window:{AIMadeGames:games,AIMadeBoard:{visit(){},totals:async()=>data}},document:{getElementById:id=>els[id]??={hidden:true,innerHTML:''},addEventListener(){}},localStorage:{getItem:()=>null},location:{}});vm.runInContext(read('assets/arcade.js'),ctx);ctx.window.AIMadeArcade.render(true,'zh');assert(new RegExp('id="arcadeStats"><div><b>'+games.length+'</b><span>款遊戲</span></div></div>').test(els.arcade.innerHTML),'only the number of games before the backend answers');await new Promise(r=>setImmediate(r));assert(els.arcadeStats.innerHTML.includes('<b>1,234</b>'));assert(!els.arcadeStats.innerHTML.includes('55,555')&&!els.arcadeStats.innerHTML.includes('總局數'),'the total of rounds is not shown');assert(!els.arcadeStats.innerHTML.includes('累計到訪'));assert(els.arcadeStats.innerHTML.includes('人在線'));assert(els.arcadeWall.innerHTML.includes('7 次遊玩')&&els.arcadeWall.innerHTML.includes('1 人在玩'));assert(!els.arcadeWall.innerHTML.includes('0 次遊玩'));assert(els.arcadeRanks.innerHTML.includes('&lt;i&gt;x'))});
test('Shared games join the wall, the count and the random pick',()=>{const els={},on={},loc={},ctx=vm.createContext({window:{AIMadeGames:games},document:{getElementById:id=>els[id]??={hidden:true,innerHTML:''},addEventListener:(k,f)=>(on[k]??=[]).push(f)},localStorage:{getItem:()=>null},location:loc,Math:Object.assign(Object.create(Math),{random:()=>.999,floor:Math.floor,max:Math.max})});vm.runInContext(read('assets/arcade.js'),ctx);const api=ctx.window.AIMadeArcade,id='3517bbf5-6468-4e23-8eaa-aa02e228c7b4';api.render(true,'zh');api.share([{id,html:'<a class="play-card">SHARED</a>'},{id:'bad"',html:'EVIL'}]);const wall=els.arcadeWall.innerHTML;assert.equal(wall.match(/class="play-card"/g).length,games.length+1);assert(wall.indexOf('SHARED')<wall.indexOf(`/play/${games[1].slug}/`),'not buried after the built-in games');assert(!wall.includes('EVIL'));assert(els.arcadeCount.innerHTML.startsWith(String(games.length+1)));on.click[0]({target:{closest:()=>({dataset:{arcade:'random'}})}});assert.equal(loc.href,'#work/'+id)});
test('Only public game works are requested for the wall, and their text is escaped',()=>{const src=read('assets/app.js'),fn=src.slice(src.indexOf('async function loadSharedGames'),src.indexOf('async function loadFeatured'));for(const s of [".eq('category','game')",".eq('archived',false)",".eq('moderation_status','clear')",'isPublicFeatured(w)','esc(w.title','esc(w.description','esc(w.owner_name'])assert(fn.includes(s),s)});
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
test('Every game names its maker on its card and on both of its pages, the same way a shared work does',()=>{const {box,api}=arcade();api.render(true,'zh');for(const g of games){assert(typeof g.by==='string'&&g.by.trim(),g.slug+' has no maker');assert(box.innerHTML.includes(`<strong>${esc(g.title[0])}</strong><span class="play-by"><span class="avatar av`),g.slug+' card');for(const dir of ['play','en/play']){const html=read(`${dir}/${g.slug}/index.html`);assert(html.includes(`<meta name="author" content="${esc(g.by)}">`)&&html.includes(`<strong>${esc(g.by)}</strong>`),g.slug+' page')}}const shared=read('assets/app.js');assert(shared.includes('</strong><span class="play-by"><span class="avatar av'),'shared games use the same byline');const odd=arcade({},[{...games[0],by:'<i>x'}]);odd.api.render(true,'zh');assert(odd.box.innerHTML.includes('&lt;i&gt;x'),'maker names are escaped')});
test('Each game has a Chinese and an English page that point at each other',()=>{for(const g of games)for(const [i,dir] of [[0,'play'],[1,'en/play']]){const html=read(`${dir}/${g.slug}/index.html`);assert(html.includes(`<html lang="${i?'en':'zh-Hant'}">`));assert(html.includes(`<title>${esc(g.title[i])}`));assert(html.includes(`hreflang="zh-Hant" href="https://aimade.world/play/${g.slug}/"`)&&html.includes(`hreflang="en" href="https://aimade.world/en/play/${g.slug}/"`));assert(html.includes(`id="langLink" href="/${i?'play':'en/play'}/${g.slug}/"`));for(const t of g.tips)assert(html.includes(`<li>${esc(t[i])}</li>`),g.slug+' tip');for(const x of games)if(x!==g)assert(html.includes(`<a href="/${dir}/${x.slug}/">`),'more games stay in the same language')}});
test('Sitemap and the home page footer list every game without needing scripts',()=>{const map=read('sitemap.xml'),home=read('index.html');for(const g of games){for(const dir of ['play','en/play'])assert(map.replace(/\r/g,'').includes(`<loc>https://aimade.world/${dir}/${g.slug}/</loc>\n<lastmod>`),dir+'/'+g.slug);assert(home.includes(`<a href="/play/${g.slug}/" data-game="${g.slug}">${esc(g.title[0])}</a>`),g.slug)}});
test('The English home page links to the English game pages',()=>{const {box,api}=arcade();api.render(true,'zh');assert(box.innerHTML.includes('href="/play/tram/"')&&!box.innerHTML.includes('/en/play/'));api.render(true,'en');assert(box.innerHTML.includes('href="/en/play/tram/"')&&!box.innerHTML.includes('href="/play/'))});
test('A challenge link accepts only a plain score, and sharing puts the score in the link',()=>{const src=read('play/engine.js'),line=src.split(/\r?\n/).find(l=>l.startsWith('const dare='));const dare=q=>vm.runInNewContext(line+';dare',{location:{search:q},URLSearchParams,Number});assert.equal(dare('?c=42'),42);assert.equal(dare('?c=99999'),99999);for(const q of ['','?c=0','?c=-5','?c=100000','?c=4.5','?c=1e3','?c=12abc','?c=%3Cb%3E','?c=042'])assert.equal(dare(q),0,q);assert(src.includes("+slug+'/'+(score>0?'?c='+score:'')"));assert(!/innerHTML/.test(src),'engine builds text nodes only')});
test('The IndexNow key file matches the notifier, which sends every sitemap address',()=>{const tool=read('tools/indexnow.cjs'),key=tool.match(/KEY='([0-9a-f]{32})'/)[1];assert.equal(read(key+'.txt'),key);const r=spawnSync(process.execPath,['tools/indexnow.cjs','--dry'],{cwd:root,encoding:'utf8'}),body=JSON.parse(r.stdout);assert.equal(body.host,'aimade.world');assert.equal(body.keyLocation,`https://aimade.world/${key}.txt`);assert.equal(body.urlList.length,(read('sitemap.xml').match(/<loc>/g)||[]).length);assert(body.urlList.includes('https://aimade.world/en/play/tram/'))});
test('The creators’ page exists in both languages, runs no script and sends people to the form as a game',()=>{for(const [i,dir,lang] of [[0,'share','zh'],[1,'en/share','en']]){const html=read(dir+'/index.html');assert(html.includes(`<link rel="canonical" href="https://aimade.world/${dir}/">`));assert(html.includes('hreflang="zh-Hant" href="https://aimade.world/share/"')&&html.includes('hreflang="en" href="https://aimade.world/en/share/"'));assert(html.includes("default-src 'none';"));assert(!/<script|\son[a-z]+=|style="/i.test(html),'no script, handler or inline style');assert.equal((html.match(new RegExp(`href="/\\?lang=${lang}&amp;new=game#upload"`,'g'))||[]).length,2,'both buttons open the form');assert(html.includes(i?'visitors are still few':'訪客還不多'),'says plainly that the site is new')}});
test('The home page invites creators: a link in the opening, a last tile on the wall and a footer link',()=>{const {box,api}=arcade();api.render(true,'zh');assert(box.innerHTML.includes('<a class="maker" href="/share/">'));assert(/<a class="play-card add-game" href="\/share\/">.*<\/a><\/div><\/section><section id="ranks"/.test(box.innerHTML),'tile is last on the wall');api.render(true,'en');assert(box.innerHTML.includes('<a class="maker" href="/en/share/">')&&box.innerHTML.includes('<a class="play-card add-game" href="/en/share/">'));assert(read('index.html').includes('<a href="/share/" data-share>'));for(const dir of ['share','en/share'])assert(read('sitemap.xml').includes(`<loc>https://aimade.world/${dir}/</loc>`))});
test('A creators’ link sets the language and the game type once, then cleans the address',()=>{const src=read('assets/app.js'),line=src.split(/\r?\n/).find(l=>l.startsWith('const startType='));const run=(search,hash='#upload')=>{const saved={},moved=[];const v=vm.runInNewContext(line+';startType',{URLSearchParams,location:{search,hash,pathname:'/'},storage:{set:(k,x)=>saved[k]=x},history:{replaceState:(a,b,u)=>moved.push(u)}});return {v,saved,moved}};let r=run('?lang=en&new=game&w=abc');assert.equal(r.v,'game');assert.deepEqual(r.saved,{aimade_lang:'en'});assert.deepEqual(r.moved,['/?w=abc#upload']);r=run('?lang=fr&new=app');assert.equal(r.v,null);assert.deepEqual(r.saved,{});assert.deepEqual(r.moved,['/#upload']);r=run('?w=abc');assert.equal(r.v,null);assert.deepEqual(r.moved,[],'other links are left alone');assert(src.includes('fillEditor(d||(startType?{category:startType}:{}))'),'a saved draft still wins')});
// A stand-in for the engine: it plays a game with random taps, drags and keys, in both languages, and checks
// that nothing throws, that scores are whole numbers and that every helper a game calls exists in engine.js.
function simulate(slug,en,seconds=75){
  const api=read('play/engine.js'),block=api.slice(api.indexOf('const api={'),api.indexOf('function start()')),used=new Set(),keys={};let score=0,over=false,def;
  const ctx=new Proxy({},{get:(t,k)=>k in t?t[k]:typeof k!=='string'?undefined:/Gradient$/.test(k)?()=>({addColorStop(){}}):()=>{},set:(t,k,v)=>(t[k]=v,true)});
  const real={W:400,H:640,T:(zh,e)=>en?e:zh,en,calm:false,g:ctx,keys,rand:(a,b)=>a+Math.random()*(b-a),pick:a=>a[Math.floor(Math.random()*a.length)],clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
    add(n){assert(Number.isInteger(n)&&n>=0,slug+' added '+n);score+=n},over(){over=true}};
  Object.defineProperty(real,'score',{get:()=>score});
  const P=new Proxy(real,{get:(t,k)=>{if(k in t||typeof k!=='string')return t[k];used.add(k);return ()=>{}}});
  vm.runInNewContext(read(`play/${slug}/game.js`),{Play:make=>{def=make(P)}});def.reset();
  const KEYS=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' ','Enter','1','2','3','4','5','6'],r=Math.random;let rounds=0,best=0,rest=0;
  for(let f=0;f<seconds*60;f++){
    if(over){if(++rest>40){over=false;rest=0;rounds++;best=Math.max(best,score);score=0;for(const k in keys)delete keys[k];def.reset()}else def.after?.(1/60)}
    else{
      const x=r()*440-20,y=r()*700-30;if(r()<.1){def.tap?.(x,y);def.move?.(x,y)}if(r()<.2)def.move?.(x,y);if(r()<.06)def.release?.();
      if(r()<.05){const k=KEYS[Math.floor(r()*KEYS.length)];keys[k]=true;def.key?.(k,r()<.3)}if(r()<.05)for(const k in keys)delete keys[k];
      def.update(1/60);
    }
    def.draw(ctx,f/60);
  }
  for(const k of used)assert(new RegExp('\\b'+k+'\\b').test(block),slug+' uses P.'+k+', which engine.js does not have');
  return {rounds,best:Math.max(best,score)};
}
test('Every game survives simulated random play in both languages',()=>{for(const g of games)for(const en of [0,1]){const r=g.club?require('./club-simulation.cjs')(g,en):simulate(g.slug,en);assert(r.rounds>=0&&Number.isInteger(r.best),g.slug)}});

test('Street arcade games use AIMade assets and direct, distinct links',()=>{
 const entries=games.filter(g=>g.club);assert.equal(entries.length,14);
 assert.equal(new Set(games.map(g=>g.slug)).size,games.length);
 assert.equal(new Set(entries.map(g=>g.club)).size,entries.length);
 for(const base of ['/play/','/en/play/']){
   const menu=read(base.slice(1)+'club/index.html');
   for(const g of entries){
     const page=read(base.slice(1)+g.slug+'/index.html');
     assert(menu.includes(base+g.slug+'/'),g.slug);
     assert(page.includes('data-club="'+g.club+'"'));
     assert(!page.includes('chatgpt.site'));
     assert(!page.includes('fonts.googleapis.com'));
     for(const [,asset] of page.matchAll(/<script defer src="(\/play\/[^?]+)\?/g))
       assert(fs.existsSync(path.join(root,asset)),asset);
   }
 }
});

test('Visit counts stay off the home page until they are large, and are never made up',async()=>{
 const show=async data=>{const els={},ctx=vm.createContext({window:{AIMadeGames:games,AIMadeBoard:{visit(){},totals:async()=>data}},document:{getElementById:id=>els[id]??={hidden:true,innerHTML:''},addEventListener(){}},localStorage:{getItem:()=>null},location:{}});vm.runInContext(read('assets/arcade.js'),ctx);ctx.window.AIMadeArcade.render(true,'zh');await new Promise(r=>setImmediate(r));return els.arcadeStats.innerHTML};
 const small=await show({today:10,visitors:139,online:1});
 assert(!small.includes('今日到訪')&&!small.includes('累計到訪')&&!small.includes('139'));
 assert(small.includes('<b>'+games.length+'</b><span>款遊戲</span>')&&small.includes('<b>1</b><span>人在線</span>'));
 const big=await show({today:100,visitors:1000,online:0});
 assert(big.includes('<b>100</b><span>今日到訪</span>')&&big.includes('<b>1,000</b><span>累計到訪</span>')&&!big.includes('人在線'));
 // Every number on the row is either the length of the list or what the backend returned.
 assert(!/\d{3,}/.test(read('assets/arcade.js').split('const stats=')[1].split('\n')[0]));
});
test('Man Lei pages offer the recorded scores as targets to beat, and nothing else about them',()=>{
 const entries=games.filter(g=>g.by==='萬利遊戲');
 const data=JSON.parse(read('play/manlei/runs.json'));
 assert.deepEqual(Object.keys(data).sort(),entries.map(g=>g.slug).sort());
 assert.equal(entries.length,10);
 // How these scores were recorded is not something the pages talk about.
 const hidden=/aiRounds|ml-qa|AI 試玩|試玩榜|試玩紀錄|AI rounds|playtest/i;
 for(const base of ['/play/','/en/play/']){
   const menu=read(base.slice(1)+'manlei/index.html');
   assert(!hidden.test(menu));
   assert.equal((menu.match(/class="beat"/g)||[]).length,10);
   for(const g of entries){
     const scores=data[g.slug],route=base+g.slug+'/';
     assert(scores.length>=10&&scores.length<=18,g.slug);
     assert(!('aiRounds' in g));
     assert(scores.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=99999));
     const best=[...new Set(scores)].sort((a,b)=>b-a).slice(0,3);
     assert(menu.includes('href="'+route+'?c='+best[0]+'"'),g.slug);
     const page=read(route.slice(1)+'index.html');
     const trial=page.split('<section class="trials">')[1].split('</section>')[0];
     assert(page.includes('id="board" hidden'));
     assert(!page.includes('fonts.googleapis.com'));
     assert(page.includes('src="/play/manlei/locale.js?'));
     assert.deepEqual([...trial.matchAll(/\?c=(\d+)"/g)].map(m=>+m[1]),best);
     assert.deepEqual([...trial.matchAll(/<b>0(\d)<\/b>/g)].map(m=>+m[1]),best.map((s,k)=>k+1));
     assert(!hidden.test(page),g.slug);
   }
 }
 assert(!/\b(?:aiRounds|manlei\/runs)\b/.test(read('play/board.js')));
 for(const file of ['play/games.js','assets/arcade.js','assets/app.css','index.html'])assert(!hidden.test(read(file)),file);
});
