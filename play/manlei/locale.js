// These pages have bilingual direct links. A previous English visit must not redirect a shared Chinese challenge.
(()=>{
 const lang=document.documentElement.lang==='en'?'en':'zh';
 try{localStorage.setItem('aimade_lang',JSON.stringify(lang))}catch{}
 const c=new URLSearchParams(location.search).get('c');
 const sw=document.getElementById('langLink');
 if(sw&&/^[1-9][0-9]{0,4}$/.test(c||''))sw.search='?c='+c;
})();
