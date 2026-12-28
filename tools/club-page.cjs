const frame = require('node:fs').readFileSync(require('node:path').join(__dirname,'club-frame.html'),'utf8').replace(/\r\n/g,'\n');
const groups = {
  bus: 'busart',
  tower:'foodgames', tea:'foodgames', dimsum:'foodgames',
  tram:'playgames', keeper:'playgames', mahjong:'playgames',
  ferry:'citygames', neon:'citygames', laundry:'citygames'
};

module.exports = function clubPage(normal,g,i,V){
  const prefix = i ? '/en' : '';
  const head = normal.slice(0, normal.indexOf('<link rel="preconnect"'))
    .replace(" https://fonts.googleapis.com; font-src https://fonts.gstatic.com;", "; font-src 'self'; media-src 'self' blob:;")
    .replace('#0e0a20','#146958');
  const scripts = ['games','board','club/init','club/record'];
  if(groups[g.club])scripts.push('club/'+groups[g.club]);
  scripts.push(g.slug+'/game','club/shell');
  const guide = normal.slice(normal.indexOf('<section class="about">'),normal.indexOf('</main>'))
    .replace(/<img [^>]*>/g, '')
    .replace('<div id="board" hidden></div>', '<nav><a href="'+prefix+'/play/club/">'+(i?'14 Hong Kong games':'街坊機舖 · 14 款遊戲')+'</a><a href="/?lang='+(i?'en':'zh')+'#games">'+(i?'All AIMade games':'AIMade 全部遊戲')+'</a></nav>')
    .replace('Add a nickname to join the weekly leaderboard','In a regular round, add a nickname to join the weekly leaderboard')
    .replace('打個暱稱就可以','普通局打個暱稱就可以')
    .replace('How to play</h2>', 'How to play</h2><p>The game controls are in Cantonese. Tap 挑戰朋友 to share a challenge or 玩法 for help.</p>');
  return head+'<link rel="stylesheet" href="/play/club/club.css?v='+V+'">\n'+
    scripts.map(file=>'<script defer src="/play/'+file+'.js?v='+V+'"></script>').join('\n')+
    '\n</head>\n<body data-game="'+g.slug+'" data-club="'+g.club+'">\n'+
    '<div id="arcade" lang="zh-Hant"><noscript>'+(i?'Turn on JavaScript to play.':'請開啟 JavaScript 玩遊戲。')+'</noscript>\n'+
    frame.replaceAll('__PREFIX__',prefix)+'</div>\n'+guide+'</body></html>\n';
};
