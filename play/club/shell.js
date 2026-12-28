(()=>{
'use strict';
const $=s=>document.getElementById(s), q=(selector)=>document.querySelector(selector);
const addIcon=(p)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
const icons={
 games:'M6 6h12q3 0 4 11 0 4-3 2l-3-3H8l-3 3q-4 2-3-3Q3 6 6 6ZM6 11h4m-2-2v4m7-1h.3m2.4-2h.3',
 daily:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm2-3v5m10-5v5M3 10h18M8 15l3 3 5-5',
 skin:'M8 3Q12 10 16 3l6 4-3 5-2-1v10H7V11l-2 1-3-5Z',
 rank:'M7 3h10v7a5 5 0 0 1-10 0ZM7 5H2q0 7 5 7m10-7h5q0 7-5 7m-5 3v5m-4 1h8',
 custom:'M3 5h18v14H3zM8 9v6m-3-3h6m4-2h3m-3 4h3',
 sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m0-6-6 6',
 help:'M21 12A9 9 0 1 1 3 12a9 9 0 1 1 18 0ZM9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3h.01',close:'M6 6l12 12M6 18 18 6'
};
const pic={
 bus:'<rect fill="#e94b27" x="4" y="4" width="38" height="30" rx="6"/><path fill="#75c9cc" d="M8 8h29l2 7H8Zm0 11h31v8H8Z"/><path d="M18 8v7m10-7v7M18 19v8m10-8v8"/><circle cx="13" cy="34" r="4" fill="#fff"/><circle cx="34" cy="34" r="4" fill="#fff"/>',
 fish:'<path d="M7 37 38 2" stroke-width="4"/><circle cx="29" cy="13" r="11" fill="#ffcc32"/><circle cx="16" cy="26" r="11" fill="#ffa62a"/><path d="M25 11v1m8-1v1m-6 3q2 3 4 0M12 24v1m8-1v1m-6 3q2 3 4 0"/>',
 cafe:'<ellipse cx="23" cy="33" rx="20" ry="4" fill="#67bdaa"/><path d="M33 15C49 11 47 29 30 27" fill="none" stroke-width="4"/><path fill="#fffef2" d="M6 12H36L33 26Q31 36 13 32Q8 30 6 12Z"/><path d="M7 21H34" stroke="#c22d1c" stroke-width="3"/><ellipse cx="21" cy="12" rx="15" ry="5" fill="#b7682e"/><path d="M14 13L23 2" stroke-width="3"/>',
 van:'<path fill="#fff6db" d="M3 15q0-5 6-5h25q4 0 5 4l5 12v6H3Z"/><path fill="#eb4930" d="M3 14q-1-8 7-8h22q7 0 7 8Z"/><path fill="#96d5e4" d="M7 17h30l3 7H7Z"/><path d="M15 17v7m8-7v7m7-7v7"/><circle cx="12" cy="32" r="4" fill="#fff"/><circle cx="34" cy="32" r="4" fill="#fff"/>'
};
const info={
 bus:['趕巴士！','架','撳一下跑一步，趕到就上車。睇吓你追到幾多架！','第一下開始倒數。撳畫面任何位置，每撳一下跑一步。到站後可以繼續追下一架，或者結算同朋友鬥。電腦亦可以撳空白鍵。'],
 fish:['魚蛋加餸戰','分','彈粒魚蛋入碗，再加粒燒賣考起朋友。','喺畫面向斜後拉，放手將魚蛋彈入碗。加餸後要自己再過關，先可以傳畀朋友。入碗最多 100 分，多試一次扣一分，每加一粒燒賣加 100 分，張枱擺得落就可以一直加。'],
 cafe:['茶記得我一個','碟','送餐畀有星星嘅枱，避開上一更嘅自己。','撳或者拖住伙記去星星枱，送完返中間攞餐。每更 10 秒，一共 5 更。分身會重複你之前嘅路線，幫你送餐，亦會撞瀉你手上嘅餐！'],
 van:['有落呀！','站','見到提示就撳實，力度去到綠格就放手。','站牌接近嗰陣，撳實按鈕，力度喺綠色範圍就放手。亦可自選開咪，對住手機嗌「有落！」。只喺裝置上量度音量，唔會上傳錄音。']
};
const expansion={
 tower:['菠蘿包疊疊樂','個','睇準時機放手，疊到幾多層先冧？','當菠蘿包去到正中間，撳一下放低。疊得愈高愈難瞄準，唔好畀佢跌落地！'],
 tea:['奶茶七分滿','杯','撳實斟茶，記住預留啲位畀未落杯嘅奶茶。','長撳斟茶，接近目標線時放手。放手之後半空嘅奶茶仲會繼續落杯，提早少少收手啦！'],
 dimsum:['點心記憶王','籠','記住目標點心，睇實佢換咗去邊籠。','撳一下開始，記住要搵嘅點心位置。冚蓋後睇住蒸籠點樣調位，停低就撳返嗰籠。'],
 ferry:['渡輪泊岸','程','拖住渡輪過海，避開浮標，泊入對岸碼頭。','用手指左右拖住隻船，穿過浮標，對準泊位。渡輪有慣性，記住提早轉向。'],
 neon:['霓虹急修','盞','撳格仔轉電線，接通電源點着霓虹燈。','每撳一下，電線就會轉四分一圈。趕喺倒數完之前，由電源駁到招牌。'],
 laundry:['落雨收衫','件','雨點落到之前向下掃收衫。小心貓貓！','喺晾緊嘅衫上面向下掃，趕喺雨點整濕啲衫之前收好。唔好掂到貓！'],
 tram:['叮叮轉軌','人','左右轉軌接乘客，見到路障就要閃。','撳左邊或者右邊揀路軌，接多啲街坊。撞夠三次就收工。'],
 keeper:['屋邨神龍','球','做屋邨門將，睇準黃圈撲救十二碼。','睇住黃圈出現喺邊，撳左、中、右撲波，亦可以橫掃。失三球就完場。'],
 mahjong:['對對碰','對','記實麻雀牌，反兩隻相同嘅牌配成一對。','限時 45 秒。記住牌面，撳兩隻一樣嘅牌就可以收走。清晒枱之後會再加牌。'],
 market:['街市找續王','單','計清楚要找幾多錢，再撳銀仔找續。','客人畀嘅錢減貨品價錢，就係要找嘅銀碼。撳銀仔湊啱數就自動過關，找多咗扣兩秒。']
};
const swatches={
 jade:['#128575','#e34a32','#3c74b5','#905ab0'],
 warm:['#136e60','#ca4334','#3266a0','#87569e'],
 city:['#138675','#dc4638','#3376b0','#9961aa'],
 neon:['#55ffcc','#ffa78c','#62deff','#dba3ff']
};
const newColors=k=>swatches[k==='neon'?'neon':['ferry','laundry'].includes(k)?'city':['tower','tea','dimsum'].includes(k)?'warm':'jade'];
const newPics={
 tower:'<path fill="#f5922a" d="M4 26Q4 5 24 5T44 26Q43 36 24 36T4 26Z"/><path fill="#ffd256" d="M5 23Q4 5 24 5T43 23Q35 29 24 25Q15 29 5 23Z"/><path d="m11 12 13 12M21 6l17 16m-25 1L28 7m-2 16 10-11" stroke="#ae552a"/>',
 tea:'<path d="M26 13 36 2" stroke-width="5"/><path fill="#f5c179" d="M9 10h29l-4 26H13Z"/><ellipse cx="23" cy="10" rx="15" ry="4" fill="#bb6733"/><path d="M11 19h25l-1 9H12Z" fill="#fff6d9"/><path d="M20 23h7" stroke="#dc3a27"/>',
 dimsum:'<path d="M4 16v12c0 13 39 13 39 0V16Z" fill="#d79347"/><ellipse cx="23.5" cy="16" rx="19.5" ry="10" fill="#fbd295"/><path fill="#fffcef" d="M11 17Q9 11 20 6L23 2 29 7Q46 21 24 22Q12 22 11 17Z"/><path d="M17 13l6-9 6 9M6 26q14 8 35 0"/>',
 ferry:'<path fill="#ffefd4" d="M9 24V11h28v13Z"/><path d="M5 10h36M14 16v4m6-4v4m7-4v4m6-4v4M20 9V3h6v6"/><path fill="#39af8b" d="M3 23h41l-7 10H9Z"/><path stroke="#166f99" d="M3 35q4-4 10 0t10 0 10 0 10 0"/>',
 neon:'<rect x="4" y="5" width="39" height="30" rx="7" fill="#393660"/><path d="m8 17 7-6 6 6-6 6-7-6Zm19 10 5-10 6 10Z" stroke="#ff9987"/><path d="M8 28h11m10-16h8" stroke="#8bffde"/>',
 laundry:'<path d="M3 5h41" stroke-width="3"/><path fill="#74cef0" d="m15 8 8 5 9-5 11 8-6 7-5-4v17H15V19l-5 4-6-7Z"/><path d="M14 3v8m18-8v8" stroke="#af4323" stroke-width="4"/><path d="M22 23h6"/>',
 tram:'<path d="M4 2h39M23 10l7-8"/><rect x="10" y="8" width="27" height="27" rx="4" fill="#20896a"/><path d="M14 12h19v8H14Zm0 12h19v6H14Z" fill="#fff7d3"/><path d="M23 12v8m0 4v6M11 38h25"/>',
 keeper:'<circle cx="23" cy="20" r="17" fill="#fff9ed"/><path d="m23 12 8 6-3 9H18l-3-9Z" fill="#342631"/><path d="m15 18-8-3m24 3 8-3M23 12V4m-5 23-5 6m15-6 5 6"/>',
 mahjong:'<rect x="6" y="8" width="24" height="29" rx="5" fill="#0e846b"/><rect x="13" y="3" width="26" height="30" rx="4" fill="#fff3d6"/><path d="M18 11h16v11H18ZM26 7v21" stroke="#d52a22" stroke-width="3"/>',
 market:'<path d="M5 13h37l-5 20H10Z" fill="#70c3a5"/><path d="M14 14 22 3m11 11L25 3M16 19l1 8m6-8v8m7-8-1 8"/><circle cx="35" cy="28" r="9" fill="#ffd246"/><path d="M35 24v8m-3-6 3-2"/>'
};
Object.assign(pic,newPics);Object.assign(info,expansion);

const today=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const get=(key,fallback='')=>{try{return localStorage.getItem('kf3-'+key)??fallback}catch{return fallback}};
const set=(key,v)=>{try{localStorage.setItem('kf3-'+key,String(v))}catch{}};
const params=new URLSearchParams(location.search),gid=document.body.dataset.club;
const slug=document.body.dataset.game,service=window.AIMadeBoard,eng=document.documentElement.lang==='en';
const paths=Object.fromEntries(window.AIMadeGames.filter(g=>g.club).map(g=>[g.club,(eng?'/en':'')+'/play/'+g.slug+'/']));
let game=Object.hasOwn(info,gid)?gid:'bus',target=Math.max(0,Math.min(60000,/^[1-9][0-9]{0,4}$/.test(params.get('t')||'')?Number(params.get('t')):0));
let day=/^20\d\d-\d\d-\d\d$/.test(params.get('d')||'')?params.get('d'):'',code=game==='fish'?(params.get('c')||'').slice(0,40):'';
let custom=null;
function editBus(key){
 const [steps,time]=key.split('.').map(Number);
 if(!Number.isInteger(steps)||!Number.isInteger(time)||time<3||time>30||steps<5||steps>300||steps>time*14)return false;
 custom={steps,time};day='';game='bus';return true
}
if(game==='bus'&&params.get('b'))editBus(params.get('b'));
let skin=(Number(get('skin'))||0)&3,enabled=get('sound')!=='0',audio,inst,canvas,win=null,busy=false,lastStep=0,toastId,visible='',chosenScore=0;
const sheet=$('sheet'),modal=$('modal');
const unit=()=>info[game][1],gameTitle=()=>info[game][0];
const bestKey=()=>[game,day,custom?custom.steps+'.'+custom.time:'ALL'].join('-');
const best=()=>+get(bestKey())||0;
const scoreLabel=v=>custom?(v?(v/100).toFixed(2)+' 秒':'未完成'):v+' '+unit();
const targetText=()=>game==='fish'&&code?'朋友出題 · 一齊鬥少啲出手':target?'朋友紀錄　'+scoreLabel(target):'';
const escape=s=>String(s).replace(/[<>&"']/g,k=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[k]));
function aimUrl(record=true){
 const u=new URL(location.href);
 u.hash='';u.search='';u.pathname=paths[game];
 if(day)u.searchParams.set('d',day);
 if(custom)u.searchParams.set('b',custom.steps+'.'+custom.time);
 const v=record?win?.score??target:0;
 if(v>0)u.searchParams.set('t',v);
 if(game==='fish'&&(win?.code||code))u.searchParams.set('c',win?.code||code);
 return u.href;
}
function rootUrl(){try{history.replaceState({},'',aimUrl());$('langLink').search=location.search}catch{}}
function toast(msg){clearTimeout(toastId);$('toast').textContent=msg;toastId=setTimeout(()=>{$('toast').textContent=''},2300)}
function initAudio(){
 if(!enabled)return;
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume()}catch{}
}
function sfx(k){
 if(!enabled||!audio||busy)return;
 const t=audio.currentTime;
 if(k==='step'){if(t-lastStep<.045)return;lastStep=t}
 const [a,b,d,v]=({step:[260,130,.047,.068],pop:[490,815,.082,.060],hit:[179,78,.104,.11],win:[344,1180,.25,.075],lose:[256,55,.37,.083]})[k]||[344,130,.085,.07];
 const o=audio.createOscillator(),g=audio.createGain();
 o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d+.003);
}
document.addEventListener('pointerdown',initAudio,{capture:true,passive:true});
let gamePointer=false;
document.addEventListener('pointerdown',e=>{gamePointer=e.target===canvas},true);
document.addEventListener('click',e=>{
 if(gamePointer&&e.detail>0&&e.target!==canvas){e.preventDefault();e.stopImmediatePropagation()}
 gamePointer=false;
},true);
document.addEventListener('keydown',initAudio,{capture:true});
function soundBtn(){$('sound').innerHTML=addIcon(icons[enabled?'sound':'mute'])+(enabled?'音效':'靜音');$('sound').setAttribute('aria-pressed',String(enabled))}
for(const el of document.querySelectorAll('[data-i]'))el.insertAdjacentHTML('afterbegin',addIcon(icons[el.dataset.i]));
function choices(){
 return Object.keys(info).map((k,i)=>'<button data-act="play-'+k+'" class="'+(k===game?'chosen':'')+'"><svg viewBox="0 0 47 40">'+pic[k]+'</svg>'+info[k][0]+'</button>').join('');
}
function refresh(){
 $('games').innerHTML=choices();soundBtn();
 const editor=q('#actions [data-i="custom"]');
 const make=game==='fish'||game==='bus';
 editor.dataset.act=make?'custom':'normal';
 editor.title=make?'自訂挑戰':'重新開局';
 editor.innerHTML=addIcon(make?icons.custom:'M4 11a8 8 0 1 1 1 6M4 5v6h6')+(make?'出題':'重開');
 $('sideText').textContent=info[game][2];$('pb').textContent=scoreLabel(best());
 const base=custom?'自訂 '+custom.steps+' 步 / '+custom.time+' 秒':day?(day===today()?'今日挑戰':day+' 挑戰'):gameTitle();
 $('ticker').textContent=base+'　·　'+(targetText()||'最佳 '+scoreLabel(best()));
 q('[data-act="daily"]').classList.toggle('active',!!day);
}
function hide(){visible='';if(sheet.open)sheet.close()}
function panel(type,title,body){
 visible=type;
 modal.innerHTML='<button data-act="dismiss" aria-label="關閉" class="close">'+addIcon(icons.close)+'</button><h2 id="cap">'+title+'</h2>'+body+'<div id="notice" role="status"></div>';
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;
}
const button=(tag,text,cls='')=>'<button data-act="'+tag+'" class="'+cls+'">'+text+'</button>';
const row=(...b)=>'<div class="row">'+b.join('')+'</div>';
function msg(s){if($('notice'))$('notice').textContent=s}
function start(){
 hide();win=null;ticket=null;inst?.destroy();refresh();rootUrl();
 canvas=document.createElement('canvas');canvas.width=800;canvas.height=1200;canvas.tabIndex=0;canvas.id='screenCanvas';
 canvas.setAttribute('aria-label',gameTitle()+'。'+info[game][2]);
 $('screen').replaceChildren(canvas);
 let seed=33;
 if(day){for(const s of day+game)seed=(Math.imul(131,seed)+s.charCodeAt(0))>>>0}
 inst=(window.AIMadeClubGame||window.Games[game])(canvas,{skin,target,seed,custom,daily:!!day,code,sfx,finish});
}
function switchGame(k,newDay=''){
 if(k!==game){if(paths[k])location.assign(paths[k]);return}
 game=k;day=newDay;custom=null;code='';target=0;start();
}
function finish(score,summary,replay,extra={}){
 const pb=best();const improved=score>0&&(!pb||(custom?score<pb:score>pb));
 if(improved)set(bestKey(),score);
 if(!day&&!custom&&score>0)try{
   const key='aimade_best_v1:'+slug;
   localStorage.setItem(key,String(Math.max(score,Number(localStorage.getItem(key))||0)));
 }catch{}
 win={score,summary,replay,improved,...extra};
 refresh();showWin();
}
function showWin(){
 const {score,summary,add,improved}=win;
 let title=(custom?(score?'成功上車！':'差啲就得！'):(['bus','van'].includes(game)?(score?'追車成績':'再試一次！'):'今次成績'));
 if(game==='van')title=score?'順利落車！':'再試一次！';
 if(game==='fish')title='魚蛋入碗！';
 let extra=improved?'刷新個人紀錄！':'本機最佳 '+scoreLabel(best());
 if(target>0)extra='朋友 '+scoreLabel(target)+'　·　'+(score===target?'打成平手！':score&&(custom?score<target:score>target)?'贏咗朋友！':'再挑戰！');
 const tag=game==='bus'&&!custom?'趕到 '+scoreLabel(score):scoreLabel(score);
 panel('end',title,'<h3>'+tag+'</h3><p>'+escape(summary)+'</p><small>'+extra+'</small>'+
   (add?button('add','加粒燒賣出題','wide gold loud'):'')+
   row(button('again','再玩一次','gold'),button('share','挑戰朋友','red'))+
   row(button('replay','睇重播'),button('clip','整條短片'))+
   scoreButton()+
   (game==='bus'&&score>0&&!custom?button('custom','自訂步數同秒數','wide'):''));
}
function showShare(){
 const link=aimUrl(),sc=win?.score??target,local=location.protocol==='file:';
 const desc=game==='fish'?'我擺好咗粒燒賣，你幾多次入到碗？':custom?'限時 '+custom.time+' 秒，跑 '+custom.steps+' 步。'+(sc?'我用咗 '+scoreLabel(sc)+'！':''):sc?'我玩《'+gameTitle()+'》攞到 '+scoreLabel(sc)+'，你呢？':'一齊玩《'+gameTitle()+'》，睇吓邊個勁啲！';
 panel('share','挑戰朋友','<p>'+desc+'</p><input id="url" aria-label="挑戰連結" readonly value="'+escape(local?'https://aimade.world'+paths[game]+new URL(link).search:link)+'">'+
 row(button('copy','複製連結','green'),button('native','分享','red'))+
 '<a class="linkBtn wide" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text='+encodeURIComponent(desc+'\n'+(local?'https://aimade.world'+paths[game]+new URL(link).search:link))+'">用 WhatsApp 傳送</a>'+
 (win?.code||code?'<small>兼容舊版挑戰碼　'+escape(win?.code||code)+'</small>':''));
 $('url').onclick=()=>{$('url').select()};
}
async function copyUrl(){
 const inp=$('url');inp.focus();inp.select();
 try{await navigator.clipboard.writeText(inp.value);msg('複製咗！貼畀朋友就可以玩。')}
 catch{if(document.execCommand('copy'))msg('複製咗挑戰連結！');else msg('長按上面條連結，再揀「複製」。')}
}
function showCustom(){
 if(game==='fish'){
 panel('custom','魚蛋出題','<p>入碗後加粒燒賣，自己再過關，就可以直接傳條連結。舊版挑戰碼一樣玩到。</p><input maxlength="40" id="fishCode" placeholder="例如 FB-VUC4-9AB">'+button('joinFish','玩呢一關','wide green')+button('dismiss',win?'返去加餸':'返去試射','wide'));return
 }
 panel('custom','自訂趕巴士挑戰','<p>揀一架巴士，鬥邊個用最短時間上到車。</p><div class="row"><label>要跑幾多步<input type="number" id="steps" step="1" min="5" max="300" value="'+(custom?.steps||40)+'"></label><label>限時幾多秒<input type="number" id="seconds" min="3" max="30" value="'+(custom?.time||10)+'"></label></div><small>5 至 300 步　·　3 至 30 秒<br>自訂局同朋友比時間，唔計入本週榜。</small>'+
 row(button('race','自己試','gold'),button('sendRace','出題分享','red')));
}
function showSkins(){
 const names={bus:['返工仔','貓耳仔','地盤佬','黑超友'],fish:['咖喱魚蛋','蝴蝶結','貓耳魚蛋','黑超魚蛋'],cafe:['薄荷綠','茄汁紅','深海藍','香芋紫'],van:['紅色小巴','綠色小巴','藍色小巴','紫色小巴']}[game]||(game==='neon'?['薄荷光','蜜桃光','天藍光','葡萄光']:['翡翠綠','珊瑚紅','海港藍','芋頭紫']);
 panel('skin','換個造型','<p>揀好就會開新一局。</p><div id="skinRow">'+names.map((s,i)=>button('wear-'+i,'<canvas id="sample'+i+'" width="160" height="160"></canvas>'+s,skin===i?'gold':'')).join('')+'</div>');
 for(let i=0;i<4;i++){
  const g=$('sample'+i).getContext('2d');g.scale(2,2);
  if(game==='bus'){window.BusArt.runner(g,40,73,.14,'idle',i);continue}
  const col=expansion[game]?newColors(game)[i]:({fish:['#ffc125','#ff9ba4','#80ddae','#ff9952'],cafe:['#128575','#e34a32','#3c74b5','#905ab0'],van:['#c63527','#007e72','#287ba4','#8d3f65']})[game][i];
  g.lineWidth=3;g.strokeStyle='#39271d';g.fillStyle=col;g.beginPath();
  if(game==='fish')g.arc(40,40,28,0,Math.PI*2);else g.roundRect(8,14,64,49,12);
  g.fill();g.stroke();g.fillStyle=game==='fish'?'#39271d':'#fff4df';g.font='bold 24px sans-serif';g.textAlign='center';g.fillText(game==='fish'?'•ᴗ•':game==='van'?'小巴':game==='cafe'?'茶':game==='neon'?'✦':'★',40,48);
 }
}
// The clock and all game assets work even when the leaderboard can't connect.
let ticket=null;
function beginRound(){
 if(ticket||win||busy||day||custom||!service?.live||sheet.open)return;
 const request=ticket={id:null};
 service.start(slug).then(id=>{
   if(ticket!==request||!id)return;
   request.id=id;
   if((visible==='end'||visible==='rank')&&win?.score>0){
     const node=$('sendScore');
     if(node)node.hidden=false;
   }
 }).catch(()=>{});
}
document.addEventListener('pointerdown',e=>{if(e.target===canvas)beginRound()},true);
document.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='Enter'||e.code.startsWith('Arrow'))beginRound()},true);
function scoreButton(){
 return !custom&&!day&&win?.score>0&&ticket&&!ticket.used?
   '<button id="sendScore" data-act="submit" class="wide green"'+(ticket.id?'':' hidden')+'>登上本週排行榜</button>':'';
}
async function ranking(upload){
 const localRank=custom||day;
 const alias=upload?$('nickname')?.value.trim():'';
 if(upload&&(!ticket?.id||ticket.used||!win?.score||localRank))return;
 if(upload&&!/^[\p{Script=Han}a-zA-Z0-9_]{1,10}$/u.test(alias)){msg('用 1 至 10 個中文字、英文字母或數字啦。');return}
 const correct=ticket;
 const local='<p>本機最佳　'+scoreLabel(best())+'</p>';
 panel('rank',localRank?'本機紀錄':'本週排行榜','<p>'+gameTitle()+'　·　'+(day|| (custom?'自訂挑戰':'逢星期一更新'))+'</p>'+local+'<div id="rows"></div>'+
   (!upload?scoreButton():'')+(localRank?'<small>用挑戰連結同朋友對決，普通局可以上週榜。</small>'+button('share','挑戰朋友','wide red')+button('normal','開始普通局','wide green'):'')+button('dismiss','返回','wide'));
 if(localRank)return;
 const table=$('rows');
 table.textContent=upload?'提交緊…':'讀取中…';
 let confirmation='';
 if(upload){
   correct.used=true;
   try{
     const result=await service.submit(correct.id,alias,win.score);
     set('nick',alias);
     confirmation='<small>成功上榜！本週第 '+Number(result.rank)+' 名　·　最佳 '+scoreLabel(Number(result.best))+'</small>';
   }catch(e){
     correct.used=false;
     table.textContent=e.message==='arcade_name'?'請換個花名再試。':e.message==='arcade_score'?'成績未能通過驗證。':'暫時交唔到分，成績已經保留喺本機。';
     table.insertAdjacentHTML('beforeend',scoreButton());
     return
   }
 }
 const rows=(await service?.board(slug))?.week;
 if(!table.isConnected)return;
 table.innerHTML=confirmation+(!Array.isArray(rows)?'<p>暫時連唔到排行榜，仍然可以玩同分享。</p>':rows.length?
   '<table>'+rows.map(({name,score},i)=>'<tr><td>'+(i+1)+'</td><td>'+escape(name)+'</td><td>'+scoreLabel(Number(score))+'</td></tr>').join('')+'</table>':'<p>等緊第一個街坊上榜！</p>');
}


let blobLink='';
async function replay(record){
 if(!win||busy)return;busy=true;hide();const current=win;
 document.querySelector('main').inert=true;
 $('ticker').textContent=record?'製作短片中…　請留喺呢個畫面':'精彩重播';
 try{
 if(record){
   const file=await window.recordArcade(canvas,current.replay,gameTitle(),game==='bus'&&!custom?'趕到 '+scoreLabel(current.score):scoreLabel(current.score));
   if(blobLink)URL.revokeObjectURL(blobLink);
   blobLink=URL.createObjectURL(file);
   panel('clip','短片整好喇！','<video playsinline controls loop muted autoplay style="max-width:100%;height:min(41svh,390px);border-radius:12px" src="'+blobLink+'"></video><a class="linkBtn green wide" href="'+blobLink+'" download="'+escape(file.name)+'">儲存短片</a>'+(navigator.canShare?.({files:[file]})?button('sendFile','分享短片','wide gold'):'')+button('dismiss','返回','wide'));
   if(q('[data-act="sendFile"]'))q('[data-act="sendFile"]').onclick=()=>navigator.share({files:[file]}).catch(()=>{});
 }else{await current.replay();showWin()}
 }catch(e){showWin();msg(record?'呢個瀏覽器暫時錄唔到片，可以試吓 Chrome 或 Safari。':'重播失敗，請再試。')}
 finally{busy=false;document.querySelector('main').inert=false;refresh()}
}
function back(){if(win&&visible!=='end')showWin();else if(win)start();else hide()}
sheet.addEventListener('cancel',e=>{e.preventDefault();back()});
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b||busy)return;
 const a=b.dataset.act;
 if(a.startsWith('play-')){switchGame(a.slice(5));return}
 if(a.startsWith('wear-')){skin=Number(a.slice(5));set('skin',skin);start();return}
 switch(a){
 case 'games':panel('games','揀遊戲 · 14 款','<div class="games">'+choices()+'</div><small><a href="'+(eng?'/en':'')+'/play/club/">街坊機舖</a>　·　<a href="/?lang='+(eng?'en':'zh')+'#games">AIMade 全部遊戲</a></small>');break;
 case 'dismiss':back();break;
 case 'normal':switchGame(game);break;
 case 'help':panel('help',gameTitle(),'<p>'+info[game][3]+'</p><small>中途開選單，計時會繼續。</small>'+button('dismiss','知道喇','wide green')+button('normal','重新開普通局','wide'));break;
 case 'daily':panel('daily','每日挑戰','<p>'+today()+' 香港時間</p><p>《'+gameTitle()+'》每日一局新設定，所有人玩同一關，午夜換題。</p>'+button('today','玩今日挑戰','green wide')+button('normal','返普通局','wide'));break;
 case 'today':switchGame(game,today());break;
 case 'again':if(win?.code)code=win.code;start();break;
 case 'add':{const add=win?.add;if(add){hide();win=null;ticket=null;add()}break}
 case 'replay':replay(false);break;
 case 'clip':replay(true);break;
 case 'sound':enabled=!enabled;set('sound',+enabled);soundBtn();initAudio();sfx('pop');break;
 case 'custom':showCustom();break;
 case 'joinFish':{const v=$('fishCode').value.trim().toUpperCase();if(!/^FB[-A-Z2-9]{5,37}$/.test(v)){msg('請輸入有效挑戰碼。');break}code=v;day='';target=0;start();break}
 case 'race':case 'sendRace':
 if(!editBus($('steps').value+'.'+$('seconds').value)){msg('請填整數，平均每秒最多 14 步。');break}
 target=0;start();if(a==='sendRace')showShare();break;
 case 'skin':showSkins();break;
 case 'share':showShare();break;
 case 'copy':copyUrl();break;
 case 'native':if(!navigator.share){copyUrl();break}try{await navigator.share({title:gameTitle(),text:'挑戰你玩《'+gameTitle()+'》！',url:$('url').value})}catch(err){if(err.name!=='AbortError')copyUrl()}break;
 case 'rank':ranking(false);break;
 case 'submit':panel('nickname','用咩名上榜？','<p>'+gameTitle()+'　'+scoreLabel(win.score)+'</p><input id="nickname" aria-label="暱稱" maxlength="10" value="'+escape(get('nick','街坊'+Math.floor(1000+Math.random()*9000)))+'"><small>暱稱同分數會公開，建議用花名。每個瀏覽器保留本週最高分。</small>'+button('post','確認上榜','green wide'));break;
 case 'post':ranking(true);break;
 }
});
start();
if(service?.live){service.visit(slug);service.stay(slug)}
if(params.has('all'))q('#actions [data-act=games]').click();
})();
