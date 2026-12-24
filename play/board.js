'use strict';
// Leaderboard and traffic calls for the home page and the game pages. Every call is optional: if the
// backend is missing or slow the games still work. Writes only happen on the live site, never in a preview.
window.AIMadeBoard=(()=>{
  const URL_='https://ulntmokjyvbxmkdejagt.supabase.co/rest/v1/rpc/',KEY='sb_publishable_xmQTDQxS8vOUP0q8OTHFOQ_ymHOihp2';
  const live=location.origin==='https://aimade.world';
  async function call(name,body={}){
    const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),8000);
    try{
      const r=await fetch(URL_+name,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body),credentials:'omit',signal:ctrl.signal}),text=await r.text(),data=text?JSON.parse(text):null;
      if(!r.ok)throw Error(/^arcade_\w+$/.test(data?.message)?data.message:'arcade_offline');return data;
    }finally{clearTimeout(timer)}
  }
  const quiet=p=>p.catch(()=>null);
  // A random id kept in this browser, so one player keeps one row. It is never shown to anyone.
  function player(){
    try{let id=JSON.parse(localStorage.getItem('aimade_player_v1'));if(!/^[0-9a-f-]{36}$/.test(id||'')){id=crypto.randomUUID();localStorage.setItem('aimade_player_v1',JSON.stringify(id))}return id}catch{return crypto.randomUUID()}
  }
  // One id per open tab, for the "online now" count. It is gone when the tab closes.
  function tab(){try{let id=sessionStorage.getItem('aimade_tab');if(!id){id=crypto.randomUUID();sessionStorage.setItem('aimade_tab',id)}return id}catch{return tabId??=crypto.randomUUID()}}
  let tabId;
  // Says "still here" once a minute while the page is visible, then runs `after`.
  function stay(page,after){
    const ping=async()=>{if(document.visibilityState==='hidden')return;if(live)await quiet(call('arcade_ping',{p_page:typeof page==='function'?page():page,p_session:tab()}));after?.()};
    ping();setInterval(ping,60000);document.addEventListener('visibilitychange',ping);
  }
  return {live,stay,
    visit:page=>live?quiet(call('arcade_visit',{p_page:page})):Promise.resolve(null),
    start:game=>live?quiet(call('arcade_start',{p_game:game})):Promise.resolve(null),
    submit:(round,name,score)=>call('arcade_submit',{p_round:round,p_player:player(),p_name:name,p_score:score}),
    board:game=>quiet(call('arcade_board',{p_game:game})),totals:()=>quiet(call('arcade_totals'))};
})();
